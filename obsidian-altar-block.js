// Asset: obsidian_altar_block | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'obsidian_altar_block',
  name: 'Obsidian Altar Block',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_focus', 'offering_pedestal', 'customizable_colorway'],
  sceneTags: ['dungeon', 'obsidian', 'altar', 'block', 'ritual', 'arcane', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed offering basin center for placing ritual tomes, chalices, or relics',
    interior_socket: 'Elevated arcane focus anchor above the offering basin for VFX or floating pickups',
    slot_1: 'Front-left corner pedestal socket for small ritual candles or status VFX',
    slot_2: 'Front-right corner pedestal socket for small ritual candles or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'void_obsidian',
      options: ['void_obsidian', 'crimson_basalt', 'gilded_cinder']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.80,
      max: 1.32,
      step: 0.04
    },
    hasCornerBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloatingCore: {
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
      label: 'Void Obsidian Altar',
      values: { colorway: 'void_obsidian', accentColor: '', altarWidth: 1.04, hasCornerBraziers: true, hasFloatingCore: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Basalt Slab',
      values: { colorway: 'crimson_basalt', accentColor: '', altarWidth: 0.80, hasCornerBraziers: false, hasFloatingCore: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Cinder Monolith',
      values: { colorway: 'gilded_cinder', accentColor: '', altarWidth: 1.28, hasCornerBraziers: true, hasFloatingCore: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Altar',
      values: { colorway: 'void_obsidian', accentColor: '#00E5FF', altarWidth: 1.04, hasCornerBraziers: true, hasFloatingCore: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Brazier Offering Block',
      values: { colorway: 'crimson_basalt', accentColor: '#FF9E2C', altarWidth: 1.16, hasCornerBraziers: true, hasFloatingCore: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'obsidian_ritual_brazier',
    'arcane_offering_chalice',
    'carved_rune_obelisk',
    'dungeon_ritual_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['void_obsidian', 'crimson_basalt', 'gilded_cinder'], 'void_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarWidth = clamp(options.altarWidth, 0.80, 1.32, 1.04);
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const hasFloatingCore = options.hasFloatingCore !== undefined ? Boolean(options.hasFloatingCore) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarWidth, hasCornerBraziers, hasFloatingCore, nightMode, scale: scaleVal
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
    void_obsidian:  { obsidian: '#252233', basalt: '#454857', iron: '#383E4A', brass: '#D4A24C', cloth: '#68264A', rune: '#A855FF' },
    crimson_basalt: { obsidian: '#2D2126', basalt: '#4E4145', iron: '#3B3438', brass: '#C98344', cloth: '#7A202E', rune: '#FF3B6B' },
    gilded_cinder:  { obsidian: '#28262C', basalt: '#4B4A52', iron: '#363A42', brass: '#E2B44A', cloth: '#3E2D5C', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.void_obsidian;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthW = (altarWidth + 0.24) * S;
  const plinthD = (altarWidth * 0.84 + 0.24) * S;
  const plinthLowH = 0.085 * S;
  const plinthHighW = (altarWidth + 0.11) * S;
  const plinthHighD = (altarWidth * 0.84 + 0.11) * S;
  const plinthHighH = 0.075 * S;
  const plinthTopY = plinthLowH + plinthHighH - 0.008 * S;

  const blockW = altarWidth * S;
  const blockD = altarWidth * 0.82 * S;
  const blockH = 0.64 * S;
  const blockCenterY = plinthTopY + blockH * 0.5 - 0.010 * S;
  const blockTopY = plinthTopY + blockH - 0.010 * S;

  const slabW = blockW + 0.14 * S;
  const slabD = blockD + 0.14 * S;
  const slabH = 0.145 * S;
  const slabRecessD = slabH * 0.56;
  const slabCenterY = blockTopY + slabH * 0.5 - 0.012 * S;
  const slabTopY = blockTopY + slabH - 0.012 * S;
  const basinFloorY = slabTopY - slabRecessD;

  const cornerX = blockW * 0.5 + 0.018 * S;
  const cornerZ = blockD * 0.5 + 0.018 * S;
  const coreY = slabTopY + 0.28 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthLowH, plinthHighW, plinthHighD, plinthHighH, plinthTopY,
    blockW, blockD, blockH, blockCenterY, blockTopY,
    slabW, slabD, slabH, slabRecessD, slabCenterY, slabTopY, basinFloorY,
    cornerX, cornerZ, coreY
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matObsidian = makeMat('mat_altar_obsidian', 'stone_mineral', {
    color: pal.obsidian, roughness: 0.42, metalness: 0.14,
    microKind: 'stone', weathering: 'subtle', clearcoat: 0.25, clearcoatRoughness: 0.35
  });
  const matBasalt = makeMat('mat_altar_basalt', 'stone_mineral', {
    color: pal.basalt, roughness: 0.86, metalness: 0.02,
    microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_altar_velvet', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_altar_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  registerMaterialEffect(matRune, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

  const matBasinDecal = makeCanvasDecal('mat_altar_basin_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
      const rOuter = w * 0.38;
      const x = cx + Math.cos(a) * rOuter;
      const y = cy + Math.sin(a) * rOuter;
      if (i === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256, clipCircle: true, roughness: 0.22, metalness: 0.25,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  const matPlinthDecal = makeCanvasDecal('mat_altar_plinth_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2736';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 5; i++) {
      const x = 34 + i * 47;
      ctx2d.beginPath();
      ctx2d.moveTo(x, 22);
      ctx2d.lineTo(x + 12, h * 0.5);
      ctx2d.lineTo(x, h - 22);
      ctx2d.lineTo(x - 12, h * 0.5);
      ctx2d.closePath();
      ctx2d.stroke();
    }
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.void_obsidian;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_altar_obsidian) matByName.mat_altar_obsidian.color.set(p.obsidian);
    if (matByName.mat_altar_basalt) matByName.mat_altar_basalt.color.set(p.basalt);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_altar_velvet) matByName.mat_altar_velvet.color.set(p.cloth);
    if (matByName.mat_altar_rune) {
      matByName.mat_altar_rune.color.set(rColor);
      setDayEmissive(matByName.mat_altar_rune, rColor, 0.28);
      setNightEmissive(matByName.mat_altar_rune, rColor, 1.55);
    }
    if (matByName.mat_altar_basin_decal) {
      setDayEmissive(matByName.mat_altar_basin_decal, rColor, 0.20);
      setNightEmissive(matByName.mat_altar_basin_decal, rColor, 1.20);
    }
  });

  // ---- Primary Massing: Stepped Basalt Plinth + Obsidian Monolith + Recessed Offering Slab ----
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthLowH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  }), 0.10);
  const plinthLow = markNamedPart(makeMesh('altar_plinth_low', plinthLowGeo, matBasalt));
  plinthLow.position.set(0, L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthHighGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthHighW, L.plinthHighH, L.plinthHighD, 0.020 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.97
  }), 0.12);
  const plinthHigh = markNamedPart(makeMesh('altar_plinth_high', plinthHighGeo, matBasalt));
  plinthHigh.position.set(0, L.plinthLowH + L.plinthHighH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthHigh);
  plinthHighGeo.dispose();

  const blockGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW, L.blockH, L.blockD, 0.028 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.04
  }), 0.14);
  const blockMesh = markNamedPart(makeMesh('altar_block_body', blockGeo, matObsidian));
  blockMesh.position.set(0, L.blockCenterY, 0);
  animGroup.add(blockMesh);
  blockGeo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.slabW, L.slabH, L.slabD, 0.095 * S, L.slabRecessD, 0.018 * S, {
    upAxis: '+y'
  }), 0.14);
  const slabMesh = markNamedPart(makeMesh('altar_top_slab', slabGeo, matObsidian));
  slabMesh.position.set(0, L.slabCenterY, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW + 0.024 * S, 0.032 * S, L.slabD + 0.024 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5
  }), 0.12);
  const trimBand = markNamedPart(makeMesh('altar_slab_trim_band', trimBandGeo, matIron));
  trimBand.position.set(0, L.slabCenterY - 0.018 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  // ---- Secondary Structure: 4 Corner Pillars, Collars, Rivets & Recessed 4-Side Rune Niches ----
  const pillarH = L.blockH + 0.036 * S;
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, pillarH, 0.115 * S, 0.018 * S, {
    segments: 2, smoothness: 2.4, taper: 1.03
  }), 0.14);
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.142 * S, 0.056 * S, 0.142 * S, 0.012 * S, {
    segments: 1, smoothness: 2.5
  }), 0.12);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.136 * S, 0.038 * S, 0.136 * S, 0.010 * S, {
    segments: 1, smoothness: 2.5
  }), 0.14);
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * L.cornerX;
      const pz = sz * L.cornerZ;

      const pillar = makeMesh(`altar_corner_pillar_${tag}`, pillarGeo, matObsidian);
      pillar.position.set(px, L.blockCenterY + 0.006 * S, pz);
      animGroup.add(pillar);

      const shoe = makeMesh(`altar_corner_shoe_${tag}`, shoeGeo, matIron);
      shoe.position.set(px, L.plinthTopY + 0.024 * S, pz);
      animGroup.add(shoe);

      const collar = makeMesh(`altar_corner_collar_${tag}`, collarGeo, matBrass);
      collar.position.set(px, L.blockTopY - 0.035 * S, pz);
      animGroup.add(collar);

      const rivet = makeMesh(`altar_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(px + sx * 0.045 * S, L.slabCenterY - 0.018 * S, pz + sz * 0.058 * S);
      animGroup.add(rivet);
    }
  }
  pillarGeo.dispose(); shoeGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  // 4-sided recessed architectural niches (Front +Z, Back -Z, Left +X, Right -X)
  const nicheFBW = L.blockW * 0.56;
  const nicheH = L.blockH * 0.64;
  const nicheThick = 0.048 * S;
  const nicheRecess = 0.022 * S;
  const nicheFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(nicheFBW, nicheH, nicheThick, 0.048 * S, nicheRecess, 0.010 * S, { upAxis: '+z' }), 0.12);
  const nicheBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(nicheFBW, nicheH, nicheThick, 0.048 * S, nicheRecess, 0.010 * S, { upAxis: '-z' }), 0.12);
  const nicheZOff = L.blockD * 0.5 + 0.016 * S;

  const nicheFront = markNamedPart(makeMesh('altar_niche_front', nicheFrontGeo, matBasalt));
  nicheFront.position.set(0, L.blockCenterY, nicheZOff);
  animGroup.add(nicheFront);
  nicheFrontGeo.dispose();

  const nicheBack = markNamedPart(makeMesh('altar_niche_back', nicheBackGeo, matBasalt));
  nicheBack.position.set(0, L.blockCenterY, -nicheZOff);
  animGroup.add(nicheBack);
  nicheBackGeo.dispose();

  const nicheSideD = L.blockD * 0.54;
  const nicheLGeo = bakeConvexEdgeHighlight(makeRecessedPanel(nicheThick, nicheH, nicheSideD, 0.046 * S, nicheRecess, 0.010 * S, { upAxis: '+x' }), 0.12);
  const nicheRGeo = bakeConvexEdgeHighlight(makeRecessedPanel(nicheThick, nicheH, nicheSideD, 0.046 * S, nicheRecess, 0.010 * S, { upAxis: '-x' }), 0.12);
  const nicheXOff = L.blockW * 0.5 + 0.016 * S;

  const nicheL = markNamedPart(makeMesh('altar_niche_l', nicheLGeo, matBasalt));
  nicheL.position.set(nicheXOff, L.blockCenterY, 0);
  animGroup.add(nicheL);
  nicheLGeo.dispose();

  const nicheR = markNamedPart(makeMesh('altar_niche_r', nicheRGeo, matBasalt));
  nicheR.position.set(-nicheXOff, L.blockCenterY, 0);
  animGroup.add(nicheR);
  nicheRGeo.dispose();

  // Glowing carved rune conduit inlays seated inside all 4 niches
  const runeBarPts = [
    [-0.022 * S, nicheH * 0.34], [0, nicheH * 0.42], [0.022 * S, nicheH * 0.34],
    [0.016 * S, -nicheH * 0.34], [0, -nicheH * 0.42], [-0.016 * S, -nicheH * 0.34]
  ];
  const runeBarZGeo = makeBeveledExtrude(runeBarPts, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 });
  const runeBarXGeo = makeBeveledExtrude(runeBarPts, 0.016 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 });

  for (const [tag, zPos] of [['front', nicheZOff + 0.010 * S], ['back', -(nicheZOff + 0.010 * S)]]) {
    const rBar = makeMesh(`altar_rune_inlay_${tag}`, runeBarZGeo, matRune, false);
    rBar.position.set(0, L.blockCenterY, zPos);
    animGroup.add(rBar);
  }
  for (const [tag, xPos] of [['l', nicheXOff + 0.010 * S], ['r', -(nicheXOff + 0.010 * S)]]) {
    const rBar = makeMesh(`altar_rune_inlay_${tag}`, runeBarXGeo, matRune, false);
    rBar.position.set(xPos, L.blockCenterY, 0);
    animGroup.add(rBar);
  }
  runeBarZGeo.dispose(); runeBarXGeo.dispose();

  // Side Forged-Iron Ritual Rings + Bolted Mounts
  const ringMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.072 * S, 0.072 * S, 0.008 * S, { segments: 1, smoothness: 2.4 }));
  const ringGeo = new THREE.TorusGeometry(0.068 * S, 0.013 * S, 8, 16);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const mount = makeMesh(`altar_ring_mount_${side}`, ringMountGeo, matIron);
    mount.position.set(sx * (nicheXOff + 0.022 * S), L.blockCenterY + 0.055 * S, 0);
    animGroup.add(mount);

    const ring = makeMesh(`altar_side_ring_${side}`, ringGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (nicheXOff + 0.044 * S), L.blockCenterY - 0.005 * S, 0);
    animGroup.add(ring);
  }
  ringMountGeo.dispose(); ringGeo.dispose();

  // Ritual Velvet Altar Runner draped over front (+Z) & back (-Z) with brass hem bars
  const clothW = L.blockW * 0.30;
  const clothFrontH = L.blockH * 0.62;
  const clothBackH = L.blockH * 0.44;
  const clothFrontGeo = makeSubdividedSheet(clothW, clothFrontH, 0.014 * S, {
    segX: 8, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.92,
    curveZ: 0.014 * S, pleatAmp: 0.007 * S, pleatCount: 3, centered: false
  });
  const clothFront = markNamedPart(makeMesh('altar_cloth_front', clothFrontGeo, matCloth));
  clothFront.position.set(0, L.slabTopY - 0.016 * S, L.slabD * 0.5 + 0.014 * S);
  animGroup.add(clothFront);
  clothFrontGeo.dispose();

  const clothBackGeo = makeSubdividedSheet(clothW, clothBackH, 0.014 * S, {
    segX: 8, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.94,
    curveZ: 0.012 * S, pleatAmp: 0.006 * S, pleatCount: 3, centered: false
  });
  const clothBack = markNamedPart(makeMesh('altar_cloth_back', clothBackGeo, matCloth));
  clothBack.rotation.y = Math.PI;
  clothBack.position.set(0, L.slabTopY - 0.016 * S, -(L.slabD * 0.5 + 0.014 * S));
  animGroup.add(clothBack);
  clothBackGeo.dispose();

  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(clothW * 0.96, 0.022 * S, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.4 }));
  const hemFront = makeMesh('altar_cloth_bar_front', hemBarGeo, matBrass);
  hemFront.position.set(0, L.slabTopY - 0.016 * S - clothFrontH + 0.010 * S, L.slabD * 0.5 + 0.024 * S);
  animGroup.add(hemFront);
  const hemBack = makeMesh('altar_cloth_bar_back', hemBarGeo, matBrass);
  hemBack.position.set(0, L.slabTopY - 0.016 * S - clothBackH + 0.010 * S, -(L.slabD * 0.5 + 0.024 * S));
  animGroup.add(hemBack);
  hemBarGeo.dispose();

  // Macro Asymmetric Accent: Tilted Obsidian Offering Shard Cluster on Rear-Right Rim
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), 0.16);
  const shardMain = markNamedPart(makeMesh('altar_asym_shard_main', shardGeo, matObsidian));
  shardMain.scale.set(0.68, 1.55, 0.62);
  shardMain.position.set(-L.slabW * 0.34, L.slabTopY + 0.042 * S, -L.slabD * 0.28);
  shardMain.rotation.set(0.18, 0.45, -0.22);
  animGroup.add(shardMain);

  const shardSub = makeMesh('altar_asym_shard_sub', shardGeo, matRune, false);
  shardSub.scale.set(0.42, 0.95, 0.40);
  shardSub.position.set(-L.slabW * 0.30, L.slabTopY + 0.026 * S, -L.slabD * 0.23);
  shardSub.rotation.set(-0.15, 1.1, 0.28);
  animGroup.add(shardSub);
  shardGeo.dispose();

  // ---- Structure Knob 1: 4 Corner Forged-Iron Braziers ----
  if (hasCornerBraziers) {
    const rCup = 0.088 * S;
    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rCup * 0.52, 0],
      [rCup * 0.48, 0.024 * S],
      [rCup * 0.88, 0.068 * S],
      [rCup, 0.105 * S],
      [rCup * 0.82, 0.112 * S],
      [rCup * 0.62, 0.072 * S],
      [0, 0.064 * S]
    ], 12), 0.14);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)), 0.16);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * (L.slabW * 0.5 - 0.068 * S);
        const bz = sz * (L.slabD * 0.5 - 0.068 * S);
        const cupBaseY = L.slabTopY + 0.042 * S;

        const cup = makeMesh(`altar_brazier_cup_${tag}`, cupGeo, matIron);
        cup.position.set(bx, cupBaseY, bz);
        animGroup.add(cup);

        for (let legIdx = 0; legIdx < 3; legIdx++) {
          const ang = (legIdx / 3) * Math.PI * 2 + 0.4;
          const pBot = [bx + Math.cos(ang) * 0.048 * S, L.slabTopY - 0.010 * S, bz + Math.sin(ang) * 0.048 * S];
          const pTop = [bx + Math.cos(ang) * 0.036 * S, cupBaseY + 0.028 * S, bz + Math.sin(ang) * 0.036 * S];
          makeStrutBetween(`altar_brazier_leg_${tag}_${legIdx}`, pBot, pTop, 0.011 * S, matBrass, {
            embed: 0.008 * S, radialSeg: 6, parent: animGroup
          });
        }

        const ember = makeMesh(`altar_brazier_ember_${tag}`, emberGeo, matRune, false);
        ember.scale.set(0.85, 1.35, 0.85);
        ember.position.set(bx, cupBaseY + 0.095 * S, bz);
        ember.rotation.set((rand() - 0.5) * 0.15, rand() * Math.PI, (rand() - 0.5) * 0.15);
        animGroup.add(ember);
      }
    }
    cupGeo.dispose(); emberGeo.dispose();
  }

  // ---- Structure Knob 2: Levitating Arcane Core (core_pivot) ----
  if (hasFloatingCore) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.8 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)), 0.18);
    const crystal = markNamedPart(makeMesh('altar_core_crystal', crystalGeo, matRune, false));
    crystal.scale.set(0.76, 1.48, 0.76);
    crystal.userData.allowFloat = true;
    corePivot.add(crystal);
    crystalGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(0.185 * S, 0.014 * S, 8, 24);
    const coreRing = markNamedPart(makeMesh('altar_core_ring', coreRingGeo, matBrass, false));
    coreRing.rotation.set(Math.PI * 0.36, 0.3, 0.2);
    coreRing.userData.allowFloat = true;
    corePivot.add(coreRing);
    coreRingGeo.dispose();

    const orbShardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)), 0.14);
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const orbShard = makeMesh(`altar_core_shard_${i + 1}`, orbShardGeo, matObsidian, false);
      orbShard.scale.set(0.7, 1.35, 0.7);
      orbShard.position.set(Math.cos(ang) * 0.21 * S, (i - 1) * 0.028 * S, Math.sin(ang) * 0.21 * S);
      orbShard.rotation.set(0.25 * i, ang, 0.3);
      orbShard.userData.allowFloat = true;
      corePivot.add(orbShard);
    }
    orbShardGeo.dispose();
  }

  // ---- Surface Decals: Top Offering Basin Rune Sigil & Front Plinth Frieze ----
  const basinInnerDiam = Math.min(L.slabW, L.slabD) - 0.22 * S;
  const decalDiam = basinInnerDiam * 0.86;
  mountSurfaceDecal('altar_basin_sigil', slabMesh, matBasinDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: L.slabRecessD,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  mountSurfaceDecal('altar_front_frieze', plinthLow, matPlinthDecal, [L.plinthW * 0.44, L.plinthLowH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('top_stack', animGroup, [0, L.basinFloorY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.slabTopY + 0.09 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cornerX - 0.02 * S, L.slabTopY, L.cornerZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-(L.cornerX - 0.02 * S), L.slabTopY, L.cornerZ - 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLow, plinthHigh, blockMesh, slabMesh], {
    name: 'col_altar_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}