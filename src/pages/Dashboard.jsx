
import { Link, useNavigate } from "react-router-dom";
import "../App.css";
import {
  useProjects,
  useTasks,
  useIssues,
  useMembers
} from "../context/ProjectContext";

function Dashboard() {

  const navigate = useNavigate();

  // Get logged-in user details
  const user = JSON.parse(localStorage.getItem("user") || "null");

  // Get shared data from Context
  const { projects } = useProjects();
  const { tasks } = useTasks();
  const { issues } = useIssues();
  const { members } = useMembers();

  // Logout functionality
  function handleLogout() {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    alert("Logged out successfully!");

    navigate("/login", { replace: true });
  }

  // Calculate dynamic statistics
  const totalProjects = projects.length;

  const activeTasks = tasks.filter(
    (task) => task.status !== "COMPLETED"
  ).length;

  const openIssues = issues.filter(
    (issue) =>
      issue.status === "OPEN" ||
      issue.status === "IN_PROGRESS"
  ).length;

  const totalTeamMembers = members.length;

  const stats = [
    { title: "Total Projects", count: totalProjects, icon: "📁" },
    { title: "Active Tasks", count: activeTasks, icon: "📋" },
    { title: "Open Issues", count: openIssues, icon: "🐞" },
    { title: "Team Members", count: totalTeamMembers, icon: "👥" },
  ];

  // Display latest three projects
  const recentProjects = [...projects]
    .reverse()
    .slice(0, 3)
    .map((project) => {

      const status = project.status || "PLANNING";

      const projectTasks = tasks.filter(
        (task) => task.projectName === project.projectName
      );

      const completedProjectTasks = projectTasks.filter(
        (task) => task.status === "COMPLETED"
      ).length;

      const progress = projectTasks.length === 0
        ? 0
        : Math.round(
          (completedProjectTasks / projectTasks.length) * 100
        );

      return {
        name: project.projectName,
        status: status.replace("_", " "),
        progress: `${progress}%`
      };
    });

  return (
    <div className="dashboard-layout">

      {/* Sidebar */}
      <aside className="dashboard-sidebar">

        <h2 className="spot-logo">SPOT</h2>

        <p className="sidebar-subtitle">
          Project Management
        </p>

        <nav className="sidebar-menu">

          <Link to="/dashboard" className="active">
            🏠 Dashboard
          </Link>

          <Link to="/projects">📁 Projects</Link>
          <Link to="/tasks">📋 Tasks</Link>
          <Link to="/issues">🐞 Issues</Link>
          <Link to="/teammembers">👥 Team Members</Link>
          <Link to="/reports">📊 Reports</Link>

        </nav>

        <div className="sidebar-bottom">

          <button
            type="button"
            onClick={handleLogout}
            className="login-button"
          >
            Logout
          </button>

        </div>

      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        <header className="dashboard-header">

          <div>
            <h1>Dashboard</h1>

            <p>
              Welcome back, {user?.name || "User"}!
              Here's your project overview.
            </p>
          </div>

          <div className="profile-section">

            <span>👤</span>

            <span>
              {user?.role || "TEAM_MEMBER"}
            </span>

          </div>

        </header>

        {/* Statistics Cards */}
        <section className="stats-container">

          {stats.map((item, index) => (

            <div className="stat-card" key={index}>

              <div className="stat-icon">{item.icon}</div>

              <h3>{item.title}</h3>

              <h2>{item.count}</h2>

            </div>

          ))}

        </section>

        {/* Recent Projects */}
        <section className="projects-section">

          <div className="section-header">

            <h2>Recent Projects</h2>

            <Link to="/projects">View All</Link>

          </div>

          <table className="projects-table">

            <thead>
              <tr>
                <th>Project Name</th>
                <th>Status</th>
                <th>Progress</th>
              </tr>
            </thead>

            <tbody>

              {recentProjects.length === 0 ? (

                <tr>
                  <td colSpan="3">
                    No projects available yet.
                  </td>
                </tr>

              ) : (

                recentProjects.map((project, index) => (

                  <tr key={index}>

                    <td>{project.name}</td>

                    <td>
                      <span
                        className={`status ${project.status.toLowerCase().replace(" ", "-")}`}
                      >
                        {project.status}
                      </span>
                    </td>

                    <td>{project.progress}</td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;
