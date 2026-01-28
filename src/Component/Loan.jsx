import React, { useState, useEffect } from 'react';

const Loan = () => {
  const [activeTab, setActiveTab] = useState('housing');
  const [animatedOffset, setAnimatedOffset] = useState(282.6);

  // داده‌های وام با رنگ‌های سنگین و رسمی
  const loanData = {
    housing: {
      title: 'وام مسکن',
      percent: 70,
      remainingAmount: '۴۵۰٬۰۰۰٬۰۰۰ ریال',
      deadline: '۱۴ روز',
      installments: '۲ از ۳',
      color: '#1e3a8a', // Blue 900 (سرمه‌ای سنگین)
    },
    marriage: {
      title: 'وام ازدواج',
      percent: 40,
      remainingAmount: '۱٬۲۰۰٬۰۰۰٬۰۰۰ ریال',
      deadline: '۵ روز',
      installments: '۱۰ از ۳۰',
      color: '#831843', // Pink 900 (زرشکی تیره)
    },
    gharzolhasane: {
      title: 'وام قرض الحسنه',
      percent: 90,
      remainingAmount: '۵۰٬۰۰۰٬۰۰۰ ریال',
      deadline: '۲ روز',
      installments: '۱۱ از ۱۲',
      color: '#064e3b', // Green 900 (سبز لجنی تیره)
    },
  };

  const currentLoan = loanData[activeTab];
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  useEffect(() => {
    setAnimatedOffset(circumference);
    const timeout = setTimeout(() => {
      const offset = circumference - (currentLoan.percent / 100) * circumference;
      setAnimatedOffset(offset);
    }, 150);
    return () => clearTimeout(timeout);
  }, [activeTab, circumference, currentLoan.percent]);

  return (
    <div className="flex w-full mb-12 max-w-[1400px] mx-auto px-4" dir="rtl">
      <div className="w-full bg-white border border-gray-200 rounded-2xl p-8 space-y-8 text-right shadow-sm dark:bg-gray-900 dark:border-gray-700 dark:text-white transition-all">
        
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">وضعیت تسهیلات</h2>

        {/* Tabs با فاصله اصلاح شده */}
        <div className="flex border-b border-gray-100 dark:border-gray-800 gap-8">
          {Object.keys(loanData).map((key) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`pb-3 text-sm transition-all duration-300 relative ${
                activeTab === key 
                ? 'text-gray-900 dark:text-white font-bold' 
                : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              {loanData[key].title}
              {/* این خط زیر تب فعال است */}
              {activeTab === key && (
                <div 
                  className="absolute bottom-0 right-0 left-0 h-0.5 transition-all duration-300" 
                  style={{ backgroundColor: currentLoan.color }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Progress Chart */}
        <div className="flex justify-center items-center py-2">
          <div className="relative w-44 h-44">
            <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r={radius} stroke="#f3f4f6" strokeWidth="6" fill="none" className="dark:stroke-gray-800" />
              <circle
                cx="50"
                cy="50"
                r={radius}
                stroke={currentLoan.color}
                strokeWidth="7"
                fill="none"
                strokeLinecap="round"
                style={{
                  strokeDasharray: circumference,
                  strokeDashoffset: animatedOffset,
                  transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-gray-800 dark:text-white">{currentLoan.percent}٪</span>
              <span className="text-xs text-gray-400 mt-1 font-medium">بازپرداخت شده</span>
            </div>
          </div>
        </div>

        {/* Loan Info */}
        <div className="grid gap-4 text-sm">
          <div className="flex justify-between items-center bg-gray-50 dark:bg-gray-800/40 p-4 rounded-xl">
            <span className="text-gray-500 dark:text-gray-400">مبلغ باقی‌مانده</span>
            <span className="font-bold text-gray-800 dark:text-white text-base">{currentLoan.remainingAmount}</span>
          </div>

          <div className="flex justify-between items-center p-4">
            <div className="flex items-center gap-2 text-red-700 dark:text-red-400 font-bold">
              <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" />
              مهلت تسویه
            </div>
            <span className="font-bold text-red-700 dark:text-red-400">{currentLoan.deadline}</span>
          </div>

          <div className="flex justify-between items-center px-4 border-t border-gray-50 dark:border-gray-800 pt-4">
            <span className="text-gray-500">اقساط طی شده</span>
            <span className="font-medium">{currentLoan.installments}</span>
          </div>
        </div>

        {/* Button */}
        <button 
          style={{ backgroundColor: currentLoan.color }}
          className="w-full text-white py-4 rounded-xl text-base font-bold shadow-md hover:brightness-90 transition-all active:scale-[0.99] mt-2"
        >
          مشاهده جزئیات و پرداخت
        </button>
      </div>
    </div>
  );
};

export default Loan;