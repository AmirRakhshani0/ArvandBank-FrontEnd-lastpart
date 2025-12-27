import React from 'react'

const TransactionTable = () => {
  return (
    <>
      <div style={{ direction: 'rtl' }} className="bg-white p-4 mt-8 rounded-xl shadow-xs mb-6 border  w-5xl max-w-[1400px] mx-auto px-4">
        <div className="font-semibold mb-4">

          <div style={{ fontSize: '12px' }} className="flex items-center justify-between">
            <span className="font-bold text-sm">تراکنش‌های اخیر</span>
            <a href="#" className="text-blue-500">مشاهده بیشتر</a>
          </div>

          <div dir="ltr" className="p-6 m-4 bg-white">
            <table className="w-full text-xs text-right">
              <thead>
                <tr className="text-gray-500">
                  <th className="pb-3">وضعیت</th>
                  <th className="pb-3">تاریخ</th>
                  <th className="pb-3">مبلغ</th>
                  <th className="pb-3">نوع تراکنش</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                <tr className="bg-gray-100">
                  <td className="text-green-500 p-4 rounded-l-lg">موفق</td>
                  <td className="p-4">۱۴۰۲/۱۲/۱۵</td>
                  <td className="p-4">۳۱,۶۴۵,۰۰۰ ریال</td>
                  <td className="rounded-r-lg p-4">واریز</td>
                </tr>

                <tr>
                  <td className="text-green-500 p-4 rounded-l-lg">موفق</td>
                  <td className="p-4">۱۴۰۲/۱۲/۱۳</td>
                  <td className="p-4">۲۹,۱۱۰,۰۰۰ ریال</td>
                  <td className="rounded-r-lg p-4">پرداخت</td>
                </tr>

                <tr className="bg-gray-100">
                  <td className="text-red-500 p-4 rounded-l-lg">ناموفق</td>
                  <td className="p-4">۱۴۰۲/۱۲/۱۲</td>
                  <td className="p-4">۱۹,۷۳۰,۰۰۰ ریال</td>
                  <td className="rounded-r-lg p-4">پرداخت</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}

export default TransactionTable