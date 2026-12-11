// Asset: giant_paper_bag | Pack: holiday | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Hollow Kraft Gift Bag
// Hero Features: Gusseted Pleats, Twisted Rope Handles, Fold-Over Flap & Tissue Gift Contents

export const meta = {
  id: 'giant_paper_bag',
  name: 'Giant Paper Bag',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['paper_bag', 'giant', 'shopping', 'gift', 'holiday', 'container', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside giant paper bag cavity for oversized gifts, groceries, or pickups',
    top_stack: 'Top surface of the fold-over bag flap for bows, cards, or small props',
    slot_1: 'Front eyelet loop for hanging charms or decorative gift tags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'kraft_classic',
      options: ['kraft_classic', 'boutique_crimson', 'mint_patisserie', 'midnight_gala']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bagHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.25,
      max: 2.15,
      step: 0.05
    },
    hasGiftContents: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Classic Giant Kraft Bag',
      values: { colorway: 'kraft_classic', accentColor: '', bagHeight: 1.65, hasGiftContents: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Patisserie Bag',
      values: { colorway: 'mint_patisserie', accentColor: '', bagHeight: 1.25, hasGiftContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Crimson Gift Bag',
      values: { colorway: 'boutique_crimson', accentColor: '', bagHeight: 2.15, hasGiftContents: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Gala Lantern Bag',
      values: { colorway: 'midnight_gala', accentColor: '#FF9E2C', bagHeight: 1.75, hasGiftContents: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Tote',
      values: { colorway: 'kraft_classic', accentColor: '#2F6FD6', bagHeight: 1.45, hasGiftContents: false, openAmount: 0.70, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'giant_gift_ribbon_box',
    'oversized_tissue_bundle',
    'boutique_receipt_scroll',
    'kraft_parcel_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeLatheProfile, makeSubdividedSheet, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['kraft_classic', 'boutique_crimson', 'mint_patisserie', 'midnight_gala'], 'kraft_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bagHeight = clamp(options.bagHeight, 1.25, 2.15, 1.65);
  const hasGiftContents = options.hasGiftContents !== undefined ? Boolean(options.hasGiftContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bagHeight, hasGiftContents, openAmount, nightMode, scale: scaleVal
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
    kraft_classic:    { paper: '#C89B6E', gusset: '#B58658', inner: '#9E7047', rope: '#E9DCC8', brass: '#D4A24C', tissue: '#FFF6E5', ribbon: '#C93B4B', box: '#2F6FD6', glow: '#FF9E2C' },
    boutique_crimson: { paper: '#B93445', gusset: '#9A2737', inner: '#7B1E2B', rope: '#F4E6C8', brass: '#E4B858', tissue: '#FFF7EC', ribbon: '#D4A24C', box: '#FFF6E5', glow: '#FFCA3A' },
    mint_patisserie:  { paper: '#6BB8A0', gusset: '#579E88', inner: '#458370', rope: '#FFF5E4', brass: '#D9A74A', tissue: '#FFE8EC', ribbon: '#E86A82', box: '#FFF6E5', glow: '#FF8A80' },
    midnight_gala:    { paper: '#283246', gusset: '#1F2738', inner: '#171E2B', rope: '#D4A24C', brass: '#E6BA5A', tissue: '#DCE9F7', ribbon: '#00C2E0', box: '#3A4A68', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.kraft_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bagW = 1.12 * S;
  const bagH = bagHeight * S;
  const bagD = 0.62 * S;
  const wallT = 0.046 * S;
  const basePlinthH = 0.048 * S;
  const cuffH = 0.135 * S;
  const lidHingeY = basePlinthH + bagH - 0.008 * S;
  const lidHingeZ = -bagD * 0.5 + wallT * 0.35;
  const handleSpan = bagW * 0.52;
  const handleRise = 0.34 * S;
  const rHandle = 0.022 * S;
  const rEyelet = 0.032 * S;
  const flapW = handleSpan - 0.10 * S;
  const flapD = bagD + 0.024 * S;
  const flapThick = 0.024 * S;
  const innerFloorY = basePlinthH + bagH * 0.16;
  const rTube = 0.068 * S;
  const L = strictLayout({
    S, bagW, bagH, bagD, wallT, basePlinthH, cuffH,
    lidHingeY, lidHingeZ, handleSpan, handleRise, rHandle, rEyelet,
    flapW, flapD, flapThick, innerFloorY, rTube, hasGiftContents
  });

  const matPaper = makeMat('mat_bag_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.35,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matGusset = makeMat('mat_bag_gusset', 'secondary_trim', {
    color: pal.gusset, roughness: 0.82, metalness: 0.01,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.40,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matInner = makeMat('mat_bag_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.88, metalness: 0.01, aoMode: 'warm'
  });
  const matRope = makeMat('mat_bag_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.55, aoMode: 'warm'
  });
  const matBrass = makeMat('mat_bag_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTissue = makeMat('mat_bag_tissue', 'cloth_accent', {
    color: pal.tissue, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.30, aoMode: 'warm'
  });
  const matRibbon = makeMat('mat_bag_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
  });
  const matGiftBox = makeMat('mat_bag_gift_box', 'secondary_trim', {
    color: pal.box, roughness: 0.62, metalness: 0.03, aoMode: 'warm'
  });
  const matCharmGlow = makeMat('mat_bag_charm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.kraft_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bag_paper) matByName.mat_bag_paper.color.set(p.paper);
    if (matByName.mat_bag_gusset) matByName.mat_bag_gusset.color.set(p.gusset);
    if (matByName.mat_bag_inner) matByName.mat_bag_inner.color.set(p.inner);
    if (matByName.mat_bag_rope) matByName.mat_bag_rope.color.set(p.rope);
    if (matByName.mat_bag_brass) matByName.mat_bag_brass.color.set(p.brass);
    if (matByName.mat_bag_tissue) matByName.mat_bag_tissue.color.set(p.tissue);
    if (matByName.mat_bag_ribbon) matByName.mat_bag_ribbon.color.set(p.ribbon);
    if (matByName.mat_bag_gift_box) matByName.mat_bag_gift_box.color.set(p.box);
    if (matByName.mat_bag_charm_glow) {
      matByName.mat_bag_charm_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bag_charm_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bag_charm_glow, gHex, 1.35);
    }
  });

  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW * 0.99, L.basePlinthH, L.bagD * 0.99, 0.014 * S, 2, 2.4));
  const basePlinth = markNamedPart(makeMesh('bag_base_fold', basePlinthGeo, matGusset));
  basePlinth.position.set(0, L.basePlinthH * 0.5, 0);
  animGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.bagW, L.bagH, L.bagD, L.wallT, L.bagH * 0.84, 0.020 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bag_body', bodyGeo, matPaper));
  bodyMesh.position.set(0, L.basePlinthH + L.bagH * 0.5 - 0.008 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const cuffFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW + 0.018 * S, L.cuffH, 0.020 * S, 0.007 * S, 2, 2.35));
  const cuffLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.cuffH, L.bagD + 0.014 * S, 0.007 * S, 2, 2.35));
  for (const sz of [-1, 1]) {
    const cuffFB = makeMesh(`bag_top_cuff_${sz > 0 ? 'front' : 'back'}`, cuffFBGeo, matGusset);
    cuffFB.position.set(0, L.lidHingeY - L.cuffH * 0.5, sz * (L.bagD * 0.5 + 0.003 * S));
    animGroup.add(cuffFB);
  }
  for (const sx of [-1, 1]) {
    const cuffLR = makeMesh(`bag_top_cuff_${sx > 0 ? 'l' : 'r'}`, cuffLRGeo, matGusset);
    cuffLR.position.set(sx * (L.bagW * 0.5 + 0.003 * S), L.lidHingeY - L.cuffH * 0.5, 0);
    animGroup.add(cuffLR);
  }
  cuffFBGeo.dispose();
  cuffLRGeo.dispose();

  const gussetWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-L.bagD * 0.44, 0], [-0.018 * S, 0.026 * S], [0.018 * S, 0.026 * S], [L.bagD * 0.44, 0], [L.bagD * 0.44, -0.016 * S], [-L.bagD * 0.44, -0.016 * S]],
    L.bagH * 0.78, 0.008 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const gussetCreaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.bagH * 0.78, 0.028 * S, 0.007 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const gWing = markNamedPart(makeMesh(`bag_gusset_panel_${sx > 0 ? 'l' : 'r'}`, gussetWingGeo, matGusset));
    gWing.position.set(sx * (L.bagW * 0.5 + 0.002 * S), L.basePlinthH + L.bagH * 0.45, 0);
    gWing.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    animGroup.add(gWing);

    const crease = makeMesh(`bag_gusset_crease_${sx > 0 ? 'l' : 'r'}`, gussetCreaseGeo, matInner);
    crease.position.set(sx * (L.bagW * 0.5 + 0.014 * S), L.basePlinthH + L.bagH * 0.45, 0);
    animGroup.add(crease);
  }
  gussetWingGeo.dispose();
  gussetCreaseGeo.dispose();

  const rearSeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.bagH * 0.86, 0.014 * S, 0.005 * S, 1, 2.5));
  const rearSeam = makeMesh('bag_rear_fold_seam', rearSeamGeo, matGusset);
  rearSeam.position.set(0, L.basePlinthH + L.bagH * 0.44, -L.bagD * 0.5 - 0.004 * S);
  animGroup.add(rearSeam);
  rearSeamGeo.dispose();

  const bottomFoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bagW * 0.94, 0.068 * S, 0.016 * S, 0.006 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const bFold = makeMesh(`bag_lower_fold_${sz > 0 ? 'front' : 'back'}`, bottomFoldGeo, matGusset);
    bFold.position.set(0, L.basePlinthH + 0.062 * S, sz * (L.bagD * 0.5 + 0.004 * S));
    animGroup.add(bFold);
  }
  bottomFoldGeo.dispose();

  const grommetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [L.rEyelet * 1.15, -0.012 * S], [L.rEyelet * 1.15, 0.006 * S],
    [L.rEyelet * 0.96, 0.016 * S], [L.rEyelet * 0.56, 0.016 * S], [L.rEyelet * 0.56, 0.006 * S], [0, 0.006 * S]
  ], 14));
  const handleEyeletY = L.lidHingeY - L.cuffH * 0.52;
  const handlePts = [
    [-L.handleSpan * 0.5, 0, 0],
    [-L.handleSpan * 0.48, L.handleRise * 0.58, 0.028 * S],
    [-L.handleSpan * 0.26, L.handleRise * 0.95, 0.036 * S],
    [0, L.handleRise, 0.038 * S],
    [L.handleSpan * 0.26, L.handleRise * 0.95, 0.036 * S],
    [L.handleSpan * 0.48, L.handleRise * 0.58, 0.028 * S],
    [L.handleSpan * 0.5, 0, 0]
  ];
  const ropeGeoFront = makeTaperedTube(handlePts, L.rHandle, 22, 10, { profile: 'round', capEnds: true });
  const ropeGeoBack = makeTaperedTube(
    handlePts.map(([hx, hy, hz]) => [hx, hy, -hz]),
    L.rHandle, 22, 10, { profile: 'round', capEnds: true }
  );

  const handleFront = markNamedPart(makeMesh('bag_handle_front', ropeGeoFront, matRope));
  handleFront.position.set(0, handleEyeletY, L.bagD * 0.5 + 0.012 * S);
  animGroup.add(handleFront);
  ropeGeoFront.dispose();

  const handleBack = markNamedPart(makeMesh('bag_handle_back', ropeGeoBack, matRope));
  handleBack.position.set(0, handleEyeletY, -L.bagD * 0.5 - 0.012 * S);
  animGroup.add(handleBack);
  ropeGeoBack.dispose();

  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const grommet = makeMesh(`bag_grommet_${sz > 0 ? 'f' : 'b'}_${sx > 0 ? 'l' : 'r'}`, grommetGeo, matBrass);
      grommet.position.set(sx * L.handleSpan * 0.5, handleEyeletY, sz * (L.bagD * 0.5 + 0.010 * S));
      grommet.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      animGroup.add(grommet);
    }
  }
  grommetGeo.dispose();

  const tagCordPts = [
    [L.handleSpan * 0.5, handleEyeletY, L.bagD * 0.5 + 0.022 * S],
    [L.handleSpan * 0.5 + 0.055 * S, handleEyeletY - 0.095 * S, L.bagD * 0.5 + 0.042 * S],
    [L.handleSpan * 0.5 + 0.078 * S, handleEyeletY - 0.205 * S, L.bagD * 0.5 + 0.046 * S]
  ];
  const tagCordGeo = makeTaperedTube(tagCordPts, 0.008 * S, 10, 6, { profile: 'round', capEnds: true });
  const tagCord = makeMesh('bag_tag_cord', tagCordGeo, matRope);
  animGroup.add(tagCord);
  tagCordGeo.dispose();

  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0.095 * S], [0.075 * S, 0.095 * S], [0.092 * S, 0.048 * S], [0.092 * S, -0.115 * S], [-0.092 * S, -0.115 * S], [-0.092 * S, 0.048 * S]],
    0.016 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const giftTag = markNamedPart(makeMesh('bag_gift_tag', tagGeo, matTissue));
  giftTag.position.set(L.handleSpan * 0.5 + 0.082 * S, handleEyeletY - 0.295 * S, L.bagD * 0.5 + 0.046 * S);
  giftTag.rotation.set(0.04, -0.12, 0.14);
  animGroup.add(giftTag);
  tagGeo.dispose();

  const tagCharmGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const tagCharm = markNamedPart(makeMesh('bag_tag_charm', tagCharmGeo, matCharmGlow, false));
  tagCharm.position.set(L.handleSpan * 0.5 + 0.088 * S, handleEyeletY - 0.305 * S, L.bagD * 0.5 + 0.062 * S);
  tagCharm.rotation.set(0.25, 0.5, 0.18);
  animGroup.add(tagCharm);
  tagCharmGeo.dispose();

  const matFrontEmblem = makeCanvasDecal('mat_bag_front_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.roundRect(28, 28, w - 56, h - 56, 42);
    ctx2d.fill();
    ctx2d.stroke();
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.roundRect(52, 52, w - 104, h - 104, 28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.34, 48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.56, h * 0.34);
    ctx2d.lineTo(w * 0.5, h * 0.44);
    ctx2d.lineTo(w * 0.44, h * 0.34);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#3A2618';
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GRAND', w * 0.5, h * 0.60, w - 140);
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillStyle = '#8B5A32';
    ctx2d.fillText('EDITION', w * 0.5, h * 0.76, w - 150);
  }, { width: 512, height: 512, roughness: 0.48, metalness: 0.08 });

  mountSurfaceDecal('bag_front_emblem', bodyMesh, matFrontEmblem, [L.bagW * 0.50, L.bagW * 0.50], {
    face: '+z',
    offsetUV: [0, -0.04 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStamp = makeCanvasDecal('mat_bag_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A3422';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#4A3422';
    for (let i = 0; i < 14; i++) {
      const bw = i % 3 === 0 ? 10 : 5;
      ctx2d.fillRect(36 + i * 13, 42, bw, 110);
    }
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D-GIFT-01', w * 0.5, 198, w - 60);
  }, { width: 256, height: 256, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('bag_back_stamp', bodyMesh, matBackStamp, [L.bagW * 0.24], {
    face: '-z',
    offsetUV: [L.bagW * 0.22, -L.bagH * 0.24],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.flapW * 0.5, 0],
      [L.flapW * 0.5, 0],
      [L.flapW * 0.44, L.flapD * 0.84],
      [0, L.flapD],
      [-L.flapW * 0.44, L.flapD * 0.84]
    ],
    L.flapThick, 0.006 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 }
  ));
  const flapMesh = markNamedPart(makeMesh('bag_top_flap', flapGeo, matGusset));
  flapMesh.position.set(0, L.flapThick * 0.5, 0);
  lidOffset.add(flapMesh);
  flapGeo.dispose();

  const sealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [0.068 * S, -0.010 * S], [0.068 * S, 0.010 * S],
    [0.052 * S, 0.020 * S], [0, 0.020 * S]
  ], 16));
  const flapSeal = markNamedPart(makeMesh('bag_flap_seal', sealGeo, matBrass));
  flapSeal.position.set(0, L.flapThick + 0.006 * S, L.flapD * 0.78);
  lidOffset.add(flapSeal);
  sealGeo.dispose();

  const flapGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const flapGem = makeMesh('bag_flap_gem', flapGemGeo, matCharmGlow, false);
  flapGem.position.set(0, L.flapThick + 0.028 * S, L.flapD * 0.78);
  lidOffset.add(flapGem);
  flapGemGeo.dispose();

  if (L.hasGiftContents) {
    const innerBedGeo = makeRoundedBox(L.bagW - L.wallT * 2.2, L.bagH * 0.58, L.bagD - L.wallT * 2.2, 0.025 * S, 1, 2.4);
    const innerBed = makeMesh('bag_inner_packing', innerBedGeo, matInner);
    innerBed.position.set(0, L.innerFloorY + L.bagH * 0.28, 0);
    animGroup.add(innerBed);
    innerBedGeo.dispose();

    const tissueConfigs = [
      { x: -0.26, z: -0.04, ry: 0.28, rx: -0.18, rz: 0.22, w: 0.34, h: 0.44 },
      { x: -0.09, z: 0.05, ry: -0.14, rx: 0.16, rz: 0.08, w: 0.36, h: 0.48 },
      { x: 0.11, z: -0.06, ry: 0.18, rx: -0.12, rz: -0.10, w: 0.35, h: 0.46 },
      { x: 0.28, z: 0.04, ry: -0.30, rx: 0.15, rz: -0.24, w: 0.32, h: 0.42 },
      { x: 0.0, z: -0.10, ry: 0.04, rx: -0.22, rz: 0.02, w: 0.40, h: 0.50 }
    ];
    for (let i = 0; i < tissueConfigs.length; i++) {
      const tc = tissueConfigs[i];
      const tGeo = makeSubdividedSheet(tc.w * S, tc.h * S, 0.010 * S, {
        segX: 6, segY: 6, topWidthRatio: 1.28, bottomWidthRatio: 0.62,
        curveZ: 0.055 * S, wrapCurvX: 1.1, pleatAmp: 0.022 * S, pleatCount: 3, centered: false
      });
      const tMesh = makeMesh(`bag_tissue_sheet_${i + 1}`, tGeo, matTissue);
      tMesh.position.set(tc.x * S, L.lidHingeY - 0.16 * S, tc.z * S);
      tMesh.rotation.set(tc.rx + (rand() - 0.5) * 0.06, tc.ry, tc.rz + (rand() - 0.5) * 0.06);
      animGroup.add(tMesh);
      tGeo.dispose();
    }

    const boxW = 0.38 * S;
    const boxH = 0.34 * S;
    const boxD = 0.30 * S;
    const giftBoxGroup = makeOffsetGroup(animGroup, 'bag_gift_box_group', {
      rot: [0.06, -0.24, 0.11],
      pos: [-0.14 * S, L.lidHingeY - 0.08 * S, 0.02 * S]
    });
    const giftBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.018 * S, 2, 2.5));
    const giftBoxMesh = markNamedPart(makeMesh('bag_inner_gift_box', giftBoxGeo, matGiftBox));
    giftBoxGroup.add(giftBoxMesh);
    giftBoxGeo.dispose();

    const ribXGeo = makeRoundedBox(boxW + 0.016 * S, boxH + 0.016 * S, 0.054 * S, 0.005 * S, 1, 2.5);
    const ribZGeo = makeRoundedBox(0.054 * S, boxH + 0.016 * S, boxD + 0.016 * S, 0.005 * S, 1, 2.5);
    giftBoxGroup.add(makeMesh('bag_gift_ribbon_x', ribXGeo, matRibbon));
    giftBoxGroup.add(makeMesh('bag_gift_ribbon_z', ribZGeo, matRibbon));
    ribXGeo.dispose();
    ribZGeo.dispose();

    for (const sx of [-1, 1]) {
      const bowPts = [
        [0, boxH * 0.5 + 0.012 * S, 0],
        [sx * 0.075 * S, boxH * 0.5 + 0.095 * S, 0.022 * S],
        [sx * 0.105 * S, boxH * 0.5 + 0.042 * S, -0.018 * S],
        [0, boxH * 0.5 + 0.012 * S, 0]
      ];
      const bowGeo = makeTaperedTube(bowPts, 0.018 * S, 12, 6, { profile: 'ribbon', aspect: 0.45, capEnds: true });
      giftBoxGroup.add(makeMesh(`bag_gift_bow_${sx > 0 ? 'l' : 'r'}`, bowGeo, matRibbon));
      bowGeo.dispose();
    }

    const tubeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rTube, 0], [L.rTube, 0.62 * S], [L.rTube * 0.92, 0.64 * S], [0, 0.64 * S]
    ], 14));
    const kraftTube = markNamedPart(makeMesh('bag_inner_poster_tube', tubeGeo, matPaper));
    kraftTube.position.set(0.24 * S, L.lidHingeY - 0.34 * S, -0.02 * S);
    kraftTube.rotation.set(0.08, 0.15, -0.22);
    animGroup.add(kraftTube);
    tubeGeo.dispose();

    const lanternGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    const innerLantern = markNamedPart(makeMesh('bag_inner_star_charm', lanternGeo, matCharmGlow, false));
    innerLantern.position.set(0.08 * S, L.lidHingeY + 0.08 * S, 0.08 * S);
    innerLantern.rotation.set(0.32, 0.65, 0.18);
    animGroup.add(innerLantern);
    lanternGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.flapThick + 0.012 * S, L.flapD * 0.46], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.handleSpan * 0.5, handleEyeletY, L.bagD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_paper_bag_body',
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