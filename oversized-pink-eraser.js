// Asset: oversized_pink_eraser | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Oversized dual-tone pink rubber eraser with sliding printed cardboard sleeve & rubber shavings.
// Rig: hinge_mechanism (prismatic_slide drawer_sleeve_pivot) | Align: bottom-only

export const meta = {
  id: 'oversized_pink_eraser',
  name: 'Oversized Pink Eraser',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'slidable_sleeve', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['eraser', 'stationery', 'oversized', 'pink', 'prop', 'casual', 'office', 'school'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top of sliding cardboard sleeve for stacking pencils, notes, or small props',
    slot_1: 'Exposed beveled erasing tip area for pickup props or status effects'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_pink',
      options: ['classic_pink', 'retro_coral', 'pastel_berry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    eraserLength: {
      type: 'number',
      group: 'proportion',
      default: 1.24,
      min: 0.90,
      max: 1.60,
      step: 0.05
    },
    hasShavings: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Pink Pearl',
      values: { colorway: 'classic_pink', accentColor: '', eraserLength: 1.24, hasShavings: true, sleeveSlide: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pocket Eraser',
      values: { colorway: 'pastel_berry', accentColor: '', eraserLength: 0.90, hasShavings: false, sleeveSlide: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Giant Coral Studio Block',
      values: { colorway: 'retro_coral', accentColor: '', eraserLength: 1.60, hasShavings: true, sleeveSlide: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Desk Edition',
      values: { colorway: 'classic_pink', accentColor: '#00E5FF', eraserLength: 1.30, hasShavings: true, sleeveSlide: -0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Long Clean Draft Block',
      values: { colorway: 'retro_coral', accentColor: '#FF9E2C', eraserLength: 1.45, hasShavings: false, sleeveSlide: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'oversized_yellow_pencil',
    'giant_brass_paperclip',
    'desk_tape_dispenser',
    'spiral_sketch_notebook'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_pink', 'retro_coral', 'pastel_berry'], 'classic_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const eraserLength = clamp(options.eraserLength, 0.90, 1.60, 1.24);
  const hasShavings = options.hasShavings !== undefined ? Boolean(options.hasShavings) : true;
  const sleeveSlide = clamp(options.sleeveSlide, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, eraserLength, hasShavings, sleeveSlide, nightMode, scale: scaleVal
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
    classic_pink: {
      pink: '#F48CA4',
      tipBlue: '#6D8FB8',
      sleeve: '#FFF5E4',
      sleeveBand: '#2B4C7E',
      foil: '#D4A24C',
      graphite: '#4A4F58',
      glow: '#FF3B6B'
    },
    retro_coral: {
      pink: '#F27970',
      tipBlue: '#56789A',
      sleeve: '#F7ECD8',
      sleeveBand: '#C93B4B',
      foil: '#E0AF54',
      graphite: '#454A54',
      glow: '#FF9E2C'
    },
    pastel_berry: {
      pink: '#E580B5',
      tipBlue: '#6E78B8',
      sleeve: '#F4EFFA',
      sleeveBand: '#5B3E8C',
      foil: '#C8CFD8',
      graphite: '#4B4856',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_pink;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const len = eraserLength * S;
  const h = 0.24 * S;
  const d = 0.50 * S;
  const skew = 0.11 * S;
  const bevel = 0.022 * S;
  const sleeveT = 0.015 * S;
  const sleeveGap = 0.008 * S;
  const sleeveLen = len * 0.44;
  const sleeveOuterH = h + sleeveGap + sleeveT * 2;
  const sleeveOuterD = d + sleeveGap * 2 + sleeveT * 2;
  const xSplit = len * 0.27;
  const centerY = sleeveT + h * 0.5;
  const slideMax = len * 0.14;
  const slidePreviewX = sleeveSlide * slideMax;
  const smoothG2 = Math.min(2.6, Math.max(2.15, roleProfile.smoothness || 2.35));

  const L = strictLayout({
    S, len, h, d, skew, bevel, sleeveT, sleeveGap, sleeveLen,
    sleeveOuterH, sleeveOuterD, xSplit, centerY, slideMax, slidePreviewX, smoothG2
  });

  const matPinkRubber = makeMat('mat_eraser_pink', 'primary_surface', {
    color: pal.pink, roughness: 0.86, metalness: 0.0,
    microTexture: true, microKind: 'rubber', normalScale: 0.32,
    aoMode: 'warm', aoBottom: 0.84, aoTop: 1.02
  });
  const matBlueRubber = makeMat('mat_eraser_blue', 'secondary_trim', {
    color: pal.tipBlue, roughness: 0.90, metalness: 0.0,
    microTexture: true, microKind: 'rubber', normalScale: 0.45,
    aoMode: 'cool', aoBottom: 0.82, aoTop: 1.0
  });
  const matSleevePaper = makeMat('mat_sleeve_paper', 'cloth_accent', {
    color: pal.sleeve, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.22,
    aoMode: 'warm', aoBottom: 0.86, aoTop: 1.02
  });
  const matSleeveTrim = makeMat('mat_sleeve_trim', 'secondary_trim', {
    color: pal.sleeveBand, roughness: 0.64, metalness: 0.04,
    aoMode: 'cool'
  });
  const matFoil = makeMat('mat_sleeve_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGraphite = makeMat('mat_graphite_smudge', 'stone_mineral', {
    color: pal.graphite, roughness: 0.88, metalness: 0.06
  });
  const matAccentGlow = makeMat('mat_eraser_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_pink;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_eraser_pink) matByName.mat_eraser_pink.color.set(p.pink);
    if (matByName.mat_eraser_blue) matByName.mat_eraser_blue.color.set(p.tipBlue);
    if (matByName.mat_sleeve_paper) matByName.mat_sleeve_paper.color.set(p.sleeve);
    if (matByName.mat_sleeve_trim) matByName.mat_sleeve_trim.color.set(p.sleeveBand);
    if (matByName.mat_sleeve_foil) matByName.mat_sleeve_foil.color.set(p.foil);
    if (matByName.mat_graphite_smudge) matByName.mat_graphite_smudge.color.set(p.graphite);
    if (matByName.mat_eraser_glow) {
      matByName.mat_eraser_glow.color.set(gHex);
      setDayEmissive(matByName.mat_eraser_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_eraser_glow, gHex, 1.35);
    }
  });

  const halfL = L.len * 0.5;
  const halfH = L.h * 0.5;
  const halfD = L.d * 0.5;
  const extrudeD = L.d - L.bevel * 2;

  const pinkPts = [
    [-halfL - L.skew * 0.5, -halfH],
    [L.xSplit - L.skew * 0.12, -halfH],
    [L.xSplit + L.skew * 0.12, halfH],
    [-halfL + L.skew * 0.5, halfH]
  ];
  const pinkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pinkPts, extrudeD, L.bevel, {
    axis: 'z', cornerRadius: 0.028 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
  }));
  const eraserPink = markNamedPart(makeMesh('eraser_body_pink', pinkGeo, matPinkRubber));
  eraserPink.position.set(0, L.centerY, 0);
  animGroup.add(eraserPink);
  pinkGeo.dispose();

  const bluePts = [
    [L.xSplit - L.skew * 0.12 - 0.014 * S, -halfH + 0.002 * S],
    [halfL - L.skew * 0.5, -halfH + 0.002 * S],
    [halfL + L.skew * 0.5, halfH - 0.002 * S],
    [L.xSplit + L.skew * 0.12 - 0.014 * S, halfH - 0.002 * S]
  ];
  const blueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bluePts, extrudeD - 0.004 * S, L.bevel, {
    axis: 'z', cornerRadius: 0.026 * S, cornerSegments: 4, bevelSegments: 3, smoothBevel: true, bevelHighlight: 0.12
  }));
  const eraserBlueTip = markNamedPart(makeMesh('eraser_tip_cap_r', blueGeo, matBlueRubber));
  eraserBlueTip.position.set(0, L.centerY, 0);
  animGroup.add(eraserBlueTip);
  blueGeo.dispose();

  const seamOuter = [
    [-halfD - 0.006 * S, -halfH - 0.005 * S],
    [halfD + 0.006 * S, -halfH - 0.005 * S],
    [halfD + 0.006 * S, halfH + 0.005 * S],
    [-halfD - 0.006 * S, halfH + 0.005 * S]
  ];
  const seamInner = [
    [-halfD + 0.014 * S, -halfH + 0.014 * S],
    [halfD - 0.014 * S, -halfH + 0.014 * S],
    [halfD - 0.014 * S, halfH - 0.014 * S],
    [-halfD + 0.014 * S, halfH - 0.014 * S]
  ];
  const seamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(seamOuter, 0.024 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2, holes: [seamInner]
  }));
  const seamBand = markNamedPart(makeMesh('eraser_seam_band', seamGeo, matSleeveTrim));
  seamBand.position.set(L.xSplit - 0.006 * S, L.centerY, 0);
  seamBand.rotation.z = -Math.atan2(L.skew * 0.24, L.h);
  animGroup.add(seamBand);
  seamGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.h * 0.56, 0.012 * S, 0.004 * S, 2, L.smoothG2));
  for (const sz of [-1, 1]) {
    for (const [rIdx, rx] of [[1, -halfL + 0.11 * S], [2, -halfL + 0.155 * S]]) {
      const rib = makeMesh(`eraser_grip_rib_${sz > 0 ? 'f' : 'b'}${rIdx}`, ribGeo, matPinkRubber);
      rib.position.set(rx, L.centerY, sz * (halfD + 0.002 * S));
      rib.rotation.z = -Math.atan2(L.skew, L.h);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  const sleevePivot = markNamedPart(mountPivotAtLocal('drawer_sleeve_pivot', animGroup, [0, L.centerY, 0], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['x'],
    slideAxis: [1, 0, 0],
    limitsMeters: { x: [-L.slideMax, L.slideMax] },
    defaultOpenRatio: (sleeveSlide + 1) * 0.5
  }));
  const sleeveOffset = makeOffsetGroup(sleevePivot, 'sleeve_slide_offset', {
    rot: [0, 0, 0],
    pos: [L.slidePreviewX, 0, 0]
  });

  const panelYShift = L.sleeveGap * 0.5;
  const sleeveTopY = halfH + L.sleeveGap + L.sleeveT * 0.5;
  const sleeveBotY = -halfH - L.sleeveT * 0.5;
  const sleeveSideZ = halfD + L.sleeveGap + L.sleeveT * 0.5;

  const topPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen, L.sleeveT, L.d + L.sleeveGap * 2, 0.004 * S, 2, L.smoothG2));
  const sleeveTopPanel = markNamedPart(makeMesh('sleeve_top_panel', topPanelGeo, matSleevePaper));
  sleeveTopPanel.position.set(0, sleeveTopY, 0);
  sleeveOffset.add(sleeveTopPanel);

  const sleeveBotPanel = markNamedPart(makeMesh('sleeve_bottom_panel', topPanelGeo, matSleevePaper));
  sleeveBotPanel.position.set(0, sleeveBotY, 0);
  sleeveOffset.add(sleeveBotPanel);
  topPanelGeo.dispose();

  const sidePanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen, L.h + L.sleeveGap + L.sleeveT, L.sleeveT, 0.004 * S, 2, L.smoothG2));
  const sleeveFrontPanel = markNamedPart(makeMesh('sleeve_front_panel', sidePanelGeo, matSleevePaper));
  sleeveFrontPanel.position.set(0, panelYShift, sleeveSideZ);
  sleeveOffset.add(sleeveFrontPanel);

  const sleeveBackPanel = markNamedPart(makeMesh('sleeve_back_panel', sidePanelGeo, matSleevePaper));
  sleeveBackPanel.position.set(0, panelYShift, -sleeveSideZ);
  sleeveOffset.add(sleeveBackPanel);
  sidePanelGeo.dispose();

  const cornerBeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen + 0.004 * S, L.sleeveT * 1.3, L.sleeveT * 1.3, 0.006 * S, 2, L.smoothG2));
  const cornerCoords = [
    ['fl', sleeveTopY, sleeveSideZ],
    ['fr', sleeveBotY, sleeveSideZ],
    ['bl', sleeveTopY, -sleeveSideZ],
    ['br', sleeveBotY, -sleeveSideZ]
  ];
  for (const [cTag, cy, cz] of cornerCoords) {
    const bead = makeMesh(`sleeve_corner_${cTag}`, cornerBeadGeo, matSleevePaper);
    bead.position.set(0, cy, cz);
    sleeveOffset.add(bead);
  }
  cornerBeadGeo.dispose();

  const cuffPad = 0.007 * S;
  const cuffOutZ = halfD + L.sleeveGap + L.sleeveT + cuffPad;
  const cuffOutYTop = halfH + L.sleeveGap + L.sleeveT + cuffPad;
  const cuffOutYBot = -halfH - L.sleeveT + 0.002 * S;
  const cuffInZ = halfD + L.sleeveGap * 0.5;
  const cuffInYTop = halfH + L.sleeveGap * 0.5;
  const cuffInYBot = -halfH - 0.002 * S;

  const cuffOuterPts = [
    [-cuffOutZ, cuffOutYBot],
    [cuffOutZ, cuffOutYBot],
    [cuffOutZ, cuffOutYTop],
    [-cuffOutZ, cuffOutYTop]
  ];
  const cuffInnerPts = [
    [-cuffInZ, cuffInYBot],
    [cuffInZ, cuffInYBot],
    [cuffInZ, cuffInYTop],
    [-cuffInZ, cuffInYTop]
  ];
  const cuffGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cuffOuterPts, 0.026 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [cuffInnerPts]
  }));
  const foilGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cuffOuterPts, 0.016 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [cuffInnerPts]
  }));

  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const cuff = markNamedPart(makeMesh(`sleeve_cuff_${tag}`, cuffGeo, matSleeveTrim));
    cuff.position.set(sx * (L.sleeveLen * 0.5 - 0.018 * S), 0, 0);
    sleeveOffset.add(cuff);

    const foil = markNamedPart(makeMesh(`sleeve_foil_band_${tag}`, foilGeo, matFoil));
    foil.position.set(sx * (L.sleeveLen * 0.5 - 0.048 * S), 0, 0);
    sleeveOffset.add(foil);
  }
  cuffGeo.dispose();
  foilGeo.dispose();

  const backSeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen * 0.78, 0.036 * S, 0.010 * S, 0.003 * S, 2, L.smoothG2));
  const backSeam = markNamedPart(makeMesh('sleeve_back_seam', backSeamGeo, matSleeveTrim));
  backSeam.position.set(0, -halfH * 0.45, -sleeveSideZ - L.sleeveT * 0.5 - 0.003 * S);
  sleeveOffset.add(backSeam);
  backSeamGeo.dispose();

  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 3.0));
  for (const [stIdx, stX] of [[1, -L.sleeveLen * 0.24], [2, L.sleeveLen * 0.24]]) {
    const staple = makeMesh(`sleeve_staple_${stIdx}`, stapleGeo, matFoil);
    staple.position.set(stX, -halfH * 0.45, -sleeveSideZ - L.sleeveT * 0.5 - 0.008 * S);
    sleeveOffset.add(staple);
  }
  stapleGeo.dispose();

  const glowRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sleeveLen * 0.62, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.8));
  for (const [gTag, sz] of [['f', 1], ['b', -1]]) {
    const rail = markNamedPart(makeMesh(`sleeve_glow_rail_${gTag}`, glowRailGeo, matAccentGlow, false));
    rail.position.set(0, -halfH * 0.72, sz * (sleeveSideZ + L.sleeveT * 0.5 + 0.004 * S));
    sleeveOffset.add(rail);
  }
  glowRailGeo.dispose();

  const rEmblem = 0.024 * S;
  const starEmblem = markNamedPart(makeMesh('sleeve_star_emblem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rEmblem, 0))), matAccentGlow, false));
  starEmblem.scale.set(1.0, 1.0, 0.48);
  starEmblem.position.set(L.sleeveLen * 0.30, halfH * 0.42, sleeveSideZ + L.sleeveT * 0.5 + 0.008 * S);
  sleeveOffset.add(starEmblem);

  const matTopLabel = makeCanvasDecal('mat_eraser_top_label', (ctx2d, w, h2) => {
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillRect(0, 0, w, h2);
    ctx2d.strokeStyle = pal.sleeveBand;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h2 - 28);
    ctx2d.strokeStyle = pal.foil;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h2 - 52);
    ctx2d.fillStyle = pal.sleeveBand;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.fillText('BIG MISTAKES', w * 0.5, h2 * 0.42, w - 76);
    ctx2d.fillStyle = pal.pink;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EXTRA-LARGE SOFT RUBBER', w * 0.5, h2 * 0.72, w - 84);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('sleeve_top_label', sleeveTopPanel, matTopLabel, [L.sleeveLen * 0.72, L.d * 0.78], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  const matFrontBadge = makeCanvasDecal('mat_eraser_front_badge', (ctx2d, w, h2) => {
    ctx2d.fillStyle = pal.sleeveBand;
    ctx2d.fillRect(0, 0, w, h2);
    ctx2d.strokeStyle = pal.foil;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h2 - 20);
    ctx2d.fillStyle = '#FFF7EA';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.fillText('NO. 100 · STUDIO', w * 0.5, h2 * 0.52, w - 44);
  }, { width: 384, height: 128, roughness: 0.52, metalness: 0.08 });

  mountSurfaceDecal('sleeve_front_badge', sleeveFrontPanel, matFrontBadge, [L.sleeveLen * 0.52, L.h * 0.46], {
    face: '+z',
    offsetUV: [-L.sleeveLen * 0.06, 0.018 * S],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  const matBackLabel = makeCanvasDecal('mat_eraser_back_label', (ctx2d, w, h2) => {
    ctx2d.fillStyle = pal.sleeve;
    ctx2d.fillRect(0, 0, w, h2);
    ctx2d.strokeStyle = pal.sleeveBand;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h2 - 16);
    ctx2d.fillStyle = pal.sleeveBand;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('SMUDGE-FREE · NON-TOXIC', w * 0.5, h2 * 0.52, w - 36);
  }, { width: 384, height: 96, roughness: 0.65, metalness: 0.02 });

  mountSurfaceDecal('sleeve_back_label', sleeveBackPanel, matBackLabel, [L.sleeveLen * 0.62, L.h * 0.36], {
    face: '-z',
    offsetUV: [0, 0.032 * S],
    surfaceOffset: 0.0045 * S,
    parent: sleeveOffset
  });

  if (hasShavings) {
    const smudgeGeo = makeSmoothBlob(0.055 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 0.36, scaleY: 0.95, scaleZ: 1.85, seed: 11
    });
    const smudge = markNamedPart(makeMesh('eraser_graphite_smudge', smudgeGeo, matGraphite));
    smudge.position.set(-halfL - L.skew * 0.25 + 0.016 * S, L.centerY + 0.015 * S, 0.02 * S);
    smudge.rotation.z = -Math.atan2(L.skew, L.h);
    animGroup.add(smudge);
    smudgeGeo.dispose();

    const rShaving = 0.013 * S;
    const shavingSpecs = [
      [-halfL - 0.16 * S, 0.14 * S, 0.25],
      [-halfL - 0.22 * S, -0.08 * S, 1.45],
      [-halfL - 0.12 * S, 0.28 * S, 2.30],
      [-halfL + 0.08 * S, halfD + 0.12 * S, 0.85],
      [-halfL + 0.24 * S, halfD + 0.15 * S, 2.65],
      [halfL + 0.14 * S, -0.16 * S, 1.90]
    ];
    for (const [idx, spec] of shavingSpecs.entries()) {
      const [sx, sz, yaw] = spec;
      const pts = [
        [-0.036 * S, rShaving, 0],
        [-0.014 * S, rShaving * 1.4, 0.018 * S],
        [0.014 * S, rShaving * 1.1, 0.008 * S],
        [0.038 * S, rShaving * 1.5, -0.014 * S]
      ];
      const shGeo = makeTaperedTube(pts, [rShaving * 0.55, rShaving, rShaving * 0.9, rShaving * 0.45], 10, 6, {
        profile: 'ribbon', aspect: 0.55, normalHint: [0, 1, 0]
      });
      const shMesh = makeMesh(`eraser_shaving_${idx + 1}`, shGeo, idx === 5 ? matBlueRubber : matPinkRubber);
      shMesh.position.set(sx, 0, sz);
      shMesh.rotation.y = yaw + (rand() - 0.5) * 0.25;
      animGroup.add(shMesh);
      shGeo.dispose();
    }

    const rCrumb = 0.016 * S;
    const crumbGeo = makeSmoothBlob(rCrumb, {
      wSeg: 8, hSeg: 6, amp: 0.18, freq: 3.0, scaleX: 1.2, scaleY: 0.68, scaleZ: 0.95, seed: 23
    });
    const crumbCoords = [
      [-halfL - 0.19 * S, 0.04 * S],
      [-halfL - 0.09 * S, -0.22 * S],
      [-halfL + 0.16 * S, halfD + 0.09 * S],
      [-halfL - 0.14 * S, halfD + 0.06 * S]
    ];
    for (const [cIdx, pos2] of crumbCoords.entries()) {
      const crumb = makeMesh(`eraser_crumb_${cIdx + 1}`, crumbGeo, matPinkRubber);
      crumb.position.set(pos2[0], rCrumb * 0.58, pos2[1]);
      crumb.rotation.y = rand() * Math.PI * 2;
      animGroup.add(crumb);
    }
    crumbGeo.dispose();
  }

  addSocket('top_stack', sleeveOffset, [0, sleeveTopY + L.sleeveT * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-halfL + 0.08 * S, L.centerY + halfH, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([eraserPink, eraserBlueTip], {
    name: 'col_eraser_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(sleeveOffset, {
    name: 'col_eraser_sleeve',
    type: 'box',
    parentNode: sleeveOffset,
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