import useTheme from '../hooks/useTheme.js';
import ThemeToggle from '../components/ThemeToggle.jsx';
import useLocalStorage from '../hooks/useLocalStorage.js';

function Settings() {
    const [nomUtilisateur, setNomUtilisateur] = useLocalStorage('prenom', 'Visiteur');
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
                    onChange={(event) => setNomUtilisateur(event.target.value)}
                />
            </div>
        </div>
    );
}

export default Settings;
