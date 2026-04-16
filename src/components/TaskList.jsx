import React from "react";
import TaskItem from "./TaskItem";
function TaskList({ tasks, toggleTask }) {
  return (
    <div>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          id={task.id}
          text={task.text}
          completed={task.completed}
          toggleTask={toggleTask}
        />
      ))}
    </div>
  );
}

export default TaskList;