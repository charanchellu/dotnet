import Employee, { type EmployeeOptions } from "./models/Employee";
import Manager, { type ManagerLevel } from "./models/Manager";
import { Department, type DepartmentLocation } from "./models/Department";
import { EmployeeService, type EmployeeFilter } from "./services/EmployeeService";

interface CompanyProfile {
  companyName: string;
  headquarters: string;
  isHiring: boolean;
  website?: string;
}

type ReportFormat = "summary" | "detailed";
type EmployeeRecord = { id: string; name: string; active: boolean };

const companyName: string = "Northstar Technologies";
const financialYear: number = 2026;
const isDemoMode: boolean = true;
const officeLocations: string[] = ["Hyderabad", "Bengaluru", "Remote"];
const companyProfile: CompanyProfile = {
  companyName,
  headquarters: "Hyderabad",
  isHiring: true,
  website: "https://example.com"
};
const sampleRecord: EmployeeRecord = { id: "E-000", name: "Sample Record", active: true };

function calculateAnnualPayroll(employees: Employee[]): number {
  return employees.reduce((total, employee) => total + employee.getAnnualSalary(), 0);
}

function printReport(format: ReportFormat, employeeCount: number): void {
  if (format === "summary") {
    console.log(`Summary report: ${employeeCount} employee(s).`);
  } else {
    console.log(`Detailed report for ${companyName}: ${employeeCount} employee(s) in FY ${financialYear}.`);
  }
}

function createEmployeeOptions(
  employmentType: EmployeeOptions["employmentType"],
  departmentId: string,
  skills: string[]
): EmployeeOptions {
  return { employmentType, departmentId, skills };
}

function logLocation(location: DepartmentLocation): void {
  console.log(`Office location: ${location}`);
}

console.log("====================================================");
console.log("          EMPLOYEE MANAGEMENT APPLICATION          ");
console.log("====================================================");
console.log(`Company: ${companyProfile.companyName} | Hiring: ${companyProfile.isHiring}`);
console.log(`Demo mode: ${isDemoMode} | Office locations: ${officeLocations.join(", ")}`);
console.log(`Typed object example: ${sampleRecord.id} - ${sampleRecord.name} (active: ${sampleRecord.active})`);

const engineering = new Department("D-ENG", "Engineering", "Hyderabad");
const humanResources = new Department("D-HR", "Human Resources", "Bengaluru");

const service = new EmployeeService();
service.addDepartment(engineering);
service.addDepartment(humanResources);

const managerLevel: ManagerLevel = "Department Manager";
const manager = new Manager(
  "E-100",
  "Ananya Rao",
  "ananya.rao@example.com",
  95000,
  managerLevel,
  createEmployeeOptions("Full-time", "D-ENG", ["TypeScript", "Leadership", "Architecture"])
);

const employeeOne = new Employee(
  "E-101",
  "Rahul Varma",
  "rahul.varma@example.com",
  62000,
  createEmployeeOptions("Full-time", "D-ENG", ["TypeScript", "Node.js"])
);

const employeeTwo = new Employee(
  "E-102",
  "Meera Das",
  "meera.das@example.com",
  48000,
  {
    employmentType: "Contract",
    status: "Active",
    departmentId: "D-HR",
    skills: ["Recruitment", "Communication"]
  }
);

console.log("\nAdding employees (method decorator logs execution):");
service.addEmployee(manager);
service.addEmployee(employeeOne);
service.addEmployee(employeeTwo);

manager.addTeamMember(employeeOne);
manager.addTeamMember(employeeTwo);
manager.displayManagerRole();
console.log(`Manager's protected department ID: ${manager.getManagedDepartmentId()}`);
console.log(`Manager team members: ${manager.getTeamMemberIds().join(", ")}`);

service.assignToDepartment("E-100", "D-ENG");
service.assignToDepartment("E-101", "D-ENG");
service.assignToDepartment("E-102", "D-HR");

console.log("\nDepartments:");
engineering.displayDepartment();
humanResources.displayDepartment();

console.log("\nUpdating salary (method decorator logs execution):");
service.updateSalary("E-101", 68000);

service.displayAllEmployees();

const activeFilter: EmployeeFilter = { status: "Active" };
const activeEmployees: Employee[] = service.getEmployees(activeFilter);
console.log(`\nActive employees: ${activeEmployees.length}`);
console.log(`Annual payroll: ₹${calculateAnnualPayroll(service.getEmployees()).toLocaleString("en-IN")}`);
printReport("summary", activeEmployees.length);
printReport("detailed", activeEmployees.length);
logLocation("Remote");

console.log("\nProperty decorator validation demonstration:");
try {
  // Intentionally invalid data demonstrates @Required validation.
  new Employee("", "", "", 30000);
} catch (error: unknown) {
  const message = error instanceof Error ? error.message : "Unknown validation error";
  console.log(`Validation caught as expected: ${message}`);
}

console.log("\n====================================================");
console.log("                 DEMO COMPLETED                     ");
console.log("====================================================");
