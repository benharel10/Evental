import { useState, useEffect } from 'react';
import { Cookie, X, Settings } from 'lucide-react';
import './CookieConsent.css';

interface CookiePreferences {
    essential: boolean;
    analytics: boolean;
    marketing: boolean;
}

export default function CookieConsent() {
    const [showBanner, setShowBanner] = useState(false);
    const [showPreferences, setShowPreferences] = useState(false);
    const [preferences, setPreferences] = useState<CookiePreferences>({
        essential: true,
        analytics: false,
        marketing: false,
    });

    useEffect(() => {
        const consent = sessionStorage.getItem('cookieConsent');
        if (!consent) {
            // Show banner after a short delay
            setTimeout(() => setShowBanner(true), 1000);
        }
    }, []);

    const acceptAll = () => {
        const allAccepted = {
            essential: true,
            analytics: true,
            marketing: true,
        };
        savePreferences(allAccepted);
    };

    const rejectAll = () => {
        const essentialOnly = {
            essential: true,
            analytics: false,
            marketing: false,
        };
        savePreferences(essentialOnly);
    };

    const saveCustomPreferences = () => {
        savePreferences(preferences);
    };

    const savePreferences = (prefs: CookiePreferences) => {
        sessionStorage.setItem('cookieConsent', JSON.stringify({
            preferences: prefs,
            timestamp: new Date().toISOString(),
        }));
        setShowBanner(false);
        setShowPreferences(false);

        // Here you would typically initialize analytics/marketing scripts based on preferences
        if (prefs.analytics) {
            // Initialize Google Analytics or other analytics
            console.log('Analytics enabled');
        }
        if (prefs.marketing) {
            // Initialize marketing pixels
            console.log('Marketing enabled');
        }
    };

    if (!showBanner) return null;

    return (
        <div className="cookie-consent-overlay">
            <div className="cookie-consent-banner" role="dialog" aria-labelledby="cookie-consent-title">
                {!showPreferences ? (
                    <>
                        <div className="cookie-consent-header">
                            <div className="cookie-consent-icon">
                                <Cookie size={32} />
                            </div>
                            <h3 id="cookie-consent-title">שימוש בעוגיות</h3>
                        </div>

                        <div className="cookie-consent-content">
                            <p>
                                אנחנו משתמשים בעוגיות כדי לשפר את חווית הגלישה שלך, לנתח תנועה באתר ולספק תכנים
                                מותאמים אישית. על ידי לחיצה על "קבל הכל", אתה מסכים לשימוש שלנו בעוגיות בהתאם ל
                                <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">מדיניות הפרטיות</a> שלנו.
                            </p>
                            <p className="cookie-consent-legal">
                                בהתאם לחוק הגנת הפרטיות, תיקון 13 (התשפ"ד-2024), אנו מבקשים את הסכמתך לשימוש בעוגיות
                                שאינן הכרחיות לתפעול האתר.
                            </p>
                        </div>

                        <div className="cookie-consent-actions">
                            <button
                                className="cookie-btn cookie-btn-primary"
                                onClick={acceptAll}
                                aria-label="קבל את כל העוגיות"
                            >
                                קבל הכל
                            </button>
                            <button
                                className="cookie-btn cookie-btn-secondary"
                                onClick={rejectAll}
                                aria-label="דחה עוגיות לא הכרחיות"
                            >
                                דחה הכל
                            </button>
                            <button
                                className="cookie-btn cookie-btn-settings"
                                onClick={() => setShowPreferences(true)}
                                aria-label="התאם אישית את הגדרות העוגיות"
                            >
                                <Settings size={18} />
                                התאמה אישית
                            </button>
                        </div>
                    </>
                ) : (
                    <>
                        <div className="cookie-consent-header">
                            <h3>הגדרות עוגיות</h3>
                            <button
                                className="cookie-close-btn"
                                onClick={() => setShowPreferences(false)}
                                aria-label="חזור לתפריט הראשי"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="cookie-preferences">
                            <div className="cookie-category">
                                <div className="cookie-category-header">
                                    <label className="cookie-switch">
                                        <input
                                            type="checkbox"
                                            checked={preferences.essential}
                                            disabled
                                            aria-label="עוגיות הכרחיות - תמיד פעיל"
                                        />
                                        <span className="cookie-slider"></span>
                                    </label>
                                    <div>
                                        <h4>עוגיות הכרחיות</h4>
                                        <p className="cookie-category-desc">
                                            עוגיות אלו נחוצות לתפעול בסיסי של האתר ואינן ניתנות לביטול.
                                            הן מאפשרות ניווט באתר ושימוש בפונקציות בסיסיות.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="cookie-category">
                                <div className="cookie-category-header">
                                    <label className="cookie-switch">
                                        <input
                                            type="checkbox"
                                            checked={preferences.analytics}
                                            onChange={(e) => setPreferences(prev => ({
                                                ...prev,
                                                analytics: e.target.checked
                                            }))}
                                            aria-label="עוגיות אנליטיקה"
                                        />
                                        <span className="cookie-slider"></span>
                                    </label>
                                    <div>
                                        <h4>עוגיות אנליטיקה</h4>
                                        <p className="cookie-category-desc">
                                            עוגיות אלו עוזרות לנו להבין כיצד המבקרים משתמשים באתר,
                                            מה מאפשר לנו לשפר את חווית המשתמש.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="cookie-category">
                                <div className="cookie-category-header">
                                    <label className="cookie-switch">
                                        <input
                                            type="checkbox"
                                            checked={preferences.marketing}
                                            onChange={(e) => setPreferences(prev => ({
                                                ...prev,
                                                marketing: e.target.checked
                                            }))}
                                            aria-label="עוגיות שיווק"
                                        />
                                        <span className="cookie-slider"></span>
                                    </label>
                                    <div>
                                        <h4>עוגיות שיווק</h4>
                                        <p className="cookie-category-desc">
                                            עוגיות אלו משמשות להצגת פרסומות רלוונטיות ולמעקב אחר
                                            יעילות הקמפיינים השיווקיים שלנו.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="cookie-consent-actions">
                            <button
                                className="cookie-btn cookie-btn-primary"
                                onClick={saveCustomPreferences}
                                aria-label="שמור את ההעדפות שנבחרו"
                            >
                                שמור הגדרות
                            </button>
                            <button
                                className="cookie-btn cookie-btn-secondary"
                                onClick={() => setShowPreferences(false)}
                                aria-label="בטל שינויים"
                            >
                                ביטול
                            </button>
                        </div>

                        <div className="cookie-consent-footer">
                            <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">
                                מדיניות פרטיות
                            </a>
                            {' • '}
                            <a href="/terms-of-service" target="_blank" rel="noopener noreferrer">
                                תנאי שימוש
                            </a>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
