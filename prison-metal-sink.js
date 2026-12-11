// Asset: prison_metal_sink | Pack: interior | OpenPoly3D V1.0 Recipe
// Institutional stainless-steel prison sink with recessed basin, push-button faucet, hinged plumbing hatch, and optional steel mirror backsplash.

export const meta = {
  id: 'prison_metal_sink',
  name: 'Prison Metal Sink',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_hatch', 'water_fixture', 'customizable_colorway'],
  sceneTags: ['prison', 'sink', 'metal', 'stainless', 'cell', 'industrial', 'fixture', 'plumbing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the sink deck for soap bars, toothbrush cups, or small props',
    interior_socket: 'Inside the recessed under-sink plumbing chase behind the service hatch',
    pipe_port: 'Rear wall-side drain stub-out port for modular plumbing connections'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'weathered_cellblock', 'max_security_dark']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sinkWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.54,
      max: 0.86,
      step: 0.04
    },
    hasMirrorBacksplash: {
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
      label: 'Cellblock Steel Sink',
      values: { colorway: 'brushed_steel', accentColor: '', sinkWidth: 0.68, hasMirrorBacksplash: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low Basin',
      values: { colorway: 'weathered_cellblock', accentColor: '', sinkWidth: 0.54, hasMirrorBacksplash: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Wide Open Service Unit',
      values: { colorway: 'max_security_dark', accentColor: '', sinkWidth: 0.86, hasMirrorBacksplash: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Lockdown Night Inspection',
      values: { colorway: 'max_security_dark', accentColor: '#FF9E2C', sinkWidth: 0.72, hasMirrorBacksplash: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Utility Pedestal',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', sinkWidth: 0.78, hasMirrorBacksplash: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'prison_metal_toilet',
    'cellblock_bunk_bed',
    'steel_cell_door',
    'institutional_bench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'weathered_cellblock', 'max_security_dark'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sinkWidth = clamp(options.sinkWidth, 0.54, 0.86, 0.68);
  const hasMirrorBacksplash = options.hasMirrorBacksplash !== undefined ? Boolean(options.hasMirrorBacksplash) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, sinkWidth, hasMirrorBacksplash, openAmount, nightMode, scale: S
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
    brushed_steel: {
      steel: '#B6C0CA', chassis: '#6E7884', hardware: '#48515C',
      rubber: '#2A2E34', mirror: '#DCE5EE', soap: '#E6DEC8',
      pipe: '#8C96A2', glow: '#FF9E2C', decalBg: '#3A424C'
    },
    weathered_cellblock: {
      steel: '#9AA3AC', chassis: '#5A616A', hardware: '#3E434A',
      rubber: '#26282C', mirror: '#C5CFD8', soap: '#D9CBB2',
      pipe: '#787E84', glow: '#FF9E2C', decalBg: '#363A40'
    },
    max_security_dark: {
      steel: '#8894A2', chassis: '#3C434E', hardware: '#2D333C',
      rubber: '#20242A', mirror: '#CFD9E4', soap: '#DDE3E8',
      pipe: '#67717E', glow: '#00E5FF', decalBg: '#252B33'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const sinkW = sinkWidth * S;
  const sinkD = 0.48 * S;
  const rimY = 0.82 * S;
  const plinthH = 0.045 * S;
  const pedW = sinkW * 0.82;
  const pedD = sinkD * 0.78;
  const pedH = 0.56 * S;
  const pedBorder = 0.064 * S;
  const basinH = rimY - (plinthH + pedH);
  const backZ = -sinkD * 0.5;
  const pedCenterZ = backZ + pedD * 0.5;
  const pedFrontZ = backZ + pedD;
  const hatchW = pedW - pedBorder * 2 + 0.016 * S;
  const hatchH = pedH - pedBorder * 2 + 0.016 * S;
  const hatchY = plinthH + pedH * 0.5;
  const hatchHingeX = -hatchW * 0.5;
  const backsplashH = 0.54 * S;
  const backsplashD = 0.044 * S;
  const deckD = 0.115 * S;
  const basinFloorY = plinthH + pedH + basinH * 0.28;

  const L = strictLayout({
    S, sinkW, sinkD, rimY, plinthH, pedW, pedD, pedH, pedBorder,
    basinH, backZ, pedCenterZ, pedFrontZ, hatchW, hatchH, hatchY,
    hatchHingeX, backsplashH, backsplashD, deckD, basinFloorY,
    smoothness: roleProfile.smoothness || 2.55
  });

  const matSteel = makeMat('mat_sink_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_sink_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_sink_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matPipe = makeMat('mat_sink_pipe', 'metal_hardware', {
    color: pal.pipe, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_sink_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMirror = makeMat('mat_sink_mirror', 'metal_hardware', {
    color: pal.mirror, roughness: 0.10, metalness: 0.58, hdrMetalness: 0.94
  });
  const matSoap = makeMat('mat_sink_soap', 'cloth_accent', {
    color: pal.soap, roughness: 0.78, metalness: 0.02
  });
  const matHot = makeMat('mat_valve_hot', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.36, metalness: 0.12
  });
  const matCold = makeMat('mat_valve_cold', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.36, metalness: 0.12
  });
  const matGlow = makeMat('mat_sink_status_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sink_steel) matByName.mat_sink_steel.color.set(p.steel);
    if (matByName.mat_sink_chassis) matByName.mat_sink_chassis.color.set(p.chassis);
    if (matByName.mat_sink_hardware) matByName.mat_sink_hardware.color.set(p.hardware);
    if (matByName.mat_sink_pipe) matByName.mat_sink_pipe.color.set(p.pipe);
    if (matByName.mat_sink_rubber) matByName.mat_sink_rubber.color.set(p.rubber);
    if (matByName.mat_sink_mirror) matByName.mat_sink_mirror.color.set(p.mirror);
    if (matByName.mat_sink_soap) matByName.mat_sink_soap.color.set(p.soap);
    if (matByName.mat_sink_status_glow) {
      matByName.mat_sink_status_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sink_status_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_sink_status_glow, gHex, 1.45);
    }
  });

  // 1. Floor Rubber Gasket & Bolted Steel Plinth
  const gasketGeo = makeRoundedBox(L.pedW + 0.032 * S, 0.016 * S, L.pedD + 0.032 * S, 0.006 * S, 2, L.smoothness);
  const gasketMesh = markNamedPart(makeMesh('sink_floor_gasket', gasketGeo, matRubber));
  gasketMesh.position.set(0, 0.008 * S, L.pedCenterZ);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.014 * S, L.plinthH - 0.012 * S, L.pedD + 0.014 * S, 0.008 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('sink_base_plinth', plinthGeo, matChassis));
  plinthMesh.position.set(0, 0.012 * S + (L.plinthH - 0.012 * S) * 0.5, L.pedCenterZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rBolt = 0.009 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const anchorBolt = makeMesh(`sink_floor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      anchorBolt.position.set(sx * (L.pedW * 0.5 - 0.025 * S), L.plinthH + 0.002 * S, L.pedCenterZ + sz * (L.pedD * 0.5 - 0.025 * S));
      animGroup.add(anchorBolt);
    }
  }
  boltGeo.dispose();

  // 2. Pedestal Cabinet with True Recessed Plumbing Chase
  const pedGeo = makeRecessedPanel(L.pedW, L.pedH, L.pedD, L.pedBorder, L.pedD * 0.72, 0.012 * S, { upAxis: '+z' });
  const pedMesh = markNamedPart(makeMesh('sink_pedestal_body', pedGeo, matChassis));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5, L.pedCenterZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.026 * S, 0.044 * S, L.pedD + 0.026 * S, 0.010 * S, 2, L.smoothness, 1.09));
  const collarMesh = makeMesh('sink_underbasin_collar', collarGeo, matChassis);
  collarMesh.position.set(0, L.plinthH + L.pedH - 0.008 * S, L.pedCenterZ + 0.014 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Exposed Interior Plumbing (P-Trap, Tailpiece, Supply Lines & Shutoff Valve)
  const rDrainPipe = 0.020 * S;
  const tailpieceGeo = makeTaperedTube(
    [[0, L.plinthH + L.pedH + 0.03 * S, 0.02 * S], [0, L.plinthH + L.pedH * 0.56, 0.02 * S]],
    rDrainPipe, 8, 10
  );
  const tailpiece = markNamedPart(makeMesh('sink_drain_tailpiece', tailpieceGeo, matPipe));
  animGroup.add(tailpiece);
  tailpieceGeo.dispose();

  const ptrapPts = [
    [0, L.plinthH + L.pedH * 0.58, 0.02 * S],
    [0, L.plinthH + L.pedH * 0.34, 0.02 * S],
    [0, L.plinthH + L.pedH * 0.25, -0.025 * S],
    [0, L.plinthH + L.pedH * 0.34, -0.075 * S],
    [0, L.plinthH + L.pedH * 0.44, -0.105 * S],
    [0, L.plinthH + L.pedH * 0.44, L.backZ + 0.03 * S]
  ];
  const ptrapGeo = makeTaperedTube(ptrapPts, rDrainPipe, 18, 10);
  const ptrapMesh = markNamedPart(makeMesh('sink_ptrap_pipe', ptrapGeo, matPipe));
  animGroup.add(ptrapMesh);
  ptrapGeo.dispose();

  const trapNutGeo = makeLatheProfile([[0, 0], [rDrainPipe * 1.45, 0], [rDrainPipe * 1.45, 0.024 * S], [0, 0.024 * S]], 8);
  const trapNut = makeMesh('sink_ptrap_nut', trapNutGeo, matHardware);
  trapNut.position.set(0, L.plinthH + L.pedH * 0.55, 0.02 * S);
  animGroup.add(trapNut);
  trapNutGeo.dispose();

  const rSupply = 0.0085 * S;
  for (const [sTag, sx, vMat] of [['l', 1, matHot], ['r', -1, matCold]]) {
    const px = sx * (L.pedW * 0.24);
    const supplyGeo = makeTaperedTube([
      [px, L.plinthH + L.pedH * 0.38, L.backZ + 0.04 * S],
      [px, L.plinthH + L.pedH * 0.42, L.backZ + 0.11 * S],
      [px * 0.85, L.plinthH + L.pedH * 0.68, L.backZ + 0.10 * S],
      [px * 0.65, L.plinthH + L.pedH + 0.04 * S, L.backZ + 0.08 * S]
    ], rSupply, 12, 8);
    const supplyMesh = makeMesh(`sink_supply_line_${sTag}`, supplyGeo, matPipe);
    animGroup.add(supplyMesh);
    supplyGeo.dispose();

    const shutoffWheel = makeMesh(`sink_shutoff_wheel_${sTag}`, new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 6, 12), vMat);
    shutoffWheel.position.set(px, L.plinthH + L.pedH * 0.41, L.backZ + 0.125 * S);
    animGroup.add(shutoffWheel);
  }

  // 4. Hinged Front Maintenance Access Hatch (Zeroed Rest Pose + Offset Sink)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hatchHingeX, L.hatchY, L.pedFrontZ + 0.005 * S], {
    role: 'service_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, 0.018 * S, 0.006 * S, 2, L.smoothness));
  const hatchMesh = markNamedPart(makeMesh('sink_service_hatch', hatchGeo, matSteel));
  hatchMesh.position.set(L.hatchW * 0.5, 0, 0.006 * S);
  doorOffset.add(hatchMesh);
  hatchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.056 * S, 8);
  for (const [hIdx, hy] of [[1, L.hatchH * 0.30], [2, -L.hatchH * 0.30]]) {
    const knuckle = makeMesh(`sink_hatch_hinge_${hIdx}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(0.002 * S, hy, 0.008 * S);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const louverGeo = makeRoundedBox(L.hatchW * 0.56, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`sink_hatch_louver_${i + 1}`, louverGeo, matHardware);
    louver.position.set(L.hatchW * 0.5, -L.hatchH * 0.22 + i * 0.026 * S, 0.016 * S);
    louver.rotation.x = 0.28;
    doorOffset.add(louver);
  }
  louverGeo.dispose();

  const camLockGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.012 * S], [0.012 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const camLock = makeMesh('sink_hatch_cam_lock', camLockGeo, matHardware);
  camLock.rotation.x = Math.PI * 0.5;
  camLock.position.set(L.hatchW - 0.042 * S, 0, 0.014 * S);
  doorOffset.add(camLock);
  camLockGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [0.032 * S, L.hatchW - 0.032 * S]) {
    for (const sy of [-L.hatchH * 0.5 + 0.032 * S, L.hatchH * 0.5 - 0.032 * S]) {
      const screw = makeMesh(`sink_hatch_screw_${sx > 0.1 * S ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matHardware);
      screw.position.set(sx, sy, 0.015 * S);
      doorOffset.add(screw);
    }
  }
  screwGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_sink_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL 04-B', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('FIXTURE NO. 17', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('sink_hatch_stencil', hatchMesh, matStencilDecal, [L.hatchW * 0.58, L.hatchH * 0.24], {
    face: '+z',
    offsetUV: [0, L.hatchH * 0.20],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // 5. Upper Concave Stainless Basin & Drain Strainer
  const basinGeo = makeRecessedPanel(L.sinkW, L.basinH, L.sinkD, 0.064 * S, L.basinH * 0.72, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sink_basin_body', basinGeo, matSteel));
  basinMesh.position.set(0, L.plinthH + L.pedH + L.basinH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW + 0.012 * S, 0.024 * S, L.sinkD + 0.012 * S, 0.010 * S, 2, L.smoothness));
  const rimBand = makeMesh('sink_rim_bumper', rimBandGeo, matHardware);
  rimBand.position.set(0, L.plinthH + L.pedH + 0.012 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const drainFlangeGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.048 * S, 0.006 * S], [0.032 * S, 0.009 * S], [0, 0.009 * S]], 14);
  const drainFlange = markNamedPart(makeMesh('sink_drain_strainer', drainFlangeGeo, matHardware));
  drainFlange.position.set(0, L.basinFloorY + 0.002 * S, 0.02 * S);
  animGroup.add(drainFlange);
  drainFlangeGeo.dispose();

  const drainHole = makeMesh('sink_drain_bore', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.006 * S, 12), matRubber);
  drainHole.position.set(0, L.basinFloorY + 0.009 * S, 0.02 * S);
  animGroup.add(drainHole);

  const overflowGrille = makeMesh('sink_overflow_grille', makeRoundedBox(0.072 * S, 0.022 * S, 0.008 * S, 0.003 * S, 1, 2.5), matHardware);
  overflowGrille.position.set(0, L.rimY - 0.052 * S, L.sinkD * 0.5 - 0.066 * S);
  animGroup.add(overflowGrille);

  // 6. Vandal-Proof Faucet Deck, Bubbler Spout, Push-Button Valves & Status LED
  const deckZ = L.backZ + L.deckD * 0.5 + 0.006 * S;
  const faucetDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW - 0.02 * S, 0.036 * S, L.deckD, 0.010 * S, 2, L.smoothness));
  const faucetDeck = markNamedPart(makeMesh('sink_faucet_deck', faucetDeckGeo, matSteel));
  faucetDeck.position.set(0, L.rimY + 0.014 * S, deckZ);
  animGroup.add(faucetDeck);
  faucetDeckGeo.dispose();

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.022 * S], [0.019 * S, 0.074 * S], [0.014 * S, 0.092 * S], [0, 0.092 * S]
  ], 14);
  const spoutMesh = markNamedPart(makeMesh('sink_faucet_spout', spoutGeo, matHardware));
  spoutMesh.position.set(0, L.rimY + 0.026 * S, deckZ + 0.018 * S);
  spoutMesh.rotation.x = 0.62;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const nozzleTip = makeMesh('sink_faucet_nozzle', new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.018 * S, 10), matSteel);
  nozzleTip.position.set(0, L.rimY + 0.094 * S, deckZ + 0.068 * S);
  nozzleTip.rotation.x = 0.85;
  animGroup.add(nozzleTip);

  const valveBaseGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.025 * S, 0.022 * S], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 12);
  const valveCapGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.015 * S, 0.014 * S], [0.008 * S, 0.018 * S], [0, 0.018 * S]], 12);
  for (const [vTag, vx, ringMat] of [['hot', -0.105 * S, matHot], ['cold', 0.105 * S, matCold]]) {
    const vBase = markNamedPart(makeMesh(`sink_valve_${vTag}`, valveBaseGeo, matHardware));
    vBase.position.set(vx, L.rimY + 0.030 * S, deckZ + 0.008 * S);
    const vCap = makeMesh(`sink_valve_btn_${vTag}`, valveCapGeo, matSteel);
    vCap.position.set(vx, L.rimY + 0.052 * S, deckZ + 0.008 * S);
    const vRing = makeMesh(`sink_valve_ring_${vTag}`, new THREE.TorusGeometry(0.019 * S, 0.0042 * S, 6, 12), ringMat);
    vRing.rotation.x = Math.PI * 0.5;
    vRing.position.set(vx, L.rimY + 0.053 * S, deckZ + 0.008 * S);
    animGroup.add(vBase, vCap, vRing);
  }
  valveBaseGeo.dispose();
  valveCapGeo.dispose();

  const ledBezel = makeMesh('sink_sensor_bezel', makeRoundedBox(0.044 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matHardware);
  ledBezel.position.set(0, L.rimY + 0.036 * S, deckZ - 0.016 * S);
  const ledCore = markNamedPart(makeMesh('sink_status_led', makeRoundedBox(0.026 * S, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false));
  ledCore.position.set(0, L.rimY + 0.042 * S, deckZ - 0.012 * S);
  animGroup.add(ledBezel, ledCore);

  // 7. Structure Knob: Integral Steel Mirror Backsplash + Overhead Lamp + Cell Accessories
  if (hasMirrorBacksplash) {
    const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW, L.backsplashH, L.backsplashD, 0.012 * S, 2, L.smoothness));
    const backPanel = markNamedPart(makeMesh('sink_backsplash_panel', backPanelGeo, matSteel));
    backPanel.position.set(0, L.rimY + L.backsplashH * 0.5 - 0.008 * S, L.backZ + L.backsplashD * 0.5);
    animGroup.add(backPanel);
    backPanelGeo.dispose();

    const mirrorW = L.sinkW * 0.66;
    const mirrorH = L.backsplashH * 0.58;
    const mirrorY = L.rimY + L.backsplashH * 0.52;
    const mirrorFrameGeo = makeRecessedPanel(mirrorW, mirrorH, 0.022 * S, 0.024 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
    const mirrorFrame = markNamedPart(makeMesh('sink_mirror_frame', mirrorFrameGeo, matHardware));
    mirrorFrame.position.set(0, mirrorY, L.backZ + L.backsplashD + 0.006 * S);
    animGroup.add(mirrorFrame);
    mirrorFrameGeo.dispose();

    const mirrorPlateGeo = makeRoundedBox(mirrorW - 0.048 * S, mirrorH - 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const mirrorPlate = markNamedPart(makeMesh('sink_steel_mirror', mirrorPlateGeo, matMirror));
    mirrorPlate.position.set(0, mirrorY, L.backZ + L.backsplashD + 0.011 * S);
    animGroup.add(mirrorPlate);
    mirrorPlateGeo.dispose();

    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(mirrorW * 0.86, 0.044 * S, 0.072 * S, 0.010 * S, 2, L.smoothness));
    const lampHood = markNamedPart(makeMesh('sink_overhead_lamp_hood', lampHoodGeo, matChassis));
    lampHood.position.set(0, L.rimY + L.backsplashH - 0.036 * S, L.backZ + L.backsplashD + 0.028 * S);
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampStrip = makeMesh('sink_overhead_lamp_glow', makeRoundedBox(mirrorW * 0.72, 0.014 * S, 0.036 * S, 0.004 * S, 1, 2.4), matGlow, false);
    lampStrip.position.set(0, L.rimY + L.backsplashH - 0.056 * S, L.backZ + L.backsplashD + 0.032 * S);
    animGroup.add(lampStrip);

    // Recessed Soap Bar on Left Deck + Metal Prison Mug on Right Deck
    const soapTray = makeMesh('sink_soap_tray', makeRoundedBox(0.11 * S, 0.012 * S, 0.076 * S, 0.005 * S, 1, 2.4), matHardware);
    soapTray.position.set(-L.sinkW * 0.34, L.rimY + 0.034 * S, deckZ + 0.006 * S);
    const soapBar = markNamedPart(makeMesh('sink_soap_bar', makeRoundedBox(0.082 * S, 0.024 * S, 0.052 * S, 0.010 * S, 2, 2.2), matSoap));
    soapBar.position.set(-L.sinkW * 0.34, L.rimY + 0.048 * S, deckZ + 0.006 * S);
    soapBar.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(soapTray, soapBar);

    const mugGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.035 * S, 0.082 * S], [0.030 * S, 0.084 * S], [0.028 * S, 0.010 * S], [0, 0.010 * S]
    ], 14);
    const mugMesh = markNamedPart(makeMesh('sink_metal_mug', mugGeo, matSteel));
    mugMesh.position.set(L.sinkW * 0.34, L.rimY + 0.032 * S, deckZ + 0.008 * S);
    const mugHandle = makeMesh('sink_mug_handle', new THREE.TorusGeometry(0.022 * S, 0.005 * S, 6, 12, Math.PI), matSteel);
    mugHandle.rotation.z = -Math.PI * 0.5;
    mugHandle.position.set(L.sinkW * 0.34 + 0.032 * S, L.rimY + 0.072 * S, deckZ + 0.008 * S);
    animGroup.add(mugMesh, mugHandle);
    mugGeo.dispose();

    // Anti-Ligature Side Towel Hook on +X Flank
    const hookBase = makeMesh('sink_towel_hook_base', makeRoundedBox(0.016 * S, 0.072 * S, 0.054 * S, 0.005 * S, 1, 2.5), matHardware);
    hookBase.position.set(L.sinkW * 0.5 + 0.004 * S, L.rimY - 0.068 * S, 0);
    const hookPeg = makeMesh('sink_towel_hook_peg', new THREE.CylinderGeometry(0.009 * S, 0.012 * S, 0.046 * S, 8), matSteel);
    hookPeg.rotation.z = -Math.PI * 0.42;
    hookPeg.position.set(L.sinkW * 0.5 + 0.026 * S, L.rimY - 0.062 * S, 0);
    animGroup.add(hookBase, hookPeg);
  } else {
    const lowCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW, 0.085 * S, L.backsplashD, 0.010 * S, 2, L.smoothness));
    const lowCurb = markNamedPart(makeMesh('sink_low_splash_curb', lowCurbGeo, matSteel));
    lowCurb.position.set(0, L.rimY + 0.038 * S, L.backZ + L.backsplashD * 0.5);
    animGroup.add(lowCurb);
    lowCurbGeo.dispose();
  }

  // 8. Back 3/4 Polish: Rear Wall-Mounting Cleat & Plumbing Rough-In Stub-Outs
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sinkW * 0.86, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const rearCleat = markNamedPart(makeMesh('sink_rear_wall_cleat', cleatGeo, matHardware));
  rearCleat.position.set(0, L.rimY - 0.072 * S, L.backZ - 0.006 * S);
  animGroup.add(rearCleat);
  cleatGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.62, 0.020 * S, 0.024 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('sink_rear_service_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.plinthH + L.pedH * 0.48, L.backZ - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const stubFlangeGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.042 * S, 0.012 * S], [0.024 * S, 0.016 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]], 12);
  const drainStub = markNamedPart(makeMesh('sink_rear_drain_stub', stubFlangeGeo, matPipe));
  drainStub.rotation.x = -Math.PI * 0.5;
  drainStub.position.set(0, L.plinthH + L.pedH * 0.44, L.backZ - 0.006 * S);
  animGroup.add(drainStub);
  stubFlangeGeo.dispose();

  const supplyStubGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.036 * S, 8);
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const stub = makeMesh(`sink_rear_supply_stub_${sTag}`, supplyStubGeo, matHardware);
    stub.rotation.x = Math.PI * 0.5;
    stub.position.set(sx * (L.pedW * 0.24), L.plinthH + L.pedH * 0.38, L.backZ - 0.018 * S);
    animGroup.add(stub);
  }
  supplyStubGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.rimY, 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthH + 0.14 * S, L.pedCenterZ + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('pipe_port', animGroup, [0, L.plinthH + L.pedH * 0.44, L.backZ - 0.046 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_prison_sink_main',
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