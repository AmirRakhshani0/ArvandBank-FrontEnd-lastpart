import ChargeHeader from "../Component/charge/ChargeHeader";
import OperatorList from "../Component/charge/OperatorList";
import ChargeForm from "../Component/charge/ChargeForm";
import FrequentNumbers from "../Component/charge/FrequentNumbers";

function Charge() {
  return (
    
            <div className=" min-h-screen p-4 md:p-10 flex flex-col items-center font-[Vazirmatn]">

      <ChargeHeader />

      <div className="w-full max-w-6xl bg-white rounded-[2rem] shadow-sm border p-6 md:p-12">
        <OperatorList />
        <ChargeForm />
        <FrequentNumbers />
      </div>

    </div>
    

  );
}

export default Charge;
