import React, { useState } from 'react';
import { CreditCard, CheckCircle2, Shield, Sparkles, Star } from 'lucide-react';
import { VahajUser } from '../types';

interface PricingPageProps {
  currentUser: VahajUser | null;
  onOpenAuth: () => void;
  onPurchasePlan: (planId: string, planName: string, amount: number) => Promise<void>;
}

export function PricingPage({ currentUser, onOpenAuth, onPurchasePlan }: PricingPageProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);

  const plans = [
    {
      id: 'basic',
      name: 'پکیج پایه گالری',
      price: '۷۹۰,۰۰۰',
      amount: 790000,
      description: 'مناسب گالری‌های نوپا برای شروع تولید محتوای حرفه‌ای روزانه',
      features: [
        '۳۰ عکس محصول استودیویی با هوش مصنوعی',
        'دسترسی به ۳ سبک نورپردازی اختصاصی طلا',
        'پیش‌نویس کپشن و هشتگ‌گذاری خودکار اینستاگرام',
        'پشتیبانی تلگرامی در ساعات کاری'
      ],
      popular: false,
    },
    {
      id: 'pro',
      name: 'پکیج حرفه‌ای (ویژه)',
      price: '۱,۸۹۰,۰۰۰',
      amount: 1890000,
      description: 'محبوب‌ترین انتخاب طلافروشان برای فروشگاه‌های فعال و آنلاین‌شاپ‌ها',
      features: [
        '۱۰۰ عکس محصول استودیویی فوق‌العاده باکیفیت',
        'تولید ۱۰ ویدیوی ریلز کوتاه و جذاب اینستاگرام',
        'دسترسی به تمام سبک‌های لوکس، کلاسیک و مینیمال',
        'تقویم مناسبت‌های طلا و جواهر (اعیاد و مناسبت‌ها)',
        'پشتیبانی اختصاصی و فوری'
      ],
      popular: true,
    },
    {
      id: 'vip',
      name: 'پکیج سازمان‌ها و بنکداران',
      price: '۴,۵۰۰,۰۰۰',
      amount: 4500000,
      description: 'راه‌حل جامع برای بنکداران، عمده‌فروشان و شبکه‌های طلافروشی',
      features: [
        'عکس و ریلز نامحدود برای تمامی محصولات',
        'پردازش دسته‌جمعی هزاران عکس در روز',
        'سبک اختصاصی برند با هوش مصنوعی شخصی‌سازی شده',
        'مدیر اکانت اختصاصی و آموزش پرسنل',
        'گارانتی بازگشت وجه در صورت عدم رضایت'
      ],
      popular: false,
    },
  ];

  const handleSelectPlan = async (planId: string, planName: string, amount: number) => {
    if (!currentUser) {
      onOpenAuth?.();
      return;
    }
    setLoadingPlan(planId);
    try {
      await onPurchasePlan?.(planId, planName, amount);
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12" dir="rtl">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1A2A42] border border-[#C9A24B]/40 text-[#C9A24B] text-xs font-bold">
          <CreditCard className="w-4 h-4" />
          تعرفه‌ها و پلن‌های اشتراک
        </span>
        <h1 className="text-3xl sm:text-4xl font-black text-[#FAF7F0] font-serif">
          سرمایه‌گذاری هوشمند برای فروش بیشتر طلا و جواهر
        </h1>
        <p className="text-sm sm:text-base text-[#C5CCD8] leading-relaxed">
          پلن مورد نظر خود را انتخاب کنید و بلافاصله استودیوی عکاسی حرفه‌ای طلا را روی موبایل یا کامپیوتر خود فعال کنید.
        </p>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {plans.map((plan) => {
          const isCurrentPlanUser = currentUser?.plan?.id === plan.id;
          const isPending = currentUser?.plan?.status === 'pending' && isCurrentPlanUser;

          return (
            <div
              key={plan.id}
              className={`relative rounded-2xl bg-[#1A2A42] border ${
                plan.popular ? 'border-[#C9A24B] shadow-2xl shadow-[#C9A24B]/10' : 'border-[#C9A24B]/30'
              } p-8 flex flex-col justify-between transition-all`}
            >
              {plan.popular && (
                <div className="absolute -top-4 right-1/2 translate-x-1/2 bg-[#C9A24B] text-[#0F1B2D] px-4 py-1 rounded-full text-xs font-bold shadow-md flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  محبوب‌ترین پیشنهاد طلافروشان
                </div>
              )}

              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-xl font-black text-[#FAF7F0] font-serif">{plan.name}</h3>
                  <p className="text-xs text-[#C5CCD8] leading-relaxed">{plan.description}</p>
                </div>

                <div className="flex items-baseline gap-1 py-4 border-y border-[#FAF7F0]/10">
                  <span className="text-3xl sm:text-4xl font-black text-[#C9A24B] font-serif">{plan.price}</span>
                  <span className="text-xs text-[#C5CCD8] font-medium">تومان / ماهانه</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#FAF7F0]">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8 mt-8 border-t border-[#FAF7F0]/10">
                {isPending ? (
                  <div className="w-full py-3 rounded-xl bg-[#C9A24B]/20 text-[#0F1B2D] font-bold text-xs text-center border border-[#C9A24B]/40">
                    در انتظار تأیید مدیر
                  </div>
                ) : isCurrentPlanUser ? (
                  <div className="w-full py-3 rounded-xl bg-[#C9A24B]/20 text-[#0F1B2D] font-bold text-xs text-center border border-[#C9A24B]/40 flex items-center justify-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    پلن فعال شما
                  </div>
                ) : (
                  <button
                    onClick={() => handleSelectPlan(plan.id, plan.name, plan.amount)}
                    disabled={loadingPlan === plan.id}
                    className="w-full py-3.5 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-bold text-sm shadow-lg hover:bg-[#FAF7F0] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loadingPlan === plan.id ? (
                      <span className="animate-spin w-4 h-4 border-2 border-[#0F1B2D] border-t-transparent rounded-full" />
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        خرید پلن {plan.name}
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
