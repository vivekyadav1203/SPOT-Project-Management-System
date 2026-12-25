
import React, { useState } from "react";
import { useTasks } from "../context/ProjectContext";

function Tasks() {

    // Get shared task data from Context
    const { tasks, setTasks } = useTasks();

    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [priorityFilter, setPriorityFilter] = useState("ALL");
    const [statusFilter, setStatusFilter] = useState("ALL");

    const [task, setTask] = useState({
        taskTitle: "",
        description: "",
        assignedTo: "",
        dueDate: "",
        priority: "MEDIUM",
        status: "TODO"
    });

    // Reset form
    const resetForm = () => {
        setTask({
            taskTitle: "",
            description: "",
            assignedTo: "",
            dueDate: "",
            priority: "MEDIUM",
            status: "TODO"
        });

        setEditId(null);
        setShowForm(false);
    };

    // Handle input changes
    const handleChange = (e) => {
        setTask({
            ...task,
            [e.target.name]: e.target.value
        });
    };

    // Create or update task
    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId !== null) {

            setTasks((prevTasks) =>
                prevTasks.map((item) =>
                    item.id === editId
                        ? { ...task, id: editId }
                        : item
                )
            );

            alert("Task updated successfully!");

        } else {

            const newTask = {
                ...task,
                id: Date.now()
            };

            setTasks((prevTasks) => [...prevTasks, newTask]);

            alert("Task created successfully!");
        }

        resetForm();
    };

    // Edit task
    const handleEdit = (item) => {
        setTask({
            taskTitle: item.taskTitle,
            description: item.description,
            assignedTo: item.assignedTo,
            dueDate: item.dueDate,
            priority: item.priority,
            status: item.status
        });

        setEditId(item.id);
        setShowForm(true);
    };

    // Delete task
    const handleDelete = (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this task?"
        );

        if (confirmDelete) {
            setTasks((prevTasks) =>
                prevTasks.filter((item) => item.id !== id)
            );

            alert("Task deleted successfully!");
        }
    };

    // Search and filter tasks
    const filteredTasks = tasks.filter((item) => {

        const matchesSearch = item.taskTitle
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesPriority =
            priorityFilter === "ALL" ||
            item.priority === priorityFilter;

        const matchesStatus =
            statusFilter === "ALL" ||
            item.status === statusFilter;

        return matchesSearch && matchesPriority && matchesStatus;
    });

    return (
        <div className="tasks-page">

            <h1>Task Management</h1>

            <p>Create, assign and track your project tasks.</p>

            <button
                className="create-task-btn"
                onClick={() => {
                    resetForm();
                    setShowForm(true);
                }}
            >
                + Create Task
            </button>

            {showForm && (

                <div className="task-modal">

                    <h2>
                        {editId !== null ? "Edit Task" : "Create New Task"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <label>Task Title</label>
                        <input
                            type="text"
                            name="taskTitle"
                            value={task.taskTitle}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />

                        <label>Description</label>
                        <textarea
                            name="description"
                            value={task.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                            required
                        />

                        <label>Assigned To</label>
                        <input
                            type="text"
                            name="assignedTo"
                            value={task.assignedTo}
                            onChange={handleChange}
                            placeholder="Enter team member name"
                            required
                        />

                        <label>Due Date</label>
                        <input
                            type="date"
                            name="dueDate"
                            value={task.dueDate}
                            onChange={handleChange}
                            required
                        />

                        <label>Priority</label>
                        <select
                            name="priority"
                            value={task.priority}
                            onChange={handleChange}
                        >
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                        </select>

                        <label>Task Status</label>
                        <select
                            name="status"
                            value={task.status}
                            onChange={handleChange}
                        >
                            <option value="TODO">To Do</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="COMPLETED">Completed</option>
                        </select>

                        <div className="task-form-buttons">

                            <button type="submit">
                                {editId !== null ? "Update Task" : "Create Task"}
                            </button>

                            <button
                                type="button"
                                onClick={resetForm}
                            >
                                Cancel
                            </button>

                        </div>

                    </form>

                </div>
            )}

            <div className="tasks-list">

                <h2>All Tasks</h2>

                <div className="task-filters">

                    <input
                        type="text"
                        placeholder="Search tasks by title..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                    >
                        <option value="ALL">All Priorities</option>
                        <option value="LOW">Low</option>
                        <option value="MEDIUM">Medium</option>
                        <option value="HIGH">High</option>
                    </select>

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">All Statuses</option>
                        <option value="TODO">To Do</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>

                    <button
                        onClick={() => {
                            setSearchTerm("");
                            setPriorityFilter("ALL");
                            setStatusFilter("ALL");
                        }}
                    >
                        Clear Filters
                    </button>

                </div>

                {filteredTasks.length === 0 ? (

                    <p>
                        {tasks.length === 0
                            ? "No tasks available. Create your first task!"
                            : "No matching tasks found."}
                    </p>

                ) : (

                    <table className="tasks-table">

                        <thead>
                            <tr>
                                <th>Task Title</th>
                                <th>Description</th>
                                <th>Assigned To</th>
                                <th>Due Date</th>
                                <th>Priority</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredTasks.map((item) => (

                                <tr key={item.id}>

                                    <td>{item.taskTitle}</td>
                                    <td>{item.description}</td>
                                    <td>{item.assignedTo}</td>
                                    <td>{item.dueDate}</td>
                                    <td>{item.priority}</td>
                                    <td>{item.status.replace("_", " ")}</td>

                                    <td className="task-actions">

                                        <button onClick={() => handleEdit(item)}>
                                            Edit
                                        </button>

                                        <button onClick={() => handleDelete(item.id)}>
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                )}

            </div>
        </div>
    );
}

export default Tasks;
