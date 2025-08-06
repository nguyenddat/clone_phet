// Copyright 2017-2023, University of Colorado Boulder

/**
 * The view for the Lab screen.
 *
 * @author Sam Reid (PhET Interactive Simulations)
 */

import CircuitConstructionKitCommonStrings from '../../../../circuit-construction-kit-common/js/CircuitConstructionKitCommonStrings.js';
import CircuitConstructionKitModel from '../../../../circuit-construction-kit-common/js/model/CircuitConstructionKitModel.js';
import CCKCScreenView, { CCKCScreenViewOptions } from '../../../../circuit-construction-kit-common/js/view/CCKCScreenView.js';
import CircuitElementToolFactory from '../../../../circuit-construction-kit-common/js/view/CircuitElementToolFactory.js';
import merge from '../../../../phet-core/js/merge.js';
import PhetFont from '../../../../scenery-phet/js/PhetFont.js';
import Text from '../../../../scenery/js/nodes/Text.js';
import RichText from '../../../../scenery/js/nodes/RichText.js';
import RectangularPushButton from '../../../../sun/js/buttons/RectangularPushButton.js';
import { CarouselItem } from '../../../../sun/js/Carousel.js';
import Tandem from '../../../../tandem/js/Tandem.js';
import circuitConstructionKitDc from '../../circuitConstructionKitDc.js';
import HBox from '../../../../scenery/js/layout/nodes/HBox.js';
import VBox from '../../../../scenery/js/layout/nodes/VBox.js';
import Path from '../../../../scenery/js/nodes/Path.js';
import Shape from '../../../../kite/js/Shape.js';
import Rectangle from '../../../../scenery/js/nodes/Rectangle.js';
import Node from '../../../../scenery/js/nodes/Node.js';




class LabScreenView extends CCKCScreenView {

  public constructor( model: CircuitConstructionKitModel, tandem: Tandem, options?: CCKCScreenViewOptions ) {

    const circuitElementToolFactory = new CircuitElementToolFactory(
      model.circuit,
      model.showLabelsProperty,
      model.viewTypeProperty,
      point => this.circuitNode.globalToLocalPoint( point ),
      tandem.createTandem( 'circuitElementToolbox' ).createTandem( 'carousel' ).createTandem( 'circuitElementTools' )
    );

    const realBulbItem: CarouselItem = {
      createNode: ( tandem: Tandem ) => {
        return circuitElementToolFactory.createLightBulbToolNode(
          tandem,
          model.circuit.realLightBulbGroup!,
          CircuitConstructionKitCommonStrings.realBulbStringProperty,
          true,
          model.addRealBulbsProperty
        );
      },
      tandemName: 'realBulbToolNode',

      alignBoxOptions: {

        // PhET-iO clients can control the visibleProperty of the realBulbToolNode in studio, or through the checkbox.
        // It is the same Property
        visibleProperty: model.addRealBulbsProperty
      }
    };

    // Tool nodes that appear on every screen. Pagination for the carousel, each page should begin with wire node
    const circuitElementToolNodes = [

      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createWireToolNode( tandem ), tandemName: 'wireToolNode1' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createRightBatteryToolNode( tandem ), tandemName: 'batteryToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createLightBulbToolNode( tandem, model.circuit.lightBulbGroup ), tandemName: 'lightBulbToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createResistorToolNode( tandem ), tandemName: 'resistorToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createSwitchToolNode( tandem ), tandemName: 'switchToolNode' },

      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createWireToolNode( tandem ), tandemName: 'wireToolNode2' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createFuseToolNode( tandem ), tandemName: 'fuseToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createExtremeBatteryToolNode( tandem ), tandemName: 'extremeBatteryToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createExtremeBulbToolNode( tandem ), tandemName: 'extremeBulbToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createExtremeResistorToolNode( tandem ), tandemName: 'extremeResistorToolNode' },

      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createWireToolNode( tandem ), tandemName: 'wireToolNode3' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createDollarBillToolNode( tandem ), tandemName: 'dollarBillToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createPaperClipToolNode( tandem ), tandemName: 'paperClipToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createCoinToolNode( tandem ), tandemName: 'coinToolNode' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createEraserToolNode( tandem ), tandemName: 'eraserToolNode' },

      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createWireToolNode( tandem ), tandemName: 'wireToolNode4' },
      { createNode: ( tandem: Tandem ) => circuitElementToolFactory.createPencilToolNode( tandem ), tandemName: 'pencilToolNode' },

      realBulbItem // The automatic scrolling function assumes this be on the last page.
    ];

    // Check the assumption that the real light bulb tool node remains on the last page, so we can scroll to it
    // without breaking the modularity of the pagination code.
    assert && assert( circuitElementToolNodes.indexOf( realBulbItem ) >= circuitElementToolNodes.length - 5, 'realLightBulbToolNode should be' +
                                                                                                             ' on the last page' );
    super( model, circuitElementToolNodes, tandem, merge( {
      showSeriesAmmeters: true
    }, options ) );

    // Create loading spinner
    const createLoadingSpinner = () => {
      const spinnerRadius = 8;
      const spinnerShape = new Shape()
        .arc( 0, 0, spinnerRadius, 0, Math.PI * 1.5, false )
        .lineTo( 0, 0 );
      
      const spinner = new Path( spinnerShape, {
        fill: 'white',
        stroke: 'white',
        lineWidth: 2
      } );
      
      // Animate the spinner
      const animateSpinner = () => {
        spinner.rotation += 0.2;
        if ( spinner.parent ) {
          requestAnimationFrame( animateSpinner );
        }
      };
      
      // Start animation immediately
      animateSpinner();
      
      return spinner;
    };

    // Create loading content
    const loadingSpinner = createLoadingSpinner();
    const loadingText = new Text( 'Đang xử lý...', { font: new PhetFont( 16 ), fill: 'white' } );
    const loadingContent = new HBox( {
      children: [ loadingSpinner, loadingText ],
      spacing: 8
    } );


    
    // Create normal button
    const normalButton = new RectangularPushButton( {
      content: new Text( 'Explain chatbot', { font: new PhetFont( 16 ), fill: 'white' } ),
      baseColor: 'rgb( 0, 150, 255 )',
      right: this.layoutBounds.right - 20,
      bottom: this.layoutBounds.bottom - 20,
      xMargin: 10,
      yMargin: 8,
      tandem: tandem.createTandem( 'logCircuitButton' ),
      listener: async () => {
        try {
          // Show loading state
          normalButton.visible = false;
          loadingButton.visible = true;
          
          // Get user question from prompt
          const userQuestion = prompt('Nhập câu hỏi của bạn về mạch điện:');
          
          // If user cancels or enters empty question, return to normal state
          if (!userQuestion || userQuestion.trim() === '') {
            console.log('No question provided, cancelling API call');
            normalButton.visible = true;
            loadingButton.visible = false;
            return;
          }
          
          const { devices, connections } = model.circuit.getCircuitSnapshot();          
          // Convert Set objects to arrays for JSON serialization
          const connectionsArray = connections.map(connectionSet => Array.from(connectionSet));
          
          const requestData = {
            graph: {
              devices: devices,
              connections: connectionsArray
            },
            question: userQuestion.trim()
          };
          
          console.log('Sending request to API:', requestData);
          
          // Call the API
          const response = await fetch('http://localhost:8000/api/physics/elec/explain', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestData)
          });
          
          if (response.ok) {
            const result = await response.json();
            console.log('API Response:', result);
            console.log('Response text:', result.response);
            
            // Show response using alert
            const responseText = result.response || 'Không có câu trả lời';
            console.log('About to show alert with response:', responseText);
            alert(responseText);
          } else {
            console.error('API Error:', response.status, response.statusText);
            const errorText = await response.text();
            console.error('Error details:', errorText);
            alert(`❌ Lỗi API\n\nLỗi khi gọi API:\n\nMã lỗi: ${response.status}\nMô tả: ${response.statusText}\n\nChi tiết:\n${errorText}`);
          }
          
        } catch ( error ) {
          console.error( 'Error calling API:', error );
          const errorMessage = error instanceof Error ? error.message : 'Unknown error occurred';
          alert(`❌ Lỗi kết nối\n\nĐã xảy ra lỗi khi kết nối đến API:\n\n${errorMessage}`);
        } finally {
          // Always restore normal state
          normalButton.visible = true;
          loadingButton.visible = false;
        }
      }
    } );

    // Create loading button (initially hidden)
    const loadingButton = new RectangularPushButton( {
      content: loadingContent,
      baseColor: 'rgb( 100, 100, 100 )', // Gray color for loading state
      right: this.layoutBounds.right - 20,
      bottom: this.layoutBounds.bottom - 20,
      xMargin: 10,
      yMargin: 8,
      tandem: tandem.createTandem( 'loadingButton' ),
      enabled: false, // Disabled during loading
      listener: () => {
        // No action during loading
      }
    } );

    // Initially show normal button, hide loading button
    loadingButton.visible = false;

    this.addChild( normalButton );
    this.addChild( loadingButton );

    // Scroll to the real bulbs if selected, but not on startup
    model.addRealBulbsProperty.link( addRealBulbs => {
      this.circuitElementToolbox.carousel.setItemVisible( realBulbItem, addRealBulbs );

      if ( addRealBulbs ) {
        this.circuitElementToolbox.carousel.scrollToItem( realBulbItem );
      }
    } );
  }


}

circuitConstructionKitDc.register( 'LabScreenView', LabScreenView );
export default LabScreenView;