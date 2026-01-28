import React, { useState } from 'react';

const TransactionTable = () => {
  // ۱. تعریف وضعیت برای کنترل نمایش
  const [showAll, setShowAll] = useState(false);

  // ۲. داده‌های جدول (بهتر است خارج از ریترن باشد)
  const transactions = [
    { id: 1, status: 'موفق', date: '۱۴۰۲/۱۲/۱۵', amount: '۳۱,۶۴۵,۰۰۰ ریال', type: 'واریز', color: 'text-green-500' },
    { id: 2, status: 'موفق', date: '۱۴۰۲/۱۲/۱۳', amount: '۲۹,۱۱۰,۰۰۰ ریال', type: 'پرداخت', color: 'text-green-500' },
    { id: 3, status: 'ناموفق', date: '۱۴۰۲/۱۲/۱۲', amount: '۱۹,۷۳۰,۰۰۰ ریال', type: 'پرداخت', color: 'text-red-500' },
    { id: 4, status: 'موفق', date: '۱۴۰۲/۱۲/۱۱', amount: '۱۰,۰۰۰,۰۰۰ ریال', type: 'واریز', color: 'text-green-500' },
    { id: 5, status: 'موفق', date: '۱۴۰۲/۱۲/۱۰', amount: '۵,۵۰۰,۰۰۰ ریال', type: 'پرداخت', color: 'text-green-500' },
  ];

  // تعداد ردیف‌هایی که در حالت عادی (کم) نمایش داده می‌شوند
  const visibleTransactions = showAll ? transactions : transactions.slice(0, 3);

  return (
    <>
      <div style={{ direction: 'rtl' }} className="bg-white p-4 mt-5 rounded-xl shadow-xs mb-6 border w-[69rem] max-w-[1400px] mx-auto px-4 dark:bg-gray-900 dark:border-white dark:text-white">
        <div className="font-semibold mb-4">
          <div style={{ fontSize: '12px' }} className="flex items-center justify-between ">
            <span className="font-bold text-sm">تراکنش‌های اخیر</span>
            {/* ۳. دکمه مشاهده بیشتر با قابلیت تغییر وضعیت */}
            <button 
              onClick={() => setShowAll(!showAll)} 
              className="text-blue-500 hover:underline cursor-pointer"
            >
              {showAll ? 'نمایش کمتر' : 'مشاهده بیشتر'}
            </button>
          </div>

          <div dir="ltr" className="p-6 m-4 bg-white dark:bg-gray-900 dark:border-white dark:text-white">
            <table className="w-full text-xs text-right ">
              <thead>
                <tr className="text-gray-500 dark:bg-gray-900 dark:border-white dark:text-white">
                  <th className="pb-3">وضعیت</th>
                  <th className="pb-3">تاریخ</th>
                  <th className="pb-3">مبلغ</th>
                  <th className="pb-3">نوع تراکنش</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 ">
                {visibleTransactions.map((item, index) => (
                  <tr 
                    key={item.id} 
                    className={`${index % 2 === 0 ? 'bg-gray-100' : ''} dark:bg-gray-900 dark:border-white dark:text-white`}
                  >
                    <td className={`${item.color} p-4 rounded-l-lg`}>{item.status}</td>
                    <td className="p-4">{item.date}</td>
                    <td className="p-4">{item.amount}</td>
                    <td className="rounded-r-lg p-4">{item.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default TransactionTable;