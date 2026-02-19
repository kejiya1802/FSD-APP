import React from "react";
import TodoItem from "./TodoItem";

function TodoList({ tasks, deleteTask, toggleComplete }) {
  return (
    <div>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
        />
      ))}
    </div>
  );
}

export default TodoList;
