import { test as base } from '@playwright/test';
import { AdminPage } from '../pages/AdminPage';
import { AllocationPage } from '../pages/AllocationPage';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';
import { MachinePage } from '../pages/MachinePage';
import { MaterialPage } from '../pages/MaterialPage';
import { MonitoringPage } from '../pages/MonitoringPage';
import { OperatorPage } from '../pages/OperatorPage';
import { WorkOrderPage } from '../pages/WorkOrderPage';
import { AuthApi } from '../api/AuthApi';
import { MaterialsApi } from '../api/MaterialsApi';
import { ReportsApi } from '../api/ReportsApi';
import { ResourcesApi } from '../api/ResourcesApi';
import { WorkOrdersApi } from '../api/WorkOrdersApi';
import { Logger } from '../utils/logger';

type AppFixtures = {
  adminPage: AdminPage;
  allocationPage: AllocationPage;
  dashboardPage: DashboardPage;
  loginPage: LoginPage;
  machinePage: MachinePage;
  materialPage: MaterialPage;
  monitoringPage: MonitoringPage;
  operatorPage: OperatorPage;
  workOrderPage: WorkOrderPage;
  authApi: AuthApi;
  materialsApi: MaterialsApi;
  reportsApi: ReportsApi;
  resourcesApi: ResourcesApi;
  workOrdersApi: WorkOrdersApi;
  logger: Logger;
};

export const test = base.extend<AppFixtures>({
  adminPage: async ({ page }, use) => use(new AdminPage(page)),
  allocationPage: async ({ page }, use) => use(new AllocationPage(page)),
  dashboardPage: async ({ page }, use) => use(new DashboardPage(page)),
  loginPage: async ({ page }, use) => use(new LoginPage(page)),
  machinePage: async ({ page }, use) => use(new MachinePage(page)),
  materialPage: async ({ page }, use) => use(new MaterialPage(page)),
  monitoringPage: async ({ page }, use) => use(new MonitoringPage(page)),
  operatorPage: async ({ page }, use) => use(new OperatorPage(page)),
  workOrderPage: async ({ page }, use) => use(new WorkOrderPage(page)),
  authApi: async ({ request }, use) => use(new AuthApi(request, 'AuthApi')),
  materialsApi: async ({ request }, use) => use(new MaterialsApi(request, 'MaterialsApi')),
  reportsApi: async ({ request }, use) => use(new ReportsApi(request, 'ReportsApi')),
  resourcesApi: async ({ request }, use) => use(new ResourcesApi(request, 'ResourcesApi')),
  workOrdersApi: async ({ request }, use) => use(new WorkOrdersApi(request, 'WorkOrdersApi')),
  logger: async ({}, use, testInfo) => use(new Logger(testInfo.title))
});

export { expect } from '@playwright/test';
