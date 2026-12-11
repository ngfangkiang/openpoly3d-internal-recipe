// Asset: gothic_wall_sconce | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'gothic_wall_sconce',
  name: 'Gothic Wall Sconce',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'sconce', 'lantern', 'torch', 'dungeon', 'castle', 'lamp', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_flame: 'Flame emitter anchor at the center of the lantern or central candle wick',
    wall_mount: 'Rear wall contact anchor flush at Z = 0 facing into the mounting surface'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cathedral_iron',
      options: ['cathedral_iron', 'gilded_abbey', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armReach: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.24,
      max: 0.48,
      step: 0.04
    },
    fixtureStyle: {
      type: 'select',
      group: 'structure',
      default: 'cage_lantern',
      options: ['cage_lantern', 'candle_candelabra']
    },
    hasShieldCrest: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Iron Lantern',
      values: { colorway: 'cathedral_iron', accentColor: '', armReach: 0.34, fixtureStyle: 'cage_lantern', hasShieldCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Sconce',
      values: { colorway: 'obsidian_crypt', accentColor: '', armReach: 0.24, fixtureStyle: 'cage_lantern', hasShieldCrest: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Abbey Lantern',
      values: { colorway: 'gilded_abbey', accentColor: '', armReach: 0.46, fixtureStyle: 'cage_lantern', hasShieldCrest: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Spectral Crypt Night Glow',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', armReach: 0.38, fixtureStyle: 'cage_lantern', hasShieldCrest: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Gilded Triple Candelabra',
      values: { colorway: 'gilded_abbey', accentColor: '#FF9E2C', armReach: 0.36, fixtureStyle: 'candle_candelabra', hasShieldCrest: true, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_iron_chandelier',
    'stone_gargoyle_bracket',
    'ornate_castle_brazier',
    'cathedral_stained_window'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cathedral_iron', 'gilded_abbey', 'obsidian_crypt'], 'cathedral_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armReach = clamp(options.armReach, 0.24, 0.48, 0.34);
  const fixtureStyle = pick(options.fixtureStyle, ['cage_lantern', 'candle_candelabra'], 'cage_lantern');
  const hasShieldCrest = options.hasShieldCrest !== undefined ? Boolean(options.hasShieldCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, armReach, fixtureStyle, hasShieldCrest, nightMode, scale: scaleVal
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
    cathedral_iron: { iron: '#3A414A', brass: '#D4A24C', stone: '#6E7682', wax: '#F5EBD6', glass: '#FFE3B0', flame: '#FF9E2C' },
    gilded_abbey:   { iron: '#4B3E35', brass: '#E6B84C', stone: '#8A8175', wax: '#FFF6E5', glass: '#FFE8B8', flame: '#FFB347' },
    obsidian_crypt: { iron: '#2A2F38', brass: '#98A4B3', stone: '#4E5563', wax: '#DCD6CE', glass: '#B8E8FF', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cathedral_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const plateW = 0.24 * S;
  const plateH = 0.50 * S;
  const plateD = 0.036 * S;
  const reachZ = plateD + armReach * S;
  const armBaseY = -0.04 * S;
  const armTipY = fixtureStyle === 'cage_lantern' ? 0.16 * S : 0.02 * S;
  const rLantern = 0.115 * S;
  const lanternBodyH = 0.22 * S;
  const lanternTopY = armTipY - 0.068 * S;
  const lanternCenterY = lanternTopY - 0.095 * S - lanternBodyH * 0.5;
  const rGlass = rLantern - 0.016 * S;
  const rCandle = 0.032 * S;
  const rPan = 0.072 * S;
  const L = strictLayout({
    S, plateW, plateH, plateD, reachZ, armBaseY, armTipY,
    rLantern, lanternBodyH, lanternTopY, lanternCenterY, rGlass, rCandle, rPan,
    hasShieldCrest
  });

  const matIron = makeMat('mat_sconce_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sconce_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_sconce_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matWax = makeMat('mat_sconce_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.50,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_sconce_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.42 : 0.04,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.04,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.42,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_sconce_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cathedral_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_sconce_iron) matByName.mat_sconce_iron.color.set(p.iron);
    if (matByName.mat_sconce_brass) matByName.mat_sconce_brass.color.set(p.brass);
    if (matByName.mat_sconce_stone) matByName.mat_sconce_stone.color.set(p.stone);
    if (matByName.mat_sconce_wax) matByName.mat_sconce_wax.color.set(p.wax);
    if (matByName.mat_sconce_glass) {
      matByName.mat_sconce_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_sconce_glass, fHex, 0.04);
      setNightEmissive(matByName.mat_sconce_glass, fHex, 0.42);
    }
    if (matByName.mat_sconce_flame) {
      matByName.mat_sconce_flame.color.set(fHex);
      setDayEmissive(matByName.mat_sconce_flame, fHex, 0.35);
      setNightEmissive(matByName.mat_sconce_flame, fHex, 1.85);
    }
  });

  // 1. Gothic Pointed-Arch Wall Backplate (flush at Z = 0, protrudes +Z)
  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const platePts = [
    [0, hh],
    [hw * 0.72, hh * 0.62],
    [hw, hh * 0.16],
    [hw * 0.88, -hh * 0.46],
    [hw * 0.48, -hh * 0.84],
    [0, -hh],
    [-hw * 0.48, -hh * 0.84],
    [-hw * 0.88, -hh * 0.46],
    [-hw, hh * 0.16],
    [-hw * 0.72, hh * 0.62]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.008 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 2
  }));
  const backplateMesh = markNamedPart(makeMesh('sconce_backplate', plateGeo, matIron));
  backplateMesh.position.set(0, 0, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  plateGeo.dispose();

  const innerPts = platePts.map(([x, y]) => [x * 0.76, y * 0.78]);
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerPts, 0.016 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.008 * S,
    bevelSegments: 1
  }));
  const bezelMesh = markNamedPart(makeMesh('sconce_plate_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, 0, L.plateD + 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  // Rear iron mounting ribs on -Z side for back-3/4 view polish
  const rearRibGeo = makeRoundedBox(L.plateW * 0.58, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const [ri, ry] of [[-1, -hh * 0.42], [1, hh * 0.42]]) {
    const rib = makeMesh(`sconce_rear_rib_${ri > 0 ? 'top' : 'bot'}`, rearRibGeo, matStone);
    rib.position.set(0, ry, 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // Chunky 1.5x brass mounting rivets
  const boltGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.008 * S], [0.011 * S, 0.016 * S], [0, 0.019 * S]
  ], 8);
  const boltCoords = [
    [-hw * 0.62, hh * 0.36],
    [hw * 0.62, hh * 0.36],
    [-hw * 0.56, -hh * 0.52],
    [hw * 0.56, -hh * 0.52]
  ];
  for (const [bi, [bx, by]] of boltCoords.entries()) {
    const bolt = makeMesh(`sconce_bolt_${bi + 1}`, boltGeo, matBrass);
    bolt.rotation.x = Math.PI * 0.5;
    bolt.position.set(bx, by, L.plateD - 0.002 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Optional Gothic Shield Crest, Medallion, Crown & Scroll Finials
  if (L.hasShieldCrest) {
    const medGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.068 * S, 0.016 * S], [0.056 * S, 0.024 * S], [0, 0.024 * S]
    ], 8)));
    const medallion = markNamedPart(makeMesh('sconce_stone_medallion', medGeo, matStone));
    medallion.rotation.x = Math.PI * 0.5;
    medallion.position.set(0, hh * 0.42, L.plateD + 0.006 * S);
    animGroup.add(medallion);
    medGeo.dispose();

    const matCrestDecal = makeCanvasDecal('mat_sconce_crest_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B303A';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.16);
      ctx2d.lineTo(w * 0.62, h * 0.50);
      ctx2d.lineTo(w * 0.5, h * 0.84);
      ctx2d.lineTo(w * 0.38, h * 0.50);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.arc(w * 0.32, h * 0.52, w * 0.09, 0, Math.PI * 2);
      ctx2d.arc(w * 0.68, h * 0.52, w * 0.09, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35, clipCircle: true });

    mountSurfaceDecal('sconce_crest_decal', medallion, matCrestDecal, [0.096 * S, 0.096 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.032 * S, 0.022 * S], [0.016 * S, 0.048 * S],
      [0.024 * S, 0.068 * S], [0.008 * S, 0.105 * S], [0, 0.125 * S]
    ], 8));
    const crownFinial = markNamedPart(makeMesh('sconce_crown_finial', crownGeo, matBrass));
    crownFinial.position.set(0, hh - 0.012 * S, L.plateD * 0.55);
    animGroup.add(crownFinial);
    crownGeo.dispose();

    const dropGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.012 * S, 0.026 * S], [0.028 * S, 0.062 * S], [0.018 * S, 0.092 * S], [0, 0.102 * S]
    ], 8));
    const dropFinial = markNamedPart(makeMesh('sconce_drop_finial', dropGeo, matBrass));
    dropFinial.position.set(0, -hh - 0.088 * S, L.plateD * 0.55);
    animGroup.add(dropFinial);
    dropGeo.dispose();

    for (const sx of [-1, 1]) {
      const scrollGeo = makeTaperedTube([
        [sx * (hw * 0.78), hh * 0.14, L.plateD * 0.55],
        [sx * (hw * 1.18), hh * 0.24, L.plateD * 0.62],
        [sx * (hw * 1.24), hh * 0.04, L.plateD * 0.58],
        [sx * (hw * 0.92), -hh * 0.14, L.plateD * 0.55]
      ], [0.012 * S, 0.014 * S, 0.011 * S, 0.009 * S], 12, 8, { profile: 'rect', capEnds: true });
      const scroll = makeMesh(`sconce_scroll_${sx > 0 ? 'l' : 'r'}`, scrollGeo, matIron);
      animGroup.add(scroll);
      scrollGeo.dispose();
    }
  }

  // 2. Forged Cantilever S-Arm & Gothic Support Struts
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.096 * S, 0.052 * S, 0.012 * S, 2, 2.5));
  const bossMesh = markNamedPart(makeMesh('sconce_bracket_collar', bossGeo, matIron));
  bossMesh.position.set(0, L.armBaseY, L.plateD + 0.018 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const armMidZ = L.plateD + (L.reachZ - L.plateD) * 0.52;
  const armPts = fixtureStyle === 'cage_lantern'
    ? [
        [0, L.armBaseY, L.plateD - 0.008 * S],
        [0, L.armBaseY + 0.04 * S, armMidZ * 0.72],
        [0, L.armTipY + 0.05 * S, armMidZ * 1.15],
        [0, L.armTipY, L.reachZ]
      ]
    : [
        [0, L.armBaseY, L.plateD - 0.008 * S],
        [0, L.armBaseY - 0.045 * S, armMidZ * 0.78],
        [0, L.armTipY - 0.035 * S, armMidZ * 1.18],
        [0, L.armTipY, L.reachZ]
      ];
  const armGeo = makeTaperedTube(armPts, [0.022 * S, 0.018 * S, 0.016 * S, 0.015 * S], 16, 8, {
    profile: 'rect',
    capEnds: true
  });
  const armMesh = markNamedPart(makeMesh('sconce_arm_main', armGeo, matIron));
  animGroup.add(armMesh);
  armGeo.dispose();

  const lowerBraceGeo = makeTaperedTube([
    [0, -hh * 0.68, L.plateD - 0.008 * S],
    [0, -hh * 0.56, L.plateD + (L.reachZ - L.plateD) * 0.34],
    [0, L.armBaseY - 0.015 * S, armMidZ * 0.92],
    [0, fixtureStyle === 'cage_lantern' ? L.armTipY - 0.01 * S : L.armTipY - 0.02 * S, L.reachZ - 0.055 * S]
  ], [0.016 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 8, { profile: 'rect', capEnds: true });
  const lowerBrace = markNamedPart(makeMesh('sconce_arm_brace_lower', lowerBraceGeo, matIron));
  animGroup.add(lowerBrace);
  lowerBraceGeo.dispose();

  const upperStrut = makeStrutBetween(
    'sconce_arm_brace_upper',
    [0, hh * 0.34, L.plateD - 0.006 * S],
    [0, fixtureStyle === 'cage_lantern' ? L.armTipY + 0.015 * S : L.armTipY - 0.008 * S, L.reachZ - 0.04 * S],
    [0.010 * S, 0.008 * S],
    matBrass,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(upperStrut);

  const armCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.016 * S], [0.026 * S, -0.016 * S], [0.030 * S, 0], [0.026 * S, 0.016 * S], [0, 0.016 * S]
  ], 10));
  const armCollar = makeMesh('sconce_arm_ring', armCollarGeo, matBrass);
  armCollar.rotation.x = Math.PI * 0.5;
  armCollar.position.set(0, L.armBaseY + (L.armTipY - L.armBaseY) * 0.45, armMidZ * 0.92);
  animGroup.add(armCollar);
  armCollarGeo.dispose();

  // 3. Fixture Head: Hexagonal Gothic Cage Lantern OR Triple Wax Candelabra
  const flameGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0.008 * S], [0.021 * S, 0.026 * S], [0.015 * S, 0.052 * S], [0.005 * S, 0.078 * S], [0, 0.094 * S]
  ], 10);

  let beaconPos = [0, L.armTipY + 0.14 * S, L.reachZ];

  if (fixtureStyle === 'cage_lantern') {
    const ringGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 12);
    const ringTop = makeMesh('sconce_hang_ring_top', ringGeo, matBrass);
    ringTop.position.set(0, L.armTipY - 0.018 * S, L.reachZ);
    animGroup.add(ringTop);

    const ringBot = makeMesh('sconce_hang_ring_bot', ringGeo, matBrass);
    ringBot.rotation.y = Math.PI * 0.5;
    ringBot.position.set(0, L.armTipY - 0.048 * S, L.reachZ);
    animGroup.add(ringBot);
    ringGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.014 * S, 0.022 * S], [0.006 * S, 0.048 * S], [0, 0.062 * S]
    ], 6));
    const spireMesh = makeMesh('lantern_spire_finial', spireGeo, matBrass);
    spireMesh.position.set(0, L.lanternTopY - 0.018 * S, L.reachZ);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const roofGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rLantern * 1.14, 0],
      [L.rLantern * 1.06, 0.022 * S],
      [L.rLantern * 0.62, 0.062 * S],
      [L.rLantern * 0.24, 0.098 * S],
      [0, 0.106 * S]
    ], 6)));
    const roofMesh = markNamedPart(makeMesh('lantern_cap_roof', roofGeo, matIron));
    roofMesh.position.set(0, L.lanternCenterY + L.lanternBodyH * 0.5, L.reachZ);
    animGroup.add(roofMesh);
    roofGeo.dispose();

    const baseCupGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.056 * S],
      [L.rLantern * 0.42, -0.048 * S],
      [L.rLantern * 0.92, -0.018 * S],
      [L.rLantern * 1.06, 0],
      [L.rLantern * 1.06, 0.024 * S],
      [0, 0.024 * S]
    ], 6)));
    const baseCup = markNamedPart(makeMesh('lantern_base_cup', baseCupGeo, matIron));
    baseCup.position.set(0, L.lanternCenterY - L.lanternBodyH * 0.5, L.reachZ);
    animGroup.add(baseCup);
    baseCupGeo.dispose();

    const botFinialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.072 * S], [0.009 * S, -0.044 * S], [0.022 * S, -0.016 * S], [0.014 * S, 0.008 * S], [0, 0.012 * S]
    ], 6));
    const botFinial = makeMesh('lantern_bottom_finial', botFinialGeo, matBrass);
    botFinial.position.set(0, L.lanternCenterY - L.lanternBodyH * 0.5 - 0.046 * S, L.reachZ);
    animGroup.add(botFinial);
    botFinialGeo.dispose();

    const midBandGeo = new THREE.TorusGeometry(L.rLantern * 0.96, 0.0085 * S, 6, 6);
    const midBand = makeMesh('lantern_mid_band', midBandGeo, matBrass);
    midBand.rotation.x = Math.PI * 0.5;
    midBand.position.set(0, L.lanternCenterY + 0.01 * S, L.reachZ);
    animGroup.add(midBand);
    midBandGeo.dispose();

    const yBot = L.lanternCenterY - L.lanternBodyH * 0.5 + 0.012 * S;
    const yTop = L.lanternCenterY + L.lanternBodyH * 0.5 + 0.008 * S;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2;
      const rx = Math.cos(ang) * L.rLantern * 0.96;
      const rz = Math.sin(ang) * L.rLantern * 0.96;
      makeStrutBetween(
        `lantern_rib_${i + 1}`,
        [rx * 0.90, yBot, L.reachZ + rz * 0.90],
        [rx, yTop, L.reachZ + rz],
        [0.0085 * S, 0.0095 * S],
        matIron,
        { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const glassGeo = makeLatheProfile([
      [0, -L.lanternBodyH * 0.46],
      [L.rGlass * 0.88, -L.lanternBodyH * 0.46],
      [L.rGlass, L.lanternBodyH * 0.46],
      [0, L.lanternBodyH * 0.46]
    ], 6);
    const glassMesh = markNamedPart(makeMesh('lantern_glass_core', glassGeo, matGlass, false));
    glassMesh.position.set(0, L.lanternCenterY, L.reachZ);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const stubH = 0.078 * S;
    const stubGeo = makeLatheProfile([
      [0, 0], [L.rCandle, 0], [L.rCandle * 0.96, stubH * 0.82], [L.rCandle * 0.78, stubH], [0, stubH * 0.92]
    ], 10);
    const stubMesh = markNamedPart(makeMesh('lantern_candle_stub', stubGeo, matWax));
    stubMesh.position.set(0, L.lanternCenterY - L.lanternBodyH * 0.5 + 0.020 * S, L.reachZ);
    animGroup.add(stubMesh);
    stubGeo.dispose();

    const wickGeo = makeRoundedBox(0.006 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.2);
    const wickMesh = makeMesh('lantern_wick', wickGeo, matIron, false);
    wickMesh.position.set(0, L.lanternCenterY - L.lanternBodyH * 0.5 + 0.020 * S + stubH, L.reachZ);
    animGroup.add(wickMesh);
    wickGeo.dispose();

    beaconPos = [0, L.lanternCenterY - L.lanternBodyH * 0.5 + 0.022 * S + stubH + 0.006 * S, L.reachZ];
  } else {
    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.022 * S],
      [0.022 * S, -0.018 * S],
      [L.rPan * 0.82, 0.004 * S],
      [L.rPan, 0.020 * S],
      [L.rPan * 0.90, 0.026 * S],
      [0, 0.010 * S]
    ], 12));

    const branchSpreadX = 0.145 * S;
    const candleSpecs = [
      { tag: 'center', x: 0, y: L.armTipY + 0.018 * S, z: L.reachZ, h: 0.175 * S, r: L.rCandle * 1.12 },
      { tag: 'l', x: branchSpreadX, y: L.armTipY - 0.012 * S, z: L.reachZ - 0.024 * S, h: 0.135 * S, r: L.rCandle * 0.92 },
      { tag: 'r', x: -branchSpreadX, y: L.armTipY - 0.012 * S, z: L.reachZ - 0.024 * S, h: 0.148 * S, r: L.rCandle * 0.92 }
    ];

    for (const sx of [-1, 1]) {
      const bGeo = makeTaperedTube([
        [0, L.armTipY - 0.016 * S, L.reachZ - 0.015 * S],
        [sx * branchSpreadX * 0.54, L.armTipY - 0.048 * S, L.reachZ - 0.020 * S],
        [sx * branchSpreadX, L.armTipY - 0.018 * S, L.reachZ - 0.024 * S]
      ], [0.013 * S, 0.011 * S, 0.010 * S], 12, 8, { profile: 'rect', capEnds: true });
      const branch = markNamedPart(makeMesh(`candelabra_branch_${sx > 0 ? 'l' : 'r'}`, bGeo, matIron));
      animGroup.add(branch);
      bGeo.dispose();
    }

    const dripGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 0.85, scaleY: 1.5, scaleZ: 0.85, seed: 11 });
    const wickGeo = makeRoundedBox(0.005 * S, 0.016 * S, 0.005 * S, 0.002 * S, 1, 2.2);

    for (const spec of candleSpecs) {
      const pan = markNamedPart(makeMesh(`candelabra_pan_${spec.tag}`, panGeo, matBrass));
      pan.position.set(spec.x, spec.y, spec.z);
      animGroup.add(pan);

      const cGeo = makeLatheProfile([
        [0, 0], [spec.r, 0], [spec.r * 0.98, spec.h * 0.78], [spec.r * 0.86, spec.h], [0, spec.h * 0.90]
      ], 10);
      const candle = markNamedPart(makeMesh(`candelabra_candle_${spec.tag}`, cGeo, matWax));
      candle.position.set(spec.x, spec.y + 0.008 * S, spec.z);
      candle.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(candle);
      cGeo.dispose();

      const drip = makeMesh(`candelabra_drip_${spec.tag}`, dripGeo, matWax);
      drip.position.set(spec.x + spec.r * 0.78, spec.y + spec.h * 0.74, spec.z + spec.r * 0.35);
      animGroup.add(drip);

      const wick = makeMesh(`candelabra_wick_${spec.tag}`, wickGeo, matIron, false);
      wick.position.set(spec.x, spec.y + 0.008 * S + spec.h, spec.z);
      animGroup.add(wick);

      if (spec.tag !== 'center') {
        const sideFlame = makeMesh(`candelabra_flame_${spec.tag}`, flameGeo, matFlame, false);
        sideFlame.position.set(spec.x, spec.y + 0.014 * S + spec.h, spec.z);
        sideFlame.scale.set(0.85, 0.85, 0.85);
        animGroup.add(sideFlame);
      } else {
        beaconPos = [spec.x, spec.y + 0.014 * S + spec.h, spec.z];
      }
    }
    panGeo.dispose();
    dripGeo.dispose();
    wickGeo.dispose();
  }

  const beaconCore = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, beaconPos, {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.2, swayAmpDeg: 3.5, swayHz: 1.8 }
  }));
  const flameMesh = markNamedPart(makeMesh('sconce_flame_core', flameGeo, matFlame, false));
  beaconCore.add(flameMesh);
  flameGeo.dispose();

  addSocket('vfx_flame', beaconCore, [0, 0.045 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addAutoCollider(animGroup, {
    name: 'col_sconce_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}