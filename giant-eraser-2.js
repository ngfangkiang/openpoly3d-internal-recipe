// Asset: giant_eraser | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Two-tone vinyl-chibi rubber eraser obstacle with sliding printed sleeve, foil cuffs, and curled shavings.

export const meta = {
  id: 'giant_eraser',
  name: 'Giant Eraser',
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
  affordances: ['placeable_floor', 'stackable_top', 'obstacle_prop', 'sliding_sleeve', 'customizable_colorway'],
  sceneTags: ['eraser', 'stationery', 'giant', 'casual', 'minigame', 'obstacle', 'school', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the paperboard sleeve for stacking small props, coins, or status VFX',
    slot_1: 'Exposed soft-rubber ledge on the left side for placing pickups or mini props',
    slot_2: 'Exposed abrasive-rubber ledge on the right side for placing pickups or mini props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pink_blue',
      options: ['classic_pink_blue', 'pastel_mint_peach', 'retro_neon_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eraserLength: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.20,
      max: 2.10,
      step: 0.05
    },
    hasEraserCrumbs: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    sleeveSlide: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      values: { colorway: 'classic_pink_blue', accentColor: '', eraserLength: 1.60, hasEraserCrumbs: true, sleeveSlide: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pastel Block',
      values: { colorway: 'pastel_mint_peach', accentColor: '', eraserLength: 1.20, hasEraserCrumbs: false, sleeveSlide: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Jumbo Classroom Obstacle',
      values: { colorway: 'classic_pink_blue', accentColor: '#FF9E2C', eraserLength: 2.10, hasEraserCrumbs: true, sleeveSlide: 0.4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcade Glow Eraser',
      values: { colorway: 'retro_neon_arcade', accentColor: '#00E5FF', eraserLength: 1.65, hasEraserCrumbs: true, sleeveSlide: -0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slid Sleeve Pastel',
      values: { colorway: 'pastel_mint_peach', accentColor: '#FF3B6B', eraserLength: 1.85, hasEraserCrumbs: false, sleeveSlide: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_wooden_pencil',
    'giant_plastic_ruler',
    'giant_paper_clip',
    'giant_pencil_sharpener'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pink_blue', 'pastel_mint_peach', 'retro_neon_arcade'], 'classic_pink_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eraserLength = clamp(options.eraserLength, 1.20, 2.10, 1.60);
  const hasEraserCrumbs = options.hasEraserCrumbs !== undefined ? Boolean(options.hasEraserCrumbs) : true;
  const sleeveSlide = clamp(options.sleeveSlide, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.40, 1.0);

  setAppliedOptions({
    colorway, accentColor, eraserLength, hasEraserCrumbs, sleeveSlide, nightMode, scale: scaleVal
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
      softRubber: '#EC7892',
      gritRubber: '#3A74C4',
      seamCore: '#D9C7BE',
      sleeve: '#FFF6E5',
      sleeveTrim: '#C93B4B',
      foil: '#D4A24C',
      glow: '#FF9E2C'
    },
    pastel_mint_peach: {
      softRubber: '#F6A488',
      gritRubber: '#6BC2A6',
      seamCore: '#E6DDD2',
      sleeve: '#F2F5FA',
      sleeveTrim: '#2F6FD6',
      foil: '#C8D2DC',
      glow: '#FF3B6B'
    },
    retro_neon_arcade: {
      softRubber: '#E04F7B',
      gritRubber: '#2B59C3',
      seamCore: '#4B5362',
      sleeve: '#2E333B',
      sleeveTrim: '#00E5FF',
      foil: '#D4A24C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pink_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = eraserLength * S;
  const depth = 0.78 * S;
  const height = 0.42 * S;
  const bevelSlope = 0.14 * S;
  const bodyBevel = 0.030 * S;
  const splitX = len * 0.14;
  const sleeveThick = 0.022 * S;
  const sleeveClear = 0.008 * S;
  const bodyBotY = 0.012 * S;
  const bodyTopY = bodyBotY + height;
  const bodyCenterY = bodyBotY + height * 0.5;
  const sleeveLen = len * 0.48;
  const sleeveOuterD = depth + 2 * (sleeveClear + sleeveThick);
  const sleeveTopCenterY = bodyTopY + sleeveClear + sleeveThick * 0.5;
  const sleeveTopOuterY = bodyTopY + sleeveClear + sleeveThick;
  const sleeveSideH = (bodyTopY + sleeveClear) - sleeveThick + 0.016 * S;
  const sleeveSideCenterY = sleeveThick * 0.5 + (bodyTopY + sleeveClear) * 0.5;
  const sleeveMaxSlide = len * 0.13;
  const slideOffsetX = sleeveSlide * sleeveMaxSlide;
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.65, 2.40);

  const L = strictLayout({
    S, len, depth, height, bevelSlope, bodyBevel, splitX,
    sleeveThick, sleeveClear, bodyBotY, bodyTopY, bodyCenterY,
    sleeveLen, sleeveOuterD, sleeveTopCenterY, sleeveTopOuterY,
    sleeveSideH, sleeveSideCenterY, sleeveMaxSlide, slideOffsetX,
    smoothVal, hasEraserCrumbs
  });

  const matSoftRubber = makeMat('mat_eraser_soft', 'primary_surface', {
    color: pal.softRubber,
    roughness: 0.80,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35,
    aoMode: 'warm'
  });
  const matGritRubber = makeMat('mat_eraser_grit', 'secondary_trim', {
    color: pal.gritRubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.55,
    aoMode: 'cool'
  });
  const matSeam = makeMat('mat_eraser_seam', 'secondary_trim', {
    color: pal.seamCore,
    roughness: 0.78,
    metalness: 0.02
  });
  const matSleeve = makeMat('mat_eraser_sleeve', 'cloth_accent', {
    color: pal.sleeve,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.18,
    aoMode: 'warm'
  });
  const matSleeveTrim = makeMat('mat_eraser_sleeve_trim', 'cloth_accent', {
    color: pal.sleeveTrim,
    roughness: 0.58,
    metalness: 0.04
  });
  const matFoil = makeMat('mat_eraser_foil', 'metal_hardware', {
    color: pal.foil,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_eraser_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pink_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eraser_soft) matByName.mat_eraser_soft.color.set(p.softRubber);
    if (matByName.mat_eraser_grit) matByName.mat_eraser_grit.color.set(p.gritRubber);
    if (matByName.mat_eraser_seam) matByName.mat_eraser_seam.color.set(p.seamCore);
    if (matByName.mat_eraser_sleeve) matByName.mat_eraser_sleeve.color.set(p.sleeve);
    if (matByName.mat_eraser_sleeve_trim) matByName.mat_eraser_sleeve_trim.color.set(p.sleeveTrim);
    if (matByName.mat_eraser_foil) matByName.mat_eraser_foil.color.set(p.foil);
    if (matByName.mat_eraser_glow) {
      matByName.mat_eraser_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eraser_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_eraser_glow, gHex, 1.35);
    }
  });

  const extrudeD = L.depth - 2 * L.bodyBevel;
  const halfH = L.height * 0.5;
  const pinkPts = [
    [-L.len * 0.5, -halfH],
    [L.splitX - 0.005 * S, -halfH],
    [L.splitX - 0.005 * S, halfH],
    [-L.len * 0.5 + L.bevelSlope, halfH]
  ];
  const pinkGeo = makeBeveledExtrude(pinkPts, extrudeD, L.bodyBevel, {
    axis: 'z',
    cornerRadius: 0.036 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const pinkMesh = markNamedPart(makeMesh('eraser_pink_body', pinkGeo, matSoftRubber));
  pinkMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(pinkMesh);
  pinkGeo.dispose();

  const bluePts = [
    [L.splitX + 0.005 * S, -halfH],
    [L.len * 0.5, -halfH],
    [L.len * 0.5 - L.bevelSlope, halfH],
    [L.splitX + 0.005 * S, halfH]
  ];
  const blueGeo = makeBeveledExtrude(bluePts, extrudeD, L.bodyBevel, {
    axis: 'z',
    cornerRadius: 0.036 * S,
    bevelSegments: 2,
    smoothBevel: true
  });
  const blueMesh = markNamedPart(makeMesh('eraser_blue_body', blueGeo, matGritRubber));
  blueMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(blueMesh);
  blueGeo.dispose();

  const seamGeo = makeRoundedBox(0.032 * S, L.height - 0.026 * S, L.depth - 0.026 * S, 0.008 * S, 2, L.smoothVal);
  const seamMesh = makeMesh('eraser_center_seam', seamGeo, matSeam);
  seamMesh.position.set(L.splitX, L.bodyCenterY, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const tipSlopeAngle = Math.atan2(L.bevelSlope, L.height);
  const tipPadGeo = makeRoundedBox(0.022 * S, L.height * 0.62, L.depth * 0.68, 0.008 * S, 2, L.smoothVal);
  const pinkTipPad = makeMesh('eraser_pink_rub_pad', tipPadGeo, matSeam);
  pinkTipPad.position.set(-L.len * 0.5 + L.bevelSlope * 0.5, L.bodyCenterY, 0);
  pinkTipPad.rotation.z = -tipSlopeAngle;
  animGroup.add(pinkTipPad);

  const blueTipPad = makeMesh('eraser_blue_grit_pad', tipPadGeo, matGritRubber);
  blueTipPad.position.set(L.len * 0.5 - L.bevelSlope * 0.5, L.bodyCenterY, 0);
  blueTipPad.rotation.z = tipSlopeAngle;
  animGroup.add(blueTipPad);
  tipPadGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    for (const [idx, yFrac] of [[1, 0.36], [2, 0.64]]) {
      const ribPink = makeMesh(`eraser_grip_pink_${faceTag}_${idx}`, gripRibGeo, matSoftRubber);
      ribPink.position.set(-L.len * 0.37, L.bodyBotY + L.height * yFrac, sz * (L.depth * 0.5 + 0.004 * S));
      animGroup.add(ribPink);

      const ribBlue = makeMesh(`eraser_grip_blue_${faceTag}_${idx}`, gripRibGeo, matGritRubber);
      ribBlue.position.set(L.len * 0.37, L.bodyBotY + L.height * yFrac, sz * (L.depth * 0.5 + 0.004 * S));
      animGroup.add(ribBlue);
    }
  }
  gripRibGeo.dispose();

  const sleevePivot = markNamedPart(mountPivotAtLocal('sleeve_pivot', animGroup, [0, 0, 0], {
    role: 'sleeve_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.sleeveMaxSlide, L.sleeveMaxSlide] },
    defaultOpenRatio: sleeveSlide
  }));
  const sleeveOffset = makeOffsetGroup(sleevePivot, 'sleeve_slide_offset', { rot: [0, 0, 0], pos: [L.slideOffsetX, 0, 0] });

  const sleeveBotGeo = makeRoundedBox(L.sleeveLen, L.sleeveThick, L.sleeveOuterD, 0.007 * S, 2, L.smoothVal);
  const sleeveBot = markNamedPart(makeMesh('sleeve_bottom', sleeveBotGeo, matSleeve));
  sleeveBot.position.set(0, L.sleeveThick * 0.5, 0);
  sleeveOffset.add(sleeveBot);
  sleeveBotGeo.dispose();

  const sleeveTopGeo = makeRoundedBox(L.sleeveLen, L.sleeveThick, L.sleeveOuterD, 0.007 * S, 2, L.smoothVal);
  const sleeveTop = markNamedPart(makeMesh('sleeve_top', sleeveTopGeo, matSleeve));
  sleeveTop.position.set(0, L.sleeveTopCenterY, 0);
  sleeveOffset.add(sleeveTop);
  sleeveTopGeo.dispose();

  const sleeveSideGeo = makeRoundedBox(L.sleeveLen - 0.016 * S, L.sleeveSideH, L.sleeveThick, 0.006 * S, 2, L.smoothVal);
  const sleeveFront = markNamedPart(makeMesh('sleeve_front', sleeveSideGeo, matSleeve));
  sleeveFront.position.set(0, L.sleeveSideCenterY, L.depth * 0.5 + L.sleeveClear + L.sleeveThick * 0.5);
  sleeveOffset.add(sleeveFront);

  const sleeveBack = markNamedPart(makeMesh('sleeve_back', sleeveSideGeo, matSleeve));
  sleeveBack.position.set(0, L.sleeveSideCenterY, -(L.depth * 0.5 + L.sleeveClear + L.sleeveThick * 0.5));
  sleeveOffset.add(sleeveBack);
  sleeveSideGeo.dispose();

  const creaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen - 0.024 * S, 0.024 * S, 0.024 * S, 0.009 * S, 1, 2.4));
  const zEdge = L.sleeveOuterD * 0.5 - 0.006 * S;
  for (const [cTag, cy, cz] of [
    ['tf', L.sleeveTopOuterY - 0.006 * S, zEdge],
    ['tb', L.sleeveTopOuterY - 0.006 * S, -zEdge],
    ['bf', 0.012 * S, zEdge],
    ['bb', 0.012 * S, -zEdge]
  ]) {
    const crease = makeMesh(`sleeve_crease_${cTag}`, creaseGeo, matSleeveTrim);
    crease.position.set(0, cy, cz);
    sleeveOffset.add(crease);
  }
  creaseGeo.dispose();

  const bandZ = L.sleeveOuterD * 0.5 + 0.006 * S;
  const bandTopY = L.sleeveTopOuterY + 0.005 * S;
  const bandBotY = 0.012 * S;
  const cuffLoopPts = [
    [0, bandBotY, -bandZ],
    [0, bandTopY, -bandZ],
    [0, bandTopY, bandZ],
    [0, bandBotY, bandZ]
  ];
  const cuffGeo = bakeConvexEdgeHighlight(makeTaperedTube(cuffLoopPts, 0.013 * S, 20, 6, {
    closed: true,
    profile: 'strap',
    aspect: 1.55,
    normalHint: [1, 0, 0]
  }));
  for (const [bTag, bx] of [['l', -L.sleeveLen * 0.5 + 0.026 * S], ['r', L.sleeveLen * 0.5 - 0.026 * S]]) {
    const cuff = markNamedPart(makeMesh(`sleeve_foil_band_${bTag}`, cuffGeo, matFoil));
    cuff.position.set(bx, 0, 0);
    sleeveOffset.add(cuff);
  }
  cuffGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [sIdx, sx] of [[1, -L.sleeveLen * 0.28], [2, L.sleeveLen * 0.28]]) {
    const stapleBack = makeMesh(`sleeve_staple_back_${sIdx}`, stapleGeo, matFoil);
    stapleBack.position.set(sx, L.sleeveSideCenterY - L.sleeveSideH * 0.28, -(L.sleeveOuterD * 0.5 + 0.004 * S));
    sleeveOffset.add(stapleBack);
  }
  stapleGeo.dispose();

  const rStud = 0.026 * S;
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rStud, 0)));
  const topStudL = makeMesh('eraser_glow_stud_top_l', studGeo, matGlow, false);
  topStudL.position.set(-L.sleeveLen * 0.36, L.sleeveTopOuterY + 0.010 * S, 0);
  topStudL.scale.set(1.0, 0.48, 1.0);
  sleeveOffset.add(topStudL);

  const topStudR = makeMesh('eraser_glow_stud_top_r', studGeo, matGlow, false);
  topStudR.position.set(L.sleeveLen * 0.36, L.sleeveTopOuterY + 0.010 * S, 0);
  topStudR.scale.set(1.0, 0.48, 1.0);
  sleeveOffset.add(topStudR);

  const frontStud = makeMesh('eraser_glow_stud_front', studGeo, matGlow, false);
  frontStud.position.set(0, L.sleeveSideCenterY + L.sleeveSideH * 0.28, L.sleeveOuterD * 0.5 + 0.008 * S);
  frontStud.scale.set(1.0, 1.0, 0.48);
  sleeveOffset.add(frontStud);

  const backStud = makeMesh('eraser_glow_stud_back', studGeo, matGlow, false);
  backStud.position.set(0, L.sleeveSideCenterY + L.sleeveSideH * 0.28, -(L.sleeveOuterD * 0.5 + 0.008 * S));
  backStud.scale.set(1.0, 1.0, 0.48);
  sleeveOffset.add(backStud);
  studGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_eraser_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(42, 46, w - 84, 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GIANT ERASER', w * 0.5, 73, w - 110);

    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SOFT GRAPHITE  ·  HARD INK', w * 0.5, 134, w - 100);

    ctx2d.fillStyle = '#EC7892';
    ctx2d.fillRect(54, 166, 150, 44);
    ctx2d.fillStyle = '#3A74C4';
    ctx2d.fillRect(w - 204, 166, 150, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('PENCIL', 129, 189, 136);
    ctx2d.fillText('INK', w - 129, 189, 136);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 2000', w * 0.5, 189, 120);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('sleeve_top_decal', sleeveTop, matTopDecal, [L.sleeveLen * 0.78, L.sleeveOuterD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  const matSideDecal = makeCanvasDecal('mat_eraser_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(14, 14, w - 28, 22);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXTRA CLEAN RUB', w * 0.5, h * 0.56, w - 64);
    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('DUAL FORMULA · STUDIO GRADE', w * 0.5, h * 0.80, w - 64);
  }, { width: 512, height: 160, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('sleeve_front_decal', sleeveFront, matSideDecal, [L.sleeveLen * 0.76, L.sleeveSideH * 0.62], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  const matBackDecal = makeCanvasDecal('mat_eraser_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A74C4';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PINK: PENCIL   |   BLUE: INK', w * 0.5, h * 0.40, w - 56);
    for (let bi = 0; bi < 18; bi++) {
      ctx2d.fillStyle = '#2E333B';
      const bw = (bi % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(110 + bi * 16, h * 0.62, bw, 34);
    }
  }, { width: 512, height: 160, roughness: 0.44, metalness: 0.04 });

  mountSurfaceDecal('sleeve_back_decal', sleeveBack, matBackDecal, [L.sleeveLen * 0.76, L.sleeveSideH * 0.62], {
    face: '-z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  if (L.hasEraserCrumbs) {
    const crumbConfigs = [
      { id: 1, x: -L.len * 0.56, z: 0.24 * S, yaw: 0.4, mat: matSoftRubber, rCrumb: 0.022 * S },
      { id: 2, x: -L.len * 0.52, z: -0.22 * S, yaw: -0.8, mat: matSoftRubber, rCrumb: 0.020 * S },
      { id: 3, x: -L.len * 0.44, z: 0.46 * S, yaw: 1.2, mat: matSoftRubber, rCrumb: 0.019 * S },
      { id: 4, x: L.len * 0.55, z: -0.18 * S, yaw: 0.6, mat: matGritRubber, rCrumb: 0.020 * S },
      { id: 5, x: L.len * 0.46, z: 0.44 * S, yaw: -1.1, mat: matGritRubber, rCrumb: 0.018 * S }
    ];
    for (const c of crumbConfigs) {
      const curlPts = [
        [-0.055 * S, c.rCrumb, 0],
        [-0.020 * S, c.rCrumb * 1.15, 0.024 * S],
        [0.022 * S, c.rCrumb * 1.05, -0.016 * S],
        [0.058 * S, c.rCrumb, 0.018 * S]
      ];
      const curlGeo = makeTaperedTube(curlPts, [c.rCrumb * 0.7, c.rCrumb, c.rCrumb * 0.9, c.rCrumb * 0.65], 12, 6);
      const curlMesh = makeMesh(`eraser_crumb_curl_${c.id}`, curlGeo, c.mat);
      curlMesh.position.set(c.x, 0, c.z);
      curlMesh.rotation.y = c.yaw + (rand() - 0.5) * 0.14;
      animGroup.add(curlMesh);
      curlGeo.dispose();
    }

    const pelletConfigs = [
      { id: 1, x: -L.len * 0.58, z: -0.05 * S, rPellet: 0.026 * S, mat: matSoftRubber },
      { id: 2, x: -L.len * 0.49, z: 0.36 * S, rPellet: 0.022 * S, mat: matSoftRubber },
      { id: 3, x: L.len * 0.57, z: 0.14 * S, rPellet: 0.024 * S, mat: matGritRubber }
    ];
    for (const p of pelletConfigs) {
      const pelletGeo = makeSmoothBlob(p.rPellet, {
        wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.8, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.95, seed: 20 + p.id
      });
      const pelletMesh = makeMesh(`eraser_crumb_pellet_${p.id}`, pelletGeo, p.mat);
      pelletMesh.position.set(p.x, p.rPellet * 0.68, p.z);
      pelletMesh.rotation.y = rand() * Math.PI;
      animGroup.add(pelletMesh);
      pelletGeo.dispose();
    }
  }

  addSocket('top_stack', sleeveOffset, [0, L.sleeveTopOuterY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.len * 0.36, L.bodyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.len * 0.36, L.bodyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([pinkMesh, blueMesh, sleeveTop, sleeveBot], {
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