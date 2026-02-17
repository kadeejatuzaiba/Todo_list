import React, { useState } from "react";
import "../App.css";
import ConfirmModal from "./ConfirmModal";


function Todo() {
  const [toDos, setTodos] = useState([]);
  const [toDo, setTodo] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false)
  const [deleteId, setDeleteId] = useState(null)


  const handleInputChange = (event) => {
    setTodo(event.target.value);
    setError("");
  };

  const handleEditClick = (item) => {
    setEditId(item.id);
    setEditText(item.text);
  };

  const handleAddTodo = () => {
    const trimmed = toDo.trim();

    if (trimmed === "") {
      setError("Task cannot be empty");
      return;
    }

    if (trimmed.length < 3) {
      setError("Task must be at least 3 characters");
      return;
    }

    const isDuplicate = toDos.some(
      (todo) => todo.text.toLowerCase() === trimmed.toLowerCase()
    );

    if (isDuplicate) {
      setError("Task already exists");
      return;
    }

    setError("");

    const newToDO = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTodos((prev) => [...prev, newToDO]);
    setTodo("");
  };

  const handleToggleToDo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

const handleDeleteClick = (id) => {
  setDeleteId(id)
  setShowModal(true)
}

const confirmDelete = () => {
  setTodos(prev => prev.filter(todo => todo.id !== deleteId))
  setShowModal(false)
}

const cancelDelete = () => {
  setShowModal(false)
  setDeleteId(null)
}


  const handleUpdateTodo = (id) => {
    if (editText.trim() === "") return;

    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: editText } : todo
      )
    );

    setEditId(null);
    setEditText("");
  };

  return (
    <div className="app">
      <div className="header">
        <h1>✅ Todo App</h1>
      </div>

      <div className="error-section">
        {error && <p className="error">{error}</p>}
      </div>

      <div className="input-section">
        <input
          value={toDo}
          onChange={handleInputChange}
          type="text"
          placeholder="🖊️ Add your task..."
        />
        <button onClick={handleAddTodo}>Add</button>
      </div>

      <div className="todo-list">
        {toDos.length === 0 ? (
          <p className="empty">No tasks yet...</p>
        ) : (
          toDos.map((item) => (
            <div className="todo-item" key={item.id}>
              <div className="left">
                <input
                  type="checkbox"
                  className="check"
                  checked={item.completed}
                  onChange={() => handleToggleToDo(item.id)}
                />

                {editId === item.id ? (
                  <input
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="edit-input"
                  />
                ) : (
                  <p
                    className="task-text"
                    style={{
                      textDecoration: item.completed ? "line-through" : "none",
                      opacity: item.completed ? 0.5 : 1,
                    }}
                  >
                    {item.text}
                  </p>
                )}
              </div>

              <div className="actions">
                {editId === item.id ? (
                  <button
                    className="edit-btn"
                    onClick={() => handleUpdateTodo(item.id)}
                  >
                    💾
                  </button>
                ) : (
                  <button
                    className="edit-btn"
                    onClick={() => handleEditClick(item)}
                  >
                    ✏️
                  </button>
                )}

                <button
                  className="delete-btn"
                  onClick={() => handleDeleteClick(item.id)}
                >
                  🗑️
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="footer">
        <p>Total tasks: {toDos.length}</p>
      </div>
      

      {showModal && (
  <ConfirmModal
    message="Do you want to delete this task?"
    onConfirm={confirmDelete}
    onCancel={cancelDelete}
  />
)}

    </div>
  );
}

export default Todo;
