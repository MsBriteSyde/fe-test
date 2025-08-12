
import React from 'react';
import { useEffect, useState } from 'react';
import '../styles.css';

export const Tasks = () => {
    const [tasks, setTasks] = useState([]);

    const getTasksData = async () => {
        const result = await fetch("https://jbethhof.codex-p4-2025.click/api/tasks");
        const data = await result.json();
        setTasks(data);
        console.log(data);
    };

    useEffect(() => {
        getTasksData();
    }, []);

    return (
        <>
            <h1>For adding and managing tasks for an employee database</h1>
            <table className="table table-striped backgroundone" style={{ width: '100%' }}>
                <thead>
                    <tr>
                        <th>Task_ID</th>
                        <th>Description</th>
                        <th>Status</th>
                        <th>Employee_ID</th>
                    </tr>
                </thead>
                <tbody>
                    {tasks.map((item) => (
                        <tr key={item.task_id}>
                            <td>{item.task_id}</td>
                            <td>{item.description}</td>
                            <td>{item.status}</td>
                            <td>{item.employee_id}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <h2>Add New Task</h2>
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
export default Tasks;