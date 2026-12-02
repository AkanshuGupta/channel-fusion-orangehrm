import { test as base, expect } from '@playwright/test';
import { EmployeeData, EmployeeDataFactory } from '../data/employee-data.factory';
import { EmployeePage } from '../pages/employee.page';

interface EmployeeFixtures {
  employeePage: EmployeePage;
  employeeData: EmployeeData;
}

export const test = base.extend<EmployeeFixtures>({
  employeePage: async ({ page }, use) => {
    await use(new EmployeePage(page));
  },
  employeeData: async ({}, use) => {
    await use(EmployeeDataFactory.create());
  },
});

export { expect };
