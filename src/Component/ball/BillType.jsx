import React from 'react';

function BillType({ activeTab, setActiveTab }) {
  // تابع کمکی برای مدیریت استایل دکمه‌ها
  const getBtnStyle = (tabName) => {
    const isActive = activeTab === tabName;
    return isActive 
      ? "bg-blue-800 text-white shadow-md border-transparent dark:border-white" 
      : "bg-indigo-50 text-blue-800 border-transparent dark:bg-gray-700 dark:border-white dark:text-white";
  };

  return (
    <div className="flex items-center justify-between mb-10">
      <h2 className="text-black dark:text-white font-bold text-xl flex items-center gap-2 transition-colors">
        نوع قبض
      </h2>

      <div className="flex gap-3">
        <button 
          onClick={() => setActiveTab('phone')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold border-2 transition-all ${getBtnStyle('phone')}`}
        >
          <i className="bi bi-phone-vibrate text-xl"></i>
          <span>تلفن ثابت / همراه</span>
        </button>

        <button 
          onClick={() => setActiveTab('service')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold border-2 transition-all ${getBtnStyle('service')}`}
        >
          <i className="bi bi-lightning text-lg"></i>
          <span>قبوض خدماتی</span>
        </button>

        <button 
          onClick={() => setActiveTab('fine')}
          className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold border-2 transition-all ${getBtnStyle('fine')}`}
        >
          <i className="bi bi-file-earmark-bar-graph text-lg"></i>
          <span>عوارض و جریمه</span>
        </button>
      </div>
    </div>
  );
}

export default BillType;