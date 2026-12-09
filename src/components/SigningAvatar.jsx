import React, { useEffect, useState } from 'react';

const DEFAULT_POSE = {
  rightArm: { shoulderX: 20, shoulderY: 35, elbowAngle: -15, wristRot: 0 },
  leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
  head: { tilt: 0, nod: false },
  expression: 'neutral',
  handPose: 'open',
};

function renderHand(cx, cy, handPose = 'open', isRight = true) {
  const dir = isRight ? 1 : -1;
  switch (handPose) {
    case 'point':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <ellipse cx="0" cy="4" rx="7" ry="8" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.5" />
          <rect x="-2" y="-14" width="4" height="16" rx="2" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.3" />
        </g>
      );
    case 'two_finger':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <ellipse cx="0" cy="4" rx="7" ry="8" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.5" />
          <rect x="-4" y="-13" width="3.5" height="15" rx="1.7" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.2" />
          <rect x="0.5" y="-13" width="3.5" height="15" rx="1.7" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.2" />
        </g>
      );
    case 'four':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <ellipse cx="0" cy="5" rx="8" ry="8" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.5" />
          {[-5.5, -2, 1.5, 5].map((x, idx) => (
            <rect
              key={idx}
              x={x - 1.4}
              y="-14"
              width="2.8"
              height="16"
              rx="1.4"
              fill="#fbd3b6"
              stroke="#d99b72"
              strokeWidth="1.1"
            />
          ))}
        </g>
      );
    case 'fist':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect x="-8" y="-6" width="16" height="15" rx="6" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.5" />
          <line x1="-5" y1="0" x2="5" y2="0" stroke="#d99b72" strokeWidth="1.2" />
        </g>
      );
    case 'flat':
    case 'curved':
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <rect x="-8" y="-10" width="16" height="18" rx="6" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.5" />
          <line x1="-3" y1="-10" x2="-3" y2="-2" stroke="#d99b72" strokeWidth="1" />
          <line x1="1" y1="-10" x2="1" y2="-2" stroke="#d99b72" strokeWidth="1" />
          <line x1="5" y1="-10" x2="5" y2="-2" stroke="#d99b72" strokeWidth="1" />
        </g>
      );
    case 'open':
    default:
      return (
        <g transform={`translate(${cx}, ${cy})`}>
          <ellipse cx="0" cy="4" rx="8" ry="8" fill="#fbd3b6" stroke="#d99b72" strokeWidth="1.5" />
          {[-5.5, -2, 1.5, 5].map((x, idx) => (
            <rect
              key={idx}
              x={x - 1.3}
              y="-12"
              width="2.6"
              height="14"
              rx="1.3"
              fill="#fbd3b6"
              stroke="#d99b72"
              strokeWidth="1"
            />
          ))}
          <rect
            x={dir * 7 - 1.5}
            y="-1"
            width="3"
            height="9"
            rx="1.5"
            transform={`rotate(${dir * 35} ${dir * 7} 3)`}
            fill="#fbd3b6"
            stroke="#d99b72"
            strokeWidth="1"
          />
        </g>
      );
  }
}

export default function SigningAvatar({
  activeToken = null,
  isPlaying = false,
  speed = 1,
  scale = 1,
  compact = false,
}) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (!isPlaying || !activeToken) {
      setPhase(0);
      return;
    }

    let frameId;
    const start = performance.now();

    const tick = (now) => {
      const elapsed = ((now - start) / 1000) * speed;
      setPhase(elapsed * Math.PI * 2);
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, activeToken, speed]);

  const pose = activeToken?.pose || DEFAULT_POSE;
  const waveOffset = isPlaying && pose.rightArm?.wave ? Math.sin(phase * 1.4) * 10 : 0;
  const forwardPulse = isPlaying && pose.rightArm?.forward ? Math.sin(phase) * 6 : 0;
  const rotatePulse = isPlaying && pose.rightArm?.rotate ? Math.cos(phase * 1.2) * 8 : 0;
  const liftOffset = isPlaying && pose.rightArm?.lift ? Math.sin(phase) * -8 : 0;
  const tapOffset = isPlaying && pose.rightArm?.tap ? Math.abs(Math.sin(phase * 1.5)) * 7 : 0;
  const nodOffset = isPlaying && pose.head?.nod ? Math.sin(phase) * 3 : 0;

  // Base torso coordinates (center at 140, 145)
  const rShoulder = { x: 174, y: 122 };
  const lShoulder = { x: 106, y: 122 };

  const rElbow = {
    x: rShoulder.x + (pose.rightArm?.shoulderX ?? 20) + forwardPulse * 0.5,
    y: rShoulder.y + 38 + (pose.rightArm?.shoulderY ?? 20) * 0.4 + liftOffset * 0.5,
  };
  const rWrist = {
    x:
      rElbow.x +
      Math.sin(((pose.rightArm?.elbowAngle ?? -20) * Math.PI) / 180) * 42 +
      waveOffset +
      rotatePulse,
    y:
      rElbow.y +
      Math.cos(((pose.rightArm?.elbowAngle ?? -20) * Math.PI) / 180) * 42 +
      tapOffset +
      liftOffset,
  };

  const lElbow = {
    x: lShoulder.x + (pose.leftArm?.shoulderX ?? -20),
    y: lShoulder.y + 38 + (pose.leftArm?.shoulderY ?? 20) * 0.4 + liftOffset * 0.5,
  };
  const lWrist = {
    x:
      lElbow.x +
      Math.sin(((pose.leftArm?.elbowAngle ?? 20) * Math.PI) / 180) * 42 -
      (pose.leftArm?.wave ? waveOffset * 0.7 : 0),
    y:
      lElbow.y +
      Math.cos(((pose.leftArm?.elbowAngle ?? 20) * Math.PI) / 180) * 42 +
      (pose.leftArm?.tap ? tapOffset : 0) +
      liftOffset,
  };

  const expression = pose.expression || 'neutral';
  const headTilt = pose.head?.tilt || 0;

  return (
    <div className="flex flex-col items-center justify-center w-full">
      <div
        className="relative flex items-center justify-center rounded-2xl bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 border border-slate-800 shadow-inner overflow-hidden w-full"
        style={{
          minHeight: compact ? '210px' : '290px',
        }}
      >
        {/* Subtle 3D stage grid */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 35%, rgba(99, 102, 241, 0.45), transparent 65%)',
          }}
        />
        <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-blue-950/60 to-transparent" />

        {/* Status Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-2 z-10">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium backdrop-blur-md ${
              activeToken
                ? 'bg-blue-500/20 text-blue-200 border border-blue-400/30'
                : 'bg-slate-800/70 text-slate-300 border border-slate-700'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-slate-400'
              }`}
            />
            {activeToken ? `Signing: ${activeToken.gloss}` : '3D Avatar Ready'}
          </span>
        </div>

        {/* 3D-styled SVG Avatar */}
        <svg
          viewBox="0 0 280 260"
          className="transition-transform duration-300 ease-out select-none"
          style={{
            width: `${Math.round((compact ? 190 : 250) * scale)}px`,
            height: `${Math.round((compact ? 175 : 230) * scale)}px`,
          }}
          role="img"
          aria-label={activeToken ? `Avatar signing ${activeToken.label}` : '3D ISL Signing Avatar'}
        >
          <defs>
            <linearGradient id="torsoGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
            <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde0c8" />
              <stop offset="100%" stopColor="#f3be96" />
            </linearGradient>
            <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0f172a" floodOpacity="0.45" />
            </filter>
          </defs>

          {/* Torso */}
          <g filter="url(#softShadow)">
            <path
              d="M 96 120 Q 140 108 184 120 L 194 238 Q 140 246 86 238 Z"
              fill="url(#torsoGrad)"
            />
            {/* Collar */}
            <path
              d="M 122 115 L 140 132 L 158 115"
              fill="none"
              stroke="#c7d2fe"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>

          {/* Neck */}
          <rect x="130" y="92" width="20" height="26" rx="8" fill="#f3be96" />

          {/* Head */}
          <g
            transform={`translate(140, 65) rotate(${headTilt}) translate(0, ${nodOffset})`}
            style={{ transition: 'transform 220ms ease-out' }}
          >
            {/* Hair */}
            <path
              d="M -29 -6 Q -30 -38 0 -38 Q 30 -38 29 -6 Q 22 -20 0 -20 Q -22 -20 -29 -6 Z"
              fill="#1e293b"
            />
            {/* Face */}
            <ellipse cx="0" cy="0" rx="26" ry="30" fill="url(#skinGrad)" filter="url(#softShadow)" />
            {/* Eyes */}
            <circle cx="-9" cy="-3" r="2.6" fill="#0f172a" />
            <circle cx="9" cy="-3" r="2.6" fill="#0f172a" />
            {/* Eyebrows */}
            <path
              d={
                expression === 'question'
                  ? 'M -14 -12 Q -9 -16 -4 -11'
                  : 'M -14 -10 Q -9 -12 -4 -10'
              }
              stroke="#334155"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            <path
              d={
                expression === 'question'
                  ? 'M 4 -11 Q 9 -16 14 -12'
                  : 'M 4 -10 Q 9 -12 14 -10'
              }
              stroke="#334155"
              strokeWidth="2"
              fill="none"
              strokeLinecap="round"
            />
            {/* Mouth */}
            {expression === 'smile' && (
              <path
                d="M -8 12 Q 0 19 8 12"
                stroke="#9a3412"
                strokeWidth="2.2"
                fill="none"
                strokeLinecap="round"
              />
            )}
            {expression === 'question' && (
              <ellipse cx="0" cy="14" rx="4" ry="3.5" fill="#9a3412" opacity="0.85" />
            )}
            {expression === 'concerned' && (
              <path
                d="M -7 16 Q 0 12 7 16"
                stroke="#9a3412"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
            )}
            {expression === 'neutral' && (
              <line
                x1="-6"
                y1="14"
                x2="6"
                y2="14"
                stroke="#9a3412"
                strokeWidth="2"
                strokeLinecap="round"
              />
            )}
          </g>

          {/* Left Arm */}
          <g style={{ transition: 'all 220ms ease-out' }}>
            <line
              x1={lShoulder.x}
              y1={lShoulder.y}
              x2={lElbow.x}
              y2={lElbow.y}
              stroke="#4338ca"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <line
              x1={lElbow.x}
              y1={lElbow.y}
              x2={lWrist.x}
              y2={lWrist.y}
              stroke="#f3be96"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {renderHand(lWrist.x, lWrist.y, pose.handPose, false)}
          </g>

          {/* Right Arm */}
          <g style={{ transition: 'all 220ms ease-out' }}>
            <line
              x1={rShoulder.x}
              y1={rShoulder.y}
              x2={rElbow.x}
              y2={rElbow.y}
              stroke="#4338ca"
              strokeWidth="15"
              strokeLinecap="round"
            />
            <line
              x1={rElbow.x}
              y1={rElbow.y}
              x2={rWrist.x}
              y2={rWrist.y}
              stroke="#f3be96"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {renderHand(rWrist.x, rWrist.y, pose.handPose, true)}
          </g>
        </svg>
      </div>

      {/* Sign Details Caption */}
      {activeToken && !compact && (
        <div className="mt-3 w-full rounded-xl bg-slate-50 border border-slate-200 px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide">
              Active Sign: {activeToken.gloss}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">{activeToken.handshape}</p>
          </div>
          <span className="text-xs font-medium text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200 self-start sm:self-auto">
            {activeToken.location}
          </span>
        </div>
      )}
    </div>
  );
}
