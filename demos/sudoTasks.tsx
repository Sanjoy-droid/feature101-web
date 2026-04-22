"use client";

import { memo, useState, useRef, useMemo } from "react";
import { ChevronRight, Plus, Trash2, Pencil, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Task {
  id: string;
  title: string;
  description?: string;
  isCompleted: boolean;
}

// ─── Seed data ────────────────────────────────────────────────────────────────

const SEED_TASKS: Task[] = [
  {
    id: "1",
    title: "Grocery shopping",
    description: "Buy milk, bread, eggs, and vegetables from the market",
    isCompleted: false,
  },
  {
    id: "2",
    title: "Pay electricity bill",
    description: "Submit monthly payment before the 15th",
    isCompleted: false,
  },
  {
    id: "3",
    title: "Meal prep for the week",
    description: "Cook and portion Sunday meals for weekday lunches",
    isCompleted: true,
  },
  {
    id: "4",
    title: "Doctor's appointment",
    description: "Annual checkup at 2:30 PM on Thursday",
    isCompleted: false,
  },
  {
    id: "5",
    title: "Clean the house",
    description: "Vacuum, dust, and organize living room and bedroom",
    isCompleted: true,
  },
];

// ─── TaskItem ─────────────────────────────────────────────────────────────────

const TaskItem = memo(
  ({
    task,
    onToggle,
    onUpdate,
    onDelete,
  }: {
    task: Task;
    onToggle: (id: string, completed: boolean) => void;
    onUpdate: (id: string, title: string, description?: string) => void;
    onDelete: (id: string) => void;
  }) => {
    const [editing, setEditing] = useState(false);
    const [editTitle, setEditTitle] = useState(task.title);
    const [editDescription, setEditDescription] = useState(
      task.description ?? "",
    );
    const titleRef = useRef<HTMLInputElement>(null);

    function handleEditOpen() {
      setEditTitle(task.title);
      setEditDescription(task.description ?? "");
      setEditing(true);
      setTimeout(() => titleRef.current?.focus(), 0);
    }

    function commitEdit() {
      const trimmedTitle = editTitle.trim();
      const trimmedDesc = editDescription.trim();
      if (
        trimmedTitle &&
        (trimmedTitle !== task.title ||
          trimmedDesc !== (task.description ?? ""))
      ) {
        onUpdate(task.id, trimmedTitle, trimmedDesc || undefined);
      }
      setEditing(false);
    }

    function cancelEdit() {
      setEditTitle(task.title);
      setEditDescription(task.description ?? "");
      setEditing(false);
    }

    function handleTitleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
      if (e.key === "Enter") commitEdit();
      if (e.key === "Escape") cancelEdit();
    }

    function handleDescKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
      if (e.key === "Escape") cancelEdit();
    }

    // EDIT MODE
    if (editing) {
      return (
        <div className="flex gap-3 py-2 px-3 rounded-lg border border-border bg-muted/30">
          <div className="shrink-0 mt-[3px] h-[18px] w-[18px] rounded-[4px] border-2 border-muted-foreground/30" />
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <Input
              ref={titleRef}
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleTitleKeyDown}
              placeholder="Task name"
              className="h-auto shadow-none p-3 focus-visible:ring-0 bg-transparent !text-base font-medium"
            />
            <Textarea
              value={editDescription}
              onChange={(e) => setEditDescription(e.target.value)}
              onKeyDown={handleDescKeyDown}
              placeholder="Description"
              rows={2}
              className="shadow-none p-3 focus-visible:ring-0 bg-transparent text-muted-foreground resize-none"
            />
            <div className="flex items-center justify-end gap-2 pt-0.5">
              <Button
                variant="ghost"
                size="sm"
                onClick={cancelEdit}
                className="h-7 text-sm"
              >
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={commitEdit}
                disabled={!editTitle.trim()}
                className="h-7 text-sm"
              >
                Save
              </Button>
            </div>
          </div>
        </div>
      );
    }

    // VIEW MODE
    return (
      <div
        className={cn(
          "flex items-start gap-3 py-2 px-3 group rounded-lg hover:bg-muted/40 transition-colors",
          task.isCompleted && "opacity-60",
        )}
      >
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id, !task.isCompleted)}
          className={cn(
            "shrink-0 mt-[3px] h-[18px] w-[18px] rounded-[4px] border-2 flex items-center justify-center transition-all duration-150",
            task.isCompleted
              ? "bg-primary border-primary"
              : "border-muted-foreground/40 hover:border-primary/70 hover:bg-primary/5",
          )}
        >
          {task.isCompleted && (
            <Check className="h-3 w-3 text-primary-foreground stroke-[3]" />
          )}
        </button>

        <div className="flex-1 min-w-0 flex flex-col">
          <p
            className={cn(
              "text-base leading-snug wrap-break-words line-clamp-2",
              task.isCompleted
                ? "line-through text-muted-foreground"
                : "text-foreground",
            )}
          >
            {task.title}
          </p>
          {task.description && (
            <p
              className={cn(
                "text-sm mt-0.5 leading-snug wrap-break-words line-clamp-2",
                task.isCompleted
                  ? "line-through text-muted-foreground/70"
                  : "text-muted-foreground/70",
              )}
            >
              {task.description}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="shrink-0 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
          {!task.isCompleted && (
            <button
              onClick={handleEditOpen}
              className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            className="p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    );
  },
);
TaskItem.displayName = "TaskItem";

// ─── TaskCreateInput ──────────────────────────────────────────────────────────

const TaskCreateInput = memo(
  ({
    onCreate,
    placeholder = "Add a task",
    className,
  }: {
    onCreate: (title: string, description?: string) => void;
    placeholder?: string;
    className?: string;
  }) => {
    const [expanded, setExpanded] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const titleRef = useRef<HTMLInputElement>(null);

    function handleOpen() {
      setExpanded(true);
      setTimeout(() => titleRef.current?.focus(), 0);
    }

    function handleCancel() {
      setExpanded(false);
      setTitle("");
      setDescription("");
    }

    function handleCreate() {
      const trimmed = title.trim();
      if (!trimmed) return;
      onCreate(trimmed, description.trim() || undefined);
      setExpanded(false);
      setTitle("");
      setDescription("");
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
      if (e.key === "Enter") handleCreate();
      if (e.key === "Escape") handleCancel();
    }

    if (!expanded) {
      return (
        <button
          onClick={handleOpen}
          className={cn(
            "flex items-center justify-center gap-2 w-full px-2 py-2 text-sm text-muted-foreground",
            "hover:text-foreground transition-colors rounded-lg hover:bg-muted/50",
            className,
          )}
        >
          <Plus className="h-4 w-4 text-primary shrink-0" />
          <span>{placeholder}</span>
        </button>
      );
    }

    return (
      <div className={cn("flex flex-col gap-1.5 px-2 py-1.5", className)}>
        <Input
          ref={titleRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Task name"
          className="shadow-none focus-visible:ring-0 bg-transparent font-medium !text-base h-auto p-3"
        />
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          rows={2}
          className="shadow-none px-0 focus-visible:ring-0 bg-transparent resize-none text-muted-foreground p-3"
        />
        <div className="flex items-center justify-end gap-2 pt-0.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCancel}
            className="h-7 text-sm"
          >
            Cancel
          </Button>
          <Button
            size="sm"
            onClick={handleCreate}
            disabled={!title.trim()}
            className="h-7 text-sm"
          >
            Add task
          </Button>
        </div>
      </div>
    );
  },
);
TaskCreateInput.displayName = "TaskCreateInput";

// ─── SudoTasks (root export) ──────────────────────────────────────────────────

export default function SudoTasks() {
  const [tasks, setTasks] = useState<Task[]>(SEED_TASKS);
  const [completedOpen, setCompletedOpen] = useState(false);

  const { activeTasks, completedTasks } = useMemo(
    () => ({
      activeTasks: tasks.filter((t) => !t.isCompleted),
      completedTasks: tasks.filter((t) => t.isCompleted),
    }),
    [tasks],
  );

  function handleToggle(id: string, completed: boolean) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: completed } : t)),
    );
  }

  function handleUpdate(id: string, title: string, description?: string) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title, description } : t)),
    );
  }

  function handleDelete(id: string) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function handleCreate(title: string, description?: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      description,
      isCompleted: false,
    };
    setTasks((prev) => [newTask, ...prev]);
  }

  return (
    <div className="w-full max-w-2xl mb-20 mx-auto flex flex-col">
      {/* Active tasks */}
      {activeTasks.length === 0 && completedTasks.length === 0 ? (
        <p className="text-base text-muted-foreground py-6 px-3">
          No tasks yet. Add one below.
        </p>
      ) : (
        <div className="flex flex-col">
          {activeTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Completed section */}
      {completedTasks.length > 0 && (
        <div className="mt-1">
          <button
            onClick={() => setCompletedOpen((o) => !o)}
            className="flex items-center gap-1.5 px-3 py-2 w-full text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
          >
            <ChevronRight
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                completedOpen && "rotate-90",
              )}
            />
            <span>Completed</span>
            <span className="ml-1 tabular-nums text-muted-foreground/60">
              {completedTasks.length}
            </span>
          </button>
          <div
            className={cn(
              "grid transition-all duration-200 ease-in-out",
              completedOpen
                ? "grid-rows-[1fr] opacity-100"
                : "grid-rows-[0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <div className="flex flex-col">
                {completedTasks.map((task) => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={handleToggle}
                    onUpdate={handleUpdate}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create input */}
      <div
        className={cn(
          "mt-1",
          (activeTasks.length > 0 || completedTasks.length > 0) &&
            "border-t border-border pt-1",
        )}
      >
        <TaskCreateInput onCreate={handleCreate} />
      </div>
    </div>
  );
}
