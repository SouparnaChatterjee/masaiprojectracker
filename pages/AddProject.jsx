
import React, { useState } from 'react';
import { addProject } from '../services/projectService';
import { useNavigate } from 'react-router-dom';

const AddProject = () => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        await addProject({ title, description });
        navigate('/');
    }

    return (
        <div>
            <h1>Add Project</h1>
            <form onSubmit={handleSubmit}>
                <input placeholder='Title' value={title} onChange={e => setTitle(e.target.value)} />
                <textarea placeholder='Description' value={description} onChange={e => setDescription(e.target.value)}></textarea>
                <button type='submit'>Add Project</button>
            </form>
        </div>
    );
}

export default AddProject;

