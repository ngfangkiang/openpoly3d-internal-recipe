// Asset: alien_egg | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi bioluminescent alien egg pod with 4 articulated crown petals, hollow core cavity, meridian chitin ribs, and brood nest cluster.

export const meta = {
  id: 'alien_egg',
  name: 'Alien Exoplanet Egg Pod',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_pod', 'bioluminescent_prop', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'egg', 'pod', 'bio', 'scifi', 'bioluminescent', 'organic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach anchor at the base of the alien bio-nest facing +Z',
    interior_socket: 'Hollow upper egg cavity anchor for hatching embryo or glowing relic',
    top_stack: 'Apex above egg crown for floating spore or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenomorph_jade',
      options: ['xenomorph_jade', 'nebula_violet', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eggHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.68,
      max: 1.22,
      step: 0.06
    },
    tendrilCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasBroodCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Xenomorph Jade Pod',
      values: { colorway: 'xenomorph_jade', accentColor: '', eggHeight: 0.92, tendrilCount: 6, hasBroodCluster: true, openAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Dormant Amber Egg',
      values: { colorway: 'solar_amber', accentColor: '', eggHeight: 0.68, tendrilCount: 4, hasBroodCluster: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Blooming Nebula Brood',
      values: { colorway: 'nebula_violet', accentColor: '', eggHeight: 1.22, tendrilCount: 8, hasBroodCluster: true, openAmount: 0.85, nightMode: false }
    },
    night_or_state: {
      label: 'Nocturnal Bio-Hatch',
      values: { colorway: 'xenomorph_jade', accentColor: '#00E5FF', eggHeight: 0.98, tendrilCount: 6, hasBroodCluster: true, openAmount: 0.75, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Solitary Spire Egg',
      values: { colorway: 'nebula_violet', accentColor: '#FF3B6B', eggHeight: 1.04, tendrilCount: 8, hasBroodCluster: false, openAmount: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'alien_spore_stalk',
    'exoplanet_crystal_cluster',
    'bio_hatchling_pet',
    'alien_hive_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenomorph_jade', 'nebula_violet', 'solar_amber'], 'xenomorph_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eggHeight = clamp(options.eggHeight, 0.68, 1.22, 0.92);
  const tendrilCount = clampInt(options.tendrilCount, 4, 8, 6);
  const hasBroodCluster = options.hasBroodCluster !== undefined ? Boolean(options.hasBroodCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, eggHeight, tendrilCount, hasBroodCluster, openAmount, nightMode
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
    xenomorph_jade: {
      nest: '#3A424C',
      shell: '#3B6E5C',
      rib: '#26463D',
      inner: '#7C3854',
      core: '#46F59B',
      crystal: '#7DF9D4'
    },
    nebula_violet: {
      nest: '#3D374A',
      shell: '#5E448A',
      rib: '#3B285C',
      inner: '#9E3A6E',
      core: '#FF4FD8',
      crystal: '#C48CFF'
    },
    solar_amber: {
      nest: '#4A3C35',
      shell: '#8C6338',
      rib: '#593A22',
      inner: '#A84232',
      core: '#FFAE33',
      crystal: '#FFD57A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xenomorph_jade;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = eggHeight / 0.92;
  const plinthH = 0.14 * S;
  const rPlinth = 0.54 * S;
  const rCollar = 0.34 * S;
  const eggBaseY = plinthH * 0.68;
  const eggBodyH = 0.60 * S;
  const rEgg = 0.31 * S;
  const rCrownRim = 0.175 * S;
  const crownY = eggBaseY + eggBodyH;
  const cavityFloorY = eggBaseY + eggBodyH * 0.62;
  const petalH = 0.24 * S;
  const coreBaseY = cavityFloorY + 0.095 * S;
  const rCore = 0.085 * S;
  const openRad = openAmount * 1.08;

  const L = strictLayout({
    S,
    plinthH,
    rPlinth,
    rCollar,
    eggBaseY,
    eggBodyH,
    rEgg,
    rCrownRim,
    crownY,
    cavityFloorY,
    petalH,
    coreBaseY,
    rCore,
    openRad,
    tendrilCount,
    hasBroodCluster: hasBroodCluster ? 1 : 0
  });

  const matNest = makeMat('mat_egg_nest', 'stone_mineral', {
    color: pal.nest,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoMode: 'cool'
  });
  const matShell = makeMat('mat_egg_shell', 'organic_skin', {
    color: pal.shell,
    roughness: 0.44,
    metalness: 0.04,
    microKind: 'hide_wrinkle',
    aoMode: 'warm'
  });
  const matRib = makeMat('mat_egg_rib', 'secondary_trim', {
    color: pal.rib,
    roughness: 0.68,
    metalness: 0.06,
    microKind: 'scales',
    aoMode: 'warm'
  });
  const matInner = makeMat('mat_egg_inner', 'cloth_accent', {
    color: pal.inner,
    roughness: 0.24,
    metalness: 0.04,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matBioCore = makeMat('mat_egg_biocore', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCrystal = makeMat('mat_egg_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerMaterialEffect(matBioCore, {
    pulseHz: 0.65,
    pulseAmpRange: [0.75, 1.35]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenomorph_jade;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_egg_nest) matByName.mat_egg_nest.color.set(p.nest);
    if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
    if (matByName.mat_egg_rib) matByName.mat_egg_rib.color.set(p.rib);
    if (matByName.mat_egg_inner) matByName.mat_egg_inner.color.set(p.inner);
    if (matByName.mat_egg_crystal) matByName.mat_egg_crystal.color.set(p.crystal);
    if (matByName.mat_egg_biocore) {
      matByName.mat_egg_biocore.color.set(cHex);
      setDayEmissive(matByName.mat_egg_biocore, cHex, 0.22);
      setNightEmissive(matByName.mat_egg_biocore, cHex, 1.45);
    }
  });

  // 1. Exoplanet Bio-Nest Plinth & Stepped Collar
  const plinthProfile = [
    [0, 0],
    [L.rPlinth * 0.96, 0],
    [L.rPlinth, L.plinthH * 0.24],
    [L.rPlinth * 0.94, L.plinthH * 0.64],
    [L.rPlinth * 0.78, L.plinthH * 0.94],
    [L.rPlinth * 0.56, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, 20, [1.04, 1.0, 0.96], 38);
  const plinthMesh = markNamedPart(makeMesh('egg_nest_plinth', plinthGeo, matNest));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarProfile = [
    [0, L.plinthH * 0.62],
    [L.rCollar * 1.08, L.plinthH * 0.62],
    [L.rCollar * 1.02, L.plinthH * 1.18],
    [L.rCollar * 0.86, L.plinthH * 1.36],
    [0, L.plinthH * 1.36]
  ];
  const collarGeo = makeLatheProfile(collarProfile, 18, null, 34);
  const collarMesh = markNamedPart(makeMesh('egg_nest_collar', collarGeo, matRib));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Main Hollow-Crowned Alien Egg Carapace (Watertight Lathe)
  const evalEggR = (u) => {
    const belly = Math.sin(Math.pow(u, 0.78) * Math.PI * 0.92);
    return L.rEgg * (0.58 + 0.44 * belly) * (1 - 0.14 * Math.pow(u, 2.2));
  };

  const eggProfile = [
    [0, L.eggBaseY],
    [L.rEgg * 0.64, L.eggBaseY],
    [L.rEgg * 0.88, L.eggBaseY + L.eggBodyH * 0.14],
    [L.rEgg * 1.00, L.eggBaseY + L.eggBodyH * 0.34],
    [L.rEgg * 0.99, L.eggBaseY + L.eggBodyH * 0.54],
    [L.rEgg * 0.88, L.eggBaseY + L.eggBodyH * 0.74],
    [L.rEgg * 0.71, L.eggBaseY + L.eggBodyH * 0.90],
    [L.rCrownRim * 1.04, L.crownY],
    [L.rCrownRim * 0.84, L.crownY + 0.014 * S],
    [L.rCrownRim * 0.74, L.crownY - 0.022 * S],
    [L.rCrownRim * 0.66, L.cavityFloorY + 0.04 * S],
    [L.rCrownRim * 0.42, L.cavityFloorY],
    [0, L.cavityFloorY]
  ];
  const eggMainGeo = makeLatheProfile(eggProfile, 24, null, 36);
  const eggMainMesh = markNamedPart(makeMesh('egg_main_shell', eggMainGeo, matShell));
  animGroup.add(eggMainMesh);
  eggMainGeo.dispose();

  const innerBowlProfile = [
    [0, L.cavityFloorY + 0.008 * S],
    [L.rCrownRim * 0.44, L.cavityFloorY + 0.008 * S],
    [L.rCrownRim * 0.64, L.cavityFloorY + 0.048 * S],
    [L.rCrownRim * 0.72, L.crownY - 0.018 * S],
    [L.rCrownRim * 0.68, L.crownY - 0.012 * S],
    [L.rCrownRim * 0.58, L.cavityFloorY + 0.042 * S],
    [L.rCrownRim * 0.36, L.cavityFloorY + 0.016 * S],
    [0, L.cavityFloorY + 0.016 * S]
  ];
  const innerBowlGeo = makeLatheProfile(innerBowlProfile, 18, null, 32);
  const innerBowlMesh = markNamedPart(makeMesh('egg_inner_lining', innerBowlGeo, matInner));
  animGroup.add(innerBowlMesh);
  innerBowlGeo.dispose();

  // 3. Bioluminescent Organic Crest Decal on Front Belly
  const matBioDecal = makeCanvasDecal('mat_egg_bio_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.25, cy + Math.sin(a) * rOuter * 0.25);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.74, cy + Math.sin(a) * rOuter * 0.74);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.24, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.22,
    metalness: 0.08,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('egg_front_bio_crest', eggMainMesh, matBioDecal, [0.16 * S, 0.16 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Four Articulated Crown Petals (Zeroed Rest Pose + Offset Sink)
  const petalPath = [
    [0, -0.018 * S, 0],
    [0, L.petalH * 0.34, -L.rCrownRim * 0.16],
    [0, L.petalH * 0.68, -L.rCrownRim * 0.50],
    [0, L.petalH * 0.94, -L.rCrownRim * 0.84],
    [0, L.petalH, -L.rCrownRim * 0.96]
  ];
  const petalOuterGeo = makeLoftSurface(petalPath, [
    { t: 0.00, profile: 'd_trim', scaleX: 0.145 * S, scaleY: 0.036 * S },
    { t: 0.35, profile: 'd_trim', scaleX: 0.155 * S, scaleY: 0.038 * S },
    { t: 0.72, profile: 'd_trim', scaleX: 0.105 * S, scaleY: 0.028 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.022 * S, scaleY: 0.016 * S }
  ], {
    tubularSeg: 10,
    radialSeg: 10,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });

  const petalInnerPath = [
    [0, -0.006 * S, -0.014 * S],
    [0, L.petalH * 0.36, -L.rCrownRim * 0.22],
    [0, L.petalH * 0.70, -L.rCrownRim * 0.54],
    [0, L.petalH * 0.90, -L.rCrownRim * 0.80]
  ];
  const petalInnerGeo = makeLoftSurface(petalInnerPath, [
    { t: 0.00, profile: 'circle', scaleX: 0.105 * S, scaleY: 0.018 * S },
    { t: 0.50, profile: 'circle', scaleX: 0.112 * S, scaleY: 0.020 * S },
    { t: 1.00, profile: 'circle', scaleX: 0.028 * S, scaleY: 0.012 * S }
  ], {
    tubularSeg: 8,
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const tipGlandGeo = new THREE.SphereGeometry(0.017 * S, 8, 6);

  const petalConfigs = [
    { tag: 'f', pos: [0, L.crownY, L.rCrownRim], axis: 'x', limits: { x: [0, 72] }, openRot: [L.openRad, 0, 0], meshYaw: 0 },
    { tag: 'b', pos: [0, L.crownY, -L.rCrownRim], axis: 'x', limits: { x: [-72, 0] }, openRot: [-L.openRad, 0, 0], meshYaw: Math.PI },
    { tag: 'l', pos: [L.rCrownRim, L.crownY, 0], axis: 'z', limits: { z: [-72, 0] }, openRot: [0, 0, -L.openRad], meshYaw: Math.PI * 0.5 },
    { tag: 'r', pos: [-L.rCrownRim, L.crownY, 0], axis: 'z', limits: { z: [0, 72] }, openRot: [0, 0, L.openRad], meshYaw: -Math.PI * 0.5 }
  ];

  for (const pc of petalConfigs) {
    const pPivot = markNamedPart(mountPivotAtLocal(`petal_${pc.tag}_pivot`, animGroup, pc.pos, {
      role: 'pod_petal_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: [pc.axis],
      limitsDeg: pc.limits,
      defaultOpenRatio: openAmount
    }));
    const pOffset = makeOffsetGroup(pPivot, `petal_${pc.tag}_offset`, { rot: pc.openRot });

    const pOuter = makeMesh(`egg_petal_${pc.tag}_outer`, petalOuterGeo, matShell);
    pOuter.rotation.y = pc.meshYaw;
    pOffset.add(pOuter);

    const pInner = makeMesh(`egg_petal_${pc.tag}_inner`, petalInnerGeo, matInner);
    pInner.rotation.y = pc.meshYaw;
    pOffset.add(pInner);

    const pGland = makeMesh(`egg_petal_${pc.tag}_gland`, tipGlandGeo, matBioCore, false);
    const tipLocal = new THREE.Vector3(0, L.petalH * 0.88, -L.rCrownRim * 0.78);
    tipLocal.applyAxisAngle(new THREE.Vector3(0, 1, 0), pc.meshYaw);
    pGland.position.copy(tipLocal);
    pOffset.add(pGland);
  }
  petalOuterGeo.dispose();
  petalInnerGeo.dispose();
  tipGlandGeo.dispose();

  // 5. Standard Energy Core Pivot (Bioluminescent Embryo Nucleus)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_open_offset', { pos: [0, openAmount * 0.11 * S, 0] });

  const coreBlobGeo = makeSmoothBlob(L.rCore, {
    wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.2, scaleX: 0.96, scaleY: 1.24, scaleZ: 0.96, seed: 19
  });
  const coreMesh = markNamedPart(makeMesh('egg_bio_core', coreBlobGeo, matBioCore, false));
  coreOffset.add(coreMesh);
  coreBlobGeo.dispose();

  const coreNodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (let ni = 0; ni < 3; ni++) {
    const a = (ni / 3) * Math.PI * 2 + 0.4;
    const node = makeMesh(`egg_core_node_${ni + 1}`, coreNodeGeo, matInner, false);
    node.position.set(Math.cos(a) * L.rCore * 0.78, (ni - 1) * 0.025 * S, Math.sin(a) * L.rCore * 0.78);
    node.rotation.set(0.4 * ni, a, 0.3);
    coreOffset.add(node);
  }
  coreNodeGeo.dispose();

  // 6. Six Meridian Chitin Ribs & Six Belly Bio-Nodes (360-Degree Polish)
  for (let ri = 0; ri < 6; ri++) {
    const ang = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const pts = [];
    const rads = [];
    for (let si = 0; si <= 6; si++) {
      const u = si / 6;
      const y = L.eggBaseY + 0.02 * S + u * (L.eggBodyH - 0.03 * S);
      const rSurf = evalEggR(u) + 0.004 * S;
      pts.push([Math.cos(ang) * rSurf, y, Math.sin(ang) * rSurf]);
      rads.push((0.022 + 0.012 * Math.sin(u * Math.PI)) * S);
    }
    const ribGeo = makeTaperedTube(pts, rads, 10, 6, { profile: 'd_trim', aspect: 0.85 });
    const ribMesh = makeMesh(`egg_chitin_rib_${ri + 1}`, ribGeo, matRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const pustuleGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (let pi = 0; pi < 6; pi++) {
    const ang = (pi / 6) * Math.PI * 2 + 0.26;
    const u = 0.28 + (pi % 2) * 0.22;
    const y = L.eggBaseY + u * L.eggBodyH;
    const rSurf = evalEggR(u) + 0.002 * S;
    const pustule = makeMesh(`egg_bio_node_${pi + 1}`, pustuleGeo, pi % 2 === 0 ? matBioCore : matInner, false);
    pustule.position.set(Math.cos(ang) * rSurf, y, Math.sin(ang) * rSurf);
    pustule.scale.set(1.0, 0.82, 1.0);
    animGroup.add(pustule);
  }
  pustuleGeo.dispose();

  // 7. Root Tendrils & Anchored Spore Buds (Driven by tendrilCount)
  const budGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (let ti = 0; ti < tendrilCount; ti++) {
    const ang = (ti / tendrilCount) * Math.PI * 2 + (rand() - 0.5) * 0.16;
    const rEnd = L.rPlinth * (0.78 + rand() * 0.10);
    const pts = [
      [Math.cos(ang) * L.rEgg * 0.72, L.eggBaseY + L.eggBodyH * 0.20, Math.sin(ang) * L.rEgg * 0.72],
      [Math.cos(ang + 0.08) * L.rCollar * 0.96, L.plinthH * 1.18, Math.sin(ang + 0.08) * L.rCollar * 0.96],
      [Math.cos(ang - 0.06) * rEnd * 0.86, L.plinthH * 0.92, Math.sin(ang - 0.06) * rEnd * 0.86],
      [Math.cos(ang) * rEnd, L.plinthH * 0.42, Math.sin(ang) * rEnd]
    ];
    const tendrilGeo = makeTaperedTube(pts, [0.028 * S, 0.024 * S, 0.018 * S, 0.012 * S], 10, 6);
    const tendrilMesh = makeMesh(`egg_root_tendril_${ti + 1}`, tendrilGeo, matRib);
    animGroup.add(tendrilMesh);
    tendrilGeo.dispose();

    const bud = makeMesh(`egg_tendril_bud_${ti + 1}`, budGeo, ti % 2 === 0 ? matBioCore : matInner, false);
    bud.position.set(pts[3][0] * 0.95, L.plinthH * 0.62, pts[3][2] * 0.95);
    animGroup.add(bud);
  }
  budGeo.dispose();

  // 8. Hero Asymmetric Brood Cluster & Exoplanet Crystals (Driven by hasBroodCluster)
  if (hasBroodCluster) {
    const miniEggProfile = [
      [0, 0],
      [0.062 * S, 0],
      [0.086 * S, 0.06 * S],
      [0.082 * S, 0.14 * S],
      [0.056 * S, 0.21 * S],
      [0.022 * S, 0.25 * S],
      [0, 0.26 * S]
    ];
    const miniEggGeo = makeLatheProfile(miniEggProfile, 14, null, 34);
    const miniRingGeo = new THREE.TorusGeometry(0.068 * S, 0.015 * S, 6, 12);

    const broodSpots = [
      { id: 1, x: 0.30 * S, z: 0.20 * S, sc: 1.0, tiltX: 0.14, tiltZ: -0.18 },
      { id: 2, x: -0.26 * S, z: -0.24 * S, sc: 0.82, tiltX: -0.12, tiltZ: 0.16 }
    ];
    for (const bs of broodSpots) {
      const mEgg = markNamedPart(makeMesh(`brood_mini_egg_${bs.id}`, miniEggGeo, matShell));
      mEgg.position.set(bs.x, L.plinthH * 0.68, bs.z);
      mEgg.scale.set(bs.sc, bs.sc, bs.sc);
      mEgg.rotation.set(bs.tiltX, bs.id * 1.1, bs.tiltZ);
      animGroup.add(mEgg);

      const mRing = makeMesh(`brood_mini_collar_${bs.id}`, miniRingGeo, matRib);
      mRing.rotation.x = Math.PI * 0.5;
      mRing.position.set(bs.x, L.plinthH * 0.82, bs.z);
      mRing.scale.set(bs.sc, bs.sc, bs.sc);
      animGroup.add(mRing);
    }
    miniEggGeo.dispose();
    miniRingGeo.dispose();

    const crystalSpots = [
      { id: 1, x: -0.34 * S, z: 0.16 * S, h: 0.26 * S, r: 0.042 * S, tiltX: 0.22, tiltZ: 0.28 },
      { id: 2, x: -0.28 * S, z: 0.24 * S, h: 0.18 * S, r: 0.032 * S, tiltX: 0.32, tiltZ: 0.18 },
      { id: 3, x: 0.22 * S, z: -0.30 * S, h: 0.22 * S, r: 0.036 * S, tiltX: -0.26, tiltZ: -0.20 }
    ];
    for (const cs of crystalSpots) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(cs.r, cs.h, 6)));
      const cMesh = makeMesh(`exo_crystal_shard_${cs.id}`, cGeo, matCrystal, false);
      cMesh.position.set(cs.x, L.plinthH * 0.72 + cs.h * 0.36, cs.z);
      cMesh.rotation.set(cs.tiltX, cs.id * 0.9, cs.tiltZ);
      animGroup.add(cMesh);
      cGeo.dispose();
    }
  }

  // 9. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.coreBaseY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownY + L.petalH * 0.96, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(eggMainMesh, {
    name: 'col_egg_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(plinthMesh, {
    name: 'col_egg_nest',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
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