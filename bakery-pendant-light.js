// Asset: bakery_pendant_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Cozy artisan boulangerie pendant light with double-walled enamel shade, turned walnut accents, Edison bulb & optional wire cage.
// Archetype: interactive_prop | Rig: static_diorama (pendulum lamp_sway_pivot + core_pivot) | Auto-Bottom Aligned.

export const meta = {
  id: 'bakery_pendant_light',
  name: 'Bakery Pendant Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['hangable_ceiling', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'pendant', 'lamp', 'lighting', 'cozy', 'artisan', 'enamel', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Ceiling canopy flush mounting anchor for ceiling beams or slabs',
    vfx_emitter: 'Edison bulb center for warm light shafts, dust motes, or glow VFX',
    slot_1: 'Pull-chain finial anchor beneath the brass socket collar for charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_enamel',
      options: ['cream_enamel', 'sage_bistro', 'copper_hearth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shadeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.20,
      max: 0.38,
      step: 0.02
    },
    dropLength: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.55,
      max: 1.45,
      step: 0.05
    },
    shadeStyle: {
      type: 'select',
      group: 'structure',
      default: 'scalloped_dome',
      options: ['scalloped_dome', 'tiered_barn', 'ribbed_bell']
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cream Boulangerie Pendant',
      values: { colorway: 'cream_enamel', accentColor: '', shadeRadius: 0.28, dropLength: 0.92, shadeStyle: 'scalloped_dome', hasWireCage: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Counter Lamp',
      values: { colorway: 'sage_bistro', accentColor: '', shadeRadius: 0.20, dropLength: 0.55, shadeStyle: 'ribbed_bell', hasWireCage: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Hearth Chandelier',
      values: { colorway: 'copper_hearth', accentColor: '', shadeRadius: 0.38, dropLength: 1.40, shadeStyle: 'tiered_barn', hasWireCage: true, nightMode: false }
    },
    night_or_state: {
      label: 'Warm Evening Glow',
      values: { colorway: 'cream_enamel', accentColor: '#FF9E2C', shadeRadius: 0.30, dropLength: 0.96, shadeStyle: 'scalloped_dome', hasWireCage: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Vintage Tiered Bistro',
      values: { colorway: 'sage_bistro', accentColor: '#FFD166', shadeRadius: 0.32, dropLength: 0.80, shadeStyle: 'tiered_barn', hasWireCage: false, nightMode: false }
    }
  },
  relatedAssets: [
    'artisan_bread_display_rack',
    'brass_cafe_wall_sconce',
    'bakery_chalkboard_easel',
    'pastry_glass_cloche_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_enamel', 'sage_bistro', 'copper_hearth'], 'cream_enamel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shadeRadius = clamp(options.shadeRadius, 0.20, 0.38, 0.28);
  const dropLength = clamp(options.dropLength, 0.55, 1.45, 0.92);
  const shadeStyle = pick(options.shadeStyle, ['scalloped_dome', 'tiered_barn', 'ribbed_bell'], 'scalloped_dome');
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, shadeRadius, dropLength, shadeStyle, hasWireCage, nightMode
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
    cream_enamel: {
      shadeOuter: '#F4E8D2',
      shadeInner: '#FFF8EB',
      brass: '#D4A24C',
      iron: '#4A3B31',
      wood: '#8D5B34',
      cord: '#6B4E37',
      glass: '#FFE8B8',
      bulb: '#FF9E2C'
    },
    sage_bistro: {
      shadeOuter: '#5D7F6B',
      shadeInner: '#F9F3E3',
      brass: '#CFA052',
      iron: '#363E3A',
      wood: '#9C6B3F',
      cord: '#4A433B',
      glass: '#FFEEC8',
      bulb: '#FFA83B'
    },
    copper_hearth: {
      shadeOuter: '#B86642',
      shadeInner: '#FDECD2',
      brass: '#E0AE58',
      iron: '#3D302A',
      wood: '#6E4726',
      cord: '#523B2D',
      glass: '#FFDFA6',
      bulb: '#FF8A1E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_enamel;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const shadeH = shadeStyle === 'ribbed_bell'
    ? shadeRadius * 0.96
    : (shadeStyle === 'tiered_barn' ? shadeRadius * 0.72 : shadeRadius * 0.80);
  const rCanopy = Math.max(0.075, shadeRadius * 0.30);
  const canopyH = 0.058;
  const neckH = 0.095;
  const rNeck = Math.max(0.044, shadeRadius * 0.18);
  const rCord = 0.0085;
  const rBulb = Math.min(0.056, shadeRadius * 0.21);
  const bulbH = rBulb * 2.35;
  const rCage = rBulb * 1.92;
  const cageDrop = hasWireCage ? bulbH * 1.18 : 0.0;
  const totalClearBelowRim = hasWireCage ? Math.max(bulbH * 0.55, cageDrop * 0.45) : bulbH * 0.32;
  const canopyTopY = totalClearBelowRim + shadeH + neckH + dropLength + canopyH;
  const swayPivotY = canopyTopY - canopyH - 0.024;
  const shadeTopLocalY = -dropLength;
  const shadeRimLocalY = shadeTopLocalY - shadeH;
  const bulbCenterLocalY = shadeTopLocalY - shadeH * 0.56 - rBulb * 0.55;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    rShade: shadeRadius,
    shadeH,
    dropLength,
    rCanopy,
    canopyH,
    neckH,
    rNeck,
    rCord,
    rBulb,
    bulbH,
    rCage,
    cageDrop,
    canopyTopY,
    swayPivotY,
    shadeTopLocalY,
    shadeRimLocalY,
    bulbCenterLocalY,
    smoothVal
  });

  const matShadeOuter = makeMat('mat_pendant_shade_outer', 'primary_surface', {
    color: pal.shadeOuter,
    roughness: 0.36,
    metalness: 0.06,
    clearcoat: 0.42,
    clearcoatRoughness: 0.22,
    aoMode: 'warm'
  });
  const matShadeInner = makeMat('mat_pendant_shade_inner', 'secondary_trim', {
    color: pal.shadeInner,
    roughness: 0.32,
    metalness: 0.04,
    aoMode: 'warm',
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.24,
    nightUseAccent: true
  });
  const matBrass = makeMat('mat_pendant_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.28
  });
  const matIron = makeMat('mat_pendant_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.32
  });
  const matWood = makeMat('mat_pendant_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    normalScale: 0.45
  });
  const matCord = makeMat('mat_pendant_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.52
  });
  const matGlass = makeMat('mat_pendant_bulb_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });
  const matFilament = makeMat('mat_pendant_filament', 'emissive_core', {
    color: '#FFF4D6',
    roughness: 0.14,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 2.25 : 0.35,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 2.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_enamel;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_pendant_shade_outer) matByName.mat_pendant_shade_outer.color.set(p.shadeOuter);
    if (matByName.mat_pendant_shade_inner) {
      matByName.mat_pendant_shade_inner.color.set(p.shadeInner);
      setDayEmissive(matByName.mat_pendant_shade_inner, bHex, 0.03);
      setNightEmissive(matByName.mat_pendant_shade_inner, bHex, 0.24);
    }
    if (matByName.mat_pendant_brass) matByName.mat_pendant_brass.color.set(p.brass);
    if (matByName.mat_pendant_iron) matByName.mat_pendant_iron.color.set(p.iron);
    if (matByName.mat_pendant_wood) matByName.mat_pendant_wood.color.set(p.wood);
    if (matByName.mat_pendant_cord) matByName.mat_pendant_cord.color.set(p.cord);
    if (matByName.mat_pendant_bulb_glass) {
      matByName.mat_pendant_bulb_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_pendant_bulb_glass, bHex, 0.08);
      setNightEmissive(matByName.mat_pendant_bulb_glass, bHex, 0.45);
    }
    if (matByName.mat_pendant_filament) {
      setDayEmissive(matByName.mat_pendant_filament, bHex, 0.35);
      setNightEmissive(matByName.mat_pendant_filament, bHex, 2.25);
    }
  });

  // ---- 1. Ceiling Canopy Rose (Static Root on animGroup) ----
  const canopyGroup = new THREE.Group();
  canopyGroup.name = 'ceiling_canopy_group';
  animGroup.add(canopyGroup);

  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopy * 1.04, 0],
    [L.rCanopy * 1.04, -0.010],
    [L.rCanopy * 0.94, -0.014],
    [L.rCanopy * 0.86, -0.026],
    [L.rCanopy * 0.62, -0.044],
    [L.rCanopy * 0.36, -L.canopyH],
    [0, -L.canopyH]
  ], lodSeg(24, 14)));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy_rose', canopyGeo, matBrass));
  canopyMesh.position.set(0, L.canopyTopY, 0);
  canopyGroup.add(canopyMesh);
  canopyGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0.005],
    [L.rCanopy * 1.08, 0.005],
    [L.rCanopy * 1.08, -0.006],
    [0, -0.006]
  ], lodSeg(24, 14));
  const gasketMesh = makeMesh('ceiling_canopy_gasket', gasketGeo, matIron);
  gasketMesh.position.set(0, L.canopyTopY, 0);
  canopyGroup.add(gasketMesh);
  gasketGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0085, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const screw = makeMesh(`canopy_screw_${i + 1}`, screwGeo, matIron);
    screw.position.set(
      Math.cos(ang) * L.rCanopy * 0.88,
      L.canopyTopY - 0.016,
      Math.sin(ang) * L.rCanopy * 0.88
    );
    canopyGroup.add(screw);
  }
  screwGeo.dispose();

  const gripNutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.008],
    [0.020, 0.008],
    [0.022, -0.006],
    [0.016, -0.016],
    [0.014, -0.026],
    [0, -0.026]
  ], lodSeg(12, 8)));
  const gripNut = markNamedPart(makeMesh('canopy_cord_grip', gripNutGeo, matIron));
  gripNut.position.set(0, L.canopyTopY - L.canopyH + 0.006, 0);
  canopyGroup.add(gripNut);
  gripNutGeo.dispose();

  const topLoopGeo = new THREE.TorusGeometry(0.016, 0.0045, 8, 14);
  const topLoop = makeMesh('canopy_hang_loop', topLoopGeo, matBrass);
  topLoop.position.set(0, L.swayPivotY + 0.006, 0);
  canopyGroup.add(topLoop);
  topLoopGeo.dispose();

  // ---- 2. Pendulum Sway Pivot (Zeroed Rest Pose) ----
  const swayPivot = markNamedPart(mountPivotAtLocal('lamp_sway_pivot', animGroup, [0, L.swayPivotY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-12, 12] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.35 }
  }));

  // ---- 3. Braided Fabric Cord, Suspension Chain & Artisan Wood Beads ----
  const cordPts = [];
  const cordSteps = 10;
  for (let i = 0; i <= cordSteps; i++) {
    const t = i / cordSteps;
    const y = -t * (L.dropLength + 0.02);
    const wave = Math.sin(t * Math.PI) * 0.0035;
    cordPts.push([wave, y, -wave * 0.6]);
  }
  const cordGeo = makeTaperedTube(cordPts, L.rCord, lodSeg(18, 10), lodSeg(10, 8), { capEnds: true });
  const cordMesh = markNamedPart(makeMesh('braided_power_cord', cordGeo, matCord));
  swayPivot.add(cordMesh);
  cordGeo.dispose();

  const chainLinkCount = Math.max(4, Math.min(12, Math.floor(L.dropLength / 0.11)));
  const linkGeo = new THREE.TorusGeometry(0.013, 0.0036, 6, 12);
  const chainStartY = -0.016;
  const chainEndY = L.shadeTopLocalY + L.neckH + 0.11;
  if (chainStartY > chainEndY + 0.04) {
    for (let i = 0; i < chainLinkCount; i++) {
      const t = chainLinkCount > 1 ? i / (chainLinkCount - 1) : 0.5;
      const ly = chainStartY + t * (chainEndY - chainStartY);
      const link = makeMesh(`brass_chain_link_${i + 1}`, linkGeo, matBrass);
      link.position.set(0.012, ly, 0);
      link.scale.set(0.75, 1.35, 0.75);
      link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
      swayPivot.add(link);
    }
  }
  linkGeo.dispose();

  const woodBeadGeo = makeLatheProfile([
    [0, 0.024],
    [0.016, 0.022],
    [0.032, 0.010],
    [0.034, 0.0],
    [0.032, -0.010],
    [0.016, -0.022],
    [0, -0.024]
  ], lodSeg(18, 12));
  const beadLower = markNamedPart(makeMesh('artisan_wood_bead_lower', woodBeadGeo, matWood));
  beadLower.position.set(0, L.shadeTopLocalY + L.neckH + 0.028, 0);
  swayPivot.add(beadLower);

  const beadUpper = makeMesh('artisan_wood_bead_upper', woodBeadGeo, matWood);
  beadUpper.scale.set(0.76, 0.78, 0.76);
  beadUpper.position.set(0, L.shadeTopLocalY + L.neckH + 0.072, 0);
  swayPivot.add(beadUpper);
  woodBeadGeo.dispose();

  const spacerRingGeo = new THREE.TorusGeometry(0.019, 0.0045, 8, 16);
  for (const [idx, sy] of [
    [1, L.shadeTopLocalY + L.neckH + 0.051],
    [2, L.shadeTopLocalY + L.neckH + 0.092]
  ]) {
    const ring = makeMesh(`brass_bead_spacer_${idx}`, spacerRingGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, sy, 0);
    swayPivot.add(ring);
  }
  spacerRingGeo.dispose();

  // ---- 4. Shade Neck Gallery, Vents & Rotary Dimmer Key ----
  const neckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.neckH + 0.008],
    [0.022, L.neckH + 0.008],
    [0.026, L.neckH - 0.012],
    [L.rNeck * 0.76, L.neckH - 0.024],
    [L.rNeck * 0.94, L.neckH * 0.52],
    [L.rNeck * 1.06, L.neckH * 0.28],
    [L.rNeck * 1.18, 0.006],
    [L.rNeck * 1.12, -0.014],
    [0, -0.014]
  ], lodSeg(24, 14)));
  const neckMesh = markNamedPart(makeMesh('brass_shade_gallery', neckGeo, matBrass));
  neckMesh.position.set(0, L.shadeTopLocalY, 0);
  swayPivot.add(neckMesh);
  neckGeo.dispose();

  const ventStudGeo = new THREE.SphereGeometry(0.0075, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const stud = makeMesh(`gallery_vent_rivet_${i + 1}`, ventStudGeo, matIron);
    stud.position.set(
      Math.cos(ang) * L.rNeck * 0.98,
      L.shadeTopLocalY + L.neckH * 0.44,
      Math.sin(ang) * L.rNeck * 0.98
    );
    swayPivot.add(stud);
  }
  ventStudGeo.dispose();

  // Asymmetric vintage rotary dimmer switch on +X side of brass gallery
  const dimmerStem = makeStrutBetween(
    'dimmer_switch_stem',
    [L.rNeck * 0.72, L.shadeTopLocalY + L.neckH * 0.58, 0],
    [L.rNeck + 0.036, L.shadeTopLocalY + L.neckH * 0.58, 0],
    [0.005, 0.005],
    matBrass,
    { embed: 0.006, radialSeg: 8, parent: swayPivot }
  );
  markNamedPart(dimmerStem);

  const dimmerKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010, 0.026, 0.032, 0.0035, 1, 2.4));
  const dimmerKey = markNamedPart(makeMesh('dimmer_switch_paddle', dimmerKeyGeo, matIron));
  dimmerKey.position.set(L.rNeck + 0.040, L.shadeTopLocalY + L.neckH * 0.58, 0);
  swayPivot.add(dimmerKey);
  dimmerKeyGeo.dispose();

  // ---- 5. Hero Enamel Shade (Outer Shell + Reflective Inner Liner + Style Details) ----
  const shadeSeg = lodSeg(36, 20);
  const wallT = 0.012;
  let outerPts = [];
  let innerPts = [];

  if (shadeStyle === 'tiered_barn') {
    outerPts = [
      [0, 0.012],
      [L.rNeck * 1.10, 0.012],
      [L.rShade * 0.46, -L.shadeH * 0.14],
      [L.rShade * 0.62, -L.shadeH * 0.34],
      [L.rShade * 0.86, -L.shadeH * 0.68],
      [L.rShade * 1.00, -L.shadeH * 0.94],
      [L.rShade * 1.02, -L.shadeH],
      [L.rShade * 0.96, -L.shadeH - 0.006],
      [0, -L.shadeH * 0.18]
    ];
    innerPts = [
      [0, -0.012],
      [L.rNeck * 0.92, -0.012],
      [L.rShade * 0.56, -L.shadeH * 0.38],
      [L.rShade * 0.82, -L.shadeH * 0.72],
      [L.rShade * 0.95, -L.shadeH + 0.002],
      [0, -L.shadeH * 0.22]
    ];
  } else if (shadeStyle === 'ribbed_bell') {
    outerPts = [
      [0, 0.012],
      [L.rNeck * 1.08, 0.012],
      [L.rShade * 0.48, -L.shadeH * 0.12],
      [L.rShade * 0.74, -L.shadeH * 0.36],
      [L.rShade * 0.90, -L.shadeH * 0.68],
      [L.rShade * 1.00, -L.shadeH * 0.96],
      [L.rShade * 0.98, -L.shadeH - 0.006],
      [0, -L.shadeH * 0.20]
    ];
    innerPts = [
      [0, -0.012],
      [L.rNeck * 0.92, -0.012],
      [L.rShade * 0.68, -L.shadeH * 0.40],
      [L.rShade * 0.86, -L.shadeH * 0.72],
      [L.rShade * 0.95, -L.shadeH + 0.002],
      [0, -L.shadeH * 0.24]
    ];
  } else {
    // scalloped_dome (classic French boulangerie enamel dome)
    outerPts = [
      [0, 0.012],
      [L.rNeck * 1.12, 0.012],
      [L.rShade * 0.56, -L.shadeH * 0.10],
      [L.rShade * 0.82, -L.shadeH * 0.34],
      [L.rShade * 0.96, -L.shadeH * 0.68],
      [L.rShade * 1.01, -L.shadeH * 0.95],
      [L.rShade * 0.97, -L.shadeH - 0.006],
      [0, -L.shadeH * 0.18]
    ];
    innerPts = [
      [0, -0.012],
      [L.rNeck * 0.94, -0.012],
      [L.rShade * 0.76, -L.shadeH * 0.38],
      [L.rShade * 0.91, -L.shadeH * 0.72],
      [L.rShade * 0.95, -L.shadeH + 0.002],
      [0, -L.shadeH * 0.22]
    ];
  }

  // Watertight outer shell (closed dome profile with recessed bottom cavity)
  const outerShellPts = outerPts.slice(0, -1).concat([
    [L.rShade * 0.94, -L.shadeH + 0.006],
    [L.rShade * 0.80, -L.shadeH * 0.68],
    [L.rShade * 0.52, -L.shadeH * 0.30],
    [L.rNeck * 0.82, -0.018],
    [0, -0.018]
  ]);
  const shadeOuterGeo = makeLatheProfile(outerShellPts, shadeSeg);
  const shadeOuterMesh = markNamedPart(makeMesh('enamel_shade_outer', shadeOuterGeo, matShadeOuter));
  shadeOuterMesh.position.set(0, L.shadeTopLocalY, 0);
  swayPivot.add(shadeOuterMesh);
  shadeOuterGeo.dispose();

  // Bright reflective inner liner inset cleanly by wallT for zero Z-fighting
  const linerPts = [
    [0, -0.024],
    [L.rNeck * 0.78, -0.024],
    [L.rShade * 0.49, -L.shadeH * 0.32],
    [L.rShade * 0.77, -L.shadeH * 0.70],
    [L.rShade * 0.91, -L.shadeH + 0.012],
    [L.rShade * 0.89, -L.shadeH + 0.018],
    [L.rShade * 0.74, -L.shadeH * 0.68],
    [L.rShade * 0.46, -L.shadeH * 0.31],
    [L.rNeck * 0.74, -0.030],
    [0, -0.030]
  ];
  const shadeInnerGeo = makeLatheProfile(linerPts, shadeSeg);
  const shadeInnerMesh = markNamedPart(makeMesh('enamel_shade_liner', shadeInnerGeo, matShadeInner));
  shadeInnerMesh.position.set(0, L.shadeTopLocalY, 0);
  swayPivot.add(shadeInnerMesh);
  shadeInnerGeo.dispose();

  // Rolled brass rim bead hugging the lower edge
  const rimRingGeo = new THREE.TorusGeometry(L.rShade * 0.985, wallT * 0.72, 10, shadeSeg);
  const rimRing = markNamedPart(makeMesh('shade_rolled_rim', rimRingGeo, matBrass));
  rimRing.rotation.x = Math.PI * 0.5;
  rimRing.position.set(0, L.shadeRimLocalY, 0);
  swayPivot.add(rimRing);
  rimRingGeo.dispose();

  // Structure-specific architectural details
  if (shadeStyle === 'scalloped_dome') {
    const scallopCount = 12;
    const scallopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rShade * 0.44,
      0.022,
      0.038,
      0.008,
      1,
      L.smoothVal
    ));
    const studGeo = new THREE.SphereGeometry(0.0065, 8, 6);
    for (let i = 0; i < scallopCount; i++) {
      const ang = (i / scallopCount) * Math.PI * 2;
      const sc = makeMesh(`shade_scallop_lip_${i + 1}`, scallopGeo, matShadeOuter);
      sc.position.set(
        Math.cos(ang) * L.rShade * 0.985,
        L.shadeRimLocalY - 0.004,
        Math.sin(ang) * L.rShade * 0.985
      );
      sc.rotation.y = -ang + Math.PI * 0.5;
      sc.rotation.x = 0.28;
      swayPivot.add(sc);

      const st = makeMesh(`shade_rim_stud_${i + 1}`, studGeo, matBrass);
      st.position.set(
        Math.cos(ang) * L.rShade * 1.005,
        L.shadeRimLocalY + 0.020,
        Math.sin(ang) * L.rShade * 1.005
      );
      swayPivot.add(st);
    }
    scallopGeo.dispose();
    studGeo.dispose();
  } else if (shadeStyle === 'tiered_barn') {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.030],
      [L.rNeck * 1.15, 0.030],
      [L.rShade * 0.54, 0.008],
      [L.rShade * 0.64, -0.016],
      [L.rShade * 0.58, -0.022],
      [L.rNeck * 0.95, 0.008],
      [0, 0.008]
    ], lodSeg(28, 16)));
    const upperCap = markNamedPart(makeMesh('barn_upper_vent_tier', capGeo, matShadeOuter));
    upperCap.position.set(0, L.shadeTopLocalY - L.shadeH * 0.14, 0);
    swayPivot.add(upperCap);
    capGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const sx = Math.cos(ang) * L.rShade * 0.52;
      const sz = Math.sin(ang) * L.rShade * 0.52;
      makeStrutBetween(
        `barn_tier_strut_${i + 1}`,
        [sx, L.shadeTopLocalY - L.shadeH * 0.28, sz],
        [sx, L.shadeTopLocalY - L.shadeH * 0.14, sz],
        [0.006, 0.006],
        matBrass,
        { embed: 0.010, radialSeg: 8, parent: swayPivot }
      );
    }
  } else {
    // ribbed_bell: 8 curved meridian brass ribs hugging the bell contour
    const ribCount = 8;
    for (let i = 0; i < ribCount; i++) {
      const ang = (i / ribCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const pts = [
        [ca * L.rNeck * 1.06, L.shadeTopLocalY + 0.006, sa * L.rNeck * 1.06],
        [ca * L.rShade * 0.52, L.shadeTopLocalY - L.shadeH * 0.14, sa * L.rShade * 0.52],
        [ca * L.rShade * 0.77, L.shadeTopLocalY - L.shadeH * 0.38, sa * L.rShade * 0.77],
        [ca * L.rShade * 0.93, L.shadeTopLocalY - L.shadeH * 0.70, sa * L.rShade * 0.93],
        [ca * L.rShade * 1.00, L.shadeRimLocalY + 0.002, sa * L.rShade * 1.00]
      ];
      const ribGeo = makeTaperedTube(pts, [0.0065, 0.0075, 0.0075, 0.007, 0.0065], 12, 6, { capEnds: true });
      const rib = makeMesh(`bell_meridian_rib_${i + 1}`, ribGeo, matBrass);
      swayPivot.add(rib);
      ribGeo.dispose();
    }
  }

  // Front Bakery Crest Medallion (+Z) & Back Vintage Maker Stamp (-Z)
  const badgeY = L.shadeTopLocalY - L.shadeH * 0.64;
  const badgeZ = L.rShade * (shadeStyle === 'tiered_barn' ? 0.85 : 0.93);
  const badgeTiltX = shadeStyle === 'ribbed_bell' ? -0.34 : -0.42;

  const frontPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115, 0.052, 0.016, 0.006, 1, 2.4));
  const frontPlaque = markNamedPart(makeMesh('bakery_crest_plaque', frontPlaqueGeo, matBrass));
  frontPlaque.position.set(0, badgeY, badgeZ);
  frontPlaque.rotation.x = badgeTiltX;
  swayPivot.add(frontPlaque);
  frontPlaqueGeo.dispose();

  const matBakeryDecal = makeCanvasDecal('mat_bakery_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B281B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AE58';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    // Warm golden croissant emblem
    ctx2d.fillStyle = '#F4B942';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 20, Math.PI * 1.08, Math.PI * 1.92);
    ctx2d.lineTo(w * 0.5 + 12, h * 0.44);
    ctx2d.arc(w * 0.5, h * 0.42, 10, Math.PI * 1.92, Math.PI * 1.08, true);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF4D8';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOULANGERIE', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.18 });

  mountSurfaceDecal('bakery_crest_decal', frontPlaque, matBakeryDecal, [0.098, 0.040], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: frontPlaque
  });

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.032, 0.012, 0.004, 1, 2.4));
  const backPlate = markNamedPart(makeMesh('vintage_maker_plate_back', backPlateGeo, matIron));
  backPlate.position.set(0, badgeY, -badgeZ);
  backPlate.rotation.x = -badgeTiltX;
  swayPivot.add(backPlate);
  backPlateGeo.dispose();

  // ---- 6. Socket Cup, Edison Bulb & Emissive Core Pivot ----
  const socketCupGeo = makeLatheProfile([
    [0, 0.020],
    [L.rNeck * 0.62, 0.020],
    [L.rNeck * 0.66, -0.028],
    [L.rBulb * 0.52, -0.044],
    [0, -0.044]
  ], lodSeg(18, 10));
  const socketCup = markNamedPart(makeMesh('lamp_holder_socket', socketCupGeo, matBrass));
  socketCup.position.set(0, L.shadeTopLocalY - 0.032, 0);
  swayPivot.add(socketCup);
  socketCupGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swayPivot, [0, L.bulbCenterLocalY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));

  const bulbScrewGeo = makeLatheProfile([
    [0, L.bulbH * 0.58],
    [L.rBulb * 0.42, L.bulbH * 0.58],
    [L.rBulb * 0.45, L.bulbH * 0.42],
    [L.rBulb * 0.38, L.bulbH * 0.34],
    [0, L.bulbH * 0.34]
  ], lodSeg(14, 10));
  const bulbScrew = makeMesh('edison_bulb_screw', bulbScrewGeo, matBrass);
  corePivot.add(bulbScrew);
  bulbScrewGeo.dispose();

  const bulbGlobeGeo = makeLatheProfile([
    [0, L.bulbH * 0.36],
    [L.rBulb * 0.42, L.bulbH * 0.34],
    [L.rBulb * 0.68, L.bulbH * 0.14],
    [L.rBulb * 1.00, -L.bulbH * 0.08],
    [L.rBulb * 0.92, -L.bulbH * 0.30],
    [L.rBulb * 0.52, -L.bulbH * 0.46],
    [0, -L.bulbH * 0.52]
  ], lodSeg(22, 14));
  const bulbGlobe = markNamedPart(makeMesh('edison_bulb_glass', bulbGlobeGeo, matGlass, false));
  corePivot.add(bulbGlobe);
  bulbGlobeGeo.dispose();

  const stemGeo = makeLatheProfile([
    [0, L.bulbH * 0.34],
    [0.005, L.bulbH * 0.34],
    [0.006, -L.bulbH * 0.10],
    [0, -L.bulbH * 0.14]
  ], 8);
  const bulbStem = makeMesh('edison_bulb_stem', stemGeo, matIron, false);
  corePivot.add(bulbStem);
  stemGeo.dispose();

  for (const [fIdx, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const filPts = [
      [-L.rBulb * 0.28, L.bulbH * 0.22, 0],
      [-L.rBulb * 0.34, -L.bulbH * 0.18, 0],
      [0, -L.bulbH * 0.30, 0],
      [L.rBulb * 0.34, -L.bulbH * 0.18, 0],
      [L.rBulb * 0.28, L.bulbH * 0.22, 0]
    ];
    const filGeo = makeTaperedTube(filPts, 0.0042, 14, 6, { capEnds: true });
    const fil = makeMesh(`edison_filament_loop_${fIdx}`, filGeo, matFilament, false);
    fil.rotation.y = rotY;
    corePivot.add(fil);
    filGeo.dispose();
  }

  // ---- 7. Optional Brass Wire Guard Cage & Bakery Pull-Chain Charm ----
  const cageTopY = L.shadeRimLocalY + 0.022;
  const cageBotY = L.bulbCenterLocalY - L.bulbH * 0.68;

  if (hasWireCage) {
    const cageRibCount = 6;
    for (let i = 0; i < cageRibCount; i++) {
      const ang = (i / cageRibCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const midY = (cageTopY + cageBotY) * 0.5;
      const ribPts = [
        [ca * L.rCage * 0.92, cageTopY, sa * L.rCage * 0.92],
        [ca * L.rCage * 1.06, midY + 0.020, sa * L.rCage * 1.06],
        [ca * L.rCage * 0.88, cageBotY + 0.036, sa * L.rCage * 0.88],
        [ca * 0.022, cageBotY + 0.004, sa * 0.022]
      ];
      const cRibGeo = makeTaperedTube(ribPts, 0.0045, 14, 6, { capEnds: true });
      const cRib = makeMesh(`wire_cage_rib_${i + 1}`, cRibGeo, matBrass);
      swayPivot.add(cRib);
      cRibGeo.dispose();
    }

    const cageMidHoopGeo = new THREE.TorusGeometry(L.rCage * 1.04, 0.0048, 8, 24);
    const cageMidHoop = markNamedPart(makeMesh('wire_cage_mid_hoop', cageMidHoopGeo, matBrass));
    cageMidHoop.rotation.x = Math.PI * 0.5;
    cageMidHoop.position.set(0, (cageTopY + cageBotY) * 0.5 + 0.014, 0);
    swayPivot.add(cageMidHoop);
    cageMidHoopGeo.dispose();

    const cageBotRingGeo = new THREE.TorusGeometry(0.024, 0.0052, 8, 16);
    const cageBotRing = makeMesh('wire_cage_bottom_ring', cageBotRingGeo, matBrass);
    cageBotRing.rotation.x = Math.PI * 0.5;
    cageBotRing.position.set(0, cageBotY + 0.004, 0);
    swayPivot.add(cageBotRing);
    cageBotRingGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.012],
      [0.014, 0.010],
      [0.016, -0.004],
      [0.010, -0.018],
      [0, -0.024]
    ], lodSeg(14, 8)));
    const finial = markNamedPart(makeMesh('wire_cage_acorn_finial', finialGeo, matBrass));
    finial.position.set(0, cageBotY, 0);
    swayPivot.add(finial);
    finialGeo.dispose();

    // Asymmetric vintage pull-chain + mini wooden pastry fob on +X/+Z side
    const pullX = L.rCage * 0.86;
    const pullZ = L.rCage * 0.42;
    const pullTopY = L.shadeRimLocalY + 0.018;
    const pullBotY = cageBotY + 0.012;
    makeStrutBetween(
      'brass_pull_chain',
      [pullX, pullTopY, pullZ],
      [pullX, pullBotY, pullZ],
      [0.0028, 0.0028],
      matBrass,
      { embed: 0.006, radialSeg: 6, parent: swayPivot }
    );
    const fobGeo = makeSmoothBlob(0.016, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 19
    });
    const fob = markNamedPart(makeMesh('bakery_pull_chain_fob', fobGeo, matWood));
    fob.position.set(pullX, pullBotY - 0.014, pullZ);
    swayPivot.add(fob);
    fobGeo.dispose();
  }

  // ---- 8. Standard Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_1', swayPivot, [L.rCage * 0.86, hasWireCage ? cageBotY - 0.028 : L.shadeRimLocalY - 0.03, L.rCage * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(canopyGroup, {
    name: 'col_ceiling_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shadeOuterMesh, bulbGlobe], {
    name: 'col_pendant_shade_body',
    type: 'box',
    parentNode: swayPivot,
    pad: 0.015,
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