import React, { useState, useMemo } from 'react';
import { GitCompareArrows, ArrowRight, CheckCircle2, Sparkles, RefreshCw } from 'lucide-react';

const PRESET_ANNOUNCEMENTS = [
  {
    label: 'Platform Change',
    prev: 'Train to Delhi departs from Platform 2.',
    next: 'Train to Delhi departs from Platform 4.',
  },
  {
    label: 'Delay Update',
    prev: 'The Shatabdi Express is arriving on time.',
    next: 'The Shatabdi Express is delayed by 20 minutes.',
  },
  {
    label: 'Boarding Gate',
    prev: 'Flight AI-402 boarding at Gate 5.',
    next: 'Flight AI-402 boarding at Gate 9.',
  },
];

function computeAnnouncementDiff(prevText, nextText) {
  const prevWords = prevText.trim().split(/\s+/).filter(Boolean);
  const nextWords = nextText.trim().split(/\s+/).filter(Boolean);

  let prefixLen = 0;
  while (
    prefixLen < prevWords.length &&
    prefixLen < nextWords.length &&
    prevWords[prefixLen] === nextWords[prefixLen]
  ) {
    prefixLen++;
  }

  let suffixLen = 0;
  while (
    suffixLen < prevWords.length - prefixLen &&
    suffixLen < nextWords.length - prefixLen &&
    prevWords[prevWords.length - 1 - suffixLen] === nextWords[nextWords.length - 1 - suffixLen]
  ) {
    suffixLen++;
  }

  // Expand 1 word backward if a label like "Platform" precedes a changed number ("2." -> "4.")
  let adjustedPrefix = prefixLen;
  if (
    adjustedPrefix > 0 &&
    /^\d+[.,]?$/.test(prevWords[adjustedPrefix] || '') &&
    /^\d+[.,]?$/.test(nextWords[adjustedPrefix] || '')
  ) {
    adjustedPrefix -= 1;
  }

  const unchangedPrefix = prevWords.slice(0, adjustedPrefix).join(' ');
  const unchangedSuffix =
    suffixLen > 0 ? prevWords.slice(prevWords.length - suffixLen).join(' ') : '';

  const removedSegment = prevWords
    .slice(adjustedPrefix, prevWords.length - suffixLen)
    .join(' ')
    .replace(/[.,]+$/, '');
  const addedSegment = nextWords
    .slice(adjustedPrefix, nextWords.length - suffixLen)
    .join(' ')
    .replace(/[.,]+$/, '');

  const hasChanges = removedSegment !== addedSegment;

  return {
    unchangedPrefix,
    unchangedSuffix,
    removedSegment,
    addedSegment,
    hasChanges,
    totalWords: nextWords.length,
    changedWordCount: nextWords.length - adjustedPrefix - suffixLen,
  };
}

export default function AnnouncementDiff() {
  const [prevText, setPrevText] = useState(PRESET_ANNOUNCEMENTS[0].prev);
  const [nextText, setNextText] = useState(PRESET_ANNOUNCEMENTS[0].next);

  const diff = useMemo(() => computeAnnouncementDiff(prevText, nextText), [prevText, nextText]);

  const applyPreset = (preset) => {
    setPrevText(preset.prev);
    setNextText(preset.next);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Announcement Change Detection
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Compare consecutive public announcements to isolate changed information so only the
              updated sign segment needs to be re-animated.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 self-start">
            Incremental Sign Update Demo
          </span>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 text-xs text-slate-600">
          <strong>How to use:</strong> Edit the Previous and New announcements below, or select a
          preset scenario to see how SanketSetu AI highlights only the modified sign segment.
        </div>
      </div>

      {/* Presets */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-500 mr-1">Sample Scenarios:</span>
        {PRESET_ANNOUNCEMENTS.map((preset) => (
          <button
            key={preset.label}
            type="button"
            onClick={() => applyPreset(preset)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-blue-300 transition shadow-2xs"
          >
            {preset.label}
          </button>
        ))}
      </div>

      {/* Input Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Previous Announcement
          </label>
          <textarea
            rows={3}
            value={prevText}
            onChange={(e) => setPrevText(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
          />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-2.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            New Announcement
          </label>
          <textarea
            rows={3}
            value={nextText}
            onChange={(e) => setNextText(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500/30 focus:border-purple-500"
          />
        </div>
      </div>

      {/* Diff Output */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-base font-semibold text-slate-900 flex items-center gap-2">
            <GitCompareArrows className="w-4 h-4 text-blue-600" />
            Detected Announcement Diff
          </h3>
          {diff.hasChanges ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
              <RefreshCw className="w-3.5 h-3.5" /> Partial Update Required
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <CheckCircle2 className="w-3.5 h-3.5" /> No Changes Detected
            </span>
          )}
        </div>

        {diff.hasChanges ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Changed Segment Highlight */}
            <div className="rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                Changed Information (Sign Segment to Update)
              </p>
              <div className="flex flex-wrap items-center gap-2.5 text-base font-bold text-slate-900 pt-1">
                <span className="px-3 py-1 rounded-lg bg-red-100 text-red-800 line-through decoration-red-500">
                  {diff.removedSegment || '(none)'}
                </span>
                <ArrowRight className="w-4 h-4 text-slate-500" />
                <span className="px-3 py-1 rounded-lg bg-emerald-100 text-emerald-800 border border-emerald-300">
                  {diff.addedSegment || '(removed)'}
                </span>
              </div>
            </div>

            {/* Unchanged Portions */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Unchanged Portions (Cached / Reused)
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-700 pt-1">
                {diff.unchangedPrefix && (
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                    &ldquo;{diff.unchangedPrefix}&rdquo;
                  </span>
                )}
                {diff.unchangedSuffix && (
                  <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">
                    &ldquo;{diff.unchangedSuffix}&rdquo;
                  </span>
                )}
                {!diff.unchangedPrefix && !diff.unchangedSuffix && (
                  <span className="text-xs text-slate-400">Entire sentence changed.</span>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-sm text-slate-600">
            Both announcements are identical. No avatar re-signing is needed.
          </div>
        )}

        {/* Explanation Banner */}
        <div className="rounded-xl bg-indigo-50/70 border border-indigo-200/80 px-4 py-3 flex items-start gap-2.5 text-xs text-indigo-900">
          <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Context-Aware Optimization:</strong> Instead of regenerating and replaying the
            entire ISL sequence, only the changed sign segment (
            <strong>
              {diff.removedSegment || 'previous'} → {diff.addedSegment || 'new'}
            </strong>
            ) needs to be updated and highlighted for commuters.
          </p>
        </div>
      </div>
    </div>
  );
}
