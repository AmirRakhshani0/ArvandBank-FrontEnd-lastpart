function BillType() {
  return (
    <div className="flex items-center justify-between mb-10">
      <h2 className="text-black font-bold text-xl flex items-center gap-2">
        نوع قبض
      </h2>

      <div className="flex gap-3">
        <button className="flex items-center gap-2 px-6 py-3 bg-blue-800 text-white rounded-xl text-sm font-bold shadow-md">
          <i className="bi bi-phone-vibrate text-xl"></i>
          <span>تلفن ثابت / همراه</span>
        </button>

        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-50 text-blue-800 rounded-xl text-sm font-bold">
          <i className="bi bi-lightning text-lg"></i>
          <span>قبوض خدماتی</span>
        </button>

        <button className="flex items-center gap-2 px-6 py-3 bg-indigo-50 text-blue-800 rounded-xl text-sm font-bold">
          <i className="bi bi-file-earmark-bar-graph text-lg"></i>
          <span>عوارض و جریمه</span>
        </button>
      </div>
    </div>
  );
}

export default BillType;
