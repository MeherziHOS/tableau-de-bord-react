import { useContext } from 'react';
import { TasksContext } from '../context/TasksContext.js';

function useTasks() {
    const contexte = useContext(TasksContext);

    if (contexte === undefined) {
        throw new Error('useTasks doit être utilisé dans TasksProvider');
    }

    return contexte;
}

export default useTasks;
