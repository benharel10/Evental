import './About.css';

export default function About() {
    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="container">
                    <h1>מי אנחנו?</h1>
                    <p>הסיפור של Evental - תשוקה לסאונד, תאורה ואירועים בלתי נשכחים.</p>
                </div>
            </section>

            <section className="about-content container">
                <div className="about-text">
                    <h2>החזון שלנו</h2>
                    <p>
                        אנחנו ב-Evental מאמינים שכל אירוע הוא יצירת אמנות חד פעמית.
                        הוקמנו מתוך אהבה גדולה לעולם הבמה וההפקות, במטרה לספק פתרונות טכניים ברמה הגבוהה ביותר,
                        תוך הקפדה על שירות אישי ומקצועי.
                    </p>
                    <p>
                        הצוות שלנו מורכב מאנשי מקצוע מנוסים - טכנאי סאונד, תאורנים, ומנהלי הפקה שחיים ונושמים את התחום.
                        אנחנו מתמחים בהתאמת הציוד המדויק לכל לוקיישן, בין אם זה יער מבודד, אולם אירועים יוקרתי או האנגר תעשייתי.
                    </p>
                </div>
                <div className="about-image">
                    <img src="https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?q=80&w=2070&auto=format&fit=crop" alt="Our Team" />
                </div>
            </section>
        </div>
    );
}
