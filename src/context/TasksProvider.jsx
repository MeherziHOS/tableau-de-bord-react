import { useReducer } from 'react';
import { TasksContext } from './TasksContext.js';
import { initialState, tasksReducer } from './tasksReducer.js';

function TasksProvider({ children }) {
    const [state, dispatch] = useReducer(tasksReducer, initialState);

    return <TasksContext value={{ state, dispatch }}>{children}</TasksContext>;
}

export default TasksProvider;
