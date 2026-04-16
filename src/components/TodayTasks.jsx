import TaskInput from "../components/TaskInput";
import TaskList from "../components/TaskList";

function TodayTasks({ tasks, addTask, toggleTask }) {
  return (
    <section>
      <h2>Today's Tasks</h2>

      <TaskInput addTask={addTask} />

      <TaskList tasks={tasks} toggleTask={toggleTask} />
    </section>
  );
}

export default TodayTasks;
