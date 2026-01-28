import React from 'react';

const ContactItem = ({ icon, label, value, isLtr }) => (
  <div className="flex flex-row items-center justify-start gap-4 text-gray-600 dark:text-gray-200">
    <i className={`${icon} text-gray-400 dark:text-white w-5`}></i>
    <span className="text-sm min-w-[100px] text-right font-bold">{label}</span>
    <span className={`text-sm font-medium mr-auto ${isLtr ? 'font-sans' : ''}`} dir={isLtr ? 'ltr' : 'rtl'}>
      {value}
    </span>
  </div>
);

const ContactInfo = () => {
  return (
    <div className="w-full md:w-[40%] p-8 border-l border-gray-100 dark:border-white/20 bg-gray-50/30 dark:bg-gray-800 transition-colors">
      <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-8 text-right">راه‌های ارتباط با ما</h2>
      
      <div className="space-y-6 mb-8">
        <ContactItem icon="fa-solid fa-phone-flip" label="شماره تماس" value="۰۲۱-۱۲۳۴۵۶۷۸" isLtr />
        <ContactItem icon="fa-solid fa-print" label="دورنگار" value="۰۲۱-۱۲۳۴۵۶۷۸" isLtr />
        <ContactItem icon="fa-regular fa-comment-dots" label="پیامک" value="۱۰۰۰۰۲۷۲۷" isLtr />
        <ContactItem icon="fa-regular fa-envelope" label="ایمیل" value="support@arvand.ir" />
        
        <div className="flex flex-row items-start justify-start gap-4 text-gray-600 dark:text-gray-200">
          <i className="fa-solid fa-location-dot text-gray-400 dark:text-white mt-1 w-5"></i>
          <span className="text-sm min-w-[100px] text-right font-bold">نشانی</span>
          <p className="text-xs leading-6 text-right mr-auto">
            تهران، خیابان بهشتی، خیابان میرعماد، کوچه ۱۱، پلاک ۵
          </p>
        </div>
      </div>

      {/* Map Section */}
      <div className="rounded-2xl overflow-hidden border border-gray-200 dark:border-white dark:border-2 h-64 relative shadow-sm">
        <iframe
          title="موقعیت"
          src="https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d1000!2d51.42!3d35.73!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sfa!2sir!4v123456789"
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'contrast(1.2) opacity(0.9)' }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactInfo;