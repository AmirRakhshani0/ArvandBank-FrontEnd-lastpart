export default function AmountInput() {
  return (
    <>
      <div className="w-[100%] h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-start items-center gap-30">
        <h1>مبلغ انتقال</h1>
        <input
          type="text"
          inputMode="numeric"
          className="w-[20rem] h-[3rem] border-2 border-gray-300 rounded-[10px] px-3 text-left placeholder:text-right"
          placeholder="مبلغ واریزی"
        />
      </div>

      <div className="w-full h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-between items-center">
        <h1>شرح مبدا</h1>
        <div className="flex gap-7.5">
          <input className="w-[20rem] h-[3rem] border-2 border-gray-300 rounded-[10px] px-3" placeholder="توضیحات(اختیاری)" />
          <i className="bi bi-exclamation-circle-fill text-blue-700 text-2xl"></i>
        </div>
      </div>

      <div className="w-full h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-between items-center">
        <h1>شرح مقصد</h1>
        <div className="flex gap-7.5">
          <input className="w-[20rem] h-[3rem] border-2 border-gray-300 rounded-[10px] px-3" placeholder="توضیحات(اختیاری)" />
          <i className="bi bi-exclamation-circle-fill text-blue-700 text-2xl"></i>
        </div>
      </div>
    </>
  );
}
