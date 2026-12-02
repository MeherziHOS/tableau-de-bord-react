import { useState, useEffect } from 'react';

function useFetch(url) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let ignore = false;

        async function charger() {
            setLoading(true);
            setError(null);

            try {
                const res = await fetch(url);

                if (!res.ok) {
                    throw new Error(`Erreur HTTP ${res.status}`);
                }

                const json = await res.json();

                if (!ignore) setData(json);
            } catch (err) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        charger();

        return () => {
            ignore = true;
        };
    }, [url]);

    return { data, loading, error };
}

export default useFetch;
