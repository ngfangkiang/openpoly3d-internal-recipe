// Asset: culinary_balloon_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Direction: vinyl_chibi
// Standing ergonomic balloon whisk with lathe handle, flared bolster, nested wire loops & optional pastry rest/cream accents

export const meta = {
  id: 'culinary_balloon_whisk',
  name: 'Culinary Balloon Whisk',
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
  affordances: ['collectible_pickup', 'culinary_tool', 'customizable_colorway'],
  sceneTags: ['whisk', 'kitchen', 'baking', 'cooking', 'utensil', 'culinary', 'food', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center-of-mass pickup anchor for culinary whisk collection or display placement',
    grip: 'Ergonomic handle center grip anchor for equipping as a handheld culinary tool'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_walnut',
      options: ['artisan_walnut', 'bistro_copper', 'pastel_patisserie']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wireCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    headBulge: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.30,
      step: 0.05
    },
    hasBatterBowlRest: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Balloon Whisk',
      values: { colorway: 'artisan_walnut', accentColor: '', wireCount: 6, headBulge: 1.0, hasBatterBowlRest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini French Sauce Whisk',
      values: { colorway: 'pastel_patisserie', accentColor: '', wireCount: 4, headBulge: 0.75, hasBatterBowlRest: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Patisserie Balloon Whisk',
      values: { colorway: 'bistro_copper', accentColor: '', wireCount: 8, headBulge: 1.30, hasBatterBowlRest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Bakery Whisk',
      values: { colorway: 'bistro_copper', accentColor: '#FF9E2C', wireCount: 6, headBulge: 1.05, hasBatterBowlRest: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sleek Bare Chef Whisk',
      values: { colorway: 'artisan_walnut', accentColor: '#3B8C5A', wireCount: 5, headBulge: 0.85, hasBatterBowlRest: false, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'ceramic_mixing_bowl',
    'wooden_rolling_pin',
    'silicone_pastry_spatula',
    'copper_measuring_cups'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_walnut', 'bistro_copper', 'pastel_patisserie'], 'artisan_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wireCount = clampInt(options.wireCount, 4, 8, 6);
  const headBulge = clamp(options.headBulge, 0.75, 1.30, 1.0);
  const hasBatterBowlRest = options.hasBatterBowlRest !== undefined ? Boolean(options.hasBatterBowlRest) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wireCount, headBulge, hasBatterBowlRest, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'loot_pickup',
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    artisan_walnut: {
      handle: '#845430',
      trimMetal: '#D4A24C',
      steel: '#C4CFD9',
      rubber: '#343A44',
      cream: '#FFF6E5',
      tag: '#E2C285',
      gem: '#FF9E2C'
    },
    bistro_copper: {
      handle: '#523426',
      trimMetal: '#C97B54',
      steel: '#BCC8D4',
      rubber: '#2A2F38',
      cream: '#FDECD2',
      tag: '#D9B67C',
      gem: '#FF3B6B'
    },
    pastel_patisserie: {
      handle: '#E6D4BC',
      trimMetal: '#DEC28A',
      steel: '#CFD9E2',
      rubber: '#D96B7E',
      cream: '#FFF9EE',
      tag: '#F4DFB6',
      gem: '#3B8C5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_walnut;
  const gemHex = resolveHex(accentColor, pal.gem);

  const L = strictLayout({
    S,
    wireCount,
    headBulge,
    hasBatterBowlRest,
    basePadH: 0.014 * S,
    baseBezelTopY: 0.030 * S,
    handleBotY: 0.022 * S,
    handleMidY: 0.118 * S,
    handleTopY: 0.214 * S,
    rBasePad: 0.030 * S,
    rHandleBelly: 0.033 * S,
    rHandleWaist: 0.023 * S,
    ferruleBotY: 0.206 * S,
    ferruleTopY: 0.260 * S,
    rFerruleBot: 0.026 * S,
    rFerruleTop: 0.023 * S,
    wireRootY: 0.244 * S,
    wireBellyY: 0.382 * S,
    wireCrownBaseY: 0.468 * S,
    rWireRoot: 0.0145 * S,
    rWireMax: 0.086 * headBulge * S,
    rWireTube: 0.0036 * S,
    totalH: 0.486 * S
  });

  const matHandle = makeMat('mat_whisk_handle', 'wood_natural', {
    color: pal.handle,
    roughness: 0.72,
    metalness: 0.02,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_whisk_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matTrimMetal = makeMat('mat_whisk_trim_metal', 'metal_hardware', {
    color: pal.trimMetal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_whisk_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCream = makeMat('mat_whisk_cream', 'organic_skin', {
    color: pal.cream,
    roughness: 0.14,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matTag = makeMat('mat_whisk_tag', 'cloth_accent', {
    color: pal.tag,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth'
  });
  const matGem = makeMat('mat_whisk_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_walnut;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_whisk_handle) matByName.mat_whisk_handle.color.set(p.handle);
    if (matByName.mat_whisk_rubber) matByName.mat_whisk_rubber.color.set(p.rubber);
    if (matByName.mat_whisk_trim_metal) matByName.mat_whisk_trim_metal.color.set(p.trimMetal);
    if (matByName.mat_whisk_steel) matByName.mat_whisk_steel.color.set(p.steel);
    if (matByName.mat_whisk_cream) matByName.mat_whisk_cream.color.set(p.cream);
    if (matByName.mat_whisk_tag) matByName.mat_whisk_tag.color.set(p.tag);
    if (matByName.mat_whisk_gem) {
      matByName.mat_whisk_gem.color.set(gHex);
      setDayEmissive(matByName.mat_whisk_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_whisk_gem, gHex, 1.35);
    }
  });

  const segLathe = lodSeg(18, 12);

  // 1. Weighted anti-slip base pad & chamfered metal bezel
  const basePadGeo = makeLatheProfile([
    [0, 0],
    [L.rBasePad * 0.90, 0],
    [L.rBasePad, L.basePadH * 0.45],
    [L.rBasePad * 0.96, L.basePadH],
    [0, L.basePadH]
  ], segLathe);
  animGroup.add(markNamedPart(makeMesh('whisk_base_pad', basePadGeo, matRubber)));
  basePadGeo.dispose();

  const baseBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.basePadH * 0.72],
    [L.rBasePad * 1.04, L.basePadH * 0.85],
    [L.rBasePad * 1.06, L.baseBezelTopY * 0.75],
    [L.rBasePad * 0.94, L.baseBezelTopY],
    [0, L.baseBezelTopY]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('whisk_base_bezel', baseBezelGeo, matTrimMetal)));
  baseBezelGeo.dispose();

  // 2. Ergonomic sculpted vinyl-chibi handle
  const handleGeo = makeLatheProfile([
    [0, L.handleBotY],
    [L.rBasePad * 0.90, L.handleBotY],
    [L.rHandleBelly * 0.94, L.handleBotY + 0.032 * S],
    [L.rHandleBelly, L.handleMidY - 0.015 * S],
    [L.rHandleBelly * 0.95, L.handleMidY + 0.030 * S],
    [L.rHandleWaist * 1.06, L.handleTopY - 0.028 * S],
    [L.rHandleWaist, L.handleTopY],
    [0, L.handleTopY]
  ], segLathe);
  const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matHandle));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // 3. Decorative lower and upper bolster trim rings
  const gripRingBotGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.062 * S],
    [L.rHandleBelly * 1.02, 0.062 * S],
    [L.rHandleBelly * 1.06, 0.068 * S],
    [L.rHandleBelly * 1.06, 0.074 * S],
    [L.rHandleBelly * 1.02, 0.080 * S],
    [0, 0.080 * S]
  ], segLathe));
  animGroup.add(makeMesh('whisk_grip_ring_bot', gripRingBotGeo, matTrimMetal));
  gripRingBotGeo.dispose();

  const gripRingTopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.ferruleBotY - 0.008 * S],
    [L.rFerruleBot * 1.08, L.ferruleBotY - 0.006 * S],
    [L.rFerruleBot * 1.12, L.ferruleBotY + 0.002 * S],
    [L.rFerruleBot * 1.08, L.ferruleBotY + 0.010 * S],
    [0, L.ferruleBotY + 0.010 * S]
  ], segLathe));
  animGroup.add(makeMesh('whisk_grip_ring_top', gripRingTopGeo, matTrimMetal));
  gripRingTopGeo.dispose();

  // 4. Flared metal bolster / ferrule + top wire-socket seal cap + 4 chunky rivets
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.ferruleBotY],
    [L.rFerruleBot, L.ferruleBotY],
    [L.rFerruleBot * 1.04, L.ferruleBotY + 0.016 * S],
    [L.rFerruleTop * 1.02, L.ferruleTopY - 0.012 * S],
    [L.rFerruleTop * 1.08, L.ferruleTopY - 0.003 * S],
    [L.rFerruleTop * 0.96, L.ferruleTopY],
    [0, L.ferruleTopY]
  ], segLathe));
  animGroup.add(markNamedPart(makeMesh('whisk_ferrule_collar', ferruleGeo, matTrimMetal)));
  ferruleGeo.dispose();

  const ferruleSealGeo = makeLatheProfile([
    [0, L.ferruleTopY - 0.006 * S],
    [L.rFerruleTop * 0.88, L.ferruleTopY - 0.004 * S],
    [L.rFerruleTop * 0.72, L.ferruleTopY + 0.006 * S],
    [0, L.ferruleTopY + 0.009 * S]
  ], lodSeg(14, 10));
  animGroup.add(makeMesh('whisk_ferrule_seal', ferruleSealGeo, matSteel));
  ferruleSealGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0048 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rivet = makeMesh(`whisk_ferrule_rivet_${i + 1}`, rivetGeo, matSteel);
    rivet.position.set(
      Math.cos(a) * L.rFerruleBot * 1.00,
      L.ferruleBotY + 0.024 * S,
      Math.sin(a) * L.rFerruleBot * 1.00
    );
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 5. Front medallion plaque + circular crest decal (+Z) & back ergonomic thumb-rest + indicator gem (-Z)
  const badgeW = 0.036 * S;
  const badgeH = 0.036 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, badgeH, 0.014 * S, 0.005 * S, 2, 2.35));
  const badgeMesh = markNamedPart(makeMesh('whisk_emblem_badge', badgeGeo, matTrimMetal));
  badgeMesh.position.set(0, L.handleMidY + 0.004 * S, L.rHandleBelly - 0.001 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_whisk_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B221B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1928', w * 0.5, h * 0.53, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('whisk_crest_decal', badgeMesh, matBadgeDecal, [badgeW * 0.80, badgeH * 0.80], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const thumbRestGeo = makeRoundedBox(0.026 * S, 0.054 * S, 0.014 * S, 0.006 * S, 2, 2.4);
  const thumbRest = markNamedPart(makeMesh('whisk_thumb_rest', thumbRestGeo, matRubber));
  thumbRest.position.set(0, L.handleMidY + 0.012 * S, -(L.rHandleBelly - 0.002 * S));
  animGroup.add(thumbRest);
  thumbRestGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0085 * S, 0)));
  const gemMesh = markNamedPart(makeMesh('whisk_bolster_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, L.ferruleBotY + 0.032 * S, L.rFerruleTop * 1.02);
  gemMesh.scale.set(1.0, 1.25, 0.72);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  // 6. Central wire-retaining tie ring near ferrule throat
  const hubRingGeo = new THREE.TorusGeometry(L.rWireRoot * 1.28, 0.0042 * S, 8, 18);
  const hubRing = makeMesh('whisk_wire_hub_ring', hubRingGeo, matTrimMetal);
  hubRing.rotation.x = Math.PI * 0.5;
  hubRing.position.set(0, L.ferruleTopY + 0.012 * S, 0);
  animGroup.add(hubRing);
  hubRingGeo.dispose();

  // 7. Nested balloon wire loops (staggered apex heights prevent crown Z-fighting)
  const wireSegT = lodSeg(26, 16);
  const wireSegR = lodSeg(8, 6);
  const wireCurves = [];

  for (let i = 0; i < L.wireCount; i++) {
    const ang = (i / L.wireCount) * Math.PI;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const crownOffset = (i - (L.wireCount - 1) * 0.5) * (L.rWireTube * 2.15);
    const yApex = L.wireCrownBaseY + crownOffset;
    const rLoop = L.rWireMax * (1.0 - Math.abs(crownOffset) * 0.18);

    const pts = [
      [c * L.rWireRoot, L.wireRootY, s * L.rWireRoot],
      [c * (L.rWireRoot * 1.38), L.ferruleTopY + 0.022 * S, s * (L.rWireRoot * 1.38)],
      [c * (rLoop * 0.72), L.ferruleTopY + 0.068 * S, s * (rLoop * 0.72)],
      [c * rLoop, L.wireBellyY, s * rLoop],
      [c * (rLoop * 0.84), yApex - 0.036 * S, s * (rLoop * 0.84)],
      [c * (rLoop * 0.42), yApex - 0.008 * S, s * (rLoop * 0.42)],
      [0, yApex, 0],
      [-c * (rLoop * 0.42), yApex - 0.008 * S, -s * (rLoop * 0.42)],
      [-c * (rLoop * 0.84), yApex - 0.036 * S, -s * (rLoop * 0.84)],
      [-c * rLoop, L.wireBellyY, -s * rLoop],
      [-c * (rLoop * 0.72), L.ferruleTopY + 0.068 * S, -s * (rLoop * 0.72)],
      [-c * (L.rWireRoot * 1.38), L.ferruleTopY + 0.022 * S, -s * (L.rWireRoot * 1.38)],
      [-c * L.rWireRoot, L.wireRootY, -s * L.rWireRoot]
    ];
    wireCurves.push({ pts, c, s, rLoop, yApex });

    const wireGeo = makeTaperedTube(pts, L.rWireTube, wireSegT, wireSegR, { profile: 'round' });
    const wireMesh = makeMesh(`whisk_wire_loop_${i + 1}`, wireGeo, matSteel);
    if (i === 0) markNamedPart(wireMesh);
    animGroup.add(wireMesh);
    wireGeo.dispose();
  }

  // 8. Conditional Structure: Bowl-rest silicone collar, side hanging eyelet, glossy cream swirls & pastry tag
  if (L.hasBatterBowlRest) {
    const restCollarGeo = makeLatheProfile([
      [0, 0.168 * S],
      [L.rHandleBelly * 0.94, 0.168 * S],
      [L.rHandleBelly * 1.28, 0.174 * S],
      [L.rHandleBelly * 1.32, 0.183 * S],
      [L.rHandleBelly * 1.26, 0.192 * S],
      [L.rHandleWaist * 1.06, 0.197 * S],
      [0, 0.197 * S]
    ], segLathe);
    animGroup.add(markNamedPart(makeMesh('whisk_bowl_rest_collar', restCollarGeo, matRubber)));
    restCollarGeo.dispose();

    const hangPts = [
      [0, 0.026 * S, -L.rBasePad * 0.76],
      [0, 0.024 * S, -(L.rBasePad + 0.020 * S)],
      [0, 0.036 * S, -(L.rBasePad + 0.028 * S)],
      [0, 0.050 * S, -(L.rBasePad + 0.018 * S)],
      [0, 0.046 * S, -L.rHandleBelly * 0.78]
    ];
    const hangGeo = makeTaperedTube(hangPts, 0.0046 * S, 14, 8, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('whisk_hanging_loop', hangGeo, matTrimMetal)));
    hangGeo.dispose();

    const swirlSpecs = [
      { idx: 0, side: 1, yFrac: 0.42, rad: 0.022 * S, seed: 11 },
      { idx: Math.min(2, wireCurves.length - 1), side: -1, yFrac: 0.68, rad: 0.017 * S, seed: 23 }
    ];
    for (const [si, sp] of swirlSpecs.entries()) {
      const wc = wireCurves[sp.idx];
      const px = sp.side * wc.c * wc.rLoop * (sp.yFrac > 0.5 ? 0.84 : 0.96);
      const pz = sp.side * wc.s * wc.rLoop * (sp.yFrac > 0.5 ? 0.84 : 0.96);
      const py = L.wireBellyY + (wc.yApex - L.wireBellyY) * (sp.yFrac - 0.35);
      const blobGeo = makeSmoothBlob(sp.rad, {
        wSeg: 12, hSeg: 9, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.05, seed: sp.seed
      });
      const blobMesh = makeMesh(`whisk_cream_swirl_${si + 1}`, blobGeo, matCream);
      blobMesh.position.set(px, py, pz);
      blobMesh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
      if (si === 0) markNamedPart(blobMesh);
      animGroup.add(blobMesh);
      blobGeo.dispose();
    }

    const tagAnchorX = L.rHandleBelly * 1.24;
    const tagCenterX = L.rHandleBelly * 1.62 + 0.014 * S;
    const tagCenterY = 0.126 * S;
    const cordPts = [
      [tagAnchorX - 0.006 * S, 0.183 * S, 0.004 * S],
      [tagCenterX - 0.004 * S, 0.168 * S, 0.006 * S],
      [tagCenterX, tagCenterY + 0.022 * S, 0.004 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0024 * S, 10, 6, { profile: 'round' });
    animGroup.add(makeMesh('whisk_recipe_tag_cord', cordGeo, matTrimMetal));
    cordGeo.dispose();

    const tagW = 0.036 * S;
    const tagH = 0.050 * S;
    const tagGeo = makeRoundedBox(tagW, tagH, 0.007 * S, 0.0028 * S, 2, 2.35);
    const tagMesh = markNamedPart(makeMesh('whisk_recipe_tag', tagGeo, matTag));
    tagMesh.position.set(tagCenterX, tagCenterY, 0.004 * S);
    tagMesh.rotation.set(0.04, 0.18, -0.06);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_whisk_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E8CC94';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7A4E2A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#4A2C16';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('CHEF', w * 0.5, h * 0.44, w - 32);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('NO. 6', w * 0.5, h * 0.72, w - 32);
    }, { width: 128, height: 180, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('whisk_tag_label', tagMesh, matTagDecal, [tagW * 0.82, tagH * 0.82], {
      face: '+z',
      surfaceOffset: 0.0032 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.45, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [0, L.handleMidY, 0], [0, 0, 0], {
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_whisk_body',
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