// Asset: rainwater_downspout | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Architectural rainwater downspout with hollow collector hopper, hinged leaf-guard lid,
// wall brackets, optional flow-sensor diverter valve, and ground splash block.

export const meta = {
  id: 'rainwater_downspout',
  name: 'Rainwater Downspout',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wall_adjacent', 'openable_container', 'customizable_colorway'],
  sceneTags: ['rainwater', 'downspout', 'gutter', 'pipe', 'drainage', 'architecture', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top collector hopper basin for leaf debris or water VFX',
    top_stack: 'Top center of closed leaf-guard lid for small props or perched accents',
    slot_1: 'Top gutter inlet port above the collector hopper',
    slot_2: 'Side brass rainwater-barrel diverter outlet port',
    slot_3: 'Lower discharge elbow mouth for water runoff trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_zinc',
      options: ['galvanized_zinc', 'aged_copper', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.4,
      step: 0.2
    },
    hasSplashBlock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDiverterBox: {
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
      label: 'Galvanized Zinc Downspout',
      values: { colorway: 'galvanized_zinc', accentColor: '', pipeHeight: 2.8, hasSplashBlock: true, hasDiverterBox: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Charcoal Pipe',
      values: { colorway: 'matte_charcoal', accentColor: '', pipeHeight: 2.2, hasSplashBlock: false, hasDiverterBox: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Copper Collector',
      values: { colorway: 'aged_copper', accentColor: '', pipeHeight: 3.4, hasSplashBlock: true, hasDiverterBox: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Smart Flow Sensor Night',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', pipeHeight: 3.0, hasSplashBlock: true, hasDiverterBox: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Copper Diverter No-Block',
      values: { colorway: 'aged_copper', accentColor: '#FF9E2C', pipeHeight: 2.6, hasSplashBlock: false, hasDiverterBox: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'rainwater_barrel_tank',
    'roof_gutter_segment',
    'cast_iron_storm_grate',
    'wall_mounted_hose_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_zinc', 'aged_copper', 'matte_charcoal'], 'galvanized_zinc');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeHeight = clamp(options.pipeHeight, 2.2, 3.4, 2.8);
  const hasSplashBlock = options.hasSplashBlock !== undefined ? Boolean(options.hasSplashBlock) : true;
  const hasDiverterBox = options.hasDiverterBox !== undefined ? Boolean(options.hasDiverterBox) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pipeHeight, hasSplashBlock, hasDiverterBox, openAmount, nightMode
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
    galvanized_zinc: {
      pipe: '#98A6B5',
      trim: '#4D5662',
      brass: '#D4A24C',
      concrete: '#8A8F96',
      water: '#68BBE3',
      grip: '#C93B4B',
      glow: '#00E5FF'
    },
    aged_copper: {
      pipe: '#B56E4B',
      trim: '#4D6B5E',
      brass: '#DFB15B',
      concrete: '#928D82',
      water: '#5EB6C9',
      grip: '#3B6E52',
      glow: '#FF9E2C'
    },
    matte_charcoal: {
      pipe: '#3F4650',
      trim: '#2B3038',
      brass: '#C89B4A',
      concrete: '#7D828A',
      water: '#5DAEE0',
      grip: '#E08E2B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_zinc;
  const accentHex = resolveHex(accentColor, pal.glow);
  const gripHex = resolveHex(accentColor, pal.grip);

  const L = strictLayout({
    pipeH: pipeHeight,
    wallZ: -0.18,
    pipeZ: -0.04,
    rPipe: 0.054,
    rCollar: 0.068,
    hopperW: 0.28,
    hopperH: 0.22,
    hopperD: 0.22,
    hopperTopY: pipeHeight,
    hopperBotY: pipeHeight - 0.22,
    neckBotY: pipeHeight - 0.44,
    diverterY: clamp(pipeHeight * 0.42, 0.95, 1.38, 1.16),
    diverterW: 0.175,
    diverterH: 0.24,
    diverterD: 0.165,
    shoeTopY: hasSplashBlock ? 0.34 : 0.26,
    shoeOutY: hasSplashBlock ? 0.15 : 0.075,
    shoeOutZ: 0.16,
    splashW: 0.30,
    splashH: 0.088,
    splashL: 0.52,
    splashZ: 0.24
  });

  const matPipe = makeMat('mat_downspout_pipe', 'primary_surface', {
    color: pal.pipe,
    roughness: colorway === 'matte_charcoal' ? 0.46 : 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.pipeH]
  });
  const matTrim = makeMat('mat_downspout_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.44,
    metalness: 0.52,
    hdrMetalness: 0.82,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_downspout_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matConcrete = makeMat('mat_splash_concrete', 'stone_mineral', {
    color: pal.concrete,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matWater = makeMat('mat_runoff_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.72,
    depthWrite: false
  });
  const matGrip = makeMat('mat_lever_grip', 'cloth_accent', {
    color: gripHex,
    roughness: 0.68,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matGlow = makeMat('mat_sensor_glow', 'emissive_core', {
    color: accentHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_zinc;
    const gHex = rHex(applied.accentColor, p.glow);
    const hHex = rHex(applied.accentColor, p.grip);
    if (matByName.mat_downspout_pipe) matByName.mat_downspout_pipe.color.set(p.pipe);
    if (matByName.mat_downspout_trim) matByName.mat_downspout_trim.color.set(p.trim);
    if (matByName.mat_downspout_brass) matByName.mat_downspout_brass.color.set(p.brass);
    if (matByName.mat_splash_concrete) matByName.mat_splash_concrete.color.set(p.concrete);
    if (matByName.mat_runoff_water) matByName.mat_runoff_water.color.set(p.water);
    if (matByName.mat_lever_grip) matByName.mat_lever_grip.color.set(hHex);
    if (matByName.mat_sensor_glow) {
      matByName.mat_sensor_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sensor_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_sensor_glow, gHex, 1.45);
    }
  });

  // 1. Upper Collector Hopper Head (hollow recessed basin + stepped funnel + wall ears)
  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.028, L.hopperH * 0.72, 0.012, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('hopper_collector_head', hopperGeo, matPipe));
  hopperMesh.position.set(0, L.hopperBotY + L.hopperH * 0.5, L.pipeZ + 0.01);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.036, 0.032, L.hopperD + 0.036, 0.008, 2, 2.5));
  const crownMesh = makeMesh('hopper_crown_molding', crownGeo, matTrim);
  crownMesh.position.set(0, L.hopperTopY - 0.014, L.pipeZ + 0.01);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const funnelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW * 0.76, 0.082, L.hopperD * 0.76, 0.012, 2, 2.4, 1.24));
  const funnelMesh = markNamedPart(makeMesh('hopper_funnel_taper', funnelGeo, matPipe));
  funnelMesh.position.set(0, L.hopperBotY - 0.034, L.pipeZ + 0.004);
  animGroup.add(funnelMesh);
  funnelGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.048], [0.032, 0.048], [0.026, -0.048], [-0.026, -0.048]],
    0.022, 0.005, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, -0.006], [0.013, -0.006], [0.013, 0.008], [0.009, 0.014], [0, 0.014]],
    6
  ));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ear = makeMesh(`hopper_wall_ear_${tag}`, earGeo, matTrim);
    ear.position.set(sgn * (L.hopperW * 0.5 + 0.018), L.hopperBotY + L.hopperH * 0.56, L.wallZ + 0.011);
    animGroup.add(ear);

    const earBridge = makeMesh(`hopper_ear_bridge_${tag}`, makeRoundedBox(0.036, 0.068, 0.078, 0.007, 1, 2.5), matTrim);
    earBridge.position.set(sgn * (L.hopperW * 0.5 + 0.002), L.hopperBotY + L.hopperH * 0.56, L.wallZ + 0.046);
    animGroup.add(earBridge);

    const earBolt = makeMesh(`hopper_ear_bolt_${tag}`, boltGeo, matBrass);
    earBolt.rotation.x = Math.PI * 0.5;
    earBolt.position.set(sgn * (L.hopperW * 0.5 + 0.020), L.hopperBotY + L.hopperH * 0.56, L.wallZ + 0.024);
    animGroup.add(earBolt);
  }
  earGeo.dispose();

  const hopperCrestDecal = makeCanvasDecal('mat_hopper_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#68BBE3';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.quadraticCurveTo(w * 0.62, h * 0.58, w * 0.5, h - 22);
    ctx2d.quadraticCurveTo(w * 0.38, h * 0.58, w * 0.5, 22);
    ctx2d.fill();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAIN', w * 0.24, h * 0.52, w * 0.28);
    ctx2d.fillText('FLOW', w * 0.76, h * 0.52, w * 0.28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('hopper_front_badge', hopperMesh, hopperCrestDecal, [0.17, 0.085], {
    face: '+z',
    offsetUV: [0, -0.01],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Top hopper water-level status jewel (localized emissive)
  const hopperBeacon = makeMesh('hopper_sensor_jewel', makeLatheProfile(
    [[0, -0.006], [0.015, -0.006], [0.015, 0.006], [0.010, 0.012], [0, 0.012]],
    10
  ), matGlow, false);
  hopperBeacon.rotation.x = Math.PI * 0.5;
  hopperBeacon.position.set(0, L.hopperTopY - 0.014, L.pipeZ + 0.01 + L.hopperD * 0.5 + 0.022);
  animGroup.add(hopperBeacon);

  // 2. Hinged Leaf-Guard Strainer Lid (lid_pivot at upper-rear rim, Z <= baseCenter.z)
  const lidHingeZ = L.pipeZ + 0.01 - L.hopperD * 0.5;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hopperTopY + 0.004, lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.28, 0, 0] });

  const lidFrameGeo = makeRecessedPanel(L.hopperW + 0.012, 0.024, L.hopperD + 0.012, 0.028, 0.018, 0.006, { upAxis: '+y', omitBack: true });
  const lidFrame = markNamedPart(makeMesh('hopper_leaf_guard_frame', lidFrameGeo, matTrim));
  lidFrame.position.set(0, 0.012, L.hopperD * 0.5);
  lidOffset.add(lidFrame);
  lidFrameGeo.dispose();

  const barGeo = makeRoundedBox(0.012, 0.012, L.hopperD - 0.036, 0.004, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const bx = -0.088 + i * 0.044;
    const bar = makeMesh(`hopper_strainer_bar_${i + 1}`, barGeo, matBrass);
    bar.position.set(bx, 0.012, L.hopperD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032, 0.014], [0.032, 0.014], [0.024, -0.012], [-0.024, -0.012]],
    0.014, 0.003, { axis: 'y', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const lidTab = makeMesh('hopper_lid_tab', lidTabGeo, matBrass);
  lidTab.position.set(0, 0.014, L.hopperD + 0.016);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const knuckleGeo = makeLatheProfile([[0, -0.018], [0.012, -0.018], [0.012, 0.018], [0, 0.018]], 8);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`hopper_hinge_knuckle_${sgn > 0 ? 'l' : 'r'}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sgn * 0.082, 0.004, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // 3. Upper Swan-Neck Offset Pipe, Main Vertical Downpipe & Lower Discharge Elbow
  const neckGeo = makeTaperedTube(
    [
      [0, L.hopperBotY - 0.055, L.pipeZ + 0.004],
      [0, L.hopperBotY - 0.125, L.pipeZ + 0.002],
      [0, L.neckBotY + 0.06, L.pipeZ],
      [0, L.neckBotY - 0.02, L.pipeZ]
    ],
    [L.rPipe * 1.12, L.rPipe * 1.04, L.rPipe, L.rPipe],
    10, 14, { capEnds: true }
  );
  const neckMesh = markNamedPart(makeMesh('downpipe_upper_neck', neckGeo, matPipe));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const shaftGeo = makeTaperedTube(
    [
      [0, L.neckBotY, L.pipeZ],
      [0, (L.neckBotY + L.shoeTopY) * 0.5, L.pipeZ],
      [0, L.shoeTopY - 0.015, L.pipeZ]
    ],
    L.rPipe,
    12, 16, { capEnds: true }
  );
  const shaftMesh = markNamedPart(makeMesh('downpipe_main_shaft', shaftGeo, matPipe));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Side vertical seam flutes on main pipe for crisp silhouette readability
  const seamH = Math.max(0.4, L.neckBotY - L.shoeTopY - 0.06);
  const seamGeo = makeRoundedBox(0.012, seamH, 0.014, 0.004, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const seam = makeMesh(`downpipe_seam_rib_${sgn > 0 ? 'l' : 'r'}`, seamGeo, matTrim);
    seam.position.set(sgn * (L.rPipe - 0.002), (L.neckBotY + L.shoeTopY) * 0.5, L.pipeZ);
    animGroup.add(seam);
  }
  seamGeo.dispose();

  // Slip-joint coupling collars along pipe
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [
      [0, -0.024],
      [L.rCollar * 0.92, -0.024],
      [L.rCollar, -0.016],
      [L.rCollar, 0.016],
      [L.rCollar * 0.92, 0.024],
      [0, 0.024]
    ],
    14
  ));
  const collarYs = [L.neckBotY + 0.01, L.shoeTopY + 0.01];
  if (!hasDiverterBox) collarYs.push(L.diverterY);
  for (let i = 0; i < collarYs.length; i++) {
    const col = makeMesh(`downpipe_slip_collar_${i + 1}`, collarGeo, matTrim);
    col.position.set(0, collarYs[i], L.pipeZ);
    animGroup.add(col);
  }

  // Lower curved discharge shoe elbow (+Z) + flared spout lip + anti-pest grate
  const elbowGeo = makeTaperedTube(
    [
      [0, L.shoeTopY + 0.01, L.pipeZ],
      [0, L.shoeTopY - 0.075, L.pipeZ + 0.015],
      [0, L.shoeOutY + 0.045, L.pipeZ + 0.085],
      [0, L.shoeOutY, L.shoeOutZ]
    ],
    [L.rPipe * 1.02, L.rPipe * 1.03, L.rPipe * 1.06, L.rPipe * 1.14],
    12, 16, { capEnds: true }
  );
  const elbowMesh = markNamedPart(makeMesh('downpipe_lower_elbow', elbowGeo, matPipe));
  animGroup.add(elbowMesh);
  elbowGeo.dispose();

  const spoutLipGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [
      [0, -0.018],
      [L.rPipe * 1.12, -0.018],
      [L.rPipe * 1.24, 0.008],
      [L.rPipe * 1.22, 0.020],
      [0, 0.020]
    ],
    16
  ));
  const spoutLip = makeMesh('downpipe_spout_lip', spoutLipGeo, matTrim);
  spoutLip.rotation.x = Math.PI * 0.5 + 0.24;
  spoutLip.position.set(0, L.shoeOutY - 0.004, L.shoeOutZ + 0.008);
  animGroup.add(spoutLip);
  spoutLipGeo.dispose();

  // 4. Heavy Wall-Mount Strap Brackets (spaced along vertical shaft, avoiding diverter box)
  const bracketYs = L.pipeH >= 3.2
    ? [0.58, L.diverterY + 0.48, L.pipeH - 0.62]
    : [0.56, L.pipeH - 0.64];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.082, 0.028], [0.082, 0.028], [0.072, -0.028], [-0.072, -0.028]],
    0.020, 0.004, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  const standoffGeo = makeRoundedBox(0.056, 0.040, L.pipeZ - L.wallZ + 0.012, 0.006, 1, 2.5);
  const strapPts = [];
  for (let k = 0; k < 16; k++) {
    const a = (k / 16) * Math.PI * 2;
    strapPts.push([Math.cos(a) * (L.rPipe + 0.011), 0, Math.sin(a) * (L.rPipe + 0.011)]);
  }
  const strapGeo = makeTaperedTube(strapPts, 0.013, 16, 8, { closed: true, profile: 'strap', aspect: 1.55 });

  for (let i = 0; i < bracketYs.length; i++) {
    const by = bracketYs[i];
    const plate = markNamedPart(makeMesh(`wall_bracket_plate_${i + 1}`, plateGeo, matTrim));
    plate.position.set(0, by, L.wallZ + 0.010);
    animGroup.add(plate);

    const standoff = makeMesh(`wall_bracket_neck_${i + 1}`, standoffGeo, matTrim);
    standoff.position.set(0, by, (L.wallZ + L.pipeZ) * 0.5);
    animGroup.add(standoff);

    const strap = makeMesh(`wall_bracket_strap_${i + 1}`, strapGeo, matTrim);
    strap.position.set(0, by, L.pipeZ);
    animGroup.add(strap);

    for (const sgn of [-1, 1]) {
      const b = makeMesh(`wall_bracket_bolt_${i + 1}_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      b.rotation.x = Math.PI * 0.5;
      b.position.set(sgn * 0.056, by, L.wallZ + 0.022);
      animGroup.add(b);
    }
  }
  plateGeo.dispose();
  standoffGeo.dispose();
  strapGeo.dispose();

  // 5. Optional Rainwater Harvesting Diverter Box + Flow Gauge + Articulated Lever
  if (hasDiverterBox) {
    const divBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.diverterW, L.diverterH, L.diverterD, 0.016, 2, 2.5));
    const divBox = markNamedPart(makeMesh('diverter_valve_box', divBoxGeo, matTrim));
    divBox.position.set(0, L.diverterY, L.pipeZ + 0.008);
    animGroup.add(divBox);
    divBoxGeo.dispose();

    const divBackPlate = makeMesh('diverter_wall_mount', makeRoundedBox(L.diverterW + 0.04, L.diverterH - 0.04, 0.024, 0.006, 1, 2.6), matTrim);
    divBackPlate.position.set(0, L.diverterY, L.wallZ + 0.012);
    animGroup.add(divBackPlate);

    const divBridge = makeMesh('diverter_wall_bridge', makeRoundedBox(L.diverterW * 0.65, L.diverterH * 0.65, L.pipeZ - L.wallZ, 0.008, 1, 2.5), matTrim);
    divBridge.position.set(0, L.diverterY, (L.wallZ + L.pipeZ) * 0.5);
    animGroup.add(divBridge);

    for (const sy of [-1, 1]) {
      const c = makeMesh(`diverter_flange_${sy > 0 ? 'top' : 'bot'}`, collarGeo, matBrass);
      c.position.set(0, L.diverterY + sy * (L.diverterH * 0.5 + 0.008), L.pipeZ);
      animGroup.add(c);
    }

    // Circular gauge bezel on front (+Z) of diverter box
    const rGaugeBezel = 0.052;
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, -0.012], [rGaugeBezel, -0.012], [rGaugeBezel, 0.014], [rGaugeBezel * 0.88, 0.018], [0, 0.018]],
      16
    ));
    const gaugeBezel = markNamedPart(makeMesh('diverter_flow_gauge', bezelGeo, matBrass));
    gaugeBezel.rotation.x = Math.PI * 0.5;
    gaugeBezel.position.set(0, L.diverterY + 0.028, L.pipeZ + 0.008 + L.diverterD * 0.5 + 0.006);
    animGroup.add(gaugeBezel);
    bezelGeo.dispose();

    const gaugeDialDecal = makeCanvasDecal('mat_flow_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#18222C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.78, Math.PI * 2.22);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.26, cy - h * 0.18);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6EDF3';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('L/M', cx, cy + h * 0.22, w * 0.52);
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.1,
      dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
      nightEmissive: accentHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    mountSurfaceDecal('diverter_gauge_face', gaugeBezel, gaugeDialDecal, [rGaugeBezel * 1.62, rGaugeBezel * 1.62], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    // Localized glowing status bar below gauge
    const statusLed = makeMesh('diverter_status_led', makeRoundedBox(0.068, 0.016, 0.014, 0.004, 1, 2.6), matGlow, false);
    statusLed.position.set(0, L.diverterY - 0.062, L.pipeZ + 0.008 + L.diverterD * 0.5 + 0.004);
    animGroup.add(statusLed);

    // Side (+X) brass hose-bib outlet spigot for rain barrel connection
    const spigotGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [
        [0, 0],
        [0.030, 0],
        [0.030, 0.022],
        [0.021, 0.026],
        [0.021, 0.072],
        [0.026, 0.076],
        [0.026, 0.094],
        [0, 0.094]
      ],
      12
    ));
    const spigotMesh = markNamedPart(makeMesh('diverter_outlet_spigot', spigotGeo, matBrass));
    spigotMesh.rotation.z = -Math.PI * 0.5;
    spigotMesh.position.set(L.diverterW * 0.5 - 0.01, L.diverterY - 0.02, L.pipeZ + 0.008);
    animGroup.add(spigotMesh);
    spigotGeo.dispose();

    // Articulated Diverter Valve Lever on -X side (Zeroed Rest Pose)
    const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.diverterW * 0.5 - 0.004, L.diverterY, L.pipeZ + 0.008], {
      role: 'valve_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 90] },
      defaultOpenRatio: openAmount
    }));
    const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.35, 0, 0] });

    const leverHub = makeMesh('diverter_lever_hub', makeLatheProfile(
      [[0, -0.018], [0.024, -0.018], [0.024, 0.014], [0.016, 0.022], [0, 0.022]],
      10
    ), matBrass);
    leverHub.rotation.z = Math.PI * 0.5;
    leverHub.position.set(-0.006, 0, 0);
    leverOffset.add(leverHub);

    const leverArm = makeMesh('diverter_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.115, 0.020, 0.004, 1, 2.5)), matBrass);
    leverArm.position.set(-0.020, -0.052, 0);
    leverOffset.add(leverArm);

    const leverGrip = markNamedPart(makeMesh('diverter_lever_grip', makeLatheProfile(
      [[0, 0], [0.014, 0], [0.018, 0.018], [0.016, 0.062], [0.011, 0.072], [0, 0.072]],
      10
    ), matGrip));
    leverGrip.rotation.x = Math.PI;
    leverGrip.position.set(-0.020, -0.095, 0);
    leverOffset.add(leverGrip);

    addSocket('slot_2', animGroup, [L.diverterW * 0.5 + 0.088, L.diverterY - 0.02, L.pipeZ + 0.008], [0, Math.PI * 0.5, 0], {
      accepts: ['pipe_port', 'vfx_status'],
      provides: 'pipe_port'
    });
  }
  collarGeo.dispose();
  boltGeo.dispose();

  // 6. Optional Precast Concrete Splash Block vs. Compact Storm-Drain Ground Boot
  if (hasSplashBlock) {
    const basePts = [
      [-L.splashW * 0.44, -L.splashL * 0.5],
      [L.splashW * 0.44, -L.splashL * 0.5],
      [L.splashW * 0.50, L.splashL * 0.5],
      [-L.splashW * 0.50, L.splashL * 0.5]
    ];
    const splashBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(basePts, L.splashH * 0.54, 0.010, {
      axis: 'y', cornerRadius: 0.018, bevelSegments: 2
    }));
    const splashBase = markNamedPart(makeMesh('splash_block_base', splashBaseGeo, matConcrete));
    splashBase.position.set(0, L.splashH * 0.27, L.splashZ);
    animGroup.add(splashBase);
    splashBaseGeo.dispose();

    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, L.splashH * 0.58, L.splashL - 0.036, 0.010, 2, 2.5));
    for (const sgn of [-1, 1]) {
      const curb = makeMesh(`splash_block_curb_${sgn > 0 ? 'l' : 'r'}`, curbGeo, matConcrete);
      curb.position.set(sgn * (L.splashW * 0.40), L.splashH * 0.68, L.splashZ);
      curb.rotation.y = sgn * -0.055;
      animGroup.add(curb);
    }
    curbGeo.dispose();

    const rearWall = makeMesh('splash_block_rear_lip', bakeConvexEdgeHighlight(makeRoundedBox(L.splashW * 0.84, L.splashH * 0.62, 0.046, 0.010, 1, 2.5)), matConcrete);
    rearWall.position.set(0, L.splashH * 0.68, L.splashZ - L.splashL * 0.5 + 0.030);
    animGroup.add(rearWall);

    const baffleGeo = makeRoundedBox(L.splashW * 0.58, 0.016, 0.022, 0.005, 1, 2.4);
    for (let i = 0; i < 3; i++) {
      const baf = makeMesh(`splash_block_baffle_${i + 1}`, baffleGeo, matConcrete);
      baf.position.set(0, L.splashH * 0.54, L.splashZ - 0.08 + i * 0.11);
      animGroup.add(baf);
    }
    baffleGeo.dispose();

    const puddleGeo = makeRoundedBox(L.splashW * 0.64, 0.008, L.splashL * 0.72, 0.004, 1, 2.4);
    const puddle = makeMesh('splash_block_water_sheen', puddleGeo, matWater, false);
    puddle.position.set(0, L.splashH * 0.535, L.splashZ + 0.03);
    animGroup.add(puddle);
    puddleGeo.dispose();

    const pebbleCoords = [[-0.065, 0.058, 0.42, 0.024], [0.058, 0.056, 0.44, 0.020], [0.012, 0.055, 0.46, 0.018]];
    for (let i = 0; i < pebbleCoords.length; i++) {
      const [px, py, pz, rPebble] = pebbleCoords[i];
      const pebGeo = makeSmoothBlob(rPebble, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.1, seed: 31 + i });
      const peb = makeMesh(`splash_pebble_${i + 1}`, pebGeo, matConcrete);
      peb.position.set(px, py, pz);
      peb.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      animGroup.add(peb);
      pebGeo.dispose();
    }
  } else {
    const drainCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22, 0.036, 0.28, 0.008, 2, 2.5));
    const drainCollar = markNamedPart(makeMesh('ground_drain_boot', drainCollarGeo, matTrim));
    drainCollar.position.set(0, 0.018, L.pipeZ + 0.08);
    animGroup.add(drainCollar);
    drainCollarGeo.dispose();

    const grateGeo = makeRoundedBox(0.14, 0.012, 0.016, 0.003, 1, 2.5);
    for (let i = 0; i < 4; i++) {
      const gBar = makeMesh(`ground_drain_grate_${i + 1}`, grateGeo, matBrass);
      gBar.position.set(0, 0.036, L.pipeZ + 0.02 + i * 0.044);
      animGroup.add(gBar);
    }
    grateGeo.dispose();
  }

  // 7. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.hopperBotY + L.hopperH * 0.62, L.pipeZ + 0.01], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.028, L.hopperD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hopperTopY + 0.03, L.pipeZ + 0.01], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status'],
    provides: 'pipe_port'
  });
  addSocket('slot_3', animGroup, [0, L.shoeOutY - 0.005, L.shoeOutZ + 0.032], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_trail'],
    provides: 'pipe_port'
  });

  addAutoCollider(animGroup, {
    name: 'col_downspout_main',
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