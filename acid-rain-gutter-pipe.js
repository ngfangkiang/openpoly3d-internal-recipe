// Asset: acid_rain_gutter_pipe | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Industrial corroded eave gutter, hinged filter hopper, S-bend downspout, bypass valve lever & grated acid catch sump.
// Rig: hinge_mechanism (lid_pivot on hopper rim, lever_pivot on side bypass valve) | Pivot: bottom-center (bottom-only)

export const meta = {
  id: 'acid_rain_gutter_pipe',
  name: 'Acid Rain Gutter Pipe',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wall_adjacent', 'interactive_hazard', 'openable_container', 'customizable_colorway'],
  sceneTags: ['acid', 'gutter', 'pipe', 'industrial', 'hazard', 'cyberpunk', 'drain', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside grated catch sump basin for acid VFX or hazard pickup drops',
    top_stack: 'Top center of hinged collector hopper lid for small props or warning beacons',
    pipe_inlet: 'Left horizontal eave gutter inlet port for modular pipe chaining',
    vfx_acid_spout: 'Lower downspout discharge nozzle mouth for dripping acid stream VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'corroded_iron',
      options: ['corroded_iron', 'cyber_copper', 'hazmat_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.80,
      max: 3.00,
      step: 0.15
    },
    bracketCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasAcidBuildup: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Corroded Acid Gutter',
      values: { colorway: 'corroded_iron', accentColor: '', pipeHeight: 2.35, bracketCount: 3, hasAcidBuildup: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Short Clean Downspout',
      values: { colorway: 'cyber_copper', accentColor: '', pipeHeight: 1.80, bracketCount: 2, hasAcidBuildup: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Industrial Drain',
      values: { colorway: 'hazmat_yellow', accentColor: '', pipeHeight: 3.00, bracketCount: 4, hasAcidBuildup: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Active Acid Surge',
      values: { colorway: 'corroded_iron', accentColor: '#76FF03', pipeHeight: 2.50, bracketCount: 3, hasAcidBuildup: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Maintained Copper Gutter',
      values: { colorway: 'cyber_copper', accentColor: '#00E5FF', pipeHeight: 2.20, bracketCount: 4, hasAcidBuildup: false, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'acid_sludge_drum',
    'corroded_pressure_valve',
    'toxic_drain_grate',
    'hazard_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['corroded_iron', 'cyber_copper', 'hazmat_yellow'], 'corroded_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeHeight = clamp(options.pipeHeight, 1.80, 3.00, 2.35);
  const bracketCount = clampInt(options.bracketCount, 2, 4, 3);
  const hasAcidBuildup = options.hasAcidBuildup !== undefined ? Boolean(options.hasAcidBuildup) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pipeHeight, bracketCount, hasAcidBuildup, openAmount, nightMode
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
    corroded_iron: {
      pipe: '#464E58',
      trim: '#7C5840',
      hardware: '#B4BCC6',
      sump: '#676E77',
      valve: '#E8A825',
      acid: '#76FF03'
    },
    cyber_copper: {
      pipe: '#395A5E',
      trim: '#C6964B',
      hardware: '#9AA8B4',
      sump: '#525A64',
      valve: '#E04B63',
      acid: '#00E5FF'
    },
    hazmat_yellow: {
      pipe: '#C6972C',
      trim: '#3C424B',
      hardware: '#BCC5CE',
      sump: '#6A717A',
      valve: '#D93B3B',
      acid: '#B4FF00'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.corroded_iron;
  const acidHex = resolveHex(accentColor, pal.acid);

  const wallZ = -0.22;
  const pipeZ = -0.06;
  const rPipe = 0.088;
  const sumpW = 0.68;
  const sumpH = 0.24;
  const sumpD = 0.56;
  const sumpZ = 0.04;
  const gutterW = 1.18;
  const gutterH = 0.16;
  const gutterD = 0.18;
  const gutterY = pipeHeight - gutterH * 0.5;
  const gutterZ = wallZ + 0.02 + gutterD * 0.5;
  const hopperW = 0.34;
  const hopperH = 0.26;
  const hopperD = 0.22;
  const hopperY = gutterY - 0.24;
  const hopperZ = 0.10;
  const hopperTopY = hopperY + hopperH * 0.5;
  const hopperRearZ = hopperZ - hopperD * 0.46;
  const spoutY = sumpH + 0.22;
  const spoutZ = 0.10;
  const valveY = sumpH + (hopperY - sumpH) * 0.48;
  const valveX = rPipe + 0.11;
  const rGauge = 0.072;

  const L = strictLayout({
    pipeHeight, bracketCount, hasAcidBuildup,
    wallZ, pipeZ, rPipe,
    sumpW, sumpH, sumpD, sumpZ,
    gutterW, gutterH, gutterD, gutterY, gutterZ,
    hopperW, hopperH, hopperD, hopperY, hopperZ, hopperTopY, hopperRearZ,
    spoutY, spoutZ, valveY, valveX, rGauge
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matPipe = makeMat('mat_gutter_pipe', 'primary_surface', {
    color: pal.pipe, roughness: 0.52, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gutter_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.28, hdrMetalness: 0.55,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_gutter_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSump = makeMat('mat_sump_concrete', 'stone_mineral', {
    color: pal.sump, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matValve = makeMat('mat_valve_grip', 'cloth_accent', {
    color: pal.valve, roughness: 0.42, metalness: 0.12,
    microTexture: true, microKind: 'rubber'
  });
  const matAcid = makeMat('mat_acid_liquid', 'emissive_core', {
    color: acidHex, roughness: 0.12, metalness: 0.08,
    emissive: acidHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: acidHex, dayEmissiveIntensity: 0.22,
    nightEmissive: acidHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.corroded_iron;
    const aHex = rHex(applied.accentColor, p.acid);
    if (matByName.mat_gutter_pipe) matByName.mat_gutter_pipe.color.set(p.pipe);
    if (matByName.mat_gutter_trim) matByName.mat_gutter_trim.color.set(p.trim);
    if (matByName.mat_gutter_hardware) matByName.mat_gutter_hardware.color.set(p.hardware);
    if (matByName.mat_sump_concrete) matByName.mat_sump_concrete.color.set(p.sump);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.valve);
    if (matByName.mat_acid_liquid) {
      matByName.mat_acid_liquid.color.set(aHex);
      setDayEmissive(matByName.mat_acid_liquid, aHex, 0.22);
      setNightEmissive(matByName.mat_acid_liquid, aHex, 1.35);
    }
  });

  // 1. Grounded Acid Catch Sump Basin & Grate (y = 0)
  const sumpGeo = makeRecessedPanel(L.sumpW, L.sumpH, L.sumpD, 0.055, L.sumpH * 0.68, 0.016, { upAxis: '+y' });
  const sumpMesh = markNamedPart(makeMesh('acid_sump_basin', sumpGeo, matSump));
  sumpMesh.position.set(0, L.sumpH * 0.5, L.sumpZ);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  const sumpTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sumpW + 0.036, 0.036, L.sumpD + 0.036, 0.010, 2, smoothVal));
  const sumpTrim = makeMesh('sump_base_plinth', sumpTrimGeo, matTrim);
  sumpTrim.position.set(0, 0.018, L.sumpZ);
  animGroup.add(sumpTrim);
  sumpTrimGeo.dispose();

  const puddleGeo = makeRoundedBox(L.sumpW - 0.125, 0.032, L.sumpD - 0.125, 0.008, 1, 2.4);
  const puddleMesh = markNamedPart(makeMesh('acid_sump_pool', puddleGeo, matAcid, false));
  puddleMesh.position.set(0, L.sumpH * 0.48, L.sumpZ);
  animGroup.add(puddleMesh);
  puddleGeo.dispose();

  const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sumpW - 0.075, 0.018, 0.024, 0.005, 1, 2.6));
  for (let i = 0; i < 5; i++) {
    const gz = L.sumpZ - L.sumpD * 0.34 + i * (L.sumpD * 0.68 / 4);
    const bar = makeMesh(`sump_grate_bar_${i + 1}`, grateBarGeo, matHardware);
    bar.position.set(0, L.sumpH - 0.016, gz);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const grateCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.014, L.sumpD - 0.078, 0.004, 1, 2.6));
  for (const [si, sx] of [[1, -0.16], [2, 0.16]]) {
    const cross = makeMesh(`sump_grate_cross_${si}`, grateCrossGeo, matTrim);
    cross.position.set(sx, L.sumpH - 0.026, L.sumpZ);
    animGroup.add(cross);
  }
  grateCrossGeo.dispose();

  // 2. Rear Structural Wall-Mounting Spine Rail (embeds into sump rear & top gutter)
  const railH = L.gutterY - 0.04;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, railH, 0.044, 0.009, 2, smoothVal));
  const railMesh = markNamedPart(makeMesh('wall_mount_spine', railGeo, matTrim));
  railMesh.position.set(0, 0.04 + railH * 0.5, L.wallZ);
  animGroup.add(railMesh);
  railGeo.dispose();

  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.095, 0.024, 0.008, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.018, 6);
  boltGeo.rotateX(Math.PI / 2);

  // 3. Top Eave Rain Gutter Trough + End Caps + Acid Stream + Gusset Struts
  const gutterGeo = makeRecessedPanel(L.gutterW, L.gutterH, L.gutterD, 0.026, L.gutterH * 0.72, 0.010, { upAxis: '+y' });
  const gutterMesh = markNamedPart(makeMesh('eave_gutter_trough', gutterGeo, matPipe));
  gutterMesh.position.set(0, L.gutterY, L.gutterZ);
  animGroup.add(gutterMesh);
  gutterGeo.dispose();

  const gutterPoolGeo = makeRoundedBox(L.gutterW - 0.068, 0.022, L.gutterD - 0.068, 0.006, 1, 2.4);
  const gutterPool = makeMesh('eave_gutter_acid', gutterPoolGeo, matAcid, false);
  gutterPool.position.set(0, L.gutterY - L.gutterH * 0.14, L.gutterZ);
  animGroup.add(gutterPool);
  gutterPoolGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, L.gutterH + 0.024, L.gutterD + 0.024, 0.009, 2, smoothVal));
  for (const [ci, sx] of [[1, -1], [2, 1]]) {
    const cap = makeMesh(`gutter_end_cap_${ci}`, endCapGeo, matTrim);
    cap.position.set(sx * (L.gutterW * 0.5 + 0.004), L.gutterY, L.gutterZ);
    animGroup.add(cap);

    makeStrutBetween(
      `eave_gusset_strut_${ci}`,
      [sx * 0.04, L.gutterY - 0.30, L.wallZ + 0.01],
      [sx * (L.gutterW * 0.34), L.gutterY - L.gutterH * 0.42, L.gutterZ + 0.02],
      [0.018, 0.016],
      matHardware,
      { embed: 0.022, parent: animGroup }
    );
  }
  endCapGeo.dispose();

  const gutterStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.gutterH + 0.022, L.gutterD + 0.026, 0.007, 1, 2.6));
  for (const [ri, rx] of [[1, -L.gutterW * 0.32], [2, L.gutterW * 0.32]]) {
    const strap = makeMesh(`gutter_rib_strap_${ri}`, gutterStrapGeo, matHardware);
    strap.position.set(rx, L.gutterY, L.gutterZ);
    animGroup.add(strap);
  }
  gutterStrapGeo.dispose();

  // 4. Forward-Offset Collector Hopper Head + Feed Chute + Hinged Filter Lid (lid_pivot)
  const feedChute = makeStrutBetween(
    'gutter_feed_chute',
    [0, L.gutterY - L.gutterH * 0.25, L.gutterZ],
    [0, L.hopperY + 0.02, L.hopperZ - L.hopperD * 0.28],
    [0.072, 0.068],
    matTrim,
    { embed: 0.03, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(feedChute);

  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.028, L.hopperH * 0.72, 0.012, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('collector_hopper_box', hopperGeo, matPipe));
  hopperMesh.position.set(0, L.hopperY, L.hopperZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const hopperAcidGeo = makeRoundedBox(L.hopperW - 0.072, 0.028, L.hopperD - 0.072, 0.006, 1, 2.4);
  const hopperAcid = makeMesh('hopper_acid_level', hopperAcidGeo, matAcid, false);
  hopperAcid.position.set(0, L.hopperY - L.hopperH * 0.08, L.hopperZ);
  animGroup.add(hopperAcid);
  hopperAcidGeo.dispose();

  const hopperCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.032, 0.034, L.hopperD + 0.032, 0.008, 1, 2.6));
  const hopperCollar = makeMesh('hopper_bottom_band', hopperCollarGeo, matTrim);
  hopperCollar.position.set(0, L.hopperY - L.hopperH * 0.42, L.hopperZ);
  animGroup.add(hopperCollar);
  hopperCollarGeo.dispose();

  // Biohazard / Acid Hazard Stencil Decal on Hopper Front (+Z)
  const matHazardDecal = makeCanvasDecal('mat_acid_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8A825';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    for (let s = -h; s < w + h; s += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(s, 0);
      ctx2d.lineTo(s + 16, 0);
      ctx2d.lineTo(s - 6, 22);
      ctx2d.lineTo(s - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ACID DRAIN', w * 0.5, h * 0.58, w - 36);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('pH 1.2 CORROSIVE', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.12 });
  mountSurfaceDecal('hopper_hazard_stencil', hopperMesh, matHazardDecal, [L.hopperW * 0.78, L.hopperH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.01],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Hinged Hopper Filter Lid (lid_pivot at upper-rear rim Z <= hopperZ, opens -X with clear sweep)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hopperTopY, L.hopperRearZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-70, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const lidFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.022, 0.028, L.hopperD + 0.022, 0.008, 2, smoothVal));
  const lidFrame = markNamedPart(makeMesh('hopper_filter_lid', lidFrameGeo, matTrim));
  lidFrame.position.set(0, 0.014, L.hopperD * 0.46);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.024, 0.022, 0.006, 1, 2.5));
  const lidHandle = makeMesh('hopper_lid_handle', lidHandleGeo, matValve);
  lidHandle.position.set(0, 0.036, L.hopperD * 0.84);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.068, 8);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const [hi, hx] of [[1, -0.09], [2, 0.09]]) {
    const knuckle = makeMesh(`hopper_hinge_knuckle_${hi}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Sculpted S-Bend Downspout Pipe & Flared Discharge Spout
  const pipePts = [
    [0, L.hopperY - L.hopperH * 0.36, L.hopperZ],
    [0, L.hopperY - L.hopperH * 0.72, L.hopperZ - 0.04],
    [0, L.hopperY - L.hopperH * 1.18, L.pipeZ],
    [0, L.spoutY + 0.24, L.pipeZ],
    [0, L.spoutY + 0.08, L.pipeZ + 0.06],
    [0, L.spoutY, L.spoutZ + 0.05]
  ];
  const pipeRadii = [L.rPipe * 1.06, L.rPipe * 0.96, L.rPipe, L.rPipe, L.rPipe * 1.04, L.rPipe * 1.24];
  const pipeGeo = makeTaperedTube(pipePts, pipeRadii, 28, 16, { capEnds: true });
  const pipeMesh = markNamedPart(makeMesh('downspout_main_pipe', pipeGeo, matPipe));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  const spoutRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024], [L.rPipe * 1.26, -0.024], [L.rPipe * 1.38, -0.008],
    [L.rPipe * 1.38, 0.012], [L.rPipe * 1.20, 0.024], [0, 0.024]
  ], 16));
  const spoutRim = markNamedPart(makeMesh('spout_flange_rim', spoutRimGeo, matHardware));
  spoutRim.position.set(0, L.spoutY, L.spoutZ + 0.045);
  spoutRim.rotation.x = 0.78;
  animGroup.add(spoutRim);
  spoutRimGeo.dispose();

  // 6. Dynamic Wall-Mount Clamp Brackets & Bolted Flange Collars (bracketCount)
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026], [L.rPipe + 0.024, -0.026], [L.rPipe + 0.032, -0.010],
    [L.rPipe + 0.032, 0.010], [L.rPipe + 0.024, 0.026], [0, 0.026]
  ], 16));
  const yBracketBot = L.spoutY + 0.28;
  const yBracketTop = L.hopperY - L.hopperH * 1.22;

  for (let b = 0; b < L.bracketCount; b++) {
    const t = L.bracketCount === 1 ? 0.5 : b / (L.bracketCount - 1);
    const by = yBracketBot + t * (yBracketTop - yBracketBot);

    const collar = makeMesh(`pipe_flange_collar_${b + 1}`, collarGeo, matTrim);
    collar.position.set(0, by, L.pipeZ);
    animGroup.add(collar);

    const plate = makeMesh(`wall_bracket_plate_${b + 1}`, anchorPlateGeo, matHardware);
    plate.position.set(0, by, L.wallZ - 0.010);
    animGroup.add(plate);

    makeStrutBetween(
      `wall_bracket_arm_${b + 1}`,
      [0, by, L.wallZ + 0.005],
      [0, by, L.pipeZ],
      [0.026, 0.026],
      matHardware,
      { embed: 0.02, parent: animGroup }
    );

    for (const [bi, sx] of [[1, -1], [2, 1]]) {
      const bolt = makeMesh(`bracket_bolt_${b + 1}_${bi}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.rPipe + 0.028), by, L.pipeZ + 0.024);
      animGroup.add(bolt);
    }
  }
  collarGeo.dispose();
  anchorPlateGeo.dispose();
  boltGeo.dispose();

  // 7. Side Bypass Valve Manifold, Circular Pressure Gauge & Articulated Lever (lever_pivot)
  makeStrutBetween(
    'valve_tee_branch',
    [0, L.valveY, L.pipeZ],
    [L.valveX, L.valveY, L.pipeZ],
    [0.044, 0.040],
    matTrim,
    { embed: 0.024, radialSeg: 10, parent: animGroup }
  );

  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.11, 0.018, 2, smoothVal));
  const valveBody = markNamedPart(makeMesh('bypass_valve_body', valveBodyGeo, matPipe));
  valveBody.position.set(L.valveX, L.valveY, L.pipeZ);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  // Circular Pressure / Acid-pH Gauge mounted above valve body
  makeStrutBetween(
    'gauge_stem',
    [L.valveX, L.valveY + 0.05, L.pipeZ],
    [L.valveX, L.valveY + 0.15, L.pipeZ],
    [0.018, 0.016],
    matHardware,
    { embed: 0.02, parent: animGroup }
  );
  const gaugeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028], [L.rGauge, -0.028], [L.rGauge + 0.008, -0.014],
    [L.rGauge + 0.008, 0.018], [L.rGauge, 0.028], [0, 0.028]
  ], 18));
  const gaugeMesh = markNamedPart(makeMesh('acid_pressure_gauge', gaugeGeo, matHardware));
  gaugeMesh.rotation.x = Math.PI / 2;
  gaugeMesh.position.set(L.valveX, L.valveY + 0.19, L.pipeZ);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_acid_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F2EFE4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.35, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.52, w * 0.55);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.16, metalness: 0.08 });
  mountSurfaceDecal('gauge_dial_face', gaugeMesh, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Articulated Bypass Valve Lever (lever_pivot on +X side, zeroed rest pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.valveX + 0.052, L.valveY, L.pipeZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 15] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016], [0.028, -0.016], [0.028, 0.018], [0, 0.018]
  ], 12));
  const leverHub = makeMesh('valve_lever_hub', leverHubGeo, matHardware);
  leverHub.rotation.z = -Math.PI / 2;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014, 0], [0.014, 0], [0.018, 0.18], [-0.018, 0.18]],
    0.018, 0.004, { axis: 'x', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('valve_lever_arm', leverArmGeo, matHardware));
  leverArm.position.set(0.020, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.095, 0.038, 0.012, 2, 2.4));
  const leverGrip = makeMesh('valve_lever_grip', leverGripGeo, matValve);
  leverGrip.position.set(0.022, 0.165, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // 8. Optional Toxic Acid Buildup, Dripping Stalactites & Sump Foam (hasAcidBuildup)
  if (L.hasAcidBuildup) {
    const streamGeo = makeTaperedTube([
      [0, L.spoutY - 0.01, L.spoutZ + 0.04],
      [0, L.spoutY - 0.09, L.spoutZ + 0.09],
      [0, L.sumpH * 0.56, L.spoutZ + 0.10]
    ], [0.038, 0.024, 0.018], 12, 10, { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('acid_drip_stream', streamGeo, matAcid, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const dropGeo = makeSmoothBlob(0.034, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.1, seed: 19 });
    for (const [di, dx, dy, dz, sc] of [
      [1, -0.34, L.gutterY - L.gutterH * 0.52, L.gutterZ + 0.06, 0.72],
      [2, 0.28, L.gutterY - L.gutterH * 0.52, L.gutterZ + 0.05, 0.65],
      [3, -0.06, L.sumpH * 0.54, L.sumpZ + 0.11, 1.35],
      [4, 0.14, L.sumpH * 0.54, L.sumpZ - 0.04, 1.15]
    ]) {
      const mound = makeMesh(`acid_sludge_blob_${di}`, dropGeo, matAcid, false);
      mound.position.set(dx, dy, dz);
      mound.scale.setScalar(sc);
      mound.rotation.y = rand() * Math.PI * 2;
      animGroup.add(mound);
    }
    dropGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.sumpH * 0.68, L.sumpZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.032, L.hopperD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_inlet', animGroup, [-L.gutterW * 0.5 - 0.02, L.gutterY, L.gutterZ], [0, -Math.PI / 2, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('vfx_acid_spout', animGroup, [0, L.spoutY - 0.03, L.spoutZ + 0.07], [0.78, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(sumpMesh, {
    name: 'col_acid_sump',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pipeMesh, hopperMesh, gutterMesh], {
    name: 'col_gutter_pipe_assembly',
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