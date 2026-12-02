function NoteList({ notes, onSupprimer }) {
    if (notes.length === 0) {
        return <p>Aucune note enregistrée.</p>;
    }

    return (
        <ul className="task-list">
            {notes.map((note) => (
                <li className="card" key={note.id}>
                    <p>{note.texte}</p>

                    <p>{note.date}</p>

                    <button type="button" className="btn" onClick={() => onSupprimer(note.id)}>
                        Supprimer
                    </button>
                </li>
            ))}
        </ul>
    );
}

export default NoteList;
