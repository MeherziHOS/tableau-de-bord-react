import { Link } from 'react-router';
import useTasks from '../hooks/useTasks.js';

function TaskList() {
    const { state, dispatch } = useTasks();

    // Calculer les nombres de tâches
    const total = state.tasks.length;
    const aFaire = state.tasks.filter((t) => !t.done).length;
    const terminees = state.tasks.filter((t) => t.done).length;

    // Filtrer les tâches à afficher
    const tachesFiltrees = state.tasks.filter((t) => {
        if (state.filter === 'active') return !t.done;
        if (state.filter === 'done') return t.done;
        return true;
    });

    return (
        <section>
            {/* Boutons de filtre */}
            <div>
                <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={state.filter === 'all'}
                    onClick={() => dispatch({ type: 'FILTRER', payload: 'all' })}
                >
                    Toutes ({total})
                </button>

                <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={state.filter === 'active'}
                    onClick={() => dispatch({ type: 'FILTRER', payload: 'active' })}
                >
                    À faire ({aFaire})
                </button>

                <button
                    type="button"
                    className="filter-btn"
                    aria-pressed={state.filter === 'done'}
                    onClick={() => dispatch({ type: 'FILTRER', payload: 'done' })}
                >
                    Terminées ({terminees})
                </button>
            </div>

            {/* Message si aucune tâche */}
            {tachesFiltrees.length === 0 && <p>Aucune tâche à afficher.</p>}

            {/* Liste des tâches */}
            <ul className="task-list">
                {tachesFiltrees.map((tache) => (
                    <li className="task-item" key={tache.id}>
                        <input
                            type="checkbox"
                            checked={tache.done}
                            aria-label={`Modifier le statut de ${tache.titre}`}
                            onChange={() =>
                                dispatch({
                                    type: 'COMPLETER',
                                    payload: tache.id,
                                })
                            }
                        />

                        <Link to={`/tasks/${tache.id}`}>{tache.titre}</Link>

                        <span className={tache.done ? 'badge badge-done' : 'badge badge-todo'}>
                            {tache.done ? 'Terminée' : 'À faire'}
                        </span>

                        <button
                            type="button"
                            className="btn"
                            onClick={() =>
                                dispatch({
                                    type: 'SUPPRIMER',
                                    payload: tache.id,
                                })
                            }
                        >
                            Supprimer
                        </button>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default TaskList;
