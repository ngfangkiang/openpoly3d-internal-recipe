// Asset: ovoid_alien_egg | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | 4-petal hatching ovoid alien egg with bioluminescent core
export const meta = {
  id: 'ovoid_alien_egg',
  name: 'Ovoid Alien Egg',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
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
  affordances: ['placeable_floor', 'biome_scatter', 'bioluminescent_night', 'hatchable_pod', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'egg', 'ovoid', 'pod', 'bioluminescent', 'organic', 'nature', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tile_center: 'Incubation cavity anchor inside the crown opening for hatching larva or spore VFX',
    front_entry: 'Front approach anchor facing +Z for interaction or creature emergence'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xeno_jade',
      options: ['xeno_jade', 'abyssal_violet', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eggHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.80,
      max: 1.36,
      step: 0.04
    },
    hasSporeCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hatchOpen: {
      type: 'number',
      group: 'state',
      default: 0.20,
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xeno Jade Brood Egg',
      values: { colorway: 'xeno_jade', accentColor: '', eggHeight: 1.08, hasSporeCluster: true, hatchOpen: 0.20, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Amber Pod',
      values: { colorway: 'solar_amber', accentColor: '', eggHeight: 0.82, hasSporeCluster: false, hatchOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Blooming Abyssal Matriarch',
      values: { colorway: 'abyssal_violet', accentColor: '', eggHeight: 1.32, hasSporeCluster: true, hatchOpen: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Hatching',
      values: { colorway: 'xeno_jade', accentColor: '#00E5FF', eggHeight: 1.12, hasSporeCluster: true, hatchOpen: 0.90, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Solitary Tall Spire Egg',
      values: { colorway: 'solar_amber', accentColor: '#FF3B6B', eggHeight: 1.20, hasSporeCluster: false, hatchOpen: 0.50, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'bioluminescent_spore_stalk',
    'alien_chitin_nest_mound',
    'exoplanet_crystal_cluster',
    'xenomorph_hatchling_pet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferWorldTerrainRoleProfile,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xeno_jade', 'abyssal_violet', 'solar_amber'], 'xeno_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eggHeight = clamp(options.eggHeight, 0.80, 1.36, 1.08);
  const hasSporeCluster = options.hasSporeCluster !== undefined ? Boolean(options.hasSporeCluster) : true;
  const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.20);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, eggHeight, hasSporeCluster, hatchOpen, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'nature_structure', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    xeno_jade: {
      shell: '#3B6B58', rib: '#254038', membrane: '#8FD3B4',
      rock: '#3E4552', tendril: '#4D3D4E', glow: '#4CFF88'
    },
    abyssal_violet: {
      shell: '#4C3A6E', rib: '#2A2242', membrane: '#B58DF4',
      rock: '#353B48', tendril: '#523850', glow: '#FF3B9A'
    },
    solar_amber: {
      shell: '#8C5630', rib: '#4E2F1E', membrane: '#F4C88F',
      rock: '#5A524C', tendril: '#5E3A28', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xeno_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const eggH = eggHeight * S;
  const rEgg = eggH * 0.335;
  const plinthH = 0.14 * S;
  const rPlinth = rEgg * 1.68;
  const eggBaseY = plinthH * 0.68;
  const shellH = eggH * 0.78;
  const crownY = eggBaseY + shellH;
  const rRim = rEgg * 0.51;
  const petalLen = eggH * 0.26;
  const L = strictLayout({
    S, eggH, rEgg, plinthH, rPlinth, eggBaseY, shellH, crownY, rRim, petalLen
  });

  const matRock = makeMat('mat_egg_rock', 'stone_mineral', {
    color: pal.rock, roughness: 0.88, metalness: 0.02,
    microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTendril = makeMat('mat_egg_tendril', 'organic_skin', {
    color: pal.tendril, roughness: 0.72, metalness: 0.03, microKind: 'hide_wrinkle'
  });
  const matShell = makeMat('mat_egg_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.06,
    microKind: 'scales', clearcoat: 0.20, clearcoatRoughness: 0.34
  });
  const matRib = makeMat('mat_egg_rib', 'secondary_trim', {
    color: pal.rib, roughness: 0.56, metalness: 0.08, microKind: 'horn_bone'
  });
  const matMembrane = makeMat('mat_egg_membrane', 'organic_skin', {
    color: pal.membrane, roughness: 0.18, metalness: 0.06,
    clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matSacGlass = makeMat('mat_egg_sac_glass', 'glass_clear', {
    color: pal.membrane, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matGlow = makeMat('mat_egg_biolum', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.85, pulseAmpRange: [0.65, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xeno_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_egg_rock) matByName.mat_egg_rock.color.set(p.rock);
    if (matByName.mat_egg_tendril) matByName.mat_egg_tendril.color.set(p.tendril);
    if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
    if (matByName.mat_egg_rib) matByName.mat_egg_rib.color.set(p.rib);
    if (matByName.mat_egg_membrane) matByName.mat_egg_membrane.color.set(p.membrane);
    if (matByName.mat_egg_sac_glass) matByName.mat_egg_sac_glass.color.set(p.membrane);
    if (matByName.mat_egg_biolum) {
      matByName.mat_egg_biolum.color.set(gHex);
      setDayEmissive(matByName.mat_egg_biolum, gHex, 0.32);
      setNightEmissive(matByName.mat_egg_biolum, gHex, 1.45);
    }
  });

  const evalEggRadius = (u) => L.rEgg * (0.36 + 0.64 * Math.sin(Math.pow(clamp(u, 0, 1, 0), 0.72) * Math.PI * 0.90));

  const plinthDiscGeo = makeLatheProfile([
    [0, 0], [L.rPlinth * 0.96, 0], [L.rPlinth * 1.02, L.plinthH * 0.35],
    [L.rPlinth * 0.88, L.plinthH * 0.86], [L.rPlinth * 0.56, L.plinthH], [0, L.plinthH]
  ], 20, [1.05, 1.0, 0.98]);
  const plinthBase = markNamedPart(makeMesh('egg_bio_plinth', plinthDiscGeo, matRock));
  animGroup.add(plinthBase);
  plinthDiscGeo.dispose();

  const crustMoundGeo = makeSmoothBlob(L.rPlinth * 0.78, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 2.8, scaleX: 1.08, scaleY: 0.26, scaleZ: 1.02, seed: 11
  });
  const crustMound = makeMesh('egg_bio_crust_mound', crustMoundGeo, matTendril);
  crustMound.position.set(0, L.plinthH * 0.74, 0);
  animGroup.add(crustMound);
  crustMoundGeo.dispose();

  const shellPairs = [[0, 0]];
  const shellSteps = 12;
  for (let i = 0; i <= shellSteps; i++) {
    const u = i / shellSteps;
    shellPairs.push([evalEggRadius(u), u * L.shellH]);
  }
  shellPairs.push([L.rRim * 0.98, L.shellH + 0.018 * S]);
  shellPairs.push([L.rRim * 0.84, L.shellH - 0.008 * S]);
  shellPairs.push([L.rRim * 0.76, L.shellH * 0.74]);
  shellPairs.push([L.rEgg * 0.32, L.shellH * 0.52]);
  shellPairs.push([0, L.shellH * 0.48]);

  const shellGeo = makeLatheProfile(shellPairs, 22, [1.0, 1.0, 0.96]);
  const shellMesh = markNamedPart(makeMesh('egg_ovoid_shell', shellGeo, matShell));
  shellMesh.position.set(0, L.eggBaseY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const liningGeo = makeSmoothBlob(L.rEgg * 0.34, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.4, scaleX: 1.0, scaleY: 0.58, scaleZ: 0.96, seed: 17
  });
  const liningMesh = makeMesh('egg_inner_lining', liningGeo, matMembrane);
  liningMesh.position.set(0, L.eggBaseY + L.shellH * 0.54, 0);
  animGroup.add(liningMesh);
  liningGeo.dispose();

  const calyxGeo = makeLatheProfile([
    [0, 0], [L.rEgg * 0.84, 0], [L.rEgg * 1.03, L.eggH * 0.13],
    [L.rEgg * 1.05, L.eggH * 0.24], [L.rEgg * 0.96, L.eggH * 0.27],
    [L.rEgg * 0.78, L.eggH * 0.16], [0, L.eggH * 0.08]
  ], 18, [1.02, 1.0, 0.98]);
  const calyxMesh = markNamedPart(makeMesh('egg_base_calyx', calyxGeo, matRib));
  calyxMesh.position.set(0, L.eggBaseY - 0.012 * S, 0);
  animGroup.add(calyxMesh);
  calyxGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.eggBaseY + L.shellH * 0.72, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.80 }
  }));

  const coreGeo = makeSmoothBlob(L.rEgg * 0.24, {
    wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.4, scaleX: 0.92, scaleY: 1.18, scaleZ: 0.92, seed: 23
  });
  const coreMesh = markNamedPart(makeMesh('egg_embryo_core', coreGeo, matGlow, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const sacGeo = makeSmoothBlob(L.rEgg * 0.31, {
    wSeg: 12, hSeg: 10, amp: 0.06, freq: 2.2, scaleX: 0.96, scaleY: 1.16, scaleZ: 0.96, seed: 29
  });
  const sacMesh = markNamedPart(makeMesh('egg_embryo_sac', sacGeo, matSacGlass, false));
  corePivot.add(sacMesh);
  sacGeo.dispose();

  for (let fi = 0; fi < 3; fi++) {
    const fAng = (fi / 3) * Math.PI * 2 + 0.35;
    const fPts = [
      [Math.sin(fAng) * L.rEgg * 0.10, -L.eggH * 0.06, Math.cos(fAng) * L.rEgg * 0.10],
      [Math.sin(fAng) * L.rEgg * 0.19, -L.eggH * 0.12, Math.cos(fAng) * L.rEgg * 0.19],
      [Math.sin(fAng) * L.rEgg * 0.24, -L.eggH * 0.18, Math.cos(fAng) * L.rEgg * 0.24]
    ];
    const filGeo = makeTaperedTube(fPts, [0.016 * S, 0.012 * S, 0.015 * S], 8, 6);
    const fil = makeMesh(`egg_core_filament_${fi + 1}`, filGeo, matMembrane, false);
    corePivot.add(fil);
    filGeo.dispose();
  }

  const petalPath = [
    [0, -0.022 * S, 0.014 * S],
    [0, L.petalLen * 0.34, -L.rRim * 0.14],
    [0, L.petalLen * 0.70, -L.rRim * 0.44],
    [0, L.petalLen * 0.96, -L.rRim * 0.86]
  ];
  const petalOuterGeo = makeLoftSurface(petalPath, [
    { t: 0.0, profile: 'd_trim', scaleX: 0.052 * S, scaleY: L.rRim * 0.70 },
    { t: 0.35, profile: 'd_trim', scaleX: 0.056 * S, scaleY: L.rRim * 0.64 },
    { t: 0.72, profile: 'd_trim', scaleX: 0.042 * S, scaleY: L.rRim * 0.44 },
    { t: 1.0, profile: 'd_trim', scaleX: 0.020 * S, scaleY: L.rRim * 0.14 }
  ], { tubularSeg: 8, radialSeg: 8, normalHint: [0, 0, 1], binormalHint: [1, 0, 0] });

  const petalInnerPath = [
    [0, 0.012 * S, -0.018 * S],
    [0, L.petalLen * 0.36, -L.rRim * 0.19],
    [0, L.petalLen * 0.70, -L.rRim * 0.48],
    [0, L.petalLen * 0.90, -L.rRim * 0.80]
  ];
  const petalInnerGeo = makeLoftSurface(petalInnerPath, [
    { t: 0.0, profile: 'd_trim', scaleX: 0.024 * S, scaleY: L.rRim * 0.46 },
    { t: 0.45, profile: 'd_trim', scaleX: 0.028 * S, scaleY: L.rRim * 0.42 },
    { t: 1.0, profile: 'd_trim', scaleX: 0.014 * S, scaleY: L.rRim * 0.12 }
  ], { tubularSeg: 6, radialSeg: 6, normalHint: [0, 0, -1], binormalHint: [1, 0, 0] });

  const openAngle = hatchOpen * 1.18;
  const petalDefs = [
    { tag: 'f', pos: [0, L.crownY, L.rRim * 0.94], meshYaw: 0, axis: 'x', limits: { x: [0, 78] }, rot: [openAngle, 0, 0] },
    { tag: 'b', pos: [0, L.crownY, -L.rRim * 0.94], meshYaw: Math.PI, axis: 'x', limits: { x: [-78, 0] }, rot: [-openAngle, 0, 0] },
    { tag: 'l', pos: [L.rRim * 0.98, L.crownY, 0], meshYaw: Math.PI * 0.5, axis: 'z', limits: { z: [-78, 0] }, rot: [0, 0, -openAngle] },
    { tag: 'r', pos: [-L.rRim * 0.98, L.crownY, 0], meshYaw: -Math.PI * 0.5, axis: 'z', limits: { z: [0, 78] }, rot: [0, 0, openAngle] }
  ];
  for (const pd of petalDefs) {
    const pPivot = markNamedPart(mountPivotAtLocal(`petal_${pd.tag}_pivot`, animGroup, pd.pos, {
      role: 'petal_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: [pd.axis],
      limitsDeg: pd.limits,
      defaultOpenRatio: hatchOpen
    }));
    const pOff = makeOffsetGroup(pPivot, `petal_${pd.tag}_offset`, { rot: pd.rot });
    const pOuter = makeMesh(`egg_crown_petal_${pd.tag}`, petalOuterGeo, matRib);
    pOuter.rotation.y = pd.meshYaw;
    const pInner = makeMesh(`egg_petal_lining_${pd.tag}`, petalInnerGeo, matMembrane);
    pInner.rotation.y = pd.meshYaw;
    pOff.add(pOuter, pInner);
  }
  petalOuterGeo.dispose();
  petalInnerGeo.dispose();

  const noduleGeo = makeSmoothBlob(0.032 * S, {
    wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.85, seed: 31
  });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.26;
    const ribPts = [];
    for (let s = 0; s <= 6; s++) {
      const u = 0.12 + (s / 6) * 0.84;
      const rr = evalEggRadius(u) + 0.008 * S;
      const sx = Math.sin(ang) * rr;
      const sz = Math.cos(ang) * rr * 0.96;
      ribPts.push([sx, L.eggBaseY + u * L.shellH, sz]);
    }
    const ribGeo = makeTaperedTube(ribPts, [0.034 * S, 0.030 * S, 0.026 * S, 0.022 * S, 0.018 * S, 0.015 * S, 0.014 * S], 12, 6);
    const ribMesh = makeMesh(`egg_chitin_rib_${i + 1}`, ribGeo, matRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();

    const nodAng = ang + Math.PI / 6;
    const nodU = 0.56 + (i % 2) * 0.14;
    const rNod = evalEggRadius(nodU) + 0.004 * S;
    const nod = makeMesh(`egg_biolum_nodule_${i + 1}`, noduleGeo, matGlow, false);
    nod.position.set(Math.sin(nodAng) * rNod, L.eggBaseY + nodU * L.shellH, Math.cos(nodAng) * rNod * 0.96);
    nod.rotation.y = nodAng;
    animGroup.add(nod);
  }
  noduleGeo.dispose();

  for (let ti = 0; ti < 6; ti++) {
    const tAng = (ti / 6) * Math.PI * 2 + (rand() - 0.5) * 0.28;
    const bend = (ti % 2 === 0 ? 1 : -1) * 0.24;
    const tPts = [
      [Math.sin(tAng) * L.rEgg * 0.78, L.eggBaseY + L.eggH * 0.12, Math.cos(tAng) * L.rEgg * 0.76],
      [Math.sin(tAng + bend * 0.4) * L.rEgg * 1.14, L.plinthH * 0.92, Math.cos(tAng + bend * 0.4) * L.rEgg * 1.10],
      [Math.sin(tAng + bend) * L.rPlinth * 0.88, L.plinthH * 0.42, Math.cos(tAng + bend) * L.rPlinth * 0.84]
    ];
    const tendGeo = makeTaperedTube(tPts, [0.038 * S, 0.026 * S, 0.014 * S], 10, 6);
    const tendMesh = makeMesh(`egg_root_tendril_${ti + 1}`, tendGeo, matTendril);
    animGroup.add(tendMesh);
    tendGeo.dispose();
  }

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.068 * S, 0.01 * S], [0.056 * S, 0.14 * S], [0.018 * S, 0.26 * S], [0, 0.28 * S]
  ], 6)));
  for (const [si, sx, sz, rx, rz, sc] of [
    [1, L.rEgg * 1.18, -L.rEgg * 0.78, -0.22, -0.26, 1.0],
    [2, L.rEgg * 0.96, -L.rEgg * 1.02, -0.30, -0.14, 0.72]
  ]) {
    const shard = makeMesh(`egg_basalt_shard_${si}`, shardGeo, matRock);
    shard.position.set(sx, L.plinthH * 0.56, sz);
    shard.rotation.set(rx, si * 1.1, rz);
    shard.scale.setScalar(sc);
    animGroup.add(shard);
  }
  shardGeo.dispose();

  const bioDecalMat = makeCanvasDecal('mat_egg_bio_marking', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.rib;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.membrane;
    ctx2d.globalAlpha = 0.65;
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5 + Math.cos(a) * w * 0.18, h * 0.5 + Math.sin(a) * h * 0.18, 16, 10, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.globalAlpha = 1.0;
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.08 });
  mountSurfaceDecal('egg_front_bio_mark', shellMesh, bioDecalMat, [L.rEgg * 0.56, L.rEgg * 0.56], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -L.shellH * 0.04],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasSporeCluster) {
    const rSat = L.rEgg * 0.38;
    const satH = L.eggH * 0.36;
    const satGeo = makeLatheProfile([
      [0, 0], [rSat * 0.55, 0], [rSat * 0.98, satH * 0.36],
      [rSat * 0.82, satH * 0.72], [rSat * 0.38, satH * 0.94], [0, satH]
    ], 16, [1.0, 1.0, 0.96]);
    const satEgg = markNamedPart(makeMesh('egg_satellite_pod', satGeo, matShell));
    satEgg.position.set(-L.rEgg * 1.04, L.plinthH * 0.58, L.rEgg * 0.68);
    satEgg.rotation.set(0.18, 0.42, 0.24);
    animGroup.add(satEgg);
    satGeo.dispose();

    const bulbGeo = makeSmoothBlob(0.046 * S, {
      wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: 1.0, scaleY: 1.22, scaleZ: 1.0, seed: 41
    });
    const sporeDefs = [
      { id: 1, base: [L.rEgg * 1.12, L.plinthH * 0.62, L.rEgg * 0.42], mid: [L.rEgg * 1.30, L.eggH * 0.24, L.rEgg * 0.48], tip: [L.rEgg * 1.22, L.eggH * 0.38, L.rEgg * 0.56], sc: 1.0 },
      { id: 2, base: [L.rEgg * 0.98, L.plinthH * 0.62, L.rEgg * 0.78], mid: [L.rEgg * 1.10, L.eggH * 0.18, L.rEgg * 0.94], tip: [L.rEgg * 1.02, L.eggH * 0.28, L.rEgg * 0.98], sc: 0.78 },
      { id: 3, base: [-L.rEgg * 0.88, L.plinthH * 0.62, -L.rEgg * 0.86], mid: [-L.rEgg * 1.06, L.eggH * 0.22, -L.rEgg * 0.96], tip: [-L.rEgg * 0.96, L.eggH * 0.34, -L.rEgg * 1.04], sc: 0.88 }
    ];
    for (const sd of sporeDefs) {
      const stGeo = makeTaperedTube([sd.base, sd.mid, sd.tip], [0.026 * S, 0.016 * S, 0.012 * S], 8, 6);
      const stalk = makeMesh(`egg_spore_stalk_${sd.id}`, stGeo, matTendril);
      animGroup.add(stalk);
      stGeo.dispose();

      const bulb = makeMesh(`egg_spore_bulb_${sd.id}`, bulbGeo, matGlow, false);
      bulb.position.set(sd.tip[0], sd.tip[1] + 0.016 * S * sd.sc, sd.tip[2]);
      bulb.scale.setScalar(sd.sc);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();

    for (const [ci, dz] of [[1, 0.06 * S], [2, -0.07 * S]]) {
      const cGeo = makeTaperedTube([
        [-L.rEgg * 0.74, L.eggBaseY + L.eggH * 0.10, L.rEgg * 0.46 + dz],
        [-L.rEgg * 0.94, L.plinthH * 1.18, L.rEgg * 0.62 + dz],
        [-L.rEgg * 1.16, L.plinthH * 0.68, L.rEgg * 0.76 + dz]
      ], [0.028 * S, 0.020 * S, 0.014 * S], 8, 6);
      const clasp = makeMesh(`egg_cluster_tendril_${ci}`, cGeo, matRib);
      animGroup.add(clasp);
      cGeo.dispose();
    }
  }

  addSocket('tile_center', animGroup, [0, L.eggBaseY + L.shellH * 0.72, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH * 0.5, L.rPlinth * 1.04], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthBase, {
    name: 'col_egg_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(shellMesh, {
    name: 'col_egg_shell',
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