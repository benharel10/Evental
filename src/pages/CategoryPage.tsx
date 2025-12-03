import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import './CategoryPage.css';

type CategoryType = 'festivals' | 'weddings' | 'venue-design' | 'corporate';

interface CategoryData {
    title: string;
    description: string;
    image: string;
    features: string[];
    gallery: string[];
}

const categoryData: Record<CategoryType, CategoryData> = {
    festivals: {
        title: 'מסיבות ופסטיבלים',
        description: 'הפקות ענק הדורשות עוצמה, דיוק וחוויה ויזואלית בלתי נשכחת.',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop',
        features: ['מערכות Line Array מתקדמות', 'עיצוב במה ותאורה חכמה', 'מסכי LED ענקיים', 'גנרטורים וחשמל'],
        gallery: [
            'https://images.unsplash.com/photo-1533174072545-e8d4aa97edf9?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1459749411177-0473ef71607b?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    weddings: {
        title: 'חתונות בטבע',
        description: 'להפוך את היער, המדבר או הכרם לאולם אירועים יוקרתי ומרגש.',
        image: 'https://images.unsplash.com/photo-1519225448526-72997ddcb8fe?q=80&w=2070&auto=format&fit=crop',
        features: ['גרילנדות ותאורת אווירה', 'הגברה היקפית לאזור קבלת הפנים', 'תאורת רחבת ריקודים', 'עיצוב חופה'],
        gallery: [
            'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1520854221256-17451cc330e7?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    'venue-design': {
        title: 'עיצוב תאורה לאולמות',
        description: 'שדרוג מערכות תאורה קיימות והתקנת מערכות קבועות לאולמות וגני אירועים.',
        image: 'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop',
        features: ['תכנון אדריכלי של תאורה', 'מערכות שליטה ובקרה', 'התייעלות אנרגטית (LED)', 'תחזוקה שוטפת'],
        gallery: [
            'https://images.unsplash.com/photo-1505236858219-8359eb29e329?q=80&w=2162&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=2070&auto=format&fit=crop'
        ]
    },
    corporate: {
        title: 'אירועי חברה',
        description: 'פתרונות טכניים לכנסים, השקות ומסיבות חברה בסטנדרט בינלאומי.',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=2069&auto=format&fit=crop',
        features: ['הגברה לנאומים והרצאות', 'מסכי הקרנה ומולטימדיה', 'מיתוג באמצעות תאורה', 'במות ופודיומים'],
        gallery: [
            'https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1515187029135-18ee286d815b?q=80&w=2070&auto=format&fit=crop'
        ]
    }
};

interface CategoryPageProps {
    type: CategoryType;
}

export default function CategoryPage({ type }: CategoryPageProps) {
    const data = categoryData[type];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [type]);

    return (
        <div className="category-page">
            <section className="category-hero" style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${data.image})` }}>
                <div className="container">
                    <h1>{data.title}</h1>
                    <p>{data.description}</p>
                </div>
            </section>

            <section className="category-details container">
                <div className="features-list">
                    <h2>מה כולל השירות?</h2>
                    <ul>
                        {data.features.map((feature, index) => (
                            <li key={index}>
                                <CheckCircle size={20} className="icon-check" />
                                {feature}
                            </li>
                        ))}
                    </ul>
                    <Link to="/contact" className="btn-primary" style={{ marginTop: '2rem', display: 'inline-block' }}>
                        לקבלת הצעת מחיר
                    </Link>
                </div>
                <div className="category-gallery">
                    {data.gallery.map((img, index) => (
                        <img key={index} src={img} alt={`${data.title} ${index + 1}`} />
                    ))}
                </div>
            </section>
        </div>
    );
}
