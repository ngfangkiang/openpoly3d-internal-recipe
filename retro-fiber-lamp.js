// Asset: retro_fiber_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted mid-century space-age chalice base with recessed controls, rear vent bay,
// spinning optical emitter core, multi-tier fiber optic spray, and optional orbital halo ring.

export const meta = {
  id: 'retro_fiber_lamp',
  name: 'Retro Fiber Optic Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'customizable_colorway'],
  sceneTags: ['lamp', 'fiber_optic', 'retro', 'lighting', 'decor', 'luminaire', 'space_age'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex of the fiber optic spray for subtle floating sparkle or status VFX',
    slot_1: 'Rear DC power port on the lower plinth for cord or dock connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'space_age_chrome',
      options: ['space_age_chrome', 'retro_amber_brass', 'cyber_prism_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spraySpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    sprayDensity: {
      type: 'select',
      group: 'structure',
      default: 'classic',
      options: ['minimal', 'classic', 'lush']
    },
    hasHaloRing: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Space-Age Chrome Lamp',
      values: { colorway: 'space_age_chrome', accentColor: '', spraySpread: 1.0, sprayDensity: 'classic', hasHaloRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Lamp',
      values: { colorway: 'retro_amber_brass', accentColor: '', spraySpread: 0.80, sprayDensity: 'minimal', hasHaloRing: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Prism Fountain',
      values: { colorway: 'cyber_prism_violet', accentColor: '', spraySpread: 1.25, sprayDensity: 'lush', hasHaloRing: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Neon Bloom',
      values: { colorway: 'cyber_prism_violet', accentColor: '#00E5FF', spraySpread: 1.05, sprayDensity: 'classic', hasHaloRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Brass Bloom',
      values: { colorway: 'retro_amber_brass', accentColor: '#FF9E2C', spraySpread: 1.15, sprayDensity: 'lush', hasHaloRing: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_lava_lamp',
    'neon_desk_sign',
    'vintage_banker_lamp',
    'plasma_globe_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['space_age_chrome', 'retro_amber_brass', 'cyber_prism_violet'], 'space_age_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spraySpread = clamp(options.spraySpread, 0.75, 1.30, 1.0);
  const sprayDensity = pick(options.sprayDensity, ['minimal', 'classic', 'lush'], 'classic');
  const hasHaloRing = options.hasHaloRing !== undefined ? Boolean(options.hasHaloRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, spraySpread, sprayDensity, hasHaloRing, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    space_age_chrome:   { body: '#E8EEF5', trim: '#39414C', hardware: '#C4D0DC', fiber: '#B8ECFF', glow: '#00E5FF', glowAlt: '#FF4F9A' },
    retro_amber_brass:  { body: '#5D4032', trim: '#2E2623', hardware: '#D9A74A', fiber: '#FFE6B8', glow: '#FF9E2C', glowAlt: '#FFD166' },
    cyber_prism_violet: { body: '#2C2740', trim: '#1C192A', hardware: '#9FA8C4', fiber: '#E2C6FF', glow: '#FF3B6B', glowAlt: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.space_age_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);
  const glowAltHex = resolveHex(accentColor, pal.glowAlt);

  const S = scaleVal;
  const footH = 0.016 * S;
  const rPlinth = 0.112 * S;
  const plinthTopY = footH + 0.030 * S;
  const rBelly = 0.098 * S;
  const bellyY = plinthTopY + 0.068 * S;
  const rWaist = 0.056 * S;
  const waistY = plinthTopY + 0.145 * S;
  const rCollar = 0.072 * S;
  const collarY = plinthTopY + 0.192 * S;
  const emitterY = collarY - 0.010 * S;
  const rCore = 0.044 * S;
  const rFoot = 0.016 * S;
  const rRivet = 0.0062 * S;
  const rKnob = 0.013 * S;
  const ctrlW = 0.088 * S;
  const ctrlH = 0.064 * S;
  const ctrlD = 0.026 * S;
  const ventW = 0.078 * S;
  const ventH = 0.054 * S;
  const ventD = 0.022 * S;
  const rearJackY = plinthTopY + 0.022 * S;
  const plumeH = 0.305 * S * (0.86 + 0.14 * spraySpread);
  const plumeR = 0.215 * S * spraySpread;
  const plumeTopY = emitterY + plumeH;
  const rTip = 0.0054 * S;
  const haloY = collarY + 0.115 * S;
  const rHalo = 0.135 * S * (0.85 + 0.15 * spraySpread);

  const L = strictLayout({
    S, footH, rPlinth, plinthTopY, rBelly, bellyY, rWaist, waistY,
    rCollar, collarY, emitterY, rCore, rFoot, rRivet, rKnob,
    ctrlW, ctrlH, ctrlD, ventW, ventH, ventD, rearJackY,
    plumeH, plumeR, plumeTopY, rTip, haloY, rHalo
  });

  const matBody = makeMat('mat_lamp_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.42,
    metalness: 0.10,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.16
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_lamp_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matFiber = makeMat('mat_lamp_fiber', 'secondary_trim', {
    color: pal.fiber,
    roughness: 0.18,
    metalness: 0.06,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.52 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.52,
    nightUseAccent: true
  });
  const matTipGlow = makeMat('mat_lamp_tip_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matCoreGlow = makeMat('mat_lamp_core_glow', 'emissive_core', {
    color: glowAltHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: glowAltHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowAltHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowAltHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.space_age_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    const gAlt = rHex(applied.accentColor, p.glowAlt);
    if (matByName.mat_lamp_body) matByName.mat_lamp_body.color.set(p.body);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_hardware) matByName.mat_lamp_hardware.color.set(p.hardware);
    if (matByName.mat_lamp_fiber) {
      matByName.mat_lamp_fiber.color.set(p.fiber);
      setDayEmissive(matByName.mat_lamp_fiber, gHex, 0.08);
      setNightEmissive(matByName.mat_lamp_fiber, gHex, 0.52);
    }
    if (matByName.mat_lamp_tip_glow) {
      matByName.mat_lamp_tip_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_tip_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_lamp_tip_glow, gHex, 1.85);
    }
    if (matByName.mat_lamp_core_glow) {
      matByName.mat_lamp_core_glow.color.set(gAlt);
      setDayEmissive(matByName.mat_lamp_core_glow, gAlt, 0.24);
      setNightEmissive(matByName.mat_lamp_core_glow, gAlt, 1.65);
    }
  });

  // 1. Rubber isolator feet & weighted stepped plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.85, L.footH * 1.15],
    [0, L.footH * 1.15]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`lamp_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rPlinth * 0.72, 0, Math.sin(ang) * L.rPlinth * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH * 0.65],
    [L.rPlinth * 0.96, L.footH * 0.65],
    [L.rPlinth, L.footH + 0.010 * S],
    [L.rPlinth * 0.98, L.plinthTopY - 0.008 * S],
    [L.rPlinth * 0.88, L.plinthTopY],
    [0, L.plinthTopY]
  ], 28));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth', plinthGeo, matTrim));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Sculpted chalice body & machined emitter collar
  const bodyGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.008 * S],
    [L.rPlinth * 0.84, L.plinthTopY - 0.008 * S],
    [L.rBelly * 0.96, L.plinthTopY + 0.026 * S],
    [L.rBelly, L.bellyY],
    [L.rBelly * 0.84, L.bellyY + 0.042 * S],
    [L.rWaist, L.waistY],
    [L.rWaist * 1.06, L.waistY + 0.022 * S],
    [L.rCollar * 0.98, L.collarY - 0.012 * S],
    [L.rCollar, L.collarY],
    [L.rCollar * 0.78, L.collarY],
    [L.rCore * 1.12, L.emitterY - 0.016 * S],
    [0, L.emitterY - 0.016 * S]
  ], 32);
  const bodyMesh = markNamedPart(makeMesh('lamp_chalice_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const collarRingGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCollar * 0.94, 0.011 * S, 10, 28));
  const collarRing = markNamedPart(makeMesh('lamp_emitter_collar', collarRingGeo, matHardware));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.collarY - 0.002 * S, 0);
  animGroup.add(collarRing);
  collarRingGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rWaist + 0.004 * S, 0.0065 * S, 8, 24));
  const waistBand = makeMesh('lamp_waist_ring', waistBandGeo, matHardware);
  waistBand.rotation.x = Math.PI * 0.5;
  waistBand.position.set(0, L.waistY, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`lamp_collar_rivet_${i + 1}`, rivetGeo, matHardware);
    rv.position.set(Math.cos(a) * L.rCollar * 0.96, L.collarY + 0.004 * S, Math.sin(a) * L.rCollar * 0.96);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 3. Front recessed control bezel (+Z), decal gauge, rotary dimmer & power LED
  const ctrlGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.010 * S, 0.008 * S, 0.005 * S, { upAxis: '+z' });
  const ctrlMesh = markNamedPart(makeMesh('lamp_control_panel', ctrlGeo, matTrim));
  ctrlMesh.position.set(0, L.bellyY, L.rBelly * 0.88);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_lamp_dial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#52C4E8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8F4FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTIC-77', w * 0.5, h * 0.36, w - 28);
    const barColors = ['#00E5FF', '#7B61FF', '#FF3B6B', '#FF9E2C', '#4CE0B3'];
    for (let i = 0; i < barColors.length; i++) {
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(24 + i * 42, h * 0.62, 32, 16);
    }
  }, {
    width: 256,
    height: 112,
    transparent: false,
    roughness: 0.24,
    metalness: 0.12,
    dayEmissive: '#224455',
    dayEmissiveIntensity: 0.14,
    nightEmissive: '#66E8FF',
    nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('lamp_ctrl_decal', ctrlMesh, matDialDecal, [L.ctrlW * 0.74, L.ctrlH * 0.42], {
    face: '+z',
    offsetUV: [0, 0.011 * S],
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob, 0],
    [L.rKnob, 0.012 * S],
    [L.rKnob * 0.84, 0.016 * S],
    [0, 0.016 * S]
  ], 14));
  const dimmerKnob = markNamedPart(makeMesh('lamp_dimmer_knob', knobGeo, matHardware));
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerKnob.position.set(L.ctrlW * 0.22, L.bellyY - 0.016 * S, L.rBelly * 0.88 + L.ctrlD * 0.38);
  animGroup.add(dimmerKnob);
  knobGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const powerLed = makeMesh('lamp_power_led', ledGeo, matTipGlow, false);
  powerLed.position.set(-L.ctrlW * 0.24, L.bellyY - 0.016 * S, L.rBelly * 0.88 + L.ctrlD * 0.46);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // 4. Rear heat-sink vent bay (-Z) & DC power port for 360-degree polish
  const ventGeo = makeRecessedPanel(L.ventW, L.ventH, L.ventD, 0.009 * S, 0.009 * S, 0.004 * S, { upAxis: '-z' });
  const ventMesh = markNamedPart(makeMesh('lamp_rear_vent_bay', ventGeo, matTrim));
  ventMesh.position.set(0, L.bellyY, -L.rBelly * 0.88);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ventW * 0.72, 0.0055 * S, 0.008 * S, 0.0018 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`lamp_rear_louver_${i + 1}`, louverGeo, matHardware);
    slat.position.set(0, L.bellyY + (i - 1) * 0.012 * S, -L.rBelly * 0.88 - L.ventD * 0.28);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.008 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const powerJack = makeMesh('lamp_power_jack', jackGeo, matRubber);
  powerJack.rotation.x = -Math.PI * 0.5;
  powerJack.position.set(0, L.rearJackY, -L.rPlinth * 0.84);
  animGroup.add(powerJack);
  jackGeo.dispose();

  // 5. Spinning optical color-wheel core (core_pivot) & clear Fresnel dome
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.emitterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y' }
  }));

  const coreBaseGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCore * 0.96, -0.014 * S],
    [L.rCore, 0.008 * S],
    [L.rCore * 0.72, 0.022 * S],
    [0, 0.026 * S]
  ], 18);
  const coreBaseMesh = makeMesh('lamp_emitter_core', coreBaseGeo, matCoreGlow, false);
  corePivot.add(coreBaseMesh);
  coreBaseGeo.dispose();

  const prismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const prism = makeMesh(`lamp_color_prism_${i + 1}`, prismGeo, i % 2 === 0 ? matTipGlow : matCoreGlow, false);
    prism.position.set(Math.cos(a) * L.rCore * 0.62, 0.010 * S, Math.sin(a) * L.rCore * 0.62);
    prism.rotation.set(0.35, a, 0.25);
    corePivot.add(prism);
  }
  prismGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rCore * 1.06, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const glassDome = markNamedPart(makeMesh('lamp_fresnel_dome', domeGeo, matGlass, false));
  glassDome.position.set(0, L.emitterY + 0.002 * S, 0);
  animGroup.add(glassDome);
  domeGeo.dispose();

  // 6. Multi-tier blooming fiber optic spray + glowing tip constellation
  const DENSITY_TIERS = {
    minimal: [
      { count: 10, rFactor: 0.44, hFactor: 1.00, rStartFrac: 0.24, archLift: 0.22 },
      { count: 16, rFactor: 0.88, hFactor: 0.78, rStartFrac: 0.52, archLift: 0.30 }
    ],
    classic: [
      { count: 12, rFactor: 0.40, hFactor: 1.00, rStartFrac: 0.22, archLift: 0.20 },
      { count: 20, rFactor: 0.76, hFactor: 0.86, rStartFrac: 0.44, archLift: 0.28 },
      { count: 18, rFactor: 1.04, hFactor: 0.62, rStartFrac: 0.64, archLift: 0.34 }
    ],
    lush: [
      { count: 14, rFactor: 0.36, hFactor: 1.02, rStartFrac: 0.20, archLift: 0.18 },
      { count: 26, rFactor: 0.72, hFactor: 0.88, rStartFrac: 0.42, archLift: 0.28 },
      { count: 28, rFactor: 1.08, hFactor: 0.60, rStartFrac: 0.66, archLift: 0.36 }
    ]
  };
  const tiers = DENSITY_TIERS[sprayDensity] || DENSITY_TIERS.classic;
  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rTip, 0)));

  let strandIdx = 0;
  for (let tIdx = 0; tIdx < tiers.length; tIdx++) {
    const tier = tiers[tIdx];
    const phaseShift = tIdx * 0.52;
    for (let i = 0; i < tier.count; i++) {
      strandIdx += 1;
      const jitterAng = (rand() - 0.5) * 0.11;
      const jitterH = 1.0 + (rand() - 0.5) * 0.10;
      const jitterR = 1.0 + (rand() - 0.5) * 0.08;
      const a = (i / tier.count) * Math.PI * 2 + phaseShift + jitterAng;
      const ca = Math.cos(a);
      const sa = Math.sin(a);

      const r0 = L.rCore * tier.rStartFrac;
      const rEnd = L.plumeR * tier.rFactor * jitterR;
      const hEnd = L.plumeH * tier.hFactor * jitterH;
      const y0 = L.emitterY - 0.010 * S;
      const yPeak = L.emitterY + hEnd * (1.0 + tier.archLift * 0.28);

      const pts = [
        [ca * r0, y0, sa * r0],
        [ca * (r0 + rEnd * 0.14), L.emitterY + hEnd * 0.34, sa * (r0 + rEnd * 0.14)],
        [ca * (r0 + rEnd * 0.46), L.emitterY + hEnd * 0.78, sa * (r0 + rEnd * 0.46)],
        [ca * (r0 + rEnd * 0.78), yPeak, sa * (r0 + rEnd * 0.78)],
        [ca * rEnd, L.emitterY + hEnd, sa * rEnd]
      ];
      const fGeo = makeTaperedTube(
        pts,
        [0.0034 * S, 0.0026 * S, 0.0020 * S, 0.0015 * S],
        { tubularSeg: 9, radialSeg: 5 }
      );
      const fMesh = makeMesh(`lamp_fiber_${strandIdx}`, fGeo, matFiber, false);
      animGroup.add(fMesh);
      fGeo.dispose();

      const tipMat = (strandIdx % 3 === 0) ? matCoreGlow : matTipGlow;
      const tipMesh = makeMesh(`lamp_fiber_tip_${strandIdx}`, tipGeo, tipMat, false);
      tipMesh.position.set(pts[4][0], pts[4][1], pts[4][2]);
      tipMesh.rotation.set(a * 0.4, a, 0.3);
      animGroup.add(tipMesh);
    }
  }
  tipGeo.dispose();

  // 7. Optional space-age orbital halo ring + twin structural struts
  if (hasHaloRing) {
    const haloGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rHalo, 0.0072 * S, 10, 36));
    const haloMesh = markNamedPart(makeMesh('lamp_orbital_halo', haloGeo, matHardware));
    haloMesh.position.set(0, L.haloY, 0);
    haloMesh.rotation.set(Math.PI * 0.5 + 0.22, 0, 0);
    animGroup.add(haloMesh);
    haloGeo.dispose();

    const clampGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pBase = [sx * L.rCollar * 0.90, L.collarY - 0.008 * S, 0];
      const pRing = [sx * L.rHalo, L.haloY, 0];
      makeStrutBetween(`lamp_halo_strut_${tag}`, pBase, pRing, [0.0055 * S, 0.0045 * S], matHardware, {
        embed: 0.014 * S,
        radialSeg: 8,
        parent: animGroup
      });
      const clampNode = makeMesh(`lamp_halo_clamp_${tag}`, clampGeo, matHardware);
      clampNode.position.set(pRing[0], pRing[1], pRing[2]);
      animGroup.add(clampNode);
    }
    clampGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plumeTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [0, L.rearJackY, -L.rPlinth * 0.92], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([plinthMesh, bodyMesh, collarRing], {
    name: 'col_lamp_base',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_lamp_envelope',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}