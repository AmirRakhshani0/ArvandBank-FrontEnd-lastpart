function PhoneInquiry() {
  return (
    <div className="flex items-center justify-between mb-20">
      <h2 className="text-black font-bold text-xl flex items-center gap-2">
        تلفن/موبایل
      </h2>

      <div className="flex items-center gap-4">
        <div className="relative">
          <input
            type="number"
            placeholder="09xxxxxxxxx"
            className="w-80 p-3 bg-white border border-gray-200 rounded-xl text-right placeholder:text-gray-300 focus:outline-none placeholder:text-right"
          />
        </div>

        <button className="px-12 py-3 bg-blue-800 text-white rounded-xl font-bold shadow-lg shadow-indigo-100">
          استعلام
        </button>
      </div>
    </div>
  );
}

export default PhoneInquiry;
