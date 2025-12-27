export default function CardInput() {
  return (
    <>
      {/* مبدا */}
      <div className="w-[100%] h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-between items-center">
        <h1>مبدا</h1>
        <div className="flex flex-row justify-center items-center gap-4">
          <div className="flex justify-center items-center w-[7rem] h-[3rem] gap-2 bg-gray-100 text-blue-700 rounded-[10px] hover:bg-blue-700 hover:text-white">
            کارت<i className="bi bi-bank"></i>
          </div>
          <div className="flex justify-center items-center w-[7rem] h-[3rem] gap-2 bg-gray-100 text-blue-700 rounded-[10px] hover:bg-blue-700 hover:text-white">
            سپرده<i className="bi bi-person-vcard"></i>
          </div>
          <div className="flex justify-center items-center w-[7rem] h-[3rem] gap-2 bg-gray-100 text-blue-700 rounded-[10px] hover:bg-blue-700 hover:text-white">
            شبا<i className="bi bi-qr-code-scan"></i>
          </div>
        </div>
      </div>

      {/* شماره کارت */}
      <div className="w-full h-[5rem] px-5 pt-7 flex flex-row justify-between items-center">
        <h1 className="text-black font-semibold">شماره کارت</h1>
        <div className="flex flex-row items-center gap-2">
          <div className="flex justify-center items-center border-2 border-gray-300 rounded-[10px] w-[2rem] h-[3rem] text-black">
            <i className="bi bi-chevron-down"></i>
          </div>
          <div className="flex flex-row-reverse items-center gap-1">
            <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px] bg-transparent outline-none" />
            <span>-</span>
            <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px] bg-transparent outline-none" />
            <span>-</span>
            <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px] bg-transparent outline-none" />
            <span>-</span>
            <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px] bg-transparent outline-none" />
          </div>
        </div>
      </div>

      {/* CVV2 */}
      <div className="w-full h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-between items-center">
        <h1>cvv2 کد</h1>
        <div className="flex flex-row-reverse justify-center items-center gap-7.5">
          <input
            type="text"
            inputMode="numeric"
            maxLength="4"
            className="w-[20rem] h-[3rem] border-2 border-gray-300 rounded-[10px] px-3 text-left placeholder:text-right"
            placeholder="رمز امنیتی"
          />
          <a href="#" className="flex justify-center items-center text-2xl">
            <i className="bi bi-keyboard"></i>
          </a>
        </div>
      </div>

      {/* تاریخ انقضا */}
      <div className="w-full h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-start items-center gap-18">
        <h1>تاریخ انقضای کارت</h1>
        <div className="flex flex-row-reverse justify-center items-center gap-2">
          <input type="text" maxLength="2" inputMode="numeric" className="w-[5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px]" placeholder="ماه" />
          <span>/</span>
          <input type="text" maxLength="2" inputMode="numeric" className="w-[5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px]" placeholder="سال" />
        </div>
      </div>

      {/* کارت مقصد + toggle */}
      <div className="w-full h-[5rem] px-5 pt-7 flex flex-row justify-between items-start">
        <h1 className="font-semibold">شماره کارت مقصد</h1>
        <div className="flex flex-row items-start gap-2">
          <div className="flex justify-center items-center border-2 border-gray-300 rounded-[10px] w-[2rem] h-[3rem]">
            <i className="bi bi-chevron-down"></i>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="flex flex-row-reverse items-center gap-1">
              <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px]" />
              <span>-</span>
              <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px]" />
              <span>-</span>
              <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px]" />
              <span>-</span>
              <input type="text" maxLength="4" className="w-[4.5rem] h-[3rem] text-center border-2 border-gray-300 rounded-[10px]" />
            </div>

            <div className="flex flex-row-reverse items-center gap-2 pr-1">
              <span className="text-sm">ذخیره</span>
              <label className="relative inline-flex cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-10 h-5 bg-gray-300 rounded-full peer-checked:bg-blue-500 transition"></div>
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full transition peer-checked:-translate-x-5"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
