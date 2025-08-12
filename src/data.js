let employees = [
    { id: 1, name: "John Doe", email: "john@example.com", position: "Developer", department: "IT" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", position: "Manager", department: "HR" }
];

let tasks = [
    { id: 1, title: "Fix login page", description: "The login page has styling issues", assignedTo: 1, dueDate: "2023-12-15", status: "In Progress" },
    { id: 2, title: "Hire new developer", description: "Interview candidates for the open position", assignedTo: 2, dueDate: "2023-12-20", status: "Not Started" }
];
// Employee functions
export function getEmployees() {
    return employees;
}

export function addEmployee(employee) {
    const newEmployee = { ...employee, id: generateNewId(employees) };
    employees.push(newEmployee);
    return newEmployee;
}

export function updateEmployee(updatedEmployee) {
    const index = employees.findIndex(emp => emp.id === updatedEmployee.id);
    if (index !== -1) {
        employees[index] = updatedEmployee;
        return true;
    }
    return false;
}

export function deleteEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
    // Also remove any tasks assigned to this employee
    tasks = tasks.filter(task => task.assignedTo !== id);
}

// Task functions
export function getTasks() {
    return tasks;
}

export function addTask(task) {
    const newTask = { ...task, id: generateNewId(tasks) };
    tasks.push(newTask);
    return newTask;
}

export function updateTask(updatedTask) {
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
        tasks[index] = updatedTask;
        return true;
    }
    return false;
}

export function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
}

function generateNewId(items) {
    return items.length > 0 ? Math.max(...items.map(item => item.id)) + 1 : 1;
}