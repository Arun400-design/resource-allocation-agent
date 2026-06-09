import type { UserRole } from './types';

export type TestUser = {
  role: UserRole;
  username: string;
  password: string;
};

export const users: Record<string, TestUser> = {
  supervisor: { role: 'Manufacturing Supervisor', username: 'supervisor@example.com', password: 'Password123!' },
  planner: { role: 'Production Planner', username: 'planner@example.com', password: 'Password123!' },
  operator: { role: 'Operator', username: 'operator@example.com', password: 'Password123!' },
  maintenance: { role: 'Maintenance Engineer', username: 'maintenance@example.com', password: 'Password123!' },
  materialCoordinator: { role: 'Material Coordinator', username: 'materials@example.com', password: 'Password123!' },
  plantManager: { role: 'Plant Manager', username: 'manager@example.com', password: 'Password123!' },
  administrator: { role: 'System Administrator', username: 'admin@example.com', password: 'Password123!' }
};
