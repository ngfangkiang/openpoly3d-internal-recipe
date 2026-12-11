// Asset: dish_towel | Pack: interior | OpenPoly3D V1.0 Recipe
// Cozy artisan countertop kitchen dish towel draped on a turned wooden rail with clothespin, woven pattern decals, optional folded spare towel, and side scrub brush.

export const meta = {
  id: 'dish_towel',
  name: 'Artisan Kitchen Dish Towel',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_surface', 'kitchen_linen', 'customizable_colorway', 'swayable_cloth'],
  sceneTags: ['kitchen', 'dish_towel', 'linen', 'cloth', 'interior', 'cozy', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Recessed wooden base tray zone for folded spare linen, soap bar, or small kitchen props',
    wall_mount: 'Rear base edge alignment point for kitchen counter backsplash placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gingham_red',
      options: ['gingham_red', 'nordic_sage', 'coastal_indigo']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towelWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasFoldedSpare: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPegBrush: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swayAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.28,
      max: 0.28,
      step: 0.04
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
      label: 'Gingham Red Dish Towel',
      values: { colorway: 'gingham_red', accentColor: '', towelWidth: 0.34, hasFoldedSpare: true, hasPegBrush: true, swayAngle: 0.0, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Sage Counter Rail',
      values: { colorway: 'nordic_sage', accentColor: '', towelWidth: 0.26, hasFoldedSpare: false, hasPegBrush: false, swayAngle: 0.0, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Coastal Linen Set',
      values: { colorway: 'coastal_indigo', accentColor: '', towelWidth: 0.44, hasFoldedSpare: true, hasPegBrush: true, swayAngle: 0.08, scale: 1.25 }
    },
    night_or_state: {
      label: 'Breeze-Swayed Kitchen Linen',
      values: { colorway: 'coastal_indigo', accentColor: '#FF9E2C', towelWidth: 0.34, hasFoldedSpare: true, hasPegBrush: false, swayAngle: 0.22, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sage Towel & Scrub Brush',
      values: { colorway: 'nordic_sage', accentColor: '#C93B4B', towelWidth: 0.38, hasFoldedSpare: false, hasPegBrush: true, swayAngle: -0.14, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_cutting_board',
    'ceramic_dish_rack',
    'kitchen_spice_jar_set',
    'enamel_tea_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeSubdividedSheet, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gingham_red', 'nordic_sage', 'coastal_indigo'], 'gingham_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towelWidth = clamp(options.towelWidth, 0.26, 0.44, 0.34);
  const hasFoldedSpare = options.hasFoldedSpare !== undefined ? Boolean(options.hasFoldedSpare) : true;
  const hasPegBrush = options.hasPegBrush !== undefined ? Boolean(options.hasPegBrush) : true;
  const swayAngle = clamp(options.swayAngle, -0.28, 0.28, 0.0);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, towelWidth, hasFoldedSpare, hasPegBrush, swayAngle, scale: scaleVal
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
    gingham_red:    { linen: '#FFF6E5', stripe: '#C93B4B', wood: '#8E5E36', pegWood: '#D2A673', brass: '#D4A24C', bristle: '#E4CFA0', rubber: '#3A404A' },
    nordic_sage:    { linen: '#F4F1E6', stripe: '#5E8C6A', wood: '#C8A47A', pegWood: '#DFC19A', brass: '#C79B4B', bristle: '#DFC99B', rubber: '#474E58' },
    coastal_indigo: { linen: '#F7F8FA', stripe: '#2F5FA8', wood: '#70492B', pegWood: '#CCA06E', brass: '#D9AD52', bristle: '#E0CB9E', rubber: '#323842' }
  };
  const pal = PALETTES[colorway] || PALETTES.gingham_red;
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const S = scaleVal;
  const railW = (towelWidth + 0.14) * S;
  const baseW = railW + 0.06 * S;
  const baseD = 0.21 * S;
  const baseH = 0.032 * S;
  const footH = 0.012 * S;
  const postH = 0.38 * S;
  const barY = footH + baseH + postH - 0.044 * S;
  const postX = railW * 0.5 - 0.022 * S;
  const rPost = 0.017 * S;
  const rBar = 0.014 * S;
  const towelW = towelWidth * S;
  const towelThick = 0.012 * S;
  const drapeFrontLen = 0.255 * S;
  const drapeBackLen = 0.215 * S;

  const L = strictLayout({
    S, railW, baseW, baseD, baseH, footH, postH, barY, postX,
    rPost, rBar, towelW, towelThick, drapeFrontLen, drapeBackLen
  });

  const matLinen = makeMat('mat_towel_linen', 'primary_surface', {
    color: pal.linen, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_towel_trim', 'cloth_accent', {
    color: stripeHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matPegWood = makeMat('mat_peg_wood', 'secondary_trim', {
    color: pal.pegWood, roughness: 0.68, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBristle = makeMat('mat_brush_bristle', 'cloth_accent', {
    color: pal.bristle, roughness: 0.90, metalness: 0.0, microKind: 'woven_basket'
  });
  const matRubber = makeMat('mat_rubber_foot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });

  const matFrontDecal = makeCanvasDecal('mat_towel_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = stripeHex;
    ctx2d.globalAlpha = 0.22;
    const step = 32;
    for (let x = 0; x < w; x += step * 2) ctx2d.fillRect(x, 0, step, h);
    for (let y = 0; y < h; y += step * 2) ctx2d.fillRect(0, y, w, step);
    ctx2d.globalAlpha = 0.88;
    ctx2d.fillRect(0, h * 0.72, w, 14);
    ctx2d.fillRect(0, h * 0.78, w, 6);
    ctx2d.fillRect(0, h * 0.10, w, 6);
    ctx2d.strokeStyle = stripeHex;
    ctx2d.lineWidth = 4;
    ctx2d.setLineDash([10, 8]);
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.setLineDash([]);
    ctx2d.globalAlpha = 0.95;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(w * 0.30, h * 0.83, w * 0.40, h * 0.11);
    ctx2d.strokeStyle = stripeHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w * 0.30, h * 0.83, w * 0.40, h * 0.11);
    ctx2d.fillStyle = stripeHex;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KITCHEN LINEN', w * 0.5, h * 0.885, w * 0.34);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, alphaTest: 0.05 });

  const matBackDecal = makeCanvasDecal('mat_towel_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = stripeHex;
    ctx2d.globalAlpha = 0.20;
    const step = 32;
    for (let x = 0; x < w; x += step * 2) ctx2d.fillRect(x, 0, step, h);
    for (let y = 0; y < h; y += step * 2) ctx2d.fillRect(0, y, w, step);
    ctx2d.globalAlpha = 0.85;
    ctx2d.fillRect(0, h * 0.74, w, 12);
    ctx2d.fillRect(0, h * 0.80, w, 5);
  }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0, alphaTest: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gingham_red;
    const sHex = rHex(applied.accentColor, p.stripe);
    if (matByName.mat_towel_linen) matByName.mat_towel_linen.color.set(p.linen);
    if (matByName.mat_towel_trim) matByName.mat_towel_trim.color.set(sHex);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_peg_wood) matByName.mat_peg_wood.color.set(p.pegWood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_brush_bristle) matByName.mat_brush_bristle.color.set(p.bristle);
    if (matByName.mat_rubber_foot) matByName.mat_rubber_foot.color.set(p.rubber);
  });

  // 1. Artisan Wooden Countertop Towel Stand
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.022 * S, 0.011 * S, 0.007 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('towel_stand_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.019 * S, L.footH * 0.65], [0.015 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.036 * S), 0, sz * (L.baseD * 0.5 - 0.032 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.42, 0.010 * S, 0.010 * S, 0.003 * S, 1, roleProfile.smoothness));
  const frontTrim = makeMesh('stand_front_trim', trimBarGeo, matBrass);
  frontTrim.position.set(0, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.003 * S);
  const rearTrim = makeMesh('stand_rear_trim', trimBarGeo, matBrass);
  rearTrim.position.set(0, L.footH + L.baseH * 0.5, -(L.baseD * 0.5 + 0.003 * S));
  animGroup.add(frontTrim, rearTrim);
  trimBarGeo.dispose();

  const postGeo = makeLatheProfile([
    [0, 0],
    [L.rPost * 1.18, 0],
    [L.rPost * 1.14, 0.028 * S],
    [L.rPost * 0.96, 0.065 * S],
    [L.rPost * 0.88, L.postH - 0.062 * S],
    [L.rPost * 1.15, L.postH - 0.044 * S],
    [L.rPost * 0.90, L.postH - 0.022 * S],
    [L.rPost * 1.05, L.postH - 0.008 * S],
    [0, L.postH]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.42, 0], [L.rPost * 1.38, 0.016 * S], [L.rPost * 1.16, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const ringGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rBar + 0.008 * S, -0.012 * S], [L.rBar + 0.009 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * L.postX;
    const post = markNamedPart(makeMesh(`stand_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.footH + L.baseH - 0.010 * S, 0);
    animGroup.add(post);

    const collar = makeMesh(`post_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(px, L.footH + L.baseH - 0.004 * S, 0);
    animGroup.add(collar);

    const ring = makeMesh(`bar_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.z = -Math.PI * 0.5;
    ring.position.set(px - sgn * 0.014 * S, L.barY, 0);
    animGroup.add(ring);
  }
  postGeo.dispose(); collarGeo.dispose(); ringGeo.dispose();

  const barHalfLen = L.postX + 0.040 * S;
  const barGeo = makeLatheProfile([
    [0, -barHalfLen],
    [L.rBar * 1.25, -barHalfLen + 0.006 * S],
    [L.rBar * 1.28, -barHalfLen + 0.018 * S],
    [L.rBar, -barHalfLen + 0.024 * S],
    [L.rBar, barHalfLen - 0.024 * S],
    [L.rBar * 1.28, barHalfLen - 0.018 * S],
    [L.rBar * 1.25, barHalfLen - 0.006 * S],
    [0, barHalfLen]
  ], 12);
  const barMesh = markNamedPart(makeMesh('towel_rail_bar', barGeo, matWood));
  barMesh.rotation.z = -Math.PI * 0.5;
  barMesh.position.set(0, L.barY, 0);
  animGroup.add(barMesh);
  barGeo.dispose();

  const capGeo = new THREE.SphereGeometry(L.rBar * 0.62, 8, 6);
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`rail_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.position.set(sgn * (barHalfLen + 0.002 * S), L.barY, 0);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // 2. Draped Kitchen Dish Towel (Zeroed Pivot + Preview Sway Offset)
  const towelPivot = markNamedPart(mountPivotAtLocal('towel_drape_pivot', animGroup, [0, L.barY, 0], {
    role: 'cloth_drape',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 22] }
  }));
  const towelOff = makeOffsetGroup(towelPivot, 'towel_sway_offset', { rot: [swayAngle, 0, 0] });

  const rIn = L.rBar - 0.001 * S;
  const rOut = L.rBar + L.towelThick;
  const crestPts = [[rOut, -0.014 * S]];
  for (let i = 0; i <= 10; i++) {
    const ang = (i / 10) * Math.PI;
    crestPts.push([Math.cos(ang) * rOut, Math.sin(ang) * rOut]);
  }
  crestPts.push([-rOut, -0.014 * S], [-rIn, -0.014 * S]);
  for (let i = 10; i >= 0; i--) {
    const ang = (i / 10) * Math.PI;
    crestPts.push([Math.cos(ang) * rIn, Math.sin(ang) * rIn]);
  }
  crestPts.push([rIn, -0.014 * S]);

  const crestGeo = makeBeveledExtrude(crestPts, L.towelW, 0.003 * S, {
    axis: 'x', bevelSegments: 2, cornerRadius: 0.002 * S
  });
  const crestMesh = markNamedPart(makeMesh('towel_top_crest', crestGeo, matLinen));
  towelOff.add(crestMesh);
  crestGeo.dispose();

  const frontDrapeGeo = makeSubdividedSheet(L.towelW, L.drapeFrontLen, L.towelThick, {
    segX: 14, segY: 10, topWidthRatio: 1.0, bottomWidthRatio: 1.05,
    curveZ: 0.014 * S, slopeZ: 0.016 * S, pleatAmp: 0.0065 * S, pleatCount: 3.5, centered: false
  });
  const frontDrape = markNamedPart(makeMesh('towel_front_drape', frontDrapeGeo, matLinen));
  frontDrape.position.set(0, -0.008 * S, L.rBar + L.towelThick * 0.5);
  towelOff.add(frontDrape);
  frontDrapeGeo.dispose();

  const backDrapeGeo = makeSubdividedSheet(L.towelW * 0.98, L.drapeBackLen, L.towelThick, {
    segX: 12, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 1.04,
    curveZ: -0.012 * S, slopeZ: -0.015 * S, pleatAmp: 0.005 * S, pleatCount: 3.0, centered: false
  });
  const backDrape = markNamedPart(makeMesh('towel_back_drape', backDrapeGeo, matLinen));
  backDrape.position.set(0, -0.008 * S, -(L.rBar + L.towelThick * 0.5));
  towelOff.add(backDrape);
  backDrapeGeo.dispose();

  const frontHemGeo = makeSubdividedSheet(L.towelW * 1.052, 0.024 * S, L.towelThick + 0.003 * S, {
    segX: 14, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 1.01,
    pleatAmp: 0.0065 * S, pleatCount: 3.5, centered: false
  });
  const frontHem = makeMesh('towel_front_hem', frontHemGeo, matStripe);
  frontHem.position.set(0, -0.004 * S - L.drapeFrontLen, L.rBar + L.towelThick * 0.5 + 0.016 * S);
  towelOff.add(frontHem);
  frontHemGeo.dispose();

  const backHemGeo = makeSubdividedSheet(L.towelW * 1.022, 0.022 * S, L.towelThick + 0.003 * S, {
    segX: 12, segY: 2, topWidthRatio: 1.0, bottomWidthRatio: 1.01,
    pleatAmp: 0.005 * S, pleatCount: 3.0, centered: false
  });
  const backHem = makeMesh('towel_back_hem', backHemGeo, matStripe);
  backHem.position.set(0, -0.004 * S - L.drapeBackLen, -(L.rBar + L.towelThick * 0.5 + 0.015 * S));
  towelOff.add(backHem);
  backHemGeo.dispose();

  mountSurfaceDecal('towel_front_pattern', frontDrape, matFrontDecal, [L.towelW * 0.94, L.drapeFrontLen * 0.90], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: towelOff
  });
  mountSurfaceDecal('towel_back_pattern', backDrape, matBackDecal, [L.towelW * 0.92, L.drapeBackLen * 0.88], {
    face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: towelOff
  });

  // Sewn corner hanging loop on front-left bottom corner
  const loopX = L.towelW * 0.44;
  const loopY = -0.020 * S - L.drapeFrontLen;
  const loopZ = L.rBar + L.towelThick * 0.5 + 0.016 * S;
  const hangLoopGeo = makeTaperedTube([
    [loopX - 0.008 * S, loopY + 0.010 * S, loopZ],
    [loopX - 0.004 * S, loopY - 0.018 * S, loopZ + 0.008 * S],
    [loopX + 0.016 * S, loopY - 0.022 * S, loopZ + 0.006 * S],
    [loopX + 0.012 * S, loopY + 0.010 * S, loopZ]
  ], 0.0042 * S, 12, 6, { profile: 'strap', aspect: 0.55 });
  const hangLoop = markNamedPart(makeMesh('towel_hang_loop', hangLoopGeo, matStripe));
  towelOff.add(hangLoop);
  hangLoopGeo.dispose();

  // Asymmetric wooden clothespin clipping top-right corner of the draped towel
  const pinX = -L.towelW * 0.34;
  const pinJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.011 * S, 0.003 * S, 1, 2.5));
  const pinFront = markNamedPart(makeMesh('towel_clothespin_front', pinJawGeo, matPegWood));
  pinFront.position.set(pinX, L.rBar + 0.028 * S, L.rBar + L.towelThick + 0.004 * S);
  pinFront.rotation.x = -0.14;
  const pinBack = makeMesh('towel_clothespin_back', pinJawGeo, matPegWood);
  pinBack.position.set(pinX, L.rBar + 0.028 * S, -(L.rBar + L.towelThick + 0.004 * S));
  pinBack.rotation.x = 0.14;
  const pinSpringGeo = makeLatheProfile([
    [0, -0.011 * S], [0.008 * S, -0.011 * S], [0.008 * S, 0.011 * S], [0, 0.011 * S]
  ], 8);
  const pinSpring = makeMesh('towel_clothespin_spring', pinSpringGeo, matBrass);
  pinSpring.rotation.z = -Math.PI * 0.5;
  pinSpring.position.set(pinX, L.rBar + 0.036 * S, 0);
  towelOff.add(pinFront, pinBack, pinSpring);
  pinJawGeo.dispose(); pinSpringGeo.dispose();

  // 3. Optional Folded Spare Dish Towel Resting in Base Tray
  if (hasFoldedSpare) {
    const spareW = Math.min(L.towelW * 0.58, L.baseW * 0.44);
    const spareD = L.baseD * 0.62;
    const layerH = 0.024 * S;
    const trayFloorY = L.footH + L.baseH - 0.011 * S;
    const spareX = -L.baseW * 0.12;
    const spareGroup = makeOffsetGroup(animGroup, 'spare_towel_offset', { rot: [0, 0.05, 0], pos: [spareX, trayFloorY, 0.006 * S] });

    const layerGeo = makeRoundedBox(spareW, layerH, spareD, 0.009 * S, 2, 2.2);
    const spareBot = markNamedPart(makeMesh('spare_towel_bottom', layerGeo, matLinen));
    spareBot.position.set(0, layerH * 0.5, 0);
    const spareTop = makeMesh('spare_towel_top', layerGeo, matLinen);
    spareTop.position.set(0.003 * S, layerH * 1.42, -0.002 * S);
    const spineGeo = makeLatheProfile([
      [0, -spareD * 0.46], [layerH * 0.92, -spareD * 0.44], [layerH * 0.92, spareD * 0.44], [0, spareD * 0.46]
    ], 10);
    const spareSpine = makeMesh('spare_towel_fold_spine', spineGeo, matLinen);
    spareSpine.rotation.x = Math.PI * 0.5;
    spareSpine.position.set(-spareW * 0.47, layerH * 0.96, 0);

    const ribbonGeo = makeRoundedBox(0.022 * S, layerH * 1.98, spareD + 0.008 * S, 0.004 * S, 1, 2.4);
    const spareRibbon = makeMesh('spare_towel_ribbon', ribbonGeo, matStripe);
    spareRibbon.position.set(0.002 * S, layerH * 0.96, 0);

    const tagGeo = makeRoundedBox(0.032 * S, 0.006 * S, 0.020 * S, 0.002 * S, 1, 2.4);
    const spareTag = makeMesh('spare_towel_tag', tagGeo, matPegWood);
    spareTag.position.set(0.002 * S, layerH * 1.96, 0);
    spareTag.rotation.y = -0.18;

    spareGroup.add(spareBot, spareTop, spareSpine, spareRibbon, spareTag);
    layerGeo.dispose(); spineGeo.dispose(); ribbonGeo.dispose(); tagGeo.dispose();
  }

  // 4. Optional Side Brass Peg & Hanging Wooden Dish Scrub Brush
  if (hasPegBrush) {
    const pegY = L.barY - 0.078 * S;
    const pegGeo = makeTaperedTube([
      [L.postX + L.rPost * 0.4, pegY, 0],
      [L.postX + L.rPost + 0.034 * S, pegY, 0],
      [L.postX + L.rPost + 0.044 * S, pegY + 0.018 * S, 0]
    ], [0.0055 * S, 0.0048 * S, 0.0062 * S], 10, 8);
    const pegMesh = markNamedPart(makeMesh('side_peg_hook', pegGeo, matBrass));
    animGroup.add(pegMesh);
    pegGeo.dispose();

    const brushX = L.postX + L.rPost + 0.028 * S;
    const cordGeo = makeTaperedTube([
      [brushX, pegY + 0.004 * S, 0.005 * S],
      [brushX + 0.006 * S, pegY - 0.032 * S, 0.004 * S],
      [brushX, pegY - 0.068 * S, 0],
      [brushX - 0.006 * S, pegY - 0.032 * S, -0.004 * S],
      [brushX, pegY + 0.004 * S, -0.005 * S]
    ], 0.0028 * S, 12, 6);
    const cordMesh = makeMesh('dish_brush_cord', cordGeo, matStripe);
    animGroup.add(cordMesh);
    cordGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.030 * S, 0.018 * S], [0.013 * S, 0.036 * S],
      [0.011 * S, 0.092 * S], [0.015 * S, 0.112 * S], [0, 0.116 * S]
    ], 12);
    const brushHead = markNamedPart(makeMesh('dish_brush_handle', handleGeo, matPegWood));
    brushHead.position.set(brushX, pegY - 0.178 * S, 0);
    animGroup.add(brushHead);
    handleGeo.dispose();

    const bristleGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.031 * S, 0.024 * S], [0, 0.026 * S]
    ], 12);
    const bristles = makeMesh('dish_brush_bristles', bristleGeo, matBristle);
    bristles.rotation.x = Math.PI * 0.5;
    bristles.position.set(brushX, pegY - 0.168 * S, 0.018 * S);
    animGroup.add(bristles);
    bristleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.footH + L.baseH - 0.011 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.footH + L.baseH * 0.5, -L.baseD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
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