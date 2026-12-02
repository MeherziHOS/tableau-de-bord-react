import { useState } from 'react';
import useLocalStorage from '../hooks/useLocalStorage.js';
import NoteList from '../components/NoteList.jsx';

function Notes() {
    const [texte, setTexte] = useState('');

    const [notes, setNotes] = useLocalStorage('dashboard-notes', []);

    function handleSubmit(event) {
        event.preventDefault();

        if (texte.trim() === '') return;

        const nouvelleNote = {
            id: Date.now(),
            texte: texte.trim(),
            date: new Date().toLocaleDateString('fr-FR'),
        };

        setNotes((anciennes) => [...anciennes, nouvelleNote]);

        setTexte('');
    }

    function handleSupprimer(id) {
        setNotes((anciennes) => anciennes.filter((note) => note.id !== id));
    }

    return (
        <section>
            <title>Notes – Mon tableau de bord</title>

            <h1>Mes notes</h1>

            <form className="card" onSubmit={handleSubmit}>
                <div className="form-field">
                    <label htmlFor="note">Nouvelle note</label>

                    <textarea
                        id="note"
                        value={texte}
                        onChange={(event) => setTexte(event.target.value)}
                        required
                    />
                </div>

                <button type="submit" className="btn">
                    Ajouter
                </button>
            </form>

            <NoteList notes={notes} onSupprimer={handleSupprimer} />
        </section>
    );
}

export default Notes;
