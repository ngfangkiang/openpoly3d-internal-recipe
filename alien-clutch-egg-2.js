// Asset: alien_clutch_egg | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl-chibi alien hive clutch with articulated 4-petal hero egg, pulsing embryo core, and satellite eggs.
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
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'bioluminescent_glow', 'organic_scatter', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'egg', 'clutch', 'hive', 'bioluminescent', 'organic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    egg_core_fx: 'Center of hero alien egg crown for spore mist, bio-pulse, or hatchling VFX',
    nest_rim_pickup: 'Front rim of the hive nest plinth for placing bio-samples or small loot'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biolum_jade',
      options: ['biolum_jade', 'void_amethyst', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eggCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasSporeTendrils: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hatchOpen: {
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
      label: 'Biolum Jade Clutch',
      values: { colorway: 'biolum_jade', accentColor: '', eggCount: 3, hasSporeTendrils: true, hatchOpen: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Single Egg',
      values: { colorway: 'biolum_jade', accentColor: '', eggCount: 1, hasSporeTendrils: false, hatchOpen: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Void Brood',
      values: { colorway: 'void_amethyst', accentColor: '', eggCount: 5, hasSporeTendrils: true, hatchOpen: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Night Hatch',
      values: { colorway: 'void_amethyst', accentColor: '#00E5FF', eggCount: 4, hasSporeTendrils: true, hatchOpen: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Amber Twin Nest',
      values: { colorway: 'solar_amber', accentColor: '#FF9E2C', eggCount: 2, hasSporeTendrils: false, hatchOpen: 0.50, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'alien_biolum_mushroom',
    'alien_spore_vent',
    'alien_crystal_outcrop',
    'alien_hive_spire'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, inferWorldTerrainRoleProfile,
    markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biolum_jade', 'void_amethyst', 'solar_amber'], 'biolum_jade');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eggCount = clampInt(options.eggCount, 1, 5, 3);
  const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
  const hatchOpen = clamp(options.hatchOpen, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, eggCount, hasSporeTendrils, hatchOpen, nightMode, scale: scaleVal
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
    biolum_jade:   { basalt: '#3E4652', nest: '#3C544B', shell: '#4E7A65', rib: '#2D4B42', slime: '#244A47', glow: '#38F2A6' },
    void_amethyst: { basalt: '#3A3A4A', nest: '#4A385C', shell: '#674B85', rib: '#39284D', slime: '#31254A', glow: '#D95BFF' },
    solar_amber:   { basalt: '#4B4442', nest: '#694734', shell: '#9A633C', rib: '#543524', slime: '#4F301E', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.biolum_jade;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rNest = 0.54 * S;
  const nestH = 0.14 * S;
  const nestTopY = 0.115 * S;
  const heroX = -0.04 * S;
  const heroZ = 0.02 * S;
  const rHero = 0.21 * S;
  const heroCupH = 0.42 * S;
  const heroCrownH = 0.22 * S;
  const rHeroRim = 0.155 * S;
  const petalOpenRad = hatchOpen * 1.12;

  const L = strictLayout({
    S,
    rNest,
    nestH,
    nestTopY,
    heroX,
    heroZ,
    rHero,
    heroCupH,
    heroCrownH,
    rHeroRim,
    petalOpenRad,
    eggCount,
    hasSporeTendrils: hasSporeTendrils ? 1 : 0
  });

  const matBasalt = makeMat('mat_alien_basalt', 'stone_mineral', {
    color: pal.basalt, roughness: 0.90, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matHiveNest = makeMat('mat_alien_nest', 'organic_skin', {
    color: pal.nest, roughness: 0.74, metalness: 0.03, microKind: 'hide_wrinkle', aoMode: 'cool'
  });
  const matEggShell = makeMat('mat_egg_shell', 'organic_skin', {
    color: pal.shell, roughness: 0.46, metalness: 0.04, microKind: 'scales', aoMode: 'warm'
  });
  const matEggRib = makeMat('mat_egg_rib', 'secondary_trim', {
    color: pal.rib, roughness: 0.34, metalness: 0.08, microKind: 'horn_bone'
  });
  const matSlime = makeMat('mat_nest_slime', 'glass_clear', {
    color: pal.slime, roughness: 0.13, metalness: 0.14, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.12
  });
  const matGlow = makeMat('mat_bio_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerMaterialEffect(matGlow, {
    pulseHz: 0.85,
    pulseAmpRange: [0.78, 1.32]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biolum_jade;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.basalt);
    if (matByName.mat_alien_nest) matByName.mat_alien_nest.color.set(p.nest);
    if (matByName.mat_egg_shell) matByName.mat_egg_shell.color.set(p.shell);
    if (matByName.mat_egg_rib) matByName.mat_egg_rib.color.set(p.rib);
    if (matByName.mat_nest_slime) matByName.mat_nest_slime.color.set(p.slime);
    if (matByName.mat_bio_glow) {
      matByName.mat_bio_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bio_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_bio_glow, gHex, 1.55);
    }
  });

  // 1. Primary Hive Nest Plinth (Organic implicit blob mound + glossy recessed basin + basalt rim rocks)
  const nestGeo = makeImplicitBlob([
    { op: 'add', x: 0, y: 0.068 * S, z: 0, rx: L.rNest * 0.96, ry: L.nestH * 0.62, rz: L.rNest * 0.92 },
    { op: 'add', x: 0.24 * S, y: 0.072 * S, z: 0.16 * S, rx: 0.26 * S, ry: 0.088 * S, rz: 0.24 * S },
    { op: 'add', x: -0.26 * S, y: 0.076 * S, z: -0.18 * S, rx: 0.28 * S, ry: 0.095 * S, rz: 0.25 * S },
    { op: 'add', x: 0.18 * S, y: 0.068 * S, z: -0.24 * S, rx: 0.24 * S, ry: 0.085 * S, rz: 0.22 * S },
    { op: 'add', x: -0.24 * S, y: 0.065 * S, z: 0.18 * S, rx: 0.23 * S, ry: 0.080 * S, rz: 0.22 * S },
    { op: 'sub', x: L.heroX, y: 0.175 * S, z: L.heroZ, rx: 0.24 * S, ry: 0.075 * S, rz: 0.24 * S }
  ], { resolution: 18, blend: 0.14 * S, noiseAmp: 0.018 * S, noiseFreq: 4.2, seed: 19 });
  const nestMesh = markNamedPart(makeMesh('hive_nest_mound', nestGeo, matHiveNest));
  animGroup.add(nestMesh);
  nestGeo.dispose();

  const slimeGeo = makeLatheProfile([
    [0, 0],
    [L.rNest * 0.62, 0.004 * S],
    [L.rNest * 0.66, 0.018 * S],
    [L.rNest * 0.45, 0.024 * S],
    [0, 0.026 * S]
  ], 18);
  const slimePool = markNamedPart(makeMesh('hive_slime_pool', slimeGeo, matSlime));
  slimePool.position.set(L.heroX, L.nestTopY - 0.012 * S, L.heroZ);
  animGroup.add(slimePool);
  slimeGeo.dispose();

  const rockCoords = [
    [1,  0.46 * S,  0.22 * S, 0.125 * S, 1.35, 0.72, 1.05,  0.4],
    [2, -0.45 * S,  0.26 * S, 0.115 * S, 1.20, 0.68, 1.15, -0.6],
    [3, -0.42 * S, -0.34 * S, 0.145 * S, 1.30, 0.88, 1.10,  1.1],
    [4,  0.40 * S, -0.32 * S, 0.135 * S, 1.25, 0.82, 1.05, -1.2],
    [5,  0.04 * S, -0.46 * S, 0.120 * S, 1.40, 0.76, 0.95,  0.2]
  ];
  for (const [ri, rx, rz, rRad, sx, sy, sz, ry] of rockCoords) {
    const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rRad, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 30 + ri * 7
    })));
    const rock = makeMesh(`nest_basalt_rock_${ri}`, rGeo, matBasalt);
    rock.position.set(rx, rRad * sy * 0.68, rz);
    rock.rotation.set((rand() - 0.5) * 0.08, ry, (rand() - 0.5) * 0.08);
    animGroup.add(rock);
    rGeo.dispose();
  }

  // 2. Hero Central Alien Egg (Chalice + 6 Sculpted Carapace Ribs + 4 Articulated Petals + Pulsing Embryo Core)
  const heroGroup = makeGroup('hero_egg_group');
  heroGroup.position.set(L.heroX, L.nestTopY - 0.025 * S, L.heroZ);
  heroGroup.rotation.set(0.03, 0.14, -0.025);
  animGroup.add(heroGroup);

  const heroProfile = [
    [0, 0],
    [L.rHero * 0.72, 0.015 * S],
    [L.rHero * 0.92, 0.075 * S],
    [L.rHero * 1.00, 0.165 * S],
    [L.rHero * 0.96, 0.265 * S],
    [L.rHero * 0.86, 0.355 * S],
    [L.rHeroRim * 1.04, L.heroCupH - 0.018 * S],
    [L.rHeroRim * 0.96, L.heroCupH],
    [L.rHeroRim * 0.78, L.heroCupH - 0.012 * S],
    [L.rHeroRim * 0.68, L.heroCupH * 0.56],
    [0, L.heroCupH * 0.50]
  ];
  const heroCupGeo = makeLatheProfile(heroProfile, 22);
  const heroCup = markNamedPart(makeMesh('hero_egg_chalice', heroCupGeo, matEggShell));
  heroGroup.add(heroCup);
  heroCupGeo.dispose();

  const evalHeroR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rHero * (0.76 + 0.25 * Math.sin(t * Math.PI * 0.82) - 0.18 * t * t);
  };

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.26;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    const ribPts = [];
    const ribRadii = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const y = 0.02 * S + u * (L.heroCupH - 0.025 * S);
      const rOut = evalHeroR(u) + 0.008 * S;
      ribPts.push([ca * rOut, y, sa * rOut]);
      ribRadii.push((0.022 - 0.008 * u) * S);
    }
    const ribGeo = makeTaperedTube(ribPts, ribRadii, 10, 7, { profile: 'd_trim', aspect: 1.15 });
    const ribMesh = makeMesh(`hero_egg_rib_${i + 1}`, ribGeo, matEggRib);
    heroGroup.add(ribMesh);
    ribGeo.dispose();
  }

  // Organic Bioluminescent Cell Seal Decal on Front Flank of Hero Egg
  const matBioSeal = makeCanvasDecal('mat_egg_bio_seal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5, cy = h * 0.5;
    const grad = ctx2d.createRadialGradient(cx, cy, 8, cx, cy, w * 0.44);
    grad.addColorStop(0, glowHex);
    grad.addColorStop(0.55, pal.rib);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx2d.fillStyle = grad;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.16, cy + Math.sin(a) * w * 0.16, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  mountSurfaceDecal('hero_egg_bio_seal', heroCup, matBioSeal, [0.13 * S, 0.13 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: heroGroup
  });

  // 4 Articulated Crown Petals (Zeroed Rest Pose pivots -> open preview sunk into makeOffsetGroup)
  const petalPath = [
    [0, -0.010 * S, 0],
    [0, 0.065 * S, 0.012 * S],
    [0, 0.140 * S, -0.036 * S],
    [0, 0.200 * S, -0.105 * S],
    [0, L.heroCrownH, -L.rHeroRim * 0.88]
  ];
  const petalStations = [
    { t: 0.00, profile: 'd_trim', scaleX: 0.032 * S, scaleY: 0.108 * S },
    { t: 0.30, profile: 'd_trim', scaleX: 0.030 * S, scaleY: 0.098 * S },
    { t: 0.65, profile: 'd_trim', scaleX: 0.024 * S, scaleY: 0.068 * S },
    { t: 0.92, profile: 'd_trim', scaleX: 0.015 * S, scaleY: 0.030 * S },
    { t: 1.00, profile: 'd_trim', scaleX: 0.006 * S, scaleY: 0.010 * S }
  ];
  const petalGeo = makeLoftSurface(petalPath, petalStations, {
    tubularSeg: 10, radialSeg: 10, normalHint: [0, 0, 1], binormalHint: [1, 0, 0]
  });
  const petalSpineGeo = makeTaperedTube([
    [0, 0.0, 0.016 * S],
    [0, 0.070 * S, 0.028 * S],
    [0, 0.145 * S, -0.018 * S],
    [0, L.heroCrownH - 0.01 * S, -L.rHeroRim * 0.80]
  ], [0.016 * S, 0.014 * S, 0.011 * S, 0.006 * S], 8, 6);

  for (let pIdx = 0; pIdx < 4; pIdx++) {
    const az = (pIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
    const frame = makeGroup(`petal_mount_${pIdx + 1}`);
    frame.position.set(Math.sin(az) * L.rHeroRim * 0.92, L.heroCupH - 0.012 * S, Math.cos(az) * L.rHeroRim * 0.92);
    frame.rotation.y = az;
    heroGroup.add(frame);

    const petalPivot = markNamedPart(mountPivotAtLocal(`petal_${pIdx + 1}_pivot`, frame, [0, 0, 0], {
      role: 'egg_petal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 72] },
      defaultOpenRatio: hatchOpen
    }));
    const petalOffset = makeOffsetGroup(petalPivot, `petal_${pIdx + 1}_offset`, { rot: [L.petalOpenRad, 0, 0] });

    const petalMesh = makeMesh(`hero_egg_petal_${pIdx + 1}`, petalGeo, matEggShell);
    const spineMesh = makeMesh(`hero_egg_petal_spine_${pIdx + 1}`, petalSpineGeo, matEggRib);
    petalOffset.add(petalMesh, spineMesh);
  }
  petalGeo.dispose();
  petalSpineGeo.dispose();

  // Pulsing Bioluminescent Embryo Core (Standard core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', heroGroup, [0, L.heroCupH * 0.72, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.014 * S, bobHz: 0.85 }
  }));

  const embryoGeo = makeSmoothBlob(0.105 * S, {
    wSeg: 12, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 0.95, scaleY: 1.28, scaleZ: 0.95, seed: 41
  });
  const embryoMesh = markNamedPart(makeMesh('egg_embryo_core', embryoGeo, matGlow, false));
  embryoMesh.position.set(0, 0.03 * S, 0);
  corePivot.add(embryoMesh);
  embryoGeo.dispose();

  for (let c = 0; c < 3; c++) {
    const a = (c / 3) * Math.PI * 2;
    const nodeGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 50 + c });
    const node = makeMesh(`egg_embryo_node_${c + 1}`, nodeGeo, matSlime, false);
    node.position.set(Math.cos(a) * 0.068 * S, 0.05 * S + c * 0.018 * S, Math.sin(a) * 0.068 * S);
    corePivot.add(node);
    nodeGeo.dispose();
  }

  // 3. Satellite Clutch Eggs (Sum-of-Radii non-overlapping placement)
  const satSpecs = [
    { x:  0.29 * S, z:  0.19 * S, r: 0.135 * S, h: 0.36 * S, tiltX:  0.18, tiltZ: -0.22, yaw:  0.5 },
    { x: -0.33 * S, z: -0.22 * S, r: 0.145 * S, h: 0.40 * S, tiltX: -0.16, tiltZ:  0.20, yaw: -0.9 },
    { x:  0.22 * S, z: -0.29 * S, r: 0.125 * S, h: 0.33 * S, tiltX: -0.20, tiltZ: -0.16, yaw:  1.4 },
    { x: -0.34 * S, z:  0.21 * S, r: 0.115 * S, h: 0.30 * S, tiltX:  0.16, tiltZ:  0.24, yaw: -1.6 }
  ];

  const satCount = Math.max(0, eggCount - 1);
  for (let si = 0; si < satCount; si++) {
    const sp = satSpecs[si];
    const satGroup = makeGroup(`satellite_egg_${si + 1}_group`);
    satGroup.position.set(sp.x, L.nestTopY - 0.038 * S, sp.z);
    satGroup.rotation.set(sp.tiltX, sp.yaw, sp.tiltZ);
    animGroup.add(satGroup);

    const satGeo = makeLatheProfile([
      [0, 0],
      [sp.r * 0.72, 0.012 * S],
      [sp.r * 0.98, sp.h * 0.32],
      [sp.r * 0.92, sp.h * 0.60],
      [sp.r * 0.64, sp.h * 0.85],
      [sp.r * 0.28, sp.h * 0.96],
      [0, sp.h]
    ], 16);
    const satMesh = markNamedPart(makeMesh(`satellite_egg_${si + 1}`, satGeo, matEggShell));
    satGroup.add(satMesh);
    satGeo.dispose();

    for (let rIdx = 0; rIdx < 4; rIdx++) {
      const ra = (rIdx / 4) * Math.PI * 2;
      const ca = Math.cos(ra), sa = Math.sin(ra);
      const sRibGeo = makeTaperedTube([
        [ca * sp.r * 0.82, 0.02 * S, sa * sp.r * 0.82],
        [ca * sp.r * 1.00, sp.h * 0.42, sa * sp.r * 1.00],
        [ca * sp.r * 0.72, sp.h * 0.78, sa * sp.r * 0.72],
        [ca * sp.r * 0.16, sp.h * 0.97, sa * sp.r * 0.16]
      ], [0.014 * S, 0.015 * S, 0.011 * S, 0.006 * S], 8, 6);
      satGroup.add(makeMesh(`sat_egg_${si + 1}_rib_${rIdx + 1}`, sRibGeo, matEggRib));
      sRibGeo.dispose();
    }

    const apexGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 80 + si });
    const apexGlow = makeMesh(`sat_egg_${si + 1}_apex_glow`, apexGeo, matGlow, false);
    apexGlow.position.set(0, sp.h - 0.012 * S, 0);
    satGroup.add(apexGlow);
    apexGeo.dispose();
  }

  // 4. Hero Asymmetric Focal Accents (Curling Bio-Tendrils, Spore Bulbs & Faceted Exoplanet Crystals)
  if (hasSporeTendrils) {
    const tendrilDefs = [
      {
        pts: [[-0.28 * S, 0.06 * S, -0.34 * S], [-0.42 * S, 0.24 * S, -0.30 * S], [-0.46 * S, 0.48 * S, -0.14 * S], [-0.36 * S, 0.64 * S, -0.02 * S]],
        radii: [0.044 * S, 0.032 * S, 0.022 * S, 0.014 * S],
        rBulb: 0.046 * S
      },
      {
        pts: [[-0.38 * S, 0.05 * S, -0.12 * S], [-0.52 * S, 0.18 * S, -0.02 * S], [-0.48 * S, 0.35 * S, 0.12 * S]],
        radii: [0.036 * S, 0.025 * S, 0.014 * S],
        rBulb: 0.038 * S
      },
      {
        pts: [[0.34 * S, 0.05 * S, -0.26 * S], [0.46 * S, 0.22 * S, -0.20 * S], [0.40 * S, 0.40 * S, -0.08 * S]],
        radii: [0.034 * S, 0.024 * S, 0.013 * S],
        rBulb: 0.036 * S
      }
    ];

    for (let ti = 0; ti < tendrilDefs.length; ti++) {
      const td = tendrilDefs[ti];
      const tGeo = makeTaperedTube(td.pts, td.radii, 12, 8);
      const tMesh = markNamedPart(makeMesh(`hive_tendril_${ti + 1}`, tGeo, matEggRib));
      animGroup.add(tMesh);
      tGeo.dispose();

      const tip = td.pts[td.pts.length - 1];
      const bGeo = makeSmoothBlob(td.rBulb, { wSeg: 10, hSeg: 8, amp: 0.10, seed: 100 + ti });
      const bulb = makeMesh(`hive_spore_bulb_${ti + 1}`, bGeo, matGlow, false);
      bulb.position.set(tip[0], tip[1], tip[2]);
      animGroup.add(bulb);
      bGeo.dispose();
    }

    // Faceted Bioluminescent Crystal Cluster on Right-Rear Rim for Sharp Geometric Contrast
    const crystalDefs = [
      [1, 0.42 * S, 0.08 * S, -0.26 * S, 0.042 * S, 0.22 * S,  0.18,  0.3, -0.22],
      [2, 0.47 * S, 0.07 * S, -0.18 * S, 0.032 * S, 0.16 * S,  0.26,  1.1, -0.34],
      [3, 0.36 * S, 0.07 * S, -0.34 * S, 0.028 * S, 0.14 * S, -0.24, -0.6, -0.18]
    ];
    for (const [ci, cx, cy, cz, rCry, hCry, rx, ry, rz] of crystalDefs) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [rCry, 0.01 * S], [rCry * 0.88, hCry * 0.72], [0, hCry]
      ], 6)));
      const cry = makeMesh(`hive_bio_crystal_${ci}`, cGeo, matGlow, false);
      cry.position.set(cx, cy, cz);
      cry.rotation.set(rx, ry, rz);
      animGroup.add(cry);
      cGeo.dispose();
    }
  }

  // 5. Sockets & Analytical Colliders
  addSocket('egg_core_fx', corePivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_breath']
  });
  addSocket('nest_rim_pickup', animGroup, [0, L.nestTopY + 0.01 * S, L.rNest * 0.72], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_alien_clutch_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_hero_egg',
    type: 'capsule',
    parentNode: heroGroup,
    center: [0, (L.heroCupH + L.heroCrownH * 0.5) * 0.5, 0],
    radius: L.rHero * 1.02,
    height: L.heroCupH + L.heroCrownH * 0.45,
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