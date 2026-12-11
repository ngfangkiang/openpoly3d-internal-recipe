// Asset: shattered_red_crystal_shards | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Shattered red crystal spire debris on a fractured basalt crater bed with broken containment rings and levitating splinters.
// Rig: static_diorama + core_pivot (energy_core) | Align: bottom-only | PBR: glossy crystal vs matte volcanic rock.

export const meta = {
  id: 'shattered_red_crystal_shards',
  name: 'Shattered Red Crystal Shards',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'destructible_debris', 'resource_drop', 'customizable_colorway'],
  sceneTags: ['crystal', 'shards', 'red', 'shattered', 'debris', 'mineral', 'dungeon', 'magic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Fractured impact crater core for energy VFX or collectible crystal pickups',
    top_stack: 'Upper hover anchor above the shattered spire for floating status or aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_ruby',
      options: ['crimson_ruby', 'blood_obsidian', 'ember_garnet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    clusterSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    shardHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasFloatingSplinters: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Ruby Shatter',
      values: { colorway: 'crimson_ruby', accentColor: '', clusterSpread: 1.05, shardHeight: 1.0, hasFloatingSplinters: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Blood Debris',
      values: { colorway: 'blood_obsidian', accentColor: '', clusterSpread: 0.85, shardHeight: 0.75, hasFloatingSplinters: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Ember Outburst',
      values: { colorway: 'ember_garnet', accentColor: '', clusterSpread: 1.35, shardHeight: 1.35, hasFloatingSplinters: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Glowing Night Fracture',
      values: { colorway: 'crimson_ruby', accentColor: '#FF2A55', clusterSpread: 1.10, shardHeight: 1.08, hasFloatingSplinters: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Fallen Garnet',
      values: { colorway: 'ember_garnet', accentColor: '#FF9E2C', clusterSpread: 1.25, shardHeight: 0.85, hasFloatingSplinters: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'glowing_red_crystal_cluster',
    'cracked_obsidian_pillar',
    'shattered_stone_rubble_pile',
    'arcane_crystal_containment_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeBeveledExtrude, makeLoftSurface,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_ruby', 'blood_obsidian', 'ember_garnet'], 'crimson_ruby');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const clusterSpread = clamp(options.clusterSpread, 0.85, 1.35, 1.05);
  const shardHeight = clamp(options.shardHeight, 0.75, 1.35, 1.0);
  const hasFloatingSplinters = options.hasFloatingSplinters !== undefined ? Boolean(options.hasFloatingSplinters) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, clusterSpread, shardHeight, hasFloatingSplinters, nightMode, scale: scaleVal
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
    crimson_ruby:   { crystal: '#D62839', crystalDeep: '#8F1626', fracture: '#F26B7A', rock: '#3B3F4A', rockDark: '#262932', metal: '#C69648', core: '#FF3B6B' },
    blood_obsidian: { crystal: '#A61C30', crystalDeep: '#5C0B19', fracture: '#D94B62', rock: '#2B2833', rockDark: '#1A1822', metal: '#8A95A5', core: '#FF2A55' },
    ember_garnet:   { crystal: '#E03E2D', crystalDeep: '#992018', fracture: '#FF8A5B', rock: '#473D3A', rockDark: '#2D2523', metal: '#D4A24C', core: '#FF6B2B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_ruby;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const rPlinth = 0.46 * clusterSpread * S;
  const plinthH = 0.088 * S;
  const rMidSlab = rPlinth * 0.72;
  const midSlabH = 0.068 * S;
  const heroH = 0.64 * shardHeight * S;
  const rHero = 0.135 * S;
  const coreY = plinthH + midSlabH + 0.14 * S;
  const L = strictLayout({
    S, clusterSpread, shardHeight, hasFloatingSplinters,
    rPlinth, plinthH, rMidSlab, midSlabH, heroH, rHero, coreY
  });

  const matCrystal = makeMat('mat_crystal_primary', 'primary_surface', {
    color: pal.crystal,
    roughness: 0.14,
    metalness: 0.18,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.10,
    aoMode: 'cool',
    aoBottom: 0.72,
    aoTop: 1.05
  });
  const matCrystalDeep = makeMat('mat_crystal_deep', 'secondary_trim', {
    color: pal.crystalDeep,
    roughness: 0.20,
    metalness: 0.14,
    hdrClearcoat: 0.72,
    hdrClearcoatRoughness: 0.16,
    aoMode: 'cool'
  });
  const matFractureEdge = makeMat('mat_crystal_fracture', 'stone_mineral', {
    color: pal.fracture,
    roughness: 0.56,
    metalness: 0.06
  });
  const matCrystalGlaze = makeMat('mat_crystal_glaze', 'glass_clear', {
    color: pal.fracture,
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.30,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 6
  });
  const matRock = makeMat('mat_basalt_rock', 'stone_mineral', {
    color: pal.rock,
    roughness: 0.88,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matRockDark = makeMat('mat_basalt_dark', 'stone_mineral', {
    color: pal.rockDark,
    roughness: 0.91,
    metalness: 0.05,
    microTexture: true,
    microKind: 'stone'
  });
  const matMetal = makeMat('mat_containment_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matCore = makeMat('mat_crystal_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_ruby;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_crystal_primary) matByName.mat_crystal_primary.color.set(p.crystal);
    if (matByName.mat_crystal_deep) matByName.mat_crystal_deep.color.set(p.crystalDeep);
    if (matByName.mat_crystal_fracture) matByName.mat_crystal_fracture.color.set(p.fracture);
    if (matByName.mat_crystal_glaze) matByName.mat_crystal_glaze.color.set(p.fracture);
    if (matByName.mat_basalt_rock) matByName.mat_basalt_rock.color.set(p.rock);
    if (matByName.mat_basalt_dark) matByName.mat_basalt_dark.color.set(p.rockDark);
    if (matByName.mat_containment_metal) matByName.mat_containment_metal.color.set(p.metal);
    if (matByName.mat_crystal_core) {
      matByName.mat_crystal_core.color.set(cHex);
      setDayEmissive(matByName.mat_crystal_core, cHex, 0.32);
      setNightEmissive(matByName.mat_crystal_core, cHex, 1.55);
    }
  });

  const makeCrystalShardGeo = (height, rBase, rMid, sides, seedOffset, isCleaved) => {
    const profile = [];
    for (let i = 0; i < sides; i++) {
      const a = (i / sides) * Math.PI * 2;
      const jitter = 0.86 + 0.26 * Math.sin(a * 2.3 + seedOffset);
      profile.push([Math.cos(a) * jitter, Math.sin(a) * jitter]);
    }
    const tipSkewX = (Math.sin(seedOffset * 1.7) * 0.16) * rBase;
    const tipSkewZ = (Math.cos(seedOffset * 2.1) * 0.16) * rBase;
    const path = [
      [0, 0, 0],
      [tipSkewX * 0.25, height * 0.35, tipSkewZ * 0.25],
      [tipSkewX * 0.65, height * 0.74, tipSkewZ * 0.65],
      [tipSkewX, height, tipSkewZ]
    ];
    const stations = isCleaved
      ? [
          { t: 0.0, profile, scaleX: rBase, scaleY: rBase * 0.92 },
          { t: 0.38, profile, scaleX: rMid, scaleY: rMid * 0.96 },
          { t: 0.78, profile, scaleX: rMid * 0.86, scaleY: rMid * 0.82 },
          { t: 1.0, profile, scaleX: rMid * 0.42, scaleY: rMid * 0.26 }
        ]
      : [
          { t: 0.0, profile, scaleX: rBase, scaleY: rBase * 0.92 },
          { t: 0.34, profile, scaleX: rMid, scaleY: rMid * 0.94 },
          { t: 0.72, profile, scaleX: rMid * 0.68, scaleY: rMid * 0.64 },
          { t: 1.0, profile, scaleX: Math.max(0.005 * S, rBase * 0.05), scaleY: Math.max(0.005 * S, rBase * 0.05) }
        ];
    const raw = makeLoftSurface(path, stations, {
      tubularSeg: 4,
      radialSeg: sides,
      closed: true,
      normalHint: [1, 0, 0],
      binormalHint: [0, 0, 1],
      smoothStep: false,
      smoothCapNormals: false
    });
    return bakeConvexEdgeHighlight(makeFaceted(raw), 0.24, 0.26);
  };

  // Primary fractured basalt crater bed (two non-coplanar stepped mineral slabs)
  const basePts = [];
  const baseVerts = 8;
  for (let i = 0; i < baseVerts; i++) {
    const a = (i / baseVerts) * Math.PI * 2 + 0.18;
    const rad = L.rPlinth * (0.86 + 0.20 * Math.sin(i * 2.4 + 0.7));
    basePts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const baseSlabGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(basePts, L.plinthH, 0.018 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 })
  ), 0.14, 0.30);
  const baseSlab = markNamedPart(makeMesh('crater_basalt_base', baseSlabGeo, matRock));
  baseSlab.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(baseSlab);
  baseSlabGeo.dispose();

  const midPts = [];
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2 - 0.22;
    const rad = L.rMidSlab * (0.84 + 0.22 * Math.cos(i * 1.9 + 0.4));
    midPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const midSlabGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(midPts, L.midSlabH, 0.014 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 })
  ), 0.16, 0.30);
  const midSlab = markNamedPart(makeMesh('crater_basalt_crown', midSlabGeo, matRockDark));
  midSlab.position.set(-0.02 * S, L.plinthH + L.midSlabH * 0.5 - 0.008 * S, -0.015 * S);
  animGroup.add(midSlab);
  midSlabGeo.dispose();

  // Scorch & crimson dust impact decal on upper basalt terrace
  const matScorchDecal = makeCanvasDecal('mat_fracture_scorch_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const grad = ctx2d.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.48);
    grad.addColorStop(0, 'rgba(255, 59, 107, 0.72)');
    grad.addColorStop(0.45, 'rgba(138, 20, 38, 0.42)');
    grad.addColorStop(1, 'rgba(24, 20, 28, 0.0)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255, 130, 150, 0.85)';
    ctx2d.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + 0.3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(ang) * w * 0.24, cy + Math.sin(ang) * h * 0.22);
      ctx2d.lineTo(cx + Math.cos(ang + 0.22) * w * 0.42, cy + Math.sin(ang + 0.22) * h * 0.40);
      ctx2d.stroke();
    }
  }, { size: 256, clipCircle: true, roughness: 0.72, metalness: 0.05 });
  mountSurfaceDecal('crater_scorch_decal', midSlab, matScorchDecal, [L.rMidSlab * 1.38, L.rMidSlab * 1.38], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Cleaved Hero Main Red Crystal Spire (asymmetric centerpiece)
  const heroGeo = makeCrystalShardGeo(L.heroH, L.rHero, L.rHero * 1.12, 6, 1.1, true);
  const heroShard = markNamedPart(makeMesh('crystal_hero_spire', heroGeo, matCrystal));
  heroShard.position.set(-0.045 * S, L.plinthH + L.midSlabH - 0.045 * S, -0.035 * S);
  heroShard.rotation.set(0.14, 0.28, 0.16);
  animGroup.add(heroShard);

  // Subtle refractive glass prism shell hugging the hero spire
  const heroGlaze = makeMesh('crystal_hero_glaze', heroGeo, matCrystalGlaze, false);
  heroGlaze.position.copy(heroShard.position);
  heroGlaze.rotation.copy(heroShard.rotation);
  heroGlaze.scale.set(1.045, 1.02, 1.045);
  animGroup.add(heroGlaze);
  heroGeo.dispose();

  // Cleaved bright fracture scar cap on the hero spire tip
  const scarGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(
      [[-0.075 * S, 0.042 * S], [0.068 * S, 0.054 * S], [0.082 * S, -0.025 * S], [0.015 * S, -0.062 * S], [-0.072 * S, -0.036 * S]],
      0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    )
  ), 0.22, 0.25);
  const scarCap = makeMesh('crystal_hero_fracture_scar', scarGeo, matFractureEdge);
  scarCap.position.set(-0.045 * S - 0.088 * S, L.plinthH + L.midSlabH + L.heroH * 0.90, -0.035 * S + 0.072 * S);
  scarCap.rotation.set(0.32, 0.35, 0.42);
  animGroup.add(scarCap);
  scarGeo.dispose();

  // Secondary radiating shattered crystal shards (6 around the crater for 360-degree silhouette)
  const shardSpecs = [
    { name: 'crystal_shard_front_r', x: 0.15, z: 0.13, h: 0.46, r: 0.092, rx: 0.42, ry: 0.55, rz: -0.34, mat: matCrystal, cleaved: false, seed: 2.3 },
    { name: 'crystal_shard_front_l', x: -0.17, z: 0.14, h: 0.39, r: 0.082, rx: 0.48, ry: -0.40, rz: 0.38, mat: matCrystalDeep, cleaved: false, seed: 3.7 },
    { name: 'crystal_shard_side_r',  x: 0.22, z: -0.06, h: 0.52, r: 0.098, rx: -0.18, ry: 1.15, rz: -0.46, mat: matCrystalDeep, cleaved: true, seed: 4.9 },
    { name: 'crystal_shard_back_l',  x: -0.19, z: -0.16, h: 0.49, r: 0.095, rx: -0.44, ry: -1.25, rz: 0.32, mat: matCrystal, cleaved: false, seed: 6.1 },
    { name: 'crystal_shard_back_r',  x: 0.08, z: -0.22, h: 0.36, r: 0.076, rx: -0.52, ry: 2.20, rz: -0.22, mat: matCrystal, cleaved: false, seed: 7.4 },
    { name: 'crystal_shard_needle',  x: -0.04, z: 0.21, h: 0.30, r: 0.058, rx: 0.60, ry: 0.12, rz: 0.08, mat: matFractureEdge, cleaved: false, seed: 8.8 }
  ];
  for (const sp of shardSpecs) {
    const geo = makeCrystalShardGeo(sp.h * L.shardHeight * S, sp.r * S, sp.r * 1.08 * S, 6, sp.seed, sp.cleaved);
    const mesh = markNamedPart(makeMesh(sp.name, geo, sp.mat));
    mesh.position.set(sp.x * L.clusterSpread * S, L.plinthH + 0.015 * S, sp.z * L.clusterSpread * S);
    mesh.rotation.set(sp.rx, sp.ry, sp.rz);
    animGroup.add(mesh);
    geo.dispose();
  }

  // Sheared top spire chunk lying toppled in the foreground rubble (hero storytelling detail)
  const fallenHeroGeo = makeCrystalShardGeo(0.32 * L.shardHeight * S, 0.088 * S, 0.078 * S, 6, 9.5, false);
  const fallenHero = markNamedPart(makeMesh('crystal_fallen_crown', fallenHeroGeo, matCrystal));
  fallenHero.position.set(0.14 * L.clusterSpread * S, L.plinthH * 0.96, 0.26 * L.clusterSpread * S);
  fallenHero.rotation.set(1.38, -0.42, -0.28);
  animGroup.add(fallenHero);
  fallenHeroGeo.dispose();

  // Two smaller shattered crystal splinters resting on the outer rock skirt
  const groundSplinters = [
    { name: 'crystal_debris_splinter_l', x: -0.32, z: 0.18, h: 0.22, r: 0.044, rx: 1.44, ry: 0.85, rz: 0.16, mat: matCrystalDeep, seed: 11.2 },
    { name: 'crystal_debris_splinter_b', x: 0.26, z: -0.24, h: 0.20, r: 0.042, rx: -1.42, ry: -0.65, rz: -0.18, mat: matCrystal, seed: 12.7 }
  ];
  for (const gs of groundSplinters) {
    const geo = makeCrystalShardGeo(gs.h * S, gs.r * S, gs.r * 0.95 * S, 5, gs.seed, false);
    const mesh = makeMesh(gs.name, geo, gs.mat);
    mesh.position.set(gs.x * L.clusterSpread * S, L.plinthH * 0.72, gs.z * L.clusterSpread * S);
    mesh.rotation.set(gs.rx, gs.ry, gs.rz);
    animGroup.add(mesh);
    geo.dispose();
  }

  // Broken brass/iron containment collar arcs embedded in the basalt crater
  const buildBrokenRingArc = (name, startDeg, endDeg, rRing, yPos, tiltZ) => {
    const pts = [];
    const segs = 7;
    for (let i = 0; i <= segs; i++) {
      const a = THREE.MathUtils.degToRad(startDeg + (endDeg - startDeg) * (i / segs));
      pts.push([Math.cos(a) * rRing, yPos + Math.sin(i * 0.9) * 0.008 * S, Math.sin(a) * rRing]);
    }
    const arcGeo = bakeConvexEdgeHighlight(makeTaperedTube(pts, 0.022 * S, 12, 6, {
      profile: 'rect', aspect: 0.72, normalHint: [0, 1, 0], capEnds: true
    }), 0.18, 0.28);
    const arcMesh = markNamedPart(makeMesh(name, arcGeo, matMetal));
    arcMesh.rotation.z = tiltZ;
    animGroup.add(arcMesh);
    arcGeo.dispose();
  };
  buildBrokenRingArc('containment_ring_arc_f', 18, 128, L.rMidSlab * 0.86, L.plinthH + L.midSlabH * 0.72, -0.08);
  buildBrokenRingArc('containment_ring_arc_b', 188, 286, L.rMidSlab * 0.90, L.plinthH + L.midSlabH * 0.62, 0.11);

  // Domed containment rivets on the front broken collar
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [idx, deg] of [[1, 36], [2, 74], [3, 112], [4, 212], [5, 260]]) {
    const a = THREE.MathUtils.degToRad(deg);
    const rRing = (idx <= 3 ? 0.86 : 0.90) * L.rMidSlab;
    const rivet = makeMesh(`containment_rivet_${idx}`, rivetGeo, matMetal);
    rivet.position.set(Math.cos(a) * rRing, L.plinthH + L.midSlabH * 0.78 + 0.012 * S, Math.sin(a) * rRing);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Scattered fractured basalt rubble chunks around the perimeter (resting firmly on y >= 0)
  const rubbleSpecs = [
    { name: 'rubble_chunk_1', x: -0.34, z: -0.14, r: 0.092, sx: 1.35, sy: 0.68, sz: 0.95, seed: 21 },
    { name: 'rubble_chunk_2', x: 0.36,  z: 0.10,  r: 0.084, sx: 1.20, sy: 0.62, sz: 1.15, seed: 22 },
    { name: 'rubble_chunk_3', x: -0.12, z: 0.38,  r: 0.076, sx: 1.25, sy: 0.58, sz: 0.88, seed: 23 },
    { name: 'rubble_chunk_4', x: 0.18,  z: -0.34, r: 0.088, sx: 1.15, sy: 0.70, sz: 1.05, seed: 24 },
    { name: 'rubble_chunk_5', x: -0.26, z: -0.30, r: 0.068, sx: 1.10, sy: 0.56, sz: 0.92, seed: 25 }
  ];
  for (const rb of rubbleSpecs) {
    const blobGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rb.r * S, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: rb.sx, scaleY: rb.sy, scaleZ: rb.sz, seed: rb.seed
    })), 0.14, 0.30);
    const chunk = makeMesh(rb.name, blobGeo, rb.seed % 2 === 0 ? matRockDark : matRock);
    const halfH = rb.r * rb.sy * 0.78 * S;
    chunk.position.set(rb.x * L.clusterSpread * S, halfH, rb.z * L.clusterSpread * S);
    chunk.rotation.set((rand() - 0.5) * 0.12, rb.seed * 0.9, (rand() - 0.5) * 0.12);
    animGroup.add(chunk);
    blobGeo.dispose();
  }

  // Glowing fracture fissure veins embedded along the crater cracks
  const veinPaths = [
    [[0, L.plinthH + L.midSlabH + 0.008 * S, 0], [0.10 * S, L.plinthH + L.midSlabH + 0.006 * S, 0.12 * S], [0.22 * L.clusterSpread * S, L.plinthH + 0.012 * S, 0.24 * L.clusterSpread * S]],
    [[0, L.plinthH + L.midSlabH + 0.008 * S, 0], [-0.12 * S, L.plinthH + L.midSlabH + 0.006 * S, 0.06 * S], [-0.26 * L.clusterSpread * S, L.plinthH + 0.012 * S, 0.14 * L.clusterSpread * S]],
    [[0, L.plinthH + L.midSlabH + 0.008 * S, 0], [0.05 * S, L.plinthH + L.midSlabH + 0.006 * S, -0.14 * S], [0.14 * L.clusterSpread * S, L.plinthH + 0.012 * S, -0.28 * L.clusterSpread * S]]
  ];
  for (const [vIdx, pts] of veinPaths.entries()) {
    const vGeo = makeTaperedTube(pts, [0.018 * S, 0.012 * S, 0.005 * S], 8, 5, {
      profile: 'd_trim', normalHint: [0, 1, 0], capEnds: true
    });
    const vein = makeMesh(`fracture_vein_${vIdx + 1}`, vGeo, matCore, false);
    animGroup.add(vein);
    vGeo.dispose();
  }

  // Central energy core pivot (standard hardware contract node for pulsing/rotating core & levitating splinters)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
  }));

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.062 * S, 0)), 0.22, 0.24);
  const coreGem = markNamedPart(makeMesh('crystal_energy_core', coreGemGeo, matCore, false));
  coreGem.scale.set(0.82, 1.45, 0.82);
  coreGem.userData.allowFloat = true;
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  if (hasFloatingSplinters) {
    const floatSpecs = [
      { name: 'floating_splinter_1', x: 0.14,  y: 0.22, z: 0.12,  h: 0.15, r: 0.028, rx: 0.35, ry: 0.6,  rz: -0.42, mat: matCrystal, seed: 31 },
      { name: 'floating_splinter_2', x: -0.16, y: 0.34, z: 0.08,  h: 0.13, r: 0.024, rx: -0.28, ry: 1.4, rz: 0.48,  mat: matCore,    seed: 32 },
      { name: 'floating_splinter_3', x: 0.06,  y: 0.46, z: -0.14, h: 0.17, r: 0.030, rx: -0.40, ry: 2.3, rz: -0.25, mat: matCrystal, seed: 33 },
      { name: 'floating_splinter_4', x: -0.11, y: 0.18, z: -0.16, h: 0.11, r: 0.022, rx: 0.52, ry: -0.8, rz: 0.30,  mat: matFractureEdge, seed: 34 },
      { name: 'floating_splinter_5', x: 0.02,  y: 0.56, z: 0.05,  h: 0.12, r: 0.020, rx: 0.22, ry: 0.9,  rz: 0.18,  mat: matCore,    seed: 35 }
    ];
    for (const fs of floatSpecs) {
      const fGeo = makeCrystalShardGeo(fs.h * L.shardHeight * S, fs.r * S, fs.r * 0.92 * S, 5, fs.seed, false);
      const splinter = makeMesh(fs.name, fGeo, fs.mat, false);
      splinter.position.set(fs.x * L.clusterSpread * S, fs.y * L.shardHeight * S, fs.z * L.clusterSpread * S);
      splinter.rotation.set(fs.rx, fs.ry, fs.rz);
      splinter.userData.allowFloat = true;
      corePivot.add(splinter);
      fGeo.dispose();
    }
  }

  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.plinthH + L.midSlabH + L.heroH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([baseSlab, midSlab], {
    name: 'col_crystal_crater_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_crystal_cluster_bounds',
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