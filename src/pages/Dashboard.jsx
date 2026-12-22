
import { Link } from "react-router-dom";
import "../App.css";

function Dashboard() {
  const stats = [
    { title: "Total Projects", count: 8, icon: "📁" },
    { title: "Active Tasks", count: 24, icon: "📋" },
    { title: "Open Issues", count: 6, icon: "🐞" },
    { title: "Team Members", count: 12, icon: "👥" },
  ];

  const projects = [
    {
      name: "SPOT Management System",
      status: "In Progress",
      progress: "70%",
    },
    {
      name: "Employee Management",
      status: "Completed",
      progress: "100%",
    },
    {
      name: "Online Shopping Application",
      status: "Planning",
      progress: "20%",
    },
  ];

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
          <Link to="/team-members">👥 Team Members</Link>
          <Link to="/reports">📊 Reports</Link>
        </nav>

        <div className="sidebar-bottom">
          <Link to="/">Logout</Link>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="dashboard-main">

        <header className="dashboard-header">
          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Here's your project overview.</p>
          </div>

          <div className="profile-section">
            <span>👤</span>
            <span>Developer</span>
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
              {projects.map((project, index) => (
                <tr key={index}>
                  <td>{project.name}</td>
                  <td>
                    <span className={`status ${project.status.toLowerCase().replace(" ", "-")}`}>
                      {project.status}
                    </span>
                  </td>
                  <td>{project.progress}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

      </main>
    </div>
  );
}

export default Dashboard;
