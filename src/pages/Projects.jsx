
import React, { useState } from "react";
import { useProjects } from "../context/ProjectContext";

function Projects() {

    // Get shared project data from Context
    const { projects, setProjects } = useProjects();

    // Control popup visibility
    const [showForm, setShowForm] = useState(false);

    // Store project form details
    const [project, setProject] = useState({
        projectName: "",
        description: "",
        startDate: "",
        endDate: "",
        status: "PLANNING"
    });

    // Store editing project ID
    const [editId, setEditId] = useState(null);

    // Search and filter states
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");

    // Reset form
    const resetForm = () => {
        setProject({
            projectName: "",
            description: "",
            startDate: "",
            endDate: "",
            status: "PLANNING"
        });

        setEditId(null);
        setShowForm(false);
    };

    // Handle input changes
    const handleChange = (e) => {
        setProject({
            ...project,
            [e.target.name]: e.target.value
        });
    };

    // Create or update project
    const handleSubmit = (e) => {
        e.preventDefault();

        if (project.endDate < project.startDate) {
            alert("End date cannot be before start date!");
            return;
        }

        if (editId !== null) {

            setProjects((prevProjects) =>
                prevProjects.map((item) =>
                    item.id === editId
                        ? { ...project, id: editId }
                        : item
                )
            );

            alert("Project updated successfully!");

        } else {

            const newProject = {
                ...project,
                id: Date.now()
            };

            setProjects((prevProjects) => [
                ...prevProjects,
                newProject
            ]);

            alert("Project created successfully!");
        }

        resetForm();
    };

    // Edit project
    const handleEdit = (item) => {

        setProject({
            projectName: item.projectName,
            description: item.description,
            startDate: item.startDate,
            endDate: item.endDate,
            status: item.status
        });

        setEditId(item.id);
        setShowForm(true);
    };

    // Delete project
    const handleDelete = (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (confirmDelete) {

            setProjects((prevProjects) =>
                prevProjects.filter((item) => item.id !== id)
            );

            alert("Project deleted successfully!");
        }
    };

    // Search and filter projects
    const filteredProjects = projects.filter((item) => {

        const matchesSearch = item.projectName
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "ALL" ||
            item.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (

        <div className="projects-page">

            <h1>Projects</h1>

            <p>Manage and track all your projects in one place.</p>

            <button
                className="create-project-btn"
                onClick={() => {
                    resetForm();
                    setShowForm(true);
                }}
            >
                + Create Project
            </button>

            {showForm && (

                <div className="modal-overlay">

                    <div className="project-modal">

                        <h2>
                            {editId !== null
                                ? "Edit Project"
                                : "Create New Project"}
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <label>Project Name</label>

                            <input
                                type="text"
                                name="projectName"
                                value={project.projectName}
                                onChange={handleChange}
                                placeholder="Enter project name"
                                required
                            />

                            <label>Description</label>

                            <textarea
                                name="description"
                                value={project.description}
                                onChange={handleChange}
                                placeholder="Enter project description"
                                required
                            />

                            <label>Start Date</label>

                            <input
                                type="date"
                                name="startDate"
                                value={project.startDate}
                                onChange={handleChange}
                                required
                            />

                            <label>End Date</label>

                            <input
                                type="date"
                                name="endDate"
                                value={project.endDate}
                                onChange={handleChange}
                                min={project.startDate}
                                required
                            />

                            <label>Project Status</label>

                            <select
                                name="status"
                                value={project.status}
                                onChange={handleChange}
                            >
                                <option value="PLANNING">Planning</option>
                                <option value="IN_PROGRESS">In Progress</option>
                                <option value="COMPLETED">Completed</option>
                            </select>

                            <div className="modal-buttons">

                                <button type="submit">
                                    {editId !== null
                                        ? "Update Project"
                                        : "Create Project"}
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

                </div>

            )}

            <div className="projects-list">

                <h2>All Projects</h2>

                <div className="project-filters">

                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />

                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="ALL">All Status</option>
                        <option value="PLANNING">Planning</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="COMPLETED">Completed</option>
                    </select>

                    <button
                        onClick={() => {
                            setSearchTerm("");
                            setStatusFilter("ALL");
                        }}
                    >
                        Clear Filters
                    </button>

                </div>

                {filteredProjects.length === 0 ? (

                    <p>
                        {projects.length === 0
                            ? "No projects available. Create your first project!"
                            : "No matching projects found."}
                    </p>

                ) : (

                    <table className="projects-table">

                        <thead>
                            <tr>
                                <th>Project Name</th>
                                <th>Description</th>
                                <th>Start Date</th>
                                <th>End Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredProjects.map((item) => (

                                <tr key={item.id}>

                                    <td>{item.projectName}</td>
                                    <td>{item.description}</td>
                                    <td>{item.startDate}</td>
                                    <td>{item.endDate}</td>

                                    <td>
                                        <span className={`project-status ${item.status.toLowerCase()}`}>
                                            {item.status.replace("_", " ")}
                                        </span>
                                    </td>

                                    <td className="project-actions">

                                        <button
                                            onClick={() => handleEdit(item)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            onClick={() => handleDelete(item.id)}
                                        >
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

export default Projects;
