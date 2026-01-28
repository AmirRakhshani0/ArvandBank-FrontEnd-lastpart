import React, { useState } from "react";
import BillType from "./BillType";
import MyBills from "./MyBills";

export default function BillForm() {
  // این استیت مشخص می‌کند کدام تب فعال است: 'phone', 'service', 'fine'
  const [activeTab, setActiveTab] = useState('phone');

  return (
    <div className="m-0 p-0 box-border flex justify-center items-center min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <div className="dark:bg-gray-900 dark:border-white dark:shadow-2xl w-full max-w-4xl bg-white p-10 rounded-3xl shadow-sm border border-transparent dark:border-2">
        {/* پاس دادن استیت و تابع تغییر دهنده آن به کامپوننت دکمه‌ها */}
        <BillType activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* پاس دادن نوع تب فعال به لیست قبض‌ها برای فیلتر کردن */}
        <MyBills activeTab={activeTab} />
      </div>
    </div>
  );
}