// Asset: yellow_wringer_bucket | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Commercial mop wringer bucket with swivel casters, hinged press lever, caution decals & optional mop caddy.

export const meta = {
  id: 'yellow_wringer_bucket',
  name: 'Yellow Wringer Bucket',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'wheeled_prop', 'customizable_colorway'],
  sceneTags: ['janitor', 'cleaning', 'wringer', 'bucket', 'caution', 'wet_floor', 'prop', 'commercial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bucket basin for resting mop heads, sponges, or cleaning supplies',
    top_stack: 'Inside wringer hopper for docking a wet mop head during wringing',
    slot_1: 'Side rim utility mount for snapping a mop handle or spray bottle caddy'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_yellow',
      options: ['safety_yellow', 'clinical_blue', 'hazard_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bucketWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.46,
      min: 0.38,
      max: 0.58,
      step: 0.02
    },
    hasMopAndTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
      label: 'Safety Yellow Janitor Cart',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.46, hasMopAndTray: true, pressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Bucket',
      values: { colorway: 'clinical_blue', accentColor: '', bucketWidth: 0.38, hasMopAndTray: false, pressAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy-Duty Jumbo Wringer',
      values: { colorway: 'safety_yellow', accentColor: '', bucketWidth: 0.58, hasMopAndTray: true, pressAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Hazard Unit',
      values: { colorway: 'hazard_red', accentColor: '#FF9E2C', bucketWidth: 0.48, hasMopAndTray: true, pressAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Basin Press',
      values: { colorway: 'clinical_blue', accentColor: '#00E5FF', bucketWidth: 0.52, hasMopAndTray: false, pressAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wet_floor_a_frame_sign',
    'janitor_utility_cart',
    'push_broom_stand',
    'industrial_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_yellow', 'clinical_blue', 'hazard_red'], 'safety_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bucketWidth = clamp(options.bucketWidth, 0.38, 0.58, 0.46);
  const hasMopAndTray = options.hasMopAndTray !== undefined ? Boolean(options.hasMopAndTray) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bucketWidth, hasMopAndTray, pressAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    safety_yellow: { primary: '#F2BE22', trim: '#2E343D', rubber: '#1F242B', steel: '#C4D0DC', iron: '#3A424E', water: '#6ED4F0', accent: '#FF9E2C', bottle: '#35A7FF' },
    clinical_blue: { primary: '#2E86DE', trim: '#2A3340', rubber: '#1D232A', steel: '#CCD6E0', iron: '#3E4856', water: '#7AE2F5', accent: '#00E5FF', bottle: '#4CD97B' },
    hazard_red:    { primary: '#D63A3A', trim: '#2A2E35', rubber: '#1C2026', steel: '#BFCAD6', iron: '#383E48', water: '#78C8E0', accent: '#FF9E2C', bottle: '#F2BE22' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_yellow;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const rWheel = 0.032 * S;
  const casterH = 0.088 * S;
  const baseW = bucketWidth * S;
  const baseH = 0.37 * S;
  const baseD = 0.54 * S;
  const rimY = casterH + baseH;
  const wringerW = baseW - 0.024 * S;
  const wringerH = 0.27 * S;
  const wringerD = baseD * 0.46;
  const wringerZ = -baseD * 0.5 + wringerD * 0.5 + 0.012 * S;
  const leverPivotX = wringerW * 0.5 + 0.018 * S;
  const leverPivotY = rimY + wringerH * 0.48;
  const leverPivotZ = wringerZ;
  const rPole = 0.014 * S;

  const L = strictLayout({
    S, rWheel, casterH, baseW, baseH, baseD, rimY,
    wringerW, wringerH, wringerD, wringerZ,
    leverPivotX, leverPivotY, leverPivotZ, rPole,
    hasMopAndTray
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matPlastic = makeMat('mat_bucket_plastic', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_dark_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.06
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_chrome_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWater = makeMat('mat_water_basin', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  const matCotton = makeMat('mat_mop_cotton', 'cloth_accent', {
    color: '#EAE4D5', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_mop_wood', 'wood_natural', {
    color: '#B07D4B', roughness: 0.72, metalness: 0.02
  });
  const matBottle = makeMat('mat_spray_bottle', 'cloth_accent', {
    color: pal.bottle, roughness: 0.38, metalness: 0.04
  });
  const matBeacon = makeMat('mat_safety_beacon', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.15,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_yellow;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bucket_plastic) matByName.mat_bucket_plastic.color.set(p.primary);
    if (matByName.mat_dark_trim) matByName.mat_dark_trim.color.set(p.trim);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_chrome_steel) matByName.mat_chrome_steel.color.set(p.steel);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_water_basin) matByName.mat_water_basin.color.set(p.water);
    if (matByName.mat_spray_bottle) matByName.mat_spray_bottle.color.set(p.bottle);
    if (matByName.mat_safety_beacon) {
      matByName.mat_safety_beacon.color.set(aHex);
      setDayEmissive(matByName.mat_safety_beacon, aHex, 0.16);
      setNightEmissive(matByName.mat_safety_beacon, aHex, 1.45);
    }
  });

  // --- Primary Mass: Hollow Bucket Basin & Lower Bumper Plinth ---
  const basinGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.032 * S, L.baseH * 0.80, 0.015 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('bucket_basin', basinGeo, matPlastic));
  basinMesh.position.set(0, L.casterH + L.baseH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, 0.044 * S, L.baseD + 0.022 * S, 0.014 * S, 2, smoothVal));
  const bumperMesh = markNamedPart(makeMesh('bucket_bumper_base', bumperGeo, matTrim));
  bumperMesh.position.set(0, L.casterH + 0.012 * S, 0);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Rolled Top Rim Collar (4 perimeter rails proud of basin walls)
  const rimSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.028 * S, L.baseD + 0.032 * S, 0.010 * S, 2, smoothVal));
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`bucket_rim_${sTag}`, rimSideGeo, matPlastic);
    rail.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.rimY - 0.008 * S, 0);
    animGroup.add(rail);
  }
  rimSideGeo.dispose();

  const rimFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.036 * S, 0.028 * S, 0.036 * S, 0.010 * S, 2, smoothVal));
  const rimFront = makeMesh('bucket_rim_front', rimFrontGeo, matPlastic);
  rimFront.position.set(0, L.rimY - 0.008 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(rimFront);
  const rimRear = makeMesh('bucket_rim_rear', rimFrontGeo, matPlastic);
  rimRear.position.set(0, L.rimY - 0.008 * S, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rimRear);
  rimFrontGeo.dispose();

  // Front Anti-Splash Wave-Brake Baffle Rib inside basin
  const baffleGeo = makeRoundedBox(L.baseW - 0.08 * S, 0.08 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  const baffle = makeMesh('bucket_splash_baffle', baffleGeo, matPlastic);
  baffle.position.set(0, L.casterH + L.baseH * 0.42, L.baseD * 0.14);
  animGroup.add(baffle);
  baffleGeo.dispose();

  // Interior Soapy Water Surface & Foam Bubbles
  const waterGeo = makeRoundedBox(L.baseW - 0.074 * S, 0.024 * S, L.baseD - 0.074 * S, 0.008 * S, 1, 2.0);
  const waterMesh = markNamedPart(makeMesh('bucket_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.casterH + L.baseH * 0.56, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const foamGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.2, scaleX: 1.4, scaleY: 0.42, scaleZ: 1.1, seed: 11 });
  for (const [fi, fx, fz] of [[1, -0.09, 0.12], [2, 0.10, 0.16], [3, -0.02, 0.04]]) {
    const foam = makeMesh(`water_foam_${fi}`, foamGeo, matCotton, false);
    foam.position.set(fx * S, L.casterH + L.baseH * 0.59, fz * S);
    animGroup.add(foam);
  }
  foamGeo.dispose();

  // --- 4 Swivel Caster Wheels (Zero Floating, Grounded at y = 0) ---
  const wheelLathe = makeLatheProfile([
    [0, -0.013 * S], [L.rWheel * 0.85, -0.013 * S], [L.rWheel, -0.008 * S],
    [L.rWheel, 0.008 * S], [L.rWheel * 0.85, 0.013 * S], [0, 0.013 * S]
  ], 16, null, 45);
  const hubGeo = makeLatheProfile([
    [0, -0.015 * S], [L.rWheel * 0.46, -0.015 * S], [L.rWheel * 0.46, 0.015 * S], [0, 0.015 * S]
  ], 12, null, 45);
  const padGeo = makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.008 * S, 1, 2.4);

  const cxOff = L.baseW * 0.5 - 0.048 * S;
  const czOff = L.baseD * 0.5 - 0.052 * S;
  for (const [xTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const cx = sx * cxOff;
      const cz = sz * czOff;
      const pad = makeMesh(`caster_pad_${xTag}_${zTag}`, padGeo, matIron);
      pad.position.set(cx, L.casterH - 0.006 * S, cz);
      animGroup.add(pad);

      // Twin fork struts from pad down to wheel axle
      makeStrutBetween(`caster_fork_in_${xTag}_${zTag}`, [cx - 0.018 * S, L.casterH - 0.006 * S, cz], [cx - 0.018 * S, L.rWheel, cz - 0.006 * S], 0.007 * S, matIron, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
      makeStrutBetween(`caster_fork_out_${xTag}_${zTag}`, [cx + 0.018 * S, L.casterH - 0.006 * S, cz], [cx + 0.018 * S, L.rWheel, cz - 0.006 * S], 0.007 * S, matIron, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });
      makeStrutBetween(`caster_axle_${xTag}_${zTag}`, [cx - 0.022 * S, L.rWheel, cz - 0.006 * S], [cx + 0.022 * S, L.rWheel, cz - 0.006 * S], 0.006 * S, matSteel, { embed: 0.004 * S, radialSeg: 8, parent: animGroup });

      const wheel = makeMesh(`caster_wheel_${xTag}_${zTag}`, wheelLathe, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz - 0.006 * S);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${xTag}_${zTag}`, hubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz - 0.006 * S);
      animGroup.add(hub);
    }
  }
  wheelLathe.dispose(); hubGeo.dispose(); padGeo.dispose();

  // --- Side-Press Wringer Housing (Hollow Hopper on Rear Rim) ---
  const wringerGeo = makeRecessedPanel(L.wringerW, L.wringerH, L.wringerD, 0.028 * S, L.wringerH * 0.78, 0.014 * S, { upAxis: '+y' });
  const wringerMesh = markNamedPart(makeMesh('wringer_housing', wringerGeo, matPlastic));
  wringerMesh.position.set(0, L.rimY + L.wringerH * 0.44, L.wringerZ);
  animGroup.add(wringerMesh);
  wringerGeo.dispose();

  // Wringer Front Drain Grille Slats & Rear Structural Gussets (Back-3/4 Detail)
  const slatGeo = makeRoundedBox(L.wringerW * 0.72, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`wringer_drain_slat_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.rimY + (0.045 + i * 0.048) * S, L.wringerZ + L.wringerD * 0.5 + 0.004 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.wringerH * 0.78, 0.028 * S, 0.008 * S, 1, 2.4));
  for (const [gTag, gx] of [['l', L.wringerW * 0.30], ['r', -L.wringerW * 0.30]]) {
    const gusset = makeMesh(`wringer_rear_gusset_${gTag}`, gussetGeo, matTrim);
    gusset.position.set(gx, L.rimY + L.wringerH * 0.34, L.wringerZ - L.wringerD * 0.5 - 0.006 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Localized Reflective / Night Safety Beacon Strip on Wringer Upper Rear Collar
  const beaconGeo = makeRoundedBox(L.wringerW * 0.56, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  const beaconStrip = markNamedPart(makeMesh('wringer_beacon_strip', beaconGeo, matBeacon, false));
  beaconStrip.position.set(0, L.rimY + L.wringerH * 0.80, L.wringerZ - L.wringerD * 0.5 - 0.005 * S);
  animGroup.add(beaconStrip);
  beaconGeo.dispose();

  // --- Articulated Wringer Press Lever (Primary Hinge Joint) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverPivotX, L.leverPivotY, L.leverPivotZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [pressAmount * 1.15, 0, 0] });

  const hubBossGeo = makeLatheProfile([
    [0, -0.026 * S], [0.034 * S, -0.026 * S], [0.038 * S, -0.016 * S],
    [0.038 * S, 0.016 * S], [0.034 * S, 0.026 * S], [0, 0.026 * S]
  ], 14, null, 45);
  const hubBoss = makeMesh('lever_hub_boss', hubBossGeo, matIron);
  hubBoss.rotation.z = Math.PI * 0.5;
  hubBoss.position.set(-0.004 * S, 0, 0);
  leverOffset.add(hubBoss);
  hubBossGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.010 * S, 0, 0],
    [0.026 * S, 0.14 * S, 0.02 * S],
    [0.028 * S, 0.30 * S, 0.04 * S],
    [0.026 * S, 0.42 * S, 0.05 * S]
  ], [0.014 * S, 0.013 * S, 0.012 * S, 0.012 * S], 14, 10, { capEnds: true });
  const leverArm = markNamedPart(makeMesh('wringer_lever_arm', leverArmGeo, matSteel));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0.006 * S], [0.023 * S, 0.025 * S],
    [0.024 * S, 0.115 * S], [0.021 * S, 0.135 * S], [0, 0.142 * S]
  ], 14, null, 45);
  const leverGrip = markNamedPart(makeMesh('wringer_lever_grip', gripGeo, matRubber));
  leverGrip.position.set(0.026 * S, 0.38 * S, 0.048 * S);
  leverGrip.rotation.x = 0.09;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const gripCapGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
  const leverCap = makeMesh('wringer_lever_cap', gripCapGeo, matBeacon, false);
  leverCap.position.set(0.026 * S, 0.525 * S, 0.062 * S);
  leverOffset.add(leverCap);
  gripCapGeo.dispose();

  // Internal Articulated Wringer Press Jaw (Synced with pressAmount)
  const jawPivot = markNamedPart(mountPivotAtLocal('press_jaw_pivot', animGroup, [0, L.rimY + 0.055 * S, L.wringerZ - L.wringerD * 0.28], {
    role: 'press_jaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 38] },
    defaultOpenRatio: pressAmount
  }));
  const jawOffset = makeOffsetGroup(jawPivot, 'press_jaw_offset', { rot: [pressAmount * 0.55, 0, 0] });
  const jawGeo = makeRoundedBox(L.wringerW - 0.072 * S, L.wringerH * 0.68, 0.024 * S, 0.008 * S, 1, 2.4);
  const jawMesh = makeMesh('wringer_press_jaw', jawGeo, matTrim);
  jawMesh.position.set(0, L.wringerH * 0.34, 0.014 * S);
  jawOffset.add(jawMesh);
  jawGeo.dispose();

  // --- Foldable Steel Bail Handle ---
  const bailPivot = markNamedPart(mountPivotAtLocal('bail_pivot', animGroup, [0, L.rimY - 0.024 * S, 0.02 * S], {
    role: 'bail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 90] },
    defaultOpenRatio: 0
  }));
  const bailOffset = makeOffsetGroup(bailPivot, 'bail_rest_offset', { rot: [1.38, 0, 0] });

  const bailHalfW = L.baseW * 0.5 + 0.024 * S;
  const bailReach = L.baseD * 0.5 + 0.036 * S;
  const bailTubeGeo = makeTaperedTube([
    [-bailHalfW, 0, 0],
    [-bailHalfW, bailReach * 0.62, 0],
    [-bailHalfW * 0.72, bailReach, 0],
    [0, bailReach + 0.016 * S, 0],
    [bailHalfW * 0.72, bailReach, 0],
    [bailHalfW, bailReach * 0.62, 0],
    [bailHalfW, 0, 0]
  ], 0.0075 * S, 24, 8, { capEnds: true });
  const bailTube = makeMesh('bucket_bail_wire', bailTubeGeo, matSteel);
  bailOffset.add(bailTube);
  bailTubeGeo.dispose();

  const bailGripGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.009 * S, 1, 2.2);
  const bailGrip = makeMesh('bucket_bail_grip', bailGripGeo, matRubber);
  bailGrip.position.set(0, bailReach + 0.016 * S, 0);
  bailOffset.add(bailGrip);
  bailGripGeo.dispose();

  const lugGeo = makeRoundedBox(0.022 * S, 0.034 * S, 0.034 * S, 0.006 * S, 1, 2.4);
  for (const [lTag, sx] of [['l', 1], ['r', -1]]) {
    const lug = makeMesh(`bail_lug_${lTag}`, lugGeo, matTrim);
    lug.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.rimY - 0.024 * S, 0.02 * S);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // --- Caution Wet Floor & Capacity Decals ---
  const matCautionDecal = makeCanvasDecal('mat_caution_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B1E23';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 18);
    ctx2d.lineTo(w - 22, h - 68);
    ctx2d.lineTo(22, h - 68);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#F7C927';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 42);
    ctx2d.lineTo(w - 44, h - 82);
    ctx2d.lineTo(44, h - 82);
    ctx2d.closePath();
    ctx2d.fill();

    // Stylized exclamation mark inside caution triangle
    ctx2d.fillStyle = '#1B1E23';
    ctx2d.fillRect(w * 0.5 - 9, 86, 18, 58);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 160, 10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#1B1E23';
    ctx2d.fillRect(18, h - 58, w - 36, 44);
    ctx2d.fillStyle = '#F7C927';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WET FLOOR', w * 0.5, h - 36, w - 52);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.05 });

  for (const [dTag, face] of [['l', '+x'], ['r', '-x']]) {
    mountSurfaceDecal(`caution_sign_${dTag}`, basinMesh, matCautionDecal, [0.22 * S, 0.22 * S], {
      face, offsetUV: [0, -0.015 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  const matBadgeDecal = makeCanvasDecal('mat_capacity_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F7C927';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#F7C927';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('35 QT COMMERCIAL', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.08 });

  mountSurfaceDecal('front_capacity_badge', basinMesh, matBadgeDecal, [0.22 * S, 0.105 * S], {
    face: '+z', offsetUV: [0, 0.015 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- Optional Structure: Side Utility Caddy Tray, Spray Bottle & Docked Mop ---
  if (L.hasMopAndTray) {
    const caddyX = -L.baseW * 0.5 - 0.064 * S;
    const caddyY = L.rimY - 0.055 * S;
    const caddyZ = L.baseD * 0.18;
    const caddyGeo = makeRecessedPanel(0.105 * S, 0.095 * S, 0.16 * S, 0.014 * S, 0.072 * S, 0.008 * S, { upAxis: '+y' });
    const caddyMesh = markNamedPart(makeMesh('side_utility_caddy', caddyGeo, matTrim));
    caddyMesh.position.set(caddyX, caddyY, caddyZ);
    animGroup.add(caddyMesh);
    caddyGeo.dispose();

    const hookGeo = makeRoundedBox(0.058 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.2);
    for (const [hTag, hz] of [['f', caddyZ + 0.048 * S], ['b', caddyZ - 0.048 * S]]) {
      const hook = makeMesh(`caddy_hook_${hTag}`, hookGeo, matTrim);
      hook.position.set(-L.baseW * 0.5 - 0.016 * S, L.rimY + 0.006 * S, hz);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    // Stylized Spray Bottle seated inside the caddy
    const bottleGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.035 * S, 0.020 * S], [0.033 * S, 0.105 * S],
      [0.015 * S, 0.145 * S], [0.014 * S, 0.168 * S], [0, 0.168 * S]
    ], 14, null, 45);
    const bottle = makeMesh('caddy_spray_bottle', bottleGeo, matBottle);
    bottle.position.set(caddyX, caddyY - 0.024 * S, caddyZ);
    animGroup.add(bottle);
    bottleGeo.dispose();

    const nozzleGeo = makeRoundedBox(0.026 * S, 0.032 * S, 0.068 * S, 0.006 * S, 1, 2.2);
    const nozzle = makeMesh('caddy_spray_nozzle', nozzleGeo, matCotton);
    nozzle.position.set(caddyX, caddyY + 0.156 * S, caddyZ + 0.014 * S);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    // Docked Cotton String Mop clipped onto the -X wringer wall
    const clipX = -L.wringerW * 0.5 - 0.026 * S;
    const clipY = L.rimY + L.wringerH * 0.64;
    const clipGeo = makeRoundedBox(0.042 * S, 0.038 * S, 0.046 * S, 0.008 * S, 1, 2.2);
    const mopClip = makeMesh('wringer_mop_clip', clipGeo, matTrim);
    mopClip.position.set(clipX + 0.008 * S, clipY, L.wringerZ + 0.02 * S);
    animGroup.add(mopClip);
    clipGeo.dispose();

    const mopGroup = K.makeGroup('docked_mop_group');
    mopGroup.position.set(clipX - 0.004 * S, L.rimY + 0.06 * S, L.wringerZ + 0.02 * S);
    mopGroup.rotation.set(0.06, 0, 0.04);
    animGroup.add(mopGroup);

    const poleGeo = makeLatheProfile([
      [0, 0], [L.rPole, 0], [L.rPole, 0.96 * S], [0, 0.96 * S]
    ], 10, null, 45);
    const poleMesh = markNamedPart(makeMesh('mop_handle_pole', poleGeo, matWood));
    mopGroup.add(poleMesh);
    poleGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [L.rPole * 1.32, 0.006 * S], [L.rPole * 1.35, 0.075 * S], [0, 0.088 * S]
    ], 10, null, 45);
    const poleCap = makeMesh('mop_handle_cap', capGeo, matPlastic);
    poleCap.position.set(0, 0.94 * S, 0);
    mopGroup.add(poleCap);
    capGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.046 * S, 0.052 * S, 0.010 * S, 1, 2.2));
    const mopClamp = makeMesh('mop_head_clamp', clampGeo, matTrim);
    mopClamp.position.set(0, -0.012 * S, 0);
    mopGroup.add(mopClamp);
    clampGeo.dispose();

    const mopHeadGeo = makeSmoothBlob(0.068 * S, { wSeg: 12, hSeg: 9, amp: 0.14, freq: 3.6, scaleX: 1.15, scaleY: 0.92, scaleZ: 1.05, seed: 23 });
    const mopHead = markNamedPart(makeMesh('mop_cotton_head', mopHeadGeo, matCotton));
    mopHead.position.set(0, -0.085 * S, 0);
    mopGroup.add(mopHead);
    mopHeadGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.casterH + L.baseH * 0.58, L.baseD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rimY + L.wringerH * 0.72, L.wringerZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.5 - 0.06 * S, L.rimY, L.baseD * 0.18], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_wringer_bucket_body',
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