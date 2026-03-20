import { useState } from "react";
import "../style.css";

const TodoApp = () => {
    const [task, setTask] = useState("");
    const [todos, setTodos] = useState([]);

    // Add task
    const handleAdd = () => {
        if (!task.trim()) return;

        setTodos([
            ...todos,
            { text: task, completed: false, isEditing: false },
        ]);
        setTask("");
    };

    // Delete
    const handleDelete = (index) => {
        setTodos(todos.filter((_, i) => i !== index));
    };

    // Toggle complete
    const handleToggle = (index) => {
        const updated = [...todos];
        updated[index].completed = !updated[index].completed;
        setTodos(updated);
    };

    // Enable edit
    const handleEdit = (index) => {
        const updated = [...todos];
        updated[index].isEditing = true;
        setTodos(updated);
    };

    // Save edit
    const handleSave = (index, newText) => {
        const updated = [...todos];
        updated[index].text = newText;
        updated[index].isEditing = false;
        setTodos(updated);
    };

    return (
        <>
         <p className="text-center my-5">Question:7</p>
        <div className="todo-container">
            <div className="todo-card">
                <h2>Todo App</h2>

                {/* Add Task */}
                <div className="todo-input-group">
                    <input
                        type="text"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        placeholder="Enter task"
                    />
                    <button onClick={handleAdd}>Add</button>
                </div>

                {/* List */}
                <ul className="todo-list">
                    {todos.map((item, index) => (
                        <li key={index} className="todo-item">

                            {/* Editing Mode */}
                            {item.isEditing ? (
                                <>
                                    <input
                                        defaultValue={item.text}
                                        onBlur={(e) => handleSave(index, e.target.value)}
                                    />
                                </>
                            ) : (
                                <>
                                    <span
                                        onClick={() => handleToggle(index)}
                                        className={item.completed ? "completed" : ""}
                                    >
                                        {item.text}
                                    </span>

                                    <div className="todo-actions">
                                        <button onClick={() => handleEdit(index)}>
                                            Edit
                                        </button>
                                        <button onClick={() => handleDelete(index)}>
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        </>
    );
};

export default TodoApp;