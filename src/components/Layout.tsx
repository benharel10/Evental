import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import AccessibilityToolbar from './AccessibilityToolbar';
import CookieConsent from './CookieConsent';

export default function Layout() {
    return (
        <div className="app-layout">
            <Navbar />
            <main id="main-content" style={{ paddingTop: 'var(--header-height)', minHeight: 'calc(100vh - 300px)' }}>
                <Outlet />
            </main>
            <Footer />
            <AccessibilityToolbar />
            <CookieConsent />
        </div>
    );
}
