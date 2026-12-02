import useFetch from '../hooks/useFetch.js';

function WeatherWidget() {
    const params = new URLSearchParams({
        latitude: 48.8566,
        longitude: 2.3522,
        current: 'temperature_2m,weather_code,wind_speed_10m',
        timezone: 'auto',
    });

    const adresse = `https://api.open-meteo.com/v1/forecast?${params}`;

    const { data, loading, error } = useFetch(adresse);

    if (loading) {
        return <p>Chargement de la météo...</p>;
    }

    if (error) {
        return <p>Erreur : {error}</p>;
    }

    return (
        <section className="card">
            <h2>Météo à Paris :</h2>

            <h1>{data.current.temperature_2m} °C</h1>

            <p>Vent : {data.current.wind_speed_10m} km/h</p>

            <p>
                Données météo : <a href="https://open-meteo.com/">Open-Meteo.com</a>
            </p>
        </section>
    );
}

export default WeatherWidget;
