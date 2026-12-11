// Asset: plastic_river_kayak | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Rotomolded HDPE river kayak with open lofted cockpit, hinged dry hatch, retractable skeg, deck rigging, and expedition paddle.
// Rig: hinge_mechanism (lid_pivot, skeg_pivot) | Sockets: seat_point, interior_socket, slot_1, top_stack.

export const meta = {
  id: 'plastic_river_kayak',
  name: 'Plastic River Kayak',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rideable_watercraft', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'river', 'watercraft', 'adventure', 'recreation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Molded cockpit seat pan for a seated paddler',
    interior_socket: 'Inside the watertight rear dry-storage hatch cavity for gear pickups',
    slot_1: 'Forward deck bungee cargo zone for strapped dry bags or camp lanterns',
    top_stack: 'Top of the rear dry hatch lid for small waterproof accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rapid_mango',
      options: ['rapid_mango', 'glacier_cobalt', 'forest_expedition', 'rescue_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kayakLength: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.40,
      max: 3.40,
      step: 0.05
    },
    gearLoadout: {
      type: 'select',
      group: 'structure',
      default: 'expedition',
      options: ['expedition', 'paddle_only', 'stripped']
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rapid Mango Expedition',
      values: { colorway: 'rapid_mango', accentColor: '', kayakLength: 2.85, gearLoadout: 'expedition', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Whitewater Shell',
      values: { colorway: 'glacier_cobalt', accentColor: '', kayakLength: 2.40, gearLoadout: 'stripped', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Long Touring Expedition',
      values: { colorway: 'forest_expedition', accentColor: '', kayakLength: 3.40, gearLoadout: 'expedition', openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Rescue Beacon',
      values: { colorway: 'rescue_crimson', accentColor: '#00E5FF', kayakLength: 2.90, gearLoadout: 'paddle_only', openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Glacier Day Paddler',
      values: { colorway: 'glacier_cobalt', accentColor: '#FF9E2C', kayakLength: 2.65, gearLoadout: 'paddle_only', openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'waterproof_camp_lantern',
    'riverside_dry_bag_pack',
    'folding_camp_chair',
    'wooden_river_dock_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLoftSurface, makeFuselageCockpitSection, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rapid_mango', 'glacier_cobalt', 'forest_expedition', 'rescue_crimson'], 'rapid_mango');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kayakLength = clamp(options.kayakLength, 2.40, 3.40, 2.85);
  const gearLoadout = pick(options.gearLoadout, ['expedition', 'paddle_only', 'stripped'], 'expedition');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, kayakLength, gearLoadout, openAmount, nightMode, scale: scaleVal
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
    rapid_mango:       { hull: '#F28C18', trim: '#252A30', foam: '#3D444E', bag: '#2D8A7B', blade: '#FFC233', beacon: '#FF9E2C', stripe: '#FFF3D6' },
    glacier_cobalt:    { hull: '#2673D6', trim: '#1F2630', foam: '#38414C', bag: '#E86F2C', blade: '#5CC8FF', beacon: '#00E5FF', stripe: '#EBF6FF' },
    forest_expedition: { hull: '#387A4B', trim: '#262B28', foam: '#47423B', bag: '#D48A2C', blade: '#E2A83B', beacon: '#FF9E2C', stripe: '#EFE8D5' },
    rescue_crimson:    { hull: '#D13438', trim: '#22262B', foam: '#3A3E45', bag: '#F2C12E', blade: '#F7D348', beacon: '#00E5FF', stripe: '#FFF5F5' }
  };
  const pal = PALETTES[colorway] || PALETTES.rapid_mango;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const bladeHex = resolveHex(accentColor, pal.blade);

  const S = scaleVal;
  const hullL = kayakLength * S;
  const halfL = hullL * 0.5;
  const beamW = 0.72 * S;
  const halfW = beamW * 0.5;
  const deckY = 0.33 * S;
  const rearDeckY = 0.295 * S;
  const foreDeckY = 0.305 * S;
  const cockpitRearZ = -0.34 * S;
  const cockpitFrontZ = 0.48 * S;
  const cockpitMidZ = (cockpitRearZ + cockpitFrontZ) * 0.5;
  const cockpitHalfW = halfW * 0.66;
  const cockpitFloorY = 0.088 * S;
  const hatchW = 0.27 * S;
  const hatchD = 0.31 * S;
  const hatchH = 0.11 * S;
  const hatchZ = cockpitRearZ - 0.35 * S;
  const hatchTopY = rearDeckY + 0.032 * S;
  const hatchHingeZ = hatchZ - hatchD * 0.5;
  const hatchLidH = 0.034 * S;
  const hasPaddle = gearLoadout === 'expedition' || gearLoadout === 'paddle_only';
  const hasGearPack = gearLoadout === 'expedition';
  const rShaft = 0.015 * S;
  const rBungee = 0.0055 * S;
  const rRivet = 0.007 * S;
  const rBeacon = 0.036 * S;
  const rPlug = 0.014 * S;

  const L = strictLayout({
    S, hullL, halfL, beamW, halfW, deckY, rearDeckY, foreDeckY,
    cockpitRearZ, cockpitFrontZ, cockpitMidZ, cockpitHalfW, cockpitFloorY,
    hatchW, hatchD, hatchH, hatchZ, hatchTopY, hatchHingeZ, hatchLidH,
    hasPaddle, hasGearPack, rShaft, rBungee, rRivet, rBeacon, rPlug
  });

  const matHull = makeMat('mat_kayak_hull', 'primary_surface', {
    color: pal.hull,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.26,
    clearcoatRoughness: 0.34,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_kayak_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.05,
    microTexture: true,
    microKind: 'rubber'
  });
  const matFoam = makeMat('mat_kayak_foam', 'cloth_accent', {
    color: pal.foam,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matDryBag = makeMat('mat_kayak_drybag', 'cloth_accent', {
    color: pal.bag,
    roughness: 0.54,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBlade = makeMat('mat_paddle_blade', 'primary_surface', {
    color: bladeHex,
    roughness: 0.36,
    metalness: 0.05,
    clearcoat: 0.20,
    clearcoatRoughness: 0.30
  });
  const matMetal = makeMat('mat_kayak_metal', 'metal_hardware', {
    color: '#B8C4D0',
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.52,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rapid_mango;
    const bHex = rHex(applied.accentColor, p.beacon);
    const blHex = rHex(applied.accentColor, p.blade);
    if (matByName.mat_kayak_hull) matByName.mat_kayak_hull.color.set(p.hull);
    if (matByName.mat_kayak_trim) matByName.mat_kayak_trim.color.set(p.trim);
    if (matByName.mat_kayak_foam) matByName.mat_kayak_foam.color.set(p.foam);
    if (matByName.mat_kayak_drybag) matByName.mat_kayak_drybag.color.set(p.bag);
    if (matByName.mat_paddle_blade) matByName.mat_paddle_blade.color.set(blHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.16);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  // 1. Primary Rotomolded Hull (Open-Cockpit Loft along +Z)
  const hullSpecs = [
    { z: -L.halfL,               hw: 0.024 * S,      dy: 0.215 * S, fy: null,            by: 0.125 * S, cw: 0.01 * S,            closed: true,  crownY: 0.235 * S },
    { z: -L.halfL * 0.80,        hw: L.halfW * 0.52, dy: 0.268 * S, fy: null,            by: 0.068 * S, cw: L.cockpitHalfW * 0.5, closed: true,  crownY: 0.300 * S },
    { z: L.hatchZ,               hw: L.halfW * 0.80, dy: L.rearDeckY, fy: null,          by: 0.048 * S, cw: L.cockpitHalfW * 0.8, closed: true,  crownY: 0.326 * S },
    { z: L.cockpitRearZ - 0.07 * S, hw: L.halfW * 0.94, dy: 0.322 * S, fy: null,         by: 0.042 * S, cw: L.cockpitHalfW * 0.9, closed: true,  crownY: 0.348 * S },
    { z: L.cockpitRearZ,         hw: L.halfW * 0.96, dy: L.deckY,   fy: L.cockpitFloorY, by: 0.040 * S, cw: L.cockpitHalfW * 0.92, closed: false },
    { z: L.cockpitMidZ,          hw: L.halfW,        dy: 0.340 * S, fy: L.cockpitFloorY, by: 0.036 * S, cw: L.cockpitHalfW,        closed: false },
    { z: L.cockpitFrontZ,        hw: L.halfW * 0.94, dy: L.deckY,   fy: L.cockpitFloorY, by: 0.042 * S, cw: L.cockpitHalfW * 0.88, closed: false },
    { z: L.cockpitFrontZ + 0.07 * S, hw: L.halfW * 0.90, dy: 0.324 * S, fy: null,        by: 0.048 * S, cw: L.cockpitHalfW * 0.85, closed: true,  crownY: 0.355 * S },
    { z: L.halfL * 0.68,         hw: L.halfW * 0.58, dy: 0.292 * S, fy: null,            by: 0.072 * S, cw: L.cockpitHalfW * 0.5, closed: true,  crownY: 0.332 * S },
    { z: L.halfL,                hw: 0.024 * S,      dy: 0.245 * S, fy: null,            by: 0.145 * S, cw: 0.01 * S,            closed: true,  crownY: 0.268 * S }
  ];

  const hullPath = hullSpecs.map((st) => [0, 0, st.z]);
  const hullStations = hullSpecs.map((st) => ({
    t: (st.z + L.halfL) / L.hullL,
    profile: makeFuselageCockpitSection(st.hw, st.dy, st.fy, st.by, st.cw, {
      chineY: st.by + (st.dy - st.by) * 0.36,
      sillWidth: 0.055 * S,
      bellyWidthRatio: 0.64,
      closed: st.closed,
      crownY: st.crownY
    })
  }));

  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 32,
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0],
    smoothStep: true,
    smoothCapNormals: false
  });
  const hullMesh = markNamedPart(makeMesh('kayak_hull', hullGeo, matHull));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Molded Keel Skeg Strip along underside for visual crispness
  const keelPts = [
    [0, 0.118 * S, -L.halfL * 0.92],
    [0, 0.052 * S, -L.halfL * 0.55],
    [0, 0.032 * S, 0],
    [0, 0.056 * S, L.halfL * 0.55],
    [0, 0.132 * S, L.halfL * 0.92]
  ];
  const keelGeo = makeTaperedTube(keelPts, [0.010 * S, 0.016 * S, 0.018 * S, 0.016 * S, 0.010 * S], 18, 6, {
    profile: 'd_trim',
    normalHint: [0, -1, 0]
  });
  const keelMesh = makeMesh('kayak_keel_strip', keelGeo, matTrim);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  // 2. Cockpit Coaming Rim, Ergonomic Seat, Backrest, Thigh Braces & Footpegs
  const coamingPts = [];
  const coamingSegs = 24;
  const cpHalfL = (L.cockpitFrontZ - L.cockpitRearZ) * 0.5 + 0.025 * S;
  const cpRimW = L.cockpitHalfW + 0.018 * S;
  for (let i = 0; i < coamingSegs; i++) {
    const a = (i / coamingSegs) * Math.PI * 2;
    const cz = L.cockpitMidZ + Math.cos(a) * cpHalfL;
    const cx = Math.sin(a) * cpRimW * (1.0 - 0.08 * Math.max(0, Math.cos(a)));
    const cy = L.deckY + 0.026 * S + 0.012 * S * Math.cos(a);
    coamingPts.push([cx, cy, cz]);
  }
  const coamingGeo = makeTaperedTube(coamingPts, 0.024 * S, 36, 8, {
    closed: true,
    profile: 'd_trim',
    aspect: 0.72,
    normalHint: [0, 1, 0]
  });
  const coamingMesh = markNamedPart(makeMesh('cockpit_coaming_rim', coamingGeo, matTrim));
  animGroup.add(coamingMesh);
  coamingGeo.dispose();

  const seatPanGeo = makeRoundedBox(L.cockpitHalfW * 1.56, 0.044 * S, 0.34 * S, 0.016 * S, 2, 2.4);
  const seatPan = markNamedPart(makeMesh('cockpit_seat_pan', seatPanGeo, matFoam));
  seatPan.position.set(0, L.cockpitFloorY + 0.024 * S, L.cockpitRearZ + 0.21 * S);
  animGroup.add(seatPan);
  seatPanGeo.dispose();

  const seatBolsterGeo = makeRoundedBox(0.055 * S, 0.068 * S, 0.30 * S, 0.018 * S, 2, 2.4);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const bolster = makeMesh(`seat_bolster_${side}`, seatBolsterGeo, matTrim);
    bolster.position.set(sx * (L.cockpitHalfW * 0.74), L.cockpitFloorY + 0.052 * S, L.cockpitRearZ + 0.21 * S);
    animGroup.add(bolster);
  }
  seatBolsterGeo.dispose();

  const backrestGeo = makeCurvedPatch(L.cockpitHalfW * 1.48, 0.21 * S, 0.036 * S, 1.35, 0.15, { segX: 10, segY: 6, oval: 0.25 });
  const backrest = markNamedPart(makeMesh('cockpit_backrest', backrestGeo, matFoam));
  backrest.position.set(0, L.cockpitFloorY + 0.165 * S, L.cockpitRearZ + 0.055 * S);
  backrest.rotation.x = -0.18;
  animGroup.add(backrest);
  backrestGeo.dispose();

  // Thigh braces & adjustable footpegs inside cockpit
  const thighGeo = makeRoundedBox(0.046 * S, 0.036 * S, 0.18 * S, 0.012 * S, 1, 2.4);
  const footRailGeo = makeRoundedBox(0.018 * S, 0.026 * S, 0.28 * S, 0.005 * S, 1, 2.6);
  const footPedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const thigh = makeMesh(`thigh_brace_${side}`, thighGeo, matTrim);
    thigh.position.set(sx * (L.cockpitHalfW * 0.86), L.deckY - 0.012 * S, L.cockpitMidZ + 0.14 * S);
    thigh.rotation.z = sx * 0.26;
    animGroup.add(thigh);

    const rail = makeMesh(`foot_rail_${side}`, footRailGeo, matMetal);
    rail.position.set(sx * (L.cockpitHalfW * 0.78), L.cockpitFloorY + 0.092 * S, L.cockpitFrontZ - 0.06 * S);
    animGroup.add(rail);

    const pedal = makeMesh(`foot_pedal_${side}`, footPedalGeo, matTrim);
    pedal.position.set(sx * (L.cockpitHalfW * 0.62), L.cockpitFloorY + 0.092 * S, L.cockpitFrontZ - 0.02 * S);
    pedal.rotation.x = 0.16;
    animGroup.add(pedal);
  }
  thighGeo.dispose(); footRailGeo.dispose(); footPedalGeo.dispose();

  // 3. Rear Watertight Dry-Storage Hatch (hinge_mechanism: lid_pivot -> lid_open_offset)
  const hatchWellGeo = makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.024 * S, L.hatchH * 0.76, 0.008 * S, { upAxis: '+y' });
  const hatchWell = markNamedPart(makeMesh('rear_dry_hatch_well', hatchWellGeo, matTrim));
  hatchWell.position.set(0, L.hatchTopY - L.hatchH * 0.5, L.hatchZ);
  animGroup.add(hatchWell);
  hatchWellGeo.dispose();

  if (L.hasGearPack) {
    const innerPackGeo = makeSmoothBlob(0.082 * S, {
      wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 1.15, scaleY: 0.58, scaleZ: 1.25, seed: 19
    });
    const innerPack = markNamedPart(makeMesh('hatch_inner_drybag', innerPackGeo, matDryBag));
    innerPack.position.set(0, L.hatchTopY - L.hatchH * 0.42, L.hatchZ);
    animGroup.add(innerPack);
    innerPackGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchTopY, L.hatchHingeZ], {
    role: 'hatch_lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW + 0.018 * S, L.hatchLidH, L.hatchD + 0.018 * S, 0.012 * S, 2, 2.5));
  const lidMesh = markNamedPart(makeMesh('rear_hatch_lid', lidGeo, matTrim));
  lidMesh.position.set(0, L.hatchLidH * 0.5, L.hatchD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRibGeo = makeRoundedBox(L.hatchW * 0.64, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.6);
  for (const [ri, rz] of [[1, 0.30], [2, 0.52], [3, 0.74]]) {
    const rib = makeMesh(`hatch_lid_rib_${ri}`, lidRibGeo, matFoam);
    rib.position.set(0, L.hatchLidH + 0.004 * S, L.hatchD * rz);
    lidOffset.add(rib);
  }
  lidRibGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.036 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('hatch_front_latch', latchGeo, matMetal);
  latch.position.set(0, L.hatchLidH * 0.45, L.hatchD + 0.012 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 4. Retractable Stern Tracking Skeg (skeg_pivot)
  const skegPivot = markNamedPart(mountPivotAtLocal('skeg_pivot', animGroup, [0, 0.072 * S, -L.halfL * 0.76], {
    role: 'skeg_fin_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: L.hasGearPack ? 0.25 : 0.0
  }));
  const skegDeployAngle = L.hasGearPack ? -0.22 : -0.95;
  const skegOffset = makeOffsetGroup(skegPivot, 'skeg_deploy_offset', { rot: [skegDeployAngle, 0, 0] });
  const skegGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.02 * S], [0.16 * S, 0.01 * S], [0.12 * S, -0.078 * S], [0.02 * S, -0.068 * S]],
    0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const skegMesh = markNamedPart(makeMesh('stern_tracking_skeg', skegGeo, matTrim));
  skegMesh.rotation.y = Math.PI;
  skegOffset.add(skegMesh);
  skegGeo.dispose();

  // 5. Fore & Aft Bungee Deck Rigging, Pad-Eyes, Carry Toggle Handles & Drain Plug
  const padEyeGeo = makeRoundedBox(0.034 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.6);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const foreZ1 = L.cockpitFrontZ + 0.16 * S;
  const foreZ2 = Math.min(L.halfL * 0.72, foreZ1 + 0.36 * S);
  const foreX1 = L.halfW * 0.64;
  const foreX2 = L.halfW * 0.44;
  const foreY1 = L.foreDeckY + 0.032 * S;
  const foreY2 = L.foreDeckY + 0.018 * S;

  const padAnchors = [
    ['fl_a',  foreX1, foreY1, foreZ1],
    ['fr_a', -foreX1, foreY1, foreZ1],
    ['fl_b',  foreX2, foreY2, foreZ2],
    ['fr_b', -foreX2, foreY2, foreZ2]
  ];
  for (const [tag, px, py, pz] of padAnchors) {
    const pad = makeMesh(`deck_padeye_${tag}`, padEyeGeo, matTrim);
    pad.position.set(px, py, pz);
    animGroup.add(pad);
    const rv = makeMesh(`deck_rivet_${tag}`, rivetGeo, matMetal);
    rv.position.set(px, py + 0.008 * S, pz);
    animGroup.add(rv);
  }
  padEyeGeo.dispose(); rivetGeo.dispose();

  const bungeeLift = L.hasGearPack ? 0.075 * S : 0.012 * S;
  const bungeePairs = [
    [[foreX1, foreY1 + 0.006 * S, foreZ1], [-foreX2, foreY2 + 0.006 * S, foreZ2]],
    [[-foreX1, foreY1 + 0.006 * S, foreZ1], [foreX2, foreY2 + 0.006 * S, foreZ2]],
    [[foreX1, foreY1 + 0.006 * S, foreZ1], [-foreX1, foreY1 + 0.006 * S, foreZ1]],
    [[foreX2, foreY2 + 0.006 * S, foreZ2], [-foreX2, foreY2 + 0.006 * S, foreZ2]]
  ];
  for (let bi = 0; bi < bungeePairs.length; bi++) {
    const [pA, pB] = bungeePairs[bi];
    const mid = [
      (pA[0] + pB[0]) * 0.5,
      Math.max(pA[1], pB[1]) + (bi < 2 ? bungeeLift : 0.022 * S),
      (pA[2] + pB[2]) * 0.5
    ];
    const bGeo = makeTaperedTube([pA, mid, pB], L.rBungee, 12, 6);
    const bMesh = makeMesh(`fore_bungee_${bi + 1}`, bGeo, matTrim);
    animGroup.add(bMesh);
    bGeo.dispose();
  }

  // Forward expedition dry bag tucked under bungees
  if (L.hasGearPack) {
    const bagZ = (foreZ1 + foreZ2) * 0.5;
    const bagGeo = makeRoundedBox(0.24 * S, 0.105 * S, 0.30 * S, 0.042 * S, 2, 2.3);
    const bagMesh = markNamedPart(makeMesh('fore_deck_drybag', bagGeo, matDryBag));
    bagMesh.position.set(0, L.foreDeckY + 0.068 * S, bagZ);
    bagMesh.rotation.y = 0.05;
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const rollClipGeo = makeRoundedBox(0.22 * S, 0.024 * S, 0.032 * S, 0.008 * S, 1, 2.6);
    const rollClip = makeMesh('drybag_rolltop_buckle', rollClipGeo, matTrim);
    rollClip.position.set(0, L.foreDeckY + 0.088 * S, bagZ - 0.145 * S);
    animGroup.add(rollClip);
    rollClipGeo.dispose();
  }

  // Bow & Stern Ergonomic Carry Toggle Handles
  const toggleGeo = makeRoundedBox(0.115 * S, 0.028 * S, 0.028 * S, 0.010 * S, 2, 2.4);
  for (const [endTag, ez, ey] of [['bow', L.halfL, 0.258 * S], ['stern', -L.halfL, 0.228 * S]]) {
    const sgn = ez > 0 ? 1 : -1;
    const handle = markNamedPart(makeMesh(`carry_handle_${endTag}`, toggleGeo, matTrim));
    handle.position.set(0, ey + 0.010 * S, ez + sgn * 0.032 * S);
    animGroup.add(handle);
    makeStrutBetween(
      `carry_cord_${endTag}`,
      [0, ey - 0.004 * S, ez - sgn * 0.045 * S],
      [0, ey + 0.010 * S, ez + sgn * 0.032 * S],
      0.007 * S,
      matTrim,
      { embed: 0.014 * S, parent: animGroup }
    );
  }
  toggleGeo.dispose();

  // Stern Drain Plug
  const plugGeo = new THREE.CylinderGeometry(L.rPlug, L.rPlug * 0.85, 0.022 * S, 10);
  const drainPlug = makeMesh('stern_drain_plug', plugGeo, matMetal);
  drainPlug.position.set(0.045 * S, 0.252 * S, -L.halfL * 0.84);
  drainPlug.rotation.z = -0.25;
  animGroup.add(drainPlug);
  plugGeo.dispose();

  // 6. Waterproof Forward Deck LED Beacon & Compass Pod (Night-Mode Focal Accent)
  const beaconZ = L.cockpitFrontZ + 0.095 * S;
  const beaconY = L.deckY + 0.026 * S;
  const beaconBaseGeo = new THREE.CylinderGeometry(L.rBeacon * 1.18, L.rBeacon * 1.32, 0.028 * S, 14);
  const beaconBase = markNamedPart(makeMesh('deck_beacon_housing', beaconBaseGeo, matTrim));
  beaconBase.position.set(0.085 * S, beaconY, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconCoreGeo = new THREE.SphereGeometry(L.rBeacon * 0.62, 12, 10);
  const beaconCore = makeMesh('deck_beacon_led', beaconCoreGeo, matBeacon, false);
  beaconCore.position.set(0.085 * S, beaconY + 0.024 * S, beaconZ);
  animGroup.add(beaconCore);
  beaconCoreGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon * 0.96, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56);
  const beaconDome = makeMesh('deck_beacon_dome', beaconDomeGeo, matGlass, false);
  beaconDome.position.set(0.085 * S, beaconY + 0.012 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // Round Waterproof Deck Compass Housing + 256px Circular Decal
  const compassHousingGeo = new THREE.CylinderGeometry(0.042 * S, 0.048 * S, 0.024 * S, 14);
  const compassHousing = makeMesh('deck_compass_housing', compassHousingGeo, matTrim);
  compassHousing.position.set(-0.085 * S, beaconY, beaconZ);
  animGroup.add(compassHousing);
  compassHousingGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_compass_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AD4F5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF4D4D';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.58, h * 0.5);
    ctx2d.lineTo(w * 0.42, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EBF5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.86);
    ctx2d.lineTo(w * 0.58, h * 0.5);
    ctx2d.lineTo(w * 0.42, h * 0.5);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('N', w * 0.5, h * 0.30, w * 0.5);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.12 });
  mountSurfaceDecal('deck_compass_dial', compassHousing, matCompassDecal, [0.072 * S, 0.072 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 7. Side-Clipped Double-Bladed River Paddle (Asymmetric Hero Accent)
  if (L.hasPaddle) {
    const px = -(L.halfW + 0.032 * S);
    const py = L.deckY + 0.016 * S;
    const pHalfL = Math.min(L.halfL * 0.62, 0.92 * S);

    const shaftGeo = makeTaperedTube([[px, py, -pHalfL], [px, py, pHalfL]], L.rShaft, 12, 8);
    const shaftMesh = markNamedPart(makeMesh('paddle_shaft', shaftGeo, matMetal));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    const gripGeo = new THREE.CylinderGeometry(L.rShaft * 1.24, L.rShaft * 1.24, 0.22 * S, 10);
    const dripGeo = new THREE.TorusGeometry(L.rShaft * 1.48, 0.006 * S, 8, 12);
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.022 * S], [0.095 * S, -0.048 * S], [0.28 * S, -0.084 * S], [0.38 * S, -0.068 * S], [0.42 * S, 0], [0.38 * S, 0.078 * S], [0.22 * S, 0.088 * S], [0.075 * S, 0.042 * S], [0, 0.022 * S]],
      0.012 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 1 }
    ));

    for (const [bTag, sz] of [['fwd', 1], ['aft', -1]]) {
      const grip = makeMesh(`paddle_grip_${bTag}`, gripGeo, matFoam);
      grip.rotation.x = Math.PI * 0.5;
      grip.position.set(px, py, sz * 0.34 * S);
      animGroup.add(grip);

      const drip = makeMesh(`paddle_drip_ring_${bTag}`, dripGeo, matTrim);
      drip.position.set(px, py, sz * (pHalfL - 0.14 * S));
      animGroup.add(drip);

      const blade = markNamedPart(makeMesh(`paddle_blade_${bTag}`, bladeGeo, matBlade));
      blade.position.set(px, py, sz * (pHalfL - 0.02 * S));
      blade.rotation.y = sz > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      blade.rotation.z = sz > 0 ? 0.24 : -0.24;
      animGroup.add(blade);
    }
    gripGeo.dispose(); dripGeo.dispose(); bladeGeo.dispose();

    // Side Paddle Park Clips bridging shaft into starboard gunwale
    const clipGeo = makeRoundedBox(0.058 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.6);
    for (const [ci, cz] of [[1, L.cockpitRearZ + 0.12 * S], [2, L.cockpitFrontZ - 0.10 * S]]) {
      const clip = makeMesh(`paddle_park_clip_${ci}`, clipGeo, matTrim);
      clip.position.set(-(L.halfW + 0.008 * S), py - 0.006 * S, cz);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 8. Hull Side Brand Graphics (512px Canvas Decals)
  const matHullDecal = makeCanvasDecal('mat_kayak_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(14, h * 0.22, w - 28, h * 0.56);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(22, h * 0.28, w - 44, 6);
    ctx2d.fillRect(22, h * 0.68, w - 44, 6);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAPID-X // CLASS III', w * 0.5, h * 0.50, w - 64);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.06 });

  mountSurfaceDecal('hull_decal_port', hullMesh, matHullDecal, [0.56 * S, 0.12 * S], {
    face: '+x',
    offsetUV: [0.36 * S, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('hull_decal_starboard', hullMesh, matHullDecal, [0.56 * S, 0.12 * S], {
    face: '-x',
    offsetUV: [-0.36 * S, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('seat_point', animGroup, [0, L.cockpitFloorY + 0.052 * S, L.cockpitRearZ + 0.22 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('interior_socket', animGroup, [0, L.hatchTopY - L.hatchH * 0.45, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.foreDeckY + (L.hasGearPack ? 0.125 : 0.032) * S, (foreZ1 + foreZ2) * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchLidH + 0.008 * S, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(hullMesh, {
    name: 'col_kayak_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_kayak_cockpit_rim',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.deckY + 0.02 * S, L.cockpitMidZ],
    halfExtents: [L.halfW * 0.85, 0.06 * S, (L.cockpitFrontZ - L.cockpitRearZ) * 0.52],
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