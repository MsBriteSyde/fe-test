import { useState } from 'react';

export const TaskForm = () => {
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('');
    const [employee_id, setEmployeeId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // You can add form submission logic here
        // For now, just log the task data
        console.log('Task Added:', { description, status, employee_id });
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="input-group mb-3">
                <span className="input-group-text" id="basic-addon1">DESCRIPTION</span>
                <input type="text" className="form-control" placeholder="" aria-label="Description" aria-describedby="basic-addon1" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="input-group mb-3">
                <span className="input-group-text" id="basic-addon2">STATUS</span>
                <input type="text" className="form-control" placeholder="" aria-label="Status" aria-describedby="basic-addon2" value={status} onChange={(e) => setStatus(e.target.value)} />
            </div>
            <div className="input-group mb-3">
                <span className="input-group-text" id="basic-addon3">EMPLOYEE ID</span>
                <input type="text" className="form-control" placeholder="" aria-label="Employee ID" aria-describedby="basic-addon3" value={employee_id} onChange={(e) => setEmployeeId(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary">Submit</button>
        </form >
    )
}