// Asset: cellar_bulkhead_doors | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Slanted bilateral cellar bulkhead doors with hollow stairwell, forged strap hinges & padlock
// Rig: hinge_mechanism (door_l_pivot, door_r_pivot) | Align: bottom-only

export const meta = {
  id: 'cellar_bulkhead_doors',
  name: 'Cellar Bulkhead Doors',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'level_transition', 'customizable_colorway'],
  sceneTags: ['cellar', 'bulkhead', 'doors', 'basement', 'hatch', 'entrance', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cellar stairwell landing for lanterns, crates, or descent triggers',
    top_stack: 'Top center of rear masonry header cap for potted plants, lanterns, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_steel',
      options: ['weathered_steel', 'farmhouse_oak', 'crypt_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    doorWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.06,
      max: 1.68,
      step: 0.06
    },
    hasPadlockAndLantern: {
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
      label: 'Weathered Steel Bulkhead',
      values: {
        colorway: 'weathered_steel', accentColor: '', doorWidth: 1.36,
        hasPadlockAndLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0
      }
    },
    compact_min: {
      label: 'Narrow Crypt Hatch',
      values: {
        colorway: 'crypt_iron', accentColor: '', doorWidth: 1.06,
        hasPadlockAndLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80
      }
    },
    grand_max: {
      label: 'Wide Farmhouse Cellar',
      values: {
        colorway: 'farmhouse_oak', accentColor: '', doorWidth: 1.68,
        hasPadlockAndLantern: true, openAmount: 0.7, nightMode: false, scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lantern-Lit Cellar Entry',
      values: {
        colorway: 'crypt_iron', accentColor: '#FF9E2C', doorWidth: 1.42,
        hasPadlockAndLantern: true, openAmount: 0.6, nightMode: true, scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Unlocked Timber Hatch',
      values: {
        colorway: 'farmhouse_oak', accentColor: '#00E5FF', doorWidth: 1.54,
        hasPadlockAndLantern: false, openAmount: 0.9, nightMode: false, scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cellar_wooden_barrel',
    'basement_storm_lantern',
    'stone_foundation_stairs',
    'heavy_iron_padlock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_steel', 'farmhouse_oak', 'crypt_iron'], 'weathered_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const doorWidth = clamp(options.doorWidth, 1.06, 1.68, 1.36);
  const hasPadlockAndLantern = options.hasPadlockAndLantern !== undefined ? Boolean(options.hasPadlockAndLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, doorWidth, hasPadlockAndLantern, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_steel: {
      stone: '#7E858E', cap: '#9AA1AA', door: '#4A6373', doorTrim: '#354854',
      iron: '#363D47', brass: '#D4A24C', step: '#686F78', pit: '#232830', glow: '#FF9E2C'
    },
    farmhouse_oak: {
      stone: '#8B7D6E', cap: '#A89B8C', door: '#8F5E38', doorTrim: '#6A4325',
      iron: '#3A3E44', brass: '#D9A74A', step: '#746A5E', pit: '#26211C', glow: '#FFB347'
    },
    crypt_iron: {
      stone: '#646B75', cap: '#7D8591', door: '#3D444F', doorTrim: '#2B3038',
      iron: '#282D36', brass: '#C79B4B', step: '#505660', pit: '#1B1F26', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = doorWidth * S;
  const totalD = 1.56 * S;
  const halfW = totalW * 0.5;
  const halfD = totalD * 0.5;
  const wallT = 0.14 * S;
  const plinthH = 0.065 * S;
  const rearH = 0.80 * S;
  const frontH = 0.24 * S;
  const headerTopH = rearH + 0.14 * S;
  const innerW = totalW - wallT * 2;
  const slopeStartZ = -halfD + wallT;
  const slopeEndZ = halfD;
  const slopeRunZ = slopeEndZ - slopeStartZ;
  const slopeDropY = rearH - frontH;
  const slopeLen = Math.hypot(slopeRunZ, slopeDropY);
  const slopeAng = Math.atan2(slopeDropY, slopeRunZ);
  const slopeMidZ = (slopeStartZ + slopeEndZ) * 0.5;
  const slopeMidY = (rearH + frontH) * 0.5;
  const leafT = 0.044 * S;
  const leafW = innerW * 0.5 + 0.036 * S;
  const leafLen = slopeLen - 0.036 * S;
  const hingeX = innerW * 0.5 + 0.032 * S;
  const rKnuckle = 0.017 * S;
  const rRivet = 0.010 * S;
  const rHandleTube = 0.012 * S;
  const rShackle = 0.009 * S;

  const L = strictLayout({
    S, totalW, totalD, halfW, halfD, wallT, plinthH, rearH, frontH, headerTopH,
    innerW, slopeStartZ, slopeEndZ, slopeRunZ, slopeDropY, slopeLen, slopeAng,
    slopeMidZ, slopeMidY, leafT, leafW, leafLen, hingeX,
    rKnuckle, rRivet, rHandleTube, rShackle
  });

  const isOak = colorway === 'farmhouse_oak';
  const matStone = makeMat('mat_bulkhead_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matCap = makeMat('mat_bulkhead_cap', 'stone_mineral', {
    color: pal.cap, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matDoor = makeMat('mat_bulkhead_door', isOak ? 'wood_natural' : 'primary_surface', {
    color: pal.door, roughness: isOak ? 0.72 : 0.54, metalness: isOak ? 0.03 : 0.22,
    microTexture: true, microKind: isOak ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matDoorTrim = makeMat('mat_bulkhead_door_trim', 'secondary_trim', {
    color: pal.doorTrim, roughness: isOak ? 0.76 : 0.46, metalness: isOak ? 0.04 : 0.30
  });
  const matIron = makeMat('mat_bulkhead_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_bulkhead_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStep = makeMat('mat_bulkhead_step', 'stone_mineral', {
    color: pal.step, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matPit = makeMat('mat_bulkhead_pit', 'secondary_trim', {
    color: pal.pit, roughness: 0.92, metalness: 0.0
  });
  const matGlow = makeMat('mat_bulkhead_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bulkhead_stone) matByName.mat_bulkhead_stone.color.set(p.stone);
    if (matByName.mat_bulkhead_cap) matByName.mat_bulkhead_cap.color.set(p.cap);
    if (matByName.mat_bulkhead_door) matByName.mat_bulkhead_door.color.set(p.door);
    if (matByName.mat_bulkhead_door_trim) matByName.mat_bulkhead_door_trim.color.set(p.doorTrim);
    if (matByName.mat_bulkhead_iron) matByName.mat_bulkhead_iron.color.set(p.iron);
    if (matByName.mat_bulkhead_brass) matByName.mat_bulkhead_brass.color.set(p.brass);
    if (matByName.mat_bulkhead_step) matByName.mat_bulkhead_step.color.set(p.step);
    if (matByName.mat_bulkhead_pit) matByName.mat_bulkhead_pit.color.set(p.pit);
    if (matByName.mat_bulkhead_glow) {
      matByName.mat_bulkhead_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bulkhead_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bulkhead_glow, gHex, 1.55);
    }
  });

  const masonryGroup = markNamedPart(makeGroup('bulkhead_masonry'));
  animGroup.add(masonryGroup);

  const plinthGeo = makeRecessedPanel(
    L.totalW + 0.12 * S, L.plinthH, L.totalD + 0.12 * S,
    L.wallT + 0.06 * S, L.plinthH * 0.80, 0.012 * S, { upAxis: '+y' }
  );
  const plinthMesh = markNamedPart(makeMesh('bulkhead_plinth', plinthGeo, matCap));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  masonryGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pitFloorGeo = makeRoundedBox(L.innerW - 0.012 * S, 0.018 * S, L.slopeRunZ - L.wallT - 0.012 * S, 0.004 * S, 1, 2.5);
  const pitFloor = makeMesh('cellar_pit_floor', pitFloorGeo, matPit);
  pitFloor.position.set(0, 0.016 * S, (L.slopeStartZ + L.halfD - L.wallT) * 0.5);
  masonryGroup.add(pitFloor);
  pitFloorGeo.dispose();

  const rearWallH = L.headerTopH - L.plinthH;
  const rearWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.024 * S, rearWallH, L.wallT, 0.014 * S, 2, 2.5));
  const rearWall = markNamedPart(makeMesh('rear_header_wall', rearWallGeo, matStone));
  rearWall.position.set(0, L.plinthH + rearWallH * 0.5, -L.halfD + L.wallT * 0.5);
  rearWall.userData.aoOccluder = false;
  masonryGroup.add(rearWall);
  rearWallGeo.dispose();

  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.totalW + 0.072 * S, 0.056 * S, L.wallT + 0.052 * S, 0.012 * S, 2, 2.6));
  const rearCap = markNamedPart(makeMesh('rear_header_cap', rearCapGeo, matCap));
  rearCap.position.set(0, L.headerTopH + 0.028 * S, -L.halfD + L.wallT * 0.5);
  masonryGroup.add(rearCap);
  rearCapGeo.dispose();

  const ventGeo = makeRecessedPanel(0.42 * S, 0.22 * S, 0.032 * S, 0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = makeMesh('rear_foundation_vent', ventGeo, matIron);
  rearVent.position.set(0, L.plinthH + rearWallH * 0.54, -L.halfD - 0.008 * S);
  masonryGroup.add(rearVent);
  ventGeo.dispose();

  const louverGeo = makeRoundedBox(0.32 * S, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`rear_vent_slat_${i + 1}`, louverGeo, matDoorTrim);
    slat.position.set(0, L.plinthH + rearWallH * 0.54 + (i - 1) * 0.044 * S, -L.halfD - 0.012 * S);
    slat.rotation.x = 0.28;
    masonryGroup.add(slat);
  }
  louverGeo.dispose();

  const cheekPts = [
    [L.slopeStartZ, L.plinthH],
    [L.slopeEndZ, L.plinthH],
    [L.slopeEndZ, L.frontH],
    [L.slopeStartZ, L.rearH]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.wallT, 0.010 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));

  const quoinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.12 * S, 0.18 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cheek_wall_${tag}`, cheekGeo, matStone));
    cheek.position.set(sx * (L.halfW - L.wallT * 0.5), 0, 0);
    cheek.userData.aoOccluder = false;
    masonryGroup.add(cheek);

    for (let qi = 0; qi < 3; qi++) {
      const qy = L.plinthH + 0.11 * S + qi * 0.16 * S;
      const quoin = makeMesh(`cheek_quoin_${tag}_${qi + 1}`, quoinGeo, matCap);
      quoin.position.set(sx * (L.halfW + 0.006 * S), qy, -L.halfD + L.wallT + 0.12 * S + (qi % 2) * 0.04 * S);
      masonryGroup.add(quoin);
    }
  }
  cheekGeo.dispose();
  quoinGeo.dispose();

  const frontCurbH = L.frontH - L.plinthH;
  const frontCurbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, frontCurbH, L.wallT, 0.012 * S, 2, 2.5));
  const frontCurb = markNamedPart(makeMesh('front_sill_curb', frontCurbGeo, matStone));
  frontCurb.position.set(0, L.plinthH + frontCurbH * 0.5, L.halfD - L.wallT * 0.5);
  frontCurb.userData.aoOccluder = false;
  masonryGroup.add(frontCurb);
  frontCurbGeo.dispose();

  const kickPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.02 * S, 0.042 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const kickPlate = makeMesh('front_kick_plate', kickPlateGeo, matIron);
  kickPlate.position.set(0, L.frontH - 0.026 * S, L.halfD + 0.006 * S);
  masonryGroup.add(kickPlate);
  kickPlateGeo.dispose();

  const stepCount = 4;
  const stairSpanZ = (L.halfD - L.wallT) - (L.slopeStartZ + 0.24 * S);
  const stepDepth = stairSpanZ / stepCount;
  for (let si = 0; si < stepCount; si++) {
    const stepH = (0.042 + (stepCount - 1 - si) * 0.036) * S;
    const stepZ = (L.halfD - L.wallT) - (si + 0.5) * stepDepth;
    const stepW = L.innerW - 0.024 * S;
    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepDepth - 0.010 * S, 0.008 * S, 1, 2.6));
    const stepMesh = makeMesh(`cellar_step_${si + 1}`, stepGeo, matStep);
    stepMesh.position.set(0, 0.022 * S + stepH * 0.5, stepZ);
    masonryGroup.add(stepMesh);
    stepGeo.dispose();
  }

  const innerFrameGeo = makeRecessedPanel(L.innerW * 0.68, L.rearH * 0.62, 0.036 * S, 0.048 * S, 0.024 * S, 0.008 * S, { upAxis: '+z' });
  const innerDoorFrame = markNamedPart(makeMesh('cellar_inner_door_frame', innerFrameGeo, matDoorTrim));
  innerDoorFrame.position.set(0, 0.025 * S + L.rearH * 0.31, L.slopeStartZ + 0.014 * S);
  masonryGroup.add(innerDoorFrame);
  innerFrameGeo.dispose();

  const underGlowGeo = makeRoundedBox(L.innerW * 0.52, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const underDoorGlow = makeMesh('cellar_threshold_glow', underGlowGeo, matGlow, false);
  underDoorGlow.position.set(0, 0.036 * S, L.slopeStartZ + 0.028 * S);
  masonryGroup.add(underDoorGlow);
  underGlowGeo.dispose();

  if (hasPadlockAndLantern) {
    const lanternGroup = markNamedPart(makeGroup('cellar_wall_lantern'));
    lanternGroup.position.set(L.innerW * 0.5 - 0.038 * S, L.rearH * 0.62, L.slopeStartZ + 0.16 * S);
    masonryGroup.add(lanternGroup);

    const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.09 * S, 0.006 * S, 1, 2.6));
    const backPlate = makeMesh('lantern_backplate', backPlateGeo, matIron);
    backPlate.position.set(0.024 * S, 0, 0);
    lanternGroup.add(backPlate);
    backPlateGeo.dispose();

    const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 1));
    const bulb = makeMesh('lantern_glow_core', bulbGeo, matGlow, false);
    bulb.position.set(-0.020 * S, -0.008 * S, 0);
    lanternGroup.add(bulb);
    bulbGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.048 * S, 0.007 * S, 6, 12);
    for (const cy of [-0.034 * S, 0.022 * S]) {
      const ring = makeMesh(`lantern_cage_ring_${cy > 0 ? 'top' : 'bot'}`, cageRingGeo, matBrass);
      ring.rotation.x = Math.PI * 0.5;
      ring.position.set(-0.020 * S, cy, 0);
      lanternGroup.add(ring);
    }
    cageRingGeo.dispose();
  }

  const slopeFrame = makeGroup('bulkhead_slope_frame');
  slopeFrame.position.set(0, L.slopeMidY, L.slopeMidZ);
  slopeFrame.rotation.x = L.slopeAng;
  animGroup.add(slopeFrame);

  const cheekCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.024 * S, 0.026 * S, L.slopeLen + 0.020 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`cheek_slope_cap_${sx > 0 ? 'l' : 'r'}`, cheekCapGeo, matCap);
    cap.position.set(sx * (L.halfW - L.wallT * 0.5), -0.006 * S, 0);
    slopeFrame.add(cap);
  }
  cheekCapGeo.dispose();

  const headerFlashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + L.wallT * 1.4, 0.024 * S, 0.078 * S, 0.006 * S, 1, 2.8));
  const headerFlash = makeMesh('header_rain_flashing', headerFlashGeo, matIron);
  headerFlash.position.set(0, L.leafT + 0.018 * S, -L.slopeLen * 0.5 + 0.014 * S);
  slopeFrame.add(headerFlash);
  headerFlashGeo.dispose();

  const openRad = openAmount * 1.85;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', slopeFrame, [L.hingeX, L.leafT * 0.5 + 0.008 * S, 0], {
    role: 'door_hinge_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, 0, -openRad] });

  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', slopeFrame, [-L.hingeX, L.leafT * 0.5 + 0.008 * S, 0], {
    role: 'door_hinge_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, 0, openRad] });

  const leafGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW, L.leafT, L.leafLen, 0.010 * S, 2, 2.5));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW - 0.08 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.8));
  const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.72, 0.022 * S, 0.042 * S, 0.005 * S, 1, 2.6));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.leafW * 0.52, 0.014 * S, 0.068 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.11 * S, 10);
  knuckleGeo.rotateX(Math.PI * 0.5);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const escutcheonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.012 * S, 0.16 * S, 0.004 * S, 1, 2.8));
  const handleGeo = makeTaperedTube(
    [
      [0, -0.006 * S, -0.056 * S],
      [0, 0.042 * S, -0.044 * S],
      [0, 0.046 * S, 0.044 * S],
      [0, -0.006 * S, 0.056 * S]
    ],
    L.rHandleTube, 14, 8, { profile: 'round' }
  );

  let rightLeafMesh = null;
  for (const [side, host, sgn] of [['l', doorLOffset, -1], ['r', doorROffset, 1]]) {
    const leafCenterX = sgn * (L.leafW * 0.5 - 0.006 * S);
    const leafMesh = markNamedPart(makeMesh(`door_leaf_${side}`, leafGeo, matDoor));
    leafMesh.position.set(leafCenterX, 0, 0);
    host.add(leafMesh);
    if (side === 'r') rightLeafMesh = leafMesh;

    for (let ri = 0; ri < 4; ri++) {
      const rz = (-0.36 + ri * 0.24) * L.leafLen;
      const rib = makeMesh(`door_rib_${side}_${ri + 1}`, ribGeo, matDoorTrim);
      rib.position.set(leafCenterX, L.leafT * 0.5 + 0.006 * S, rz);
      host.add(rib);
    }

    const underBrace = makeMesh(`door_under_brace_${side}`, braceGeo, matDoorTrim);
    underBrace.position.set(leafCenterX, -L.leafT * 0.5 - 0.008 * S, 0);
    underBrace.rotation.y = sgn * 0.52;
    host.add(underBrace);

    for (const [hi, hz] of [[1, -L.leafLen * 0.32], [2, L.leafLen * 0.32]]) {
      const knuckle = makeMesh(`hinge_knuckle_${side}_${hi}`, knuckleGeo, matIron);
      knuckle.position.set(0, L.leafT * 0.25, hz);
      host.add(knuckle);

      const strap = makeMesh(`hinge_strap_${side}_${hi}`, strapGeo, matIron);
      strap.position.set(sgn * (L.leafW * 0.24), L.leafT * 0.5 + 0.012 * S, hz);
      host.add(strap);

      const rivet = makeMesh(`hinge_rivet_${side}_${hi}`, rivetGeo, matBrass);
      rivet.position.set(sgn * (L.leafW * 0.42), L.leafT * 0.5 + 0.020 * S, hz);
      host.add(rivet);
    }

    const handleX = sgn * (L.leafW - 0.12 * S);
    const handleZ = L.leafLen * 0.34;
    const esc = makeMesh(`door_handle_plate_${side}`, escutcheonGeo, matIron);
    esc.position.set(handleX, L.leafT * 0.5 + 0.005 * S, handleZ);
    host.add(esc);

    const handle = makeMesh(`door_handle_${side}`, handleGeo, matBrass);
    handle.position.set(handleX, L.leafT * 0.5 + 0.008 * S, handleZ);
    host.add(handle);
  }
  leafGeo.dispose(); ribGeo.dispose(); braceGeo.dispose();
  strapGeo.dispose(); knuckleGeo.dispose(); rivetGeo.dispose();
  escutcheonGeo.dispose(); handleGeo.dispose();

  const astragalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, L.leafLen + 0.010 * S, 0.005 * S, 1, 2.8));
  const astragal = markNamedPart(makeMesh('center_weather_astragal', astragalGeo, matDoorTrim));
  astragal.position.set(-L.leafW + 0.004 * S, L.leafT * 0.5 + 0.014 * S, 0);
  doorLOffset.add(astragal);
  astragalGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.022 * S, 0.088 * S, 0.006 * S, 1, 2.8));
  const haspL = makeMesh('lock_hasp_l', haspGeo, matIron);
  haspL.position.set(-L.leafW + 0.004 * S, L.leafT * 0.5 + 0.024 * S, L.leafLen * 0.40);
  doorLOffset.add(haspL);
  haspGeo.dispose();

  if (hasPadlockAndLantern) {
    const padlockGroup = markNamedPart(makeGroup('bulkhead_padlock'));
    padlockGroup.position.set(-L.leafW + 0.004 * S, L.leafT * 0.5 + 0.036 * S, L.leafLen * 0.44);
    doorLOffset.add(padlockGroup);

    const shackleGeo = makeTaperedTube(
      [
        [-0.018 * S, 0, -0.028 * S],
        [-0.022 * S, 0.010 * S, 0.006 * S],
        [0, 0.012 * S, 0.022 * S],
        [0.022 * S, 0.010 * S, 0.006 * S],
        [0.018 * S, 0, -0.028 * S]
      ],
      L.rShackle, 14, 8, { profile: 'round' }
    );
    const shackle = makeMesh('padlock_shackle', shackleGeo, matIron);
    padlockGroup.add(shackle);
    shackleGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.034 * S, 0.076 * S, 0.009 * S, 2, 2.6));
    const padlockBody = makeMesh('padlock_body', bodyGeo, matBrass);
    padlockBody.position.set(0, 0.006 * S, 0.052 * S);
    padlockGroup.add(padlockBody);
    bodyGeo.dispose();
  }

  const matStencilDecal = makeCanvasDecal('mat_bulkhead_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(235, 224, 198, 0.85)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = 'rgba(235, 224, 198, 0.90)';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELLAR', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ACCESS', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

  if (rightLeafMesh) {
    mountSurfaceDecal('door_stencil_decal', rightLeafMesh, matStencilDecal, [0.34 * S, 0.17 * S], {
      face: '+y',
      offsetUV: [0, 0.04 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: doorROffset
    });
  }

  addSocket('interior_socket', animGroup, [0, 0.045 * S, L.slopeStartZ + 0.22 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.headerTopH + 0.056 * S, -L.halfD + L.wallT * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(masonryGroup, {
    name: 'col_bulkhead_masonry',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([doorLPivot, doorRPivot], {
    name: 'col_bulkhead_doors',
    type: 'box',
    parentNode: slopeFrame,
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