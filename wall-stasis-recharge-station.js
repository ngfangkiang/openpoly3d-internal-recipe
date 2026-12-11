// Asset: wall_stasis_recharge_station | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted sci-fi stasis recharge station with hollow recessed core bay, hinged blast visor,
// articulated charge release lever, day/night emissive stasis cell, and optional side capacitor pods.

export const meta = {
  id: 'wall_stasis_recharge_station',
  name: 'Wall Stasis Recharge Station',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'interactive_trigger', 'energy_recharge', 'customizable_colorway'],
  sceneTags: ['scifi', 'stasis', 'recharge', 'station', 'wall', 'trigger', 'industrial', 'energy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the recessed stasis chamber for core cells or status VFX',
    slot_1: 'Lower front hand/rig docking interface pad for recharge interactions',
    top_stack: 'Top armored hood mount for auxiliary beacons or small props',
    pipe_port_top: 'Upper rear conduit coupling for modular wall power piping'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_cyan',
      options: ['industrial_cyan', 'medical_amber', 'tactical_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.95,
      max: 1.35,
      step: 0.05
    },
    hasSideCapacitors: {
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
      label: 'Industrial Stasis Unit',
      values: { colorway: 'industrial_cyan', accentColor: '', stationHeight: 1.15, hasSideCapacitors: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Med-Bay Charger',
      values: { colorway: 'medical_amber', accentColor: '', stationHeight: 0.95, hasSideCapacitors: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Deck Recharge Rig',
      values: { colorway: 'tactical_hazard', accentColor: '', stationHeight: 1.35, hasSideCapacitors: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night Stasis Core',
      values: { colorway: 'industrial_cyan', accentColor: '#00E5FF', stationHeight: 1.15, hasSideCapacitors: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim Hazard Recharge Wall Unit',
      values: { colorway: 'tactical_hazard', accentColor: '#FF9E2C', stationHeight: 1.25, hasSideCapacitors: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stasis_energy_canister',
    'wall_power_conduit_junction',
    'scifi_security_keycard_terminal',
    'industrial_bulkhead_fuse_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerMaterialEffect,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_cyan', 'medical_amber', 'tactical_hazard'], 'industrial_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 0.95, 1.35, 1.15);
  const hasSideCapacitors = options.hasSideCapacitors !== undefined ? Boolean(options.hasSideCapacitors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasSideCapacitors, openAmount, nightMode, scale: scaleVal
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
    industrial_cyan: {
      housing: '#4F5D6B',
      rubber: '#2A2F36',
      steel: '#AEB9C6',
      copper: '#C98A4B',
      core: '#00E5FF',
      stripe: '#E8B63E'
    },
    medical_amber: {
      housing: '#DCE3EA',
      rubber: '#343C46',
      steel: '#9AA8B8',
      copper: '#D4A24C',
      core: '#FF9E2C',
      stripe: '#D94848'
    },
    tactical_hazard: {
      housing: '#474B46',
      rubber: '#26282B',
      steel: '#8B949E',
      copper: '#D49A3A',
      core: '#36F5A2',
      stripe: '#F2B830'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const H = stationHeight * S;
  const W = 0.68 * S;
  const D = 0.28 * S;
  const backPlateD = 0.038 * S;
  const chassisH = H * 0.74;
  const chassisW = W;
  const chassisD = D;
  const chassisY = 0;
  const chassisZ = backPlateD + chassisD * 0.5;
  const topCapH = H * 0.13;
  const topCapY = chassisY + chassisH * 0.5 + topCapH * 0.44;
  const topCapTopY = topCapY + topCapH * 0.5;
  const botChinH = H * 0.13;
  const botChinY = chassisY - chassisH * 0.5 - botChinH * 0.44;
  const recessBorder = 0.072 * S;
  const recessDepth = chassisD * 0.62;
  const coreY = chassisY + 0.02 * S;
  const coreZ = chassisZ + chassisD * 0.5 - recessDepth * 0.52;
  const coreH = chassisH * 0.58;
  const rCore = 0.088 * S;
  const rGlass = 0.118 * S;
  const visorHingeY = chassisY + chassisH * 0.34;
  const visorHingeZ = chassisZ - chassisD * 0.08;
  const frontZ = chassisZ + chassisD * 0.5;
  const dockY = botChinY + 0.008 * S;
  const leverY = chassisY - 0.04 * S;
  const leverX = -(chassisW * 0.5 + 0.024 * S);
  const rCap = 0.064 * S;

  const L = strictLayout({
    S, H, W, D, backPlateD, chassisH, chassisW, chassisD, chassisY, chassisZ,
    topCapH, topCapY, topCapTopY, botChinH, botChinY, recessBorder, recessDepth,
    coreY, coreZ, coreH, rCore, rGlass, visorHingeY, visorHingeZ, frontZ,
    dockY, leverY, leverX, rCap
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matHousing = makeMat('mat_station_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.54,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_station_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_station_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matCopper = makeMat('mat_station_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_station_glass', 'glass_clear', {
    color: '#AEE8FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_stasis_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, {
    pulseHz: 0.85,
    pulseAmpRange: [0.85, 1.18]
  });

  const matScreenDecal = makeCanvasDecal('mat_station_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STASIS RDY', 28, h * 0.34, w - 56);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 5 ? coreHex : '#294052';
      ctx2d.fillRect(28 + i * 74, h * 0.58, 58, 34);
    }
  }, {
    width: 512,
    height: 160,
    roughness: 0.18,
    metalness: 0.08,
    transparent: false,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_station_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 22 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(w * 0.18, h * 0.18, w * 0.64, h * 0.64);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STASIS MODULE', w * 0.5, h * 0.52, w * 0.58);
  }, {
    width: 512,
    height: 128,
    roughness: 0.46,
    metalness: 0.10,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_station_housing) matByName.mat_station_housing.color.set(p.housing);
    if (matByName.mat_station_rubber) matByName.mat_station_rubber.color.set(p.rubber);
    if (matByName.mat_station_steel) matByName.mat_station_steel.color.set(p.steel);
    if (matByName.mat_station_copper) matByName.mat_station_copper.color.set(p.copper);
    if (matByName.mat_stasis_core) {
      matByName.mat_stasis_core.color.set(cHex);
      setDayEmissive(matByName.mat_stasis_core, cHex, 0.32);
      setNightEmissive(matByName.mat_stasis_core, cHex, 1.55);
    }
    if (matByName.mat_station_screen) {
      setDayEmissive(matByName.mat_station_screen, cHex, 0.35);
      setNightEmissive(matByName.mat_station_screen, cHex, 1.15);
    }
  });

  const bpW = L.W * 0.56;
  const bpH = L.H * 0.50;
  const bpCham = 0.08 * S;
  const backPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-bpW + bpCham, bpH], [bpW - bpCham, bpH],
    [bpW, bpH - bpCham], [bpW, -bpH + bpCham],
    [bpW - bpCham, -bpH], [-bpW + bpCham, -bpH],
    [-bpW, -bpH + bpCham], [-bpW, bpH - bpCham]
  ], L.backPlateD, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const backPlate = markNamedPart(makeMesh('wall_backplate', backPlateGeo, matRubber));
  backPlate.position.set(0, 0, L.backPlateD * 0.5);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.022 * S, 6);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`wall_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (bpW - 0.048 * S), sy * (bpH - 0.055 * S), L.backPlateD + 0.005 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const chassisGeo = makeRecessedPanel(
    L.chassisW, L.chassisH, L.chassisD,
    L.recessBorder, L.recessDepth, 0.018 * S,
    { upAxis: '+z' }
  );
  const chassisMesh = markNamedPart(makeMesh('station_chassis', chassisGeo, matHousing));
  chassisMesh.position.set(0, L.chassisY, L.chassisZ);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const trimBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.046 * S, L.chassisH * 0.88, 0.042 * S, 0.010 * S, 2, smoothVal
  ));
  for (const sx of [-1, 1]) {
    const sideRail = makeMesh(`chassis_side_bumper_${sx > 0 ? 'l' : 'r'}`, trimBezelGeo, matRubber);
    sideRail.position.set(sx * (L.chassisW * 0.5 - 0.004 * S), L.chassisY, L.chassisZ + L.chassisD * 0.14);
    animGroup.add(sideRail);
  }
  trimBezelGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.chassisW * 0.96, L.topCapH, L.chassisD * 0.94, 0.018 * S, 2, smoothVal, 0.88
  ));
  const topCap = markNamedPart(makeMesh('station_top_hood', topCapGeo, matHousing));
  topCap.position.set(0, L.topCapY, L.chassisZ - 0.006 * S);
  animGroup.add(topCap);
  topCapGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.018 * S, 0.032 * S, 0.005 * S, 1, 2.8));
  for (const [li, lz] of [-0.045 * S, 0.0, 0.045 * S].entries()) {
    const louver = makeMesh(`top_vent_louver_${li + 1}`, louverGeo, matRubber);
    louver.position.set(0, L.topCapTopY + 0.002 * S, L.chassisZ - 0.01 * S + lz);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const conduitPortGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.046 * S, 0.025 * S], [0.036 * S, 0.032 * S],
    [0.036 * S, 0.068 * S], [0.042 * S, 0.074 * S], [0, 0.074 * S]
  ], 14);
  const conduitPort = markNamedPart(makeMesh('top_conduit_port', conduitPortGeo, matSteel));
  conduitPort.position.set(0, L.topCapTopY - 0.012 * S, L.chassisZ - L.chassisD * 0.26);
  animGroup.add(conduitPort);
  conduitPortGeo.dispose();

  const screenBezelGeo = makeRecessedPanel(
    L.chassisW * 0.62, L.topCapH * 0.64, 0.044 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' }
  );
  const screenBezel = markNamedPart(makeMesh('status_screen_bezel', screenBezelGeo, matRubber));
  screenBezel.position.set(0, L.topCapY - 0.004 * S, L.frontZ - 0.012 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  mountSurfaceDecal('status_screen_readout', screenBezel, matScreenDecal, [L.chassisW * 0.52, L.topCapH * 0.44], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const botChinGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.chassisW * 0.94, L.botChinH, L.chassisD * 1.04, 0.018 * S, 2, smoothVal, 1.08
  ));
  const botChin = markNamedPart(makeMesh('station_lower_cradle', botChinGeo, matHousing));
  botChin.position.set(0, L.botChinY, L.chassisZ + 0.008 * S);
  animGroup.add(botChin);
  botChinGeo.dispose();

  const dockPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.chassisW * 0.56, L.botChinH * 0.54, 0.036 * S, 0.010 * S, 2, 2.5
  ));
  const dockPad = markNamedPart(makeMesh('recharge_dock_pad', dockPadGeo, matRubber));
  dockPad.position.set(0, L.dockY, L.frontZ + 0.014 * S);
  animGroup.add(dockPad);
  dockPadGeo.dispose();

  const dockRing = makeMesh('recharge_dock_glow_ring', new THREE.TorusGeometry(0.032 * S, 0.007 * S, 8, 18), matCore, false);
  dockRing.position.set(0, L.dockY, L.frontZ + 0.034 * S);
  animGroup.add(dockRing);

  mountSurfaceDecal('lower_hazard_stencil', botChin, matHazardDecal, [L.chassisW * 0.72, L.botChinH * 0.34], {
    face: '+z',
    offsetUV: [0, -L.botChinH * 0.24],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const chamberBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.chassisW - L.recessBorder * 2.15, L.chassisH - L.recessBorder * 2.15, 0.022 * S, 0.008 * S, 1, 2.8
  ));
  const chamberBack = makeMesh('stasis_chamber_backplate', chamberBackGeo, matRubber);
  chamberBack.position.set(0, L.chassisY, L.chassisZ + L.chassisD * 0.5 - L.recessDepth + 0.008 * S);
  animGroup.add(chamberBack);
  chamberBackGeo.dispose();

  const capSocketGeo = makeLatheProfile([
    [0, 0], [L.rGlass * 1.15, 0], [L.rGlass * 1.15, 0.028 * S],
    [L.rGlass * 0.96, 0.044 * S], [L.rCore * 0.90, 0.044 * S], [0, 0.044 * S]
  ], 18);
  const botEmitter = markNamedPart(makeMesh('stasis_emitter_bottom', capSocketGeo, matSteel));
  botEmitter.position.set(0, L.coreY - L.coreH * 0.5 - 0.032 * S, L.coreZ);
  animGroup.add(botEmitter);

  const topEmitter = markNamedPart(makeMesh('stasis_emitter_top', capSocketGeo, matSteel));
  topEmitter.rotation.x = Math.PI;
  topEmitter.position.set(0, L.coreY + L.coreH * 0.5 + 0.032 * S, L.coreZ);
  animGroup.add(topEmitter);
  capSocketGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.8 }
  }));

  const cellGeo = makeLatheProfile([
    [0, -L.coreH * 0.44],
    [L.rCore * 0.72, -L.coreH * 0.44],
    [L.rCore * 0.92, -L.coreH * 0.30],
    [L.rCore * 0.78, 0],
    [L.rCore * 0.92, L.coreH * 0.30],
    [L.rCore * 0.72, L.coreH * 0.44],
    [0, L.coreH * 0.44]
  ], 18);
  const coreMesh = markNamedPart(makeMesh('stasis_energy_core', cellGeo, matCore, false));
  corePivot.add(coreMesh);
  cellGeo.dispose();

  const helixPts = [];
  const helixSteps = 22;
  for (let i = 0; i <= helixSteps; i++) {
    const t = i / helixSteps;
    const ang = t * Math.PI * 4.0;
    const hy = (t - 0.5) * L.coreH * 0.76;
    const hr = L.rCore * 1.06;
    helixPts.push([Math.cos(ang) * hr, hy, Math.sin(ang) * hr]);
  }
  const helixGeo = makeTaperedTube(helixPts, 0.009 * S, 24, 6, { capEnds: true });
  const helixMesh = makeMesh('stasis_core_helix', helixGeo, matCopper, false);
  corePivot.add(helixMesh);
  helixGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(L.rGlass * 1.04, 0.013 * S, 8, 22);
  coilGeo.rotateX(Math.PI * 0.5);
  for (const [ci, cyFrac] of [-0.30, 0.0, 0.30].entries()) {
    const coil = makeMesh(`stasis_containment_coil_${ci + 1}`, coilGeo, matCopper);
    coil.position.set(0, L.coreY + L.coreH * cyFrac, L.coreZ);
    animGroup.add(coil);
  }
  coilGeo.dispose();

  const glassTubeGeo = makeLatheProfile([
    [0, -L.coreH * 0.48],
    [L.rGlass, -L.coreH * 0.48],
    [L.rGlass, L.coreH * 0.48],
    [0, L.coreH * 0.48]
  ], 20);
  const glassTube = markNamedPart(makeMesh('stasis_glass_cylinder', glassTubeGeo, matGlass, false));
  glassTube.position.set(0, L.coreY, L.coreZ);
  glassTube.renderOrder = 2;
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.044 * S, 12);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`visor_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * (L.chassisW * 0.5 + 0.010 * S), L.visorHingeY, L.visorHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.visorHingeY, L.visorHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const armZFront = (L.frontZ + 0.032 * S) - L.visorHingeZ;
  const visorCenterY = L.coreY - L.visorHingeY;
  const visorFrameW = L.chassisW * 0.78;
  const visorFrameH = L.coreH * 0.96;

  for (const sx of [-1, 1]) {
    const sideX = sx * (L.chassisW * 0.5 + 0.024 * S);
    const armUpper = makeStrutBetween(
      `visor_arm_upper_${sx > 0 ? 'l' : 'r'}`,
      [sideX, 0, 0],
      [sideX, 0, armZFront],
      0.015 * S,
      matSteel,
      { embed: 0.010 * S, parent: lidOffset }
    );
    armUpper.castShadow = true;

    const armDrop = makeStrutBetween(
      `visor_arm_drop_${sx > 0 ? 'l' : 'r'}`,
      [sideX, 0, armZFront],
      [sx * (visorFrameW * 0.5 - 0.015 * S), visorCenterY + visorFrameH * 0.34, armZFront],
      0.014 * S,
      matSteel,
      { embed: 0.010 * S, parent: lidOffset }
    );
    armDrop.castShadow = true;
  }

  const barHGeo = bakeConvexEdgeHighlight(makeRoundedBox(visorFrameW, 0.036 * S, 0.030 * S, 0.008 * S, 2, 2.5));
  const visorTopBar = markNamedPart(makeMesh('visor_frame_top', barHGeo, matSteel));
  visorTopBar.position.set(0, visorCenterY + visorFrameH * 0.44, armZFront);
  lidOffset.add(visorTopBar);

  const visorBotBar = markNamedPart(makeMesh('visor_frame_bottom', barHGeo, matSteel));
  visorBotBar.position.set(0, visorCenterY - visorFrameH * 0.44, armZFront);
  lidOffset.add(visorBotBar);
  barHGeo.dispose();

  const barVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, visorFrameH * 0.92, 0.030 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const vBar = makeMesh(`visor_frame_side_${sx > 0 ? 'l' : 'r'}`, barVGeo, matSteel);
    vBar.position.set(sx * (visorFrameW * 0.5 - 0.018 * S), visorCenterY, armZFront);
    lidOffset.add(vBar);
  }
  barVGeo.dispose();

  const guardRodGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, visorFrameW * 0.88, 8);
  guardRodGeo.rotateZ(Math.PI * 0.5);
  for (const [ri, ryFrac] of [-0.16, 0.16].entries()) {
    const rod = makeMesh(`visor_guard_rod_${ri + 1}`, guardRodGeo, matCopper);
    rod.position.set(0, visorCenterY + visorFrameH * ryFrac, armZFront + 0.008 * S);
    lidOffset.add(rod);
  }
  guardRodGeo.dispose();

  const handlePts = [
    [-0.085 * S, visorCenterY - visorFrameH * 0.44, armZFront],
    [-0.085 * S, visorCenterY - visorFrameH * 0.44, armZFront + 0.048 * S],
    [0.085 * S, visorCenterY - visorFrameH * 0.44, armZFront + 0.048 * S],
    [0.085 * S, visorCenterY - visorFrameH * 0.44, armZFront]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8, { capEnds: true });
  const visorHandle = markNamedPart(makeMesh('visor_grab_handle', handleGeo, matRubber));
  lidOffset.add(visorHandle);
  handleGeo.dispose();

  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.16 * S, 0.095 * S, 0.010 * S, 2, 2.5));
  const leverHousing = markNamedPart(makeMesh('lever_side_housing', leverBoxGeo, matRubber));
  leverHousing.position.set(L.leverX + 0.012 * S, L.leverY, L.chassisZ + 0.015 * S);
  animGroup.add(leverHousing);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX - 0.010 * S, L.leverY, L.chassisZ + 0.015 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.55, 0, 0] });

  makeStrutBetween('lever_shaft', [0, 0, 0], [-0.025 * S, 0.11 * S, 0.065 * S], 0.012 * S, matSteel, {
    embed: 0.008 * S,
    parent: leverOffset
  });
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.032 * S, 0.009 * S, 2, 2.4));
  const leverGrip = markNamedPart(makeMesh('lever_t_grip', gripGeo, matCore, false));
  leverGrip.position.set(-0.028 * S, 0.115 * S, 0.070 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  if (hasSideCapacitors) {
    const capX = L.chassisW * 0.5 + L.rCap + 0.028 * S;
    const capZ = L.chassisZ - 0.015 * S;
    const capH = L.chassisH * 0.44;
    const capGeo = makeLatheProfile([
      [0, -capH * 0.5],
      [L.rCap * 0.82, -capH * 0.5],
      [L.rCap, -capH * 0.40],
      [L.rCap, capH * 0.40],
      [L.rCap * 0.82, capH * 0.5],
      [0, capH * 0.5]
    ], 16);
    const capMesh = markNamedPart(makeMesh('side_capacitor_tank', capGeo, matHousing));
    capMesh.position.set(capX, L.chassisY + 0.02 * S, capZ);
    animGroup.add(capMesh);
    capGeo.dispose();

    const capRingGeo = new THREE.TorusGeometry(L.rCap * 1.03, 0.010 * S, 8, 18);
    capRingGeo.rotateX(Math.PI * 0.5);
    for (const [ri, ry] of [-capH * 0.26, capH * 0.26].entries()) {
      const cRing = makeMesh(`side_capacitor_collar_${ri + 1}`, capRingGeo, matCopper);
      cRing.position.set(capX, L.chassisY + 0.02 * S + ry, capZ);
      animGroup.add(cRing);
    }
    capRingGeo.dispose();

    const capGlowGeo = new THREE.CylinderGeometry(L.rCap * 0.42, L.rCap * 0.42, 0.026 * S, 12);
    const capGlow = makeMesh('side_capacitor_beacon', capGlowGeo, matCore, false);
    capGlow.position.set(capX, L.chassisY + 0.02 * S + capH * 0.5 + 0.010 * S, capZ);
    animGroup.add(capGlow);
    capGlowGeo.dispose();

    for (const [bi, by] of [-capH * 0.28, capH * 0.28].entries()) {
      makeStrutBetween(
        `side_capacitor_mount_${bi + 1}`,
        [L.chassisW * 0.5 - 0.015 * S, L.chassisY + 0.02 * S + by, capZ],
        [capX - L.rCap * 0.65, L.chassisY + 0.02 * S + by, capZ],
        0.016 * S,
        matSteel,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const hosePts = [
      [capX, L.chassisY + 0.02 * S - capH * 0.46, capZ],
      [capX + 0.018 * S, L.botChinY + 0.01 * S, capZ],
      [L.chassisW * 0.44, L.botChinY, L.chassisZ]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.016 * S, 14, 8, { capEnds: true });
    const hoseMesh = markNamedPart(makeMesh('side_power_conduit', hoseGeo, matRubber));
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  const rearConduitPts = [
    [-L.chassisW * 0.28, L.topCapY + 0.02 * S, L.backPlateD + 0.015 * S],
    [-L.chassisW * 0.36, L.chassisY, L.backPlateD + 0.022 * S],
    [-L.chassisW * 0.28, L.botChinY - 0.01 * S, L.backPlateD + 0.015 * S]
  ];
  const rearConduitGeo = makeTaperedTube(rearConduitPts, 0.014 * S, 12, 8, { capEnds: true });
  const rearConduit = makeMesh('rear_power_bus', rearConduitGeo, matCopper);
  animGroup.add(rearConduit);
  rearConduitGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.coreY, L.coreZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.dockY, L.frontZ + 0.042 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topCapTopY, L.chassisZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('pipe_port_top', animGroup, [0, L.topCapTopY + 0.062 * S, L.chassisZ - L.chassisD * 0.26], [0, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([backPlate, chassisMesh, topCap, botChin], {
    name: 'col_station_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([visorTopBar, visorBotBar, visorHandle], {
    name: 'col_visor_shield',
    type: 'box',
    parentNode: lidOffset,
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