// Asset: woven_bamboo_basket | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'woven_bamboo_basket',
  name: 'Woven Bamboo Basket',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_storage', 'customizable_colorway'],
  sceneTags: ['bamboo', 'basket', 'woven', 'artisan', 'harvest', 'cozy', 'container', 'prop'],
  region: ['southeast_asia', 'east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow woven basket cavity for harvest items, herbs, or pickups',
    top_stack: 'Top center of closed domed lid for stacking bowls, folded cloth, or small props',
    slot_1: 'Front rim attachment slot for hanging charms, tags, or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_rattan', 'jade_tea_harvest']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    basketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    hasCarryHandle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHarvestContents: {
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
      label: 'Natural Bamboo Harvest Basket',
      values: { colorway: 'natural_bamboo', accentColor: '', basketWidth: 0.56, hasCarryHandle: true, hasHarvestContents: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Smoked Rattan Creel',
      values: { colorway: 'smoked_rattan', accentColor: '', basketWidth: 0.42, hasCarryHandle: false, hasHarvestContents: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Jade Tea Basket',
      values: { colorway: 'jade_tea_harvest', accentColor: '', basketWidth: 0.74, hasCarryHandle: true, hasHarvestContents: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Lantern-Bead Night Basket',
      values: { colorway: 'smoked_rattan', accentColor: '#FF9E2C', basketWidth: 0.60, hasCarryHandle: true, hasHarvestContents: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Ear-Handle Market Basket',
      values: { colorway: 'jade_tea_harvest', accentColor: '#00E5FF', basketWidth: 0.64, hasCarryHandle: false, hasHarvestContents: true, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'bamboo_steamer_stack',
    'dried_herb_bundle',
    'woven_rattan_stool',
    'ceramic_tea_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, rand, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, packObjectsInBounds,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_rattan', 'jade_tea_harvest'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const basketWidth = clamp(options.basketWidth, 0.42, 0.74, 0.56);
  const hasCarryHandle = options.hasCarryHandle !== undefined ? Boolean(options.hasCarryHandle) : true;
  const hasHarvestContents = options.hasHarvestContents !== undefined ? Boolean(options.hasHarvestContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, basketWidth, hasCarryHandle, hasHarvestContents, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    roleHint: 'cozy_artisan_wood',
    colorway
  });

  const PALETTES = {
    natural_bamboo:   { main: '#C99B52', dark: '#875C2D', linen: '#F3EAD6', leather: '#6B4226', brass: '#D4A24C', produceA: '#D97B38', produceB: '#5A9A4E', charm: '#FF9E2C' },
    smoked_rattan:    { main: '#8B623B', dark: '#54381E', linen: '#E4D6BE', leather: '#472C1A', brass: '#C29B56', produceA: '#C94B3B', produceB: '#7EA345', charm: '#FF9E2C' },
    jade_tea_harvest: { main: '#B79C5B', dark: '#5E6E42', linen: '#EAF0E4', leather: '#5C4028', brass: '#D8B25C', produceA: '#3B8C5A', produceB: '#E2B44C', charm: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const charmHex = resolveHex(accentColor, pal.charm);

  const S = basketWidth / 0.56;
  const rRim = basketWidth * 0.5;
  const rBelly = rRim * 1.07;
  const rBot = rRim * 0.78;
  const rFoot = rRim * 0.72;
  const footH = 0.028 * S;
  const bodyH = 0.34 * S;
  const rimY = footH + bodyH;
  const wallThick = 0.024 * S;
  const floorY = footH + 0.022 * S;
  const rInnerRim = rRim - wallThick;
  const rInnerBot = rBot - wallThick;
  const rLidOuter = rRim + 0.015 * S;
  const rLidInner = rRim - 0.014 * S;
  const lidWallH = 0.026 * S;
  const lidDomeH = 0.096 * S;
  const lidThick = 0.018 * S;
  const lidHingeY = rimY + 0.008 * S;
  const lidHingeZ = -(rRim + 0.008 * S);
  const handleArchH = 0.27 * S;

  const L = strictLayout({
    S, basketWidth, rRim, rBelly, rBot, rFoot, footH, bodyH, rimY, wallThick, floorY,
    rInnerRim, rInnerBot, rLidOuter, rLidInner, lidWallH, lidDomeH, lidThick,
    lidHingeY, lidHingeZ, handleArchH, hasCarryHandle, hasHarvestContents
  });

  const matBambooMain = makeMat('mat_bamboo_main', 'wood_natural', {
    color: pal.main,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.75,
    weathering: roleProfile.weatheringPreset
  });
  const matBambooDark = makeMat('mat_bamboo_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'woven_basket',
    normalScale: 0.65,
    weathering: roleProfile.weatheringPreset
  });
  const matLinen = makeMat('mat_basket_linen', 'cloth_accent', {
    color: pal.linen,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.55
  });
  const matLeather = makeMat('mat_basket_leather', 'primary_surface', {
    color: pal.leather,
    roughness: 0.66,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather',
    normalScale: 0.50
  });
  const matBrass = makeMat('mat_basket_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matProduceA = makeMat('mat_harvest_produce_a', 'organic_skin', {
    color: pal.produceA,
    roughness: 0.44,
    metalness: 0.02
  });
  const matProduceB = makeMat('mat_harvest_produce_b', 'organic_skin', {
    color: pal.produceB,
    roughness: 0.48,
    metalness: 0.02
  });
  const matCharm = makeMat('mat_basket_charm', 'emissive_core', {
    color: charmHex,
    roughness: 0.14,
    metalness: 0.18,
    emissive: charmHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: charmHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: charmHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const cHex = rHex(applied.accentColor, p.charm);
    if (matByName.mat_bamboo_main) matByName.mat_bamboo_main.color.set(p.main);
    if (matByName.mat_bamboo_dark) matByName.mat_bamboo_dark.color.set(p.dark);
    if (matByName.mat_basket_linen) matByName.mat_basket_linen.color.set(p.linen);
    if (matByName.mat_basket_leather) matByName.mat_basket_leather.color.set(p.leather);
    if (matByName.mat_basket_brass) matByName.mat_basket_brass.color.set(p.brass);
    if (matByName.mat_harvest_produce_a) matByName.mat_harvest_produce_a.color.set(p.produceA);
    if (matByName.mat_harvest_produce_b) matByName.mat_harvest_produce_b.color.set(p.produceB);
    if (matByName.mat_basket_charm) {
      matByName.mat_basket_charm.color.set(cHex);
      setDayEmissive(matByName.mat_basket_charm, cHex, 0.16);
      setNightEmissive(matByName.mat_basket_charm, cHex, 1.35);
    }
  });

  // 1. Hollow Watertight Woven Bamboo Body (Primary)
  const bodyProfile = [
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot, L.footH * 0.72],
    [L.rBot, L.footH],
    [L.rBot + (L.rBelly - L.rBot) * 0.56, L.footH + L.bodyH * 0.25],
    [L.rBelly, L.footH + L.bodyH * 0.54],
    [L.rRim * 1.025, L.footH + L.bodyH * 0.84],
    [L.rRim, L.rimY],
    [L.rRim - L.wallThick * 0.48, L.rimY + 0.006 * S],
    [L.rInnerRim, L.rimY],
    [L.rRim * 1.025 - L.wallThick, L.footH + L.bodyH * 0.84],
    [L.rBelly - L.wallThick, L.footH + L.bodyH * 0.54],
    [L.rBot + (L.rBelly - L.rBot) * 0.56 - L.wallThick, L.footH + L.bodyH * 0.25],
    [L.rInnerBot, L.floorY + 0.012 * S],
    [L.rInnerBot - 0.012 * S, L.floorY],
    [0, L.floorY]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, lodSeg(26, 16), null, 45);
  const bodyMesh = markNamedPart(makeMesh('basket_body', bodyGeo, matBambooMain));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Braided Rim Hoop, Foot Collar & Horizontal Reinforcement Hoops (Secondary)
  const footRingGeo = new THREE.TorusGeometry(L.rFoot + 0.006 * S, 0.013 * S, lodSeg(8, 6), lodSeg(22, 14));
  const footRing = markNamedPart(makeMesh('basket_foot_ring', footRingGeo, matBambooDark));
  footRing.rotation.x = Math.PI * 0.5;
  footRing.position.set(0, L.footH * 0.52, 0);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const rimHoopGeo = new THREE.TorusGeometry(L.rRim + 0.004 * S, 0.019 * S, lodSeg(10, 6), lodSeg(26, 16));
  const rimHoop = markNamedPart(makeMesh('basket_rim_hoop', rimHoopGeo, matBambooDark));
  rimHoop.rotation.x = Math.PI * 0.5;
  rimHoop.position.set(0, L.rimY, 0);
  animGroup.add(rimHoop);
  rimHoopGeo.dispose();

  const bellyHoopSpecs = [
    { id: 1, r: L.rBot + (L.rBelly - L.rBot) * 0.58 + 0.007 * S, y: L.footH + L.bodyH * 0.26, tube: 0.011 * S },
    { id: 2, r: L.rBelly + 0.007 * S, y: L.footH + L.bodyH * 0.56, tube: 0.012 * S }
  ];
  for (const hSpec of bellyHoopSpecs) {
    const hoopGeo = new THREE.TorusGeometry(hSpec.r, hSpec.tube, lodSeg(8, 6), lodSeg(24, 14));
    const hoop = makeMesh(`basket_belly_hoop_${hSpec.id}`, hoopGeo, matBambooDark);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, hSpec.y, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();
  }

  // 3. Exterior Contoured Bamboo Staves & Rattan Rim Lashings (Tertiary Silhouette)
  const stavePts = [
    [L.rBot + 0.003 * S, L.footH + 0.006 * S, 0],
    [L.rBot + (L.rBelly - L.rBot) * 0.58 + 0.004 * S, L.footH + L.bodyH * 0.26, 0],
    [L.rBelly + 0.004 * S, L.footH + L.bodyH * 0.54, 0],
    [L.rRim * 1.025 + 0.004 * S, L.footH + L.bodyH * 0.84, 0],
    [L.rRim + 0.004 * S, L.rimY - 0.004 * S, 0]
  ];
  const staveGeo = makeTaperedTube(stavePts, [0.009 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.009 * S], lodSeg(10, 6), lodSeg(6, 5), {
    profile: 'strap', aspect: 0.55
  });
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const stave = makeMesh(`basket_stave_${i + 1}`, staveGeo, matBambooDark);
    stave.rotation.y = ang;
    animGroup.add(stave);
  }
  staveGeo.dispose();

  const lashingGeo = new THREE.TorusGeometry(0.023 * S, 0.006 * S, 6, 12);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const lash = makeMesh(`basket_rim_lashing_${i + 1}`, lashingGeo, matLeather);
    lash.position.set(Math.cos(ang) * (L.rRim + 0.004 * S), L.rimY, Math.sin(ang) * (L.rRim + 0.004 * S));
    lash.rotation.y = -ang;
    lash.rotation.x = 0.22;
    animGroup.add(lash);
  }
  lashingGeo.dispose();

  // 4. Inner Linen Liner Cuff (Cloth Contrast)
  const linerCuffGeo = new THREE.TorusGeometry(L.rInnerRim - 0.003 * S, 0.014 * S, lodSeg(8, 6), lodSeg(24, 14));
  const linerCuff = markNamedPart(makeMesh('basket_liner_cuff', linerCuffGeo, matLinen));
  linerCuff.rotation.x = Math.PI * 0.5;
  linerCuff.position.set(0, L.rimY - 0.016 * S, 0);
  animGroup.add(linerCuff);
  linerCuffGeo.dispose();

  // 5. Rear Leather Hinge Straps & Brass Rivets (Back-3/4 Polish)
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [side, sx] of [['l', 0.085 * S], ['r', -0.085 * S]]) {
    const zRear = -Math.sqrt(Math.max(0.01, (L.rRim + 0.008 * S) ** 2 - sx * sx));
    const strap = markNamedPart(makeMesh(`basket_hinge_strap_${side}`, strapGeo, matLeather));
    strap.position.set(sx, L.rimY - 0.024 * S, zRear);
    strap.rotation.y = Math.atan2(sx, zRear);
    animGroup.add(strap);

    const rivet = makeMesh(`basket_hinge_rivet_${side}`, rivetGeo, matBrass);
    rivet.position.set(sx, L.rimY - 0.036 * S, zRear - 0.008 * S);
    animGroup.add(rivet);
  }
  strapGeo.dispose();

  // 6. Front Clasp Catch, Glowing Charm Bead & Maker's Plaque (Front-3/4 & Night Affordance)
  const claspBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const claspBase = markNamedPart(makeMesh('basket_clasp_plate', claspBaseGeo, matLeather));
  claspBase.position.set(0, L.rimY - 0.038 * S, L.rRim + 0.010 * S);
  animGroup.add(claspBase);
  claspBaseGeo.dispose();

  const claspRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
  const claspRing = makeMesh('basket_clasp_ring', claspRingGeo, matBrass);
  claspRing.position.set(0, L.rimY - 0.034 * S, L.rRim + 0.022 * S);
  animGroup.add(claspRing);
  claspRingGeo.dispose();

  const charmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const charmBead = markNamedPart(makeMesh('basket_clasp_charm', charmGeo, matCharm, false));
  charmBead.position.set(0, L.rimY - 0.072 * S, L.rRim + 0.024 * S);
  animGroup.add(charmBead);
  charmGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.058 * S, 0.015 * S, 0.005 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('basket_maker_plaque', plaqueGeo, matBambooDark));
  plaqueMesh.position.set(0, L.footH + L.bodyH * 0.44, L.rBelly + 0.008 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_basket_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#5B3A1E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8B25C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5E7C6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAMBOO', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.08 });
  mountSurfaceDecal('basket_plaque_decal', plaqueMesh, matPlaqueDecal, [0.096 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Carry Bail Handle OR Woven Side Ear Handles (Structure Toggle)
  if (L.hasCarryHandle) {
    const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.rimY, 0], {
      role: 'carry_handle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-80, 80] },
      defaultOpenRatio: openAmount
    }));
    // Tilt handle forward (+X -> +Z) when lid opens (-X -> -Z) for guaranteed zero sweep collision
    const handleTiltRad = openAmount > 0.05 ? (0.35 + openAmount * 0.85) : 0.0;
    const handleOffset = makeOffsetGroup(handlePivot, 'handle_tilt_offset', { rot: [handleTiltRad, 0, 0] });

    const archPts = [];
    const archSteps = 12;
    const rArchX = L.rRim + 0.024 * S;
    for (let i = 0; i <= archSteps; i++) {
      const t = i / archSteps;
      const a = Math.PI * t;
      archPts.push([Math.cos(a) * rArchX, Math.sin(a) * L.handleArchH, 0]);
    }
    const bailGeo = makeTaperedTube(archPts, 0.015 * S, lodSeg(18, 12), lodSeg(8, 6), { profile: 'round' });
    const bailMesh = markNamedPart(makeMesh('basket_carry_arch', bailGeo, matBambooDark));
    handleOffset.add(bailMesh);
    bailGeo.dispose();

    const gripPts = [];
    for (let i = 0; i <= 6; i++) {
      const t = 0.36 + (i / 6) * 0.28;
      const a = Math.PI * t;
      gripPts.push([Math.cos(a) * rArchX, Math.sin(a) * L.handleArchH, 0]);
    }
    const gripGeo = makeTaperedTube(gripPts, 0.021 * S, lodSeg(10, 6), lodSeg(8, 6), { profile: 'round' });
    const gripMesh = markNamedPart(makeMesh('basket_handle_grip', gripGeo, matLeather));
    handleOffset.add(gripMesh);
    gripGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.044 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const lug = makeMesh(`basket_handle_lug_${side}`, lugGeo, matBrass);
      lug.position.set(sx * (L.rRim + 0.014 * S), L.rimY - 0.006 * S, 0);
      animGroup.add(lug);

      const pin = makeMesh(`basket_handle_pin_${side}`, rivetGeo, matBrass);
      pin.position.set(sx * (L.rRim + 0.028 * S), L.rimY, 0);
      animGroup.add(pin);
    }
    lugGeo.dispose();
  } else {
    const earPts = [
      [0, -0.020 * S, -0.058 * S],
      [0.038 * S, 0.012 * S, -0.044 * S],
      [0.052 * S, 0.024 * S, 0],
      [0.038 * S, 0.012 * S, 0.044 * S],
      [0, -0.020 * S, 0.058 * S]
    ];
    const earGeo = makeTaperedTube(earPts, 0.014 * S, lodSeg(12, 8), lodSeg(8, 6), { profile: 'round' });
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const ear = markNamedPart(makeMesh(`basket_ear_handle_${side}`, earGeo, matBambooDark));
      ear.position.set(sx * (L.rRim + 0.004 * S), L.rimY - 0.012 * S, 0);
      if (sx < 0) ear.rotation.y = Math.PI;
      animGroup.add(ear);
    }
    earGeo.dispose();
  }
  rivetGeo.dispose();

  // 8. Interior Harvest Contents (Structure Toggle — Packed Strictly Inside Hollow Cavity)
  if (L.hasHarvestContents) {
    const bedGeo = makeSmoothBlob(L.rInnerBot * 0.92, {
      wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.05, freq: 2.5,
      scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
    });
    const bedMesh = markNamedPart(makeMesh('basket_linen_bed', bedGeo, matLinen));
    bedMesh.position.set(0, L.floorY + 0.032 * S, 0);
    animGroup.add(bedMesh);
    bedGeo.dispose();

    const packedItems = packObjectsInBounds([
      { id: 'fruit_1', radius: 0.068 * S },
      { id: 'fruit_2', radius: 0.064 * S },
      { id: 'fruit_3', radius: 0.058 * S },
      { id: 'bundle_1', radius: 0.056 * S },
      { id: 'bundle_2', radius: 0.052 * S }
    ], L.rInnerRim * 1.38, L.rInnerRim * 1.38, 0.012 * S);

    const fruitGeo = makeSmoothBlob(0.062 * S, {
      wSeg: lodSeg(10, 8), hSeg: lodSeg(8, 6), amp: 0.07, freq: 3.0,
      scaleX: 1.05, scaleY: 0.88, scaleZ: 1.0, seed: 23
    });
    const scrollGeo = makeLatheProfile([
      [0, -0.055 * S], [0.032 * S, -0.055 * S], [0.036 * S, 0], [0.032 * S, 0.055 * S], [0, 0.055 * S]
    ], lodSeg(10, 8));

    const contentBaseY = L.floorY + L.bodyH * 0.42;
    for (const [idx, item] of packedItems.entries()) {
      const dist = Math.hypot(item.x, item.z);
      const maxR = Math.max(0.02 * S, L.rInnerRim - item.radius - 0.014 * S);
      const scalePos = dist > maxR ? maxR / dist : 1.0;
      const px = item.x * scalePos;
      const pz = item.z * scalePos;
      if (item.id.startsWith('fruit')) {
        const fruit = makeMesh(`basket_harvest_${item.id}`, fruitGeo, idx % 2 === 0 ? matProduceA : matProduceB);
        fruit.position.set(px, contentBaseY + (idx % 2) * 0.018 * S, pz);
        fruit.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
        animGroup.add(fruit);
      } else {
        const bundle = makeMesh(`basket_harvest_${item.id}`, scrollGeo, idx % 2 === 0 ? matBambooMain : matProduceB);
        bundle.position.set(px, contentBaseY + 0.012 * S, pz);
        bundle.rotation.set(Math.PI * 0.44, rand() * Math.PI, 0.15);
        animGroup.add(bundle);
      }
    }
    fruitGeo.dispose();
    scrollGeo.dispose();
  }

  // 9. Hinged Hollow Domed Bamboo Lid (Zeroed Rest Pose `lid_pivot`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Hollow watertight dome profile (inner underside -> bottom lip -> outer dome)
  const lidProfile = [
    [0, L.lidWallH + L.lidDomeH - L.lidThick],
    [L.rLidInner * 0.42, L.lidWallH + L.lidDomeH * 0.84 - L.lidThick],
    [L.rLidInner * 0.78, L.lidWallH + L.lidDomeH * 0.48 - L.lidThick],
    [L.rLidInner, L.lidWallH * 0.75],
    [L.rLidInner, 0],
    [L.rLidOuter, 0],
    [L.rLidOuter, L.lidWallH],
    [L.rLidOuter * 0.78, L.lidWallH + L.lidDomeH * 0.56],
    [L.rLidOuter * 0.42, L.lidWallH + L.lidDomeH * 0.90],
    [0, L.lidWallH + L.lidDomeH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, lodSeg(26, 16), null, 45);
  const lidMesh = markNamedPart(makeMesh('basket_lid_dome', lidGeo, matBambooMain));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRimGeo = new THREE.TorusGeometry(L.rLidOuter + 0.002 * S, 0.015 * S, lodSeg(8, 6), lodSeg(26, 16));
  const lidRim = markNamedPart(makeMesh('basket_lid_rim', lidRimGeo, matBambooDark));
  lidRim.rotation.x = Math.PI * 0.5;
  lidRim.position.set(0, L.lidWallH * 0.45, lidCenterZ);
  lidOffset.add(lidRim);
  lidRimGeo.dispose();

  const crownRibPts = [
    [-L.rLidOuter * 0.92, L.lidWallH + 0.006 * S, 0],
    [-L.rLidOuter * 0.48, L.lidWallH + L.lidDomeH * 0.78 + 0.005 * S, 0],
    [0, L.lidWallH + L.lidDomeH + 0.006 * S, 0],
    [L.rLidOuter * 0.48, L.lidWallH + L.lidDomeH * 0.78 + 0.005 * S, 0],
    [L.rLidOuter * 0.92, L.lidWallH + 0.006 * S, 0]
  ];
  const crownRibGeo = makeTaperedTube(crownRibPts, 0.009 * S, lodSeg(12, 8), lodSeg(6, 5), {
    profile: 'strap', aspect: 0.6
  });
  for (const [ri, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const rib = makeMesh(`basket_lid_rib_${ri}`, crownRibGeo, matBambooDark);
    rib.position.set(0, 0, lidCenterZ);
    rib.rotation.y = rotY;
    lidOffset.add(rib);
  }
  crownRibGeo.dispose();

  const knobGeo = new THREE.TorusGeometry(0.030 * S, 0.011 * S, lodSeg(8, 6), lodSeg(16, 10));
  const knobMesh = markNamedPart(makeMesh('basket_lid_knob', knobGeo, matBambooDark));
  knobMesh.position.set(0, L.lidWallH + L.lidDomeH + 0.022 * S, lidCenterZ);
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const toggleMesh = markNamedPart(makeMesh('basket_lid_toggle', toggleGeo, matBrass));
  toggleMesh.position.set(0, -0.012 * S, lidCenterZ + L.rLidOuter + 0.008 * S);
  lidOffset.add(toggleMesh);
  toggleGeo.dispose();

  // 10. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.floorY + L.bodyH * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidWallH + L.lidDomeH + 0.048 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.rimY - 0.072 * S, L.rRim + 0.036 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_basket_body',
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