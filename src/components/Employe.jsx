import React from 'react';
import { useEffect, useState } from 'react';
import '../styles.css';
import { EmployeeForm } from './EmployeeForm';

import { useNavigate } from 'react-router-dom';

export const Employe = () => {
    const [employee, setEmployee] = useState([]);

    const getEmployeData = async () => {
        const result = await fetch("");
        const data = await result.json();
        setEmployee(data);
        console.log(data);
    };

    useEffect(() => {
        getEmployeData();
    }, []);

    return (
        <>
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
            <h1><EmployeeForm /></h1>

            <div className="employee-list">
                <h2>Employee List</h2>
                <ul>
                    {employee.map((employee) => (
                        <li key={employee.employee_id}>
                            {employee.name} - {employee.department} (Role: {employee.role})
                        </li>
                    ))}
                </ul>
            </div>

        </>
    );
}