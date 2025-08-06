// Copyright 2025, University of Colorado Boulder

/**
 * Chatbox popup for circuit interaction - Instagram/Facebook style
 * @author Assistant
 */

import Node from '../../../../scenery/js/nodes/Node.js';
import VBox from '../../../../scenery/js/layout/nodes/VBox.js';
import HBox from '../../../../scenery/js/layout/nodes/HBox.js';
import Text from '../../../../scenery/js/nodes/Text.js';
import Rectangle from '../../../../scenery/js/nodes/Rectangle.js';
import RectangularPushButton from '../../../../sun/js/buttons/RectangularPushButton.js';
import PhetFont from '../../../../scenery-phet/js/PhetFont.js';
import Tandem from '../../../../tandem/js/Tandem.js';
import StringProperty from '../../../../axon/js/StringProperty.js';
import circuitConstructionKitDc from '../../circuitConstructionKitDc.js';

interface ChatMessage {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default class CircuitChatBox extends Node {
  private messages: ChatMessage[] = [];
  private messageContainer: VBox;
  private inputTextProperty: StringProperty;
  private chatVisible: boolean = false;
  private background: Rectangle;
  private headerBackground: Rectangle;

  public constructor( circuitSnapshot: any, tandem: Tandem ) {
    super();

    // Create input text property
    this.inputTextProperty = new StringProperty( '' );

    // Create message container with scrollable area
    this.messageContainer = new VBox( {
      spacing: 8,
      align: 'left',
      maxWidth: 280,
      maxHeight: 200
    } );

    // Create real input field with modern styling
    const inputText = new Text( this.inputTextProperty, {
      font: new PhetFont( 14 ),
      fill: 'black',
      tagName: 'input',
      inputType: 'text',
      inputValue: this.inputTextProperty,
      labelContent: 'Type your message here'
    } );

    // Add input listener for Enter key
    inputText.addInputListener( {
      keydown: ( event ) => {
        if ( event.domEvent && event.domEvent.key === 'Enter' ) {
          this.handleSendMessage();
        }
      }
    } );

    // Create send button with modern styling
    const sendButton = new RectangularPushButton( {
      content: new Text( 'Send', { font: new PhetFont( 14 ), fill: 'white' } ),
      baseColor: 'rgb( 0, 150, 255 )',
      cornerRadius: 20,
      xMargin: 12,
      yMargin: 8,
      tandem: tandem.createTandem( 'sendButton' ),
      listener: () => this.handleSendMessage()
    } );

    // Create input container with background
    const inputBackground = new Rectangle( {
      fill: 'rgb( 248, 248, 248 )',
      stroke: 'rgb( 220, 220, 220 )',
      lineWidth: 1,
      cornerRadius: 25
    } );

    const inputContainer = new HBox( {
      spacing: 10,
      children: [ inputText, sendButton ],
      align: 'center'
    } );

    // Add input text to background
    inputBackground.addChild( inputContainer );
    inputText.left = inputBackground.left + 15;
    inputText.centerY = inputBackground.centerY;

    // Create header with modern styling
    this.headerBackground = new Rectangle( {
      fill: 'rgb( 0, 150, 255 )',
      cornerRadius: 15
    } );

    const headerText = new Text( '💬 Circuit Assistant', { 
      font: new PhetFont( 16 ), 
      fill: 'white' 
    } );

    const headerContainer = new Node( {
      children: [ this.headerBackground, headerText ]
    } );

    headerText.center = this.headerBackground.center;

    // Create main chatbox container
    const chatboxContainer = new VBox( {
      spacing: 0,
      children: [
        headerContainer,
        this.messageContainer,
        inputBackground
      ]
    } );

    // Create main background with modern styling
    this.background = new Rectangle( {
      fill: 'white',
      stroke: 'rgb( 200, 200, 200 )',
      lineWidth: 1,
      cornerRadius: 15
    } );

    // Add children
    this.addChild( this.background );
    this.addChild( chatboxContainer );

    // Set background size
    this.background.setRect( 0, 0, 320, 350 );

    // Position chatbox container within background
    chatboxContainer.left = 0;
    chatboxContainer.top = 0;
    chatboxContainer.right = this.background.right;
    chatboxContainer.bottom = this.background.bottom;

    // Set header size
    this.headerBackground.setRect( 0, 0, 320, 50 );

    // Add welcome message
    this.addMessage( 'Hello! How can I help you with your circuit?', false );

    // Initially hidden
    this.visible = false;
  }

  public toggle(): void {
    this.chatVisible = !this.chatVisible;
    this.visible = this.chatVisible;
  }

  public show(): void {
    this.chatVisible = true;
    this.visible = true;
  }

  public hide(): void {
    this.chatVisible = false;
    this.visible = false;
  }

  private handleSendMessage(): void {
    const message = this.inputTextProperty.get();
    if ( message.trim() ) {
      this.addMessage( message, true );
      this.inputTextProperty.set( '' );
      this.generateResponse( message );
    }
  }

  private addMessage( text: string, isUser: boolean ): void {
    const message: ChatMessage = {
      text,
      isUser,
      timestamp: new Date()
    };
    this.messages.push( message );
    this.updateMessageDisplay();
  }

  private updateMessageDisplay(): void {
    this.messageContainer.removeAllChildren();

    this.messages.forEach( message => {
      const messageNode = this.createMessageNode( message );
      this.messageContainer.addChild( messageNode );
    } );
  }

  private createMessageNode( message: ChatMessage ): Node {
    const backgroundColor = message.isUser ? 'rgb( 0, 150, 255 )' : 'rgb( 240, 240, 240 )';
    const textColor = message.isUser ? 'white' : 'black';
    const align = message.isUser ? 'right' : 'left';

    const textNode = new Text( message.text, {
      font: new PhetFont( 14 ),
      fill: textColor,
      maxWidth: 200
    } );

    const background = new Rectangle( {
      fill: backgroundColor,
      cornerRadius: 18
    } );

    const container = new Node( {
      children: [ background, textNode ]
    } );

    // Position text within background with padding
    textNode.center = background.center;

    // Align message
    if ( align === 'right' ) {
      container.right = this.messageContainer.right - 10;
    } else {
      container.left = this.messageContainer.left + 10;
    }

    return container;
  }

  private generateResponse( userMessage: string ): void {
    // Simple response logic - you can enhance this with more sophisticated AI
    const lowerMessage = userMessage.toLowerCase();
    let response = '';

    if ( lowerMessage.includes( 'help' ) || lowerMessage.includes( 'what can you do' ) ) {
      response = 'I can help you analyze your circuit, explain components, suggest improvements, and answer questions about electrical circuits. Just ask me anything!';
    } else if ( lowerMessage.includes( 'battery' ) || lowerMessage.includes( 'voltage' ) ) {
      response = 'Batteries provide voltage to your circuit. They have a positive (+) and negative (-) terminal. Current flows from positive to negative through the circuit.';
    } else if ( lowerMessage.includes( 'bulb' ) || lowerMessage.includes( 'light' ) ) {
      response = 'Light bulbs convert electrical energy into light and heat. They have resistance and will glow brighter with more current flowing through them.';
    } else if ( lowerMessage.includes( 'wire' ) ) {
      response = 'Wires connect components in your circuit. They have very low resistance and allow current to flow easily between components.';
    } else if ( lowerMessage.includes( 'resistor' ) ) {
      response = 'Resistors limit the flow of current in a circuit. They are used to control voltage and current levels. Higher resistance means less current flow.';
    } else if ( lowerMessage.includes( 'switch' ) ) {
      response = 'Switches control the flow of current in a circuit. When closed, they allow current to flow. When open, they break the circuit and stop current flow.';
    } else if ( lowerMessage.includes( 'current' ) ) {
      response = 'Current is the flow of electrical charge through a circuit. It\'s measured in amperes (A) and flows from high voltage to low voltage.';
    } else if ( lowerMessage.includes( 'circuit' ) ) {
      response = 'A circuit is a closed loop that allows electrical current to flow. It consists of a power source (like a battery), conductors (wires), and loads (like bulbs or resistors).';
    } else {
      response = 'That\'s an interesting question! I\'m here to help you understand circuits. You can ask me about components, how they work, or for help analyzing your circuit.';
    }

    // Add a small delay to simulate thinking
    setTimeout( () => {
      this.addMessage( response, false );
    }, 500 );
  }
}

circuitConstructionKitDc.register( 'CircuitChatBox', CircuitChatBox ); 