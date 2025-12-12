import { useState, useEffect } from 'react';
import { Accessibility, Plus, Minus, RotateCcw, Sun, Moon, Contrast, Type } from 'lucide-react';
import './AccessibilityToolbar.css';

interface AccessibilitySettings {
    fontSize: number;
    contrast: 'normal' | 'high' | 'dark';
    spacing: number;
    highlightLinks: boolean;
    readableFont: boolean;
}

export default function AccessibilityToolbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [settings, setSettings] = useState<AccessibilitySettings>(() => {
        const saved = localStorage.getItem('accessibilitySettings');
        return saved ? JSON.parse(saved) : {
            fontSize: 100,
            contrast: 'normal',
            spacing: 100,
            highlightLinks: false,
            readableFont: false,
        };
    });

    useEffect(() => {
        localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
        applySettings();
    }, [settings]);

    const applySettings = () => {
        const root = document.documentElement;

        // Font size
        root.style.setProperty('--accessibility-font-scale', `${settings.fontSize / 100}`);

        // Contrast modes
        root.classList.remove('high-contrast', 'dark-mode');
        if (settings.contrast === 'high') {
            root.classList.add('high-contrast');
        } else if (settings.contrast === 'dark') {
            root.classList.add('dark-mode');
        }

        // Text spacing
        root.style.setProperty('--accessibility-spacing-scale', `${settings.spacing / 100}`);

        // Link highlighting
        if (settings.highlightLinks) {
            root.classList.add('highlight-links');
        } else {
            root.classList.remove('highlight-links');
        }

        // Readable font
        if (settings.readableFont) {
            root.classList.add('readable-font');
        } else {
            root.classList.remove('readable-font');
        }
    };

    const adjustFontSize = (delta: number) => {
        setSettings(prev => ({
            ...prev,
            fontSize: Math.max(80, Math.min(150, prev.fontSize + delta))
        }));
    };

    const resetSettings = () => {
        setSettings({
            fontSize: 100,
            contrast: 'normal',
            spacing: 100,
            highlightLinks: false,
            readableFont: false,
        });
    };

    return (
        <>
            <button
                className="accessibility-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="פתח תפריט נגישות"
                aria-expanded={isOpen}
            >
                <Accessibility size={24} />
            </button>

            {isOpen && (
                <div className="accessibility-toolbar" role="dialog" aria-label="תפריט נגישות">
                    <div className="accessibility-toolbar-header">
                        <h3>נגישות</h3>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="סגור תפריט נגישות"
                            className="close-btn"
                        >
                            ×
                        </button>
                    </div>

                    <div className="accessibility-controls">
                        {/* Font Size */}
                        <div className="control-group">
                            <label>גודל גופן</label>
                            <div className="control-buttons">
                                <button
                                    onClick={() => adjustFontSize(-10)}
                                    aria-label="הקטן גופן"
                                    disabled={settings.fontSize <= 80}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="control-value">{settings.fontSize}%</span>
                                <button
                                    onClick={() => adjustFontSize(10)}
                                    aria-label="הגדל גופן"
                                    disabled={settings.fontSize >= 150}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Contrast Mode */}
                        <div className="control-group">
                            <label>ניגודיות</label>
                            <div className="control-buttons-group">
                                <button
                                    className={settings.contrast === 'normal' ? 'active' : ''}
                                    onClick={() => setSettings(prev => ({ ...prev, contrast: 'normal' }))}
                                    aria-label="ניגודיות רגילה"
                                    aria-pressed={settings.contrast === 'normal'}
                                >
                                    <Sun size={16} /> רגיל
                                </button>
                                <button
                                    className={settings.contrast === 'high' ? 'active' : ''}
                                    onClick={() => setSettings(prev => ({ ...prev, contrast: 'high' }))}
                                    aria-label="ניגודיות גבוהה"
                                    aria-pressed={settings.contrast === 'high'}
                                >
                                    <Contrast size={16} /> גבוהה
                                </button>
                                <button
                                    className={settings.contrast === 'dark' ? 'active' : ''}
                                    onClick={() => setSettings(prev => ({ ...prev, contrast: 'dark' }))}
                                    aria-label="מצב כהה"
                                    aria-pressed={settings.contrast === 'dark'}
                                >
                                    <Moon size={16} /> כהה
                                </button>
                            </div>
                        </div>

                        {/* Text Spacing */}
                        <div className="control-group">
                            <label>ריווח טקסט</label>
                            <div className="control-buttons">
                                <button
                                    onClick={() => setSettings(prev => ({ ...prev, spacing: Math.max(100, prev.spacing - 10) }))}
                                    aria-label="הקטן ריווח"
                                    disabled={settings.spacing <= 100}
                                >
                                    <Minus size={16} />
                                </button>
                                <span className="control-value">{settings.spacing}%</span>
                                <button
                                    onClick={() => setSettings(prev => ({ ...prev, spacing: Math.min(150, prev.spacing + 10) }))}
                                    aria-label="הגדל ריווח"
                                    disabled={settings.spacing >= 150}
                                >
                                    <Plus size={16} />
                                </button>
                            </div>
                        </div>

                        {/* Toggle Options */}
                        <div className="control-group">
                            <label className="toggle-label">
                                <input
                                    type="checkbox"
                                    checked={settings.highlightLinks}
                                    onChange={(e) => setSettings(prev => ({ ...prev, highlightLinks: e.target.checked }))}
                                    aria-label="הדגש קישורים"
                                />
                                <span>הדגש קישורים</span>
                            </label>
                        </div>

                        <div className="control-group">
                            <label className="toggle-label">
                                <input
                                    type="checkbox"
                                    checked={settings.readableFont}
                                    onChange={(e) => setSettings(prev => ({ ...prev, readableFont: e.target.checked }))}
                                    aria-label="גופן קריא"
                                />
                                <span>גופן קריא יותר</span>
                            </label>
                        </div>

                        {/* Reset Button */}
                        <button
                            className="reset-btn"
                            onClick={resetSettings}
                            aria-label="אפס הגדרות נגישות"
                        >
                            <RotateCcw size={16} />
                            אפס הגדרות
                        </button>
                    </div>

                    <div className="accessibility-footer">
                        <a href="/accessibility-statement" onClick={() => setIsOpen(false)}>
                            הצהרת נגישות
                        </a>
                    </div>
                </div>
            )}
        </>
    );
}
