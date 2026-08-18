type Employee = {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user" | "manager";
  salary: number;
  skills: string[];
};

const employees: Employee[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john.doe@example.com",
    role: "user",
    salary: 50000,
    skills: ["JavaScript", "TypeScript"],
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "admin",
    salary: 60000,
    skills: ["Python", "Django"],
  },
  {
    id: 3,
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    role: "manager",
    salary: 70000,
    skills: ["Leadership", "Project Management"],
  },
];

const getEmployeeById = (id: number): Employee | undefined => {
  return employees.find((employee) => employee.id === id);
}

const getEmployeesByRole = (role: "admin" | "user" | "manager"): Employee[] => {
  return employees.filter((employee) => employee.role === role);
}

const getEmployeesWithSkill = (skill: string): Employee[] => {
  return employees.filter((employee) => employee.skills.includes(skill));
}

const getAverageSalary = (): number => {
  const totalSalary = employees.reduce((sum, employee) => sum + employee.salary, 0);
  return totalSalary / employees.length;
}

console.log(getEmployeeById(2));
console.log(getEmployeesByRole("admin"));
console.log(getEmployeesWithSkill("TypeScript"));
console.log(getAverageSalary());