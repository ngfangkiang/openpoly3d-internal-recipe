// Asset: squeezed_toothpaste_tube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial vinyl-chibi squeezed toothpaste tube showcase with sculpted pinch-loft, threaded nozzle, resting ribbed cap, swirled paste ribbon, and optional vanity display tray.

export const meta = {
  id: 'squeezed_toothpaste_tube',
  name: 'Squeezed Toothpaste Tube',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_counter', 'customizable_colorway'],
  sceneTags: ['bathroom', 'toothpaste', 'tube', 'product', 'ecommerce', 'everyday', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top floating anchor for product callouts, badges, or price tags',
    nozzle_tip: 'Dispensing nozzle tip anchor for paste or freshness VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_fresh',
      options: ['mint_fresh', 'berry_sparkle', 'charcoal_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    squeezeAmount: {
      type: 'number',
      group: 'proportion',
      default: 0.65,
      min: 0.25,
      max: 0.95,
      step: 0.05
    },
    hasPasteRibbon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDisplayTray: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mint Fresh Hero Tube',
      values: { colorway: 'mint_fresh', accentColor: '', squeezeAmount: 0.65, hasPasteRibbon: true, hasDisplayTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Nearly Empty Berry Tube',
      values: { colorway: 'berry_sparkle', accentColor: '', squeezeAmount: 0.90, hasPasteRibbon: false, hasDisplayTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Plump Family-Size Showcase',
      values: { colorway: 'mint_fresh', accentColor: '', squeezeAmount: 0.30, hasPasteRibbon: true, hasDisplayTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Charcoal Pro Night Display',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', squeezeAmount: 0.70, hasPasteRibbon: true, hasDisplayTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Countertop Bare Tube',
      values: { colorway: 'charcoal_pro', accentColor: '#FF9E2C', squeezeAmount: 0.50, hasPasteRibbon: true, hasDisplayTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_electric_toothbrush',
    'ceramic_rinse_tumbler',
    'mint_mouthwash_bottle',
    'foaming_soap_dispenser'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeCurvedPatch, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_fresh', 'berry_sparkle', 'charcoal_pro'], 'mint_fresh');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const squeezeAmount = clamp(options.squeezeAmount, 0.25, 0.95, 0.65);
  const hasPasteRibbon = options.hasPasteRibbon !== undefined ? Boolean(options.hasPasteRibbon) : true;
  const hasDisplayTray = options.hasDisplayTray !== undefined ? Boolean(options.hasDisplayTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, squeezeAmount, hasPasteRibbon, hasDisplayTray, nightMode, scale: S
  });

  const PALETTES = {
    mint_fresh: {
      body: '#F2F7FA', brand: '#1FA98B', cap: '#E8F0F5', capGrip: '#D0DEE6',
      paste: '#FAFDFF', stripeA: '#00C8A0', stripeB: '#2F80ED',
      tray: '#2D3540', metal: '#C6D0DA', glow: '#00E5FF', labelText: 'MINT PRO+'
    },
    berry_sparkle: {
      body: '#FFF5F8', brand: '#E0467A', cap: '#FCE4EC', capGrip: '#E9C3D2',
      paste: '#FFF8FB', stripeA: '#FF4F8B', stripeB: '#8E62FF',
      tray: '#342A36', metal: '#D4B8C4', glow: '#FF3B6B', labelText: 'BERRY FRESH'
    },
    charcoal_pro: {
      body: '#2C323B', brand: '#3A86FF', cap: '#22272F', capGrip: '#1A1E24',
      paste: '#E4EAF0', stripeA: '#232931', stripeB: '#00D4FF',
      tray: '#20252C', metal: '#B8C4D0', glow: '#00E5FF', labelText: 'CARBON MAX'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_fresh;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const trayFootH = hasDisplayTray ? 0.026 * S : 0;
  const trayH = hasDisplayTray ? 0.072 * S : 0;
  const trayRecessD = hasDisplayTray ? 0.022 * S : 0;
  const floorY = hasDisplayTray ? (trayFootH + trayH - trayRecessD) : 0;

  const rTube = 0.135 * S;
  const tubeLen = 0.96 * S;
  const halfLen = tubeLen * 0.5;
  const tubeCenterY = floorY + rTube + (hasDisplayTray ? 0.016 * S : 0);
  const rNeck = 0.048 * S;
  const rNozzle = 0.034 * S;
  const nozzleLen = 0.115 * S;
  const shoulderEndX = halfLen;
  const nozzleTipX = shoulderEndX + nozzleLen - 0.014 * S;
  const rCap = 0.078 * S;
  const capH = 0.118 * S;
  const trayW = 1.48 * S;
  const trayD = 0.64 * S;

  const L = strictLayout({
    S, trayFootH, trayH, trayRecessD, floorY,
    rTube, tubeLen, halfLen, tubeCenterY, rNeck, rNozzle, nozzleLen,
    shoulderEndX, nozzleTipX, rCap, capH, trayW, trayD,
    sq: squeezeAmount,
    capX: shoulderEndX + 0.08 * S,
    capZ: 0.165 * S
  });

  const matBody = makeMat('mat_tube_body', 'primary_surface', {
    color: pal.body, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matBrand = makeMat('mat_tube_accent', 'secondary_trim', {
    color: pal.brand, roughness: 0.34, metalness: 0.10, hdrClearcoat: 0.40
  });
  const matCap = makeMat('mat_cap_plastic', 'secondary_trim', {
    color: pal.cap, roughness: 0.44, metalness: 0.04
  });
  const matCapGrip = makeMat('mat_cap_grip', 'secondary_trim', {
    color: pal.capGrip, roughness: 0.62, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matPaste = makeMat('mat_paste_white', 'organic_skin', {
    color: pal.paste, roughness: 0.14, metalness: 0.02, hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
  });
  const matStripeA = makeMat('mat_paste_stripe_a', 'cloth_accent', {
    color: pal.stripeA, roughness: 0.10, metalness: 0.05, hdrClearcoat: 0.90, hdrClearcoatRoughness: 0.08
  });
  const matStripeB = makeMat('mat_paste_stripe_b', 'cloth_accent', {
    color: pal.stripeB, roughness: 0.12, metalness: 0.05, hdrClearcoat: 0.88, hdrClearcoatRoughness: 0.10
  });
  const matTray = makeMat('mat_tray_base', 'stone_mineral', {
    color: pal.tray, roughness: 0.84, metalness: 0.03, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_metal_trim', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBore = makeMat('mat_nozzle_bore', 'secondary_trim', {
    color: '#171C22', roughness: 0.78, metalness: 0.04
  });
  const matGlow = makeMat('mat_sparkle_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_fresh;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tube_body) matByName.mat_tube_body.color.set(p.body);
    if (matByName.mat_tube_accent) matByName.mat_tube_accent.color.set(p.brand);
    if (matByName.mat_cap_plastic) matByName.mat_cap_plastic.color.set(p.cap);
    if (matByName.mat_cap_grip) matByName.mat_cap_grip.color.set(p.capGrip);
    if (matByName.mat_paste_white) matByName.mat_paste_white.color.set(p.paste);
    if (matByName.mat_paste_stripe_a) matByName.mat_paste_stripe_a.color.set(p.stripeA);
    if (matByName.mat_paste_stripe_b) matByName.mat_paste_stripe_b.color.set(p.stripeB);
    if (matByName.mat_tray_base) matByName.mat_tray_base.color.set(p.tray);
    if (matByName.mat_metal_trim) matByName.mat_metal_trim.color.set(p.metal);
    if (matByName.mat_sparkle_glow) {
      matByName.mat_sparkle_glow.color.set(g);
      setDayEmissive(matByName.mat_sparkle_glow, g, 0.28);
      setNightEmissive(matByName.mat_sparkle_glow, g, 1.45);
    }
  });

  // 1. Optional Vanity Display Tray & Spec Plaque
  if (hasDisplayTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.052 * S, L.trayRecessD, 0.015 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('vanity_display_tray', trayGeo, matTray));
    trayMesh.position.set(0.06 * S, L.trayFootH + L.trayH * 0.5, 0.02 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = makeRoundedBox(0.11 * S, L.trayFootH, 0.11 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(0.06 * S + sx * (L.trayW * 0.42), L.trayFootH * 0.5, 0.02 * S + sz * (L.trayD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const chockGeo = makeRoundedBox(0.055 * S, 0.038 * S, L.rTube * 1.65, 0.010 * S, 2, 2.4);
    for (const [ci, cx] of [[1, -0.20 * S], [2, 0.24 * S]]) {
      const chock = makeMesh(`tube_cradle_chock_${ci}`, chockGeo, matMetal);
      chock.position.set(cx, L.floorY + 0.016 * S, 0);
      animGroup.add(chock);
    }
    chockGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'tray_spec_plaque_bezel',
      makeRoundedBox(0.36 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.6),
      matMetal
    ));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.010 * S, [-0.12 * S, -0.004 * S, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_tube_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121821';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.labelText, 32, h * 0.42, w - 120);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('FLUORIDE GEL  120g', 32, h * 0.74, w - 120);
      ctx2d.fillRect(w - 64, h * 0.28, 28, h * 0.44);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('tray_spec_plaque_face', plaqueBezel, matPlaque, [0.31 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 2. Primary Sculpted Squeezed Toothpaste Tube Body (Loft along +X)
  const sq = L.sq;
  const tubePath = [
    [-L.halfLen, L.tubeCenterY + 0.032 * S * sq, 0],
    [-L.halfLen * 0.72, L.tubeCenterY - 0.010 * S * sq, 0],
    [-L.halfLen * 0.34, L.tubeCenterY - 0.026 * S * sq, 0],
    [L.halfLen * 0.08, L.tubeCenterY + 0.012 * S, 0],
    [L.halfLen * 0.58, L.tubeCenterY + 0.004 * S, 0],
    [L.halfLen * 0.84, L.tubeCenterY, 0],
    [L.shoulderEndX, L.tubeCenterY, 0]
  ];
  const tubeStations = [
    { t: 0.00, profile: 'rect', scaleX: 0.018 * S, scaleY: L.rTube * 1.48 },
    { t: 0.15, profile: 'rect', scaleX: L.rTube * (0.48 - 0.28 * sq), scaleY: L.rTube * (1.36 + 0.12 * sq) },
    { t: 0.34, profile: 'circle', scaleX: L.rTube * (0.64 - 0.40 * sq), scaleY: L.rTube * (1.28 + 0.20 * sq) },
    { t: 0.56, profile: 'circle', scaleX: L.rTube * (0.98 + 0.08 * sq), scaleY: L.rTube * (1.04 - 0.04 * sq) },
    { t: 0.78, profile: 'circle', scaleX: L.rTube * 0.96, scaleY: L.rTube * 0.96 },
    { t: 0.92, profile: 'circle', scaleX: L.rTube * 0.56, scaleY: L.rTube * 0.56 },
    { t: 1.00, profile: 'circle', scaleX: L.rNeck * 1.15, scaleY: L.rNeck * 1.15 }
  ];
  const tubeGeo = makeLoftSurface(tubePath, tubeStations, {
    tubularSeg: 26, radialSeg: 20, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothStep: true, smoothCapNormals: true
  });
  const tubeMesh = markNamedPart(makeMesh('toothpaste_tube_body', tubeGeo, matBody));
  animGroup.add(tubeMesh);
  tubeGeo.dispose();

  // 3. Crimped Tail Seal + 6 Vertical Crimp Ridges + Squeeze Crease Ribs
  const crimpY = L.tubeCenterY + 0.032 * S * sq;
  const crimpBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, L.rTube * 2.98, 0.007 * S, 2, 2.5));
  const crimpBar = markNamedPart(makeMesh('tube_tail_crimp_bar', crimpBarGeo, matMetal));
  crimpBar.position.set(-L.halfLen - 0.012 * S, crimpY, 0);
  crimpBar.rotation.z = -0.14 * sq;
  animGroup.add(crimpBar);
  crimpBarGeo.dispose();

  const ridgeGeo = makeRoundedBox(0.036 * S, 0.040 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const zPos = (-0.5 + (i + 0.5) / 6) * (L.rTube * 2.65);
    const ridge = makeMesh(`tube_crimp_ridge_${i + 1}`, ridgeGeo, matBrand);
    ridge.position.set(-L.halfLen - 0.012 * S, crimpY, zPos);
    ridge.rotation.z = -0.14 * sq;
    animGroup.add(ridge);
  }
  ridgeGeo.dispose();

  // Sculpted hand-squeeze crease ribs & tail fold along the pinched belly
  const pinchZ = L.rTube * (1.24 + 0.18 * sq);
  const creasePtsTop = [
    [-L.halfLen * 0.68, L.tubeCenterY + L.rTube * (0.34 - 0.20 * sq), -pinchZ * 0.72],
    [-L.halfLen * 0.36, L.tubeCenterY + L.rTube * (0.44 - 0.30 * sq), 0],
    [-L.halfLen * 0.64, L.tubeCenterY + L.rTube * (0.34 - 0.20 * sq), pinchZ * 0.72]
  ];
  const creaseTopGeo = makeTaperedTube(creasePtsTop, [0.008 * S, 0.016 * S, 0.008 * S], 12, 8);
  animGroup.add(makeMesh('tube_squeeze_crease_top', creaseTopGeo, matBrand));
  creaseTopGeo.dispose();

  const creasePtsBot = [
    [-L.halfLen * 0.62, L.tubeCenterY - L.rTube * (0.34 - 0.18 * sq), -pinchZ * 0.68],
    [-L.halfLen * 0.30, L.tubeCenterY - L.rTube * (0.42 - 0.26 * sq), 0],
    [-L.halfLen * 0.58, L.tubeCenterY - L.rTube * (0.34 - 0.18 * sq), pinchZ * 0.68]
  ];
  const creaseBotGeo = makeTaperedTube(creasePtsBot, [0.008 * S, 0.014 * S, 0.008 * S], 12, 8);
  animGroup.add(makeMesh('tube_squeeze_crease_bot', creaseBotGeo, matBrand));
  creaseBotGeo.dispose();

  const tailRollGeo = makeRoundedBox(0.036 * S, 0.044 * S, L.rTube * 2.86, 0.014 * S, 2, 2.4);
  const tailRoll = makeMesh('tube_tail_fold_roll', tailRollGeo, matBody);
  tailRoll.position.set(-L.halfLen * 0.84, L.tubeCenterY + 0.016 * S * sq, 0);
  animGroup.add(tailRoll);
  tailRollGeo.dispose();

  // 4. Conformed Front Brand Label & Rear Ingredients Panel (Front + Back 3/4 Polish)
  const rLabel = L.rTube * 0.99;
  const matFrontLabel = makeCanvasDecal('mat_tube_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.brand;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, h * 0.72, w, h * 0.28);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.52, w, h * 0.78);
    ctx2d.lineTo(w, h * 0.86);
    ctx2d.quadraticCurveTo(w * 0.45, h * 0.64, 0, h * 0.82);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 76px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelText, w * 0.5, h * 0.34, w - 48);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillStyle = pal.brand;
    ctx2d.fillText('TRIPLE ACTION ENAMEL CARE', w * 0.5, h * 0.88, w - 48);
  }, { width: 512, height: 256, roughness: 0.26, metalness: 0.08 });

  const matBackLabel = makeCanvasDecal('mat_tube_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.body;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brand;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.brand;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'top';
    ctx2d.fillText('DRUG FACTS', 32, 28, w - 64);
    ctx2d.fillStyle = '#4B5563';
    for (let r = 0; r < 4; r++) {
      ctx2d.fillRect(32, 82 + r * 24, w - 180, 10);
    }
    ctx2d.fillStyle = '#111827';
    for (let b = 0; b < 14; b++) {
      const bw = (b % 3 === 0) ? 7 : 3;
      ctx2d.fillRect(w - 134 + b * 8, 76, bw, 118);
    }
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.04 });

  const labelPatchGeo = makeCurvedPatch(0.30 * S, L.rTube * 1.12, 0.005 * S, 0, 1.0 / rLabel, { segX: 8, segY: 10 });
  const frontLabel = markNamedPart(makeMesh('tube_brand_label_front', labelPatchGeo, matFrontLabel));
  frontLabel.position.set(0.14 * S, L.tubeCenterY + 0.008 * S, rLabel + 0.004 * S);
  animGroup.add(frontLabel);

  const backLabel = makeMesh('tube_ingredients_label_back', labelPatchGeo, matBackLabel);
  backLabel.position.set(0.14 * S, L.tubeCenterY + 0.008 * S, -(rLabel + 0.004 * S));
  backLabel.rotation.y = Math.PI;
  animGroup.add(backLabel);
  labelPatchGeo.dispose();

  // 5. Shoulder Collar, Threaded Nozzle & Dark Bore
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rTube * 0.62, 0], [L.rTube * 0.62, 0.018 * S],
    [L.rNeck * 1.25, 0.036 * S], [L.rNeck * 1.18, 0.050 * S], [0, 0.050 * S]
  ], 18);
  const shoulderCollar = markNamedPart(makeMesh('tube_shoulder_collar', collarGeo, matBrand));
  shoulderCollar.rotation.z = -Math.PI * 0.5;
  shoulderCollar.position.set(L.shoulderEndX - 0.046 * S, L.tubeCenterY, 0);
  animGroup.add(shoulderCollar);
  collarGeo.dispose();

  const nozzleProfile = [
    [0, 0], [L.rNeck, 0], [L.rNeck, 0.016 * S],
    [L.rNeck * 1.08, 0.026 * S], [L.rNeck * 0.94, 0.036 * S],
    [L.rNeck * 1.08, 0.050 * S], [L.rNeck * 0.94, 0.060 * S],
    [L.rNeck * 1.08, 0.074 * S], [L.rNeck * 0.92, 0.084 * S],
    [L.rNozzle * 1.12, 0.098 * S], [L.rNozzle, L.nozzleLen], [0, L.nozzleLen]
  ];
  const nozzleGeo = makeLatheProfile(nozzleProfile, 18);
  const nozzleMesh = markNamedPart(makeMesh('tube_threaded_nozzle', nozzleGeo, matCap));
  nozzleMesh.rotation.z = -Math.PI * 0.5;
  nozzleMesh.position.set(L.shoulderEndX - 0.014 * S, L.tubeCenterY, 0);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(L.rNozzle * 0.68, L.rNozzle * 0.68, 0.012 * S, 10);
  const boreMesh = makeMesh('tube_nozzle_bore', boreGeo, matBore);
  boreMesh.rotation.z = -Math.PI * 0.5;
  boreMesh.position.set(L.nozzleTipX - 0.002 * S, L.tubeCenterY, 0);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  // 6. Resting Ribbed Cap Assembly (Beside Nozzle on Floor/Tray)
  const capGroupY = L.floorY;
  const capBodyGeo = makeLatheProfile([
    [0, 0], [L.rCap * 0.94, 0], [L.rCap, 0.014 * S],
    [L.rCap, L.capH * 0.82], [L.rCap * 0.90, L.capH], [0, L.capH]
  ], 18);
  const capBody = markNamedPart(makeMesh('toothpaste_cap_body', capBodyGeo, matCap));
  capBody.position.set(L.capX, capGroupY, L.capZ);
  animGroup.add(capBody);
  capBodyGeo.dispose();

  const capCollarGeo = makeLatheProfile([
    [0, 0], [L.rCap * 1.06, 0], [L.rCap * 1.06, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const capCollar = makeMesh('toothpaste_cap_base_collar', capCollarGeo, matBrand);
  capCollar.position.set(L.capX, capGroupY + 0.006 * S, L.capZ);
  animGroup.add(capCollar);
  capCollarGeo.dispose();

  const capTopGeo = makeLatheProfile([
    [0, 0], [L.rCap * 0.72, 0], [L.rCap * 0.66, 0.014 * S], [0, 0.014 * S]
  ], 14);
  const capTop = makeMesh('toothpaste_cap_medallion', capTopGeo, matMetal);
  capTop.position.set(L.capX, capGroupY + L.capH - 0.004 * S, L.capZ);
  animGroup.add(capTop);
  capTopGeo.dispose();

  const capRibGeo = makeRoundedBox(0.014 * S, L.capH * 0.72, 0.016 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const rib = makeMesh(`toothpaste_cap_rib_${i + 1}`, capRibGeo, matCapGrip);
    rib.position.set(
      L.capX + Math.cos(ang) * (L.rCap + 0.003 * S),
      capGroupY + L.capH * 0.48,
      L.capZ + Math.sin(ang) * (L.rCap + 0.003 * S)
    );
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  capRibGeo.dispose();

  // 7. Swirled Glossy Toothpaste Ribbon (Conditional Structure Knob)
  if (hasPasteRibbon) {
    const pastePts = [
      [L.nozzleTipX - 0.016 * S, L.tubeCenterY, 0],
      [L.nozzleTipX + 0.055 * S, L.tubeCenterY + 0.018 * S, -0.015 * S],
      [L.nozzleTipX + 0.135 * S, L.tubeCenterY - 0.012 * S, -0.055 * S],
      [L.nozzleTipX + 0.185 * S, L.tubeCenterY - 0.055 * S, -0.020 * S],
      [L.nozzleTipX + 0.155 * S, L.tubeCenterY - 0.025 * S, 0.032 * S],
      [L.nozzleTipX + 0.215 * S, L.tubeCenterY + 0.018 * S, 0.018 * S]
    ];
    const pasteRadii = [L.rNozzle * 0.72, L.rNozzle * 0.92, L.rNozzle * 1.15, L.rNozzle * 1.12, L.rNozzle * 0.85, 0.008 * S];
    const pasteGeo = makeTaperedTube(pastePts, pasteRadii, 24, 12);
    const pasteMesh = markNamedPart(makeMesh('toothpaste_ribbon_main', pasteGeo, matPaste));
    animGroup.add(pasteMesh);
    pasteGeo.dispose();

    const stripeAPts = pastePts.map(([px, py, pz], idx) => [
      px, py + 0.014 * S * (idx < 5 ? 1 : 0.3), pz + 0.012 * S * Math.cos(idx * 0.9)
    ]);
    const stripeAGeo = makeTaperedTube(stripeAPts, pasteRadii.map((r) => r * 0.44), 22, 8);
    animGroup.add(makeMesh('toothpaste_ribbon_stripe_a', stripeAGeo, matStripeA));
    stripeAGeo.dispose();

    const stripeBPts = pastePts.map(([px, py, pz], idx) => [
      px, py - 0.010 * S * (idx < 5 ? 1 : 0.3), pz - 0.014 * S * Math.sin(idx * 0.9 + 0.6)
    ]);
    const stripeBGeo = makeTaperedTube(stripeBPts, pasteRadii.map((r) => r * 0.40), 22, 8);
    animGroup.add(makeMesh('toothpaste_ribbon_stripe_b', stripeBGeo, matStripeB));
    stripeBGeo.dispose();
  }

  // 8. Floating Mint Freshness Sparkle Core (`core_pivot` with idleMotion)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.nozzleTipX + 0.08 * S, L.tubeCenterY + L.rTube + 0.08 * S, -0.02 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.85 }
  }));
  const starGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const starDefs = [
    ['freshness_sparkle_main', [0, 0, 0], 1.0],
    ['freshness_sparkle_sub_1', [-0.075 * S, 0.035 * S, 0.030 * S], 0.58],
    ['freshness_sparkle_sub_2', [0.068 * S, -0.024 * S, -0.035 * S], 0.48]
  ];
  for (const [sName, sPos, sScale] of starDefs) {
    const star = makeMesh(sName, starGeo, matGlow, false);
    star.position.set(sPos[0], sPos[1], sPos[2]);
    star.scale.set(sScale, sScale * 1.35, sScale);
    star.userData.allowFloat = true;
    corePivot.add(star);
  }
  starGeo.dispose();

  // 9. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.tubeCenterY + L.rTube + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('nozzle_tip', animGroup, [L.nozzleTipX, L.tubeCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_toothpaste_main',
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