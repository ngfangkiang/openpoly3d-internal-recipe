// Asset: rolling_boulder_trap | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Kinetic dungeon rolling boulder trap with sloped stone chute, iron retention gate, pressure plate, and release lever.
// Rig: hinge_mechanism (lever_pivot, gate_pivot, boulder_slide_pivot -> boulder_roll_pivot).

export const meta = {
  id: 'rolling_boulder_trap',
  name: 'Rolling Boulder Trap',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'triggerable_hazard', 'customizable_colorway'],
  sceneTags: ['dungeon', 'trap', 'boulder', 'hazard', 'fantasy', 'mechanism', 'ruins'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front pressure plate pad for bait props, trigger pickups, or warning VFX',
    top_stack: 'Top center of the rear stone archway lintel for small statues or torches',
    interior_socket: 'Center of the rolling boulder for dust trail or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_crypt',
      options: ['ancient_crypt', 'obsidian_forge', 'mossy_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boulderRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasBoulderSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    releaseProgress: {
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
      label: 'Armed Crypt Boulder Trap',
      values: { colorway: 'ancient_crypt', accentColor: '', boulderRadius: 0.44, hasBoulderSpikes: true, releaseProgress: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Temple Chute',
      values: { colorway: 'mossy_temple', accentColor: '', boulderRadius: 0.36, hasBoulderSpikes: false, releaseProgress: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Colossal Obsidian Crusher',
      values: { colorway: 'obsidian_forge', accentColor: '', boulderRadius: 0.54, hasBoulderSpikes: true, releaseProgress: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Triggered Arcane Trap (Night)',
      values: { colorway: 'obsidian_forge', accentColor: '#00E5FF', boulderRadius: 0.46, hasBoulderSpikes: true, releaseProgress: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Smooth Relic Rolling Stone',
      values: { colorway: 'mossy_temple', accentColor: '#FF9E2C', boulderRadius: 0.50, hasBoulderSpikes: false, releaseProgress: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pressure_plate_switch',
    'floor_spike_trap',
    'wall_dart_dispenser',
    'dungeon_portcullis_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_crypt', 'obsidian_forge', 'mossy_temple'], 'ancient_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boulderRadius = clamp(options.boulderRadius, 0.36, 0.54, 0.44);
  const hasBoulderSpikes = options.hasBoulderSpikes !== undefined ? Boolean(options.hasBoulderSpikes) : true;
  const releaseProgress = clamp(options.releaseProgress, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boulderRadius, hasBoulderSpikes, releaseProgress, nightMode, scale: scaleVal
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
    ancient_crypt:  { stone: '#757D89', boulder: '#606875', trim: '#535A65', iron: '#3A414A', brass: '#D4A24C', wood: '#7D5432', rune: '#FF9E2C' },
    obsidian_forge: { stone: '#4B505B', boulder: '#3B3F4A', trim: '#636874', iron: '#2C313A', brass: '#C9943E', wood: '#5A3A22', rune: '#FF3B6B' },
    mossy_temple:   { stone: '#7E8578', boulder: '#687364', trim: '#596652', iron: '#434A48', brass: '#CFA855', wood: '#8A603A', rune: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_crypt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rBoulder = boulderRadius * S;
  const chuteInnerHalfW = rBoulder * 1.16 + 0.075 * S;
  const wallThick = 0.20 * S;
  const totalW = chuteInnerHalfW * 2 + wallThick * 2;
  const totalD = rBoulder * 4.4 + 0.44 * S;
  const plinthH = 0.14 * S;
  const rampSlopeRad = 0.185;
  const zFront = totalD * 0.5;
  const zRear = -totalD * 0.5;
  const zFrontApron = zFront - 0.42 * S;
  const zRampRear = zRear + 0.06 * S;
  const yTrackFront = plinthH + 0.02 * S;
  const yTrackRear = yTrackFront + (zFrontApron - zRampRear) * Math.tan(rampSlopeRad);
  const zStopFront = zRear + 0.24 * S;
  const zRest = zStopFront + rBoulder * 1.12;
  const yTrackRest = yTrackFront + (zFrontApron - zRest) * Math.tan(rampSlopeRad);
  const railH = 0.032 * S;
  const boulderRestY = yTrackRest + railH + rBoulder / Math.cos(rampSlopeRad);
  const slideMaxDist = Math.max(rBoulder * 1.25, (zFrontApron - 0.18 * S - zRest) / Math.cos(rampSlopeRad));
  const slideDist = releaseProgress * slideMaxDist;
  const slideDz = slideDist * Math.cos(rampSlopeRad);
  const slideDy = -slideDist * Math.sin(rampSlopeRad);
  const rollAngleRad = slideDist / rBoulder;
  const zArch = zRest + rBoulder * 0.96;
  const archBottomY = boulderRestY + rBoulder + 0.18 * S;
  const lintelH = 0.24 * S;
  const wallFrontH = plinthH + 0.34 * S;
  const wallRearH = yTrackRear + 0.40 * S;
  const gatePivotY = archBottomY - 0.02 * S;
  const gatePivotZ = zArch + 0.04 * S;
  const gateOpenRad = Math.min(1.0, releaseProgress * 2.4) * 1.48;
  const leverX = -(chuteInnerHalfW + wallThick + 0.035 * S);
  const leverY = plinthH + 0.42 * S;
  const leverZ = zArch + 0.38 * S;
  const plateZ = zFront - 0.22 * S;
  const plateW = Math.min(chuteInnerHalfW * 1.48, 0.72 * S);
  const plateD = 0.32 * S;
  const rWinch = 0.11 * S;

  const L = strictLayout({
    S, rBoulder, chuteInnerHalfW, wallThick, totalW, totalD, plinthH, rampSlopeRad,
    zFront, zRear, zFrontApron, zRampRear, yTrackFront, yTrackRear, zStopFront,
    zRest, yTrackRest, railH, boulderRestY, slideMaxDist, slideDist, slideDz, slideDy,
    rollAngleRad, zArch, archBottomY, lintelH, wallFrontH, wallRearH,
    gatePivotY, gatePivotZ, gateOpenRad, leverX, leverY, leverZ,
    plateZ, plateW, plateD, rWinch, hasBoulderSpikes
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_trap_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matBoulder = makeMat('mat_trap_boulder', 'primary_surface', {
    color: pal.boulder, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matTrim = makeMat('mat_trap_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matRune = makeMat('mat_trap_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_crypt;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_trap_stone) matByName.mat_trap_stone.color.set(p.stone);
    if (matByName.mat_trap_boulder) matByName.mat_trap_boulder.color.set(p.boulder);
    if (matByName.mat_trap_trim) matByName.mat_trap_trim.color.set(p.trim);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_rune) {
      matByName.mat_trap_rune.color.set(gHex);
      setDayEmissive(matByName.mat_trap_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_trap_rune, gHex, 1.45);
    }
  });

  // 1. Primary Masonry Base Plinth & Sloped Chute Bed
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.06 * S, L.plinthH, L.totalD + 0.06 * S, 0.018 * S, 2, smoothVal, 0.97));
  const plinthMesh = markNamedPart(makeMesh('trap_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rampPts = [
    [L.zRampRear, L.plinthH - 0.02 * S],
    [L.zFrontApron, L.plinthH - 0.02 * S],
    [L.zFrontApron, L.yTrackFront],
    [L.zRampRear, L.yTrackRear]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.chuteInnerHalfW * 2 + 0.06 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.01 * S, bevelSegments: 2
  }));
  const rampMesh = markNamedPart(makeMesh('trap_ramp_bed', rampGeo, matStone));
  animGroup.add(rampMesh);
  rampGeo.dispose();

  // Sloped Side Retaining Walls & Stepped Capstones
  const wallPts = [
    [L.zRear + 0.02 * S, L.plinthH - 0.02 * S],
    [L.zFrontApron + 0.04 * S, L.plinthH - 0.02 * S],
    [L.zFrontApron + 0.04 * S, L.wallFrontH],
    [L.zRear + 0.02 * S, L.wallRearH]
  ];
  const sideWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wallPts, L.wallThick, 0.016 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const capW = L.wallThick + 0.036 * S;
  const capH = 0.052 * S;
  const capLen = (L.zFrontApron - L.zRear) / Math.cos(L.rampSlopeRad);
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(capW, capH, capLen, 0.014 * S, 2, smoothVal));
  const ringGeo = new THREE.TorusGeometry(0.042 * S, 0.011 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.chuteInnerHalfW + L.wallThick * 0.5);
    const wall = markNamedPart(makeMesh(`trap_wall_${tag}`, sideWallGeo, matStone));
    wall.position.set(wallX, 0, 0);
    animGroup.add(wall);

    const cap = makeMesh(`trap_wall_cap_${tag}`, capGeo, matTrim);
    cap.position.set(wallX, (L.wallFrontH + L.wallRearH) * 0.5 + capH * 0.35, (L.zFrontApron + L.zRear) * 0.5);
    cap.rotation.x = L.rampSlopeRad;
    animGroup.add(cap);

    // Forged Iron Guide Rails on Chute Floor
    const railX = sx * L.rBoulder * 0.38;
    makeStrutBetween(
      `trap_guide_rail_${tag}`,
      [railX, L.yTrackRear + L.railH * 0.45, L.zRampRear + 0.08 * S],
      [railX, L.yTrackFront + L.railH * 0.45, L.zFrontApron - 0.03 * S],
      [0.024 * S, 0.024 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );

    // Anchor Rings & Masonry Rivets along outer wall flanks
    const ring = makeMesh(`trap_wall_ring_${tag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.chuteInnerHalfW + L.wallThick + 0.018 * S), L.plinthH + 0.28 * S, L.zFrontApron - 0.28 * S);
    animGroup.add(ring);

    for (const [rzIdx, rz] of [L.zFrontApron - 0.14 * S, L.zArch - 0.26 * S].entries()) {
      const yRivet = L.wallFrontH + (L.zFrontApron - rz) * Math.tan(L.rampSlopeRad) - 0.06 * S;
      const rv = makeMesh(`trap_wall_rivet_${tag}_${rzIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.chuteInnerHalfW + L.wallThick + 0.008 * S), yRivet, rz);
      animGroup.add(rv);
    }

    // Rear Buttresses for back_34 depth
    const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.wallRearH - L.plinthH, 0.22 * S, 0.014 * S, 1, 2.8, 0.72));
    const buttress = makeMesh(`trap_rear_buttress_${tag}`, buttressGeo, matTrim);
    buttress.position.set(wallX, L.plinthH + (L.wallRearH - L.plinthH) * 0.48, L.zRear - 0.04 * S);
    animGroup.add(buttress);
    buttressGeo.dispose();

    // Optional chute side deflector spikes when spiked tier is active
    if (L.hasBoulderSpikes) {
      const wallSpikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.032 * S, 0.11 * S, 6)));
      const wsp = makeMesh(`trap_chute_spike_${tag}`, wallSpikeGeo, matIron);
      wsp.position.set(sx * (L.chuteInnerHalfW + L.wallThick + 0.025 * S), L.wallFrontH + 0.03 * S, L.zFrontApron - 0.06 * S);
      wsp.rotation.z = -sx * 0.65;
      animGroup.add(wsp);
      wallSpikeGeo.dispose();
    }
    void sideIdx;
  }
  sideWallGeo.dispose(); capGeo.dispose(); ringGeo.dispose();

  // Rear Stop Block & Counterweight Winch Assembly (back_34 storytelling)
  const stopH = L.rBoulder * 0.85;
  const stopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteInnerHalfW * 2 + 0.08 * S, stopH, 0.22 * S, 0.016 * S, 2, smoothVal, 0.94));
  const stopMesh = markNamedPart(makeMesh('trap_rear_stop', stopGeo, matTrim));
  stopMesh.position.set(0, L.yTrackRear + stopH * 0.42, L.zRear + 0.13 * S);
  animGroup.add(stopMesh);
  stopGeo.dispose();

  const winchProfile = [
    [0, -0.34 * S], [L.rWinch * 1.18, -0.34 * S], [L.rWinch * 1.18, -0.28 * S],
    [L.rWinch * 0.88, -0.26 * S], [L.rWinch * 0.82, 0], [L.rWinch * 0.88, 0.26 * S],
    [L.rWinch * 1.18, 0.28 * S], [L.rWinch * 1.18, 0.34 * S], [0, 0.34 * S]
  ];
  const winchGeo = makeLatheProfile(winchProfile, 14);
  const winchMesh = markNamedPart(makeMesh('trap_rear_winch', winchGeo, matWood));
  winchMesh.rotation.z = Math.PI * 0.5;
  winchMesh.position.set(0, L.plinthH + 0.32 * S, L.zRear - 0.08 * S);
  animGroup.add(winchMesh);
  winchGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trap_winch_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.34 * S, L.plinthH + 0.32 * S, L.zRear - 0.08 * S],
      [sx * 0.36 * S, L.plinthH + 0.36 * S, L.zRear + 0.06 * S],
      [0.022 * S, 0.022 * S],
      matBrass,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Rear Stone Archway Cradle, Lintel Medallion & Top Braziers
  const pillarW = L.wallThick + 0.06 * S;
  const pillarD = 0.28 * S;
  const pillarBotY = L.plinthH + 0.12 * S;
  const pillarH = L.archBottomY - pillarBotY + 0.04 * S;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(pillarW, pillarH, pillarD, 0.018 * S, 2, smoothVal, 0.94));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(pillarW + 0.032 * S, 0.065 * S, pillarD + 0.032 * S, 0.010 * S, 1, 3.0));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.chuteInnerHalfW + L.wallThick * 0.5);
    const pillar = markNamedPart(makeMesh(`trap_arch_pillar_${tag}`, pillarGeo, matStone));
    pillar.position.set(px, pillarBotY + pillarH * 0.5, L.zArch);
    animGroup.add(pillar);

    const collar = makeMesh(`trap_pillar_collar_${tag}`, bracketGeo, matIron);
    collar.position.set(px, L.archBottomY - 0.08 * S, L.zArch);
    animGroup.add(collar);
  }
  pillarGeo.dispose(); bracketGeo.dispose();

  const lintelW = L.totalW + 0.16 * S;
  const lintelD = 0.34 * S;
  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(lintelW, L.lintelH, lintelD, 0.022 * S, 2, smoothVal, 1.05));
  const lintelMesh = markNamedPart(makeMesh('trap_arch_lintel', lintelGeo, matTrim));
  lintelMesh.position.set(0, L.archBottomY + L.lintelH * 0.5, L.zArch);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  // Circular Danger Medallion on Front Archway Lintel
  const medallionGeo = makeLatheProfile([
    [0, -0.012 * S], [0.105 * S, -0.012 * S], [0.11 * S, 0.014 * S], [0.095 * S, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const medallionMesh = markNamedPart(makeMesh('trap_lintel_medallion', medallionGeo, matBrass));
  medallionMesh.rotation.x = Math.PI * 0.5;
  medallionMesh.position.set(0, L.archBottomY + L.lintelH * 0.52, L.zArch + lintelD * 0.5 + 0.004 * S);
  animGroup.add(medallionMesh);
  medallionGeo.dispose();

  const matWarnDecal = makeCanvasDecal('mat_trap_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.80, h * 0.74);
    ctx2d.lineTo(w * 0.20, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#2B2F38';
    ctx2d.fillRect(w * 0.46, h * 0.36, w * 0.08, h * 0.20);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.65, w * 0.045, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('trap_warning_seal', medallionMesh, matWarnDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin Iron Rune Braziers atop Archway Lintel
  const brazierBowlGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.042 * S, 0.035 * S], [0.095 * S, 0.095 * S],
    [0.082 * S, 0.105 * S], [0.045 * S, 0.06 * S], [0, 0.06 * S]
  ], 12);
  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.chuteInnerHalfW + L.wallThick * 0.5);
    const by = L.archBottomY + L.lintelH - 0.01 * S;
    const bowl = makeMesh(`trap_brazier_${tag}`, brazierBowlGeo, matIron);
    bowl.position.set(bx, by, L.zArch);
    animGroup.add(bowl);

    const ember = makeMesh(`trap_brazier_ember_${tag}`, emberGeo, matRune, false);
    ember.position.set(bx, by + 0.10 * S, L.zArch);
    ember.rotation.set(0.3, sx * 0.5, 0.2);
    animGroup.add(ember);
  }
  brazierBowlGeo.dispose(); emberGeo.dispose();

  // 3. Front Pressure Plate & Recessed Trigger Pad (Kinetic Affordance)
  const triggerFrameGeo = makeRecessedPanel(L.plateW + 0.14 * S, 0.06 * S, L.plateD + 0.14 * S, 0.055 * S, 0.036 * S, 0.010 * S, { upAxis: '+y' });
  const triggerFrame = markNamedPart(makeMesh('trap_trigger_frame', triggerFrameGeo, matIron));
  triggerFrame.position.set(0, L.plinthH + 0.022 * S, L.plateZ);
  animGroup.add(triggerFrame);
  triggerFrameGeo.dispose();

  const plateDepressY = releaseProgress > 0.05 ? -0.016 * S : 0;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, 0.038 * S, L.plateD, 0.008 * S, 1, 2.8));
  const plateMesh = markNamedPart(makeMesh('trap_pressure_plate', plateGeo, matTrim));
  plateMesh.position.set(0, L.plinthH + 0.044 * S + plateDepressY, L.plateZ);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matPlateRuneDecal = makeCanvasDecal('mat_trap_plate_rune', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 36);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 36);
    ctx2d.lineTo(w * 0.22, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE082';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.28, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('trap_plate_rune_decal', plateMesh, matPlateRuneDecal, [L.plateW * 0.84, L.plateD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Mechanical Trip Rod linking Pressure Plate to Side Release Lever
  makeStrutBetween(
    'trap_trip_linkage',
    [-L.plateW * 0.5 - 0.04 * S, L.plinthH + 0.04 * S, L.plateZ],
    [L.leverX + 0.03 * S, L.plinthH + 0.08 * S, L.leverZ],
    [0.018 * S, 0.018 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'trap_trip_riser',
    [L.leverX + 0.03 * S, L.plinthH + 0.08 * S, L.leverZ],
    [L.leverX + 0.03 * S, L.leverY, L.leverZ],
    [0.018 * S, 0.018 * S],
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 4. Articulated Release Lever (lever_pivot — Hero Asymmetry on -X Wall)
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.22 * S, 0.22 * S, 0.014 * S, 2, 2.8));
  const leverHousing = markNamedPart(makeMesh('trap_lever_housing', leverHousingGeo, matIron));
  leverHousing.position.set(L.leverX + 0.035 * S, L.leverY, L.leverZ);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: releaseProgress
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-releaseProgress * 1.05, 0, 0] });

  const leverHubGeo = makeLatheProfile([[0, -0.045 * S], [0.052 * S, -0.045 * S], [0.052 * S, 0.045 * S], [0, 0.045 * S]], 12);
  const leverHub = makeMesh('trap_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween(
    'trap_lever_arm',
    [-0.02 * S, 0, 0],
    [-0.02 * S, 0.34 * S, 0.08 * S],
    [0.018 * S, 0.016 * S],
    matIron,
    { embed: 0.012 * S, radialSeg: 8, parent: leverOffset }
  );
  const gripGeo = makeLatheProfile([[0, -0.045 * S], [0.026 * S, -0.04 * S], [0.028 * S, 0.04 * S], [0, 0.045 * S]], 10);
  const leverGrip = makeMesh('trap_lever_grip', gripGeo, matWood);
  leverGrip.position.set(-0.02 * S, 0.27 * S, 0.062 * S);
  leverGrip.rotation.x = 0.23;
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const leverGem = makeMesh('trap_lever_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0))), matRune, false);
  leverGem.position.set(-0.02 * S, 0.36 * S, 0.088 * S);
  leverOffset.add(leverGem);

  // 5. Overhead Iron Retention Gate (gate_pivot — Swings Up on Trigger)
  const gatePivot = markNamedPart(mountPivotAtLocal('gate_pivot', animGroup, [0, L.gatePivotY, L.gatePivotZ], {
    role: 'retention_gate',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: releaseProgress
  }));
  const gateOffset = makeOffsetGroup(gatePivot, 'gate_open_offset', { rot: [-L.gateOpenRad, 0, 0] });

  const gateSpan = L.chuteInnerHalfW * 1.92;
  const gateDrop = L.gatePivotY - (L.boulderRestY + L.rBoulder * 0.14);
  const gateTopBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(gateSpan, 0.055 * S, 0.055 * S, 0.010 * S, 1, 3.0));
  const gateTopBar = markNamedPart(makeMesh('trap_gate_crossbar', gateTopBarGeo, matIron));
  gateTopBar.position.set(0, -gateDrop * 0.85, 0);
  gateOffset.add(gateTopBar);
  gateTopBarGeo.dispose();

  for (const bx of [-gateSpan * 0.38, 0, gateSpan * 0.38]) {
    makeStrutBetween(
      `trap_gate_bar_${bx === 0 ? 'c' : bx > 0 ? 'l' : 'r'}`,
      [bx, 0, 0],
      [bx, -gateDrop, 0],
      [0.020 * S, 0.018 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: gateOffset }
    );
  }
  for (const sx of [-1, 1]) {
    const hingeKnuckle = makeMesh(`trap_gate_hinge_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    hingeKnuckle.scale.set(1.6, 1.6, 1.6);
    hingeKnuckle.position.set(sx * gateSpan * 0.38, 0, 0);
    gateOffset.add(hingeKnuckle);
  }
  rivetGeo.dispose();

  // 6. Hero Rolling Boulder (boulder_slide_pivot -> boulder_roll_pivot)
  const boulderSlidePivot = markNamedPart(mountPivotAtLocal('boulder_slide_pivot', animGroup, [0, L.boulderRestY, L.zRest], {
    role: 'boulder_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, -Math.sin(L.rampSlopeRad), Math.cos(L.rampSlopeRad)],
    limitsMeters: { z: [0, L.slideMaxDist] },
    defaultOpenRatio: releaseProgress
  }));
  const boulderSlideOffset = makeOffsetGroup(boulderSlidePivot, 'boulder_slide_offset', { pos: [0, L.slideDy, L.slideDz] });

  const boulderRollPivot = markNamedPart(mountPivotAtLocal('boulder_roll_pivot', boulderSlideOffset, [0, 0, 0], {
    role: 'boulder_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const boulderRollOffset = makeOffsetGroup(boulderRollPivot, 'boulder_roll_offset', { rot: [L.rollAngleRad, 0, 0] });

  const boulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder, {
    wSeg: 14, hSeg: 10, amp: 0.075, freq: 2.5, scaleX: 1.02, scaleY: 0.99, scaleZ: 1.01, seed: 42
  })));
  const boulderMesh = markNamedPart(makeMesh('trap_rolling_boulder', boulderGeo, matBoulder));
  boulderRollOffset.add(boulderMesh);
  boulderGeo.dispose();

  // Sculpted stone crag bosses for unmistakable visual rolling cues
  const cragGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rBoulder * 0.24, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, seed: 19
  })));
  const cragDirs = [
    [0.65, 0.55, 0.52], [-0.62, 0.48, -0.62], [0.58, -0.58, -0.57],
    [-0.55, -0.60, 0.58], [0.0, 0.92, -0.39], [0.0, -0.92, 0.39]
  ];
  for (const [ci, dir] of cragDirs.entries()) {
    const v = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize();
    const crag = makeMesh(`boulder_crag_${ci + 1}`, cragGeo, matTrim);
    crag.position.copy(v).multiplyScalar(L.rBoulder * 0.84);
    crag.rotation.set(rand() * 0.5, rand() * 0.5, rand() * 0.5);
    boulderRollOffset.add(crag);
  }
  cragGeo.dispose();

  // Optional Iron Strapping Bands & Forged Spikes (Structure Knob)
  if (L.hasBoulderSpikes) {
    const bandGeo = new THREE.TorusGeometry(L.rBoulder * 1.01, 0.024 * S, 8, 22);
    const bandZ = makeMesh('boulder_iron_band_z', bandGeo, matIron);
    boulderRollOffset.add(bandZ);
    const bandX = makeMesh('boulder_iron_band_x', bandGeo, matIron);
    bandX.rotation.y = Math.PI * 0.5;
    boulderRollOffset.add(bandX);
    bandGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.038 * S, 0.095 * S, 6)));
    const spikeDirs = [
      [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
      [0.707, 0.707, 0], [-0.707, 0.707, 0], [0.707, -0.707, 0], [-0.707, -0.707, 0],
      [0, 0.707, 0.707], [0, -0.707, -0.707]
    ];
    const upAxis = new THREE.Vector3(0, 1, 0);
    for (const [si, dir] of spikeDirs.entries()) {
      const v = new THREE.Vector3(dir[0], dir[1], dir[2]).normalize();
      const sp = makeMesh(`boulder_spike_${si + 1}`, spikeGeo, matBrass);
      sp.position.copy(v).multiplyScalar(L.rBoulder * 0.99);
      sp.quaternion.setFromUnitVectors(upAxis, v);
      boulderRollOffset.add(sp);
    }
    spikeGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.065 * S + plateDepressY, L.plateZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archBottomY + L.lintelH, L.zArch], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', boulderRollOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, rampMesh], {
    name: 'col_trap_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lintelMesh, {
    name: 'col_trap_arch',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addCollider({
    name: 'col_boulder',
    type: 'sphere',
    parentNode: boulderRollOffset,
    center: [0, 0, 0],
    radius: L.rBoulder * (L.hasBoulderSpikes ? 1.06 : 1.0),
    layer: 'mechanism'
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