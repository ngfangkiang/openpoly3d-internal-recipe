// Asset: alien_ritual_altar | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'alien_ritual_altar',
  name: 'Alien Ritual Altar',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['landmark_focal', 'night_glow', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['alien', 'exoplanet', 'altar', 'ritual', 'monolith', 'scifi', 'crystal', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ceremonial approach point at the base of the front altar steps',
    roof_mount: 'Apex anchor above the central ritual altar for floating beacons or VFX',
    interior_socket: 'Center of the recessed offering basin for alien relics or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'xenolith_cyan',
      options: ['xenolith_cyan', 'obsidian_plasma', 'emerald_biolith']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.35,
      max: 2.05,
      step: 0.1
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasFloatingRelic: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Xenolith Cyan Altar',
      values: { colorway: 'xenolith_cyan', accentColor: '', altarRadius: 1.65, pillarCount: 4, hasFloatingRelic: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Biolith Shrine',
      values: { colorway: 'emerald_biolith', accentColor: '', altarRadius: 1.35, pillarCount: 2, hasFloatingRelic: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Plasma Sanctum',
      values: { colorway: 'obsidian_plasma', accentColor: '', altarRadius: 2.05, pillarCount: 6, hasFloatingRelic: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Eclipse Altar',
      values: { colorway: 'xenolith_cyan', accentColor: '#FF3B6B', altarRadius: 1.75, pillarCount: 4, hasFloatingRelic: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ringed Monolith Dais',
      values: { colorway: 'obsidian_plasma', accentColor: '#00E5FF', altarRadius: 1.85, pillarCount: 6, hasFloatingRelic: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'alien_crystal_obelisk',
    'exoplanet_spore_tree',
    'alien_portal_archway',
    'bioluminescent_relic_orb'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeImplicitBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['xenolith_cyan', 'obsidian_plasma', 'emerald_biolith'], 'xenolith_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarRadius = clamp(options.altarRadius, 1.35, 2.05, 1.65);
  const pillarCount = clampInt(options.pillarCount, 2, 6, 4);
  const hasFloatingRelic = options.hasFloatingRelic !== undefined ? Boolean(options.hasFloatingRelic) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarRadius, pillarCount, hasFloatingRelic, nightMode, scale: S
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
    xenolith_cyan: {
      stone: '#3D4456',
      trim: '#242A38',
      alloy: '#8C9BB5',
      moss: '#2D7E6E',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    obsidian_plasma: {
      stone: '#332C40',
      trim: '#1E1929',
      alloy: '#C99C54',
      moss: '#633B74',
      glass: '#D8A6FF',
      glow: '#FF3B6B'
    },
    emerald_biolith: {
      stone: '#3A4B47',
      trim: '#212E2C',
      alloy: '#A4B5AE',
      moss: '#4CA65C',
      glass: '#A4F5D2',
      glow: '#34E89E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.xenolith_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPlinth = altarRadius * S;
  const plinthH1 = 0.22 * S;
  const rTier2 = rPlinth * 0.74;
  const plinthH2 = 0.22 * S;
  const tier2TopY = plinthH1 + plinthH2;
  const pedestalH = 0.78 * S;
  const pedestalTopY = tier2TopY + pedestalH;
  const tableW = 1.06 * S;
  const tableH = 0.26 * S;
  const tableD = 0.96 * S;
  const basinFloorY = pedestalTopY + tableH * 0.42;
  const coreY = pedestalTopY + tableH + 0.72 * S;
  const rPylonOrbit = rPlinth * 0.80;
  const rPool = 0.34 * S;
  const rRing = 0.48 * S;
  const L = strictLayout({
    S, rPlinth, plinthH1, rTier2, plinthH2, tier2TopY,
    pedestalH, pedestalTopY, tableW, tableH, tableD,
    basinFloorY, coreY, rPylonOrbit, rPool, rRing,
    pillarCount, hasFloatingRelic
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_altar_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.74,
    metalness: 0.08,
    microKind: 'stone'
  });
  const matAlloy = makeMat('mat_altar_alloy', 'metal_hardware', {
    color: pal.alloy,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'panel_lines'
  });
  const matMoss = makeMat('mat_altar_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_altar_crystal_shell', 'glass_clear', {
    color: pal.glass,
    roughness: 0.12,
    metalness: 0.14,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const matCore = makeMat('mat_altar_emissive_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  registerMaterialEffect(matCore, {
    pulseHz: 0.75,
    pulseAmpRange: [0.85, 1.18]
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.xenolith_cyan;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_trim) matByName.mat_altar_trim.color.set(p.trim);
    if (matByName.mat_altar_alloy) matByName.mat_altar_alloy.color.set(p.alloy);
    if (matByName.mat_altar_moss) matByName.mat_altar_moss.color.set(p.moss);
    if (matByName.mat_altar_crystal_shell) matByName.mat_altar_crystal_shell.color.set(p.glass);
    if (matByName.mat_altar_emissive_core) {
      matByName.mat_altar_emissive_core.color.set(g);
      setDayEmissive(matByName.mat_altar_emissive_core, g, 0.28);
      setNightEmissive(matByName.mat_altar_emissive_core, g, 1.50);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.98, L.plinthH1 * 0.75],
    [L.rPlinth * 0.94, L.plinthH1],
    [0, L.plinthH1]
  ], 8, null, 35));
  const plinthMesh = markNamedPart(makeMesh('altar_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH1 - 0.015 * S],
    [L.rTier2, L.plinthH1 - 0.015 * S],
    [L.rTier2 * 0.97, L.tier2TopY - 0.04 * S],
    [L.rTier2 * 0.92, L.tier2TopY],
    [0, L.tier2TopY]
  ], 8, null, 35));
  const tier2Mesh = markNamedPart(makeMesh('altar_plinth_mid', tier2Geo, matTrim));
  tier2Mesh.rotation.y = Math.PI / 8;
  animGroup.add(tier2Mesh);
  tier2Geo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tier2TopY - 0.01 * S],
    [L.rTier2 * 0.72, L.tier2TopY - 0.01 * S],
    [L.rTier2 * 0.68, L.tier2TopY + 0.036 * S],
    [0, L.tier2TopY + 0.036 * S]
  ], 8, null, 35));
  const collarMesh = makeMesh('altar_tier_collar', collarGeo, matAlloy);
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, 0.14 * S, 0.36 * S, 0.025 * S, 2, 2.45));
  const step1 = markNamedPart(makeMesh('altar_step_lower', step1Geo, matStone));
  step1.position.set(0, L.plinthH1 + 0.055 * S, L.rTier2 * 0.96 + 0.08 * S);
  animGroup.add(step1);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.80 * S, 0.13 * S, 0.26 * S, 0.022 * S, 2, 2.45));
  const step2 = makeMesh('altar_step_upper', step2Geo, matTrim);
  step2.position.set(0, L.plinthH1 + 0.165 * S, L.rTier2 * 0.88);
  animGroup.add(step2);
  step2Geo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tier2TopY],
    [0.54 * S, L.tier2TopY],
    [0.44 * S, L.tier2TopY + L.pedestalH * 0.24],
    [0.34 * S, L.tier2TopY + L.pedestalH * 0.56],
    [0.48 * S, L.tier2TopY + L.pedestalH * 0.88],
    [0.52 * S, L.pedestalTopY + 0.02 * S],
    [0, L.pedestalTopY + 0.02 * S]
  ], 8, null, 32));
  const pedestalMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedestalMesh.rotation.y = Math.PI / 8;
  animGroup.add(pedestalMesh);
  pedGeo.dispose();

  const basinGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.tableW, L.tableH, L.tableD, 0.11 * S, L.tableH * 0.58, 0.028 * S, { upAxis: '+y' }
  ));
  const basinMesh = markNamedPart(makeMesh('altar_basin', basinGeo, matTrim));
  basinMesh.position.set(0, L.pedestalTopY + L.tableH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolCapGeo = makeLatheProfile([
    [0, 0],
    [L.rPool, 0],
    [L.rPool * 0.96, 0.024 * S],
    [0, 0.024 * S]
  ], 16, null, 40);
  const poolCap = markNamedPart(makeMesh('altar_pool_cap', poolCapGeo, matAlloy));
  poolCap.position.set(0, L.basinFloorY, 0);
  animGroup.add(poolCap);
  poolCapGeo.dispose();

  const matBasinGlyph = makeCanvasDecal('mat_altar_basin_glyph', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121824';
    ctx2d.fillRect(0, 0, w, h);
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#121824',
      primaryColor: glowHex,
      accentColor: pal.alloy
    });
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.20, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.20, cy + Math.sin(a) * w * 0.20);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
      ctx2d.stroke();
    }
  }, {
    width: 512,
    height: 512,
    clipCircle: true,
    roughness: 0.24,
    metalness: 0.25,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });
  mountSurfaceDecal('altar_basin_glyph', poolCap, matBasinGlyph, [L.rPool * 1.72, L.rPool * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const clawPts = [
      [sx * 0.34 * S, L.pedestalTopY - 0.14 * S, sz * 0.30 * S],
      [sx * 0.56 * S, L.pedestalTopY + 0.04 * S, sz * 0.50 * S],
      [sx * 0.58 * S, L.pedestalTopY + L.tableH + 0.08 * S, sz * 0.52 * S],
      [sx * 0.44 * S, L.pedestalTopY + L.tableH + 0.24 * S, sz * 0.40 * S]
    ];
    const clawGeo = makeTaperedTube(clawPts, [0.068 * S, 0.056 * S, 0.042 * S, 0.018 * S], 10, 8, {
      profile: 'd_trim',
      capEnds: true
    });
    const claw = makeMesh(`altar_cradle_claw_${ci}`, clawGeo, matAlloy);
    animGroup.add(claw);
    clawGeo.dispose();
  }

  const plaqueGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.42 * S, 0.44 * S, 0.09 * S, 0.048 * S, 0.045 * S, 0.012 * S, { face: '+z' }
  ));
  const frontPlaque = markNamedPart(makeMesh('altar_front_plaque', plaqueGeo, matAlloy));
  frontPlaque.position.set(0, L.tier2TopY + L.pedestalH * 0.50, 0.43 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matRunePlaque = makeCanvasDecal('mat_altar_rune_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E2C';
    ctx2d.fillRect(0, 0, w, h);
    drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', {
      bgColor: '#181E2C',
      primaryColor: glowHex,
      accentColor: pal.alloy
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.50);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.lineTo(w * 0.22, h * 0.50);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512,
    height: 512,
    roughness: 0.26,
    metalness: 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });
  mountSurfaceDecal('altar_front_rune_decal', frontPlaque, matRunePlaque, [0.30 * S, 0.32 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const backSteleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.56 * S, 0.12 * S, 0.022 * S, 2, 2.45, 0.88));
  const backStele = markNamedPart(makeMesh('altar_back_stele', backSteleGeo, matTrim));
  backStele.position.set(0, L.tier2TopY + L.pedestalH * 0.48, -0.44 * S);
  animGroup.add(backStele);
  backSteleGeo.dispose();

  const backGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.085 * S, 0)));
  const backGem = makeMesh('altar_back_stele_gem', backGemGeo, matCore, false);
  backGem.position.set(0, L.tier2TopY + L.pedestalH * 0.54, -0.50 * S);
  backGem.scale.set(0.85, 1.45, 0.55);
  animGroup.add(backGem);
  backGemGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const [ri, rx, ry] of [
    [1, -0.15 * S, 0.18 * S], [2, 0.15 * S, 0.18 * S],
    [3, -0.16 * S, -0.18 * S], [4, 0.16 * S, -0.18 * S]
  ]) {
    const rv = makeMesh(`altar_back_rivet_${ri}`, rivetGeo, matAlloy);
    rv.position.set(rx, L.tier2TopY + L.pedestalH * 0.48 + ry, -0.50 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.24 * S, 0.38 * S, 0.03 * S, 2, 2.45, 0.88));
  const pylonCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.12 * S, 0.30 * S, 0.02 * S, 2, 2.5));
  const pylonCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.11 * S, 0)));

  for (let i = 0; i < L.pillarCount; i++) {
    const t = L.pillarCount === 1 ? 0.5 : i / (L.pillarCount - 1);
    const angle = Math.PI * 0.26 + t * (Math.PI * 1.48);
    const px = Math.sin(angle) * L.rPylonOrbit;
    const pz = Math.cos(angle) * L.rPylonOrbit;
    const pylonH = (1.35 + (i % 2) * 0.28) * S;

    const pBase = makeMesh(`pylon_base_${i + 1}`, pylonBaseGeo, matTrim);
    pBase.position.set(px, L.plinthH1 + 0.10 * S, pz);
    pBase.rotation.y = angle;
    animGroup.add(pBase);

    const monoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, pylonH, 0.24 * S, 0.032 * S, 2, 2.45, 0.64));
    const mono = markNamedPart(makeMesh(`pylon_monolith_${i + 1}`, monoGeo, matStone));
    mono.position.set(px * 0.96, L.plinthH1 + 0.18 * S + pylonH * 0.48, pz * 0.96);
    mono.rotation.y = angle;
    mono.rotateX(0.11 + (rand() - 0.5) * 0.04);
    animGroup.add(mono);
    monoGeo.dispose();

    const collar = makeMesh(`pylon_collar_${i + 1}`, pylonCollarGeo, matAlloy);
    collar.position.set(px * 0.94, L.plinthH1 + 0.24 * S + pylonH * 0.62, pz * 0.94);
    collar.rotation.y = angle;
    collar.rotateX(0.11);
    animGroup.add(collar);

    const pCry = makeMesh(`pylon_crystal_${i + 1}`, pylonCrystalGeo, matCore, false);
    pCry.position.set(px * 0.90, L.plinthH1 + 0.22 * S + pylonH * 0.98, pz * 0.90);
    pCry.scale.set(0.85, 1.85, 0.85);
    pCry.rotation.set(0.14, angle, (rand() - 0.5) * 0.15);
    animGroup.add(pCry);
  }
  pylonBaseGeo.dispose();
  pylonCollarGeo.dispose();
  pylonCrystalGeo.dispose();

  const archBaseX = L.rPlinth * 0.48;
  const archBaseZ = -L.rPlinth * 0.56;
  const bioArchGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
    { op: 'add', a: [archBaseX, L.plinthH1 - 0.02 * S, archBaseZ], b: [archBaseX * 0.85, L.plinthH1 + 1.05 * S, archBaseZ * 1.02], r: [0.24 * S, 0.18 * S] },
    { op: 'add', a: [archBaseX * 0.85, L.plinthH1 + 1.05 * S, archBaseZ * 1.02], b: [archBaseX * 0.12, L.plinthH1 + 1.95 * S, archBaseZ * 0.92], r: [0.18 * S, 0.15 * S] },
    { op: 'add', a: [archBaseX * 0.12, L.plinthH1 + 1.95 * S, archBaseZ * 0.92], b: [-archBaseX * 0.42, L.plinthH1 + 1.62 * S, archBaseZ * 0.88], r: [0.15 * S, 0.10 * S] },
    { op: 'sub', pos: [archBaseX * 0.52, L.plinthH1 + 1.18 * S, archBaseZ * 0.96], r: 0.14 * S }
  ], { resolution: 22, blend: 0.18 * S, noiseAmp: 0.025 * S, noiseFreq: 3.2, seed: 19 })));
  const bioArch = markNamedPart(makeMesh('altar_bio_arch', bioArchGeo, matStone));
  animGroup.add(bioArch);
  bioArchGeo.dispose();

  const archCryGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.13 * S, 0)));
  for (const [ai, ax, ay, az, rz] of [
    [1, archBaseX * 0.72, L.plinthH1 + 1.15 * S, archBaseZ * 0.86, 0.35],
    [2, archBaseX * 0.06, L.plinthH1 + 1.92 * S, archBaseZ * 0.80, -0.25]
  ]) {
    const ac = makeMesh(`altar_arch_crystal_${ai}`, archCryGeo, matCore, false);
    ac.position.set(ax, ay, az);
    ac.scale.set(0.75, 1.6, 0.75);
    ac.rotation.set(0.2, 0.4 * ai, rz);
    animGroup.add(ac);
  }
  archCryGeo.dispose();

  const censerX = -L.rPlinth * 0.56;
  const censerZ = L.rPlinth * 0.46;
  const censerBase = markNamedPart(makeMesh(
    'altar_censer_pedestal',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.48 * S, 0.32 * S, 0.03 * S, 2, 2.45, 0.78)),
    matTrim
  ));
  censerBase.position.set(censerX, L.plinthH1 + 0.22 * S, censerZ);
  animGroup.add(censerBase);

  const censerBowl = makeMesh(
    'altar_censer_bowl',
    makeRecessedPanel(0.36 * S, 0.14 * S, 0.36 * S, 0.045 * S, 0.08 * S, 0.015 * S, { upAxis: '+y' }),
    matAlloy
  );
  censerBowl.position.set(censerX, L.plinthH1 + 0.51 * S, censerZ);
  animGroup.add(censerBowl);

  const censerOrb = makeMesh('altar_censer_ember', new THREE.SphereGeometry(0.085 * S, 12, 10), matCore, false);
  censerOrb.position.set(censerX, L.plinthH1 + 0.56 * S, censerZ);
  animGroup.add(censerOrb);

  const sporeGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, amp: 0.12, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.1, seed: 11 });
  const clusterCryGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * S, 0)));
  for (const [si, sx, sz, syScale, rotY] of [
    [1, L.rPlinth * 0.56, L.rPlinth * 0.44, 1.0, 0.4],
    [2, L.rPlinth * 0.46, L.rPlinth * 0.54, 0.75, 1.5],
    [3, -L.rPlinth * 0.56, -L.rPlinth * 0.42, 0.9, 2.6]
  ]) {
    const pod = makeMesh(`altar_spore_pod_${si}`, sporeGeo, matMoss);
    pod.position.set(sx, L.plinthH1 + 0.09 * S * syScale, sz);
    pod.scale.set(syScale, syScale, syScale);
    pod.rotation.y = rotY;
    animGroup.add(pod);

    const cc = makeMesh(`altar_crystal_cluster_${si}`, clusterCryGeo, matCore, false);
    cc.position.set(sx - Math.sign(sx) * 0.06 * S, L.plinthH1 + 0.18 * S * syScale, sz - Math.sign(sz) * 0.05 * S);
    cc.scale.set(0.65 * syScale, 1.65 * syScale, 0.65 * syScale);
    cc.rotation.set(0.18 * (si % 2 ? 1 : -1), rotY, 0.22 * (si % 2 ? -1 : 1));
    animGroup.add(cc);
  }
  sporeGeo.dispose();
  clusterCryGeo.dispose();

  if (L.hasFloatingRelic) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.65 }
    }));

    const relicCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.22 * S, 0)));
    const relicCore = markNamedPart(makeMesh('relic_core_crystal', relicCoreGeo, matCore, false));
    relicCore.scale.set(0.86, 1.55, 0.86);
    relicCore.userData.allowFloat = true;
    corePivot.add(relicCore);
    relicCoreGeo.dispose();

    const relicShellGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.28 * S, 0)));
    const relicShell = makeMesh('relic_crystal_shell', relicShellGeo, matGlass, false);
    relicShell.scale.set(0.92, 1.62, 0.92);
    relicShell.userData.allowFloat = true;
    corePivot.add(relicShell);
    relicShellGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(0.32 * S, 0.022 * S, 8, 24);
    for (const [ki, rx, ry] of [[1, Math.PI * 0.35, 0], [2, -Math.PI * 0.35, Math.PI * 0.5]]) {
      const cage = makeMesh(`relic_cage_band_${ki}`, cageRingGeo, matAlloy);
      cage.rotation.set(rx, ry, 0);
      cage.userData.allowFloat = true;
      corePivot.add(cage);
    }
    cageRingGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', corePivot, [0, 0, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -18, spinAxis: 'y' }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.34, 0, 0.22] });

    const outerRingGeo = new THREE.TorusGeometry(L.rRing, 0.028 * S, 10, 32);
    const outerRing = markNamedPart(makeMesh('relic_orbital_ring', outerRingGeo, matAlloy));
    outerRing.rotation.x = Math.PI * 0.5;
    outerRing.userData.allowFloat = true;
    ringTiltOffset.add(outerRing);
    outerRingGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.055 * S, 0)));
    for (let ni = 0; ni < 4; ni++) {
      const a = (ni / 4) * Math.PI * 2;
      const node = makeMesh(`relic_ring_node_${ni + 1}`, nodeGeo, matCore, false);
      node.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
      node.userData.allowFloat = true;
      ringTiltOffset.add(node);
    }
    nodeGeo.dispose();
  }

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `altar_conduit_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.42 * S, L.tier2TopY + 0.02 * S, 0],
      [sgn * 0.52 * S, L.pedestalTopY + 0.02 * S, 0],
      [0.032 * S, 0.024 * S],
      matAlloy,
      { parent: animGroup, embed: 0.025 * S }
    );
  }

  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.coreY + (L.hasFloatingRelic ? 0.62 * S : 0.06 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.basinFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, tier2Mesh, step1], {
    name: 'col_altar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([pedestalMesh, basinMesh], {
    name: 'col_altar_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(bioArch, {
    name: 'col_altar_arch',
    type: 'box',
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