// Asset: gothic_tomb_stone | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | rigClass: static_diorama | Sub-Category: luminaire_signage

export const meta = {
  id: 'gothic_tomb_stone',
  name: 'Gothic Tomb Stone',
  pack: 'victorian_gothic',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'customizable_colorway', 'destructible_debris', 'obstacle'],
  sceneTags: ['victorian', 'gothic', 'cemetery', 'stone', 'prop', 'ruin'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top peak of the headstone for stacking gargoyles, candles, or birds',
    front_entry: 'Front of the grave plinth for placing ritual offerings, skulls, or flowers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_graveyard',
      options: ['mossy_graveyard', 'ash_mausoleum', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.0,
      max: 2.0,
      step: 0.05
    },
    hasEpitaph: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGravePlinth: {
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
      label: 'Mossy Cemetery Headstone',
      values: { colorway: 'mossy_graveyard', accentColor: '', stoneHeight: 1.45, hasEpitaph: true, hasGravePlinth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Decayed Marker',
      values: { colorway: 'ash_mausoleum', accentColor: '', stoneHeight: 1.0, hasEpitaph: false, hasGravePlinth: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Tombstone',
      values: { colorway: 'obsidian_crypt', accentColor: '', stoneHeight: 2.0, hasEpitaph: true, hasGravePlinth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Eerie Glowing Tomb',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', stoneHeight: 1.5, hasEpitaph: true, hasGravePlinth: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Gothic Relic',
      values: { colorway: 'mossy_graveyard', accentColor: '#FF9E2C', stoneHeight: 1.6, hasEpitaph: true, hasGravePlinth: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_gargoyle_statue',
    'dripping_altar_candle',
    'rusted_iron_fence',
    'decayed_skeleton_ribs'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_graveyard', 'ash_mausoleum', 'obsidian_crypt'], 'mossy_graveyard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 1.0, 2.0, 1.45);
  const hasEpitaph = options.hasEpitaph !== undefined ? Boolean(options.hasEpitaph) : true;
  const hasGravePlinth = options.hasGravePlinth !== undefined ? Boolean(options.hasGravePlinth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, hasEpitaph, hasGravePlinth, nightMode, scale: scaleVal
  });

  const PALETTES = {
    mossy_graveyard: { stone: '#5A6356', trim: '#7A8275', iron: '#2A2F25', glow: '#56A846' },
    ash_mausoleum:   { stone: '#7A828E', trim: '#9EABB8', iron: '#3A414A', glow: '#EEF5FB' },
    obsidian_crypt:  { stone: '#252930', trim: '#3E4652', iron: '#1A1C22', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_graveyard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tombH = stoneHeight * S;
  const tombW = 0.72 * S;
  const tombD = 0.18 * S;
  const baseW = 0.88 * S;
  const baseH = 0.16 * S;
  const baseD = 0.28 * S;
  const plinthW = 0.92 * S;
  const plinthH = 0.08 * S;
  const plinthD = 1.35 * S;

  const L = strictLayout({ S, tombH, tombW, tombD, baseW, baseH, baseD, plinthW, plinthH, plinthD });

  // 5-Tier PBR Roughness settings for Victorian Gothic stone & iron
  const matStone = makeMat('mat_tomb_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.04 });
  const matTrim = makeMat('mat_tomb_trim', 'stone_mineral', { color: pal.trim, roughness: 0.82, metalness: 0.02 });
  const matIron = makeMat('mat_tomb_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matGlow = makeMat('mat_tomb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.05,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_graveyard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tomb_stone) matByName.mat_tomb_stone.color.set(p.stone);
    if (matByName.mat_tomb_trim) matByName.mat_tomb_trim.color.set(p.trim);
    if (matByName.mat_tomb_iron) matByName.mat_tomb_iron.color.set(p.iron);
    if (matByName.mat_tomb_glow) {
      matByName.mat_tomb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tomb_glow, gHex, 0.05);
      setNightEmissive(matByName.mat_tomb_glow, gHex, 1.45);
    }
  });

  // 1. Grave Plinth Base
  let currentBaseY = 0;
  if (hasGravePlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.02 * S, 1, 2.3));
    const plinthMesh = markNamedPart(makeMesh('grave_plinth', plinthGeo, matStone));
    plinthMesh.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.3);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();
    currentBaseY += L.plinthH;

    // Plinth Side Trim
    const plinthTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 1.02, L.plinthH * 0.4, L.plinthD * 1.01, 0.015 * S, 1, 2.3));
    const plinthTrim = makeMesh('grave_plinth_trim', plinthTrimGeo, matTrim);
    plinthTrim.position.set(0, L.plinthH * 0.5, -L.plinthD * 0.3);
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();
  }

  // 2. Pedestal Base
  const pedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.025 * S, 1, 2.5));
  const pedestalMesh = markNamedPart(makeMesh('stone_pedestal', pedestalGeo, matStone));
  pedestalMesh.position.set(0, currentBaseY + L.baseH * 0.5, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const pedestalTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 1.04, L.baseH * 0.3, L.baseD * 1.06, 0.015 * S, 1, 2.3));
  const pedestalTrim = makeMesh('stone_pedestal_trim', pedestalTrimGeo, matTrim);
  pedestalTrim.position.set(0, currentBaseY + L.baseH * 0.8, 0);
  animGroup.add(pedestalTrim);
  pedestalTrimGeo.dispose();

  // 3. Gothic Arch Headstone Slab (Beveled Extrude along Z)
  const halfW = L.tombW * 0.5;
  const stepH1 = L.tombH * 0.65;
  const archPtX = halfW * 0.68;
  const archPtY = L.tombH * 0.88;
  
  const gothicSlabPoints = [
    [-halfW, 0],
    [halfW, 0],
    [halfW, stepH1],
    [archPtX, stepH1 + 0.04 * S],
    [archPtX * 0.82, stepH1 + 0.06 * S],
    [archPtX * 0.4, archPtY],
    [0, L.tombH],
    [-archPtX * 0.4, archPtY],
    [-archPtX * 0.82, stepH1 + 0.06 * S],
    [-archPtX, stepH1 + 0.04 * S],
    [-halfW, stepH1]
  ];

  const headstoneGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gothicSlabPoints, L.tombD, 0.024 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    bevelSegments: 2,
    creaseDeg: 28
  }));
  const headstone = markNamedPart(makeMesh('headstone_slab', headstoneGeo, matStone));
  headstone.position.set(0, currentBaseY + L.baseH, -L.tombD * 0.5);
  animGroup.add(headstone);
  headstoneGeo.dispose();

  // 4. Recessed Inner Window / Crest Detail (Gothic Rose Crest)
  const recessedGeo = makeRecessedPanel(L.tombW * 0.72, L.tombH * 0.48, L.tombD * 0.38, 0.038 * S, L.tombD * 0.16, 0.012 * S, { upAxis: '+y' });
  const recessedMesh = makeMesh('headstone_recess', recessedGeo, matTrim);
  recessedMesh.position.set(0, currentBaseY + L.baseH + L.tombH * 0.52, -L.tombD * 0.15);
  animGroup.add(recessedMesh);
  recessedGeo.dispose();

  // Iron Gothic Cross inside the window
  const crossVertGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.tombH * 0.36, 0.022 * S, 0.008 * S, 1, 3.0));
  const crossVert = makeMesh('gothic_cross_vert', crossVertGeo, matIron);
  crossVert.position.set(0, currentBaseY + L.baseH + L.tombH * 0.52, -L.tombD * 0.06);
  animGroup.add(crossVert);
  crossVertGeo.dispose();

  const crossHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tombW * 0.45, 0.042 * S, 0.022 * S, 0.008 * S, 1, 3.0));
  const crossHoriz = makeMesh('gothic_cross_horiz', crossHorizGeo, matIron);
  crossHoriz.position.set(0, currentBaseY + L.baseH + L.tombH * 0.58, -L.tombD * 0.05);
  animGroup.add(crossHoriz);
  crossHorizGeo.dispose();

  // 5. Epitaph & Crest Graphics (Decals & Runes)
  if (hasEpitaph) {
    const matEpitaphDecal = makeCanvasDecal('mat_tomb_epitaph', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D201A';
      ctx2d.fillRect(0, 0, w, h);
      
      // Antique Ornamental Border
      ctx2d.strokeStyle = '#3E4637';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      ctx2d.fillStyle = '#6E7866';
      ctx2d.font = 'bold 20px serif';
      ctx2d.textAlign = 'center';
      
      // Sized safe margins for non-wrapping
      ctx2d.fillText('R I P', w * 0.5, h * 0.36, w - 24);
      ctx2d.font = '11px monospace';
      ctx2d.fillStyle = '#5A6356';
      ctx2d.fillText('1826 - 1888', w * 0.5, h * 0.58, w - 24);
      ctx2d.font = 'italic 10px serif';
      ctx2d.fillText('"In Eternal Silence"', w * 0.5, h * 0.78, w - 24);
    }, { width: 128, height: 128, roughness: 0.90, metalness: 0.02 });

    mountSurfaceDecal('tomb_epitaph', headstone, matEpitaphDecal, [0.38 * S, 0.38 * S], {
      face: '+z',
      offsetUV: [0, -0.16 * S],
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // Magic glowing ruin engraving surrounding the cross
  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (const [rIdx, rx, ry, rz] of [
    [1, -0.18, 0.34, 0.015],
    [2, 0.18, 0.34, 0.015],
    [3, -0.18, 0.70, 0.015],
    [4, 0.18, 0.70, 0.015]
  ]) {
    const rune = makeMesh(`rune_gem_${rIdx}`, runeGeo, matGlow, false);
    rune.position.set(rx * S, currentBaseY + L.baseH + ry * S, -L.tombD * 0.5 + rz * S);
    animGroup.add(rune);
  }
  runeGeo.dispose();

  // Sockets & Colliders
  addSocket('top_stack', animGroup, [0, currentBaseY + L.baseH + L.tombH, -L.tombD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addSocket('front_entry', animGroup, [0, currentBaseY + 0.01 * S, L.baseD * 0.55], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_tombstone_body',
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