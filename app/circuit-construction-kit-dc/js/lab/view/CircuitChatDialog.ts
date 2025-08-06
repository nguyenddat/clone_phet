import Dialog from '../../../../sun/js/Dialog.js';
import Node from '../../../../scenery/js/nodes/Node.js';
import VBox from '../../../../scenery/js/layout/nodes/VBox.js';
import HBox from '../../../../scenery/js/layout/nodes/HBox.js';
import Text from '../../../../scenery/js/nodes/Text.js';
import Rectangle from '../../../../scenery/js/nodes/Rectangle.js';
import RectangularPushButton from '../../../../sun/js/buttons/RectangularPushButton.js';
import TextBox from '../../../../sun/js/TextBox.js';
import PhetFont from '../../../../scenery-phet/js/PhetFont.js';
import Tandem from '../../../../tandem/js/Tandem.js';
import circuitConstructionKitDc from '../../circuitConstructionKitDc.js';

interface ChatMessage {
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default class CircuitChatDialog extends Dialog {
  private messages: ChatMessage[] = [];
  private messageContainer: VBox;
  private inputField: TextBox;
  private sendButton: RectangularPushButton;

  public constructor( circuitSnapshot: any, tandem: Tandem ) {
    // Create message container with proper constraints
    const messageContainer = new VBox( {
      spacing: 15,
      align: 'left',
      maxWidth: 680, // Fit within background width minus padding
      minHeight: 380, // Fit within background height minus padding
      maxHeight: 380
    } );

    // Create input field - larger size
    const inputField = new TextBox( '', {
      font: new PhetFont( 16 ),
      maxWidth: 600,
      minWidth: 600,
      textBoxWidth: 600,
      textBoxHeight: 50,
      cornerRadius: 8
    } );

    // Create send button - larger size
    const sendButton = new RectangularPushButton( {
      content: new Text( 'Send', { font: new PhetFont( 16 ), fill: 'white' } ),
      baseColor: 'rgb( 0, 150, 255 )',
      minWidth: 100,
      minHeight: 50,
      tandem: tandem.createTandem( 'sendButton' )
    } );

    // Create input area
    const inputArea = new HBox( {
      spacing: 15,
      children: [ inputField, sendButton ]
    } );

    // Create a background for the message area
    const messageBackground = new Rectangle( {
      fill: 'white',
      stroke: 'rgb( 200, 200, 200 )',
      lineWidth: 2,
      cornerRadius: 10,
      rectWidth: 720,
      rectHeight: 420
    } );

    // Create a container that properly positions the message container
    const messageAreaContainer = new Node();
    messageAreaContainer.addChild( messageBackground );
    messageAreaContainer.addChild( messageContainer );

    // Position message container within background with proper bounds
    messageContainer.left = 10;
    messageContainer.top = 10;

    // Create main content with larger spacing and fonts
    const content = new VBox( {
      spacing: 25,
      children: [
        new Text( 'Circuit Chat Assistant', { 
          font: new PhetFont( 24 ), 
          fill: 'rgb( 0, 100, 200 )' 
        } ),
        messageAreaContainer,
        inputArea
      ]
    } );

    super( content, {
      tandem: tandem,
      closeButtonColor: 'rgb( 0, 150, 255 )',
      fill: 'rgb( 250, 250, 250 )',
      stroke: 'rgb( 0, 150, 255 )',
      lineWidth: 3,
      cornerRadius: 15,
      minWidth: 750,
      minHeight: 600
    } );

    // Store references
    this.messageContainer = messageContainer;
    this.inputField = inputField;
    this.sendButton = sendButton;

    // Setup event listeners
    this.sendButton.addListener( () => this.handleSendMessage() );
    
    // Add welcome message
    this.addMessage( 'Hello! I can help you with your circuit. What would you like to know?', false );
  }

  private handleSendMessage(): void {
    const message = this.inputField.text.trim();
    if ( message.length > 0 ) {
      this.addMessage( message, true );
      this.inputField.text = ''; // Clear input field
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

    // Larger font for messages with proper maxWidth
    const textNode = new Text( message.text, {
      font: new PhetFont( 16 ),
      fill: textColor,
      maxWidth: 400 // Smaller to ensure proper fitting
    } );

    // Add padding around text
    const padding = 15;
    const background = new Rectangle( {
      fill: backgroundColor,
      stroke: message.isUser ? 'rgb( 0, 120, 200 )' : 'rgb( 200, 200, 200 )',
      lineWidth: 1,
      cornerRadius: 12,
      rectWidth: textNode.width + (padding * 2),
      rectHeight: textNode.height + (padding * 2)
    } );

    const container = new Node( {
      children: [ background, textNode ]
    } );

    // Center text within background
    textNode.center = background.center;

    // Align message based on sender within the available space
    if ( message.isUser ) {
      container.right = 500; // Align user messages to right
    } else {
      container.left = 0; // Align bot messages to left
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

circuitConstructionKitDc.register( 'CircuitChatDialog', CircuitChatDialog );