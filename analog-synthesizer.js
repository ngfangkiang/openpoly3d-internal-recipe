// Asset: analog_synthesizer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: #11 interactive_prop | Rig: hinge_mechanism | Hinged Minimoog-Style Analog Synthesizer
// Features: Sculpted wood cheeks, playable 2-3 octave keybed, pitch/mod wheels, tilt-up control panel, oscilloscope & modular patch bay

export const meta = {
  id: 'analog_synthesizer',
  name: 'Analog Synthesizer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'playable_instrument', 'hinged_panel', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'synthesizer', 'analog', 'music', 'keyboard', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the hinged control panel for clip-on studio lights or sheet stands',
    interior_socket: 'Recessed upper deck bay under the hinged panel for compact modules or status VFX',
    slot_1: 'Rear audio and CV/Gate I/O jack strip for external cables or studio monitor links'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_vintage',
      options: ['walnut_vintage', 'cyber_graphite', 'cream_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    synthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasPatchBay: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.68,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Walnut Studio',
      values: { colorway: 'walnut_vintage', accentColor: '', synthWidth: 0.88, hasPatchBay: true, openAmount: 0.68, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Portable Travel Case',
      values: { colorway: 'cream_studio', accentColor: '', synthWidth: 0.68, hasPatchBay: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Extended Modular Workstation',
      values: { colorway: 'walnut_vintage', accentColor: '#FF9E2C', synthWidth: 1.12, hasPatchBay: true, openAmount: 0.90, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Synthwave Rig',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', synthWidth: 0.92, hasPatchBay: true, openAmount: 0.78, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stage Graphite Performance',
      values: { colorway: 'cyber_graphite', accentColor: '#FF3B6B', synthWidth: 1.04, hasPatchBay: false, openAmount: 0.45, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'studio_monitor_speaker',
    'vintage_reel_tape_deck',
    'drum_machine_sequencer',
    'studio_headphone_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_vintage', 'cyber_graphite', 'cream_studio'], 'walnut_vintage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const synthWidth = clamp(options.synthWidth, 0.68, 1.12, 0.88);
  const hasPatchBay = options.hasPatchBay !== undefined ? Boolean(options.hasPatchBay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.68);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, synthWidth, hasPatchBay, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    walnut_vintage: {
      chassis: '#2C313A',
      faceplate: '#1F242C',
      wood: '#8A5630',
      metal: '#C2CCD6',
      brass: '#D4A24C',
      rubber: '#22262C',
      keyWhite: '#F7F1E3',
      keyBlack: '#242830',
      felt: '#9E2A35',
      accent: '#FF9E2C',
      warmLed: '#FF4F4F',
      cableA: '#D94E3B',
      cableB: '#3A82D6'
    },
    cyber_graphite: {
      chassis: '#222730',
      faceplate: '#161A22',
      wood: '#3E4654',
      metal: '#AEB8C4',
      brass: '#788496',
      rubber: '#1A1E24',
      keyWhite: '#EDF2F7',
      keyBlack: '#1C2028',
      felt: '#2F6FD6',
      accent: '#00E5FF',
      warmLed: '#FF3B6B',
      cableA: '#00B8D4',
      cableB: '#FF4081'
    },
    cream_studio: {
      chassis: '#D8D1C5',
      faceplate: '#2A3038',
      wood: '#B07D4F',
      metal: '#BCC5CE',
      brass: '#C99846',
      rubber: '#343A42',
      keyWhite: '#FFFBF2',
      keyBlack: '#2B3038',
      felt: '#B83B3B',
      accent: '#3FB950',
      warmLed: '#FF9E2C',
      cableA: '#E07A38',
      cableB: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_vintage;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalW = synthWidth * S;
  const cheekW = 0.036 * S;
  const innerW = totalW - cheekW * 2;
  const baseD = 0.44 * S;
  const footH = 0.020 * S;
  const baseH = 0.098 * S;
  const deckY = footH + baseH;
  const rearBayD = 0.225 * S;
  const keybedD = baseD - rearBayD;
  const lidHingeY = deckY;
  const lidHingeZ = -baseD * 0.5 + 0.020 * S;
  const panelW = innerW - 0.018 * S;
  const panelH = rearBayD - 0.022 * S;
  const panelThick = 0.034 * S;
  const openRad = openAmount * (102 * Math.PI / 180);
  const wheelPodW = 0.104 * S;
  const keyStartX = -innerW * 0.5 + wheelPodW + 0.016 * S;
  const keyEndX = innerW * 0.5 - 0.014 * S;
  const keySpanW = Math.max(0.32 * S, keyEndX - keyStartX);
  const whiteKeyCount = Math.max(15, Math.min(25, Math.round(keySpanW / (0.031 * S))));
  const rKnob = 0.0155 * S;
  const rWheel = 0.034 * S;
  const rFoot = 0.022 * S;
  const rJack = 0.0075 * S;
  const rLed = 0.0052 * S;

  const L = strictLayout({
    S, totalW, cheekW, innerW, baseD, footH, baseH, deckY,
    rearBayD, keybedD, lidHingeY, lidHingeZ,
    panelW, panelH, panelThick, openRad,
    wheelPodW, keyStartX, keyEndX, keySpanW, whiteKeyCount,
    rKnob, rWheel, rFoot, rJack, rLed
  });

  const matChassis = makeMat('mat_synth_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.24, microKind: 'panel_lines'
  });
  const matFaceplate = makeMat('mat_synth_faceplate', 'secondary_trim', {
    color: pal.faceplate, roughness: 0.38, metalness: 0.30, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_synth_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matMetal = makeMat('mat_synth_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_synth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_synth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matKeyWhite = makeMat('mat_synth_key_white', 'secondary_trim', {
    color: pal.keyWhite, roughness: 0.20, metalness: 0.04
  });
  const matKeyBlack = makeMat('mat_synth_key_black', 'secondary_trim', {
    color: pal.keyBlack, roughness: 0.32, metalness: 0.06
  });
  const matFelt = makeMat('mat_synth_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_synth_glass', 'glass_clear', {
    color: '#A8E6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matLedAccent = makeMat('mat_synth_led_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_synth_led_warm', 'emissive_core', {
    color: pal.warmLed, roughness: 0.16, metalness: 0.10,
    emissive: pal.warmLed, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: pal.warmLed, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.warmLed, nightEmissiveIntensity: 1.25
  });
  const matCableA = makeMat('mat_synth_cable_a', 'cloth_accent', {
    color: pal.cableA, roughness: 0.64, metalness: 0.04
  });
  const matCableB = makeMat('mat_synth_cable_b', 'cloth_accent', {
    color: pal.cableB, roughness: 0.64, metalness: 0.04
  });

  const matScopeDecal = makeCanvasDecal('mat_synth_scope_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09151C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let gx = 1; gx < 8; gx++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w * gx) / 8, 12);
      ctx2d.lineTo((w * gx) / 8, h - 12);
      ctx2d.stroke();
    }
    for (let gy = 1; gy < 4; gy++) {
      ctx2d.beginPath();
      ctx2d.moveTo(12, (h * gy) / 4);
      ctx2d.lineTo(w - 12, (h * gy) / 4);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let px = 14; px <= w - 14; px += 4) {
      const t = (px - 14) / (w - 28);
      const wave = Math.sin(t * Math.PI * 6) * 0.55 + Math.sin(t * Math.PI * 18) * 0.22;
      const py = h * 0.52 - wave * (h * 0.30);
      if (px === 14) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCEEF8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('VCO 440Hz  CUTOFF 72%', 18, 30, w - 36);
    ctx2d.strokeStyle = '#3B5668';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 384, height: 192, roughness: 0.18, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.92 : 0.24,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.92
  });

  const matPanelSilkscreen = makeCanvasDecal('mat_synth_silkscreen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7787';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    const cols = ['OSC BANK', 'MIXER', 'LADDER VCF', 'ADSR ENV'];
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px sans-serif';
    for (let i = 0; i < cols.length; i++) {
      const cx = 18 + (i * (w - 36)) / 4;
      if (i > 0) {
        ctx2d.strokeStyle = 'rgba(180, 194, 210, 0.32)';
        ctx2d.beginPath();
        ctx2d.moveTo(cx - 8, 16);
        ctx2d.lineTo(cx - 8, h - 16);
        ctx2d.stroke();
      }
      ctx2d.fillText(cols[i], cx, 36, (w - 56) / 4);
    }
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.20, transparent: false });

  const matBrandBadge = makeCanvasDecal('mat_synth_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E7D0';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('POLY-80 ANALOG', 22, 46, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('DISCRETE 3-VCO SYNTHESIZER', 22, 74, w - 44);
  }, { width: 320, height: 96, roughness: 0.30, metalness: 0.35, transparent: false });

  const matRearSpec = makeCanvasDecal('mat_synth_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MAIN L/R   CV/GATE   MIDI IN   AC 240V', 16, 40, w - 32);
  }, { width: 384, height: 64, roughness: 0.36, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_vintage;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_synth_chassis) matByName.mat_synth_chassis.color.set(p.chassis);
    if (matByName.mat_synth_faceplate) matByName.mat_synth_faceplate.color.set(p.faceplate);
    if (matByName.mat_synth_wood) matByName.mat_synth_wood.color.set(p.wood);
    if (matByName.mat_synth_metal) matByName.mat_synth_metal.color.set(p.metal);
    if (matByName.mat_synth_brass) matByName.mat_synth_brass.color.set(p.brass);
    if (matByName.mat_synth_rubber) matByName.mat_synth_rubber.color.set(p.rubber);
    if (matByName.mat_synth_key_white) matByName.mat_synth_key_white.color.set(p.keyWhite);
    if (matByName.mat_synth_key_black) matByName.mat_synth_key_black.color.set(p.keyBlack);
    if (matByName.mat_synth_felt) matByName.mat_synth_felt.color.set(p.felt);
    if (matByName.mat_synth_cable_a) matByName.mat_synth_cable_a.color.set(p.cableA);
    if (matByName.mat_synth_cable_b) matByName.mat_synth_cable_b.color.set(p.cableB);
    if (matByName.mat_synth_led_accent) {
      matByName.mat_synth_led_accent.color.set(aHex);
      setDayEmissive(matByName.mat_synth_led_accent, aHex, 0.22);
      setNightEmissive(matByName.mat_synth_led_accent, aHex, 1.45);
    }
    if (matByName.mat_synth_led_warm) {
      matByName.mat_synth_led_warm.color.set(p.warmLed);
      setDayEmissive(matByName.mat_synth_led_warm, p.warmLed, 0.18);
      setNightEmissive(matByName.mat_synth_led_warm, p.warmLed, 1.25);
    }
    if (matByName.mat_synth_scope_decal) {
      setDayEmissive(matByName.mat_synth_scope_decal, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_synth_scope_decal, '#FFFFFF', 0.92);
    }
  });

  // 1. Rubber isolation feet (4 corners, watertight lathe)
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`synth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.totalW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Sculpted wooden side cheeks (classic analog slanted wedge profile)
  const cheekPts = [
    [-L.baseD * 0.5 - 0.006 * S, L.footH - 0.002 * S],
    [L.baseD * 0.5 + 0.008 * S, L.footH - 0.002 * S],
    [L.baseD * 0.5 + 0.008 * S, L.deckY + 0.014 * S],
    [0.012 * S, L.deckY + 0.020 * S],
    [-0.025 * S, L.deckY + 0.064 * S],
    [-L.baseD * 0.5 - 0.006 * S, L.deckY + 0.072 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const screwGeo = makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.0065 * S, 0.003 * S], [0.004 * S, 0.005 * S], [0, 0.005 * S]
  ], 8);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`synth_cheek_${sideTag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.innerW * 0.5 + L.cheekW * 0.5 - 0.003 * S), 0, 0);
    animGroup.add(cheek);

    for (const [sIdx, sz, sy] of [[1, -0.15, 0.052], [2, 0.0, 0.048], [3, 0.15, 0.046]]) {
      const screw = makeMesh(`synth_cheek_screw_${sideTag}_${sIdx}`, screwGeo, matBrass);
      screw.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
      screw.position.set(sx * (L.totalW * 0.5 - 0.002 * S), L.footH + sy * S, sz * S);
      animGroup.add(screw);
    }
  }
  cheekGeo.dispose();
  screwGeo.dispose();

  // 3. Lower chassis: front keybed tray + rear recessed hollow deck bay (prevents lid clipping when closed)
  const frontChassisH = L.baseH * 0.72;
  const frontChassisGeo = makeRoundedBox(L.innerW, frontChassisH, L.keybedD + 0.012 * S, 0.010 * S, {
    segments: 2, smoothness: roleProfile.smoothness
  });
  const frontChassis = markNamedPart(makeMesh('synth_keybed_chassis', frontChassisGeo, matChassis));
  frontChassis.position.set(0, L.footH + frontChassisH * 0.5, L.baseD * 0.5 - L.keybedD * 0.5);
  animGroup.add(frontChassis);
  frontChassisGeo.dispose();

  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.008 * S, 0.022 * S, 0.020 * S, 0.005 * S, 2, 2.5));
  const frontLip = makeMesh('synth_front_lip', frontLipGeo, matFaceplate);
  frontLip.position.set(0, L.footH + frontChassisH * 0.5 + 0.012 * S, L.baseD * 0.5 - 0.004 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.innerW, L.baseH, L.rearBayD, 0.022 * S, 0.048 * S, 0.008 * S, { upAxis: '+y' });
  const rearBay = markNamedPart(makeMesh('synth_rear_deck_bay', rearBayGeo, matChassis));
  rearBay.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 + L.rearBayD * 0.5);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // Subtle recessed inner deck sequencer rail visible when panel is opened
  const innerDeckPlateGeo = makeRoundedBox(L.innerW - 0.068 * S, 0.012 * S, L.rearBayD - 0.068 * S, 0.004 * S, 1, 2.4);
  const innerDeckPlate = makeMesh('synth_inner_deck_plate', innerDeckPlateGeo, matFaceplate);
  innerDeckPlate.position.set(0, L.deckY - 0.046 * S, -L.baseD * 0.5 + L.rearBayD * 0.5);
  animGroup.add(innerDeckPlate);
  innerDeckPlateGeo.dispose();

  // Crimson keybed dust felt strip
  const feltGeo = makeRoundedBox(L.keySpanW + 0.006 * S, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const feltMesh = makeMesh('synth_keybed_felt', feltGeo, matFelt);
  feltMesh.position.set((L.keyStartX + L.keyEndX) * 0.5, L.footH + frontChassisH + 0.018 * S, L.baseD * 0.5 - L.keybedD + 0.014 * S);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // 4. Left-hand Pitch & Mod Wheel Controller Pod (with articulated wheel pivots)
  const wheelPodD = L.keybedD - 0.028 * S;
  const wheelPodH = 0.030 * S;
  const wheelPodGeo = makeRecessedPanel(L.wheelPodW, wheelPodH, wheelPodD, 0.012 * S, 0.018 * S, 0.004 * S, { upAxis: '+y' });
  const wheelPod = markNamedPart(makeMesh('synth_wheel_pod', wheelPodGeo, matFaceplate));
  const wheelPodX = -L.innerW * 0.5 + L.wheelPodW * 0.5 + 0.008 * S;
  const wheelPodZ = L.baseD * 0.5 - L.keybedD * 0.5 + 0.004 * S;
  wheelPod.position.set(wheelPodX, L.footH + frontChassisH + wheelPodH * 0.5 - 0.004 * S, wheelPodZ);
  animGroup.add(wheelPod);
  wheelPodGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.009 * S], [L.rWheel * 0.92, -0.009 * S], [L.rWheel, -0.005 * S],
    [L.rWheel, 0.005 * S], [L.rWheel * 0.92, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(18, 12));
  const wheelRingGeo = new THREE.TorusGeometry(L.rWheel * 0.99, 0.0022 * S, 6, lodSeg(18, 12));
  const wheelY = L.footH + frontChassisH + 0.012 * S;
  for (const [wName, dx] of [['pitch_wheel_pivot', -0.022 * S], ['mod_wheel_pivot', 0.022 * S]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(wName, animGroup, [wheelPodX + dx, wheelY, wheelPodZ + 0.006 * S], {
      role: 'wheel_control',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-48, 48] }
    }));
    const wMesh = makeMesh(`${wName}_drum`, wheelGeo, matRubber);
    wMesh.rotation.z = Math.PI / 2;
    wPivot.add(wMesh);

    const wGlow = makeMesh(`${wName}_ring`, wheelRingGeo, matLedAccent, false);
    wGlow.rotation.y = Math.PI / 2;
    wPivot.add(wGlow);
  }
  wheelGeo.dispose();
  wheelRingGeo.dispose();

  // 5. Playable Multi-Octave Keyboard (white + black keys)
  const keyGap = 0.0028 * S;
  const whiteKeyW = (L.keySpanW - keyGap * (L.whiteKeyCount - 1)) / L.whiteKeyCount;
  const whiteKeyH = 0.024 * S;
  const whiteKeyD = L.keybedD - 0.024 * S;
  const whiteKeyY = L.footH + frontChassisH + whiteKeyH * 0.5 - 0.004 * S;
  const whiteKeyZ = L.baseD * 0.5 - whiteKeyD * 0.5 - 0.014 * S;
  const whiteKeyGeo = makeRoundedBox(whiteKeyW, whiteKeyH, whiteKeyD, 0.0032 * S, 1, 2.4);

  const blackKeyW = whiteKeyW * 0.60;
  const blackKeyH = 0.019 * S;
  const blackKeyD = whiteKeyD * 0.60;
  const blackKeyY = whiteKeyY + whiteKeyH * 0.5 + blackKeyH * 0.36;
  const blackKeyZ = whiteKeyZ - whiteKeyD * 0.5 + blackKeyD * 0.5 + 0.004 * S;
  const blackKeyGeo = makeRoundedBox(blackKeyW, blackKeyH, blackKeyD, 0.0028 * S, 1, 2.5);
  const hasSharpAfter = [true, true, false, true, true, true, false];

  for (let i = 0; i < L.whiteKeyCount; i++) {
    const kx = L.keyStartX + whiteKeyW * 0.5 + i * (whiteKeyW + keyGap);
    const wKey = makeMesh(`synth_key_w_${i + 1}`, whiteKeyGeo, matKeyWhite);
    wKey.position.set(kx, whiteKeyY, whiteKeyZ);
    animGroup.add(wKey);

    if (i < L.whiteKeyCount - 1 && hasSharpAfter[i % 7]) {
      const bKey = makeMesh(`synth_key_b_${i + 1}`, blackKeyGeo, matKeyBlack);
      bKey.position.set(kx + (whiteKeyW + keyGap) * 0.5, blackKeyY, blackKeyZ);
      animGroup.add(bKey);
    }
  }
  whiteKeyGeo.dispose();
  blackKeyGeo.dispose();

  // 6. Rear I/O Jack Panel, Power Switch & Spec Plate (-Z back detail)
  const rearIoW = L.innerW * 0.78;
  const rearIoH = L.baseH * 0.56;
  const rearIoGeo = makeRecessedPanel(rearIoW, rearIoH, 0.018 * S, 0.008 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const rearIo = markNamedPart(makeMesh('synth_rear_io_panel', rearIoGeo, matFaceplate));
  rearIo.position.set(0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearIo);
  rearIoGeo.dispose();

  const rearJackGeo = makeLatheProfile([
    [0, 0], [L.rJack * 1.15, 0], [L.rJack * 1.15, 0.007 * S],
    [L.rJack * 0.75, 0.009 * S], [0, 0.009 * S]
  ], 10);
  for (let ji = 0; ji < 6; ji++) {
    const jx = -rearIoW * 0.34 + ji * (rearIoW * 0.11);
    const rJackMesh = makeMesh(`synth_rear_jack_${ji + 1}`, rearJackGeo, matMetal);
    rJackMesh.rotation.x = -Math.PI / 2;
    rJackMesh.position.set(jx, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(rJackMesh);
  }
  rearJackGeo.dispose();

  const pwrSwitchGeo = makeRoundedBox(0.026 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const pwrSwitch = makeMesh('synth_rear_power_switch', pwrSwitchGeo, matLedWarm, false);
  pwrSwitch.position.set(rearIoW * 0.36, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.009 * S);
  animGroup.add(pwrSwitch);
  pwrSwitchGeo.dispose();

  mountSurfaceDecal('synth_rear_spec_decal', rearBay, matRearSpec, [rearIoW * 0.72, 0.022 * S], {
    face: '-z',
    offsetUV: [0, L.baseH * 0.34],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Rear Hinge Knuckles bridging base to hinged control panel
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.022 * S], [0.012 * S, -0.022 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [hTag, hx] of [['l', L.panelW * 0.34], ['r', -L.panelW * 0.34]]) {
    const knuckle = makeMesh(`synth_hinge_${hTag}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI / 2;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 8. Hinged Tilt-Up Control Panel (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-108, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  // Panel outer shell (+Y = rear exterior when open / top cover when closed; -Y = front control face when open)
  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelThick, L.panelH, 0.009 * S, {
    segments: 2, smoothness: roleProfile.smoothness
  }));
  const lidShell = markNamedPart(makeMesh('synth_panel_shell', lidShellGeo, matChassis));
  lidShell.position.set(0, L.panelThick * 0.5, L.panelH * 0.5);
  lidOffset.add(lidShell);
  lidShellGeo.dispose();

  // Exterior back/top details: cooling louvers, brand badge, and brushed-metal carry handle
  const louverGeo = makeRoundedBox(L.panelW * 0.24, 0.007 * S, 0.010 * S, 0.002 * S, 1, 2.4);
  for (let li = 0; li < 4; li++) {
    for (const sx of [-1, 1]) {
      const louver = makeMesh(`synth_back_louver_${sx > 0 ? 'l' : 'r'}_${li + 1}`, louverGeo, matFaceplate);
      louver.position.set(sx * L.panelW * 0.32, L.panelThick + 0.001 * S, L.panelH * (0.24 + li * 0.14));
      lidOffset.add(louver);
    }
  }
  louverGeo.dispose();

  mountSurfaceDecal('synth_back_badge_decal', lidShell, matBrandBadge, [0.22 * S, 0.066 * S], {
    face: '+y',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  const handleSpan = Math.min(0.24 * S, L.panelW * 0.36);
  const handlePts = [
    [-handleSpan * 0.5, L.panelThick - 0.004 * S, L.panelH * 0.84],
    [-handleSpan * 0.46, L.panelThick + 0.024 * S, L.panelH * 0.84],
    [handleSpan * 0.46, L.panelThick + 0.024 * S, L.panelH * 0.84],
    [handleSpan * 0.5, L.panelThick - 0.004 * S, L.panelH * 0.84]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0075 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('synth_carry_handle', handleGeo, matMetal));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  // Inner control faceplate (-Y face of lidShell -> faces +Z toward player when opened)
  const facePlateW = L.panelW - 0.024 * S;
  const facePlateH = L.panelH - 0.022 * S;
  const facePlateGeo = makeRoundedBox(facePlateW, 0.008 * S, facePlateH, 0.003 * S, 1, 2.5);
  const facePlate = markNamedPart(makeMesh('synth_control_faceplate', facePlateGeo, matFaceplate));
  facePlate.position.set(0, -0.001 * S, L.panelH * 0.5);
  lidOffset.add(facePlate);
  facePlateGeo.dispose();

  mountSurfaceDecal('synth_panel_silkscreen', facePlate, matPanelSilkscreen, [facePlateW * 0.96, facePlateH * 0.92], {
    face: '-y',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // Recessed Oscilloscope / Waveform Display (upper-left of opened panel)
  const scopeW = Math.min(0.19 * S, facePlateW * 0.28);
  const scopeH = facePlateH * 0.46;
  const scopeX = -facePlateW * 0.5 + scopeW * 0.5 + 0.018 * S;
  const scopeZ = L.panelH * 0.64;
  const scopeFrameGeo = makeRecessedPanel(scopeW, 0.014 * S, scopeH, 0.010 * S, 0.008 * S, 0.003 * S, { upAxis: '-y' });
  const scopeFrame = markNamedPart(makeMesh('synth_oscilloscope_frame', scopeFrameGeo, matMetal));
  scopeFrame.position.set(scopeX, -0.006 * S, scopeZ);
  lidOffset.add(scopeFrame);
  scopeFrameGeo.dispose();

  const scopeBackGeo = makeRoundedBox(scopeW - 0.020 * S, 0.004 * S, scopeH - 0.020 * S, 0.002 * S, 1, 2.2);
  const scopeBack = makeMesh('synth_oscilloscope_back', scopeBackGeo, matFaceplate);
  scopeBack.position.set(scopeX, -0.005 * S, scopeZ);
  lidOffset.add(scopeBack);
  scopeBackGeo.dispose();

  mountSurfaceDecal('synth_oscilloscope_screen', scopeBack, matScopeDecal, [scopeW - 0.022 * S, scopeH - 0.022 * S], {
    face: '-y',
    surfaceOffset: 0.0032 * S,
    parent: lidOffset
  });

  const scopeGlassGeo = makeRoundedBox(scopeW - 0.018 * S, 0.003 * S, scopeH - 0.018 * S, 0.002 * S, 1, 2.2);
  const scopeGlass = makeMesh('synth_oscilloscope_glass', scopeGlassGeo, matGlass, false);
  scopeGlass.position.set(scopeX, -0.0125 * S, scopeZ);
  lidOffset.add(scopeGlass);
  scopeGlassGeo.dispose();

  // Rotary Analog Pointer Knobs (2 rows x 4-5 columns across center control matrix)
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 1.12, 0], [L.rKnob * 1.05, 0.004 * S],
    [L.rKnob * 0.92, 0.005 * S], [L.rKnob * 0.80, 0.019 * S], [0, 0.019 * S]
  ], lodSeg(14, 10));
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.62, 0], [L.rKnob * 0.62, 0.003 * S], [0, 0.003 * S]
  ], 10);
  const knobPtrGeo = makeRoundedBox(0.0026 * S, 0.004 * S, L.rKnob * 0.68, 0.001 * S, 1, 2.0);
  const ledGeo = new THREE.SphereGeometry(L.rLed, 8, 6);

  const knobLeftX = scopeX + scopeW * 0.5 + 0.032 * S;
  const knobRightX = hasPatchBay ? (facePlateW * 0.5 - 0.155 * S) : (facePlateW * 0.5 - 0.032 * S);
  const knobCols = Math.max(4, Math.min(6, Math.floor((knobRightX - knobLeftX) / (0.052 * S)) + 1));
  const knobStepX = knobCols > 1 ? (knobRightX - knobLeftX) / (knobCols - 1) : 0;

  for (let row = 0; row < 2; row++) {
    const kz = L.panelH * (row === 0 ? 0.68 : 0.34);
    for (let col = 0; col < knobCols; col++) {
      const kx = knobLeftX + col * knobStepX;
      const knob = makeMesh(`synth_knob_r${row + 1}_c${col + 1}`, knobGeo, matRubber);
      knob.rotation.x = Math.PI;
      knob.position.set(kx, -0.003 * S, kz);
      lidOffset.add(knob);

      const cap = makeMesh(`synth_knob_cap_r${row + 1}_c${col + 1}`, knobCapGeo, matMetal);
      cap.rotation.x = Math.PI;
      cap.position.set(kx, -0.021 * S, kz);
      lidOffset.add(cap);

      const ptr = makeMesh(`synth_knob_ptr_r${row + 1}_c${col + 1}`, knobPtrGeo, matKeyWhite, false);
      const ptrAng = ((col * 0.72 + row * 1.15) % 3.2) - 1.6;
      ptr.rotation.y = ptrAng;
      ptr.position.set(kx + Math.sin(ptrAng) * L.rKnob * 0.25, -0.0225 * S, kz + Math.cos(ptrAng) * L.rKnob * 0.25);
      lidOffset.add(ptr);

      if (row === 0 && col % 2 === 0) {
        const led = makeMesh(`synth_led_${col + 1}`, ledGeo, col === 0 ? matLedWarm : matLedAccent, false);
        led.position.set(kx, -0.006 * S, kz + 0.026 * S);
        lidOffset.add(led);
      }
    }
  }
  knobGeo.dispose();
  knobCapGeo.dispose();
  knobPtrGeo.dispose();

  // Envelope Fader Sliders & Toggle Switches below oscilloscope
  const faderSlotGeo = makeRoundedBox(0.006 * S, 0.004 * S, 0.056 * S, 0.0015 * S, 1, 2.2);
  const faderCapGeo = makeRoundedBox(0.015 * S, 0.012 * S, 0.011 * S, 0.0025 * S, 1, 2.4);
  for (let fi = 0; fi < 4; fi++) {
    const fx = scopeX - scopeW * 0.36 + fi * (scopeW * 0.24);
    const fz = L.panelH * 0.25;
    const slot = makeMesh(`synth_fader_slot_${fi + 1}`, faderSlotGeo, matRubber);
    slot.position.set(fx, -0.005 * S, fz);
    lidOffset.add(slot);

    const fCap = makeMesh(`synth_fader_cap_${fi + 1}`, faderCapGeo, fi === 0 ? matLedWarm : matMetal);
    const slideOffset = ((fi % 3) - 1) * 0.014 * S;
    fCap.position.set(fx, -0.011 * S, fz + slideOffset);
    lidOffset.add(fCap);
  }
  faderSlotGeo.dispose();
  faderCapGeo.dispose();

  // 9. Optional Modular CV/Gate Patch Bay + Braided Patch Cables (structure toggle)
  if (hasPatchBay) {
    const patchW = 0.118 * S;
    const patchH = facePlateH * 0.82;
    const patchX = facePlateW * 0.5 - patchW * 0.5 - 0.014 * S;
    const patchZ = L.panelH * 0.50;
    const patchPlateGeo = makeRecessedPanel(patchW, 0.010 * S, patchH, 0.007 * S, 0.005 * S, 0.0025 * S, { upAxis: '-y' });
    const patchPlate = markNamedPart(makeMesh('synth_patch_bay', patchPlateGeo, matMetal));
    patchPlate.position.set(patchX, -0.004 * S, patchZ);
    lidOffset.add(patchPlate);
    patchPlateGeo.dispose();

    const jackNutGeo = makeLatheProfile([
      [0, 0], [L.rJack, 0], [L.rJack, 0.006 * S], [L.rJack * 0.65, 0.008 * S], [0, 0.008 * S]
    ], 10);
    const jackCoords = [];
    for (let jr = 0; jr < 4; jr++) {
      for (let jc = 0; jc < 2; jc++) {
        const jx = patchX + (jc === 0 ? -0.026 * S : 0.026 * S);
        const jz = patchZ - patchH * 0.34 + jr * (patchH * 0.225);
        const jack = makeMesh(`synth_patch_jack_${jr + 1}_${jc + 1}`, jackNutGeo, matBrass);
        jack.rotation.x = Math.PI;
        jack.position.set(jx, -0.004 * S, jz);
        lidOffset.add(jack);
        jackCoords.push([jx, -0.009 * S, jz]);
      }
    }
    jackNutGeo.dispose();

    const cablePairs = [
      [0, 5, matCableA, 0.024 * S],
      [2, 7, matCableB, 0.020 * S],
      [1, 6, matCableA, 0.018 * S]
    ];
    for (let ci = 0; ci < cablePairs.length; ci++) {
      const [aIdx, bIdx, cMat, archOut] = cablePairs[ci];
      const p0 = jackCoords[aIdx];
      const p1 = jackCoords[bIdx];
      const midX = (p0[0] + p1[0]) * 0.5 + (ci === 1 ? 0.012 * S : -0.008 * S);
      const midZ = (p0[2] + p1[2]) * 0.5 - 0.010 * S;
      const pts = [
        [p0[0], p0[1] + 0.004 * S, p0[2]],
        [p0[0], p0[1] - archOut * 0.72, p0[2]],
        [midX, p0[1] - archOut, midZ],
        [p1[0], p1[1] - archOut * 0.72, p1[2]],
        [p1[0], p1[1] + 0.004 * S, p1[2]]
      ];
      const cableGeo = makeTaperedTube(pts, 0.0036 * S, 14, 7);
      const cableMesh = markNamedPart(makeMesh(`synth_patch_cable_${ci + 1}`, cableGeo, cMat));
      lidOffset.add(cableMesh);
      cableGeo.dispose();
    }

    // Rear lower studio stabilizer / cable-management rail strictly below lid sweep arc
    const rearRailY = L.footH + 0.024 * S;
    const rearRailZ = -L.baseD * 0.5 - 0.028 * S;
    const rearRailX = L.innerW * 0.36;
    makeStrutBetween('synth_rear_cable_bar', [-rearRailX, rearRailY, rearRailZ], [rearRailX, rearRailY, rearRailZ], 0.007 * S, matMetal, {
      embed: 0.004 * S, parent: animGroup
    });
    for (const sx of [-1, 1]) {
      makeStrutBetween(`synth_rear_bar_arm_${sx > 0 ? 'l' : 'r'}`, [sx * rearRailX, rearRailY, -L.baseD * 0.5 + 0.008 * S], [sx * rearRailX, rearRailY, rearRailZ], 0.0065 * S, matMetal, {
        embed: 0.008 * S, parent: animGroup
      });
    }
  }
  ledGeo.dispose();

  // 10. Hardware Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, L.panelThick * 0.5, L.panelH], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY - 0.036 * S, -L.baseD * 0.5 + L.rearBayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.44, -L.baseD * 0.5 - 0.015 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_synth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_synth_panel',
    type: 'box',
    parentNode: lidOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}