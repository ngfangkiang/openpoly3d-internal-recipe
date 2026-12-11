// Asset: alien_clutch_egg | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Organic bioluminescent alien egg clutch nestled in a sculpted exoplanet brood mound.
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'alien_clutch_egg',
  name: 'Alien Clutch Egg',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'biome_scatter', 'bioluminescent_night', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'egg', 'clutch', 'nest', 'bioluminescent', 'organic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground approach point in front of the alien brood mound',
    top_stack: 'Crown aperture above the hero central egg for spore or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xeno_jade',
      options: ['xeno_jade', 'nebula_violet', 'crimson_hive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clutchSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.8,
      max: 1.25,
      step: 0.05
    },
    eggCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 2,
      max: 5,
      step: 1
    },
    hasSporeTendrils: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xeno Jade Brood',
      values: { colorway: 'xeno_jade', accentColor: '', clutchSpread: 1.0, eggCount: 4, hasSporeTendrils: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Young Dormant Clutch',
      values: { colorway: 'xeno_jade', accentColor: '', clutchSpread: 0.8, eggCount: 2, hasSporeTendrils: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Matriarch Hive Cluster',
      values: { colorway: 'crimson_hive', accentColor: '', clutchSpread: 1.25, eggCount: 5, hasSporeTendrils: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Bioluminescent Hatch',
      values: { colorway: 'nebula_violet', accentColor: '#00E5FF', clutchSpread: 1.05, eggCount: 4, hasSporeTendrils: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Ridge Egg Nest',
      values: { colorway: 'crimson_hive', accentColor: '#FF9E2C', clutchSpread: 1.15, eggCount: 3, hasSporeTendrils: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'exoplanet_spore_tower',
    'alien_crystal_cluster',
    'bioluminescent_tendril_arch',
    'xeno_chitin_hatchling'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeImplicitBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferWorldTerrainRoleProfile, registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xeno_jade', 'nebula_violet', 'crimson_hive'], 'xeno_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clutchSpread = clamp(options.clutchSpread, 0.8, 1.25, 1.0);
  const eggCount = clampInt(options.eggCount, 2, 5, 4);
  const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, clutchSpread, eggCount, hasSporeTendrils, nightMode, scale: S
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
    xeno_jade: {
      shell: '#4B8B6F',
      rib: '#284C42',
      resin: '#3E384E',
      stone: '#4D5263',
      crystal: '#60A892',
      mucus: '#9BF2DF',
      glow: '#39FFB8'
    },
    nebula_violet: {
      shell: '#6A4E8E',
      rib: '#3B2854',
      resin: '#2E2B42',
      stone: '#484B5E',
      crystal: '#8E68C4',
      mucus: '#C6A8FF',
      glow: '#00E5FF'
    },
    crimson_hive: {
      shell: '#8F3E48',
      rib: '#4D222A',
      resin: '#3D2B30',
      stone: '#52494D',
      crystal: '#B85D4E',
      mucus: '#FFB5A8',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xeno_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const moundRadius = 0.62 * clutchSpread * S;
  const moundH = 0.22 * S;
  const heroEggBaseY = 0.12 * S;
  const heroEggH = 0.78 * S;
  const rHeroBelly = 0.235 * S;
  const coreY = heroEggBaseY + heroEggH * 0.89;
  const rSubEgg = 0.125 * S;
  const subEggH = 0.38 * S;
  const rOrbit = Math.max(rHeroBelly + rSubEgg + 0.055 * S, 0.40 * clutchSpread * S);

  const L = strictLayout({
    S,
    clutchSpread,
    eggCount,
    moundRadius,
    moundH,
    heroEggBaseY,
    heroEggH,
    rHeroBelly,
    coreY,
    rSubEgg,
    subEggH,
    rOrbit
  });

  const matStone = makeMat('mat_nest_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matResin = makeMat('mat_nest_resin', 'organic_skin', {
    color: pal.resin, roughness: 0.74, metalness: 0.04, microKind: 'hide_wrinkle', aoBottom: 0.56
  });
  const matShell = makeMat('mat_egg_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.06, microKind: 'scales', aoBottom: 0.62
  });
  const matRib = makeMat('mat_egg_rib', 'secondary_trim', {
    color: pal.rib, roughness: 0.56, metalness: 0.08, microKind: 'horn_bone'
  });
  const matCrystal = makeMat('mat_egg_crystal', 'stone_mineral', {
    color: pal.crystal, roughness: 0.26, metalness: 0.36, hdrMetalness: 0.68
  });
  const matMucus = makeMat('mat_egg_mucus', 'glass_clear', {
    color: pal.mucus, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.52, depthWrite: false, transparentLayer: 'outer'
  });
  const matGlow = makeMat('mat_egg_core', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xeno_jade;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nest_stone) matByName.mat_nest_stone.color.set(p.stone);
    if (matByName.mat_nest_resin) matByName.mat_nest_resin.color.set(p.resin);
    if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
    if (matByName.mat_egg_rib) matByName.mat_egg_rib.color.set(p.rib);
    if (matByName.mat_egg_crystal) matByName.mat_egg_crystal.color.set(p.crystal);
    if (matByName.mat_egg_mucus) matByName.mat_egg_mucus.color.set(p.mucus);
    if (matByName.mat_egg_core) {
      matByName.mat_egg_core.color.set(g);
      setDayEmissive(matByName.mat_egg_core, g, 0.24);
      setNightEmissive(matByName.mat_egg_core, g, 1.45);
    }
  });

  const moundPrimitives = [
    { op: 'add', pos: [0, L.moundH * 0.42, 0], rx: L.moundRadius * 0.96, ry: L.moundH * 0.72, rz: L.moundRadius * 0.92 },
    { op: 'add', pos: [L.moundRadius * 0.46, L.moundH * 0.28, L.moundRadius * 0.34], rx: L.moundRadius * 0.46, ry: L.moundH * 0.48, rz: L.moundRadius * 0.42 },
    { op: 'add', pos: [-L.moundRadius * 0.48, L.moundH * 0.26, L.moundRadius * 0.28], rx: L.moundRadius * 0.44, ry: L.moundH * 0.46, rz: L.moundRadius * 0.44 },
    { op: 'add', pos: [L.moundRadius * 0.36, L.moundH * 0.30, -L.moundRadius * 0.46], rx: L.moundRadius * 0.48, ry: L.moundH * 0.50, rz: L.moundRadius * 0.44 },
    { op: 'add', pos: [-L.moundRadius * 0.40, L.moundH * 0.28, -L.moundRadius * 0.40], rx: L.moundRadius * 0.44, ry: L.moundH * 0.48, rz: L.moundRadius * 0.44 },
    { op: 'sub', pos: [0, L.moundH * 1.15, 0], rx: L.rHeroBelly * 1.15, ry: L.moundH * 0.55, rz: L.rHeroBelly * 1.15 }
  ];
  const moundGeo = makeImplicitBlob(moundPrimitives, {
    resolution: 22, blend: 0.14 * S, noiseAmp: 0.018 * S, noiseFreq: 3.4, creaseAO: 0.32, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('brood_mound_base', moundGeo, matResin));
  moundMesh.position.set(0, L.moundH * 0.14, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const heroCollarPairs = [
    [0, 0],
    [L.rHeroBelly * 1.32, 0.01 * S],
    [L.rHeroBelly * 1.24, 0.07 * S],
    [L.rHeroBelly * 1.06, 0.13 * S],
    [L.rHeroBelly * 0.94, 0.15 * S],
    [0, 0.12 * S]
  ];
  const heroCollarGeo = makeLatheProfile(heroCollarPairs, 18);
  const heroCollar = markNamedPart(makeMesh('hero_egg_collar', heroCollarGeo, matRib));
  heroCollar.position.set(0, L.heroEggBaseY - 0.04 * S, 0);
  animGroup.add(heroCollar);
  heroCollarGeo.dispose();

  const evalHeroEggR = (u) => {
    if (u <= 0.0) return 0;
    if (u >= 1.0) return 0;
    const belly = Math.sin(Math.pow(u, 0.72) * Math.PI);
    const bulge = 1.0 + 0.14 * Math.sin(u * Math.PI * 2.0) * (1.0 - u);
    return L.rHeroBelly * belly * bulge;
  };
  const heroEggPairs = [[0, 0]];
  const heroProfileSteps = 14;
  for (let i = 1; i < heroProfileSteps; i++) {
    const u = i / heroProfileSteps;
    heroEggPairs.push([evalHeroEggR(u), u * L.heroEggH]);
  }
  heroEggPairs.push([L.rHeroBelly * 0.24, L.heroEggH * 0.97]);
  heroEggPairs.push([0, L.heroEggH * 0.92]);
  const heroEggGeo = makeLatheProfile(heroEggPairs, 22);
  const heroEggMesh = markNamedPart(makeMesh('hero_alien_egg', heroEggGeo, matShell));
  heroEggMesh.position.set(0, L.heroEggBaseY, 0);
  animGroup.add(heroEggMesh);
  heroEggGeo.dispose();

  const spotDecalMat = makeCanvasDecal('mat_egg_bio_spots', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const grd = ctx2d.createRadialGradient(w * 0.5, h * 0.5, w * 0.08, w * 0.5, h * 0.5, w * 0.44);
    grd.addColorStop(0, glowHex);
    grd.addColorStop(0.55, pal.rib);
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx2d.fillStyle = grd;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (const [dx, dy, dr] of [[-0.22, -0.18, 0.08], [0.24, -0.14, 0.06], [0.16, 0.22, 0.07], [-0.18, 0.20, 0.06]]) {
      ctx2d.fillStyle = glowHex;
      ctx2d.beginPath();
      ctx2d.arc(w * (0.5 + dx), h * (0.5 + dy), w * dr, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('hero_egg_bio_crest', heroEggMesh, spotDecalMat, [0.19 * S, 0.19 * S], {
    face: '+z', shape: 'circle', offsetUV: [0, 0.05 * S], surfaceOffset: 0.005 * S,
    conformToSurface: 'auto', parent: animGroup
  });

  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const az = (i / ribCount) * Math.PI * 2 + 0.32;
    const pts = [];
    const rads = [];
    for (let k = 0; k <= 7; k++) {
      const u = 0.05 + (k / 7) * 0.84;
      const rSurf = evalHeroEggR(u) + 0.008 * S;
      const twist = az + Math.sin(u * Math.PI) * 0.16;
      pts.push([Math.cos(twist) * rSurf, L.heroEggBaseY + u * L.heroEggH, Math.sin(twist) * rSurf]);
      rads.push((0.024 - 0.011 * u) * S);
    }
    const ribGeo = makeTaperedTube(pts, rads, 10, 7, { profile: 'd_trim', aspect: 1.25 });
    const ribMesh = makeMesh(`hero_egg_rib_${i + 1}`, ribGeo, matRib);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const petalGeo = makeCurvedPatch(0.115 * S, 0.165 * S, 0.022 * S, 0.42, 0.58, { segX: 6, segY: 6, oval: 0.85 });
  for (let p = 0; p < 4; p++) {
    const ang = (p / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rPetal = L.rHeroBelly * 0.46;
    const petal = markNamedPart(makeMesh(`hero_crown_petal_${p + 1}`, petalGeo, matRib));
    petal.position.set(Math.sin(ang) * rPetal, L.heroEggBaseY + L.heroEggH * 0.90, Math.cos(ang) * rPetal);
    petal.rotation.set(-0.46, ang, 0);
    animGroup.add(petal);
  }
  petalGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.65 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));
  const coreMesh = markNamedPart(makeMesh('hero_embryo_core', coreGeo, matGlow, false));
  coreMesh.scale.set(0.92, 1.24, 0.92);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const domeGeo = makeSmoothBlob(0.095 * S, { wSeg: 12, hSeg: 10, amp: 0.04, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 3 });
  const domeMesh = makeMesh('hero_embryo_membrane', domeGeo, matMucus, false);
  domeMesh.position.set(0, L.coreY - 0.015 * S, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const subEggPairs = [
    [0, 0],
    [L.rSubEgg * 0.68, L.subEggH * 0.08],
    [L.rSubEgg * 0.98, L.subEggH * 0.28],
    [L.rSubEgg * 1.00, L.subEggH * 0.46],
    [L.rSubEgg * 0.86, L.subEggH * 0.68],
    [L.rSubEgg * 0.52, L.subEggH * 0.88],
    [0, L.subEggH]
  ];
  const subEggGeo = makeLatheProfile(subEggPairs, 16);
  const subCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rSubEgg * 1.22, 0.01 * S],
    [L.rSubEgg * 1.14, 0.065 * S],
    [L.rSubEgg * 0.92, 0.095 * S],
    [0, 0.075 * S]
  ], 14);
  const poreGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleY: 0.72, seed: 11 });

  for (let i = 0; i < L.eggCount; i++) {
    const baseAz = (i / L.eggCount) * Math.PI * 2 + 0.45;
    const az = baseAz + (rand() - 0.5) * 0.14;
    const sizeJitter = 0.86 + (i % 3) * 0.11;
    const dist = Math.min(L.rOrbit * (0.94 + (i % 2) * 0.08), L.moundRadius * 0.76);
    const ex = Math.cos(az) * dist;
    const ez = Math.sin(az) * dist;
    const ey = L.moundH * 0.34;
    const tiltOut = 0.14 + (i % 2) * 0.06;

    const collar = makeMesh(`clutch_collar_${i + 1}`, subCollarGeo, matRib);
    collar.position.set(ex, ey - 0.025 * S, ez);
    collar.scale.setScalar(sizeJitter);
    animGroup.add(collar);

    const egg = markNamedPart(makeMesh(`clutch_egg_${i + 1}`, subEggGeo, matShell));
    egg.position.set(ex, ey, ez);
    egg.scale.set(sizeJitter, sizeJitter * (0.95 + (i % 2) * 0.12), sizeJitter);
    egg.rotation.set(Math.sin(az) * tiltOut, -az, -Math.cos(az) * tiltOut);
    animGroup.add(egg);

    const tipH = L.subEggH * sizeJitter * (0.95 + (i % 2) * 0.12) * 0.95;
    const pore = makeMesh(`clutch_egg_pore_${i + 1}`, poreGeo, matGlow, false);
    pore.position.set(
      ex + Math.cos(az) * Math.sin(tiltOut) * tipH,
      ey + Math.cos(tiltOut) * tipH,
      ez + Math.sin(az) * Math.sin(tiltOut) * tipH
    );
    animGroup.add(pore);
  }
  subEggGeo.dispose();
  subCollarGeo.dispose();
  poreGeo.dispose();

  const rockSpecs = [
    [1, L.moundRadius * 0.78, L.moundRadius * 0.46, 0.14 * S, 0.85, 0.55, 0.95, 21],
    [2, -L.moundRadius * 0.72, L.moundRadius * 0.54, 0.12 * S, 1.05, 0.52, 0.88, 37],
    [3, -L.moundRadius * 0.66, -L.moundRadius * 0.62, 0.16 * S, 1.10, 0.68, 0.92, 53],
    [4, L.moundRadius * 0.68, -L.moundRadius * 0.58, 0.13 * S, 0.95, 0.58, 1.05, 71]
  ];
  for (const [ri, rx, rz, rRad, sx, sy, sz, rSeed] of rockSpecs) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: rSeed
    })));
    const rock = makeMesh(`brood_rock_${ri}`, rGeo, matStone);
    rock.position.set(rx, rRad * sy * 0.78, rz);
    rock.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI, (rand() - 0.5) * 0.12);
    animGroup.add(rock);
    rGeo.dispose();
  }

  if (hasSporeTendrils) {
    const tendrilAngles = [0.22, 1.48, 2.74, 4.12, 5.36];
    for (let t = 0; t < tendrilAngles.length; t++) {
      const ang = tendrilAngles[t];
      const r0 = L.rHeroBelly * 0.95;
      const r1 = L.moundRadius * 0.68;
      const r2 = L.moundRadius * 1.08;
      const bend = (t % 2 === 0 ? 1 : -1) * 0.18;
      const pts = [
        [Math.cos(ang) * r0, L.moundH * 0.72, Math.sin(ang) * r0],
        [Math.cos(ang + bend * 0.5) * r1, L.moundH * 0.52, Math.sin(ang + bend * 0.5) * r1],
        [Math.cos(ang + bend) * (r1 + r2) * 0.5, L.moundH * 0.18, Math.sin(ang + bend) * (r1 + r2) * 0.5],
        [Math.cos(ang + bend * 1.15) * r2, 0.022 * S, Math.sin(ang + bend * 1.15) * r2]
      ];
      const tGeo = makeTaperedTube(pts, [0.036 * S, 0.028 * S, 0.020 * S, 0.011 * S], 10, 7);
      const tMesh = makeMesh(`brood_tendril_${t + 1}`, tGeo, matRib);
      animGroup.add(tMesh);
      tGeo.dispose();
    }

    const sporeBulbGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.022 * S],
      [0.048 * S, 0.052 * S],
      [0.032 * S, 0.084 * S],
      [0, 0.098 * S]
    ], 12);
    const stalkConfigs = [
      [1, 0.78, 0.54, 0.42 * S, 0.16 * S],
      [2, 1.18, 0.62, 0.34 * S, 0.19 * S],
      [3, 0.42, 0.66, 0.28 * S, 0.15 * S]
    ];
    for (const [si, sAng, rFrac, sH, sOut] of stalkConfigs) {
      const bx = Math.cos(sAng) * L.moundRadius * rFrac;
      const bz = Math.sin(sAng) * L.moundRadius * rFrac;
      const tipX = bx + Math.cos(sAng) * sOut;
      const tipY = L.moundH * 0.55 + sH;
      const tipZ = bz + Math.sin(sAng) * sOut;
      const stalkGeo = makeTaperedTube([
        [bx, L.moundH * 0.38, bz],
        [bx + Math.cos(sAng) * sOut * 0.35, L.moundH * 0.46 + sH * 0.55, bz + Math.sin(sAng) * sOut * 0.35],
        [tipX, tipY, tipZ]
      ], [0.022 * S, 0.016 * S, 0.012 * S], 8, 6);
      const stalk = markNamedPart(makeMesh(`spore_stalk_${si}`, stalkGeo, matRib));
      const bulb = makeMesh(`spore_bulb_${si}`, sporeBulbGeo, matGlow, false);
      bulb.position.set(tipX, tipY - 0.01 * S, tipZ);
      bulb.rotation.set(Math.sin(sAng) * 0.28, 0, -Math.cos(sAng) * 0.28);
      animGroup.add(stalk, bulb);
      stalkGeo.dispose();
    }
    sporeBulbGeo.dispose();

    const shardSpecs = [
      [1, -L.moundRadius * 0.62, -L.moundRadius * 0.52, 0.28 * S, 0.052 * S, -0.24, 0.32],
      [2, -L.moundRadius * 0.50, -L.moundRadius * 0.64, 0.20 * S, 0.042 * S, -0.34, 0.18]
    ];
    for (const [ci, cx, cz, cH, cR, rx, rz] of shardSpecs) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0],
        [cR, 0.01 * S],
        [cR * 0.85, cH * 0.72],
        [0, cH]
      ], 6)));
      const shard = markNamedPart(makeMesh(`exo_crystal_shard_${ci}`, cGeo, matCrystal));
      shard.position.set(cx, L.moundH * 0.32, cz);
      shard.rotation.set(rx, ci * 0.9, rz);
      animGroup.add(shard);
      cGeo.dispose();
    }
  }

  addSocket('front_entry', animGroup, [0, 0, L.moundRadius + 0.12 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.heroEggBaseY + L.heroEggH + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(moundMesh, {
    name: 'col_brood_mound',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addAutoCollider(heroEggMesh, {
    name: 'col_hero_egg',
    type: 'capsule',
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