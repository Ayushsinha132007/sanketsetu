import React, { useState } from 'react';
import { Smartphone, Tablet, Tv, Play, Pause } from 'lucide-react';
import { DISPLAY_PRESETS, useApp } from '../context/AppContext';
import SigningAvatar from '../components/SigningAvatar';
import { SIGN_TOKENS } from '../data/islVocabulary';

const PRESET_ICONS = {
  mobile: Smartphone,
  tablet: Tablet,
  public: Tv,
};

export default function AdaptiveDisplay() {
  const { adaptiveSettings, selectDisplayMode } = useApp();
  const [previewPlaying, setPreviewPlaying] = useState(true);

  const activePreset = DISPLAY_PRESETS[adaptiveSettings.mode] || DISPLAY_PRESETS.tablet;

  const textSizeClass =
    activePreset.textSize === 'xl'
      ? 'text-xl font-bold'
      : activePreset.textSize === 'sm'
      ? 'text-sm font-semibold'
      : 'text-base font-semibold';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Adaptive Gesture Visibility & Display Settings
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Automatically scale avatar size, caption typography, signing speed, and layout for
              different target screens.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200 self-start">
            Active: {activePreset.label}
          </span>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 text-xs text-slate-600">
          <strong>How to use:</strong> Select a display profile below to update the live preview and
          apply those visibility settings to the Text → ISL module.
        </div>
      </div>

      {/* Mode Selector Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.values(DISPLAY_PRESETS).map((preset) => {
          const Icon = PRESET_ICONS[preset.id];
          const isSelected = adaptiveSettings.mode === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => selectDisplayMode(preset.id)}
              className={`text-left p-5 rounded-2xl border transition-all ${
                isSelected
                  ? 'bg-gradient-to-br from-blue-50 to-purple-50 border-blue-400 shadow-md ring-2 ring-blue-500/20'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="flex items-center justify-between">
                <div
                  className={`p-2.5 rounded-xl ${
                    isSelected ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                  {preset.badge}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 mt-3.5">{preset.label}</h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">{preset.description}</p>

              <div className="mt-4 pt-3 border-t border-slate-200/70 grid grid-cols-3 gap-2 text-[11px]">
                <div>
                  <span className="text-slate-400 block">Avatar</span>
                  <strong className="text-slate-800">{Math.round(preset.avatarScale * 100)}%</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Text</span>
                  <strong className="text-slate-800 uppercase">{preset.textSize}</strong>
                </div>
                <div>
                  <span className="text-slate-400 block">Speed</span>
                  <strong className="text-slate-800">{preset.animationSpeed}x</strong>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Preview */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              Live Adaptive Layout Preview
            </h3>
            <p className="text-xs text-slate-500">
              Previewing <strong>{activePreset.label}</strong> ({activePreset.badge})
            </p>
          </div>
          <button
            type="button"
            onClick={() => setPreviewPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition"
          >
            {previewPlaying ? (
              <>
                <Pause className="w-3.5 h-3.5" /> Pause Preview
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5" /> Play Preview
              </>
            )}
          </button>
        </div>

        <div className="flex justify-center bg-slate-100/80 rounded-2xl p-4 sm:p-6 border border-slate-200">
          <div
            className={`w-full ${activePreset.containerWidth} bg-white rounded-2xl border border-slate-200 p-4 shadow-md transition-all duration-300 space-y-3`}
          >
            <div className="flex items-center justify-between text-xs text-slate-500 border-b border-slate-100 pb-2">
              <span className="font-semibold text-blue-700">SanketSetu Display</span>
              <span>Speed: {activePreset.animationSpeed}x</span>
            </div>

            <SigningAvatar
              activeToken={SIGN_TOKENS.PLATFORM}
              isPlaying={previewPlaying}
              speed={activePreset.animationSpeed}
              scale={activePreset.avatarScale}
              compact={activePreset.id === 'mobile'}
            />

            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-center">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Caption Output
              </p>
              <p className={`text-slate-900 mt-0.5 ${textSizeClass}`}>
                Platform number four.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
