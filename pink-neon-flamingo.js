// Asset: pink_neon_flamingo | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Sculpted Art Deco Pink Neon Flamingo luminaire with stepped vinyl plinth, chrome standoffs & dual-state neon glow
// Zero-dependency modular recipe compiled via OpenPoly3D V1.0 Micro-Kernel

export const meta = {
  id: 'pink_neon_flamingo',
  name: 'Pink Neon Flamingo',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['neon', 'flamingo', 'lamp', 'retro', 'miami', 'synthwave', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Rear plinth deck shelf behind the flamingo for small accent props or coasters',
    slot_1: 'Front-left plinth accent slot for tiny trinkets or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'miami_pink',
      options: ['miami_pink', 'sunset_coral', 'cyber_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.85,
      max: 1.85,
      step: 0.05
    },
    hasBackingPlate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaveAccent: {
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
      label: 'Miami Pink Neon Lamp',
      values: { colorway: 'miami_pink', accentColor: '', lampHeight: 1.35, hasBackingPlate: true, hasWaveAccent: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Flamingo',
      values: { colorway: 'sunset_coral', accentColor: '', lampHeight: 0.85, hasBackingPlate: false, hasWaveAccent: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Lounge Floor Totem',
      values: { colorway: 'cyber_magenta', accentColor: '', lampHeight: 1.85, hasBackingPlate: true, hasWaveAccent: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'miami_pink', accentColor: '#FF2A85', lampHeight: 1.40, hasBackingPlate: true, hasWaveAccent: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Frame Wave Edition',
      values: { colorway: 'sunset_coral', accentColor: '#00E5FF', lampHeight: 1.20, hasBackingPlate: false, hasWaveAccent: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_neon_palm_sign',
    'art_deco_cocktail_table',
    'synthwave_jukebox_lamp',
    'tropical_tiki_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['miami_pink', 'sunset_coral', 'cyber_magenta'], 'miami_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 0.85, 1.85, 1.35);
  const hasBackingPlate = options.hasBackingPlate !== undefined ? Boolean(options.hasBackingPlate) : true;
  const hasWaveAccent = options.hasWaveAccent !== undefined ? Boolean(options.hasWaveAccent) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, hasBackingPlate, hasWaveAccent, nightMode, scale: scaleVal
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
    miami_pink:    { housing: '#2B2638', trim: '#D4A24C', chrome: '#C4D0DC', pink: '#FF3B9A', beak: '#FF9E64', wave: '#00E5FF', glass: '#FFB3DA' },
    sunset_coral:  { housing: '#33252C', trim: '#E0A858', chrome: '#CFD6DE', pink: '#FF5A79', beak: '#FFD166', wave: '#36E2C4', glass: '#FFC2CC' },
    cyber_magenta: { housing: '#1F2233', trim: '#9AA8BA', chrome: '#B8C6D6', pink: '#FF24B8', beak: '#FF6B9D', wave: '#4CE8FF', glass: '#E8A8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.miami_pink;
  const neonPinkHex = resolveHex(accentColor, pal.pink);

  const S = scaleVal;
  const H = lampHeight * S;
  const footH = 0.022 * S;
  const plinthW = 0.56 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.34 * S;
  const collarW = 0.44 * S;
  const collarH = 0.032 * S;
  const collarD = 0.22 * S;
  const plinthTopY = footH + plinthH + collarH;
  const figH = Math.max(0.62 * S, H - plinthTopY);
  const figW = figH * 0.50;
  const rTube = 0.017 * S;
  const rWave = 0.012 * S;
  const rSpine = 0.011 * S;
  const rBoot = 0.024 * S;
  const spineZ = -0.052 * S;

  const L = strictLayout({
    S, H, footH, plinthW, plinthH, plinthD, collarW, collarH, collarD,
    plinthTopY, figH, figW, rTube, rWave, rSpine, rBoot, spineZ
  });

  const matHousing = makeMat('mat_flamingo_housing', 'primary_surface', {
    color: pal.housing,
    roughness: Math.max(0.72, roleProfile.roughnessLadder.primary),
    metalness: 0.06,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_flamingo_rubber', 'secondary_trim', {
    color: '#23262E',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matTrim = makeMat('mat_flamingo_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_flamingo_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAcrylic = makeMat('mat_flamingo_acrylic', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.22,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matNeonPink = makeMat('mat_neon_pink', 'emissive_core', {
    color: neonPinkHex,
    roughness: 0.14,
    metalness: 0.06,
    emissive: neonPinkHex,
    emissiveIntensity: nightMode ? 1.55 : 0.36,
    dayEmissive: neonPinkHex,
    dayEmissiveIntensity: 0.36,
    nightEmissive: neonPinkHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matNeonBeak = makeMat('mat_neon_beak', 'emissive_core', {
    color: pal.beak,
    roughness: 0.15,
    metalness: 0.06,
    emissive: pal.beak,
    emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: pal.beak,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.beak,
    nightEmissiveIntensity: 1.35
  });
  const matNeonWave = makeMat('mat_neon_wave', 'emissive_core', {
    color: pal.wave,
    roughness: 0.14,
    metalness: 0.06,
    emissive: pal.wave,
    emissiveIntensity: nightMode ? 1.45 : 0.30,
    dayEmissive: pal.wave,
    dayEmissiveIntensity: 0.30,
    nightEmissive: pal.wave,
    nightEmissiveIntensity: 1.45
  });
  const matEye = makeMat('mat_flamingo_eye', 'glass_clear', {
    color: '#181A22',
    roughness: 0.08,
    metalness: 0.20
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.miami_pink;
    const pinkHex = rHex(applied.accentColor, p.pink);
    if (matByName.mat_flamingo_housing) matByName.mat_flamingo_housing.color.set(p.housing);
    if (matByName.mat_flamingo_brass) matByName.mat_flamingo_brass.color.set(p.trim);
    if (matByName.mat_flamingo_chrome) matByName.mat_flamingo_chrome.color.set(p.chrome);
    if (matByName.mat_flamingo_acrylic) matByName.mat_flamingo_acrylic.color.set(p.glass);
    if (matByName.mat_neon_pink) {
      matByName.mat_neon_pink.color.set(pinkHex);
      setDayEmissive(matByName.mat_neon_pink, pinkHex, 0.36);
      setNightEmissive(matByName.mat_neon_pink, pinkHex, 1.55);
    }
    if (matByName.mat_neon_beak) {
      matByName.mat_neon_beak.color.set(p.beak);
      setDayEmissive(matByName.mat_neon_beak, p.beak, 0.28);
      setNightEmissive(matByName.mat_neon_beak, p.beak, 1.35);
    }
    if (matByName.mat_neon_wave) {
      matByName.mat_neon_wave.color.set(p.wave);
      setDayEmissive(matByName.mat_neon_wave, p.wave, 0.30);
      setNightEmissive(matByName.mat_neon_wave, p.wave, 1.45);
    }
  });

  // 1. Stepped Art Deco Vinyl Plinth, Rubber Feet & Rear Transformer
  const footGeo = makeLatheProfile(
    [[0, 0], [0.036 * S, 0], [0.032 * S, L.footH * 0.7], [0.026 * S, L.footH], [0, L.footH]],
    lodSeg(12, 8)
  );
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.40), 0, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, {
    segments: 2, smoothness: 2.35, taper: 0.94, taperAnchor: 'bottom'
  }));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matHousing));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.003 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.97, 0.016 * S, L.plinthD * 0.97, 0.007 * S, {
    segments: 2, smoothness: 2.3
  }));
  const trimBand = makeMesh('plinth_brass_band', trimBandGeo, matTrim);
  trimBand.position.set(0, L.footH + L.plinthH * 0.24, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.014 * S, {
    segments: 2, smoothness: 2.4, taper: 0.92, taperAnchor: 'bottom'
  }));
  const collarMesh = markNamedPart(makeMesh('plinth_top_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.005 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Front-right rotary dimmer knob & power LED indicator (asymmetric hero affordance)
  const knobBezelGeo = makeLatheProfile(
    [[0, 0], [0.026 * S, 0], [0.024 * S, 0.010 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]],
    lodSeg(14, 8)
  );
  const knobBezel = makeMesh('dimmer_bezel', knobBezelGeo, matChrome);
  knobBezel.rotation.x = Math.PI * 0.5;
  knobBezel.position.set(L.plinthW * 0.30, L.footH + L.plinthH * 0.56, L.plinthD * 0.47);
  animGroup.add(knobBezel);
  knobBezelGeo.dispose();

  const knobCapGeo = makeLatheProfile(
    [[0, 0], [0.019 * S, 0], [0.018 * S, 0.024 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]],
    lodSeg(14, 8)
  );
  const knobCap = markNamedPart(makeMesh('dimmer_knob', knobCapGeo, matTrim));
  knobCap.rotation.x = Math.PI * 0.5;
  knobCap.position.set(L.plinthW * 0.30, L.footH + L.plinthH * 0.56, L.plinthD * 0.48);
  animGroup.add(knobCap);
  knobCapGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const powerLed = makeMesh('power_status_led', ledGeo, matNeonWave, false);
  powerLed.position.set(L.plinthW * 0.21, L.footH + L.plinthH * 0.56, L.plinthD * 0.485);
  animGroup.add(powerLed);
  ledGeo.dispose();

  // Front Art Deco brand decal
  const matFrontBadge = makeCanvasDecal('mat_flamingo_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E1A2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF3B9A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON FLAMINGO', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('MIAMI SERIES 84', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25, transparent: false });
  mountSurfaceDecal('plinth_front_badge', plinthMesh, matFrontBadge, [0.22 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [-0.055 * S, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear transformer housing, cooling fins, spec decal & braided power cord
  const xformGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.088 * S, 0.072 * S, 0.012 * S, {
    segments: 2, smoothness: 2.4
  }));
  const xformMesh = markNamedPart(makeMesh('rear_transformer_box', xformGeo, matRubber));
  xformMesh.position.set(-0.04 * S, L.footH + L.plinthH * 0.50, -(L.plinthD * 0.46 + 0.022 * S));
  animGroup.add(xformMesh);
  xformGeo.dispose();

  const finGeo = makeRoundedBox(0.010 * S, 0.064 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`xform_cooling_fin_${i + 3}`, finGeo, matChrome);
    fin.position.set(-0.04 * S + i * 0.028 * S, L.footH + L.plinthH * 0.50, -(L.plinthD * 0.46 + 0.058 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0.05 * S, L.footH + 0.032 * S, -(L.plinthD * 0.44)],
    [0.10 * S, L.footH + 0.022 * S, -(L.plinthD * 0.58)],
    [0.16 * S, L.footH * 0.75, -(L.plinthD * 0.64)],
    [0.21 * S, L.footH * 0.65, -(L.plinthD * 0.54)]
  ], 0.0085 * S, lodSeg(14, 8), lodSeg(8, 6), { capEnds: true });
  const powerCord = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 2. Energy Core Pivot (Zeroed Rest Pose) hosting the Sculpted Neon Flamingo Assembly
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.plinthTopY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const bootGeo = makeLatheProfile(
    [[0, 0], [L.rBoot, 0], [L.rBoot * 0.92, 0.026 * S], [L.rTube * 1.15, 0.042 * S], [0, 0.042 * S]],
    lodSeg(12, 8)
  );

  // Rear chrome vertical support spine + optional translucent acrylic arch backing plate
  const spineTopY = L.figH * 0.86;
  const spineRod = markNamedPart(makeStrutBetween(
    'chrome_support_spine',
    [0, -0.012 * S, L.spineZ],
    [0, spineTopY, L.spineZ],
    [L.rSpine * 1.25, L.rSpine],
    matChrome,
    { embed: 0.012 * S, radialSeg: lodSeg(10, 6), parent: corePivot }
  ));
  spineRod.castShadow = true;

  const spineCollar = makeMesh('spine_base_boot', bootGeo, matChrome);
  spineCollar.position.set(0, -0.008 * S, L.spineZ);
  corePivot.add(spineCollar);

  if (hasBackingPlate) {
    const plateHalfW = L.figW * 0.64;
    const plateH = L.figH * 0.98;
    const archPts = [];
    archPts.push([-plateHalfW, 0.02 * S]);
    archPts.push([plateHalfW, 0.02 * S]);
    const archCenterY = plateH - plateHalfW;
    for (let i = 0; i <= 12; i++) {
      const ang = (i / 12) * Math.PI;
      archPts.push([Math.cos(ang) * plateHalfW, archCenterY + Math.sin(ang) * plateHalfW]);
    }
    const backingGeo = makeBeveledExtrude(archPts, 0.012 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.016 * S,
      bevelSegments: 1
    });
    const backingPlate = markNamedPart(makeMesh('acrylic_backing_plate', backingGeo, matAcrylic, false));
    backingPlate.position.set(0, 0.01 * S, L.spineZ + 0.018 * S);
    corePivot.add(backingPlate);
    backingGeo.dispose();

    const standoffGeo = makeLatheProfile(
      [[0, 0], [0.014 * S, 0], [0.014 * S, 0.028 * S], [0.010 * S, 0.032 * S], [0, 0.032 * S]],
      lodSeg(10, 6)
    );
    for (const [si, sx, sy] of [
      [1, -plateHalfW * 0.66, L.figH * 0.16],
      [2,  plateHalfW * 0.66, L.figH * 0.16],
      [3, -plateHalfW * 0.56, L.figH * 0.72],
      [4,  plateHalfW * 0.56, L.figH * 0.72]
    ]) {
      const cap = makeMesh(`backing_standoff_${si}`, standoffGeo, matChrome);
      cap.rotation.x = Math.PI * 0.5;
      cap.position.set(sx, sy, L.spineZ + 0.004 * S);
      corePivot.add(cap);
    }
    standoffGeo.dispose();

    makeStrutBetween(
      'backing_crossbar_low',
      [-plateHalfW * 0.68, L.figH * 0.16, L.spineZ],
      [ plateHalfW * 0.68, L.figH * 0.16, L.spineZ],
      L.rSpine * 0.75,
      matChrome,
      { embed: 0.008 * S, radialSeg: 8, parent: corePivot }
    );
    makeStrutBetween(
      'backing_crossbar_high',
      [-plateHalfW * 0.58, L.figH * 0.72, L.spineZ],
      [ plateHalfW * 0.58, L.figH * 0.72, L.spineZ],
      L.rSpine * 0.75,
      matChrome,
      { embed: 0.008 * S, radialSeg: 8, parent: corePivot }
    );
  }

  // 3. Sculpted Pink Neon Flamingo Tubes (Standing Leg, Tucked Leg, Body/Wing, S-Neck, Head, Beak, Tail)
  const legX = -L.figW * 0.10;
  const bellyY = L.figH * 0.40;
  const kneeX = L.figW * 0.18;
  const kneeY = L.figH * 0.24;

  // Standing leg electrode boot & neon tube
  const legBoot = makeMesh('flamingo_leg_boot', bootGeo, matRubber);
  legBoot.position.set(legX, -0.006 * S, 0);
  corePivot.add(legBoot);

  const standingLegPts = [
    [legX, 0.015 * S, 0],
    [legX, L.figH * 0.14, 0],
    [legX - 0.006 * S, L.figH * 0.28, 0],
    [legX + 0.010 * S, bellyY + 0.012 * S, 0]
  ];
  const standingLegGeo = makeTaperedTube(standingLegPts, [L.rTube * 0.85, L.rTube * 0.85, L.rTube * 0.88, L.rTube * 0.92], lodSeg(16, 10), lodSeg(10, 6), { capEnds: true });
  const standingLegMesh = markNamedPart(makeMesh('flamingo_standing_leg', standingLegGeo, matNeonPink, false));
  corePivot.add(standingLegMesh);
  standingLegGeo.dispose();

  // Classic flamingo bent/tucked leg
  const bentLegPts = [
    [legX + L.figW * 0.09, bellyY + 0.008 * S, 0.004 * S],
    [kneeX, kneeY + 0.018 * S, 0.006 * S],
    [kneeX - 0.012 * S, kneeY - 0.018 * S, 0.004 * S],
    [legX + 0.014 * S, L.figH * 0.19, 0.002 * S]
  ];
  const bentLegGeo = makeTaperedTube(bentLegPts, L.rTube * 0.80, lodSeg(18, 10), lodSeg(10, 6), { capEnds: true });
  const bentLegMesh = markNamedPart(makeMesh('flamingo_bent_leg', bentLegGeo, matNeonPink, false));
  corePivot.add(bentLegMesh);
  bentLegGeo.dispose();

  // Main plump flamingo body & wing contour loop
  const bodyPts = [
    [-L.figW * 0.42, L.figH * 0.45, 0],
    [-L.figW * 0.24, L.figH * 0.37, 0],
    [ L.figW * 0.06, L.figH * 0.38, 0],
    [ L.figW * 0.26, L.figH * 0.48, 0],
    [ L.figW * 0.22, L.figH * 0.59, 0],
    [ L.figW * 0.02, L.figH * 0.62, 0],
    [-L.figW * 0.24, L.figH * 0.56, 0],
    [-L.figW * 0.42, L.figH * 0.45, 0]
  ];
  const bodyGeo = makeTaperedTube(bodyPts, L.rTube * 1.12, lodSeg(34, 18), lodSeg(10, 6), { closed: true });
  const bodyMesh = markNamedPart(makeMesh('flamingo_body_tube', bodyGeo, matNeonPink, false));
  corePivot.add(bodyMesh);
  bodyGeo.dispose();

  // Inner scalloped wing contour arc (layered slightly forward in +Z for zero Z-fighting)
  const wingPts = [
    [-L.figW * 0.30, L.figH * 0.47, 0.016 * S],
    [-L.figW * 0.14, L.figH * 0.44, 0.018 * S],
    [ L.figW * 0.06, L.figH * 0.46, 0.018 * S],
    [ L.figW * 0.16, L.figH * 0.53, 0.016 * S],
    [ L.figW * 0.02, L.figH * 0.56, 0.016 * S],
    [-L.figW * 0.18, L.figH * 0.53, 0.016 * S]
  ];
  const wingGeo = makeTaperedTube(wingPts, L.rTube * 0.86, lodSeg(24, 12), lodSeg(10, 6), { capEnds: true });
  const wingMesh = markNamedPart(makeMesh('flamingo_wing_tube', wingGeo, matNeonPink, false));
  corePivot.add(wingMesh);
  wingGeo.dispose();

  // Fanned tail plume accents
  for (const [ti, dy, dz] of [[1, 0.045, 0.004], [2, -0.018, -0.004]]) {
    const tailPts = [
      [-L.figW * 0.38, L.figH * 0.46, dz * S],
      [-L.figW * 0.49, L.figH * (0.45 + dy * 0.5), dz * S],
      [-L.figW * 0.55, L.figH * (0.43 + dy), dz * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [L.rTube * 0.85, L.rTube * 0.72, L.rTube * 0.58], lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
    const tailMesh = makeMesh(`flamingo_tail_plume_${ti}`, tailGeo, matNeonPink, false);
    corePivot.add(tailMesh);
    tailGeo.dispose();
  }

  // Graceful S-curve neck & sculpted chibi head loop
  const neckPts = [
    [ L.figW * 0.21, L.figH * 0.56, 0],
    [ L.figW * 0.27, L.figH * 0.67, 0],
    [ L.figW * 0.16, L.figH * 0.78, 0],
    [ L.figW * 0.06, L.figH * 0.88, 0],
    [ L.figW * 0.14, L.figH * 0.96, 0],
    [ L.figW * 0.27, L.figH * 0.94, 0],
    [ L.figW * 0.31, L.figH * 0.87, 0]
  ];
  const neckGeo = makeTaperedTube(neckPts, [L.rTube * 1.05, L.rTube * 0.96, L.rTube * 0.92, L.rTube * 0.95, L.rTube * 1.10, L.rTube * 1.05, L.rTube * 0.90], lodSeg(30, 16), lodSeg(10, 6), { capEnds: true });
  const neckMesh = markNamedPart(makeMesh('flamingo_neck_head_tube', neckGeo, matNeonPink, false));
  corePivot.add(neckMesh);
  neckGeo.dispose();

  // Two-tone curved hooked flamingo beak + matte black beak tip cap
  const beakPts = [
    [ L.figW * 0.29, L.figH * 0.91, 0],
    [ L.figW * 0.39, L.figH * 0.88, 0],
    [ L.figW * 0.43, L.figH * 0.82, 0],
    [ L.figW * 0.41, L.figH * 0.77, 0]
  ];
  const beakGeo = makeTaperedTube(beakPts, [L.rTube * 0.96, L.rTube * 0.82, L.rTube * 0.64, L.rTube * 0.44], lodSeg(16, 10), lodSeg(10, 6), { capEnds: true });
  const beakMesh = markNamedPart(makeMesh('flamingo_beak_tube', beakGeo, matNeonBeak, false));
  corePivot.add(beakMesh);
  beakGeo.dispose();

  const beakTipGeo = makeSmoothBlob(L.rTube * 0.56, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 5 });
  const beakTip = makeMesh('flamingo_beak_tip', beakTipGeo, matRubber);
  beakTip.position.set(L.figW * 0.41, L.figH * 0.765, 0);
  corePivot.add(beakTip);
  beakTipGeo.dispose();

  // Glossy eye bead mounted cleanly on the head curve
  const eyeGeo = new THREE.SphereGeometry(L.rTube * 0.58, 10, 8);
  for (const sz of [-1, 1]) {
    const eye = makeMesh(`flamingo_eye_${sz > 0 ? 'f' : 'b'}`, eyeGeo, matEye);
    eye.position.set(L.figW * 0.22, L.figH * 0.915, sz * L.rTube * 0.88);
    corePivot.add(eye);
  }
  eyeGeo.dispose();

  // Chrome structural bridge struts connecting support spine to neon flamingo (zero floating!)
  const bridgeSpecs = [
    ['bridge_leg_mid',   [0, L.figH * 0.20, L.spineZ], [legX, L.figH * 0.20, 0]],
    ['bridge_body_rear', [0, L.figH * 0.48, L.spineZ], [-L.figW * 0.14, L.figH * 0.46, 0]],
    ['bridge_body_fwd',  [0, L.figH * 0.54, L.spineZ], [ L.figW * 0.16, L.figH * 0.54, 0]],
    ['bridge_neck_high', [0, L.figH * 0.82, L.spineZ], [ L.figW * 0.12, L.figH * 0.82, 0]],
    ['bridge_knee_clip', [legX, L.figH * 0.20, 0],     [legX + 0.016 * S, L.figH * 0.19, 0.002 * S]]
  ];
  for (const [bName, pA, pB] of bridgeSpecs) {
    makeStrutBetween(bName, pA, pB, L.rSpine * 0.62, matChrome, {
      embed: 0.008 * S,
      radialSeg: 8,
      parent: corePivot
    });
  }

  // 4. Optional Cyan Neon Water Wave Accent at Base (Structure Knob)
  if (hasWaveAccent) {
    const waveLeftX = -L.collarW * 0.40;
    const waveRightX = L.collarW * 0.40;
    const waveZ = 0.052 * S;

    for (const [wi, wx] of [[1, waveLeftX], [2, waveRightX]]) {
      const wBoot = makeMesh(`wave_electrode_boot_${wi}`, bootGeo, matRubber);
      wBoot.scale.set(0.82, 0.82, 0.82);
      wBoot.position.set(wx, -0.006 * S, waveZ);
      corePivot.add(wBoot);
    }

    const wavePts = [
      [waveLeftX, 0.016 * S, waveZ],
      [waveLeftX * 0.55, 0.068 * S, waveZ + 0.006 * S],
      [0, 0.032 * S, waveZ + 0.010 * S],
      [waveRightX * 0.55, 0.072 * S, waveZ + 0.006 * S],
      [waveRightX, 0.016 * S, waveZ]
    ];
    const waveGeo = makeTaperedTube(wavePts, L.rWave, lodSeg(24, 12), lodSeg(8, 6), { capEnds: true });
    const waveMesh = markNamedPart(makeMesh('neon_water_wave', waveGeo, matNeonWave, false));
    corePivot.add(waveMesh);
    waveGeo.dispose();

    makeStrutBetween(
      'wave_center_clip',
      [0, 0.032 * S, waveZ + 0.010 * S],
      [0, -0.006 * S, waveZ],
      L.rSpine * 0.55,
      matChrome,
      { embed: 0.008 * S, radialSeg: 8, parent: corePivot }
    );
  }
  bootGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.plinthTopY, -L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.34, L.plinthTopY - L.collarH, L.plinthD * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(corePivot, {
    name: 'col_flamingo_sculpture',
    type: 'box',
    parentNode: corePivot,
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