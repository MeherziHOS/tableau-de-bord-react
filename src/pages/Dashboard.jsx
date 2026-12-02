import { useEffect, useState } from 'react';
import WeatherWidget from '../components/WeatherWidget';
import { Link } from 'react-router';
import useTasks from '../hooks/useTasks.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

function Dashboard() {
    const [secondesActivite, setSecondesActivite] = useState(0);

    useEffect(() => {
        const idTimer = setInterval(() => {
            setSecondesActivite((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(idTimer);
    }, []);
    const { state } = useTasks();

    const aFaire = state.tasks.filter((t) => !t.done).length;
    const [prenom] = useLocalStorage('prenom', 'Visiteur');
    return (
        <div>
            <title>Accueil - Mon tableau de bord</title>
            <h1>Mon tableau de bord</h1>
            <p>Bonjour, {prenom} !</p>

            <div className="cards">
                <section className="card">
                    <h2>Session en cours</h2>

                    <p>Temps de session : {secondesActivite} s</p>
                </section>
                <section className="card">
                    <h2>Mes tâches</h2>

                    <p>
                        {aFaire} à faire sur {state.tasks.length}
                    </p>

                    <Link to="/tasks">Voir mes tâches</Link>
                </section>

                <WeatherWidget latitude={48.8566} longitude={2.3522} ville="Paris" />
            </div>
        </div>
    );
}

export default Dashboard;
