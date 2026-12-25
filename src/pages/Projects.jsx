
import React, { useState, useEffect } from "react";
import { useProjects } from "../context/ProjectContext";
import api from "../services/api";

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

    // Loading and error states
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch projects from backend
    useEffect(() => {

        async function fetchProjects() {

            try {

                const response = await api.get("/projects");

                setProjects(response.data);

                setError("");

            } catch (error) {

                setError("Unable to load projects from server.");

            } finally {

                setLoading(false);

            }
        }

        fetchProjects();

    }, [setProjects]);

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
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (project.endDate < project.startDate) {

            alert("End date cannot be before start date!");
            return;
        }

        try {

            if (editId !== null) {

                // Update project in backend
                const response = await api.put(
                    `/projects/${editId}`,
                    project
                );

                setProjects((prevProjects) =>
                    prevProjects.map((item) =>
                        item.id === editId
                            ? response.data
                            : item
                    )
                );

                alert("Project updated successfully!");

            } else {

                // Create project in backend
                const response = await api.post(
                    "/projects",
                    project
                );

                setProjects((prevProjects) => [
                    ...prevProjects,
                    response.data
                ]);

                alert("Project created successfully!");
            }

            resetForm();

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Unable to save project. Please try again."
            );

        }
    };

    // Edit project
    const handleEdit = (item) => {

        setProject({
            projectName: item.projectName || "",
            description: item.description || "",
            startDate: item.startDate || "",
            endDate: item.endDate || "",
            status: item.status || "PLANNING"
        });

        setEditId(item.id);
        setShowForm(true);
    };

    // Delete project
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this project?"
        );

        if (confirmDelete) {

            try {

                await api.delete(`/projects/${id}`);

                setProjects((prevProjects) =>
                    prevProjects.filter((item) => item.id !== id)
                );

                alert("Project deleted successfully!");

            } catch (error) {

                alert(
                    error.response?.data?.message ||
                    "Unable to delete project."
                );

            }
        }
    };

    // Search and filter projects
    const filteredProjects = projects.filter((item) => {

        const matchesSearch = (item.projectName || "")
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

                {loading ? (

                    <p>Loading projects...</p>

                ) : error ? (

                    <p className="error-message">{error}</p>

                ) : filteredProjects.length === 0 ? (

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
                                        <span className={`project-status ${(item.status || "PLANNING").toLowerCase()}`}>
                                            {(item.status || "PLANNING").replace("_", " ")}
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
