// Asset: mech_scrap_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe

export const meta = {
  id: 'mech_scrap_pile',
  name: 'Mech Scrap Pile',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'salvage_source', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['mech', 'scrap', 'debris', 'salvage', 'scifi', 'industrial', 'wreckage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper salvage perch atop the angled mech torso plate for loot drops or beacons',
    slot_1: 'Front-left salvage cavity for pickups, tools, or small props',
    slot_2: 'Rear-right debris ledge for secondary loot or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vanguard_olive',
      options: ['vanguard_olive', 'hazard_industrial', 'cobalt_striker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.78,
      max: 1.28,
      step: 0.05
    },
    hasReactorCore: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMechHead: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Vanguard Wreckage',
      values: { colorway: 'vanguard_olive', accentColor: '', pileSpread: 1.0, hasReactorCore: true, hasMechHead: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Salvage Heap',
      values: { colorway: 'hazard_industrial', accentColor: '', pileSpread: 0.78, hasReactorCore: false, hasMechHead: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Titan Debris Mound',
      values: { colorway: 'cobalt_striker', accentColor: '', pileSpread: 1.28, hasReactorCore: true, hasMechHead: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Live Reactor Wreck',
      values: { colorway: 'cobalt_striker', accentColor: '#00E5FF', pileSpread: 1.05, hasReactorCore: true, hasMechHead: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Industrial Core Salvage',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', pileSpread: 1.15, hasReactorCore: true, hasMechHead: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'salvaged_mech_arm',
    'cracked_reactor_canister',
    'industrial_hazard_barricade',
    'scrap_metal_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vanguard_olive', 'hazard_industrial', 'cobalt_striker'], 'vanguard_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.78, 1.28, 1.0);
  const hasReactorCore = options.hasReactorCore !== undefined ? Boolean(options.hasReactorCore) : true;
  const hasMechHead = options.hasMechHead !== undefined ? Boolean(options.hasMechHead) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, hasReactorCore, hasMechHead, nightMode, scale: scaleVal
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
    vanguard_olive:    { armor: '#556B4E', trim: '#D49A3A', iron: '#3A414A', steel: '#AEB9C4', brass: '#D4A24C', rubber: '#2C3038', rubble: '#686D75', core: '#00E5FF' },
    hazard_industrial: { armor: '#D6942A', trim: '#3B424C', iron: '#333942', steel: '#B6C0CA', brass: '#C98E38', rubber: '#262A30', rubble: '#6E6962', core: '#FF9E2C' },
    cobalt_striker:    { armor: '#345D99', trim: '#D94B4B', iron: '#363E4A', steel: '#BCC7D4', brass: '#DFB156', rubber: '#282E38', rubble: '#5F6672', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.vanguard_olive;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const sp = pileSpread;
  const L = strictLayout({
    S,
    sp,
    padH: 0.095 * S,
    padR: 0.88 * S * sp,
    moundR: 0.62 * S * sp,
    chestW: 0.72 * S,
    chestH: 0.56 * S,
    chestD: 0.28 * S,
    pauldronW: 0.44 * S,
    pauldronH: 0.34 * S,
    pauldronD: 0.30 * S,
    greaveW: 0.26 * S,
    greaveH: 0.62 * S,
    greaveD: 0.24 * S,
    rGear: 0.22 * S,
    rPiston: 0.052 * S,
    rNozzle: 0.145 * S,
    rCore: 0.088 * S,
    rRivet: 0.013 * S,
    rCanister: 0.105 * S,
    smooth: Math.max(2.35, Math.min(2.65, roleProfile.smoothness || 2.55)),
    hasReactorCore,
    hasMechHead
  });

  const matArmor = makeMat('mat_armor_primary', 'primary_surface', {
    color: pal.armor, roughness: 0.46, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_armor_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matIron = makeMat('mat_frame_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_chrome_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cable_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matRubble = makeMat('mat_rubble_stone', 'stone_mineral', {
    color: pal.rubble, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matCore = makeMat('mat_reactor_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vanguard_olive;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_armor_primary) matByName.mat_armor_primary.color.set(p.armor);
    if (matByName.mat_armor_trim) matByName.mat_armor_trim.color.set(p.trim);
    if (matByName.mat_frame_iron) matByName.mat_frame_iron.color.set(p.iron);
    if (matByName.mat_chrome_steel) matByName.mat_chrome_steel.color.set(p.steel);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_cable_rubber) matByName.mat_cable_rubber.color.set(p.rubber);
    if (matByName.mat_rubble_stone) matByName.mat_rubble_stone.color.set(p.rubble);
    if (matByName.mat_reactor_core) {
      matByName.mat_reactor_core.color.set(cHex);
      setDayEmissive(matByName.mat_reactor_core, cHex, 0.22);
      setNightEmissive(matByName.mat_reactor_core, cHex, 1.45);
    }
  });

  const padPts = [];
  const padSides = 9;
  for (let i = 0; i < padSides; i++) {
    const a = (i / padSides) * Math.PI * 2;
    const r = L.padR * (0.86 + (i % 3 === 0 ? 0.14 : i % 2 === 0 ? 0.05 : -0.04));
    padPts.push([Math.cos(a) * r, Math.sin(a) * r * 0.90]);
  }
  const padGeo = makeBeveledExtrude(padPts, L.padH, 0.018 * S, {
    axis: 'y', cornerRadius: 0.08 * S, bevelSegments: 2
  });
  const padMesh = markNamedPart(makeMesh('scrap_rubble_pad', padGeo, matRubble));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const moundGeo = makeFaceted(makeSmoothBlob(L.moundR, {
    wSeg: 14, hSeg: 9, amp: 0.12, freq: 2.6, scaleX: 1.08, scaleY: 0.34, scaleZ: 0.96, seed: 19
  }));
  const moundMesh = markNamedPart(makeMesh('scrap_slag_mound', moundGeo, matRubble));
  moundMesh.position.set(0.02 * S, L.padH + 0.11 * S, -0.02 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.16 * S, {
    wSeg: 9, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 41
  })));
  const rockSpecs = [
    [-0.56 * sp, 0.11, 0.38 * sp, 0.12, 0.6, -0.08, 1.0],
    [0.58 * sp, 0.10, -0.32 * sp, -0.10, 1.4, 0.14, 0.88],
    [-0.18 * sp, 0.10, -0.58 * sp, 0.08, 2.3, -0.11, 0.94]
  ];
  for (const [idx, spec] of rockSpecs.entries()) {
    const rock = makeMesh(`scrap_rubble_chunk_${idx + 1}`, rockGeo, matRubble);
    rock.position.set(spec[0] * S, spec[1] * S, spec[2] * S);
    rock.rotation.set(spec[3], spec[4], spec[5]);
    rock.scale.setScalar(spec[6]);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  const torsoGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.chestW, L.chestH, L.chestD, 0.068 * S, 0.052 * S, 0.018 * S, { upAxis: '+z' })
  );
  const torsoMesh = markNamedPart(makeMesh('mech_torso_shell', torsoGeo, matArmor));
  torsoMesh.position.set(-0.04 * S * sp, 0.44 * S, 0.02 * S);
  torsoMesh.rotation.set(-0.44, 0.24, -0.14);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.72, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  for (const [ri, ry] of [-0.11, 0.0, 0.11].entries()) {
    const rib = makeMesh(`mech_chest_rib_${ri + 1}`, ribGeo, matIron);
    rib.position.set(0, ry * S, L.chestD * 0.5 - 0.022 * S);
    torsoMesh.add(rib);
  }
  ribGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chestW * 0.62, 0.095 * S, L.chestD * 0.76, 0.016 * S, 2, L.smooth, 0.88));
  const collarMesh = markNamedPart(makeMesh('mech_torso_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.chestH * 0.5 + 0.022 * S, -0.015 * S);
  torsoMesh.add(collarMesh);
  collarGeo.dispose();

  const pauldronGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.pauldronW, L.pauldronH, L.pauldronD, 0.028 * S, 2, L.smooth, 0.86)
  );
  const pauldronMesh = markNamedPart(makeMesh('mech_pauldron_l', pauldronGeo, matArmor));
  pauldronMesh.position.set(0.42 * S * sp, 0.27 * S, 0.24 * S * sp);
  pauldronMesh.rotation.set(0.24, 0.58, -0.32);
  animGroup.add(pauldronMesh);
  pauldronGeo.dispose();

  const pTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pauldronW + 0.018 * S, 0.046 * S, L.pauldronD + 0.018 * S, 0.010 * S, 1, 2.6));
  const pTrim = makeMesh('mech_pauldron_trim', pTrimGeo, matTrim);
  pTrim.position.set(0, -L.pauldronH * 0.34, 0);
  pauldronMesh.add(pTrim);
  pTrimGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const [ri, rx] of [-0.14, 0.14].entries()) {
    for (const [rzIdx, rz] of [-0.10, 0.10].entries()) {
      const rv = makeMesh(`mech_pauldron_rivet_${ri}_${rzIdx}`, rivetGeo, matSteel);
      rv.position.set(rx * S, L.pauldronH * 0.36, rz * S);
      pauldronMesh.add(rv);
    }
  }

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - h * 0.38, h * 0.34);
      ctx2d.lineTo(x - h * 0.38, h * 0.34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT 04-X', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('mech_pauldron_stencil', pauldronMesh, matHazardDecal, [L.pauldronW * 0.72, L.pauldronH * 0.44], {
    face: '+z',
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.005 * S,
    parent: pauldronMesh
  });

  const greaveGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.greaveW, L.greaveH, L.greaveD, 0.024 * S, 2, L.smooth, 0.82)
  );
  const greaveMesh = markNamedPart(makeMesh('mech_leg_greave', greaveGeo, matArmor));
  greaveMesh.position.set(-0.34 * S * sp, 0.28 * S, -0.30 * S * sp);
  greaveMesh.rotation.set(0.68, -0.52, 0.74);
  animGroup.add(greaveMesh);
  greaveGeo.dispose();

  const kneeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.greaveW * 1.12, 0.16 * S, 0.14 * S, 0.018 * S, 2, 2.5));
  const kneeCap = makeMesh('mech_leg_kneecap', kneeCapGeo, matTrim);
  kneeCap.position.set(0, L.greaveH * 0.38, L.greaveD * 0.34);
  greaveMesh.add(kneeCap);
  kneeCapGeo.dispose();

  const gearPts = makeCogPoints(12, L.rGear, L.rGear * 0.76, 0.46);
  const gearGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(gearPts, 0.082 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 })
  );
  const gearMesh = markNamedPart(makeMesh('mech_servo_gear', gearGeo, matIron));
  gearMesh.position.set(0.36 * S * sp, 0.25 * S, -0.34 * S * sp);
  gearMesh.rotation.set(0.32, -0.46, 0.18);
  animGroup.add(gearMesh);
  gearGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.056 * S], [0.092 * S, -0.056 * S], [0.092 * S, 0.056 * S],
    [0.064 * S, 0.072 * S], [0, 0.072 * S]
  ], 16);
  const gearHub = makeMesh('mech_servo_hub', hubGeo, matBrass);
  gearHub.rotation.x = Math.PI * 0.5;
  gearMesh.add(gearHub);
  hubGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, -0.09 * S], [L.rNozzle * 0.58, -0.09 * S], [L.rNozzle * 0.68, -0.02 * S],
    [L.rNozzle, 0.16 * S], [L.rNozzle * 0.84, 0.16 * S], [L.rNozzle * 0.46, 0.02 * S],
    [0, 0.02 * S]
  ], 18);
  const nozzleMesh = markNamedPart(makeMesh('mech_thruster_nozzle', nozzleGeo, matIron));
  nozzleMesh.position.set(0.02 * S, 0.34 * S, -0.42 * S * sp);
  nozzleMesh.rotation.set(-1.12, 0.18, 0.22);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const nozzleRingGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rNozzle * 0.76, -0.022 * S], [L.rNozzle * 0.76, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const nozzleRing = makeMesh('mech_thruster_collar', nozzleRingGeo, matBrass);
  nozzleRing.position.set(0, -0.03 * S, 0);
  nozzleMesh.add(nozzleRing);
  nozzleRingGeo.dispose();

  const pCylStart = [-0.18 * S * sp, 0.22 * S, 0.06 * S];
  const pCylMid = [-0.36 * S * sp, 0.58 * S, -0.06 * S];
  const pRodEnd = [-0.48 * S * sp, 0.84 * S, -0.14 * S];
  const pistonCyl = markNamedPart(makeStrutBetween('mech_hydraulic_cyl', pCylStart, pCylMid, [L.rPiston, L.rPiston * 0.94], matIron, { embed: 0.025 * S, radialSeg: 12, parent: animGroup }));
  const pistonRod = markNamedPart(makeStrutBetween('mech_hydraulic_rod', pCylMid, pRodEnd, [L.rPiston * 0.52, L.rPiston * 0.48], matSteel, { embed: 0.035 * S, radialSeg: 10, parent: animGroup }));
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.072 * S, 0.012 * S, 1, 2.5));
  const clevisEnd = makeMesh('mech_hydraulic_clevis', clevisGeo, matBrass);
  clevisEnd.position.set(pRodEnd[0], pRodEnd[1], pRodEnd[2]);
  clevisEnd.rotation.set(0.24, 0.42, 0.35);
  animGroup.add(clevisEnd);
  clevisGeo.dispose();
  if (!pistonCyl || !pistonRod) {
    // No-op guard for strict static analysis
  }

  const beam1A = [0.22 * S * sp, 0.16 * S, -0.08 * S];
  const beam1B = [0.56 * S * sp, 0.76 * S, -0.26 * S * sp];
  markNamedPart(makeStrutBetween('scrap_girder_main', beam1A, beam1B, [0.044 * S, 0.038 * S], matIron, { embed: 0.03 * S, radialSeg: 8, parent: animGroup }));
  const beam2A = [-0.16 * S * sp, 0.14 * S, 0.28 * S * sp];
  const beam2B = [-0.62 * S * sp, 0.48 * S, 0.08 * S * sp];
  makeStrutBetween('scrap_girder_cross', beam2A, beam2B, [0.034 * S, 0.030 * S], matSteel, { embed: 0.03 * S, radialSeg: 8, parent: animGroup });

  const canisterGeo = makeLatheProfile([
    [0, -0.15 * S], [L.rCanister * 0.92, -0.15 * S], [L.rCanister, -0.12 * S],
    [L.rCanister, 0.12 * S], [L.rCanister * 0.90, 0.15 * S], [L.rCanister * 0.55, 0.17 * S],
    [0, 0.17 * S]
  ], 16);
  const canisterMesh = markNamedPart(makeMesh('scrap_coolant_canister', canisterGeo, matTrim));
  canisterMesh.position.set(-0.54 * S * sp, 0.18 * S, 0.06 * S * sp);
  canisterMesh.rotation.set(0.45, 0.28, 1.18);
  animGroup.add(canisterMesh);
  canisterGeo.dispose();

  if (L.hasReactorCore) {
    const cagePos = [0.16 * S * sp, 0.36 * S, 0.32 * S * sp];
    const cageGroup = markNamedPart(mountPivotAtLocal('reactor_cage_mount', animGroup, cagePos));

    const capGeo = makeLatheProfile([
      [0, -0.028 * S], [0.145 * S, -0.028 * S], [0.155 * S, 0.0],
      [0.145 * S, 0.028 * S], [0, 0.028 * S]
    ], 16);
    const cageBot = makeMesh('reactor_cage_base', capGeo, matIron);
    cageBot.position.set(0, -0.115 * S, 0);
    cageGroup.add(cageBot);
    const cageTop = makeMesh('reactor_cage_top', capGeo, matBrass);
    cageTop.position.set(0, 0.115 * S, 0);
    cageGroup.add(cageTop);
    capGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ca = (ci / 3) * Math.PI * 2 + 0.4;
      const cx = Math.cos(ca) * 0.125 * S;
      const cz = Math.sin(ca) * 0.125 * S;
      makeStrutBetween(
        `reactor_cage_bar_${ci + 1}`,
        [cx, -0.11 * S, cz],
        [cx, 0.11 * S, cz],
        0.015 * S,
        matSteel,
        { embed: 0.014 * S, radialSeg: 8, parent: cageGroup }
      );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', cageGroup, [0, 0, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
    const coreMesh = makeMesh('reactor_energy_core', coreGeo, matCore, false);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const hoseGeo = makeTaperedTube([
      [0.14 * S * sp, 0.28 * S, 0.24 * S * sp],
      [0.06 * S * sp, 0.22 * S, 0.36 * S * sp],
      [-0.08 * S * sp, 0.26 * S, 0.22 * S * sp],
      [-0.06 * S * sp, 0.38 * S, 0.08 * S * sp]
    ], [0.026 * S, 0.024 * S, 0.024 * S, 0.026 * S], 18, 8, { profile: 'round' });
    const hoseMesh = makeMesh('reactor_coolant_hose', hoseGeo, matRubber);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  if (L.hasMechHead) {
    const headBase = markNamedPart(mountPivotAtLocal('mech_head_wreck', animGroup, [-0.24 * S * sp, 0.26 * S, 0.38 * S * sp]));
    headBase.rotation.set(0.22, -0.42, 0.26);

    const craniumGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.22 * S, 0.28 * S, 0.024 * S, 2, 2.45, 0.90));
    const craniumMesh = makeMesh('mech_head_cranium', craniumGeo, matArmor);
    headBase.add(craniumMesh);
    craniumGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.075 * S, 0.24 * S, 0.012 * S, 1, 2.5));
    const crestMesh = makeMesh('mech_head_crest', crestGeo, matTrim);
    crestMesh.position.set(0, 0.115 * S, -0.01 * S);
    headBase.add(crestMesh);
    crestGeo.dispose();

    const visorGeo = makeRoundedBox(0.20 * S, 0.048 * S, 0.032 * S, 0.008 * S, 1, 2.4);
    const visorMesh = makeMesh('mech_head_visor', visorGeo, matCore, false);
    visorMesh.position.set(0, 0.012 * S, 0.132 * S);
    headBase.add(visorMesh);
    visorGeo.dispose();

    const chinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.056 * S, 0.010 * S, 1, 2.5));
    const chinMesh = makeMesh('mech_head_chin', chinGeo, matIron);
    chinMesh.position.set(0, -0.064 * S, 0.122 * S);
    headBase.add(chinMesh);
    chinGeo.dispose();

    const earGeo = makeLatheProfile([
      [0, -0.03 * S], [0.052 * S, -0.03 * S], [0.052 * S, 0.03 * S], [0, 0.03 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`mech_head_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matSteel);
      ear.rotation.z = Math.PI * 0.5;
      ear.position.set(sx * 0.132 * S, -0.005 * S, 0.01 * S);
      headBase.add(ear);
    }
    earGeo.dispose();

    const finLGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.19 * S, 0.11 * S], [0.16 * S, 0.145 * S], [-0.01 * S, 0.035 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const finL = makeMesh('mech_head_vfin_l', finLGeo, matBrass);
    finL.position.set(0.01 * S, 0.058 * S, 0.142 * S);
    headBase.add(finL);
    finLGeo.dispose();

    const finRGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [-0.095 * S, 0.055 * S], [-0.078 * S, 0.082 * S], [0.01 * S, 0.035 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const finR = makeMesh('mech_head_vfin_r', finRGeo, matBrass);
    finR.position.set(-0.01 * S, 0.058 * S, 0.142 * S);
    headBase.add(finR);
    finRGeo.dispose();
  }

  const cable1Geo = makeTaperedTube([
    [-0.22 * S * sp, 0.32 * S, -0.14 * S * sp],
    [-0.44 * S * sp, 0.22 * S, -0.02 * S * sp],
    [-0.42 * S * sp, 0.14 * S, 0.24 * S * sp],
    [-0.18 * S * sp, 0.12 * S, 0.42 * S * sp]
  ], 0.022 * S, 18, 8, { profile: 'round' });
  const cable1 = makeMesh('scrap_power_cable_1', cable1Geo, matRubber);
  animGroup.add(cable1);
  cable1Geo.dispose();

  const cable2Geo = makeTaperedTube([
    [0.24 * S * sp, 0.26 * S, -0.22 * S * sp],
    [0.48 * S * sp, 0.18 * S, -0.06 * S * sp],
    [0.54 * S * sp, 0.13 * S, 0.16 * S * sp],
    [0.34 * S * sp, 0.14 * S, 0.30 * S * sp]
  ], 0.019 * S, 18, 8, { profile: 'round' });
  const cable2 = makeMesh('scrap_power_cable_2', cable2Geo, matRubber);
  animGroup.add(cable2);
  cable2Geo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.042 * S, 0.18 * S, 0.009 * S, 1, 2.5));
  const shardSpecs = [
    [0.06 * sp, 0.11, 0.56 * sp, 0.14, 0.35, -0.09, matArmor],
    [0.62 * sp, 0.12, 0.02 * sp, -0.18, 1.15, 0.22, matSteel],
    [-0.12 * sp, 0.12, -0.52 * sp, 0.22, -0.75, 0.16, matTrim]
  ];
  for (const [si, sh] of shardSpecs.entries()) {
    const jitter = (rand() - 0.5) * 0.06;
    const shard = makeMesh(`scrap_armor_shard_${si + 1}`, shardGeo, sh[6]);
    shard.position.set(sh[0] * S, sh[1] * S, sh[2] * S);
    shard.rotation.set(sh[3] + jitter, sh[4] + jitter, sh[5]);
    animGroup.add(shard);
  }
  shardGeo.dispose();
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [-0.04 * S * sp, 0.72 * S, -0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.34 * S * sp, 0.44 * S, 0.28 * S * sp], [0, 0.35, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.36 * S * sp, 0.42 * S, -0.26 * S * sp], [0, -0.45, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_mech_scrap_pile',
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