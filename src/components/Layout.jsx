import { Outlet } from 'react-router';
import Navbar from './Navbar';

function Layout() {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="app-content">
                <Outlet />
            </main>

            <footer className="app-footer">
                <p>Mon Tableau de Bord - 2026</p>
            </footer>
        </div>
    );
}

export default Layout;
