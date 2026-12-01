import { useEffect, useState } from 'react';

function RechercheRecettes() {
    const [recherche, setRecherche] = useState('');
    const [recette, setRecette] = useState([]);
    const [loading, setLoading] = useState(false);
    const [erreur, setErreur] = useState(null);

    const rechercheValide = recherche.trim().length >= 3;

    useEffect(() => {
        if (!rechercheValide) return;
        let ignore = false;

        async function chercherRecette() {
            setLoading(true);
            setErreur(null);
            try {
                const reponse = await fetch(
                    `https://dummyjson.com/recipes/search?q=${encodeURIComponent(recherche)}`,
                );

                if (!reponse.ok) {
                    throw new Error(`Erreur Http : ${reponse.status}`);
                }
                const donnees = await reponse.json();
                if (!ignore) setRecette(donnees.recipes);
            } catch (erreur) {
                if (!ignore) setErreur(erreur.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        chercherRecette();
        return () => {
            ignore = true;
        };
    }, [recherche, rechercheValide]);

    {
        rechercheValide && loading && <p>Recherche en cours...</p>;
    }
    if (erreur) {
        <section>
            <p>Erreur : {erreur}</p>
            <button type="button" onClick={() => setRecette((prev) => prev + 1)}>
                Réessayer
            </button>
        </section>;
    }

    return (
        <section className="card">
            <h2>Recherche de recette</h2>
            <div className="form-field">
                <label htmlFor="recherche">Rechercher une rectte</label>
                <input
                    id="recherche"
                    type="text"
                    value={recherche}
                    onChange={(event) => setRecherche(event.target.value)}
                />
            </div>
            {!rechercheValide && <p>Tapez au moins 3 caractères</p>}

            {rechercheValide && loading && <p>⏳ Recherche en cours...</p>}

            {rechercheValide && !loading && erreur && <p>❌ Erreur : {erreur}</p>}

            {rechercheValide &&
                !loading &&
                !erreur &&
                (recette.length === 0 ? (
                    <p>Aucune recette trouvée</p>
                ) : (
                    <ul>
                        {recette.map((item) => (
                            <li key={item.id}>
                                {item.name} — {item.cookTimeMinutes} min
                            </li>
                        ))}
                    </ul>
                ))}
        </section>
    );
}
export default RechercheRecettes;
