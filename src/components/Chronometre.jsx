import { useEffect, useState } from 'react';

function Chronometre() {
    const [secondes, setSecondes] = useState(0);
    const [enMarche, setEnMarche] = useState(false);

    useEffect(() => {
        if (enMarche) {
            const idTimer = setInterval(() => {
                setSecondes((secondes) => secondes + 1);
            }, 1000);
            return () => {
                clearInterval(idTimer);
            };
        }
    }, [enMarche]);

    return (
        <div>
            <h2>Chronomètre</h2>
            <p>Temps écoulé : {secondes}</p>
            <button type="button" onClick={() => setEnMarche((prev) => !prev)}>
                {enMarche ? 'Pause' : 'Démarrer'}
            </button>
            <button
                type="button"
                onClick={() => {
                    setSecondes(0);
                    setEnMarche(false);
                }}
            >
                Réinitialiser
            </button>
        </div>
    );
}
export default Chronometre;
