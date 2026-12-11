// Asset: hanging_macrame_planter | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-artisan hanging macrame planter with ceiling hook, sway rig,
// diamond rope cradle, glazed ceramic pot, lush pothos crown, vines, and night fairy lights.

export const meta = {
  id: 'hanging_macrame_planter',
  name: 'Hanging Macrame Planter',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'botanical_decor', 'customizable_colorway', 'ambient_lighting'],
  sceneTags: ['interior', 'macrame', 'planter', 'hanging', 'boho', 'plant', 'cozy', 'decor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ceiling anchor point for mounting to beams, hooks, or pergola rails',
    interior_socket: 'Center of the potting soil bed for miniature figurines, crystals, or mushrooms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_cream',
      options: ['terracotta_cream', 'sage_ceramic', 'indigo_boho']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dropHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    cordCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasTrailingVines: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Terracotta Boho Planter',
      values: { colorway: 'terracotta_cream', accentColor: '', dropHeight: 1.12, cordCount: 4, hasTrailingVines: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Succulent',
      values: { colorway: 'sage_ceramic', accentColor: '', dropHeight: 0.85, cordCount: 3, hasTrailingVines: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Indigo Trailing Basket',
      values: { colorway: 'indigo_boho', accentColor: '', dropHeight: 1.45, cordCount: 6, hasTrailingVines: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fairy-Lit Evening Planter',
      values: { colorway: 'terracotta_cream', accentColor: '#FF9E2C', dropHeight: 1.18, cordCount: 4, hasTrailingVines: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Five-Cord Minimalist Ceramic',
      values: { colorway: 'sage_ceramic', accentColor: '#00E5FF', dropHeight: 1.05, cordCount: 5, hasTrailingVines: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rattan_accent_armchair',
    'midcentury_wooden_sideboard',
    'woven_jute_floor_rug',
    'ceramic_table_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_cream', 'sage_ceramic', 'indigo_boho'], 'terracotta_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dropHeight = clamp(options.dropHeight, 0.85, 1.45, 1.12);
  const cordCount = clampInt(options.cordCount, 3, 6, 4);
  const hasTrailingVines = options.hasTrailingVines !== undefined ? Boolean(options.hasTrailingVines) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, dropHeight, cordCount, hasTrailingVines, nightMode, scale: S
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
    terracotta_cream: {
      pot: '#C86D4B', potRim: '#F2E5D5', cord: '#F1E6D2', wood: '#8B5A32',
      brass: '#D4A24C', soil: '#463325', leaf: '#3B8C5A', leafLight: '#68B663', glow: '#FF9E2C'
    },
    sage_ceramic: {
      pot: '#7FA08A', potRim: '#E9E2D2', cord: '#E8DFCE', wood: '#A47548',
      brass: '#C9A85B', soil: '#3E2E22', leaf: '#2E6F40', leafLight: '#56A846', glow: '#FFF0A8'
    },
    indigo_boho: {
      pot: '#344B73', potRim: '#DFC7A0', cord: '#EDE4D3', wood: '#6E4726',
      brass: '#D9A74A', soil: '#3B2B20', leaf: '#337B54', leafLight: '#62B068', glow: '#FFB84D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_cream;
  const glowHex = resolveHex(accentColor, pal.glow);

  const dropH = dropHeight * S;
  const tasselH = 0.22 * S;
  const botWrapH = 0.048 * S;
  const potH = 0.22 * S;
  const rPotBot = 0.088 * S;
  const rPotBelly = 0.148 * S;
  const rPotTop = 0.132 * S;
  const rRing = 0.036 * S;
  const rCord = 0.0085 * S;
  const rBead = 0.019 * S;

  const potBotY = tasselH + botWrapH;
  const potMidY = potBotY + potH * 0.52;
  const potTopY = potBotY + potH;
  const soilY = potTopY - 0.022 * S;
  const ringY = dropH - 0.095 * S;
  const ceilingY = dropH;
  const topWrapY = ringY - rRing - 0.024 * S;
  const upperKnotY = potTopY + (topWrapY - potTopY) * 0.56;
  const diamondUpY = potTopY + (upperKnotY - potTopY) * 0.42;

  const L = strictLayout({
    S, dropH, tasselH, botWrapH, potH,
    rPotBot, rPotBelly, rPotTop, rRing, rCord, rBead,
    potBotY, potMidY, potTopY, soilY, ringY, ceilingY,
    topWrapY, upperKnotY, diamondUpY, cordCount
  });

  const matPot = makeMat('mat_planter_pot', 'primary_surface', {
    color: pal.pot, roughness: 0.46, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matPotRim = makeMat('mat_planter_pot_rim', 'secondary_trim', {
    color: pal.potRim, roughness: 0.34, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.28
  });
  const matCord = makeMat('mat_macrame_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.88, metalness: 0.0, microKind: 'woven_basket', normalScale: 0.55
  });
  const matWood = makeMat('mat_macrame_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_planter_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSoil = makeMat('mat_planter_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone'
  });
  const matLeaf = makeMat('mat_planter_leaf', 'organic_skin', {
    color: pal.leaf, roughness: 0.42, metalness: 0.02, aoMode: 'warm'
  });
  const matLeafLight = makeMat('mat_planter_leaf_light', 'organic_skin', {
    color: pal.leafLight, roughness: 0.38, metalness: 0.02, aoMode: 'warm'
  });
  const matFairyGlow = makeMat('mat_fairy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_planter_pot) matByName.mat_planter_pot.color.set(p.pot);
    if (matByName.mat_planter_pot_rim) matByName.mat_planter_pot_rim.color.set(p.potRim);
    if (matByName.mat_macrame_cord) matByName.mat_macrame_cord.color.set(p.cord);
    if (matByName.mat_macrame_wood) matByName.mat_macrame_wood.color.set(p.wood);
    if (matByName.mat_planter_brass) matByName.mat_planter_brass.color.set(p.brass);
    if (matByName.mat_planter_leaf) matByName.mat_planter_leaf.color.set(p.leaf);
    if (matByName.mat_planter_leaf_light) matByName.mat_planter_leaf_light.color.set(p.leafLight);
    if (matByName.mat_fairy_glow) {
      matByName.mat_fairy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fairy_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_fairy_glow, gHex, 1.55);
    }
  });

  // ---- 1. Ceiling Rosette & Brass Swivel Hook (Static on animGroup) ----
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, -0.010 * S],
    [0.036 * S, -0.020 * S], [0.022 * S, -0.024 * S], [0, -0.024 * S]
  ], lodSeg(16, 10));
  const rosetteMesh = markNamedPart(makeMesh('ceiling_rosette', rosetteGeo, matWood));
  rosetteMesh.position.set(0, L.ceilingY, 0);
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.015 * S, -0.014 * S], [0.008 * S, -0.022 * S], [0, -0.022 * S]
  ], lodSeg(12, 8)));
  const collarMesh = makeMesh('ceiling_brass_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.ceilingY - 0.020 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const hookPts = [
    [0, L.ceilingY - 0.034 * S, 0],
    [0, L.ringY + L.rRing + 0.022 * S, 0],
    [0, L.ringY + L.rRing + 0.006 * S, 0.014 * S],
    [0, L.ringY + L.rRing - 0.012 * S, 0.016 * S],
    [0, L.ringY + L.rRing - 0.018 * S, 0.0],
    [0, L.ringY + L.rRing - 0.010 * S, -0.014 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.0055 * S, lodSeg(14, 8), lodSeg(8, 6));
  const hookMesh = markNamedPart(makeMesh('ceiling_brass_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // ---- 2. Pendulum Sway Pivot at Wooden Suspension Ring ----
  const swayPivot = markNamedPart(mountPivotAtLocal('sway_pivot', animGroup, [0, L.ringY, 0], {
    role: 'pendulum_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-14, 14], z: [-14, 14] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.42 }
  }));

  const toLocalY = (yWorld) => yWorld - L.ringY;

  const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0095 * S, lodSeg(10, 6), lodSeg(20, 12));
  const ringMesh = markNamedPart(makeMesh('macrame_top_ring', ringGeo, matWood));
  swayPivot.add(ringMesh);
  ringGeo.dispose();

  const topWrapGeo = makeLatheProfile([
    [0, 0.018 * S], [0.016 * S, 0.018 * S], [0.020 * S, 0.010 * S],
    [0.017 * S, 0.002 * S], [0.020 * S, -0.006 * S], [0.017 * S, -0.014 * S],
    [0.019 * S, -0.022 * S], [0.014 * S, -0.030 * S], [0, -0.030 * S]
  ], lodSeg(14, 8));
  const topWrapMesh = markNamedPart(makeMesh('macrame_top_wrap', topWrapGeo, matCord));
  topWrapMesh.position.set(0, toLocalY(L.topWrapY), 0);
  swayPivot.add(topWrapMesh);
  topWrapGeo.dispose();

  // ---- 3. Sculpted Ceramic Planter Pot & Boho Decal ----
  const potProfile = [
    [0, 0],
    [L.rPotBot, 0],
    [L.rPotBot * 1.12, L.potH * 0.12],
    [L.rPotBelly * 0.94, L.potH * 0.30],
    [L.rPotBelly, L.potH * 0.56],
    [L.rPotBelly * 0.96, L.potH * 0.78],
    [L.rPotTop * 0.98, L.potH * 0.90],
    [L.rPotTop * 1.05, L.potH * 0.96],
    [L.rPotTop * 0.98, L.potH],
    [L.rPotTop * 0.86, L.potH * 0.97],
    [L.rPotTop * 0.80, L.potH * 0.74],
    [0, L.potH * 0.72]
  ];
  const potGeo = makeLatheProfile(potProfile, lodSeg(22, 14));
  const potMesh = markNamedPart(makeMesh('planter_pot_body', potGeo, matPot));
  potMesh.position.set(0, toLocalY(L.potBotY), 0);
  swayPivot.add(potMesh);
  potGeo.dispose();

  const dipBandGeo = makeLatheProfile([
    [0, 0.010 * S],
    [L.rPotBot * 1.06 + 0.007 * S, 0.010 * S],
    [L.rPotBot * 1.15 + 0.007 * S, L.potH * 0.14],
    [L.rPotBelly * 0.94 + 0.007 * S, L.potH * 0.32],
    [L.rPotBelly * 0.90, L.potH * 0.34],
    [0, L.potH * 0.34]
  ], lodSeg(20, 12));
  const dipBandMesh = markNamedPart(makeMesh('planter_pot_dipped_band', dipBandGeo, matPotRim));
  dipBandMesh.position.set(0, toLocalY(L.potBotY), 0);
  swayPivot.add(dipBandMesh);
  dipBandGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rPotTop * 1.02, 0.0075 * S, lodSeg(8, 6), lodSeg(20, 12));
  const rimBandMesh = makeMesh('planter_pot_rim_bead', rimBandGeo, matPotRim);
  rimBandMesh.rotation.x = Math.PI / 2;
  rimBandMesh.position.set(0, toLocalY(L.potTopY - 0.012 * S), 0);
  swayPivot.add(rimBandMesh);
  rimBandGeo.dispose();

  const matPotDecal = makeCanvasDecal('mat_planter_boho_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(14, h * 0.5);
    ctx2d.lineTo(w * 0.25, h * 0.22);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.lineTo(w * 0.75, h * 0.22);
    ctx2d.lineTo(w - 14, h * 0.5);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    for (const cx of [w * 0.25, w * 0.5, w * 0.75]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, h * 0.5, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 256, height: 96, roughness: 0.40, metalness: 0.08 });
  mountSurfaceDecal('planter_front_motif', potMesh, matPotDecal, [0.14 * S, 0.055 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: swayPivot
  });

  // ---- 4. Macrame Rope Cradle, Diamond Lattice & Turned Wood Beads ----
  const beadGeo = makeLatheProfile([
    [0, -L.rBead * 1.15],
    [L.rBead * 0.55, -L.rBead * 1.0],
    [L.rBead, 0],
    [L.rBead * 0.55, L.rBead * 1.0],
    [0, L.rBead * 1.15]
  ], lodSeg(12, 8));
  const crimpGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rCord * 1.35, 0.0038 * S, 6, 10));
  const knotGeo = makeSmoothBlob(L.rCord * 1.65, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.1, scaleY: 0.85, scaleZ: 1.1, seed: 11 });

  const yTopW = toLocalY(L.topWrapY - 0.022 * S);
  const yUpK = toLocalY(L.upperKnotY);
  const yDiaUp = toLocalY(L.diamondUpY);
  const yPotTopL = toLocalY(L.potTopY - 0.008 * S);
  const yPotMidL = toLocalY(L.potMidY);
  const yPotBotL = toLocalY(L.potBotY + 0.012 * S);
  const yBotW = toLocalY(L.potBotY - L.botWrapH * 0.35);

  const rUpK = L.rPotTop * 0.62;
  const rDiaUp = L.rPotTop * 1.06;
  const rCradleRim = L.rPotTop * 1.10;
  const rCradleBelly = L.rPotBelly + 0.012 * S;
  const rCradleBot = L.rPotBot + 0.012 * S;

  for (let i = 0; i < L.cordCount; i++) {
    const ang = (i / L.cordCount) * Math.PI * 2 + Math.PI / L.cordCount;
    const angNext = ((i + 1) / L.cordCount) * Math.PI * 2 + Math.PI / L.cordCount;
    const angMid = ang + Math.PI / L.cordCount;

    const cA = Math.cos(ang), sA = Math.sin(ang);
    const cN = Math.cos(angNext), sN = Math.sin(angNext);
    const cM = Math.cos(angMid), sM = Math.sin(angMid);

    const mainPts = [
      [cA * 0.014 * S, yTopW, sA * 0.014 * S],
      [cA * rUpK, yUpK, sA * rUpK],
      [cA * rCradleRim, yPotTopL, sA * rCradleRim],
      [cA * rCradleBelly, yPotMidL, sA * rCradleBelly],
      [cA * rCradleBot, yPotBotL, sA * rCradleBot],
      [cA * 0.014 * S, yBotW, sA * 0.014 * S]
    ];
    const cordGeo = makeTaperedTube(mainPts, L.rCord, lodSeg(16, 10), lodSeg(6, 5));
    const cordMesh = makeMesh(`macrame_cord_main_${i + 1}`, cordGeo, matCord);
    swayPivot.add(cordMesh);
    cordGeo.dispose();

    const beadMesh = makeMesh(`macrame_bead_${i + 1}`, beadGeo, matWood);
    beadMesh.position.set(cA * rUpK, yUpK, sA * rUpK);
    const tiltRad = Math.atan2(rCradleRim - 0.014 * S, yTopW - yPotTopL) * 0.75;
    beadMesh.rotation.set(sA * tiltRad, 0, -cA * tiltRad);
    swayPivot.add(beadMesh);

    const crimpMesh = makeMesh(`macrame_crimp_${i + 1}`, crimpGeo, matBrass);
    crimpMesh.position.set(cA * rUpK * 0.90, yUpK + L.rBead * 1.25, sA * rUpK * 0.90);
    crimpMesh.rotation.x = Math.PI / 2;
    swayPivot.add(crimpMesh);

    // Diamond lattice cross-strands framing the ceramic pot
    const pUpA = [cA * rUpK, yUpK - L.rBead * 1.05, sA * rUpK];
    const pUpN = [cN * rUpK, yUpK - L.rBead * 1.05, sN * rUpK];
    const pDiaM = [cM * rDiaUp, yDiaUp, sM * rDiaUp];
    const pMidA = [cA * rCradleBelly, yPotMidL, sA * rCradleBelly];
    const pMidN = [cN * rCradleBelly, yPotMidL, sN * rCradleBelly];

    const diaGeo1 = makeTaperedTube([pUpA, pDiaM, pMidN], L.rCord * 0.76, lodSeg(10, 6), 5);
    const diaGeo2 = makeTaperedTube([pUpN, pDiaM, pMidA], L.rCord * 0.76, lodSeg(10, 6), 5);
    swayPivot.add(
      makeMesh(`macrame_lattice_a_${i + 1}`, diaGeo1, matCord),
      makeMesh(`macrame_lattice_b_${i + 1}`, diaGeo2, matCord)
    );
    diaGeo1.dispose();
    diaGeo2.dispose();

    const knotMesh = makeMesh(`macrame_diamond_knot_${i + 1}`, knotGeo, matCord);
    knotMesh.position.set(pDiaM[0], pDiaM[1], pDiaM[2]);
    swayPivot.add(knotMesh);
  }
  beadGeo.dispose();
  crimpGeo.dispose();
  knotGeo.dispose();

  // ---- 5. Bottom Gathering Knot & Sculpted Tassel ----
  const botWrapGeo = makeLatheProfile([
    [0, L.botWrapH * 0.65], [0.024 * S, L.botWrapH * 0.65],
    [0.027 * S, L.botWrapH * 0.28], [0.022 * S, 0],
    [0.026 * S, -L.botWrapH * 0.28], [0.020 * S, -L.botWrapH * 0.55],
    [0, -L.botWrapH * 0.55]
  ], lodSeg(14, 8));
  const botWrapMesh = markNamedPart(makeMesh('macrame_bottom_wrap', botWrapGeo, matCord));
  botWrapMesh.position.set(0, toLocalY(L.potBotY - L.botWrapH * 0.45), 0);
  swayPivot.add(botWrapMesh);
  botWrapGeo.dispose();

  const heroBeadGeo = makeLatheProfile([
    [0, -0.026 * S], [0.016 * S, -0.022 * S], [0.026 * S, 0],
    [0.016 * S, 0.022 * S], [0, 0.026 * S]
  ], lodSeg(14, 8));
  const heroBeadMesh = markNamedPart(makeMesh('macrame_hero_bead', heroBeadGeo, matWood));
  heroBeadMesh.position.set(0, toLocalY(L.tasselH - 0.018 * S), 0);
  swayPivot.add(heroBeadMesh);
  heroBeadGeo.dispose();

  const tasselCoreGeo = makeLatheProfile([
    [0, 0.008 * S],
    [0.036 * S, 0.014 * S],
    [0.044 * S, L.tasselH * 0.36],
    [0.032 * S, L.tasselH * 0.72],
    [0.018 * S, L.tasselH * 0.90],
    [0, L.tasselH * 0.90]
  ], lodSeg(14, 8));
  const tasselCoreMesh = markNamedPart(makeMesh('macrame_tassel_core', tasselCoreGeo, matCord));
  tasselCoreMesh.position.set(0, toLocalY(0), 0);
  swayPivot.add(tasselCoreMesh);
  tasselCoreGeo.dispose();

  const lockCount = 6;
  for (let t = 0; t < lockCount; t++) {
    const tAng = (t / lockCount) * Math.PI * 2 + (rand() - 0.5) * 0.18;
    const cT = Math.cos(tAng), sT = Math.sin(tAng);
    const flare = (0.038 + rand() * 0.014) * S;
    const lockPts = [
      [cT * 0.014 * S, toLocalY(L.tasselH * 0.86), sT * 0.014 * S],
      [cT * (flare * 0.85), toLocalY(L.tasselH * 0.45), sT * (flare * 0.85)],
      [cT * flare, toLocalY(0.004 * S), sT * flare]
    ];
    const lockGeo = makeTaperedTube(lockPts, [0.011 * S, 0.010 * S, 0.005 * S], 8, 5);
    swayPivot.add(makeMesh(`macrame_tassel_lock_${t + 1}`, lockGeo, matCord));
    lockGeo.dispose();
  }

  // ---- 6. Potting Soil, River Pebbles & Lush Botanical Crown ----
  const soilGeo = makeSmoothBlob(L.rPotTop * 0.84, {
    wSeg: lodSeg(14, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 3.2,
    scaleX: 1.0, scaleY: 0.28, scaleZ: 1.0, seed: 5
  });
  const soilMesh = markNamedPart(makeMesh('planter_soil_mound', soilGeo, matSoil));
  soilMesh.position.set(0, toLocalY(L.soilY), 0);
  swayPivot.add(soilMesh);
  soilGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.016 * S, 0)));
  for (const [pi, px, pz, ps] of [[1, 0.045, 0.032, 1.0], [2, -0.052, 0.025, 0.85], [3, 0.015, -0.054, 0.92]]) {
    const peb = makeMesh(`planter_pebble_${pi}`, pebbleGeo, matPotRim);
    peb.position.set(px * S, toLocalY(L.soilY + 0.016 * S), pz * S);
    peb.scale.set(ps * 1.15, ps * 0.65, ps);
    peb.rotation.set(0.2 * pi, 0.9 * pi, 0.15 * pi);
    swayPivot.add(peb);
  }
  pebbleGeo.dispose();

  // Heart-shaped sculpted pothos leaf blade (axis: 'y', extends along +Z)
  const leafShape = [
    [0, 0],
    [0.026 * S, 0.014 * S],
    [0.038 * S, 0.042 * S],
    [0.024 * S, 0.074 * S],
    [0, 0.095 * S],
    [-0.024 * S, 0.074 * S],
    [-0.038 * S, 0.042 * S],
    [-0.026 * S, 0.014 * S]
  ];
  const leafGeo = makeBeveledExtrude(leafShape, 0.0055 * S, 0.0018 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  });

  const crownSpecs = [
    { ang: 0.15, rOut: 0.088, hLift: 0.115, pitch: 0.42, sc: 1.12, light: false },
    { ang: 0.82, rOut: 0.095, hLift: 0.092, pitch: 0.55, sc: 1.02, light: true },
    { ang: 1.48, rOut: 0.082, hLift: 0.135, pitch: 0.34, sc: 1.16, light: false },
    { ang: 2.18, rOut: 0.092, hLift: 0.088, pitch: 0.58, sc: 0.96, light: false },
    { ang: 2.85, rOut: 0.086, hLift: 0.110, pitch: 0.44, sc: 1.06, light: true },
    { ang: 3.55, rOut: 0.096, hLift: 0.082, pitch: 0.60, sc: 1.00, light: false },
    { ang: 4.25, rOut: 0.084, hLift: 0.125, pitch: 0.38, sc: 1.10, light: false },
    { ang: 4.98, rOut: 0.090, hLift: 0.096, pitch: 0.50, sc: 0.98, light: true },
    { ang: 5.65, rOut: 0.078, hLift: 0.145, pitch: 0.28, sc: 1.04, light: true },
    { ang: 0.45, rOut: 0.042, hLift: 0.168, pitch: 0.18, sc: 0.88, light: true }
  ];

  const ySoilL = toLocalY(L.soilY);
  for (let li = 0; li < crownSpecs.length; li++) {
    const sp = crownSpecs[li];
    const cL = Math.cos(sp.ang), sL = Math.sin(sp.ang);
    const stemPts = [
      [cL * 0.012 * S, ySoilL - 0.006 * S, sL * 0.012 * S],
      [cL * (sp.rOut * 0.52 * S), ySoilL + sp.hLift * 0.72 * S, sL * (sp.rOut * 0.52 * S)],
      [cL * (sp.rOut * S), ySoilL + sp.hLift * S, sL * (sp.rOut * S)]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0052 * S, 0.0040 * S, 0.0030 * S], 6, 5);
    swayPivot.add(makeMesh(`foliage_stem_${li + 1}`, stemGeo, matLeaf));
    stemGeo.dispose();

    const leafMesh = makeMesh(`foliage_leaf_${li + 1}`, leafGeo, sp.light ? matLeafLight : matLeaf);
    leafMesh.position.set(stemPts[2][0], stemPts[2][1], stemPts[2][2]);
    leafMesh.rotation.order = 'YXZ';
    leafMesh.rotation.set(sp.pitch, Math.atan2(cL, sL), (rand() - 0.5) * 0.22);
    leafMesh.scale.setScalar(sp.sc);
    swayPivot.add(leafMesh);
  }

  // ---- 7. Optional Cascading Trailing Vines ----
  if (hasTrailingVines) {
    const vineSpecs = [
      { ang: 0.52, drop: 0.30, swayX: 0.022 },
      { ang: 2.05, drop: 0.24, swayX: -0.018 },
      { ang: 3.68, drop: 0.34, swayX: 0.025 },
      { ang: 5.15, drop: 0.21, swayX: -0.016 }
    ];
    for (let vi = 0; vi < vineSpecs.length; vi++) {
      const vs = vineSpecs[vi];
      const cV = Math.cos(vs.ang), sV = Math.sin(vs.ang);
      const rRimOut = L.rPotTop * 1.06;
      const rDrape = L.rPotBelly + 0.032 * S;
      const vPts = [
        [cV * 0.045 * S, ySoilL + 0.008 * S, sV * 0.045 * S],
        [cV * rRimOut, toLocalY(L.potTopY + 0.018 * S), sV * rRimOut],
        [cV * rDrape + vs.swayX * 0.4 * S, toLocalY(L.potMidY), sV * rDrape],
        [cV * (rDrape + 0.012 * S) + vs.swayX * S, toLocalY(L.potTopY - vs.drop * 0.68 * S), sV * (rDrape + 0.012 * S)],
        [cV * (rDrape - 0.008 * S) + vs.swayX * 0.6 * S, toLocalY(L.potTopY - vs.drop * S), sV * (rDrape - 0.008 * S)]
      ];
      const vineGeo = makeTaperedTube(vPts, [0.0044 * S, 0.0038 * S, 0.0032 * S, 0.0026 * S, 0.0020 * S], 12, 5);
      swayPivot.add(makeMesh(`trailing_vine_stem_${vi + 1}`, vineGeo, matLeaf));
      vineGeo.dispose();

      for (let vl = 2; vl < vPts.length; vl++) {
        const pt = vPts[vl];
        const vLeaf = makeMesh(`trailing_vine_leaf_${vi + 1}_${vl - 1}`, leafGeo, vl === vPts.length - 1 ? matLeafLight : matLeaf);
        vLeaf.position.set(pt[0], pt[1], pt[2]);
        vLeaf.rotation.order = 'YXZ';
        vLeaf.rotation.set(0.95 + (vl - 2) * 0.16, Math.atan2(cV, sV) + (vl % 2 === 0 ? 0.35 : -0.35), 0.12);
        vLeaf.scale.setScalar(0.62 - (vl - 2) * 0.08);
        swayPivot.add(vLeaf);
      }
    }
  }
  leafGeo.dispose();

  // ---- 8. Localized Warm Fairy-Light Micro-Bulbs (Night Accent <= 5% Surface) ----
  const bulbGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const bulbCount = 6;
  const wirePts = [];
  for (let bi = 0; bi < bulbCount; bi++) {
    const bAng = (bi / bulbCount) * Math.PI * 2 + 0.35;
    const rB = L.rPotTop * 0.94;
    const by = toLocalY(L.potTopY + (0.020 + (bi % 2) * 0.018) * S);
    const bx = Math.cos(bAng) * rB;
    const bz = Math.sin(bAng) * rB;
    wirePts.push([bx, by, bz]);
    const bulb = makeMesh(`planter_fairy_bulb_${bi + 1}`, bulbGeo, matFairyGlow, false);
    bulb.position.set(bx, by, bz);
    swayPivot.add(bulb);
  }
  bulbGeo.dispose();

  const wireGeo = makeTaperedTube(wirePts, 0.0022 * S, lodSeg(18, 12), 4, { closed: true });
  swayPivot.add(makeMesh('planter_fairy_wire', wireGeo, matBrass, false));
  wireGeo.dispose();

  // ---- 9. Sockets & Analytical Collider ----
  addSocket('top_stack', animGroup, [0, L.ceilingY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', swayPivot, [0, toLocalY(L.soilY + 0.020 * S), 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_planter_main',
    type: 'capsule',
    parentNode: animGroup,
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