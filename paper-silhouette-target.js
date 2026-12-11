// Asset: paper_silhouette_target | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Hinged shooting-range paper silhouette target on weighted steel-and-timber stand with knockdown frame.
// Target budget: ~48 meshes, ~5,500 tris, hinge_mechanism (lever_pivot), 3 sockets, 2 colliders.

export const meta = {
  id: 'paper_silhouette_target',
  name: 'Paper Silhouette Target',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'knockdown_target', 'shooting_range_trigger', 'customizable_colorway'],
  sceneTags: ['range', 'target', 'silhouette', 'paper', 'training', 'trigger', 'tactical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Center-mass bullseye impact anchor on front paper face for hit VFX or scoring markers',
    top_stack: 'Top center of target backing board for range flags, timers, or status icons',
    interior_socket: 'Base utility deck anchor for spare ammo boxes, tape rolls, or small range props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_range',
      options: ['tactical_range', 'police_academy', 'vintage_wood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    targetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.68,
      min: 1.35,
      max: 2.05,
      step: 0.05
    },
    hasRangeAccessories: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    knockdownAmount: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Range Stand',
      values: { colorway: 'tactical_range', accentColor: '', targetHeight: 1.68, hasRangeAccessories: true, knockdownAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Target',
      values: { colorway: 'vintage_wood', accentColor: '', targetHeight: 1.35, hasRangeAccessories: false, knockdownAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Competition Range',
      values: { colorway: 'police_academy', accentColor: '', targetHeight: 2.00, hasRangeAccessories: true, knockdownAmount: 0.0, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Illuminated Lane',
      values: { colorway: 'tactical_range', accentColor: '#00E5FF', targetHeight: 1.75, hasRangeAccessories: true, knockdownAmount: 0.0, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mid-Knockdown Bare Stand',
      values: { colorway: 'police_academy', accentColor: '#FF9E2C', targetHeight: 1.55, hasRangeAccessories: false, knockdownAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'steel_popper_target',
    'shooting_bench_rest',
    'range_ammo_crate',
    'acoustic_baffle_divider'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_range', 'police_academy', 'vintage_wood'], 'tactical_range');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const targetHeight = clamp(options.targetHeight, 1.35, 2.05, 1.68);
  const hasRangeAccessories = options.hasRangeAccessories !== undefined ? Boolean(options.hasRangeAccessories) : true;
  const knockdownAmount = clamp(options.knockdownAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, targetHeight, hasRangeAccessories, knockdownAmount, nightMode, scale: scaleVal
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
    tactical_range: {
      steel: '#3A414A', brass: '#D4A24C', wood: '#9C6B3F', board: '#B89264',
      paper: '#F6EFE2', canvas: '#4F5D46', accent: '#E0483E', ink: '#1E232A', lane: '#F2B83B'
    },
    police_academy: {
      steel: '#2E3A4A', brass: '#B8C4D0', wood: '#8B6542', board: '#AE8B62',
      paper: '#F2F5F8', canvas: '#3B4859', accent: '#2F6FD6', ink: '#182A45', lane: '#58A6FF'
    },
    vintage_wood: {
      steel: '#4A3F38', brass: '#C99642', wood: '#7D4E2B', board: '#C49F6E',
      paper: '#F5E7CE', canvas: '#7C6A50', accent: '#C93B4B', ink: '#2B221C', lane: '#E6A23C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_range;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const totalH = targetHeight * S;
  const padH = 0.014 * S;
  const skidW = 0.068 * S;
  const skidH = 0.048 * S;
  const skidD = 0.64 * S;
  const baseW = 0.72 * S;
  const skidX = baseW * 0.5 - skidW * 0.5;
  const skidCenterY = padH * 0.6 + skidH * 0.5;
  const skidTopY = padH * 0.6 + skidH;
  const hingeY = skidTopY + 0.048 * S;
  const hingeZ = -0.02 * S;

  const postW = 0.036 * S;
  const postD = 0.028 * S;
  const postHalfSpan = 0.19 * S;
  const boardW = 0.58 * S;
  const boardH = Math.min(0.92 * S, Math.max(0.72 * S, totalH * 0.53));
  const boardD = 0.018 * S;
  const paperW = boardW - 0.044 * S;
  const paperH = boardH - 0.056 * S;
  const paperD = 0.008 * S;

  const frameTopLocalY = Math.max(boardH + 0.24 * S, totalH - hingeY);
  const boardCenterLocalY = frameTopLocalY - boardH * 0.5 - 0.02 * S;
  const boardCenterZ = postD * 0.5 + boardD * 0.5 - 0.003 * S;
  const paperCenterZ = boardCenterZ + boardD * 0.5 + paperD * 0.5 - 0.002 * S;
  const paperFrontZ = paperCenterZ + paperD * 0.5;
  const bullseyeLocalY = boardCenterLocalY + boardH * 0.06;
  const backerTopLocalY = boardCenterLocalY + boardH * 0.5;
  const rPin = 0.013 * S;
  const rBolt = 0.009 * S;
  const trayX = skidX;
  const trayTopY = skidTopY + 0.052 * S;

  const L = strictLayout({
    S, totalH, padH, skidW, skidH, skidD, baseW, skidX, skidCenterY, skidTopY,
    hingeY, hingeZ, postW, postD, postHalfSpan, boardW, boardH, boardD,
    paperW, paperH, paperD, frameTopLocalY, boardCenterLocalY, boardCenterZ,
    paperCenterZ, paperFrontZ, bullseyeLocalY, backerTopLocalY, rPin, rBolt,
    trayX, trayTopY, hasRangeAccessories
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matSteel = makeMat('mat_target_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_target_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_target_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBoard = makeMat('mat_target_cardboard', 'primary_surface', {
    color: pal.board, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matPaper = makeMat('mat_target_paper', 'secondary_trim', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matCanvas = makeMat('mat_target_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_target_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_target_glow', 'emissive_core', {
    color: accentHex, roughness: 0.12, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.4 : 0.16,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.16,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });
  const matLampBulb = makeMat('mat_lamp_bulb', 'emissive_core', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.08,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.55 : 0.12,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.55,
    nightUseAccent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_range;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_target_steel) matByName.mat_target_steel.color.set(p.steel);
    if (matByName.mat_target_brass) matByName.mat_target_brass.color.set(p.brass);
    if (matByName.mat_target_wood) matByName.mat_target_wood.color.set(p.wood);
    if (matByName.mat_target_cardboard) matByName.mat_target_cardboard.color.set(p.board);
    if (matByName.mat_target_paper) matByName.mat_target_paper.color.set(p.paper);
    if (matByName.mat_target_canvas) matByName.mat_target_canvas.color.set(p.canvas);
    if (matByName.mat_target_glow) {
      matByName.mat_target_glow.color.set(aHex);
      setDayEmissive(matByName.mat_target_glow, aHex, 0.16);
      setNightEmissive(matByName.mat_target_glow, aHex, 1.4);
    }
    if (matByName.mat_lamp_bulb) {
      setDayEmissive(matByName.mat_lamp_bulb, '#FF9E2C', 0.12);
      setNightEmissive(matByName.mat_lamp_bulb, '#FF9E2C', 1.55);
    }
  });

  // ---- Primary Base: Heavy Steel H-Frame Sled Stand ----
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.011 * S, 2, smoothVal));
  const padGeo = makeRoundedBox(L.skidW + 0.014 * S, L.padH, 0.105 * S, 0.005 * S, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matSteel));
    skid.position.set(sx * L.skidX, L.skidCenterY, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`base_pad_${tag}_${zTag}`, padGeo, matRubber);
      pad.position.set(sx * L.skidX, L.padH * 0.5, sz * (L.skidD * 0.5 - 0.058 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`skid_bolt_${tag}_${zTag}`, boltGeo, matBrass);
      bolt.position.set(sx * L.skidX, L.skidTopY + 0.004 * S, sz * (L.skidD * 0.5 - 0.058 * S));
      animGroup.add(bolt);
    }
  }
  skidGeo.dispose(); padGeo.dispose();

  const crossSpanW = L.baseW - L.skidW * 1.15;
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpanW, L.skidH * 0.78, 0.062 * S, 0.009 * S, 2, smoothVal));
  const crossCenterGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossSpanW, L.skidH * 0.84, 0.088 * S, 0.010 * S, 2, smoothVal));

  for (const [cName, cz, geoRef] of [
    ['base_crossbar_f', L.skidD * 0.34, crossGeo],
    ['base_crossbar_mid', L.hingeZ, crossCenterGeo],
    ['base_crossbar_b', -L.skidD * 0.36, crossGeo]
  ]) {
    const bar = markNamedPart(makeMesh(cName, geoRef, matSteel));
    bar.position.set(0, L.skidCenterY - 0.003 * S, cz);
    animGroup.add(bar);
  }
  crossGeo.dispose(); crossCenterGeo.dispose();

  // ---- Front Ricochet Deflector Plate + Lane Stencil + Status Beacon ----
  const deflPts = [
    [-0.072 * S, 0],
    [0.068 * S, 0],
    [0.028 * S, 0.118 * S],
    [-0.048 * S, 0.118 * S]
  ];
  const deflGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deflPts, L.baseW - L.skidW * 1.4, 0.008 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const deflector = markNamedPart(makeMesh('ricochet_deflector', deflGeo, matSteel));
  deflector.position.set(0, L.skidCenterY - 0.010 * S, L.skidD * 0.24);
  animGroup.add(deflector);
  deflGeo.dispose();

  const matLaneDecal = makeCanvasDecal('mat_lane_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.lane;
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, 0);
      ctx2d.lineTo(i * 44 + 20, 0);
      ctx2d.lineTo(i * 44 - 8, h);
      ctx2d.lineTo(i * 44 - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
    ctx2d.strokeStyle = pal.lane;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.18, h * 0.16, w * 0.64, h * 0.68);
    ctx2d.fillStyle = '#F6EFE2';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LANE 04', w * 0.5, h * 0.52, w * 0.56);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.15 });

  const lanePlateGeo = makeRoundedBox(0.28 * S, 0.082 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const lanePlate = makeMesh('deflector_lane_plate', lanePlateGeo, matSteel);
  lanePlate.position.set(0, L.skidCenterY + 0.052 * S, L.skidD * 0.24 + 0.050 * S);
  lanePlate.rotation.x = -0.32;
  animGroup.add(lanePlate);
  lanePlateGeo.dispose();

  mountSurfaceDecal('lane_number_decal', lanePlate, matLaneDecal, [0.255 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Status LED Beacon (high-contrast affordance + nightEmissive)
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.014 * S], [0.024 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const beaconBase = markNamedPart(makeMesh('status_beacon_base', beaconBaseGeo, matSteel));
  beaconBase.position.set(-L.skidX, L.skidTopY - 0.004 * S, L.skidD * 0.34);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.021 * S, 0.018 * S], [0.015 * S, 0.030 * S], [0, 0.033 * S]
  ], 12);
  const beaconLens = markNamedPart(makeMesh('status_beacon_lens', beaconLensGeo, matGlow, false));
  beaconLens.position.set(-L.skidX, L.skidTopY + 0.022 * S, L.skidD * 0.34);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // ---- Twin Hinge Trunnion Brackets & Axle Pin ----
  const trunnionSpan = L.postHalfSpan + 0.055 * S;
  const earPts = [
    [-0.042 * S, 0], [0.042 * S, 0], [0.032 * S, 0.072 * S], [0, 0.088 * S], [-0.032 * S, 0.072 * S]
  ];
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.018 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.007 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`hinge_trunnion_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
    ear.position.set(sx * trunnionSpan, L.skidTopY - 0.016 * S, L.hingeZ);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const axleHalfLen = trunnionSpan + 0.026 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen], [L.rPin * 1.25, -axleHalfLen], [L.rPin * 1.25, -axleHalfLen + 0.014 * S],
    [L.rPin, -axleHalfLen + 0.014 * S], [L.rPin, axleHalfLen - 0.014 * S],
    [L.rPin * 1.25, axleHalfLen - 0.014 * S], [L.rPin * 1.25, axleHalfLen], [0, axleHalfLen]
  ], 12);
  const hingeAxle = markNamedPart(makeMesh('hinge_axle_pin', axleGeo, matBrass));
  hingeAxle.rotation.z = -Math.PI * 0.5;
  hingeAxle.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(hingeAxle);
  axleGeo.dispose();

  // ---- Hinged Knockdown Target Frame (Zeroed Rest Pose `lever_pivot`) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'target_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: knockdownAmount
  }));
  const targetOffset = makeOffsetGroup(leverPivot, 'target_knockdown_offset', {
    rot: [-knockdownAmount * 1.35, 0, 0]
  });

  // Steel socket sleeves & lower crossbar on moving frame
  const lowerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postHalfSpan * 2 + 0.064 * S, 0.044 * S, 0.044 * S, 0.008 * S, 2, smoothVal));
  const lowerBar = markNamedPart(makeMesh('frame_lower_bar', lowerBarGeo, matSteel));
  lowerBar.position.set(0, 0.010 * S, 0);
  targetOffset.add(lowerBar);
  lowerBarGeo.dispose();

  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.145 * S, L.postD + 0.022 * S, 0.007 * S, 2, smoothVal));
  const postLen = L.frameTopLocalY - 0.02 * S;
  const postGeo = makeRoundedBox(L.postW, postLen, L.postD, 0.005 * S, 1, 2.4);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sleeve = markNamedPart(makeMesh(`post_sleeve_${tag}`, sleeveGeo, matSteel));
    sleeve.position.set(sx * L.postHalfSpan, 0.072 * S, 0);
    targetOffset.add(sleeve);

    const clampBolt = makeMesh(`sleeve_bolt_${tag}`, boltGeo, matBrass);
    clampBolt.rotation.x = Math.PI * 0.5;
    clampBolt.position.set(sx * L.postHalfSpan, 0.095 * S, (L.postD + 0.022 * S) * 0.5 + 0.004 * S);
    targetOffset.add(clampBolt);

    const post = markNamedPart(makeMesh(`wood_post_${tag}`, postGeo, matWood));
    post.position.set(sx * L.postHalfSpan, 0.02 * S + postLen * 0.5, 0);
    targetOffset.add(post);

    makeStrutBetween(
      `frame_brace_${tag}`,
      [sx * (L.postHalfSpan * 0.35), 0.015 * S, 0],
      [sx * L.postHalfSpan, 0.22 * S, 0],
      0.009 * S, matSteel, { embed: 0.015 * S, parent: targetOffset }
    );
  }
  sleeveGeo.dispose(); postGeo.dispose(); boltGeo.dispose();

  // ---- Corrugated Cardboard Backer & Rear Cleats (4-View Back Polish) ----
  const boardGeo = makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.006 * S, 1, 2.6);
  const backerMesh = markNamedPart(makeMesh('cardboard_backer', boardGeo, matBoard));
  backerMesh.position.set(0, L.boardCenterLocalY, L.boardCenterZ);
  targetOffset.add(backerMesh);
  boardGeo.dispose();

  const cleatGeo = makeRoundedBox(L.boardW * 0.86, 0.036 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [ci, cy] of [[1, L.boardCenterLocalY + L.boardH * 0.32], [2, L.boardCenterLocalY - L.boardH * 0.32]]) {
    const cleat = makeMesh(`rear_cleat_${ci}`, cleatGeo, matWood);
    cleat.position.set(0, cy, -L.postD * 0.5 - 0.005 * S);
    targetOffset.add(cleat);
  }
  cleatGeo.dispose();

  const matRearStamp = makeCanvasDecal('mat_rear_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3624';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#4A3624';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RANGE SPEC B-27', w * 0.5, h * 0.44, w - 32);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('INSPECTED · CLASS A', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.85, metalness: 0.0 });

  mountSurfaceDecal('rear_backer_stamp', backerMesh, matRearStamp, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  // ---- Front Heavy Paper Target Sheet + 512px Silhouette Graphic ----
  const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperD, 0.003 * S, 1, 2.5);
  const paperMesh = markNamedPart(makeMesh('paper_target_sheet', paperGeo, matPaper));
  paperMesh.position.set(0, L.boardCenterLocalY, L.paperCenterZ);
  targetOffset.add(paperMesh);
  paperGeo.dispose();

  const matTargetDecal = makeCanvasDecal('mat_paper_silhouette_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);

    // Outer technical border & corner registration marks
    ctx2d.strokeStyle = pal.ink;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    // Stylized human-torso B-27 silhouette
    ctx2d.fillStyle = pal.ink;
    ctx2d.beginPath();
    // Head
    ctx2d.ellipse(w * 0.5, h * 0.17, w * 0.115, h * 0.088, 0, 0, Math.PI * 2);
    ctx2d.fill();

    // Neck + Shoulders + Torso
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.42, h * 0.24);
    ctx2d.lineTo(w * 0.58, h * 0.24);
    ctx2d.lineTo(w * 0.62, h * 0.29);
    ctx2d.quadraticCurveTo(w * 0.84, h * 0.31, w * 0.86, h * 0.44);
    ctx2d.lineTo(w * 0.82, h * 0.84);
    ctx2d.lineTo(w * 0.18, h * 0.84);
    ctx2d.lineTo(w * 0.14, h * 0.44);
    ctx2d.quadraticCurveTo(w * 0.16, h * 0.31, w * 0.38, h * 0.29);
    ctx2d.closePath();
    ctx2d.fill();

    // Head scoring box
    ctx2d.strokeStyle = pal.paper;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.44, h * 0.125, w * 0.12, h * 0.085);

    // Concentric scoring rings on center mass
    const cx = w * 0.5;
    const cy = h * 0.50;
    const rings = [
      [w * 0.28, h * 0.23, '7'],
      [w * 0.21, h * 0.175, '8'],
      [w * 0.14, h * 0.118, '9'],
      [w * 0.075, h * 0.064, '10']
    ];
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (const [rx, ry, label] of rings) {
      ctx2d.strokeStyle = pal.paper;
      ctx2d.lineWidth = 3;
      ctx2d.beginPath();
      ctx2d.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.paper;
      ctx2d.fillText(label, cx, cy - ry + 16, 42);
    }

    // Center X-ring accent
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('X', cx, cy + 1, 24);

    // Stylized tight shot grouping marks
    const shots = [
      [cx - 10, cy - 12], [cx + 14, cy + 6], [cx - 4, cy + 15], [cx + 28, cy - 24]
    ];
    for (const [sx, sy] of shots) {
      ctx2d.fillStyle = '#D9CFC0';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 6.5, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#0D1014';
      ctx2d.beginPath();
      ctx2d.arc(sx, sy, 4.2, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Bottom footer typography
    ctx2d.fillStyle = pal.ink;
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('OPENPOLY RANGE · B-27', w * 0.5, h * 0.915, w - 48);
  }, { width: 512, height: 768, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('paper_silhouette_graphic', paperMesh, matTargetDecal, [L.paperW * 0.96, L.paperH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  // ---- 4 Chunky Spring Binder Clips Holding Paper to Backer ----
  const clipJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, L.boardD + L.paperD + 0.016 * S, 0.006 * S, 1, 2.4));
  const clipBailGeo = makeTaperedTube(
    [[-0.016 * S, 0, 0], [-0.020 * S, 0.038 * S, 0], [0.020 * S, 0.038 * S, 0], [0.016 * S, 0, 0]],
    0.0038 * S, 12, 6
  );

  for (const [cIdx, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const cx = sx * (L.paperW * 0.5 - 0.055 * S);
    const cy = L.boardCenterLocalY + sy * (L.boardH * 0.5 - 0.008 * S);
    const jaw = makeMesh(`target_clip_jaw_${cIdx}`, clipJawGeo, matSteel);
    jaw.position.set(cx, cy, L.boardCenterZ + 0.002 * S);
    targetOffset.add(jaw);

    const bail = makeMesh(`target_clip_bail_${cIdx}`, clipBailGeo, matBrass);
    bail.position.set(cx, cy + sy * 0.014 * S, L.boardCenterZ + 0.002 * S);
    if (sy < 0) bail.rotation.z = Math.PI;
    targetOffset.add(bail);
  }
  clipJawGeo.dispose(); clipBailGeo.dispose();

  // ---- Optional Structure: Range Accessories (Sandbags, Side Tray, Overhead Clip Lamp) ----
  if (hasRangeAccessories) {
    // 1. Twin Rear Canvas Ballast Sandbags on Outer Skids (outside target sweep)
    const bagGeo = makeSmoothBlob(0.088 * S, {
      wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.05, scaleY: 0.56, scaleZ: 1.48, seed: 14
    });
    const strapGeo = makeTaperedTube(
      [[-0.088 * S, 0.008 * S, 0], [0, 0.052 * S, 0], [0.088 * S, 0.008 * S, 0], [0, -0.044 * S, 0]],
      0.007 * S, 14, 6, { closed: true, profile: 'strap' }
    );
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * (L.skidX + 0.018 * S);
      const bz = -L.skidD * 0.24;
      const bag = markNamedPart(makeMesh(`ballast_sandbag_${tag}`, bagGeo, matCanvas));
      bag.position.set(bx, L.skidTopY + 0.036 * S, bz);
      bag.rotation.y = sx * 0.08;
      animGroup.add(bag);

      const strap = makeMesh(`sandbag_strap_${tag}`, strapGeo, matRubber);
      strap.position.set(bx, L.skidTopY + 0.036 * S, bz);
      strap.rotation.y = sx * 0.08;
      animGroup.add(strap);
    }
    bagGeo.dispose(); strapGeo.dispose();

    // 2. Asymmetric Side Utility Tray + Patch Tape Roll (Hero Asymmetry)
    const trayGeo = makeRecessedPanel(0.145 * S, 0.056 * S, 0.21 * S, 0.014 * S, 0.038 * S, 0.006 * S, { upAxis: '+y' });
    const sideTray = markNamedPart(makeMesh('side_utility_tray', trayGeo, matSteel));
    sideTray.position.set(L.trayX, L.skidTopY + 0.024 * S, L.skidD * 0.14);
    animGroup.add(sideTray);
    trayGeo.dispose();

    const tapeGeo = makeLatheProfile([
      [0.022 * S, 0], [0.042 * S, 0], [0.042 * S, 0.028 * S], [0.022 * S, 0.028 * S], [0.022 * S, 0]
    ], 14);
    const tapeRoll = makeMesh('patch_tape_roll', tapeGeo, matBoard);
    tapeRoll.position.set(L.trayX, L.skidTopY + 0.016 * S, L.skidD * 0.14);
    animGroup.add(tapeRoll);
    tapeGeo.dispose();

    // 3. Overhead Clip-On Target Lamp Hood (Tilts cleanly with targetOffset)
    const lampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.048 * S, 0.007 * S, 1, 2.4));
    const lampBase = markNamedPart(makeMesh('range_lamp_clamp', lampBaseGeo, matSteel));
    lampBase.position.set(0, L.backerTopLocalY + 0.008 * S, L.boardCenterZ);
    targetOffset.add(lampBase);
    lampBaseGeo.dispose();

    const neckGeo = makeTaperedTube([
      [0, L.backerTopLocalY + 0.022 * S, L.boardCenterZ],
      [0, L.backerTopLocalY + 0.115 * S, L.boardCenterZ + 0.055 * S],
      [0, L.backerTopLocalY + 0.125 * S, L.boardCenterZ + 0.185 * S],
      [0, L.backerTopLocalY + 0.088 * S, L.boardCenterZ + 0.215 * S]
    ], [0.009 * S, 0.008 * S, 0.008 * S, 0.007 * S], 14, 8);
    const lampNeck = makeMesh('range_lamp_neck', neckGeo, matBrass);
    targetOffset.add(lampNeck);
    neckGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.062 * S], [0.022 * S, 0.058 * S], [0.052 * S, 0.024 * S],
      [0.064 * S, 0], [0.056 * S, 0], [0.044 * S, 0.022 * S], [0, 0.048 * S]
    ], 14);
    const lampShade = markNamedPart(makeMesh('range_lamp_shade', shadeGeo, matSteel));
    lampShade.position.set(0, L.backerTopLocalY + 0.044 * S, L.boardCenterZ + 0.215 * S);
    lampShade.rotation.x = 0.42;
    targetOffset.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.006 * S], [0.026 * S, 0.022 * S], [0.016 * S, 0.036 * S], [0, 0.038 * S]
    ], 12);
    const lampBulb = markNamedPart(makeMesh('range_lamp_bulb', bulbGeo, matLampBulb, false));
    lampBulb.position.set(0, L.backerTopLocalY + 0.048 * S, L.boardCenterZ + 0.210 * S);
    lampBulb.rotation.x = 0.42;
    targetOffset.add(lampBulb);
    bulbGeo.dispose();
  }

  // ---- Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('slot_1', targetOffset, [0, L.bullseyeLocalY, L.paperFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', targetOffset, [0, L.backerTopLocalY + (hasRangeAccessories ? 0.135 * S : 0.012 * S), L.boardCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.trayX, L.trayTopY, L.skidD * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_target_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.skidTopY * 0.65, 0],
    halfExtents: [L.baseW * 0.52, L.skidTopY * 0.72, L.skidD * 0.52],
    layer: 'prop'
  });
  addCollider({
    name: 'col_target_board',
    type: 'box',
    parentNode: targetOffset,
    center: [0, L.boardCenterLocalY, L.boardCenterZ],
    halfExtents: [L.boardW * 0.5, L.boardH * 0.5, 0.04 * S],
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