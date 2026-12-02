import { useState, useRef, useEffect } from 'react';
import useTasks from '../hooks/useTasks.js';

// Fonction de validation en dehors du composant
function validerChamp(nom, valeur) {
    switch (nom) {
        case 'titre':
            if (valeur.trim() === '') return 'Le titre est obligatoire';

            if (valeur.trim().length < 3) return 'Le titre doit contenir au moins 3 caractères';

            if (valeur.trim().length > 60) return 'Le titre doit contenir au maximum 60 caractères';

            return '';

        case 'description':
            if (valeur.length > 200) return 'La description ne doit pas dépasser 200 caractères';

            return '';

        default:
            return '';
    }
}

function TaskForm() {
    const { dispatch } = useTasks();

    // Valeurs des champs
    const [valeurs, setValeurs] = useState({
        titre: '',
        description: '',
    });

    // Messages d'erreur
    const [erreurs, setErreurs] = useState({
        titre: '',
        description: '',
    });

    // Champs déjà quittés
    const [touches, setTouches] = useState({
        titre: false,
        description: false,
    });

    const [envoiEnCours, setEnvoiEnCours] = useState(false);
    const [message, setMessage] = useState('');

    // Référence vers le champ titre
    const titreRef = useRef(null);

    // Remettre le focus après un ajout réussi
    useEffect(() => {
        if (message && !envoiEnCours) {
            titreRef.current?.focus();
        }
    }, [message, envoiEnCours]);

    // Modification d'un champ
    function handleChange(event) {
        const { name, value } = event.target;

        setValeurs((avant) => ({
            ...avant,
            [name]: value,
        }));

        // Effacer le message de réussite
        setMessage('');

        // Valider uniquement si le champ a déjà été quitté
        if (touches[name]) {
            setErreurs((avant) => ({
                ...avant,
                [name]: validerChamp(name, value),
            }));
        }
    }

    // Lorsque l'utilisateur quitte un champ
    function handleBlur(event) {
        const { name, value } = event.target;

        setTouches((avant) => ({
            ...avant,
            [name]: true,
        }));

        setErreurs((avant) => ({
            ...avant,
            [name]: validerChamp(name, value),
        }));
    }

    // Soumission du formulaire
    async function handleSubmit(event) {
        event.preventDefault();

        if (envoiEnCours) return;

        const formulaire = event.currentTarget;

        setMessage('');

        // Marquer tous les champs comme touchés
        setTouches({
            titre: true,
            description: true,
        });

        // Valider tous les champs
        const nouvellesErreurs = {
            titre: validerChamp('titre', valeurs.titre),
            description: validerChamp('description', valeurs.description),
        };

        setErreurs(nouvellesErreurs);

        // Rechercher le premier champ invalide
        const premierChamp = Object.keys(nouvellesErreurs).find(
            (nom) => nouvellesErreurs[nom] !== '',
        );

        // Placer le focus sur le champ invalide
        if (premierChamp) {
            formulaire.elements[premierChamp].focus();
            return;
        }

        // Début de l'envoi simulé
        setEnvoiEnCours(true);

        await new Promise((resolve) => setTimeout(resolve, 600));

        const titre = valeurs.titre.trim();
        const description = valeurs.description.trim();

        // Ajouter la tâche dans le contexte
        dispatch({
            type: 'AJOUTER',
            payload: { titre, description },
        });

        // Réinitialiser le formulaire
        setValeurs({
            titre: '',
            description: '',
        });

        setErreurs({
            titre: '',
            description: '',
        });

        setTouches({
            titre: false,
            description: false,
        });

        setMessage(`La tâche « ${titre} » a été ajoutée.`);

        setEnvoiEnCours(false);
    }

    return (
        <form className="card" onSubmit={handleSubmit} noValidate>
            {/* Champ titre */}
            <div className="form-field">
                <label htmlFor="titre">Titre de la tâche (obligatoire)</label>

                <input
                    ref={titreRef}
                    id="titre"
                    name="titre"
                    type="text"
                    required
                    value={valeurs.titre}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={envoiEnCours}
                    aria-invalid={Boolean(touches.titre && erreurs.titre)}
                    aria-describedby={touches.titre && erreurs.titre ? 'titre-error' : undefined}
                />

                {touches.titre && erreurs.titre && (
                    <p id="titre-error" className="form-error">
                        {erreurs.titre}
                    </p>
                )}
            </div>

            {/* Champ description */}
            <div className="form-field">
                <label htmlFor="description">Description (facultative)</label>

                <textarea
                    id="description"
                    name="description"
                    value={valeurs.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    disabled={envoiEnCours}
                    aria-invalid={Boolean(touches.description && erreurs.description)}
                    aria-describedby={
                        touches.description && erreurs.description
                            ? 'description-hint description-error'
                            : 'description-hint'
                    }
                />

                <p id="description-hint" className="form-hint">
                    200 caractères au plus
                </p>

                {touches.description && erreurs.description && (
                    <p id="description-error" className="form-error">
                        {erreurs.description}
                    </p>
                )}
            </div>

            {/* Bouton d'ajout */}
            <button type="submit" className="btn" disabled={envoiEnCours}>
                {envoiEnCours ? 'Ajout en cours...' : 'Ajouter'}
            </button>

            {/* Zone d'annonce toujours présente */}
            <p className="form-success" role="status">
                {message}
            </p>
        </form>
    );
}

export default TaskForm;
