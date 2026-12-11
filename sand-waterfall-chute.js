// Asset: sand_waterfall_chute | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted sandstone & bronze desert dungeon chute with sliding sluice gate, side gear lever, and terraced sand waterfall.
// Rig: hinge_mechanism (sluice_gate_pivot prismatic Y + lever_pivot revolute X) | 4-view hero & night emissive runes.

export const meta = {
  id: 'sand_waterfall_chute',
  name: 'Sand Waterfall Chute',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_lever', 'sliding_sluice_gate', 'customizable_colorway'],
  sceneTags: ['dungeon', 'desert', 'sand', 'waterfall', 'chute', 'temple', 'puzzle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sandstone catch basin sand pool for sunken relics or VFX splashes',
    top_stack: 'Upper pylon intake rim for stacking urns, torches, or desert props',
    vfx_emitter: 'Chute mouth lip for spawning falling sand particles or dust plumes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunlit_sandstone',
      options: ['sunlit_sandstone', 'obsidian_tomb', 'gilded_oasis']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chuteHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.65,
      max: 2.60,
      step: 0.05
    },
    hasBaffleTiers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      label: 'Sunlit Sandstone Chute',
      values: { colorway: 'sunlit_sandstone', accentColor: '', chuteHeight: 2.10, hasBaffleTiers: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Obsidian Sluice',
      values: { colorway: 'obsidian_tomb', accentColor: '', chuteHeight: 1.65, hasBaffleTiers: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Oasis Cascade',
      values: { colorway: 'gilded_oasis', accentColor: '', chuteHeight: 2.60, hasBaffleTiers: true, openAmount: 1.0, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Arcane Night Sluice',
      values: { colorway: 'obsidian_tomb', accentColor: '#00E5FF', chuteHeight: 2.20, hasBaffleTiers: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Single-Drop Spout',
      values: { colorway: 'gilded_oasis', accentColor: '#FF9E2C', chuteHeight: 2.35, hasBaffleTiers: false, openAmount: 0.50, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sandstone_pressure_plate',
    'desert_temple_brazier',
    'carved_scarab_pedestal',
    'brass_sluice_valve_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunlit_sandstone', 'obsidian_tomb', 'gilded_oasis'], 'sunlit_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chuteHeight = clamp(options.chuteHeight, 1.65, 2.60, 2.10);
  const hasBaffleTiers = options.hasBaffleTiers !== undefined ? Boolean(options.hasBaffleTiers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chuteHeight, hasBaffleTiers, openAmount, nightMode, scale: scaleVal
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
    sunlit_sandstone: { stone: '#C9A474', stoneDark: '#8D6E49', sand: '#E8C57B', sandFlow: '#F2D591', bronze: '#D4A24C', iron: '#444B54', gem: '#FF9E2C' },
    obsidian_tomb:    { stone: '#4E535E', stoneDark: '#313640', sand: '#D9B675', sandFlow: '#E8CA8C', bronze: '#B89456', iron: '#2A2F38', gem: '#00E5FF' },
    gilded_oasis:     { stone: '#D8BE94', stoneDark: '#7C6952', sand: '#F0CE7E', sandFlow: '#FCE09B', bronze: '#E3B448', iron: '#3D5258', gem: '#2FD6B8' }
  };
  const pal = PALETTES[colorway] || PALETTES.sunlit_sandstone;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const chuteH = chuteHeight * S;
  const plinthW = 1.24 * S;
  const plinthH = 0.16 * S;
  const plinthD = 1.34 * S;

  const basinW = 1.06 * S;
  const basinH = 0.30 * S;
  const basinD = 0.78 * S;
  const basinZ = 0.24 * S;
  const basinY = plinthH - 0.015 * S + basinH * 0.5;
  const basinTopY = plinthH - 0.015 * S + basinH;

  const pylonW = 0.86 * S;
  const pylonD = 0.50 * S;
  const pylonZ = -0.36 * S;
  const pylonH = chuteH - plinthH - 0.18 * S;
  const pylonY = plinthH - 0.015 * S + pylonH * 0.5;
  const pylonTopY = plinthH - 0.015 * S + pylonH;
  const pylonFrontZ = pylonZ + pylonD * 0.5;
  const pylonBackZ = pylonZ - pylonD * 0.5;

  const spoutY = plinthH + pylonH * 0.78;
  const spoutW = 0.46 * S;
  const spoutLen = 0.56 * S;
  const spoutWallT = 0.056 * S;
  const spoutWallH = 0.16 * S;
  const spoutTiltX = 0.15;
  const spoutStartZ = pylonFrontZ - 0.08 * S;
  const spoutTipZ = spoutStartZ + spoutLen;
  const spoutLipY = spoutY - Math.sin(spoutTiltX) * (spoutLen - 0.06 * S) + 0.02 * S;
  const gateZ = pylonFrontZ + 0.11 * S;
  const gateTravel = 0.20 * S;

  const L = strictLayout({
    S, chuteH,
    plinthW, plinthH, plinthD,
    basinW, basinH, basinD, basinZ, basinY, basinTopY,
    pylonW, pylonD, pylonZ, pylonH, pylonY, pylonTopY, pylonFrontZ, pylonBackZ,
    spoutY, spoutW, spoutLen, spoutWallT, spoutWallH, spoutTiltX, spoutStartZ, spoutTipZ, spoutLipY,
    gateZ, gateTravel,
    hasBaffleTiers, openAmount
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_chute_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_chute_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matSand = makeMat('mat_chute_sand', 'primary_surface', {
    color: pal.sand, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'stone', normalScale: 0.35
  });
  const matSandFlow = makeMat('mat_chute_sand_flow', 'primary_surface', {
    color: pal.sandFlow, roughness: 0.74, metalness: 0.04,
    dayEmissive: pal.sandFlow, dayEmissiveIntensity: 0.04,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.22,
    nightUseAccent: true
  });
  registerMaterialEffect(matSandFlow, { scrollUV: [0, -0.75] });

  const matBronze = makeMat('mat_chute_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chute_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matGem = makeMat('mat_chute_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunlit_sandstone;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_chute_stone) matByName.mat_chute_stone.color.set(p.stone);
    if (matByName.mat_chute_stone_dark) matByName.mat_chute_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_chute_sand) matByName.mat_chute_sand.color.set(p.sand);
    if (matByName.mat_chute_sand_flow) {
      matByName.mat_chute_sand_flow.color.set(p.sandFlow);
      setDayEmissive(matByName.mat_chute_sand_flow, p.sandFlow, 0.04);
      setNightEmissive(matByName.mat_chute_sand_flow, gHex, 0.22);
    }
    if (matByName.mat_chute_bronze) matByName.mat_chute_bronze.color.set(p.bronze);
    if (matByName.mat_chute_iron) matByName.mat_chute_iron.color.set(p.iron);
    if (matByName.mat_chute_gem) {
      matByName.mat_chute_gem.color.set(gHex);
      setDayEmissive(matByName.mat_chute_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_chute_gem, gHex, 1.45);
    }
  });

  // 1. Stepped Sandstone Plinth & Recessed Catch Basin
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('chute_plinth', plinthGeo, matStoneDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.085 * S, L.basinH * 0.72, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('catch_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinY, L.basinZ);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolGeo = makeSmoothBlob(0.36 * S, {
    wSeg: 14, hSeg: 10, amp: 0.065, freq: 3.0, scaleX: 1.16, scaleY: 0.30, scaleZ: 0.78, seed: 11
  });
  const poolMesh = markNamedPart(makeMesh('basin_sand_pool', poolGeo, matSand));
  poolMesh.position.set(0, L.basinTopY - 0.10 * S, L.basinZ);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.basinH + 0.024 * S, 0.085 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`basin_corner_cap_${sx > 0 ? 'l' : 'r'}`, cornerCapGeo, matBronze);
    cap.position.set(sx * (L.basinW * 0.5 - 0.022 * S), L.basinY, L.basinZ + L.basinD * 0.5 - 0.022 * S);
    animGroup.add(cap);
  }
  cornerCapGeo.dispose();

  // 2. Carved Sandstone Pylon, Side Buttresses, Top Hopper & Back Detail
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.028 * S, 2, smooth, 0.90));
  const pylonMesh = markNamedPart(makeMesh('chute_pylon', pylonGeo, matStone));
  pylonMesh.position.set(0, L.pylonY, L.pylonZ);
  animGroup.add(pylonMesh);
  pylonGeo.dispose();

  const buttressPts = [
    [-0.14 * S, 0], [0.16 * S, 0], [0.10 * S, L.pylonH * 0.62], [-0.14 * S, L.pylonH * 0.68]
  ];
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(buttressPts, 0.085 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`pylon_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matStoneDark);
    buttress.position.set(sx * (L.pylonW * 0.46), L.plinthH - 0.01 * S, L.pylonZ - 0.06 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.98, 0.085 * S, L.pylonD * 1.04, 0.016 * S, 2, 2.6));
  const corniceMesh = markNamedPart(makeMesh('pylon_cornice', corniceGeo, matStoneDark));
  corniceMesh.position.set(0, L.pylonTopY + 0.028 * S, L.pylonZ);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const hopperGeo = makeRecessedPanel(L.pylonW * 0.80, 0.16 * S, L.pylonD * 0.80, 0.058 * S, 0.11 * S, 0.014 * S, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('top_sand_hopper', hopperGeo, matStone));
  hopperMesh.position.set(0, L.pylonTopY + 0.125 * S, L.pylonZ);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const hopperSandGeo = makeSmoothBlob(0.24 * S, {
    wSeg: 12, hSeg: 8, amp: 0.07, freq: 3.2, scaleX: 1.15, scaleY: 0.32, scaleZ: 0.65, seed: 23
  });
  const hopperSand = makeMesh('hopper_sand_mound', hopperSandGeo, matSand);
  hopperSand.position.set(0, L.pylonTopY + 0.14 * S, L.pylonZ);
  animGroup.add(hopperSand);
  hopperSandGeo.dispose();

  // Rear maintenance alcove & asymmetric counterweight bar (back_34 polish)
  const rearAlcoveGeo = makeRecessedPanel(0.42 * S, 0.48 * S, 0.075 * S, 0.055 * S, 0.052 * S, 0.010 * S, { upAxis: '-z' });
  const rearAlcove = markNamedPart(makeMesh('pylon_rear_alcove', rearAlcoveGeo, matStoneDark));
  rearAlcove.position.set(0, L.plinthH + L.pylonH * 0.38, L.pylonBackZ + 0.022 * S);
  animGroup.add(rearAlcove);
  rearAlcoveGeo.dispose();

  const cwWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.20 * S, 0.095 * S, 0.014 * S, 1, 2.8));
  const cwWeight = makeMesh('rear_counterweight', cwWeightGeo, matIron);
  cwWeight.position.set(L.pylonW * 0.30, L.plinthH + L.pylonH * (0.28 + (1 - openAmount) * 0.18), L.pylonBackZ - 0.042 * S);
  animGroup.add(cwWeight);
  cwWeightGeo.dispose();

  makeStrutBetween(
    'counterweight_rod',
    [L.pylonW * 0.30, L.plinthH + L.pylonH * (0.36 + (1 - openAmount) * 0.18), L.pylonBackZ - 0.042 * S],
    [L.pylonW * 0.30, L.pylonTopY - 0.05 * S, L.pylonBackZ - 0.025 * S],
    0.014 * S, matBronze, { embed: 0.02 * S, parent: animGroup }
  );

  // 3. Cantilevered Chute Trough, Bronze Lip & Corbel Braces
  const troughGroup = makeGroup('chute_trough_group');
  troughGroup.position.set(0, L.spoutY, L.spoutStartZ);
  troughGroup.rotation.x = L.spoutTiltX;
  animGroup.add(troughGroup);

  const bedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutW, 0.072 * S, L.spoutLen, 0.014 * S, 2, 2.5));
  const bedMesh = markNamedPart(makeMesh('chute_trough_bed', bedGeo, matStoneDark));
  bedMesh.position.set(0, 0, L.spoutLen * 0.5);
  troughGroup.add(bedMesh);
  bedGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutWallT, L.spoutWallH, L.spoutLen + 0.014 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`chute_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matStone);
    cheek.position.set(sx * (L.spoutW * 0.5 - L.spoutWallT * 0.5), L.spoutWallH * 0.5 + 0.012 * S, L.spoutLen * 0.5);
    troughGroup.add(cheek);
  }
  cheekGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutW + 0.048 * S, 0.068 * S, 0.088 * S, 0.014 * S, 2, 2.8));
  const lipMesh = markNamedPart(makeMesh('chute_bronze_lip', lipGeo, matBronze));
  lipMesh.position.set(0, 0.008 * S, L.spoutLen - 0.015 * S);
  troughGroup.add(lipMesh);
  lipGeo.dispose();

  const chuteSandGeo = makeRoundedBox(L.spoutW - L.spoutWallT * 2 - 0.016 * S, 0.036 * S, L.spoutLen - 0.04 * S, 0.010 * S, 1, 2.2);
  const chuteSand = makeMesh('chute_bed_sand', chuteSandGeo, matSand);
  chuteSand.position.set(0, 0.042 * S, L.spoutLen * 0.48);
  troughGroup.add(chuteSand);
  chuteSandGeo.dispose();

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const [rzIdx, rz] of [0.22, 0.58, 0.88].entries()) {
      const rv = makeMesh(`chute_rivet_${sx > 0 ? 'l' : 'r'}_${rzIdx}`, rivetGeo, matBronze);
      rv.position.set(sx * (L.spoutW * 0.5 + 0.004 * S), L.spoutWallH * 0.52, L.spoutLen * rz);
      troughGroup.add(rv);
    }
    makeStrutBetween(
      `chute_corbel_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.spoutW * 0.34), L.spoutY - 0.36 * S, L.pylonFrontZ - 0.03 * S],
      [sx * (L.spoutW * 0.34), L.spoutLipY - 0.03 * S, L.spoutTipZ - 0.14 * S],
      [0.028 * S, 0.022 * S], matBronze, { embed: 0.03 * S, parent: animGroup }
    );
  }
  rivetGeo.dispose();

  // 4. Sliding Sluice Gate Frame & Prismatic Joint (sluice_gate_pivot)
  const gateRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.46 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`sluice_rail_${sx > 0 ? 'l' : 'r'}`, gateRailGeo, matIron);
    rail.position.set(sx * (L.spoutW * 0.5 - 0.02 * S), L.spoutY + 0.18 * S, L.gateZ);
    animGroup.add(rail);
  }
  gateRailGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutW + 0.08 * S, 0.068 * S, 0.076 * S, 0.012 * S, 1, 2.8));
  const lintel = markNamedPart(makeMesh('sluice_gate_lintel', lintelGeo, matBronze));
  lintel.position.set(0, L.spoutY + 0.42 * S, L.gateZ);
  animGroup.add(lintel);
  lintelGeo.dispose();

  const sluiceGatePivot = markNamedPart(mountPivotAtLocal('sluice_gate_pivot', animGroup, [0, L.spoutY + 0.075 * S, L.gateZ], {
    role: 'sluice_gate_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.gateTravel] },
    defaultOpenRatio: openAmount
  }));
  const sluiceGateOffset = makeOffsetGroup(sluiceGatePivot, 'sluice_gate_offset', [0, 0, 0], [0, openAmount * L.gateTravel, 0]);

  const gatePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutW - L.spoutWallT * 1.9, 0.22 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const gatePlate = markNamedPart(makeMesh('sluice_gate_plate', gatePlateGeo, matBronze));
  gatePlate.position.set(0, 0.06 * S, 0);
  sluiceGateOffset.add(gatePlate);
  gatePlateGeo.dispose();

  const gateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spoutW - L.spoutWallT * 1.6, 0.032 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const gateBar = makeMesh('sluice_gate_bar', gateBarGeo, matIron);
  gateBar.position.set(0, 0.155 * S, 0);
  sluiceGateOffset.add(gateBar);
  gateBarGeo.dispose();

  const gateGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const gateGem = makeMesh('sluice_gate_gem', gateGemGeo, matGem, false);
  gateGem.position.set(0, 0.06 * S, 0.024 * S);
  sluiceGateOffset.add(gateGem);
  gateGemGeo.dispose();

  // 5. Articulated Side Gear Lever (lever_pivot)
  const leverX = -(L.pylonW * 0.48 + 0.055 * S);
  const leverY = L.plinthH + L.pylonH * 0.44;
  const leverZ = L.pylonZ + 0.04 * S;

  const cogPts = makeCogPoints(10, 0.105 * S, 0.078 * S, 0.46);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.044 * S, 0.007 * S, { axis: 'x', bevelSegments: 1 }));
  const cogMesh = markNamedPart(makeMesh('lever_gear_housing', cogGeo, matBronze));
  cogMesh.position.set(leverX + 0.022 * S, leverY, leverZ);
  animGroup.add(cogMesh);
  cogGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.015 * S, leverY, leverZ], {
    role: 'lever_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 48] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 1.35, 0, 0] });

  const leverShaftGeo = makeTaperedTube(
    [[0.015 * S, 0, 0], [-0.032 * S, 0.14 * S, 0], [-0.042 * S, 0.30 * S, 0]],
    [0.020 * S, 0.015 * S, 0.018 * S], 10, 10
  );
  const leverShaft = markNamedPart(makeMesh('lever_shaft', leverShaftGeo, matIron));
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const rGrip = 0.038 * S;
  const leverKnob = makeMesh('lever_grip_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(rGrip, 1))), matGem, false);
  leverKnob.position.set(-0.042 * S, 0.32 * S, 0);
  leverOffset.add(leverKnob);

  // 6. Sculpted Cascading Sand Waterfall (visible when openAmount > 0.04)
  if (openAmount > 0.04) {
    const flowFactor = clamp(openAmount, 0.18, 1.0, 0.75);
    const halfW = (0.048 + 0.088 * flowFactor) * S;
    const thickZ = (0.018 + 0.022 * flowFactor) * S;
    const yStart = L.spoutLipY;
    const yEnd = L.basinTopY - 0.11 * S;
    const zStart = L.spoutTipZ - 0.02 * S;
    const zEnd = L.basinZ + 0.06 * S;

    const fallPath = [];
    const fallStations = [];
    const steps = 7;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const py = yStart - (yStart - yEnd) * (t * t * 0.78 + t * 0.22);
      const pz = zStart + (zEnd - zStart) * Math.pow(t, 0.65);
      fallPath.push([0, py, pz]);
      const flare = 1.0 + 0.32 * t;
      fallStations.push({
        t,
        profile: [
          [-halfW * flare, -thickZ * 0.6],
          [0, -thickZ],
          [halfW * flare, -thickZ * 0.6],
          [halfW * flare * 1.04, 0],
          [halfW * flare, thickZ * 0.6],
          [0, thickZ * 1.15],
          [-halfW * flare, thickZ * 0.6],
          [-halfW * flare * 1.04, 0]
        ],
        scale: 1.0
      });
    }
    const fallGeo = makeLoftSurface(fallPath, fallStations, {
      tubularSeg: 18, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1]
    });
    const fallMesh = markNamedPart(makeMesh('sand_waterfall_ribbon', fallGeo, matSandFlow));
    animGroup.add(fallMesh);
    fallGeo.dispose();

    for (const sx of [-1, 1]) {
      const sidePts = fallPath.map(([px, py, pz], idx) => {
        const u = idx / steps;
        return [px + sx * (halfW * (0.85 + 0.38 * u)), py, pz + 0.012 * S];
      });
      const veilGeo = makeTaperedTube(sidePts, [0.014 * S, 0.022 * S * flowFactor, 0.016 * S], 14, 8, { profile: 'ribbon', aspect: 1.6 });
      const veil = makeMesh(`sand_stream_veil_${sx > 0 ? 'l' : 'r'}`, veilGeo, matSandFlow);
      animGroup.add(veil);
      veilGeo.dispose();
    }

    const splashGeo = makeSmoothBlob(0.14 * S * (0.7 + 0.35 * flowFactor), {
      wSeg: 12, hSeg: 8, amp: 0.14, freq: 4.0, scaleX: 1.45, scaleY: 0.45, scaleZ: 1.05, seed: 41
    });
    const splashMesh = markNamedPart(makeMesh('sand_splash_crest', splashGeo, matSandFlow));
    splashMesh.position.set(0, L.basinTopY - 0.055 * S, zEnd);
    animGroup.add(splashMesh);
    splashGeo.dispose();
  }

  // 7. Structure Knob: Terraced Cascade Baffles & Twin Corner Braziers
  if (hasBaffleTiers) {
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.50 * S, 0.052 * S, 0.22 * S, 0.012 * S, 1, 2.6));
    const baffleTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.53 * S, 0.028 * S, 0.042 * S, 0.008 * S, 1, 2.8));
    const tiers = [
      { idx: 1, yFrac: 0.56, zOff: 0.18 * S },
      { idx: 2, yFrac: 0.36, zOff: 0.26 * S }
    ];
    for (const tier of tiers) {
      const ty = L.plinthH + L.pylonH * tier.yFrac;
      const tz = L.pylonFrontZ + tier.zOff;
      const tray = markNamedPart(makeMesh(`cascade_baffle_${tier.idx}`, baffleGeo, matStoneDark));
      tray.position.set(0, ty, tz);
      tray.rotation.x = 0.12 + (rand() - 0.5) * 0.03;
      animGroup.add(tray);

      const trim = makeMesh(`cascade_baffle_trim_${tier.idx}`, baffleTrimGeo, matBronze);
      trim.position.set(0, ty - 0.008 * S, tz + 0.098 * S);
      animGroup.add(trim);

      for (const sx of [-1, 1]) {
        makeStrutBetween(
          `baffle_strut_${tier.idx}_${sx > 0 ? 'l' : 'r'}`,
          [sx * 0.20 * S, ty - 0.14 * S, L.pylonFrontZ - 0.03 * S],
          [sx * 0.20 * S, ty - 0.01 * S, tz + 0.04 * S],
          0.018 * S, matBronze, { embed: 0.025 * S, parent: animGroup }
        );
      }
    }
    baffleGeo.dispose();
    baffleTrimGeo.dispose();

    const brazierProfile = [
      [0, 0], [0.085 * S, 0], [0.075 * S, 0.035 * S], [0.042 * S, 0.065 * S],
      [0.036 * S, 0.18 * S], [0.095 * S, 0.24 * S], [0.105 * S, 0.28 * S],
      [0.075 * S, 0.28 * S], [0.065 * S, 0.24 * S], [0, 0.23 * S]
    ];
    const brazierGeo = bakeConvexEdgeHighlight(makeLatheProfile(brazierProfile, 14));
    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
    for (const sx of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.5 - 0.11 * S);
      const bz = L.plinthD * 0.5 - 0.12 * S;
      const brazier = markNamedPart(makeMesh(`corner_brazier_${sx > 0 ? 'l' : 'r'}`, brazierGeo, matBronze));
      brazier.position.set(bx, L.plinthH - 0.01 * S, bz);
      animGroup.add(brazier);

      const flame = makeMesh(`brazier_flame_${sx > 0 ? 'l' : 'r'}`, flameGeo, matGem, false);
      flame.scale.set(0.85, 1.35, 0.85);
      flame.position.set(bx, L.plinthH + 0.28 * S, bz);
      flame.rotation.y = sx * 0.5;
      animGroup.add(flame);
    }
    brazierGeo.dispose();
    flameGeo.dispose();
  }

  // 8. Carved Desert Hieroglyph & Sunburst Surface Decals (Front & Back)
  const matFrontGlyph = makeCanvasDecal('mat_chute_front_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#5C452B', primaryColor: '#D4A24C', accentColor: gemHex, transparentBg: false
    });
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.14,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('pylon_front_glyph_decal', pylonMesh, matFrontGlyph, [0.34 * S, 0.34 * S], {
    face: '+z',
    offsetUV: [0, -L.pylonH * 0.14],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackSunburst = makeCanvasDecal('mat_chute_back_sunburst', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#4A3824', primaryColor: '#D4A24C', accentColor: gemHex, transparentBg: false
    });
  }, {
    width: 256, height: 256, roughness: 0.46, metalness: 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.10,
    nightEmissive: gemHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('pylon_back_sunburst_decal', pylonMesh, matBackSunburst, [0.38 * S, 0.38 * S], {
    face: '-z',
    offsetUV: [0, L.pylonH * 0.22],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basinTopY - 0.04 * S, L.basinZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pylonTopY + 0.205 * S, L.pylonZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', animGroup, [0, L.spoutLipY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });

  addAutoCollider([plinthMesh, basinMesh], {
    name: 'col_chute_basin',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pylonMesh, corniceMesh, hopperMesh], {
    name: 'col_chute_pylon',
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