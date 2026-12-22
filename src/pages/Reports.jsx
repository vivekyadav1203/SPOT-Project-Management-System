
import React from "react";

function Reports() {

    // Sample report data
    const reportData = {
        totalProjects: 8,
        totalTasks: 24,
        completedTasks: 10,
        pendingTasks: 14,
        openIssues: 6
    };

    const projectStatus = [
        { name: "Planning", count: 2, percentage: 25 },
        { name: "In Progress", count: 4, percentage: 50 },
        { name: "Completed", count: 2, percentage: 25 }
    ];

    const taskStatus = [
        { name: "To Do", count: 6, percentage: 25 },
        { name: "In Progress", count: 8, percentage: 33 },
        { name: "Completed", count: 10, percentage: 42 }
    ];

    return (
        <div className="report-page">

            <h1>Reports & Analytics</h1>
            <p>Track your project progress and team performance.</p>

            {/* Summary Cards */}

            <div className="report-cards">

                <div className="report-card">
                    <h3>Total Projects</h3>
                    <h2>{reportData.totalProjects}</h2>
                </div>

                <div className="report-card">
                    <h3>Total Tasks</h3>
                    <h2>{reportData.totalTasks}</h2>
                </div>

                <div className="report-card">
                    <h3>Completed Tasks</h3>
                    <h2>{reportData.completedTasks}</h2>
                </div>

                <div className="report-card">
                    <h3>Pending Tasks</h3>
                    <h2>{reportData.pendingTasks}</h2>
                </div>

                <div className="report-card">
                    <h3>Open Issues</h3>
                    <h2>{reportData.openIssues}</h2>
                </div>

            </div>

            {/* Project Status */}

            <div className="report-section">

                <h2>Project Status Summary</h2>

                {projectStatus.map((item) => (
                    <div className="report-status" key={item.name}>

                        <div className="report-status-info">
                            <span>{item.name}</span>
                            <span>{item.count} Projects ({item.percentage}%)</span>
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
                            <span>{item.count} Tasks ({item.percentage}%)</span>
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
