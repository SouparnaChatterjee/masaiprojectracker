
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TaskCard from '../components/TaskCard';
import { getProjectTasks } from '../services/projectService';

const ProjectDetails = () => {
    const { id } = useParams();
    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        getProjectTasks(id).then(data => setTasks(data));
    }, [id]);

    return (
        <div>
            <h1>Project Details</h1>
            {tasks.map(task => (
                <TaskCard key={task.id} task={task} />
            ))}
        </div>
    );
}

export default ProjectDetails;

