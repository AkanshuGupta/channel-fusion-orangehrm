import { expect, Locator, Page } from '@playwright/test';
import { EmployeeData } from '../data/employee-data.factory';

export class EmployeePage {
  constructor(private readonly page: Page) {}

  private get employeeIdField(): Locator {
    return this.page
      .locator('.oxd-input-group')
      .filter({ has: this.page.getByText('Employee Id', { exact: true }) })
      .locator('input');
  }

  private employeeRow(employeeId: string): Locator {
    return this.page.getByRole('row').filter({ hasText: employeeId });
  }

  async openEmployeeList(): Promise<void> {
    await this.page.goto('/web/index.php/pim/viewEmployeeList', {
      waitUntil: 'domcontentloaded',
    });
    await expect(this.page.getByRole('heading', { name: 'Employee Information' })).toBeVisible();
  }

  async create(employee: EmployeeData): Promise<void> {
    await this.page.goto('/web/index.php/pim/addEmployee');
    await this.page.getByPlaceholder('First Name').fill(employee.firstName);
    await this.page.getByPlaceholder('Last Name').fill(employee.lastName);
    await this.employeeIdField.fill(employee.employeeId);
    await this.page.getByRole('button', { name: 'Save' }).click();
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\//);
    await expect(
      this.page.getByRole('heading', { name: `${employee.firstName} ${employee.lastName}` }),
    ).toBeVisible();
  }

  async search(employeeId: string): Promise<void> {
    await this.openEmployeeList();
    await this.employeeIdField.fill(employeeId);
    await this.page.getByRole('button', { name: 'Search' }).click();
  }

  async expectEmployeeListed(employee: EmployeeData): Promise<void> {
    const row = this.employeeRow(employee.employeeId);
    await expect(row).toBeVisible();
    await expect(row).toContainText(employee.firstName);
    await expect(row).toContainText(employee.lastName);
  }

  async update(employee: EmployeeData): Promise<void> {
    await this.employeeRow(employee.employeeId).getByRole('button').first().click();
    await expect(this.page).toHaveURL(/\/pim\/viewPersonalDetails\//);
    await this.page.locator('input[name="firstName"]').fill(employee.updatedFirstName);
    await this.page.locator('input[name="lastName"]').fill(employee.updatedLastName);
    await this.page.getByRole('button', { name: 'Save' }).first().click();
    await expect(this.page.getByText('Successfully Updated', { exact: true })).toBeVisible();
    await expect(
      this.page.getByRole('heading', {
        name: `${employee.updatedFirstName} ${employee.updatedLastName}`,
      }),
    ).toBeVisible();
  }

  async expectUpdatedEmployeeListed(employee: EmployeeData): Promise<void> {
    const row = this.employeeRow(employee.employeeId);
    await expect(row).toBeVisible();
    await expect(row).toContainText(employee.updatedFirstName);
    await expect(row).toContainText(employee.updatedLastName);
  }

  async delete(employeeId: string): Promise<void> {
    const row = this.employeeRow(employeeId);
    await row.getByRole('button').last().click();
    await this.page.getByRole('button', { name: 'Yes, Delete' }).click();
    await expect(row).toHaveCount(0);
  }

  async expectEmployeeNotListed(employeeId: string): Promise<void> {
    await expect(this.employeeRow(employeeId)).toHaveCount(0);
  }

  async employeeRowExists(employeeId: string): Promise<boolean> {
    return (await this.employeeRow(employeeId).count()) > 0;
  }

  async deleteIfPresent(employeeId: string): Promise<void> {
    await this.search(employeeId);
    if (await this.employeeRowExists(employeeId)) {
      await this.delete(employeeId);
    }
  }
}
