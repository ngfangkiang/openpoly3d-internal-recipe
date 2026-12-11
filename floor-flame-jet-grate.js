// Asset: floor_flame_jet_grate | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Recessed stone/iron floor plinth with internal brass flame-jet manifold,
// hinged forged-iron bar grate lid (lid_pivot), pilot embers, and optional hazard guard assembly.

export const meta = {
  id: 'floor_flame_jet_grate',
  name: 'Floor Flame Jet Grate',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hazard_emitter', 'customizable_colorway'],
  sceneTags: ['trap', 'flame', 'grate', 'dungeon', 'hazard', 'trigger', 'fire'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed combustion chamber for flame jet VFX or glowing ember cores',
    top_stack: 'Top center of hinged grate lid for hazard status VFX or small prop placement',
    slot_1: 'Front-left brass jet nozzle emitter port for flame VFX',
    slot_2: 'Front-right brass jet nozzle emitter port for flame VFX',
    slot_3: 'Rear-center gas manifold port for pipe or trigger linkage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'arcane_basalt', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.36,
      step: 0.04
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasGuardAssembly: {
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
      label: 'Forged Iron Flame Grate',
      values: { colorway: 'forged_iron', accentColor: '', grateWidth: 1.04, barCount: 5, hasGuardAssembly: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Alley Vent',
      values: { colorway: 'industrial_hazard', accentColor: '', grateWidth: 0.80, barCount: 3, hasGuardAssembly: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Furnace Pit Grate',
      values: { colorway: 'arcane_basalt', accentColor: '', grateWidth: 1.36, barCount: 7, hasGuardAssembly: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Primed Ember Trap',
      values: { colorway: 'forged_iron', accentColor: '#FF5E1A', grateWidth: 1.08, barCount: 5, hasGuardAssembly: true, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Service Hatch Grate',
      values: { colorway: 'industrial_hazard', accentColor: '#00E5FF', grateWidth: 1.24, barCount: 6, hasGuardAssembly: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'wall_flame_nozzle',
    'dungeon_pressure_plate',
    'iron_lever_switch',
    'floor_spike_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'arcane_basalt', 'industrial_hazard'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateWidth = clamp(options.grateWidth, 0.80, 1.36, 1.04);
  const barCount = clampInt(options.barCount, 3, 7, 5);
  const hasGuardAssembly = options.hasGuardAssembly !== undefined ? Boolean(options.hasGuardAssembly) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, grateWidth, barCount, hasGuardAssembly, openAmount, nightMode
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
    forged_iron:       { stone: '#68707C', iron: '#3A414A', brass: '#D4A24C', hazard: '#B84A27', soot: '#252930', ember: '#FF7A1A', decalBg: '#2F343D', decalFg: '#F0A830' },
    arcane_basalt:     { stone: '#4F5566', iron: '#2F3644', brass: '#C79B52', hazard: '#6D3FA8', soot: '#1E212B', ember: '#FF3B6B', decalBg: '#242235', decalFg: '#00E5FF' },
    industrial_hazard: { stone: '#767D85', iron: '#353B42', brass: '#CFA044', hazard: '#E0A82E', soot: '#262A2F', ember: '#FF9E2C', decalBg: '#262A2F', decalFg: '#F2C037' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const smoothVal = roleProfile.smoothness || 2.45;
  const apronH = 0.042;
  const plinthH = 0.145;
  const plinthW = grateWidth;
  const plinthD = grateWidth;
  const apronW = plinthW + 0.072;
  const apronD = plinthD + 0.072;
  const frameBorder = 0.115;
  const pitDepth = 0.105;
  const pitInnerW = plinthW - frameBorder * 2;
  const pitInnerD = plinthD - frameBorder * 2;
  const pitFloorY = apronH + plinthH - pitDepth;
  const lidW = pitInnerW + 0.064;
  const lidD = pitInnerD + 0.064;
  const lidThick = 0.032;
  const railW = 0.048;
  const lidHingeY = apronH + plinthH + 0.008;
  const lidHingeZ = -lidD * 0.5;
  const nozzleH = 0.064;
  const nozzleTopY = pitFloorY + 0.014 + nozzleH;
  const nozzleSpanX = pitInnerW * 0.27;
  const nozzleRowZ = pitInnerD * 0.24;
  const rNozzle = 0.032;
  const rBolt = 0.012;
  const rGauge = 0.056;
  const rWheel = 0.068;
  const rRing = 0.042;

  const L = strictLayout({
    smoothVal, apronH, plinthH, plinthW, plinthD, apronW, apronD,
    frameBorder, pitDepth, pitInnerW, pitInnerD, pitFloorY,
    lidW, lidD, lidThick, railW, lidHingeY, lidHingeZ,
    nozzleH, nozzleTopY, nozzleSpanX, nozzleRowZ,
    rNozzle, rBolt, rGauge, rWheel, rRing, barCount, hasGuardAssembly
  });

  const matStone = makeMat('mat_grate_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_grate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_grate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matHazard = makeMat('mat_grate_hazard', 'secondary_trim', {
    color: pal.hazard, roughness: 0.48, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines'
  });
  const matSoot = makeMat('mat_grate_soot', 'primary_surface', {
    color: pal.soot, roughness: 0.92, metalness: 0.02
  });
  const matEmissive = makeMat('mat_flame_core', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.24,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_grate_stone) matByName.mat_grate_stone.color.set(p.stone);
    if (matByName.mat_grate_iron) matByName.mat_grate_iron.color.set(p.iron);
    if (matByName.mat_grate_brass) matByName.mat_grate_brass.color.set(p.brass);
    if (matByName.mat_grate_hazard) matByName.mat_grate_hazard.color.set(p.hazard);
    if (matByName.mat_grate_soot) matByName.mat_grate_soot.color.set(p.soot);
    if (matByName.mat_flame_core) {
      matByName.mat_flame_core.color.set(eHex);
      setDayEmissive(matByName.mat_flame_core, eHex, 0.24);
      setNightEmissive(matByName.mat_flame_core, eHex, 1.45);
    }
  });

  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW, L.apronH, L.apronD, 0.014, 2, L.smoothVal, 0.95));
  const apronMesh = markNamedPart(makeMesh('grate_foundation_apron', apronGeo, matStone));
  apronMesh.position.set(0, L.apronH * 0.5, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, L.frameBorder, L.pitDepth, 0.016, { upAxis: '+y' });
  const plinthMesh = markNamedPart(makeMesh('grate_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.apronH + L.plinthH * 0.5 - 0.004, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pitFloorGeo = makeRoundedBox(L.pitInnerW - 0.024, 0.016, L.pitInnerD - 0.024, 0.006, 1, 2.8);
  const pitFloor = markNamedPart(makeMesh('burner_floor_plate', pitFloorGeo, matSoot));
  pitFloor.position.set(0, L.pitFloorY + 0.006, 0);
  animGroup.add(pitFloor);
  pitFloorGeo.dispose();

  const emberBedGeo = makeRoundedBox(L.pitInnerW * 0.34, 0.012, L.pitInnerD * 0.34, 0.005, 1, 2.6);
  const emberBed = markNamedPart(makeMesh('ember_core_bed', emberBedGeo, matEmissive, false));
  emberBed.position.set(0, L.pitFloorY + 0.014, 0);
  animGroup.add(emberBed);
  emberBedGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, 0], [0.072, 0], [0.068, 0.018], [0.052, 0.030], [0.044, 0.042], [0, 0.042]
  ], 12);
  const burnerHub = markNamedPart(makeMesh('burner_hub_core', hubGeo, matIron));
  burnerHub.position.set(0, L.pitFloorY + 0.012, 0);
  animGroup.add(burnerHub);
  hubGeo.dispose();

  const pipeY = L.pitFloorY + 0.028;
  for (const [idx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `manifold_rail_${idx + 1}`,
      [sx * L.nozzleSpanX, pipeY, -L.nozzleRowZ - 0.06],
      [sx * L.nozzleSpanX, pipeY, L.nozzleRowZ + 0.06],
      0.016,
      matBrass,
      { embed: 0.012, radialSeg: 8, parent: animGroup }
    );
  }
  makeStrutBetween(
    'manifold_crossbar',
    [-L.nozzleSpanX, pipeY, 0],
    [L.nozzleSpanX, pipeY, 0],
    0.015,
    matBrass,
    { embed: 0.014, radialSeg: 8, parent: animGroup }
  );

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rNozzle * 1.15, 0], [L.rNozzle * 1.12, 0.014],
    [L.rNozzle * 0.68, 0.024], [L.rNozzle * 0.64, 0.044],
    [L.rNozzle * 0.92, 0.056], [L.rNozzle * 0.72, L.nozzleH], [0, L.nozzleH]
  ], 10));
  const pilotGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013, 0)));
  let nozzleIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 0, 1]) {
      nozzleIdx += 1;
      const nx = sx * L.nozzleSpanX;
      const nz = sz * L.nozzleRowZ;
      const nozzle = makeMesh(`flame_nozzle_${nozzleIdx}`, nozzleGeo, matBrass);
      nozzle.position.set(nx, L.pitFloorY + 0.014, nz);
      animGroup.add(nozzle);

      const pilot = makeMesh(`pilot_flame_tip_${nozzleIdx}`, pilotGeo, matEmissive, false);
      pilot.position.set(nx, L.nozzleTopY + 0.004, nz);
      pilot.rotation.set(0.25 * nozzleIdx, 0.5 * nozzleIdx, 0);
      animGroup.add(pilot);
    }
  }
  nozzleGeo.dispose();
  pilotGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.054, 0], [0.052, 0.018], [0.036, 0.036], [0, 0.036]
  ], 10);
  const rearPort = markNamedPart(makeMesh('rear_manifold_port', collarGeo, matBrass));
  rearPort.rotation.x = -Math.PI * 0.5;
  rearPort.position.set(0, L.apronH + L.plinthH * 0.48, -L.plinthD * 0.5 + 0.006);
  animGroup.add(rearPort);
  collarGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const [bIdx, bx] of [-L.plinthW * 0.36, L.plinthW * 0.36].entries()) {
    for (const [sIdx, sz] of [-1, 1].entries()) {
      const bolt = makeMesh(`plinth_rim_bolt_${bIdx + 1}_${sIdx + 1}`, boltGeo, matBrass);
      bolt.position.set(bx, L.apronH + L.plinthH - 0.002, sz * (L.plinthD * 0.5 - L.frameBorder * 0.45));
      animGroup.add(bolt);
    }
  }

  const matStencilDecal = makeCanvasDecal('mat_grate_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.decalFg;
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.45, 0);
      ctx2d.lineTo(x + h * 0.45, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(34, 10, w - 68, h - 20);
    ctx2d.strokeStyle = pal.decalFg;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(36, 12, w - 72, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAME JET', w * 0.5, h * 0.5 + 1, w - 88);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.14 });
  mountSurfaceDecal('grate_front_stencil', plinthMesh, matStencilDecal, [L.plinthW * 0.42, L.plinthH * 0.48], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const railFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.railW, 0.008, 2, L.smoothVal));
  const railFront = markNamedPart(makeMesh('lid_frame_front', railFBGeo, matIron));
  railFront.position.set(0, L.lidThick * 0.5, L.lidD - L.railW * 0.5);
  lidOffset.add(railFront);
  const railBack = markNamedPart(makeMesh('lid_frame_back', railFBGeo, matIron));
  railBack.position.set(0, L.lidThick * 0.5, L.railW * 0.5);
  lidOffset.add(railBack);
  railFBGeo.dispose();

  const sideSpanD = L.lidD - L.railW * 2;
  const railLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.lidThick - 0.004, sideSpanD + 0.008, 0.007, 2, L.smoothVal));
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const sideRail = markNamedPart(makeMesh(`lid_frame_${sideIdx === 0 ? 'r' : 'l'}`, railLRGeo, matIron));
    sideRail.position.set(sx * (L.lidW * 0.5 - L.railW * 0.5), L.lidThick * 0.5, L.lidD * 0.5);
    lidOffset.add(sideRail);
  }
  railLRGeo.dispose();

  const barSpanD = L.lidD - L.railW * 1.6;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.lidThick * 0.82, barSpanD, 0.005, 1, 2.8));
  const usableW = L.lidW - L.railW * 2.4;
  for (let i = 0; i < L.barCount; i++) {
    const t = L.barCount === 1 ? 0.5 : i / (L.barCount - 1);
    const bx = -usableW * 0.5 + t * usableW;
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, L.lidThick * 0.52, L.lidD * 0.5);
    lidOffset.add(bar);
  }
  barGeo.dispose();

  const tieSpanW = L.lidW - L.railW * 1.6;
  const tieGeo = bakeConvexEdgeHighlight(makeRoundedBox(tieSpanW, 0.012, 0.018, 0.004, 1, 2.8));
  for (const [tIdx, tz] of [L.lidD * 0.32, L.lidD * 0.68].entries()) {
    const tie = makeMesh(`grate_crossbar_${tIdx + 1}`, tieGeo, matBrass);
    tie.position.set(0, L.lidThick * 0.22, tz);
    lidOffset.add(tie);
  }
  tieGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044], [0.022, -0.044], [0.024, -0.036], [0.024, 0.036], [0.022, 0.044], [0, 0.044]
  ], 10));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.012, 0.095, 0.004, 1, 2.8));
  for (const [hIdx, hx] of [-L.lidW * 0.30, L.lidW * 0.30].entries()) {
    const knuckle = makeMesh(`hinge_knuckle_${hIdx === 0 ? 'r' : 'l'}`, hingeKnuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY + 0.006, L.lidHingeZ);
    animGroup.add(knuckle);

    const strap = makeMesh(`hinge_strap_${hIdx === 0 ? 'r' : 'l'}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.lidThick + 0.004, 0.042);
    lidOffset.add(strap);
  }
  hingeKnuckleGeo.dispose();
  hingeStrapGeo.dispose();

  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.072, 0.026], [0.072, 0.026], [0.056, -0.030], [0, -0.042], [-0.056, -0.030]],
    0.018, 0.005, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('grate_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(0, L.lidThick + 0.006, L.lidD - 0.026);
  lidOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020, 0)));
  const statusGem = markNamedPart(makeMesh('trigger_status_gem', statusGemGeo, matEmissive, false));
  statusGem.position.set(0, L.lidThick + 0.022, L.lidD - 0.024);
  lidOffset.add(statusGem);
  statusGemGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(L.rRing, 0.009, 8, 14);
  const pullRing = markNamedPart(makeMesh('grate_pull_ring', pullRingGeo, matIron));
  pullRing.rotation.x = Math.PI * 0.5;
  pullRing.position.set(0, L.lidThick * 0.5, L.lidD + L.rRing * 0.65);
  lidOffset.add(pullRing);
  pullRingGeo.dispose();

  if (L.hasGuardAssembly) {
    const clampPts = [
      [-0.068, -0.068], [0.068, -0.068], [0.068, -0.016],
      [-0.016, -0.016], [-0.016, 0.068], [-0.068, 0.068]
    ];
    const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.038, 0.008, {
      axis: 'y', cornerRadius: 0.010, bevelSegments: 1
    }));
    const cornerSigns = [
      [-1, -1, 0],
      [1, -1, -Math.PI * 0.5],
      [1, 1, Math.PI],
      [-1, 1, Math.PI * 0.5]
    ];
    for (const [cIdx, [sx, sz, rotY]] of cornerSigns.entries()) {
      const cMesh = makeMesh(`corner_guard_clamp_${cIdx + 1}`, clampGeo, matHazard);
      cMesh.rotation.y = rotY;
      cMesh.position.set(sx * (L.plinthW * 0.5 - 0.044), L.apronH + L.plinthH + 0.010, sz * (L.plinthD * 0.5 - 0.044));
      animGroup.add(cMesh);

      const cBolt = makeMesh(`corner_guard_bolt_${cIdx + 1}`, boltGeo, matBrass);
      cBolt.position.set(sx * (L.plinthW * 0.5 - 0.056), L.apronH + L.plinthH + 0.032, sz * (L.plinthD * 0.5 - 0.056));
      animGroup.add(cBolt);
    }
    clampGeo.dispose();

    const pipeStartX = -L.plinthW * 0.5 + 0.018;
    const pipeOutX = -L.plinthW * 0.5 - 0.115;
    const intakePts = [
      [pipeStartX, L.apronH + L.plinthH * 0.52, -0.08],
      [pipeOutX + 0.03, L.apronH + L.plinthH * 0.52, -0.08],
      [pipeOutX, L.apronH + L.plinthH * 0.58, -0.08],
      [pipeOutX, L.apronH + L.plinthH + 0.06, -0.08]
    ];
    const intakeGeo = makeTaperedTube(intakePts, [0.028, 0.026, 0.024, 0.022], 14, 10, { capEnds: true });
    const intakePipe = markNamedPart(makeMesh('side_intake_pipe', intakeGeo, matBrass));
    animGroup.add(intakePipe);
    intakeGeo.dispose();

    const wheelY = L.apronH + L.plinthH + 0.082;
    const wheelRim = markNamedPart(makeMesh('valve_handwheel', new THREE.TorusGeometry(L.rWheel, 0.011, 8, 16), matHazard));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.set(pipeOutX, wheelY, -0.08);
    animGroup.add(wheelRim);

    makeStrutBetween('valve_spoke_1', [pipeOutX - L.rWheel, wheelY, -0.08], [pipeOutX + L.rWheel, wheelY, -0.08], 0.008, matIron, { embed: 0.006, radialSeg: 6, parent: animGroup });
    makeStrutBetween('valve_spoke_2', [pipeOutX, wheelY, -0.08 - L.rWheel], [pipeOutX, wheelY, -0.08 + L.rWheel], 0.008, matIron, { embed: 0.006, radialSeg: 6, parent: animGroup });
    makeStrutBetween('valve_stem', [pipeOutX, L.apronH + L.plinthH + 0.04, -0.08], [pipeOutX, wheelY + 0.008, -0.08], 0.014, matBrass, { embed: 0.008, radialSeg: 8, parent: animGroup });

    const gaugeZ = 0.14;
    const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rGauge * 0.55, 0], [L.rGauge * 0.55, 0.026],
      [L.rGauge, 0.036], [L.rGauge, 0.068], [L.rGauge * 0.90, 0.074], [0, 0.074]
    ], 14));
    const gaugeMesh = markNamedPart(makeMesh('pressure_gauge_body', gaugeBodyGeo, matIron));
    gaugeMesh.position.set(pipeOutX + 0.036, L.apronH + L.plinthH * 0.56, gaugeZ);
    animGroup.add(gaugeMesh);
    gaugeBodyGeo.dispose();

    makeStrutBetween('gauge_feed_pipe', [pipeStartX, L.apronH + L.plinthH * 0.56, gaugeZ], [pipeOutX + 0.036, L.apronH + L.plinthH * 0.56, gaugeZ], 0.014, matBrass, { embed: 0.012, radialSeg: 8, parent: animGroup });

    const matGaugeDecal = makeCanvasDecal('mat_pressure_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 8;
      ctx2d.stroke();
      ctx2d.strokeStyle = '#D93829';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.34, -Math.PI * 0.25, Math.PI * 0.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1E2229';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + w * 0.26, cy - h * 0.16);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { size: 128, clipCircle: true, roughness: 0.18, metalness: 0.10 });
    mountSurfaceDecal('pressure_gauge_dial', gaugeMesh, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.004,
      parent: animGroup
    });

    const relayX = L.plinthW * 0.5 + 0.036;
    const relayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.086, 0.165, 0.012, 2, L.smoothVal));
    const relayBox = markNamedPart(makeMesh('ignition_relay_box', relayGeo, matIron));
    relayBox.position.set(relayX, L.apronH + L.plinthH * 0.52, 0.04);
    animGroup.add(relayBox);
    relayGeo.dispose();

    const finGeo = makeRoundedBox(0.014, 0.062, 0.135, 0.004, 1, 2.8);
    for (const [fIdx, fx] of [relayX + 0.044, relayX + 0.056].entries()) {
      const fin = makeMesh(`relay_cooling_fin_${fIdx + 1}`, finGeo, matBrass);
      fin.position.set(fx, L.apronH + L.plinthH * 0.52, 0.04);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const relayLed = makeMesh('relay_status_led', new THREE.SphereGeometry(0.014, 8, 6), matEmissive, false);
    relayLed.position.set(relayX + 0.010, L.apronH + L.plinthH * 0.52 + 0.044, 0.04);
    animGroup.add(relayLed);
  }
  boltGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.045, 0], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.nozzleSpanX, L.nozzleTopY, L.nozzleRowZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.nozzleSpanX, L.nozzleTopY, L.nozzleRowZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('slot_3', animGroup, [0, L.apronH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.012], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_grate_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_grate_lid',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}