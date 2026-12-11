// Asset: cowbell_with_stick | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted hollow forged cowbell, hardwood beater stick, articulated striker pivot, and toggleable L-rod stage stand.

export const meta = {
  id: 'cowbell_with_stick',
  name: 'Stage Cowbell with Stick',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['stage_percussion', 'articulated_striker', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'percussion', 'cowbell', 'drumstick', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front-left corner of the stage plinth for small picks, tuning keys, or props',
    custom_strike_zone: 'Top-front sweet spot on the cowbell for acoustic impact VFX bursts'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_black',
      options: ['forged_black', 'brushed_brass', 'crimson_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bellLength: {
      type: 'number',
      group: 'proportion',
      default: 0.25,
      min: 0.20,
      max: 0.32,
      step: 0.02
    },
    hasStageStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    strikeAmount: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Black Stage Cowbell',
      values: { colorway: 'forged_black', accentColor: '', bellLength: 0.25, hasStageStand: true, strikeAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Tabletop Bell',
      values: { colorway: 'brushed_brass', accentColor: '', bellLength: 0.20, hasStageStand: false, strikeAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Live Strike',
      values: { colorway: 'crimson_stage', accentColor: '', bellLength: 0.32, hasStageStand: true, strikeAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Backstage Cue Night Mode',
      values: { colorway: 'forged_black', accentColor: '#00E5FF', bellLength: 0.26, hasStageStand: true, strikeAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Samba Brass Cradle Edition',
      values: { colorway: 'brushed_brass', accentColor: '#FF9E2C', bellLength: 0.28, hasStageStand: false, strikeAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'stage_snare_drum_stand',
    'wooden_maracas_pair',
    'studio_condenser_mic',
    'stage_monitor_wedge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_black', 'brushed_brass', 'crimson_stage'], 'forged_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bellLength = clamp(options.bellLength, 0.20, 0.32, 0.25);
  const hasStageStand = options.hasStageStand !== undefined ? Boolean(options.hasStageStand) : true;
  const strikeAmount = clamp(options.strikeAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bellLength, hasStageStand, strikeAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    forged_black: {
      bell: '#2B303A', inner: '#15181F', hardware: '#C4CFD9', brass: '#D4A24C',
      stickWood: '#B8824B', baseWood: '#5E3C24', grip: '#22262E', accent: '#FF9E2C'
    },
    brushed_brass: {
      bell: '#D4A24C', inner: '#3A2C16', hardware: '#3A414A', brass: '#E8C068',
      stickWood: '#6E3E26', baseWood: '#362922', grip: '#5A242C', accent: '#00E5FF'
    },
    crimson_stage: {
      bell: '#C93B4B', inner: '#261418', hardware: '#DFB054', brass: '#E8C068',
      stickWood: '#D8B788', baseWood: '#3B4048', grip: '#252A33', accent: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_black;
  const accentHex = resolveHex(accentColor, pal.accent);

  const footH = 0.012 * S;
  const baseW = 0.38 * S;
  const baseH = 0.038 * S;
  const baseD = Math.max(0.32 * S, bellLength * S + 0.11 * S);
  const baseTopY = footH + baseH;

  const bellL = bellLength * S;
  const rearW = 0.072 * S;
  const rearH = 0.044 * S;
  const frontW = 0.142 * S;
  const frontH = 0.088 * S;
  const mouthDepth = 0.042 * S;
  const wallThick = 0.0085 * S;
  const bellX = -0.058 * S;
  const bellZ = 0.015 * S;
  const bellY = hasStageStand
    ? (baseTopY + 0.148 * S)
    : (baseTopY + frontH * 0.5 + 0.016 * S);

  const stickLen = Math.max(0.255 * S, bellL * 1.04);
  const stickX = 0.118 * S;
  const stickY = baseTopY + 0.036 * S;
  const stickRearZ = -stickLen * 0.46;
  const rStickBase = 0.0105 * S;
  const rStickHead = 0.0145 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    bellL, rearW, rearH, frontW, frontH, mouthDepth, wallThick,
    bellX, bellY, bellZ,
    stickLen, stickX, stickY, stickRearZ, rStickBase, rStickHead,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const makeBellProfile = (halfW, halfH, inset = 0) => {
    const hw = Math.max(0.008 * S, halfW - inset);
    const hh = Math.max(0.006 * S, halfH - inset);
    const pts = [];
    const segs = 16;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const sx = Math.sign(ca) * Math.pow(Math.abs(ca), 0.72);
      const sy = Math.sign(sa) * Math.pow(Math.abs(sa), 0.78);
      const pinch = sa > 0 ? 0.94 : 1.0;
      pts.push([sx * hw * pinch, sy * hh]);
    }
    return pts;
  };

  const matBell = makeMat('mat_cowbell_body', 'primary_surface', {
    color: pal.bell, roughness: colorway === 'forged_black' ? 0.34 : 0.25,
    metalness: colorway === 'crimson_stage' ? 0.44 : 0.56,
    hdrMetalness: colorway === 'crimson_stage' ? 0.72 : 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matInner = makeMat('mat_cowbell_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.86, metalness: 0.18
  });
  const matHardware = makeMat('mat_cowbell_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_cowbell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStickWood = makeMat('mat_stick_wood', 'wood_natural', {
    color: pal.stickWood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matBaseWood = makeMat('mat_base_wood', 'wood_natural', {
    color: pal.baseWood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matGrip = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.grip, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: colorway === 'brushed_brass' ? 'leather' : 'rubber'
  });
  const matLed = makeMat('mat_stage_led', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.18,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_black;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_cowbell_body) matByName.mat_cowbell_body.color.set(p.bell);
    if (matByName.mat_cowbell_inner) matByName.mat_cowbell_inner.color.set(p.inner);
    if (matByName.mat_cowbell_hardware) matByName.mat_cowbell_hardware.color.set(p.hardware);
    if (matByName.mat_cowbell_brass) matByName.mat_cowbell_brass.color.set(p.brass);
    if (matByName.mat_stick_wood) matByName.mat_stick_wood.color.set(p.stickWood);
    if (matByName.mat_base_wood) matByName.mat_base_wood.color.set(p.baseWood);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.grip);
    if (matByName.mat_stage_led) {
      matByName.mat_stage_led.color.set(aHex);
      setDayEmissive(matByName.mat_stage_led, aHex, 0.18);
      setNightEmissive(matByName.mat_stage_led, aHex, 1.45);
    }
  });

  // ---- 1. Stage Hardwood Plinth & Rubber Feet ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.011 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matBaseWood));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.024 * S, 0.005 * S], [0.021 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 12);
  let footIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${footIdx++}`, footGeo, matGrip);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), 0, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const ledHousing = makeMesh('stage_led_housing', ledHousingGeo, matHardware);
  ledHousing.position.set(L.bellX, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.003 * S);
  const ledBarGeo = makeRoundedBox(0.088 * S, 0.007 * S, 0.008 * S, 0.0025 * S, 1, 2.5);
  const ledBar = makeMesh('stage_led_bar', ledBarGeo, matLed, false);
  ledBar.position.set(L.bellX, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(ledHousing, ledBar);
  ledHousingGeo.dispose(); ledBarGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('base_rear_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.003 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // ---- 2. Sculpted Hollow Forged Cowbell ----
  const zRear = L.bellZ - L.bellL * 0.5;
  const zFront = L.bellZ + L.bellL * 0.5;
  const zBodyEnd = zFront - L.mouthDepth + 0.004 * S;
  const uBodyEnd = (zBodyEnd - zRear) / L.bellL;
  const bodyEndW = L.rearW + (L.frontW - L.rearW) * uBodyEnd;
  const bodyEndH = L.rearH + (L.frontH - L.rearH) * uBodyEnd;

  const sRear = makeBellProfile(L.rearW * 0.5, L.rearH * 0.5);
  const sMid = makeBellProfile((L.rearW + bodyEndW) * 0.255, (L.rearH + bodyEndH) * 0.255);
  const sFrontBody = makeBellProfile(bodyEndW * 0.5, bodyEndH * 0.5);

  const bellBodyGeo = bakeConvexEdgeHighlight(makeLoftSurface(
    [[0, 0, zRear], [0, 0, (zRear + zBodyEnd) * 0.5], [0, 0, zBodyEnd]],
    [
      { t: 0.0, profile: sRear },
      { t: 0.5, profile: sMid },
      { t: 1.0, profile: sFrontBody }
    ],
    { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false }
  ), 0.10);
  const bellBodyMesh = markNamedPart(makeMesh('cowbell_body', bellBodyGeo, matBell));
  bellBodyMesh.position.set(L.bellX, L.bellY, 0);
  animGroup.add(bellBodyMesh);
  bellBodyGeo.dispose();

  const mouthOuterPts = makeBellProfile(L.frontW * 0.5 + 0.002 * S, L.frontH * 0.5 + 0.002 * S);
  const mouthInnerPts = makeBellProfile(L.frontW * 0.5, L.frontH * 0.5, L.wallThick).reverse();
  const mouthRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(mouthOuterPts, L.mouthDepth, 0.004 * S, {
    axis: 'z', holes: [mouthInnerPts], bevelSegments: 2, bevelHighlight: 0.14
  }), 0.12);
  const mouthRimMesh = markNamedPart(makeMesh('cowbell_mouth_rim', mouthRimGeo, matBell));
  mouthRimMesh.position.set(L.bellX, L.bellY, zFront - L.mouthDepth * 0.5);
  animGroup.add(mouthRimMesh);
  mouthRimGeo.dispose();

  const bafflePts = makeBellProfile(L.frontW * 0.5 - L.wallThick * 0.85, L.frontH * 0.5 - L.wallThick * 0.85);
  const baffleGeo = makeBeveledExtrude(bafflePts, 0.008 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  const baffleMesh = makeMesh('cowbell_inner_baffle', baffleGeo, matInner, false);
  baffleMesh.position.set(L.bellX, L.bellY, zFront - L.mouthDepth + 0.006 * S);
  animGroup.add(baffleMesh);
  baffleGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const weldGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [L.bellX + sgn * (L.rearW * 0.5 - 0.001 * S), L.bellY, zRear + 0.004 * S],
      [L.bellX + sgn * ((L.rearW + L.frontW) * 0.25), L.bellY, L.bellZ],
      [L.bellX + sgn * (L.frontW * 0.5 + 0.001 * S), L.bellY, zFront - 0.004 * S]
    ], [0.0045 * S, 0.0052 * S, 0.0056 * S], 12, 8), 0.12);
    animGroup.add(makeMesh(`cowbell_weld_${tag}`, weldGeo, matBell));
    weldGeo.dispose();
  }

  // Rear Forged Crown Cap + Eye-Bolt Mounting Clamp + Sculpted Wingnut
  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearW + 0.008 * S, L.rearH + 0.008 * S, 0.018 * S, 0.005 * S, 2, 2.5));
  const crownCap = markNamedPart(makeMesh('cowbell_crown_cap', crownCapGeo, matBell));
  crownCap.position.set(L.bellX, L.bellY, zRear - 0.002 * S);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const clampY = L.bellY + L.rearH * 0.5 + 0.015 * S;
  const clampZ = zRear + 0.018 * S;
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.032 * S, 0.046 * S, 0.006 * S, 2, 2.5));
  const clampMesh = markNamedPart(makeMesh('cowbell_clamp_body', clampGeo, matHardware));
  clampMesh.position.set(L.bellX, clampY, clampZ);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const studGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.006 * S], [0.0065 * S, 0.007 * S], [0.0065 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const studMesh = makeMesh('cowbell_wingnut_stud', studGeo, matBrass);
  studMesh.position.set(L.bellX, clampY + 0.012 * S, clampZ);
  animGroup.add(studMesh);
  studGeo.dispose();

  const wingPts = [
    [-0.028 * S, 0.018 * S], [-0.012 * S, 0.016 * S], [-0.008 * S, 0.006 * S],
    [0.008 * S, 0.006 * S], [0.012 * S, 0.016 * S], [0.028 * S, 0.018 * S],
    [0.024 * S, -0.004 * S], [0.009 * S, -0.006 * S], [-0.009 * S, -0.006 * S], [-0.024 * S, -0.004 * S]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
  }), 0.14);
  const wingMesh = markNamedPart(makeMesh('cowbell_wingnut', wingGeo, matHardware));
  wingMesh.position.set(L.bellX, clampY + 0.034 * S, clampZ);
  wingMesh.rotation.y = 0.22;
  animGroup.add(wingMesh);
  wingGeo.dispose();

  const clampLed = makeMesh('cowbell_clamp_led', new THREE.SphereGeometry(0.0065 * S, 10, 8), matLed, false);
  clampLed.position.set(L.bellX, clampY, clampZ + 0.024 * S);
  animGroup.add(clampLed);

  // Top Brand Crest Decal
  const matBrandDecal = makeCanvasDecal('mat_cowbell_brand_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#14171E';
    ctx2d.fillRect(16, 16, w - 32, h - 32);
    ctx2d.strokeStyle = '#DFB054';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RITMO PRO', w * 0.5, h * 0.42, w - 96);
    ctx2d.fillStyle = '#DFB054';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('STAGE SERIES', w * 0.5, h * 0.72, w - 96);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('cowbell_brand_decal', bellBodyMesh, matBrandDecal, [0.068 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- 3. Conditional Stage L-Rod Stand vs Low Hardwood Cradle ----
  if (hasStageStand) {
    const postZ = zRear - 0.044 * S;
    const flangeGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.044 * S, 0.010 * S], [0.022 * S, 0.016 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], 16);
    const flangeMesh = markNamedPart(makeMesh('stand_base_flange', flangeGeo, matHardware));
    flangeMesh.position.set(L.bellX, L.baseTopY - 0.003 * S, postZ);
    animGroup.add(flangeMesh);
    flangeGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.005 * S, 0.005 * S, 0.008 * S, 6);
    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
      const bolt = makeMesh(`stand_flange_bolt_${bi + 1}`, boltGeo, matBrass);
      bolt.position.set(L.bellX + Math.cos(ang) * 0.032 * S, L.baseTopY + 0.010 * S, postZ + Math.sin(ang) * 0.032 * S);
      animGroup.add(bolt);
    }
    boltGeo.dispose();

    makeStrutBetween('stand_vertical_post', [L.bellX, L.baseTopY + 0.012 * S, postZ], [L.bellX, clampY + 0.004 * S, postZ], 0.0095 * S, matHardware, { parent: animGroup, embed: 0.012 * S });

    const collarGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.017 * S, 0.018 * S], [0.014 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    const collarMesh = makeMesh('stand_memory_collar', collarGeo, matBrass);
    collarMesh.position.set(L.bellX, L.baseTopY + 0.068 * S, postZ);
    animGroup.add(collarMesh);
    collarGeo.dispose();

    const thumbGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.009 * S, 0.003 * S, 1, 2.5);
    const thumbMesh = makeMesh('stand_thumbscrew', thumbGeo, matHardware);
    thumbMesh.position.set(L.bellX - 0.020 * S, L.baseTopY + 0.079 * S, postZ);
    animGroup.add(thumbMesh);
    thumbGeo.dispose();

    makeStrutBetween('stand_l_rod', [L.bellX, clampY, postZ], [L.bellX, clampY, clampZ], 0.0085 * S, matHardware, { parent: animGroup, embed: 0.015 * S });

    const bumperGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0, 0.016 * S]
    ], 12);
    const bumperMesh = makeMesh('stand_rubber_bumper', bumperGeo, matGrip);
    bumperMesh.position.set(L.bellX, clampY - 0.008 * S, postZ);
    animGroup.add(bumperMesh);
    bumperGeo.dispose();
  } else {
    const makeSaddle = (name, zPos, halfSpan, cradleH) => {
      const sPts = [
        [-halfSpan - 0.014 * S, 0], [halfSpan + 0.014 * S, 0],
        [halfSpan + 0.010 * S, cradleH + 0.016 * S], [halfSpan - 0.006 * S, cradleH + 0.016 * S],
        [halfSpan * 0.72, cradleH], [-halfSpan * 0.72, cradleH],
        [-halfSpan + 0.006 * S, cradleH + 0.016 * S], [-halfSpan - 0.010 * S, cradleH + 0.016 * S]
      ];
      const geo = bakeConvexEdgeHighlight(makeBeveledExtrude(sPts, 0.024 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
      const m = markNamedPart(makeMesh(name, geo, matBaseWood));
      m.position.set(L.bellX, L.baseTopY - 0.004 * S, zPos);
      animGroup.add(m);
      geo.dispose();

      const feltGeo = makeRoundedBox(halfSpan * 1.44, 0.007 * S, 0.022 * S, 0.002 * S, 1, 2.5);
      const felt = makeMesh(`${name}_felt`, feltGeo, matGrip);
      felt.position.set(L.bellX, L.baseTopY + cradleH - 0.002 * S, zPos);
      animGroup.add(felt);
      feltGeo.dispose();
    };
    const rearDrop = (L.bellY - L.rearH * 0.5) - L.baseTopY + 0.005 * S;
    const frontDrop = (L.bellY - L.frontH * 0.5) - L.baseTopY + 0.006 * S;
    makeSaddle('cradle_saddle_rear', zRear + 0.038 * S, L.rearW * 0.48, Math.max(0.014 * S, rearDrop));
    makeSaddle('cradle_saddle_front', zFront - 0.048 * S, L.frontW * 0.44, Math.max(0.012 * S, frontDrop));
  }

  // ---- 4. Stick Rest Cradle Forks ----
  const forkH = L.stickY - L.baseTopY - L.rStickBase + 0.002 * S;
  const forkPts = [
    [-0.022 * S, 0], [0.022 * S, 0], [0.020 * S, forkH + 0.016 * S], [0.011 * S, forkH + 0.016 * S],
    [0.009 * S, forkH], [-0.009 * S, forkH], [-0.011 * S, forkH + 0.016 * S], [-0.020 * S, forkH + 0.016 * S]
  ];
  const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  for (const [tag, zOff] of [['rear', 0.055 * S], ['front', L.stickLen - 0.068 * S]]) {
    const fork = markNamedPart(makeMesh(`stick_cradle_${tag}`, forkGeo, matGrip));
    fork.position.set(L.stickX, L.baseTopY - 0.004 * S, L.stickRearZ + zOff);
    animGroup.add(fork);
  }
  forkGeo.dispose();

  // ---- 5. Articulated Hardwood Beater Stick (Zeroed Rest Pose) ----
  const strikerPivot = markNamedPart(mountPivotAtLocal('striker_pivot', animGroup, [L.stickX, L.stickY, L.stickRearZ], {
    role: 'striker_arm',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-48, 8], y: [-45, 15] },
    defaultOpenRatio: strikeAmount
  }));
  const strikePitchX = -strikeAmount * (hasStageStand ? 0.74 : 0.38);
  const strikeYawY = -strikeAmount * 0.56;
  const strikerOff = makeOffsetGroup(strikerPivot, 'striker_swing_offset', { rot: [strikePitchX, strikeYawY, 0] });
  strikerOff.rotation.order = 'YXZ';

  const stickGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0.003 * S],
    [0.0110 * S, 0.014 * S],
    [0.0122 * S, 0.055 * S],
    [0.0102 * S, 0.115 * S],
    [0.0098 * S, L.stickLen * 0.62],
    [L.rStickHead, L.stickLen * 0.80],
    [L.rStickHead * 0.96, L.stickLen * 0.94],
    [0.0085 * S, L.stickLen * 0.99],
    [0, L.stickLen]
  ], 14);
  const stickMesh = markNamedPart(makeMesh('stick_shaft', stickGeo, matStickWood));
  stickMesh.rotation.x = Math.PI * 0.5;
  strikerOff.add(stickMesh);
  stickGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0.020 * S],
    [0.0126 * S, 0.022 * S],
    [0.0138 * S, 0.055 * S],
    [0.0122 * S, 0.102 * S],
    [0, 0.104 * S]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('stick_grip_wrap', gripGeo, matGrip));
  gripMesh.rotation.x = Math.PI * 0.5;
  strikerOff.add(gripMesh);
  gripGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.0132 * S, 0], [0.0132 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  for (const [tag, zPos] of [['rear', 0.014 * S], ['front', 0.100 * S]]) {
    const fer = makeMesh(`stick_ferrule_${tag}`, ferruleGeo, matBrass);
    fer.rotation.x = Math.PI * 0.5;
    fer.position.set(0, 0, zPos);
    strikerOff.add(fer);
  }
  ferruleGeo.dispose();

  const lanyardRing = makeMesh('stick_lanyard_ring', new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 8, 14), matBrass);
  lanyardRing.rotation.y = Math.PI * 0.5;
  lanyardRing.position.set(0, 0, -0.006 * S);
  strikerOff.add(lanyardRing);

  const tipBandGeo = makeLatheProfile([
    [0, L.stickLen * 0.72],
    [L.rStickHead * 0.94, L.stickLen * 0.73],
    [L.rStickHead * 1.02, L.stickLen * 0.78],
    [0, L.stickLen * 0.79]
  ], 14);
  const tipBand = makeMesh('stick_tip_band', tipBandGeo, matBell);
  tipBand.rotation.x = Math.PI * 0.5;
  strikerOff.add(tipBand);
  tipBandGeo.dispose();

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [-L.baseW * 0.34, L.baseTopY, L.baseD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_strike_zone', animGroup, [L.bellX, L.bellY + L.frontH * 0.5, zFront - 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bellBodyMesh, mouthRimMesh], {
    name: 'col_cowbell_assembly',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(strikerOff, {
    name: 'col_beater_stick',
    type: 'capsule',
    parentNode: strikerOff,
    axis: 'z',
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