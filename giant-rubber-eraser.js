// Asset: giant_rubber_eraser | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Dual-tone beveled vinyl-style rubber eraser obstacle with sliding cardboard sleeve & curled shavings.
// Supports 3 colorways, toggleable sleeve & shavings, day/night neon badge, and zero-clipping floor seating.

export const meta = {
  id: 'giant_rubber_eraser',
  name: 'Giant Rubber Eraser',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_top', 'minigame_obstacle', 'customizable_colorway'],
  sceneTags: ['eraser', 'stationery', 'school', 'toy_world', 'minigame', 'obstacle', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the eraser block or cardboard sleeve for stacking small props or characters',
    front_entry: 'Front floor contact point for aligning adjacent stationery props or decals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pink_blue',
      options: ['classic_pink_blue', 'pastel_mint_cream', 'studio_charcoal_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eraserLength: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.10,
      max: 1.90,
      step: 0.05
    },
    hasSleeve: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasShavings: {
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
      min: 0.70,
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Pink & Blue',
      values: { colorway: 'classic_pink_blue', accentColor: '', eraserLength: 1.48, hasSleeve: true, hasShavings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Naked Compact Block',
      values: { colorway: 'pastel_mint_cream', accentColor: '', eraserLength: 1.10, hasSleeve: false, hasShavings: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Desk Monolith',
      values: { colorway: 'classic_pink_blue', accentColor: '', eraserLength: 1.90, hasSleeve: true, hasShavings: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Studio Edition',
      values: { colorway: 'studio_charcoal_gold', accentColor: '#00E5FF', eraserLength: 1.55, hasSleeve: true, hasShavings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Mint Sleeve',
      values: { colorway: 'pastel_mint_cream', accentColor: '#FF9E2C', eraserLength: 1.30, hasSleeve: true, hasShavings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'giant_yellow_pencil',
    'oversized_binder_clip',
    'giant_wooden_ruler',
    'desk_pencil_sharpener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pink_blue', 'pastel_mint_cream', 'studio_charcoal_gold'], 'classic_pink_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eraserLength = clamp(options.eraserLength, 1.10, 1.90, 1.48);
  const hasSleeve = options.hasSleeve !== undefined ? Boolean(options.hasSleeve) : true;
  const hasShavings = options.hasShavings !== undefined ? Boolean(options.hasShavings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, eraserLength, hasSleeve, hasShavings, nightMode, scale: scaleVal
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
    classic_pink_blue: {
      softRubber: '#EC7A91',
      inkRubber: '#3B75C4',
      seamRubber: '#7A6886',
      sleevePaper: '#F6EFE2',
      sleeveBand: '#D4A24C',
      hardware: '#B8C4D0',
      glow: '#FF3B6B',
      labelInk: '#2B3240',
      labelAccent: '#C93B4B'
    },
    pastel_mint_cream: {
      softRubber: '#6CC9A8',
      inkRubber: '#F29F74',
      seamRubber: '#A3A896',
      sleevePaper: '#FFF6E5',
      sleeveBand: '#D9A74A',
      hardware: '#C2CDD8',
      glow: '#FF9E2C',
      labelInk: '#2B4A42',
      labelAccent: '#3B8C5A'
    },
    studio_charcoal_gold: {
      softRubber: '#464E5B',
      inkRubber: '#2B313B',
      seamRubber: '#5F6775',
      sleevePaper: '#232830',
      sleeveBand: '#E0B24C',
      hardware: '#9AA6B4',
      glow: '#00E5FF',
      labelInk: '#F2E7CF',
      labelAccent: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pink_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalLen = eraserLength * S;
  const halfLen = totalLen * 0.5;
  const depth = 0.72 * S;
  const halfDepth = depth * 0.5;
  const height = 0.42 * S;
  const halfH = height * 0.5;
  const slant = 0.12 * S;
  const seamX = totalLen * 0.15;
  const seamGap = 0.010 * S;
  const sleeveT = 0.020 * S;
  const sleeveGap = 0.008 * S;
  const sleeveLen = totalLen * 0.50;
  const sleeveHalfLen = sleeveLen * 0.5;
  const sleeveCenterX = -totalLen * 0.03;
  const rubberBaseY = hasSleeve ? (sleeveT + sleeveGap) : 0;
  const rubberCenterY = rubberBaseY + halfH;
  const topSurfaceY = hasSleeve ? (rubberBaseY + height + sleeveGap + sleeveT) : height;
  const frontOuterZ = hasSleeve ? (halfDepth + sleeveGap + sleeveT) : halfDepth;

  const L = strictLayout({
    S, totalLen, halfLen, depth, halfDepth, height, halfH, slant,
    seamX, seamGap, sleeveT, sleeveGap, sleeveLen, sleeveHalfLen,
    sleeveCenterX, rubberBaseY, rubberCenterY, topSurfaceY, frontOuterZ
  });

  const matSoftRubber = makeMat('mat_eraser_soft', 'primary_surface', {
    color: pal.softRubber,
    roughness: 0.85,
    metalness: 0.01,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matInkRubber = makeMat('mat_eraser_ink', 'secondary_trim', {
    color: pal.inkRubber,
    roughness: 0.90,
    metalness: 0.01,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.52,
    weathering: 'subtle'
  });
  const matSeamRubber = makeMat('mat_eraser_seam', 'secondary_trim', {
    color: pal.seamRubber,
    roughness: 0.88,
    metalness: 0.01,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.25
  });
  const matSleeve = makeMat('mat_sleeve_card', 'cloth_accent', {
    color: pal.sleevePaper,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth',
    normalScale: 0.22
  });
  const matFoilBand = makeMat('mat_sleeve_foil', 'metal_hardware', {
    color: pal.sleeveBand,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHardware = makeMat('mat_sleeve_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matGlow = makeMat('mat_eraser_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pink_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eraser_soft) matByName.mat_eraser_soft.color.set(p.softRubber);
    if (matByName.mat_eraser_ink) matByName.mat_eraser_ink.color.set(p.inkRubber);
    if (matByName.mat_eraser_seam) matByName.mat_eraser_seam.color.set(p.seamRubber);
    if (matByName.mat_sleeve_card) matByName.mat_sleeve_card.color.set(p.sleevePaper);
    if (matByName.mat_sleeve_foil) matByName.mat_sleeve_foil.color.set(p.sleeveBand);
    if (matByName.mat_sleeve_hardware) matByName.mat_sleeve_hardware.color.set(p.hardware);
    if (matByName.mat_eraser_glow) {
      matByName.mat_eraser_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eraser_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_eraser_glow, gHex, 1.35);
    }
  });

  // ---- Primary Massing: Dual-Tone Beveled Parallelogram Rubber Block ----
  const softPts = [
    [-L.halfLen, -L.halfH],
    [L.seamX - L.seamGap * 0.5, -L.halfH],
    [L.seamX - L.seamGap * 0.5, L.halfH],
    [-L.halfLen + L.slant, L.halfH]
  ];
  const softGeo = makeBeveledExtrude(softPts, L.depth, 0.032 * S, {
    axis: 'z',
    cornerRadius: 0.044 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true
  });
  const softBodyMesh = markNamedPart(makeMesh('eraser_body_soft', softGeo, matSoftRubber));
  softBodyMesh.position.set(0, L.rubberCenterY, 0);
  animGroup.add(softBodyMesh);
  softGeo.dispose();

  const inkPts = [
    [L.seamX + L.seamGap * 0.5, -L.halfH],
    [L.halfLen - L.slant, -L.halfH],
    [L.halfLen, L.halfH],
    [L.seamX + L.seamGap * 0.5, L.halfH]
  ];
  const inkGeo = makeBeveledExtrude(inkPts, L.depth, 0.032 * S, {
    axis: 'z',
    cornerRadius: 0.044 * S,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true
  });
  const inkBodyMesh = markNamedPart(makeMesh('eraser_body_ink', inkGeo, matInkRubber));
  inkBodyMesh.position.set(0, L.rubberCenterY, 0);
  animGroup.add(inkBodyMesh);
  inkGeo.dispose();

  const seamBridgeGeo = makeRoundedBox(
    0.044 * S,
    L.height - 0.022 * S,
    L.depth - 0.022 * S,
    0.014 * S,
    2,
    2.4
  );
  const seamBridgeMesh = markNamedPart(makeMesh('eraser_seam_bridge', seamBridgeGeo, matSeamRubber));
  seamBridgeMesh.position.set(L.seamX, L.rubberCenterY, 0);
  animGroup.add(seamBridgeMesh);
  seamBridgeGeo.dispose();

  // ---- Secondary Rubber Details: Tactile Grip Ribs, Ink Grit Ridges & Wear Pads ----
  const softShoulderX0 = -L.halfLen + L.slant + 0.065 * S;
  const softShoulderX1 = L.sleeveCenterX - L.sleeveHalfLen - 0.045 * S;
  const gripSpanX = Math.max(0.08 * S, softShoulderX1 - softShoulderX0);
  const gripRibGeo = makeRoundedBox(0.022 * S, L.height * 0.46, 0.020 * S, 0.007 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const gx = softShoulderX0 + (gripSpanX * (i + 0.5)) / 3;
    for (const sz of [1, -1]) {
      const rib = makeMesh(`eraser_grip_rib_${sz > 0 ? 'f' : 'b'}_${i + 1}`, gripRibGeo, matSoftRubber);
      rib.position.set(gx, L.rubberCenterY, sz * (L.halfDepth + 0.002 * S));
      animGroup.add(rib);
    }
  }
  gripRibGeo.dispose();

  const inkShoulderX0 = L.sleeveCenterX + L.sleeveHalfLen + 0.055 * S;
  const inkShoulderX1 = L.halfLen - L.slant - 0.045 * S;
  const inkSpanX = Math.max(0.07 * S, inkShoulderX1 - inkShoulderX0);
  const inkRidgeGeo = makeRoundedBox(0.026 * S, L.height * 0.36, 0.018 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 2; i++) {
    const ix = inkShoulderX0 + (inkSpanX * (i + 0.5)) / 2;
    for (const sz of [1, -1]) {
      const ridge = makeMesh(`eraser_ink_ridge_${sz > 0 ? 'f' : 'b'}_${i + 1}`, inkRidgeGeo, matInkRubber);
      ridge.position.set(ix, L.rubberCenterY, sz * (L.halfDepth + 0.002 * S));
      animGroup.add(ridge);
    }
  }
  inkRidgeGeo.dispose();

  // Tactile rubbed wear pads on the leading pink corner
  const wearPadGeo = makeSmoothBlob(0.042 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.6, scaleX: 0.72, scaleY: 0.58, scaleZ: 1.45, seed: 11
  });
  for (const [wi, wz] of [[1, -0.14 * S], [2, 0.14 * S]]) {
    const pad = makeMesh(`eraser_wear_pad_${wi}`, wearPadGeo, matSoftRubber);
    pad.position.set(-L.halfLen + 0.036 * S, L.rubberCenterY + 0.04 * S, wz);
    pad.rotation.z = -0.26;
    animGroup.add(pad);
  }
  wearPadGeo.dispose();

  // Top end-bevel bumper bars & stamped rubber top decals (always present)
  const endBeadGeo = makeRoundedBox(0.028 * S, 0.020 * S, L.depth * 0.68, 0.007 * S, 1, 2.6);
  const endBeadL = makeMesh('eraser_end_bead_l', endBeadGeo, matSoftRubber);
  endBeadL.position.set(-L.halfLen + L.slant + 0.045 * S, L.rubberBaseY + L.height + 0.002 * S, 0);
  animGroup.add(endBeadL);
  const endBeadR = makeMesh('eraser_end_bead_r', endBeadGeo, matInkRubber);
  endBeadR.position.set(L.halfLen - 0.055 * S, L.rubberBaseY + L.height + 0.002 * S, 0);
  animGroup.add(endBeadR);
  endBeadGeo.dispose();

  const matSoftStamp = makeCanvasDecal('mat_soft_rubber_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = 'rgba(255,255,255,0.78)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SOFT', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('eraser_stamp_soft', softBodyMesh, matSoftStamp, [0.22 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [-0.20 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matInkStamp = makeCanvasDecal('mat_ink_rubber_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.68)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = 'rgba(255,255,255,0.82)';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('INK', w * 0.5, h * 0.5, w - 44);
  }, { width: 256, height: 128, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('eraser_stamp_ink', inkBodyMesh, matInkStamp, [0.18 * S, 0.11 * S], {
    face: '+y',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Compact glowing seam indicator stud on top seam (ensures clean nightMode accent even when sleeve is hidden)
  const seamStudBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.018 * S, 0.056 * S, 0.006 * S, 1, 2.6));
  const seamStudBase = makeMesh('eraser_seam_stud_base', seamStudBaseGeo, matHardware);
  seamStudBase.position.set(L.seamX, L.rubberBaseY + L.height + 0.004 * S, 0);
  animGroup.add(seamStudBase);
  seamStudBaseGeo.dispose();

  const seamStudGlowGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.014 * S, 12);
  const seamStudGlow = makeMesh('eraser_seam_stud_glow', seamStudGlowGeo, matGlow, false);
  seamStudGlow.position.set(L.seamX, L.rubberBaseY + L.height + 0.012 * S, 0);
  animGroup.add(seamStudGlow);
  seamStudGlowGeo.dispose();

  // ---- Optional Wrap-Around Cardboard Sleeve (Hollow Extruded Collar + Foil Bands + Decals) ----
  const colliderTargets = [softBodyMesh, inkBodyMesh];
  if (hasSleeve) {
    const sleevePivot = markNamedPart(mountPivotAtLocal('sleeve_pivot', animGroup, [L.sleeveCenterX, L.rubberCenterY, 0], {
      role: 'sleeve_slide',
      kind: 'prismatic_slide',
      axes: ['x'],
      limitsMeters: { x: [-0.22 * S, 0.22 * S] },
      defaultOpenRatio: 0
    }));

    const zIn = L.halfDepth + L.sleeveGap;
    const yIn = L.halfH + L.sleeveGap;
    const zOut = zIn + L.sleeveT;
    const yOut = yIn + L.sleeveT;

    const sleeveOuter = [[-zOut, -yOut], [zOut, -yOut], [zOut, yOut], [-zOut, yOut]];
    const sleeveHole = [[-zIn, -yIn], [-zIn, yIn], [zIn, yIn], [zIn, -yIn]];
    const sleeveGeo = makeBeveledExtrude(sleeveOuter, L.sleeveLen, 0.010 * S, {
      axis: 'x',
      cornerRadius: 0.032 * S,
      cornerSegments: 3,
      bevelSegments: 2,
      smoothBevel: true,
      holes: [sleeveHole]
    });
    const sleeveMesh = markNamedPart(makeMesh('eraser_sleeve_body', sleeveGeo, matSleeve));
    sleevePivot.add(sleeveMesh);
    colliderTargets.push(sleeveMesh);
    sleeveGeo.dispose();

    // Twin metallic foil trim bands around both sleeve rims (bottom flush at -yOut so zero floor lift)
    const bandPad = 0.007 * S;
    const bandOuter = [
      [-(zOut + bandPad), -yOut + 0.004 * S],
      [zOut + bandPad, -yOut + 0.004 * S],
      [zOut + bandPad, yOut + bandPad],
      [-(zOut + bandPad), yOut + bandPad]
    ];
    const bandHole = [
      [-zOut + 0.004 * S, -yOut + 0.012 * S],
      [-zOut + 0.004 * S, yOut - 0.004 * S],
      [zOut - 0.004 * S, yOut - 0.004 * S],
      [zOut - 0.004 * S, -yOut + 0.012 * S]
    ];
    const bandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bandOuter, 0.034 * S, 0.004 * S, {
      axis: 'x',
      cornerRadius: 0.034 * S,
      cornerSegments: 3,
      bevelSegments: 1,
      holes: [bandHole]
    }));
    for (const [bi, bx] of [['l', -L.sleeveHalfLen + 0.026 * S], ['r', L.sleeveHalfLen - 0.026 * S]]) {
      const band = makeMesh(`sleeve_foil_band_${bi}`, bandGeo, matFoilBand);
      band.position.set(bx, 0, 0);
      sleevePivot.add(band);
    }
    bandGeo.dispose();

    // Back-face folded glue seam ridge + brass staples (back_34 detail)
    const foldLipGeo = makeRoundedBox(L.sleeveLen - 0.07 * S, 0.048 * S, 0.016 * S, 0.005 * S, 1, 2.5);
    const foldLip = makeMesh('sleeve_back_fold_lip', foldLipGeo, matSleeve);
    foldLip.position.set(0, -0.02 * S, -(zOut + 0.004 * S));
    sleevePivot.add(foldLip);
    foldLipGeo.dispose();

    const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    for (const [si, sx] of [[1, -L.sleeveHalfLen * 0.42], [2, L.sleeveHalfLen * 0.42]]) {
      const staple = makeMesh(`sleeve_back_staple_${si}`, stapleGeo, matHardware);
      staple.position.set(sx, -0.02 * S, -(zOut + 0.012 * S));
      sleevePivot.add(staple);
    }
    stapleGeo.dispose();

    // Front corner metallic emblem bezel + glowing star core (localized <= 6% night accent)
    const badgeBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.095 * S, 0.018 * S, 0.014 * S, 1, 2.8));
    const badgeBezel = markNamedPart(makeMesh('sleeve_front_badge_bezel', badgeBezelGeo, matFoilBand));
    badgeBezel.position.set(-L.sleeveHalfLen + 0.115 * S, yOut * 0.38, zOut + 0.004 * S);
    sleevePivot.add(badgeBezel);
    badgeBezelGeo.dispose();

    const badgeGlowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0.028 * S], [0.024 * S, 0], [0, -0.028 * S], [-0.024 * S, 0]],
      0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const badgeGlow = makeMesh('sleeve_front_badge_glow', badgeGlowGeo, matGlow, false);
    badgeGlow.position.set(-L.sleeveHalfLen + 0.115 * S, yOut * 0.38, zOut + 0.014 * S);
    sleevePivot.add(badgeGlow);
    badgeGlowGeo.dispose();

    const topGlowPipGeo = new THREE.CylinderGeometry(0.024 * S, 0.026 * S, 0.012 * S, 14);
    const topGlowPip = makeMesh('sleeve_top_emblem_glow', topGlowPipGeo, matGlow, false);
    topGlowPip.position.set(L.sleeveHalfLen - 0.105 * S, yOut + 0.005 * S, 0);
    sleevePivot.add(topGlowPip);
    topGlowPipGeo.dispose();

    // Crisp 512px Front, Top, and Back Stationery Decals
    const matFrontDecal = makeCanvasDecal('mat_sleeve_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.sleevePaper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.labelAccent;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(14, 14, w - 28, h - 28);
      ctx2d.fillStyle = pal.labelAccent;
      ctx2d.fillRect(28, 30, w - 56, 36);
      ctx2d.fillStyle = '#FFFDF8';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('SOFT & INK • NO. 40', w * 0.5, 48, w - 72);
      ctx2d.fillStyle = pal.labelInk;
      ctx2d.font = '900 58px sans-serif';
      ctx2d.fillText('SUPER ERASER', w * 0.5, h * 0.58, w - 64);
      ctx2d.fillStyle = pal.sleeveBand;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('EXTRA CLEAN VINYL', w * 0.5, h * 0.82, w - 72);
    }, { width: 512, height: 256, roughness: 0.44, metalness: 0.06 });

    mountSurfaceDecal('sleeve_decal_front', sleeveMesh, matFrontDecal, [L.sleeveLen * 0.62, L.height * 0.72], {
      face: '+z',
      offsetUV: [0.055 * S, -0.01 * S],
      surfaceOffset: 0.0045 * S,
      parent: sleevePivot
    });

    const matTopDecal = makeCanvasDecal('mat_sleeve_top_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.sleevePaper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.labelInk;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(16, 16, w - 32, h - 32);
      ctx2d.fillStyle = pal.labelAccent;
      ctx2d.beginPath();
      ctx2d.arc(76, h * 0.5, 34, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFDF8';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('40', 76, h * 0.5, 56);
      ctx2d.fillStyle = pal.labelInk;
      ctx2d.font = '900 48px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('DUAL RUB', 132, h * 0.42, w - 164);
      ctx2d.fillStyle = pal.sleeveBand;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('PENCIL / INK EDITION', 132, h * 0.68, w - 164);
    }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });

    mountSurfaceDecal('sleeve_decal_top', sleeveMesh, matTopDecal, [L.sleeveLen * 0.64, L.depth * 0.66], {
      face: '+y',
      offsetUV: [-0.04 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: sleevePivot
    });

    const matBackDecal = makeCanvasDecal('mat_sleeve_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.sleevePaper;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.labelInk;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = pal.labelInk;
      for (let b = 0; b < 16; b++) {
        const bw = (b % 3 === 0) ? 7 : 4;
        ctx2d.fillRect(28 + b * 12, 26, bw, 56);
      }
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STATIONERY SERIES', w * 0.5, h * 0.80, w - 40);
    }, { width: 256, height: 128, roughness: 0.48, metalness: 0.04 });

    mountSurfaceDecal('sleeve_decal_back', sleeveMesh, matBackDecal, [L.sleeveLen * 0.46, L.height * 0.42], {
      face: '-z',
      offsetUV: [0, 0.085 * S],
      surfaceOffset: 0.0045 * S,
      parent: sleevePivot
    });
  }

  // ---- Optional Floor-Seated Curled Rubber Shavings & Crumbs (Zero Floor Lift) ----
  if (hasShavings) {
    const rCurl = 0.018 * S;
    const shavingSpecs = [
      { id: '1', x: -L.halfLen - 0.09 * S, z: L.halfDepth * 0.56, yaw: 0.5, mat: matSoftRubber, len: 0.17 * S },
      { id: '2', x: -L.halfLen + 0.10 * S, z: L.frontOuterZ + 0.11 * S, yaw: -0.9, mat: matSoftRubber, len: 0.15 * S },
      { id: '3', x: -L.halfLen * 0.55, z: -L.frontOuterZ - 0.10 * S, yaw: 2.1, mat: matSoftRubber, len: 0.16 * S },
      { id: '4', x: L.halfLen + 0.08 * S, z: -L.halfDepth * 0.42, yaw: 1.4, mat: matInkRubber, len: 0.14 * S }
    ];
    for (const sh of shavingSpecs) {
      const pts = [
        [-sh.len * 0.45, rCurl, 0],
        [-sh.len * 0.12, rCurl * 1.35, 0.032 * S],
        [sh.len * 0.18, rCurl * 1.15, -0.026 * S],
        [sh.len * 0.46, rCurl, 0.022 * S]
      ];
      const curlGeo = makeTaperedTube(pts, [rCurl * 0.45, rCurl, rCurl * 0.85, rCurl * 0.35], 12, 7, {
        profile: 'ribbon',
        aspect: 1.35,
        normalHint: [0, 1, 0]
      });
      const curlMesh = makeMesh(`eraser_shaving_curl_${sh.id}`, curlGeo, sh.mat);
      curlMesh.position.set(sh.x, 0, sh.z);
      curlMesh.rotation.y = sh.yaw;
      animGroup.add(curlMesh);
      curlGeo.dispose();
    }

    const rCrumb = 0.022 * S;
    const crumbGeo = makeSmoothBlob(rCrumb, {
      wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.4, scaleX: 1.25, scaleY: 0.68, scaleZ: 0.92, seed: 23
    });
    const crumbSpecs = [
      { id: '1', x: -L.halfLen - 0.03 * S, z: L.frontOuterZ + 0.06 * S, mat: matSoftRubber },
      { id: '2', x: -L.halfLen + 0.28 * S, z: L.frontOuterZ + 0.14 * S, mat: matSoftRubber },
      { id: '3', x: L.halfLen - 0.06 * S, z: L.frontOuterZ + 0.09 * S, mat: matInkRubber },
      { id: '4', x: L.halfLen + 0.05 * S, z: L.halfDepth * 0.25, mat: matInkRubber }
    ];
    for (const cr of crumbSpecs) {
      const crumb = makeMesh(`eraser_crumb_${cr.id}`, crumbGeo, cr.mat);
      crumb.position.set(cr.x, rCrumb * 0.68, cr.z);
      crumb.rotation.y = Number(cr.id) * 1.2;
      animGroup.add(crumb);
    }
    crumbGeo.dispose();
  }

  // ---- Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [L.sleeveCenterX, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.frontOuterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(colliderTargets, {
    name: 'col_eraser_body',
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