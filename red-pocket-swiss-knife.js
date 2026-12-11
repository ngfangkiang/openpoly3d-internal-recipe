// Asset: red_pocket_swiss_knife | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Iconic red pocket multi-tool with layered steel liners, folding drop-point blade, saw, bottle opener, corkscrew & LED.
export const meta = {
  id: 'red_pocket_swiss_knife',
  name: 'Red Pocket Swiss Knife',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'camping_tool', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'swiss_knife', 'multitool', 'pocket_knife', 'survival', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.74 },
  socketDescriptions: {
    interior_socket: 'Center spine anchor for status VFX or camp kit pairing',
    top_stack: 'Top handle crest for stacking small camp tokens or tags',
    slot_1: 'Keyring lanyard attachment point at the left bolster'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'forest_ranger', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.76,
      max: 1.14,
      step: 0.02
    },
    hasExtraTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Multi-Tool',
      values: { colorway: 'classic_red', accentColor: '', handleLength: 0.92, hasExtraTools: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Folded Slim Pocket Knife',
      values: { colorway: 'classic_red', accentColor: '', handleLength: 0.78, hasExtraTools: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Ranger Full-Deploy Edition',
      values: { colorway: 'forest_ranger', accentColor: '', handleLength: 1.12, hasExtraTools: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Night-LED Tool',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', handleLength: 0.96, hasExtraTools: true, openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Blade Red Carver',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', handleLength: 0.88, hasExtraTools: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'camping_lantern',
    'folding_camp_stool',
    'insulated_thermos_flask',
    'canvas_field_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'forest_ranger', 'obsidian_pro'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleLength = clamp(options.handleLength, 0.76, 1.14, 0.92);
  const hasExtraTools = options.hasExtraTools !== undefined ? Boolean(options.hasExtraTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleLength, hasExtraTools, openAmount, nightMode, scale: scaleVal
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
    classic_red: {
      scale: '#C92434',
      grip: '#2B2F36',
      steel: '#C8D2DC',
      liner: '#9FAAB6',
      brass: '#D4A24C',
      cord: '#3A414A',
      tab: '#EDE4D3',
      led: '#FFF1C2'
    },
    forest_ranger: {
      scale: '#2E6F45',
      grip: '#262B28',
      steel: '#BCC8D4',
      liner: '#8E9AA6',
      brass: '#D4A24C',
      cord: '#7A5230',
      tab: '#E5DCC8',
      led: '#FF9E2C'
    },
    obsidian_pro: {
      scale: '#2B303A',
      grip: '#1B1E24',
      steel: '#AEBAC8',
      liner: '#7B8592',
      brass: '#D98C45',
      cord: '#D95B2B',
      tab: '#D8DEE6',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const handleL = handleLength * S;
  const handleH = 0.235 * S;
  const innerD = (hasExtraTools ? 0.118 : 0.052) * S;
  const linerT = 0.013 * S;
  const scaleT = 0.036 * S;
  const handleD = innerD + 2 * (linerT + scaleT);
  const pinX = handleL * 0.375;
  const pinY = handleH * 0.50;
  const bayMainZ = hasExtraTools ? 0.036 * S : 0.0;
  const baySawZ = 0.0;
  const bayOpenerZ = -0.036 * S;
  const mainBladeL = handleL * 0.74;
  const sawBladeL = handleL * 0.68;
  const openerL = handleL * 0.48;
  const rPin = 0.016 * S;
  const rLed = 0.017 * S;
  const rRing = 0.056 * S;
  const rCord = 0.013 * S;
  const rBead = 0.024 * S;
  const rHelix = 0.022 * S;
  const corkZ = -handleD * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, handleL, handleH, innerD, linerT, scaleT, handleD,
    pinX, pinY, bayMainZ, baySawZ, bayOpenerZ,
    mainBladeL, sawBladeL, openerL,
    rPin, rLed, rRing, rCord, rBead, rHelix, corkZ
  });

  const matScale = makeMat('mat_knife_scale', 'primary_surface', {
    color: pal.scale,
    roughness: 0.24,
    metalness: 0.06,
    clearcoat: 0.55,
    clearcoatRoughness: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_knife_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'knurled_grip',
    normalScale: 0.65
  });
  const matSteel = makeMat('mat_knife_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matLiner = makeMat('mat_knife_liner', 'metal_hardware', {
    color: pal.liner,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_knife_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matCord = makeMat('mat_knife_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.7
  });
  const matTab = makeMat('mat_knife_tab', 'secondary_trim', {
    color: pal.tab,
    roughness: 0.44,
    metalness: 0.04
  });
  const matLed = makeMat('mat_knife_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.10,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.55 : 0.14,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_knife_scale) matByName.mat_knife_scale.color.set(p.scale);
    if (matByName.mat_knife_grip) matByName.mat_knife_grip.color.set(p.grip);
    if (matByName.mat_knife_steel) matByName.mat_knife_steel.color.set(p.steel);
    if (matByName.mat_knife_liner) matByName.mat_knife_liner.color.set(p.liner);
    if (matByName.mat_knife_brass) matByName.mat_knife_brass.color.set(p.brass);
    if (matByName.mat_knife_cord) matByName.mat_knife_cord.color.set(p.cord);
    if (matByName.mat_knife_tab) matByName.mat_knife_tab.color.set(p.tab);
    if (matByName.mat_knife_led) {
      matByName.mat_knife_led.color.set(lHex);
      setDayEmissive(matByName.mat_knife_led, lHex, 0.14);
      setNightEmissive(matByName.mat_knife_led, lHex, 1.55);
    }
  });

  const makeHandleContour = (halfW, halfH) => [
    [-halfW * 0.78, -halfH],
    [0, -halfH * 0.94],
    [halfW * 0.78, -halfH],
    [halfW * 0.95, -halfH * 0.76],
    [halfW, -halfH * 0.34],
    [halfW, halfH * 0.34],
    [halfW * 0.95, halfH * 0.76],
    [halfW * 0.78, halfH],
    [0, halfH * 0.94],
    [-halfW * 0.78, halfH],
    [-halfW * 0.95, halfH * 0.76],
    [-halfW, halfH * 0.34],
    [-halfW, -halfH * 0.34],
    [-halfW * 0.95, -halfH * 0.76]
  ];

  // Primary layered handle sandwich: backspring + steel liners + contoured red outer scales
  const backspringGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleL * 0.86, L.handleH * 0.24, L.innerD - 0.004 * S, 0.010 * S, 2, 2.6));
  const backspring = markNamedPart(makeMesh('knife_backspring', backspringGeo, matLiner));
  backspring.position.set(0, L.handleH * 0.14, 0);
  animGroup.add(backspring);
  backspringGeo.dispose();

  const linerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHandleContour(L.handleL * 0.492, L.handleH * 0.478),
    L.linerT,
    0.0035 * S,
    { axis: 'z', cornerRadius: 0.022 * S, cornerSegments: 3, bevelSegments: 1, smoothBevel: true }
  ));
  const scaleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeHandleContour(L.handleL * 0.50, L.handleH * 0.50),
    L.scaleT,
    0.012 * S,
    { axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 4, bevelSegments: 2, smoothBevel: true }
  ));

  let frontScaleMesh = null;
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const liner = markNamedPart(makeMesh(`knife_liner_${tag}`, linerGeo, matLiner));
    liner.position.set(0, L.handleH * 0.5, sz * (L.innerD * 0.5 + L.linerT * 0.5));
    animGroup.add(liner);

    const scaleMesh = markNamedPart(makeMesh(`knife_scale_${tag}`, scaleGeo, matScale));
    scaleMesh.position.set(0, L.handleH * 0.5, sz * (L.innerD * 0.5 + L.linerT + L.scaleT * 0.5 - 0.002 * S));
    animGroup.add(scaleMesh);
    if (sz > 0) frontScaleMesh = scaleMesh;
  }
  linerGeo.dispose();
  scaleGeo.dispose();

  if (hasExtraTools) {
    const divGeo = makeBeveledExtrude(
      makeHandleContour(L.handleL * 0.478, L.handleH * 0.445),
      0.006 * S,
      0.0015 * S,
      { axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 2, bevelSegments: 1, smoothBevel: true }
    );
    for (const [dIdx, dz] of [[1, 0.018 * S], [2, -0.018 * S]]) {
      const divider = makeMesh(`knife_divider_${dIdx}`, divGeo, matLiner);
      divider.position.set(0, L.handleH * 0.48, dz);
      animGroup.add(divider);
    }
    divGeo.dispose();
  }

  // Secondary tactile inlays, end bolsters, brass pivot pins, toothpick/tweezers caps & mini LED
  const gripPadGeo = makeBeveledExtrude(
    [
      [-L.handleL * 0.14, -L.handleH * 0.19],
      [L.handleL * 0.14, -L.handleH * 0.19],
      [L.handleL * 0.18, 0],
      [L.handleL * 0.14, L.handleH * 0.19],
      [-L.handleL * 0.14, L.handleH * 0.19],
      [-L.handleL * 0.18, 0]
    ],
    0.010 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1, smoothBevel: true }
  );
  for (const sz of [1, -1]) {
    const pad = makeMesh(`knife_grip_pad_${sz > 0 ? 'front' : 'back'}`, gripPadGeo, matGrip);
    pad.position.set(sz > 0 ? L.handleL * 0.18 : 0, L.handleH * 0.5, sz * (L.handleD * 0.5 + 0.001 * S));
    animGroup.add(pad);
  }
  gripPadGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.handleH * 0.72, L.innerD + L.linerT * 2 + 0.006 * S, 0.014 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const bolster = makeMesh(`knife_bolster_${sx > 0 ? 'r' : 'l'}`, bolsterGeo, matSteel);
    bolster.position.set(sx * (L.handleL * 0.455), L.handleH * 0.50, 0);
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, 0],
    [L.rPin, 0],
    [L.rPin, 0.006 * S],
    [L.rPin * 0.78, 0.011 * S],
    [0, 0.013 * S]
  ], 12);
  for (const sz of [1, -1]) {
    for (const [pName, px] of [['l', -L.pinX], ['m', 0], ['r', L.pinX]]) {
      const pin = makeMesh(`knife_pin_${sz > 0 ? 'front' : 'back'}_${pName}`, pinGeo, matBrass);
      pin.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      pin.position.set(px, L.pinY, sz * (L.handleD * 0.5 - 0.002 * S));
      animGroup.add(pin);
    }
  }
  pinGeo.dispose();

  const tabGeo = makeRoundedBox(0.026 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const toothpickTab = makeMesh('knife_toothpick_tab', tabGeo, matTab);
  toothpickTab.position.set(-L.handleL * 0.486, L.handleH * 0.30, L.innerD * 0.5 + L.linerT + L.scaleT * 0.42);
  animGroup.add(toothpickTab);

  const tweezersTab = makeMesh('knife_tweezers_tab', tabGeo, matSteel);
  tweezersTab.position.set(-L.handleL * 0.486, L.handleH * 0.30, -(L.innerD * 0.5 + L.linerT + L.scaleT * 0.42));
  animGroup.add(tweezersTab);
  tabGeo.dispose();

  // Integrated mini LED flashlight on the right bolster nose
  const ledBezelGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rLed * 1.28, -0.012 * S],
    [L.rLed * 1.28, 0.010 * S],
    [L.rLed * 0.96, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  const ledBezel = makeMesh('knife_led_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.z = -Math.PI * 0.5;
  ledBezel.position.set(L.handleL * 0.492, L.handleH * 0.50, L.innerD * 0.5 + L.linerT + L.scaleT * 0.38);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 0.92, 0],
    [L.rLed * 0.86, 0.008 * S],
    [L.rLed * 0.46, 0.014 * S],
    [0, 0.016 * S]
  ], 12);
  const ledLens = markNamedPart(makeMesh('knife_led_lens', ledLensGeo, matLed, false));
  ledLens.rotation.z = -Math.PI * 0.5;
  ledLens.position.set(L.handleL * 0.504, L.handleH * 0.50, L.innerD * 0.5 + L.linerT + L.scaleT * 0.38);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  // Iconic Swiss cross shield medallion decal on front red scale
  const matCrossDecal = makeCanvasDecal('mat_swiss_cross_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.10);
    ctx2d.lineTo(w * 0.84, h * 0.10);
    ctx2d.lineTo(w * 0.84, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.84, h * 0.84, w * 0.50, h * 0.92);
    ctx2d.quadraticCurveTo(w * 0.16, h * 0.84, w * 0.16, h * 0.56);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#B81D2B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.55);
    ctx2d.quadraticCurveTo(w * 0.78, h * 0.77, w * 0.50, h * 0.85);
    ctx2d.quadraticCurveTo(w * 0.22, h * 0.77, w * 0.22, h * 0.55);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.42, h * 0.26, w * 0.16, h * 0.44);
    ctx2d.fillRect(w * 0.29, h * 0.40, w * 0.42, h * 0.16);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.25 });

  mountSurfaceDecal('knife_cross_emblem', frontScaleMesh, matCrossDecal, [0.145 * S, 0.145 * S], {
    face: '+z',
    offsetUV: [-L.handleL * 0.16, 0],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Main folding drop-point blade (baseline hinge_mechanism `lever_pivot`, Z-axis sweep)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.pinX, L.pinY, L.bayMainZ], {
    role: 'blade_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * Math.PI * 0.86] });

  const mainTangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  const mainTang = makeMesh('main_blade_tang', mainTangGeo, matLiner);
  mainTang.position.set(-0.015 * S, -0.004 * S, 0);
  leverOffset.add(mainTang);
  mainTangGeo.dispose();

  const mainBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.045 * S, 0.036 * S],
    [-L.mainBladeL * 0.56, 0.038 * S],
    [-L.mainBladeL * 0.86, 0.024 * S],
    [-L.mainBladeL, -0.006 * S],
    [-L.mainBladeL * 0.88, -0.044 * S],
    [-L.mainBladeL * 0.52, -0.064 * S],
    [-0.055 * S, -0.058 * S]
  ], 0.015 * S, 0.0055 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2, smoothBevel: true }));
  const mainBlade = markNamedPart(makeMesh('main_blade_body', mainBladeGeo, matSteel));
  leverOffset.add(mainBlade);
  mainBladeGeo.dispose();

  const nailNickGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.005 * S, 0.004 * S, 1, 2.2);
  const nailNick = makeMesh('main_blade_nail_nick', nailNickGeo, matGrip);
  nailNick.position.set(-L.mainBladeL * 0.44, 0.016 * S, 0.009 * S);
  leverOffset.add(nailNick);
  nailNickGeo.dispose();

  // Extra folding tools & keyring lanyard (toggled by `hasExtraTools`)
  if (hasExtraTools) {
    // 1. Serrated Wood Saw Blade (`saw_blade_pivot`)
    const sawPivot = markNamedPart(mountPivotAtLocal('saw_blade_pivot', animGroup, [-L.pinX, L.pinY, L.baySawZ], {
      role: 'saw_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 165] },
      defaultOpenRatio: openAmount
    }));
    const sawOffset = makeOffsetGroup(sawPivot, 'saw_open_offset', { rot: [0, 0, openAmount * Math.PI * 0.62] });

    const sawTangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.064 * S, 0.016 * S, 0.005 * S, 1, 2.4));
    const sawTang = makeMesh('saw_blade_tang', sawTangGeo, matLiner);
    sawTang.position.set(0.012 * S, -0.004 * S, 0);
    sawOffset.add(sawTang);
    sawTangGeo.dispose();

    const sawPts = [[0.038 * S, 0.030 * S], [L.sawBladeL, 0.022 * S], [L.sawBladeL * 0.98, -0.028 * S]];
    const toothCount = 8;
    for (let i = toothCount - 1; i >= 0; i--) {
      const t0 = 0.14 + (i / toothCount) * 0.80;
      const tMid = t0 + 0.042;
      sawPts.push([L.sawBladeL * tMid, -0.048 * S]);
      sawPts.push([L.sawBladeL * t0, -0.022 * S]);
    }
    sawPts.push([0.042 * S, -0.032 * S]);

    const sawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sawPts, 0.013 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1, smoothBevel: true
    }));
    const sawMesh = markNamedPart(makeMesh('saw_blade_body', sawGeo, matSteel));
    sawOffset.add(sawMesh);
    sawGeo.dispose();

    // 2. Bottle Opener & Flathead Screwdriver (`opener_pivot`)
    const openerPivot = markNamedPart(mountPivotAtLocal('opener_pivot', animGroup, [-L.pinX, L.pinY, L.bayOpenerZ], {
      role: 'opener_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [0, 155] },
      defaultOpenRatio: openAmount
    }));
    const openerOffset = makeOffsetGroup(openerPivot, 'opener_open_offset', { rot: [0, 0, openAmount * Math.PI * 0.34] });

    const openerTangGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.016 * S, 0.005 * S, 1, 2.4));
    const openerTang = makeMesh('opener_tang', openerTangGeo, matLiner);
    openerTang.position.set(0.010 * S, -0.004 * S, 0);
    openerOffset.add(openerTang);
    openerTangGeo.dispose();

    const openerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0.035 * S, 0.030 * S],
      [L.openerL * 0.72, 0.030 * S],
      [L.openerL, 0.022 * S],
      [L.openerL, -0.014 * S],
      [L.openerL * 0.80, -0.018 * S],
      [L.openerL * 0.76, -0.048 * S],
      [L.openerL * 0.62, -0.046 * S],
      [L.openerL * 0.56, -0.012 * S],
      [L.openerL * 0.36, -0.012 * S],
      [L.openerL * 0.28, -0.038 * S],
      [0.038 * S, -0.036 * S]
    ], 0.015 * S, 0.0035 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, smoothBevel: true }));
    const openerMesh = markNamedPart(makeMesh('opener_body', openerGeo, matSteel));
    openerOffset.add(openerMesh);
    openerGeo.dispose();

    // 3. Rear Helical Corkscrew (`corkscrew_pivot` swinging out toward -Z)
    const corkPivot = markNamedPart(mountPivotAtLocal('corkscrew_pivot', animGroup, [0, L.pinY * 0.95, L.corkZ], {
      role: 'corkscrew_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [0, 95] },
      defaultOpenRatio: openAmount
    }));
    const corkOffset = makeOffsetGroup(corkPivot, 'corkscrew_open_offset', { rot: [0, openAmount * Math.PI * 0.48, 0] });

    const corkStemGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.4);
    const corkStem = makeMesh('corkscrew_stem', corkStemGeo, matLiner);
    corkStem.position.set(0.022 * S, 0, 0);
    corkOffset.add(corkStem);
    corkStemGeo.dispose();

    const helixPts = [];
    const helixSamples = 28;
    const helixLen = 0.24 * S;
    for (let i = 0; i <= helixSamples; i++) {
      const t = i / helixSamples;
      const ang = t * Math.PI * 7.0;
      const rad = L.rHelix * (1.0 - t * 0.45);
      helixPts.push([0.044 * S + t * helixLen, Math.sin(ang) * rad, Math.cos(ang) * rad]);
    }
    const helixGeo = makeTaperedTube(helixPts, [0.009 * S, 0.007 * S, 0.0025 * S], 28, 7, { capEnds: true });
    const helixMesh = markNamedPart(makeMesh('corkscrew_helix', helixGeo, matSteel));
    corkOffset.add(helixMesh);
    helixGeo.dispose();

    // 4. Keyring lug, split steel ring, braided paracord lanyard & brass bead at left bolster
    const lugGeo = makeRoundedBox(0.042 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const lugMesh = makeMesh('knife_keyring_lug', lugGeo, matSteel);
    lugMesh.position.set(-L.handleL * 0.505, L.pinY, 0);
    animGroup.add(lugMesh);
    lugGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.009 * S, 8, 18);
    const ringMesh = markNamedPart(makeMesh('knife_keyring', ringGeo, matSteel));
    ringMesh.position.set(-L.handleL * 0.515 - L.rRing * 0.78, L.pinY, 0);
    ringMesh.rotation.x = 0.22;
    animGroup.add(ringMesh);
    ringGeo.dispose();

    const cordPts = [
      [-L.handleL * 0.515 - L.rRing * 1.45, L.pinY, 0.008 * S],
      [-L.handleL * 0.515 - L.rRing * 2.55, L.pinY - 0.025 * S, 0.028 * S],
      [-L.handleL * 0.515 - L.rRing * 3.45, L.pinY - 0.065 * S, 0.0],
      [-L.handleL * 0.515 - L.rRing * 2.55, L.pinY - 0.025 * S, -0.028 * S],
      [-L.handleL * 0.515 - L.rRing * 1.45, L.pinY, -0.008 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 20, 8, { capEnds: true });
    const cordMesh = makeMesh('knife_lanyard_cord', cordGeo, matCord);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const beadGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rBead * 0.86, -0.022 * S],
      [L.rBead, -0.008 * S],
      [L.rBead * 0.90, 0],
      [L.rBead, 0.008 * S],
      [L.rBead * 0.86, 0.022 * S],
      [0, 0.022 * S]
    ], 12);
    const beadMesh = makeMesh('knife_lanyard_bead', beadGeo, matBrass);
    beadMesh.rotation.z = Math.PI * 0.5;
    beadMesh.position.set(-L.handleL * 0.515 - L.rRing * 2.05, L.pinY - 0.015 * S, 0);
    animGroup.add(beadMesh);
    beadGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.handleH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.handleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.handleL * 0.52, L.pinY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([frontScaleMesh, backspring], {
    name: 'col_knife_handle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mainBlade, {
    name: 'col_main_blade',
    type: 'box',
    parentNode: leverOffset,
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