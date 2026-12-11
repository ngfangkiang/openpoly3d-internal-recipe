// Asset: skateboard_ramp | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Quarter-pipe skateboard ramp with steel coping, diamond-plate toe lip, rear A-frame bracing,
// recessed storage cubby, optional safety rail, side grind ledge, and day/night LED accents.

export const meta = {
  id: 'skateboard_ramp',
  name: 'Skateboard Quarter-Pipe Ramp',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'skate_ramp', 'grind_coping', 'customizable_colorway'],
  sceneTags: ['skatepark', 'skateboard', 'ramp', 'quarter_pipe', 'street', 'minigame', 'urban', 'sport'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level entry threshold at front toe lip for skater approach or trail VFX',
    top_stack: 'Center of the upper flat deck platform for props, boomboxes, or drop-in anchors',
    slot_1: 'Upper deck corner mount for cones, skate wax, or spare board props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_birch',
      options: ['street_birch', 'neon_park', 'concrete_urban']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rampWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.4,
      max: 2.8,
      step: 0.1
    },
    rampHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.2,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    hasSafetyRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideLedge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Street Birch Quarter-Pipe',
      values: { colorway: 'street_birch', accentColor: '', rampWidth: 2.0, rampHeight: 1.2, hasSafetyRail: true, hasSideLedge: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Mini Launch Ramp',
      values: { colorway: 'concrete_urban', accentColor: '', rampWidth: 1.4, rampHeight: 0.85, hasSafetyRail: false, hasSideLedge: false, nightMode: false }
    },
    grand_max: {
      label: 'Pro Vert Park Ramp',
      values: { colorway: 'neon_park', accentColor: '', rampWidth: 2.8, rampHeight: 1.65, hasSafetyRail: true, hasSideLedge: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Session Neon Ramp',
      values: { colorway: 'neon_park', accentColor: '#00E5FF', rampWidth: 2.2, rampHeight: 1.3, hasSafetyRail: true, hasSideLedge: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Street Grind Ramp',
      values: { colorway: 'street_birch', accentColor: '#FF9E2C', rampWidth: 2.4, rampHeight: 1.05, hasSafetyRail: false, hasSideLedge: true, nightMode: false }
    }
  },
  relatedAssets: [
    'skatepark_grind_rail',
    'stylized_skateboard',
    'skatepark_funbox_ledge',
    'street_traffic_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_birch', 'neon_park', 'concrete_urban'], 'street_birch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rampWidth = clamp(options.rampWidth, 1.4, 2.8, 2.0);
  const rampHeight = clamp(options.rampHeight, 0.85, 1.65, 1.2);
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
  const hasSideLedge = options.hasSideLedge !== undefined ? Boolean(options.hasSideLedge) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rampWidth, rampHeight, hasSafetyRail, hasSideLedge, nightMode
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
    street_birch: {
      plywood: '#C89B65',
      paint: '#2F6FD6',
      trim: '#FF6B35',
      griptape: '#2C313A',
      steel: '#B8C4D0',
      iron: '#3A414A',
      emissive: '#FF9E2C'
    },
    neon_park: {
      plywood: '#B08A68',
      paint: '#3B2E5A',
      trim: '#FF3B6B',
      griptape: '#242830',
      steel: '#C4D0DC',
      iron: '#343B46',
      emissive: '#00E5FF'
    },
    concrete_urban: {
      plywood: '#9EA6B0',
      paint: '#5A6472',
      trim: '#E8B838',
      griptape: '#2A2E35',
      steel: '#B4C0CC',
      iron: '#3A404A',
      emissive: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_birch;
  const glowHex = resolveHex(accentColor, pal.emissive);
  const trimHex = resolveHex(accentColor, pal.trim);

  const S = clamp(rampHeight / 1.2, 0.78, 1.32, 1.0);
  const rampW = rampWidth;
  const rampH = rampHeight;
  const footH = 0.036 * S;
  const deckD = clamp(0.56 * S, 0.44, 0.74, 0.56);
  const transD = clamp(rampH * 1.28, 1.05, 2.10, 1.54);
  const rampD = deckD + transD;
  const halfD = rampD * 0.5;
  const deckFrontZ = -halfD + deckD;
  const deckCenterZ = -halfD + deckD * 0.5;
  const toeH = 0.024 * S;
  const rCoping = 0.032 * S;
  const railH = 0.74 * S;
  const rRail = 0.022 * S;
  const ledgeW = 0.40 * S;
  const ledgeH = clamp(rampH * 0.42, 0.36, 0.62, 0.48);
  const ledgeD = rampD * 0.68;
  const slopePitchRad = Math.atan2(rampH - footH, transD);

  const L = strictLayout({
    S, rampW, rampH, footH, deckD, transD, rampD, halfD,
    deckFrontZ, deckCenterZ, toeH, rCoping, railH, rRail,
    ledgeW, ledgeH, ledgeD, slopePitchRad,
    hasSafetyRail, hasSideLedge
  });

  const matPlywood = makeMat('mat_ramp_plywood', 'wood_natural', {
    color: pal.plywood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matPaint = makeMat('mat_ramp_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.46, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_ramp_trim', 'secondary_trim', {
    color: trimHex, roughness: 0.40, metalness: 0.06
  });
  const matGrip = makeMat('mat_ramp_griptape', 'stone_mineral', {
    color: pal.griptape, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_ramp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_ramp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matEmissive = makeMat('mat_ramp_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_birch;
    const gHex = rHex(applied.accentColor, p.emissive);
    const tHex = rHex(applied.accentColor, p.trim);
    if (matByName.mat_ramp_plywood) matByName.mat_ramp_plywood.color.set(p.plywood);
    if (matByName.mat_ramp_paint) matByName.mat_ramp_paint.color.set(p.paint);
    if (matByName.mat_ramp_trim) matByName.mat_ramp_trim.color.set(tHex);
    if (matByName.mat_ramp_griptape) matByName.mat_ramp_griptape.color.set(p.griptape);
    if (matByName.mat_ramp_steel) matByName.mat_ramp_steel.color.set(p.steel);
    if (matByName.mat_ramp_iron) matByName.mat_ramp_iron.color.set(p.iron);
    if (matByName.mat_ramp_emissive) {
      matByName.mat_ramp_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_ramp_emissive, gHex, 0.14);
      setNightEmissive(matByName.mat_ramp_emissive, gHex, 1.45);
    }
  });

  // 1. Primary Quarter-Pipe Ramp Body (Concave Transition Profile along +Z)
  const buildRampProfile = (insetBottom, insetTop, insetFront, insetRear) => {
    const zRear = -L.halfD + insetRear;
    const zFront = L.halfD - insetFront;
    const zDeck = L.deckFrontZ;
    const yBot = L.footH + insetBottom;
    const yTop = L.rampH - insetTop;
    const yToe = yBot + L.toeH;
    const maxAng = Math.PI * 0.44;
    const sinMax = Math.sin(maxAng);
    const cosDropMax = 1.0 - Math.cos(maxAng);
    const pts = [
      [zRear, yBot],
      [zFront, yBot],
      [zFront, yToe]
    ];
    const segs = 12;
    for (let i = 1; i <= segs; i++) {
      const t = i / segs;
      const ang = t * maxAng;
      const u = zFront - (zFront - zDeck) * (Math.sin(ang) / sinMax);
      const v = yToe + (yTop - yToe) * ((1.0 - Math.cos(ang)) / cosDropMax);
      pts.push([u, v]);
    }
    pts.push([zRear, yTop]);
    return pts;
  };

  const coreProfile = buildRampProfile(0, 0, 0, 0);
  const rampCoreGeo = makeBeveledExtrude(coreProfile, L.rampW, 0.014 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  });
  const rampCore = markNamedPart(makeMesh('ramp_core', rampCoreGeo, matPlywood));
  animGroup.add(rampCore);
  rampCoreGeo.dispose();

  // 2. Sculpted Painted Outer Side Cheeks (Inset from top/rear edges so zero coplanar Z-fighting)
  const cheekProfile = buildRampProfile(0.018 * S, 0.022 * S, 0.022 * S, 0.022 * S);
  const cheekThick = 0.032 * S;
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekProfile, cheekThick, 0.008 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const cheekMeshes = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`ramp_cheek_${tag}`, cheekGeo, matPaint));
    cheek.position.set(sx * (L.rampW * 0.5 + cheekThick * 0.35), 0, 0);
    animGroup.add(cheek);
    cheekMeshes[tag] = cheek;
  }
  cheekGeo.dispose();

  // Side Decal Mounting Boards (Flat solid lower-rear quadrant panels for guaranteed clean decals)
  const sideBoardW = 0.018 * S;
  const sideBoardH = clamp(L.rampH * 0.44, 0.32, 0.62, 0.46);
  const sideBoardD = clamp(L.rampD * 0.42, 0.64, 1.10, 0.84);
  const sideBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideBoardW, sideBoardH, sideBoardD, 0.006 * S, 2, 2.4));

  const matSideDecal = makeCanvasDecal('mat_ramp_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = trimHex;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.lineTo(w * 0.36, h * 0.16);
    ctx2d.lineTo(w * 0.48, h * 0.16);
    ctx2d.lineTo(w * 0.12, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VERT ZONE', w * 0.56, h * 0.44, w * 0.74);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('SKATE PARK 01', w * 0.56, h * 0.74, w * 0.72);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06 });

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const board = makeMesh(`ramp_side_board_${tag}`, sideBoardGeo, matIron);
    const boardX = sx * (L.rampW * 0.5 + cheekThick * 0.85 + sideBoardW * 0.35);
    const boardY = L.footH + sideBoardH * 0.5 + 0.14 * S;
    const boardZ = -L.halfD + sideBoardD * 0.5 + 0.14 * S;
    board.position.set(boardX, boardY, boardZ);
    animGroup.add(board);

    mountSurfaceDecal(`ramp_decal_side_${tag}`, board, matSideDecal, [sideBoardD * 0.88, sideBoardH * 0.84], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  sideBoardGeo.dispose();

  // 3. Brushed Steel Coping Pipe + End Collars
  const copingHalfW = L.rampW * 0.5 + 0.048 * S;
  const copingGeo = makeLatheProfile([
    [0, -copingHalfW],
    [L.rCoping * 0.82, -copingHalfW],
    [L.rCoping, -copingHalfW + 0.012 * S],
    [L.rCoping, copingHalfW - 0.012 * S],
    [L.rCoping * 0.82, copingHalfW],
    [0, copingHalfW]
  ], 16);
  const copingMesh = markNamedPart(makeMesh('ramp_coping_pipe', copingGeo, matSteel));
  copingMesh.rotation.z = -Math.PI * 0.5;
  copingMesh.position.set(0, L.rampH + L.rCoping * 0.32, L.deckFrontZ + L.rCoping * 0.28);
  animGroup.add(copingMesh);
  copingGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rCoping * 1.28, -0.022 * S],
    [L.rCoping * 1.28, 0.022 * S],
    [0, 0.022 * S]
  ], 14));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const collar = makeMesh(`ramp_coping_collar_${tag}`, collarGeo, matTrim);
    collar.rotation.z = -Math.PI * 0.5;
    collar.position.set(sx * (L.rampW * 0.5 + cheekThick * 0.55), L.rampH + L.rCoping * 0.32, L.deckFrontZ + L.rCoping * 0.28);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  // 4. Front Beveled Steel Entry Threshold (Toe Plate) + Chunky Rivets
  const toePlateD = 0.18 * S;
  const toePlateProfile = [
    [-toePlateD * 0.5, 0],
    [toePlateD * 0.5, 0],
    [toePlateD * 0.5, 0.008 * S],
    [-toePlateD * 0.5, L.footH + L.toeH + 0.006 * S]
  ];
  const toePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toePlateProfile, L.rampW - 0.04 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const toePlate = markNamedPart(makeMesh('ramp_toe_plate', toePlateGeo, matSteel));
  toePlate.position.set(0, 0, L.halfD + toePlateD * 0.36);
  animGroup.add(toePlate);
  toePlateGeo.dispose();

  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rivetCount = 5;
  for (let i = 0; i < rivetCount; i++) {
    const frac = rivetCount > 1 ? i / (rivetCount - 1) : 0.5;
    const rx = (frac - 0.5) * (L.rampW - 0.24 * S);
    const rv = makeMesh(`ramp_toe_rivet_${i + 1}`, rivetGeo, matIron);
    rv.position.set(rx, L.footH * 0.85, L.halfD + toePlateD * 0.18);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 5. Top Deck Grip Tape Strip + Launch Chevron Decal
  const gripW = L.rampW - 0.08 * S;
  const gripD = L.deckD - 0.10 * S;
  const gripH = 0.014 * S;
  const gripGeo = makeRoundedBox(gripW, gripH, gripD, 0.005 * S, 1, 2.6);
  const gripMesh = markNamedPart(makeMesh('ramp_deck_griptape', gripGeo, matGrip));
  gripMesh.position.set(0, L.rampH + gripH * 0.45, L.deckCenterZ - 0.015 * S);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const matDeckDecal = makeCanvasDecal('mat_ramp_deck_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = trimHex;
    for (let i = 0; i < 3; i++) {
      const y = h * (0.24 + i * 0.24);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.24, y - 16);
      ctx2d.lineTo(w * 0.50, y + 18);
      ctx2d.lineTo(w * 0.76, y - 16);
      ctx2d.lineTo(w * 0.76, y + 2);
      ctx2d.lineTo(w * 0.50, y + 36);
      ctx2d.lineTo(w * 0.24, y + 2);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('ramp_decal_deck', gripMesh, matDeckDecal, [gripD * 0.76, gripD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Heavy Rubberized Base Leveling Feet (4 Corners)
  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.20 * S, 0.010 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`ramp_foot_${fTag}`, footPadGeo, matGrip);
      foot.position.set(
        sx * (L.rampW * 0.5 - 0.10 * S),
        L.footH * 0.5,
        sz > 0 ? (L.halfD - 0.16 * S) : (-L.halfD + 0.12 * S)
      );
      animGroup.add(foot);
    }
  }
  footPadGeo.dispose();

  // 7. Back-3/4 Architectural Framing, X-Bracing & Recessed Storage Cubby
  const rearZ = -L.halfD;
  const studW = 0.072 * S;
  const studD = 0.056 * S;
  const studH = L.rampH - L.footH - 0.03 * S;
  const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(studW, studH, studD, 0.008 * S, 2, 2.6));
  for (const [tag, xPos] of [['l', -L.rampW * 0.44], ['r', L.rampW * 0.44]]) {
    const stud = makeMesh(`ramp_rear_stud_${tag}`, studGeo, matIron);
    stud.position.set(xPos, L.footH + studH * 0.5 + 0.01 * S, rearZ - studD * 0.38);
    animGroup.add(stud);
  }
  studGeo.dispose();

  const ledgerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rampW * 0.94, 0.075 * S, 0.062 * S, 0.008 * S, 2, 2.6));
  const ledger = markNamedPart(makeMesh('ramp_rear_ledger', ledgerGeo, matIron));
  ledger.position.set(0, L.rampH - 0.09 * S, rearZ - 0.026 * S);
  animGroup.add(ledger);
  ledgerGeo.dispose();

  // Diagonal Steel X-Braces on Back Wall
  const braceZ = rearZ - 0.032 * S;
  const braceHalfX = L.rampW * 0.42;
  const braceBotY = L.footH + 0.08 * S;
  const braceTopY = L.rampH - 0.10 * S;
  makeStrutBetween('ramp_rear_brace_1', [-braceHalfX, braceBotY, braceZ], [braceHalfX, braceTopY, braceZ], 0.018 * S, matSteel, {
    embed: 0.018 * S, parent: animGroup
  });
  makeStrutBetween('ramp_rear_brace_2', [braceHalfX, braceBotY, braceZ - 0.012 * S], [-braceHalfX, braceTopY, braceZ - 0.012 * S], 0.018 * S, matSteel, {
    embed: 0.018 * S, parent: animGroup
  });

  // Recessed Rear Storage Cubby (for spare wheels & skate tools)
  const cubbyW = clamp(L.rampW * 0.34, 0.44, 0.78, 0.58);
  const cubbyH = clamp(L.rampH * 0.36, 0.28, 0.52, 0.40);
  const cubbyD = 0.09 * S;
  const cubbyGeo = makeRecessedPanel(cubbyW, cubbyH, cubbyD, 0.036 * S, cubbyD * 0.68, 0.008 * S, { upAxis: '-z' });
  const cubby = markNamedPart(makeMesh('ramp_rear_cubby', cubbyGeo, matPaint));
  cubby.position.set(0, L.footH + cubbyH * 0.5 + 0.09 * S, rearZ - cubbyD * 0.32);
  animGroup.add(cubby);
  cubbyGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const latch = makeMesh('ramp_cubby_latch', latchGeo, matTrim);
  latch.position.set(0, L.footH + cubbyH + 0.072 * S, rearZ - cubbyD * 0.78);
  animGroup.add(latch);
  latchGeo.dispose();

  // Spare skateboard wheels tucked neatly inside the rear cubby
  const rWheel = 0.036 * S;
  const wheelGeo = makeLatheProfile([
    [0, -0.022 * S],
    [rWheel, -0.022 * S],
    [rWheel, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  for (const [idx, wx] of [[1, -0.09 * S], [2, 0.09 * S]]) {
    const wh = makeMesh(`ramp_spare_wheel_${idx}`, wheelGeo, matTrim);
    wh.rotation.x = Math.PI * 0.5;
    wh.position.set(wx, L.footH + 0.145 * S + rWheel, rearZ - cubbyD * 0.26);
    animGroup.add(wh);
  }
  wheelGeo.dispose();

  // 8. Localized Day/Night LED Accent Strips along Transition Side Cheeks (<= 10% emissive rule)
  const ledStripGeo = makeRoundedBox(0.016 * S, 0.032 * S, sideBoardD * 0.82, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const led = markNamedPart(makeMesh(`ramp_led_strip_${tag}`, ledStripGeo, matEmissive, false));
    led.position.set(
      sx * (L.rampW * 0.5 + cheekThick * 0.88),
      L.footH + sideBoardH + 0.18 * S,
      -L.halfD + sideBoardD * 0.5 + 0.14 * S
    );
    animGroup.add(led);
  }
  ledStripGeo.dispose();

  // 9. Optional Tubular Steel Safety Guardrail + Rear Signage (hasSafetyRail structure knob)
  if (L.hasSafetyRail) {
    const railZ = -L.halfD + 0.055 * S;
    const railSideZ = L.deckFrontZ + 0.12 * S;
    const railHalfX = L.rampW * 0.5 - 0.065 * S;
    const topBarY = L.rampH + L.railH;
    const midBarY = L.rampH + L.railH * 0.52;

    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.020 * S, 0.088 * S, 0.006 * S, 1, 2.6));
    const postPts = [
      ['bl', -railHalfX, railZ],
      ['bm', 0, railZ],
      ['br', railHalfX, railZ],
      ['fl', -railHalfX, railSideZ],
      ['fr', railHalfX, railSideZ]
    ];
    for (const [pTag, px, pz] of postPts) {
      const flange = makeMesh(`ramp_rail_flange_${pTag}`, flangeGeo, matIron);
      flange.position.set(px, L.rampH + 0.010 * S, pz);
      animGroup.add(flange);

      makeStrutBetween(`ramp_rail_post_${pTag}`, [px, L.rampH, pz], [px, topBarY, pz], L.rRail, matSteel, {
        embedA: 0.015 * S, embedB: 0.005 * S, radialSeg: 10, parent: animGroup
      });
    }
    flangeGeo.dispose();

    // Continuous U-shaped Top & Mid Guardrail Tubes
    const topRailPath = [
      [-railHalfX, topBarY, railSideZ],
      [-railHalfX, topBarY, railZ],
      [railHalfX, topBarY, railZ],
      [railHalfX, topBarY, railSideZ]
    ];
    const topRailGeo = makeTaperedTube(topRailPath, L.rRail * 1.12, 24, 10, { capEnds: true });
    const topRail = markNamedPart(makeMesh('ramp_safety_rail_top', topRailGeo, matSteel));
    animGroup.add(topRail);
    topRailGeo.dispose();

    const midRailPath = [
      [-railHalfX, midBarY, railSideZ],
      [-railHalfX, midBarY, railZ],
      [railHalfX, midBarY, railZ],
      [railHalfX, midBarY, railSideZ]
    ];
    const midRailGeo = makeTaperedTube(midRailPath, L.rRail * 0.86, 24, 10, { capEnds: true });
    const midRail = makeMesh('ramp_safety_rail_mid', midRailGeo, matIron);
    animGroup.add(midRail);
    midRailGeo.dispose();

    // Corner Deck Beacon Lamps on Rear Top Corners (localized nightMode glow)
    const lampPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.068 * S, 0.010 * S, 2, 2.4));
    const lampLensGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const pod = makeMesh(`ramp_deck_lamp_${tag}`, lampPodGeo, matIron);
      pod.position.set(sx * railHalfX, topBarY + 0.028 * S, railZ);
      animGroup.add(pod);

      const lens = makeMesh(`ramp_deck_lens_${tag}`, lampLensGeo, matEmissive, false);
      lens.position.set(sx * railHalfX, topBarY + 0.048 * S, railZ);
      animGroup.add(lens);
    }
    lampPodGeo.dispose();
    lampLensGeo.dispose();

    // Rear Guardrail Caution Signboard with Canvas Decal
    const signW = clamp(L.rampW * 0.42, 0.54, 0.92, 0.72);
    const signH = 0.24 * S;
    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.024 * S, 0.006 * S, 1, 2.6));
    const signMesh = markNamedPart(makeMesh('ramp_rear_sign', signGeo, matIron));
    signMesh.position.set(0, midBarY + 0.14 * S, railZ - 0.018 * S);
    animGroup.add(signMesh);
    signGeo.dispose();

    const matRearSignDecal = makeCanvasDecal('mat_ramp_rear_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8B838';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#22262E';
      for (let i = -2; i < 12; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo(i * 42, 0);
        ctx2d.lineTo(i * 42 + 18, 0);
        ctx2d.lineTo(i * 42 - 10, 26);
        ctx2d.lineTo(i * 42 - 28, 26);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillRect(14, 34, w - 28, h - 48);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DROP IN', w * 0.5, h * 0.62, w * 0.78);
    }, { width: 256, height: 128, roughness: 0.46, metalness: 0.05 });

    mountSurfaceDecal('ramp_decal_rear_sign', signMesh, matRearSignDecal, [signW * 0.90, signH * 0.86], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 10. Optional Asymmetric Side Grind Ledge + Spray-Can Caddy (hasSideLedge structure knob)
  if (L.hasSideLedge) {
    const ledgeX = L.rampW * 0.5 + cheekThick * 0.78 + L.ledgeW * 0.5;
    const ledgeZ = -L.halfD + L.ledgeD * 0.5 + 0.04 * S;

    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.016 * S, 2, 2.4));
    const ledgeMesh = markNamedPart(makeMesh('ramp_side_ledge', ledgeGeo, matPaint));
    ledgeMesh.position.set(ledgeX, L.footH + L.ledgeH * 0.5, ledgeZ);
    animGroup.add(ledgeMesh);
    ledgeGeo.dispose();

    const ledgeFootGeo = makeRoundedBox(L.ledgeW - 0.04 * S, L.footH, L.ledgeD - 0.06 * S, 0.008 * S, 1, 2.4);
    const ledgeFoot = makeMesh('ramp_side_ledge_base', ledgeFootGeo, matGrip);
    ledgeFoot.position.set(ledgeX, L.footH * 0.5, ledgeZ);
    animGroup.add(ledgeFoot);
    ledgeFootGeo.dispose();

    // Brushed Steel Angle-Iron Grind Coping along Outer Ledge Edge
    const angleCopingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.042 * S, L.ledgeD + 0.024 * S, 0.006 * S, 2, 2.8));
    const angleCoping = markNamedPart(makeMesh('ramp_ledge_coping', angleCopingGeo, matSteel));
    angleCoping.position.set(ledgeX + L.ledgeW * 0.5 - 0.012 * S, L.footH + L.ledgeH - 0.006 * S, ledgeZ);
    animGroup.add(angleCoping);
    angleCopingGeo.dispose();

    // Asymmetric Storytelling Accent: Two Spray-Paint Cans resting on the rear of the grind ledge
    const rCan = 0.030 * S;
    const canH = 0.145 * S;
    const canGeo = makeLatheProfile([
      [0, 0],
      [rCan, 0],
      [rCan, canH * 0.78],
      [rCan * 0.65, canH * 0.90],
      [rCan * 0.58, canH],
      [0, canH]
    ], 12);
    const can1 = makeMesh('ramp_spray_can_1', canGeo, matTrim);
    can1.position.set(ledgeX - 0.04 * S, L.footH + L.ledgeH - 0.004 * S, ledgeZ - L.ledgeD * 0.34);
    can1.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(can1);

    const can2 = makeMesh('ramp_spray_can_2', canGeo, matSteel);
    can2.position.set(ledgeX + 0.05 * S, L.footH + L.ledgeH - 0.004 * S, ledgeZ - L.ledgeD * 0.25);
    can2.rotation.y = (rand() - 0.5) * 0.4;
    animGroup.add(can2);
    canGeo.dispose();
  }

  // 11. Strongly-Bound Standard Sockets
  addSocket('front_entry', animGroup, [0, 0, L.halfD + 0.14 * S], [0, 0, 0], {
    accepts: ['character_rider', 'vfx_trail']
  });
  addSocket('top_stack', animGroup, [0, L.rampH + 0.014 * S, L.deckCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rampW * 0.34, L.rampH + 0.014 * S, L.deckCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // 12. Low-Poly Analytical Colliders (with OBB rot for sloped transition)
  addCollider({
    name: 'col_ramp_deck',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rampH * 0.5, L.deckCenterZ],
    halfExtents: [L.rampW * 0.5 + 0.04 * S, L.rampH * 0.5, L.deckD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ramp_slope',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rampH * 0.34, L.deckFrontZ + L.transD * 0.5],
    rot: [L.slopePitchRad, 0, 0],
    halfExtents: [L.rampW * 0.5 + 0.03 * S, 0.14 * S, Math.hypot(L.transD, L.rampH) * 0.48],
    layer: 'prop'
  });
  if (L.hasSafetyRail) {
    addCollider({
      name: 'col_ramp_rail',
      type: 'box',
      parentNode: animGroup,
      center: [0, L.rampH + L.railH * 0.5, -L.halfD + 0.055 * S],
      halfExtents: [L.rampW * 0.5, L.railH * 0.5, 0.05 * S],
      layer: 'prop'
    });
  }
  if (L.hasSideLedge) {
    addCollider({
      name: 'col_ramp_side_ledge',
      type: 'box',
      parentNode: animGroup,
      center: [L.rampW * 0.5 + 0.025 * S + L.ledgeW * 0.5, (L.footH + L.ledgeH) * 0.5, -L.halfD + L.ledgeD * 0.5 + 0.04 * S],
      halfExtents: [L.ledgeW * 0.5, (L.footH + L.ledgeH) * 0.5, L.ledgeD * 0.5],
      layer: 'prop'
    });
  }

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