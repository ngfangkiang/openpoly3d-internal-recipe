// Asset: candy_arrow_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi peppermint signpost with sculpted multi-tier candy arrows, 3D icing trim, marquee sugar bulbs & optional swirled lollipop topper.
// Rig: static_diorama | Pivot: bottom-center (bottom-only) | Day/Night decoupled emissive hot-reload.

export const meta = {
  id: 'candy_arrow_sign',
  name: 'Candy Arrow Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['candy', 'arrow', 'sign', 'signpost', 'fairytale', 'sweet', 'wayfinding', 'lantern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex of the signpost for mounting small mascots, ribbons, or status icons',
    wall_mount: 'Front post collar below the lowest arrow for attaching flyers or small props',
    slot_1: 'Side lantern bracket perch for hanging charms or ambient glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'peppermint_berry',
      options: ['peppermint_berry', 'caramel_mint', 'cotton_candy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.0,
      max: 3.4,
      step: 0.1
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasTopLollipop: {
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
      label: 'Peppermint Berry Signpost',
      values: { colorway: 'peppermint_berry', accentColor: '', postHeight: 2.65, signCount: 2, hasTopLollipop: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Marker',
      values: { colorway: 'caramel_mint', accentColor: '', postHeight: 2.0, signCount: 1, hasTopLollipop: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cotton Candy Crossroads',
      values: { colorway: 'cotton_candy', accentColor: '', postHeight: 3.4, signCount: 3, hasTopLollipop: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Carnival Night Arrow',
      values: { colorway: 'peppermint_berry', accentColor: '#00E5FF', postHeight: 2.75, signCount: 2, hasTopLollipop: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Triple Caramel Wayfinder',
      values: { colorway: 'caramel_mint', accentColor: '#FF9E2C', postHeight: 2.45, signCount: 3, hasTopLollipop: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'candy_cane_lamppost',
    'gingerbread_welcome_arch',
    'lollipop_fence_segment',
    'gumdrop_direction_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['peppermint_berry', 'caramel_mint', 'cotton_candy'], 'peppermint_berry');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.0, 3.4, 2.65);
  const signCount = clampInt(options.signCount, 1, 3, 2);
  const hasTopLollipop = options.hasTopLollipop !== undefined ? Boolean(options.hasTopLollipop) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasTopLollipop, nightMode, scale: scaleVal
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
    peppermint_berry: {
      wafer: '#C9925A', post: '#FFF6E8', stripe: '#D93B58', board: '#FF6F91',
      frosting: '#FFF4F7', brass: '#D4A24C', sprinkleA: '#4DD0E1', sprinkleB: '#FFD166',
      glow: '#FF9E2C', decalBg: '#C82D4F', decalText: '#FFF8F0'
    },
    caramel_mint: {
      wafer: '#B37A42', post: '#F4FFF8', stripe: '#38B28B', board: '#D48A42',
      frosting: '#E6FFF4', brass: '#C79642', sprinkleA: '#FF6B6B', sprinkleB: '#FFE066',
      glow: '#FFAE34', decalBg: '#278769', decalText: '#FFFDF7'
    },
    cotton_candy: {
      wafer: '#D6A46E', post: '#FFF5FC', stripe: '#5CA9F8', board: '#F28EC8',
      frosting: '#EAF6FF', brass: '#E0B45A', sprinkleA: '#FF8A80', sprinkleB: '#80CBC4',
      glow: '#FF3B9A', decalBg: '#417FD6', decalText: '#FFFFFF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.peppermint_berry;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthH = 0.14 * S;
  const rPlinth = 0.36 * S;
  const rFrosting = 0.33 * S;
  const rPostBase = 0.088 * S;
  const rPostTop = 0.072 * S;
  const postBaseY = plinthH * 0.78;
  const postTopY = postHeight * S;
  const arrowW = 0.96 * S;
  const arrowH = 0.27 * S;
  const arrowD = 0.078 * S;
  const rLollipop = 0.21 * S;
  const lanternX = -0.34 * S;
  const lanternY = postTopY - 0.16 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, rFrosting, rPostBase, rPostTop,
    postBaseY, postTopY, arrowW, arrowH, arrowD, rLollipop,
    lanternX, lanternY, signCount, hasTopLollipop
  });

  const matWafer = makeMat('mat_candy_wafer', 'wood_natural', {
    color: pal.wafer, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cork', weathering: roleProfile.weatheringPreset
  });
  const matPost = makeMat('mat_candy_post', 'primary_surface', {
    color: pal.post, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matStripe = makeMat('mat_candy_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.34, metalness: 0.06, aoMode: 'warm'
  });
  const matBoard = makeMat('mat_candy_board', 'primary_surface', {
    color: pal.board, roughness: 0.46, metalness: 0.04, aoMode: 'warm'
  });
  const matFrosting = makeMat('mat_candy_frosting', 'cloth_accent', {
    color: pal.frosting, roughness: 0.38, metalness: 0.03, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_candy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSprinkleA = makeMat('mat_candy_sprinkle_a', 'secondary_trim', {
    color: pal.sprinkleA, roughness: 0.30, metalness: 0.05
  });
  const matSprinkleB = makeMat('mat_candy_sprinkle_b', 'secondary_trim', {
    color: pal.sprinkleB, roughness: 0.30, metalness: 0.05
  });
  const matGlass = makeMat('mat_candy_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_candy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.peppermint_berry;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_candy_wafer) matByName.mat_candy_wafer.color.set(p.wafer);
    if (matByName.mat_candy_post) matByName.mat_candy_post.color.set(p.post);
    if (matByName.mat_candy_stripe) matByName.mat_candy_stripe.color.set(p.stripe);
    if (matByName.mat_candy_board) matByName.mat_candy_board.color.set(p.board);
    if (matByName.mat_candy_frosting) matByName.mat_candy_frosting.color.set(p.frosting);
    if (matByName.mat_candy_brass) matByName.mat_candy_brass.color.set(p.brass);
    if (matByName.mat_candy_sprinkle_a) matByName.mat_candy_sprinkle_a.color.set(p.sprinkleA);
    if (matByName.mat_candy_sprinkle_b) matByName.mat_candy_sprinkle_b.color.set(p.sprinkleB);
    if (matByName.mat_candy_glow) {
      matByName.mat_candy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_candy_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_candy_glow, gHex, 1.55);
    }
  });

  const postGroup = makeGroup('sign_post_cluster');
  animGroup.add(postGroup);

  const waferGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 1.02, L.plinthH * 0.25],
    [L.rPlinth * 0.96, L.plinthH * 0.85],
    [L.rPlinth * 0.86, L.plinthH],
    [0, L.plinthH]
  ], 18);
  const waferPlinth = markNamedPart(makeMesh('plinth_wafer_base', waferGeo, matWafer));
  postGroup.add(waferPlinth);
  waferGeo.dispose();

  const frostingGeo = makeLatheProfile([
    [0, L.plinthH * 0.72],
    [L.rFrosting, L.plinthH * 0.78],
    [L.rFrosting * 1.03, L.plinthH * 1.02],
    [L.rFrosting * 0.88, L.plinthH * 1.24],
    [L.rPostBase * 1.38, L.plinthH * 1.32],
    [0, L.plinthH * 1.32]
  ], 18);
  const frostingCap = markNamedPart(makeMesh('plinth_frosting_cap', frostingGeo, matFrosting));
  postGroup.add(frostingCap);
  frostingGeo.dispose();

  const dripGeo = makeSmoothBlob(0.056 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.2, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.85, seed: 11 });
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.28;
    const drip = makeMesh(`plinth_icing_drip_${i + 1}`, dripGeo, matFrosting);
    drip.position.set(Math.cos(ang) * (L.rFrosting * 0.96), L.plinthH * 0.76 - (i % 2) * 0.015 * S, Math.sin(ang) * (L.rFrosting * 0.96));
    drip.rotation.y = -ang;
    postGroup.add(drip);
  }
  dripGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH * 1.16],
    [L.rPostBase * 1.65, L.plinthH * 1.16],
    [L.rPostBase * 1.60, L.plinthH * 1.46],
    [L.rPostBase * 1.26, L.plinthH * 1.68],
    [0, L.plinthH * 1.68]
  ], 16));
  const flangeMesh = markNamedPart(makeMesh('post_base_flange', flangeGeo, matBrass));
  postGroup.add(flangeMesh);
  flangeGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const rivet = makeMesh(`flange_bolt_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (L.rPostBase * 1.42), L.plinthH * 1.46, Math.sin(ang) * (L.rPostBase * 1.42));
    postGroup.add(rivet);
  }

  const gumdropGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.062 * S, 0.032 * S],
    [0.044 * S, 0.072 * S],
    [0.018 * S, 0.092 * S],
    [0, 0.098 * S]
  ], 12);
  const gumdropCoords = [
    [1, 0.21 * S, L.plinthH * 1.06, 0.14 * S, matSprinkleA, 0.12],
    [2, -0.19 * S, L.plinthH * 1.06, 0.16 * S, matStripe, -0.10]
  ];
  for (const [idx, gx, gy, gz, gMat, tiltZ] of gumdropCoords) {
    const gum = makeMesh(`plinth_gumdrop_${idx}`, gumdropGeo, gMat);
    gum.position.set(gx, gy, gz);
    gum.rotation.z = tiltZ;
    postGroup.add(gum);
  }
  gumdropGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, L.postBaseY],
    [L.rPostBase, L.postBaseY],
    [L.rPostBase * 0.94, L.postBaseY + (L.postTopY - L.postBaseY) * 0.45],
    [L.rPostTop, L.postTopY],
    [0, L.postTopY]
  ], 16);
  const postMesh = markNamedPart(makeMesh('candy_post_core', postGeo, matPost));
  postGroup.add(postMesh);
  postGeo.dispose();

  const evalPostR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.postBaseY) / Math.max(0.01, L.postTopY - L.postBaseY)));
    return L.rPostBase * (1 - t) + L.rPostTop * t;
  };
  for (const [sIdx, startDeg] of [[1, 0], [2, 180]]) {
    const stripeGeo = wrapRibbonOnSurface(evalPostR, L.postBaseY + 0.08 * S, L.postTopY - 0.05 * S, {
      turns: 3.6,
      samples: 44,
      thickness: 0.012 * S,
      width: 0.042 * S,
      embed: 0.004 * S,
      startDeg,
      profile: 'strap'
    });
    const stripeMesh = makeMesh(`candy_post_stripe_${sIdx}`, stripeGeo, matStripe);
    postGroup.add(stripeMesh);
    stripeGeo.dispose();
  }

  const topCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.postTopY - 0.065 * S],
    [L.rPostTop * 1.38, L.postTopY - 0.065 * S],
    [L.rPostTop * 1.48, L.postTopY - 0.032 * S],
    [L.rPostTop * 1.32, L.postTopY + 0.012 * S],
    [0, L.postTopY + 0.012 * S]
  ], 16));
  const topCollar = markNamedPart(makeMesh('post_finial_collar', topCollarGeo, matBrass));
  postGroup.add(topCollar);
  topCollarGeo.dispose();

  const signCluster = makeGroup('arrow_boards_cluster');
  animGroup.add(signCluster);

  const SIGN_LABELS = ['CANDY LANE', 'SUGAR PLAZA', 'GUMMY PARK'];
  const topSignY = L.postTopY - 0.34 * S;
  const signStepY = 0.38 * S;
  const bulbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const bezelGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);
  const sprinkleGeo = makeRoundedBox(0.036 * S, 0.014 * S, 0.014 * S, 0.005 * S, 1, 2.2);
  const backStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.arrowW * 0.56, 0.052 * S, 0.018 * S, 0.006 * S, 1, 2.8));

  for (let i = 0; i < L.signCount; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    const boardY = topSignY - i * signStepY;
    const rPostAtY = evalPostR(boardY);
    const arrowGroup = makeGroup(`candy_arrow_tier_${i + 1}`);
    arrowGroup.position.set(0, boardY, 0);
    arrowGroup.rotation.set(0, (i % 2 === 0 ? 0.07 : -0.09) + (rand() - 0.5) * 0.04, (dir * 0.028) + (rand() - 0.5) * 0.02);
    signCluster.add(arrowGroup);

    const clampGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.arrowH * 0.30],
      [rPostAtY + 0.022 * S, -L.arrowH * 0.30],
      [rPostAtY + 0.028 * S, 0],
      [rPostAtY + 0.022 * S, L.arrowH * 0.30],
      [0, L.arrowH * 0.30]
    ], 16));
    const clampMesh = makeMesh(`arrow_clamp_${i + 1}`, clampGeo, matBrass);
    arrowGroup.add(clampMesh);
    clampGeo.dispose();

    const xTail = -L.arrowW * 0.42;
    const xNeck = L.arrowW * 0.24;
    const xTip = L.arrowW * 0.58;
    const yHalf = L.arrowH * 0.5;
    const yHeadHalf = L.arrowH * 0.68;

    const arrowPts = dir > 0
      ? [[xTail, -yHalf], [xNeck, -yHalf], [xNeck, -yHeadHalf], [xTip, 0], [xNeck, yHeadHalf], [xNeck, yHalf], [xTail, yHalf]]
      : [[-xTail, yHalf], [-xNeck, yHalf], [-xNeck, yHeadHalf], [-xTip, 0], [-xNeck, -yHeadHalf], [-xNeck, -yHalf], [-xTail, -yHalf]];

    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.arrowD, 0.014 * S, {
      axis: 'z',
      cornerRadius: 0.026 * S,
      bevelSegments: 2
    }));
    const arrowZ = rPostAtY + L.arrowD * 0.5 + 0.008 * S;
    const arrowX = dir * 0.05 * S;
    const arrowMat = i === 1 ? matStripe : matBoard;
    const arrowMesh = markNamedPart(makeMesh(`candy_arrow_board_${i + 1}`, arrowGeo, arrowMat));
    arrowMesh.position.set(arrowX, 0, arrowZ);
    arrowGroup.add(arrowMesh);
    arrowGeo.dispose();

    const backStrap = makeMesh(`arrow_back_strap_${i + 1}`, backStrapGeo, matBrass);
    backStrap.position.set(arrowX - dir * 0.06 * S, 0, arrowZ - L.arrowD * 0.5 - 0.006 * S);
    arrowGroup.add(backStrap);

    for (const sx of [-0.14 * S, 0.14 * S]) {
      const bRivet = makeMesh(`arrow_back_rivet_${i + 1}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bRivet.position.set(arrowX - dir * 0.06 * S + sx, 0, arrowZ - L.arrowD * 0.5 - 0.016 * S);
      arrowGroup.add(bRivet);
    }

    const icingStartX = arrowX + dir * (xTail + 0.04 * S);
    const icingEndX = arrowX + dir * (xNeck - 0.02 * S);
    const icingPts = [];
    for (let k = 0; k <= 6; k++) {
      const u = k / 6;
      const ix = icingStartX + (icingEndX - icingStartX) * u;
      const iy = yHalf + 0.004 * S + Math.sin(u * Math.PI * 3) * 0.012 * S;
      icingPts.push([ix, iy, arrowZ + 0.004 * S]);
    }
    const icingGeo = makeTaperedTube(icingPts, 0.026 * S, 16, 8, { profile: 'round' });
    const icingMesh = makeMesh(`arrow_icing_trim_${i + 1}`, icingGeo, matFrosting);
    arrowGroup.add(icingMesh);
    icingGeo.dispose();

    for (let s = 0; s < 3; s++) {
      const u = 0.2 + s * 0.3;
      const spr = makeMesh(`arrow_sprinkle_${i + 1}_${s + 1}`, sprinkleGeo, s % 2 === 0 ? matSprinkleA : matSprinkleB);
      spr.position.set(icingStartX + (icingEndX - icingStartX) * u, yHalf + 0.022 * S, arrowZ + 0.014 * S);
      spr.rotation.set(0.2, 0.5 * s, (s - 1) * 0.45);
      arrowGroup.add(spr);
    }

    const bulbAnchors = [
      [1, arrowX + dir * (xTip - 0.08 * S), 0],
      [2, arrowX + dir * (xNeck + 0.03 * S), yHeadHalf * 0.58],
      [3, arrowX + dir * (xNeck + 0.03 * S), -yHeadHalf * 0.58]
    ];
    for (const [bIdx, bx, by] of bulbAnchors) {
      const bezel = makeMesh(`arrow_bulb_bezel_${i + 1}_${bIdx}`, bezelGeo, matBrass);
      bezel.position.set(bx, by, arrowZ + L.arrowD * 0.5 + 0.002 * S);
      arrowGroup.add(bezel);

      const bulb = makeMesh(`arrow_bulb_${i + 1}_${bIdx}`, bulbGeo, matGlow, false);
      bulb.position.set(bx, by, arrowZ + L.arrowD * 0.5 + 0.010 * S);
      arrowGroup.add(bulb);
    }

    const labelText = SIGN_LABELS[i % SIGN_LABELS.length];
    const matSignDecal = makeCanvasDecal(`mat_candy_sign_decal_${i + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.decalBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E8';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);
      ctx2d.fillStyle = pal.decalText;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 192, roughness: 0.34, metalness: 0.08 });

    mountSurfaceDecal(`arrow_front_decal_${i + 1}`, arrowMesh, matSignDecal, [L.arrowW * 0.52, L.arrowH * 0.62], {
      face: '+z',
      offsetUV: [-dir * L.arrowW * 0.14, 0],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: arrowGroup
    });
  }

  rivetGeo.dispose();
  bulbGeo.dispose();
  bezelGeo.dispose();
  sprinkleGeo.dispose();
  backStrapGeo.dispose();

  let topSocketY = L.postTopY + 0.12 * S;
  let sideSocketPos = [-L.rPostTop * 1.4, L.postTopY - 0.18 * S, 0];

  if (L.hasTopLollipop) {
    const stickGeo = makeLatheProfile([
      [0, L.postTopY - 0.02 * S],
      [0.022 * S, L.postTopY - 0.02 * S],
      [0.022 * S, L.postTopY + 0.16 * S],
      [0, L.postTopY + 0.16 * S]
    ], 10);
    const stickMesh = makeMesh('lollipop_stick', stickGeo, matPost);
    postGroup.add(stickMesh);
    stickGeo.dispose();

    const lolliCenterY = L.postTopY + 0.14 * S + L.rLollipop;
    const discGeo = makeLatheProfile([
      [0, -0.042 * S],
      [L.rLollipop * 0.88, -0.042 * S],
      [L.rLollipop, -0.018 * S],
      [L.rLollipop, 0.018 * S],
      [L.rLollipop * 0.88, 0.042 * S],
      [0, 0.042 * S]
    ], 22);
    const discMesh = markNamedPart(makeMesh('lollipop_disc', discGeo, matPost));
    discMesh.rotation.x = Math.PI * 0.5;
    discMesh.position.set(0, lolliCenterY, 0);
    postGroup.add(discMesh);
    discGeo.dispose();

    for (const [fTag, fz] of [['f', 1], ['b', -1]]) {
      const spiralPts = [];
      for (let k = 0; k <= 26; k++) {
        const u = k / 26;
        const ang = u * Math.PI * 4.2;
        const rad = (0.028 + u * 0.155) * S;
        spiralPts.push([Math.cos(ang) * rad, lolliCenterY + Math.sin(ang) * rad, fz * 0.040 * S]);
      }
      const swirlGeo = makeTaperedTube(spiralPts, 0.016 * S, 28, 8, { profile: 'round' });
      const swirlMesh = makeMesh(`lollipop_swirl_${fTag}`, swirlGeo, matStripe);
      postGroup.add(swirlMesh);
      swirlGeo.dispose();

      const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
      const starMesh = makeMesh(`lollipop_star_core_${fTag}`, starGeo, matGlow, false);
      starMesh.position.set(0, lolliCenterY, fz * 0.046 * S);
      postGroup.add(starMesh);
      starGeo.dispose();
    }

    const armPts = [
      [-L.rPostTop * 0.65, L.lanternY, 0],
      [L.lanternX * 0.52, L.lanternY + 0.06 * S, 0],
      [L.lanternX, L.lanternY + 0.02 * S, 0],
      [L.lanternX, L.lanternY - 0.04 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.018 * S, 0.016 * S, 0.014 * S, 0.012 * S], 14, 8, { profile: 'round' });
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matBrass));
    postGroup.add(armMesh);
    armGeo.dispose();

    const lanternTopY = L.lanternY - 0.11 * S;
    const chainMesh = makeStrutBetween('lantern_chain', [L.lanternX, L.lanternY - 0.03 * S, 0], [L.lanternX, lanternTopY, 0], 0.008 * S, matBrass, {
      embed: 0.01 * S, radialSeg: 8, parent: postGroup
    });
    markNamedPart(chainMesh);

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternTopY - 0.035 * S],
      [0.072 * S, lanternTopY - 0.035 * S],
      [0.048 * S, lanternTopY],
      [0, lanternTopY + 0.018 * S]
    ], 12));
    postGroup.add(makeMesh('sugar_lantern_cap', lanCapGeo, matBrass));
    lanCapGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, lanternTopY - 0.165 * S],
      [0.056 * S, lanternTopY - 0.165 * S],
      [0.074 * S, lanternTopY - 0.100 * S],
      [0.058 * S, lanternTopY - 0.032 * S],
      [0, lanternTopY - 0.032 * S]
    ], 14);
    const lanGlass = markNamedPart(makeMesh('sugar_lantern_glass', lanGlassGeo, matGlass, false));
    postGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const lanCore = makeMesh('sugar_lantern_core', lanCoreGeo, matGlow, false);
    lanCore.position.set(L.lanternX, lanternTopY - 0.100 * S, 0);
    postGroup.add(lanCore);
    lanCoreGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, lanternTopY - 0.195 * S],
      [0.044 * S, lanternTopY - 0.185 * S],
      [0.064 * S, lanternTopY - 0.160 * S],
      [0, lanternTopY - 0.160 * S]
    ], 12));
    postGroup.add(makeMesh('sugar_lantern_base', lanBaseGeo, matBrass));
    lanBaseGeo.dispose();

    topSocketY = lolliCenterY + L.rLollipop;
    sideSocketPos = [L.lanternX, lanternTopY - 0.195 * S, 0];
  } else {
    const domeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.postTopY],
      [L.rPostTop * 1.15, L.postTopY],
      [L.rPostTop * 0.96, L.postTopY + 0.075 * S],
      [L.rPostTop * 0.42, L.postTopY + 0.125 * S],
      [0, L.postTopY + 0.135 * S]
    ], 14));
    const domeMesh = markNamedPart(makeMesh('post_finial_dome', domeGeo, matBrass));
    postGroup.add(domeMesh);
    domeGeo.dispose();

    const pearlGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const pearlMesh = makeMesh('post_finial_pearl', pearlGeo, matGlow, false);
    pearlMesh.position.set(0, L.postTopY + 0.155 * S, 0);
    postGroup.add(pearlMesh);
    pearlGeo.dispose();

    topSocketY = L.postTopY + 0.19 * S;
  }

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.postBaseY + 0.72 * S, evalPostR(L.postBaseY + 0.72 * S) + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, sideSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(postGroup, {
    name: 'col_candy_post',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(signCluster, {
    name: 'col_candy_arrows',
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