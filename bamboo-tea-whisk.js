// Asset: bamboo_tea_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'bamboo_tea_whisk',
  name: 'Bamboo Tea Whisk',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'tea_ceremony_utensil', 'customizable_colorway'],
  sceneTags: ['bamboo', 'chasen', 'tea', 'whisk', 'matcha', 'japanese', 'utensil', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for handheld tea whisking or tray placement',
    whisk_tip: 'Top tine crown anchor for matcha foam VFX or steam wisps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_bamboo',
      options: ['golden_bamboo', 'smoked_kurotake', 'charred_susudake']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tineCount: {
      type: 'integer',
      group: 'structure',
      default: 24,
      min: 16,
      max: 32,
      step: 4
    },
    hasWhiskHolder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    whiskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.32,
      max: 0.52,
      step: 0.04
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Golden Chasen & Coaster',
      values: { colorway: 'golden_bamboo', accentColor: '', tineCount: 24, hasWhiskHolder: true, whiskHeight: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Whisk',
      values: { colorway: 'golden_bamboo', accentColor: '', tineCount: 16, hasWhiskHolder: false, whiskHeight: 0.32, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master 32-Tine Kurotake',
      values: { colorway: 'smoked_kurotake', accentColor: '', tineCount: 32, hasWhiskHolder: true, whiskHeight: 0.52, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Moonlit Tea Ceremony',
      values: { colorway: 'charred_susudake', accentColor: '#3FB950', tineCount: 24, hasWhiskHolder: true, whiskHeight: 0.44, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Smoked Chasen',
      values: { colorway: 'smoked_kurotake', accentColor: '#D4A24C', tineCount: 20, hasWhiskHolder: false, whiskHeight: 0.46, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_matcha_bowl',
    'bamboo_tea_scoop',
    'lacquered_tea_caddy',
    'porcelain_whisk_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_bamboo', 'smoked_kurotake', 'charred_susudake'], 'golden_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tineCount = clampInt(options.tineCount, 16, 32, 24);
  const hasWhiskHolder = options.hasWhiskHolder !== undefined ? Boolean(options.hasWhiskHolder) : true;
  const whiskHeight = clamp(options.whiskHeight, 0.32, 0.52, 0.42);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tineCount, hasWhiskHolder, whiskHeight, nightMode, scale: S
  });

  inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    golden_bamboo:    { bamboo: '#D8B574', bambooDark: '#9A743B', thread: '#2A2522', ceramic: '#4B7B6B', stone: '#6D6862', brass: '#D4A24C', matcha: '#5DA646' },
    smoked_kurotake:  { bamboo: '#7C583E', bambooDark: '#4D3322', thread: '#9C2D36', ceramic: '#2F3640', stone: '#57524C', brass: '#D8AD58', matcha: '#6BB84F' },
    charred_susudake: { bamboo: '#5E3F2B', bambooDark: '#362115', thread: '#C49A45', ceramic: '#C9C0B1', stone: '#6A655D', brass: '#C9963E', matcha: '#4FAF52' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
  const accentHex = resolveHex(accentColor, pal.matcha);

  const baseLiftY = hasWhiskHolder ? 0.032 * S : 0.0;
  const totalH = whiskHeight * S;
  const handleH = totalH * 0.38;
  const tineSpanH = totalH * 0.62;
  const rHandle = 0.044 * S;
  const rNode = 0.052 * S;
  const rCollar = 0.050 * S;
  const rBell = 0.112 * S;
  const rCoaster = 0.132 * S;
  const handleBaseY = baseLiftY;
  const nodeY = handleBaseY + handleH * 0.34;
  const handleTopY = handleBaseY + handleH;
  const handleMidY = handleBaseY + handleH * 0.5;
  const whiskTopY = handleBaseY + totalH;

  const L = strictLayout({
    S, baseLiftY, totalH, handleH, tineSpanH,
    rHandle, rNode, rCollar, rBell, rCoaster,
    handleBaseY, nodeY, handleTopY, handleMidY, whiskTopY
  });

  const matBamboo = makeMat('mat_whisk_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.68, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matBambooDark = makeMat('mat_whisk_bamboo_dark', 'wood_natural', {
    color: pal.bambooDark, roughness: 0.76, metalness: 0.02, microKind: 'wood', aoMode: 'warm'
  });
  const matThread = makeMat('mat_whisk_thread', 'cloth_accent', {
    color: pal.thread, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_whisk_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.18, metalness: 0.05, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matStone = makeMat('mat_whisk_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_whisk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matMatcha = makeMat('mat_whisk_matcha', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.06,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.25 : 0.12,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.12,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
    const mHex = rHex(applied.accentColor, p.matcha);
    if (matByName.mat_whisk_bamboo) matByName.mat_whisk_bamboo.color.set(p.bamboo);
    if (matByName.mat_whisk_bamboo_dark) matByName.mat_whisk_bamboo_dark.color.set(p.bambooDark);
    if (matByName.mat_whisk_thread) matByName.mat_whisk_thread.color.set(p.thread);
    if (matByName.mat_whisk_ceramic) matByName.mat_whisk_ceramic.color.set(p.ceramic);
    if (matByName.mat_whisk_stone) matByName.mat_whisk_stone.color.set(p.stone);
    if (matByName.mat_whisk_brass) matByName.mat_whisk_brass.color.set(p.brass);
    if (matByName.mat_whisk_matcha) {
      matByName.mat_whisk_matcha.color.set(mHex);
      setDayEmissive(matByName.mat_whisk_matcha, mHex, 0.12);
      setNightEmissive(matByName.mat_whisk_matcha, mHex, 1.25);
    }
  });

  // 1. Optional Glazed Ceramic Coaster (Chasen-Zara) + Brass Rim
  if (hasWhiskHolder) {
    const footGeo = makeLatheProfile([
      [0, 0], [L.rCoaster * 0.72, 0], [L.rCoaster * 0.76, 0.012 * S],
      [L.rCoaster * 0.62, 0.012 * S], [0, 0.008 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('whisk_coaster_foot', footGeo, matStone)));
    footGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0.008 * S], [L.rCoaster * 0.74, 0.008 * S], [L.rCoaster, 0.028 * S],
      [L.rCoaster * 1.02, 0.044 * S], [L.rCoaster * 0.94, 0.048 * S],
      [L.rCoaster * 0.84, 0.032 * S], [L.rHandle * 1.24, 0.030 * S],
      [L.rHandle * 1.12, L.baseLiftY + 0.006 * S], [0, L.baseLiftY + 0.006 * S]
    ], 24);
    animGroup.add(markNamedPart(makeMesh('whisk_coaster_dish', dishGeo, matCeramic)));
    dishGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCoaster * 0.93, 0.043 * S], [L.rCoaster * 1.03, 0.043 * S],
      [L.rCoaster * 1.03, 0.050 * S], [L.rCoaster * 0.93, 0.050 * S]
    ], 24));
    animGroup.add(makeMesh('whisk_coaster_brass_rim', rimGeo, matBrass));
    rimGeo.dispose();
  }

  // 2. Sculpted Bamboo Handle (Mochite) with Organic Node Ridge (Fushi)
  const handleGeo = makeLatheProfile([
    [0, L.handleBaseY],
    [L.rHandle * 0.88, L.handleBaseY],
    [L.rHandle * 0.98, L.handleBaseY + 0.008 * S],
    [L.rHandle * 0.96, L.nodeY - 0.018 * S],
    [L.rNode, L.nodeY - 0.005 * S],
    [L.rNode * 0.94, L.nodeY + 0.004 * S],
    [L.rNode * 1.02, L.nodeY + 0.012 * S],
    [L.rHandle * 0.98, L.nodeY + 0.024 * S],
    [L.rHandle * 1.04, L.handleTopY - 0.022 * S],
    [L.rCollar, L.handleTopY],
    [L.rCollar * 0.72, L.handleTopY + 0.006 * S],
    [0, L.handleTopY + 0.004 * S]
  ], 22);
  const handleMesh = markNamedPart(makeMesh('whisk_bamboo_handle', handleGeo, matBamboo));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Dark bamboo node seam ring & inner pith core cap
  const nodeRingGeo = makeLatheProfile([
    [L.rNode * 0.93, L.nodeY - 0.002 * S],
    [L.rNode * 1.03, L.nodeY + 0.001 * S],
    [L.rNode * 1.03, L.nodeY + 0.007 * S],
    [L.rNode * 0.93, L.nodeY + 0.009 * S]
  ], 20);
  animGroup.add(makeMesh('whisk_node_seam', nodeRingGeo, matBambooDark));
  nodeRingGeo.dispose();

  const pithCoreGeo = makeLatheProfile([
    [0, L.handleTopY - 0.004 * S],
    [L.rCollar * 0.76, L.handleTopY - 0.004 * S],
    [L.rCollar * 0.72, L.handleTopY + 0.014 * S],
    [0, L.handleTopY + 0.016 * S]
  ], 16);
  animGroup.add(makeMesh('whisk_inner_pith', pithCoreGeo, matBambooDark));
  pithCoreGeo.dispose();

  // Traditional Vermilion Hanko Maker's Stamp on Handle Front (+Z)
  const matHankoDecal = makeCanvasDecal('mat_whisk_hanko_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#B83227';
    ctx2d.fillRect(14, 10, w - 28, h - 20);
    ctx2d.strokeStyle = '#F7E7C4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(20, 16, w - 40, h - 32);
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('茶', w * 0.5, h * 0.52, w - 52);
  }, { width: 128, height: 128, roughness: 0.72, metalness: 0.0, alphaTest: 0.25 });
  mountSurfaceDecal('whisk_hanko_seal', handleMesh, matHankoDecal, [0.028 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Woven Thread Binding (Shita-ami & Uwa-ami)
  const lowerWrapGeo = wrapRibbonOnSurface(L.rCollar * 1.02, L.handleTopY - 0.014 * S, L.handleTopY + 0.004 * S, {
    turns: 3, samples: 42, thickness: 0.0045 * S, width: 0.007 * S, embed: 0.001 * S, profile: 'strap'
  });
  animGroup.add(markNamedPart(makeMesh('whisk_lower_binding', lowerWrapGeo, matThread)));
  lowerWrapGeo.dispose();

  const upperWeaveY = L.handleTopY + L.tineSpanH * 0.14;
  const rUpperWeave = L.rCollar + (L.rBell - L.rCollar) * 0.34;
  const weaveRingPts = [];
  for (let i = 0; i <= 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const wave = Math.sin(a * tineCount) * 0.0022 * S;
    weaveRingPts.push([Math.cos(a) * (rUpperWeave + wave), upperWeaveY, Math.sin(a) * (rUpperWeave + wave)]);
  }
  const upperWeaveGeo = makeTaperedTube(weaveRingPts, 0.0042 * S, 36, 6, { closed: true, profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('whisk_upper_weave', upperWeaveGeo, matThread)));
  upperWeaveGeo.dispose();

  // 4. Outer Splayed & Curled Bamboo Tines (Sotoho)
  for (let i = 0; i < tineCount; i++) {
    const ang = (i / tineCount) * Math.PI * 2;
    const jitterR = (rand() - 0.5) * 0.003 * S;
    const jitterH = (rand() - 0.5) * 0.005 * S;
    const c = Math.cos(ang);
    const s = Math.sin(ang);

    const pts = [
      [c * (L.rCollar * 0.90), L.handleTopY - 0.010 * S, s * (L.rCollar * 0.90)],
      [c * (rUpperWeave + 0.001 * S), upperWeaveY, s * (rUpperWeave + 0.001 * S)],
      [c * (L.rBell * 0.94 + jitterR), L.handleTopY + L.tineSpanH * 0.44, s * (L.rBell * 0.94 + jitterR)],
      [c * (L.rBell + jitterR), L.handleTopY + L.tineSpanH * 0.68, s * (L.rBell + jitterR)],
      [c * (L.rBell * 0.86 + jitterR), L.handleTopY + L.tineSpanH * 0.88 + jitterH, s * (L.rBell * 0.86 + jitterR)],
      [c * (L.rBell * 0.58 + jitterR), L.whiskTopY + jitterH, s * (L.rBell * 0.58 + jitterR)],
      [c * (L.rBell * 0.44 + jitterR), L.whiskTopY - 0.014 * S + jitterH, s * (L.rBell * 0.44 + jitterR)]
    ];
    const radii = [0.0048 * S, 0.0042 * S, 0.0038 * S, 0.0034 * S, 0.0028 * S, 0.0022 * S, 0.0016 * S];
    const tineGeo = makeTaperedTube(pts, radii, 10, 6, {
      profile: 'ribbon', aspect: 0.45, normalHint: [c, 0, s]
    });
    const tineMat = i % 6 === 0 ? matBambooDark : matBamboo;
    animGroup.add(makeMesh(`whisk_outer_tine_${i + 1}`, tineGeo, tineMat));
    tineGeo.dispose();
  }

  // 5. Inner Gathered Whisk Core (Nakaho) + Matcha Froth Tips
  const innerCount = 8;
  for (let i = 0; i < innerCount; i++) {
    const ang = (i / innerCount) * Math.PI * 2 + 0.22;
    const twistAng = ang + 0.55;
    const c0 = Math.cos(ang), s0 = Math.sin(ang);
    const c1 = Math.cos(twistAng), s1 = Math.sin(twistAng);

    const pts = [
      [c0 * (L.rCollar * 0.44), L.handleTopY - 0.006 * S, s0 * (L.rCollar * 0.44)],
      [c0 * (L.rCollar * 0.72), L.handleTopY + L.tineSpanH * 0.28, s0 * (L.rCollar * 0.72)],
      [c1 * (L.rCollar * 0.58), L.handleTopY + L.tineSpanH * 0.56, s1 * (L.rCollar * 0.58)],
      [c1 * (L.rCollar * 0.24), L.handleTopY + L.tineSpanH * 0.78, s1 * (L.rCollar * 0.24)],
      [c1 * (L.rCollar * 0.14), L.handleTopY + L.tineSpanH * 0.86, s1 * (L.rCollar * 0.14)]
    ];
    const radii = [0.0038 * S, 0.0032 * S, 0.0028 * S, 0.0022 * S, 0.0018 * S];
    const innerGeo = makeTaperedTube(pts, radii, 8, 5, { profile: 'round' });
    animGroup.add(makeMesh(`whisk_inner_tine_${i + 1}`, innerGeo, matBamboo));
    innerGeo.dispose();
  }

  // Matcha froth crown accent nested inside inner tine tips
  const frothGeo = makeSmoothBlob(0.022 * S, {
    wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.08, seed: 19
  });
  const frothMesh = markNamedPart(makeMesh('whisk_matcha_froth', frothGeo, matMatcha, false));
  frothMesh.position.set(0, L.handleTopY + L.tineSpanH * 0.82, 0);
  animGroup.add(frothMesh);
  frothGeo.dispose();

  // 6. Asymmetric Side Silk Cord & Faceted Jade Charm Bead (when Whisk Holder Active)
  if (hasWhiskHolder) {
    const cordAng = Math.PI * 0.32;
    const cx = Math.cos(cordAng), sz = Math.sin(cordAng);
    const cordPts = [
      [cx * (L.rCollar * 0.98), L.handleTopY - 0.004 * S, sz * (L.rCollar * 0.98)],
      [cx * (L.rNode + 0.018 * S), L.handleTopY - 0.022 * S, sz * (L.rNode + 0.018 * S)],
      [cx * (L.rNode + 0.024 * S), L.nodeY + 0.016 * S, sz * (L.rNode + 0.024 * S)],
      [cx * (L.rNode + 0.022 * S), L.nodeY - 0.018 * S, sz * (L.rNode + 0.022 * S)]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0038 * S, 10, 6, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('whisk_silk_cord', cordGeo, matThread)));
    cordGeo.dispose();

    const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 1)));
    const beadMesh = markNamedPart(makeMesh('whisk_jade_charm', beadGeo, matMatcha, false));
    beadMesh.position.set(cx * (L.rNode + 0.022 * S), L.nodeY - 0.026 * S, sz * (L.rNode + 0.022 * S));
    animGroup.add(beadMesh);
    beadGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0], [0.010 * S, 0], [0.008 * S, 0.007 * S], [0, 0.007 * S]
    ], 10);
    const beadCap = makeMesh('whisk_charm_cap', capGeo, matBrass);
    beadCap.position.set(cx * (L.rNode + 0.022 * S), L.nodeY - 0.012 * S, sz * (L.rNode + 0.022 * S));
    animGroup.add(beadCap);
    capGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.handleMidY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('whisk_tip', animGroup, [0, L.whiskTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_tea_whisk_main',
    type: 'capsule',
    axis: 'y',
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