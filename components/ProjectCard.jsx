
import React from 'react';
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
    return (
        <div style={{border:'1px solid gray', margin:'10px', padding:'10px'}}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <Link to={'/project/' + project.id}>View Tasks</Link>
        </div>
    );
}

export default ProjectCard;

