
import React from "react";
import { useProjects, useTasks, useIssues } from "../context/ProjectContext";

function Reports() {

    // Get shared data from Context
    const { projects } = useProjects();
    const { tasks } = useTasks();
    const { issues } = useIssues();

    // Project counts
    const totalProjects = projects.length;

    const planningProjects = projects.filter(
        (item) => item.status === "PLANNING"
    ).length;

    const inProgressProjects = projects.filter(
        (item) => item.status === "IN_PROGRESS"
    ).length;

    const completedProjects = projects.filter(
        (item) => item.status === "COMPLETED"
    ).length;

    // Task counts
    const totalTasks = tasks.length;

    const todoTasks = tasks.filter(
        (item) => item.status === "TODO"
    ).length;

    const inProgressTasks = tasks.filter(
        (item) => item.status === "IN_PROGRESS"
    ).length;

    const completedTasks = tasks.filter(
        (item) => item.status === "COMPLETED"
    ).length;

    const pendingTasks = totalTasks - completedTasks;

    // Issue counts
    const totalIssues = issues.length;

    const openIssues = issues.filter(
        (item) => item.status === "OPEN" ||
                 item.status === "IN_PROGRESS"
    ).length;

    const resolvedIssues = issues.filter(
        (item) => item.status === "RESOLVED" ||
                 item.status === "CLOSED"
    ).length;

    // Calculate percentage safely
    const getPercentage = (count, total) => {
        return total === 0
            ? 0
            : Math.round((count / total) * 100);
    };

    // Project status report
    const projectStatus = [
        {
            name: "Planning",
            count: planningProjects,
            percentage: getPercentage(planningProjects, totalProjects)
        },
        {
            name: "In Progress",
            count: inProgressProjects,
            percentage: getPercentage(inProgressProjects, totalProjects)
        },
        {
            name: "Completed",
            count: completedProjects,
            percentage: getPercentage(completedProjects, totalProjects)
        }
    ];

    // Task status report
    const taskStatus = [
        {
            name: "To Do",
            count: todoTasks,
            percentage: getPercentage(todoTasks, totalTasks)
        },
        {
            name: "In Progress",
            count: inProgressTasks,
            percentage: getPercentage(inProgressTasks, totalTasks)
        },
        {
            name: "Completed",
            count: completedTasks,
            percentage: getPercentage(completedTasks, totalTasks)
        }
    ];

    return (
        <div className="report-page">

            <h1>Reports & Analytics</h1>
            <p>Track your project progress and team performance.</p>

            {/* Summary Cards */}

            <div className="report-cards">

                <div className="report-card">
                    <h3>Total Projects</h3>
                    <h2>{totalProjects}</h2>
                </div>

                <div className="report-card">
                    <h3>Total Tasks</h3>
                    <h2>{totalTasks}</h2>
                </div>

                <div className="report-card">
                    <h3>Completed Tasks</h3>
                    <h2>{completedTasks}</h2>
                </div>

                <div className="report-card">
                    <h3>Pending Tasks</h3>
                    <h2>{pendingTasks}</h2>
                </div>

                <div className="report-card">
                    <h3>Open Issues</h3>
                    <h2>{openIssues}</h2>
                </div>

                <div className="report-card">
                    <h3>Total Issues</h3>
                    <h2>{totalIssues}</h2>
                </div>

                <div className="report-card">
                    <h3>Resolved Issues</h3>
                    <h2>{resolvedIssues}</h2>
                </div>

            </div>

            {/* Project Status */}

            <div className="report-section">

                <h2>Project Status Summary</h2>

                {projectStatus.map((item) => (
                    <div className="report-status" key={item.name}>

                        <div className="report-status-info">
                            <span>{item.name}</span>
                            <span>
                                {item.count} Projects ({item.percentage}%)
                            </span>
                        </div>

                        <div className="report-progress">
                            <div
                                className="report-progress-fill"
                                style={{ width: `${item.percentage}%` }}
                            ></div>
                        </div>

                    </div>
                ))}

            </div>

            {/* Task Status */}

            <div className="report-section">

                <h2>Task Status Summary</h2>

                {taskStatus.map((item) => (
                    <div className="report-status" key={item.name}>

                        <div className="report-status-info">
                            <span>{item.name}</span>
                            <span>
                                {item.count} Tasks ({item.percentage}%)
                            </span>
                        </div>

                        <div className="report-progress">
                            <div
                                className="report-progress-fill"
                                style={{ width: `${item.percentage}%` }}
                            ></div>
                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Reports;
