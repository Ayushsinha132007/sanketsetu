import React from 'react';
import {
  MessageSquareText,
  Camera,
  ArrowUpRight,
  GitCompareArrows,
  MonitorSmartphone,
  ShieldAlert,
  Info,
  Clock,
  ChevronRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { DEMO_SENTENCES, SIGN_TOKENS } from '../data/islVocabulary';
import { SUPPORTED_GESTURES } from '../utils/gestureClassifier';

export default function Dashboard() {
  const { history, setActivePage } = useApp();

  const textToSignCount = history.filter(
    (h) => h.direction === 'Text → ISL' || h.direction === 'Speech → ISL'
  ).length;
  const signToTextCount = history.filter((h) => h.direction === 'ISL → Text').length;
  const totalCount = history.length;

  const secondaryModules = [
    {
      id: 'announcement',
      title: 'Announcement Change Detection',
      desc: 'Isolate changed segments between consecutive public announcements.',
      icon: GitCompareArrows,
    },
    {
      id: 'adaptive',
      title: 'Adaptive Display Profiles',
      desc: 'Scale avatar size, typography, and speed for Mobile, Tablet, or Kiosk.',
      icon: MonitorSmartphone,
    },
    {
      id: 'clarification',
      title: 'Low-Confidence Clarification',
      desc: 'Threshold-based prompt workflow for ambiguous gesture detections.',
      icon: ShieldAlert,
    },
    {
      id: 'about',
      title: 'System Architecture & Scope',
      desc: '8-component bidirectional pipeline and prototype scope documentation.',
      icon: Info,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 pb-2">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-blue-700 tracking-wide uppercase">
            Bridging Communication Through Indian Sign Language
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-zinc-950">
            SanketSetu AI
          </h1>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Bidirectional Indian Sign Language translation workspace combining speech &amp; text
            avatar synthesis with real-time MediaPipe hand landmark recognition.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setActivePage('text-to-sign')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-zinc-950 text-white text-[13px] font-medium hover:bg-zinc-800 transition shadow-xs"
          >
            <MessageSquareText className="w-4 h-4 text-zinc-300" />
            Translate Text / Speech
          </button>
          <button
            type="button"
            onClick={() => setActivePage('sign-to-text')}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white text-zinc-900 border border-zinc-300 text-[13px] font-medium hover:bg-zinc-50 transition shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            <Camera className="w-4 h-4 text-zinc-500" />
            Open Webcam Detector
          </button>
        </div>
      </div>

      {/* Unified Hairline Metric Strip */}
      <div className="bg-white rounded-xl border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-zinc-200/80">
        <div className="p-5">
          <p className="text-xs font-medium text-zinc-500">Session Translations</p>
          <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums mt-1.5">
            {totalCount}
          </p>
          <p className="text-[11px] text-zinc-400 mt-1">
            {totalCount === 0 ? 'Waiting for first run' : 'Saved in browser LocalStorage'}
          </p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-zinc-500">Text / Speech → ISL</p>
          <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums mt-1.5">
            {textToSignCount}
          </p>
          <p className="text-[11px] text-zinc-400 mt-1">English &amp; Hindi avatar runs</p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-zinc-500">Sign → Text (Webcam)</p>
          <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums mt-1.5">
            {signToTextCount}
          </p>
          <p className="text-[11px] text-zinc-400 mt-1">MediaPipe gesture captures</p>
        </div>

        <div className="p-5">
          <p className="text-xs font-medium text-zinc-500">Curated Vocabulary</p>
          <p className="text-2xl font-semibold tracking-tight text-zinc-950 tabular-nums mt-1.5">
            {DEMO_SENTENCES.length}{' '}
            <span className="text-sm font-medium text-zinc-500">phrases</span>
          </p>
          <p className="text-[11px] text-zinc-400 mt-1">
            {Object.keys(SIGN_TOKENS).length} sign tokens · {SUPPORTED_GESTURES.length} webcam
            gestures
          </p>
        </div>
      </div>

      {/* Primary Bidirectional Workflows */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <button
          type="button"
          onClick={() => setActivePage('text-to-sign')}
          className="text-left bg-white rounded-xl border border-zinc-200/90 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-zinc-400 transition-all group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                Forward Pipeline
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-950 tracking-tight">
                Text &amp; Speech → ISL Avatar
              </h3>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Convert English or Hindi sentences and Web Speech microphone input into keyframed
                3D-style avatar sign sequences with speed controls.
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-500">
            <span className="font-mono bg-zinc-100 px-2 py-0.5 rounded text-zinc-700">
              RAILWAY → STATION → WHERE
            </span>
            <span>EN / HI</span>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActivePage('sign-to-text')}
          className="text-left bg-white rounded-xl border border-zinc-200/90 p-6 shadow-[0_1px_2px_rgba(0,0,0,0.03)] hover:border-zinc-400 transition-all group flex flex-col justify-between"
        >
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                Reverse Pipeline
              </span>
              <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-zinc-950 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-zinc-950 tracking-tight">
                Sign Language → Text (Webcam)
              </h3>
              <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                Detect 21 hand landmarks in real time via MediaPipe Hands, build English sentences,
                and play them aloud using SpeechSynthesis.
              </p>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center gap-1.5 flex-wrap">
            {SUPPORTED_GESTURES.map((g) => (
              <span
                key={g.word}
                className="text-[11px] font-medium px-2 py-0.5 rounded bg-zinc-100 text-zinc-700"
              >
                {g.word}
              </span>
            ))}
          </div>
        </button>
      </div>

      {/* Bottom Split: Context Modules List + Real Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Context & System Modules */}
        <div className="lg:col-span-7 bg-white rounded-xl border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <div className="px-5 py-4 border-b border-zinc-200/80 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-950">
              Context-Aware &amp; Adaptive Modules
            </h3>
            <span className="text-[11px] text-zinc-400">4 modules</span>
          </div>
          <div className="divide-y divide-zinc-100">
            {secondaryModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => setActivePage(mod.id)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-zinc-50/90 transition-colors group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-zinc-100 text-zinc-600 flex items-center justify-center shrink-0 group-hover:bg-zinc-950 group-hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-zinc-900 truncate">
                        {mod.title}
                      </p>
                      <p className="text-xs text-zinc-500 truncate mt-0.5">{mod.desc}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-zinc-300 group-hover:text-zinc-600 shrink-0 transition-colors" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Real Recent Activity */}
        <div className="lg:col-span-5 bg-white rounded-xl border border-zinc-200/90 shadow-[0_1px_2px_rgba(0,0,0,0.03)] flex flex-col">
          <div className="px-5 py-4 border-b border-zinc-200/80 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-zinc-950">Recent Activity</h3>
            {history.length > 0 && (
              <button
                type="button"
                onClick={() => setActivePage('history')}
                className="text-xs font-medium text-blue-700 hover:text-blue-800"
              >
                View all
              </button>
            )}
          </div>

          <div className="p-5 flex-1 flex flex-col">
            {history.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-8 px-4">
                <div className="w-9 h-9 rounded-lg bg-zinc-100 text-zinc-400 flex items-center justify-center mb-3">
                  <Clock className="w-4 h-4" />
                </div>
                <p className="text-[13px] font-medium text-zinc-800">No translations yet</p>
                <p className="text-xs text-zinc-500 mt-1 max-w-[230px] leading-relaxed">
                  Translations you run in Text → ISL or Webcam Sign → Text will appear here.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {history.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="pb-3 border-b border-zinc-100 last:border-b-0 last:pb-0 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-blue-700">
                        {item.direction}
                      </span>
                      <span className="text-[11px] text-zinc-400 tabular-nums">
                        {item.timestamp}
                      </span>
                    </div>
                    <p className="text-xs font-medium text-zinc-900 truncate">{item.input}</p>
                    <p className="text-xs text-zinc-500 truncate">→ {item.output}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
