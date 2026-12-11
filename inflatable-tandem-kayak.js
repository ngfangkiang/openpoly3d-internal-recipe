// Asset: inflatable_tandem_kayak | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Inflatable tandem adventure kayak with drop-stitch deck, twin pontoons, folding seats, dry-hatch, and clipped paddles.

export const meta = {
  id: 'inflatable_tandem_kayak',
  name: 'Inflatable Tandem Kayak',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'seatable_tandem', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'inflatable', 'tandem', 'watercraft', 'river', 'expedition'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Front tandem paddler cockpit seat anchor facing +Z',
    seat_point_2: 'Rear tandem paddler cockpit seat anchor facing +Z',
    interior_socket: 'Inside stern waterproof dry-hatch compartment for small camp gear',
    top_stack: 'Top center of stern dry-hatch lid for strapping extra dry bags',
    slot_1: 'Forward bow deck cargo mount under bungee rigging'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunset_expedition',
      options: ['sunset_expedition', 'alpine_teal', 'rescue_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kayakLength: {
      type: 'number',
      group: 'proportion',
      default: 3.60,
      min: 3.00,
      max: 4.20,
      step: 0.20
    },
    hasExpeditionGear: {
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
      label: 'Sunset Expedition Tandem',
      values: { colorway: 'sunset_expedition', accentColor: '', kayakLength: 3.60, hasExpeditionGear: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alpine Day Kayak',
      values: { colorway: 'alpine_teal', accentColor: '', kayakLength: 3.00, hasExpeditionGear: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cobalt River Cruiser',
      values: { colorway: 'rescue_cobalt', accentColor: '', kayakLength: 4.20, hasExpeditionGear: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Expedition',
      values: { colorway: 'rescue_cobalt', accentColor: '#00E5FF', kayakLength: 3.80, hasExpeditionGear: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Hull River Runner',
      values: { colorway: 'alpine_teal', accentColor: '#FF9E2C', kayakLength: 3.40, hasExpeditionGear: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'double_blade_kayak_paddle',
    'waterproof_expedition_dry_bag',
    'camping_life_vest_rack',
    'foldable_camp_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeTaperedTube, makeLoftSurface, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunset_expedition', 'alpine_teal', 'rescue_cobalt'], 'sunset_expedition');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kayakLength = clamp(options.kayakLength, 3.00, 4.20, 3.60);
  const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kayakLength, hasExpeditionGear, openAmount, nightMode, scale: scaleVal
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
    sunset_expedition: { hull: '#E86A2C', deck: '#F4C44E', trim: '#2F3640', seat: '#364150', bag: '#2E8B6E', beacon: '#FF9E2C' },
    alpine_teal:       { hull: '#268C8C', deck: '#D9E4E8', trim: '#2C343D', seat: '#3B4854', bag: '#D96B2B', beacon: '#00E5FF' },
    rescue_cobalt:     { hull: '#2A62C4', deck: '#F2B830', trim: '#28303A', seat: '#313B47', bag: '#D63D4A', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunset_expedition;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const len = kayakLength * S;
  const halfL = len * 0.5;
  const beamW = 0.96 * S;
  const halfBeam = beamW * 0.5;
  const rTube = 0.162 * S;
  const floorThick = 0.088 * S;
  const tubeCenterY = rTube + 0.008 * S;
  const rockerLift = 0.145 * S;
  const seatFrontZ = halfL * 0.24;
  const seatRearZ = -halfL * 0.22;
  const hatchW = 0.38 * S;
  const hatchH = 0.16 * S;
  const hatchD = 0.34 * S;
  const hatchZ = -halfL * 0.56;
  const hatchBaseY = floorThick + 0.012 * S;
  const hatchLidH = 0.055 * S;
  const hatchArchH = 0.042 * S;
  const hatchHingeY = hatchBaseY + hatchH;
  const hatchHingeZ = hatchZ - hatchD * 0.5;

  const L = strictLayout({
    S, len, halfL, beamW, halfBeam, rTube, floorThick, tubeCenterY, rockerLift,
    seatFrontZ, seatRearZ, hatchW, hatchH, hatchD, hatchZ, hatchBaseY,
    hatchLidH, hatchArchH, hatchHingeY, hatchHingeZ,
    smoothness: roleProfile.smoothness
  });

  const matHull = makeMat('mat_kayak_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matDeck = makeMat('mat_kayak_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.52, metalness: 0.03, microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_kayak_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.03, microTexture: true, microKind: 'rubber'
  });
  const matSeat = makeMat('mat_kayak_seat', 'cloth_accent', {
    color: pal.seat, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matDryBag = makeMat('mat_kayak_drybag', 'cloth_accent', {
    color: pal.bag, roughness: 0.62, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_kayak_metal', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_kayak_rope', 'cloth_accent', {
    color: '#EDE7DA', roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matBeacon = makeMat('mat_kayak_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunset_expedition;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_kayak_hull) matByName.mat_kayak_hull.color.set(p.hull);
    if (matByName.mat_kayak_deck) matByName.mat_kayak_deck.color.set(p.deck);
    if (matByName.mat_kayak_rubber) matByName.mat_kayak_rubber.color.set(p.trim);
    if (matByName.mat_kayak_seat) matByName.mat_kayak_seat.color.set(p.seat);
    if (matByName.mat_kayak_drybag) matByName.mat_kayak_drybag.color.set(p.bag);
    if (matByName.mat_kayak_beacon) {
      matByName.mat_kayak_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_kayak_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_kayak_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Hull: Drop-Stitch Floor Deck + Left & Right Inflatable Side Pontoons
  const floorPts = [];
  const floorSegs = 20;
  for (let i = 0; i < floorSegs; i++) {
    const a = (i / floorSegs) * Math.PI * 2;
    const zNorm = Math.cos(a);
    const xProfile = Math.sin(a) * Math.pow(Math.max(0.02, 1 - Math.abs(zNorm) * Math.abs(zNorm)), 0.36);
    floorPts.push([xProfile * (L.halfBeam - L.rTube * 0.45), zNorm * (L.halfL - 0.16 * S)]);
  }
  const floorGeo = makeBeveledExtrude(floorPts, L.floorThick, 0.018 * S, {
    axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2
  });
  const floorMesh = markNamedPart(makeMesh('kayak_floor_deck', floorGeo, matDeck));
  floorMesh.position.set(0, L.floorThick * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  const ribGeo = makeRoundedBox(0.036 * S, 0.016 * S, L.len * 0.62, 0.007 * S, 1, 2.4);
  for (const [rIdx, rx] of [-0.15 * S, -0.05 * S, 0.05 * S, 0.15 * S].entries()) {
    const rib = makeMesh(`kayak_floor_rib_${rIdx + 1}`, ribGeo, matRubber);
    rib.position.set(rx, L.floorThick + 0.004 * S, 0);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const pontoonMeshes = {};
  const tubeStations = 11;
  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const pts = [];
    const radii = [];
    for (let i = 0; i < tubeStations; i++) {
      const u = (i / (tubeStations - 1)) * 2 - 1; // -1 stern -> +1 bow
      const absU = Math.abs(u);
      const zPos = u * (L.halfL - 0.05 * S);
      const xEnv = Math.pow(Math.max(0.0, 1 - Math.pow(absU, 2.35)), 0.52);
      const xPos = sx * (0.045 * S + (L.halfBeam - L.rTube - 0.045 * S) * xEnv);
      const rocker = Math.pow(Math.max(0, (absU - 0.45) / 0.55), 1.9) * L.rockerLift;
      const yPos = L.tubeCenterY + rocker;
      const rLocal = L.rTube * (0.44 + 0.56 * Math.pow(Math.max(0.0, 1 - Math.pow(absU, 3.0)), 0.42));
      pts.push([xPos, yPos, zPos]);
      radii.push(rLocal);
    }
    const pontoonGeo = makeTaperedTube(pts, radii, {
      tubularSeg: 28, radialSeg: 14, profile: 'round', capEnds: true
    });
    const pontoonMesh = markNamedPart(makeMesh(`kayak_pontoon_${side}`, pontoonGeo, matHull));
    animGroup.add(pontoonMesh);
    pontoonMeshes[side] = pontoonMesh;
    pontoonGeo.dispose();

    // Rub-strake bumper strip along outer flank
    const strakePts = pts.slice(1, -1).map(([px, py, pz], idx) => [
      px + sx * (radii[idx + 1] * 0.92),
      py - 0.012 * S,
      pz
    ]);
    const strakeGeo = makeTaperedTube(strakePts, 0.018 * S, {
      tubularSeg: 20, radialSeg: 8, profile: 'd_trim', normalHint: [sx, 0, 0]
    });
    const strakeMesh = makeMesh(`kayak_rub_strake_${side}`, strakeGeo, matRubber);
    animGroup.add(strakeMesh);
    strakeGeo.dispose();
  }

  // Bow & Stern Moulded Bumper Cones + Splash Spray Decks
  const noseConeGeo = makeLatheProfile([
    [0, 0],
    [0.055 * S, 0.015 * S],
    [0.105 * S, 0.075 * S],
    [0.122 * S, 0.165 * S],
    [0, 0.185 * S]
  ], 14);
  for (const [endTag, sz] of [['bow', 1], ['stern', -1]]) {
    const cone = markNamedPart(makeMesh(`kayak_${endTag}_bumper`, noseConeGeo, matRubber));
    cone.rotation.x = sz > 0 ? -Math.PI * 0.44 : Math.PI * 0.44;
    cone.position.set(0, L.tubeCenterY + L.rockerLift * 0.88, sz * (L.halfL - 0.02 * S));
    animGroup.add(cone);

    // Molded T-grip carry handle at bow & stern
    const handleArchGeo = makeTaperedTube([
      [-0.08 * S, 0, 0],
      [-0.055 * S, 0.032 * S, sz * 0.035 * S],
      [0.055 * S, 0.032 * S, sz * 0.035 * S],
      [0.08 * S, 0, 0]
    ], 0.013 * S, { tubularSeg: 12, radialSeg: 8, profile: 'round' });
    const handleArch = makeMesh(`kayak_${endTag}_handle`, handleArchGeo, matRubber);
    handleArch.position.set(0, L.tubeCenterY + L.rockerLift * 0.82 + 0.065 * S, sz * (L.halfL - 0.22 * S));
    animGroup.add(handleArch);
    handleArchGeo.dispose();
  }
  noseConeGeo.dispose();

  // Bow & Stern Spray Decks (Lofted upward domes)
  const bowDeckGeo = makeLoftSurface(
    [
      [0, L.tubeCenterY + 0.045 * S, L.halfL * 0.56],
      [0, L.tubeCenterY + 0.075 * S, L.halfL * 0.74],
      [0, L.tubeCenterY + L.rockerLift * 0.82 + 0.02 * S, L.halfL * 0.93]
    ],
    [
      { t: 0, profile: 'd_trim', scaleX: 0.075 * S, scaleY: L.halfBeam * 0.72 },
      { t: 0.5, profile: 'd_trim', scaleX: 0.065 * S, scaleY: L.halfBeam * 0.48 },
      { t: 1, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.11 * S }
    ],
    { tubularSeg: 12, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
  );
  const bowDeck = markNamedPart(makeMesh('kayak_bow_spray_deck', bowDeckGeo, matDeck));
  animGroup.add(bowDeck);
  bowDeckGeo.dispose();

  const sternDeckGeo = makeLoftSurface(
    [
      [0, L.tubeCenterY + L.rockerLift * 0.82 + 0.02 * S, -L.halfL * 0.93],
      [0, L.tubeCenterY + 0.070 * S, -L.halfL * 0.76],
      [0, L.tubeCenterY + 0.045 * S, -L.halfL * 0.64]
    ],
    [
      { t: 0, profile: 'd_trim', scaleX: 0.042 * S, scaleY: 0.11 * S },
      { t: 0.5, profile: 'd_trim', scaleX: 0.062 * S, scaleY: L.halfBeam * 0.46 },
      { t: 1, profile: 'd_trim', scaleX: 0.070 * S, scaleY: L.halfBeam * 0.66 }
    ],
    { tubularSeg: 10, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [1, 0, 0] }
  );
  const sternDeck = markNamedPart(makeMesh('kayak_stern_spray_deck', sternDeckGeo, matDeck));
  animGroup.add(sternDeck);
  sternDeckGeo.dispose();

  // 2. Dual Tandem Inflatable Seats with Hinged Folding Backrests & Foot Braces
  const seatBaseGeo = makeRoundedBox(0.46 * S, 0.095 * S, 0.36 * S, 0.032 * S, 2, L.smoothness);
  const backrestGeo = makeRoundedBox(0.44 * S, 0.34 * S, 0.085 * S, 0.028 * S, 2, L.smoothness);
  const bolsterGeo = makeRoundedBox(0.068 * S, 0.24 * S, 0.095 * S, 0.022 * S, 2, 2.3);
  const footBraceGeo = makeRoundedBox(0.44 * S, 0.048 * S, 0.052 * S, 0.014 * S, 1, 2.6);

  for (const [tag, szPos] of [['front', L.seatFrontZ], ['rear', L.seatRearZ]]) {
    const seatBase = markNamedPart(makeMesh(`kayak_seat_${tag}_base`, seatBaseGeo, matSeat));
    seatBase.position.set(0, L.floorThick + 0.042 * S, szPos);
    animGroup.add(seatBase);

    const seatPivot = markNamedPart(mountPivotAtLocal(`seat_${tag}_pivot`, animGroup, [0, L.floorThick + 0.085 * S, szPos - 0.145 * S], {
      role: 'seat_backrest_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-18, 72] },
      defaultOpenRatio: openAmount
    }));
    const seatOffset = makeOffsetGroup(seatPivot, `seat_${tag}_offset`, { rot: [-0.16 + openAmount * 0.55, 0, 0] });

    const backMesh = makeMesh(`kayak_seat_${tag}_backrest`, backrestGeo, matSeat);
    backMesh.position.set(0, 0.165 * S, 0);
    seatOffset.add(backMesh);

    for (const [bSide, bx] of [['l', 0.215 * S], ['r', -0.215 * S]]) {
      const bolster = makeMesh(`kayak_seat_${tag}_bolster_${bSide}`, bolsterGeo, matHull);
      bolster.position.set(bx, 0.155 * S, 0.036 * S);
      bolster.rotation.y = (bSide === 'l' ? -1 : 1) * 0.24;
      seatOffset.add(bolster);
    }

    const footBrace = makeMesh(`kayak_foot_brace_${tag}`, footBraceGeo, matRubber);
    footBrace.position.set(0, L.floorThick + 0.020 * S, szPos + 0.44 * S);
    animGroup.add(footBrace);
  }
  seatBaseGeo.dispose();
  backrestGeo.dispose();
  bolsterGeo.dispose();
  footBraceGeo.dispose();

  // 3. Stern Waterproof Dry-Storage Hatch (Hollow Cavity + Hinged Vaulted Lid)
  const hatchBaseGeo = makeRecessedPanel(L.hatchW, L.hatchH, L.hatchD, 0.032 * S, L.hatchH * 0.68, 0.012 * S, { upAxis: '+y' });
  const hatchBase = markNamedPart(makeMesh('kayak_dry_hatch_base', hatchBaseGeo, matRubber));
  hatchBase.position.set(0, L.hatchBaseY + L.hatchH * 0.5, L.hatchZ);
  animGroup.add(hatchBase);
  hatchBaseGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const hatchLidGeo = makeVaultedChestBox(L.hatchW, L.hatchW * 1.02, L.hatchLidH, L.hatchD, L.hatchD * 1.02, L.hatchArchH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const hatchLid = markNamedPart(makeMesh('kayak_dry_hatch_lid', hatchLidGeo, matDeck));
  hatchLid.position.set(0, L.hatchLidH * 0.5, L.hatchD * 0.5);
  lidOffset.add(hatchLid);
  hatchLidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const [lIdx, lx] of [-0.11 * S, 0.11 * S].entries()) {
    const latch = makeMesh(`kayak_hatch_latch_${lIdx + 1}`, latchGeo, matMetal);
    latch.position.set(lx, -0.006 * S, L.hatchD + 0.012 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  if (hasExpeditionGear) {
    // Compact camp thermos inside hollow dry-hatch
    const thermosGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0.004 * S],
      [0.044 * S, 0.145 * S],
      [0.036 * S, 0.165 * S],
      [0.038 * S, 0.210 * S],
      [0, 0.214 * S]
    ], 12);
    const thermos = makeMesh('kayak_hatch_thermos', thermosGeo, matMetal);
    thermos.rotation.z = Math.PI * 0.5;
    thermos.position.set(0.08 * S, L.hatchBaseY + 0.068 * S, L.hatchZ + 0.02 * S);
    animGroup.add(thermos);
    thermosGeo.dispose();
  }

  // 4. Boston Inflation Valves, D-Rings & Perimeter Grab Lines
  const valveGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0.003 * S],
    [0.032 * S, 0.016 * S],
    [0.024 * S, 0.020 * S],
    [0.026 * S, 0.036 * S],
    [0, 0.039 * S]
  ], 12);
  for (const [vTag, vx, vy, vz, rz] of [
    ['l', L.halfBeam - L.rTube * 1.15, L.tubeCenterY + L.rTube * 0.88, -0.06 * S, 0.35],
    ['r', -(L.halfBeam - L.rTube * 1.15), L.tubeCenterY + L.rTube * 0.88, -0.06 * S, -0.35],
    ['floor', -0.14 * S, L.floorThick - 0.004 * S, L.seatRearZ - 0.28 * S, 0]
  ]) {
    const valve = makeMesh(`kayak_boston_valve_${vTag}`, valveGeo, matRubber);
    valve.position.set(vx, vy, vz);
    valve.rotation.z = rz;
    animGroup.add(valve);
  }
  valveGeo.dispose();

  const patchGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.056 * S, 0.005 * S, 1, 2.4);
  const dRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0045 * S, 8, 12);
  const ringZList = [-L.halfL * 0.42, 0.0, L.halfL * 0.42];
  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const ropePts = [];
    for (const [ri, rz] of ringZList.entries()) {
      const absU = Math.abs(rz / (L.halfL - 0.05 * S));
      const xEnv = Math.pow(Math.max(0.0, 1 - Math.pow(absU, 2.35)), 0.52);
      const px = sx * (0.045 * S + (L.halfBeam - L.rTube - 0.045 * S) * xEnv + L.rTube * 0.52);
      const py = L.tubeCenterY + L.rTube * 0.82;
      const patch = makeMesh(`kayak_dring_patch_${side}_${ri + 1}`, patchGeo, matRubber);
      patch.position.set(px, py, rz);
      patch.rotation.z = -sx * 0.48;
      animGroup.add(patch);

      const dRing = makeMesh(`kayak_dring_${side}_${ri + 1}`, dRingGeo, matMetal);
      dRing.position.set(px + sx * 0.010 * S, py + 0.012 * S, rz);
      dRing.rotation.y = Math.PI * 0.5;
      animGroup.add(dRing);

      ropePts.push([px + sx * 0.016 * S, py + 0.012 * S, rz]);
    }
    const grabLineGeo = makeTaperedTube(ropePts, 0.0085 * S, { tubularSeg: 14, radialSeg: 6, profile: 'round' });
    const grabLine = makeMesh(`kayak_grab_line_${side}`, grabLineGeo, matRope);
    animGroup.add(grabLine);
    grabLineGeo.dispose();
  }
  patchGeo.dispose();
  dRingGeo.dispose();

  // 5. Stern Flip-Up Tracking Skeg / Rudder (Clears y = 0 cleanly under upswept stern rocker)
  const skegPivot = markNamedPart(mountPivotAtLocal('skeg_pivot', animGroup, [0, L.tubeCenterY + L.rockerLift * 0.45 - 0.085 * S, -L.halfL * 0.84], {
    role: 'skeg_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 80] },
    defaultOpenRatio: 0.25
  }));
  const skegOffset = makeOffsetGroup(skegPivot, 'skeg_deploy_offset', { rot: [0.42, 0, 0] });
  const skegFinGeo = makeBeveledExtrude([
    [0, 0.01 * S],
    [0.095 * S, -0.02 * S],
    [0.065 * S, -0.135 * S],
    [-0.035 * S, -0.145 * S],
    [-0.065 * S, -0.01 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 });
  const skegFin = makeMesh('kayak_tracking_skeg', skegFinGeo, matRubber);
  skegOffset.add(skegFin);
  skegFinGeo.dispose();

  // 6. Expedition Gear (Structure Knob: Clipped Twin Paddles, Bow Dry-Bag, Bungee Rig, Waterproof LED Beacon)
  if (hasExpeditionGear) {
    // Clipped double-bladed kayak paddles (asymmetric staggered Z)
    const bladeGeo = makeBeveledExtrude([
      [0, 0],
      [0.065 * S, 0.09 * S],
      [0.072 * S, 0.36 * S],
      [0.042 * S, 0.44 * S],
      [-0.042 * S, 0.44 * S],
      [-0.072 * S, 0.36 * S],
      [-0.065 * S, 0.09 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 });
    const clipGeo = makeRoundedBox(0.048 * S, 0.036 * S, 0.055 * S, 0.008 * S, 1, 2.4);

    for (const [side, sx, zShift] of [['l', 1, 0.08 * S], ['r', -1, -0.09 * S]]) {
      const pX = sx * (L.halfBeam - L.rTube * 0.22);
      const pY = L.tubeCenterY + L.rTube * 0.96;
      const shaftHalf = Math.min(0.88 * S, L.halfL * 0.48);

      const shaft = makeStrutBetween(`kayak_paddle_shaft_${side}`,
        [pX, pY, zShift - shaftHalf],
        [pX, pY, zShift + shaftHalf],
        0.015 * S, matMetal, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      markNamedPart(shaft);

      for (const [bEnd, bDir, feather] of [['fwd', 1, 0.18], ['aft', -1, -0.42]]) {
        const blade = makeMesh(`kayak_paddle_blade_${side}_${bEnd}`, bladeGeo, bEnd === 'fwd' ? matDeck : matHull);
        blade.position.set(pX, pY, zShift + bDir * shaftHalf);
        blade.rotation.set(0, bDir > 0 ? 0 : Math.PI, feather);
        animGroup.add(blade);
      }

      for (const [cIdx, cz] of [zShift - 0.34 * S, zShift + 0.34 * S].entries()) {
        const clip = makeMesh(`kayak_paddle_clip_${side}_${cIdx + 1}`, clipGeo, matRubber);
        clip.position.set(pX - sx * 0.012 * S, pY - 0.016 * S, cz);
        animGroup.add(clip);
      }
    }
    bladeGeo.dispose();
    clipGeo.dispose();

    // Waterproof bow dry-bag strapped under staggered bungee cords
    const bagGeo = makeLatheProfile([
      [0, 0],
      [0.095 * S, 0.015 * S],
      [0.112 * S, 0.085 * S],
      [0.105 * S, 0.32 * S],
      [0.075 * S, 0.38 * S],
      [0.032 * S, 0.42 * S],
      [0, 0.43 * S]
    ], 14);
    const dryBag = markNamedPart(makeMesh('kayak_bow_dry_bag', bagGeo, matDryBag));
    dryBag.rotation.set(Math.PI * 0.48, 0.14, 0.06);
    dryBag.position.set(-0.02 * S, L.tubeCenterY + 0.155 * S, L.halfL * 0.56);
    animGroup.add(dryBag);
    bagGeo.dispose();

    // Staggered X-bungee cords across bow spray deck (offset Y by >= 0.008 * S to prevent Z-fighting)
    makeStrutBetween('kayak_bow_bungee_1',
      [-0.24 * S, L.tubeCenterY + 0.105 * S, L.halfL * 0.62],
      [0.20 * S, L.tubeCenterY + 0.125 * S, L.halfL * 0.78],
      0.0065 * S, matRope, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween('kayak_bow_bungee_2',
      [0.24 * S, L.tubeCenterY + 0.115 * S, L.halfL * 0.62],
      [-0.20 * S, L.tubeCenterY + 0.135 * S, L.halfL * 0.78],
      0.0065 * S, matRope, { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
    );

    // Bow waterproof LED navigation beacon (asymmetric starboard mount)
    const beaconBaseGeo = makeLatheProfile([
      [0, 0],
      [0.038 * S, 0.004 * S],
      [0.034 * S, 0.036 * S],
      [0, 0.038 * S]
    ], 12);
    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0.005 * S],
      [0.026 * S, 0.044 * S],
      [0.018 * S, 0.056 * S],
      [0, 0.060 * S]
    ], 12);
    const beaconX = 0.125 * S;
    const beaconY = L.tubeCenterY + L.rockerLift * 0.45 + 0.062 * S;
    const beaconZ = L.halfL * 0.80;
    const beaconBase = makeMesh('kayak_beacon_base', beaconBaseGeo, matRubber);
    beaconBase.position.set(beaconX, beaconY, beaconZ);
    animGroup.add(beaconBase);

    const beaconLens = markNamedPart(makeMesh('kayak_nav_beacon', beaconLensGeo, matBeacon, false));
    beaconLens.position.set(beaconX, beaconY + 0.034 * S, beaconZ);
    animGroup.add(beaconLens);
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();
  }

  // 7. 512px Hull Side Graphics & Circular Bow Compass Decal
  const matHullDecal = makeCanvasDecal('mat_kayak_hull_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E252D';
    ctx2d.fillRect(12, 22, w - 24, h - 44);
    ctx2d.fillStyle = '#F4C44E';
    ctx2d.fillRect(12, 22, w - 24, 14);
    ctx2d.fillRect(12, h - 36, w - 24, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TANDEM EXPEDITION 360', w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

  mountSurfaceDecal('kayak_hull_graphic_l', pontoonMeshes.l, matHullDecal, [0.84 * S, 0.16 * S], {
    face: '+x',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('kayak_hull_graphic_r', pontoonMeshes.r, matHullDecal, [0.84 * S, 0.16 * S], {
    face: '-x',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBowBadge = makeCanvasDecal('mat_kayak_bow_badge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#232B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F4C44E';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E86A2C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.65);
    ctx2d.lineTo(cx + r * 0.24, cy);
    ctx2d.lineTo(cx, cy + r * 0.65);
    ctx2d.lineTo(cx - r * 0.24, cy);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12, clipCircle: true });

  mountSurfaceDecal('kayak_bow_emblem', bowDeck, matBowBadge, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Standard Sockets & Colliders
  addSocket('seat_point_1', animGroup, [0, L.floorThick + 0.095 * S, L.seatFrontZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_2', animGroup, [0, L.floorThick + 0.095 * S, L.seatRearZ], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.hatchBaseY + L.hatchH * 0.55, L.hatchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchLidH + L.hatchArchH, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.tubeCenterY + 0.14 * S, L.halfL * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_kayak_hull',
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