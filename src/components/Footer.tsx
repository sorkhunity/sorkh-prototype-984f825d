import React from 'react';
import { Sparkles, Shield, Heart, Phone, Mail, MapPin, Instagram, Send } from 'lucide-react';

interface FooterProps {
  setCurrentTab: (tab: string) => void;
}

export function Footer({ setCurrentTab }: FooterProps) {
  return (
    <footer className="bg-[#0F1B2D] text-[#FAF7F0] border-t border-[#C9A24B]/20 pt-16 pb-12" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-[#0F1B2D]">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#C9A24B] flex items-center justify-center text-[#0F1B2D] font-bold text-xl font-serif">
                و
              </div>
              <span className="text-2xl font-black text-[#FAF7F0] font-serif tracking-wider">وَهَج</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              پلتفرم هوش مصنوعی وهج، راهکار تخصصی خودکارسازی تولید محتوا، عکاسی آتلیه‌ای و ریلزهای تبلیغاتی گالری‌ها و طلافروشان حرفه‌ای.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="w-8 h-8 rounded-lg bg-[#0F1B2D] flex items-center justify-center text-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0F1B2D] transition-colors cursor-pointer">
                <Instagram className="w-4 h-4" />
              </span>
              <span className="w-8 h-8 rounded-lg bg-[#0F1B2D] flex items-center justify-center text-[#C9A24B] hover:bg-[#C9A24B] hover:text-[#0F1B2D] transition-colors cursor-pointer">
                <Send className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#C9A24B] uppercase tracking-wider">بخش‌های اصلی</h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li>
                <button onClick={() => setCurrentTab?.('studio')} className="hover:text-[#C9A24B] transition-colors">
                  استودیو هوش مصنوعی
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('gallery')} className="hover:text-[#C9A24B] transition-colors">
                  گالری نمونه‌ها و خروجی‌ها
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('calendar')} className="hover:text-[#C9A24B] transition-colors">
                  تقویم محتوایی مناسبت‌ها
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab?.('pricing')} className="hover:text-[#C9A24B] transition-colors">
                  تعرفه‌ها و اشتراک‌ها
                </button>
              </li>
            </ul>
          </div>

          {/* Target Audiences */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#C9A24B] uppercase tracking-wider">مخاطبان هدف</h4>
            <ul className="space-y-2 text-xs text-neutral-300">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]"></span>
                طلافروشی‌های محلی و بوتیک‌ها
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]"></span>
                گالری‌های لوکس طلا و جواهر
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]"></span>
                طراحان جواهر دست‌ساز
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A24B]"></span>
                سازندگان اکسسوری‌های خاص
              </li>
            </ul>
          </div>

          {/* Contact Support */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#C9A24B] uppercase tracking-wider">پشتیبانی و ارتباط</h4>
            <ul className="space-y-2.5 text-xs text-neutral-300">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C9A24B]" />
                <span dir="ltr">۰۲۱-۸۸۸۸۹۹۰۰ (پشتیبانی ویژه گالری‌ها)</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C9A24B]" />
                <span>support@vahaj.ai</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#C9A24B]" />
                <span>تهران، برج فناوری گالری‌های طلا</span>
              </li>
            </ul>
            <button 
              onClick={() => setCurrentTab?.('support')}
              className="mt-3 w-full py-2 rounded-lg bg-[#C9A24B]/10 hover:bg-[#C9A24B]/20 text-[#0F1B2D] border border-[#C9A24B]/30 text-xs font-semibold transition-colors"
            >
              ارسال تیکت پشتیبانی
            </button>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-400 gap-4">
          <p>© ۱۴۰۳ پلتفرم هوش مصنوعی وهج (Vahaj AI). تمام حقوق محفوظ است.</p>
          <div className="flex items-center gap-4">
            <span>طراحی‌شده برای صنعت طلا و جواهر ایران</span>
            <span className="text-[#C9A24B]">✦</span>
            <span>کیفیت لوکس کلاسیک</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
