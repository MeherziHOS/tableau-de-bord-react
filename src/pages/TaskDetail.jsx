import { Link, useParams, useNavigate } from 'react-router';
import taches from '../data/taches';

function TaskDetail() {
    const { id } = useParams();
    const navigate = useNavigate();

    const tache = taches.find((t) => t.id === Number(id));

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

    return (
        <section>
            <title>{`${tache.titre} – Mon tableau de bord`}</title>

            <button type="button" onClick={() => navigate(-1)}>
                ← Retour
            </button>

            <h1>{tache.titre}</h1>

            <div className="card">
                <span className={tache.done ? 'badge badge-done' : 'badge badge-todo'}>
                    {tache.done ? 'Terminée' : 'À faire'}
                </span>

                <p>{tache.description}</p>
            </div>
        </section>
    );
}

export default TaskDetail;
