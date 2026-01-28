import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// کامپوننت داخلی برای هر ردیف قبض
const BillItem = ({ bill, onDelete }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAction = (actionName) => {
    alert(`${actionName} برای: ${bill.title}`);
    setIsMenuOpen(false);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
      className="flex flex-row-reverse items-center justify-between p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-200 group"
    >
      <div className="flex flex-row-reverse items-center gap-10">
        <div className="relative">
          <i 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="bi bi-three-dots text-gray-500 dark:text-gray-400 text-2xl cursor-pointer hover:text-blue-800 dark:hover:text-white transition-colors"
          ></i>

          <AnimatePresence>
            {isMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setIsMenuOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: 10 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: 10 }}
                  className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-700 border dark:border-gray-600 rounded-2xl shadow-xl z-20 overflow-hidden"
                >
                  <button 
                    onClick={() => handleAction('جزئیات قبض')}
                    className="w-full text-right px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-600 flex items-center justify-end gap-2 transition-colors"
                  >
                    جزئیات قبض <i className="bi bi-info-circle text-lg"></i>
                  </button>
                  <button 
                    onClick={() => handleAction('ویرایش نام')}
                    className="w-full text-right px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-600 flex items-center justify-end gap-2 transition-colors"
                  >
                    ویرایش نام <i className="bi bi-pencil text-lg"></i>
                  </button>
                  <button 
                    onClick={() => { onDelete(bill.id); setIsMenuOpen(false); }}
                    className="w-full text-right px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center justify-end gap-2 transition-colors border-t dark:border-gray-600"
                  >
                    حذف از لیست <i className="bi bi-trash text-lg"></i>
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        <button 
          onClick={() => handleAction('فرآیند پرداخت')}
          className="px-10 py-2 border-2 border-blue-500 text-blue-600 dark:border-blue-400 dark:text-blue-400 rounded-xl font-bold hover:bg-blue-800 hover:text-white dark:hover:bg-blue-500 dark:hover:text-white transition-all shadow-sm active:scale-95"
        >
          پرداخت
        </button>
      </div>

      <div className="flex flex-row-reverse items-center gap-4">
        <div className="text-right">
          <h4 className="text-gray-800 dark:text-white font-bold text-lg">{bill.title}</h4>
          <p className="text-gray-400 text-sm mt-1">
            شناسه قبض <span className="font-sans tracking-wider">{bill.code}</span>
          </p>
        </div>

        <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-inner
          ${bill.theme === 'dark' 
            ? 'bg-indigo-900 text-white shadow-indigo-500/20' 
            : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-300'}`}>
          <i className={`bi ${bill.icon} text-2xl`}></i>
        </div>
      </div>
    </motion.div>
  );
};

function MyBills({ activeTab }) {
  // تبدیل دیتابیس به State برای قابلیت حذف و تغییر
  const [allBills, setAllBills] = useState({
    phone: [
      { id: 1, title: "قبض خواهر", code: "123456789", icon: "bi-person", theme: "light" },
      { id: 2, title: "قبض مادر", code: "987654321", icon: "bi-person-fill", theme: "dark" },
    ],
    service: [
      { id: 3, title: "قبض برق واحد", code: "112233445", icon: "bi-lightning-charge", theme: "light" },
      { id: 4, title: "قبض آب ساختمان", code: "556677889", icon: "bi-droplet", theme: "light" },
    ],
    fine: [
      { id: 5, title: "جریمه دوربین", code: "009988776", icon: "bi-car-front", theme: "light" },
      { id: 6, title: "عوارض اتوبان", code: "443322110", icon: "bi-signpost-split", theme: "light" },
    ]
  });

  // تابع حذف قبض
  const handleDelete = (id) => {
    const updatedCategory = allBills[activeTab].filter(bill => bill.id !== id);
    setAllBills({
      ...allBills,
      [activeTab]: updatedCategory
    });
  };

  const currentBills = allBills[activeTab] || [];

  return (
    <div className="mt-20">
      <motion.h3 
        initial={{ x: 20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="text-gray-800 dark:text-white font-black text-3xl mb-10 text-right flex items-center justify-start gap-3"
      >
        <i className="bi bi-wallet2 text-indigo-600 dark:text-indigo-400"></i>
        قبض های من
      </motion.h3>

      <div className="space-y-3 min-h-[200px]">
        <AnimatePresence mode="popLayout">
          {currentBills.length > 0 ? (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              transition={{ duration: 0.2 }}
            >
              <AnimatePresence>
                {currentBills.map((bill) => (
                  <BillItem key={bill.id} bill={bill} onDelete={handleDelete} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.p 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              className="text-center text-gray-400 py-10"
            >
              هیچ قبضی در این دسته بندی وجود ندارد.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default MyBills;