// Asset: chunk_of_black_coal | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup | rigClass: handheld_showcase | alignMode: auto-bottom

export const meta = {
  id: 'chunk_of_black_coal',
  name: 'Chunk of Black Coal',
  pack: 'cave_mining',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.22,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'loot_source', 'customizable_colorway'],
  sceneTags: ['mining', 'coal', 'ore', 'cave', 'resource', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of the coal chunk for handheld grip or visual anchors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'raw_anthracite',
      options: ['raw_anthracite', 'sulfur_vein', 'embers_glow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coalSize: {
      type: 'number',
      group: 'proportion',
      default: 0.45,
      min: 0.30,
      max: 0.65,
      step: 0.05
    },
    crackedDetail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    glowIntensity: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Raw Anthracite Coal',
      values: { colorway: 'raw_anthracite', accentColor: '', coalSize: 0.45, crackedDetail: true, glowIntensity: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Coal Pebble',
      values: { colorway: 'raw_anthracite', accentColor: '', coalSize: 0.30, crackedDetail: false, glowIntensity: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Coal Boulder',
      values: { colorway: 'sulfur_vein', accentColor: '', coalSize: 0.65, crackedDetail: true, glowIntensity: 0.2, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smoldering Coal Embers',
      values: { colorway: 'embers_glow', accentColor: '#FF4500', coalSize: 0.48, crackedDetail: true, glowIntensity: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Raw Sulfuric Coal',
      values: { colorway: 'sulfur_vein', accentColor: '#D4AF37', coalSize: 0.55, crackedDetail: true, glowIntensity: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mining_pickaxe',
    'iron_ore_chunk',
    'cave_wooden_crate',
    'smoldering_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['raw_anthracite', 'sulfur_vein', 'embers_glow'], 'raw_anthracite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coalSize = clamp(options.coalSize, 0.30, 0.65, 0.45);
  const crackedDetail = options.crackedDetail !== undefined ? Boolean(options.crackedDetail) : true;
  const glowIntensity = clamp(options.glowIntensity, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coalSize, crackedDetail, glowIntensity, nightMode, scale: scaleVal
  });

  const PALETTES = {
    raw_anthracite: { primary: '#1C1C1E', secondary: '#121214', crystal: '#2C2C2E', glow: '#000000' },
    sulfur_vein:    { primary: '#242426', secondary: '#1A1A1C', crystal: '#E5C158', glow: '#D4AF37' },
    embers_glow:    { primary: '#18181A', secondary: '#0E0E10', crystal: '#4E1A12', glow: '#FF4500' }
  };
  const pal = PALETTES[colorway] || PALETTES.raw_anthracite;
  const activeGlowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rawRadius = coalSize * S;
  const L = strictLayout({ S, rawRadius });

  // Use stone_mineral semantic slot with rock texture for the base, and emissive for glows
  const matBase = makeMat('mat_coal_primary', 'stone_mineral', {
    color: pal.primary,
    roughness: 0.88,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });

  const matVein = makeMat('mat_coal_vein', 'stone_mineral', {
    color: pal.crystal,
    roughness: 0.45,
    metalness: 0.12,
    microTexture: true,
    microKind: 'stone'
  });

  const matGlow = makeMat('mat_coal_glow', 'emissive_core', {
    color: activeGlowHex,
    roughness: 0.20,
    metalness: 0.10,
    emissive: activeGlowHex,
    emissiveIntensity: nightMode ? (glowIntensity * 1.8 + 0.2) : (glowIntensity * 0.4),
    dayEmissive: activeGlowHex,
    dayEmissiveIntensity: glowIntensity * 0.4,
    nightEmissive: activeGlowHex,
    nightEmissiveIntensity: glowIntensity * 1.8 + 0.2,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.raw_anthracite;
    const gHex = rHex(applied.accentColor, p.glow);
    const intens = clamp(applied.glowIntensity, 0.0, 1.0, 0.0);

    if (matByName.mat_coal_primary) matByName.mat_coal_primary.color.set(p.primary);
    if (matByName.mat_coal_vein) matByName.mat_coal_vein.color.set(p.crystal);
    if (matByName.mat_coal_glow) {
      matByName.mat_coal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_coal_glow, gHex, intens * 0.4);
      setNightEmissive(matByName.mat_coal_glow, gHex, intens * 1.8 + 0.2);
    }
  });

  // Base Coal Chunk Group
  const coalGroup = makeOffsetGroup(animGroup, 'coal_base_group');

  // Primary Silhouette: Stylized Rough Crystalline Polyhedral Form using Faceted Blob
  // Chibi rounded aesthetics but chunky and hard-faceted
  const baseBlobGeo = makeSmoothBlob(L.rawRadius, {
    wSeg: 10,
    hSeg: 8,
    amp: 0.08 * S,
    freq: 2.5,
    scaleX: 1.15,
    scaleY: 0.95,
    scaleZ: 1.05,
    seed: 42
  });
  
  // Make it beautifully faceted for an organic rocky look
  const facetedBaseGeo = bakeConvexEdgeHighlight(makeFaceted(baseBlobGeo));
  const mainChunk = markNamedPart(makeMesh('coal_main_chunk', facetedBaseGeo, matBase));
  mainChunk.position.set(0, L.rawRadius * 0.85, 0); // Position so auto-bottom aligns cleanly
  coalGroup.add(mainChunk);
  baseBlobGeo.dispose();

  // Secondary Clustered Crystals/Sub-structures for Silhouette Interest
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(L.rawRadius * 0.38, 0)));
  
  // Placed asymmetrically around the body to satisfy vinyl toy look
  const subPositions = [
    { pos: [L.rawRadius * 0.52, L.rawRadius * 0.92, L.rawRadius * 0.34], rot: [0.3, 0.5, 0.1], scale: [1.1, 0.9, 1.2], mat: matBase },
    { pos: [-L.rawRadius * 0.48, L.rawRadius * 0.72, -L.rawRadius * 0.42], rot: [0.7, -0.2, 0.4], scale: [0.95, 1.1, 0.85], mat: matBase },
    { pos: [L.rawRadius * 0.12, L.rawRadius * 1.35, -L.rawRadius * 0.18], rot: [-0.4, 0.8, -0.3], scale: [1.0, 1.0, 1.0], mat: matVein } // Sulfur or Crystal cluster on top
  ];

  subPositions.forEach((node, idx) => {
    const subMesh = makeMesh(`coal_sub_chunk_${idx}`, crystalGeo, node.mat);
    subMesh.position.set(node.pos[0], node.pos[1], node.pos[2]);
    subMesh.rotation.set(node.rot[0], node.rot[1], node.rot[2]);
    subMesh.scale.set(node.scale[0], node.scale[1], node.scale[2]);
    coalGroup.add(subMesh);
  });
  crystalGeo.dispose();

  // Tertiary Veins & Cracks for Gilded or Glowing embers details
  if (crackedDetail) {
    const crackGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rawRadius * 0.18, 0)));
    
    // Tiny facets glowing out from the core deep within the seams
    const seamPlacements = [
      { pos: [-L.rawRadius * 0.22, L.rawRadius * 0.95, L.rawRadius * 0.62], rot: [0.2, -0.4, 0.1] },
      { pos: [L.rawRadius * 0.32, L.rawRadius * 1.15, -L.rawRadius * 0.42], rot: [-0.1, 0.6, 0.5] },
      { pos: [-L.rawRadius * 0.45, L.rawRadius * 0.65, L.rawRadius * 0.22], rot: [0.5, 0.2, -0.6] }
    ];

    seamPlacements.forEach((seam, idx) => {
      const crackMesh = makeMesh(`coal_glow_vein_${idx}`, crackGeo, matGlow, false);
      crackMesh.position.set(seam.pos[0], seam.pos[1], seam.pos[2]);
      crackMesh.rotation.set(seam.rot[0], seam.rot[1], seam.rot[2]);
      // Squish them to make them look like sharp veins bursting from seams
      crackMesh.scale.set(1.4, 0.25, 0.7);
      coalGroup.add(crackMesh);
    });
    crackGeo.dispose();
  }

  // Setup Sockets
  addSocket('pickup_center', animGroup, [0, L.rawRadius * 0.85, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  // Setup Colliders
  addAutoCollider(animGroup, {
    name: 'col_coal_body',
    type: 'sphere',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}