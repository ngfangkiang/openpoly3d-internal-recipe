// Asset: origami_paper_boat | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Traditional multi-fold origami paper boat with optional pennant mast, water ripple base, and glowing lantern core.
// Built with faceted paper lofting, conformal washi decals, and brass stationery hardware for tactile PBR contrast.

export const meta = {
  id: 'origami_paper_boat',
  name: 'Origami Paper Boat',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'decorative_prop', 'water_floatable', 'customizable_colorway'],
  sceneTags: ['origami', 'paper', 'boat', 'craft', 'cozy', 'water', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center cockpit floor inside the folded hull for tiny tea lights, stars, or mini cargo',
    top_stack: 'Upper deck perch near the folded cabin peak for miniature figurines or charm props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_washi',
      options: ['classic_washi', 'sakura_blush', 'indigo_seigaiha', 'golden_craft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boatLength: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasPaperPennant: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWaterRippleBase: {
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
      min: 0.6,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Washi Boat',
      values: { colorway: 'classic_washi', accentColor: '', boatLength: 0.88, hasPaperPennant: true, hasWaterRippleBase: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dry Tabletop Kraft Boat',
      values: { colorway: 'golden_craft', accentColor: '', boatLength: 0.68, hasPaperPennant: false, hasWaterRippleBase: false, nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Grand Indigo Pond Vessel',
      values: { colorway: 'indigo_seigaiha', accentColor: '', boatLength: 1.12, hasPaperPennant: true, hasWaterRippleBase: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Sakura Floating Lantern',
      values: { colorway: 'sakura_blush', accentColor: '#FF9E2C', boatLength: 0.92, hasPaperPennant: true, hasWaterRippleBase: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Unflagged Pond Boat',
      values: { colorway: 'indigo_seigaiha', accentColor: '#00E5FF', boatLength: 1.04, hasPaperPennant: false, hasWaterRippleBase: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'origami_paper_crane',
    'floating_paper_lantern',
    'wooden_toy_sailboat',
    'pond_lilypad_cluster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_washi', 'sakura_blush', 'indigo_seigaiha', 'golden_craft'], 'classic_washi');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boatLength = clamp(options.boatLength, 0.68, 1.12, 0.88);
  const hasPaperPennant = options.hasPaperPennant !== undefined ? Boolean(options.hasPaperPennant) : true;
  const hasWaterRippleBase = options.hasWaterRippleBase !== undefined ? Boolean(options.hasWaterRippleBase) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, boatLength, hasPaperPennant, hasWaterRippleBase, nightMode, scale: scaleVal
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
    classic_washi:   { paper: '#FFF6E5', lining: '#E8DAC2', accent: '#C93B4B', water: '#7CC6E8', lily: '#4D9E56', glow: '#FF9E2C' },
    sakura_blush:    { paper: '#FCE4EC', lining: '#F4B8C8', accent: '#D84A73', water: '#8FD3F4', lily: '#56A846', glow: '#FF9E2C' },
    indigo_seigaiha: { paper: '#EDF2F8', lining: '#2F5D9E', accent: '#2F6FD6', water: '#6AB8DC', lily: '#3B8C5A', glow: '#00E5FF' },
    golden_craft:    { paper: '#E8C58E', lining: '#C79658', accent: '#B84A2C', water: '#78C2D8', lily: '#4F9A50', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_washi;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hullL = boatLength * S;
  const hullW = hullL * 0.48;
  const hullH = hullL * 0.23;
  const floorY = hullH * 0.22;
  const wallT = 0.016 * S;
  const sailH = hullL * 0.34;
  const sailHalfW = hullW * 0.34;
  const sailHalfL = hullL * 0.26;
  const waterH = hasWaterRippleBase ? 0.024 * S : 0;
  const boatBaseY = hasWaterRippleBase ? waterH - 0.007 * S : 0;
  const brimL = hullL * 0.56;
  const brimH = hullH * 0.44;
  const brimT = 0.016 * S;
  const rWater = hullL * 0.62;
  const rMast = 0.008 * S;
  const mastH = sailH * 0.85;
  const rBead = 0.016 * S;
  const rLily = hullL * 0.19;
  const rStar = 0.032 * S;

  const L = strictLayout({
    S, hullL, hullW, hullH, floorY, wallT, sailH, sailHalfW, sailHalfL,
    waterH, boatBaseY, brimL, brimH, brimT, rWater, rMast, mastH, rBead, rLily, rStar
  });

  const matPaper = makeMat('mat_paper_main', 'primary_surface', {
    color: pal.paper,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matLining = makeMat('mat_paper_lining', 'secondary_trim', {
    color: pal.lining,
    roughness: 0.82,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold',
    normalScale: 0.4
  });
  const matAccent = makeMat('mat_paper_accent', 'cloth_accent', {
    color: accentHex,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth'
  });
  const matBrass = makeMat('mat_brass_clip', 'metal_hardware', {
    color: '#D4A24C',
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBamboo = makeMat('mat_bamboo_mast', 'wood_natural', {
    color: '#B5844A',
    roughness: 0.68,
    metalness: 0.02
  });
  const matWater = makeMat('mat_water_ripple', 'glass_clear', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.76,
    depthWrite: false
  });
  const matLily = makeMat('mat_lily_leaf', 'organic_skin', {
    color: pal.lily,
    roughness: 0.54,
    metalness: 0.02
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.08,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_washi;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_paper_main) matByName.mat_paper_main.color.set(p.paper);
    if (matByName.mat_paper_lining) matByName.mat_paper_lining.color.set(p.lining);
    if (matByName.mat_paper_accent) matByName.mat_paper_accent.color.set(aHex);
    if (matByName.mat_water_ripple) matByName.mat_water_ripple.color.set(p.water);
    if (matByName.mat_lily_leaf) matByName.mat_lily_leaf.color.set(p.lily);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.08);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.45);
    }
  });

  // 1. Primary Sculpted Origami Hull (Hollow Faceted Folded Shell)
  const makeHullProfile = (halfW, topY, botW, flY, wT) => {
    const inTopW = Math.max(0.004 * S, halfW - wT);
    const inBotW = Math.max(0.003 * S, botW - wT * 0.72);
    const clampedFlY = Math.min(flY, topY - 0.006 * S);
    return [
      [halfW, topY],
      [inTopW, topY],
      [inBotW, clampedFlY],
      [-inBotW, clampedFlY],
      [-inTopW, topY],
      [-halfW, topY],
      [-botW, 0],
      [botW, 0]
    ];
  };

  const hullPath = [
    [0, L.boatBaseY, -L.hullL * 0.50],
    [0, L.boatBaseY, -L.hullL * 0.26],
    [0, L.boatBaseY, 0],
    [0, L.boatBaseY, L.hullL * 0.26],
    [0, L.boatBaseY, L.hullL * 0.50]
  ];
  const hullStations = [
    { t: 0.0,  profile: makeHullProfile(0.016 * S, L.hullH * 1.24, 0.010 * S, L.hullH * 1.12, 0.007 * S) },
    { t: 0.24, profile: makeHullProfile(L.hullW * 0.36, L.hullH * 0.96, L.hullW * 0.22, L.floorY, L.wallT) },
    { t: 0.50, profile: makeHullProfile(L.hullW * 0.50, L.hullH * 0.88, L.hullW * 0.31, L.floorY, L.wallT) },
    { t: 0.76, profile: makeHullProfile(L.hullW * 0.36, L.hullH * 0.96, L.hullW * 0.22, L.floorY, L.wallT) },
    { t: 1.0,  profile: makeHullProfile(0.016 * S, L.hullH * 1.24, 0.010 * S, L.hullH * 1.12, 0.007 * S) }
  ];
  const hullGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 16,
    normalHint: [1, 0, 0],
    binormalHint: [0, 1, 0]
  })), 0.14);
  const hullMesh = markNamedPart(makeMesh('boat_hull_shell', hullGeo, matPaper));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  // Bottom Keel Fold Crease Spine
  const keelGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, 0.016 * S, L.hullL * 0.84, 0.004 * S, 1, 2.2)), 0.12);
  const keelMesh = makeMesh('boat_keel_crease', keelGeo, matLining);
  keelMesh.position.set(0, L.boatBaseY + 0.010 * S, 0);
  animGroup.add(keelMesh);
  keelGeo.dispose();

  // Inner Contrasting Folded Deck Liner
  const deckPts = [
    [0, L.hullL * 0.32],
    [L.hullW * 0.23, 0],
    [0, -L.hullL * 0.32],
    [-L.hullW * 0.23, 0]
  ];
  const deckGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(deckPts, 0.014 * S, 0.003 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  })), 0.10);
  const deckMesh = markNamedPart(makeMesh('boat_deck_liner', deckGeo, matLining));
  deckMesh.position.set(0, L.boatBaseY + L.floorY + 0.006 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Iconic Side Folded Brim Flaps & Upper Rim Lips
  const brimPts = [
    [-L.brimL * 0.50, -L.brimH * 0.45],
    [L.brimL * 0.50, -L.brimH * 0.45],
    [L.brimL * 0.42, L.brimH * 0.50],
    [-L.brimL * 0.42, L.brimH * 0.50]
  ];
  const brimGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(brimPts, L.brimT, 0.004 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1
  })), 0.14);
  const lipGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.022 * S, 0.014 * S, L.brimL * 0.84, 0.004 * S, 1, 2.3)), 0.12);

  const brimMeshes = {};
  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const brim = markNamedPart(makeMesh(`boat_brim_${tag}`, brimGeo, matLining));
    brim.position.set(sgn * (L.hullW * 0.44 + 0.006 * S), L.boatBaseY + L.hullH * 0.58, 0);
    brim.rotation.z = -sgn * 0.16;
    animGroup.add(brim);
    brimMeshes[tag] = brim;

    const lip = makeMesh(`boat_brim_fold_${tag}`, lipGeo, matPaper);
    lip.position.set(sgn * (L.hullW * 0.47 + 0.004 * S), L.boatBaseY + L.hullH * 0.84, 0);
    lip.rotation.z = -sgn * 0.16;
    animGroup.add(lip);
  }
  brimGeo.dispose();
  lipGeo.dispose();

  // Washi Paper Wave-Pattern Side Decals (Mounted cleanly on outer brim panels)
  const matWashiDecal = makeCanvasDecal('mat_washi_motif_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 5;
    for (let row = 0; row < 2; row++) {
      const cy = h * (0.42 + row * 0.34);
      const offset = row % 2 === 0 ? 0 : 28;
      for (let x = 20 + offset; x < w - 16; x += 56) {
        for (const r of [24, 16, 8]) {
          ctx2d.beginPath();
          ctx2d.arc(x, cy, r, Math.PI * 1.05, Math.PI * 1.95);
          ctx2d.stroke();
        }
      }
    }
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.84, h * 0.36, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('和', w * 0.84, h * 0.37, 26);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.0 });

  mountSurfaceDecal('boat_washi_decal_l', brimMeshes.l, matWashiDecal, [L.brimL * 0.56, L.brimH * 0.58], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('boat_washi_decal_r', brimMeshes.r, matWashiDecal, [L.brimL * 0.56, L.brimH * 0.58], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Folded Bow & Stern Triangular Prow Peaks
  const prowPts = [
    [-0.08 * S, -L.hullH * 0.42],
    [0.095 * S, -L.hullH * 0.22],
    [0.078 * S, L.hullH * 0.58],
    [-0.045 * S, L.hullH * 0.16]
  ];
  const prowGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(prowPts, 0.032 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  })), 0.15);

  const bowProw = markNamedPart(makeMesh('boat_prow_bow', prowGeo, matPaper));
  bowProw.position.set(0, L.boatBaseY + L.hullH * 0.72, L.hullL * 0.45);
  animGroup.add(bowProw);

  const sternProw = markNamedPart(makeMesh('boat_prow_stern', prowGeo, matPaper));
  sternProw.position.set(0, L.boatBaseY + L.hullH * 0.72, -L.hullL * 0.45);
  sternProw.rotation.y = Math.PI;
  animGroup.add(sternProw);
  prowGeo.dispose();

  // 4. Iconic Central Origami Pyramid Cabin / Sail Peak
  const pyrBaseY = L.boatBaseY + L.floorY - 0.004 * S;
  const pyrPath = [
    [0, pyrBaseY, 0],
    [0, pyrBaseY + L.sailH * 0.54, 0],
    [0, pyrBaseY + L.sailH, 0]
  ];
  const diamondPts = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  const pyrStations = [
    { t: 0.0,  profile: diamondPts, scaleX: L.sailHalfW, scaleY: L.sailHalfL },
    { t: 0.54, profile: diamondPts, scaleX: L.sailHalfW * 0.45, scaleY: L.sailHalfL * 0.48 },
    { t: 1.0,  profile: diamondPts, scaleX: 0.008 * S, scaleY: 0.015 * S }
  ];
  const pyrGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(pyrPath, pyrStations, {
    tubularSeg: 6,
    normalHint: [1, 0, 0]
  })), 0.16);
  const pyrMesh = markNamedPart(makeMesh('boat_cabin_pyramid', pyrGeo, matPaper));
  animGroup.add(pyrMesh);
  pyrGeo.dispose();

  // Center Fold Crease Ridges on Pyramid (Front & Rear)
  const creasePts = [
    [0, pyrBaseY + L.sailH * 0.08, L.sailHalfL * 0.90],
    [0, pyrBaseY + L.sailH * 0.52, L.sailHalfL * 0.46],
    [0, pyrBaseY + L.sailH * 0.96, 0.016 * S]
  ];
  const creaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(creasePts, [0.011 * S, 0.009 * S, 0.006 * S], 8, 6, {
    profile: 'd_trim'
  })), 0.14);
  const creaseF = makeMesh('boat_cabin_crease_f', creaseGeo, matLining);
  animGroup.add(creaseF);
  const creaseB = makeMesh('boat_cabin_crease_b', creaseGeo, matLining);
  creaseB.rotation.y = Math.PI;
  animGroup.add(creaseB);
  creaseGeo.dispose();

  // Inner Folded Gusset Wings Flanking the Pyramid
  const gussetPts = [
    [0, 0],
    [L.sailHalfL * 0.62, 0.012 * S],
    [L.sailHalfL * 0.18, L.sailH * 0.46],
    [-L.sailHalfL * 0.62, 0.012 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(gussetPts, 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  })), 0.12);
  for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
    const gusset = makeMesh(`boat_cabin_gusset_${tag}`, gussetGeo, matLining);
    gusset.position.set(sgn * L.sailHalfW * 0.72, pyrBaseY + 0.018 * S, 0);
    gusset.rotation.z = sgn * 0.34;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // Warm Floating-Lantern Emissive Core (Tucked in Lower Pyramid Seam)
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('boat_lantern_core', coreGeo, matGlow, false));
  coreMesh.position.set(0, pyrBaseY + L.sailH * 0.24, L.sailHalfL * 0.76);
  coreMesh.scale.set(1.1, 0.85, 0.65);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // 5. Asymmetric Craft Storytelling Hardware: Brass Paperclip & Folded Note Tag
  const clipPts = [
    [-L.hullW * 0.48, L.boatBaseY + L.hullH * 0.56, -L.hullL * 0.14],
    [-L.hullW * 0.49, L.boatBaseY + L.hullH * 0.92, -L.hullL * 0.14],
    [-L.hullW * 0.45, L.boatBaseY + L.hullH * 0.95, -L.hullL * 0.10],
    [-L.hullW * 0.42, L.boatBaseY + L.hullH * 0.92, -L.hullL * 0.10],
    [-L.hullW * 0.41, L.boatBaseY + L.hullH * 0.62, -L.hullL * 0.10]
  ];
  const clipGeo = bakeConvexEdgeHighlight(makeTaperedTube(clipPts, 0.0075 * S, 16, 8));
  const clipMesh = markNamedPart(makeMesh('boat_gunwale_clip', clipGeo, matBrass));
  animGroup.add(clipMesh);
  clipGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.010 * S, 0.056 * S, 0.072 * S, 0.002 * S, 1, 2.2)), 0.12);
  const tagMesh = makeMesh('boat_clip_tag', tagGeo, matAccent);
  tagMesh.position.set(-L.hullW * 0.48 - 0.004 * S, L.boatBaseY + L.hullH * 0.68, -L.hullL * 0.12);
  tagMesh.rotation.set(0.08, 0.04, 0.16);
  animGroup.add(tagMesh);
  tagGeo.dispose();

  // Tiny Folded Origami Lucky Star in Aft Cockpit (Back-3/4 & Top-Down Polish)
  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rStar, 0)), 0.16);
  const aftStar = makeMesh('boat_aft_star', starGeo, matAccent);
  aftStar.position.set(0.042 * S, L.boatBaseY + L.floorY + L.rStar * 0.62, -L.hullL * 0.25);
  aftStar.rotation.set(0.35 + (rand() - 0.5) * 0.12, 0.6, 0.25);
  aftStar.scale.set(1.15, 0.62, 1.15);
  animGroup.add(aftStar);

  // 6. Optional Paper Pennant Mast & Forward Lucky Star
  if (hasPaperPennant) {
    const mastTopY = pyrBaseY + L.sailH + L.mastH;
    const mastPts = [
      [0, pyrBaseY + L.sailH * 0.62, 0],
      [0, pyrBaseY + L.sailH + L.mastH * 0.48, -0.005 * S],
      [0, mastTopY, -0.010 * S]
    ];
    const mastGeo = makeTaperedTube(mastPts, [L.rMast * 1.15, L.rMast * 0.9, L.rMast * 0.65], 10, 8);
    const mastMesh = markNamedPart(makeMesh('boat_pennant_mast', mastGeo, matBamboo));
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 10, 8);
    const beadMesh = makeMesh('boat_mast_finial', beadGeo, matBrass);
    beadMesh.position.set(0, mastTopY + L.rBead * 0.45, -0.010 * S);
    animGroup.add(beadMesh);
    beadGeo.dispose();

    const flagPts = [
      [0, 0.044 * S],
      [-0.175 * S, 0.022 * S],
      [-0.132 * S, 0],
      [-0.175 * S, -0.022 * S],
      [0, -0.044 * S]
    ];
    const flagGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(flagPts, 0.010 * S, 0.0025 * S, {
      axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
    })), 0.14);
    const flagMesh = markNamedPart(makeMesh('boat_paper_pennant', flagGeo, matAccent));
    flagMesh.position.set(0, mastTopY - 0.056 * S, -0.010 * S);
    flagMesh.rotation.y = 0.22;
    animGroup.add(flagMesh);
    flagGeo.dispose();

    const fwdStar = makeMesh('boat_fwd_star', starGeo, matGlow, false);
    fwdStar.position.set(-0.036 * S, L.boatBaseY + L.floorY + L.rStar * 0.56, L.hullL * 0.24);
    fwdStar.rotation.set(0.28, -0.5, 0.32);
    fwdStar.scale.set(0.92, 0.55, 0.92);
    animGroup.add(fwdStar);
  }
  starGeo.dispose();

  // 7. Optional Stylized Pond Water Ripple & Lily Pad Base
  if (hasWaterRippleBase) {
    const waterProfile = [
      [0, 0],
      [L.rWater * 0.94, 0],
      [L.rWater, L.waterH * 0.45],
      [L.rWater * 0.95, L.waterH],
      [0, L.waterH]
    ];
    const waterGeo = makeLatheProfile(waterProfile, 28, [0.84, 1.0, 1.12]);
    const waterMesh = markNamedPart(makeMesh('boat_water_disc', waterGeo, matWater, false));
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const innerRippleGeo = new THREE.TorusGeometry(L.rWater * 0.72, 0.008 * S, 8, 28);
    const innerRipple = makeMesh('boat_ripple_inner', innerRippleGeo, matWater, false);
    innerRipple.rotation.x = Math.PI / 2;
    innerRipple.scale.set(0.76, 1.14, 0.55);
    innerRipple.position.set(0, L.waterH + 0.002 * S, 0);
    animGroup.add(innerRipple);
    innerRippleGeo.dispose();

    const outerRippleGeo = new THREE.TorusGeometry(L.rWater * 0.93, 0.009 * S, 8, 32);
    const outerRipple = makeMesh('boat_ripple_outer', outerRippleGeo, matWater, false);
    outerRipple.rotation.x = Math.PI / 2;
    outerRipple.scale.set(0.82, 1.12, 0.55);
    outerRipple.position.set(0, L.waterH + 0.003 * S, 0);
    animGroup.add(outerRipple);
    outerRippleGeo.dispose();

    // Asymmetric Floating Lily Pad & Origami Lotus Bud
    const lilyPts = [];
    for (let i = 0; i < 12; i++) {
      const a = 0.35 + (i / 11) * (Math.PI * 2 - 0.7);
      lilyPts.push([Math.cos(a) * L.rLily, Math.sin(a) * L.rLily]);
    }
    lilyPts.push([0, 0]);
    const lilyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lilyPts, 0.014 * S, 0.004 * S, {
      axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
    }), 0.10);
    const lilyMesh = markNamedPart(makeMesh('boat_lily_pad', lilyGeo, matLily));
    lilyMesh.position.set(-L.hullW * 0.66, L.waterH + 0.004 * S, -L.hullL * 0.28);
    lilyMesh.rotation.y = 0.65;
    animGroup.add(lilyMesh);
    lilyGeo.dispose();

    const budGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)), 0.14);
    const budMesh = makeMesh('boat_lotus_bud', budGeo, matAccent);
    budMesh.position.set(-L.hullW * 0.66, L.waterH + 0.036 * S, -L.hullL * 0.28);
    budMesh.scale.set(1.0, 1.25, 1.0);
    animGroup.add(budMesh);
    budGeo.dispose();

    const dropGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const dropMesh = makeMesh('boat_water_dewdrop', dropGeo, matWater, false);
    dropMesh.position.set(-L.hullW * 0.60, L.waterH + 0.020 * S, -L.hullL * 0.22);
    dropMesh.scale.set(1.1, 0.65, 1.1);
    animGroup.add(dropMesh);
    dropGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.boatBaseY + L.floorY + 0.02 * S, L.hullL * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, pyrBaseY + L.sailH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_origami_boat',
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