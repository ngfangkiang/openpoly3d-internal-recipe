// Asset: toy_wooden_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi wooden alphabet block stack with recessed painted inlays, dowel joinery, and night-glow stars.

export const meta = {
  id: 'toy_wooden_block',
  name: 'Toy Wooden Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stackable_prop', 'collectible_toy', 'customizable_colorway'],
  sceneTags: ['toy', 'wooden', 'block', 'alphabet', 'nursery', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the highest block for stacking additional toys or small props',
    slot_1: 'Right-side playmat snap point for placing adjacent wooden toy blocks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_primary',
      options: ['classic_primary', 'pastel_nursery', 'walnut_heirloom']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockSize: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.24,
      max: 0.52,
      step: 0.02
    },
    stackCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasCornerDowels: {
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
      label: 'Classic ABC Pair',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 0.36, stackCount: 2, hasCornerDowels: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Pastel Cube',
      values: { colorway: 'pastel_nursery', accentColor: '', blockSize: 0.24, stackCount: 1, hasCornerDowels: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Playroom Tower',
      values: { colorway: 'classic_primary', accentColor: '', blockSize: 0.50, stackCount: 3, hasCornerDowels: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Nightlight Nursery Stack',
      values: { colorway: 'pastel_nursery', accentColor: '#00E5FF', blockSize: 0.38, stackCount: 2, hasCornerDowels: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heirloom Walnut Spire',
      values: { colorway: 'walnut_heirloom', accentColor: '#FF9E2C', blockSize: 0.42, stackCount: 3, hasCornerDowels: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_toy_train',
    'stacked_ring_pyramid',
    'painted_toy_drum',
    'wooden_toy_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_primary', 'pastel_nursery', 'walnut_heirloom'], 'classic_primary');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockSize = clamp(options.blockSize, 0.24, 0.52, 0.36);
  const stackCount = clampInt(options.stackCount, 1, 3, 2);
  const hasCornerDowels = options.hasCornerDowels !== undefined ? Boolean(options.hasCornerDowels) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockSize, stackCount, hasCornerDowels, nightMode, scale: scaleVal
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
    classic_primary: {
      wood: '#DFB683',
      woodTrim: '#B57F49',
      paintA: '#D9434E',
      paintB: '#2F74D0',
      paintC: '#EAB338',
      paintD: '#3B9A5E',
      felt: '#6B584A',
      brass: '#D4A24C',
      glow: '#FFCA3A'
    },
    pastel_nursery: {
      wood: '#EBD3B3',
      woodTrim: '#C9A47B',
      paintA: '#F28B9A',
      paintB: '#7EB8E6',
      paintC: '#F6D379',
      paintD: '#84CFA6',
      felt: '#8E8279',
      brass: '#D9B675',
      glow: '#00E5FF'
    },
    walnut_heirloom: {
      wood: '#9C6B3F',
      woodTrim: '#6E4726',
      paintA: '#A9383E',
      paintB: '#2B547E',
      paintC: '#C88D32',
      paintD: '#336B4E',
      felt: '#4A3D34',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_primary;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const B = blockSize * S;
  const footH = 0.014 * S;
  const footW = B * 0.19;
  const baseCenterY = footH - 0.004 * S + B * 0.5;
  const baseTopY = baseCenterY + B * 0.5;
  const frameW = B * 0.80;
  const frameD = 0.024 * S;
  const frameBorder = B * 0.085;
  const frameRecess = 0.009 * S;
  const inlayW = frameW - frameBorder * 2 - 0.010 * S;
  const inlayD = 0.008 * S;
  const topFrameTopY = baseTopY + 0.003 * S + frameD * 0.5;

  const midB = B * 0.68;
  const midCenterY = topFrameTopY - 0.006 * S + midB * 0.5;
  const midFrameW = midB * 0.80;
  const midFrameD = 0.020 * S;
  const midFrameBorder = midB * 0.09;
  const midFrameRecess = 0.008 * S;
  const midInlayW = midFrameW - midFrameBorder * 2 - 0.008 * S;
  const midInlayD = 0.007 * S;
  const midTopFrameTopY = midCenterY + midB * 0.5 + 0.002 * S + midFrameD * 0.5;

  const prismW = midB * 0.94;
  const prismH = midB * 0.62;
  const prismD = midB * 0.88;
  const prismBaseY = midTopFrameTopY - 0.006 * S;

  const rDowel = Math.max(0.009 * S, B * 0.032);
  const rRivet = Math.max(0.006 * S, B * 0.020);
  const rFinial = Math.max(0.016 * S, midB * 0.09);

  const L = strictLayout({
    S, B, footH, footW, baseCenterY, baseTopY,
    frameW, frameD, frameBorder, frameRecess, inlayW, inlayD, topFrameTopY,
    midB, midCenterY, midFrameW, midFrameD, midFrameBorder, midFrameRecess, midInlayW, midInlayD, midTopFrameTopY,
    prismW, prismH, prismD, prismBaseY,
    rDowel, rRivet, rFinial, stackCount, hasCornerDowels
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_block_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodTrim = makeMat('mat_block_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matPaintA = makeMat('mat_block_paint_a', 'primary_surface', {
    color: pal.paintA, roughness: 0.44, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.35
  });
  const matPaintB = makeMat('mat_block_paint_b', 'secondary_trim', {
    color: pal.paintB, roughness: 0.44, metalness: 0.04, clearcoat: 0.18, clearcoatRoughness: 0.35
  });
  const matPaintC = makeMat('mat_block_paint_c', 'secondary_trim', {
    color: pal.paintC, roughness: 0.46, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.38
  });
  const matPaintD = makeMat('mat_block_paint_d', 'secondary_trim', {
    color: pal.paintD, roughness: 0.46, metalness: 0.04, clearcoat: 0.16, clearcoatRoughness: 0.38
  });
  const matFelt = makeMat('mat_block_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.90, metalness: 0.0, microKind: 'cloth'
  });
  const matBrass = makeMat('mat_block_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlowStar = makeMat('mat_block_glow_star', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_primary;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood) matByName.mat_block_wood.color.set(p.wood);
    if (matByName.mat_block_wood_trim) matByName.mat_block_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_block_paint_a) matByName.mat_block_paint_a.color.set(p.paintA);
    if (matByName.mat_block_paint_b) matByName.mat_block_paint_b.color.set(p.paintB);
    if (matByName.mat_block_paint_c) matByName.mat_block_paint_c.color.set(p.paintC);
    if (matByName.mat_block_paint_d) matByName.mat_block_paint_d.color.set(p.paintD);
    if (matByName.mat_block_felt) matByName.mat_block_felt.color.set(p.felt);
    if (matByName.mat_block_brass) matByName.mat_block_brass.color.set(p.brass);
    if (matByName.mat_block_glow_star) {
      matByName.mat_block_glow_star.color.set(gHex);
      setDayEmissive(matByName.mat_block_glow_star, gHex, 0.14);
      setNightEmissive(matByName.mat_block_glow_star, gHex, 1.35);
    }
  });

  const makeLetterDecalMat = (name, glyph, bgHex, borderHex, fgHex) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = bgHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = borderHex;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);
    ctx2d.fillStyle = fgHex;
    ctx2d.font = 'bold 150px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(glyph, w * 0.5, h * 0.54, w - 72);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  const makeStarBadgeDecalMat = (name, bgHex, ringHex, starHex) => makeCanvasDecal(name, (ctx2d, w, h) => {
    ctx2d.fillStyle = bgHex;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ringHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = starHex;
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.28 : w * 0.12;
      const a = -Math.PI * 0.5 + (i * Math.PI) / 5;
      const px = w * 0.5 + Math.cos(a) * r;
      const py = h * 0.5 + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

  const makeStarExtrudeGeo = (outerR, innerR, depth) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const a = Math.PI * 0.5 + (i * Math.PI) / 5;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return bakeConvexEdgeHighlight(makeBeveledExtrude(pts, depth, depth * 0.22, {
      axis: 'z', cornerRadius: outerR * 0.06, bevelSegments: 1
    }));
  };

  // --- Primary Base Block ---
  const footGeo = makeRoundedBox(L.footW, L.footH, L.footW, 0.004 * S, 2, 2.3);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`block_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matFelt);
      foot.position.set(sx * (L.B * 0.34), L.footH * 0.5, sz * (L.B * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.B, L.B, L.B, L.B * 0.085, 3, smoothVal));
  const baseCore = markNamedPart(makeMesh('block_base_core', baseCoreGeo, matWood));
  baseCore.position.set(0, L.baseCenterY, 0);
  animGroup.add(baseCore);
  baseCoreGeo.dispose();

  const matDecalA = makeLetterDecalMat('mat_decal_letter_a', 'A', '#FFF7E8', pal.paintA, pal.paintA);
  const matDecalB = makeLetterDecalMat('mat_decal_letter_b', 'B', '#FFF7E8', pal.paintB, pal.paintB);
  const matDecalC = makeLetterDecalMat('mat_decal_letter_c', 'C', '#FFF7E8', pal.paintC, pal.paintC);
  const matDecalD = makeLetterDecalMat('mat_decal_letter_d', 'D', '#FFF7E8', pal.paintD, pal.paintD);
  const matDecalStar = makeStarBadgeDecalMat('mat_decal_star_top', '#FFF7E8', pal.paintB, pal.paintC);

  const baseSideSpecs = [
    { key: 'front', face: '+z', pos: [0, L.baseCenterY, L.B * 0.5 + 0.003 * S], inlayPos: [0, L.baseCenterY, L.B * 0.5 + 0.009 * S], frameDims: [L.frameW, L.frameW, L.frameD], inlayDims: [L.inlayW, L.inlayW, L.inlayD], mat: matPaintA, decal: matDecalA },
    { key: 'back',  face: '-z', pos: [0, L.baseCenterY, -(L.B * 0.5 + 0.003 * S)], inlayPos: [0, L.baseCenterY, -(L.B * 0.5 + 0.009 * S)], frameDims: [L.frameW, L.frameW, L.frameD], inlayDims: [L.inlayW, L.inlayW, L.inlayD], mat: matPaintB, decal: matDecalB },
    { key: 'left',  face: '+x', pos: [L.B * 0.5 + 0.003 * S, L.baseCenterY, 0], inlayPos: [L.B * 0.5 + 0.009 * S, L.baseCenterY, 0], frameDims: [L.frameD, L.frameW, L.frameW], inlayDims: [L.inlayD, L.inlayW, L.inlayW], mat: matPaintC, decal: matDecalC },
    { key: 'right', face: '-x', pos: [-(L.B * 0.5 + 0.003 * S), L.baseCenterY, 0], inlayPos: [-(L.B * 0.5 + 0.009 * S), L.baseCenterY, 0], frameDims: [L.frameD, L.frameW, L.frameW], inlayDims: [L.inlayD, L.inlayW, L.inlayW], mat: matPaintD, decal: matDecalD }
  ];

  for (const s of baseSideSpecs) {
    const fGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      s.frameDims[0], s.frameDims[1], s.frameDims[2],
      L.frameBorder, L.frameRecess, 0.006 * S, { upAxis: s.face }
    ));
    const fMesh = makeMesh(`block_frame_${s.key}`, fGeo, matWoodTrim);
    fMesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
    animGroup.add(fMesh);
    fGeo.dispose();

    const iGeo = makeRoundedBox(s.inlayDims[0], s.inlayDims[1], s.inlayDims[2], 0.003 * S, 2, 2.2);
    const iMesh = makeMesh(`block_inlay_${s.key}`, iGeo, s.mat);
    iMesh.position.set(s.inlayPos[0], s.inlayPos[1], s.inlayPos[2]);
    animGroup.add(iMesh);
    iGeo.dispose();

    mountSurfaceDecal(`block_decal_${s.key}`, iMesh, s.decal, [L.inlayW * 0.88, L.inlayW * 0.88], {
      face: s.face,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const topFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.frameW, L.frameD, L.frameW, L.frameBorder, L.frameRecess, 0.006 * S, { upAxis: '+y' }
  ));
  const topFrame = markNamedPart(makeMesh('block_frame_top', topFrameGeo, matWoodTrim));
  topFrame.position.set(0, L.baseTopY + 0.003 * S, 0);
  animGroup.add(topFrame);
  topFrameGeo.dispose();

  const topInlayGeo = makeRoundedBox(L.inlayW, L.inlayD, L.inlayW, 0.003 * S, 2, 2.2);
  const topInlay = makeMesh('block_inlay_top', topInlayGeo, matPaintB);
  topInlay.position.set(0, L.baseTopY + 0.009 * S, 0);
  animGroup.add(topInlay);
  topInlayGeo.dispose();

  if (L.stackCount === 1) {
    mountSurfaceDecal('block_decal_top', topInlay, matDecalStar, [L.inlayW * 0.86, L.inlayW * 0.86], {
      face: '+y',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const baseStarGeo = makeStarExtrudeGeo(L.B * 0.075, L.B * 0.034, 0.012 * S);
  const baseStar = markNamedPart(makeMesh('block_glow_star_front', baseStarGeo, matGlowStar, false));
  baseStar.position.set(L.frameW * 0.37, L.baseCenterY + L.frameW * 0.37, L.B * 0.5 + 0.016 * S);
  animGroup.add(baseStar);
  baseStarGeo.dispose();

  if (L.hasCornerDowels) {
    const dowelGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rDowel, -0.012 * S],
      [L.rDowel, 0.006 * S],
      [L.rDowel * 0.72, 0.011 * S],
      [0, 0.012 * S]
    ], 12);
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 10, 8);
    let dIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          dIdx += 1;
          const dowel = makeMesh(`block_dowel_${dIdx}`, dowelGeo, matWoodTrim);
          dowel.position.set(
            sx * (L.B * 0.435),
            L.baseCenterY + sy * (L.B * 0.435),
            sz * (L.B * 0.5 + 0.002 * S)
          );
          dowel.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
          animGroup.add(dowel);
        }
      }
      const rivet = makeMesh(`block_brass_stud_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.B * 0.5 + 0.002 * S), L.baseCenterY + L.B * 0.435, L.B * 0.435);
      animGroup.add(rivet);
      const rivetBack = makeMesh(`block_brass_stud_b_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rivetBack.position.set(sx * (L.B * 0.5 + 0.002 * S), L.baseCenterY + L.B * 0.435, -L.B * 0.435);
      animGroup.add(rivetBack);
    }
    dowelGeo.dispose();
    rivetGeo.dispose();
  }

  let stackTopY = L.topFrameTopY;
  let stackTopHost = animGroup;
  let stackTopLocalPos = [0, L.topFrameTopY, 0];

  // --- Optional Second Stacked Mini Block ---
  if (L.stackCount >= 2) {
    const midGroup = markNamedPart(makeGroup('block_mid_group'));
    midGroup.position.set(0.012 * S, L.midCenterY, -0.008 * S);
    midGroup.rotation.y = 0.24;
    animGroup.add(midGroup);

    const midCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.midB, L.midB, L.midB, L.midB * 0.09, 3, smoothVal));
    const midCore = markNamedPart(makeMesh('block_mid_core', midCoreGeo, matWood));
    midGroup.add(midCore);
    midCoreGeo.dispose();

    const matDecal1 = makeLetterDecalMat('mat_decal_num_1', '1', '#FFF7E8', pal.paintB, pal.paintB);
    const matDecal2 = makeLetterDecalMat('mat_decal_num_2', '2', '#FFF7E8', pal.paintA, pal.paintA);
    const matDecal3 = makeLetterDecalMat('mat_decal_num_3', '3', '#FFF7E8', pal.paintD, pal.paintD);
    const matDecal4 = makeLetterDecalMat('mat_decal_num_4', '4', '#FFF7E8', pal.paintC, pal.paintC);

    const midSides = [
      { key: 'front', face: '+z', pos: [0, 0, L.midB * 0.5 + 0.002 * S], inlayPos: [0, 0, L.midB * 0.5 + 0.007 * S], frameDims: [L.midFrameW, L.midFrameW, L.midFrameD], inlayDims: [L.midInlayW, L.midInlayW, L.midInlayD], mat: matPaintB, decal: matDecal1 },
      { key: 'back',  face: '-z', pos: [0, 0, -(L.midB * 0.5 + 0.002 * S)], inlayPos: [0, 0, -(L.midB * 0.5 + 0.007 * S)], frameDims: [L.midFrameW, L.midFrameW, L.midFrameD], inlayDims: [L.midInlayW, L.midInlayW, L.midInlayD], mat: matPaintA, decal: matDecal2 },
      { key: 'left',  face: '+x', pos: [L.midB * 0.5 + 0.002 * S, 0, 0], inlayPos: [L.midB * 0.5 + 0.007 * S, 0, 0], frameDims: [L.midFrameD, L.midFrameW, L.midFrameW], inlayDims: [L.midInlayD, L.midInlayW, L.midInlayW], mat: matPaintD, decal: matDecal3 },
      { key: 'right', face: '-x', pos: [-(L.midB * 0.5 + 0.002 * S), 0, 0], inlayPos: [-(L.midB * 0.5 + 0.007 * S), 0, 0], frameDims: [L.midFrameD, L.midFrameW, L.midFrameW], inlayDims: [L.midInlayD, L.midInlayW, L.midInlayW], mat: matPaintC, decal: matDecal4 }
    ];

    for (const ms of midSides) {
      const mfGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
        ms.frameDims[0], ms.frameDims[1], ms.frameDims[2],
        L.midFrameBorder, L.midFrameRecess, 0.005 * S, { upAxis: ms.face }
      ));
      const mfMesh = makeMesh(`block_mid_frame_${ms.key}`, mfGeo, matWoodTrim);
      mfMesh.position.set(ms.pos[0], ms.pos[1], ms.pos[2]);
      midGroup.add(mfMesh);
      mfGeo.dispose();

      const miGeo = makeRoundedBox(ms.inlayDims[0], ms.inlayDims[1], ms.inlayDims[2], 0.0025 * S, 2, 2.2);
      const miMesh = makeMesh(`block_mid_inlay_${ms.key}`, miGeo, ms.mat);
      miMesh.position.set(ms.inlayPos[0], ms.inlayPos[1], ms.inlayPos[2]);
      midGroup.add(miMesh);
      miGeo.dispose();

      mountSurfaceDecal(`block_mid_decal_${ms.key}`, miMesh, ms.decal, [L.midInlayW * 0.86, L.midInlayW * 0.86], {
        face: ms.face,
        surfaceOffset: 0.0042 * S,
        parent: midGroup
      });
    }

    const midTopFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.midFrameW, L.midFrameD, L.midFrameW, L.midFrameBorder, L.midFrameRecess, 0.005 * S, { upAxis: '+y' }
    ));
    const midTopFrame = makeMesh('block_mid_frame_top', midTopFrameGeo, matWoodTrim);
    midTopFrame.position.set(0, L.midB * 0.5 + 0.002 * S, 0);
    midGroup.add(midTopFrame);
    midTopFrameGeo.dispose();

    const midTopInlayGeo = makeRoundedBox(L.midInlayW, L.midInlayD, L.midInlayW, 0.0025 * S, 2, 2.2);
    const midTopInlay = makeMesh('block_mid_inlay_top', midTopInlayGeo, matPaintC);
    midTopInlay.position.set(0, L.midB * 0.5 + 0.007 * S, 0);
    midGroup.add(midTopInlay);
    midTopInlayGeo.dispose();

    if (L.stackCount === 2) {
      mountSurfaceDecal('block_mid_decal_top', midTopInlay, matDecalStar, [L.midInlayW * 0.84, L.midInlayW * 0.84], {
        face: '+y',
        surfaceOffset: 0.0042 * S,
        parent: midGroup
      });
    }

    stackTopY = L.midTopFrameTopY;
    stackTopHost = midGroup;
    stackTopLocalPos = [0, L.midB * 0.5 + 0.002 * S + L.midFrameD * 0.5, 0];
  }

  // --- Optional Third Wooden Roof Prism Topper ---
  if (L.stackCount >= 3) {
    const prismGroup = markNamedPart(makeGroup('block_top_prism_group'));
    prismGroup.position.set(0.006 * S, L.prismBaseY, -0.005 * S);
    prismGroup.rotation.y = -0.14;
    animGroup.add(prismGroup);

    const prismPts = [
      [-L.prismW * 0.5, 0],
      [L.prismW * 0.5, 0],
      [0, L.prismH]
    ];
    const prismGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(prismPts, L.prismD, 0.014 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const prismMesh = markNamedPart(makeMesh('block_top_prism', prismGeo, matPaintA));
    prismGroup.add(prismMesh);
    prismGeo.dispose();

    const gablePts = [
      [-L.prismW * 0.34, L.prismH * 0.14],
      [L.prismW * 0.34, L.prismH * 0.14],
      [0, L.prismH * 0.78]
    ];
    const gableGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gablePts, 0.010 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    for (const sz of [-1, 1]) {
      const gable = makeMesh(`block_prism_gable_${sz > 0 ? 'f' : 'b'}`, gableGeo, matWood);
      gable.position.set(0, 0, sz * (L.prismD * 0.5 + 0.003 * S));
      prismGroup.add(gable);
    }
    gableGeo.dispose();

    const finialGeo = makeLatheProfile([
      [0, -0.010 * S],
      [L.rFinial * 0.55, -0.010 * S],
      [L.rFinial * 0.55, 0.008 * S],
      [L.rFinial, 0.018 * S],
      [L.rFinial * 0.92, 0.032 * S],
      [0, 0.040 * S]
    ], 14);
    const finial = markNamedPart(makeMesh('block_prism_finial', finialGeo, matBrass));
    finial.position.set(0, L.prismH - 0.006 * S, 0);
    prismGroup.add(finial);
    finialGeo.dispose();

    const topStarGeo = makeStarExtrudeGeo(L.prismW * 0.15, L.prismW * 0.068, 0.010 * S);
    const topStar = makeMesh('block_prism_glow_star', topStarGeo, matGlowStar, false);
    topStar.position.set(0, L.prismH * 0.38, L.prismD * 0.5 + 0.012 * S);
    prismGroup.add(topStar);
    topStarGeo.dispose();

    stackTopY = L.prismBaseY + L.prismH + 0.034 * S;
    stackTopHost = prismGroup;
    stackTopLocalPos = [0, L.prismH + 0.034 * S, 0];
  }

  addSocket('top_stack', stackTopHost, stackTopLocalPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.B + 0.04 * S, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_toy_block_stack',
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