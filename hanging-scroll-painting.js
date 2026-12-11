// Asset: hanging_scroll_painting | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional wall-mounted ink-wash hanging scroll with turned jade/rosewood rollers, silk brocade, and optional wind-strips & skinned tassels.

export const meta = {
  id: 'hanging_scroll_painting',
  name: 'Hanging Scroll Painting',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_art', 'customizable_colorway', 'night_accent_lighting'],
  sceneTags: ['scroll', 'painting', 'wall_art', 'ink_wash', 'east_asian', 'gallery', 'banner', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 14, fillRatio: 0.74 },
  socketDescriptions: {
    wall_mount: 'Rear wall-hook mounting anchor at the top brass escutcheon (+Z outward)',
    top_lamp_slot: 'Top-center stave mount for optional gallery light or hanging charm'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'celadon_silk',
      options: ['celadon_silk', 'imperial_gold', 'indigo_ink']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    scrollWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.48,
      max: 0.96,
      step: 0.04
    },
    hasTasselsAndWeights: {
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
      label: 'Celadon Silk Scroll',
      values: { colorway: 'celadon_silk', accentColor: '', scrollWidth: 0.68, hasTasselsAndWeights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Scroll',
      values: { colorway: 'indigo_ink', accentColor: '', scrollWidth: 0.48, hasTasselsAndWeights: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Imperial Scroll',
      values: { colorway: 'imperial_gold', accentColor: '', scrollWidth: 0.96, hasTasselsAndWeights: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Gallery Scroll',
      values: { colorway: 'indigo_ink', accentColor: '#00E5FF', scrollWidth: 0.72, hasTasselsAndWeights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Banner',
      values: { colorway: 'imperial_gold', accentColor: '#FF9E2C', scrollWidth: 0.88, hasTasselsAndWeights: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_picture_gallery_lamp',
    'calligraphy_brush_stand',
    'lacquered_scroll_storage_box',
    'folding_ink_landscape_screen'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['celadon_silk', 'imperial_gold', 'indigo_ink'], 'celadon_silk');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const scrollWidth = clamp(options.scrollWidth, 0.48, 0.96, 0.68);
  const hasTasselsAndWeights = options.hasTasselsAndWeights !== undefined ? Boolean(options.hasTasselsAndWeights) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, scrollWidth, hasTasselsAndWeights, nightMode, scale: scaleVal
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
    celadon_silk: {
      silk: '#8AA899',
      border: '#D6C4A1',
      paper: '#F1E6CE',
      backing: '#D8CCB4',
      wood: '#5C3824',
      brass: '#D4A24C',
      jade: '#4A8E73',
      tassel: '#C93B4B',
      glow: '#FF9E2C'
    },
    imperial_gold: {
      silk: '#B88F46',
      border: '#7A2E35',
      paper: '#F5ECD8',
      backing: '#DFD2B8',
      wood: '#3A2822',
      brass: '#E6B84C',
      jade: '#C9A44C',
      tassel: '#B82E3D',
      glow: '#FFCA3A'
    },
    indigo_ink: {
      silk: '#3D5472',
      border: '#9FB0C2',
      paper: '#ECE7DA',
      backing: '#C9C4B8',
      wood: '#45362C',
      brass: '#A8B5C4',
      jade: '#3B6E8C',
      tassel: '#D94A38',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.celadon_silk;
  const accentHex = resolveHex(accentColor, pal.tassel);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = scrollWidth * S;
  const bodyH = Math.max(1.08 * S, bodyW * 1.72);
  const backThick = 0.010 * S;
  const silkThick = 0.010 * S;
  const borderThick = 0.008 * S;
  const paperThick = 0.008 * S;
  const borderW = bodyW * 0.84;
  const borderH = bodyH * 0.68;
  const paperW = bodyW * 0.77;
  const paperH = bodyH * 0.61;
  const artCenterY = bodyH * 0.03;

  const topStaveW = bodyW + 0.044 * S;
  const topStaveH = 0.028 * S;
  const topStaveD = 0.028 * S;
  const topStaveY = bodyH * 0.5 + topStaveH * 0.35;
  const hookY = topStaveY + 0.19 * S;

  const rRoller = 0.024 * S;
  const rollerLen = bodyW + 0.072 * S;
  const rollerY = -bodyH * 0.5 - rRoller * 0.35;
  const rFinial = 0.029 * S;
  const finialLen = 0.064 * S;
  const backZ = 0.016 * S;
  const silkZ = backZ + backThick * 0.5 + silkThick * 0.5;
  const borderZ = silkZ + silkThick * 0.5 + borderThick * 0.5;
  const paperZ = borderZ + borderThick * 0.5 + paperThick * 0.5;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, bodyH, backThick, silkThick, borderThick, paperThick,
    borderW, borderH, paperW, paperH, artCenterY,
    topStaveW, topStaveH, topStaveD, topStaveY, hookY,
    rRoller, rollerLen, rollerY, rFinial, finialLen,
    backZ, silkZ, borderZ, paperZ, smoothK, hasTasselsAndWeights
  });

  const matSilk = makeMat('mat_scroll_silk', 'cloth_accent', {
    color: pal.silk, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBorder = makeMat('mat_scroll_border', 'secondary_trim', {
    color: pal.border, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_scroll_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matBacking = makeMat('mat_scroll_backing', 'primary_surface', {
    color: pal.backing, roughness: 0.88, metalness: 0.01, microTexture: true, microKind: 'cloth'
  });
  const matWood = makeMat('mat_scroll_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.64, metalness: 0.03
  });
  const matBrass = makeMat('mat_scroll_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matJade = makeMat('mat_scroll_jade', 'stone_mineral', {
    color: pal.jade, roughness: 0.16, metalness: 0.08
  });
  const matTassel = makeMat('mat_scroll_tassel', 'cloth_accent', {
    color: accentHex, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_scroll_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.celadon_silk;
    const tHex = rHex(applied.accentColor, p.tassel);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scroll_silk) matByName.mat_scroll_silk.color.set(p.silk);
    if (matByName.mat_scroll_border) matByName.mat_scroll_border.color.set(p.border);
    if (matByName.mat_scroll_paper) matByName.mat_scroll_paper.color.set(p.paper);
    if (matByName.mat_scroll_backing) matByName.mat_scroll_backing.color.set(p.backing);
    if (matByName.mat_scroll_wood) matByName.mat_scroll_wood.color.set(p.wood);
    if (matByName.mat_scroll_brass) matByName.mat_scroll_brass.color.set(p.brass);
    if (matByName.mat_scroll_jade) matByName.mat_scroll_jade.color.set(p.jade);
    if (matByName.mat_scroll_tassel) matByName.mat_scroll_tassel.color.set(tHex);
    if (matByName.mat_scroll_glow) {
      matByName.mat_scroll_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scroll_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_scroll_glow, gHex, 1.35);
    }
  });

  // 1. Rear Wall Hook Escutcheon & Hanging Cord
  const escutcheonPts = [
    [0, 0.044 * S], [0.026 * S, 0.032 * S], [0.038 * S, 0.008 * S],
    [0.028 * S, -0.024 * S], [0, -0.040 * S], [-0.028 * S, -0.024 * S],
    [-0.038 * S, 0.008 * S], [-0.026 * S, 0.032 * S]
  ];
  const hookPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(escutcheonPts, 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const hookPlate = markNamedPart(makeMesh('wall_hook_plate', hookPlateGeo, matBrass));
  hookPlate.position.set(0, L.hookY, 0.005 * S);
  animGroup.add(hookPlate);
  hookPlateGeo.dispose();

  const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.010 * S, 0.010 * S], [0.007 * S, 0.016 * S],
    [0.007 * S, 0.030 * S], [0.013 * S, 0.036 * S], [0.011 * S, 0.044 * S], [0, 0.046 * S]
  ], lodSeg(14, 10)));
  const hookPeg = markNamedPart(makeMesh('wall_hook_peg', pegGeo, matBrass));
  hookPeg.rotation.x = Math.PI * 0.5;
  hookPeg.position.set(0, L.hookY, 0.006 * S);
  animGroup.add(hookPeg);
  pegGeo.dispose();

  const hookCapGeo = makeSmoothBlob(0.010 * S, { wSeg: 10, hSeg: 8, amp: 0.03, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65, seed: 11 });
  const hookCap = makeMesh('wall_hook_cap', hookCapGeo, matJade);
  hookCap.position.set(0, L.hookY, 0.050 * S);
  animGroup.add(hookCap);
  hookCapGeo.dispose();

  const ringOffsetX = L.bodyW * 0.34;
  const cordPts = [
    [-ringOffsetX, L.topStaveY + L.topStaveH * 0.62, L.silkZ + 0.004 * S],
    [-ringOffsetX * 0.56, L.topStaveY + (L.hookY - L.topStaveY) * 0.52, 0.026 * S],
    [-0.016 * S, L.hookY + 0.004 * S, 0.026 * S],
    [0, L.hookY + 0.011 * S, 0.027 * S],
    [0.016 * S, L.hookY + 0.004 * S, 0.026 * S],
    [ringOffsetX * 0.56, L.topStaveY + (L.hookY - L.topStaveY) * 0.52, 0.026 * S],
    [ringOffsetX, L.topStaveY + L.topStaveH * 0.62, L.silkZ + 0.004 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, lodSeg(26, 16), lodSeg(8, 6), { profile: 'round', capEnds: true });
  const hangingCord = markNamedPart(makeMesh('hanging_cord', cordGeo, matTassel));
  animGroup.add(hangingCord);
  cordGeo.dispose();

  const knotGeo = makeSmoothBlob(0.012 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.15, scaleY: 0.9, scaleZ: 0.9, seed: 21 });
  const cordKnot = makeMesh('hanging_cord_knot', knotGeo, matTassel);
  cordKnot.position.set(0, L.hookY - 0.014 * S, 0.028 * S);
  animGroup.add(cordKnot);
  knotGeo.dispose();

  // 2. Top Wooden Stave, Brass End-Caps, Eyelet Rings & Subtle Gallery Light Accent
  const topStaveGeo = makeRoundedBox(L.topStaveW, L.topStaveH, L.topStaveD, 0.008 * S, 2, L.smoothK);
  const topStave = markNamedPart(makeMesh('top_stave', topStaveGeo, matWood));
  topStave.position.set(0, L.topStaveY, L.silkZ + 0.004 * S);
  animGroup.add(topStave);
  topStaveGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.013 * S, 0.024 * S], [0, 0.026 * S]
  ], lodSeg(14, 10)));
  const topRingGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 8, 14);
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`top_cap_${side}`, topCapGeo, matBrass);
    cap.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sx * (L.topStaveW * 0.5 - 0.004 * S), L.topStaveY, L.silkZ + 0.004 * S);
    animGroup.add(cap);

    const ring = makeMesh(`top_ring_${side}`, topRingGeo, matBrass);
    ring.position.set(sx * ringOffsetX, L.topStaveY + L.topStaveH * 0.55, L.silkZ + 0.004 * S);
    animGroup.add(ring);
  }
  topCapGeo.dispose();
  topRingGeo.dispose();

  const sconceW = Math.min(0.24 * S, L.bodyW * 0.34);
  const sconceHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(sconceW, 0.016 * S, 0.036 * S, 0.005 * S, 2, 2.4));
  const sconceHood = markNamedPart(makeMesh('top_sconce_hood', sconceHoodGeo, matBrass));
  sconceHood.position.set(0, L.topStaveY + L.topStaveH * 0.52, L.silkZ + 0.022 * S);
  animGroup.add(sconceHood);
  sconceHoodGeo.dispose();

  const sconceLensGeo = makeRoundedBox(sconceW * 0.84, 0.007 * S, 0.016 * S, 0.002 * S, 1, 2.4);
  const sconceLens = makeMesh('top_sconce_lens', sconceLensGeo, matGlow, false);
  sconceLens.position.set(0, L.topStaveY + L.topStaveH * 0.28, L.silkZ + 0.026 * S);
  animGroup.add(sconceLens);
  sconceLensGeo.dispose();

  // 3. Multi-Layer Scroll Backing, Silk Brocade, Inner Border & Painted Xuan Paper
  const backingGeo = makeRoundedBox(L.bodyW * 0.992, L.bodyH, L.backThick, 0.003 * S, 1, 2.4);
  const backingMesh = markNamedPart(makeMesh('scroll_backing', backingGeo, matBacking));
  backingMesh.position.set(0, 0, L.backZ);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const battenGeo = makeRoundedBox(L.bodyW * 0.92, 0.018 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  for (const [bName, by] of [['back_batten_top', L.bodyH * 0.36], ['back_batten_bot', -L.bodyH * 0.36]]) {
    const batten = makeMesh(bName, battenGeo, matWood);
    batten.position.set(0, by, L.backZ - L.backThick * 0.5 - 0.003 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const matBackStamp = makeCanvasDecal('mat_scroll_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E2A2B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#9E2A2B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCHIVE', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = '18px serif';
    ctx2d.fillText('STUDIO SEAL', w * 0.5, h * 0.68, w - 36);
  }, { width: 128, height: 128, roughness: 0.82, metalness: 0.02 });
  mountSurfaceDecal('back_stamp_decal', backingMesh, matBackStamp, [0.095 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.24, -L.bodyH * 0.20],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const brocadeGeo = makeRoundedBox(L.bodyW, L.bodyH, L.silkThick, 0.004 * S, 2, L.smoothK);
  const brocadeMesh = markNamedPart(makeMesh('scroll_brocade', brocadeGeo, matSilk));
  brocadeMesh.position.set(0, 0, L.silkZ);
  animGroup.add(brocadeMesh);
  brocadeGeo.dispose();

  const borderGeo = makeRoundedBox(L.borderW, L.borderH, L.borderThick, 0.003 * S, 2, L.smoothK);
  const borderMesh = markNamedPart(makeMesh('scroll_inner_border', borderGeo, matBorder));
  borderMesh.position.set(0, L.artCenterY, L.borderZ);
  animGroup.add(borderMesh);
  borderGeo.dispose();

  const paperGeo = makeRoundedBox(L.paperW, L.paperH, L.paperThick, 0.0025 * S, 1, 2.4);
  const paperMesh = markNamedPart(makeMesh('scroll_canvas_panel', paperGeo, matPaper));
  paperMesh.position.set(0, L.artCenterY, L.paperZ);
  animGroup.add(paperMesh);
  paperGeo.dispose();

  const trimBarGeo = makeRoundedBox(L.borderW + 0.016 * S, 0.014 * S, 0.007 * S, 0.0025 * S, 1, 2.5);
  for (const [tName, ty] of [
    ['scroll_trim_top', L.artCenterY + L.borderH * 0.5 + 0.004 * S],
    ['scroll_trim_bot', L.artCenterY - L.borderH * 0.5 - 0.004 * S]
  ]) {
    const tBar = makeMesh(tName, trimBarGeo, matBrass);
    tBar.position.set(0, ty, L.borderZ + L.borderThick * 0.45);
    animGroup.add(tBar);
  }
  trimBarGeo.dispose();

  // 4. High-Resolution 512px Shan-Shui Ink-Wash Landscape Canvas Decal
  const matPaintingDecal = makeCanvasDecal('mat_scroll_artwork_decal', (ctx2d, w, h) => {
    const bgGrad = ctx2d.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#F4EAD2');
    bgGrad.addColorStop(0.55, '#ECE0C4');
    bgGrad.addColorStop(1, '#E2D2B0');
    ctx2d.fillStyle = bgGrad;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle rice-paper texture fibers
    ctx2d.strokeStyle = 'rgba(130, 108, 78, 0.08)';
    ctx2d.lineWidth = 1;
    for (let y = 12; y < h; y += 14) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y + ((y % 28) - 14) * 0.15);
      ctx2d.stroke();
    }

    // Rising vermilion sun disc
    ctx2d.fillStyle = '#C9443A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.68, h * 0.22, w * 0.085, 0, Math.PI * 2);
    ctx2d.fill();

    // Distant misty mountain range
    ctx2d.fillStyle = 'rgba(72, 86, 94, 0.34)';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.56);
    ctx2d.quadraticCurveTo(w * 0.18, h * 0.28, w * 0.36, h * 0.44);
    ctx2d.quadraticCurveTo(w * 0.56, h * 0.20, w * 0.78, h * 0.46);
    ctx2d.quadraticCurveTo(w * 0.90, h * 0.36, w, h * 0.48);
    ctx2d.lineTo(w, h * 0.66);
    ctx2d.lineTo(0, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();

    // Midground ink-wash craggy peaks
    const midGrad = ctx2d.createLinearGradient(0, h * 0.34, 0, h * 0.72);
    midGrad.addColorStop(0, 'rgba(34, 42, 48, 0.86)');
    midGrad.addColorStop(0.65, 'rgba(54, 66, 74, 0.52)');
    midGrad.addColorStop(1, 'rgba(236, 224, 196, 0.05)');
    ctx2d.fillStyle = midGrad;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.68);
    ctx2d.lineTo(w * 0.14, h * 0.44);
    ctx2d.lineTo(w * 0.28, h * 0.54);
    ctx2d.lineTo(w * 0.46, h * 0.33);
    ctx2d.lineTo(w * 0.63, h * 0.58);
    ctx2d.lineTo(w * 0.82, h * 0.42);
    ctx2d.lineTo(w, h * 0.64);
    ctx2d.lineTo(w, h * 0.74);
    ctx2d.lineTo(0, h * 0.74);
    ctx2d.closePath();
    ctx2d.fill();

    // Soft mist ribbon separating peaks from river
    const mistGrad = ctx2d.createLinearGradient(0, h * 0.58, 0, h * 0.74);
    mistGrad.addColorStop(0, 'rgba(244, 234, 210, 0.0)');
    mistGrad.addColorStop(0.5, 'rgba(244, 234, 210, 0.72)');
    mistGrad.addColorStop(1, 'rgba(244, 234, 210, 0.0)');
    ctx2d.fillStyle = mistGrad;
    ctx2d.fillRect(0, h * 0.58, w, h * 0.16);

    // Calm river water ripples
    ctx2d.strokeStyle = 'rgba(52, 68, 76, 0.26)';
    ctx2d.lineWidth = 2.5;
    for (let i = 0; i < 6; i++) {
      const ry = h * (0.72 + i * 0.042);
      const rx = w * (0.28 + (i % 3) * 0.10);
      ctx2d.beginPath();
      ctx2d.moveTo(rx, ry);
      ctx2d.lineTo(rx + w * (0.26 - i * 0.02), ry);
      ctx2d.stroke();
    }

    // Minimalist sampan boat silhouette
    ctx2d.fillStyle = '#252B30';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, h * 0.77);
    ctx2d.quadraticCurveTo(w * 0.60, h * 0.81, w * 0.69, h * 0.765);
    ctx2d.lineTo(w * 0.66, h * 0.785);
    ctx2d.lineTo(w * 0.55, h * 0.785);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillRect(w * 0.59, h * 0.745, w * 0.045, h * 0.022);

    // Foreground rocky outcrop & sweeping ink pine branch
    ctx2d.fillStyle = '#242A2E';
    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    ctx2d.lineTo(0, h * 0.74);
    ctx2d.quadraticCurveTo(w * 0.18, h * 0.73, w * 0.34, h * 0.86);
    ctx2d.quadraticCurveTo(w * 0.42, h * 0.92, w * 0.46, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#1E2326';
    ctx2d.lineWidth = 8;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.08, h * 0.78);
    ctx2d.quadraticCurveTo(w * 0.15, h * 0.64, w * 0.34, h * 0.58);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.18, h * 0.67);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.66, w * 0.42, h * 0.62);
    ctx2d.stroke();

    // Pine needle fans & crimson blossom accents
    for (const [bx, by, br] of [[0.24, 0.61, 0.045], [0.34, 0.57, 0.052], [0.42, 0.61, 0.040], [0.16, 0.65, 0.038]]) {
      ctx2d.fillStyle = 'rgba(36, 62, 48, 0.82)';
      ctx2d.beginPath();
      ctx2d.ellipse(w * bx, h * by, w * br, h * br * 0.45, -0.15, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#D1493E';
      ctx2d.beginPath();
      ctx2d.arc(w * (bx + 0.015), h * (by - 0.01), w * 0.011, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Calligraphy inscription & vermilion square artist chop
    ctx2d.fillStyle = '#2B2F33';
    ctx2d.font = 'italic 22px serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MISTY PEAKS', w * 0.10, h * 0.14, w * 0.42);
    ctx2d.fillStyle = '#B82E2E';
    ctx2d.fillRect(w * 0.10, h * 0.165, w * 0.058, w * 0.058);
    ctx2d.strokeStyle = '#F4EAD2';
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(w * 0.106, h * 0.171, w * 0.046, w * 0.046);
  }, { width: 512, height: 512, roughness: 0.82, metalness: 0.01, transparent: false });

  mountSurfaceDecal('painting_artwork_decal', paperMesh, matPaintingDecal, [L.paperW * 0.94, L.paperH * 0.95], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 5. Weighted Bottom Roller, Brass Ferrules & Turned Jade Finials
  const rollerGeo = makeLatheProfile([
    [0, -L.rollerLen * 0.5],
    [L.rRoller, -L.rollerLen * 0.5],
    [L.rRoller, L.rollerLen * 0.5],
    [0, L.rollerLen * 0.5]
  ], lodSeg(18, 12));
  const bottomRoller = markNamedPart(makeMesh('bottom_roller', rollerGeo, matWood));
  bottomRoller.rotation.z = -Math.PI * 0.5;
  bottomRoller.position.set(0, L.rollerY, L.silkZ + 0.008 * S);
  animGroup.add(bottomRoller);
  rollerGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rRoller + 0.004 * S, 0], [L.rRoller + 0.005 * S, 0.016 * S],
    [L.rRoller + 0.002 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(16, 10)));
  const finialGeo = makeLatheProfile([
    [0, 0], [L.rRoller * 0.92, 0], [L.rFinial, L.finialLen * 0.36],
    [L.rFinial * 0.88, L.finialLen * 0.72], [L.rFinial * 0.45, L.finialLen * 0.94], [0, L.finialLen]
  ], lodSeg(16, 12));
  const finialRingGeo = new THREE.TorusGeometry(L.rFinial * 0.96, 0.0036 * S, 8, 16);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`roller_collar_${side}`, collarGeo, matBrass);
    collar.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    collar.position.set(sx * (L.rollerLen * 0.5 - 0.006 * S), L.rollerY, L.silkZ + 0.008 * S);
    animGroup.add(collar);

    const finial = markNamedPart(makeMesh(`roller_finial_${side}`, finialGeo, matJade));
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(sx * (L.rollerLen * 0.5 + 0.012 * S), L.rollerY, L.silkZ + 0.008 * S);
    animGroup.add(finial);

    const ring = makeMesh(`finial_ring_${side}`, finialRingGeo, matGlow, false);
    ring.rotation.y = Math.PI * 0.5;
    ring.position.set(sx * (L.rollerLen * 0.5 + 0.012 * S + L.finialLen * 0.38), L.rollerY, L.silkZ + 0.008 * S);
    animGroup.add(ring);
  }
  collarGeo.dispose();
  finialGeo.dispose();
  finialRingGeo.dispose();

  // 6. Optional Traditional Wind-Strips (Futai) & Skinned Hanging Tassels
  if (L.hasTasselsAndWeights) {
    const stripW = 0.036 * S;
    const stripH = L.bodyH * 0.24;
    const stripGeo = makeRoundedBox(stripW, stripH, 0.005 * S, 0.002 * S, 1, 2.3);
    const weightGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripW * 1.12, 0.014 * S, 0.009 * S, 0.003 * S, 1, 2.6));
    const beadGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 0.85, scaleZ: 1.0, seed: 33 });
    const bellGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.012 * S, 0.014 * S], [0.008 * S, 0.024 * S], [0, 0.026 * S]
    ], lodSeg(12, 8)));

    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const stripX = sx * L.bodyW * 0.24;
      const stripY = L.topStaveY - L.topStaveH * 0.25 - stripH * 0.5;
      const strip = markNamedPart(makeMesh(`wind_strip_${side}`, stripGeo, matBorder));
      strip.position.set(stripX, stripY, L.paperZ + L.paperThick * 0.5 + 0.008 * S);
      animGroup.add(strip);

      const weight = makeMesh(`wind_weight_${side}`, weightGeo, matBrass);
      weight.position.set(stripX, stripY - stripH * 0.5 - 0.003 * S, L.paperZ + L.paperThick * 0.5 + 0.009 * S);
      animGroup.add(weight);

      const tasselX = sx * (L.rollerLen * 0.5 + 0.012 * S + L.finialLen * 0.54);
      const tasselTopY = L.rollerY - L.rFinial * 0.72;
      const tasselZ = L.silkZ + 0.008 * S;

      const bead = makeMesh(`tassel_bead_${side}`, beadGeo, matJade);
      bead.position.set(tasselX, tasselTopY - 0.018 * S, tasselZ);
      animGroup.add(bead);

      const bell = makeMesh(`tassel_cap_${side}`, bellGeo, matBrass);
      bell.position.set(tasselX, tasselTopY - 0.048 * S, tasselZ);
      animGroup.add(bell);

      const tasselPts = [
        [tasselX, tasselTopY, tasselZ],
        [tasselX, tasselTopY - 0.046 * S, tasselZ],
        [tasselX + sx * 0.004 * S, tasselTopY - 0.115 * S, tasselZ + 0.003 * S],
        [tasselX + sx * 0.006 * S, tasselTopY - 0.185 * S, tasselZ + 0.005 * S]
      ];
      const tasselRadii = [0.004 * S, 0.011 * S, 0.017 * S, 0.021 * S];
      makeSkinnedTube(`tassel_skirt_${side}`, tasselPts, tasselRadii, matTassel, {
        boneCount: 3,
        bonePrefix: `tassel_${side}`,
        parent: animGroup,
        pinRoot: true,
        tubularSeg: lodSeg(14, 10),
        radialSeg: lodSeg(10, 8),
        profile: 'round'
      });
    }
    stripGeo.dispose();
    weightGeo.dispose();
    beadGeo.dispose();
    bellGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.hookY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_lamp_slot', animGroup, [0, L.topStaveY + L.topStaveH * 0.65, L.silkZ + 0.016 * S], [0, 0, 0], {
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