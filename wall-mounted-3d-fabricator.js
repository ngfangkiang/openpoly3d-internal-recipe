// Asset: wall_mounted_3d_fabricator | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Wall-mounted 3D fabricator with recessed chamber, hinged polycarbonate door, dual-axis gantry, and optional side filament spool bay.

export const meta = {
  id: 'wall_mounted_3d_fabricator',
  name: 'Wall-Mounted 3D Fabricator',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['fabricator', '3d_printer', 'wall_mounted', 'crafting', 'workshop', 'lab', 'scifi', 'interactive'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Heated build plate center inside the fabrication chamber for active prints or pickups',
    top_stack: 'Top crown shelf for stacking filament canisters, tools, or small workshop props',
    slot_1: 'Right-side utility feed port for auxiliary filament cartridges or diagnostic pods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lab_ceramic',
      options: ['lab_ceramic', 'industrial_amber', 'cyber_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chamberWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.94,
      step: 0.04
    },
    hasSpoolBay: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Lab Ceramic Fabricator',
      values: { colorway: 'lab_ceramic', accentColor: '', chamberWidth: 0.72, hasSpoolBay: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Unit',
      values: { colorway: 'industrial_amber', accentColor: '', chamberWidth: 0.56, hasSpoolBay: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Workshop Fabricator',
      values: { colorway: 'industrial_amber', accentColor: '', chamberWidth: 0.94, hasSpoolBay: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Print Cycle',
      values: { colorway: 'cyber_obsidian', accentColor: '#00E5FF', chamberWidth: 0.76, hasSpoolBay: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Flush-Mount Bay',
      values: { colorway: 'cyber_obsidian', accentColor: '#FF9E2C', chamberWidth: 0.86, hasSpoolBay: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'filament_spool_rack',
    'wall_tool_pegboard',
    'holographic_blueprint_pad',
    'industrial_parts_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lab_ceramic', 'industrial_amber', 'cyber_obsidian'], 'lab_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chamberWidth = clamp(options.chamberWidth, 0.56, 0.94, 0.72);
  const hasSpoolBay = options.hasSpoolBay !== undefined ? Boolean(options.hasSpoolBay) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chamberWidth, hasSpoolBay, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    lab_ceramic:      { body: '#E6ECF2', trim: '#3D4654', metal: '#B8C4D0', brass: '#D4A24C', spoolA: '#2F6FD6', spoolB: '#FF9E2C', core: '#00E5FF', glass: '#8FD3F4' },
    industrial_amber: { body: '#6C747E', trim: '#323842', metal: '#A6B2BE', brass: '#D9A441', spoolA: '#FF9E2C', spoolB: '#C93B4B', core: '#FF9E2C', glass: '#9AD4E8' },
    cyber_obsidian:   { body: '#2E3440', trim: '#4C566A', metal: '#9AA7B6', brass: '#C89B54', spoolA: '#FF3B6B', spoolB: '#00E5FF', core: '#FF3B6B', glass: '#7BC8E8' }
  };
  const pal = PALETTES[colorway] || PALETTES.lab_ceramic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const wallPlateD = 0.032 * S;
  const bodyW = chamberWidth * S;
  const bodyH = 0.62 * S;
  const bodyD = 0.44 * S;
  const wallThick = 0.052 * S;
  const recessD = bodyD - 0.078 * S;
  const innerW = bodyW - wallThick * 2;
  const innerH = bodyH - wallThick * 2;
  const bodyCenterY = 0.05 * S;
  const bodyCenterZ = wallPlateD + bodyD * 0.5 - 0.012 * S;
  const frontFaceZ = bodyCenterZ + bodyD * 0.5;
  const backWallInnerZ = frontFaceZ - recessD;

  const crownH = 0.088 * S;
  const crownW = bodyW - 0.016 * S;
  const crownD = bodyD - 0.018 * S;
  const crownCenterY = bodyCenterY + bodyH * 0.5 + crownH * 0.5 - 0.008 * S;
  const crownTopY = crownCenterY + crownH * 0.5;

  const consoleH = 0.16 * S;
  const consoleW = bodyW - 0.020 * S;
  const consoleD = bodyD * 0.78;
  const consoleCenterY = bodyCenterY - bodyH * 0.5 - consoleH * 0.5 + 0.008 * S;
  const consoleCenterZ = wallPlateD + consoleD * 0.5 - 0.010 * S;

  const doorW = innerW + 0.044 * S;
  const doorH = innerH + 0.044 * S;
  const doorThick = 0.028 * S;
  const doorFrameW = 0.036 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeY = bodyCenterY;
  const doorHingeZ = frontFaceZ + doorThick * 0.5 + 0.004 * S;

  const buildPlateW = innerW * 0.78;
  const buildPlateD = recessD * 0.68;
  const buildPlateH = 0.024 * S;
  const buildPlateY = bodyCenterY - innerH * 0.5 + 0.068 * S;
  const buildPlateTopY = buildPlateY + buildPlateH * 0.5;
  const buildPlateZ = backWallInnerZ + recessD * 0.52;

  const gantryY = bodyCenterY + innerH * 0.16;
  const gantryZ = buildPlateZ;
  const printheadX = 0.02 * S;

  const L = strictLayout({
    S, wallPlateD, bodyW, bodyH, bodyD, wallThick, recessD, innerW, innerH,
    bodyCenterY, bodyCenterZ, frontFaceZ, backWallInnerZ,
    crownH, crownW, crownD, crownCenterY, crownTopY,
    consoleH, consoleW, consoleD, consoleCenterY, consoleCenterZ,
    doorW, doorH, doorThick, doorFrameW, doorHingeX, doorHingeY, doorHingeZ,
    buildPlateW, buildPlateD, buildPlateH, buildPlateY, buildPlateTopY, buildPlateZ,
    gantryY, gantryZ, printheadX, hasSpoolBay
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const matBody = makeMat('mat_fab_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fab_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.05,
    microTexture: true, microKind: 'rubber', normalScale: 0.25, weathering: 'subtle'
  });
  const matMetal = makeMat('mat_fab_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_fab_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSpoolA = makeMat('mat_fab_spool_a', 'cloth_accent', {
    color: pal.spoolA, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.28
  });
  const matSpoolB = makeMat('mat_fab_spool_b', 'cloth_accent', {
    color: pal.spoolB, roughness: 0.56, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.28
  });
  const matGlass = makeMat('mat_fab_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_fab_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lab_ceramic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_fab_body) matByName.mat_fab_body.color.set(p.body);
    if (matByName.mat_fab_trim) matByName.mat_fab_trim.color.set(p.trim);
    if (matByName.mat_fab_metal) matByName.mat_fab_metal.color.set(p.metal);
    if (matByName.mat_fab_brass) matByName.mat_fab_brass.color.set(p.brass);
    if (matByName.mat_fab_spool_a) matByName.mat_fab_spool_a.color.set(p.spoolA);
    if (matByName.mat_fab_spool_b) matByName.mat_fab_spool_b.color.set(p.spoolB);
    if (matByName.mat_fab_glass) matByName.mat_fab_glass.color.set(p.glass);
    if (matByName.mat_fab_core) {
      matByName.mat_fab_core.color.set(cHex);
      setDayEmissive(matByName.mat_fab_core, cHex, 0.24);
      setNightEmissive(matByName.mat_fab_core, cHex, 1.45);
    }
  });

  // 1. Wall-Mount Backplate, Cleat Brackets & Rear Utility Details
  const backPlateW = L.bodyW + 0.08 * S;
  const backPlateH = L.bodyH + L.consoleH + 0.05 * S;
  const backPlateY = (L.crownCenterY + L.consoleCenterY) * 0.5 - 0.02 * S;
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPlateW, backPlateH, L.wallPlateD, 0.012 * S, 2, smoothVal));
  const backPlate = markNamedPart(makeMesh('wall_mount_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, backPlateY, L.wallPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rBolt * 1.35, 0], [rBolt * 1.35, 0.008 * S],
    [rBolt, 0.010 * S], [rBolt, 0.020 * S], [rBolt * 0.65, 0.023 * S], [0, 0.023 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matMetal);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (backPlateW * 0.5 - 0.024 * S), backPlateY + sy * (backPlateH * 0.5 - 0.028 * S), L.wallPlateD - 0.003 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [L.consoleD * 0.66, 0], [0, -0.15 * S]],
    0.028 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`wall_support_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matMetal);
    gusset.position.set(sx * (L.consoleW * 0.36), L.consoleCenterY - L.consoleH * 0.5 + 0.012 * S, L.wallPlateD - 0.006 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const ventBackGeo = makeRecessedPanel(L.bodyW * 0.52, 0.12 * S, 0.036 * S, 0.016 * S, 0.018 * S, 0.006 * S, { upAxis: '-z' });
  const ventBack = makeMesh('rear_exhaust_shroud', ventBackGeo, matMetal);
  ventBack.position.set(0, L.bodyCenterY + L.bodyH * 0.22, L.wallPlateD * 0.35);
  animGroup.add(ventBack);
  ventBackGeo.dispose();

  // 2. Main Fabrication Chamber Shell (Hollow +Z Cavity)
  const chamberGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallThick, L.recessD, 0.016 * S, { upAxis: '+z' });
  const chamberMesh = markNamedPart(makeMesh('chamber_housing', chamberGeo, matBody));
  chamberMesh.position.set(0, L.bodyCenterY, L.bodyCenterZ);
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.026 * S, L.bodyD + 0.012 * S, 0.008 * S, 2, smoothVal));
  const collarTop = makeMesh('chassis_band_top', collarGeo, matTrim);
  collarTop.position.set(0, L.bodyCenterY + L.bodyH * 0.5 - 0.014 * S, L.bodyCenterZ);
  animGroup.add(collarTop);
  const collarBot = makeMesh('chassis_band_bot', collarGeo, matTrim);
  collarBot.position.set(0, L.bodyCenterY - L.bodyH * 0.5 + 0.014 * S, L.bodyCenterZ);
  animGroup.add(collarBot);
  collarGeo.dispose();

  // Top Crown Cap & Top-Down Cooling Vents
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.016 * S, 2, smoothVal, 0.94));
  const crownMesh = markNamedPart(makeMesh('chamber_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.crownCenterY, L.bodyCenterZ - 0.004 * S);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const ventSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.26, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.8));
  for (let vi = 0; vi < 4; vi++) {
    const vz = L.bodyCenterZ - L.crownD * 0.24 + vi * 0.056 * S;
    const vL = makeMesh(`top_vent_l_${vi + 1}`, ventSlotGeo, matTrim);
    vL.position.set(-L.crownW * 0.24, L.crownTopY + 0.002 * S, vz);
    animGroup.add(vL);
    const vR = makeMesh(`top_vent_r_${vi + 1}`, ventSlotGeo, matTrim);
    vR.position.set(L.crownW * 0.24, L.crownTopY + 0.002 * S, vz);
    animGroup.add(vR);
  }
  ventSlotGeo.dispose();

  const statusBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW * 0.44, 0.018 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const statusBar = markNamedPart(makeMesh('crown_status_bar', statusBarGeo, matCore, false));
  statusBar.position.set(0, L.crownCenterY + 0.004 * S, L.bodyCenterZ + L.crownD * 0.5 - 0.002 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // 3. Lower Control Console, Recessed Screen Decal & Tactile Controls
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW, L.consoleH, L.consoleD, 0.016 * S, 2, smoothVal));
  const consoleMesh = markNamedPart(makeMesh('control_console', consoleGeo, matBody));
  consoleMesh.position.set(0, L.consoleCenterY, L.consoleCenterZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const screenBezelW = L.consoleW * 0.46;
  const screenBezelH = L.consoleH * 0.64;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.026 * S, 0.012 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('console_screen_bezel', screenBezelGeo, matTrim));
  screenBezel.position.set(-L.consoleW * 0.16, L.consoleCenterY, L.consoleCenterZ + L.consoleD * 0.5 + 0.004 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_fab_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('FAB-OS v4.2  ACTIVE', 24, 52, w - 48);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('NOZZLE: 215C  BED: 65C', 24, 96, w - 48);
    ctx2d.fillStyle = '#18324A';
    ctx2d.fillRect(24, 120, w - 48, 28);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(24, 120, (w - 48) * 0.78, 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('LAYER 142/180  78%', 24, 188, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('console_screen_ui', screenBezel, matScreenDecal, [screenBezelW - 0.026 * S, screenBezelH - 0.026 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const rDial = 0.028 * S;
  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rDial, 0], [rDial, 0.018 * S], [rDial * 0.86, 0.024 * S], [0, 0.024 * S]
  ], 16));
  const dialMesh = makeMesh('console_rotary_dial', dialGeo, matMetal);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(L.consoleW * 0.24, L.consoleCenterY, L.consoleCenterZ + L.consoleD * 0.5 - 0.004 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const btnPower = makeMesh('console_power_btn', btnGeo, matCore, false);
  btnPower.position.set(L.consoleW * 0.37, L.consoleCenterY + 0.020 * S, L.consoleCenterZ + L.consoleD * 0.5 + 0.004 * S);
  animGroup.add(btnPower);
  const btnStop = makeMesh('console_stop_btn', btnGeo, matBrass);
  btnStop.position.set(L.consoleW * 0.37, L.consoleCenterY - 0.020 * S, L.consoleCenterZ + L.consoleD * 0.5 + 0.004 * S);
  animGroup.add(btnStop);
  btnGeo.dispose();

  // 4. Interior Heated Build Plate, Vertical Leadscrews & Active Fabricated Artifact
  const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.buildPlateW, L.buildPlateH, L.buildPlateD, 0.006 * S, 1, 2.8));
  const bedMesh = markNamedPart(makeMesh('heated_build_plate', bedGeo, matTrim));
  bedMesh.position.set(0, L.buildPlateY, L.buildPlateZ);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const bedSurfaceGeo = makeRoundedBox(L.buildPlateW - 0.022 * S, 0.006 * S, L.buildPlateD - 0.022 * S, 0.002 * S, 1, 2.8);
  const bedSurface = makeMesh('build_plate_grid', bedSurfaceGeo, matMetal);
  bedSurface.position.set(0, L.buildPlateTopY + 0.002 * S, L.buildPlateZ);
  animGroup.add(bedSurface);
  bedSurfaceGeo.dispose();

  const bedPedestalGeo = makeRoundedBox(L.buildPlateW * 0.52, 0.056 * S, L.buildPlateD * 0.44, 0.008 * S, 1, 2.8);
  const bedPedestal = makeMesh('build_plate_pedestal', bedPedestalGeo, matMetal);
  bedPedestal.position.set(0, L.buildPlateY - 0.032 * S, L.buildPlateZ);
  animGroup.add(bedPedestal);
  bedPedestalGeo.dispose();

  const chamberTopInnerY = L.bodyCenterY + L.innerH * 0.5;
  const chamberBotInnerY = L.bodyCenterY - L.innerH * 0.5;
  for (const sx of [-1, 1]) {
    const railX = sx * (L.innerW * 0.44);
    makeStrutBetween(
      `z_leadscrew_${sx > 0 ? 'l' : 'r'}`,
      [railX, chamberBotInnerY, L.gantryZ],
      [railX, chamberTopInnerY, L.gantryZ],
      0.011 * S, matMetal, { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const ledStripGeo = makeRoundedBox(L.innerW * 0.78, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  const ledStrip = makeMesh('chamber_led_bar', ledStripGeo, matCore, false);
  ledStrip.position.set(0, chamberTopInnerY - 0.008 * S, L.frontFaceZ - 0.052 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // Half-fabricated glowing geometric prototype sitting firmly on the build plate
  const artifactRaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.012 * S], [0, 0.012 * S]
  ], 16));
  const artifactRaft = makeMesh('print_job_raft', artifactRaftGeo, matSpoolA);
  artifactRaft.position.set(0, L.buildPlateTopY + 0.002 * S, L.buildPlateZ);
  animGroup.add(artifactRaft);
  artifactRaftGeo.dispose();

  const artifactBodyGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const artifactBody = markNamedPart(makeMesh('print_job_artifact', artifactBodyGeo, matSpoolA));
  artifactBody.position.set(0, L.buildPlateTopY + 0.054 * S, L.buildPlateZ);
  artifactBody.rotation.y = Math.PI * 0.25;
  animGroup.add(artifactBody);
  artifactBodyGeo.dispose();

  // 5. Dual-Axis Prismatic Gantry & Extruder Printhead (Zeroed Rest Pose)
  const gantryPivot = markNamedPart(mountPivotAtLocal('gantry_pivot', animGroup, [0, L.gantryY, L.gantryZ], {
    role: 'gantry_z_axis',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.08 * S, 0.12 * S] }
  }));

  makeStrutBetween(
    'gantry_rail_upper',
    [-L.innerW * 0.46, 0.020 * S, 0],
    [L.innerW * 0.46, 0.020 * S, 0],
    0.009 * S, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: gantryPivot }
  );
  makeStrutBetween(
    'gantry_rail_lower',
    [-L.innerW * 0.46, -0.020 * S, 0],
    [L.innerW * 0.46, -0.020 * S, 0],
    0.009 * S, matMetal, { embed: 0.012 * S, radialSeg: 10, parent: gantryPivot }
  );

  const carriageBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const blk = makeMesh(`gantry_end_block_${sx > 0 ? 'l' : 'r'}`, carriageBlockGeo, matTrim);
    blk.position.set(sx * (L.innerW * 0.44), 0, 0);
    gantryPivot.add(blk);
  }
  carriageBlockGeo.dispose();

  const printheadPivot = markNamedPart(mountPivotAtLocal('printhead_pivot', gantryPivot, [L.printheadX, 0, 0], {
    role: 'printhead_x_axis',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.innerW * 0.30, L.innerW * 0.30] }
  }));

  const headHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.092 * S, 0.078 * S, 0.012 * S, 2, smoothVal));
  const headHousing = markNamedPart(makeMesh('extruder_carriage', headHousingGeo, matTrim));
  headHousing.position.set(0, -0.006 * S, 0.014 * S);
  printheadPivot.add(headHousing);
  headHousingGeo.dispose();

  const fanShroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.016 * S, 0.006 * S, 1, 2.8));
  const fanShroud = makeMesh('extruder_fan_shroud', fanShroudGeo, matMetal);
  fanShroud.position.set(0, -0.004 * S, 0.056 * S);
  printheadPivot.add(fanShroud);
  fanShroudGeo.dispose();

  const rNozzle = 0.016 * S;
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.046 * S], [rNozzle * 0.28, -0.046 * S], [rNozzle * 0.85, -0.018 * S],
    [rNozzle, 0], [0, 0]
  ], 12));
  const nozzleMesh = markNamedPart(makeMesh('extruder_brass_nozzle', nozzleGeo, matBrass));
  nozzleMesh.position.set(0, -0.048 * S, 0.014 * S);
  printheadPivot.add(nozzleMesh);
  nozzleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', printheadPivot, [0, -0.068 * S, 0.014 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const uvRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 16);
  const uvRing = makeMesh('uv_curing_ring', uvRingGeo, matCore, false);
  uvRing.rotation.x = Math.PI * 0.5;
  corePivot.add(uvRing);
  uvRingGeo.dispose();

  // 6. Hinged Polycarbonate Chamber Door (Left-Jamb -X Vertical Hinge, Swings Outward +Z)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'chamber_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.62, 0] });

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorFrameW, L.doorThick, 0.006 * S, 1, 2.8));
  const doorTopRail = makeMesh('door_rail_top', hRailGeo, matTrim);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorFrameW * 0.5, 0);
  doorOffset.add(doorTopRail);
  const doorBotRail = makeMesh('door_rail_bot', hRailGeo, matTrim);
  doorBotRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorFrameW * 0.5, 0);
  doorOffset.add(doorBotRail);
  hRailGeo.dispose();

  const sideRailH = L.doorH - L.doorFrameW * 2 + 0.008 * S;
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, sideRailH, L.doorThick, 0.006 * S, 1, 2.8));
  const doorLeftRail = makeMesh('door_rail_left', vRailGeo, matTrim);
  doorLeftRail.position.set(L.doorFrameW * 0.5, 0, 0);
  doorOffset.add(doorLeftRail);
  const doorRightRail = makeMesh('door_rail_right', vRailGeo, matTrim);
  doorRightRail.position.set(L.doorW - L.doorFrameW * 0.5, 0, 0);
  doorOffset.add(doorRightRail);
  vRailGeo.dispose();

  const glassW = L.doorW - L.doorFrameW * 2 + 0.012 * S;
  const glassH = L.doorH - L.doorFrameW * 2 + 0.012 * S;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.008 * S, 0.002 * S, 1, 2.8);
  const doorGlass = markNamedPart(makeMesh('door_polycarb_glass', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, 0);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.14 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const doorHandle = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matBrass));
  doorHandle.position.set(L.doorW - L.doorFrameW * 0.5, 0, L.doorThick * 0.5 + 0.022 * S);
  doorOffset.add(doorHandle);
  handleBarGeo.dispose();

  for (const sy of [-1, 1]) {
    makeStrutBetween(
      `door_handle_standoff_${sy > 0 ? 't' : 'b'}`,
      [L.doorW - L.doorFrameW * 0.5, sy * 0.052 * S, L.doorThick * 0.3],
      [L.doorW - L.doorFrameW * 0.5, sy * 0.052 * S, L.doorThick * 0.5 + 0.018 * S],
      0.007 * S, matMetal, { embed: 0.006 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  const rHinge = 0.012 * S;
  const hingeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S], [rHinge, -0.028 * S], [rHinge, 0.028 * S], [0, 0.028 * S]
  ], 10));
  for (const sy of [-1, 1]) {
    const hinge = makeMesh(`door_hinge_knuckle_${sy > 0 ? 't' : 'b'}`, hingeGeo, matMetal);
    hinge.position.set(L.doorHingeX, L.doorHingeY + sy * (L.doorH * 0.32), L.doorHingeZ - 0.006 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 7. Conditional Right-Side Filament Spool Bay & Telemetry Gauge (hasSpoolBay)
  if (hasSpoolBay) {
    const spoolBayGroup = makeGroup('filament_spool_bay');
    animGroup.add(spoolBayGroup);

    const mountX = L.bodyW * 0.5;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.34 * S, 0.095 * S, 0.012 * S, 2, smoothVal));
    const spoolArm = markNamedPart(makeMesh('spool_bay_housing', armGeo, matTrim));
    spoolArm.position.set(mountX + 0.055 * S, L.bodyCenterY + 0.04 * S, L.bodyCenterZ - 0.02 * S);
    spoolBayGroup.add(spoolArm);
    armGeo.dispose();

    const rSpool = 0.088 * S;
    const spoolFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.036 * S], [rSpool, -0.036 * S], [rSpool, -0.028 * S],
      [rSpool * 0.54, -0.026 * S], [rSpool * 0.54, 0.026 * S],
      [rSpool, 0.028 * S], [rSpool, 0.036 * S], [0, 0.036 * S]
    ], 18));
    const spoolCoreGeo = makeLatheProfile([
      [0, -0.026 * S], [rSpool * 0.88, -0.026 * S], [rSpool * 0.88, 0.026 * S], [0, 0.026 * S]
    ], 16);

    const spoolOffsets = [
      { tag: 'upper', y: L.bodyCenterY + 0.14 * S, mat: matSpoolA },
      { tag: 'lower', y: L.bodyCenterY - 0.06 * S, mat: matSpoolB }
    ];
    for (const sp of spoolOffsets) {
      const flange = makeMesh(`filament_spool_flange_${sp.tag}`, spoolFlangeGeo, matMetal);
      flange.rotation.z = -Math.PI * 0.5;
      flange.position.set(mountX + 0.132 * S, sp.y, L.bodyCenterZ - 0.02 * S);
      spoolBayGroup.add(flange);

      const coil = makeMesh(`filament_spool_coil_${sp.tag}`, spoolCoreGeo, sp.mat);
      coil.rotation.z = -Math.PI * 0.5;
      coil.position.set(mountX + 0.132 * S, sp.y, L.bodyCenterZ - 0.02 * S);
      spoolBayGroup.add(coil);

      makeStrutBetween(
        `spool_axle_${sp.tag}`,
        [mountX + 0.04 * S, sp.y, L.bodyCenterZ - 0.02 * S],
        [mountX + 0.175 * S, sp.y, L.bodyCenterZ - 0.02 * S],
        0.014 * S, matBrass, { embed: 0.010 * S, radialSeg: 10, parent: spoolBayGroup }
      );
    }
    spoolFlangeGeo.dispose();
    spoolCoreGeo.dispose();

    const rTube = 0.008 * S;
    const feedTubeGeo = makeTaperedTube([
      [mountX + 0.11 * S, L.bodyCenterY + 0.21 * S, L.bodyCenterZ - 0.02 * S],
      [mountX + 0.12 * S, L.crownTopY + 0.055 * S, L.bodyCenterZ - 0.02 * S],
      [mountX - 0.04 * S, L.crownTopY + 0.070 * S, L.bodyCenterZ - 0.01 * S],
      [L.crownW * 0.12, L.crownTopY - 0.012 * S, L.bodyCenterZ]
    ], rTube, 18, 8);
    const feedTube = markNamedPart(makeMesh('ptfe_filament_tube', feedTubeGeo, matMetal));
    spoolBayGroup.add(feedTube);
    feedTubeGeo.dispose();

    // Circular Chamber Humidity/Pressure Dial Gauge on Spool Bay Front
    const rGauge = 0.036 * S;
    const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rGauge, 0], [rGauge, 0.016 * S], [rGauge * 0.88, 0.020 * S], [0, 0.020 * S]
    ], 18));
    const gaugeMesh = makeMesh('spool_bay_gauge', gaugeGeo, matBrass);
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(mountX + 0.058 * S, L.bodyCenterY + 0.04 * S, L.bodyCenterZ + 0.024 * S);
    spoolBayGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_fab_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#121C26';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, Math.PI * 0.8, Math.PI * 1.9);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.24, cy - h * 0.18);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('18% RH', cx, cy + h * 0.28, w * 0.65);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.10 });
    mountSurfaceDecal('spool_bay_gauge_face', gaugeMesh, matGaugeDecal, [rGauge * 1.65, rGauge * 1.65], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: spoolBayGroup
    });
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, 0.11 * S, 0.006 * S, 1, 2.8));
    const sideCap = makeMesh('side_feed_port_cover', capGeo, matMetal);
    sideCap.position.set(L.bodyW * 0.5 + 0.004 * S, L.bodyCenterY + 0.04 * S, L.bodyCenterZ - 0.02 * S);
    animGroup.add(sideCap);
    capGeo.dispose();
  }

  // 8. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.buildPlateTopY + 0.005 * S, L.buildPlateZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, L.bodyCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + (hasSpoolBay ? 0.18 * S : 0.018 * S), L.bodyCenterY + 0.04 * S, L.bodyCenterZ - 0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_fabricator_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_fabricator_door',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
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