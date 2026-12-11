// Asset: toothpaste_tube | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: Stand-up squeeze toothpaste tube (lathe cap -> lofted oval-to-crimp body -> ribbed crimp seal)
// with 512px front/back branding decals, optional studio display plinth, porcelain swirl dish, and freshness orbit.

export const meta = {
  id: 'toothpaste_tube',
  name: 'Mint Fresh Toothpaste Tube',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['toothpaste', 'bathroom', 'hygiene', 'ecommerce', 'product', 'cosmetics', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top crimped seal for floating price tag, product badge, or freshness callout'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_fresh',
      options: ['mint_fresh', 'charcoal_pro', 'berry_kids']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.85,
      max: 1.25,
      step: 0.05
    },
    capStyle: {
      type: 'select',
      group: 'structure',
      default: 'flip_top',
      options: ['flip_top', 'ribbed_screw']
    },
    hasDisplayStand: {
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
      label: 'Mint Fresh Studio Hero',
      values: { colorway: 'mint_fresh', accentColor: '', tubeHeight: 1.04, capStyle: 'flip_top', hasDisplayStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Travel Berry Tube',
      values: { colorway: 'berry_kids', accentColor: '', tubeHeight: 0.85, capStyle: 'ribbed_screw', hasDisplayStand: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Family Size Mint Display',
      values: { colorway: 'mint_fresh', accentColor: '', tubeHeight: 1.25, capStyle: 'flip_top', hasDisplayStand: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Charcoal Pro Night Showcase',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', tubeHeight: 1.08, capStyle: 'flip_top', hasDisplayStand: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Charcoal Screw-Cap Edition',
      values: { colorway: 'charcoal_pro', accentColor: '#FF9E2C', tubeHeight: 1.00, capStyle: 'ribbed_screw', hasDisplayStand: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'electric_toothbrush_stand',
    'mouthwash_dispenser_bottle',
    'ceramic_bathroom_tumbler',
    'dental_floss_compact_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_fresh', 'charcoal_pro', 'berry_kids'], 'mint_fresh');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeHeight = clamp(options.tubeHeight, 0.85, 1.25, 1.04);
  const capStyle = pick(options.capStyle, ['flip_top', 'ribbed_screw'], 'flip_top');
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeHeight, capStyle, hasDisplayStand, nightMode, scale: S
  });

  const PALETTES = {
    mint_fresh: {
      tube: '#F4FAFD',
      cap: '#1C6FE0',
      foil: '#C8D6E2',
      plinth: '#232A34',
      pasteBase: '#FFFFFF',
      stripeA: '#19C2B8',
      stripeB: '#2673E8',
      dish: '#EAF2F7',
      glow: '#00E5FF',
      brandTitle: 'FRESH MINT',
      brandSub: 'CAVITY SHIELD • 150g',
      labelBg: '#F4FAFD',
      labelBand: '#1C6FE0',
      labelWave: '#19C2B8'
    },
    charcoal_pro: {
      tube: '#252B33',
      cap: '#161A20',
      foil: '#D4A24C',
      plinth: '#1B1F26',
      pasteBase: '#303640',
      stripeA: '#00E5FF',
      stripeB: '#DCE6F0',
      dish: '#D8DEE6',
      glow: '#00E5FF',
      brandTitle: 'CHARCOAL PRO',
      brandSub: 'ENAMEL POLISH • 140g',
      labelBg: '#252B33',
      labelBand: '#D4A24C',
      labelWave: '#00E5FF'
    },
    berry_kids: {
      tube: '#FFF4F7',
      cap: '#E04878',
      foil: '#D8E0EA',
      plinth: '#2D2538',
      pasteBase: '#FFF8FA',
      stripeA: '#FF5E92',
      stripeB: '#7B61FF',
      dish: '#F7EEF5',
      glow: '#FF3B6B',
      brandTitle: 'BERRY SPARKLE',
      brandSub: 'GENTLE FLUORIDE • 110g',
      labelBg: '#FFF4F7',
      labelBand: '#E04878',
      labelWave: '#7B61FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_fresh;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const plinthH = hasDisplayStand ? 0.14 * S : 0;
  const footH = hasDisplayStand ? 0.024 * S : 0;
  const standTopY = footH + plinthH;
  const capH = (capStyle === 'flip_top' ? 0.165 : 0.150) * S;
  const rCap = 0.132 * S;
  const capTopY = standTopY + capH;
  const bodyH = (tubeHeight - 0.24) * S;
  const tubeW = 0.36 * S;
  const tubeD = 0.24 * S;
  const tubeBaseY = capTopY - 0.014 * S;
  const crimpH = 0.068 * S;
  const crimpBotY = tubeBaseY + bodyH - 0.012 * S;
  const crimpTopY = crimpBotY + crimpH;
  const rDish = 0.112 * S;
  const dishX = rCap + rDish + 0.052 * S;
  const plinthW = 0.94 * S;
  const plinthD = 0.54 * S;
  const rOrbit = 0.34 * S;

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    footH,
    standTopY,
    capH,
    rCap,
    capTopY,
    bodyH,
    tubeW,
    tubeD,
    tubeBaseY,
    crimpH,
    crimpBotY,
    crimpTopY,
    rDish,
    dishX,
    rOrbit
  });

  const matTube = makeMat('mat_tube_body', 'primary_surface', {
    color: pal.tube,
    roughness: 0.30,
    metalness: 0.04,
    hdrClearcoat: 0.72,
    hdrClearcoatRoughness: 0.14
  });
  const matCap = makeMat('mat_cap_plastic', 'secondary_trim', {
    color: pal.cap,
    roughness: 0.42,
    metalness: 0.04,
    hdrClearcoat: 0.35
  });
  const matFoil = makeMat('mat_metal_foil', 'metal_hardware', {
    color: pal.foil,
    roughness: 0.22,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matPlinth = makeMat('mat_plinth_base', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.84,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matDish = makeMat('mat_ceramic_dish', 'stone_mineral', {
    color: pal.dish,
    roughness: 0.24,
    metalness: 0.04,
    hdrClearcoat: 0.55
  });
  const matPasteBase = makeMat('mat_paste_white', 'primary_surface', {
    color: pal.pasteBase,
    roughness: 0.14,
    metalness: 0.02,
    hdrClearcoat: 0.88,
    hdrClearcoatRoughness: 0.10
  });
  const matPasteStripeA = makeMat('mat_paste_stripe_a', 'secondary_trim', {
    color: pal.stripeA,
    roughness: 0.12,
    metalness: 0.06,
    hdrClearcoat: 0.90
  });
  const matPasteStripeB = makeMat('mat_paste_stripe_b', 'secondary_trim', {
    color: pal.stripeB,
    roughness: 0.12,
    metalness: 0.06,
    hdrClearcoat: 0.90
  });
  const matGlow = makeMat('mat_fresh_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_fresh;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tube_body) matByName.mat_tube_body.color.set(p.tube);
    if (matByName.mat_cap_plastic) matByName.mat_cap_plastic.color.set(p.cap);
    if (matByName.mat_metal_foil) matByName.mat_metal_foil.color.set(p.foil);
    if (matByName.mat_plinth_base) matByName.mat_plinth_base.color.set(p.plinth);
    if (matByName.mat_ceramic_dish) matByName.mat_ceramic_dish.color.set(p.dish);
    if (matByName.mat_paste_white) matByName.mat_paste_white.color.set(p.pasteBase);
    if (matByName.mat_paste_stripe_a) matByName.mat_paste_stripe_a.color.set(p.stripeA);
    if (matByName.mat_paste_stripe_b) matByName.mat_paste_stripe_b.color.set(p.stripeB);
    if (matByName.mat_fresh_glow) {
      matByName.mat_fresh_glow.color.set(gHex);
      setDayEmissive(matByName.mat_fresh_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_fresh_glow, gHex, 1.40);
    }
  });

  // 1. Optional Studio Display Stand, Front Spec Plaque, Porcelain Paste Swirl Dish & Water Droplets
  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, roleProfile.smoothness);
    const plinthMesh = markNamedPart(makeMesh('showcase_plinth', plinthGeo, matPlinth));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.10 * S, L.footH + 0.008 * S, 0.10 * S, 0.010 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFoil);
        foot.position.set(sx * (L.plinthW * 0.41), L.footH * 0.5 + 0.002 * S, sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plinthTrimGeo = makeRoundedBox(L.plinthW + 0.014 * S, 0.020 * S, L.plinthD + 0.014 * S, 0.014 * S, 2, roleProfile.smoothness);
    const plinthTrim = makeMesh('plinth_trim_band', plinthTrimGeo, matFoil);
    plinthTrim.position.set(0, L.footH + L.plinthH * 0.84, 0);
    animGroup.add(plinthTrim);
    plinthTrimGeo.dispose();

    const glowStripGeo = makeRoundedBox(L.plinthW * 0.72, 0.012 * S, 0.016 * S, 0.005 * S, 2, 2.4);
    const glowStrip = makeMesh('plinth_glow_strip', glowStripGeo, matGlow, false);
    glowStrip.position.set(0, L.footH + L.plinthH * 0.18, L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(glowStrip);
    glowStripGeo.dispose();

    const plaqueBezelGeo = makeRoundedBox(0.32 * S, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.6);
    const plaqueBezel = markNamedPart(makeMesh('showcase_plaque_bezel', plaqueBezelGeo, matFoil));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0.004 * S, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_toothpaste_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#101620';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.brandTitle, w * 0.5, h * 0.38, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(pal.brandSub, w * 0.5, h * 0.72, w - 56);
    }, {
      width: 512,
      height: 160,
      roughness: 0.24,
      metalness: 0.10,
      dayEmissive: glowHex,
      dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex,
      nightEmissiveIntensity: 1.25,
      nightUseAccent: true
    });
    mountSurfaceDecal('showcase_plaque_face', plaqueBezel, matPlaque, [0.275 * S, 0.064 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Porcelain sample dish + sculpted 3-stripe glossy toothpaste swirl on +X side of plinth
    const dishGeo = makeLatheProfile([
      [0, 0],
      [L.rDish * 0.72, 0],
      [L.rDish * 0.96, 0.014 * S],
      [L.rDish, 0.032 * S],
      [L.rDish * 0.88, 0.036 * S],
      [L.rDish * 0.74, 0.018 * S],
      [0, 0.014 * S]
    ], 24);
    const dishMesh = markNamedPart(makeMesh('paste_sample_dish', dishGeo, matDish));
    dishMesh.position.set(L.dishX, L.standTopY - 0.004 * S, 0.03 * S);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const swirlPts = [];
    const swirlRadii = [];
    const stripeAPts = [];
    const stripeBPts = [];
    const swirlSteps = 18;
    for (let i = 0; i <= swirlSteps; i++) {
      const t = i / swirlSteps;
      const ang = t * Math.PI * 2.45;
      const rLoop = L.rDish * 0.54 * (1 - t * 0.82);
      const yLift = 0.022 * S + t * 0.115 * S + Math.sin(t * Math.PI) * 0.018 * S;
      const px = Math.cos(ang) * rLoop;
      const pz = Math.sin(ang) * rLoop;
      swirlPts.push([px, yLift, pz]);
      swirlRadii.push((0.024 - t * 0.016) * S);
      stripeAPts.push([px + Math.cos(ang) * 0.009 * S, yLift + 0.006 * S, pz + Math.sin(ang) * 0.009 * S]);
      stripeBPts.push([px - Math.cos(ang) * 0.008 * S, yLift + 0.008 * S, pz - Math.sin(ang) * 0.008 * S]);
    }
    const swirlMainGeo = makeTaperedTube(swirlPts, swirlRadii, 24, 10, { capEnds: true });
    const swirlMain = markNamedPart(makeMesh('paste_swirl_main', swirlMainGeo, matPasteBase));
    swirlMain.position.set(L.dishX, L.standTopY, 0.03 * S);
    animGroup.add(swirlMain);
    swirlMainGeo.dispose();

    const stripeRadii = swirlRadii.map((r) => r * 0.56);
    const swirlAGeo = makeTaperedTube(stripeAPts, stripeRadii, 22, 8, { capEnds: true });
    const swirlA = makeMesh('paste_swirl_stripe_a', swirlAGeo, matPasteStripeA);
    swirlA.position.set(L.dishX, L.standTopY, 0.03 * S);
    animGroup.add(swirlA);
    swirlAGeo.dispose();

    const swirlBGeo = makeTaperedTube(stripeBPts, stripeRadii, 22, 8, { capEnds: true });
    const swirlB = makeMesh('paste_swirl_stripe_b', swirlBGeo, matPasteStripeB);
    swirlB.position.set(L.dishX, L.standTopY, 0.03 * S);
    animGroup.add(swirlB);
    swirlBGeo.dispose();

    // Balancing glossy freshness beads on -X side of plinth
    const dropGeo = makeLatheProfile([
      [0, 0],
      [0.036 * S, 0.002 * S],
      [0.042 * S, 0.018 * S],
      [0.030 * S, 0.036 * S],
      [0, 0.044 * S]
    ], 14);
    const drop1 = makeMesh('plinth_fresh_drop_1', dropGeo, matPasteStripeA);
    drop1.position.set(-0.30 * S, L.standTopY - 0.003 * S, 0.06 * S);
    const drop2 = makeMesh('plinth_fresh_drop_2', dropGeo, matPasteStripeB);
    drop2.scale.set(0.68, 0.68, 0.68);
    drop2.position.set(-0.22 * S, L.standTopY - 0.003 * S, -0.08 * S);
    animGroup.add(drop1, drop2);
    dropGeo.dispose();

    // Orbiting freshness halo ring with idleMotion hint
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.tubeBaseY + L.bodyH * 0.54, 0], {
      role: 'vfx_spinner',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.7 }
    }));
    const ringGeo = new THREE.TorusGeometry(L.rOrbit, 0.013 * S, 8, 28);
    const ringMesh = makeMesh('freshness_orbit_ring', ringGeo, matFoil);
    ringMesh.rotation.set(0.32, 0, -0.22);
    ringPivot.add(ringMesh);
    ringGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const beadL = makeMesh('orbit_mint_bead_l', beadGeo, matGlow, false);
    beadL.position.set(L.rOrbit * 0.96, 0.075 * S, 0.04 * S);
    const beadR = makeMesh('orbit_mint_bead_r', beadGeo, matPasteStripeA, false);
    beadR.position.set(-L.rOrbit * 0.96, -0.075 * S, -0.04 * S);
    ringPivot.add(beadL, beadR);
    beadGeo.dispose();
  }

  // 2. Stand-Up Cap Assembly (Flip-Top or Ribbed Screw-Cap)
  const capLatheGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.94, 0],
    [L.rCap, 0.012 * S],
    [L.rCap, L.capH * 0.88],
    [L.rCap * 0.96, L.capH],
    [0, L.capH]
  ], 28);
  const capMesh = markNamedPart(makeMesh('tube_cap_base', capLatheGeo, matCap));
  capMesh.position.set(0, L.standTopY - (hasDisplayStand ? 0.004 * S : 0), 0);
  animGroup.add(capMesh);
  capLatheGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCap * 0.99, 0],
    [L.rCap * 1.03, 0.014 * S],
    [L.rCap * 1.03, 0.032 * S],
    [L.rCap * 0.96, 0.044 * S],
    [0, 0.044 * S]
  ], 28);
  const collarMesh = markNamedPart(makeMesh('tube_cap_collar', collarGeo, matFoil));
  collarMesh.position.set(0, L.capTopY - 0.026 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  if (capStyle === 'flip_top') {
    const seamBandGeo = makeLatheProfile([
      [0, 0],
      [L.rCap * 1.015, 0],
      [L.rCap * 1.015, 0.012 * S],
      [0, 0.012 * S]
    ], 24);
    const seamBand = makeMesh('flip_cap_seam_band', seamBandGeo, matFoil);
    seamBand.position.set(0, L.standTopY + L.capH * 0.42, 0);
    animGroup.add(seamBand);
    seamBandGeo.dispose();

    const thumbNotchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.046 * S, 0.024 * S, 0.008 * S, 2, 2.5));
    const thumbNotch = makeMesh('flip_cap_thumb_notch', thumbNotchGeo, matFoil);
    thumbNotch.position.set(0, L.standTopY + L.capH * 0.42, L.rCap - 0.004 * S);
    animGroup.add(thumbNotch);
    thumbNotchGeo.dispose();

    const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.032 * S, 0.008 * S, 2, 2.6));
    const hingeKnuckle = makeMesh('flip_cap_rear_hinge', hingeGeo, matCap);
    hingeKnuckle.position.set(0, L.standTopY + L.capH * 0.44, -L.rCap + 0.002 * S);
    animGroup.add(hingeKnuckle);
    hingeGeo.dispose();

    const gripFluteGeo = makeRoundedBox(0.014 * S, L.capH * 0.72, 0.016 * S, 0.004 * S, 1, 2.4);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const flute = makeMesh(`flip_cap_flute_${i + 1}`, gripFluteGeo, matCap);
      flute.position.set(Math.sin(ang) * (L.rCap - 0.002 * S), L.standTopY + L.capH * 0.50, Math.cos(ang) * (L.rCap - 0.002 * S));
      flute.rotation.y = ang;
      animGroup.add(flute);
    }
    gripFluteGeo.dispose();
  } else {
    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.capH * 0.80, 0.022 * S, 0.005 * S, 1, 2.6));
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2;
      const rib = makeMesh(`screw_cap_rib_${i + 1}`, ribGeo, matCap);
      rib.position.set(Math.sin(ang) * (L.rCap - 0.002 * S), L.standTopY + L.capH * 0.50, Math.cos(ang) * (L.rCap - 0.002 * S));
      rib.rotation.y = ang;
      animGroup.add(rib);
    }
    ribGeo.dispose();
  }

  // 3. Sculpted Squeeze Tube Body (Circular Shoulder -> Plump Oval Belly -> Flat Crimped Top)
  const tubePath = [
    [0, L.tubeBaseY, 0],
    [0, L.tubeBaseY + L.bodyH * 0.14, 0],
    [0, L.tubeBaseY + L.bodyH * 0.45, 0],
    [0, L.tubeBaseY + L.bodyH * 0.78, 0],
    [0, L.tubeBaseY + L.bodyH, 0]
  ];
  const tubeStations = [
    { t: 0.00, profile: 'circle', scaleX: L.rCap * 0.94, scaleY: L.rCap * 0.94 },
    { t: 0.14, profile: 'circle', scaleX: L.tubeW * 0.42, scaleY: L.tubeD * 0.52 },
    { t: 0.48, profile: 'circle', scaleX: L.tubeW * 0.48, scaleY: L.tubeD * 0.46 },
    { t: 0.80, profile: 'circle', scaleX: L.tubeW * 0.50, scaleY: L.tubeD * 0.24 },
    { t: 1.00, profile: 'circle', scaleX: L.tubeW * 0.51, scaleY: 0.022 * S }
  ];
  const tubeGeo = makeLoftSurface(tubePath, tubeStations, {
    tubularSeg: 24,
    radialSeg: 28,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: true
  });
  const tubeMesh = markNamedPart(makeMesh('tube_body_shell', tubeGeo, matTube));
  animGroup.add(tubeMesh);
  tubeGeo.dispose();

  // Front shoulder metallic emblem stud
  const shoulderEmblemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const shoulderEmblem = makeMesh('tube_shoulder_emblem', shoulderEmblemGeo, matFoil);
  shoulderEmblem.scale.set(1.15, 0.95, 0.45);
  shoulderEmblem.position.set(0, L.tubeBaseY + L.bodyH * 0.13, L.tubeD * 0.51);
  animGroup.add(shoulderEmblem);
  shoulderEmblemGeo.dispose();

  // 4. Top Crimped Seal Bar + Vertical Crimp Ridges + Back Lot Strip
  const crimpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tubeW * 1.03, L.crimpH, 0.040 * S, 0.008 * S, 2, 2.6));
  const crimpMesh = markNamedPart(makeMesh('tube_crimp_bar', crimpGeo, matTube));
  crimpMesh.position.set(0, L.crimpBotY + L.crimpH * 0.5, 0);
  animGroup.add(crimpMesh);
  crimpGeo.dispose();

  const crimpRidgeGeo = makeRoundedBox(0.012 * S, L.crimpH * 0.72, 0.048 * S, 0.003 * S, 1, 2.4);
  const ridgeCount = 7;
  for (let i = 0; i < ridgeCount; i++) {
    const u = (i / (ridgeCount - 1)) * 2 - 1;
    const ridge = makeMesh(`tube_crimp_ridge_${i + 1}`, crimpRidgeGeo, matFoil);
    ridge.position.set(u * L.tubeW * 0.42, L.crimpBotY + L.crimpH * 0.52, 0);
    animGroup.add(ridge);
  }
  crimpRidgeGeo.dispose();

  const lotStripGeo = makeRoundedBox(L.tubeW * 0.48, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const lotStrip = makeMesh('tube_back_lot_strip', lotStripGeo, matCap);
  lotStrip.position.set(0, L.crimpBotY + L.crimpH * 0.24, -0.020 * S);
  animGroup.add(lotStrip);
  lotStripGeo.dispose();

  // 5. Front & Back 512px Commercial Branding & Nutrition Decals
  const matFrontLabel = makeCanvasDecal('mat_tube_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);

    // Top diagonal freshness wave banner
    ctx2d.fillStyle = pal.labelBand;
    ctx2d.beginPath();
    ctx2d.moveTo(0, 0);
    ctx2d.lineTo(w, 0);
    ctx2d.lineTo(w, h * 0.34);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.46, 0, h * 0.30);
    ctx2d.closePath();
    ctx2d.fill();

    // Accent mint wave ribbon
    ctx2d.fillStyle = pal.labelWave;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.30);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.46, w, h * 0.34);
    ctx2d.lineTo(w, h * 0.42);
    ctx2d.quadraticCurveTo(w * 0.5, h * 0.54, 0, h * 0.38);
    ctx2d.closePath();
    ctx2d.fill();

    // Brand Title
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.brandTitle, w * 0.5, h * 0.17, w - 48);

    // Sparkling emblem circle
    ctx2d.fillStyle = pal.labelWave;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.59, 64, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.59 - 42);
    ctx2d.lineTo(w * 0.5 + 14, h * 0.59 - 14);
    ctx2d.lineTo(w * 0.5 + 42, h * 0.59);
    ctx2d.lineTo(w * 0.5 + 14, h * 0.59 + 14);
    ctx2d.lineTo(w * 0.5, h * 0.59 + 42);
    ctx2d.lineTo(w * 0.5 - 14, h * 0.59 + 14);
    ctx2d.lineTo(w * 0.5 - 42, h * 0.59);
    ctx2d.lineTo(w * 0.5 - 14, h * 0.59 - 14);
    ctx2d.closePath();
    ctx2d.fill();

    // Subtitle & Fluoride badge
    const isDark = colorway === 'charcoal_pro';
    ctx2d.fillStyle = isDark ? '#EEF5FB' : '#1E293B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('TRIPLE ACTION', w * 0.5, h * 0.78, w - 52);
    ctx2d.fillStyle = pal.labelBand;
    ctx2d.fillRect(w * 0.14, h * 0.84, w * 0.72, 46);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(pal.brandSub, w * 0.5, h * 0.84 + 23, w * 0.68);
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.04 });

  mountSurfaceDecal('tube_front_label', tubeMesh, matFrontLabel, [L.tubeW * 0.78, L.bodyH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_tube_back_label', (ctx2d, w, h) => {
    const isDark = colorway === 'charcoal_pro';
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelBand;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.labelBand;
    ctx2d.fillRect(36, 36, w - 72, 56);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRUG FACTS & CARE', w * 0.5, 64, w - 96);

    ctx2d.fillStyle = isDark ? '#DCE4EC' : '#334155';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('Active: Sodium Fluoride 0.24%', 44, 134, w - 88);
    ctx2d.fillText('Brush thoroughly twice daily', 44, 174, w - 88);

    // Stylized ingredient text bars
    ctx2d.fillStyle = isDark ? '#64748B' : '#94A3B8';
    for (let r = 0; r < 5; r++) {
      ctx2d.fillRect(44, 214 + r * 26, w - 96 - (r % 2) * 56, 12);
    }

    // Crisp barcode box
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(88, 366, w - 176, 98);
    ctx2d.fillStyle = '#111827';
    for (let b = 0; b < 24; b++) {
      const bw = b % 3 === 0 ? 7 : 3;
      ctx2d.fillRect(108 + b * 12, 378, bw, 74);
    }
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.04 });

  mountSurfaceDecal('tube_back_label', tubeMesh, matBackLabel, [L.tubeW * 0.72, L.bodyH * 0.64], {
    face: '-z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 6. Floating Freshness Sparkle Core (`core_pivot` with `idleMotion`)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [-L.tubeW * 0.44, L.crimpBotY - 0.05 * S, L.tubeD * 0.34], {
    role: 'energy_core',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
  }));
  const sparkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.054 * S, 0)));
  const sparkMesh = makeMesh('mint_sparkle_core', sparkGeo, matGlow, false);
  sparkMesh.userData.allowFloat = true;
  corePivot.add(sparkMesh);
  sparkGeo.dispose();

  // 7. Standard Showcase Socket & Collider
  addSocket('label_anchor', animGroup, [0, L.crimpTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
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