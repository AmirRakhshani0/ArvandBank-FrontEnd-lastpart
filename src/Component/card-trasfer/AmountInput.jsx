import React from 'react';

export default function AmountInput() {
  return (
    <div className="w-full px-5 py-6 space-y-6">
      {/* ردیف مبلغ */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-sm font-bold text-gray-700 dark:text-white">مبلغ انتقال</h1>
        <div className="relative">
          <input
            type="text"
            inputMode="numeric"
            className="w-full md:w-[22rem] h-12 border-2 border-gray-200 dark:border-white dark:bg-gray-800 rounded-xl px-4 text-left font-mono text-lg focus:border-blue-500 outline-none dark:text-white transition-all"
            placeholder="0"
          />
          <span className="absolute right-4 top-3 text-xs text-gray-400">ریال</span>
        </div>
      </div>

      {/* ردیف شرح مبدا و مقصد */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 mr-2">شرح مبدا</label>
          <div className="relative">
            <input className="w-full h-12 border-2 border-gray-100 dark:border-white/20 dark:bg-gray-800 rounded-xl px-3 text-sm focus:border-blue-400 outline-none dark:text-white" placeholder="بابت..." />
            <i className="bi bi-info-circle absolute left-3 top-3 text-blue-500"></i>
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-gray-500 dark:text-gray-400 mr-2">شرح مقصد</label>
          <div className="relative">
            <input className="w-full h-12 border-2 border-gray-100 dark:border-white/20 dark:bg-gray-800 rounded-xl px-3 text-sm focus:border-blue-400 outline-none dark:text-white" placeholder="بابت..." />
            <i className="bi bi-info-circle absolute left-3 top-3 text-blue-500"></i>
          </div>
        </div>
      </div>
    </div>
  );
}