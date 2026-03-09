// TodoFooter.jsx
export default function TodoFooter({ activeCount, onClearCompleted }) {
  return (
    <footer className="todo-footer">
      <span>{activeCount}개 항목 남음</span> {/* [cite: 121] */}
      <button onClick={onClearCompleted}>완료 항목 삭제</button>{" "}
      {/* [cite: 120] */}
    </footer>
  );
}
