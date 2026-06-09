export type UserRole =
  | 'Manufacturing Supervisor'
  | 'Production Planner'
  | 'Operator'
  | 'Maintenance Engineer'
  | 'Material Coordinator'
  | 'Plant Manager'
  | 'System Administrator';

export type WorkOrderStatus = 'Planned' | 'Released' | 'In Progress' | 'Completed' | 'On Hold' | 'Cancelled';
export type MachineStatus = 'Available' | 'Running' | 'Idle' | 'Breakdown' | 'Maintenance';

export type WorkOrderData = {
  id: string;
  product: string;
  priority: 'Low' | 'Normal' | 'High' | 'Critical';
  requiredSkill: string;
  quantity: number;
  dueDate: string;
};

export type OperatorData = {
  employeeId: string;
  name: string;
  shift: string;
  skills: string[];
  availability: 'Available' | 'On Task' | 'Absent' | 'Off Shift';
};

export type MachineData = {
  machineId: string;
  type: string;
  capacity: number;
  status: MachineStatus;
};

export type MaterialData = {
  materialId: string;
  description: string;
  availableQuantity: number;
  requiredQuantity: number;
};
