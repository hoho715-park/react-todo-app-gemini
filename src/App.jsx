import React, { useState, useEffect } from "react";
import TodoInput from "./components/TodoInput.jsx";
import TodoList from "./components/TodoList.jsx";
import TodoFilter from "./components/TodoFilter.jsx";
import TodoFooter from "./components/TodoFooter.jsx";
import "./App.css";

const App = () => {
  // P1: localStorage에서 데이터 불러오기
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [filter, setFilter] = useState("all");

  // P1: 상태 변경 시 자동 저장
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  // P1: 할 일 추가 (빈 값 차단)
  const addTodo = (text) => {
    const newTodo = {
      id: Date.now().toString(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  // P1: 할 일 수정 (인라인 편집 지원)
  const updateTodo = (id, newText) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, text: newText } : t)));
  };

  // P2: 완료 항목 일괄 삭제 및 전체 완료 처리
  const clearCompleted = () => setTodos(todos.filter((t) => !t.completed));
  const toggleAll = (checked) =>
    setTodos(todos.map((t) => ({ ...t, completed: checked })));

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  return (
    <div className="app-container">
      <header>
        <h1>React Todo List</h1>
      </header>
      <main className="todo-card">
        <TodoInput onAdd={addTodo} onToggleAll={toggleAll} todos={todos} />
        <TodoFilter currentFilter={filter} onFilterChange={setFilter} />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onUpdate={updateTodo}
        />
        <TodoFooter
          activeCount={todos.filter((t) => !t.completed).length}
          onClearCompleted={clearCompleted}
        />
      </main>
    </div>
  );
};

export default App;
