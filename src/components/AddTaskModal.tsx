"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Employee, Task } from "@/lib/types";
import { Plus, Loader2 } from "lucide-react";

interface AddTaskModalProps {
  employees: Employee[];
  onAddTask: (employeeId: number, task: Omit<Task, "id">) => void;
}

interface FormData {
  employeeId: string;
  taskTitle: string;
  taskStatus: "Pending" | "In Progress" | "Completed";
}

export default function AddTaskModal({ employees, onAddTask }: AddTaskModalProps) {
  const [open, setOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm<FormData>({
    defaultValues: {
      employeeId: "",
      taskTitle: "",
      taskStatus: "Pending",
    },
  });

  const selectedEmployeeId = watch("employeeId");
  const selectedStatus = watch("taskStatus");

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    const task: Omit<Task, "id"> = {
      title: data.taskTitle,
      status: data.taskStatus,
    };

    onAddTask(parseInt(data.employeeId), task);
    
    setIsSubmitting(false);
    setOpen(false);
    reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="lg" className="gap-2 shadow-lg hover:shadow-xl transition-all">
          <Plus className="h-5 w-5" />
          Add New Task
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Add New Task</DialogTitle>
          <DialogDescription>
            Assign a new task to an employee. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="employeeId">
                Employee <span className="text-destructive">*</span>
              </Label>
              <Select
                value={selectedEmployeeId}
                onValueChange={(value) => setValue("employeeId", value)}
              >
                <SelectTrigger id="employeeId" className={errors.employeeId ? "border-destructive" : ""}>
                  <SelectValue placeholder="Select an employee" />
                </SelectTrigger>
                <SelectContent>
                  {employees.map((employee) => (
                    <SelectItem key={employee.id} value={employee.id.toString()}>
                      {employee.name} - {employee.role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <input
                type="hidden"
                {...register("employeeId", {
                  required: "Please select an employee",
                })}
              />
              {errors.employeeId && (
                <p className="text-sm text-destructive">{errors.employeeId.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="taskTitle">
                Task Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="taskTitle"
                placeholder="e.g., Implement user authentication"
                {...register("taskTitle", {
                  required: "Task title is required",
                  minLength: {
                    value: 3,
                    message: "Task title must be at least 3 characters",
                  },
                  maxLength: {
                    value: 100,
                    message: "Task title must be less than 100 characters",
                  },
                })}
                className={errors.taskTitle ? "border-destructive" : ""}
              />
              {errors.taskTitle && (
                <p className="text-sm text-destructive">{errors.taskTitle.message}</p>
              )}
            </div>

            <div className="grid gap-2">
              <Label htmlFor="taskStatus">
                Status <span className="text-destructive">*</span>
              </Label>
              <Select
                value={selectedStatus}
                onValueChange={(value) => setValue("taskStatus", value as FormData["taskStatus"])}
              >
                <SelectTrigger id="taskStatus">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="In Progress">In Progress</SelectItem>
                  <SelectItem value="Completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <input
                type="hidden"
                {...register("taskStatus", {
                  required: "Please select a status",
                })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setOpen(false);
                reset();
              }}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Task"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
