import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    } else if (!running && intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos((prev) => [...prev, { id: Date.now(), text: input.trim() }]);
    setInput("");
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleStopwatch = () => {
    setRunning((prev) => !prev);
  };

  const resetStopwatch = () => {
    setRunning(false);
    setTime(0);
  };

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = Math.floor((ms % 1000) / 10);

    return (
      String(minutes).padStart(2, "0") +
      ":" +
      String(seconds).padStart(2, "0") +
      "." +
      String(milliseconds).padStart(2, "0")
    );
  };

  return (
    <div className="app-container">
      <h2 className="app-title">간단 할일 + 스톱워치</h2>

      <div className="input-area">
        <input
          type="text"
          placeholder="할 일을 입력하세요"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addTodo();
          }}
        />
        <button onClick={addTodo}>추가</button>
      </div>

      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span>{todo.text}</span>
            <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>
              삭제
            </button>
          </li>
        ))}
      </ul>

      <div className="stopwatch">
        <div className="time-display">{formatTime(time)}</div>
        <button
          onClick={toggleStopwatch}
          className={running ? "pause-btn" : "start-btn"}
        >
          {running ? "일시정지" : "시작"}
        </button>
        <button onClick={resetStopwatch} className="reset-btn">
          리셋
        </button>
      </div>
    </div>
  );
}

export default App;
