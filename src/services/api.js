const API_METEO = 'https://api.open-meteo.com/v1/forecast';

// Construire l'adresse de l'API météo
export function construireUrlMeteo(latitude, longitude) {
    const parametres = new URLSearchParams({
        latitude,
        longitude,
        current: 'temperature_2m,weather_code,wind_speed_10m',
        timezone: 'Europe/Paris',
    });

    return `${API_METEO}?${parametres}`;
}

// Transformer le code météo en texte
export function decrireMeteo(code) {
    if (code === 0) return 'Ciel dégagé';
    if (code <= 3) return 'Partiellement nuageux';
    if (code === 45 || code === 48) return 'Brouillard';
    if (code >= 51 && code <= 57) return 'Bruine';

    if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return 'Pluie';

    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Neige';

    if (code >= 95) return 'Orage';

    return 'Temps inconnu';
}
