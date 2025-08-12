
// 'use strict';
// import { useState } from "react";


// import { Form, Button } from 'react-bootstrap';

// const App = () => {
//   const [task, setTask] = useState("");
//   const [tasks, setTasks] = useState([]);

//   const handleAddTask = () => {
//     if (task.trim()) {
//       setTasks([...tasks, task]);
//       setTask("");
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h1>Task Manager</h1>
//       <Form>
//         <Form.Group className="mb-3">
//           <Form.Label>New Task</Form.Label>
//           <Form.Control
//             type="text"
//             value={task}
//             onChange={(e) => setTask(e.target.value)}
//             placeholder="Enter a new task"
//           />
//         </Form.Group>
//         <Button variant="primary" onClick={handleAddTask}>
//           Add Task
//         </Button>
//       </Form>
//       <ul className="mt-4">
//         {tasks.map((t, index) => (
//           <li key={index}>{t}</li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default App;

import { useState } from 'react';
// import Employees from './components/Employees';
import Tasks from './components/Tasks';
import './styles.css';
import { Employe } from './components/Employe';

function App() {

    return (
        <div className="app">



            <main className="container">
                <table>
                    <td><Tasks /></td>
                    <td><Employe /></td>

                </table>
                <table></table>

            </main>
        </div>
    );
}

export default App;