import React from 'react';

export default function TransferSummary() {
  return (
    <div className="w-full px-5 py-8 bg-gray-50 dark:bg-gray-800/50 rounded-b-[15px] border-t border-gray-100 dark:border-white/10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
        <h1 className="text-sm font-bold text-gray-700 dark:text-white">رمز اینترنتی</h1>
        <div className="flex w-full md:w-auto gap-2">
          <input 
            className="flex-1 md:w-56 h-12 border-2 border-gray-200 dark:border-white dark:bg-gray-700 rounded-xl px-4 text-center outline-none focus:border-blue-500 dark:text-white" 
            placeholder="رمز پویا یا ایستا" 
          />
          <button className="px-4 py-2 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-xl text-xs font-bold hover:bg-blue-600 hover:text-white transition-all whitespace-nowrap border border-blue-200 dark:border-blue-700">
            دریافت رمز <i className="bi bi-shield-lock ml-1"></i>
          </button>
        </div>
      </div>
<button className="w-full h-14 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 dark:shadow-none transition-all active:scale-[0.98] text-lg flex items-center justify-center gap-3">
  تایید و مرحله بعد
  <i className="bi bi-arrow-left-short text-2xl"></i>
</button>
    </div>
  );
}