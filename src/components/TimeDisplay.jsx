

function TimeDisplay({ timeLeft }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <h2>
      {String(minutes).padStart(2, "0")}:
      {String(seconds).padStart(2, "0")}
    </h2>
  );
}

export default TimeDisplay;