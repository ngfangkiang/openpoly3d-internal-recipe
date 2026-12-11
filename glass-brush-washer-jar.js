// Asset: glass_brush_washer_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted glass studio brush washer with internal spiral coil, hinged bail-clasp lid, and side brush caddy.

export const meta = {
  id: 'glass_brush_washer_jar',
  name: 'Glass Brush Washer Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'table',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_table', 'openable_container', 'crafting_prop', 'customizable_colorway'],
  sceneTags: ['art', 'studio', 'painting', 'brush', 'washer', 'glass', 'jar', 'crafting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass jar cavity for solvent, cleaning coil, or dipped brushes',
    top_stack: 'Top center of the closed jar lid knob for stacking small studio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_brass',
      options: ['atelier_brass', 'cobalt_studio', 'sage_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.22,
      max: 0.36,
      step: 0.02
    },
    hasBrushCaddy: {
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
      label: 'Atelier Brass Washer',
      values: { colorway: 'atelier_brass', accentColor: '', jarHeight: 0.28, hasBrushCaddy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Jar',
      values: { colorway: 'cobalt_studio', accentColor: '', jarHeight: 0.22, hasBrushCaddy: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Master Washer',
      values: { colorway: 'sage_ceramic', accentColor: '', jarHeight: 0.36, hasBrushCaddy: true, openAmount: 0.6, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Late-Night Atelier',
      values: { colorway: 'cobalt_studio', accentColor: '#00E5FF', jarHeight: 0.30, hasBrushCaddy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Open Jar',
      values: { colorway: 'sage_ceramic', accentColor: '#FF9E2C', jarHeight: 0.34, hasBrushCaddy: false, openAmount: 0.3, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_artist_palette',
    'studio_tabletop_easel',
    'oil_paint_tube_rack',
    'ceramic_watercolor_cup'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_brass', 'cobalt_studio', 'sage_ceramic'], 'atelier_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.22, 0.36, 0.28);
  const hasBrushCaddy = options.hasBrushCaddy !== undefined ? Boolean(options.hasBrushCaddy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasBrushCaddy, openAmount, nightMode, scale: scaleVal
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
    atelier_brass: {
      cork: '#B0804E',
      metal: '#D4A24C',
      steel: '#B8C4D0',
      gasket: '#C94A38',
      glass: '#D4EFFC',
      liquid: '#4AA8B8',
      sediment: '#2A6370',
      handleA: '#C93B4B',
      handleB: '#2F6FD6',
      handleC: '#E2A43B',
      indicator: '#FF9E2C'
    },
    cobalt_studio: {
      cork: '#7A6858',
      metal: '#9EB0C4',
      steel: '#CBD6E2',
      gasket: '#2F6FD6',
      glass: '#CBE8FA',
      liquid: '#3C7CE0',
      sediment: '#244A8A',
      handleA: '#E86A33',
      handleB: '#3B8C5A',
      handleC: '#D4A24C',
      indicator: '#00E5FF'
    },
    sage_ceramic: {
      cork: '#9C734B',
      metal: '#C79E63',
      steel: '#B8C2BC',
      gasket: '#4E8264',
      glass: '#DCF5EC',
      liquid: '#58A882',
      sediment: '#346950',
      handleA: '#D15B47',
      handleB: '#4A75A8',
      handleC: '#D9A74A',
      indicator: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_brass;
  const indicatorHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const coasterH = 0.022 * S;
  const rCoaster = 0.112 * S;
  const jarBaseY = coasterH - 0.004 * S;
  const jarH = jarHeight * S;
  const rJarBot = 0.090 * S;
  const rJarBelly = 0.098 * S;
  const rJarNeck = 0.074 * S;
  const rJarMouth = 0.080 * S;
  const shoulderY = jarBaseY + jarH * 0.76;
  const neckY = jarBaseY + jarH * 0.87;
  const mouthTopY = jarBaseY + jarH;

  const rLiquid = rJarBelly - 0.013 * S;
  const liquidBotY = jarBaseY + 0.015 * S;
  const liquidTopY = jarBaseY + jarH * 0.62;
  const trayY = liquidBotY + 0.024 * S;
  const rCoil = rLiquid - 0.014 * S;
  const coilY0 = trayY + 0.008 * S;
  const coilY1 = liquidTopY - 0.012 * S;

  const hingeY = mouthTopY - 0.006 * S;
  const hingeZ = -(rJarNeck + 0.018 * S);
  const hingeDistZ = -hingeZ;
  const rLid = rJarMouth + 0.008 * S;
  const lidCapH = 0.028 * S;
  const rKnob = 0.024 * S;
  const knobH = 0.026 * S;

  const caddyX = rJarBelly + 0.036 * S;
  const rCaddy = 0.026 * S;
  const caddyCupH = 0.048 * S;
  const labelW = rJarBelly * 1.05;
  const labelH = jarH * 0.30;

  const L = strictLayout({
    S, coasterH, rCoaster, jarBaseY, jarH,
    rJarBot, rJarBelly, rJarNeck, rJarMouth,
    shoulderY, neckY, mouthTopY,
    rLiquid, liquidBotY, liquidTopY, trayY, rCoil, coilY0, coilY1,
    hingeY, hingeZ, hingeDistZ, rLid, lidCapH, rKnob, knobH,
    caddyX, rCaddy, caddyCupH, labelW, labelH, hasBrushCaddy
  });

  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_jar_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_jar_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matLiquid = makeMat('mat_jar_liquid', 'primary_surface', {
    color: pal.liquid,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 0.75,
    clearcoatRoughness: 0.12
  });
  const matSediment = makeMat('mat_jar_sediment', 'stone_mineral', {
    color: pal.sediment,
    roughness: 0.62,
    metalness: 0.04
  });
  const matIndicator = makeMat('mat_jar_indicator', 'emissive_core', {
    color: indicatorHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: indicatorHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: indicatorHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: indicatorHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBrushA = makeMat('mat_brush_handle_a', 'cloth_accent', {
    color: pal.handleA,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBrushB = makeMat('mat_brush_handle_b', 'cloth_accent', {
    color: pal.handleB,
    roughness: 0.42,
    metalness: 0.04
  });
  const matBrushC = makeMat('mat_brush_handle_c', 'wood_natural', {
    color: pal.handleC,
    roughness: 0.48,
    metalness: 0.04
  });
  const matBristle = makeMat('mat_brush_bristle', 'organic_skin', {
    color: '#F2E5CE',
    roughness: 0.82,
    metalness: 0.02
  });
  const matBristleTip = makeMat('mat_brush_tip', 'primary_surface', {
    color: pal.liquid,
    roughness: 0.36,
    metalness: 0.04
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_brass;
    const indHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_jar_metal) matByName.mat_jar_metal.color.set(p.metal);
    if (matByName.mat_jar_steel) matByName.mat_jar_steel.color.set(p.steel);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_glass) matByName.mat_jar_glass.color.set(p.glass);
    if (matByName.mat_jar_liquid) matByName.mat_jar_liquid.color.set(p.liquid);
    if (matByName.mat_jar_sediment) matByName.mat_jar_sediment.color.set(p.sediment);
    if (matByName.mat_brush_handle_a) matByName.mat_brush_handle_a.color.set(p.handleA);
    if (matByName.mat_brush_handle_b) matByName.mat_brush_handle_b.color.set(p.handleB);
    if (matByName.mat_brush_handle_c) matByName.mat_brush_handle_c.color.set(p.handleC);
    if (matByName.mat_brush_tip) matByName.mat_brush_tip.color.set(p.liquid);
    if (matByName.mat_jar_indicator) {
      matByName.mat_jar_indicator.color.set(indHex);
      setDayEmissive(matByName.mat_jar_indicator, indHex, 0.20);
      setNightEmissive(matByName.mat_jar_indicator, indHex, 1.45);
    }
  });

  const radialSeg = lodSeg(22, 12);

  // 1. Cork Coaster & Metal Rim Base
  const coasterGeo = makeLatheProfile([
    [0, 0],
    [L.rCoaster * 0.94, 0],
    [L.rCoaster, 0.004 * S],
    [L.rCoaster, L.coasterH - 0.004 * S],
    [L.rCoaster * 0.95, L.coasterH],
    [0, L.coasterH]
  ], radialSeg);
  const coasterMesh = markNamedPart(makeMesh('jar_coaster_base', coasterGeo, matCork));
  animGroup.add(coasterMesh);
  coasterGeo.dispose();

  const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCoaster - 0.003 * S, 0.003 * S],
    [L.rCoaster + 0.006 * S, 0.005 * S],
    [L.rCoaster + 0.006 * S, L.coasterH + 0.003 * S],
    [L.rCoaster - 0.004 * S, L.coasterH + 0.004 * S],
    [L.rCoaster - 0.006 * S, L.coasterH - 0.002 * S]
  ], radialSeg));
  const coasterRim = markNamedPart(makeMesh('jar_coaster_rim', coasterRimGeo, matMetal));
  animGroup.add(coasterRim);
  coasterRimGeo.dispose();

  // 2. Internal Solvent Liquid, Pigment Sediment, Perforated Tray & Spiral Cleaning Coil
  const liquidGeo = makeLatheProfile([
    [0, L.liquidBotY],
    [L.rLiquid * 0.90, L.liquidBotY],
    [L.rLiquid, L.liquidBotY + 0.012 * S],
    [L.rLiquid, L.liquidTopY - 0.005 * S],
    [L.rLiquid * 0.96, L.liquidTopY + 0.002 * S],
    [L.rLiquid * 0.72, L.liquidTopY - 0.003 * S],
    [0, L.liquidTopY - 0.004 * S]
  ], radialSeg);
  const liquidMesh = markNamedPart(makeMesh('jar_liquid_core', liquidGeo, matLiquid, false));
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  const sedGeo = makeSmoothBlob(L.rLiquid * 0.52, {
    wSeg: 12, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.45, scaleY: 0.22, scaleZ: 1.45, seed: 19
  });
  const sedMesh = markNamedPart(makeMesh('jar_pigment_sediment', sedGeo, matSediment, false));
  sedMesh.position.set(0, L.liquidBotY + 0.009 * S, 0);
  animGroup.add(sedMesh);
  sedGeo.dispose();

  const trayGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.trayY],
    [L.rLiquid - 0.008 * S, L.trayY],
    [L.rLiquid - 0.006 * S, L.trayY + 0.007 * S],
    [L.rLiquid - 0.014 * S, L.trayY + 0.008 * S],
    [0, L.trayY + 0.006 * S]
  ], radialSeg));
  const trayMesh = markNamedPart(makeMesh('jar_sediment_tray', trayGeo, matSteel, false));
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const coilGeo = wrapRibbonOnSurface(L.rCoil, L.coilY0, L.coilY1, {
    turns: 4.5,
    samples: lodSeg(52, 28),
    thickness: 0.0048 * S,
    width: 0.0065 * S,
    profile: 'round'
  });
  const coilMesh = markNamedPart(makeMesh('jar_cleaning_coil', coilGeo, matSteel, false));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const trayStemGeo = makeTaperedTube([
    [-L.rCoil, L.trayY + 0.004 * S, 0],
    [-L.rCoil, L.coilY1 + 0.014 * S, 0],
    [-L.rCoil * 0.72, L.coilY1 + 0.030 * S, 0],
    [L.rCoil * 0.72, L.coilY1 + 0.030 * S, 0],
    [L.rCoil, L.coilY1 + 0.014 * S, 0],
    [L.rCoil, L.trayY + 0.004 * S, 0]
  ], 0.0036 * S, lodSeg(18, 10), 6);
  const trayStem = makeMesh('jar_tray_bail', trayStemGeo, matSteel, false);
  animGroup.add(trayStem);
  trayStemGeo.dispose();

  // 3. Sculpted Glass Jar Outer Vessel
  const jarGlassGeo = makeLatheProfile([
    [0, L.jarBaseY],
    [L.rJarBot * 0.88, L.jarBaseY],
    [L.rJarBot, L.jarBaseY + 0.010 * S],
    [L.rJarBelly, L.jarBaseY + L.jarH * 0.20],
    [L.rJarBelly, L.shoulderY],
    [L.rJarBelly * 0.94, L.shoulderY + L.jarH * 0.06],
    [L.rJarNeck, L.neckY],
    [L.rJarNeck, L.mouthTopY - 0.020 * S],
    [L.rJarMouth, L.mouthTopY - 0.012 * S],
    [L.rJarMouth, L.mouthTopY - 0.003 * S],
    [L.rJarMouth * 0.92, L.mouthTopY],
    [0, L.mouthTopY]
  ], radialSeg);
  const jarGlassMesh = markNamedPart(makeMesh('jar_glass_body', jarGlassGeo, matGlass, false));
  animGroup.add(jarGlassMesh);
  jarGlassGeo.dispose();

  // 4. Neck Clamping Collar, Rear Hinge Knuckle, Front Bail Wire Clasp & Indicator
  const collarH = 0.018 * S;
  const collarY = L.neckY + 0.004 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rJarNeck - 0.002 * S, collarY],
    [L.rJarNeck + 0.009 * S, collarY + 0.002 * S],
    [L.rJarNeck + 0.009 * S, collarY + collarH - 0.002 * S],
    [L.rJarNeck - 0.002 * S, collarY + collarH]
  ], radialSeg));
  const collarMesh = markNamedPart(makeMesh('jar_neck_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`jar_collar_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
    rv.position.set(sx * (L.rJarNeck + 0.010 * S), collarY + collarH * 0.5, 0);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.030 * S, 0.024 * S, 0.003 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`jar_hinge_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.position.set(sx * 0.018 * S, L.hingeY - 0.005 * S, L.hingeZ + 0.006 * S);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.028 * S],
    [0.0055 * S, -0.028 * S],
    [0.0055 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 10);
  const hingePin = markNamedPart(makeMesh('jar_hinge_pin', hingePinGeo, matSteel));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const bailWireGeo = makeTaperedTube([
    [-0.024 * S, collarY + collarH * 0.5, L.rJarNeck + 0.006 * S],
    [-0.028 * S, collarY - 0.010 * S, L.rJarBelly + 0.014 * S],
    [-0.018 * S, collarY - 0.036 * S, L.rJarBelly + 0.018 * S],
    [0.018 * S, collarY - 0.036 * S, L.rJarBelly + 0.018 * S],
    [0.028 * S, collarY - 0.010 * S, L.rJarBelly + 0.014 * S],
    [0.024 * S, collarY + collarH * 0.5, L.rJarNeck + 0.006 * S]
  ], 0.0042 * S, lodSeg(18, 10), 6);
  const bailWire = markNamedPart(makeMesh('jar_front_bail_wire', bailWireGeo, matSteel));
  animGroup.add(bailWire);
  bailWireGeo.dispose();

  const latchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.3));
  const latchLever = markNamedPart(makeMesh('jar_front_latch_lever', latchLeverGeo, matMetal));
  latchLever.position.set(0, collarY - 0.036 * S, L.rJarBelly + 0.018 * S);
  animGroup.add(latchLever);
  latchLeverGeo.dispose();

  const indicatorGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const indicatorMesh = markNamedPart(makeMesh('jar_latch_indicator', indicatorGeo, matIndicator, false));
  indicatorMesh.position.set(0, collarY - 0.036 * S, L.rJarBelly + 0.025 * S);
  animGroup.add(indicatorMesh);
  indicatorGeo.dispose();

  // 5. Studio Labels & Measurement Decals
  const matLabelDecal = makeCanvasDecal('mat_jar_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C9973E';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BRUSH WASHER', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('ATELIER SOLVENT', w * 0.5, h * 0.64, w - 48);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.32, h * 0.82, 5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.82, 5, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.82, 5, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 128, roughness: 0.64, metalness: 0.04 });

  mountSurfaceDecal('jar_front_label', jarGlassMesh, matLabelDecal, [L.labelW, L.labelH], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matMeasureDecal = makeCanvasDecal('mat_jar_measure_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.textBaseline = 'middle';
    const marks = [['300ml', 0.22], ['200ml', 0.50], ['100ml', 0.78]];
    for (const [txt, frac] of marks) {
      const y = h * frac;
      ctx2d.beginPath();
      ctx2d.moveTo(14, y);
      ctx2d.lineTo(54, y);
      ctx2d.stroke();
      ctx2d.fillText(txt, w - 12, y, w - 66);
    }
  }, { width: 128, height: 160, roughness: 0.35, metalness: 0.08 });

  mountSurfaceDecal('jar_side_measure', jarGlassMesh, matMeasureDecal, [0.068 * S, L.jarH * 0.42], {
    face: '-x',
    offsetUV: [0, -0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Articulated Hinged Lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.044 * S, 0.003 * S, 1, 2.3));
  const lidStrap = makeMesh('jar_lid_hinge_strap', lidStrapGeo, matMetal);
  lidStrap.position.set(0, 0.008 * S, 0.018 * S);
  lidOffset.add(lidStrap);
  lidStrapGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rJarMouth * 0.78, 0],
    [L.rLid + 0.003 * S, 0.002 * S],
    [L.rLid + 0.003 * S, 0.010 * S],
    [L.rJarMouth * 0.78, 0.011 * S]
  ], radialSeg);
  const gasketMesh = markNamedPart(makeMesh('jar_lid_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0.004 * S, L.hingeDistZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rLid, 0],
    [L.rLid, L.lidCapH * 0.42],
    [L.rLid * 0.90, L.lidCapH * 0.85],
    [L.rLid * 0.66, L.lidCapH],
    [0, L.lidCapH]
  ], radialSeg));
  const lidCapMesh = markNamedPart(makeMesh('jar_lid_cap', lidCapGeo, matMetal));
  lidCapMesh.position.set(0, 0.012 * S, L.hingeDistZ);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidKnobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rKnob * 0.62, 0],
    [L.rKnob * 0.56, L.knobH * 0.35],
    [L.rKnob, L.knobH * 0.55],
    [L.rKnob, L.knobH * 0.88],
    [L.rKnob * 0.86, L.knobH],
    [0, L.knobH]
  ], radialSeg));
  const lidKnobMesh = markNamedPart(makeMesh('jar_lid_knob', lidKnobGeo, matSteel));
  lidKnobMesh.position.set(0, 0.012 * S + L.lidCapH - 0.003 * S, L.hingeDistZ);
  lidOffset.add(lidKnobMesh);
  lidKnobGeo.dispose();

  const lidCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.020 * S, 0.003 * S, 1, 2.3));
  const lidCatch = makeMesh('jar_lid_catch_lug', lidCatchGeo, matMetal);
  lidCatch.position.set(0, 0.014 * S, L.hingeDistZ + L.rLid + 0.005 * S);
  lidOffset.add(lidCatch);
  lidCatchGeo.dispose();

  const matLidMedallion = makeCanvasDecal('mat_jar_lid_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3A414A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.1', w * 0.5, h * 0.52, w * 0.65);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.30, metalness: 0.25 });

  mountSurfaceDecal('jar_lid_medallion', lidKnobMesh, matLidMedallion, [L.rKnob * 1.48, L.rKnob * 1.48], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  // 7. Optional Side Brush Caddy + 3 Sculpted Paintbrushes (Outside Lid Sweep Envelope)
  if (L.hasBrushCaddy) {
    const caddyCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCaddy * 0.88, 0],
      [L.rCaddy, 0.006 * S],
      [L.rCaddy * 1.06, L.caddyCupH],
      [L.rCaddy * 0.88, L.caddyCupH],
      [L.rCaddy * 0.82, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(16, 10)));
    const caddyCup = markNamedPart(makeMesh('jar_brush_caddy_cup', caddyCupGeo, matMetal));
    caddyCup.position.set(L.caddyX, L.coasterH - 0.004 * S, 0);
    animGroup.add(caddyCup);
    caddyCupGeo.dispose();

    makeStrutBetween(
      'jar_caddy_base_arm',
      [L.rCoaster - 0.008 * S, L.coasterH * 0.55, 0],
      [L.caddyX, L.coasterH * 0.55 + 0.004 * S, 0],
      0.007 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const upperRingY = collarY + collarH * 0.5;
    makeStrutBetween(
      'jar_caddy_upper_arm',
      [L.rJarNeck, upperRingY, 0],
      [L.caddyX - L.rCaddy * 0.85, upperRingY, 0],
      0.0055 * S,
      matMetal,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );

    const upperRingGeo = new THREE.TorusGeometry(L.rCaddy * 0.96, 0.0045 * S, 8, 16);
    const upperRing = makeMesh('jar_caddy_upper_ring', upperRingGeo, matMetal);
    upperRing.rotation.x = Math.PI * 0.5;
    upperRing.position.set(L.caddyX, upperRingY, 0);
    animGroup.add(upperRing);
    upperRingGeo.dispose();

    const brushSpecs = [
      { id: '1', dx: 0.002 * S, dz: -0.008 * S, tiltZ: -0.07, tiltX: -0.06, len: L.jarH * 1.18, rHandle: 0.0068 * S, mat: matBrushA },
      { id: '2', dx: 0.008 * S, dz: 0.006 * S, tiltZ: -0.11, tiltX: 0.05, len: L.jarH * 1.06, rHandle: 0.0058 * S, mat: matBrushB },
      { id: '3', dx: -0.005 * S, dz: 0.007 * S, tiltZ: -0.04, tiltX: 0.08, len: L.jarH * 1.24, rHandle: 0.0074 * S, mat: matBrushC }
    ];

    for (const b of brushSpecs) {
      const bGroup = makeOffsetGroup(animGroup, `studio_brush_${b.id}_grp`, {
        pos: [L.caddyX + b.dx, L.coasterH + 0.006 * S, b.dz],
        rot: [b.tiltX, 0, b.tiltZ]
      });

      const handleH = b.len * 0.72;
      const ferruleH = b.len * 0.14;
      const bristleH = b.len * 0.14;

      const handleGeo = makeLatheProfile([
        [0, 0],
        [b.rHandle * 0.55, 0.008 * S],
        [b.rHandle * 0.85, handleH * 0.45],
        [b.rHandle * 1.12, handleH * 0.82],
        [b.rHandle * 0.96, handleH],
        [0, handleH]
      ], 10);
      const handleMesh = makeMesh(`studio_brush_handle_${b.id}`, handleGeo, b.mat);
      bGroup.add(handleMesh);
      handleGeo.dispose();

      const ferruleGeo = makeLatheProfile([
        [0, handleH - 0.003 * S],
        [b.rHandle * 1.02, handleH - 0.003 * S],
        [b.rHandle * 1.05, handleH + ferruleH * 0.5],
        [b.rHandle * 0.96, handleH + ferruleH],
        [0, handleH + ferruleH]
      ], 10);
      const ferruleMesh = makeMesh(`studio_brush_ferrule_${b.id}`, ferruleGeo, matSteel);
      bGroup.add(ferruleMesh);
      ferruleGeo.dispose();

      const bristleGeo = makeLatheProfile([
        [0, handleH + ferruleH - 0.002 * S],
        [b.rHandle * 0.92, handleH + ferruleH],
        [b.rHandle * 1.10, handleH + ferruleH + bristleH * 0.35],
        [b.rHandle * 0.65, handleH + ferruleH + bristleH * 0.76],
        [0, handleH + ferruleH + bristleH]
      ], 10);
      const bristleMesh = makeMesh(`studio_brush_bristle_${b.id}`, bristleGeo, b.id === '1' ? matBristleTip : matBristle);
      bGroup.add(bristleMesh);
      bristleGeo.dispose();
    }
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coasterH + L.jarH * 0.48, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.012 * S + L.lidCapH + L.knobH, L.hingeDistZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_washer_jar_body',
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