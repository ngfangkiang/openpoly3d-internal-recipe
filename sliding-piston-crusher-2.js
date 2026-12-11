// Asset: sliding_piston_crusher | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sliding hydraulic piston crusher hazard with prismatic ram, override lever, pressure gauge & optional spikes.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'sliding_piston_crusher',
  name: 'Sliding Piston Crusher',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'prismatic_crusher', 'customizable_colorway'],
  sceneTags: ['trap', 'crusher', 'piston', 'hydraulic', 'hazard', 'trigger', 'industrial', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of crusher housing for mounting warning signs or small props',
    slot_1: 'Front center of sliding crusher ram face for impact sparks or shockwave VFX',
    slot_2: 'Rear hydraulic manifold port for attaching external pressure pipes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'foundry_iron', 'arcane_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    strokeLength: {
      type: 'number',
      group: 'proportion',
      default: 0.75,
      min: 0.45,
      max: 1.10,
      step: 0.05
    },
    hasSpikes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Hazard Yellow Spiked Crusher',
      values: { colorway: 'hazard_yellow', accentColor: '', strokeLength: 0.75, hasSpikes: true, extendAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flat Press',
      values: { colorway: 'foundry_iron', accentColor: '', strokeLength: 0.45, hasSpikes: false, extendAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Extended Ram',
      values: { colorway: 'hazard_yellow', accentColor: '', strokeLength: 1.10, hasSpikes: true, extendAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Active Foundry Trap',
      values: { colorway: 'foundry_iron', accentColor: '#00E5FF', strokeLength: 0.85, hasSpikes: true, extendAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arcane Bronze Flat Anvil',
      values: { colorway: 'arcane_bronze', accentColor: '#FF9E2C', strokeLength: 0.95, hasSpikes: false, extendAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'floor_pressure_plate',
    'hydraulic_pipe_valve',
    'industrial_hazard_barrier',
    'wall_spike_launcher'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'foundry_iron', 'arcane_bronze'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const strokeLength = clamp(options.strokeLength, 0.45, 1.10, 0.75);
  const hasSpikes = options.hasSpikes !== undefined ? Boolean(options.hasSpikes) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, strokeLength, hasSpikes, extendAmount, nightMode, scale: scaleVal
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
    hazard_yellow: {
      housing: '#E0A628',
      darkIron: '#363D47',
      ramBody: '#48505C',
      chrome: '#C8D3DF',
      brass: '#D4A24C',
      base: '#4C525C',
      rubber: '#262A30',
      leverGrip: '#D93B3B',
      beacon: '#FF9E2C'
    },
    foundry_iron: {
      housing: '#4A5462',
      darkIron: '#2C313A',
      ramBody: '#3A424E',
      chrome: '#B8C4D0',
      brass: '#C99646',
      base: '#3E434C',
      rubber: '#22262C',
      leverGrip: '#E64545',
      beacon: '#FF3B6B'
    },
    arcane_bronze: {
      housing: '#8F6438',
      darkIron: '#35312E',
      ramBody: '#5E4632',
      chrome: '#D6C7A9',
      brass: '#E0B24F',
      base: '#4E4B48',
      rubber: '#2B2624',
      leverGrip: '#2F6FD6',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const strokeLen = strokeLength * S;
  const baseW = 1.16 * S;
  const baseH = 0.16 * S;
  const baseD = (0.96 + strokeLength * 0.42) * S;
  const houseW = 0.92 * S;
  const houseH = 0.84 * S;
  const houseD = baseD - 0.14 * S;
  const houseZ = -0.02 * S;
  const houseCenterY = baseH + houseH * 0.5 - 0.012 * S;
  const houseTopY = houseCenterY + houseH * 0.5;
  const houseFrontZ = houseZ + houseD * 0.5;
  const houseRearZ = houseZ - houseD * 0.5;
  const pistonAxisY = houseCenterY + 0.02 * S;
  const pistonRestZ = houseFrontZ + 0.14 * S;
  const rodLen = strokeLen + 0.24 * S;
  const headW = 0.88 * S;
  const headH = 0.78 * S;
  const headD = 0.22 * S;
  const rRod = 0.115 * S;
  const rGuide = 0.036 * S;
  const rGauge = 0.095 * S;
  const rBeacon = 0.068 * S;
  const rHose = 0.024 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);
  const bevelSeg = roleProfile.bevelSegments || 2;

  const L = strictLayout({
    S, strokeLen, baseW, baseH, baseD,
    houseW, houseH, houseD, houseZ, houseCenterY, houseTopY, houseFrontZ, houseRearZ,
    pistonAxisY, pistonRestZ, rodLen, headW, headH, headD,
    rRod, rGuide, rGauge, rBeacon, rHose, smoothness, bevelSeg
  });

  const matBase = makeMat('mat_crusher_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'stone'
  });
  const matHousing = makeMat('mat_crusher_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkIron = makeMat('mat_crusher_iron', 'secondary_trim', {
    color: pal.darkIron, roughness: 0.54, metalness: 0.48, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matRamBody = makeMat('mat_crusher_ram', 'secondary_trim', {
    color: pal.ramBody, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_crusher_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_crusher_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_crusher_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matLeverGrip = makeMat('mat_crusher_grip', 'cloth_accent', {
    color: pal.leverGrip, roughness: 0.36, metalness: 0.08
  });
  const matBeacon = makeMat('mat_crusher_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_crusher_base) matByName.mat_crusher_base.color.set(p.base);
    if (matByName.mat_crusher_housing) matByName.mat_crusher_housing.color.set(p.housing);
    if (matByName.mat_crusher_iron) matByName.mat_crusher_iron.color.set(p.darkIron);
    if (matByName.mat_crusher_ram) matByName.mat_crusher_ram.color.set(p.ramBody);
    if (matByName.mat_crusher_chrome) matByName.mat_crusher_chrome.color.set(p.chrome);
    if (matByName.mat_crusher_brass) matByName.mat_crusher_brass.color.set(p.brass);
    if (matByName.mat_crusher_rubber) matByName.mat_crusher_rubber.color.set(p.rubber);
    if (matByName.mat_crusher_grip) matByName.mat_crusher_grip.color.set(p.leverGrip);
    if (matByName.mat_crusher_beacon) {
      matByName.mat_crusher_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_crusher_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_crusher_beacon, bHex, 1.55);
    }
  });

  // 1. Anchored Base Plinth & Bolts
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, L.bevelSeg, L.smoothness);
  const baseSlab = markNamedPart(makeMesh('crusher_base_plinth', baseGeo, matBase));
  baseSlab.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseSlab);
  baseGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.055 * S, 0.20 * S, 0.012 * S, 1, 2.6));
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.026 * S, 0.016 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
  ], 6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`crusher_anchor_pad_${tag}`, footPadGeo, matDarkIron);
      pad.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.baseH + 0.014 * S, sz * (L.baseD * 0.5 - 0.095 * S));
      animGroup.add(pad);

      const bolt = makeMesh(`crusher_anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.095 * S), L.baseH + 0.036 * S, sz * (L.baseD * 0.5 - 0.095 * S));
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  // 2. Main Hydraulic Cylinder Housing
  const houseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.042 * S, L.bevelSeg, L.smoothness));
  const housingMesh = markNamedPart(makeMesh('crusher_main_housing', houseGeo, matHousing));
  housingMesh.position.set(0, L.houseCenterY, L.houseZ);
  animGroup.add(housingMesh);
  houseGeo.dispose();

  // Side Recessed Cooling Bays (+X and -X)
  for (const sx of [-1, 1]) {
    const faceDir = sx > 0 ? '+x' : '-x';
    const panelGeo = makeRecessedPanel(0.064 * S, L.houseH * 0.56, L.houseD * 0.54, 0.048 * S, 0.026 * S, 0.010 * S, { upAxis: faceDir });
    const panelMesh = makeMesh(`crusher_side_bay_${sx > 0 ? 'l' : 'r'}`, panelGeo, matDarkIron);
    panelMesh.position.set(sx * (L.houseW * 0.5 + 0.004 * S), L.houseCenterY - 0.02 * S, L.houseZ - 0.02 * S);
    animGroup.add(panelMesh);
    panelGeo.dispose();
  }

  // Top Structural Ribs & Hazard Inspection Plate
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW + 0.036 * S, 0.062 * S, 0.075 * S, 0.014 * S, 1, 2.6));
  for (const [ri, zFrac] of [[1, -0.32], [2, 0.02], [3, 0.34]]) {
    const rib = makeMesh(`crusher_top_rib_${ri}`, ribGeo, matDarkIron);
    rib.position.set(0, L.houseTopY + 0.012 * S, L.houseZ + L.houseD * zFrac);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const topPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.024 * S, 0.22 * S, 0.008 * S, 1, 2.8));
  const topPlate = makeMesh('crusher_top_stencil_plate', topPlateGeo, matDarkIron);
  topPlate.position.set(0.08 * S, L.houseTopY + 0.008 * S, L.houseZ + L.houseD * 0.18);
  animGroup.add(topPlate);
  topPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_crusher_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.55, h);
      ctx2d.lineTo(x - h * 0.55, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(28, h * 0.26, w - 56, h * 0.48);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(28, h * 0.26, w - 56, h * 0.48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // CRUSHER', w * 0.5, h * 0.52, w - 76);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('crusher_top_hazard_decal', topPlate, matHazardDecal, [0.36 * S, 0.17 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Hydraulic Manifold & Pressure Hoses (Back-3/4 Polish)
  const maniGeo = makeLatheProfile([
    [0, -0.26 * S], [0.11 * S, -0.26 * S], [0.13 * S, -0.22 * S], [0.13 * S, 0.22 * S], [0.11 * S, 0.26 * S], [0, 0.26 * S]
  ], 14);
  maniGeo.rotateZ(Math.PI * 0.5);
  const rearManifold = markNamedPart(makeMesh('crusher_rear_manifold', maniGeo, matDarkIron));
  rearManifold.position.set(0, L.pistonAxisY - 0.04 * S, L.houseRearZ - 0.075 * S);
  animGroup.add(rearManifold);
  maniGeo.dispose();

  const portCapGeo = makeLatheProfile([
    [0, 0], [0.082 * S, 0], [0.082 * S, 0.032 * S], [0.056 * S, 0.032 * S], [0.056 * S, 0.068 * S], [0, 0.068 * S]
  ], 12);
  portCapGeo.rotateX(-Math.PI * 0.5);
  const rearPortCap = makeMesh('crusher_rear_port_flange', portCapGeo, matBrass);
  rearPortCap.position.set(0, L.pistonAxisY - 0.04 * S, L.houseRearZ - 0.175 * S);
  animGroup.add(rearPortCap);
  portCapGeo.dispose();

  for (const sx of [-1, 1]) {
    const hosePts = [
      [sx * 0.18 * S, L.pistonAxisY - 0.04 * S, L.houseRearZ - 0.08 * S],
      [sx * 0.26 * S, L.pistonAxisY + 0.10 * S, L.houseRearZ - 0.15 * S],
      [sx * 0.24 * S, L.houseTopY - 0.08 * S, L.houseRearZ - 0.08 * S],
      [sx * 0.22 * S, L.houseTopY - 0.10 * S, L.houseRearZ + 0.03 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 14, 8, { profile: 'round', capEnds: true });
    const hoseMesh = makeMesh(`crusher_rear_hose_${sx > 0 ? 'l' : 'r'}`, hoseGeo, matRubber);
    animGroup.add(hoseMesh);
    hoseGeo.dispose();
  }

  // 3. Front Octagonal Hydraulic Collar & Guide Bushings
  const cR = 0.28 * S;
  const cCut = 0.19 * S;
  const octPts = [
    [-cCut, cR], [cCut, cR], [cR, cCut], [cR, -cCut],
    [cCut, -cR], [-cCut, -cR], [-cR, -cCut], [-cR, cCut]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.11 * S, 0.016 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  const frontCollar = markNamedPart(makeMesh('crusher_front_collar', collarGeo, matDarkIron));
  frontCollar.position.set(0, L.pistonAxisY, L.houseFrontZ + 0.032 * S);
  animGroup.add(frontCollar);
  collarGeo.dispose();

  const cBoltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.026 * S], [0, 0.026 * S]], 6);
  cBoltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cb = makeMesh(`crusher_collar_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cBoltGeo, matBrass);
      cb.position.set(sx * 0.185 * S, L.pistonAxisY + sy * 0.185 * S, L.houseFrontZ + 0.088 * S);
      animGroup.add(cb);
    }
  }
  cBoltGeo.dispose();

  const bushGeo = makeLatheProfile([
    [0, -0.04 * S], [0.068 * S, -0.04 * S], [0.068 * S, 0.045 * S], [0.056 * S, 0.065 * S], [0, 0.065 * S]
  ], 12);
  bushGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const bush = makeMesh(`crusher_guide_bushing_${sx > 0 ? 'l' : 'r'}`, bushGeo, matBrass);
    bush.position.set(sx * 0.30 * S, L.pistonAxisY, L.houseFrontZ + 0.024 * S);
    animGroup.add(bush);
  }
  bushGeo.dispose();

  // 4. Sliding Piston Ram (Prismatic Slide Pivot + Offset)
  const pistonRamPivot = markNamedPart(mountPivotAtLocal('piston_ram_pivot', animGroup, [0, L.pistonAxisY, L.pistonRestZ], {
    role: 'piston_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.strokeLen] },
    defaultOpenRatio: extendAmount
  }));
  const pistonRamOffset = makeOffsetGroup(pistonRamPivot, 'piston_ram_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, extendAmount * L.strokeLen]
  });

  // Main Chrome Hydraulic Shaft (always stays embedded in housing)
  const mainRodGeo = makeLatheProfile([
    [0, 0], [L.rRod, 0], [L.rRod, L.rodLen], [0, L.rodLen]
  ], 16);
  mainRodGeo.rotateX(-Math.PI * 0.5);
  const mainRodMesh = markNamedPart(makeMesh('crusher_piston_rod', mainRodGeo, matChrome));
  mainRodMesh.position.set(0, 0, 0.025 * S);
  pistonRamOffset.add(mainRodMesh);
  mainRodGeo.dispose();

  // Rear Rod Mounting Boss
  const bossGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.38, 0], [L.rRod * 1.38, 0.048 * S], [L.rRod * 1.18, 0.064 * S], [0, 0.064 * S]
  ], 14);
  bossGeo.rotateX(-Math.PI * 0.5);
  const rodBoss = makeMesh('crusher_ram_rod_boss', bossGeo, matDarkIron);
  rodBoss.position.set(0, 0, 0.015 * S);
  pistonRamOffset.add(rodBoss);
  bossGeo.dispose();

  // Twin Side Guide Rods
  const guideRodGeo = makeLatheProfile([
    [0, 0], [L.rGuide, 0], [L.rGuide, L.rodLen], [0, L.rodLen]
  ], 12);
  guideRodGeo.rotateX(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const gRod = makeMesh(`crusher_guide_rod_${sx > 0 ? 'l' : 'r'}`, guideRodGeo, matChrome);
    gRod.position.set(sx * 0.30 * S, 0, 0.025 * S);
    pistonRamOffset.add(gRod);
  }
  guideRodGeo.dispose();

  // Chunky Crusher Ram Block
  const ramBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.032 * S, L.bevelSeg, L.smoothness));
  const ramBlock = markNamedPart(makeMesh('crusher_ram_head', ramBlockGeo, matRamBody));
  ramBlock.position.set(0, 0, L.headD * 0.5);
  pistonRamOffset.add(ramBlock);
  ramBlockGeo.dispose();

  // Reinforced Top/Bottom Hazard Bumper Flanges on Ram Head
  const hFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.04 * S, 0.085 * S, L.headD * 0.72, 0.016 * S, 1, 2.6));
  for (const sy of [-1, 1]) {
    const fl = makeMesh(`crusher_ram_flange_${sy > 0 ? 't' : 'b'}`, hFlangeGeo, matHousing);
    fl.position.set(0, sy * (L.headH * 0.5 - 0.024 * S), L.headD * 0.54);
    pistonRamOffset.add(fl);
  }
  hFlangeGeo.dispose();

  // Front Strike Anvil Plate
  const anvilGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.80, 0.056 * S, 0.014 * S, 1, 2.8));
  const anvilPlate = markNamedPart(makeMesh('crusher_anvil_plate', anvilGeo, matDarkIron));
  anvilPlate.position.set(0, 0, L.headD + 0.016 * S);
  pistonRamOffset.add(anvilPlate);
  anvilGeo.dispose();

  // Structure Knob: Impact Spikes vs Waffle Press Ribs
  if (hasSpikes) {
    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.068 * S, 0.165 * S, 4)));
    spikeGeo.rotateX(Math.PI * 0.5);
    const nutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S], [0, 0.026 * S]
    ], 6));
    nutGeo.rotateX(Math.PI * 0.5);

    let sIdx = 1;
    for (const sx of [-0.24, 0, 0.24]) {
      for (const sy of [-0.155, 0.155]) {
        const nut = makeMesh(`crusher_spike_nut_${sIdx}`, nutGeo, matBrass);
        nut.position.set(sx * S, sy * S, L.headD + 0.042 * S);
        pistonRamOffset.add(nut);

        const spike = makeMesh(`crusher_impact_spike_${sIdx}`, spikeGeo, matChrome);
        spike.position.set(sx * S, sy * S, L.headD + 0.125 * S);
        pistonRamOffset.add(spike);
        sIdx++;
      }
    }
    spikeGeo.dispose();
    nutGeo.dispose();
  } else {
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    for (const [bi, by] of [[1, -0.20], [2, 0.20]]) {
      const hBar = makeMesh(`crusher_press_bar_${bi}`, hBarGeo, matBrass);
      hBar.position.set(0, by * S, L.headD + 0.048 * S);
      pistonRamOffset.add(hBar);
    }
    hBarGeo.dispose();

    const matImpactEmblem = makeCanvasDecal('mat_crusher_impact_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2028';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2B83B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.22);
      ctx2d.lineTo(w * 0.76, h * 0.72);
      ctx2d.lineTo(w * 0.24, h * 0.72);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.fillStyle = '#1C2028';
      ctx2d.font = 'bold 78px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('!', w * 0.5, h * 0.56, w * 0.35);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.16 });

    mountSurfaceDecal('crusher_anvil_emblem', anvilPlate, matImpactEmblem, [0.24 * S, 0.24 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.005 * S,
      parent: pistonRamOffset
    });
  }

  // 5. Hero Asymmetry: Side Control Box, Pressure Gauge & Override Lever (+X Side)
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.36 * S, 0.34 * S, 0.016 * S, 1, 2.6));
  const ctrlBox = markNamedPart(makeMesh('crusher_control_box', ctrlBoxGeo, matDarkIron));
  ctrlBox.position.set(L.houseW * 0.5 + 0.048 * S, L.houseCenterY + 0.02 * S, L.houseZ + 0.04 * S);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  // Pressure Gauge Bezel & Dial
  const gaugeDialGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.036 * S], [0, 0.036 * S]
  ], 18);
  gaugeDialGeo.rotateZ(-Math.PI * 0.5);
  const gaugeDial = markNamedPart(makeMesh('crusher_pressure_gauge_body', gaugeDialGeo, matBrass));
  gaugeDial.position.set(L.houseW * 0.5 + 0.095 * S, L.houseCenterY + 0.10 * S, L.houseZ - 0.03 * S);
  animGroup.add(gaugeDial);
  gaugeDialGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGauge * 0.96, 0.014 * S, 8, 18);
  gaugeRimGeo.rotateY(Math.PI * 0.5);
  const gaugeRim = makeMesh('crusher_pressure_gauge_rim', gaugeRimGeo, matBrass);
  gaugeRim.position.set(L.houseW * 0.5 + 0.132 * S, L.houseCenterY + 0.10 * S, L.houseZ - 0.03 * S);
  animGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_crusher_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.lineWidth = 16;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35 * Math.PI, 0.15 * Math.PI);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E222A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E222A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

  mountSurfaceDecal('crusher_pressure_gauge_face', gaugeDial, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Articulated Override Lever Pivot (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.houseW * 0.5 + 0.105 * S, L.houseCenterY - 0.075 * S, L.houseZ + 0.11 * S
  ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: extendAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', {
    rot: [(extendAmount - 0.5) * 0.95, 0, 0]
  });

  const leverHubGeo = makeLatheProfile([[0, -0.025 * S], [0.036 * S, -0.025 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]], 10);
  leverHubGeo.rotateZ(-Math.PI * 0.5);
  leverOffset.add(makeMesh('crusher_lever_hub', leverHubGeo, matBrass));
  leverHubGeo.dispose();

  const leverShaftGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.014 * S, 0.24 * S], [0, 0.24 * S]], 10);
  const leverShaft = makeMesh('crusher_lever_shaft', leverShaftGeo, matChrome);
  leverShaft.position.set(0.022 * S, 0, 0);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverKnobGeo = new THREE.SphereGeometry(0.038 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('crusher_lever_knob', leverKnobGeo, matLeverGrip));
  leverKnob.position.set(0.022 * S, 0.245 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 6. Top-Left Warning Beacon & Status LEDs (-X Top-Rear)
  const beaconX = -0.26 * S;
  const beaconZ = L.houseRearZ + 0.24 * S;
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.038 * S], [0.074 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const beaconBase = makeMesh('crusher_beacon_base', beaconBaseGeo, matDarkIron);
  beaconBase.position.set(beaconX, L.houseTopY - 0.008 * S, beaconZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.068 * S], [L.rBeacon * 0.72, 0.115 * S], [0, 0.132 * S]
  ], 14);
  const beaconDome = markNamedPart(makeMesh('crusher_warning_beacon', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(beaconX, L.houseTopY + 0.048 * S, beaconZ);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(L.rBeacon + 0.018 * S, 0.009 * S, 6, 16, Math.PI);
  for (const [ci, rotY] of [[1, 0], [2, Math.PI * 0.5]]) {
    const cage = makeMesh(`crusher_beacon_cage_${ci}`, cageGeo, matBrass);
    cage.position.set(beaconX, L.houseTopY + 0.056 * S, beaconZ);
    cage.rotation.y = rotY;
    animGroup.add(cage);
  }
  cageGeo.dispose();

  const ledGeo = makeRoundedBox(0.036 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const led = makeMesh(`crusher_status_led_${sx > 0 ? 'l' : 'r'}`, ledGeo, matBeacon, false);
    led.position.set(sx * (L.houseW * 0.5 + 0.006 * S), L.houseCenterY + 0.30 * S, L.houseFrontZ - 0.14 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0.08 * S, L.houseTopY + 0.022 * S, L.houseZ + L.houseD * 0.18], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', pistonRamOffset, [0, 0, L.headD + (hasSpikes ? 0.18 : 0.06) * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [0, L.pistonAxisY - 0.04 * S, L.houseRearZ - 0.24 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([baseSlab, housingMesh], {
    name: 'col_crusher_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([ramBlock, anvilPlate], {
    name: 'col_crusher_ram',
    type: 'box',
    parentNode: pistonRamOffset,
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