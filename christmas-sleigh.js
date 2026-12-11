// Asset: christmas_sleigh | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'christmas_sleigh',
  name: 'Festive Christmas Sleigh',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_doors', 'seatable_bench', 'night_lanterns', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'sleigh', 'winter', 'santa', 'festive', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Driver bench center for seated holiday character or rider',
    interior_socket: 'Rear cargo bay floor for gift sacks, crates, or festive pickups',
    reins_anchor: 'Front harness whippletree crossbar for attaching reindeer reins',
    top_stack: 'Rear backrest crown for holiday toppers or floating status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'santa_crimson',
      options: ['santa_crimson', 'frost_royal', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sleighLength: {
      type: 'number',
      group: 'proportion',
      default: 2.45,
      min: 2.00,
      max: 3.00,
      step: 0.10
    },
    hasGiftCargo: {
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
      label: 'Santa Crimson Sleigh',
      values: { colorway: 'santa_crimson', accentColor: '', sleighLength: 2.45, hasGiftCargo: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Cutter',
      values: { colorway: 'nordic_pine', accentColor: '', sleighLength: 2.00, hasGiftCargo: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Delivery Sleigh',
      values: { colorway: 'santa_crimson', accentColor: '#FFCA3A', sleighLength: 3.00, hasGiftCargo: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Frost Sleigh',
      values: { colorway: 'frost_royal', accentColor: '#FF9E2C', sleighLength: 2.55, hasGiftCargo: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Royal Open-Door Sleigh',
      values: { colorway: 'frost_royal', accentColor: '#00E5FF', sleighLength: 2.80, hasGiftCargo: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'festive_gift_stack',
    'holiday_reindeer_mount',
    'north_pole_lantern_post',
    'decorated_christmas_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['santa_crimson', 'frost_royal', 'nordic_pine'], 'santa_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sleighLength = clamp(options.sleighLength, 2.00, 3.00, 2.45);
  const hasGiftCargo = options.hasGiftCargo !== undefined ? Boolean(options.hasGiftCargo) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sleighLength, hasGiftCargo, openAmount, nightMode, scale: scaleVal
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
    santa_crimson: {
      lacquer: '#B82535',
      wood: '#8C5830',
      brass: '#D8A446',
      iron: '#3A414A',
      velvet: '#8F1D2C',
      fur: '#F6F0E4',
      holly: '#2E6F40',
      glow: '#FF9E2C',
      giftA: '#2F6FD6',
      giftB: '#3B8C5A',
      giftC: '#FFF6E5'
    },
    frost_royal: {
      lacquer: '#23509E',
      wood: '#6B4E38',
      brass: '#C9D6E4',
      iron: '#363F4D',
      velvet: '#1C3970',
      fur: '#EEF5FB',
      holly: '#2C7564',
      glow: '#FFAE42',
      giftA: '#C93B4B',
      giftB: '#D4A24C',
      giftC: '#FFF6E5'
    },
    nordic_pine: {
      lacquer: '#265C3B',
      wood: '#946238',
      brass: '#D4A24C',
      iron: '#3C3A36',
      velvet: '#8B2635',
      fur: '#F4EDE0',
      holly: '#3B8C5A',
      glow: '#FF9E2C',
      giftA: '#C93B4B',
      giftB: '#2F6FD6',
      giftC: '#F2C97D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.santa_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyL = sleighLength * S;
  const bodyW = 1.18 * S;
  const halfW = bodyW * 0.5;
  const rRunner = 0.030 * S;
  const runnerSpanX = halfW + 0.08 * S;
  const deckY = 0.36 * S;
  const deckThick = 0.065 * S;
  const sideWallThick = 0.056 * S;
  const sillH = 0.14 * S;
  const doorFrontZ = bodyL * 0.21;
  const doorRearZ = -bodyL * 0.02;
  const dashFrontZ = bodyL * 0.43;
  const cargoRearZ = -bodyL * 0.44;
  const seatZ = -bodyL * 0.05;
  const seatTopY = deckY + 0.30 * S;
  const rearCrownY = deckY + 0.86 * S;
  const dashTopY = deckY + 0.56 * S;
  const hitchZ = bodyL * 0.50;
  const hitchY = 0.37 * S;

  const L = strictLayout({
    S, bodyL, bodyW, halfW, rRunner, runnerSpanX,
    deckY, deckThick, sideWallThick, sillH,
    doorFrontZ, doorRearZ, dashFrontZ, cargoRearZ,
    seatZ, seatTopY, rearCrownY, dashTopY, hitchZ, hitchY
  });

  const matLacquer = makeMat('mat_sleigh_lacquer', 'primary_surface', {
    color: pal.lacquer,
    roughness: 0.36,
    metalness: 0.08,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_sleigh_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sleigh_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sleigh_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_sleigh_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matFur = makeMat('mat_sleigh_fur', 'cloth_accent', {
    color: pal.fur,
    roughness: 0.90,
    metalness: 0.0
  });
  const matHolly = makeMat('mat_sleigh_holly', 'primary_surface', {
    color: pal.holly,
    roughness: 0.78,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_sleigh_glass', 'glass_clear', {
    color: '#FFF4DC',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false
  });
  const matGlow = makeMat('mat_sleigh_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGiftA = makeMat('mat_sleigh_gift_a', 'secondary_trim', { color: pal.giftA, roughness: 0.48, metalness: 0.04 });
  const matGiftB = makeMat('mat_sleigh_gift_b', 'secondary_trim', { color: pal.giftB, roughness: 0.48, metalness: 0.04 });
  const matGiftC = makeMat('mat_sleigh_gift_c', 'secondary_trim', { color: pal.giftC, roughness: 0.52, metalness: 0.02 });
  const matRibbon = makeMat('mat_sleigh_ribbon', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.santa_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sleigh_lacquer) matByName.mat_sleigh_lacquer.color.set(p.lacquer);
    if (matByName.mat_sleigh_wood) matByName.mat_sleigh_wood.color.set(p.wood);
    if (matByName.mat_sleigh_brass) matByName.mat_sleigh_brass.color.set(p.brass);
    if (matByName.mat_sleigh_iron) matByName.mat_sleigh_iron.color.set(p.iron);
    if (matByName.mat_sleigh_velvet) matByName.mat_sleigh_velvet.color.set(p.velvet);
    if (matByName.mat_sleigh_fur) matByName.mat_sleigh_fur.color.set(p.fur);
    if (matByName.mat_sleigh_holly) matByName.mat_sleigh_holly.color.set(p.holly);
    if (matByName.mat_sleigh_gift_a) matByName.mat_sleigh_gift_a.color.set(p.giftA);
    if (matByName.mat_sleigh_gift_b) matByName.mat_sleigh_gift_b.color.set(p.giftB);
    if (matByName.mat_sleigh_gift_c) matByName.mat_sleigh_gift_c.color.set(p.giftC);
    if (matByName.mat_sleigh_glow) {
      matByName.mat_sleigh_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sleigh_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_sleigh_glow, gHex, 1.65);
    }
  });

  // 1. Undercarriage & Ornate Scrolled Runners
  const runnerGroup = markNamedPart(makeGroup('sleigh_runners'));
  animGroup.add(runnerGroup);

  const stanchionZs = [-L.bodyL * 0.36, 0.0, L.bodyL * 0.31];
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rx = sx * L.runnerSpanX;
    const runnerPts = [
      [rx, L.rRunner + 0.12 * S, -L.bodyL * 0.53],
      [rx, L.rRunner + 0.03 * S, -L.bodyL * 0.48],
      [rx, L.rRunner, -L.bodyL * 0.36],
      [rx, L.rRunner, 0.0],
      [rx, L.rRunner, L.bodyL * 0.30],
      [rx, L.rRunner + 0.07 * S, L.bodyL * 0.44],
      [rx, L.rRunner + 0.24 * S, L.bodyL * 0.54],
      [rx, L.rRunner + 0.44 * S, L.bodyL * 0.57],
      [rx, L.rRunner + 0.53 * S, L.bodyL * 0.50],
      [rx, L.rRunner + 0.47 * S, L.bodyL * 0.44]
    ];
    const runnerGeo = makeTaperedTube(runnerPts, L.rRunner, {
      tubularSeg: 32, radialSeg: 10, profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
    });
    const runnerMesh = makeMesh(`sleigh_runner_${tag}`, runnerGeo, matIron);
    runnerGroup.add(runnerMesh);
    runnerGeo.dispose();

    const scrollPts = [
      [rx + sx * 0.014 * S, L.rRunner + 0.045 * S, -L.bodyL * 0.40],
      [rx + sx * 0.014 * S, L.rRunner + 0.045 * S, L.bodyL * 0.28],
      [rx + sx * 0.014 * S, L.rRunner + 0.13 * S, L.bodyL * 0.45],
      [rx + sx * 0.014 * S, L.rRunner + 0.39 * S, L.bodyL * 0.54],
      [rx + sx * 0.014 * S, L.rRunner + 0.48 * S, L.bodyL * 0.48]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.013 * S, { tubularSeg: 24, radialSeg: 8, capEnds: true });
    runnerGroup.add(makeMesh(`sleigh_runner_trim_${tag}`, scrollGeo, matBrass));
    scrollGeo.dispose();

    for (const [si, sz] of stanchionZs.entries()) {
      makeStrutBetween(
        `sleigh_stanchion_${tag}_${si + 1}`,
        [rx, L.rRunner + 0.012 * S, sz],
        [sx * (L.halfW - 0.07 * S), L.deckY, sz],
        [0.022 * S, 0.020 * S],
        matIron,
        { embed: 0.022 * S, radialSeg: 8, parent: runnerGroup }
      );
    }

    makeStrutBetween(
      `sleigh_front_brace_${tag}`,
      [rx, L.rRunner + 0.28 * S, L.bodyL * 0.53],
      [sx * (L.halfW - 0.06 * S), L.deckY + 0.16 * S, L.dashFrontZ - 0.04 * S],
      [0.016 * S, 0.015 * S],
      matBrass,
      { embed: 0.020 * S, radialSeg: 8, parent: runnerGroup }
    );
  }

  for (const [ci, sz] of stanchionZs.entries()) {
    makeStrutBetween(
      `sleigh_crossbar_${ci + 1}`,
      [-L.runnerSpanX, L.deckY - 0.11 * S, sz],
      [L.runnerSpanX, L.deckY - 0.11 * S, sz],
      0.018 * S,
      matIron,
      { embed: 0.020 * S, radialSeg: 8, parent: runnerGroup }
    );
  }

  // Front Reindeer Harness Whippletree Bar
  makeStrutBetween(
    'sleigh_hitch_bar',
    [-L.runnerSpanX - 0.03 * S, L.hitchY, L.hitchZ],
    [L.runnerSpanX + 0.03 * S, L.hitchY, L.hitchZ],
    0.020 * S,
    matBrass,
    { embed: 0.018 * S, radialSeg: 10, parent: runnerGroup }
  );
  const ringGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 14);
  for (const [ri, rx] of [[1, -0.34 * S], [2, 0.0], [3, 0.34 * S]]) {
    const ring = makeMesh(`sleigh_hitch_ring_${ri}`, ringGeo, matIron);
    ring.position.set(rx, L.hitchY, L.hitchZ + 0.034 * S);
    ring.rotation.x = Math.PI * 0.5;
    runnerGroup.add(ring);
  }
  ringGeo.dispose();

  // 2. Sleigh Deck, Swooping Hull Panels, Front Cowling & Rear Crown
  const deckGeo = makeRoundedBox(L.bodyW, L.deckThick, L.bodyL * 0.87, 0.020 * S, {
    segments: 2, smoothness: 2.35
  });
  const deckMesh = markNamedPart(makeMesh('sleigh_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.deckY, -0.005 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const slatGeo = makeRoundedBox(L.bodyW - L.sideWallThick * 2.4, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`sleigh_foot_slat_${i + 1}`, slatGeo, matBrass);
    slat.position.set(0, L.deckY + L.deckThick * 0.5 + 0.006 * S, L.doorFrontZ + (0.08 + i * 0.085) * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rearWallPts = [
    [L.cargoRearZ, L.deckY - 0.01 * S],
    [L.doorRearZ, L.deckY - 0.01 * S],
    [L.doorRearZ, L.deckY + 0.44 * S],
    [L.doorRearZ - 0.16 * S, L.deckY + 0.50 * S],
    [L.cargoRearZ + 0.30 * S, L.deckY + 0.68 * S],
    [L.cargoRearZ + 0.06 * S, L.rearCrownY],
    [L.cargoRearZ - 0.04 * S, L.rearCrownY - 0.08 * S],
    [L.cargoRearZ - 0.02 * S, L.deckY + 0.24 * S]
  ];
  const rearWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rearWallPts, L.sideWallThick, 0.011 * S, {
    axis: 'x', cornerRadius: 0.032 * S, bevelSegments: 2
  }));

  const frontCheekPts = [
    [L.doorFrontZ, L.deckY - 0.01 * S],
    [L.dashFrontZ + 0.03 * S, L.deckY - 0.01 * S],
    [L.dashFrontZ + 0.08 * S, L.deckY + 0.28 * S],
    [L.dashFrontZ + 0.02 * S, L.dashTopY],
    [L.dashFrontZ - 0.12 * S, L.dashTopY - 0.04 * S],
    [L.doorFrontZ, L.deckY + 0.44 * S]
  ];
  const frontCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frontCheekPts, L.sideWallThick, 0.011 * S, {
    axis: 'x', cornerRadius: 0.028 * S, bevelSegments: 2
  }));

  const sillLen = (L.doorFrontZ - L.doorRearZ) + 0.04 * S;
  const sillGeo = makeRoundedBox(L.sideWallThick, L.sillH, sillLen, 0.012 * S, 2, 2.35);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.halfW - L.sideWallThick * 0.5);

    const rearWall = markNamedPart(makeMesh(`sleigh_side_rear_${tag}`, rearWallGeo, matLacquer));
    rearWall.position.set(wallX, 0, 0);
    animGroup.add(rearWall);

    const frontCheek = makeMesh(`sleigh_side_front_${tag}`, frontCheekGeo, matLacquer);
    frontCheek.position.set(wallX, 0, 0);
    animGroup.add(frontCheek);

    const sill = makeMesh(`sleigh_door_sill_${tag}`, sillGeo, matLacquer);
    sill.position.set(wallX, L.deckY + L.sillH * 0.5 - 0.008 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    animGroup.add(sill);

    const stepPlate = makeMesh(
      `sleigh_step_plate_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.26 * S, 0.006 * S, 1, 2.4)),
      matBrass
    );
    stepPlate.position.set(sx * (L.halfW + 0.042 * S), L.deckY - 0.02 * S, (L.doorFrontZ + L.doorRearZ) * 0.5);
    animGroup.add(stepPlate);

    // Top Gold Rim Piping on Rear Wall
    const rimPts = [
      [wallX, L.deckY + 0.445 * S, L.doorRearZ - 0.01 * S],
      [wallX, L.deckY + 0.505 * S, L.doorRearZ - 0.16 * S],
      [wallX, L.deckY + 0.685 * S, L.cargoRearZ + 0.30 * S],
      [wallX, L.rearCrownY + 0.006 * S, L.cargoRearZ + 0.06 * S],
      [wallX, L.rearCrownY - 0.08 * S, L.cargoRearZ - 0.04 * S]
    ];
    const rimGeo = makeTaperedTube(rimPts, 0.020 * S, { tubularSeg: 20, radialSeg: 8, capEnds: true });
    animGroup.add(makeMesh(`sleigh_rim_rear_${tag}`, rimGeo, matBrass));
    rimGeo.dispose();

    // Front Cheek Gold Rim
    const frontRimPts = [
      [wallX, L.deckY + 0.445 * S, L.doorFrontZ + 0.01 * S],
      [wallX, L.dashTopY - 0.035 * S, L.dashFrontZ - 0.12 * S],
      [wallX, L.dashTopY + 0.005 * S, L.dashFrontZ + 0.02 * S]
    ];
    const frontRimGeo = makeTaperedTube(frontRimPts, 0.018 * S, { tubularSeg: 14, radialSeg: 8, capEnds: true });
    animGroup.add(makeMesh(`sleigh_rim_front_${tag}`, frontRimGeo, matBrass));
    frontRimGeo.dispose();

    // Festive Pine Garland + Jingle Bells along rear flank
    const garlandPts = [
      [sx * (L.halfW + 0.016 * S), L.deckY + 0.39 * S, L.doorRearZ - 0.05 * S],
      [sx * (L.halfW + 0.024 * S), L.deckY + 0.35 * S, (L.doorRearZ + L.cargoRearZ) * 0.5],
      [sx * (L.halfW + 0.018 * S), L.deckY + 0.52 * S, L.cargoRearZ + 0.10 * S]
    ];
    const garlandGeo = makeTaperedTube(garlandPts, 0.024 * S, { tubularSeg: 16, radialSeg: 8, capEnds: true });
    animGroup.add(makeMesh(`sleigh_garland_${tag}`, garlandGeo, matHolly));
    garlandGeo.dispose();

    const rBell = 0.026 * S;
    const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
    for (let bi = 0; bi < 3; bi++) {
      const t = (bi + 1) / 4;
      const bz = L.doorRearZ - 0.06 * S + t * (L.cargoRearZ + 0.14 * S - (L.doorRearZ - 0.06 * S));
      const by = L.deckY + 0.36 * S + t * 0.12 * S - Math.sin(t * Math.PI) * 0.05 * S;
      const bell = makeMesh(`sleigh_bell_${tag}_${bi + 1}`, bellGeo, matBrass);
      bell.position.set(sx * (L.halfW + 0.032 * S), by - 0.028 * S, bz);
      animGroup.add(bell);
    }
    bellGeo.dispose();
  }
  rearWallGeo.dispose();
  frontCheekGeo.dispose();
  sillGeo.dispose();

  // Front Curved Dashboard Panel + Recessed Crest Plaque
  const dashW = L.bodyW - L.sideWallThick * 1.6;
  const dashH = L.dashTopY - L.deckY;
  const dashGeo = makeRecessedPanel(dashW, dashH, 0.08 * S, 0.065 * S, 0.024 * S, 0.014 * S, { face: '+z' });
  const dashMesh = markNamedPart(makeMesh('sleigh_front_dash', dashGeo, matLacquer));
  dashMesh.position.set(0, L.deckY + dashH * 0.5, L.dashFrontZ + 0.01 * S);
  dashMesh.rotation.x = 0.14;
  animGroup.add(dashMesh);
  dashGeo.dispose();

  const dashRailGeo = makeTaperedTube([
    [-L.halfW + 0.02 * S, L.dashTopY + 0.008 * S, L.dashFrontZ + 0.02 * S],
    [0, L.dashTopY + 0.055 * S, L.dashFrontZ + 0.055 * S],
    [L.halfW - 0.02 * S, L.dashTopY + 0.008 * S, L.dashFrontZ + 0.02 * S]
  ], 0.020 * S, { tubularSeg: 18, radialSeg: 8, capEnds: true });
  animGroup.add(makeMesh('sleigh_dash_rail', dashRailGeo, matBrass));
  dashRailGeo.dispose();

  const frontStar = makeMesh(
    'sleigh_front_star',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0))),
    matGlow,
    false
  );
  frontStar.scale.set(1.0, 1.0, 0.42);
  frontStar.position.set(0, L.dashTopY + 0.052 * S, L.dashFrontZ + 0.072 * S);
  animGroup.add(frontStar);

  const matCrestDecal = makeCanvasDecal('mat_sleigh_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A121C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B85B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#FFF0C2';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#2E6F40';
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + sx * 150, h * 0.5, 34, 14, sx * 0.35, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D83444';
    for (const sx of [-1, 1]) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5 + sx * 130, h * 0.5, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F7D37A';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NORTH POLE', w * 0.5, h * 0.39, w - 120);
    ctx2d.fillStyle = '#FFF5DC';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('NO. 1 EXPRESS', w * 0.5, h * 0.67, w - 120);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.22, transparent: false });

  mountSurfaceDecal('sleigh_front_plaque', dashMesh, matCrestDecal, [dashW * 0.76, dashH * 0.58], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Crowned Tailboard + Back-3/4 Holiday Wreath
  const tailW = L.bodyW - L.sideWallThick * 1.5;
  const tailPts = [
    [-tailW * 0.5, L.deckY],
    [tailW * 0.5, L.deckY],
    [tailW * 0.5, L.rearCrownY - 0.08 * S],
    [tailW * 0.30, L.rearCrownY + 0.03 * S],
    [0, L.rearCrownY + 0.09 * S],
    [-tailW * 0.30, L.rearCrownY + 0.03 * S],
    [-tailW * 0.5, L.rearCrownY - 0.08 * S]
  ];
  const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(tailPts, 0.062 * S, 0.011 * S, {
    axis: 'z', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const tailMesh = markNamedPart(makeMesh('sleigh_rear_tailboard', tailGeo, matLacquer));
  tailMesh.position.set(0, 0, L.cargoRearZ + 0.025 * S);
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const rearCrownTrimGeo = makeTaperedTube([
    [-tailW * 0.48, L.rearCrownY - 0.07 * S, L.cargoRearZ + 0.025 * S],
    [-tailW * 0.28, L.rearCrownY + 0.035 * S, L.cargoRearZ + 0.025 * S],
    [0, L.rearCrownY + 0.098 * S, L.cargoRearZ + 0.025 * S],
    [tailW * 0.28, L.rearCrownY + 0.035 * S, L.cargoRearZ + 0.025 * S],
    [tailW * 0.48, L.rearCrownY - 0.07 * S, L.cargoRearZ + 0.025 * S]
  ], 0.022 * S, { tubularSeg: 22, radialSeg: 8, capEnds: true });
  animGroup.add(makeMesh('sleigh_rear_crown_trim', rearCrownTrimGeo, matBrass));
  rearCrownTrimGeo.dispose();

  // Rear Holiday Wreath + Bow (Back-3/4 Polish)
  const wreathY = L.deckY + 0.48 * S;
  const wreathZ = L.cargoRearZ - 0.026 * S;
  const wreathRing = makeMesh('sleigh_rear_wreath', new THREE.TorusGeometry(0.16 * S, 0.036 * S, 10, 20), matHolly);
  wreathRing.position.set(0, wreathY, wreathZ);
  animGroup.add(wreathRing);

  const bowRibbonGeo = makeRoundedBox(0.11 * S, 0.055 * S, 0.032 * S, 0.012 * S, 2, 2.3);
  const wreathBow = makeMesh('sleigh_rear_wreath_bow', bowRibbonGeo, matRibbon);
  wreathBow.position.set(0, wreathY - 0.15 * S, wreathZ - 0.018 * S);
  animGroup.add(wreathBow);
  bowRibbonGeo.dispose();

  const berryGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const berry = makeMesh(`sleigh_wreath_berry_${i + 1}`, berryGeo, matRibbon);
    berry.position.set(Math.cos(a) * 0.16 * S, wreathY + Math.sin(a) * 0.16 * S, wreathZ - 0.032 * S);
    animGroup.add(berry);
  }
  berryGeo.dispose();

  // 3. Hinged Side Boarding Doors (door_l_pivot, door_r_pivot)
  const doorLen = (L.doorFrontZ - L.doorRearZ) - 0.018 * S;
  const doorH = 0.295 * S;
  const doorThick = L.sideWallThick * 0.84;
  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorThick, doorH, doorLen, 0.012 * S, 2, 2.35));
  const doorTrimGeo = makeRoundedBox(doorThick + 0.012 * S, 0.030 * S, doorLen - 0.02 * S, 0.006 * S, 1, 2.4);
  const handleGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const hingeGeo = new THREE.CylinderGeometry(0.013 * S, 0.013 * S, 0.048 * S, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const doorPivot = markNamedPart(mountPivotAtLocal(
      `door_${tag}_pivot`,
      animGroup,
      [sx * (L.halfW - L.sideWallThick * 0.5), L.deckY + L.sillH, L.doorFrontZ],
      {
        role: 'door_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: sx > 0 ? [-95, 0] : [0, 95] },
        defaultOpenRatio: openAmount
      }
    ));
    const openYaw = (sx > 0 ? -1 : 1) * openAmount * 1.38;
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, openYaw, 0] });

    const leaf = makeMesh(`sleigh_door_leaf_${tag}`, doorPanelGeo, matLacquer);
    leaf.position.set(0, doorH * 0.5 + 0.004 * S, -doorLen * 0.5 - 0.008 * S);
    doorOffset.add(leaf);

    const topTrim = makeMesh(`sleigh_door_trim_${tag}`, doorTrimGeo, matBrass);
    topTrim.position.set(0, doorH + 0.004 * S, -doorLen * 0.5 - 0.008 * S);
    doorOffset.add(topTrim);

    const knob = makeMesh(`sleigh_door_knob_${tag}`, handleGeo, matBrass);
    knob.position.set(sx * (doorThick * 0.5 + 0.018 * S), doorH * 0.68, -doorLen + 0.06 * S);
    doorOffset.add(knob);

    for (const [hi, hy] of [[1, 0.06 * S], [2, doorH - 0.05 * S]]) {
      const hinge = makeMesh(`sleigh_door_hinge_${tag}_${hi}`, hingeGeo, matIron);
      hinge.position.set(sx * (doorThick * 0.5 + 0.004 * S), hy, -0.012 * S);
      doorOffset.add(hinge);
    }
  }
  doorPanelGeo.dispose();
  doorTrimGeo.dispose();
  handleGeo.dispose();
  hingeGeo.dispose();

  // 4. Plush Tufted Bench Seat & Asymmetric Lap Throw Blanket
  const seatW = L.bodyW - L.sideWallThick * 2.15;
  const seatBaseGeo = makeRoundedBox(seatW, 0.22 * S, 0.44 * S, 0.018 * S, 2, 2.35);
  const seatBase = markNamedPart(makeMesh('sleigh_seat_base', seatBaseGeo, matWood));
  seatBase.position.set(0, L.deckY + 0.13 * S, L.seatZ);
  animGroup.add(seatBase);
  seatBaseGeo.dispose();

  const cushionGeo = makeRoundedBox(seatW - 0.02 * S, 0.11 * S, 0.46 * S, 0.036 * S, 2, 2.15);
  const cushion = makeMesh('sleigh_seat_cushion', cushionGeo, matVelvet);
  cushion.position.set(0, L.seatTopY - 0.01 * S, L.seatZ + 0.02 * S);
  animGroup.add(cushion);
  cushionGeo.dispose();

  const backrestGeo = makeRoundedBox(seatW - 0.02 * S, 0.44 * S, 0.11 * S, 0.036 * S, 2, 2.15);
  const backrest = makeMesh('sleigh_seat_backrest', backrestGeo, matVelvet);
  backrest.position.set(0, L.seatTopY + 0.21 * S, L.seatZ - 0.21 * S);
  backrest.rotation.x = -0.18;
  animGroup.add(backrest);
  backrestGeo.dispose();

  const furRollGeo = makeTaperedTube([
    [-(seatW * 0.47), L.seatTopY + 0.41 * S, L.seatZ - 0.25 * S],
    [0, L.seatTopY + 0.44 * S, L.seatZ - 0.26 * S],
    [seatW * 0.47, L.seatTopY + 0.41 * S, L.seatZ - 0.25 * S]
  ], 0.046 * S, { tubularSeg: 18, radialSeg: 10, capEnds: true });
  animGroup.add(makeMesh('sleigh_seat_fur_trim', furRollGeo, matFur));
  furRollGeo.dispose();

  // Asymmetric Cozy Fur Throw Blanket draped over right side of bench (-X)
  const throwPts = [
    [-seatW * 0.36, L.seatTopY + 0.30 * S, L.seatZ - 0.16 * S],
    [-seatW * 0.34, L.seatTopY + 0.065 * S, L.seatZ - 0.02 * S],
    [-seatW * 0.32, L.seatTopY + 0.055 * S, L.seatZ + 0.22 * S],
    [-seatW * 0.31, L.seatTopY - 0.10 * S, L.seatZ + 0.27 * S]
  ];
  const throwGeo = makeTaperedTube(throwPts, 0.042 * S, {
    tubularSeg: 16, radialSeg: 8, profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0], capEnds: true
  });
  const throwMesh = makeMesh('sleigh_lap_blanket', throwGeo, matFur);
  throwMesh.scale.set(2.4, 1.0, 1.0);
  throwMesh.position.set(seatW * 0.42, 0, 0);
  animGroup.add(throwMesh);
  throwGeo.dispose();

  // 5. Twin Victorian Brass Carriage Lanterns
  const lanternCapGeo = makeLatheProfile([
    [0, 0.0], [0.068 * S, 0.0], [0.058 * S, 0.032 * S],
    [0.022 * S, 0.064 * S], [0.012 * S, 0.095 * S], [0, 0.105 * S]
  ], 8);
  const lanternBaseGeo = makeLatheProfile([
    [0, 0.0], [0.016 * S, 0.0], [0.048 * S, 0.028 * S], [0.056 * S, 0.052 * S], [0, 0.052 * S]
  ], 8);
  const lanternGlassGeo = new THREE.CylinderGeometry(0.052 * S, 0.044 * S, 0.115 * S, 6);
  const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const lx = sx * (L.halfW + 0.095 * S);
    const ly = L.dashTopY + 0.08 * S;
    const lz = L.dashFrontZ - 0.03 * S;

    const bracketPts = [
      [sx * (L.halfW - 0.02 * S), L.dashTopY - 0.08 * S, lz],
      [sx * (L.halfW + 0.06 * S), L.dashTopY - 0.05 * S, lz],
      [lx, ly - 0.07 * S, lz]
    ];
    const bracketGeo = makeTaperedTube(bracketPts, 0.013 * S, { tubularSeg: 12, radialSeg: 8, capEnds: true });
    animGroup.add(makeMesh(`sleigh_lantern_bracket_${tag}`, bracketGeo, matIron));
    bracketGeo.dispose();

    const lanternGrp = markNamedPart(makeGroup(`sleigh_lantern_${tag}`));
    lanternGrp.position.set(lx, ly, lz);
    animGroup.add(lanternGrp);

    const baseCup = makeMesh(`sleigh_lantern_base_${tag}`, lanternBaseGeo, matBrass);
    baseCup.position.set(0, -0.095 * S, 0);
    lanternGrp.add(baseCup);

    const glassBody = makeMesh(`sleigh_lantern_glass_${tag}`, lanternGlassGeo, matGlass, false);
    glassBody.position.set(0, 0.012 * S, 0);
    lanternGrp.add(glassBody);

    const flame = makeMesh(`sleigh_lantern_flame_${tag}`, flameGeo, matGlow, false);
    flame.scale.set(0.85, 1.45, 0.85);
    flame.position.set(0, 0.010 * S, 0);
    lanternGrp.add(flame);

    const topCap = makeMesh(`sleigh_lantern_cap_${tag}`, lanternCapGeo, matBrass);
    topCap.position.set(0, 0.068 * S, 0);
    lanternGrp.add(topCap);
  }
  lanternCapGeo.dispose();
  lanternBaseGeo.dispose();
  lanternGlassGeo.dispose();
  flameGeo.dispose();

  // 6. Cargo Bay Floor & Optional Overflowing Gift Hoard (Structure Knob)
  if (hasGiftCargo) {
    const cargoGroup = markNamedPart(makeGroup('sleigh_gift_cargo'));
    animGroup.add(cargoGroup);

    const bayY = L.deckY + L.deckThick * 0.5;
    const bayZ = (L.seatZ - 0.30 * S + L.cargoRearZ) * 0.5;

    // Santa's Plump Velvet Toy Sack (asymmetric on +X left-rear)
    const sackGeo = makeSmoothBlob(0.28 * S, {
      wSeg: 14, hSeg: 10, amp: 0.075, freq: 2.8, scaleX: 1.05, scaleY: 1.24, scaleZ: 1.02, seed: 19
    });
    const sackMesh = markNamedPart(makeMesh('sleigh_toy_sack', sackGeo, matVelvet));
    sackMesh.position.set(0.20 * S, bayY + 0.31 * S, bayZ - 0.02 * S);
    sackMesh.rotation.set(-0.08, 0.18, -0.10);
    cargoGroup.add(sackMesh);
    sackGeo.dispose();

    const sackCinch = makeMesh('sleigh_sack_cinch', new THREE.TorusGeometry(0.11 * S, 0.018 * S, 8, 16), matBrass);
    sackCinch.rotation.x = Math.PI * 0.5;
    sackCinch.position.set(0.17 * S, bayY + 0.62 * S, bayZ - 0.05 * S);
    cargoGroup.add(sackCinch);

    const sackRuffleGeo = makeLatheProfile([
      [0, 0.0], [0.095 * S, 0.0], [0.145 * S, 0.07 * S], [0.155 * S, 0.11 * S], [0, 0.08 * S]
    ], 12);
    const sackRuffle = makeMesh('sleigh_sack_ruffle', sackRuffleGeo, matVelvet);
    sackRuffle.position.set(0.17 * S, bayY + 0.62 * S, bayZ - 0.05 * S);
    sackRuffle.rotation.set(-0.08, 0, -0.10);
    cargoGroup.add(sackRuffle);
    sackRuffleGeo.dispose();

    // Giant Candy Cane peeking out of the toy sack
    const rCane = 0.028 * S;
    const canePts = [
      [0.14 * S, bayY + 0.56 * S, bayZ - 0.02 * S],
      [0.06 * S, bayY + 0.84 * S, bayZ - 0.04 * S],
      [0.02 * S, bayY + 0.96 * S, bayZ - 0.05 * S],
      [-0.06 * S, bayY + 0.99 * S, bayZ - 0.05 * S],
      [-0.11 * S, bayY + 0.92 * S, bayZ - 0.05 * S]
    ];
    const caneGeo = makeTaperedTube(canePts, rCane, { tubularSeg: 18, radialSeg: 10, capEnds: true });
    cargoGroup.add(makeMesh('sleigh_candy_cane', caneGeo, matFur));
    caneGeo.dispose();

    const stripeRingGeo = new THREE.TorusGeometry(rCane * 1.03, 0.008 * S, 6, 12);
    for (let si = 0; si < 3; si++) {
      const st = makeMesh(`sleigh_cane_stripe_${si + 1}`, stripeRingGeo, matRibbon);
      st.position.set((0.12 - si * 0.025) * S, bayY + (0.68 + si * 0.085) * S, bayZ - 0.03 * S);
      st.rotation.set(Math.PI * 0.5, 0.25, 0.18);
      cargoGroup.add(st);
    }
    stripeRingGeo.dispose();

    // 3 Wrapped Presents with Cross-Ribbons & Bows (packed cleanly on -X & center)
    const gifts = [
      { id: 'gift_1', w: 0.34 * S, h: 0.28 * S, d: 0.32 * S, x: -0.24 * S, y: bayY + 0.14 * S, z: bayZ - 0.06 * S, ry: 0.14, mat: matGiftA, rib: matBrass },
      { id: 'gift_2', w: 0.26 * S, h: 0.24 * S, d: 0.26 * S, x: -0.21 * S, y: bayY + 0.28 * S + 0.12 * S, z: bayZ - 0.05 * S, ry: -0.22, mat: matGiftB, rib: matRibbon },
      { id: 'gift_3', w: 0.28 * S, h: 0.22 * S, d: 0.26 * S, x: -0.04 * S, y: bayY + 0.11 * S, z: bayZ + 0.18 * S, ry: 0.28, mat: matGiftC, rib: matRibbon }
    ];
    for (const g of gifts) {
      const grp = makeGroup(`sleigh_${g.id}`);
      grp.position.set(g.x, g.y, g.z);
      grp.rotation.y = g.ry + (rand() - 0.5) * 0.05;
      cargoGroup.add(grp);

      const boxGeo = makeRoundedBox(g.w, g.h, g.d, 0.016 * S, 2, 2.35);
      grp.add(makeMesh(`sleigh_${g.id}_box`, boxGeo, g.mat));
      boxGeo.dispose();

      const ribXGeo = makeRoundedBox(g.w + 0.016 * S, g.h + 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.4);
      grp.add(makeMesh(`sleigh_${g.id}_rib_x`, ribXGeo, g.rib));
      ribXGeo.dispose();

      const ribZGeo = makeRoundedBox(0.044 * S, g.h + 0.018 * S, g.d + 0.016 * S, 0.005 * S, 1, 2.4);
      grp.add(makeMesh(`sleigh_${g.id}_rib_z`, ribZGeo, g.rib));
      ribZGeo.dispose();

      const bowGeo = makeRoundedBox(0.10 * S, 0.045 * S, 0.05 * S, 0.014 * S, 1, 2.2);
      const bow = makeMesh(`sleigh_${g.id}_bow`, bowGeo, g.rib);
      bow.position.set(0, g.h * 0.5 + 0.024 * S, 0);
      grp.add(bow);
      bowGeo.dispose();
    }
  } else {
    // Clean slatted cargo floorboards when empty
    const cargoSlatGeo = makeRoundedBox(L.bodyW - L.sideWallThick * 2.5, 0.016 * S, 0.06 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const cSlat = makeMesh(`sleigh_cargo_slat_${i + 1}`, cargoSlatGeo, matBrass);
      cSlat.position.set(0, L.deckY + L.deckThick * 0.5 + 0.006 * S, L.cargoRearZ + (0.18 + i * 0.18) * S);
      animGroup.add(cSlat);
    }
    cargoSlatGeo.dispose();
  }

  // 7. Sockets & Analytical Physics Collider
  addSocket('seat_point', animGroup, [0, L.seatTopY + 0.05 * S, L.seatZ + 0.04 * S], [0, 0, 0], {
    accepts: ['character_driver', 'character_rider']
  });
  addSocket('interior_socket', animGroup, [0, L.deckY + L.deckThick * 0.5 + 0.04 * S, (L.seatZ - 0.30 * S + L.cargoRearZ) * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('reins_anchor', animGroup, [0, L.hitchY, L.hitchZ + 0.04 * S], [0, 0, 0], {
    accepts: ['reins_anchor']
  });
  addSocket('top_stack', animGroup, [0, L.rearCrownY + 0.11 * S, L.cargoRearZ + 0.025 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sleigh_hull',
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