import React, { useState, useEffect } from "react";

export default function StopWatchTimer() {
  const [seconds, setSeconds] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let intervalId;

    if (running) {
      intervalId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(intervalId);
  }, [running]);

  const handleStart = () => setRunning(true);
  const handlePause = () => setRunning(false);

  const handleReset = () => {
    setSeconds(0);
    setRunning(false);
  };

  // Convert seconds to minutes and seconds
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;

  const formatTime =
    String(minutes).padStart(2, "0") +
    " : " +
    String(secs).padStart(2, "0");

  return (
    <div className="container">
      <div className="card">
        <h1>Stopwatch Timer</h1>

        <h2 className="timer">{formatTime}</h2>

        <div className="buttons">
          <button className="startBtn" onClick={handleStart}>
            Start
          </button>

          <button className="pauseBtn" onClick={handlePause}>
            Pause
          </button>

          <button className="resetBtn" onClick={handleReset}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}