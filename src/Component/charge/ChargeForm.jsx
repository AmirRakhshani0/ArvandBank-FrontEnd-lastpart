import AmountRadio from "./AmountRadio";

function ChargeForm() {
  return (
    <div className="flex flex-col gap-10">

      <div className="flex flex-col md:flex-row items-center gap-4">
        <label className="text-lg w-32 text-right">شماره موبایل</label>
        <input
          type="tel"
          placeholder="۰۹xxxxxxxxx"
          dir="ltr"
          className="border rounded-lg px-4 py-3 w-full md:max-w-md"
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <AmountRadio label="۵۰,۰۰۰ ریال" defaultChecked />
        <AmountRadio label="۱۰۰,۰۰۰ ریال" />
        <AmountRadio label="۲۰۰,۰۰۰ ریال" />
        <AmountRadio label="۵۰۰,۰۰۰ ریال" />
        <AmountRadio label="۱,۰۰۰,۰۰۰ ریال" />
      </div>

      <button className="bg-[#4F6AFF] text-white px-16 py-3 rounded-xl w-fit">
        ادامه
      </button>

    </div>
  );
}

export default ChargeForm;
