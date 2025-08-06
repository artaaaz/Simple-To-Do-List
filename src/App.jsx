import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState(""); //buat input baru
  const [tasks, setTasks] = useState([]); //daftar tugas
  const [editIndex, setEditIndex] = useState(null); //tugas  yang bisa di edit
  const [editText, setEditText] = useState(""); //ngedit tugas yang bisa kita edit

  //tambahin tugas baru
  const handleAddTask = () => {
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  //hapus tugasnya berdasrakan index
  const handleDeleteTask = (index) => {
    const updated = tasks.filter((_, i) => i !== index);
    setTasks(updated);
    if (editIndex === index) {
      setEditIndex(null);
      setEditText("");
    }
  };

  //can edit
  const handleEditTask = (index) => {
    setEditIndex(index);
    setEditText(tasks[index]);
  };

  //buat nyimpen tugas yang udah di edit
  const handleSaveEdit = (index) => {
    const updated = tasks.map((t, i) => (i === index ? editText : t));
    setTasks(updated);
    setEditIndex(null);
    setEditText("");
  };

  return (
    <div className="app">
      <h1>Simple To-Do List ✨</h1>

      <div className="input-section">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Tambah tugas..."
        />
        <button onClick={handleAddTask}>Tambah</button>
      </div>

      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index}>
            {editIndex === index ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button onClick={() => handleSaveEdit(index)}>Simpan</button>
              </>
            ) : (
              <>
                <span>{t}</span>
                <div style={{ display: "flex", gap: "6px" }}>
                  <button onClick={() => handleEditTask(index)}>Edit</button>
                  <button onClick={() => handleDeleteTask(index)}>Hapus</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
