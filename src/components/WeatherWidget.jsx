import { useEffect, useState } from 'react';

function WeatherWidget({ latitude, longitude, ville }) {
    const [meteo, setMeteo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function chargerMeteo() {
            setLoading(true);
            setErreur(null);

            const params = new URLSearchParams({
                latitude: latitude,
                longitude: longitude,
                current: 'temperature_2m,weather_code,wind_speed_10m',
                timezone: 'auto',
            });

            try {
                const reponse = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
                if (!reponse.ok) {
                    throw new Error(`Erreur HTTP : ${reponse.status}`);
                }
                const donnees = await reponse.json();
                if (!ignore) setMeteo(donnees.current);
            } catch (erreur) {
                if (!ignore) setErreur(erreur.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }
        chargerMeteo();
        return () => {
            ignore = true;
        };
    }, [latitude, longitude]);

    if (loading) return <p>Chargement de la meteo ...</p>;

    if (erreur) {
        return (
            <section>
                <p>Erreur : {erreur}</p>
                <button type="button" onClick={() => setMeteo(setMeteo)}>
                    Recommencer la recherche
                </button>
            </section>
        );
    }

    return (
        <section className="card">
            <h2>Météo à {ville} :</h2>
            {loading && <p role="status">⏳ Chargement de la météo…</p>}

            {!loading && erreur && <p role="alert">❌ Erreur : {erreur}</p>}

            {!loading && !erreur && meteo && (
                <>
                    <p className="temperature">{Math.round(meteo.temperature_2m)} °C</p>

                    <p>Vent : {meteo.wind_speed_10m} km/h</p>
                </>
            )}

            <p>
                Données météo : <a href="https://open-meteo.com/">Open-Meteo.com</a>
            </p>
        </section>
    );
}

export default WeatherWidget;
