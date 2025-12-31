import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');
  const [tab, setTab] = useState('all');

  useEffect(() => {
    const data = localStorage.getItem('tasks');
    if (data) {
      try {
        setTasks(JSON.parse(data));
      } catch (e) {
        console.log('Lỗi tải task');
      }
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }
  }, [tasks]);

  const addTask = () => {
    const text = input.trim();
    if (!text) return;

    const newTask = {
      id: Date.now(),
      text: text,
      active: true
    };

    setTasks([...tasks, newTask]);
    setInput('');
  };

  const toggleTask = (id) => {
    const updated = tasks.map(task => {
      if (task.id === id) {
        return { ...task, active: !task.active };
      }
      return task;
    });
    setTasks(updated);
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const deleteAllCompleted = () => {
    setTasks(tasks.filter(task => task.active));
  };

  const getFilteredTasks = () => {
    if (tab === 'active') {
      return tasks.filter(task => task.active);
    } else if (tab === 'completed') {
      return tasks.filter(task => !task.active);
    }
    return tasks;
  };

  const filtered = getFilteredTasks();
  const canAdd = tab === 'all' || tab === 'active';
  const isCompleted = tab === 'completed';

  return (
    <div className="container">
      <h1 className="title">Todo App</h1>
      
      <div className="card">
        <div className="tabs">
          <div 
            className={tab === 'all' ? 'tab tab-active' : 'tab'}
            onClick={() => setTab('all')}
          >
            All
          </div>
          <div 
            className={tab === 'active' ? 'tab tab-active' : 'tab'}
            onClick={() => setTab('active')}
          >
            Active
          </div>
          <div 
            className={tab === 'completed' ? 'tab tab-active' : 'tab'}
            onClick={() => setTab('completed')}
          >
            Completed
          </div>
        </div>

        <div className="content">
          {canAdd && (
            <div className="input-area">
              <input 
                type="text"
                className="input"
                placeholder="enter new task..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    addTask();
                  }
                }}
              />
              <button className="btn-add" onClick={addTask}>
                Add
              </button>
            </div>
          )}

          <div className="task-list">
            {filtered.map(task => (
              <div key={task.id} className="task-item">
                <div className="task-left">
                  <input 
                    type="checkbox"
                    checked={!task.active}
                    onChange={() => toggleTask(task.id)}
                    className="checkbox"
                  />
                  <label className={task.active ? 'task-label' : 'task-label task-done'}>
                    {task.text}
                  </label>
                </div>
                {isCompleted && (
                  <button 
                    className="btn-trash"
                    onClick={() => deleteTask(task.id)}
                  >
                    🗑
                  </button>
                )}
              </div>
            ))}
          </div>

          {isCompleted && filtered.length > 0 && (
            <button className="btn-delete-all" onClick={deleteAllCompleted}>
              🗑 delete all
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;