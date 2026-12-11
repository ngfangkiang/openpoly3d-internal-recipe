// Asset: glacial_erratic_boulder | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Description: A massive, glacier-transported monolithic boulder scarred with ancient cracks, chiseled facets, and frozen runic lichens.

export const meta = {
  id: 'glacial_erratic_boulder',
  name: 'Glacial Erratic Boulder',
  pack: 'arctic_tundra',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.5,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_surface', 'customizable_colorway', 'destructible_cover'],
  sceneTags: ['nature', 'arctic', 'tundra', 'rock', 'boulder', 'glacial', 'monolith'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_scatter: 'Top center flat surface of the boulder for snow clumps, tiny shrubs or loot drop chest',
    side_anchorage: 'Side crevice for embedding climbing axes, ropes, or climbing gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_frost',
      options: ['arctic_frost', 'basalt_shadow', 'mossy_tundra']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boulderSize: {
      type: 'number',
      group: 'proportion',
      default: 2.2,
      min: 1.5,
      max: 3.5,
      step: 0.1
    },
    hasLichens: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    growthStage: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      min: 0.7,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Glacial Monolith',
      values: { colorway: 'arctic_frost', accentColor: '', boulderSize: 2.2, hasLichens: true, growthStage: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Frozen Erratic',
      values: { colorway: 'basalt_shadow', accentColor: '', boulderSize: 1.5, hasLichens: false, growthStage: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Ancient Erratic Megalith',
      values: { colorway: 'mossy_tundra', accentColor: '', boulderSize: 3.2, hasLichens: true, growthStage: 0.9, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Luminescent Frost Erratic',
      values: { colorway: 'arctic_frost', accentColor: '#00E5FF', boulderSize: 2.4, hasLichens: true, growthStage: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Chiseled Tundra Pillar',
      values: { colorway: 'mossy_tundra', accentColor: '#FF9E2C', boulderSize: 2.8, hasLichens: true, growthStage: 0.4, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'tundra_shrub_clump',
    'ancient_stone_tablet',
    'frozen_ice_shard',
    'hiking_climbing_harness'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, makeGroup,
    makeMat, makeMesh, makeImplicitBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_frost', 'basalt_shadow', 'mossy_tundra'], 'arctic_frost');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boulderSize = clamp(options.boulderSize, 1.5, 3.5, 2.2);
  const hasLichens = options.hasLichens !== undefined ? Boolean(options.hasLichens) : true;
  const growthStage = clamp(options.growthStage, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boulderSize, hasLichens, growthStage, nightMode, scale: scaleVal
  });

  // 60-30-10 Palette Configuration
  const PALETTES = {
    arctic_frost:  { mainStone: '#7A828E', trimCleft: '#525964', snowIce: '#EEF5FB', glow: '#00E5FF', lichen: '#2F6FD6' },
    basalt_shadow: { mainStone: '#3A414A', trimCleft: '#2E333B', snowIce: '#D9E6F2', glow: '#FF3B6B', lichen: '#FF9E2C' },
    mossy_tundra:  { mainStone: '#6E4726', trimCleft: '#4A3A2E', snowIce: '#F5FFF0', glow: '#FFCA3A', lichen: '#56A846' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_frost;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const size = boulderSize * S;
  const height = size * 0.85;
  const depth = size * 0.95;
  const plinthW = size * 1.1;
  const plinthD = depth * 1.1;
  const L = strictLayout({ S, size, height, depth, plinthW, plinthD });

  // PBR materials ladder representation (Roughness vs Metalness)
  const matStone = makeMat('mat_boulder_stone', 'stone_mineral', {
    color: pal.mainStone, roughness: 0.88, metalness: 0.03, microKind: 'stone', microTexture: true
  });
  const matSnow = makeMat('mat_boulder_snow', 'primary_surface', {
    color: pal.snowIce, roughness: 0.78, metalness: 0.01, surfaceFinish: 'matte'
  });
  const matTrim = makeMat('mat_boulder_trim', 'secondary_trim', {
    color: pal.trimCleft, roughness: 0.90, metalness: 0.04
  });
  const matGlow = makeMat('mat_boulder_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.5 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_frost;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_boulder_stone) matByName.mat_boulder_stone.color.set(p.mainStone);
    if (matByName.mat_boulder_snow) matByName.mat_boulder_snow.color.set(p.snowIce);
    if (matByName.mat_boulder_trim) matByName.mat_boulder_trim.color.set(p.trimCleft);
    if (matByName.mat_boulder_glow) {
      matByName.mat_boulder_glow.color.set(gHex);
      setDayEmissive(matByName.mat_boulder_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_boulder_glow, gHex, 1.5);
    }
  });

  // Base Plinth / Ground Cover Collar to prevent floating edges
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, 0.08 * S, L.plinthD, 0.04 * S, { segments: 1, smoothness: 2.2, taper: 0.96 }));
  const plinth = makeMesh('boulder_plinth', plinthGeo, matTrim);
  plinth.position.set(0, 0.04 * S, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  // Primary Sculpt: Implicit Blob for organic erosion, chiseled afterwards with Flipped Face Shading (makeFaceted)
  const mainBlobGeo = makeFaceted(makeImplicitBlob([
    // Core boulder mass
    { op: 'add', pos: [0, L.height * 0.5, 0], r: [L.size * 0.46, L.height * 0.48, L.depth * 0.44] },
    // Asymmetric organic outcroppings and crevices
    { op: 'add', pos: [L.size * 0.28, L.height * 0.35, L.depth * 0.15], r: L.size * 0.24 },
    { op: 'add', pos: [-L.size * 0.24, L.height * 0.62, -L.depth * 0.22], r: L.size * 0.20 },
    { op: 'add', pos: [-L.size * 0.18, L.height * 0.25, L.depth * 0.32], r: L.size * 0.26 },
    // Deep chiseled erosion cuts
    { op: 'sub', pos: [L.size * 0.42, L.height * 0.65, L.depth * 0.35], r: L.size * 0.14 },
    { op: 'sub', pos: [-L.size * 0.38, L.height * 0.45, -L.depth * 0.42], r: L.size * 0.16 },
    { op: 'sub', pos: [0, L.height * 0.88, 0], r: [L.size * 0.25, 0.08 * S, L.depth * 0.25] } // flat top for snow
  ], { resolution: 18, noiseAmp: 0.04, seed: 15 }));

  const boulderMesh = markNamedPart(makeMesh('boulder_core', bakeConvexEdgeHighlight(mainBlobGeo), matStone));
  boulderMesh.position.set(0, 0.06 * S, 0); // Embedded into plinth to prevent floating seams
  animGroup.add(boulderMesh);
  mainBlobGeo.dispose();

  // Secondary Sculpt: Snow Accumulation (Placed organically on top flat surfaces)
  const snowGeo = makeFaceted(makeImplicitBlob([
    { op: 'add', pos: [0, L.height * 0.88, 0], r: [L.size * 0.22, 0.12 * S, L.depth * 0.22] },
    { op: 'add', pos: [-L.size * 0.18, L.height * 0.76, -L.depth * 0.16], r: L.size * 0.12 },
    { op: 'add', pos: [L.size * 0.24, L.height * 0.48, L.depth * 0.12], r: L.size * 0.10 }
  ], { resolution: 14, noiseAmp: 0.02, seed: 42 }));

  const snowMesh = makeMesh('boulder_snow_cap', bakeConvexEdgeHighlight(snowGeo), matSnow);
  snowMesh.position.set(0, 0.06 * S, 0);
  animGroup.add(snowMesh);
  snowGeo.dispose();

  // Tertiary Detailing: Ancient runic carvings and localized luminescent crystals
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.12 * S, 0)));
  for (const [ci, cx, cy, cz, rx, ry] of [
    [1, L.size * 0.28, L.height * 0.52, L.depth * 0.32, 0.4, 0.8],
    [2, -L.size * 0.22, L.height * 0.46, L.depth * 0.38, -0.6, 0.2]
  ]) {
    const crystal = makeMesh(`boulder_runic_crystal_${ci}`, crystalGeo, matGlow, false);
    crystal.position.set(cx, cy, cz);
    crystal.rotation.set(rx, ry, 0.2 * ci);
    animGroup.add(crystal);
  }
  crystalGeo.dispose();

  // 512px Civilization/Runic Decal Graphic integration
  if (hasLichens) {
    const matRunicDecal = makeCanvasDecal('mat_boulder_runes', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      // Generate runic circles
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, 0, Math.PI * 2);
      ctx2d.stroke();
      
      // Outer border markings
      ctx2d.strokeStyle = pal.lichen;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();

      // Ancient runic lettering
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ᚠᚢᚦᚨᚱᚲ', w * 0.5, h * 0.42, w * 0.7);
      ctx2d.fillText('ᚺᚾᛁᛃᛇᛈ', w * 0.5, h * 0.62, w * 0.7);
    }, {
      width: 256,
      height: 256,
      roughness: 0.90,
      metalness: 0.05,
      transparent: true,
      clipCircle: true,
      emissive: glowHex,
      emissiveIntensity: nightMode ? 1.0 : 0.05
    });

    // Mount Runic lichens to the front faces
    mountSurfaceDecal('boulder_rune_sign', boulderMesh, matRunicDecal, [0.65 * S, 0.65 * S], {
      face: '+z',
      offsetUV: [0.08 * S, -0.04 * S],
      surfaceOffset: 0.01 * S,
      parent: animGroup
    });
  }

  // Anchor and Sockets Protocols
  addSocket('top_scatter', animGroup, [0, L.height * 0.98, 0], [0, 0, 0], {
    accepts: ['nature_structure', 'pickup', 'prop_small']
  });
  addSocket('side_anchorage', animGroup, [L.size * 0.44, L.height * 0.52, L.depth * 0.12], [0, 0, Math.PI / 4], {
    accepts: ['pickup', 'equipment']
  });

  // Automated Watertight Collider Defs
  addAutoCollider(animGroup, {
    name: 'col_boulder_body',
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