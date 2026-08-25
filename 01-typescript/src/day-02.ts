//union type
type Role = "admin" | "user" | "manager" | "developer" | "guest";
type EmployeeId = number | string;

// Literal type
let role1: "admin" = "admin";
//role1 = "user"; This will cause an error because role1 can only be "admin"
let employeeId1: EmployeeId = 123;
let employeeId2: EmployeeId = "abc123";

// Intersection type (&)
type Person = {
  name: string;
  email: string;
};

type Employee = Person & {
  id: EmployeeId;
  role: Role;
  salary: number;
};

type Manager = Employee & {
    teamSize: number;
}

type Developer = Employee & {
    programmingLanguages: string[];
}

let employee: Employee = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  role: "admin",
  salary: 50000
};

let manager: Manager = {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "manager",
    salary: 60000,
    teamSize: 10
}

let developer: Developer = {
    id: 3,
    name: "Bob Johnson",
    email: "bob.johnson@example.com",
    role: "developer",
    salary: 55000,
    programmingLanguages: ["JavaScript", "Python"]
}


// Union + Narrowing:
type EmployeeIdU = number | string;

function printEmployeeId(id: EmployeeIdU) {
    // console.log("Employee ID:", id.toLowerCase()); This will cause an error if id is a number
    // We can use type narrowing to check the type of id and handle it accordingly
    if(typeof id === "string") {
        console.log("Employee ID:", id.toLowerCase());
    }
    else {
        console.log("Employee ID:", id.toFixed(2)); // This will work if id is a number
    }
}

// in narrowing, we can use the `in` operator to check if a property exists in an object
type DeveloperI = {
    name: string;
    programmingLanguages: string[];
}

type ManagerI = {
    name: string;
    teamSize: number;
}

type EmployeeI = DeveloperI | ManagerI;

function describeEmployee(employee: EmployeeI) {
    if("programmingLanguages" in employee) {
        console.log(`${employee.name} is a developer who knows ${employee.programmingLanguages.join(", ")}`);
    }
    if("teamSize" in employee) {
        console.log(`${employee.name} is a manager who leads a team of ${employee.teamSize} people.`);
    }
}

// instanceof -- used primarily for class instances, but can also be used for built-in types like Date, Array, etc.
class DeveloperC {
    constructor(public name: string, public programmingLanguages: string[]) {}
}

class ManagerC {
    constructor(public name: string, public teamSize: number) {}
}

function describeEmployeeC(employee: DeveloperC | ManagerC) {
    if(employee instanceof DeveloperC) {
        console.log(`${employee.name} is a developer who knows ${employee.programmingLanguages.join(", ")}`);
    }
    if(employee instanceof ManagerC) {
        console.log(`${employee.name} is a manager who leads a team of ${employee.teamSize} people.`);
    }
}

// Custom type guards -- we can create our own type guard functions to check the type of an object
function isDeveloper(employee: EmployeeI): employee is DeveloperI {
    return "programmingLanguages" in employee;
}

function describe(employee: EmployeeI) {
    if(isDeveloper(employee)) {  // used custom guard function to check if employee is a developer
        console.log(`${employee.name} is a developer who knows ${employee.programmingLanguages.join(", ")}`);
    }
    else {
        console.log(`${employee.name} is a manager who leads a team of ${employee.teamSize} people.`);
    }
}

describe(developer);

// Discriminated unions -- we can use a common property to discriminate between different types in a union
type DeveloperD = {
    type: "developer";
    name: string;
    programmingLanguages: string[];
}

type ManagerD = {
    type: "manager";
    name: string;
    teamSize: number;
}

type EmployeeD = DeveloperD | ManagerD;

function describeD(employee: EmployeeD) {
    switch(employee.type) {
        case "developer":
            console.log(`${employee.name} is a developer who knows ${employee.programmingLanguages.join(", ")}`);
            break;
        case "manager":
            console.log(`${employee.name} is a manager who leads a team of ${employee.teamSize} people.`);
            break;
    }
}

describeD({type: "developer", name: "Alice", programmingLanguages: ["JavaScript", "TypeScript"]});



