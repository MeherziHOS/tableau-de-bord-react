// src/components/TitreDynamique.jsx
import { useState, useEffect } from 'react';

function TitreDynamique() {
    const [compteur, setCompteur] = useState(0);

    useEffect(() => {
        document.title = `Compteur : ${compteur}`;
    }, [compteur]);

    useEffect(() => {
        console.log('Composant monté !');
    }, []);

    return (
        <div>
            <h2>Compteur : {compteur}</h2>
            <button onClick={() => setCompteur(compteur + 1)}>+1</button>
        </div>
    );
}

export default TitreDynamique;
