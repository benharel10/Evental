import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
    return (
        <div className="contact-page container">
            <div className="contact-header">
                <h1>צור קשר</h1>
                <p>מוכנים להתחיל לתכנן את האירוע שלכם? אנחנו כאן לכל שאלה.</p>
            </div>

            <div className="contact-content">
                <div className="contact-info">
                    <div className="info-item">
                        <Phone className="icon" />
                        <div>
                            <h3>טלפון</h3>
                            <p>050-1234567</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <Mail className="icon" />
                        <div>
                            <h3>אימייל</h3>
                            <p>info@evental.co.il</p>
                        </div>
                    </div>
                    <div className="info-item">
                        <MapPin className="icon" />
                        <div>
                            <h3>כתובת</h3>
                            <p>רחוב הברזל 10, תל אביב</p>
                        </div>
                    </div>
                </div>

                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label htmlFor="name">שם מלא *</label>
                        <input type="text" id="name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">טלפון *</label>
                        <input type="tel" id="phone" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">אימייל *</label>
                        <input type="email" id="email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="date">תאריך אירוע משוער</label>
                        <input type="date" id="date" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="type">סוג אירוע</label>
                        <select id="type">
                            <option value="">בחר סוג אירוע...</option>
                            <option value="wedding">חתונה</option>
                            <option value="festival">פסטיבל</option>
                            <option value="corporate">אירוע חברה</option>
                            <option value="other">אחר</option>
                        </select>
                    </div>
                    <div className="form-group full-width">
                        <label htmlFor="message">הודעה</label>
                        <textarea id="message" rows={4}></textarea>
                    </div>
                    <button type="submit" className="btn-primary full-width">
                        שלח הודעה <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
}
