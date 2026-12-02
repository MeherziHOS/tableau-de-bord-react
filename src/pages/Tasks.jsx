import TaskForm from '../components/TaskForm.jsx';
import TaskList from '../components/TaskList.jsx';

function Tasks() {
    return (
        <section>
            <title>Tâches – Mon tableau de bord</title>

            <h1>Mes tâches</h1>

            <TaskForm />
            <TaskList />
        </section>
    );
}

export default Tasks;
