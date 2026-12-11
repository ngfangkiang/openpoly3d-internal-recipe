// Asset: fold_bowl | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Collapsible accordion silicone camping bowl with rigid rim, steel base plate, optional vented lid & carabiner.
// Rig: hinge_mechanism (3-stage prismatic accordion fold + rear hinged snap-on lid + swinging carabiner).

export const meta = {
  id: 'fold_bowl',
  name: 'Collapsible Fold Bowl',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'collapsible_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'bowl', 'collapsible', 'foldable', 'kitchenware', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bowl cavity for camp food, broth, snacks, or steam VFX',
    top_stack: 'Top center of bowl rim or closed lid for stacking campware or small props',
    slot_1: 'Rear hang tab anchor for clipping to backpacks, gear loops, or lanyards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_sage',
      options: ['alpine_sage', 'campfire_amber', 'glacier_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.18,
      max: 0.36,
      step: 0.02
    },
    hasCarabinerAndLid: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    foldAmount: {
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
      label: 'Alpine Sage Camp Bowl',
      values: { colorway: 'alpine_sage', accentColor: '', bowlDiameter: 0.26, hasCarabinerAndLid: true, foldAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Flat-Folded Pocket Bowl',
      values: { colorway: 'glacier_cobalt', accentColor: '', bowlDiameter: 0.18, hasCarabinerAndLid: false, foldAmount: 0.9, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Large Campfire Mixing Bowl',
      values: { colorway: 'campfire_amber', accentColor: '', bowlDiameter: 0.36, hasCarabinerAndLid: true, foldAmount: 0.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Glow Trail Bowl',
      values: { colorway: 'glacier_cobalt', accentColor: '#00E5FF', bowlDiameter: 0.28, hasCarabinerAndLid: true, foldAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Half-Collapsed Open Bowl',
      values: { colorway: 'campfire_amber', accentColor: '#FF9E2C', bowlDiameter: 0.30, hasCarabinerAndLid: false, foldAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'titanium_camp_spork',
    'insulated_camp_mug',
    'portable_gas_stove',
    'collapsible_water_canteen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_sage', 'campfire_amber', 'glacier_cobalt'], 'alpine_sage');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.18, 0.36, 0.26);
  const hasCarabinerAndLid = options.hasCarabinerAndLid !== undefined ? Boolean(options.hasCarabinerAndLid) : true;
  const foldAmount = clamp(options.foldAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlDiameter, hasCarabinerAndLid, foldAmount, nightMode, scale: scaleVal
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
    alpine_sage:    { silicone: '#4F8A6E', rim: '#2E433B', nylon: '#2B3137', carabiner: '#D97B34', webbing: '#4A5248', glow: '#7CFF9B' },
    campfire_amber: { silicone: '#D97236', rim: '#4A2B1D', nylon: '#2F2A28', carabiner: '#E0A83B', webbing: '#594235', glow: '#FF9E2C' },
    glacier_cobalt: { silicone: '#3A78B8', rim: '#23364D', nylon: '#28303A', carabiner: '#E25A48', webbing: '#3E4B59', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_sage;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rRim = bowlDiameter * 0.5 * S;
  const wallT = 0.008 * S;
  const rBase = rRim * 0.60;
  const rT1Bot = rBase + 0.002 * S;
  const rT1Top = rRim * 0.77;
  const rT2Bot = rT1Top - 0.002 * S;
  const rT2Top = rRim * 0.94;
  const rRimOut = rRim * 1.04;
  const rRimIn = rT2Top - wallT;

  const baseH = 0.022 * S;
  const tier1H = 0.036 * S;
  const tier2H = 0.036 * S;
  const rimH = 0.022 * S;
  const tier1Travel = 0.012 * S;
  const tier2Travel = 0.028 * S;
  const rimTravel = 0.026 * S;
  const lidArchH = 0.018 * S;
  const radialSeg = lodSeg(32, 20);

  const L = strictLayout({
    S, rRim, wallT, rBase, rT1Bot, rT1Top, rT2Bot, rT2Top, rRimOut, rRimIn,
    baseH, tier1H, tier2H, rimH, tier1Travel, tier2Travel, rimTravel, lidArchH, radialSeg
  });

  const matSilicone = makeMat('mat_bowl_silicone', 'primary_surface', {
    color: pal.silicone, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.25,
    weathering: roleProfile.weatheringPreset
  });
  const matRim = makeMat('mat_bowl_rim', 'secondary_trim', {
    color: pal.rim, roughness: 0.44, metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matNylon = makeMat('mat_bowl_nylon', 'secondary_trim', {
    color: pal.nylon, roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matSteel = makeMat('mat_bowl_steel', 'metal_hardware', {
    color: '#C2CCD6', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCarabiner = makeMat('mat_bowl_carabiner', 'metal_hardware', {
    color: pal.carabiner, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWebbing = makeMat('mat_bowl_webbing', 'cloth_accent', {
    color: pal.webbing, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45
  });
  const matLidGlass = makeMat('mat_bowl_lid_glass', 'glass_clear', {
    color: '#D8EAF5', roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_bowl_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_sage;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bowl_silicone) matByName.mat_bowl_silicone.color.set(p.silicone);
    if (matByName.mat_bowl_rim) matByName.mat_bowl_rim.color.set(p.rim);
    if (matByName.mat_bowl_nylon) matByName.mat_bowl_nylon.color.set(p.nylon);
    if (matByName.mat_bowl_carabiner) matByName.mat_bowl_carabiner.color.set(p.carabiner);
    if (matByName.mat_bowl_webbing) matByName.mat_bowl_webbing.color.set(p.webbing);
    if (matByName.mat_bowl_glow) {
      matByName.mat_bowl_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bowl_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_bowl_glow, gHex, 1.35);
    }
  });

  // 1. Rigid Base Assembly (grounded at y = 0)
  const baseGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rBase * 0.84, 0.002 * S],
    [L.rBase * 0.94, 0.0],
    [L.rBase * 0.99, 0.002 * S],
    [L.rBase * 1.02, L.baseH * 0.55],
    [L.rBase, L.baseH],
    [L.rBase - L.wallT * 1.1, L.baseH],
    [L.rBase - L.wallT * 1.3, L.baseH * 0.42],
    [0, L.baseH * 0.42]
  ], L.radialSeg);
  const baseMesh = markNamedPart(makeMesh('bowl_base_chassis', baseGeo, matNylon));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const steelPlateGeo = makeLatheProfile([
    [0, L.baseH * 0.44],
    [L.rBase - L.wallT * 1.45, L.baseH * 0.44],
    [L.rBase - L.wallT * 1.35, L.baseH * 0.62],
    [L.rBase - L.wallT * 1.55, L.baseH * 0.68],
    [0, L.baseH * 0.68]
  ], L.radialSeg);
  const steelPlate = markNamedPart(makeMesh('bowl_inner_steel_plate', steelPlateGeo, matSteel));
  animGroup.add(steelPlate);
  steelPlateGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.007 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pad = makeMesh(`bowl_grip_pad_${i + 1}`, footPadGeo, matRim);
    pad.position.set(Math.cos(ang) * L.rBase * 0.90, 0.0036 * S, Math.sin(ang) * L.rBase * 0.90);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  const matBaseDecal = makeCanvasDecal('mat_bowl_base_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4552';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2E3A46';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.22);
    ctx2d.lineTo(cx + w * 0.07, cy);
    ctx2d.lineTo(cx, cy + w * 0.22);
    ctx2d.lineTo(cx - w * 0.07, cy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1F2933';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FOLD 750ML', cx, cy + w * 0.28, w * 0.58);
  }, { width: 256, height: 256, roughness: 0.32, metalness: 0.45, clipCircle: true });
  const plateDiam = (L.rBase - L.wallT * 1.55) * 2;
  mountSurfaceDecal('bowl_base_emblem', steelPlate, matBaseDecal, [plateDiam * 0.78, plateDiam * 0.78], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 2. Collapsible Accordion Tier 1 (prismatic_slide)
  const foldTier1Pivot = markNamedPart(mountPivotAtLocal('fold_tier_1_pivot', animGroup, [0, L.baseH, 0], {
    role: 'accordion_fold_lower',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.tier1Travel, 0] },
    defaultOpenRatio: foldAmount
  }));
  const foldTier1Offset = makeOffsetGroup(foldTier1Pivot, 'fold_tier_1_offset', {
    pos: [0, -foldAmount * L.tier1Travel, 0]
  });

  const tier1Geo = makeLatheProfile([
    [L.rT1Bot - L.wallT, -0.005 * S],
    [L.rT1Bot, -0.005 * S],
    [L.rT1Bot + 0.003 * S, L.tier1H * 0.18],
    [L.rT1Top, L.tier1H * 0.86],
    [L.rT1Top - 0.002 * S, L.tier1H + 0.005 * S],
    [L.rT1Top - L.wallT, L.tier1H + 0.005 * S],
    [L.rT1Top - L.wallT - 0.001 * S, L.tier1H * 0.82],
    [L.rT1Bot - L.wallT + 0.001 * S, L.tier1H * 0.14],
    [L.rT1Bot - L.wallT, -0.005 * S]
  ], L.radialSeg);
  const tier1Mesh = markNamedPart(makeMesh('bowl_silicone_tier_1', tier1Geo, matSilicone));
  foldTier1Offset.add(tier1Mesh);
  tier1Geo.dispose();

  const crease1Geo = makeLatheProfile([
    [L.rT1Top - L.wallT * 0.4, L.tier1H - 0.004 * S],
    [L.rT1Top + 0.0035 * S, L.tier1H - 0.001 * S],
    [L.rT1Top + 0.0035 * S, L.tier1H + 0.003 * S],
    [L.rT1Top - L.wallT * 0.4, L.tier1H + 0.005 * S],
    [L.rT1Top - L.wallT * 0.4, L.tier1H - 0.004 * S]
  ], L.radialSeg);
  const crease1Mesh = makeMesh('bowl_crease_ring_1', crease1Geo, matRim);
  foldTier1Offset.add(crease1Mesh);
  crease1Geo.dispose();

  const measureTickGeo = makeRoundedBox(0.012 * S, 0.004 * S, 0.005 * S, 0.0015 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const rMid = (L.rT1Bot + L.rT1Top) * 0.5 - L.wallT * 0.92;
    const tick = makeMesh(`bowl_measure_tick_1_${i + 1}`, measureTickGeo, matRim);
    tick.position.set(Math.cos(ang) * rMid, L.tier1H * 0.52, Math.sin(ang) * rMid);
    tick.rotation.y = -ang + Math.PI * 0.5;
    foldTier1Offset.add(tick);
  }
  measureTickGeo.dispose();

  // 3. Collapsible Accordion Tier 2 (prismatic_slide)
  const foldTier2Pivot = markNamedPart(mountPivotAtLocal('fold_tier_2_pivot', foldTier1Offset, [0, L.tier1H, 0], {
    role: 'accordion_fold_upper',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.tier2Travel, 0] },
    defaultOpenRatio: foldAmount
  }));
  const foldTier2Offset = makeOffsetGroup(foldTier2Pivot, 'fold_tier_2_offset', {
    pos: [0, -foldAmount * L.tier2Travel, 0]
  });

  const tier2Geo = makeLatheProfile([
    [L.rT2Bot - L.wallT, -0.005 * S],
    [L.rT2Bot, -0.005 * S],
    [L.rT2Bot + 0.004 * S, L.tier2H * 0.20],
    [L.rT2Top, L.tier2H * 0.86],
    [L.rT2Top - 0.001 * S, L.tier2H + 0.005 * S],
    [L.rT2Top - L.wallT, L.tier2H + 0.005 * S],
    [L.rT2Top - L.wallT - 0.001 * S, L.tier2H * 0.82],
    [L.rT2Bot - L.wallT + 0.001 * S, L.tier2H * 0.16],
    [L.rT2Bot - L.wallT, -0.005 * S]
  ], L.radialSeg);
  const tier2Mesh = markNamedPart(makeMesh('bowl_silicone_tier_2', tier2Geo, matSilicone));
  foldTier2Offset.add(tier2Mesh);
  tier2Geo.dispose();

  const crease2Geo = makeLatheProfile([
    [L.rT2Top - L.wallT * 0.4, L.tier2H - 0.004 * S],
    [L.rT2Top + 0.004 * S, L.tier2H - 0.001 * S],
    [L.rT2Top + 0.004 * S, L.tier2H + 0.003 * S],
    [L.rT2Top - L.wallT * 0.4, L.tier2H + 0.005 * S],
    [L.rT2Top - L.wallT * 0.4, L.tier2H - 0.004 * S]
  ], L.radialSeg);
  const crease2Mesh = makeMesh('bowl_crease_ring_2', crease2Geo, matRim);
  foldTier2Offset.add(crease2Mesh);
  crease2Geo.dispose();

  // 4. Rigid Upper Rim Collar (prismatic_slide)
  const rimCollarPivot = markNamedPart(mountPivotAtLocal('rim_collar_pivot', foldTier2Offset, [0, L.tier2H, 0], {
    role: 'rim_collar_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.rimTravel, 0] },
    defaultOpenRatio: foldAmount
  }));
  const rimCollarOffset = makeOffsetGroup(rimCollarPivot, 'rim_collar_offset', {
    pos: [0, -foldAmount * L.rimTravel, 0]
  });

  const rimGeo = makeLatheProfile([
    [L.rRimIn, -0.005 * S],
    [L.rT2Top + 0.002 * S, -0.005 * S],
    [L.rRimOut, L.rimH * 0.35],
    [L.rRimOut, L.rimH * 0.82],
    [L.rRimOut - 0.004 * S, L.rimH],
    [L.rRimIn + 0.003 * S, L.rimH],
    [L.rRimIn, L.rimH * 0.80],
    [L.rRimIn, -0.005 * S]
  ], L.radialSeg);
  const rimMesh = markNamedPart(makeMesh('bowl_upper_rim', rimGeo, matRim));
  rimCollarOffset.add(rimMesh);
  rimGeo.dispose();

  const glowRingGeo = makeLatheProfile([
    [L.rRimOut - 0.001 * S, L.rimH * 0.48],
    [L.rRimOut + 0.0025 * S, L.rimH * 0.52],
    [L.rRimOut + 0.0025 * S, L.rimH * 0.72],
    [L.rRimOut - 0.001 * S, L.rimH * 0.76],
    [L.rRimOut - 0.001 * S, L.rimH * 0.48]
  ], L.radialSeg);
  const glowRing = markNamedPart(makeMesh('bowl_glow_rim_inlay', glowRingGeo, matGlow, false));
  rimCollarOffset.add(glowRing);
  glowRingGeo.dispose();

  // Front pouring thumb tab (+Z)
  const frontTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.012 * S],
    [0.028 * S, 0.012 * S],
    [0.020 * S, -0.024 * S],
    [-0.020 * S, -0.024 * S]
  ], 0.011 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const frontTab = markNamedPart(makeMesh('bowl_thumb_tab_front', frontTabGeo, matRim));
  frontTab.position.set(0, L.rimH * 0.74, L.rRimOut + 0.010 * S);
  rimCollarOffset.add(frontTab);
  frontTabGeo.dispose();

  const frontGripPadGeo = makeRoundedBox(0.026 * S, 0.004 * S, 0.012 * S, 0.0015 * S, 1, 2.2);
  const frontGripPad = makeMesh('bowl_thumb_grip_pad', frontGripPadGeo, matNylon);
  frontGripPad.position.set(0, L.rimH * 0.74 + 0.006 * S, L.rRimOut + 0.015 * S);
  rimCollarOffset.add(frontGripPad);
  frontGripPadGeo.dispose();

  // Rear hang anchor lug (-Z) + twin rivets
  const backTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.026 * S, 0.026 * S],
    [0.026 * S, 0.026 * S],
    [0.020 * S, -0.012 * S],
    [-0.020 * S, -0.012 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2 }));
  const backTab = markNamedPart(makeMesh('bowl_hang_tab_back', backTabGeo, matRim));
  backTab.position.set(0, L.rimH * 0.74, -(L.rRimOut + 0.012 * S));
  rimCollarOffset.add(backTab);
  backTabGeo.dispose();

  const rivetGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.015 * S, 8);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const rivet = makeMesh(`bowl_tab_rivet_${side}`, rivetGeo, matSteel);
    rivet.position.set(sx * 0.013 * S, L.rimH * 0.74, -(L.rRimOut + 0.010 * S));
    rimCollarOffset.add(rivet);
  }
  rivetGeo.dispose();

  // Sculpted side ergonomic bumpers (±X)
  const sideBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.rimH * 0.76, 0.048 * S, 0.004 * S, 1, 2.6));
  const sideInsertGeo = makeRoundedBox(0.006 * S, L.rimH * 0.42, 0.032 * S, 0.002 * S, 1, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bumper = markNamedPart(makeMesh(`bowl_side_grip_${side}`, sideBumperGeo, matNylon));
    bumper.position.set(sx * (L.rRimOut + 0.003 * S), L.rimH * 0.54, 0);
    rimCollarOffset.add(bumper);

    const ins = makeMesh(`bowl_side_grip_accent_${side}`, sideInsertGeo, matSilicone);
    ins.position.set(sx * (L.rRimOut + 0.009 * S), L.rimH * 0.54, 0);
    rimCollarOffset.add(ins);
  }
  sideBumperGeo.dispose();
  sideInsertGeo.dispose();

  // 5. Optional Hinged Snap-On Vented Lid + Rear Carabiner
  let topStackHost = rimCollarOffset;
  let topStackY = L.rimH;
  let topStackZ = 0;

  if (hasCarabinerAndLid) {
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', rimCollarOffset, [0, L.rimH, -L.rRimOut], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-110, 0] },
      defaultOpenRatio: 0.0
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [0, 0, 0] });

    const lidGasketGeo = makeLatheProfile([
      [L.rRimIn + 0.002 * S, -0.002 * S],
      [L.rRimOut + 0.003 * S, -0.002 * S],
      [L.rRimOut + 0.003 * S, 0.008 * S],
      [L.rRimOut - 0.005 * S, 0.011 * S],
      [L.rRimIn + 0.005 * S, 0.011 * S],
      [L.rRimIn + 0.002 * S, 0.006 * S],
      [L.rRimIn + 0.002 * S, -0.002 * S]
    ], L.radialSeg);
    const lidGasket = markNamedPart(makeMesh('bowl_lid_gasket', lidGasketGeo, matRim));
    lidGasket.position.set(0, 0, L.rRimOut);
    lidOffset.add(lidGasket);
    lidGasketGeo.dispose();

    const lidDomeGeo = makeLatheProfile([
      [0, 0.007 * S + L.lidArchH * 0.72],
      [L.rRimIn * 0.45, 0.007 * S + L.lidArchH * 0.64],
      [L.rRimIn * 0.88, 0.006 * S + L.lidArchH * 0.25],
      [L.rRimIn + 0.006 * S, 0.005 * S],
      [L.rRimIn + 0.006 * S, 0.009 * S],
      [L.rRimIn * 0.88, 0.010 * S + L.lidArchH * 0.25],
      [L.rRimIn * 0.45, 0.011 * S + L.lidArchH * 0.64],
      [0, 0.011 * S + L.lidArchH * 0.72]
    ], L.radialSeg);
    const lidDome = markNamedPart(makeMesh('bowl_lid_dome', lidDomeGeo, matLidGlass, false));
    lidDome.position.set(0, 0, L.rRimOut);
    lidOffset.add(lidDome);
    lidDomeGeo.dispose();

    const ventPlugGeo = makeLatheProfile([
      [0, 0.0],
      [0.012 * S, 0.0],
      [0.014 * S, 0.005 * S],
      [0.010 * S, 0.009 * S],
      [0, 0.009 * S]
    ], 16);
    const ventPlug = markNamedPart(makeMesh('bowl_lid_vent_plug', ventPlugGeo, matGlow, false));
    ventPlug.position.set(0, 0.009 * S + L.lidArchH * 0.70, L.rRimOut);
    lidOffset.add(ventPlug);
    ventPlugGeo.dispose();

    const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.5));
    const hingeKnuckle = makeMesh('bowl_lid_hinge_knuckle', hingeKnuckleGeo, matNylon);
    hingeKnuckle.position.set(0, 0.002 * S, -0.002 * S);
    lidOffset.add(hingeKnuckle);
    hingeKnuckleGeo.dispose();

    const hingePin = makeMesh('bowl_lid_hinge_pin', new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.040 * S, 8), matSteel);
    hingePin.rotation.z = Math.PI * 0.5;
    hingePin.position.set(0, 0.002 * S, -0.002 * S);
    lidOffset.add(hingePin);

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const latch = makeMesh('bowl_lid_front_latch', latchGeo, matSilicone);
    latch.position.set(0, 0.002 * S, L.rRimOut * 2 + 0.004 * S);
    lidOffset.add(latch);
    latchGeo.dispose();

    // Rear woven webbing loop + swinging carabiner
    const webPts = [
      [-0.009 * S, L.rimH * 0.74, -(L.rRimOut + 0.014 * S)],
      [-0.008 * S, L.rimH * 0.74, -(L.rRimOut + 0.036 * S)],
      [0.0, L.rimH * 0.74, -(L.rRimOut + 0.044 * S)],
      [0.008 * S, L.rimH * 0.74, -(L.rRimOut + 0.036 * S)],
      [0.009 * S, L.rimH * 0.74, -(L.rRimOut + 0.014 * S)]
    ];
    const webGeo = makeTaperedTube(webPts, 0.0045 * S, 16, 8, { profile: 'strap', aspect: 0.45, closed: false, capEnds: true });
    const webLoop = markNamedPart(makeMesh('bowl_webbing_loop', webGeo, matWebbing));
    rimCollarOffset.add(webLoop);
    webGeo.dispose();

    const carabinerPivot = markNamedPart(mountPivotAtLocal('carabiner_pivot', rimCollarOffset, [0, L.rimH * 0.74, -(L.rRimOut + 0.042 * S)], {
      role: 'carabiner_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-45, 45], z: [-35, 35] }
    }));
    const carabinerOffset = makeOffsetGroup(carabinerPivot, 'carabiner_rest_offset', { rot: [0.18, 0, 0] });

    const cBodyPts = [
      [0.010 * S, 0.0, -0.006 * S],
      [0.000 * S, 0.0, 0.002 * S],
      [-0.012 * S, 0.0, -0.006 * S],
      [-0.016 * S, 0.0, -0.026 * S],
      [-0.012 * S, 0.0, -0.048 * S],
      [0.002 * S, 0.0, -0.056 * S],
      [0.015 * S, 0.0, -0.046 * S],
      [0.016 * S, 0.0, -0.034 * S]
    ];
    const cBodyGeo = makeTaperedTube(cBodyPts, 0.0038 * S, 20, 8, { profile: 'round', closed: false, capEnds: true });
    const cBody = markNamedPart(makeMesh('bowl_carabiner_frame', cBodyGeo, matCarabiner));
    carabinerOffset.add(cBody);
    cBodyGeo.dispose();

    makeStrutBetween(
      'bowl_carabiner_gate',
      [0.016 * S, 0.0, -0.034 * S],
      [0.010 * S, 0.0, -0.006 * S],
      0.0028 * S,
      matSteel,
      { embed: 0.003 * S, radialSeg: 8, parent: carabinerOffset }
    );

    topStackHost = lidOffset;
    topStackY = 0.018 * S + L.lidArchH * 0.70;
    topStackZ = L.rRimOut;
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.baseH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', topStackHost, [0, topStackY, topStackZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rimCollarOffset, [0, L.rimH * 0.74, -(L.rRimOut + 0.024 * S)], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_bowl_body',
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