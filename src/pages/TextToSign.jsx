import React, { useState, useEffect, useRef } from 'react';
import {
  Mic,
  MicOff,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  AlertTriangle,
  Gauge,
  Languages,
  CheckCircle2,
} from 'lucide-react';
import { DEMO_SENTENCES, lookupSentence } from '../data/islVocabulary';
import SigningAvatar from '../components/SigningAvatar';
import { useApp } from '../context/AppContext';

const SPEED_OPTIONS = [0.5, 0.75, 1, 1.25, 1.5];

export default function TextToSign() {
  const { addHistoryItem, adaptiveSettings } = useApp();

  const [language, setLanguage] = useState('en');
  const [inputText, setInputText] = useState('Where is the railway station?');
  const [inputSource, setInputSource] = useState('text'); // 'text' | 'speech'
  const [result, setResult] = useState(() => lookupSentence('Where is the railway station?', 'en'));

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [speed, setSpeed] = useState(adaptiveSettings.animationSpeed || 1);

  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState('');
  const recognitionRef = useRef(null);

  // Sync default speed if adaptive display changes
  useEffect(() => {
    setSpeed(adaptiveSettings.animationSpeed || 1);
  }, [adaptiveSettings.animationSpeed]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying || !result?.found || !result.tokens?.length) return;

    const intervalMs = Math.round(1800 / speed);
    const timer = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev + 1 >= result.tokens.length) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [isPlaying, result, speed]);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore
        }
      }
    };
  }, []);

  const handleTranslate = (overrideText = null, source = inputSource) => {
    const textToTranslate = overrideText !== null ? overrideText : inputText;
    const lookup = lookupSentence(textToTranslate, language);
    setResult(lookup);
    setCurrentIndex(0);

    if (lookup.found) {
      setIsPlaying(true);
      addHistoryItem({
        input: textToTranslate.trim(),
        direction: source === 'speech' ? 'Speech → ISL' : 'Text → ISL',
        output: lookup.tokens.map((t) => t.gloss).join(' → '),
        status: 'Translated (Predefined Demo)',
      });
    } else {
      setIsPlaying(false);
    }
  };

  const handleSelectExample = (sentenceObj) => {
    const chosenText = language === 'hi' ? sentenceObj.hindi : sentenceObj.english;
    setInputText(chosenText);
    setInputSource('text');
    setSpeechError('');
    handleTranslate(chosenText, 'text');
  };

  const handleToggleSpeech = () => {
    setSpeechError('');
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setSpeechError(
        'Web Speech API is not supported in this browser. Please try Chrome or Edge, or type an example sentence below.'
      );
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        setInputText(transcript);
        setInputSource('speech');
        handleTranslate(transcript, 'speech');
      }
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setSpeechError('Microphone permission denied. Please allow microphone access in your browser.');
      } else if (event.error === 'no-speech') {
        setSpeechError('No speech was detected. Please try speaking clearly into your microphone.');
      } else {
        setSpeechError(`Speech recognition error: ${event.error}`);
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleRestart = () => {
    if (!result?.found) return;
    setCurrentIndex(0);
    setIsPlaying(true);
  };

  const activeToken = result?.found ? result.tokens[currentIndex] : null;

  return (
    <div className="space-y-6">
      {/* Module Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Text / Speech to Indian Sign Language
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Enter or speak a supported English or Hindi sentence to view its predefined ISL sign
              sequence and animated avatar demonstration.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200 self-start">
            Predefined Demo Vocabulary (10 Sentences)
          </span>
        </div>

        {/* Instructions */}
        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 text-xs text-slate-600">
          <strong>How to use:</strong> 1) Choose English or Hindi · 2) Type a sentence, click a
          sample pill, or use the Microphone button · 3) Click <strong>Translate</strong> and
          control avatar playback speed.
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Input & Vocabulary */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            {/* Language Toggle */}
            <div className="flex items-center justify-between gap-3">
              <label className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                <Languages className="w-4 h-4 text-blue-600" />
                Input Language
              </label>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    language === 'en'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('hi')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    language === 'hi'
                      ? 'bg-white text-blue-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  हिन्दी (Hindi)
                </button>
              </div>
            </div>

            {/* Large Textarea */}
            <div>
              <textarea
                rows={3}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  setInputSource('text');
                }}
                placeholder={
                  language === 'hi'
                    ? 'यहाँ हिन्दी वाक्य लिखें (उदा. नमस्ते, ट्रेन आ रही है।)...'
                    : 'Type an English sentence (e.g., Where is the railway station?)...'
                }
                className="w-full rounded-xl border border-slate-300 px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500 transition"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => handleTranslate(null, 'text')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold hover:opacity-95 transition shadow-sm"
              >
                <Sparkles className="w-4 h-4" />
                Translate to ISL
              </button>

              <button
                type="button"
                onClick={handleToggleSpeech}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                  isListening
                    ? 'bg-red-50 text-red-700 border-red-300 animate-pulse'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                }`}
              >
                {isListening ? (
                  <>
                    <MicOff className="w-4 h-4" /> Stop Listening
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4 text-blue-600" /> Speak ({language === 'hi' ? 'Hindi' : 'English'})
                  </>
                )}
              </button>
            </div>

            {speechError && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-800 flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                <span>{speechError}</span>
              </div>
            )}
          </div>

          {/* Supported Demo Vocabulary Pills */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">
                Supported Demo Sentences ({language === 'hi' ? 'Hindi' : 'English'})
              </h3>
              <span className="text-[11px] text-slate-400">Click any phrase to test</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEMO_SENTENCES.map((item) => {
                const label = language === 'hi' ? item.hindi : item.english;
                const isSelected =
                  result?.found && result.sentence?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectExample(item)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                      isSelected
                        ? 'bg-blue-50 text-blue-700 border-blue-300'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Avatar & Sign Sequence Output */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4">
          {result?.found ? (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Matched Predefined ISL Sequence
                  </span>
                  <span className="text-xs text-slate-500">
                    Sign {currentIndex + 1} of {result.tokens.length}
                  </span>
                </div>

                {/* Sign Sequence Chips */}
                <div className="flex flex-wrap items-center gap-2">
                  {result.tokens.map((token, idx) => {
                    const isActive = idx === currentIndex;
                    return (
                      <button
                        key={`${token.gloss}-${idx}`}
                        type="button"
                        onClick={() => {
                          setCurrentIndex(idx);
                          setIsPlaying(false);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-transparent shadow-sm'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {idx + 1}. {token.gloss}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Avatar */}
              <SigningAvatar
                activeToken={activeToken}
                isPlaying={isPlaying}
                speed={speed}
                scale={adaptiveSettings.avatarScale}
              />

              {/* Playback Controls */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" /> Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" /> Play
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Restart
                  </button>
                </div>

                {/* Speed Controls */}
                <div className="flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-slate-400 mr-1" />
                  {SPEED_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSpeed(opt)}
                      className={`px-2 py-1 rounded-lg text-xs font-semibold transition ${
                        speed === opt
                          ? 'bg-blue-100 text-blue-700'
                          : 'text-slate-500 hover:bg-slate-100'
                      }`}
                    >
                      {opt}x
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-10 px-4 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div className="max-w-md space-y-1.5">
                <h3 className="text-base font-semibold text-slate-900">
                  {result?.reason === 'empty'
                    ? 'Please enter a sentence to translate'
                    : 'Sentence Not in Demo Vocabulary'}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">
                  This academic prototype currently supports a limited predefined vocabulary of 10
                  common English and Hindi sentences. We do not fabricate ISL translations for
                  unsupported phrases. Please select one of the supported sample phrases on the
                  left.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
