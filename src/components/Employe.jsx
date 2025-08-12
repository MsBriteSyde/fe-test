import React from 'react';
import { useEffect, useState } from 'react';
import '../styles.css';
import { EmployeeForm } from './EmployeeForm';
import { addEmployee, updateEmployee, deleteEmployee } from '../data';

export const Employe = () => {
    const [employee, setEmployee] = useState([]);

    const getEmployeData = async () => {
        const result = await fetch("https://jbethhof.codex-p4-2025.click/api/employee");
        const data = await result.json();
        setEmployee(data);
        console.log(data);
    };

    useEffect(() => {
        getEmployeData();
    }, []);

    return (
        <>
            <h1>For adding and managing employees in a database</h1>
            <table className="table table-striped backgroundone" style={{ width: '100%' }}>
                <thead>
                    <tr>
                        <th>Employee_ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Role</th>
                    </tr>
                </thead>
                <tbody>
                    {employee.map((item) => (
                        <tr key={item.employee_id}>
                            <td>{item.employee_id}</td>
                            <td>{item.name}</td>
                            <td>{item.department}</td>
                            <td>{item.role}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <h2>Add New Employee</h2>
            <div className="dropdown">
                <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Dropdown button
                </button>
                <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="#tasks">Action</a></li>
                    <li><a className="dropdown-item" href="#tasks">Another action</a></li>
                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                </ul>
            </div>
 
        </>
    );
}