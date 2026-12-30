import { auth } from "./lib/db";
import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Camera, Image as ImageIcon, Calendar as CalendarIcon, 
  CreditCard, HelpCircle, Phone, ArrowLeft, CheckCircle2, 
  Star, Shield, User, LogOut, Menu, X, Sliders, ChevronRight, Play, Award, Zap,
  Instagram
} from 'lucide-react';
import { VahajProduct, VahajCalendarEvent, VahajUser } from './types';
import { initialProducts, initialCalendarEvents } from './data/mockData';
import { PricingPage } from './pages/PricingPage';
import { Footer } from './components/Footer';
import { OrganizationServices } from './components/OrganizationServices';
import { OrganizationRequestPanel } from './components/OrganizationRequestPanel';
import { SorkhAccountCenter } from './components/SorkhAccountCenter';

export function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [currentUser, setCurrentUser] = useState<VahajUser | null>(null);
  const [authOpen, setAuthOpen] = useState<boolean>(false);
  const [adminOpen, setAdminOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  
  // Before/After slider state for gold jewelry
  const [sliderPosition, setSliderPosition] = useState<number>(50);

  // States for products, calendar, etc.
  const [products, setProducts] = useState<VahajProduct[]>(initialProducts);
  const [calendarEvents, setCalendarEvents] = useState<VahajCalendarEvent[]>(initialCalendarEvents);
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const me = await auth.me();
      if (me && me.user) {
        setCurrentUser({
          id: me.actorId || me.user.id,
          name: me.user.name,
          email: me.user.email,
          role: me.role || 'member',
          status: me.user.status || 'active',
          profile: me.user.profile || {},
        });
      } else {
        setCurrentUser(null);
      }
    } catch (e) {
      setCurrentUser(null);
    }
  };

  const handleLogout = async () => {
    try {
      await auth.logout();
      setCurrentUser(null);
      setAdminOpen(false);
    } catch (e) {
      console.error(e);
    }
  };

  const handlePurchasePlan = async (planId: string, planName: string, amount: number) => {
    try {
      await auth.purchasePlan({
        planId,
        planName,
        amount,
        currency: 'IRT'
      });
      alert('درخواست خرید پلن ثبت شد و در انتظار تأیید مدیر است.');
      await checkAuth();
    } catch (e: any) {
      alert(e?.message || 'خطا در ثبت درخواست خرید');
    }
  };

  return (
    <div className="min-h-dvh bg-[#0F1B2D] text-[#FAF7F0] font-sans antialiased flex flex-col justify-between selection:bg-[#C9A24B] selection:text-[#0F1B2D]" dir="rtl">
      
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-[#1A2A42]/90 backdrop-blur-md border-b border-[#C9A24B]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Brand Logo */}
          <button 
            onClick={() => setCurrentTab('home')} 
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-11 h-11 rounded-xl bg-[#C9A24B] flex items-center justify-center text-[#0F1B2D] font-bold text-2xl font-serif shadow-lg group-hover:scale-105 transition-transform">
              و
            </div>
            <div className="flex flex-col text-start">
              <span className="text-2xl font-black text-[#FAF7F0] font-serif tracking-wide">وَهَج</span>
              <span className="text-[10px] text-[#C5CCD8] tracking-widest font-medium">استودیوی هوش مصنوعی طلا</span>
            </div>
          </button>

          {/* Single-row Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#FAF7F0]">
            <button 
              onClick={() => setCurrentTab('gallery')} 
              className={`hover:text-[#C9A24B] transition-colors ${currentTab === 'gallery' ? 'text-[#C9A24B] font-bold underline underline-offset-8' : ''}`}
            >
              نمونه‌ها
            </button>
            <button 
              onClick={() => setCurrentTab('pricing')} 
              className={`hover:text-[#C9A24B] transition-colors ${currentTab === 'pricing' ? 'text-[#C9A24B] font-bold underline underline-offset-8' : ''}`}
            >
              تعرفه‌ها
            </button>
            <button 
              onClick={() => setCurrentTab('organizations')} 
              className={`hover:text-[#C9A24B] transition-colors ${currentTab === 'organizations' ? 'text-[#C9A24B] font-bold underline underline-offset-8' : ''}`}
            >
              خدمات سازمان‌ها
            </button>
            <button 
              onClick={() => setCurrentTab('support')} 
              className={`hover:text-[#C9A24B] transition-colors ${currentTab === 'support' ? 'text-[#C9A24B] font-bold underline underline-offset-8' : ''}`}
            >
              پشتیبانی
            </button>
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            {currentUser ? (
              <div className="flex items-center gap-3 bg-[#0F1B2D]/80 border border-[#C9A24B]/30 px-4 py-2 rounded-xl">
                <div className="w-8 h-8 rounded-full bg-[#C9A24B]/20 text-[#0F1B2D] flex items-center justify-center font-bold">
                  {currentUser.name.charAt(0)}
                </div>
                <div className="flex flex-col text-start">
                  <span className="text-xs font-bold text-[#FAF7F0]">{currentUser.name}</span>
                  <span className="text-[10px] text-[#C5CCD8]">{currentUser.role === 'owner' ? 'مدیر ارشد' : 'عضو گالری'}</span>
                </div>
                <button 
                  onClick={handleLogout}
                  title="خروج"
                  className="ms-2 p-1.5 rounded-lg text-[#C9A24B] hover:bg-[#C9A24B]/10 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button 
                onClick={() => setAuthOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-bold text-xs shadow-md hover:bg-[#FAF7F0] transition-all"
              >
                ورود / ثبت‌نام
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="منو"
              className="p-2 rounded-lg bg-[#0F1B2D] border border-[#C9A24B]/30 text-[#C9A24B]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1A2A42] border-b border-[#C9A24B]/20 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-200">
            <nav className="flex flex-col space-y-3 text-sm font-medium text-[#FAF7F0]">
              <button 
                onClick={() => { setCurrentTab('gallery'); setMobileMenuOpen(false); }}
                className="text-start py-2 border-b border-[#FAF7F0]/10 hover:text-[#C9A24B]"
              >
                نمونه‌ها
              </button>
              <button 
                onClick={() => { setCurrentTab('pricing'); setMobileMenuOpen(false); }}
                className="text-start py-2 border-b border-[#FAF7F0]/10 hover:text-[#C9A24B]"
              >
                تعرفه‌ها
              </button>
              <button 
                onClick={() => { setCurrentTab('organizations'); setMobileMenuOpen(false); }}
                className="text-start py-2 border-b border-[#FAF7F0]/10 hover:text-[#C9A24B]"
              >
                خدمات سازمان‌ها
              </button>
              <button 
                onClick={() => { setCurrentTab('support'); setMobileMenuOpen(false); }}
                className="text-start py-2 border-b border-[#FAF7F0]/10 hover:text-[#C9A24B]"
              >
                پشتیبانی
              </button>
            </nav>

            <div className="pt-4 flex flex-col gap-3">
              <button 
                onClick={() => { setAdminOpen(true); setMobileMenuOpen(false); }}
                className="w-full py-2.5 rounded-xl bg-[#0F1B2D] border border-[#C9A24B]/30 text-[#C9A24B] font-bold text-xs text-center"
              >
                پنل مدیریت
              </button>

              {currentUser ? (
                <div className="flex items-center justify-between bg-[#0F1B2D] p-3 rounded-xl border border-[#C9A24B]/30">
                  <span className="text-xs font-bold text-[#FAF7F0]">{currentUser.name}</span>
                  <button onClick={handleLogout} className="text-xs text-[#C9A24B] font-bold">خروج</button>
                </div>
              ) : (
                <button 
                  onClick={() => { setAuthOpen(true); setMobileMenuOpen(false); }}
                  className="w-full py-3 rounded-xl bg-[#C9A24B] text-[#FFFFFF] font-bold text-xs text-center shadow-md"
                >
                  ورود / ثبت‌نام
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-grow">
        {currentTab === 'home' && (
          <div className="space-y-20 pb-20">
            
            {/* HERO SECTION */}
            <section className="relative overflow-hidden pt-16 pb-20 bg-gradient-to-b from-[#1A2A42] to-[#0F1B2D] border-b border-[#C9A24B]/20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                <div className="lg:col-span-6 space-y-6 text-start">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F1B2D] border border-[#C9A24B]/40 text-[#C9A24B] text-xs font-bold shadow-sm">
                    <Sparkles className="w-4 h-4 text-[#C9A24B]" />
                    استودیوی تخصصی هوش مصنوعی طلا و جواهر
                  </span>
                  
                  <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#FAF7F0] font-serif leading-tight">
                    تبدیل عکس ساده طلا به <span className="text-[#C9A24B]">محتوای لوکس اینستاگرام</span>
                  </h1>
                  
                  <p className="text-base sm:text-lg text-[#C5CCD8] leading-relaxed font-normal">
                    بدون نیاز به عکاس، آتلیه گران‌قیمت یا تجهیزات حرفه‌ای؛ عکس موبایلی طلا و جواهر خود را در چند ثانیه به ریلز و پست‌های خیره‌کننده تبدیل کنید.
                  </p>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                    <button 
                      onClick={() => currentUser ? setCurrentTab('studio') : setAuthOpen(true)}
                      className="px-8 py-4 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-black text-sm sm:text-base shadow-xl hover:bg-[#FAF7F0] transition-all flex items-center justify-center gap-2 group"
                    >
                      <Sparkles className="w-5 h-5" />
                      شروع رایگان تولید محتوا
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    </button>

                    <button 
                      onClick={() => setCurrentTab('gallery')}
                      className="px-8 py-4 rounded-xl bg-transparent text-[#FAF7F0] border-2 border-[#C9A24B] font-bold text-sm sm:text-base hover:bg-[#C9A24B]/10 transition-all flex items-center justify-center gap-2"
                    >
                      <ImageIcon className="w-5 h-5 text-[#C9A24B]" />
                      مشاهده نمونه‌ها
                    </button>
                  </div>

                  <div className="pt-6 flex items-center gap-6 text-xs text-[#C5CCD8]">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A24B]" />
                      <span>بدون نیاز به کارت اعتباری</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C9A24B]" />
                      <span>خروجی استاندارد اینستاگرام</span>
                    </div>
                  </div>
                </div>

                {/* BEFORE / AFTER GOLD SLIDER COMPONENT */}
                <div className="lg:col-span-6 flex justify-center">
                  <div className="relative w-full max-w-lg aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#C9A24B]/40 shadow-2xl bg-[#0F1B2D] select-none">
                    
                    {/* After (Studio AI Gold Image) */}
                    <img 
                      src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                      alt="عکس تبلیغاتی طلا با هوش مصنوعی وهج" 
                      className="absolute inset-0 w-full h-full object-cover filter brightness-110 contrast-110"
                    />
                    <div className="absolute top-4 right-4 bg-[#C9A24B] text-[#0F1B2D] px-3 py-1 rounded-lg text-xs font-bold shadow-md">
                      خروجی استودیوی هوش مصنوعی وهج
                    </div>

                    {/* Before (Simple Mobile Photo) - clipped by sliderPosition */}
                    <div 
                      className="absolute inset-y-0 right-0 overflow-hidden border-l-2 border-[#C9A24B]"
                      style={{ width: `${100 - sliderPosition}%` }}
                    >
                      <img 
                        src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                        alt="عکس ساده موبایل" 
                        className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-75 brightness-75 max-w-none"
                        style={{ width: '100%', height: '100%' }}
                      />
                      <div className="absolute top-4 left-4 bg-[#0F1B2D]/80 text-[#FAF7F0] px-3 py-1 rounded-lg text-xs font-bold backdrop-blur-sm border border-[#C9A24B]/30">
                        عکس ساده موبایل اولیه
                      </div>
                    </div>

                    {/* Slider Input / Handle */}
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={sliderPosition} 
                      onChange={(e) => setSliderPosition(Number(e.target.value))}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    />

                    <div 
                      className="absolute inset-y-0 pointer-events-none z-20 flex items-center justify-center"
                      style={{ right: `${sliderPosition}%` }}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#C9A24B] text-[#0F1B2D] shadow-xl flex items-center justify-center font-bold text-xs border-2 border-[#FAF7F0]">
                        <Sliders className="w-5 h-5" />
                      </div>
                    </div>

                    <div className="absolute bottom-3 inset-x-4 text-center bg-[#0F1B2D]/80 backdrop-blur-sm py-1.5 rounded-lg border border-[#C9A24B]/20 text-[11px] text-[#FAF7F0]">
                      برای مقایسه عکس ساده و خروجی آتلیه‌ای، دکمه وسط را بکشید ⟷
                    </div>

                  </div>
                </div>

              </div>
            </section>

            {/* THREE STEPS PROCESS SECTION (Replacing statistics) */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
              <div className="text-center max-w-2xl mx-auto space-y-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2A42] border border-[#C9A24B]/30 text-[#C9A24B] text-xs font-bold">
                  <Award className="w-3.5 h-3.5" />
                  فرایند ساده و هوشمند
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#FAF7F0] font-serif">
                  تولید محتوای طلا در سه گام سریع
                </h2>
                <p className="text-sm text-[#C5CCD8]">
                  بدون نیاز به دانش گرافیکی یا عکاسی، گالری خود را به ابزار پیشرفته هوش مصنوعی مجهز کنید.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Step 1 */}
                <div className="bg-[#1A2A42] border border-[#C9A24B]/30 rounded-2xl p-8 space-y-4 relative group hover:border-[#C9A24B] transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/20 text-[#0F1B2D] flex items-center justify-center font-black text-xl font-serif border border-[#C9A24B]/40">
                    ۰۱
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-[#FAF7F0] font-serif">عکس بگیر</h3>
                    <p className="text-xs text-[#C5CCD8] leading-relaxed">
                      از زیورآلات، انگشتر، گردنبند یا دستبند خود با گوشی موبایل در نور معمولی عکس بگیرید.
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#C9A24B] font-bold">
                    <Camera className="w-4 h-4" />
                    <span>آپلود آسان و سریع</span>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="bg-[#1A2A42] border border-[#C9A24B]/30 rounded-2xl p-8 space-y-4 relative group hover:border-[#C9A24B] transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/20 text-[#0F1B2D] flex items-center justify-center font-black text-xl font-serif border border-[#C9A24B]/40">
                    ۰۲
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-[#FAF7F0] font-serif">سبک را انتخاب کن</h3>
                    <p className="text-xs text-[#C5CCD8] leading-relaxed">
                      از میان ده‌ها سبک نورپردازی لوکس، مینیمال، کلاسیک یا وینتیج، استودیوی دلخواه خود را برگزینید.
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#C9A24B] font-bold">
                    <Sparkles className="w-4 h-4" />
                    <span>هوش مصنوعی پیشرفته طلا</span>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="bg-[#1A2A42] border border-[#C9A24B]/30 rounded-2xl p-8 space-y-4 relative group hover:border-[#C9A24B] transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/20 text-[#0F1B2D] flex items-center justify-center font-black text-xl font-serif border border-[#C9A24B]/40">
                    ۰۳
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-black text-[#FAF7F0] font-serif">پست را تحویل بگیر</h3>
                    <p className="text-xs text-[#C5CCD8] leading-relaxed">
                      عکس آتلیه‌ای خیره‌کننده به‌همراه کپشن جذاب و هشتگ‌های تخصصی طلا آماده انتشار در اینستاگرام است.
                    </p>
                  </div>
                  <div className="pt-2 flex items-center gap-2 text-xs text-[#C9A24B] font-bold">
                    <Instagram className="w-4 h-4" />
                    <span>آماده برای انتشار و فروش</span>
                  </div>
                </div>

              </div>
            </section>

          </div>
        )}

        {currentTab === 'gallery' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2A42] border border-[#C9A24B]/30 text-[#C9A24B] text-xs font-bold">
                <ImageIcon className="w-3.5 h-3.5" />
                گالری خروجی‌های هوش مصنوعی
              </span>
              <h1 className="text-3xl font-black text-[#FAF7F0] font-serif">نمونه کارهای استودیوی وهج</h1>
              <p className="text-sm text-[#C5CCD8]">مشاهده کیفیت رندر محصولات طلا و جواهر در سبک‌های مختلف.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {products.map((p) => (
                <div key={p.id} className="bg-[#1A2A42] rounded-2xl border border-[#C9A24B]/30 overflow-hidden shadow-xl flex flex-col">
                  <div className="relative aspect-square">
                    <img src={p.studioImageUrl} alt={p.title} className="w-full h-full object-cover" />
                    <span className="absolute top-3 right-3 bg-[#C9A24B] text-[#0F1B2D] px-2.5 py-1 rounded-lg text-xs font-bold">
                      {p.carat} - {p.color}
                    </span>
                  </div>
                  <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-[#FAF7F0] font-serif">{p.title}</h3>
                      <p className="text-xs text-[#C5CCD8] line-clamp-2">{p.caption}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {p.hashtags.map((tag, idx) => (
                        <span key={idx} className="text-[10px] bg-[#0F1B2D] text-[#C9A24B] px-2 py-1 rounded-md border border-[#C9A24B]/20">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'pricing' && (
          <PricingPage 
            currentUser={currentUser}
            onOpenAuth={() => setAuthOpen(true)}
            onPurchasePlan={handlePurchasePlan}
          />
        )}

        {currentTab === 'organizations' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#1A2A42] border border-[#C9A24B]/40 text-[#C9A24B] text-xs font-bold">
                خدمات سازمان‌ها و بنکداران عمده
              </span>
              <h1 className="text-3xl sm:text-4xl font-black text-[#FAF7F0] font-serif">
                راهکارهای سازمانی و اتوماسیون گروهی طلا
              </h1>
              <p className="text-sm sm:text-base text-[#C5CCD8] leading-relaxed">
                ارائه زیرساخت اختصاصی هوش مصنوعی برای اتحادیه‌ها، بنکداران عمده و زنجیره‌های بزرگ طلافروشی.
              </p>
            </div>
            
            <OrganizationServices business="استودیوی هوش مصنوعی طلا و جواهر وهج" />
            <OrganizationRequestPanel />
          </div>
        )}

        {currentTab === 'support' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
            <div className="text-center space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1A2A42] border border-[#C9A24B]/30 text-[#C9A24B] text-xs font-bold">
                <Phone className="w-3.5 h-3.5" />
                ارتباط با واحد پشتیبانی
              </span>
              <h1 className="text-3xl font-black text-[#FAF7F0] font-serif">پشتیبانی و راهنمایی گالری‌ها</h1>
              <p className="text-sm text-[#C5CCD8]">تیم پشتیبانی وهج همواره آماده پاسخگویی به سوالات شماست.</p>
            </div>

            <div className="bg-[#1A2A42] border border-[#C9A24B]/30 rounded-2xl p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-6 rounded-xl bg-[#0F1B2D] border border-[#C9A24B]/20 space-y-3">
                  <h3 className="text-lg font-bold text-[#FAF7F0] font-serif">تماس تلفنی مستقیم</h3>
                  <p className="text-xs text-[#C5CCD8]">پاسخگویی در روزهای شنبه تا پنجشنبه از ساعت ۹ الی ۱۸</p>
                  <p className="text-base font-bold text-[#C9A24B]" dir="ltr">۰۲۱-۸۸۸۸۹۹۰۰</p>
                </div>

                <div className="p-6 rounded-xl bg-[#0F1B2D] border border-[#C9A24B]/20 space-y-3">
                  <h3 className="text-lg font-bold text-[#FAF7F0] font-serif">پشتیبانی تلگرام / واتساپ</h3>
                  <p className="text-xs text-[#C5CCD8]">پشتیبانی آنلاین و فوری برای مسائل فنی عکاسی</p>
                  <p className="text-base font-bold text-[#C9A24B]" dir="ltr">@VahajSupport_AI</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FAF7F0]/10 text-center">
                <p className="text-xs text-[#C5CCD8]">
                  نیاز به دمو یا مشاوره اختصاصی برای گالری خود دارید؟ با ما در تماس باشید.
                </p>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'studio' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="bg-[#1A2A42] border border-[#C9A24B]/30 rounded-2xl p-8 sm:p-12 text-center space-y-6 max-w-3xl mx-auto">
              <div className="w-16 h-16 rounded-2xl bg-[#C9A24B]/20 text-[#0F1B2D] flex items-center justify-center mx-auto border border-[#C9A24B]/40">
                <Sparkles className="w-8 h-8" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-[#FAF7F0] font-serif">استودیوی آنلاین هوش مصنوعی وهج</h1>
              <p className="text-sm text-[#C5CCD8] leading-relaxed">
                عکس محصول خود را آپلود کنید تا هوش مصنوعی وهج آن را به یک عکس آتلیه‌ای لوکس و ریلز اینستاگرام تبدیل کند.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
                <button 
                  onClick={() => alert('بخش آپلود عکس در نسخه دمو فعال شد.')}
                  className="px-6 py-3 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-bold text-sm shadow-md hover:bg-[#FAF7F0] transition-all flex items-center justify-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  آپلود عکس جدید طلا
                </button>
                <button 
                  onClick={() => setCurrentTab('gallery')}
                  className="px-6 py-3 rounded-xl bg-transparent text-[#FAF7F0] border border-[#C9A24B] font-bold text-sm hover:bg-[#C9A24B]/10 transition-all"
                >
                  مشاهده نمونه‌های آماده
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* AUTH MODAL */}
      {authOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#1A2A42] border border-[#C9A24B]/40 rounded-2xl w-full max-w-md p-6 sm:p-8 space-y-6 relative shadow-2xl animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setAuthOpen(false)}
              className="absolute top-4 left-4 p-2 text-[#C5CCD8] hover:text-[#FAF7F0]"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-bold text-2xl font-serif mx-auto flex items-center justify-center">
                و
              </div>
              <h2 className="text-xl font-bold text-[#FAF7F0] font-serif">ورود یا ثبت‌نام در وهج</h2>
              <p className="text-xs text-[#C5CCD8]">دسترسی سریع به استودیوی هوش مصنوعی و امکانات پیشرفته گالری</p>
            </div>

            <div className="space-y-4">
              <button 
                onClick={async () => {
                  try {
                    await auth.loginWithGoogle();
                    await checkAuth();
                    setAuthOpen(false);
                  } catch (e: any) {
                    alert(e?.message || 'خطا در ورود با گوگل');
                  }
                }}
                className="w-full py-3 rounded-xl bg-white text-[#1A2A42] border border-[#C9A24B] font-medium text-xs flex items-center justify-center gap-3 shadow-sm hover:bg-gray-50 transition-colors"
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="#FAF7F0" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#1A2A42" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#C5CCD8" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#C5CCD8" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>
                ورود با گوگل
              </button>

              <div className="flex items-center gap-4 text-xs text-[#C5CCD8] uppercase my-2">
                <div className="flex-grow border-t border-[#FAF7F0]/10"></div>
                <span>یا</span>
                <div className="flex-grow border-t border-[#FAF7F0]/10"></div>
              </div>

              <form onSubmit={async (e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                const email = formData.get('email') as string;
                const password = formData.get('password') as string;
                try {
                  await auth.login({ email, password });
                  await checkAuth();
                  setAuthOpen(false);
                } catch (err: any) {
                  alert(err?.message || 'خطا در ورود');
                }
              }} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#FAF7F0]">ایمیل</label>
                  <input 
                    name="email" 
                    type="email" 
                    required 
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0F1B2D] border border-[#C9A24B]/30 text-[#FAF7F0] text-xs focus:outline-none focus:border-[#C9A24B]" 
                    placeholder="info@gallery.ir"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#FAF7F0]">گذرواژه</label>
                  <input 
                    name="password" 
                    type="password" 
                    required 
                    className="w-full px-4 py-2.5 rounded-xl bg-[#0F1B2D] border border-[#C9A24B]/30 text-[#FAF7F0] text-xs focus:outline-none focus:border-[#C9A24B]" 
                    placeholder="••••••••"
                  />
                </div>
                <button 
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-bold text-xs shadow-md hover:bg-[#FAF7F0] transition-all"
                >
                  ورود به حساب کاربری
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN / OWNER MODAL */}
      {adminOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#1A2A42] border border-[#C9A24B]/40 rounded-2xl w-full max-w-4xl p-6 sm:p-8 space-y-6 relative shadow-2xl max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setAdminOpen(false)}
              className="absolute top-4 left-4 p-2 text-[#C5CCD8] hover:text-[#FAF7F0]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}
export default App;
