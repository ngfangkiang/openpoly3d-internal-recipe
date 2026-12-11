// Asset: inflatable_kayak | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted twin-pontoon inflatable kayak with drop-stitch ribbed floor, spray decks, seats, rigging & expedition gear.

export const meta = {
  id: 'inflatable_kayak',
  name: 'Inflatable Adventure Kayak',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'seat_point', 'camping_gear', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'kayak', 'inflatable', 'watercraft', 'river', 'expedition', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Main padded kayak cockpit seat for a seated paddler character',
    slot_1: 'Stern bungee cargo deck for dry bags, coolers, or camp packs',
    slot_2: 'Bow bungee deck for extra gear or waterproof safety lantern'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'expedition_orange',
      options: ['expedition_orange', 'lagoon_teal', 'alpine_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kayakLength: {
      type: 'number',
      group: 'proportion',
      default: 2.95,
      min: 2.40,
      max: 3.60,
      step: 0.15
    },
    seatCount: {
      type: 'number',
      group: 'structure',
      default: 1,
      min: 1,
      max: 2,
      step: 1
    },
    hasExpeditionGear: {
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
      label: 'Solo Expedition Kayak',
      values: { colorway: 'expedition_orange', accentColor: '', kayakLength: 2.95, seatCount: 1, hasExpeditionGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lagoon Solo',
      values: { colorway: 'lagoon_teal', accentColor: '', kayakLength: 2.40, seatCount: 1, hasExpeditionGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tandem Expedition Cruiser',
      values: { colorway: 'alpine_yellow', accentColor: '', kayakLength: 3.60, seatCount: 2, hasExpeditionGear: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night River Beacon Kayak',
      values: { colorway: 'lagoon_teal', accentColor: '#FF9E2C', kayakLength: 3.10, seatCount: 1, hasExpeditionGear: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tandem Open Touring',
      values: { colorway: 'alpine_yellow', accentColor: '#00E5FF', kayakLength: 3.30, seatCount: 2, hasExpeditionGear: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'waterproof_camp_drybag',
    'foldable_camp_chair',
    'cozy_camp_lantern',
    'wooden_lake_dock_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['expedition_orange', 'lagoon_teal', 'alpine_yellow'], 'expedition_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kayakLength = clamp(options.kayakLength, 2.40, 3.60, 2.95);
  const seatCount = clampInt(options.seatCount, 1, 2, 1);
  const hasExpeditionGear = options.hasExpeditionGear !== undefined ? Boolean(options.hasExpeditionGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, kayakLength, seatCount, hasExpeditionGear, nightMode, scale: scaleVal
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
    expedition_orange: { hull: '#E85D2A', deck: '#2E3A46', rubber: '#262B32', seat: '#3D4C5C', gear: '#2F6FD6', rope: '#E6D6B8', metal: '#B8C4D0', beacon: '#FF9E2C' },
    lagoon_teal:       { hull: '#1F9E9B', deck: '#253442', rubber: '#232830', seat: '#435869', gear: '#E86F38', rope: '#F2E7D0', metal: '#C2CDD8', beacon: '#00E5FF' },
    alpine_yellow:     { hull: '#E8B325', deck: '#2D353F', rubber: '#242930', seat: '#3A4652', gear: '#C93B4B', rope: '#E2D4B7', metal: '#B8C4D0', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.expedition_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const halfL = kayakLength * 0.5 * S;
  const halfW = 0.43 * S;
  const rTube = 0.138 * S;
  const keelH = 0.014 * S;
  const floorH = 0.082 * S;
  const floorTopY = keelH + floorH;
  const tubeMidY = keelH + rTube;
  const deckY = keelH + rTube * 1.62;
  const seatTopY = floorTopY + 0.078 * S;
  const bowCargoZ = halfL * 0.64;
  const sternCargoZ = -halfL * 0.64;
  const seat1Z = seatCount === 2 ? -halfL * 0.28 : -halfL * 0.08;
  const seat2Z = halfL * 0.22;
  const L = strictLayout({
    S, halfL, halfW, rTube, keelH, floorH, floorTopY, tubeMidY, deckY,
    seatTopY, bowCargoZ, sternCargoZ, seat1Z, seat2Z, seatCount, hasExpeditionGear
  });

  const hullCurveX = (u) => {
    const t = Math.min(0.995, Math.abs(u));
    return L.halfW * Math.pow(Math.max(0.004, 1 - t * t), 0.56);
  };
  const hullRockerY = (u) => L.tubeMidY + 0.165 * S * Math.pow(Math.abs(u), 2.35);
  const hullRadiusAt = (u) => L.rTube * (1.0 - 0.36 * Math.pow(Math.abs(u), 2.1));

  const matHull = makeMat('mat_kayak_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matDeck = makeMat('mat_kayak_deck', 'secondary_trim', {
    color: pal.deck, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_kayak_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.85, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSeat = makeMat('mat_kayak_seat', 'cloth_accent', {
    color: pal.seat, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth'
  });
  const matGear = makeMat('mat_kayak_gear', 'cloth_accent', {
    color: pal.gear, roughness: 0.42, metalness: 0.05,
    microTexture: true, microKind: 'rubber'
  });
  const matRope = makeMat('mat_kayak_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.86, metalness: 0.0
  });
  const matMetal = makeMat('mat_kayak_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_kayak_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_kayak_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.expedition_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_kayak_hull) matByName.mat_kayak_hull.color.set(p.hull);
    if (matByName.mat_kayak_deck) matByName.mat_kayak_deck.color.set(p.deck);
    if (matByName.mat_kayak_rubber) matByName.mat_kayak_rubber.color.set(p.rubber);
    if (matByName.mat_kayak_seat) matByName.mat_kayak_seat.color.set(p.seat);
    if (matByName.mat_kayak_gear) matByName.mat_kayak_gear.color.set(p.gear);
    if (matByName.mat_kayak_rope) matByName.mat_kayak_rope.color.set(p.rope);
    if (matByName.mat_kayak_metal) matByName.mat_kayak_metal.color.set(p.metal);
    if (matByName.mat_kayak_beacon) {
      matByName.mat_kayak_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_kayak_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_kayak_beacon, bHex, 1.45);
    }
  });

  // 1. Primary Twin Inflatable Pontoons (+X Port, -X Starboard)
  const uSamples = [-0.95, -0.82, -0.62, -0.35, 0.0, 0.35, 0.62, 0.82, 0.95];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const pts = uSamples.map((u) => [sx * hullCurveX(u), hullRockerY(u), u * L.halfL]);
    const radii = uSamples.map((u) => hullRadiusAt(u));
    const tubeGeo = makeTaperedTube(pts, radii, 20, 12, { profile: 'round', capEnds: true });
    const tubeMesh = markNamedPart(makeMesh(`kayak_pontoon_${sideTag}`, tubeGeo, matHull));
    animGroup.add(tubeMesh);
    tubeGeo.dispose();
  }

  // Bow (+Z) & Stern (-Z) Molded Rubber Nose Bumper Caps
  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.21 * S, 0.22 * S, 0.065 * S, 2, 2.35, 0.84));
  for (const [endTag, sz] of [['bow', 1], ['stern', -1]]) {
    const cap = markNamedPart(makeMesh(`kayak_nose_cap_${endTag}`, noseGeo, matRubber));
    cap.position.set(0, hullRockerY(0.95) + 0.008 * S, sz * (L.halfL * 0.955));
    cap.rotation.x = sz * -0.24;
    animGroup.add(cap);
  }
  noseGeo.dispose();

  // 2. Drop-Stitch Inflatable Floor + I-Beam Ribs + Lower Keel Rub-Strakes
  const floorOutline = [];
  const floorUs = [-0.84, -0.66, -0.40, 0.0, 0.40, 0.66, 0.84];
  for (const u of floorUs) floorOutline.push([hullCurveX(u), u * L.halfL]);
  for (let i = floorUs.length - 1; i >= 0; i--) {
    const u = floorUs[i];
    floorOutline.push([-hullCurveX(u), u * L.halfL]);
  }
  const floorGeo = makeBeveledExtrude(floorOutline, L.floorH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  });
  const floorMesh = markNamedPart(makeMesh('kayak_floor', floorGeo, matDeck));
  floorMesh.position.set(0, L.keelH + L.floorH * 0.5, 0);
  animGroup.add(floorMesh);
  floorGeo.dispose();

  for (const [ribIdx, rxFrac] of [[1, -0.42], [2, 0.0], [3, 0.42]]) {
    const rx = rxFrac * L.halfW;
    const ribLen = L.halfL * (rxFrac === 0 ? 0.68 : 0.54);
    const ribGeo = makeTaperedTube(
      [[rx, L.floorTopY - 0.006 * S, -ribLen], [rx, L.floorTopY - 0.004 * S, 0], [rx, L.floorTopY - 0.006 * S, ribLen]],
      [0.022 * S, 0.026 * S, 0.022 * S], 10, 8, { profile: 'd_trim', capEnds: true }
    );
    const rib = makeMesh(`kayak_floor_rib_${ribIdx}`, ribGeo, matDeck);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  const keelGeo = makeRoundedBox(0.055 * S, L.keelH + 0.012 * S, L.halfL * 1.18, 0.008 * S, 1, 2.5);
  for (const [kIdx, kx] of [[1, -L.halfW * 0.42], [2, 0], [3, L.halfW * 0.42]]) {
    const keel = makeMesh(`kayak_keel_strip_${kIdx}`, keelGeo, matRubber);
    keel.position.set(kx, (L.keelH + 0.012 * S) * 0.5, 0);
    animGroup.add(keel);
  }
  keelGeo.dispose();

  // 3. Bow & Stern Spray Decks (Splash Guards)
  for (const [endTag, sz] of [['bow', 1], ['stern', -1]]) {
    const u0 = 0.46;
    const u1 = 0.68;
    const u2 = 0.89;
    const w0 = hullCurveX(u0) + L.rTube * 0.25;
    const w1 = hullCurveX(u1) + L.rTube * 0.20;
    const w2 = hullCurveX(u2) + L.rTube * 0.14;
    const deckPts = [
      [-w0, sz * u0 * L.halfL],
      [-w1, sz * u1 * L.halfL],
      [-w2, sz * u2 * L.halfL],
      [w2, sz * u2 * L.halfL],
      [w1, sz * u1 * L.halfL],
      [w0, sz * u0 * L.halfL]
    ];
    const deckGeo = makeBeveledExtrude(deckPts, 0.028 * S, 0.008 * S, {
      axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 1
    });
    const deckMesh = markNamedPart(makeMesh(`kayak_spray_deck_${endTag}`, deckGeo, matDeck));
    const midY = (hullRockerY(u0) + hullRockerY(u2)) * 0.5 + L.rTube * 0.42;
    deckMesh.position.set(0, midY, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    // Raised Coaming Splash Lip along inner edge of spray deck
    const lipGeo = makeTaperedTube(
      [[-w0 * 0.84, midY + 0.022 * S, sz * u0 * L.halfL], [0, midY + 0.036 * S, sz * (u0 - 0.03) * L.halfL], [w0 * 0.84, midY + 0.022 * S, sz * u0 * L.halfL]],
      [0.018 * S, 0.022 * S, 0.018 * S], 10, 8, { profile: 'round', capEnds: true }
    );
    const lip = makeMesh(`kayak_coaming_${endTag}`, lipGeo, matRubber);
    animGroup.add(lip);
    lipGeo.dispose();
  }

  // 4. Inflatable Cushioned Seats (1 or 2) + Backrests + Tension Straps + Footrests
  const seatZs = L.seatCount === 2 ? [L.seat1Z, L.seat2Z] : [L.seat1Z];
  const cushionGeo = makeRoundedBox(L.halfW * 1.32, 0.086 * S, 0.35 * S, 0.028 * S, 2, 2.3);
  const backGeo = makeRoundedBox(L.halfW * 1.36, 0.31 * S, 0.078 * S, 0.026 * S, 2, 2.3, 0.92);
  const footGeo = makeRoundedBox(L.halfW * 1.04, 0.095 * S, 0.095 * S, 0.032 * S, 2, 2.4);

  seatZs.forEach((sZ, idx) => {
    const sNum = idx + 1;
    const cushion = markNamedPart(makeMesh(`kayak_seat_cushion_${sNum}`, cushionGeo, matSeat));
    cushion.position.set(0, L.floorTopY + 0.035 * S, sZ);
    animGroup.add(cushion);

    const backrest = markNamedPart(makeMesh(`kayak_seat_back_${sNum}`, backGeo, matSeat));
    backrest.position.set(0, L.floorTopY + 0.21 * S, sZ - 0.16 * S);
    backrest.rotation.x = -0.22;
    animGroup.add(backrest);

    for (const [stTag, sx] of [['l', 1], ['r', -1]]) {
      const pSeat = [sx * (L.halfW * 0.62), L.floorTopY + 0.29 * S, sZ - 0.17 * S];
      const uAnchor = Math.min(0.42, (sZ + 0.18 * S) / L.halfL);
      const pWall = [sx * (hullCurveX(uAnchor) - L.rTube * 0.62), hullRockerY(uAnchor) + L.rTube * 0.32, uAnchor * L.halfL];
      makeStrutBetween(`kayak_seat_strap_${sNum}_${stTag}`, pSeat, pWall, 0.009 * S, matRubber, { embed: 0.016 * S, radialSeg: 6, parent: animGroup });
    }

    const footZ = Math.min(L.halfL * 0.40, sZ + (L.seatCount === 2 ? L.halfL * 0.24 : L.halfL * 0.36));
    const footrest = makeMesh(`kayak_footrest_${sNum}`, footGeo, matRubber);
    footrest.position.set(0, L.floorTopY + 0.042 * S, footZ);
    animGroup.add(footrest);
  });
  cushionGeo.dispose(); backGeo.dispose(); footGeo.dispose();

  // 5. Carry Handles, Boston Inflation Valves, D-Rings, Bungee Cargo Cords & Grab Lines
  const padGeo = makeRoundedBox(0.068 * S, 0.018 * S, 0.068 * S, 0.008 * S, 1, 2.5);
  for (const [endTag, sz] of [['bow', 1], ['stern', -1]]) {
    const hY = hullRockerY(0.95) + 0.105 * S;
    const hZ = sz * (L.halfL * 0.94);
    for (const sx of [-1, 1]) {
      const hPad = makeMesh(`kayak_handle_pad_${endTag}_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
      hPad.position.set(sx * 0.065 * S, hY - 0.014 * S, hZ);
      animGroup.add(hPad);
    }
    const handleGeo = makeTaperedTube(
      [[-0.065 * S, hY - 0.012 * S, hZ], [0, hY + 0.045 * S, hZ + sz * 0.025 * S], [0.065 * S, hY - 0.012 * S, hZ]],
      [0.014 * S, 0.018 * S, 0.014 * S], 10, 8, { profile: 'round', capEnds: true }
    );
    const handle = markNamedPart(makeMesh(`kayak_handle_${endTag}`, handleGeo, matRubber));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  padGeo.dispose();

  const rValve = 0.028 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve * 1.15, 0], [rValve * 1.15, 0.014 * S], [rValve * 0.85, 0.018 * S],
    [rValve * 0.85, 0.032 * S], [rValve * 0.65, 0.036 * S], [0, 0.036 * S]
  ], 12);
  const valveCoords = [
    ['l', hullCurveX(-0.36), hullRockerY(-0.36) + hullRadiusAt(-0.36) - 0.008 * S, -0.36 * L.halfL],
    ['r', -hullCurveX(-0.36), hullRockerY(-0.36) + hullRadiusAt(-0.36) - 0.008 * S, -0.36 * L.halfL],
    ['floor', 0, L.floorTopY - 0.006 * S, -0.42 * L.halfL]
  ];
  for (const [vTag, vx, vy, vz] of valveCoords) {
    const valve = makeMesh(`kayak_valve_${vTag}`, valveGeo, matRubber);
    valve.position.set(vx, vy, vz);
    animGroup.add(valve);
  }
  valveGeo.dispose();

  // Deck D-Ring Patches & Criss-Cross Bungee Rigging
  const dPatchGeo = new THREE.CylinderGeometry(0.032 * S, 0.034 * S, 0.012 * S, 10);
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
  for (const [endTag, sz] of [['bow', 1], ['stern', -1]]) {
    const uNear = 0.54;
    const uFar = 0.78;
    const deckMidY = (hullRockerY(0.46) + hullRockerY(0.89)) * 0.5 + L.rTube * 0.42 + 0.015 * S;
    const pFL = [hullCurveX(uNear) * 0.72, deckMidY, sz * uNear * L.halfL];
    const pFR = [-hullCurveX(uNear) * 0.72, deckMidY, sz * uNear * L.halfL];
    const pBL = [hullCurveX(uFar) * 0.58, deckMidY + 0.006 * S, sz * uFar * L.halfL];
    const pBR = [-hullCurveX(uFar) * 0.58, deckMidY + 0.006 * S, sz * uFar * L.halfL];

    for (const [dTag, pt] of [['nl', pFL], ['nr', pFR], ['fl', pBL], ['fr', pBR]]) {
      const dp = makeMesh(`kayak_dring_patch_${endTag}_${dTag}`, dPatchGeo, matRubber);
      dp.position.set(pt[0], pt[1], pt[2]);
      animGroup.add(dp);
      const dr = makeMesh(`kayak_dring_${endTag}_${dTag}`, dRingGeo, matMetal);
      dr.rotation.x = Math.PI * 0.5;
      dr.position.set(pt[0], pt[1] + 0.009 * S, pt[2]);
      animGroup.add(dr);
    }

    // Offset crossing cords vertically by 0.008 * S to guarantee zero coplanar Z-fighting
    makeStrutBetween(`kayak_bungee_${endTag}_1`, [pFL[0], pFL[1] + 0.012 * S, pFL[2]], [pBR[0], pBR[1] + 0.012 * S, pBR[2]], 0.006 * S, matRope, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`kayak_bungee_${endTag}_2`, [pFR[0], pFR[1] + 0.020 * S, pFR[2]], [pBL[0], pBL[1] + 0.020 * S, pBL[2]], 0.006 * S, matRope, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
  }
  dPatchGeo.dispose(); dRingGeo.dispose();

  // Outer Perimeter Safety Grab Lines
  const lineUs = [-0.72, -0.35, 0.0, 0.35, 0.72];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const linePts = lineUs.map((u) => [
      sx * (hullCurveX(u) + hullRadiusAt(u) * 0.86),
      hullRockerY(u) + hullRadiusAt(u) * 0.58,
      u * L.halfL
    ]);
    const lineGeo = makeTaperedTube(linePts, 0.007 * S, 14, 6, { profile: 'round', capEnds: true });
    const grabLine = makeMesh(`kayak_grabline_${sideTag}`, lineGeo, matRope);
    animGroup.add(grabLine);
    lineGeo.dispose();
  }

  // 6. Side Flank Molded Logo Plates + 512px Expedition Livery Decals
  const matHullDecal = makeCanvasDecal('mat_kayak_hull_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E252D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(14, 14, w - 28, 10);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(14, h - 24, w - 28, 10);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAPID-X', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });

  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.115 * S, 0.46 * S, 0.006 * S, 1, 2.5));
  for (const [sideTag, sx, faceDir] of [['l', 1, '+x'], ['r', -1, '-x']]) {
    const badge = makeMesh(`kayak_side_badge_${sideTag}`, badgeGeo, matRubber);
    badge.position.set(sx * (L.halfW + L.rTube - 0.004 * S), L.tubeMidY + 0.010 * S, 0.12 * L.halfL);
    animGroup.add(badge);
    mountSurfaceDecal(`kayak_livery_${sideTag}`, badge, matHullDecal, [0.42 * S, 0.098 * S], {
      face: faceDir,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  badgeGeo.dispose();

  // 7. Hero Asymmetry & Expedition Gear (Stowed Paddle, Stern Dry Bag, Bow Safety Lantern)
  if (L.hasExpeditionGear) {
    // Stowed Double-Bladed Paddle clipped to Starboard (-X) pontoon
    const paddleX = -(L.halfW + L.rTube + 0.024 * S);
    const paddleY = L.tubeMidY + 0.048 * S;
    const shaftHalfL = L.halfL * 0.52;
    const rShaft = 0.015 * S;

    const shaftGeo = makeTaperedTube(
      [[paddleX, paddleY, -shaftHalfL], [paddleX, paddleY, shaftHalfL]],
      rShaft, 8, 8, { profile: 'round', capEnds: true }
    );
    const paddleShaft = markNamedPart(makeMesh('kayak_paddle_shaft', shaftGeo, matMetal));
    animGroup.add(paddleShaft);
    shaftGeo.dispose();

    const bladeOutline = [
      [-0.018 * S, 0],
      [-0.078 * S, 0.10 * S],
      [-0.088 * S, 0.34 * S],
      [-0.045 * S, 0.44 * S],
      [0.045 * S, 0.44 * S],
      [0.072 * S, 0.34 * S],
      [0.056 * S, 0.10 * S],
      [0.018 * S, 0]
    ];
    const bladeGeo = makeBeveledExtrude(bladeOutline, 0.012 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
    });
    const dripGeo = new THREE.TorusGeometry(rShaft * 1.45, 0.005 * S, 6, 12);
    for (const [bTag, sz, feather] of [['fwd', 1, 0.18], ['aft', -1, -0.52]]) {
      const blade = markNamedPart(makeMesh(`kayak_paddle_blade_${bTag}`, bladeGeo, matGear));
      blade.position.set(paddleX, paddleY, sz * (shaftHalfL - 0.02 * S));
      blade.rotation.set(sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, 0, feather);
      animGroup.add(blade);

      const drip = makeMesh(`kayak_paddle_drip_${bTag}`, dripGeo, matRubber);
      drip.position.set(paddleX, paddleY, sz * (shaftHalfL - 0.08 * S));
      animGroup.add(drip);
    }
    bladeGeo.dispose(); dripGeo.dispose();

    // Twin Paddle Keeper Clips bridging pontoon to shaft
    const clipGeo = makeRoundedBox(0.085 * S, 0.044 * S, 0.052 * S, 0.010 * S, 1, 2.5);
    for (const [cIdx, cz] of [[1, -shaftHalfL * 0.46], [2, shaftHalfL * 0.46]]) {
      const clip = makeMesh(`kayak_paddle_clip_${cIdx}`, clipGeo, matRubber);
      clip.position.set(paddleX + 0.036 * S, paddleY - 0.006 * S, cz);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    // Stern Waterproof Roll-Top Dry Bag (asymmetric +X offset, subtle micro-tilt)
    const sternDeckY = (hullRockerY(0.46) + hullRockerY(0.89)) * 0.5 + L.rTube * 0.42 + 0.014 * S;
    const bagX = 0.045 * S;
    const bagZ = L.sternCargoZ;
    const bagTiltY = 0.14 + (rand() - 0.5) * 0.08;
    const bagGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.4, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.65, seed: 19
    });
    const dryBag = markNamedPart(makeMesh('kayak_dry_bag', bagGeo, matGear));
    dryBag.position.set(bagX, sternDeckY + 0.068 * S, bagZ);
    dryBag.rotation.set(0.06, bagTiltY, 0);
    animGroup.add(dryBag);
    bagGeo.dispose();

    const collarGeo = makeRoundedBox(0.155 * S, 0.034 * S, 0.038 * S, 0.008 * S, 1, 2.5);
    const bagCollar = makeMesh('kayak_dry_bag_collar', collarGeo, matRubber);
    bagCollar.position.set(bagX + Math.sin(bagTiltY) * 0.18 * S, sternDeckY + 0.085 * S, bagZ + Math.cos(bagTiltY) * 0.18 * S);
    bagCollar.rotation.y = bagTiltY;
    animGroup.add(bagCollar);
    collarGeo.dispose();

    // Bow Clip-On Marine Safety Lantern (asymmetric -X offset, day/night emissive beacon)
    const bowDeckY = (hullRockerY(0.46) + hullRockerY(0.89)) * 0.5 + L.rTube * 0.42 + 0.014 * S;
    const lanX = -0.055 * S;
    const lanZ = L.bowCargoZ;
    const lanBaseGeo = makeLatheProfile([
      [0, 0], [0.054 * S, 0], [0.054 * S, 0.026 * S], [0.046 * S, 0.032 * S], [0, 0.032 * S]
    ], 12);
    const lanBase = markNamedPart(makeMesh('kayak_lantern_base', lanBaseGeo, matRubber));
    lanBase.position.set(lanX, bowDeckY - 0.006 * S, lanZ);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanCoreGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.046 * S], [0.014 * S, 0.066 * S], [0, 0.068 * S]
    ], 10);
    const lanCore = markNamedPart(makeMesh('kayak_lantern_core', lanCoreGeo, matBeacon, false));
    lanCore.position.set(lanX, bowDeckY + 0.022 * S, lanZ);
    animGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.044 * S, 0.072 * S], [0.038 * S, 0.084 * S], [0, 0.084 * S]
    ], 12);
    const lanGlass = makeMesh('kayak_lantern_glass', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lanX, bowDeckY + 0.024 * S, lanZ);
    animGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.046 * S, 0.018 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]
    ], 12);
    const lanCap = makeMesh('kayak_lantern_cap', lanCapGeo, matMetal);
    lanCap.position.set(lanX, bowDeckY + 0.104 * S, lanZ);
    animGroup.add(lanCap);
    lanCapGeo.dispose();
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('seat_point', animGroup, [0, L.seatTopY, L.seat1Z], [0, 0, 0], {
    accepts: ['character_rider', 'character_driver', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + 0.04 * S, L.sternCargoZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.deckY + 0.04 * S, L.bowCargoZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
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