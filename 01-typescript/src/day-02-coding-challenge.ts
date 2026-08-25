/**Create a small employee system using discriminated unions.
 * Developer, Manager, Admin each must have id, name, type and one role specific property.
 * then create function getEmployeeDetails(emp: Employee): string and it should return a string with
 * the employee details based on the type of employee.
 * Example: 
 *   Developer: John - React, TypeScript, NodeJS
 *   Manager: Jane - Team size: 8
 *   Admin: Mike - Permissions: user, billing, reports
 * 
 * use switch don't use any.
*/

type employee = | {
    type: "developer";
    id: number;
    name: string;
    programmingLanguages: string[];
} | {
    type: "manager";
    id: number;
    name: string;
    teamSize: number;
} | {
    type: "admin";
    id: number;
    name: string;
    permissions: string[];
} 

function getEmployeeDetails(emp: employee): string {
    switch (emp.type) {
        case "developer":
            return `Developer: ${emp.name} - ${emp.programmingLanguages.join(", ")}`;
        case "manager":
            return `Manager: ${emp.name} - Team size: ${emp.teamSize}`;
        case "admin":
            return `Admin: ${emp.name} - Permissions: ${emp.permissions.join(", ")}`;
        default:
            return "Unknown employee type";
    }
}

console.log(getEmployeeDetails({ type: "developer", id: 1, name: "John", programmingLanguages: ["React", "TypeScript", "NodeJS"] }));
console.log(getEmployeeDetails({ type: "manager", id: 2, name: "Jane", teamSize: 8 }));
console.log(getEmployeeDetails({ type: "admin", id: 3, name: "Mike", permissions: ["user", "billing", "reports"] }));

// Exsustive check: if we add a new type of employee, 
// we should get a compile time error in the switch statement if we don't handle it.
function assertiveError(val: never): never {
    throw new Error(`Unexpected Value: ${val}`);
}

function getEmployeeDetailsExustive(emp: employee): string {
    switch (emp.type) {
        case "developer":
            return `Developer: ${emp.name} - ${emp.programmingLanguages.join(", ")}`;
        case "manager":
            return `Manager: ${emp.name} - Team size: ${emp.teamSize}`;
        case "admin":
            return `Admin: ${emp.name} - Permissions: ${emp.permissions.join(", ")}`;
        default:
            return assertiveError(emp);
    }
}

// In below example we are getting typescript compile time error, 
// because we do not have "HR" type in employee type. 
// If we add "HR" type in employee type, then we will error in getEmployeeDetailsExustive's
// switch statement's default case.
//console.log(getEmployeeDetailsExustive({ type: "HR", id: 1, name: "John", skills: ["People Management", "Recruitment"] }));