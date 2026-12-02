import { test } from '../fixtures/employee.fixture';

test.describe('Employee CRUD', () => {
  test.describe.configure({ mode: 'serial' });
  test.setTimeout(90_000);

  test('creates an employee', { tag: ['@smoke', '@regression'] }, async ({ employeePage, employeeData }) => {
    try {
      await employeePage.create(employeeData);
    } finally {
      await employeePage.deleteIfPresent(employeeData.employeeId);
    }
  });

  test('reads an employee from the employee list', { tag: '@regression' }, async ({ employeePage, employeeData }) => {
    try {
      await employeePage.create(employeeData);
      await employeePage.search(employeeData.employeeId);
      await employeePage.expectEmployeeListed(employeeData);
    } finally {
      await employeePage.deleteIfPresent(employeeData.employeeId);
    }
  });

  test('updates an employee', { tag: '@regression' }, async ({ employeePage, employeeData }) => {
    try {
      await employeePage.create(employeeData);
      await employeePage.search(employeeData.employeeId);
      await employeePage.update(employeeData);
      await employeePage.search(employeeData.employeeId);
      await employeePage.expectUpdatedEmployeeListed(employeeData);
    } finally {
      await employeePage.deleteIfPresent(employeeData.employeeId);
    }
  });

  test('deletes an employee', { tag: ['@smoke', '@regression'] }, async ({ employeePage, employeeData }) => {
    try {
      await employeePage.create(employeeData);
      await employeePage.search(employeeData.employeeId);
      await employeePage.delete(employeeData.employeeId);
      await employeePage.expectEmployeeNotListed(employeeData.employeeId);
    } finally {
      await employeePage.deleteIfPresent(employeeData.employeeId);
    }
  });
});
