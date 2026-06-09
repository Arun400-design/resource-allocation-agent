import { randomInt, uniqueSuffix } from '../utils/random';
import type { MachineData, MaterialData, OperatorData, WorkOrderData } from './types';

/**
 * Creates a unique work order payload for UI and API tests.
 */
export function createWorkOrder(overrides: Partial<WorkOrderData> = {}): WorkOrderData {
  return {
    id: uniqueSuffix('WO'),
    product: 'Pump Cover',
    priority: 'High',
    requiredSkill: 'CNC',
    quantity: randomInt(20, 120),
    dueDate: new Date(Date.now() + 86_400_000).toISOString(),
    ...overrides
  };
}

/**
 * Creates a unique operator payload with manufacturing skills.
 */
export function createOperator(overrides: Partial<OperatorData> = {}): OperatorData {
  return {
    employeeId: uniqueSuffix('OP'),
    name: `Auto Operator ${randomInt(100, 999)}`,
    shift: 'Shift A',
    skills: ['CNC', 'Heat Treat'],
    availability: 'Available',
    ...overrides
  };
}

/**
 * Creates a unique machine payload with capacity and health status.
 */
export function createMachine(overrides: Partial<MachineData> = {}): MachineData {
  return {
    machineId: uniqueSuffix('M'),
    type: 'CNC Mill',
    capacity: 120,
    status: 'Available',
    ...overrides
  };
}

/**
 * Creates a material payload for reservation and shortage validation.
 */
export function createMaterial(overrides: Partial<MaterialData> = {}): MaterialData {
  return {
    materialId: uniqueSuffix('MAT'),
    description: 'Alloy Blank',
    availableQuantity: 500,
    requiredQuantity: 100,
    ...overrides
  };
}
