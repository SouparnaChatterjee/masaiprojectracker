
import React from 'react';

const TaskCard = ({ task }) => {
    return (
        <div style={{border:'1px solid lightgray', margin:'5px', padding:'5px'}}>
            <h4>{task.title}</h4>
            <p>Priority: {task.priority}</p>
            <p>Completed: {task.completed ? 'Yes' : 'No'}</p>
        </div>
    );
}

export default TaskCard;

