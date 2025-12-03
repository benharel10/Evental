import { ArrowRight, Music, Heart, Zap, Briefcase, Speaker } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Home.css';

export default function Home() {
    const { theme } = useTheme();

    const heroImage = theme === 'dark'
        ? 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop' // Party/Concert
        : 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop'; // Wedding/Elegant

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('${heroImage}')` }}>
                <div className="hero-content container">
                    <h1>{theme === 'dark' ? 'סאונד ותאורה שהופכים אירוע לחוויה' : 'עיצוב ואווירה לאירוע מושלם'}</h1>
                    <p>{theme === 'dark' ? 'פתרונות מקצועיים לחתונות, פסטיבלים ואירועים עסקיים' : 'הופכים כל חלום למציאות עם עיצוב תאורה וסאונד מדויק'}</p>
                    <Link to="/contact" className="btn-hero">בואו נבנה את האירוע שלכם יחד</Link>
                </div>
            </section>

            {/* Quick Menu */}
            <section className="quick-menu container">
                <h2>מה אנחנו עושים?</h2>
                <div className="grid-categories">
                    <Link to="/festivals" className="category-card">
                        <Music size={40} />
                        <h3>מסיבות ופסטיבלים</h3>
                    </Link>
                    <Link to="/weddings" className="category-card">
                        <Heart size={40} />
                        <h3>חתונות בטבע</h3>
                    </Link>
                    <Link to="/venue-design" className="category-card">
                        <Zap size={40} />
                        <h3>עיצוב תאורה</h3>
                    </Link>
                    <Link to="/corporate" className="category-card">
                        <Briefcase size={40} />
                        <h3>אירועי חברה</h3>
                    </Link>
                    <Link to="/rental" className="category-card highlight">
                        <Speaker size={40} />
                        <h3>השכרת ציוד</h3>
                    </Link>
                </div>
            </section>

            {/* Highlight Box */}
            <section className="highlight-section container">
                <div className="highlight-box">
                    <h2>מבצע חורף 2025</h2>
                    <p>חבילת תאורה מלאה לחתונות חורף ב-20% הנחה!</p>
                    <Link to="/contact" className="btn-text" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-primary)' }}>
                        לפרטים נוספים <ArrowRight size={16} />
                    </Link>
                </div>
            </section>

            {/* Testimonials */}
            <section className="testimonials container">
                <h2>לקוחות מספרים</h2>
                <div className="testimonials-grid">
                    <div className="testimonial-card">
                        <p>"הצוות של Evental הפך את החתונה שלנו לקסומה. התאורה הייתה מושלמת!"</p>
                        <span>- דנה ורון</span>
                    </div>
                    <div className="testimonial-card">
                        <p>"מקצוענות ברמה הגבוהה ביותר. ציוד איכותי ושירות מעולה."</p>
                        <span>- הפקת פסטיבל המדבר</span>
                    </div>
                </div>
            </section>
        </div>
    );
}
