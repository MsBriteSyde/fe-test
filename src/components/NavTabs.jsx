import React from 'react';

export default function NavTabs({ activeTab, setActiveTab }) {
    return (
        <nav>
            <button
                className={activeTab === 'employees' ? 'active' : ''}
                onClick={() => setActiveTab('employees')}
            >
                Employees
            </button>
            <button
                className={activeTab === 'tasks' ? 'active' : ''}
                onClick={() => setActiveTab('tasks')}
            >
                Tasks
            </button>
        </nav>
    );
}