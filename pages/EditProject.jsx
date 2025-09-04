
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProjectById, updateProject } from '../services/projectService';

const EditProject = () => {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        getProjectById(id).then(p => {
            setTitle(p.title);
            setDescription(p.description);
        });
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateProject(id, { title, description });
        navigate('/');
    }

    return (
        <div>
            <h1>Edit Project</h1>
            <form onSubmit={handleSubmit}>
                <input placeholder='Title' value={title} onChange={e => setTitle(e.target.value)} />
                <textarea placeholder='Description' value={description} onChange={e => setDescription(e.target.value)}></textarea>
                <button type='submit'>Update Project</button>
            </form>
        </div>
    );
}

export default EditProject;

