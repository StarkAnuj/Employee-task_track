export interface Task {
  id: number;
  title: string;
  status: "Pending" | "In Progress" | "Completed";
}

export interface Employee {
  id: number;
  name: string;
  role: string;
  tasks: Task[];
}

export interface EmployeeData {
  employees: Employee[];
}
