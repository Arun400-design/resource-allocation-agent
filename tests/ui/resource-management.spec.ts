import { test, expect } from '../../fixtures/test';
import { createMachine, createMaterial, createOperator } from '../../test-data/factories';

test.describe('Operator, machine, and material management', () => {
  test.afterEach(async ({ logger }, testInfo) => {
    logger.info('Completed resource management test', { status: testInfo.status });
  });

  test('should display operator availability and absence state', async ({ operatorPage }) => {
    await operatorPage.open();
    await operatorPage.expectLoaded();
    await operatorPage.expectOperatorVisible('Ana Rios');
    await operatorPage.expectText('Absent');
  });

  test('should display machine health and breakdown state', async ({ machinePage }) => {
    await machinePage.open();
    await machinePage.expectLoaded();
    await machinePage.expectMachineVisible('PRS-12');
    await machinePage.expectText('Breakdown');
  });

  test('should display material readiness and shortage state', async ({ materialPage }) => {
    await materialPage.open();
    await materialPage.expectLoaded();
    await materialPage.expectShortageVisible();
  });

  test.fixme('should add operator and assign skills', async ({ operatorPage }) => {
    const operator = createOperator();
    await operatorPage.createOperator(operator);
    await operatorPage.expectOperatorVisible(operator.name);
  });

  test.fixme('should add machine and validate capacity', async ({ machinePage }) => {
    const machine = createMachine();
    await machinePage.createMachine(machine);
    await machinePage.expectMachineVisible(machine.machineId);
  });

  test.fixme('should add material and reserve available stock', async ({ page, materialPage }) => {
    const material = createMaterial();
    await materialPage.createMaterial(material);
    await materialPage.reserveMaterial(material.materialId);
    await expect(page.getByText(/reserved|reservation/i)).toBeVisible();
  });
});
