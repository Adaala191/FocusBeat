function TaskItem({ id, text, completed, toggleTask }) {
  return (
    <div onClick={() => toggleTask(id)}>
      <span>
        {completed ? "✅" : "⬜"} {text}
      </span>
    </div>
  );
}

export default TaskItem;