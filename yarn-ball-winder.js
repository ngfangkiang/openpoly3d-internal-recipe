// Asset: yarn_ball_winder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan hand-cranked tabletop yarn ball winder with spinning bobbin, meshed gears,
// foldable wire tension guide, table C-clamp, stitch-marker tray, and center-pull yarn cake.

export const meta = {
  id: 'yarn_ball_winder',
  name: 'Artisan Yarn Ball Winder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_crank', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'yarn', 'winder', 'knitting', 'cozy', 'artisan', 'tool', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of spindle finial for mounting a yarn swift cap or decorative topper',
    slot_1: 'Recessed left base tray for resting crochet hooks, yarn snips, or stitch markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_beech',
      options: ['artisan_beech', 'mint_enamel', 'walnut_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cakeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.70,
      max: 1.25,
      step: 0.05
    },
    hasYarnCake: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    crankAngle: {
      type: 'number',
      group: 'state',
      default: 0.15,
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Beech Hero',
      values: { colorway: 'artisan_beech', accentColor: '', cakeSize: 1.0, hasYarnCake: true, crankAngle: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Bobbin',
      values: { colorway: 'mint_enamel', accentColor: '', cakeSize: 0.70, hasYarnCake: false, crankAngle: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Worsted Cake',
      values: { colorway: 'walnut_brass', accentColor: '', cakeSize: 1.25, hasYarnCake: true, crankAngle: 0.40, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cozy Night Craft Studio',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', cakeSize: 1.05, hasYarnCake: true, crankAngle: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mint Enamel Unwound',
      values: { colorway: 'mint_enamel', accentColor: '#00E5FF', cakeSize: 0.85, hasYarnCake: false, crankAngle: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_yarn_bowl',
    'umbrella_yarn_swift',
    'bamboo_knitting_needles_jar',
    'artisan_tailor_shears'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_beech', 'mint_enamel', 'walnut_brass'], 'artisan_beech');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cakeSize = clamp(options.cakeSize, 0.70, 1.25, 1.0);
  const hasYarnCake = options.hasYarnCake !== undefined ? Boolean(options.hasYarnCake) : true;
  const crankAngle = clamp(options.crankAngle, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, cakeSize, hasYarnCake, crankAngle, nightMode, scale: scaleVal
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
    artisan_beech: {
      wood: '#A6754B',
      body: '#D9B894',
      brass: '#D4A24C',
      iron: '#3E4652',
      yarn: '#C94B59',
      yarnAccent: '#E87A86',
      gem: '#FF9E2C'
    },
    mint_enamel: {
      wood: '#B98C62',
      body: '#7CC6B8',
      brass: '#D8B25C',
      iron: '#3A434E',
      yarn: '#F2C14E',
      yarnAccent: '#FFE08A',
      gem: '#00E5FF'
    },
    walnut_brass: {
      wood: '#6B442A',
      body: '#4A3428',
      brass: '#E0AE4E',
      iron: '#2E333B',
      yarn: '#3B8C5A',
      yarnAccent: '#69B886',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_beech;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const footH = 0.022 * S;
  const baseW = 0.44 * S;
  const baseH = 0.064 * S;
  const baseD = 0.30 * S;
  const baseTopY = footH + baseH;

  const gbX = 0.058 * S;
  const gbW = 0.168 * S;
  const gbH = 0.138 * S;
  const gbD = 0.176 * S;
  const gbCenterY = baseTopY + gbH * 0.5 - 0.010 * S;
  const gbTopY = baseTopY + gbH - 0.010 * S;

  const crankX = gbX + gbW * 0.5 + 0.024 * S;
  const crankY = gbCenterY + 0.008 * S;
  const crankZ = 0;
  const rGear = 0.058 * S;
  const crankArmLen = 0.118 * S;
  const crankRad = crankAngle * Math.PI * 2;

  const spindleX = gbX;
  const spindleY = gbTopY - 0.006 * S;
  const spindleZ = 0;
  const rPinion = 0.042 * S;
  const rFlange = 0.082 * S;
  const bobbinBotY = 0.036 * S;
  const bobbinH = 0.190 * S;
  const rBobbinBot = 0.032 * S;
  const rBobbinTop = 0.019 * S;

  const rCake = 0.096 * cakeSize * S;
  const cakeH = 0.138 * cakeSize * S;
  const cakeBotY = 0.044 * S;
  const cakeTopY = cakeBotY + cakeH;

  const guideBaseX = -0.095 * S;
  const guideBaseY = baseTopY - 0.006 * S;
  const guideBaseZ = 0.082 * S;
  const trayX = -0.122 * S;
  const trayZ = -0.038 * S;
  const clampX = gbX;
  const clampZ = -baseD * 0.5 + 0.012 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, baseTopY,
    gbX, gbW, gbH, gbD, gbCenterY, gbTopY,
    crankX, crankY, crankZ, rGear, crankArmLen, crankRad,
    spindleX, spindleY, spindleZ, rPinion, rFlange, bobbinBotY, bobbinH, rBobbinBot, rBobbinTop,
    rCake, cakeH, cakeBotY, cakeTopY,
    guideBaseX, guideBaseY, guideBaseZ, trayX, trayZ, clampX, clampZ
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_winder_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matBody = makeMat('mat_winder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_winder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_winder_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_winder_rubber', 'secondary_trim', {
    color: '#2A2E35', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matYarn = makeMat('mat_winder_yarn', 'cloth_accent', {
    color: pal.yarn, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matYarnAccent = makeMat('mat_winder_yarn_accent', 'cloth_accent', {
    color: pal.yarnAccent, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_winder_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.14,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_beech;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_winder_wood) matByName.mat_winder_wood.color.set(p.wood);
    if (matByName.mat_winder_body) matByName.mat_winder_body.color.set(p.body);
    if (matByName.mat_winder_brass) matByName.mat_winder_brass.color.set(p.brass);
    if (matByName.mat_winder_iron) matByName.mat_winder_iron.color.set(p.iron);
    if (matByName.mat_winder_yarn) matByName.mat_winder_yarn.color.set(p.yarn);
    if (matByName.mat_winder_yarn_accent) matByName.mat_winder_yarn_accent.color.set(p.yarnAccent);
    if (matByName.mat_winder_gem) {
      matByName.mat_winder_gem.color.set(gHex);
      setDayEmissive(matByName.mat_winder_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_winder_gem, gHex, 1.35);
    }
  });

  // 1. Weighted Sculpted Base Plinth & 4 Non-Slip Rubber Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.016 * S, 2, smoothVal, 0.94));
  const baseMesh = markNamedPart(makeMesh('winder_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.008 * S], [0.024 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`winder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front Brass Maker's Nameplate Decal
  const matPlateDecal = makeCanvasDecal('mat_winder_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#382515';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#E8C57B';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#F3D28A';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOOM & CO.', w * 0.5, h * 0.52, w - 48);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('winder_nameplate', baseMesh, matPlateDecal, [0.145 * S, 0.038 * S], {
    face: '+z',
    offsetUV: [0.03 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Gearbox Pedestal Housing, Bearing Bosses, Rear Inspection Plate & Status Jewel
  const gbGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gbW, L.gbH, L.gbD, 0.018 * S, 2, smoothVal, 0.90));
  const gbMesh = markNamedPart(makeMesh('winder_gearbox', gbGeo, matBody));
  gbMesh.position.set(L.gbX, L.gbCenterY, 0);
  animGroup.add(gbMesh);
  gbGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.060 * S, 0.008 * S], [0.050 * S, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const topCollar = markNamedPart(makeMesh('winder_spindle_collar', collarGeo, matBrass));
  topCollar.position.set(L.spindleX, L.gbTopY - 0.008 * S, 0);
  animGroup.add(topCollar);
  collarGeo.dispose();

  const sideBossGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.034 * S, 0.018 * S], [0.026 * S, 0.024 * S], [0, 0.024 * S]
  ], 16);
  const sideBoss = makeMesh('winder_crank_boss', sideBossGeo, matBrass);
  sideBoss.rotation.z = -Math.PI * 0.5;
  sideBoss.position.set(L.gbX + L.gbW * 0.5 - 0.006 * S, L.crankY, 0);
  animGroup.add(sideBoss);
  sideBossGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gbW * 0.72, L.gbH * 0.62, 0.016 * S, 0.005 * S, 1, 3.0));
  const backPlate = markNamedPart(makeMesh('winder_back_plate', backPlateGeo, matIron));
  backPlate.position.set(L.gbX, L.gbCenterY, -L.gbD * 0.5 - 0.002 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rBack = makeMesh(`winder_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rBack.position.set(L.gbX + sx * L.gbW * 0.28, L.gbCenterY + sy * L.gbH * 0.22, -L.gbD * 0.5 - 0.009 * S);
      animGroup.add(rBack);
    }
  }
  rivetGeo.dispose();

  // Front-Left Tension Status Jewel & Brass Bezel (Night-Mode Glow Affordance)
  const bezelGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0.015 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const gemBezel = makeMesh('winder_status_bezel', bezelGeo, matBrass);
  gemBezel.rotation.x = Math.PI * 0.5;
  gemBezel.position.set(L.gbX - L.gbW * 0.24, L.gbCenterY + L.gbH * 0.16, L.gbD * 0.5 - 0.004 * S);
  animGroup.add(gemBezel);
  bezelGeo.dispose();

  const statusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
  const statusGem = markNamedPart(makeMesh('winder_status_gem', statusGemGeo, matGem, false));
  statusGem.position.set(L.gbX - L.gbW * 0.24, L.gbCenterY + L.gbH * 0.16, L.gbD * 0.5 + 0.012 * S);
  animGroup.add(statusGem);
  statusGemGeo.dispose();

  // 3. Asymmetric Recessed Stitch-Marker / Tool Tray (Left Side of Base)
  const trayGeo = makeRecessedPanel(0.118 * S, 0.024 * S, 0.122 * S, 0.013 * S, 0.014 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('winder_tool_tray', trayGeo, matBrass));
  trayMesh.position.set(L.trayX, L.baseTopY + 0.006 * S, L.trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const markerGeo = new THREE.TorusGeometry(0.016 * S, 0.0042 * S, 8, 14);
  const marker1 = makeMesh('winder_stitch_marker_1', markerGeo, matYarn);
  marker1.rotation.set(Math.PI * 0.5, 0, 0.25);
  marker1.position.set(L.trayX - 0.018 * S, L.baseTopY + 0.010 * S, L.trayZ + 0.014 * S);
  animGroup.add(marker1);
  const marker2 = makeMesh('winder_stitch_marker_2', markerGeo, matGem, false);
  marker2.rotation.set(Math.PI * 0.42, 0.18, -0.35);
  marker2.position.set(L.trayX + 0.018 * S, L.baseTopY + 0.012 * S, L.trayZ - 0.014 * S);
  animGroup.add(marker2);
  markerGeo.dispose();

  // 4. Rear Cast-Iron Table C-Clamp & Brass Thumbscrew (Strictly Above y = 0)
  const clampPts = [
    [-0.015 * S, 0.042 * S],
    [0.036 * S, 0.042 * S],
    [0.036 * S, -0.046 * S],
    [-0.036 * S, -0.046 * S],
    [-0.036 * S, -0.026 * S],
    [0.014 * S, -0.026 * S],
    [0.014 * S, 0.022 * S],
    [-0.015 * S, 0.022 * S]
  ];
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clampPts, 0.034 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const clampMesh = markNamedPart(makeMesh('winder_table_clamp', clampGeo, matIron));
  clampMesh.rotation.y = Math.PI;
  clampMesh.position.set(L.clampX, L.footH + 0.054 * S, L.clampZ);
  animGroup.add(clampMesh);
  clampGeo.dispose();

  const screwGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.008 * S], [0.008 * S, 0.012 * S],
    [0.008 * S, 0.056 * S], [0.018 * S, 0.060 * S], [0.018 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const clampScrew = markNamedPart(makeMesh('winder_clamp_screw', screwGeo, matBrass));
  clampScrew.position.set(L.clampX, L.footH + 0.004 * S, L.clampZ - 0.018 * S);
  animGroup.add(clampScrew);
  screwGeo.dispose();

  const tBarGeo = makeStrutBetween('winder_clamp_tbar',
    [L.clampX - 0.032 * S, L.footH + 0.009 * S, L.clampZ - 0.018 * S],
    [L.clampX + 0.032 * S, L.footH + 0.009 * S, L.clampZ - 0.018 * S],
    0.0048 * S, matBrass, { radialSeg: 10, parent: animGroup }
  );
  markNamedPart(tBarGeo);

  // 5. Articulated Drive Gear & Hand Crank Assembly (gear_pivot — Zeroed Rest Pose)
  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.crankX, L.crankY, L.crankZ], {
    role: 'crank_drive',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'x' }
  }));
  const crankOffset = makeOffsetGroup(gearPivot, 'crank_phase_offset', { rot: [L.crankRad, 0, 0] });

  const axleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.012 * S, -0.042 * S], [0.012 * S, 0.026 * S], [0.018 * S, 0.028 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const crankAxle = makeMesh('winder_crank_axle', axleGeo, matIron);
  crankAxle.rotation.z = -Math.PI * 0.5;
  crankOffset.add(crankAxle);
  axleGeo.dispose();

  const driveGearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(14, L.rGear, L.rGear * 0.80, 0.46),
    0.018 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }
  ));
  const driveGear = markNamedPart(makeMesh('winder_drive_gear', driveGearGeo, matBrass));
  crankOffset.add(driveGear);
  driveGearGeo.dispose();

  const armPts = [
    [-0.016 * S, -0.014 * S],
    [0.016 * S, -0.014 * S],
    [0.012 * S, L.crankArmLen + 0.014 * S],
    [-0.012 * S, L.crankArmLen + 0.014 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.014 * S, 0.0035 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const crankArm = markNamedPart(makeMesh('winder_crank_arm', armGeo, matIron));
  crankArm.position.set(0.020 * S, 0, 0);
  crankOffset.add(crankArm);
  armGeo.dispose();

  const handleGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.013 * S, 0.016 * S], [0.018 * S, 0.042 * S],
    [0.015 * S, 0.068 * S], [0.019 * S, 0.082 * S], [0.012 * S, 0.092 * S], [0, 0.094 * S]
  ], 16);
  const crankHandle = markNamedPart(makeMesh('winder_crank_handle', handleGeo, matWood));
  crankHandle.rotation.z = -Math.PI * 0.5;
  crankHandle.position.set(0.024 * S, L.crankArmLen, 0);
  crankOffset.add(crankHandle);
  handleGeo.dispose();

  const handleCapGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.010 * S], [0.007 * S, 0.015 * S], [0, 0.016 * S]
  ], 12);
  const handleCap = makeMesh('winder_handle_cap', handleCapGeo, matBrass);
  handleCap.rotation.z = -Math.PI * 0.5;
  handleCap.position.set(0.024 * S + 0.088 * S, L.crankArmLen, 0);
  crankOffset.add(handleCap);
  handleCapGeo.dispose();

  // 6. Articulated Spinning Spindle, Pinion & Wound Yarn Cake (rotor_pivot — Zeroed Rest Pose)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.spindleX, L.spindleY, L.spindleZ], {
    role: 'spindle_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'y' }
  }));
  const rotorOffset = makeOffsetGroup(rotorPivot, 'rotor_phase_offset', { rot: [0, L.crankRad * 2.0, 0] });

  const pinionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rPinion, L.rPinion * 0.78, 0.46),
    0.016 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const pinionMesh = markNamedPart(makeMesh('winder_pinion_gear', pinionGeo, matBrass));
  pinionMesh.position.set(0, 0.018 * S, 0);
  rotorOffset.add(pinionMesh);
  pinionGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0.020 * S], [L.rFlange * 0.42, 0.020 * S], [L.rFlange, 0.032 * S],
    [L.rFlange, 0.044 * S], [L.rFlange * 0.92, 0.048 * S], [0, 0.048 * S]
  ], 24);
  const flangeMesh = markNamedPart(makeMesh('winder_bobbin_flange', flangeGeo, matBrass));
  rotorOffset.add(flangeMesh);
  flangeGeo.dispose();

  const bobbinGeo = makeLatheProfile([
    [0, L.bobbinBotY],
    [L.rBobbinBot * 1.15, L.bobbinBotY],
    [L.rBobbinBot, L.bobbinBotY + 0.018 * S],
    [L.rBobbinTop * 1.12, L.bobbinBotY + L.bobbinH * 0.78],
    [L.rBobbinTop, L.bobbinBotY + L.bobbinH],
    [0, L.bobbinBotY + L.bobbinH]
  ], 20);
  const bobbinMesh = markNamedPart(makeMesh('winder_bobbin_core', bobbinGeo, matWood));
  rotorOffset.add(bobbinMesh);
  bobbinGeo.dispose();

  const finialY = L.bobbinBotY + L.bobbinH;
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rBobbinTop * 1.12, 0], [L.rBobbinTop * 1.24, 0.012 * S],
    [L.rBobbinTop * 0.72, 0.026 * S], [0.008 * S, 0.034 * S], [0, 0.036 * S]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('winder_spindle_finial', finialGeo, matBrass));
  finialMesh.position.set(0, finialY - 0.004 * S, 0);
  rotorOffset.add(finialMesh);
  finialGeo.dispose();

  // Optional Hero Center-Pull Yarn Cake + Diagonal Wrapped Strands
  if (hasYarnCake) {
    const evalCakeRadius = (yVal) => {
      const u = clamp((yVal - L.cakeBotY) / L.cakeH, 0, 1, 0.5);
      const shoulder = Math.sin(u * Math.PI);
      const flatBelly = Math.pow(shoulder, 0.42);
      return L.rBobbinBot * 0.88 + (L.rCake - L.rBobbinBot * 0.88) * flatBelly;
    };

    const cakePts = [[0, L.cakeBotY]];
    const cakeSteps = 14;
    for (let i = 0; i <= cakeSteps; i++) {
      const t = i / cakeSteps;
      const yPos = L.cakeBotY + t * L.cakeH;
      cakePts.push([evalCakeRadius(yPos), yPos]);
    }
    cakePts.push([0, L.cakeTopY]);

    const cakeGeo = makeLatheProfile(cakePts, 28);
    const cakeMesh = markNamedPart(makeMesh('winder_yarn_cake', cakeGeo, matYarn));
    rotorOffset.add(cakeMesh);
    cakeGeo.dispose();

    for (let wIdx = 0; wIdx < 4; wIdx++) {
      const strandGeo = wrapRibbonOnSurface(
        (yPos) => evalCakeRadius(yPos) + 0.0038 * S,
        L.cakeBotY + 0.014 * L.cakeH,
        L.cakeTopY - 0.014 * L.cakeH,
        {
          turns: wIdx % 2 === 0 ? 1.35 : -1.35,
          samples: 26,
          thickness: 0.0065 * S,
          width: 0.015 * S,
          embed: 0,
          startDeg: wIdx * 90,
          profile: 'round'
        }
      );
      const strandMesh = makeMesh(`winder_yarn_strand_${wIdx + 1}`, strandGeo, wIdx % 2 === 0 ? matYarnAccent : matYarn);
      rotorOffset.add(strandMesh);
      strandGeo.dispose();
    }
  }

  // 7. Foldable Wire Yarn Tension Guide Arm (guide_arm_pivot — Zeroed Rest Pose)
  const guideArmPivot = markNamedPart(mountPivotAtLocal('guide_arm_pivot', animGroup, [L.guideBaseX, L.guideBaseY, L.guideBaseZ], {
    role: 'guide_arm_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 15] },
    defaultOpenRatio: 0
  }));
  const guideOffset = makeOffsetGroup(guideArmPivot, 'guide_arm_offset', { rot: [0, 0, 0] });

  const guideBossGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.014 * S], [0.015 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const guideBoss = makeMesh('winder_guide_boss', guideBossGeo, matBrass);
  guideOffset.add(guideBoss);
  guideBossGeo.dispose();

  const eyeletLocalPos = [-0.068 * S, 0.178 * S, 0.036 * S];
  const wirePts = [
    [0, 0.018 * S, 0],
    [-0.018 * S, 0.072 * S, 0.014 * S],
    [-0.048 * S, 0.140 * S, 0.028 * S],
    eyeletLocalPos
  ];
  const wireGeo = makeTaperedTube(wirePts, [0.0055 * S, 0.0046 * S, 0.0042 * S, 0.0042 * S], 18, 10);
  const wireRod = markNamedPart(makeMesh('winder_guide_rod', wireGeo, matIron));
  guideOffset.add(wireRod);
  wireGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 16);
  const eyeletMesh = markNamedPart(makeMesh('winder_guide_eyelet', eyeletGeo, matBrass));
  eyeletMesh.position.set(eyeletLocalPos[0], eyeletLocalPos[1] + 0.014 * S, eyeletLocalPos[2]);
  eyeletMesh.rotation.y = 0.55;
  guideOffset.add(eyeletMesh);
  eyeletGeo.dispose();

  const guideGem = makeMesh('winder_eyelet_ring_glow', new THREE.TorusGeometry(0.012 * S, 0.0025 * S, 6, 14), matGem, false);
  guideGem.position.copy(eyeletMesh.position);
  guideGem.rotation.copy(eyeletMesh.rotation);
  guideOffset.add(guideGem);

  // Trailing Yarn Thread Feeding From Eyelet to Yarn Cake
  if (hasYarnCake) {
    const eyeWorldX = L.guideBaseX + eyeletLocalPos[0];
    const eyeWorldY = L.guideBaseY + eyeletLocalPos[1] + 0.014 * S;
    const eyeWorldZ = L.guideBaseZ + eyeletLocalPos[2];
    const cakeTargetX = L.spindleX - L.rCake * 0.84;
    const cakeTargetY = L.spindleY + L.cakeBotY + L.cakeH * 0.52;
    const cakeTargetZ = L.spindleZ + L.rCake * 0.36;

    const feedPts = [
      [eyeWorldX - 0.045 * S, L.baseTopY + 0.032 * S, eyeWorldZ + 0.022 * S],
      [eyeWorldX - 0.014 * S, eyeWorldY - 0.045 * S, eyeWorldZ + 0.012 * S],
      [eyeWorldX, eyeWorldY, eyeWorldZ],
      [(eyeWorldX + cakeTargetX) * 0.5, (eyeWorldY + cakeTargetY) * 0.5 + 0.014 * S, (eyeWorldZ + cakeTargetZ) * 0.5 + 0.012 * S],
      [cakeTargetX, cakeTargetY, cakeTargetZ]
    ];
    const feedGeo = makeTaperedTube(feedPts, 0.0042 * S, 20, 8);
    const feedStrand = markNamedPart(makeMesh('winder_yarn_feed_thread', feedGeo, matYarnAccent));
    animGroup.add(feedStrand);
    feedGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', rotorOffset, [0, finialY + 0.034 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.trayX, L.baseTopY + 0.014 * S, L.trayZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider([baseMesh, gbMesh, clampMesh], {
    name: 'col_winder_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_winder_spindle',
    type: 'capsule',
    parentNode: rotorPivot,
    axis: 'y',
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