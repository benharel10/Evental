import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// Types
export interface RentalItem {
    id: number;
    name: string;
    category: string;
    price: number;
    image: string;
    specs: string[];
}

export interface MediaItem {
    type: 'image' | 'video';
    url: string;
}

export interface PortfolioItem {
    id: number;
    title: string;
    category: string;
    image: string; // Main thumbnail
    gallery: MediaItem[]; // Full gallery
    tags: string[];
    description: string;
}

// Initial Data
const initialRentalItems: RentalItem[] = [
    {
        id: 1,
        name: 'רמקול מוגבר JBL EON615',
        category: 'sound',
        price: 250,
        image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=2070&auto=format&fit=crop',
        specs: ['1000W עוצמה', 'בלוטוס מובנה', 'קל משקל']
    },
    {
        id: 2,
        name: 'מיקרופון אלחוטי Shure SM58',
        category: 'sound',
        price: 150,
        image: 'https://images.unsplash.com/photo-1558742569-fe6d39d05837?q=80&w=1974&auto=format&fit=crop',
        specs: ['טווח קליטה 50 מטר', 'סאונד נקי', 'כולל סטנד']
    },
    {
        id: 3,
        name: 'פנס חכם Moving Head',
        category: 'lighting',
        price: 300,
        image: 'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=2069&auto=format&fit=crop',
        specs: ['צבעים מתחלפים', 'שליטת DMX', 'אפקטים מובנים']
    },
    {
        id: 4,
        name: 'מכונת עשן 1500W',
        category: 'effects',
        price: 200,
        image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
        specs: ['כולל נוזל', 'שלט אלחוטי', 'חימום מהיר']
    },
    {
        id: 5,
        name: 'פלטת DJ Pioneer CDJ-3000',
        category: 'sound',
        price: 800,
        image: 'https://images.unsplash.com/photo-1571974599782-87624638275e?q=80&w=2062&auto=format&fit=crop',
        specs: ['הדגם המוביל בעולם', 'מסך מגע גדול', 'ביצועים מהירים']
    },
    {
        id: 6,
        name: 'מיקסר DJM-900 Nexus 2',
        category: 'sound',
        price: 600,
        image: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?q=80&w=2070&auto=format&fit=crop',
        specs: ['4 ערוצים', 'אפקטים מתקדמים', 'כרטיס קול מובנה']
    },
    {
        id: 7,
        name: 'סט DJ מלא: 2x CDJ-3000 + DJM-900',
        category: 'sound',
        price: 2000,
        image: 'https://images.unsplash.com/photo-1571974599782-87624638275e?q=80&w=2062&auto=format&fit=crop',
        specs: ['הסטנדרט העולמי', '2 נגנים + מיקסר', 'כולל קייסים וכבלים']
    }
];

const initialPortfolioItems: PortfolioItem[] = [
    {
        id: 1,
        title: 'פסטיבל המדבר 2024',
        category: 'festivals',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2070&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=2070&auto=format&fit=crop' }
        ],
        tags: ['פסטיבל', 'במה', 'לייזרים'],
        description: 'הפקה מדברית עוצרת נשימה עם 3 במות, מערכות סאונד L-Acoustics ותאורה ממוחשבת.'
    },
    {
        id: 2,
        title: 'חתונת היער - נועה ודני',
        category: 'weddings',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1519225448526-72997ddcb8fe?q=80&w=2070&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop' }
        ],
        tags: ['חתונה', 'יער', 'גרילנדות'],
        description: 'עיצוב תאורה רומנטי ביער בן שמן, כולל תאורת שטיפה לעצים וגרילנדות פחם.'
    },
    {
        id: 3,
        title: 'כנס Tech Innovators',
        category: 'corporate',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop' }
        ],
        tags: ['כנס', 'מסכים', 'הגברה'],
        description: 'כנס טכנולוגי בינלאומי בגני התערוכה. מסכי LED ענקיים והגברה מדויקת לנאומים.'
    },
    {
        id: 4,
        title: 'מסיבת חברה - Playtika',
        category: 'corporate',
        image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop' }
        ],
        tags: ['מסיבה', 'הופעה', 'תאורה'],
        description: 'מסיבת חברה מושקעת עם הופעה חיה ותאורת מועדון מתקדמת.'
    },
    {
        id: 5,
        title: 'עיצוב אולם "האחוזה"',
        category: 'venue-design',
        image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop',
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2162&auto=format&fit=crop' }
        ],
        tags: ['אולם', 'התקנה קבועה', 'LED'],
        description: 'שדרוג מערכת התאורה הקבועה באולם, כולל מערכת שליטה ממוחשבת ופנסי LED חסכוניים.'
    },
    {
        id: 6,
        title: 'Rave in the Cave',
        category: 'festivals',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
        gallery: [
            { type: 'image', url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop' },
            { type: 'image', url: 'https://images.unsplash.com/photo-1459749411177-0473ef71607b?q=80&w=2070&auto=format&fit=crop' }
        ],
        tags: ['מסיבה', 'מערה', 'אנדרגראונד'],
        description: 'מסיבת טכנו במערה טבעית. אתגר אקוסטי ופתרונות תאורה יצירתיים.'
    }
];

interface DataContextType {
    rentalItems: RentalItem[];
    portfolioItems: PortfolioItem[];
    addRentalItem: (item: Omit<RentalItem, 'id'>) => void;
    addPortfolioItem: (item: Omit<PortfolioItem, 'id'>) => void;
    deleteRentalItem: (id: number) => void;
    updateRentalItem: (item: RentalItem) => void;
    deletePortfolioItem: (id: number) => void;
    updatePortfolioItem: (item: PortfolioItem) => void;
    isAdmin: boolean;
    login: (password: string) => boolean;
    logout: () => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
    const [rentalItems, setRentalItems] = useState<RentalItem[]>(() => {
        const saved = localStorage.getItem('rentalItems');
        return saved ? JSON.parse(saved) : initialRentalItems;
    });

    const [portfolioItems, setPortfolioItems] = useState<PortfolioItem[]>(() => {
        const saved = localStorage.getItem('portfolioItems');
        return saved ? JSON.parse(saved) : initialPortfolioItems;
    });

    const [isAdmin, setIsAdmin] = useState(() => {
        return localStorage.getItem('isAdmin') === 'true';
    });

    // Save to localStorage on change
    useEffect(() => {
        localStorage.setItem('rentalItems', JSON.stringify(rentalItems));
    }, [rentalItems]);

    useEffect(() => {
        localStorage.setItem('portfolioItems', JSON.stringify(portfolioItems));
    }, [portfolioItems]);

    const addRentalItem = (item: Omit<RentalItem, 'id'>) => {
        const newItem = { ...item, id: Date.now() };
        setRentalItems(prev => [...prev, newItem]);
    };

    const addPortfolioItem = (item: Omit<PortfolioItem, 'id'>) => {
        const newItem = { ...item, id: Date.now() };
        setPortfolioItems(prev => [...prev, newItem]);
    };

    const login = (password: string) => {
        if (password === 'admin123') {
            setIsAdmin(true);
            localStorage.setItem('isAdmin', 'true');
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAdmin(false);
        localStorage.removeItem('isAdmin');
    };

    const deleteRentalItem = (id: number) => {
        setRentalItems(prev => prev.filter(item => item.id !== id));
    };

    const updateRentalItem = (updatedItem: RentalItem) => {
        setRentalItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    };

    const deletePortfolioItem = (id: number) => {
        setPortfolioItems(prev => prev.filter(item => item.id !== id));
    };

    const updatePortfolioItem = (updatedItem: PortfolioItem) => {
        setPortfolioItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    };

    return (
        <DataContext.Provider value={{
            rentalItems,
            portfolioItems,
            addRentalItem,
            addPortfolioItem,
            deleteRentalItem,
            updateRentalItem,
            deletePortfolioItem,
            updatePortfolioItem,
            isAdmin,
            login,
            logout
        }}>
            {children}
        </DataContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useData() {
    const context = useContext(DataContext);
    if (context === undefined) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}
