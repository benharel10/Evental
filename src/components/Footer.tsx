import './Footer.css';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <p>© 2024 Evental - פתרונות סאונד ותאורה</p>
                <div className="footer-links">
                    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
                    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                    <Link to="/admin" className="admin-link">Admin Mode</Link>
                </div>
            </div>
        </footer>
    );
}
