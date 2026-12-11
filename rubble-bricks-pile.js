// Asset: rubble_bricks_pile | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'rubble_bricks_pile',
  name: 'Pile of Rubble Bricks',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'cover_barrier', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['rubble', 'bricks', 'debris', 'ruins', 'construction', 'cover', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat brick perch near the rubble crest for stacking crates, lanterns, or pickups',
    front_entry: 'Front ground edge for snapping barricade cones, signage, or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_city',
      options: ['terracotta_city', 'ash_ruin', 'sandstone_fort']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasRebarAndBeam: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyBeacon: {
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
      label: 'Terracotta City Rubble',
      values: { colorway: 'terracotta_city', accentColor: '', pileSpread: 1.05, hasRebarAndBeam: true, hasSafetyBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ash Brick Heap',
      values: { colorway: 'ash_ruin', accentColor: '', pileSpread: 0.80, hasRebarAndBeam: false, hasSafetyBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Demolition Mound',
      values: { colorway: 'terracotta_city', accentColor: '', pileSpread: 1.35, hasRebarAndBeam: true, hasSafetyBeacon: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Night Hazard Rubble',
      values: { colorway: 'ash_ruin', accentColor: '#FF9E2C', pileSpread: 1.10, hasRebarAndBeam: true, hasSafetyBeacon: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sandstone Fort Ruins',
      values: { colorway: 'sandstone_fort', accentColor: '#00E5FF', pileSpread: 1.25, hasRebarAndBeam: false, hasSafetyBeacon: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'broken_concrete_slab',
    'wooden_debris_barricade',
    'cracked_brick_wall_segment',
    'construction_hazard_cone'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_city', 'ash_ruin', 'sandstone_fort'], 'terracotta_city');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileSpread = clamp(options.pileSpread, 0.80, 1.35, 1.05);
  const hasRebarAndBeam = options.hasRebarAndBeam !== undefined ? Boolean(options.hasRebarAndBeam) : true;
  const hasSafetyBeacon = options.hasSafetyBeacon !== undefined ? Boolean(options.hasSafetyBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileSpread, hasRebarAndBeam, hasSafetyBeacon, nightMode, scale: scaleVal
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
    terracotta_city: {
      mound: '#7A756E',
      brickPrimary: '#B8543B',
      brickAlt: '#8C3E2D',
      concrete: '#8A9099',
      timber: '#9C6B3F',
      iron: '#3A414A',
      brass: '#D4A24C',
      beacon: '#FF9E2C'
    },
    ash_ruin: {
      mound: '#52565E',
      brickPrimary: '#6F6864',
      brickAlt: '#4B484A',
      concrete: '#727A84',
      timber: '#6E4726',
      iron: '#2E333B',
      brass: '#B89B5E',
      beacon: '#FF9E2C'
    },
    sandstone_fort: {
      mound: '#A68F72',
      brickPrimary: '#CFA778',
      brickAlt: '#A37C52',
      concrete: '#C2B199',
      timber: '#8A5B36',
      iron: '#45484F',
      brass: '#D9A74A',
      beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_city;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const moundRx = 0.72 * pileSpread * S;
  const moundRz = 0.58 * pileSpread * S;
  const moundH = 0.44 * S;
  const brickW = 0.24 * S;
  const brickH = 0.105 * S;
  const brickD = 0.125 * S;
  const beamW = 0.64 * S;
  const beamH = 0.15 * S;
  const beamD = 0.22 * S;
  const beaconBaseY = moundH + brickH * 0.55;
  const beaconX = 0.12 * pileSpread * S;
  const beaconZ = -0.04 * pileSpread * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.38);

  const L = strictLayout({
    S, moundRx, moundRz, moundH, brickW, brickH, brickD,
    beamW, beamH, beamD, beaconBaseY, beaconX, beaconZ, smooth
  });

  const matMound = makeMat('mat_rubble_mound', 'stone_mineral', {
    color: pal.mound, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matBrickPrimary = makeMat('mat_brick_primary', 'primary_surface', {
    color: pal.brickPrimary, roughness: 0.84, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matBrickAlt = makeMat('mat_brick_alt', 'secondary_trim', {
    color: pal.brickAlt, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matConcrete = makeMat('mat_concrete_slab', 'stone_mineral', {
    color: pal.concrete, roughness: 0.86, metalness: 0.03, microKind: 'stone', weathering: 'subtle'
  });
  const matTimber = makeMat('mat_timber_plank', 'wood_natural', {
    color: pal.timber, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rebar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_city;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_rubble_mound) matByName.mat_rubble_mound.color.set(p.mound);
    if (matByName.mat_brick_primary) matByName.mat_brick_primary.color.set(p.brickPrimary);
    if (matByName.mat_brick_alt) matByName.mat_brick_alt.color.set(p.brickAlt);
    if (matByName.mat_concrete_slab) matByName.mat_concrete_slab.color.set(p.concrete);
    if (matByName.mat_timber_plank) matByName.mat_timber_plank.color.set(p.timber);
    if (matByName.mat_rebar_iron) matByName.mat_rebar_iron.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  const moundGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.moundRx, 0],
    [L.moundRx * 0.95, L.moundH * 0.22],
    [L.moundRx * 0.76, L.moundH * 0.56],
    [L.moundRx * 0.46, L.moundH * 0.86],
    [L.moundRx * 0.18, L.moundH * 0.98],
    [0, L.moundH]
  ], 14, [1.0, 1.0, L.moundRz / L.moundRx])));
  const moundBase = markNamedPart(makeMesh('rubble_mound_base', moundGeo, matMound));
  animGroup.add(moundBase);
  moundGeo.dispose();

  const shoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.moundRx * 0.52, 0],
    [L.moundRx * 0.45, L.moundH * 0.34],
    [L.moundRx * 0.26, L.moundH * 0.62],
    [0, L.moundH * 0.70]
  ], 10, [1.0, 1.0, 0.86])));
  const moundShoulder = markNamedPart(makeMesh('rubble_mound_shoulder', shoulderGeo, matMound));
  moundShoulder.position.set(-L.moundRx * 0.36, 0, L.moundRz * 0.22);
  animGroup.add(moundShoulder);
  shoulderGeo.dispose();

  const wallBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brickW * 1.65, L.brickH * 2.15, L.brickD * 1.45, 0.016 * S, { segments: 2, smoothness: L.smooth }));
  const wallChunkFront = markNamedPart(makeMesh('wall_chunk_front', wallBlockGeo, matConcrete));
  wallChunkFront.position.set(-0.14 * pileSpread * S, L.moundH * 0.56, 0.14 * pileSpread * S);
  wallChunkFront.rotation.set(0.22, 0.38, -0.18);
  animGroup.add(wallChunkFront);

  const wallChunkRear = markNamedPart(makeMesh('wall_chunk_rear', wallBlockGeo, matConcrete));
  wallChunkRear.position.set(0.18 * pileSpread * S, L.moundH * 0.50, -0.22 * pileSpread * S);
  wallChunkRear.rotation.set(-0.24, -0.52, 0.15);
  animGroup.add(wallChunkRear);
  wallBlockGeo.dispose();

  const brickFullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brickW, L.brickH, L.brickD, 0.014 * S, { segments: 2, smoothness: L.smooth }));
  const brickHalfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.brickW * 0.58, L.brickH, L.brickD, 0.013 * S, { segments: 2, smoothness: L.smooth }));

  const brickSpecs = [
    [-0.48, 0.072, 0.34, 0.06, 0.42, -0.08, false, 0],
    [-0.18, 0.072, 0.46, 0.05, -0.25, 0.06, false, 1],
    [0.16, 0.074, 0.44, -0.07, 0.31, -0.05, true, 0],
    [0.48, 0.072, 0.26, 0.05, -0.62, 0.08, false, 1],
    [0.54, 0.074, -0.10, -0.06, 0.85, -0.07, false, 0],
    [0.34, 0.072, -0.40, 0.05, -0.45, 0.06, true, 1],
    [-0.08, 0.074, -0.46, -0.06, 0.18, -0.05, false, 0],
    [-0.44, 0.072, -0.32, 0.06, 0.72, 0.07, false, 1],
    [-0.56, 0.074, 0.02, -0.05, -0.92, -0.06, true, 0],
    [-0.32, 0.23, 0.24, 0.28, 0.55, -0.22, false, 1],
    [0.04, 0.24, 0.30, 0.32, -0.18, 0.14, false, 0],
    [0.34, 0.22, 0.12, 0.22, -0.78, -0.26, false, 0],
    [0.24, 0.24, -0.24, -0.26, 0.48, 0.20, true, 1],
    [-0.14, 0.25, -0.28, -0.30, -0.35, -0.18, false, 0],
    [-0.36, 0.24, -0.06, 0.18, 1.05, 0.28, false, 1],
    [-0.14, 0.40, 0.08, 0.12, 0.26, -0.14, false, 0],
    [0.14, 0.42, -0.02, -0.05, -0.32, 0.06, false, 1],
    [-0.02, 0.46, -0.14, -0.14, 0.64, 0.12, true, 0]
  ];

  for (let i = 0; i < brickSpecs.length; i++) {
    const [bx, by, bz, rx, ry, rz, isHalf, matIdx] = brickSpecs[i];
    const jitterYaw = (rand() - 0.5) * 0.12;
    const jitterTilt = (rand() - 0.5) * 0.05;
    const mesh = makeMesh(
      `rubble_brick_${i + 1}`,
      isHalf ? brickHalfGeo : brickFullGeo,
      matIdx === 0 ? matBrickPrimary : matBrickAlt
    );
    const yPos = Math.max(L.brickH * 0.5 + 0.014 * S, by * S);
    mesh.position.set(bx * pileSpread * S, yPos, bz * pileSpread * S);
    mesh.rotation.set(rx + jitterTilt, ry + jitterYaw, rz + jitterTilt);
    animGroup.add(mesh);
  }
  brickFullGeo.dispose();
  brickHalfGeo.dispose();

  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.18, freq: 2.6, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 19
  })));
  const rockCoords = [
    [-0.60, 0.058, 0.24, 1.05],
    [0.32, 0.060, 0.38, 0.92],
    [0.52, 0.058, -0.28, 1.10],
    [-0.26, 0.060, -0.44, 0.96],
    [0.02, 0.36, 0.16, 0.85]
  ];
  for (let ri = 0; ri < rockCoords.length; ri++) {
    const [rx, ry, rz, rSc] = rockCoords[ri];
    const rock = makeMesh(`mortar_chunk_${ri + 1}`, rockGeo, matConcrete);
    rock.position.set(rx * pileSpread * S, ry * S, rz * pileSpread * S);
    rock.rotation.set(0.15 * ri, 0.9 * ri, 0.1 * ri);
    rock.scale.set(rSc, rSc, rSc);
    animGroup.add(rock);
  }
  rockGeo.dispose();

  if (hasRebarAndBeam) {
    const beamGroup = new THREE.Group();
    beamGroup.name = 'concrete_beam_assembly';
    beamGroup.position.set(-0.22 * pileSpread * S, L.moundH * 0.78, 0.16 * pileSpread * S);
    beamGroup.rotation.set(0.24, 0.42, -0.34);
    animGroup.add(beamGroup);

    const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.018 * S, { segments: 2, smoothness: 2.45 }));
    const beamMesh = markNamedPart(makeMesh('concrete_beam_slab', beamGeo, matConcrete));
    beamGroup.add(beamMesh);
    beamGeo.dispose();

    const rebarPaths = [
      [[L.beamW * 0.42, 0.025 * S, 0.045 * S], [L.beamW * 0.64, 0.055 * S, 0.075 * S], [L.beamW * 0.82, 0.020 * S, 0.12 * S]],
      [[L.beamW * 0.42, -0.022 * S, -0.045 * S], [L.beamW * 0.66, -0.015 * S, -0.075 * S], [L.beamW * 0.86, 0.035 * S, -0.05 * S]],
      [[-L.beamW * 0.42, 0.015 * S, 0.010 * S], [-L.beamW * 0.62, 0.045 * S, -0.030 * S], [-L.beamW * 0.76, 0.010 * S, -0.07 * S]]
    ];
    for (let bi = 0; bi < rebarPaths.length; bi++) {
      const rGeo = makeTaperedTube(rebarPaths[bi], [0.013 * S, 0.012 * S, 0.010 * S], 10, 6, { capEnds: true });
      const rebar = makeMesh(`rebar_rod_${bi + 1}`, rGeo, matIron);
      beamGroup.add(rebar);
      rGeo.dispose();
    }

    const plankGroup = new THREE.Group();
    plankGroup.name = 'timber_plank_group';
    plankGroup.position.set(0.32 * pileSpread * S, L.moundH * 0.44, -0.18 * pileSpread * S);
    plankGroup.rotation.set(-0.36, -0.68, 0.28);
    animGroup.add(plankGroup);

    const plankGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, 0.044 * S, 0.15 * S, 0.008 * S, { segments: 2, smoothness: 2.35 }));
    const plankMesh = markNamedPart(makeMesh('timber_plank', plankGeo, matTimber));
    plankGroup.add(plankMesh);
    plankGeo.dispose();

    const nailGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const [ni, nx, nz] of [[1, -0.20, 0.032], [2, 0.21, -0.028]]) {
      const nail = makeMesh(`plank_nail_${ni}`, nailGeo, matBrass);
      nail.position.set(nx * S, 0.022 * S, nz * S);
      plankGroup.add(nail);
    }
    nailGeo.dispose();

    const hazardGroup = new THREE.Group();
    hazardGroup.name = 'hazard_plate_group';
    hazardGroup.position.set(0.30 * pileSpread * S, 0.18 * S, 0.32 * pileSpread * S);
    hazardGroup.rotation.set(-0.42, 0.34, -0.08);
    animGroup.add(hazardGroup);

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.17 * S, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.45 }));
    const hazardPlate = markNamedPart(makeMesh('hazard_plate', plateGeo, matIron));
    hazardGroup.add(hazardPlate);
    plateGeo.dispose();

    const matHazardDecal = makeCanvasDecal('mat_hazard_stencil', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E6B232';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#262A30';
      for (let sx = -h; sx < w + h; sx += 36) {
        ctx2d.beginPath();
        ctx2d.moveTo(sx, 0);
        ctx2d.lineTo(sx + 18, 0);
        ctx2d.lineTo(sx - 18, h);
        ctx2d.lineTo(sx - 36, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#E6B232';
      ctx2d.fillRect(16, h * 0.25, w - 32, h * 0.50);
      ctx2d.strokeStyle = '#262A30';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(16, h * 0.25, w - 32, h * 0.50);
      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CAUTION', w * 0.5, h * 0.51, w - 48);
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });
    mountSurfaceDecal('hazard_plate_decal', hazardPlate, matHazardDecal, [0.26 * S, 0.135 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: hazardGroup
    });
  }

  if (hasSafetyBeacon) {
    const beaconGroup = new THREE.Group();
    beaconGroup.name = 'safety_beacon_assembly';
    beaconGroup.position.set(L.beaconX, L.beaconBaseY, L.beaconZ);
    beaconGroup.rotation.set(0.04, -0.35, -0.05);
    animGroup.add(beaconGroup);

    const bBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.095 * S, 0],
      [0.092 * S, 0.045 * S],
      [0.078 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 12));
    const bBase = markNamedPart(makeMesh('beacon_base', bBaseGeo, matIron));
    beaconGroup.add(bBase);
    bBaseGeo.dispose();

    const bCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.060 * S],
      [0.084 * S, 0.060 * S],
      [0.084 * S, 0.088 * S],
      [0.068 * S, 0.094 * S],
      [0, 0.094 * S]
    ], 12));
    const bCollar = makeMesh('beacon_collar', bCollarGeo, matBrass);
    beaconGroup.add(bCollar);
    bCollarGeo.dispose();

    const bCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    const bCore = markNamedPart(makeMesh('beacon_core', bCoreGeo, matBeaconCore, false));
    bCore.position.set(0, 0.148 * S, 0);
    beaconGroup.add(bCore);
    bCoreGeo.dispose();

    const bGlassGeo = makeLatheProfile([
      [0, 0.086 * S],
      [0.064 * S, 0.086 * S],
      [0.068 * S, 0.155 * S],
      [0.052 * S, 0.205 * S],
      [0, 0.218 * S]
    ], 14);
    const bGlass = makeMesh('beacon_glass', bGlassGeo, matGlass, false);
    beaconGroup.add(bGlass);
    bGlassGeo.dispose();

    const bCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.205 * S],
      [0.072 * S, 0.205 * S],
      [0.066 * S, 0.232 * S],
      [0.036 * S, 0.246 * S],
      [0, 0.246 * S]
    ], 12));
    const bCap = makeMesh('beacon_cap', bCapGeo, matIron);
    beaconGroup.add(bCap);
    bCapGeo.dispose();

    for (const [si, ang] of [[1, 0], [2, Math.PI * 0.5], [3, Math.PI], [4, Math.PI * 1.5]]) {
      const cx = Math.cos(ang) * 0.074 * S;
      const cz = Math.sin(ang) * 0.074 * S;
      const cxTop = Math.cos(ang) * 0.062 * S;
      const czTop = Math.sin(ang) * 0.062 * S;
      makeStrutBetween(`beacon_guard_${si}`, [cx, 0.078 * S, cz], [cxTop, 0.214 * S, czTop], 0.008 * S, matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: beaconGroup
      });
    }

    const bailGeo = makeTaperedTube([
      [-0.068 * S, 0.220 * S, 0],
      [-0.048 * S, 0.285 * S, 0],
      [0, 0.302 * S, 0],
      [0.048 * S, 0.285 * S, 0],
      [0.068 * S, 0.220 * S, 0]
    ], 0.009 * S, 10, 6, { capEnds: true });
    const bBail = makeMesh('beacon_handle', bailGeo, matIron);
    beaconGroup.add(bBail);
    bailGeo.dispose();
  }

  addSocket('top_stack', animGroup, [-0.14 * pileSpread * S, L.moundH + L.brickH * 0.65, 0.08 * pileSpread * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.moundRz + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rubble_mound',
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