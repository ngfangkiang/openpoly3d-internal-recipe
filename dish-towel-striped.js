// Asset: dish_towel_striped | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan striped cotton dish towel draped on a turned walnut & brass countertop rail with optional folded spare & fringe.

export const meta = {
  id: 'dish_towel_striped',
  name: 'Striped Dish Towel',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'kitchen_linen', 'customizable_colorway'],
  sceneTags: ['kitchen', 'towel', 'dish_towel', 'striped', 'linen', 'interior', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tray_slot: 'Recessed front tray on the wooden plinth for soap, scrub brush, or small kitchen props',
    top_stack: 'Top surface of the plinth deck or folded spare towel for stacking small accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'french_navy',
      options: ['french_navy', 'bistro_crimson', 'sage_linen', 'terracotta_ochre']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasFoldedSpare: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFringeAndPin: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'French Navy Torchon',
      values: { colorway: 'french_navy', accentColor: '', towelWidth: 0.36, hasFoldedSpare: true, hasFringeAndPin: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Sage Counter Rail',
      values: { colorway: 'sage_linen', accentColor: '', towelWidth: 0.28, hasFoldedSpare: false, hasFringeAndPin: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Bistro Linen Set',
      values: { colorway: 'bistro_crimson', accentColor: '', towelWidth: 0.46, hasFoldedSpare: true, hasFringeAndPin: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Kitchen Warmth',
      values: { colorway: 'french_navy', accentColor: '#FF9E2C', towelWidth: 0.38, hasFoldedSpare: true, hasFringeAndPin: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Terracotta Fringed',
      values: { colorway: 'terracotta_ochre', accentColor: '#D4A24C', towelWidth: 0.42, hasFoldedSpare: false, hasFringeAndPin: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board_set',
    'ceramic_kitchen_utensil_crock',
    'vintage_enamel_tea_kettle',
    'woven_bread_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['french_navy', 'bistro_crimson', 'sage_linen', 'terracotta_ochre'], 'french_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelWidth = clamp(options.towelWidth, 0.28, 0.46, 0.36);
  const hasFoldedSpare = options.hasFoldedSpare !== undefined ? Boolean(options.hasFoldedSpare) : true;
  const hasFringeAndPin = options.hasFringeAndPin !== undefined ? Boolean(options.hasFringeAndPin) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelWidth, hasFoldedSpare, hasFringeAndPin, nightMode, scale: S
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
    french_navy:      { linen: '#F6F0E4', stripe: '#2B4C7E', stripe2: '#C94A4A', wood: '#8C5B34', brass: '#D4A24C', rubber: '#3A404A', soap: '#EFE6D5', glow: '#FF9E2C' },
    bistro_crimson:   { linen: '#FAF3E6', stripe: '#B8333E', stripe2: '#3B4859', wood: '#734828', brass: '#DFB056', rubber: '#353A42', soap: '#F4DFC8', glow: '#FFB347' },
    sage_linen:       { linen: '#F3EFE4', stripe: '#4F7A5B', stripe2: '#9E7B4F', wood: '#A87C4F', brass: '#C8A45D', rubber: '#40484A', soap: '#E4ECE2', glow: '#FFE299' },
    terracotta_ochre: { linen: '#F7EFE2', stripe: '#C25B3A', stripe2: '#D99B38', wood: '#6E4627', brass: '#D4A24C', rubber: '#3C3632', soap: '#F2E4CE', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.french_navy;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const towelW = towelWidth * S;
  const standW = towelW + 0.14 * S;
  const standD = 0.22 * S;
  const footH = 0.012 * S;
  const baseH = 0.032 * S;
  const baseTopY = footH + baseH - 0.004 * S;
  const postX = standW * 0.5 - 0.042 * S;
  const postZ = -0.022 * S;
  const barY = 0.42 * S;
  const postTopY = barY + 0.046 * S;
  const rBar = 0.012 * S;
  const clothThick = 0.013 * S;
  const rInner = rBar + 0.002 * S;
  const rOuter = rInner + clothThick;
  const frontBotY = 0.098 * S;
  const backBotY = 0.128 * S;

  const L = strictLayout({
    S, towelW, standW, standD, footH, baseH, baseTopY,
    postX, postZ, barY, postTopY, rBar, clothThick, rInner, rOuter,
    frontBotY, backBotY, hasFoldedSpare, hasFringeAndPin
  });

  const matLinen = makeMat('mat_towel_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_towel_stripe', 'primary_surface', {
    color: stripeHex, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripeAccent = makeMat('mat_towel_stripe_accent', 'secondary_trim', {
    color: pal.stripe2, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
  });
  const matSoap = makeMat('mat_tray_soap', 'organic_skin', {
    color: pal.soap, roughness: 0.46, metalness: 0.02
  });
  const matGlow = makeMat('mat_stand_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.french_navy;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_towel_linen) matByName.mat_towel_linen.color.set(p.linen);
    if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(sHex);
    if (matByName.mat_towel_stripe_accent) matByName.mat_towel_stripe_accent.color.set(p.stripe2);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_tray_soap) matByName.mat_tray_soap.color.set(p.soap);
    if (matByName.mat_stand_glow) {
      matByName.mat_stand_glow.color.set(gHex);
      setDayEmissive(matByName.mat_stand_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_stand_glow, gHex, 1.40);
    }
  });

  const basePlinthGeo = makeRoundedBox(L.standW, L.baseH, L.standD, 0.014 * S, 2, roleProfile.smoothness || 2.35);
  const basePlinth = markNamedPart(makeMesh('stand_base_plinth', basePlinthGeo, matWood));
  basePlinth.position.set(0, L.baseTopY - L.baseH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const footGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.018 * S, L.footH * 0.7], [0.015 * S, L.footH], [0, L.footH]], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.standW * 0.5 - 0.036 * S), 0, sz * (L.standD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2616';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6E8C8';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER LINEN', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('stand_front_plaque', basePlinth, matPlaqueDecal, [0.11 * S, 0.020 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5));
  const rearPlate = makeMesh('stand_rear_brass_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.baseTopY - L.baseH * 0.5, -L.standD * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const trayW = 0.125 * S;
  const trayD = 0.078 * S;
  const trayH = 0.018 * S;
  const trayX = -L.standW * 0.24;
  const trayZ = 0.056 * S;
  const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.012 * S, 0.011 * S, 0.004 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('stand_soap_tray', trayGeo, matWood));
  trayMesh.position.set(trayX, L.baseTopY + trayH * 0.5 - 0.003 * S, trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const soapGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.044 * S, 0.009 * S, 2, 2.2);
  const soapBar = markNamedPart(makeMesh('tray_artisan_soap', soapGeo, matSoap));
  soapBar.position.set(trayX, L.baseTopY + 0.014 * S, trayZ);
  soapBar.rotation.y = (rand() - 0.5) * 0.14;
  animGroup.add(soapBar);
  soapGeo.dispose();

  const postH = L.postTopY - L.baseTopY + 0.010 * S;
  const postGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.024 * S], [0.015 * S, 0.040 * S],
    [0.014 * S, postH * 0.48], [0.017 * S, postH * 0.52], [0.014 * S, postH * 0.56],
    [0.013 * S, postH - 0.036 * S], [0.017 * S, postH - 0.024 * S], [0.015 * S, postH], [0, postH]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.023 * S, 0.016 * S], [0.018 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.020 * S, 0.012 * S], [0.019 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.019 * S, 0.012 * S], [0.015 * S, 0.024 * S], [0.006 * S, 0.032 * S], [0, 0.034 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;
    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.baseTopY - 0.008 * S, L.postZ);
    const fer = makeMesh(`stand_ferrule_${tag}`, ferruleGeo, matBrass);
    fer.position.set(px, L.baseTopY - 0.004 * S, L.postZ);
    const col = makeMesh(`stand_bar_collar_${tag}`, collarGeo, matBrass);
    col.position.set(px, L.barY - 0.012 * S, L.postZ);
    const fin = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
    fin.position.set(px, L.postTopY - 0.002 * S, L.postZ);
    animGroup.add(post, fer, col, fin);
  }
  postGeo.dispose(); ferruleGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  const barLen = L.postX * 2 + 0.068 * S;
  const barGeo = makeLatheProfile([
    [0, -barLen * 0.5], [L.rBar, -barLen * 0.5], [L.rBar, barLen * 0.5], [0, barLen * 0.5]
  ], 12);
  const barMesh = markNamedPart(makeMesh('stand_towel_bar', barGeo, matBrass));
  barMesh.rotation.z = -Math.PI * 0.5;
  barMesh.position.set(0, L.barY, L.postZ);
  animGroup.add(barMesh);
  barGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [L.rBar * 1.35, 0], [L.rBar * 1.45, 0.008 * S], [L.rBar * 0.9, 0.016 * S], [0, 0.018 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`stand_bar_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (barLen * 0.5 - 0.002 * S), L.barY, L.postZ);
    animGroup.add(cap);
  }
  capGeo.dispose();

  makeStrutBetween(
    'stand_rear_stretcher',
    [-L.postX, L.baseTopY + 0.042 * S, L.postZ],
    [L.postX, L.baseTopY + 0.042 * S, L.postZ],
    0.010 * S,
    matWood,
    { parent: animGroup, embed: 0.012 * S }
  );

  const glowBeadGeo = makeLatheProfile([
    [0, -0.012 * S], [0.009 * S, -0.010 * S], [0.011 * S, 0], [0.009 * S, 0.010 * S], [0, 0.012 * S]
  ], 10);
  const glowBead = markNamedPart(makeMesh('stand_ambient_bead', glowBeadGeo, matGlow, false));
  glowBead.rotation.z = -Math.PI * 0.5;
  glowBead.position.set(0, L.baseTopY + 0.042 * S, L.postZ + 0.010 * S);
  animGroup.add(glowBead);
  glowBeadGeo.dispose();

  const drapeProfile = [
    [L.rOuter + 0.008 * S, L.frontBotY],
    [L.rOuter + 0.002 * S, L.frontBotY + 0.095 * S],
    [L.rOuter + 0.007 * S, L.frontBotY + 0.205 * S],
    [L.rOuter, L.barY],
    [L.rOuter * 0.72, L.barY + L.rOuter * 0.72],
    [0, L.barY + L.rOuter],
    [-L.rOuter * 0.72, L.barY + L.rOuter * 0.72],
    [-L.rOuter, L.barY],
    [-L.rOuter - 0.006 * S, L.backBotY + 0.175 * S],
    [-L.rOuter - 0.001 * S, L.backBotY + 0.085 * S],
    [-L.rOuter - 0.007 * S, L.backBotY],
    [-L.rInner - 0.007 * S, L.backBotY],
    [-L.rInner - 0.001 * S, L.backBotY + 0.085 * S],
    [-L.rInner - 0.006 * S, L.backBotY + 0.175 * S],
    [-L.rInner, L.barY],
    [-L.rInner * 0.70, L.barY + L.rInner * 0.70],
    [0, L.barY + L.rInner],
    [L.rInner * 0.70, L.barY + L.rInner * 0.70],
    [L.rInner, L.barY],
    [L.rInner + 0.007 * S, L.frontBotY + 0.205 * S],
    [L.rInner + 0.002 * S, L.frontBotY + 0.095 * S],
    [L.rInner + 0.008 * S, L.frontBotY]
  ];

  const stripeSpec = [
    { frac: 0.15, mat: matLinen, tag: 'edge_r' },
    { frac: 0.055, mat: matStripeAccent, tag: 'accent_r' },
    { frac: 0.035, mat: matLinen, tag: 'gap_r' },
    { frac: 0.075, mat: matStripe, tag: 'primary_r' },
    { frac: 0.37, mat: matLinen, tag: 'center' },
    { frac: 0.075, mat: matStripe, tag: 'primary_l' },
    { frac: 0.035, mat: matLinen, tag: 'gap_l' },
    { frac: 0.055, mat: matStripeAccent, tag: 'accent_l' },
    { frac: 0.15, mat: matLinen, tag: 'edge_l' }
  ];

  let curX = -L.towelW * 0.5;
  for (const [sIdx, seg] of stripeSpec.entries()) {
    const segW = seg.frac * L.towelW;
    const drawW = Math.max(0.006 * S, segW - 0.0008 * S);
    const stripGeo = makeBeveledExtrude(drapeProfile, drawW, 0.0016 * S, {
      axis: 'x',
      cornerRadius: 0.002 * S,
      bevelSegments: 2
    });
    const stripMesh = markNamedPart(makeMesh(`towel_stripe_${sIdx + 1}_${seg.tag}`, stripGeo, seg.mat));
    stripMesh.position.set(curX + segW * 0.5, 0, L.postZ);
    animGroup.add(stripMesh);
    stripGeo.dispose();
    curX += segW;
  }

  const frontHemGeo = makeRoundedBox(L.towelW + 0.006 * S, 0.022 * S, L.clothThick + 0.009 * S, 0.005 * S, 2, 2.3);
  const frontHem = markNamedPart(makeMesh('towel_hem_front', frontHemGeo, matLinen));
  frontHem.position.set(0, L.frontBotY + 0.008 * S, L.postZ + L.rInner + L.clothThick * 0.5 + 0.007 * S);
  animGroup.add(frontHem);
  frontHemGeo.dispose();

  const backHemGeo = makeRoundedBox(L.towelW + 0.006 * S, 0.022 * S, L.clothThick + 0.009 * S, 0.005 * S, 2, 2.3);
  const backHem = markNamedPart(makeMesh('towel_hem_back', backHemGeo, matLinen));
  backHem.position.set(0, L.backBotY + 0.008 * S, L.postZ - L.rInner - L.clothThick * 0.5 - 0.006 * S);
  animGroup.add(backHem);
  backHemGeo.dispose();

  const matCareTag = makeCanvasDecal('mat_towel_care_tag', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE5D1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8C5B34';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#2B3645';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100% COTTON', w * 0.5, h * 0.52, w - 24);
  }, { width: 192, height: 64, roughness: 0.82, metalness: 0.0 });
  mountSurfaceDecal('towel_corner_tag', frontHem, matCareTag, [0.064 * S, 0.016 * S], {
    face: '+z',
    offsetUV: [L.towelW * 0.34, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const loopPts = [
    [L.towelW * 0.36, L.barY + L.rOuter - 0.003 * S, L.postZ],
    [L.towelW * 0.38, L.barY + L.rOuter + 0.026 * S, L.postZ - 0.004 * S],
    [L.towelW * 0.42, L.barY + L.rOuter + 0.024 * S, L.postZ + 0.003 * S],
    [L.towelW * 0.41, L.barY + L.rOuter - 0.003 * S, L.postZ]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0045 * S, 12, 6, { profile: 'strap', aspect: 0.45 });
  const hangLoop = markNamedPart(makeMesh('towel_hanging_loop', loopGeo, matStripeAccent));
  animGroup.add(hangLoop);
  loopGeo.dispose();

  if (L.hasFoldedSpare) {
    const foldW = Math.min(0.18 * S, L.standW * 0.42);
    const foldD = 0.095 * S;
    const foldLayerH = 0.015 * S;
    const foldX = L.standW * 0.18;
    const foldZ = 0.056 * S;

    for (let li = 0; li < 3; li++) {
      const layerGeo = makeRoundedBox(foldW - li * 0.004 * S, foldLayerH, foldD - li * 0.003 * S, 0.006 * S, 2, 2.2);
      const layer = markNamedPart(makeMesh(`folded_towel_layer_${li + 1}`, layerGeo, matLinen));
      layer.position.set(foldX, L.baseTopY + foldLayerH * 0.5 + li * (foldLayerH - 0.001 * S), foldZ);
      layer.rotation.y = (li - 1) * 0.025;
      animGroup.add(layer);
      layerGeo.dispose();
    }

    const foldTopY = L.baseTopY + 3 * foldLayerH - 0.002 * S;
    const bandGeo = makeRoundedBox(0.022 * S, 0.008 * S, foldD + 0.008 * S, 0.003 * S, 1, 2.4);
    for (const [bi, bx, bMat] of [[1, -foldW * 0.28, matStripe], [2, foldW * 0.28, matStripe], [3, -foldW * 0.16, matStripeAccent]]) {
      const band = makeMesh(`folded_towel_stripe_${bi}`, bandGeo, bMat);
      band.position.set(foldX + bx, foldTopY, foldZ);
      animGroup.add(band);
    }
    bandGeo.dispose();

    const ribbonGeo = makeRoundedBox(0.028 * S, 3 * foldLayerH + 0.008 * S, foldD + 0.010 * S, 0.004 * S, 2, 2.5);
    const ribbon = markNamedPart(makeMesh('folded_towel_belly_band', ribbonGeo, matStripeAccent));
    ribbon.position.set(foldX, L.baseTopY + 1.5 * foldLayerH, foldZ);
    animGroup.add(ribbon);
    ribbonGeo.dispose();
  }

  if (L.hasFringeAndPin) {
    const tasselGeo = makeLatheProfile([
      [0, 0], [0.0042 * S, 0.004 * S], [0.0062 * S, 0.012 * S], [0.0038 * S, 0.024 * S], [0.0045 * S, 0.032 * S], [0, 0.032 * S]
    ], 8);
    const tasselCount = 6;
    const frontZ = L.postZ + L.rInner + L.clothThick * 0.5 + 0.007 * S;
    const backZ = L.postZ - L.rInner - L.clothThick * 0.5 - 0.006 * S;
    for (let ti = 0; ti < tasselCount; ti++) {
      const frac = (ti + 0.5) / tasselCount - 0.5;
      const tx = frac * (L.towelW - 0.032 * S);
      const tMat = (ti === 1 || ti === tasselCount - 2) ? matStripe : matLinen;

      const tFront = makeMesh(`towel_tassel_front_${ti + 1}`, tasselGeo, tMat);
      tFront.position.set(tx, L.frontBotY - 0.028 * S, frontZ);
      tFront.rotation.z = (rand() - 0.5) * 0.08;
      animGroup.add(tFront);

      const tBack = makeMesh(`towel_tassel_back_${ti + 1}`, tasselGeo, tMat);
      tBack.position.set(tx, L.backBotY - 0.028 * S, backZ);
      tBack.rotation.z = (rand() - 0.5) * 0.08;
      animGroup.add(tBack);
    }
    tasselGeo.dispose();

    const pinX = -L.towelW * 0.34;
    const pinY = L.barY + L.rOuter + 0.020 * S;
    const jawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.012 * S, 0.003 * S, 1, 2.5));
    const jawF = markNamedPart(makeMesh('towel_clothespin_jaw_f', jawGeo, matWood));
    jawF.position.set(pinX, pinY, L.postZ + 0.011 * S);
    jawF.rotation.x = -0.10;
    const jawB = makeMesh('towel_clothespin_jaw_b', jawGeo, matWood);
    jawB.position.set(pinX, pinY, L.postZ - 0.011 * S);
    jawB.rotation.x = 0.10;
    const springGeo = makeLatheProfile([[0, -0.010 * S], [0.008 * S, -0.010 * S], [0.008 * S, 0.010 * S], [0, 0.010 * S]], 10);
    const pinSpring = makeMesh('towel_clothespin_spring', springGeo, matBrass);
    pinSpring.rotation.z = -Math.PI * 0.5;
    pinSpring.position.set(pinX, pinY + 0.004 * S, L.postZ);
    animGroup.add(jawF, jawB, pinSpring);
    jawGeo.dispose(); springGeo.dispose();
  }

  addSocket('tray_slot', animGroup, [trayX, L.baseTopY + 0.012 * S, trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.standW * 0.18, L.baseTopY + (L.hasFoldedSpare ? 0.046 * S : 0), 0.056 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dish_towel_stand',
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