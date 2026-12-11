// Asset: artist_rinse_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan studio brush rinse jar with silicone boot, inner scrubber, swirling rinse water,
// brass bail clamp, side drip cup, hinged flip-top lid, and state-aware resting paintbrushes.

export const meta = {
  id: 'artist_rinse_jar',
  name: 'Artist Brush Rinse Jar',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'art', 'studio', 'rinse', 'jar', 'brush', 'paint', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside rinse basin for brush tips, pigment drops, or water vfx',
    top_stack: 'Top center of closed lid for stacking paint tubes or small studio props',
    slot_1: 'Lid brush-rest saddle for resting an active paintbrush'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_cobalt',
      options: ['studio_cobalt', 'terracotta_atelier', 'mint_acrylic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasBrushes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Studio Rinse Jar',
      values: { colorway: 'studio_cobalt', accentColor: '', jarHeight: 0.24, hasBrushes: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Travel Jar',
      values: { colorway: 'terracotta_atelier', accentColor: '', jarHeight: 0.18, hasBrushes: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Open Atelier Jar',
      values: { colorway: 'mint_acrylic', accentColor: '', jarHeight: 0.32, hasBrushes: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Pigment Rinse Jar',
      values: { colorway: 'studio_cobalt', accentColor: '#00E5FF', jarHeight: 0.26, hasBrushes: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Terracotta Studio Jar',
      values: { colorway: 'terracotta_atelier', accentColor: '#FF9E2C', jarHeight: 0.28, hasBrushes: false, openAmount: 0.25, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'wooden_paint_palette',
    'artist_brush_rack',
    'acrylic_paint_tube_set',
    'tabletop_studio_easel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_cobalt', 'terracotta_atelier', 'mint_acrylic'], 'studio_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.18, 0.32, 0.24);
  const hasBrushes = options.hasBrushes !== undefined ? Boolean(options.hasBrushes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasBrushes, openAmount, nightMode, scale: scaleVal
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
    studio_cobalt:      { boot: '#2E4C7D', ceramic: '#F4EDE1', brass: '#D4A24C', wood: '#9C6B3F', water: '#2F6FD6', accent: '#00E5FF', glass: '#CFEBF8', rubber: '#3A414A' },
    terracotta_atelier: { boot: '#B85A3A', ceramic: '#FFF4E2', brass: '#C8923E', wood: '#7D4E2B', water: '#C96F3B', accent: '#FF9E2C', glass: '#F2E7D8', rubber: '#4A3B34' },
    mint_acrylic:       { boot: '#3B8C6E', ceramic: '#EEF7F4', brass: '#B8C4D0', wood: '#A8794C', water: '#38A39A', accent: '#FF3B6B', glass: '#D8F3EE', rubber: '#384644' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_cobalt;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const jarH = jarHeight * S;
  const rBody = 0.088 * S;
  const rBoot = 0.094 * S;
  const rNeck = 0.068 * S;
  const rMouth = 0.073 * S;
  const rInner = 0.076 * S;
  const rInnerMouth = 0.060 * S;
  const bootH = jarH * 0.24;
  const floorY = 0.018 * S;
  const shoulderY = jarH * 0.76;
  const neckY = jarH - 0.026 * S;
  const waterTopY = floorY + (shoulderY - floorY) * 0.78;
  const lidHingeY = jarH + 0.004 * S;
  const lidHingeZ = -(rMouth + 0.013 * S);
  const lidCenterZ = -lidHingeZ;
  const lidH = 0.028 * S;
  const smoothG2 = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, jarH, rBody, rBoot, rNeck, rMouth, rInner, rInnerMouth,
    bootH, floorY, shoulderY, neckY, waterTopY,
    lidHingeY, lidHingeZ, lidCenterZ, lidH, smoothG2,
    hasBrushes: hasBrushes ? 1 : 0,
    openAmount
  });

  const segLathe = lodSeg(24, 14);

  const matBoot = makeMat('mat_rinse_boot', 'primary_surface', {
    color: pal.boot, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matScrubber = makeMat('mat_rinse_scrubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matCeramic = makeMat('mat_rinse_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_rinse_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_brush_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matWater = makeMat('mat_rinse_water', 'secondary_trim', {
    color: pal.water, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 0.35 : 0.0,
    dayEmissive: pal.water, dayEmissiveIntensity: 0.0,
    nightEmissive: accentHex, nightEmissiveIntensity: 0.35,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_rinse_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6
  });
  const matAccent = makeMat('mat_rinse_accent', 'emissive_core', {
    color: accentHex, roughness: 0.16, metalness: 0.14,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_cobalt;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rinse_boot) matByName.mat_rinse_boot.color.set(p.boot);
    if (matByName.mat_rinse_scrubber) matByName.mat_rinse_scrubber.color.set(p.rubber);
    if (matByName.mat_rinse_ceramic) matByName.mat_rinse_ceramic.color.set(p.ceramic);
    if (matByName.mat_rinse_brass) matByName.mat_rinse_brass.color.set(p.brass);
    if (matByName.mat_brush_wood) matByName.mat_brush_wood.color.set(p.wood);
    if (matByName.mat_rinse_glass) matByName.mat_rinse_glass.color.set(p.glass);
    if (matByName.mat_rinse_water) {
      matByName.mat_rinse_water.color.set(p.water);
      setDayEmissive(matByName.mat_rinse_water, p.water, 0.0);
      setNightEmissive(matByName.mat_rinse_water, aHex, 0.35);
    }
    if (matByName.mat_rinse_accent) {
      matByName.mat_rinse_accent.color.set(aHex);
      setDayEmissive(matByName.mat_rinse_accent, aHex, 0.16);
      setNightEmissive(matByName.mat_rinse_accent, aHex, 1.35);
    }
  });

  // 1. Silicone anti-slip base boot (watertight Lathe)
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 0.88, 0],
    [L.rBoot, 0.010 * S],
    [L.rBoot * 1.01, L.bootH * 0.72],
    [L.rBoot * 0.98, L.bootH],
    [L.rBody * 0.94, L.bootH + 0.004 * S],
    [L.rBody * 0.94, L.floorY],
    [0, L.floorY]
  ], segLathe);
  const bootMesh = markNamedPart(makeMesh('jar_base_boot', bootGeo, matBoot));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  // 2. Inner corrugated brush scrubber pad + 3 tactile scrub ridges
  const scrubDiscGeo = makeLatheProfile([
    [0, L.floorY - 0.003 * S],
    [L.rInner * 0.86, L.floorY - 0.003 * S],
    [L.rInner * 0.88, L.floorY + 0.010 * S],
    [L.rInner * 0.82, L.floorY + 0.014 * S],
    [0, L.floorY + 0.014 * S]
  ], lodSeg(18, 12));
  const scrubDisc = markNamedPart(makeMesh('jar_scrubber_pad', scrubDiscGeo, matScrubber));
  animGroup.add(scrubDisc);
  scrubDiscGeo.dispose();

  const ridgeGeo = makeRoundedBox(L.rInner * 1.16, 0.012 * S, 0.011 * S, 0.004 * S, 1, 2.4);
  for (const [ri, rz] of [[-1, -0.024 * S], [0, 0], [1, 0.024 * S]]) {
    const ridge = makeMesh(`jar_scrub_ridge_${ri + 2}`, ridgeGeo, matScrubber);
    ridge.position.set(0, L.floorY + 0.016 * S, rz);
    animGroup.add(ridge);
  }
  ridgeGeo.dispose();

  // 3. Opaque glossy rinse water core + glowing meniscus swirl ring
  const waterGeo = makeLatheProfile([
    [0, L.floorY + 0.008 * S],
    [L.rInner * 0.92, L.floorY + 0.010 * S],
    [L.rInner * 0.94, L.waterTopY - 0.008 * S],
    [L.rInner * 0.90, L.waterTopY],
    [L.rInner * 0.55, L.waterTopY - 0.003 * S],
    [0, L.waterTopY + 0.002 * S]
  ], segLathe);
  const waterMesh = markNamedPart(makeMesh('jar_rinse_water', waterGeo, matWater));
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const swirlGeo = new THREE.TorusGeometry(L.rInner * 0.46, 0.0055 * S, 8, lodSeg(20, 12));
  const swirlMesh = makeMesh('jar_water_swirl', swirlGeo, matAccent, false);
  swirlMesh.rotation.x = Math.PI / 2;
  swirlMesh.position.set(0.006 * S, L.waterTopY + 0.002 * S, -0.004 * S);
  animGroup.add(swirlMesh);
  swirlGeo.dispose();

  // 4. Double-walled translucent glass jar body (watertight Lathe)
  const glassGeo = makeLatheProfile([
    [0, L.floorY - 0.006 * S],
    [L.rBody * 0.94, L.floorY - 0.006 * S],
    [L.rBody, L.bootH * 0.88],
    [L.rBody * 1.01, L.shoulderY * 0.85],
    [L.rBody * 0.95, L.shoulderY],
    [L.rNeck, L.neckY],
    [L.rMouth, L.jarH - 0.008 * S],
    [L.rMouth * 0.98, L.jarH],
    [L.rInnerMouth, L.jarH],
    [L.rInnerMouth, L.neckY],
    [L.rInner, L.shoulderY * 0.94],
    [L.rInner, L.floorY + 0.004 * S],
    [0, L.floorY + 0.004 * S]
  ], segLathe);
  const glassMesh = markNamedPart(makeMesh('jar_glass_body', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Front ceramic studio label plaque + high-res 256x128 canvas decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.044 * S, 0.016 * S, 0.006 * S, 2, L.smoothG2));
  const plaqueMesh = markNamedPart(makeMesh('jar_label_plaque', plaqueGeo, matCeramic));
  plaqueMesh.position.set(0, L.bootH * 0.54, L.rBoot - 0.003 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matLabelDecal = makeCanvasDecal('mat_rinse_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E4C7D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.beginPath();
    ctx2d.moveTo(48, 30);
    ctx2d.quadraticCurveTo(66, 62, 48, 86);
    ctx2d.quadraticCurveTo(30, 62, 48, 30);
    ctx2d.fill();
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RINSE', 82, h * 0.44, w - 102);
    ctx2d.fillStyle = '#7A828E';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('STUDIO NO.04', 84, h * 0.74, w - 104);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.06 });

  mountSurfaceDecal('jar_front_label', plaqueMesh, matLabelDecal, [0.066 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Brass neck clamp collar, front bail latch, rivets & rear hinge knuckle
  const collarGeo = new THREE.TorusGeometry(L.rNeck + 0.005 * S, 0.0065 * S, 10, segLathe);
  const collarMesh = markNamedPart(makeMesh('jar_neck_collar', collarGeo, matBrass));
  collarMesh.rotation.x = Math.PI / 2;
  collarMesh.position.set(0, L.neckY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const latchPlate = markNamedPart(makeMesh('jar_front_latch', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.neckY - 0.008 * S, L.rNeck + 0.009 * S);
  animGroup.add(latchPlate);
  latchPlateGeo.dispose();

  const bailPts = [
    [-0.013 * S, L.neckY - 0.004 * S, L.rNeck + 0.013 * S],
    [-0.018 * S, L.neckY - 0.024 * S, L.rNeck + 0.022 * S],
    [0,          L.neckY - 0.034 * S, L.rNeck + 0.026 * S],
    [0.018 * S,  L.neckY - 0.024 * S, L.rNeck + 0.022 * S],
    [0.013 * S,  L.neckY - 0.004 * S, L.rNeck + 0.013 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0038 * S, 14, 8, { profile: 'round' });
  const bailMesh = makeMesh('jar_latch_bail', bailGeo, matBrass);
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rivet = makeMesh(`jar_collar_rivet_${sideTag}`, rivetGeo, matBrass);
    rivet.position.set(sx * (L.rNeck + 0.009 * S), L.neckY, 0.012 * S);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const knuckleGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.4);
  const knuckleMesh = markNamedPart(makeMesh('jar_hinge_knuckle', knuckleGeo, matBrass));
  knuckleMesh.position.set(0, L.lidHingeY - 0.008 * S, L.lidHingeZ + 0.004 * S);
  animGroup.add(knuckleMesh);
  knuckleGeo.dispose();

  // 7. Asymmetric side brush-rest clip + ceramic pigment drip cup (+X)
  const clipArmPts = [
    [L.rNeck + 0.002 * S, L.neckY, 0],
    [L.rBody + 0.018 * S, L.neckY - 0.004 * S, 0.004 * S],
    [L.rBody + 0.028 * S, L.neckY - 0.026 * S, 0.006 * S]
  ];
  const clipArmGeo = makeTaperedTube(clipArmPts, [0.006 * S, 0.0055 * S, 0.005 * S], 10, 8, { profile: 'strap', aspect: 0.45 });
  const clipArm = markNamedPart(makeMesh('jar_side_clip_arm', clipArmGeo, matBrass));
  animGroup.add(clipArm);
  clipArmGeo.dispose();

  const dripCupGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.024 * S, 0.010 * S],
    [0.025 * S, 0.032 * S],
    [0.020 * S, 0.032 * S],
    [0.019 * S, 0.010 * S],
    [0, 0.008 * S]
  ], lodSeg(16, 10));
  const dripCup = markNamedPart(makeMesh('jar_side_drip_cup', dripCupGeo, matCeramic));
  dripCup.position.set(L.rBody + 0.028 * S, L.neckY - 0.048 * S, 0.006 * S);
  animGroup.add(dripCup);
  dripCupGeo.dispose();

  const dripDotGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 1));
  const dripDot = makeMesh('jar_side_pigment_drop', dripDotGeo, matAccent, false);
  dripDot.scale.set(1.1, 0.45, 1.1);
  dripDot.position.set(L.rBody + 0.028 * S, L.neckY - 0.036 * S, 0.006 * S);
  animGroup.add(dripDot);
  dripDotGeo.dispose();

  // 8. Hinged flip-top ceramic strainer lid (Zeroed Rest Pose on lid_pivot)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  const hingeLeaf = makeMesh('lid_hinge_leaf', hingeLeafGeo, matBrass);
  hingeLeaf.position.set(0, 0.004 * S, 0.010 * S);
  lidOffset.add(hingeLeaf);
  hingeLeafGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rInnerMouth + 0.005 * S, 0.0055 * S, 8, segLathe);
  const gasketMesh = makeMesh('lid_silicone_gasket', gasketGeo, matScrubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, -0.002 * S, L.lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidCapGeo = makeLatheProfile([
    [0, 0],
    [L.rMouth + 0.005 * S, 0],
    [L.rMouth + 0.009 * S, L.lidH * 0.38],
    [L.rMouth + 0.003 * S, L.lidH * 0.85],
    [L.rMouth * 0.72, L.lidH],
    [0, L.lidH + 0.004 * S]
  ], segLathe);
  const lidCap = markNamedPart(makeMesh('jar_lid_cap', lidCapGeo, matCeramic));
  lidCap.position.set(0, 0, L.lidCenterZ);
  lidOffset.add(lidCap);
  lidCapGeo.dispose();

  const restPts = [
    [-0.044 * S, 0],
    [0.044 * S, 0],
    [0.040 * S, 0.016 * S],
    [0.024 * S, 0.016 * S],
    [0.015 * S, 0.008 * S],
    [0.006 * S, 0.016 * S],
    [-0.006 * S, 0.016 * S],
    [-0.015 * S, 0.008 * S],
    [-0.024 * S, 0.016 * S],
    [-0.040 * S, 0.016 * S]
  ];
  const restGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(restPts, 0.018 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const restMesh = markNamedPart(makeMesh('lid_brush_rest', restGeo, matBoot));
  restMesh.position.set(0, L.lidH - 0.002 * S, L.lidCenterZ);
  lidOffset.add(restMesh);
  restGeo.dispose();

  const frontTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4));
  const frontTab = makeMesh('lid_front_tab', frontTabGeo, matBrass);
  frontTab.position.set(0, L.lidH * 0.35, L.lidCenterZ + L.rMouth + 0.010 * S);
  lidOffset.add(frontTab);
  frontTabGeo.dispose();

  const statusBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 1)));
  const statusBead = markNamedPart(makeMesh('lid_status_bead', statusBeadGeo, matAccent, false));
  statusBead.position.set(0, L.lidH * 0.65, L.lidCenterZ + L.rMouth + 0.014 * S);
  lidOffset.add(statusBead);
  statusBeadGeo.dispose();

  // 9. State-aware artist paintbrushes (inside water when open, resting on lid cradle when closed)
  if (hasBrushes) {
    const brushConfigs = [
      { id: 'brush_1', len: 0.24 * S, rHandle: 0.0068 * S, pBot: [-0.018 * S, L.floorY + 0.016 * S, 0.014 * S], pTop: [0.034 * S, L.jarH + 0.088 * S, 0.036 * S], restZ: 0.015 * S, restYaw: 0.06 },
      { id: 'brush_2', len: 0.21 * S, rHandle: 0.0056 * S, pBot: [0.018 * S, L.floorY + 0.016 * S, -0.010 * S], pTop: [-0.032 * S, L.jarH + 0.068 * S, 0.026 * S], restZ: -0.015 * S, restYaw: -0.08 }
    ];

    for (const cfg of brushConfigs) {
      const bGroup = new THREE.Group();
      bGroup.name = cfg.id;

      const tipH = 0.028 * S;
      const ferruleH = 0.026 * S;
      const handleH = cfg.len - tipH - ferruleH;

      const tipGeo = makeLatheProfile([
        [0, 0],
        [cfg.rHandle * 0.62, tipH * 0.35],
        [cfg.rHandle * 0.92, tipH * 0.75],
        [cfg.rHandle * 0.78, tipH],
        [0, tipH]
      ], lodSeg(12, 8));
      const tipMesh = makeMesh(`${cfg.id}_bristles`, tipGeo, cfg.id === 'brush_1' ? matAccent : matScrubber);
      bGroup.add(tipMesh);
      tipGeo.dispose();

      const ferGeo = makeLatheProfile([
        [0, tipH - 0.002 * S],
        [cfg.rHandle * 0.88, tipH - 0.002 * S],
        [cfg.rHandle * 0.98, tipH + ferruleH],
        [0, tipH + ferruleH]
      ], lodSeg(12, 8));
      const ferMesh = makeMesh(`${cfg.id}_ferrule`, ferGeo, matBrass);
      bGroup.add(ferMesh);
      ferGeo.dispose();

      const hndGeo = makeLatheProfile([
        [0, tipH + ferruleH - 0.002 * S],
        [cfg.rHandle * 0.96, tipH + ferruleH - 0.002 * S],
        [cfg.rHandle * 1.12, tipH + ferruleH + handleH * 0.32],
        [cfg.rHandle * 0.72, tipH + ferruleH + handleH * 0.85],
        [cfg.rHandle * 0.36, cfg.len],
        [0, cfg.len + 0.003 * S]
      ], lodSeg(12, 8));
      const hndMesh = makeMesh(`${cfg.id}_handle`, hndGeo, matWood);
      bGroup.add(hndMesh);
      hndGeo.dispose();

      if (openAmount >= 0.25) {
        const vBot = new THREE.Vector3(cfg.pBot[0], cfg.pBot[1], cfg.pBot[2]);
        const vTop = new THREE.Vector3(cfg.pTop[0], cfg.pTop[1], cfg.pTop[2]);
        const dir = new THREE.Vector3().subVectors(vTop, vBot).normalize();
        bGroup.position.copy(vBot);
        bGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
        animGroup.add(bGroup);
      } else {
        bGroup.rotation.set(0, cfg.restYaw, -Math.PI / 2);
        bGroup.position.set(-cfg.len * 0.44, L.lidH + 0.013 * S, L.lidCenterZ + cfg.restZ);
        lidOffset.add(bGroup);
      }
      markNamedPart(bGroup);
    }
  }

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.waterTopY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.018 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.lidH + 0.014 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rinse_jar_body',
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