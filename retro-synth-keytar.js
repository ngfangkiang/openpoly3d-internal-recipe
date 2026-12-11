// Asset: retro_synth_keytar | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic 1980s synthesizer keytar with articulated dust cover, pitch-mod lever, 25-key bed, OLED screen & optional strap.
// Rig: hinge_mechanism (lid_pivot, lever_pivot) | Alignment: bottom-only | PBR: vinyl_chibi studio finish.

export const meta = {
  id: 'retro_synth_keytar',
  name: 'Retro Synth Keytar',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_instrument', 'openable_cover', 'customizable_colorway'],
  sceneTags: ['retro', 'synth', 'keytar', 'music', '80s', 'keyboard', 'instrument', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged console cover for small metronome, picks, or stickers',
    interior_socket: 'Inside recessed synthesizer control bay for glowing patch cartridges or VFX',
    slot_1: 'Neck controller grip mount for strap accessories or stage FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_crimson',
      options: ['cyber_crimson', 'miami_white', 'midnight_synth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.15,
      step: 0.05
    },
    hasShoulderStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Cyber Crimson Keytar',
      values: { colorway: 'cyber_crimson', accentColor: '', bodyWidth: 0.96, hasShoulderStrap: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Miami Mini-Keytar',
      values: { colorway: 'miami_white', accentColor: '', bodyWidth: 0.80, hasShoulderStrap: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Midnight Stage Synth',
      values: { colorway: 'midnight_synth', accentColor: '', bodyWidth: 1.15, hasShoulderStrap: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Stage Performance Mode',
      values: { colorway: 'cyber_crimson', accentColor: '#00E5FF', bodyWidth: 0.96, hasShoulderStrap: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Strapless Studio Edition',
      values: { colorway: 'miami_white', accentColor: '#FF3B6B', bodyWidth: 1.05, hasShoulderStrap: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_boombox',
    'analog_synthesizer_rack',
    'cassette_tape_deck',
    'crt_studio_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_crimson', 'miami_white', 'midnight_synth'], 'cyber_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.80, 1.15, 0.96);
  const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasShoulderStrap, openAmount, nightMode, scale: scaleVal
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
    cyber_crimson: {
      body: '#C93B4B',
      deck: '#2E333B',
      trim: '#3D4450',
      metal: '#C2CCD6',
      strap: '#2C262E',
      pad: '#FF9E2C',
      glow: '#00E5FF'
    },
    miami_white: {
      body: '#EEF3F7',
      deck: '#3A4352',
      trim: '#5A6577',
      metal: '#D4DCE4',
      strap: '#2F6FD6',
      pad: '#00E5FF',
      glow: '#FF3B6B'
    },
    midnight_synth: {
      body: '#2C313A',
      deck: '#1F232A',
      trim: '#D4A24C',
      metal: '#D8B366',
      strap: '#5A3A22',
      pad: '#FF9E2C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const deckW = bodyWidth * 0.70 * S;
  const deckD = 0.34 * S;
  const deckH = 0.068 * S;
  const footH = 0.028 * S;
  const bodyCenterX = -0.14 * S;
  const neckLen = bodyWidth * 0.40 * S;
  const neckW = 0.095 * S;
  const neckH = 0.052 * S;
  const neckStartX = bodyCenterX + deckW * 0.5 - 0.03 * S;
  const neckEndX = neckStartX + neckLen;
  const neckZ = -0.055 * S;
  const bodyBottomY = footH;
  const bodyTopY = bodyBottomY + deckH;
  const bayW = deckW * 0.80;
  const bayD = deckD * 0.44;
  const bayH = 0.022 * S;
  const bayZ = -deckD * 0.22;
  const lidHingeY = bodyTopY + bayH + 0.004 * S;
  const lidHingeZ = bayZ - bayD * 0.5 + 0.008 * S;
  const keybedW = deckW * 0.86;
  const keybedD = deckD * 0.44;
  const keybedZ = deckD * 0.24;
  const whiteKeyCount = 15;
  const rFoot = 0.022 * S;
  const rKnob = 0.014 * S;
  const rPin = 0.011 * S;

  const L = strictLayout({
    S, deckW, deckD, deckH, footH, bodyCenterX,
    neckLen, neckW, neckH, neckStartX, neckEndX, neckZ,
    bodyBottomY, bodyTopY, bayW, bayD, bayH, bayZ,
    lidHingeY, lidHingeZ, keybedW, keybedD, keybedZ,
    whiteKeyCount, rFoot, rKnob, rPin,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_keytar_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, clearcoat: 0.28, clearcoatRoughness: 0.22
  });
  const matDeck = makeMat('mat_keytar_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_keytar_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.14
  });
  const matRubber = makeMat('mat_keytar_rubber', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_keytar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matKeyWhite = makeMat('mat_keytar_key_white', 'primary_surface', {
    color: '#F7F5EE', roughness: 0.18, metalness: 0.02
  });
  const matKeyBlack = makeMat('mat_keytar_key_black', 'secondary_trim', {
    color: '#20242B', roughness: 0.32, metalness: 0.04
  });
  const matStrap = makeMat('mat_keytar_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_keytar_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_keytar_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPadGlow = makeMat('mat_keytar_pad_glow', 'emissive_core', {
    color: pal.pad, roughness: 0.22, metalness: 0.06,
    emissive: pal.pad, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.pad, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.pad, nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_keytar_body) matByName.mat_keytar_body.color.set(p.body);
    if (matByName.mat_keytar_deck) matByName.mat_keytar_deck.color.set(p.deck);
    if (matByName.mat_keytar_trim) matByName.mat_keytar_trim.color.set(p.trim);
    if (matByName.mat_keytar_metal) matByName.mat_keytar_metal.color.set(p.metal);
    if (matByName.mat_keytar_strap) matByName.mat_keytar_strap.color.set(p.strap);
    if (matByName.mat_keytar_emissive) {
      matByName.mat_keytar_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_keytar_emissive, gHex, 0.28);
      setNightEmissive(matByName.mat_keytar_emissive, gHex, 1.45);
    }
    if (matByName.mat_keytar_pad_glow) {
      matByName.mat_keytar_pad_glow.color.set(p.pad);
      setDayEmissive(matByName.mat_keytar_pad_glow, p.pad, 0.22);
      setNightEmissive(matByName.mat_keytar_pad_glow, p.pad, 1.15);
    }
  });

  // 1. Primary Sculpted 80s Wedge Keytar Chassis
  const halfW = L.deckW * 0.5;
  const halfD = L.deckD * 0.5;
  const bodyPts = [
    [-halfW - 0.045 * S, -halfD + 0.02 * S],
    [halfW, -halfD],
    [halfW + 0.025 * S, halfD * 0.42],
    [halfW - 0.015 * S, halfD],
    [-halfW + 0.02 * S, halfD],
    [-halfW - 0.075 * S, halfD * 0.22]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bodyPts, L.deckH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const bodyMesh = markNamedPart(makeMesh('keytar_body', bodyGeo, matBody));
  bodyMesh.position.set(L.bodyCenterX, L.bodyBottomY + L.deckH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower chassis belly plate (adds dual-tone layering & clean bottom)
  const bellyGeo = makeRoundedBox(L.deckW * 0.94, 0.018 * S, L.deckD * 0.88, 0.008 * S, 1, 2.4);
  const bellyMesh = makeMesh('keytar_belly_plate', bellyGeo, matDeck);
  bellyMesh.position.set(L.bodyCenterX, L.bodyBottomY + 0.006 * S, 0);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // 4 Molded Anti-Slip Rubber Feet (seated flat at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 0.92, L.footH * 0.55],
    [L.rFoot * 0.78, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 14);
  const footCoords = [
    ['fl', L.bodyCenterX + halfW * 0.76, halfD * 0.70],
    ['fr', L.bodyCenterX - halfW * 0.78, halfD * 0.70],
    ['bl', L.bodyCenterX + halfW * 0.76, -halfD * 0.70],
    ['br', L.bodyCenterX - halfW * 0.78, -halfD * 0.70]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const foot = makeMesh(`keytar_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // Tail-side decorative neon accent strip & angled vent cheek
  const neonGeo = makeRoundedBox(L.deckW * 0.86, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const neonMesh = markNamedPart(makeMesh('keytar_neon_strip', neonGeo, matEmissive, false));
  neonMesh.position.set(L.bodyCenterX, L.bodyTopY + 0.002 * S, -halfD + 0.018 * S);
  animGroup.add(neonMesh);
  neonGeo.dispose();

  const tailTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.deckH * 0.68, L.deckD * 0.62, 0.008 * S, 1, 2.4));
  const tailTrim = makeMesh('keytar_tail_bumper', tailTrimGeo, matTrim);
  tailTrim.position.set(L.bodyCenterX - halfW - 0.042 * S, L.bodyBottomY + L.deckH * 0.5, 0.015 * S);
  animGroup.add(tailTrim);
  tailTrimGeo.dispose();

  // 2. Sculpted Keyboard Bed & 25 Individual Keys (15 White + 10 Black)
  const trayGeo = makeRoundedBox(L.keybedW + 0.022 * S, 0.022 * S, L.keybedD + 0.018 * S, 0.006 * S, 1, 2.4);
  const trayMesh = markNamedPart(makeMesh('keytar_keybed_tray', trayGeo, matDeck));
  trayMesh.position.set(L.bodyCenterX, L.bodyTopY + 0.004 * S, L.keybedZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const keyPitch = L.keybedW / L.whiteKeyCount;
  const wKeyW = keyPitch * 0.86;
  const wKeyH = 0.019 * S;
  const wKeyD = L.keybedD * 0.90;
  const wKeyGeo = makeRoundedBox(wKeyW, wKeyH, wKeyD, 0.003 * S, 1, 2.4);
  const keyStartX = L.bodyCenterX + L.keybedW * 0.5 - keyPitch * 0.5;
  const whiteKeyY = L.bodyTopY + 0.019 * S;

  for (let i = 0; i < L.whiteKeyCount; i++) {
    const kx = keyStartX - i * keyPitch;
    const wk = makeMesh(`keytar_white_key_${i + 1}`, wKeyGeo, matKeyWhite);
    wk.position.set(kx, whiteKeyY, L.keybedZ + 0.004 * S);
    animGroup.add(wk);
  }
  wKeyGeo.dispose();

  const bKeyW = keyPitch * 0.56;
  const bKeyH = 0.016 * S;
  const bKeyD = L.keybedD * 0.54;
  const bKeyGeo = makeRoundedBox(bKeyW, bKeyH, bKeyD, 0.0025 * S, 1, 2.4);
  const blackOffsets = [0, 1, 3, 4, 5, 7, 8, 10, 11, 12];
  for (let bi = 0; bi < blackOffsets.length; bi++) {
    const idx = blackOffsets[bi];
    const bkx = keyStartX - (idx + 0.5) * keyPitch;
    const bk = makeMesh(`keytar_black_key_${bi + 1}`, bKeyGeo, matKeyBlack);
    bk.position.set(bkx, whiteKeyY + 0.012 * S, L.keybedZ - L.keybedD * 0.18);
    animGroup.add(bk);
  }
  bKeyGeo.dispose();

  // 3. Recessed Upper Synthesizer Control Bay (makeRecessedPanel + OLED + Knobs + Faders + Pads)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.016 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('keytar_control_bay', bayGeo, matDeck));
  bayMesh.position.set(L.bodyCenterX, L.bodyTopY + L.bayH * 0.5 - 0.002 * S, L.bayZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorY = L.bodyTopY + L.bayH - 0.012 * S;

  // OLED Patch Display Housing + 512x256 Canvas Decal (transparent: false for crisp screen)
  const screenW = L.bayW * 0.28;
  const screenD = L.bayD * 0.62;
  const screenX = L.bodyCenterX + L.bayW * 0.25;
  const screenBaseGeo = makeRoundedBox(screenW, 0.009 * S, screenD, 0.003 * S, 1, 2.2);
  const screenBase = markNamedPart(makeMesh('keytar_oled_housing', screenBaseGeo, matTrim));
  screenBase.position.set(screenX, bayFloorY + 0.0045 * S, L.bayZ);
  animGroup.add(screenBase);
  screenBaseGeo.dispose();

  const matOledDecal = makeCanvasDecal('mat_keytar_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('POLY-84 SYNTH', 24, 52, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('07: NEON LEAD  128 BPM', 24, 92, w - 48);
    ctx2d.strokeStyle = '#38F2FF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let x = 24; x <= w - 24; x += 6) {
      const t = (x - 24) / (w - 48);
      const y = 178 + Math.sin(t * Math.PI * 6) * 34 * (0.4 + 0.6 * Math.sin(t * Math.PI));
      if (x === 24) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    for (let b = 0; b < 10; b++) {
      ctx2d.fillStyle = b < 7 ? '#00E5FF' : '#FF3B6B';
      ctx2d.fillRect(24 + b * 22, 224, 16, 16);
    }
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.05 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('keytar_oled_screen', screenBase, matOledDecal, [screenW * 0.90, screenD * 0.86], {
    face: '+y', surfaceOffset: 0.002 * S, parent: animGroup
  });

  // 4 Rotary Synth Knobs (Closed watertight LatheProfile)
  const knobGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.08, 0],
    [L.rKnob * 1.05, 0.006 * S],
    [L.rKnob * 0.84, 0.008 * S],
    [L.rKnob * 0.78, 0.020 * S],
    [L.rKnob * 0.68, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  const knobCapGeo = makeRoundedBox(0.004 * S, 0.004 * S, L.rKnob * 0.72, 0.001 * S, 1, 2.0);
  const knobStartX = L.bodyCenterX + L.bayW * 0.02;
  const knobStepX = L.bayW * 0.085;
  for (let ki = 0; ki < 4; ki++) {
    const kx = knobStartX - ki * knobStepX;
    const kz = L.bayZ - L.bayD * 0.18;
    const knob = makeMesh(`keytar_knob_${ki + 1}`, knobGeo, matMetal);
    knob.position.set(kx, bayFloorY - 0.002 * S, kz);
    animGroup.add(knob);

    const kCap = makeMesh(`keytar_knob_marker_${ki + 1}`, knobCapGeo, matEmissive, false);
    kCap.position.set(kx, bayFloorY + 0.021 * S, kz - L.rKnob * 0.16);
    kCap.rotation.y = (ki - 1.5) * 0.48;
    animGroup.add(kCap);
  }
  knobGeo.dispose(); knobCapGeo.dispose();

  // 6 Backlit Silicone Patch Pads
  const padGeo = makeRoundedBox(L.bayW * 0.042, 0.009 * S, L.bayD * 0.22, 0.0025 * S, 1, 2.2);
  for (let pi = 0; pi < 6; pi++) {
    const px = knobStartX + 0.015 * S - pi * (L.bayW * 0.056);
    const pad = makeMesh(`keytar_pad_${pi + 1}`, padGeo, pi % 2 === 0 ? matPadGlow : matEmissive, false);
    pad.position.set(px, bayFloorY + 0.004 * S, L.bayZ + L.bayD * 0.20);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 4 Vertical Fader Sliders on the -X side of the control bay
  const faderTrackGeo = makeRoundedBox(0.008 * S, 0.004 * S, L.bayD * 0.56, 0.0015 * S, 1, 2.0);
  const faderCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.2));
  const faderPosFracs = [-0.25, 0.18, -0.05, 0.30];
  for (let fi = 0; fi < 4; fi++) {
    const fx = L.bodyCenterX - L.bayW * 0.27 - fi * (L.bayW * 0.055);
    const track = makeMesh(`keytar_fader_track_${fi + 1}`, faderTrackGeo, matRubber);
    track.position.set(fx, bayFloorY + 0.002 * S, L.bayZ);
    animGroup.add(track);

    const cap = makeMesh(`keytar_fader_cap_${fi + 1}`, faderCapGeo, matMetal);
    cap.position.set(fx, bayFloorY + 0.010 * S, L.bayZ + faderPosFracs[fi] * L.bayD * 0.44);
    animGroup.add(cap);
  }
  faderTrackGeo.dispose(); faderCapGeo.dispose();

  // 4. Hinged Smoked-Acrylic Console Cover (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.bodyCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.024 * S], [0.008 * S, -0.024 * S], [0.008 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);
  for (const [hi, hx] of [[1, -L.bayW * 0.34], [2, L.bayW * 0.34]]) {
    const hBarrel = makeMesh(`keytar_lid_hinge_${hi}`, hingeBarrelGeo, matMetal);
    hBarrel.rotation.z = Math.PI * 0.5;
    hBarrel.position.set(L.bodyCenterX + hx, L.lidHingeY, L.lidHingeZ);
    animGroup.add(hBarrel);
  }
  hingeBarrelGeo.dispose();

  const coverPaneGeo = makeRoundedBox(L.bayW * 0.94, 0.007 * S, L.bayD * 0.94, 0.003 * S, 1, 2.2);
  const coverPane = markNamedPart(makeMesh('keytar_console_cover', coverPaneGeo, matGlass, false));
  coverPane.position.set(0, 0.014 * S, L.bayD * 0.48);
  lidOffset.add(coverPane);
  coverPaneGeo.dispose();

  const coverRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, L.bayD * 0.96, 0.003 * S, 1, 2.2));
  for (const [ri, rx] of [[1, -L.bayW * 0.47], [2, L.bayW * 0.47]]) {
    const rail = makeMesh(`keytar_cover_rail_${ri}`, coverRailGeo, matMetal);
    rail.position.set(rx, 0.010 * S, L.bayD * 0.48);
    lidOffset.add(rail);
  }
  coverRailGeo.dispose();

  const coverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.2));
  const coverTab = makeMesh('keytar_cover_tab', coverTabGeo, matMetal);
  coverTab.position.set(0, 0.012 * S, L.bayD * 0.97);
  lidOffset.add(coverTab);
  coverTabGeo.dispose();

  // 5. Left-Hand Controller Neck (+X side) + Articulated Modulation Lever (lever_pivot)
  const neckPts = [
    [0, -L.neckW * 0.56],
    [L.neckLen * 0.78, -L.neckW * 0.42],
    [L.neckLen, -L.neckW * 0.26],
    [L.neckLen, L.neckW * 0.36],
    [L.neckLen * 0.72, L.neckW * 0.46],
    [0, L.neckW * 0.54]
  ];
  const neckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(neckPts, L.neckH, 0.009 * S, {
    axis: 'y', cornerRadius: 0.014 * S, cornerSegments: 3, bevelSegments: 2
  }));
  const neckMesh = markNamedPart(makeMesh('keytar_neck', neckGeo, matBody));
  neckMesh.position.set(L.neckStartX, L.bodyBottomY + L.deckH * 0.54, L.neckZ);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Brushed-Metal Neck-Joint Collar Plate
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.neckH + 0.014 * S, L.neckW * 1.18, 0.008 * S, 1, 2.4));
  const collarMesh = markNamedPart(makeMesh('keytar_neck_collar', collarGeo, matMetal));
  collarMesh.position.set(L.neckStartX + 0.016 * S, L.bodyBottomY + L.deckH * 0.54, L.neckZ);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Neck Rubber Palm Grip & Pitch-Bend Touch Ribbon
  const gripGeo = makeRoundedBox(L.neckLen * 0.46, L.neckH * 0.84, 0.022 * S, 0.008 * S, 1, 2.4);
  const gripMesh = markNamedPart(makeMesh('keytar_neck_grip', gripGeo, matRubber));
  gripMesh.position.set(L.neckStartX + L.neckLen * 0.46, L.bodyBottomY + L.deckH * 0.52, L.neckZ - L.neckW * 0.44);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ribbonGeo = makeRoundedBox(L.neckLen * 0.42, 0.008 * S, 0.018 * S, 0.0025 * S, 1, 2.0);
  const ribbonMesh = markNamedPart(makeMesh('keytar_pitch_ribbon', ribbonGeo, matEmissive, false));
  ribbonMesh.position.set(L.neckStartX + L.neckLen * 0.44, L.bodyBottomY + L.deckH * 0.54 + L.neckH * 0.5 + 0.002 * S, L.neckZ + L.neckW * 0.16);
  animGroup.add(ribbonMesh);
  ribbonGeo.dispose();

  // Octave +/- Buttons on Neck Head
  const octBtnGeo = makeRoundedBox(0.020 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.2);
  for (const [oi, ox] of [[1, 0.72], [2, 0.82]]) {
    const octBtn = makeMesh(`keytar_octave_btn_${oi}`, octBtnGeo, oi === 1 ? matPadGlow : matEmissive, false);
    octBtn.position.set(L.neckStartX + L.neckLen * ox, L.bodyBottomY + L.deckH * 0.54 + L.neckH * 0.5 + 0.003 * S, L.neckZ - L.neckW * 0.12);
    animGroup.add(octBtn);
  }
  octBtnGeo.dispose();

  // Articulated Pitch/Modulation Lever (lever_pivot, zeroed rest pose)
  const leverX = L.neckStartX + L.neckLen * 0.78;
  const leverY = L.bodyBottomY + L.deckH * 0.54 + L.neckH * 0.5;
  const leverZ = L.neckZ + L.neckW * 0.14;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, leverZ], {
    role: 'mod_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.45, 0, 0] });

  const leverHousingGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.032 * S, 0.004 * S, 1, 2.2);
  const leverHousing = makeMesh('keytar_lever_housing', leverHousingGeo, matDeck);
  leverHousing.position.set(leverX, leverY + 0.004 * S, leverZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.2));
  const leverStem = makeMesh('keytar_lever_stem', leverStemGeo, matMetal);
  leverStem.position.set(0, 0.016 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  const leverTip = markNamedPart(makeMesh('keytar_lever_cap', leverTipGeo, matPadGlow, false));
  leverTip.position.set(0, 0.032 * S, 0);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // 6. Chrome Strap Pins (Neck Tip & Tail End, Closed LatheProfile)
  const pinGeo = makeLatheProfile([
    [0, 0],
    [L.rPin * 0.55, 0],
    [L.rPin * 0.55, 0.014 * S],
    [L.rPin, 0.018 * S],
    [L.rPin, 0.026 * S],
    [L.rPin * 0.70, 0.029 * S],
    [0, 0.029 * S]
  ], 12);

  const pinNeckX = L.neckEndX - 0.004 * S;
  const pinNeckY = L.bodyBottomY + L.deckH * 0.54;
  const pinNeck = markNamedPart(makeMesh('keytar_strap_pin_neck', pinGeo, matMetal));
  pinNeck.rotation.z = -Math.PI * 0.5;
  pinNeck.position.set(pinNeckX, pinNeckY, L.neckZ);
  animGroup.add(pinNeck);

  const pinTailX = L.bodyCenterX - halfW - 0.056 * S;
  const pinTailY = L.bodyBottomY + L.deckH * 0.52;
  const pinTail = markNamedPart(makeMesh('keytar_strap_pin_tail', pinGeo, matMetal));
  pinTail.rotation.z = Math.PI * 0.5;
  pinTail.position.set(pinTailX, pinTailY, 0.015 * S);
  animGroup.add(pinTail);
  pinGeo.dispose();

  // 7. Back-3/4 Engineering Details (Rear I/O Jack Bay + Battery Cover + Silkscreen Decal)
  const ioPlateW = L.deckW * 0.34;
  const ioPlateH = L.deckH * 0.62;
  const ioPlateGeo = makeRoundedBox(ioPlateW, ioPlateH, 0.010 * S, 0.003 * S, 1, 2.2);
  const ioPlate = markNamedPart(makeMesh('keytar_io_panel', ioPlateGeo, matDeck));
  ioPlate.position.set(L.bodyCenterX + L.deckW * 0.14, L.bodyBottomY + L.deckH * 0.52, -halfD - 0.002 * S);
  animGroup.add(ioPlate);
  ioPlateGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0.005 * S, 0.008 * S], [0, 0.008 * S]
  ], 10);
  for (let ji = 0; ji < 4; ji++) {
    const jx = L.bodyCenterX + L.deckW * 0.25 - ji * (ioPlateW * 0.22);
    const jack = makeMesh(`keytar_io_jack_${ji + 1}`, jackGeo, matMetal);
    jack.rotation.x = -Math.PI * 0.5;
    jack.position.set(jx, L.bodyBottomY + L.deckH * 0.52, -halfD - 0.006 * S);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_keytar_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('MIDI OUT  AUDIO  PHONES  DC 9V', 16, 40, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MODEL POLY-84  SERIAL #8409', 16, 76, w - 32);
  }, { width: 384, height: 96, roughness: 0.45, metalness: 0.15 });
  mountSurfaceDecal('keytar_rear_plate_decal', bodyMesh, matRearDecal, [L.deckW * 0.36, L.deckH * 0.52], {
    face: '-z', offsetUV: [L.deckW * 0.22, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 8. Optional Sculpted Shoulder Strap (hasShoulderStrap structural knob)
  if (hasShoulderStrap) {
    const strapPts = [
      [pinNeckX + 0.018 * S, pinNeckY, L.neckZ],
      [pinNeckX + 0.075 * S, pinNeckY * 0.92, -halfD - 0.065 * S],
      [L.bodyCenterX + halfW * 0.35, L.footH + 0.026 * S, -halfD - 0.165 * S],
      [L.bodyCenterX - halfW * 0.35, L.footH + 0.026 * S, -halfD - 0.155 * S],
      [pinTailX - 0.068 * S, pinTailY * 0.92, -halfD * 0.55],
      [pinTailX - 0.018 * S, pinTailY, 0.015 * S]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.019 * S, 24, 8, {
      profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
    });
    const strapMesh = markNamedPart(makeMesh('keytar_shoulder_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const bolsterGeo = makeRoundedBox(0.18 * S, 0.016 * S, 0.052 * S, 0.006 * S, 1, 2.4);
    const bolsterMesh = markNamedPart(makeMesh('keytar_strap_pad', bolsterGeo, matRubber));
    bolsterMesh.position.set(L.bodyCenterX, L.footH + 0.026 * S, -halfD - 0.162 * S);
    animGroup.add(bolsterMesh);
    bolsterGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.2));
    const claspNeck = makeMesh('keytar_strap_clasp_neck', claspGeo, matMetal);
    claspNeck.position.set(pinNeckX + 0.018 * S, pinNeckY, L.neckZ);
    animGroup.add(claspNeck);
    const claspTail = makeMesh('keytar_strap_clasp_tail', claspGeo, matMetal);
    claspTail.position.set(pinTailX - 0.018 * S, pinTailY, 0.015 * S);
    animGroup.add(claspTail);
    claspGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('top_stack', lidOffset, [0, 0.022 * S, L.bayD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.bodyCenterX, bayFloorY + 0.018 * S, L.bayZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.neckStartX + L.neckLen * 0.5, L.bodyBottomY + L.deckH * 0.54 + L.neckH * 0.55, L.neckZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_keytar_body',
    type: 'box',
    parentNode: animGroup,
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