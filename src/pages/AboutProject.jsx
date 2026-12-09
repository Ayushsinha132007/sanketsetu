import React from 'react';
import {
  ArrowRight,
  Mic,
  Cpu,
  UserCheck,
  Camera,
  GitCompareArrows,
  MonitorSmartphone,
  ShieldAlert,
  Sparkles,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const EIGHT_COMPONENTS = [
  {
    num: 1,
    title: 'Input',
    desc: 'Accepts English/Hindi text, microphone speech, or live webcam sign video.',
    icon: Mic,
  },
  {
    num: 2,
    title: 'Speech Recognition & Text Processing',
    desc: 'Converts spoken audio via Web Speech API and normalises text into clean tokens.',
    icon: Cpu,
  },
  {
    num: 3,
    title: 'Context-Aware ISL Translation',
    desc: 'Maps processed phrases into Indian Sign Language gloss sequences (prototype uses 10 curated phrases).',
    icon: Sparkles,
  },
  {
    num: 4,
    title: '3D Avatar Animation',
    desc: 'Renders smooth keyframed signing gestures and facial expressions with playback & speed controls.',
    icon: UserCheck,
  },
  {
    num: 5,
    title: 'Gesture Recognition Using Camera',
    desc: 'Tracks 21 hand landmarks using MediaPipe Hands to classify predefined signs into English text.',
    icon: Camera,
  },
  {
    num: 6,
    title: 'Announcement Change Detection',
    desc: 'Compares consecutive public announcements so only modified sign segments are updated.',
    icon: GitCompareArrows,
  },
  {
    num: 7,
    title: 'Adaptive Gesture Visibility',
    desc: 'Dynamically adjusts avatar scale, text size, and signing speed for Mobile, Tablet, or Public Screens.',
    icon: MonitorSmartphone,
  },
  {
    num: 8,
    title: 'Clarification of Signs',
    desc: 'Prompts the user to repeat or confirm when recognition confidence falls below threshold.',
    icon: ShieldAlert,
  },
];

export default function AboutProject() {
  return (
    <div className="space-y-6">
      {/* Objective Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xl font-bold text-slate-900">SanketSetu AI</h2>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-700 border border-blue-200">
            Academic Project Prototype
          </span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          <strong className="text-slate-900">Objective:</strong> To develop a bidirectional
          translation system between English/Hindi and Indian Sign Language using speech
          recognition, natural language processing, computer vision, gesture recognition and 3D
          avatar animation.
        </p>
      </div>

      {/* Simple Architecture Diagram */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          System Architecture Flow (Bidirectional)
        </h3>

        <div className="space-y-4">
          {/* Forward Path */}
          <div className="rounded-xl bg-blue-50/60 border border-blue-200 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-3">
              Path A: Text / Speech → Indian Sign Language
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-800">
              <span className="px-3 py-2 rounded-lg bg-white border border-blue-200 shadow-2xs">
                1. Text / Mic Input
              </span>
              <ArrowRight className="w-4 h-4 text-blue-500 shrink-0" />
              <span className="px-3 py-2 rounded-lg bg-white border border-blue-200 shadow-2xs">
                2. Speech & Text Processing
              </span>
              <ArrowRight className="w-4 h-4 text-blue-500 shrink-0" />
              <span className="px-3 py-2 rounded-lg bg-white border border-blue-200 shadow-2xs">
                3. Context-Aware ISL & 6. Diff Check
              </span>
              <ArrowRight className="w-4 h-4 text-blue-500 shrink-0" />
              <span className="px-3 py-2 rounded-lg bg-white border border-blue-200 shadow-2xs">
                4. 3D Avatar + 7. Adaptive Display
              </span>
            </div>
          </div>

          {/* Reverse Path */}
          <div className="rounded-xl bg-purple-50/60 border border-purple-200 p-4">
            <p className="text-[11px] font-bold uppercase tracking-wider text-purple-700 mb-3">
              Path B: Indian Sign Language → Text / Speech
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-800">
              <span className="px-3 py-2 rounded-lg bg-white border border-purple-200 shadow-2xs">
                1. Webcam Video Input
              </span>
              <ArrowRight className="w-4 h-4 text-purple-500 shrink-0" />
              <span className="px-3 py-2 rounded-lg bg-white border border-purple-200 shadow-2xs">
                5. MediaPipe Hands Landmarks
              </span>
              <ArrowRight className="w-4 h-4 text-purple-500 shrink-0" />
              <span className="px-3 py-2 rounded-lg bg-white border border-purple-200 shadow-2xs">
                8. Confidence & Clarification Gate
              </span>
              <ArrowRight className="w-4 h-4 text-purple-500 shrink-0" />
              <span className="px-3 py-2 rounded-lg bg-white border border-purple-200 shadow-2xs">
                Sentence Builder & TTS Output
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 8 Components Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-base font-semibold text-slate-900">
          8 Core System Components
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {EIGHT_COMPONENTS.map((comp) => {
            const Icon = comp.icon;
            return (
              <div
                key={comp.num}
                className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-3.5"
              >
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 shrink-0 shadow-2xs">
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {comp.num}. {comp.title}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{comp.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Academic Scope & Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            Implemented in This Prototype
          </h3>
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>Live Web Speech API (English & Hindi) and SpeechSynthesis TTS.</li>
            <li>Predefined 10-sentence ISL vocabulary with keyframed animated avatar.</li>
            <li>Real-time MediaPipe Hands 21-landmark detection for 4 gestures.</li>
            <li>Live announcement diffing, adaptive display presets, and LocalStorage history.</li>
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            Simulated / Future AI Integration
          </h3>
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>Low-confidence clarification percentages are simulated for demonstration.</li>
            <li>Dashboard baseline counters include clearly labeled demo data.</li>
            <li>Full continuous ISL grammar NLP and 3D rigged GLTF avatar require future ML training.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
