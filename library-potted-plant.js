// Asset: library_potted_plant | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center
// Stylized vinyl_chibi library botanical planter with turned walnut stand, sculpted foliage, brass plaque & warm uplights

export const meta = {
  id: 'library_potted_plant',
  name: 'Library Potted Plant',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interior_decor', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['library', 'plant', 'planter', 'interior', 'botanical', 'wood', 'ceramic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    rim_tag_slot: 'Front planter rim mount for brass botanical nameplates or clip-on library tags',
    soil_decor_slot: 'Soil bed surface for decorative stones, mini lamps, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_ceramic',
      options: ['walnut_ceramic', 'terracotta_oak', 'emerald_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plantHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 0.95,
      max: 1.75,
      step: 0.10
    },
    hasPedestalStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBrassPlaqueAndLights: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Cream Fig',
      values: {
        colorway: 'walnut_ceramic',
        accentColor: '',
        plantHeight: 1.35,
        hasPedestalStand: true,
        hasBrassPlaqueAndLights: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Floor Terracotta Pot',
      values: {
        colorway: 'terracotta_oak',
        accentColor: '',
        plantHeight: 0.95,
        hasPedestalStand: false,
        hasBrassPlaqueAndLights: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Emerald Conservatory',
      values: {
        colorway: 'emerald_brass',
        accentColor: '',
        plantHeight: 1.75,
        hasPedestalStand: true,
        hasBrassPlaqueAndLights: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Evening Reading Glow',
      values: {
        colorway: 'walnut_ceramic',
        accentColor: '#FF9E2C',
        plantHeight: 1.45,
        hasPedestalStand: true,
        hasBrassPlaqueAndLights: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low Plinth Botanical',
      values: {
        colorway: 'terracotta_oak',
        accentColor: '#00E5FF',
        plantHeight: 1.25,
        hasPedestalStand: false,
        hasBrassPlaqueAndLights: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'library_oak_bookshelf',
    'library_reading_armchair',
    'brass_bankers_desk_lamp',
    'wooden_rolling_book_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_ceramic', 'terracotta_oak', 'emerald_brass'], 'walnut_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plantHeight = clamp(options.plantHeight, 0.95, 1.75, 1.35);
  const hasPedestalStand = options.hasPedestalStand !== undefined ? Boolean(options.hasPedestalStand) : true;
  const hasBrassPlaqueAndLights = options.hasBrassPlaqueAndLights !== undefined ? Boolean(options.hasBrassPlaqueAndLights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    plantHeight,
    hasPedestalStand,
    hasBrassPlaqueAndLights,
    nightMode,
    scale: scaleVal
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
    walnut_ceramic: {
      pot: '#F2EAE0',
      trim: '#D9CBB8',
      wood: '#6E4726',
      brass: '#D4A24C',
      soil: '#3D2E24',
      pebble: '#8E949B',
      stem: '#684B32',
      leafMain: '#2F6F42',
      leafYoung: '#56A846',
      glow: '#FF9E2C'
    },
    terracotta_oak: {
      pot: '#C86D4B',
      trim: '#A65236',
      wood: '#9C6B3F',
      brass: '#C99B48',
      soil: '#382B22',
      pebble: '#A89F92',
      stem: '#735338',
      leafMain: '#387A48',
      leafYoung: '#68B452',
      glow: '#FFD166'
    },
    emerald_brass: {
      pot: '#234F43',
      trim: '#1A3B32',
      wood: '#5A3A22',
      brass: '#E2B454',
      soil: '#332820',
      pebble: '#7D858E',
      stem: '#5C422B',
      leafMain: '#2A633C',
      leafYoung: '#4E9A4A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standLiftY = hasPedestalStand ? 0.16 * S : 0.0;
  const saucerH = 0.032 * S;
  const potH = 0.34 * S;
  const potBaseY = standLiftY + saucerH * 0.55;
  const potTopY = potBaseY + potH;
  const soilY = potTopY - 0.048 * S;
  const totalPlantH = Math.max(plantHeight * S, potTopY + 0.42 * S);
  const foliageSpanH = totalPlantH - soilY;
  const rPotBot = 0.135 * S;
  const rPotMid = 0.186 * S;
  const rPotTop = 0.168 * S;
  const rStand = 0.205 * S;
  const legTopY = potBaseY + potH * 0.44;
  const L = strictLayout({
    S,
    standLiftY,
    saucerH,
    potH,
    potBaseY,
    potTopY,
    soilY,
    totalPlantH,
    foliageSpanH,
    rPotBot,
    rPotMid,
    rPotTop,
    rStand,
    legTopY,
    hasPedestalStand,
    hasBrassPlaqueAndLights
  });

  const matPot = makeMat('mat_pot_ceramic', 'primary_surface', {
    color: pal.pot,
    roughness: 0.42,
    metalness: 0.04,
    clearcoat: 0.32,
    clearcoatRoughness: 0.28,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pot_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.52,
    metalness: 0.04
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_soil_bed', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.90,
    metalness: 0.01
  });
  const matPebble = makeMat('mat_pebble_stone', 'stone_mineral', {
    color: pal.pebble,
    roughness: 0.84,
    metalness: 0.02
  });
  const matStem = makeMat('mat_stem_wood', 'wood_natural', {
    color: pal.stem,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matLeafMain = makeMat('mat_leaf_primary', 'organic_skin', {
    color: pal.leafMain,
    roughness: 0.44,
    metalness: 0.02
  });
  const matLeafYoung = makeMat('mat_leaf_young', 'cloth_accent', {
    color: pal.leafYoung,
    roughness: 0.48,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_uplight_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_ceramic) matByName.mat_pot_ceramic.color.set(p.pot);
    if (matByName.mat_pot_trim) matByName.mat_pot_trim.color.set(p.trim);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_soil_bed) matByName.mat_soil_bed.color.set(p.soil);
    if (matByName.mat_pebble_stone) matByName.mat_pebble_stone.color.set(p.pebble);
    if (matByName.mat_stem_wood) matByName.mat_stem_wood.color.set(p.stem);
    if (matByName.mat_leaf_primary) matByName.mat_leaf_primary.color.set(p.leafMain);
    if (matByName.mat_leaf_young) matByName.mat_leaf_young.color.set(p.leafYoung);
    if (matByName.mat_uplight_glow) {
      matByName.mat_uplight_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uplight_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_uplight_glow, gHex, 1.45);
    }
  });

  const baseColliderNodes = [];
  const foliageColliderNodes = [];

  if (L.hasPedestalStand) {
    const legGeo = makeLatheProfile([
      [0, 0],
      [0.015 * S, 0],
      [0.018 * S, 0.055 * S],
      [0.024 * S, L.legTopY * 0.55],
      [0.022 * S, L.legTopY - 0.015 * S],
      [0.014 * S, L.legTopY],
      [0, L.legTopY]
    ], 10);
    const ferruleGeo = makeLatheProfile([
      [0, 0],
      [0.0165 * S, 0],
      [0.0195 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 10);

    const legAngles = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
    const legTags = ['fl', 'bl', 'br', 'fr'];
    for (let i = 0; i < 4; i++) {
      const ang = legAngles[i];
      const lx = Math.cos(ang) * L.rStand;
      const lz = Math.sin(ang) * L.rStand;
      const leg = markNamedPart(makeMesh(`stand_leg_${legTags[i]}`, legGeo, matWood));
      leg.position.set(lx, 0, lz);
      const ferrule = makeMesh(`stand_ferrule_${legTags[i]}`, ferruleGeo, matBrass);
      ferrule.position.set(lx, 0, lz);
      animGroup.add(leg, ferrule);
      baseColliderNodes.push(leg);

      const inX = Math.cos(ang) * (L.rPotMid - 0.012 * S);
      const inZ = Math.sin(ang) * (L.rPotMid - 0.012 * S);
      makeStrutBetween(
        `stand_cradle_arm_${legTags[i]}`,
        [lx, L.legTopY - 0.032 * S, lz],
        [inX, L.legTopY - 0.032 * S, inZ],
        [0.016 * S, 0.014 * S],
        matWood,
        { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
      );
    }
    legGeo.dispose();
    ferruleGeo.dispose();

    const stretcherLen = L.rStand * 2.02;
    const stretcherGeoA = bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, 0.026 * S, 0.028 * S, 0.006 * S, 1, 2.5));
    const stretcherA = markNamedPart(makeMesh('stand_stretcher_a', stretcherGeoA, matWood));
    stretcherA.position.set(0, L.standLiftY - 0.010 * S, 0);
    stretcherA.rotation.y = Math.PI * 0.25;
    const stretcherGeoB = bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.5));
    const stretcherB = makeMesh('stand_stretcher_b', stretcherGeoB, matWood);
    stretcherB.position.set(0, L.standLiftY - 0.020 * S, 0);
    stretcherB.rotation.y = -Math.PI * 0.25;
    const hubGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.038 * S, 0.032 * S], [0, 0.032 * S]], 12);
    const hub = makeMesh('stand_center_brass_hub', hubGeo, matBrass);
    hub.position.set(0, L.standLiftY - 0.034 * S, 0);
    animGroup.add(stretcherA, stretcherB, hub);
    stretcherGeoA.dispose();
    stretcherGeoB.dispose();
    hubGeo.dispose();
  }

  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot * 1.12, 0],
    [L.rPotBot * 1.24, L.saucerH],
    [L.rPotBot * 1.15, L.saucerH],
    [L.rPotBot * 1.04, L.saucerH * 0.45],
    [0, L.saucerH * 0.45]
  ], 16);
  const saucerMesh = markNamedPart(makeMesh('planter_saucer', saucerGeo, matTrim));
  saucerMesh.position.set(0, L.standLiftY, 0);
  animGroup.add(saucerMesh);
  baseColliderNodes.push(saucerMesh);
  saucerGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotMid * 0.94, L.potH * 0.24],
    [L.rPotMid, L.potH * 0.50],
    [L.rPotTop * 1.02, L.potH * 0.78],
    [L.rPotTop * 0.96, L.potH * 0.88],
    [L.rPotTop * 1.04, L.potH * 0.94],
    [L.rPotTop * 1.02, L.potH],
    [L.rPotTop * 0.88, L.potH],
    [L.rPotTop * 0.86, L.potH * 0.78],
    [0, L.potH * 0.78]
  ], 18);
  const potMesh = markNamedPart(makeMesh('planter_ceramic_pot', potGeo, matPot));
  potMesh.position.set(0, L.potBaseY, 0);
  animGroup.add(potMesh);
  baseColliderNodes.push(potMesh);
  potGeo.dispose();

  const bandGeo = new THREE.TorusGeometry(L.rPotMid + 0.002 * S, 0.0085 * S, 8, 22);
  const bandMesh = makeMesh('planter_brass_band', bandGeo, matBrass);
  bandMesh.rotation.x = Math.PI * 0.5;
  bandMesh.position.set(0, L.potBaseY + L.potH * 0.52, 0);
  animGroup.add(bandMesh);
  bandGeo.dispose();

  const rearMedallionGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.022 * S, 0.012 * S],
    [0, 0.014 * S]
  ], 12);
  const rearMedallion = makeMesh('planter_rear_brass_seal', rearMedallionGeo, matBrass);
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, L.potBaseY + L.potH * 0.52, -(L.rPotMid - 0.004 * S));
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  const soilGeo = makeSmoothBlob(L.rPotTop * 0.84, {
    wSeg: 14, hSeg: 8, amp: 0.05, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, L.soilY, 0);
  animGroup.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.5, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.92, seed: 23
  });
  const pebbleOffsets = [
    [-0.085, 0.055, 0.95], [0.092, 0.048, 1.10], [-0.032, 0.102, 0.85],
    [0.044, -0.088, 1.05], [-0.096, -0.044, 0.90], [0.082, -0.032, 0.80]
  ];
  for (let i = 0; i < pebbleOffsets.length; i++) {
    const [px, pz, ps] = pebbleOffsets[i];
    const pebble = makeMesh(`planter_pebble_${i + 1}`, pebbleGeo, matPebble);
    pebble.position.set(px * S, L.soilY + 0.018 * S, pz * S);
    pebble.scale.setScalar(ps);
    pebble.rotation.set((rand() - 0.5) * 0.2, rand() * Math.PI * 2, (rand() - 0.5) * 0.2);
    animGroup.add(pebble);
  }
  pebbleGeo.dispose();

  const stakePost = makeStrutBetween(
    'botanical_care_stake',
    [-0.085 * S, L.soilY - 0.02 * S, -0.055 * S],
    [-0.105 * S, L.soilY + 0.14 * S, -0.068 * S],
    0.0055 * S,
    matWood,
    { parent: animGroup, radialSeg: 6 }
  );
  const stakeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const stakeTab = makeMesh('botanical_care_tab', stakeTabGeo, matTrim);
  stakeTab.position.set(-0.105 * S, L.soilY + 0.145 * S, -0.068 * S);
  stakeTab.rotation.set(-0.18, 0.55, 0.12);
  animGroup.add(stakePost, stakeTab);
  stakeTabGeo.dispose();

  const evalStemPoint = (pts, t) => {
    const clampedT = Math.max(0, Math.min(1, t));
    const segs = pts.length - 1;
    const f = clampedT * segs;
    const idx = Math.min(segs - 1, Math.floor(f));
    const u = f - idx;
    const a = pts[idx];
    const b = pts[idx + 1];
    return [
      a[0] + (b[0] - a[0]) * u,
      a[1] + (b[1] - a[1]) * u,
      a[2] + (b[2] - a[2]) * u
    ];
  };

  const fH = L.foliageSpanH;
  const stemSpecs = [
    {
      name: 'plant_stem_hero',
      radii: [0.024 * S, 0.018 * S, 0.013 * S, 0.007 * S],
      pts: [
        [0.0, L.soilY - 0.04 * S, 0.0],
        [0.018 * S, L.soilY + fH * 0.34, -0.012 * S],
        [-0.014 * S, L.soilY + fH * 0.68, 0.016 * S],
        [0.010 * S, L.soilY + fH * 0.92, -0.006 * S]
      ]
    },
    {
      name: 'plant_stem_left',
      radii: [0.019 * S, 0.014 * S, 0.010 * S, 0.006 * S],
      pts: [
        [-0.028 * S, L.soilY - 0.04 * S, 0.018 * S],
        [-0.068 * S, L.soilY + fH * 0.28, 0.046 * S],
        [-0.105 * S, L.soilY + fH * 0.54, 0.068 * S],
        [-0.132 * S, L.soilY + fH * 0.72, 0.075 * S]
      ]
    },
    {
      name: 'plant_stem_right',
      radii: [0.019 * S, 0.014 * S, 0.010 * S, 0.006 * S],
      pts: [
        [0.032 * S, L.soilY - 0.04 * S, -0.022 * S],
        [0.072 * S, L.soilY + fH * 0.30, -0.048 * S],
        [0.108 * S, L.soilY + fH * 0.58, -0.062 * S],
        [0.128 * S, L.soilY + fH * 0.76, -0.052 * S]
      ]
    },
    {
      name: 'plant_stem_front',
      radii: [0.014 * S, 0.011 * S, 0.008 * S, 0.005 * S],
      pts: [
        [0.016 * S, L.soilY - 0.04 * S, 0.034 * S],
        [0.042 * S, L.soilY + fH * 0.18, 0.072 * S],
        [0.066 * S, L.soilY + fH * 0.36, 0.095 * S],
        [0.078 * S, L.soilY + fH * 0.48, 0.112 * S]
      ]
    }
  ];

  for (const st of stemSpecs) {
    const stemGeo = makeTaperedTube(st.pts, st.radii, 10, 7, { profile: 'round', capEnds: true });
    const stemMesh = markNamedPart(makeMesh(st.name, stemGeo, matStem));
    animGroup.add(stemMesh);
    foliageColliderNodes.push(stemMesh);
    stemGeo.dispose();
  }

  const leafPlans = [
    // Hero stem leaves (lower -> crown)
    { stem: 0, t: 0.34, yawDeg: 25,  pitchDeg: 62, reach: 0.11, w: 0.155, len: 0.23, young: false },
    { stem: 0, t: 0.46, yawDeg: 145, pitchDeg: 58, reach: 0.12, w: 0.160, len: 0.24, young: false },
    { stem: 0, t: 0.58, yawDeg: -95, pitchDeg: 54, reach: 0.11, w: 0.155, len: 0.23, young: false },
    { stem: 0, t: 0.70, yawDeg: 80,  pitchDeg: 48, reach: 0.10, w: 0.145, len: 0.22, young: false },
    { stem: 0, t: 0.80, yawDeg: -20, pitchDeg: 44, reach: 0.09, w: 0.135, len: 0.20, young: true },
    { stem: 0, t: 0.90, yawDeg: 205, pitchDeg: 38, reach: 0.08, w: 0.122, len: 0.18, young: true },
    { stem: 0, t: 0.98, yawDeg: 45,  pitchDeg: 28, reach: 0.06, w: 0.105, len: 0.16, young: true },
    // Left stem leaves
    { stem: 1, t: 0.42, yawDeg: -140, pitchDeg: 66, reach: 0.10, w: 0.145, len: 0.21, young: false },
    { stem: 1, t: 0.62, yawDeg: -50,  pitchDeg: 58, reach: 0.10, w: 0.140, len: 0.20, young: false },
    { stem: 1, t: 0.82, yawDeg: -100, pitchDeg: 48, reach: 0.09, w: 0.128, len: 0.19, young: true },
    { stem: 1, t: 0.98, yawDeg: -165, pitchDeg: 38, reach: 0.07, w: 0.112, len: 0.16, young: true },
    // Right stem leaves
    { stem: 2, t: 0.40, yawDeg: 115,  pitchDeg: 64, reach: 0.10, w: 0.148, len: 0.22, young: false },
    { stem: 2, t: 0.60, yawDeg: 185,  pitchDeg: 56, reach: 0.10, w: 0.142, len: 0.20, young: false },
    { stem: 2, t: 0.82, yawDeg: 65,   pitchDeg: 46, reach: 0.09, w: 0.128, len: 0.18, young: true },
    { stem: 2, t: 0.98, yawDeg: 140,  pitchDeg: 36, reach: 0.07, w: 0.110, len: 0.16, young: true },
    // Front low offshoot leaves
    { stem: 3, t: 0.45, yawDeg: -15,  pitchDeg: 68, reach: 0.08, w: 0.132, len: 0.18, young: false },
    { stem: 3, t: 0.72, yawDeg: 42,   pitchDeg: 60, reach: 0.08, w: 0.125, len: 0.17, young: false },
    { stem: 3, t: 0.96, yawDeg: 10,   pitchDeg: 48, reach: 0.07, w: 0.108, len: 0.15, young: true }
  ];

  for (let i = 0; i < leafPlans.length; i++) {
    const lp = leafPlans[i];
    const stemPt = evalStemPoint(stemSpecs[lp.stem].pts, lp.t);
    const yawRad = (lp.yawDeg * Math.PI) / 180 + (rand() - 0.5) * 0.08;
    const pitchRad = (lp.pitchDeg * Math.PI) / 180 + (rand() - 0.5) * 0.06;
    const reachM = lp.reach * S;
    const tipPt = [
      stemPt[0] + Math.sin(yawRad) * reachM,
      stemPt[1] + reachM * 0.52,
      stemPt[2] + Math.cos(yawRad) * reachM
    ];

    makeStrutBetween(
      `plant_petiole_${i + 1}`,
      stemPt,
      tipPt,
      [0.0065 * S, 0.0042 * S],
      matStem,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 6 }
    );

    const leafW = lp.w * S;
    const leafLen = lp.len * S;
    const leafGeo = makeCurvedPatch(leafW, leafLen, 0.0085 * S, 0.16 * leafW, 0.22 * leafLen, {
      segX: 4, segY: 5, oval: 0.86
    });
    const leafNode = makeGroup(`plant_leaf_node_${i + 1}`);
    leafNode.position.set(tipPt[0], tipPt[1], tipPt[2]);
    leafNode.rotation.order = 'YXZ';
    leafNode.rotation.set(pitchRad, yawRad, (rand() - 0.5) * 0.14);

    const leafMesh = makeMesh(`plant_leaf_${i + 1}`, leafGeo, lp.young ? matLeafYoung : matLeafMain);
    leafMesh.position.set(0, leafLen * 0.44, 0);
    leafNode.add(leafMesh);
    animGroup.add(leafNode);
    foliageColliderNodes.push(leafMesh);
    leafGeo.dispose();
  }

  if (L.hasBrassPlaqueAndLights) {
    const plaqueW = 0.135 * S;
    const plaqueH = 0.062 * S;
    const plaqueD = 0.014 * S;
    const plaqueY = L.potBaseY + L.potH * 0.52;
    const plaqueZ = L.rPotMid + 0.018 * S;

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.006 * S, 2, 2.6));
    const plaqueFrame = markNamedPart(makeMesh('planter_brass_plaque', plaqueFrameGeo, matBrass));
    plaqueFrame.position.set(0, plaqueY, plaqueZ);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    makeStrutBetween(
      'planter_plaque_bracket',
      [0, plaqueY, L.rPotMid - 0.018 * S],
      [0, plaqueY, plaqueZ],
      0.012 * S,
      matBrass,
      { parent: animGroup, embed: 0.008 * S, radialSeg: 8 }
    );

    const matPlaqueDecal = makeCanvasDecal('mat_botanical_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B2118';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F5DFB0';
      ctx2d.font = 'bold 28px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FICUS LYRATA', w * 0.5, h * 0.40, w - 36);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = '18px Georgia, serif';
      ctx2d.fillText('LIB. BOTANICA', w * 0.5, h * 0.72, w - 40);
    }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30 });

    mountSurfaceDecal('planter_plaque_text', plaqueFrame, matPlaqueDecal, [plaqueW * 0.86, plaqueH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const podGeo = makeLatheProfile([
      [0, 0],
      [0.014 * S, 0],
      [0.016 * S, 0.028 * S],
      [0.012 * S, 0.032 * S],
      [0, 0.032 * S]
    ], 10);
    const lensGeo = new THREE.SphereGeometry(0.0125 * S, 8, 6);
    const podAngles = [0.55, 2.65, -1.55];
    for (let i = 0; i < podAngles.length; i++) {
      const ang = podAngles[i];
      const ux = Math.cos(ang) * (L.rPotTop * 0.56);
      const uz = Math.sin(ang) * (L.rPotTop * 0.56);
      const pod = makeMesh(`soil_uplight_pod_${i + 1}`, podGeo, matBrass);
      pod.position.set(ux, L.soilY + 0.008 * S, uz);
      const lens = makeMesh(`soil_uplight_lens_${i + 1}`, lensGeo, matGlow, false);
      lens.position.set(ux, L.soilY + 0.038 * S, uz);
      animGroup.add(pod, lens);
    }
    podGeo.dispose();
    lensGeo.dispose();

    const dewGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
    const dewStems = [
      { idx: 0, t: 0.62, dx: 0.016 * S, dz: 0.012 * S },
      { idx: 2, t: 0.68, dx: -0.014 * S, dz: 0.014 * S }
    ];
    for (let i = 0; i < dewStems.length; i++) {
      const ds = dewStems[i];
      const anchor = evalStemPoint(stemSpecs[ds.idx].pts, ds.t);
      const dew = makeMesh(`canopy_dew_light_${i + 1}`, dewGeo, matGlow, false);
      dew.position.set(anchor[0] + ds.dx, anchor[1], anchor[2] + ds.dz);
      animGroup.add(dew);
    }
    dewGeo.dispose();
  }

  addSocket('rim_tag_slot', animGroup, [0, L.potTopY - 0.018 * S, L.rPotTop + 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('soil_decor_slot', animGroup, [0, L.soilY + 0.022 * S, L.rPotTop * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseColliderNodes, {
    name: 'col_planter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(foliageColliderNodes, {
    name: 'col_plant_canopy',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'foliage'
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