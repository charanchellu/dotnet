import Employee from "./Employee";

export type DepartmentLocation = "Hyderabad" | "Bengaluru" | "Vijayawada" | "Remote";

export class Department {
  private employeeIds: string[] = [];

  constructor(
    public readonly departmentId: string,
    public name: string,
    public location: DepartmentLocation
  ) {}

  public addEmployee(employee: Employee): void {
    if (!this.employeeIds.includes(employee.employeeId)) {
      this.employeeIds.push(employee.employeeId);
    }
  }

  public getEmployeeIds(): string[] {
    return [...this.employeeIds];
  }

  public displayDepartment(): void {
    console.log(
      `${this.departmentId} | ${this.name} | ${this.location} | Employees: ${this.employeeIds.length}`
    );
  }
}
