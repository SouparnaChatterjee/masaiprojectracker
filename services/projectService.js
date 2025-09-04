
import { ref, push, get, child, update, remove } from 'firebase/database';
import { database } from './firebase';

export const getProjects = async () => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'projects'));
    return snapshot.exists() ? Object.entries(snapshot.val()).map(([id, val]) => ({ id, ...val })) : [];
}

export const addProject = async (project) => {
    await push(ref(database, 'projects'), { ...project, createdAt: Date.now() });
}

export const getProjectById = async (id) => {
    const dbRef = ref(database);
    const snapshot = await get(child(dbRef, 'projects/' + id));
    return snapshot.exists() ? snapshot.val() : null;
}

export const updateProject = async (id, project) => {
    await update(ref(database, 'projects/' + id), project);
}

export const deleteProject = async (id) => {
    await remove(ref(database, 'projects/' + id));
}

export const getProjectTasks = async (projectId) => {
    const project = await getProjectById(projectId);
    return project && project.tasks ? Object.entries(project.tasks).map(([id, val]) => ({ id, ...val })) : [];
}

