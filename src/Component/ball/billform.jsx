
import BillType from "./BillType";
import MyBills from "./MyBills";

export default function BillForm() {
  return (
    <div className="m-0 p-0 box-border flex justify-center items-center">
      <div className="w-full max-w-4xl bg-white p-10 rounded-3xl shadow-sm">
       <BillType/>
       <MyBills/>
      </div>
    </div>
  );
}
