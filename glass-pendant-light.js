// Asset: glass_pendant_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11 luminaire_signage) | Rig: static_diorama
// Blown glass shade, sculpted brass E27 fitter, rotary switch key, Edison filament core, optional wire cage.

export const meta = {
  id: 'glass_pendant_light',
  name: 'Glass Pendant Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['light_source', 'ceiling_suspended', 'customizable_colorway', 'night_emissive'],
  sceneTags: ['lighting', 'pendant', 'lamp', 'glass', 'interior', 'cafe', 'edison'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ceiling canopy rose for ceiling mount alignment',
    interior_socket: 'Center of Edison bulb filament core for light aura or moth VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_brass',
      options: ['warm_brass', 'matte_industrial', 'rose_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'bell_dome',
      options: ['bell_dome', 'ribbed_globe', 'flared_cone']
    },
    cordLength: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.45,
      max: 1.35,
      step: 0.05
    },
    hasWireCage: {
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
      label: 'Warm Brass Bell Pendant',
      values: { colorway: 'warm_brass', accentColor: '', shadeStyle: 'bell_dome', cordLength: 0.75, hasWireCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Globe Pendant',
      values: { colorway: 'matte_industrial', accentColor: '', shadeStyle: 'ribbed_globe', cordLength: 0.45, hasWireCage: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cafe Drop Cone',
      values: { colorway: 'rose_copper', accentColor: '', shadeStyle: 'flared_cone', cordLength: 1.30, hasWireCage: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'warm_brass', accentColor: '#FF9E2C', shadeStyle: 'bell_dome', cordLength: 0.85, hasWireCage: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Open Cone',
      values: { colorway: 'matte_industrial', accentColor: '#00E5FF', shadeStyle: 'flared_cone', cordLength: 0.65, hasWireCage: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'brass_wall_sconce',
    'vintage_desk_lamp',
    'wrought_iron_chandelier',
    'cafe_table_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_brass', 'matte_industrial', 'rose_copper'], 'warm_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shadeStyle = pick(options.shadeStyle, ['bell_dome', 'ribbed_globe', 'flared_cone'], 'bell_dome');
  const cordLength = clamp(options.cordLength, 0.45, 1.35, 0.75);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shadeStyle, cordLength, hasWireCage, nightMode, scale: scaleVal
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
    warm_brass:       { metal: '#D4A24C', dark: '#3E362E', cord: '#4A3828', ceramic: '#F2E8D5', glass: '#FFF0D4', glow: '#FF9E2C' },
    matte_industrial: { metal: '#434B56', dark: '#282D34', cord: '#2D3138', ceramic: '#E8ECF0', glass: '#D8ECFA', glow: '#FFB74D' },
    rose_copper:      { metal: '#C97B63', dark: '#42302B', cord: '#543A32', ceramic: '#F6ECE4', glass: '#FFE6D8', glow: '#FF8A3D' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const shadeH = (shadeStyle === 'ribbed_globe' ? 0.30 : shadeStyle === 'flared_cone' ? 0.26 : 0.32) * S;
  const rShadeMax = (shadeStyle === 'flared_cone' ? 0.24 : shadeStyle === 'ribbed_globe' ? 0.175 : 0.195) * S;
  const rShadeNeck = 0.056 * S;
  const fitterH = 0.048 * S;
  const socketH = 0.092 * S;
  const rSocket = 0.036 * S;
  const cordLen = cordLength * S;
  const canopyH = 0.068 * S;
  const rCanopy = 0.094 * S;
  const rCord = 0.0085 * S;
  const cageDrop = hasWireCage ? 0.046 * S : 0.0;
  const shadeBotY = cageDrop;
  const shadeTopY = shadeBotY + shadeH;
  const fitterTopY = shadeTopY + fitterH;
  const socketTopY = fitterTopY + socketH;
  const swayY = socketTopY + cordLen;
  const totalH = swayY + canopyH;
  const bulbLen = 0.145 * S;
  const rBulb = 0.042 * S;
  const bulbTopLocalY = (shadeTopY + 0.008 * S) - swayY;
  const bulbCenterLocalY = bulbTopLocalY - bulbLen * 0.56;
  const rCageGap = 0.016 * S;

  const L = strictLayout({
    S, shadeH, rShadeMax, rShadeNeck, fitterH, socketH, rSocket,
    cordLen, canopyH, rCanopy, rCord, cageDrop,
    shadeBotY, shadeTopY, fitterTopY, socketTopY, swayY, totalH,
    bulbLen, rBulb, bulbTopLocalY, bulbCenterLocalY, rCageGap
  });

  const matMetal = makeMat('mat_pendant_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: roleProfile.roughnessLadder.metal || 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_pendant_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.42,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matCord = makeMat('mat_pendant_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_pendant_ceramic', 'stone_mineral', {
    color: pal.ceramic,
    roughness: 0.74,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_pendant_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matBulbGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#FFF8EC',
    roughness: 0.08,
    metalness: 0.15,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'inner',
    renderOrder: 4
  });
  const matFilament = makeMat('mat_filament_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.15 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pendant_metal) matByName.mat_pendant_metal.color.set(p.metal);
    if (matByName.mat_pendant_dark) matByName.mat_pendant_dark.color.set(p.dark);
    if (matByName.mat_pendant_cord) matByName.mat_pendant_cord.color.set(p.cord);
    if (matByName.mat_pendant_ceramic) matByName.mat_pendant_ceramic.color.set(p.ceramic);
    if (matByName.mat_pendant_glass) matByName.mat_pendant_glass.color.set(p.glass);
    if (matByName.mat_filament_core) {
      matByName.mat_filament_core.color.set(gHex);
      setDayEmissive(matByName.mat_filament_core, gHex, 0.35);
      setNightEmissive(matByName.mat_filament_core, gHex, 2.15);
    }
  });

  const radialSeg = lodSeg(26, 16);
  const fineSeg = lodSeg(14, 8);

  // 1. Ceiling Canopy Rose (static on animGroup)
  const canopyGroup = markNamedPart(makeGroup('ceiling_canopy'));
  canopyGroup.position.set(0, L.swayY, 0);
  animGroup.add(canopyGroup);

  const canopyPlateGeo = makeLatheProfile([
    [0, L.canopyH],
    [L.rCanopy * 1.08, L.canopyH],
    [L.rCanopy * 1.08, L.canopyH - 0.012 * S],
    [L.rCanopy * 1.02, L.canopyH - 0.016 * S],
    [0, L.canopyH - 0.016 * S]
  ], radialSeg);
  const canopyPlate = markNamedPart(makeMesh('canopy_base_plate', canopyPlateGeo, matDark));
  canopyGroup.add(canopyPlate);
  canopyPlateGeo.dispose();

  const canopyDomeGeo = makeLatheProfile([
    [0, L.canopyH - 0.010 * S],
    [L.rCanopy, L.canopyH - 0.010 * S],
    [L.rCanopy * 0.96, L.canopyH * 0.62],
    [L.rCanopy * 0.72, L.canopyH * 0.28],
    [L.rCanopy * 0.34, L.canopyH * 0.08],
    [L.rCanopy * 0.24, 0],
    [0, 0]
  ], radialSeg);
  const canopyDome = markNamedPart(makeMesh('canopy_dome', canopyDomeGeo, matMetal));
  canopyGroup.add(canopyDome);
  canopyDomeGeo.dispose();

  const canopyRingGeo = makeLatheProfile([
    [L.rCanopy * 0.96, L.canopyH - 0.012 * S],
    [L.rCanopy * 1.04, L.canopyH - 0.012 * S],
    [L.rCanopy * 1.04, L.canopyH - 0.022 * S],
    [L.rCanopy * 0.95, L.canopyH - 0.024 * S]
  ], radialSeg);
  const canopyRing = makeMesh('canopy_trim_ring', canopyRingGeo, matMetal);
  canopyGroup.add(canopyRing);
  canopyRingGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const screw = makeMesh(`canopy_screw_${i + 1}`, screwGeo, matMetal);
    screw.position.set(Math.cos(a) * L.rCanopy * 0.88, L.canopyH - 0.020 * S, Math.sin(a) * L.rCanopy * 0.88);
    canopyGroup.add(screw);
  }
  screwGeo.dispose();

  const strainNutGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0.006 * S],
    [0.019 * S, 0.006 * S],
    [0.021 * S, -0.004 * S],
    [0.021 * S, -0.018 * S],
    [0.015 * S, -0.024 * S],
    [0, -0.024 * S]
  ], 6)));
  const strainNutTop = markNamedPart(makeMesh('canopy_strain_nut', strainNutGeo, matDark));
  canopyGroup.add(strainNutTop);
  strainNutGeo.dispose();

  const matMakerDecal = makeCanvasDecal('mat_canopy_maker_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8C574';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('E27 · 60W', w * 0.5, h * 0.43, w * 0.62);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.60, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('canopy_maker_seal', canopyPlate, matMakerDecal, [L.rCanopy * 1.55, L.rCanopy * 1.55], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: canopyGroup
  });

  // 2. Pendulum Sway Pivot & Suspension Cord
  const swayPivot = markNamedPart(mountPivotAtLocal('pendant_sway_pivot', animGroup, [0, L.swayY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 18], z: [-18, 18] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  const cordGeo = makeTaperedTube(
    [[0, 0.012 * S, 0], [0, -L.cordLen * 0.5, 0], [0, -L.cordLen - 0.018 * S, 0]],
    L.rCord,
    lodSeg(12, 8),
    lodSeg(10, 6)
  );
  const cordMesh = markNamedPart(makeMesh('suspension_cord', cordGeo, matCord));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const beadGeo = makeLatheProfile([
    [0, 0.012 * S],
    [0.014 * S, 0.010 * S],
    [0.017 * S, 0],
    [0.014 * S, -0.010 * S],
    [0, -0.012 * S]
  ], fineSeg);
  for (const [bIdx, frac] of [[1, 0.28], [2, 0.72]]) {
    const bead = makeMesh(`cord_adjuster_bead_${bIdx}`, beadGeo, matMetal);
    bead.position.set(0, -L.cordLen * frac, 0);
    swayPivot.add(bead);
  }
  beadGeo.dispose();

  // 3. Sculpted Brass E27 Socket Housing & Fitter Gallery
  const sockTopY = -L.cordLen;
  const sockBotY = sockTopY - L.socketH;
  const fitBotY = sockBotY - L.fitterH;

  const lowerGripGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0.022 * S],
    [0.014 * S, 0.022 * S],
    [0.018 * S, 0.012 * S],
    [0.018 * S, -0.004 * S],
    [0, -0.004 * S]
  ], 6)));
  const lowerGrip = markNamedPart(makeMesh('cord_grip_lower', lowerGripGeo, matDark));
  lowerGrip.position.set(0, sockTopY, 0);
  swayPivot.add(lowerGrip);
  lowerGripGeo.dispose();

  const socketBodyGeo = makeLatheProfile([
    [0, 0.004 * S],
    [L.rSocket * 0.62, 0.002 * S],
    [L.rSocket * 0.96, -0.014 * S],
    [L.rSocket * 1.04, -0.024 * S],
    [L.rSocket * 0.94, -0.032 * S],
    [L.rSocket * 0.94, -L.socketH * 0.68],
    [L.rSocket * 1.06, -L.socketH * 0.78],
    [L.rSocket * 1.06, -L.socketH * 0.90],
    [L.rSocket * 0.96, -L.socketH - 0.006 * S],
    [0, -L.socketH - 0.006 * S]
  ], radialSeg);
  const socketBody = markNamedPart(makeMesh('socket_housing', socketBodyGeo, matMetal));
  socketBody.position.set(0, sockTopY, 0);
  swayPivot.add(socketBody);
  socketBodyGeo.dispose();

  // Asymmetric vintage rotary switch paddle on +X
  const switchY = sockTopY - L.socketH * 0.48;
  makeStrutBetween('rotary_switch_shaft', [L.rSocket * 0.72, switchY, 0], [L.rSocket + 0.032 * S, switchY, 0], 0.0055 * S, matDark, {
    radialSeg: 8, parent: swayPivot
  });
  const switchKeyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, 0.018 * S],
    [0.014 * S, 0.018 * S],
    [0.010 * S, 0.006 * S],
    [0.014 * S, -0.018 * S],
    [-0.014 * S, -0.018 * S],
    [-0.010 * S, -0.006 * S]
  ], 0.008 * S, 0.0025 * S, { axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const switchKey = markNamedPart(makeMesh('rotary_switch_key', switchKeyGeo, matDark));
  switchKey.position.set(L.rSocket + 0.034 * S, switchY, 0);
  swayPivot.add(switchKey);
  switchKeyGeo.dispose();

  const fitterGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rSocket * 1.02, 0.008 * S],
    [L.rShadeNeck * 0.98, -L.fitterH * 0.28],
    [L.rShadeNeck * 1.18, -L.fitterH * 0.56],
    [L.rShadeNeck * 1.22, -L.fitterH * 0.86],
    [L.rShadeNeck * 1.12, -L.fitterH - 0.006 * S],
    [L.rShadeNeck * 0.86, -L.fitterH - 0.006 * S],
    [L.rShadeNeck * 0.82, -L.fitterH * 0.35],
    [0, -L.fitterH * 0.35]
  ], radialSeg);
  const fitterMesh = markNamedPart(makeMesh('shade_fitter_collar', fitterGeo, matMetal));
  fitterMesh.position.set(0, sockBotY, 0);
  swayPivot.add(fitterMesh);
  fitterGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.005 * S, 0],
    [0.005 * S, 0.014 * S],
    [0.011 * S, 0.016 * S],
    [0.011 * S, 0.024 * S],
    [0, 0.025 * S]
  ], 10);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.4;
    const screw = makeMesh(`fitter_thumbscrew_${i + 1}`, thumbGeo, matDark);
    screw.position.set(Math.cos(a) * L.rShadeNeck * 1.08, sockBotY - L.fitterH * 0.72, Math.sin(a) * L.rShadeNeck * 1.08);
    screw.rotation.set(0, -a, -Math.PI * 0.5);
    swayPivot.add(screw);
  }
  thumbGeo.dispose();

  const ceramicGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rSocket * 0.78, 0.006 * S],
    [L.rSocket * 0.74, -0.026 * S],
    [L.rSocket * 0.52, -0.032 * S],
    [0, -0.032 * S]
  ], fineSeg);
  const ceramicMesh = markNamedPart(makeMesh('ceramic_insulator', ceramicGeo, matCeramic));
  ceramicMesh.position.set(0, fitBotY + 0.012 * S, 0);
  swayPivot.add(ceramicMesh);
  ceramicGeo.dispose();

  // 4. Blown Glass Shade (double-walled FrontSide lathe profile)
  function evalShadeOuterR(t) {
    if (shadeStyle === 'ribbed_globe') {
      const a = t * Math.PI * 0.88 + 0.14;
      return L.rShadeNeck + (L.rShadeMax - L.rShadeNeck) * Math.pow(Math.sin(a), 0.78);
    }
    if (shadeStyle === 'flared_cone') {
      return L.rShadeNeck * (1.0 - t) + L.rShadeMax * Math.pow(t, 0.85);
    }
    // bell_dome
    const shoulder = Math.sin(Math.min(1, t * 1.35) * Math.PI * 0.5);
    const flare = t > 0.65 ? Math.pow((t - 0.65) / 0.35, 1.5) * 0.028 * S : 0;
    return L.rShadeNeck + (L.rShadeMax - L.rShadeNeck) * Math.pow(shoulder, 0.85) + flare;
  }

  const glassWall = 0.0085 * S;
  const shadePairs = [];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const y = fitBotY + 0.012 * S - t * (L.shadeH + 0.012 * S);
    shadePairs.push([evalShadeOuterR(t), y]);
  }
  const rBot = evalShadeOuterR(1);
  const yBot = fitBotY - L.shadeH;
  shadePairs.push([rBot - glassWall * 0.35, yBot - glassWall * 0.55]);
  shadePairs.push([rBot - glassWall * 1.05, yBot]);
  for (let i = steps - 1; i >= 0; i--) {
    const t = i / steps;
    const y = fitBotY + 0.012 * S - t * (L.shadeH + 0.012 * S);
    shadePairs.push([Math.max(0.012 * S, evalShadeOuterR(t) - glassWall), y]);
  }

  const shadeGeo = makeLatheProfile(shadePairs, radialSeg);
  const shadeMesh = markNamedPart(makeMesh('glass_shade', shadeGeo, matGlass, false));
  swayPivot.add(shadeMesh);
  shadeGeo.dispose();

  if (shadeStyle === 'ribbed_globe') {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const pts = [];
      for (let k = 0; k <= 8; k++) {
        const t = 0.06 + (k / 8) * 0.88;
        const r = evalShadeOuterR(t) + 0.003 * S;
        const y = fitBotY - t * L.shadeH;
        pts.push([Math.cos(a) * r, y, Math.sin(a) * r]);
      }
      const ribGeo = makeTaperedTube(pts, 0.0042 * S, 10, 6);
      const rib = makeMesh(`glass_meridian_rib_${i + 1}`, ribGeo, matMetal, false);
      swayPivot.add(rib);
      ribGeo.dispose();
    }
  } else {
    const rimRingGeo = new THREE.TorusGeometry(rBot - glassWall * 0.45, 0.0055 * S, 8, radialSeg);
    const rimRing = markNamedPart(makeMesh('shade_rim_trim', rimRingGeo, matMetal));
    rimRing.rotation.x = Math.PI * 0.5;
    rimRing.position.set(0, yBot - 0.002 * S, 0);
    swayPivot.add(rimRing);
    rimRingGeo.dispose();
  }

  // 5. Edison Bulb & Energy Core Pivot
  const bulbBaseGeo = makeLatheProfile([
    [0, 0.014 * S],
    [0.016 * S, 0.014 * S],
    [0.017 * S, -0.010 * S],
    [0.015 * S, -0.022 * S],
    [0, -0.022 * S]
  ], fineSeg);
  const bulbBase = markNamedPart(makeMesh('bulb_screw_base', bulbBaseGeo, matMetal));
  bulbBase.position.set(0, L.bulbTopLocalY, 0);
  swayPivot.add(bulbBase);
  bulbBaseGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.016 * S, -0.018 * S],
    [0.022 * S, -0.044 * S],
    [L.rBulb * 0.94, -0.078 * S],
    [L.rBulb, -0.108 * S],
    [L.rBulb * 0.72, -0.132 * S],
    [L.rBulb * 0.28, -L.bulbLen],
    [0, -L.bulbLen - 0.004 * S]
  ], lodSeg(20, 12));
  const bulbMesh = markNamedPart(makeMesh('edison_bulb_envelope', bulbGeo, matBulbGlass, false));
  bulbMesh.position.set(0, L.bulbTopLocalY, 0);
  swayPivot.add(bulbMesh);
  bulbGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, L.bulbCenterLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const stemGeo = makeLatheProfile([
    [0, L.bulbLen * 0.44],
    [0.006 * S, L.bulbLen * 0.44],
    [0.0045 * S, -L.bulbLen * 0.12],
    [0.008 * S, -L.bulbLen * 0.16],
    [0, -L.bulbLen * 0.18]
  ], 8);
  const stemMesh = makeMesh('filament_glass_stem', stemGeo, matDark, false);
  corePivot.add(stemMesh);
  stemGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rLoop = 0.014 * S;
    const cx = Math.cos(a) * rLoop;
    const cz = Math.sin(a) * rLoop;
    const filGeo = makeTaperedTube([
      [cx * 0.35, L.bulbLen * 0.32, cz * 0.35],
      [cx, L.bulbLen * 0.12, cz],
      [cx * 0.92, -L.bulbLen * 0.24, cz * 0.92],
      [cx * 0.25, -L.bulbLen * 0.26, cz * 0.25]
    ], 0.0028 * S, 8, 5);
    const fil = makeMesh(`edison_filament_${i + 1}`, filGeo, matFilament, false);
    corePivot.add(fil);
    filGeo.dispose();
  }

  const glowCoreGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const glowCore = markNamedPart(makeMesh('filament_core_orb', glowCoreGeo, matFilament, false));
  glowCore.position.set(0, -0.008 * S, 0);
  corePivot.add(glowCore);
  glowCoreGeo.dispose();

  // 6. Optional Protective Wire Cage Guard (structure knob)
  if (hasWireCage) {
    const rTopCage = L.rShadeNeck * 1.18;
    const rMidCage = evalShadeOuterR(0.55) + L.rCageGap;
    const rBotCage = rBot + L.rCageGap * 0.85;
    const yTopCage = fitBotY - 0.004 * S;
    const yMidCage = fitBotY - L.shadeH * 0.55;
    const yBotCage = yBot - 0.008 * S;
    const yFinial = yBot - L.cageDrop + 0.012 * S;

    const ringDefs = [
      ['cage_top_ring', rTopCage, yTopCage],
      ['cage_mid_ring', rMidCage, yMidCage],
      ['cage_bot_ring', rBotCage, yBotCage]
    ];
    for (const [rName, rad, ry] of ringDefs) {
      const rGeo = new THREE.TorusGeometry(rad, 0.0052 * S, 8, radialSeg);
      const rMesh = markNamedPart(makeMesh(rName, rGeo, matMetal));
      rMesh.rotation.x = Math.PI * 0.5;
      rMesh.position.set(0, ry, 0);
      swayPivot.add(rMesh);
      rGeo.dispose();
    }

    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const pts = [];
      for (let k = 0; k <= 6; k++) {
        const t = k / 6;
        const rad = evalShadeOuterR(t) + L.rCageGap * (0.35 + 0.65 * Math.sin(t * Math.PI));
        const ry = fitBotY - t * L.shadeH;
        pts.push([ca * rad, ry, sa * rad]);
      }
      pts.push([ca * rBotCage * 0.55, yBot - L.cageDrop * 0.62, sa * rBotCage * 0.55]);
      pts.push([0, yFinial, 0]);
      const ribGeo = makeTaperedTube(pts, 0.0048 * S, 12, 6);
      const ribMesh = makeMesh(`cage_guard_rib_${i + 1}`, ribGeo, matMetal);
      swayPivot.add(ribMesh);
      ribGeo.dispose();
    }

    const finialGeo = makeLatheProfile([
      [0, 0.014 * S],
      [0.015 * S, 0.010 * S],
      [0.018 * S, 0],
      [0.010 * S, -0.014 * S],
      [0, -0.018 * S]
    ], fineSeg);
    const finialMesh = markNamedPart(makeMesh('cage_bottom_finial', finialGeo, matDark));
    finialMesh.position.set(0, yFinial, 0);
    swayPivot.add(finialMesh);
    finialGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(canopyGroup, {
    name: 'col_pendant_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swayPivot, {
    name: 'col_pendant_body',
    type: 'capsule',
    axis: 'y',
    parentNode: swayPivot,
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