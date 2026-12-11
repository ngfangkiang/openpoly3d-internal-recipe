// Asset: woven_dish_towel | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan woven cotton-linen dish towel draped over a walnut & brass countertop rail with optional folded spare & braided fringe tassels.
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'woven_dish_towel',
  name: 'Woven Dish Towel',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'countertop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_countertop', 'kitchen_linen', 'customizable_colorway'],
  sceneTags: ['kitchen', 'towel', 'linen', 'woven', 'cloth', 'interior', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Tray surface center beneath the rail for placing a soap bar, sponge, or folded linen',
    top_stack: 'Top crest of the draped towel rail for light kitchen clips or tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'french_linen',
      options: ['french_linen', 'sage_gingham', 'terracotta_weave']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.48,
      step: 0.04
    },
    hasFoldedSpare: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFringeTassels: {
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
      label: 'French Linen Countertop Set',
      values: { colorway: 'french_linen', accentColor: '', towelWidth: 0.38, hasFoldedSpare: true, hasFringeTassels: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Towel Rail',
      values: { colorway: 'sage_gingham', accentColor: '', towelWidth: 0.28, hasFoldedSpare: false, hasFringeTassels: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Terracotta Linen Set',
      values: { colorway: 'terracotta_weave', accentColor: '', towelWidth: 0.48, hasFoldedSpare: true, hasFringeTassels: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Warm Evening Kitchen Glow',
      values: { colorway: 'french_linen', accentColor: '#FF9E2C', towelWidth: 0.38, hasFoldedSpare: true, hasFringeTassels: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Fringed Sage Bistro Towel',
      values: { colorway: 'sage_gingham', accentColor: '#2F6FD6', towelWidth: 0.44, hasFoldedSpare: false, hasFringeTassels: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_dish_soap_dispenser',
    'wooden_cutting_board_set',
    'woven_bread_basket',
    'artisan_tea_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['french_linen', 'sage_gingham', 'terracotta_weave'], 'french_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelWidth = clamp(options.towelWidth, 0.28, 0.48, 0.38);
  const hasFoldedSpare = options.hasFoldedSpare !== undefined ? Boolean(options.hasFoldedSpare) : true;
  const hasFringeTassels = options.hasFringeTassels !== undefined ? Boolean(options.hasFringeTassels) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelWidth, hasFoldedSpare, hasFringeTassels, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    french_linen:     { linen: '#F3ECE0', stripe: '#3A5F8A', tassel: '#E8DEC8', wood: '#8A5B36', brass: '#D4A24C', rubber: '#3C3F46', glow: '#FF9E2C' },
    sage_gingham:     { linen: '#EDF1E8', stripe: '#527962', tassel: '#DCE4D3', wood: '#A4754B', brass: '#C9A86A', rubber: '#3A403C', glow: '#FFD166' },
    terracotta_weave: { linen: '#F4E6D8', stripe: '#B8523A', tassel: '#E5CFAF', wood: '#6E4528', brass: '#D89E44', rubber: '#3E3632', glow: '#FF8A4C' }
  };
  const pal = PALETTES[colorway] || PALETTES.french_linen;
  const stripeHex = resolveHex(accentColor, pal.stripe);
  const glowHex = resolveHex(accentColor, pal.glow);

  const towelW = towelWidth * S;
  const standW = towelW + 0.13 * S;
  const standD = 0.24 * S;
  const footH = 0.014 * S;
  const baseH = 0.034 * S;
  const trayRecess = 0.012 * S;
  const trayFloorY = footH + baseH - trayRecess;
  const barY = 0.44 * S;
  const rBar = 0.014 * S;
  const rPost = 0.017 * S;
  const postX = standW * 0.5 - 0.038 * S;
  const clothThick = 0.012 * S;
  const rArchInner = rBar - 0.002 * S;
  const rArchOuter = rBar + clothThick + 0.004 * S;
  const frontDrop = 0.275 * S;
  const backDrop = 0.238 * S;
  const spareW = towelW * 0.78;
  const spareD = standD * 0.62;
  const spareLayerH = 0.024 * S;
  const spareH = spareLayerH * 2 + 0.006 * S;
  const tasselLen = 0.038 * S;
  const smooth = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, towelW, standW, standD, footH, baseH, trayRecess, trayFloorY,
    barY, rBar, rPost, postX, clothThick, rArchInner, rArchOuter,
    frontDrop, backDrop, spareW, spareD, spareLayerH, spareH, tasselLen, smooth
  });

  const matLinen = makeMat('mat_towel_linen', 'primary_surface', {
    color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold', weathering: 'none'
  });
  const matStripe = makeMat('mat_towel_stripe', 'cloth_accent', {
    color: stripeHex, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold', weathering: 'none'
  });
  const matTassel = makeMat('mat_towel_tassel', 'secondary_trim', {
    color: pal.tassel, roughness: 0.90, metalness: 0.0, microKind: 'cloth', weathering: 'none'
  });
  const matWood = makeMat('mat_towel_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_towel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_towel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.0, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_towel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.french_linen;
    const sHex = rHex(applied.accentColor, p.stripe);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_towel_linen) matByName.mat_towel_linen.color.set(p.linen);
    if (matByName.mat_towel_stripe) matByName.mat_towel_stripe.color.set(sHex);
    if (matByName.mat_towel_tassel) matByName.mat_towel_tassel.color.set(p.tassel);
    if (matByName.mat_towel_wood) matByName.mat_towel_wood.color.set(p.wood);
    if (matByName.mat_towel_brass) matByName.mat_towel_brass.color.set(p.brass);
    if (matByName.mat_towel_rubber) matByName.mat_towel_rubber.color.set(p.rubber);
    if (matByName.mat_towel_glow) {
      matByName.mat_towel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_towel_glow, gHex, 0.06);
      setNightEmissive(matByName.mat_towel_glow, gHex, 1.25);
    }
  });

  // --- Countertop Walnut Tray & Brass Hardware ---
  const trayGeo = makeRecessedPanel(L.standW, L.baseH, L.standD, 0.022 * S, L.trayRecess, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('towel_tray_base', trayGeo, matWood));
  trayMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.020 * S, L.footH * 0.45], [0.018 * S, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.standW * 0.5 - 0.042 * S), 0, sz * (L.standD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW * 0.72, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.6));
  for (const [tag, sz] of [['f', 1], ['b', -1]]) {
    const inlay = makeMesh(`tray_brass_inlay_${tag}`, inlayGeo, matBrass);
    inlay.position.set(0, L.footH + L.baseH * 0.62, sz * (L.standD * 0.5 + 0.001 * S));
    animGroup.add(inlay);
  }
  inlayGeo.dispose();

  const nightStripGeo = makeRoundedBox(L.standW * 0.44, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.5);
  const nightStrip = markNamedPart(makeMesh('tray_night_strip', nightStripGeo, matGlow, false));
  nightStrip.position.set(0, L.footH + L.baseH * 0.28, L.standD * 0.5 + 0.0015 * S);
  animGroup.add(nightStrip);
  nightStripGeo.dispose();

  const postH = L.barY - (L.footH + L.baseH * 0.55) + 0.022 * S;
  const postGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.15, 0], [L.rPost * 1.15, 0.022 * S],
    [L.rPost * 0.88, 0.045 * S], [L.rPost * 0.76, postH * 0.52],
    [L.rPost * 0.94, postH - 0.032 * S], [L.rPost * 1.08, postH - 0.014 * S],
    [L.rPost * 0.72, postH], [0, postH]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.38, 0], [L.rPost * 1.32, 0.016 * S], [L.rPost * 1.18, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rBar * 1.18, 0], [L.rBar * 1.24, 0.010 * S], [L.rBar * 1.02, 0.022 * S],
    [L.rBar * 0.45, 0.029 * S], [0, 0.031 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(sgn * L.postX, L.footH + L.baseH * 0.55, 0);
    const collar = makeMesh(`stand_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(sgn * L.postX, L.footH + L.baseH - 0.002 * S, 0);
    const finial = makeMesh(`stand_finial_${tag}`, finialGeo, matBrass);
    finial.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sgn * (L.postX + L.rPost * 0.75), L.barY, 0);
    animGroup.add(post, collar, finial);
  }
  postGeo.dispose(); collarGeo.dispose(); finialGeo.dispose();

  const dowelGeo = makeLatheProfile([
    [0, -L.postX], [L.rBar, -L.postX], [L.rBar, L.postX], [0, L.postX]
  ], 12);
  const dowelBar = markNamedPart(makeMesh('stand_dowel_bar', dowelGeo, matWood));
  dowelBar.rotation.z = Math.PI * 0.5;
  dowelBar.position.set(0, L.barY, 0);
  animGroup.add(dowelBar);
  dowelGeo.dispose();

  makeStrutBetween(
    'stand_stretcher_rail',
    [-L.postX, L.footH + L.baseH + 0.048 * S, -0.002 * S],
    [L.postX, L.footH + L.baseH + 0.048 * S, -0.002 * S],
    0.007 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
  );

  // --- Primary Hero: Draped Woven Dish Towel ---
  const archPts = [];
  const arcSteps = 14;
  archPts.push([L.rArchOuter, -0.016 * S]);
  for (let i = 0; i <= arcSteps; i++) {
    const ang = (i / arcSteps) * Math.PI;
    archPts.push([Math.cos(ang) * L.rArchOuter, Math.sin(ang) * L.rArchOuter]);
  }
  archPts.push([-L.rArchOuter, -0.016 * S]);
  archPts.push([-L.rArchInner, -0.016 * S]);
  for (let i = arcSteps; i >= 0; i--) {
    const ang = (i / arcSteps) * Math.PI;
    archPts.push([Math.cos(ang) * L.rArchInner, Math.sin(ang) * L.rArchInner]);
  }
  archPts.push([L.rArchInner, -0.016 * S]);

  const archGeo = makeBeveledExtrude(archPts, L.towelW, 0.004 * S, {
    axis: 'x', bevelSegments: 2, smoothBevel: true
  });
  const archMesh = markNamedPart(makeMesh('towel_drape_arch', archGeo, matLinen));
  archMesh.position.set(0, L.barY, 0);
  animGroup.add(archMesh);
  archGeo.dispose();

  const frontDrapeGeo = makeSubdividedSheet(L.towelW, L.frontDrop, L.clothThick, {
    segX: 16, segY: 14, topWidthRatio: 1.0, bottomWidthRatio: 1.03,
    curveZ: 0.012 * S, slopeZ: 0.022 * S, wrapCurvX: 0.12,
    pleatAmp: 0.0075 * S, pleatCount: 3.0, centered: false
  });
  const frontDrape = markNamedPart(makeMesh('towel_drape_front', frontDrapeGeo, matLinen));
  frontDrape.position.set(0, L.barY - 0.006 * S, L.rBar + L.clothThick * 0.55);
  animGroup.add(frontDrape);
  frontDrapeGeo.dispose();

  const backDrapeGeo = makeSubdividedSheet(L.towelW, L.backDrop, L.clothThick, {
    segX: 16, segY: 12, topWidthRatio: 1.0, bottomWidthRatio: 1.02,
    curveZ: 0.010 * S, slopeZ: 0.018 * S, wrapCurvX: 0.10,
    pleatAmp: 0.0065 * S, pleatCount: 2.5, centered: false
  });
  const backDrape = markNamedPart(makeMesh('towel_drape_back', backDrapeGeo, matLinen));
  backDrape.rotation.y = Math.PI;
  backDrape.position.set(0, L.barY - 0.006 * S, -(L.rBar + L.clothThick * 0.55));
  animGroup.add(backDrape);
  backDrapeGeo.dispose();

  // Woven contrast stripe bands on front & back hems
  const stripeThinH = 0.014 * S;
  const stripeWideH = 0.028 * S;
  const frontHemY = L.barY - 0.006 * S - L.frontDrop;
  const backHemY = L.barY - 0.006 * S - L.backDrop;

  const buildHemStripe = (name, yPos, hVal, zBase, isBack) => {
    const geo = makeSubdividedSheet(L.towelW * 1.015, hVal, 0.005 * S, {
      segX: 14, segY: 2, pleatAmp: 0.007 * S, pleatCount: isBack ? 2.5 : 3.0, centered: true
    });
    const m = makeMesh(name, geo, matStripe);
    if (isBack) m.rotation.y = Math.PI;
    m.position.set(0, yPos, zBase);
    animGroup.add(m);
    geo.dispose();
  };
  const frontStripeZ = L.rBar + L.clothThick * 0.55 + 0.022 * S + 0.004 * S;
  const backStripeZ = -(L.rBar + L.clothThick * 0.55 + 0.018 * S + 0.004 * S);
  buildHemStripe('towel_stripe_front_1', frontHemY + 0.044 * S, stripeWideH, frontStripeZ, false);
  buildHemStripe('towel_stripe_front_2', frontHemY + 0.072 * S, stripeThinH, frontStripeZ - 0.002 * S, false);
  buildHemStripe('towel_stripe_back_1', backHemY + 0.038 * S, stripeWideH, backStripeZ, true);
  buildHemStripe('towel_stripe_back_2', backHemY + 0.064 * S, stripeThinH, backStripeZ + 0.002 * S, true);

  // Woven waffle/herringbone fabric decal on front & back faces
  const matWeaveDecal = makeCanvasDecal('mat_towel_weave_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(72, 62, 50, 0.14)';
    ctx2d.lineWidth = 2;
    const step = 12;
    for (let x = 0; x < w; x += step) {
      ctx2d.beginPath(); ctx2d.moveTo(x, 0); ctx2d.lineTo(x, h); ctx2d.stroke();
    }
    for (let y = 0; y < h; y += step) {
      ctx2d.beginPath(); ctx2d.moveTo(0, y); ctx2d.lineTo(w, y); ctx2d.stroke();
    }
    // Side selvedge woven lines
    ctx2d.fillStyle = stripeHex;
    ctx2d.globalAlpha = 0.72;
    ctx2d.fillRect(16, 0, 8, h);
    ctx2d.fillRect(30, 0, 4, h);
    ctx2d.fillRect(w - 24, 0, 8, h);
    ctx2d.fillRect(w - 34, 0, 4, h);
    // Hemstitch dashes
    ctx2d.globalAlpha = 0.45;
    ctx2d.setLineDash([8, 6]);
    ctx2d.lineWidth = 3;
    ctx2d.strokeStyle = '#5B4B3A';
    ctx2d.beginPath(); ctx2d.moveTo(12, h - 22); ctx2d.lineTo(w - 12, h - 22); ctx2d.stroke();
    ctx2d.setLineDash([]);
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.08 });

  mountSurfaceDecal('towel_weave_front_decal', frontDrape, matWeaveDecal, [L.towelW * 0.92, L.frontDrop * 0.88], {
    face: '+z', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('towel_weave_back_decal', backDrape, matWeaveDecal, [L.towelW * 0.92, L.backDrop * 0.88], {
    face: '-z', surfaceOffset: 0.004 * S, conformToSurface: 'auto', parent: animGroup
  });

  // Stitched cotton twill hanging loop + brass rivet (asymmetric focal accent on top-right)
  const loopPts = [
    [L.towelW * 0.42, L.barY + 0.008 * S, L.rArchOuter - 0.002 * S],
    [L.towelW * 0.49, L.barY + 0.022 * S, L.rArchOuter + 0.012 * S],
    [L.towelW * 0.51, L.barY - 0.014 * S, L.rArchOuter + 0.016 * S],
    [L.towelW * 0.43, L.barY - 0.024 * S, L.rArchOuter + 0.001 * S]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0055 * S, 12, 8, { profile: 'strap', aspect: 0.42 });
  const loopMesh = markNamedPart(makeMesh('towel_hang_loop', loopGeo, matStripe));
  animGroup.add(loopMesh);
  loopGeo.dispose();

  const loopRivet = makeMesh('towel_loop_rivet', new THREE.SphereGeometry(0.0065 * S, 8, 6), matBrass);
  loopRivet.position.set(L.towelW * 0.425, L.barY - 0.008 * S, L.rArchOuter + 0.002 * S);
  animGroup.add(loopRivet);

  // Sewn linen brand care tag on lower-left front corner
  const tagW = 0.068 * S, tagH = 0.032 * S;
  const tagGeo = makeRoundedBox(tagW, tagH, 0.006 * S, 0.002 * S, 1, 2.4);
  const tagMesh = markNamedPart(makeMesh('towel_brand_tag', tagGeo, matTassel));
  tagMesh.position.set(-L.towelW * 0.34, frontHemY + 0.024 * S, frontStripeZ + 0.004 * S);
  tagMesh.rotation.z = 0.04;
  animGroup.add(tagMesh);
  tagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_towel_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = stripeHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#3B322A';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100% LINEN', w * 0.5, h * 0.52, w - 20);
  }, { width: 160, height: 72, roughness: 0.85, metalness: 0.0 });
  mountSurfaceDecal('towel_tag_decal', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.82], {
    face: '+z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // --- Optional Structure 1: Plump Folded Spare Woven Dish Towel on Tray ---
  if (hasFoldedSpare) {
    const spareBotGeo = makeRoundedBox(L.spareW, L.spareLayerH, L.spareD, 0.009 * S, 2, L.smooth);
    const spareBot = markNamedPart(makeMesh('spare_towel_layer_bot', spareBotGeo, matLinen));
    spareBot.position.set(-0.008 * S, L.trayFloorY + L.spareLayerH * 0.5 - 0.002 * S, 0.006 * S);
    spareBot.rotation.y = 0.035;

    const spareTop = markNamedPart(makeMesh('spare_towel_layer_top', spareBotGeo, matLinen));
    spareTop.position.set(-0.006 * S, L.trayFloorY + L.spareLayerH * 1.48 - 0.002 * S, 0.004 * S);
    spareTop.rotation.y = 0.025;
    animGroup.add(spareBot, spareTop);
    spareBotGeo.dispose();

    const spineGeo = makeTaperedTube([
      [L.spareW * 0.48 - 0.008 * S, L.trayFloorY + L.spareLayerH, -L.spareD * 0.46],
      [L.spareW * 0.48 - 0.008 * S, L.trayFloorY + L.spareLayerH, L.spareD * 0.46]
    ], L.spareLayerH * 0.92, 8, 10, { capEnds: true });
    const spineMesh = makeMesh('spare_towel_fold_spine', spineGeo, matLinen);
    animGroup.add(spineMesh);
    spineGeo.dispose();

    const spareStripeGeo = makeRoundedBox(L.spareW * 0.96, 0.005 * S, 0.016 * S, 0.002 * S, 1, 2.4);
    for (const [idx, dz] of [[1, L.spareD * 0.24], [2, -L.spareD * 0.24]]) {
      const st = makeMesh(`spare_towel_stripe_${idx}`, spareStripeGeo, matStripe);
      st.position.set(-0.006 * S, L.trayFloorY + L.spareH - 0.004 * S, dz + 0.004 * S);
      st.rotation.y = 0.025;
      animGroup.add(st);
    }
    spareStripeGeo.dispose();

    const ribbonGeo = makeRoundedBox(0.032 * S, L.spareH + 0.005 * S, L.spareD + 0.008 * S, 0.005 * S, 2, 2.5);
    const ribbon = markNamedPart(makeMesh('spare_towel_ribbon', ribbonGeo, matTassel));
    ribbon.position.set(-0.006 * S, L.trayFloorY + L.spareH * 0.5 - 0.002 * S, 0.005 * S);
    ribbon.rotation.y = 0.03;
    animGroup.add(ribbon);
    ribbonGeo.dispose();

    const spareTag = makeMesh('spare_towel_tag', makeRoundedBox(0.036 * S, 0.012 * S, 0.022 * S, 0.003 * S, 1, 2.4), matBrass);
    spareTag.position.set(-0.006 * S, L.trayFloorY + L.spareH + 0.002 * S, 0.005 * S);
    spareTag.rotation.y = 0.03;
    animGroup.add(spareTag);
  }

  // --- Optional Structure 2: Braided Cotton Fringe Tassels & Brass Corner Clip ---
  if (hasFringeTassels) {
    const rTassel = 0.0065 * S;
    const tasselGeo = makeLatheProfile([
      [0, -L.tasselLen], [rTassel * 1.15, -L.tasselLen], [rTassel * 0.92, -L.tasselLen * 0.35],
      [rTassel * 0.55, -L.tasselLen * 0.16], [rTassel * 0.95, -L.tasselLen * 0.06],
      [rTassel * 0.48, 0.006 * S], [0, 0.006 * S]
    ], 8);
    const tasselCount = 7;
    for (let i = 0; i < tasselCount; i++) {
      const u = (i / (tasselCount - 1)) - 0.5;
      const tx = u * (L.towelW * 0.92);
      const tf = makeMesh(`towel_tassel_f_${i + 1}`, tasselGeo, matTassel);
      tf.position.set(tx, frontHemY + 0.004 * S, frontStripeZ - 0.003 * S);
      tf.rotation.set((rand() - 0.5) * 0.10, 0, (rand() - 0.5) * 0.12);
      animGroup.add(tf);

      const tb = makeMesh(`towel_tassel_b_${i + 1}`, tasselGeo, matTassel);
      tb.position.set(tx, backHemY + 0.004 * S, backStripeZ + 0.003 * S);
      tb.rotation.set((rand() - 0.5) * 0.10, 0, (rand() - 0.5) * 0.12);
      animGroup.add(tb);
    }
    tasselGeo.dispose();

    // Chunky brass towel clip clamped asymmetrically on the upper-left arch
    const clipX = -L.towelW * 0.36;
    const clipBody = markNamedPart(makeMesh(
      'towel_clip_body',
      bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.044 * S, 0.006 * S, 2, 2.6)),
      matBrass
    ));
    clipBody.position.set(clipX, L.barY + L.rArchOuter + 0.006 * S, 0);
    const clipJaw = makeMesh(
      'towel_clip_jaw',
      bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.5)),
      matBrass
    );
    clipJaw.position.set(clipX, L.barY + L.rArchOuter + 0.028 * S, 0);
    animGroup.add(clipBody, clipJaw);
  }

  addSocket('tabletop_center', animGroup, [0, L.trayFloorY + (hasFoldedSpare ? L.spareH : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.barY + L.rArchOuter, 0], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_woven_dish_towel',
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