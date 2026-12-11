// Asset: two_wheel_desert_cart | Pack: vehicle_pack | OpenPoly3D V1.0 Recipe
// Two-wheel sun-baked desert merchant cart with spoked iron-rimmed wheels, drop tailgate, optional canopy & brass lantern.
// Rig: wheeled_vehicle (chassis_pivot -> wheel_l/r_pivot, tailgate_pivot, lantern_pivot).

export const meta = {
  id: 'two_wheel_desert_cart',
  name: 'Two-Wheel Desert Cart',
  pack: 'vehicle_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16A_wheeled_aircraft',
  rigClass: 'wheeled_vehicle',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['driveable_vehicle', 'cargo_carrier', 'openable_tailgate', 'customizable_colorway'],
  sceneTags: ['desert', 'cart', 'wagon', 'caravan', 'merchant', 'two_wheel', 'vehicle'],
  region: ['desert', 'bazaar'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    driver_seat: 'Front wooden bench seat for a caravan merchant driver',
    cargo_slot_1: 'Left rear bed slot for crates, jars, or trade packs',
    cargo_slot_2: 'Right rear bed slot for crates, jars, or trade packs',
    hitch_front: 'Front shaft yoke anchor for draft animal harness or reins'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunbaked_caravan',
      options: ['sunbaked_caravan', 'oasis_merchant', 'nomad_ironwood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bedLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.20,
      step: 0.05
    },
    hasCanopy: {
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
      step: 0.2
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunbaked Caravan Cart',
      values: { colorway: 'sunbaked_caravan', accentColor: '', bedLength: 1.85, hasCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nomad Handcart',
      values: { colorway: 'nomad_ironwood', accentColor: '', bedLength: 1.55, hasCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.9 }
    },
    grand_max: {
      label: 'Grand Oasis Wagon Open',
      values: { colorway: 'oasis_merchant', accentColor: '', bedLength: 2.20, hasCanopy: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Lantern Caravan',
      values: { colorway: 'nomad_ironwood', accentColor: '#FF9E2C', bedLength: 1.90, hasCanopy: true, openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Bed Bazaar Hauler',
      values: { colorway: 'oasis_merchant', accentColor: '#00E5FF', bedLength: 2.05, hasCanopy: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desert_spice_crate',
    'caravan_water_amphora',
    'brass_bazaar_lantern',
    'arid_oasis_tent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeLoftSurface, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunbaked_caravan', 'oasis_merchant', 'nomad_ironwood'], 'sunbaked_caravan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bedLength = clamp(options.bedLength, 1.55, 2.20, 1.85);
  const hasCanopy = options.hasCanopy !== undefined ? Boolean(options.hasCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, bedLength, hasCanopy, openAmount, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    sunbaked_caravan: {
      wood: '#A97444', woodDark: '#724927', iron: '#3A4048', brass: '#D4A24C',
      canopy: '#EFE1C6', trim: '#C44536', clay: '#C86D4B', leather: '#6A4226', glow: '#FF9E2C'
    },
    oasis_merchant: {
      wood: '#9A6B40', woodDark: '#5E3D22', iron: '#353C46', brass: '#E0B254',
      canopy: '#F4ECDC', trim: '#287271', clay: '#D17A54', leather: '#5C3A21', glow: '#FFB703'
    },
    nomad_ironwood: {
      wood: '#7A5436', woodDark: '#4B3220', iron: '#2C3138', brass: '#C49646',
      canopy: '#DEC9A6', trim: '#8F3B3B', clay: '#B56345', leather: '#4E311C', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunbaked_caravan;
  const glowHex = resolveHex(accentColor, pal.glow);
  const trimHex = resolveHex(accentColor, pal.trim);

  const bedW = 1.22 * S;
  const bedL = bedLength * S;
  const rWheel = 0.56 * S;
  const wheelThick = 0.095 * S;
  const bedFloorY = rWheel + 0.09 * S;
  const bedFloorThick = 0.062 * S;
  const sideWallH = 0.46 * S;
  const sideTopY = bedFloorY + sideWallH;
  const wheelTrackHalfW = bedW * 0.5 + 0.145 * S;
  const axleZ = -0.06 * S;
  const bedFrontZ = bedL * 0.5;
  const bedRearZ = -bedL * 0.5;
  const shaftLen = 1.24 * S;
  const canopyArchH = 0.90 * S;

  const L = strictLayout({
    S, bedW, bedL, rWheel, wheelThick, bedFloorY, bedFloorThick,
    sideWallH, sideTopY, wheelTrackHalfW, axleZ, bedFrontZ, bedRearZ,
    shaftLen, canopyArchH, hasCanopy
  });

  const smoothVal = roleProfile?.smoothness || 2.35;
  const weatherVal = 'subtle';

  const matWood = makeMat('mat_cart_wood', 'wood_natural', { color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: weatherVal });
  const matWoodDark = makeMat('mat_cart_wood_dark', 'wood_natural', { color: pal.woodDark, roughness: 0.72, metalness: 0.04, weathering: weatherVal });
  const matWheelWood = makeMat('mat_cart_wheel_wood', 'wood_natural', { color: pal.woodDark, roughness: 0.72, metalness: 0.03, aoAxis: 'radial_x', weathering: weatherVal });
  const matWheelIron = makeMat('mat_cart_wheel_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, aoAxis: 'radial_x' });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', { color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matCanopy = makeMat('mat_cart_canopy', 'cloth_accent', { color: pal.canopy, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold' });
  const matCanopyTrim = makeMat('mat_cart_canopy_trim', 'cloth_accent', { color: trimHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matClay = makeMat('mat_cart_clay', 'stone_mineral', { color: pal.clay, roughness: 0.78, metalness: 0.02 });
  const matLeather = makeMat('mat_cart_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather' });
  const matLanternGlass = makeMat('mat_cart_lantern_glass', 'glass_clear', {
    color: '#FFE8B6', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.50,
    side: THREE.FrontSide, depthWrite: false
  });
  const matLanternCore = makeMat('mat_cart_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_cart_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.woodDark,
      primaryColor: pal.brass,
      accentColor: trimHex
    });
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunbaked_caravan;
    const gHex = rHex(applied.accentColor, p.glow);
    const tHex = rHex(applied.accentColor, p.trim);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_wood_dark) matByName.mat_cart_wood_dark.color.set(p.woodDark);
    if (matByName.mat_cart_wheel_wood) matByName.mat_cart_wheel_wood.color.set(p.woodDark);
    if (matByName.mat_cart_wheel_iron) matByName.mat_cart_wheel_iron.color.set(p.iron);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_canopy) matByName.mat_cart_canopy.color.set(p.canopy);
    if (matByName.mat_cart_canopy_trim) matByName.mat_cart_canopy_trim.color.set(tHex);
    if (matByName.mat_cart_clay) matByName.mat_cart_clay.color.set(p.clay);
    if (matByName.mat_cart_leather) matByName.mat_cart_leather.color.set(p.leather);
    if (matByName.mat_cart_lantern_core) {
      matByName.mat_cart_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_cart_lantern_core, gHex, 0.25);
      setNightEmissive(matByName.mat_cart_lantern_core, gHex, 1.65);
    }
  });

  const chassisPivot = markNamedPart(mountPivotAtLocal('chassis_pivot', animGroup, [0, 0, 0], {
    role: 'vehicle_chassis',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-8, 8], z: [-6, 6] }
  }));

  // ---- 1. Undercarriage, Axle Beam, Stringers & Front Rest Stand ----
  const axleBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelTrackHalfW * 2 - 0.10 * S, 0.095 * S, 0.095 * S, 0.016 * S, 2, smoothVal));
  const axleBeam = markNamedPart(makeMesh('cart_axle_beam', axleBeamGeo, matWoodDark));
  axleBeam.position.set(0, L.rWheel, L.axleZ);
  chassisPivot.add(axleBeam);
  axleBeamGeo.dispose();

  makeStrutBetween('cart_axle_spindle', [-L.wheelTrackHalfW - 0.06 * S, L.rWheel, L.axleZ], [L.wheelTrackHalfW + 0.06 * S, L.rWheel, L.axleZ], 0.028 * S, matIron, { parent: chassisPivot });

  const stringerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.082 * S, L.bedL + 0.14 * S, 0.012 * S, 2, smoothVal));
  const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.105 * S, 0.22 * S, 0.014 * S, 2, smoothVal));
  const ironCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, 0.115 * S, 0.055 * S, 0.008 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xStr = sgn * (L.bedW * 0.5 - 0.12 * S);
    const str = makeMesh(`chassis_stringer_${tag}`, stringerGeo, matWoodDark);
    str.position.set(xStr, L.bedFloorY - L.bedFloorThick * 0.5 - 0.032 * S, 0.02 * S);
    const bol = makeMesh(`axle_bolster_${tag}`, bolsterGeo, matWoodDark);
    bol.position.set(xStr, L.rWheel + 0.048 * S, L.axleZ);
    const col = makeMesh(`axle_strap_${tag}`, ironCollarGeo, matIron);
    col.position.set(xStr, L.rWheel + 0.035 * S, L.axleZ);
    chassisPivot.add(str, bol, col);
  }
  stringerGeo.dispose(); bolsterGeo.dispose(); ironCollarGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.06 * S, 0.055 * S, 0.075 * S, 0.010 * S, 2, smoothVal));
  for (const [ci, cz] of [[1, L.bedRearZ + 0.16 * S], [2, L.axleZ], [3, L.bedFrontZ - 0.16 * S]]) {
    const cb = makeMesh(`chassis_crossbar_${ci}`, crossBeamGeo, matWoodDark);
    cb.position.set(0, L.bedFloorY - L.bedFloorThick * 0.5 - 0.032 * S, cz);
    chassisPivot.add(cb);
  }
  crossBeamGeo.dispose();

  // Front A-frame wooden rest stand reaching cleanly to y = 0
  const standTopY = L.bedFloorY - 0.04 * S;
  const standZ = L.bedFrontZ - 0.14 * S;
  const standFootZ = L.bedFrontZ + 0.10 * S;
  const standHalfX = L.bedW * 0.34;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(`rest_stand_leg_${tag}`, [sgn * standHalfX, standTopY, standZ], [sgn * (standHalfX * 0.84), 0.022 * S, standFootZ], [0.028 * S, 0.024 * S], matWoodDark, { embedA: 0.02 * S, embedB: 0.01 * S, parent: chassisPivot });
  }
  const standSkidGeo = bakeConvexEdgeHighlight(makeRoundedBox(standHalfX * 1.92, 0.044 * S, 0.072 * S, 0.010 * S, 2, smoothVal));
  const standSkid = markNamedPart(makeMesh('rest_stand_skid', standSkidGeo, matWoodDark));
  standSkid.position.set(0, 0.022 * S, standFootZ);
  chassisPivot.add(standSkid);
  standSkidGeo.dispose();

  // ---- 2. Bed Floor Planks, Headboard, Bench Seat & Slatted Sidewalls ----
  const plankCount = 5;
  const plankW = (L.bedW - 0.08 * S) / plankCount;
  const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(plankW - 0.008 * S, L.bedFloorThick, L.bedL - 0.04 * S, 0.009 * S, 1, 2.5));
  for (let i = 0; i < plankCount; i++) {
    const px = -((plankCount - 1) * 0.5 - i) * plankW;
    const plank = makeMesh(`bed_plank_${i + 1}`, plankGeo, i % 2 === 0 ? matWood : matWoodDark);
    plank.position.set(px, L.bedFloorY, 0);
    plank.rotation.z = (rand() - 0.5) * 0.018;
    chassisPivot.add(plank);
  }
  plankGeo.dispose();

  const headBoardH = L.sideWallH + 0.08 * S;
  const headBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW, headBoardH, 0.056 * S, 0.012 * S, 2, smoothVal, 0.96));
  const headBoard = markNamedPart(makeMesh('cart_headboard', headBoardGeo, matWood));
  headBoard.position.set(0, L.bedFloorY + headBoardH * 0.5 - 0.01 * S, L.bedFrontZ - 0.028 * S);
  chassisPivot.add(headBoard);
  headBoardGeo.dispose();

  mountSurfaceDecal('cart_front_crest', headBoard, matCrestDecal, [0.42 * S, 0.21 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: chassisPivot
  });

  // Front driver bench seat & leather cushion
  const benchY = L.bedFloorY + 0.24 * S;
  const benchZ = L.bedFrontZ - 0.20 * S;
  const benchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.08 * S, 0.048 * S, 0.28 * S, 0.010 * S, 2, smoothVal));
  const bench = markNamedPart(makeMesh('driver_bench', benchGeo, matWoodDark));
  bench.position.set(0, benchY, benchZ);
  const cushionGeo = makeRoundedBox(L.bedW * 0.52, 0.052 * S, 0.22 * S, 0.020 * S, 2, 2.2);
  const cushion = makeMesh('driver_cushion', cushionGeo, matLeather);
  cushion.position.set(0, benchY + 0.044 * S, benchZ);
  chassisPivot.add(bench, cushion);
  benchGeo.dispose(); cushionGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.24 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const br = makeMesh(`bench_support_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matWoodDark);
    br.position.set(sgn * (L.bedW * 0.5 - 0.11 * S), L.bedFloorY + 0.12 * S, benchZ);
    chassisPivot.add(br);
  }
  bracketGeo.dispose();

  // Slatted wooden side rails + vertical posts + iron corner brackets + rivets
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.sideWallH + 0.04 * S, 0.058 * S, 0.010 * S, 2, smoothVal));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.125 * S, L.bedL - 0.06 * S, 0.008 * S, 1, 2.5));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.046 * S, L.bedL + 0.02 * S, 0.010 * S, 2, smoothVal));
  const cornerIronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.11 * S, 0.074 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 7, 5);

  const postZs = [L.bedRearZ + 0.06 * S, 0, L.bedFrontZ - 0.06 * S];
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.bedW * 0.5 - 0.026 * S);

    for (let pi = 0; pi < postZs.length; pi++) {
      const post = makeMesh(`side_post_${tag}_${pi + 1}`, postGeo, matWoodDark);
      post.position.set(sx, L.bedFloorY + L.sideWallH * 0.5, postZs[pi]);
      chassisPivot.add(post);

      const rv = makeMesh(`side_rivet_${tag}_${pi + 1}`, rivetGeo, matBrass);
      rv.position.set(sgn * (L.bedW * 0.5 + 0.008 * S), L.sideTopY - 0.08 * S, postZs[pi]);
      chassisPivot.add(rv);
    }

    for (const [ri, ry] of [['bot', L.bedFloorY + 0.12 * S], ['mid', L.bedFloorY + 0.29 * S]]) {
      const rail = makeMesh(`side_rail_${tag}_${ri}`, railGeo, matWood);
      rail.position.set(sgn * (L.bedW * 0.5 - 0.022 * S), ry, 0);
      chassisPivot.add(rail);
    }

    const cap = makeMesh(`side_cap_${tag}`, topCapGeo, matWoodDark);
    cap.position.set(sx, L.sideTopY + 0.012 * S, 0);
    chassisPivot.add(cap);

    for (const [ci, cz] of [['f', L.bedFrontZ - 0.036 * S], ['b', L.bedRearZ + 0.036 * S]]) {
      const ciMesh = makeMesh(`corner_iron_${tag}_${ci}`, cornerIronGeo, matIron);
      ciMesh.position.set(sx, L.bedFloorY + 0.06 * S, cz);
      chassisPivot.add(ciMesh);
    }
  }
  postGeo.dispose(); railGeo.dispose(); topCapGeo.dispose(); cornerIronGeo.dispose(); rivetGeo.dispose();

  // ---- 3. Front Pulling Shafts & Draft Yoke ----
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.010 * S, 7, 12);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xBase = sgn * (L.bedW * 0.5 - 0.12 * S);
    const xTip = sgn * (L.bedW * 0.34);
    const shaftPts = [
      [xBase, L.bedFloorY - 0.04 * S, L.bedFrontZ - 0.22 * S],
      [xBase * 0.94, L.bedFloorY + 0.01 * S, L.bedFrontZ + L.shaftLen * 0.35],
      [xTip * 1.04, L.bedFloorY + 0.07 * S, L.bedFrontZ + L.shaftLen * 0.72],
      [xTip, L.bedFloorY + 0.09 * S, L.bedFrontZ + L.shaftLen]
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.038 * S, 0.035 * S, 0.030 * S, 0.024 * S], 14, 8);
    const shaft = markNamedPart(makeMesh(`pull_shaft_${tag}`, shaftGeo, matWoodDark));
    chassisPivot.add(shaft);
    shaftGeo.dispose();

    const ring = makeMesh(`harness_ring_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(xTip, L.bedFloorY + 0.09 * S, L.bedFrontZ + L.shaftLen + 0.018 * S);
    chassisPivot.add(ring);
  }
  ringGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW * 0.82, 0.052 * S, 0.068 * S, 0.012 * S, 2, smoothVal));
  const yoke = markNamedPart(makeMesh('shaft_cross_yoke', yokeGeo, matWood));
  yoke.position.set(0, L.bedFloorY + 0.038 * S, L.bedFrontZ + L.shaftLen * 0.44);
  chassisPivot.add(yoke);
  yokeGeo.dispose();

  // ---- 4. Two Spoked Wooden Wheels with Forged Iron Tires (wheel_l_pivot / wheel_r_pivot) ----
  const rHub = 0.088 * S;
  const rFelloeIn = L.rWheel - 0.076 * S;
  const rFelloeOut = L.rWheel - 0.018 * S;
  const halfW = L.wheelThick * 0.5;

  const hubGeo = makeLatheProfile([
    [0, -0.095 * S], [0.056 * S, -0.095 * S], [rHub, -0.052 * S],
    [rHub, 0.052 * S], [0.056 * S, 0.095 * S], [0, 0.095 * S]
  ], 14);
  hubGeo.rotateZ(Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.032 * S], [0.036 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  hubCapGeo.rotateZ(-Math.PI * 0.5);

  const felloeGeo = makeLatheProfile([
    [rFelloeIn, -halfW * 0.88], [rFelloeOut, -halfW * 0.88],
    [rFelloeOut, halfW * 0.88], [rFelloeIn, halfW * 0.88],
    [rFelloeIn, -halfW * 0.88]
  ], 24);
  felloeGeo.rotateZ(Math.PI * 0.5);

  const tireGeo = makeLatheProfile([
    [rFelloeOut - 0.004 * S, -halfW], [L.rWheel, -halfW],
    [L.rWheel, halfW], [rFelloeOut - 0.004 * S, halfW],
    [rFelloeOut - 0.004 * S, -halfW]
  ], 24);
  tireGeo.rotateZ(Math.PI * 0.5);

  const spokeLen = rFelloeIn - rHub + 0.04 * S;
  const spokeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.018 * S, spokeLen * 0.5], [0.020 * S, spokeLen], [0, spokeLen]
  ], 8);

  const spokeCount = 8;
  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, chassisPivot, [sgn * L.wheelTrackHalfW, L.rWheel, L.axleZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    wPivot.add(makeMesh(`wheel_hub_${side}`, hubGeo, matWheelWood));
    const cap = makeMesh(`wheel_hub_cap_${side}`, hubCapGeo, matWheelIron);
    cap.position.set(sgn * 0.075 * S, 0, 0);
    if (sgn < 0) cap.rotation.y = Math.PI;
    wPivot.add(cap);
    wPivot.add(makeMesh(`wheel_felloe_${side}`, felloeGeo, matWheelWood));
    wPivot.add(makeMesh(`wheel_tire_${side}`, tireGeo, matWheelIron));

    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const spoke = makeMesh(`wheel_spoke_${side}_${si + 1}`, spokeGeo, matWheelWood);
      spoke.rotation.x = ang;
      spoke.position.set(0, Math.cos(ang) * (rHub - 0.018 * S), Math.sin(ang) * (rHub - 0.018 * S));
      wPivot.add(spoke);
    }
  }
  hubGeo.dispose(); hubCapGeo.dispose(); felloeGeo.dispose(); tireGeo.dispose(); spokeGeo.dispose();

  // ---- 5. Hinged Rear Tailgate (tailgate_pivot) ----
  const tailgatePivot = markNamedPart(mountPivotAtLocal('tailgate_pivot', chassisPivot, [0, L.bedFloorY, L.bedRearZ], {
    role: 'tailgate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const tailgateOffset = makeOffsetGroup(tailgatePivot, 'tailgate_offset', { rot: [openAmount * 1.48, 0, 0] });

  const tgH = L.sideWallH - 0.02 * S;
  const tgGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bedW - 0.10 * S, tgH, 0.048 * S, 0.010 * S, 2, smoothVal));
  const tgMesh = markNamedPart(makeMesh('cart_tailgate_panel', tgGeo, matWood));
  tgMesh.position.set(0, tgH * 0.5, 0.024 * S);
  tailgateOffset.add(tgMesh);
  tgGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, tgH * 0.86, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const strap = makeMesh(`tailgate_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sgn * (L.bedW * 0.30), tgH * 0.46, -0.004 * S);
    tailgateOffset.add(strap);
  }
  strapGeo.dispose();

  mountSurfaceDecal('cart_rear_crest', tgMesh, matCrestDecal, [0.36 * S, 0.18 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: tailgateOffset
  });

  // ---- 6. Optional Arched Sun Canopy (hasCanopy structure knob) ----
  if (L.hasCanopy) {
    const bowZs = [L.bedRearZ + 0.08 * S, 0, L.bedFrontZ - 0.08 * S];
    const bowHalfW = L.bedW * 0.5 - 0.026 * S;
    const bowSegs = 12;

    for (let bi = 0; bi < bowZs.length; bi++) {
      const bz = bowZs[bi];
      const pts = [];
      for (let k = 0; k <= bowSegs; k++) {
        const th = (k / bowSegs) * Math.PI;
        pts.push([
          Math.cos(th) * bowHalfW,
          L.sideTopY - 0.015 * S + Math.sin(th) * L.canopyArchH,
          bz
        ]);
      }
      const bowGeo = makeTaperedTube(pts, 0.022 * S, 14, 7);
      chassisPivot.add(makeMesh(`canopy_bow_${bi + 1}`, bowGeo, matWoodDark));
      bowGeo.dispose();
    }

    // Longitudinal ridge & side purlins
    makeStrutBetween('canopy_ridge_pole', [0, L.sideTopY + L.canopyArchH - 0.015 * S, bowZs[0] - 0.04 * S], [0, L.sideTopY + L.canopyArchH - 0.015 * S, bowZs[2] + 0.04 * S], 0.020 * S, matWoodDark, { parent: chassisPivot });
    for (const sgn of [-1, 1]) {
      const px = sgn * bowHalfW * Math.cos(Math.PI * 0.22);
      const py = L.sideTopY - 0.015 * S + Math.sin(Math.PI * 0.22) * L.canopyArchH;
      makeStrutBetween(`canopy_purlin_${sgn > 0 ? 'l' : 'r'}`, [px, py, bowZs[0]], [px, py, bowZs[2]], 0.016 * S, matWoodDark, { parent: chassisPivot });
    }

    // Draped desert cloth shell via makeLoftSurface across Z
    const archProfile = [];
    const arcPts = 14;
    const rArchX = bowHalfW + 0.028 * S;
    const rArchY = L.canopyArchH + 0.024 * S;
    const clothThick = 0.018 * S;
    for (let k = 0; k <= arcPts; k++) {
      const th = -0.04 + (k / arcPts) * (Math.PI + 0.08);
      archProfile.push([Math.cos(th) * rArchX, Math.sin(th) * rArchY]);
    }
    for (let k = arcPts; k >= 0; k--) {
      const th = -0.04 + (k / arcPts) * (Math.PI + 0.08);
      archProfile.push([Math.cos(th) * (rArchX - clothThick), Math.sin(th) * (rArchY - clothThick)]);
    }

    const clothPath = [
      [0, L.sideTopY - 0.015 * S, bowZs[0] - 0.06 * S],
      [0, L.sideTopY - 0.032 * S, (bowZs[0] + bowZs[1]) * 0.5],
      [0, L.sideTopY - 0.015 * S, bowZs[1]],
      [0, L.sideTopY - 0.032 * S, (bowZs[1] + bowZs[2]) * 0.5],
      [0, L.sideTopY - 0.015 * S, bowZs[2] + 0.06 * S]
    ];
    const clothGeo = makeLoftSurface(clothPath, [
      { t: 0.0, profile: archProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 0.25, profile: archProfile, scaleX: 0.99, scaleY: 0.98 },
      { t: 0.5, profile: archProfile, scaleX: 1.0, scaleY: 1.0 },
      { t: 0.75, profile: archProfile, scaleX: 0.99, scaleY: 0.98 },
      { t: 1.0, profile: archProfile, scaleX: 1.0, scaleY: 1.0 }
    ], { tubularSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: false });
    chassisPivot.add(markNamedPart(makeMesh('cart_canopy_cloth', clothGeo, matCanopy)));
    clothGeo.dispose();

    // Decorative colored trim bands at front & rear canopy openings
    for (const [tTag, tz] of [['f', bowZs[2] + 0.055 * S], ['r', bowZs[0] - 0.055 * S]]) {
      const trimGeo = makeLoftSurface(
        [[0, L.sideTopY - 0.015 * S, tz - 0.045 * S], [0, L.sideTopY - 0.015 * S, tz + 0.045 * S]],
        [
          { t: 0, profile: archProfile, scaleX: 1.012, scaleY: 1.012 },
          { t: 1, profile: archProfile, scaleX: 1.012, scaleY: 1.012 }
        ],
        { tubularSeg: 4, normalHint: [1, 0, 0], binormalHint: [0, 1, 0] }
      );
      chassisPivot.add(makeMesh(`canopy_trim_${tTag}`, trimGeo, matCanopyTrim));
      trimGeo.dispose();
    }
  }

  // ---- 7. Hero Asymmetric Accents: Right-Front Brass Lantern & Left-Side Water Skin ----
  const crookPts = [
    [-L.bedW * 0.5 + 0.01 * S, L.sideTopY - 0.06 * S, L.bedFrontZ - 0.06 * S],
    [-L.bedW * 0.5 - 0.14 * S, L.sideTopY + 0.12 * S, L.bedFrontZ + 0.02 * S],
    [-L.bedW * 0.5 - 0.24 * S, L.sideTopY + 0.16 * S, L.bedFrontZ + 0.06 * S],
    [-L.bedW * 0.5 - 0.24 * S, L.sideTopY + 0.10 * S, L.bedFrontZ + 0.06 * S]
  ];
  const crookGeo = makeTaperedTube(crookPts, 0.013 * S, 10, 6);
  chassisPivot.add(makeMesh('lantern_iron_crook', crookGeo, matIron));
  crookGeo.dispose();

  const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', chassisPivot, [
    -L.bedW * 0.5 - 0.24 * S,
    L.sideTopY + 0.095 * S,
    L.bedFrontZ + 0.06 * S
  ], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-24, 24], z: [-24, 24] }
  }));

  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.025 * S, -0.012 * S], [0.088 * S, -0.055 * S], [0.075 * S, -0.072 * S], [0, -0.072 * S]
  ], 12);
  const lanternBaseGeo = makeLatheProfile([
    [0, -0.22 * S], [0.072 * S, -0.22 * S], [0.060 * S, -0.255 * S], [0, -0.268 * S]
  ], 12);
  const lanternGlassGeo = makeLatheProfile([
    [0, -0.072 * S], [0.056 * S, -0.072 * S], [0.064 * S, -0.145 * S], [0.054 * S, -0.22 * S], [0, -0.22 * S]
  ], 10);
  const lanternFlameGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 3 });

  lanternPivot.add(makeMesh('lantern_cap', lanternCapGeo, matBrass));
  lanternPivot.add(makeMesh('lantern_base', lanternBaseGeo, matBrass));
  lanternPivot.add(makeMesh('lantern_glass', lanternGlassGeo, matLanternGlass, false));
  const flameMesh = makeMesh('lantern_flame_core', lanternFlameGeo, matLanternCore, false);
  flameMesh.position.set(0, -0.155 * S, 0);
  lanternPivot.add(flameMesh);
  for (const ang of [0, Math.PI * 0.5, Math.PI, Math.PI * 1.5]) {
    const cx = Math.cos(ang) * 0.066 * S;
    const cz = Math.sin(ang) * 0.066 * S;
    makeStrutBetween(`lantern_cage_${Math.round(ang * 10)}`, [cx, -0.065 * S, cz], [cx * 0.92, -0.225 * S, cz * 0.92], 0.005 * S, matBrass, { parent: lanternPivot });
  }
  lanternCapGeo.dispose(); lanternBaseGeo.dispose(); lanternGlassGeo.dispose(); lanternFlameGeo.dispose();

  // Left-side lashed leather waterskin
  const wsX = L.bedW * 0.5 + 0.055 * S;
  const wsY = L.bedFloorY + 0.28 * S;
  const wsZ = L.bedFrontZ - 0.34 * S;
  const wsGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.58, scaleY: 1.18, scaleZ: 0.95, seed: 11 });
  const wsMesh = makeMesh('side_waterskin', wsGeo, matLeather);
  wsMesh.position.set(wsX, wsY, wsZ);
  wsMesh.rotation.z = -0.12;
  const wsNeckGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, 0.045 * S], [0, 0.045 * S]], 8);
  const wsNeck = makeMesh('side_waterskin_neck', wsNeckGeo, matWoodDark);
  wsNeck.position.set(wsX - 0.01 * S, wsY + 0.115 * S, wsZ);
  makeStrutBetween('waterskin_strap', [L.bedW * 0.5 - 0.01 * S, L.sideTopY + 0.01 * S, wsZ], [wsX, wsY + 0.11 * S, wsZ], 0.009 * S, matLeather, { parent: chassisPivot });
  chassisPivot.add(wsMesh, wsNeck);
  wsGeo.dispose(); wsNeckGeo.dispose();

  // ---- 8. Merchant Desert Cargo Inside Bed (Sum-of-Radii Spaced) ----
  const deckTopY = L.bedFloorY + L.bedFloorThick * 0.5;

  // Banded spice crate (rear-left)
  const crateW = 0.44 * S;
  const crateH = 0.34 * S;
  const crateD = 0.44 * S;
  const crateMesh = markNamedPart(makeMesh('cargo_spice_crate', makeRecessedPanel(crateW, crateH, crateD, 0.048 * S, 0.032 * S, 0.010 * S), matWood));
  crateMesh.position.set(0.24 * S, deckTopY + crateH * 0.5, L.bedRearZ + 0.36 * S);
  crateMesh.rotation.y = 0.06;
  chassisPivot.add(crateMesh);

  // Two terracotta desert amphora jars (rear-right & mid-left)
  const amphoraGeo = makeLatheProfile([
    [0, 0], [0.075 * S, 0], [0.135 * S, 0.14 * S], [0.145 * S, 0.25 * S],
    [0.055 * S, 0.36 * S], [0.068 * S, 0.42 * S], [0.052 * S, 0.42 * S], [0, 0.40 * S]
  ], 14);
  const corkGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.048 * S, 0.04 * S], [0, 0.04 * S]], 8);
  const jarPositions = [
    [-0.28 * S, L.bedRearZ + 0.32 * S, 0.03],
    [-0.18 * S, L.bedRearZ + 0.66 * S, -0.025]
  ];
  for (let ji = 0; ji < jarPositions.length; ji++) {
    const [jx, jz, jTilt] = jarPositions[ji];
    const liftY = 0.075 * S * Math.sin(Math.abs(jTilt));
    const jar = makeMesh(`cargo_amphora_${ji + 1}`, amphoraGeo, matClay);
    jar.position.set(jx, deckTopY + liftY, jz);
    jar.rotation.z = jTilt;
    const cork = makeMesh(`cargo_amphora_cork_${ji + 1}`, corkGeo, matWoodDark);
    cork.position.set(jx - Math.sin(jTilt) * 0.40 * S, deckTopY + liftY + 0.395 * S, jz);
    cork.rotation.z = jTilt;
    chassisPivot.add(jar, cork);
  }
  amphoraGeo.dispose(); corkGeo.dispose();

  // Rolled woven desert carpet + leather cinch straps resting across crate/mid-bed
  const carpetLen = 0.78 * S;
  const rCarpet = 0.095 * S;
  const carpetGeo = makeLatheProfile([
    [0, -carpetLen * 0.5], [rCarpet, -carpetLen * 0.5],
    [rCarpet, carpetLen * 0.5], [0, carpetLen * 0.5]
  ], 12);
  carpetGeo.rotateZ(Math.PI * 0.5);
  const carpet = makeMesh('cargo_rolled_carpet', carpetGeo, matCanopyTrim);
  carpet.position.set(0.16 * S, deckTopY + crateH + rCarpet - 0.01 * S, L.bedRearZ + 0.36 * S);
  carpet.rotation.y = 0.14;
  chassisPivot.add(carpet);
  carpetGeo.dispose();

  const cinchGeo = new THREE.TorusGeometry(rCarpet + 0.008 * S, 0.010 * S, 6, 14);
  cinchGeo.rotateY(Math.PI * 0.5);
  for (const cx of [-0.22 * S, 0.22 * S]) {
    const cinch = makeMesh(`carpet_strap_${cx > 0 ? 'l' : 'r'}`, cinchGeo, matLeather);
    cinch.position.set(0.16 * S + Math.cos(0.14) * cx, deckTopY + crateH + rCarpet - 0.01 * S, L.bedRearZ + 0.36 * S - Math.sin(0.14) * cx);
    cinch.rotation.y = 0.14;
    chassisPivot.add(cinch);
  }
  cinchGeo.dispose();

  // Woven grain sack near front-mid bed
  const sackGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 19 });
  const sack = makeMesh('cargo_grain_sack', sackGeo, matCanopy);
  sack.position.set(0.20 * S, deckTopY + 0.12 * S, 0.16 * S);
  chassisPivot.add(sack);
  sackGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('driver_seat', chassisPivot, [0, benchY + 0.06 * S, benchZ], [0, 0, 0], {
    accepts: ['character_driver']
  });
  addSocket('cargo_slot_1', chassisPivot, [0.22 * S, deckTopY, -0.20 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('cargo_slot_2', chassisPivot, [-0.22 * S, deckTopY, -0.20 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('hitch_front', chassisPivot, [0, L.bedFloorY + 0.09 * S, L.bedFrontZ + L.shaftLen], [0, 0, 0], {
    accepts: ['reins_anchor']
  });

  addAutoCollider(chassisPivot, {
    name: 'col_cart_body',
    type: 'box',
    parentNode: chassisPivot,
    layer: 'vehicle'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {
      wheelRadius: Number(L.rWheel.toFixed(4)),
      wheelbase: Number((L.bedFrontZ - L.axleZ).toFixed(4))
    }
  });
}