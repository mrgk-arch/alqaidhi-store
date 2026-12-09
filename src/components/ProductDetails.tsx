import React, { useState } from 'react';

interface ProductDetailsProps {
  product: {
    id?: string;
    _id?: string;
    name: string;
    price: number;
    originalPrice?: number;
    images?: string[] | null;
    image?: string | null;
    image_url?: string | null;
    secondary_image_url?: string | null;
    extra_info_label?: string | null;
    extra_info_content?: string | null;
    origin_info?: string | null;
    description?: string | null;
    category?: string | null;
    notes?: {
      top?: string;
      middle?: string;
      base?: string;
    } | null;
    manufactureInfo?: {
      country?: string;
      year?: string;
    } | null;
    [key: string]: any;
  };
  onAddToCart?: (product: any) => void;
  onBuyNow?: (product: any) => void;
  onBack?: () => void;
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  product,
  onAddToCart,
  onBuyNow,
  onBack,
}) => {
  const formatPrice = (priceInSAR: number | string) => {
    const numericPrice = typeof priceInSAR === 'string' ? parseFloat(priceInSAR) || 0 : priceInSAR;
    const currency = (window as any).currentCurrency || 'SAR';
    const rate = Number((window as any).storeExchangeRate) || 530;

    if (currency === 'YER') {
      const convertedPrice = Math.round(numericPrice * rate);
      return `${convertedPrice.toLocaleString()} ر.ي`;
    }
    return `${numericPrice} ر.س`;
  };

  // تجميع كافة الصور المتوفرة للمنتج
  const productImages = [
    product.image_url || product.image,
    product.secondary_image_url,
  ].filter(Boolean) as string[];

  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [openSection, setOpenSection] = useState<'desc' | 'info' | 'manufacture' | null>('desc');
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  const toggleSection = (section: 'desc' | 'info' | 'manufacture') => {
    setOpenSection(openSection === section ? null : section);
  };

  const baseNumericPrice =
    typeof product.price === 'string' ? parseFloat(product.price) || 0 : Number(product.price) || 0;
  const totalNumericPrice = baseNumericPrice * quantity;

  const decreaseQty = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const increaseQty = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = `${product.name} - ${formatPrice(product.price)}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // الانتقال للنسخ الآمن عند إلغاء المشاركة
      }
    }

    try {
      await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildProductWithQty = () => ({
    ...product,
    quantity,
  });

  const handleAddClick = () => {
    if (onAddToCart) {
      onAddToCart(buildProductWithQty());
    }
  };

  const handleBuyNowClick = () => {
    const itemWithQty = buildProductWithQty();
    if (onBuyNow) {
      onBuyNow(itemWithQty);
    } else if (onAddToCart) {
      onAddToCart(itemWithQty);
    }
  };

  return (
    <div className="bg-white min-h-screen text-slate-900 pb-28 dir-rtl text-right">
      {/* 1. الشريط العلوي زر العودة + الاسم + زر المشاركة */}
      <div className="sticky top-0 bg-white/95 backdrop-blur-md z-30 border-b border-gray-100 px-4 py-3 flex items-center justify-between gap-2">
        <button
          onClick={onBack}
          className="text-slate-800 font-bold text-xl p-2 hover:bg-gray-100 rounded-full transition-colors"
          aria-label="رجوع"
        >
          →
        </button>

        <span className="font-bold text-slate-900 text-base truncate max-w-[200px]">
          {product.name}
        </span>

        <button
          onClick={handleShare}
          className="text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-full transition-colors whitespace-nowrap"
          title="مشاركة المنتج"
        >
          {copied ? 'تم النسخ ✓' : 'مشاركة'}
        </button>
      </div>

      {/* 2. معرض الصور المتعددة Slider */}
      <div className="relative w-full bg-slate-50 flex flex-col items-center py-8">
        <img
          src={productImages[currentImageIdx] || product.image_url || ''}
          alt={product.name}
          className="h-80 object-contain transition-all duration-300 drop-shadow-md"
        />

        {/* نقاط التنقل بين الصور */}
        {productImages.length > 1 && (
          <div className="flex gap-2 mt-6">
            {productImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIdx(idx)}
                className={`h-2.5 rounded-full transition-all ${
                  currentImageIdx === idx ? 'bg-amber-600 w-6' : 'bg-gray-300 w-2.5'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* 3. اسم المنتج -> السعر -> الكمية ومقابلها (- / الرقم / +) -> أزرار الشراء والسلة */}
      <div className="p-5 border-b border-gray-100 space-y-4">
        <h1 className="text-xl font-bold text-slate-900">{product.name}</h1>

        {/* السعر تحت الاسم مباشرة */}
        <div className="flex items-baseline gap-2.5">
          <span className="text-2xl font-extrabold tracking-tight tabular-nums text-amber-600">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm font-medium tabular-nums text-gray-400 line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        {/* سطر الكمية ومقابلها (- / العدد / +) تحت السعر مباشرة */}
        <div className="flex items-center justify-between py-1">
          <span className="text-sm font-bold text-slate-700">الكمية</span>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={decreaseQty}
              className="w-9 h-9 rounded-lg border border-gray-200 bg-white hover:bg-gray-100 active:scale-95 flex items-center justify-center font-bold text-slate-700 transition-all"
              aria-label="تقليل الكمية"
            >
              -
            </button>

            <span className="min-w-[24px] text-center font-extrabold text-base tabular-nums text-slate-900">
              {quantity}
            </span>

            <button
              type="button"
              onClick={increaseQty}
              className="w-9 h-9 rounded-lg border border-gray-200 bg-slate-50 hover:bg-gray-200 active:scale-95 flex items-center justify-center font-bold text-slate-700 transition-all"
              aria-label="زيادة الكمية"
            >
              +
            </button>
          </div>
        </div>

        {/* زرا اشترِ الآن وأضف للسلة تحت الكمية مباشرة */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={handleBuyNowClick}
            className="flex items-center justify-center py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 active:scale-[0.98] text-slate-950 font-black text-sm transition-all"
          >
            اشترِ الآن
          </button>

          <button
            type="button"
            onClick={handleAddClick}
            className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-gray-300 bg-white hover:bg-gray-50 active:scale-[0.98] text-slate-800 font-bold text-sm transition-all"
          >
            <svg
              className="w-4 h-4 shrink-0 text-slate-700"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="9" cy="21" r="1" />
              <circle cx="20" cy="21" r="1" />
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
            </svg>
            <span>أضف للسلة</span>
          </button>
        </div>
      </div>

      {/* 4. القوائم المتعددة (الأكورديون) للمعلومات */}
      <div className="divide-y divide-gray-100 border-b border-gray-100">
        {/* قسم الوصف */}
        <div>
          <button
            onClick={() => toggleSection('desc')}
            className="w-full py-4 px-5 flex justify-between items-center font-bold text-slate-800 text-base"
          >
            <span>الوصف</span>
            <span className="text-amber-600 font-bold">
              {openSection === 'desc' ? '▲' : '▼'}
            </span>
          </button>
          {openSection === 'desc' && (
            <div className="px-5 pb-5 text-gray-600 text-sm leading-relaxed">
              {product.description || 'لا يوجد وصف متاح لهذا المنتج حالياً.'}
            </div>
          )}
        </div>

        {/* مكونات المنتج / الهرم العطري */}
        <div>
          <button
            onClick={() => toggleSection('info')}
            className="w-full py-4 px-5 flex justify-between items-center font-bold text-slate-800 text-base"
          >
            <span>
              معلومات المنتج {product.extra_info_label && `(${product.extra_info_label})`}
            </span>
            <span className="text-amber-600 font-bold">
              {openSection === 'info' ? '▲' : '▼'}
            </span>
          </button>
          {openSection === 'info' && (
            <div className="px-5 pb-5 text-gray-600 text-sm space-y-3">
              <p className="whitespace-pre-line leading-relaxed">
                {product.extra_info_content || 'لا توجد معلومات مضافة لهذا المنتج حالياً.'}
              </p>
            </div>
          )}
        </div>

        {/* قسم معلومات الصنع */}
        <div>
          <button
            onClick={() => toggleSection('manufacture')}
            className="w-full py-4 px-5 flex justify-between items-center font-bold text-slate-800 text-base"
          >
            <span>معلومات الصنع</span>
            <span className="text-amber-600 font-bold">
              {openSection === 'manufacture' ? '▲' : '▼'}
            </span>
          </button>
          {openSection === 'manufacture' && (
            <div className="px-5 pb-5 text-gray-600 text-sm space-y-2">
              {product.origin_info ? (
                <p>{product.origin_info}</p>
              ) : (
                <>
                  <p>
                    <strong className="text-slate-800">بلد الصنع: </strong>
                    {product.manufactureInfo?.country || 'فرنسا'}
                  </p>
                  <p>
                    <strong className="text-slate-800">سنة الصنع: </strong>
                    {product.manufactureInfo?.year || '2026'}
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 5. معرض صور وعروض تسويقية جذابة */}
      <div className="p-5 space-y-6">
        <h3 className="font-bold text-slate-800 text-lg">معرض الصور التفصيلي:</h3>
        {productImages.map((imgUrl, index) => (
          <div
            key={index}
            className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm bg-slate-50 p-2"
          >
            <img
              src={imgUrl}
              alt={`${product.name} ${index + 1}`}
              className="w-full h-auto rounded-xl object-cover"
            />
          </div>
        ))}
      </div>

      {/* 6. الشريط السفلي الثابت للإجمالي والطلب السريع */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-3.5 flex items-center justify-between gap-2.5 z-20">
        <div className="min-w-[82px]">
          <span className="block text-xs text-gray-400">الإجمالي</span>
          <span className="text-lg font-extrabold tabular-nums text-amber-600">
            {formatPrice(totalNumericPrice)}
          </span>
        </div>

        <button
          type="button"
          onClick={handleAddClick}
          className="px-3.5 py-3 rounded-xl border border-amber-500 text-amber-700 hover:bg-amber-50 active:scale-95 font-bold text-sm transition-all whitespace-nowrap"
        >
          أضف للسلة
        </button>

        <button
          type="button"
          onClick={handleBuyNowClick}
          className="flex-1 bg-amber-500 hover:bg-amber-600 active:scale-95 text-slate-950 font-black py-3 px-4 rounded-xl text-center text-sm transition-all whitespace-nowrap"
        >
          اشترِ الآن
        </button>
      </div>
    </div>
  );
};