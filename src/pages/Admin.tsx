import { useState } from 'react';
import { useData, type MediaItem } from '../context/DataContext';
import { Upload, Plus, Lock, X } from 'lucide-react';
import './Admin.css';

export default function Admin() {
    const { isAdmin, login, logout, addRentalItem, addPortfolioItem } = useData();
    const [password, setPassword] = useState('');
    const [activeTab, setActiveTab] = useState<'rental' | 'portfolio'>('rental');

    // Rental Form State
    const [rentalForm, setRentalForm] = useState({
        name: '',
        category: 'sound',
        price: '',
        image: '',
        specs: ''
    });

    // Portfolio Form State
    const [portfolioForm, setPortfolioForm] = useState<{
        title: string;
        category: string;
        image: string;
        tags: string;
        description: string;
        gallery: MediaItem[];
    }>({
        title: '',
        category: 'festivals',
        image: '',
        tags: '',
        description: '',
        gallery: []
    });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!login(password)) {
            alert('סיסמה שגויה');
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'rental' | 'portfolio') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (type === 'rental') {
                    setRentalForm(prev => ({ ...prev, image: reader.result as string }));
                } else {
                    setPortfolioForm(prev => ({ ...prev, image: reader.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handlePortfolioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            Array.from(files).forEach(file => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    const type = file.type.startsWith('video') ? 'video' : 'image';
                    setPortfolioForm(prev => ({
                        ...prev,
                        gallery: [...prev.gallery, { type, url: reader.result as string }]
                    }));
                };
                reader.readAsDataURL(file);
            });
        }
    };

    const submitRental = (e: React.FormEvent) => {
        e.preventDefault();
        addRentalItem({
            name: rentalForm.name,
            category: rentalForm.category,
            price: Number(rentalForm.price),
            image: rentalForm.image || 'https://via.placeholder.com/400',
            specs: rentalForm.specs.split(',').map(s => s.trim())
        });
        alert('מוצר נוסף בהצלחה!');
        setRentalForm({ name: '', category: 'sound', price: '', image: '', specs: '' });
    };

    const submitPortfolio = (e: React.FormEvent) => {
        e.preventDefault();
        // Use the first gallery image as the main image if not set
        const mainImage = portfolioForm.image || (portfolioForm.gallery.length > 0 ? portfolioForm.gallery[0].url : 'https://via.placeholder.com/400');

        addPortfolioItem({
            title: portfolioForm.title,
            category: portfolioForm.category,
            image: mainImage,
            gallery: portfolioForm.gallery,
            tags: portfolioForm.tags.split(',').map(t => t.trim()),
            description: portfolioForm.description
        });
        alert('פרויקט נוסף בהצלחה!');
        setPortfolioForm({ title: '', category: 'festivals', image: '', tags: '', description: '', gallery: [] });
    };

    if (!isAdmin) {
        return (
            <div className="admin-login container">
                <div className="login-card">
                    <Lock size={48} className="lock-icon" />
                    <h2>כניסת מנהל</h2>
                    <form onSubmit={handleLogin}>
                        <input
                            type="password"
                            placeholder="סיסמה"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                        <button type="submit" className="btn-primary">התחבר</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-page container">
            <div className="admin-header">
                <h1>ניהול תוכן</h1>
                <button onClick={logout} className="btn-outline">התנתק</button>
            </div>

            <div className="admin-tabs">
                <button
                    className={activeTab === 'rental' ? 'active' : ''}
                    onClick={() => setActiveTab('rental')}
                >
                    הוספת ציוד להשכרה
                </button>
                <button
                    className={activeTab === 'portfolio' ? 'active' : ''}
                    onClick={() => setActiveTab('portfolio')}
                >
                    הוספת פרויקט לתיק עבודות
                </button>
            </div>

            <div className="admin-content">
                {activeTab === 'rental' ? (
                    <form onSubmit={submitRental} className="admin-form">
                        <h3>פרטי המוצר</h3>
                        <input
                            type="text"
                            placeholder="שם המוצר"
                            value={rentalForm.name}
                            onChange={e => setRentalForm({ ...rentalForm, name: e.target.value })}
                            required
                        />
                        <select
                            value={rentalForm.category}
                            onChange={e => setRentalForm({ ...rentalForm, category: e.target.value })}
                        >
                            <option value="sound">סאונד</option>
                            <option value="lighting">תאורה</option>
                            <option value="effects">אפקטים</option>
                        </select>
                        <input
                            type="number"
                            placeholder="מחיר ליום (₪)"
                            value={rentalForm.price}
                            onChange={e => setRentalForm({ ...rentalForm, price: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="מפרט טכני (מופרד בפסיקים)"
                            value={rentalForm.specs}
                            onChange={e => setRentalForm({ ...rentalForm, specs: e.target.value })}
                        />

                        <div className="file-upload">
                            <label>
                                <Upload size={20} />
                                <span>{rentalForm.image ? 'תמונה נבחרה' : 'העלה תמונה'}</span>
                                <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'rental')} />
                            </label>
                            {rentalForm.image && <img src={rentalForm.image} alt="Preview" className="preview-img" />}
                        </div>

                        <button type="submit" className="btn-primary">
                            <Plus size={18} /> הוסף מוצר
                        </button>
                    </form>
                ) : (
                    <form onSubmit={submitPortfolio} className="admin-form">
                        <h3>פרטי הפרויקט</h3>
                        <input
                            type="text"
                            placeholder="כותרת הפרויקט"
                            value={portfolioForm.title}
                            onChange={e => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                            required
                        />
                        <select
                            value={portfolioForm.category}
                            onChange={e => setPortfolioForm({ ...portfolioForm, category: e.target.value })}
                        >
                            <option value="festivals">פסטיבלים</option>
                            <option value="weddings">חתונות</option>
                            <option value="corporate">אירועי חברה</option>
                            <option value="venue-design">עיצוב אולמות</option>
                        </select>
                        <textarea
                            placeholder="תיאור הפרויקט"
                            value={portfolioForm.description}
                            onChange={e => setPortfolioForm({ ...portfolioForm, description: e.target.value })}
                            required
                        />
                        <input
                            type="text"
                            placeholder="תגיות (מופרד בפסיקים)"
                            value={portfolioForm.tags}
                            onChange={e => setPortfolioForm({ ...portfolioForm, tags: e.target.value })}
                        />

                        <div className="file-upload">
                            <label>
                                <Upload size={20} />
                                <span>העלה תמונות/וידאו לגלריה</span>
                                <input
                                    type="file"
                                    accept="image/*,video/*"
                                    multiple
                                    onChange={handlePortfolioUpload}
                                />
                            </label>
                            <div className="gallery-preview">
                                {portfolioForm.gallery.map((item, index) => (
                                    <div key={index} className="preview-item">
                                        {item.type === 'image' ? (
                                            <img src={item.url} alt="Preview" />
                                        ) : (
                                            <video src={item.url} />
                                        )}
                                        <button
                                            type="button"
                                            className="remove-btn"
                                            onClick={() => setPortfolioForm(prev => ({
                                                ...prev,
                                                gallery: prev.gallery.filter((_, i) => i !== index)
                                            }))}
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button type="submit" className="btn-primary">
                            <Plus size={18} /> הוסף פרויקט
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
