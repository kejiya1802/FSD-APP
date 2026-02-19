import React from "react";

function TodoItem({ task, deleteTask, toggleComplete }) {
  return (
    <div style={{ margin: "10px 0" }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
      />

      <span
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          marginLeft: "10px",
        }}
      >
        {task.text}
      </span>

      <button
        onClick={() => deleteTask(task.id)}
        style={{ marginLeft: "10px" }}
      >
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
