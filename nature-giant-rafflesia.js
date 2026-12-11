// Asset: nature_giant_rafflesia | Pack: nature | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Style: vinyl_chibi | Rig: static_diorama

export const meta = {
  id: 'nature_giant_rafflesia',
  name: 'Giant Rafflesia Flower',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.20,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'nature_hazard', 'bioluminescence', 'customizable_colorway'],
  sceneTags: ['nature', 'foliage', 'flower', 'jungle', 'giant', 'organic', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    nectar_well: 'Inside the central cavern for status triggers or poison pollen particle emitters',
    petal_top: 'Top surface of the largest petal for stacking visual effects or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_rust',
      options: ['crimson_rust', 'poison_jungle', 'arcane_biolum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flowerSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    petalThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.12,
      min: 0.08,
      max: 0.20,
      step: 0.02
    },
    hasVines: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCentralSpire: {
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Crimson Giant',
      values: { colorway: 'crimson_rust', accentColor: '', flowerSpread: 1.60, petalThickness: 0.12, hasVines: true, hasCentralSpire: true, glowIntensity: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Wild Jungle Spout',
      values: { colorway: 'poison_jungle', accentColor: '', flowerSpread: 1.20, petalThickness: 0.08, hasVines: false, hasCentralSpire: true, glowIntensity: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Ancient Overgrown Titan',
      values: { colorway: 'crimson_rust', accentColor: '', flowerSpread: 2.20, petalThickness: 0.18, hasVines: true, hasCentralSpire: true, glowIntensity: 0.5, nightMode: false, scale: 1.40 }
    },
    night_or_state: {
      label: 'Bioluminescent Bloom',
      values: { colorway: 'arcane_biolum', accentColor: '#00E5FF', flowerSpread: 1.80, petalThickness: 0.14, hasVines: true, hasCentralSpire: true, glowIntensity: 1.0, nightMode: true, scale: 1.10 }
    },
    alt_silhouette: {
      label: 'Eldritch Spreading Rafflesia',
      values: { colorway: 'arcane_biolum', accentColor: '#FF3B6B', flowerSpread: 2.00, petalThickness: 0.15, hasVines: true, hasCentralSpire: false, glowIntensity: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'swamp_mangrove_root',
    'nature_shroom_cluster',
    'jungle_drip_vines',
    'ancient_stone_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeCurvedPatch,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeLatheProfile, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_rust', 'poison_jungle', 'arcane_biolum'], 'crimson_rust');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flowerSpread = clamp(options.flowerSpread, 1.20, 2.20, 1.60);
  const petalThickness = clamp(options.petalThickness, 0.08, 0.20, 0.12);
  const hasVines = options.hasVines !== undefined ? Boolean(options.hasVines) : true;
  const hasCentralSpire = options.hasCentralSpire !== undefined ? Boolean(options.hasCentralSpire) : true;
  const glowIntensity = clamp(options.glowIntensity, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, flowerSpread, petalThickness, hasVines, hasCentralSpire, glowIntensity, nightMode, scale: scaleVal
  });

  const PALETTES = {
    crimson_rust:  { petals: '#A02D2D', warts: '#FFF6E5', core: '#5A1E1E', vines: '#5A3A22', glow: '#FF9E2C' },
    poison_jungle: { petals: '#2E6F40', warts: '#E2C285', core: '#1B3F24', vines: '#3D2F24', glow: '#00E5FF' },
    arcane_biolum: { petals: '#4B286E', warts: '#EEF5FB', core: '#21123B', vines: '#2B2E33', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_rust;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spread = flowerSpread * S;
  const pThick = petalThickness * S;
  const innerR = 0.32 * S;
  const cupH = 0.46 * S;
  const plinthH = 0.04 * S;
  const L = strictLayout({ S, spread, pThick, innerR, cupH, plinthH });

  // PBR materials tailored for high-end vinyl toy aesthetic (matte vs glossy contrast)
  const matPetal = makeMat('mat_raff_petal', 'organic_skin', { color: pal.petals, roughness: 0.88, metalness: 0.02, weathering: 'subtle' });
  const matWart = makeMat('mat_raff_wart', 'organic_skin', { color: pal.warts, roughness: 0.65, metalness: 0.05 });
  const matCore = makeMat('mat_raff_core', 'organic_skin', { color: pal.core, roughness: 0.40, metalness: 0.08 });
  const matVines = makeMat('mat_raff_vines', 'wood_natural', { color: pal.vines, roughness: 0.72, metalness: 0.03, microKind: 'bark' });
  
  const currentGlowIntensity = nightMode ? Math.max(glowIntensity, 0.85) : glowIntensity * 0.45;
  const matGlow = makeMat('mat_raff_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: currentGlowIntensity * 2.2,
    dayEmissive: glowHex, dayEmissiveIntensity: glowIntensity * 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 2.20,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.75, 1.35] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_rust;
    const gHex = rHex(applied.accentColor, p.glow);
    const night = Boolean(applied.nightMode);
    const actIntensity = applied.glowIntensity !== undefined ? Number(applied.glowIntensity) : 0.0;
    const computedIntensity = night ? Math.max(actIntensity, 0.85) : actIntensity * 0.45;

    if (matByName.mat_raff_petal) matByName.mat_raff_petal.color.set(p.petals);
    if (matByName.mat_raff_wart) matByName.mat_raff_wart.color.set(p.warts);
    if (matByName.mat_raff_core) matByName.mat_raff_core.color.set(p.core);
    if (matByName.mat_raff_vines) matByName.mat_raff_vines.color.set(p.vines);
    if (matByName.mat_raff_glow) {
      matByName.mat_raff_glow.color.set(gHex);
      setDayEmissive(matByName.mat_raff_glow, gHex, computedIntensity * 0.22);
      setNightEmissive(matByName.mat_raff_glow, gHex, computedIntensity * 2.20);
    }
  });

  // Root anchor plinth (Rounded pedestal base for diorama context)
  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spread * 0.58, L.plinthH, L.spread * 0.58, 0.024 * S, 1, 2.5));
  const basePlinth = markNamedPart(makeMesh('rafflesia_plinth', basePlinthGeo, matCore));
  basePlinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  // Central Perigone Tube / Nectar Cup
  // Watertight profile: bottom floor -> exterior wall flare -> top inner lip -> interior chamber base -> zero
  const cupLatheGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.innerR * 0.95, 0.002 * S],
    [L.innerR * 1.05, 0.012 * S],
    [L.innerR * 1.15, L.cupH * 0.48],
    [L.innerR * 1.25, L.cupH * 0.94],
    [L.innerR * 1.08, L.cupH],
    [L.innerR * 0.88, L.cupH],
    [L.innerR * 0.68, L.cupH * 0.84],
    [L.innerR * 0.55, L.cupH * 0.45],
    [L.innerR * 0.45, L.cupH * 0.12],
    [0, L.cupH * 0.10]
  ], 16));
  const perigoneCup = markNamedPart(makeMesh('rafflesia_cup', cupLatheGeo, matCore));
  perigoneCup.position.set(0, L.plinthH, 0);
  animGroup.add(perigoneCup);
  cupLatheGeo.dispose();

  // Central Spore Spire & Column (Central disk/column inside the core chamber)
  if (hasCentralSpire) {
    const columnGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.innerR * 0.28, 0.005 * S],
      [L.innerR * 0.24, L.cupH * 0.35],
      [L.innerR * 0.38, L.cupH * 0.46],
      [L.innerR * 0.35, L.cupH * 0.55],
      [L.innerR * 0.08, L.cupH * 0.62],
      [0, L.cupH * 0.64]
    ], 12));
    const columnSpire = markNamedPart(makeMesh('rafflesia_column', columnGeo, matPetal));
    columnSpire.position.set(0, L.plinthH + L.cupH * 0.10, 0);
    animGroup.add(columnSpire);
    columnGeo.dispose();

    // Bioluminescent spores inside the cavernous well
    const glowRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.innerR * 0.25, 0],
      [L.innerR * 0.42, 0.002 * S],
      [L.innerR * 0.36, 0.015 * S],
      [L.innerR * 0.24, 0.008 * S],
      [L.innerR * 0.25, 0]
    ], 12));
    const glowRing = makeMesh('rafflesia_spore_glow', glowRingGeo, matGlow, false);
    glowRing.position.set(0, L.plinthH + L.cupH * 0.45, 0);
    animGroup.add(glowRing);
    glowRingGeo.dispose();
  }

  // 5 Majestic Overlapping Petals (Petals curve down and twist outward)
  const petalRad = L.spread * 0.44;
  const petalW = L.spread * 0.36;
  
  // Custom beveled leaf-shaped curved patch geometry for the petals
  const petalGeo = bakeConvexEdgeHighlight(makeCurvedPatch(petalW, petalRad, L.pThick, 0.45 / S, 0.35 / S, {
    segX: 8, segY: 8, oval: 0.42
  }));

  const wartGeo = makeSmoothBlob(0.042 * S, { wSeg: 6, hSeg: 4, amp: 0.18, scaleX: 1.25, scaleY: 0.55, scaleZ: 1.10 });

  for (let i = 0; i < 5; i++) {
    const angle = (i * Math.PI * 2) / 5;
    const petalOffset = makeOffsetGroup(animGroup, `petal_offset_${i}`, { rot: [0, -angle, 0] });

    // Mount the curved petal mesh radiating outwards from the core crown base
    const petalMesh = makeMesh(`rafflesia_petal_${i}`, petalGeo, matPetal);
    // Align base of the petal flush embedded into the perigone nectar cup wall
    petalMesh.position.set(0, L.plinthH + L.pThick * 0.8, L.innerR * 0.85);
    petalMesh.rotation.set(-0.25, 0, 0); // Gentle forward droop
    petalOffset.add(petalMesh);

    // Procedural distribution of chunky vinyl "warts" (white-spotted organic lumps) on each petal
    const seedOffset = i * 7;
    const wartPositions = [
      [0, L.pThick * 0.65, L.innerR * 1.10, 1.0],
      [-petalW * 0.16, L.pThick * 0.70, L.innerR * 1.30, 0.8],
      [petalW * 0.18, L.pThick * 0.72, L.innerR * 1.28, 0.75],
      [-petalW * 0.28, L.pThick * 0.62, L.innerR * 1.50, 0.6],
      [petalW * 0.24, L.pThick * 0.60, L.innerR * 1.55, 0.85],
      [0.05, L.pThick * 0.58, L.innerR * 1.70, 0.95]
    ];

    for (let wIdx = 0; wIdx < wartPositions.length; wIdx++) {
      const [wx, wy, wz, wScale] = wartPositions[wIdx];
      const wart = makeMesh(`rafflesia_wart_${i}_${wIdx}`, wartGeo, matWart);
      const scaleS = wScale * S;
      wart.scale.set(scaleS, scaleS, scaleS);
      // Introduce tiny random rotations to avoid sterile grid-like alignment
      const randRotY = Math.sin(seedOffset + wIdx) * 0.24;
      wart.position.set(wx, wy, wz);
      wart.rotation.set(0.12, randRotY, 0.08);
      petalOffset.add(wart);
    }
  }
  petalGeo.dispose();
  wartGeo.dispose();

  // Root Jungle Vines surrounding the base plinth (Procedural twisted roots)
  if (hasVines) {
    const pathA = [
      [-L.spread * 0.35, L.plinthH * 0.4, -L.spread * 0.22],
      [-L.spread * 0.15, L.plinthH * 1.4, -L.spread * 0.38],
      [L.spread * 0.18, L.plinthH * 1.6, -L.spread * 0.36],
      [L.spread * 0.38, L.plinthH * 0.5, -L.spread * 0.18]
    ];
    const vineGeoA = makeTaperedTube(pathA, [0.032 * S, 0.048 * S, 0.042 * S, 0.024 * S], 12, 6, {
      profile: 'round', capEnds: true
    });
    const vineA = makeMesh('raff_vine_a', vineGeoA, matVines);
    animGroup.add(vineA);

    const pathB = [
      [-L.spread * 0.28, L.plinthH * 0.4, L.spread * 0.35],
      [L.spread * 0.12, L.plinthH * 1.5, L.spread * 0.32],
      [L.spread * 0.32, L.plinthH * 0.8, L.spread * 0.15]
    ];
    const vineGeoB = makeTaperedTube(pathB, [0.04 * S, 0.038 * S, 0.02 * S], 10, 6, {
      profile: 'round', capEnds: true
    });
    const vineB = makeMesh('raff_vine_b', vineGeoB, matVines);
    animGroup.add(vineB);
  }

  // 512px Civilization Motif (Southeast Asian Wood Carving Style / Jungle Swirl)
  const matMotifDecal = makeCanvasDecal('mat_raff_motif_decal', (ctx2d, w, h) => {
    // Solid organic core background
    ctx2d.fillStyle = pal.core;
    ctx2d.fillRect(0, 0, w, h);
    
    // Traditional organic border swirl motifs
    ctx2d.strokeStyle = pal.warts;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = pal.petals;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 32, 0, Math.PI * 2);
    ctx2d.fill();

    // Central star pattern reminiscent of Rafflesia vents
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    for (let step = 0; step < 8; step++) {
      const ang = (step * Math.PI * 2) / 8;
      const xPt = w * 0.5 + Math.cos(ang) * 22;
      const yPt = h * 0.5 + Math.sin(ang) * 22;
      ctx2d.lineTo(xPt, yPt);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.65, metalness: 0.12, clipCircle: true, shape: 'circle' });

  // Mount diagnostic badge/emblem motif flush onto the front outer wall of the perigone cup
  mountSurfaceDecal('rafflesia_outer_badge', perigoneCup, matMotifDecal, [0.18 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Attach Sockets
  addSocket('nectar_well', animGroup, [0, L.plinthH + L.cupH * 0.40, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  
  // Placed exactly on top of the largest front petal segment
  addSocket('petal_top', animGroup, [0, L.plinthH + L.pThick, L.innerR * 1.50], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Auto-Colliders covering entire organic envelope
  addAutoCollider(animGroup, {
    name: 'col_rafflesia_base',
    type: 'box',
    parentNode: animGroup,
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