import { randomInt } from 'node:crypto';

export interface EmployeeData {
  firstName: string;
  lastName: string;
  updatedFirstName: string;
  updatedLastName: string;
  employeeId: string;
}

export class EmployeeDataFactory {
  static create(): EmployeeData {
    const uniqueSuffix = `${Date.now()}${randomInt(1000, 10_000)}`;

    return {
      firstName: `Auto${uniqueSuffix}`,
      lastName: 'Employee',
      updatedFirstName: `Updated${uniqueSuffix}`,
      updatedLastName: 'Employee',
      employeeId: String(randomInt(10_000_000, 100_000_000)),
    };
  }
}
