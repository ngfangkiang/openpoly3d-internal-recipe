// Asset: stand_mixer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic retro tilt-head countertop stand mixer with articulated hinge_mechanism, planetary rotary beater, speed lever, and stainless bowl.
// Pure zero-dependency recipe; compiled by scripts/pack.mjs.

export const meta = {
  id: 'stand_mixer',
  name: 'Retro Tilt-Head Stand Mixer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.26,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'mixer', 'retro', 'baking', 'prop', 'countertop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the stainless steel mixing bowl for dough, batter, or culinary pickups',
    top_stack: 'Top crown of the tilt-head motor housing for resting small utensils or props',
    slot_1: 'Front power attachment hub on the motor head nose for grinders or pasta rollers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'empire_red',
      options: ['empire_red', 'pistachio_mint', 'matte_obsidian', 'cream_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    attachmentType: {
      type: 'select',
      group: 'structure',
      default: 'wire_whisk',
      options: ['wire_whisk', 'flat_beater', 'dough_hook']
    },
    hasSplashGuard: {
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
      label: 'Empire Red Whisk',
      values: { colorway: 'empire_red', accentColor: '', attachmentType: 'wire_whisk', hasSplashGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Beater',
      values: { colorway: 'cream_retro', accentColor: '', attachmentType: 'flat_beater', hasSplashGuard: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Pro Mint Tilted Dough',
      values: { colorway: 'pistachio_mint', accentColor: '', attachmentType: 'dough_hook', hasSplashGuard: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Obsidian Night Prep',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', attachmentType: 'wire_whisk', hasSplashGuard: false, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Baker Cream Hook',
      values: { colorway: 'cream_retro', accentColor: '#FF9E2C', attachmentType: 'dough_hook', hasSplashGuard: false, openAmount: 0.85, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'vintage_espresso_machine',
    'retro_pop_up_toaster',
    'countertop_blender',
    'digital_kitchen_scale'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['empire_red', 'pistachio_mint', 'matte_obsidian', 'cream_retro'], 'empire_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const attachmentType = pick(options.attachmentType, ['wire_whisk', 'flat_beater', 'dough_hook'], 'wire_whisk');
  const hasSplashGuard = options.hasSplashGuard !== undefined ? Boolean(options.hasSplashGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, attachmentType, hasSplashGuard, openAmount, nightMode, scale: scaleVal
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
    empire_red:     { body: '#C62839', trim: '#DCE4EC', dark: '#2E333B', knob: '#1F2329', led: '#FF9E2C', beater: '#F4F1EA' },
    pistachio_mint: { body: '#7BBFA6', trim: '#E4EBF0', dark: '#363E47', knob: '#252B31', led: '#00E5FF', beater: '#F7F5EE' },
    matte_obsidian: { body: '#2D323A', trim: '#C8D2DC', dark: '#1D2127', knob: '#D4A24C', led: '#00E5FF', beater: '#D0D7DF' },
    cream_retro:    { body: '#EFE5D1', trim: '#D8DEE6', dark: '#4A423A', knob: '#3D2F26', led: '#FF9E2C', beater: '#C8D0D8' }
  };
  const pal = PALETTES[colorway] || PALETTES.empire_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.012 * S;
  const baseH = 0.036 * S;
  const baseW = 0.215 * S;
  const baseD = 0.345 * S;
  const bowlZ = 0.068 * S;
  const bowlBaseY = footH + baseH - 0.002 * S;
  const bowlH = 0.175 * S;
  const bowlTopY = bowlBaseY + bowlH;
  const rBowlTop = 0.112 * S;
  const rBowlBot = 0.072 * S;
  const hingeY = 0.246 * S;
  const hingeZ = -0.104 * S;
  const headCenterY = 0.056 * S;
  const headRearZ = -0.072 * S;
  const headFrontZ = 0.238 * S;
  const beaterLocalZ = bowlZ - hingeZ;
  const rHub = 0.032 * S;
  const rShaft = 0.0075 * S;
  const rFoot = 0.018 * S;

  const L = strictLayout({
    S, footH, baseH, baseW, baseD,
    bowlZ, bowlBaseY, bowlH, bowlTopY, rBowlTop, rBowlBot,
    hingeY, hingeZ, headCenterY, headRearZ, headFrontZ,
    beaterLocalZ, rHub, rShaft, rFoot
  });

  const matBody = makeMat('mat_mixer_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'matte_obsidian' ? 0.44 : 0.32,
    metalness: 0.12,
    clearcoat: colorway === 'matte_obsidian' ? 0.08 : 0.42,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
    color: '#CFD8E2',
    roughness: 0.24,
    metalness: 0.54,
    hdrMetalness: 0.90
  });
  const matBeater = makeMat('mat_mixer_beater', 'secondary_trim', {
    color: pal.beater,
    roughness: 0.36,
    metalness: 0.22
  });
  const matDark = makeMat('mat_mixer_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.52,
    metalness: 0.32
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: '#22262C',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matKnob = makeMat('mat_mixer_knob', 'secondary_trim', {
    color: pal.knob,
    roughness: 0.34,
    metalness: 0.18
  });
  const matGlass = makeMat('mat_mixer_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLed = makeMat('mat_mixer_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.empire_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mixer_body) {
      matByName.mat_mixer_body.color.set(p.body);
      matByName.mat_mixer_body.roughness = applied.colorway === 'matte_obsidian' ? 0.44 : 0.32;
    }
    if (matByName.mat_mixer_chrome) matByName.mat_mixer_chrome.color.set(p.trim);
    if (matByName.mat_mixer_dark) matByName.mat_mixer_dark.color.set(p.dark);
    if (matByName.mat_mixer_knob) matByName.mat_mixer_knob.color.set(p.knob);
    if (matByName.mat_mixer_beater) matByName.mat_mixer_beater.color.set(p.beater);
    if (matByName.mat_mixer_led) {
      matByName.mat_mixer_led.color.set(lHex);
      setDayEmissive(matByName.mat_mixer_led, lHex, 0.22);
      setNightEmissive(matByName.mat_mixer_led, lHex, 1.45);
    }
  });

  const makeSuperellipsePts = (rx, ry, pExp, segs) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / pExp) * rx;
      const y = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / pExp) * ry;
      pts.push([x, y]);
    }
    return pts;
  };

  // --- 1. Base Plinth, Rubber Feet & Bowl Clamping Plate ---
  const basePts = [
    [-0.072 * S, -0.155 * S],
    [0.072 * S, -0.155 * S],
    [0.088 * S, -0.075 * S],
    [0.106 * S, 0.020 * S],
    [0.108 * S, 0.115 * S],
    [0.076 * S, 0.178 * S],
    [0, 0.190 * S],
    [-0.076 * S, 0.178 * S],
    [-0.108 * S, 0.115 * S],
    [-0.106 * S, 0.020 * S],
    [-0.088 * S, -0.075 * S]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.baseH, 0.011 * S, {
    axis: 'y',
    cornerRadius: 0.024 * S,
    cornerSegments: 3,
    bevelSegments: 2
  }));
  const baseMesh = markNamedPart(makeMesh('mixer_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.85, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], lodSeg(12, 8));
  const footCoords = [
    ['fl', 0.068 * S, 0.125 * S],
    ['fr', -0.068 * S, 0.125 * S],
    ['bl', 0.056 * S, -0.118 * S],
    ['br', -0.056 * S, -0.118 * S]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const foot = makeMesh(`mixer_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const clampGeo = makeLatheProfile([
    [0, 0],
    [0.086 * S, 0],
    [0.086 * S, 0.008 * S],
    [0.078 * S, 0.011 * S],
    [0.072 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(20, 12));
  const clampMesh = markNamedPart(makeMesh('bowl_clamp_plate', clampGeo, matChrome));
  clampMesh.position.set(0, L.footH + L.baseH - 0.002 * S, L.bowlZ);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const lug = makeMesh(`clamp_lug_${i + 1}`, lugGeo, matDark);
    lug.position.set(Math.cos(a) * 0.076 * S, L.footH + L.baseH + 0.006 * S, L.bowlZ + Math.sin(a) * 0.076 * S);
    lug.rotation.y = -a + Math.PI / 2;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // --- 2. Curved Rear Neck Column, Hinge Bosses & Back Details ---
  const neckSegs = lodSeg(14, 10);
  const neckGeo = makeLoftSurface(
    [
      [0, L.footH + L.baseH * 0.55, -0.106 * S],
      [0, L.footH + L.baseH + 0.068 * S, -0.118 * S],
      [0, L.hingeY - 0.048 * S, -0.114 * S],
      [0, L.hingeY + 0.014 * S, L.hingeZ]
    ],
    [
      { t: 0.0, profile: makeSuperellipsePts(0.064 * S, 0.056 * S, 2.5, neckSegs) },
      { t: 0.38, profile: makeSuperellipsePts(0.054 * S, 0.048 * S, 2.4, neckSegs) },
      { t: 0.76, profile: makeSuperellipsePts(0.050 * S, 0.045 * S, 2.4, neckSegs) },
      { t: 1.0, profile: makeSuperellipsePts(0.054 * S, 0.046 * S, 2.6, neckSegs) }
    ],
    { tubularSeg: lodSeg(12, 8), radialSeg: neckSegs, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const neckMesh = markNamedPart(makeMesh('mixer_neck_column', neckGeo, matBody));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.016 * S],
    [0.017 * S, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(14, 10));
  const pinGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.011 * S, 0.008 * S],
    [0.008 * S, 0.011 * S],
    [0, 0.011 * S]
  ], lodSeg(10, 8));
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`hinge_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matChrome);
    boss.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    boss.position.set(sx * 0.046 * S, L.hingeY, L.hingeZ);
    animGroup.add(boss);

    const pin = makeMesh(`hinge_pin_${sx > 0 ? 'l' : 'r'}`, pinGeo, matDark);
    pin.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    pin.position.set(sx * 0.062 * S, L.hingeY, L.hingeZ);
    animGroup.add(pin);
  }
  bossGeo.dispose();
  pinGeo.dispose();

  // Head lock lever on right (-X) side of neck
  const lockLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const lockLever = makeMesh('head_lock_lever', lockLeverGeo, matChrome);
  lockLever.position.set(-0.056 * S, L.hingeY - 0.042 * S, L.hingeZ + 0.012 * S);
  animGroup.add(lockLever);
  lockLeverGeo.dispose();

  // Rear rating plaque & power cord grommet (back_34 detail)
  const rearBadgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  const rearBadge = makeMesh('rear_rating_plaque', rearBadgeGeo, matDark);
  rearBadge.position.set(0, L.footH + L.baseH + 0.072 * S, -0.163 * S);
  animGroup.add(rearBadge);
  rearBadgeGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_mixer_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF4F9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARTISAN 350W', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#9BA8B6';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('240V · 50Hz · MK-IV', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('rear_rating_decal', rearBadge, matRearDecal, [0.050 * S, 0.026 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const grommetGeo = makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.018 * S],
    [0.007 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(10, 8));
  const grommet = makeMesh('power_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI / 2;
  grommet.position.set(0, L.footH + L.baseH * 0.55, -0.152 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.footH + L.baseH * 0.55, -0.172 * S],
    [0.012 * S, L.footH + 0.016 * S, -0.194 * S],
    [0.044 * S, L.footH + 0.008 * S, -0.184 * S],
    [0.068 * S, L.footH + 0.006 * S, -0.152 * S]
  ], 0.0055 * S, lodSeg(12, 8), lodSeg(8, 6), { capEnds: true });
  const cordMesh = makeMesh('power_cord_stub', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // --- 3. Stainless Steel Mixing Bowl, Handle & Optional Splash Guard ---
  const bowlProfile = [
    [0, 0],
    [L.rBowlBot * 0.96, 0],
    [L.rBowlBot, 0.014 * S],
    [0.095 * S, 0.048 * S],
    [0.107 * S, 0.104 * S],
    [L.rBowlTop, 0.160 * S],
    [L.rBowlTop + 0.008 * S, 0.169 * S],
    [L.rBowlTop + 0.006 * S, L.bowlH],
    [L.rBowlTop - 0.003 * S, L.bowlH],
    [L.rBowlTop - 0.008 * S, 0.158 * S],
    [0.098 * S, 0.102 * S],
    [0.085 * S, 0.048 * S],
    [0.060 * S, 0.016 * S],
    [0, 0.014 * S]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, lodSeg(26, 16));
  const bowlMesh = markNamedPart(makeMesh('mixing_bowl', bowlGeo, matSteel));
  bowlMesh.position.set(0, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Ergonomic curved side handle on +X (macro asymmetry)
  const handleGeo = makeTaperedTube([
    [L.rBowlTop - 0.008 * S, L.bowlBaseY + 0.146 * S, L.bowlZ],
    [L.rBowlTop + 0.036 * S, L.bowlBaseY + 0.142 * S, L.bowlZ],
    [L.rBowlTop + 0.044 * S, L.bowlBaseY + 0.102 * S, L.bowlZ],
    [L.rBowlTop + 0.030 * S, L.bowlBaseY + 0.064 * S, L.bowlZ],
    [0.096 * S, L.bowlBaseY + 0.056 * S, L.bowlZ]
  ], 0.0085 * S, lodSeg(14, 10), lodSeg(10, 8), { profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1], capEnds: true });
  const handleMesh = markNamedPart(makeMesh('bowl_handle', handleGeo, matChrome));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  for (const [bIdx, bx, by] of [[1, L.rBowlTop - 0.002 * S, L.bowlBaseY + 0.146 * S], [2, 0.099 * S, L.bowlBaseY + 0.058 * S]]) {
    const brk = makeMesh(`bowl_handle_bracket_${bIdx}`, bracketGeo, matChrome);
    brk.position.set(bx, by, L.bowlZ);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  if (hasSplashGuard) {
    const guardGeo = makeLatheProfile([
      [0.072 * S, 0.010 * S],
      [L.rBowlTop + 0.004 * S, 0.014 * S],
      [L.rBowlTop + 0.011 * S, 0.008 * S],
      [L.rBowlTop + 0.011 * S, -0.006 * S],
      [L.rBowlTop + 0.005 * S, -0.006 * S],
      [L.rBowlTop + 0.005 * S, 0.006 * S],
      [0.072 * S, 0.004 * S],
      [0.072 * S, 0.010 * S]
    ], lodSeg(24, 14));
    const guardMesh = markNamedPart(makeMesh('bowl_splash_guard', guardGeo, matGlass, false));
    guardMesh.position.set(0, L.bowlTopY, L.bowlZ);
    animGroup.add(guardMesh);
    guardGeo.dispose();

    const chutePts = [
      [-0.032 * S, 0],
      [0.032 * S, 0],
      [0.044 * S, 0.056 * S],
      [-0.044 * S, 0.056 * S]
    ];
    const chuteGeo = makeBeveledExtrude(chutePts, 0.008 * S, 0.002 * S, {
      axis: 'y',
      cornerRadius: 0.008 * S,
      bevelSegments: 1
    });
    const chuteMesh = makeMesh('splash_guard_chute', chuteGeo, matGlass, false);
    chuteMesh.position.set(0.058 * S, L.bowlTopY + 0.022 * S, L.bowlZ + 0.092 * S);
    chuteMesh.rotation.set(-0.42, 0.54, 0);
    animGroup.add(chuteMesh);
    chuteGeo.dispose();
  }

  // --- 4. Articulated Tilt-Head Motor Housing (`lid_pivot` -> `lid_open_offset`) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-52, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.84, 0, 0] });

  const headSegs = lodSeg(18, 12);
  const headGeo = makeLoftSurface(
    [
      [0, L.headCenterY - 0.004 * S, L.headRearZ],
      [0, L.headCenterY + 0.004 * S, -0.042 * S],
      [0, L.headCenterY + 0.008 * S, 0.048 * S],
      [0, L.headCenterY + 0.006 * S, 0.148 * S],
      [0, L.headCenterY, 0.214 * S],
      [0, L.headCenterY - 0.004 * S, L.headFrontZ]
    ],
    [
      { t: 0.0, profile: makeSuperellipsePts(0.036 * S, 0.032 * S, 2.2, headSegs) },
      { t: 0.12, profile: makeSuperellipsePts(0.062 * S, 0.056 * S, 2.4, headSegs) },
      { t: 0.42, profile: makeSuperellipsePts(0.066 * S, 0.060 * S, 2.5, headSegs) },
      { t: 0.74, profile: makeSuperellipsePts(0.064 * S, 0.058 * S, 2.5, headSegs) },
      { t: 0.92, profile: makeSuperellipsePts(0.052 * S, 0.048 * S, 2.4, headSegs) },
      { t: 1.0, profile: makeSuperellipsePts(0.034 * S, 0.034 * S, 2.1, headSegs) }
    ],
    { tubularSeg: lodSeg(16, 10), radialSeg: headSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const headMesh = markNamedPart(makeMesh('motor_head', headGeo, matBody));
  lidOffset.add(headMesh);
  headGeo.dispose();

  // Signature wrap-around chrome trim band
  const bandGeo = makeLoftSurface(
    [
      [0, L.headCenterY + 0.006 * S, -0.022 * S],
      [0, L.headCenterY + 0.008 * S, 0.062 * S],
      [0, L.headCenterY + 0.006 * S, 0.155 * S],
      [0, L.headCenterY + 0.002 * S, 0.198 * S]
    ],
    [
      { t: 0.0, profile: makeSuperellipsePts(0.068 * S, 0.017 * S, 2.8, headSegs) },
      { t: 0.35, profile: makeSuperellipsePts(0.071 * S, 0.018 * S, 2.8, headSegs) },
      { t: 0.78, profile: makeSuperellipsePts(0.069 * S, 0.018 * S, 2.8, headSegs) },
      { t: 1.0, profile: makeSuperellipsePts(0.060 * S, 0.016 * S, 2.6, headSegs) }
    ],
    { tubularSeg: lodSeg(10, 8), radialSeg: headSegs, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const bandMesh = markNamedPart(makeMesh('motor_trim_band', bandGeo, matChrome));
  lidOffset.add(bandMesh);
  bandGeo.dispose();

  // Front attachment hub, medallion cap, thumbscrew & LED status ring
  const hubGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 1.06, 0],
    [L.rHub * 1.06, 0.014 * S],
    [L.rHub, 0.022 * S],
    [L.rHub * 0.92, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('front_attachment_hub', hubGeo, matChrome));
  hubMesh.rotation.x = Math.PI / 2;
  hubMesh.position.set(0, L.headCenterY - 0.004 * S, L.headFrontZ - 0.006 * S);
  lidOffset.add(hubMesh);
  hubGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rHub * 1.03, 0.0042 * S, 8, lodSeg(20, 14));
  const ledRing = markNamedPart(makeMesh('power_status_led', ledRingGeo, matLed, false));
  ledRing.position.set(0, L.headCenterY - 0.004 * S, L.headFrontZ + 0.004 * S);
  lidOffset.add(ledRing);
  ledRingGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_mixer_hub_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP', w * 0.5, h * 0.52, w * 0.68);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.42 });
  mountSurfaceDecal('front_hub_medallion', hubMesh, matHubDecal, [L.rHub * 1.62, L.rHub * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.014 * S],
    [0.013 * S, 0.016 * S],
    [0.013 * S, 0.024 * S],
    [0.009 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(12, 8));
  const thumbScrew = makeMesh('hub_thumbscrew', thumbGeo, matChrome);
  thumbScrew.rotation.z = -Math.PI / 2;
  thumbScrew.position.set(0.044 * S, L.headCenterY - 0.004 * S, L.headFrontZ - 0.022 * S);
  lidOffset.add(thumbScrew);
  thumbGeo.dispose();

  // Rear cooling vent dome & louvers (back_34 detail)
  const rearCapGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.028 * S, 0.018 * S],
    [0, 0.019 * S]
  ], lodSeg(16, 10));
  const rearCap = makeMesh('rear_motor_cap', rearCapGeo, matChrome);
  rearCap.rotation.x = -Math.PI / 2;
  rearCap.position.set(0, L.headCenterY - 0.002 * S, L.headRearZ + 0.006 * S);
  lidOffset.add(rearCap);
  rearCapGeo.dispose();

  const louverGeo = makeRoundedBox(0.042 * S, 0.0045 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matDark);
    lv.position.set(0, L.headCenterY + (0.015 - i * 0.011) * S, L.headRearZ - 0.012 * S);
    lidOffset.add(lv);
  }
  louverGeo.dispose();

  // --- 5. Speed Control Lever (`lever_pivot`) & Scale Plate ---
  const speedPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.092 * S, 0.003 * S, 1, 2.6));
  const speedPlate = markNamedPart(makeMesh('speed_scale_plate', speedPlateGeo, matChrome));
  speedPlate.position.set(0.068 * S, L.headCenterY + 0.006 * S, 0.038 * S);
  lidOffset.add(speedPlate);
  speedPlateGeo.dispose();

  const matSpeedDecal = makeCanvasDecal('mat_mixer_speed_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D4DCE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#20252C';
    ctx2d.fillRect(16, h * 0.44, w - 32, h * 0.16);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    const labels = ['0', '2', '4', '6', '8', '10'];
    for (let i = 0; i < labels.length; i++) {
      const lx = 26 + (i / (labels.length - 1)) * (w - 52);
      ctx2d.fillText(labels[i], lx, h * 0.32, 34);
    }
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('speed_scale_decal', speedPlate, matSpeedDecal, [0.084 * S, 0.022 * S], {
    face: '+x',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', lidOffset, [0.072 * S, L.headCenterY + 0.006 * S, 0.018 * S], {
    role: 'speed_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const leverArmGeo = makeRoundedBox(0.024 * S, 0.007 * S, 0.007 * S, 0.002 * S, 1, 2.2);
  const leverArm = makeMesh('speed_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0.010 * S, 0, 0);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0],
    [0.012 * S, 0.008 * S],
    [0.011 * S, 0.018 * S],
    [0.006 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));
  const leverKnob = makeMesh('speed_lever_knob', leverKnobGeo, matKnob);
  leverKnob.rotation.z = -Math.PI / 2;
  leverKnob.position.set(0.016 * S, 0, 0);
  leverPivot.add(leverKnob);
  leverKnobGeo.dispose();

  // --- 6. Planetary Hub & Rotary Beater Attachment (`beater_pivot`) ---
  const planetaryGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.014 * S],
    [0.036 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  const planetaryHub = markNamedPart(makeMesh('planetary_gear_hub', planetaryGeo, matChrome));
  planetaryHub.position.set(0, -0.006 * S, L.beaterLocalZ);
  lidOffset.add(planetaryHub);
  planetaryGeo.dispose();

  const beaterPivot = markNamedPart(mountPivotAtLocal('beater_pivot', lidOffset, [0, -0.006 * S, L.beaterLocalZ], {
    role: 'rotary_beater',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 90, spinAxis: 'y' }
  }));

  const shaftGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.45, 0],
    [L.rShaft * 1.45, -0.012 * S],
    [L.rShaft, -0.016 * S],
    [L.rShaft, -0.048 * S],
    [0, -0.048 * S]
  ], lodSeg(12, 8));
  const shaftMesh = makeMesh('beater_drive_shaft', shaftGeo, matSteel);
  beaterPivot.add(shaftMesh);
  shaftGeo.dispose();

  if (attachmentType === 'wire_whisk') {
    const ferruleGeo = makeLatheProfile([
      [0, -0.036 * S],
      [0.016 * S, -0.036 * S],
      [0.018 * S, -0.056 * S],
      [0.014 * S, -0.064 * S],
      [0, -0.064 * S]
    ], lodSeg(12, 8));
    const ferrule = markNamedPart(makeMesh('whisk_ferrule', ferruleGeo, matChrome));
    beaterPivot.add(ferrule);
    ferruleGeo.dispose();

    const rWire = 0.0024 * S;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const wMax = (0.046 + (i % 2) * 0.006) * S;
      const yBot = (-0.168 - (i % 2) * 0.003) * S;
      const wirePts = [
        [cx * 0.009 * S, -0.056 * S, cz * 0.009 * S],
        [cx * wMax * 0.86, -0.092 * S, cz * wMax * 0.86],
        [cx * wMax, -0.136 * S, cz * wMax],
        [cx * wMax * 0.56, yBot + 0.006 * S, cz * wMax * 0.56],
        [0, yBot, 0],
        [-cx * wMax * 0.56, yBot + 0.006 * S, -cz * wMax * 0.56],
        [-cx * wMax, -0.136 * S, -cz * wMax],
        [-cx * wMax * 0.86, -0.092 * S, -cz * wMax * 0.86],
        [-cx * 0.009 * S, -0.056 * S, -cz * 0.009 * S]
      ];
      const wireGeo = makeTaperedTube(wirePts, rWire, lodSeg(16, 10), lodSeg(6, 5));
      const wireMesh = makeMesh(`whisk_wire_${i + 1}`, wireGeo, matSteel);
      beaterPivot.add(wireMesh);
      wireGeo.dispose();
    }
  } else if (attachmentType === 'flat_beater') {
    const outerLoop = [
      [-0.015 * S, -0.044 * S],
      [0.015 * S, -0.044 * S],
      [0.054 * S, -0.078 * S],
      [0.052 * S, -0.132 * S],
      [0.032 * S, -0.168 * S],
      [0, -0.172 * S],
      [-0.032 * S, -0.168 * S],
      [-0.052 * S, -0.132 * S],
      [-0.054 * S, -0.078 * S]
    ];
    const holeL = [
      [-0.009 * S, -0.072 * S],
      [-0.036 * S, -0.088 * S],
      [-0.034 * S, -0.128 * S],
      [-0.009 * S, -0.148 * S]
    ];
    const holeR = [
      [0.009 * S, -0.072 * S],
      [0.009 * S, -0.148 * S],
      [0.034 * S, -0.128 * S],
      [0.036 * S, -0.088 * S]
    ];
    const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerLoop, 0.011 * S, 0.003 * S, {
      axis: 'z',
      cornerRadius: 0.006 * S,
      bevelSegments: 1,
      holes: [holeL, holeR]
    }));
    const paddleMesh = markNamedPart(makeMesh('flat_beater_paddle', paddleGeo, matBeater));
    beaterPivot.add(paddleMesh);
    paddleGeo.dispose();
  } else {
    const collarGeo = makeLatheProfile([
      [0, -0.038 * S],
      [0.022 * S, -0.038 * S],
      [0.024 * S, -0.046 * S],
      [0.012 * S, -0.052 * S],
      [0, -0.052 * S]
    ], lodSeg(14, 10));
    const collar = makeMesh('dough_hook_collar', collarGeo, matBeater);
    beaterPivot.add(collar);
    collarGeo.dispose();

    const hookPts = [
      [0, -0.048 * S, 0],
      [0.012 * S, -0.076 * S, 0.010 * S],
      [0.034 * S, -0.106 * S, 0.018 * S],
      [0.038 * S, -0.142 * S, -0.006 * S],
      [0.012 * S, -0.166 * S, -0.026 * S],
      [-0.026 * S, -0.162 * S, -0.010 * S],
      [-0.034 * S, -0.136 * S, 0.016 * S]
    ];
    const hookGeo = makeTaperedTube(
      hookPts,
      [0.0095 * S, 0.009 * S, 0.0085 * S, 0.008 * S, 0.0072 * S, 0.0062 * S, 0.0045 * S],
      lodSeg(18, 12),
      lodSeg(10, 8),
      { capEnds: true }
    );
    const hookMesh = markNamedPart(makeMesh('dough_hook_spiral', hookGeo, matBeater));
    beaterPivot.add(hookMesh);
    hookGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bowlBaseY + 0.055 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.headCenterY + 0.064 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.headCenterY - 0.004 * S, L.headFrontZ + 0.022 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider([baseMesh, neckMesh, bowlMesh], {
    name: 'col_mixer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, hubMesh], {
    name: 'col_mixer_head',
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