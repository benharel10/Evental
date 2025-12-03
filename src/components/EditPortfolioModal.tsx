import { useState } from 'react';
import { X } from 'lucide-react';
import { type PortfolioItem, useData } from '../context/DataContext';
import './EditModal.css';

interface EditPortfolioModalProps {
    item: PortfolioItem;
    onClose: () => void;
}

export default function EditPortfolioModal({ item, onClose }: EditPortfolioModalProps) {
    const { updatePortfolioItem } = useData();
    const [formData, setFormData] = useState<PortfolioItem>(item);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updatePortfolioItem(formData);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content edit-modal" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}><X /></button>
                <h2>עריכת פרויקט</h2>
                <form onSubmit={handleSubmit} className="edit-form">
                    <div className="form-group">
                        <label>שם הפרויקט</label>
                        <input
                            type="text"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>קטגוריה</label>
                        <select
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="festivals">פסטיבלים</option>
                            <option value="weddings">חתונות</option>
                            <option value="corporate">אירועי חברה</option>
                            <option value="venue-design">עיצוב אולמות</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>תמונה ראשית (URL)</label>
                        <input
                            type="text"
                            value={formData.image}
                            onChange={e => setFormData({ ...formData, image: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>תיאור</label>
                        <textarea
                            value={formData.description}
                            onChange={e => setFormData({ ...formData, description: e.target.value })}
                            rows={4}
                        />
                    </div>
                    <div className="form-group">
                        <label>תגיות (מופרד בפסיקים)</label>
                        <input
                            type="text"
                            value={formData.tags.join(', ')}
                            onChange={e => setFormData({ ...formData, tags: e.target.value.split(',').map(s => s.trim()) })}
                        />
                    </div>
                    <button type="submit" className="btn-primary">שמור שינויים</button>
                </form>
            </div>
        </div>
    );
}
