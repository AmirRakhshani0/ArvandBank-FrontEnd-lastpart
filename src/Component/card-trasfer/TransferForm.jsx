import CardInput from "./CardInput";
import AmountInput from "./AmountInput";
import TransferSummary from "./TransferSummary";

export default function TransferForm() {
  return (
    <div className="flex justify-center items-center py-10 px-4 bg-gray-50 dark:bg-gray-900 min-h-screen transition-colors">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-900 border-2 border-gray-100 dark:border-white rounded-[2.5rem] shadow-2xl shadow-gray-200/50 dark:shadow-none overflow-hidden transition-all">
        {/* نوار پیشرفت کوچک بالای فرم */}
        <div className="h-1.5 w-full bg-gray-100 dark:bg-gray-800">
          <div className="h-full w-1/3 bg-blue-600 rounded-full"></div>
        </div>
        
        <CardInput />
        <AmountInput />
        <TransferSummary />
      </div>
    </div>
  );
}