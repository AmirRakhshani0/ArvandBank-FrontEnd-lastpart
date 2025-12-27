function MyBills() {
  return (
    <div className="mt-20">
      <h3 className="text-gray-800 font-black text-3xl mb-10 text-right flex items-center justify-start gap-3">
        <i className="bi bi-wallet2 text-indigo-600"></i>
        قبض های من
      </h3>

      <div className="space-y-2">

        <div className="flex flex-row-reverse items-center justify-between p-4 rounded-2xl hover:bg-gray-50">
          <div className="flex flex-row-reverse items-center gap-10">
            <i className="bi bi-three-dots text-gray-500 text-2xl cursor-pointer"></i>
            <button className="px-10 py-2 border-2 border-blue-500 text-blue-600 rounded-xl font-bold hover:bg-blue-700 hover:text-white">
              پرداخت
            </button>
          </div>

          <div className="flex flex-row-reverse items-center gap-4">
            <div className="text-right">
              <h4 className="text-gray-800 font-bold text-lg">قبض خواهر</h4>
              <p className="text-gray-400 text-sm mt-1">
                شناسه قبض <span className="font-sans">1234567898765</span>
              </p>
            </div>

            <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
              <i className="bi bi-person text-2xl"></i>
            </div>
          </div>
        </div>

        <div className="flex flex-row-reverse items-center justify-between p-4 hover:bg-gray-50 rounded-2xl">
          <div className="flex flex-row-reverse items-center gap-10">
            <i className="bi bi-three-dots text-gray-500 text-2xl cursor-pointer"></i>
            <button className="px-10 py-2 border-2 border-blue-500 text-blue-600 rounded-xl font-bold hover:bg-blue-700 hover:text-white">
              پرداخت
            </button>
          </div>

          <div className="flex flex-row-reverse items-center gap-4">
            <div className="text-right">
              <h4 className="text-gray-800 font-bold text-lg">قبض مادر</h4>
              <p className="text-gray-400 text-sm mt-1">
                شناسه قبض <span className="font-sans">1234567898765</span>
              </p>
            </div>

            <div className="w-14 h-14 bg-indigo-900 rounded-full flex items-center justify-center text-white">
              <i className="bi bi-person-fill text-2xl"></i>
            </div>
          </div>
        </div>

      </div>

      
                <div class="flex flex-row-reverse items-center justify-between p-4 rounded-2xl hover:bg-gray-50">
                    <div class="flex flex-row-reverse items-center gap-10">
                        <i class="bi bi-three-dots text-gray-500 text-2xl cursor-pointer"></i>
                        <button class="px-10 py-2 border-2 border-blue-500 text-blue-600 rounded-xl font-bold hover:bg-blue-700 hover:text-white">پرداخت</button>
                    </div>
                    <div class="flex flex-row-reverse items-center gap-4">
                        <div class="text-right">
                            <h4 class="text-gray-800 font-bold text-lg">قبض محل کار</h4>
                            <p class="text-gray-400 text-sm mt-1">شناسه قبض <span class="font-sans">1234567898765</span></p>
                        </div>
                        <div class="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                            <i class="bi bi-building text-2xl"></i> </div>
                    </div>
                </div>
    </div>
  );
}

export default MyBills;
