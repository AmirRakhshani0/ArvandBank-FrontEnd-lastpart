import React, { useState } from 'react';
import Sidebar from '../Component/Notification/Sidebar';
import NotificationRow from '../Component/Notification/NotificationRow';
import AlertBox from '../Component/Notification/AlertBox';

const NotificationPage = () => {
  const [activeTab, setActiveTab] = useState(1);

  const renderContent = () => {
    switch (activeTab) {
      case 1:
        return (
          <>
            <NotificationRow title="ورود دستگاه جدید" initialChecked={true} />
            <NotificationRow title="ورود به نت بانک" initialChecked={false} />
            <NotificationRow title="ورود به پنل تنظیمات" initialChecked={true} />
            <NotificationRow title="ورود به شعبه" initialChecked={false} />
          </>
        );
      case 2:
        return (
          <>
            <NotificationRow title="تراکنش‌های مبالغ بالا" initialChecked={true} />
            <NotificationRow title="واریز حقوق و پاداش" initialChecked={true} />
            <NotificationRow title="پرداخت قبوض خدماتی" initialChecked={false} />
            <NotificationRow title="خرید از پوز (POS)" initialChecked={false} />
          </>
        );
      case 3:
        return (
          <>
            <NotificationRow title="پاسخ به تیکت پشتیبانی" initialChecked={true} />
            <NotificationRow title="تغییر رمز عبور" initialChecked={true} />
            <NotificationRow title="ورود به گفتگو (چت)" initialChecked={false} />
            <NotificationRow title="پیام‌های سیستمی" initialChecked={true} />
          </>
        );
      case 4:
        return (
          <>
            <NotificationRow title="یادآوری سررسید اقساط" initialChecked={true} />
            <NotificationRow title="تایید درخواست تسهیلات" initialChecked={true} />
            <NotificationRow title="برداشت خودکار قسط" initialChecked={true} />
            <NotificationRow title="تغییر امتیاز خوش‌حسابی" initialChecked={false} />
          </>
        );
      default: return null;
    }
  };

  return (
    <div className="p-4 md:p-8 min-h-screen transition-colors duration-300" dir="rtl" style={{ fontFamily: 'Vazirmatn, sans-serif' }}>
      <div className="max-w-5xl mx-auto bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-white dark:border-2 overflow-hidden transition-all">
        
        {/* Header */}
        <div className="p-6 flex justify-between items-center border-b border-gray-50 dark:border-white/20">
          <div className="flex items-center gap-2 text-[#2d3748] dark:text-white">
            <span className="text-xl font-bold">مدیریت اعلان</span>
          </div>
        </div>

        {/* Alert Box Component */}
        <AlertBox />

        <div className="flex flex-col md:flex-row">
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

          <div className="w-full md:w-3/4 p-8 space-y-12">
            <div className="min-h-[350px] space-y-12 transition-all">
              {renderContent()}
            </div>

            <div className="flex justify-center pt-8 border-t border-gray-50 dark:border-white/20">
              <button className="w-full md:w-auto bg-[#5677ff] dark:bg-gray-700 hover:bg-blue-700 dark:hover:bg-gray-600 text-white font-bold py-3 px-20 rounded-xl transition-all active:scale-95 shadow-lg dark:border-white dark:border-2">
                ذخیره تنظیمات
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationPage;