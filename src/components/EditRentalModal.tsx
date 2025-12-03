import { useState } from 'react';
import { X } from 'lucide-react';
import { type RentalItem, useData } from '../context/DataContext';
import './EditModal.css';

interface EditRentalModalProps {
    item: RentalItem;
    onClose: () => void;
}

export default function EditRentalModal({ item, onClose }: EditRentalModalProps) {
    const { updateRentalItem } = useData();
    const [formData, setFormData] = useState<RentalItem>(item);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateRentalItem(formData);
        onClose();
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content edit-modal" onClick={e => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}><X /></button>
                <h2>עריכת מוצר</h2>
                <form onSubmit={handleSubmit} className="edit-form">
                    <div className="form-group">
                        <label>שם המוצר</label>
                        <input
                            type="text"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>קטגוריה</label>
                        <select
                            value={formData.category}
                            onChange={e => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option value="sound">הגברה</option>
                            <option value="lighting">תאורה</option>
                            <option value="effects">אפקטים</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>מחיר ליום (₪)</label>
                        <input
                            type="number"
                            value={formData.price}
                            onChange={e => setFormData({ ...formData, price: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>תמונה (URL)</label>
                        <input
                            type="text"
                            value={formData.image}
                            onChange={e => setFormData({ ...formData, image: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>מפרט (מופרד בפסיקים)</label>
                        <textarea
                            value={formData.specs.join(', ')}
                            onChange={e => setFormData({ ...formData, specs: e.target.value.split(',').map(s => s.trim()) })}
                            rows={3}
                        />
                    </div>
                    <button type="submit" className="btn-primary">שמור שינויים</button>
                </form>
            </div>
        </div>
    );
}
