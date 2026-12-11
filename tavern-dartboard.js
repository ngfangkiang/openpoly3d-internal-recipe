// Asset: tavern_dartboard | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted wooden tavern dartboard cabinet with hinged chalkboard doors, 3D darts, and optional brass sconce lantern.

export const meta = {
  id: 'tavern_dartboard',
  name: 'Tavern Dartboard',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'minigame_target', 'customizable_colorway'],
  sceneTags: ['tavern', 'dartboard', 'pub', 'dungeon', 'medieval', 'prop', 'cabinet'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Bullseye center on the dartboard face for thrown darts or impact VFX',
    top_stack: 'Top crown cornice ledge for small candles or tankards',
    slot_1: 'Bottom wooden tray ledge for chalk, spare darts, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oak_tavern',
      options: ['oak_tavern', 'mahogany_pub', 'ironwood_inn']
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.84,
      step: 0.04
    },
    dartCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 5,
      step: 1
    },
    hasTopLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Oak Tavern Hero',
      values: { colorway: 'oak_tavern', cabinetWidth: 0.68, dartCount: 3, hasTopLantern: true, openAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Compact Cabinet',
      values: { colorway: 'ironwood_inn', cabinetWidth: 0.56, dartCount: 0, hasTopLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tournament Pub',
      values: { colorway: 'mahogany_pub', cabinetWidth: 0.84, dartCount: 5, hasTopLantern: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late Night Sconce',
      values: { colorway: 'mahogany_pub', cabinetWidth: 0.72, dartCount: 4, hasTopLantern: true, openAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Open Ironwood',
      values: { colorway: 'ironwood_inn', cabinetWidth: 0.76, dartCount: 2, hasTopLantern: false, openAmount: 0.55, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'tavern_oak_barrel',
    'wooden_beer_mug',
    'tavern_chalkboard_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oak_tavern', 'mahogany_pub', 'ironwood_inn'], 'oak_tavern');
  const cabinetWidth = clamp(options.cabinetWidth, 0.56, 0.84, 0.68);
  const dartCount = clampInt(options.dartCount, 0, 5, 3);
  const hasTopLantern = options.hasTopLantern !== undefined ? Boolean(options.hasTopLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, cabinetWidth, dartCount, hasTopLantern, openAmount, nightMode, scale: scaleVal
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
    oak_tavern:   { wood: '#8E5B34', woodDark: '#5C381E', cork: '#C8A776', iron: '#3A414A', brass: '#D4A24C', slate: '#252B31', flightA: '#C93B4B', flightB: '#2F7D4A', lamp: '#FF9E2C' },
    mahogany_pub: { wood: '#6E3226', woodDark: '#471E16', cork: '#C29F6E', iron: '#32373F', brass: '#E0B152', slate: '#1F262C', flightA: '#D93B48', flightB: '#2F6FD6', lamp: '#FFB347' },
    ironwood_inn: { wood: '#57463A', woodDark: '#3A2E26', cork: '#B89A6C', iron: '#2C313A', brass: '#BFA065', slate: '#21252B', flightA: '#C94B3B', flightB: '#3B8C5A', lamp: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.oak_tavern;

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabH = cabW * 1.12;
  const cabD = 0.145 * S;
  const frameBorder = 0.044 * S;
  const recessDepth = 0.105 * S;
  const innerBackZ = cabD - recessDepth;
  const crownH = 0.044 * S;
  const apronH = 0.042 * S;
  const rBoard = Math.min(cabW - frameBorder * 2.35, cabH - frameBorder * 3.1) * 0.47;
  const boardThick = 0.042 * S;
  const boardCenterY = cabH * 0.54;
  const boardFrontZ = innerBackZ + boardThick;
  const doorW = cabW * 0.5 - 0.004 * S;
  const doorH = cabH - 0.016 * S;
  const doorThick = 0.026 * S;
  const hingeX = cabW * 0.5;
  const hingeZ = cabD;
  const doorOpenRad = openAmount * 2.12;
  const ledgeY = frameBorder * 0.55;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, cabW, cabH, cabD, frameBorder, recessDepth, innerBackZ,
    crownH, apronH, rBoard, boardThick, boardCenterY, boardFrontZ,
    doorW, doorH, doorThick, hingeX, hingeZ, doorOpenRad, ledgeY, smooth
  });

  const matWood = makeMat('mat_cabinet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_cabinet_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matCork = makeMat('mat_dartboard_cork', 'primary_surface', {
    color: pal.cork, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matIron = makeMat('mat_wrought_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSlate = makeMat('mat_chalk_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.86, metalness: 0.0
  });
  const matChalkStick = makeMat('mat_chalk_stick', 'stone_mineral', {
    color: '#F3EFE6', roughness: 0.90, metalness: 0.0
  });
  const matFlightA = makeMat('mat_dart_flight_a', 'cloth_accent', {
    color: pal.flightA, roughness: 0.54, metalness: 0.04
  });
  const matFlightB = makeMat('mat_dart_flight_b', 'cloth_accent', {
    color: pal.flightB, roughness: 0.54, metalness: 0.04
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: pal.lamp, roughness: 0.14, metalness: 0.05,
    emissive: pal.lamp, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: pal.lamp, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.lamp, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oak_tavern;
    if (matByName.mat_cabinet_wood) matByName.mat_cabinet_wood.color.set(p.wood);
    if (matByName.mat_cabinet_wood_dark) matByName.mat_cabinet_wood_dark.color.set(p.woodDark);
    if (matByName.mat_dartboard_cork) matByName.mat_dartboard_cork.color.set(p.cork);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_chalk_slate) matByName.mat_chalk_slate.color.set(p.slate);
    if (matByName.mat_dart_flight_a) matByName.mat_dart_flight_a.color.set(p.flightA);
    if (matByName.mat_dart_flight_b) matByName.mat_dart_flight_b.color.set(p.flightB);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(p.lamp);
      setDayEmissive(matByName.mat_lantern_core, p.lamp, 0.22);
      setNightEmissive(matByName.mat_lantern_core, p.lamp, 1.85);
    }
  });

  // 1. Primary Cabinet Body (Hollow Recessed Box, back at z = 0)
  const cabinetGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.recessDepth, 0.011 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('cabinet_body', cabinetGeo, matWood));
  cabinetMesh.position.set(0, L.cabH * 0.5, L.cabD * 0.5);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  // Top Crown Cornice & Bottom Apron Shelf
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.056 * S, L.crownH, L.cabD + 0.036 * S, 0.010 * S, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('cabinet_crown_cornice', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.cabH + L.crownH * 0.42, (L.cabD + 0.022 * S) * 0.5);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.026 * S, 0.018 * S, L.cabD + 0.016 * S, 0.006 * S, 1, L.smooth));
  const crownCap = makeMesh('cabinet_crown_step', crownCapGeo, matWood);
  crownCap.position.set(0, L.cabH + L.crownH * 0.92, (L.cabD + 0.010 * S) * 0.5);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.apronH, L.cabD + 0.030 * S, 0.010 * S, 2, L.smooth));
  const apronMesh = markNamedPart(makeMesh('cabinet_bottom_ledge', apronGeo, matWoodDark));
  apronMesh.position.set(0, -L.apronH * 0.38, (L.cabD + 0.020 * S) * 0.5);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  // Internal Bottom Dart Holder Block (inside lower recessed cavity)
  const rackW = L.cabW * 0.56;
  const rackH = 0.024 * S;
  const rackD = 0.044 * S;
  const rackGeo = bakeConvexEdgeHighlight(makeRoundedBox(rackW, rackH, rackD, 0.006 * S, 1, L.smooth));
  const rackMesh = markNamedPart(makeMesh('internal_dart_rack', rackGeo, matWoodDark));
  rackMesh.position.set(0, L.frameBorder + rackH * 0.45, L.innerBackZ + rackD * 0.5 + 0.008 * S);
  animGroup.add(rackMesh);
  rackGeo.dispose();

  // Back-3/4 Polish: Wrought-Iron Wall Cleats & Mounting Bolts on Back Face
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.78, 0.032 * S, 0.010 * S, 0.003 * S, 1, 3.0));
  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6);
  for (const [ci, cy] of [[1, L.cabH * 0.80], [2, L.cabH * 0.22]]) {
    const cleat = makeMesh(`wall_cleat_${ci}`, cleatGeo, matIron);
    cleat.position.set(0, cy, 0.002 * S);
    animGroup.add(cleat);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`wall_cleat_bolt_${ci}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * L.cabW * 0.32, cy, -0.002 * S);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  // Outer Corner Iron Brackets on Cabinet Sides
  const cornerStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.085 * S, L.cabD * 0.72, 0.004 * S, 1, 3.0));
  for (const sx of [-1, 1]) {
    for (const [bi, by] of [[1, L.cabH * 0.86], [2, L.cabH * 0.14]]) {
      const strap = makeMesh(`cabinet_side_strap_${sx > 0 ? 'l' : 'r'}_${bi}`, cornerStrapGeo, matIron);
      strap.position.set(sx * (L.cabW * 0.5 + 0.003 * S), by, L.cabD * 0.5);
      animGroup.add(strap);
    }
  }
  cornerStrapGeo.dispose();

  // 2. Hero Circular Dartboard Drum + High-Res Circular Target Decal + 3D Spider Wire
  const rBoardOut = L.rBoard;
  const boardProfile = [
    [0, 0],
    [rBoardOut * 0.96, 0],
    [rBoardOut, 0.005 * S],
    [rBoardOut, L.boardThick - 0.006 * S],
    [rBoardOut * 0.96, L.boardThick],
    [0, L.boardThick]
  ];
  const boardGeo = makeLatheProfile(boardProfile, 32, null, 28);
  boardGeo.rotateX(Math.PI * 0.5);
  const boardMesh = markNamedPart(makeMesh('dartboard_drum', boardGeo, matCork));
  boardMesh.position.set(0, L.boardCenterY, L.innerBackZ - 0.004 * S);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(rBoardOut + 0.002 * S, 0.009 * S, 8, 32);
  const rimBand = markNamedPart(makeMesh('dartboard_iron_rim', rimBandGeo, matIron));
  rimBand.position.set(0, L.boardCenterY, L.innerBackZ + L.boardThick * 0.52);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  // 4 Mounting Clips Anchoring Dartboard to Cabinet Back
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 3.0));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const clip = makeMesh(`dartboard_clip_${i + 1}`, clipGeo, matBrass);
    clip.position.set(
      Math.cos(ang) * (rBoardOut + 0.006 * S),
      L.boardCenterY + Math.sin(ang) * (rBoardOut + 0.006 * S),
      L.innerBackZ + L.boardThick * 0.35
    );
    clip.rotation.z = ang;
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 512px Regulation Circular Dartboard Decal
  const matBoardDecal = makeCanvasDecal('mat_dartboard_face_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.49;

    ctx2d.fillStyle = '#191C21';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    const rOuterDouble = rad * 0.78;
    const rInnerDouble = rad * 0.71;
    const rOuterTriple = rad * 0.48;
    const rInnerTriple = rad * 0.41;
    const rOuterBull = rad * 0.115;
    const rInnerBull = rad * 0.052;
    const step = (Math.PI * 2) / 20;
    const startOffset = -Math.PI * 0.5 - step * 0.5;

    for (let i = 0; i < 20; i++) {
      const a0 = startOffset + i * step;
      const a1 = a0 + step;
      const isEven = i % 2 === 0;

      ctx2d.fillStyle = isEven ? '#1D2026' : '#F2E5C6';
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rOuterDouble, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.fillStyle = isEven ? '#C93B4B' : '#2E7A48';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuterDouble, a0, a1);
      ctx2d.arc(cx, cy, rInnerDouble, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rOuterTriple, a0, a1);
      ctx2d.arc(cx, cy, rInnerTriple, a1, a0, true);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#2E7A48';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuterBull, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInnerBull, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C8CED6';
    ctx2d.lineWidth = 2.4;
    for (const rr of [rOuterDouble, rInnerDouble, rOuterTriple, rInnerTriple, rOuterBull, rInnerBull]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rr, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    for (let i = 0; i < 20; i++) {
      const a = startOffset + i * step;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuterBull, cy + Math.sin(a) * rOuterBull);
      ctx2d.lineTo(cx + Math.cos(a) * rOuterDouble, cy + Math.sin(a) * rOuterDouble);
      ctx2d.stroke();
    }

    const nums = ['20', '1', '18', '4', '13', '6', '10', '15', '2', '17', '3', '19', '7', '16', '8', '11', '14', '9', '12', '5'];
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const rNum = rad * 0.89;
    for (let i = 0; i < 20; i++) {
      const a = -Math.PI * 0.5 + i * step;
      ctx2d.fillText(nums[i], cx + Math.cos(a) * rNum, cy + Math.sin(a) * rNum, 36);
    }
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.72, metalness: 0.04 });

  const decalDiam = rBoardOut * 1.88;
  mountSurfaceDecal('dartboard_target_decal', boardMesh, matBoardDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Raised 3D Spider Number Ring & Brass Bullseye Ring
  const rWire = rBoardOut * 0.85;
  const wireRingGeo = new THREE.TorusGeometry(rWire, 0.0032 * S, 6, 32);
  const wireRing = makeMesh('dartboard_number_wire', wireRingGeo, matBrass);
  wireRing.position.set(0, L.boardCenterY, L.boardFrontZ + 0.0025 * S);
  animGroup.add(wireRing);
  wireRingGeo.dispose();

  const bullRingGeo = new THREE.TorusGeometry(rBoardOut * 0.105, 0.0024 * S, 6, 16);
  const bullRing = makeMesh('dartboard_bull_wire', bullRingGeo, matBrass);
  bullRing.position.set(0, L.boardCenterY, L.boardFrontZ + 0.0025 * S);
  animGroup.add(bullRing);
  bullRingGeo.dispose();

  // 3. Twin Hinged Wooden Cabinet Doors (door_l_pivot on +X, door_r_pivot on -X)
  const matScoreL = makeCanvasDecal('mat_scoreboard_l', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9D2C0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2ECE0';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOME', w * 0.5, 48, w - 32);
    ctx2d.beginPath();
    ctx2d.moveTo(22, 66);
    ctx2d.lineTo(w - 22, 66);
    ctx2d.stroke();
    ctx2d.font = 'bold 24px monospace';
    const rows = ['501', '441', '381', '261', '141', '40'];
    for (let i = 0; i < rows.length; i++) {
      ctx2d.fillText(rows[i], w * 0.5, 104 + i * 42, w - 36);
    }
  }, { width: 256, height: 384, roughness: 0.84, metalness: 0.0 });

  const matScoreR = makeCanvasDecal('mat_scoreboard_r', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22282E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9D2C0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2ECE0';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('GUEST', w * 0.5, 48, w - 32);
    ctx2d.beginPath();
    ctx2d.moveTo(22, 66);
    ctx2d.lineTo(w - 22, 66);
    ctx2d.stroke();
    ctx2d.font = 'bold 24px monospace';
    const rows = ['501', '456', '396', '311', '211', '95'];
    for (let i = 0; i < rows.length; i++) {
      ctx2d.fillText(rows[i], w * 0.5, 104 + i * 42, w - 36);
    }
  }, { width: 256, height: 384, roughness: 0.84, metalness: 0.0 });

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.008 * S, 2, L.smooth));
  const extTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.72, L.doorH * 0.82, 0.010 * S, 0.005 * S, 1, L.smooth));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.62, 0.032 * S, 0.010 * S, 0.003 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const rKnob = 0.016 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [rKnob * 0.55, 0], [rKnob * 0.45, 0.012 * S],
    [rKnob, 0.022 * S], [rKnob * 0.88, 0.032 * S], [0, 0.035 * S]
  ], 12);
  knobGeo.rotateX(Math.PI * 0.5);

  const slateW = L.doorW * 0.78;
  const slateH = L.doorH * 0.72;
  const slateGeo = bakeConvexEdgeHighlight(makeRoundedBox(slateW, slateH, 0.008 * S, 0.003 * S, 1, 3.0));
  const chalkTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(slateW * 0.86, 0.016 * S, 0.020 * S, 0.004 * S, 1, L.smooth));
  const rChalk = 0.0048 * S;
  const chalkStickGeo = new THREE.CylinderGeometry(rChalk, rChalk, 0.042 * S, 8);
  chalkStickGeo.rotateZ(Math.PI * 0.5);

  const rHinge = 0.011 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 8);

  const doorConfigs = [
    { tag: 'l', sgn: 1, openSign: 1, limits: [0, 130], scoreMat: matScoreL },
    { tag: 'r', sgn: -1, openSign: -1, limits: [-130, 0], scoreMat: matScoreR }
  ];

  for (const cfg of doorConfigs) {
    const { tag, sgn, openSign, limits, scoreMat } = cfg;
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sgn * L.hingeX, L.cabH * 0.5, L.hingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limits },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_offset`, { rot: [0, openSign * L.doorOpenRad, 0] });

    // Local X center of door slab relative to outer hinge edge
    const panelCenterX = -sgn * (L.doorW * 0.5);
    const panelCenterZ = L.doorThick * 0.5;

    const doorPanel = markNamedPart(makeMesh(`cabinet_door_${tag}`, doorPanelGeo, matWood));
    doorPanel.position.set(panelCenterX, 0, panelCenterZ);
    doorOffset.add(doorPanel);

    // Exterior Raised Panel Trim (+Z side)
    const extTrim = makeMesh(`door_${tag}_ext_panel`, extTrimGeo, matWoodDark);
    extTrim.position.set(panelCenterX, 0, L.doorThick + 0.003 * S);
    doorOffset.add(extTrim);

    // Twin Wrought-Iron Hinge Straps & Brass Rivets on Exterior Face
    for (const [si, sy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
      const strap = makeMesh(`door_${tag}_strap_${si}`, hingeStrapGeo, matIron);
      strap.position.set(-sgn * (L.doorW * 0.32), sy, L.doorThick + 0.008 * S);
      doorOffset.add(strap);

      const rivet = makeMesh(`door_${tag}_rivet_${si}`, rivetGeo, matBrass);
      rivet.position.set(-sgn * (L.doorW * 0.54), sy, L.doorThick + 0.013 * S);
      doorOffset.add(rivet);

      // Physical Hinge Knuckle Barrel at Pivot Axis (mounted on animGroup)
      const barrel = makeMesh(`cabinet_hinge_barrel_${tag}_${si}`, hingeBarrelGeo, matIron);
      barrel.position.set(sgn * (L.hingeX + 0.004 * S), L.cabH * 0.5 + sy, L.hingeZ + 0.004 * S);
      animGroup.add(barrel);
    }

    // Brass Pull Knob near Center Seam
    const knob = makeMesh(`door_${tag}_knob`, knobGeo, matBrass);
    knob.position.set(-sgn * (L.doorW - 0.042 * S), -L.doorH * 0.02, L.doorThick + 0.004 * S);
    doorOffset.add(knob);

    // Interior Slate Chalkboard & Decal (-Z side of door)
    const slate = markNamedPart(makeMesh(`door_${tag}_scoreboard`, slateGeo, matSlate));
    slate.position.set(panelCenterX, L.doorH * 0.04, -0.003 * S);
    doorOffset.add(slate);

    mountSurfaceDecal(`door_${tag}_score_decal`, slate, scoreMat, [slateW * 0.92, slateH * 0.92], {
      face: '-z',
      surfaceOffset: 0.0042 * S,
      parent: doorOffset
    });

    // Interior Chalk Tray & Chalk Stick
    const tray = makeMesh(`door_${tag}_chalk_tray`, chalkTrayGeo, matWoodDark);
    tray.position.set(panelCenterX, -L.doorH * 0.36, -0.009 * S);
    doorOffset.add(tray);

    const chalk = makeMesh(`door_${tag}_chalk_stick`, chalkStickGeo, matChalkStick);
    chalk.position.set(panelCenterX + sgn * 0.02 * S, -L.doorH * 0.36 + 0.010 * S, -0.011 * S);
    chalk.rotation.y = (rand() - 0.5) * 0.16;
    doorOffset.add(chalk);
  }

  doorPanelGeo.dispose();
  extTrimGeo.dispose();
  hingeStrapGeo.dispose();
  rivetGeo.dispose();
  knobGeo.dispose();
  slateGeo.dispose();
  chalkTrayGeo.dispose();
  chalkStickGeo.dispose();
  hingeBarrelGeo.dispose();

  // 4. 3D Feathered Darts (Stuck into Dartboard when Open, Stowed in Internal Rack when Closed)
  if (dartCount > 0) {
    const rBarrel = 0.0058 * S;
    const tipGeo = new THREE.ConeGeometry(0.0018 * S, 0.026 * S, 6);
    tipGeo.rotateX(-Math.PI * 0.5);

    const barrelGeo = makeLatheProfile([
      [0, 0], [rBarrel * 0.45, 0.004 * S], [rBarrel, 0.016 * S],
      [rBarrel * 0.96, 0.042 * S], [rBarrel * 0.52, 0.056 * S],
      [rBarrel * 0.38, 0.095 * S], [0, 0.098 * S]
    ], 10);
    barrelGeo.rotateX(Math.PI * 0.5);

    const flightShape = [
      [0, 0.003 * S], [0.036 * S, 0.018 * S],
      [0.046 * S, 0.014 * S], [0.042 * S, 0.002 * S], [0, 0.001 * S]
    ];
    const flightGeo = makeBeveledExtrude(flightShape, 0.0022 * S, 0.0005 * S, { axis: 'z', bevelSegments: 1 });
    flightGeo.rotateY(-Math.PI * 0.5);

    const boardTargets = [
      [0.006, 0.004, 0.06, -0.05],
      [0.004, rBoardOut * 0.44, -0.08, 0.06],
      [-rBoardOut * 0.46, -rBoardOut * 0.34, 0.05, 0.09],
      [rBoardOut * 0.52, -rBoardOut * 0.22, -0.06, -0.08],
      [-rBoardOut * 0.32, rBoardOut * 0.52, 0.09, 0.04]
    ];

    const stowedMode = openAmount < 0.30;
    for (let i = 0; i < dartCount; i++) {
      const dartGrp = markNamedPart(makeGroup(`tavern_dart_${i + 1}`));
      const tip = makeMesh(`dart_${i + 1}_tip`, tipGeo, matIron, false);
      tip.position.set(0, 0, -0.010 * S);
      dartGrp.add(tip);

      const barrel = makeMesh(`dart_${i + 1}_barrel`, barrelGeo, matBrass);
      dartGrp.add(barrel);

      const fMat = i % 2 === 0 ? matFlightA : matFlightB;
      for (let v = 0; v < 4; v++) {
        const vane = makeMesh(`dart_${i + 1}_flight_${v + 1}`, flightGeo, fMat, false);
        vane.position.set(0, 0, 0.064 * S);
        vane.rotation.z = v * (Math.PI * 0.5);
        dartGrp.add(vane);
      }

      if (stowedMode) {
        const slotX = ((i - (dartCount - 1) * 0.5) * 0.042 * S);
        dartGrp.position.set(slotX, L.frameBorder + rackH * 0.92, L.innerBackZ + rackD * 0.5 + 0.008 * S);
        dartGrp.rotation.set(-Math.PI * 0.5, 0, (rand() - 0.5) * 0.12);
      } else {
        const [tx, ty, rx, ry] = boardTargets[i % boardTargets.length];
        dartGrp.position.set(tx, L.boardCenterY + ty, L.boardFrontZ - 0.002 * S);
        dartGrp.rotation.set(rx + (rand() - 0.5) * 0.06, ry + (rand() - 0.5) * 0.06, i * 0.7);
      }
      animGroup.add(dartGrp);
    }
    tipGeo.dispose();
    barrelGeo.dispose();
    flightGeo.dispose();
  }

  // 5. Optional Overhanging Brass Tavern Sconce Lantern (above crown cornice)
  if (hasTopLantern) {
    const lampBaseY = L.cabH + L.crownH * 0.95;
    const lampBaseZ = L.cabD * 0.52;
    const lampHeadY = lampBaseY + 0.135 * S;
    const lampHeadZ = L.cabD + 0.155 * S;

    const mountFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, L.smooth));
    const mountFlange = markNamedPart(makeMesh('lantern_mount_base', mountFlangeGeo, matIron));
    mountFlange.position.set(0, lampBaseY + 0.008 * S, lampBaseZ);
    animGroup.add(mountFlange);
    mountFlangeGeo.dispose();

    const armPts = [
      [0, lampBaseY + 0.010 * S, lampBaseZ],
      [0, lampBaseY + 0.125 * S, lampBaseZ + 0.025 * S],
      [0, lampBaseY + 0.178 * S, lampBaseZ + 0.115 * S],
      [0, lampHeadY + 0.028 * S, lampHeadZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.008 * S], 14, 8, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('lantern_gooseneck_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const rHood = 0.082 * S;
    const hoodGeo = makeLatheProfile([
      [0, 0.042 * S],
      [rHood * 0.24, 0.036 * S],
      [rHood * 0.42, 0.016 * S],
      [rHood, -0.022 * S],
      [rHood * 0.94, -0.026 * S],
      [rHood * 0.35, 0.006 * S],
      [0, 0.012 * S]
    ], 18);
    const hoodMesh = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(0, lampHeadY, lampHeadZ);
    hoodMesh.rotation.x = 0.24;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 12, 10);
    const bulbMesh = markNamedPart(makeMesh('lantern_emissive_core', bulbGeo, matLampCore, false));
    bulbMesh.position.set(0, lampHeadY - 0.022 * S, lampHeadZ - 0.004 * S);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.056 * S],
      [0.036 * S, -0.048 * S],
      [0.044 * S, -0.018 * S],
      [0.038 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 16);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_bell', glassGeo, matGlass, false));
    glassMesh.position.set(0, lampHeadY - 0.002 * S, lampHeadZ - 0.002 * S);
    glassMesh.rotation.x = 0.24;
    animGroup.add(glassMesh);
    glassGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.boardCenterY, L.boardFrontZ], [0, 0, 0], {
    accepts: ['projectile', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.cabH + L.crownH + 0.008 * S, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.ledgeY, L.cabD * 0.65], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tavern_dartboard',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}