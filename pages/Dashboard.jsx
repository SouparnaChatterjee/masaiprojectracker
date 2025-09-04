
import React, { useEffect, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { getProjects } from '../services/projectService';

const Dashboard = () => {
    const [projects, setProjects] = useState([]);

    useEffect(() => {
        getProjects().then(data => setProjects(data));
    }, []);

    return (
        <div>
            <h1>Projects Dashboard</h1>
            {projects.map(project => (
                <ProjectCard key={project.id} project={project} />
            ))}
        </div>
    );
}

export default Dashboard;

