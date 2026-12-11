// Asset: stylized_wall_lamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: wall-back (+Z forward)
export const meta = {
  id: 'stylized_wall_lamp',
  name: 'Stylized Brass Wall Lamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lamp', 'wall_lamp', 'sconce', 'lantern', 'lighting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Flush rear mounting anchor on the wall backplate (+Z outward, +Y up)',
    vfx_emitter: 'Lantern bulb core center for warm glow, embers, or moth VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_brass',
      options: ['aged_brass', 'wrought_iron', 'copper_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.24,
      max: 0.44,
      step: 0.02
    },
    cageStyle: {
      type: 'select',
      group: 'structure',
      default: 'ribbed_cage',
      options: ['ribbed_cage', 'open_bell', 'ornate_lantern']
    },
    hasPullChain: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Brass Ribbed Sconce',
      values: { colorway: 'aged_brass', accentColor: '', armReach: 0.32, cageStyle: 'ribbed_cage', hasPullChain: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Bell Sconce',
      values: { colorway: 'wrought_iron', accentColor: '', armReach: 0.24, cageStyle: 'open_bell', hasPullChain: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Copper Harbor Lantern',
      values: { colorway: 'copper_harbor', accentColor: '', armReach: 0.44, cageStyle: 'ornate_lantern', hasPullChain: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Nighttime Warm Glow Sconce',
      values: { colorway: 'aged_brass', accentColor: '#FF9E2C', armReach: 0.34, cageStyle: 'ribbed_cage', hasPullChain: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Arcane Iron Wall Lantern',
      values: { colorway: 'wrought_iron', accentColor: '#00E5FF', armReach: 0.38, cageStyle: 'ornate_lantern', hasPullChain: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_street_lantern',
    'cozy_table_lamp',
    'wrought_iron_chandelier',
    'hanging_tavern_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_brass', 'wrought_iron', 'copper_harbor'], 'aged_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.24, 0.44, 0.32);
  const cageStyle = pick(options.cageStyle, ['ribbed_cage', 'open_bell', 'ornate_lantern'], 'ribbed_cage');
  const hasPullChain = options.hasPullChain !== undefined ? Boolean(options.hasPullChain) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, cageStyle, hasPullChain, nightMode, scale: scaleVal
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
    aged_brass:    { wood: '#7D4E2D', trim: '#D4A24C', iron: '#3A414A', glass: '#E6F4FA', glow: '#FF9E2C', fil: '#FFE299' },
    wrought_iron:  { wood: '#594232', trim: '#7E8A97', iron: '#2C313A', glass: '#D8EEF8', glow: '#FFB84D', fil: '#FFF0B8' },
    copper_harbor: { wood: '#6A3E26', trim: '#C8764B', iron: '#364549', glass: '#DFF5F0', glow: '#FF8C32', fil: '#FFDCA0' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plaqueW = 0.21 * S;
  const plaqueH = 0.36 * S;
  const plaqueD = 0.036 * S;
  const plaqueY = 0.0 * S;
  const escW = 0.145 * S;
  const escH = 0.165 * S;
  const escD = 0.022 * S;
  const escY = plaqueY + 0.028 * S;
  const armZ = armReach * S;
  const armBaseY = escY + 0.035 * S;
  const armPeakY = escY + 0.19 * S;
  const hoodTopY = escY + 0.115 * S;
  const hoodH = 0.095 * S;
  const rHood = (cageStyle === 'open_bell' ? 0.125 : 0.108) * S;
  const globeH = (cageStyle === 'ornate_lantern' ? 0.185 : 0.155) * S;
  const rGlobe = (cageStyle === 'open_bell' ? 0.072 : 0.088) * S;
  const bulbY = hoodTopY - hoodH - globeH * 0.42;
  const globeBotY = hoodTopY - hoodH - globeH;
  const rArm = 0.015 * S;
  const rBolt = 0.012 * S;
  const smoothVal = clamp(roleProfile.smoothness, 2.15, 2.55, 2.30);

  const L = strictLayout({
    S, plaqueW, plaqueH, plaqueD, plaqueY,
    escW, escH, escD, escY,
    armZ, armBaseY, armPeakY, hoodTopY, hoodH, rHood,
    globeH, rGlobe, bulbY, globeBotY, rArm, rBolt, smoothVal
  });

  const matWood = makeMat('mat_lamp_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: roleProfile.weatheringPreset
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 4
  });
  const matCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_lamp_filament', 'emissive_core', {
    color: pal.fil,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 2.20 : 0.45,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 2.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_lamp_wood) matByName.mat_lamp_wood.color.set(p.wood);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_glass) matByName.mat_lamp_glass.color.set(p.glass);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.65);
    }
    if (matByName.mat_lamp_filament) {
      matByName.mat_lamp_filament.color.set(p.fil);
      setDayEmissive(matByName.mat_lamp_filament, gHex, 0.45);
      setNightEmissive(matByName.mat_lamp_filament, gHex, 2.20);
    }
  });

  // 1. Wall Backplate Shield + Rear Gasket + Brass Escutcheon
  const pw = L.plaqueW * 0.5;
  const ph = L.plaqueH * 0.5;
  const plaquePts = [
    [-pw * 0.72, ph],
    [pw * 0.72, ph],
    [pw, ph * 0.62],
    [pw * 0.94, -ph * 0.58],
    [pw * 0.58, -ph],
    [-pw * 0.58, -ph],
    [-pw * 0.94, -ph * 0.58],
    [-pw, ph * 0.62]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.009 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const plaqueMesh = markNamedPart(makeMesh('lamp_wall_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.plaqueY, L.plaqueD * 0.5 + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const gasketGeo = makeRoundedBox(L.plaqueW * 0.86, L.plaqueH * 0.88, 0.014 * S, 0.006 * S, 1, L.smoothVal);
  const gasketMesh = makeMesh('lamp_back_gasket', gasketGeo, matIron);
  gasketMesh.position.set(0, L.plaqueY, 0.007 * S);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const escGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.escW, L.escH, L.escD, 0.012 * S, 2, L.smoothVal, 0.96));
  const escMesh = markNamedPart(makeMesh('lamp_escutcheon', escGeo, matTrim));
  escMesh.position.set(0, L.escY, L.plaqueD + L.escD * 0.45 + 0.008 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.006 * S], [L.rBolt * 0.72, 0.013 * S], [0, 0.015 * S]
  ], lodSeg(10, 8));
  boltGeo.rotateX(Math.PI * 0.5);
  const boltOffsets = [
    [-L.plaqueW * 0.34, L.plaqueH * 0.36],
    [L.plaqueW * 0.34, L.plaqueH * 0.36],
    [-L.plaqueW * 0.32, -L.plaqueH * 0.35],
    [L.plaqueW * 0.32, -L.plaqueH * 0.35]
  ];
  for (const [idx, [bx, by]] of boltOffsets.entries()) {
    const bolt = makeMesh(`lamp_bolt_${idx + 1}`, boltGeo, matTrim);
    bolt.position.set(bx, L.plaqueY + by, L.plaqueD + 0.006 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_lamp_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D08B';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('lamp_nameplate', plaqueMesh, matNameplate, [L.plaqueW * 0.46, 0.036 * S], {
    face: '+z',
    offsetUV: [0, -L.plaqueH * 0.31],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Swan-Neck Wall Arm + Forged Scroll Support Brace
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.016 * S], [0.022 * S, 0.028 * S], [0, 0.030 * S]
  ], lodSeg(14, 10)));
  bossGeo.rotateX(Math.PI * 0.5);
  const armBoss = markNamedPart(makeMesh('lamp_arm_boss', bossGeo, matIron));
  armBoss.position.set(0, L.armBaseY, L.plaqueD + L.escD * 0.55);
  animGroup.add(armBoss);

  const lowerBoss = makeMesh('lamp_brace_boss', bossGeo, matIron);
  lowerBoss.position.set(0, L.escY - 0.052 * S, L.plaqueD + L.escD * 0.55);
  lowerBoss.scale.set(0.78, 0.78, 0.85);
  animGroup.add(lowerBoss);
  bossGeo.dispose();

  const armPts = [
    [0, L.armBaseY, L.plaqueD + 0.014 * S],
    [0, L.armBaseY + 0.035 * S, L.armZ * 0.28],
    [0, L.armPeakY, L.armZ * 0.62],
    [0, L.armPeakY - 0.008 * S, L.armZ * 0.92],
    [0, L.hoodTopY + 0.012 * S, L.armZ]
  ];
  const armGeo = makeTaperedTube(
    armPts,
    [L.rArm * 1.18, L.rArm, L.rArm * 0.94, L.rArm * 0.96, L.rArm * 1.10],
    lodSeg(18, 12),
    lodSeg(10, 8),
    { capEnds: true }
  );
  const armMesh = markNamedPart(makeMesh('lamp_swan_arm', armGeo, matIron));
  animGroup.add(armMesh);
  armGeo.dispose();

  const bracePts = [
    [0, L.escY - 0.052 * S, L.plaqueD + 0.016 * S],
    [0, L.escY - 0.042 * S, L.armZ * 0.34],
    [0, L.armBaseY + 0.025 * S, L.armZ * 0.46],
    [0, L.armPeakY - 0.018 * S, L.armZ * 0.58]
  ];
  const braceGeo = makeTaperedTube(
    bracePts,
    [L.rArm * 0.72, L.rArm * 0.62, L.rArm * 0.58, L.rArm * 0.68],
    lodSeg(14, 10),
    lodSeg(8, 6),
    { capEnds: true }
  );
  const braceMesh = markNamedPart(makeMesh('lamp_scroll_brace', braceGeo, matTrim));
  animGroup.add(braceMesh);
  braceGeo.dispose();

  const armCollarGeo = new THREE.TorusGeometry(L.rArm * 1.32, 0.007 * S, 8, lodSeg(14, 10));
  const armCollar = makeMesh('lamp_arm_collar', armCollarGeo, matTrim);
  armCollar.position.set(0, L.armPeakY - 0.014 * S, L.armZ * 0.58);
  armCollar.rotation.x = 0.25;
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  // 3. Multi-Tiered Lantern Hood Cap + Chimney Crown + Top Finial
  const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHood * 0.96, 0],
    [L.rHood * 1.04, 0.008 * S],
    [L.rHood * 0.98, 0.022 * S],
    [L.rHood * 0.74, L.hoodH * 0.58],
    [L.rHood * 0.44, L.hoodH * 0.88],
    [L.rHood * 0.36, L.hoodH],
    [0, L.hoodH]
  ], lodSeg(18, 12)));
  const hoodMesh = markNamedPart(makeMesh('lamp_hood_cap', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.hoodTopY - L.hoodH, L.armZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const chimneyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHood * 0.36, 0],
    [L.rHood * 0.38, 0.018 * S],
    [L.rHood * 0.28, 0.036 * S],
    [L.rHood * 0.33, 0.044 * S],
    [0, 0.046 * S]
  ], lodSeg(14, 10)));
  const chimneyMesh = markNamedPart(makeMesh('lamp_chimney_crown', chimneyGeo, matIron));
  chimneyMesh.position.set(0, L.hoodTopY - 0.006 * S, L.armZ);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const topFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.020 * S, 0.014 * S],
    [0.012 * S, 0.030 * S],
    [0, 0.038 * S]
  ], lodSeg(12, 8)));
  const topFinial = makeMesh('lamp_top_finial', topFinialGeo, matTrim);
  topFinial.position.set(0, L.hoodTopY + 0.034 * S, L.armZ);
  animGroup.add(topFinial);
  topFinialGeo.dispose();

  // 4. Energy Core Pivot + Edison Bulb + Glowing Filament
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bulbY, L.armZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const socketGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.028 * S, 0.016 * S],
    [0.025 * S, 0.034 * S],
    [0, 0.034 * S]
  ], lodSeg(12, 8));
  const bulbSocket = makeMesh('lamp_bulb_socket', socketGeo, matTrim);
  bulbSocket.position.set(0, L.globeH * 0.26, 0);
  corePivot.add(bulbSocket);
  socketGeo.dispose();

  const bulbGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.026 * S, -0.036 * S],
    [0.034 * S, -0.010 * S],
    [0.022 * S, 0.022 * S],
    [0.018 * S, 0.034 * S],
    [0, 0.034 * S]
  ], lodSeg(14, 10));
  const bulbMesh = markNamedPart(makeMesh('lamp_bulb_core', bulbGeo, matCore, false));
  corePivot.add(bulbMesh);
  bulbGeo.dispose();

  const filPts = [
    [-0.008 * S, 0.020 * S, 0],
    [-0.014 * S, -0.016 * S, 0.004 * S],
    [0, -0.026 * S, 0],
    [0.014 * S, -0.016 * S, -0.004 * S],
    [0.008 * S, 0.020 * S, 0]
  ];
  const filGeo = makeTaperedTube(filPts, 0.0038 * S, 10, 6, { capEnds: true });
  const filMesh = makeMesh('lamp_filament', filGeo, matFilament, false);
  corePivot.add(filMesh);
  filGeo.dispose();

  // 5. Outer Glass Lantern Globe
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rGlobe * 0.62, 0.004 * S],
    [L.rGlobe * 0.94, L.globeH * 0.26],
    [L.rGlobe * 1.0, L.globeH * 0.56],
    [L.rGlobe * 0.84, L.globeH * 0.88],
    [L.rGlobe * 0.68, L.globeH],
    [0, L.globeH]
  ], lodSeg(18, 12));
  const glassMesh = markNamedPart(makeMesh('lamp_glass_globe', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.globeBotY, L.armZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 6. Structure-Dependent Protective Cage / Open Bell / Ornate Lantern
  if (cageStyle === 'open_bell') {
    const rimGeo = new THREE.TorusGeometry(L.rHood * 0.98, 0.009 * S, 8, lodSeg(20, 14));
    rimGeo.rotateX(Math.PI * 0.5);
    const openRim = markNamedPart(makeMesh('lamp_open_rim', rimGeo, matIron));
    openRim.position.set(0, L.hoodTopY - L.hoodH + 0.004 * S, L.armZ);
    animGroup.add(openRim);
    rimGeo.dispose();
  } else {
    const ribCount = cageStyle === 'ornate_lantern' ? 6 : 4;
    const rCage = L.rGlobe + 0.012 * S;
    const rRib = (cageStyle === 'ornate_lantern' ? 0.0075 : 0.0062) * S;

    const botRingGeo = new THREE.TorusGeometry(L.rGlobe * 0.68, 0.009 * S, 8, lodSeg(18, 12));
    botRingGeo.rotateX(Math.PI * 0.5);
    const botRing = markNamedPart(makeMesh('lamp_cage_ring', botRingGeo, matTrim));
    botRing.position.set(0, L.globeBotY + 0.004 * S, L.armZ);
    animGroup.add(botRing);
    botRingGeo.dispose();

    for (let i = 0; i < ribCount; i++) {
      const ang = (i / ribCount) * Math.PI * 2 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rHood * 0.86, L.hoodTopY - L.hoodH + 0.008 * S, L.armZ + sa * L.rHood * 0.86],
        [ca * rCage * 1.04, L.globeBotY + L.globeH * 0.62, L.armZ + sa * rCage * 1.04],
        [ca * rCage * 0.98, L.globeBotY + L.globeH * 0.26, L.armZ + sa * rCage * 0.98],
        [ca * L.rGlobe * 0.68, L.globeBotY + 0.002 * S, L.armZ + sa * L.rGlobe * 0.68]
      ];
      const ribGeo = makeTaperedTube(ribPts, rRib, 10, 6, { capEnds: true });
      const rib = makeMesh(`lamp_cage_rib_${i + 1}`, ribGeo, matIron);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const dropGeo = bakeConvexEdgeHighlight(
      cageStyle === 'ornate_lantern'
        ? makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))
        : makeLatheProfile([
            [0, -0.042 * S],
            [0.010 * S, -0.028 * S],
            [0.020 * S, -0.012 * S],
            [0.028 * S, 0.006 * S],
            [0, 0.008 * S]
          ], lodSeg(12, 8))
    );
    const dropFinial = markNamedPart(makeMesh('lamp_bottom_finial', dropGeo, matTrim));
    dropFinial.position.set(0, L.globeBotY - (cageStyle === 'ornate_lantern' ? 0.016 * S : 0.002 * S), L.armZ);
    animGroup.add(dropFinial);
    dropGeo.dispose();

    if (cageStyle === 'ornate_lantern') {
      const midBandGeo = new THREE.TorusGeometry(rCage * 1.02, 0.0065 * S, 8, lodSeg(18, 12));
      midBandGeo.rotateX(Math.PI * 0.5);
      const midBand = makeMesh('lamp_ornate_band', midBandGeo, matTrim);
      midBand.position.set(0, L.globeBotY + L.globeH * 0.48, L.armZ);
      animGroup.add(midBand);
      midBandGeo.dispose();
    }
  }

  // 7. Optional Tactile Brass Pull-Chain Switch
  if (hasPullChain) {
    const chainX = 0.032 * S;
    const chainZ = L.plaqueD + L.escD * 0.65;
    const chainTopY = L.escY - 0.042 * S;
    const chainLen = 0.145 * S;

    const swCollarGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.009 * S, 0.018 * S], [0, 0.018 * S]
    ], 10);
    const swCollar = makeMesh('lamp_switch_collar', swCollarGeo, matTrim);
    swCollar.position.set(chainX, chainTopY - 0.012 * S, chainZ);
    animGroup.add(swCollar);
    swCollarGeo.dispose();

    const chainGeo = makeTaperedTube(
      [[chainX, chainTopY - 0.006 * S, chainZ], [chainX, chainTopY - chainLen, chainZ]],
      0.0032 * S, 6, 6, { capEnds: true }
    );
    const chainCord = markNamedPart(makeMesh('lamp_pull_chain', chainGeo, matTrim));
    animGroup.add(chainCord);
    chainGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    for (let b = 1; b <= 4; b++) {
      const bead = makeMesh(`lamp_chain_bead_${b}`, beadGeo, matTrim);
      bead.position.set(chainX, chainTopY - chainLen * (b / 5), chainZ);
      animGroup.add(bead);
    }
    beadGeo.dispose();

    const bobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.026 * S],
      [0.010 * S, -0.018 * S],
      [0.012 * S, -0.004 * S],
      [0.006 * S, 0.008 * S],
      [0, 0.010 * S]
    ], lodSeg(10, 8)));
    const pullBob = markNamedPart(makeMesh('lamp_pull_bob', bobGeo, matTrim));
    pullBob.position.set(chainX, chainTopY - chainLen - 0.006 * S, chainZ);
    animGroup.add(pullBob);
    bobGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.plaqueY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: []
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plaqueMesh, {
    name: 'col_lamp_plaque',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([hoodMesh, glassMesh], {
    name: 'col_lamp_lantern',
    type: 'capsule',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}