"use client";

import { useState, useEffect } from "react";
import Dashboard from "@/components/Dashboard";
import EmployeeList from "@/components/EmployeeList";
import TaskFilter from "@/components/TaskFilter";
import AddTaskModal from "@/components/AddTaskModal";
import { EmployeeData, Task } from "@/lib/types";
import { loadFromLocalStorage, saveToLocalStorage } from "@/lib/localStorage";
import { Button } from "@/components/ui/button";
import { RefreshCw, Users } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  const [data, setData] = useState<EmployeeData>({ employees: [] });
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadedData = loadFromLocalStorage();
    setData(loadedData);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      saveToLocalStorage(data);
    }
  }, [data, isLoading]);

  const handleAddTask = (employeeId: number, task: Omit<Task, "id">) => {
    setData((prevData) => {
      const newData = { ...prevData };
      const employeeIndex = newData.employees.findIndex((emp) => emp.id === employeeId);
      
      if (employeeIndex !== -1) {
        const maxTaskId = Math.max(
          ...newData.employees.flatMap((emp) => emp.tasks.map((t) => t.id)),
          0
        );
        
        const newTask: Task = {
          ...task,
          id: maxTaskId + 1,
        };
        
        newData.employees[employeeIndex].tasks.push(newTask);
      }
      
      return newData;
    });
  };

  const handleResetData = () => {
    if (confirm("Are you sure you want to reset all data? This will reload the default mock data.")) {
      localStorage.removeItem("employee_task_tracker_data");
      window.location.reload();
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCw className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20">
      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Employee Task Tracker
              </h1>
              <p className="text-muted-foreground text-lg">
                Manage and track tasks across your team
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="lg"
                onClick={handleResetData}
                className="gap-2"
              >
                <RefreshCw className="h-4 w-4" />
                Reset Data
              </Button>
              <AddTaskModal employees={data.employees} onAddTask={handleAddTask} />
            </div>
          </div>
          <Separator />
        </header>

        {/* Dashboard */}
        <Dashboard data={data} />

        {/* Employees Section */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Users className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold tracking-tight">Employees & Tasks</h2>
            </div>
            <TaskFilter selectedStatus={filterStatus} onFilterChange={setFilterStatus} />
          </div>
          
          <EmployeeList employees={data.employees} filterStatus={filterStatus} />
        </section>

        {/* Footer */}
        <footer className="pt-8 pb-4 text-center text-sm text-muted-foreground">
          <p>Built with Next.js, TypeScript, and Tailwind CSS • Data persists in LocalStorage</p>
        </footer>
      </div>
    </div>
  );
}