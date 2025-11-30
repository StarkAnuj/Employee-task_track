import { EmployeeData } from "./types";

export const initialMockData: EmployeeData = {
  employees: [
    {
      id: 1,
      name: "Alice Johnson",
      role: "Frontend Developer",
      tasks: [
        { id: 101, title: "Build login page", status: "Completed" },
        { id: 102, title: "Implement dashboard", status: "In Progress" },
        { id: 103, title: "Design navigation menu", status: "Pending" },
      ],
    },
    {
      id: 2,
      name: "Bob Smith",
      role: "Backend Developer",
      tasks: [
        { id: 201, title: "API integration", status: "Pending" },
        { id: 202, title: "Database optimization", status: "In Progress" },
        { id: 203, title: "Setup authentication", status: "Completed" },
      ],
    },
    {
      id: 3,
      name: "Carol Martinez",
      role: "UI/UX Designer",
      tasks: [
        { id: 301, title: "Create wireframes", status: "Completed" },
        { id: 302, title: "Design system documentation", status: "In Progress" },
      ],
    },
    {
      id: 4,
      name: "David Chen",
      role: "Full Stack Developer",
      tasks: [
        { id: 401, title: "Implement payment gateway", status: "Pending" },
        { id: 402, title: "Build REST API", status: "Completed" },
        { id: 403, title: "Setup CI/CD pipeline", status: "In Progress" },
        { id: 404, title: "Code review", status: "Pending" },
      ],
    },
    {
      id: 5,
      name: "Emma Wilson",
      role: "DevOps Engineer",
      tasks: [
        { id: 501, title: "Configure AWS infrastructure", status: "Completed" },
        { id: 502, title: "Monitor server performance", status: "In Progress" },
      ],
    },
  ],
};
