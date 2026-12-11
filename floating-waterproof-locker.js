// Asset: floating_waterproof_locker | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Buoyant Marine Dry-Locker
export const meta = {
  id: 'floating_waterproof_locker',
  name: 'Floating Waterproof Locker',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'waterproof_storage', 'buoyant_prop', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'marine', 'waterproof', 'locker', 'floating', 'rescue', 'storage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside waterproof cavity for dry-bags, rations, or emergency pickups',
    top_stack: 'Top center of closed vaulted lid for stacking rope coils or lanterns',
    slot_1: 'Starboard pontoon deck tie-down anchor for auxiliary marine gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_orange',
      options: ['rescue_orange', 'marine_yellow', 'tactical_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lockerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.24,
      step: 0.04
    },
    hasBeaconMast: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGearLoadout: {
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
      label: 'Rescue Orange Float Locker',
      values: { colorway: 'rescue_orange', accentColor: '', lockerWidth: 0.96, hasBeaconMast: true, hasGearLoadout: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Dry-Box',
      values: { colorway: 'tactical_teal', accentColor: '', lockerWidth: 0.76, hasBeaconMast: false, hasGearLoadout: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Expedition Locker',
      values: { colorway: 'marine_yellow', accentColor: '', lockerWidth: 1.24, hasBeaconMast: true, hasGearLoadout: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Distress Beacon',
      values: { colorway: 'tactical_teal', accentColor: '#00E5FF', lockerWidth: 1.00, hasBeaconMast: true, hasGearLoadout: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Low-Profile Deck Locker',
      values: { colorway: 'marine_yellow', accentColor: '#FF9E2C', lockerWidth: 1.12, hasBeaconMast: false, hasGearLoadout: true, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'waterproof_camping_lantern',
    'inflatable_kayak_paddle',
    'marine_lifebuoy_ring',
    'expedition_dry_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_orange', 'marine_yellow', 'tactical_teal'], 'rescue_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lockerWidth = clamp(options.lockerWidth, 0.76, 1.24, 0.96);
  const hasBeaconMast = options.hasBeaconMast !== undefined ? Boolean(options.hasBeaconMast) : true;
  const hasGearLoadout = options.hasGearLoadout !== undefined ? Boolean(options.hasGearLoadout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, lockerWidth, hasBeaconMast, hasGearLoadout, openAmount, nightMode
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
    rescue_orange: { hull: '#E55B2B', pontoon: '#363E48', gasket: '#2ED8A3', bag: '#2F6FD6', beacon: '#FF9E2C' },
    marine_yellow: { hull: '#E6B428', pontoon: '#2E353F', gasket: '#00C8E8', bag: '#C93B4B', beacon: '#FF3B6B' },
    tactical_teal: { hull: '#26787F', pontoon: '#3A414A', gasket: '#F2B83B', bag: '#D97B2B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = 1.0;
  const baseW = lockerWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.58 * S;
  const skidH = 0.042 * S;
  const wallT = 0.052 * S;
  const cavityDepth = baseH * 0.74;
  const lidH = 0.115 * S;
  const archH = 0.085 * S;
  const lidHingeY = skidH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const rPontoon = 0.088 * S;
  const pontoonLen = baseD * 1.18;
  const pontoonGap = 0.030 * S;
  const pontoonX = baseW * 0.5 + pontoonGap + rPontoon;
  const pontoonY = skidH + rPontoon + 0.048 * S;
  const rValve = 0.046 * S;
  const rRivet = 0.010 * S;
  const rBeacon = 0.036 * S;
  const innerW = baseW - 2 * wallT - 0.024 * S;
  const innerD = baseD - 2 * wallT - 0.024 * S;
  const cavityFloorY = skidH + baseH - cavityDepth;

  const L = strictLayout({
    S, baseW, baseH, baseD, skidH, wallT, cavityDepth,
    lidH, archH, lidHingeY, lidHingeZ,
    rPontoon, pontoonLen, pontoonGap, pontoonX, pontoonY,
    rValve, rRivet, rBeacon, innerW, innerD, cavityFloorY,
    hasBeaconMast: hasBeaconMast ? 1 : 0,
    hasGearLoadout: hasGearLoadout ? 1 : 0
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matHull = makeMat('mat_locker_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'panel_lines'
  });
  const matPontoon = makeMat('mat_locker_pontoon', 'secondary_trim', {
    color: pal.pontoon, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_locker_rubber', 'secondary_trim', {
    color: '#252B33', roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGasket = makeMat('mat_locker_gasket', 'secondary_trim', {
    color: pal.gasket, roughness: 0.60, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_locker_steel', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_locker_iron', 'metal_hardware', {
    color: '#3A414A', roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matDryBag = makeMat('mat_locker_drybag', 'cloth_accent', {
    color: pal.bag, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matMedkit = makeMat('mat_locker_medkit', 'primary_surface', {
    color: '#EEF5FB', roughness: 0.40, metalness: 0.04
  });
  const matRope = makeMat('mat_locker_rope', 'cloth_accent', {
    color: '#E8D5A8', roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_locker_glass', 'glass_clear', {
    color: '#C8EEFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_locker_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.15,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_locker_hull) matByName.mat_locker_hull.color.set(p.hull);
    if (matByName.mat_locker_pontoon) matByName.mat_locker_pontoon.color.set(p.pontoon);
    if (matByName.mat_locker_gasket) matByName.mat_locker_gasket.color.set(p.gasket);
    if (matByName.mat_locker_drybag) matByName.mat_locker_drybag.color.set(p.bag);
    if (matByName.mat_locker_beacon) {
      matByName.mat_locker_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_locker_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_locker_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Hollow Waterproof Hull & Keel Skids
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityDepth, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('locker_base', baseGeo, matHull));
  baseMesh.position.set(0, L.skidH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.skidH + 0.008 * S, L.baseD * 0.94, 0.014 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const skid = makeMesh(`locker_skid_${sx > 0 ? 'l' : 'r'}`, skidGeo, matRubber);
    skid.position.set(sx * (L.baseW * 0.5 - 0.11 * S), (L.skidH + 0.008 * S) * 0.5, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  // Molded hull side bumper ribs (front & rear horizontal protective rails)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.036 * S, 0.026 * S, 0.008 * S, 1, smooth));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`hull_bumper_${sz > 0 ? 'f' : 'b'}`, railGeo, matRubber);
    rail.position.set(0, L.skidH + L.baseH * 0.22, sz * (L.baseD * 0.5 + 0.008 * S));
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Waterproof O-ring gasket collar around upper lip
  const gasketSideGeo = makeRoundedBox(L.baseW + 0.016 * S, 0.016 * S, 0.018 * S, 0.006 * S, 1, smooth);
  const gasketEndGeo = makeRoundedBox(0.018 * S, 0.016 * S, L.baseD + 0.016 * S, 0.006 * S, 1, smooth);
  for (const sz of [-1, 1]) {
    const gBar = makeMesh(`gasket_rim_${sz > 0 ? 'f' : 'b'}`, gasketSideGeo, matGasket);
    gBar.position.set(0, L.lidHingeY - 0.008 * S, sz * (L.baseD * 0.5 + 0.002 * S));
    animGroup.add(gBar);
  }
  for (const sx of [-1, 1]) {
    const gEnd = makeMesh(`gasket_rim_${sx > 0 ? 'l' : 'r'}`, gasketEndGeo, matGasket);
    gEnd.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.lidHingeY - 0.008 * S, 0);
    animGroup.add(gEnd);
  }
  gasketSideGeo.dispose(); gasketEndGeo.dispose();

  // 2. Side Buoyancy Pontoons, Clamp Brackets, Grab Ropes & Mooring D-Rings
  const pHalf = L.pontoonLen * 0.5;
  const pR = L.rPontoon;
  const pontoonProfile = [
    [0, -pHalf],
    [pR * 0.42, -pHalf + 0.018 * S],
    [pR * 0.84, -pHalf + 0.055 * S],
    [pR, -pHalf + 0.11 * S],
    [pR, pHalf - 0.11 * S],
    [pR * 0.84, pHalf - 0.055 * S],
    [pR * 0.42, pHalf - 0.018 * S],
    [0, pHalf]
  ];
  const pontoonGeo = makeLatheProfile(pontoonProfile, 16);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pontoonGap + pR * 1.15, 0.068 * S, 0.088 * S, 0.012 * S, 1, smooth));
  const collarRingGeo = new THREE.TorusGeometry(pR + 0.008 * S, 0.014 * S, 8, 18);
  const dRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pontoon = markNamedPart(makeMesh(`buoyancy_pontoon_${side}`, pontoonGeo, matPontoon));
    pontoon.rotation.x = Math.PI / 2;
    pontoon.position.set(sx * L.pontoonX, L.pontoonY, 0);
    animGroup.add(pontoon);

    // Flank grab-rope loop along outer side of each pontoon
    const ropeX = sx * (L.pontoonX + pR + 0.010 * S);
    const ropePts = [
      [ropeX - sx * 0.018 * S, L.pontoonY + 0.015 * S, -L.baseD * 0.30],
      [ropeX + sx * 0.016 * S, L.pontoonY - 0.028 * S, -L.baseD * 0.12],
      [ropeX + sx * 0.018 * S, L.pontoonY - 0.032 * S, L.baseD * 0.12],
      [ropeX - sx * 0.018 * S, L.pontoonY + 0.015 * S, L.baseD * 0.30]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.011 * S, 12, 8);
    const rope = makeMesh(`pontoon_rope_${side}`, ropeGeo, matRope);
    animGroup.add(rope);
    ropeGeo.dispose();

    for (const sz of [-1, 1]) {
      const bz = sz * (L.baseD * 0.28);
      const clampBracket = makeMesh(`pontoon_clamp_${side}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matDarkIron);
      clampBracket.position.set(sx * (L.baseW * 0.5 + L.pontoonGap * 0.5), L.pontoonY, bz);
      animGroup.add(clampBracket);

      const collar = makeMesh(`pontoon_collar_${side}_${sz > 0 ? 'f' : 'b'}`, collarRingGeo, matDarkIron);
      collar.position.set(sx * L.pontoonX, L.pontoonY, bz);
      animGroup.add(collar);

      const dRing = makeMesh(`mooring_ring_${side}_${sz > 0 ? 'f' : 'b'}`, dRingGeo, matSteel);
      dRing.rotation.y = Math.PI / 2;
      dRing.position.set(sx * (L.pontoonX + pR + 0.012 * S), L.pontoonY + 0.036 * S, bz);
      animGroup.add(dRing);

      const rivet = makeMesh(`clamp_rivet_${side}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * (L.baseW * 0.5 + 0.016 * S), L.pontoonY + 0.034 * S, bz);
      animGroup.add(rivet);
    }
  }
  pontoonGeo.dispose(); clampGeo.dispose(); collarRingGeo.dispose(); dRingGeo.dispose(); rivetGeo.dispose();

  // 3. Front Pressure Relief Valve, Lower Latch Catches & Back Hardware
  const valvePts = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i / 16) * Math.PI * 2;
    valvePts.push([Math.cos(ang) * L.rValve, Math.sin(ang) * L.rValve]);
  }
  const valveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valvePts, 0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
  const valveBezel = markNamedPart(makeMesh('pressure_valve', valveGeo, matDarkIron));
  valveBezel.position.set(0, L.skidH + L.baseH * 0.62, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(valveBezel);
  valveGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.028 * S, 0.008 * S, 1, smooth));
  const latchOffsetX = L.baseW * 0.30;
  for (const sx of [-1, 1]) {
    const lCatch = makeMesh(`front_latch_catch_${sx > 0 ? 'l' : 'r'}`, catchGeo, matDarkIron);
    lCatch.position.set(sx * latchOffsetX, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(lCatch);
  }
  catchGeo.dispose();

  // Rear waterproof drain plug & stainless mooring cleat (Back-3/4 visual richness)
  const drainGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.064 * S, 0.024 * S, 0.012 * S, 1, smooth));
  const drainPlug = makeMesh('rear_drain_plug', drainGeo, matSteel);
  drainPlug.position.set(L.baseW * 0.28, L.skidH + L.baseH * 0.24, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(drainPlug);
  drainGeo.dispose();

  const cleatBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.042 * S, 0.024 * S, 0.008 * S, 1, smooth));
  const cleatBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, smooth));
  const rearCleat = markNamedPart(makeMesh('rear_mooring_cleat', cleatBaseGeo, matSteel));
  rearCleat.position.set(-L.baseW * 0.20, L.skidH + L.baseH * 0.56, -L.baseD * 0.5 - 0.008 * S);
  animGroup.add(rearCleat);
  const cleatHorn = makeMesh('rear_cleat_horn', cleatBarGeo, matSteel);
  cleatHorn.position.set(-L.baseW * 0.20, L.skidH + L.baseH * 0.56, -L.baseD * 0.5 - 0.028 * S);
  animGroup.add(cleatHorn);
  cleatBaseGeo.dispose(); cleatBarGeo.dispose();

  // Rear heavy-duty hinge barrels
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.020 * S, 0.020 * S, 0.11 * S, 12);
  for (const sx of [-1, 1]) {
    const barrel = makeMesh(`rear_hinge_barrel_${sx > 0 ? 'l' : 'r'}`, hingeBarrelGeo, matSteel);
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(sx * latchOffsetX, L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // 4. Optional Interior Waterproof Gear Loadout (Analytical non-overlapping cavity packing)
  if (hasGearLoadout) {
    const rDryBag = Math.min(0.082 * S, L.innerD * 0.22);
    const bagLen = Math.min(L.innerD * 0.78, 0.34 * S);
    const bagProfile = [
      [0, -bagLen * 0.5],
      [rDryBag * 0.85, -bagLen * 0.46],
      [rDryBag, -bagLen * 0.30],
      [rDryBag * 0.96, bagLen * 0.32],
      [rDryBag * 0.65, bagLen * 0.48],
      [0, bagLen * 0.5]
    ];
    const dryBagGeo = makeLatheProfile(bagProfile, 14);
    const dryBag = markNamedPart(makeMesh('interior_dry_bag', dryBagGeo, matDryBag));
    dryBag.rotation.x = Math.PI / 2;
    dryBag.position.set(-L.innerW * 0.24, L.cavityFloorY + rDryBag, 0);
    animGroup.add(dryBag);
    dryBagGeo.dispose();

    const bagClipGeo = makeRoundedBox(rDryBag * 1.4, 0.028 * S, 0.036 * S, 0.006 * S, 1, smooth);
    const bagClip = makeMesh('interior_dry_bag_clip', bagClipGeo, matDarkIron);
    bagClip.position.set(-L.innerW * 0.24, L.cavityFloorY + rDryBag, bagLen * 0.48);
    animGroup.add(bagClip);
    bagClipGeo.dispose();

    const medW = Math.min(L.innerW * 0.38, 0.24 * S);
    const medH = 0.115 * S;
    const medD = Math.min(L.innerD * 0.42, 0.17 * S);
    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(medW, medH, medD, 0.016 * S, 2, smooth));
    const medkit = markNamedPart(makeMesh('interior_medkit', medGeo, matMedkit));
    medkit.position.set(L.innerW * 0.22, L.cavityFloorY + medH * 0.5, -L.innerD * 0.16);
    animGroup.add(medkit);
    medGeo.dispose();

    const rFlare = 0.026 * S;
    const flareLen = Math.min(L.innerW * 0.36, 0.22 * S);
    const flareGeo = makeLatheProfile([
      [0, -flareLen * 0.5], [rFlare, -flareLen * 0.46], [rFlare, flareLen * 0.46], [0, flareLen * 0.5]
    ], 12);
    const flareTube = makeMesh('interior_signal_flare', flareGeo, matHull);
    flareTube.rotation.z = Math.PI / 2;
    flareTube.position.set(L.innerW * 0.20, L.cavityFloorY + rFlare, L.innerD * 0.26);
    animGroup.add(flareTube);
    flareGeo.dispose();

    const flareCap = makeMesh('interior_flare_cap', bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rFlare * 0.92, rFlare * 0.92, 0.036 * S, 10))), matBeacon, false);
    flareCap.rotation.z = Math.PI / 2;
    flareCap.position.set(L.innerW * 0.20 + flareLen * 0.5 + 0.010 * S, L.cavityFloorY + rFlare, L.innerD * 0.26);
    animGroup.add(flareCap);
  }

  // 5. Optional Asymmetric Marine Distress Beacon Mast (Mounted outside lid sweep arc on port pontoon)
  if (hasBeaconMast) {
    const mastX = -L.pontoonX;
    const mastZ = -L.baseD * 0.28;
    const mastBaseY = L.pontoonY + L.rPontoon + 0.008 * S;
    const mastTopY = L.lidHingeY + L.lidH + L.archH + 0.16 * S;

    const mastPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.096 * S, 0.010 * S, 1, smooth));
    const mastPedestal = makeMesh('beacon_mast_base', mastPedestalGeo, matDarkIron);
    mastPedestal.position.set(mastX, mastBaseY + 0.012 * S, mastZ);
    animGroup.add(mastPedestal);
    mastPedestalGeo.dispose();

    makeStrutBetween('beacon_mast_pole', [mastX, mastBaseY + 0.02 * S, mastZ], [mastX, mastTopY - 0.03 * S, mastZ], [0.016 * S, 0.013 * S], matSteel, {
      embed: 0.015 * S, radialSeg: 10, parent: animGroup
    });

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.72, 1)));
    const beaconCore = markNamedPart(makeMesh('beacon_strobe_core', coreGeo, matBeacon, false));
    beaconCore.position.set(mastX, mastTopY + 0.012 * S, mastZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, -0.028 * S], [L.rBeacon, -0.026 * S], [L.rBeacon, 0.018 * S], [L.rBeacon * 0.68, 0.048 * S], [0, 0.056 * S]
    ], 14);
    const beaconDome = makeMesh('beacon_fresnel_dome', domeGeo, matGlass, false);
    beaconDome.position.set(mastX, mastTopY + 0.010 * S, mastZ);
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon + 0.012 * S, 0.005 * S, 6, 14);
    const cageRing = makeMesh('beacon_guard_ring', cageRingGeo, matDarkIron);
    cageRing.rotation.x = Math.PI / 2;
    cageRing.position.set(mastX, mastTopY + 0.016 * S, mastZ);
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 6. Hinged Hollow Vaulted Waterproof Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW * 1.01, L.baseW * 0.96, L.lidH, L.baseD * 1.01, L.baseD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  const lidMesh = markNamedPart(makeMesh('locker_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Molded reinforcement ribs across vaulted lid
  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.056 * S, 0.052 * S, L.lidH + 0.012 * S, L.baseD * 1.02, L.baseD * 0.97, L.archH + 0.012 * S, {
    hollow: true, wallThickness: 0.024 * S
  }));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.30], [2, L.baseW * 0.30]]) {
    const rib = makeMesh(`lid_rib_${rIdx}`, ribGeo, matPontoon);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Cam-action stainless compression latches on front of lid
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, smooth));
  const statusLedGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const hasp = makeMesh(`lid_latch_hasp_${sx > 0 ? 'l' : 'r'}`, haspGeo, matSteel);
    hasp.position.set(sx * latchOffsetX, -0.008 * S, L.baseD + 0.018 * S);
    lidOffset.add(hasp);
  }
  const sealLed = makeMesh('lid_seal_indicator', statusLedGeo, matBeacon, false);
  sealLed.position.set(0, L.lidH * 0.52, L.baseD + 0.012 * S);
  lidOffset.add(sealLed);
  haspGeo.dispose(); statusLedGeo.dispose();

  // Recessed-grip top carry handle
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.026 * S, 0.032 * S, 0.010 * S, 1, smooth));
  const handleTop = markNamedPart(makeMesh('lid_carry_handle', handleBarGeo, matDarkIron));
  handleTop.position.set(0, L.lidH + L.archH + 0.036 * S, L.baseD * 0.5);
  lidOffset.add(handleTop);
  handleBarGeo.dispose();
  for (const sx of [-1, 1]) {
    makeStrutBetween(`lid_handle_post_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.098 * S, L.lidH + L.archH - 0.010 * S, L.baseD * 0.5],
      [sx * 0.098 * S, L.lidH + L.archH + 0.036 * S, L.baseD * 0.5],
      0.013 * S, matSteel, { embed: 0.010 * S, radialSeg: 8, parent: lidOffset }
    );
  }

  // 7. Canvas Decals (IP68 Stencil, Circular Pressure Gauge & Lid Marine ID)
  const matStencilDecal = makeCanvasDecal('mat_locker_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IP68 · BUOYANT', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('locker_front_stencil', baseMesh, matStencilDecal, [0.28 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.075 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matGaugeDecal = makeCanvasDecal('mat_valve_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#192028';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2ED8A3';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.38, Math.PI * 0.8, Math.PI * 2.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.22, cy - h * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + h * 0.24, w * 0.55);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.15 });

  mountSurfaceDecal('valve_gauge_face', valveBezel, matGaugeDecal, [L.rValve * 1.62, L.rValve * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matLidDecal = makeCanvasDecal('mat_lid_rescue_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2C14E';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(14 + i * 62, 12, 32, h - 24);
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRY-LOCK 04', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.15 });

  mountSurfaceDecal('lid_top_rescue_plate', lidMesh, matLidDecal, [0.24 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [0, -0.14 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.05 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.pontoonX, L.pontoonY + L.rPontoon + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_locker_hull',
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