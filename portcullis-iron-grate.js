// Asset: portcullis_iron_grate | Pack: dungeon_module | OpenPoly3D V1.0 Recipe
// Modular 2m dungeon archway with vertical prismatic-slide forged iron portcullis grate, ratchet lever, overhead winch, and twin sconces.

export const meta = {
  id: 'portcullis_iron_grate',
  name: 'Portcullis Iron Grate',
  pack: 'dungeon_module',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'sliding_portcullis', 'tiling_wall'],
  sceneTags: ['dungeon', 'portcullis', 'iron_grate', 'gate', 'modular', 'arch', 'medieval', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular wall mating face at X = -1.0m',
    snap_right: 'Right 2m modular wall mating face at X = +1.0m',
    wall_mount: 'Front pier anchor for hanging lanterns, chains, or dungeon banners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_crypt',
      options: ['forged_crypt', 'citadel_sandstone', 'mossy_oubliette']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    barCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 4,
      max: 7,
      step: 1
    },
    hasWinchAndSconces: {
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
      label: 'Forged Crypt Portcullis',
      values: { colorway: 'forged_crypt', accentColor: '', wallHeight: 3.0, barCount: 5, hasWinchAndSconces: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Bare Dungeon Grate',
      values: { colorway: 'forged_crypt', accentColor: '', wallHeight: 2.6, barCount: 4, hasWinchAndSconces: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Citadel Raised Gate',
      values: { colorway: 'citadel_sandstone', accentColor: '', wallHeight: 3.4, barCount: 7, hasWinchAndSconces: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Torchlit Crypt Passage',
      values: { colorway: 'forged_crypt', accentColor: '#FF9E2C', wallHeight: 3.0, barCount: 6, hasWinchAndSconces: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mossy Oubliette Gate',
      values: { colorway: 'mossy_oubliette', accentColor: '#3FB950', wallHeight: 3.2, barCount: 5, hasWinchAndSconces: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'dungeon_stone_corridor_wall',
    'wall_mounted_iron_torch',
    'dungeon_lever_winch',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_crypt', 'citadel_sandstone', 'mossy_oubliette'], 'forged_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const barCount = clampInt(options.barCount, 4, 7, 5);
  const hasWinchAndSconces = options.hasWinchAndSconces !== undefined ? Boolean(options.hasWinchAndSconces) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, barCount, hasWinchAndSconces, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'modular_2m_kit',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    forged_crypt:      { stone: '#68717E', trim: '#4A515E', iron: '#343B45', brass: '#C99A48', wood: '#6A472B', flame: '#FF9E2C' },
    citadel_sandstone: { stone: '#C2A67C', trim: '#8C7352', iron: '#3A404A', brass: '#D9A84E', wood: '#7C5230', flame: '#FF9E2C' },
    mossy_oubliette:   { stone: '#5B6A60', trim: '#414D45', iron: '#2F363D', brass: '#B59B56', wood: '#55402D', flame: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_crypt;
  const flameHex = resolveHex(accentColor, pal.flame);

  const wallW = 2.0;
  const wallH = wallHeight;
  const wallD = 0.36;
  const dadoH = 0.44;
  const corniceH = 0.22;
  const gateW = 1.16;
  const gateH = 1.88;
  const sidePierW = (wallW - gateW) * 0.5;
  const sillH = 0.042;
  const grateW = gateW - 0.04;
  const grateH = gateH - sillH - 0.02;
  const maxLiftY = Math.max(0.46, wallH - corniceH - 0.06 - (sillH + grateH));
  const L = strictLayout({
    wallW, wallH, wallD, dadoH, corniceH, gateW, gateH, sidePierW,
    sillH, grateW, grateH, maxLiftY, barCount
  });

  const matStone = makeMat('mat_portcullis_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_portcullis_trim', 'stone_mineral', {
    color: pal.trim, roughness: 0.84, metalness: 0.04,
    aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_portcullis_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_portcullis_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_portcullis_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matFlame = makeMat('mat_portcullis_flame', 'emissive_core', {
    color: flameHex, roughness: 0.12, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.30,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_crypt;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_portcullis_stone) matByName.mat_portcullis_stone.color.set(p.stone);
    if (matByName.mat_portcullis_trim) matByName.mat_portcullis_trim.color.set(p.trim);
    if (matByName.mat_portcullis_iron) matByName.mat_portcullis_iron.color.set(p.iron);
    if (matByName.mat_portcullis_brass) matByName.mat_portcullis_brass.color.set(p.brass);
    if (matByName.mat_portcullis_wood) matByName.mat_portcullis_wood.color.set(p.wood);
    if (matByName.mat_portcullis_flame) {
      matByName.mat_portcullis_flame.color.set(fHex);
      setDayEmissive(matByName.mat_portcullis_flame, fHex, 0.30);
      setNightEmissive(matByName.mat_portcullis_flame, fHex, 1.55);
    }
  });

  // 1. Primary 2m Masonry Architecture (strictly flat at x = ±1.000m, trims inset <= 0.996m)
  const pierGeo = makeRoundedBox(L.sidePierW, L.wallH - L.corniceH, L.wallD, 0.012, {
    segments: 1, smoothness: roleProfile.smoothness, flatAxes: ['x']
  });
  const dadoGeo = makeRoundedBox(L.sidePierW - 0.008, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.6);
  const pilasterH = L.gateH - L.dadoH + 0.06;
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, pilasterH, L.wallD + 0.056, 0.014, 1, 2.6));
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, L.gateH - L.sillH, 0.13, 0.008, 1, 2.8));
  const rearTieGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, 0.068, 0.022, 0.006, 1, 2.8));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - L.sidePierW * 0.5);

    const pier = markNamedPart(makeMesh(`wall_pier_${tag}`, pierGeo, matStone));
    pier.position.set(pierX, (L.wallH - L.corniceH) * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`wall_dado_${tag}`, dadoGeo, matTrim);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const pilaster = makeMesh(`wall_pilaster_${tag}`, pilasterGeo, matTrim);
    pilaster.position.set(sgn * (L.gateW * 0.5 + 0.072), L.dadoH + pilasterH * 0.5, 0);
    animGroup.add(pilaster);

    const rail = makeMesh(`grate_guide_rail_${tag}`, railGeo, matIron);
    rail.position.set(sgn * (L.gateW * 0.5 - 0.021), L.sillH + (L.gateH - L.sillH) * 0.5, 0);
    animGroup.add(rail);

    const rearTie = makeMesh(`wall_rear_tie_${tag}`, rearTieGeo, matIron);
    rearTie.position.set(pierX, L.gateH * 0.72, -(L.wallD * 0.5 + 0.011));
    animGroup.add(rearTie);
  }
  pierGeo.dispose(); dadoGeo.dispose(); pilasterGeo.dispose(); railGeo.dispose(); rearTieGeo.dispose();

  const headerH = L.wallH - L.corniceH - L.gateH;
  const headerMesh = markNamedPart(makeMesh('wall_header', makeRoundedBox(L.gateW, headerH, L.wallD, 0.010, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  }), matStone));
  headerMesh.position.set(0, L.gateH + headerH * 0.5, 0);
  animGroup.add(headerMesh);

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.30, 0.18, L.wallD + 0.074, 0.014, 1, 2.6));
  const lintel = markNamedPart(makeMesh('wall_arch_lintel', lintelGeo, matTrim));
  lintel.position.set(0, L.gateH + 0.09, 0);
  animGroup.add(lintel);
  lintelGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.13, 0.15], [0.13, 0.15], [0.085, -0.15], [-0.085, -0.15]],
    L.wallD + 0.104, 0.012, { axis: 'z', cornerRadius: 0.012 }
  ));
  const keystone = markNamedPart(makeMesh('wall_arch_keystone', keystoneGeo, matTrim));
  keystone.position.set(0, L.gateH + 0.10, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const cornice = markNamedPart(makeMesh('wall_cornice', makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.084, 0.016, {
    segments: 1, smoothness: 2.6, flatAxes: ['x']
  }), matTrim));
  cornice.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(cornice);

  const sillMesh = markNamedPart(makeMesh('gate_threshold_sill', makeRoundedBox(L.gateW - 0.008, L.sillH, L.wallD + 0.03, 0.008, 1, 2.6), matTrim));
  sillMesh.position.set(0, L.sillH * 0.5, 0);
  animGroup.add(sillMesh);

  // Subtle seed-driven protruding ashlar stones on both front (+Z) and back (-Z) faces
  const ashlarSpecs = [
    [-0.80, 0.86, 1], [0.80, 1.18, 1], [-0.78, 1.98, 1],
    [0.78, 0.78, -1], [-0.78, 1.56, -1], [0.76, 2.12, -1]
  ];
  const ashlarGeo = makeRoundedBox(0.22, 0.13, 0.022, 0.007, 1, 2.5);
  for (let i = 0; i < ashlarSpecs.length; i++) {
    const [ax, ay, azSign] = ashlarSpecs[i];
    if (ay < L.wallH - L.corniceH - 0.14) {
      const a = makeMesh(`wall_ashlar_${i + 1}`, ashlarGeo, matTrim);
      a.position.set(ax, ay, azSign * (L.wallD * 0.5 + 0.007 + rand() * 0.004));
      a.rotation.z = (rand() - 0.5) * 0.03;
      animGroup.add(a);
    }
  }
  ashlarGeo.dispose();

  // 2. Hero Prismatic-Slide Portcullis Iron Grate (Zeroed Rest Pose)
  const portcullisPivot = markNamedPart(mountPivotAtLocal('portcullis_pivot', animGroup, [0, L.sillH, 0], {
    role: 'gate_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    rotationMode: 'linear',
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxLiftY] },
    defaultOpenRatio: openAmount
  }));
  const grateOff = makeOffsetGroup(portcullisPivot, 'portcullis_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, openAmount * L.maxLiftY, 0]
  });

  const frameStileW = 0.052;
  const frameDepth = 0.056;
  const bottomRailY = 0.14;
  const topBeamY = L.grateH - 0.042;
  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameStileW, L.grateH - bottomRailY, frameDepth, 0.010, 1, 2.8));
  for (const sgn of [-1, 1]) {
    const stile = makeMesh(`grate_stile_${sgn > 0 ? 'l' : 'r'}`, stileGeo, matIron);
    stile.position.set(sgn * (L.grateW * 0.5 - frameStileW * 0.5), bottomRailY + (L.grateH - bottomRailY) * 0.5, 0);
    grateOff.add(stile);
  }
  stileGeo.dispose();

  const topBeam = markNamedPart(makeMesh('grate_top_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.072, frameDepth + 0.014, 0.012, 1, 2.8)), matIron));
  topBeam.position.set(0, topBeamY, 0);
  grateOff.add(topBeam);

  const botBeam = markNamedPart(makeMesh('grate_bottom_beam', bakeConvexEdgeHighlight(makeRoundedBox(L.grateW, 0.068, frameDepth + 0.014, 0.012, 1, 2.8)), matIron));
  botBeam.position.set(0, bottomRailY, 0);
  grateOff.add(botBeam);

  // Horizontal crossbars (stepped thicker in Z than vertical bars for zero coplanar Z-fighting)
  const crossYList = [0.54, 1.00, 1.44];
  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.grateW - frameStileW * 1.4, 0.046, 0.052, 0.009, 1, 2.8));
  for (let ci = 0; ci < crossYList.length; ci++) {
    const cb = makeMesh(`grate_crossbar_${ci + 1}`, crossBarGeo, matIron);
    cb.position.set(0, crossYList[ci], 0);
    grateOff.add(cb);
  }
  crossBarGeo.dispose();

  // Vertical forged iron bars, bottom spikes, and intersection rivet bosses
  const innerSpanW = L.grateW - frameStileW * 2.0 - 0.14;
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, topBeamY - bottomRailY, 0.034, 0.008, 1, 2.6));
  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026, 0.135, 4)));
  const rivetGeo = new THREE.SphereGeometry(0.014, 6, 5);

  for (let bi = 0; bi < L.barCount; bi++) {
    const t = L.barCount > 1 ? bi / (L.barCount - 1) : 0.5;
    const bx = -innerSpanW * 0.5 + t * innerSpanW;

    const vBar = makeMesh(`grate_vbar_${bi + 1}`, vBarGeo, matIron);
    vBar.position.set(bx, bottomRailY + (topBeamY - bottomRailY) * 0.5, 0);
    grateOff.add(vBar);

    const spike = makeMesh(`grate_spike_${bi + 1}`, spikeGeo, matIron);
    spike.rotation.x = Math.PI;
    spike.rotation.y = Math.PI * 0.25;
    spike.position.set(bx, bottomRailY - 0.068, 0);
    grateOff.add(spike);

    for (let ci = 0; ci < crossYList.length; ci++) {
      for (const sz of [-1, 1]) {
        const rv = makeMesh(`grate_rivet_${bi + 1}_${ci + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(bx, crossYList[ci], sz * 0.028);
        grateOff.add(rv);
      }
    }
  }
  vBarGeo.dispose(); spikeGeo.dispose(); rivetGeo.dispose();

  // Center forged heraldic medallion on the grate
  const crestShieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.11, 0.11], [0.11, 0.11], [0.095, -0.04], [0, -0.14], [-0.095, -0.04]],
    0.072, 0.008, { axis: 'z', cornerRadius: 0.012 }
  ));
  const crestShield = markNamedPart(makeMesh('grate_heraldic_crest', crestShieldGeo, matBrass));
  crestShield.position.set(0, crossYList[1], 0);
  grateOff.add(crestShield);
  crestShieldGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_portcullis_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2A303A',
      primaryColor: '#D4A24C',
      accentColor: flameHex,
      transparentBg: false
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.30, transparent: false });
  mountSurfaceDecal('grate_crest_decal', crestShield, matCrestDecal, [0.135, 0.145], {
    face: '+z',
    offsetUV: [0, 0.012],
    surfaceOffset: 0.005,
    parent: grateOff
  });

  // Lifting rings on grate top beam + dynamic vertical chain links up into header slot
  const liftRingGeo = new THREE.TorusGeometry(0.036, 0.010, 6, 12);
  const grateTopWorldY = L.sillH + openAmount * L.maxLiftY + topBeamY + 0.042;
  const headerAnchorY = L.wallH - L.corniceH + 0.02;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const rx = sgn * 0.34;
    const ring = makeMesh(`grate_lift_ring_${tag}`, liftRingGeo, matBrass);
    ring.position.set(rx, topBeamY + 0.046, 0);
    grateOff.add(ring);

    if (headerAnchorY - grateTopWorldY > 0.04) {
      makeStrutBetween(
        `grate_lift_chain_${tag}`,
        [rx, grateTopWorldY, 0],
        [rx, headerAnchorY, 0],
        0.014,
        matIron,
        { embed: 0.02, radialSeg: 8, parent: animGroup }
      );
    }
  }
  liftRingGeo.dispose();

  // 3. Side Ratchet Lock Lever (Mandatory Articulated Hinge Pivot in all presets)
  const leverBaseX = -(L.gateW * 0.5 + 0.22);
  const leverBaseY = 1.18;
  const leverBaseZ = L.wallD * 0.5 + 0.022;
  const leverHousing = markNamedPart(makeMesh('lever_wall_housing', bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.22, 0.064, 0.012, 1, 2.8)), matIron));
  leverHousing.position.set(leverBaseX, leverBaseY, leverBaseZ);
  animGroup.add(leverHousing);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBaseX, leverBaseY, leverBaseZ + 0.022], {
    role: 'gate_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [(0.5 - openAmount) * 1.15, 0, 0]
  });
  const leverShaft = makeMesh('lever_arm_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.026, 0.24, 0.006, 1, 2.8)), matIron);
  leverShaft.position.set(0, 0, 0.12);
  const leverGrip = makeMesh('lever_handle_grip', makeLatheProfile([
    [0, -0.055], [0.020, -0.052], [0.026, 0], [0.020, 0.052], [0, 0.055]
  ], 10), matWood);
  leverGrip.rotation.z = Math.PI * 0.5;
  leverGrip.position.set(0, 0, 0.24);
  const leverCap = makeMesh('lever_brass_cap', new THREE.SphereGeometry(0.024, 8, 6), matBrass);
  leverCap.position.set(0, 0, 0.258);
  leverOff.add(leverShaft, leverGrip, leverCap);

  // 4. Optional Overhead Winch Mechanism & Twin Wall Sconces
  if (hasWinchAndSconces) {
    const winchY = L.wallH + 0.14;
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.10, -0.15], [0.10, -0.15], [0.06, 0.06], [0, 0.10], [-0.06, 0.06]],
      0.044, 0.008, { axis: 'x', cornerRadius: 0.010 }
    ));
    for (const sgn of [-1, 1]) {
      const bkt = makeMesh(`winch_bracket_${sgn > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
      bkt.position.set(sgn * 0.44, winchY, 0);
      animGroup.add(bkt);
    }
    bracketGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, -0.44], [0.088, -0.44], [0.088, -0.39], [0.068, -0.37],
      [0.068, 0.37], [0.088, 0.39], [0.088, 0.44], [0, 0.44]
    ], 14);
    const winchDrum = markNamedPart(makeMesh('winch_windlass_drum', drumGeo, matWood));
    winchDrum.rotation.z = Math.PI * 0.5;
    winchDrum.position.set(0, winchY, 0);
    animGroup.add(winchDrum);
    drumGeo.dispose();

    const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.135, 0.098, 0.44), 0.036, 0.006, { axis: 'x', cornerRadius: 0.004 }));
    const winchGear = markNamedPart(makeMesh('winch_ratchet_gear', cogGeo, matBrass));
    winchGear.position.set(0.50, winchY, 0);
    animGroup.add(winchGear);
    cogGeo.dispose();

    const cupGeo = makeLatheProfile([
      [0, 0], [0.028, 0.005], [0.048, 0.045], [0.068, 0.10], [0.056, 0.105], [0.022, 0.04], [0, 0.035]
    ], 10);
    const sconcePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.18, 0.026, 0.008, 1, 2.6));
    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.054, 0));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const sx = sgn * 0.78;
      const sy = 1.74;
      const sz = L.wallD * 0.5;

      const plate = makeMesh(`sconce_plate_${tag}`, sconcePlateGeo, matIron);
      plate.position.set(sx, sy, sz + 0.012);
      animGroup.add(plate);

      makeStrutBetween(`sconce_arm_${tag}`, [sx, sy - 0.02, sz + 0.01], [sx, sy + 0.04, sz + 0.13], 0.014, matIron, {
        embed: 0.015, radialSeg: 8, parent: animGroup
      });

      const cup = makeMesh(`sconce_brazier_${tag}`, cupGeo, matBrass);
      cup.position.set(sx, sy + 0.03, sz + 0.13);
      animGroup.add(cup);

      const flame = makeMesh(`sconce_flame_${tag}`, flameGeo, matFlame, false);
      flame.position.set(sx, sy + 0.175, sz + 0.13);
      flame.scale.set(0.85, 1.35, 0.85);
      animGroup.add(flame);
    }
    cupGeo.dispose(); sconcePlateGeo.dispose(); flameGeo.dispose();
  }

  // 5. Modular 2m Sockets & Passable Multi-Box Analytical Colliders
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('wall_mount', animGroup, [0.78, 1.32, L.wallD * 0.5 + 0.015], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addCollider({
    name: 'col_pier_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.wallW * 0.5 - L.sidePierW * 0.5, L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_pier_r',
    type: 'box',
    parentNode: animGroup,
    center: [-(L.wallW * 0.5 - L.sidePierW * 0.5), L.wallH * 0.5, 0],
    halfExtents: [L.sidePierW * 0.5, L.wallH * 0.5, L.wallD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_header',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.gateH + L.wallH) * 0.5, 0],
    halfExtents: [L.gateW * 0.5, (L.wallH - L.gateH) * 0.5, L.wallD * 0.5],
    layer: 'architecture'
  });
  addAutoCollider(grateOff, {
    name: 'col_portcullis_grate',
    type: 'box',
    parentNode: grateOff,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}