import React from "react";
import ChargeHeader from "../Component/charge/ChargeHeader";
import OperatorList from "../Component/charge/OperatorList";
import ChargeForm from "../Component/charge/ChargeForm";
import FrequentNumbers from "../Component/charge/FrequentNumbers";

function Charge() {
  return (
    /* کانتینر کل صفحه: تنظیم پس‌زمینه برای حالت لایت و دارک */
    <div className="min-h-screen p-4 md:p-10 flex flex-col items-center font-[Vazirmatn] bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      
      {/* هدر بخش شارژ */}
      <ChargeHeader />

      {/* باکس اصلی فرم شارژ: اعمال استایل‌های دارک درخواستی شما */}
      <div className="w-full max-w-6xl bg-white rounded-[2rem] shadow-sm border p-6 md:p-12 transition-all duration-300
                      dark:bg-gray-900 dark:border-white dark:border-2">
        
        {/* لیست اپراتورها */}
        <OperatorList />
        
        {/* فرم ورود شماره و انتخاب مبلغ */}
        <ChargeForm />
        
        {/* بخش شماره‌های پرتکرار */}
        <FrequentNumbers />
        
      </div>
    </div>
  );
}

export default Charge;