import { TodoList } from "@/components/todo-list"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background text-foreground">
      <TodoList />
    </main>
  )
}