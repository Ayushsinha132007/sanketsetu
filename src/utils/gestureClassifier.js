/**
 * Rule-based MediaPipe Hands Landmark Classifier
 *
 * Uses 21 3D hand landmarks from MediaPipe Hands to classify 4 predefined
 * demonstration gestures:
 *   1. Hello      -> Open Palm (all 4 fingers + thumb extended)
 *   2. Yes        -> Thumbs Up (thumb extended upward, 4 fingers curled)
 *   3. No         -> Two Fingers (index & middle extended, ring & pinky curled)
 *   4. Thank You  -> Index Point / Single Finger Up (index extended, middle/ring/pinky curled)
 *
 * Returns null if landmarks do not match any supported gesture.
 */

export const SUPPORTED_GESTURES = [
  {
    word: 'Hello',
    cue: 'Open Palm (all 5 fingers spread)',
  },
  {
    word: 'Yes',
    cue: 'Thumbs Up (thumb up, fingers curled)',
  },
  {
    word: 'No',
    cue: 'Two Fingers Up (index & middle extended)',
  },
  {
    word: 'Thank You',
    cue: 'Index Finger Up (only index extended)',
  },
];

function distance2D(a, b) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function classifyHandLandmarks(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return null;
  }

  const wrist = landmarks[0];
  const thumbCmc = landmarks[1];
  const thumbMcp = landmarks[2];
  const thumbIp = landmarks[3];
  const thumbTip = landmarks[4];

  const indexMcp = landmarks[5];
  const indexPip = landmarks[6];
  const indexTip = landmarks[8];

  const middleMcp = landmarks[9];
  const middlePip = landmarks[10];
  const middleTip = landmarks[12];

  const ringMcp = landmarks[13];
  const ringPip = landmarks[14];
  const ringTip = landmarks[16];

  const pinkyMcp = landmarks[17];
  const pinkyPip = landmarks[18];
  const pinkyTip = landmarks[20];

  // Finger extension check (tip higher than PIP in image coordinates, and further from wrist)
  const indexExtended =
    indexTip.y < indexPip.y && distance2D(indexTip, wrist) > distance2D(indexPip, wrist);
  const middleExtended =
    middleTip.y < middlePip.y && distance2D(middleTip, wrist) > distance2D(middlePip, wrist);
  const ringExtended =
    ringTip.y < ringPip.y && distance2D(ringTip, wrist) > distance2D(ringPip, wrist);
  const pinkyExtended =
    pinkyTip.y < pinkyPip.y && distance2D(pinkyTip, wrist) > distance2D(pinkyPip, wrist);

  const indexCurled = indexTip.y > indexPip.y || distance2D(indexTip, wrist) < distance2D(indexMcp, wrist) * 1.15;
  const middleCurled = middleTip.y > middlePip.y || distance2D(middleTip, wrist) < distance2D(middleMcp, wrist) * 1.15;
  const ringCurled = ringTip.y > ringPip.y || distance2D(ringTip, wrist) < distance2D(ringMcp, wrist) * 1.15;
  const pinkyCurled = pinkyTip.y > pinkyPip.y || distance2D(pinkyTip, wrist) < distance2D(pinkyMcp, wrist) * 1.15;

  // Thumb checks
  const palmWidth = distance2D(indexMcp, pinkyMcp) || 0.1;
  const thumbSpread = distance2D(thumbTip, indexMcp) / palmWidth;
  const thumbUp =
    thumbTip.y < thumbIp.y &&
    thumbIp.y < thumbMcp.y &&
    thumbTip.y < indexMcp.y - 0.04 &&
    distance2D(thumbTip, thumbCmc) > palmWidth * 0.7;

  // 1. Hello: Open Palm (4 fingers extended + thumb spread)
  if (indexExtended && middleExtended && ringExtended && pinkyExtended && thumbSpread > 0.55) {
    return {
      word: 'Hello',
      confidence: Math.min(0.96, 0.8 + Math.min(0.16, (thumbSpread - 0.55) * 0.25)),
    };
  }

  // 2. Yes: Thumbs Up (thumb up, 4 fingers curled)
  if (thumbUp && indexCurled && middleCurled && ringCurled && pinkyCurled) {
    return {
      word: 'Yes',
      confidence: 0.91,
    };
  }

  // 3. No: Two Fingers (index & middle extended, ring & pinky curled)
  if (indexExtended && middleExtended && ringCurled && pinkyCurled) {
    return {
      word: 'No',
      confidence: 0.89,
    };
  }

  // 4. Thank You: Index Finger Up (index extended, middle/ring/pinky curled)
  if (indexExtended && middleCurled && ringCurled && pinkyCurled && !thumbUp) {
    return {
      word: 'Thank You',
      confidence: 0.87,
    };
  }

  return null;
}

export const HAND_CONNECTIONS = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17],
];
