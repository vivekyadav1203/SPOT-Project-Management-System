
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Issues from "./pages/Issues";
import TeamMembers from "./pages/TeamMembers";
import Reports from "./pages/Reports";

import ProtectedRoute from "./components/ProtectedRoute";

import { ProjectProvider } from "./context/ProjectContext";

function App() {

    return (

        <ProjectProvider>

            <BrowserRouter>

                <Routes>

                    {/* Public Routes */}

                    <Route path="/" element={<Login />} />

                    <Route path="/login" element={<Login />} />

                    <Route path="/register" element={<Register />} />


                    {/* Protected Routes */}

                    <Route element={<ProtectedRoute />}>

                        <Route path="/dashboard" element={<Dashboard />} />

                        <Route path="/projects" element={<Projects />} />

                        <Route path="/tasks" element={<Tasks />} />

                        <Route path="/issues" element={<Issues />} />

                        <Route path="/teammembers" element={<TeamMembers />} />

                        <Route path="/reports" element={<Reports />} />

                    </Route>

                </Routes>

            </BrowserRouter>

        </ProjectProvider>

    );
}

export default App;
