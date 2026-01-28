import React from 'react';
import AmountRadio from "./AmountRadio";

function ChargeForm() {
  return (
    <div className="flex flex-col gap-10">
      <div className="flex flex-col md:flex-row items-center gap-4">
        <label className="text-lg w-32 text-right dark:text-white">شماره موبایل</label>
        <input
          type="tel"
          placeholder="۰۹xxxxxxxxx"
          dir="ltr"
          className="border dark:border-white dark:border-2 rounded-lg px-4 py-3 w-full md:max-w-md dark:bg-gray-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <AmountRadio label="۵۰,۰۰۰ ریال" defaultChecked />
        <AmountRadio label="۱۰۰,۰۰۰ ریال" />
        <AmountRadio label="۲۰۰,۰۰۰ ریال" />
        <AmountRadio label="۵۰۰,۰۰۰ ریال" />
        <AmountRadio label="۱,۰۰۰,۰۰۰ ریال" />
      </div>

      <button className="bg-[#4F6AFF] dark:bg-gray-700 dark:border-white dark:border-2 text-white px-16 py-3 rounded-xl w-fit font-bold hover:bg-blue-700 dark:hover:bg-gray-600 transition-all">
        ادامه
      </button>
    </div>
  );
}

export default ChargeForm;