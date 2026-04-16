import { useState, useEffect } from "react";
import "./App.css";
import FocusCard from "./components/FocusCard";
import TodayTasks from "./components/TodayTasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [duration, setDuration] = useState(1500);
  const [timeLeft, setTimeLeft] = useState(1500);
  const [isRunning, setIsRunning] = useState(false);

  function addTask(taskText) {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false,
    };

    setTasks([...tasks, newTask]);
  }

  function toggleTask(id) {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task,
    );

    setTasks(updatedTasks);
  }

  function handleDurationChange(e) {
    const minutes = Number(e.target.value);

    if (minutes <= 0) return;

    const seconds = minutes * 60;
    setDuration(seconds);
    setTimeLeft(seconds);
    setIsRunning(false);
  }

  function startTimer() {
    setIsRunning(true);
  }

  function pauseTimer() {
    setIsRunning(false);
  }

  function resetTimer() {
    setTimeLeft(duration);
    setIsRunning(false);
  }

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setIsRunning(false);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <>
      <h1>Focus Tracker</h1>

      <input
        type="number"
        placeholder="Enter focus minutes"
        onChange={handleDurationChange}
      />

      <FocusCard
        timeLeft={timeLeft}
        isRunning={isRunning}
        startTimer={startTimer}
        pauseTimer={pauseTimer}
        resetTimer={resetTimer}
      />

      <TodayTasks tasks={tasks} addTask={addTask} toggleTask={toggleTask} />
    </>
  );
}

export default App;