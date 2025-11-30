"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Filter } from "lucide-react";

interface TaskFilterProps {
  selectedStatus: string | null;
  onFilterChange: (status: string | null) => void;
}

export default function TaskFilter({ selectedStatus, onFilterChange }: TaskFilterProps) {
  const statuses = [
    { label: "All Tasks", value: null, color: "bg-blue-500" },
    { label: "Pending", value: "Pending", color: "bg-orange-500" },
    { label: "In Progress", value: "In Progress", color: "bg-yellow-500" },
    { label: "Completed", value: "Completed", color: "bg-green-500" },
  ];

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Filter className="h-4 w-4" />
        <span className="font-medium">Filter:</span>
      </div>
      {statuses.map((status) => (
        <Button
          key={status.label}
          variant={selectedStatus === status.value ? "default" : "outline"}
          size="sm"
          onClick={() => onFilterChange(status.value)}
          className="transition-all hover:scale-105"
        >
          <div className={`w-2 h-2 rounded-full ${status.color} mr-2`} />
          {status.label}
        </Button>
      ))}
    </div>
  );
}
