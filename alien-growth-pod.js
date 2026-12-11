// Asset: alien_growth_pod | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Organic bioluminescent exoplanet incubation pod with articulated calyx petals and pulsing core.

export const meta = {
  id: 'alien_growth_pod',
  name: 'Alien Growth Pod',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bioluminescent_night', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'pod', 'bioluminescent', 'organic', 'scifi', 'incubation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach pad facing +Z in front of the growth pod plinth',
    roof_mount: 'Top spore vent crown for status beacons or floating spore VFX',
    interior_socket: 'Suspended inside the incubation chamber on core_pivot for specimen pickups or glow FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biolum_teal',
      options: ['biolum_teal', 'crimson_hive', 'amber_spore']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.7,
      max: 2.5,
      step: 0.1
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Bioluminescent Teal Pod',
      values: { colorway: 'biolum_teal', accentColor: '', podHeight: 2.1, hasSporeCluster: true, bloomAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Amber Cocoon',
      values: { colorway: 'amber_spore', accentColor: '', podHeight: 1.7, hasSporeCluster: false, bloomAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Crimson Hive Brood Chamber',
      values: { colorway: 'crimson_hive', accentColor: '', podHeight: 2.5, hasSporeCluster: true, bloomAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nocturnal Blooming Pod',
      values: { colorway: 'biolum_teal', accentColor: '#00E5FF', podHeight: 2.2, hasSporeCluster: true, bloomAmount: 0.85, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Chrysalis',
      values: { colorway: 'crimson_hive', accentColor: '#FF9E2C', podHeight: 2.3, hasSporeCluster: false, bloomAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alien_spore_tree',
    'exoplanet_crystal_cluster',
    'alien_bio_turret',
    'xenotech_relay_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biolum_teal', 'crimson_hive', 'amber_spore'], 'biolum_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.7, 2.5, 2.1);
  const hasSporeCluster = options.hasSporeCluster !== undefined ? Boolean(options.hasSporeCluster) : true;
  const bloomAmount = clamp(options.bloomAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasSporeCluster, bloomAmount, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    biolum_teal: {
      basalt: '#3B4252',
      chitin: '#2F6E7A',
      trim: '#C97A4A',
      hardware: '#4B5563',
      glass: '#7FE8FA',
      core: '#00E5FF',
      sporeCap: '#6C4AB6'
    },
    crimson_hive: {
      basalt: '#3A343E',
      chitin: '#7C2F49',
      trim: '#D8C2A2',
      hardware: '#5A4A3E',
      glass: '#FFC285',
      core: '#FF3B6B',
      sporeCap: '#B84A39'
    },
    amber_spore: {
      basalt: '#3E4942',
      chitin: '#376E4E',
      trim: '#D49A3A',
      hardware: '#695B40',
      glass: '#A8F0B6',
      core: '#FF9E2C',
      sporeCap: '#4E8C62'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.biolum_teal;
  const coreHex = resolveHex(accentColor, pal.core);

  const totalH = podHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 1.06 * S;
  const collarBaseY = plinthH * 0.72;
  const collarH = 0.42 * S;
  const collarTopY = collarBaseY + collarH;
  const rCollarBase = 0.66 * S;
  const rCollarRim = 0.56 * S;
  const chamberH = Math.max(0.95 * S, totalH - collarTopY - 0.16 * S);
  const chamberBotY = collarTopY - 0.10 * S;
  const chamberTopY = chamberBotY + chamberH;
  const rChamberMax = 0.52 * S;
  const coreY = chamberBotY + chamberH * 0.50;
  const rCore = 0.24 * S;
  const crownTopY = chamberTopY + 0.16 * S;
  const rCrown = 0.27 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthH,
    rPlinth,
    collarBaseY,
    collarH,
    collarTopY,
    rCollarBase,
    rCollarRim,
    chamberH,
    chamberBotY,
    chamberTopY,
    rChamberMax,
    coreY,
    rCore,
    crownTopY,
    rCrown,
    hasSporeCluster,
    bloomAmount
  });

  const matBasalt = makeMat('mat_pod_basalt', 'stone_mineral', {
    color: pal.basalt,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matChitin = makeMat('mat_pod_chitin', 'organic_skin', {
    color: pal.chitin,
    roughness: 0.44,
    metalness: 0.08,
    microKind: 'scales',
    aoMode: 'warm',
    aoBottom: 0.62
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.56,
    metalness: 0.04,
    microKind: 'hide_wrinkle'
  });
  const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSporeCap = makeMat('mat_pod_spore_cap', 'cloth_accent', {
    color: pal.sporeCap,
    roughness: 0.48,
    metalness: 0.04,
    microKind: 'hide_wrinkle'
  });

  registerMaterialEffect(matCore, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biolum_teal;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_basalt) matByName.mat_pod_basalt.color.set(p.basalt);
    if (matByName.mat_pod_chitin) matByName.mat_pod_chitin.color.set(p.chitin);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.hardware);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_spore_cap) matByName.mat_pod_spore_cap.color.set(p.sporeCap);
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(cHex);
      setDayEmissive(matByName.mat_pod_core, cHex, 0.32);
      setNightEmissive(matByName.mat_pod_core, cHex, 1.55);
    }
  });

  // 1. Primary Massing: Exoplanet Basalt Plinth + Organic Mound
  const plinthBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth * 1.02, 0],
    [L.rPlinth * 1.00, L.plinthH * 0.38],
    [L.rPlinth * 0.90, L.plinthH * 0.78],
    [L.rPlinth * 0.74, L.plinthH],
    [0, L.plinthH]
  ], lodSeg(24, 14), null, 38);
  const plinthMesh = markNamedPart(makeMesh('pod_plinth_base', plinthBaseGeo, matBasalt));
  animGroup.add(plinthMesh);
  plinthBaseGeo.dispose();

  const moundGeo = makeImplicitBlob([
    { op: 'add', pos: [0, L.plinthH * 0.62, 0], rx: L.rPlinth * 0.76, ry: L.plinthH * 0.65, rz: L.rPlinth * 0.74 },
    { op: 'add', pos: [L.rPlinth * 0.44, L.plinthH * 0.42, L.rPlinth * 0.28], rx: 0.34 * S, ry: 0.14 * S, rz: 0.30 * S },
    { op: 'add', pos: [-L.rPlinth * 0.48, L.plinthH * 0.44, -L.rPlinth * 0.24], rx: 0.36 * S, ry: 0.15 * S, rz: 0.32 * S },
    { op: 'add', pos: [0.12 * S, L.plinthH * 0.40, -L.rPlinth * 0.48], rx: 0.32 * S, ry: 0.14 * S, rz: 0.30 * S },
    { op: 'sub', pos: [L.rPlinth * 0.22, L.plinthH * 1.15, L.rPlinth * 0.45], r: 0.14 * S }
  ], { resolution: lodSeg(18, 12), blend: 0.14 * S, noiseAmp: 0.018 * S, noiseFreq: 3.4, seed: 19 });
  const moundMesh = markNamedPart(makeMesh('pod_organic_mound', moundGeo, matBasalt));
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // 2. Chitinous Bio-Pedestal Collar + Metallic Containment Ring
  const collarGeo = makeLatheProfile([
    [0, L.collarBaseY],
    [L.rCollarBase, L.collarBaseY],
    [L.rCollarBase * 1.04, L.collarBaseY + L.collarH * 0.30],
    [L.rCollarRim * 1.06, L.collarBaseY + L.collarH * 0.74],
    [L.rCollarRim, L.collarTopY],
    [L.rCollarRim * 0.82, L.collarTopY - 0.04 * S],
    [0, L.collarTopY - 0.05 * S]
  ], lodSeg(24, 14), null, 34);
  const collarMesh = markNamedPart(makeMesh('pod_base_collar', collarGeo, matChitin));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const sealRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.collarTopY - 0.03 * S],
    [L.rCollarRim * 1.05, L.collarTopY - 0.03 * S],
    [L.rCollarRim * 1.07, L.collarTopY + 0.015 * S],
    [L.rCollarRim * 0.96, L.collarTopY + 0.045 * S],
    [0, L.collarTopY + 0.045 * S]
  ], lodSeg(24, 14), null, 28));
  const sealRing = markNamedPart(makeMesh('pod_seal_ring', sealRingGeo, matHardware));
  animGroup.add(sealRing);
  sealRingGeo.dispose();

  const innerBedGeo = makeLatheProfile([
    [0, L.collarTopY - 0.02 * S],
    [L.rChamberMax * 0.72, L.collarTopY - 0.02 * S],
    [L.rChamberMax * 0.64, L.collarTopY + 0.05 * S],
    [0, L.collarTopY + 0.06 * S]
  ], lodSeg(18, 12));
  const innerBed = makeMesh('pod_glow_bed', innerBedGeo, matCore, false);
  animGroup.add(innerBed);
  innerBedGeo.dispose();

  // 3. Translucent Bio-Membrane Incubation Chamber
  const chamberGeo = makeLatheProfile([
    [0, L.chamberBotY],
    [L.rChamberMax * 0.82, L.chamberBotY + L.chamberH * 0.06],
    [L.rChamberMax * 0.98, L.chamberBotY + L.chamberH * 0.28],
    [L.rChamberMax * 1.00, L.chamberBotY + L.chamberH * 0.54],
    [L.rChamberMax * 0.88, L.chamberBotY + L.chamberH * 0.78],
    [L.rCrown * 0.96, L.chamberTopY - 0.04 * S],
    [L.rCrown * 0.82, L.chamberTopY],
    [0, L.chamberTopY]
  ], lodSeg(26, 16), null, 45);
  const chamberGlass = markNamedPart(makeMesh('pod_chamber_glass', chamberGeo, matGlass, false));
  animGroup.add(chamberGlass);
  chamberGeo.dispose();

  // 4. Suspended Bioluminescent Alien Core (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.75 }
  }));

  const embryoGeo = makeImplicitBlob([
    { op: 'add', pos: [0, 0.04 * S, 0], rx: L.rCore * 0.88, ry: L.rCore * 1.18, rz: L.rCore * 0.84 },
    { op: 'add', pos: [0, -L.rCore * 0.88, 0.05 * S], rx: L.rCore * 0.58, ry: L.rCore * 0.64, rz: L.rCore * 0.54 },
    { op: 'add', pos: [L.rCore * 0.52, 0.08 * S, 0.08 * S], rx: L.rCore * 0.42, ry: L.rCore * 0.46, rz: L.rCore * 0.40 },
    { op: 'add', pos: [-L.rCore * 0.52, 0.08 * S, 0.08 * S], rx: L.rCore * 0.42, ry: L.rCore * 0.46, rz: L.rCore * 0.40 },
    { op: 'add', pos: [0, L.rCore * 0.96, -0.02 * S], rx: L.rCore * 0.48, ry: L.rCore * 0.52, rz: L.rCore * 0.46 }
  ], { resolution: lodSeg(16, 12), blend: 0.08 * S, noiseAmp: 0.012 * S, noiseFreq: 4.2, seed: 31 });
  const embryoMesh = markNamedPart(makeMesh('pod_bio_core', embryoGeo, matCore, false));
  corePivot.add(embryoMesh);
  embryoGeo.dispose();

  for (let v = 0; v < 3; v++) {
    const vAng = (v / 3) * Math.PI * 2 + 0.35;
    const veinPts = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const a = vAng + t * 1.45;
      const rV = L.rCore * (0.68 + 0.36 * Math.sin(t * Math.PI));
      const yV = (t - 0.5) * L.rCore * 2.25;
      veinPts.push([Math.sin(a) * rV, yV, Math.cos(a) * rV]);
    }
    const veinGeo = makeTaperedTube(veinPts, [0.014 * S, 0.022 * S, 0.012 * S], lodSeg(10, 6), lodSeg(6, 5));
    const veinMesh = makeMesh(`pod_core_vein_${v + 1}`, veinGeo, matTrim, false);
    corePivot.add(veinMesh);
    veinGeo.dispose();
  }

  // 5. Crown Cap & Top Bio-Vent (Top-Down Polish)
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.chamberTopY - 0.05 * S],
    [L.rCrown * 1.12, L.chamberTopY - 0.05 * S],
    [L.rCrown * 1.18, L.chamberTopY + 0.03 * S],
    [L.rCrown * 0.94, L.crownTopY - 0.02 * S],
    [L.rCrown * 0.68, L.crownTopY],
    [0, L.crownTopY]
  ], lodSeg(22, 14), null, 30));
  const crownMesh = markNamedPart(makeMesh('pod_crown_cap', crownGeo, matChitin));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const ventRingGeo = makeLatheProfile([
    [0, L.crownTopY - 0.02 * S],
    [L.rCrown * 0.56, L.crownTopY - 0.02 * S],
    [L.rCrown * 0.58, L.crownTopY + 0.045 * S],
    [L.rCrown * 0.42, L.crownTopY + 0.055 * S],
    [0, L.crownTopY + 0.02 * S]
  ], lodSeg(18, 12));
  const ventRing = makeMesh('pod_crown_vent_ring', ventRingGeo, matHardware);
  animGroup.add(ventRing);
  ventRingGeo.dispose();

  const ventGlowGeo = makeSmoothBlob(L.rCrown * 0.34, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.55, seed: 5 });
  const ventGlow = makeMesh('pod_crown_vent_glow', ventGlowGeo, matCore, false);
  ventGlow.position.set(0, L.crownTopY + 0.02 * S, 0);
  animGroup.add(ventGlow);
  ventGlowGeo.dispose();

  // 6. Three Articulated Armored Calyx Petals (Zeroed Rest Pose + Radial Bloom)
  const petalAngles = [Math.PI, Math.PI * 0.36, -Math.PI * 0.36];
  const petalH = L.chamberH * 0.92;
  const petalPath = [
    [0, 0, -0.02 * S],
    [0, petalH * 0.25, 0.08 * S],
    [0, petalH * 0.58, 0.09 * S],
    [0, petalH * 0.84, 0.01 * S],
    [0, petalH, -0.10 * S]
  ];
  const petalStations = [
    { t: 0.0, profile: 'd_trim', scaleX: 0.055 * S, scaleY: 0.16 * S },
    { t: 0.28, profile: 'd_trim', scaleX: 0.068 * S, scaleY: 0.24 * S },
    { t: 0.62, profile: 'd_trim', scaleX: 0.058 * S, scaleY: 0.21 * S },
    { t: 0.88, profile: 'd_trim', scaleX: 0.036 * S, scaleY: 0.11 * S },
    { t: 1.0, profile: 'd_trim', scaleX: 0.016 * S, scaleY: 0.04 * S }
  ];
  const petalGeo = makeLoftSurface(petalPath, petalStations, {
    tubularSeg: lodSeg(14, 10),
    radialSeg: lodSeg(10, 8),
    normalHint: [0, 0, 1],
    binormalHint: [1, 0, 0],
    smoothCapNormals: true
  });
  const spineGeo = makeTaperedTube([
    [0, 0.04 * S, 0.04 * S],
    [0, petalH * 0.32, 0.13 * S],
    [0, petalH * 0.66, 0.12 * S],
    [0, petalH * 0.92, 0.01 * S]
  ], [0.024 * S, 0.032 * S, 0.024 * S, 0.012 * S], lodSeg(10, 6), lodSeg(8, 6));
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.085 * S, 0.10 * S, 0.02 * S, 1, 2.6));
  const petalNodeGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);

  for (let i = 0; i < petalAngles.length; i++) {
    const ang = petalAngles[i];
    const px = Math.sin(ang) * (L.rCollarRim * 0.96);
    const pz = Math.cos(ang) * (L.rCollarRim * 0.96);
    const petalPivot = markNamedPart(mountPivotAtLocal(`calyx_${i + 1}_pivot`, animGroup, [px, L.collarTopY - 0.01 * S, pz], {
      role: 'calyx_petal_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      rotationMode: 'axis_angle',
      useHingeAxisLocal: true,
      hingeAxisLocal: [Math.cos(ang), 0, -Math.sin(ang)],
      limitsDeg: { x: [0, 42] },
      defaultOpenRatio: bloomAmount
    }));

    const frameGrp = makeOffsetGroup(petalPivot, `calyx_${i + 1}_frame`, { rot: [0, ang, 0] });
    const openGrp = makeOffsetGroup(frameGrp, `calyx_${i + 1}_open_offset`, { rot: [L.bloomAmount * 0.56, 0, 0] });

    const knuckle = makeMesh(`calyx_${i + 1}_knuckle`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(0, 0.01 * S, 0.02 * S);
    openGrp.add(knuckle);

    const petalMesh = markNamedPart(makeMesh(`calyx_${i + 1}_shell`, petalGeo, matChitin));
    openGrp.add(petalMesh);

    const spineMesh = makeMesh(`calyx_${i + 1}_spine`, spineGeo, matTrim);
    openGrp.add(spineMesh);

    for (let n = 0; n < 2; n++) {
      const node = makeMesh(`calyx_${i + 1}_glow_node_${n + 1}`, petalNodeGeo, matCore, false);
      node.position.set(0, petalH * (0.34 + n * 0.30), (0.145 - n * 0.018) * S);
      openGrp.add(node);
    }
  }
  petalGeo.dispose();
  spineGeo.dispose();
  hingeKnuckleGeo.dispose();
  petalNodeGeo.dispose();

  // 7. Grounding Chitinous Root Tendrils (5 Radial Roots Gripping Plinth)
  for (let r = 0; r < 5; r++) {
    const rAng = (r / 5) * Math.PI * 2 + 0.25 + (rand() - 0.5) * 0.14;
    const dx = Math.sin(rAng);
    const dz = Math.cos(rAng);
    const rOuter = L.rPlinth * (0.82 + (r % 2) * 0.08);
    const rootPts = [
      [dx * L.rCollarBase * 0.86, L.collarBaseY + L.collarH * 0.52, dz * L.rCollarBase * 0.86],
      [dx * L.rCollarBase * 1.06, L.collarBaseY + L.collarH * 0.20, dz * L.rCollarBase * 1.06],
      [dx * (L.rCollarBase * 1.18), L.plinthH * 0.95, dz * (L.rCollarBase * 1.18)],
      [dx * rOuter, L.plinthH * 0.42, dz * rOuter]
    ];
    const rootGeo = makeTaperedTube(rootPts, [0.068 * S, 0.054 * S, 0.044 * S, 0.022 * S], lodSeg(10, 6), lodSeg(8, 6));
    const rootMesh = makeMesh(`pod_root_tendril_${r + 1}`, rootGeo, matTrim);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  // 8. Hero Asymmetry #1: Lateral Bio-Nutrient Siphon & Glowing Sac (Right-Rear Flank)
  const sacX = -L.rPlinth * 0.64;
  const sacZ = -L.rPlinth * 0.34;
  const sacY = L.plinthH + 0.22 * S;
  const sacGeo = makeSmoothBlob(0.18 * S, { wSeg: 12, hSeg: 10, amp: 0.08, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.98, seed: 41 });
  const sacMesh = markNamedPart(makeMesh('pod_nutrient_sac', sacGeo, matSporeCap));
  sacMesh.position.set(sacX, sacY, sacZ);
  animGroup.add(sacMesh);
  sacGeo.dispose();

  const sacCradleGeo = makeLatheProfile([
    [0, L.plinthH * 0.65],
    [0.21 * S, L.plinthH * 0.65],
    [0.22 * S, L.plinthH + 0.08 * S],
    [0.16 * S, L.plinthH + 0.14 * S],
    [0, L.plinthH + 0.14 * S]
  ], lodSeg(14, 10));
  const sacCradle = makeMesh('pod_sac_cradle', sacCradleGeo, matHardware);
  sacCradle.position.set(sacX, 0, sacZ);
  animGroup.add(sacCradle);
  sacCradleGeo.dispose();

  const siphonGeo = makeTaperedTube([
    [sacX, sacY + 0.14 * S, sacZ],
    [sacX * 0.92, L.collarTopY + 0.26 * S, sacZ * 0.96],
    [sacX * 0.64, L.collarTopY + 0.16 * S, sacZ * 0.78],
    [-L.rCollarRim * 0.76, L.collarTopY - 0.04 * S, -L.rCollarRim * 0.42]
  ], [0.036 * S, 0.030 * S, 0.028 * S, 0.034 * S], lodSeg(12, 8), lodSeg(8, 6));
  const siphonMesh = markNamedPart(makeMesh('pod_nutrient_siphon', siphonGeo, matTrim));
  animGroup.add(siphonMesh);
  siphonGeo.dispose();

  // 9. Hero Asymmetry #2: Front-Left Xenotech Bio-Monitor Pylon + 512px Glyph Decal
  const pylonX = L.rPlinth * 0.62;
  const pylonZ = L.rPlinth * 0.42;
  const pylonH = 0.56 * S;
  const pylonW = 0.26 * S;
  const pylonD = 0.18 * S;
  const pylonMesh = markNamedPart(makeMesh('pod_sensor_pylon', makeRecessedPanel(pylonW, pylonH, pylonD, 0.035 * S, 0.03 * S, 0.015 * S), matHardware));
  pylonMesh.position.set(pylonX, L.plinthH * 0.78 + pylonH * 0.5, pylonZ);
  pylonMesh.rotation.y = 0.55;
  animGroup.add(pylonMesh);

  makeStrutBetween('pod_pylon_conduit',
    [pylonX - 0.06 * S, L.plinthH + 0.12 * S, pylonZ - 0.04 * S],
    [L.rCollarBase * 0.72, L.collarBaseY + 0.16 * S, L.rCollarBase * 0.42],
    0.024 * S, matHardware, { parent: animGroup, embed: 0.025 * S });

  const glyphDecalMat = makeCanvasDecal('mat_pod_glyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#10202A',
      primaryColor: coreHex,
      accentColor: pal.trim
    });
    ctx2d.fillStyle = coreHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIO-09', w * 0.5, h * 0.84, w * 0.78);
  }, {
    width: 512,
    height: 512,
    roughness: 0.22,
    metalness: 0.10,
    transparent: false,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  mountSurfaceDecal('pod_pylon_screen', pylonMesh, glyphDecalMat, [pylonW * 0.68, pylonH * 0.62], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 10. Structure Knob: Bioluminescent Spore Mushrooms, Crystals & Floating Micro-Spores
  if (L.hasSporeCluster) {
    const sporeSpecs = [
      [1, -0.68 * S, 0.46 * S, 0.24 * S, 0.11 * S, 0.12],
      [2, -0.52 * S, 0.64 * S, 0.17 * S, 0.08 * S, -0.14],
      [3, 0.36 * S, -0.66 * S, 0.26 * S, 0.12 * S, 0.10],
      [4, 0.56 * S, -0.52 * S, 0.18 * S, 0.085 * S, -0.12]
    ];
    for (const [si, sx, sz, sh, rCap, tilt] of sporeSpecs) {
      const stemGeo = makeTaperedTube([
        [sx, L.plinthH * 0.65, sz],
        [sx + tilt * 0.25 * S, L.plinthH * 0.75 + sh * 0.55, sz],
        [sx + tilt * 0.45 * S, L.plinthH * 0.75 + sh, sz]
      ], [0.032 * S, 0.022 * S, 0.018 * S], lodSeg(8, 6), lodSeg(7, 5));
      const stem = makeMesh(`pod_spore_stem_${si}`, stemGeo, matTrim);
      animGroup.add(stem);
      stemGeo.dispose();

      const capGeo = makeSmoothBlob(rCap, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.15, scaleY: 0.58, scaleZ: 1.12, seed: 50 + si });
      const cap = makeMesh(`pod_spore_cap_${si}`, capGeo, matSporeCap);
      cap.position.set(sx + tilt * 0.45 * S, L.plinthH * 0.75 + sh + rCap * 0.18, sz);
      cap.rotation.z = -tilt;
      animGroup.add(cap);
      capGeo.dispose();

      const gillGeo = new THREE.SphereGeometry(rCap * 0.55, 8, 6);
      const gill = makeMesh(`pod_spore_gill_${si}`, gillGeo, matCore, false);
      gill.scale.set(1, 0.4, 1);
      gill.position.set(sx + tilt * 0.45 * S, L.plinthH * 0.75 + sh - 0.008 * S, sz);
      animGroup.add(gill);
      gillGeo.dispose();
    }

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));
    const crystalSpecs = [
      [1, 0.72 * S, -0.08 * S, 0.22 * S, 0.18, -0.22, 1.35],
      [2, 0.78 * S, 0.08 * S, 0.16 * S, -0.15, -0.35, 0.92],
      [3, -0.24 * S, -0.74 * S, 0.20 * S, 0.24, 0.14, 1.18]
    ];
    for (const [ci, cx, cz, cyOff, rx, rz, sy] of crystalSpecs) {
      const crys = makeMesh(`pod_crystal_${ci}`, crystalGeo, matCore, false);
      crys.scale.set(0.72, sy, 0.72);
      crys.position.set(cx, L.plinthH * 0.70 + cyOff * 0.45, cz);
      crys.rotation.set(rx, ci * 0.9, rz);
      animGroup.add(crys);
    }
    crystalGeo.dispose();

    const moteGeo = new THREE.OctahedronGeometry(0.022 * S, 0);
    for (let m = 0; m < 4; m++) {
      const mAng = (m / 4) * Math.PI * 2 + 0.5;
      const mote = makeMesh(`pod_floating_spore_${m + 1}`, moteGeo, matCore, false);
      mote.userData.allowFloat = true;
      mote.position.set(
        Math.sin(mAng) * (L.rChamberMax * 0.92),
        L.chamberTopY + (0.06 + (m % 2) * 0.12) * S,
        Math.cos(mAng) * (L.rChamberMax * 0.92)
      );
      animGroup.add(mote);
    }
    moteGeo.dispose();
  }

  // 11. Sockets & Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH * 0.85, L.rPlinth + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY + 0.06 * S, 0], [0, 0, 0], {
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
  addAutoCollider(chamberGlass, {
    name: 'col_pod_chamber',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'architecture'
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