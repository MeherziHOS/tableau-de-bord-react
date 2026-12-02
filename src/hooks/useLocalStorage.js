import { useState, useEffect } from 'react';

function useLocalStorage(cle, valeurInitiale) {
    const [valeur, setValeur] = useState(() => {
        try {
            const stockee = localStorage.getItem(cle);

            return stockee !== null ? JSON.parse(stockee) : valeurInitiale;
        } catch {
            return valeurInitiale;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(cle, JSON.stringify(valeur));
        } catch (err) {
            console.error(err);
        }
    }, [cle, valeur]);

    return [valeur, setValeur];
}

export default useLocalStorage;
