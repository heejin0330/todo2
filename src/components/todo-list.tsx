"use client"

import { useState, useEffect } from "react"
import { TodoItem } from "./todo-item"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Plus, Loader2 } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { toast } from "sonner"

interface Todo {
    id: string
    title: string
    is_completed: boolean
    due_at: string | null
}

export function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([])
    const [newTodo, setNewTodo] = useState("")
    const [dueAt, setDueAt] = useState("")
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetchTodos()
    }, [])

    const fetchTodos = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('todos')
            .select('*')
            .order('created_at', { ascending: true })

        if (error) {
            console.error('Error fetching todos:', error)
        } else {
            setTodos(data || [])
        }
        setLoading(false)
    }

    const handleAddTodo = async () => {
        if (newTodo.trim() === "") return

        try {
            const { data, error } = await supabase
                .from('todos')
                .insert([{
                    title: newTodo,
                    is_completed: false,
                    due_at: dueAt ? new Date(dueAt).toISOString() : null
                }])
                .select()
                .single()

            if (error) {
                console.error('Error adding todo:', error)
                toast.error("할 일을 추가하는 데 실패했습니다.", {
                    description: error.message
                })
            } else if (data) {
                setTodos([...todos, data])
                setNewTodo("")
                setDueAt("")
                toast.success("할 일이 추가되었습니다.")
            }
        } catch (error) {
            console.error('Unexpected error:', error)
            toast.error("알 수 없는 오류가 발생했습니다.")
        }
    }

    const handleToggleTodo = async (id: string) => {
        const todoToUpdate = todos.find(t => t.id === id)
        if (!todoToUpdate) return

        const { error } = await supabase
            .from('todos')
            .update({ is_completed: !todoToUpdate.is_completed })
            .eq('id', id)

        if (error) {
            console.error('Error updating todo:', error)
        } else {
            setTodos(
                todos.map((todo) =>
                    todo.id === id ? { ...todo, is_completed: !todo.is_completed } : todo
                )
            )
        }
    }

    const handleDeleteTodo = async (id: string) => {
        const { error } = await supabase
            .from('todos')
            .delete()
            .eq('id', id)

        if (error) {
            console.error('Error deleting todo:', error)
        } else {
            setTodos(todos.filter((todo) => todo.id !== id))
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "Enter") {
            handleAddTodo()
        }
    }

    return (
        <Card className="w-full max-w-md mx-auto shadow-lg">
            <CardHeader>
                <CardTitle className="text-2xl font-bold text-center">나의 할 일</CardTitle>
                <CardDescription className="text-center">
                    오늘의 할 일을 효율적으로 관리하세요
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col gap-3 mb-6">
                    <Input
                        placeholder="새로운 할 일 추가..."
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <div className="flex gap-2">
                        <Input
                            type="datetime-local"
                            value={dueAt}
                            onChange={(e) => setDueAt(e.target.value)}
                            className="flex-1"
                        />
                        <Button onClick={handleAddTodo}>
                            <Plus className="h-4 w-4 mr-2" />
                            추가
                        </Button>
                    </div>
                </div>

                <ScrollArea className="h-[400px] pr-4">
                    {loading ? (
                        <div className="flex justify-center items-center h-full py-10">
                            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                        </div>
                    ) : todos.length === 0 ? (
                        <div className="text-center text-muted-foreground py-10">
                            할 일이 없습니다. 위에서 추가해보세요!
                        </div>
                    ) : (
                        todos.map((todo) => (
                            <TodoItem
                                key={todo.id}
                                id={todo.id}
                                title={todo.title}
                                is_completed={todo.is_completed}
                                due_at={todo.due_at}
                                onToggle={handleToggleTodo}
                                onDelete={handleDeleteTodo}
                            />
                        ))
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
    )
}
