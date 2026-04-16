import TimeDisplay from "./TimeDisplay";
import Buttons from "./Buttons";

function FocusCard({ timeLeft, isRunning, startTimer, pauseTimer, resetTimer }) {
  return (
    <div>
      <h2>Focus Session</h2>
      <TimeDisplay timeLeft={timeLeft} />
      <Buttons
        isRunning={isRunning}
        startTimer={startTimer}
        pauseTimer={pauseTimer}
        resetTimer={resetTimer}
      />
    </div>
  );
}

export default FocusCard;