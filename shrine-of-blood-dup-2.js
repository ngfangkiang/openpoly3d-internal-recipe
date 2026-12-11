// Asset: shrine_of_blood | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Dark-fantasy stylized blood altar with stepped obsidian dais, sculpted crimson basin,
// gothic pointed arch, levitating energy core, and optional flanking ritual braziers.

export const meta = {
  id: 'shrine_of_blood',
  name: 'Shrine of Blood',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_altar', 'buff_shrine', 'customizable_colorway'],
  sceneTags: ['dungeon', 'shrine', 'blood', 'altar', 'gothic', 'arcane', 'dark_fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sacrificial blood basin for offerings or ritual VFX',
    top_stack: 'Apex of the gothic blood arch for overhead aura or beacon VFX',
    front_entry: 'Front ritual kneel step for player interaction or floor rune triggers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'weathered_basalt', 'gilded_reliquary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.30,
      max: 2.10,
      step: 0.05
    },
    pillarCount: {
      type: 'select',
      group: 'structure',
      default: 'two_arch',
      options: ['two_arch', 'four_canopy']
    },
    hasBraziers: {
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
      label: 'Obsidian Blood Shrine',
      values: {
        colorway: 'obsidian_crimson',
        accentColor: '',
        altarHeight: 1.65,
        pillarCount: 'two_arch',
        hasBraziers: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Crypt Waystone Altar',
      values: {
        colorway: 'weathered_basalt',
        accentColor: '',
        altarHeight: 1.35,
        pillarCount: 'two_arch',
        hasBraziers: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Sanguine Canopy',
      values: {
        colorway: 'gilded_reliquary',
        accentColor: '',
        altarHeight: 2.05,
        pillarCount: 'four_canopy',
        hasBraziers: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Blood Ritual',
      values: {
        colorway: 'obsidian_crimson',
        accentColor: '#FF2A4B',
        altarHeight: 1.75,
        pillarCount: 'four_canopy',
        hasBraziers: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Gilded Four-Pillar Reliquary',
      values: {
        colorway: 'gilded_reliquary',
        accentColor: '#FF5E3A',
        altarHeight: 1.55,
        pillarCount: 'four_canopy',
        hasBraziers: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'ritual_blood_chalice',
    'gothic_iron_brazier',
    'dungeon_rune_obelisk',
    'crimson_reliquary_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'weathered_basalt', 'gilded_reliquary'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 1.30, 2.10, 1.65);
  const pillarCount = pick(options.pillarCount, ['two_arch', 'four_canopy'], 'two_arch');
  const hasBraziers = options.hasBraziers !== undefined ? Boolean(options.hasBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarHeight, pillarCount, hasBraziers, nightMode, scale: scaleVal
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
    obsidian_crimson: {
      stone: '#343844',
      trim: '#565D6E',
      iron: '#262B34',
      brass: '#C99642',
      cloth: '#7A1B2B',
      wax: '#E8DCC8',
      blood: '#8F0E22',
      core: '#FF2A4B'
    },
    weathered_basalt: {
      stone: '#525864',
      trim: '#7C8492',
      iron: '#363C46',
      brass: '#A88952',
      cloth: '#68202C',
      wax: '#DFD4C0',
      blood: '#9E1428',
      core: '#FF3B5C'
    },
    gilded_reliquary: {
      stone: '#3D3846',
      trim: '#6A6274',
      iron: '#2F2C38',
      brass: '#DFB04E',
      cloth: '#8E1E32',
      wax: '#F2E7D3',
      blood: '#A3122A',
      core: '#FF4560'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const isFourCanopy = pillarCount === 'four_canopy';
  const rDais1 = 0.86 * S;
  const dais1H = 0.14 * S;
  const rDais2 = 0.68 * S;
  const dais2H = 0.13 * S;
  const deckY = dais1H + dais2H;
  const pedestalH = 0.62 * S;
  const rPedestal = 0.25 * S;
  const basinBaseY = deckY + pedestalH;
  const basinH = 0.21 * S;
  const rBasin = 0.36 * S;
  const basinPoolY = basinBaseY + basinH * 0.68;
  const archSpanX = 0.56 * S;
  const archZ = -0.24 * S;
  const pillarBaseY = deckY;
  const pillarShaftH = (altarHeight - 0.62) * S;
  const archSpringY = pillarBaseY + pillarShaftH;
  const archTopY = archSpringY + 0.54 * S;
  const orbY = basinBaseY + basinH + 0.30 * S;
  const frontPillarX = 0.48 * S;
  const frontPillarZ = 0.32 * S;
  const frontPillarH = pillarShaftH * 0.72;
  const brazierX = 0.96 * S;
  const brazierZ = 0.48 * S;
  const brazierH = 0.74 * S;
  const rBrazier = 0.18 * S;

  const L = strictLayout({
    S,
    rDais1,
    dais1H,
    rDais2,
    dais2H,
    deckY,
    pedestalH,
    rPedestal,
    basinBaseY,
    basinH,
    rBasin,
    basinPoolY,
    archSpanX,
    archZ,
    pillarBaseY,
    pillarShaftH,
    archSpringY,
    archTopY,
    orbY,
    frontPillarX,
    frontPillarZ,
    frontPillarH,
    brazierX,
    brazierZ,
    brazierH,
    rBrazier
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_shrine_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.05,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_shrine_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.50,
    metalness: 0.02
  });
  const matBloodPool = makeMat('mat_shrine_blood_pool', 'glass_clear', {
    color: pal.blood,
    roughness: 0.10,
    metalness: 0.12,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: pal.blood,
    dayEmissiveIntensity: 0.14,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  const matBloodCore = makeMat('mat_shrine_blood_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matBloodCore, {
    pulseHz: 0.85,
    pulseAmpRange: [0.85, 1.25]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_trim) matByName.mat_shrine_trim.color.set(p.trim);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_wax) matByName.mat_shrine_wax.color.set(p.wax);
    if (matByName.mat_shrine_blood_pool) {
      matByName.mat_shrine_blood_pool.color.set(p.blood);
      setDayEmissive(matByName.mat_shrine_blood_pool, p.blood, 0.14);
      setNightEmissive(matByName.mat_shrine_blood_pool, cHex, 0.85);
    }
    if (matByName.mat_shrine_blood_core) {
      matByName.mat_shrine_blood_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_blood_core, cHex, 0.32);
      setNightEmissive(matByName.mat_shrine_blood_core, cHex, 1.45);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Obsidian Dais & Front Ritual Step
  const dais1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDais1), L.dais1H, 0.016 * S, {
    axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2
  }));
  const dais1Mesh = markNamedPart(makeMesh('shrine_dais_lower', dais1Geo, matStone));
  dais1Mesh.position.set(0, L.dais1H * 0.5, 0);
  animGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctagonPts(L.rDais2), L.dais2H, 0.015 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const dais2Mesh = markNamedPart(makeMesh('shrine_dais_upper', dais2Geo, matTrim));
  dais2Mesh.position.set(0, L.dais1H + L.dais2H * 0.5, 0);
  animGroup.add(dais2Mesh);
  dais2Geo.dispose();

  const stepLowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.58 * S, L.dais1H * 0.86, 0.24 * S, 0.016 * S, 2, 2.4));
  const stepLower = markNamedPart(makeMesh('shrine_front_step', stepLowerGeo, matStone));
  stepLower.position.set(0, L.dais1H * 0.43, L.rDais1 - 0.02 * S);
  animGroup.add(stepLower);
  stepLowerGeo.dispose();

  const runnelStripGeo = makeRoundedBox(0.056 * S, 0.014 * S, L.rDais2 * 1.48, 0.006 * S, 1, 2.6);
  const runnelFront = makeMesh('shrine_blood_runnel_z', runnelStripGeo, matBloodPool, false);
  runnelFront.position.set(0, L.deckY + 0.005 * S, 0.02 * S);
  animGroup.add(runnelFront);
  runnelStripGeo.dispose();

  const runnelBorderGeo = makeRoundedBox(0.096 * S, 0.012 * S, L.rDais2 * 1.54, 0.005 * S, 1, 2.6);
  const runnelBorder = makeMesh('shrine_runnel_border', runnelBorderGeo, matIron);
  runnelBorder.position.set(0, L.deckY + 0.002 * S, 0.02 * S);
  animGroup.add(runnelBorder);
  runnelBorderGeo.dispose();

  // 2. Central Pedestal, Carved Ribs & Ritual Altar Drape
  const pedProfile = [
    [0, 0],
    [L.rPedestal * 1.24, 0],
    [L.rPedestal * 1.20, 0.07 * S],
    [L.rPedestal * 0.96, 0.13 * S],
    [L.rPedestal * 0.84, L.pedestalH * 0.52],
    [L.rPedestal * 0.94, L.pedestalH * 0.84],
    [L.rPedestal * 1.18, L.pedestalH * 0.94],
    [L.rPedestal * 1.16, L.pedestalH],
    [0, L.pedestalH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile(pedProfile, 8));
  const pedMesh = markNamedPart(makeMesh('shrine_altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.deckY - 0.01 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.pedestalH * 0.84, 0.088 * S, 0.012 * S, 2, 2.5, 0.86));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = makeMesh(`shrine_pedestal_buttress_${i + 1}`, ribGeo, matTrim);
    rib.position.set(Math.cos(a) * L.rPedestal * 0.96, L.deckY + L.pedestalH * 0.44, Math.sin(a) * L.rPedestal * 0.96);
    rib.rotation.y = -a + Math.PI / 2;
    animGroup.add(rib);

    const stud = makeMesh(`shrine_pedestal_rivet_${i + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rPedestal * 1.12, L.deckY + L.pedestalH * 0.72, Math.sin(a) * L.rPedestal * 1.12);
    animGroup.add(stud);
  }
  ribGeo.dispose();

  const drapeGeo = makeSubdividedSheet(0.24 * S, L.pedestalH * 0.78, 0.014 * S, {
    segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
    curveZ: 0.025 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: true
  });
  for (const [dTag, dz, rotY] of [['front', L.rPedestal * 0.98, 0], ['back', -L.rPedestal * 0.98, Math.PI]]) {
    const drape = markNamedPart(makeMesh(`shrine_altar_drape_${dTag}`, drapeGeo, matCloth));
    drape.position.set(0, L.deckY + L.pedestalH * 0.56, dz);
    drape.rotation.y = rotY;
    animGroup.add(drape);

    const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.8));
    const hemBar = makeMesh(`shrine_drape_hem_${dTag}`, hemBarGeo, matBrass);
    hemBar.position.set(0, L.deckY + L.pedestalH * 0.17, dz + (dz > 0 ? 0.018 * S : -0.018 * S));
    animGroup.add(hemBar);
    hemBarGeo.dispose();
  }
  drapeGeo.dispose();

  // 3. Sculpted Hollow Sacrificial Blood Basin & Overflow Trickles
  const basinProfile = [
    [0, 0],
    [L.rPedestal * 1.04, 0],
    [L.rBasin * 0.92, L.basinH * 0.42],
    [L.rBasin * 1.06, L.basinH * 0.84],
    [L.rBasin * 1.04, L.basinH],
    [L.rBasin * 0.84, L.basinH],
    [L.rBasin * 0.78, L.basinH * 0.58],
    [L.rBasin * 0.45, L.basinH * 0.42],
    [0, L.basinH * 0.40]
  ];
  const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile(basinProfile, 16));
  const basinMesh = markNamedPart(makeMesh('shrine_blood_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.basinBaseY - 0.015 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolProfile = [
    [0, 0],
    [L.rBasin * 0.80, 0],
    [L.rBasin * 0.82, 0.024 * S],
    [L.rBasin * 0.55, 0.032 * S],
    [0, 0.036 * S]
  ];
  const poolGeo = makeLatheProfile(poolProfile, 16);
  const poolMesh = markNamedPart(makeMesh('shrine_blood_pool', poolGeo, matBloodPool, false));
  poolMesh.position.set(0, L.basinPoolY, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const clawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.basinH * 0.92, 0.064 * S, 0.010 * S, 2, 2.5, 1.15));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const claw = makeMesh(`shrine_basin_claw_${i + 1}`, clawGeo, matIron);
    claw.position.set(Math.cos(a) * L.rBasin * 0.98, L.basinBaseY + L.basinH * 0.48, Math.sin(a) * L.rBasin * 0.98);
    claw.rotation.y = -a + Math.PI / 2;
    animGroup.add(claw);
  }
  clawGeo.dispose();

  const trickleGeo = makeTaperedTube(
    [
      [0, L.basinBaseY + L.basinH * 0.86, L.rBasin * 0.92],
      [0, L.basinBaseY + L.basinH * 0.35, L.rBasin * 1.04],
      [0, L.deckY + L.pedestalH * 0.58, L.rPedestal * 1.12],
      [0, L.deckY + 0.02 * S, L.rPedestal * 1.24]
    ],
    [0.020 * S, 0.017 * S, 0.014 * S, 0.024 * S],
    12, 8
  );
  const trickleMesh = makeMesh('shrine_blood_trickle_front', trickleGeo, matBloodPool, false);
  animGroup.add(trickleMesh);
  trickleGeo.dispose();

  // 4. Levitating Blood Relic Core (core_pivot — Standard Energy Core Contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.75 }
  }));

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.14 * S, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const crystalMesh = markNamedPart(makeMesh('shrine_blood_crystal', crystalGeo, matBloodCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const haloOuterGeo = new THREE.TorusGeometry(0.22 * S, 0.014 * S, 8, 20);
  const haloOuter = makeMesh('shrine_core_halo_outer', haloOuterGeo, matBrass, false);
  haloOuter.rotation.set(0.45, 0.25, 0.35);
  haloOuter.userData.allowFloat = true;
  corePivot.add(haloOuter);
  haloOuterGeo.dispose();

  const haloInnerGeo = new THREE.TorusGeometry(0.175 * S, 0.011 * S, 8, 18);
  const haloInner = makeMesh('shrine_core_halo_inner', haloInnerGeo, matIron, false);
  haloInner.rotation.set(-0.55, 0.60, -0.20);
  haloInner.userData.allowFloat = true;
  corePivot.add(haloInner);
  haloInnerGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  shardGeo.scale(0.7, 1.4, 0.7);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.3;
    const shard = makeMesh(`shrine_orbit_shard_${i + 1}`, shardGeo, matBloodCore, false);
    shard.position.set(Math.cos(a) * 0.23 * S, (i % 2 === 0 ? 0.05 : -0.05) * S, Math.sin(a) * 0.23 * S);
    shard.rotation.set(0.3 * i, a, 0.4);
    shard.userData.allowFloat = true;
    corePivot.add(shard);
  }
  shardGeo.dispose();

  // 5. Twin Gothic Pillars, Pointed Blood Arch & Keystone Medallion
  const pPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.014 * S, 2, 2.4));
  const pShaftProfile = [
    [0, 0],
    [0.098 * S, 0],
    [0.088 * S, L.pillarShaftH * 0.45],
    [0.084 * S, L.pillarShaftH * 0.92],
    [0.105 * S, L.pillarShaftH],
    [0, L.pillarShaftH]
  ];
  const pShaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(pShaftProfile, 8));
  const pCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.11 * S, 0.25 * S, 0.014 * S, 2, 2.4, 1.12));
  const collarGeo = new THREE.TorusGeometry(0.098 * S, 0.018 * S, 8, 12);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.archSpanX;

    const pPlinth = makeMesh(`shrine_pillar_plinth_${sideTag}`, pPlinthGeo, matTrim);
    pPlinth.position.set(px, L.pillarBaseY + 0.065 * S, L.archZ);
    animGroup.add(pPlinth);

    const pShaft = markNamedPart(makeMesh(`shrine_pillar_shaft_${sideTag}`, pShaftGeo, matStone));
    pShaft.position.set(px, L.pillarBaseY + 0.12 * S, L.archZ);
    animGroup.add(pShaft);

    const pCollar = makeMesh(`shrine_pillar_collar_${sideTag}`, collarGeo, matIron);
    pCollar.rotation.x = Math.PI / 2;
    pCollar.position.set(px, L.pillarBaseY + L.pillarShaftH * 0.56, L.archZ);
    animGroup.add(pCollar);

    const pCap = makeMesh(`shrine_pillar_cap_${sideTag}`, pCapGeo, matTrim);
    pCap.position.set(px, L.archSpringY + 0.04 * S, L.archZ);
    animGroup.add(pCap);

    const archRibGeo = makeTaperedTube(
      [
        [px, L.archSpringY + 0.04 * S, L.archZ],
        [px * 0.86, L.archSpringY + 0.26 * S, L.archZ],
        [px * 0.46, L.archSpringY + 0.46 * S, L.archZ],
        [0, L.archTopY, L.archZ]
      ],
      [0.088 * S, 0.080 * S, 0.072 * S, 0.068 * S],
      14, 8, { profile: 'rect', aspect: 1.15 }
    );
    const archRib = markNamedPart(makeMesh(`shrine_arch_rib_${sideTag}`, archRibGeo, matStone));
    animGroup.add(archRib);
    archRibGeo.dispose();

    const innerTrimGeo = makeTaperedTube(
      [
        [px * 0.90, L.archSpringY + 0.02 * S, L.archZ],
        [px * 0.76, L.archSpringY + 0.22 * S, L.archZ],
        [px * 0.38, L.archSpringY + 0.40 * S, L.archZ],
        [0, L.archTopY - 0.07 * S, L.archZ]
      ],
      [0.024 * S, 0.022 * S, 0.020 * S, 0.022 * S],
      12, 6
    );
    const innerTrim = makeMesh(`shrine_arch_trim_${sideTag}`, innerTrimGeo, matBrass);
    animGroup.add(innerTrim);
    innerTrimGeo.dispose();
  }
  pPlinthGeo.dispose();
  pShaftGeo.dispose();
  pCapGeo.dispose();
  collarGeo.dispose();

  // Keystone Medallion, Finial & Back-3/4 Cross-Brace Detail
  const keystoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.14 * S, 0.14 * S],
      [0.14 * S, 0.14 * S],
      [0.11 * S, -0.11 * S],
      [0, -0.18 * S],
      [-0.11 * S, -0.11 * S]
    ],
    0.16 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }
  ));
  const keystoneMesh = markNamedPart(makeMesh('shrine_arch_keystone', keystoneGeo, matTrim));
  keystoneMesh.position.set(0, L.archTopY + 0.02 * S, L.archZ);
  animGroup.add(keystoneMesh);
  keystoneGeo.dispose();

  const finialProfile = [
    [0, 0],
    [0.070 * S, 0],
    [0.048 * S, 0.05 * S],
    [0.082 * S, 0.12 * S],
    [0.036 * S, 0.21 * S],
    [0.010 * S, 0.32 * S],
    [0, 0.34 * S]
  ];
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 8));
  const finialMesh = markNamedPart(makeMesh('shrine_arch_finial', finialGeo, matIron));
  finialMesh.position.set(0, L.archTopY + 0.14 * S, L.archZ);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  makeStrutBetween(
    'shrine_rear_brace_l',
    [L.archSpanX, L.pillarBaseY + L.pillarShaftH * 0.45, L.archZ - 0.06 * S],
    [0, L.pillarBaseY + L.pillarShaftH * 0.85, L.archZ - 0.06 * S],
    0.018 * S, matIron, { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween(
    'shrine_rear_brace_r',
    [-L.archSpanX, L.pillarBaseY + L.pillarShaftH * 0.45, L.archZ - 0.06 * S],
    [0, L.pillarBaseY + L.pillarShaftH * 0.85, L.archZ - 0.06 * S],
    0.018 * S, matIron, { embed: 0.02 * S, parent: animGroup }
  );

  // Blood Sigil Canvas Decals on Front & Rear Keystone Faces
  const matSigilDecal = makeCanvasDecal('mat_shrine_sigil_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#241B26';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF2A4B';
    ctx2d.lineWidth = w * 0.032;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.62);
    ctx2d.lineTo(cx + r * 0.46, cy + r * 0.28);
    ctx2d.lineTo(cx - r * 0.46, cy + r * 0.28);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF2A4B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - r * 0.34);
    ctx2d.quadraticCurveTo(cx + r * 0.24, cy + r * 0.06, cx, cy + r * 0.32);
    ctx2d.quadraticCurveTo(cx - r * 0.24, cy + r * 0.06, cx, cy - r * 0.34);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.22,
    dayEmissive: '#A3122A',
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  mountSurfaceDecal('shrine_keystone_sigil_front', keystoneMesh, matSigilDecal, [0.18 * S, 0.18 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('shrine_keystone_sigil_back', keystoneMesh, matSigilDecal, [0.18 * S, 0.18 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 6. Optional Four-Pillar Canopy Extension (Structure Knob: pillarCount === 'four_canopy')
  if (isFourCanopy) {
    const fShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.frontPillarH, 0.14 * S, 0.016 * S, 2, 2.5, 0.82));
    const fCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 0)));
    fCapGeo.scale(0.95, 1.35, 0.95);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const fx = sx * L.frontPillarX;
      const fShaft = markNamedPart(makeMesh(`shrine_front_obelisk_${sideTag}`, fShaftGeo, matStone));
      fShaft.position.set(fx, L.deckY + L.frontPillarH * 0.5 - 0.01 * S, L.frontPillarZ);
      animGroup.add(fShaft);

      const fCap = makeMesh(`shrine_front_obelisk_cap_${sideTag}`, fCapGeo, matBrass);
      fCap.position.set(fx, L.deckY + L.frontPillarH + 0.07 * S, L.frontPillarZ);
      animGroup.add(fCap);

      makeStrutBetween(
        `shrine_canopy_buttress_${sideTag}`,
        [fx, L.deckY + L.frontPillarH * 0.86, L.frontPillarZ],
        [sx * L.archSpanX, L.archSpringY - 0.06 * S, L.archZ],
        [0.024 * S, 0.028 * S], matIron, { embed: 0.025 * S, parent: animGroup }
      );

      const chainGeo = makeTaperedTube(
        [
          [fx, L.deckY + L.frontPillarH * 0.72, L.frontPillarZ],
          [(fx + sx * L.archSpanX) * 0.5, L.deckY + L.frontPillarH * 0.58, (L.frontPillarZ + L.archZ) * 0.5],
          [sx * L.archSpanX, L.pillarBaseY + L.pillarShaftH * 0.62, L.archZ]
        ],
        0.012 * S, 10, 6
      );
      const chain = makeMesh(`shrine_canopy_chain_${sideTag}`, chainGeo, matIron);
      animGroup.add(chain);
      chainGeo.dispose();
    }
    fShaftGeo.dispose();
    fCapGeo.dispose();
  }

  // 7. Asymmetric Hero Details: Wax Candle Cluster (Right-Front Dais) & Leaning Stone Tablet (Left-Front)
  const candleSpecs = [
    [0.36 * S, 0.14 * S, 0.34 * S, 0.030 * S],
    [0.43 * S, 0.095 * S, 0.27 * S, 0.026 * S],
    [0.31 * S, 0.08 * S, 0.41 * S, 0.024 * S]
  ];
  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  flameGeo.scale(0.65, 1.65, 0.65);

  for (const [idx, [cx, ch, cz, rCandle]] of candleSpecs.entries()) {
    const cProfile = [
      [0, 0],
      [rCandle * 1.15, 0],
      [rCandle, ch * 0.85],
      [rCandle * 0.92, ch],
      [0, ch]
    ];
    const cGeo = makeLatheProfile(cProfile, 8);
    const candle = makeMesh(`shrine_candle_${idx + 1}`, cGeo, matWax);
    candle.position.set(cx, L.deckY - 0.006 * S, cz);
    candle.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI, (rand() - 0.5) * 0.06);
    animGroup.add(candle);
    cGeo.dispose();

    const flame = makeMesh(`shrine_candle_flame_${idx + 1}`, flameGeo, matBloodCore, false);
    flame.position.set(cx, L.deckY + ch + 0.018 * S, cz);
    animGroup.add(flame);
  }
  flameGeo.dispose();

  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.044 * S, 0.010 * S, 1, 2.6, 0.88));
  const tablet = makeMesh('shrine_offering_tablet', tabletGeo, matTrim);
  tablet.position.set(-0.39 * S, L.deckY + 0.11 * S, 0.32 * S);
  tablet.rotation.set(-0.14, 0.42, 0.04);
  animGroup.add(tablet);
  tabletGeo.dispose();

  // 8. Optional Flanking Wrought-Iron Ritual Braziers (Structure Knob: hasBraziers)
  if (hasBraziers) {
    const bowlProfile = [
      [0, 0],
      [L.rBrazier * 0.48, 0],
      [L.rBrazier * 0.98, 0.08 * S],
      [L.rBrazier * 1.06, 0.15 * S],
      [L.rBrazier * 0.90, 0.15 * S],
      [L.rBrazier * 0.78, 0.07 * S],
      [0, 0.06 * S]
    ];
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, 12));
    const emberGeo = makeSmoothBlob(L.rBrazier * 0.66, {
      wSeg: 10, hSeg: 7, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 19
    });
    const fireTongueGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    fireTongueGeo.scale(0.68, 1.85, 0.68);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const bx = sx * L.brazierX;
      const bz = L.brazierZ;
      const bowlY = L.brazierH - 0.15 * S;

      const bowl = markNamedPart(makeMesh(`shrine_brazier_bowl_${sideTag}`, bowlGeo, matIron));
      bowl.position.set(bx, bowlY, bz);
      animGroup.add(bowl);

      const ember = makeMesh(`shrine_brazier_ember_${sideTag}`, emberGeo, matBloodCore, false);
      ember.position.set(bx, bowlY + 0.10 * S, bz);
      animGroup.add(ember);

      const fire = makeMesh(`shrine_brazier_flame_${sideTag}`, fireTongueGeo, matBloodCore, false);
      fire.position.set(bx, bowlY + 0.22 * S, bz);
      animGroup.add(fire);

      for (let leg = 0; leg < 3; leg++) {
        const a = (leg / 3) * Math.PI * 2 + (sx > 0 ? 0.25 : -0.25);
        const footR = L.rBrazier * 1.08;
        const topR = L.rBrazier * 0.56;
        makeStrutBetween(
          `shrine_brazier_leg_${sideTag}_${leg + 1}`,
          [bx + Math.cos(a) * footR, 0.015 * S, bz + Math.sin(a) * footR],
          [bx + Math.cos(a) * topR, bowlY + 0.04 * S, bz + Math.sin(a) * topR],
          [0.016 * S, 0.014 * S], matIron, { embedA: 0.015 * S, embedB: 0.025 * S, parent: animGroup }
        );
      }

      const ringGeo = new THREE.TorusGeometry(L.rBrazier * 0.72, 0.012 * S, 8, 14);
      const ring = makeMesh(`shrine_brazier_ring_${sideTag}`, ringGeo, matBrass);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(bx, bowlY * 0.48, bz);
      animGroup.add(ring);
      ringGeo.dispose();
    }
    bowlGeo.dispose();
    emberGeo.dispose();
    fireTongueGeo.dispose();
  }

  rivetGeo.dispose();

  // 9. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.basinPoolY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.archTopY + 0.48 * S, L.archZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rDais1 + 0.16 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([dais1Mesh, dais2Mesh, stepLower], {
    name: 'col_shrine_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedMesh, basinMesh, keystoneMesh], {
    name: 'col_shrine_arch_body',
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