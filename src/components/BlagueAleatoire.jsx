import { useEffect, useState } from 'react';

function BlagueAleatoire() {
    const [blague, setBlague] = useState(null);
    const [loading, setLoading] = useState(true);
    const [compteur, setCompteur] = useState(0);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function chargerBlague() {
            setLoading(true);
            setErreur(null);

            try {
                const reponse = await fetch(
                    'https://v2.jokeapi.dev/joke/Any?type=twopart&safe-mode',
                );

                if (!reponse.ok) {
                    throw new Error(`Erreur HTTP : ${reponse.status}`);
                }
                const donnees = await reponse.json();
                if (!ignore) setBlague(donnees);
            } catch (erreur) {
                if (!ignore) setErreur(erreur.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        chargerBlague();
        return () => {
            ignore = true;
        };
    }, [compteur]);

    if (loading) return <p>Chargement d'une blague ...</p>;
    if (erreur) {
        return (
            <section>
                <p>Erreur : {erreur}</p>

                <button type="button" onClick={() => setCompteur((prev) => prev + 1)}>
                    Réessayer
                </button>
            </section>
        );
    }
    return (
        <section className="card">
            <h2>Blague aléatoire</h2>
            <p>
                <strong>Type : </strong> {blague.category}
            </p>
            <p>
                <strong>Question : </strong> {blague.setup}
            </p>
            <p>
                <strong>Réponse : </strong> {blague.delivery}
            </p>

            <button className="btn" type="button" onClick={() => setCompteur(compteur + 1)}>
                Nouvelle blague
            </button>
        </section>
    );
}

export default BlagueAleatoire;
