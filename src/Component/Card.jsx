import React from 'react'

const Card = () => {
  return (
    <>
      <div className="p-4  rounded-2xl shadow-sm border border-gray-300 bg-white  w-5xl max-w-[1400px] mx-auto px-4 mt-1">

        <div className="flex justify-between items-start">
          <h2 className="text-right font-medium text-gray-800">کارت‌ها</h2>

          <div className="flex gap-4">
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
              <img src="images/svg-icons/add.svg" alt="add" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
              <img src="images/svg-icons/write.svg" alt="write" />
            </button>
            <button className="w-8 h-8 flex items-center justify-center hover:bg-gray-100">
              <img src="images/svg-icons/import.svg" alt="import" />
            </button>
          </div>
        </div>

        <div className="flex mt-6">
          <div className="rounded-2xl border border-blue-200 overflow-hidden w-64">
            <div className="bg-gradient-to-b from-white to-gray-100 p-4 relative">
              <div className="absolute flex items-center space-x-28 space-x-reverse justify-between">
                <img src="images/SmallLogo.png" alt="bank icon" className="w-3 h-3" />
                <p style={{ fontSize: '7px' }} className="font-semibold text-xs text-blue-900 tracking-widest">
                  ۹۰۶۵ ۳۲۵۶ ۱۴۷۸ ۳۳۹۴
                </p>
              </div>

              <div className="flex items-center justify-between mt-16 space-x-6 space-x-reverse text-right">
                <span style={{ fontSize: '12px' }} className="text-blue-600 text-xs font-light">موجودی</span>
                <span style={{ fontSize: '12px' }} className="text-blue-700 text-xs font-light">۱۷۵,۰۸۷,۰۰۰ ریال</span>
              </div>
            </div>

            <div className="grid grid-cols-3 bg-blue-700 text-white text-center text-[10px] font-light" dir="rtl">
              <button className="flex items-center text-white justify-center py-2 space-x-reverse space-x-1 hover:bg-blue-800">
                <img src="images/svg-icons/Transfer.svg" alt="انتقال" className="w-4 h-4 mb-1" />
                <span style={{ fontSize: '11px' }}>انتقال</span>
              </button>

              <button className="flex items-center justify-center py-2 space-x-reverse space-x-1 hover:bg-blue-800">
                <img src="images/svg-icons/List.svg" alt="قبض" className="w-4 h-4 mb-1" />
                <span style={{ fontSize: '11px' }}>قبض</span>
              </button>

              <button className="flex items-center justify-center py-2 space-x-reverse space-x-1 hover:bg-blue-800">
                <img src="images/svg-icons/Others.svg" alt="سایر" className="w-4 h-4 mb-1" />
                <span style={{ fontSize: '11px' }}>سایر</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Card