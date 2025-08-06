// Copyright 2024, University of Colorado Boulder

/**
 * Dialog for creating circuit elements by description using AI API
 *
 * @author [Your Name]
 */

import StringProperty from '../../../../axon/js/StringProperty.js';
import BooleanProperty from '../../../../axon/js/BooleanProperty.js';
import RectangularPushButton from '../../../../sun/js/buttons/RectangularPushButton.js';
import Dialog from '../../../../sun/js/Dialog.js';
import VBox from '../../../../scenery/js/layout/nodes/VBox.js';
import HBox from '../../../../scenery/js/layout/nodes/HBox.js';
import Text from '../../../../scenery/js/nodes/Text.js';
import Image from '../../../../scenery/js/nodes/Image.js';
import Rectangle from '../../../../scenery/js/nodes/Rectangle.js';
import PhetFont from '../../../../scenery-phet/js/PhetFont.js';
import Tandem from '../../../../tandem/js/Tandem.js';
import circuitConstructionKitDc from '../../circuitConstructionKitDc.js';

export type CreateCircuitElementDialogOptions = {
  tandem?: Tandem;
};

export default class CreateCircuitElementDialog extends Dialog {

  private readonly descriptionProperty: StringProperty;
  private readonly isLoadingProperty: BooleanProperty;
  private readonly generatedImageNode: Image | null;
  private readonly chatContainer: VBox;
  private readonly inputContainer: HBox;

  public constructor( providedOptions?: CreateCircuitElementDialogOptions ) {

    const options = providedOptions || {};

    this.descriptionProperty = new StringProperty( '' );
    this.isLoadingProperty = new BooleanProperty( false );
    this.generatedImageNode = null;

    // Create the main content
    const content = this.createContent();

    super( content, {
      title: new Text( 'AI Circuit Element Creator', { 
        font: new PhetFont( 24 ),
        fill: 'black'
      } ),
      titleAlign: 'center',
      tandem: options.tandem?.createTandem( 'createCircuitElementDialog' ),
      maxWidth: 700,
      maxHeight: 600
    } );
  }

  private createContent(): VBox {
    
    // Welcome message
    const welcomeMessage = new Text( 'Hi! I can help you create custom circuit elements. Describe what you want:', {
      font: new PhetFont( 16 ),
      fill: 'black',
      maxWidth: 600
    } );

    // Chat container for messages
    this.chatContainer = new VBox( {
      spacing: 10,
      align: 'left'
    } );

    // Add welcome message to chat
    this.addMessageToChat( welcomeMessage, 'ai' );

    // Input area
    const inputBackground = new Rectangle( 0, 0, 500, 40, {
      fill: 'white',
      stroke: 'gray',
      lineWidth: 1,
      cornerRadius: 5
    } );

    // Input text (using a simple text node that will be updated)
    const inputText = new Text( this.descriptionProperty, {
      font: new PhetFont( 14 ),
      fill: 'black',
      left: 10,
      centerY: inputBackground.centerY,
      tagName: 'input',
      inputType: 'text',
      inputValue: this.descriptionProperty,
      labelContent: 'Type your message here'
    } );

    // Send button
    const sendButton = new RectangularPushButton( {
      content: new Text( 'Send', { 
        font: new PhetFont( 14 ),
        fill: 'white'
      } ),
      baseColor: 'rgb( 0, 150, 255 )',
      xMargin: 10,
      yMargin: 5,
      tandem: Tandem.OPT_OUT,
      listener: () => {
        this.sendMessage();
      }
    } );

    // Input container
    this.inputContainer = new HBox( {
      children: [ inputBackground, sendButton ],
      spacing: 10,
      align: 'center'
    } );

    // Add input text as child of background
    inputBackground.addChild( inputText );

    // Loading indicator
    const loadingText = new Text( 'Generating...', {
      font: new PhetFont( 14 ),
      fill: 'gray'
    } );

    this.isLoadingProperty.link( isLoading => {
      loadingText.visible = isLoading;
      sendButton.setEnabled( !isLoading );
    } );

    // Layout
    const content = new VBox( {
      children: [
        this.chatContainer,
        this.inputContainer,
        loadingText
      ],
      spacing: 20,
      align: 'left'
    } );

    return content;
  }

  private addMessageToChat( messageNode: Text, sender: 'user' | 'ai' ): void {
    const messageBackground = new Rectangle( 0, 0, messageNode.width + 20, messageNode.height + 10, {
      fill: sender === 'user' ? 'rgb( 0, 150, 255 )' : 'rgb( 240, 240, 240 )',
      cornerRadius: 10
    } );

    const messageContainer = new HBox( {
      children: [ messageBackground ],
      align: sender === 'user' ? 'right' : 'left'
    } );

    messageBackground.addChild( messageNode );
    messageNode.center = messageBackground.center;

    this.chatContainer.addChild( messageContainer );
  }

  private sendMessage(): void {
    const description = this.descriptionProperty.get();
    
    if ( !description.trim() ) {
      return;
    }

    // Add user message to chat
    const userMessage = new Text( description, {
      font: new PhetFont( 14 ),
      fill: 'white',
      maxWidth: 400
    } );
    this.addMessageToChat( userMessage, 'user' );

    // Clear input
    this.descriptionProperty.set( '' );

    // Generate circuit element
    this.generateCircuitElement( description );
  }

  private async generateCircuitElement( description: string ): Promise<void> {
    this.isLoadingProperty.set( true );

    try {
      const response = await fetch( 'http://localhost:8000/api/physics/elec/create_tool', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify( {
          description: description.trim()
        } )
      } );

      if ( !response.ok ) {
        throw new Error( `HTTP error! status: ${response.status}` );
      }

      const data = await response.json();
      
      if ( data.image_url ) {
        // Create image from the response
        const image = new Image( data.image_url, {
          maxWidth: 200,
          maxHeight: 200
        } );
        
        // Add AI response with image to chat
        const aiResponse = new Text( 'Here is your custom circuit element:', {
          font: new PhetFont( 14 ),
          fill: 'black',
          maxWidth: 400
        } );
        this.addMessageToChat( aiResponse, 'ai' );

        // Add image to chat
        const imageContainer = new HBox( {
          children: [ image ],
          align: 'left'
        } );
        this.chatContainer.addChild( imageContainer );

        console.log( 'Generated circuit element image:', data );
      } else {
        throw new Error( 'No image URL in response' );
      }

    } catch ( error ) {
      console.error( 'Error generating circuit element:', error );
      
      // Add error message to chat
      const errorMessage = new Text( `Sorry, I couldn't generate the circuit element: ${error.message}`, {
        font: new PhetFont( 14 ),
        fill: 'red',
        maxWidth: 400
      } );
      this.addMessageToChat( errorMessage, 'ai' );
    } finally {
      this.isLoadingProperty.set( false );
    }
  }

  public override dispose(): void {
    this.descriptionProperty.dispose();
    this.isLoadingProperty.dispose();
    super.dispose();
  }
}

circuitConstructionKitDc.register( 'CreateCircuitElementDialog', CreateCircuitElementDialog ); 