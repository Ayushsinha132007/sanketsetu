/**
 * Predefined Indian Sign Language (ISL) Demo Vocabulary
 *
 * NOTE: This is an academic prototype vocabulary containing 10 curated
 * sentences (in English & Hindi) and their corresponding sign token sequences.
 * It is NOT a full NLP-to-ISL translation engine.
 */

export const SIGN_TOKENS = {
  HELLO: {
    gloss: 'HELLO',
    label: 'Hello',
    hindi: 'नमस्ते',
    handshape: 'Open palm near forehead, outward wave',
    location: 'Forehead / Upper right',
    pose: {
      rightArm: { shoulderX: 35, shoulderY: -45, elbowAngle: -70, wristRot: 15, wave: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0, wave: false },
      head: { tilt: 4, nod: true },
      expression: 'smile',
      handPose: 'open',
    },
  },
  THANK_YOU: {
    gloss: 'THANK YOU',
    label: 'Thank You',
    hindi: 'धन्यवाद',
    handshape: 'Flat hand from chin moving forward',
    location: 'Chin → Forward',
    pose: {
      rightArm: { shoulderX: 10, shoulderY: -25, elbowAngle: -85, wristRot: -10, forward: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 0, nod: true },
      expression: 'smile',
      handPose: 'flat',
    },
  },
  YOU: {
    gloss: 'YOU',
    label: 'You',
    hindi: 'आप',
    handshape: 'Index finger pointing forward',
    location: 'Chest level → Listener',
    pose: {
      rightArm: { shoulderX: 12, shoulderY: -10, elbowAngle: -45, wristRot: 0, forward: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'point',
    },
  },
  HOW: {
    gloss: 'HOW',
    label: 'How',
    hindi: 'कैसे',
    handshape: 'Curved palms rotating upward',
    location: 'Neutral space',
    pose: {
      rightArm: { shoulderX: 25, shoulderY: 5, elbowAngle: -65, wristRot: 35, rotate: true },
      leftArm: { shoulderX: -25, shoulderY: 5, elbowAngle: 65, wristRot: -35, rotate: true },
      head: { tilt: -6, nod: false },
      expression: 'question',
      handPose: 'curved',
    },
  },
  YOUR: {
    gloss: 'YOUR',
    label: 'Your',
    hindi: 'आपका',
    handshape: 'Open palm facing forward',
    location: 'Chest level',
    pose: {
      rightArm: { shoulderX: 15, shoulderY: -8, elbowAngle: -50, wristRot: 0, forward: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'open',
    },
  },
  NAME: {
    gloss: 'NAME',
    label: 'Name',
    hindi: 'नाम',
    handshape: 'Two-finger tap across opposite hand',
    location: 'Chest level',
    pose: {
      rightArm: { shoulderX: 10, shoulderY: 0, elbowAngle: -75, wristRot: -20, tap: true },
      leftArm: { shoulderX: -12, shoulderY: 8, elbowAngle: 75, wristRot: 20 },
      head: { tilt: 2, nod: false },
      expression: 'neutral',
      handPose: 'two_finger',
    },
  },
  WHAT: {
    gloss: 'WHAT',
    label: 'What',
    hindi: 'क्या',
    handshape: 'Open palms upturned with slight side shake',
    location: 'Neutral space',
    pose: {
      rightArm: { shoulderX: 32, shoulderY: 10, elbowAngle: -55, wristRot: 25, wave: true },
      leftArm: { shoulderX: -32, shoulderY: 10, elbowAngle: 55, wristRot: -25, wave: true },
      head: { tilt: -5, nod: false },
      expression: 'question',
      handPose: 'open',
    },
  },
  I: {
    gloss: 'I / ME',
    label: 'I',
    hindi: 'मैं / मुझे',
    handshape: 'Index finger pointing to chest',
    location: 'Center chest',
    pose: {
      rightArm: { shoulderX: 5, shoulderY: -5, elbowAngle: -95, wristRot: 10 },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'point',
    },
  },
  HELP: {
    gloss: 'HELP',
    label: 'Help',
    hindi: 'मदद',
    handshape: 'Fist resting on open palm, lifting upward',
    location: 'Chest level → Up',
    pose: {
      rightArm: { shoulderX: 8, shoulderY: -5, elbowAngle: -80, wristRot: 0, lift: true },
      leftArm: { shoulderX: -10, shoulderY: 5, elbowAngle: 80, wristRot: 0, lift: true },
      head: { tilt: 3, nod: true },
      expression: 'concerned',
      handPose: 'fist',
    },
  },
  NEED: {
    gloss: 'NEED',
    label: 'Need',
    hindi: 'चाहिए',
    handshape: 'Bent index finger nodding downward',
    location: 'Upper chest',
    pose: {
      rightArm: { shoulderX: 18, shoulderY: -12, elbowAngle: -70, wristRot: -15, tap: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 4, nod: true },
      expression: 'concerned',
      handPose: 'point',
    },
  },
  RAILWAY: {
    gloss: 'RAILWAY',
    label: 'Railway',
    hindi: 'रेलवे',
    handshape: 'Parallel fingers sliding forward like tracks',
    location: 'Neutral space',
    pose: {
      rightArm: { shoulderX: 16, shoulderY: 8, elbowAngle: -60, wristRot: 0, forward: true },
      leftArm: { shoulderX: -16, shoulderY: 8, elbowAngle: 60, wristRot: 0, forward: true },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'two_finger',
    },
  },
  STATION: {
    gloss: 'STATION',
    label: 'Station',
    hindi: 'स्टेशन',
    handshape: 'Flat hand circling above base hand',
    location: 'Chest level',
    pose: {
      rightArm: { shoulderX: 12, shoulderY: -5, elbowAngle: -75, wristRot: 15, rotate: true },
      leftArm: { shoulderX: -14, shoulderY: 10, elbowAngle: 75, wristRot: 0 },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'flat',
    },
  },
  WHERE: {
    gloss: 'WHERE',
    label: 'Where',
    hindi: 'कहाँ',
    handshape: 'Index finger held up, side-to-side motion',
    location: 'Shoulder height',
    pose: {
      rightArm: { shoulderX: 28, shoulderY: -25, elbowAngle: -70, wristRot: 0, wave: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: -6, nod: false },
      expression: 'question',
      handPose: 'point',
    },
  },
  TRAIN: {
    gloss: 'TRAIN',
    label: 'Train',
    hindi: 'ट्रेन',
    handshape: 'Two fingers gliding over opposite forearm',
    location: 'Chest level',
    pose: {
      rightArm: { shoulderX: 15, shoulderY: 2, elbowAngle: -75, wristRot: -10, forward: true },
      leftArm: { shoulderX: -15, shoulderY: 8, elbowAngle: 70, wristRot: 10 },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'two_finger',
    },
  },
  DELAYED: {
    gloss: 'DELAYED',
    label: 'Delayed',
    hindi: 'देरी',
    handshape: 'Flat hand sweeping backward past waist',
    location: 'Side / Waist → Back',
    pose: {
      rightArm: { shoulderX: 26, shoulderY: 12, elbowAngle: -45, wristRot: -25, wave: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 5, nod: false },
      expression: 'concerned',
      handPose: 'flat',
    },
  },
  ARRIVING: {
    gloss: 'ARRIVING',
    label: 'Arriving',
    hindi: 'आ रही है',
    handshape: 'Open hand moving toward chest / base palm',
    location: 'Outer → Center',
    pose: {
      rightArm: { shoulderX: 20, shoulderY: -5, elbowAngle: -65, wristRot: 10, forward: true },
      leftArm: { shoulderX: -15, shoulderY: 8, elbowAngle: 75, wristRot: 0 },
      head: { tilt: 0, nod: true },
      expression: 'smile',
      handPose: 'open',
    },
  },
  PLEASE: {
    gloss: 'PLEASE',
    label: 'Please',
    hindi: 'कृपया',
    handshape: 'Flat palm rubbing circularly on chest',
    location: 'Center chest',
    pose: {
      rightArm: { shoulderX: 6, shoulderY: -2, elbowAngle: -90, wristRot: 10, rotate: true },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 3, nod: true },
      expression: 'smile',
      handPose: 'flat',
    },
  },
  WAIT: {
    gloss: 'WAIT',
    label: 'Wait',
    hindi: 'प्रतीक्षा',
    handshape: 'Upward palms wiggling fingers gently',
    location: 'Chest level',
    pose: {
      rightArm: { shoulderX: 28, shoulderY: 5, elbowAngle: -65, wristRot: 20, wave: true },
      leftArm: { shoulderX: -28, shoulderY: 5, elbowAngle: 65, wristRot: -20, wave: true },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'open',
    },
  },
  PLATFORM: {
    gloss: 'PLATFORM',
    label: 'Platform',
    hindi: 'प्लेटफॉर्म',
    handshape: 'Flat horizontal palm sweeping flat surface',
    location: 'Chest level',
    pose: {
      rightArm: { shoulderX: 20, shoulderY: 8, elbowAngle: -65, wristRot: 0, forward: true },
      leftArm: { shoulderX: -20, shoulderY: 8, elbowAngle: 65, wristRot: 0 },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'flat',
    },
  },
  NUMBER: {
    gloss: 'NUMBER',
    label: 'Number',
    hindi: 'नंबर',
    handshape: 'Fingertips tapping together twice',
    location: 'Neutral space',
    pose: {
      rightArm: { shoulderX: 12, shoulderY: -5, elbowAngle: -75, wristRot: 15, tap: true },
      leftArm: { shoulderX: -12, shoulderY: -5, elbowAngle: 75, wristRot: -15, tap: true },
      head: { tilt: 0, nod: false },
      expression: 'neutral',
      handPose: 'curved',
    },
  },
  FOUR: {
    gloss: 'FOUR (4)',
    label: 'Four',
    hindi: 'चार (4)',
    handshape: 'Four extended fingers, thumb tucked',
    location: 'Upper right',
    pose: {
      rightArm: { shoulderX: 25, shoulderY: -22, elbowAngle: -75, wristRot: 0 },
      leftArm: { shoulderX: -20, shoulderY: 35, elbowAngle: 15, wristRot: 0 },
      head: { tilt: 0, nod: true },
      expression: 'neutral',
      handPose: 'four',
    },
  },
};

export const DEMO_SENTENCES = [
  {
    id: 'hello',
    english: 'Hello',
    hindi: 'नमस्ते',
    tokens: ['HELLO'],
    category: 'Greeting',
  },
  {
    id: 'thank-you',
    english: 'Thank you',
    hindi: 'धन्यवाद',
    tokens: ['THANK_YOU'],
    category: 'Greeting',
  },
  {
    id: 'how-are-you',
    english: 'How are you?',
    hindi: 'आप कैसे हैं?',
    tokens: ['YOU', 'HOW'],
    category: 'Conversation',
  },
  {
    id: 'what-is-your-name',
    english: 'What is your name?',
    hindi: 'आपका नाम क्या है?',
    tokens: ['YOUR', 'NAME', 'WHAT'],
    category: 'Conversation',
  },
  {
    id: 'i-need-help',
    english: 'I need help.',
    hindi: 'मुझे मदद चाहिए।',
    tokens: ['I', 'HELP', 'NEED'],
    category: 'Assistance',
  },
  {
    id: 'where-railway-station',
    english: 'Where is the railway station?',
    hindi: 'रेलवे स्टेशन कहाँ है?',
    tokens: ['RAILWAY', 'STATION', 'WHERE'],
    category: 'Transit',
  },
  {
    id: 'train-delayed',
    english: 'The train is delayed.',
    hindi: 'ट्रेन देरी से चल रही है।',
    tokens: ['TRAIN', 'DELAYED'],
    category: 'Transit',
  },
  {
    id: 'train-arriving',
    english: 'The train is arriving.',
    hindi: 'ट्रेन आ रही है।',
    tokens: ['TRAIN', 'ARRIVING'],
    category: 'Transit',
  },
  {
    id: 'please-wait',
    english: 'Please wait.',
    hindi: 'कृपया प्रतीक्षा करें।',
    tokens: ['PLEASE', 'WAIT'],
    category: 'Assistance',
  },
  {
    id: 'platform-four',
    english: 'Platform number four.',
    hindi: 'प्लेटफॉर्म नंबर चार।',
    tokens: ['PLATFORM', 'NUMBER', 'FOUR'],
    category: 'Transit',
  },
];

function normalizeInput(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[?.!,।]/g, '')
    .replace(/\s+/g, ' ');
}

export function lookupSentence(rawInput, language = 'en') {
  const normalized = normalizeInput(rawInput);
  if (!normalized) {
    return { found: false, reason: 'empty' };
  }

  const match = DEMO_SENTENCES.find((item) => {
    const enNorm = normalizeInput(item.english);
    const hiNorm = normalizeInput(item.hindi);
    return normalized === enNorm || normalized === hiNorm;
  });

  if (match) {
    return {
      found: true,
      sentence: match,
      tokens: match.tokens.map((key) => SIGN_TOKENS[key]),
      language,
    };
  }

  return {
    found: false,
    reason: 'unsupported',
    normalized,
  };
}
