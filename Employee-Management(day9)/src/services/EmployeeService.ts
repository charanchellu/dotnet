import Employee from "../models/Employee";
import { Department } from "../models/Department";
import { LogMethod } from "../decorators/LogMethod";

export interface EmployeeFilter {
  status?: Employee["status"];
  departmentId?: string;
}

export class EmployeeService {
  private employees: Employee[] = [];
  private departments: Department[] = [];

  @LogMethod
  public addEmployee(employee: Employee): void {
    const alreadyExists = this.employees.some(
      (existingEmployee) => existingEmployee.employeeId === employee.employeeId
    );

    if (alreadyExists) {
      throw new Error(`Employee ${employee.employeeId} already exists.`);
    }

    this.employees.push(employee);
    console.log(`Employee added: ${employee.name} (${employee.employeeId})`);
  }

  @LogMethod
  public updateSalary(employeeId: string, newMonthlySalary: number): boolean {
    const employee = this.findEmployee(employeeId);

    if (!employee) {
      console.log(`Employee not found: ${employeeId}`);
      return false;
    }

    employee.updateMonthlySalary(newMonthlySalary);
    console.log(`Salary updated: ${employee.name} -> ₹${newMonthlySalary.toLocaleString("en-IN")}/month`);
    return true;
  }

  public addDepartment(department: Department): void {
    this.departments.push(department);
  }

  public assignToDepartment(employeeId: string, departmentId: string): boolean {
    const employee = this.findEmployee(employeeId);
    const department = this.departments.find((item) => item.departmentId === departmentId);

    if (!employee || !department) {
      return false;
    }

    department.addEmployee(employee);
    return true;
  }

  public findEmployee(employeeId: string): Employee | undefined {
    return this.employees.find((employee) => employee.employeeId === employeeId);
  }

  public getEmployees(filter: EmployeeFilter = {}): Employee[] {
    return this.employees.filter((employee) => {
      const statusMatches = filter.status === undefined || employee.status === filter.status;
      const departmentMatches =
        filter.departmentId === undefined || employee.getDepartmentId() === filter.departmentId;
      return statusMatches && departmentMatches;
    });
  }

  public displayAllEmployees(): void {
    console.log("\nEmployee Directory:");
    this.employees.forEach((employee) => employee.displayDetails());
  }
}
