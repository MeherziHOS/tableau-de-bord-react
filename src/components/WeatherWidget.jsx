import useFetch from '../hooks/useFetch.js';
import { construireUrlMeteo, decrireMeteo } from '../services/api.js';

function WeatherWidget({ latitude, longitude, ville }) {
    const { data, loading, error } = useFetch(construireUrlMeteo(latitude, longitude));

    if (loading) return <p>Chargement...</p>;

    if (error) return <p>Erreur : {error}</p>;

    if (!data?.current) return <p>Météo indisponible</p>;

    return (
        <section className="card">
            <h2>Météo à {ville} :</h2>

            <p className="weather-temp">{data.current.temperature_2m} °C</p>

            <p>{decrireMeteo(data.current.weather_code)}</p>

            <p>Vent : {data.current.wind_speed_10m} km/h</p>

            <p>
                Données météo : <a href="https://open-meteo.com/">Open-Meteo.com</a>
            </p>
        </section>
    );
}

export default WeatherWidget;
