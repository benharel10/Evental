import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout() {
    return (
        <div className="app-layout">
            <Navbar />
            <main style={{ paddingTop: 'var(--header-height)', minHeight: 'calc(100vh - 300px)' }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}
