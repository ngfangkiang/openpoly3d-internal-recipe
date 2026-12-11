// Asset: twenty_one_string_guzheng | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional 21-string concert Guzheng on twin carved A-frame stands with hinged tuning box lid,
// 21 wild-geese movable bridges, 4 authentic green marker strings, and warm stage reading lamp.

export const meta = {
  id: 'twenty_one_string_guzheng',
  name: 'Twenty-One String Guzheng',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'openable_tuning_box', 'stage_prop', 'customizable_colorway'],
  sceneTags: ['guzheng', 'zither', 'music', 'stage', 'instrument', 'chinese', 'strings', 'wood'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the arched paulownia soundboard at concert playing height',
    interior_socket: 'Inside the recessed right-hand tuning box cavity alongside the 21 tuning pins',
    top_stack: 'Top center of the hinged tuning box lid for small props or finger picks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_rosewood',
      options: ['imperial_rosewood', 'celadon_paulownia', 'obsidian_lacquer']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 1.63,
      min: 1.35,
      max: 1.75,
      step: 0.05
    },
    hasSilkTassels: {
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
      label: 'Imperial Rosewood Concert',
      values: { colorway: 'imperial_rosewood', accentColor: '', bodyLength: 1.63, hasSilkTassels: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Guzheng',
      values: { colorway: 'celadon_paulownia', accentColor: '', bodyLength: 1.35, hasSilkTassels: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Grand Stage Tuning Open',
      values: { colorway: 'obsidian_lacquer', accentColor: '', bodyLength: 1.75, hasSilkTassels: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Moonlit Recital Stage',
      values: { colorway: 'imperial_rosewood', accentColor: '#FF9E2C', bodyLength: 1.60, hasSilkTassels: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Studio Lacquer',
      values: { colorway: 'obsidian_lacquer', accentColor: '#00E5FF', bodyLength: 1.50, hasSilkTassels: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_guzheng_stool',
    'carved_music_sheet_stand',
    'lacquered_erhu_fiddle',
    'silk_stage_floor_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLoftSurface,
    makeLatheProfile, makeStrutBetween, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_rosewood', 'celadon_paulownia', 'obsidian_lacquer'], 'imperial_rosewood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 1.35, 1.75, 1.63);
  const hasSilkTassels = options.hasSilkTassels !== undefined ? Boolean(options.hasSilkTassels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasSilkTassels, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    imperial_rosewood: {
      frame: '#5E271E', board: '#C89B65', brass: '#D4A24C', steel: '#C6D0DA',
      greenStr: '#2E8B57', bone: '#F5EEDB', velvet: '#9E2A35', glow: '#FF9E2C', motifBg: '#461B14'
    },
    celadon_paulownia: {
      frame: '#6E4C2E', board: '#DEC08F', brass: '#CFA45A', steel: '#CCD6E0',
      greenStr: '#349B64', bone: '#FAF3E3', velvet: '#3B6E5C', glow: '#FFD27A', motifBg: '#513720'
    },
    obsidian_lacquer: {
      frame: '#23262E', board: '#B88D5A', brass: '#E2B659', steel: '#CFD8E2',
      greenStr: '#27A163', bone: '#F3ECE0', velvet: '#B63442', glow: '#FF9E2C', motifBg: '#191C22'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_rosewood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalL = bodyLength * S;
  const halfL = totalL * 0.5;
  const bodyD = 0.34 * S;
  const halfD = bodyD * 0.5;
  const bodyH = 0.082 * S;
  const archRise = 0.024 * S;
  const standH = 0.665 * S;
  const bodyBaseY = standH;
  const soundboardTopY = bodyBaseY + bodyH + archRise;
  const wallThick = 0.022 * S;
  const headCapW = 0.044 * S;
  const tailCapW = 0.042 * S;
  const tuningBoxW = 0.145 * S;
  const tuningBoxH = bodyH * 0.96;
  const tuningBoxD = bodyD - wallThick * 2.1;
  const tuningBoxX = halfL - headCapW - tuningBoxW * 0.5;
  const tuningLidY = bodyBaseY + bodyH + 0.002 * S;
  const lidThick = 0.016 * S;
  const headBridgeX = tuningBoxX - tuningBoxW * 0.5 - 0.024 * S;
  const tailDeckW = 0.16 * S;
  const tailDeckX = -halfL + tailCapW + tailDeckW * 0.5;
  const tailBridgeX = tailDeckX + tailDeckW * 0.5 + 0.022 * S;
  const stringSpanZ = bodyD - wallThick * 2 - 0.056 * S;
  const bridgeStartX = headBridgeX - 0.13 * S;
  const bridgeEndX = tailBridgeX + 0.17 * S;
  const bridgeSpanX = bridgeStartX - bridgeEndX;
  const standSpanX = halfL * 0.56;
  const standFootD = 0.44 * S;

  const L = strictLayout({
    S, totalL, halfL, bodyD, halfD, bodyH, archRise, standH, bodyBaseY,
    soundboardTopY, wallThick, headCapW, tailCapW, tuningBoxW, tuningBoxH,
    tuningBoxD, tuningBoxX, tuningLidY, lidThick, headBridgeX, tailDeckW,
    tailDeckX, tailBridgeX, stringSpanZ, bridgeStartX, bridgeEndX, bridgeSpanX,
    standSpanX, standFootD, hasSilkTassels: hasSilkTassels ? 1 : 0
  });

  const evalArchY = (zVal) => {
    const normZ = clamp(zVal / (L.halfD - L.wallThick * 0.5), -1, 1, 0);
    return L.bodyBaseY + L.bodyH + L.archRise * (1 - normZ * normZ);
  };

  const matFrame = makeMat('mat_guzheng_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.44, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matBoard = makeMat('mat_guzheng_board', 'wood_natural', {
    color: pal.board, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_guzheng_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_guzheng_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGreenStr = makeMat('mat_guzheng_green_str', 'secondary_trim', {
    color: pal.greenStr, roughness: 0.46, metalness: 0.12
  });
  const matBone = makeMat('mat_guzheng_bone', 'secondary_trim', {
    color: pal.bone, roughness: 0.36, metalness: 0.04, microKind: 'horn_bone'
  });
  const matVelvet = makeMat('mat_guzheng_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_guzheng_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.38 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_rosewood;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_guzheng_frame) matByName.mat_guzheng_frame.color.set(p.frame);
    if (matByName.mat_guzheng_board) matByName.mat_guzheng_board.color.set(p.board);
    if (matByName.mat_guzheng_brass) matByName.mat_guzheng_brass.color.set(p.brass);
    if (matByName.mat_guzheng_steel) matByName.mat_guzheng_steel.color.set(p.steel);
    if (matByName.mat_guzheng_green_str) matByName.mat_guzheng_green_str.color.set(p.greenStr);
    if (matByName.mat_guzheng_bone) matByName.mat_guzheng_bone.color.set(p.bone);
    if (matByName.mat_guzheng_velvet) matByName.mat_guzheng_velvet.color.set(p.velvet);
    if (matByName.mat_guzheng_glow) {
      matByName.mat_guzheng_glow.color.set(gHex);
      setDayEmissive(matByName.mat_guzheng_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_guzheng_glow, gHex, 1.38);
    }
  });

  const bodyGroup = makeGroup('guzheng_body_group');
  animGroup.add(bodyGroup);

  const bottomBoard = markNamedPart(makeMesh(
    'guzheng_bottom_board',
    makeRoundedBox(L.totalL - L.headCapW - L.tailCapW + 0.012 * S, 0.018 * S, L.bodyD - 0.012 * S, 0.005 * S, 1, 2.6),
    matFrame
  ));
  bottomBoard.position.set(0, L.bodyBaseY + 0.009 * S, 0);
  bodyGroup.add(bottomBoard);

  for (const [sIdx, sx] of [[1, -0.34 * S], [2, 0.22 * S]]) {
    const holeRim = makeMesh(`guzheng_soundhole_rim_${sIdx}`, new THREE.TorusGeometry(0.056 * S, 0.007 * S, 8, 16), matBrass);
    holeRim.rotation.x = Math.PI * 0.5;
    holeRim.scale.set(1.45, 0.85, 1.0);
    holeRim.position.set(sx, L.bodyBaseY - 0.002 * S, 0);
    bodyGroup.add(holeRim);
  }

  const sideLen = L.totalL - L.headCapW - L.tailCapW + 0.016 * S;
  const sideRailGeo = makeRoundedBox(sideLen, L.bodyH, L.wallThick, 0.007 * S, 2, 2.4);
  const sideMoldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideLen * 0.86, L.bodyH * 0.34, 0.010 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'front' : 'back';
    const rail = markNamedPart(makeMesh(`guzheng_side_${tag}`, sideRailGeo, matFrame));
    rail.position.set(0, L.bodyBaseY + L.bodyH * 0.5, sgn * (L.halfD - L.wallThick * 0.5));
    bodyGroup.add(rail);

    const molding = makeMesh(`guzheng_molding_${tag}`, sideMoldingGeo, matBrass);
    molding.position.set(0, L.bodyBaseY + L.bodyH * 0.5, sgn * (L.halfD + 0.004 * S));
    bodyGroup.add(molding);
  }
  sideRailGeo.dispose();
  sideMoldingGeo.dispose();

  const archHalfZ = L.halfD - L.wallThick * 0.72;
  const archProfile = [];
  const archSteps = 12;
  for (let i = 0; i <= archSteps; i++) {
    const u = -1 + (2 * i) / archSteps;
    archProfile.push([L.bodyH + L.archRise * (1 - u * u), u * archHalfZ]);
  }
  archProfile.push([L.bodyH * 0.22, archHalfZ * 0.98]);
  archProfile.push([L.bodyH * 0.22, -archHalfZ * 0.98]);

  const boardX0 = L.tailBridgeX - 0.025 * S;
  const boardX1 = L.headBridgeX + 0.025 * S;
  const boardGeo = makeLoftSurface(
    [[boardX0, L.bodyBaseY, 0], [0, L.bodyBaseY, 0], [boardX1, L.bodyBaseY, 0]],
    [
      { t: 0, profile: archProfile, scaleX: 1.0, scaleY: 0.94 },
      { t: 0.5, profile: archProfile, scaleX: 1.0, scaleY: 0.98 },
      { t: 1, profile: archProfile, scaleX: 1.0, scaleY: 1.0 }
    ],
    { tubularSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true }
  );
  const soundboardMesh = markNamedPart(makeMesh('guzheng_soundboard', boardGeo, matBoard));
  bodyGroup.add(soundboardMesh);
  boardGeo.dispose();

  const tailDeckMesh = markNamedPart(makeMesh(
    'guzheng_tail_deck',
    makeRoundedBox(L.tailDeckW + 0.02 * S, L.bodyH + 0.006 * S, L.bodyD - L.wallThick * 1.4, 0.009 * S, 2, 2.5),
    matFrame
  ));
  tailDeckMesh.position.set(L.tailDeckX, L.bodyBaseY + (L.bodyH + 0.006 * S) * 0.5, 0);
  bodyGroup.add(tailDeckMesh);

  const endCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.halfD, 0], [L.halfD, 0], [L.halfD * 0.95, L.bodyH + 0.008 * S], [0, L.bodyH + L.archRise + 0.008 * S], [-L.halfD * 0.95, L.bodyH + 0.008 * S]],
    L.headCapW, 0.008 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const headCap = markNamedPart(makeMesh('guzheng_head_cap', endCapGeo, matFrame));
  headCap.position.set(L.halfL - L.headCapW * 0.5, L.bodyBaseY, 0);
  const tailCap = markNamedPart(makeMesh('guzheng_tail_cap', endCapGeo, matFrame));
  tailCap.position.set(-L.halfL + L.tailCapW * 0.5, L.bodyBaseY, 0);
  bodyGroup.add(headCap, tailCap);
  endCapGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.bodyH + 0.010 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`guzheng_corner_${sx > 0 ? 'h' : 't'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      corner.position.set(sx * (L.halfL - 0.014 * S), L.bodyBaseY + L.bodyH * 0.5, sz * (L.halfD - 0.012 * S));
      bodyGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const tuningBoxGeo = makeRecessedPanel(L.tuningBoxW, L.tuningBoxH, L.tuningBoxD, 0.016 * S, L.tuningBoxH * 0.72, 0.006 * S, { upAxis: '+y' });
  const tuningBoxMesh = markNamedPart(makeMesh('guzheng_tuning_box', tuningBoxGeo, matFrame));
  tuningBoxMesh.position.set(L.tuningBoxX, L.bodyBaseY + L.tuningBoxH * 0.5 + 0.004 * S, 0);
  bodyGroup.add(tuningBoxMesh);
  tuningBoxGeo.dispose();

  const rPin = 0.0048 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin * 1.15, 0.026 * S, 6);
  const pinBaseY = L.bodyBaseY + L.tuningBoxH * 0.36;
  for (let i = 0; i < 21; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const px = L.tuningBoxX + (col - 1) * (L.tuningBoxW * 0.24);
    const pz = ((row - 3) / 6) * (L.tuningBoxD * 0.74) + (col - 1) * 0.006 * S;
    const pin = makeMesh(`guzheng_tuning_pin_${i + 1}`, pinGeo, matSteel, false);
    pin.position.set(px, pinBaseY, pz);
    bodyGroup.add(pin);
  }
  pinGeo.dispose();

  const wrenchHandle = makeMesh('guzheng_tuning_wrench', makeRoundedBox(0.014 * S, 0.012 * S, 0.072 * S, 0.004 * S, 1, 2.5), matBrass, false);
  wrenchHandle.position.set(L.tuningBoxX - 0.016 * S, pinBaseY + 0.014 * S, 0.03 * S);
  wrenchHandle.rotation.y = 0.42;
  bodyGroup.add(wrenchHandle);

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tuningBoxX, L.tuningLidY, -L.tuningBoxD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.40, 0, 0] });

  const lidGeo = makeRoundedBox(L.tuningBoxW + 0.008 * S, L.lidThick, L.tuningBoxD + 0.008 * S, 0.006 * S, 2, 2.4);
  const lidMesh = markNamedPart(makeMesh('guzheng_tuning_lid', lidGeo, matFrame));
  lidMesh.position.set(0, L.lidThick * 0.5, L.tuningBoxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeGeo = new THREE.CylinderGeometry(0.006 * S, 0.006 * S, 0.028 * S, 8);
  hingeGeo.rotateZ(Math.PI * 0.5);
  for (const [hIdx, hx] of [[1, -L.tuningBoxW * 0.28], [2, L.tuningBoxW * 0.28]]) {
    const hinge = makeMesh(`guzheng_lid_hinge_${hIdx}`, hingeGeo, matBrass);
    hinge.position.set(hx, 0.004 * S, -0.002 * S);
    lidOffset.add(hinge);
  }
  hingeGeo.dispose();

  const claspPlate = makeMesh('guzheng_lid_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6)), matBrass);
  claspPlate.position.set(0, L.lidThick * 0.5, L.tuningBoxD + 0.008 * S);
  const claspJade = makeMesh('guzheng_lid_jade', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0))), matGlow, false);
  claspJade.position.set(0, L.lidThick * 0.5, L.tuningBoxD + 0.018 * S);
  lidOffset.add(claspPlate, claspJade);

  const matInlayDecal = makeCanvasDecal('mat_guzheng_inlay_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.motifBg, primaryColor: pal.brass, accentColor: pal.bone, transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.28, transparent: false });

  mountSurfaceDecal('guzheng_tail_motif', tailDeckMesh, matInlayDecal, [L.tailDeckW * 0.78, L.bodyD * 0.64], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });
  mountSurfaceDecal('guzheng_lid_motif', lidMesh, matInlayDecal, [L.tuningBoxW * 0.74, L.tuningBoxD * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const makeEndBridge = (name, xPos, curveAmp) => {
    const pts = [];
    const segs = 10;
    for (let i = 0; i <= segs; i++) {
      const f = -1 + (2 * i) / segs;
      const z = f * (L.halfD - L.wallThick - 0.012 * S);
      const xOff = Math.sin(f * Math.PI * 0.5) * curveAmp;
      pts.push([xPos + xOff, evalArchY(z) + 0.012 * S, z]);
    }
    const baseTube = makeTaperedTube(pts, 0.012 * S, 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.25 });
    const bridgeMesh = markNamedPart(makeMesh(name, baseTube, matFrame));
    bodyGroup.add(bridgeMesh);
    baseTube.dispose();

    const bonePts = pts.map(([px, py, pz]) => [px, py + 0.011 * S, pz]);
    const boneTube = makeTaperedTube(bonePts, 0.0038 * S, 12, 6, { profile: 'round' });
    const boneMesh = makeMesh(`${name}_saddle`, boneTube, matBone);
    bodyGroup.add(boneMesh);
    boneTube.dispose();
  };
  makeEndBridge('guzheng_front_bridge', L.headBridgeX, 0.014 * S);
  makeEndBridge('guzheng_rear_bridge', L.tailBridgeX, -0.008 * S);

  const yanzhuGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.016 * S, 0], [-0.007 * S, 0], [-0.004 * S, 0.014 * S], [0.004 * S, 0.014 * S], [0.007 * S, 0], [0.016 * S, 0], [0.008 * S, 0.044 * S], [-0.008 * S, 0.044 * S]],
    0.010 * S, 0.0022 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  const yanzhuCapGeo = makeRoundedBox(0.012 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.5);

  const GREEN_INDICES = new Set([2, 7, 12, 17]);
  for (let i = 0; i < 21; i++) {
    const t = i / 20;
    const zStr = (0.5 - t) * L.stringSpanZ;
    const boardY = evalArchY(zStr);
    const bridgeX = L.bridgeStartX - t * L.bridgeSpanX + Math.sin(t * Math.PI * 1.15) * 0.052 * S;
    const hScale = 0.88 + t * 0.28;
    const bridgeBaseY = boardY - 0.004 * S;
    const bridgeTopY = bridgeBaseY + 0.044 * S * hScale + 0.005 * S;

    const br = makeMesh(`guzheng_bridge_${i + 1}`, yanzhuGeo, matFrame);
    br.position.set(bridgeX, bridgeBaseY, zStr);
    br.scale.set(1.0, hScale, 1.0);
    bodyGroup.add(br);

    const cap = makeMesh(`guzheng_bridge_cap_${i + 1}`, yanzhuCapGeo, matBone, false);
    cap.position.set(bridgeX, bridgeTopY - 0.002 * S, zStr);
    bodyGroup.add(cap);

    const normF = zStr / (L.halfD - L.wallThick - 0.012 * S);
    const headX = L.headBridgeX + Math.sin(clamp(normF, -1, 1, 0) * Math.PI * 0.5) * 0.014 * S;
    const tailX = L.tailBridgeX - Math.sin(clamp(normF, -1, 1, 0) * Math.PI * 0.5) * 0.008 * S;
    const endSaddleY = boardY + 0.025 * S;
    const rStr = (0.0014 + t * 0.0009) * S;
    const strMat = GREEN_INDICES.has(i) ? matGreenStr : matSteel;

    makeStrutBetween(`guzheng_str_r_${i + 1}`, [bridgeX, bridgeTopY, zStr], [headX, endSaddleY, zStr], rStr, strMat, {
      parent: bodyGroup, radialSeg: 5, embed: 0.002 * S, shadow: false
    });
    makeStrutBetween(`guzheng_str_l_${i + 1}`, [tailX, endSaddleY, zStr], [bridgeX, bridgeTopY, zStr], rStr, strMat, {
      parent: bodyGroup, radialSeg: 5, embed: 0.002 * S, shadow: false
    });
  }
  yanzhuGeo.dispose();
  yanzhuCapGeo.dispose();

  const buildStand = (side) => {
    const sgn = side === 'l' ? -1 : 1;
    const sx = sgn * L.standSpanX;
    const standGrp = makeGroup(`guzheng_stand_${side}`);
    animGroup.add(standGrp);

    const runner = markNamedPart(makeMesh(
      `guzheng_stand_runner_${side}`,
      makeRoundedBox(0.058 * S, 0.036 * S, L.standFootD, 0.010 * S, 2, 2.5),
      matFrame
    ));
    runner.position.set(sx, 0.018 * S, 0);
    standGrp.add(runner);

    for (const sz of [-1, 1]) {
      const fz = sz * (L.standFootD * 0.5 - 0.045 * S);
      const capFoot = makeMesh(`guzheng_stand_foot_${side}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(0.064 * S, 0.016 * S, 0.056 * S, 0.005 * S, 1, 2.6), matBrass);
      capFoot.position.set(sx, 0.008 * S, fz);
      standGrp.add(capFoot);

      const topZ = sz * (L.halfD * 0.72);
      makeStrutBetween(
        `guzheng_stand_leg_${side}_${sz > 0 ? 'f' : 'b'}`,
        [sx, 0.024 * S, fz],
        [sx, L.standH - 0.012 * S, topZ],
        [0.022 * S, 0.018 * S],
        matFrame,
        { parent: standGrp, radialSeg: 8, embed: 0.014 * S }
      );
    }

    makeStrutBetween(`guzheng_stand_brace_low_${side}`, [sx, 0.19 * S, -L.standFootD * 0.36], [sx, 0.19 * S, L.standFootD * 0.36], 0.015 * S, matFrame, {
      parent: standGrp, radialSeg: 8, embed: 0.014 * S
    });
    makeStrutBetween(`guzheng_stand_brace_hi_${side}`, [sx, 0.46 * S, -L.halfD * 0.84], [sx, 0.46 * S, L.halfD * 0.84], 0.014 * S, matFrame, {
      parent: standGrp, radialSeg: 8, embed: 0.014 * S
    });

    const medallion = makeMesh(`guzheng_stand_medallion_${side}`, new THREE.TorusGeometry(0.036 * S, 0.007 * S, 8, 16), matBrass);
    medallion.rotation.y = Math.PI * 0.5;
    medallion.position.set(sx, 0.325 * S, 0);
    standGrp.add(medallion);

    const cradle = markNamedPart(makeMesh(
      `guzheng_stand_cradle_${side}`,
      makeRoundedBox(0.072 * S, 0.044 * S, L.bodyD + 0.012 * S, 0.010 * S, 2, 2.4),
      matFrame
    ));
    cradle.position.set(sx, L.standH - 0.014 * S, 0);
    standGrp.add(cradle);

    const pad = makeMesh(
      `guzheng_stand_pad_${side}`,
      makeRoundedBox(0.076 * S, 0.014 * S, L.bodyD + 0.016 * S, 0.004 * S, 1, 2.5),
      matVelvet
    );
    pad.position.set(sx, L.standH + 0.006 * S, 0);
    standGrp.add(pad);
  };
  buildStand('l');
  buildStand('r');

  const lampX = -L.standSpanX;
  const lampZ = -L.halfD - 0.022 * S;
  const lampClamp = makeMesh('guzheng_lamp_clamp', makeRoundedBox(0.038 * S, 0.042 * S, 0.036 * S, 0.006 * S, 1, 2.6), matBrass);
  lampClamp.position.set(lampX, L.standH - 0.014 * S, lampZ);
  animGroup.add(lampClamp);

  const lampArmPts = [
    [lampX, L.standH - 0.004 * S, lampZ],
    [lampX, L.soundboardTopY + 0.14 * S, lampZ - 0.02 * S],
    [lampX + 0.04 * S, L.soundboardTopY + 0.25 * S, lampZ + 0.06 * S],
    [lampX + 0.08 * S, L.soundboardTopY + 0.23 * S, lampZ + 0.13 * S]
  ];
  const lampArmGeo = makeTaperedTube(lampArmPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.007 * S], 14, 8);
  animGroup.add(makeMesh('guzheng_lamp_neck', lampArmGeo, matBrass));
  lampArmGeo.dispose();

  const lampShadeGeo = makeLatheProfile([[0, 0.052 * S], [0.024 * S, 0.048 * S], [0.048 * S, 0], [0.040 * S, 0], [0.018 * S, 0.040 * S], [0, 0.042 * S]], 12);
  const lampShade = markNamedPart(makeMesh('guzheng_lamp_shade', lampShadeGeo, matFrame));
  lampShade.position.set(lampX + 0.095 * S, L.soundboardTopY + 0.195 * S, lampZ + 0.145 * S);
  lampShade.rotation.set(0.45, 0, -0.35);
  animGroup.add(lampShade);
  lampShadeGeo.dispose();

  const rLamp = 0.022 * S;
  const lampBulb = makeMesh('guzheng_lamp_bulb', new THREE.SphereGeometry(rLamp, 8, 6), matGlow, false);
  lampBulb.position.set(lampX + 0.098 * S, L.soundboardTopY + 0.204 * S, lampZ + 0.152 * S);
  animGroup.add(lampBulb);

  if (hasSilkTassels) {
    const rBead = 0.016 * S;
    const tasselGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0.012 * S], [0.018 * S, 0.075 * S], [0.010 * S, 0.125 * S], [0, 0.132 * S]
    ], 10);
    const knotGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);
    const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);

    for (const [tTag, tx] of [['tail', -L.halfL - 0.012 * S], ['head', L.halfL + 0.012 * S]]) {
      const hook = makeMesh(`guzheng_tassel_hook_${tTag}`, new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 10), matBrass);
      hook.position.set(tx, L.bodyBaseY + L.bodyH * 0.44, 0);
      animGroup.add(hook);

      makeStrutBetween(
        `guzheng_tassel_cord_${tTag}`,
        [tx, L.bodyBaseY + L.bodyH * 0.44, 0],
        [tx, L.bodyBaseY - 0.055 * S, 0],
        0.004 * S,
        matVelvet,
        { parent: animGroup, radialSeg: 6, embed: 0.006 * S }
      );

      const knot = makeMesh(`guzheng_tassel_knot_${tTag}`, knotGeo, matVelvet);
      knot.position.set(tx, L.bodyBaseY - 0.068 * S, 0);
      const bead = makeMesh(`guzheng_tassel_bead_${tTag}`, beadGeo, matGlow, false);
      bead.position.set(tx, L.bodyBaseY - 0.098 * S, 0);
      const fringe = markNamedPart(makeMesh(`guzheng_tassel_fringe_${tTag}`, tasselGeo, matVelvet));
      fringe.position.set(tx, L.bodyBaseY - 0.238 * S, 0);
      animGroup.add(knot, bead, fringe);
    }
    tasselGeo.dispose();
    knotGeo.dispose();
    beadGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.soundboardTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.tuningBoxX, L.bodyBaseY + L.tuningBoxH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.tuningBoxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyGroup, {
    name: 'col_guzheng_soundbox',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_guzheng_footprint',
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