
// import { createRoot } from 'react-dom/client'
// import App from './App.jsx'

// const instance = createRoot(document.getElementById('root'))
// instance.render(<App />)
// This file is the entry point for the React application, rendering the App component into the root element.
// It also imports Bootstrap CSS for styling.
// The createRoot method from 'react-dom/client' is used to create a root for the React application, allowing for concurrent features in React 18 and later.
// The App component is imported from './App.jsx' and rendered into the root element with the

import { createRoot } from 'react-dom/client';
import App from './App.jsx';

const instance = createRoot(document.getElementById('root'));
instance.render(<App />);