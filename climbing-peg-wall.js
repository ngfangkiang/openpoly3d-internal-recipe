// Asset: climbing_peg_wall | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Freestanding gym climbing pegboard wall with steel A-frame, staggered peg sockets, active turned pegs, pull-up timer header, and crash mat.

export const meta = {
  id: 'climbing_peg_wall',
  name: 'Climbing Peg Wall',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_apparatus', 'pullup_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'climbing', 'pegboard', 'workout', 'training', 'apparatus'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Center of front pegboard climbing face (+Z) for route markers or holds',
    top_stack: 'Top crossbeam mount for gym timer beacons or overhead signage',
    slot_1: 'Upper-left active climbing peg grip anchor',
    slot_2: 'Upper-right active climbing peg grip anchor'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'birch_obsidian',
      options: ['birch_obsidian', 'walnut_crimson', 'pro_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.90,
      max: 1.50,
      step: 0.15
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 2.00,
      max: 2.70,
      step: 0.15
    },
    hasPullupHeader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrashMat: {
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
      label: 'Birch Pro Peg Wall',
      values: { colorway: 'birch_obsidian', accentColor: '', wallWidth: 1.20, wallHeight: 2.35, hasPullupHeader: true, hasCrashMat: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Studio Board',
      values: { colorway: 'pro_titanium', accentColor: '', wallWidth: 0.90, wallHeight: 2.00, hasPullupHeader: false, hasCrashMat: false, nightMode: false }
    },
    grand_max: {
      label: 'Competition Tall Rig',
      values: { colorway: 'walnut_crimson', accentColor: '', wallWidth: 1.50, wallHeight: 2.70, hasPullupHeader: true, hasCrashMat: true, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Neon Gym',
      values: { colorway: 'birch_obsidian', accentColor: '#00E5FF', wallWidth: 1.20, wallHeight: 2.50, hasPullupHeader: true, hasCrashMat: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Wall Rig No Mat',
      values: { colorway: 'walnut_crimson', accentColor: '#FF9E2C', wallWidth: 1.35, wallHeight: 2.15, hasPullupHeader: true, hasCrashMat: false, nightMode: false }
    }
  },
  relatedAssets: [
    'olympic_kettlebell_rack',
    'gym_plyo_jump_box',
    'adjustable_weight_bench',
    'wall_mounted_chalk_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['birch_obsidian', 'walnut_crimson', 'pro_titanium'], 'birch_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallWidth = clamp(options.wallWidth, 0.90, 1.50, 1.20);
  const wallHeight = clamp(options.wallHeight, 2.00, 2.70, 2.35);
  const hasPullupHeader = options.hasPullupHeader !== undefined ? Boolean(options.hasPullupHeader) : true;
  const hasCrashMat = options.hasCrashMat !== undefined ? Boolean(options.hasCrashMat) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallWidth, wallHeight, hasPullupHeader, hasCrashMat, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    birch_obsidian: {
      board: '#D8B98E', peg: '#9C6B3F', steel: '#2E343E', hardware: '#B8C4D0',
      matVinyl: '#2F6FD6', rubber: '#262A30', accent: '#00E5FF', hole: '#241B14'
    },
    walnut_crimson: {
      board: '#8B5A32', peg: '#D4A876', steel: '#2A2D34', hardware: '#D4A24C',
      matVinyl: '#B8323E', rubber: '#22252A', accent: '#FF9E2C', hole: '#1E140E'
    },
    pro_titanium: {
      board: '#C9B393', peg: '#7D5432', steel: '#5B6573', hardware: '#CFD8E3',
      matVinyl: '#2E7D5B', rubber: '#282C33', accent: '#3FB950', hole: '#221C16'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.birch_obsidian;
  const ledHex = resolveHex(accentColor, pal.accent);

  const uprightW = 0.076;
  const uprightD = 0.092;
  const footH = 0.018;
  const skidH = 0.054;
  const skidW = 0.090;
  const skidFrontZ = 0.48;
  const skidRearZ = -0.58;
  const skidLen = skidFrontZ - skidRearZ;
  const skidCenterZ = (skidFrontZ + skidRearZ) * 0.5;
  const boardW = wallWidth - uprightW * 1.45;
  const uprightX = boardW * 0.5 + uprightW * 0.5 - 0.012;
  const boardBotY = 0.34;
  const boardTopY = wallHeight - 0.09;
  const boardH = boardTopY - boardBotY;
  const boardD = 0.058;
  const boardRecess = 0.014;
  const boardFrontZ = boardD * 0.5 - boardRecess;
  const matW = uprightX * 2 - skidW - 0.024;
  const matH = 0.115;
  const matD = 0.62;
  const matCenterZ = boardD * 0.5 + matD * 0.5 + 0.04;
  const cols = wallWidth >= 1.35 ? 5 : (wallWidth <= 0.95 ? 3 : 4);
  const rows = wallHeight >= 2.50 ? 9 : (wallHeight <= 2.05 ? 7 : 8);
  const rHole = 0.019;
  const rPeg = 0.0165;
  const rBar = 0.019;
  const rBolt = 0.010;
  const rBucket = 0.092;

  const L = strictLayout({
    wallWidth, wallHeight, uprightW, uprightD, uprightX,
    footH, skidH, skidW, skidFrontZ, skidRearZ, skidLen, skidCenterZ,
    boardW, boardH, boardD, boardBotY, boardTopY, boardRecess, boardFrontZ,
    matW, matH, matD, matCenterZ, cols, rows,
    rHole, rPeg, rBar, rBolt, rBucket,
    smooth: roleProfile.smoothness || 2.55
  });

  const matBoard = makeMat('mat_pegwall_board', 'wood_natural', {
    color: pal.board, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matPeg = makeMat('mat_pegwall_peg', 'wood_natural', {
    color: pal.peg, roughness: 0.64, metalness: 0.02
  });
  const matSteel = makeMat('mat_pegwall_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_pegwall_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_pegwall_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matVinyl = makeMat('mat_pegwall_mat_vinyl', 'cloth_accent', {
    color: pal.matVinyl, roughness: 0.60, metalness: 0.03, microKind: 'leather'
  });
  const matHole = makeMat('mat_pegwall_hole', 'secondary_trim', {
    color: pal.hole, roughness: 0.90, metalness: 0.02
  });
  const matChalk = makeMat('mat_pegwall_chalk', 'stone_mineral', {
    color: '#F2F4F7', roughness: 0.92, metalness: 0.0
  });
  const matGlass = makeMat('mat_pegwall_glass', 'glass_clear', {
    color: '#A8D8F0', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matLed = makeMat('mat_pegwall_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matTimerDecal = makeCanvasDecal('mat_pegwall_timer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3A4E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('00:42.8', w * 0.42, h * 0.48, w * 0.64);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PEGBOARD', w * 0.82, h * 0.36, w * 0.26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillText('ZONE A', w * 0.82, h * 0.66, w * 0.26);
    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? '#00E5FF' : '#243242';
      ctx2d.fillRect(28 + i * 36, h - 26, 26, 10);
    }
  }, {
    width: 512, height: 160, roughness: 0.20, metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.birch_obsidian;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pegwall_board) matByName.mat_pegwall_board.color.set(p.board);
    if (matByName.mat_pegwall_peg) matByName.mat_pegwall_peg.color.set(p.peg);
    if (matByName.mat_pegwall_steel) matByName.mat_pegwall_steel.color.set(p.steel);
    if (matByName.mat_pegwall_hardware) matByName.mat_pegwall_hardware.color.set(p.hardware);
    if (matByName.mat_pegwall_mat_vinyl) matByName.mat_pegwall_mat_vinyl.color.set(p.matVinyl);
    if (matByName.mat_pegwall_hole) matByName.mat_pegwall_hole.color.set(p.hole);
    if (matByName.mat_pegwall_led) {
      matByName.mat_pegwall_led.color.set(gHex);
      setDayEmissive(matByName.mat_pegwall_led, gHex, 0.22);
      setNightEmissive(matByName.mat_pegwall_led, gHex, 1.55);
    }
    if (matByName.mat_pegwall_timer_decal) {
      setDayEmissive(matByName.mat_pegwall_timer_decal, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_pegwall_timer_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Heavy-Duty Steel A-Frame Uprights, Base Skids, Rubber Feet & Rear Bracing
  const footGeo = makeRoundedBox(L.skidW + 0.018, L.footH, 0.14, 0.006, 1, L.smooth);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidLen, 0.010, 2, L.smooth));
  const uprightGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW, L.wallHeight - L.footH, L.uprightD, 0.011, 2, L.smooth));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.22, 0], [0, 0.24]], 0.024, 0.005, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }
  ));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014, 6);

  const skidTopY = L.footH + L.skidH - 0.004;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * L.uprightX;

    const footF = makeMesh(`pegwall_foot_${tag}_f`, footGeo, matRubber);
    footF.position.set(ux, L.footH * 0.5, L.skidFrontZ - 0.08);
    const footB = makeMesh(`pegwall_foot_${tag}_b`, footGeo, matRubber);
    footB.position.set(ux, L.footH * 0.5, L.skidRearZ + 0.08);
    animGroup.add(footF, footB);

    const skid = markNamedPart(makeMesh(`pegwall_skid_${tag}`, skidGeo, matSteel));
    skid.position.set(ux, L.footH + L.skidH * 0.5 - 0.004, L.skidCenterZ);
    animGroup.add(skid);

    const upright = markNamedPart(makeMesh(`pegwall_upright_${tag}`, uprightGeo, matSteel));
    upright.position.set(ux, L.footH + (L.wallHeight - L.footH) * 0.5, 0);
    animGroup.add(upright);

    const rearStrut = makeStrutBetween(
      `pegwall_rear_strut_${tag}`,
      [ux, skidTopY - 0.01, L.skidRearZ + 0.07],
      [ux, L.wallHeight * 0.72, -L.uprightD * 0.25],
      0.026, matSteel, { parent: animGroup, embed: 0.02 }
    );
    markNamedPart(rearStrut);

    const gussetFront = makeMesh(`pegwall_gusset_${tag}_f`, gussetGeo, matHardware);
    gussetFront.position.set(ux, skidTopY - 0.006, L.uprightD * 0.42);
    const gussetRear = makeMesh(`pegwall_gusset_${tag}_b`, gussetGeo, matHardware);
    gussetRear.rotation.y = Math.PI;
    gussetRear.position.set(ux, skidTopY - 0.006, -L.uprightD * 0.42);
    animGroup.add(gussetFront, gussetRear);

    for (const [bi, by] of [0.46, 1.05, 1.65, L.boardTopY - 0.10].entries()) {
      const bF = makeMesh(`pegwall_bolt_${tag}_${bi}`, boltGeo, matHardware);
      bF.rotation.x = Math.PI * 0.5;
      bF.position.set(ux, by, L.uprightD * 0.5 + 0.004);
      animGroup.add(bF);
    }
  }
  footGeo.dispose(); skidGeo.dispose(); uprightGeo.dispose(); gussetGeo.dispose(); boltGeo.dispose();

  // Top & Bottom Structural Crossbeams + Rear X-Bracing (Back 3/4 Polish)
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightX * 2 - L.uprightW * 0.5, 0.068, 0.072, 0.009, 2, L.smooth));
  const topBeam = markNamedPart(makeMesh('pegwall_top_beam', crossGeo, matSteel));
  topBeam.position.set(0, L.wallHeight - 0.048, 0);
  const botBeam = markNamedPart(makeMesh('pegwall_bot_beam', crossGeo, matSteel));
  botBeam.position.set(0, L.boardBotY - 0.028, 0);
  const rearSkidTie = makeMesh('pegwall_rear_skid_tie', makeRoundedBox(L.uprightX * 2 - L.uprightW * 0.5, 0.044, 0.056, 0.008, 1, L.smooth), matSteel);
  rearSkidTie.position.set(0, L.footH + L.skidH * 0.5 - 0.004, L.skidRearZ + 0.08);
  animGroup.add(topBeam, botBeam, rearSkidTie);
  crossGeo.dispose();

  const rearBraceZ = -L.boardD * 0.5 - 0.022;
  const rearMidY = L.boardBotY + L.boardH * 0.5;
  const rearMidBar = makeMesh('pegwall_rear_mid_bar', makeRoundedBox(L.uprightX * 2 - L.uprightW * 0.6, 0.052, 0.032, 0.006, 1, L.smooth), matSteel);
  rearMidBar.position.set(0, rearMidY, rearBraceZ);
  animGroup.add(rearMidBar);

  makeStrutBetween('pegwall_rear_x_1', [-L.uprightX + 0.03, L.boardBotY + 0.06, rearBraceZ], [L.uprightX - 0.03, rearMidY - 0.02, rearBraceZ], 0.015, matHardware, { parent: animGroup, embed: 0.018 });
  makeStrutBetween('pegwall_rear_x_2', [L.uprightX - 0.03, L.boardBotY + 0.06, rearBraceZ], [-L.uprightX + 0.03, rearMidY - 0.02, rearBraceZ], 0.015, matHardware, { parent: animGroup, embed: 0.018 });
  makeStrutBetween('pegwall_rear_x_3', [-L.uprightX + 0.03, rearMidY + 0.02, rearBraceZ], [L.uprightX - 0.03, L.boardTopY - 0.06, rearBraceZ], 0.015, matHardware, { parent: animGroup, embed: 0.018 });
  makeStrutBetween('pegwall_rear_x_4', [L.uprightX - 0.03, rearMidY + 0.02, rearBraceZ], [-L.uprightX + 0.03, L.boardTopY - 0.06, rearBraceZ], 0.015, matHardware, { parent: animGroup, embed: 0.018 });

  // 2. Main Framed Climbing Pegboard Panel
  const boardGeo = makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.044, L.boardRecess, 0.010, { upAxis: '+z' });
  const boardMesh = markNamedPart(makeMesh('pegwall_board_panel', boardGeo, matBoard));
  boardMesh.position.set(0, L.boardBotY + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Brand Nameplate & Rear Spec Plaque Decals
  const matBrandDecal = makeCanvasDecal('mat_pegwall_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX PEG WALL', w * 0.5, h * 0.52, w - 44);
  }, { width: 512, height: 112, roughness: 0.32, metalness: 0.25 });

  const nameplateW = Math.min(L.boardW * 0.58, 0.62);
  const nameplate = makeMesh('pegwall_brand_plate', bakeConvexEdgeHighlight(makeRoundedBox(nameplateW, 0.072, 0.016, 0.005, 1, 2.6)), matSteel);
  nameplate.position.set(0, L.boardTopY - 0.068, L.boardFrontZ + 0.010);
  animGroup.add(nameplate);
  mountSurfaceDecal('pegwall_brand_decal', nameplate, matBrandDecal, [nameplateW * 0.90, 0.056], {
    face: '+z', surfaceOffset: 0.004, parent: animGroup
  });

  const matRearSpecDecal = makeCanvasDecal('mat_pegwall_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX LOAD 180 KG', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#C8D3E0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('INSPECT PEGS BEFORE USE', w * 0.5, h * 0.68, w - 32);
  }, { width: 384, height: 128, roughness: 0.38, metalness: 0.20 });
  mountSurfaceDecal('pegwall_rear_spec_decal', boardMesh, matRearSpecDecal, [0.34, 0.11], {
    face: '-z', offsetUV: [0, 0.18], surfaceOffset: 0.0045, parent: animGroup
  });

  // 3. Staggered Peg Hole Grid & Active Turned Climbing Pegs
  const holeCoreGeo = new THREE.CylinderGeometry(L.rHole, L.rHole, 0.010, 8);
  const holeRingGeo = new THREE.TorusGeometry(L.rHole + 0.002, 0.0045, 5, 10);

  const pegProfile = [
    [0, 0],
    [L.rPeg * 0.92, 0.002],
    [L.rPeg, 0.015],
    [L.rPeg, 0.132],
    [L.rPeg * 1.18, 0.148],
    [L.rPeg * 1.16, 0.166],
    [L.rPeg * 0.85, 0.178],
    [0, 0.182]
  ];
  const pegGeo = makeLatheProfile(pegProfile, 10);
  const pegCollarGeo = makeLatheProfile([
    [L.rPeg * 1.04, 0.055],
    [L.rPeg * 1.14, 0.062],
    [L.rPeg * 1.14, 0.118],
    [L.rPeg * 1.04, 0.125]
  ], 10);

  const usableW = L.boardW - 0.24;
  const usableBotY = L.boardBotY + 0.16;
  const usableTopY = L.boardTopY - 0.20;
  const colStep = L.cols > 1 ? usableW / (L.cols - 1) : 0;
  const rowStep = L.rows > 1 ? (usableTopY - usableBotY) / (L.rows - 1) : 0;

  const activeSlots = [
    { c: 0, r: 2 },
    { c: Math.min(L.cols - 1, 1), r: 3 },
    { c: Math.max(0, L.cols - 2), r: L.rows - 3 },
    { c: L.cols - 1, r: L.rows - 2 }
  ];
  const activePegPositions = [];

  for (let r = 0; r < L.rows; r++) {
    const baseY = usableBotY + r * rowStep;
    for (let c = 0; c < L.cols; c++) {
      const staggerY = (c % 2 === 1 && r < L.rows - 1) ? rowStep * 0.36 : 0;
      const hx = -usableW * 0.5 + c * colStep;
      const hy = Math.min(usableTopY, baseY + staggerY);

      const core = makeMesh(`peg_hole_${r}_${c}`, holeCoreGeo, matHole, false);
      core.rotation.x = Math.PI * 0.5;
      core.position.set(hx, hy, L.boardFrontZ - 0.001);

      const ring = makeMesh(`peg_bushing_${r}_${c}`, holeRingGeo, matHardware, false);
      ring.position.set(hx, hy, L.boardFrontZ + 0.002);
      animGroup.add(core, ring);

      const activeIdx = activeSlots.findIndex((s) => s.c === c && s.r === r);
      if (activeIdx >= 0) {
        const peg = markNamedPart(makeMesh(`peg_active_${activeIdx + 1}`, pegGeo, matPeg));
        peg.rotation.x = Math.PI * 0.5;
        peg.position.set(hx, hy, L.boardFrontZ - 0.018);
        const grip = makeMesh(`peg_grip_${activeIdx + 1}`, pegCollarGeo, matRubber);
        grip.rotation.x = Math.PI * 0.5;
        grip.position.set(hx, hy, L.boardFrontZ - 0.018);
        animGroup.add(peg, grip);
        activePegPositions.push([hx, hy, L.boardFrontZ + 0.095]);
      }
    }
  }
  holeCoreGeo.dispose(); holeRingGeo.dispose();

  // 4. Cantilevered Pull-Up Header & Digital Timer Display (Structure Knob #1)
  let topStackY = L.wallHeight;
  if (hasPullupHeader) {
    const armLen = 0.42;
    const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [armLen, 0.025], [armLen, 0.095], [0, 0.145]],
      0.044, 0.007, { axis: 'x', cornerRadius: 0.010, bevelSegments: 1 }
    ));
    const pullupY = L.wallHeight + 0.025;
    const pullupZ = armLen - 0.035;

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ux = sgn * L.uprightX;
      const arm = markNamedPart(makeMesh(`pegwall_pullup_arm_${tag}`, armGeo, matSteel));
      arm.position.set(ux, L.wallHeight - 0.065, 0);
      animGroup.add(arm);

      makeStrutBetween(
        `pegwall_pullup_gusset_${tag}`,
        [ux, L.wallHeight - 0.28, L.uprightD * 0.35],
        [ux, pullupY - 0.03, pullupZ - 0.08],
        0.016, matHardware, { parent: animGroup, embed: 0.018 }
      );
    }
    armGeo.dispose();

    const barLen = L.uprightX * 2 + 0.14;
    const pullupBar = markNamedPart(makeStrutBetween(
      'pegwall_pullup_bar',
      [-barLen * 0.5, pullupY, pullupZ],
      [barLen * 0.5, pullupY, pullupZ],
      L.rBar, matHardware, { parent: animGroup, embed: 0.0 }
    ));
    markNamedPart(pullupBar);

    const sleeveGeo = new THREE.CylinderGeometry(L.rBar + 0.005, L.rBar + 0.005, 0.22, 12);
    const capGeo = new THREE.SphereGeometry(L.rBar + 0.004, 10, 8);
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sleeve = makeMesh(`pegwall_grip_sleeve_${tag}`, sleeveGeo, matRubber);
      sleeve.rotation.z = Math.PI * 0.5;
      sleeve.position.set(sgn * (L.uprightX * 0.52), pullupY, pullupZ);
      const cap = makeMesh(`pegwall_bar_cap_${tag}`, capGeo, matRubber);
      cap.position.set(sgn * (barLen * 0.5), pullupY, pullupZ);
      animGroup.add(sleeve, cap);
    }
    sleeveGeo.dispose(); capGeo.dispose();

    // Recessed Digital Timer Box + Front Glass + Accent LED Strip
    const timerW = 0.50;
    const timerH = 0.15;
    const timerD = 0.085;
    const timerY = L.wallHeight + timerH * 0.5 - 0.012;
    const timerGeo = makeRecessedPanel(timerW, timerH, timerD, 0.022, 0.024, 0.008, { upAxis: '+z' });
    const timerBox = markNamedPart(makeMesh('pegwall_timer_housing', timerGeo, matSteel));
    timerBox.position.set(0, timerY, 0.015);
    animGroup.add(timerBox);
    timerGeo.dispose();

    const screenBack = makeMesh('pegwall_timer_screen_plate', makeRoundedBox(timerW - 0.056, timerH - 0.052, 0.008, 0.002, 1, 2.2), matHole, false);
    screenBack.position.set(0, timerY, 0.015 + timerD * 0.5 - 0.020);
    animGroup.add(screenBack);
    mountSurfaceDecal('pegwall_timer_readout', screenBack, matTimerDecal, [timerW - 0.064, timerH - 0.060], {
      face: '+z', surfaceOffset: 0.003, parent: animGroup
    });

    const lens = makeMesh('pegwall_timer_glass', makeRoundedBox(timerW - 0.048, timerH - 0.046, 0.006, 0.002, 1, 2.4), matGlass, false);
    lens.position.set(0, timerY, 0.015 + timerD * 0.5 - 0.006);
    animGroup.add(lens);

    const ledStrip = markNamedPart(makeMesh('pegwall_led_strip', makeRoundedBox(L.boardW * 0.72, 0.014, 0.018, 0.004, 1, 2.2), matLed, false));
    ledStrip.position.set(0, L.boardTopY + 0.012, L.boardD * 0.5 + 0.012);
    animGroup.add(ledStrip);

    topStackY = timerY + timerH * 0.5;
  }

  // 5. Front Landing Crash Mat, Side Peg Holster & Asymmetric Chalk Bucket (Structure Knob #2)
  let crashMatMesh = null;
  if (hasCrashMat) {
    const matGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.032, 2, 2.3);
    crashMatMesh = markNamedPart(makeMesh('pegwall_crash_mat', matGeo, matVinyl));
    crashMatMesh.position.set(0, L.matH * 0.5, L.matCenterZ);
    animGroup.add(crashMatMesh);
    matGeo.dispose();

    const handleGeo = new THREE.TorusGeometry(0.036, 0.008, 6, 12, Math.PI);
    for (const sgn of [-1, 1]) {
      const hdl = makeMesh(`pegwall_mat_handle_${sgn > 0 ? 'l' : 'r'}`, handleGeo, matRubber);
      hdl.rotation.set(0, sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5, -Math.PI * 0.5);
      hdl.position.set(sgn * (L.matW * 0.5 + 0.002), L.matH * 0.5, L.matCenterZ);
      animGroup.add(hdl);
    }
    handleGeo.dispose();

    const matLandingDecal = makeCanvasDecal('mat_pegwall_landing_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(255,255,255,0.68)';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = 'rgba(255,255,255,0.78)';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DROP ZONE', w * 0.5, h * 0.5, w - 64);
    }, { width: 384, height: 192, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('pegwall_mat_dropzone', crashMatMesh, matLandingDecal, [L.matW * 0.56, L.matD * 0.44], {
      face: '+y', surfaceOffset: 0.004, parent: animGroup
    });

    // Right-Side Spare Peg Holster Rack (-X)
    const holsterX = -L.uprightX - L.uprightW * 0.5 - 0.036;
    const holsterY = 1.06;
    const holsterBox = markNamedPart(makeMesh('pegwall_peg_holster', bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.095, 0.14, 0.010, 2, 2.5)), matSteel));
    holsterBox.position.set(holsterX, holsterY, 0.01);
    animGroup.add(holsterBox);

    for (const [si, sz] of [-0.034, 0.034].entries()) {
      const sparePeg = makeMesh(`peg_spare_${si + 1}`, pegGeo, matPeg);
      sparePeg.position.set(holsterX - 0.004, holsterY - 0.02, 0.01 + sz);
      animGroup.add(sparePeg);
    }

    // Left-Side Asymmetric Chalk Bucket (+X)
    const bucketX = L.uprightX + L.uprightW * 0.5 + L.rBucket + 0.024;
    const bucketY = 0.96;
    makeStrutBetween('pegwall_chalk_arm', [L.uprightX + 0.02, bucketY + 0.04, 0], [bucketX - L.rBucket + 0.01, bucketY + 0.04, 0], 0.012, matHardware, { parent: animGroup, embed: 0.016 });
    const bucketRing = makeMesh('pegwall_chalk_ring', new THREE.TorusGeometry(L.rBucket + 0.008, 0.009, 8, 16), matHardware);
    bucketRing.rotation.x = Math.PI * 0.5;
    bucketRing.position.set(bucketX, bucketY + 0.04, 0);

    const bucketGeo = makeLatheProfile([
      [0, 0], [L.rBucket * 0.78, 0], [L.rBucket, 0.17], [L.rBucket * 1.04, 0.18],
      [L.rBucket * 0.90, 0.18], [L.rBucket * 0.84, 0.02], [0, 0.02]
    ], 14);
    const bucketMesh = markNamedPart(makeMesh('pegwall_chalk_bucket', bucketGeo, matSteel));
    bucketMesh.position.set(bucketX, bucketY - 0.11, 0);
    bucketGeo.dispose();

    const chalkMoundGeo = makeSmoothBlob(L.rBucket * 0.72, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleY: 0.48, seed: 19 });
    const chalkMound = makeMesh('pegwall_chalk_mound', chalkMoundGeo, matChalk);
    chalkMound.position.set(bucketX, bucketY + 0.045, 0);
    chalkMoundGeo.dispose();
    animGroup.add(bucketRing, bucketMesh, chalkMound);
  }
  pegGeo.dispose(); pegCollarGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.boardBotY + L.boardH * 0.52, L.boardFrontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  if (activePegPositions.length >= 2) {
    const p1 = activePegPositions[activePegPositions.length - 2];
    const p2 = activePegPositions[activePegPositions.length - 1];
    addSocket('slot_1', animGroup, p1, [0, 0, 0], { accepts: ['tool', 'pickup'] });
    addSocket('slot_2', animGroup, p2, [0, 0, 0], { accepts: ['tool', 'pickup'] });
  }

  addAutoCollider([boardMesh, topBeam, botBeam], {
    name: 'col_pegwall_structure',
    type: 'box',
    parentNode: animGroup,
    pad: 0.04,
    layer: 'prop'
  });
  if (crashMatMesh) {
    addAutoCollider(crashMatMesh, {
      name: 'col_pegwall_crash_mat',
      type: 'box',
      parentNode: animGroup,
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