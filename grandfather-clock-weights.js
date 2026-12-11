// Asset: grandfather_clock_weights | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Horological brass grandfather clock weights suspended on a molded timber & brass test gantry.
// Features prismatic-slide weights, top ratchet gears, winding crank lever_pivot, and night escapement jewel.

export const meta = {
  id: 'grandfather_clock_weights',
  name: 'Grandfather Clock Weights',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'customizable_colorway', 'night_accent_glow'],
  sceneTags: ['horology', 'clock', 'weights', 'brass', 'antique', 'retro_tech', 'mechanical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    top_stack: 'Top center of clockwork architrave bridge for small horological tools or oilers',
    interior_socket: 'Velvet-lined base tray beneath the hanging weights for spare parts or keys',
    slot_1: 'Side brass peg on the left upright pillar for hanging a winding key or pocket tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'polished_brass',
      options: ['polished_brass', 'aged_bronze', 'midnight_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    weightCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasWindingCrank: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    windLevel: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      label: 'Triple Chime Brass',
      values: { colorway: 'polished_brass', accentColor: '', weightCount: 3, hasWindingCrank: true, windLevel: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Twin Weight',
      values: { colorway: 'aged_bronze', accentColor: '', weightCount: 2, hasWindingCrank: false, windLevel: 0.2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cathedral Chime',
      values: { colorway: 'polished_brass', accentColor: '#FF9E2C', weightCount: 3, hasWindingCrank: true, windLevel: 0.9, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Horology',
      values: { colorway: 'midnight_iron', accentColor: '#00E5FF', weightCount: 3, hasWindingCrank: false, windLevel: 0.1, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Regulator Set',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', weightCount: 2, hasWindingCrank: true, windLevel: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'antique_grandfather_clock',
    'brass_pendulum_bob',
    'clockmaker_winding_key',
    'horologist_gear_workbench'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['polished_brass', 'aged_bronze', 'midnight_iron'], 'polished_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const weightCount = clampInt(options.weightCount, 2, 3, 3);
  const hasWindingCrank = options.hasWindingCrank !== undefined ? Boolean(options.hasWindingCrank) : true;
  const windLevel = clamp(options.windLevel, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, weightCount, hasWindingCrank, windLevel, nightMode, scale: scaleVal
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
    polished_brass: { wood: '#7C4D2B', woodDark: '#59341B', brass: '#D8A648', iron: '#3A424D', velvet: '#7E2430', gem: '#FF9E2C' },
    aged_bronze:    { wood: '#5C3D26', woodDark: '#412A1A', brass: '#B08448', iron: '#3E3834', velvet: '#2E4C44', gem: '#FFB74D' },
    midnight_iron:  { wood: '#3A3E48', woodDark: '#262A32', brass: '#C2B078', iron: '#2B313B', velvet: '#273859', gem: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.polished_brass;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.042 * S;
  const plinthW = (weightCount === 3 ? 0.66 : 0.50) * S;
  const plinthH = 0.095 * S;
  const plinthD = 0.30 * S;
  const trayH = 0.036 * S;
  const plinthTopY = footH + plinthH;
  const pillarW = 0.062 * S;
  const pillarD = 0.072 * S;
  const pillarH = 0.90 * S;
  const pillarX = plinthW * 0.5 - pillarW * 0.5 - 0.028 * S;
  const bridgeY = plinthTopY + pillarH;
  const bridgeW = plinthW + 0.04 * S;
  const bridgeH = 0.092 * S;
  const bridgeD = 0.16 * S;
  const pulleyY = bridgeY - 0.024 * S;
  const rPulley = 0.036 * S;
  const rWeight = 0.046 * S;
  const weightBodyH = 0.31 * S;
  const weightMidY = plinthTopY + trayH + 0.32 * S;
  const slideRange = 0.19 * S;
  const weightSpanX = weightCount === 3 ? 0.165 * S : 0.125 * S;
  const crankX = bridgeW * 0.5 + 0.008 * S;
  const crankY = bridgeY + bridgeH * 0.42;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, trayH, plinthTopY,
    pillarW, pillarD, pillarH, pillarX,
    bridgeY, bridgeW, bridgeH, bridgeD,
    pulleyY, rPulley, rWeight, weightBodyH, weightMidY, slideRange, weightSpanX,
    crankX, crankY, weightCount, hasWindingCrank
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);
  const segRadial = lodSeg(20, 12);

  const matWood = makeMat('mat_clock_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_clock_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_clock_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matIron = makeMat('mat_clock_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matVelvet = makeMat('mat_clock_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_clock_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_clock_wood) matByName.mat_clock_wood.color.set(p.wood);
    if (matByName.mat_clock_wood_dark) matByName.mat_clock_wood_dark.color.set(p.woodDark);
    if (matByName.mat_clock_brass) matByName.mat_clock_brass.color.set(p.brass);
    if (matByName.mat_clock_iron) matByName.mat_clock_iron.color.set(p.iron);
    if (matByName.mat_clock_velvet) matByName.mat_clock_velvet.color.set(p.velvet);
    if (matByName.mat_clock_gem) {
      matByName.mat_clock_gem.color.set(gHex);
      setDayEmissive(matByName.mat_clock_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_clock_gem, gHex, 1.35);
    }
  });

  // 1. Stepped Plinth Base, Brass Bun Feet & Velvet Cushion Tray
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.036 * S, 0.012 * S],
    [0.038 * S, 0.026 * S],
    [0.026 * S, 0.038 * S],
    [0.028 * S, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], lodSeg(14, 10)));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`clock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smooth, 0.96);
  const plinthMesh = markNamedPart(makeMesh('clock_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trayGeo = makeRecessedPanel(L.plinthW - 0.12 * S, L.trayH, L.plinthD - 0.065 * S, 0.024 * S, L.trayH * 0.62, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('clock_weight_tray', trayGeo, matWoodDark));
  trayMesh.position.set(0, L.plinthTopY + L.trayH * 0.5 - 0.004 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const velvetPadGeo = makeRoundedBox(L.plinthW - 0.175 * S, 0.012 * S, L.plinthD - 0.12 * S, 0.004 * S, 1, 2.4);
  const velvetPad = makeMesh('clock_tray_velvet', velvetPadGeo, matVelvet);
  velvetPad.position.set(0, L.plinthTopY + 0.012 * S, 0);
  animGroup.add(velvetPad);
  velvetPadGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_clock_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B254';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#9C7838';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XII · HOROLOGY · VI', w * 0.5, h * 0.42, w - 44);
    ctx2d.font = 'bold 17px monospace';
    ctx2d.fillStyle = '#D4A850';
    ctx2d.fillText('8-DAY WEIGHT DRIVE', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('clock_front_plaque', plinthMesh, matPlaqueDecal, [0.22 * S, 0.056 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Sculpted Pillars, Rear Structural Rail & Top Architrave Bridge
  const pillarGeo = makeRoundedBox(L.pillarW, L.pillarH, L.pillarD, 0.012 * S, 2, smooth, 0.94);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.018 * S, 0.032 * S, L.pillarD + 0.018 * S, 0.008 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.014 * S],
    [0.018 * S, 0.028 * S],
    [0.024 * S, 0.050 * S],
    [0.014 * S, 0.072 * S],
    [0.005 * S, 0.095 * S],
    [0, 0.102 * S]
  ], lodSeg(14, 10)));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.pillarX;
    const pillar = markNamedPart(makeMesh(`clock_pillar_${tag}`, pillarGeo, matWood));
    pillar.position.set(px, L.plinthTopY + L.pillarH * 0.5 - 0.008 * S, 0);
    animGroup.add(pillar);

    const botCollar = makeMesh(`clock_pillar_collar_bot_${tag}`, collarGeo, matBrass);
    botCollar.position.set(px, L.plinthTopY + 0.022 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`clock_pillar_collar_top_${tag}`, collarGeo, matBrass);
    topCollar.position.set(px, L.bridgeY - 0.022 * S, 0);
    animGroup.add(topCollar);

    const finial = makeMesh(`clock_finial_${tag}`, finialGeo, matBrass);
    finial.position.set(px, L.bridgeY + L.bridgeH - 0.008 * S, 0);
    animGroup.add(finial);
  }
  pillarGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  // Left pillar brass key peg (host for slot_1 socket)
  const pegMesh = makeMesh('clock_key_peg', makeStrutBetween(
    'clock_key_peg_strut',
    [L.pillarX + L.pillarW * 0.35, L.plinthTopY + L.pillarH * 0.58, 0],
    [L.pillarX + L.pillarW * 0.5 + 0.042 * S, L.plinthTopY + L.pillarH * 0.58 + 0.012 * S, 0],
    [0.009 * S, 0.007 * S],
    matBrass,
    { embed: 0.012 * S }
  ).geometry, matBrass);
  animGroup.add(pegMesh);
  const pegKnob = makeMesh('clock_key_peg_knob', new THREE.SphereGeometry(0.013 * S, 8, 8), matBrass);
  pegKnob.position.set(L.pillarX + L.pillarW * 0.5 + 0.044 * S, L.plinthTopY + L.pillarH * 0.58 + 0.012 * S, 0);
  animGroup.add(pegKnob);

  // Rear structural tie-rail & corner gusset brackets for rich back_34 silhouette
  const rearRailGeo = makeRoundedBox(L.pillarX * 2 - L.pillarW * 0.4, 0.068 * S, 0.032 * S, 0.008 * S, 1, 2.6);
  const rearRailTop = makeMesh('clock_rear_rail_top', rearRailGeo, matWoodDark);
  rearRailTop.position.set(0, L.plinthTopY + L.pillarH * 0.72, -L.pillarD * 0.42);
  animGroup.add(rearRailTop);
  const rearRailLow = makeMesh('clock_rear_rail_low', rearRailGeo, matWoodDark);
  rearRailLow.position.set(0, L.plinthTopY + L.pillarH * 0.24, -L.pillarD * 0.42);
  animGroup.add(rearRailLow);
  rearRailGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.076 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    for (const [ryIdx, ry] of [L.plinthTopY + L.pillarH * 0.72, L.plinthTopY + L.pillarH * 0.24].entries()) {
      const br = makeMesh(`clock_rear_bracket_${tag}_${ryIdx + 1}`, bracketGeo, matIron);
      br.position.set(sx * (L.pillarX - L.pillarW * 0.45), ry, -L.pillarD * 0.42 - 0.016 * S);
      animGroup.add(br);
      const rv = makeMesh(`clock_rear_rivet_${tag}_${ryIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.pillarX - L.pillarW * 0.45), ry, -L.pillarD * 0.42 - 0.024 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // Top Architrave Bridge, Brass Gearbox Plate, Gears & Escapement Night Jewel
  const bridgeGeo = makeRoundedBox(L.bridgeW, L.bridgeH, L.bridgeD, 0.016 * S, 2, smooth, 1.03);
  const bridgeMesh = markNamedPart(makeMesh('clock_top_bridge', bridgeGeo, matWood));
  bridgeMesh.position.set(0, L.bridgeY + L.bridgeH * 0.5 - 0.008 * S, 0);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const gearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bridgeW - 0.14 * S, 0.022 * S, L.bridgeD - 0.036 * S, 0.006 * S, 1, 2.8));
  const gearPlate = makeMesh('clock_gear_plate', gearPlateGeo, matIron);
  gearPlate.position.set(0, L.bridgeY + L.bridgeH - 0.004 * S, 0);
  animGroup.add(gearPlate);
  gearPlateGeo.dispose();

  const mainGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(12, 0.056 * S, 0.041 * S, 0.48), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const subGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.036 * S, 0.025 * S, 0.48), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
  const gearL = makeMesh('clock_ratchet_gear_l', mainGearGeo, matBrass);
  gearL.position.set(-0.048 * S, L.bridgeY + L.bridgeH + 0.022 * S, 0.012 * S);
  animGroup.add(gearL);
  const gearR = makeMesh('clock_ratchet_gear_r', subGearGeo, matBrass);
  gearR.position.set(0.036 * S, L.bridgeY + L.bridgeH + 0.018 * S, -0.014 * S);
  gearR.rotation.z = 0.25;
  animGroup.add(gearR);
  mainGearGeo.dispose(); subGearGeo.dispose();

  // Escapement Jewel Crest (localized emissive focal point <= 10%)
  const jewelHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.048 * S, 0.012 * S, 2, 2.5));
  const jewelHousing = markNamedPart(makeMesh('clock_crest_housing', jewelHousingGeo, matBrass));
  jewelHousing.position.set(0, L.bridgeY + L.bridgeH * 0.44, L.bridgeD * 0.5 + 0.006 * S);
  animGroup.add(jewelHousing);
  jewelHousingGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.021 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('clock_escapement_jewel', jewelGeo, matGem, false));
  jewelMesh.position.set(0, L.bridgeY + L.bridgeH * 0.44, L.bridgeD * 0.5 + 0.028 * S);
  animGroup.add(jewelMesh);
  jewelGeo.dispose();

  // 3. Winding Crank Lever Pivot (hinge_mechanism)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.crankX, L.crankY, 0], {
    role: 'winding_crank',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 90] },
    defaultOpenRatio: windLevel
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_wind_offset', { rot: [(windLevel - 0.5) * 1.4, 0, 0] });

  const arborGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.022 * S, -0.022 * S],
    [0.024 * S, 0.014 * S],
    [0.018 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(14, 10)));
  const arborMesh = makeMesh('clock_winding_arbor', arborGeo, matBrass);
  arborMesh.rotation.z = -Math.PI * 0.5;
  leverOffset.add(arborMesh);
  arborGeo.dispose();

  if (L.hasWindingCrank) {
    const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.135 * S, 0.026 * S, 0.006 * S, 1, 2.8));
    const crankArm = markNamedPart(makeMesh('clock_crank_arm', crankArmGeo, matIron));
    crankArm.position.set(0.028 * S, 0.056 * S, 0);
    leverOffset.add(crankArm);
    crankArmGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0],
      [0.010 * S, 0],
      [0.015 * S, 0.014 * S],
      [0.017 * S, 0.048 * S],
      [0.013 * S, 0.072 * S],
      [0.008 * S, 0.080 * S],
      [0, 0.080 * S]
    ], lodSeg(12, 10));
    const handleMesh = markNamedPart(makeMesh('clock_crank_handle', handleGeo, matWoodDark));
    handleMesh.rotation.z = -Math.PI * 0.5;
    handleMesh.position.set(0.032 * S, 0.112 * S, 0);
    leverOffset.add(handleMesh);
    handleGeo.dispose();
  }

  // 4. Hero Brass Grandfather Clock Weights, Pulleys, Chains & Prismatic Slide Pivots
  const weightXs = L.weightCount === 3
    ? [-L.weightSpanX, 0, L.weightSpanX]
    : [-L.weightSpanX, L.weightSpanX];
  const weightStaggers = L.weightCount === 3 ? [-0.075 * S, 0.055 * S, -0.020 * S] : [-0.055 * S, 0.055 * S];

  const pulleyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rPulley, -0.014 * S],
    [L.rPulley, -0.007 * S],
    [L.rPulley * 0.72, -0.003 * S],
    [L.rPulley * 0.72, 0.003 * S],
    [L.rPulley, 0.007 * S],
    [L.rPulley, 0.014 * S],
    [0, 0.014 * S]
  ], segRadial));

  const weightShellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.weightBodyH * 0.5 - 0.026 * S],
    [0.010 * S, -L.weightBodyH * 0.5 - 0.022 * S],
    [0.015 * S, -L.weightBodyH * 0.5 - 0.008 * S],
    [L.rWeight * 0.88, -L.weightBodyH * 0.5],
    [L.rWeight * 1.08, -L.weightBodyH * 0.5 + 0.014 * S],
    [L.rWeight * 0.98, -L.weightBodyH * 0.5 + 0.028 * S],
    [L.rWeight, -L.weightBodyH * 0.5 + 0.040 * S],
    [L.rWeight, L.weightBodyH * 0.5 - 0.040 * S],
    [L.rWeight * 0.98, L.weightBodyH * 0.5 - 0.028 * S],
    [L.rWeight * 1.08, L.weightBodyH * 0.5 - 0.014 * S],
    [L.rWeight * 0.86, L.weightBodyH * 0.5],
    [0.018 * S, L.weightBodyH * 0.5 + 0.014 * S],
    [0.014 * S, L.weightBodyH * 0.5 + 0.024 * S],
    [0, L.weightBodyH * 0.5 + 0.026 * S]
  ], segRadial));

  const cushionRingGeo = new THREE.TorusGeometry(L.rWeight * 0.88, 0.0075 * S, 8, 16);
  const hookRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 12);
  const tailRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0042 * S, 8, 12);
  const axleCapGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (let i = 0; i < weightXs.length; i++) {
    const idx = i + 1;
    const wx = weightXs[i];
    const dy = (windLevel - 0.5) * L.slideRange * 1.6 + weightStaggers[i];
    const currentCenterY = L.weightMidY + dy;
    const weightTopHookY = currentCenterY + L.weightBodyH * 0.5 + 0.034 * S;

    // Tray cushion ring directly beneath weight
    const cushion = makeMesh(`clock_tray_cushion_${idx}`, cushionRingGeo, matBrass);
    cushion.rotation.x = Math.PI * 0.5;
    cushion.position.set(wx, L.plinthTopY + 0.020 * S, 0);
    animGroup.add(cushion);

    // Upper brass pulley sheave mounted under bridge
    const pulley = markNamedPart(makeMesh(`clock_pulley_${idx}`, pulleyGeo, matBrass));
    pulley.rotation.z = Math.PI * 0.5;
    pulley.position.set(wx, L.pulleyY, 0);
    animGroup.add(pulley);

    // Pulley hanger clevis linking bridge to pulley axle
    const clevis = makeStrutBetween(
      `clock_pulley_clevis_${idx}`,
      [wx, L.bridgeY + 0.025 * S, 0],
      [wx, L.pulleyY, 0],
      [0.012 * S, 0.012 * S],
      matIron,
      { embed: 0.010 * S }
    );
    animGroup.add(clevis);

    const axleCapF = makeMesh(`clock_pulley_cap_f_${idx}`, axleCapGeo, matIron);
    axleCapF.position.set(wx, L.pulleyY, 0.018 * S);
    animGroup.add(axleCapF);
    const axleCapB = makeMesh(`clock_pulley_cap_b_${idx}`, axleCapGeo, matIron);
    axleCapB.position.set(wx, L.pulleyY, -0.018 * S);
    animGroup.add(axleCapB);

    // Suspension chain bridging pulley to current weight top hook (zero floating gap)
    const chainMain = makeStrutBetween(
      `clock_chain_main_${idx}`,
      [wx, L.pulleyY, 0.008 * S],
      [wx, weightTopHookY, 0],
      [0.0052 * S, 0.0052 * S],
      matBrass,
      { embed: 0.014 * S }
    );
    animGroup.add(chainMain);

    // Return-side counterweight chain tail with brass pull ring
    const tailLen = 0.24 * S + (1.0 - windLevel) * 0.14 * S;
    const tailEndY = Math.max(L.plinthTopY + 0.08 * S, L.pulleyY - tailLen);
    const chainTail = makeStrutBetween(
      `clock_chain_tail_${idx}`,
      [wx, L.pulleyY, -0.016 * S],
      [wx, tailEndY, -0.028 * S],
      [0.0045 * S, 0.0045 * S],
      matIron,
      { embed: 0.010 * S }
    );
    animGroup.add(chainTail);

    const pullRing = makeMesh(`clock_chain_ring_${idx}`, tailRingGeo, matBrass);
    pullRing.position.set(wx, tailEndY - 0.010 * S, -0.028 * S);
    animGroup.add(pullRing);

    // Prismatic-slide pivot for each brass weight
    const wPivot = markNamedPart(mountPivotAtLocal(`weight_${idx}_pivot`, animGroup, [wx, L.weightMidY, 0], {
      role: 'weight_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      limitsMeters: { y: [-L.slideRange, L.slideRange] },
      defaultOpenRatio: windLevel
    }));
    const wOffset = makeOffsetGroup(wPivot, `weight_${idx}_slide_offset`, { rot: [0, 0, 0], pos: [0, dy, 0] });

    const wBody = markNamedPart(makeMesh(`clock_weight_shell_${idx}`, weightShellGeo, matBrass));
    wOffset.add(wBody);

    const wBand = makeMesh(`clock_weight_band_${idx}`, new THREE.TorusGeometry(L.rWeight + 0.003 * S, 0.0055 * S, 8, segRadial), matIron);
    wBand.rotation.x = Math.PI * 0.5;
    wOffset.add(wBand);

    const wHook = makeMesh(`clock_weight_hook_${idx}`, hookRingGeo, matIron);
    wHook.position.set(0, L.weightBodyH * 0.5 + 0.032 * S, 0);
    wOffset.add(wHook);
  }

  pulleyGeo.dispose();
  weightShellGeo.dispose();
  cushionRingGeo.dispose();
  hookRingGeo.dispose();
  tailRingGeo.dispose();
  axleCapGeo.dispose();
  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.bridgeY + L.bridgeH + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.pillarX + L.pillarW * 0.5 + 0.032 * S, L.plinthTopY + L.pillarH * 0.58, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_clock_weights_frame',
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