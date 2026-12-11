// Asset: rubber_tire_scrap | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Salvaged rubber tire scrap bundle with staggered tread lugs, cut tread strips, steel rim, exposed wire belts, and cinch strap.
// Rig: static_diorama | Align: bottom-only | PBR: matte vulcanized rubber vs brushed steel rim & localized night beacon.

export const meta = {
  id: 'rubber_tire_scrap',
  name: 'Rubber Tire Scrap',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'salvage_node', 'customizable_colorway'],
  sceneTags: ['scrap', 'rubber', 'tire', 'crafting', 'resource', 'industrial', 'salvage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the horizontal tire stack for placing small salvage tools or parts',
    interior_socket: 'Inner hollow cavity of the top tire for stashing loose scrap or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_asphalt',
      options: ['weathered_asphalt', 'muddy_offroad', 'red_track_slick']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tireCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasRimAndBelts: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Asphalt Salvage Bundle',
      values: { colorway: 'weathered_asphalt', accentColor: '', tireCount: 3, hasRimAndBelts: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Muddy Scrap Pair',
      values: { colorway: 'muddy_offroad', accentColor: '', tireCount: 2, hasRimAndBelts: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Track Tire Stack',
      values: { colorway: 'red_track_slick', accentColor: '', tireCount: 4, hasRimAndBelts: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Salvage Beacon Stack',
      values: { colorway: 'weathered_asphalt', accentColor: '#FF9E2C', tireCount: 3, hasRimAndBelts: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Offroad Pile',
      values: { colorway: 'muddy_offroad', accentColor: '#00E5FF', tireCount: 4, hasRimAndBelts: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'scrap_metal_pile',
    'copper_wire_spool',
    'salvaged_car_battery',
    'duct_tape_roll'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_asphalt', 'muddy_offroad', 'red_track_slick'], 'weathered_asphalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tireCount = clampInt(options.tireCount, 2, 4, 3);
  const hasRimAndBelts = options.hasRimAndBelts !== undefined ? Boolean(options.hasRimAndBelts) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tireCount, hasRimAndBelts, nightMode, scale: scaleVal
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
    weathered_asphalt: {
      rubber: '#2C3036',
      tread: '#3E444D',
      steel: '#9BA6B2',
      rust: '#664839',
      strap: '#D4A24C',
      stripe: '#8E97A3',
      beacon: '#FF9E2C'
    },
    muddy_offroad: {
      rubber: '#312C28',
      tread: '#5B4B3B',
      steel: '#858E96',
      rust: '#593C2C',
      strap: '#B86B35',
      stripe: '#C2A87E',
      beacon: '#3FB950'
    },
    red_track_slick: {
      rubber: '#24282E',
      tread: '#363C45',
      steel: '#B8C4D0',
      rust: '#444B54',
      strap: '#2F6FD6',
      stripe: '#C93B4B',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_asphalt;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rOuter = 0.34 * S;
  const rSide = 0.305 * S;
  const rBead = 0.215 * S;
  const rInner = 0.195 * S;
  const tireW = 0.215 * S;
  const halfW = tireW * 0.5;
  const stackEmbed = 0.012 * S;
  const stackStepY = tireW - stackEmbed;
  const leanRad = 1.06;
  const leanCenterY = rOuter * Math.sin(leanRad) + halfW * Math.cos(leanRad);
  const horizontalCount = tireCount >= 4 ? 3 : 2;
  const topStackY = tireW + (horizontalCount - 1) * stackStepY;

  const L = strictLayout({
    S, rOuter, rSide, rBead, rInner, tireW, halfW,
    stackEmbed, stackStepY, leanRad, leanCenterY,
    horizontalCount, topStackY, tireCount, hasRimAndBelts
  });

  const matRubber = makeMat('mat_tire_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset === 'none' ? 'subtle' : 'subtle'
  });
  const matTread = makeMat('mat_tire_tread', 'secondary_trim', {
    color: pal.tread,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matStripe = makeMat('mat_tire_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_rim', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matRust = makeMat('mat_rust_wire', 'metal_hardware', {
    color: pal.rust,
    roughness: 0.46,
    metalness: 0.50,
    hdrMetalness: 0.78
  });
  const matStrap = makeMat('mat_strap_webbing', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBeacon = makeMat('mat_salvage_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_asphalt;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_tire_rubber) matByName.mat_tire_rubber.color.set(p.rubber);
    if (matByName.mat_tire_tread) matByName.mat_tire_tread.color.set(p.tread);
    if (matByName.mat_tire_stripe) matByName.mat_tire_stripe.color.set(p.stripe);
    if (matByName.mat_steel_rim) matByName.mat_steel_rim.color.set(p.steel);
    if (matByName.mat_rust_wire) matByName.mat_rust_wire.color.set(p.rust);
    if (matByName.mat_strap_webbing) matByName.mat_strap_webbing.color.set(p.strap);
    if (matByName.mat_salvage_beacon) {
      matByName.mat_salvage_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_salvage_beacon, bHex, 0.16);
      setNightEmissive(matByName.mat_salvage_beacon, bHex, 1.35);
    }
  });

  const tireProfile = [
    [L.rBead, -L.halfW * 0.78],
    [L.rSide, -L.halfW],
    [L.rOuter * 0.985, -L.halfW * 0.86],
    [L.rOuter, -L.halfW * 0.44],
    [L.rOuter, L.halfW * 0.44],
    [L.rOuter * 0.985, L.halfW * 0.86],
    [L.rSide, L.halfW],
    [L.rBead, L.halfW * 0.78],
    [L.rInner, L.halfW * 0.52],
    [L.rInner, -L.halfW * 0.52],
    [L.rBead, -L.halfW * 0.78]
  ];
  const tireBodyGeo = makeLatheProfile(tireProfile, lodSeg(22, 14), null, 38);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.032 * S, 0.008 * S, 1, 2.5));

  const ringPts = [];
  const ringSegs = lodSeg(18, 12);
  for (let i = 0; i < ringSegs; i++) {
    const a = (i / ringSegs) * Math.PI * 2;
    ringPts.push([Math.cos(a) * (L.rBead + 0.042 * S), L.halfW + 0.002 * S, Math.sin(a) * (L.rBead + 0.042 * S)]);
  }
  const sidewallStripeGeo = makeTaperedTube(ringPts, 0.0085 * S, {
    tubularSeg: ringSegs,
    radialSeg: 6,
    closed: true,
    profile: 'd_trim',
    normalHint: [0, 1, 0]
  });

  const lugCount = 10;
  const stackOffsets = [
    { name: 'tire_base', pos: [0, L.halfW, 0], rot: [0, 0.18, 0] },
    { name: 'tire_mid', pos: [-0.048 * S, L.halfW + L.stackStepY, -0.036 * S], rot: [0.025, 0.95, -0.02] },
    { name: 'tire_top', pos: [0.036 * S, L.halfW + L.stackStepY * 2, -0.052 * S], rot: [-0.02, 1.72, 0.035] }
  ];

  for (let t = 0; t < L.horizontalCount; t++) {
    const spec = stackOffsets[t];
    const tireGrp = markNamedPart(makeGroup(spec.name));
    tireGrp.position.set(spec.pos[0], spec.pos[1], spec.pos[2]);
    tireGrp.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    animGroup.add(tireGrp);

    const body = makeMesh(`${spec.name}_body`, tireBodyGeo, matRubber);
    tireGrp.add(body);

    const stripe = makeMesh(`${spec.name}_stripe`, sidewallStripeGeo, matStripe);
    tireGrp.add(stripe);

    for (let li = 0; li < lugCount; li++) {
      const ang = (li / lugCount) * Math.PI * 2 + t * 0.25;
      const yShift = (li % 2 === 0 ? 1 : -1) * L.halfW * 0.36;
      const lug = makeMesh(`${spec.name}_lug_${li + 1}`, lugGeo, matTread);
      lug.position.set(Math.cos(ang) * (L.rOuter - 0.008 * S), yShift, Math.sin(ang) * (L.rOuter - 0.008 * S));
      lug.rotation.set(0, -ang + Math.PI * 0.5, (li % 2 === 0 ? 0.14 : -0.14));
      tireGrp.add(lug);
    }
  }

  if (L.tireCount >= 3) {
    const leanGrp = markNamedPart(makeGroup('tire_leaning'));
    leanGrp.position.set(L.rOuter * 0.96, L.leanCenterY, 0.16 * S);
    leanGrp.rotation.set(0.18, -0.58, L.leanRad);
    animGroup.add(leanGrp);

    const leanBody = makeMesh('tire_leaning_body', tireBodyGeo, matRubber);
    leanGrp.add(leanBody);

    const leanStripe = makeMesh('tire_leaning_stripe', sidewallStripeGeo, matStripe);
    leanGrp.add(leanStripe);

    for (let li = 0; li < lugCount; li++) {
      const ang = (li / lugCount) * Math.PI * 2 + 0.15;
      const yShift = (li % 2 === 0 ? 1 : -1) * L.halfW * 0.36;
      const lug = makeMesh(`tire_leaning_lug_${li + 1}`, lugGeo, matTread);
      lug.position.set(Math.cos(ang) * (L.rOuter - 0.008 * S), yShift, Math.sin(ang) * (L.rOuter - 0.008 * S));
      lug.rotation.set(0, -ang + Math.PI * 0.5, (li % 2 === 0 ? 0.14 : -0.14));
      leanGrp.add(lug);
    }
  }
  tireBodyGeo.dispose();
  lugGeo.dispose();
  sidewallStripeGeo.dispose();

  const scrapArcFrontGeo = makeTaperedTube([
    [-0.24 * S, 0.024 * S, L.rOuter + 0.04 * S],
    [-0.08 * S, 0.036 * S, L.rOuter + 0.11 * S],
    [0.09 * S, 0.028 * S, L.rOuter + 0.07 * S],
    [0.21 * S, 0.022 * S, L.rOuter - 0.03 * S]
  ], [0.056 * S, 0.068 * S, 0.062 * S, 0.046 * S], {
    tubularSeg: 14,
    radialSeg: 8,
    profile: 'rect',
    aspect: 0.30,
    normalHint: [0, 1, 0]
  });
  const scrapFront = markNamedPart(makeMesh('tread_scrap_front', scrapArcFrontGeo, matTread));
  animGroup.add(scrapFront);
  scrapArcFrontGeo.dispose();

  const scrapArcRearGeo = makeTaperedTube([
    [-0.22 * S, 0.024 * S, -L.rOuter - 0.05 * S],
    [-0.04 * S, 0.048 * S, -L.rOuter - 0.09 * S],
    [0.14 * S, 0.095 * S, -L.rOuter + 0.02 * S]
  ], [0.052 * S, 0.066 * S, 0.054 * S], {
    tubularSeg: 12,
    radialSeg: 8,
    profile: 'rect',
    aspect: 0.32,
    normalHint: [0, 1, 0]
  });
  const scrapRear = markNamedPart(makeMesh('tread_scrap_rear', scrapArcRearGeo, matRubber));
  animGroup.add(scrapRear);
  scrapArcRearGeo.dispose();

  const topSpec = stackOffsets[L.horizontalCount - 1];
  const drapedStripGeo = makeTaperedTube([
    [topSpec.pos[0] - 0.16 * S, L.topStackY - 0.06 * S, topSpec.pos[2] + 0.05 * S],
    [topSpec.pos[0] - 0.28 * S, L.topStackY + 0.018 * S, topSpec.pos[2] + 0.09 * S],
    [topSpec.pos[0] - 0.35 * S, L.topStackY - 0.09 * S, topSpec.pos[2] + 0.13 * S],
    [topSpec.pos[0] - 0.38 * S, L.topStackY - 0.22 * S, topSpec.pos[2] + 0.12 * S]
  ], [0.044 * S, 0.054 * S, 0.050 * S, 0.038 * S], {
    tubularSeg: 14,
    radialSeg: 8,
    profile: 'strap',
    aspect: 0.28,
    normalHint: [-1, 0.3, 0.4]
  });
  const drapedStrip = markNamedPart(makeMesh('tread_scrap_draped', drapedStripGeo, matTread));
  animGroup.add(drapedStrip);
  drapedStripGeo.dispose();

  const tubeCoilPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const a = t * Math.PI * 1.85 + 0.4;
    const rad = (0.14 - t * 0.045) * S;
    tubeCoilPts.push([
      -L.rOuter * 0.78 + Math.cos(a) * rad,
      0.026 * S + t * 0.048 * S,
      -0.14 * S + Math.sin(a) * rad
    ]);
  }
  const innerTubeGeo = makeTaperedTube(tubeCoilPts, 0.024 * S, {
    tubularSeg: 18,
    radialSeg: 8,
    profile: 'round'
  });
  const innerTube = markNamedPart(makeMesh('inner_tube_coil', innerTubeGeo, matRubber));
  animGroup.add(innerTube);
  innerTubeGeo.dispose();

  const strapLoopPts = [
    [-0.14 * S, 0.018 * S, 0.24 * S],
    [-0.24 * S, L.topStackY * 0.52, 0.31 * S],
    [-0.14 * S, L.topStackY + 0.014 * S, 0.18 * S],
    [-0.08 * S, L.topStackY + 0.014 * S, -0.22 * S],
    [-0.20 * S, L.topStackY * 0.48, -0.34 * S],
    [-0.14 * S, 0.018 * S, -0.22 * S]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.024 * S, {
    tubularSeg: 24,
    radialSeg: 6,
    closed: true,
    profile: 'strap',
    aspect: 0.22,
    normalHint: [-1, 0, 0]
  });
  const cinchStrap = markNamedPart(makeMesh('cinch_strap_loop', strapGeo, matStrap));
  animGroup.add(cinchStrap);
  strapGeo.dispose();

  const bucklePos = [-0.245 * S, L.topStackY * 0.56, 0.305 * S];
  const buckleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.086 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const buckleBody = markNamedPart(makeMesh('ratchet_buckle_body', buckleBodyGeo, matSteel));
  buckleBody.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
  buckleBody.rotation.set(0.08, -0.62, 0.06);
  animGroup.add(buckleBody);
  buckleBodyGeo.dispose();

  const buckleLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const buckleLever = makeMesh('ratchet_buckle_lever', buckleLeverGeo, matRust);
  buckleLever.position.set(bucklePos[0] - 0.016 * S, bucklePos[1] + 0.016 * S, bucklePos[2] + 0.018 * S);
  buckleLever.rotation.set(0.28, -0.62, 0.06);
  animGroup.add(buckleLever);
  buckleLeverGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const beaconTab = markNamedPart(makeMesh('salvage_beacon_tab', beaconGeo, matBeacon, false));
  beaconTab.position.set(bucklePos[0] - 0.012 * S, bucklePos[1] - 0.022 * S, bucklePos[2] + 0.020 * S);
  beaconTab.rotation.set(0.08, -0.62, 0.06);
  animGroup.add(beaconTab);
  beaconGeo.dispose();

  if (L.hasRimAndBelts) {
    const rimY = topSpec.pos[1];
    const rRim = L.rInner + 0.016 * S;
    const rimProfile = [
      [0, -0.055 * S],
      [0.068 * S, -0.055 * S],
      [0.082 * S, -0.022 * S],
      [rRim * 0.82, -0.036 * S],
      [rRim, -0.072 * S],
      [rRim, 0.072 * S],
      [rRim * 0.88, 0.062 * S],
      [rRim * 0.78, 0.014 * S],
      [0.076 * S, 0.028 * S],
      [0.058 * S, 0.042 * S],
      [0, 0.042 * S]
    ];
    const rimGeo = makeLatheProfile(rimProfile, lodSeg(18, 12), null, 32);
    const rimMesh = markNamedPart(makeMesh('salvaged_steel_rim', rimGeo, matSteel));
    rimMesh.position.set(topSpec.pos[0], rimY, topSpec.pos[2]);
    rimMesh.rotation.set(topSpec.rot[0], topSpec.rot[1], topSpec.rot[2]);
    animGroup.add(rimMesh);
    rimGeo.dispose();

    const lugNutGeo = new THREE.CylinderGeometry(0.013 * S, 0.014 * S, 0.022 * S, 6);
    for (let ni = 0; ni < 5; ni++) {
      const a = (ni / 5) * Math.PI * 2;
      const nut = makeMesh(`rim_lug_nut_${ni + 1}`, lugNutGeo, matRust);
      nut.position.set(
        topSpec.pos[0] + Math.cos(a) * 0.054 * S,
        rimY + 0.036 * S,
        topSpec.pos[2] + Math.sin(a) * 0.054 * S
      );
      animGroup.add(nut);
    }
    lugNutGeo.dispose();

    for (let wi = 0; wi < 3; wi++) {
      const wAng = 0.35 + wi * 0.38;
      const wirePts = [
        [topSpec.pos[0] - 0.25 * S + wi * 0.02 * S, L.topStackY - 0.04 * S, topSpec.pos[2] + 0.06 * S + wi * 0.025 * S],
        [topSpec.pos[0] - 0.33 * S, L.topStackY + (0.045 + wi * 0.018) * S, topSpec.pos[2] + 0.14 * S + Math.sin(wAng) * 0.04 * S],
        [topSpec.pos[0] - 0.29 * S + Math.cos(wAng) * 0.05 * S, L.topStackY + (0.075 + wi * 0.014) * S, topSpec.pos[2] + 0.18 * S]
      ];
      const wireGeo = makeTaperedTube(wirePts, [0.006 * S, 0.0045 * S, 0.0035 * S], {
        tubularSeg: 10,
        radialSeg: 6,
        profile: 'round'
      });
      const wire = makeMesh(`steel_belt_wire_${wi + 1}`, wireGeo, matRust);
      animGroup.add(wire);
      wireGeo.dispose();
    }
  }

  const tagPts = [
    [-0.092 * S, 0.056 * S],
    [0.092 * S, 0.056 * S],
    [0.098 * S, -0.056 * S],
    [-0.098 * S, -0.056 * S]
  ];
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tagPts, 0.014 * S, 0.003 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 1
  }));
  const tagPos = [0.08 * S, L.halfW + 0.045 * S, L.rOuter + 0.018 * S];
  const tagMesh = markNamedPart(makeMesh('salvage_stencil_tag', tagGeo, matSteel));
  tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
  tagMesh.rotation.set(-0.08, 0.24, (rand() - 0.5) * 0.06);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const tagWire = makeStrutBetween(
    'salvage_tag_wire',
    [tagPos[0], tagPos[1] + 0.046 * S, tagPos[2] - 0.004 * S],
    [tagPos[0] - 0.02 * S, L.tireW - 0.01 * S, L.rOuter - 0.025 * S],
    0.005 * S,
    matRust,
    { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
  );
  animGroup.add(tagWire);

  const matTagDecal = makeCanvasDecal('mat_salvage_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 22, w - 16, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RUB-SCRAP', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('GRADE IV', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('salvage_tag_stencil', tagMesh, matTagDecal, [0.165 * S, 0.095 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [topSpec.pos[0], L.topStackY, topSpec.pos[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [topSpec.pos[0], topSpec.pos[1], topSpec.pos[2]], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rubber_tire_scrap',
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