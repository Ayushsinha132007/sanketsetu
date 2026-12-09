import React, { useState } from 'react';
import {
  LayoutDashboard,
  MessageSquareText,
  Camera,
  GitCompareArrows,
  MonitorSmartphone,
  ShieldAlert,
  History,
  Info,
  Menu,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
  { id: 'text-to-sign', label: 'Text / Speech → ISL', icon: MessageSquareText },
  { id: 'sign-to-text', label: 'Sign → Text (Webcam)', icon: Camera },
  { id: 'announcement', label: 'Announcement Diff', icon: GitCompareArrows },
  { id: 'adaptive', label: 'Adaptive Display', icon: MonitorSmartphone },
  { id: 'clarification', label: 'Confidence Gate', icon: ShieldAlert },
  { id: 'history', label: 'Translation History', icon: History },
  { id: 'about', label: 'Architecture', icon: Info },
];

function BrandMark() {
  return (
    <svg viewBox="0 0 32 32" className="w-8 h-8 shrink-0" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="#09090B" />
      <path
        d="M8 20C8 14.477 12.477 10 18 10H24"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 12C24 17.523 19.523 22 14 22H8"
        stroke="#60A5FA"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="24" cy="10" r="2" fill="#60A5FA" />
      <circle cx="8" cy="22" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export default function Layout({ children }) {
  const { activePage, setActivePage, adaptiveSettings } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const hasSpeechRecognition =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  const hasSpeechSynthesis =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const handleNavClick = (id) => {
    setActivePage(id);
    setMobileOpen(false);
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex bg-[#FAFAFA] text-zinc-950">
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-zinc-950/30 backdrop-blur-[2px] lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-zinc-200/80 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="px-4 h-16 border-b border-zinc-200/70 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <BrandMark />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <h1 className="font-semibold text-[14px] tracking-tight text-zinc-950 truncate">
                  SanketSetu
                </h1>
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-600 border border-zinc-200/80">
                  AI
                </span>
              </div>
              <p className="text-[11px] text-zinc-500 truncate">
                ISL Translation Studio
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded-md text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
          <p className="px-2.5 pb-2 text-[11px] font-medium text-zinc-400">
            Workspace
          </p>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'bg-zinc-950 text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-zinc-100/80 hover:text-zinc-950'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-zinc-200' : 'text-zinc-400'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Minimal System Status */}
        <div className="p-4 border-t border-zinc-200/70 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-zinc-400">Runtime</span>
            <span className="text-[11px] font-medium text-zinc-500">v1.0 Prototype</span>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-zinc-600">
              <span>MediaPipe Hands</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-700 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                Local
              </span>
            </div>
            <div className="flex items-center justify-between text-zinc-600">
              <span>Speech Input</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-700 font-medium">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    hasSpeechRecognition ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                {hasSpeechRecognition ? 'Ready' : 'N/A'}
              </span>
            </div>
            <div className="flex items-center justify-between text-zinc-600">
              <span>Voice Output</span>
              <span className="inline-flex items-center gap-1.5 text-zinc-700 font-medium">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    hasSpeechSynthesis ? 'bg-emerald-500' : 'bg-amber-500'
                  }`}
                />
                {hasSpeechSynthesis ? 'Ready' : 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="sticky top-0 z-20 bg-[#FAFAFA]/90 backdrop-blur-md border-b border-zinc-200/80 px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg text-zinc-600 hover:bg-zinc-200/60"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-zinc-400 hidden sm:inline">SanketSetu</span>
              <span className="text-zinc-300 hidden sm:inline">/</span>
              <h2 className="font-semibold text-zinc-950 tracking-tight">
                {currentNav.label}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white text-zinc-600 border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              Display: <span className="text-zinc-950 capitalize">{adaptiveSettings.mode}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-white text-zinc-700 border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Academic Demo
            </span>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8 max-w-6xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
