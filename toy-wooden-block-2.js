// Asset: toy_wooden_block | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (#6) | Rig: handheld_showcase | Style: vinyl_chibi
// Primary wooden alphabet block with recessed painted frames, 3D carved reliefs & stackable toppers

export const meta = {
  id: 'toy_wooden_block',
  name: 'Toy Wooden Block',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'stackable_toy', 'customizable_colorway'],
  sceneTags: ['toy', 'wooden', 'block', 'alphabet', 'nursery', 'boardgame', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for carrying or collecting the wooden toy block',
    top_stack: 'Top center surface anchor for stacking additional wooden blocks or small toys'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_nursery', 'montessori_natural']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    topperStyle: {
      type: 'select',
      group: 'structure',
      default: 'roof_prism',
      options: ['roof_prism', 'mini_cube', 'none']
    },
    hasCornerJoinery: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic ABC Tower',
      values: { colorway: 'classic_primary', accentColor: '', blockWidth: 0.36, topperStyle: 'roof_prism', hasCornerJoinery: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Pocket Cube',
      values: { colorway: 'montessori_natural', accentColor: '', blockWidth: 0.28, topperStyle: 'none', hasCornerJoinery: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Double Stack',
      values: { colorway: 'pastel_nursery', accentColor: '', blockWidth: 0.46, topperStyle: 'mini_cube', hasCornerJoinery: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glow-in-the-Dark Block',
      values: { colorway: 'classic_primary', accentColor: '#00E5FF', blockWidth: 0.38, topperStyle: 'roof_prism', hasCornerJoinery: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Twin Cubes',
      values: { colorway: 'pastel_nursery', accentColor: '#FF9E2C', blockWidth: 0.40, topperStyle: 'mini_cube', hasCornerJoinery: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_stacking_rings',
    'wooden_toy_train_car',
    'plush_nursery_bear',
    'painted_wooden_dice_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_nursery', 'montessori_natural'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockWidth = clamp(options.blockWidth, 0.28, 0.48, 0.36);
  const topperStyle = pick(options.topperStyle, ['roof_prism', 'mini_cube', 'none'], 'roof_prism');
  const hasCornerJoinery = options.hasCornerJoinery !== undefined ? Boolean(options.hasCornerJoinery) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockWidth, topperStyle, hasCornerJoinery, nightMode, scale: scaleVal
  });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: topperStyle === 'none' ? 'common' : 'rare'
  });

  const PALETTES = {
    classic_primary: {
      wood: '#DFB682',
      walnut: '#8A5A32',
      paintPrimary: '#D9434E',
      paintSecondary: '#2F6FD6',
      paintTertiary: '#F2C14E',
      brass: '#D4A24C',
      felt: '#485B6E',
      glow: '#7CE8FF'
    },
    pastel_nursery: {
      wood: '#EAD0AA',
      walnut: '#A97B50',
      paintPrimary: '#F08A9B',
      paintSecondary: '#73B9C7',
      paintTertiary: '#F6DC8C',
      brass: '#E2BA6B',
      felt: '#6D7A8A',
      glow: '#FFE066'
    },
    montessori_natural: {
      wood: '#CFA46E',
      walnut: '#6E4726',
      paintPrimary: '#5B8C5A',
      paintSecondary: '#C87D4B',
      paintTertiary: '#E8D5B5',
      brass: '#C99A48',
      felt: '#5A5248',
      glow: '#9EFFA9'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padH = 0.010 * S;
  const coreBotY = padH * 0.6;
  const bw = blockWidth * S;
  const bh = bw;
  const halfW = bw * 0.5;
  const coreY = coreBotY + bh * 0.5;
  const coreTopY = coreBotY + bh;
  const rCorner = bw * 0.085;
  const frameW = bw * 0.78;
  const frameD = 0.028 * S;
  const recessD = 0.011 * S;
  const borderW = frameW * 0.135;
  const frameBevel = 0.004 * S;
  const recessInnerW = frameW - borderW * 2;
  const frameCenterOut = halfW + 0.003 * S;
  const recessFloorOut = frameCenterOut + frameD * 0.5 - recessD;
  const frameTopRimY = coreTopY + 0.003 * S + frameD * 0.5;
  const topRecessFloorY = coreTopY + 0.003 * S + frameD * 0.5 - recessD;
  const rDowel = bw * 0.085;
  const rStud = 0.010 * S;
  const roofH = bw * 0.52;
  const miniW = bw * 0.64;
  const miniFrameW = miniW * 0.78;
  const miniFrameD = 0.022 * S;
  const miniRecessD = 0.009 * S;
  const topSocketY = topperStyle === 'roof_prism'
    ? frameTopRimY + roofH
    : (topperStyle === 'mini_cube' ? frameTopRimY + miniW + 0.012 * S : frameTopRimY + 0.016 * S);

  const L = strictLayout({
    S, padH, coreBotY, bw, bh, halfW, coreY, coreTopY, rCorner,
    frameW, frameD, recessD, borderW, frameBevel, recessInnerW,
    frameCenterOut, recessFloorOut, frameTopRimY, topRecessFloorY,
    rDowel, rStud, roofH, miniW, miniFrameW, miniFrameD, miniRecessD, topSocketY
  });

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, aoMode: 'warm'
  });
  const matWalnut = makeMat('mat_block_walnut', 'secondary_trim', {
    color: pal.walnut, roughness: 0.68, metalness: 0.03, aoMode: 'warm'
  });
  const matPaintPrimary = makeMat('mat_block_paint_primary', 'primary_surface', {
    color: pal.paintPrimary, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
  });
  const matPaintSecondary = makeMat('mat_block_paint_secondary', 'cloth_accent', {
    color: pal.paintSecondary, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matPaintTertiary = makeMat('mat_block_paint_tertiary', 'organic_skin', {
    color: pal.paintTertiary, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matFelt = makeMat('mat_block_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth'
  });
  const matGlow = makeMat('mat_block_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_walnut) matByName.mat_block_walnut.color.set(p.walnut);
    if (matByName.mat_block_paint_primary) matByName.mat_block_paint_primary.color.set(p.paintPrimary);
    if (matByName.mat_block_paint_secondary) matByName.mat_block_paint_secondary.color.set(p.paintSecondary);
    if (matByName.mat_block_paint_tertiary) matByName.mat_block_paint_tertiary.color.set(p.paintTertiary);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_felt) matByName.mat_block_felt.color.set(p.felt);
    if (matByName.mat_block_glow) {
      matByName.mat_block_glow.color.set(gHex);
      setDayEmissive(matByName.mat_block_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_block_glow, gHex, 1.35);
    }
  });

  const coreGeo = makeRoundedBox(L.bw, L.bh, L.bw, L.rCorner, 2, 2.35);
  const coreMesh = markNamedPart(makeMesh('block_wood_core', coreGeo, matWood));
  coreMesh.position.set(0, L.coreY, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const padGeo = makeRoundedBox(L.bw * 0.18, L.padH, L.bw * 0.18, 0.004 * S, 1, 2.5);
  const padOff = L.halfW * 0.66;
  for (const [tag, sx, sz] of [['fl', 1, 1], ['fr', -1, 1], ['bl', 1, -1], ['br', -1, -1]]) {
    const pad = makeMesh(`block_pad_${tag}`, padGeo, matFelt);
    pad.position.set(sx * padOff, L.padH * 0.5, sz * padOff);
    animGroup.add(pad);
  }
  padGeo.dispose();

  const frameFrontGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameW, L.frameD, L.borderW, L.recessD, L.frameBevel, { face: '+z' }));
  const frameFront = markNamedPart(makeMesh('block_frame_front', frameFrontGeo, matPaintPrimary));
  frameFront.position.set(0, L.coreY, L.frameCenterOut);
  animGroup.add(frameFront);
  frameFrontGeo.dispose();

  const frameBackGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameW, L.frameW, L.frameD, L.borderW, L.recessD, L.frameBevel, { face: '-z' }));
  const frameBack = markNamedPart(makeMesh('block_frame_back', frameBackGeo, matPaintSecondary));
  frameBack.position.set(0, L.coreY, -L.frameCenterOut);
  animGroup.add(frameBack);
  frameBackGeo.dispose();

  const frameLeftGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameD, L.frameW, L.borderW, L.recessD, L.frameBevel, { face: '+x' }));
  const frameLeft = markNamedPart(makeMesh('block_frame_left', frameLeftGeo, matPaintTertiary));
  frameLeft.position.set(L.frameCenterOut, L.coreY, 0);
  animGroup.add(frameLeft);
  frameLeftGeo.dispose();

  const frameRightGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameD, L.frameW, L.frameW, L.borderW, L.recessD, L.frameBevel, { face: '-x' }));
  const frameRight = markNamedPart(makeMesh('block_frame_right', frameRightGeo, matPaintSecondary));
  frameRight.position.set(-L.frameCenterOut, L.coreY, 0);
  animGroup.add(frameRight);
  frameRightGeo.dispose();

  const frameTopGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.frameW, L.frameD, L.frameW, L.borderW, L.recessD, L.frameBevel, { face: '+y' }));
  const frameTop = markNamedPart(makeMesh('block_frame_top', frameTopGeo, matPaintTertiary));
  frameTop.position.set(0, L.coreTopY + 0.003 * S, 0);
  animGroup.add(frameTop);
  frameTopGeo.dispose();

  const legH = L.recessInnerW * 0.78;
  const legW = L.recessInnerW * 0.16;
  const legD = 0.015 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(legW, legH, legD, 0.004 * S, 1, 2.4));
  const legZ = L.recessFloorOut + legD * 0.35;

  const letterAL = markNamedPart(makeMesh('block_letter_a_l', legGeo, matPaintTertiary));
  letterAL.position.set(-L.recessInnerW * 0.145, L.coreY, legZ);
  letterAL.rotation.z = -0.30;
  animGroup.add(letterAL);

  const letterAR = markNamedPart(makeMesh('block_letter_a_r', legGeo, matPaintTertiary));
  letterAR.position.set(L.recessInnerW * 0.145, L.coreY, legZ);
  letterAR.rotation.z = 0.30;
  animGroup.add(letterAR);
  legGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.recessInnerW * 0.36, legW * 0.88, legD * 0.85, 0.004 * S, 1, 2.4));
  const letterABar = markNamedPart(makeMesh('block_letter_a_bar', barGeo, matPaintTertiary));
  letterABar.position.set(0, L.coreY - L.recessInnerW * 0.08, legZ + 0.003 * S);
  animGroup.add(letterABar);
  barGeo.dispose();

  const starPts = [];
  const rStarOut = L.recessInnerW * 0.38;
  const rStarIn = rStarOut * 0.44;
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI * 0.5;
    const r = i % 2 === 0 ? rStarOut : rStarIn;
    starPts.push([Math.cos(a) * r, Math.sin(a) * r]);
  }
  const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.014 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 }));
  const reliefStar = markNamedPart(makeMesh('block_relief_star', starGeo, matPaintPrimary));
  reliefStar.position.set(L.recessFloorOut + 0.004 * S, L.coreY, 0);
  animGroup.add(reliefStar);
  starGeo.dispose();

  const rDia = L.recessInnerW * 0.34;
  const diaPts = [[0, rDia], [rDia * 0.78, 0], [0, -rDia], [-rDia * 0.78, 0]];
  const diaGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diaPts, 0.014 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const reliefDia = markNamedPart(makeMesh('block_relief_diamond', diaGeo, matPaintTertiary));
  reliefDia.position.set(-(L.recessFloorOut + 0.004 * S), L.coreY, 0);
  animGroup.add(reliefDia);
  diaGeo.dispose();

  const diaInPts = [[0, rDia * 0.48], [rDia * 0.36, 0], [0, -rDia * 0.48], [-rDia * 0.36, 0]];
  const diaInGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(diaInPts, 0.010 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const reliefDiaIn = makeMesh('block_relief_diamond_core', diaInGeo, matGlow, false);
  reliefDiaIn.position.set(-(L.recessFloorOut + 0.010 * S), L.coreY, 0);
  animGroup.add(reliefDiaIn);
  diaInGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_block_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9434E';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.font = 'bold 124px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('B', w * 0.5, h * 0.46, w - 84);
    ctx2d.fillStyle = '#8A5A32';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('1 · 2 · 3', w * 0.5, h * 0.80, w - 88);
  }, { width: 256, height: 256, roughness: 0.45, metalness: 0.04 });

  mountSurfaceDecal('block_back_decal', frameBack, matBackDecal, [L.recessInnerW * 0.88, L.recessInnerW * 0.88], {
    face: '-z',
    insideRecess: true,
    recessDepth: L.recessD,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glowStudGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rStud, 0], [L.rStud * 0.92, 0.007 * S], [0, 0.011 * S]
  ], 10));
  const frontRimZ = L.frameCenterOut + L.frameD * 0.5;
  const studOff = L.frameW * 0.43;
  for (const [si, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const stud = makeMesh(`block_glow_stud_${si}`, glowStudGeo, matGlow, false);
    stud.rotation.x = Math.PI * 0.5;
    stud.position.set(sx * studOff, L.coreY + sy * studOff, frontRimZ - 0.003 * S);
    animGroup.add(stud);
  }
  glowStudGeo.dispose();

  const dowelRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDowel * 1.45, 0], [L.rDowel * 1.38, 0.012 * S], [L.rDowel * 1.05, 0.016 * S], [0, 0.016 * S]
  ], 16));
  const topDowelRing = markNamedPart(makeMesh('block_top_dowel_ring', dowelRingGeo, matWalnut));
  topDowelRing.position.set(0, L.topRecessFloorY - 0.003 * S, 0);
  animGroup.add(topDowelRing);
  dowelRingGeo.dispose();

  if (topperStyle === 'none') {
    const topStarPts = [];
    const rTopOut = L.rDowel * 0.92;
    const rTopIn = rTopOut * 0.45;
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5;
      const r = i % 2 === 0 ? rTopOut : rTopIn;
      topStarPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const topStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(topStarPts, 0.014 * S, 0.003 * S, { axis: 'y', bevelSegments: 1 }));
    const topGlowStar = markNamedPart(makeMesh('block_top_glow_star', topStarGeo, matGlow, false));
    topGlowStar.position.set(0, L.topRecessFloorY + 0.016 * S, 0);
    animGroup.add(topGlowStar);
    topStarGeo.dispose();
  } else {
    const pegGeo = makeLatheProfile([
      [0, 0], [L.rDowel * 0.65, 0], [L.rDowel * 0.65, 0.042 * S], [0, 0.046 * S]
    ], 12);
    const joinPeg = markNamedPart(makeMesh('block_stack_dowel_peg', pegGeo, matWalnut));
    joinPeg.position.set(0, L.topRecessFloorY + 0.002 * S, 0);
    animGroup.add(joinPeg);
    pegGeo.dispose();
  }

  if (hasCornerJoinery) {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.014 * S, 0.009 * S], [0, 0.013 * S]
    ], 10));
    const cOff = L.halfW * 0.82;
    for (const [ci, sx, sy, sz] of [
      [1, -1, 1, 1], [2, 1, 1, 1], [3, -1, -1, 1], [4, 1, -1, 1],
      [5, -1, 1, -1], [6, 1, 1, -1], [7, -1, -1, -1], [8, 1, -1, -1]
    ]) {
      const cap = makeMesh(`block_joinery_cap_${ci}`, capGeo, matBrass);
      cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      cap.position.set(sx * cOff, L.coreY + sy * cOff, sz * (L.halfW - 0.002 * S));
      animGroup.add(cap);
    }
    capGeo.dispose();

    const trimBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.frameW * 0.86, 0.014 * S, 0.003 * S, 1, 2.8));
    for (const [ti, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
      const bar = makeMesh(`block_corner_inlay_${ti}`, trimBarGeo, matWalnut);
      bar.position.set(sx * (L.halfW - 0.004 * S), L.coreY, sz * (L.halfW - 0.004 * S));
      animGroup.add(bar);
    }
    trimBarGeo.dispose();
  }

  if (topperStyle === 'roof_prism') {
    const roofYaw = (rand() - 0.5) * 0.14;
    const roofBaseY = L.frameTopRimY - 0.004 * S;
    const halfSpan = L.bw * 0.48;
    const prismPts = [[-halfSpan, 0], [halfSpan, 0], [0, L.roofH]];
    const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, L.bw * 0.88, 0.012 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const roofPrism = markNamedPart(makeMesh('block_topper_roof_prism', prismGeo, matPaintPrimary));
    roofPrism.position.set(0, roofBaseY, 0);
    roofPrism.rotation.y = roofYaw;
    animGroup.add(roofPrism);
    prismGeo.dispose();

    const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, L.bw * 0.90, 0.006 * S, 1, 2.4));
    const ridgeCap = makeMesh('block_roof_ridge_cap', ridgeGeo, matWalnut);
    ridgeCap.position.set(0, roofBaseY + L.roofH - 0.006 * S, 0);
    ridgeCap.rotation.y = roofYaw;
    animGroup.add(ridgeCap);
    ridgeGeo.dispose();

    const gableStarPts = [];
    const rGableOut = L.roofH * 0.22;
    const rGableIn = rGableOut * 0.46;
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const r = i % 2 === 0 ? rGableOut : rGableIn;
      gableStarPts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const gableStarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gableStarPts, 0.014 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    const zOff = L.bw * 0.44 + 0.008 * S;
    for (const [gi, sz] of [[1, 1], [2, -1]]) {
      const gStar = makeMesh(`block_roof_gable_star_${gi}`, gableStarGeo, matGlow, false);
      gStar.position.set(Math.sin(roofYaw) * sz * zOff, roofBaseY + L.roofH * 0.36, Math.cos(roofYaw) * sz * zOff);
      gStar.rotation.y = roofYaw;
      animGroup.add(gStar);
    }
    gableStarGeo.dispose();
  } else if (topperStyle === 'mini_cube') {
    const miniYaw = 0.24;
    const miniBotY = L.frameTopRimY - 0.004 * S;
    const miniCenterY = miniBotY + L.miniW * 0.5;
    const miniHalf = L.miniW * 0.5;

    const miniCoreGeo = makeRoundedBox(L.miniW, L.miniW, L.miniW, L.miniW * 0.09, 2, 2.35);
    const miniCore = markNamedPart(makeMesh('block_mini_cube_core', miniCoreGeo, matWood));
    miniCore.position.set(0, miniCenterY, 0);
    miniCore.rotation.y = miniYaw;
    animGroup.add(miniCore);
    miniCoreGeo.dispose();

    const miniFrameGeoZ = bakeConvexEdgeHighlight(makeRecessedPanel(L.miniFrameW, L.miniFrameD, L.miniFrameW * 0.14, L.miniRecessD, 0.003 * S, { face: '+z' }));
    const miniFrameGeoZb = bakeConvexEdgeHighlight(makeRecessedPanel(L.miniFrameW, L.miniFrameW, L.miniFrameD, L.miniFrameW * 0.14, L.miniRecessD, 0.003 * S, { face: '-z' }));
    const miniFrameGeoX = bakeConvexEdgeHighlight(makeRecessedPanel(L.miniFrameD, L.miniFrameW, L.miniFrameW, L.miniFrameW * 0.14, L.miniRecessD, 0.003 * S, { face: '+x' }));
    const miniFrameGeoXb = bakeConvexEdgeHighlight(makeRecessedPanel(L.miniFrameD, L.miniFrameW, L.miniFrameW, L.miniFrameW * 0.14, L.miniRecessD, 0.003 * S, { face: '-x' }));

    const mOut = miniHalf + 0.002 * S;
    const cosY = Math.cos(miniYaw);
    const sinY = Math.sin(miniYaw);

    const mfFront = makeMesh('block_mini_frame_front', miniFrameGeoZ, matPaintSecondary);
    mfFront.position.set(sinY * mOut, miniCenterY, cosY * mOut);
    mfFront.rotation.y = miniYaw;
    animGroup.add(mfFront);

    const mfBack = makeMesh('block_mini_frame_back', miniFrameGeoZb, matPaintPrimary);
    mfBack.position.set(-sinY * mOut, miniCenterY, -cosY * mOut);
    mfBack.rotation.y = miniYaw;
    animGroup.add(mfBack);

    const mfLeft = makeMesh('block_mini_frame_left', miniFrameGeoX, matPaintPrimary);
    mfLeft.position.set(cosY * mOut, miniCenterY, -sinY * mOut);
    mfLeft.rotation.y = miniYaw;
    animGroup.add(mfLeft);

    const mfRight = makeMesh('block_mini_frame_right', miniFrameGeoXb, matPaintTertiary);
    mfRight.position.set(-cosY * mOut, miniCenterY, sinY * mOut);
    mfRight.rotation.y = miniYaw;
    animGroup.add(mfRight);

    miniFrameGeoZ.dispose();
    miniFrameGeoZb.dispose();
    miniFrameGeoX.dispose();
    miniFrameGeoXb.dispose();

    const matMiniDecal = makeCanvasDecal('mat_block_mini_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#D9434E';
      ctx2d.font = 'bold 140px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('C', w * 0.5, h * 0.52, w - 72);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.04 });

    mountSurfaceDecal('block_mini_front_decal', mfFront, matMiniDecal, [L.miniFrameW * 0.66, L.miniFrameW * 0.66], {
      face: '+z',
      insideRecess: true,
      recessDepth: L.miniRecessD,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rDowel * 0.92, 0], [L.rDowel * 1.15, 0.012 * S], [L.rDowel * 0.68, 0.024 * S], [0, 0.026 * S]
    ], 14));
    const miniTopKnob = markNamedPart(makeMesh('block_mini_top_knob', knobGeo, matGlow, false));
    miniTopKnob.position.set(0, miniBotY + L.miniW - 0.003 * S, 0);
    animGroup.add(miniTopKnob);
    knobGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_toy_block_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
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