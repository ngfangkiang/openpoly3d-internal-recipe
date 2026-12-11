// Asset: matcha_bamboo_tea_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Traditional Japanese matcha bamboo whisk (chasen) with curled outer tines, inner crown cluster, woven silk binding, and optional glazed ceramic stand.
// Archetype: loot_pickup | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'matcha_bamboo_tea_whisk',
  name: 'Matcha Bamboo Tea Whisk',
  pack: 'food_pack',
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
  affordances: ['collectible_pickup', 'culinary_tool', 'tea_ceremony_utensil', 'customizable_colorway'],
  sceneTags: ['tea', 'whisk', 'chasen', 'matcha', 'bamboo', 'japanese', 'food', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center handle grip anchor for handheld tea whisking or ceremony tray placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'natural_bamboo',
      options: ['natural_bamboo', 'smoked_kurotake', 'golden_artisan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tineCount: {
      type: 'number',
      group: 'structure',
      default: 24,
      min: 16,
      max: 32,
      step: 4
    },
    hasCeramicStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    whiskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.50,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Natural Bamboo Chasen',
      values: { colorway: 'natural_bamboo', accentColor: '', tineCount: 24, hasCeramicStand: true, whiskHeight: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Whisk',
      values: { colorway: 'natural_bamboo', accentColor: '', tineCount: 16, hasCeramicStand: false, whiskHeight: 0.34, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Master Ceremonial Whisk',
      values: { colorway: 'golden_artisan', accentColor: '', tineCount: 32, hasCeramicStand: true, whiskHeight: 0.50, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Moonlit Tea Ceremony',
      values: { colorway: 'smoked_kurotake', accentColor: '#7CE868', tineCount: 24, hasCeramicStand: true, whiskHeight: 0.44, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Kurotake Bare Whisk',
      values: { colorway: 'smoked_kurotake', accentColor: '#C93B4B', tineCount: 20, hasCeramicStand: false, whiskHeight: 0.46, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_matcha_bowl',
    'bamboo_tea_scoop',
    'lacquered_tea_caddy',
    'cast_iron_tetsubin_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['natural_bamboo', 'smoked_kurotake', 'golden_artisan'], 'natural_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tineCount = clampInt(options.tineCount, 16, 32, 24);
  const hasCeramicStand = options.hasCeramicStand !== undefined ? Boolean(options.hasCeramicStand) : true;
  const whiskHeight = clamp(options.whiskHeight, 0.34, 0.50, 0.42);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tineCount, hasCeramicStand, whiskHeight, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    natural_bamboo:  { bamboo: '#DFC38C', node: '#B58E52', tine: '#E8D2A4', thread: '#2A2624', stand: '#3A5F4C', rim: '#D4A24C', coaster: '#8E6B42', matcha: '#67B848' },
    smoked_kurotake: { bamboo: '#6D4B32', node: '#472E1D', tine: '#8D6748', thread: '#B8333D', stand: '#2D3A46', rim: '#C99B4E', coaster: '#5A402A', matcha: '#7CE868' },
    golden_artisan:  { bamboo: '#D8A95A', node: '#9E6E2E', tine: '#ECD08E', thread: '#243447', stand: '#EDE5D4', rim: '#E2B44F', coaster: '#9C7346', matcha: '#5CB85C' }
  };
  const pal = PALETTES[colorway] || PALETTES.natural_bamboo;
  const threadHex = resolveHex(accentColor, pal.thread);
  const matchaHex = resolveHex(accentColor, pal.matcha);

  const totalH = whiskHeight * S;
  const coasterH = hasCeramicStand ? 0.018 * S : 0;
  const standH = hasCeramicStand ? 0.068 * S : 0;
  const handleBotY = hasCeramicStand ? coasterH + standH * 0.48 : 0;
  const whiskBodyH = totalH - handleBotY;
  const handleH = whiskBodyH * 0.40;
  const tineH = whiskBodyH * 0.60;
  const handleTopY = handleBotY + handleH;
  const nodeY = handleBotY + handleH * 0.46;

  const L = strictLayout({
    S,
    tineCount,
    totalH,
    coasterH,
    standH,
    handleBotY,
    whiskBodyH,
    handleH,
    tineH,
    handleTopY,
    nodeY,
    rCoaster: 0.132 * S,
    rStandBot: 0.072 * S,
    rStandBelly: 0.094 * S,
    rStandTop: 0.064 * S,
    rHandleBot: 0.044 * S,
    rHandleMid: 0.039 * S,
    rHandleNode: 0.047 * S,
    rHandleTop: 0.043 * S,
    rBelly: 0.104 * S,
    rCrown: 0.074 * S,
    rInnerBelly: 0.042 * S
  });

  const matBamboo = makeMat('mat_whisk_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.68, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBambooNode = makeMat('mat_whisk_node', 'wood_natural', {
    color: pal.node, roughness: 0.76, metalness: 0.02, microKind: 'bark'
  });
  const matTine = makeMat('mat_whisk_tines', 'wood_natural', {
    color: pal.tine, roughness: 0.64, metalness: 0.02, microKind: 'wood'
  });
  const matThread = makeMat('mat_whisk_thread', 'cloth_accent', {
    color: threadHex, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_whisk_ceramic', 'primary_surface', {
    color: pal.stand, roughness: 0.18, metalness: 0.06, clearcoat: 0.65, clearcoatRoughness: 0.14
  });
  const matRim = makeMat('mat_whisk_rim', 'metal_hardware', {
    color: pal.rim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matCoaster = makeMat('mat_whisk_coaster', 'wood_natural', {
    color: pal.coaster, roughness: 0.86, metalness: 0.0, microKind: 'woven_basket'
  });
  const matMatchaDew = makeMat('mat_whisk_matcha_dew', 'emissive_core', {
    color: matchaHex, roughness: 0.12, metalness: 0.08,
    emissive: matchaHex, emissiveIntensity: nightMode ? 1.15 : 0.08,
    dayEmissive: matchaHex, dayEmissiveIntensity: 0.08,
    nightEmissive: matchaHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.natural_bamboo;
    const tHex = rHex(applied.accentColor, p.thread);
    const mHex = rHex(applied.accentColor, p.matcha);
    if (matByName.mat_whisk_bamboo) matByName.mat_whisk_bamboo.color.set(p.bamboo);
    if (matByName.mat_whisk_node) matByName.mat_whisk_node.color.set(p.node);
    if (matByName.mat_whisk_tines) matByName.mat_whisk_tines.color.set(p.tine);
    if (matByName.mat_whisk_thread) matByName.mat_whisk_thread.color.set(tHex);
    if (matByName.mat_whisk_ceramic) matByName.mat_whisk_ceramic.color.set(p.stand);
    if (matByName.mat_whisk_rim) matByName.mat_whisk_rim.color.set(p.rim);
    if (matByName.mat_whisk_coaster) matByName.mat_whisk_coaster.color.set(p.coaster);
    if (matByName.mat_whisk_matcha_dew) {
      matByName.mat_whisk_matcha_dew.color.set(mHex);
      setDayEmissive(matByName.mat_whisk_matcha_dew, mHex, 0.08);
      setNightEmissive(matByName.mat_whisk_matcha_dew, mHex, 1.15);
    }
  });

  // 1. Optional Glazed Ceramic Stand & Woven Coaster
  if (hasCeramicStand) {
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.94, 0],
      [L.rCoaster, L.coasterH * 0.42],
      [L.rCoaster * 0.97, L.coasterH],
      [L.rCoaster * 0.82, L.coasterH],
      [L.rCoaster * 0.78, L.coasterH * 0.72],
      [0, L.coasterH * 0.72]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('whisk_coaster_mat', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    const standY0 = L.coasterH * 0.65;
    const standTopY = L.coasterH + L.standH;
    const standGeo = makeLatheProfile([
      [0, standY0],
      [L.rStandBot * 0.92, standY0],
      [L.rStandBot, standY0 + L.standH * 0.14],
      [L.rStandBelly, standY0 + L.standH * 0.52],
      [L.rStandBelly * 0.88, standY0 + L.standH * 0.82],
      [L.rStandTop, standTopY],
      [L.rStandTop * 0.82, standTopY],
      [L.rHandleBot * 1.06, standY0 + L.standH * 0.42],
      [0, standY0 + L.standH * 0.36]
    ], 22);
    const standMesh = markNamedPart(makeMesh('whisk_ceramic_stand', standGeo, matCeramic));
    animGroup.add(standMesh);
    standGeo.dispose();

    const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rStandTop * 0.82, standTopY - 0.004 * S],
      [L.rStandTop * 1.03, standTopY - 0.002 * S],
      [L.rStandTop * 1.03, standTopY + 0.007 * S],
      [L.rStandTop * 0.82, standTopY + 0.007 * S]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('whisk_stand_rim', rimGeo, matRim)));
    rimGeo.dispose();

    const matKilnSeal = makeCanvasDecal('mat_whisk_kiln_seal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#F2E5C6';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#B8333D';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#3A5F4C';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.48, w * 0.14, h * 0.24, -0.35, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#F2E5C6';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.44, h * 0.66);
      ctx2d.lineTo(w * 0.56, h * 0.30);
      ctx2d.stroke();
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.28, metalness: 0.08 });

    mountSurfaceDecal('whisk_stand_kiln_seal', standMesh, matKilnSeal, [0.036 * S, 0.036 * S], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, -0.004 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // 2. Sculpted Bamboo Handle, Node Septum, Base Ferrule & Artisan Stamp
  const handleGeo = makeLatheProfile([
    [0, L.handleBotY],
    [L.rHandleBot * 0.90, L.handleBotY],
    [L.rHandleBot, L.handleBotY + L.handleH * 0.06],
    [L.rHandleMid * 1.04, L.handleBotY + L.handleH * 0.34],
    [L.rHandleNode, L.nodeY],
    [L.rHandleMid * 0.98, L.handleBotY + L.handleH * 0.58],
    [L.rHandleTop * 0.98, L.handleTopY - 0.014 * S],
    [L.rHandleTop, L.handleTopY],
    [0, L.handleTopY]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matBamboo));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const nodeRingGeo = makeLatheProfile([
    [L.rHandleMid * 0.96, L.nodeY - 0.011 * S],
    [L.rHandleNode * 1.07, L.nodeY - 0.003 * S],
    [L.rHandleNode * 1.07, L.nodeY + 0.005 * S],
    [L.rHandleMid * 0.96, L.nodeY + 0.012 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('whisk_handle_node_ring', nodeRingGeo, matBambooNode)));
  nodeRingGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rHandleBot * 0.96, L.handleBotY + 0.004 * S],
    [L.rHandleBot * 1.05, L.handleBotY + 0.006 * S],
    [L.rHandleBot * 1.05, L.handleBotY + 0.020 * S],
    [L.rHandleBot * 0.96, L.handleBotY + 0.022 * S]
  ], 16));
  animGroup.add(makeMesh('whisk_base_ferrule', ferruleGeo, matRim));
  ferruleGeo.dispose();

  const matArtisanStamp = makeCanvasDecal('mat_whisk_artisan_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#4A2E1B';
    ctx2d.fillRect(10, 8, w - 20, h - 16);
    ctx2d.strokeStyle = '#DFC38C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 12, w - 28, h - 24);
    ctx2d.fillStyle = '#F4E6C8';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHASEN', w * 0.5, h * 0.52, w - 42);
  }, { width: 128, height: 64, roughness: 0.62, metalness: 0.05 });

  mountSurfaceDecal('whisk_handle_stamp', handleMesh, matArtisanStamp, [0.038 * S, 0.018 * S], {
    face: '+z',
    offsetUV: [0, 0.024 * S],
    surfaceOffset: 0.0042 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Woven Silk Thread Binding (Ami-ito) + Asymmetric Focal Knot & Tails
  const wrapGeo = wrapRibbonOnSurface(
    (y, t) => L.rHandleTop + 0.002 * S + t * 0.009 * S,
    L.handleTopY - 0.010 * S,
    L.handleTopY + 0.024 * S,
    { turns: 3.5, samples: 44, thickness: 0.0038 * S, width: 0.0062 * S, embed: 0.001 * S, profile: 'round' }
  );
  animGroup.add(markNamedPart(makeMesh('whisk_silk_binding', wrapGeo, matThread)));
  wrapGeo.dispose();

  const knotAng = 0.42;
  const rKnot = L.rHandleTop + 0.010 * S;
  const knotX = Math.sin(knotAng) * rKnot;
  const knotZ = Math.cos(knotAng) * rKnot;
  const knotY = L.handleTopY + 0.008 * S;

  const knotGeo = makeSmoothBlob(0.010 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.8, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.90, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('whisk_silk_knot', knotGeo, matThread));
  knotMesh.position.set(knotX, knotY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  for (const [ti, spread, dropLen] of [[1, -0.012, 0.046], [2, 0.014, 0.036]]) {
    const tailPts = [
      [knotX, knotY, knotZ],
      [knotX + spread * 0.6 * S, knotY - dropLen * 0.45 * S, knotZ + 0.009 * S],
      [knotX + spread * 1.15 * S, knotY - dropLen * S, knotZ + 0.005 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.0036 * S, 0.0028 * S, 0.0018 * S], 6, 5, { profile: 'round' });
    animGroup.add(makeMesh(`whisk_silk_tail_${ti}`, tailGeo, matThread));
    tailGeo.dispose();
  }

  // 4. Outer Curled Bamboo Tines (Tulip Silhouette with Authentic Inward Hook)
  for (let i = 0; i < L.tineCount; i++) {
    const baseAng = (i / L.tineCount) * Math.PI * 2;
    const jitterAng = (rand() - 0.5) * 0.035;
    const ang = baseAng + jitterAng;
    const rJitter = 1.0 + (rand() - 0.5) * 0.035;
    const c = Math.cos(ang);
    const s = Math.sin(ang);

    const tinePts = [
      [c * L.rHandleTop * 0.86, L.handleTopY - 0.014 * S, s * L.rHandleTop * 0.86],
      [c * (L.rHandleTop * 1.10), L.handleTopY + L.tineH * 0.14, s * (L.rHandleTop * 1.10)],
      [c * (L.rBelly * 0.86 * rJitter), L.handleTopY + L.tineH * 0.38, s * (L.rBelly * 0.86 * rJitter)],
      [c * (L.rBelly * rJitter), L.handleTopY + L.tineH * 0.64, s * (L.rBelly * rJitter)],
      [c * (L.rCrown * 1.06 * rJitter), L.handleTopY + L.tineH * 0.86, s * (L.rCrown * 1.06 * rJitter)],
      [c * (L.rCrown * 0.88 * rJitter), L.handleTopY + L.tineH * 0.99, s * (L.rCrown * 0.88 * rJitter)],
      [c * (L.rCrown * 0.72 * rJitter), L.handleTopY + L.tineH * 0.92, s * (L.rCrown * 0.72 * rJitter)]
    ];
    const tineGeo = makeTaperedTube(
      tinePts,
      [0.0042 * S, 0.0038 * S, 0.0032 * S, 0.0028 * S, 0.0024 * S, 0.0020 * S, 0.0014 * S],
      10,
      4,
      { profile: 'ribbon', aspect: 0.45, normalHint: [c, 0.15, s] }
    );
    const tineMesh = makeMesh(`whisk_outer_tine_${i + 1}`, tineGeo, matTine);
    animGroup.add(i === 0 ? markNamedPart(tineMesh) : tineMesh);
    tineGeo.dispose();
  }

  // 5. Inner Whisk Cluster (Uchibo) for Rich Top-Down & 3/4 Depth
  const innerCount = 8;
  for (let j = 0; j < innerCount; j++) {
    const ang = ((j + 0.5) / innerCount) * Math.PI * 2;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const innerPts = [
      [c * L.rHandleTop * 0.42, L.handleTopY - 0.010 * S, s * L.rHandleTop * 0.42],
      [c * L.rInnerBelly * 0.82, L.handleTopY + L.tineH * 0.28, s * L.rInnerBelly * 0.82],
      [c * L.rInnerBelly, L.handleTopY + L.tineH * 0.58, s * L.rInnerBelly],
      [c * L.rInnerBelly * 0.58, L.handleTopY + L.tineH * 0.80, s * L.rInnerBelly * 0.58],
      [c * 0.008 * S, L.handleTopY + L.tineH * 0.72, s * 0.008 * S]
    ];
    const innerGeo = makeTaperedTube(
      innerPts,
      [0.0032 * S, 0.0026 * S, 0.0022 * S, 0.0018 * S, 0.0013 * S],
      8,
      4,
      { profile: 'round' }
    );
    const innerMesh = makeMesh(`whisk_inner_tine_${j + 1}`, innerGeo, matBamboo);
    animGroup.add(j === 0 ? markNamedPart(innerMesh) : innerMesh);
    innerGeo.dispose();
  }

  // 6. Central Ceremonial Matcha Froth Cluster (Localized Accent & Night Glow)
  const matchaCoreGeo = makeSmoothBlob(0.022 * S, { wSeg: 12, hSeg: 10, amp: 0.14, freq: 3.2, scaleX: 1.05, scaleY: 0.72, scaleZ: 1.05, seed: 19 });
  const matchaCore = markNamedPart(makeMesh('whisk_matcha_froth_core', matchaCoreGeo, matMatchaDew, false));
  matchaCore.position.set(0, L.handleTopY + L.tineH * 0.71, 0);
  animGroup.add(matchaCore);
  matchaCoreGeo.dispose();

  const dropGeo = makeSmoothBlob(0.008 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.5, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 23 });
  for (const [di, dx, dy, dz, ds] of [
    [1, 0.026, 0.75, 0.014, 1.0],
    [2, -0.022, 0.73, 0.020, 0.85],
    [3, 0.008, 0.78, -0.024, 0.78]
  ]) {
    const drop = makeMesh(`whisk_matcha_drop_${di}`, dropGeo, matMatchaDew, false);
    drop.position.set(dx * S, L.handleTopY + L.tineH * dy, dz * S);
    drop.scale.setScalar(ds);
    animGroup.add(drop);
  }
  dropGeo.dispose();

  // 7. Standard Pickup Socket & Analytical Collider
  addSocket('pickup_center', animGroup, [0, L.handleBotY + L.handleH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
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