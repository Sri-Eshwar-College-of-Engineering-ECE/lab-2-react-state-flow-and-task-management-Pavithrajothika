import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/taskSlice';

function TaskForm() {
    const [text, setText] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!text) return;

        dispatch(addTask({
            id: Date.now(),
            text,
            completed: false
        }));

        setText('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input 
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Enter task"
            />
            <button>Add</button>
        </form>
    );
}

export default TaskForm;