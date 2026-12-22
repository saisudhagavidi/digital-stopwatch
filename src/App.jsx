import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  const startTime = useRef(null);
  const savedTime = useRef(0);

  useEffect(() => {
    if (!running) return;

    startTime.current = Date.now();

    const interval = setInterval(() => {
      setTime(savedTime.current + Date.now() - startTime.current);
    }, 10);

    return () => clearInterval(interval);
  }, [running]);

  const start = () => {
    if (!running) {
      savedTime.current = time;
      setRunning(true);
    }
  };

  const stop = () => {
    if (running) {
      const updated = savedTime.current + Date.now() - startTime.current;

      savedTime.current = updated;
      setTime(updated);
      setRunning(false);
    }
  };

  const reset = () => {
    setRunning(false);
    setTime(0);
    savedTime.current = 0;
    startTime.current = null;
  };

  const minutes = String(Math.floor(time / 60000)).padStart(2, "0");

  const seconds = String(Math.floor((time % 60000) / 1000)).padStart(2, "0");

  const milliseconds = String(Math.floor((time % 1000) / 10)).padStart(2, "0");

  return (
    <div className="container">
      <div className="stopwatch">
        <h1>Digital Stopwatch</h1>
        <p>Track Your Time</p>

        <div className="display">
          {minutes}:{seconds}.{milliseconds}
        </div>

        <div className="buttons">
          {!running ? (
            <button className="start" onClick={start}>
              Start
            </button>
          ) : (
            <button className="stop" onClick={stop}>
              Stop
            </button>
          )}

          <button className="reset" onClick={reset}>
            Reset
          </button>
        </div>

        <p className="status">
          {running
            ? "Stopwatch Running"
            : time > 0
              ? "Stopwatch Paused"
              : "Ready to Start"}
        </p>
      </div>
    </div>
  );
}

export default App;
