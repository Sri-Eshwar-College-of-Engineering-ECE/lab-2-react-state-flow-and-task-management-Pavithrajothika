import React from 'react';
import { useSelector } from 'react-redux';
import TaskItem from './TaskItem';

function TaskList() {
    const tasks = useSelector(state => state.tasks.tasks);

    // 👇 ADD THIS HERE
    if (tasks.length === 0) {
        return <p>No tasks available</p>;
    }

    return (
        <div>
            {tasks.map(task => (
                <TaskItem key={task.id} task={task} />
            ))}
        </div>
    );
}

export default TaskList;