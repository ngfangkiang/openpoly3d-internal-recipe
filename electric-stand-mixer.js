// Asset: electric_stand_mixer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Tilt-head cast-enamel stand mixer with brushed stainless bowl, planetary beater & optional splash guard.
export const meta = {
  id: 'electric_stand_mixer',
  name: 'Electric Stand Mixer',
  pack: 'retro_tech',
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
  affordances: ['placeable_floor', 'openable_container', 'rotary_mechanism', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'mixer', 'retro', 'baking', 'countertop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stainless steel mixing bowl for ingredients, batter, or small kitchen props',
    top_stack: 'Top crown of tilting motor head for resting measuring spoons or recipe cards',
    custom_hub_port: 'Front nose power hub for mounting pasta rollers, meat grinders, or accessory tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cherry_red',
      options: ['cherry_red', 'pistachio_cream', 'matte_obsidian']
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Cherry Whisk',
      values: { colorway: 'cherry_red', accentColor: '', attachmentType: 'wire_whisk', hasSplashGuard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Countertop Beater',
      values: { colorway: 'pistachio_cream', accentColor: '', attachmentType: 'flat_beater', hasSplashGuard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Pro Bakery Dough Mixer',
      values: { colorway: 'matte_obsidian', accentColor: '#FF9E2C', attachmentType: 'dough_hook', hasSplashGuard: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Kitchen Standby',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', attachmentType: 'wire_whisk', hasSplashGuard: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Pistachio Paddle',
      values: { colorway: 'pistachio_cream', accentColor: '#FF3B6B', attachmentType: 'flat_beater', hasSplashGuard: true, openAmount: 0.6, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'retro_espresso_machine',
    'ceramic_mixing_bowl_set',
    'vintage_kitchen_scale',
    'artisan_toaster_oven'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cherry_red', 'pistachio_cream', 'matte_obsidian'], 'cherry_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const attachmentType = pick(options.attachmentType, ['wire_whisk', 'flat_beater', 'dough_hook'], 'wire_whisk');
  const hasSplashGuard = options.hasSplashGuard !== undefined ? Boolean(options.hasSplashGuard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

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
    cherry_red:      { body: '#C93B4B', trim: '#D6DEE6', chrome: '#C4CFD9', dark: '#363C45', bowl: '#B8C4D0', batter: '#FFF4DC', led: '#00E5FF', bodyRough: 0.24 },
    pistachio_cream: { body: '#9EC5A8', trim: '#F4EDE0', chrome: '#C8D2DC', dark: '#464C54', bowl: '#BCC7D2', batter: '#FCE8B2', led: '#FF9E2C', bodyRough: 0.28 },
    matte_obsidian:  { body: '#31363F', trim: '#D4A24C', chrome: '#B8C4D0', dark: '#23272E', bowl: '#AEB9C5', batter: '#F7E7CE', led: '#00E5FF', bodyRough: 0.44 }
  };
  const pal = PALETTES[colorway] || PALETTES.cherry_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const footH = 0.014 * S;
  const baseThick = 0.036 * S;
  const baseTopY = footH + baseThick;
  const bowlZ = 0.056 * S;
  const bowlBaseY = baseTopY + 0.008 * S;
  const bowlH = 0.156 * S;
  const bowlTopY = bowlBaseY + bowlH;
  const rBowlBot = 0.068 * S;
  const rBowlRim = 0.114 * S;
  const hingeY = 0.268 * S;
  const hingeZ = -0.098 * S;
  const headRearZ = -0.092 * S;
  const headFrontZ = 0.218 * S;
  const headRx = 0.066 * S;
  const headRy = 0.062 * S;
  const beaterLocalZ = bowlZ - hingeZ;
  const beaterHubY = -0.058 * S;

  const L = strictLayout({
    S, footH, baseThick, baseTopY, bowlZ, bowlBaseY, bowlH, bowlTopY,
    rBowlBot, rBowlRim, hingeY, hingeZ, headRearZ, headFrontZ,
    headRx, headRy, beaterLocalZ, beaterHubY
  });

  const matBody = makeMat('mat_mixer_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: 0.14,
    clearcoat: colorway === 'matte_obsidian' ? 0.12 : 0.65,
    clearcoatRoughness: 0.14,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_mixer_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_mixer_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.20,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBowl = makeMat('mat_mixer_bowl', 'metal_hardware', {
    color: pal.bowl,
    roughness: 0.23,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_mixer_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.64,
    metalness: 0.28,
    microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_mixer_rubber', 'secondary_trim', {
    color: '#2A2E35',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBatter = makeMat('mat_mixer_batter', 'secondary_trim', {
    color: pal.batter,
    roughness: 0.34,
    metalness: 0.02
  });
  const matPaddleCoat = makeMat('mat_mixer_paddle', 'primary_surface', {
    color: '#F4EFE6',
    roughness: 0.32,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_mixer_splash_glass', 'glass_clear', {
    color: '#D8F1FC',
    roughness: 0.10,
    metalness: 0.06,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_mixer_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cherry_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mixer_body) {
      matByName.mat_mixer_body.color.set(p.body);
      setBasePbr(matByName.mat_mixer_body, { roughness: p.bodyRough });
    }
    if (matByName.mat_mixer_trim) matByName.mat_mixer_trim.color.set(p.trim);
    if (matByName.mat_mixer_chrome) matByName.mat_mixer_chrome.color.set(p.chrome);
    if (matByName.mat_mixer_bowl) matByName.mat_mixer_bowl.color.set(p.bowl);
    if (matByName.mat_mixer_dark) matByName.mat_mixer_dark.color.set(p.dark);
    if (matByName.mat_mixer_batter) matByName.mat_mixer_batter.color.set(p.batter);
    if (matByName.mat_mixer_led) {
      matByName.mat_mixer_led.color.set(lHex);
      setDayEmissive(matByName.mat_mixer_led, lHex, 0.20);
      setNightEmissive(matByName.mat_mixer_led, lHex, 1.45);
    }
  });

  // 1. Base Rubber Feet & Teardrop Cast-Metal Deck
  const footGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.019 * S, 0.005 * S], [0.016 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 14);
  const footCoords = [
    ['fl', 0.088 * S, 0.118 * S],
    ['fr', -0.088 * S, 0.118 * S],
    ['bl', 0.066 * S, -0.145 * S],
    ['br', -0.066 * S, -0.145 * S]
  ];
  for (const [tag, fx, fz] of footCoords) {
    const foot = makeMesh(`mixer_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const basePts = [];
  const baseSamples = 28;
  for (let i = 0; i < baseSamples; i++) {
    const a = (i / baseSamples) * Math.PI * 2;
    const sinA = Math.sin(a);
    const cosA = Math.cos(a);
    const frontBlend = 0.5 + 0.5 * cosA;
    const rx = (0.086 + 0.036 * frontBlend) * S;
    const rz = 0.175 * S;
    basePts.push([sinA * rx, cosA * rz - 0.008 * S]);
  }
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.baseThick, 0.010 * S, {
    axis: 'y', bevelSegments: 2, smoothBevel: true
  }));
  const baseMesh = markNamedPart(makeMesh('mixer_base_deck', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseThick * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plateGeo = makeLatheProfile([
    [0, 0], [0.078 * S, 0], [0.080 * S, 0.004 * S], [0.072 * S, 0.011 * S], [0, 0.011 * S]
  ], 24);
  const plateMesh = markNamedPart(makeMesh('mixer_bowl_plate', plateGeo, matChrome));
  plateMesh.position.set(0, L.baseTopY - 0.002 * S, L.bowlZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + 0.3;
    const lug = makeMesh(`mixer_plate_lug_${i + 1}`, lugGeo, matDark);
    lug.position.set(Math.sin(ang) * 0.071 * S, L.baseTopY + 0.008 * S, L.bowlZ + Math.cos(ang) * 0.071 * S);
    lug.rotation.y = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 2. Curved Rear Pedestal Neck Column, Hinge Knuckle & Lock Lever
  const neckPath = [
    [0, L.baseTopY - 0.010 * S, -0.105 * S],
    [0, L.baseTopY + 0.055 * S, -0.122 * S],
    [0, L.baseTopY + 0.135 * S, -0.118 * S],
    [0, L.hingeY - 0.012 * S, L.hingeZ - 0.004 * S],
    [0, L.hingeY + 0.008 * S, L.hingeZ + 0.006 * S]
  ];
  const neckGeo = makeLoftSurface(neckPath, [
    { t: 0.00, profile: 'circle', scaleX: 0.068 * S, scaleY: 0.064 * S },
    { t: 0.30, profile: 'circle', scaleX: 0.054 * S, scaleY: 0.056 * S },
    { t: 0.70, profile: 'circle', scaleX: 0.048 * S, scaleY: 0.052 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.044 * S }
  ], { tubularSeg: 16, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
  const neckMesh = markNamedPart(makeMesh('mixer_neck_column', neckGeo, matBody));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.056 * S], [0.018 * S, -0.056 * S], [0.022 * S, -0.048 * S],
    [0.022 * S, 0.048 * S], [0.018 * S, 0.056 * S], [0, 0.056 * S]
  ], 18);
  const knuckleMesh = markNamedPart(makeMesh('mixer_hinge_knuckle', knuckleGeo, matChrome));
  knuckleMesh.rotation.z = Math.PI * 0.5;
  knuckleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  const lockPivot = markNamedPart(mountPivotAtLocal('lock_lever_pivot', animGroup, [-0.048 * S, L.hingeY - 0.042 * S, L.hingeZ + 0.012 * S], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] }
  }));
  const lockOffset = makeOffsetGroup(lockPivot, 'lock_lever_offset', { rot: [openAmount * 0.42, 0, 0] });
  const lockStalk = makeStrutBetween('mixer_lock_stalk', [0.012 * S, 0, 0], [-0.024 * S, 0, 0.018 * S], [0.005 * S, 0.004 * S], matChrome, { parent: lockOffset });
  const lockKnobGeo = makeLatheProfile([
    [0, -0.009 * S], [0.009 * S, -0.008 * S], [0.011 * S, 0], [0.009 * S, 0.008 * S], [0, 0.009 * S]
  ], 14);
  const lockKnob = makeMesh('mixer_lock_knob', lockKnobGeo, matDark);
  lockKnob.rotation.z = Math.PI * 0.5;
  lockKnob.position.set(-0.026 * S, 0, 0.020 * S);
  lockOffset.add(lockKnob);
  lockKnobGeo.dispose();

  // Rear Power Cord Grommet & Neatly Coiled Cord (Back-3/4 Polish)
  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.012 * S, 0.016 * S], [0.008 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const grommet = makeMesh('mixer_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(0, L.baseTopY + 0.024 * S, -0.158 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [0, L.baseTopY + 0.024 * S, -0.172 * S],
    [-0.028 * S, L.footH + 0.026 * S, -0.198 * S],
    [-0.072 * S, L.footH + 0.008 * S, -0.188 * S],
    [-0.095 * S, L.footH + 0.008 * S, -0.145 * S],
    [-0.078 * S, L.footH + 0.009 * S, -0.115 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0052 * S, 18, 8, { profile: 'round' });
  const cordMesh = makeMesh('mixer_power_cord', cordGeo, matRubber);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.6));
  const plugMesh = makeMesh('mixer_power_plug', plugGeo, matDark);
  plugMesh.position.set(-0.074 * S, L.footH + 0.010 * S, -0.104 * S);
  plugMesh.rotation.y = 0.55;
  animGroup.add(plugMesh);
  plugGeo.dispose();

  // 3. Double-Walled Stainless Steel Mixing Bowl, Handle, Batter & Optional Splash Guard
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rBowlBot, 0],
    [L.rBowlBot + 0.004 * S, 0.012 * S],
    [0.092 * S, 0.044 * S],
    [0.108 * S, 0.098 * S],
    [L.rBowlRim, L.bowlH - 0.008 * S],
    [L.rBowlRim + 0.008 * S, L.bowlH],
    [L.rBowlRim + 0.004 * S, L.bowlH + 0.005 * S],
    [L.rBowlRim - 0.006 * S, L.bowlH + 0.003 * S],
    [L.rBowlRim - 0.009 * S, L.bowlH - 0.012 * S],
    [0.098 * S, 0.096 * S],
    [0.082 * S, 0.044 * S],
    [L.rBowlBot - 0.010 * S, 0.015 * S],
    [0, 0.012 * S]
  ], 28);
  const bowlMesh = markNamedPart(makeMesh('mixer_bowl', bowlGeo, matBowl));
  bowlMesh.position.set(0, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const handlePts = [
    [0.102 * S, L.bowlBaseY + L.bowlH * 0.80, L.bowlZ],
    [0.146 * S, L.bowlBaseY + L.bowlH * 0.78, L.bowlZ],
    [0.156 * S, L.bowlBaseY + L.bowlH * 0.54, L.bowlZ],
    [0.142 * S, L.bowlBaseY + L.bowlH * 0.30, L.bowlZ],
    [0.088 * S, L.bowlBaseY + L.bowlH * 0.25, L.bowlZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.0085 * S, 18, 10, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
  const handleMesh = markNamedPart(makeMesh('mixer_bowl_handle', handleGeo, matChrome));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const batterGeo = makeLatheProfile([
    [0, 0],
    [0.072 * S, 0],
    [0.084 * S, 0.024 * S],
    [0.088 * S, 0.040 * S],
    [0.068 * S, 0.046 * S],
    [0.042 * S, 0.041 * S],
    [0.020 * S, 0.048 * S],
    [0, 0.043 * S]
  ], 22);
  const batterMesh = markNamedPart(makeMesh('mixer_batter_swirl', batterGeo, matBatter));
  batterMesh.position.set(0, L.bowlBaseY + 0.013 * S, L.bowlZ);
  animGroup.add(batterMesh);
  batterGeo.dispose();

  if (hasSplashGuard) {
    const splashGeo = makeLatheProfile([
      [0.078 * S, 0.005 * S],
      [L.rBowlRim + 0.008 * S, 0.005 * S],
      [L.rBowlRim + 0.013 * S, 0.001 * S],
      [L.rBowlRim + 0.013 * S, -0.014 * S],
      [L.rBowlRim + 0.009 * S, -0.014 * S],
      [L.rBowlRim + 0.008 * S, -0.001 * S],
      [0.078 * S, 0.001 * S],
      [0.078 * S, 0.005 * S]
    ], 28);
    const splashMesh = markNamedPart(makeMesh('mixer_splash_guard', splashGeo, matGlass, false));
    splashMesh.position.set(0, L.bowlTopY + 0.005 * S, L.bowlZ);
    animGroup.add(splashMesh);
    splashGeo.dispose();

    const chuteGeo = makeBeveledExtrude([
      [-0.036 * S, 0], [0.036 * S, 0], [0.048 * S, 0.056 * S], [-0.048 * S, 0.056 * S]
    ], 0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const chuteMesh = makeMesh('mixer_pour_chute', chuteGeo, matGlass, false);
    chuteMesh.position.set(-0.078 * S, L.bowlTopY + 0.020 * S, L.bowlZ + 0.088 * S);
    chuteMesh.rotation.set(0.46, -0.72, 0.0);
    animGroup.add(chuteMesh);
    chuteGeo.dispose();
  }

  // 4. Tilting Motor Head (Zeroed Hinge Pivot -> Offset Group)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'tilt_head_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.74, 0, 0] });

  const headPath = [
    [0, 0.022 * S, L.headRearZ],
    [0, 0.026 * S, -0.035 * S],
    [0, 0.028 * S, 0.055 * S],
    [0, 0.024 * S, 0.145 * S],
    [0, 0.016 * S, L.headFrontZ]
  ];
  const headGeo = makeLoftSurface(headPath, [
    { t: 0.00, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.042 * S },
    { t: 0.16, profile: 'circle', scaleX: L.headRx, scaleY: L.headRy },
    { t: 0.56, profile: 'circle', scaleX: L.headRx * 1.03, scaleY: L.headRy * 1.02 },
    { t: 0.86, profile: 'circle', scaleX: 0.056 * S, scaleY: 0.054 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.032 * S }
  ], { tubularSeg: 22, radialSeg: 22, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] });
  const headMesh = markNamedPart(makeMesh('mixer_motor_head', headGeo, matBody));
  lidOffset.add(headMesh);
  headGeo.dispose();

  // Signature Metallic Trim Band & Heritage Nameplate Decals
  const bandPts = [
    [-0.060 * S, 0.024 * S, -0.048 * S],
    [-0.070 * S, 0.025 * S, 0.045 * S],
    [-0.062 * S, 0.021 * S, 0.135 * S],
    [0, 0.015 * S, 0.195 * S],
    [0.062 * S, 0.021 * S, 0.135 * S],
    [0.070 * S, 0.025 * S, 0.045 * S],
    [0.060 * S, 0.024 * S, -0.048 * S]
  ];
  const bandGeo = makeTaperedTube(bandPts, 0.011 * S, 26, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
  const bandMesh = markNamedPart(makeMesh('mixer_trim_band', bandGeo, matTrim));
  lidOffset.add(bandMesh);
  bandGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_mixer_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F7F9FC';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARTISAN 600', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.30 });

  for (const [sideTag, faceDir] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`mixer_badge_${sideTag}`, headMesh, matBadgeDecal, [0.105 * S, 0.024 * S], {
      face: faceDir,
      offsetUV: [0.010 * S, -0.002 * S],
      surfaceOffset: 0.0055 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  // Front Attachment Power Hub Cap + Circular Emblem + Thumbscrew
  const hubCapGeo = makeLatheProfile([
    [0, 0], [0.035 * S, 0], [0.036 * S, 0.012 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]
  ], 20);
  const hubCap = markNamedPart(makeMesh('mixer_hub_cap', hubCapGeo, matChrome));
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0.016 * S, L.headFrontZ - 0.006 * S);
  lidOffset.add(hubCap);
  hubCapGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_mixer_hub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E343E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HUB', w * 0.5, h * 0.52, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.24, metalness: 0.42 });

  mountSurfaceDecal('mixer_hub_emblem', hubCap, matHubDecal, [0.052 * S, 0.052 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const thumbGeo = makeLatheProfile([
    [0, 0], [0.006 * S, 0], [0.006 * S, 0.016 * S], [0.012 * S, 0.018 * S],
    [0.012 * S, 0.026 * S], [0, 0.026 * S]
  ], 14);
  const thumbScrew = makeMesh('mixer_hub_thumbscrew', thumbGeo, matChrome);
  thumbScrew.rotation.z = -Math.PI * 0.5;
  thumbScrew.position.set(0.036 * S, 0.018 * S, L.headFrontZ - 0.024 * S);
  lidOffset.add(thumbScrew);
  thumbGeo.dispose();

  // Rear Motor Cooling Vent & Top Spine Accent (Back-3/4 & Top-Down Polish)
  const rearVentGeo = makeRecessedPanel(0.068 * S, 0.054 * S, 0.020 * S, 0.009 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('mixer_rear_vent', rearVentGeo, matDark));
  rearVent.position.set(0, 0.022 * S, L.headRearZ + 0.004 * S);
  lidOffset.add(rearVent);
  rearVentGeo.dispose();

  const slatGeo = makeRoundedBox(0.048 * S, 0.0045 * S, 0.006 * S, 0.0015 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`mixer_vent_slat_${i + 1}`, slatGeo, matChrome);
    slat.position.set(0, 0.007 * S + i * 0.010 * S, L.headRearZ - 0.004 * S);
    lidOffset.add(slat);
  }
  slatGeo.dispose();

  const crownFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.010 * S, 0.165 * S, 0.004 * S, 1, 2.4));
  const crownFin = makeMesh('mixer_crown_ridge', crownFinGeo, matTrim);
  crownFin.position.set(0, 0.086 * S, 0.045 * S);
  lidOffset.add(crownFin);
  crownFinGeo.dispose();

  // Speed Control Bezel, LED Status Ring & Lever Pivot (+X Side)
  const speedBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, 0.105 * S, 0.005 * S, 1, 2.6));
  const speedBezel = markNamedPart(makeMesh('mixer_speed_bezel', speedBezelGeo, matDark));
  speedBezel.position.set(L.headRx + 0.002 * S, 0.012 * S, -0.002 * S);
  lidOffset.add(speedBezel);
  speedBezelGeo.dispose();

  const matSpeedDecal = makeCanvasDecal('mat_mixer_speed_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0  2  4  6  8  10', w * 0.5, h * 0.5, w - 16);
  }, { width: 256, height: 48, roughness: 0.30, metalness: 0.10 });
  mountSurfaceDecal('mixer_speed_scale', speedBezel, matSpeedDecal, [0.088 * S, 0.016 * S], {
    face: '+x',
    offsetUV: [0, 0.007 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const ledGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 8, 18);
  const ledMesh = markNamedPart(makeMesh('mixer_led_ring', ledGeo, matLed, false));
  ledMesh.rotation.y = Math.PI * 0.5;
  ledMesh.position.set(L.headRx + 0.010 * S, 0.012 * S, 0.056 * S);
  lidOffset.add(ledMesh);
  ledGeo.dispose();

  const speedPivot = markNamedPart(mountPivotAtLocal('speed_lever_pivot', lidOffset, [L.headRx + 0.006 * S, 0.006 * S, -0.004 * S], {
    role: 'speed_selector',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const speedOffset = makeOffsetGroup(speedPivot, 'speed_lever_offset', { rot: [nightMode ? -0.32 : 0.0, 0, 0] });
  makeStrutBetween('mixer_speed_stalk', [-0.004 * S, 0, 0], [0.022 * S, -0.006 * S, 0], [0.004 * S, 0.0038 * S], matChrome, { parent: speedOffset });
  const speedKnobGeo = makeLatheProfile([
    [0, -0.008 * S], [0.009 * S, -0.007 * S], [0.011 * S, 0], [0.009 * S, 0.007 * S], [0, 0.008 * S]
  ], 14);
  const speedKnob = makeMesh('mixer_speed_knob', speedKnobGeo, matDark);
  speedKnob.rotation.z = Math.PI * 0.5;
  speedKnob.position.set(0.024 * S, -0.006 * S, 0);
  speedOffset.add(speedKnob);
  speedKnobGeo.dispose();

  // 5. Planetary Gearbox Collar & Rotary Beater Attachment
  const skirtGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.044 * S, 0.010 * S], [0.048 * S, 0.028 * S], [0, 0.028 * S]
  ], 22);
  const skirtMesh = markNamedPart(makeMesh('mixer_planetary_skirt', skirtGeo, matChrome));
  skirtMesh.position.set(0, L.beaterHubY + 0.004 * S, L.beaterLocalZ);
  lidOffset.add(skirtMesh);
  skirtGeo.dispose();

  const beaterPivot = markNamedPart(mountPivotAtLocal('beater_pivot', lidOffset, [0, L.beaterHubY, L.beaterLocalZ], {
    role: 'rotary_beater',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 90, spinAxis: 'y' }
  }));

  const shaftGeo = makeLatheProfile([
    [0, -0.036 * S], [0.008 * S, -0.036 * S], [0.009 * S, -0.012 * S],
    [0.015 * S, -0.008 * S], [0.015 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const shaftMesh = markNamedPart(makeMesh('mixer_beater_shaft', shaftGeo, matChrome));
  beaterPivot.add(shaftMesh);
  shaftGeo.dispose();

  if (attachmentType === 'wire_whisk') {
    const whiskHubGeo = makeLatheProfile([
      [0, -0.056 * S], [0.016 * S, -0.054 * S], [0.018 * S, -0.034 * S], [0.010 * S, -0.024 * S], [0, -0.024 * S]
    ], 16);
    const whiskHub = markNamedPart(makeMesh('mixer_whisk_hub', whiskHubGeo, matChrome));
    beaterPivot.add(whiskHub);
    whiskHubGeo.dispose();

    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 6;
      const cA = Math.cos(ang);
      const sA = Math.sin(ang);
      const loopPts = [
        [cA * 0.011 * S, -0.048 * S, sA * 0.011 * S],
        [cA * 0.042 * S, -0.088 * S, sA * 0.042 * S],
        [cA * 0.048 * S, -0.132 * S, sA * 0.048 * S],
        [0, -0.156 * S, 0],
        [-cA * 0.048 * S, -0.132 * S, -sA * 0.048 * S],
        [-cA * 0.042 * S, -0.088 * S, -sA * 0.042 * S],
        [-cA * 0.011 * S, -0.048 * S, -sA * 0.011 * S]
      ];
      const wireGeo = makeTaperedTube(loopPts, 0.0024 * S, 18, 6, { profile: 'round' });
      const wireMesh = makeMesh(`mixer_whisk_wire_${i + 1}`, wireGeo, matChrome);
      beaterPivot.add(wireMesh);
      wireGeo.dispose();
    }
  } else if (attachmentType === 'flat_beater') {
    const outerPts = [
      [0, -0.034 * S, 0],
      [0.054 * S, -0.056 * S, 0],
      [0.048 * S, -0.126 * S, 0],
      [0, -0.154 * S, 0],
      [-0.048 * S, -0.126 * S, 0],
      [-0.054 * S, -0.056 * S, 0],
      [0, -0.034 * S, 0]
    ];
    const frameGeo = makeTaperedTube(outerPts, 0.0062 * S, 24, 8, { profile: 'strap', aspect: 0.65, normalHint: [0, 0, 1] });
    const frameMesh = markNamedPart(makeMesh('mixer_paddle_frame', frameGeo, matPaddleCoat));
    beaterPivot.add(frameMesh);
    frameGeo.dispose();

    makeStrutBetween('mixer_paddle_spine', [0, -0.032 * S, 0], [0, -0.150 * S, 0], [0.0055 * S, 0.0050 * S], matPaddleCoat, { parent: beaterPivot });
    makeStrutBetween('mixer_paddle_rib_l', [0, -0.068 * S, 0], [0.044 * S, -0.104 * S, 0], [0.0046 * S, 0.0044 * S], matPaddleCoat, { parent: beaterPivot });
    makeStrutBetween('mixer_paddle_rib_r', [0, -0.068 * S, 0], [-0.044 * S, -0.104 * S, 0], [0.0046 * S, 0.0044 * S], matPaddleCoat, { parent: beaterPivot });
  } else {
    const discGeo = makeLatheProfile([
      [0, -0.044 * S], [0.030 * S, -0.044 * S], [0.032 * S, -0.038 * S], [0.012 * S, -0.032 * S], [0, -0.032 * S]
    ], 16);
    const discMesh = markNamedPart(makeMesh('mixer_hook_guard', discGeo, matPaddleCoat));
    beaterPivot.add(discMesh);
    discGeo.dispose();

    const hookPts = [
      [0, -0.040 * S, 0],
      [0.016 * S, -0.068 * S, 0.014 * S],
      [0.032 * S, -0.098 * S, 0.004 * S],
      [0.016 * S, -0.132 * S, -0.024 * S],
      [-0.018 * S, -0.148 * S, -0.012 * S],
      [-0.026 * S, -0.136 * S, 0.018 * S]
    ];
    const hookRadii = [0.0085 * S, 0.0095 * S, 0.0098 * S, 0.0092 * S, 0.0080 * S, 0.0055 * S];
    const hookGeo = makeTaperedTube(hookPts, hookRadii, 22, 10, { profile: 'round' });
    const hookMesh = markNamedPart(makeMesh('mixer_dough_hook', hookGeo, matPaddleCoat));
    beaterPivot.add(hookMesh);
    hookGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlBaseY + 0.062 * S, L.bowlZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.092 * S, 0.045 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('custom_hub_port', lidOffset, [0, 0.016 * S, L.headFrontZ + 0.018 * S], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([baseMesh, neckMesh, bowlMesh], {
    name: 'col_mixer_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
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