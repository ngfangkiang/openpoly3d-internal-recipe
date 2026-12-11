// Asset: christmas_reindeer_statue | Pack: holiday | OpenPoly3D V1.0 Recipe
// Sculpted festive reindeer statue on a stepped winter plinth with optional garland, antler lights, and gift cluster.

export const meta = {
  id: 'christmas_reindeer_statue',
  name: 'Christmas Reindeer Statue',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'festive_landmark', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'reindeer', 'statue', 'winter', 'festive', 'plinth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.73 },
  socketDescriptions: {
    front_entry: 'Front center of plinth base for placing gift boxes or festive lanterns',
    top_stack: 'Top of reindeer saddle for small festive ornaments or status VFX',
    slot_1: 'Front-left plinth ledge for a companion holiday pickup or candle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gilded_bronze',
      options: ['gilded_bronze', 'frosted_porcelain', 'nordic_wood']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
      step: 0.1
    },
    hasFestiveGarland: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGiftCluster: {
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
      label: 'Gilded Holiday Reindeer',
      values: {
        colorway: 'gilded_bronze',
        accentColor: '',
        statueHeight: 1.55,
        hasFestiveGarland: true,
        hasGiftCluster: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Carved Nordic Figurine',
      values: {
        colorway: 'nordic_wood',
        accentColor: '',
        statueHeight: 1.15,
        hasFestiveGarland: false,
        hasGiftCluster: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Plaza Monument',
      values: {
        colorway: 'gilded_bronze',
        accentColor: '#FF9E2C',
        statueHeight: 2.05,
        hasFestiveGarland: true,
        hasGiftCluster: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Starlight Frosted Reindeer',
      values: {
        colorway: 'frosted_porcelain',
        accentColor: '#FF3B6B',
        statueHeight: 1.65,
        hasFestiveGarland: true,
        hasGiftCluster: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimal Porcelain Garland',
      values: {
        colorway: 'frosted_porcelain',
        accentColor: '#00E5FF',
        statueHeight: 1.45,
        hasFestiveGarland: true,
        hasGiftCluster: false,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'holiday_gift_stack',
    'festive_street_lantern',
    'christmas_pine_tree_plaza',
    'wooden_santa_sleigh'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
    makeConformedSaddlePad, makeSculptedPawOrHoof, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gilded_bronze', 'frosted_porcelain', 'nordic_wood'], 'gilded_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 1.15, 2.05, 1.55);
  const hasFestiveGarland = options.hasFestiveGarland !== undefined ? Boolean(options.hasFestiveGarland) : true;
  const hasGiftCluster = options.hasGiftCluster !== undefined ? Boolean(options.hasGiftCluster) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, hasFestiveGarland, hasGiftCluster, nightMode, scale: scaleVal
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
    gilded_bronze: {
      body: '#C89242',
      antler: '#E2B85C',
      hoof: '#3A322B',
      plinth: '#4C535E',
      plinthTrim: '#D4A24C',
      snow: '#EEF5FB',
      cloth: '#C93B4B',
      clothAlt: '#2E6F40',
      holly: '#2D7242',
      glow: '#FF3B4E',
      bulb: '#FFB347',
      bodyRough: 0.28,
      bodyMetal: 0.56,
      bodyHdrMetal: 0.88
    },
    frosted_porcelain: {
      body: '#F2F6FA',
      antler: '#C4D2E0',
      hoof: '#5A6778',
      plinth: '#5E6E82',
      plinthTrim: '#B8C4D0',
      snow: '#F7FBFF',
      cloth: '#2F6FD6',
      clothAlt: '#C93B4B',
      holly: '#3B8C5A',
      glow: '#FF3B6B',
      bulb: '#7CE8FF',
      bodyRough: 0.36,
      bodyMetal: 0.05,
      bodyHdrMetal: 0.12
    },
    nordic_wood: {
      body: '#9C6B3F',
      antler: '#D4A24C',
      hoof: '#4A311E',
      plinth: '#6E4726',
      plinthTrim: '#D4A24C',
      snow: '#EEF5FB',
      cloth: '#2E6F40',
      clothAlt: '#C93B4B',
      holly: '#2A6B3C',
      glow: '#FF453A',
      bulb: '#FF9E2C',
      bodyRough: 0.72,
      bodyMetal: 0.03,
      bodyHdrMetal: 0.05
    }
  };
  const pal = PALETTES[colorway] || PALETTES.gilded_bronze;
  const glowHex = resolveHex(accentColor, pal.glow);
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const hFactor = statueHeight / 1.55;
  const M = S * hFactor;

  const plinthW = 0.88 * S;
  const plinthD = 1.18 * S;
  const plinthBaseH = 0.11 * S;
  const plinthTierH = 0.10 * S;
  const plinthTopY = plinthBaseH + plinthTierH - 0.012 * S;

  const bodyLen = 0.72 * M;
  const halfL = bodyLen * 0.5;
  const chestRx = 0.165 * M;
  const chestRy = 0.195 * M;
  const legH = 0.44 * M;
  const bodyCenterY = plinthTopY + legH + chestRy * 0.76;

  const headLen = 0.27 * M;
  const craniumW = 0.155 * M;
  const craniumH = 0.165 * M;
  const snoutW = 0.085 * M;
  const snoutH = 0.088 * M;
  const neckBaseZ = halfL * 0.70;
  const neckTopY = bodyCenterY + 0.34 * M;
  const neckTopZ = halfL * 0.98;

  const L = strictLayout({
    S, M, hFactor,
    plinthW, plinthD, plinthBaseH, plinthTierH, plinthTopY,
    bodyLen, halfL, chestRx, chestRy, legH, bodyCenterY,
    headLen, craniumW, craniumH, snoutW, snoutH,
    neckBaseZ, neckTopY, neckTopZ
  });

  const bodySlot = colorway === 'nordic_wood' ? 'wood_natural' : (colorway === 'gilded_bronze' ? 'metal_hardware' : 'primary_surface');
  const matBody = makeMat('mat_reindeer_body', bodySlot, {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdrMetal,
    microTexture: colorway === 'nordic_wood',
    microKind: colorway === 'nordic_wood' ? 'wood' : 'metal',
    aoMode: 'warm'
  });
  const matAntler = makeMat('mat_reindeer_antler', 'metal_hardware', {
    color: pal.antler,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matHoof = makeMat('mat_reindeer_hoof', 'secondary_trim', {
    color: pal.hoof,
    roughness: 0.46,
    metalness: 0.18
  });
  const matPlinth = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: colorway === 'nordic_wood' ? 'wood' : 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
    color: pal.plinthTrim,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matSnow = makeMat('mat_plinth_snow', 'primary_surface', {
    color: pal.snow,
    roughness: 0.88,
    metalness: 0.01,
    aoMode: 'cool'
  });
  const matCloth = makeMat('mat_festive_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matClothAlt = makeMat('mat_gift_wrap_alt', 'cloth_accent', {
    color: pal.clothAlt,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'cloth'
  });
  const matHolly = makeMat('mat_holly_foliage', 'secondary_trim', {
    color: pal.holly,
    roughness: 0.68,
    metalness: 0.02
  });
  const matWire = makeMat('mat_light_wire', 'secondary_trim', {
    color: '#2B323A',
    roughness: 0.62,
    metalness: 0.15
  });
  const matGlowNose = makeMat('mat_rudolph_nose', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFairyBulb = makeMat('mat_fairy_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gilded_bronze;
    const nHex = rHex(applied.accentColor, p.glow);
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_reindeer_body) {
      matByName.mat_reindeer_body.color.set(p.body);
      setBasePbr(matByName.mat_reindeer_body, {
        roughness: p.bodyRough,
        metalness: p.bodyMetal,
        hdrMetalness: p.bodyHdrMetal
      });
    }
    if (matByName.mat_reindeer_antler) matByName.mat_reindeer_antler.color.set(p.antler);
    if (matByName.mat_reindeer_hoof) matByName.mat_reindeer_hoof.color.set(p.hoof);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.plinth);
    if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.plinthTrim);
    if (matByName.mat_plinth_snow) matByName.mat_plinth_snow.color.set(p.snow);
    if (matByName.mat_festive_cloth) matByName.mat_festive_cloth.color.set(p.cloth);
    if (matByName.mat_gift_wrap_alt) matByName.mat_gift_wrap_alt.color.set(p.clothAlt);
    if (matByName.mat_holly_foliage) matByName.mat_holly_foliage.color.set(p.holly);
    if (matByName.mat_rudolph_nose) {
      matByName.mat_rudolph_nose.color.set(nHex);
      setDayEmissive(matByName.mat_rudolph_nose, nHex, 0.25);
      setNightEmissive(matByName.mat_rudolph_nose, nHex, 1.55);
    }
    if (matByName.mat_fairy_bulb) {
      matByName.mat_fairy_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_fairy_bulb, bHex, 0.20);
      setNightEmissive(matByName.mat_fairy_bulb, bHex, 1.45);
    }
  });

  // ---- 1. Stepped Festive Plinth ----
  const plinthGroup = makeGroup('plinth_assembly');
  animGroup.add(plinthGroup);

  const baseSlabGeo = makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.022 * S, 2, 2.35);
  const baseSlab = markNamedPart(makeMesh('plinth_base_slab', baseSlabGeo, matPlinth));
  baseSlab.position.set(0, L.plinthBaseH * 0.5, 0);
  plinthGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const tierW = L.plinthW - 0.12 * S;
  const tierD = L.plinthD - 0.14 * S;
  const upperTierGeo = makeRoundedBox(tierW, L.plinthTierH, tierD, 0.020 * S, 2, 2.35, 0.96);
  const upperTier = markNamedPart(makeMesh('plinth_upper_tier', upperTierGeo, matPlinth));
  upperTier.position.set(0, L.plinthBaseH + L.plinthTierH * 0.5 - 0.012 * S, 0);
  plinthGroup.add(upperTier);
  upperTierGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(tierW + 0.022 * S, 0.020 * S, tierD + 0.022 * S, 0.006 * S, 1, 2.8));
  const trimBand = makeMesh('plinth_brass_trim', trimBandGeo, matBrass);
  trimBand.position.set(0, L.plinthTopY - 0.016 * S, 0);
  plinthGroup.add(trimBand);
  trimBandGeo.dispose();

  const snowCapGeo = makeSmoothBlob(0.32 * S, {
    wSeg: 16, hSeg: 10, amp: 0.07, freq: 2.6,
    scaleX: (tierW * 0.48) / (0.32 * S),
    scaleY: 0.11,
    scaleZ: (tierD * 0.47) / (0.32 * S),
    seed: 19
  });
  const snowCap = markNamedPart(makeMesh('plinth_snow_cap', snowCapGeo, matSnow));
  snowCap.position.set(0, L.plinthTopY + 0.008 * S, 0);
  plinthGroup.add(snowCap);
  snowCapGeo.dispose();

  const cornerStudGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const stud = makeMesh(`plinth_corner_stud_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerStudGeo, matBrass);
      stud.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), L.plinthBaseH - 0.004 * S, sz * (L.plinthD * 0.5 - 0.036 * S));
      plinthGroup.add(stud);
    }
  }
  cornerStudGeo.dispose();

  const plaquePts = [
    [-0.17 * S, 0.044 * S],
    [0.17 * S, 0.044 * S],
    [0.19 * S, 0],
    [0.17 * S, -0.044 * S],
    [-0.17 * S, -0.044 * S],
    [-0.19 * S, 0]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthBaseH * 0.62, L.plinthD * 0.5 + 0.006 * S);
  plinthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plinth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6BE6A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF2CC';
    ctx2d.font = 'bold 30px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL · NORTH POLE', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.35 });

  mountSurfaceDecal('plinth_plaque_text', plaqueMesh, matPlaqueDecal, [0.28 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plinthGroup
  });

  // ---- 2. Sculpted Reindeer Statue ----
  const statueGroup = makeGroup('reindeer_statue');
  animGroup.add(statueGroup);

  const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.82, 0.94, 0.022 * M, {
    proportionMode: 'chibi_steed',
    dorsalRidge: 0.05,
    sternalKeel: 0.09,
    bellyFlat: 0.06
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 14, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('reindeer_torso', torsoGeo, matBody));
  torsoMesh.position.set(0, L.bodyCenterY, 0);
  statueGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Fluffy sculpted chest ruff for heroic silhouette & neck transition
  const chestRuffGeo = makeSmoothBlob(L.chestRx * 0.92, {
    wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 0.92, scaleY: 1.12, scaleZ: 0.85, seed: 31
  });
  const chestRuff = makeMesh('reindeer_chest_ruff', chestRuffGeo, matBody);
  chestRuff.position.set(0, L.bodyCenterY + 0.045 * M, L.halfL * 0.66);
  statueGroup.add(chestRuff);
  chestRuffGeo.dispose();

  // Sculpted upright reindeer tail (back_34 detail)
  const tailPts = [
    [0, L.bodyCenterY + 0.055 * M, -L.halfL + 0.03 * M],
    [0, L.bodyCenterY + 0.115 * M, -L.halfL - 0.055 * M],
    [0, L.bodyCenterY + 0.185 * M, -L.halfL - 0.095 * M]
  ];
  const tailGeo = makeTaperedTube(tailPts, [0.044 * M, 0.052 * M, 0.016 * M], 10, 10, { capEnds: true });
  const tailMesh = markNamedPart(makeMesh('reindeer_tail', tailGeo, matBody));
  statueGroup.add(tailMesh);
  tailGeo.dispose();

  // 4 Sculpted Legs + Hooves (Front-Right gracefully prancing for macro asymmetry!)
  const legDefs = [
    {
      name: 'leg_fl',
      pts: [
        [0.105 * M, L.bodyCenterY - 0.02 * M, L.halfL * 0.54],
        [0.112 * M, L.bodyCenterY - 0.24 * M, L.halfL * 0.56],
        [0.110 * M, L.plinthTopY + 0.15 * M, L.halfL * 0.58],
        [0.110 * M, L.plinthTopY + 0.032 * M, L.halfL * 0.60]
      ],
      radii: [0.068 * M, 0.042 * M, 0.032 * M, 0.028 * M],
      hoofPos: [0.110 * M, L.plinthTopY + 0.014 * M, L.halfL * 0.60],
      hoofRot: [0, 0, 0]
    },
    {
      name: 'leg_fr',
      pts: [
        [-0.105 * M, L.bodyCenterY - 0.02 * M, L.halfL * 0.54],
        [-0.115 * M, L.bodyCenterY - 0.21 * M, L.halfL * 0.72],
        [-0.112 * M, L.plinthTopY + 0.21 * M, L.halfL * 0.84],
        [-0.110 * M, L.plinthTopY + 0.115 * M, L.halfL * 0.78]
      ],
      radii: [0.068 * M, 0.042 * M, 0.032 * M, 0.028 * M],
      hoofPos: [-0.110 * M, L.plinthTopY + 0.102 * M, L.halfL * 0.77],
      hoofRot: [0.42, 0, 0]
    },
    {
      name: 'leg_rl',
      pts: [
        [0.110 * M, L.bodyCenterY - 0.01 * M, -L.halfL * 0.54],
        [0.118 * M, L.bodyCenterY - 0.22 * M, -L.halfL * 0.68],
        [0.114 * M, L.plinthTopY + 0.16 * M, -L.halfL * 0.72],
        [0.112 * M, L.plinthTopY + 0.032 * M, -L.halfL * 0.66]
      ],
      radii: [0.074 * M, 0.046 * M, 0.033 * M, 0.028 * M],
      hoofPos: [0.112 * M, L.plinthTopY + 0.014 * M, -L.halfL * 0.66],
      hoofRot: [0, 0, 0]
    },
    {
      name: 'leg_rr',
      pts: [
        [-0.110 * M, L.bodyCenterY - 0.01 * M, -L.halfL * 0.54],
        [-0.118 * M, L.bodyCenterY - 0.22 * M, -L.halfL * 0.64],
        [-0.114 * M, L.plinthTopY + 0.16 * M, -L.halfL * 0.66],
        [-0.112 * M, L.plinthTopY + 0.032 * M, -L.halfL * 0.60]
      ],
      radii: [0.074 * M, 0.046 * M, 0.033 * M, 0.028 * M],
      hoofPos: [-0.112 * M, L.plinthTopY + 0.014 * M, -L.halfL * 0.60],
      hoofRot: [0, 0, 0]
    }
  ];

  for (const leg of legDefs) {
    const legGeo = makeTaperedTube(leg.pts, leg.radii, 12, 10, { capEnds: true });
    const legMesh = markNamedPart(makeMesh(`reindeer_${leg.name}`, legGeo, matBody));
    statueGroup.add(legMesh);
    legGeo.dispose();

    const hoofGroup = makeSculptedPawOrHoof(`reindeer_hoof_${leg.name}`, 'equine_hoof', {
      primary: matBody,
      horn: matHoof,
      trim: matHoof
    }, { scale: 0.72 * M });
    hoofGroup.position.set(leg.hoofPos[0], leg.hoofPos[1], leg.hoofPos[2]);
    hoofGroup.rotation.set(leg.hoofRot[0], leg.hoofRot[1], leg.hoofRot[2]);
    statueGroup.add(hoofGroup);
  }

  // Proud Arched Neck
  const neckPts = [
    [0, L.bodyCenterY + 0.02 * M, L.neckBaseZ - 0.04 * M],
    [0, L.bodyCenterY + 0.17 * M, L.neckBaseZ + 0.05 * M],
    [0, L.neckTopY + 0.01 * M, L.neckTopZ]
  ];
  const neckGeo = makeTaperedTube(neckPts, [0.118 * M, 0.088 * M, 0.068 * M], 12, 12, { capEnds: true });
  const neckMesh = markNamedPart(makeMesh('reindeer_neck', neckGeo, matBody));
  statueGroup.add(neckMesh);
  neckGeo.dispose();

  // Sculpted Reindeer Head Assembly (subtle proud turn for living sculpture feel)
  const headAnchor = makeGroup('reindeer_head_assembly');
  headAnchor.position.set(0, L.neckTopY, L.neckTopZ - 0.015 * M);
  headAnchor.rotation.set(-0.06, 0.09, -0.03);
  statueGroup.add(headAnchor);

  const headSpec = {
    headProfile: 'equine_horse',
    headLen: L.headLen,
    craniumW: L.craniumW,
    craniumH: L.craniumH,
    snoutW: L.snoutW,
    snoutH: L.snoutH,
    snoutDrop: 0.022 * M,
    browRidge: 0.06,
    orbitIndent: 0.04,
    cheekboneFlare: 0.04
  };
  const headGeo = makeCreatureHeadLoft({ ...headSpec, tubularSeg: 16, radialSeg: 14 });
  const headMesh = markNamedPart(makeMesh('reindeer_head', headGeo, matBody));
  headAnchor.add(headMesh);
  headGeo.dispose();

  // Expressive Stylized Eyes
  const rEye = 0.024 * M;
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const eyePos = evalCreatureHeadPoint(headSpec, 0.34, sgn * 64, 0.002 * M);
    const eye = buildStylizedEye(`reindeer_eye_${side}`, {
      radius: rEye,
      irisColor: colorway === 'frosted_porcelain' ? '#2F6FD6' : '#3A2416',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      showLash: false
    });
    eye.group.position.set(eyePos[0], eyePos[1], eyePos[2]);
    eye.group.rotation.y = sgn * 1.05;
    headAnchor.add(eye.group);
  }

  // Iconic Glowing Rudolph Nose
  const nosePos = evalCreatureHeadPoint(headSpec, 0.98, 0, 0.008 * M);
  const noseGeo = makeSmoothBlob(0.034 * M, {
    wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.08, scaleY: 0.96, scaleZ: 1.04, seed: 5
  });
  const noseMesh = markNamedPart(makeMesh('reindeer_rudolph_nose', noseGeo, matGlowNose));
  noseMesh.position.set(nosePos[0], nosePos[1], nosePos[2]);
  headAnchor.add(noseMesh);
  noseGeo.dispose();

  // Sculpted Leaf Ears
  const earShapePts = [
    [0, 0],
    [0.028 * M, 0.025 * M],
    [0.024 * M, 0.075 * M],
    [0, 0.105 * M],
    [-0.024 * M, 0.075 * M],
    [-0.028 * M, 0.025 * M]
  ];
  const earGeo = makeBeveledExtrude(earShapePts, 0.016 * M, 0.005 * M, {
    axis: 'z', cornerRadius: 0.008 * M, bevelSegments: 1
  });
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const earBase = evalCreatureHeadPoint(headSpec, 0.14, sgn * 56, -0.012 * M);
    const ear = makeMesh(`reindeer_ear_${side}`, earGeo, matBody);
    ear.position.set(earBase[0], earBase[1], earBase[2]);
    ear.rotation.set(-0.28, sgn * 0.42, -sgn * 0.78);
    headAnchor.add(ear);
  }
  earGeo.dispose();

  // Majestic Sweeping Antlers (Main Beam + 3 Sculpted Tines per Side)
  const antlerLightAnchors = [];
  for (const [side, sgn] of [['l', 1], ['r', -1]]) {
    const rootPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 28, -0.014 * M);
    const beamPts = [
      [rootPt[0], rootPt[1], rootPt[2]],
      [rootPt[0] + sgn * 0.075 * M, rootPt[1] + 0.11 * M, rootPt[2] - 0.04 * M],
      [rootPt[0] + sgn * 0.175 * M, rootPt[1] + 0.24 * M, rootPt[2] - 0.07 * M],
      [rootPt[0] + sgn * 0.235 * M, rootPt[1] + 0.37 * M, rootPt[2] - 0.01 * M],
      [rootPt[0] + sgn * 0.205 * M, rootPt[1] + 0.46 * M, rootPt[2] + 0.08 * M]
    ];
    const beamGeo = makeTaperedTube(beamPts, [0.024 * M, 0.020 * M, 0.017 * M, 0.013 * M, 0.007 * M], 14, 8, { capEnds: true });
    const beamMesh = markNamedPart(makeMesh(`reindeer_antler_main_${side}`, beamGeo, matAntler));
    headAnchor.add(beamMesh);
    beamGeo.dispose();

    // Brow tine (sweeps forward)
    const browPts = [
      [beamPts[1][0] - sgn * 0.008 * M, beamPts[1][1] - 0.005 * M, beamPts[1][2]],
      [beamPts[1][0] + sgn * 0.025 * M, beamPts[1][1] + 0.035 * M, beamPts[1][2] + 0.085 * M],
      [beamPts[1][0] + sgn * 0.012 * M, beamPts[1][1] + 0.085 * M, beamPts[1][2] + 0.135 * M]
    ];
    const browGeo = makeTaperedTube(browPts, [0.015 * M, 0.011 * M, 0.006 * M], 8, 7, { capEnds: true });
    headAnchor.add(makeMesh(`reindeer_antler_brow_${side}`, browGeo, matAntler));
    browGeo.dispose();

    // Mid tine (sweeps up and out)
    const midPts = [
      [beamPts[2][0] - sgn * 0.008 * M, beamPts[2][1], beamPts[2][2]],
      [beamPts[2][0] + sgn * 0.065 * M, beamPts[2][1] + 0.075 * M, beamPts[2][2] + 0.035 * M],
      [beamPts[2][0] + sgn * 0.095 * M, beamPts[2][1] + 0.155 * M, beamPts[2][2] + 0.065 * M]
    ];
    const midGeo = makeTaperedTube(midPts, [0.014 * M, 0.010 * M, 0.006 * M], 8, 7, { capEnds: true });
    headAnchor.add(makeMesh(`reindeer_antler_mid_${side}`, midGeo, matAntler));
    midGeo.dispose();

    // Crown fork tine (sweeps up and back)
    const crownPts = [
      [beamPts[3][0] - sgn * 0.006 * M, beamPts[3][1], beamPts[3][2]],
      [beamPts[3][0] + sgn * 0.055 * M, beamPts[3][1] + 0.075 * M, beamPts[3][2] - 0.045 * M],
      [beamPts[3][0] + sgn * 0.075 * M, beamPts[3][1] + 0.135 * M, beamPts[3][2] - 0.065 * M]
    ];
    const crownGeo = makeTaperedTube(crownPts, [0.012 * M, 0.009 * M, 0.005 * M], 8, 7, { capEnds: true });
    headAnchor.add(makeMesh(`reindeer_antler_crown_${side}`, crownGeo, matAntler));
    crownGeo.dispose();

    antlerLightAnchors.push(beamPts[1], beamPts[2], beamPts[3]);
  }

  // ---- 3. Optional Festive Garland, Saddle Blanket, Bell & Antler Fairy Lights ----
  if (hasFestiveGarland) {
    const saddleGeo = makeConformedSaddlePad(torsoSpec, -0.44 * L.halfL, 0.36 * L.halfL, {
      segZ: 12, segA: 14, spanAngleDeg: 138, thickness: 0.018 * M, clearance: 0.007 * M
    });
    const saddleMesh = markNamedPart(makeMesh('reindeer_saddle_blanket', saddleGeo, matCloth));
    saddleMesh.position.set(0, L.bodyCenterY, 0);
    statueGroup.add(saddleMesh);
    saddleGeo.dispose();

    const saddleTrimGeo = makeConformedSaddlePad(torsoSpec, -0.40 * L.halfL, 0.32 * L.halfL, {
      segZ: 10, segA: 12, spanAngleDeg: 144, thickness: 0.009 * M, clearance: 0.022 * M
    });
    const saddleTrim = makeMesh('reindeer_saddle_trim', saddleTrimGeo, matBrass);
    saddleTrim.position.set(0, L.bodyCenterY, 0);
    statueGroup.add(saddleTrim);
    saddleTrimGeo.dispose();

    // Holly Wreath Collar around neck base
    const collarRingGeo = new THREE.TorusGeometry(0.115 * M, 0.028 * M, 8, 18);
    const collarMesh = markNamedPart(makeMesh('reindeer_holly_collar', collarRingGeo, matHolly));
    collarMesh.position.set(0, L.bodyCenterY + 0.11 * M, L.neckBaseZ + 0.025 * M);
    collarMesh.rotation.x = Math.PI * 0.38;
    statueGroup.add(collarMesh);
    collarRingGeo.dispose();

    // Hanging Brass Jingle Bell at chest front
    const rBell = 0.036 * M;
    const bellMesh = markNamedPart(makeMesh('reindeer_jingle_bell', new THREE.SphereGeometry(rBell, 12, 10), matBrass));
    bellMesh.position.set(0, L.bodyCenterY + 0.028 * M, L.neckBaseZ + 0.145 * M);
    statueGroup.add(bellMesh);

    const bellBand = makeMesh('reindeer_bell_band', new THREE.TorusGeometry(rBell * 0.96, 0.006 * M, 6, 14), matCloth);
    bellBand.position.copy(bellMesh.position);
    bellBand.rotation.x = Math.PI * 0.5;
    statueGroup.add(bellBand);

    // Holly Berries on collar
    const rBerry = 0.012 * M;
    const berryGeo = new THREE.SphereGeometry(rBerry, 8, 6);
    for (const [bIdx, bx, by, bz] of [
      [1, -0.055, 0.075, 0.125],
      [2, 0.055, 0.075, 0.125],
      [3, 0.0, 0.068, 0.138]
    ]) {
      const berry = makeMesh(`reindeer_collar_berry_${bIdx}`, berryGeo, matCloth);
      berry.position.set(bx * M, L.bodyCenterY + by * M, L.neckBaseZ + bz * M);
      statueGroup.add(berry);
    }
    berryGeo.dispose();

    // Draped Fairy-Light Wire + Glowing Bulbs across the Antlers
    const wirePts = [
      antlerLightAnchors[2],
      antlerLightAnchors[1],
      antlerLightAnchors[0],
      [0, antlerLightAnchors[0][1] - 0.018 * M, antlerLightAnchors[0][2] + 0.025 * M],
      antlerLightAnchors[3],
      antlerLightAnchors[4],
      antlerLightAnchors[5]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.0045 * M, 20, 6, { capEnds: true });
    const wireMesh = makeMesh('reindeer_antler_wire', wireGeo, matWire, false);
    headAnchor.add(wireMesh);
    wireGeo.dispose();

    const rBulb = 0.016 * M;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 8, 6);
    for (let i = 0; i < wirePts.length; i++) {
      const pt = wirePts[i];
      const bulb = makeMesh(`reindeer_fairy_bulb_${i + 1}`, bulbGeo, matFairyBulb, false);
      bulb.position.set(pt[0], pt[1] - 0.012 * M, pt[2] + 0.008 * M);
      headAnchor.add(bulb);
    }
    bulbGeo.dispose();
  }

  // ---- 4. Optional Gift Cluster & Pine Sprigs on Plinth ----
  if (hasGiftCluster) {
    const giftGroup = makeGroup('plinth_gift_cluster');
    plinthGroup.add(giftGroup);

    const buildGiftBox = (prefix, w, h, d, pos, rotY, boxMat, ribbonMat) => {
      const g = makeGroup(prefix);
      g.position.set(pos[0], pos[1], pos[2]);
      g.rotation.y = rotY;

      const boxGeo = makeRoundedBox(w, h, d, 0.010 * S, 1, 2.5);
      const boxMesh = markNamedPart(makeMesh(`${prefix}_box`, boxGeo, boxMat));
      boxMesh.position.set(0, h * 0.5, 0);
      g.add(boxMesh);
      boxGeo.dispose();

      const ribXGeo = makeRoundedBox(w + 0.012 * S, h + 0.010 * S, 0.026 * S, 0.004 * S, 1, 2.8);
      const ribX = makeMesh(`${prefix}_ribbon_x`, ribXGeo, ribbonMat);
      ribX.position.set(0, h * 0.5, 0);
      g.add(ribX);
      ribXGeo.dispose();

      const ribZGeo = makeRoundedBox(0.026 * S, h + 0.012 * S, d + 0.012 * S, 0.004 * S, 1, 2.8);
      const ribZ = makeMesh(`${prefix}_ribbon_z`, ribZGeo, ribbonMat);
      ribZ.position.set(0, h * 0.5, 0);
      g.add(ribZ);
      ribZGeo.dispose();

      const bowGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
      for (const sgn of [-1, 1]) {
        const loop = makeMesh(`${prefix}_bow_${sgn > 0 ? 'l' : 'r'}`, bowGeo, ribbonMat);
        loop.position.set(sgn * 0.022 * S, h + 0.022 * S, 0);
        loop.rotation.set(0.25, 0, -sgn * 0.45);
        g.add(loop);
      }
      bowGeo.dispose();
      giftGroup.add(g);
    };

    buildGiftBox(
      'gift_front_left',
      0.16 * S, 0.14 * S, 0.16 * S,
      [0.24 * S, L.plinthTopY - 0.006 * S, 0.34 * S],
      0.26 + (rand() - 0.5) * 0.06,
      matCloth,
      matBrass
    );

    buildGiftBox(
      'gift_rear_right',
      0.13 * S, 0.11 * S, 0.13 * S,
      [-0.23 * S, L.plinthTopY - 0.006 * S, -0.35 * S],
      -0.34 + (rand() - 0.5) * 0.06,
      matClothAlt,
      matBrass
    );

    // Decorative pine sprigs flanking the front plinth
    const sprigGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.036 * S, 0.11 * S, 6)));
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const sprig = makeMesh(`plinth_pine_sprig_${side}`, sprigGeo, matHolly);
      sprig.position.set(sgn * 0.25 * S, L.plinthBaseH + 0.015 * S, L.plinthD * 0.5 - 0.04 * S);
      sprig.rotation.set(0.95, sgn * 0.45, -sgn * 0.55);
      giftGroup.add(sprig);
    }
    sprigGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.bodyCenterY + L.chestRy + 0.03 * M, -0.02 * M], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.36, L.plinthBaseH, L.plinthD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(statueGroup, {
    name: 'col_reindeer_statue',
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