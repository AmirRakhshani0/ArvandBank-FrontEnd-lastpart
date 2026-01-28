import Card from "../Component/Card";
import ActivityChart from "../Component/AccountManegment/ActivityChart";
import TransactionTable from "../Component/AccountManegment/TransactionTable";

const AccountManegment = () => {
  return (
    <div className=" min-h-screen p-4 md:p-8 font-tahoma" dir="rtl">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Page Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold text-indigo-900 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            مدیریت حساب
          </h1>
        </div>

        {/* Components Sections */}
        <Card />
        <ActivityChart />
        <TransactionTable />
        
      </div>
    </div>
  );
};

export default AccountManegment;