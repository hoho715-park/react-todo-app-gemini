// TodoFilter.jsx
export default function TodoFilter({ currentFilter, onFilterChange }) {
  return (
    <div className="filter-tabs">
      {["all", "active", "completed"].map((f) => (
        <button
          key={f}
          className={currentFilter === f ? "active" : ""}
          onClick={() => onFilterChange(f)}
        >
          {f === "all" ? "전체" : f === "active" ? "진행중" : "완료"}
        </button>
      ))}
    </div>
  );
}
