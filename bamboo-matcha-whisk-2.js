// Asset: bamboo_matcha_whisk | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Ceremonial Japanese matcha bamboo whisk (chasen) with curved outer/inner tines, braided silk ami-ito, optional ceramic stand & matcha froth.
export const meta = {
  id: 'bamboo_matcha_whisk',
  name: 'Bamboo Matcha Whisk',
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
  affordances: ['collectible_pickup', 'culinary_utensil', 'tea_ceremony_prop', 'customizable_colorway'],
  sceneTags: ['bamboo', 'whisk', 'chasen', 'matcha', 'tea', 'japanese', 'culinary', 'food', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Primary center grip and pickup anchor for characters or tea tray placement',
    whisk_tip: 'Upper crown of bamboo tines for matcha froth or aromatic steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_bamboo',
      options: ['golden_bamboo', 'smoked_kurotake', 'jade_ceremony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tineCount: {
      type: 'number',
      group: 'proportion',
      default: 16,
      min: 12,
      max: 24,
      step: 4
    },
    hasCeramicStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMatchaFroth: {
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
      label: 'Golden Chasen Hero',
      values: { colorway: 'golden_bamboo', accentColor: '', tineCount: 16, hasCeramicStand: true, hasMatchaFroth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Smoked Whisk',
      values: { colorway: 'smoked_kurotake', accentColor: '', tineCount: 12, hasCeramicStand: false, hasMatchaFroth: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Master Jade Ceremony Set',
      values: { colorway: 'jade_ceremony', accentColor: '', tineCount: 24, hasCeramicStand: true, hasMatchaFroth: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Moonlit Tea Sanctuary',
      values: { colorway: 'jade_ceremony', accentColor: '#3FB950', tineCount: 20, hasCeramicStand: true, hasMatchaFroth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Freestanding Kurotake Whisk',
      values: { colorway: 'smoked_kurotake', accentColor: '#C93B4B', tineCount: 16, hasCeramicStand: false, hasMatchaFroth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_matcha_bowl',
    'bamboo_tea_scoop',
    'lacquer_tea_caddy',
    'matcha_mochi_plate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_bamboo', 'smoked_kurotake', 'jade_ceremony'], 'golden_bamboo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tineCount = clampInt(options.tineCount, 12, 24, 16);
  const hasCeramicStand = options.hasCeramicStand !== undefined ? Boolean(options.hasCeramicStand) : true;
  const hasMatchaFroth = options.hasMatchaFroth !== undefined ? Boolean(options.hasMatchaFroth) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tineCount, hasCeramicStand, hasMatchaFroth, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags
  });

  const PALETTES = {
    golden_bamboo: {
      bamboo: '#DFC286', bambooDark: '#A67C46', silk: '#2C2A29',
      ceramic: '#DCE6DF', tray: '#4F3222', brass: '#D4A24C', matcha: '#68B84A'
    },
    smoked_kurotake: {
      bamboo: '#7D5B3E', bambooDark: '#4D3522', silk: '#B83A3A',
      ceramic: '#393E46', tray: '#2B2420', brass: '#C89B4B', matcha: '#74C452'
    },
    jade_ceremony: {
      bamboo: '#E5CE9A', bambooDark: '#AE8A52', silk: '#2D6A4F',
      ceramic: '#8AB8A0', tray: '#3D271B', brass: '#DFB15B', matcha: '#56C257'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_bamboo;
  const matchaHex = resolveHex(accentColor, pal.matcha);
  const silkHex = resolveHex(accentColor, pal.silk);

  const plinthH = hasCeramicStand ? 0.028 * S : 0;
  const cupH = hasCeramicStand ? 0.044 * S : 0;
  const handleBaseY = hasCeramicStand ? plinthH + 0.014 * S : 0;
  const handleH = 0.145 * S;
  const tineBaseY = handleBaseY + handleH;
  const tineH = 0.245 * S;

  const L = strictLayout({
    S,
    tineCount,
    plinthH,
    cupH,
    handleBaseY,
    handleH,
    tineBaseY,
    tineH,
    totalH: tineBaseY + tineH,
    rHandle: 0.046 * S,
    rNode: 0.052 * S,
    rTineBelly: 0.114 * S,
    rTineTip: 0.068 * S,
    rPlinth: 0.148 * S,
    rCup: 0.062 * S
  });

  const matBamboo = makeMat('mat_whisk_bamboo', 'wood_natural', {
    color: pal.bamboo, roughness: 0.72, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBambooDark = makeMat('mat_whisk_bamboo_dark', 'secondary_trim', {
    color: pal.bambooDark, roughness: 0.66, metalness: 0.03, microKind: 'wood'
  });
  const matSilk = makeMat('mat_whisk_silk', 'cloth_accent', {
    color: silkHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCeramic = makeMat('mat_whisk_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.16, metalness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.12
  });
  const matTray = makeMat('mat_whisk_tray', 'wood_natural', {
    color: pal.tray, roughness: 0.54, metalness: 0.04, microKind: 'wood'
  });
  const matBrass = makeMat('mat_whisk_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matMatcha = makeMat('mat_whisk_matcha', 'emissive_core', {
    color: matchaHex, roughness: 0.22, metalness: 0.04,
    emissive: matchaHex, emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: matchaHex, dayEmissiveIntensity: 0.12,
    nightEmissive: matchaHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_bamboo;
    const mHex = rHex(applied.accentColor, p.matcha);
    const sHex = rHex(applied.accentColor, p.silk);
    if (matByName.mat_whisk_bamboo) matByName.mat_whisk_bamboo.color.set(p.bamboo);
    if (matByName.mat_whisk_bamboo_dark) matByName.mat_whisk_bamboo_dark.color.set(p.bambooDark);
    if (matByName.mat_whisk_silk) matByName.mat_whisk_silk.color.set(sHex);
    if (matByName.mat_whisk_ceramic) matByName.mat_whisk_ceramic.color.set(p.ceramic);
    if (matByName.mat_whisk_tray) matByName.mat_whisk_tray.color.set(p.tray);
    if (matByName.mat_whisk_brass) matByName.mat_whisk_brass.color.set(p.brass);
    if (matByName.mat_whisk_matcha) {
      matByName.mat_whisk_matcha.color.set(mHex);
      setDayEmissive(matByName.mat_whisk_matcha, mHex, 0.12);
      setNightEmissive(matByName.mat_whisk_matcha, mHex, 1.15);
    }
  });

  // 1. Primary Bamboo Handle with Organic Node (Fushi) & Shoulder
  const handleGeo = makeLatheProfile([
    [0, L.handleBaseY],
    [L.rHandle * 0.88, L.handleBaseY],
    [L.rHandle * 0.98, L.handleBaseY + 0.008 * S],
    [L.rHandle * 0.96, L.handleBaseY + L.handleH * 0.34],
    [L.rHandle * 1.05, L.handleBaseY + L.handleH * 0.43],
    [L.rHandle * 0.94, L.handleBaseY + L.handleH * 0.52],
    [L.rHandle * 0.98, L.handleBaseY + L.handleH * 0.86],
    [L.rHandle * 1.08, L.tineBaseY],
    [L.rHandle * 0.72, L.tineBaseY + 0.006 * S],
    [0, L.tineBaseY + 0.004 * S]
  ], 18);
  const handleMesh = markNamedPart(makeMesh('whisk_handle_body', handleGeo, matBamboo));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const nodeY = L.handleBaseY + L.handleH * 0.43;
  const nodeRingGeo = makeLatheProfile([
    [L.rHandle * 0.96, nodeY - 0.009 * S],
    [L.rNode, nodeY - 0.003 * S],
    [L.rNode * 1.01, nodeY + 0.003 * S],
    [L.rHandle * 0.95, nodeY + 0.009 * S]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('whisk_node_ring', nodeRingGeo, matBambooDark)));
  nodeRingGeo.dispose();

  const baseRimGeo = makeLatheProfile([
    [L.rHandle * 0.86, L.handleBaseY],
    [L.rHandle * 1.01, L.handleBaseY + 0.006 * S],
    [L.rHandle * 1.00, L.handleBaseY + 0.016 * S],
    [L.rHandle * 0.92, L.handleBaseY + 0.018 * S]
  ], 16);
  animGroup.add(makeMesh('whisk_base_rim', baseRimGeo, matBambooDark));
  baseRimGeo.dispose();

  const innerCoreGeo = makeLatheProfile([
    [0, L.tineBaseY - 0.006 * S],
    [L.rHandle * 0.74, L.tineBaseY - 0.004 * S],
    [L.rHandle * 0.68, L.tineBaseY + 0.012 * S],
    [0, L.tineBaseY + 0.016 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('whisk_inner_core_cap', innerCoreGeo, matBambooDark)));
  innerCoreGeo.dispose();

  // Artisan Hanko Stamp Decal on Front Handle
  const matHankoDecal = makeCanvasDecal('mat_whisk_hanko_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B83A3A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = '#B83A3A';
    ctx2d.font = 'bold 48px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('茶筅', w * 0.5, h * 0.52, w - 56);
  }, { width: 128, height: 128, roughness: 0.65, metalness: 0.05 });
  mountSurfaceDecal('whisk_handle_stamp', handleMesh, matHankoDecal, [0.036 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, L.handleH * 0.16],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 2. Braided Silk Ami-Ito Binding Bands & Asymmetric Knot
  for (const [bIdx, yFrac, rOff] of [[1, 0.87, 0.0045], [2, 0.94, 0.0055]]) {
    const bandY = L.handleBaseY + L.handleH * yFrac;
    const rBand = L.rHandle * (1.01 + (yFrac - 0.87) * 0.7) + rOff * S;
    const pts = [];
    for (let k = 0; k < 16; k++) {
      const a = (k / 16) * Math.PI * 2;
      pts.push([Math.cos(a) * rBand, bandY, Math.sin(a) * rBand]);
    }
    const bandGeo = makeTaperedTube(pts, 0.0055 * S, 18, 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`whisk_amiito_thread_${bIdx}`, bandGeo, matSilk)));
    bandGeo.dispose();
  }

  const knotAng = 0.55;
  const rKnotAnchor = L.rHandle * 1.07 + 0.006 * S;
  const knotX = Math.sin(knotAng) * rKnotAnchor;
  const knotZ = Math.cos(knotAng) * rKnotAnchor;
  const knotY = L.handleBaseY + L.handleH * 0.91;

  const knotGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.06, freq: 3.0, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.95, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('whisk_thread_knot', knotGeo, matSilk));
  knotMesh.position.set(knotX, knotY, knotZ);
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const knotBead = makeMesh('whisk_knot_brass_bead', beadGeo, matBrass);
  knotBead.position.set(knotX * 1.07, knotY - 0.010 * S, knotZ * 1.07);
  animGroup.add(knotBead);
  beadGeo.dispose();

  for (const [tIdx, spread, tailLen] of [[1, -0.010, 0.044], [2, 0.012, 0.056]]) {
    const tailPts = [
      [knotX, knotY - 0.004 * S, knotZ],
      [knotX + Math.cos(knotAng) * spread * S + Math.sin(knotAng) * 0.008 * S, knotY - tailLen * 0.52 * S, knotZ - Math.sin(knotAng) * spread * S + Math.cos(knotAng) * 0.008 * S],
      [knotX + Math.cos(knotAng) * spread * 1.45 * S + Math.sin(knotAng) * 0.012 * S, knotY - tailLen * S, knotZ - Math.sin(knotAng) * spread * 1.45 * S + Math.cos(knotAng) * 0.012 * S]
    ];
    const tailGeo = makeTaperedTube(tailPts, [0.0038 * S, 0.0032 * S, 0.0024 * S], 8, 5, { profile: 'round' });
    animGroup.add(makeMesh(`whisk_knot_tail_${tIdx}`, tailGeo, matSilk));
    tailGeo.dispose();
  }

  // 3. Outer Curved Bamboo Tines (Sotoho) & Woven Lacing Thread (Karami)
  const evalTineRadius = (u) => {
    const startR = L.rHandle * 0.92;
    if (u < 0.62) {
      const t = u / 0.62;
      return startR + (L.rTineBelly - startR) * Math.sin(t * Math.PI * 0.5);
    }
    const t = (u - 0.62) / 0.38;
    return L.rTineBelly - (L.rTineBelly - L.rTineTip) * (t * t * (3 - 2 * t));
  };

  const tineTips = [];
  for (let i = 0; i < L.tineCount; i++) {
    const ang = (i / L.tineCount) * Math.PI * 2 + 0.08;
    const c = Math.cos(ang), s = Math.sin(ang);
    const jitterR = 1.0 + (rand() - 0.5) * 0.035;
    const jitterH = 1.0 + (rand() - 0.5) * 0.03;
    const pts = [];
    const radii = [];
    const steps = 8;
    for (let k = 0; k <= steps; k++) {
      const u = k / steps;
      const r = evalTineRadius(u) * jitterR;
      let y = L.tineBaseY - 0.012 * S + u * (L.tineH * jitterH + 0.012 * S);
      if (k === steps) {
        y -= 0.013 * S;
      }
      pts.push([c * r, y, s * r]);
      radii.push((0.0068 - 0.0036 * u) * S);
    }
    tineTips.push(pts[steps - 1]);
    const tineGeo = makeTaperedTube(pts, radii, 10, 6, {
      profile: 'strap', aspect: 0.48, normalHint: [c, 0, s]
    });
    animGroup.add(makeMesh(`whisk_outer_tine_${i + 1}`, tineGeo, matBamboo));
    tineGeo.dispose();
  }

  // Horizontal Silk Lacing Ring weaving around lower tines
  const laceU = 0.16;
  const laceY = L.tineBaseY + L.tineH * laceU;
  const rLace = evalTineRadius(laceU) + 0.004 * S;
  const lacePts = [];
  for (let k = 0; k < 20; k++) {
    const a = (k / 20) * Math.PI * 2;
    const wave = (k % 2 === 0 ? 1 : -1) * 0.0025 * S;
    lacePts.push([Math.cos(a) * (rLace + wave), laceY, Math.sin(a) * (rLace + wave)]);
  }
  const laceGeo = makeTaperedTube(lacePts, 0.0036 * S, 24, 5, { closed: true, profile: 'round' });
  animGroup.add(markNamedPart(makeMesh('whisk_lacing_ring', laceGeo, matSilk)));
  laceGeo.dispose();

  // 4. Inner Spiral Tines (Uchibo) for Authentic Top-Down Depth
  const innerCount = 6;
  for (let i = 0; i < innerCount; i++) {
    const baseAng = (i / innerCount) * Math.PI * 2;
    const pts = [];
    const radii = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const swirlAng = baseAng + u * 1.15;
      const r = (0.030 * (1 - u * 0.72) + Math.sin(u * Math.PI) * 0.016) * S;
      const y = L.tineBaseY + u * L.tineH * 0.86;
      pts.push([Math.cos(swirlAng) * r, y, Math.sin(swirlAng) * r]);
      radii.push((0.0046 - 0.0020 * u) * S);
    }
    const innerGeo = makeTaperedTube(pts, radii, 8, 5, { profile: 'round' });
    animGroup.add(makeMesh(`whisk_inner_tine_${i + 1}`, innerGeo, matBambooDark));
    innerGeo.dispose();
  }

  // 5. Optional Glazed Ceramic Stand & Lacquered Tea Coaster (hasCeramicStand)
  if (hasCeramicStand) {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth * 0.86, 0],
      [L.rPlinth, L.plinthH * 0.45],
      [L.rPlinth * 0.96, L.plinthH],
      [L.rPlinth * 0.84, L.plinthH * 0.82],
      [0, L.plinthH * 0.82]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('whisk_tray_plinth', plinthGeo, matTray));
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const brassRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rPlinth * 0.94, L.plinthH * 0.84],
      [L.rPlinth * 1.02, L.plinthH * 0.88],
      [L.rPlinth * 1.02, L.plinthH + 0.005 * S],
      [L.rPlinth * 0.93, L.plinthH + 0.005 * S]
    ], 24));
    animGroup.add(makeMesh('whisk_tray_brass_rim', brassRimGeo, matBrass));
    brassRimGeo.dispose();

    const cupBaseY = L.plinthH * 0.75;
    const cupGeo = makeLatheProfile([
      [0, cupBaseY],
      [L.rCup * 0.96, cupBaseY],
      [L.rCup * 1.12, cupBaseY + L.cupH * 0.42],
      [L.rCup * 0.98, cupBaseY + L.cupH],
      [L.rHandle * 1.04, cupBaseY + L.cupH],
      [L.rHandle * 1.02, cupBaseY + L.cupH * 0.35],
      [0, cupBaseY + L.cupH * 0.32]
    ], 20);
    const cupMesh = markNamedPart(makeMesh('whisk_ceramic_cup', cupGeo, matCeramic));
    animGroup.add(cupMesh);
    cupGeo.dispose();

    // Front Ceramic Crest Bezel & Circular Tea-Leaf Emblem
    const medBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.005 * S], [0.019 * S, -0.005 * S], [0.021 * S, 0.004 * S], [0.016 * S, 0.006 * S], [0, 0.006 * S]
    ], 16));
    const medBezel = makeMesh('whisk_stand_medallion', medBezelGeo, matBrass);
    medBezel.rotation.x = Math.PI * 0.5;
    medBezel.position.set(0, cupBaseY + L.cupH * 0.48, L.rCup * 1.09);
    animGroup.add(medBezel);
    medBezelGeo.dispose();

    const matLeafDecal = makeCanvasDecal('mat_whisk_leaf_emblem', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#263829';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DFB15B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#68B84A';
      ctx2d.beginPath();
      ctx2d.ellipse(w * 0.5, h * 0.5, w * 0.16, h * 0.28, Math.PI * 0.18, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.15,
      dayEmissive: matchaHex, dayEmissiveIntensity: 0.08,
      nightEmissive: matchaHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('whisk_stand_leaf_decal', medBezel, matLeafDecal, [0.028 * S, 0.028 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric Resting Ceramic Tea-Scoop Pillow (Hashioki) on Tray Deck
    const restGeo = makeRoundedBox(0.052 * S, 0.018 * S, 0.024 * S, 0.007 * S, 2, 2.3);
    const restMesh = makeMesh('whisk_ceramic_scoop_rest', restGeo, matCeramic);
    restMesh.position.set(L.rCup + 0.044 * S, L.plinthH * 0.82 + 0.007 * S, 0.032 * S);
    restMesh.rotation.y = -0.35;
    animGroup.add(restMesh);
    restGeo.dispose();

    const pebbleGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.5, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 23 });
    const pebbleMesh = makeMesh('whisk_tray_accent_stone', pebbleGeo, matMatcha, false);
    pebbleMesh.position.set(-(L.rCup + 0.042 * S), L.plinthH * 0.82 + 0.008 * S, 0.038 * S);
    pebbleMesh.rotation.y = 0.5;
    animGroup.add(pebbleMesh);
    pebbleGeo.dispose();
  }

  // 6. Optional Fresh Matcha Froth & Hanging Wooden Tea-House Tag (hasMatchaFroth)
  if (hasMatchaFroth) {
    const coreFoamGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.15, scaleY: 0.72, scaleZ: 1.1, seed: 5 });
    const coreFoam = markNamedPart(makeMesh('whisk_matcha_crown_foam', coreFoamGeo, matMatcha, false));
    coreFoam.position.set(0, L.tineBaseY + L.tineH * 0.84, 0);
    animGroup.add(coreFoam);
    coreFoamGeo.dispose();

    const dropGeo = makeSmoothBlob(0.012 * S, { wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.2, scaleX: 1.1, scaleY: 0.88, scaleZ: 1.0, seed: 19 });
    const dropStep = Math.max(1, Math.floor(tineTips.length / 4));
    for (let d = 0; d < 4; d++) {
      const tip = tineTips[(d * dropStep) % tineTips.length];
      const drop = makeMesh(`whisk_matcha_droplet_${d + 1}`, dropGeo, matMatcha, false);
      drop.position.set(tip[0] * 0.96, tip[1] - 0.004 * S, tip[2] * 0.96);
      drop.scale.setScalar(0.85 + (d % 2) * 0.25);
      animGroup.add(drop);
    }
    dropGeo.dispose();

    // Hanging Wooden Tea-House Tag on Opposite Side (-X/+Z), Clear of Handle & Cup
    const tagAng = -0.68;
    const rTagClear = Math.max(L.rNode, hasCeramicStand ? L.rCup * 1.12 : L.rHandle) + 0.016 * S;
    const tagTopY = L.handleBaseY + L.handleH * 0.88;
    const tagCenterY = L.handleBaseY + L.handleH * 0.56;
    const tagX = Math.sin(tagAng) * rTagClear;
    const tagZ = Math.cos(tagAng) * rTagClear;

    const cordGeo = makeTaperedTube([
      [Math.sin(tagAng) * (L.rHandle * 1.05), tagTopY, Math.cos(tagAng) * (L.rHandle * 1.05)],
      [tagX, tagTopY - 0.010 * S, tagZ],
      [tagX, tagCenterY + 0.020 * S, tagZ]
    ], 0.0028 * S, 8, 5, { profile: 'round' });
    animGroup.add(makeMesh('whisk_tag_cord', cordGeo, matSilk));
    cordGeo.dispose();

    const tagGeo = makeRoundedBox(0.034 * S, 0.048 * S, 0.008 * S, 0.003 * S, 1, 2.5);
    const tagMesh = markNamedPart(makeMesh('whisk_wooden_tag', tagGeo, matBambooDark));
    tagMesh.position.set(tagX, tagCenterY, tagZ);
    tagMesh.rotation.y = tagAng;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_whisk_tag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F4E6C8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#2D6A4F';
      ctx2d.font = 'bold 34px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('抹茶', w * 0.5, h * 0.52, w - 28);
    }, { width: 128, height: 160, roughness: 0.70, metalness: 0.02 });
    mountSurfaceDecal('whisk_tag_front_decal', tagMesh, matTagDecal, [0.028 * S, 0.040 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.handleBaseY + L.handleH * 0.55, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('whisk_tip', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addAutoCollider(animGroup, {
    name: 'col_bamboo_whisk',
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