import React, { useState } from "react";

const TodoInput = ({ onAdd, onToggleAll, todos }) => {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return; // 빈 값 입력 차단
    onAdd(text);
    setText("");
  };

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <input
        type="checkbox"
        onChange={(e) => onToggleAll(e.target.checked)}
        checked={todos.length > 0 && todos.every((t) => t.completed)}
      />
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="할 일을 입력하세요..."
      />
      <button type="submit">추가</button>
    </form>
  );
};

export default TodoInput;
