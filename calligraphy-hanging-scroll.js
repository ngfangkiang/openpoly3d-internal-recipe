// Asset: calligraphy_hanging_scroll | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted East Asian calligraphy hanging scroll with silk brocade framing, turned roller finials, wind strips, optional silk tassels & brass gallery picture light.

export const meta = {
  id: 'calligraphy_hanging_scroll',
  name: 'Calligraphy Hanging Scroll',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_art', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['calligraphy', 'scroll', 'east_asian', 'wall_art', 'gallery', 'signage', 'decor'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor plane for flush mounting against interior walls or alcoves',
    slot_1: 'Top finial charm or status VFX attachment point above the scroll stave'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_silk',
      options: ['imperial_silk', 'bamboo_zen', 'indigo_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scrollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    scrollHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.38,
      min: 1.05,
      max: 1.80,
      step: 0.05
    },
    hasTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGalleryLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Silk Scroll',
      values: { colorway: 'imperial_silk', accentColor: '', scrollWidth: 0.76, scrollHeight: 1.38, hasTassels: true, hasGalleryLight: true, nightMode: false }
    },
    compact_min: {
      label: 'Minimalist Bamboo Study',
      values: { colorway: 'bamboo_zen', accentColor: '', scrollWidth: 0.55, scrollHeight: 1.05, hasTassels: false, hasGalleryLight: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Indigo Hall Scroll',
      values: { colorway: 'indigo_gold', accentColor: '', scrollWidth: 1.05, scrollHeight: 1.80, hasTassels: true, hasGalleryLight: true, nightMode: false }
    },
    night_or_state: {
      label: 'Evening Gallery Showcase',
      values: { colorway: 'imperial_silk', accentColor: '#FF9E2C', scrollWidth: 0.80, scrollHeight: 1.45, hasTassels: true, hasGalleryLight: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Landscape Scroll',
      values: { colorway: 'bamboo_zen', accentColor: '#00E5FF', scrollWidth: 0.95, scrollHeight: 1.20, hasTassels: true, hasGalleryLight: false, nightMode: false }
    }
  },
  relatedAssets: [
    'wooden_calligraphy_brush_rack',
    'carved_inkstone_and_seal_set',
    'paper_lantern_wall_sconce',
    'lacquered_gallery_display_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_silk', 'bamboo_zen', 'indigo_gold'], 'imperial_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scrollWidth = clamp(options.scrollWidth, 0.55, 1.05, 0.76);
  const scrollHeight = clamp(options.scrollHeight, 1.05, 1.80, 1.38);
  const hasTassels = options.hasTassels !== undefined ? Boolean(options.hasTassels) : true;
  const hasGalleryLight = options.hasGalleryLight !== undefined ? Boolean(options.hasGalleryLight) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, scrollWidth, scrollHeight, hasTassels, hasGalleryLight, nightMode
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
    imperial_silk: {
      brocade: '#C69F63',
      silkTrim: '#A8323A',
      wood: '#5C3420',
      brass: '#D4A24C',
      finial: '#EFE3C8',
      backing: '#DDD0B5',
      glow: '#FF9E2C',
      paperBg: '#F4E8CF',
      ink: '#221E1A',
      mountain: '#8E8473',
      seal: '#C93B4B',
      borderLine: '#B5893C'
    },
    bamboo_zen: {
      brocade: '#889B7B',
      silkTrim: '#4F664A',
      wood: '#7A5434',
      brass: '#C99B4E',
      finial: '#6EA37B',
      backing: '#D8D3C2',
      glow: '#FFAE42',
      paperBg: '#F6F0DF',
      ink: '#1E2420',
      mountain: '#7B8A7E',
      seal: '#B8363E',
      borderLine: '#7C8A6D'
    },
    indigo_gold: {
      brocade: '#2E4360',
      silkTrim: '#B8893A',
      wood: '#3E2A20',
      brass: '#E2B456',
      finial: '#D8DCE3',
      backing: '#C9C4B8',
      glow: '#FFB84D',
      paperBg: '#EFE5CE',
      ink: '#1A1E29',
      mountain: '#6B7B94',
      seal: '#C83B45',
      borderLine: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_silk;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = clamp((scrollWidth / 0.76 + scrollHeight / 1.38) * 0.5, 0.78, 1.32, 1.0);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);
  const borderSide = clamp(scrollWidth * 0.11, 0.058, 0.115, 0.082);
  const borderTop = clamp(scrollHeight * 0.15, 0.14, 0.28, 0.20);
  const borderBot = clamp(scrollHeight * 0.11, 0.11, 0.21, 0.15);
  const artW = scrollWidth - borderSide * 2 - 0.016 * S;
  const artH = scrollHeight - borderTop - borderBot - 0.016 * S;
  const artCenterY = (borderBot - borderTop) * 0.5;
  const topY = scrollHeight * 0.5;
  const botY = -scrollHeight * 0.5;
  const topStaveH = 0.032 * S;
  const topStaveD = 0.030 * S;
  const rRoller = 0.024 * S;
  const rKnob = 0.029 * S;
  const rPeg = 0.015 * S;
  const rTassel = 0.018 * S;
  const pegY = topY + 0.165 * S;
  const eyeletX = scrollWidth * 0.34;
  const lampWallY = pegY + 0.115 * S;
  const brocadeZ = 0.032 * S;
  const artZ = 0.034 * S;

  const L = strictLayout({
    S, smooth, scrollW: scrollWidth, scrollH: scrollHeight,
    borderSide, borderTop, borderBot, artW, artH, artCenterY,
    topY, botY, topStaveH, topStaveD,
    rRoller, rKnob, rPeg, rTassel,
    pegY, eyeletX, lampWallY, brocadeZ, artZ,
    hasTassels, hasGalleryLight
  });

  const matBrocade = makeMat('mat_scroll_brocade', 'cloth_accent', {
    color: pal.brocade, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matSilkTrim = makeMat('mat_scroll_silk_trim', 'cloth_accent', {
    color: pal.silkTrim, roughness: 0.74, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matBacking = makeMat('mat_scroll_backing', 'primary_surface', {
    color: pal.backing, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFinial = makeMat('mat_scroll_finial', 'stone_mineral', {
    color: pal.finial, roughness: 0.16, metalness: 0.08
  });
  const matGlow = makeMat('mat_scroll_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_silk;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scroll_brocade) matByName.mat_scroll_brocade.color.set(p.brocade);
    if (matByName.mat_scroll_silk_trim) matByName.mat_scroll_silk_trim.color.set(p.silkTrim);
    if (matByName.mat_scroll_backing) matByName.mat_scroll_backing.color.set(p.backing);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
    if (matByName.mat_scroll_finial) matByName.mat_scroll_finial.color.set(p.finial);
    if (matByName.mat_scroll_glow) {
      matByName.mat_scroll_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scroll_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_scroll_glow, gHex, 1.45);
    }
  });

  // 1. Wall Mounting Plaque, Brass Peg & Cord System (flush at z = 0)
  const plaquePts = [
    [-0.068 * S, 0.032 * S], [-0.032 * S, 0.062 * S], [0.032 * S, 0.062 * S], [0.068 * S, 0.032 * S],
    [0.068 * S, -0.032 * S], [0.032 * S, -0.062 * S], [-0.032 * S, -0.062 * S], [-0.068 * S, -0.032 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const wallPlaque = markNamedPart(makeMesh('scroll_wall_plaque', plaqueGeo, matWood));
  wallPlaque.position.set(0, L.pegY, 0.011 * S);
  animGroup.add(wallPlaque);
  plaqueGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.006 * S], [0.028 * S, 0.012 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(16, 10)));
  const medallion = makeMesh('scroll_wall_medallion', medallionGeo, matBrass);
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, L.pegY, 0.018 * S);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPeg * 0.85, 0], [L.rPeg * 0.72, 0.016 * S], [L.rPeg * 0.68, 0.028 * S],
    [L.rPeg * 1.15, 0.034 * S], [L.rPeg * 1.05, 0.044 * S], [0, 0.048 * S]
  ], lodSeg(14, 8)));
  const wallPeg = markNamedPart(makeMesh('scroll_wall_peg', pegGeo, matBrass));
  wallPeg.rotation.x = Math.PI * 0.5;
  wallPeg.position.set(0, L.pegY, 0.016 * S);
  animGroup.add(wallPeg);
  pegGeo.dispose();

  const wallGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.012 * S, 0)));
  const wallGem = makeMesh('scroll_wall_gem', wallGemGeo, matGlow, false);
  wallGem.position.set(0, L.pegY, 0.064 * S);
  animGroup.add(wallGem);
  wallGemGeo.dispose();

  const cordPts = [
    [-L.eyeletX, L.topY + L.topStaveH * 0.72, 0.036 * S],
    [-L.eyeletX * 0.55, L.topY + (L.pegY - L.topY) * 0.52, 0.040 * S],
    [-0.012 * S, L.pegY + 0.008 * S, 0.042 * S],
    [0, L.pegY + 0.013 * S, 0.042 * S],
    [0.012 * S, L.pegY + 0.008 * S, 0.042 * S],
    [L.eyeletX * 0.55, L.topY + (L.pegY - L.topY) * 0.52, 0.040 * S],
    [L.eyeletX, L.topY + L.topStaveH * 0.72, 0.036 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, lodSeg(24, 14), lodSeg(8, 6), { capEnds: true });
  const hangCord = markNamedPart(makeMesh('scroll_hang_cord', cordGeo, matSilkTrim));
  animGroup.add(hangCord);
  cordGeo.dispose();

  const eyeletGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 8, 12);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const eyelet = makeMesh(`scroll_eyelet_${side}`, eyeletGeo, matBrass);
    eyelet.position.set(sx * L.eyeletX, L.topY + L.topStaveH * 0.72, 0.035 * S);
    animGroup.add(eyelet);
  }
  eyeletGeo.dispose();

  // 2. Scroll Backing Sheet, Rear Battens & Brocade Mounting Panel
  const backSheetGeo = makeRoundedBox(L.scrollW - 0.008 * S, L.scrollH - 0.008 * S, 0.008 * S, 0.002 * S, 1, L.smooth);
  const backSheet = markNamedPart(makeMesh('scroll_back_sheet', backSheetGeo, matBacking));
  backSheet.position.set(0, 0, 0.022 * S);
  animGroup.add(backSheet);
  backSheetGeo.dispose();

  const battenGeo = makeRoundedBox(L.scrollW * 0.86, 0.028 * S, 0.014 * S, 0.004 * S, 1, L.smooth);
  for (const [tag, by] of [['top', L.topY - 0.09 * S], ['bot', L.botY + 0.09 * S]]) {
    const batten = makeMesh(`scroll_rear_batten_${tag}`, battenGeo, matWood);
    batten.position.set(0, by, 0.012 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const brocadeGeo = makeRecessedPanel(
    L.scrollW, L.scrollH, 0.016 * S,
    Math.min(L.borderSide, 0.08 * S), 0.007 * S, 0.004 * S,
    { upAxis: '+z' }
  );
  const brocadePanel = markNamedPart(makeMesh('scroll_brocade_panel', brocadeGeo, matBrocade));
  brocadePanel.position.set(0, 0, L.brocadeZ);
  animGroup.add(brocadePanel);
  brocadeGeo.dispose();

  // 3. Calligraphy Artwork Plate, Silk Framing Fillets & 512px Procedural Ink Decal
  const artPlateGeo = makeRoundedBox(L.artW, L.artH, 0.006 * S, 0.002 * S, 1, L.smooth);
  const artPlate = markNamedPart(makeMesh('scroll_art_plate', artPlateGeo, matBacking));
  artPlate.position.set(0, L.artCenterY, L.artZ);
  animGroup.add(artPlate);
  artPlateGeo.dispose();

  const filletThick = 0.011 * S;
  const filletDepth = 0.008 * S;
  const filletHGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.artW + filletThick * 2, filletThick, filletDepth, 0.002 * S, 1, 2.8));
  const filletVGeo = bakeConvexEdgeHighlight(makeRoundedBox(filletThick, L.artH, filletDepth, 0.002 * S, 1, 2.8));
  for (const [tag, fy] of [['t', L.artCenterY + L.artH * 0.5 + filletThick * 0.45], ['b', L.artCenterY - L.artH * 0.5 - filletThick * 0.45]]) {
    const fMesh = makeMesh(`scroll_fillet_${tag}`, filletHGeo, matSilkTrim);
    fMesh.position.set(0, fy, 0.038 * S);
    animGroup.add(fMesh);
  }
  for (const [tag, fx] of [['l', L.artW * 0.5 + filletThick * 0.45], ['r', -L.artW * 0.5 - filletThick * 0.45]]) {
    const fMesh = makeMesh(`scroll_fillet_${tag}`, filletVGeo, matSilkTrim);
    fMesh.position.set(fx, L.artCenterY, 0.038 * S);
    animGroup.add(fMesh);
  }
  filletHGeo.dispose();
  filletVGeo.dispose();

  const matArtDecal = makeCanvasDecal('mat_scroll_calligraphy_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paperBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle handmade Xuan rice-paper fibers
    ctx2d.strokeStyle = 'rgba(130, 110, 82, 0.10)';
    ctx2d.lineWidth = 1.5;
    for (let i = 0; i < 42; i++) {
      const yPos = ((i * 19) % h);
      ctx2d.beginPath();
      ctx2d.moveTo(0, yPos);
      ctx2d.lineTo(w, yPos + ((i % 3) - 1) * 6);
      ctx2d.stroke();
    }

    // Double inner silk-thread frame
    ctx2d.strokeStyle = pal.borderLine;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Misty Shan-Shui ink-wash mountain range at lower third
    ctx2d.fillStyle = pal.mountain;
    ctx2d.globalAlpha = 0.28;
    ctx2d.beginPath();
    ctx2d.moveTo(26, h - 26);
    ctx2d.quadraticCurveTo(w * 0.25, h * 0.66, w * 0.48, h * 0.77);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.58, w - 26, h * 0.74);
    ctx2d.lineTo(w - 26, h - 26);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.globalAlpha = 0.18;
    ctx2d.beginPath();
    ctx2d.moveTo(26, h - 26);
    ctx2d.quadraticCurveTo(w * 0.36, h * 0.78, w * 0.65, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.85, h * 0.68, w - 26, h * 0.83);
    ctx2d.lineTo(w - 26, h - 26);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.globalAlpha = 1.0;

    // Expressive vertical Sumi-e calligraphy brush strokes (center column)
    ctx2d.strokeStyle = pal.ink;
    ctx2d.fillStyle = pal.ink;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    // Top glyph motif (harmony / balance strokes)
    ctx2d.lineWidth = 18;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.16);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.13, w * 0.66, h * 0.17);
    ctx2d.stroke();

    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.50, h * 0.12);
    ctx2d.quadraticCurveTo(w * 0.51, h * 0.24, w * 0.49, h * 0.35);
    ctx2d.stroke();

    ctx2d.lineWidth = 15;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.37, h * 0.26);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.23, w * 0.64, h * 0.25);
    ctx2d.quadraticCurveTo(w * 0.58, h * 0.33, w * 0.38, h * 0.35);
    ctx2d.stroke();

    // Middle flowing cursive glyph
    ctx2d.lineWidth = 20;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, h * 0.45);
    ctx2d.bezierCurveTo(w * 0.56, h * 0.40, w * 0.68, h * 0.48, w * 0.42, h * 0.56);
    ctx2d.bezierCurveTo(w * 0.32, h * 0.59, w * 0.62, h * 0.58, w * 0.65, h * 0.64);
    ctx2d.stroke();

    // Lower sweeping finishing stroke
    ctx2d.lineWidth = 17;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.49, h * 0.62);
    ctx2d.quadraticCurveTo(w * 0.48, h * 0.72, w * 0.52, h * 0.79);
    ctx2d.stroke();

    ctx2d.lineWidth = 13;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.33, h * 0.73);
    ctx2d.quadraticCurveTo(w * 0.50, h * 0.70, w * 0.68, h * 0.75);
    ctx2d.stroke();

    // Side inscription dots (colophon line on left)
    ctx2d.lineWidth = 5;
    for (let k = 0; k < 5; k++) {
      const cy = h * (0.48 + k * 0.055);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.16, cy);
      ctx2d.lineTo(w * 0.21, cy + 8);
      ctx2d.stroke();
    }

    // Vermilion red artist's chop seal (lower left)
    const sealX = w * 0.14;
    const sealY = h * 0.78;
    const sealS = 44;
    ctx2d.fillStyle = pal.seal;
    ctx2d.fillRect(sealX, sealY, sealS, sealS);
    ctx2d.strokeStyle = pal.paperBg;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(sealX + 5, sealY + 5, sealS - 10, sealS - 10);
    ctx2d.beginPath();
    ctx2d.moveTo(sealX + sealS * 0.5, sealY + 8);
    ctx2d.lineTo(sealX + sealS * 0.5, sealY + sealS - 8);
    ctx2d.moveTo(sealX + 10, sealY + sealS * 0.5);
    ctx2d.lineTo(sealX + sealS - 10, sealY + sealS * 0.5);
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.02, transparent: false });

  mountSurfaceDecal('scroll_calligraphy_art', artPlate, matArtDecal, [L.artW * 0.96, L.artH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear curator catalog label decal for Back 3/4 polish
  const matRearStamp = makeCanvasDecal('mat_scroll_rear_stamp', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE5CE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#3B2818';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE NO. 08', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.82, metalness: 0.0, transparent: false });

  mountSurfaceDecal('scroll_rear_stamp', backSheet, matRearStamp, [0.18 * S, 0.068 * S], {
    face: '-z',
    offsetUV: [0, -L.scrollH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Top Stave, Brass End-Caps & Traditional Wind Strips (Futai)
  const topStaveGeo = makeRoundedBox(L.scrollW + 0.044 * S, L.topStaveH, L.topStaveD, 0.007 * S, 2, L.smooth);
  const topStave = markNamedPart(makeMesh('scroll_top_stave', topStaveGeo, matWood));
  topStave.position.set(0, L.topY + L.topStaveH * 0.30, L.brocadeZ);
  animGroup.add(topStave);
  topStaveGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.017 * S, 0], [0.018 * S, 0.018 * S], [0.015 * S, 0.026 * S], [0, 0.028 * S]
  ], lodSeg(14, 8)));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`scroll_top_cap_${side}`, topCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.scrollW * 0.5 + 0.014 * S), L.topY + L.topStaveH * 0.30, L.brocadeZ);
    animGroup.add(cap);
  }
  topCapGeo.dispose();

  const windStripH = L.borderTop * 0.72;
  const windStripW = 0.036 * S;
  const windStripGeo = makeRoundedBox(windStripW, windStripH, 0.006 * S, 0.002 * S, 1, L.smooth, 0.92);
  const windWeightGeo = bakeConvexEdgeHighlight(makeRoundedBox(windStripW + 0.006 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wx = sx * L.scrollW * 0.24;
    const wy = L.topY - windStripH * 0.5 + 0.008 * S;
    const microTilt = (rand() - 0.5) * 0.04;
    const strip = makeMesh(`scroll_wind_strip_${side}`, windStripGeo, matSilkTrim);
    strip.position.set(wx, wy, 0.045 * S);
    strip.rotation.z = microTilt;
    animGroup.add(strip);

    const weight = makeMesh(`scroll_wind_weight_${side}`, windWeightGeo, matBrass);
    weight.position.set(wx + Math.sin(microTilt) * windStripH * 0.5, L.topY - windStripH + 0.005 * S, 0.046 * S);
    weight.rotation.z = microTilt;
    animGroup.add(weight);
  }
  windStripGeo.dispose();
  windWeightGeo.dispose();

  // 5. Bottom Weighted Roller, Brass Collars & Turned Jade/Ivory Finial Knobs
  const rollerHalfSpan = L.scrollW * 0.5 + 0.018 * S;
  const rollerGeo = makeLatheProfile([
    [0, -rollerHalfSpan],
    [L.rRoller, -rollerHalfSpan],
    [L.rRoller, rollerHalfSpan],
    [0, rollerHalfSpan]
  ], lodSeg(18, 12));
  const bottomRoller = markNamedPart(makeMesh('scroll_bottom_roller', rollerGeo, matWood));
  bottomRoller.rotation.z = -Math.PI * 0.5;
  bottomRoller.position.set(0, L.botY - 0.008 * S, L.brocadeZ + 0.004 * S);
  animGroup.add(bottomRoller);
  rollerGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller * 1.14, 0], [L.rRoller * 1.18, 0.012 * S], [L.rRoller * 1.10, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(16, 10)));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller * 0.96, 0], [L.rKnob, 0.014 * S], [L.rKnob * 0.94, 0.046 * S],
    [L.rKnob * 0.72, 0.062 * S], [L.rKnob * 0.40, 0.068 * S], [0, 0.070 * S]
  ], lodSeg(18, 10)));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`scroll_roller_collar_${side}`, collarGeo, matBrass);
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * (rollerHalfSpan - 0.008 * S), L.botY - 0.008 * S, L.brocadeZ + 0.004 * S);
    animGroup.add(collar);

    const knob = markNamedPart(makeMesh(`scroll_roller_knob_${side}`, knobGeo, matFinial));
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (rollerHalfSpan + 0.008 * S), L.botY - 0.008 * S, L.brocadeZ + 0.004 * S);
    animGroup.add(knob);
  }
  collarGeo.dispose();
  knobGeo.dispose();

  // 6. Optional Silk End Tassels (Structure Knob)
  if (L.hasTassels) {
    const beadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.013 * S, 0.010 * S], [0.010 * S, 0.020 * S], [0, 0.022 * S]
    ], lodSeg(12, 8)));
    const skirtGeo = makeLatheProfile([
      [0, 0], [L.rTassel * 0.45, 0], [L.rTassel * 0.85, -0.048 * S], [L.rTassel, -0.105 * S], [0, -0.108 * S]
    ], lodSeg(14, 8));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const tx = sx * (rollerHalfSpan + 0.056 * S);
      const ty = L.botY - 0.008 * S;
      const tz = L.brocadeZ + 0.004 * S;
      const swayX = (rand() - 0.5) * 0.010 * S;

      const tCordGeo = makeTaperedTube([
        [tx, ty, tz],
        [tx + swayX * 0.5, ty - 0.038 * S, tz],
        [tx + swayX, ty - 0.072 * S, tz]
      ], 0.0045 * S, 8, 6, { capEnds: true });
      const tCord = makeMesh(`scroll_tassel_cord_${side}`, tCordGeo, matSilkTrim);
      animGroup.add(tCord);
      tCordGeo.dispose();

      const bead = makeMesh(`scroll_tassel_bead_${side}`, beadGeo, matBrass);
      bead.position.set(tx + swayX, ty - 0.088 * S, tz);
      animGroup.add(bead);

      const skirt = markNamedPart(makeMesh(`scroll_tassel_skirt_${side}`, skirtGeo, matSilkTrim));
      skirt.position.set(tx + swayX, ty - 0.086 * S, tz);
      skirt.rotation.z = swayX * 1.4;
      animGroup.add(skirt);
    }
    beadGeo.dispose();
    skirtGeo.dispose();
  }

  // 7. Optional Overhead Brass Gallery Picture Light (Structure Knob)
  if (L.hasGalleryLight) {
    const lampW = Math.min(L.scrollW * 0.62, 0.46 * S);
    const armSpanX = lampW * 0.34;
    const lampMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW * 0.82, 0.046 * S, 0.022 * S, 0.006 * S, 2, 2.8));
    const lampMount = markNamedPart(makeMesh('scroll_lamp_mount', lampMountGeo, matBrass));
    lampMount.position.set(0, L.lampWallY, 0.011 * S);
    animGroup.add(lampMount);
    lampMountGeo.dispose();

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const armGeo = makeTaperedTube([
        [sx * armSpanX, L.lampWallY, 0.014 * S],
        [sx * armSpanX, L.lampWallY + 0.028 * S, 0.085 * S],
        [sx * armSpanX, L.lampWallY + 0.012 * S, 0.165 * S],
        [sx * armSpanX, L.lampWallY - 0.024 * S, 0.205 * S]
      ], 0.0075 * S, lodSeg(16, 10), lodSeg(8, 6), { capEnds: true });
      const arm = makeMesh(`scroll_lamp_arm_${side}`, armGeo, matBrass);
      animGroup.add(arm);
      armGeo.dispose();
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.032 * S, 0.044 * S, 0.008 * S, 2, 2.6));
    const lampHood = markNamedPart(makeMesh('scroll_lamp_hood', hoodGeo, matBrass));
    lampHood.position.set(0, L.lampWallY - 0.030 * S, 0.212 * S);
    lampHood.rotation.x = 0.42;
    animGroup.add(lampHood);
    hoodGeo.dispose();

    const diffGeo = makeRoundedBox(lampW * 0.86, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const lampDiffuser = markNamedPart(makeMesh('scroll_lamp_diffuser', diffGeo, matGlow, false));
    lampDiffuser.position.set(0, L.lampWallY - 0.044 * S, 0.205 * S);
    lampDiffuser.rotation.x = 0.42;
    animGroup.add(lampDiffuser);
    diffGeo.dispose();
  }

  // 8. Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('slot_1', animGroup, [0, L.pegY + 0.035 * S, 0.042 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_scroll_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}