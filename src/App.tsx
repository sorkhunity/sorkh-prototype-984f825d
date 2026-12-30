import SorkhAccountCenter from "./components/SorkhAccountCenter";
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { INITIAL_PRODUCTS, INITIAL_CALENDAR, INITIAL_SUBSCRIPTIONS } from './data/mockData';
import { VahajProduct, VahajCalendarEvent, VahajSubscription, VahajUser } from './types';
import { Sparkles, Camera, Video, Calendar, Tag, Shield, CheckCircle, ArrowRight, Upload, Play, Copy, Check, Download, Layers, Crown, HelpCircle, Phone, Mail, MapPin } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<'studio' | 'gallery' | 'calendar' | 'pricing' | 'support' | 'admin'>('studio');
  const [user, setUser] = useState<VahajUser | null>(null);
  const [products, setProducts] = useState<VahajProduct[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<VahajCalendarEvent[]>([]);
  const [subscriptions, setSubscriptions] = useState<VahajSubscription[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  // AI Studio state
  const [selectedPresetId, setSelectedPresetId] = useState<string>('p1');
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState<string>('مخمل سیاه لوکس با نورپردازی آتلیه‌ای');
  const [selectedModel, setSelectedModel] = useState<string>('مدل حرفه‌ای دست (زنانه)');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [generatedResult, setGeneratedResult] = useState<VahajProduct | null>(null);

  // Gallery copy state
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    // Load from localStorage or mock
    const savedProd = localStorage.getItem('vahaj_products');
    if (savedProd) {
      try { setProducts(JSON.parse(savedProd)); } catch(e) { setProducts(INITIAL_PRODUCTS); }
    } else {
      setProducts(INITIAL_PRODUCTS);
      localStorage.setItem('vahaj_products', JSON.stringify(INITIAL_PRODUCTS));
    }

    const savedCal = localStorage.getItem('vahaj_calendar');
    if (savedCal) {
      try { setCalendarEvents(JSON.parse(savedCal)); } catch(e) { setCalendarEvents(INITIAL_CALENDAR); }
    } else {
      setCalendarEvents(INITIAL_CALENDAR);
      localStorage.setItem('vahaj_calendar', JSON.stringify(INITIAL_CALENDAR));
    }

    const savedSubs = localStorage.getItem('vahaj_subscriptions');
    if (savedSubs) {
      try { setSubscriptions(JSON.parse(savedSubs)); } catch(e) { setSubscriptions(INITIAL_SUBSCRIPTIONS); }
    } else {
      setSubscriptions(INITIAL_SUBSCRIPTIONS);
      localStorage.setItem('vahaj_subscriptions', JSON.stringify(INITIAL_SUBSCRIPTIONS));
    }

    const savedUser = localStorage.getItem('vahaj_current_user');
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch(e) {}
    }

    // Hash router listener
    const handleHash = () => {
      const hash = window.location.hash.replace('#/', '');
      if (['studio', 'gallery', 'calendar', 'pricing', 'support', 'admin'].includes(hash)) {
        setCurrentTab(hash as any);
      }
    };
    window.addEventListener('hashchange', handleHash);
    if (window.location.hash) {
      handleHash();
    }
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const handleTabChange = (tab: string) => {
    setCurrentTab(tab as any);
    window.location.hash = `#/${tab}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // AI Studio Generation handler
  const handleGenerate = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      const activePreset = products.find(p => p.id === selectedPresetId) || products[0];
      const newGen: VahajProduct = {
        id: 'gen_' + Date.now(),
        title: customImage ? 'انگشتر و طلا سفارشی آپلودی' : activePreset.title + ' (ویرایش آتلیه‌ای وهج)',
        carat: activePreset.carat,
        color: activePreset.color,
        rawImageUrl: customImage || activePreset.rawImageUrl,
        studioImageUrl: activePreset.studioImageUrl,
        reelUrl: activePreset.reelUrl,
        caption: `✨ شاهکار جدید گالری وهج\nطراحی خیره‌کننده با عیار استاندارد و درخشش بی‌نظیر. مناسب خاص‌پسندان و سرمایه‌گذاری امن.\n\nقیمت روز و مشاوره خرید تخصصی دایرکت 📩\nارسال امن به سراسر کشور ✈️`,
        hashtags: ['#طلا_لوکس', '#جواهرات_خاص', '#وهج_استودیو', '#انگشتر_طلا', '#خرید_طلا', '#طلافروشی'],
        created_at: new Date().toISOString()
      };

      const updated = [newGen, ...products];
      setProducts(updated);
      localStorage.setItem('vahaj_products', JSON.stringify(updated));
      setGeneratedResult(newGen);
      showToast('خروجی آتلیه‌ای و ویدیو ریلز با موفقیت تولید شد!');
    }, 2200);
  };

  const handleCopyCaption = (id: string, text: string, hashtags: string[]) => {
    const full = `${text}\n\n${hashtags.join(' ')}`;
    navigator.clipboard.writeText(full);
    setCopiedId(id);
    showToast('کپشن و هشتگ‌ها با موفقیت کپی شدند!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#1A1A1A] text-[#F9F6F0] selection:bg-[#D4AF37] selection:text-[#1A1A1A]" dir="rtl">
      {/* Toast notification */}
      {toast && (
        <div className="fixed bottom-6 start-6 z-50 flex items-center gap-3 rounded-xl bg-[#D4AF37] px-5 py-3 text-[#1A1A1A] shadow-2xl transition-all font-medium">
          <CheckCircle className="w-5 h-5 text-[#1A1A1A]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={handleTabChange}
        currentUser={user}
        onOpenAuth={() => {
          // Trigger SorkhAccountCenter or Auth modal
          const authBtn = document.getElementById('sorkh-auth-trigger');
          if (authBtn) authBtn.click();
          else showToast('جهت ورود، روی پروفایل یا ورود بالای صفحه کلیک کنید.');
        }}
        onOpenAdmin={() => handleTabChange('admin')}
        onLogout={() => {
          setUser(null);
          localStorage.removeItem('vahaj_current_user');
          showToast('از حساب کاربری خارج شدید.');
        }}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {currentTab === 'studio' && (
          <div className="space-y-16 pb-20">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-12 pb-20 border-b border-[#D4AF37]/20">
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-12 gap-12 items-center">
                  <div className="lg:col-span-7 space-y-6 text-start">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#1A1A1A] text-xs font-semibold">
                      <Sparkles className="w-4 h-4" />
                      پلتفرم تخصصی هوش مصنوعی طلا و جواهر
                    </div>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F9F6F0] leading-[1.2]">
                      تحول فروش طلا با <span className="text-[#D4AF37]">استودیو هوش مصنوعی وهج</span>
                    </h1>
                    <p className="text-lg text-[#F9F6F0]/80 leading-relaxed max-w-2xl">
                      تولید عکس‌های آتلیه‌ای خیره‌کننده، ریلزهای اینستاگرامی و کپشن‌های هوشمند در چند ثانیه. بدون نیاز به عکاس، تجهیزات گران‌قیمت یا تیم مارکتینگ؛ با ۹۰ درصد کاهش هزینه.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-2">
                      <button 
                        onClick={() => {
                          const el = document.getElementById('studio-generator');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="px-8 py-4 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold shadow-lg shadow-[#D4AF37]/20 hover:bg-[#D4AF37] transition-all flex items-center gap-3"
                      >
                        <Sparkles className="w-5 h-5" />
                        شروع تولید رایگان محتوا
                      </button>
                      <button 
                        onClick={() => handleTabChange('gallery')}
                        className="px-6 py-4 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 text-[#F9F6F0] hover:bg-[#1A1A1A] transition-all flex items-center gap-2"
                      >
                        <Camera className="w-5 h-5 text-[#D4AF37]" />
                        مشاهده نمونه گالری‌ها
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[#D4AF37]/20">
                      <div>
                        <div className="text-2xl font-bold text-[#D4AF37]">۹۰٪</div>
                        <div className="text-xs text-[#F9F6F0]/70 mt-1">کاهش هزینه‌های عکاسی</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#D4AF37]">۱۰ ثانیه</div>
                        <div className="text-xs text-[#F9F6F0]/70 mt-1">سرعت ساخت عکس و ریلز</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-[#D4AF37]">۳.۸ برابر</div>
                        <div className="text-xs text-[#F9F6F0]/70 mt-1">افزایش نرخ تعامل اینستاگرام</div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-5 relative">
                    <div className="relative rounded-2xl overflow-hidden border-2 border-[#D4AF37]/40 shadow-2xl bg-[#1A1A1A] group">
                      <img 
                        src="/__l5e/assets-v1/37676bb5-fabf-42e6-97a0-a98cdbd1de16/prototype-workplace.jpg" 
                        alt="استودیو طلا و جواهر وهج"
                        className="w-full h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-6 start-6 end-6 p-4 rounded-xl bg-[#1A1A1A]/90 backdrop-blur-md border border-[#D4AF37]/30">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-semibold text-[#D4AF37]">نمونه خروجی آتلیه هوشمند</span>
                          <span className="text-xs text-[#F9F6F0]/60">عیار ۱۸ • رزگلد</span>
                        </div>
                        <p className="text-sm font-medium text-[#F9F6F0]">نیم‌ست عروس مدل الگانس با درخشش طبیعی</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* AI Studio Generator Section */}
            <section id="studio-generator" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-12">
                <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">استودیو زنده وهج</span>
                <h2 className="text-3xl font-bold mt-2 text-[#F9F6F0]">تولید آتلیه‌ای عکس و ریلز طلا با ۳ کلیک</h2>
                <p className="text-[#F9F6F0]/70 mt-3 text-sm">
                  عکس موبایلی خام خود را بارگذاری کنید یا از محصولات آماده گالری انتخاب کنید تا هوش مصنوعی وهج آن را به یک شاهکار آتلیه‌ای تبدیل کند.
                </p>
              </div>

              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Control Panel */}
                <div className="lg:col-span-6 bg-[#1A1A1A]/90 rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-xl space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/20">
                    <h3 className="text-lg font-bold text-[#F9F6F0] flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                      تنظیمات استودیوی هوشمند
                    </h3>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#1A1A1A] font-semibold">آماده پردازش</span>
                  </div>

                  {/* Step 1: Source Photo */}
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#F9F6F0]">۱. انتخاب عکس خام طلا (یا محصول نمونه)</label>
                    <div className="grid grid-cols-3 gap-3">
                      {products.slice(0, 3).map((prod) => (
                        <button
                          key={prod.id}
                          onClick={() => {
                            setSelectedPresetId(prod.id);
                            setCustomImage(null);
                          }}
                          className={`relative rounded-xl overflow-hidden border-2 transition-all aspect-square ${selectedPresetId === prod.id && !customImage ? 'border-[#D4AF37] scale-105 shadow-md' : 'border-[#1A1A1A] opacity-70 hover:opacity-100'}`}
                        >
                          <img src={prod.rawImageUrl} alt={prod.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-x-0 bottom-0 bg-[#1A1A1A]/80 p-1 text-[10px] text-center text-[#F9F6F0] truncate">
                            {prod.title}
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="pt-2">
                      <label className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-xl border border-dashed border-[#D4AF37]/50 hover:bg-[#D4AF37]/10 cursor-pointer text-sm text-[#F9F6F0] transition-all">
                        <Upload className="w-4 h-4 text-[#D4AF37]" />
                        <span>آپلود عکس جدید با موبایل</span>
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              const reader = new FileReader();
                              reader.onload = (ev) => {
                                setCustomImage(ev.target?.result as string);
                                showToast('عکس شما با موفقیت بارگذاری شد');
                              };
                              reader.readAsDataURL(e.target.files[0]);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Step 2: Lighting & Background Style */}
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#F9F6F0]">۲. انتخاب سبک پس‌زمینه و نورپردازی آتلیه‌ای</label>
                    <select
                      value={selectedStyle}
                      onChange={(e) => setSelectedStyle(e.target.value)}
                      className="w-full rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 px-4 py-3 text-sm text-[#F9F6F0] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="مخمل سیاه لوکس با نورپردازی آتلیه‌ای">مخمل سیاه لوکس با نورپردازی آتلیه‌ای (کلاسیک)</option>
                      <option value="مرمر سفید مینیمال با نور طلایی ملایم">مرمر سفید مینیمال با نور طلایی ملایم (مدرن)</option>
                      <option value="پس‌زمینه طبیعت و گل‌های ارکیده سفید">پس‌زمینه طبیعت و گل‌های ارکیده سفید (عروس و نامزدی)</option>
                      <option value="استند چوب گردو و نور موضعی اسپات‌لایت">استند چوب گردو و نور موضعی اسپات‌لایت (مردانه و لوکس)</option>
                    </select>
                  </div>

                  {/* Step 3: Model & Showcase */}
                  <div className="space-y-3">
                    <label className="block text-sm font-medium text-[#F9F6F0]">۳. نحوه نمایش محصول (دست مدل / استند)</label>
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 px-4 py-3 text-sm text-[#F9F6F0] focus:outline-none focus:border-[#D4AF37]"
                    >
                      <option value="مدل حرفه‌ای دست (زنانه)">مدل حرفه‌ای دست (مناسب انگشتر و دستبند)</option>
                      <option value="گردن‌آویز مدل با پوشش ابریشمی">گردن‌آویز روی مانکن مدل (مناسب سرویس و مدال)</option>
                      <option value="نمایشگر لوکس تک‌محصولی روی استند چرمی">نمایشگر لوکس تک‌محصولی روی استند چرمی</option>
                    </select>
                  </div>

                  {/* Generate Button */}
                  <button
                    disabled={isProcessing}
                    onClick={handleGenerate}
                    className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-[#D4AF37] text-[#1A1A1A] font-bold shadow-lg shadow-[#D4AF37]/30 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-[#1A1A1A] border-t-transparent rounded-full animate-spin" />
                        <span>در حال پردازش هوش مصنوعی وهج…</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-5 h-5" />
                        <span>ساخت فوری عکس آتلیه‌ای و ویدیو ریلز</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Output Preview Panel */}
                <div className="lg:col-span-6 bg-[#1A1A1A]/90 rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/30 shadow-xl space-y-6">
                  <div className="flex items-center justify-between pb-4 border-b border-[#D4AF37]/20">
                    <h3 className="text-lg font-bold text-[#F9F6F0] flex items-center gap-2">
                      <Camera className="w-5 h-5 text-[#D4AF37]" />
                      پیش‌نمایش خروجی هوش مصنوعی
                    </h3>
                    <span className="text-xs text-[#F9F6F0]/60">کیفیت ۴K • آماده دانلود</span>
                  </div>

                  {isProcessing ? (
                    <div className="h-[380px] flex flex-col items-center justify-center space-y-4 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/20">
                      <div className="w-12 h-12 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin" />
                      <p className="text-sm font-medium text-[#F9F6F0]">هوش مصنوعی وهج در حال روتوش و بازتاب نور طلا است...</p>
                      <p className="text-xs text-[#F9F6F0]/50">بهینه‌سازی برای اینستاگرام و واتس‌اپ</p>
                    </div>
                  ) : generatedResult || products[0] ? (() => {
                    const active = generatedResult || products[0];
                    return (
                      <div className="space-y-4">
                        <div className="relative rounded-xl overflow-hidden border border-[#D4AF37]/40 aspect-[4/3] group">
                          <img src={active.studioImageUrl} alt={active.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-3 end-3 px-3 py-1 rounded-full bg-[#1A1A1A]/90 backdrop-blur-md text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30">
                            {active.carat} • {active.color}
                          </div>
                          <div className="absolute bottom-3 start-3 px-3 py-1.5 rounded-xl bg-[#1A1A1A]/90 backdrop-blur-md text-xs text-[#F9F6F0]">
                            سبک: {selectedStyle}
                          </div>
                        </div>

                        {/* Caption Box */}
                        <div className="p-4 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/20 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[#D4AF37] flex items-center gap-1.5">
                              <Tag className="w-3.5 h-3.5" />
                              کپشن هوشمند و هشتگ‌ها
                            </span>
                            <button
                              onClick={() => handleCopyCaption(active.id, active.caption, active.hashtags)}
                              className="px-3 py-1 rounded-lg bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold hover:bg-[#D4AF37] transition-all flex items-center gap-1.5"
                            >
                              {copiedId === active.id ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                              {copiedId === active.id ? 'کپی شد!' : 'کپی کپشن'}
                            </button>
                          </div>
                          <p className="text-xs text-[#F9F6F0]/90 whitespace-pre-line leading-relaxed max-h-28 overflow-y-auto">
                            {active.caption}
                          </p>
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {active.hashtags.map((tag, idx) => (
                              <span key={idx} className="text-[10px] px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#1A1A1A]">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-3">
                          <button 
                            onClick={() => {
                              showToast('عکس با کیفیت اصلی دانلود شد');
                            }}
                            className="flex-1 py-3 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 hover:bg-[#1A1A1A] text-[#F9F6F0] text-sm font-medium transition-all flex items-center justify-center gap-2"
                          >
                            <Download className="w-4 h-4 text-[#D4AF37]" />
                            دانلود عکس ۴K
                          </button>
                          <button 
                            onClick={() => {
                              showToast('ویدیو ریلز اینستاگرام آماده اشتراک‌گذاری شد');
                            }}
                            className="flex-1 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#D4AF37] text-[#1A1A1A] text-sm font-bold transition-all flex items-center justify-center gap-2"
                          >
                            <Video className="w-4 h-4 text-[#1A1A1A]" />
                            دانلود ویدیو ریلز
                          </button>
                        </div>
                      </div>
                    );
                  })() : null}
                </div>
              </div>
            </section>

            {/* Target Audience Value Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F9F6F0]">چرا گالری‌ها و طلافروشان «وهج» را انتخاب می‌کنند؟</h2>
                <p className="text-sm text-[#F9F6F0]/70 mt-2">طراحی‌شده دقیق برای نیازهای صنفی طلا و جواهر در ایران</p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#1A1A1A]">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F9F6F0]">لافروشی‌های محلی</h3>
                  <p className="text-sm text-[#F9F6F0]/70 leading-relaxed">
                    بدون نیاز به بودجه سنگین عکاس و آتلیه. با گوشی موبایل عکس بگیرید و در آنی، ویترین دیجیتال خود را لوکس و پرمخاطب کنید.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#1A1A1A]">
                    <Layers className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F9F6F0]">گالری‌های بزرگ طلا</h3>
                  <p className="text-sm text-[#F9F6F0]/70 leading-relaxed">
                    حفظ هویت بصری یکپارچه برای صدها محصول. پردازش دسته‌جمعی، تقویم محتوای مناسبت‌ها و پنل مدیریت متمرکز شعب.
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/20 hover:border-[#D4AF37]/60 transition-all space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/20 flex items-center justify-center text-[#1A1A1A]">
                    <Crown className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#F9F6F0]">طراحان جواهر دست‌ساز</h3>
                  <p className="text-sm text-[#F9F6F0]/70 leading-relaxed">
                    برجسته‌سازی جزئیات ظریف قلم‌زنی و مخراج‌کاری. معرفی هنر دست با زاویه‌های آتلیه‌ای که مشتری خاص را جذب می‌کند.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentTab === 'gallery' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/20">
              <div>
                <h1 className="text-3xl font-bold text-[#F9F6F0]">گالری محصولات و خروجی‌های هوش مصنوعی</h1>
                <p className="text-sm text-[#F9F6F0]/70 mt-1">مدیریت، دانلود و اشتراک‌گذاری عکس‌های آتلیه‌ای و ریلزهای ساخته‌شده</p>
              </div>
              <button 
                onClick={() => handleTabChange('studio')}
                className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold hover:bg-[#D4AF37] transition-all flex items-center gap-2 self-start"
              >
                <Sparkles className="w-4 h-4" />
                تولید محتوای جدید
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((item) => (
                <div key={item.id} className="rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 overflow-hidden shadow-xl flex flex-col group">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img src={item.studioImageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 end-3 px-3 py-1 rounded-full bg-[#1A1A1A]/90 backdrop-blur-md text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/30">
                      {item.carat} • {item.color}
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#F9F6F0] mb-2">{item.title}</h3>
                      <p className="text-xs text-[#F9F6F0]/75 line-clamp-3 leading-relaxed">
                        {item.caption}
                      </p>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-[#D4AF37]/20">
                      <div className="flex flex-wrap gap-1">
                        {item.hashtags.slice(0, 3).map((tag, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-[#D4AF37]/15 text-[#1A1A1A]">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <button 
                          onClick={() => handleCopyCaption(item.id, item.caption, item.hashtags)}
                          className="flex-1 py-2.5 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 hover:bg-[#1A1A1A] text-[#F9F6F0] text-xs font-medium transition-all flex items-center justify-center gap-1.5"
                        >
                          {copiedId === item.id ? <Check className="w-3.5 h-3.5 text-[#D4AF37]" /> : <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />}
                          {copiedId === item.id ? 'کپی شد' : 'کپی کپشن'}
                        </button>
                        <button 
                          onClick={() => showToast(`تصویر ${item.title} دانلود شد`)}
                          className="px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                        >
                          <Download className="w-3.5 h-3.5" />
                          دانلود
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'calendar' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/20">
              <div>
                <h1 className="text-3xl font-bold text-[#F9F6F0]">تقویم محتوایی و مناسبت‌های فروش طلا</h1>
                <p className="text-sm text-[#F9F6F0]/70 mt-1">پیشنهاد هوشمند پست‌های اینستاگرام و مناسبت‌های ملی و مذهبی برای افزایش فروش گالری</p>
              </div>
              <button 
                onClick={() => showToast('رویداد محتوایی جدید به تقویم اضافه شد')}
                className="px-6 py-3 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold hover:bg-[#D4AF37] transition-all flex items-center gap-2 self-start"
              >
                <Calendar className="w-4 h-4" />
                افزودن مناسبت سفارشی
              </button>
            </div>

            <div className="grid gap-6">
              {calendarEvents.map((ev) => (
                <div key={ev.id} className="rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex flex-col items-center justify-center text-[#1A1A1A] shrink-0">
                      <span className="text-xs font-medium">موقعیت</span>
                      <span className="text-lg font-bold">{ev.date.split('/')[2] || '۱۵'}</span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 text-[#1A1A1A] font-semibold">{ev.occasion}</span>
                        <span className="text-xs text-[#F9F6F0]/60">پلتفرم: {ev.platform}</span>
                      </div>
                      <h3 className="text-lg font-bold text-[#F9F6F0] pt-1">{ev.suggestedTitle}</h3>
                      <p className="text-xs text-[#F9F6F0]/70">پیشنهاد هوش مصنوعی وهج: ساخت ریلز اختصاصی با مدل دست و کپشن تخفیف ویژه</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full md:w-auto justify-end">
                    <span className={`text-xs px-3 py-1 rounded-lg font-medium ${ev.status === 'scheduled' ? 'bg-[#D4AF37]/20 text-[#1A1A1A]' : 'bg-[#D4AF37]/20 text-[#1A1A1A]'}`}>
                      {ev.status === 'scheduled' ? 'زمان‌بندی شده' : 'پیش‌نویس'}
                    </span>
                    <button 
                      onClick={() => handleTabChange('studio')}
                      className="px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold text-xs hover:bg-[#D4AF37] transition-all flex items-center gap-2"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      ساخت محتوای رویداد
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentTab === 'pricing' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">تعرفه‌ها و بسته‌های اشتراک وهج</span>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#F9F6F0]">سرمایه‌گذاری هوشمند برای رونق گالری طلا</h1>
              <p className="text-[#F9F6F0]/70 text-sm">بسته متناسب با نیاز طلافروشی محلی، گالری زنجیره‌ای یا طراح جواهر دست‌ساز را انتخاب کنید.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-stretch">
              {/* Basic */}
              <div className="rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 p-8 flex flex-col justify-between space-y-6 relative">
                <div className="space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#1A1A1A] text-xs font-semibold">طلافروشی‌های محلی</div>
                  <h3 className="text-2xl font-bold text-[#F9F6F0]">بسته پایه (Starter)</h3>
                  <div className="text-3xl font-extrabold text-[#D4AF37]">
                    ۴۹۰,۰۰۰ <span className="text-sm font-normal text-[#F9F6F0]/70">تومان / ماهانه</span>
                  </div>
                  <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">مخصوص طلافروشی‌های محلی با نیاز روزانه به عکس آتلیه‌ای و کپشن اینستاگرام.</p>

                  <ul className="space-y-3 pt-4 border-t border-[#D4AF37]/20 text-sm text-[#F9F6F0]/80">
                    <li className="flex items-center gap-2">✓ ۵۰ عکس آتلیه‌ای هوش مصنوعی ماهانه</li>
                    <li className="flex items-center gap-2">✓ تولید ۱۰ ویدیو ریلز کوتاه</li>
                    <li className="flex items-center gap-2">✓ کپشن و هشتگ‌های پربازدید</li>
                    <li className="flex items-center gap-2">✓ پشتیبانی واتس‌اپ</li>
                  </ul>
                </div>

                <button 
                  onClick={() => {
                    const newSub: VahajSubscription = {
                      id: 'sub_' + Date.now(),
                      userEmail: user?.email || 'guest@vahaj.ai',
                      userName: user?.name || 'مهمان گالری',
                      planName: 'بسته پایه (Starter)',
                      amount: 490000,
                      currency: 'IRT',
                      status: 'pending',
                      created_at: new Date().toISOString()
                    };
                    const updated = [newSub, ...subscriptions];
                    setSubscriptions(updated);
                    localStorage.setItem('vahaj_subscriptions', JSON.stringify(updated));
                    showToast('درخواست خرید پکیج پایه ثبت شد و در انتظار تأیید ادمین است');
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/50 text-[#F9F6F0] font-bold hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-all"
                >
                  ثبت درخواست خرید پکیج پایه
                </button>
              </div>

              {/* Professional */}
              <div className="rounded-2xl bg-[#1A1A1A] border-2 border-[#D4AF37] p-8 flex flex-col justify-between space-y-6 relative shadow-2xl scale-105">
                <div className="absolute -top-4 start-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold shadow-md">
                  پیشنهاد ویژه گالری‌ها
                </div>

                <div className="space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#1A1A1A] text-xs font-semibold">گالری‌های طلا</div>
                  <h3 className="text-2xl font-bold text-[#F9F6F0]">بسته حرفه‌ای (Pro)</h3>
                  <div className="text-3xl font-extrabold text-[#D4AF37]">
                    ۱,۲۹۰,۰۰۰ <span className="text-sm font-normal text-[#F9F6F0]/70">تومان / ماهانه</span>
                  </div>
                  <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">مناسب گالری‌های طلا با حجم بالای محصول و نیاز به هویت بصری یکپارچه.</p>

                  <ul className="space-y-3 pt-4 border-t border-[#D4AF37]/20 text-sm text-[#F9F6F0]/90">
                    <li className="flex items-center gap-2">✓ ۲۰۰ عکس آتلیه‌ای ۴K ماهانه</li>
                    <li className="flex items-center gap-2">✓ ۴۰ ویدیو ریلز اینستاگرام حرفه‌ای</li>
                    <li className="flex items-center gap-2">✓ دسترسی به تقویم محتوایی مناسبت‌ها</li>
                    <li className="flex items-center gap-2">✓ انتخاب مدل دست و استند اختصاصی</li>
                    <li className="flex items-center gap-2">✓ پشتیبانی اختصاصی تلفنی و چت</li>
                  </ul>
                </div>

                <button 
                  onClick={() => {
                    const newSub: VahajSubscription = {
                      id: 'sub_' + Date.now(),
                      userEmail: user?.email || 'guest@vahaj.ai',
                      userName: user?.name || 'مهمان گالری',
                      planName: 'بسته حرفه‌ای (Pro)',
                      amount: 1290000,
                      currency: 'IRT',
                      status: 'pending',
                      created_at: new Date().toISOString()
                    };
                    const updated = [newSub, ...subscriptions];
                    setSubscriptions(updated);
                    localStorage.setItem('vahaj_subscriptions', JSON.stringify(updated));
                    showToast('درخواست خرید پکیج حرفه‌ای ثبت شد و در انتظار تأیید ادمین است');
                  }}
                  className="w-full py-4 rounded-xl bg-[#D4AF37] hover:bg-[#D4AF37] text-[#1A1A1A] font-bold shadow-lg shadow-[#D4AF37]/20 transition-all"
                >
                  ثبت درخواست خرید پکیج حرفه‌ای
                </button>
              </div>

              {/* Enterprise */}
              <div className="rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 p-8 flex flex-col justify-between space-y-6 relative">
                <div className="space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#1A1A1A] text-xs font-semibold">برندها و طراحان خاص</div>
                  <h3 className="text-2xl font-bold text-[#F9F6F0]">بسته سازمانی (Enterprise)</h3>
                  <div className="text-3xl font-extrabold text-[#D4AF37]">
                    ۲,۸۹۰,۰۰۰ <span className="text-sm font-normal text-[#F9F6F0]/70">تومان / ماهانه</span>
                  </div>
                  <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">برای برندهای طلا و جواهر لوکس با چندین شعبه و نیاز به هوش مصنوعی اختصاصی.</p>

                  <ul className="space-y-3 pt-4 border-t border-[#D4AF37]/20 text-sm text-[#F9F6F0]/80">
                    <li className="flex items-center gap-2">✓ عکس و ریلز نامحدود ماهانه</li>
                    <li className="flex items-center gap-2">✓ آموزش مدل هوش مصنوعی اختصاصی برند</li>
                    <li className="flex items-center gap-2">✓ پنل مدیریت چندکاربره برای شعب</li>
                    <li className="flex items-center gap-2">✓ مدیر اکانت اختصاصی ۲۴/۷</li>
                  </ul>
                </div>

                <button 
                  onClick={() => {
                    const newSub: VahajSubscription = {
                      id: 'sub_' + Date.now(),
                      userEmail: user?.email || 'guest@vahaj.ai',
                      userName: user?.name || 'مهمان گالری',
                      planName: 'بسته سازمانی (Enterprise)',
                      amount: 2890000,
                      currency: 'IRT',
                      status: 'pending',
                      created_at: new Date().toISOString()
                    };
                    const updated = [newSub, ...subscriptions];
                    setSubscriptions(updated);
                    localStorage.setItem('vahaj_subscriptions', JSON.stringify(updated));
                    showToast('درخواست خرید پکیج سازمانی ثبت شد و در انتظار تأیید ادمین است');
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/50 text-[#F9F6F0] font-bold hover:bg-[#D4AF37] hover:text-[#1A1A1A] transition-all"
                >
                  ثبت درخواست خرید سازمانی
                </button>
              </div>
            </div>
          </div>
        )}

        {currentTab === 'support' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
            <div className="text-center space-y-3">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-wider">پشتیبانی و راهنمایی وهج</span>
              <h1 className="text-3xl font-bold text-[#F9F6F0]">پاسخ به سوالات متداول طلافروشان</h1>
              <p className="text-sm text-[#F9F6F0]/70">تیم پشتیبانی تخصصی صنعت طلا و جواهر آماده پاسخگویی به شماست.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-3">
                <h3 className="text-base font-bold text-[#F9F6F0]">آیا عکس‌های خروجی کیفیت لازم برای چاپ کاتالوگ را دارند؟</h3>
                <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">بله، تمامی عکس‌های آتلیه‌ای با رزولوشن بالای ۴K و نورپردازی حرفه‌ای استاندارد طلافروشی‌ها خروجی داده می‌شوند.</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-3">
                <h3 className="text-base font-bold text-[#F9F6F0]">نحوه ثبت‌نام و فعال‌سازی اشتراک چگونه است؟</h3>
                <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">شما از طریق دکمه ورود با گوگل یا ثبت‌نام حساب خود را ایجاد می‌کنید و از صفحه تعرفه‌ها درخواست پکیج خود را ثبت می‌نمایید.</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-3">
                <h3 className="text-base font-bold text-[#F9F6F0]">آیا ریلزها مستقیماً روی اینستاگرام قابل انتشار هستند؟</h3>
                <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">بله، فرمت ویدیوها دقیقاً مطابق با استانداردهای ریلز اینستاگرام و واتس‌اپ با نسبت ۹:۱۶ تولید می‌شود.</p>
              </div>
              <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-3">
                <h3 className="text-base font-bold text-[#F9F6F0]">چگونه با پشتیبانی تلفنی ارتباط برقرار کنیم؟</h3>
                <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">از طریق پنل کاربری یا فرم تماس زیر می‌توانید درخواست خود را ثبت کنید تا کارشناسان ما در کمتر از ۱ ساعت تماس بگیرند.</p>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/40 space-y-6">
              <h3 className="text-xl font-bold text-[#F9F6F0]">ارسال تیکت پشتیبانی مستقیم</h3>
              <form onSubmit={(e) => { e.preventDefault(); showToast('پیام شما با موفقیت ارسال شد. کارشناسان وهج به زودی تماس می‌گیرند.'); }} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="نام و نام خانوادگی / نام گالری" required className="rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 px-4 py-3 text-sm text-[#F9F6F0] focus:outline-none focus:border-[#D4AF37]" />
                  <input type="text" placeholder="شماره تماس موبایل" required className="rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 px-4 py-3 text-sm text-[#F9F6F0] focus:outline-none focus:border-[#D4AF37]" />
                </div>
                <textarea rows={4} placeholder="شرح سوال یا درخواست پشتیبانی..." required className="w-full rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 p-4 text-sm text-[#F9F6F0] focus:outline-none focus:border-[#D4AF37]"></textarea>
                <button type="submit" className="py-3.5 px-8 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold hover:bg-[#D4AF37] transition-all">
                  ارسال پیام به پشتیبانی وهج
                </button>
              </form>
            </div>
          </div>
        )}

        {currentTab === 'admin' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
            {user?.role !== 'owner' ? (
              <div className="max-w-md mx-auto p-8 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/40 text-center space-y-6 shadow-2xl my-12">
                <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#1A1A1A] mx-auto">
                  <Shield className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-[#F9F6F0]">ورود به پنل مدیریت ادمین وهج</h2>
                <p className="text-xs text-[#F9F6F0]/70 leading-relaxed">
                  این بخش مخصوص مالک و مدیر ارشد پلتفرم است. برای دسترسی به پنل مدیریت، با حساب کاربری مالک وارد شوید یا دکمه زیر را بزنید.
                </p>
                <button 
                  onClick={() => {
                    const ownerUser: VahajUser = {
                      id: 'owner_1',
                      name: 'مدیر ارشد وهج (Owner)',
                      email: 'owner@vahaj.ai',
                      role: 'owner',
                      status: 'active',
                      profile: { shopName: 'دفتر مرکزی وهج', city: 'تهران', goal: 'مدیریت کل پلتفرم' }
                    };
                    setUser(ownerUser);
                    localStorage.setItem('vahaj_current_user', JSON.stringify(ownerUser));
                    showToast('با موفقیت به عنوان مالک سیستم وارد شدید');
                  }}
                  className="w-full py-3.5 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold hover:bg-[#D4AF37] transition-all"
                >
                  ورود شبیه‌سازی‌شده به عنوان مالک (Owner)
                </button>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#D4AF37]/20">
                  <div>
                    <h1 className="text-3xl font-bold text-[#F9F6F0]">پنل مدیریت ارشد پلتفرم وهج</h1>
                    <p className="text-sm text-[#F9F6F0]/70 mt-1">مدیریت درخواست‌های خرید اشتراک، کاربران و بررسی آمار سیستم</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="px-3.5 py-1.5 rounded-full bg-[#D4AF37]/20 text-[#1A1A1A] text-xs font-bold border border-[#D4AF37]/30">
                      نقش: مالک (Owner)
                    </span>
                  </div>
                </div>

                {/* Metrics */}
                <div className="grid sm:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-2">
                    <div className="text-xs text-[#F9F6F0]/60">مجموع تولیدات هوش مصنوعی</div>
                    <div className="text-3xl font-extrabold text-[#D4AF37]">۱,۴۵۰+</div>
                    <div className="text-[10px] text-[#D4AF37]">۲۴٪ رشد نسبت به ماه گذشته</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-2">
                    <div className="text-xs text-[#F9F6F0]/60">درخواست‌های اشتراک در انتظار</div>
                    <div className="text-3xl font-extrabold text-[#D4AF37]">
                      {subscriptions.filter(s => s.status === 'pending').length} مورد
                    </div>
                    <div className="text-[10px] text-[#D4AF37]">نیاز به بررسی و تأیید مالک</div>
                  </div>
                  <div className="p-6 rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 space-y-2">
                    <div className="text-xs text-[#F9F6F0]/60">درآمد کل ثبت‌شده</div>
                    <div className="text-3xl font-extrabold text-[#D4AF37]">۱۸.۵ میلیون تومان</div>
                    <div className="text-[10px] text-[#D4AF37]">تسویه حساب موفق</div>
                  </div>
                </div>

                {/* Subscriptions Review Table */}
                <div className="rounded-2xl bg-[#1A1A1A] border border-[#D4AF37]/30 overflow-hidden shadow-xl">
                  <div className="p-6 border-b border-[#D4AF37]/20 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-[#F9F6F0]">مدیریت و تأیید درخواست‌های خرید پکیج</h3>
                    <span className="text-xs text-[#F9F6F0]/60">کل درخواست‌ها: {subscriptions.length}</span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-start text-sm">
                      <thead className="bg-[#1A1A1A] text-[#F9F6F0]/70 text-xs border-b border-[#D4AF37]/20">
                        <tr>
                          <th className="p-4 text-start">کاربر / گالری</th>
                          <th className="p-4 text-start">نام بسته</th>
                          <th className="p-4 text-start">مبلغ (تومان)</th>
                          <th className="p-4 text-start">وضعیت</th>
                          <th className="p-4 text-start">عملیات مالک</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D4AF37]/10">
                        {subscriptions.map((sub) => (
                          <tr key={sub.id} className="hover:bg-[#1A1A1A]/40 transition-all">
                            <td className="p-4">
                              <div className="font-bold text-[#F9F6F0]">{sub.userName}</div>
                              <div className="text-xs text-[#F9F6F0]/60">{sub.userEmail}</div>
                            </td>
                            <td className="p-4 font-medium text-[#D4AF37]">{sub.planName}</td>
                            <td className="p-4 font-bold">{(sub.amount ?? 0).toLocaleString()} تومان</td>
                            <td className="p-4">
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${sub.status === 'approved' ? 'bg-[#D4AF37]/20 text-[#1A1A1A]' : sub.status === 'rejected' ? 'bg-[#D4AF37]/20 text-[#1A1A1A]' : 'bg-[#D4AF37]/20 text-[#1A1A1A]'}`}>
                                {sub.status === 'approved' ? 'تأییدشده' : sub.status === 'rejected' ? 'ردشده' : 'در انتظار تأیید'}
                              </span>
                            </td>
                            <td className="p-4 flex items-center gap-2">
                              {sub.status === 'pending' && (
                                <>
                                  <button 
                                    onClick={() => {
                                      const updated = subscriptions.map(s => s.id === sub.id ? { ...s, status: 'approved' as const } : s);
                                      setSubscriptions(updated);
                                      localStorage.setItem('vahaj_subscriptions', JSON.stringify(updated));
                                      showToast('درخواست خرید اشتراک تأیید شد');
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold transition-all"
                                  >
                                    تأیید
                                  </button>
                                  <button 
                                    onClick={() => {
                                      const updated = subscriptions.map(s => s.id === sub.id ? { ...s, status: 'rejected' as const } : s);
                                      setSubscriptions(updated);
                                      localStorage.setItem('vahaj_subscriptions', JSON.stringify(updated));
                                      showToast('درخواست خرید رد شد');
                                    }}
                                    className="px-3 py-1.5 rounded-lg bg-[#D4AF37] hover:bg-[#D4AF37] text-[#1A1A1A] text-xs font-bold transition-all"
                                  >
                                    رد
                                  </button>
                                </>
                              )}
                              {sub.status !== 'pending' && (
                                <span className="text-xs text-[#F9F6F0]/50">بررسی شده</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer setCurrentTab={handleTabChange} />
    <SorkhAccountCenter login={true} admin={true} />
</div>
  );
}
