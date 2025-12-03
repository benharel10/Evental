import { useState } from 'react';
import { Download, ShoppingCart, X, Trash2, Plus, Minus, Pencil } from 'lucide-react';
import { useData, type RentalItem } from '../context/DataContext';
import EditRentalModal from '../components/EditRentalModal';
import './Rental.css';

interface CartItem {
    item: RentalItem;
    quantity: number;
}

export default function Rental() {
    const { rentalItems, isAdmin, deleteRentalItem } = useData();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [addedIds, setAddedIds] = useState<number[]>([]);
    const [editingItem, setEditingItem] = useState<RentalItem | null>(null);

    const addToCart = (item: RentalItem) => {
        setCart(prev => {
            const existing = prev.find(i => i.item.id === item.id);
            if (existing) {
                return prev.map(i => i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { item, quantity: 1 }];
        });

        // Show feedback
        setAddedIds(prev => [...prev, item.id]);
        setTimeout(() => {
            setAddedIds(prev => prev.filter(id => id !== item.id));
        }, 2000);
    };

    const removeFromCart = (id: number) => {
        setCart(prev => prev.filter(i => i.item.id !== id));
    };

    const updateQuantity = (id: number, delta: number) => {
        setCart(prev => prev.map(i => {
            if (i.item.id === id) {
                const newQty = i.quantity + delta;
                return newQty > 0 ? { ...i, quantity: newQty } : i;
            }
            return i;
        }));
    };

    const handleDelete = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        if (window.confirm('האם אתה בטוח שברצונך למחוק פריט זה?')) {
            deleteRentalItem(id);
        }
    };

    const handleEdit = (e: React.MouseEvent, item: RentalItem) => {
        e.stopPropagation();
        setEditingItem(item);
    };

    const totalItems = cart.reduce((acc, curr) => acc + curr.quantity, 0);
    const totalPrice = cart.reduce((acc, curr) => acc + (curr.item.price * curr.quantity), 0);

    const handleCheckout = (e: React.FormEvent) => {
        e.preventDefault();
        const summary = cart.map(i => `- ${i.item.name} (x${i.quantity})`).join('\n');
        alert(`הבקשה נשלחה בהצלחה!\n\nפרטי ההזמנה:\n${summary}\n\nניצור איתך קשר בהקדם.`);
        setCart([]);
        setIsCartOpen(false);
    };

    return (
        <div className="rental-page container">
            <div className="rental-header">
                <h1>השכרת ציוד</h1>
                <p>ציוד מקצועי לאיסוף עצמי - פשוט, מהיר ואיכותי.</p>
                <button className="btn-outline">
                    <Download size={18} /> הורד מחירון מלא (PDF)
                </button>
            </div>

            <div className="rental-grid">
                {rentalItems.map(item => (
                    <div key={item.id} className="rental-card">
                        <div className="card-image">
                            <img src={item.image} alt={item.name} />
                            <span className="price-tag">₪{item.price} / יום</span>
                            {isAdmin && (
                                <>
                                    <button
                                        className="edit-btn-admin"
                                        onClick={(e) => handleEdit(e, item)}
                                        title="ערוך פריט"
                                    >
                                        <Pencil size={16} />
                                    </button>
                                    <button
                                        className="delete-btn-admin"
                                        onClick={(e) => handleDelete(e, item.id)}
                                        title="מחק פריט"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </>
                            )}
                        </div>
                        <div className="card-content">
                            <h3>{item.name}</h3>
                            <ul className="specs-list">
                                {item.specs.map((spec, i) => <li key={i}>{spec}</li>)}
                            </ul>
                            <button
                                className={`btn-primary full-width ${addedIds.includes(item.id) ? 'btn-success' : ''}`}
                                onClick={() => addToCart(item)}
                                style={addedIds.includes(item.id) ? { backgroundColor: '#10b981', borderColor: '#10b981' } : {}}
                            >
                                {addedIds.includes(item.id) ? 'נוסף לסל!' : 'הוסף להזמנה'}
                                {!addedIds.includes(item.id) && <ShoppingCart size={18} />}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {editingItem && (
                <EditRentalModal
                    item={editingItem}
                    onClose={() => setEditingItem(null)}
                />
            )}

            {/* Floating Cart Button */}
            {totalItems > 0 && (
                <button className="cart-floating-btn" onClick={() => setIsCartOpen(true)}>
                    <ShoppingCart size={24} />
                    <span className="cart-badge">{totalItems}</span>
                </button>
            )}

            {/* Cart Drawer & Form */}
            <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
                <div className="cart-drawer" onClick={e => e.stopPropagation()}>
                    <div className="cart-header">
                        <h2>סל השכרה</h2>
                        <button className="close-cart" onClick={() => setIsCartOpen(false)}>
                            <X size={24} />
                        </button>
                    </div>

                    <div className="cart-items">
                        {cart.length === 0 ? (
                            <p style={{ textAlign: 'center', color: '#999', marginTop: '2rem' }}>הסל ריק</p>
                        ) : (
                            <>
                                <div className="cart-items-list">
                                    {cart.map(({ item, quantity }) => (
                                        <div key={item.id} className="cart-item">
                                            <img src={item.image} alt={item.name} />
                                            <div className="cart-item-details">
                                                <h4>{item.name}</h4>
                                                <div className="cart-item-price">₪{item.price} ליום</div>
                                                <div className="cart-controls">
                                                    <button className="qty-btn" onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                                                    <span>{quantity}</span>
                                                    <button className="qty-btn" onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="cart-summary-section">
                                    <div className="cart-total">
                                        <span>סה"כ להשכרה יומית:</span>
                                        <span>₪{totalPrice}</span>
                                    </div>

                                    <form className="cart-form" onSubmit={handleCheckout}>
                                        <h3>בדיקת זמינות והזמנה</h3>
                                        <input type="text" placeholder="שם מלא" required />
                                        <input type="tel" placeholder="טלפון" required />
                                        <input type="email" placeholder="אימייל" required />
                                        <input type="date" placeholder="תאריך אירוע" required />
                                        <textarea rows={2} placeholder="הערות נוספות (מיקום, שעות...)"></textarea>
                                        <button type="submit" className="btn-primary">
                                            שלח בקשה לבדיקת זמינות
                                        </button>
                                    </form>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
