import { Outlet } from 'react-router';
import Navbar from './Navbar';
import { Suspense } from 'react';

function Layout() {
    return (
        <div className="app-layout">
            <Navbar />

            <main className="app-content">
                <Suspense
                    fallback={
                        <p className="page-loader" role="status">
                            Chargement de la page…
                        </p>
                    }
                >
                    <Outlet />
                </Suspense>
            </main>

            <footer className="app-footer">
                <p>Mon Tableau de Bord - 2026</p>
            </footer>
        </div>
    );
}

export default Layout;
