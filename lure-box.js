// Asset: lure_box | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'lure_box',
  name: 'Cozy Fishing Lure Box',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'tackle', 'lure', 'cozy', 'outdoor', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of interior tackle tray for lures, bait, or small pickups',
    slot_1: 'Front-left compartment bay for bobbers or small fishing tackle',
    slot_2: 'Front-right compartment bay for lures or glowing night tackle',
    top_stack: 'Top center of lid handle area for stacking small dock props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'harbor_teal',
      options: ['harbor_teal', 'cedar_classic', 'sunset_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasLureCollection: {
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
      label: 'Harbor Teal Lure Box',
      values: { colorway: 'harbor_teal', accentColor: '', boxWidth: 0.56, hasLureCollection: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cedar Box',
      values: { colorway: 'cedar_classic', accentColor: '', boxWidth: 0.44, hasLureCollection: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Open Sunset Tackle Box',
      values: { colorway: 'sunset_coral', accentColor: '', boxWidth: 0.72, hasLureCollection: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night-Fishing Glow Box',
      values: { colorway: 'harbor_teal', accentColor: '#00E5FF', boxWidth: 0.60, hasLureCollection: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Dock Tray',
      values: { colorway: 'cedar_classic', accentColor: '#FF9E2C', boxWidth: 0.68, hasLureCollection: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'wooden_bait_bucket',
    'dockside_lantern_post',
    'cozy_folding_camp_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['harbor_teal', 'cedar_classic', 'sunset_coral'], 'harbor_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.72, 0.56);
  const hasLureCollection = options.hasLureCollection !== undefined ? Boolean(options.hasLureCollection) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasLureCollection, openAmount, nightMode, scale: scaleVal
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
    harbor_teal:   { body: '#2E7D87', trim: '#EFE4CE', wood: '#9C6B3F', brass: '#D4A24C', rubber: '#333A42', lureRed: '#E04848', lureGold: '#F0B43C', glow: '#00E5FF' },
    cedar_classic: { body: '#8C5834', trim: '#E8D8BC', wood: '#B68452', brass: '#D9A74A', rubber: '#3A342F', lureRed: '#C93B4B', lureGold: '#E6B84C', glow: '#FF9E2C' },
    sunset_coral:  { body: '#D96452', trim: '#FFF2DC', wood: '#8E5E36', brass: '#DCA94E', rubber: '#383C46', lureRed: '#2F6FD6', lureGold: '#F4C542', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.harbor_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseH = 0.21 * S;
  const baseD = 0.34 * S;
  const footH = 0.024 * S;
  const wallT = 0.024 * S;
  const cavityDepth = baseH * 0.76;
  const floorY = footH + baseH - cavityDepth;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const lidH = 0.064 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = roleProfile.smoothness || 2.3;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityDepth, floorY,
    innerW, innerD, lidH, lidHingeY, lidHingeZ, smoothness
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06,
    surfaceFinish: 'satin', microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.03
  });
  const matWood = makeMat('mat_wood_handle', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'cork'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_rubber_bumper', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lid_glass', 'glass_clear', {
    color: '#AEE3FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLureRed = makeMat('mat_lure_red', 'cloth_accent', {
    color: pal.lureRed, roughness: 0.28, metalness: 0.06
  });
  const matLureGold = makeMat('mat_lure_gold', 'cloth_accent', {
    color: pal.lureGold, roughness: 0.32, metalness: 0.10
  });
  const matGlow = makeMat('mat_glow_lure', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.harbor_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_wood_handle) matByName.mat_wood_handle.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_rubber_bumper) matByName.mat_rubber_bumper.color.set(p.rubber);
    if (matByName.mat_lure_red) matByName.mat_lure_red.color.set(p.lureRed);
    if (matByName.mat_lure_gold) matByName.mat_lure_gold.color.set(p.lureGold);
    if (matByName.mat_glow_lure) {
      matByName.mat_glow_lure.color.set(gHex);
      setDayEmissive(matByName.mat_glow_lure, gHex, 0.18);
      setNightEmissive(matByName.mat_glow_lure, gHex, 1.35);
    }
  });

  // 1. Primary Hollow Box Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.011 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('lure_box_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 2. Rubberized Feet & Corner Bumper Guards
  const footGeo = makeRoundedBox(0.062 * S, L.footH + 0.010 * S, 0.062 * S, 0.010 * S, 2, L.smoothness);
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH - 0.014 * S, 0.036 * S, 0.008 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lure_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.042 * S), (L.footH + 0.010 * S) * 0.5, sz * (L.baseD * 0.5 - 0.042 * S));
      animGroup.add(foot);

      const corner = makeMesh(`lure_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matRubber);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`lure_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.80, sz * (L.baseD * 0.5 + 0.010 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); cornerGeo.dispose();

  // 3. Interior Tackle Dividers (6 Bays)
  const divLongH = L.cavityDepth * 0.72;
  const divShortH = L.cavityDepth * 0.65;
  const divLongGeo = makeRoundedBox(L.innerW - 0.004 * S, divLongH, 0.010 * S, 0.0025 * S, 1, 2.2);
  const divLong = markNamedPart(makeMesh('lure_divider_center', divLongGeo, matTrim));
  divLong.position.set(0, L.floorY + divLongH * 0.5 - 0.003 * S, 0);
  animGroup.add(divLong);
  divLongGeo.dispose();

  const divCrossGeo = makeRoundedBox(0.010 * S, divShortH, L.innerD - 0.004 * S, 0.0025 * S, 1, 2.2);
  for (const [idx, dx] of [[-1, -L.innerW * 0.17], [1, L.innerW * 0.17]]) {
    const divCross = makeMesh(`lure_divider_cross_${idx > 0 ? 'l' : 'r'}`, divCrossGeo, matTrim);
    divCross.position.set(dx, L.floorY + divShortH * 0.5 - 0.003 * S, 0);
    animGroup.add(divCross);
  }
  divCrossGeo.dispose();

  // 4. Front Brass Latch Plates & Cozy Fish Crest Decal (+Z)
  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.056 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const lb = makeMesh(`lure_latch_base_${sx > 0 ? 'l' : 'r'}`, latchBaseGeo, matBrass);
    lb.position.set(sx * L.baseW * 0.28, L.lidHingeY - 0.036 * S, L.baseD * 0.5 + 0.005 * S);
    animGroup.add(lb);
  }
  latchBaseGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_lure_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3A42';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EFE4CE';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.46, h * 0.42, 34, 15, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.62, h * 0.42);
    ctx2d.lineTo(w * 0.74, h * 0.26);
    ctx2d.lineTo(w * 0.74, h * 0.58);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TACKLE CO.', w * 0.5, h * 0.76, w - 40);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.22 });

  mountSurfaceDecal('lure_front_badge', baseMesh, matBadgeDecal, [0.15 * S, 0.075 * S], {
    face: '+z',
    offsetUV: [0, -0.015 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear Brass Barrel Hinges & Molded Grip Rib (-Z Back-3/4 Polish)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.044 * S, 0.014 * S, 0.004 * S, 2, 2.4));
  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.056 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const hLeaf = makeMesh(`lure_hinge_leaf_${sx > 0 ? 'l' : 'r'}`, hingeLeafGeo, matBrass);
    hLeaf.position.set(sx * L.baseW * 0.30, L.lidHingeY - 0.022 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(hLeaf);

    const hPin = makeMesh(`lure_hinge_pin_${sx > 0 ? 'l' : 'r'}`, hingePinGeo, matIron);
    hPin.position.set(sx * L.baseW * 0.30, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(hPin);
  }
  hingeLeafGeo.dispose(); hingePinGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.baseW * 0.42, 0.024 * S, 0.016 * S, 0.006 * S, 2, 2.3);
  const rearRib = makeMesh('lure_rear_rib', rearRibGeo, matTrim);
  rearRib.position.set(0, L.footH + L.baseH * 0.45, L.lidHingeZ - 0.004 * S);
  animGroup.add(rearRib);
  rearRibGeo.dispose();

  // 6. Side Strap Loops & Asymmetric Plier Holster (+X Hero Asymmetry)
  const strapPlateGeo = makeRoundedBox(0.016 * S, 0.046 * S, 0.046 * S, 0.005 * S, 2, 2.3);
  const strapRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0055 * S, 8, 14);
  strapRingGeo.rotateY(Math.PI * 0.5);

  const leftPlate = makeMesh('lure_strap_plate_r', strapPlateGeo, matBrass);
  leftPlate.position.set(-L.baseW * 0.5 - 0.004 * S, L.footH + L.baseH * 0.58, 0);
  animGroup.add(leftPlate);
  const leftRing = makeMesh('lure_strap_ring_r', strapRingGeo, matIron);
  leftRing.position.set(-L.baseW * 0.5 - 0.014 * S, L.footH + L.baseH * 0.50, 0);
  animGroup.add(leftRing);
  strapPlateGeo.dispose(); strapRingGeo.dispose();

  const holsterGeo = makeRecessedPanel(0.036 * S, 0.115 * S, 0.072 * S, 0.008 * S, 0.088 * S, 0.005 * S, { upAxis: '+y' });
  const holster = markNamedPart(makeMesh('lure_side_plier_holster', holsterGeo, matRubber));
  holster.position.set(L.baseW * 0.5 + 0.012 * S, L.footH + L.baseH * 0.48, 0.022 * S);
  animGroup.add(holster);
  holsterGeo.dispose();

  const plierHandleGeo = makeTaperedTube([[0, 0, 0], [0, 0.068 * S, 0.006 * S]], [0.007 * S, 0.009 * S], 6, 8);
  for (const [pi, pz, rotX] of [[1, 0.008 * S, -0.14], [2, 0.036 * S, 0.14]]) {
    const pGrip = makeMesh(`lure_plier_grip_${pi}`, plierHandleGeo, matWood);
    pGrip.position.set(L.baseW * 0.5 + 0.014 * S, L.footH + L.baseH * 0.62, pz);
    pGrip.rotation.x = rotX;
    animGroup.add(pGrip);
  }
  plierHandleGeo.dispose();

  // 7. Interior Lure Collection (6 Compartments)
  if (hasLureCollection) {
    const frontBayZ = L.innerD * 0.25;
    const rearBayZ = -L.innerD * 0.25;
    const sideBayX = L.innerW * 0.34;

    // Bay 1 (Front-Left): Classic Red-and-White Bobber
    const rBobber = 0.026 * S;
    const bobberTopGeo = makeLatheProfile([
      [0, 0], [rBobber, 0], [rBobber * 0.94, rBobber * 0.45],
      [rBobber * 0.68, rBobber * 0.85], [rBobber * 0.22, rBobber * 1.02],
      [rBobber * 0.14, rBobber * 1.48], [0, rBobber * 1.50]
    ], 14);
    const bobberBotGeo = makeLatheProfile([
      [0, -rBobber * 1.25], [rBobber * 0.14, -rBobber * 1.22],
      [rBobber * 0.68, -rBobber * 0.85], [rBobber * 0.94, -rBobber * 0.45],
      [rBobber, 0], [0, 0]
    ], 14);
    const bobberGroup = markNamedPart(makeMesh('lure_classic_bobber_top', bobberTopGeo, matLureRed));
    bobberGroup.position.set(-sideBayX, L.floorY + rBobber * 0.95, frontBayZ);
    bobberGroup.rotation.set(0.22, 0.4, -0.35);
    const bobberBot = makeMesh('lure_classic_bobber_bot', bobberBotGeo, matTrim);
    bobberGroup.add(bobberBot);
    animGroup.add(bobberGroup);
    bobberTopGeo.dispose(); bobberBotGeo.dispose();

    // Bay 2 (Front-Center): Sculpted Crankbait Minnow Lure
    const rMinnow = 0.017 * S;
    const minnowGeo = makeLatheProfile([
      [0, -0.052 * S], [rMinnow * 0.28, -0.044 * S], [rMinnow * 0.72, -0.018 * S],
      [rMinnow, 0.012 * S], [rMinnow * 0.88, 0.036 * S], [rMinnow * 0.36, 0.050 * S], [0, 0.054 * S]
    ], 12, [0.75, 1.0, 1.0]);
    minnowGeo.rotateZ(Math.PI * 0.5);
    const minnow = markNamedPart(makeMesh('lure_crankbait_minnow', minnowGeo, matLureGold));
    minnow.position.set(0, L.floorY + rMinnow * 0.92, frontBayZ);
    minnow.rotation.set(0.08, 0.24, 0.06);
    animGroup.add(minnow);
    minnowGeo.dispose();

    const lipGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.018 * S, 0.0015 * S, 1, 2.0);
    const minnowLip = makeMesh('lure_crankbait_lip', lipGeo, matGlass, false);
    minnowLip.position.set(-0.056 * S, -0.004 * S, 0);
    minnowLip.rotation.z = 0.45;
    minnow.add(minnowLip);
    lipGeo.dispose();

    // Bay 3 (Front-Right): Night-Fishing Glow Bobber
    const rGlowBob = 0.024 * S;
    const glowBobGeo = makeLatheProfile([
      [0, -rGlowBob * 1.1], [rGlowBob * 0.32, -rGlowBob * 0.95],
      [rGlowBob, -rGlowBob * 0.15], [rGlowBob * 0.95, rGlowBob * 0.38],
      [rGlowBob * 0.42, rGlowBob * 0.95], [rGlowBob * 0.16, rGlowBob * 1.38], [0, rGlowBob * 1.42]
    ], 14);
    const glowBob = markNamedPart(makeMesh('lure_night_glow_bobber', glowBobGeo, matGlow, false));
    glowBob.position.set(sideBayX, L.floorY + rGlowBob * 0.96, frontBayZ);
    glowBob.rotation.set(-0.18, -0.35, 0.28);
    animGroup.add(glowBob);
    glowBobGeo.dispose();

    // Bay 4 (Rear-Left): Braided Line Spool
    const rSpool = 0.036 * S;
    const spoolH = 0.038 * S;
    const spoolGeo = makeLatheProfile([
      [0, 0], [rSpool, 0], [rSpool, 0.006 * S], [rSpool * 0.76, 0.008 * S],
      [rSpool * 0.76, spoolH - 0.008 * S], [rSpool, spoolH - 0.006 * S],
      [rSpool, spoolH], [0, spoolH]
    ], 16);
    const spool = markNamedPart(makeMesh('lure_line_spool', spoolGeo, matWood));
    spool.position.set(-sideBayX, L.floorY - 0.002 * S, rearBayZ);
    animGroup.add(spool);
    spoolGeo.dispose();

    const lineCoreGeo = new THREE.CylinderGeometry(rSpool * 0.84, rSpool * 0.84, spoolH - 0.015 * S, 16);
    const lineCore = makeMesh('lure_line_thread', lineCoreGeo, matLureGold);
    lineCore.position.set(0, spoolH * 0.5, 0);
    spool.add(lineCore);
    lineCoreGeo.dispose();

    // Bay 5 (Rear-Center): Twin Brass Spoon Spinners
    const spoonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.032 * S], [0.016 * S, 0.010 * S], [0.012 * S, -0.024 * S], [0, -0.034 * S], [-0.012 * S, -0.024 * S], [-0.016 * S, 0.010 * S]],
      0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    for (const [si, sxOff, szOff, yaw] of [[1, -0.020 * S, 0.010 * S, 0.35], [2, 0.022 * S, -0.012 * S, -0.45]]) {
      const spoon = makeMesh(`lure_spoon_spinner_${si}`, spoonGeo, matBrass);
      spoon.position.set(sxOff, L.floorY + 0.006 * S, rearBayZ + szOff);
      spoon.rotation.set((rand() - 0.5) * 0.08, yaw, (rand() - 0.5) * 0.08);
      animGroup.add(spoon);
    }
    spoonGeo.dispose();

    // Bay 6 (Rear-Right): Curled Soft-Grub Swimbait + Jighead
    const grubGeo = makeTaperedTube(
      [[-0.028 * S, 0, -0.012 * S], [-0.006 * S, 0, 0.010 * S], [0.018 * S, 0, 0.004 * S], [0.034 * S, 0, -0.016 * S]],
      [0.011 * S, 0.010 * S, 0.007 * S, 0.003 * S],
      10, 8
    );
    const grub = makeMesh('lure_soft_grub', grubGeo, matLureRed);
    grub.position.set(sideBayX, L.floorY + 0.011 * S, rearBayZ);
    animGroup.add(grub);
    grubGeo.dispose();

    const jigHead = makeMesh('lure_jig_head', rivetGeo, matBrass);
    jigHead.scale.setScalar(1.45);
    jigHead.position.set(sideBayX - 0.030 * S, L.floorY + 0.011 * S, rearBayZ - 0.012 * S);
    animGroup.add(jigHead);
  }
  rivetGeo.dispose();

  // 8. Hinged Lid Assembly (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidW = L.baseW + 0.012 * S;
  const lidD = L.baseD + 0.012 * S;
  const lidBorder = 0.036 * S;
  const lidFrameGeo = makeRecessedPanel(lidW, L.lidH, lidD, lidBorder, L.lidH * 0.78, 0.011 * S, {
    upAxis: '+y',
    omitBack: true
  });
  const lidFrame = markNamedPart(makeMesh('lure_lid_frame', lidFrameGeo, matBody));
  lidFrame.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  // Clear Acrylic Viewing Window Pane seated inside lid frame
  const paneGeo = makeRoundedBox(lidW - lidBorder * 1.85, 0.009 * S, lidD - lidBorder * 1.85, 0.002 * S, 1, 2.0);
  const lidPane = markNamedPart(makeMesh('lure_lid_window_glass', paneGeo, matGlass, false));
  lidPane.position.set(0, L.lidH * 0.68, L.baseD * 0.5);
  lidOffset.add(lidPane);
  paneGeo.dispose();

  // Solid Center Bridge Bar (anchors carry handle cleanly over glass)
  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW - 0.024 * S, 0.018 * S, 0.044 * S, 0.005 * S, 2, 2.3));
  const lidBridge = makeMesh('lure_lid_bridge', bridgeGeo, matTrim);
  lidBridge.position.set(0, L.lidH - 0.004 * S, L.baseD * 0.5);
  lidOffset.add(lidBridge);
  bridgeGeo.dispose();

  // Top Carry Handle (Twin Brass Brackets + Turned Cork/Wood Grip)
  const hSpanX = Math.min(0.11 * S, L.baseW * 0.22);
  const hRiseY = L.lidH + 0.056 * S;
  const bracketGeo = makeTaperedTube([[0, L.lidH - 0.006 * S, 0], [0, hRiseY, 0]], [0.009 * S, 0.008 * S], 4, 8);
  for (const sx of [-1, 1]) {
    const hBracket = makeMesh(`lure_handle_post_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
    hBracket.position.set(sx * hSpanX, 0, L.baseD * 0.5);
    lidOffset.add(hBracket);
  }
  bracketGeo.dispose();

  const rGrip = 0.015 * S;
  const gripGeo = makeLatheProfile([
    [0, -hSpanX - 0.010 * S], [rGrip * 0.72, -hSpanX - 0.008 * S],
    [rGrip * 0.96, -hSpanX * 0.65], [rGrip, 0],
    [rGrip * 0.96, hSpanX * 0.65], [rGrip * 0.72, hSpanX + 0.008 * S],
    [0, hSpanX + 0.010 * S]
  ], 12);
  gripGeo.rotateZ(Math.PI * 0.5);
  const handleGrip = markNamedPart(makeMesh('lure_carry_handle_grip', gripGeo, matWood));
  handleGrip.position.set(0, hRiseY, L.baseD * 0.5);
  lidOffset.add(handleGrip);
  gripGeo.dispose();

  // Twin Front Brass Lid Clasps
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`lure_lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
    clasp.position.set(sx * L.baseW * 0.28, 0.008 * S, L.baseD + 0.010 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Mini Clip-on Night-Fishing LED Lamp (Localized Night Affordance)
  const lampHousingGeo = makeRoundedBox(0.038 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.3);
  const lampHousing = markNamedPart(makeMesh('lure_night_lamp_housing', lampHousingGeo, matIron));
  lampHousing.position.set(-L.baseW * 0.36, L.lidH + 0.008 * S, L.baseD - 0.016 * S);
  lidOffset.add(lampHousing);
  lampHousingGeo.dispose();

  const lampLensGeo = makeRoundedBox(0.026 * S, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.0);
  const lampLens = makeMesh('lure_night_lamp_lens', lampLensGeo, matGlow, false);
  lampLens.position.set(-L.baseW * 0.36, L.lidH + 0.008 * S, L.baseD - 0.002 * S);
  lidOffset.add(lampLens);
  lampLensGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.innerW * 0.34, L.floorY + 0.015 * S, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.innerW * 0.34, L.floorY + 0.015 * S, L.innerD * 0.25], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, hRiseY + rGrip, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_lure_box_body',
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