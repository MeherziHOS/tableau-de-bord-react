import { Link } from 'react-router';

function NotFound() {
    return (
        <section>
            <title>Page introuvable – Mon tableau de bord</title>

            <h1>Page introuvable</h1>

            <p>L'adresse demandée ne correspond à aucune page.</p>

            <Link to="/">Retour à l'accueil</Link>
        </section>
    );
}

export default NotFound;
