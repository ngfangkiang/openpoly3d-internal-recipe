// Asset: pogo_stick | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Grounded rubber tip + chrome plunger + live-compressing coil spring + sliding footrest/barrel/handlebar rig.
// Knobs: colorway, accentColor, stickHeight, hasBounceCounter, hasSideBoosters, compression, nightMode.

export const meta = {
  id: 'pogo_stick',
  name: 'Stylized Pogo Stick',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'spring_bounce_rig', 'customizable_colorway', 'night_glow_accents'],
  sceneTags: ['pogo', 'toy', 'arcade', 'minigame', 'spring', 'bounce', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Handlebar stem mount for small trophy charms or status VFX',
    foot_l: 'Left footrest pedal IK anchor for character rider foot placement',
    foot_r: 'Right footrest pedal IK anchor for character rider foot placement',
    bounce_fx: 'Ground contact tip anchor for bounce impact dust or shockwave rings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'neon_mint', 'golden_turbo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stickHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.88,
      max: 1.28,
      step: 0.04
    },
    hasBounceCounter: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideBoosters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    compression: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Crimson Pogo',
      values: { colorway: 'arcade_crimson', accentColor: '', stickHeight: 1.06, hasBounceCounter: true, hasSideBoosters: true, compression: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Classic Mint',
      values: { colorway: 'neon_mint', accentColor: '', stickHeight: 0.88, hasBounceCounter: false, hasSideBoosters: false, compression: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Golden Turbo',
      values: { colorway: 'golden_turbo', accentColor: '', stickHeight: 1.28, hasBounceCounter: true, hasSideBoosters: true, compression: 0.3, nightMode: false }
    },
    night_or_state: {
      label: 'Night Bounce Compressed',
      values: { colorway: 'neon_mint', accentColor: '#00E5FF', stickHeight: 1.06, hasBounceCounter: true, hasSideBoosters: false, compression: 0.7, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stripped Turbo Jumper',
      values: { colorway: 'golden_turbo', accentColor: '#FF9E2C', stickHeight: 1.16, hasBounceCounter: false, hasSideBoosters: true, compression: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'arcade_bounce_pad',
    'striped_traffic_cone',
    'retro_scoreboard_stand',
    'mini_hurdle_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'neon_mint', 'golden_turbo'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stickHeight = clamp(options.stickHeight, 0.88, 1.28, 1.06);
  const hasBounceCounter = options.hasBounceCounter !== undefined ? Boolean(options.hasBounceCounter) : true;
  const hasSideBoosters = options.hasSideBoosters !== undefined ? Boolean(options.hasSideBoosters) : true;
  const compression = clamp(options.compression, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, stickHeight, hasBounceCounter, hasSideBoosters, compression, nightMode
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
    arcade_crimson: {
      primary: '#D93B48',
      trim: '#E8B84B',
      spring: '#F2C14E',
      dark: '#2F3640',
      rubber: '#232830',
      steel: '#C4D0DC',
      glow: '#00E5FF'
    },
    neon_mint: {
      primary: '#2BB89A',
      trim: '#F0F5FA',
      spring: '#FF6B4A',
      dark: '#2A333E',
      rubber: '#20262E',
      steel: '#C8D4E0',
      glow: '#00E5FF'
    },
    golden_turbo: {
      primary: '#E69F2E',
      trim: '#354254',
      spring: '#D93B48',
      dark: '#262C36',
      rubber: '#1E232B',
      steel: '#CED8E3',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = stickHeight / 1.06;
  const tipH = 0.088 * S;
  const rTip = 0.036 * S;
  const rShaft = 0.017 * S;
  const springBotY = tipH + 0.036 * S;
  const springRestLen = 0.205 * S;
  const springTopRestY = springBotY + springRestLen;
  const maxCompression = 0.115 * S;
  const compDrop = compression * maxCompression;
  const springTopCurY = springTopRestY - compDrop;
  const rSpring = 0.036 * S;
  const rSpringWire = 0.0075 * S;
  const footrestY = springTopRestY + 0.032 * S;
  const footHalfW = 0.148 * S;
  const footH = 0.026 * S;
  const footD = 0.068 * S;
  const barrelBotY = footrestY + 0.014 * S;
  const barrelH = 0.345 * S;
  const rBarrel = 0.038 * S;
  const stemBotY = barrelBotY + barrelH;
  const barY = stickHeight - 0.036 * S;
  const stemH = Math.max(0.14 * S, barY - stemBotY);
  const rStem = 0.021 * S;
  const barHalfW = 0.195 * S;
  const rBar = 0.016 * S;
  const rGrip = 0.024 * S;

  const L = strictLayout({
    S, tipH, rTip, rShaft, springBotY, springRestLen, springTopRestY,
    maxCompression, compDrop, springTopCurY, rSpring, rSpringWire,
    footrestY, footHalfW, footH, footD, barrelBotY, barrelH, rBarrel,
    stemBotY, barY, stemH, rStem, barHalfW, rBar, rGrip,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matPrimary = makeMat('mat_pogo_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.42,
    metalness: 0.08,
    hdrClearcoat: 0.45,
    hdrClearcoatRoughness: 0.22
  });
  const matMetalTrim = makeMat('mat_pogo_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_pogo_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSpring = makeMat('mat_pogo_spring', 'metal_hardware', {
    color: pal.spring,
    roughness: 0.30,
    metalness: 0.50,
    hdrMetalness: 0.84
  });
  const matDarkTrim = makeMat('mat_pogo_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.72,
    metalness: 0.05,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_pogo_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matEmissive = makeMat('mat_pogo_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontBadge = makeCanvasDecal('mat_pogo_front_badge', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 28);
    ctx2d.lineTo(w * 0.78, 72);
    ctx2d.lineTo(w * 0.62, 72);
    ctx2d.lineTo(w * 0.5, 52);
    ctx2d.lineTo(w * 0.38, 72);
    ctx2d.lineTo(w * 0.22, 72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POGO', w * 0.5, 118, w - 36);
    ctx2d.fillStyle = '#FF6B4A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TURBO', w * 0.5, 162, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(36, 194, w - 72, 10);
  }, { width: 256, height: 224, roughness: 0.36, metalness: 0.15 });

  const matRearSpec = makeCanvasDecal('mat_pogo_rear_spec', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252C38';
    ctx2d.fillRect(4, 4, w - 8, h - 8);
    ctx2d.strokeStyle = '#C4D0DC';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillRect(16, 16, w - 32, 26);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPRING SPEC', w * 0.5, 29, w - 40);
    ctx2d.fillStyle = '#E8F0F8';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX 120 KG', w * 0.5, 68, w - 32);
    ctx2d.fillStyle = '#8FA4BC';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('OP3D-MK1', w * 0.5, 98, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const matCounterScreen = makeCanvasDecal('mat_pogo_counter_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A4C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOPS', w * 0.5, 28, w - 28);
    ctx2d.fillStyle = '#00F0FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.fillText('042', w * 0.5, 80, w - 28);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pogo_primary) matByName.mat_pogo_primary.color.set(p.primary);
    if (matByName.mat_pogo_trim) matByName.mat_pogo_trim.color.set(p.trim);
    if (matByName.mat_pogo_spring) matByName.mat_pogo_spring.color.set(p.spring);
    if (matByName.mat_pogo_dark) matByName.mat_pogo_dark.color.set(p.dark);
    if (matByName.mat_pogo_rubber) matByName.mat_pogo_rubber.color.set(p.rubber);
    if (matByName.mat_pogo_steel) matByName.mat_pogo_steel.color.set(p.steel);
    if (matByName.mat_pogo_emissive) {
      matByName.mat_pogo_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_pogo_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_pogo_emissive, gHex, 1.45);
    }
    if (matByName.mat_pogo_counter_screen) {
      setDayEmissive(matByName.mat_pogo_counter_screen, gHex, 0.25);
      setNightEmissive(matByName.mat_pogo_counter_screen, gHex, 1.15);
    }
  });

  // ---- 1. Grounded Lower Plunger Assembly (animGroup) ----
  const tipGeo = makeLatheProfile([
    [0, 0],
    [L.rTip * 0.62, 0.002 * S],
    [L.rTip * 0.96, 0.016 * S],
    [L.rTip, 0.032 * S],
    [L.rTip * 0.88, 0.044 * S],
    [L.rTip * 0.98, 0.056 * S],
    [L.rTip * 0.86, 0.072 * S],
    [L.rTip * 0.72, L.tipH],
    [0, L.tipH]
  ], lodSeg(18, 12));
  const tipMesh = markNamedPart(makeMesh('pogo_rubber_tip', tipGeo, matRubber));
  animGroup.add(tipMesh);
  tipGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, L.tipH - 0.010 * S],
    [L.rTip * 0.78, L.tipH - 0.010 * S],
    [L.rTip * 0.82, L.tipH + 0.010 * S],
    [L.rShaft * 1.38, L.tipH + 0.026 * S],
    [L.rShaft * 1.18, L.tipH + 0.034 * S],
    [0, L.tipH + 0.034 * S]
  ], lodSeg(16, 10));
  const ferruleMesh = markNamedPart(makeMesh('pogo_tip_ferrule', ferruleGeo, matSteel));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const shaftTopY = L.barrelBotY + L.barrelH * 0.52;
  const shaftGeo = makeLatheProfile([
    [0, L.tipH * 0.65],
    [L.rShaft, L.tipH * 0.65],
    [L.rShaft, shaftTopY],
    [0, shaftTopY]
  ], lodSeg(14, 10));
  const shaftMesh = markNamedPart(makeMesh('pogo_plunger_shaft', shaftGeo, matSteel));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const lowerSeatGeo = makeLatheProfile([
    [0, L.springBotY - 0.018 * S],
    [L.rShaft * 1.45, L.springBotY - 0.018 * S],
    [L.rSpring + 0.012 * S, L.springBotY - 0.008 * S],
    [L.rSpring + 0.014 * S, L.springBotY + 0.006 * S],
    [L.rSpring - 0.004 * S, L.springBotY + 0.014 * S],
    [0, L.springBotY + 0.014 * S]
  ], lodSeg(18, 12));
  const lowerSeatMesh = markNamedPart(makeMesh('pogo_lower_spring_seat', lowerSeatGeo, matMetalTrim));
  animGroup.add(lowerSeatMesh);
  lowerSeatGeo.dispose();

  const bumpStopGeo = makeLatheProfile([
    [0, L.springBotY + 0.010 * S],
    [L.rShaft * 1.65, L.springBotY + 0.010 * S],
    [L.rShaft * 1.72, L.springBotY + 0.024 * S],
    [L.rShaft * 1.52, L.springBotY + 0.038 * S],
    [0, L.springBotY + 0.038 * S]
  ], lodSeg(14, 10));
  const bumpStopMesh = makeMesh('pogo_spring_bump_stop', bumpStopGeo, matRubber);
  animGroup.add(bumpStopMesh);
  bumpStopGeo.dispose();

  const coilPts = [];
  const coilTurns = 7.25;
  const coilSteps = lodSeg(84, 52);
  const coilY0 = L.springBotY + 0.006 * S;
  const coilY1 = L.springTopCurY - 0.006 * S;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * Math.PI * 2 * coilTurns;
    const endPinch = (t < 0.07 || t > 0.93) ? 0.94 : 1.0;
    const rad = L.rSpring * endPinch;
    coilPts.push([Math.cos(ang) * rad, coilY0 + (coilY1 - coilY0) * t, Math.sin(ang) * rad]);
  }
  const springGeo = makeTaperedTube(coilPts, L.rSpringWire, {
    tubularSeg: coilSteps,
    radialSeg: lodSeg(8, 6),
    capEnds: true
  });
  const springMesh = markNamedPart(makeMesh('pogo_coil_spring', springGeo, matSpring));
  animGroup.add(springMesh);
  springGeo.dispose();

  // ---- 2. Upper Sliding Frame Rig (plunger_slide_pivot -> plunger_slide_offset) ----
  const slidePivot = markNamedPart(mountPivotAtLocal('plunger_slide_pivot', animGroup, [0, L.springTopRestY, 0], {
    role: 'pogo_bounce_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, -1, 0],
    limitsMeters: { y: [-L.maxCompression, 0] },
    defaultOpenRatio: compression
  }));
  const slideOffset = makeOffsetGroup(slidePivot, 'plunger_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, -L.compDrop, 0]
  });

  const toSlideY = (worldRestY) => worldRestY - L.springTopRestY;

  const upperSeatGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rSpring + 0.014 * S, -0.012 * S],
    [L.rSpring + 0.016 * S, 0.006 * S],
    [L.rBarrel * 1.12, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  const upperSeatMesh = markNamedPart(makeMesh('pogo_upper_spring_collar', upperSeatGeo, matMetalTrim));
  slideOffset.add(upperSeatMesh);
  upperSeatGeo.dispose();

  // Footrest bridge & pedals
  const footLocalY = toSlideY(L.footrestY);
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.056 * S, L.footD * 1.06, 0.012 * S, 2, L.smoothness));
  const bridgeMesh = markNamedPart(makeMesh('pogo_footrest_bridge', bridgeGeo, matDarkTrim));
  bridgeMesh.position.set(0, footLocalY, 0);
  slideOffset.add(bridgeMesh);
  bridgeGeo.dispose();

  const pedalLen = L.footHalfW - 0.036 * S;
  const pedalPts = [
    [-pedalLen * 0.5, -L.footD * 0.44],
    [pedalLen * 0.5, -L.footD * 0.38],
    [pedalLen * 0.5, L.footD * 0.38],
    [-pedalLen * 0.5, L.footD * 0.44]
  ];
  const pedalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pedalPts, L.footH, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const gripPadGeo = makeRoundedBox(pedalLen * 0.78, 0.010 * S, L.footD * 0.72, 0.003 * S, 1, 2.4);
  const treadRibGeo = makeRoundedBox(0.011 * S, 0.006 * S, L.footD * 0.62, 0.002 * S, 1, 2.2);
  const pedalCapGeo = makeLatheProfile([
    [0, 0],
    [L.footH * 0.62, 0],
    [L.footH * 0.58, 0.014 * S],
    [L.footH * 0.36, 0.022 * S],
    [0, 0.024 * S]
  ], lodSeg(12, 8));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pedalCenterX = sx * (0.044 * S + pedalLen * 0.5);
    const pedal = markNamedPart(makeMesh(`pogo_footpeg_${sideTag}`, pedalGeo, matMetalTrim));
    pedal.position.set(pedalCenterX, footLocalY, 0);
    if (sx < 0) pedal.rotation.y = Math.PI;
    slideOffset.add(pedal);

    const pad = makeMesh(`pogo_footpeg_grip_${sideTag}`, gripPadGeo, matRubber);
    pad.position.set(pedalCenterX + sx * 0.006 * S, footLocalY + L.footH * 0.5 + 0.005 * S, 0);
    slideOffset.add(pad);

    for (const [rIdx, rOff] of [[1, -0.028 * S], [2, 0], [3, 0.028 * S]]) {
      const rib = makeMesh(`pogo_tread_rib_${sideTag}_${rIdx}`, treadRibGeo, matDarkTrim);
      rib.position.set(pedalCenterX + sx * 0.006 * S + rOff, footLocalY + L.footH * 0.5 + 0.011 * S, 0);
      slideOffset.add(rib);
    }

    const endCap = makeMesh(`pogo_footpeg_endcap_${sideTag}`, pedalCapGeo, matPrimary);
    endCap.position.set(sx * (L.footHalfW + 0.006 * S), footLocalY, 0);
    endCap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    slideOffset.add(endCap);

    makeStrutBetween(
      `pogo_footrest_brace_${sideTag}`,
      [sx * (L.rBarrel * 0.72), 0.004 * S, 0],
      [sx * (L.footHalfW * 0.72), footLocalY - L.footH * 0.32, 0],
      [0.008 * S, 0.007 * S],
      matSteel,
      { embed: 0.012 * S, radialSeg: 8, parent: slideOffset }
    );
  }
  pedalGeo.dispose();
  gripPadGeo.dispose();
  treadRibGeo.dispose();
  pedalCapGeo.dispose();

  // Main barrel housing
  const barrelY0 = toSlideY(L.barrelBotY);
  const barrelY1 = barrelY0 + L.barrelH;
  const barrelGeo = makeLatheProfile([
    [0, barrelY0 - 0.012 * S],
    [L.rBarrel * 0.90, barrelY0 - 0.012 * S],
    [L.rBarrel * 1.04, barrelY0 + 0.018 * S],
    [L.rBarrel, barrelY0 + L.barrelH * 0.35],
    [L.rBarrel * 0.94, barrelY0 + L.barrelH * 0.50],
    [L.rBarrel * 1.02, barrelY0 + L.barrelH * 0.72],
    [L.rBarrel * 0.98, barrelY1 - 0.016 * S],
    [L.rBarrel * 0.80, barrelY1 + 0.004 * S],
    [0, barrelY1 + 0.004 * S]
  ], lodSeg(20, 14));
  const barrelMesh = markNamedPart(makeMesh('pogo_main_barrel', barrelGeo, matPrimary));
  slideOffset.add(barrelMesh);
  barrelGeo.dispose();

  const bandGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rBarrel * 1.12, -0.014 * S],
    [L.rBarrel * 1.16, 0],
    [L.rBarrel * 1.12, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(18, 12));
  const botBand = makeMesh('pogo_barrel_band_bot', bandGeo, matMetalTrim);
  botBand.position.set(0, barrelY0 + 0.038 * S, 0);
  slideOffset.add(botBand);

  const topBand = makeMesh('pogo_barrel_band_top', bandGeo, matMetalTrim);
  topBand.position.set(0, barrelY1 - 0.036 * S, 0);
  slideOffset.add(topBand);
  bandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [rIdx, ry] of [[1, barrelY0 + 0.038 * S], [2, barrelY1 - 0.036 * S]]) {
    for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
      const riv = makeMesh(`pogo_barrel_rivet_${rIdx}_${fTag}`, rivetGeo, matSteel);
      riv.position.set(0, ry, sz * (L.rBarrel * 1.15));
      slideOffset.add(riv);
    }
  }
  rivetGeo.dispose();

  // Front & rear badge plates with decals
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.118 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const frontPlate = markNamedPart(makeMesh('pogo_front_badge_plate', frontPlateGeo, matDarkTrim));
  frontPlate.position.set(0, barrelY0 + L.barrelH * 0.50, L.rBarrel * 0.94);
  slideOffset.add(frontPlate);
  frontPlateGeo.dispose();

  mountSurfaceDecal('pogo_front_logo_decal', frontPlate, matFrontBadge, [0.048 * S, 0.104 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: slideOffset
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('pogo_rear_spec_plate', rearPlateGeo, matDarkTrim));
  rearPlate.position.set(0, barrelY0 + L.barrelH * 0.50, -L.rBarrel * 0.94);
  slideOffset.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('pogo_rear_spec_decal', rearPlate, matRearSpec, [0.044 * S, 0.056 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: slideOffset
  });

  // Optional Structure 1: Twin Side Turbo-Fin Booster Pods
  if (hasSideBoosters) {
    const podPts = [
      [-0.022 * S, -0.088 * S],
      [0.026 * S, -0.056 * S],
      [0.032 * S, 0.042 * S],
      [0.012 * S, 0.094 * S],
      [-0.022 * S, 0.072 * S]
    ];
    const podGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(podPts, 0.028 * S, 0.005 * S, {
      axis: 'z',
      cornerRadius: 0.007 * S,
      bevelSegments: 2
    }));
    const podGlowGeo = makeRoundedBox(0.014 * S, 0.082 * S, 0.014 * S, 0.004 * S, 1, 2.2);
    const podClampGeo = makeRoundedBox(0.032 * S, 0.018 * S, 0.036 * S, 0.004 * S, 1, 2.4);
    const podCenterY = barrelY0 + L.barrelH * 0.50;

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const pod = markNamedPart(makeMesh(`pogo_booster_pod_${sideTag}`, podGeo, matMetalTrim));
      pod.position.set(sx * (L.rBarrel + 0.020 * S), podCenterY, 0);
      if (sx < 0) pod.rotation.y = Math.PI;
      slideOffset.add(pod);

      const glowStrip = makeMesh(`pogo_booster_glow_${sideTag}`, podGlowGeo, matEmissive, false);
      glowStrip.position.set(sx * (L.rBarrel + 0.036 * S), podCenterY - 0.006 * S, 0);
      slideOffset.add(glowStrip);

      for (const [cIdx, cy] of [[1, -0.052 * S], [2, 0.052 * S]]) {
        const clampMesh = makeMesh(`pogo_booster_clamp_${sideTag}_${cIdx}`, podClampGeo, matDarkTrim);
        clampMesh.position.set(sx * (L.rBarrel + 0.004 * S), podCenterY + cy, 0);
        slideOffset.add(clampMesh);
      }
    }
    podGeo.dispose();
    podGlowGeo.dispose();
    podClampGeo.dispose();
  }

  // Quick-release collar + asymmetric lever + upper stem
  const collarGeo = makeLatheProfile([
    [0, barrelY1 - 0.006 * S],
    [L.rBarrel * 0.92, barrelY1 - 0.006 * S],
    [L.rBarrel * 0.96, barrelY1 + 0.022 * S],
    [L.rStem * 1.32, barrelY1 + 0.038 * S],
    [0, barrelY1 + 0.038 * S]
  ], lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('pogo_stem_collar', collarGeo, matDarkTrim));
  slideOffset.add(collarMesh);
  collarGeo.dispose();

  const qrLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.015 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const qrLever = markNamedPart(makeMesh('pogo_qr_lever', qrLeverGeo, matMetalTrim));
  qrLever.position.set(L.rBarrel * 0.98 + 0.016 * S, barrelY1 + 0.012 * S, 0.008 * S);
  qrLever.rotation.z = -0.18;
  slideOffset.add(qrLever);
  qrLeverGeo.dispose();

  const barLocalY = toSlideY(L.barY);
  const stemGeo = makeLatheProfile([
    [0, barrelY1 + 0.018 * S],
    [L.rStem * 1.06, barrelY1 + 0.018 * S],
    [L.rStem, barLocalY - 0.008 * S],
    [0, barLocalY - 0.008 * S]
  ], lodSeg(16, 10));
  const stemMesh = markNamedPart(makeMesh('pogo_upper_stem', stemGeo, matSteel));
  slideOffset.add(stemMesh);
  stemGeo.dispose();

  // T-clamp + swept handlebar + ergonomic rubber grips
  const tClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.054 * S, 0.012 * S, 2, L.smoothness));
  const tClampMesh = markNamedPart(makeMesh('pogo_t_clamp', tClampGeo, matDarkTrim));
  tClampMesh.position.set(0, barLocalY, 0);
  slideOffset.add(tClampMesh);
  tClampGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.010 * S, 6);
  for (const [bIdx, bx] of [[1, -0.024 * S], [2, 0.024 * S]]) {
    for (const [fTag, sz] of [['f', 1], ['b', -1]]) {
      const bolt = makeMesh(`pogo_stem_bolt_${bIdx}_${fTag}`, boltGeo, matMetalTrim);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(bx, barLocalY, sz * 0.027 * S);
      slideOffset.add(bolt);
    }
  }
  boltGeo.dispose();

  const barPts = [
    [-L.barHalfW, barLocalY + 0.016 * S, -0.016 * S],
    [-L.barHalfW * 0.45, barLocalY + 0.005 * S, -0.004 * S],
    [0, barLocalY, 0],
    [L.barHalfW * 0.45, barLocalY + 0.005 * S, -0.004 * S],
    [L.barHalfW, barLocalY + 0.016 * S, -0.016 * S]
  ];
  const barGeo = makeTaperedTube(barPts, L.rBar, {
    tubularSeg: lodSeg(24, 16),
    radialSeg: lodSeg(12, 8),
    capEnds: true
  });
  const barMesh = markNamedPart(makeMesh('pogo_handlebar_tube', barGeo, matPrimary));
  slideOffset.add(barMesh);
  barGeo.dispose();

  const gripLen = 0.112 * S;
  const gripGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 1.24, 0],
    [L.rGrip * 1.24, 0.012 * S],
    [L.rGrip * 0.96, 0.018 * S],
    [L.rGrip * 1.06, gripLen * 0.35],
    [L.rGrip * 1.08, gripLen * 0.65],
    [L.rGrip * 0.96, gripLen * 0.92],
    [L.rGrip * 1.04, gripLen],
    [0, gripLen]
  ], lodSeg(16, 10));
  const barEndGeo = makeLatheProfile([
    [0, 0],
    [L.rGrip * 0.98, 0],
    [L.rGrip * 0.92, 0.014 * S],
    [L.rGrip * 0.65, 0.022 * S],
    [0, 0.024 * S]
  ], lodSeg(12, 8));
  const barRingGeo = new THREE.TorusGeometry(L.rGrip * 0.86, 0.004 * S, 6, 14);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const gripStartX = sx * (L.barHalfW - gripLen + 0.010 * S);
    const gripMesh = markNamedPart(makeMesh(`pogo_grip_${sideTag}`, gripGeo, matRubber));
    gripMesh.position.set(gripStartX, barLocalY + 0.008 * S, -0.007 * S);
    gripMesh.rotation.set(0, sx > 0 ? 0.08 : -0.08, sx > 0 ? -Math.PI * 0.5 + 0.08 : Math.PI * 0.5 - 0.08);
    slideOffset.add(gripMesh);

    const endPlug = makeMesh(`pogo_bar_end_${sideTag}`, barEndGeo, matMetalTrim);
    endPlug.position.set(sx * (L.barHalfW + 0.008 * S), barLocalY + 0.017 * S, -0.016 * S);
    endPlug.rotation.set(0, sx > 0 ? 0.08 : -0.08, sx > 0 ? -Math.PI * 0.5 + 0.08 : Math.PI * 0.5 - 0.08);
    slideOffset.add(endPlug);

    const endGlow = makeMesh(`pogo_bar_glow_${sideTag}`, barRingGeo, matEmissive, false);
    endGlow.position.set(sx * (L.barHalfW + 0.012 * S), barLocalY + 0.017 * S, -0.016 * S);
    endGlow.rotation.y = Math.PI * 0.5;
    slideOffset.add(endGlow);
  }
  gripGeo.dispose();
  barEndGeo.dispose();
  barRingGeo.dispose();

  // Optional Structure 2: Handlebar Digital Bounce Counter Pod
  if (hasBounceCounter) {
    const counterGroup = makeGroup('pogo_bounce_counter_group');
    counterGroup.position.set(0, barLocalY + 0.044 * S, 0.016 * S);
    counterGroup.rotation.x = -0.32;
    slideOffset.add(counterGroup);

    const counterMountGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.028 * S, 0.005 * S, 1, 2.4);
    const counterMount = makeMesh('pogo_counter_bracket', counterMountGeo, matSteel);
    counterMount.position.set(0, -0.020 * S, -0.008 * S);
    counterGroup.add(counterMount);
    counterMountGeo.dispose();

    const counterW = 0.118 * S;
    const counterH = 0.068 * S;
    const counterD = 0.036 * S;
    const counterGeo = makeRecessedPanel(counterW, counterH, counterD, 0.010 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
    const counterMesh = markNamedPart(makeMesh('pogo_counter_housing', counterGeo, matDarkTrim));
    counterGroup.add(counterMesh);
    counterGeo.dispose();

    mountSurfaceDecal('pogo_counter_screen', counterMesh, matCounterScreen, [counterW - 0.022 * S, counterH - 0.022 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.008 * S,
      surfaceOffset: 0.003 * S,
      parent: counterGroup
    });

    const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (const [lTag, lx] of [['l', -counterW * 0.36], ['r', counterW * 0.36]]) {
      const led = makeMesh(`pogo_counter_led_${lTag}`, ledGeo, matEmissive, false);
      led.position.set(lx, counterH * 0.5 + 0.002 * S, 0);
      counterGroup.add(led);
    }
    ledGeo.dispose();
  }

  // ---- 3. Sockets & Colliders ----
  addSocket('top_stack', slideOffset, [0, barLocalY + (hasBounceCounter ? 0.086 * S : 0.032 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('foot_l', slideOffset, [L.footHalfW * 0.62, footLocalY + L.footH * 0.5 + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik']
  });
  addSocket('foot_r', slideOffset, [-L.footHalfW * 0.62, footLocalY + L.footH * 0.5 + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik']
  });
  addSocket('bounce_fx', animGroup, [0, 0.008 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact']
  });

  addAutoCollider([tipMesh, shaftMesh, springMesh], {
    name: 'col_pogo_plunger',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(slideOffset, {
    name: 'col_pogo_frame',
    type: 'box',
    parentNode: slideOffset,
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