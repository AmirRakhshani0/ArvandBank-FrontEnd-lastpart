import React from 'react';

const ContactItem = ({ icon, label, value, isLtr }) => (
  <div className="flex flex-row items-center justify-start gap-4 text-gray-600">
    <i className={`${icon} text-gray-400 w-5`}></i>
    <span className="text-sm min-w-[100px] text-right">{label}</span>
    <span className={`text-sm font-medium mr-auto ${isLtr ? 'font-sans' : ''}`} dir={isLtr ? 'ltr' : 'rtl'}>
      {value}
    </span>
  </div>
);

const ContactInfo = () => {
  return (
    <div className="w-full md:w-[40%] p-8 border-l border-gray-100 bg-gray-50/30">
      <h2 className="text-lg font-bold text-gray-800 mb-8 text-right">راه‌های ارتباط با ما</h2>
      
      <div className="space-y-6 mb-8">
        <ContactItem icon="fa-solid fa-phone-flip" label="شماره تماس" value="۰۲۱-۱۲۳۴۵۶۷۸" isLtr />
        <ContactItem icon="fa-solid fa-print" label="دورنگار" value="۰۲۱-۱۲۳۴۵۶۷۸" isLtr />
        <ContactItem icon="fa-regular fa-comment-dots" label="پیامک" value="۱۰۰۰۰۲۷۲۷" isLtr />
        <ContactItem icon="fa-regular fa-envelope" label="ایمیل" value="support@arvand.ir" />
        
        <div className="flex flex-row items-start justify-start gap-4 text-gray-600">
          <i className="fa-solid fa-location-dot text-gray-400 mt-1 w-5"></i>
          <span className="text-sm min-w-[100px] text-right">نشانی</span>
          <p className="text-xs leading-6 text-right mr-auto">
            تهران، خیابان بهشتی، خیابان میرعماد، کوچه ۱۱، پلاک ۵
          </p>
        </div>
      </div>

 {/* Map Section */}
<div className="rounded-2xl overflow-hidden border border-gray-200 h-64 relative shadow-sm">
  <iframe
    title="موقعیت آموزشکده فنی پسران نیشابور"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3226.4715694264!2d58.82520641175655!3d36.24608347231495!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3f6db5d5a1ca30f9%3A0x2d6eeae51c4d5c4c!2z2K_Yp9mG2LTar9mHINmB2YbbjCDZvNiz2LHYp9mGINmG24zYtNin2KjZiNix!5e0!3m2!1sfa!2sir!4v1700000000000!5m2!1sfa!2sir"
    width="100%"
    height="100%"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>
    </div>
  );
};

export default ContactInfo;