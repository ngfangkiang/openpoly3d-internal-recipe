// Asset: venus_flytrap_monster | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Carnivorous dungeon flytrap monster in an iron-bound terracotta planter with hinged chomping maw, curling skinned tongue, and whip-tendril vines.

export const meta = {
  id: 'venus_flytrap_monster',
  name: 'Venus Flytrap Monster',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'hinged_maw', 'customizable_colorway'],
  sceneTags: ['dungeon', 'monster', 'plant', 'venus_flytrap', 'trap', 'carnivorous', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the carnivorous maw for trapped loot, poison breath VFX, or status effects',
    top_stack: 'Crown of the upper trap lobe for hats, fungal caps, or status signifiers',
    slot_1: 'Front soil rim inside the planter for small bait props or potion vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_maw',
      options: ['emerald_maw', 'abyssal_orchid', 'toxic_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jawScale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    hasTendrilVines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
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
      label: 'Emerald Snapper',
      values: { colorway: 'emerald_maw', accentColor: '', jawScale: 1.0, hasTendrilVines: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Potted Sapling',
      values: { colorway: 'emerald_maw', accentColor: '', jawScale: 0.8, hasTendrilVines: false, openAmount: 0.2, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Elder Bog Maw',
      values: { colorway: 'toxic_amber', accentColor: '', jawScale: 1.25, hasTendrilVines: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Bioluminescent Orchid',
      values: { colorway: 'abyssal_orchid', accentColor: '#00E5FF', jawScale: 1.05, hasTendrilVines: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Closed Ambush Bud',
      values: { colorway: 'toxic_amber', accentColor: '#FF9E2C', jawScale: 1.15, hasTendrilVines: false, openAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_spore_mushroom',
    'poison_alchemist_pot',
    'thorn_vine_barricade',
    'glowing_nectar_vial'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeSkinnedTube, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_maw', 'abyssal_orchid', 'toxic_amber'], 'emerald_maw');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jawScale = clamp(options.jawScale, 0.8, 1.25, 1.0);
  const hasTendrilVines = options.hasTendrilVines !== undefined ? Boolean(options.hasTendrilVines) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, jawScale, hasTendrilVines, openAmount, nightMode, scale: scaleVal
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
    emerald_maw: {
      skin: '#3F9E4A',
      leaf: '#266B37',
      mawInner: '#B82548',
      lip: '#E64B5E',
      fang: '#F5EDD6',
      pot: '#9E5A3C',
      soil: '#3B2B22',
      iron: '#3B424D',
      brass: '#D4A24C',
      lure: '#FFE047'
    },
    abyssal_orchid: {
      skin: '#6B3FA0',
      leaf: '#382266',
      mawInner: '#C41E6B',
      lip: '#FF5C93',
      fang: '#EEF2FA',
      pot: '#596070',
      soil: '#282330',
      iron: '#2B303A',
      brass: '#9EAAC0',
      lure: '#00E5FF'
    },
    toxic_amber: {
      skin: '#7A9B2E',
      leaf: '#4A631D',
      mawInner: '#A83226',
      lip: '#F07C2E',
      fang: '#F6E8C3',
      pot: '#7D5438',
      soil: '#33281D',
      iron: '#423934',
      brass: '#E0A83B',
      lure: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_maw;
  const lureHex = resolveHex(accentColor, pal.lure);

  const S = scaleVal;
  const potH = 0.42 * S;
  const rPotBot = 0.21 * S;
  const rPotMid = 0.27 * S;
  const rPotTop = 0.295 * S;
  const soilY = potH - 0.045 * S;
  const headHingeY = potH + 0.46 * S;
  const headHingeZ = -0.045 * S;
  const jawLen = 0.50 * jawScale * S;
  const jawW = 0.46 * jawScale * S;
  const jawH = 0.26 * jawScale * S;
  const rStalkBase = 0.072 * S;
  const rStalkTop = 0.056 * S;

  const L = strictLayout({
    S,
    potH,
    rPotBot,
    rPotMid,
    rPotTop,
    soilY,
    headHingeY,
    headHingeZ,
    jawLen,
    jawW,
    jawH,
    rStalkBase,
    rStalkTop,
    hasTendrilVines
  });

  const matPot = makeMat('mat_pot_terracotta', 'stone_mineral', {
    color: pal.pot, roughness: 0.86, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matSoil = makeMat('mat_pot_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0
  });
  const matIron = makeMat('mat_pot_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pot_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSkin = makeMat('mat_flytrap_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.44, metalness: 0.04, aoMode: 'warm', microKind: 'hide_wrinkle'
  });
  const matLeaf = makeMat('mat_flytrap_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.52, metalness: 0.03, aoMode: 'warm'
  });
  const matMawInner = makeMat('mat_maw_inner', 'organic_skin', {
    color: pal.mawInner, roughness: 0.16, metalness: 0.06, aoMode: 'warm'
  });
  const matLip = makeMat('mat_maw_lip', 'secondary_trim', {
    color: pal.lip, roughness: 0.36, metalness: 0.04
  });
  const matFang = makeMat('mat_fang_bone', 'secondary_trim', {
    color: pal.fang, roughness: 0.30, metalness: 0.04, microKind: 'horn_bone'
  });
  const matLure = makeMat('mat_lure_glow', 'emissive_core', {
    color: lureHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: lureHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lureHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: lureHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_maw;
    const lHex = rHex(applied.accentColor, p.lure);
    if (matByName.mat_pot_terracotta) matByName.mat_pot_terracotta.color.set(p.pot);
    if (matByName.mat_pot_soil) matByName.mat_pot_soil.color.set(p.soil);
    if (matByName.mat_pot_iron) matByName.mat_pot_iron.color.set(p.iron);
    if (matByName.mat_pot_brass) matByName.mat_pot_brass.color.set(p.brass);
    if (matByName.mat_flytrap_skin) matByName.mat_flytrap_skin.color.set(p.skin);
    if (matByName.mat_flytrap_leaf) matByName.mat_flytrap_leaf.color.set(p.leaf);
    if (matByName.mat_maw_inner) matByName.mat_maw_inner.color.set(p.mawInner);
    if (matByName.mat_maw_lip) matByName.mat_maw_lip.color.set(p.lip);
    if (matByName.mat_fang_bone) matByName.mat_fang_bone.color.set(p.fang);
    if (matByName.mat_lure_glow) {
      matByName.mat_lure_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lure_glow, lHex, 0.22);
      setNightEmissive(matByName.mat_lure_glow, lHex, 1.55);
    }
  });

  // 1. Iron-Bound Dungeon Planter Pot & Peat Soil Mound
  const potProfile = [
    [0, 0],
    [L.rPotBot * 0.96, 0],
    [L.rPotBot * 1.04, 0.025 * S],
    [L.rPotBot, 0.055 * S],
    [L.rPotMid, L.potH * 0.56],
    [L.rPotTop * 0.94, L.potH * 0.80],
    [L.rPotTop * 1.07, L.potH * 0.85],
    [L.rPotTop * 1.09, L.potH * 0.96],
    [L.rPotTop * 1.02, L.potH],
    [L.rPotTop * 0.86, L.potH],
    [L.rPotTop * 0.82, L.potH - 0.075 * S],
    [0, L.potH - 0.075 * S]
  ];
  const potGeo = makeLatheProfile(potProfile, 24, null, 38);
  const potMesh = markNamedPart(makeMesh('planter_pot', potGeo, matPot));
  animGroup.add(potMesh);
  potGeo.dispose();

  const soilGeo = makeSmoothBlob(L.rPotTop * 0.84, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const bandSpecs = [
    { name: 'low', y: L.potH * 0.32, r: L.rPotBot + (L.rPotMid - L.rPotBot) * 0.56 + 0.008 * S },
    { name: 'high', y: L.potH * 0.72, r: L.rPotMid + (L.rPotTop * 0.94 - L.rPotMid) * 0.64 + 0.009 * S }
  ];
  for (const band of bandSpecs) {
    const ringPts = [];
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      ringPts.push([Math.cos(a) * band.r, band.y, Math.sin(a) * band.r]);
    }
    const bandGeo = makeTaperedTube(ringPts, 0.015 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.7, normalHint: [0, 1, 0] });
    const bandMesh = makeMesh(`pot_iron_band_${band.name}`, bandGeo, matIron);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const ang = (rIdx / 6) * Math.PI * 2 + 0.26;
      const riv = makeMesh(`pot_rivet_${band.name}_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(Math.cos(ang) * (band.r + 0.009 * S), band.y, Math.sin(ang) * (band.r + 0.009 * S));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // Front botanical hazard brass plaque + decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.115 * S, 0.024 * S, 0.010 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('pot_warning_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.potH * 0.52, L.rPotMid + 0.004 * S);
  plaqueMesh.rotation.x = -0.14;
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_pot_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E64B5E';
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.5);
    ctx2d.lineTo(54, h * 0.28);
    ctx2d.lineTo(54, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#F6E8C3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHOMP', w * 0.58, h * 0.42, w * 0.62);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('KEEP CLEAR', w * 0.58, h * 0.70, w * 0.62);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('pot_plaque_face', plaqueMesh, matPlaqueDecal, [0.165 * S, 0.092 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueMesh
  });

  // Mossy root pebbles on soil mound
  const pebbleGeo = makeFaceted(makeSmoothBlob(0.044 * S, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.5, scaleX: 1.2, scaleY: 0.68, scaleZ: 0.95, seed: 23 }));
  const pebbleCoords = [
    [-0.13, 0.025, 0.11, 0.9],
    [0.14, 0.022, 0.09, 0.75],
    [-0.08, 0.028, -0.14, 1.05],
    [0.11, 0.024, -0.12, 0.82]
  ];
  for (const [pIdx, [px, py, pz, pSc]] of pebbleCoords.entries()) {
    const peb = makeMesh(`soil_pebble_${pIdx + 1}`, pebbleGeo, matPot);
    peb.position.set(px * S, L.soilY + py * S, pz * S);
    peb.scale.setScalar(pSc);
    peb.rotation.set(0.15 * pIdx, 1.1 * pIdx, -0.12 * pIdx);
    animGroup.add(peb);
  }
  pebbleGeo.dispose();

  // Chunky rosette basal leaves spilling over pot rim
  const leafCrossProfile = [
    [-1.0, 0.02], [-0.55, 0.22], [0.0, 0.36], [0.55, 0.22], [1.0, 0.02],
    [0.55, -0.14], [0.0, -0.20], [-0.55, -0.14]
  ];
  const leafPath = [
    [0, 0, 0],
    [0, 0.085 * S, 0.12 * S],
    [0, 0.095 * S, 0.25 * S],
    [0, 0.015 * S, 0.36 * S]
  ];
  const leafStations = [
    { t: 0.0, profile: leafCrossProfile, scaleX: 0.036 * S, scaleY: 0.024 * S },
    { t: 0.38, profile: leafCrossProfile, scaleX: 0.088 * S, scaleY: 0.032 * S },
    { t: 0.75, profile: leafCrossProfile, scaleX: 0.072 * S, scaleY: 0.026 * S },
    { t: 1.0, profile: leafCrossProfile, scaleX: 0.014 * S, scaleY: 0.012 * S }
  ];
  const basalLeafGeo = makeLoftSurface(leafPath, leafStations, {
    tubularSeg: 10, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const leafAnglesDeg = [-145, -72, 12, 82, 148];
  for (const [lIdx, deg] of leafAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const leafMesh = makeMesh(`basal_leaf_${lIdx + 1}`, basalLeafGeo, lIdx % 2 === 0 ? matLeaf : matSkin);
    leafMesh.position.set(Math.sin(rad) * 0.045 * S, L.soilY + 0.025 * S, Math.cos(rad) * 0.045 * S);
    leafMesh.rotation.set((rand() - 0.5) * 0.08, rad, (rand() - 0.5) * 0.10);
    animGroup.add(leafMesh);
  }
  basalLeafGeo.dispose();

  // 2. Muscular S-Curved Stalk, Dorsal Thorns & Asymmetric Baby Bud
  const stalkPts = [
    [0, L.soilY - 0.06 * S, 0.01 * S],
    [0, L.soilY + 0.12 * S, -0.045 * S],
    [0, L.soilY + 0.28 * S, -0.095 * S],
    [0, L.headHingeY - 0.04 * S, L.headHingeZ - 0.015 * S],
    [0, L.headHingeY + 0.02 * S, L.headHingeZ + 0.025 * S]
  ];
  const stalkRadii = [L.rStalkBase * 1.18, L.rStalkBase, L.rStalkBase * 0.88, L.rStalkTop, L.rStalkTop * 0.92];
  const stalkGeo = makeTaperedTube(stalkPts, stalkRadii, 18, 12, { normalHint: [1, 0, 0] });
  const stalkMesh = markNamedPart(makeMesh('flytrap_stalk', stalkGeo, matSkin));
  animGroup.add(stalkMesh);
  stalkGeo.dispose();

  const thornGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.016 * S, 0.022 * S],
    [0.007 * S, 0.055 * S],
    [0, 0.072 * S]
  ], 8);
  const thornSpecs = [
    [0.0, L.soilY + 0.16 * S, -0.102 * S, -1.72, 0.0],
    [0.0, L.soilY + 0.27 * S, -0.145 * S, -1.55, 0.0],
    [0.0, L.soilY + 0.37 * S, -0.118 * S, -1.35, 0.0],
    [0.052 * S, L.soilY + 0.22 * S, -0.095 * S, -1.1, 0.95],
    [-0.052 * S, L.soilY + 0.31 * S, -0.105 * S, -1.1, -0.95]
  ];
  for (const [tIdx, [tx, ty, tz, rx, ry]] of thornSpecs.entries()) {
    const th = makeMesh(`stalk_thorn_${tIdx + 1}`, thornGeo, matFang);
    th.position.set(tx, ty, tz);
    th.rotation.set(rx, ry, 0);
    animGroup.add(th);
  }
  thornGeo.dispose();

  // Hero Asymmetry: Baby Flytrap Bud sprouting off the left-rear stalk
  const budStalkPts = [
    [0.03 * S, L.soilY + 0.15 * S, -0.06 * S],
    [0.14 * S, L.soilY + 0.24 * S, -0.08 * S],
    [0.21 * S, L.soilY + 0.35 * S, -0.04 * S]
  ];
  const budStalkGeo = makeTaperedTube(budStalkPts, [0.026 * S, 0.022 * S, 0.018 * S], 10, 8);
  const budStalkMesh = markNamedPart(makeMesh('side_bud_stalk', budStalkGeo, matLeaf));
  animGroup.add(budStalkMesh);
  budStalkGeo.dispose();

  const budHeadGeo = makeSmoothBlob(0.068 * S, {
    wSeg: 12, hSeg: 9, amp: 0.06, freq: 3.2, scaleX: 1.08, scaleY: 0.88, scaleZ: 1.24, seed: 31
  });
  const budHead = markNamedPart(makeMesh('side_bud_head', budHeadGeo, matSkin));
  budHead.position.set(0.22 * S, L.soilY + 0.37 * S, -0.02 * S);
  budHead.rotation.set(-0.25, 0.42, -0.22);
  animGroup.add(budHead);
  budHeadGeo.dispose();

  const budLipPts = [
    [-0.055 * S, 0, 0.035 * S],
    [0, 0.008 * S, 0.082 * S],
    [0.055 * S, 0, 0.035 * S]
  ];
  const budLipGeo = makeTaperedTube(budLipPts, 0.015 * S, 10, 7);
  const budLip = makeMesh('side_bud_lip', budLipGeo, matLip);
  budHead.add(budLip);
  budLipGeo.dispose();

  // Conditional Structure: Twin Skinned Whip-Tendril Vines
  if (hasTendrilVines) {
    for (const side of ['l', 'r']) {
      const sgn = side === 'l' ? 1 : -1;
      const vinePts = [
        [sgn * 0.06 * S, L.soilY - 0.03 * S, 0.02 * S],
        [sgn * 0.22 * S, L.soilY + 0.14 * S, 0.10 * S],
        [sgn * 0.34 * S, L.soilY + 0.29 * S, 0.04 * S],
        [sgn * 0.39 * S, L.soilY + 0.44 * S, 0.16 * S],
        [sgn * 0.30 * S, L.soilY + 0.56 * S, 0.24 * S]
      ];
      const vineRes = makeSkinnedTube(`tendril_vine_${side}`, vinePts, [0.028 * S, 0.023 * S, 0.019 * S, 0.014 * S, 0.007 * S], matLeaf, {
        boneCount: 3,
        bonePrefix: `vine_${side}`,
        parent: animGroup,
        tubularSeg: 18,
        radialSeg: 8
      });
      const tipSpadeGeo = makeSmoothBlob(0.028 * S, {
        wSeg: 8, hSeg: 6, amp: 0.05, freq: 2.0, scaleX: 0.72, scaleY: 0.45, scaleZ: 1.55, seed: side === 'l' ? 41 : 42
      });
      const tipSpade = makeMesh(`vine_tip_leaf_${side}`, tipSpadeGeo, matSkin);
      tipSpade.position.set(vineRes.tipLocalPos[0], vineRes.tipLocalPos[1], vineRes.tipLocalPos[2]);
      vineRes.tipBone.add(tipSpade);
      tipSpadeGeo.dispose();
    }
  }

  // 3. Head Pivot & Calyx Collar (Back-3/4 Polish)
  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', animGroup, [0, L.headHingeY, L.headHingeZ], {
    role: 'head_look',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-20, 22], y: [-45, 45], z: [-18, 18] }
  }));

  const calyxBulbGeo = makeSmoothBlob(0.115 * jawScale * S, {
    wSeg: 12, hSeg: 10, amp: 0.05, freq: 3.0, scaleX: 1.15, scaleY: 1.0, scaleZ: 1.05, seed: 5
  });
  const calyxBulb = markNamedPart(makeMesh('head_calyx_bulb', calyxBulbGeo, matLeaf));
  calyxBulb.position.set(0, 0.0, 0.015 * S);
  headPivot.add(calyxBulb);
  calyxBulbGeo.dispose();

  const sepalGeo = makeLatheProfile([
    [0, 0],
    [0.038 * jawScale * S, 0.01 * S],
    [0.044 * jawScale * S, 0.065 * jawScale * S],
    [0.022 * jawScale * S, 0.135 * jawScale * S],
    [0, 0.165 * jawScale * S]
  ], 7, [1.0, 1.0, 0.45]);
  for (let sIdx = 0; sIdx < 5; sIdx++) {
    const a = (sIdx / 5) * Math.PI * 2 + 0.31;
    const sep = makeMesh(`calyx_sepal_${sIdx + 1}`, sepalGeo, matLeaf);
    sep.position.set(Math.sin(a) * 0.055 * jawScale * S, Math.cos(a) * 0.055 * jawScale * S, -0.02 * S);
    sep.rotation.set(-1.15, 0, -a);
    headPivot.add(sep);
  }
  sepalGeo.dispose();

  // Shared jaw cross-sections & U-arc rim helper data
  const upperJawProfile = [
    [-1.0, 0.0],
    [-0.92, 0.38],
    [-0.62, 0.78],
    [-0.22, 0.98],
    [0.22, 0.98],
    [0.62, 0.78],
    [0.92, 0.38],
    [1.0, 0.0],
    [0.68, 0.12],
    [0.0, 0.18],
    [-0.68, 0.12]
  ];
  const lowerJawProfile = upperJawProfile.map(([u, v]) => [u, -v]);
  const jawPath = [
    [0, 0, 0.0],
    [0, 0, L.jawLen * 0.28],
    [0, 0, L.jawLen * 0.62],
    [0, 0, L.jawLen * 0.88],
    [0, 0, L.jawLen]
  ];
  const upperStations = [
    { t: 0.0, profile: upperJawProfile, scaleX: L.jawW * 0.24, scaleY: L.jawH * 0.34 },
    { t: 0.24, profile: upperJawProfile, scaleX: L.jawW * 0.46, scaleY: L.jawH * 0.88 },
    { t: 0.56, profile: upperJawProfile, scaleX: L.jawW * 0.52, scaleY: L.jawH * 1.00 },
    { t: 0.85, profile: upperJawProfile, scaleX: L.jawW * 0.40, scaleY: L.jawH * 0.72 },
    { t: 1.0, profile: upperJawProfile, scaleX: L.jawW * 0.14, scaleY: L.jawH * 0.22 }
  ];
  const lowerStations = [
    { t: 0.0, profile: lowerJawProfile, scaleX: L.jawW * 0.23, scaleY: L.jawH * 0.30 },
    { t: 0.24, profile: lowerJawProfile, scaleX: L.jawW * 0.44, scaleY: L.jawH * 0.72 },
    { t: 0.56, profile: lowerJawProfile, scaleX: L.jawW * 0.50, scaleY: L.jawH * 0.82 },
    { t: 0.85, profile: lowerJawProfile, scaleX: L.jawW * 0.38, scaleY: L.jawH * 0.60 },
    { t: 1.0, profile: lowerJawProfile, scaleX: L.jawW * 0.13, scaleY: L.jawH * 0.20 }
  ];

  const lipArcPts = [
    [-L.jawW * 0.34, 0, L.jawLen * 0.14],
    [-L.jawW * 0.48, 0, L.jawLen * 0.44],
    [-L.jawW * 0.44, 0, L.jawLen * 0.76],
    [-L.jawW * 0.22, 0, L.jawLen * 0.95],
    [0, 0, L.jawLen * 0.99],
    [L.jawW * 0.22, 0, L.jawLen * 0.95],
    [L.jawW * 0.44, 0, L.jawLen * 0.76],
    [L.jawW * 0.48, 0, L.jawLen * 0.44],
    [L.jawW * 0.34, 0, L.jawLen * 0.14]
  ];

  // Lower Jaw Assembly (mounted on headPivot)
  const lowerJawOffset = makeOffsetGroup(headPivot, 'jaw_lower_offset', { rot: [openAmount * 0.28, 0, 0] });
  const lowerJawGeo = makeLoftSurface(jawPath, lowerStations, {
    tubularSeg: 16, radialSeg: 11, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const lowerJawMesh = markNamedPart(makeMesh('jaw_lower_lobe', lowerJawGeo, matSkin));
  lowerJawMesh.position.set(0, -0.012 * S, 0);
  lowerJawOffset.add(lowerJawMesh);
  lowerJawGeo.dispose();

  const lowerInnerGeo = makeSmoothBlob(L.jawW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 3.0, scaleX: 1.15, scaleY: 0.32, scaleZ: 1.25, seed: 19
  });
  const lowerInnerMesh = makeMesh('jaw_lower_inner_maw', lowerInnerGeo, matMawInner);
  lowerInnerMesh.position.set(0, -0.042 * jawScale * S, L.jawLen * 0.48);
  lowerJawOffset.add(lowerInnerMesh);
  lowerInnerGeo.dispose();

  const lowerLipGeo = makeTaperedTube(lipArcPts, 0.032 * jawScale * S, 22, 9);
  const lowerLipMesh = markNamedPart(makeMesh('jaw_lower_lip', lowerLipGeo, matLip));
  lowerLipMesh.position.set(0, -0.014 * S, 0);
  lowerJawOffset.add(lowerLipMesh);
  lowerLipGeo.dispose();

  const rFang = 0.021 * jawScale * S;
  const fangH = 0.092 * jawScale * S;
  const fangGeo = makeLatheProfile([
    [0, 0],
    [rFang, 0],
    [rFang * 0.78, fangH * 0.35],
    [rFang * 0.38, fangH * 0.74],
    [0, fangH]
  ], 8);

  const lowerFangIndices = [1, 2, 3, 5, 6, 7];
  for (const [fIdx, ptIdx] of lowerFangIndices.entries()) {
    const [fx, , fz] = lipArcPts[ptIdx];
    const fang = makeMesh(`jaw_lower_fang_${fIdx + 1}`, fangGeo, matFang);
    fang.position.set(fx * 0.97, -0.018 * S, fz * 0.98);
    fang.rotation.set(-0.18, 0, fx > 0 ? 0.16 : -0.16);
    lowerJawOffset.add(fang);
  }

  // Skinned Curling Tongue anchored inside lower gullet
  const tonguePts = [
    [0, -0.025 * jawScale * S, L.jawLen * 0.18],
    [0, -0.005 * jawScale * S, L.jawLen * 0.46],
    [0, 0.012 * jawScale * S, L.jawLen * 0.74],
    [0, -0.018 * jawScale * S, L.jawLen * 0.96],
    [0, 0.018 * jawScale * S, L.jawLen * 1.08]
  ];
  makeSkinnedTube('flytrap_tongue', tonguePts, [0.036 * jawScale * S, 0.032 * jawScale * S, 0.026 * jawScale * S, 0.019 * jawScale * S, 0.010 * jawScale * S], matMawInner, {
    boneCount: 3,
    bonePrefix: 'tongue',
    parent: lowerJawOffset,
    profile: 'ribbon',
    aspect: 0.48,
    normalHint: [0, 1, 0],
    tubularSeg: 16,
    radialSeg: 8
  });

  // 4. Upper Chomping Jaw Hinge (`lid_pivot` strictly zeroed, Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', headPivot, [0, 0.012 * S, 0], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.95, 0, 0] });

  const upperJawGeo = makeLoftSurface(jawPath, upperStations, {
    tubularSeg: 16, radialSeg: 11, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const upperJawMesh = markNamedPart(makeMesh('jaw_upper_lobe', upperJawGeo, matSkin));
  lidOffset.add(upperJawMesh);
  upperJawGeo.dispose();

  const upperInnerGeo = makeSmoothBlob(L.jawW * 0.34, {
    wSeg: 12, hSeg: 8, amp: 0.04, freq: 3.0, scaleX: 1.12, scaleY: 0.30, scaleZ: 1.24, seed: 29
  });
  const upperInnerMesh = makeMesh('jaw_upper_inner_maw', upperInnerGeo, matMawInner);
  upperInnerMesh.position.set(0, 0.045 * jawScale * S, L.jawLen * 0.48);
  lidOffset.add(upperInnerMesh);
  upperInnerGeo.dispose();

  const upperLipGeo = makeTaperedTube(lipArcPts, 0.035 * jawScale * S, 22, 9);
  const upperLipMesh = markNamedPart(makeMesh('jaw_upper_lip', upperLipGeo, matLip));
  lidOffset.add(upperLipMesh);
  upperLipGeo.dispose();

  // Staggered interlocking upper fangs
  const upperFangSpecs = [
    [-L.jawW * 0.42, L.jawLen * 0.28, 0.92],
    [-L.jawW * 0.47, L.jawLen * 0.58, 1.05],
    [-L.jawW * 0.32, L.jawLen * 0.85, 1.12],
    [0.0, L.jawLen * 0.97, 1.18],
    [L.jawW * 0.32, L.jawLen * 0.85, 1.12],
    [L.jawW * 0.47, L.jawLen * 0.58, 1.05],
    [L.jawW * 0.42, L.jawLen * 0.28, 0.92]
  ];
  for (const [ufIdx, [ux, uz, uSc]] of upperFangSpecs.entries()) {
    const uFang = makeMesh(`jaw_upper_fang_${ufIdx + 1}`, fangGeo, matFang);
    uFang.position.set(ux * 0.97, 0.008 * S, uz * 0.98);
    uFang.scale.setScalar(uSc);
    uFang.rotation.set(Math.PI + 0.16, 0, ux > 0 ? -0.14 : 0.14);
    lidOffset.add(uFang);
  }
  fangGeo.dispose();

  // Raised vinyl-chibi spots & bioluminescent dorsal warts on upper lobe (Top-Down & Back-3/4 Detail)
  const spotGeo = makeSmoothBlob(0.036 * jawScale * S, {
    wSeg: 10, hSeg: 7, amp: 0.04, freq: 2.0, scaleX: 1.15, scaleY: 0.42, scaleZ: 1.15, seed: 61
  });
  const spotSpecs = [
    [-0.10, 0.215, 0.42, 1.15, false],
    [0.12, 0.205, 0.50, 0.95, true],
    [-0.04, 0.228, 0.68, 0.85, true],
    [0.15, 0.165, 0.74, 0.78, false],
    [-0.16, 0.155, 0.62, 0.88, false],
    [0.03, 0.205, 0.26, 0.92, false]
  ];
  for (const [spIdx, [sx, sy, szFrac, spSc, isGlow]] of spotSpecs.entries()) {
    const sp = makeMesh(`crown_spot_${spIdx + 1}`, spotGeo, isGlow ? matLure : matLip, !isGlow);
    sp.position.set(sx * jawScale * S, sy * jawScale * S, L.jawLen * szFrac);
    sp.scale.setScalar(spSc);
    sp.rotation.set(0.22 * (szFrac - 0.5), 0, -sx * 2.2);
    lidOffset.add(sp);
  }
  spotGeo.dispose();

  // Bioluminescent Nectar Lure dangling inside the upper palate (High-Contrast Focal Affordance)
  const lureStalkGeo = makeTaperedTube([
    [0, 0.075 * jawScale * S, L.jawLen * 0.56],
    [0, 0.035 * jawScale * S, L.jawLen * 0.66],
    [0, -0.012 * jawScale * S, L.jawLen * 0.70]
  ], [0.011 * S, 0.008 * S, 0.006 * S], 10, 6);
  const lureStalk = makeMesh('maw_lure_stamen', lureStalkGeo, matLeaf);
  lidOffset.add(lureStalk);
  lureStalkGeo.dispose();

  const rLure = 0.032 * jawScale * S;
  const lureOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rLure, 1)));
  const lureOrb = markNamedPart(makeMesh('maw_lure_orb', lureOrbGeo, matLure, false));
  lureOrb.position.set(0, -0.020 * jawScale * S, L.jawLen * 0.70);
  lidOffset.add(lureOrb);
  lureOrbGeo.dispose();

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', headPivot, [0, 0.02 * S, L.jawLen * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'vfx_breath', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.jawH * 0.96, L.jawLen * 0.48], [0, 0, 0], {
    accepts: ['hat', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rPotTop * 0.52, L.soilY + 0.03 * S, L.rPotTop * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([potMesh, soilMesh], {
    name: 'col_planter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([calyxBulb, lowerJawMesh, upperJawMesh], {
    name: 'col_flytrap_head',
    type: 'sphere',
    parentNode: headPivot,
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