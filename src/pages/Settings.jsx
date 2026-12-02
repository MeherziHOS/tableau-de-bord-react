import { useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import ThemeToggle from '../components/ThemeToggle.jsx';

function Settings() {
    const [nomUtilisateur, SetNomUtilisateur] = useState('Visiteur');
    const { theme } = useTheme();

    return (
        <div>
            <title>Paramètres - Mon tableau de bord</title>
            <h1>Paramètres</h1>

            <div className="form-field">
                <label htmlFor="prenom">Votre prénom</label>

                <section className="card">
                    <h2>Apparence</h2>

                    <p>Thème actuel : {theme === 'light' ? 'Clair' : 'Sombre'}</p>

                    <ThemeToggle />
                </section>

                <input
                    type="text"
                    id="prenom"
                    value={nomUtilisateur}
                    onChange={(event) => SetNomUtilisateur(event.target.value)}
                />
            </div>
        </div>
    );
}

export default Settings;
