import { EmployeeData } from "./types";
import { initialMockData } from "./mockData";

const STORAGE_KEY = "employee_task_tracker_data";

export const loadFromLocalStorage = (): EmployeeData => {
  if (typeof window === "undefined") {
    return initialMockData;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored) as EmployeeData;
    }
  } catch (error) {
    console.error("Error loading from localStorage:", error);
  }
  
  return initialMockData;
};

export const saveToLocalStorage = (data: EmployeeData): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

export const resetLocalStorage = (): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Error resetting localStorage:", error);
  }
};
