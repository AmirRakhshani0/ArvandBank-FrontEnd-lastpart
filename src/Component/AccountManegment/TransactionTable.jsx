import React, { useState } from 'react';

// کامپوننت‌های کوچک برای لوگوی بانک‌ها
const MellatIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#E11F26]" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
    <circle cx="12" cy="12" r="3" className="fill-white" />
  </svg>
);

const PasargadIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#C69214]" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z" />
  </svg>
);

const SamanIcon = () => (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#005595]" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 4h16v16H4V4zm2 2v12h12V6H6zm3 3h6v2H9V9zm0 4h6v2H9v-2z" />
  </svg>
);

const TransactionTable = () => {
  const [showFilter, setShowFilter] = useState(false);
  const [sortType, setSortType] = useState('newest');

  const transactionsData = [
    { id: 1, type: "واریز", acc: "۴۳۲۱...۲۶۳", name: "فاطمه احمدی", amount: 311440000, date: "1403/02/06", status: "موفق", bank: "ملت", icon: <MellatIcon /> },
    { id: 2, type: "برداشت", acc: "۷۶۵۳...۰۸۳", name: "محمدرضا قاسمی", amount: 39110000, date: "1403/01/06", status: "موفق", bank: "پاسارگاد", icon: <PasargadIcon /> },
    { id: 3, type: "واریز", acc: "۸۷۶۳...۵۶۹", name: "مجید اسدی", amount: 92450000, date: "1403/01/14", status: "ناموفق", bank: "سامان", icon: <SamanIcon /> },
  ];

  const filterOptions = [
    { id: 'newest', label: 'جدیدترین', icon: '🕒' },
    { id: 'oldest', label: 'قدیمی‌ترین', icon: '⏳' },
    { id: 'highest', label: 'بیشترین مبلغ', icon: '📈' },
    { id: 'lowest', label: 'کمترین مبلغ', icon: '📉' },
  ];

  const getSortedTransactions = () => {
    let sorted = [...transactionsData];
    switch (sortType) {
      case 'newest': return sorted.sort((a, b) => b.date.localeCompare(a.date));
      case 'oldest': return sorted.sort((a, b) => a.date.localeCompare(b.date));
      case 'highest': return sorted.sort((a, b) => b.amount - a.amount);
      case 'lowest': return sorted.sort((a, b) => a.amount - b.amount);
      default: return sorted;
    }
  };

  const sortedList = getSortedTransactions();

  return (
    <div className="relative bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mt-6 dark:bg-gray-900 dark:border-white dark:text-white">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-bold text-gray-800 dark:bg-gray-900 dark:border-white dark:text-white">تراکنش‌ها</h2>
        
        <button 
          onClick={() => setShowFilter(!showFilter)}
          className="text-gray-500 text-xs flex items-center gap-2 border px-3 py-2 rounded-lg hover:bg-gray-50 transition-all shadow-sm dark:bg-gray-900 dark:border-white dark:text-white"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
          مرتب‌سازی
        </button>
      </div>

      {/* Pop-up Filter */}
      {showFilter && (
        <>
          <div className="fixed inset-0 z-40 " onClick={() => setShowFilter(false)}></div>
          <div className="dark:bg-gray-900 dark:border-white dark:text-white absolute left-6 top-16 z-50 w-56 bg-white border border-gray-100 shadow-2xl rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col">
              {filterOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => { setSortType(option.id); setShowFilter(false); }}
                  className={`flex items-center justify-between px-4 py-3 text-right text-xs transition-colors hover:bg-gray-50 ${
                    sortType === option.id ? "text-indigo-700 bg-indigo-50 font-bold" : "text-gray-600"
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="text-lg">{option.icon}</span>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-right text-xs">
          <thead className="text-gray-400 border-b">
            <tr>
              <th className="pb-3 font-medium">بانک</th>
              <th className="pb-3 font-medium">نوع</th>
              <th className="pb-3 font-medium">نام دارنده</th>
              <th className="pb-3 font-medium">مبلغ</th>
              <th className="pb-3 font-medium">تاریخ</th>
              <th className="pb-3 font-medium text-center">وضعیت</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {sortedList.map((t) => (
              <tr key={t.id} className="hover:bg-gray-50/80 transition-colors">
                <td className="py-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gray-50 rounded-lg">{t.icon}</div>
                    <span className="font-medium text-gray-600">{t.bank}</span>
                  </div>
                </td>
                <td className="py-4 text-gray-700">{t.type}</td>
                <td className="py-4">{t.name}</td>
                <td className="py-4 font-bold text-indigo-900">{t.amount.toLocaleString('fa-IR')} ریال</td>
                <td className="py-4 text-gray-500" dir="ltr">{t.date}</td>
                <td className="py-4 text-center">
                  <span className={`px-3 py-1 rounded-full text-[10px] ${t.status === "موفق" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-500"}`}>
                    {t.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;