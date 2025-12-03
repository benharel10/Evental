import { Link } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <div className="nav-links">
                    <Link to="/">בית</Link>
                    <Link to="/about">אודות</Link>
                    <Link to="/portfolio">תיק עבודות</Link>
                    <Link to="/rental">השכרת ציוד</Link>
                    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <Link to="/contact" className="btn-primary">צור קשר</Link>
                </div>
                <Link to="/" className="logo">Evental</Link>
            </div>
        </nav>
    );
}
