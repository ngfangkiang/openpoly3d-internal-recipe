// Asset: organic_growth_pod | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted exoplanet bio-pod with articulated calyx petals, translucent chamber & glowing embryo core

export const meta = {
  id: 'organic_growth_pod',
  name: 'Organic Growth Pod',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bioluminescent_night', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'organic', 'growth_pod', 'bioluminescent', 'sci_fi', 'nature', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach point in front of the growth pod crest',
    roof_mount: 'Top crown anchor above the translucent bio-chamber for status VFX or spore mist',
    interior_socket: 'Center of the suspended glowing bio-core for relic or specimen attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biolum_teal',
      options: ['biolum_teal', 'xenon_violet', 'amber_spore']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.80,
      max: 3.00,
      step: 0.15
    },
    hasSporeCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bloomAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bioluminescent Teal Pod',
      values: { colorway: 'biolum_teal', accentColor: '', podHeight: 2.35, hasSporeCluster: true, bloomAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Amber Bud',
      values: { colorway: 'amber_spore', accentColor: '', podHeight: 1.80, hasSporeCluster: false, bloomAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Xenon Bloom',
      values: { colorway: 'xenon_violet', accentColor: '', podHeight: 3.00, hasSporeCluster: true, bloomAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nocturnal Bio-Incubator',
      values: { colorway: 'biolum_teal', accentColor: '#00E5FF', podHeight: 2.50, hasSporeCluster: true, bloomAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Open Husk',
      values: { colorway: 'xenon_violet', accentColor: '#FF3B6B', podHeight: 2.20, hasSporeCluster: false, bloomAmount: 0.90, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alien_spore_tree',
    'bioluminescent_crystal_cluster',
    'exoplanet_research_beacon',
    'alien_fungal_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biolum_teal', 'xenon_violet', 'amber_spore'], 'biolum_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.80, 3.00, 2.35);
  const hasSporeCluster = options.hasSporeCluster !== undefined ? Boolean(options.hasSporeCluster) : true;
  const bloomAmount = clamp(options.bloomAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasSporeCluster, bloomAmount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    biolum_teal:  { chitin: '#2A5C6B', trim: '#5FA89C', root: '#3B4A54', stone: '#4B5260', metal: '#88A6B8', glass: '#8FD3F4', core: '#00E5FF', gel: '#1B8FA6' },
    xenon_violet: { chitin: '#4B3266', trim: '#8C63AD', root: '#3F354D', stone: '#4E4B5C', metal: '#A695BD', glass: '#C7A6F5', core: '#FF3B6B', gel: '#7D2C6E' },
    amber_spore:  { chitin: '#5E4B32', trim: '#B3884C', root: '#4A3A28', stone: '#57524A', metal: '#C49A52', glass: '#F5D598', core: '#FF9E2C', gel: '#A6631B' }
  };
  const pal = PALETTES[colorway] || PALETTES.biolum_teal;
  const coreHex = resolveHex(accentColor, pal.core);

  const totalH = podHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 1.06 * S;
  const calyxBotY = plinthH - 0.04 * S;
  const calyxH = totalH * 0.32;
  const calyxTopY = calyxBotY + calyxH;
  const rCalyxBase = 0.44 * S;
  const rCalyxRim = 0.56 * S;
  const chamberH = totalH * 0.56;
  const rChamber = 0.48 * S;
  const chamberBotY = calyxTopY - 0.08 * S;
  const chamberTopY = chamberBotY + chamberH;
  const coreY = chamberBotY + chamberH * 0.48;
  const rCore = 0.19 * S;
  const petalLen = chamberH * 0.96;

  const L = strictLayout({
    S,
    totalH,
    plinthH,
    rPlinth,
    calyxBotY,
    calyxH,
    calyxTopY,
    rCalyxBase,
    rCalyxRim,
    chamberH,
    rChamber,
    chamberBotY,
    chamberTopY,
    coreY,
    rCore,
    petalLen,
    hasSporeCluster
  });

  const matStone = makeMat('mat_pod_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.90,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matRoot = makeMat('mat_pod_root', 'wood_natural', {
    color: pal.root,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'bark'
  });
  const matChitin = makeMat('mat_pod_chitin', 'primary_surface', {
    color: pal.chitin,
    roughness: 0.46,
    metalness: 0.06,
    microKind: 'scales'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.40,
    metalness: 0.08,
    microKind: 'hide_wrinkle'
  });
  const matMetal = makeMat('mat_pod_mineral', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matBioGel = makeMat('mat_pod_gel', 'organic_skin', {
    color: pal.gel,
    roughness: 0.16,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 0.48 : 0.12,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.48,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_pod_membrane', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.15] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biolum_teal;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_stone) matByName.mat_pod_stone.color.set(p.stone);
    if (matByName.mat_pod_root) matByName.mat_pod_root.color.set(p.root);
    if (matByName.mat_pod_chitin) matByName.mat_pod_chitin.color.set(p.chitin);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_mineral) matByName.mat_pod_mineral.color.set(p.metal);
    if (matByName.mat_pod_membrane) matByName.mat_pod_membrane.color.set(p.glass);
    if (matByName.mat_pod_gel) {
      matByName.mat_pod_gel.color.set(p.gel);
      setDayEmissive(matByName.mat_pod_gel, cHex, 0.12);
      setNightEmissive(matByName.mat_pod_gel, cHex, 0.48);
    }
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(cHex);
      setDayEmissive(matByName.mat_pod_core, cHex, 0.24);
      setNightEmissive(matByName.mat_pod_core, cHex, 1.45);
    }
  });

  // 1. Stepped Exoplanet Plinth & Mineral Rim
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.28],
    [L.rPlinth * 0.92, L.plinthH * 0.78],
    [L.rPlinth * 0.78, L.plinthH],
    [0, L.plinthH + 0.04 * S]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('pod_plinth_base', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rPlinth * 0.64, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.08, scaleY: 0.26, scaleZ: 1.04, seed: 11
  });
  const moundMesh = makeMesh('pod_soil_mound', moundGeo, matRoot);
  moundMesh.position.set(0, L.plinthH * 0.88, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // 2. Sculpted Calyx Cup & Bio-Gel Basin
  const calyxGeo = makeLatheProfile([
    [0, 0],
    [L.rCalyxBase * 0.85, 0],
    [L.rCalyxBase * 1.12, L.calyxH * 0.22],
    [L.rCalyxRim * 1.06, L.calyxH * 0.62],
    [L.rCalyxRim * 1.02, L.calyxH * 0.90],
    [L.rCalyxRim * 0.92, L.calyxH],
    [L.rCalyxRim * 0.82, L.calyxH * 0.88],
    [L.rCalyxRim * 0.74, L.calyxH * 0.65],
    [0, L.calyxH * 0.58]
  ], 24);
  const calyxMesh = markNamedPart(makeMesh('pod_calyx_cup', calyxGeo, matChitin));
  calyxMesh.position.set(0, L.calyxBotY, 0);
  animGroup.add(calyxMesh);
  calyxGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCalyxRim * 1.08, 0.01 * S],
    [L.rCalyxRim * 1.13, 0.065 * S],
    [L.rCalyxRim * 1.05, 0.12 * S],
    [0, 0.12 * S]
  ], 24);
  const collarMesh = makeMesh('pod_calyx_collar', collarGeo, matTrim);
  collarMesh.position.set(0, L.calyxBotY + L.calyxH * 0.68, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gelGeo = makeLatheProfile([
    [0, 0],
    [L.rCalyxRim * 0.80, 0],
    [L.rCalyxRim * 0.78, 0.06 * S],
    [L.rCalyxRim * 0.50, 0.08 * S],
    [0, 0.09 * S]
  ], 20);
  const gelMesh = markNamedPart(makeMesh('pod_nutrient_pool', gelGeo, matBioGel, false));
  gelMesh.position.set(0, L.calyxBotY + L.calyxH * 0.76, 0);
  animGroup.add(gelMesh);
  gelGeo.dispose();

  // Front calyx crest medallion + 512px bio-glyph decal
  const crestHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.06 * S, 0.02 * S, 2, 2.4));
  const crestHost = markNamedPart(makeMesh('pod_front_crest', crestHostGeo, matMetal));
  crestHost.position.set(0, L.calyxBotY + L.calyxH * 0.44, L.rCalyxRim * 1.03);
  crestHost.rotation.x = -0.14;
  animGroup.add(crestHost);
  crestHostGeo.dispose();

  const matBioGlyph = makeCanvasDecal('mat_pod_bio_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'elven_filigree', {
      bgColor: pal.chitin,
      primaryColor: pal.trim,
      accentColor: coreHex
    });
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.28,
    metalness: 0.20,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.15,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('pod_crest_decal', crestHost, matBioGlyph, [0.19 * S, 0.19 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Five Flared Organic Root Buttresses (with Hero Asymmetric Thick Root)
  const rootAngles = [0.35, 1.52, 2.74, 3.92, 5.18];
  for (let i = 0; i < rootAngles.length; i++) {
    const ang = rootAngles[i];
    const isHero = i === 0;
    const rStart = L.rCalyxBase * 0.82;
    const rMid = L.rPlinth * (isHero ? 0.72 : 0.64);
    const rEnd = L.rPlinth * (isHero ? 0.90 : 0.84);
    const pts = [
      [Math.sin(ang) * rStart, L.calyxBotY + L.calyxH * 0.42, Math.cos(ang) * rStart],
      [Math.sin(ang + 0.08) * rMid, L.plinthH + 0.18 * S, Math.cos(ang + 0.08) * rMid],
      [Math.sin(ang - 0.05) * rEnd, L.plinthH * 0.45, Math.cos(ang - 0.05) * rEnd],
      [Math.sin(ang - 0.08) * (rEnd - 0.05 * S), 0.02 * S, Math.cos(ang - 0.08) * (rEnd - 0.05 * S)]
    ];
    const rThick = (isHero ? 0.115 : 0.085) * S;
    const rootGeo = makeTaperedTube(pts, [rThick, rThick * 0.85, rThick * 0.62, rThick * 0.35], 12, 8, { capEnds: true });
    const rootMesh = markNamedPart(makeMesh(`pod_root_${i + 1}`, rootGeo, matRoot));
    animGroup.add(rootMesh);
    rootGeo.dispose();

    const nodeMesh = makeMesh(`pod_root_node_${i + 1}`, new THREE.SphereGeometry(0.036 * S, 8, 6), matCore, false);
    nodeMesh.position.set(Math.sin(ang + 0.08) * (rMid + 0.02 * S), L.plinthH + 0.24 * S, Math.cos(ang + 0.08) * (rMid + 0.02 * S));
    animGroup.add(nodeMesh);
  }

  // 4. Translucent Amniotic Growth Chamber + Crown Ring
  const chamberGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber * 0.78, 0],
    [L.rChamber * 0.98, L.chamberH * 0.26],
    [L.rChamber * 1.02, L.chamberH * 0.56],
    [L.rChamber * 0.82, L.chamberH * 0.84],
    [L.rChamber * 0.36, L.chamberH * 0.97],
    [0, L.chamberH]
  ], 24);
  const chamberMesh = markNamedPart(makeMesh('pod_glass_dome', chamberGeo, matGlass, false));
  chamberMesh.position.set(0, L.chamberBotY, 0);
  chamberMesh.renderOrder = 4;
  animGroup.add(chamberMesh);
  chamberGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, 0],
    [0.18 * S, 0],
    [0.21 * S, 0.045 * S],
    [0.14 * S, 0.095 * S],
    [0, 0.11 * S]
  ], 18);
  const crownMesh = markNamedPart(makeMesh('pod_chamber_crown', crownGeo, matMetal));
  crownMesh.position.set(0, L.chamberTopY - 0.05 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // 5. Suspended Bioluminescent Embryo Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 10, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
  }));

  const embryoGeo = makeImplicitBlob([
    { pos: [0, 0.08 * S, 0], r: L.rCore * 0.88, blend: 0.09 * S },
    { pos: [0, -0.09 * S, 0.03 * S], r: L.rCore * 0.70, blend: 0.09 * S },
    { pos: [0.06 * S, 0.01 * S, -0.04 * S], r: L.rCore * 0.52, blend: 0.08 * S },
    { pos: [-0.06 * S, -0.02 * S, 0.04 * S], r: L.rCore * 0.48, blend: 0.08 * S }
  ], { resolution: 16, blend: 0.08 * S, noiseAmp: 0.012 * S, seed: 23 });
  const embryoMesh = markNamedPart(makeMesh('pod_core_embryo', embryoGeo, matCore, false));
  embryoMesh.userData.allowFloat = true;
  corePivot.add(embryoMesh);
  embryoGeo.dispose();

  const nucleusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.46, 0)));
  const nucleusMesh = makeMesh('pod_core_nucleus', nucleusGeo, matMetal, false);
  nucleusMesh.position.set(0, 0.02 * S, 0);
  nucleusMesh.userData.allowFloat = true;
  corePivot.add(nucleusMesh);
  nucleusGeo.dispose();

  // Organic umbilical tether from basin floor to embryo core
  const tetherGeo = makeTaperedTube([
    [0, L.calyxBotY + L.calyxH * 0.72, 0],
    [0.03 * S, L.chamberBotY + L.chamberH * 0.22, -0.02 * S],
    [-0.02 * S, L.coreY - L.rCore * 0.65, 0.02 * S]
  ], [0.055 * S, 0.036 * S, 0.028 * S], 10, 8, { capEnds: true });
  const tetherMesh = makeMesh('pod_umbilical_stalk', tetherGeo, matTrim);
  animGroup.add(tetherMesh);
  tetherGeo.dispose();

  // 6. Four Articulated Outer Bio-Petals (Zeroed Rest Pose + Bloom Offset)
  const petalYaws = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  const bloomTiltRad = 0.06 + bloomAmount * 0.68;

  const petalPath = [
    [0, -0.04 * S, -0.02 * S],
    [0, L.petalLen * 0.28, 0.14 * S],
    [0, L.petalLen * 0.64, 0.11 * S],
    [0, L.petalLen * 0.90, -0.04 * S],
    [0, L.petalLen, -0.14 * S]
  ];
  const petalGeo = makeLoftSurface(petalPath, [
    { t: 0.00, profile: 'd_trim', scaleX: 0.055 * S, scaleY: 0.18 * S },
    { t: 0.30, profile: 'd_trim', scaleX: 0.068 * S, scaleY: 0.32 * S },
    { t: 0.65, profile: 'd_trim', scaleX: 0.056 * S, scaleY: 0.27 * S },
    { t: 0.92, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.12 * S },
    { t: 1.00, profile: 'd_trim', scaleX: 0.018 * S, scaleY: 0.04 * S }
  ], { tubularSeg: 14, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });

  const ribPath = [
    [0, 0.02 * S, 0.03 * S],
    [0, L.petalLen * 0.30, 0.19 * S],
    [0, L.petalLen * 0.65, 0.16 * S],
    [0, L.petalLen * 0.92, -0.01 * S]
  ];
  const ribGeo = makeTaperedTube(ribPath, [0.032 * S, 0.036 * S, 0.026 * S, 0.012 * S], 10, 6, { capEnds: true });
  const tipGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

  for (let i = 0; i < petalYaws.length; i++) {
    const yaw = petalYaws[i];
    const px = Math.sin(yaw) * (L.rCalyxRim * 0.94);
    const pz = Math.cos(yaw) * (L.rCalyxRim * 0.94);
    const petalPivot = markNamedPart(mountPivotAtLocal(`petal_${i + 1}_pivot`, animGroup, [px, L.calyxTopY - 0.03 * S, pz], {
      role: 'petal_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      useHingeAxisLocal: true,
      hingeAxisLocal: [Math.cos(yaw), 0, -Math.sin(yaw)],
      limitsDeg: { x: [0, 50] },
      defaultOpenRatio: bloomAmount
    }));
    const yawOffset = makeOffsetGroup(petalPivot, `petal_${i + 1}_yaw_offset`, { rot: [0, yaw, 0] });
    const bloomOffset = makeOffsetGroup(yawOffset, `petal_${i + 1}_bloom_offset`, { rot: [bloomTiltRad, 0, 0] });

    const pMesh = markNamedPart(makeMesh(`pod_petal_${i + 1}`, petalGeo, matChitin));
    const rMesh = makeMesh(`pod_petal_rib_${i + 1}`, ribGeo, matTrim);
    const gemMesh = makeMesh(`pod_petal_node_${i + 1}`, tipGemGeo, matCore, false);
    gemMesh.position.set(0, L.petalLen * 0.64, 0.185 * S);

    bloomOffset.add(pMesh, rMesh, gemMesh);
  }
  petalGeo.dispose();
  ribGeo.dispose();
  tipGemGeo.dispose();

  // 7. Ground Basalt Rocks (Clamped strictly inside plinth)
  const rockData = [
    [-0.58 * S, 0.44 * S, 0.16 * S, 0.25],
    [0.62 * S, -0.46 * S, 0.19 * S, -0.35],
    [-0.44 * S, -0.60 * S, 0.14 * S, 0.48]
  ];
  for (let ri = 0; ri < rockData.length; ri++) {
    const [rx, rz, rSize, rYaw] = rockData[ri];
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rSize, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: 0.68, scaleZ: 1.05, seed: 31 + ri * 7
    })));
    const rock = makeMesh(`pod_basalt_rock_${ri + 1}`, rockGeo, matStone);
    rock.position.set(rx, L.plinthH + rSize * 0.30, rz);
    rock.rotation.set((rand() - 0.5) * 0.06, rYaw, (rand() - 0.5) * 0.06);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  // 8. Structure Knob: Asymmetric Spore Cluster, Nutrient Siphon & Rear Fungi
  if (L.hasSporeCluster) {
    const siphonGeo = makeTaperedTube([
      [0.62 * S, L.plinthH * 0.85, 0.34 * S],
      [0.74 * S, L.calyxBotY + L.calyxH * 0.42, 0.24 * S],
      [0.52 * S, L.calyxBotY + L.calyxH * 0.78, 0.14 * S]
    ], [0.052 * S, 0.044 * S, 0.036 * S], 12, 8, { capEnds: true });
    const siphonMesh = markNamedPart(makeMesh('pod_nutrient_siphon', siphonGeo, matTrim));
    animGroup.add(siphonMesh);
    siphonGeo.dispose();

    const sporeSpecs = [
      [0.68 * S, 0.24 * S, 0.34 * S, 0.14 * S],
      [0.56 * S, 0.44 * S, 0.46 * S, 0.105 * S],
      [0.76 * S, 0.04 * S, 0.26 * S, 0.095 * S]
    ];
    for (let si = 0; si < sporeSpecs.length; si++) {
      const [sx, sz, sHeight, rSpore] = sporeSpecs[si];
      const stalkGeo = makeTaperedTube([
        [sx * 0.84, L.plinthH * 0.86, sz * 0.84],
        [sx * 0.96, L.plinthH + sHeight * 0.52, sz * 0.96],
        [sx, L.plinthH + sHeight, sz]
      ], [0.042 * S, 0.030 * S, 0.024 * S], 8, 6, { capEnds: true });
      const stalkMesh = makeMesh(`pod_spore_stalk_${si + 1}`, stalkGeo, matRoot);
      animGroup.add(stalkMesh);
      stalkGeo.dispose();

      const bulbGeo = makeSmoothBlob(rSpore, {
        wSeg: 10, hSeg: 8, amp: 0.07, freq: 3.0, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 47 + si * 5
      });
      const bulbMesh = markNamedPart(makeMesh(`pod_spore_bulb_${si + 1}`, bulbGeo, matCore, false));
      bulbMesh.position.set(sx, L.plinthH + sHeight + rSpore * 0.65, sz);
      animGroup.add(bulbMesh);
      bulbGeo.dispose();
    }

    // Rear-left alien cap mushrooms for Back-3/4 visual richness
    const mushSpecs = [
      [-0.54 * S, -0.36 * S, 0.30 * S, 0.16 * S],
      [-0.68 * S, -0.18 * S, 0.21 * S, 0.115 * S]
    ];
    for (let mi = 0; mi < mushSpecs.length; mi++) {
      const [mx, mz, mH, rCap] = mushSpecs[mi];
      const stemGeo = makeTaperedTube([
        [mx, L.plinthH * 0.85, mz],
        [mx - 0.02 * S, L.plinthH + mH * 0.55, mz - 0.01 * S],
        [mx, L.plinthH + mH, mz]
      ], [0.038 * S, 0.028 * S, 0.022 * S], 8, 6, { capEnds: true });
      const stem = makeMesh(`pod_fungus_stem_${mi + 1}`, stemGeo, matTrim);
      animGroup.add(stem);
      stemGeo.dispose();

      const capGeo = makeLatheProfile([
        [0, 0],
        [rCap * 0.96, 0],
        [rCap, 0.03 * S],
        [rCap * 0.68, rCap * 0.45],
        [0, rCap * 0.56]
      ], 14);
      const cap = makeMesh(`pod_fungus_cap_${mi + 1}`, capGeo, matChitin);
      cap.position.set(mx, L.plinthH + mH - 0.01 * S, mz);
      cap.rotation.set((rand() - 0.5) * 0.12, 0, (rand() - 0.5) * 0.12);
      animGroup.add(cap);
      capGeo.dispose();
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.chamberTopY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_pod_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider([calyxMesh, chamberMesh], {
    name: 'col_pod_chamber',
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