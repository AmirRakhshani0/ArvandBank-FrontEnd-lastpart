// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import { useState } from "react";
// import { useFetch } from "./Hooks/useFetch";
// import { UserProvider } from "./context/useContext.jsx";

// import Header from "./Component/Header";
// import SideBar from "./Component/SideBar";

// // Pages
// import Login from "./pages/Login";
// import CardTransfer from "./pages/card-trasfer.jsx";
// import Ball from "./pages/ball.jsx";
// import Charge from "./pages/Charge.jsx"; 
// import FAQ from "./pages/FAQ.jsx";
// import UserAccount from "./pages/UserAccount.jsx";
// import ContactUsPage from "./pages/ContactUs.jsx";
// import NotificationPage from "./pages/Notification.jsx";

// // Dashboard Components
// import Card from "./Component/Card.jsx";
// import TransactionTable from "./Component/TransactionTable.jsx";
// import Loan from "./Component/Loan.jsx";
// import Ad from "./Component/Ad.jsx";

// import "./App.css";

// /* ---------------- Dashboard Layout ---------------- */
// const DashboardLayout = ({ children }) => {
//   const { data, isLoading, error } = useFetch(
//     "http://127.0.0.1:8000/api/v1/userprofile/index"
//   );

//   if (isLoading)
//     return <p className="text-center mt-10">لطفاً صبر کنید...</p>;

//   if (error)
//     return (
//       <p className="text-center mt-10 text-red-500">
//         خطا: {error}
//       </p>
//     );

//   return (
//     <UserProvider value={{ data, isLoading, error }}>
//       <Header />
//       <section className="flex flex-1 pt-6 pr-6">
//         <SideBar />
//         <main className="flex flex-col w-full max-w-[1400px] mx-auto px-4 gap-6">
//           {children}
//         </main>
//       </section>
//     </UserProvider>
//   );
// };

// /* ---------------- Dashboard Home ---------------- */
// const DashboardHome = () => {
//   return (
//     <>
//       <Card />
//       <TransactionTable />
//       <div className="flex justify-between w-full gap-6">
//         <Loan />
//         <Ad />
//       </div>
//     </>
//   );
// };

// /* ---------------- Auth Guard ---------------- */
// const ProtectedRoute = ({ isAuthenticated, children }) => {
//   if (!isAuthenticated) {
//     return <Navigate to="/login" replace />;
//   }
//   return children;
// };

// /* ---------------- App ---------------- */
// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(true);

//   return (
//     <Router>
//       <Routes>

//         {/* Login */}
//         <Route
//           path="/login"
//           element={<Login setIsAuthenticated={setIsAuthenticated} />}
//         />

//         {/* Dashboard Routes */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <DashboardHome />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/dashboard/card-transfer"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <CardTransfer />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />

//         <Route
//           path="/dashboard/bill"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <Ball />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />

//           {/* Charge */}
//         <Route
//           path="/dashboard/charge"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <Charge />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />

//   {/* FAQ */}
//   <Route
//     path="/dashboard/faq"
//     element={
//       <ProtectedRoute isAuthenticated={isAuthenticated}>
//         <DashboardLayout>
//           <FAQ />
//         </DashboardLayout>
//       </ProtectedRoute>
//     }
//   />
//   <Route
//           path="/dashboard/user-account"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <UserAccount />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//           <Route
//           path="/dashboard/contact-us"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <ContactUsPage />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//               <Route
//           path="/dashboard/notification"
//           element={
//             <ProtectedRoute isAuthenticated={isAuthenticated}>
//               <DashboardLayout>
//                 <NotificationPage />
//               </DashboardLayout>
//             </ProtectedRoute>
//           }
//         />
//         {/* Default */}
//         <Route path="*" element={<Navigate to="/login" replace />} />

//       </Routes>
//     </Router>
//   );
// }

// export default App;
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useFetch } from "./Hooks/useFetch";
import { UserProvider } from "./context/useContext.jsx";

import Header from "./Component/Header";
import SideBar from "./Component/SideBar";

// Pages
import Login from "./pages/Login";
import CardTransfer from "./pages/card-trasfer.jsx";
import Ball from "./pages/ball.jsx";
import Charge from "./pages/Charge.jsx"; 
import FAQ from "./pages/FAQ.jsx";
import UserAccount from "./pages/UserAccount.jsx";
import ContactUsPage from "./pages/ContactUs.jsx";
import NotificationPage from "./pages/Notification.jsx";

// Dashboard Components
import Card from "./Component/Card.jsx";
import TransactionTable from "./Component/TransactionTable.jsx";
import Loan from "./Component/Loan.jsx";
import Ad from "./Component/Ad.jsx";

import "./App.css";

/* ---------------- Dashboard Layout ---------------- */
const DashboardLayout = ({ children }) => {
  // گرفتن توکن ذخیره شده برای ارسال به بک‌اِند
  const token = localStorage.getItem("user_token");

  // ارسال توکن در هدر درخواست برای احراز هویت در لاراول (Sanctum)
  const { data, isLoading, error } = useFetch(
    "http://127.0.0.1:8000/v1/me", 
    {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Accept': 'application/json'
      }
    }
);

  if (isLoading)
    return <p className="text-center mt-10">لطفاً صبر کنید...</p>;

  if (error)
    return (
      <div className="text-center mt-10">
        <p className="text-red-500">خطا در اتصال به سرور</p>
        <button 
          onClick={() => { localStorage.clear(); window.location.href='/login'; }}
          className="mt-4 bg-blue-500 text-white px-4 py-2 rounded"
        >
          بازگشت به ورود
        </button>
      </div>
    );

  return (
    <UserProvider value={{ data, isLoading, error }}>
      <Header />
      <section className="flex flex-1 pt-6 pr-6">
        <SideBar />
        <main className="flex flex-col w-full max-w-[1400px] mx-auto px-4 gap-6">
          {children}
        </main>
      </section>
    </UserProvider>
  );
};

/* ---------------- Dashboard Home ---------------- */
const DashboardHome = () => {
  return (
    <>
      <Card />
      <TransactionTable />
      <div className="flex justify-between w-full gap-6">
        <Loan />
        <Ad />
      </div>
    </>
  );
};

/* ---------------- Auth Guard ---------------- */
const ProtectedRoute = ({ isAuthenticated, children }) => {
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

/* ---------------- App ---------------- */
function App() {
  // بررسی وضعیت لاگین از روی وجود توکن در مرورگر
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return !!localStorage.getItem("user_token");
  });

  return (
    <Router>
      <Routes>

        {/* Login Page */}
        <Route
          path="/login"
          element={<Login setIsAuthenticated={setIsAuthenticated} />}
        />

        {/* Dashboard Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <DashboardHome />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/card-transfer"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <CardTransfer />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/bill"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <Ball />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/charge"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <Charge />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/faq"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <FAQ />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/user-account"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <UserAccount />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/contact-us"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <ContactUsPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/dashboard/notification"
          element={
            <ProtectedRoute isAuthenticated={isAuthenticated}>
              <DashboardLayout>
                <NotificationPage />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        {/* Default Redirect */}
        <Route path="*" element={<Navigate to="/login" replace />} />

      </Routes>
    </Router>
  );
}

export default App;