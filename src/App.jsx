import { useEffect, useState } from 'react';
import BlagueAleatoire from './components/BlagueAleatoire';
import RechercheRecettes from './components/RechercheRecettes';
import WeatherWidget from './components/WeatherWidget';

function App() {
    const [nomUtilisateur, setNomUtilisateur] = useState('Visiteur');
    const [secondesActivite, setSecondesActivite] = useState(0);

    useEffect(() => {
        document.title = `Tableau de bord : ${nomUtilisateur}`;
    }, [nomUtilisateur]);

    useEffect(() => {
        const idTimer = setInterval(() => {
            setSecondesActivite((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(idTimer);
    }, []);
    return (
        <main className="app-content">
            <h1>Mon tableau de bord</h1>
            {/* À faire : « Bienvenue, … ! », la carte du temps de session, le champ du prénom */}
            <p>Bienvenue, {nomUtilisateur} ! </p>

            <div className="cards">
                <section className="card">
                    <h2>Session en cours</h2>

                    <p>Temps de session : {secondesActivite} s</p>
                </section>

                <WeatherWidget latitude={48.8566} longitude={2.3522} ville="Paris" />
            </div>
            <div className="form-field">
                <label htmlFor="prenom">Votre prénom</label>
                <input
                    id="prenom"
                    type="text"
                    value={nomUtilisateur}
                    onChange={(event) => setNomUtilisateur(event.target.value)}
                />
            </div>

            <BlagueAleatoire />
            <RechercheRecettes />
        </main>
    );
}

export default App;
