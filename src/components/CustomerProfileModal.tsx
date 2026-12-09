import React, { useState, useEffect } from 'react';
import {
  X,
  ShoppingBag,
  Bell,
  MapPin,
  User,
  LogOut,
  Headphones,
  ArrowLeftRight,
  ChevronLeft,
  ShieldCheck,
  LogIn,
  Sun,
  Moon,
} from 'lucide-react';
import { supabase } from '../supabaseClient';

interface CustomerProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: any;
  onOpenAuth?: () => void;
  whatsappNumber?: string;
}

export const CustomerProfileModal: React.FC<CustomerProfileModalProps> = ({
  isOpen,
  onClose,
  user,
  onOpenAuth,
  whatsappNumber = '967779392061',
}) => {
  const [activeTab, setActiveTab] = useState<'menu' | 'orders' | 'notifications' | 'address'>('menu');

  const [currency, setCurrency] = useState<'SAR' | 'YER'>(() => {
    const saved = (window as any).currentCurrency || localStorage.getItem('store_currency');
    return saved === 'YER' ? 'YER' : 'SAR';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return localStorage.getItem('store_theme') === 'light' ? 'light' : 'dark';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('day-mode');
    } else {
      root.classList.remove('day-mode');
    }
    localStorage.setItem('store_theme', theme);
    window.dispatchEvent(new Event('themeChanged'));
  }, [theme]);

  if (!isOpen) return null;

  const handleToggleCurrency = () => {
    const nextCurrency: 'SAR' | 'YER' = currency === 'SAR' ? 'YER' : 'SAR';
    setCurrency(nextCurrency);
    (window as any).currentCurrency = nextCurrency;
    localStorage.setItem('store_currency', nextCurrency);
    window.dispatchEvent(new Event('currencyChanged'));
  };

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleSupportClick = () => {
    const cleanPhone = String(whatsappNumber || '967779392061').replace(/[^\d]/g, '');
    const msg = encodeURIComponent('مرحباً متجر القيضي، أحتاج مساعدة بخصوص الطلب أو التحويل البنكي.');
    window.open(`https://wa.me/${cleanPhone}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    onClose();
  };

  const displayName = user ? user?.user_metadata?.full_name || 'عميلنا المميز' : 'زائر';
  const displaySub = user
    ? user?.email || 'حساب نشط'
    : 'تصفح واطلب بحرية، أو سجّل الدخول لإدارة حسابك';

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/45 backdrop-blur-xs"
      dir="rtl"
    >
      <div className="relative w-full max-w-lg h-[86vh] sm:h-[82vh] rounded-t-3xl sm:rounded-3xl bg-[#F7F3EB] text-stone-800 shadow-2xl border border-stone-200/80 overflow-hidden flex flex-col">
        <div className="px-5 py-4 bg-white/80 border-b border-stone-200/70 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {activeTab !== 'menu' && (
              <button
                type="button"
                onClick={() => setActiveTab('menu')}
                className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-700 transition"
                aria-label="رجوع"
              >
                <ChevronLeft className="w-5 h-5 rotate-180" />
              </button>
            )}
            <h2 className="font-extrabold text-base text-stone-900">
              {activeTab === 'menu' && 'حسابي'}
              {activeTab === 'orders' && 'معاملاتي'}
              {activeTab === 'notifications' && 'الإشعارات'}
              {activeTab === 'address' && 'العناوين'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center text-stone-600 transition"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {activeTab === 'menu' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-white border border-stone-200/70 shadow-2xs flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-[#EFE9DC] text-stone-700 flex items-center justify-center shrink-0">
                    <User className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-sm text-stone-900 truncate">{displayName}</p>
                    <p className="text-xs text-stone-500 mt-0.5 truncate">{displaySub}</p>
                  </div>
                </div>

                {!user && onOpenAuth ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenAuth();
                    }}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-900 text-xs font-bold transition"
                  >
                    <LogIn className="w-3.5 h-3.5" />
                    <span>دخول</span>
                  </button>
                ) : (
                  <span className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200/70">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    نشط
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('orders')}
                  className="p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200/70 flex items-center gap-3 text-right transition"
                >
                  <ShoppingBag className="w-5 h-5 text-stone-700 shrink-0" />
                  <span className="font-bold text-xs sm:text-sm text-stone-800">معاملاتي</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab('notifications')}
                  className="p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200/70 flex items-center gap-3 text-right transition"
                >
                  <Bell className="w-5 h-5 text-stone-700 shrink-0" />
                  <span className="font-bold text-xs sm:text-sm text-stone-800">الإشعارات</span>
                </button>

                <button
                  type="button"
                  onClick={handleSupportClick}
                  className="p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200/70 flex items-center gap-3 text-right transition"
                >
                  <Headphones className="w-5 h-5 text-stone-700 shrink-0" />
                  <span className="font-bold text-xs sm:text-sm text-stone-800">الدعم والمساعدة</span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleCurrency}
                  className="p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200/70 flex items-center justify-between gap-2 text-right transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <ArrowLeftRight className="w-5 h-5 text-amber-700 shrink-0" />
                    <span className="font-bold text-xs sm:text-sm text-stone-800 truncate">العملة</span>
                  </div>
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-md bg-[#F7F3EB] text-stone-700 border border-stone-200 shrink-0">
                    {currency === 'SAR' ? 'ر.س' : 'ر.ي'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleTheme}
                  className="col-span-2 p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200/70 flex items-center justify-between gap-2 text-right transition"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    {theme === 'light' ? (
                      <Sun className="w-5 h-5 text-amber-600 shrink-0" />
                    ) : (
                      <Moon className="w-5 h-5 text-stone-700 shrink-0" />
                    )}
                    <span className="font-bold text-xs sm:text-sm text-stone-800 truncate">المظهر</span>
                  </div>
                  <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-md bg-[#F7F3EB] text-stone-700 border border-stone-200 shrink-0">
                    {theme === 'light' ? 'نهاري (هادئ)' : 'ليلي (الأساسي)'}
                  </span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setActiveTab('address')}
                className="w-full p-4 rounded-2xl bg-white hover:bg-stone-50 border border-stone-200/70 flex items-center justify-between gap-3 text-right transition"
              >
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-stone-700 shrink-0" />
                  <div>
                    <p className="font-bold text-xs sm:text-sm text-stone-800">موقع المتجر والعنوان</p>
                    <p className="text-[11px] text-stone-500 mt-0.5">
                      مأرب، المجمع، شارع صنعاء بجوار النقل الجماعي
                    </p>
                  </div>
                </div>
                <ChevronLeft className="w-4 h-4 text-stone-400 shrink-0" />
              </button>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="p-8 rounded-2xl bg-white border border-stone-200/70 text-center space-y-2">
              <ShoppingBag className="w-10 h-10 mx-auto text-stone-400" />
              <p className="text-sm font-bold text-stone-800">إتمام الطلب يتم مباشرة عبر الواتساب</p>
              <p className="text-xs text-stone-500 leading-relaxed">
                أضف منتجاتك إلى السلة أو استخدم «اشترِ الآن» ثم أرسل تفاصيل الطلب مع إشعار التحويل البنكي بكل سهولة.
              </p>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="p-8 rounded-2xl bg-white border border-stone-200/70 text-center space-y-2">
              <Bell className="w-10 h-10 mx-auto text-stone-400" />
              <p className="text-sm font-bold text-stone-800">لا توجد إشعارات جديدة حالياً</p>
              <p className="text-xs text-stone-500">سنوافيك هنا بجديد العطور والعروض فور توفرها.</p>
            </div>
          )}

          {activeTab === 'address' && (
            <div className="p-4 rounded-2xl bg-white border border-stone-200/70 space-y-2">
              <div className="flex items-center gap-2 text-stone-900 font-bold text-sm">
                <MapPin className="w-4 h-4 text-amber-700" />
                <span>فرع متجر القيضي</span>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                مأرب، المجمع، شارع صنعاء بجوار النقل الجماعي
              </p>
              <p className="text-xs text-stone-500">رقم التواصل: 779392061</p>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 bg-white/80 border-t border-stone-200/70 flex items-center justify-between">
          <span className="text-[11px] text-stone-500 font-medium">متجر القيضي</span>

          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-bold transition"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل الخروج</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSupportClick}
              className="text-xs font-bold text-amber-800 hover:underline"
            >
              تواصل معنا
            </button>
          )}
        </div>
      </div>
    </div>
  );
};