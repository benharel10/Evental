import emailjs from '@emailjs/browser';

// זמני - יש להחליף במפתחות האמיתיים שלך מ-EmailJS
// 1. הירשם בחינם באתר https://www.emailjs.com/
// 2. צור Service (למשל Gmail)
// 3. צור Template
// 4. העתק את ה-Service ID, Template ID, ו-Public Key לכאן

const SERVICE_ID = 'YOUR_SERVICE_ID';
const TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const PUBLIC_KEY = 'YOUR_PUBLIC_KEY';

export const sendEmail = async (templateParams: Record<string, unknown>) => {
    try {
        // בודק אם אנחנו במצב "דמו" ללא מפתחות אמיתיים
        if (SERVICE_ID === 'YOUR_SERVICE_ID') {
            console.warn('EmailJS keys are missing. Simulating success.');
            return new Promise((resolve) => setTimeout(resolve, 1000));
        }

        const response = await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
        return response;
    } catch (error) {
        console.error('FAILED...', error);
        throw error;
    }
};
