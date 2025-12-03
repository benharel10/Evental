import { Link } from 'react-router-dom';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    return (
        <nav className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo" onClick={closeMenu}>Evental</Link>

                {/* Desktop Menu */}
                <div className="nav-links desktop-only">
                    <Link to="/">בית</Link>
                    <Link to="/about">אודות</Link>
                    <Link to="/portfolio">תיק עבודות</Link>
                    <Link to="/rental">השכרת ציוד</Link>
                    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <Link to="/contact" className="btn-primary">צור קשר</Link>
                </div>

                {/* Mobile Toggle */}
                <div className="mobile-controls">
                    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>

                {/* Mobile Menu */}
                <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
                    <Link to="/" onClick={closeMenu}>בית</Link>
                    <Link to="/about" onClick={closeMenu}>אודות</Link>
                    <Link to="/portfolio" onClick={closeMenu}>תיק עבודות</Link>
                    <Link to="/rental" onClick={closeMenu}>השכרת ציוד</Link>
                    <Link to="/contact" className="btn-primary" onClick={closeMenu}>צור קשר</Link>
                </div>
            </div>
        </nav>
    );
}
