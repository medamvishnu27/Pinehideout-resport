/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles, Menu, X, Calendar } from 'lucide-react';
import { PROPERTY_CONFIG } from '../data/pineHideoutContent';

export type ActiveTab = 'home' | 'rooms' | 'treks' | 'gallery' | 'about' | 'reach' | 'policies-faq' | 'booking';

interface HeaderProps {
  activeTab: ActiveTab;
  onNavigate: (tab: ActiveTab) => void;
  onOpenAssistant: () => void;
  onStartBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onNavigate,
  onOpenAssistant,
  onStartBooking,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: ActiveTab; label: string }[] = [
    { id: 'rooms', label: 'Rooms' },
    { id: 'treks', label: 'Treks' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'about', label: 'Our Story' },
    { id: 'reach', label: 'How to Reach' },
    { id: 'policies-faq', label: 'Policies & FAQ' },
  ];

  const handleNavClick = (tab: ActiveTab) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d1813]/95 backdrop-blur-md border-b border-white/10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
        
        {/* Zone 1: Single text element wordmark */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-left group cursor-pointer focus:outline-none"
          aria-label="Pine Hideout Home"
        >
          <span className="font-serif text-2xl sm:text-2xl font-semibold tracking-tight text-[#f4efe6] group-hover:text-[#d4895a] transition-colors">
            {PROPERTY_CONFIG.brand.name}
          </span>
        </button>

        {/* Zone 2: 4–6 clean text navigation links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#b5ada0]">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors py-1 cursor-pointer whitespace-nowrap relative ${
                  isActive
                    ? 'text-[#f4efe6] font-semibold'
                    : 'hover:text-[#f4efe6] text-[#b5ada0]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#d4895a] rounded-full" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1–2 primary actions */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* AI Assistant Quick Trigger */}
          <button
            onClick={onOpenAssistant}
            className="flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium text-[#ede7dc] bg-[#162720] hover:bg-[#1e352b] border border-[#2a4236] rounded-md transition-all whitespace-nowrap cursor-pointer"
            aria-label="Open Property & Trek Assistant"
            title="Chat with property and trek assistant"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#d4895a]" />
            <span className="hidden sm:inline">Ask</span> Assistant
          </button>

          {/* Primary Booking CTA */}
          <button
            onClick={() => {
              onStartBooking();
              setMobileMenuOpen(false);
            }}
            className="flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0b1410] bg-[#d4895a] hover:bg-[#e0986a] rounded-md transition-colors shadow-xs whitespace-nowrap cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book a Stay</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#ede7dc] hover:bg-[#162720] rounded-md transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0e1a14] border-b border-white/10 px-4 pt-3 pb-6 shadow-xl">
          <div className="flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('home')}
              className={`text-left px-3 py-2 text-base font-medium rounded-md cursor-pointer ${
                activeTab === 'home' ? 'bg-[#1a3026] text-[#f4efe6] font-semibold' : 'text-[#b5ada0] hover:text-[#f4efe6]'
              }`}
            >
              Home Overview
            </button>
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left px-3 py-2 text-base font-medium rounded-md cursor-pointer ${
                  activeTab === link.id ? 'bg-[#1a3026] text-[#f4efe6] font-semibold' : 'text-[#b5ada0] hover:text-[#f4efe6]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2.5">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAssistant();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-[#ede7dc] bg-[#162720] border border-[#2a4236] rounded-md"
            >
              <Sparkles className="w-4 h-4 text-[#d4895a]" />
              Property & Trek Assistant
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onStartBooking();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-[#0b1410] bg-[#d4895a] rounded-md"
            >
              <Calendar className="w-4 h-4" />
              Demo Booking Journey
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
