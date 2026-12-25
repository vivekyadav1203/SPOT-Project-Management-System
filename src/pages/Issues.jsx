
import React, { useState } from "react";
import { useIssues } from "../context/ProjectContext";

function Issues() {

  const { issues, setIssues } = useIssues();

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [severityFilter, setSeverityFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");

  const [issue, setIssue] = useState({
    issueTitle: "",
    description: "",
    projectName: "",
    reportedBy: "",
    severity: "MEDIUM",
    status: "OPEN"
  });

  // Reset form
  const resetForm = () => {
    setIssue({
      issueTitle: "",
      description: "",
      projectName: "",
      reportedBy: "",
      severity: "MEDIUM",
      status: "OPEN"
    });

    setEditId(null);
    setShowForm(false);
  };

  // Handle input changes
  const handleChange = (e) => {
    setIssue({
      ...issue,
      [e.target.name]: e.target.value
    });
  };

  // Create or update issue
  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {

      setIssues((prevIssues) =>
        prevIssues.map((item) =>
          item.id === editId
            ? { ...issue, id: editId }
            : item
        )
      );

      alert("Issue updated successfully!");

    } else {

      const newIssue = {
        ...issue,
        id: Date.now()
      };

      setIssues((prevIssues) => [...prevIssues, newIssue]);

      alert("Issue reported successfully!");
    }

    resetForm();
  };

  // Edit issue
  const handleEdit = (item) => {
    setIssue({
      issueTitle: item.issueTitle,
      description: item.description,
      projectName: item.projectName,
      reportedBy: item.reportedBy,
      severity: item.severity,
      status: item.status
    });

    setEditId(item.id);
    setShowForm(true);
  };

  // Delete issue
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this issue?"
    );

    if (confirmDelete) {
      setIssues((prevIssues) =>
        prevIssues.filter((item) => item.id !== id)
      );

      alert("Issue deleted successfully!");
    }
  };

  // Search and filter issues
  const filteredIssues = issues.filter((item) => {

    const matchesSearch = item.issueTitle
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesSeverity =
      severityFilter === "ALL" ||
      item.severity === severityFilter;

    const matchesStatus =
      statusFilter === "ALL" ||
      item.status === statusFilter;

    return matchesSearch && matchesSeverity && matchesStatus;
  });

  return (
    <div className="issues-page">

      <h1>Issue and Bug Tracking</h1>

      <p>Report, manage and track project issues.</p>

      <button
        className="create-issue-btn"
        onClick={() => {
          resetForm();
          setShowForm(true);
        }}
      >
        + Report Issue
      </button>

      {showForm && (

        <div className="issue-modal">

          <h2>
            {editId !== null ? "Edit Issue" : "Report New Issue"}
          </h2>

          <form onSubmit={handleSubmit}>

            <label>Issue Title</label>
            <input
              type="text"
              name="issueTitle"
              value={issue.issueTitle}
              onChange={handleChange}
              placeholder="Enter issue title"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={issue.description}
              onChange={handleChange}
              placeholder="Describe the issue"
              required
            />

            <label>Project Name</label>
            <input
              type="text"
              name="projectName"
              value={issue.projectName}
              onChange={handleChange}
              placeholder="Enter project name"
              required
            />

            <label>Reported By</label>
            <input
              type="text"
              name="reportedBy"
              value={issue.reportedBy}
              onChange={handleChange}
              placeholder="Enter reporter name"
              required
            />

            <label>Severity</label>
            <select
              name="severity"
              value={issue.severity}
              onChange={handleChange}
            >
              <option value="LOW">Low</option>
              <option value="MEDIUM">Medium</option>
              <option value="HIGH">High</option>
              <option value="CRITICAL">Critical</option>
            </select>

            <label>Issue Status</label>
            <select
              name="status"
              value={issue.status}
              onChange={handleChange}
            >
              <option value="OPEN">Open</option>
              <option value="IN_PROGRESS">In Progress</option>
              <option value="RESOLVED">Resolved</option>
              <option value="CLOSED">Closed</option>
            </select>

            <div className="issue-form-buttons">

              <button type="submit">
                {editId !== null ? "Update Issue" : "Report Issue"}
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

      <div className="issues-list">

        <h2>All Issues</h2>

        {/* Search and Filters */}
        <div className="issue-filters">

          <input
            type="text"
            placeholder="Search issues by title..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
          >
            <option value="ALL">All Severities</option>
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
            <option value="CRITICAL">Critical</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="ALL">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="CLOSED">Closed</option>
          </select>

          <button
            onClick={() => {
              setSearchTerm("");
              setSeverityFilter("ALL");
              setStatusFilter("ALL");
            }}
          >
            Clear Filters
          </button>

        </div>

        {filteredIssues.length === 0 ? (

          <p>
            {issues.length === 0
              ? "No issues reported yet."
              : "No matching issues found."}
          </p>

        ) : (

          <table className="issues-table">

            <thead>
              <tr>
                <th>Issue Title</th>
                <th>Description</th>
                <th>Project</th>
                <th>Reported By</th>
                <th>Severity</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>

              {filteredIssues.map((item) => (

                <tr key={item.id}>
                  <td>{item.issueTitle}</td>
                  <td>{item.description}</td>
                  <td>{item.projectName}</td>
                  <td>{item.reportedBy}</td>
                  <td>{item.severity}</td>
                  <td>{item.status.replace("_", " ")}</td>

                  <td className="issue-actions">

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

export default Issues;
