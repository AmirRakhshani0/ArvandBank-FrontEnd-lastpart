import React from 'react'

const BankStatement = () => {
  return (
    <>
      <div dir="ltr" className="flex flex-col w-full ">
        {/* خلاصه کارکرد */}
        <div className="dark:bg-gray-900 dark:border-white dark:text-white bg-white w-[350px] border rounded-xl p-6 space-y-4 text-xs font-sans text-gray-700 mb-8">
          <h2 className="text-right font-semibold text-gray-800 dark:bg-gray-900 dark:border-white dark:text-white">خلاصه کارکرد</h2>

          <div className="flex justify-between items-center">
            <span>۱۲۰٬۰۰۰٬۰۰۰ ریال</span>
            <div className="flex items-center gap-3">
              <span>واریز</span>
              <img src="images/svg-icons/withdraw.svg" alt="واریز" className="w-4" />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span>۱۲۰٬۰۰۰٬۰۰۰ ریال</span>
            <div className="flex items-center gap-3">
              <span>برداشت</span>
              <img src="images/svg-icons/deposite.svg" alt="برداشت" className="w-4" />
            </div>
          </div>

          <div className="flex justify-between items-center">
            <span>۱۲۰٬۰۰۰٬۰۰۰ ریال</span>
            <div className="flex items-center gap-3">
              <span>پس‌انداز</span>
              <img src="images/svg-icons/saving.svg" alt="پس‌انداز" className="w-4" />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default BankStatement