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

export function Header({ currentTab, setCurrentTab, currentUser, onOpenAuth, onOpenAdmin, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navItems = [
    { id: 'studio', label: 'استودیو هوش مصنوعی', icon: Sparkles },
    { id: 'gallery', label: 'گالری نمونه‌ها', icon: Image },
    { id: 'calendar', label: 'تقویم محتوا', icon: Calendar },
    { id: 'pricing', label: 'تعرفه‌ها و اشتراک', icon: CreditCard },
    { id: 'support', label: 'پشتیبانی', icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#1A1A1A]/95 backdrop-blur-md border-b border-[#D4AF37]/30 text-[#F9F6F0]" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => setCurrentTab?.('studio')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#D4AF37] to-[#D4AF37] flex items-center justify-center text-[#1A1A1A] font-bold text-2xl shadow-lg shadow-[#D4AF37]/20 group-hover:scale-105 transition-transform">
            و
          </div>
          <div>
            <span className="text-2xl font-black tracking-wider text-[#F9F6F0] font-serif">وَهَج</span>
            <span className="block text-[10px] text-[#D4AF37] tracking-widest uppercase">AI Jewelry Studio</span>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab?.(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#D4AF37] text-[#FFFFFF] shadow-md font-semibold'
                    : 'text-[#F9F6F0]/80 hover:text-[#F9F6F0] hover:bg-[#D4AF37]/10'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#F9F6F0]' : 'text-[#D4AF37]'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Admin, Auth or Profile */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#D4AF37]/10 border border-[#D4AF37]/40 text-[#1A1A1A] hover:bg-[#D4AF37]/20 transition-colors"
          >
            <Shield className="w-3.5 h-3.5" />
            پنل مدیریت
          </button>

          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg bg-[#D4AF37]/20 hover:bg-[#D4AF37]/30 border border-[#D4AF37]/50 transition-colors text-[#1A1A1A]"
              >
                <div className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#1A1A1A] flex items-center justify-center font-bold text-xs">
                  {currentUser.name.charAt(0)}
                </div>
                <span className="text-sm font-medium">{currentUser.name}</span>
                <ChevronDown className="w-4 h-4 text-[#D4AF37]" />
              </button>

              {profileOpen && (
                <div className="absolute left-0 mt-2 w-64 rounded-xl bg-[#1A1A1A] border border-[#D4AF37]/40 shadow-2xl p-4 text-[#F9F6F0] z-50">
                  <div className="border-b border-[#1A1A1A] pb-3 mb-3">
                    <p className="font-bold text-sm text-[#D4AF37]">{currentUser.name}</p>
                    <p className="text-xs text-neutral-400 mt-0.5">{currentUser.email}</p>
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] bg-[#D4AF37]/20 text-[#1A1A1A] font-medium">
                      <CheckCircle2 className="w-3 h-3" />
                      {currentUser.role === 'owner' ? 'مدیر کل سیستم' : 'عضو فعال وهج'}
                    </div>
                  </div>
                  {currentUser.profile?.shopName && (
                    <div className="text-xs text-neutral-300 mb-3 space-y-1">
                      <p>گالری: <span className="text-[#F9F6F0] font-medium">{currentUser.profile.shopName}</span></p>
                      <p>شهر: <span className="text-[#F9F6F0] font-medium">{currentUser.profile.city || 'تهران'}</span></p>
                    </div>
                  )}
                  <button
                    onClick={() => {
                      setProfileOpen(false);
                      onLogout?.();
                    }}
                    className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#1A1A1A] text-xs font-semibold transition-colors"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    خروج از حساب
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D4AF37] text-[#1A1A1A] font-bold text-sm shadow-lg shadow-[#D4AF37]/30 hover:bg-[#F9F6F0] transition-all"
            >
              <User className="w-4 h-4" />
              ورود / ثبت‌نام
            </button>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={onOpenAdmin}
            aria-label="پنل مدیریت"
            className="p-2 rounded-lg bg-[#D4AF37]/10 text-[#FFFFFF] border border-[#D4AF37]/30"
          >
            <Shield className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="منو"
            className="p-2 rounded-lg text-[#F9F6F0] hover:bg-[#1A1A1A]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1A1A1A] border-b border-[#D4AF37]/30 px-4 py-4 space-y-2 animate-fadeIn" dir="rtl">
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
                  isActive ? 'bg-[#D4AF37] text-[#FFFFFF] font-bold' : 'text-[#F9F6F0] hover:bg-[#1A1A1A]'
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
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#FFFFFF] flex items-center justify-center font-bold">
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
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-[#D4AF37]/10 text-[#FFFFFF] text-xs font-semibold"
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
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-[#D4AF37] text-[#FFFFFF] font-bold text-sm shadow-lg"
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
