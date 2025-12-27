import React from "react";

function AccountForm() {
  return (
    <div className="flex-1 flex flex-col gap-8 order-1">
      {/* انتخاب زبان */}
      <div className="flex items-center justify-end flex-row-reverse gap-12">
        <div className="flex items-center gap-8">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="lang" className="w-4 h-4 accent-blue-600" />
            <span className="text-gray-500 text-sm">English</span>
            <img src="https://flagcdn.com/w20/gb.png" className="w-5 h-auto shadow-sm" alt="UK" />
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="radio" name="lang" className="w-4 h-4 accent-blue-600" defaultChecked />
            <span className="text-gray-800 text-sm font-bold">فارسی</span>
            <img src="https://flagcdn.com/w20/ir.png" className="w-5 h-auto shadow-sm" alt="IR" />
          </label>
        </div>
        <label className="text-gray-600 font-bold whitespace-nowrap">انتخاب زبان</label>
      </div>

      {/* فیلدها */}
      <div className="space-y-6">
        <InputGroup label="شماره تلفن همراه" placeholder="۰۹۱۲۱۲۳۴۵۶۷" dir="ltr" readOnly />
        <InputGroup label="آدرس محل سکونت" placeholder="تهران- خیابان شریعتی - کوچه واعظی - پلاک ۶" />
        <InputGroup label="آدرس الکترونیکی" placeholder="Alimohamadi@gmail.com" dir="ltr" type="email" />
      </div>

      {/* دکمه تایید */}
      <div className="flex justify-center mt-4 md:mr-32">
        <button className="w-full max-w-[180px] py-3.5 bg-[#4d73ff] text-white rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all">
          تایید
        </button>
      </div>
    </div>
  );
}

// کامپوننت کمکی برای ردیف‌های ورودی
function InputGroup({ label, placeholder, dir = "rtl", type = "text", readOnly = false }) {
  return (
    <div className="flex items-center justify-end flex-row-reverse gap-6">
      <input
        type={type}
        placeholder={placeholder}
        dir={dir}
        readOnly={readOnly}
        className="w-full max-w-md p-3.5 bg-white border border-gray-200 rounded-2xl text-right text-gray-700 shadow-sm focus:ring-2 focus:ring-blue-100 outline-none"
      />
      <label className="w-32 text-gray-600 font-bold text-right text-sm">{label}</label>
    </div>
  );
}

export default AccountForm;