
import React, { createContext, useContext, useState } from "react";

const ProjectContext = createContext();

export function ProjectProvider({ children }) {
    const [projects, setProjects] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [issues, setIssues] = useState([]);
    const [members, setMembers] = useState([]);

    return (
        <ProjectContext.Provider
            value={{
                projects,
                setProjects,
                tasks,
                setTasks,
                issues,
                setIssues,
                members,
                setMembers
            }}
        >
            {children}
        </ProjectContext.Provider>
    );
}

export function useProjects() {
    return useContext(ProjectContext);
}

export function useTasks() {
    return useContext(ProjectContext);
}

export function useIssues() {
    return useContext(ProjectContext);
}

export function useMembers() {
    return useContext(ProjectContext);
}
