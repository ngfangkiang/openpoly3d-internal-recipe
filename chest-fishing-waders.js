// Asset: chest_fishing_waders | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy riverside chest-high fishing waders with cleated rubber boots, H-back suspenders,
// articulated front waterproof tackle pocket flap, optional wading belt gear, and cedar drying deck.

export const meta = {
  id: 'chest_fishing_waders',
  name: 'Chest Fishing Waders',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_pocket', 'fishing_gear', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'waders', 'boots', 'outdoor', 'river', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Inside front chest waterproof pocket for fly box or small lure pickups',
    slot_2: 'Rear H-back brass D-ring anchor for hanging a wooden landing net or tool',
    top_stack: 'Top collar center anchor for status icons or hanging rack hooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_olive',
      options: ['moss_olive', 'river_tan', 'deep_navy']
    },
    bibHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    hasWadingBelt: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDryingDeck: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Moss River Waders',
      values: { colorway: 'moss_olive', bibHeight: 1.0, hasWadingBelt: true, hasDryingDeck: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Stream Waders',
      values: { colorway: 'river_tan', bibHeight: 0.85, hasWadingBelt: false, hasDryingDeck: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Expedition Deep Waders',
      values: { colorway: 'deep_navy', bibHeight: 1.15, hasWadingBelt: true, hasDryingDeck: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Angler Lantern',
      values: { colorway: 'deep_navy', bibHeight: 1.05, hasWadingBelt: true, hasDryingDeck: false, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tan Dock Drying Pair',
      values: { colorway: 'river_tan', bibHeight: 0.95, hasWadingBelt: false, hasDryingDeck: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_tackle_box',
    'bamboo_fishing_rod',
    'wicker_fish_creel',
    'wooden_landing_net'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_olive', 'river_tan', 'deep_navy'], 'moss_olive');
  const bibHeight = clamp(options.bibHeight, 0.85, 1.15, 1.0);
  const hasWadingBelt = options.hasWadingBelt !== undefined ? Boolean(options.hasWadingBelt) : true;
  const hasDryingDeck = options.hasDryingDeck !== undefined ? Boolean(options.hasDryingDeck) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, bibHeight, hasWadingBelt, hasDryingDeck, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    moss_olive: { wader: '#4A6B4E', boot: '#2D3439', strap: '#7A5434', brass: '#D4A24C', lure: '#E05A47', glow: '#FF9E2C' },
    river_tan:  { wader: '#A88E68', boot: '#4A3A2B', strap: '#5C4028', brass: '#D9A74A', lure: '#3B8C5A', glow: '#FFB74D' },
    deep_navy:  { wader: '#344C66', boot: '#252B33', strap: '#8C4E32', brass: '#C9A252', lure: '#F2B83B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_olive;

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const deckH = hasDryingDeck ? 0.050 * S : 0;
  const baseY = deckH;
  const soleH = 0.040 * S;
  const bootW = 0.148 * S;
  const bootD = 0.285 * S;
  const bootToeZ = 0.052 * S;
  const bootShaftH = 0.215 * S;
  const legHalfX = 0.132 * S;
  const legBotY = baseY + soleH + 0.048 * S + bootShaftH;
  const kneeY = legBotY + 0.175 * S;
  const crotchY = legBotY + 0.345 * S;
  const waistY = crotchY + 0.195 * S;
  const bibTopY = waistY + 0.315 * S * bibHeight;
  const hipRx = 0.225 * S;
  const hipRz = 0.132 * S;
  const waistRx = 0.205 * S;
  const waistRz = 0.122 * S;
  const chestRx = 0.218 * S;
  const chestRz = 0.126 * S;
  const pocketW = 0.235 * S;
  const pocketH = 0.138 * S;
  const pocketD = 0.044 * S;
  const pocketCenterY = bibTopY - 0.145 * S;
  const pocketFrontZ = chestRz + pocketD * 0.5 + 0.008 * S;

  const L = strictLayout({
    S, deckH, baseY, soleH, bootW, bootD, bootToeZ, bootShaftH,
    legHalfX, legBotY, kneeY, crotchY, waistY, bibTopY,
    hipRx, hipRz, waistRx, waistRz, chestRx, chestRz,
    pocketW, pocketH, pocketD, pocketCenterY, pocketFrontZ
  });

  const makeSuperEllipse = (rx, rz, segs = 16, exp = 2.4) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / exp) * rx;
      const pz = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / exp) * rz;
      pts.push([px, pz]);
    }
    return pts;
  };

  const matWader = makeMat('mat_wader_fabric', 'primary_surface', {
    color: pal.wader, roughness: 0.74, metalness: 0.03,
    microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matBoot = makeMat('mat_wader_boot', 'secondary_trim', {
    color: pal.boot, roughness: 0.56, metalness: 0.05, microKind: 'rubber'
  });
  const matSole = makeMat('mat_wader_sole', 'stone_mineral', {
    color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_wader_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microKind: 'leather'
  });
  const matLiner = makeMat('mat_wader_liner', 'cloth_accent', {
    color: '#252930', roughness: 0.90, metalness: 0.0
  });
  const matWood = makeMat('mat_wader_wood', 'wood_natural', {
    color: '#9C6B3F', roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_wader_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLure = makeMat('mat_wader_lure', 'secondary_trim', {
    color: pal.lure, roughness: 0.34, metalness: 0.12
  });
  const matGlass = makeMat('mat_wader_glass', 'glass_clear', {
    color: '#DCEFF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_wader_glow', 'emissive_core', {
    color: pal.glow, roughness: 0.14, metalness: 0.10,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_olive;
    if (matByName.mat_wader_fabric) matByName.mat_wader_fabric.color.set(p.wader);
    if (matByName.mat_wader_boot) matByName.mat_wader_boot.color.set(p.boot);
    if (matByName.mat_wader_strap) matByName.mat_wader_strap.color.set(p.strap);
    if (matByName.mat_wader_brass) matByName.mat_wader_brass.color.set(p.brass);
    if (matByName.mat_wader_lure) matByName.mat_wader_lure.color.set(p.lure);
    if (matByName.mat_wader_glow) {
      matByName.mat_wader_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_wader_glow, p.glow, 0.18);
      setNightEmissive(matByName.mat_wader_glow, p.glow, 1.45);
    }
  });

  if (hasDryingDeck) {
    const deckGroup = markNamedPart(makeGroup('cedar_drying_deck'));
    const runnerGeo = makeRoundedBox(0.56 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5);
    for (const [rIdx, rz] of [[-0.145 * S], [0.145 * S]].map((v, i) => [i + 1, v[0]])) {
      const runner = makeMesh(`deck_runner_${rIdx}`, runnerGeo, matWood);
      runner.position.set(0, 0.011 * S, rz);
      deckGroup.add(runner);
    }
    runnerGeo.dispose();

    const slatGeo = makeRoundedBox(0.60 * S, 0.028 * S, 0.072 * S, 0.007 * S, 2, 2.5);
    const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.008 * S, 6);
    for (let i = 0; i < 5; i++) {
      const sz = (-0.175 + i * 0.0875) * S;
      const slat = makeMesh(`deck_slat_${i + 1}`, slatGeo, matWood);
      slat.position.set(0, 0.036 * S, sz);
      slat.rotation.y = (rand() - 0.5) * 0.014;
      deckGroup.add(slat);
      if (i === 0 || i === 4) {
        for (const sx of [-1, 1]) {
          const bolt = makeMesh(`deck_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
          bolt.position.set(sx * 0.255 * S, 0.052 * S, sz);
          deckGroup.add(bolt);
        }
      }
    }
    slatGeo.dispose();
    boltGeo.dispose();
    animGroup.add(deckGroup);
  }

  const soleGeo = makeRoundedBox(L.bootW, L.soleH, L.bootD, 0.014 * S, 2, 2.4);
  const foxingGeo = makeRoundedBox(L.bootW * 0.96, 0.036 * S, L.bootD * 0.94, 0.014 * S, 2, 2.4);
  const vampGeo = makeRoundedBox(L.bootW * 0.88, 0.098 * S, L.bootD * 0.84, 0.036 * S, 2, 2.3);
  const toeCapGeo = makeRoundedBox(L.bootW * 0.78, 0.068 * S, 0.092 * S, 0.028 * S, 2, 2.3);
  const heelSpurGeo = makeRoundedBox(0.034 * S, 0.028 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  const shaftGeo = makeLatheProfile([
    [0, 0],
    [0.060 * S, 0.004 * S],
    [0.057 * S, L.bootShaftH * 0.28],
    [0.064 * S, L.bootShaftH * 0.65],
    [0.072 * S, L.bootShaftH * 0.96],
    [0.066 * S, L.bootShaftH],
    [0, L.bootShaftH]
  ], 18);
  const weltGeo = new THREE.TorusGeometry(0.073 * S, 0.011 * S, 8, 18);
  const kneePadGeo = makeCurvedPatch(0.118 * S, 0.148 * S, 0.016 * S, 0.34, 0.14, { segX: 8, segY: 8, oval: 0.65 });
  const kneeRibGeo = makeRoundedBox(0.088 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.5);

  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const bootGrp = markNamedPart(makeGroup(`wader_boot_${side}`));
    bootGrp.position.set(sx * L.legHalfX, L.baseY - (hasDryingDeck ? 0.003 * S : 0), 0);
    bootGrp.rotation.y = sx * 0.105;

    const sole = makeMesh(`boot_sole_${side}`, soleGeo, matSole);
    sole.position.set(0, L.soleH * 0.5, L.bootToeZ);
    const foxing = makeMesh(`boot_foxing_${side}`, foxingGeo, matSole);
    foxing.position.set(0, L.soleH + 0.010 * S, L.bootToeZ);
    const vamp = makeMesh(`boot_vamp_${side}`, vampGeo, matBoot);
    vamp.position.set(0, L.soleH + 0.050 * S, L.bootToeZ + 0.005 * S);
    const toeCap = makeMesh(`boot_toe_cap_${side}`, toeCapGeo, matSole);
    toeCap.position.set(0, L.soleH + 0.044 * S, L.bootToeZ + L.bootD * 0.31);
    const heelSpur = makeMesh(`boot_heel_spur_${side}`, heelSpurGeo, matSole);
    heelSpur.position.set(0, L.soleH + 0.032 * S, L.bootToeZ - L.bootD * 0.47);
    const shaft = makeMesh(`boot_shaft_${side}`, shaftGeo, matBoot);
    shaft.position.set(0, L.soleH + 0.068 * S, -0.018 * S);
    const welt = makeMesh(`boot_weld_ring_${side}`, weltGeo, matStrap);
    welt.rotation.x = Math.PI * 0.5;
    welt.position.set(0, L.soleH + 0.068 * S + L.bootShaftH - 0.006 * S, -0.018 * S);

    bootGrp.add(sole, foxing, vamp, toeCap, heelSpur, shaft, welt);
    animGroup.add(bootGrp);

    const legGeo = makeLoftSurface([
      [sx * L.legHalfX, L.legBotY - 0.016 * S, -0.018 * S],
      [sx * (L.legHalfX - 0.006 * S), L.kneeY, -0.004 * S],
      [sx * (L.legHalfX - 0.018 * S), L.crotchY + 0.045 * S, -0.010 * S]
    ], [
      { t: 0.0, profile: 'circle', scaleX: 0.074 * S, scaleY: 0.080 * S },
      { t: 0.5, profile: 'circle', scaleX: 0.086 * S, scaleY: 0.092 * S },
      { t: 1.0, profile: 'circle', scaleX: 0.098 * S, scaleY: 0.104 * S }
    ], { tubularSeg: 14, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    animGroup.add(markNamedPart(makeMesh(`wader_leg_${side}`, legGeo, matWader)));
    legGeo.dispose();

    const seamPts = [
      [sx * (L.legHalfX + 0.072 * S), L.legBotY + 0.01 * S, -0.016 * S],
      [sx * (L.legHalfX + 0.079 * S), L.kneeY, -0.004 * S],
      [sx * (L.legHalfX + 0.076 * S), L.crotchY + 0.025 * S, -0.010 * S]
    ];
    const seamGeo = makeTaperedTube(seamPts, [0.009 * S, 0.009 * S], 10, 6);
    animGroup.add(makeMesh(`wader_leg_seam_${side}`, seamGeo, matStrap));
    seamGeo.dispose();

    const kneePad = makeMesh(`wader_knee_pad_${side}`, kneePadGeo, matBoot);
    kneePad.position.set(sx * (L.legHalfX - 0.006 * S), L.kneeY, 0.080 * S);
    kneePad.rotation.y = sx * 0.09;
    animGroup.add(kneePad);

    for (const [krIdx, dy] of [[1, 0.028 * S], [2, -0.028 * S]]) {
      const rib = makeMesh(`wader_knee_rib_${side}_${krIdx}`, kneeRibGeo, matStrap);
      rib.position.set(sx * (L.legHalfX - 0.006 * S), L.kneeY + dy, 0.091 * S);
      rib.rotation.y = sx * 0.09;
      animGroup.add(rib);
    }
  }
  soleGeo.dispose(); foxingGeo.dispose(); vampGeo.dispose(); toeCapGeo.dispose();
  heelSpurGeo.dispose(); shaftGeo.dispose(); weltGeo.dispose();
  kneePadGeo.dispose(); kneeRibGeo.dispose();

  const torsoGeo = makeLoftSurface([
    [0, L.crotchY - 0.024 * S, -0.008 * S],
    [0, L.crotchY + 0.065 * S, -0.006 * S],
    [0, L.waistY, -0.004 * S],
    [0, L.bibTopY, -0.002 * S]
  ], [
    { t: 0.0, profile: makeSuperEllipse(L.hipRx * 0.90, L.hipRz * 0.92, 18, 2.3), scale: 1 },
    { t: 0.25, profile: makeSuperEllipse(L.hipRx, L.hipRz, 18, 2.4), scale: 1 },
    { t: 0.55, profile: makeSuperEllipse(L.waistRx, L.waistRz, 18, 2.4), scale: 1 },
    { t: 1.0, profile: makeSuperEllipse(L.chestRx, L.chestRz, 18, 2.5), scale: 1 }
  ], { tubularSeg: 18, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
  const torsoMesh = markNamedPart(makeMesh('wader_chest_bib', torsoGeo, matWader));
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const rimPts = makeSuperEllipse(L.chestRx * 0.98, L.chestRz * 0.98, 20, 2.5).map(([px, pz]) => [px, L.bibTopY, pz - 0.002 * S]);
  const rimGeo = makeTaperedTube(rimPts, [0.017 * S, 0.017 * S], 24, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('wader_top_collar_rim', rimGeo, matStrap)));
  rimGeo.dispose();

  const innerCapGeo = makeLoftSurface([
    [0, L.bibTopY - 0.045 * S, -0.002 * S],
    [0, L.bibTopY - 0.006 * S, -0.002 * S]
  ], [
    { t: 0.0, profile: makeSuperEllipse(L.chestRx * 0.80, L.chestRz * 0.80, 16, 2.4), scale: 1 },
    { t: 1.0, profile: makeSuperEllipse(L.chestRx * 0.86, L.chestRz * 0.86, 16, 2.4), scale: 1 }
  ], { tubularSeg: 4, radialSeg: 16, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
  animGroup.add(makeMesh('wader_inner_lining', innerCapGeo, matLiner));
  innerCapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.024 * S, 0.008 * S, 2, 2.6));
  const buckleTabGeo = makeRoundedBox(0.062 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5);
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 14);
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const side of ['l', 'r']) {
    const sx = side === 'l' ? 1 : -1;
    const strapPts = [
      [sx * 0.122 * S, L.bibTopY - 0.032 * S, L.chestRz * 0.90],
      [sx * 0.130 * S, L.bibTopY + 0.075 * S, L.chestRz * 0.72],
      [sx * 0.138 * S, L.bibTopY + 0.158 * S, 0.0],
      [sx * 0.120 * S, L.bibTopY + 0.088 * S, -L.chestRz * 0.78],
      [sx * 0.098 * S, L.bibTopY - 0.030 * S, -L.chestRz * 0.92]
    ];
    const strapGeo = makeTaperedTube(strapPts, [0.024 * S, 0.024 * S], 22, 8, {
      profile: 'strap', aspect: 0.28, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh(`suspender_strap_${side}`, strapGeo, matStrap)));
    strapGeo.dispose();

    const buckle = makeMesh(`suspender_buckle_${side}`, buckleGeo, matBoot);
    buckle.position.set(sx * 0.122 * S, L.bibTopY - 0.012 * S, L.chestRz * 0.96);
    const bTab = makeMesh(`suspender_buckle_tab_${side}`, buckleTabGeo, matBrass);
    bTab.position.set(sx * 0.122 * S, L.bibTopY - 0.012 * S, L.chestRz * 0.96 + 0.006 * S);
    const chestRing = makeMesh(`chest_d_ring_${side}`, dRingGeo, matBrass);
    chestRing.position.set(sx * 0.122 * S, L.bibTopY - 0.068 * S, L.chestRz * 0.98);
    animGroup.add(buckle, bTab, chestRing);
  }
  buckleGeo.dispose(); buckleTabGeo.dispose();

  const yokePatchGeo = makeRoundedBox(0.215 * S, 0.095 * S, 0.022 * S, 0.010 * S, 2, 2.5);
  const yokePatch = markNamedPart(makeMesh('rear_hback_yoke', yokePatchGeo, matStrap));
  yokePatch.position.set(0, L.bibTopY + 0.068 * S, -L.chestRz * 0.84);
  animGroup.add(yokePatch);
  yokePatchGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const yr = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      yr.position.set(sx * 0.078 * S, L.bibTopY + 0.068 * S + sy * 0.026 * S, -L.chestRz * 0.84 - 0.011 * S);
      animGroup.add(yr);
    }
  }
  const rearNetRing = markNamedPart(makeMesh('rear_net_d_ring', dRingGeo, matBrass));
  rearNetRing.position.set(0, L.bibTopY + 0.005 * S, -L.chestRz * 0.92);
  animGroup.add(rearNetRing);
  dRingGeo.dispose();

  const muffGeo = makeRoundedBox(L.pocketW + 0.048 * S, 0.105 * S, 0.040 * S, 0.018 * S, 2, 2.4);
  const muff = markNamedPart(makeMesh('handwarmer_muff', muffGeo, matLiner));
  muff.position.set(0, L.pocketCenterY - 0.028 * S, L.chestRz + 0.006 * S);
  animGroup.add(muff);
  muffGeo.dispose();

  const pocketGeo = makeRecessedPanel(L.pocketW, L.pocketH, L.pocketD, 0.022 * S, L.pocketD * 0.72, 0.008 * S, { face: '+z' });
  const pocketMesh = markNamedPart(makeMesh('chest_tackle_pocket', pocketGeo, matWader));
  pocketMesh.position.set(0, L.pocketCenterY, L.chestRz + L.pocketD * 0.5 - 0.004 * S);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const flyBoxGeo = makeRoundedBox(0.115 * S, 0.078 * S, 0.024 * S, 0.008 * S, 2, 2.5);
  const flyBox = makeMesh('inner_fly_box', flyBoxGeo, matLure);
  flyBox.position.set(-0.022 * S, L.pocketCenterY - 0.008 * S, L.chestRz + 0.018 * S);
  flyBox.rotation.z = 0.08;
  const lureBead = makeMesh('inner_fly_lure', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0))), matBrass);
  lureBead.position.set(0.056 * S, L.pocketCenterY + 0.010 * S, L.chestRz + 0.022 * S);
  animGroup.add(flyBox, lureBead);
  flyBoxGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('pocket_flap_pivot', animGroup, [0, L.pocketCenterY + L.pocketH * 0.48, L.pocketFrontZ], {
    role: 'pocket_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'pocket_flap_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const flapGeo = makeRoundedBox(L.pocketW + 0.016 * S, 0.076 * S, 0.018 * S, 0.007 * S, 2, 2.5);
  const flapMesh = markNamedPart(makeMesh('chest_pocket_flap', flapGeo, matStrap));
  flapMesh.position.set(0, -0.032 * S, 0.006 * S);
  const snapBtn = makeMesh('pocket_flap_snap', rivetGeo, matBrass);
  snapBtn.position.set(0, -0.056 * S, 0.017 * S);
  flapOffset.add(flapMesh, snapBtn);
  flapGeo.dispose();

  const matPatchDecal = makeCanvasDecal('mat_wader_brand_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E7CE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, h * 0.36, 38, 16, 0, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 + 32, h * 0.36);
    ctx2d.lineTo(w * 0.5 + 54, h * 0.22);
    ctx2d.lineTo(w * 0.5 + 54, h * 0.50);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3A281A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RIVER CO.', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.65, metalness: 0.05 });

  mountSurfaceDecal('chest_brand_patch', flapMesh, matPatchDecal, [0.105 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: flapOffset
  });

  if (hasWadingBelt) {
    const beltPts = makeSuperEllipse(L.waistRx + 0.014 * S, L.waistRz + 0.014 * S, 22, 2.4).map(([px, pz]) => [px, L.waistY, pz - 0.004 * S]);
    const beltGeo = makeTaperedTube(beltPts, [0.022 * S, 0.022 * S], 28, 8, { closed: true, profile: 'strap', aspect: 0.42 });
    animGroup.add(markNamedPart(makeMesh('wading_belt', beltGeo, matStrap)));
    beltGeo.dispose();

    const beltBuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.062 * S, 0.026 * S, 0.008 * S, 2, 2.6));
    const beltBuckle = markNamedPart(makeMesh('wading_belt_buckle', beltBuckleGeo, matBrass));
    beltBuckle.position.set(0, L.waistY, L.waistRz + 0.018 * S);
    animGroup.add(beltBuckle);
    beltBuckleGeo.dispose();

    const loopGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.022 * S, 0.006 * S, 1, 2.5);
    for (const [lIdx, lx, lz] of [
      [1, 0.135 * S, L.waistRz * 0.88],
      [2, -0.135 * S, L.waistRz * 0.88],
      [3, 0.135 * S, -L.waistRz * 0.90],
      [4, -0.135 * S, -L.waistRz * 0.90]
    ]) {
      const bLoop = makeMesh(`belt_loop_${lIdx}`, loopGeo, matWader);
      bLoop.position.set(lx, L.waistY, lz);
      animGroup.add(bLoop);
    }
    loopGeo.dispose();

    const lanternGrp = markNamedPart(makeGroup('hip_stream_lantern'));
    lanternGrp.position.set(L.waistRx + 0.036 * S, L.waistY - 0.068 * S, 0.018 * S);
    lanternGrp.rotation.z = 0.09;
    const lCapGeo = makeLatheProfile([
      [0, 0], [0.034 * S, 0], [0.030 * S, 0.022 * S], [0.016 * S, 0.034 * S], [0, 0.036 * S]
    ], 12);
    const lTop = makeMesh('lantern_cap_top', lCapGeo, matBrass);
    lTop.position.set(0, 0.030 * S, 0);
    const lBase = makeMesh('lantern_cap_bot', makeRoundedBox(0.064 * S, 0.022 * S, 0.064 * S, 0.009 * S, 1, 2.5), matBrass);
    lBase.position.set(0, -0.044 * S, 0);
    const lGlass = makeMesh('lantern_glass_globe', new THREE.CylinderGeometry(0.029 * S, 0.029 * S, 0.068 * S, 12), matGlass, false);
    lGlass.position.set(0, -0.004 * S, 0);
    const lCore = makeMesh('lantern_glow_core', makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)), matGlow, false);
    lCore.position.set(0, -0.004 * S, 0);
    const lClip = makeMesh('lantern_belt_clip', makeRoundedBox(0.018 * S, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.5), matBrass);
    lClip.position.set(-0.016 * S, 0.062 * S, 0);
    lanternGrp.add(lTop, lBase, lGlass, lCore, lClip);
    lCapGeo.dispose();
    animGroup.add(lanternGrp);

    const holsterGrp = markNamedPart(makeGroup('hip_plier_holster'));
    holsterGrp.position.set(-(L.waistRx + 0.030 * S), L.waistY - 0.055 * S, 0.016 * S);
    holsterGrp.rotation.z = -0.08;
    const sheath = makeMesh('holster_sheath', makeRoundedBox(0.046 * S, 0.118 * S, 0.056 * S, 0.012 * S, 2, 2.5), matStrap);
    const handleL = makeMesh('plier_handle_l', makeRoundedBox(0.018 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.5), matWood);
    handleL.position.set(0, 0.072 * S, 0.012 * S);
    handleL.rotation.x = 0.18;
    const handleR = makeMesh('plier_handle_r', makeRoundedBox(0.018 * S, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.5), matWood);
    handleR.position.set(0, 0.072 * S, -0.012 * S);
    handleR.rotation.x = -0.18;
    const hRivet = makeMesh('holster_rivet', rivetGeo, matBrass);
    hRivet.position.set(-0.024 * S, 0.028 * S, 0);
    holsterGrp.add(sheath, handleL, handleR, hRivet);
    animGroup.add(holsterGrp);
  }
  rivetGeo.dispose();

  addSocket('slot_1', animGroup, [0, L.pocketCenterY, L.chestRz + 0.020 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.bibTopY + 0.005 * S, -L.chestRz * 0.94], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.bibTopY + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_waders_body',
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