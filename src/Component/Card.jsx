import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useUserContext } from '../context/useContext';
import { useFetch } from '../Hooks/useFetch';

const Card = () => {
  const navigate = useNavigate();
  
  // ۱. گرفتن مستقیم توکن با نام صحیح از لوکال استوریج
  const token = localStorage.getItem('user_token'); 
  
  // ۲. آدرس API شما
  const API_URL = 'http://127.0.0.1:8000/v1/cards';

  const requestOptions = useMemo(() => ({
    headers: { 
      // استفاده از توکن پیدا شده
      Authorization: `Bearer ${token}`, 
      Accept: 'application/json'
    }
  }), [token]);

  // ۳. فراخوانی API
  const { data: fetchedData, isLoading, error: fetchError } = useFetch(token ? API_URL : null, requestOptions);
  
  // const [cards, setCards] = useState([]);
  
  // بقیه کدها (استیت‌ها و useEffect) دقیقا مثل قبل...
  const [cards, setCards] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditingMode, setIsEditingMode] = useState(false);
  const [editingCardId, setEditingCardId] = useState(null);
  const [formData, setFormData] = useState({ number: '', cvv2: '', expiry: '' });

  // همگام‌سازی دیتای دریافتی با استیت داخلی
  useEffect(() => {
    if (fetchedData) {
      setCards(fetchedData);
    }
  }, [fetchedData]);

  // --- توابع کمکی ---
  const getBankInfo = (number) => {
    const prefix = number?.replace(/-/g, '').substring(0, 4);
    const banks = {
      '6037': { name: 'بانک ملی ایران', color: '#1e3a8a' },
      '6104': { name: 'بانک ملت', color: '#dc2626' },
      '6033': { name: 'بانک صادرات', color: '#1e1b4b' },
      '6219': { name: 'بانک سامان', color: '#0891b2' },
      '5892': { name: 'بانک سپه', color: '#a16207' },
      '5022': { name: 'بانک پاسارگاد', color: '#374151' },
    };
    return banks[prefix] || { name: 'بانک اروند', color: '#1d4ed8' };
  };

  const toPersianNumber = (n) => {
    if (!n) return '';
    const farsiDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return n.toString().replace(/\d/g, (x) => farsiDigits[x]);
  };

  const toEnglishNumber = (str) => {
    if (!str) return '';
    return str.replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/-/g, '');
  };

  const formatCardNumber = (value) => {
    const v = value.replace(/\D/g, '').substring(0, 16);
    const parts = v.match(/.{1,4}/g) || [];
    return parts.join('-');
  };

  const formatExpiry = (value) => {
    const v = value.replace(/\D/g, '').substring(0, 4);
    if (v.length >= 2) return v.substring(0, 2) + '/' + v.substring(2, 4);
    return v;
  };

  const separateCurrency = (n) => {
    if (!n) return '۰';
    return toPersianNumber(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","));
  };

  // --- هندلرها ---
  const handleOpenModal = () => {
    setFormData({ number: '', cvv2: '', expiry: '' });
    setEditingCardId(null);
    setIsModalOpen(true);
  };

  const handleEditClick = (card) => {
    const englishNumber = toEnglishNumber(card.number);
    setFormData({ number: formatCardNumber(englishNumber), cvv2: card.cvv2, expiry: card.expiry });
    setEditingCardId(card.id);
    setIsModalOpen(true);
  };

  const handleDeleteCard = async (id) => {
    if (window.confirm("آیا از حذف این کارت اطمینان دارید؟")) {
      try {
        await axios.delete(`${API_URL}/${id}`, requestOptions);
        setCards(cards.filter(c => c.id !== id));
        setIsEditingMode(false);
      } catch (err) {
        alert("خطا در حذف کارت از سرور");
      }
    }
  };

  const handleSaveCard = async () => {
    if (formData.number.length < 19) {
      alert("لطفاً شماره کارت ۱۶ رقمی را کامل وارد کنید.");
      return;
    }

    const bank = getBankInfo(formData.number);
    const payload = {
      number: toPersianNumber(formData.number),
      bank: bank.name,
      color: bank.color,
      cvv2: formData.cvv2,
      expiry: formData.expiry,
      balance: editingCardId ? undefined : 0
    };

    try {
      if (editingCardId) {
        const response = await axios.post(`${API_URL}/${editingCardId}`, payload, requestOptions);
        setCards(cards.map(c => c.id === editingCardId ? response.data : c));
      } else {
        const response = await axios.post(API_URL, payload, requestOptions);
        setCards([response.data, ...cards]);
      }
      setIsModalOpen(false);
      setIsEditingMode(false);
    } catch (err) {
      alert(err.response?.data?.message || "خطا در ذخیره اطلاعات");
    }
  };

  const handleExport = () => {
    const content = "لیست کارت‌های بانکی\n" + 
      cards.map((c, i) => `${i+1}. ${c.bank} | شماره: ${c.number} | موجودی: ${c.balance} ریال`).join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = "Bank_Cards_Arvand.txt";
    link.click();
    URL.revokeObjectURL(url);
  };

  // نمایش وضعیت بارگذاری هویت یا دیتا
  if (!token && !fetchError) return <div className="p-20 text-center text-gray-500">در حال تایید هویت...</div>;
  if (isLoading && cards.length === 0) return <div className="p-20 text-center">در حال بارگذاری کارت‌ها...</div>;

  return (
    <div className="p-8 " dir="rtl">
      <div className="p-4 dark:bg-gray-900 dark:border-white dark:text-white rounded-2xl shadow-sm border bg-white w-full max-w-[1400px] mx-auto px-4 mt-1">
        
        <div className="flex justify-between items-start mb-6 ">
          <h2 className="text-right font-medium text-gray-800  dark:text-white">مدیریت کارت‌های بانکی</h2>
          <div className="flex gap-4">
            <button onClick={handleOpenModal} className="dark:bg-gray-900 dark:border-white dark:hover:bg-gray-700 dark:text-white w-8 h-8 flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 rounded-md transition-colors text-gray-600" title="افزودن کارت">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
            </button>
            
            <button onClick={() => setIsEditingMode(!isEditingMode)} className={`dark:bg-gray-900 dark:border-white dark:text-white dark:hover:bg-gray-700 w-8 h-8 flex items-center justify-center rounded-md transition-colors ${isEditingMode ? 'bg-orange-100 text-orange-600 shadow-inner' : 'hover:bg-gray-100 text-gray-600'}`} title="ویرایش و حذف">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>
            </button>

            <button onClick={handleExport} className="dark:bg-gray-900 dark:border-white dark:text-white dark:hover:bg-gray-700 w-8 h-8 flex items-center justify-center hover:bg-green-50 hover:text-green-600 rounded-md transition-colors text-gray-600" title="ذخیره فایل لیست">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" /></svg>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 justify-start">
          {cards.length === 0 && !isLoading && <p className="text-gray-400 text-sm">هیچ کارتی ثبت نشده است.</p>}
          {cards.map((card) => (
            <div key={card.id} className={`rounded-2xl border ${isEditingMode ? 'border-orange-400 ring-2 ring-orange-100 scale-[1.02]' : 'border-blue-200'} overflow-hidden w-64 shadow-sm transition-all duration-300`}>
              <div className=" dark:bg-gray-900 dark:border-white dark:text-white  p-4 relative h-36">
                <div className="flex items-center justify-between w-full">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" style={{ color: card.color }} xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 2L2 7v2h20V7L12 2zm0 2.8l7 3.5H5l7-3.5zM4 11v8h3v-8H4zm5 0v8h3v-8H9zm5 0v8h3v-8h-3zm5 0v8h3v-8h-3zM2 21v2h20v-2H2z"/>
                  </svg>
                  <p style={{ fontSize: '11px' }} className="font-semibold text-blue-900 tracking-widest" dir="ltr">{card.number}</p>
                </div>
                <div className="mt-2 text-[9px] font-bold opacity-60 text-right">{card.bank}</div>
                <div className="flex items-center justify-between mt-6 text-right">
                  <span className="text-blue-600 text-[10px]">موجودی</span>
                  <span className="text-blue-800 font-bold text-[12px]">{separateCurrency(card.balance)} ریال</span>
                </div>
                <div className="flex justify-between mt-2 text-[9px] text-gray-400 border-t pt-1">
                    <span>انقضا: {toPersianNumber(card.expiry)}</span>
                    <span>CVV2: {toPersianNumber(card.cvv2)}</span>
                </div>
              </div>

              <div className="flex text-white text-center h-10" style={{ backgroundColor: card.color }}>
                {!isEditingMode ? (
                  <>
                    <button onClick={() => navigate('/dashboard/card-transfer', { state: { selectedCard: card } })} className="flex-1 py-2 hover:bg-black/10 border-l border-white/10 text-[11px]">انتقال</button>
                    <Link to="/dashboard/bill" className="flex-1 py-2 hover:bg-black/10 border-l border-white/10 text-[11px] flex items-center justify-center">قبض</Link>
                    {/* <button className="flex-1 py-2 hover:bg-black/10 text-[11px]">سایر</button> */}
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEditClick(card)} className="flex-1 py-2 bg-orange-500 hover:bg-orange-600 border-l border-white/20 text-[11px] font-bold">اصلاح</button>
                    <button onClick={() => handleDeleteCard(card.id)} className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-[11px] font-bold">حذف کارت</button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* مودال افزودن/ویرایش */}
      {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
            <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden custom-zoom-in">
              <div className="p-8 pb-4">
                <h3 className="text-xl font-bold text-gray-800 mb-6 text-center">{editingCardId ? 'ویرایش کارت' : 'افزودن کارت'}</h3>
                <div className="h-40 rounded-3xl mb-8 p-6 text-white shadow-lg mx-auto" style={{ backgroundColor: getBankInfo(formData.number).color }}>
                  <div className="flex justify-between text-xs mb-6"><span>{getBankInfo(formData.number).name}</span><div className="w-8 h-6 bg-yellow-400/40 rounded"></div></div>
                  <div className="text-center text-lg tracking-widest font-mono mb-4" dir="ltr">{formData.number || 'xxxx-xxxx-xxxx-xxxx'}</div>
                  <div className="flex justify-between text-[10px] opacity-80" dir="ltr"><span>{formData.expiry || '00/00'}</span><span>CVV2: {formData.cvv2 || '***'}</span></div>
                </div>
                <div className="space-y-4">
                  <input type="text" placeholder="شماره ۱۶ رقمی" className="w-full bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl p-4 text-center text-lg outline-none" value={formData.number} onChange={(e) => setFormData({...formData, number: formatCardNumber(e.target.value)})} maxLength={19} />
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="انقضا (00/00)" className="bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl p-4 text-center outline-none" value={formData.expiry} onChange={(e) => setFormData({...formData, expiry: formatExpiry(e.target.value)})} maxLength={5} />
                    <input type="text" placeholder="CVV2" className="bg-gray-50 border-2 border-transparent focus:border-blue-500 rounded-2xl p-4 text-center outline-none" value={formData.cvv2} onChange={(e) => setFormData({...formData, cvv2: e.target.value.replace(/\D/g, '')})} maxLength={4} />
                  </div>
                </div>
              </div>
              <div className="p-8 flex gap-3">
                <button onClick={() => setIsModalOpen(false)} className="flex-1 py-4 text-gray-400 font-bold">انصراف</button>
                <button onClick={handleSaveCard} className={`flex-[2] py-4 text-white font-bold rounded-2xl ${editingCardId ? 'bg-orange-500' : 'bg-blue-600'}`}>{editingCardId ? 'بروزرسانی' : 'ثبت کارت'}</button>
              </div>
            </div>
          </div>
      )}
    </div>
  );
};

export default Card;