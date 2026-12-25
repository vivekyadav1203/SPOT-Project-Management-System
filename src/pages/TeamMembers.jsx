
import React, { useState } from "react";
import { useMembers } from "../context/ProjectContext";

function TeamMembers() {

    const { members, setMembers } = useMembers();

    const [showForm, setShowForm] = useState(false);
    const [editId, setEditId] = useState(null);

    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("");

    const [member, setMember] = useState({
        name: "",
        email: "",
        role: "DEVELOPER",
        department: ""
    });

    const resetForm = () => {
        setMember({
            name: "",
            email: "",
            role: "DEVELOPER",
            department: ""
        });
        setEditId(null);
        setShowForm(false);
    };

    const handleChange = (e) => {
        setMember({
            ...member,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editId !== null) {
            setMembers(prevMembers =>
                prevMembers.map(item =>
                    item.id === editId
                        ? { ...member, id: editId }
                        : item
                )
            );
        } else {
            setMembers(prevMembers => [
                ...prevMembers,
                { ...member, id: Date.now() }
            ]);
        }

        resetForm();
    };

    const handleEdit = (item) => {
        setMember({
            name: item.name,
            email: item.email,
            role: item.role,
            department: item.department
        });

        setEditId(item.id);
        setShowForm(true);
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this member?")) {
            setMembers(prevMembers =>
                prevMembers.filter(item => item.id !== id)
            );
        }
    };

    const filteredMembers = members.filter(item => {

        const searchMatch =
            item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.email.toLowerCase().includes(searchTerm.toLowerCase());

        const roleMatch =
            roleFilter === "" || item.role === roleFilter;

        return searchMatch && roleMatch;
    });

    const clearFilters = () => {
        setSearchTerm("");
        setRoleFilter("");
    };

    return (
        <div className="team-page">

            <h1>Team Members</h1>
            <p>Manage your project team members.</p>

            <button
                className="add-member-btn"
                onClick={() => {
                    resetForm();
                    setShowForm(true);
                }}
            >
                Add Team Member
            </button>

            {showForm && (
                <div className="member-modal">

                    <h2>{editId !== null ? "Edit Member" : "Add New Member"}</h2>

                    <form onSubmit={handleSubmit}>

                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={member.name}
                            onChange={handleChange}
                            placeholder="Enter name"
                            required
                        />

                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={member.email}
                            onChange={handleChange}
                            placeholder="Enter email"
                            required
                        />

                        <label>Role</label>
                        <select
                            name="role"
                            value={member.role}
                            onChange={handleChange}
                        >
                            <option value="DEVELOPER">Developer</option>
                            <option value="TESTER">Tester</option>
                            <option value="MANAGER">Manager</option>
                            <option value="DESIGNER">Designer</option>
                        </select>

                        <label>Department</label>
                        <input
                            type="text"
                            name="department"
                            value={member.department}
                            onChange={handleChange}
                            placeholder="Enter department"
                            required
                        />

                        <div className="member-form-buttons">

                            <button type="submit">
                                {editId !== null ? "Update Member" : "Save Member"}
                            </button>

                            <button type="button" onClick={resetForm}>
                                Cancel
                            </button>

                        </div>

                    </form>
                </div>
            )}

            {/* Search and Filter */}

            <div className="member-filters">

                <input
                    type="text"
                    placeholder="Search by name or email"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select
                    value={roleFilter}
                    onChange={(e) => setRoleFilter(e.target.value)}
                >
                    <option value="">All Roles</option>
                    <option value="DEVELOPER">Developer</option>
                    <option value="TESTER">Tester</option>
                    <option value="MANAGER">Manager</option>
                    <option value="DESIGNER">Designer</option>
                </select>

                <button onClick={clearFilters}>
                    Clear Filters
                </button>

            </div>

            {/* Members Table */}

            <div className="members-list">

                <h2>All Team Members</h2>

                <table className="members-table">

                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Department</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {filteredMembers.length > 0 ? (
                            filteredMembers.map(item => (
                                <tr key={item.id}>
                                    <td>{item.name}</td>
                                    <td>{item.email}</td>
                                    <td>{item.role}</td>
                                    <td>{item.department}</td>

                                    <td className="member-actions">
                                        <button onClick={() => handleEdit(item)}>
                                            Edit
                                        </button>

                                        <button onClick={() => handleDelete(item.id)}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5">
                                    No team members found
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default TeamMembers;
