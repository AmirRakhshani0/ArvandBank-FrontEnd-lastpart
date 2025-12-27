import CardInput from "./CardInput";
import AmountInput from "./AmountInput";
import TransferSummary from "./TransferSummary";

export default function TransferForm() {
  return (
    <div className="m-0 p-0 box-border flex justify-center items-center">
      <div className="w-[38rem] h-fit  border-gray-300 border-2 rounded-[15px]">
        <CardInput />
        <AmountInput />
        <TransferSummary />
      </div>
    </div>
  );
}
