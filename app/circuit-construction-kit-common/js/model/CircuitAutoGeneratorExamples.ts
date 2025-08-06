// Copyright 2024, University of Colorado Boulder

/**
 * CircuitAutoGeneratorExamples - Example API response formats for automatic circuit generation
 * 
 * @author Your Name
 */

import type { CircuitSpec } from './CircuitAutoGenerator.js';

/**
 * Example 1: Simple series circuit with battery, resistor, and light bulb
 */
export const simpleSeriesCircuit: CircuitSpec = {
  elements: [
    {
      id: 'battery1',
      type: 'battery',
      position: { x: 0, y: 0 },
      properties: {
        voltage: 9.0,
        batteryType: 'normal',
        isReversible: true
      },
      connections: [
        {
          from: 'battery1',
          to: 'resistor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor1',
      type: 'resistor',
      position: { x: 1, y: 0 },
      properties: {
        resistance: 10.0,
        resistorType: 'resistor'
      },
      connections: [
        {
          from: 'resistor1',
          to: 'battery1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor1',
          to: 'bulb1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'bulb1',
      type: 'lightbulb',
      position: { x: 2, y: 0 },
      properties: {
        isReal: false
      },
      connections: [
        {
          from: 'bulb1',
          to: 'resistor1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'bulb1',
          to: 'battery1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 100,
    spacing: 50,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'Simple Series Circuit',
    description: 'A basic series circuit with battery, resistor, and light bulb',
    difficulty: 'easy',
    tags: ['series', 'basic', 'dc']
  }
};

/**
 * Example 2: Parallel circuit with multiple resistors
 */
export const parallelCircuit: CircuitSpec = {
  elements: [
    {
      id: 'battery1',
      type: 'battery',
      position: { x: 0, y: 0 },
      properties: {
        voltage: 12.0,
        batteryType: 'normal'
      },
      connections: [
        {
          from: 'battery1',
          to: 'wire1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        },
        {
          from: 'battery1',
          to: 'wire4',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        }
      ]
    },
    {
      id: 'wire1',
      type: 'wire',
      position: { x: 1, y: 0 },
      properties: {},
      connections: [
        {
          from: 'wire1',
          to: 'battery1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'wire1',
          to: 'resistor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        },
        {
          from: 'wire1',
          to: 'resistor2',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor1',
      type: 'resistor',
      position: { x: 2, y: -1 },
      properties: {
        resistance: 20.0,
        resistorType: 'resistor'
      },
      connections: [
        {
          from: 'resistor1',
          to: 'wire1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor1',
          to: 'wire2',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor2',
      type: 'resistor',
      position: { x: 2, y: 1 },
      properties: {
        resistance: 30.0,
        resistorType: 'resistor'
      },
      connections: [
        {
          from: 'resistor2',
          to: 'wire1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor2',
          to: 'wire2',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'wire2',
      type: 'wire',
      position: { x: 3, y: 0 },
      properties: {},
      connections: [
        {
          from: 'wire2',
          to: 'resistor1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'wire2',
          to: 'resistor2',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'wire2',
          to: 'wire4',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'wire4',
      type: 'wire',
      position: { x: 1, y: 2 },
      properties: {},
      connections: [
        {
          from: 'wire4',
          to: 'battery1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        },
        {
          from: 'wire4',
          to: 'wire2',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 120,
    spacing: 60,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'Parallel Resistor Circuit',
    description: 'A parallel circuit with two resistors',
    difficulty: 'medium',
    tags: ['parallel', 'resistors', 'dc']
  }
};

/**
 * Example 3: Complex circuit with switches and multiple components
 */
export const complexCircuit: CircuitSpec = {
  elements: [
    {
      id: 'battery1',
      type: 'battery',
      position: { x: 0, y: 0 },
      properties: {
        voltage: 15.0,
        batteryType: 'normal'
      },
      connections: [
        {
          from: 'battery1',
          to: 'switch1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'switch1',
      type: 'switch',
      position: { x: 1, y: 0 },
      properties: {
        isClosed: true
      },
      connections: [
        {
          from: 'switch1',
          to: 'battery1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'switch1',
          to: 'resistor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor1',
      type: 'resistor',
      position: { x: 2, y: 0 },
      properties: {
        resistance: 50.0,
        resistorType: 'resistor'
      },
      connections: [
        {
          from: 'resistor1',
          to: 'switch1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor1',
          to: 'bulb1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'bulb1',
      type: 'lightbulb',
      position: { x: 3, y: 0 },
      properties: {
        isReal: false
      },
      connections: [
        {
          from: 'bulb1',
          to: 'resistor1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'bulb1',
          to: 'ammeter1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'ammeter1',
      type: 'ammeter',
      position: { x: 4, y: 0 },
      properties: {},
      connections: [
        {
          from: 'ammeter1',
          to: 'bulb1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'ammeter1',
          to: 'capacitor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'capacitor1',
      type: 'capacitor',
      position: { x: 5, y: 0 },
      properties: {
        capacitance: 100.0
      },
      connections: [
        {
          from: 'capacitor1',
          to: 'ammeter1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'capacitor1',
          to: 'battery1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 100,
    spacing: 50,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'Complex DC Circuit',
    description: 'A complex circuit with switch, resistor, light bulb, ammeter, and capacitor',
    difficulty: 'hard',
    tags: ['complex', 'dc', 'measurement']
  }
};

/**
 * Example 4: AC circuit with inductor and capacitor
 */
export const acCircuit: CircuitSpec = {
  elements: [
    {
      id: 'ac_source1',
      type: 'ac_voltage',
      position: { x: 0, y: 0 },
      properties: {
        frequency: 60.0,
        amplitude: 12.0
      },
      connections: [
        {
          from: 'ac_source1',
          to: 'inductor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'inductor1',
      type: 'inductor',
      position: { x: 1, y: 0 },
      properties: {
        inductance: 0.1
      },
      connections: [
        {
          from: 'inductor1',
          to: 'ac_source1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'inductor1',
          to: 'resistor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor1',
      type: 'resistor',
      position: { x: 2, y: 0 },
      properties: {
        resistance: 100.0,
        resistorType: 'resistor'
      },
      connections: [
        {
          from: 'resistor1',
          to: 'inductor1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor1',
          to: 'capacitor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'capacitor1',
      type: 'capacitor',
      position: { x: 3, y: 0 },
      properties: {
        capacitance: 10.0
      },
      connections: [
        {
          from: 'capacitor1',
          to: 'resistor1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'capacitor1',
          to: 'ac_source1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 120,
    spacing: 60,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'RLC AC Circuit',
    description: 'An RLC circuit with AC voltage source',
    difficulty: 'hard',
    tags: ['ac', 'rlc', 'resonance']
  }
};

/**
 * Example 5: Circuit with fuse protection
 */
export const protectedCircuit: CircuitSpec = {
  elements: [
    {
      id: 'battery1',
      type: 'battery',
      position: { x: 0, y: 0 },
      properties: {
        voltage: 24.0,
        batteryType: 'normal'
      },
      connections: [
        {
          from: 'battery1',
          to: 'fuse1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'fuse1',
      type: 'fuse',
      position: { x: 1, y: 0 },
      properties: {
        maxCurrent: 2.0
      },
      connections: [
        {
          from: 'fuse1',
          to: 'battery1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'fuse1',
          to: 'resistor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor1',
      type: 'resistor',
      position: { x: 2, y: 0 },
      properties: {
        resistance: 5.0,
        resistorType: 'resistor'
      },
      connections: [
        {
          from: 'resistor1',
          to: 'fuse1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor1',
          to: 'battery1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 100,
    spacing: 50,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'Protected Circuit',
    description: 'A circuit with fuse protection',
    difficulty: 'medium',
    tags: ['protection', 'fuse', 'safety']
  }
};

/**
 * Example 6: Household object circuit
 */
export const householdCircuit: CircuitSpec = {
  elements: [
    {
      id: 'battery1',
      type: 'battery',
      position: { x: 0, y: 0 },
      properties: {
        voltage: 9.0,
        batteryType: 'normal'
      },
      connections: [
        {
          from: 'battery1',
          to: 'coin1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'coin1',
      type: 'resistor',
      position: { x: 1, y: 0 },
      properties: {
        resistance: 0.001,
        resistorType: 'household'
      },
      connections: [
        {
          from: 'coin1',
          to: 'battery1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'coin1',
          to: 'bulb1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'bulb1',
      type: 'lightbulb',
      position: { x: 2, y: 0 },
      properties: {
        isReal: true
      },
      connections: [
        {
          from: 'bulb1',
          to: 'coin1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'bulb1',
          to: 'battery1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 100,
    spacing: 50,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'Household Object Circuit',
    description: 'A circuit using household objects as resistors',
    difficulty: 'easy',
    tags: ['household', 'real-world', 'conductivity']
  }
};

/**
 * Example 7: Extreme values circuit
 */
export const extremeCircuit: CircuitSpec = {
  elements: [
    {
      id: 'battery1',
      type: 'battery',
      position: { x: 0, y: 0 },
      properties: {
        voltage: 1000.0,
        batteryType: 'extreme'
      },
      connections: [
        {
          from: 'battery1',
          to: 'resistor1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    },
    {
      id: 'resistor1',
      type: 'resistor',
      position: { x: 1, y: 0 },
      properties: {
        resistance: 1000000.0,
        resistorType: 'extreme_resistor'
      },
      connections: [
        {
          from: 'resistor1',
          to: 'battery1',
          fromSocket: 'left_socket',
          toSocket: 'right_socket'
        },
        {
          from: 'resistor1',
          to: 'battery1',
          fromSocket: 'right_socket',
          toSocket: 'left_socket'
        }
      ]
    }
  ],
  layout: {
    gridSize: 100,
    spacing: 50,
    startPosition: { x: 0, y: 0 }
  },
  metadata: {
    name: 'Extreme Values Circuit',
    description: 'A circuit with extreme voltage and resistance values',
    difficulty: 'hard',
    tags: ['extreme', 'high-voltage', 'high-resistance']
  }
};

/**
 * All example circuits
 */
export const allExamples = {
  simpleSeriesCircuit,
  parallelCircuit,
  complexCircuit,
  acCircuit,
  protectedCircuit,
  householdCircuit,
  extremeCircuit
};

/**
 * Get example by name
 */
export function getExampleByName(name: string): CircuitSpec | null {
  const examples = allExamples as Record<string, CircuitSpec>;
  return examples[name] || null;
}

/**
 * Get all example names
 */
export function getAllExampleNames(): string[] {
  return Object.keys(allExamples);
} 