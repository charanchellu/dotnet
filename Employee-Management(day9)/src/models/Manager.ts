import Employee, { type EmployeeOptions } from "./Employee";

export type ManagerLevel = "Team Lead" | "Department Manager" | "Director";

export default class Manager extends Employee {
  private teamMemberIds: string[] = [];

  constructor(
    employeeId: string,
    name: string,
    email: string,
    monthlySalary: number,
    public readonly managerLevel: ManagerLevel,
    options: EmployeeOptions = {}
  ) {
    super(employeeId, name, email, monthlySalary, options);
  }

  public addTeamMember(employee: Employee): void {
    if (!this.teamMemberIds.includes(employee.employeeId)) {
      this.teamMemberIds.push(employee.employeeId);
    }
  }

  public getTeamMemberIds(): string[] {
    return [...this.teamMemberIds];
  }

  /** Demonstrates that protected members are accessible in a subclass. */
  public getManagedDepartmentId(): string | undefined {
    return this.departmentId;
  }

  public displayManagerRole(): void {
    console.log(`${this.name} is a ${this.managerLevel}.`);
  }
}
