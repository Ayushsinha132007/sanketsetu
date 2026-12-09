import React, { useEffect, useRef, useState } from 'react';
import * as mpHands from '@mediapipe/hands';
import {
  Camera,
  CameraOff,
  Plus,
  Trash2,
  RotateCcw,
  Volume2,
  Hand,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  classifyHandLandmarks,
  HAND_CONNECTIONS,
  SUPPORTED_GESTURES,
} from '../utils/gestureClassifier';
import { useApp } from '../context/AppContext';

export default function SignToText() {
  const { addHistoryItem } = useApp();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const handsRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [handDetected, setHandDetected] = useState(false);
  const [detectedResult, setDetectedResult] = useState(null); // { word, confidence } | null
  const [sentenceWords, setSentenceWords] = useState([]);
  const [ttsStatus, setTtsStatus] = useState('');

  const drawLandmarksOnCanvas = (landmarksList) => {
    const canvas = canvasRef.current;
    const video = videoRef.current;
    if (!canvas || !video) return;

    const ctx = canvas.getContext('2d');
    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;
    if (canvas.width !== width) canvas.width = width;
    if (canvas.height !== height) canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    if (!landmarksList || landmarksList.length === 0) return;

    for (const landmarks of landmarksList) {
      // Draw connections
      ctx.strokeStyle = '#60a5fa';
      ctx.lineWidth = 3;
      for (const [startIdx, endIdx] of HAND_CONNECTIONS) {
        const start = landmarks[startIdx];
        const end = landmarks[endIdx];
        ctx.beginPath();
        ctx.moveTo(start.x * width, start.y * height);
        ctx.lineTo(end.x * width, end.y * height);
        ctx.stroke();
      }

      // Draw keypoints
      for (let i = 0; i < landmarks.length; i++) {
        const pt = landmarks[i];
        ctx.beginPath();
        ctx.arc(pt.x * width, pt.y * height, i === 0 ? 6 : 4, 0, Math.PI * 2);
        ctx.fillStyle = i % 4 === 0 && i !== 0 ? '#a855f7' : '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#1d4ed8';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }
  };

  const stopCamera = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (handsRef.current) {
      try {
        handsRef.current.close();
      } catch {
        // Ignore
      }
      handsRef.current = null;
    }
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      ctx?.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }
    setCameraActive(false);
    setHandDetected(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    setCameraError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Webcam access (getUserMedia) is not supported in this browser.');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: 640, height: 480, facingMode: 'user' },
        audio: false,
      });

      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }

      const HandsCtor = mpHands.Hands || window.Hands;
      if (!HandsCtor) {
        setCameraError('MediaPipe Hands failed to load.');
        stopCamera();
        return;
      }

      const hands = new HandsCtor({
        locateFile: (file) => `/mediapipe/hands/${file}`,
      });

      hands.setOptions({
        maxNumHands: 1,
        modelComplexity: 1,
        minDetectionConfidence: 0.65,
        minTrackingConfidence: 0.6,
      });

      hands.onResults((results) => {
        const list = results.multiHandLandmarks || [];
        drawLandmarksOnCanvas(list);

        if (list.length > 0) {
          setHandDetected(true);
          const classified = classifyHandLandmarks(list[0]);
          setDetectedResult(classified);
        } else {
          setHandDetected(false);
          setDetectedResult(null);
        }
      });

      handsRef.current = hands;
      setCameraActive(true);

      const processFrame = async () => {
        if (!streamRef.current || !videoRef.current || !handsRef.current) return;
        if (videoRef.current.readyState >= 2) {
          try {
            await handsRef.current.send({ image: videoRef.current });
          } catch {
            // Ignore transient frame errors
          }
        }
        rafRef.current = requestAnimationFrame(processFrame);
      };

      rafRef.current = requestAnimationFrame(processFrame);
    } catch (err) {
      stopCamera();
      if (err?.name === 'NotAllowedError') {
        setCameraError('Camera permission was denied. Please allow webcam access and try again.');
      } else {
        setCameraError(`Unable to start camera: ${err?.message || 'Unknown error'}`);
      }
    }
  };

  const handleAddWord = () => {
    if (!detectedResult?.word) return;
    const nextWords = [...sentenceWords, detectedResult.word];
    setSentenceWords(nextWords);
    addHistoryItem({
      input: `Webcam Gesture (${detectedResult.word})`,
      direction: 'ISL → Text',
      output: nextWords.join(' '),
      status: `Recognised (${Math.round(detectedResult.confidence * 100)}%)`,
    });
  };

  const handleSpeakSentence = () => {
    setTtsStatus('');
    if (!sentenceWords.length) return;
    if (!('speechSynthesis' in window)) {
      setTtsStatus('Text-to-Speech is not supported in this browser.');
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(sentenceWords.join(' '));
    utterance.lang = 'en-IN';
    window.speechSynthesis.speak(utterance);
  };

  const handleClearSentence = () => {
    setSentenceWords([]);
    setTtsStatus('');
  };

  const handleResetAll = () => {
    setSentenceWords([]);
    setDetectedResult(null);
    setTtsStatus('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Sign Language to Text (Webcam + MediaPipe Hands)
            </h2>
            <p className="text-sm text-slate-500 mt-0.5">
              Detect live 21-point hand landmarks via your webcam and recognise predefined demo
              gestures into English text.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200 self-start">
            4 Predefined Gestures
          </span>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-2.5 text-xs text-slate-600">
          <strong>How to use:</strong> 1) Click <strong>Start Camera</strong> · 2) Show one of the
          4 supported gestures clearly in front of the webcam · 3) Click{' '}
          <strong>Add Word to Sentence</strong> to build a sentence and optionally play it aloud.
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Webcam Preview */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
              <Hand className="w-4 h-4 text-purple-600" />
              Live Webcam & Landmark Overlay
            </h3>

            {!cameraActive ? (
              <button
                type="button"
                onClick={startCamera}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-semibold hover:opacity-95 transition shadow-sm"
              >
                <Camera className="w-4 h-4" />
                Start Camera
              </button>
            ) : (
              <button
                type="button"
                onClick={stopCamera}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-red-50 text-red-700 border border-red-200 text-xs font-semibold hover:bg-red-100 transition"
              >
                <CameraOff className="w-4 h-4" />
                Stop Camera
              </button>
            )}
          </div>

          {cameraError && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs text-red-700 flex items-start gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{cameraError}</span>
            </div>
          )}

          {/* Video + Canvas Container */}
          <div className="relative rounded-2xl bg-slate-900 overflow-hidden aspect-video flex items-center justify-center border border-slate-800">
            <video
              ref={videoRef}
              playsInline
              muted
              className={`w-full h-full object-cover -scale-x-100 ${
                cameraActive ? 'block' : 'hidden'
              }`}
            />
            <canvas
              ref={canvasRef}
              className={`absolute inset-0 w-full h-full object-cover -scale-x-100 pointer-events-none ${
                cameraActive ? 'block' : 'hidden'
              }`}
            />

            {!cameraActive && (
              <div className="text-center p-6 space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                  <Camera className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-slate-200">Camera is currently off</p>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Click &ldquo;Start Camera&rdquo; above to enable MediaPipe Hands 21-landmark
                  tracking.
                </p>
              </div>
            )}

            {cameraActive && (
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold backdrop-blur-md ${
                    handDetected
                      ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
                      : 'bg-slate-800/75 text-slate-300 border border-slate-700'
                  }`}
                >
                  {handDetected ? 'Hand Landmarks Detected' : 'Waiting for hand...'}
                </span>
              </div>
            )}
          </div>

          {/* Supported Gestures Reference */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
            {SUPPORTED_GESTURES.map((g) => (
              <div
                key={g.word}
                className="rounded-xl bg-slate-50 border border-slate-200 p-2.5 text-center"
              >
                <p className="text-xs font-bold text-slate-900">{g.word}</p>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-tight">{g.cue}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Detection Output & Sentence Builder */}
        <div className="lg:col-span-5 space-y-5">
          {/* Detected Word Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">Detected Gesture Output</h3>

            {!cameraActive ? (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-500">
                Start the camera to begin real-time gesture detection.
              </div>
            ) : !handDetected ? (
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-xs text-slate-500">
                No hand visible in frame. Hold your hand steady inside the camera view.
              </div>
            ) : detectedResult ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" /> Gesture Recognised
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-white px-2 py-0.5 rounded-md border border-emerald-200">
                    {Math.round(detectedResult.confidence * 100)}% match
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900">{detectedResult.word}</p>
                <button
                  type="button"
                  onClick={handleAddWord}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition"
                >
                  <Plus className="w-4 h-4" />
                  Add &ldquo;{detectedResult.word}&rdquo; to Sentence
                </button>
              </div>
            ) : (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-amber-900">
                    Gesture not recognised. Please try again.
                  </p>
                  <p className="text-[11px] text-amber-700 mt-1">
                    Only Hello, Yes, No, and Thank You are supported in this prototype.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Sentence Builder */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Sentence Builder</h3>
              <span className="text-xs text-slate-400">{sentenceWords.length} words</span>
            </div>

            <div className="min-h-[88px] rounded-xl bg-slate-50 border border-slate-200 p-3.5 flex flex-wrap gap-2 items-start content-start">
              {sentenceWords.length === 0 ? (
                <p className="text-xs text-slate-400">
                  Recognised words added from the detector will appear here...
                </p>
              ) : (
                sentenceWords.map((word, idx) => (
                  <span
                    key={`${word}-${idx}`}
                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-800 shadow-2xs"
                  >
                    {word}
                  </span>
                ))
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleSpeakSentence}
                disabled={sentenceWords.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 disabled:opacity-40 transition"
              >
                <Volume2 className="w-3.5 h-3.5" /> Speak Sentence
              </button>
              <button
                type="button"
                onClick={handleClearSentence}
                disabled={sentenceWords.length === 0}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 disabled:opacity-40 transition"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
              <button
                type="button"
                onClick={handleResetAll}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            {ttsStatus && <p className="text-xs text-amber-700">{ttsStatus}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
