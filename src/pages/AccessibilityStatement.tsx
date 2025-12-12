import './AccessibilityStatement.css';

export default function AccessibilityStatement() {
    return (
        <div className="legal-page">
            <div className="container">
                <h1>הצהרת נגישות</h1>
                <p className="last-updated">עדכון אחרון: דצמבר 2024</p>

                <section className="legal-section">
                    <h2>1. מחויבותנו לנגישות</h2>
                    <p>
                        Evental מחויבת להפוך את האתר שלה לנגיש לכלל האוכלוסייה, לרבות אנשים עם מוגבלויות.
                        אנו פועלים ליישום מלא של תקן ישראלי 5568 לנגישות תכנים באינטרנט ברמת התאמה AA,
                        המבוסס על הנחיות WCAG 2.1.
                    </p>
                    <p>
                        אנו משקיעים משאבים רבים כדי להבטיח נגישות שווה לכל המשתמשים, ללא קשר ליכולותיהם
                        הפיזיות או הטכנולוגיות, ומאמינים שכל אדם זכאי לגלוש באתר בעצמאות, בכבוד ובשוויון.
                    </p>
                </section>

                <section className="legal-section">
                    <h2>2. תכונות נגישות באתר</h2>
                    <p>האתר כולל תכונות נגישות מתקדמות המאפשרות חוויית גלישה נוחה:</p>

                    <h3>2.1 סרגל נגישות</h3>
                    <ul>
                        <li><strong>שינוי גודל גופן:</strong> אפשרות להגדיל או להקטין את גודל הטקסט עד 150%</li>
                        <li><strong>מצבי ניגודיות:</strong> ניגודיות גבוהה ומצב כהה לנוחות קריאה משופרת</li>
                        <li><strong>ריווח טקסט:</strong> אפשרות להגדיל את המרווחים בין שורות ומילים</li>
                        <li><strong>הדגשת קישורים:</strong> סימון ברור של כל הקישורים באתר</li>
                        <li><strong>גופן קריא:</strong> שימוש בגופן פשוט וקריא יותר</li>
                    </ul>

                    <h3>2.2 ניווט מקלדת</h3>
                    <ul>
                        <li>ניתן לנווט בכל האתר באמצעות מקלדת בלבד (Tab, Enter, חצים)</li>
                        <li>סדר ניווט לוגי ועקבי בכל הדפים</li>
                        <li>אינדיקטורים ברורים למיקוד (Focus) על אלמנטים אינטראקטיביים</li>
                        <li>קיצורי דרך מקלדת לפונקציות עיקריות</li>
                    </ul>

                    <h3>2.3 תמיכה בקוראי מסך</h3>
                    <ul>
                        <li>כל התמונות כוללות תיאורי טקסט חלופיים (Alt Text)</li>
                        <li>שימוש ב-ARIA labels לאלמנטים אינטראקטיביים</li>
                        <li>מבנה סמנטי נכון של HTML</li>
                        <li>כותרות מסודרות באופן היררכי (H1, H2, H3 וכו')</li>
                        <li>הודעות ועדכונים דינמיים נגישים לקוראי מסך</li>
                    </ul>

                    <h3>2.4 תכונות נוספות</h3>
                    <ul>
                        <li>תמיכה מלאה בעברית (RTL - Right to Left)</li>
                        <li>ניגודיות צבעים תואמת לתקן WCAG 2.1 AA</li>
                        <li>אפשרות להשהות, לעצור או להסתיר תוכן נע או מהבהב</li>
                        <li>טפסים עם תוויות ברורות והנחיות למילוי</li>
                        <li>הודעות שגיאה מפורטות ומובנות</li>
                    </ul>
                </section>

                <section className="legal-section">
                    <h2>3. תאימות טכנולוגית</h2>
                    <p>האתר תוכנן לעבוד עם:</p>
                    <ul>
                        <li><strong>דפדפנים:</strong> Chrome, Firefox, Safari, Edge (גרסאות עדכניות)</li>
                        <li><strong>קוראי מסך:</strong> NVDA, JAWS, VoiceOver, TalkBack</li>
                        <li><strong>מערכות הפעלה:</strong> Windows, macOS, iOS, Android</li>
                        <li><strong>מכשירים:</strong> מחשבים שולחניים, טאבלטים, סמארטפונים</li>
                    </ul>
                </section>

                <section className="legal-section">
                    <h2>4. תהליך הנגשה</h2>
                    <p>
                        האתר עבר תהליך הנגשה מקיף הכולל:
                    </p>
                    <ul>
                        <li>סריקה ובדיקה אוטומטית לזיהוי בעיות נגישות</li>
                        <li>בדיקות ידניות על ידי מומחי נגישות</li>
                        <li>בדיקות עם משתמשים עם מוגבלויות</li>
                        <li>תיקונים ושיפורים מתמשכים</li>
                    </ul>
                </section>

                <section className="legal-section">
                    <h2>5. בעיות ידועות ולוח זמנים לתיקון</h2>
                    <p>
                        אנו עובדים באופן שוטף לשיפור הנגישות. במידה ויש בעיות ידועות,
                        נפרט אותן כאן יחד עם לוח זמנים משוער לתיקון:
                    </p>
                    <div className="known-issues">
                        <p className="info-box">
                            <strong>עדכון:</strong> נכון לדצמבר 2024, כל הבעיות הידועות תוקנו.
                            אנו ממשיכים לעקוב ולשפר את הנגישות באופן שוטף.
                        </p>
                    </div>
                </section>

                <section className="legal-section">
                    <h2>6. ממונה נגישות ויצירת קשר</h2>
                    <p>
                        מונתה ממונה על נגישות אשר אחראי על יישום והטמעת הנגישות באתר.
                        לפניות, שאלות או דיווח על בעיות נגישות, ניתן ליצור קשר:
                    </p>
                    <ul className="contact-list">
                        <li><strong>שם הממונה:</strong> ממונה נגישות Evental</li>
                        <li><strong>אימייל:</strong> accessibility@evental.co.il</li>
                        <li><strong>טלפון:</strong> 03-1234567</li>
                        <li><strong>שעות פעילות:</strong> ימים א'-ה', 09:00-17:00</li>
                    </ul>
                    <p>
                        אנו מתחייבים לטפל בכל פניה בתוך 5 ימי עסקים ולספק פתרון או הסבר מפורט
                        תוך 14 ימי עסקים.
                    </p>
                </section>

                <section className="legal-section">
                    <h2>7. משוב ותלונות</h2>
                    <p>
                        המשוב שלך חשוב לנו ומסייע לנו להמשיך ולשפר את הנגישות. אם נתקלת בבעיית נגישות
                        או שיש לך הצעה לשיפור, אנא צור קשר עם ממונה הנגישות.
                    </p>
                    <p>
                        במידה ולא קיבלת מענה מספק, ניתן לפנות לאגף שוויון זכויות לאנשים עם מוגבלות
                        במשרד המשפטים:
                    </p>
                    <ul className="contact-list">
                        <li><strong>אתר:</strong> <a href="https://www.gov.il/he/departments/topics/zwjwt_naglwt" target="_blank" rel="noopener noreferrer">www.gov.il</a></li>
                        <li><strong>טלפון:</strong> 02-6467011</li>
                        <li><strong>אימייל:</strong> noa@justice.gov.il</li>
                    </ul>
                </section>

                <section className="legal-section">
                    <h2>8. קישורים רלוונטיים</h2>
                    <ul>
                        <li>
                            <a href="https://www.gov.il/he/departments/topics/zwjwt_naglwt" target="_blank" rel="noopener noreferrer">
                                אגף שוויון זכויות לאנשים עם מוגבלות
                            </a>
                        </li>
                        <li>
                            <a href="https://www.w3.org/WAI/standards-guidelines/wcag/" target="_blank" rel="noopener noreferrer">
                                WCAG 2.1 Guidelines
                            </a>
                        </li>
                        <li>
                            <a href="https://www.standards.org.il/" target="_blank" rel="noopener noreferrer">
                                מכון התקנים הישראלי
                            </a>
                        </li>
                    </ul>
                </section>

                <div className="legal-footer">
                    <p>
                        הצהרת נגישות זו נכתבה בהתאם לתקן ישראלי 5568 ותקפה החל מדצמבר 2024.
                        <br />
                        עדכון אחרון של הצהרה זו: דצמבר 2024
                    </p>
                </div>
            </div>
        </div>
    );
}
