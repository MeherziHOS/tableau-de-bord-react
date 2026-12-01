import { useEffect, useState } from 'react';
import WeatherWidget from '../components/WeatherWidget';

function Dashboard() {
    const [secondesActivite, setSecondesActivite] = useState(0);

    useEffect(() => {
        const idTimer = setInterval(() => {
            setSecondesActivite((prev) => prev + 1);
        }, 1000);

        return () => clearInterval(idTimer);
    }, []);
    return (
        <div>
            <title>Accueil - Mon tableau de bord</title>
            <h1>Mon tableau de bord</h1>

            <div className="cards">
                <section className="card">
                    <h2>Session en cours</h2>

                    <p>Temps de session : {secondesActivite} s</p>
                </section>

                <WeatherWidget latitude={48.8566} longitude={2.3522} ville="Paris" />
            </div>
        </div>
    );
}

export default Dashboard;
