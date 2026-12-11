// Asset: medieval_heraldic_banner | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama (hybrid skinned banner cloth)
// Stepped octagonal stone plinth, turned hardwood standard, forged crossbar, swaying heraldic cloth, optional side lantern & shield.

export const meta = {
  id: 'medieval_heraldic_banner',
  name: 'Medieval Heraldic Banner',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'heraldic_signage', 'swaying_cloth', 'illuminated_lantern', 'customizable_colorway'],
  sceneTags: ['medieval', 'banner', 'heraldry', 'flag', 'castle', 'knight', 'signage', 'prop'],
  region: ['europe'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial apex for heraldic ornaments or status VFX',
    wall_mount: 'Lower front shaft bracket for mounting heraldic shields or plaques',
    slot_1: 'Side iron scroll hook for hanging lanterns or camp signifiers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_lion',
      options: ['crimson_lion', 'royal_azure', 'emerald_stag']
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
      min: 2.20,
      max: 3.60,
      step: 0.10
    },
    bannerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.62,
      max: 1.14,
      step: 0.04
    },
    hasSideLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShieldPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Royal Standard',
      values: { colorway: 'crimson_lion', accentColor: '', bannerHeight: 2.85, bannerWidth: 0.86, hasSideLantern: true, hasShieldPlaque: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Outpost Pennant',
      values: { colorway: 'emerald_stag', accentColor: '', bannerHeight: 2.20, bannerWidth: 0.62, hasSideLantern: false, hasShieldPlaque: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Tournament Standard',
      values: { colorway: 'royal_azure', accentColor: '', bannerHeight: 3.60, bannerWidth: 1.14, hasSideLantern: true, hasShieldPlaque: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Lantern Banner',
      values: { colorway: 'royal_azure', accentColor: '#FF9E2C', bannerHeight: 3.00, bannerWidth: 0.90, hasSideLantern: true, hasShieldPlaque: false, nightMode: true }
    },
    alt_silhouette: {
      label: 'Shield-Crest War Standard',
      values: { colorway: 'crimson_lion', accentColor: '#00E5FF', bannerHeight: 2.60, bannerWidth: 1.04, hasSideLantern: false, hasShieldPlaque: true, nightMode: false }
    }
  },
  relatedAssets: [
    'medieval_wall_banner',
    'castle_iron_brazier',
    'medieval_weapon_rack',
    'heraldic_wooden_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_lion', 'royal_azure', 'emerald_stag'], 'crimson_lion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bannerHeight = clamp(options.bannerHeight, 2.20, 3.60, 2.85);
  const bannerWidth = clamp(options.bannerWidth, 0.62, 1.14, 0.86);
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const hasShieldPlaque = options.hasShieldPlaque !== undefined ? Boolean(options.hasShieldPlaque) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bannerHeight, bannerWidth, hasSideLantern, hasShieldPlaque, nightMode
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
    crimson_lion: { cloth: '#B8293A', trim: '#D4A24C', wood: '#7E512E', stone: '#7A828E', iron: '#3A414A', glow: '#FF9E2C', crestBg: '#6B1722' },
    royal_azure:  { cloth: '#285BB8', trim: '#E0B454', wood: '#6B4628', stone: '#828B96', iron: '#353D48', glow: '#00E5FF', crestBg: '#193975' },
    emerald_stag: { cloth: '#2E7D4F', trim: '#C89B42', wood: '#8C5C34', stone: '#727982', iron: '#3E434A', glow: '#FF9E2C', crestBg: '#1C4D31' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_lion;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = bannerHeight / 2.85;
  const plinthStep1H = 0.14 * S;
  const plinthStep2H = 0.12 * S;
  const collarH = 0.11 * S;
  const plinthTopY = plinthStep1H + plinthStep2H;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.24 * S;
  const rPole = 0.044 * S;
  const rCrossbar = 0.028 * S;
  const crossbarY = bannerHeight - 0.38 * S;
  const poleTopY = crossbarY + 0.11 * S;
  const finialTopY = poleTopY + 0.28 * S;
  const crossbarHalfW = bannerWidth * 0.5 + 0.14 * S;
  const bannerTopY = crossbarY - 0.068 * S;
  const bannerClothH = bannerHeight * 0.46;
  const bannerZ = rPole + 0.024 * S;
  const shieldY = plinthTopY + collarH + 0.24 * S;
  const lanternArmY = crossbarY - 0.34 * S;
  const lanternX = crossbarHalfW + 0.18 * S;
  const lanternHookY = lanternArmY + 0.05 * S;
  const rLantern = 0.085 * S;

  const L = strictLayout({
    S,
    bannerHeight,
    bannerWidth,
    plinthStep1H,
    plinthStep2H,
    collarH,
    plinthTopY,
    rPlinthBot,
    rPlinthTop,
    rPole,
    rCrossbar,
    crossbarY,
    poleTopY,
    finialTopY,
    crossbarHalfW,
    bannerTopY,
    bannerClothH,
    bannerZ,
    shieldY,
    lanternArmY,
    lanternX,
    lanternHookY,
    rLantern
  });

  const matStone = makeMat('mat_banner_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_banner_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_banner_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_banner_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    side: THREE.DoubleSide
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEFF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_banner_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matHeraldryDecal = makeCanvasDecal('mat_banner_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.crestBg,
      primaryColor: pal.trim,
      accentColor: '#FFF6E5'
    });
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_lion;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_banner_stone) matByName.mat_banner_stone.color.set(p.stone);
    if (matByName.mat_banner_wood) matByName.mat_banner_wood.color.set(p.wood);
    if (matByName.mat_banner_iron) matByName.mat_banner_iron.color.set(p.iron);
    if (matByName.mat_banner_brass) matByName.mat_banner_brass.color.set(p.trim);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_banner_glow) {
      matByName.mat_banner_glow.color.set(gHex);
      setDayEmissive(matByName.mat_banner_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_banner_glow, gHex, 1.65);
    }
  });

  // 1. Primary Massing: Stepped Octagonal Stone Plinth & Iron Collar
  const plinth1Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthStep1H * 0.72],
    [L.rPlinthBot * 0.90, L.plinthStep1H],
    [0, L.plinthStep1H]
  ], 8)));
  const plinth1 = markNamedPart(makeMesh('plinth_base', plinth1Geo, matStone));
  animGroup.add(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, L.plinthStep1H - 0.012 * L.S],
    [L.rPlinthTop, L.plinthStep1H - 0.012 * L.S],
    [L.rPlinthTop * 0.94, L.plinthTopY * 0.92],
    [L.rPlinthTop * 0.82, L.plinthTopY],
    [0, L.plinthTopY]
  ], 8)));
  const plinth2 = markNamedPart(makeMesh('plinth_tier_upper', plinth2Geo, matStone));
  animGroup.add(plinth2);
  plinth2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthTopY - 0.014 * L.S],
    [L.rPole * 2.15, L.plinthTopY - 0.014 * L.S],
    [L.rPole * 2.15, L.plinthTopY + 0.024 * L.S],
    [L.rPole * 1.65, L.plinthTopY + 0.055 * L.S],
    [L.rPole * 1.55, L.plinthTopY + L.collarH],
    [0, L.plinthTopY + L.collarH]
  ], 12));
  const poleCollar = markNamedPart(makeMesh('pole_base_collar', collarGeo, matIron));
  animGroup.add(poleCollar);
  collarGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.018 * L.S, 0.01 * L.S],
    [0.14 * L.S, -0.02 * L.S],
    [0.175 * L.S, -0.075 * L.S],
    [0.135 * L.S, -0.092 * L.S],
    [0.018 * L.S, -0.075 * L.S]
  ], 0.036 * L.S, 0.006 * L.S, { axis: 'x', cornerRadius: 0.006 * L.S, bevelSegments: 1 }));
  const rivetGeo = new THREE.SphereGeometry(0.011 * L.S, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const claw = makeMesh(`plinth_buttress_${i + 1}`, clawGeo, matIron);
    claw.position.set(0, L.plinthTopY + 0.068 * L.S, 0);
    claw.rotation.y = ang;
    animGroup.add(claw);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.sin(ang) * 0.145 * L.S, L.plinthTopY + 0.012 * L.S, Math.cos(ang) * 0.145 * L.S);
    animGroup.add(rivet);
  }
  clawGeo.dispose();

  // 2. Primary Massing: Hardwood Pole, Iron Bands, Crossbar & Fleur-de-Lis Finial
  const poleGeo = makeLatheProfile([
    [0, L.plinthTopY - 0.02 * L.S],
    [L.rPole * 1.12, L.plinthTopY - 0.02 * L.S],
    [L.rPole * 1.04, L.plinthTopY + (L.poleTopY - L.plinthTopY) * 0.35],
    [L.rPole * 0.96, L.plinthTopY + (L.poleTopY - L.plinthTopY) * 0.78],
    [L.rPole * 0.88, L.poleTopY],
    [0, L.poleTopY]
  ], 14);
  const mainPole = markNamedPart(makeMesh('banner_pole', poleGeo, matWood));
  animGroup.add(mainPole);
  poleGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.024 * L.S],
    [L.rPole * 1.24, -0.024 * L.S],
    [L.rPole * 1.30, 0],
    [L.rPole * 1.24, 0.024 * L.S],
    [0, 0.024 * L.S]
  ], 12));
  for (const [bIdx, by] of [[1, L.plinthTopY + (L.crossbarY - L.plinthTopY) * 0.38], [2, L.crossbarY - 0.26 * L.S]]) {
    const band = makeMesh(`pole_iron_band_${bIdx}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (const sz of [-1, 1]) {
      const bRivet = makeMesh(`pole_band_rivet_${bIdx}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bRivet.position.set(0, by, sz * L.rPole * 1.28);
      animGroup.add(bRivet);
    }
  }
  bandGeo.dispose();

  const crossBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, 0.10 * L.S, 0.11 * L.S, 0.014 * L.S, 1, 2.5));
  const crossBracket = markNamedPart(makeMesh('crossbar_bracket', crossBracketGeo, matIron));
  crossBracket.position.set(0, L.crossbarY, 0);
  animGroup.add(crossBracket);
  crossBracketGeo.dispose();

  const crossbarGeo = makeLatheProfile([
    [0, -L.crossbarHalfW],
    [L.rCrossbar * 0.92, -L.crossbarHalfW],
    [L.rCrossbar, -L.crossbarHalfW * 0.6],
    [L.rCrossbar * 1.06, 0],
    [L.rCrossbar, L.crossbarHalfW * 0.6],
    [L.rCrossbar * 0.92, L.crossbarHalfW],
    [0, L.crossbarHalfW]
  ], 12);
  const crossbar = markNamedPart(makeMesh('banner_crossbar', crossbarGeo, matWood));
  crossbar.rotation.z = -Math.PI * 0.5;
  crossbar.position.set(0, L.crossbarY, 0);
  animGroup.add(crossbar);
  crossbarGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCrossbar * 1.42, 0],
    [L.rCrossbar * 1.55, 0.025 * L.S],
    [L.rCrossbar * 1.15, 0.065 * L.S],
    [L.rCrossbar * 0.55, 0.105 * L.S],
    [0, 0.135 * L.S]
  ], 10));
  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.016 * L.S, 0.01 * L.S],
    [0.026 * L.S, 0.032 * L.S],
    [0.015 * L.S, 0.065 * L.S],
    [0.024 * L.S, 0.125 * L.S],
    [0, 0.135 * L.S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = makeMesh(`crossbar_cap_${tag}`, endCapGeo, matBrass);
    cap.position.set(sx * (L.crossbarHalfW - 0.012 * L.S), L.crossbarY, 0);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(cap);

    makeStrutBetween(
      `crossbar_brace_${tag}`,
      [0, L.crossbarY - 0.25 * L.S, 0],
      [sx * L.crossbarHalfW * 0.44, L.crossbarY, 0],
      0.013 * L.S,
      matIron,
      { embed: 0.018 * L.S, radialSeg: 8, parent: animGroup }
    );

    const cordPts = [
      [sx * (L.crossbarHalfW - 0.045 * L.S), L.crossbarY - 0.015 * L.S, 0],
      [sx * (L.crossbarHalfW - 0.052 * L.S), L.crossbarY - 0.11 * L.S, 0.008 * L.S],
      [sx * (L.crossbarHalfW - 0.045 * L.S), L.crossbarY - 0.21 * L.S, 0.012 * L.S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.008 * L.S, 8, 6);
    animGroup.add(makeMesh(`crossbar_cord_${tag}`, cordGeo, matBrass));
    cordGeo.dispose();

    const tassel = makeMesh(`crossbar_tassel_${tag}`, tasselGeo, matBrass);
    tassel.position.set(sx * (L.crossbarHalfW - 0.045 * L.S), L.crossbarY - 0.33 * L.S, 0.012 * L.S);
    animGroup.add(tassel);
  }
  endCapGeo.dispose();
  tasselGeo.dispose();

  const finialBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleTopY - 0.018 * L.S],
    [L.rPole * 1.48, L.poleTopY - 0.018 * L.S],
    [L.rPole * 1.62, L.poleTopY + 0.025 * L.S],
    [L.rPole * 1.05, L.poleTopY + 0.068 * L.S],
    [0, L.poleTopY + 0.075 * L.S]
  ], 12));
  const finialBase = markNamedPart(makeMesh('finial_collar', finialBaseGeo, matBrass));
  animGroup.add(finialBase);
  finialBaseGeo.dispose();

  const spearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0.22 * L.S],
    [0.056 * L.S, 0.08 * L.S],
    [0.095 * L.S, 0.095 * L.S],
    [0.082 * L.S, 0.032 * L.S],
    [0.034 * L.S, 0.0],
    [-0.034 * L.S, 0.0],
    [-0.082 * L.S, 0.032 * L.S],
    [-0.095 * L.S, 0.095 * L.S],
    [-0.056 * L.S, 0.08 * L.S]
  ], 0.024 * L.S, 0.007 * L.S, { axis: 'z', cornerRadius: 0.005 * L.S, bevelSegments: 1 }));
  const finialSpear = markNamedPart(makeMesh('finial_spearhead', spearGeo, matBrass));
  finialSpear.position.set(0, L.poleTopY + 0.06 * L.S, 0);
  animGroup.add(finialSpear);
  spearGeo.dispose();

  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * L.S, 0)));
  const finialGem = markNamedPart(makeMesh('finial_crest_gem', finialGemGeo, matGlow, false));
  finialGem.position.set(0, L.poleTopY + 0.115 * L.S, 0.016 * L.S);
  animGroup.add(finialGem);
  finialGemGeo.dispose();

  // 3. Primary Massing: Skinned Swaying Heraldic Banner Cloth + Hanging Rings + Moving Crest
  const ringGeo = new THREE.TorusGeometry(0.032 * L.S, 0.009 * L.S, 8, 14);
  const ringCount = 5;
  for (let i = 0; i < ringCount; i++) {
    const t = i / (ringCount - 1);
    const rx = (t - 0.5) * (L.bannerWidth * 0.84);
    const ring = makeMesh(`banner_hang_ring_${i + 1}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(rx, L.crossbarY - 0.032 * L.S, L.bannerZ * 0.45);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const headerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerWidth + 0.02 * L.S, 0.042 * L.S, 0.028 * L.S, 0.008 * L.S, 1, 2.5));
  const headerTrim = markNamedPart(makeMesh('banner_header_trim', headerTrimGeo, matBrass));
  headerTrim.position.set(0, L.bannerTopY, L.bannerZ);
  animGroup.add(headerTrim);
  headerTrimGeo.dispose();

  const flagPivot = markNamedPart(mountPivotAtLocal('flag_pivot', animGroup, [0, L.bannerTopY, L.bannerZ], {
    role: 'cloth_chain',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-18, 22], z: [-10, 10] },
    idleMotion: { swayAmpDeg: 5, swayHz: 0.65 }
  }));

  const clothGeo = makeSubdividedSheet(L.bannerWidth, L.bannerClothH, 0.014 * L.S, {
    segX: 8,
    segY: 12,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.88,
    curveZ: 0.042 * L.S,
    slopeZ: 0.022 * L.S,
    pleatAmp: 0.014 * L.S,
    pleatCount: 2,
    centered: false
  });
  const clothRig = bindAutoSkinByAxis('banner_cloth', clothGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'y',
    invert: true,
    pinRoot: true,
    parent: flagPivot,
    shadow: true
  });
  if (clothRig && clothRig.mesh) {
    clothRig.mesh.receiveShadow = false;
    markNamedPart(clothRig.mesh);
  }
  clothGeo.dispose();

  // Heraldic Escutcheon Badge mounted on flag_2_bone (front + back) so it sways with the cloth
  const badgeHostBone = (clothRig && clothRig.bones && clothRig.bones[1]) ? clothRig.bones[1] : flagPivot;
  const badgeW = Math.min(L.bannerWidth * 0.52, 0.44 * L.S);
  const badgeH = badgeW * 1.15;
  const badgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-badgeW * 0.5, badgeH * 0.46],
    [badgeW * 0.5, badgeH * 0.46],
    [badgeW * 0.46, -badgeH * 0.14],
    [0, -badgeH * 0.54],
    [-badgeW * 0.46, -badgeH * 0.14]
  ], 0.016 * L.S, 0.005 * L.S, { axis: 'z', cornerRadius: 0.012 * L.S, bevelSegments: 1 }));
  const bannerBadge = markNamedPart(makeMesh('banner_heraldry_badge', badgeGeo, matBrass));
  bannerBadge.position.set(0, -L.bannerClothH * 0.14, 0.022 * L.S);
  badgeHostBone.add(bannerBadge);
  badgeGeo.dispose();

  mountSurfaceDecal('banner_front_heraldry', bannerBadge, matHeraldryDecal, [badgeW * 0.78, badgeH * 0.72], {
    face: '+z',
    offsetUV: [0, 0.03 * badgeH],
    surfaceOffset: 0.0045 * L.S,
    parent: badgeHostBone
  });
  mountSurfaceDecal('banner_back_heraldry', bannerBadge, matHeraldryDecal, [badgeW * 0.78, badgeH * 0.72], {
    face: '-z',
    offsetUV: [0, 0.03 * badgeH],
    surfaceOffset: 0.0045 * L.S,
    parent: badgeHostBone
  });

  // Bottom Hem Gold Fringe Bar mounted on tipBone
  const tipHostBone = (clothRig && clothRig.tipBone) ? clothRig.tipBone : flagPivot;
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bannerWidth * 0.88, 0.036 * L.S, 0.022 * L.S, 0.007 * L.S, 1, 2.5));
  const hemBar = markNamedPart(makeMesh('banner_hem_trim', hemBarGeo, matBrass));
  hemBar.position.set(0, 0.018 * L.S, 0.016 * L.S);
  tipHostBone.add(hemBar);
  hemBarGeo.dispose();

  // 4. Secondary Structure Knob 1: Optional Forged-Iron Side Lantern
  if (hasSideLantern) {
    const armCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.032 * L.S],
      [L.rPole * 1.38, -0.032 * L.S],
      [L.rPole * 1.44, 0],
      [L.rPole * 1.38, 0.032 * L.S],
      [0, 0.032 * L.S]
    ], 12));
    const armCollar = markNamedPart(makeMesh('lantern_arm_collar', armCollarGeo, matIron));
    armCollar.position.set(0, L.lanternArmY, 0);
    animGroup.add(armCollar);
    armCollarGeo.dispose();

    const armPts = [
      [0, L.lanternArmY, 0],
      [L.lanternX * 0.38, L.lanternArmY + 0.09 * L.S, 0],
      [L.lanternX * 0.76, L.lanternArmY + 0.11 * L.S, 0],
      [L.lanternX, L.lanternHookY, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.020 * L.S, 0.016 * L.S, 0.014 * L.S, 0.012 * L.S], 12, 8);
    animGroup.add(markNamedPart(makeMesh('lantern_scroll_arm', armGeo, matIron)));
    armGeo.dispose();

    makeStrutBetween(
      'lantern_arm_brace',
      [0, L.lanternArmY - 0.22 * L.S, 0],
      [L.lanternX * 0.56, L.lanternArmY + 0.095 * L.S, 0],
      0.011 * L.S,
      matIron,
      { embed: 0.016 * L.S, radialSeg: 8, parent: animGroup }
    );

    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [L.lanternX, L.lanternHookY, 0], {
      role: 'hanging_lantern',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-20, 20], z: [-20, 20] },
      idleMotion: { swayAmpDeg: 4, swayHz: 0.8 }
    }));

    const chainLen = 0.11 * L.S;
    makeStrutBetween(
      'lantern_chain_link',
      [0, 0.01 * L.S, 0],
      [0, -chainLen, 0],
      0.008 * L.S,
      matIron,
      { embed: 0.012 * L.S, radialSeg: 6, parent: lanternPivot }
    );

    const bailRing = makeMesh('lantern_bail_ring', new THREE.TorusGeometry(0.022 * L.S, 0.007 * L.S, 6, 12), matBrass);
    bailRing.position.set(0, -chainLen - 0.014 * L.S, 0);
    lanternPivot.add(bailRing);

    const capTopY = -chainLen - 0.028 * L.S;
    const lanternCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, capTopY],
      [0.026 * L.S, capTopY - 0.022 * L.S],
      [L.rLantern * 1.28, capTopY - 0.088 * L.S],
      [L.rLantern * 1.15, capTopY - 0.105 * L.S],
      [0, capTopY - 0.105 * L.S]
    ], 8)));
    lanternPivot.add(markNamedPart(makeMesh('lantern_cap', lanternCapGeo, matIron)));
    lanternCapGeo.dispose();

    const cageTopY = capTopY - 0.10 * L.S;
    const cageH = 0.19 * L.S;
    const cageBotY = cageTopY - cageH;

    const glassGeo = makeLatheProfile([
      [0, cageBotY],
      [L.rLantern * 0.84, cageBotY],
      [L.rLantern * 0.96, cageTopY],
      [0, cageTopY]
    ], 8);
    lanternPivot.add(markNamedPart(makeMesh('lantern_glass_housing', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.44, 0)));
    const flameMesh = markNamedPart(makeMesh('lantern_glow_core', flameGeo, matGlow, false));
    flameMesh.scale.set(0.85, 1.45, 0.85);
    flameMesh.position.set(0, cageBotY + cageH * 0.48, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();

    for (let m = 0; m < 4; m++) {
      const mAng = (m * Math.PI) / 2 + Math.PI / 4;
      makeStrutBetween(
        `lantern_mullion_${m + 1}`,
        [Math.cos(mAng) * L.rLantern * 1.04, cageTopY + 0.008 * L.S, Math.sin(mAng) * L.rLantern * 1.04],
        [Math.cos(mAng) * L.rLantern * 0.92, cageBotY - 0.008 * L.S, Math.sin(mAng) * L.rLantern * 0.92],
        0.008 * L.S,
        matIron,
        { embed: 0.010 * L.S, radialSeg: 6, parent: lanternPivot }
      );
    }

    const lanternBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, cageBotY + 0.006 * L.S],
      [L.rLantern * 1.12, cageBotY + 0.006 * L.S],
      [L.rLantern * 1.02, cageBotY - 0.036 * L.S],
      [0.022 * L.S, cageBotY - 0.068 * L.S],
      [0, cageBotY - 0.088 * L.S]
    ], 8)));
    lanternPivot.add(markNamedPart(makeMesh('lantern_base', lanternBaseGeo, matIron)));
    lanternBaseGeo.dispose();
  }

  // 5. Secondary Structure Knob 2: Optional Lower-Shaft Heraldic Heater Shield
  if (hasShieldPlaque) {
    const shieldClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * L.S, 0.095 * L.S, 0.14 * L.S, 0.014 * L.S, 1, 2.5));
    const shieldClamp = markNamedPart(makeMesh('shield_mount_clamp', shieldClampGeo, matIron));
    shieldClamp.position.set(0, L.shieldY, 0.015 * L.S);
    animGroup.add(shieldClamp);
    shieldClampGeo.dispose();

    const sW = 0.28 * L.S;
    const sH = 0.33 * L.S;
    const shieldRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-sW * 0.54, sH * 0.48],
      [sW * 0.54, sH * 0.48],
      [sW * 0.48, -sH * 0.12],
      [0, -sH * 0.56],
      [-sW * 0.48, -sH * 0.12]
    ], 0.022 * L.S, 0.006 * L.S, { axis: 'z', cornerRadius: 0.014 * L.S, bevelSegments: 1 }));
    const shieldRim = markNamedPart(makeMesh('lower_shield_rim', shieldRimGeo, matBrass));
    shieldRim.position.set(0, L.shieldY, L.rPole + 0.038 * L.S);
    animGroup.add(shieldRim);
    shieldRimGeo.dispose();

    const shieldFaceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-sW * 0.46, sH * 0.41],
      [sW * 0.46, sH * 0.41],
      [sW * 0.40, -sH * 0.10],
      [0, -sH * 0.47],
      [-sW * 0.40, -sH * 0.10]
    ], 0.018 * L.S, 0.004 * L.S, { axis: 'z', cornerRadius: 0.010 * L.S, bevelSegments: 1 }));
    const shieldFace = markNamedPart(makeMesh('lower_shield_face', shieldFaceGeo, matIron));
    shieldFace.position.set(0, L.shieldY, L.rPole + 0.052 * L.S);
    animGroup.add(shieldFace);
    shieldFaceGeo.dispose();

    mountSurfaceDecal('lower_shield_crest', shieldFace, matHeraldryDecal, [sW * 0.72, sH * 0.66], {
      face: '+z',
      offsetUV: [0, 0.04 * sH],
      surfaceOffset: 0.0045 * L.S,
      parent: animGroup
    });

    for (const [ri, rx, ry] of [[1, -sW * 0.36, sH * 0.32], [2, sW * 0.36, sH * 0.32], [3, 0, -sH * 0.34]]) {
      const sRivet = makeMesh(`shield_rivet_${ri}`, rivetGeo, matBrass);
      sRivet.position.set(rx, L.shieldY + ry, L.rPole + 0.064 * L.S);
      animGroup.add(sRivet);
    }
  }
  rivetGeo.dispose();

  // 6. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.shieldY, L.rPole + 0.065 * L.S], [0, 0, 0], {
    accepts: ['shield', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.lanternX, L.lanternHookY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinth1, plinth2], {
    name: 'col_banner_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([mainPole, crossbar, finialSpear], {
    name: 'col_banner_pole',
    type: 'capsule',
    axis: 'y',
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