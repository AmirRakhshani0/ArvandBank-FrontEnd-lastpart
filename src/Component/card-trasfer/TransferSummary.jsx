export default function TransferSummary() {
  return (
    <>
      <div className="w-full h-[5rem] pr-5 pl-5 pt-7 flex flex-row justify-between items-center">
        <h1>رمز اینترنتی</h1>
        <div className="flex">
          <input className="w-[16.5rem] h-[3rem] border-2 border-gray-300 rounded-[10px] px-3" placeholder="رمز پویا یا ایستا" />
          <a href="#" className="w-[7rem] flex justify-center items-center gap-3 text-blue-700">
            دریافت رمز <i className="bi bi-file-text"></i>
          </a>
        </div>
      </div>

      <div className="w-full h-[5rem] pr-5 pl-5 pt-7 flex justify-center items-center">
        <input type="button" value="ادامه" className="w-[10rem] h-[3rem] bg-blue-600 text-white rounded-[10px]" />
      </div>
    </>
  );
}
