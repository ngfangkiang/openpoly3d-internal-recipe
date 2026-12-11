// Asset: alien_ritual_altar | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: rotary_mechanism | Pivot: bottom-center
// Stepped xenolith ritual dais, curved monolith pylons, recessed offering basin & hovering gyroscopic energy core.

export const meta = {
  id: 'alien_ritual_altar',
  name: 'Alien Ritual Altar',
  pack: 'alien_exoplanet',
  archetype: 'nature_structure',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['landmark_shrine', 'ritual_pedestal', 'rotary_core', 'night_bioluminescence', 'equippable_sockets'],
  sceneTags: ['alien', 'exoplanet', 'altar', 'ritual', 'shrine', 'monolith', 'crystal', 'scifi', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial step approach facing +Z for ritual placement or props',
    top_stack: 'Center of recessed altar offering basin for relics, tomes, or pickups',
    roof_mount: 'Apex of the hovering crystal core for status or energy VFX',
    vfx_origin: 'Central ritual focal point above the altar basin for aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_xenon',
      options: ['obsidian_xenon', 'amethyst_void', 'verdant_spire']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pillarHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.2,
      step: 0.2
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasHoveringRelic: {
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
      label: 'Obsidian Xenon Altar',
      values: { colorway: 'obsidian_xenon', accentColor: '', pillarHeight: 2.4, pillarCount: 4, hasHoveringRelic: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Mossy Shrine',
      values: { colorway: 'verdant_spire', accentColor: '', pillarHeight: 1.8, pillarCount: 3, hasHoveringRelic: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Void Sanctum',
      values: { colorway: 'amethyst_void', accentColor: '', pillarHeight: 3.2, pillarCount: 5, hasHoveringRelic: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Awakened Night Ritual',
      values: { colorway: 'obsidian_xenon', accentColor: '#00E5FF', pillarHeight: 2.6, pillarCount: 4, hasHoveringRelic: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Five-Spire Empty Dais',
      values: { colorway: 'amethyst_void', accentColor: '#FF9E2C', pillarHeight: 2.2, pillarCount: 5, hasHoveringRelic: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'alien_crystal_obelisk',
    'alien_bioluminescent_tree',
    'alien_spore_pod_cluster',
    'alien_portal_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeLoftSurface, makeTaperedTube, makeImplicitBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif, makeVolumetricShellPair,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_xenon', 'amethyst_void', 'verdant_spire'], 'obsidian_xenon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pillarHeight = clamp(options.pillarHeight, 1.8, 3.2, 2.4);
  const pillarCount = clampInt(options.pillarCount, 3, 5, 4);
  const hasHoveringRelic = options.hasHoveringRelic !== undefined ? Boolean(options.hasHoveringRelic) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pillarHeight, pillarCount, hasHoveringRelic, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_xenon: { stone: '#39404F', trimStone: '#6E798E', metal: '#B89254', darkMetal: '#323844', flora: '#367A68', glow: '#00E5FF', crystal: '#7BE8FF' },
    amethyst_void:  { stone: '#423952', trimStone: '#817696', metal: '#C49A64', darkMetal: '#373245', flora: '#4A6E82', glow: '#FF3B6B', crystal: '#FF8AB2' },
    verdant_spire:  { stone: '#364746', trimStone: '#788C84', metal: '#D4A24C', darkMetal: '#2E3B3A', flora: '#4D9652', glow: '#FF9E2C', crystal: '#FFD17A' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_xenon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rPlinth = 1.78 * S;
  const daisH1 = 0.24 * S;
  const daisH2 = 0.20 * S;
  const daisTopY = daisH1 + daisH2;
  const rUpper = rPlinth * 0.76;
  const pedestalH = 0.78 * S;
  const basinW = 0.86 * S;
  const basinH = 0.24 * S;
  const basinD = 0.64 * S;
  const altarTopY = daisTopY + pedestalH + basinH;
  const pHeight = pillarHeight * S;
  const rPillarRing = rUpper * 0.82;
  const coreY = altarTopY + 0.66 * S;
  const rRingOuter = 0.56 * S;
  const rRingInner = 0.44 * S;
  const rCore = 0.20 * S;

  const L = strictLayout({
    S, rPlinth, daisH1, daisH2, daisTopY, rUpper,
    pedestalH, basinW, basinH, basinD, altarTopY,
    pHeight, rPillarRing, coreY, rRingOuter, rRingInner, rCore,
    pillarCount, hasHoveringRelic
  });

  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matTrimStone = makeMat('mat_altar_trim_stone', 'secondary_trim', {
    color: pal.trimStone, roughness: 0.80, metalness: 0.04, microKind: 'stone'
  });
  const matMetal = makeMat('mat_altar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_altar_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matFlora = makeMat('mat_altar_flora', 'primary_surface', {
    color: pal.flora, roughness: 0.78, metalness: 0.02, microKind: 'bark'
  });
  const matCrystal = makeMat('mat_altar_crystal', 'glass_clear', {
    color: pal.crystal, roughness: 0.12, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  const matEnergy = makeMat('mat_altar_energy', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_altar_halo', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.0,
    transparent: true, opacity: nightMode ? 0.28 : 0.14, depthWrite: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerMaterialEffect(matEnergy, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_xenon;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_trim_stone) matByName.mat_altar_trim_stone.color.set(p.trimStone);
    if (matByName.mat_altar_metal) matByName.mat_altar_metal.color.set(p.metal);
    if (matByName.mat_altar_dark_metal) matByName.mat_altar_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_altar_flora) matByName.mat_altar_flora.color.set(p.flora);
    if (matByName.mat_altar_crystal) {
      matByName.mat_altar_crystal.color.set(p.crystal);
      setDayEmissive(matByName.mat_altar_crystal, g, 0.10);
      setNightEmissive(matByName.mat_altar_crystal, g, 0.55);
    }
    if (matByName.mat_altar_energy) {
      matByName.mat_altar_energy.color.set(g);
      setDayEmissive(matByName.mat_altar_energy, g, 0.28);
      setNightEmissive(matByName.mat_altar_energy, g, 1.55);
    }
    if (matByName.mat_altar_halo) {
      matByName.mat_altar_halo.color.set(g);
      matByName.mat_altar_halo.opacity = applied.nightMode ? 0.28 : 0.14;
      setDayEmissive(matByName.mat_altar_halo, g, 0.22);
      setNightEmissive(matByName.mat_altar_halo, g, 1.15);
    }
  });

  // 1. Stepped Octagonal Ritual Plinth (Watertight Lathe Profiles)
  const dais1Geo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPlinth, 0], [L.rPlinth * 0.98, L.daisH1 * 0.72],
    [L.rPlinth * 0.92, L.daisH1], [0, L.daisH1]
  ], 8, null, 38));
  const dais1Mesh = markNamedPart(makeMesh('altar_plinth_base', dais1Geo, matStone));
  dais1Mesh.rotation.y = Math.PI / 8;
  animGroup.add(dais1Mesh);
  dais1Geo.dispose();

  const dais2Geo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.daisH1 - 0.015 * S], [L.rUpper, L.daisH1 - 0.015 * S],
    [L.rUpper * 0.97, L.daisTopY - 0.03 * S], [L.rUpper * 0.91, L.daisTopY], [0, L.daisTopY]
  ], 8, null, 38));
  const dais2Mesh = markNamedPart(makeMesh('altar_plinth_upper', dais2Geo, matTrimStone));
  dais2Mesh.rotation.y = Math.PI / 8;
  animGroup.add(dais2Mesh);
  dais2Geo.dispose();

  // Top-Down Circular Alien Glyph Decal on Upper Dais
  const matFloorGlyph = makeCanvasDecal('mat_altar_floor_glyph', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: pal.stone, primaryColor: pal.metal, accentColor: glowHex, transparentBg: true
    });
    const cx = w * 0.5, cy = h * 0.5;
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.42, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.75, nightUseAccent: true
  });
  mountSurfaceDecal('altar_floor_glyph_decal', dais2Mesh, matFloorGlyph, [L.rUpper * 1.56, L.rUpper * 1.56], {
    face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
  });

  // Front Ceremonial Steps & Cheek Curbs (+Z)
  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(1.18 * S, L.daisH1 * 0.58, 0.46 * S, 0.025 * S, 2, 2.4));
  const step1 = markNamedPart(makeMesh('altar_step_lower', step1Geo, matTrimStone));
  step1.position.set(0, L.daisH1 * 0.29, L.rPlinth * 0.90 + 0.12 * S);
  animGroup.add(step1);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.96 * S, L.daisH1 + L.daisH2 * 0.54, 0.42 * S, 0.024 * S, 2, 2.4));
  const step2 = markNamedPart(makeMesh('altar_step_upper', step2Geo, matStone));
  step2.position.set(0, (L.daisH1 + L.daisH2 * 0.54) * 0.5, L.rUpper * 0.90 + 0.08 * S);
  animGroup.add(step2);
  step2Geo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.daisTopY * 0.72, 0.62 * S, 0.02 * S, 2, 2.4));
  const brazierBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.13 * S, 0], [0.09 * S, 0.22 * S], [0.14 * S, 0.34 * S], [0.11 * S, 0.38 * S], [0, 0.36 * S]
  ], 8, null, 36));
  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.082 * S, 1)));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const curb = makeMesh(`altar_step_curb_${tag}`, curbGeo, matDarkMetal);
    curb.position.set(sgn * 0.64 * S, L.daisTopY * 0.36, L.rPlinth * 0.80);
    animGroup.add(curb);

    const bx = sgn * 0.72 * S;
    const bz = L.rUpper * 0.76;
    const brazier = markNamedPart(makeMesh(`altar_brazier_${tag}`, brazierBaseGeo, matDarkMetal));
    brazier.position.set(bx, L.daisTopY - 0.015 * S, bz);
    animGroup.add(brazier);

    const orb = makeMesh(`altar_brazier_orb_${tag}`, orbGeo, matEnergy, false);
    orb.position.set(bx, L.daisTopY + 0.40 * S, bz);
    animGroup.add(orb);
  }
  curbGeo.dispose(); brazierBaseGeo.dispose(); orbGeo.dispose();

  // 2. Central Pedestal, Rib Buttresses & Recessed Offering Basin
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.46 * S, 0], [0.42 * S, 0.14 * S], [0.28 * S, L.pedestalH * 0.48],
    [0.36 * S, L.pedestalH * 0.85], [0.44 * S, L.pedestalH], [0, L.pedestalH]
  ], 8, null, 36));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal_shaft', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY - 0.02 * S, 0);
  pedMesh.rotation.y = Math.PI / 8;
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const ribPts = [
    [0, 0], [0.16 * S, 0], [0.13 * S, 0.14 * S],
    [0.06 * S, L.pedestalH * 0.50], [0.14 * S, L.pedestalH * 0.92], [0, L.pedestalH * 0.96]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts, 0.068 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  for (let ri = 0; ri < 4; ri++) {
    const ang = (Math.PI * 0.25) + ri * (Math.PI * 0.5);
    const rib = makeMesh(`altar_pedestal_rib_${ri + 1}`, ribGeo, matMetal);
    rib.position.set(Math.sin(ang) * 0.29 * S, L.daisTopY - 0.01 * S, Math.cos(ang) * 0.29 * S);
    rib.rotation.y = Math.atan2(Math.sin(ang), Math.cos(ang)) - Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.085 * S, L.basinH * 0.46, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('altar_offering_basin', basinGeo, matTrimStone));
  basinMesh.position.set(0, L.daisTopY + L.pedestalH + L.basinH * 0.5 - 0.02 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const poolGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW - 0.20 * S, 0.036 * S, L.basinD - 0.20 * S, 0.012 * S, 1, 2.4));
  const poolMesh = markNamedPart(makeMesh('altar_energy_pool', poolGeo, matEnergy, false));
  poolMesh.position.set(0, L.altarTopY - L.basinH * 0.36, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_altar_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.darkMetal;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(32, h * 0.5);
    ctx2d.lineTo(w * 0.35, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.22);
    ctx2d.lineTo(w * 0.65, h * 0.5);
    ctx2d.lineTo(w - 32, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.64, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 128, roughness: 0.36, metalness: 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
  });
  mountSurfaceDecal('altar_basin_glyph_f', basinMesh, matPlaqueDecal, [0.46 * S, 0.14 * S], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('altar_basin_glyph_b', basinMesh, matPlaqueDecal, [0.46 * S, 0.14 * S], {
    face: '-z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 3. Always-Present Grounded Rotary Dial Ring (`ring_outer_pivot`)
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.daisTopY + 0.032 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y' }
  }));

  const dialRingPts = [];
  const dialSegs = 24;
  for (let i = 0; i < dialSegs; i++) {
    const a = (i / dialSegs) * Math.PI * 2;
    dialRingPts.push([Math.cos(a) * L.rRingOuter, 0, Math.sin(a) * L.rRingOuter]);
  }
  const dialRingGeo = bakeConvexEdgeHighlight(makeTaperedTube(dialRingPts, 0.034 * S, 24, 6, {
    closed: true, profile: 'strap', aspect: 0.55, normalHint: [0, 1, 0]
  }));
  const dialRingMesh = makeMesh('altar_dial_ring', dialRingGeo, matMetal);
  ringOuterPivot.add(dialRingMesh);
  dialRingGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.052 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  for (let li = 0; li < 6; li++) {
    const la = (li / 6) * Math.PI * 2;
    const lug = makeMesh(`altar_dial_lug_${li + 1}`, lugGeo, li % 2 === 0 ? matDarkMetal : matEnergy, li % 2 === 0);
    lug.position.set(Math.cos(la) * L.rRingOuter, 0.012 * S, Math.sin(la) * L.rRingOuter);
    lug.rotation.y = -la;
    ringOuterPivot.add(lug);
  }
  lugGeo.dispose();

  // 4. Curved Alien Monolith Pylons (`pillarCount`: 3..5)
  const hexProfile = [];
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2;
    hexProfile.push([Math.cos(a) * 0.19 * S, Math.sin(a) * 0.14 * S]);
  }
  const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.16 * S, 0.42 * S, 0.03 * S, 2, 2.4));
  const pylonClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.12 * S, 0.34 * S, 0.025 * S, 1, 2.5));

  const arcStartDeg = 52;
  const arcEndDeg = 308;
  for (let pi = 0; pi < L.pillarCount; pi++) {
    const frac = L.pillarCount === 1 ? 0.5 : pi / (L.pillarCount - 1);
    const deg = arcStartDeg + frac * (arcEndDeg - arcStartDeg);
    const rad = (deg * Math.PI) / 180;
    const dirX = Math.sin(rad);
    const dirZ = Math.cos(rad);
    const px = dirX * L.rPillarRing;
    const pz = dirZ * L.rPillarRing;
    const faceYaw = Math.atan2(-dirX, -dirZ);
    const hVar = L.pHeight * (0.94 + (pi % 2) * 0.08);
    const curveIn = 0.34 * S;

    const pGroup = makeOffsetGroup(animGroup, `altar_pylon_grp_${pi + 1}`, {
      rot: [0, faceYaw, 0],
      pos: [px, L.daisTopY - 0.02 * S, pz]
    });

    const pBase = makeMesh(`altar_pylon_base_${pi + 1}`, pylonBaseGeo, matDarkMetal);
    pBase.position.set(0, 0.08 * S, 0);
    pGroup.add(pBase);

    const pylonPath = [
      [0, 0.04 * S, 0],
      [0, hVar * 0.36, -0.04 * S],
      [0, hVar * 0.72, curveIn * 0.52],
      [0, hVar, curveIn]
    ];
    const pylonGeo = bakeConvexEdgeHighlight(makeLoftSurface(pylonPath, [
      { t: 0.0, profile: hexProfile, scaleX: 1.05, scaleY: 1.05 },
      { t: 0.35, profile: hexProfile, scaleX: 0.92, scaleY: 0.96 },
      { t: 0.75, profile: hexProfile, scaleX: 0.68, scaleY: 0.74 },
      { t: 1.0, profile: hexProfile, scaleX: 0.22, scaleY: 0.28 }
    ], { tubularSeg: 10, radialSeg: 6, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }));
    const pShaft = markNamedPart(makeMesh(`altar_pylon_${pi + 1}`, pylonGeo, matStone));
    pGroup.add(pShaft);
    pylonGeo.dispose();

    const clampBand = makeMesh(`altar_pylon_clamp_${pi + 1}`, pylonClampGeo, matMetal);
    clampBand.position.set(0, hVar * 0.44, curveIn * 0.14);
    clampBand.rotation.x = 0.14;
    pGroup.add(clampBand);

    const conduitPath = [
      [0, 0.16 * S, 0.11 * S],
      [0, hVar * 0.38, 0.08 * S],
      [0, hVar * 0.72, curveIn * 0.54 + 0.07 * S],
      [0, hVar * 0.94, curveIn * 0.92 + 0.03 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPath, [0.024 * S, 0.028 * S, 0.022 * S, 0.012 * S], 10, 6);
    const conduit = makeMesh(`altar_pylon_conduit_${pi + 1}`, conduitGeo, matEnergy, false);
    pGroup.add(conduit);
    conduitGeo.dispose();
  }
  pylonBaseGeo.dispose(); pylonClampGeo.dispose();

  // 5. Hero Asymmetry: Exo-Crystal Outcrop (+X, -Z), Astrolabe Beacon (-X, +Z) & Rear Conduit Spine (-Z)
  const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
    { op: 'add', pos: [0, 0.12 * S, 0], r: 0.24 * S },
    { op: 'add', pos: [0.16 * S, 0.08 * S, 0.10 * S], r: 0.16 * S },
    { op: 'add', pos: [-0.14 * S, 0.10 * S, -0.08 * S], r: 0.17 * S },
    { op: 'sub', pos: [0.04 * S, 0.24 * S, 0.14 * S], r: 0.10 * S }
  ], { resolution: 14, blend: 0.08, noiseAmp: 0.025, seed: 19 })));
  const rockX = L.rPlinth * 0.56;
  const rockZ = -L.rPlinth * 0.48;
  const rockMesh = markNamedPart(makeMesh('altar_exo_rock_outcrop', rockGeo, matFlora));
  rockMesh.position.set(rockX, L.daisH1 - 0.02 * S, rockZ);
  animGroup.add(rockMesh);
  rockGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.085 * S, 0.04 * S], [0.072 * S, 0.34 * S], [0, 0.48 * S]
  ], 5, null, 20)));
  for (const [si, ox, oz, sc, rx, rz] of [
    [1, 0.0, 0.0, 1.0, 0.12, -0.18],
    [2, 0.12, 0.06, 0.72, -0.18, -0.28],
    [3, -0.10, -0.05, 0.62, 0.22, 0.20]
  ]) {
    const sh = makeMesh(`altar_exo_crystal_${si}`, shardGeo, matCrystal, false);
    sh.position.set(rockX + ox * S, L.daisH1 + 0.10 * S, rockZ + oz * S);
    sh.scale.setScalar(sc);
    sh.rotation.set(rx, si * 1.1, rz);
    animGroup.add(sh);
  }
  shardGeo.dispose();

  // Asymmetric Side Astrolabe Beacon (-X, +Z) clamped inside plinth
  const totX = -L.rPlinth * 0.62;
  const totZ = L.rPlinth * 0.32;
  const totTilt = (rand() - 0.5) * 0.06;
  const totBase = makeMesh('altar_side_totem_base', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.14 * S, 0.28 * S, 0.03 * S, 1, 2.4)), matDarkMetal);
  totBase.position.set(totX, L.daisH1 + 0.05 * S, totZ);
  animGroup.add(totBase);
  makeStrutBetween('altar_side_totem_mast', [totX, L.daisH1 + 0.08 * S, totZ], [totX + totTilt * S, L.daisH1 + 1.04 * S, totZ], [0.042 * S, 0.026 * S], matMetal, { parent: animGroup, embed: 0.02 * S });
  const totHalo = makeMesh('altar_side_totem_ring', new THREE.TorusGeometry(0.14 * S, 0.018 * S, 8, 16), matMetal);
  totHalo.position.set(totX + totTilt * S, L.daisH1 + 1.12 * S, totZ);
  totHalo.rotation.y = 0.45;
  const totOrb = makeMesh('altar_side_totem_orb', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.065 * S, 0))), matEnergy, false);
  totOrb.position.set(totX + totTilt * S, L.daisH1 + 1.12 * S, totZ);
  animGroup.add(totHalo, totOrb);

  // Rear Ceremonial Conduit Spine (-Z) for Back-3/4 Polish
  const rearSpinePath = [
    [0, L.daisH1 + 0.04 * S, -L.rPlinth * 0.80],
    [0, L.daisTopY + 0.08 * S, -L.rUpper * 0.72],
    [0, L.daisTopY + L.pedestalH * 0.42, -0.34 * S]
  ];
  const rearSpine = markNamedPart(makeMesh('altar_rear_conduit_spine', makeTaperedTube(rearSpinePath, [0.068 * S, 0.056 * S, 0.046 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }), matDarkMetal));
  animGroup.add(rearSpine);

  // 6. Hovering Gyroscopic Ring (`ring_inner_pivot`) & Levitating Crystal Core (`core_pivot`)
  let corePivot = null;
  if (L.hasHoveringRelic) {
    const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-360, 360], z: [-360, 360] },
      idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.55 }
    }));
    const gyroOffset = makeOffsetGroup(ringInnerPivot, 'ring_inner_tilt_offset', { rot: [0.36, 0, -0.24] });

    const gyroPts = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      gyroPts.push([Math.cos(a) * L.rRingInner, 0, Math.sin(a) * L.rRingInner]);
    }
    const gyroGeo = bakeConvexEdgeHighlight(makeTaperedTube(gyroPts, 0.026 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 1.55, normalHint: [0, 1, 0]
    }));
    const gyroRing = makeMesh('altar_gyro_ring', gyroGeo, matMetal);
    gyroRing.userData.allowFloat = true;
    gyroOffset.add(gyroRing);
    gyroGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
    for (let ni = 0; ni < 4; ni++) {
      const na = (ni / 4) * Math.PI * 2;
      const node = makeMesh(`altar_gyro_node_${ni + 1}`, nodeGeo, matEnergy, false);
      node.position.set(Math.cos(na) * L.rRingInner, 0, Math.sin(na) * L.rRingInner);
      node.userData.allowFloat = true;
      gyroOffset.add(node);
    }
    nodeGeo.dispose();

    corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.06 * S, bobHz: 0.8 }
    }));

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -L.rCore * 1.55], [L.rCore, -L.rCore * 0.25], [L.rCore * 0.88, L.rCore * 0.45], [0, L.rCore * 1.75]
    ], 6, null, 20)));
    const corePair = makeVolumetricShellPair('altar_core_crystal', coreGeo, matEnergy, matHalo, {
      coreScale: 0.82, gltfSafeOpaqueCore: true
    });
    corePair.coreMesh.userData.allowFloat = true;
    corePair.haloMesh.userData.allowFloat = true;
    corePivot.add(corePair.group);
    coreGeo.dispose();

    const crownShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
    for (let ci = 0; ci < 3; ci++) {
      const ca = (ci / 3) * Math.PI * 2;
      const cs = makeMesh(`altar_core_satellite_${ci + 1}`, crownShardGeo, matCrystal, false);
      cs.position.set(Math.cos(ca) * L.rCore * 1.48, (ci - 1) * 0.06 * S, Math.sin(ca) * L.rCore * 1.48);
      cs.rotation.set(0.3, ca, 0.2);
      cs.userData.allowFloat = true;
      corePivot.add(cs);
    }
    crownShardGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.daisH1 * 0.58, L.rPlinth * 0.90 + 0.36 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.altarTopY - L.basinH * 0.32, 0], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small']
  });
  addSocket('vfx_origin', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('roof_mount', corePivot || animGroup, corePivot ? [0, L.rCore * 1.85, 0] : [0, L.altarTopY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider([dais1Mesh, dais2Mesh, step1, step2], {
    name: 'col_altar_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([pedMesh, basinMesh], {
    name: 'col_altar_pedestal',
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