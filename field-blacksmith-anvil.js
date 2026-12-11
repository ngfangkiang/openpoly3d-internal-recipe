// Asset: field_blacksmith_anvil | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Field blacksmith anvil station on iron-banded oak stump with horn, hardy/pritchel holes,
// rear tool rack, quench bucket, and optional glowing hot workpiece & ember brazier.

export const meta = {
  id: 'field_blacksmith_anvil',
  name: 'Field Blacksmith Anvil',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'surface_stackable', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'anvil', 'forge', 'crafting', 'field', 'medieval', 'camping', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Hardened anvil working face for weapons, ingots, or forging tools',
    slot_1: 'Side brazier ember pan mount for heat VFX or glowing coal props',
    slot_2: 'Quench bucket rim mount for steam VFX or dipped tool props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'campaign_iron',
      options: ['campaign_iron', 'dwarven_bronze', 'frontier_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    anvilLength: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.96,
      step: 0.02
    },
    hasQuenchBucket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHotWorkpiece: {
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
      label: 'Campaign Field Anvil',
      values: {
        colorway: 'campaign_iron',
        accentColor: '',
        anvilLength: 0.76,
        hasQuenchBucket: true,
        hasHotWorkpiece: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Bare Anvil',
      values: {
        colorway: 'frontier_steel',
        accentColor: '',
        anvilLength: 0.62,
        hasQuenchBucket: false,
        hasHotWorkpiece: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Dwarven Forge Anvil',
      values: {
        colorway: 'dwarven_bronze',
        accentColor: '',
        anvilLength: 0.96,
        hasQuenchBucket: true,
        hasHotWorkpiece: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Night Ember Forge',
      values: {
        colorway: 'campaign_iron',
        accentColor: '#FF6A1A',
        anvilLength: 0.8,
        hasQuenchBucket: true,
        hasHotWorkpiece: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Cold Bronze Quench Station',
      values: {
        colorway: 'dwarven_bronze',
        accentColor: '#00E5FF',
        anvilLength: 0.88,
        hasQuenchBucket: true,
        hasHotWorkpiece: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'blacksmith_forging_hammer',
    'portable_field_bellows',
    'wooden_weapon_rack',
    'iron_ingot_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['campaign_iron', 'dwarven_bronze', 'frontier_steel'], 'campaign_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const anvilLength = clamp(options.anvilLength, 0.62, 0.96, 0.76);
  const hasQuenchBucket = options.hasQuenchBucket !== undefined ? Boolean(options.hasQuenchBucket) : true;
  const hasHotWorkpiece = options.hasHotWorkpiece !== undefined ? Boolean(options.hasHotWorkpiece) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, anvilLength, hasQuenchBucket, hasHotWorkpiece, nightMode, scale: scaleVal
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
    campaign_iron: {
      stump: '#7E5432',
      bucketWood: '#9C6B3F',
      iron: '#3A414A',
      steel: '#AEB9C6',
      brass: '#D4A24C',
      leather: '#5A3A22',
      water: '#3D7E8A',
      ember: '#FF6A1A',
      coal: '#252930'
    },
    dwarven_bronze: {
      stump: '#634025',
      bucketWood: '#825533',
      iron: '#4B433B',
      steel: '#C7A97A',
      brass: '#E2B454',
      leather: '#4E2F1B',
      water: '#3B6F7D',
      ember: '#FF8C24',
      coal: '#23252B'
    },
    frontier_steel: {
      stump: '#8F643E',
      bucketWood: '#A8784B',
      iron: '#46505C',
      steel: '#C2CDD9',
      brass: '#C99645',
      leather: '#664328',
      water: '#4A8FA0',
      ember: '#FF5E1A',
      coal: '#2A2F38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.campaign_iron;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const stumpH = 0.56 * S;
  const rStumpBase = 0.27 * S;
  const rStumpWaist = 0.225 * S;
  const rStumpTop = 0.24 * S;

  const anvilBaseY = stumpH - 0.012 * S;
  const footH = 0.068 * S;
  const waistH = 0.115 * S;
  const bodyH = 0.105 * S;
  const faceH = 0.026 * S;
  const bodyLen = anvilLength * 0.50 * S;
  const bodyW = 0.18 * S;
  const hornLen = anvilLength * 0.34 * S;
  const heelLen = anvilLength * 0.21 * S;
  const anvilFaceTopY = anvilBaseY + footH + waistH + bodyH + faceH;

  const rBucketBot = 0.132 * S;
  const rBucketTop = 0.162 * S;
  const bucketH = 0.31 * S;
  const bucketX = -0.365 * S;
  const bucketZ = 0.325 * S;

  const rBrazier = 0.152 * S;
  const brazierH = 0.35 * S;
  const brazierX = 0.395 * S;
  const brazierZ = -0.295 * S;
  const brazierPanTopY = brazierH + 0.018 * S;

  const L = strictLayout({
    S,
    stumpH,
    rStumpBase,
    rStumpWaist,
    rStumpTop,
    anvilBaseY,
    footH,
    waistH,
    bodyH,
    faceH,
    bodyLen,
    bodyW,
    hornLen,
    heelLen,
    anvilFaceTopY,
    rBucketBot,
    rBucketTop,
    bucketH,
    bucketX,
    bucketZ,
    rBrazier,
    brazierH,
    brazierX,
    brazierZ,
    brazierPanTopY
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.45;
  const weatherMode = roleProfile ? roleProfile.weatheringPreset : 'subtle';

  const matStump = makeMat('mat_stump_wood', 'wood_natural', {
    color: pal.stump,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'bark',
    weathering: weatherMode,
    aoMode: 'warm'
  });
  const matBucketWood = makeMat('mat_bucket_wood', 'wood_natural', {
    color: pal.bucketWood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: weatherMode,
    aoMode: 'warm'
  });
  const matIron = makeMat('mat_anvil_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: weatherMode
  });
  const matSteel = makeMat('mat_anvil_face', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_brass_trim', 'secondary_trim', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.70,
    metalness: 0.04,
    microKind: 'leather'
  });
  const matCoal = makeMat('mat_coal_matte', 'stone_mineral', {
    color: pal.coal,
    roughness: 0.90,
    metalness: 0.04,
    microKind: 'stone'
  });
  const matWater = makeMat('mat_quench_water', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.14
  });
  const matEmber = makeMat('mat_ember_glow', 'emissive_core', {
    color: emberHex,
    roughness: 0.28,
    metalness: 0.08,
    emissive: emberHex,
    emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: emberHex,
    dayEmissiveIntensity: 0.48,
    nightEmissive: emberHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.campaign_iron;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_stump_wood) matByName.mat_stump_wood.color.set(p.stump);
    if (matByName.mat_bucket_wood) matByName.mat_bucket_wood.color.set(p.bucketWood);
    if (matByName.mat_anvil_iron) matByName.mat_anvil_iron.color.set(p.iron);
    if (matByName.mat_anvil_face) matByName.mat_anvil_face.color.set(p.steel);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_quench_water) matByName.mat_quench_water.color.set(p.water);
    if (matByName.mat_coal_matte) matByName.mat_coal_matte.color.set(p.coal);
    if (matByName.mat_ember_glow) {
      matByName.mat_ember_glow.color.set(eHex);
      setDayEmissive(matByName.mat_ember_glow, eHex, 0.48);
      setNightEmissive(matByName.mat_ember_glow, eHex, 1.85);
    }
  });

  const mainStationGroup = makeGroup('anvil_station_core');
  animGroup.add(mainStationGroup);

  // 1. Primary Foundation: Sculpted Oak Stump + Forged Tension Hoops
  const stumpGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpBase, 0],
    [L.rStumpBase * 0.99, L.stumpH * 0.08],
    [L.rStumpWaist * 1.07, L.stumpH * 0.24],
    [L.rStumpWaist, L.stumpH * 0.54],
    [L.rStumpTop * 0.98, L.stumpH * 0.88],
    [L.rStumpTop, L.stumpH * 0.96],
    [L.rStumpTop * 0.92, L.stumpH],
    [0, L.stumpH]
  ], lodSeg(20, 12), [1.0, 1.0, 0.94]);
  const stumpMesh = markNamedPart(makeMesh('oak_stump_plinth', stumpGeo, matStump));
  mainStationGroup.add(stumpMesh);
  stumpGeo.dispose();

  const stumpCapGeo = makeLatheProfile([
    [0, 0],
    [L.rStumpTop * 0.86, 0],
    [L.rStumpTop * 0.84, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(18, 12), [1.0, 1.0, 0.94]);
  const stumpCap = makeMesh('oak_stump_endgrain', stumpCapGeo, matBucketWood);
  stumpCap.position.y = L.stumpH - 0.004 * S;
  mainStationGroup.add(stumpCap);
  stumpCapGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const hoopSpecs = [
    { tag: 'lower', y: L.stumpH * 0.28, r: L.rStumpWaist * 1.045 },
    { tag: 'upper', y: L.stumpH * 0.80, r: L.rStumpTop * 0.985 }
  ];
  for (const hp of hoopSpecs) {
    const pts = [];
    const segs = 16;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push([Math.cos(a) * hp.r, hp.y, Math.sin(a) * hp.r * 0.94]);
    }
    const hoopGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.017 * S, lodSeg(24, 14), 6, {
      profile: 'strap',
      aspect: 2.2,
      closed: true,
      normalHint: [0, 1, 0]
    }));
    const hoopMesh = makeMesh(`stump_iron_hoop_${hp.tag}`, hoopGeo, matIron);
    mainStationGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const ang = (ri / 6) * Math.PI * 2 + 0.3;
      const riv = makeMesh(`stump_rivet_${hp.tag}_${ri + 1}`, rivetGeo, matBrass);
      riv.position.set(
        Math.cos(ang) * (hp.r + 0.011 * S),
        hp.y,
        Math.sin(ang) * (hp.r * 0.94 + 0.011 * S)
      );
      mainStationGroup.add(riv);
    }
  }

  // Front Guild Makers Plaque + Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.105 * S, 0.022 * S, 0.008 * S, 2, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('stump_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.stumpH * 0.54, L.rStumpWaist * 0.94 + 0.006 * S);
  mainStationGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matGuildDecal = makeCanvasDecal('mat_guild_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.30, h * 0.34);
    ctx2d.lineTo(w * 0.72, h * 0.34);
    ctx2d.lineTo(w * 0.62, h * 0.52);
    ctx2d.lineTo(w * 0.66, h * 0.68);
    ctx2d.lineTo(w * 0.36, h * 0.68);
    ctx2d.lineTo(w * 0.40, h * 0.52);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FORGE', w * 0.5, h * 0.84, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('stump_guild_crest', plaqueMesh, matGuildDecal, [0.162 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: mainStationGroup
  });

  // 2. Hero Forged Blacksmith Anvil (Foot -> Waist -> Body -> Face -> Horn -> Heel)
  const anvilGroup = makeGroup('blacksmith_anvil_body');
  mainStationGroup.add(anvilGroup);

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyLen * 0.96, L.footH, L.bodyW * 1.24, 0.014 * S, 2, smoothVal, 0.88
  ));
  const footMesh = markNamedPart(makeMesh('anvil_base_foot', footGeo, matIron));
  footMesh.position.set(0, L.anvilBaseY + L.footH * 0.5, 0);
  anvilGroup.add(footMesh);
  footGeo.dispose();

  const waistProfile = [
    [-L.bodyLen * 0.39, 0],
    [L.bodyLen * 0.39, 0],
    [L.bodyLen * 0.28, L.waistH * 0.48],
    [L.bodyLen * 0.43, L.waistH],
    [-L.bodyLen * 0.43, L.waistH],
    [-L.bodyLen * 0.28, L.waistH * 0.48]
  ];
  const waistGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(waistProfile, L.bodyW * 0.84, 0.012 * S, {
    axis: 'z',
    cornerRadius: 0.014 * S,
    bevelSegments: 2
  }));
  const waistMesh = markNamedPart(makeMesh('anvil_waist', waistGeo, matIron));
  waistMesh.position.set(0, L.anvilBaseY + L.footH - 0.006 * S, 0);
  anvilGroup.add(waistMesh);
  waistGeo.dispose();

  const waistRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyLen * 0.64, 0.022 * S, L.bodyW * 0.94, 0.007 * S, 1, 2.8
  ));
  const waistRib = makeMesh('anvil_waist_rib', waistRibGeo, matBrass);
  waistRib.position.set(0, L.anvilBaseY + L.footH + L.waistH * 0.48, 0);
  anvilGroup.add(waistRib);
  waistRibGeo.dispose();

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyLen, L.bodyH, L.bodyW, 0.014 * S, 2, smoothVal, 1.04
  ));
  const bodyMesh = markNamedPart(makeMesh('anvil_upper_body', bodyGeo, matIron));
  bodyMesh.position.set(0, L.anvilBaseY + L.footH + L.waistH + L.bodyH * 0.5 - 0.010 * S, 0);
  anvilGroup.add(bodyMesh);
  bodyGeo.dispose();

  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyLen + L.heelLen * 0.78, L.faceH, L.bodyW * 1.03, 0.007 * S, 2, 2.65
  ));
  const faceMesh = markNamedPart(makeMesh('anvil_hardened_face', faceGeo, matSteel));
  faceMesh.position.set(-L.heelLen * 0.36, L.anvilFaceTopY - L.faceH * 0.5, 0);
  anvilGroup.add(faceMesh);
  faceGeo.dispose();

  // Cutting Step between Body and Horn (+X)
  const stepW = L.bodyLen * 0.18;
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    stepW, L.bodyH * 0.80, L.bodyW * 0.86, 0.010 * S, 2, smoothVal
  ));
  const stepMesh = makeMesh('anvil_cutting_step', stepGeo, matIron);
  stepMesh.position.set(
    L.bodyLen * 0.46 + stepW * 0.25,
    L.anvilFaceTopY - L.faceH - L.bodyH * 0.44,
    0
  );
  anvilGroup.add(stepMesh);
  stepGeo.dispose();

  // Conical Forged Horn (Bick) pointing along +X
  const rHornBase = L.bodyW * 0.38;
  const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [rHornBase, 0],
    [rHornBase * 0.90, L.hornLen * 0.24],
    [rHornBase * 0.64, L.hornLen * 0.58],
    [rHornBase * 0.34, L.hornLen * 0.86],
    [rHornBase * 0.14, L.hornLen * 0.97],
    [0, L.hornLen]
  ], lodSeg(18, 12), [0.88, 1.0, 1.0]));
  const hornMesh = markNamedPart(makeMesh('anvil_bick_horn', hornGeo, matSteel));
  hornMesh.rotation.z = -Math.PI * 0.5;
  hornMesh.position.set(
    L.bodyLen * 0.48 + stepW * 0.42,
    L.anvilFaceTopY - L.faceH - L.bodyH * 0.32,
    0
  );
  anvilGroup.add(hornMesh);
  hornGeo.dispose();

  // Cantilevered Squared Heel extending along -X
  const heelProfile = [
    [0, 0],
    [0, L.bodyH * 0.92],
    [-L.heelLen, L.bodyH * 0.92],
    [-L.heelLen, L.bodyH * 0.48],
    [-L.heelLen * 0.42, L.bodyH * 0.22]
  ];
  const heelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(heelProfile, L.bodyW * 0.94, 0.010 * S, {
    axis: 'z',
    cornerRadius: 0.010 * S,
    bevelSegments: 2
  }));
  const heelMesh = markNamedPart(makeMesh('anvil_heel', heelGeo, matIron));
  heelMesh.position.set(-L.bodyLen * 0.46, L.anvilFaceTopY - L.faceH - L.bodyH * 0.94, 0);
  anvilGroup.add(heelMesh);
  heelGeo.dispose();

  // Top-Down Detail: Hardy Hole (Square) & Pritchel Hole (Round) on Heel Face
  const hardyRimGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.036 * S, 0.003 * S, 1, 2.8);
  const hardyRim = makeMesh('anvil_hardy_rim', hardyRimGeo, matIron);
  hardyRim.position.set(-L.bodyLen * 0.48 - L.heelLen * 0.24, L.anvilFaceTopY + 0.001 * S, 0);
  anvilGroup.add(hardyRim);
  hardyRimGeo.dispose();

  const hardyCoreGeo = makeRoundedBox(0.024 * S, 0.009 * S, 0.024 * S, 0.002 * S, 1, 2.8);
  const hardyCore = makeMesh('anvil_hardy_hole', hardyCoreGeo, matCoal);
  hardyCore.position.set(-L.bodyLen * 0.48 - L.heelLen * 0.24, L.anvilFaceTopY + 0.002 * S, 0);
  anvilGroup.add(hardyCore);
  hardyCoreGeo.dispose();

  const pritchelRimGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.007 * S], [0, 0.007 * S]
  ], 12);
  const pritchelRim = makeMesh('anvil_pritchel_rim', pritchelRimGeo, matIron);
  pritchelRim.position.set(-L.bodyLen * 0.48 - L.heelLen * 0.58, L.anvilFaceTopY - 0.002 * S, 0.026 * S);
  anvilGroup.add(pritchelRim);
  pritchelRimGeo.dispose();

  const pritchelCoreGeo = makeLatheProfile([
    [0, 0], [0.009 * S, 0], [0.009 * S, 0.008 * S], [0, 0.008 * S]
  ], 12);
  const pritchelCore = makeMesh('anvil_pritchel_hole', pritchelCoreGeo, matCoal);
  pritchelCore.position.set(-L.bodyLen * 0.48 - L.heelLen * 0.58, L.anvilFaceTopY - 0.001 * S, 0.026 * S);
  anvilGroup.add(pritchelCore);
  pritchelCoreGeo.dispose();

  // 3 Heavy Forged Iron Anchor Staples straddling the Anvil Foot into the Oak Stump
  for (const [si, sx, sz] of [[1, -L.bodyLen * 0.34, L.bodyW * 0.62], [2, L.bodyLen * 0.34, L.bodyW * 0.62], [3, 0, -L.bodyW * 0.62]]) {
    const sgnZ = sz > 0 ? 1 : -1;
    const staplePts = [
      [sx - 0.026 * S, L.stumpH - 0.025 * S, sz + sgnZ * 0.014 * S],
      [sx - 0.026 * S, L.stumpH + 0.028 * S, sz + sgnZ * 0.006 * S],
      [sx, L.stumpH + 0.036 * S, sz - sgnZ * 0.018 * S],
      [sx + 0.026 * S, L.stumpH + 0.028 * S, sz + sgnZ * 0.006 * S],
      [sx + 0.026 * S, L.stumpH - 0.025 * S, sz + sgnZ * 0.014 * S]
    ];
    const stapleGeo = bakeConvexEdgeHighlight(makeTaperedTube(staplePts, 0.009 * S, 14, 6, { profile: 'rect' }));
    const staple = makeMesh(`anvil_anchor_staple_${si}`, stapleGeo, matBrass);
    mainStationGroup.add(staple);
    stapleGeo.dispose();
  }

  // 3. Forging Cross-Peen Hammer Resting on Anvil Face
  const hammerGroup = markNamedPart(makeGroup('forging_hammer'));
  hammerGroup.position.set(-L.bodyLen * 0.24, L.anvilFaceTopY, 0.008 * S);
  hammerGroup.rotation.y = 0.42;
  anvilGroup.add(hammerGroup);

  const hammerHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.050 * S, 0.118 * S, 0.009 * S, 2, 2.5));
  const hammerHead = makeMesh('hammer_head', hammerHeadGeo, matIron);
  hammerHead.position.set(0, 0.025 * S, 0);
  hammerGroup.add(hammerHead);
  hammerHeadGeo.dispose();

  const hammerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.050 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const hammerFace = makeMesh('hammer_face_cap', hammerFaceGeo, matSteel);
  hammerFace.position.set(0, 0.025 * S, 0.058 * S);
  hammerGroup.add(hammerFace);
  hammerFaceGeo.dispose();

  const hammerHandleGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.04 * S], [0.011 * S, 0.16 * S],
    [0.015 * S, 0.26 * S], [0.013 * S, 0.285 * S], [0, 0.29 * S]
  ], 10);
  const hammerHandle = makeMesh('hammer_handle', hammerHandleGeo, matBucketWood);
  hammerHandle.rotation.z = Math.PI * 0.5;
  hammerHandle.position.set(0.02 * S, 0.025 * S, 0);
  hammerGroup.add(hammerHandle);
  hammerHandleGeo.dispose();

  const hammerGripGeo = makeLatheProfile([
    [0, 0], [0.0155 * S, 0], [0.0165 * S, 0.075 * S], [0, 0.075 * S]
  ], 10);
  const hammerGrip = makeMesh('hammer_leather_grip', hammerGripGeo, matLeather);
  hammerGrip.rotation.z = Math.PI * 0.5;
  hammerGrip.position.set(-0.165 * S, 0.025 * S, 0);
  hammerGroup.add(hammerGrip);
  hammerGripGeo.dispose();

  // 4. Back-3/4 Detail: Rear Forged Tool Rack with Blacksmith Tongs, Chisel & Horseshoe
  const rackY = L.stumpH * 0.64;
  const rackZ = -(L.rStumpWaist * 0.94 + 0.036 * S);
  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rackBar = markNamedPart(makeMesh('rear_tool_rack_bar', rackBarGeo, matIron));
  rackBar.position.set(0, rackY, rackZ);
  mainStationGroup.add(rackBar);
  rackBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_rack_bracket_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.115 * S, rackY, rackZ],
      [sx * 0.115 * S, rackY, -(L.rStumpWaist * 0.78)],
      0.010 * S,
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: mainStationGroup }
    );
  }

  // Hanging Blacksmith Tongs on Rear Rack
  const tongsX = -0.055 * S;
  for (const [ti, sgn] of [[1, -1], [2, 1]]) {
    const tongPts = [
      [tongsX + sgn * 0.016 * S, rackY + 0.068 * S, rackZ - 0.014 * S],
      [tongsX + sgn * 0.018 * S, rackY + 0.028 * S, rackZ - 0.014 * S],
      [tongsX, rackY + 0.002 * S, rackZ - 0.014 * S],
      [tongsX - sgn * 0.014 * S, rackY - 0.125 * S, rackZ - 0.014 * S],
      [tongsX - sgn * 0.019 * S, rackY - 0.245 * S, rackZ - 0.014 * S]
    ];
    const tongGeo = bakeConvexEdgeHighlight(makeTaperedTube(tongPts, [0.009 * S, 0.008 * S, 0.008 * S, 0.007 * S, 0.006 * S], 16, 6, { profile: 'rect' }));
    const tongArm = makeMesh(`hanging_tongs_arm_${ti}`, tongGeo, matIron);
    mainStationGroup.add(tongArm);
    tongGeo.dispose();
  }
  const tongPin = makeMesh('hanging_tongs_pivot_pin', rivetGeo, matBrass);
  tongPin.position.set(tongsX, rackY + 0.002 * S, rackZ - 0.018 * S);
  mainStationGroup.add(tongPin);

  // Hanging Chisel & Forged Horseshoe on Rear Rack
  const chiselGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.19 * S, 0.016 * S, 0.004 * S, 1, 2.8, 0.72));
  const chisel = makeMesh('hanging_hot_chisel', chiselGeo, matSteel);
  chisel.position.set(0.032 * S, rackY - 0.075 * S, rackZ - 0.014 * S);
  chisel.rotation.z = (rand() - 0.5) * 0.06;
  mainStationGroup.add(chisel);
  chiselGeo.dispose();

  const shoePts = [];
  for (let i = 0; i <= 10; i++) {
    const a = -Math.PI * 0.22 + (i / 10) * Math.PI * 1.44;
    shoePts.push([0.095 * S + Math.cos(a) * 0.036 * S, rackY - 0.032 * S + Math.sin(a) * 0.042 * S, rackZ - 0.014 * S]);
  }
  const shoeGeo = bakeConvexEdgeHighlight(makeTaperedTube(shoePts, 0.0075 * S, 16, 6, { profile: 'strap', aspect: 1.5 }));
  const shoeMesh = makeMesh('hanging_horseshoe', shoeGeo, matBrass);
  mainStationGroup.add(shoeMesh);
  shoeGeo.dispose();

  rivetGeo.dispose();

  // 5. Optional Structure Knob 1: Wooden Stave Quench Bucket
  let bucketGroup = null;
  if (hasQuenchBucket) {
    bucketGroup = markNamedPart(makeGroup('quench_bucket_group'));
    bucketGroup.position.set(L.bucketX, 0, L.bucketZ);
    animGroup.add(bucketGroup);

    const bucketGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketBot, 0],
      [L.rBucketTop, L.bucketH],
      [L.rBucketTop - 0.018 * S, L.bucketH],
      [L.rBucketBot - 0.016 * S, L.bucketH * 0.16],
      [0, L.bucketH * 0.16]
    ], lodSeg(18, 12));
    const bucketMesh = makeMesh('quench_bucket_body', bucketGeo, matBucketWood);
    bucketGroup.add(bucketMesh);
    bucketGeo.dispose();

    const waterGeo = makeLatheProfile([
      [0, 0],
      [L.rBucketTop - 0.019 * S, 0],
      [L.rBucketTop - 0.019 * S, 0.014 * S],
      [0, 0.014 * S]
    ], lodSeg(16, 12));
    const waterMesh = makeMesh('quench_bucket_water', waterGeo, matWater);
    waterMesh.position.y = L.bucketH * 0.80;
    bucketGroup.add(waterMesh);
    waterGeo.dispose();

    for (const [bi, frac] of [[1, 0.25], [2, 0.78]]) {
      const rBand = L.rBucketBot + (L.rBucketTop - L.rBucketBot) * frac + 0.004 * S;
      const bPts = [];
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        bPts.push([Math.cos(a) * rBand, L.bucketH * frac, Math.sin(a) * rBand]);
      }
      const bGeo = bakeConvexEdgeHighlight(makeTaperedTube(bPts, 0.009 * S, 20, 6, {
        profile: 'strap',
        aspect: 2.0,
        closed: true,
        normalHint: [0, 1, 0]
      }));
      const bMesh = makeMesh(`quench_bucket_hoop_${bi}`, bGeo, matIron);
      bucketGroup.add(bMesh);
      bGeo.dispose();
    }

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`quench_bucket_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matIron);
      lug.position.set(sx * (L.rBucketTop + 0.004 * S), L.bucketH - 0.004 * S, 0);
      bucketGroup.add(lug);
    }
    lugGeo.dispose();

    const bailPts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12;
      const a = Math.PI * t;
      bailPts.push([
        Math.cos(a) * (L.rBucketTop + 0.008 * S),
        L.bucketH + 0.008 * S + Math.sin(a) * (L.rBucketTop * 0.92),
        Math.sin(a) * 0.055 * S
      ]);
    }
    const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, 18, 6);
    const bailMesh = makeMesh('quench_bucket_bail', bailGeo, matIron);
    bucketGroup.add(bailMesh);
    bailGeo.dispose();
  }

  // 6. Optional Structure Knob 2: Glowing Hot Workpiece + Field Ember Brazier
  let brazierGroup = null;
  if (hasHotWorkpiece) {
    const bladeBlankPts = [
      [-0.088 * S, -0.016 * S],
      [0.052 * S, -0.014 * S],
      [0.095 * S, 0],
      [0.052 * S, 0.014 * S],
      [-0.088 * S, 0.016 * S]
    ];
    const hotBlankGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladeBlankPts, 0.014 * S, 0.004 * S, {
      axis: 'y',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    }));
    const hotBlank = markNamedPart(makeMesh('hot_blade_workpiece', hotBlankGeo, matEmber, false));
    hotBlank.position.set(L.bodyLen * 0.16, L.anvilFaceTopY + 0.007 * S, -0.008 * S);
    hotBlank.rotation.y = -0.14;
    anvilGroup.add(hotBlank);
    hotBlankGeo.dispose();

    brazierGroup = markNamedPart(makeGroup('field_ember_brazier'));
    brazierGroup.position.set(L.brazierX, 0, L.brazierZ);
    animGroup.add(brazierGroup);

    const panGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.brazierH - 0.115 * S],
      [L.rBrazier * 0.48, L.brazierH - 0.105 * S],
      [L.rBrazier * 0.88, L.brazierH - 0.045 * S],
      [L.rBrazier, L.brazierH],
      [L.rBrazier * 1.05, L.brazierH + 0.016 * S],
      [L.rBrazier * 0.90, L.brazierH + 0.016 * S],
      [L.rBrazier * 0.78, L.brazierH - 0.032 * S],
      [0, L.brazierH - 0.042 * S]
    ], lodSeg(16, 12)));
    const panMesh = makeMesh('brazier_iron_pan', panGeo, matIron);
    brazierGroup.add(panMesh);
    panGeo.dispose();

    const footPadGeo = makeRoundedBox(0.038 * S, 0.014 * S, 0.038 * S, 0.004 * S, 1, 2.8);
    for (let li = 0; li < 3; li++) {
      const ang = (li / 3) * Math.PI * 2 + 0.45;
      const fx = Math.cos(ang) * (L.rBrazier * 0.84);
      const fz = Math.sin(ang) * (L.rBrazier * 0.84);
      const tx = Math.cos(ang) * (L.rBrazier * 0.44);
      const tz = Math.sin(ang) * (L.rBrazier * 0.44);

      makeStrutBetween(
        `brazier_tripod_leg_${li + 1}`,
        [fx, 0.010 * S, fz],
        [tx, L.brazierH - 0.088 * S, tz],
        [0.011 * S, 0.013 * S],
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: brazierGroup }
      );

      const pad = makeMesh(`brazier_leg_pad_${li + 1}`, footPadGeo, matIron);
      pad.position.set(fx, 0.007 * S, fz);
      pad.rotation.y = -ang;
      brazierGroup.add(pad);
    }
    footPadGeo.dispose();

    // Faceted Coal Bed + Localized Glowing Ember Core
    const coalCoords = [
      [-0.048, 0.004, 0.032, 0.042],
      [0.052, 0.002, 0.026, 0.040],
      [0.008, 0.006, -0.052, 0.044],
      [-0.055, -0.002, -0.034, 0.036],
      [0.056, -0.002, -0.036, 0.035]
    ];
    for (let ci = 0; ci < coalCoords.length; ci++) {
      const [cx, cy, cz, cr] = coalCoords[ci];
      const cGeo = makeFaceted(makeSmoothBlob(cr * S, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.0, seed: 11 + ci * 7
      }));
      const coal = makeMesh(`brazier_coal_${ci + 1}`, cGeo, matCoal);
      coal.position.set(cx * S, L.brazierH - 0.012 * S + cy * S, cz * S);
      coal.rotation.set(rand() * 0.6, rand() * Math.PI, rand() * 0.5);
      brazierGroup.add(coal);
      cGeo.dispose();
    }

    const emberCoords = [
      [0.0, 0.016, 0.0, 0.038],
      [-0.026, 0.006, 0.018, 0.028],
      [0.028, 0.008, -0.012, 0.026],
      [-0.014, 0.004, -0.028, 0.025]
    ];
    for (let ei = 0; ei < emberCoords.length; ei++) {
      const [ex, ey, ez, er] = emberCoords[ei];
      const eGeo = makeFaceted(makeSmoothBlob(er * S, {
        wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.1, scaleX: 1.1, scaleY: 0.68, scaleZ: 0.95, seed: 31 + ei * 5
      }));
      const emb = makeMesh(`brazier_ember_${ei + 1}`, eGeo, matEmber, false);
      emb.position.set(ex * S, L.brazierH - 0.006 * S + ey * S, ez * S);
      emb.rotation.set(rand() * 0.5, rand() * Math.PI, rand() * 0.4);
      brazierGroup.add(emb);
      eGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.anvilFaceTopY, 0], [0, 0, 0], {
    accepts: ['weapon_melee', 'tool', 'prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.brazierX, L.brazierPanTopY, L.brazierZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.bucketX, L.bucketH, L.bucketZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(mainStationGroup, {
    name: 'col_anvil_station',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bucketGroup) {
    addAutoCollider(bucketGroup, {
      name: 'col_quench_bucket',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }
  if (brazierGroup) {
    addAutoCollider(brazierGroup, {
      name: 'col_ember_brazier',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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