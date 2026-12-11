// Asset: tilt_head_stand_mixer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Sculpted retro-modern tilt-head stand mixer with hollow stainless bowl, articulated tilt-head hinge,
// rotary planetary beater hub (wire whisk / flat beater / dough hook), pouring shield, and backlit speed LED.

export const meta = {
  id: 'tilt_head_stand_mixer',
  name: 'Tilt-Head Stand Mixer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'tilt_head_hinge', 'rotary_mixer', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'mixer', 'baking', 'retro', 'countertop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow stainless mixing bowl for dough, batter, or culinary pickups',
    top_stack: 'Top crown of the motor head housing when closed for small props or recipe cards',
    slot_1: 'Front nose attachment hub port for pasta rollers, slicers, or grinder add-ons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'empire_red',
      options: ['empire_red', 'pistachio_cream', 'cobalt_enamel', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    attachmentStyle: {
      type: 'select',
      group: 'structure',
      default: 'wire_whisk',
      options: ['wire_whisk', 'flat_beater', 'dough_hook']
    },
    hasPouringShield: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Empire Red Artisan',
      values: { colorway: 'empire_red', accentColor: '', scale: 1.0, attachmentStyle: 'wire_whisk', hasPouringShield: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Pistachio Dough',
      values: { colorway: 'pistachio_cream', accentColor: '', scale: 0.80, attachmentStyle: 'dough_hook', hasPouringShield: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Pro Cobalt Open Beater',
      values: { colorway: 'cobalt_enamel', accentColor: '', scale: 1.30, attachmentStyle: 'flat_beater', hasPouringShield: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Charcoal Glow',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', scale: 1.05, attachmentStyle: 'wire_whisk', hasPouringShield: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tilted Pistachio Paddle',
      values: { colorway: 'pistachio_cream', accentColor: '#FF9E2C', scale: 1.15, attachmentStyle: 'flat_beater', hasPouringShield: false, openAmount: 0.8, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_espresso_machine',
    'ceramic_mixing_bowl_set',
    'vintage_pop_up_toaster',
    'wooden_rolling_pin_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRecessedPanel,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['empire_red', 'pistachio_cream', 'cobalt_enamel', 'matte_charcoal'], 'empire_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scaleVal = clamp(options.scale, 0.80, 1.35, 1.0);
  const attachmentStyle = pick(options.attachmentStyle, ['wire_whisk', 'flat_beater', 'dough_hook'], 'wire_whisk');
  const hasPouringShield = options.hasPouringShield !== undefined ? Boolean(options.hasPouringShield) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scale: scaleVal, attachmentStyle, hasPouringShield, openAmount, nightMode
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
    empire_red:      { enamel: '#C9323B', coat: '#F4F1EA', steel: '#C8D2DC', chrome: '#DCE4EC', rubber: '#2B3038', dark: '#3D444E', led: '#FF9E2C', badgeBg: '#232830' },
    pistachio_cream: { enamel: '#98C4A8', coat: '#FFF8EE', steel: '#C9D3DC', chrome: '#E0E7EE', rubber: '#333840', dark: '#464E58', led: '#48E5B8', badgeBg: '#26342D' },
    cobalt_enamel:   { enamel: '#2A5BB8', coat: '#F2F5F9', steel: '#C5D0DA', chrome: '#DDE5EE', rubber: '#262B33', dark: '#3A424E', led: '#00E5FF', badgeBg: '#1D2940' },
    matte_charcoal:  { enamel: '#363C46', coat: '#E6E9EE', steel: '#B9C4CF', chrome: '#D5DEE7', rubber: '#1F2329', dark: '#2C313A', led: '#00E5FF', badgeBg: '#1B1F26' }
  };
  const pal = PALETTES[colorway] || PALETTES.empire_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.014 * S;
  const baseH = 0.036 * S;
  const baseTopY = footH + baseH;
  const baseCenterZ = -0.008 * S;
  const baseHalfW = 0.112 * S;
  const baseHalfL = 0.178 * S;

  const bowlZ = 0.058 * S;
  const clampPlateH = 0.012 * S;
  const rClampPlate = 0.078 * S;
  const bowlBaseY = baseTopY + clampPlateH - 0.004 * S;
  const bowlH = 0.178 * S;
  const rBowlBot = 0.068 * S;
  const rBowlTop = 0.106 * S;
  const bowlWall = 0.006 * S;
  const bowlTopY = bowlBaseY + bowlH;

  const pedestalZ = -0.115 * S;
  const hingeY = 0.252 * S;
  const hingeZ = -0.106 * S;

  const headRearZ = -0.072 * S;
  const headFrontZ = 0.232 * S;
  const headCenterY = 0.052 * S;
  const headRx = 0.068 * S;
  const headRy = 0.054 * S;
  const beaterLocalZ = bowlZ - hingeZ;
  const beaterPivotLocalY = -0.018 * S;
  const beaterLen = 0.156 * S;

  const L = strictLayout({
    S, footH, baseH, baseTopY, baseCenterZ, baseHalfW, baseHalfL,
    bowlZ, clampPlateH, rClampPlate, bowlBaseY, bowlH, rBowlBot, rBowlTop, bowlWall, bowlTopY,
    pedestalZ, hingeY, hingeZ,
    headRearZ, headFrontZ, headCenterY, headRx, headRy,
    beaterLocalZ, beaterPivotLocalY, beaterLen
  });

  const isMatteBody = colorway === 'matte_charcoal';
  const matEnamel = makeMat('mat_mixer_enamel', 'primary_surface', {
    color: pal.enamel,
    roughness: isMatteBody ? 0.56 : 0.28,
    metalness: 0.14,
    hdrMetalness: 0.22,
    clearcoat: isMatteBody ? 0.08 : 0.45,
    hdrClearcoat: isMatteBody ? 0.15 : 0.85,
    hdrClearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_mixer_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal',
    microTexture: true,
    normalScale: 0.18
  });
  const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.95
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber',
    microTexture: true,
    normalScale: 0.35
  });
  const matDarkMetal = makeMat('mat_mixer_dark_metal', 'metal_hardware', {
    color: pal.dark,
    roughness: 0.54,
    metalness: 0.44,
    hdrMetalness: 0.72
  });
  const matCoat = makeMat('mat_mixer_coat', 'secondary_trim', {
    color: pal.coat,
    roughness: 0.40,
    metalness: 0.04
  });
  const matShieldGlass = makeMat('mat_shield_glass', 'glass_clear', {
    color: '#DDF2FA',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_mixer_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.empire_red;
    const lHex = rHex(applied.accentColor, p.led);
    const matte = applied.colorway === 'matte_charcoal';
    if (matByName.mat_mixer_enamel) {
      matByName.mat_mixer_enamel.color.set(p.enamel);
      setBasePbr(matByName.mat_mixer_enamel, { roughness: matte ? 0.56 : 0.28, metalness: 0.14, hdrMetalness: 0.22 });
    }
    if (matByName.mat_mixer_steel) matByName.mat_mixer_steel.color.set(p.steel);
    if (matByName.mat_mixer_chrome) matByName.mat_mixer_chrome.color.set(p.chrome);
    if (matByName.mat_mixer_rubber) matByName.mat_mixer_rubber.color.set(p.rubber);
    if (matByName.mat_mixer_dark_metal) matByName.mat_mixer_dark_metal.color.set(p.dark);
    if (matByName.mat_mixer_coat) matByName.mat_mixer_coat.color.set(p.coat);
    if (matByName.mat_mixer_led) {
      matByName.mat_mixer_led.color.set(lHex);
      setDayEmissive(matByName.mat_mixer_led, lHex, 0.22);
      setNightEmissive(matByName.mat_mixer_led, lHex, 1.45);
    }
  });

  // ---- 1. Sculpted Horseshoe Base Plinth & 5 Rubber Feet ----
  const basePts = [];
  const baseArcSeg = lodSeg(14, 10);
  const straightHalf = L.baseHalfL - L.baseHalfW;
  for (let i = 0; i <= baseArcSeg; i++) {
    const a = (i / baseArcSeg) * Math.PI;
    basePts.push([Math.cos(a) * L.baseHalfW, straightHalf + Math.sin(a) * L.baseHalfW]);
  }
  for (let i = 0; i <= baseArcSeg; i++) {
    const a = Math.PI + (i / baseArcSeg) * Math.PI;
    basePts.push([Math.cos(a) * L.baseHalfW, -straightHalf + Math.sin(a) * L.baseHalfW]);
  }
  const baseGeo = makeBeveledExtrude(basePts, L.baseH, 0.011 * S, {
    axis: 'y', bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.12
  });
  const baseMesh = markNamedPart(makeMesh('mixer_base_plinth', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, L.baseCenterZ);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseTrimPts = basePts.map(([px, pz]) => [px * 1.015, pz * 1.012]);
  const baseTrimGeo = makeBeveledExtrude(baseTrimPts, 0.009 * S, 0.003 * S, {
    axis: 'y', bevelSegments: 1, smoothBevel: true
  });
  const baseTrim = makeMesh('mixer_base_trim_ring', baseTrimGeo, matChrome);
  baseTrim.position.set(0, L.footH + 0.008 * S, L.baseCenterZ);
  animGroup.add(baseTrim);
  baseTrimGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.019 * S, 0.005 * S],
    [0.018 * S, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], lodSeg(12, 8));
  const footCoords = [
    [-0.072 * S, 0.105 * S],
    [0.072 * S, 0.105 * S],
    [-0.078 * S, -0.025 * S],
    [0.078 * S, -0.025 * S],
    [0, -0.145 * S]
  ];
  for (const [fi, [fx, fz]] of footCoords.entries()) {
    const foot = makeMesh(`mixer_rubber_foot_${fi + 1}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const clampGeo = makeLatheProfile([
    [0, 0],
    [L.rClampPlate, 0],
    [L.rClampPlate, L.clampPlateH * 0.55],
    [L.rClampPlate - 0.006 * S, L.clampPlateH],
    [L.rBowlBot - 0.006 * S, L.clampPlateH],
    [L.rBowlBot - 0.008 * S, L.clampPlateH * 0.35],
    [0, L.clampPlateH * 0.35]
  ], lodSeg(24, 16));
  const clampPlate = markNamedPart(makeMesh('bowl_clamping_plate', clampGeo, matSteel));
  clampPlate.position.set(0, L.baseTopY - 0.003 * S, L.bowlZ);
  animGroup.add(clampPlate);
  clampGeo.dispose();

  // ---- 2. Curved Rear Pedestal Column, Hinge Saddle & Rear Power Cord ----
  const pedPath = [
    [0, L.baseTopY - 0.008 * S, L.pedestalZ - 0.008 * S],
    [0, L.baseTopY + 0.068 * S, L.pedestalZ - 0.014 * S],
    [0, L.baseTopY + 0.142 * S, L.pedestalZ - 0.005 * S],
    [0, L.hingeY + 0.008 * S, L.hingeZ]
  ];
  const pedStations = [
    { t: 0.0, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.056 * S },
    { t: 0.35, profile: 'circle', scaleX: 0.050 * S, scaleY: 0.048 * S },
    { t: 0.72, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.044 * S },
    { t: 1.0, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.042 * S }
  ];
  const pedGeo = makeLoftSurface(pedPath, pedStations, {
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(18, 12),
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const pedMesh = markNamedPart(makeMesh('mixer_pedestal_column', pedGeo, matEnamel));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const hingeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.028 * S, 0.072 * S, 0.010 * S, 2, 2.5));
  const hingeCollar = makeMesh('hinge_saddle_collar', hingeCollarGeo, matChrome);
  hingeCollar.position.set(0, L.hingeY - 0.004 * S, L.hingeZ);
  animGroup.add(hingeCollar);
  hingeCollarGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.054 * S],
    [0.011 * S, -0.054 * S],
    [0.012 * S, -0.046 * S],
    [0.012 * S, 0.046 * S],
    [0.011 * S, 0.054 * S],
    [0, 0.054 * S]
  ], lodSeg(12, 8));
  const hingePin = makeMesh('hinge_knuckle_pin', hingePinGeo, matSteel);
  hingePin.rotation.z = Math.PI / 2;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.008 * S], [0.009 * S, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(10, 8));
  const grommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI / 2;
  grommet.position.set(0, L.baseTopY + 0.028 * S, L.pedestalZ - 0.052 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0, L.baseTopY + 0.028 * S, L.pedestalZ - 0.060 * S],
    [0.010 * S, L.baseTopY + 0.012 * S, L.pedestalZ - 0.088 * S],
    [0.036 * S, L.footH + 0.010 * S, L.pedestalZ - 0.098 * S],
    [0.068 * S, L.footH + 0.008 * S, L.pedestalZ - 0.072 * S]
  ], 0.0065 * S, lodSeg(14, 10), lodSeg(8, 6), { capEnds: true });
  const cordMesh = makeMesh('rear_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const specPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.8));
  const specPlate = makeMesh('rear_spec_plate', specPlateGeo, matDarkMetal);
  specPlate.position.set(0, L.baseTopY + 0.108 * S, L.pedestalZ - 0.054 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL K-500', w * 0.5, h * 0.42, w - 24);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('325W  230V~50Hz', w * 0.5, h * 0.74, w - 24);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('rear_spec_decal', specPlate, matRearDecal, [0.048 * S, 0.028 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // ---- 3. Hollow Double-Walled Stainless Mixing Bowl, Handle & Optional Pouring Shield ----
  const bowlPairs = [
    [0, 0],
    [L.rBowlBot * 0.92, 0],
    [L.rBowlBot, 0.012 * S],
    [L.rBowlBot * 1.12, L.bowlH * 0.22],
    [L.rBowlTop * 0.94, L.bowlH * 0.60],
    [L.rBowlTop * 0.99, L.bowlH * 0.88],
    [L.rBowlTop + 0.008 * S, L.bowlH * 0.96],
    [L.rBowlTop + 0.006 * S, L.bowlH],
    [L.rBowlTop - L.bowlWall, L.bowlH],
    [L.rBowlTop * 0.94 - L.bowlWall, L.bowlH * 0.86],
    [L.rBowlTop * 0.89 - L.bowlWall, L.bowlH * 0.58],
    [L.rBowlBot * 1.04 - L.bowlWall, L.bowlH * 0.22],
    [L.rBowlBot - L.bowlWall, L.bowlWall + 0.006 * S],
    [0, L.bowlWall]
  ];
  const bowlGeo = makeLatheProfile(bowlPairs, lodSeg(28, 18));
  const bowlMesh = markNamedPart(makeMesh('stainless_mixing_bowl', bowlGeo, matSteel));
  bowlMesh.position.set(0, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const handlePts = [
    [L.rBowlTop * 0.92, L.bowlBaseY + L.bowlH * 0.82, L.bowlZ],
    [L.rBowlTop + 0.036 * S, L.bowlBaseY + L.bowlH * 0.78, L.bowlZ],
    [L.rBowlTop + 0.042 * S, L.bowlBaseY + L.bowlH * 0.50, L.bowlZ],
    [L.rBowlTop + 0.026 * S, L.bowlBaseY + L.bowlH * 0.28, L.bowlZ],
    [L.rBowlBot * 1.06, L.bowlBaseY + L.bowlH * 0.24, L.bowlZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0095 * S, lodSeg(16, 10), lodSeg(10, 6), {
    profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('bowl_ergonomic_handle', handleGeo, matChrome));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  if (hasPouringShield) {
    const shieldGeo = makeLatheProfile([
      [L.rBowlTop - 0.016 * S, 0.004 * S],
      [L.rBowlTop + 0.011 * S, 0.004 * S],
      [L.rBowlTop + 0.011 * S, 0.014 * S],
      [L.rBowlTop - 0.004 * S, 0.024 * S],
      [L.rBowlTop - 0.024 * S, 0.024 * S],
      [L.rBowlTop - 0.024 * S, 0.017 * S],
      [L.rBowlTop - 0.016 * S, 0.012 * S],
      [L.rBowlTop - 0.016 * S, 0.004 * S]
    ], lodSeg(26, 18));
    const shieldRing = markNamedPart(makeMesh('pouring_shield_ring', shieldGeo, matShieldGlass, false));
    shieldRing.position.set(0, L.bowlTopY - 0.006 * S, L.bowlZ);
    animGroup.add(shieldRing);
    shieldGeo.dispose();

    const chuteGeo = makeBeveledExtrude(
      [[-0.036 * S, 0], [0.036 * S, 0], [0.048 * S, 0.056 * S], [-0.048 * S, 0.056 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }
    );
    const chuteMesh = markNamedPart(makeMesh('pouring_shield_chute', chuteGeo, matShieldGlass, false));
    chuteMesh.position.set(-0.068 * S, L.bowlTopY + 0.022 * S, L.bowlZ + 0.088 * S);
    chuteMesh.rotation.set(0.32, -0.58, 0.16);
    animGroup.add(chuteMesh);
    chuteGeo.dispose();

    const clipGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (const [ci, angDeg] of [[1, 35], [2, 155], [3, -110]]) {
      const a = (angDeg * Math.PI) / 180;
      const clip = makeMesh(`pouring_shield_clip_${ci}`, clipGeo, matRubber);
      clip.position.set(Math.cos(a) * (L.rBowlTop + 0.006 * S), L.bowlTopY + 0.002 * S, L.bowlZ + Math.sin(a) * (L.rBowlTop + 0.006 * S));
      clip.rotation.y = -a;
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // ---- 4. Articulated Tilting Motor Head (`lid_pivot` -> `lid_open_offset`) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'tilt_head_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 0.72, 0, 0]
  });

  const headPath = [
    [0, L.headCenterY, L.headRearZ],
    [0, L.headCenterY + 0.003 * S, L.headRearZ + 0.036 * S],
    [0, L.headCenterY + 0.005 * S, 0.045 * S],
    [0, L.headCenterY + 0.002 * S, 0.165 * S],
    [0, L.headCenterY - 0.004 * S, L.headFrontZ - 0.022 * S],
    [0, L.headCenterY - 0.006 * S, L.headFrontZ]
  ];
  const headStations = [
    { t: 0.00, profile: 'circle', scaleX: 0.040 * S, scaleY: 0.036 * S },
    { t: 0.14, profile: 'circle', scaleX: 0.064 * S, scaleY: 0.052 * S },
    { t: 0.48, profile: 'circle', scaleX: L.headRx, scaleY: L.headRy },
    { t: 0.80, profile: 'circle', scaleX: 0.062 * S, scaleY: 0.050 * S },
    { t: 0.93, profile: 'circle', scaleX: 0.052 * S, scaleY: 0.044 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.044 * S, scaleY: 0.042 * S }
  ];
  const headGeo = makeLoftSurface(headPath, headStations, {
    tubularSeg: lodSeg(20, 14),
    radialSeg: lodSeg(24, 16),
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothCapNormals: true
  });
  const headMesh = markNamedPart(makeMesh('motor_head_housing', headGeo, matEnamel));
  lidOffset.add(headMesh);
  headGeo.dispose();

  const rearCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.036 * S, -0.012 * S],
    [0.044 * S, 0.0],
    [0.042 * S, 0.018 * S],
    [0.026 * S, 0.030 * S],
    [0, 0.034 * S]
  ], lodSeg(18, 12));
  const rearCap = markNamedPart(makeMesh('motor_rear_cap', rearCapGeo, matChrome));
  rearCap.rotation.x = -Math.PI / 2;
  rearCap.position.set(0, L.headCenterY, L.headRearZ + 0.004 * S);
  lidOffset.add(rearCap);
  rearCapGeo.dispose();

  const ventGeo = makeRoundedBox(0.044 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`rear_cooling_vent_${vi + 1}`, ventGeo, matDarkMetal);
    vent.position.set(0, L.headCenterY - 0.014 * S + vi * 0.0095 * S, L.headRearZ - 0.025 * S);
    lidOffset.add(vent);
  }
  ventGeo.dispose();

  const topCrestGeo = makeRoundedBox(0.034 * S, 0.014 * S, 0.175 * S, 0.006 * S, 2, 2.6);
  const topCrest = makeMesh('motor_head_top_crest', topCrestGeo, matChrome);
  topCrest.position.set(0, L.headCenterY + L.headRy - 0.002 * S, 0.068 * S);
  lidOffset.add(topCrest);
  topCrestGeo.dispose();

  const trimBandPts = [
    [-L.headRx + 0.002 * S, L.headCenterY, L.headRearZ + 0.035 * S],
    [-L.headRx - 0.004 * S, L.headCenterY + 0.002 * S, 0.055 * S],
    [-0.056 * S, L.headCenterY - 0.003 * S, L.headFrontZ - 0.020 * S],
    [0, L.headCenterY - 0.006 * S, L.headFrontZ + 0.004 * S],
    [0.056 * S, L.headCenterY - 0.003 * S, L.headFrontZ - 0.020 * S],
    [L.headRx + 0.004 * S, L.headCenterY + 0.002 * S, 0.055 * S],
    [L.headRx - 0.002 * S, L.headCenterY, L.headRearZ + 0.035 * S]
  ];
  const trimBandGeo = makeTaperedTube(trimBandPts, 0.011 * S, lodSeg(26, 18), lodSeg(8, 6), {
    profile: 'strap', aspect: 2.0, normalHint: [0, 1, 0], capEnds: true
  });
  const trimBand = markNamedPart(makeMesh('motor_chrome_trim_band', trimBandGeo, matSteel));
  lidOffset.add(trimBand);
  trimBandGeo.dispose();

  const sidePlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.024 * S, 0.118 * S, 0.003 * S, 1, 2.8));
  const matBrandDecal = makeCanvasDecal('mat_mixer_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ARTISAN PRO', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35 });

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const plaque = makeMesh(`side_brand_plaque_${sideTag}`, sidePlaqueGeo, matChrome);
    plaque.position.set(sx * (L.headRx + 0.002 * S), L.headCenterY + 0.002 * S, 0.068 * S);
    lidOffset.add(plaque);
    mountSurfaceDecal(`side_brand_decal_${sideTag}`, plaque, matBrandDecal, [0.106 * S, 0.018 * S], {
      face: sx > 0 ? '+x' : '-x', surfaceOffset: 0.003 * S, parent: lidOffset
    });
  }
  sidePlaqueGeo.dispose();

  // ---- Front Attachment Hub & Thumbscrew ----
  const hubBezelGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.040 * S, -0.014 * S],
    [0.042 * S, 0.006 * S],
    [0.038 * S, 0.018 * S],
    [0.032 * S, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(20, 14));
  const hubBezel = markNamedPart(makeMesh('front_attachment_hub', hubBezelGeo, matChrome));
  hubBezel.rotation.x = Math.PI / 2;
  hubBezel.position.set(0, L.headCenterY - 0.006 * S, L.headFrontZ - 0.002 * S);
  lidOffset.add(hubBezel);
  hubBezelGeo.dispose();

  const matHubCapDecal = makeCanvasDecal('mat_hub_cap_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HUB', cx, cy + 9, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.26, metalness: 0.35 });
  mountSurfaceDecal('front_hub_emblem', hubBezel, matHubCapDecal, [0.056 * S, 0.056 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.003 * S, parent: lidOffset
  });

  const thumbStemGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.016 * S], [0.013 * S, 0.018 * S], [0.013 * S, 0.028 * S], [0, 0.028 * S]
  ], lodSeg(12, 8));
  const thumbScrew = makeMesh('hub_thumbscrew_knob', thumbStemGeo, matChrome);
  thumbScrew.rotation.z = -Math.PI / 2;
  thumbScrew.position.set(0.036 * S, L.headCenterY - 0.006 * S, L.headFrontZ + 0.004 * S);
  lidOffset.add(thumbScrew);
  thumbStemGeo.dispose();

  // ---- 5. Speed Control Lever (`lever_pivot`), LED Ring & Tilt-Lock Lever ----
  const speedBayGeo = makeRecessedPanel(0.012 * S, 0.024 * S, 0.092 * S, 0.004 * S, 0.006 * S, 0.002 * S, { upAxis: '+x' });
  const speedBay = makeMesh('speed_control_bay', speedBayGeo, matDarkMetal);
  speedBay.position.set(L.headRx - 0.002 * S, L.headCenterY - 0.022 * S, 0.038 * S);
  lidOffset.add(speedBay);
  speedBayGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', lidOffset, [L.headRx + 0.004 * S, L.headCenterY - 0.022 * S, 0.038 * S], {
    role: 'speed_selector_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pos_offset', { rot: [nightMode ? -0.35 : 0.25, 0, 0] });
  const leverArmGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.5);
  const leverArm = makeMesh('speed_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0.008 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, -0.008 * S], [0.009 * S, -0.008 * S], [0.011 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(12, 8));
  const leverKnob = markNamedPart(makeMesh('speed_lever_knob', leverKnobGeo, matRubber));
  leverKnob.rotation.z = Math.PI / 2;
  leverKnob.position.set(0.018 * S, 0, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 8, lodSeg(16, 12));
  const ledRing = markNamedPart(makeMesh('power_status_led_ring', ledRingGeo, matLed, false));
  ledRing.rotation.y = Math.PI / 2;
  ledRing.position.set(L.headRx + 0.006 * S, L.headCenterY - 0.022 * S, 0.096 * S);
  lidOffset.add(ledRing);
  ledRingGeo.dispose();

  const lockSlotGeo = makeRoundedBox(0.010 * S, 0.018 * S, 0.058 * S, 0.003 * S, 1, 2.5);
  const lockSlot = makeMesh('tilt_lock_slot', lockSlotGeo, matDarkMetal);
  lockSlot.position.set(-L.headRx + 0.001 * S, L.headCenterY - 0.022 * S, 0.026 * S);
  lidOffset.add(lockSlot);
  lockSlotGeo.dispose();

  const lockKnobGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const lockKnob = makeMesh('tilt_lock_knob', lockKnobGeo, matRubber);
  lockKnob.position.set(-L.headRx - 0.008 * S, L.headCenterY - 0.022 * S, openAmount > 0.05 ? 0.040 * S : 0.014 * S);
  lidOffset.add(lockKnob);
  lockKnobGeo.dispose();

  // ---- 6. Planetary Gear Hub & Articulated Rotary Beater (`beater_pivot`) ----
  const planetGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.038 * S, 0.014 * S],
    [0.032 * S, 0.024 * S],
    [0, 0.024 * S]
  ], lodSeg(20, 14));
  const planetHub = markNamedPart(makeMesh('planetary_gear_hub', planetGeo, matChrome));
  planetHub.position.set(0, -0.014 * S, L.beaterLocalZ);
  lidOffset.add(planetHub);
  planetGeo.dispose();

  const beaterPivot = markNamedPart(mountPivotAtLocal('beater_pivot', lidOffset, [0, L.beaterPivotLocalY, L.beaterLocalZ], {
    role: 'rotary_beater',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'y' }
  }));

  const shaftGeo = makeLatheProfile([
    [0, 0.014 * S],
    [0.011 * S, 0.014 * S],
    [0.011 * S, -0.026 * S],
    [0.015 * S, -0.032 * S],
    [0.013 * S, -0.044 * S],
    [0, -0.044 * S]
  ], lodSeg(14, 10));
  const beaterShaft = markNamedPart(makeMesh('beater_drive_shaft', shaftGeo, matSteel));
  beaterPivot.add(beaterShaft);
  shaftGeo.dispose();

  if (attachmentStyle === 'wire_whisk') {
    const wireCount = 6;
    for (let wi = 0; wi < wireCount; wi++) {
      const a = (wi / wireCount) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const rLoop = 0.046 * S;
      const wirePts = [
        [ca * 0.008 * S, -0.036 * S, sa * 0.008 * S],
        [ca * rLoop * 0.78, -0.072 * S, sa * rLoop * 0.78],
        [ca * rLoop, -0.118 * S, sa * rLoop],
        [ca * rLoop * 0.62, -0.148 * S, sa * rLoop * 0.62],
        [0, -L.beaterLen, 0],
        [-ca * rLoop * 0.62, -0.148 * S, -sa * rLoop * 0.62],
        [-ca * rLoop, -0.118 * S, -sa * rLoop],
        [-ca * rLoop * 0.78, -0.072 * S, -sa * rLoop * 0.78],
        [-ca * 0.008 * S, -0.036 * S, -sa * 0.008 * S]
      ];
      const wireGeo = makeTaperedTube(wirePts, 0.0024 * S, lodSeg(18, 12), lodSeg(6, 5), { capEnds: true });
      const wireMesh = makeMesh(`whisk_wire_loop_${wi + 1}`, wireGeo, matSteel);
      beaterPivot.add(wireMesh);
      wireGeo.dispose();
    }
  } else if (attachmentStyle === 'flat_beater') {
    const paddleRimPts = [
      [0, -0.036 * S, 0],
      [0.042 * S, -0.056 * S, 0],
      [0.048 * S, -0.112 * S, 0],
      [0.026 * S, -L.beaterLen, 0],
      [-0.026 * S, -L.beaterLen, 0],
      [-0.048 * S, -0.112 * S, 0],
      [-0.042 * S, -0.056 * S, 0],
      [0, -0.036 * S, 0]
    ];
    const rimGeo = makeTaperedTube(paddleRimPts, 0.0062 * S, lodSeg(20, 14), lodSeg(8, 6), {
      profile: 'strap', aspect: 1.5, normalHint: [0, 0, 1], capEnds: true
    });
    const paddleRim = markNamedPart(makeMesh('flat_beater_rim', rimGeo, matCoat));
    beaterPivot.add(paddleRim);
    rimGeo.dispose();

    const spineGeo = makeRoundedBox(0.010 * S, 0.114 * S, 0.011 * S, 0.003 * S, 1, 2.5);
    const spine = makeMesh('flat_beater_spine', spineGeo, matCoat);
    spine.position.set(0, -0.095 * S, 0);
    beaterPivot.add(spine);
    spineGeo.dispose();

    const ribGeo = makeRoundedBox(0.076 * S, 0.009 * S, 0.009 * S, 0.003 * S, 1, 2.5);
    for (const [ri, ry] of [[1, -0.082 * S], [2, -0.122 * S]]) {
      const rib = makeMesh(`flat_beater_cross_rib_${ri}`, ribGeo, matCoat);
      rib.position.set(0, ry, 0);
      beaterPivot.add(rib);
    }
    ribGeo.dispose();
  } else {
    const collarGeo = makeLatheProfile([
      [0, -0.028 * S], [0.028 * S, -0.032 * S], [0.030 * S, -0.038 * S], [0.012 * S, -0.042 * S], [0, -0.042 * S]
    ], lodSeg(16, 10));
    const doughCollar = makeMesh('dough_hook_guard_collar', collarGeo, matCoat);
    beaterPivot.add(doughCollar);
    collarGeo.dispose();

    const hookPts = [
      [0, -0.036 * S, 0],
      [0.018 * S, -0.058 * S, 0.012 * S],
      [0.036 * S, -0.092 * S, 0.004 * S],
      [0.024 * S, -0.128 * S, -0.024 * S],
      [-0.016 * S, -0.148 * S, -0.016 * S],
      [-0.030 * S, -L.beaterLen, 0.014 * S]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.0085 * S, 0.0085 * S, 0.0080 * S, 0.0075 * S, 0.0068 * S, 0.0052 * S], lodSeg(20, 14), lodSeg(10, 8), {
      capEnds: true
    });
    const doughHook = markNamedPart(makeMesh('spiral_dough_hook', hookGeo, matCoat));
    beaterPivot.add(doughHook);
    hookGeo.dispose();
  }

  // ---- 7. Standard Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.bowlBaseY + L.bowlH * 0.42, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.headCenterY + L.headRy + 0.006 * S, 0.068 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.headCenterY - 0.006 * S, L.headFrontZ + 0.020 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([baseMesh, pedMesh, bowlMesh], {
    name: 'col_mixer_base_bowl',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([headMesh, hubBezel], {
    name: 'col_mixer_head',
    type: 'box',
    parentNode: lidOffset,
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