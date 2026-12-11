// Asset: arena_ale_barrel | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Chunky stylized oak arena ale barrel with forged iron/brass hoops, hinged top hatch,
// articulated front brass tap lever, frothy ale interior, crest decal, and companion tankard.

export const meta = {
  id: 'arena_ale_barrel',
  name: 'Arena Ale Barrel',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['arena', 'tavern', 'barrel', 'ale', 'keg', 'dungeon', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barrel top cavity for ladles, ice chunks, or glowing brew pickups',
    top_stack: 'Top center of hinged barrel lid for stacking mugs, lanterns, or small props',
    slot_1: 'Front floor drip grate directly beneath the brass spigot for filling a mug or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'ironbound_stout', 'gilded_champion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasSideTankard: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Gladiator Oak Keg',
      values: { colorway: 'gladiator_oak', accentColor: '', hoopCount: 4, hasSideTankard: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arena Cask',
      values: { colorway: 'ironbound_stout', accentColor: '', hoopCount: 2, hasSideTankard: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Champion Tun',
      values: { colorway: 'gilded_champion', accentColor: '', hoopCount: 6, hasSideTankard: true, openAmount: 0.7, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Torchlit Pouring Keg',
      values: { colorway: 'ironbound_stout', accentColor: '#FF9E2C', hoopCount: 4, hasSideTankard: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Banded Reserve Barrel',
      values: { colorway: 'gilded_champion', accentColor: '#00E5FF', hoopCount: 3, hasSideTankard: false, openAmount: 0.3, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'arena_wooden_tankard',
    'tavern_serving_table',
    'arena_torch_brazier',
    'stacked_supply_crates'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'ironbound_stout', 'gilded_champion'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopCount = clampInt(options.hoopCount, 2, 6, 4);
  const hasSideTankard = options.hasSideTankard !== undefined ? Boolean(options.hasSideTankard) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopCount, hasSideTankard, openAmount, nightMode, scale: scaleVal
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
    gladiator_oak:   { wood: '#966339', woodDark: '#6A4223', hoop: '#3D444E', brass: '#D4A24C', ale: '#D8821E', foam: '#FFF4DC', gem: '#FF9E2C', handle: '#B5383E' },
    ironbound_stout: { wood: '#6E4B32', woodDark: '#4B311F', hoop: '#2F353F', brass: '#A9B4C2', ale: '#C66E18', foam: '#F6EBD4', gem: '#00E5FF', handle: '#4E5D70' },
    gilded_champion: { wood: '#87512C', woodDark: '#5B341B', hoop: '#C9963B', brass: '#E8BE58', ale: '#E69A28', foam: '#FFF7E6', gem: '#FF3B6B', handle: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const barrelH = 1.02 * S;
  const rBase = 0.295 * S;
  const rBelly = 0.382 * S;
  const rTop = 0.295 * S;
  const wallT = 0.038 * S;
  const cavityFloorY = barrelH - 0.135 * S;
  const lidThick = 0.034 * S;
  const rLid = rTop - wallT * 0.65;
  const lidHingeZ = -rLid * 0.88;
  const tapY = barrelH * 0.285;
  const dripPanH = 0.028 * S;
  const rTankard = 0.095 * S;
  const tankardH = 0.22 * S;
  const tankardX = -(rBelly + rTankard + 0.075 * S);
  const tankardZ = 0.165 * S;

  const L = strictLayout({
    S, barrelH, rBase, rBelly, rTop, wallT, cavityFloorY,
    lidThick, rLid, lidHingeZ, tapY, dripPanH,
    rTankard, tankardH, tankardX, tankardZ,
    hoopCount, hasSideTankard
  });

  const evalBarrelR = (y) => {
    const t = clamp(y / L.barrelH, 0, 1, 0.5);
    const bulge = Math.sin(t * Math.PI);
    return L.rBase + (L.rBelly - L.rBase) * Math.pow(bulge, 0.82);
  };

  const rTapWall = evalBarrelR(L.tapY);
  const tapSpoutZ = rTapWall + 0.145 * S;

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, weathering: 'subtle'
  });
  const matCork = makeMat('mat_barrel_cork', 'secondary_trim', {
    color: '#B98C5E', roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matHoop = makeMat('mat_barrel_hoop', 'metal_hardware', {
    color: pal.hoop, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matHandle = makeMat('mat_tap_handle', 'cloth_accent', {
    color: pal.handle, roughness: 0.46, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matAle = makeMat('mat_ale_liquid', 'primary_surface', {
    color: pal.ale, roughness: 0.12, metalness: 0.08,
    emissive: pal.ale, emissiveIntensity: nightMode ? 0.22 : 0.06,
    dayEmissive: pal.ale, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.ale, nightEmissiveIntensity: 0.22
  });
  const matFoam = makeMat('mat_ale_foam', 'organic_skin', {
    color: pal.foam, roughness: 0.84, metalness: 0.0
  });
  const matGem = makeMat('mat_arena_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.2,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.2,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_hoop) matByName.mat_barrel_hoop.color.set(p.hoop);
    if (matByName.mat_barrel_brass) matByName.mat_barrel_brass.color.set(p.brass);
    if (matByName.mat_tap_handle) matByName.mat_tap_handle.color.set(p.handle);
    if (matByName.mat_ale_foam) matByName.mat_ale_foam.color.set(p.foam);
    if (matByName.mat_ale_liquid) {
      matByName.mat_ale_liquid.color.set(p.ale);
      setDayEmissive(matByName.mat_ale_liquid, p.ale, 0.06);
      setNightEmissive(matByName.mat_ale_liquid, p.ale, 0.22);
    }
    if (matByName.mat_arena_gem) {
      matByName.mat_arena_gem.color.set(gHex);
      setDayEmissive(matByName.mat_arena_gem, gHex, 0.2);
      setNightEmissive(matByName.mat_arena_gem, gHex, 1.4);
    }
  });

  // 1. Primary Watertight Barrel Body with Recessed Top Chime Cavity
  const lathePairs = [[0, 0], [L.rBase - 0.018 * S, 0]];
  const bodySteps = 12;
  for (let i = 0; i <= bodySteps; i++) {
    const y = (i / bodySteps) * L.barrelH;
    lathePairs.push([evalBarrelR(y), y]);
  }
  lathePairs.push([L.rTop - 0.010 * S, L.barrelH]);
  lathePairs.push([L.rTop - L.wallT, L.barrelH]);
  lathePairs.push([L.rTop - L.wallT, L.cavityFloorY]);
  lathePairs.push([0, L.cavityFloorY]);

  const barrelGeo = makeLatheProfile(lathePairs, lodSeg(24, 16), null, 34);
  const barrelBody = markNamedPart(makeMesh('barrel_body', barrelGeo, matWood));
  animGroup.add(barrelBody);
  barrelGeo.dispose();

  // Bottom reinforcement chime ring
  const baseRingGeo = makeLatheProfile([
    [L.rBase - 0.020 * S, 0.002 * S],
    [L.rBase + 0.010 * S, 0.002 * S],
    [L.rBase + 0.012 * S, 0.036 * S],
    [L.rBase - 0.012 * S, 0.042 * S]
  ], lodSeg(24, 16), null, 35);
  const baseRing = makeMesh('barrel_base_chime', baseRingGeo, matWoodDark);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // 2. Forged Hoops, Rear Lap-Joint Clasps & 1.5x Chunky Rivets
  const hoopTable = {
    2: [0.16, 0.84],
    3: [0.13, 0.32, 0.85],
    4: [0.11, 0.31, 0.70, 0.89],
    5: [0.10, 0.24, 0.36, 0.72, 0.89],
    6: [0.09, 0.22, 0.34, 0.67, 0.79, 0.90]
  };
  const hoopFracs = hoopTable[L.hoopCount] || hoopTable[4];
  const rivetGeo = new THREE.SphereGeometry(0.0115 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.6));

  for (const [hi, frac] of hoopFracs.entries()) {
    const yMid = frac * L.barrelH;
    const hBand = 0.046 * S;
    const rLow = evalBarrelR(yMid - hBand * 0.5);
    const rMid = evalBarrelR(yMid);
    const rHigh = evalBarrelR(yMid + hBand * 0.5);
    const hoopGeo = makeLatheProfile([
      [rLow - 0.006 * S, yMid - hBand * 0.5],
      [rLow + 0.012 * S, yMid - hBand * 0.44],
      [rMid + 0.015 * S, yMid],
      [rHigh + 0.012 * S, yMid + hBand * 0.44],
      [rHigh - 0.006 * S, yMid + hBand * 0.5]
    ], lodSeg(24, 16), null, 28);
    const hoopMat = (hi === 0 || hi === hoopFracs.length - 1) ? matHoop : (colorway === 'gilded_champion' ? matBrass : matHoop);
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hi + 1}`, hoopGeo, hoopMat));
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const clasp = makeMesh(`barrel_hoop_clasp_${hi + 1}`, claspGeo, matBrass);
    clasp.position.set(0, yMid, -(rMid + 0.012 * S));
    animGroup.add(clasp);

    const rivetAngles = [-Math.PI * 0.72, -Math.PI * 0.28, Math.PI * 0.28, Math.PI * 0.72];
    for (const [ri, ang] of rivetAngles.entries()) {
      const rPos = rMid + 0.014 * S;
      const rv = makeMesh(`barrel_rivet_${hi + 1}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.sin(ang) * rPos, yMid, Math.cos(ang) * rPos);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // 3. Interior Frothy Ale Pool (Revealed when Lid Opens)
  const rPool = L.rTop - L.wallT - 0.004 * S;
  const alePoolGeo = makeLatheProfile([
    [0, 0], [rPool, 0], [rPool, 0.022 * S], [0, 0.024 * S]
  ], lodSeg(18, 12));
  const alePool = markNamedPart(makeMesh('barrel_ale_surface', alePoolGeo, matAle));
  alePool.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(alePool);
  alePoolGeo.dispose();

  const foamOffsets = [
    [-0.08 * S, 0.03 * S, 0.085 * S],
    [0.07 * S, -0.05 * S, 0.092 * S],
    [0.01 * S, 0.06 * S, 0.075 * S]
  ];
  for (const [fi, [fx, fz, fr]] of foamOffsets.entries()) {
    const fGeo = makeSmoothBlob(fr, { wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.05, seed: 11 + fi });
    const fMesh = makeMesh(`barrel_ale_foam_${fi + 1}`, fGeo, matFoam);
    fMesh.position.set(fx, L.cavityFloorY + 0.032 * S, fz);
    animGroup.add(fMesh);
    fGeo.dispose();
  }

  // 4. Hinged Top Lid (Zeroed lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.barrelH, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });
  const lidCenterZInPivot = -L.lidHingeZ;

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.034 * S, 0.038 * S, 0.008 * S, 1, 2.5));
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matHoop);
  hingeKnuckle.position.set(0, 0.008 * S, -0.008 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rLid - 0.008 * S, 0],
    [L.rLid, 0.008 * S],
    [L.rLid, L.lidThick - 0.008 * S],
    [L.rLid - 0.010 * S, L.lidThick],
    [0, L.lidThick]
  ], lodSeg(22, 14), null, 32);
  const lidMesh = markNamedPart(makeMesh('barrel_lid', lidGeo, matWoodDark));
  lidMesh.position.set(0, -0.006 * S, lidCenterZInPivot);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, L.rLid * 1.72, 0.004 * S, 1, 2.4));
  for (const [si, sx] of [[-0.085 * S], [0.085 * S]].map((v, i) => [i, v[0]])) {
    const strap = makeMesh(`lid_strap_${si + 1}`, lidStrapGeo, matHoop);
    strap.position.set(sx, L.lidThick - 0.002 * S, lidCenterZInPivot);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  const pullBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.024 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const pullBracket = makeMesh('lid_pull_bracket', pullBracketGeo, matBrass);
  pullBracket.position.set(0, L.lidThick + 0.004 * S, lidCenterZInPivot + L.rLid * 0.56);
  lidOffset.add(pullBracket);
  pullBracketGeo.dispose();

  const pullRing = makeMesh('lid_pull_ring', new THREE.TorusGeometry(0.032 * S, 0.0085 * S, 8, 14), matBrass);
  pullRing.rotation.x = Math.PI * 0.32;
  pullRing.position.set(0, L.lidThick + 0.018 * S, lidCenterZInPivot + L.rLid * 0.62);
  lidOffset.add(pullRing);

  // Asymmetric cork bung stopper on lid top
  const corkGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.035 * S, 0.048 * S], [0.030 * S, 0.054 * S], [0, 0.054 * S]
  ], 12);
  const corkMesh = markNamedPart(makeMesh('lid_bung_cork', corkGeo, matCork));
  corkMesh.position.set(0.095 * S, L.lidThick - 0.012 * S, lidCenterZInPivot + 0.045 * S);
  corkMesh.rotation.set(0.05, 0, -0.06);
  lidOffset.add(corkMesh);
  corkGeo.dispose();

  // 5. Front Brass Spigot & Articulated Tap Lever (lever_pivot -> lever_open_offset)
  const tapPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.058 * S, 0.062 * S], [0.058 * S, 0.062 * S],
    [0.068 * S, 0.0], [0.048 * S, -0.068 * S],
    [0, -0.088 * S], [-0.048 * S, -0.068 * S], [-0.068 * S, 0.0]
  ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const tapPlate = markNamedPart(makeMesh('spigot_plate', tapPlateGeo, matBrass));
  tapPlate.position.set(0, L.tapY, rTapWall - 0.006 * S);
  animGroup.add(tapPlate);
  tapPlateGeo.dispose();

  const spigotBarrelGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.032 * S],
    [0.024 * S, 0.048 * S], [0.022 * S, 0.125 * S],
    [0.028 * S, 0.140 * S], [0.020 * S, 0.155 * S], [0, 0.155 * S]
  ], 14);
  const spigotBarrel = markNamedPart(makeMesh('spigot_barrel', spigotBarrelGeo, matBrass));
  spigotBarrel.rotation.x = Math.PI * 0.5;
  spigotBarrel.position.set(0, L.tapY, rTapWall - 0.008 * S);
  animGroup.add(spigotBarrel);
  spigotBarrelGeo.dispose();

  const spoutCurveGeo = makeTaperedTube([
    [0, L.tapY, rTapWall + 0.115 * S],
    [0, L.tapY - 0.018 * S, tapSpoutZ],
    [0, L.tapY - 0.062 * S, tapSpoutZ + 0.008 * S]
  ], [0.022 * S, 0.018 * S, 0.014 * S], 10, 10, { capEnds: true });
  const spoutMesh = makeMesh('spigot_nozzle', spoutCurveGeo, matBrass);
  animGroup.add(spoutMesh);
  spoutCurveGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.026 * S, rTapWall + 0.088 * S], {
    role: 'tap_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.92, 0, 0] });

  const tapHandleGeo = makeLatheProfile([
    [0, -0.010 * S], [0.013 * S, -0.010 * S], [0.011 * S, 0.042 * S],
    [0.022 * S, 0.082 * S], [0.026 * S, 0.132 * S],
    [0.018 * S, 0.156 * S], [0, 0.156 * S]
  ], 12);
  const tapHandle = markNamedPart(makeMesh('spigot_tap_handle', tapHandleGeo, matHandle));
  leverOffset.add(tapHandle);
  tapHandleGeo.dispose();

  const tapGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const tapGem = markNamedPart(makeMesh('spigot_tap_gem', tapGemGeo, matGem, false));
  tapGem.position.set(0, 0.172 * S, 0);
  leverOffset.add(tapGem);
  tapGemGeo.dispose();

  // Front iron drip tray directly beneath spigot
  const dripPanGeo = makeRecessedPanel(0.20 * S, L.dripPanH, 0.18 * S, 0.022 * S, L.dripPanH * 0.65, 0.005 * S, { upAxis: '+y' });
  const dripPan = markNamedPart(makeMesh('front_drip_pan', dripPanGeo, matHoop));
  dripPan.position.set(0, L.dripPanH * 0.5, tapSpoutZ);
  animGroup.add(dripPan);
  dripPanGeo.dispose();

  if (openAmount > 0.25) {
    const pourGeo = makeTaperedTube([
      [0, L.tapY - 0.056 * S, tapSpoutZ + 0.006 * S],
      [0, L.tapY * 0.52, tapSpoutZ + 0.012 * S],
      [0, L.dripPanH * 0.55, tapSpoutZ + 0.008 * S]
    ], [0.009 * S, 0.0075 * S, 0.011 * S], 10, 8, { capEnds: true });
    const pourStream = makeMesh('spigot_ale_stream', pourGeo, matAle, false);
    animGroup.add(pourStream);
    pourGeo.dispose();

    const puddleGeo = makeSmoothBlob(0.048 * S, { wSeg: 10, hSeg: 6, amp: 0.08, freq: 3.0, scaleX: 1.1, scaleY: 0.22, scaleZ: 1.1, seed: 23 });
    const puddle = makeMesh('drip_pan_foam', puddleGeo, matFoam, false);
    puddle.position.set(0, L.dripPanH * 0.62, tapSpoutZ);
    animGroup.add(puddle);
    puddleGeo.dispose();
  }

  // 6. Side Carry Handles (+X / -X)
  const rMidBelly = evalBarrelR(L.barrelH * 0.52);
  const sidePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.092 * S, 0.072 * S, 0.006 * S, 1, 2.5));
  const sideRingGeo = new THREE.TorusGeometry(0.054 * S, 0.0115 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`barrel_side_plate_${tag}`, sidePlateGeo, matHoop);
    plate.position.set(sx * (rMidBelly - 0.004 * S), L.barrelH * 0.52, 0);
    animGroup.add(plate);

    const ring = markNamedPart(makeMesh(`barrel_side_handle_${tag}`, sideRingGeo, matBrass));
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.18;
    ring.position.set(sx * (rMidBelly + 0.018 * S), L.barrelH * 0.495, 0);
    animGroup.add(ring);
  }
  sidePlateGeo.dispose();
  sideRingGeo.dispose();

  // 7. Front Arena Brew Crest Decal (Circular, Unobstructed Belly Zone)
  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2314';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F2C76E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.28);
    ctx2d.lineTo(w * 0.72, h * 0.72);
    ctx2d.moveTo(w * 0.72, h * 0.28);
    ctx2d.lineTo(w * 0.28, h * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, w * 0.16, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.22, w * 0.56);
    ctx2d.fillText('ALE', w * 0.5, h * 0.78, w * 0.46);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });

  mountSurfaceDecal('barrel_front_crest', barrelBody, matCrestDecal, [0.225 * S, 0.225 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.015 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Back-3/4 Polish: Rear Tally Board + Wrought-Iron Night Lantern Bracket
  const rBackMid = evalBarrelR(L.barrelH * 0.51);
  const tallyBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.12 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const tallyBoard = markNamedPart(makeMesh('barrel_rear_tally_board', tallyBoardGeo, matWoodDark));
  tallyBoard.position.set(0, L.barrelH * 0.51, -(rBackMid + 0.002 * S));
  tallyBoard.rotation.z = (rand() - 0.5) * 0.05;
  animGroup.add(tallyBoard);
  tallyBoardGeo.dispose();

  const backLanternAnchorY = L.barrelH * 0.78;
  const rBackUpper = evalBarrelR(backLanternAnchorY);
  makeStrutBetween(
    'rear_lantern_arm',
    [0.095 * S, backLanternAnchorY, -(rBackUpper - 0.012 * S)],
    [0.095 * S, backLanternAnchorY + 0.03 * S, -(rBackUpper + 0.088 * S)],
    [0.011 * S, 0.009 * S],
    matHoop,
    { embed: 0.008 * S, parent: animGroup }
  );
  const lanternCapGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.026 * S, 0.024 * S], [0, 0.032 * S]
  ], 10);
  const lanternCap = makeMesh('rear_lantern_cap', lanternCapGeo, matHoop);
  lanternCap.position.set(0.095 * S, backLanternAnchorY - 0.004 * S, -(rBackUpper + 0.085 * S));
  animGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('rear_lantern_gem', lanternCoreGeo, matGem, false));
  lanternCore.position.set(0.095 * S, backLanternAnchorY - 0.036 * S, -(rBackUpper + 0.085 * S));
  animGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  // 9. Structure Knob: Companion Side Tankard + Stabilizing Floor Chocks
  if (L.hasSideTankard) {
    const chockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.11 * S, 0], [0.025 * S, 0.058 * S], [0, 0.058 * S]
    ], 0.085 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const chock = makeMesh(`barrel_floor_chock_${sx > 0 ? 'l' : 'r'}`, chockGeo, matWoodDark);
      chock.position.set(sx * (L.rBase - 0.022 * S), 0, -0.02 * S);
      if (sx < 0) chock.rotation.y = Math.PI;
      animGroup.add(chock);
    }
    chockGeo.dispose();

    const mugGeo = makeLatheProfile([
      [0, 0], [L.rTankard * 0.94, 0], [L.rTankard, 0.025 * S],
      [L.rTankard * 0.88, L.tankardH * 0.55], [L.rTankard * 0.80, L.tankardH],
      [L.rTankard * 0.64, L.tankardH], [L.rTankard * 0.64, L.tankardH * 0.72], [0, L.tankardH * 0.72]
    ], lodSeg(16, 12), null, 32);
    const mugMesh = markNamedPart(makeMesh('side_ale_tankard', mugGeo, matWood));
    mugMesh.position.set(L.tankardX, 0, L.tankardZ);
    animGroup.add(mugMesh);
    mugGeo.dispose();

    const mugBandGeo = makeLatheProfile([
      [L.rTankard * 0.86, 0.032 * S], [L.rTankard * 1.03, 0.032 * S],
      [L.rTankard * 1.02, 0.062 * S], [L.rTankard * 0.86, 0.062 * S]
    ], 14);
    const mugBand = makeMesh('side_tankard_band', mugBandGeo, matBrass);
    mugBand.position.set(L.tankardX, 0, L.tankardZ);
    animGroup.add(mugBand);
    mugBandGeo.dispose();

    const mugHandleGeo = makeTaperedTube([
      [L.tankardX - L.rTankard * 0.74, L.tankardH * 0.76, L.tankardZ],
      [L.tankardX - L.rTankard * 1.48, L.tankardH * 0.62, L.tankardZ],
      [L.tankardX - L.rTankard * 1.44, L.tankardH * 0.28, L.tankardZ],
      [L.tankardX - L.rTankard * 0.84, L.tankardH * 0.20, L.tankardZ]
    ], 0.015 * S, 12, 8, { profile: 'strap', capEnds: true });
    const mugHandle = makeMesh('side_tankard_handle', mugHandleGeo, matWoodDark);
    animGroup.add(mugHandle);
    mugHandleGeo.dispose();

    const mugFoamGeo = makeSmoothBlob(L.rTankard * 0.76, {
      wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.2, scaleX: 1.05, scaleY: 0.58, scaleZ: 1.05, seed: 31
    });
    const mugFoam = makeMesh('side_tankard_foam', mugFoamGeo, matFoam);
    mugFoam.position.set(L.tankardX, L.tankardH + 0.018 * S, L.tankardZ);
    animGroup.add(mugFoam);
    mugFoamGeo.dispose();
  }

  // 10. Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, lidCenterZInPivot], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.dripPanH + 0.008 * S, tapSpoutZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_ale_barrel',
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