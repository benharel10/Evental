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
                            <p>evental.productions@gmail.com</p>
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

                <form className="contact-form" onSubmit={async (e) => {
                    e.preventDefault();
                    // הגנה בסיסית מפני שליחה כפולה
                    const btn = e.currentTarget.querySelector('button[type="submit"]') as HTMLButtonElement;
                    if (btn.disabled) return;
                    btn.disabled = true;
                    const originalText = btn.innerHTML;
                    btn.innerText = 'שולח...';

                    const form = e.currentTarget;
                    const name = (form.elements.namedItem('name') as HTMLInputElement).value;
                    const phone = (form.elements.namedItem('phone') as HTMLInputElement).value;
                    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
                    const date = (form.elements.namedItem('date') as HTMLInputElement).value;
                    const type = (form.elements.namedItem('type') as HTMLSelectElement).value;
                    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

                    try {
                        const { sendEmail } = await import('../services/emailService');
                        await sendEmail({
                            name,
                            phone,
                            email,
                            date,
                            type,
                            message,
                        });
                        alert('תודה! ההודעה נשלחה בהצלחה. ניצור איתך קשר בהקדם.');
                        form.reset();
                    } catch (error) {
                        alert('אירעה שגיאה בשליחת ההודעה. אנא נסה שוב מאוחר יותר או צור קשר טלפונית.');
                        console.error(error);
                    } finally {
                        btn.disabled = false;
                        btn.innerHTML = originalText;
                    }
                }}>
                    <div className="form-group">
                        <label htmlFor="name">שם מלא *</label>
                        <input type="text" id="name" name="name" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="phone">טלפון *</label>
                        <input type="tel" id="phone" name="phone" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">אימייל *</label>
                        <input type="email" id="email" name="email" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="date">תאריך אירוע משוער</label>
                        <input type="date" id="date" name="date" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="type">סוג אירוע</label>
                        <select id="type" name="type">
                            <option value="">בחר סוג אירוע...</option>
                            <option value="wedding">חתונה</option>
                            <option value="festival">פסטיבל</option>
                            <option value="corporate">אירוע חברה</option>
                            <option value="other">אחר</option>
                        </select>
                    </div>
                    <div className="form-group full-width">
                        <label htmlFor="message">הודעה</label>
                        <textarea id="message" name="message" rows={4}></textarea>
                    </div>
                    <button type="submit" className="btn-primary full-width">
                        שלח הודעה <Send size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
}
