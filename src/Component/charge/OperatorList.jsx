import React from 'react';

function OperatorList() {
  return (
    <div className="flex flex-wrap items-center gap-6 mb-16 px-4">
      {/* اپراتور اول (همراه اول - فعال) */}
      <div className="relative rounded-2xl p-4 md:p-6 shadow-sm transform scale-110 z-10 w-32 md:w-40 flex justify-center hover:bg-gray-50 dark:bg-gray-700 dark:border-white dark:border-2 transition-all">
        <svg className="h-12 w-auto" viewBox="0 0 100 80" fill="none">
          <path d="M20 60 C 20 20, 80 20, 80 60" stroke="#FDB913" strokeWidth="6" fill="none" />
          <path d="M30 60 C 30 40, 70 40, 70 60" stroke="#00B5B9" strokeWidth="6" fill="none" />
          <text x="50" y="80" textAnchor="middle" fill="currentColor" className="text-[#333] dark:text-white" fontSize="16" fontWeight="bold">همراه اول</text>
        </svg>
      </div>

      <div className="flex flex-1 flex-wrap items-center justify-between gap-4 md:gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-300">
        {/* Rightel */}
        <div className="relative rounded-2xl p-4 md:p-6 shadow-sm transform scale-110 z-10 w-32 md:w-40 flex justify-center hover:bg-gray-50 dark:bg-gray-700 dark:border-white dark:border-2 transition-all">
          <div className="flex flex-col items-end">
            <span className="font-bold text-gray-600 dark:text-white text-lg">Rightel</span>
          </div>
          <div className="w-8 h-8 rounded-full border-4 border-gray-500 dark:border-white ml-2"></div>
        </div>

        {/* MTN */}
        <div className="relative rounded-2xl p-4 md:p-6 shadow-sm transform scale-110 z-10 w-32 md:w-40 flex justify-center hover:bg-gray-50 dark:bg-gray-700 dark:border-white dark:border-2 transition-all">
          <svg className="h-10 w-auto" viewBox="0 0 80 40">
            <ellipse cx="40" cy="20" rx="35" ry="18" fill="#FFCC00" />
            <text x="40" y="25" textAnchor="middle" fill="#000" fontSize="14" fontWeight="bold">MTN</text>
          </svg>
        </div>

        {/* SHATEL */}
        <div className="relative rounded-2xl p-4 md:p-6 shadow-sm transform scale-110 z-10 w-32 md:w-40 justify-center hover:bg-gray-50 flex flex-col items-center dark:bg-gray-700 dark:border-white dark:border-2 transition-all">
          <svg className="h-10 w-auto" viewBox="0 0 50 50" fill="none">
            <path d="M25 5L45 45H5L25 5Z" stroke="currentColor" className="text-[#666] dark:text-white" strokeWidth="4" />
          </svg>
          <span className="text-[10px] text-gray-500 dark:text-white font-bold">SHATEL</span>
        </div>

        {/* همراه اول دوم */}
        <div className="relative rounded-2xl p-4 md:p-6 shadow-sm transform scale-110 z-10 w-32 md:w-40 flex justify-center hover:bg-gray-50 dark:bg-gray-700 dark:border-white dark:border-2 transition-all">
          <svg className="h-12 w-auto" viewBox="0 0 100 80" fill="none">
            <path d="M20 60 C 20 20, 80 20, 80 60" stroke="#FDB913" strokeWidth="6" fill="none" />
            <path d="M30 60 C 30 40, 70 40, 70 60" stroke="#00B5B9" strokeWidth="6" fill="none" />
            <text x="50" y="80" textAnchor="middle" fill="currentColor" className="text-[#333] dark:text-white" fontSize="16" fontWeight="bold">همراه اول</text>
          </svg>
        </div>
      </div>
    </div>
  );
}

export default OperatorList;