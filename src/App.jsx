import { useEffect, useState } from "react"
import { NewTodoForm } from "./NewTodoForm.jsx"
import { TodoList } from "./TodoList.jsx"

export default function App() {
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("ITEMS")

    if (savedTodos) {
      return JSON.parse(savedTodos)
    }

    return []
  })

  const [newItem, setNewItem] = useState("")

  useEffect(() => {
    localStorage.setItem("ITEMS", JSON.stringify(todos))
  }, [todos])

  function handleSubmit(e) {
    e.preventDefault()

    if (newItem === "") {
      return
    }

    addTodo(newItem)
    setNewItem("")
  }

  function addTodo(title) {
    setTodos(currentTodos => {
      return [...currentTodos, { id: crypto.randomUUID(), title, completed: false }]
    })
  }

  function toggleTodo(id, completed) {
    setTodos(currentTodos => {
      return currentTodos.map(todo => {
        if (todo.id === id) {
          return { ...todo, completed }
        }

        return todo
      })
    })
  }

  function deleteTodo(id) {
    setTodos(currentTodos => {
      return currentTodos.filter(todo => todo.id !== id)
    })
  }

  return (
    <>
      <NewTodoForm
        newItem={newItem}
        setNewItem={setNewItem}
        handleSubmit={handleSubmit}
      />
      <h1 className="header">Todo List</h1>
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </>
  )
}
