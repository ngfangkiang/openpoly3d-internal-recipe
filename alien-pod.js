// Asset: alien_pod | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi alien exoplanet bio-pod with implicit basalt plinth, 4 hinged blooming chitin petals,
// translucent bio-membrane dome, pulsing energy core_pivot, xenotech containment collar, and asymmetric spore cluster.

export const meta = {
  id: 'alien_pod',
  name: 'Alien Exoplanet Bio-Pod',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'bioluminescent_night', 'blooming_pod', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'pod', 'bioluminescent', 'organic', 'scifi', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach anchor facing the alien pod glyph medallion and aperture',
    roof_mount: 'Crown anchor above the bio-pod for spore VFX or status signifiers',
    interior_socket: 'Inner calyx cradle inside the bio-pod for collectible specimens or energy relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenobiome_teal',
      options: ['xenobiome_teal', 'nebula_violet', 'crimson_spore']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.15,
      max: 2.05,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xenobiome Teal Pod',
      values: { colorway: 'xenobiome_teal', accentColor: '', podHeight: 1.55, hasSporeCluster: true, bloomAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Compact Seed',
      values: { colorway: 'nebula_violet', accentColor: '', podHeight: 1.15, hasSporeCluster: false, bloomAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Bloom',
      values: { colorway: 'crimson_spore', accentColor: '', podHeight: 2.05, hasSporeCluster: true, bloomAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Bioluminescent Night Pod',
      values: { colorway: 'xenobiome_teal', accentColor: '#00E5FF', podHeight: 1.65, hasSporeCluster: true, bloomAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Nebula Calyx',
      values: { colorway: 'nebula_violet', accentColor: '#FF3B6B', podHeight: 1.85, hasSporeCluster: false, bloomAmount: 0.95, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'exoplanet_spore_tree',
    'alien_crystal_cluster',
    'xenotech_relay_pylon',
    'bioluminescent_mushroom_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeLoftSurface,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenobiome_teal', 'nebula_violet', 'crimson_spore'], 'xenobiome_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.15, 2.05, 1.55);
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
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    xenobiome_teal: {
      soil: '#38414E',
      chitin: '#2E6E78',
      rib: '#1E414C',
      metal: '#B8A26A',
      membrane: '#7CE8E0',
      glow: '#00E5FF'
    },
    nebula_violet: {
      soil: '#3A3548',
      chitin: '#5D4085',
      rib: '#352254',
      metal: '#C4A662',
      membrane: '#C99BFF',
      glow: '#FF3B6B'
    },
    crimson_spore: {
      soil: '#423638',
      chitin: '#8C3546',
      rib: '#4D1E28',
      metal: '#D4A24C',
      membrane: '#FFA48E',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xenobiome_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const podH = podHeight * S;
  const plinthH = 0.28 * S;
  const rPlinth = 0.86 * S;
  const calyxBaseY = plinthH * 0.74;
  const calyxH = 0.34 * S;
  const rCalyxBot = 0.44 * S;
  const rCalyxRim = 0.50 * S;
  const collarY = calyxBaseY + calyxH * 0.82;
  const petalHingeY = calyxBaseY + calyxH * 0.86;
  const petalHingeR = rCalyxRim * 0.90;
  const petalLen = podH * 0.72;
  const rMembrane = rCalyxRim * 0.72;
  const membraneH = podH * 0.62;
  const coreY = calyxBaseY + calyxH * 0.68 + membraneH * 0.42;
  const rCore = rMembrane * 0.42;
  const bloomRad = bloomAmount * 1.12;

  const L = strictLayout({
    S, podH, plinthH, rPlinth, calyxBaseY, calyxH, rCalyxBot, rCalyxRim,
    collarY, petalHingeY, petalHingeR, petalLen, rMembrane, membraneH,
    coreY, rCore, bloomRad
  });

  const matSoil = makeMat('mat_pod_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.88, metalness: 0.03,
    microKind: 'stone', aoBottom: 0.46, aoTop: 1.0
  });
  const matChitin = makeMat('mat_pod_chitin', 'primary_surface', {
    color: pal.chitin, roughness: 0.44, metalness: 0.08,
    microKind: 'scales', aoMode: 'cool', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRib = makeMat('mat_pod_rib', 'secondary_trim', {
    color: pal.rib, roughness: 0.68, metalness: 0.12,
    microKind: 'hide_wrinkle', aoMode: 'cool'
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matMembrane = makeMat('mat_pod_membrane', 'glass_clear', {
    color: pal.membrane, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matVein = makeMat('mat_pod_vein', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenobiome_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_soil) matByName.mat_pod_soil.color.set(p.soil);
    if (matByName.mat_pod_chitin) matByName.mat_pod_chitin.color.set(p.chitin);
    if (matByName.mat_pod_rib) matByName.mat_pod_rib.color.set(p.rib);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_membrane) matByName.mat_pod_membrane.color.set(p.membrane);
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(gHex);
      setDayEmissive(matByName.mat_pod_core, gHex, 0.30);
      setNightEmissive(matByName.mat_pod_core, gHex, 1.55);
    }
    if (matByName.mat_pod_vein) {
      matByName.mat_pod_vein.color.set(gHex);
      setDayEmissive(matByName.mat_pod_vein, gHex, 0.22);
      setNightEmissive(matByName.mat_pod_vein, gHex, 1.35);
    }
  });

  // 1. Grounded Alien Basalt Plinth (Organic Implicit Blob)
  const plinthGeo = makeImplicitBlob([
    { op: 'add', pos: [0, L.plinthH * 0.44, 0], rx: L.rPlinth, ry: L.plinthH * 0.56, rz: L.rPlinth * 0.96 },
    { op: 'add', pos: [0.46 * S, L.plinthH * 0.32, 0.34 * S], rx: 0.42 * S, ry: 0.16 * S, rz: 0.38 * S },
    { op: 'add', pos: [-0.48 * S, L.plinthH * 0.34, 0.28 * S], rx: 0.44 * S, ry: 0.18 * S, rz: 0.40 * S },
    { op: 'add', pos: [0.36 * S, L.plinthH * 0.36, -0.44 * S], rx: 0.46 * S, ry: 0.20 * S, rz: 0.42 * S },
    { op: 'add', pos: [-0.38 * S, L.plinthH * 0.30, -0.40 * S], rx: 0.40 * S, ry: 0.15 * S, rz: 0.38 * S },
    { op: 'sub', pos: [0, L.plinthH * 1.15, 0], r: L.rCalyxBot * 0.72, k: 0.08 * S }
  ], { resolution: 22, blend: 0.12 * S, noiseAmp: 0.024 * S, noiseFreq: 2.6, seed: 19 });
  const plinthMesh = markNamedPart(makeMesh('pod_plinth', plinthGeo, matSoil));
  plinthMesh.position.set(0, 0, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Sculpted Calyx Base Bowl (Watertight Lathe)
  const calyxGeo = makeLatheProfile([
    [0, 0],
    [L.rCalyxBot * 0.86, 0.01 * S],
    [L.rCalyxBot * 1.05, L.calyxH * 0.28],
    [L.rCalyxRim * 1.04, L.calyxH * 0.72],
    [L.rCalyxRim * 0.96, L.calyxH],
    [L.rCalyxRim * 0.78, L.calyxH * 0.94],
    [L.rCalyxBot * 0.68, L.calyxH * 0.48],
    [0, L.calyxH * 0.38]
  ], 20);
  const calyxMesh = markNamedPart(makeMesh('pod_calyx_base', calyxGeo, matRib));
  calyxMesh.position.set(0, L.calyxBaseY, 0);
  animGroup.add(calyxMesh);
  calyxGeo.dispose();

  // 3. Xenotech Containment Collar + 4 Corner Clamps + Front Medallion Decal
  const collarGeo = makeLatheProfile([
    [L.rCalyxRim * 0.92, -0.045 * S],
    [L.rCalyxRim * 1.10, -0.032 * S],
    [L.rCalyxRim * 1.13, 0.0],
    [L.rCalyxRim * 1.08, 0.048 * S],
    [L.rCalyxRim * 0.94, 0.056 * S],
    [L.rCalyxRim * 0.92, -0.045 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('pod_collar_ring', collarGeo, matMetal));
  collarMesh.position.set(0, L.collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.16 * S, 0.12 * S, 0.018 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const cx = Math.sin(ang) * (L.rCalyxRim * 1.05);
    const cz = Math.cos(ang) * (L.rCalyxRim * 1.05);
    const cl = makeMesh(`pod_collar_clamp_${i + 1}`, clampGeo, matMetal);
    cl.position.set(cx, L.collarY - 0.01 * S, cz);
    cl.rotation.y = ang;
    animGroup.add(cl);

    const rv = makeMesh(`pod_collar_rivet_${i + 1}`, rivetGeo, matVein, false);
    rv.position.set(Math.sin(ang) * (L.rCalyxRim * 1.17), L.collarY + 0.015 * S, Math.cos(ang) * (L.rCalyxRim * 1.17));
    animGroup.add(rv);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Front Bio-Sensor Medallion + 512px Circular Glyph Decal
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [0.105 * S, -0.025 * S],
    [0.115 * S, 0.0],
    [0.095 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 18));
  medGeo.rotateX(Math.PI * 0.5);
  const medallionMesh = markNamedPart(makeMesh('pod_front_medallion', medGeo, matMetal));
  medallionMesh.position.set(0, L.collarY - 0.02 * S, L.rCalyxRim * 1.08);
  animGroup.add(medallionMesh);
  medGeo.dispose();

  const matGlyphDecal = makeCanvasDecal('mat_pod_glyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: pal.rib,
      primaryColor: glowHex,
      accentColor: pal.metal
    });
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.28, metalness: 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });
  mountSurfaceDecal('pod_front_glyph', medallionMesh, matGlyphDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Inner Translucent Bio-Membrane Dome (Closed FrontSide Glass)
  const memGeo = makeLatheProfile([
    [0, 0],
    [L.rMembrane * 0.72, 0.04 * S],
    [L.rMembrane * 0.98, L.membraneH * 0.34],
    [L.rMembrane * 0.92, L.membraneH * 0.68],
    [L.rMembrane * 0.54, L.membraneH * 0.92],
    [0, L.membraneH]
  ], 20);
  const membraneMesh = markNamedPart(makeMesh('pod_bio_membrane', memGeo, matMembrane, false));
  membraneMesh.position.set(0, L.calyxBaseY + L.calyxH * 0.42, 0);
  animGroup.add(membraneMesh);
  memGeo.dispose();

  // 5. Standard Energy Core Pivot (core_pivot) + Glowing Chrysalis + Filaments
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
  }));

  const coreGeo = makeSmoothBlob(L.rCore, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 0.88, scaleY: 1.32, scaleZ: 0.88, seed: 31
  });
  const coreMesh = markNamedPart(makeMesh('pod_energy_core', coreGeo, matCore, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const innerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 0.62, 0)));
  const innerCrystal = makeMesh('pod_core_crystal', innerCrystalGeo, matMetal);
  innerCrystal.scale.set(0.65, 1.45, 0.65);
  innerCrystal.position.set(0, -L.rCore * 0.92, 0);
  corePivot.add(innerCrystal);
  innerCrystalGeo.dispose();

  for (let fi = 0; fi < 3; fi++) {
    const fAng = fi * ((Math.PI * 2) / 3) + 0.35;
    const fx = Math.sin(fAng) * L.rCore * 0.92;
    const fz = Math.cos(fAng) * L.rCore * 0.92;
    const filGeo = makeTaperedTube([
      [fx * 0.55, -L.membraneH * 0.34, fz * 0.55],
      [fx * 1.15, -L.membraneH * 0.10, fz * 1.15],
      [fx * 0.72, L.rCore * 0.45, fz * 0.72]
    ], [0.024 * S, 0.018 * S, 0.012 * S], 10, 6);
    const filMesh = makeMesh(`pod_core_filament_${fi + 1}`, filGeo, matVein, false);
    corePivot.add(filMesh);
    filGeo.dispose();
  }

  // 6. Four Articulated Blooming Chitin Petals (petal_1..4_pivot)
  // Build canonical +Z-facing curved petal geometry (hinged at [0, 0, 0], arching inward toward -Z at tip)
  const petalProfile = [
    [-0.18 * S, -0.022 * S],
    [0.0, -0.036 * S],
    [0.18 * S, -0.022 * S],
    [0.20 * S, 0.014 * S],
    [0.0, 0.034 * S],
    [-0.20 * S, 0.014 * S]
  ];
  const petalPath = [
    [0, -0.03 * S, 0.0],
    [0, L.petalLen * 0.28, 0.07 * S],
    [0, L.petalLen * 0.62, 0.02 * S],
    [0, L.petalLen * 0.88, -0.16 * S],
    [0, L.petalLen, -0.34 * S]
  ];
  const petalGeo = makeLoftSurface(petalPath, [
    { t: 0.0, profile: petalProfile, scaleX: 0.95, scaleY: 0.90 },
    { t: 0.30, profile: petalProfile, scaleX: 1.38, scaleY: 1.05 },
    { t: 0.65, profile: petalProfile, scaleX: 1.16, scaleY: 0.95 },
    { t: 0.88, profile: petalProfile, scaleX: 0.62, scaleY: 0.75 },
    { t: 1.0, profile: petalProfile, scaleX: 0.16, scaleY: 0.45 }
  ], { tubularSeg: 14, radialSeg: 10, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: true });

  const spineGeo = makeTaperedTube([
    [0, 0.02 * S, 0.032 * S],
    [0, L.petalLen * 0.32, 0.105 * S],
    [0, L.petalLen * 0.66, 0.052 * S],
    [0, L.petalLen * 0.94, -0.22 * S]
  ], [0.036 * S, 0.030 * S, 0.022 * S, 0.012 * S], 12, 7, { profile: 'd_trim', normalHint: [0, 0, 1] });

  const tipNodeGeo = makeSmoothBlob(0.034 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.9, scaleY: 1.25, scaleZ: 0.9, seed: 11 });

  const PETAL_DEFS = [
    { idx: 1, pos: [0, L.petalHingeY, L.petalHingeR], yaw: 0, axis: 'x', limits: { x: [0, 68] }, openRot: [L.bloomRad, 0, 0] },
    { idx: 2, pos: [0, L.petalHingeY, -L.petalHingeR], yaw: Math.PI, axis: 'x', limits: { x: [-68, 0] }, openRot: [-L.bloomRad, 0, 0] },
    { idx: 3, pos: [L.petalHingeR, L.petalHingeY, 0], yaw: Math.PI * 0.5, axis: 'z', limits: { z: [-68, 0] }, openRot: [0, 0, -L.bloomRad] },
    { idx: 4, pos: [-L.petalHingeR, L.petalHingeY, 0], yaw: -Math.PI * 0.5, axis: 'z', limits: { z: [0, 68] }, openRot: [0, 0, L.bloomRad] }
  ];

  for (const pd of PETAL_DEFS) {
    const pPivot = markNamedPart(mountPivotAtLocal(`petal_${pd.idx}_pivot`, animGroup, pd.pos, {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: [pd.axis],
      limitsDeg: pd.limits,
      defaultOpenRatio: bloomAmount
    }));
    const pOffset = makeOffsetGroup(pPivot, `petal_${pd.idx}_offset`, { rot: pd.openRot });
    const pOrient = makeOffsetGroup(pOffset, `petal_${pd.idx}_orient`, { rot: [0, pd.yaw, 0] });

    const pMesh = markNamedPart(makeMesh(`pod_petal_${pd.idx}`, petalGeo, matChitin));
    pOrient.add(pMesh);

    const sMesh = makeMesh(`pod_petal_spine_${pd.idx}`, spineGeo, matRib);
    pOrient.add(sMesh);

    const tMesh = makeMesh(`pod_petal_tip_${pd.idx}`, tipNodeGeo, matVein, false);
    tMesh.position.set(0, L.petalLen * 0.95, -0.27 * S);
    pOrient.add(tMesh);
  }
  petalGeo.dispose();
  spineGeo.dispose();
  tipNodeGeo.dispose();

  // 7. Grounded Root Tendrils & Rear Xenotech Conduits (360° & Back-3/4 Polish)
  for (let ri = 0; ri < 6; ri++) {
    const rAng = ri * ((Math.PI * 2) / 6) + 0.28 + (rand() - 0.5) * 0.14;
    const rOuter = L.rPlinth * (0.76 + rand() * 0.10);
    const rootGeo = makeTaperedTube([
      [Math.sin(rAng) * (L.rCalyxBot * 0.85), L.calyxBaseY + 0.14 * S, Math.cos(rAng) * (L.rCalyxBot * 0.85)],
      [Math.sin(rAng) * (L.rCalyxRim * 1.02), L.plinthH * 0.96, Math.cos(rAng) * (L.rCalyxRim * 1.02)],
      [Math.sin(rAng) * rOuter, L.plinthH * 0.34, Math.cos(rAng) * rOuter]
    ], [0.056 * S, 0.044 * S, 0.026 * S], 10, 7);
    const rootMesh = makeMesh(`pod_root_tendril_${ri + 1}`, rootGeo, matRib);
    animGroup.add(rootMesh);
    rootGeo.dispose();
  }

  for (let ci = 0; ci < 3; ci++) {
    const cAng = Math.PI + (ci - 1) * 0.34;
    const cGeo = makeTaperedTube([
      [Math.sin(cAng) * (L.rCalyxRim * 0.96), L.collarY - 0.02 * S, Math.cos(cAng) * (L.rCalyxRim * 0.96)],
      [Math.sin(cAng) * (L.rCalyxRim * 1.18), L.calyxBaseY + 0.12 * S, Math.cos(cAng) * (L.rCalyxRim * 1.18)],
      [Math.sin(cAng) * (L.rPlinth * 0.72), L.plinthH * 0.42, Math.cos(cAng) * (L.rPlinth * 0.72)]
    ], [0.024 * S, 0.024 * S, 0.028 * S], 10, 6);
    const cMesh = makeMesh(`pod_rear_conduit_${ci + 1}`, cGeo, matMetal);
    animGroup.add(cMesh);
    cGeo.dispose();
  }

  // 8. Asymmetric Spore & Crystal Cluster (Structure Knob)
  if (hasSporeCluster) {
    // Flanking Bioluminescent Crystal Trio on -X / +Z Plinth Shoulder
    const crystGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [0.068 * S, 0.03 * S],
      [0.058 * S, 0.24 * S],
      [0, 0.34 * S]
    ], 6)));
    for (const [ci, cx, cz, scY, rx, rz] of [
      [1, -0.56 * S, 0.34 * S, 1.18, 0.16, 0.24],
      [2, -0.66 * S, 0.16 * S, 0.82, -0.10, 0.32],
      [3, -0.44 * S, 0.48 * S, 0.68, 0.26, 0.12]
    ]) {
      const cr = makeMesh(`pod_alien_crystal_${ci}`, crystGeo, matVein, false);
      cr.scale.set(0.85 + 0.15 * scY, scY, 0.85 + 0.15 * scY);
      cr.position.set(cx, L.plinthH * 0.46, cz);
      cr.rotation.set(rx, ci * 0.9, rz);
      animGroup.add(cr);
    }
    crystGeo.dispose();

    // Auxiliary Mini-Buds on +X / -Z Rear Flank
    const miniBudGeo = makeLatheProfile([
      [0, 0],
      [0.08 * S, 0.04 * S],
      [0.11 * S, 0.14 * S],
      [0.07 * S, 0.24 * S],
      [0, 0.29 * S]
    ], 12);
    for (const [bi, bx, bz, bh, bScale] of [
      [1, 0.54 * S, -0.34 * S, 0.42 * S, 1.0],
      [2, 0.64 * S, -0.14 * S, 0.30 * S, 0.72]
    ]) {
      const stalkGeo = makeTaperedTube([
        [bx * 0.72, L.plinthH * 0.42, bz * 0.72],
        [bx * 0.96, L.plinthH * 0.75 + bh * 0.45, bz * 0.96],
        [bx, L.plinthH * 0.75 + bh, bz]
      ], [0.036 * S * bScale, 0.026 * S * bScale, 0.022 * S * bScale], 8, 6);
      const stalk = makeMesh(`pod_mini_stalk_${bi}`, stalkGeo, matRib);
      animGroup.add(stalk);
      stalkGeo.dispose();

      const bud = makeMesh(`pod_mini_bud_${bi}`, miniBudGeo, matChitin);
      bud.scale.setScalar(bScale);
      bud.position.set(bx, L.plinthH * 0.72 + bh, bz);
      bud.rotation.set(-0.18 * bi, bi * 0.8, -0.22);
      animGroup.add(bud);
    }
    miniBudGeo.dispose();

    // Asymmetric Xenotech Sensor Fin on +X / +Z Flank
    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [0.14 * S, 0], [0.18 * S, 0.46 * S], [0.06 * S, 0.56 * S], [-0.02 * S, 0.34 * S]
    ], 0.048 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1 }));
    const sensorFin = markNamedPart(makeMesh('pod_sensor_fin', finGeo, matMetal));
    sensorFin.position.set(0.50 * S, L.plinthH * 0.52, 0.24 * S);
    sensorFin.rotation.set(0.08, -0.52, -0.14);
    animGroup.add(sensorFin);
    finGeo.dispose();

    makeStrutBetween('pod_sensor_brace',
      [L.rCalyxRim * 0.88, L.collarY - 0.02 * S, 0.24 * S],
      [0.54 * S, L.plinthH * 0.52 + 0.26 * S, 0.24 * S],
      0.018 * S, matMetal, { parent: animGroup, embed: 0.02 * S }
    );
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.petalHingeY + L.petalLen + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_pod_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider([calyxMesh, membraneMesh], {
    name: 'col_pod_body',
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