// Asset: rocker_pedal | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted die-cast expression/control rocker pedal with hinged treadle, rack-and-pinion linkage, TRS jacks, and optional safety guard.

export const meta = {
  id: 'rocker_pedal',
  name: 'Rocker Pedal',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'foot_operated', 'customizable_colorway'],
  sceneTags: ['pedal', 'rocker', 'retro_tech', 'studio', 'trigger', 'industrial', 'audio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of hinged rocker treadle for foot IK target or small prop placement',
    interior_socket: 'Inside recessed chassis linkage bay for status VFX or sensor module',
    slot_1: 'Left-side 1/4-inch TRS input jack port for audio or control cable connection',
    slot_2: 'Right-side 1/4-inch TRS output jack port for audio or control cable connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'vintage_chrome', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedalLength: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.40,
      step: 0.02
    },
    hasSafetyGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    rockAngle: {
      type: 'number',
      group: 'state',
      default: 0.2,
      min: -1.0,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Pedal',
      values: { colorway: 'studio_graphite', accentColor: '', pedalLength: 0.32, hasSafetyGuard: true, rockAngle: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Wah',
      values: { colorway: 'vintage_chrome', accentColor: '', pedalLength: 0.26, hasSafetyGuard: false, rockAngle: -0.6, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Hazard Rocker',
      values: { colorway: 'hazard_amber', accentColor: '', pedalLength: 0.40, hasSafetyGuard: true, rockAngle: 0.8, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Stage Neon Expression',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', pedalLength: 0.34, hasSafetyGuard: true, rockAngle: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Vintage Treadle',
      values: { colorway: 'vintage_chrome', accentColor: '#FF3B6B', pedalLength: 0.36, hasSafetyGuard: false, rockAngle: -0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'analog_synth_console',
    'studio_patch_cable_coil',
    'vintage_tube_amplifier',
    'industrial_footswitch_dual'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'vintage_chrome', 'hazard_amber'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedalLength = clamp(options.pedalLength, 0.26, 0.40, 0.32);
  const hasSafetyGuard = options.hasSafetyGuard !== undefined ? Boolean(options.hasSafetyGuard) : true;
  const rockAngle = clamp(options.rockAngle, -1.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedalLength, hasSafetyGuard, rockAngle, nightMode, scale: scaleVal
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
    studio_graphite: { body: '#3A414A', trim: '#7A828E', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#262A30', led: '#00E5FF', stripe: '#E85D4A' },
    vintage_chrome:  { body: '#525964', trim: '#C6D0DC', metal: '#D4DEE8', brass: '#D9A74A', rubber: '#2B2F36', led: '#FF9E2C', stripe: '#2F6FD6' },
    hazard_amber:    { body: '#D98E2B', trim: '#3A414A', metal: '#B8C4D0', brass: '#E6B84C', rubber: '#23272C', led: '#FF3B6B', stripe: '#23272C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = 0.165 * S;
  const baseD = (pedalLength * 0.94) * S;
  const baseH = 0.052 * S;
  const footH = 0.015 * S;
  const deckTopY = footH + baseH;
  const trunnionH = 0.068 * S;
  const axleY = deckTopY + trunnionH;
  const axleZ = -0.012 * S;
  const treadleLen = pedalLength * S;
  const treadleW = 0.118 * S;
  const treadleH = 0.028 * S;
  const rAxle = 0.011 * S;
  const rFoot = 0.018 * S;
  const rJack = 0.013 * S;
  const rKnob = 0.020 * S;
  const rBolt = 0.0065 * S;
  const rLed = 0.0065 * S;
  const rGuard = 0.0075 * S;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, deckTopY, trunnionH, axleY, axleZ,
    treadleLen, treadleW, treadleH, rAxle, rFoot, rJack, rKnob, rBolt, rLed, rGuard,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_pedal_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pedal_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.80
  });
  const matMetal = makeMat('mat_pedal_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pedal_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_pedal_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKnob = makeMat('mat_pedal_knob', 'metal_hardware', {
    color: '#2E333B', roughness: 0.42, metalness: 0.35,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_pedal_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_pedal_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_pedal_body) matByName.mat_pedal_body.color.set(p.body);
    if (matByName.mat_pedal_trim) matByName.mat_pedal_trim.color.set(p.trim);
    if (matByName.mat_pedal_metal) matByName.mat_pedal_metal.color.set(p.metal);
    if (matByName.mat_pedal_brass) matByName.mat_pedal_brass.color.set(p.brass);
    if (matByName.mat_pedal_rubber) matByName.mat_pedal_rubber.color.set(p.rubber);
    if (matByName.mat_pedal_led) {
      matByName.mat_pedal_led.color.set(eHex);
      setDayEmissive(matByName.mat_pedal_led, eHex, 0.28);
      setNightEmissive(matByName.mat_pedal_led, eHex, 1.45);
    }
  });

  // 1. Primary Die-Cast Base Plinth & Recessed Linkage Bay
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW, L.baseH, L.baseD, 0.012 * S,
    { segments: 2, smoothness: L.smoothness, taper: 0.94, taperAnchor: 'bottom' }
  ));
  const baseMesh = markNamedPart(makeMesh('pedal_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const bayW = L.baseW * 0.54;
  const bayD = L.baseD * 0.56;
  const bayH = 0.022 * S;
  const bayGeo = makeRecessedPanel(bayW, bayH, bayD, 0.012 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('pedal_linkage_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.deckTopY + 0.004 * S, L.axleZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // 4 Rubber Isolator Feet (watertight lathe)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.25],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pedal_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.024 * S), 0, sz * (L.baseD * 0.5 - 0.028 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Twin Sculpted Side Trunnion Cheeks & Full-Width Fulcrum Axle
  const trunnionPts = [
    [-0.044 * S, 0],
    [0.044 * S, 0],
    [0.026 * S, L.trunnionH + 0.018 * S],
    [-0.026 * S, L.trunnionH + 0.018 * S]
  ];
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trunnionPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const trunnionX = L.treadleW * 0.5 + 0.015 * S;
  for (const sx of [-1, 1]) {
    const trunnion = markNamedPart(makeMesh(`pedal_trunnion_${sx > 0 ? 'l' : 'r'}`, trunnionGeo, matTrim));
    trunnion.position.set(sx * trunnionX, L.deckTopY - 0.008 * S, L.axleZ);
    animGroup.add(trunnion);
  }
  trunnionGeo.dispose();

  const axleSpanX = trunnionX + 0.016 * S;
  const axleShaft = markNamedPart(makeStrutBetween(
    'pedal_fulcrum_axle',
    [-axleSpanX, L.axleY, L.axleZ],
    [axleSpanX, L.axleY, L.axleZ],
    L.rAxle,
    matMetal,
    { radialSeg: 12, parent: animGroup }
  ));
  void axleShaft;

  const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAxle * 1.65, 0],
    [L.rAxle * 1.65, 0.008 * S],
    [L.rAxle * 1.35, 0.011 * S],
    [0, 0.011 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    const nut = makeMesh(`pedal_axle_nut_${sx > 0 ? 'l' : 'r'}`, nutGeo, matBrass);
    nut.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    nut.position.set(sx * (trunnionX + 0.009 * S), L.axleY, L.axleZ);
    animGroup.add(nut);
  }
  nutGeo.dispose();

  // Internal Brass Pinion Gear & Return Coil Spring inside Linkage Bay
  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, 0.022 * S, 0.016 * S, 0.45),
    0.016 * S, 0.002 * S,
    { axis: 'x', bevelSegments: 1 }
  ));
  const pinionMesh = markNamedPart(makeMesh('pedal_pinion_gear', pinionGeo, matBrass));
  pinionMesh.position.set(-0.016 * S, L.deckTopY + 0.024 * S, L.axleZ + 0.026 * S);
  animGroup.add(pinionMesh);
  pinionGeo.dispose();

  const springPts = [];
  const springTurns = 5;
  const springSteps = 28;
  for (let i = 0; i <= springSteps; i++) {
    const t = i / springSteps;
    const ang = t * springTurns * Math.PI * 2;
    const rSpring = 0.011 * S;
    springPts.push([
      0.018 * S + Math.cos(ang) * rSpring,
      L.deckTopY + 0.008 * S + t * 0.044 * S,
      L.axleZ - 0.024 * S + Math.sin(ang) * rSpring
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0028 * S, 24, 6, { profile: 'round', capEnds: true });
  const springMesh = makeMesh('pedal_return_spring', springGeo, matMetal);
  animGroup.add(springMesh);
  springGeo.dispose();

  // Rubber Travel Bumpers (front toe & rear heel) + 4 Corner Hex Deck Bolts
  const bumperGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.010 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 10);
  for (const [bTag, bz] of [['front', L.baseD * 0.34], ['rear', -L.baseD * 0.36]]) {
    const bumper = makeMesh(`pedal_bumper_${bTag}`, bumperGeo, matRubber);
    bumper.position.set(0, L.deckTopY - 0.002 * S, bz);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0],
    [L.rBolt, 0],
    [L.rBolt, 0.004 * S],
    [L.rBolt * 0.6, 0.0065 * S],
    [0, 0.0065 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pedal_deck_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.38), L.deckTopY - 0.001 * S, sz * (L.baseD * 0.41));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 3. Side 1/4" TRS Input/Output Jacks, Rear 9V DC Barrel Jack & Side Calibration Dial
  const jackGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rJack * 1.25, 0],
    [L.rJack * 1.25, 0.008 * S],
    [L.rJack * 0.92, 0.009 * S],
    [L.rJack * 0.92, 0.019 * S],
    [L.rJack * 0.52, 0.019 * S],
    [L.rJack * 0.52, 0.011 * S],
    [0, 0.011 * S]
  ], 12));
  const jackY = L.footH + L.baseH * 0.52;
  const jackZ = L.baseD * 0.22;
  for (const [jTag, sx] of [['in_l', 1], ['out_r', -1]]) {
    const jack = markNamedPart(makeMesh(`pedal_trs_jack_${jTag}`, jackGeo, matMetal));
    jack.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    jack.position.set(sx * (L.baseW * 0.5 - 0.004 * S), jackY, jackZ);
    animGroup.add(jack);
  }
  jackGeo.dispose();

  // Rear 9V DC Power Jack & Strain-Relief Bracket (back_34 detail)
  const dcGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.006 * S, 0.014 * S],
    [0.006 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 10);
  const dcJack = markNamedPart(makeMesh('pedal_dc_power_jack', dcGeo, matRubber));
  dcJack.rotation.x = -Math.PI * 0.5;
  dcJack.position.set(-0.026 * S, jackY, -L.baseD * 0.5 + 0.004 * S);
  animGroup.add(dcJack);
  dcGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.026 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('pedal_rear_io_plate', rearPlateGeo, matTrim);
  rearPlate.position.set(0.024 * S, jackY, -L.baseD * 0.5 - 0.001 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Side Rotary Range Knob & Calibrated Circular Dial (Left Side +X)
  const dialZ = -L.baseD * 0.20;
  const dialBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rKnob * 1.18, 0],
    [L.rKnob * 1.12, 0.006 * S],
    [0, 0.006 * S]
  ], 16);
  const dialBezel = makeMesh('pedal_range_dial_bezel', dialBezelGeo, matTrim);
  dialBezel.rotation.z = -Math.PI * 0.5;
  dialBezel.position.set(L.baseW * 0.5 - 0.003 * S, jackY, dialZ);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.84, 0],
    [L.rKnob * 0.78, 0.018 * S],
    [L.rKnob * 0.66, 0.022 * S],
    [0, 0.022 * S]
  ], 14));
  const knobMesh = markNamedPart(makeMesh('pedal_range_knob', knobGeo, matKnob));
  knobMesh.rotation.z = -Math.PI * 0.5;
  knobMesh.position.set(L.baseW * 0.5 + 0.002 * S, jackY, dialZ);
  animGroup.add(knobMesh);
  knobGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_pedal_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1E232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6EDF3';
    ctx2d.lineWidth = 6;
    for (let i = 0; i < 9; i++) {
      const a = (Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.64, cy + Math.sin(a) * rad * 0.64);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.86, cy + Math.sin(a) * rad * 0.86);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('pedal_knob_cap_decal', knobMesh, matDialDecal, [L.rKnob * 1.15, L.rKnob * 1.15], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 4. Front Status LED Bar & Nameplate Decal (+Z Hero Face)
  const ledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const ledBezel = markNamedPart(makeMesh('pedal_status_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  for (const [idx, lx] of [[1, -0.024 * S], [2, 0], [3, 0.024 * S]]) {
    const led = makeMesh(`pedal_status_led_${idx}`, ledGeo, matLed, false);
    led.position.set(lx, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.009 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(0.072 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const lensMesh = makeMesh('pedal_status_lens', lensGeo, matGlass, false);
  lensMesh.position.set(0, L.footH + L.baseH * 0.62, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_pedal_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP-3D ROCKER', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('pedal_front_nameplate', baseMesh, matBadgeDecal, [0.105 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [0, -0.011 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 5. Hinged Rocker Treadle Assembly (Zeroed Rest Pose on lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'rocker_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-18, 18] },
    defaultOpenRatio: (rockAngle + 1) * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rock_offset', { rot: [rockAngle * 0.28, 0, 0] });

  // Sculpted Side-Profile Rocker Treadle Body (centered around axle with ergonomic toe/heel rise)
  const halfLen = L.treadleLen * 0.5;
  const treadleProfile = [
    [-halfLen, 0.008 * S],
    [-halfLen * 0.25, 0.002 * S],
    [halfLen * 0.25, 0.002 * S],
    [halfLen, 0.010 * S],
    [halfLen * 0.96, L.treadleH + 0.014 * S],
    [halfLen * 0.22, L.treadleH + 0.008 * S],
    [-halfLen * 0.22, L.treadleH + 0.008 * S],
    [-halfLen * 0.96, L.treadleH + 0.012 * S]
  ];
  const treadleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(treadleProfile, L.treadleW, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const treadleMesh = markNamedPart(makeMesh('pedal_treadle_body', treadleGeo, matBody));
  treadleMesh.position.set(0, 0, 0);
  leverOffset.add(treadleMesh);
  treadleGeo.dispose();

  // Lower Pivot Boss Sleeve & Sector Gear Rack (connects treadle solidly to fulcrum axle)
  const bossGeo = makeLatheProfile([
    [0, -L.treadleW * 0.44],
    [L.rAxle * 1.72, -L.treadleW * 0.44],
    [L.rAxle * 1.72, L.treadleW * 0.44],
    [0, L.treadleW * 0.44]
  ], 14);
  const bossMesh = makeMesh('pedal_treadle_boss', bossGeo, matTrim);
  bossMesh.rotation.z = Math.PI * 0.5;
  bossMesh.position.set(0, 0, 0);
  leverOffset.add(bossMesh);
  bossGeo.dispose();

  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.044 * S, 0.016 * S, 0.002 * S, 1, 2.2));
  const rackMesh = makeMesh('pedal_gear_rack', rackGeo, matBrass);
  rackMesh.position.set(-0.016 * S, -0.018 * S, 0.026 * S);
  leverOffset.add(rackMesh);
  rackGeo.dispose();

  // Contoured Non-Slip Rubber Footpad + 7 Raised Grip Ribs + Toe/Heel Chrome Caps
  const padLen = L.treadleLen * 0.84;
  const padW = L.treadleW * 0.84;
  const padGeo = makeRoundedBox(padW, 0.010 * S, padLen, 0.004 * S, { segments: 1, smoothness: 2.2 });
  const padMesh = markNamedPart(makeMesh('pedal_rubber_pad', padGeo, matRubber));
  padMesh.position.set(0, L.treadleH + 0.012 * S, 0);
  leverOffset.add(padMesh);
  padGeo.dispose();

  const ribGeo = makeRoundedBox(padW * 0.88, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 7; i++) {
    const zPos = (-0.40 + (i / 6) * 0.80) * padLen;
    const rib = makeMesh(`pedal_grip_rib_${i + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.treadleH + 0.018 * S, zPos);
    leverOffset.add(rib);
  }
  ribGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadleW * 0.90, 0.010 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  for (const [cTag, cz] of [['toe', halfLen * 0.88], ['heel', -halfLen * 0.88]]) {
    const cap = makeMesh(`pedal_${cTag}_cap`, capGeo, matMetal);
    cap.position.set(0, L.treadleH + 0.013 * S, cz);
    leverOffset.add(cap);
  }
  capGeo.dispose();

  // 6. Optional Heavy-Duty Tubular Safety Guard & Side Bumper Rails (structure toggle)
  if (hasSafetyGuard) {
    const railX = L.baseW * 0.5 + 0.010 * S;
    const railFrontZ = L.baseD * 0.5 + 0.024 * S;
    const railRearZ = -L.baseD * 0.36;
    const railLowY = L.footH + L.baseH * 0.55;
    const railTopY = L.deckTopY + 0.044 * S;

    const guardPts = [
      [-railX + 0.012 * S, railLowY, railRearZ],
      [-railX, railLowY, railRearZ + 0.02 * S],
      [-railX, railTopY, L.baseD * 0.10],
      [-railX * 0.92, railTopY, railFrontZ],
      [railX * 0.92, railTopY, railFrontZ],
      [railX, railTopY, L.baseD * 0.10],
      [railX, railLowY, railRearZ + 0.02 * S],
      [railX - 0.012 * S, railLowY, railRearZ]
    ];
    const guardGeo = makeTaperedTube(guardPts, L.rGuard, 32, 8, { profile: 'round', capEnds: true });
    const guardMesh = markNamedPart(makeMesh('pedal_safety_guard_rail', guardGeo, matMetal));
    animGroup.add(guardMesh);
    guardGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `pedal_guard_post_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.baseW * 0.45), L.deckTopY - 0.004 * S, L.baseD * 0.34],
        [sx * railX * 0.96, railTopY, L.baseD * 0.42],
        L.rGuard * 0.85,
        matTrim,
        { radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', leverOffset, [0, L.treadleH + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'character_foot_ik']
  });
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.018 * S, L.axleZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.baseW * 0.5 + 0.016 * S, jackY, jackZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.baseW * 0.5 - 0.016 * S, jackY, jackZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([baseMesh, bayMesh], {
    name: 'col_pedal_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([treadleMesh, padMesh], {
    name: 'col_pedal_treadle',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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