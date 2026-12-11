// Asset: urban_market_umbrella | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'urban_market_umbrella',
  name: 'Urban Market Umbrella',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'shade_canopy', 'interactive_crank', 'tiltable_canopy', 'customizable_colorway'],
  sceneTags: ['urban', 'market', 'umbrella', 'parasol', 'cafe', 'outdoor', 'plaza', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    under_canopy_table: 'Shaded floor zone beside mast for bistro table, display crate, or cafe stool',
    pole_hook: 'Side brass hook on lower mast for hanging tote bags, lanterns, or menu boards',
    top_stack: 'Top finial mount on canopy crown for flags, weather vanes, or festive toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bistro_terracotta',
      options: ['bistro_terracotta', 'emerald_bazaar', 'navy_harbor']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canopySpan: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.90,
      max: 2.80,
      step: 0.15
    },
    hasStringLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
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
      label: 'Terracotta Bistro Parasol',
      values: { colorway: 'bistro_terracotta', accentColor: '', canopySpan: 2.35, hasStringLights: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Harbor Parasol',
      values: { colorway: 'navy_harbor', accentColor: '', canopySpan: 1.90, hasStringLights: false, tiltAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Emerald Bazaar',
      values: { colorway: 'emerald_bazaar', accentColor: '', canopySpan: 2.80, hasStringLights: true, tiltAmount: 0.4, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Market Festoon Glow',
      values: { colorway: 'bistro_terracotta', accentColor: '#FF9E2C', canopySpan: 2.50, hasStringLights: true, tiltAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tilted Sunshade Canopy',
      values: { colorway: 'emerald_bazaar', accentColor: '#00E5FF', canopySpan: 2.20, hasStringLights: false, tiltAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'sidewalk_bistro_table',
    'wicker_produce_crate',
    'chalkboard_menu_easel',
    'festoon_cafe_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeLoftSurface, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bistro_terracotta', 'emerald_bazaar', 'navy_harbor'], 'bistro_terracotta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canopySpan = clamp(options.canopySpan, 1.90, 2.80, 2.35);
  const hasStringLights = options.hasStringLights !== undefined ? Boolean(options.hasStringLights) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canopySpan, hasStringLights, tiltAmount, nightMode, scale: scaleVal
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
    bistro_terracotta: {
      canopyA: '#C84B31', canopyB: '#F6EFE2', wood: '#9C6B3F',
      stone: '#737B86', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C'
    },
    emerald_bazaar: {
      canopyA: '#2D7D5B', canopyB: '#F5EEDB', wood: '#8B5A32',
      stone: '#6D747E', iron: '#353C45', brass: '#DEB052', glow: '#FFB347'
    },
    navy_harbor: {
      canopyA: '#2A4E85', canopyB: '#EEF4FA', wood: '#A37449',
      stone: '#7A8390', iron: '#323A46', brass: '#C99B48', glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bistro_terracotta;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBase = 0.34 * S;
  const footH = 0.022 * S;
  const baseH = 0.115 * S;
  const sleeveH = 0.25 * S;
  const rSleeve = 0.052 * S;
  const rPole = 0.030 * S;
  const crankY = 1.16 * S;
  const hookY = 1.34 * S;
  const tiltY = 1.62 * S;
  const rCanopy = canopySpan * 0.5 * S;
  const ribCount = 8;
  const runnerRelY = 0.34 * S;
  const crownRelY = 0.78 * S;
  const eaveRelY = 0.40 * S;
  const ventRaise = 0.068 * S;
  const rVent = rCanopy * 0.24;
  const valanceH = 0.155 * S;
  const finialH = 0.12 * S;
  const rBulb = 0.026 * S;

  const L = strictLayout({
    S, rBase, footH, baseH, sleeveH, rSleeve, rPole,
    crankY, hookY, tiltY, rCanopy, ribCount,
    runnerRelY, crownRelY, eaveRelY, ventRaise, rVent, valanceH, finialH, rBulb
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matCanopyA = makeMat('mat_umbrella_canopy_a', 'cloth_accent', {
    color: pal.canopyA, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCanopyB = makeMat('mat_umbrella_canopy_b', 'primary_surface', {
    color: pal.canopyB, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_umbrella_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03
  });
  const matStone = makeMat('mat_umbrella_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02
  });
  const matIron = makeMat('mat_umbrella_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_umbrella_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBulbCore = makeMat('mat_umbrella_bulb_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBulbGlass = makeMat('mat_umbrella_bulb_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bistro_terracotta;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_umbrella_canopy_a) matByName.mat_umbrella_canopy_a.color.set(p.canopyA);
    if (matByName.mat_umbrella_canopy_b) matByName.mat_umbrella_canopy_b.color.set(p.canopyB);
    if (matByName.mat_umbrella_wood) matByName.mat_umbrella_wood.color.set(p.wood);
    if (matByName.mat_umbrella_stone) matByName.mat_umbrella_stone.color.set(p.stone);
    if (matByName.mat_umbrella_iron) matByName.mat_umbrella_iron.color.set(p.iron);
    if (matByName.mat_umbrella_brass) matByName.mat_umbrella_brass.color.set(p.brass);
    if (matByName.mat_umbrella_bulb_core) {
      matByName.mat_umbrella_bulb_core.color.set(gHex);
      setDayEmissive(matByName.mat_umbrella_bulb_core, gHex, 0.18);
      setNightEmissive(matByName.mat_umbrella_bulb_core, gHex, 1.55);
    }
  });

  // 1. Weighted Stone & Cast-Iron Market Base
  const baseGroup = animGroup;
  const baseProfile = [
    [0, L.footH],
    [L.rBase * 0.98, L.footH],
    [L.rBase, L.footH + L.baseH * 0.28],
    [L.rBase * 0.94, L.footH + L.baseH * 0.68],
    [L.rBase * 0.78, L.footH + L.baseH * 0.90],
    [L.rBase * 0.42, L.footH + L.baseH],
    [0, L.footH + L.baseH]
  ];
  const basePlinthGeo = makeLatheProfile(baseProfile, lodSeg(16, 12));
  const basePlinth = markNamedPart(makeMesh('umbrella_base_plinth', basePlinthGeo, matStone));
  baseGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const rimBandProfile = [
    [L.rBase * 0.95, L.footH + L.baseH * 0.16],
    [L.rBase * 1.025, L.footH + L.baseH * 0.22],
    [L.rBase * 1.025, L.footH + L.baseH * 0.44],
    [L.rBase * 0.95, L.footH + L.baseH * 0.50]
  ];
  const rimBandGeo = makeLatheProfile(rimBandProfile, lodSeg(16, 12));
  const rimBand = makeMesh('umbrella_base_rim_band', rimBandGeo, matIron);
  baseGroup.add(rimBand);
  rimBandGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.010 * S, 1, smooth));
  for (let i = 0; i < 4; i++) {
    const ang = (i + 0.5) * Math.PI * 0.5;
    const fx = Math.cos(ang) * (L.rBase * 0.76);
    const fz = Math.sin(ang) * (L.rBase * 0.76);
    const pad = makeMesh(`umbrella_base_foot_${i + 1}`, footPadGeo, matIron);
    pad.position.set(fx, (L.footH + 0.008 * S) * 0.5, fz);
    pad.rotation.y = -ang;
    baseGroup.add(pad);

    makeStrutBetween(
      `umbrella_base_rib_${i + 1}`,
      [Math.cos(ang) * (L.rBase * 0.82), L.footH + L.baseH * 0.66, Math.sin(ang) * (L.rBase * 0.82)],
      [Math.cos(ang) * (L.rSleeve * 0.95), L.footH + L.baseH + L.sleeveH * 0.42, Math.sin(ang) * (L.rSleeve * 0.95)],
      [0.018 * S, 0.014 * S],
      matIron,
      { embed: 0.015 * S, radialSeg: 8, parent: baseGroup }
    );
  }
  footPadGeo.dispose();

  const sleeveProfile = [
    [0, L.footH + L.baseH - 0.015 * S],
    [L.rSleeve * 1.45, L.footH + L.baseH - 0.015 * S],
    [L.rSleeve * 1.38, L.footH + L.baseH + 0.025 * S],
    [L.rSleeve, L.footH + L.baseH + 0.055 * S],
    [L.rSleeve * 0.94, L.footH + L.baseH + L.sleeveH * 0.86],
    [L.rSleeve * 1.12, L.footH + L.baseH + L.sleeveH * 0.94],
    [L.rSleeve * 1.12, L.footH + L.baseH + L.sleeveH],
    [0, L.footH + L.baseH + L.sleeveH]
  ];
  const sleeveGeo = makeLatheProfile(sleeveProfile, lodSeg(14, 10));
  const sleeveMesh = markNamedPart(makeMesh('umbrella_base_sleeve', sleeveGeo, matIron));
  baseGroup.add(sleeveMesh);
  sleeveGeo.dispose();

  const thumbBolt = makeStrutBetween(
    'umbrella_base_bolt_stem',
    [0, L.footH + L.baseH + L.sleeveH * 0.72, L.rSleeve * 0.6],
    [0, L.footH + L.baseH + L.sleeveH * 0.72, L.rSleeve + 0.048 * S],
    0.010 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: baseGroup }
  );
  const boltKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, smooth));
  const boltKnob = makeMesh('umbrella_base_bolt_knob', boltKnobGeo, matBrass);
  boltKnob.position.set(0, L.footH + L.baseH + L.sleeveH * 0.72, L.rSleeve + 0.050 * S);
  baseGroup.add(boltKnob);
  boltKnobGeo.dispose();

  // 2. Lower Mast, Crank Winch Mechanism & Hanging Market Sign
  const lowerPoleGeo = makeLatheProfile([
    [0, L.footH + L.baseH * 0.5],
    [L.rPole, L.footH + L.baseH * 0.5],
    [L.rPole, L.tiltY + 0.015 * S],
    [0, L.tiltY + 0.015 * S]
  ], lodSeg(14, 10));
  const lowerPole = markNamedPart(makeMesh('umbrella_lower_pole', lowerPoleGeo, matWood));
  baseGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.32, 0], [L.rPole * 1.36, 0.018 * S],
    [L.rPole * 1.32, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(12, 8));
  for (const [ci, cy] of [[1, L.crankY - 0.11 * S], [2, L.crankY + 0.08 * S]]) {
    const col = makeMesh(`umbrella_pole_collar_${ci}`, collarGeo, matBrass);
    col.position.set(0, cy, 0);
    baseGroup.add(col);
  }
  collarGeo.dispose();

  const crankHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.155 * S, 0.118 * S, 0.018 * S, 2, smooth));
  const crankHousing = markNamedPart(makeMesh('umbrella_crank_housing', crankHousingGeo, matIron));
  crankHousing.position.set(0, L.crankY, L.rPole * 0.65);
  baseGroup.add(crankHousing);
  crankHousingGeo.dispose();

  const gearBezelGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.040 * S, 0.008 * S], [0.034 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(12, 8));
  const gearBezel = makeMesh('umbrella_crank_bezel', gearBezelGeo, matBrass);
  gearBezel.rotation.z = -Math.PI * 0.5;
  gearBezel.position.set(0.046 * S, L.crankY, L.rPole * 0.85);
  baseGroup.add(gearBezel);
  gearBezelGeo.dispose();

  // Articulated Crank Lever Pivot (hinge_mechanism contract)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', baseGroup, [0.066 * S, L.crankY, L.rPole * 0.85], {
    role: 'crank_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    defaultOpenRatio: tiltAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_turn_offset', { rot: [tiltAmount * Math.PI * 1.4, 0, 0] });

  makeStrutBetween('crank_axle_pin', [-0.016 * S, 0, 0], [0.026 * S, 0, 0], 0.011 * S, matBrass, { radialSeg: 8, parent: leverOffset });
  makeStrutBetween('crank_arm_bar', [0.022 * S, 0, 0], [0.028 * S, -0.115 * S, 0.012 * S], [0.012 * S, 0.010 * S], matIron, { embed: 0.008 * S, radialSeg: 8, parent: leverOffset });
  const gripGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.018 * S, 0.022 * S], [0.017 * S, 0.058 * S], [0.011 * S, 0.078 * S], [0, 0.082 * S]
  ], lodSeg(10, 8));
  const crankGrip = markNamedPart(makeMesh('umbrella_crank_grip', gripGeo, matWood));
  crankGrip.rotation.z = -Math.PI * 0.5;
  crankGrip.position.set(0.026 * S, -0.115 * S, 0.012 * S);
  leverOffset.add(crankGrip);
  gripGeo.dispose();

  // Asymmetric Side Hook & Hanging Market Placard (Hero Asymmetry on -X)
  makeStrutBetween('pole_side_hook_arm', [0, L.hookY, 0], [-0.14 * S, L.hookY + 0.015 * S, 0], 0.010 * S, matBrass, { embed: 0.012 * S, radialSeg: 8, parent: baseGroup });
  const hookTipGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  const hookTip = makeMesh('pole_side_hook_tip', hookTipGeo, matBrass);
  hookTip.position.set(-0.145 * S, L.hookY + 0.016 * S, 0);
  baseGroup.add(hookTip);
  hookTipGeo.dispose();

  const boardW = 0.24 * S;
  const boardH = 0.145 * S;
  const boardD = 0.020 * S;
  const boardCenterX = -0.195 * S;
  const boardCenterY = L.hookY - 0.115 * S;
  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(boardW, boardH, boardD, 0.008 * S, 1, smooth));
  const boardMesh = markNamedPart(makeMesh('umbrella_market_placard', boardGeo, matWood));
  boardMesh.position.set(boardCenterX, boardCenterY, 0);
  boardMesh.rotation.y = 0.22;
  baseGroup.add(boardMesh);
  boardGeo.dispose();

  for (const [si, sx] of [[1, -0.062 * S], [2, 0.062 * S]]) {
    const cosY = Math.cos(0.22);
    const sinY = Math.sin(0.22);
    const topX = boardCenterX + sx * cosY;
    const topZ = -sx * sinY;
    makeStrutBetween(
      `placard_chain_${si}`,
      [-0.125 * S + (si === 1 ? -0.012 * S : 0.012 * S), L.hookY + 0.012 * S, 0],
      [topX, boardCenterY + boardH * 0.46, topZ],
      0.005 * S, matBrass, { embed: 0.006 * S, radialSeg: 6, parent: baseGroup }
    );
  }

  const matSignDecal = makeCanvasDecal('mat_umbrella_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MARKET', w * 0.5, h * 0.36, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('OPEN DAILY', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.05 });
  mountSurfaceDecal('umbrella_placard_front', boardMesh, matSignDecal, [boardW * 0.86, boardH * 0.82], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: baseGroup
  });
  mountSurfaceDecal('umbrella_placard_back', boardMesh, matSignDecal, [boardW * 0.86, boardH * 0.82], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: baseGroup
  });

  // 3. Articulated Canopy Tilt Knuckle & Upper Assembly
  const knuckleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, 0.082 * S, 0.016 * S, 2, smooth));
  const knuckleBase = makeMesh('umbrella_tilt_knuckle_base', knuckleBaseGeo, matBrass);
  knuckleBase.position.set(0, L.tiltY - 0.025 * S, 0);
  baseGroup.add(knuckleBase);
  knuckleBaseGeo.dispose();

  const canopyTiltPivot = markNamedPart(mountPivotAtLocal('canopy_tilt_pivot', baseGroup, [0, L.tiltY, 0], {
    role: 'canopy_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 30] },
    defaultOpenRatio: tiltAmount
  }));
  const canopyOffset = makeOffsetGroup(canopyTiltPivot, 'canopy_tilt_offset', { rot: [tiltAmount * 0.45, 0, 0] });

  const hingePinGeo = makeLatheProfile([
    [0, -0.052 * S], [0.018 * S, -0.052 * S], [0.022 * S, -0.044 * S],
    [0.022 * S, 0.044 * S], [0.018 * S, 0.052 * S], [0, 0.052 * S]
  ], lodSeg(10, 8));
  const hingePin = makeMesh('umbrella_tilt_hinge_pin', hingePinGeo, matIron);
  hingePin.rotation.z = Math.PI * 0.5;
  canopyOffset.add(hingePin);
  hingePinGeo.dispose();

  const upperPoleGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rPole * 0.96, -0.02 * S],
    [L.rPole * 0.92, L.crownRelY + L.ventRaise + 0.04 * S],
    [0, L.crownRelY + L.ventRaise + 0.04 * S]
  ], lodSeg(14, 10));
  const upperPole = markNamedPart(makeMesh('umbrella_upper_pole', upperPoleGeo, matWood));
  canopyOffset.add(upperPole);
  upperPoleGeo.dispose();

  const hubProfile = (y0, rOuter, h) => [
    [0, y0], [rOuter * 0.85, y0], [rOuter, y0 + h * 0.3],
    [rOuter, y0 + h * 0.7], [rOuter * 0.85, y0 + h], [0, y0 + h]
  ];
  const runnerGeo = makeLatheProfile(hubProfile(L.runnerRelY - 0.045 * S, 0.062 * S, 0.095 * S), lodSeg(12, 8));
  const runnerHub = markNamedPart(makeMesh('umbrella_runner_hub', runnerGeo, matBrass));
  canopyOffset.add(runnerHub);
  runnerGeo.dispose();

  const crownGeo = makeLatheProfile(hubProfile(L.crownRelY - 0.040 * S, 0.072 * S, 0.082 * S), lodSeg(12, 8));
  const crownHub = markNamedPart(makeMesh('umbrella_crown_hub', crownGeo, matBrass));
  canopyOffset.add(crownHub);
  crownGeo.dispose();

  // 4. Sculpted 8-Gore Striped Canopy, Wooden Ribs, Stretcher Struts & Scalloped Valances
  const goreStep = (Math.PI * 2) / L.ribCount;
  const halfTan = Math.tan(goreStep * 0.5);
  const gorePath = [
    [0, L.crownRelY + 0.010 * S, 0.045 * S],
    [0, L.crownRelY - 0.075 * S, L.rCanopy * 0.36],
    [0, L.crownRelY - 0.215 * S, L.rCanopy * 0.70],
    [0, L.eaveRelY + 0.008 * S, L.rCanopy]
  ];
  const goreStations = [
    { t: 0.00, profile: 'rect', scaleX: Math.max(0.032 * S, 2 * 0.045 * S * halfTan * 0.96), scaleY: 0.018 * S },
    { t: 0.35, profile: 'rect', scaleX: 2 * (L.rCanopy * 0.36) * halfTan * 0.985, scaleY: 0.018 * S },
    { t: 0.70, profile: 'rect', scaleX: 2 * (L.rCanopy * 0.70) * halfTan * 0.985, scaleY: 0.018 * S },
    { t: 1.00, profile: 'rect', scaleX: 2 * L.rCanopy * halfTan * 0.99, scaleY: 0.020 * S }
  ];
  const goreGeo = makeLoftSurface(gorePath, goreStations, {
    tubularSeg: lodSeg(8, 6),
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0]
  });

  const valW = 2 * L.rCanopy * halfTan * 0.985;
  const valHalfW = valW * 0.5;
  const valPts = [
    [-valHalfW, 0.012 * S],
    [valHalfW, 0.012 * S],
    [valHalfW, -L.valanceH * 0.78],
    [valHalfW * 0.52, -L.valanceH],
    [0, -L.valanceH * 0.80],
    [-valHalfW * 0.52, -L.valanceH],
    [-valHalfW, -L.valanceH * 0.78]
  ];
  const valanceGeo = makeBeveledExtrude(valPts, 0.016 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 1
  });
  const ferruleGeo = makeLatheProfile([
    [0, -0.024 * S], [0.015 * S, -0.024 * S], [0.016 * S, 0.016 * S], [0.008 * S, 0.032 * S], [0, 0.034 * S]
  ], 8);

  const eavePoints = [];
  for (let i = 0; i < L.ribCount; i++) {
    const ribAng = i * goreStep;
    const goreAng = ribAng + goreStep * 0.5;
    const matGore = i % 2 === 0 ? matCanopyA : matCanopyB;

    const gore = makeMesh(`umbrella_canopy_gore_${i + 1}`, goreGeo, matGore);
    gore.rotation.y = goreAng;
    canopyOffset.add(gore);

    const valZ = L.rCanopy * Math.cos(goreStep * 0.5) - 0.004 * S;
    const valance = makeMesh(`umbrella_valance_${i + 1}`, valanceGeo, matGore);
    valance.position.set(Math.sin(goreAng) * valZ, L.eaveRelY, Math.cos(goreAng) * valZ);
    valance.rotation.y = goreAng;
    canopyOffset.add(valance);

    const ex = Math.sin(ribAng) * (L.rCanopy * 0.99);
    const ez = Math.cos(ribAng) * (L.rCanopy * 0.99);
    eavePoints.push([ex, L.eaveRelY - 0.016 * S, ez]);

    makeStrutBetween(
      `umbrella_rib_${i + 1}`,
      [Math.sin(ribAng) * 0.04 * S, L.crownRelY - 0.016 * S, Math.cos(ribAng) * 0.04 * S],
      [ex, L.eaveRelY - 0.018 * S, ez],
      [0.013 * S, 0.011 * S], matWood, { embed: 0.015 * S, radialSeg: 6, parent: canopyOffset }
    );

    const midX = Math.sin(ribAng) * (L.rCanopy * 0.50);
    const midZ = Math.cos(ribAng) * (L.rCanopy * 0.50);
    const midY = (L.crownRelY + L.eaveRelY) * 0.5 - 0.020 * S;
    makeStrutBetween(
      `umbrella_stretcher_${i + 1}`,
      [Math.sin(ribAng) * 0.045 * S, L.runnerRelY, Math.cos(ribAng) * 0.045 * S],
      [midX, midY, midZ],
      [0.010 * S, 0.009 * S], matWood, { embed: 0.014 * S, radialSeg: 6, parent: canopyOffset }
    );

    const ferrule = makeMesh(`umbrella_eave_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(ex * 1.01, L.eaveRelY - 0.016 * S, ez * 1.01);
    ferrule.rotation.y = ribAng;
    ferrule.rotation.x = Math.PI * 0.5 + 0.30;
    canopyOffset.add(ferrule);
  }
  goreGeo.dispose();
  valanceGeo.dispose();
  ferruleGeo.dispose();

  // 5. Raised Wind-Vent Cap & Turned Brass Crown Finial
  for (let i = 0; i < 4; i++) {
    const vang = i * Math.PI * 0.5;
    makeStrutBetween(
      `umbrella_vent_spacer_${i + 1}`,
      [Math.sin(vang) * (L.rVent * 0.58), L.crownRelY - 0.03 * S, Math.cos(vang) * (L.rVent * 0.58)],
      [Math.sin(vang) * (L.rVent * 0.58), L.crownRelY + L.ventRaise + 0.01 * S, Math.cos(vang) * (L.rVent * 0.58)],
      0.008 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: canopyOffset }
    );
  }

  const ventCapProfile = [
    [0, L.crownRelY + L.ventRaise + 0.072 * S],
    [L.rVent * 0.42, L.crownRelY + L.ventRaise + 0.056 * S],
    [L.rVent, L.crownRelY + L.ventRaise - 0.012 * S],
    [L.rVent * 0.96, L.crownRelY + L.ventRaise - 0.026 * S],
    [L.rVent * 0.38, L.crownRelY + L.ventRaise + 0.034 * S],
    [0, L.crownRelY + L.ventRaise + 0.044 * S]
  ];
  const ventCapGeo = makeLatheProfile(ventCapProfile, L.ribCount);
  const ventCap = markNamedPart(makeMesh('umbrella_wind_vent_cap', ventCapGeo, matCanopyA));
  canopyOffset.add(ventCap);
  ventCapGeo.dispose();

  const finialBaseY = L.crownRelY + L.ventRaise + 0.058 * S;
  const finialGeo = makeLatheProfile([
    [0, finialBaseY],
    [0.052 * S, finialBaseY],
    [0.044 * S, finialBaseY + 0.022 * S],
    [0.020 * S, finialBaseY + 0.042 * S],
    [0.032 * S, finialBaseY + 0.078 * S],
    [0.012 * S, finialBaseY + L.finialH * 0.92],
    [0, finialBaseY + L.finialH]
  ], lodSeg(12, 8));
  const finialMesh = markNamedPart(makeMesh('umbrella_crown_finial', finialGeo, matBrass));
  canopyOffset.add(finialMesh);
  finialGeo.dispose();

  // 6. Optional Under-Canopy Market Festoon String Lights (Structure Knob)
  if (hasStringLights) {
    const capGeo = makeLatheProfile([
      [0, 0.016 * S], [0.012 * S, 0.016 * S], [0.014 * S, -0.008 * S], [0, -0.008 * S]
    ], 8);
    const bulbCoreGeo = new THREE.SphereGeometry(L.rBulb * 0.56, 8, 6);
    const bulbGlassGeo = new THREE.SphereGeometry(L.rBulb, 10, 8);

    for (let i = 0; i < L.ribCount; i++) {
      const pA = eavePoints[i];
      const pB = eavePoints[(i + 1) % L.ribCount];
      const a0 = [pA[0] * 0.82, pA[1] + 0.035 * S, pA[2] * 0.82];
      const b0 = [pB[0] * 0.82, pB[1] + 0.035 * S, pB[2] * 0.82];
      const mid = [
        (a0[0] + b0[0]) * 0.5,
        (a0[1] + b0[1]) * 0.5 - 0.065 * S,
        (a0[2] + b0[2]) * 0.5
      ];
      const cordGeo = makeTaperedTube([a0, mid, b0], 0.005 * S, 8, 6, { profile: 'round' });
      const cord = makeMesh(`festoon_cord_${i + 1}`, cordGeo, matIron, false);
      canopyOffset.add(cord);
      cordGeo.dispose();

      const cap = makeMesh(`festoon_bulb_cap_${i + 1}`, capGeo, matBrass, false);
      cap.position.set(mid[0], mid[1] - 0.012 * S, mid[2]);
      canopyOffset.add(cap);

      const core = makeMesh(`festoon_bulb_core_${i + 1}`, bulbCoreGeo, matBulbCore, false);
      core.position.set(mid[0], mid[1] - 0.036 * S, mid[2]);
      canopyOffset.add(core);

      const glass = makeMesh(`festoon_bulb_glass_${i + 1}`, bulbGlassGeo, matBulbGlass, false);
      glass.position.set(mid[0], mid[1] - 0.036 * S, mid[2]);
      canopyOffset.add(glass);
    }
    capGeo.dispose();
    bulbCoreGeo.dispose();
    bulbGlassGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('under_canopy_table', animGroup, [0, 0, L.rBase + 0.28 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pole_hook', animGroup, [-0.14 * S, L.hookY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('top_stack', canopyOffset, [0, finialBaseY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([basePlinth, sleeveMesh], {
    name: 'col_umbrella_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerPole, crankHousing], {
    name: 'col_umbrella_pole',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([canopyOffset], {
    name: 'col_umbrella_canopy',
    type: 'box',
    parentNode: canopyOffset,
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