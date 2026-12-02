import { useState } from 'react';
import useTasks from '../hooks/useTasks.js';

function TaskForm() {
    const [titre, setTitre] = useState('');
    const { dispatch } = useTasks();

    function handleSubmit(event) {
        event.preventDefault();

        if (titre.trim() === '') return;

        dispatch({
            type: 'AJOUTER',
            payload: { titre: titre.trim() },
        });

        setTitre('');
    }

    return (
        <form className="card" onSubmit={handleSubmit}>
            <div className="form-field">
                <label htmlFor="titre">Nouvelle tâche</label>

                <input
                    id="titre"
                    type="text"
                    value={titre}
                    onChange={(event) => setTitre(event.target.value)}
                    required
                />
            </div>

            <button type="submit" className="btn">
                Ajouter
            </button>
        </form>
    );
}

export default TaskForm;
