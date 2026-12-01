import { useState } from 'react';

function Settings() {
    const [nomUtilisateur, SetNomUtilisateur] = useState('Visiteur');

    return (
        <div>
            <title>Paramètres - Mon tableau de bord</title>
            <h1>Paramètres</h1>

            <div className="form-field">
                <label htmlFor="prenom">Votre prénom</label>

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
