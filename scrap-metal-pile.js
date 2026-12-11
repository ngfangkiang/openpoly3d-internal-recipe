// Asset: scrap_metal_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Industrial Heavy Hazard stylized scrap mound with drum, hull plates, I-beam girder, cogwheel, exhaust pipe & hazard strobe.

export const meta = {
  id: 'scrap_metal_pile',
  name: 'Scrap Metal Pile',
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
  affordances: ['placeable_floor', 'destructible_debris', 'salvage_resource', 'customizable_colorway'],
  sceneTags: ['scrap', 'metal', 'debris', 'industrial', 'salvage', 'junk', 'hazard', 'post_apocalyptic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ridge of the scrap mound for mounting salvage flags, beacons, or small loot pickups',
    slot_1: 'Front-right ground salvage point for placing loose tools or crafting pickups',
    slot_2: 'Rear-left debris pocket for placing auxiliary props or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_yard',
      options: ['rusted_yard', 'industrial_steel', 'cyber_salvage']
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    },
    includeHeavyMachinery: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHazardBeacon: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rusted Salvage Heap',
      values: { colorway: 'rusted_yard', accentColor: '', pileSpread: 1.0, includeHeavyMachinery: true, hasHazardBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Scrap Scatter',
      values: { colorway: 'industrial_steel', accentColor: '', pileSpread: 0.8, includeHeavyMachinery: false, hasHazardBeacon: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Junkyard Mound',
      values: { colorway: 'rusted_yard', accentColor: '#FF9E2C', pileSpread: 1.3, includeHeavyMachinery: true, hasHazardBeacon: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Cyber Salvage',
      values: { colorway: 'cyber_salvage', accentColor: '#00E5FF', pileSpread: 1.05, includeHeavyMachinery: true, hasHazardBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Industrial Wreck',
      values: { colorway: 'industrial_steel', accentColor: '#FF3B6B', pileSpread: 1.15, includeHeavyMachinery: true, hasHazardBeacon: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'crushed_oil_drum',
    'rusted_chainlink_barrier',
    'salvage_tool_crate',
    'industrial_hazard_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_yard', 'industrial_steel', 'cyber_salvage'], 'rusted_yard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.8, 1.3, 1.0);
  const includeHeavyMachinery = options.includeHeavyMachinery !== undefined ? Boolean(options.includeHeavyMachinery) : true;
  const hasHazardBeacon = options.hasHazardBeacon !== undefined ? Boolean(options.hasHazardBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, includeHeavyMachinery, hasHazardBeacon, nightMode, scale: scaleVal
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
    rusted_yard:      { slag: '#4A433D', rust: '#8E4B32', paint: '#C98A32', steel: '#5A636E', darkIron: '#363C45', copper: '#C87D42', beacon: '#FF9E2C' },
    industrial_steel: { slag: '#4B5057', rust: '#6B584C', paint: '#3D6B8C', steel: '#7D8996', darkIron: '#343B44', copper: '#D4A24C', beacon: '#FF9E2C' },
    cyber_salvage:    { slag: '#3A3E4A', rust: '#524961', paint: '#2F6F7E', steel: '#6C788C', darkIron: '#2B303A', copper: '#B8894A', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_yard;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const spread = pileSpread;
  const rMound = 0.86 * S * spread;
  const moundH = 0.68 * S;
  const rDrum = 0.21 * S;
  const drumLen = 0.56 * S;
  const rCogOuter = 0.25 * S;
  const rCogInner = 0.19 * S;
  const rPipe = 0.052 * S;
  const rBeacon = 0.058 * S;
  const smooth = Math.max(2.35, roleProfile.smoothness || 2.55);

  const L = strictLayout({
    S, spread, rMound, moundH, rDrum, drumLen,
    rCogOuter, rCogInner, rPipe, rBeacon, smooth,
    includeHeavyMachinery, hasHazardBeacon
  });

  const matSlag = makeMat('mat_scrap_slag', 'stone_mineral', {
    color: pal.slag, roughness: 0.90, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matRust = makeMat('mat_scrap_rust', 'primary_surface', {
    color: pal.rust, roughness: 0.72, metalness: 0.18,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matPaint = makeMat('mat_scrap_paint', 'secondary_trim', {
    color: pal.paint, roughness: 0.56, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_scrap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_scrap_dark_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal'
  });
  const matCopper = makeMat('mat_scrap_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBeacon = makeMat('mat_scrap_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_yard;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_scrap_slag) matByName.mat_scrap_slag.color.set(p.slag);
    if (matByName.mat_scrap_rust) matByName.mat_scrap_rust.color.set(p.rust);
    if (matByName.mat_scrap_paint) matByName.mat_scrap_paint.color.set(p.paint);
    if (matByName.mat_scrap_steel) matByName.mat_scrap_steel.color.set(p.steel);
    if (matByName.mat_scrap_dark_iron) matByName.mat_scrap_dark_iron.color.set(p.darkIron);
    if (matByName.mat_scrap_copper) matByName.mat_scrap_copper.color.set(p.copper);
    if (matByName.mat_scrap_beacon) {
      matByName.mat_scrap_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_scrap_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_scrap_beacon, bHex, 1.45);
    }
  });

  // 1. Grounded slag & rubble core mound (watertight flat bottom at y = 0)
  const moundProfile = [
    [0, 0],
    [L.rMound * 0.96, 0],
    [L.rMound, 0.045 * S],
    [L.rMound * 0.88, L.moundH * 0.28],
    [L.rMound * 0.68, L.moundH * 0.62],
    [L.rMound * 0.38, L.moundH * 0.90],
    [L.rMound * 0.14, L.moundH],
    [0, L.moundH]
  ];
  const moundGeo = makeFaceted(makeLatheProfile(moundProfile, 14, [1.06, 1.0, 0.92]));
  const moundMesh = markNamedPart(makeMesh('scrap_base_mound', moundGeo, matSlag));
  moundMesh.position.set(0, 0, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Secondary organic rubble lobes embedded in mound (kept strictly above y = 0.02*S)
  const lobeSpecs = [
    ['scrap_rubble_lobe_1', 0.26 * S, [0.34 * S * spread, 0.19 * S, 0.24 * S * spread], [1.25, 0.65, 1.05], 11],
    ['scrap_rubble_lobe_2', 0.24 * S, [-0.36 * S * spread, 0.18 * S, -0.22 * S * spread], [1.15, 0.68, 1.18], 23],
    ['scrap_rubble_lobe_3', 0.22 * S, [0.06 * S, 0.44 * S, -0.10 * S], [1.18, 0.72, 1.02], 37]
  ];
  for (const [name, rad, pos, sc, sd] of lobeSpecs) {
    const g = makeFaceted(makeSmoothBlob(rad, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: sc[0], scaleY: sc[1], scaleZ: sc[2], seed: sd
    }));
    const m = makeMesh(name, g, matSlag);
    m.position.set(pos[0], pos[1], pos[2]);
    animGroup.add(m);
    g.dispose();
  }

  // Flat-resting heavy floor plates anchoring the silhouette
  const floorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S * spread, 0.036 * S, 0.44 * S * spread, 0.010 * S, 2, L.smooth));
  const floorPlate1 = markNamedPart(makeMesh('scrap_floor_plate_1', floorPlateGeo, matDarkIron));
  floorPlate1.position.set(0.38 * S * spread, 0.018 * S, 0.36 * S * spread);
  floorPlate1.rotation.y = -0.32;
  animGroup.add(floorPlate1);

  const floorPlate2 = makeMesh('scrap_floor_plate_2', floorPlateGeo, matRust);
  floorPlate2.position.set(-0.42 * S * spread, 0.022 * S, -0.34 * S * spread);
  floorPlate2.rotation.y = 0.48;
  animGroup.add(floorPlate2);
  floorPlateGeo.dispose();

  // 2. Primary Industrial Drum embedded on front-left slope
  const drumPts = [
    [0, 0],
    [L.rDrum * 0.94, 0],
    [L.rDrum, 0.025 * S],
    [L.rDrum, L.drumLen * 0.28],
    [L.rDrum * 1.07, L.drumLen * 0.31],
    [L.rDrum * 1.07, L.drumLen * 0.35],
    [L.rDrum, L.drumLen * 0.38],
    [L.rDrum, L.drumLen * 0.62],
    [L.rDrum * 1.07, L.drumLen * 0.65],
    [L.rDrum * 1.07, L.drumLen * 0.69],
    [L.rDrum, L.drumLen * 0.72],
    [L.rDrum, L.drumLen - 0.025 * S],
    [L.rDrum * 0.94, L.drumLen],
    [0, L.drumLen]
  ];
  const drumGeo = makeLatheProfile(drumPts, 16, [1.0, 1.0, 0.90]);
  const drumMesh = markNamedPart(makeMesh('scrap_crushed_drum', drumGeo, matPaint));
  drumMesh.position.set(-0.44 * S * spread, L.rDrum * 1.15, 0.22 * S * spread);
  drumMesh.rotation.set(0.24, 0.55, -1.28);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Drum bung cap detail
  const bungGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.032 * S, 0.032 * S, 0.026 * S, 8));
  const bungMesh = makeMesh('scrap_drum_bung', bungGeo, matSteel);
  bungMesh.position.set(-0.22 * S * spread, L.rDrum * 1.32, 0.36 * S * spread);
  bungMesh.rotation.set(0.24, 0.55, -1.28);
  animGroup.add(bungMesh);
  bungGeo.dispose();

  // 3. Recessed Industrial Chassis Housing at core crown
  const chassisGeo = makeRecessedPanel(0.46 * S, 0.32 * S, 0.36 * S, 0.045 * S, 0.08 * S, 0.014 * S, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('scrap_chassis_block', chassisGeo, matSteel));
  chassisMesh.position.set(-0.08 * S, 0.52 * S, -0.04 * S);
  chassisMesh.rotation.set(-0.18, 0.28, 0.14);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Chassis vent slats inside recess (stepped cleanly in Z to avoid coplanar overlap)
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.026 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`scrap_chassis_slat_${i + 1}`, slatGeo, matDarkIron);
    slat.position.set(-0.04 * S, 0.45 * S + i * 0.068 * S, 0.105 * S);
    slat.rotation.set(-0.18, 0.28, 0.14);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 4. Sculpted Hull Armor Plates leaning around all 4 quadrants (360-degree silhouette)
  const plate2D = [
    [-0.26 * S, -0.22 * S],
    [0.24 * S, -0.22 * S],
    [0.30 * S, 0.14 * S],
    [0.12 * S, 0.25 * S],
    [-0.22 * S, 0.20 * S]
  ];
  const hullPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plate2D, 0.038 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const hullPlacements = [
    ['scrap_hull_plate_fr', [0.34 * S * spread, 0.31 * S, 0.24 * S * spread], [-0.42, 0.46, -0.14], matRust],
    ['scrap_hull_plate_bl', [-0.36 * S * spread, 0.34 * S, -0.28 * S * spread], [0.46, -0.52, 0.18], matSteel],
    ['scrap_hull_plate_br', [0.28 * S * spread, 0.36 * S, -0.32 * S * spread], [0.40, 0.62, -0.22], matPaint],
    ['scrap_hull_plate_top', [0.14 * S, 0.62 * S, 0.08 * S], [-0.92, -0.28, 0.24], matRust]
  ];
  for (const [name, pos, rot, mat] of hullPlacements) {
    const p = markNamedPart(makeMesh(name, hullPlateGeo, mat));
    p.position.set(pos[0], pos[1], pos[2]);
    p.rotation.set(rot[0], rot[1], rot[2]);
    animGroup.add(p);
  }
  hullPlateGeo.dispose();

  // 5. Heavy Machinery Toggle (I-beam girder, giant cogwheel, flanged exhaust pipe, rear salvage crate)
  if (L.includeHeavyMachinery) {
    // 12-point I-beam girder profile jutting diagonally upward toward back-right
    const wF = 0.085 * S;
    const hHalf = 0.095 * S;
    const tF = 0.024 * S;
    const tW = 0.022 * S;
    const ibeamPts = [
      [-wF, -hHalf], [wF, -hHalf], [wF, -hHalf + tF], [tW, -hHalf + tF],
      [tW, hHalf - tF], [wF, hHalf - tF], [wF, hHalf], [-wF, hHalf],
      [-wF, hHalf - tF], [-tW, hHalf - tF], [-tW, -hHalf + tF], [-wF, -hHalf + tF]
    ];
    const ibeamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ibeamPts, 0.96 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const ibeamMesh = markNamedPart(makeMesh('scrap_ibeam_girder', ibeamGeo, matRust));
    ibeamMesh.position.set(0.24 * S * spread, 0.62 * S, -0.12 * S);
    ibeamMesh.rotation.set(-0.62, 0.54, 0.16);
    animGroup.add(ibeamMesh);
    ibeamGeo.dispose();

    // Giant Cogwheel leaning on front-right slope
    const cogPts = makeCogPoints(12, L.rCogOuter, L.rCogInner, 0.46);
    const hubHole = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      hubHole.push([Math.cos(a) * 0.072 * S, Math.sin(a) * 0.072 * S]);
    }
    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.056 * S, 0.008 * S, {
      axis: 'z', holes: [hubHole], bevelSegments: 1
    }));
    const cogMesh = markNamedPart(makeMesh('scrap_cog_wheel', cogGeo, matSteel));
    cogMesh.position.set(0.46 * S * spread, L.rCogOuter * 1.05, 0.18 * S * spread);
    cogMesh.rotation.set(-0.34, 0.72, 0.22);
    animGroup.add(cogMesh);
    cogGeo.dispose();

    // Bent Flanged Exhaust Pipe arching on rear-left
    const pipeCurve = [
      [-0.28 * S * spread, 0.22 * S, -0.18 * S * spread],
      [-0.48 * S * spread, 0.56 * S, -0.34 * S * spread],
      [-0.36 * S * spread, 0.84 * S, -0.26 * S * spread],
      [-0.18 * S * spread, 0.94 * S, -0.16 * S * spread]
    ];
    const pipeGeo = makeTaperedTube(pipeCurve, [L.rPipe * 1.1, L.rPipe, L.rPipe * 0.95, L.rPipe * 1.05], 16, 10, { capEnds: true });
    const pipeMesh = markNamedPart(makeMesh('scrap_exhaust_pipe', pipeGeo, matDarkIron));
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const flangeGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rPipe * 1.55, L.rPipe * 1.55, 0.028 * S, 8));
    const flange1 = makeMesh('scrap_pipe_flange_1', flangeGeo, matCopper);
    flange1.position.set(-0.48 * S * spread, 0.56 * S, -0.34 * S * spread);
    flange1.rotation.set(0.42, 0.25, -0.45);
    animGroup.add(flange1);

    const flange2 = makeMesh('scrap_pipe_flange_2', flangeGeo, matSteel);
    flange2.position.set(-0.18 * S * spread, 0.94 * S, -0.16 * S * spread);
    flange2.rotation.set(0.28, -0.35, -1.05);
    animGroup.add(flange2);
    flangeGeo.dispose();

    // Rear-right salvage ammo/tool crate for back_34 richness
    const crateGeo = makeRecessedPanel(0.34 * S, 0.22 * S, 0.24 * S, 0.032 * S, 0.045 * S, 0.010 * S, { upAxis: '+y' });
    const crateMesh = markNamedPart(makeMesh('scrap_salvage_box', crateGeo, matPaint));
    crateMesh.position.set(0.36 * S * spread, 0.14 * S, -0.42 * S * spread);
    crateMesh.rotation.set(0.08, -0.64, -0.06);
    animGroup.add(crateMesh);
    crateGeo.dispose();

    makeStrutBetween(
      'scrap_box_handle',
      [0.24 * S * spread, 0.26 * S, -0.38 * S * spread],
      [0.46 * S * spread, 0.26 * S, -0.46 * S * spread],
      0.012 * S, matDarkIron, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 6. Front Hazard Stencil Plate + 256x128 Canvas Decal
  const hazardPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.22 * S, 0.028 * S, 0.008 * S, 2, L.smooth));
  const hazardPlate = markNamedPart(makeMesh('scrap_hazard_plate', hazardPlateGeo, matDarkIron));
  hazardPlate.position.set(0.08 * S, 0.24 * S, 0.54 * S * spread);
  hazardPlate.rotation.set(-0.36, -0.18, 0.06);
  animGroup.add(hazardPlate);
  hazardPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_scrap_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5B22B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#22262C';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(18, 30, w - 36, h - 60);
    ctx2d.strokeStyle = '#E5B22B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 34, w - 44, h - 68);
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCRAP ZONE', w * 0.5, h * 0.5 + 2, w - 64);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.14 });

  mountSurfaceDecal('scrap_hazard_stencil', hazardPlate, matHazardDecal, [0.34 * S, 0.18 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Salvage Hazard Beacon Mast (structure toggle + nightMode focal affordance)
  if (L.hasHazardBeacon) {
    const mastBaseY = 0.64 * S;
    const mastTopPos = [-0.14 * S, 1.02 * S, -0.02 * S];
    const mastFootPos = [-0.10 * S, mastBaseY, -0.04 * S];

    const collarGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.068 * S, 0.082 * S, 0.055 * S, 8));
    const collar = makeMesh('scrap_beacon_collar', collarGeo, matDarkIron);
    collar.position.set(mastFootPos[0], mastFootPos[1], mastFootPos[2]);
    animGroup.add(collar);
    collarGeo.dispose();

    makeStrutBetween('scrap_beacon_mast', mastFootPos, mastTopPos, 0.020 * S, matSteel, {
      parent: animGroup, embed: 0.02 * S
    });

    const housingGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBeacon * 1.15, L.rBeacon * 1.28, 0.052 * S, 10));
    const housing = markNamedPart(makeMesh('scrap_beacon_housing', housingGeo, matDarkIron));
    housing.position.set(mastTopPos[0], mastTopPos[1], mastTopPos[2]);
    animGroup.add(housing);
    housingGeo.dispose();

    const domeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBeacon * 0.86, L.rBeacon, 0.095 * S, 10)));
    const dome = markNamedPart(makeMesh('scrap_beacon_dome', domeGeo, matBeacon, false));
    dome.position.set(mastTopPos[0], mastTopPos[1] + 0.068 * S, mastTopPos[2]);
    animGroup.add(dome);
    domeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBeacon * 0.72, L.rBeacon * 0.94, 0.026 * S, 10));
    const cap = makeMesh('scrap_beacon_cap', capGeo, matDarkIron);
    cap.position.set(mastTopPos[0], mastTopPos[1] + 0.122 * S, mastTopPos[2]);
    animGroup.add(cap);
    capGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.16, 0.007 * S, 6, 12);
    const cageRing = makeMesh('scrap_beacon_cage', cageRingGeo, matSteel);
    cageRing.position.set(mastTopPos[0], mastTopPos[1] + 0.068 * S, mastTopPos[2]);
    cageRing.rotation.x = Math.PI * 0.5;
    animGroup.add(cageRing);
    cageRingGeo.dispose();
  }

  // 8. Tertiary Details: Coiled Copper Cable, Bent Rebar Rods, Chunky Rivets & Scrap Shards
  const coilPts = [];
  for (let i = 0; i <= 22; i++) {
    const t = i / 22;
    const ang = t * Math.PI * 4.2;
    const rLoop = (0.11 - t * 0.015) * S;
    coilPts.push([
      -0.28 * S * spread + Math.cos(ang) * rLoop,
      0.34 * S + t * 0.06 * S,
      0.44 * S * spread + Math.sin(ang) * rLoop * 0.72
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.016 * S, 24, 7, { capEnds: true });
  const coilMesh = markNamedPart(makeMesh('scrap_copper_coil', coilGeo, matCopper));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const rebar1Geo = makeTaperedTube([
    [-0.22 * S, 0.28 * S, 0.12 * S],
    [-0.56 * S * spread, 0.58 * S, 0.38 * S * spread],
    [-0.68 * S * spread, 0.64 * S, 0.44 * S * spread]
  ], 0.013 * S, 10, 6, { capEnds: true });
  animGroup.add(makeMesh('scrap_rebar_1', rebar1Geo, matRust));
  rebar1Geo.dispose();

  const rebar2Geo = makeTaperedTube([
    [0.10 * S, 0.32 * S, -0.14 * S],
    [0.24 * S * spread, 0.72 * S, -0.46 * S * spread],
    [0.32 * S * spread, 0.84 * S, -0.54 * S * spread]
  ], 0.012 * S, 10, 6, { capEnds: true });
  animGroup.add(makeMesh('scrap_rebar_2', rebar2Geo, matDarkIron));
  rebar2Geo.dispose();

  // Chunky 1.5x hex nuts & rivets scattered on perimeter plates
  const hexNutGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.022 * S, 6);
  const boltSpots = [
    [0.52 * S * spread, 0.044 * S, 0.46 * S * spread],
    [0.26 * S * spread, 0.044 * S, 0.52 * S * spread],
    [-0.54 * S * spread, 0.046 * S, -0.24 * S * spread],
    [-0.30 * S * spread, 0.046 * S, -0.48 * S * spread]
  ];
  for (let i = 0; i < boltSpots.length; i++) {
    const b = makeMesh(`scrap_hex_nut_${i + 1}`, hexNutGeo, i % 2 === 0 ? matCopper : matSteel);
    b.position.set(boltSpots[i][0], boltSpots[i][1], boltSpots[i][2]);
    b.rotation.y = rand() * Math.PI;
    animGroup.add(b);
  }
  hexNutGeo.dispose();

  // Jagged scrap shards nestled around base perimeter (micro-tilted, grounded >= 0.01*S)
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.18 * S, 0.042 * S, 0.14 * S, 0.008 * S, 1, 2.4)));
  const shardSpecs = [
    [0.64 * S * spread, 0.032 * S, -0.06 * S * spread, 0.12, 0.85, -0.18, matSteel],
    [-0.64 * S * spread, 0.030 * S, 0.08 * S * spread, -0.10, -0.62, 0.14, matRust],
    [-0.08 * S * spread, 0.034 * S, -0.64 * S * spread, 0.14, 0.34, 0.08, matPaint]
  ];
  for (let i = 0; i < shardSpecs.length; i++) {
    const [sx, sy, sz, rx, ry, rz, mat] = shardSpecs[i];
    const sh = makeMesh(`scrap_shard_${i + 1}`, shardGeo, mat);
    sh.position.set(sx, sy, sz);
    sh.rotation.set(rx, ry, rz);
    animGroup.add(sh);
  }
  shardGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0.06 * S, 0.74 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.56 * S * spread, 0.04 * S, 0.42 * S * spread], [0, 0.4, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.52 * S * spread, 0.04 * S, -0.44 * S * spread], [0, -0.6, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_scrap_pile_main',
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