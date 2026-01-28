import React from 'react';
import ContactInfo from '../Component/ContactUs/ContactInfo';
import TicketForm from '../Component/ContactUs/TicketForm';

const ContactUsPage = () => {
  return (
    <main className="min-h-screen p-4 md:p-8 transition-colors duration-300" dir="rtl">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex items-center justify-start gap-3 mb-8 text-indigo-900 dark:text-white">
          <div className="bg-indigo-50 dark:bg-gray-700 p-2 rounded-lg border dark:border-white">
            <i className="fa-solid fa-headset text-2xl"></i>
          </div>
          <h1 className="text-xl font-bold tracking-tight">ارتباط با ما</h1>
        </div>

        {/* Content Wrapper */}
        <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-white dark:border-2 shadow-xl shadow-gray-200/50 dark:shadow-none overflow-hidden flex flex-col md:flex-row-reverse transition-all">
          <ContactInfo />
          <TicketForm />
        </div>

      </div>
    </main>
  );
};

export default ContactUsPage;