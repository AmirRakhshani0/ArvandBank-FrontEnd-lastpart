import React from 'react';

function FrequentNumbers() {
  return (
    <div className="mt-20">
      <h3 className="text-xl font-bold text-gray-700 dark:text-white text-right mb-6">شماره های پرتکرار</h3>

      <div className="flex flex-col space-y-3">
        {/* ردیف اول */}
        <div className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 dark:border-white dark:border-2 p-3 rounded-xl transition-all">
          <div className="flex items-center gap-4 pr-2">
            <div className="w-10 h-10 flex justify-center items-center">
              <svg viewBox="0 0 100 80" fill="none" className="w-8 h-8">
                <path d="M20 60 C 20 20, 80 20, 80 60" stroke="#FDB913" strokeWidth="6" fill="none"/>
                <path d="M30 60 C 30 40, 70 40, 70 60" stroke="#00B5B9" strokeWidth="6" fill="none"/>
              </svg>
            </div>
            <span className="text-gray-900 dark:text-white font-medium text-xl tracking-widest dir-ltr font-mono">09123456789</span>
          </div>

          <div className="flex items-center gap-6 pl-2">
            <div className="flex gap-4 text-gray-800 dark:text-white text-sm font-bold">
              <span>۲۰۰,۰۰۰ ریال</span>
              <span>شارژ مجدد</span>
            </div>
            <button className="text-gray-500 dark:text-white p-2 rounded-full border border-gray-300 dark:border-white hover:bg-white dark:hover:bg-gray-600 transition">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1"></circle>
                <circle cx="19" cy="12" r="1"></circle>
                <circle cx="5" cy="12" r="1"></circle>
              </svg>
            </button>
          </div>
        </div>

        {/* ردیف دوم */}
        <div className="group flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition">
          <div className="flex items-center gap-4 pr-2">
            <div className="w-10 h-10 opacity-40 grayscale flex justify-center items-center">
              <svg viewBox="0 0 100 80" fill="none" className="w-8 h-8">
                <path d="M20 60 C 20 20, 80 20, 80 60" stroke="#FDB913" strokeWidth="6" fill="none"/>
                <path d="M30 60 C 30 40, 70 40, 70 60" stroke="#00B5B9" strokeWidth="6" fill="none"/>
              </svg>
            </div>
            <span className="text-gray-400 dark:text-gray-400 font-light text-xl tracking-widest dir-ltr font-mono">09123456789</span>
          </div>
          <div className="flex-1"></div>
        </div>

        {/* ردیف سوم */}
        <div className="group flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition">
          <div className="flex items-center gap-4 pr-2">
            <div className="w-10 h-10 opacity-40 grayscale flex justify-center items-center">
              <svg viewBox="0 0 100 80" fill="none" className="w-8 h-8">
                <path d="M20 60 C 20 20, 80 20, 80 60" stroke="#FDB913" strokeWidth="6" fill="none"/>
                <path d="M30 60 C 30 40, 70 40, 70 60" stroke="#00B5B9" strokeWidth="6" fill="none"/>
              </svg>
            </div>
            <span className="text-gray-400 dark:text-gray-400 font-light text-xl tracking-widest dir-ltr font-mono">09123456789</span>
          </div>
          <div className="flex-1"></div>
        </div>
      </div>
    </div>
  );
}

export default FrequentNumbers;