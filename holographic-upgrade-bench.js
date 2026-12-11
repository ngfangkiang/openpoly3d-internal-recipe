// Asset: holographic_upgrade_bench | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Interactive sci-fi holographic upgrade workbench with hinged overhead scanner hood,
// sliding diagnostic tool drawer, rotating floating holo-core, and toggleable calibration arm.

export const meta = {
  id: 'holographic_upgrade_bench',
  name: 'Holographic Upgrade Bench',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'crafting_station',
    'openable_container',
    'customizable_colorway'
  ],
  sceneTags: ['scifi', 'crafting', 'upgrade', 'workbench', 'hologram', 'terminal', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center holographic emitter pad for placing weapons, tools, or gear to upgrade',
    top_stack: 'Upper deck of the hinged overhead scanner hood for small sensor modules or beacons',
    slot_1: 'Left benchtop diagnostic dock for upgrade chips, cartridges, or hand tools',
    slot_2: 'Right benchtop power dock for energy cells or status modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_foundry',
      options: ['cobalt_foundry', 'amber_industrial', 'obsidian_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    benchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasCalibrationArm: {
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
      label: 'Cobalt Foundry Bench',
      values: {
        colorway: 'cobalt_foundry',
        accentColor: '',
        benchWidth: 1.45,
        hasCalibrationArm: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Field Unit',
      values: {
        colorway: 'obsidian_lab',
        accentColor: '',
        benchWidth: 1.10,
        hasCalibrationArm: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Industrial Forge',
      values: {
        colorway: 'amber_industrial',
        accentColor: '',
        benchWidth: 1.85,
        hasCalibrationArm: true,
        openAmount: 0.6,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Ops Holo-Bay',
      values: {
        colorway: 'obsidian_lab',
        accentColor: '#00E5FF',
        benchWidth: 1.50,
        hasCalibrationArm: true,
        openAmount: 0.4,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Maintenance Rig',
      values: {
        colorway: 'amber_industrial',
        accentColor: '#FF9E2C',
        benchWidth: 1.30,
        hasCalibrationArm: false,
        openAmount: 0.8,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'plasma_energy_cell',
    'holographic_blueprint_chip',
    'precision_laser_wrench',
    'modular_tool_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_foundry', 'amber_industrial', 'obsidian_lab'], 'cobalt_foundry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const benchWidth = clamp(options.benchWidth, 1.10, 1.85, 1.45);
  const hasCalibrationArm = options.hasCalibrationArm !== undefined ? Boolean(options.hasCalibrationArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, benchWidth, hasCalibrationArm, openAmount, nightMode, scale: scaleVal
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
    cobalt_foundry:   { primary: '#3A5A8C', chassis: '#3C4450', trim: '#B8C4D0', brass: '#D4A24C', rubber: '#262B33', holo: '#00E5FF', glass: '#8FD3F4' },
    amber_industrial: { primary: '#C8782B', chassis: '#42474F', trim: '#A6B1BD', brass: '#E2B04A', rubber: '#282B30', holo: '#FF9E2C', glass: '#B5DFEE' },
    obsidian_lab:     { primary: '#4D5868', chassis: '#2D333D', trim: '#C4D0DC', brass: '#7E8D9E', rubber: '#1F242B', holo: '#38F2C6', glass: '#9CE4FA' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_foundry;
  const holoHex = resolveHex(accentColor, pal.holo);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const benchW = benchWidth * S;
  const benchD = 0.78 * S;
  const footH = 0.044 * S;
  const legH = 0.70 * S;
  const deckH = 0.13 * S;
  const deckBotY = footH + legH;
  const deckTopY = deckBotY + deckH;
  const legW = 0.19 * S;
  const legSpanX = benchW * 0.5 - legW * 0.5 - 0.055 * S;
  const drawerW = Math.max(0.36 * S, benchW - legW * 2 - 0.24 * S);
  const drawerH = 0.14 * S;
  const drawerD = 0.42 * S;
  const drawerY = deckBotY - drawerH * 0.5 - 0.015 * S;
  const hoodW = benchW * 0.56;
  const hoodD = 0.44 * S;
  const riserH = 0.44 * S;
  const lidHingeY = deckTopY + riserH;
  const lidHingeZ = -benchD * 0.38;
  const coreY = deckTopY + 0.23 * S;
  const rEmitter = Math.min(0.24 * S, benchW * 0.17);
  const rHolo = rEmitter * 0.66;

  const L = strictLayout({
    S, smooth, benchW, benchD, footH, legH, deckH, deckBotY, deckTopY,
    legW, legSpanX, drawerW, drawerH, drawerD, drawerY,
    hoodW, hoodD, riserH, lidHingeY, lidHingeZ, coreY, rEmitter, rHolo
  });

  const matPrimary = makeMat('mat_bench_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.32, weathering: 'subtle'
  });
  const matChassis = makeMat('mat_bench_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.58, metalness: 0.22,
    microTexture: true, microKind: 'metal', normalScale: 0.25, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bench_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bench_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bench_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber', normalScale: 0.4
  });
  const matGlass = makeMat('mat_bench_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 6
  });
  const matHoloCore = makeMat('mat_holo_core', 'emissive_core', {
    color: holoHex, roughness: 0.12, metalness: 0.10,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.55 : 0.62,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.62,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHoloField = makeMat('mat_holo_field', 'emissive_core', {
    color: holoHex, roughness: 0.14, metalness: 0.05,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 8,
    emissive: holoHex, emissiveIntensity: nightMode ? 1.25 : 0.45,
    dayEmissive: holoHex, dayEmissiveIntensity: 0.45,
    nightEmissive: holoHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_foundry;
    const hHex = rHex(applied.accentColor, p.holo);
    if (matByName.mat_bench_primary) matByName.mat_bench_primary.color.set(p.primary);
    if (matByName.mat_bench_chassis) matByName.mat_bench_chassis.color.set(p.chassis);
    if (matByName.mat_bench_steel) matByName.mat_bench_steel.color.set(p.trim);
    if (matByName.mat_bench_brass) matByName.mat_bench_brass.color.set(p.brass);
    if (matByName.mat_bench_rubber) matByName.mat_bench_rubber.color.set(p.rubber);
    if (matByName.mat_bench_glass) matByName.mat_bench_glass.color.set(p.glass);
    if (matByName.mat_holo_core) {
      matByName.mat_holo_core.color.set(hHex);
      setDayEmissive(matByName.mat_holo_core, hHex, 0.62);
      setNightEmissive(matByName.mat_holo_core, hHex, 1.55);
    }
    if (matByName.mat_holo_field) {
      matByName.mat_holo_field.color.set(hHex);
      setDayEmissive(matByName.mat_holo_field, hHex, 0.45);
      setNightEmissive(matByName.mat_holo_field, hHex, 1.25);
    }
  });

  // ---- Primary Massing: Stabilizer Feet, Twin Pedestals & Lower Power Manifold ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.055 * S, L.footH, L.benchD * 0.88, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.02 * S, L.benchD * 0.74, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 0.92 }));
  const sideArmorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.legH * 0.68, L.benchD * 0.56, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.014 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const foot = makeMesh(`bench_foot_${tag}`, footGeo, matRubber);
    foot.position.set(sx * L.legSpanX, L.footH * 0.5, 0);
    animGroup.add(foot);

    const leg = markNamedPart(makeMesh(`bench_pedestal_${tag}`, legGeo, matChassis));
    leg.position.set(sx * L.legSpanX, L.footH + L.legH * 0.5, 0);
    animGroup.add(leg);

    const armor = makeMesh(`bench_leg_armor_${tag}`, sideArmorGeo, matPrimary);
    armor.position.set(sx * (L.legSpanX + L.legW * 0.5 + 0.008 * S), L.footH + L.legH * 0.48, 0);
    animGroup.add(armor);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bench_leg_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(sx * (L.legSpanX + L.legW * 0.5 + 0.024 * S), L.footH + L.legH * 0.72, sz * L.benchD * 0.20);
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); legGeo.dispose(); sideArmorGeo.dispose(); boltGeo.dispose();

  const lowerSpanW = L.legSpanX * 2 - L.legW * 0.85;
  const manifoldH = 0.24 * S;
  const manifoldD = L.benchD * 0.54;
  const manifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowerSpanW, manifoldH, manifoldD, 0.018 * S, { segments: 2, smoothness: L.smooth }));
  const manifoldMesh = markNamedPart(makeMesh('power_manifold_bay', manifoldGeo, matChassis));
  manifoldMesh.position.set(0, L.footH + 0.18 * S, -0.05 * S);
  animGroup.add(manifoldMesh);
  manifoldGeo.dispose();

  const finGeo = makeRoundedBox(lowerSpanW * 0.72, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`rear_cooling_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(0, L.footH + 0.11 * S + i * 0.044 * S, -0.05 * S - manifoldD * 0.5 - 0.010 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, -0.095 * S], [0.048 * S, -0.095 * S], [0.056 * S, -0.072 * S],
    [0.056 * S, 0.072 * S], [0.048 * S, 0.095 * S], [0, 0.095 * S]
  ], lodSeg(14, 10));
  const coreBandGeo = new THREE.CylinderGeometry(0.059 * S, 0.059 * S, 0.032 * S, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    const tx = sx * lowerSpanW * 0.26;
    const tank = makeMesh(`capacitor_cell_${sx > 0 ? 'l' : 'r'}`, tankGeo, matSteel);
    tank.position.set(tx, L.footH + 0.18 * S, -0.05 * S + manifoldD * 0.5 + 0.025 * S);
    animGroup.add(tank);

    const band = makeMesh(`capacitor_glow_${sx > 0 ? 'l' : 'r'}`, coreBandGeo, matHoloCore, false);
    band.position.set(tx, L.footH + 0.18 * S, -0.05 * S + manifoldD * 0.5 + 0.025 * S);
    animGroup.add(band);

    const cableGeo = makeTaperedTube([
      [tx, L.footH + 0.28 * S, -0.08 * S],
      [tx * 1.12, L.footH + 0.44 * S, -0.22 * S],
      [tx * 0.88, L.deckBotY + 0.03 * S, -0.14 * S]
    ], 0.018 * S, lodSeg(12, 8), lodSeg(8, 6));
    animGroup.add(makeMesh(`power_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber));
    cableGeo.dispose();
  }
  tankGeo.dispose(); coreBandGeo.dispose();

  // ---- Primary Massing: Workbench Deck & Recessed Upgrade Bay ----
  const deckGeo = makeRecessedPanel(L.benchW, L.deckH, L.benchD, 0.095 * S, 0.038 * S, 0.018 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('bench_main_deck', deckGeo, matPrimary));
  deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW + 0.024 * S, 0.042 * S, 0.034 * S, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  for (const sz of [-1, 1]) {
    const bumper = makeMesh(`deck_bumper_${sz > 0 ? 'front' : 'rear'}`, bumperGeo, matChassis);
    bumper.position.set(0, L.deckBotY + L.deckH * 0.44, sz * (L.benchD * 0.5 + 0.008 * S));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.046 * S, L.benchD * 0.84, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`deck_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matSteel);
    rail.position.set(sx * (L.benchW * 0.5 + 0.008 * S), L.deckBotY + L.deckH * 0.52, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  // ---- Recessed Front Diagnostic Tool Drawer (Prismatic Slide) ----
  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.056 * S, L.drawerH + 0.044 * S, L.drawerD + 0.03 * S, 0.028 * S, L.drawerD * 0.82, 0.012 * S, { upAxis: '+z' });
  const drawerBay = markNamedPart(makeMesh('drawer_housing_bay', drawerBayGeo, matChassis));
  drawerBay.position.set(0, L.drawerY, L.benchD * 0.5 - (L.drawerD + 0.03 * S) * 0.5 - 0.03 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.drawerY, L.benchD * 0.5 - 0.045 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, 0.24 * S] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * 0.24 * S] });

  const trayGeo = makeRecessedPanel(L.drawerW - 0.014 * S, L.drawerH - 0.016 * S, L.drawerD - 0.04 * S, 0.022 * S, L.drawerH * 0.64, 0.008 * S, { upAxis: '+y' });
  const trayMesh = makeMesh('drawer_tool_tray', trayGeo, matSteel);
  trayMesh.position.set(0, 0, -(L.drawerD - 0.04 * S) * 0.5 + 0.012 * S);
  drawerOffset.add(trayMesh);
  trayGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.028 * S, L.drawerH + 0.014 * S, 0.028 * S, 0.008 * S, { segments: 2, smoothness: L.smooth }));
  const drawerFace = makeMesh('drawer_front_face', faceGeo, matPrimary);
  drawerFace.position.set(0, 0, 0.016 * S);
  drawerOffset.add(drawerFace);
  faceGeo.dispose();

  const handleBar = makeStrutBetween('drawer_pull_handle', [-0.11 * S, 0, 0.044 * S], [0.11 * S, 0, 0.044 * S], 0.011 * S, matBrass, { embed: 0.004 * S, parent: drawerOffset });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`drawer_pull_post_${sx > 0 ? 'l' : 'r'}`, [sx * 0.095 * S, 0, 0.018 * S], [sx * 0.095 * S, 0, 0.044 * S], 0.010 * S, matBrass, { embed: 0.006 * S, parent: drawerOffset });
  }
  void handleBar;

  const chipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.018 * S, 0.095 * S, 0.004 * S, 1, 2.8));
  for (let i = 0; i < 3; i++) {
    const chip = makeMesh(`drawer_upgrade_chip_${i + 1}`, chipGeo, i === 1 ? matHoloCore : matBrass, i !== 1);
    chip.position.set((i - 1) * 0.092 * S, -0.012 * S, -0.14 * S);
    drawerOffset.add(chip);
  }
  chipGeo.dispose();

  // ---- Secondary Massing: Central Holographic Emitter Pad & Floating Holo-Core ----
  const emitterBaseY = L.deckTopY - 0.036 * S;
  const emitterRingGeo = makeLatheProfile([
    [0, 0], [L.rEmitter, 0], [L.rEmitter * 0.96, 0.026 * S],
    [L.rEmitter * 0.80, 0.042 * S], [L.rEmitter * 0.62, 0.042 * S],
    [L.rEmitter * 0.56, 0.020 * S], [0, 0.020 * S]
  ], lodSeg(24, 16));
  const emitterRing = markNamedPart(makeMesh('holo_emitter_pad', emitterRingGeo, matSteel));
  emitterRing.position.set(0, emitterBaseY, 0.02 * S);
  animGroup.add(emitterRing);
  emitterRingGeo.dispose();

  const emitterLens = makeMesh('holo_emitter_lens', new THREE.CylinderGeometry(L.rEmitter * 0.56, L.rEmitter * 0.58, 0.014 * S, lodSeg(20, 14)), matHoloCore, false);
  emitterLens.position.set(0, emitterBaseY + 0.024 * S, 0.02 * S);
  animGroup.add(emitterLens);

  const nozzleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.042 * S, 0.064 * S, 0.008 * S, 1, 2.8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const noz = makeMesh(`emitter_projector_${i + 1}`, nozzleGeo, matBrass);
    noz.position.set(Math.cos(ang) * L.rEmitter * 0.92, emitterBaseY + 0.036 * S, 0.02 * S + Math.sin(ang) * L.rEmitter * 0.92);
    noz.rotation.set(0.32, -ang + Math.PI * 0.5, 0);
    animGroup.add(noz);
  }
  nozzleGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022, bobHz: 0.8 }
  }));

  const holoCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rHolo * 0.42, 0)));
  const holoCrystal = markNamedPart(makeMesh('holo_blueprint_core', holoCrystalGeo, matHoloCore, false));
  holoCrystal.scale.set(0.85, 1.35, 0.85);
  holoCrystal.userData.allowFloat = true;
  corePivot.add(holoCrystal);
  holoCrystalGeo.dispose();

  const holoRingOuterGeo = new THREE.TorusGeometry(L.rHolo, 0.0075 * S, 8, lodSeg(24, 16));
  const holoRingOuter = makeMesh('holo_ring_outer', holoRingOuterGeo, matHoloCore, false);
  holoRingOuter.rotation.set(Math.PI * 0.42, 0.18, 0.22);
  holoRingOuter.userData.allowFloat = true;
  corePivot.add(holoRingOuter);
  holoRingOuterGeo.dispose();

  const holoRingInnerGeo = new THREE.TorusGeometry(L.rHolo * 0.72, 0.006 * S, 8, lodSeg(20, 14));
  const holoRingInner = makeMesh('holo_ring_inner', holoRingInnerGeo, matHoloCore, false);
  holoRingInner.rotation.set(-Math.PI * 0.36, -0.24, 0.48);
  holoRingInner.userData.allowFloat = true;
  corePivot.add(holoRingInner);
  holoRingInnerGeo.dispose();

  const holoConeGeo = new THREE.CylinderGeometry(L.rHolo * 0.92, L.rEmitter * 0.48, 0.20 * S, lodSeg(20, 12), 1, true);
  const holoCone = makeMesh('holo_projection_beam', holoConeGeo, matHoloField, false);
  holoCone.position.set(0, -0.095 * S, 0);
  holoCone.userData.allowFloat = true;
  corePivot.add(holoCone);
  holoConeGeo.dispose();

  // ---- Secondary Massing: Side Diagnostic Pads & Right Angled Control Console ----
  const padDockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.026 * S, 0.22 * S, 0.008 * S, 1, 2.8));
  const leftDockX = -(L.benchW * 0.5 - 0.19 * S);
  const rightDockX = L.benchW * 0.5 - 0.19 * S;

  const leftDock = markNamedPart(makeMesh('bench_diag_dock_l', padDockGeo, matChassis));
  leftDock.position.set(leftDockX, L.deckTopY + 0.008 * S, 0.04 * S);
  animGroup.add(leftDock);

  const rightDock = markNamedPart(makeMesh('bench_power_dock_r', padDockGeo, matChassis));
  rightDock.position.set(rightDockX, L.deckTopY + 0.008 * S, -0.14 * S);
  animGroup.add(rightDock);
  padDockGeo.dispose();

  const consoleHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.17 * S, 0.042 * S, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  const consoleMesh = markNamedPart(makeMesh('control_console_panel', consoleHousingGeo, matChassis));
  consoleMesh.position.set(rightDockX, L.deckTopY + 0.095 * S, L.benchD * 0.24);
  consoleMesh.rotation.set(-0.56, -0.26, 0);
  animGroup.add(consoleMesh);
  consoleHousingGeo.dispose();

  makeStrutBetween('console_mount_stem', [rightDockX, L.deckTopY - 0.01 * S, L.benchD * 0.20], [rightDockX, L.deckTopY + 0.08 * S, L.benchD * 0.22], 0.022 * S, matSteel, { embed: 0.012 * S, parent: animGroup });

  const matConsoleUI = makeCanvasDecal('mat_console_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1926';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('UPGRADE BAY MK-IV', 28, 52, w - 56);
    ctx2d.fillStyle = '#163952';
    ctx2d.fillRect(28, 72, w - 56, 30);
    ctx2d.fillStyle = '#38F2C6';
    ctx2d.fillRect(32, 76, (w - 64) * 0.78, 22);
    ctx2d.fillStyle = '#B8E8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('MATRIX SYNC: 98.4%', 28, 140, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('CORE TEMP: NOMINAL', 28, 178, w - 56);
    ctx2d.strokeStyle = '#1E5B7A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 206);
    ctx2d.lineTo(w - 28, 206);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('READY FOR MODULATION', 28, 234, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  mountSurfaceDecal('console_screen_decal', consoleMesh, matConsoleUI, [0.21 * S, 0.125 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: consoleMesh
  });

  // ---- Rear Gantry Risers & Hinged Overhead Scanner Hood (lid_pivot) ----
  const riserHalfX = L.hoodW * 0.5 + 0.048 * S;
  const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.055 * S, 0], [0.042 * S, L.riserH + 0.02 * S], [-0.055 * S, L.riserH + 0.02 * S]],
    0.064 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const knuckleGeo = new THREE.CylinderGeometry(0.036 * S, 0.036 * S, 0.072 * S, lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const riser = markNamedPart(makeMesh(`gantry_riser_${tag}`, riserGeo, matChassis));
    riser.position.set(sx * riserHalfX, L.deckTopY - 0.02 * S, L.lidHingeZ);
    animGroup.add(riser);

    const knuckle = makeMesh(`hood_hinge_knuckle_${tag}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * riserHalfX, L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  riserGeo.dispose(); knuckleGeo.dispose();

  makeStrutBetween('gantry_rear_crossbar', [-riserHalfX, L.deckTopY + L.riserH * 0.45, L.lidHingeZ - 0.02 * S], [riserHalfX, L.deckTopY + L.riserH * 0.45, L.lidHingeZ - 0.02 * S], 0.026 * S, matSteel, { embed: 0.018 * S, parent: animGroup });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.12, 0, 0] });

  const hoodCanopyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, 0.088 * S, L.hoodD, 0.022 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 }));
  const hoodCanopy = markNamedPart(makeMesh('scanner_hood_canopy', hoodCanopyGeo, matPrimary));
  hoodCanopy.position.set(0, 0.028 * S, L.hoodD * 0.5 - 0.02 * S);
  lidOffset.add(hoodCanopy);
  hoodCanopyGeo.dispose();

  const hoodCrownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.72, 0.036 * S, L.hoodD * 0.62, 0.010 * S, { segments: 2, smoothness: L.smooth }));
  const hoodCrown = makeMesh('scanner_hood_crown', hoodCrownGeo, matSteel);
  hoodCrown.position.set(0, 0.078 * S, L.hoodD * 0.46 - 0.02 * S);
  lidOffset.add(hoodCrown);
  hoodCrownGeo.dispose();

  const hoodVisorGeo = makeRoundedBox(L.hoodW * 0.84, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.8);
  const hoodVisor = makeMesh('scanner_front_glass', hoodVisorGeo, matGlass, false);
  hoodVisor.position.set(0, -0.012 * S, L.hoodD * 0.78);
  lidOffset.add(hoodVisor);
  hoodVisorGeo.dispose();

  const emitterStripGeo = makeRoundedBox(L.hoodW * 0.62, 0.014 * S, 0.042 * S, 0.004 * S, 1, 2.8);
  const emitterStrip = makeMesh('scanner_emitter_strip', emitterStripGeo, matHoloCore, false);
  emitterStrip.position.set(0, -0.014 * S, L.hoodD * 0.48);
  lidOffset.add(emitterStrip);
  emitterStripGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`hood_hinge_arm_${sx > 0 ? 'l' : 'r'}`, [sx * (riserHalfX - 0.018 * S), 0, 0], [sx * (L.hoodW * 0.46), 0.022 * S, 0.08 * S], 0.020 * S, matBrass, { embed: 0.014 * S, parent: lidOffset });
  }

  // ---- Optional Structural Extension: Articulated Left Calibration Arm & Energy Cell Rack ----
  if (hasCalibrationArm) {
    const armBaseX = -(L.benchW * 0.5 - 0.14 * S);
    const armBaseZ = -L.benchD * 0.24;
    const armPedestalGeo = new THREE.CylinderGeometry(0.052 * S, 0.062 * S, 0.065 * S, lodSeg(14, 10));
    const armPedestal = makeMesh('calibrator_arm_base', armPedestalGeo, matSteel);
    armPedestal.position.set(armBaseX, L.deckTopY + 0.022 * S, armBaseZ);
    animGroup.add(armPedestal);
    armPedestalGeo.dispose();

    const armPivot = markNamedPart(mountPivotAtLocal('arm_pivot', animGroup, [armBaseX, L.deckTopY + 0.055 * S, armBaseZ], {
      role: 'tool_arm',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y'],
      limitsDeg: { x: [-30, 30], y: [-45, 45] }
    }));
    const armOffset = makeOffsetGroup(armPivot, 'arm_rest_offset', { rot: [0, 0.22, 0] });

    const elbowPos = [0.04 * S, 0.26 * S, 0.08 * S];
    const wristPos = [0.22 * S, 0.30 * S, 0.22 * S];
    makeStrutBetween('calibrator_boom_lower', [0, 0, 0], elbowPos, [0.024 * S, 0.020 * S], matBrass, { embed: 0.014 * S, parent: armOffset });
    const elbowJoint = makeMesh('calibrator_elbow_joint', new THREE.SphereGeometry(0.032 * S, 10, 8), matChassis);
    elbowJoint.position.set(elbowPos[0], elbowPos[1], elbowPos[2]);
    armOffset.add(elbowJoint);

    makeStrutBetween('calibrator_boom_upper', elbowPos, wristPos, [0.019 * S, 0.015 * S], matSteel, { embed: 0.014 * S, parent: armOffset });

    const headHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.058 * S, 0.11 * S, 0.012 * S, { segments: 2, smoothness: L.smooth }));
    const headHousing = markNamedPart(makeMesh('calibrator_laser_head', headHousingGeo, matPrimary));
    headHousing.position.set(wristPos[0], wristPos[1], wristPos[2]);
    headHousing.rotation.set(0.45, 0.72, 0);
    armOffset.add(headHousing);
    headHousingGeo.dispose();

    const laserTip = makeMesh('calibrator_laser_lens', new THREE.CylinderGeometry(0.016 * S, 0.020 * S, 0.024 * S, 10), matHoloCore, false);
    laserTip.rotation.x = Math.PI * 0.5;
    laserTip.position.set(0, 0, 0.058 * S);
    headHousing.add(laserTip);

    const sideRackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.22 * S, 0.24 * S, 0.012 * S, 1, 2.8));
    const sideRack = makeMesh('side_cell_rack_l', sideRackGeo, matChassis);
    sideRack.position.set(-(L.legSpanX + L.legW * 0.5 + 0.055 * S), L.footH + L.legH * 0.48, 0);
    animGroup.add(sideRack);
    sideRackGeo.dispose();
  }

  // ---- Tertiary Surface Decals (Front Stencil & Rear Service Hatch) ----
  const matFrontBadge = makeCanvasDecal('mat_bench_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232A34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('HOLO-FORGE 04', 24, 58, w - 48);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CLASS-A UPGRADE UNIT', 24, 96, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22, transparent: false });
  mountSurfaceDecal('bench_front_badge_decal', drawerFace, matFrontBadge, [0.19 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: drawerOffset
  });

  const matRearHazard = makeCanvasDecal('mat_bench_rear_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B84C';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, 28);
      ctx2d.lineTo(x - 28, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HIGH VOLTAGE', 22, 72, w - 44);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CORE VENTILATION', 22, 106, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18, transparent: false });
  mountSurfaceDecal('bench_rear_hazard_decal', deckMesh, matRearHazard, [0.32 * S, 0.095 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.02 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'tool', 'pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, 0.098 * S, L.hoodD * 0.46 - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [leftDockX, L.deckTopY + 0.022 * S, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [rightDockX, L.deckTopY + 0.022 * S, -0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([deckMesh, manifoldMesh], {
    name: 'col_bench_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hoodCanopy, {
    name: 'col_scanner_hood',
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