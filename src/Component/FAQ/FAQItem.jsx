import React from "react";

function FAQItem({ question, answer, isActive, toggle }) {
  return (
    <div className="w-full border-b border-gray-50 dark:border-white/10 pb-2 transition-all">
      <div
        className={`flex items-center justify-between p-4 rounded-2xl cursor-pointer transition-all ${
          isActive 
            ? "bg-blue-50 dark:bg-gray-700/50" 
            : "hover:bg-gray-50 dark:hover:bg-gray-800"
        }`}
        onClick={toggle}
      >
        {/* آیکون دایره‌ای - سمت چپ */}
        <div className="order-1">
          <span
            className={`flex items-center justify-center rounded-full w-8 h-8 transition-all duration-300 ${
              isActive 
                ? "bg-blue-600 dark:bg-white text-white dark:text-gray-900 rotate-180" 
                : "border border-gray-400 dark:border-white text-gray-400 dark:text-white"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </span>
        </div>

        {/* متن سوال - سمت راست */}
        <div className="flex items-center gap-2 order-2">
          <span className={`font-medium text-lg transition-colors ${
            isActive ? "text-blue-600 dark:text-white font-bold" : "text-gray-700 dark:text-gray-300"
          }`}>
            {question}
          </span>
          <span className={`text-xl transition-colors ${
            isActive ? "text-blue-600 dark:text-white" : "text-gray-300 dark:text-gray-600"
          }`}>»</span>
        </div>
      </div>

      {/* محتوای کشویی با انیمیشن اصلاح شده */}
      <div
        className="overflow-hidden transition-all duration-500 ease-in-out"
        style={{ maxHeight: isActive ? "500px" : "0", opacity: isActive ? 1 : 0 }}
      >
        <div className="bg-gray-50 dark:bg-gray-700 rounded-2xl p-6 mt-2 text-gray-700 dark:text-gray-200 leading-9 text-right text-sm border border-gray-100 dark:border-white dark:border-2">
          {answer}
        </div>
      </div>
    </div>
  );
}

export default FAQItem;