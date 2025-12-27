import React from 'react'

const Loan = () => {
  return (
    <>
      <div className="flex w-full space-x-2 space-x-reverse mb-12 max-w-[1400px] mx-auto px-4">
        <div className="w-full bg-white border rounded-xl p-6 space-y-4 text-right font-sans">
          {/* Title */}
          <h2 className="text-lg font-semibold text-gray-800">وضعیت وام</h2>

          {/* Tabs */}
          <div className="flex border-b text-xs text-gray-700 space-x-4 space-x-reverse">
            <button className="font-bold pb-2 text-blue-600 border-b-2 border-blue-600">وام مسکن</button>
            <button className="font-bold pb-2">وام ازدواج</button>
            <button className="font-bold pb-2">وام قرض الحسنه</button>
          </div>

          {/* Progress Chart */}
          <div className="flex justify-center items-center">
            <div className="relative w-40 h-40">
              <svg className="transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" stroke="#E5E7EB" strokeWidth="10" fill="none" />
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#3B82F6"
                  strokeWidth="10"
                  fill="none"
                  strokeDasharray="282.6"
                  strokeDashoffset="84.78"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-700">
                ۷۰٪
              </div>
            </div>
          </div>

          {/* Loan Info */}
          <div className="space-y-2 text-sm text-gray-700 font-medium">
            <div className="flex justify-between">
              <span>مبلغ تسویه نشده</span>
              <span>۴۵۰٬۰۰۰٬۰۰۰ ریال</span>
            </div>

            <div className="flex justify-between items-center text-red-600">
              <span className="flex items-center gap-1">
                <svg
                  className="w-5 h-5 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 8v4l3 3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M12 6a9 9 0 100 18 9 9 0 000-18z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                مهلت تسویه
              </span>
              <span>۱۴ روز</span>
            </div>

            <div className="flex justify-between">
              <span>دفعات بازپرداخت مرحله‌ای</span>
              <span>۲ از ۳</span>
            </div>
          </div>

          {/* Button */}
          <button className="w-full bg-blue-600 text-white py-2 rounded-xl text-sm hover:bg-blue-700 transition">
            پرداخت قسط
          </button>
        </div>
      </div>
    </>
  )
}

export default Loan