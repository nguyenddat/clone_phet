// Copyright 2024, University of Colorado Boulder

/**
 * CircuitAutoGenerator - Handles automatic circuit generation from API responses
 * 
 * @author Your Name
 */

import Vector2 from '../../../dot/js/Vector2.js';
import circuitConstructionKitCommon from '../circuitConstructionKitCommon.js';
import Circuit from './Circuit.js';
import CircuitElement from './CircuitElement.js';
import Battery from './Battery.js';
import Resistor from './Resistor.js';
import LightBulb from './LightBulb.js';
import Switch from './Switch.js';
import Wire from './Wire.js';
import Capacitor from './Capacitor.js';
import Inductor from './Inductor.js';
import Fuse from './Fuse.js';
import SeriesAmmeter from './SeriesAmmeter.js';
import ACVoltage from './ACVoltage.js';
import Vertex from './Vertex.js';
import ResistorType from './ResistorType.js';
import BatteryType from './BatteryType.js';

// API Response Format Types
export interface CircuitElementSpec {
  id: string;
  type: 'battery' | 'resistor' | 'lightbulb' | 'switch' | 'wire' | 'capacitor' | 'inductor' | 'fuse' | 'ammeter' | 'ac_voltage';
  position: {
    x: number;
    y: number;
  };
  properties: {
    // Battery properties
    voltage?: number;
    batteryType?: 'normal' | 'extreme';
    isReversible?: boolean;
    
    // Resistor properties
    resistance?: number;
    resistorType?: 'resistor' | 'extreme_resistor' | 'household';
    
    // LightBulb properties
    isReal?: boolean;
    
    // Switch properties
    isClosed?: boolean;
    
    // Wire properties
    resistivity?: number;
    
    // Capacitor properties
    capacitance?: number;
    
    // Inductor properties
    inductance?: number;
    
    // Fuse properties
    maxCurrent?: number;
    
    // AC Voltage properties
    frequency?: number;
    amplitude?: number;
    
    // Common properties
    isEditable?: boolean;
    isDisposable?: boolean;
    label?: string;
  };
  connections: Array<{
    from: string; // ID of the element this connects from
    to: string;   // ID of the element this connects to
    fromSocket: 'left_socket' | 'right_socket';
    toSocket: 'left_socket' | 'right_socket';
  }>;
}

export interface CircuitSpec {
  elements: CircuitElementSpec[];
  layout?: {
    gridSize?: number;
    spacing?: number;
    startPosition?: { x: number; y: number };
  };
  metadata?: {
    name?: string;
    description?: string;
    difficulty?: 'easy' | 'medium' | 'hard';
    tags?: string[];
  };
}

export interface CircuitGenerationResult {
  success: boolean;
  circuit?: Circuit;
  elements?: CircuitElement[];
  vertices?: Vertex[];
  errors?: string[];
  warnings?: string[];
}

/**
 * CircuitAutoGenerator class handles the automatic generation of circuits from API specifications
 */
export default class CircuitAutoGenerator {
  
  private circuit: Circuit;
  private elementMap: Map<string, CircuitElement> = new Map();
  private vertexMap: Map<string, Vertex> = new Map();
  private errors: string[] = [];
  private warnings: string[] = [];

  constructor(circuit: Circuit) {
    this.circuit = circuit;
  }

  /**
   * Generate a circuit from API specification
   */
  public generateCircuit(spec: CircuitSpec): CircuitGenerationResult {
    this.reset();
    
    try {
      // Validate specification
      this.validateSpec(spec);
      
      // Create vertices for all elements
      this.createVertices(spec);
      
      // Create circuit elements
      this.createCircuitElements(spec);
      
      // Connect elements
      this.connectElements(spec);
      
      // Validate final circuit
      this.validateCircuit();
      
      return {
        success: true,
        circuit: this.circuit,
        elements: Array.from(this.elementMap.values()),
        vertices: Array.from(this.vertexMap.values()),
        warnings: this.warnings
      };
      
    } catch (error) {
      this.errors.push(error instanceof Error ? error.message : String(error));
      return {
        success: false,
        errors: this.errors,
        warnings: this.warnings
      };
    }
  }

  /**
   * Reset internal state
   */
  private reset(): void {
    this.elementMap.clear();
    this.vertexMap.clear();
    this.errors = [];
    this.warnings = [];
  }

  /**
   * Validate the circuit specification
   */
  private validateSpec(spec: CircuitSpec): void {
    if (!spec.elements || spec.elements.length === 0) {
      throw new Error('Circuit specification must contain at least one element');
    }

    // Check for duplicate IDs
    const ids = new Set<string>();
    for (const element of spec.elements) {
      if (ids.has(element.id)) {
        throw new Error(`Duplicate element ID: ${element.id}`);
      }
      ids.add(element.id);
    }

    // Validate element types
    const validTypes = ['battery', 'resistor', 'lightbulb', 'switch', 'wire', 'capacitor', 'inductor', 'fuse', 'ammeter', 'ac_voltage'];
    for (const element of spec.elements) {
      if (!validTypes.includes(element.type)) {
        throw new Error(`Invalid element type: ${element.type}`);
      }
    }
  }

  /**
   * Create vertices for all circuit elements
   */
  private createVertices(spec: CircuitSpec): void {
    const gridSize = spec.layout?.gridSize || 100;
    const spacing = spec.layout?.spacing || 50;
    const startPos = spec.layout?.startPosition || { x: 0, y: 0 };

    for (const element of spec.elements) {
      const pos = new Vector2(
        startPos.x + element.position.x * gridSize,
        startPos.y + element.position.y * gridSize
      );

      // Create vertex pair for this element
      const [startVertex, endVertex] = this.circuit.createVertexPairArray(pos, this.getElementLength(element));
      
      // Store vertices with element ID
      this.vertexMap.set(`${element.id}_start`, startVertex);
      this.vertexMap.set(`${element.id}_end`, endVertex);
    }
  }

  /**
   * Get the length for a circuit element type
   */
  private getElementLength(element: CircuitElementSpec): number {
    switch (element.type) {
      case 'battery':
        return 80; // BATTERY_LENGTH
      case 'resistor':
        return 60; // RESISTOR_LENGTH
      case 'lightbulb':
        return 40; // LIGHT_BULB_LENGTH
      case 'switch':
        return 60; // SWITCH_LENGTH
      case 'wire':
        return 100; // WIRE_LENGTH
      case 'capacitor':
        return 60; // CAPACITOR_LENGTH
      case 'inductor':
        return 60; // INDUCTOR_LENGTH
      case 'fuse':
        return 60; // FUSE_LENGTH
      case 'ammeter':
        return 40; // AMMETER_LENGTH
      case 'ac_voltage':
        return 80; // AC_VOLTAGE_LENGTH
      default:
        return 60;
    }
  }

  /**
   * Create circuit elements from specification
   */
  private createCircuitElements(spec: CircuitSpec): void {
    for (const elementSpec of spec.elements) {
      const startVertex = this.vertexMap.get(`${elementSpec.id}_start`)!;
      const endVertex = this.vertexMap.get(`${elementSpec.id}_end`)!;

      const circuitElement = this.createCircuitElement(elementSpec, startVertex, endVertex);
      this.elementMap.set(elementSpec.id, circuitElement);
    }
  }

  /**
   * Create a specific circuit element based on type
   */
  private createCircuitElement(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex): CircuitElement {
    const tandem = this.circuit.tandem.createTandem(elementSpec.id);

    switch (elementSpec.type) {
      case 'battery':
        return this.createBattery(elementSpec, startVertex, endVertex, tandem);
      case 'resistor':
        return this.createResistor(elementSpec, startVertex, endVertex, tandem);
      case 'lightbulb':
        return this.createLightBulb(elementSpec, startVertex, endVertex, tandem);
      case 'switch':
        return this.createSwitch(elementSpec, startVertex, endVertex, tandem);
      case 'wire':
        return this.createWire(elementSpec, startVertex, endVertex, tandem);
      case 'capacitor':
        return this.createCapacitor(elementSpec, startVertex, endVertex, tandem);
      case 'inductor':
        return this.createInductor(elementSpec, startVertex, endVertex, tandem);
      case 'fuse':
        return this.createFuse(elementSpec, startVertex, endVertex, tandem);
      case 'ammeter':
        return this.createAmmeter(elementSpec, startVertex, endVertex, tandem);
      case 'ac_voltage':
        return this.createACVoltage(elementSpec, startVertex, endVertex, tandem);
      default:
        throw new Error(`Unsupported element type: ${elementSpec.type}`);
    }
  }

  private createBattery(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Battery {
    const batteryType: BatteryType = elementSpec.properties.batteryType === 'extreme' ? 'extreme' : 'normal';
    const voltage = elementSpec.properties.voltage || Battery.VOLTAGE_DEFAULT;
    
    return this.circuit.batteryGroup.createNextElement(startVertex, endVertex, {
      voltage: voltage,
      batteryType: batteryType
    });
  }

  private createResistor(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Resistor {
    let resistorType: ResistorType;
    switch (elementSpec.properties.resistorType) {
      case 'extreme_resistor':
        resistorType = ResistorType.EXTREME_RESISTOR;
        break;
      case 'household':
        resistorType = ResistorType.HOUSEHOLD_OBJECT;
        break;
      default:
        resistorType = ResistorType.RESISTOR;
    }

    const resistance = elementSpec.properties.resistance || resistorType.defaultResistance;
    
    return this.circuit.resistorGroup.createNextElement(startVertex, endVertex, resistorType, {
      resistance: resistance
    });
  }

  private createLightBulb(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): LightBulb {
    const isReal = elementSpec.properties.isReal || false;
    const group = isReal ? this.circuit.realLightBulbGroup : this.circuit.lightBulbGroup;
    
    if (!group) {
      throw new Error('Light bulb group not available');
    }
    
    return group.createNextElement(startVertex, endVertex);
  }

  private createSwitch(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Switch {
    const isClosed = elementSpec.properties.isClosed || false;
    
    const switchElement = this.circuit.switchGroup.createNextElement(startVertex, endVertex);
    if (isClosed) {
      switchElement.isClosedProperty.set(true);
    }
    
    return switchElement;
  }

  private createWire(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Wire {
    return this.circuit.wireGroup.createNextElement(startVertex, endVertex);
  }

  private createCapacitor(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Capacitor {
    if (!this.circuit.capacitorGroup) {
      throw new Error('Capacitor group not available');
    }
    
    const capacitance = elementSpec.properties.capacitance || 1.0;
    
    return this.circuit.capacitorGroup.createNextElement(startVertex, endVertex, {
      capacitance: capacitance
    });
  }

  private createInductor(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Inductor {
    if (!this.circuit.inductorGroup) {
      throw new Error('Inductor group not available');
    }
    
    const inductance = elementSpec.properties.inductance || 1.0;
    
    return this.circuit.inductorGroup.createNextElement(startVertex, endVertex, {
      inductance: inductance
    });
  }

  private createFuse(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): Fuse {
    const maxCurrent = elementSpec.properties.maxCurrent || 5.0;
    
    return this.circuit.fuseGroup.createNextElement(startVertex, endVertex, {
      maxCurrent: maxCurrent
    });
  }

  private createAmmeter(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): SeriesAmmeter {
    if (!this.circuit.seriesAmmeterGroup) {
      throw new Error('Ammeter group not available');
    }
    
    return this.circuit.seriesAmmeterGroup.createNextElement(startVertex, endVertex);
  }

  private createACVoltage(elementSpec: CircuitElementSpec, startVertex: Vertex, endVertex: Vertex, tandem: any): ACVoltage {
    if (!this.circuit.acVoltageGroup) {
      throw new Error('AC Voltage group not available');
    }
    
    const frequency = elementSpec.properties.frequency || 60.0;
    const amplitude = elementSpec.properties.amplitude || 9.0;
    
    return this.circuit.acVoltageGroup.createNextElement(startVertex, endVertex, {
      frequency: frequency,
      amplitude: amplitude
    });
  }

  /**
   * Connect circuit elements based on specification
   */
  private connectElements(spec: CircuitSpec): void {
    for (const elementSpec of spec.elements) {
      for (const connection of elementSpec.connections) {
        const fromElement = this.elementMap.get(connection.from);
        const toElement = this.elementMap.get(connection.to);
        
        if (!fromElement || !toElement) {
          this.warnings.push(`Connection not found: ${connection.from} -> ${connection.to}`);
          continue;
        }

        // Determine which vertices to connect based on socket specification
        const fromVertex = connection.fromSocket === 'left_socket' ? 
          fromElement.startVertexProperty.get() : fromElement.endVertexProperty.get();
        const toVertex = connection.toSocket === 'left_socket' ? 
          toElement.startVertexProperty.get() : toElement.endVertexProperty.get();

        // Connect vertices if they're not already connected
        if (fromVertex !== toVertex) {
          this.circuit.connect(toVertex, fromVertex);
        }
      }
    }
  }

  /**
   * Validate the generated circuit
   */
  private validateCircuit(): void {
    // Check for orphaned vertices
    const orphanedVertices = this.circuit.vertexGroup.array.filter(vertex => 
      this.circuit.countCircuitElements(vertex) === 0
    );
    
    if (orphanedVertices.length > 0) {
      this.warnings.push(`Found ${orphanedVertices.length} orphaned vertices`);
    }

    // Check for disconnected components
    const allVertices = this.circuit.vertexGroup.array;
    if (allVertices.length > 0) {
      const connectedVertices = this.circuit.findAllConnectedVertices(allVertices[0]);
      if (connectedVertices.length !== allVertices.length) {
        this.warnings.push('Circuit contains disconnected components');
      }
    }
  }

  /**
   * Generate API response format from existing circuit
   */
  public static generateCircuitSpec(circuit: Circuit): CircuitSpec {
    const snapshot = circuit.getCircuitSnapshot();
    const elements: CircuitElementSpec[] = [];

    // Convert snapshot to API format
    for (const device of snapshot.devices) {
      const element: CircuitElementSpec = {
        id: device.name,
        type: device.type as any,
        position: { x: 0, y: 0 }, // Would need to be calculated from actual positions
        properties: device.properties,
        connections: []
      };
      elements.push(element);
    }

    // Add connections
    for (const connection of snapshot.connections) {
      const connectionArray = Array.from(connection);
      if (connectionArray.length === 2) {
        const [device1Socket, device2Socket] = connectionArray;
        const [device1, socket1] = device1Socket.split('.');
        const [device2, socket2] = device2Socket.split('.');
        
        // Find the element and add connection
        const element = elements.find(e => e.id === device1);
        if (element) {
          element.connections.push({
            from: device1,
            to: device2,
            fromSocket: socket1 as 'left_socket' | 'right_socket',
            toSocket: socket2 as 'left_socket' | 'right_socket'
          });
        }
      }
    }

    return {
      elements: elements,
      layout: {
        gridSize: 100,
        spacing: 50,
        startPosition: { x: 0, y: 0 }
      },
      metadata: {
        name: 'Generated Circuit',
        description: 'Circuit generated from simulation state',
        difficulty: 'medium',
        tags: ['auto-generated']
      }
    };
  }
}

circuitConstructionKitCommon.register('CircuitAutoGenerator', CircuitAutoGenerator); 