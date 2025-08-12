import React from 'react'
import { useState } from 'react';

export const EmployeeForm = () => {
    const [name, setName] = useState('');
    const [department, setDepartment] = useState('');
    const [role, setRole] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        // You can add form submission logic here
        // For now, just log the employee data
        console.log('Employee Added:', { name, department, role });
    };

    return (
        <form className="employee-form" onSubmit={handleSubmit}>
            <h3>Add, Edit and Delete Employee</h3>
            <div className="input-group mb-3">
                <span className="input-group-text" id="basic-addon1">NAME</span>
                <input type="text" className="form-control" placeholder="" aria-label="Name" aria-describedby="basic-addon1" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="input-group mb-3">
                <span className="input-group-text" id="basic-addon2">DEPARTMENT</span>
                <input type="text" className="form-control" placeholder="" aria-label="Department" aria-describedby="basic-addon2" value={department} onChange={(e) => setDepartment(e.target.value)} />
            </div>
            <div className="input-group mb-3">
                <span className="input-group-text" id="basic-addon3">ROLE</span>
                <input type="text" className="form-control" placeholder="" aria-label="Role" aria-describedby="basic-addon3" value={role} onChange={(e) => setRole(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-primary">Submit</button>
        </form >
    )
}