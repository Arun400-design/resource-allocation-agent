import { test, expect } from '../../fixtures/test';
import { createMachine, createMaterial, createOperator, createWorkOrder } from '../../test-data/factories';
import { users } from '../../test-data/users';

test.describe('API contract coverage', () => {
  test.skip(process.env.RUN_API_CONTRACTS !== 'true', 'Set RUN_API_CONTRACTS=true when backend APIs are available.');

  test.beforeEach(async ({ logger }) => {
    logger.info('Starting API contract scenario');
  });

  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed API contract test', { status: testInfo.status });
  });

  test('should authenticate supervisor through authentication API', async ({ authApi }) => {
    const response = await authApi.login(users.supervisor.username, users.supervisor.password);
    expect(response).toBeTruthy();
  });

  test('should create, release, update, cancel, and delete work order through APIs', async ({ workOrdersApi }) => {
    const workOrder = createWorkOrder();
    await workOrdersApi.create(workOrder);
    await workOrdersApi.release(workOrder.id);
    await workOrdersApi.update(workOrder.id, { priority: 'Critical' });
    await workOrdersApi.cancel(workOrder.id);
    await workOrdersApi.delete(workOrder.id);
  });

  test('should create operator and machine resources through APIs', async ({ resourcesApi }) => {
    await resourcesApi.createOperator(createOperator());
    await resourcesApi.createMachine(createMachine());
  });

  test('should create and reserve material through APIs', async ({ materialsApi }) => {
    const material = createMaterial();
    await materialsApi.create(material);
    await materialsApi.reserve(material.materialId, material.requiredQuantity);
  });

  test('should return utilization and KPI reports through reporting APIs', async ({ reportsApi }) => {
    expect(await reportsApi.getUtilization()).toBeTruthy();
    expect(await reportsApi.getKpis()).toBeTruthy();
  });
});
