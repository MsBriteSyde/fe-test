
import React from 'react';
import { useEffect, useState } from 'react';
import '../styles.css';

export const Tasks = () => {
    const [tasks, setTasks] = useState([]);

    const getTasksData = async () => {
        const result = await fetch("");
        const data = await result.json();
        setTasks(data);
        console.log(data);
    };

    useEffect(() => {
        getTasksData();
    }, []);

    return (
        <div>
            <table className="table table-striped backgroundone" style={{ width: '100%' }}>
                <thead>
                    <tr>
                        <th className="bg-light">TASK_ID</th>
                        <th className="bg-light border-2">DESCRIPTION</th>
                        <th className="bg-light">STATUS</th>
                        <th className="bg-light border-2">EMPLOYEE_ID</th>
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
            <form className="task-form CONTAINER">
                <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon1">DESCRIPTION</span>
                    <input type="text" className="form-control" placeholder="" aria-label="Description" aria-describedby="basic-addon1" />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon2">STATUS</span>
                    <input type="text" className="form-control" placeholder="" aria-label="Status" aria-describedby="basic-addon2" />
                </div>
                <div className="input-group mb-3">
                    <span className="input-group-text" id="basic-addon3">EMPLOYEE ID</span>
                    <input type="text" className="form-control" placeholder="" aria-label="Employee ID" aria-describedby="basic-addon3" />
                </div>

                <button type="submit" className="btn btn-primary">Submit</button>
            </form>

            <div className="task-list">
                <h2>Task List</h2>
                <ul>
                    {tasks.map((task) => (
                        <li key={task.task_id}>
                            {task.description} - {task.status} (Employee ID: {task.employee_id})
                        </li>
                    ))}
                </ul>
            </div>

        </div>
    );
};

export default Tasks;
