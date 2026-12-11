// Asset: gothic_banner_flag | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (hybrid skinned cloth banner)

export const meta = {
  id: 'gothic_banner_flag',
  name: 'Gothic Banner Flag',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_signifier', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['gothic', 'banner', 'flag', 'dungeon', 'medieval', 'heraldry', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top spire finial anchor for attaching status VFX or perched familiars',
    wall_mount: 'Rear mast bracket anchor for hanging secondary shields or torches'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cathedral',
      options: ['crimson_cathedral', 'obsidian_order', 'royal_vespers']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bannerHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.85,
      min: 2.2,
      max: 3.6,
      step: 0.1
    },
    bannerStyle: {
      type: 'select',
      group: 'structure',
      default: 'swallowtail',
      options: ['swallowtail', 'pointed_pennant', 'tattered_war']
    },
    hasSideLanterns: {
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
      label: 'Crimson Cathedral Standard',
      values: { colorway: 'crimson_cathedral', accentColor: '', bannerHeight: 2.85, bannerStyle: 'swallowtail', hasSideLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Crypt Pennant',
      values: { colorway: 'obsidian_order', accentColor: '', bannerHeight: 2.2, bannerStyle: 'pointed_pennant', hasSideLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Vespers Banner',
      values: { colorway: 'royal_vespers', accentColor: '', bannerHeight: 3.6, bannerStyle: 'swallowtail', hasSideLanterns: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Vigil War Banner (Night)',
      values: { colorway: 'obsidian_order', accentColor: '#FF9E2C', bannerHeight: 2.95, bannerStyle: 'tattered_war', hasSideLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tattered War Standard',
      values: { colorway: 'royal_vespers', accentColor: '#00E5FF', bannerHeight: 2.6, bannerStyle: 'tattered_war', hasSideLanterns: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'cathedral_stone_brazier',
    'wrought_iron_candlestand',
    'medieval_heraldic_shield'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cathedral', 'obsidian_order', 'royal_vespers'], 'crimson_cathedral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.2, 3.6, 2.85);
  const bannerStyle = pick(options.bannerStyle, ['swallowtail', 'pointed_pennant', 'tattered_war'], 'swallowtail');
  const hasSideLanterns = options.hasSideLanterns !== undefined ? Boolean(options.hasSideLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerStyle, hasSideLanterns, nightMode, scale: scaleVal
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
    crimson_cathedral: {
      cloth: '#8E1E2D',
      clothTrim: '#D4A24C',
      stone: '#6B717D',
      iron: '#343A44',
      brass: '#D4A24C',
      glass: '#FFE6B8',
      glow: '#FF9E2C'
    },
    obsidian_order: {
      cloth: '#2E2A38',
      clothTrim: '#B8C4D0',
      stone: '#525864',
      iron: '#282D35',
      brass: '#9AA8B8',
      glass: '#BCEEFF',
      glow: '#00E5FF'
    },
    royal_vespers: {
      cloth: '#3A2666',
      clothTrim: '#E2B454',
      stone: '#737985',
      iron: '#373C47',
      brass: '#DFB04E',
      glass: '#F4D8FF',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cathedral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bannerHeight * S;
  const baseTier1H = 0.14 * S;
  const baseTier2H = 0.12 * S;
  const collarH = 0.16 * S;
  const plinthTopY = baseTier1H + baseTier2H;
  const rPlinthBot = 0.36 * S;
  const rPlinthMid = 0.25 * S;
  const rCollar = 0.105 * S;
  const rMast = 0.036 * S;
  const mastTopY = totalH - 0.34 * S;
  const finialTopY = totalH;
  const crossbarY = mastTopY - 0.12 * S;
  const crossbarW = (hasSideLanterns ? 1.18 : 0.94) * S;
  const bannerZ = 0.072 * S;
  const clothW = 0.68 * S;
  const clothH = Math.min(totalH * 0.56, (crossbarY - plinthTopY - 0.36 * S));
  const mastMidY = plinthTopY + (crossbarY - plinthTopY) * 0.48;
  const rLantern = 0.088 * S;
  const lanternH = 0.22 * S;
  const lanternHangDrop = 0.16 * S;

  const L = strictLayout({
    S, totalH, baseTier1H, baseTier2H, collarH, plinthTopY,
    rPlinthBot, rPlinthMid, rCollar, rMast,
    mastTopY, finialTopY, crossbarY, crossbarW, bannerZ,
    clothW, clothH, mastMidY, rLantern, lanternH, lanternHangDrop
  });

  const matStone = makeMat('mat_gothic_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide,
    weathering: 'subtle'
  });
  const matClothTrim = makeMat('mat_banner_trim', 'secondary_trim', {
    color: pal.clothTrim,
    roughness: 0.68,
    metalness: 0.08,
    microTexture: true,
    microKind: 'cloth',
    side: THREE.DoubleSide
  });
  const matIron = makeMat('mat_wrought_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_gothic_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_gothic_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.75 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cathedral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gothic_stone) matByName.mat_gothic_stone.color.set(p.stone);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_trim) matByName.mat_banner_trim.color.set(p.clothTrim);
    if (matByName.mat_wrought_iron) matByName.mat_wrought_iron.color.set(p.iron);
    if (matByName.mat_gothic_brass) matByName.mat_gothic_brass.color.set(p.brass);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_gothic_glow) {
      matByName.mat_gothic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gothic_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gothic_glow, gHex, 1.75);
    }
  });

  // 1. Stepped Octagonal Gothic Stone Plinth & Iron Buttresses
  const plinthGroup = markNamedPart(makeGroup('banner_plinth_group'));
  animGroup.add(plinthGroup);

  const tier1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.baseTier1H * 0.62],
    [L.rPlinthBot * 0.88, L.baseTier1H],
    [0, L.baseTier1H]
  ], 8)));
  const tier1Mesh = markNamedPart(makeMesh('plinth_tier_lower', tier1Geo, matStone));
  tier1Mesh.rotation.y = Math.PI / 8;
  plinthGroup.add(tier1Mesh);
  tier1Geo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.baseTier1H - 0.012 * S],
    [L.rPlinthMid, L.baseTier1H - 0.012 * S],
    [L.rPlinthMid * 0.96, L.plinthTopY - 0.025 * S],
    [L.rPlinthMid * 0.82, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const tier2Mesh = markNamedPart(makeMesh('plinth_tier_upper', tier2Geo, matStone));
  tier2Mesh.rotation.y = Math.PI / 8;
  plinthGroup.add(tier2Mesh);
  tier2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.015 * S],
    [L.rCollar * 1.18, L.plinthTopY - 0.015 * S],
    [L.rCollar * 1.12, L.plinthTopY + 0.035 * S],
    [L.rCollar * 0.92, L.plinthTopY + L.collarH * 0.55],
    [L.rCollar * 1.04, L.plinthTopY + L.collarH * 0.82],
    [L.rMast * 1.45, L.plinthTopY + L.collarH],
    [0, L.plinthTopY + L.collarH]
  ], 8));
  const collarMesh = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  plinthGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const buttressGeo = bakeConvexEdgeHighlight(makeTaperedTube([
    [L.rPlinthBot * 0.84, L.baseTier1H * 0.45, 0],
    [L.rPlinthMid * 0.96, L.plinthTopY + 0.02 * S, 0],
    [L.rCollar * 0.86, L.plinthTopY + L.collarH * 0.72, 0]
  ], [0.024 * S, 0.019 * S, 0.016 * S], 10, 6, { profile: 'rect', capEnds: true }));

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI / 4) + i * (Math.PI / 2);
    const bMesh = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron);
    bMesh.rotation.y = ang;
    plinthGroup.add(bMesh);

    const rMesh = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rMesh.position.set(
      Math.cos(ang) * (L.rPlinthMid * 0.92),
      L.plinthTopY + 0.015 * S,
      -Math.sin(ang) * (L.rPlinthMid * 0.92)
    );
    plinthGroup.add(rMesh);
  }
  buttressGeo.dispose();

  // 2. Vertical Wrought-Iron Mast, Mid-Knops, Rear Wall Bracket & Gothic Spire Finial
  const mastGeo = makeLatheProfile([
    [0, L.plinthTopY + L.collarH - 0.03 * S],
    [L.rMast * 1.12, L.plinthTopY + L.collarH - 0.03 * S],
    [L.rMast * 1.02, L.mastMidY - 0.06 * S],
    [L.rMast * 1.48, L.mastMidY],
    [L.rMast * 0.96, L.mastMidY + 0.06 * S],
    [L.rMast * 0.92, L.crossbarY - 0.09 * S],
    [L.rMast * 1.52, L.crossbarY],
    [L.rMast * 0.94, L.crossbarY + 0.08 * S],
    [L.rMast * 0.86, L.mastTopY],
    [0, L.mastTopY]
  ], 10);
  const mastMesh = markNamedPart(makeMesh('banner_mast', mastGeo, matIron));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const knopRingGeo = new THREE.TorusGeometry(L.rMast * 1.42, 0.011 * S, 8, 12);
  for (const [idx, ky] of [[1, L.mastMidY], [2, L.crossbarY]]) {
    const ring = makeMesh(`mast_brass_ring_${idx}`, knopRingGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, ky, 0);
    animGroup.add(ring);
  }
  knopRingGeo.dispose();

  const rearBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.14 * S, 0.082 * S, 0.01 * S, 1, 2.4));
  const rearBracket = markNamedPart(makeMesh('mast_rear_bracket', rearBracketGeo, matIron));
  rearBracket.position.set(0, L.mastMidY, -L.rMast - 0.025 * S);
  animGroup.add(rearBracket);
  rearBracketGeo.dispose();

  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastTopY - 0.02 * S],
    [L.rMast * 1.45, L.mastTopY - 0.02 * S],
    [L.rMast * 1.85, L.mastTopY + 0.045 * S],
    [L.rMast * 1.10, L.mastTopY + 0.09 * S],
    [0, L.mastTopY + 0.09 * S]
  ], 8));
  const finialBase = makeMesh('finial_collar', finialBaseGeo, matBrass);
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const finialH = L.finialTopY - (L.mastTopY + 0.07 * S);
  const finialBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, finialH],
    [0.048 * S, finialH * 0.42],
    [0.095 * S, finialH * 0.30],
    [0.056 * S, finialH * 0.14],
    [0.036 * S, 0],
    [-0.036 * S, 0],
    [-0.056 * S, finialH * 0.14],
    [-0.095 * S, finialH * 0.30],
    [-0.048 * S, finialH * 0.42]
  ], 0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const finialBlade = markNamedPart(makeMesh('finial_fleur_spire', finialBladeGeo, matBrass));
  finialBlade.position.set(0, L.mastTopY + 0.07 * S, 0);
  animGroup.add(finialBlade);
  finialBladeGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const finialGem = markNamedPart(makeMesh('finial_rune_gem', finialGemGeo, matEmissive, false));
  finialGem.position.set(0, L.mastTopY + 0.07 * S + finialH * 0.32, 0.018 * S);
  animGroup.add(finialGem);
  const finialGemBack = makeMesh('finial_rune_gem_back', finialGemGeo, matEmissive, false);
  finialGemBack.position.set(0, L.mastTopY + 0.07 * S + finialH * 0.32, -0.018 * S);
  animGroup.add(finialGemBack);
  finialGemGeo.dispose();

  // 3. Crossbar, Forward Offset Yoke, Gothic Scroll Braces & Hanging Rings
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.088 * S, L.bannerZ + 0.045 * S, 0.01 * S, 1, 2.4));
  const yokeMesh = markNamedPart(makeMesh('crossbar_yoke', yokeGeo, matIron));
  yokeMesh.position.set(0, L.crossbarY, L.bannerZ * 0.5);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const crossbarHalf = L.crossbarW * 0.5;
  const crossbarGeo = makeLatheProfile([
    [0, -crossbarHalf],
    [0.016 * S, -crossbarHalf + 0.025 * S],
    [0.036 * S, -crossbarHalf + 0.065 * S],
    [0.022 * S, -crossbarHalf + 0.10 * S],
    [0.024 * S, 0],
    [0.022 * S, crossbarHalf - 0.10 * S],
    [0.036 * S, crossbarHalf - 0.065 * S],
    [0.016 * S, crossbarHalf - 0.025 * S],
    [0, crossbarHalf]
  ], 10);
  const crossbarMesh = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matIron));
  crossbarMesh.rotation.z = -Math.PI / 2;
  crossbarMesh.position.set(0, L.crossbarY, L.bannerZ);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const scrollGeo = bakeConvexEdgeHighlight(makeTaperedTube([
      [sx * 0.025 * S, L.crossbarY - 0.24 * S, 0.008 * S],
      [sx * 0.16 * S, L.crossbarY - 0.14 * S, L.bannerZ * 0.55],
      [sx * (L.clothW * 0.42), L.crossbarY - 0.012 * S, L.bannerZ]
    ], [0.016 * S, 0.013 * S, 0.014 * S], 12, 6, { profile: 'rect', capEnds: true }));
    const scrollMesh = makeMesh(`crossbar_scroll_${tag}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();

    const endRing = makeMesh(`crossbar_cap_ring_${tag}`, new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 12), matBrass);
    endRing.rotation.y = Math.PI / 2;
    endRing.position.set(sx * (crossbarHalf - 0.08 * S), L.crossbarY, L.bannerZ);
    animGroup.add(endRing);
  }

  const hangRingGeo = new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const u = i / (ringCount - 1);
    const rx = (u - 0.5) * (L.clothW * 0.86);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, hangRingGeo, matBrass);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(rx, L.crossbarY - 0.014 * S, L.bannerZ);
    animGroup.add(ring);
  }
  hangRingGeo.dispose();

  // 4. Skinned Gothic Cloth Banner + Heraldic Shield Crest + Style-Driven Lower Hem
  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.crossbarY - 0.024 * S, L.bannerZ], {
    role: 'cloth_anchor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 20] }
  }));

  const botWidthRatio = bannerStyle === 'pointed_pennant' ? 0.30 : (bannerStyle === 'tattered_war' ? 0.84 : 0.94);
  const pleatAmp = bannerStyle === 'tattered_war' ? 0.026 * S : 0.016 * S;
  const clothGeo = makeSubdividedSheet(L.clothW, L.clothH, 0.014 * S, {
    segX: 12,
    segY: 16,
    topWidthRatio: 1.0,
    bottomWidthRatio: botWidthRatio,
    curveZ: 0.042 * S,
    slopeZ: 0.016 * S,
    pleatAmp,
    pleatCount: 3,
    centered: false
  });
  const flagRig = bindAutoSkinByAxis('banner_cloth_skinned', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  clothGeo.dispose();

  for (let bi = 0; bi < flagRig.bones.length; bi++) {
    registerJoint(flagRig.bones[bi], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-22, 22], y: [-14, 14], z: [-14, 14] }
    });
  }

  // Top gold-brocade hem bar mounted on root cloth bone
  const topHemGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW + 0.018 * S, 0.048 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  const topHem = makeMesh('banner_top_hem', topHemGeo, matClothTrim);
  topHem.position.set(0, -0.02 * S, 0);
  flagRig.bones[0].add(topHem);
  topHemGeo.dispose();

  // Heraldic gothic shield crest + 512px canvas decal mounted on upper cloth bone (moves cleanly with cloth!)
  const crestHostBone = flagRig.bones[1] || flagRig.bones[0];
  const shieldW = L.clothW * 0.44;
  const shieldH = L.clothW * 0.54;
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-shieldW * 0.5, shieldH * 0.44],
    [0, shieldH * 0.52],
    [shieldW * 0.5, shieldH * 0.44],
    [shieldW * 0.44, -shieldH * 0.08],
    [0, -shieldH * 0.52],
    [-shieldW * 0.44, -shieldH * 0.08]
  ], 0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const crestMesh = markNamedPart(makeMesh('banner_heraldic_crest', crestGeo, matBrass));
  crestMesh.position.set(0, -L.clothH * 0.06, 0.022 * S);
  crestHostBone.add(crestMesh);
  crestGeo.dispose();

  const matHeraldryDecal = makeCanvasDecal('mat_banner_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.cloth,
      primaryColor: pal.brass,
      accentColor: glowHex,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.18);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.05, w * 0.84, h * 0.18);
    ctx2d.lineTo(w * 0.78, h * 0.64);
    ctx2d.lineTo(w * 0.5, h * 0.88);
    ctx2d.lineTo(w * 0.22, h * 0.64);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    roughness: 0.42,
    metalness: 0.24,
    transparent: false
  });
  mountSurfaceDecal('banner_crest_emblem', crestMesh, matHeraldryDecal, [shieldW * 0.76, shieldH * 0.76], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: crestHostBone
  });

  // Back-face heraldic reinforcement straps so back_34 looks intentional
  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.clothW * 0.74, 0.032 * S, 0.014 * S, 0.005 * S, 1, 2.2));
  const backStrap = makeMesh('banner_back_strap', backStrapGeo, matIron);
  backStrap.position.set(0, -L.clothH * 0.06, -0.014 * S);
  crestHostBone.add(backStrap);
  backStrapGeo.dispose();

  // Style-driven lower hem geometry mounted on tipBone
  const tipPos = flagRig.tipLocalPos;
  const tasselGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S, -0.012 * S],
    [0.014 * S, -0.035 * S],
    [0.028 * S, -0.105 * S],
    [0.016 * S, -0.135 * S],
    [0, -0.14 * S]
  ], 8));

  if (bannerStyle === 'swallowtail') {
    const tailGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.13 * S, 0.02 * S],
      [0.13 * S, 0.02 * S],
      [0.10 * S, -0.24 * S],
      [0, -0.34 * S],
      [-0.10 * S, -0.24 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lappet = makeMesh(`banner_swallowtail_${tag}`, tailGeo, matClothTrim);
      lappet.position.set(tipPos[0] + sx * (L.clothW * 0.27), tipPos[1] + 0.01 * S, tipPos[2]);
      flagRig.tipBone.add(lappet);

      const tassel = makeMesh(`banner_tassel_${tag}`, tasselGeo, matBrass);
      tassel.position.set(tipPos[0] + sx * (L.clothW * 0.27), tipPos[1] - 0.31 * S, tipPos[2]);
      flagRig.tipBone.add(tassel);
    }
    tailGeo.dispose();
  } else if (bannerStyle === 'pointed_pennant') {
    const tipWeightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.11 * S, 0.02 * S],
      [0.11 * S, 0.02 * S],
      [0, -0.22 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const tipWeight = makeMesh('banner_pennant_tip', tipWeightGeo, matClothTrim);
    tipWeight.position.set(tipPos[0], tipPos[1] + 0.01 * S, tipPos[2]);
    flagRig.tipBone.add(tipWeight);
    tipWeightGeo.dispose();

    const centerTassel = makeMesh('banner_tassel_center', tasselGeo, matBrass);
    centerTassel.position.set(tipPos[0], tipPos[1] - 0.19 * S, tipPos[2]);
    flagRig.tipBone.add(centerTassel);
  } else {
    const strips = [
      { x: -0.22, h: 0.28, w: 0.10, tilt: 0.06 },
      { x: -0.04, h: 0.19, w: 0.12, tilt: -0.04 },
      { x: 0.16, h: 0.32, w: 0.11, tilt: 0.05 }
    ];
    for (let si = 0; si < strips.length; si++) {
      const st = strips[si];
      const stripGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-st.w * 0.5 * S, 0.02 * S],
        [st.w * 0.5 * S, 0.02 * S],
        [st.w * 0.32 * S, -st.h * S],
        [-st.w * 0.22 * S, -st.h * 0.82 * S]
      ], 0.013 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
      const stripMesh = makeMesh(`banner_tatter_${si + 1}`, stripGeo, si === 1 ? matClothTrim : matCloth);
      stripMesh.position.set(tipPos[0] + st.x * S, tipPos[1] + 0.01 * S, tipPos[2]);
      stripMesh.rotation.z = st.tilt + (rand() - 0.5) * 0.04;
      flagRig.tipBone.add(stripMesh);
      stripGeo.dispose();
    }
  }
  tasselGeo.dispose();

  // 5. Optional Hanging Gothic Side Lanterns (structure toggle)
  if (hasSideLanterns) {
    const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, L.lanternH * 0.5 + 0.09 * S],
      [L.rLantern * 0.45, L.lanternH * 0.5 + 0.04 * S],
      [L.rLantern * 1.18, L.lanternH * 0.5],
      [L.rLantern * 0.92, L.lanternH * 0.5 - 0.025 * S],
      [0, L.lanternH * 0.5 - 0.025 * S]
    ], 6)));
    const baseLanternGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -L.lanternH * 0.5 + 0.02 * S],
      [L.rLantern * 0.95, -L.lanternH * 0.5 + 0.02 * S],
      [L.rLantern * 1.05, -L.lanternH * 0.5],
      [L.rLantern * 0.42, -L.lanternH * 0.5 - 0.045 * S],
      [0, -L.lanternH * 0.5 - 0.075 * S]
    ], 6)));
    const glassGeo = makeLatheProfile([
      [0, -L.lanternH * 0.44],
      [L.rLantern * 0.76, -L.lanternH * 0.44],
      [L.rLantern * 0.84, L.lanternH * 0.44],
      [0, L.lanternH * 0.44]
    ], 6);
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.42, 0)));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.crossbarW * 0.43);
      const ly = L.crossbarY - L.lanternHangDrop - L.lanternH * 0.5;
      const lz = L.bannerZ;

      makeStrutBetween(
        `lantern_chain_${tag}`,
        [lx, L.crossbarY, lz],
        [lx, ly + L.lanternH * 0.5 + 0.07 * S, lz],
        0.009 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );

      const lGroup = markNamedPart(makeGroup(`gothic_lantern_${tag}`));
      lGroup.position.set(lx, ly, lz);
      animGroup.add(lGroup);

      lGroup.add(makeMesh(`lantern_cap_${tag}`, capGeo, matIron));
      lGroup.add(makeMesh(`lantern_base_${tag}`, baseLanternGeo, matIron));
      lGroup.add(makeMesh(`lantern_core_${tag}`, coreGeo, matEmissive, false));
      const gMesh = makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false);
      lGroup.add(gMesh);

      for (let ci = 0; ci < 4; ci++) {
        const ca = (Math.PI / 4) + ci * (Math.PI / 2);
        const rx = Math.cos(ca) * L.rLantern * 0.86;
        const rz = Math.sin(ca) * L.rLantern * 0.86;
        makeStrutBetween(
          `lantern_rib_${tag}_${ci + 1}`,
          [rx, -L.lanternH * 0.48, rz],
          [rx, L.lanternH * 0.48, rz],
          0.007 * S,
          matIron,
          { embed: 0.01 * S, radialSeg: 6, parent: lGroup }
        );
      }
    }
    capGeo.dispose();
    baseLanternGeo.dispose();
    glassGeo.dispose();
    coreGeo.dispose();
  } else {
    const fleurCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0.065 * S],
      [0.055 * S, 0.025 * S],
      [0.095 * S, 0],
      [0.055 * S, -0.025 * S],
      [0, -0.065 * S],
      [-0.025 * S, 0]
    ], 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const cap = makeMesh(`crossbar_fleur_cap_${tag}`, fleurCapGeo, matBrass);
      cap.position.set(sx * (crossbarHalf - 0.01 * S), L.crossbarY, L.bannerZ);
      if (sx < 0) cap.rotation.y = Math.PI;
      animGroup.add(cap);
    }
    fleurCapGeo.dispose();
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.mastMidY, -L.rMast - 0.065 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'shield']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastMesh, {
    name: 'col_banner_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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