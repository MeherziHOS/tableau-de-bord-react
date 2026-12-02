import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router';
import ThemeProvider from './context/ThemeProvider.jsx';
import TasksProvider from './context/TasksProvider.jsx';
import App from './App.jsx';
import './index.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ThemeProvider>
            <TasksProvider>
                <HashRouter>
                    <App />
                </HashRouter>
            </TasksProvider>
        </ThemeProvider>
    </StrictMode>,
);
