import React, { useState } from 'react';

const AlertBox = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="m-6 p-4 bg-blue-50/60 dark:bg-gray-800 border border-blue-100 dark:border-white dark:border-2 rounded-2xl flex items-center flex-row-reverse justify-between animate-fade-in transition-all">
      <button 
        onClick={() => setIsVisible(false)}
        className="text-gray-400 hover:text-gray-600 dark:hover:text-white transition-colors"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </button>
      <div className="flex items-center flex-row-reverse gap-3 text-right">
        <div className="text-[#5677ff] dark:text-blue-300 text-sm md:text-base font-medium leading-relaxed">
          <p className="font-bold">مشتری گرامی،</p>
          <p>لطفاً هنگام غیرفعال سازی اعلان های امنیتی، دقت کافی داشته باشید.</p>
        </div>
        <div className="bg-blue-100 dark:bg-gray-700 p-1.5 rounded-full text-[#5677ff] dark:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default AlertBox;