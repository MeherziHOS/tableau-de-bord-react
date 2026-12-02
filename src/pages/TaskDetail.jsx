import { Link, useParams, useNavigate } from 'react-router';
import useTasks from '../hooks/useTasks.js';

function TaskDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { state, dispatch } = useTasks();

    const tache = state.tasks.find((t) => t.id === Number(id));

    // Tâche introuvable
    if (!tache) {
        return (
            <section>
                <title>Tâche introuvable – Mon tableau de bord</title>

                <h1>Tâche introuvable</h1>

                <p>Aucune tâche avec l'identifiant {id}.</p>

                <Link to="/tasks">Retour aux tâches</Link>
            </section>
        );
    }

    // Supprimer puis revenir à la liste
    function handleSupprimer() {
        dispatch({
            type: 'SUPPRIMER',
            payload: tache.id,
        });

        navigate('/tasks');
    }

    return (
        <section>
            <title>{`${tache.titre} – Mon tableau de bord`}</title>

            <button type="button" className="btn" onClick={() => navigate(-1)}>
                ← Retour
            </button>

            <h1>{tache.titre}</h1>

            <div className="card">
                <span className={tache.done ? 'badge badge-done' : 'badge badge-todo'}>
                    {tache.done ? 'Terminée' : 'À faire'}
                </span>

                <p>{tache.description}</p>

                <button
                    type="button"
                    className="btn"
                    onClick={() =>
                        dispatch({
                            type: 'COMPLETER',
                            payload: tache.id,
                        })
                    }
                >
                    {tache.done ? 'Marquer comme à faire' : 'Marquer comme terminée'}
                </button>

                <button type="button" className="btn" onClick={handleSupprimer}>
                    Supprimer la tâche
                </button>
            </div>
        </section>
    );
}

export default TaskDetail;
