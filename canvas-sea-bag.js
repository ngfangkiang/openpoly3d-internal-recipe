// Asset: canvas_sea_bag | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted sailor's canvas sea bag with reinforced leather base, hemp drawstring cinch,
// brass grommets, shoulder sling, maritime anchor stencil, and optional clipped harbor lantern & chart gear.

export const meta = {
  id: 'canvas_sea_bag',
  name: 'Canvas Sea Bag',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'storage_prop', 'nautical_gear', 'customizable_colorway'],
  sceneTags: ['nautical', 'maritime', 'seabag', 'canvas', 'bag', 'fishing', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of cinched sea bag throat for resting a sailor cap, rolled chart, or small prop',
    interior_socket: 'Inside the upper bag throat for tucked-in spyglass, chart tube, or loot pickup',
    slot_1: 'Side brass D-ring attachment point for hanging a lantern, compass, or nautical charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sailor_cream',
      options: ['sailor_cream', 'navy_deck', 'weathered_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.58,
      max: 0.96,
      step: 0.04
    },
    packFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.22,
      step: 0.06
    },
    hasSideGear: {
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
      label: 'Classic Sailor Sea Bag',
      values: { colorway: 'sailor_cream', accentColor: '', bagHeight: 0.76, packFullness: 1.0, hasSideGear: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Kit Bag',
      values: { colorway: 'navy_deck', accentColor: '', bagHeight: 0.58, packFullness: 0.80, hasSideGear: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Overstuffed Expedition Duffel',
      values: { colorway: 'weathered_olive', accentColor: '', bagHeight: 0.96, packFullness: 1.22, hasSideGear: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Harbor Night Watch Bag',
      values: { colorway: 'navy_deck', accentColor: '#FF9E2C', bagHeight: 0.80, packFullness: 1.06, hasSideGear: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Stripped Canvas Sack',
      values: { colorway: 'sailor_cream', accentColor: '#C93B4B', bagHeight: 0.92, packFullness: 0.86, hasSideGear: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'coiled_mooring_rope',
    'brass_harbor_lantern',
    'wooden_tackle_box',
    'weathered_dock_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sailor_cream', 'navy_deck', 'weathered_olive'], 'sailor_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 0.58, 0.96, 0.76);
  const packFullness = clamp(options.packFullness, 0.80, 1.22, 1.0);
  const hasSideGear = options.hasSideGear !== undefined ? Boolean(options.hasSideGear) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, packFullness, hasSideGear, nightMode, scale: scaleVal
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
    sailor_cream:    { canvas: '#E8DEC8', stripe: '#2A4E7A', leather: '#6D4326', rope: '#C8A978', brass: '#D4A24C', iron: '#3A414A', glow: '#FF9E2C', chart: '#F5E8C7' },
    navy_deck:       { canvas: '#2B4263', stripe: '#C93B4B', leather: '#52321D', rope: '#D2B484', brass: '#DEB054', iron: '#343B44', glow: '#FF9E2C', chart: '#F2E5C4' },
    weathered_olive: { canvas: '#6C7352', stripe: '#C48A3B', leather: '#5A3A22', rope: '#BFA070', brass: '#C99846', iron: '#383E46', glow: '#FFAE38', chart: '#EFE2BE' }
  };
  const pal = PALETTES[colorway] || PALETTES.sailor_cream;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bagH = bagHeight * S;
  const cupH = 0.092 * S;
  const rBase = 0.212 * packFullness * S;
  const rBelly = 0.242 * packFullness * S;
  const rShoulder = 0.204 * packFullness * S;
  const rCinch = 0.130 * packFullness * S;
  const rCollar = 0.168 * packFullness * S;
  const cinchY = bagH * 0.79;
  const stripeY0 = bagH * 0.56;
  const stripeY1 = bagH * 0.65;
  const rRope = 0.0115 * S;
  const rLantern = 0.056 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bagH, cupH, rBase, rBelly, rShoulder, rCinch, rCollar,
    cinchY, stripeY0, stripeY1, rRope, rLantern, smoothness
  });

  const evalBagR = (y) => {
    const u = Math.max(0, Math.min(1, y / L.bagH));
    if (u <= 0.12) {
      const t = u / 0.12;
      return L.rBase * (0.94 + 0.08 * Math.sin(t * Math.PI * 0.5));
    }
    if (u <= 0.36) {
      const t = (u - 0.12) / 0.24;
      const sm = t * t * (3 - 2 * t);
      return L.rBase * 1.02 + (L.rBelly - L.rBase * 1.02) * sm;
    }
    if (u <= 0.66) {
      const t = (u - 0.36) / 0.30;
      const sm = t * t * (3 - 2 * t);
      return L.rBelly + (L.rShoulder - L.rBelly) * sm;
    }
    if (u <= 0.79) {
      const t = (u - 0.66) / 0.13;
      const sm = t * t * (3 - 2 * t);
      return L.rShoulder + (L.rCinch - L.rShoulder) * sm;
    }
    const t = (u - 0.79) / 0.21;
    const sm = t * t * (3 - 2 * t);
    return L.rCinch + (L.rCollar - L.rCinch) * sm;
  };

  const matCanvas = makeMat('mat_bag_canvas', 'primary_surface', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.7,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_bag_stripe', 'cloth_accent', {
    color: stripeHex, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.55,
    aoMode: 'warm'
  });
  const matInner = makeMat('mat_bag_inner', 'cloth_accent', {
    color: '#2A2520', roughness: 0.92, metalness: 0.0, aoMode: 'warm'
  });
  const matLeather = makeMat('mat_bag_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.65,
    aoMode: 'warm', weathering: 'subtle'
  });
  const matRope = makeMat('mat_bag_rope', 'wood_natural', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    aoMode: 'warm'
  });
  const matBrass = makeMat('mat_bag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bag_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matChart = makeMat('mat_bag_chart', 'cloth_accent', {
    color: pal.chart, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.3
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#C8E8F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sailor_cream;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_canvas) matByName.mat_bag_canvas.color.set(p.canvas);
    if (matByName.mat_bag_stripe) matByName.mat_bag_stripe.color.set(sHex);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.leather);
    if (matByName.mat_bag_rope) matByName.mat_bag_rope.color.set(p.rope);
    if (matByName.mat_bag_brass) matByName.mat_bag_brass.color.set(p.brass);
    if (matByName.mat_bag_iron) matByName.mat_bag_iron.color.set(p.iron);
    if (matByName.mat_bag_chart) matByName.mat_bag_chart.color.set(p.chart);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Reinforced leather base cup + welt ring
  const cupPts = [
    [0, 0],
    [L.rBase * 0.90, 0],
    [L.rBase * 0.99, 0.012 * S],
    [L.rBase * 1.045, L.cupH * 0.45],
    [L.rBase * 1.052, L.cupH * 0.92],
    [L.rBase * 1.028, L.cupH],
    [0, L.cupH]
  ];
  const baseCupGeo = makeLatheProfile(cupPts, radialSeg);
  const baseCupMesh = markNamedPart(makeMesh('bag_leather_base', baseCupGeo, matLeather));
  animGroup.add(baseCupMesh);
  baseCupGeo.dispose();

  const weltPts = [];
  const weltSegs = 20;
  for (let i = 0; i < weltSegs; i++) {
    const a = (i / weltSegs) * Math.PI * 2;
    const rw = L.rBase * 1.048;
    weltPts.push([Math.cos(a) * rw, L.cupH - 0.004 * S, Math.sin(a) * rw]);
  }
  const weltGeo = makeTaperedTube(weltPts, 0.009 * S, lodSeg(24, 14), 6, { closed: true, profile: 'd_trim' });
  animGroup.add(makeMesh('bag_base_welt', weltGeo, matLeather));
  weltGeo.dispose();

  // 2. Sculpted plump canvas main body with recessed top throat
  const bodyPts = [[0, L.cupH * 0.65]];
  const bodySteps = 18;
  for (let i = 0; i <= bodySteps; i++) {
    const y = L.cupH * 0.65 + (L.bagH - L.cupH * 0.65) * (i / bodySteps);
    const wave = i > 1 && i < bodySteps - 1 ? Math.sin(i * 1.7) * 0.004 * S : 0;
    bodyPts.push([evalBagR(y) + wave, y]);
  }
  bodyPts.push([L.rCollar * 0.92, L.bagH + 0.006 * S]);
  bodyPts.push([L.rCollar * 0.80, L.bagH - 0.014 * S]);
  bodyPts.push([L.rCinch * 0.78, L.cinchY + 0.016 * S]);
  bodyPts.push([0, L.cinchY + 0.016 * S]);

  const bodyGeo = makeLatheProfile(bodyPts, radialSeg);
  const bodyMesh = markNamedPart(makeMesh('bag_canvas_body', bodyGeo, matCanvas));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Inner dark throat cavity cap
  const innerGeo = makeLatheProfile([
    [0, L.cinchY + 0.018 * S],
    [L.rCinch * 0.76, L.cinchY + 0.022 * S],
    [L.rCollar * 0.76, L.bagH - 0.022 * S],
    [0, L.cinchY + 0.030 * S]
  ], lodSeg(16, 10));
  animGroup.add(makeMesh('bag_inner_lining', innerGeo, matInner, false));
  innerGeo.dispose();

  // 3. Contrasting nautical belly stripe band (proud by +0.006 * S)
  const stripePts = [[0, L.stripeY0]];
  for (let i = 0; i <= 5; i++) {
    const y = L.stripeY0 + (L.stripeY1 - L.stripeY0) * (i / 5);
    stripePts.push([evalBagR(y) + 0.0065 * S, y]);
  }
  stripePts.push([0, L.stripeY1]);
  const stripeGeo = makeLatheProfile(stripePts, radialSeg);
  animGroup.add(markNamedPart(makeMesh('bag_stripe_band', stripeGeo, matStripe)));
  stripeGeo.dispose();

  // 4. Double-wrapped hemp drawstring cinch + knot + draped tails
  for (const [ri, dy] of [[-1, -0.009 * S], [1, 0.009 * S]]) {
    const ropePts = [];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const rr = L.rCinch + L.rRope * 0.85 + Math.sin(a * 6 + ri) * 0.0025 * S;
      ropePts.push([Math.cos(a) * rr, L.cinchY + dy + Math.cos(a * 4) * 0.002 * S, Math.sin(a) * rr]);
    }
    const rGeo = makeTaperedTube(ropePts, L.rRope, lodSeg(24, 14), 6, { closed: true, profile: 'round' });
    animGroup.add(markNamedPart(makeMesh(`bag_cinch_rope_${ri < 0 ? 'lower' : 'upper'}`, rGeo, matRope)));
    rGeo.dispose();
  }

  const knotAz = -0.48; // front-right (-X/+Z) so front +Z anchor decal stays completely clear
  const knotR = L.rCinch + L.rRope * 1.45;
  const knotX = Math.sin(knotAz) * knotR;
  const knotZ = Math.cos(knotAz) * knotR;
  const knotGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.35, scaleY: 0.92, scaleZ: 0.88, seed: 11 });
  const knotMesh = markNamedPart(makeMesh('bag_cinch_knot', knotGeo, matRope));
  knotMesh.position.set(knotX, L.cinchY, knotZ);
  knotMesh.rotation.y = knotAz;
  animGroup.add(knotMesh);
  knotGeo.dispose();

  const agletGeo = makeLatheProfile([
    [0, -0.018 * S], [0.009 * S, -0.016 * S], [0.011 * S, 0.014 * S], [0, 0.016 * S]
  ], 10);
  for (const [ti, sideOff, lenDrop] of [[1, -0.10, 0.22 * S], [2, 0.11, 0.27 * S]]) {
    const tAz = knotAz + sideOff;
    const tailPts = [];
    for (let k = 0; k <= 6; k++) {
      const f = k / 6;
      const ty = L.cinchY - lenDrop * f;
      const tr = evalBagR(ty) + L.rRope * 1.15;
      const swing = Math.sin(f * Math.PI) * 0.045 * (ti === 1 ? -1 : 1);
      tailPts.push([Math.sin(tAz + swing) * tr, ty, Math.cos(tAz + swing) * tr]);
    }
    const tailGeo = makeTaperedTube(tailPts, [L.rRope * 0.92, L.rRope * 0.82, L.rRope * 0.78], 12, 6, { capEnds: true });
    animGroup.add(makeMesh(`bag_rope_tail_${ti}`, tailGeo, matRope));
    tailGeo.dispose();

    const tipPt = tailPts[tailPts.length - 1];
    const aglet = makeMesh(`bag_rope_aglet_${ti}`, agletGeo, matBrass);
    aglet.position.set(tipPt[0], tipPt[1] - 0.006 * S, tipPt[2]);
    animGroup.add(aglet);
  }
  agletGeo.dispose();

  // 5. Eight chunky brass grommets around the upper flared collar
  const grommetY = L.cinchY + (L.bagH - L.cinchY) * 0.44;
  const grommetR = evalBagR(grommetY) + 0.002 * S;
  const grommetGeo = new THREE.TorusGeometry(0.015 * S, 0.0055 * S, 7, 12);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const g = makeMesh(`bag_grommet_${i + 1}`, grommetGeo, matBrass);
    g.position.set(Math.sin(a) * grommetR, grommetY, Math.cos(a) * grommetR);
    g.rotation.order = 'YXZ';
    g.rotation.y = a;
    g.rotation.x = -0.22;
    animGroup.add(g);
  }
  grommetGeo.dispose();

  // 6. Back-3/4 Polish: Vertical leather spine seam + 5 brass rivets (-Z)
  const seamPts = [];
  for (let k = 0; k <= 8; k++) {
    const sy = L.cupH + (L.cinchY - 0.03 * S - L.cupH) * (k / 8);
    seamPts.push([0, sy, -(evalBagR(sy) + 0.005 * S)]);
  }
  const seamGeo = makeTaperedTube(seamPts, 0.016 * S, 14, 6, { profile: 'strap', aspect: 0.35, normalHint: [0, 0, -1], capEnds: true });
  animGroup.add(markNamedPart(makeMesh('bag_back_seam', seamGeo, matLeather)));
  seamGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const ry = L.cupH + 0.035 * S + (L.cinchY - L.cupH - 0.08 * S) * (i / 4);
    const rv = makeMesh(`bag_back_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(0, ry, -(evalBagR(ry) + 0.011 * S));
    animGroup.add(rv);
  }

  // 7. Back-3/4 + Side Polish: Wide shoulder sling strap with brass D-rings & adjuster buckle
  const topAnchorY = L.cinchY - 0.045 * S;
  const botAnchorY = L.cupH + 0.045 * S;
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.018 * S, 0.006 * S, 1, L.smoothness));
  const dRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0055 * S, 7, 12);

  for (const [tag, ay] of [['top', topAnchorY], ['bot', botAnchorY]]) {
    const azBack = Math.PI;
    const ar = evalBagR(ay);
    const tab = makeMesh(`bag_sling_tab_${tag}`, tabGeo, matLeather);
    tab.position.set(0, ay, -(ar + 0.004 * S));
    animGroup.add(tab);

    const ring = makeMesh(`bag_sling_dring_${tag}`, dRingGeo, matBrass);
    ring.position.set(0, ay + (tag === 'top' ? -0.018 * S : 0.018 * S), -(ar + 0.020 * S));
    ring.rotation.y = azBack;
    animGroup.add(ring);
  }

  const slingPts = [];
  for (let k = 0; k <= 10; k++) {
    const f = k / 10;
    const sy = topAnchorY - 0.018 * S + (botAnchorY + 0.018 * S - (topAnchorY - 0.018 * S)) * f;
    const bow = Math.sin(f * Math.PI);
    const sx = -bow * 0.068 * S;
    const sz = -(evalBagR(sy) + 0.024 * S + bow * 0.052 * S);
    slingPts.push([sx, sy, sz]);
  }
  const slingGeo = makeTaperedTube(slingPts, 0.024 * S, 16, 6, { profile: 'strap', aspect: 0.26, normalHint: [0, 0, -1], capEnds: true });
  animGroup.add(markNamedPart(makeMesh('bag_shoulder_sling', slingGeo, matLeather)));
  slingGeo.dispose();

  const bucklePt = slingPts[4];
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const buckleMesh = markNamedPart(makeMesh('bag_sling_buckle', buckleGeo, matBrass));
  buckleMesh.position.set(bucklePt[0], bucklePt[1], bucklePt[2] - 0.004 * S);
  buckleMesh.rotation.z = 0.14;
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // 8. Left-side (+X) leather carry handle with stitched grip wrap
  const hTopY = L.bagH * 0.56;
  const hBotY = L.bagH * 0.28;
  for (const [tag, hy] of [['top', hTopY], ['bot', hBotY]]) {
    const hr = evalBagR(hy);
    const patch = makeMesh(`bag_handle_patch_${tag}`, tabGeo, matLeather);
    patch.rotation.y = Math.PI * 0.5;
    patch.position.set(hr + 0.003 * S, hy, 0);
    animGroup.add(patch);

    const hRiv = makeMesh(`bag_handle_rivet_${tag}`, rivetGeo, matBrass);
    hRiv.position.set(hr + 0.013 * S, hy, 0);
    animGroup.add(hRiv);
  }
  const handlePts = [];
  for (let k = 0; k <= 8; k++) {
    const f = k / 8;
    const hy = hBotY + (hTopY - hBotY) * f;
    const arch = Math.sin(f * Math.PI);
    handlePts.push([evalBagR(hy) + 0.010 * S + arch * 0.044 * S, hy, 0]);
  }
  const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [1, 0, 0], capEnds: true });
  animGroup.add(markNamedPart(makeMesh('bag_side_handle', handleGeo, matLeather)));
  handleGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.088 * S, 0.030 * S, 0.008 * S, 2, L.smoothness));
  const gripMesh = makeMesh('bag_handle_grip', gripGeo, matLeather);
  gripMesh.position.set(handlePts[4][0], handlePts[4][1], 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // 9. Hanging leather luggage tag on front-left (+X/+Z) upper grommet
  const tagAz = 0.62;
  const tagTopY = grommetY - 0.018 * S;
  const tagR = evalBagR(tagTopY) + 0.018 * S;
  const tagGroup = makeGroup('bag_luggage_tag_group');
  tagGroup.position.set(Math.sin(tagAz) * tagR, tagTopY, Math.cos(tagAz) * tagR);
  tagGroup.rotation.set(0.06, tagAz, (rand() - 0.5) * 0.14);
  const tagRing = makeMesh('bag_tag_ring', new THREE.TorusGeometry(0.012 * S, 0.0038 * S, 6, 10), matBrass);
  tagGroup.add(tagRing);
  const tagCardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.078 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const tagCard = makeMesh('bag_luggage_tag', tagCardGeo, matLeather);
  tagCard.position.set(0, -0.044 * S, 0.004 * S);
  tagGroup.add(tagCard);
  tagCardGeo.dispose();
  animGroup.add(tagGroup);

  // 10. Front stenciled maritime anchor emblem decal (+Z belly)
  const matEmblemDecal = makeCanvasDecal('mat_bag_emblem_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: pal.stripe,
      primaryColor: '#F5EBD6',
      accentColor: pal.brass,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.45, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5EBD6';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HARBOR CO.', w * 0.5, h * 0.87, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.78, metalness: 0.06 });

  const bodyMidY = (L.cupH * 0.65 + L.bagH) * 0.5;
  mountSurfaceDecal('bag_front_emblem', bodyMesh, matEmblemDecal, [0.165 * S, 0.165 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, L.bagH * 0.35 - bodyMidY],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 11. Side brass D-ring anchor on -X flank (for slot_1 socket & optional harbor lantern)
  const sideAnchorY = L.bagH * 0.62;
  const sideAnchorR = evalBagR(sideAnchorY);
  const sideTab = makeMesh('bag_side_gear_tab', tabGeo, matLeather);
  sideTab.rotation.y = -Math.PI * 0.5;
  sideTab.position.set(-(sideAnchorR + 0.003 * S), sideAnchorY, 0);
  animGroup.add(sideTab);

  const sideDRing = makeMesh('bag_side_gear_dring', dRingGeo, matBrass);
  sideDRing.rotation.y = Math.PI * 0.5;
  sideDRing.position.set(-(sideAnchorR + 0.022 * S), sideAnchorY - 0.016 * S, 0);
  animGroup.add(sideDRing);

  const slot1Pos = [-(sideAnchorR + 0.028 * S), sideAnchorY - 0.032 * S, 0];

  // 12. Optional Side Gear (hasSideGear structure knob): Clipped Harbor Lantern + Tucked Chart & Spyglass
  if (hasSideGear) {
    const lanternGroup = markNamedPart(makeGroup('bag_harbor_lantern'));
    const lanternCenterX = -(L.rBelly + L.rLantern + 0.016 * S);
    const lanternTopY = sideAnchorY - 0.032 * S;
    lanternGroup.position.set(lanternCenterX, lanternTopY, 0);
    lanternGroup.rotation.z = -0.05;
    animGroup.add(lanternGroup);

    // Bridge strap from side D-ring to lantern bail (zero floating)
    makeStrutBetween('lantern_clip_link', [-(sideAnchorR + 0.020 * S), sideAnchorY - 0.018 * S, 0], [lanternCenterX, lanternTopY, 0], 0.007 * S, matIron, {
      embed: 0.010 * S, radialSeg: 8, parent: animGroup
    });

    const bailGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 12);
    const bailMesh = makeMesh('lantern_bail', bailGeo, matBrass);
    bailMesh.position.set(0, -0.014 * S, 0);
    lanternGroup.add(bailMesh);
    bailGeo.dispose();

    const lanternH = 0.165 * S;
    const capGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.45, 0], [L.rLantern * 0.92, -0.026 * S],
      [L.rLantern * 1.04, -0.038 * S], [L.rLantern * 0.84, -0.044 * S], [0, -0.044 * S]
    ], 14);
    const capMesh = makeMesh('lantern_cap', capGeo, matBrass);
    capMesh.position.set(0, -0.026 * S, 0);
    lanternGroup.add(capMesh);
    capGeo.dispose();

    const baseOilGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.88, 0], [L.rLantern * 1.02, -0.012 * S],
      [L.rLantern * 0.96, -0.042 * S], [L.rLantern * 0.78, -0.048 * S], [0, -0.048 * S]
    ], 14);
    const baseOilMesh = makeMesh('lantern_oil_base', baseOilGeo, matBrass);
    baseOilMesh.position.set(0, -lanternH + 0.048 * S, 0);
    lanternGroup.add(baseOilMesh);
    baseOilGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.066 * S], [L.rLantern * 0.68, -0.066 * S],
      [L.rLantern * 0.82, -0.098 * S], [L.rLantern * 0.68, -lanternH + 0.046 * S],
      [0, -lanternH + 0.046 * S]
    ], 14);
    lanternGroup.add(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassGeo.dispose();

    const coreGeo = makeSmoothBlob(L.rLantern * 0.34, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.5, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 5 });
    const coreMesh = makeMesh('lantern_flame_core', coreGeo, matGlow, false);
    coreMesh.position.set(0, -0.100 * S, 0);
    lanternGroup.add(coreMesh);
    coreGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const gx = Math.cos(a) * L.rLantern * 0.88;
      const gz = Math.sin(a) * L.rLantern * 0.88;
      makeStrutBetween(`lantern_guard_${i + 1}`, [gx, -0.062 * S, gz], [gx, -lanternH + 0.044 * S, gz], 0.0042 * S, matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: lanternGroup
      });
    }

    // Tucked rolled maritime chart emerging from the recessed top throat
    const chartGroup = markNamedPart(makeGroup('bag_chart_roll_group'));
    chartGroup.position.set(0.032 * S, L.cinchY + 0.025 * S, -0.018 * S);
    chartGroup.rotation.set(-0.18, 0.25, -0.22);
    animGroup.add(chartGroup);

    const chartLen = 0.24 * S;
    const chartGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.031 * S, chartLen * 0.5], [0.029 * S, chartLen], [0, chartLen]
    ], 14);
    chartGroup.add(makeMesh('bag_chart_roll', chartGeo, matChart));
    chartGeo.dispose();

    const tieGeo = makeLatheProfile([
      [0, chartLen * 0.62], [0.034 * S, chartLen * 0.62], [0.034 * S, chartLen * 0.70], [0, chartLen * 0.70]
    ], 12);
    chartGroup.add(makeMesh('bag_chart_tie', tieGeo, matLeather));
    tieGeo.dispose();

    // Brass spyglass tucked beside the chart roll inside the throat
    const spyGroup = markNamedPart(makeGroup('bag_spyglass_group'));
    spyGroup.position.set(-0.036 * S, L.cinchY + 0.022 * S, 0.020 * S);
    spyGroup.rotation.set(0.14, -0.35, 0.20);
    animGroup.add(spyGroup);

    const spyLen = 0.19 * S;
    const spyGeo = makeLatheProfile([
      [0, 0], [0.017 * S, 0], [0.022 * S, spyLen * 0.75],
      [0.027 * S, spyLen * 0.80], [0.027 * S, spyLen], [0, spyLen]
    ], 14);
    spyGroup.add(makeMesh('bag_spyglass_tube', spyGeo, matBrass));
    spyGeo.dispose();

    const spyWrapGeo = makeLatheProfile([
      [0, spyLen * 0.26], [0.024 * S, spyLen * 0.26], [0.025 * S, spyLen * 0.64], [0, spyLen * 0.64]
    ], 14);
    spyGroup.add(makeMesh('bag_spyglass_wrap', spyWrapGeo, matLeather));
    spyWrapGeo.dispose();
  }

  tabGeo.dispose();
  dRingGeo.dispose();
  rivetGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.bagH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'hat']
  });
  addSocket('interior_socket', animGroup, [0, L.cinchY + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'tool', 'prop_small']
  });
  addSocket('slot_1', animGroup, slot1Pos, [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_canvas_sea_bag',
    type: 'capsule',
    axis: 'y',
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