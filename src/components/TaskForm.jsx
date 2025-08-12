import { useState, useEffect } from 'react';
import { addTask, updateTask, deleteTask } from '../data';

export default function TaskForm({ task, employees, onClose, onSubmit }) {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        assignedTo: '',
        dueDate: '',
        status: 'Not Started'
    });

    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || '',
                description: task.description || '',
                assignedTo: task.assignedTo !== undefined ? String(task.assignedTo) : '',
                dueDate: task.dueDate || '',
                status: task.status || 'Not Started'
            });
        } else {
            setFormData({
                title: '',
                description: '',
                assignedTo: '',
                dueDate: '',
                status: 'Not Started'
            });
        }
    }, [task]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const taskData = {
            ...formData,
            assignedTo: parseInt(formData.assignedTo)
        };
        if (task) {
            updateTask({
                id: task.id,
                ...taskData
            });
        } else {
            addTask(taskData);
        }
        onSubmit();
    };

    const handleDelete = () => {
        if (task && window.confirm('Are you sure you want to delete this task?')) {
            deleteTask(task.id);
            onSubmit();
        }
    };

    return (
        <div className="modal">
            <div className="modal-content">
                <button
                    type="button"
                    className="close"
                    onClick={onClose}
                    aria-label="Close"
                    style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}
                >
                    &times;
                </button>
                <h2>{task ? 'Edit Task' : 'Add Task'}</h2>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title:</label>
                        <input
                            type="text"
                            id="title"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="description">Description:</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="assignedTo">Assigned To:</label>
                        <select
                            id="assignedTo"
                            name="assignedTo"
                            value={formData.assignedTo}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Employee</option>
                            {employees.map(employee => (
                                <option key={employee.id} value={employee.id}>
                                    {employee.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="dueDate">Due Date:</label>
                        <input
                            type="date"
                            id="dueDate"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="status">Status:</label>
                        <select
                            id="status"
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            required
                        >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        <button type="submit">Save</button>
                        {task && (
                            <button type="button" style={{ background: '#e74c3c', color: 'white' }} onClick={handleDelete}>
                                Delete
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}