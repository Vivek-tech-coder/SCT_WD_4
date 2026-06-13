import React from 'react'
import { useState, useEffect } from 'react'

const Todo = () => {

    const [task, setTask] = useState("");
      const [dateTime, setDateTime] = useState("");
      const [tasks, setTasks] = useState([]);
    
      useEffect(() => {
        const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
        setTasks(savedTasks);
      }, []);
    
      useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
      }, [tasks]);
    
      const addTask = () => {
        if (!task.trim()) return;
    
        const newTask = {
          id: Date.now(),
          text: task,
          dateTime,
          completed: false,
        };
    
        setTasks([...tasks, newTask]);
        setTask("");
        setDateTime("");
      };
    
      const deleteTask = (id) => {
        setTasks(tasks.filter((task) => task.id !== id));
      };
    
      const toggleComplete = (id) => {
        setTasks(
          tasks.map((task) =>
            task.id === id
              ? { ...task, completed: !task.completed }
              : task
          )
        );
      };
    
      const editTask = (id) => {
        const taskToEdit = tasks.find((task) => task.id === id);
    
        const updatedText = prompt(
          "Edit your task",
          taskToEdit.text
        );
    
        if (!updatedText) return;
    
        setTasks(
          tasks.map((task) =>
            task.id === id
              ? { ...task, text: updatedText }
              : task
          )
        );
      };
    
      const completedTasks = tasks.filter(
        (task) => task.completed
      ).length;
    
      const progress =
        tasks.length > 0
          ? (completedTasks / tasks.length) * 100
          : 0;

  return (
    <div>
       <div className="container">
      <div className="todo-box">
        <h1>📝 Smart To-Do Manager</h1>

        <div className="progress-section">
          <div className="progress-bar">
            <div
              className="progress"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p>
            {completedTasks} of {tasks.length} Tasks Completed
          </p>
        </div>

        <div className="input-group">
          <input
            type="text"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />

          <input
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
          />

          <button onClick={addTask}>Add</button>
        </div>

        <div className="task-list">
          {tasks.map((item) => (
            <div
              className={`task-card ${
                item.completed ? "completed" : ""
              }`}
              key={item.id}
            >
              <div>
                <h3>{item.text}</h3>

                {item.dateTime && (
                  <small>
                    📅{" "}
                    {new Date(
                      item.dateTime
                    ).toLocaleString()}
                  </small>
                )}
              </div>

              <div className="actions">
                <button
                  onClick={() =>
                    toggleComplete(item.id)
                  }
                >
                  ✓
                </button>

                <button
                  onClick={() => editTask(item.id)}
                >
                  ✏️
                </button>

                <button
                  onClick={() =>
                    deleteTask(item.id)
                  }
                >
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
      
    
    </div>
  )
}

export default Todo
