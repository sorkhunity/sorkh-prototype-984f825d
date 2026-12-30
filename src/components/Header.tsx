import OrganizationServices from "./OrganizationServices";
import React, { useState, useEffect } from 'react';
import { Sparkles, Image, Calendar, Tag, CreditCard, HelpCircle, Shield, User, Menu, X, LogOut, CheckCircle2, ChevronDown, Lock } from 'lucide-react';
import { VahajUser } from '../types';

interface HeaderProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: VahajUser | null;
  onOpenAuth: () => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export function Header({ currentTab, setCurrentTab, currentUser = null, onOpenAuth, onOpenAdmin, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // هدر در یک ردیف: لوگو، نمونه‌ها، تعرفه‌ها، خدمات سازمان‌ها، پشتیبانی و دکمه ورود / ثبت‌نام (بدون لینک پنل مدیریت)
  const navItems = [
    { id: 'gallery', label: 'نمونه‌ها', icon: Image },
    { id: 'pricing', label: 'تعرفه‌ها', icon: CreditCard },
    { id: 'services', label: 'خدمات سازمان‌ها', icon: Sparkles },
    { id: 'support', label: 'پشتیبانی', icon: HelpCircle },
  ];

  return (
    <header className=\"sticky top-0 z-50 bg-[#1A2A42] backdrop-blur-md border-b border-[#C9A24B]/30 text-[#FAF7F0] shadow-md\" dir=\"rtl\">
      <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between\">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentTab?.('studio')}
          className=\"flex items-center gap-3 cursor-pointer group\"
        >
          <div className=\"w-11 h-11 rounded-xl bg-gradient-to-br from-[#C9A24B] to-[#C9A24B]/80 flex items-center justify-center text-[#0F1B2D] font-bold text-2xl shadow-lg shadow-[#C9A24B]/20 group-hover:scale-105 transition-transform\">
            و
          </div>
          <div>
            <span className=\"text-2xl font-black tracking-wider text-[#FAF7F0] font-serif\">وَهَج</span>
            <span className=\"block text-[10px] text-[#C9A24B] tracking-widest uppercase font-semibold\">AI Jewelry Studio</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className=\"hidden md:flex items-center gap-1 lg:gap-3\">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#C9A24B] text-[#FFFFFF] shadow-md font-bold'
                    : 'text-[#FAF7F0] hover:text-[#C9A24B] hover:bg-[#FAF7F0]/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#FFFFFF]' : 'text-[#C9A24B]'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Auth or Profile */}
        <div className=\"hidden md:flex items-center gap-3\">
          {currentUser ? (
            <div className=\"relative\">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className=\"flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#0F1B2D] hover:bg-[#0F1B2D]/80 border border-[#C9A24B]/40 transition-colors text-[#FAF7F0]\"
              >
                <div className=\"w-7 h-7 rounded-full bg-[#C9A24B] text-[#0F1B2D] flex items-center justify-center font-bold text-xs\">
                  {currentUser.name.charAt(0)}
                </div>
                <span className=\"text-sm font-medium\">{currentUser.name}</span>
                <ChevronDown className=\"w-4 h-4 text-[#C9A24B]\" />
              </button>

              {profileOpen && (
                <div className=\"absolute left-0 mt-2 w-64 rounded-xl bg-[#1A2A42] border border-[#C9A24B]/50 shadow-2xl p-4 text-[#FAF7F0] z-50\">
                  <div className=\"border-b border-[#FAF7F0]/10 pb-3 mb-3\">
                    <p className=\"font-bold text-sm text-[#C9A24B]\">{currentUser.name}</p>
                    <p className=\"text-xs text-[#C5CCD8] mt-0.5\">{currentUser.email}</p>
                    <div className=\"mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-[#C9A24B]/20 text-[#111111] font-semibold\">
                      <CheckCircle2 className=\"w-3 h-3\" />
                      {currentUser.role === 'owner' ? 'مدیر کل سیستم' : 'عضو فعال وهج'}
                    </div>
                  </div>
                  {currentUser.role === 'owner' && (
                    <button
                      onClick={() => {
                        setProfileOpen(false);
                        onOpenAdmin?.();
                      }}
                      className=\"w-full mb-2 flex items-center justify-center gap-2 py-2 rounded-lg bg-[#C9A24B] text-[#0F1B2D] text-xs font-bold transition-colors\"
                    >
                      <Shield className=\"w-3.5 h-3.5\" />
                      پنل مدیریت
                    </button>
                  )}
                  {currentUser.profile?.shopName && (
                    <div className=\"text-xs text-[#C5CCD8] mb-3 space-y-1\">
                      <p>گالری: <span className=\"text-[#FAF7F0] font-medium\">{currentUser.profile.shopName}</span></p>
                      <p>شهر: <span className=\"text-[#FAF7F0] font-medium\">{currentUser.profile.city || 'تهران'}</span></p>
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout?.();
                    }}
                    className=\"w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#FAF7F0]/10 hover:bg-[#FAF7F0]/20 text-[#111111] text-xs font-semibold transition-colors\"
                  >
                    <LogOut className=\"w-3.5 h-3.5\" />
                    خروج از حساب
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className=\"flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#C9A24B] text-[#0F1B2D] font-bold text-sm shadow-lg shadow-[#C9A24B]/20 hover:bg-[#FAF7F0] transition-all\"
            >
              <User className=\"w-4 h-4\" />
              ورود / ثبت‌نام
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className=\"flex md:hidden items-center gap-2\">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label=\"منو\"
            className=\"p-2.5 rounded-xl bg-[#0F1B2D] text-[#FAF7F0] border border-[#C9A24B]/30\"
          >
            {mobileMenuOpen ? <X className=\"w-6 h-6 text-[#C9A24B]\" /> : <Menu className=\"w-6 h-6 text-[#C9A24B]\" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className=\"md:hidden bg-[#1A2A42] border-b border-[#C9A24B]/30 px-4 py-6 space-y-3 animate-fadeIn shadow-2xl\" dir=\"rtl\">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentTab?.(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive ? 'bg-[#C9A24B] text-[#FFFFFF] font-bold shadow-md' : 'text-[#FAF7F0] hover:bg-[#FAF7F0]/10'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#FFFFFF]' : 'text-[#C9A24B]'}`} />
                {item.label}
              </button>
            );
          })}

          <div className=\"pt-4 border-t border-[#FAF7F0]/10 flex flex-col gap-3\">
            {currentUser ? (
              <div className=\"space-y-3 p-4 rounded-xl bg-[#0F1B2D] border border-[#C9A24B]/30\">
                <div className=\"flex items-center gap-3\">
                  <div className=\"w-10 h-10 rounded-full bg-[#C9A24B] text-[#FFFFFF] flex items-center justify-center font-bold text-base\">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <p className=\"text-sm font-bold text-[#FAF7F0]\">{currentUser.name}</p>
                    <p className=\"text-xs text-[#C5CCD8]\">{currentUser.email}</p>
                  </div>
                </div>
                {currentUser.role === 'owner' && (
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenAdmin?.();
                    }}
                    className=\"w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#C9A24B] text-[#FFFFFF] text-xs font-bold shadow\"
                  >
                    <Shield className=\"w-4 h-4\" />
                    پنل مدیریت
                  </button>
                )}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout?.();
                  }}
                  className=\"w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#FAF7F0]/10 text-[#FFFFFF] text-xs font-semibold\"
                >
                  <LogOut className=\"w-4 h-4\" />
                  خروج از حساب
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth?.();
                }}
                className=\"w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#C9A24B] text-[#FFFFFF] font-bold text-sm shadow-lg\"
              >
                <User className=\"w-5 h-5\" />
                ورود / ثبت‌نام
              </button>
            )}
          </div>
        </div>
      )}
    </header>
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive ? 'bg-[#D4AF37] text-[#111111] font-bold' : 'text-[#F9F6F0] hover:bg-[#1A1A1A]'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#F9F6F0]' : 'text-[#D4AF37]'}`} />
                {item.label}
              </button>
            );
          })}

          <div className="pt-3 border-t border-[#1A1A1A] flex flex-col gap-2">
            {currentUser ? (
              <div className="space-y-3 p-3 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/20">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#111111] flex items-center justify-center font-bold">
                    {currentUser.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#F9F6F0]">{currentUser.name}</p>
                    <p className="text-xs text-neutral-400">{currentUser.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onLogout?.();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#D4AF37]/10 text-[#111111] text-xs font-semibold"
                >
                  <LogOut className="w-4 h-4" />
                  خروج از حساب
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth?.();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D4AF37] text-[#111111] font-bold text-sm shadow-lg"
              >
                <User className="w-5 h-5" />
                ورود / ثبت‌نام
              </button>
            )}
          </div>
        </div>
      )}
    <OrganizationServices business={"پلتفرم تولید محتوای تبلیغاتی برای گالری‌های طلا و جواهر"} />
</header>
  );
}
