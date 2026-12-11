// Asset: card_totem_base | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tiered stylized card totem pedestal with slotted card cradle, corner rune pillars, rear crest, and energy core.

export const meta = {
  id: 'card_totem_base',
  name: 'Card Totem Base',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'card_display_stand', 'arcane_trigger', 'customizable_colorway'],
  sceneTags: ['totem', 'card', 'pedestal', 'altar', 'tabletop', 'rune', 'trigger', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Card cradle slot on top of the totem altar for standing game cards or tablets',
    top_stack: 'Top center of the totem crown for stacking relics, orbs, or status VFX',
    front_entry: 'Front altar focal point aligned with the glowing rune core'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'jade_temple', 'ivory_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasRunePillars: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRearCrest: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Gold Totem',
      values: { colorway: 'obsidian_gold', accentColor: '', baseWidth: 0.86, hasRunePillars: true, hasRearCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Plinth',
      values: { colorway: 'ivory_sanctum', accentColor: '', baseWidth: 0.68, hasRunePillars: false, hasRearCrest: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Jade Sanctuary',
      values: { colorway: 'jade_temple', accentColor: '', baseWidth: 1.12, hasRunePillars: true, hasRearCrest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Rune Totem',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', baseWidth: 0.90, hasRunePillars: true, hasRearCrest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crested Altar Stand',
      values: { colorway: 'jade_temple', accentColor: '#FF9E2C', baseWidth: 1.00, hasRunePillars: false, hasRearCrest: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_card_tablet',
    'totem_mana_crystal',
    'runic_turn_marker',
    'tabletop_arena_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'jade_temple', 'ivory_sanctum'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baseWidth = clamp(options.baseWidth, 0.68, 1.12, 0.86);
  const hasRunePillars = options.hasRunePillars !== undefined ? Boolean(options.hasRunePillars) : true;
  const hasRearCrest = options.hasRearCrest !== undefined ? Boolean(options.hasRearCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, baseWidth, hasRunePillars, hasRearCrest, nightMode, scale: scaleVal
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
    obsidian_gold: { stone: '#4E5563', trimStone: '#363C47', brass: '#D4A24C', iron: '#2C313A', rune: '#00E5FF', decalBg: '#232833' },
    jade_temple:   { stone: '#4A6E62', trimStone: '#314D44', brass: '#DFB054', iron: '#343D3A', rune: '#4CE8A0', decalBg: '#1F332D' },
    ivory_sanctum: { stone: '#D8D2C5', trimStone: '#A8A092', brass: '#C9963E', iron: '#4B4E56', rune: '#FF9E2C', decalBg: '#4A4338' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = baseWidth * S;
  const plinthD = baseWidth * 0.78 * S;
  const footH = 0.042 * S;
  const plinthH = 0.115 * S;
  const collarH = 0.068 * S;
  const bodyW = plinthW * 0.74;
  const bodyD = plinthD * 0.72;
  const bodyH = 0.34 * S;
  const crownW = plinthW * 0.88;
  const crownD = plinthD * 0.84;
  const crownH = 0.088 * S;
  const basinW = crownW * 0.82;
  const basinD = crownD * 0.78;
  const basinH = 0.048 * S;

  const plinthTopY = footH + plinthH;
  const collarTopY = plinthTopY + collarH;
  const bodyCenterY = collarTopY + bodyH * 0.5;
  const bodyTopY = collarTopY + bodyH;
  const crownTopY = bodyTopY + crownH;
  const basinTopY = crownTopY + basinH;

  const slotW = basinW * 0.76;
  const slotGapZ = 0.056 * S;
  const slotCenterZ = -0.025 * S;
  const slotBedY = basinTopY - 0.008 * S;
  const coreY = bodyCenterY + 0.015 * S;
  const coreZ = bodyD * 0.5 + 0.036 * S;

  const L = strictLayout({
    S, plinthW, plinthD, footH, plinthH, collarH,
    bodyW, bodyD, bodyH, crownW, crownD, crownH,
    basinW, basinD, basinH, plinthTopY, collarTopY,
    bodyCenterY, bodyTopY, crownTopY, basinTopY,
    slotW, slotGapZ, slotCenterZ, slotBedY, coreY, coreZ,
    hasRunePillars, hasRearCrest
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTrimStone = makeMat('mat_totem_trim_stone', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_totem_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_totem_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRuneCore = makeMat('mat_totem_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_trim_stone) matByName.mat_totem_trim_stone.color.set(p.trimStone);
    if (matByName.mat_totem_brass) matByName.mat_totem_brass.color.set(p.brass);
    if (matByName.mat_totem_iron) matByName.mat_totem_iron.color.set(p.iron);
    if (matByName.mat_totem_rune_core) {
      matByName.mat_totem_rune_core.color.set(rColor);
      setDayEmissive(matByName.mat_totem_rune_core, rColor, 0.18);
      setNightEmissive(matByName.mat_totem_rune_core, rColor, 1.35);
    }
  });

  // 1. Stepped chamfered foundation plinth & corner anchor feet
  const pHalfW = L.plinthW * 0.5;
  const pHalfD = L.plinthD * 0.5;
  const pChamfer = Math.min(L.plinthW, L.plinthD) * 0.16;
  const plinthPts = [
    [-pHalfW + pChamfer, -pHalfD], [pHalfW - pChamfer, -pHalfD],
    [pHalfW, -pHalfD + pChamfer], [pHalfW, pHalfD - pChamfer],
    [pHalfW - pChamfer, pHalfD], [-pHalfW + pChamfer, pHalfD],
    [-pHalfW, pHalfD - pChamfer], [-pHalfW, -pHalfD + pChamfer]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plinthPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('totem_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.014 * S, 0.115 * S, 0.014 * S, 2, 2.8, 0.92));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`totem_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(
        sx * (pHalfW - pChamfer * 0.65 - 0.045 * S),
        (L.footH + 0.014 * S) * 0.5,
        sz * (pHalfD - pChamfer * 0.65 - 0.045 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Inset stepped collar with brass trim band
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.84, L.collarH + 0.014 * S, L.plinthD * 0.82, 0.016 * S, 2, smoothVal, 0.94
  ));
  const collarMesh = markNamedPart(makeMesh('totem_plinth_collar', collarGeo, matTrimStone));
  collarMesh.position.set(0, L.plinthTopY + L.collarH * 0.5 - 0.007 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const collarBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.865, 0.022 * S, L.plinthD * 0.845, 0.008 * S, 1, 2.8
  ));
  const collarBand = makeMesh('totem_collar_brass_band', collarBandGeo, matBrass);
  collarBand.position.set(0, L.plinthTopY + 0.016 * S, 0);
  animGroup.add(collarBand);
  collarBandGeo.dispose();

  // 2. Sculpted tapered totem pedestal body
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW, L.bodyH + 0.016 * S, L.bodyD, 0.024 * S, 2, smoothVal, 0.88
  ));
  const bodyMesh = markNamedPart(makeMesh('totem_body_core', bodyGeo, matStone));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Front & back proud recessed rune tablets (zero Z-fighting against tapered body)
  const tabletW = L.bodyW * 0.62;
  const tabletH = L.bodyH * 0.72;
  const tabletD = 0.044 * S;
  const frontRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    tabletW, tabletH, tabletD, 0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' }
  ));
  const frontRecess = markNamedPart(makeMesh('totem_front_recess', frontRecessGeo, matTrimStone));
  frontRecess.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontRecess);
  frontRecessGeo.dispose();

  const backRecessGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    tabletW, tabletH, tabletD, 0.032 * S, 0.018 * S, 0.008 * S, { upAxis: '-z' }
  ));
  const backRecess = markNamedPart(makeMesh('totem_back_recess', backRecessGeo, matTrimStone));
  backRecess.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(backRecess);
  backRecessGeo.dispose();

  // Flanking carved side totem wings + chunky brass rings & rivets
  const wingPts = [
    [0, -L.bodyH * 0.44], [0.095 * S, -L.bodyH * 0.36],
    [0.125 * S, 0.02 * S], [0.075 * S, L.bodyH * 0.40],
    [0, L.bodyH * 0.44]
  ];
  const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wingPts, 0.056 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rSideRing = 0.044 * S;
  const sideRingGeo = new THREE.TorusGeometry(rSideRing, 0.010 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wing = makeMesh(`totem_wing_${tag}`, wingGeo, matTrimStone);
    if (sx < 0) wing.rotation.y = Math.PI;
    wing.position.set(sx * (L.bodyW * 0.46), L.bodyCenterY, 0);
    animGroup.add(wing);

    const ring = makeMesh(`totem_side_ring_${tag}`, sideRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.bodyW * 0.46 + 0.098 * S), L.bodyCenterY - 0.02 * S, 0);
    animGroup.add(ring);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`totem_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(
        sx * (tabletW * 0.5 - 0.018 * S),
        L.bodyCenterY + tabletH * 0.38,
        sz * (L.bodyD * 0.5 + tabletD * 0.5 + 0.004 * S)
      );
      animGroup.add(rivet);
    }
  }
  wingGeo.dispose();
  rivetGeo.dispose();
  sideRingGeo.dispose();

  // 3. Upper altar crown, recessed top basin & circular rune medallion
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.crownW, L.crownH + 0.014 * S, L.crownD, 0.018 * S, 2, smoothVal, 1.07
  ));
  const crownMesh = markNamedPart(makeMesh('totem_crown_slab', crownGeo, matStone));
  crownMesh.position.set(0, L.bodyTopY + L.crownH * 0.5 - 0.006 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.basinW, L.basinH, L.basinD, 0.044 * S, 0.022 * S, 0.009 * S, { upAxis: '+y' }
  ));
  const basinMesh = markNamedPart(makeMesh('totem_top_basin', basinGeo, matTrimStone));
  basinMesh.position.set(0, L.crownTopY + L.basinH * 0.5 - 0.006 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const rSealDisk = Math.min(L.basinW, L.basinD) * 0.24;
  const sealDiskGeo = makeLatheProfile([
    [0, 0], [rSealDisk, 0], [rSealDisk, 0.014 * S], [rSealDisk * 0.92, 0.020 * S], [0, 0.020 * S]
  ], 18);
  const sealDisk = makeMesh('totem_top_seal_disk', sealDiskGeo, matIron);
  sealDisk.position.set(0, L.basinTopY - 0.024 * S, L.basinD * 0.24);
  animGroup.add(sealDisk);
  sealDiskGeo.dispose();

  // 4. Card slot cradle assembly (front lip, rear angled backrest, 4 brass clamp claws, slot rune strip)
  const frontLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.slotW, 0.046 * S, 0.036 * S, 0.009 * S, 1, 2.8, 0.92
  ));
  const frontLip = markNamedPart(makeMesh('totem_card_lip_front', frontLipGeo, matIron));
  frontLip.position.set(0, L.slotBedY + 0.018 * S, L.slotCenterZ + L.slotGapZ * 0.5 + 0.018 * S);
  animGroup.add(frontLip);
  frontLipGeo.dispose();

  const backrestGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.slotW * 1.04, 0.115 * S, 0.042 * S, 0.011 * S, 2, 2.6, 0.88
  ));
  const backrest = markNamedPart(makeMesh('totem_card_backrest', backrestGeo, matIron));
  backrest.position.set(0, L.slotBedY + 0.050 * S, L.slotCenterZ - L.slotGapZ * 0.5 - 0.020 * S);
  animGroup.add(backrest);
  backrestGeo.dispose();

  const slotRuneGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.slotW * 0.86, 0.014 * S, L.slotGapZ * 0.64, 0.004 * S, 1, 2.6
  ));
  const slotRuneBar = markNamedPart(makeMesh('totem_slot_rune_bar', slotRuneGeo, matRuneCore, false));
  slotRuneBar.position.set(0, L.slotBedY + 0.003 * S, L.slotCenterZ);
  animGroup.add(slotRuneBar);
  slotRuneGeo.dispose();

  const clawPts = [
    [-0.022 * S, 0], [0.022 * S, 0], [0.016 * S, 0.068 * S], [0, 0.088 * S], [-0.016 * S, 0.068 * S]
  ];
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.024 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const claw = makeMesh(`totem_card_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clawGeo, matBrass);
      claw.position.set(
        sx * (L.slotW * 0.5 + 0.004 * S),
        L.slotBedY - 0.004 * S,
        L.slotCenterZ + sz * (L.slotGapZ * 0.5 + 0.022 * S)
      );
      claw.rotation.z = -sx * 0.14;
      animGroup.add(claw);
    }
  }
  clawGeo.dispose();

  // 5. Energy Core Pivot (front recessed bezel + faceted arcane crystal)
  const bezelPts = [
    [-0.068 * S, 0], [0, 0.082 * S], [0.068 * S, 0], [0, -0.082 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bezelPts, 0.026 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const coreBezel = markNamedPart(makeMesh('totem_core_bezel', bezelGeo, matBrass));
  coreBezel.position.set(0, L.coreY, L.coreZ - 0.014 * S);
  animGroup.add(coreBezel);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ + 0.008 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.8 }
  }));
  const rCore = 0.036 * S;
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  coreCrystalGeo.scale(0.82, 1.28, 0.65);
  const coreCrystal = markNamedPart(makeMesh('totem_core_crystal', coreCrystalGeo, matRuneCore, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // 6. Optional Corner Rune Obelisk Pillars (structure knob: hasRunePillars)
  if (L.hasRunePillars) {
    const pillarH = L.bodyH + L.collarH * 0.85;
    const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.082 * S, pillarH, 0.082 * S, 0.012 * S, 1, 2.8, 0.78
    ));
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    capGeo.scale(1.0, 1.35, 1.0);
    const pillarRuneGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.026 * S, 0.005 * S, 1, 2.4);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const px = sx * (L.plinthW * 0.42);
        const pz = sz * (L.plinthD * 0.40);
        const microTilt = (rand() - 0.5) * 0.03;

        const pillar = makeMesh(`totem_pillar_${tag}`, pillarGeo, matTrimStone);
        pillar.position.set(px, L.plinthTopY + pillarH * 0.5 - 0.012 * S, pz);
        pillar.rotation.set(microTilt, 0, -sx * 0.04);
        animGroup.add(pillar);

        const cap = makeMesh(`totem_pillar_cap_${tag}`, capGeo, matBrass);
        cap.position.set(px - sx * 0.008 * S, L.plinthTopY + pillarH + 0.018 * S, pz);
        animGroup.add(cap);

        const pRune = makeMesh(`totem_pillar_rune_${tag}`, pillarRuneGeo, matRuneCore, false);
        pRune.position.set(px, L.plinthTopY + pillarH * 0.64, pz + sz * 0.032 * S);
        animGroup.add(pRune);

        makeStrutBetween(
          `totem_pillar_brace_${tag}`,
          [px * 0.94, L.bodyCenterY + 0.04 * S, pz * 0.94],
          [sx * (L.bodyW * 0.42), L.bodyCenterY + 0.04 * S, sz * (L.bodyD * 0.36)],
          0.015 * S,
          matIron,
          { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
    pillarGeo.dispose();
    capGeo.dispose();
    pillarRuneGeo.dispose();
  }

  // 7. Optional Carved Rear Totem Crest Halo (structure knob: hasRearCrest)
  if (L.hasRearCrest) {
    const crestPts = [
      [-L.slotW * 0.44, 0], [L.slotW * 0.44, 0],
      [L.slotW * 0.52, 0.14 * S], [L.slotW * 0.30, 0.28 * S],
      [0, 0.34 * S], [-L.slotW * 0.30, 0.28 * S], [-L.slotW * 0.52, 0.14 * S]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
    }));
    const crestMesh = markNamedPart(makeMesh('totem_rear_crest_arch', crestGeo, matStone));
    crestMesh.position.set(0, L.slotBedY + 0.025 * S, L.slotCenterZ - L.slotGapZ * 0.5 - 0.048 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.095 * S, 6)));
    for (const [si, ax, ay, rz] of [[1, 0, 0.365, 0], [2, -L.slotW * 0.34, 0.295, 0.42], [3, L.slotW * 0.34, 0.295, -0.42]]) {
      const spike = makeMesh(`totem_crest_spike_${si}`, spikeGeo, matBrass);
      spike.position.set(ax, L.slotBedY + ay * S, L.slotCenterZ - L.slotGapZ * 0.5 - 0.048 * S);
      spike.rotation.z = rz;
      animGroup.add(spike);
    }
    spikeGeo.dispose();

    const crestGem = makeMesh('totem_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matRuneCore, false);
    crestGem.position.set(0, L.slotBedY + 0.23 * S, L.slotCenterZ - L.slotGapZ * 0.5 - 0.068 * S);
    animGroup.add(crestGem);
  }

  // 8. Canvas Decals (Top circular rune seal + back relief emblem)
  const matTopSeal = makeCanvasDecal('mat_totem_top_seal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3 - Math.PI / 2;
      const rx = w * 0.5 + Math.cos(ang) * w * 0.30;
      const ry = h * 0.5 + Math.sin(ang) * h * 0.30;
      if (i === 0) ctx2d.moveTo(rx, ry);
      else ctx2d.lineTo(rx, ry);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = pal.brass;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });
  mountSurfaceDecal('totem_top_seal_decal', sealDisk, matTopSeal, [rSealDisk * 1.72, rSealDisk * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackEmblem = makeCanvasDecal('mat_totem_back_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOTEM I', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.22 });
  mountSurfaceDecal('totem_back_emblem_decal', backRecess, matBackEmblem, [tabletW * 0.68, tabletH * 0.42], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Standard Sockets & Analytical Colliders
  addSocket('slot_1', animGroup, [0, L.slotBedY + 0.012 * S, L.slotCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.basinTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.coreY, L.coreZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_totem_base',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}