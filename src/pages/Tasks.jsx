import { Link } from 'react-router';
import taches from '../data/taches';

function Tasks() {
    return (
        <section>
            <title>Tâches – Mon tableau de bord</title>
            <h1>Mes tâches</h1>

            <ul className="task-list">
                {taches.map((tache) => (
                    <li className="task-item" key={tache.id}>
                        <Link to={`/tasks/${tache.id}`}>{tache.titre}</Link>

                        <span className={tache.done ? 'badge badge-done' : 'badge badge-todo'}>
                            {tache.done ? 'Terminée' : 'À faire'}
                        </span>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default Tasks;
