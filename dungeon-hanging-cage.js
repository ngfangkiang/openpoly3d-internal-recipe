// Asset: dungeon_hanging_cage | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Grounded stone-plinth gibbet stand with swinging chain, openable iron bar cage, interior relics, and optional side lantern.
export const meta = {
  id: 'dungeon_hanging_cage',
  name: 'Dungeon Hanging Cage',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'swinging_cage', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cage', 'gibbet', 'iron', 'prison', 'prop', 'fantasy', 'medieval'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center floor inside the swinging cage for relics, pickups, or status VFX',
    slot_1: 'Front-left corner of the stone plinth for keys, candles, or small dungeon props',
    top_stack: 'Top of the rear gibbet post finial for perched props or ambient VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'rusted_crypt', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cageWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasGibbetLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Iron Gibbet Cage',
      values: { colorway: 'forged_iron', accentColor: '', cageWidth: 0.78, hasGibbetLantern: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Cage',
      values: { colorway: 'rusted_crypt', accentColor: '', cageWidth: 0.62, hasGibbetLantern: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Warden Gibbet',
      values: { colorway: 'forged_iron', accentColor: '', cageWidth: 0.96, hasGibbetLantern: true, openAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Arcane Night Cell',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', cageWidth: 0.82, hasGibbetLantern: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Rusted Cage',
      values: { colorway: 'rusted_crypt', accentColor: '#FF9E2C', cageWidth: 0.90, hasGibbetLantern: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_iron_shackles',
    'wall_mounted_torch',
    'dungeon_warden_key',
    'wooden_dungeon_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'rusted_crypt', 'arcane_obsidian'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cageWidth = clamp(options.cageWidth, 0.62, 0.96, 0.78);
  const hasGibbetLantern = options.hasGibbetLantern !== undefined ? Boolean(options.hasGibbetLantern) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, cageWidth, hasGibbetLantern, openAmount, nightMode, scale: scaleVal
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
    forged_iron:     { iron: '#3D444E', brass: '#CFA04C', stone: '#767E8A', wood: '#6B482B', straw: '#C8A868', leather: '#5C3A21', glow: '#FF9E2C' },
    rusted_crypt:    { iron: '#56433A', brass: '#A9814A', stone: '#686D73', wood: '#573B26', straw: '#B89A5E', leather: '#4B301E', glow: '#FF7A2F' },
    arcane_obsidian: { iron: '#2C313D', brass: '#9CA8BA', stone: '#586070', wood: '#46384A', straw: '#8C849A', leather: '#3B2F42', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cageW = cageWidth * S;
  const cageD = cageWidth * 0.88 * S;
  const cageH = 1.04 * S;
  const domeH = 0.28 * S;
  const plinthW = Math.max(cageW * 1.48, 1.16 * S);
  const plinthD = 1.22 * S;
  const plinthH = 0.16 * S;
  const plinthTopH = 0.08 * S;
  const plinthY = plinthH + plinthTopH;
  const postZ = -plinthD * 0.34;
  const postW = 0.145 * S;
  const beamY = 2.40 * S;
  const shackleY = beamY - 0.115 * S;
  const chainLen = 0.42 * S;
  const cageTopY = -chainLen - domeH;
  const cageBotY = cageTopY - cageH;
  const doorW = cageW * 0.62;
  const doorH = cageH - 0.08 * S;
  const doorCenterY = cageBotY + cageH * 0.5;
  const lanternX = Math.max(cageW * 0.5 + 0.24 * S, 0.58 * S);
  const lanternHookY = beamY - 0.36 * S;
  const lanternZ = postZ + 0.05 * S;
  const rBar = 0.013 * S;
  const rLink = 0.036 * S;
  const rDrum = 0.082 * S;

  const L = strictLayout({
    S, cageW, cageD, cageH, domeH,
    plinthW, plinthD, plinthH, plinthTopH, plinthY,
    postZ, postW, beamY, shackleY, chainLen,
    cageTopY, cageBotY, doorW, doorH, doorCenterY,
    lanternX, lanternHookY, lanternZ, rBar, rLink, rDrum,
    hasGibbetLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matIron = makeMat('mat_cage_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_cage_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matStone = makeMat('mat_cage_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matWood = makeMat('mat_cage_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microKind: 'wood', weathering: 'subtle'
  });
  const matStraw = makeMat('mat_cage_straw', 'cloth_accent', {
    color: pal.straw, roughness: 0.84, metalness: 0.01,
    microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_cage_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_cage_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cage_iron) matByName.mat_cage_iron.color.set(p.iron);
    if (matByName.mat_cage_brass) matByName.mat_cage_brass.color.set(p.brass);
    if (matByName.mat_cage_stone) matByName.mat_cage_stone.color.set(p.stone);
    if (matByName.mat_cage_wood) matByName.mat_cage_wood.color.set(p.wood);
    if (matByName.mat_cage_straw) matByName.mat_cage_straw.color.set(p.straw);
    if (matByName.mat_cage_leather) matByName.mat_cage_leather.color.set(p.leather);
    if (matByName.mat_cage_glow) {
      matByName.mat_cage_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cage_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cage_glow, gHex, 1.45);
    }
  });

  const standGroup = makeGroup('gibbet_stand_group');
  animGroup.add(standGroup);

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.96));
  const plinthBase = markNamedPart(makeMesh('stone_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.5, 0);
  standGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.plinthTopH, L.plinthD - 0.14 * S, 0.018 * S, 2, smoothVal, 0.96));
  const plinthTop = markNamedPart(makeMesh('stone_plinth_tier', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthH + L.plinthTopH * 0.5, 0);
  standGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const cornerClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthH * 0.76, 0.11 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, lodSeg(8, 6), lodSeg(6, 5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const clampMesh = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerClampGeo, matIron);
      clampMesh.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH * 0.42, sz * (L.plinthD * 0.5 - 0.042 * S));
      standGroup.add(clampMesh);
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH * 0.82, sz * (L.plinthD * 0.5 - 0.042 * S));
      standGroup.add(bolt);
    }
  }
  cornerClampGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.11 * S, 0.032 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_cell_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plinthH * 0.54, L.plinthD * 0.5 + 0.006 * S);
  standGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_cell_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA04C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8C97A';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CELL IV', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25 });
  mountSurfaceDecal('plinth_plaque_label', plaqueMesh, matPlaqueDecal, [0.27 * S, 0.084 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: standGroup
  });

  const postH = L.beamY - L.plinthY + 0.14 * S;
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postW, 0.018 * S, 2, smoothVal, 0.92));
  const gibbetPost = markNamedPart(makeMesh('gibbet_post', postGeo, matWood));
  gibbetPost.position.set(0, L.plinthY - 0.03 * S + postH * 0.5, L.postZ);
  standGroup.add(gibbetPost);
  postGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.08 * S, 0.14 * S, L.postW + 0.08 * S, 0.016 * S, 2, 2.6, 0.88));
  const postShoe = makeMesh('gibbet_post_shoe', shoeGeo, matIron);
  postShoe.position.set(0, L.plinthY + 0.055 * S, L.postZ);
  standGroup.add(postShoe);
  shoeGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.055 * S, L.postW + 0.036 * S, 0.010 * S, 1, 2.8));
  for (const [ci, cy] of [[1, L.plinthY + 0.65 * S], [2, L.plinthY + 1.32 * S], [3, L.beamY - 0.08 * S]]) {
    const collar = makeMesh(`gibbet_post_collar_${ci}`, collarGeo, matIron);
    collar.position.set(0, cy, L.postZ);
    standGroup.add(collar);
  }
  collarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.035 * S], [0.044 * S, 0.07 * S],
    [0.056 * S, 0.11 * S], [0.022 * S, 0.17 * S], [0, 0.21 * S]
  ], lodSeg(12, 8));
  const postFinial = makeMesh('gibbet_post_finial', finialGeo, matBrass);
  postFinial.position.set(0, L.beamY + 0.095 * S, L.postZ);
  standGroup.add(postFinial);
  finialGeo.dispose();

  const armLen = Math.abs(L.postZ) + 0.36 * S;
  const armCenterZ = (L.postZ - 0.18 * S + 0.18 * S) * 0.5;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 0.92, 0.135 * S, armLen, 0.016 * S, 2, smoothVal));
  const gibbetArm = markNamedPart(makeMesh('gibbet_arm', armGeo, matWood));
  gibbetArm.position.set(0, L.beamY, armCenterZ);
  standGroup.add(gibbetArm);
  armGeo.dispose();

  const armCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.06, 0.165 * S, 0.12 * S, 0.014 * S, 1, 2.8));
  const armFrontCap = makeMesh('gibbet_arm_front_cap', armCapGeo, matIron);
  armFrontCap.position.set(0, L.beamY, 0.12 * S);
  standGroup.add(armFrontCap);
  const armRearCap = makeMesh('gibbet_arm_rear_cap', armCapGeo, matIron);
  armRearCap.position.set(0, L.beamY, L.postZ - 0.12 * S);
  standGroup.add(armRearCap);
  armCapGeo.dispose();

  makeStrutBetween('gibbet_brace_main', [0, L.beamY - 0.58 * S, L.postZ + 0.04 * S], [0, L.beamY - 0.04 * S, -0.06 * S], 0.032 * S, matIron, {
    embed: 0.035 * S, radialSeg: lodSeg(10, 6), parent: standGroup
  });

  const shackleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.012 * S, 1, 2.8));
  const shackleMount = makeMesh('gibbet_shackle_mount', shackleMountGeo, matBrass);
  shackleMount.position.set(0, L.beamY - 0.078 * S, 0);
  standGroup.add(shackleMount);
  shackleMountGeo.dispose();

  const shackleRingGeo = new THREE.TorusGeometry(0.046 * S, 0.013 * S, lodSeg(8, 6), lodSeg(14, 10));
  const shackleRing = makeMesh('gibbet_shackle_ring', shackleRingGeo, matIron);
  shackleRing.position.set(0, L.shackleY, 0);
  standGroup.add(shackleRing);
  shackleRingGeo.dispose();

  const winchY = L.plinthY + 0.96 * S;
  const winchZ = L.postZ - L.postW * 0.5 - 0.095 * S;
  const winchBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.14 * S, 0.16 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const wb = makeMesh(`winch_bracket_${sx > 0 ? 'l' : 'r'}`, winchBracketGeo, matIron);
    wb.position.set(sx * 0.11 * S, winchY, L.postZ - L.postW * 0.5 - 0.045 * S);
    standGroup.add(wb);
  }
  winchBracketGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -0.10 * S], [L.rDrum * 1.15, -0.10 * S], [L.rDrum * 1.15, -0.082 * S],
    [L.rDrum, -0.075 * S], [L.rDrum * 0.96, 0], [L.rDrum, 0.075 * S],
    [L.rDrum * 1.15, 0.082 * S], [L.rDrum * 1.15, 0.10 * S], [0, 0.10 * S]
  ], lodSeg(12, 8));
  const winchDrum = markNamedPart(makeMesh('gibbet_winch_drum', drumGeo, matIron));
  winchDrum.rotation.z = Math.PI * 0.5;
  winchDrum.position.set(0, winchY, winchZ);
  standGroup.add(winchDrum);
  drumGeo.dispose();

  const winchHandleArm = makeStrutBetween('winch_crank_arm', [0.105 * S, winchY, winchZ], [0.16 * S, winchY + 0.11 * S, winchZ], 0.014 * S, matBrass, {
    embed: 0.018 * S, radialSeg: 8, parent: standGroup
  });
  const winchGripGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.045 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
  ], 8);
  const winchGrip = makeMesh('winch_crank_grip', winchGripGeo, matWood);
  winchGrip.rotation.z = -Math.PI * 0.5;
  winchGrip.position.set(0.155 * S, winchY + 0.11 * S, winchZ);
  standGroup.add(winchGrip);
  winchGripGeo.dispose();
  if (winchHandleArm) winchHandleArm.castShadow = true;

  if (L.hasGibbetLantern) {
    const lanternArmPts = [
      [L.postW * 0.42, L.lanternHookY - 0.12 * S, L.lanternZ],
      [L.lanternX * 0.52, L.lanternHookY + 0.04 * S, L.lanternZ],
      [L.lanternX, L.lanternHookY + 0.03 * S, L.lanternZ],
      [L.lanternX, L.lanternHookY - 0.05 * S, L.lanternZ]
    ];
    const lanternArmGeo = makeTaperedTube(lanternArmPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.013 * S], lodSeg(14, 10), lodSeg(8, 6));
    const lanternArm = markNamedPart(makeMesh('gibbet_lantern_bracket', lanternArmGeo, matIron));
    standGroup.add(lanternArm);
    lanternArmGeo.dispose();

    const lanternGroup = makeGroup('gibbet_lantern_assembly');
    lanternGroup.position.set(L.lanternX, L.lanternHookY - 0.055 * S, L.lanternZ);
    standGroup.add(lanternGroup);

    const lanRing = makeMesh('lantern_top_ring', new THREE.TorusGeometry(0.028 * S, 0.008 * S, 6, 12), matBrass);
    lanRing.position.set(0, -0.015 * S, 0);
    lanternGroup.add(lanRing);

    const lanCapGeo = makeLatheProfile([
      [0, 0], [0.098 * S, 0], [0.088 * S, 0.032 * S], [0.048 * S, 0.075 * S], [0.024 * S, 0.095 * S], [0, 0.098 * S]
    ], lodSeg(10, 6));
    const lanCap = makeMesh('lantern_roof_cap', lanCapGeo, matIron);
    lanCap.position.set(0, -0.125 * S, 0);
    lanternGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.175 * S, 0.042 * S, 0.175 * S, 0.010 * S, 1, 2.6));
    const lanBase = makeMesh('lantern_base_pan', lanBaseGeo, matIron);
    lanBase.position.set(0, -0.325 * S, 0);
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeRoundedBox(0.135 * S, 0.185 * S, 0.135 * S, 0.012 * S, 1, 2.6);
    const lanGlass = makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false);
    lanGlass.position.set(0, -0.215 * S, 0);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
    const lanCore = markNamedPart(makeMesh('lantern_flame_core', lanCoreGeo, matGlow, false));
    lanCore.scale.set(0.85, 1.35, 0.85);
    lanCore.position.set(0, -0.22 * S, 0);
    lanternGroup.add(lanCore);
    lanCoreGeo.dispose();

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        makeStrutBetween(
          `lantern_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [sx * 0.072 * S, -0.125 * S, sz * 0.072 * S],
          [sx * 0.072 * S, -0.315 * S, sz * 0.072 * S],
          0.008 * S, matBrass, { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
        );
      }
    }
  }

  const cageSwingPivot = markNamedPart(mountPivotAtLocal('cage_swing_pivot', animGroup, [0, L.shackleY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-16, 16], z: [-16, 16] }
  }));
  const cageSwingOffset = makeOffsetGroup(cageSwingPivot, 'cage_swing_offset', { rot: [0, 0, openAmount * 0.07] });

  const chainCount = 5;
  const linkStep = (L.chainLen - 0.04 * S) / chainCount;
  const linkGeo = new THREE.TorusGeometry(L.rLink, 0.012 * S, lodSeg(8, 6), lodSeg(12, 8));
  for (let i = 0; i < chainCount; i++) {
    const link = makeMesh(`suspension_chain_link_${i + 1}`, linkGeo, matIron);
    link.scale.set(0.76, 1.32, 1.0);
    link.position.set(0, -(i + 0.5) * linkStep - 0.012 * S, 0);
    link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
    cageSwingOffset.add(link);
  }
  linkGeo.dispose();

  const crownHubGeo = makeLatheProfile([
    [0, -0.055 * S], [0.105 * S, -0.055 * S], [0.115 * S, -0.02 * S],
    [0.088 * S, 0.028 * S], [0.052 * S, 0.058 * S], [0, 0.068 * S]
  ], lodSeg(12, 8));
  const crownHub = markNamedPart(makeMesh('cage_crown_hub', crownHubGeo, matBrass));
  crownHub.position.set(0, -L.chainLen, 0);
  cageSwingOffset.add(crownHub);
  crownHubGeo.dispose();

  const floorPanGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + 0.055 * S, 0.068 * S, L.cageD + 0.055 * S, 0.016 * S, 2, smoothVal, 1.04));
  const floorPan = markNamedPart(makeMesh('cage_floor_pan', floorPanGeo, matIron));
  floorPan.position.set(0, L.cageBotY, 0);
  cageSwingOffset.add(floorPan);
  floorPanGeo.dispose();

  const underFinialGeo = makeLatheProfile([
    [0, -0.11 * S], [0.018 * S, -0.075 * S], [0.062 * S, -0.02 * S], [0.095 * S, 0.015 * S], [0, 0.015 * S]
  ], lodSeg(10, 6));
  const underFinial = makeMesh('cage_under_finial', underFinialGeo, matBrass);
  underFinial.position.set(0, L.cageBotY - 0.028 * S, 0);
  cageSwingOffset.add(underFinial);
  underFinialGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW - 0.08 * S, 0.022 * S, 0.085 * S, 0.006 * S, 1, 2.6));
  for (const [si, sz] of [[1, -L.cageD * 0.28], [2, 0], [3, L.cageD * 0.28]]) {
    const slat = makeMesh(`cage_floor_slat_${si}`, slatGeo, matWood);
    slat.position.set(0, L.cageBotY + 0.036 * S, sz);
    cageSwingOffset.add(slat);
  }
  slatGeo.dispose();

  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cageH + 0.04 * S, 0.044 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cPost = makeMesh(`cage_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matIron);
      cPost.position.set(sx * L.cageW * 0.5, L.doorCenterY, sz * L.cageD * 0.5);
      cageSwingOffset.add(cPost);

      const ribPts = [
        [sx * L.cageW * 0.5, L.cageTopY - 0.01 * S, sz * L.cageD * 0.5],
        [sx * L.cageW * 0.38, L.cageTopY + L.domeH * 0.58, sz * L.cageD * 0.38],
        [sx * 0.075 * S, -L.chainLen - 0.02 * S, sz * 0.075 * S]
      ];
      const ribGeo = makeTaperedTube(ribPts, [0.020 * S, 0.017 * S, 0.015 * S], lodSeg(10, 6), lodSeg(8, 6));
      const rib = makeMesh(`cage_dome_rib_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ribGeo, matIron);
      cageSwingOffset.add(rib);
      ribGeo.dispose();
    }
  }
  cornerPostGeo.dispose();

  const midRibAngles = [
    ['f', 0, L.cageD * 0.5, 0, 0.08 * S],
    ['b', 0, -L.cageD * 0.5, 0, -0.08 * S],
    ['l', L.cageW * 0.5, 0, 0.08 * S, 0],
    ['r', -L.cageW * 0.5, 0, -0.08 * S, 0]
  ];
  for (const [tag, x0, z0, x1, z1] of midRibAngles) {
    const midPts = [
      [x0, L.cageTopY - 0.01 * S, z0],
      [x0 * 0.72, L.cageTopY + L.domeH * 0.62, z0 * 0.72],
      [x1, -L.chainLen - 0.02 * S, z1]
    ];
    const mGeo = makeTaperedTube(midPts, [0.016 * S, 0.014 * S, 0.013 * S], lodSeg(10, 6), lodSeg(6, 5));
    const mRib = makeMesh(`cage_dome_midrib_${tag}`, mGeo, matBrass);
    cageSwingOffset.add(mRib);
    mGeo.dispose();
  }

  const domeCollarGeo = new THREE.TorusGeometry(Math.min(L.cageW, L.cageD) * 0.30, 0.016 * S, lodSeg(8, 6), lodSeg(16, 10));
  const domeCollar = makeMesh('cage_dome_collar', domeCollarGeo, matIron);
  domeCollar.rotation.x = Math.PI * 0.5;
  domeCollar.position.set(0, L.cageTopY + L.domeH * 0.56, 0);
  cageSwingOffset.add(domeCollar);
  domeCollarGeo.dispose();

  const buildPerimeterBand = (prefix, yVal, bandH, matBand, skipFrontDoor) => {
    const out = 0.014 * S;
    const thick = 0.026 * S;
    const backGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageW + out * 2 + thick, bandH, thick, 0.006 * S, 1, 2.8));
    const backBar = makeMesh(`${prefix}_back`, backGeo, matBand);
    backBar.position.set(0, yVal, -L.cageD * 0.5 - out);
    cageSwingOffset.add(backBar);

    if (!skipFrontDoor) {
      const frontBar = makeMesh(`${prefix}_front`, backGeo, matBand);
      frontBar.position.set(0, yVal, L.cageD * 0.5 + out);
      cageSwingOffset.add(frontBar);
    } else {
      const stubW = (L.cageW - L.doorW) * 0.5 + out;
      const stubGeo = bakeConvexEdgeHighlight(makeRoundedBox(stubW, bandH, thick, 0.006 * S, 1, 2.8));
      for (const sx of [-1, 1]) {
        const stub = makeMesh(`${prefix}_front_${sx > 0 ? 'l' : 'r'}`, stubGeo, matBand);
        stub.position.set(sx * (L.doorW * 0.5 + stubW * 0.5), yVal, L.cageD * 0.5 + out);
        cageSwingOffset.add(stub);
      }
      stubGeo.dispose();
    }
    backGeo.dispose();

    const sideGeo = bakeConvexEdgeHighlight(makeRoundedBox(thick, bandH, L.cageD + out * 2, 0.006 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const sBar = makeMesh(`${prefix}_${sx > 0 ? 'l' : 'r'}`, sideGeo, matBand);
      sBar.position.set(sx * (L.cageW * 0.5 + out), yVal, 0);
      cageSwingOffset.add(sBar);
    }
    sideGeo.dispose();
  };

  buildPerimeterBand('cage_band_top', L.cageTopY, 0.056 * S, matIron, false);
  buildPerimeterBand('cage_band_mid', L.doorCenterY, 0.044 * S, matBrass, true);
  buildPerimeterBand('cage_band_bot', L.cageBotY + 0.045 * S, 0.048 * S, matIron, false);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      for (const [ri, ry] of [[1, L.cageTopY], [2, L.doorCenterY]]) {
        const rv = makeMesh(`cage_rivet_${ri}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rv.position.set(sx * (L.cageW * 0.5 + 0.022 * S), ry, sz * (L.cageD * 0.5 + 0.022 * S));
        cageSwingOffset.add(rv);
      }
    }
  }
  rivetGeo.dispose();

  const barCountBack = 4;
  for (let i = 0; i < barCountBack; i++) {
    const frac = (i + 1) / (barCountBack + 1);
    const bx = -L.cageW * 0.5 + frac * L.cageW;
    makeStrutBetween(`cage_back_bar_${i + 1}`, [bx, L.cageBotY + 0.02 * S, -L.cageD * 0.5], [bx, L.cageTopY, -L.cageD * 0.5], L.rBar, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: cageSwingOffset
    });
  }

  const barCountSide = 3;
  for (const sx of [-1, 1]) {
    for (let i = 0; i < barCountSide; i++) {
      const frac = (i + 1) / (barCountSide + 1);
      const bz = -L.cageD * 0.5 + frac * L.cageD;
      makeStrutBetween(`cage_side_bar_${sx > 0 ? 'l' : 'r'}_${i + 1}`, [sx * L.cageW * 0.5, L.cageBotY + 0.02 * S, bz], [sx * L.cageW * 0.5, L.cageTopY, bz], L.rBar, matIron, {
        embed: 0.015 * S, radialSeg: 8, parent: cageSwingOffset
      });
    }
    makeStrutBetween(`cage_door_jamb_${sx > 0 ? 'l' : 'r'}`, [sx * L.doorW * 0.5, L.cageBotY + 0.02 * S, L.cageD * 0.5], [sx * L.doorW * 0.5, L.cageTopY, L.cageD * 0.5], 0.020 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: cageSwingOffset
    });
  }

  const strawGeo = makeSmoothBlob(L.cageW * 0.24, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 3.4, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.05, seed: 11
  });
  const strawMatMesh = markNamedPart(makeMesh('cage_interior_straw', strawGeo, matStraw));
  strawMatMesh.position.set(-L.cageW * 0.06, L.cageBotY + 0.056 * S, -L.cageD * 0.08);
  strawMatMesh.rotation.y = (rand() - 0.5) * 0.14;
  cageSwingOffset.add(strawMatMesh);
  strawGeo.dispose();

  const satchelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.17 * S, 0.12 * S, 0.13 * S, 0.026 * S, 2, 2.2));
  const satchel = markNamedPart(makeMesh('cage_relic_satchel', satchelGeo, matLeather));
  satchel.position.set(L.cageW * 0.19, L.cageBotY + 0.095 * S, -L.cageD * 0.16);
  satchel.rotation.set(0.05, -0.42, -0.06);
  cageSwingOffset.add(satchel);
  satchelGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.036 * S, 0.020 * S, 0.005 * S, 1, 2.8));
  const satchelBuckle = makeMesh('cage_satchel_buckle', buckleGeo, matBrass);
  satchelBuckle.position.set(0, 0.005 * S, 0.062 * S);
  satchel.add(satchelBuckle);
  buckleGeo.dispose();

  const shackleCuffGeo = new THREE.TorusGeometry(0.052 * S, 0.013 * S, 6, 12);
  const floorShackle = makeMesh('cage_floor_shackle', shackleCuffGeo, matIron);
  floorShackle.rotation.x = Math.PI * 0.5;
  floorShackle.position.set(-L.cageW * 0.20, L.cageBotY + 0.058 * S, L.cageD * 0.14);
  cageSwingOffset.add(floorShackle);
  shackleCuffGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', cageSwingOffset, [-L.doorW * 0.5, L.doorCenterY, L.cageD * 0.5], {
    role: 'cage_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const frameRailHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW - 0.02 * S, 0.036 * S, 0.030 * S, 0.008 * S, 1, 2.8));
  const doorTopRail = makeMesh('cage_door_top_rail', frameRailHGeo, matIron);
  doorTopRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - 0.02 * S, 0);
  doorOffset.add(doorTopRail);

  const doorMidRail = makeMesh('cage_door_mid_rail', frameRailHGeo, matBrass);
  doorMidRail.position.set(L.doorW * 0.5, 0, 0.006 * S);
  doorOffset.add(doorMidRail);

  const doorBotRail = makeMesh('cage_door_bot_rail', frameRailHGeo, matIron);
  doorBotRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + 0.02 * S, 0);
  doorOffset.add(doorBotRail);
  frameRailHGeo.dispose();

  const frameStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.doorH, 0.030 * S, 0.008 * S, 1, 2.8));
  const doorLeftStile = makeMesh('cage_door_stile_hinge', frameStileGeo, matIron);
  doorLeftStile.position.set(0.018 * S, 0, 0);
  doorOffset.add(doorLeftStile);
  const doorRightStile = makeMesh('cage_door_stile_latch', frameStileGeo, matIron);
  doorRightStile.position.set(L.doorW - 0.018 * S, 0, 0);
  doorOffset.add(doorRightStile);
  frameStileGeo.dispose();

  for (let i = 1; i <= 3; i++) {
    const bx = (i / 4) * L.doorW;
    makeStrutBetween(`cage_door_bar_${i}`, [bx, -L.doorH * 0.5 + 0.02 * S, 0], [bx, L.doorH * 0.5 - 0.02 * S, 0], L.rBar, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: doorOffset
    });
  }

  const hingePinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.075 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const hPin = makeMesh(`cage_door_hinge_${hi}`, hingePinGeo, matBrass);
    hPin.position.set(0, hy, 0.014 * S);
    doorOffset.add(hPin);
  }
  hingePinGeo.dispose();

  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, 0.056 * S], [0.048 * S, 0.056 * S], [0.042 * S, -0.058 * S], [0, -0.082 * S], [-0.042 * S, -0.058 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('cage_door_lock_plate', lockPlateGeo, matBrass));
  lockPlate.position.set(L.doorW - 0.036 * S, 0, 0.020 * S);
  doorOffset.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const lockGem = markNamedPart(makeMesh('cage_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(L.doorW - 0.036 * S, 0.004 * S, 0.038 * S);
  doorOffset.add(lockGem);
  lockGemGeo.dispose();

  addSocket('interior_socket', cageSwingOffset, [0, L.cageBotY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.28, L.plinthY, L.plinthD * 0.24], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + 0.30 * S, L.postZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(standGroup, {
    name: 'col_gibbet_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cageSwingOffset, {
    name: 'col_hanging_cage',
    type: 'box',
    parentNode: cageSwingOffset,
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