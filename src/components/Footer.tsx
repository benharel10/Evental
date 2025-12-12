import './Footer.css';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <p>© 2024 Evental - פתרונות סאונד ותאורה</p>
                <div className="footer-links">
                    <Link to="/privacy-policy">מדיניות פרטיות</Link>
                    <Link to="/accessibility-statement">הצהרת נגישות</Link>
                    <Link to="/terms-of-service">תנאי שימוש</Link>
                    <a href="https://www.facebook.com/eventalproduction/" target="_blank" rel="noopener noreferrer">Facebook</a>
                    <a href="https://www.instagram.com/evental_production/" target="_blank" rel="noopener noreferrer">Instagram</a>
                    <Link to="/admin" className="admin-link">Admin Mode</Link>
                </div>
            </div>
        </footer>
    );
}
