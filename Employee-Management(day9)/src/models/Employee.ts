import { LogClass } from "../decorators/LogClass";
import { Required, validateRequiredProperties } from "../decorators/Required";

export type EmploymentType = "Full-time" | "Part-time" | "Contract" | "Intern";
export type EmployeeStatus = "Active" | "On Leave" | "Inactive";

export interface EmployeeOptions {
  employmentType?: EmploymentType;
  status?: EmployeeStatus;
  departmentId?: string;
  skills?: string[];
}

@LogClass
export default class Employee {
  @Required
  public readonly employeeId: string;

  @Required
  public name: string;

  @Required
  public email: string;

  private monthlySalary: number;
  public employmentType: EmploymentType;
  public status: EmployeeStatus;
  public skills: string[];
  protected departmentId?: string;

  constructor(
    employeeId: string,
    name: string,
    email: string,
    monthlySalary: number,
    options: EmployeeOptions = {}
  ) {
    this.employeeId = employeeId;
    this.name = name;
    this.email = email;
    this.monthlySalary = monthlySalary;
    this.employmentType = options.employmentType ?? "Full-time";
    this.status = options.status ?? "Active";
    this.departmentId = options.departmentId;
    this.skills = options.skills ?? [];

    validateRequiredProperties(this);

    if (monthlySalary < 0) {
      throw new RangeError("Monthly salary cannot be negative.");
    }
  }

  public getMonthlySalary(): number {
    return this.monthlySalary;
  }

  public getDepartmentId(): string | undefined {
    return this.departmentId;
  }

  public updateMonthlySalary(newSalary: number): void {
    if (!Number.isFinite(newSalary) || newSalary < 0) {
      throw new RangeError("Monthly salary must be a non-negative number.");
    }

    this.monthlySalary = newSalary;
  }

  public getAnnualSalary(): number {
    return this.monthlySalary * 12;
  }

  public displayDetails(): void {
    console.log(
      `${this.employeeId} | ${this.name} | ${this.email} | ${this.status} | ₹${this.monthlySalary.toLocaleString("en-IN")}/month`
    );
  }
}
