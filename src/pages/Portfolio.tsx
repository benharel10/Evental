import { useState } from 'react';
import { X, Trash2, Pencil } from 'lucide-react';
import { useData, type PortfolioItem } from '../context/DataContext';
import EditPortfolioModal from '../components/EditPortfolioModal';
import './Portfolio.css';

export default function Portfolio() {
    const { portfolioItems, isAdmin, deletePortfolioItem } = useData();
    const [filter, setFilter] = useState('all');
    const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
    const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

    const filteredItems = filter === 'all'
        ? portfolioItems
        : portfolioItems.filter(item => item.category === filter);

    const handleDelete = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        if (window.confirm('האם אתה בטוח שברצונך למחוק פרויקט זה?')) {
            deletePortfolioItem(id);
        }
    };

    const handleEdit = (e: React.MouseEvent, item: PortfolioItem) => {
        e.stopPropagation();
        setEditingItem(item);
    };

    return (
        <div className="portfolio-page container">
            <div className="portfolio-header">
                <h1>תיק עבודות</h1>
                <p>הצצה לפרויקטים נבחרים שלנו</p>
            </div>

            <div className="filters">
                <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>הכל</button>
                <button className={filter === 'festivals' ? 'active' : ''} onClick={() => setFilter('festivals')}>פסטיבלים</button>
                <button className={filter === 'weddings' ? 'active' : ''} onClick={() => setFilter('weddings')}>חתונות</button>
                <button className={filter === 'corporate' ? 'active' : ''} onClick={() => setFilter('corporate')}>אירועי חברה</button>
                <button className={filter === 'venue-design' ? 'active' : ''} onClick={() => setFilter('venue-design')}>עיצוב אולמות</button>
            </div>

            <div className="portfolio-grid">
                {filteredItems.map(item => (
                    <div key={item.id} className="portfolio-item" onClick={() => setSelectedItem(item)}>
                        <img src={item.image} alt={item.title} />
                        {isAdmin && (
                            <>
                                <button
                                    className="edit-btn-admin"
                                    onClick={(e) => handleEdit(e, item)}
                                    title="ערוך פרויקט"
                                >
                                    <Pencil size={16} />
                                </button>
                                <button
                                    className="delete-btn-admin"
                                    onClick={(e) => handleDelete(e, item.id)}
                                    title="מחק פרויקט"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </>
                        )}
                        <div className="item-overlay">
                            <h3>{item.title}</h3>
                            <div className="tags">
                                {item.tags.map(tag => <span key={tag}>#{tag}</span>)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {editingItem && (
                <EditPortfolioModal
                    item={editingItem}
                    onClose={() => setEditingItem(null)}
                />
            )}

            {selectedItem && (
                <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setSelectedItem(null)}><X /></button>

                        <div className="modal-header">
                            <h2>{selectedItem.title}</h2>
                            <p className="modal-description">{selectedItem.description}</p>
                            <div className="tags">
                                {selectedItem.tags.map(tag => <span key={tag}>#{tag}</span>)}
                            </div>
                        </div>

                        <div className="modal-gallery">
                            {/* Show gallery if available, otherwise fallback to main image */}
                            {selectedItem.gallery && selectedItem.gallery.length > 0 ? (
                                selectedItem.gallery.map((media, index) => (
                                    <div key={index} className="gallery-item">
                                        {media.type === 'image' ? (
                                            <img src={media.url} alt={`${selectedItem.title} ${index + 1}`} />
                                        ) : (
                                            <video src={media.url} controls />
                                        )}
                                    </div>
                                ))
                            ) : (
                                <div className="gallery-item">
                                    <img src={selectedItem.image} alt={selectedItem.title} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
