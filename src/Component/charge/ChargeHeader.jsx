import React from 'react';

function ChargeHeader() {
  return (
    <div className="w-full max-w-5xl flex items-center mb-8 gap-3">
      <div className="border-2 border-blue-800 dark:border-white rounded-lg p-1 transition-colors">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" className="w-6 h-6 text-blue-800 dark:text-white">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5" />
        </svg>
      </div>
      <h1 className="text-2xl font-bold text-blue-800 dark:text-white transition-colors">خرید شارژ</h1>
    </div>
  );
}

export default ChargeHeader;