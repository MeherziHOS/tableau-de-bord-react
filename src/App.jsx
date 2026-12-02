import { lazy } from 'react';
import { Routes, Route } from 'react-router';

import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';

const Tasks = lazy(() => import('./pages/Tasks.jsx'));
const TaskDetail = lazy(() => import('./pages/TaskDetail.jsx'));
const Notes = lazy(() => import('./pages/Notes.jsx'));
const Settings = lazy(() => import('./pages/Settings.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function App() {
    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<Dashboard />} />

                <Route path="tasks" element={<Tasks />} />

                <Route path="tasks/:id" element={<TaskDetail />} />

                <Route path="notes" element={<Notes />} />

                <Route path="settings" element={<Settings />} />

                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}

export default App;
