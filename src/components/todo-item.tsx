"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface TodoItemProps {
    id: string
    title: string
    is_completed: boolean
    due_at: string | null
    onToggle: (id: string) => void
    onDelete: (id: string) => void
}

export function TodoItem({ id, title, is_completed, due_at, onToggle, onDelete }: TodoItemProps) {
    return (
        <div className="flex items-center justify-between p-4 mb-2 bg-card rounded-lg border shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center gap-3 overflow-hidden">
                <Checkbox
                    id={`todo-${id}`}
                    checked={is_completed}
                    onCheckedChange={() => onToggle(id)}
                    className="h-5 w-5"
                />
                <div className="flex flex-col gap-1 overflow-hidden">
                    <label
                        htmlFor={`todo-${id}`}
                        className={cn(
                            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer truncate",
                            is_completed && "line-through text-muted-foreground"
                        )}
                    >
                        {title}
                    </label>
                    {due_at && (
                        <span className="text-xs text-muted-foreground">
                            {new Date(due_at).toLocaleString('ko-KR', {
                                month: 'long',
                                day: 'numeric',
                                hour: '2-digit',
                                minute: '2-digit'
                            })}
                        </span>
                    )}
                </div>
            </div>
            <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(id)}
                className="h-8 w-8 text-muted-foreground hover:text-destructive transition-colors"
            >
                <Trash2 className="h-4 w-4" />
                <span className="sr-only">삭제</span>
            </Button>
        </div>
    )
}
