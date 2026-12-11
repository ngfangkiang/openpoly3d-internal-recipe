// Asset: sewer_metal_grate | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Heavy cast-iron hinged sewer metal grate with recessed concrete catch basin,
// dynamic drainage bars, outflow pipe interior, hazard stencil decals & night beacon.

export const meta = {
  id: 'sewer_metal_grate',
  name: 'Sewer Metal Grate',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_drain', 'customizable_colorway'],
  sceneTags: ['sewer', 'grate', 'drain', 'metal', 'hatch', 'dungeon', 'industrial', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed sewer catch basin below the grate for loot, pipes, or rising steam VFX',
    top_stack: 'Top center of the metal grate lid for placing warning cones, lanterns, or small props',
    slot_1: 'Front curb lock housing mount for padlocks or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cast_iron',
      options: ['cast_iron', 'oxidized_copper', 'hazard_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    grateWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.00,
      min: 0.76,
      max: 1.32,
      step: 0.04
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasDrainagePipe: {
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
      label: 'Cast-Iron Storm Grate',
      values: { colorway: 'cast_iron', accentColor: '', grateWidth: 1.00, barCount: 6, hasDrainagePipe: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Utility Drain',
      values: { colorway: 'cast_iron', accentColor: '', grateWidth: 0.76, barCount: 4, hasDrainagePipe: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Industrial Hatch',
      values: { colorway: 'hazard_steel', accentColor: '', grateWidth: 1.32, barCount: 8, hasDrainagePipe: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Sewer Access',
      values: { colorway: 'oxidized_copper', accentColor: '#00E5FF', grateWidth: 1.04, barCount: 6, hasDrainagePipe: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Copper Grate',
      values: { colorway: 'oxidized_copper', accentColor: '#FF9E2C', grateWidth: 1.16, barCount: 5, hasDrainagePipe: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'cast_iron_manhole_cover',
    'sewer_outflow_valve_pipe',
    'street_hazard_barrier',
    'industrial_wall_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cast_iron', 'oxidized_copper', 'hazard_steel'], 'cast_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const grateWidth = clamp(options.grateWidth, 0.76, 1.32, 1.00);
  const barCount = clampInt(options.barCount, 4, 8, 6);
  const hasDrainagePipe = options.hasDrainagePipe !== undefined ? Boolean(options.hasDrainagePipe) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, grateWidth, barCount, hasDrainagePipe, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway,
    roleHint: 'industrial_heavy_hazard'
  });

  const PALETTES = {
    cast_iron: {
      stone: '#727A84',
      plinth: '#5B626C',
      iron: '#3B424C',
      trim: '#8A96A6',
      brass: '#C89B4B',
      water: '#1F3A36',
      moss: '#4C6E3B',
      glow: '#FF9E2C'
    },
    oxidized_copper: {
      stone: '#6D7678',
      plinth: '#555E60',
      iron: '#3C5350',
      trim: '#69938B',
      brass: '#C98A4B',
      water: '#163B40',
      moss: '#3E6B47',
      glow: '#00E5FF'
    },
    hazard_steel: {
      stone: '#6B7078',
      plinth: '#4F545C',
      iron: '#323842',
      trim: '#B4BFC9',
      brass: '#E2A829',
      water: '#23343D',
      moss: '#556B3A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cast_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = grateWidth;
  const frameD = grateWidth * 0.86;
  const plinthH = 0.052;
  const plinthW = frameW + 0.056;
  const plinthD = frameD + 0.056;
  const curbY0 = plinthH - 0.012;
  const curbH = 0.200;
  const curbTopY = curbY0 + curbH;
  const curbWall = 0.115;
  const basinDepth = curbH * 0.76;
  const basinFloorY = curbTopY - basinDepth;
  const innerW = frameW - curbWall * 2;
  const innerD = frameD - curbWall * 2;
  const rimOuterW = frameW - 0.024;
  const rimOuterD = frameD - 0.024;
  const rimRailW = curbWall - 0.014;
  const rimH = 0.036;
  const rimTopY = curbTopY + rimH - 0.008;
  const lidW = innerW + 0.044;
  const lidD = innerD + 0.044;
  const lidThick = 0.032;
  const lidRailW = 0.044;
  const hingeY = rimTopY + 0.004;
  const hingeZ = -lidD * 0.5;
  const rBolt = 0.016;
  const rPin = 0.013;
  const rPipe = Math.min(0.068, basinDepth * 0.42);
  const rRivet = 0.011;
  const rBeacon = 0.022;

  const L = strictLayout({
    frameW, frameD, plinthH, plinthW, plinthD,
    curbY0, curbH, curbTopY, curbWall, basinDepth, basinFloorY,
    innerW, innerD, rimOuterW, rimOuterD, rimRailW, rimH, rimTopY,
    lidW, lidD, lidThick, lidRailW, hingeY, hingeZ,
    barCount, hasDrainagePipe,
    rBolt, rPin, rPipe, rRivet, rBeacon
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const matStone = makeMat('mat_sewer_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_sewer_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_sewer_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sewer_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_sewer_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matWater = makeMat('mat_sewer_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.18,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.22 : 0.02,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.02,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  const matMoss = makeMat('mat_sewer_moss', 'stone_mineral', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_sewer_beacon', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cast_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sewer_stone) matByName.mat_sewer_stone.color.set(p.stone);
    if (matByName.mat_sewer_plinth) matByName.mat_sewer_plinth.color.set(p.plinth);
    if (matByName.mat_sewer_iron) matByName.mat_sewer_iron.color.set(p.iron);
    if (matByName.mat_sewer_trim) matByName.mat_sewer_trim.color.set(p.trim);
    if (matByName.mat_sewer_brass) matByName.mat_sewer_brass.color.set(p.brass);
    if (matByName.mat_sewer_moss) matByName.mat_sewer_moss.color.set(p.moss);
    if (matByName.mat_sewer_water) {
      matByName.mat_sewer_water.color.set(p.water);
      setDayEmissive(matByName.mat_sewer_water, p.water, 0.02);
      setNightEmissive(matByName.mat_sewer_water, gHex, 0.22);
    }
    if (matByName.mat_sewer_beacon) {
      matByName.mat_sewer_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_sewer_beacon, gHex, 0.18);
      setNightEmissive(matByName.mat_sewer_beacon, gHex, 1.35);
    }
  });

  // 1. Stepped stone base plinth & recessed hollow catch basin
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014, 2, smooth, 0.97));
  const plinthMesh = markNamedPart(makeMesh('sewer_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const curbGeo = makeRecessedPanel(L.frameW, L.curbH, L.frameD, L.curbWall, L.basinDepth, 0.016, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('sewer_curb_basin', curbGeo, matStone));
  curbMesh.position.set(0, L.curbY0 + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // 2. Catch basin water surface & optional outflow pipe / ladder / moss
  const waterGeo = makeRoundedBox(L.innerW - 0.016, 0.022, L.innerD - 0.016, 0.006, 1, 2.4);
  const waterMesh = markNamedPart(makeMesh('basin_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, L.basinFloorY + 0.014, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  if (L.hasDrainagePipe) {
    const pipeProfile = [
      [0, 0],
      [L.rPipe * 1.18, 0],
      [L.rPipe * 1.24, 0.018],
      [L.rPipe * 1.12, 0.036],
      [L.rPipe * 0.94, 0.044],
      [L.rPipe * 0.92, 0.095],
      [L.rPipe * 1.06, 0.112],
      [L.rPipe * 0.72, 0.118],
      [0, 0.118]
    ];
    const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile(pipeProfile, 16));
    const pipeMesh = markNamedPart(makeMesh('drain_outflow_pipe', pipeGeo, matIron));
    pipeMesh.rotation.x = Math.PI * 0.5;
    pipeMesh.position.set(-L.innerW * 0.14, L.basinFloorY + L.rPipe * 0.95, -L.innerD * 0.5 - 0.014);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const mossGeo = makeSmoothBlob(0.068, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.45, scaleY: 0.48, scaleZ: 1.15, seed: 19
    });
    const mossMesh = makeMesh('basin_moss_cluster', mossGeo, matMoss);
    mossMesh.position.set(-L.innerW * 0.34, L.basinFloorY + 0.034, L.innerD * 0.28);
    animGroup.add(mossMesh);
    mossGeo.dispose();

    for (const [rIdx, ry] of [[1, L.basinFloorY + 0.055], [2, L.basinFloorY + 0.108]]) {
      const rung = makeStrutBetween(
        `basin_ladder_rung_${rIdx}`,
        [L.innerW * 0.5 - 0.022, ry, -0.08],
        [L.innerW * 0.5 - 0.022, ry, 0.08],
        0.009,
        matTrim,
        { embed: 0.008, radialSeg: 8, parent: animGroup }
      );
      const braceA = makeStrutBetween(
        `basin_ladder_brace_a_${rIdx}`,
        [L.innerW * 0.5 + 0.014, ry, -0.072],
        [L.innerW * 0.5 - 0.022, ry, -0.072],
        0.008,
        matIron,
        { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
      const braceB = makeStrutBetween(
        `basin_ladder_brace_b_${rIdx}`,
        [L.innerW * 0.5 + 0.014, ry, 0.072],
        [L.innerW * 0.5 - 0.022, ry, 0.072],
        0.008,
        matIron,
        { embed: 0.008, radialSeg: 6, parent: animGroup }
      );
      if (rIdx === 1) markNamedPart(rung);
      void braceA;
      void braceB;
    }
  }

  // 3. Cast-iron seating rim frame, corner guards, hex bolts & side lifting lugs
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimOuterW, L.rimH, L.rimRailW, 0.008, 1, smooth));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rimRailW, L.rimH - 0.004, L.rimOuterD - L.rimRailW * 2, 0.008, 1, smooth));
  const rimCenterY = L.curbTopY + L.rimH * 0.5 - 0.008;

  const rimFront = markNamedPart(makeMesh('iron_rim_front', rimFBGeo, matIron));
  rimFront.position.set(0, rimCenterY, L.rimOuterD * 0.5 - L.rimRailW * 0.5);
  animGroup.add(rimFront);

  const rimBack = makeMesh('iron_rim_back', rimFBGeo, matIron);
  rimBack.position.set(0, rimCenterY, -(L.rimOuterD * 0.5 - L.rimRailW * 0.5));
  animGroup.add(rimBack);

  const rimL = makeMesh('iron_rim_l', rimLRGeo, matIron);
  rimL.position.set(L.rimOuterW * 0.5 - L.rimRailW * 0.5, rimCenterY - 0.002, 0);
  animGroup.add(rimL);

  const rimR = makeMesh('iron_rim_r', rimLRGeo, matIron);
  rimR.position.set(-(L.rimOuterW * 0.5 - L.rimRailW * 0.5), rimCenterY - 0.002, 0);
  animGroup.add(rimR);
  rimFBGeo.dispose();
  rimLRGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.curbH * 0.68, 0.068, 0.010, 1, smooth));
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.018, 6));

  let boltIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const corner = makeMesh(`curb_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.frameW * 0.5 - 0.022), L.curbY0 + L.curbH * 0.54, sz * (L.frameD * 0.5 - 0.022));
      animGroup.add(corner);

      const bolt = makeMesh(`curb_anchor_bolt_${boltIdx++}`, boltGeo, matTrim);
      bolt.position.set(sx * (L.rimOuterW * 0.5 - L.rimRailW * 0.45), L.rimTopY + 0.007, sz * (L.rimOuterD * 0.5 - L.rimRailW * 0.45));
      animGroup.add(bolt);
    }

    const sideLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.056, 0.14, 0.008, 1, smooth));
    const lug = makeMesh(`curb_side_lug_${sx > 0 ? 'l' : 'r'}`, sideLugGeo, matIron);
    lug.position.set(sx * (L.frameW * 0.5 + 0.006), L.curbY0 + L.curbH * 0.52, 0);
    animGroup.add(lug);
    sideLugGeo.dispose();

    const midBolt = makeMesh(`curb_anchor_bolt_${boltIdx++}`, boltGeo, matTrim);
    midBolt.position.set(sx * (L.rimOuterW * 0.5 - L.rimRailW * 0.45), L.rimTopY + 0.007, 0);
    animGroup.add(midBolt);
  }
  cornerGeo.dispose();
  boltGeo.dispose();

  // 4. Front lock housing, hazard beacon affordance & rear service plate
  const lockHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145, 0.072, 0.052, 0.010, 1, smooth));
  const lockHousing = markNamedPart(makeMesh('front_lock_housing', lockHousingGeo, matIron));
  lockHousing.position.set(L.frameW * 0.24, L.curbTopY - 0.044, L.frameD * 0.5 + 0.016);
  animGroup.add(lockHousing);
  lockHousingGeo.dispose();

  const beaconBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.044, 0.026, 0.007, 1, smooth));
  const beaconBezel = makeMesh('hazard_beacon_bezel', beaconBezelGeo, matBrass);
  beaconBezel.position.set(L.frameW * 0.24, L.curbTopY - 0.044, L.frameD * 0.5 + 0.038);
  animGroup.add(beaconBezel);
  beaconBezelGeo.dispose();

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon, 0)));
  const beaconLens = markNamedPart(makeMesh('hazard_beacon_lens', beaconGeo, matGlow, false));
  beaconLens.scale.set(1.0, 0.72, 0.55);
  beaconLens.position.set(L.frameW * 0.24, L.curbTopY - 0.044, L.frameD * 0.5 + 0.049);
  animGroup.add(beaconLens);
  beaconGeo.dispose();

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28, 0.095, 0.022, 0.006, 1, smooth));
  const rearPlate = markNamedPart(makeMesh('rear_service_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.curbY0 + L.curbH * 0.54, -(L.frameD * 0.5 + 0.004));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 5. Front hazard stencil decal & rear service tag decal
  const matHazardDecal = makeCanvasDecal('mat_sewer_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A823';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h);
      ctx2d.lineTo(sx + 18, h);
      ctx2d.lineTo(sx + 18 + h * 0.55, 0);
      ctx2d.lineTo(sx + h * 0.55, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(36, 12, w - 72, h - 24);
    ctx2d.strokeStyle = '#E6A823';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(38, 14, w - 76, h - 28);
    ctx2d.fillStyle = '#F5E6C4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STORM DRAIN', w * 0.5, h * 0.51, w - 92);
  }, { width: 256, height: 64, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('curb_hazard_stencil', curbMesh, matHazardDecal, [Math.min(0.38, L.frameW * 0.42), 0.088], {
    face: '+z',
    offsetUV: [-L.frameW * 0.12, -0.012],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_sewer_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2D343E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D7E0EA';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEC-04 · HATCH', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.35 });

  mountSurfaceDecal('rear_service_stencil', rearPlate, matRearDecal, [0.24, 0.072], {
    face: '-z',
    surfaceOffset: 0.004,
    parent: animGroup
  });

  // 6. Hinged heavy cast-iron metal grate lid (Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Twin rear mechanical hinge knuckles bridging curb rim and grate lid
  const knuckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.036, 0.048, 0.008, 1, smooth));
  const knuckleLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.032, 0.056, 0.007, 1, smooth));
  const hingePinGeo = makeLatheProfile([
    [0, -0.044],
    [L.rPin * 1.15, -0.044],
    [L.rPin * 1.15, -0.036],
    [L.rPin, -0.034],
    [L.rPin, 0.034],
    [L.rPin * 1.15, 0.036],
    [L.rPin * 1.15, 0.044],
    [0, 0.044]
  ], 12);

  for (const [sideTag, hx] of [['l', L.lidW * 0.32], ['r', -L.lidW * 0.32]]) {
    const hBase = makeMesh(`hinge_base_${sideTag}`, knuckleBaseGeo, matTrim);
    hBase.position.set(hx, L.hingeY - 0.008, L.hingeZ - 0.020);
    animGroup.add(hBase);

    const hLeaf = makeMesh(`hinge_leaf_${sideTag}`, knuckleLeafGeo, matBrass);
    hLeaf.position.set(hx, 0.006, 0.022);
    lidOffset.add(hLeaf);

    const hPin = makeMesh(`hinge_pin_${sideTag}`, hingePinGeo, matTrim);
    hPin.rotation.z = Math.PI * 0.5;
    hPin.position.set(hx, L.hingeY, L.hingeZ);
    animGroup.add(hPin);
  }
  knuckleBaseGeo.dispose();
  knuckleLeafGeo.dispose();
  hingePinGeo.dispose();

  // Grate perimeter rails (clean butt-joints, zero coplanar overlap)
  const lidCenterY = L.lidThick * 0.5 - 0.006;
  const grateFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidThick, L.lidRailW, 0.007, 1, smooth));
  const grateLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidRailW, L.lidThick - 0.004, L.lidD - L.lidRailW * 2, 0.007, 1, smooth));

  const grateFront = markNamedPart(makeMesh('grate_rail_front', grateFBGeo, matIron));
  grateFront.position.set(0, lidCenterY, L.lidD - L.lidRailW * 0.5);
  lidOffset.add(grateFront);

  const grateBack = makeMesh('grate_rail_back', grateFBGeo, matIron);
  grateBack.position.set(0, lidCenterY, L.lidRailW * 0.5);
  lidOffset.add(grateBack);

  const grateL = makeMesh('grate_rail_l', grateLRGeo, matIron);
  grateL.position.set(L.lidW * 0.5 - L.lidRailW * 0.5, lidCenterY - 0.002, L.lidD * 0.5);
  lidOffset.add(grateL);

  const grateR = makeMesh('grate_rail_r', grateLRGeo, matIron);
  grateR.position.set(-(L.lidW * 0.5 - L.lidRailW * 0.5), lidCenterY - 0.002, L.lidD * 0.5);
  lidOffset.add(grateR);
  grateFBGeo.dispose();
  grateLRGeo.dispose();

  // Dynamic longitudinal cast-iron grate bars (driven by barCount knob)
  const innerSpanX = L.lidW - L.lidRailW * 2;
  const barLen = L.lidD - L.lidRailW * 1.4;
  const barW = Math.min(0.028, (innerSpanX / (L.barCount + 1)) * 0.36);
  const barH = L.lidThick - 0.006;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, barH, barLen, 0.005, 1, smooth));

  for (let i = 0; i < L.barCount; i++) {
    const u = (i + 1) / (L.barCount + 1);
    const bx = -innerSpanX * 0.5 + u * innerSpanX;
    const bar = makeMesh(`grate_bar_${i + 1}`, barGeo, matIron);
    bar.position.set(bx, lidCenterY - 0.002, L.lidD * 0.5);
    lidOffset.add(bar);
    if (i === 0) markNamedPart(bar);
  }
  barGeo.dispose();

  // Recessed transverse cross tie-rods (stepped below top bar plane, zero Z-fighting)
  const crossLen = L.lidW - L.lidRailW * 1.4;
  const crossGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossLen, 0.014, 0.018, 0.004, 1, smooth));
  for (const [cIdx, cz] of [[1, L.lidD * 0.30], [2, L.lidD * 0.70]]) {
    const cross = makeMesh(`grate_crossbar_${cIdx}`, crossGeo, matTrim);
    cross.position.set(0, lidCenterY - 0.007, cz);
    lidOffset.add(cross);
  }
  crossGeo.dispose();

  // Center octagonal cast-iron utility medallion boss + circular crest decal
  const bossR = Math.min(0.115, L.lidW * 0.145);
  const octPts = [];
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * bossR, Math.sin(a) * bossR]);
  }
  const bossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.028, 0.005, {
    axis: 'y',
    cornerRadius: 0.008,
    bevelSegments: 2
  }));
  const bossMesh = markNamedPart(makeMesh('grate_center_boss', bossGeo, matTrim));
  bossMesh.position.set(0, lidCenterY + 0.005, L.lidD * 0.5);
  lidOffset.add(bossMesh);
  bossGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_sewer_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#333B44';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C89B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E2D6BE';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEWER', cx, cy - 16, w * 0.68);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('GRATE 04', cx, cy + 18, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

  mountSurfaceDecal('grate_center_emblem', bossMesh, matCrestDecal, [bossR * 1.56, bossR * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004,
    parent: lidOffset
  });

  // Chunky corner rivets on the grate frame
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  let rIdx = 1;
  for (const sx of [-1, 1]) {
    for (const rz of [L.lidRailW * 0.5, L.lidD - L.lidRailW * 0.5]) {
      const riv = makeMesh(`grate_rivet_${rIdx++}`, rivetGeo, matBrass);
      riv.scale.set(1.0, 0.65, 1.0);
      riv.position.set(sx * (L.lidW * 0.5 - L.lidRailW * 0.5), lidCenterY + L.lidThick * 0.5 + 0.002, rz);
      lidOffset.add(riv);
    }
  }
  rivetGeo.dispose();

  // Front forged lifting handle & locking hasp tongue
  const handleGeo = makeTaperedTube([
    [-0.072, lidCenterY + 0.004, L.lidD - L.lidRailW * 0.48],
    [-0.068, lidCenterY + 0.044, L.lidD - L.lidRailW * 0.48],
    [0, lidCenterY + 0.052, L.lidD - L.lidRailW * 0.48],
    [0.068, lidCenterY + 0.044, L.lidD - L.lidRailW * 0.48],
    [0.072, lidCenterY + 0.004, L.lidD - L.lidRailW * 0.48]
  ], 0.011, 14, 8);
  const handleMesh = markNamedPart(makeMesh('grate_lift_handle', handleGeo, matBrass));
  lidOffset.add(handleMesh);
  handleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.018, 0.062, 0.005, 1, smooth));
  const latchMesh = makeMesh('grate_latch_tongue', latchGeo, matBrass);
  latchMesh.position.set(L.frameW * 0.24, lidCenterY - 0.002, L.lidD + 0.022);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // 7. Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.05, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status', 'pipe_port']
  });
  addSocket('top_stack', lidOffset, [0, lidCenterY + L.lidThick * 0.5 + 0.016, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.frameW * 0.24, L.curbTopY - 0.008, L.frameD * 0.5 + 0.022], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, curbMesh], {
    name: 'col_sewer_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_sewer_grate_lid',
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