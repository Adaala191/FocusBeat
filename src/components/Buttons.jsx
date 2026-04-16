function Buttons({ isRunning, startTimer, pauseTimer, resetTimer }) {
  return (
    <div>
      <button onClick={startTimer} disabled={isRunning}>
        Start
      </button>
      <button onClick={pauseTimer} disabled={!isRunning}>
        Pause
      </button>
      <button onClick={resetTimer}>
        Reset
      </button>
    </div>
  );
}

export default Buttons;