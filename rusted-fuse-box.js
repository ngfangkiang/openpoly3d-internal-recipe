// Asset: rusted_fuse_box | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted rusted industrial fuse box with hinged steel door, internal cartridge fuses,
// side throw-lever, hazard stencil decal, pilot lamp, and optional conduit pipe assembly.

export const meta = {
  id: 'rusted_fuse_box',
  name: 'Rusted Fuse Box',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'switch_trigger', 'customizable_colorway'],
  sceneTags: ['industrial', 'fuse_box', 'electrical', 'rusted', 'breaker', 'hazard', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside fuse bay cavity for key fuses, wire bridges, or electrical spark VFX',
    top_stack: 'Top center of rain hood for small props or warning beacons',
    slot_1: 'Bottom conduit port for modular pipe runs or sparking cable VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxidized_factory',
      options: ['oxidized_factory', 'bunker_olive', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasConduitPipes: {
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
      label: 'Oxidized Factory Box',
      values: { colorway: 'oxidized_factory', accentColor: '', boxWidth: 0.54, hasConduitPipes: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bunker Panel',
      values: { colorway: 'bunker_olive', accentColor: '', boxWidth: 0.44, hasConduitPipes: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Breaker',
      values: { colorway: 'hazard_amber', accentColor: '', boxWidth: 0.72, hasConduitPipes: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Live Night Fault Box',
      values: { colorway: 'oxidized_factory', accentColor: '#FF9E2C', boxWidth: 0.58, hasConduitPipes: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Stripped Subpanel',
      values: { colorway: 'bunker_olive', accentColor: '#00E5FF', boxWidth: 0.64, hasConduitPipes: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_wall_conduit',
    'emergency_pull_switch',
    'rusted_junction_panel',
    'hazard_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxidized_factory', 'bunker_olive', 'hazard_amber'], 'oxidized_factory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.72, 0.54);
  const hasConduitPipes = options.hasConduitPipes !== undefined ? Boolean(options.hasConduitPipes) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasConduitPipes, openAmount, nightMode, scale: scaleVal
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
    oxidized_factory: { body: '#66717A', rust: '#8B4A2B', iron: '#3A414A', copper: '#C88446', bakelite: '#2D2A29', grip: '#C93B4B', lamp: '#FF9E2C' },
    bunker_olive:     { body: '#5D6652', rust: '#7C4428', iron: '#343A37', copper: '#BFA054', bakelite: '#282B2A', grip: '#D46A2C', lamp: '#00E5FF' },
    hazard_amber:     { body: '#B88435', rust: '#7A3E22', iron: '#353A42', copper: '#D4A24C', bakelite: '#2A282B', grip: '#C93B4B', lamp: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.oxidized_factory;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.72 * S;
  const boxD = 0.24 * S;
  const backPlateD = 0.024 * S;
  const wallBorder = 0.036 * S;
  const recessDepth = boxD * 0.76;
  const boxCenterY = boxH * 0.5;
  const boxCenterZ = backPlateD + boxD * 0.5;
  const frontFaceZ = backPlateD + boxD;
  const cavityBackZ = frontFaceZ - recessDepth;
  const doorThick = 0.028 * S;
  const doorW = boxW - 0.012 * S;
  const doorH = boxH - 0.016 * S;
  const rConduit = 0.022 * S;
  const rFuse = 0.019 * S;
  const rHinge = 0.014 * S;
  const rLamp = 0.026 * S;
  const smoothness = roleProfile ? roleProfile.smoothness : 2.55;

  const L = strictLayout({
    S, boxW, boxH, boxD, backPlateD, wallBorder, recessDepth,
    boxCenterY, boxCenterZ, frontFaceZ, cavityBackZ,
    doorThick, doorW, doorH, rConduit, rFuse, rHinge, rLamp, smoothness,
    hasConduitPipes
  });

  const matBody = makeMat('mat_fusebox_body', 'primary_surface', {
    color: pal.body, roughness: 0.62, metalness: 0.34, hdrMetalness: 0.58,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRust = makeMat('mat_fusebox_rust', 'secondary_trim', {
    color: pal.rust, roughness: 0.88, metalness: 0.14, hdrMetalness: 0.22,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matIron = makeMat('mat_fusebox_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCopper = makeMat('mat_fusebox_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBakelite = makeMat('mat_fusebox_bakelite', 'secondary_trim', {
    color: pal.bakelite, roughness: 0.78, metalness: 0.04
  });
  const matCeramic = makeMat('mat_fusebox_ceramic', 'stone_mineral', {
    color: '#D8CFC0', roughness: 0.46, metalness: 0.02
  });
  const matGrip = makeMat('mat_fusebox_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matLamp = makeMat('mat_fusebox_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.12, metalness: 0.15,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxidized_factory;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_fusebox_body) matByName.mat_fusebox_body.color.set(p.body);
    if (matByName.mat_fusebox_rust) matByName.mat_fusebox_rust.color.set(p.rust);
    if (matByName.mat_fusebox_iron) matByName.mat_fusebox_iron.color.set(p.iron);
    if (matByName.mat_fusebox_copper) matByName.mat_fusebox_copper.color.set(p.copper);
    if (matByName.mat_fusebox_bakelite) matByName.mat_fusebox_bakelite.color.set(p.bakelite);
    if (matByName.mat_fusebox_grip) matByName.mat_fusebox_grip.color.set(p.grip);
    if (matByName.mat_fusebox_lamp) {
      matByName.mat_fusebox_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_fusebox_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_fusebox_lamp, lHex, 1.45);
    }
  });

  // --- Primary: Wall Mounting Backplate & Hollow Recessed Steel Enclosure ---
  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.068 * S, L.boxH + 0.064 * S, L.backPlateD, 0.008 * S, 2, L.smoothness));
  const backPlate = markNamedPart(makeMesh('fusebox_backplate', backPlateGeo, matIron));
  backPlate.position.set(0, L.boxCenterY, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltHeadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.012 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
  ], 6));
  const rearBossGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.012 * S], [0, 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`mount_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltHeadGeo, matRust);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * (L.boxW * 0.5 + 0.016 * S), L.boxCenterY + sy * (L.boxH * 0.5 + 0.014 * S), L.backPlateD - 0.002 * S);
      animGroup.add(bolt);
    }
    const boss = makeMesh(`rear_knockout_${sx > 0 ? 'l' : 'r'}`, rearBossGeo, matRust);
    boss.rotation.x = -Math.PI * 0.5;
    boss.position.set(sx * L.boxW * 0.26, L.boxCenterY, 0.002 * S);
    animGroup.add(boss);
  }
  boltHeadGeo.dispose();
  rearBossGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallBorder, L.recessDepth, 0.012 * S, { upAxis: '+z' }));
  const housingMesh = markNamedPart(makeMesh('fusebox_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.boxCenterY, L.boxCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const hoodPts = [
    [-L.boxD * 0.54, 0],
    [L.boxD * 0.62, -0.024 * S],
    [L.boxD * 0.62, 0.016 * S],
    [-L.boxD * 0.54, 0.056 * S]
  ];
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, L.boxW + 0.034 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const hoodMesh = markNamedPart(makeMesh('fusebox_rain_hood', hoodGeo, matRust));
  hoodMesh.position.set(0, L.boxH + 0.004 * S, L.boxCenterZ + 0.008 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const rustCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.092 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const rustCorner = makeMesh('housing_rust_patch', rustCornerGeo, matRust);
  rustCorner.position.set(L.boxW * 0.5 - 0.032 * S, 0.052 * S, L.boxCenterZ + L.boxD * 0.34);
  animGroup.add(rustCorner);
  rustCornerGeo.dispose();

  // --- Secondary: Interior Bakelite Board, Busbars, Cartridge Fuses & Breakers ---
  const innerW = L.boxW - L.wallBorder * 2 - 0.024 * S;
  const innerH = L.boxH - L.wallBorder * 2 - 0.028 * S;
  const boardD = 0.022 * S;
  const boardZ = L.cavityBackZ + boardD * 0.5 + 0.004 * S;

  const boardGeo = makeRoundedBox(innerW, innerH, boardD, 0.008 * S, 1, 3.0);
  const boardMesh = markNamedPart(makeMesh('fusebox_inner_board', boardGeo, matBakelite));
  boardMesh.position.set(0, L.boxCenterY, boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const busbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW * 0.86, 0.026 * S, 0.014 * S, 0.003 * S, 1, 3.0));
  const upperBusY = L.boxCenterY + innerH * 0.34;
  const lowerBusY = L.boxCenterY + innerH * 0.04;
  for (const [bTag, by] of [['top', upperBusY], ['mid', lowerBusY]]) {
    const bar = makeMesh(`copper_busbar_${bTag}`, busbarGeo, matCopper);
    bar.position.set(0, by, boardZ + boardD * 0.5 + 0.012 * S);
    animGroup.add(bar);
  }
  busbarGeo.dispose();

  const fuseBodyGeo = makeLatheProfile([
    [0, -0.058 * S], [L.rFuse * 0.92, -0.058 * S], [L.rFuse, -0.052 * S],
    [L.rFuse, 0.052 * S], [L.rFuse * 0.92, 0.058 * S], [0, 0.058 * S]
  ], 12);
  const fuseCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [L.rFuse * 1.12, -0.016 * S], [L.rFuse * 1.12, 0.016 * S], [0, 0.016 * S]
  ], 12));
  const clipGeo = makeRoundedBox(0.044 * S, 0.020 * S, 0.026 * S, 0.004 * S, 1, 2.8);

  const fuseY = (upperBusY + lowerBusY) * 0.5;
  const fuseZ = boardZ + boardD * 0.5 + 0.036 * S;
  const fuseSpanX = innerW * 0.28;
  for (const [fIdx, fx] of [[-fuseSpanX], [0], [fuseSpanX]].map((v, i) => [i + 1, v[0]])) {
    const tiltZ = fIdx === 2 ? 0.05 : 0;
    const fuseBody = makeMesh(`cartridge_fuse_${fIdx}`, fuseBodyGeo, fIdx === 2 ? matRust : matCeramic);
    fuseBody.position.set(fx, fuseY, fuseZ);
    fuseBody.rotation.z = tiltZ;
    animGroup.add(fuseBody);

    for (const [cTag, cy] of [['t', 0.054 * S], ['b', -0.054 * S]]) {
      const cap = makeMesh(`fuse_ferrule_${fIdx}_${cTag}`, fuseCapGeo, matCopper);
      cap.position.set(fx - Math.sin(tiltZ) * cy, fuseY + cy, fuseZ);
      cap.rotation.z = tiltZ;
      animGroup.add(cap);

      const clip = makeMesh(`fuse_clip_${fIdx}_${cTag}`, clipGeo, matIron);
      clip.position.set(fx, fuseY + cy, fuseZ - 0.016 * S);
      animGroup.add(clip);
    }
  }
  fuseBodyGeo.dispose();
  fuseCapGeo.dispose();
  clipGeo.dispose();

  const breakerBaseGeo = makeRoundedBox(innerW * 0.19, 0.105 * S, 0.046 * S, 0.006 * S, 1, 3.0);
  const toggleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.028 * S, 0.005 * S, 1, 2.8));
  const breakerY = L.boxCenterY - innerH * 0.24;
  for (let i = 0; i < 4; i++) {
    const bx = -innerW * 0.34 + i * (innerW * 0.226);
    const blk = makeMesh(`breaker_block_${i + 1}`, breakerBaseGeo, matIron);
    blk.position.set(bx, breakerY, boardZ + boardD * 0.5 + 0.022 * S);
    animGroup.add(blk);

    const toggle = makeMesh(`breaker_toggle_${i + 1}`, toggleGeo, i === 2 ? matGrip : matCopper);
    toggle.position.set(bx, breakerY + (i === 2 ? -0.012 * S : 0.012 * S), boardZ + boardD * 0.5 + 0.052 * S);
    toggle.rotation.x = i === 2 ? 0.42 : -0.38;
    animGroup.add(toggle);
  }
  breakerBaseGeo.dispose();
  toggleGeo.dispose();

  const wireGeoL = makeTaperedTube([
    [-innerW * 0.34, lowerBusY - 0.010 * S, boardZ + 0.024 * S],
    [-innerW * 0.42, breakerY + 0.085 * S, boardZ + 0.048 * S],
    [-innerW * 0.34, breakerY + 0.042 * S, boardZ + 0.032 * S]
  ], 0.008 * S, 12, 8);
  const wireL = makeMesh('interior_jumper_wire_l', wireGeoL, matCopper);
  animGroup.add(wireL);
  wireGeoL.dispose();

  const wireGeoR = makeTaperedTube([
    [innerW * 0.34, lowerBusY - 0.010 * S, boardZ + 0.024 * S],
    [innerW * 0.41, breakerY + 0.075 * S, boardZ + 0.046 * S],
    [innerW * 0.34, breakerY + 0.042 * S, boardZ + 0.032 * S]
  ], 0.008 * S, 12, 8);
  const wireR = makeMesh('interior_jumper_wire_r', wireGeoR, matRust);
  animGroup.add(wireR);
  wireGeoR.dispose();

  // --- Articulated Front Door (Zeroed Rest Pose + Preview Open Offset) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.boxW * 0.5 + 0.008 * S,
    L.boxCenterY,
    L.frontFaceZ
  ], {
    role: 'cabinet_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.010 * S, 2, L.smoothness));
  const doorMesh = markNamedPart(makeMesh('fusebox_door', doorGeo, matBody));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const doorFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.doorW * 0.86, L.doorH * 0.88, 0.016 * S, 0.022 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' }));
  const doorFrame = makeMesh('door_stiffener_frame', doorFrameGeo, matRust);
  doorFrame.position.set(L.doorW * 0.5, 0, L.doorThick + 0.004 * S);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW * 0.56, 0.018 * S, 0.020 * S, 0.004 * S, 1, 2.8));
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`door_louver_${li + 1}`, louverGeo, matIron);
    louver.position.set(L.doorW * 0.5, -L.doorH * 0.24 - li * 0.038 * S, L.doorThick + 0.008 * S);
    louver.rotation.x = 0.45;
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  const serialPlateGeo = makeRoundedBox(0.115 * S, 0.048 * S, 0.009 * S, 0.003 * S, 1, 2.8);
  const serialPlate = makeMesh('door_serial_plate', serialPlateGeo, matCopper);
  serialPlate.position.set(L.doorW * 0.28, L.doorH * 0.34, L.doorThick + 0.006 * S);
  doorOffset.add(serialPlate);
  serialPlateGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.112 * S, 0.024 * S, 0.006 * S, 1, 3.0));
  const latchBase = markNamedPart(makeMesh('door_latch_plate', latchBaseGeo, matIron));
  latchBase.position.set(L.doorW - 0.036 * S, 0, L.doorThick + 0.010 * S);
  doorOffset.add(latchBase);
  latchBaseGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const handleBar = makeMesh('door_latch_handle', handleBarGeo, matCopper);
  handleBar.position.set(L.doorW - 0.036 * S, -0.006 * S, L.doorThick + 0.034 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  makeStrutBetween(
    'door_latch_stem',
    [L.doorW - 0.036 * S, 0, L.doorThick + 0.012 * S],
    [L.doorW - 0.036 * S, 0, L.doorThick + 0.034 * S],
    0.010 * S, matIron, { embed: 0.006 * S, radialSeg: 8, parent: doorOffset }
  );

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.032 * S], [L.rHinge, -0.032 * S], [L.rHinge, 0.032 * S], [0, 0.032 * S]
  ], 10));
  for (const [hTag, hy] of [['top', L.doorH * 0.32], ['bot', -L.doorH * 0.32]]) {
    const knuckle = makeMesh(`door_hinge_${hTag}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_fusebox_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8B828';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E1E1E';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E1E1E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.16);
    ctx2d.lineTo(w * 0.36, h * 0.50);
    ctx2d.lineTo(w * 0.50, h * 0.50);
    ctx2d.lineTo(w * 0.44, h * 0.72);
    ctx2d.lineTo(w * 0.65, h * 0.40);
    ctx2d.lineTo(w * 0.51, h * 0.40);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#B82B2B';
    ctx2d.fillRect(22, h * 0.75, w - 44, h * 0.16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.83, w - 58);
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.06 });

  mountSurfaceDecal('fusebox_hazard_decal', doorMesh, matHazardDecal, [L.doorW * 0.48, L.doorW * 0.48], {
    face: '+z',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0085 * S,
    parent: doorOffset
  });

  // --- Articulated Side Throw Lever (Right Side +X, Outside Door Sweep Arc) ---
  const leverHubX = L.boxW * 0.5 + 0.012 * S;
  const leverHubY = L.boxCenterY + 0.06 * S;
  const leverHubZ = L.boxCenterZ + 0.015 * S;

  const leverBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.026 * S], [0, 0.026 * S]
  ], 10));
  const leverBoss = makeMesh('lever_mount_boss', leverBossGeo, matIron);
  leverBoss.rotation.z = -Math.PI * 0.5;
  leverBoss.position.set(L.boxW * 0.5 - 0.006 * S, leverHubY, leverHubZ);
  animGroup.add(leverBoss);
  leverBossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverHubX, leverHubY, leverHubZ], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.34, 0, 0] });

  const armGeo = makeTaperedTube([
    [0, 0, 0],
    [0.036 * S, 0.018 * S, 0.012 * S],
    [0.042 * S, 0.145 * S, 0.026 * S]
  ], [0.011 * S, 0.010 * S, 0.009 * S], 10, 8);
  const leverArm = markNamedPart(makeMesh('breaker_lever_arm', armGeo, matIron));
  leverOffset.add(leverArm);
  armGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S], [0.016 * S, -0.044 * S], [0.021 * S, -0.024 * S],
    [0.022 * S, 0.026 * S], [0.015 * S, 0.046 * S], [0, 0.046 * S]
  ], 12));
  const leverGrip = markNamedPart(makeMesh('breaker_lever_grip', gripGeo, matGrip));
  leverGrip.rotation.z = -Math.PI * 0.5;
  leverGrip.position.set(0.068 * S, 0.148 * S, 0.026 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // --- Pilot Status Indicator Lamp & Wire Cage (Upper-Right Asymmetric Focal Accent) ---
  const lampX = L.boxW * 0.34;
  const lampY = L.boxH + 0.046 * S;
  const lampZ = L.boxCenterZ + 0.025 * S;

  const lampCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rLamp * 1.28, 0], [L.rLamp * 1.18, 0.026 * S], [0, 0.026 * S]
  ], 12));
  const lampCollar = makeMesh('pilot_lamp_collar', lampCollarGeo, matIron);
  lampCollar.position.set(lampX, lampY - 0.024 * S, lampZ);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const lampDomeGeo = makeLatheProfile([
    [0, 0], [L.rLamp, 0], [L.rLamp, 0.024 * S], [L.rLamp * 0.78, 0.044 * S], [0, 0.052 * S]
  ], 14);
  const lampDome = markNamedPart(makeMesh('fusebox_pilot_lamp', lampDomeGeo, matLamp, false));
  lampDome.position.set(lampX, lampY, lampZ);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(L.rLamp * 1.18, 0.004 * S, 6, 14);
  for (const [cIdx, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const cage = makeMesh(`pilot_lamp_cage_${cIdx}`, cageGeo, matCopper);
    cage.position.set(lampX, lampY + 0.024 * S, lampZ);
    cage.rotation.y = rotY;
    animGroup.add(cage);
  }
  cageGeo.dispose();

  // --- Structure Knob: Optional Top/Bottom Steel Conduits & Auxiliary Junction Box ---
  if (L.hasConduitPipes) {
    const glandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rConduit * 1.48, 0], [L.rConduit * 1.48, 0.024 * S],
      [L.rConduit * 1.25, 0.032 * S], [0, 0.032 * S]
    ], 8));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rConduit * 3.1, 0.024 * S, L.rConduit * 1.9, 0.004 * S, 1, 2.8));

    const topPipeXs = [-L.boxW * 0.24, -L.boxW * 0.02];
    for (const [pIdx, px] of topPipeXs.map((v, i) => [i + 1, v])) {
      const pipeH = (pIdx === 1 ? 0.24 : 0.17) * S;
      const pz = L.boxCenterZ - 0.032 * S;
      makeStrutBetween(
        `conduit_top_${pIdx}`,
        [px, L.boxH + 0.010 * S, pz],
        [px, L.boxH + pipeH, pz],
        L.rConduit * (pIdx === 1 ? 1.0 : 0.82),
        pIdx === 1 ? matIron : matRust,
        { embedA: 0.020 * S, embedB: 0, radialSeg: 10, parent: animGroup }
      );
      const gland = makeMesh(`conduit_gland_top_${pIdx}`, glandGeo, matCopper);
      gland.position.set(px, L.boxH + 0.024 * S, pz);
      animGroup.add(gland);

      const clampBracket = makeMesh(`conduit_clamp_top_${pIdx}`, clampGeo, matIron);
      clampBracket.position.set(px, L.boxH + pipeH * 0.68, pz - L.rConduit * 0.45);
      animGroup.add(clampBracket);
    }

    const botPipeX = L.boxW * 0.20;
    const botPipeZ = L.boxCenterZ - 0.025 * S;
    makeStrutBetween(
      'conduit_bot_main',
      [botPipeX, 0.012 * S, botPipeZ],
      [botPipeX, -0.18 * S, botPipeZ],
      L.rConduit * 1.05, matIron, { embedA: 0.020 * S, embedB: 0, radialSeg: 10, parent: animGroup }
    );
    const botGland = makeMesh('conduit_gland_bot', glandGeo, matCopper);
    botGland.rotation.x = Math.PI;
    botGland.position.set(botPipeX, 0.006 * S, botPipeZ);
    animGroup.add(botGland);

    const auxBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.068 * S, 0.009 * S, 2, L.smoothness));
    const auxBox = markNamedPart(makeMesh('aux_junction_box', auxBoxGeo, matRust));
    const auxX = -L.boxW * 0.5 - 0.095 * S;
    const auxY = 0.16 * S;
    const auxZ = L.backPlateD + 0.034 * S;
    auxBox.position.set(auxX, auxY, auxZ);
    animGroup.add(auxBox);
    auxBoxGeo.dispose();

    const flexCableGeo = makeTaperedTube([
      [-L.boxW * 0.24, 0.014 * S, L.boxCenterZ],
      [-L.boxW * 0.28, -0.075 * S, L.boxCenterZ + 0.012 * S],
      [auxX, -0.055 * S, auxZ + 0.012 * S],
      [auxX, auxY - 0.048 * S, auxZ]
    ], 0.015 * S, 16, 8);
    const flexCable = markNamedPart(makeMesh('armored_flex_cable', flexCableGeo, matIron));
    animGroup.add(flexCable);
    flexCableGeo.dispose();

    glandGeo.dispose();
    clampGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.boxCenterY, L.cavityBackZ + 0.065 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-0.04 * S, L.boxH + 0.052 * S, L.boxCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.boxW * 0.20, L.hasConduitPipes ? -0.18 * S : 0, L.boxCenterZ - 0.025 * S], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_fusebox_body',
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