// Asset: dungeon_stalactite | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized cavern ceiling stalactite cluster with faceted calcite spears, dungeon iron piton hardware,
// optional glowing crystal veins, and glistening hanging drip tip.

export const meta = {
  id: 'dungeon_stalactite',
  name: 'Dungeon Stalactite',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'cavern_hazard', 'night_glow', 'customizable_colorway'],
  sceneTags: ['dungeon', 'stalactite', 'cave', 'rock', 'crystal', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center ceiling anchor for flush mounting onto dungeon vaults or arches',
    slot_1: 'Bottom main spire tip for water-drip or arcane-drip VFX emitters',
    wall_mount: 'Forged iron piton ring on the upper rock flank for hanging lanterns or ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'limestone_cavern',
      options: ['limestone_cavern', 'basalt_crypt', 'amethyst_grotto']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stalactiteHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.15,
      max: 2.25,
      step: 0.1
    },
    spikeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasCrystalCluster: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Limestone Cavern Cluster',
      values: { colorway: 'limestone_cavern', accentColor: '', stalactiteHeight: 1.65, spikeCount: 4, hasCrystalCluster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Basalt Spike',
      values: { colorway: 'basalt_crypt', accentColor: '', stalactiteHeight: 1.15, spikeCount: 2, hasCrystalCluster: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Amethyst Spire',
      values: { colorway: 'amethyst_grotto', accentColor: '', stalactiteHeight: 2.25, spikeCount: 6, hasCrystalCluster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Grotto',
      values: { colorway: 'amethyst_grotto', accentColor: '#00E5FF', stalactiteHeight: 1.75, spikeCount: 5, hasCrystalCluster: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Crypt Fang',
      values: { colorway: 'basalt_crypt', accentColor: '#FF9E2C', stalactiteHeight: 1.95, spikeCount: 3, hasCrystalCluster: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'dungeon_stalagmite_cluster',
    'wall_mounted_torch',
    'cavern_crystal_outcrop',
    'dungeon_iron_chain_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['limestone_cavern', 'basalt_crypt', 'amethyst_grotto'], 'limestone_cavern');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stalactiteHeight = clamp(options.stalactiteHeight, 1.15, 2.25, 1.65);
  const spikeCount = clampInt(options.spikeCount, 2, 6, 4);
  const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stalactiteHeight, spikeCount, hasCrystalCluster, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    limestone_cavern: { stone: '#7C7A72', calcite: '#A79F8E', moss: '#4E7A4A', iron: '#3B424C', crystal: '#00E5FF', water: '#8FD3F4' },
    basalt_crypt:     { stone: '#4B505A', calcite: '#6C7380', moss: '#3B5C4E', iron: '#2F343D', crystal: '#FF9E2C', water: '#7BC8E8' },
    amethyst_grotto:  { stone: '#585269', calcite: '#7F7794', moss: '#3E7068', iron: '#3A3A48', crystal: '#D946EF', water: '#9AE6FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.limestone_cavern;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const totalH = stalactiteHeight * S;
  const capH = 0.34 * S;
  const capCenterY = totalH - capH * 0.55;
  const rMainTop = 0.22 * S;
  const spireBotY = 0.045 * S;
  const spireTopY = capCenterY + 0.06 * S;
  const spireLen = spireTopY - spireBotY;
  const rDrop = 0.022 * S;
  const L = strictLayout({
    S, totalH, capH, capCenterY, rMainTop, spireBotY, spireTopY, spireLen, rDrop,
    spikeCount, hasCrystalCluster
  });

  const matStone = makeMat('mat_stalactite_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matCalcite = makeMat('mat_stalactite_calcite', 'secondary_trim', {
    color: pal.calcite, roughness: 0.56, metalness: 0.04, microKind: 'stone'
  });
  const matMoss = makeMat('mat_stalactite_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.82, metalness: 0.02
  });
  const matIron = makeMat('mat_stalactite_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCrystal = makeMat('mat_stalactite_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.12, metalness: 0.14,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matWater = makeMat('mat_stalactite_water', 'glass_clear', {
    color: pal.water, roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.78, depthWrite: false
  });
  registerMaterialEffect(matCrystal, { pulseHz: 0.55, pulseAmpRange: [0.85, 1.15] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.limestone_cavern;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_stalactite_stone) matByName.mat_stalactite_stone.color.set(p.stone);
    if (matByName.mat_stalactite_calcite) matByName.mat_stalactite_calcite.color.set(p.calcite);
    if (matByName.mat_stalactite_moss) matByName.mat_stalactite_moss.color.set(p.moss);
    if (matByName.mat_stalactite_iron) matByName.mat_stalactite_iron.color.set(p.iron);
    if (matByName.mat_stalactite_water) matByName.mat_stalactite_water.color.set(p.water);
    if (matByName.mat_stalactite_crystal) {
      matByName.mat_stalactite_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_stalactite_crystal, cHex, 0.22);
      setNightEmissive(matByName.mat_stalactite_crystal, cHex, 1.45);
    }
  });

  // 1. Primary Ceiling Rock Root Cap (Porous sculpted rock mass)
  const capRawGeo = makeImplicitBlob([
    { op: 'add', pos: [0, 0.04 * S, 0], rx: 0.42 * S, ry: 0.19 * S, rz: 0.38 * S },
    { op: 'add', pos: [0.24 * S, 0.02 * S, 0.14 * S], rx: 0.24 * S, ry: 0.16 * S, rz: 0.22 * S },
    { op: 'add', pos: [-0.26 * S, 0.03 * S, -0.10 * S], rx: 0.25 * S, ry: 0.15 * S, rz: 0.24 * S },
    { op: 'add', pos: [-0.12 * S, 0.01 * S, 0.24 * S], rx: 0.21 * S, ry: 0.15 * S, rz: 0.19 * S },
    { op: 'add', pos: [0.16 * S, 0.05 * S, -0.22 * S], rx: 0.22 * S, ry: 0.14 * S, rz: 0.20 * S },
    { op: 'sub', pos: [0.10 * S, -0.14 * S, 0.26 * S], r: 0.10 * S },
    { op: 'sub', pos: [-0.22 * S, -0.12 * S, -0.22 * S], r: 0.09 * S }
  ], { resolution: 22, blend: 0.12 * S, noiseAmp: 0.025 * S, noiseFreq: 4.5, creaseAO: 0.55, seed: 17 });
  const capGeo = bakeConvexEdgeHighlight(makeFaceted(capRawGeo));
  const ceilingCap = markNamedPart(makeMesh('stalactite_ceiling_cap', capGeo, matStone));
  ceilingCap.position.set(0, L.capCenterY, 0);
  animGroup.add(ceilingCap);
  capGeo.dispose();

  // 2. Primary Central Stalactite Spire (Terraced calcite lathe profile, watertight)
  const mainSpirePts = [
    [0, 0],
    [0.014 * S, 0.03 * S],
    [0.038 * S, L.spireLen * 0.14],
    [0.056 * S, L.spireLen * 0.28],
    [0.072 * S, L.spireLen * 0.34],
    [0.068 * S, L.spireLen * 0.42],
    [0.104 * S, L.spireLen * 0.58],
    [0.122 * S, L.spireLen * 0.65],
    [0.118 * S, L.spireLen * 0.72],
    [0.168 * S, L.spireLen * 0.86],
    [L.rMainTop, L.spireLen * 0.96],
    [L.rMainTop * 0.92, L.spireLen],
    [0, L.spireLen]
  ];
  const mainSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(mainSpirePts, 10, [1.0, 1.0, 0.94])));
  const mainSpire = markNamedPart(makeMesh('stalactite_main_spire', mainSpireGeo, matCalcite));
  mainSpire.position.set(0, L.spireBotY, 0);
  animGroup.add(mainSpire);
  mainSpireGeo.dispose();

  // 3. Stepped Calcite Accretion Collars on Primary Spire
  const collarSpecs = [
    { frac: 0.78, rOut: 0.175 * S, h: 0.11 * S },
    { frac: 0.54, rOut: 0.128 * S, h: 0.095 * S },
    { frac: 0.31, rOut: 0.088 * S, h: 0.08 * S }
  ];
  for (const [ci, c] of collarSpecs.entries()) {
    const colPts = [
      [0, 0],
      [c.rOut * 0.76, c.h * 0.12],
      [c.rOut, c.h * 0.48],
      [c.rOut * 0.86, c.h * 0.88],
      [0, c.h]
    ];
    const colGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(colPts, 9, [1.02, 1.0, 0.96])));
    const collar = makeMesh(`stalactite_drip_collar_${ci + 1}`, colGeo, ci % 2 === 0 ? matStone : matCalcite);
    collar.position.set(0, L.spireBotY + L.spireLen * c.frac - c.h * 0.5, 0);
    collar.rotation.set((rand() - 0.5) * 0.08, ci * 1.1, (rand() - 0.5) * 0.08);
    animGroup.add(collar);
    colGeo.dispose();
  }

  // 4. Sculpted Vertical Flowstone Ribs Hugging the Main Spire
  for (let ri = 0; ri < 4; ri++) {
    const ang = ri * (Math.PI * 0.5) + 0.35;
    const ribPts = [
      [Math.cos(ang) * (L.rMainTop * 1.05), L.spireTopY - 0.02 * S, Math.sin(ang) * (L.rMainTop * 1.02)],
      [Math.cos(ang) * (0.155 * S), L.spireBotY + L.spireLen * 0.74, Math.sin(ang) * (0.148 * S)],
      [Math.cos(ang) * (0.105 * S), L.spireBotY + L.spireLen * 0.48, Math.sin(ang) * (0.100 * S)],
      [Math.cos(ang) * (0.052 * S), L.spireBotY + L.spireLen * 0.24, Math.sin(ang) * (0.048 * S)]
    ];
    const ribGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
      ribPts, [0.052 * S, 0.040 * S, 0.028 * S, 0.012 * S], 8, 6, { profile: 'd_trim' }
    )));
    const rib = makeMesh(`stalactite_flow_rib_${ri + 1}`, ribGeo, matCalcite);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // 5. Secondary Hanging Stalactite Spears (Controlled by spikeCount structure knob)
  const sideSpecs = [
    { x: -0.28 * S, z: 0.14 * S, lenRatio: 0.62, rTop: 0.125 * S, tiltX: 0.04, tiltZ: -0.05 },
    { x: 0.26 * S, z: -0.15 * S, lenRatio: 0.54, rTop: 0.115 * S, tiltX: -0.03, tiltZ: 0.04 },
    { x: 0.22 * S, z: 0.20 * S, lenRatio: 0.44, rTop: 0.095 * S, tiltX: 0.05, tiltZ: 0.03 },
    { x: -0.22 * S, z: -0.20 * S, lenRatio: 0.48, rTop: 0.102 * S, tiltX: -0.04, tiltZ: -0.04 },
    { x: -0.04 * S, z: -0.30 * S, lenRatio: 0.39, rTop: 0.088 * S, tiltX: -0.05, tiltZ: 0.02 },
    { x: 0.34 * S, z: 0.03 * S, lenRatio: 0.36, rTop: 0.082 * S, tiltX: 0.02, tiltZ: 0.06 }
  ];
  for (let si = 0; si < L.spikeCount; si++) {
    const sp = sideSpecs[si];
    const sLen = Math.max(0.32 * S, L.spireLen * sp.lenRatio);
    const sPts = [
      [0, 0],
      [0.012 * S, 0.025 * S],
      [sp.rTop * 0.34, sLen * 0.26],
      [sp.rTop * 0.58, sLen * 0.52],
      [sp.rTop * 0.84, sLen * 0.78],
      [sp.rTop, sLen * 0.96],
      [0, sLen]
    ];
    const sGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(sPts, 8)));
    const spear = markNamedPart(makeMesh(`stalactite_side_${si + 1}`, sGeo, si % 2 === 0 ? matStone : matCalcite));
    const topAttachY = L.capCenterY + 0.03 * S;
    spear.position.set(sp.x, Math.max(0.24 * S, topAttachY - sLen), sp.z);
    spear.rotation.set(sp.tiltX + (rand() - 0.5) * 0.04, si * 0.9, sp.tiltZ + (rand() - 0.5) * 0.04);
    animGroup.add(spear);
    sGeo.dispose();
  }

  // 6. Tertiary Mini Drip Nubs (Fills silhouette underside in front/back/top views)
  const miniSpecs = [
    { x: -0.15 * S, z: 0.25 * S, len: 0.28 * S, r: 0.058 * S },
    { x: 0.16 * S, z: -0.24 * S, len: 0.25 * S, r: 0.054 * S },
    { x: -0.34 * S, z: -0.02 * S, len: 0.24 * S, r: 0.052 * S }
  ];
  for (const [mi, mn] of miniSpecs.entries()) {
    const mPts = [[0, 0], [0.01 * S, 0.02 * S], [mn.r * 0.62, mn.len * 0.55], [mn.r, mn.len * 0.95], [0, mn.len]];
    const mGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(mPts, 7)));
    const mini = makeMesh(`stalactite_mini_${mi + 1}`, mGeo, matCalcite);
    mini.position.set(mn.x, L.capCenterY - mn.len + 0.02 * S, mn.z);
    mini.rotation.set((rand() - 0.5) * 0.07, mi * 1.3, (rand() - 0.5) * 0.07);
    animGroup.add(mini);
    mGeo.dispose();
  }

  // 7. Glistening Hanging Water Droplet at Main Spire Tip (Grounds cleanly at y = 0)
  const dropPts = [
    [0, 0],
    [L.rDrop * 0.82, L.rDrop * 0.45],
    [L.rDrop, L.rDrop * 1.10],
    [L.rDrop * 0.68, L.rDrop * 2.15],
    [L.rDrop * 0.35, L.rDrop * 3.05],
    [0, L.rDrop * 3.15]
  ];
  const dropGeo = makeLatheProfile(dropPts, 10);
  const waterDrop = markNamedPart(makeMesh('stalactite_water_drop', dropGeo, matWater, false));
  waterDrop.position.set(0, 0, 0);
  animGroup.add(waterDrop);
  dropGeo.dispose();

  // 8. Hero Asymmetric Dungeon Iron Piton, Anchor Ring & Short Hanging Chain
  const pitonX = 0.29 * S;
  const pitonY = L.capCenterY - 0.02 * S;
  const pitonZ = 0.16 * S;
  const pitonPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.13 * S, 0.055 * S, 0.012 * S, 2, 2.5));
  const pitonPlate = markNamedPart(makeMesh('dungeon_piton_plate', pitonPlateGeo, matIron));
  pitonPlate.position.set(pitonX, pitonY, pitonZ);
  pitonPlate.rotation.set(0.12, 0.58, -0.08);
  animGroup.add(pitonPlate);
  pitonPlateGeo.dispose();

  const pitonBoltGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.08 * S, 8);
  const pitonBolt = makeMesh('dungeon_piton_bolt', pitonBoltGeo, matIron);
  pitonBolt.position.set(pitonX + 0.032 * S, pitonY - 0.004 * S, pitonZ + 0.024 * S);
  pitonBolt.rotation.set(Math.PI * 0.5, 0, -0.58);
  animGroup.add(pitonBolt);
  pitonBoltGeo.dispose();

  const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14);
  const pitonRing = markNamedPart(makeMesh('dungeon_piton_ring', ringGeo, matIron));
  pitonRing.position.set(pitonX + 0.055 * S, pitonY - 0.052 * S, pitonZ + 0.042 * S);
  pitonRing.rotation.set(0.15, 0.58, 0);
  animGroup.add(pitonRing);
  ringGeo.dispose();

  const linkGeo = new THREE.TorusGeometry(0.030 * S, 0.009 * S, 7, 12);
  const chainLink1 = makeMesh('dungeon_chain_link_1', linkGeo, matIron);
  chainLink1.position.set(pitonX + 0.056 * S, pitonY - 0.118 * S, pitonZ + 0.042 * S);
  chainLink1.rotation.set(0, 1.35, 0);
  const chainLink2 = makeMesh('dungeon_chain_link_2', linkGeo, matIron);
  chainLink2.position.set(pitonX + 0.056 * S, pitonY - 0.162 * S, pitonZ + 0.042 * S);
  chainLink2.rotation.set(0, 0.55, 0.08);
  animGroup.add(chainLink1, chainLink2);
  linkGeo.dispose();

  // 9. Carved Dungeon Survey Rune Tablet + 256px Decal (Unobstructed Front-Upper Shelf)
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.14 * S, 0.065 * S, 0.014 * S, 2, 2.5));
  const runeTablet = markNamedPart(makeMesh('stalactite_rune_tablet', tabletGeo, matStone));
  runeTablet.position.set(-0.06 * S, L.capCenterY + 0.01 * S, 0.34 * S);
  runeTablet.rotation.set(-0.08, -0.14, 0.04);
  animGroup.add(runeTablet);
  tabletGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_stalactite_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 34);
    ctx2d.lineTo(w * 0.72, h * 0.56);
    ctx2d.lineTo(w * 0.5, h - 34);
    ctx2d.lineTo(w * 0.28, h * 0.56);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEPTH IV', w * 0.5, h - 42, w - 48);
  }, {
    width: 256, height: 256, roughness: 0.42, metalness: 0.16,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('stalactite_rune_decal', runeTablet, matRuneDecal, [0.13 * S, 0.10 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 10. Optional Glowing Crystal Cluster & Cavern Shelf Fungi (hasCrystalCluster structure knob)
  if (L.hasCrystalCluster) {
    const crystalSpecs = [
      { pos: [-0.18 * S, L.capCenterY - 0.12 * S, 0.24 * S], rot: [0.68, -0.45, 0.42], len: 0.24 * S, r: 0.044 * S },
      { pos: [-0.24 * S, L.capCenterY - 0.06 * S, 0.18 * S], rot: [0.45, -0.72, 0.85], len: 0.18 * S, r: 0.034 * S },
      { pos: [0.16 * S, L.capCenterY - 0.16 * S, -0.22 * S], rot: [-0.72, 0.52, -0.48], len: 0.22 * S, r: 0.040 * S },
      { pos: [0.09 * S, L.spireBotY + L.spireLen * 0.62, 0.11 * S], rot: [0.78, 0.55, -0.35], len: 0.17 * S, r: 0.030 * S },
      { pos: [-0.11 * S, L.spireBotY + L.spireLen * 0.44, -0.09 * S], rot: [-0.82, -0.60, 0.42], len: 0.15 * S, r: 0.026 * S }
    ];
    for (const [ki, cr] of crystalSpecs.entries()) {
      const cPts = [
        [0, 0],
        [cr.r * 0.88, cr.len * 0.12],
        [cr.r, cr.len * 0.68],
        [0, cr.len]
      ];
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(cPts, 6)));
      const shard = markNamedPart(makeMesh(`stalactite_crystal_${ki + 1}`, cGeo, matCrystal, false));
      shard.position.set(cr.pos[0], cr.pos[1], cr.pos[2]);
      shard.rotation.set(cr.rot[0], cr.rot[1], cr.rot[2]);
      animGroup.add(shard);
      cGeo.dispose();
    }

    const mossGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.46, scaleZ: 1.12, seed: 31
    });
    const mossSpots = [
      [-0.22 * S, L.capCenterY + 0.10 * S, 0.16 * S, 0.18],
      [0.20 * S, L.capCenterY + 0.11 * S, -0.14 * S, -0.22],
      [0.02 * S, L.capCenterY + 0.14 * S, -0.26 * S, 0.12]
    ];
    for (const [mi, [mx, my, mz, mrz]] of mossSpots.entries()) {
      const moss = makeMesh(`stalactite_moss_shelf_${mi + 1}`, mossGeo, matMoss);
      moss.position.set(mx, my, mz);
      moss.rotation.set(0, mi * 1.4, mrz);
      animGroup.add(moss);
    }
    mossGeo.dispose();
  }

  // 11. Hardware Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_trail', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [pitonX + 0.056 * S, pitonY - 0.18 * S, pitonZ + 0.042 * S], [0, 0.58, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stalactite_cluster',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mainSpire, {
    name: 'col_stalactite_spire',
    type: 'capsule',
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