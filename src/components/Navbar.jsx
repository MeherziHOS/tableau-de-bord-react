import { NavLink } from 'react-router';
import ThemeToggle from './ThemeToggle.jsx';

function Navbar() {
    return (
        <header className="navbar">
            <p className="navbar-brand">
                <span aria-hidden="true">📊</span>Mon tableau de bord
            </p>

            <nav aria-label="Navigation principale">
                <ul className="navbar-links">
                    <li>
                        <NavLink to="/" end>
                            Accueil
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/tasks">Tâches</NavLink>
                    </li>

                    <li>
                        <NavLink to="/notes">Notes</NavLink>
                    </li>

                    <li>
                        <NavLink to="/settings">Paramètres</NavLink>
                    </li>
                </ul>
            </nav>
            <ThemeToggle />
        </header>
    );
}

export default Navbar;
