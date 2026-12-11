// Asset: bakery_price_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// A-frame chalkboard bakery sidewalk menu sign with 3D croissant crest, chalk ledge, optional striped awning & warm cafe lantern.

export const meta = {
  id: 'bakery_price_sign',
  name: 'Bakery Price Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'illuminated_night', 'customizable_colorway'],
  sceneTags: ['bakery', 'cafe', 'sign', 'chalkboard', 'menu', 'street', 'food', 'shop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bakery sign crown for a small decorative topper or status icon',
    slot_1: 'Front wooden chalk ledge for placing small props or mini pastry samples'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_bistro',
      options: ['warm_bistro', 'paris_patisserie', 'rustic_sourdough']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasMiniAwning: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLantern: {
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
      label: 'Warm Bistro A-Frame',
      values: { colorway: 'warm_bistro', accentColor: '', boardWidth: 0.68, hasMiniAwning: true, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rustic Board',
      values: { colorway: 'rustic_sourdough', accentColor: '', boardWidth: 0.56, hasMiniAwning: false, hasLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Patisserie Sign',
      values: { colorway: 'paris_patisserie', accentColor: '', boardWidth: 0.88, hasMiniAwning: true, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Cafe Glow',
      values: { colorway: 'warm_bistro', accentColor: '#FF9E2C', boardWidth: 0.72, hasMiniAwning: true, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Patisserie Lamp Sign',
      values: { colorway: 'paris_patisserie', accentColor: '#FF6B8A', boardWidth: 0.76, hasMiniAwning: false, hasLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bakery_display_case',
    'wooden_bread_basket',
    'cafe_sidewalk_table',
    'hanging_bakery_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_bistro', 'paris_patisserie', 'rustic_sourdough'], 'warm_bistro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.56, 0.88, 0.68);
  const hasMiniAwning = options.hasMiniAwning !== undefined ? Boolean(options.hasMiniAwning) : true;
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasMiniAwning, hasLantern, nightMode, scale: scaleVal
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
    warm_bistro: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      slate: '#2A3038',
      awning: '#C9483B',
      cream: '#FFF5E1',
      brass: '#D4A24C',
      iron: '#3A414A',
      pastry: '#D98A3C',
      glow: '#FF9E2C'
    },
    paris_patisserie: {
      wood: '#E8DFD1',
      woodDark: '#BFA98E',
      slate: '#263238',
      awning: '#D96B84',
      cream: '#FFF9F0',
      brass: '#E2B659',
      iron: '#45505C',
      pastry: '#E09443',
      glow: '#FFB35C'
    },
    rustic_sourdough: {
      wood: '#7A502E',
      woodDark: '#4F321B',
      slate: '#2D2E32',
      awning: '#3B7A57',
      cream: '#F5E8CE',
      brass: '#C49240',
      iron: '#34383E',
      pastry: '#CC7A2E',
      glow: '#FFA63B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_bistro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const boardW = boardWidth * S;
  const boardH = 0.82 * S;
  const legExtH = 0.19 * S;
  const leafH = boardH + legExtH;
  const headerH = 0.19 * S;
  const frameThick = 0.044 * S;
  const stileW = 0.062 * S;
  const recessDepth = 0.018 * S;
  const innerW = boardW - stileW * 2;
  const innerH = boardH - stileW * 2;
  const leanRad = 0.215;
  const cosLean = Math.cos(leanRad);
  const sinLean = Math.sin(leanRad);
  const footCapH = 0.036 * S;
  const apexY = leafH * cosLean + footCapH * 0.45;
  const footZ = leafH * sinLean;
  const legX = boardW * 0.5 - stileW * 0.5;
  const stayDown = leafH * 0.72;
  const stayY = apexY - stayDown * cosLean;
  const stayZ = stayDown * sinLean;
  const rHinge = 0.014 * S;
  const rChalk = 0.008 * S;
  const rGlobe = 0.036 * S;

  const L = strictLayout({
    S, smooth, boardW, boardH, legExtH, leafH, headerH, frameThick, stileW,
    recessDepth, innerW, innerH, leanRad, cosLean, sinLean, footCapH, apexY,
    footZ, legX, stayDown, stayY, stayZ, rHinge, rChalk, rGlobe,
    hasMiniAwning, hasLantern
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matSlate = makeMat('mat_chalkboard_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.90, metalness: 0.01
  });
  const matAwning = makeMat('mat_awning_primary', 'cloth_accent', {
    color: pal.awning, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCream = makeMat('mat_awning_cream', 'cloth_accent', {
    color: pal.cream, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_iron_bracket', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPastry = makeMat('mat_pastry_glaze', 'primary_surface', {
    color: pal.pastry, roughness: 0.36, metalness: 0.04
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'secondary_trim', {
    color: '#F5F2EA', roughness: 0.92, metalness: 0.0
  });
  const matChalkPink = makeMat('mat_chalk_pink', 'secondary_trim', {
    color: '#F2A6A6', roughness: 0.92, metalness: 0.0
  });
  const matChalkGold = makeMat('mat_chalk_gold', 'secondary_trim', {
    color: '#F4D47C', roughness: 0.92, metalness: 0.0
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_bistro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chalkboard_slate) matByName.mat_chalkboard_slate.color.set(p.slate);
    if (matByName.mat_awning_primary) matByName.mat_awning_primary.color.set(p.awning);
    if (matByName.mat_awning_cream) matByName.mat_awning_cream.color.set(p.cream);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_iron_bracket) matByName.mat_iron_bracket.color.set(p.iron);
    if (matByName.mat_pastry_glaze) matByName.mat_pastry_glaze.color.set(p.pastry);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.60);
    }
  });

  const matFrontMenu = makeCanvasDecal('mat_bakery_front_menu', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFC8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(244, 212, 124, 0.65)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F7D98C';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.fillText('FRESH BAKERY', w * 0.5, 86, w - 80);

    ctx2d.strokeStyle = '#F7D98C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 106);
    ctx2d.lineTo(w - 64, 106);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6A756';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 138, 36, 15, 0, Math.PI, 0);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'italic 20px Georgia, serif';
    ctx2d.fillText('Artisan Daily Menu', w * 0.5, 174, w - 90);

    const items = [
      ['Butter Croissant', '$3.50'],
      ['Country Sourdough', '$6.00'],
      ['French Baguette', '$4.20'],
      ['Cinnamon Brioche', '$4.50'],
      ['Honey Berry Tart', '$5.50']
    ];
    ctx2d.font = 'bold 24px sans-serif';
    items.forEach(([label, price], idx) => {
      const yy = 228 + idx * 46;
      ctx2d.textAlign = 'left';
      ctx2d.fillStyle = '#F5F1E6';
      ctx2d.fillText(label, 50, yy, w * 0.58);
      ctx2d.textAlign = 'right';
      ctx2d.fillStyle = '#F7D98C';
      ctx2d.fillText(price, w - 50, yy, w * 0.25);
      ctx2d.strokeStyle = 'rgba(245, 241, 230, 0.22)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(50, yy + 12);
      ctx2d.lineTo(w - 50, yy + 12);
      ctx2d.stroke();
    });

    ctx2d.fillStyle = '#D96B52';
    ctx2d.fillRect(72, h - 78, w - 144, 38);
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('WARM FROM THE OVEN!', w * 0.5, h - 51, w - 160);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0 });

  const matRearMenu = makeCanvasDecal('mat_bakery_rear_menu', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8DFC8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#F7D98C';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.fillText('MORNING COMBO', w * 0.5, 96, w - 80);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('Coffee + Croissant', w * 0.5, 195, w - 80);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.fillText('$6.50', w * 0.5, 285, w - 80);

    ctx2d.strokeStyle = '#F7D98C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(86, 332);
    ctx2d.lineTo(w - 86, 332);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8DFC8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('OPEN 7:00 - 19:00', w * 0.5, 392, w - 80);
    ctx2d.fillStyle = '#A8D5BA';
    ctx2d.font = 'italic 22px Georgia, serif';
    ctx2d.fillText('Step inside for free samples', w * 0.5, 444, w - 80);
  }, { width: 512, height: 512, roughness: 0.88, metalness: 0.0 });

  const matOpenPlaqueDecal = makeCanvasDecal('mat_open_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B2F1A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.textAlign = 'center';
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.64, w - 36);
  }, { width: 256, height: 128, roughness: 0.68, metalness: 0.05 });

  // Ground-flush brass foot ferrules (zero floor lift)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW * 1.18, L.footCapH, L.frameThick * 1.45, 0.008 * S, 2, L.smooth));
  for (const [sx, xTag] of [[-1, 'r'], [1, 'l']]) {
    for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
      const foot = makeMesh(`sign_foot_${xTag}_${zTag}`, footGeo, matBrass);
      foot.position.set(sx * L.legX, L.footCapH * 0.5, sz * L.footZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front A-frame leaf (tilted so bottom reaches +Z, face tilts slightly upward)
  const frontLeafGrp = makeGroup('front_leaf_group');
  frontLeafGrp.position.set(0, L.apexY, 0);
  frontLeafGrp.rotation.x = -L.leanRad;
  animGroup.add(frontLeafGrp);

  const frontFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameThick, L.stileW, L.recessDepth, 0.011 * S, { upAxis: '+z' });
  const frontFrame = markNamedPart(makeMesh('front_board_frame', frontFrameGeo, matWood));
  frontFrame.position.set(0, -L.boardH * 0.5, 0);
  frontLeafGrp.add(frontFrame);
  frontFrameGeo.dispose();

  const slateGeo = makeRoundedBox(L.innerW + 0.012 * S, L.innerH + 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  const frontSlate = markNamedPart(makeMesh('front_slate_board', slateGeo, matSlate));
  frontSlate.position.set(0, -L.boardH * 0.5, L.frameThick * 0.5 - L.recessDepth + 0.004 * S);
  frontLeafGrp.add(frontSlate);

  mountSurfaceDecal('front_menu_decal', frontSlate, matFrontMenu, [L.innerW * 0.94, L.innerH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: frontLeafGrp
  });

  // Front leg extensions below the chalkboard
  const legExtGeo = makeRoundedBox(L.stileW, L.legExtH + 0.03 * S, L.frameThick, 0.010 * S, 2, L.smooth);
  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const legF = makeMesh(`front_leg_${tag}`, legExtGeo, matWoodDark);
    legF.position.set(sx * L.legX, -(L.boardH + L.legExtH * 0.5 - 0.015 * S), 0);
    frontLeafGrp.add(legF);
  }

  // Front chalk & eraser ledge
  const ledgeW = L.boardW * 0.86;
  const ledgeH = 0.026 * S;
  const ledgeD = 0.068 * S;
  const ledgeGeo = makeRoundedBox(ledgeW, ledgeH, ledgeD, 0.006 * S, 2, L.smooth);
  const chalkLedge = markNamedPart(makeMesh('front_chalk_ledge', ledgeGeo, matWoodDark));
  chalkLedge.position.set(0, -L.boardH + 0.022 * S, L.frameThick * 0.5 + ledgeD * 0.42);
  frontLeafGrp.add(chalkLedge);
  ledgeGeo.dispose();

  const lipGeo = makeRoundedBox(ledgeW, 0.016 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const ledgeLip = makeMesh('chalk_ledge_lip', lipGeo, matWood);
  ledgeLip.position.set(0, -L.boardH + 0.036 * S, L.frameThick * 0.5 + ledgeD * 0.84);
  frontLeafGrp.add(ledgeLip);
  lipGeo.dispose();

  // Pastel chalk sticks & wooden eraser on the ledge
  const chalkGeo = new THREE.CylinderGeometry(L.rChalk, L.rChalk, 0.068 * S, 8);
  const chalkSpecs = [
    ['chalk_white', -ledgeW * 0.24, 0.12, matChalkWhite],
    ['chalk_pink', -ledgeW * 0.10, -0.08, matChalkPink],
    ['chalk_gold', 0.02 * S, 0.18, matChalkGold]
  ];
  for (const [cName, cx, yawJitter, cMat] of chalkSpecs) {
    const stick = makeMesh(cName, chalkGeo, cMat);
    stick.rotation.set(0, yawJitter + (rand() - 0.5) * 0.08, Math.PI * 0.5);
    stick.position.set(cx, -L.boardH + 0.022 * S + ledgeH * 0.5 + L.rChalk * 0.82, L.frameThick * 0.5 + ledgeD * 0.44);
    frontLeafGrp.add(stick);
  }
  chalkGeo.dispose();

  const eraserWoodGeo = makeRoundedBox(0.095 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.6);
  const eraserWood = makeMesh('chalk_eraser_wood', eraserWoodGeo, matWood);
  eraserWood.position.set(ledgeW * 0.26, -L.boardH + 0.022 * S + ledgeH * 0.5 + 0.019 * S, L.frameThick * 0.5 + ledgeD * 0.42);
  eraserWood.rotation.y = -0.09;
  frontLeafGrp.add(eraserWood);
  eraserWoodGeo.dispose();

  const eraserFeltGeo = makeRoundedBox(0.092 * S, 0.010 * S, 0.034 * S, 0.002 * S, 1, 2.5);
  const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matIron);
  eraserFelt.position.set(ledgeW * 0.26, -L.boardH + 0.022 * S + ledgeH * 0.5 + 0.005 * S, L.frameThick * 0.5 + ledgeD * 0.42);
  eraserFelt.rotation.y = -0.09;
  frontLeafGrp.add(eraserFelt);
  eraserFeltGeo.dispose();

  // Rear A-frame leaf (full back-side chalkboard for 4-view polish)
  const rearLeafGrp = makeGroup('rear_leaf_group');
  rearLeafGrp.position.set(0, L.apexY, 0);
  rearLeafGrp.rotation.x = L.leanRad;
  animGroup.add(rearLeafGrp);

  const rearFrameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameThick, L.stileW, L.recessDepth, 0.011 * S, { upAxis: '-z' });
  const rearFrame = markNamedPart(makeMesh('rear_board_frame', rearFrameGeo, matWood));
  rearFrame.position.set(0, -L.boardH * 0.5, 0);
  rearLeafGrp.add(rearFrame);
  rearFrameGeo.dispose();

  const rearSlate = markNamedPart(makeMesh('rear_slate_board', slateGeo, matSlate));
  rearSlate.position.set(0, -L.boardH * 0.5, -(L.frameThick * 0.5 - L.recessDepth + 0.004 * S));
  rearLeafGrp.add(rearSlate);
  slateGeo.dispose();

  mountSurfaceDecal('rear_menu_decal', rearSlate, matRearMenu, [L.innerW * 0.94, L.innerH * 0.94], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: rearLeafGrp
  });

  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const legB = makeMesh(`rear_leg_${tag}`, legExtGeo, matWoodDark);
    legB.position.set(sx * L.legX, -(L.boardH + L.legExtH * 0.5 - 0.015 * S), 0);
    rearLeafGrp.add(legB);
  }
  legExtGeo.dispose();

  const rearBraceGeo = makeRoundedBox(L.boardW - L.stileW * 1.4, 0.036 * S, 0.026 * S, 0.006 * S, 1, 2.6);
  const rearBrace = makeMesh('rear_lower_brace', rearBraceGeo, matWoodDark);
  rearBrace.position.set(0, -(L.boardH + L.legExtH * 0.42), 0);
  rearLeafGrp.add(rearBrace);
  rearBraceGeo.dispose();

  // Apex brass hinges & side folding stay struts
  const hingePinGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, L.boardW * 0.92, 10);
  const hingePin = markNamedPart(makeMesh('apex_hinge_pin', hingePinGeo, matBrass));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.apexY + 0.006 * S, 0);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.054 * S, 0.068 * S, 0.008 * S, 1, 2.8));
  const stayPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.052 * S, 0.034 * S, 0.004 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
    const hBrk = makeMesh(`apex_hinge_${tag}`, hingeBracketGeo, matBrass);
    hBrk.position.set(sx * (L.boardW * 0.34), L.apexY + 0.004 * S, 0);
    animGroup.add(hBrk);

    const sideX = sx * (L.boardW * 0.5 + 0.008 * S);
    makeStrutBetween(
      `side_stay_strut_${tag}`,
      [sideX, L.stayY, L.stayZ],
      [sideX, L.stayY, -L.stayZ],
      0.0085 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    for (const [sz, zTag] of [[1, 'f'], [-1, 'b']]) {
      const sPlate = makeMesh(`stay_plate_${tag}_${zTag}`, stayPlateGeo, matIron);
      sPlate.position.set(sx * (L.boardW * 0.5 + 0.004 * S), L.stayY, sz * L.stayZ);
      animGroup.add(sPlate);

      const sRivet = makeMesh(`stay_rivet_${tag}_${zTag}`, rivetGeo, matBrass);
      sRivet.position.set(sx * (L.boardW * 0.5 + 0.014 * S), L.stayY, sz * L.stayZ);
      animGroup.add(sRivet);
    }
  }
  hingeBracketGeo.dispose();
  stayPlateGeo.dispose();
  rivetGeo.dispose();

  // Arched wooden bakery crown header + 3D sculpted croissant medallion
  const crownHalfW = L.boardW * 0.44;
  const crownPts = [
    [-crownHalfW, 0],
    [crownHalfW, 0],
    [crownHalfW * 0.92, L.headerH * 0.46],
    [crownHalfW * 0.62, L.headerH * 0.82],
    [0, L.headerH],
    [-crownHalfW * 0.62, L.headerH * 0.82],
    [-crownHalfW * 0.92, L.headerH * 0.46]
  ];
  const crownGeo = makeBeveledExtrude(crownPts, 0.046 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const crownMesh = markNamedPart(makeMesh('header_crown', crownGeo, matWoodDark));
  crownMesh.position.set(0, L.apexY - 0.012 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const medallionGeo = new THREE.CylinderGeometry(L.headerH * 0.42, L.headerH * 0.42, 0.062 * S, 18);
  const medallion = markNamedPart(makeMesh('croissant_medallion', medallionGeo, matCream));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, L.apexY + L.headerH * 0.46, 0);
  animGroup.add(medallion);
  medallionGeo.dispose();

  const medalRimGeo = new THREE.TorusGeometry(L.headerH * 0.43, 0.010 * S, 8, 22);
  for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
    const rim = makeMesh(`medallion_rim_${tag}`, medalRimGeo, matBrass);
    rim.position.set(0, L.apexY + L.headerH * 0.46, sz * 0.030 * S);
    animGroup.add(rim);
  }
  medalRimGeo.dispose();

  // Sculpted 3D croissant emblem on both front and back of the header medallion
  const crPts = [
    [-0.062 * S, -0.022 * S, 0],
    [-0.038 * S, 0.012 * S, 0.004 * S],
    [0, 0.024 * S, 0.008 * S],
    [0.038 * S, 0.012 * S, 0.004 * S],
    [0.062 * S, -0.022 * S, 0]
  ];
  const croissantGeo = makeTaperedTube(crPts, [0.009 * S, 0.020 * S, 0.027 * S, 0.020 * S, 0.009 * S], 14, 10, {
    capEnds: true
  });
  for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
    const cr = makeMesh(`croissant_emblem_${tag}`, croissantGeo, matPastry);
    cr.position.set(0, L.apexY + L.headerH * 0.44, sz * 0.038 * S);
    if (sz < 0) cr.rotation.y = Math.PI;
    animGroup.add(cr);
  }
  croissantGeo.dispose();

  // Asymmetric focal accent: forged iron scroll arm + swinging hanging "OPEN" plaque on +X side
  const bracketY = L.apexY - 0.14 * S;
  const bracketBaseX = L.boardW * 0.5;
  const bracketArmLen = 0.22 * S;
  const scrollPts = [
    [bracketBaseX - 0.015 * S, bracketY, 0],
    [bracketBaseX + bracketArmLen * 0.48, bracketY + 0.014 * S, 0],
    [bracketBaseX + bracketArmLen, bracketY, 0],
    [bracketBaseX + bracketArmLen + 0.025 * S, bracketY + 0.024 * S, 0]
  ];
  const scrollArmGeo = makeTaperedTube(scrollPts, [0.011 * S, 0.009 * S, 0.008 * S, 0.005 * S], 12, 8, { capEnds: true });
  const scrollArm = markNamedPart(makeMesh('side_scroll_bracket', scrollArmGeo, matIron));
  animGroup.add(scrollArm);
  scrollArmGeo.dispose();

  makeStrutBetween(
    'side_scroll_brace',
    [bracketBaseX - 0.010 * S, bracketY - 0.11 * S, 0],
    [bracketBaseX + bracketArmLen * 0.56, bracketY + 0.008 * S, 0],
    0.007 * S,
    matIron,
    { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );

  const plaquePivot = markNamedPart(mountPivotAtLocal('plaque_pivot', animGroup, [bracketBaseX + bracketArmLen * 0.58, bracketY - 0.006 * S, 0], {
    role: 'hanging_sign',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z', 'x'],
    limitsDeg: { z: [-18, 18], x: [-12, 12] },
    idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
  }));

  const ringGeo = new THREE.TorusGeometry(0.013 * S, 0.0035 * S, 6, 12);
  for (const [rx, rTag] of [[-0.048 * S, 'l'], [0.048 * S, 'r']]) {
    const ring = makeMesh(`plaque_ring_${rTag}`, ringGeo, matBrass);
    ring.position.set(rx, -0.014 * S, 0);
    plaquePivot.add(ring);
  }
  ringGeo.dispose();

  const plaqueW = 0.165 * S;
  const plaqueH = 0.082 * S;
  const plaqueGeo = makeRoundedBox(plaqueW, plaqueH, 0.016 * S, 0.005 * S, 1, 2.6);
  const openPlaque = markNamedPart(makeMesh('hanging_open_plaque', plaqueGeo, matWoodDark));
  openPlaque.position.set(0, -0.014 * S - plaqueH * 0.5 - 0.008 * S, 0);
  plaquePivot.add(openPlaque);
  plaqueGeo.dispose();

  mountSurfaceDecal('open_plaque_front', openPlaque, matOpenPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: plaquePivot
  });
  mountSurfaceDecal('open_plaque_back', openPlaque, matOpenPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.84], {
    face: '-z', surfaceOffset: 0.0035 * S, parent: plaquePivot
  });

  // Optional Structure 1: Striped Bakery Mini Awning over the front chalkboard
  if (L.hasMiniAwning) {
    const awningW = L.boardW + 0.06 * S;
    const awningD = 0.22 * S;
    const stripeCount = 7;
    const stripeW = awningW / stripeCount;
    const awningBaseY = L.apexY - 0.020 * S;
    const awningSlopeRad = 0.42;

    const awningGrp = makeGroup('mini_awning_group');
    awningGrp.position.set(0, awningBaseY, 0.022 * S);
    animGroup.add(awningGrp);

    const stripeGeo = makeRoundedBox(stripeW - 0.003 * S, 0.024 * S, awningD, 0.005 * S, 1, 2.4);
    const scallopGeo = new THREE.CylinderGeometry(stripeW * 0.46, stripeW * 0.46, 0.016 * S, 10);

    for (let i = 0; i < stripeCount; i++) {
      const sxPos = -awningW * 0.5 + stripeW * (i + 0.5);
      const sMat = i % 2 === 0 ? matAwning : matCream;

      const sMesh = makeMesh(`awning_stripe_${i + 1}`, stripeGeo, sMat);
      sMesh.position.set(sxPos, -Math.sin(awningSlopeRad) * awningD * 0.5, Math.cos(awningSlopeRad) * awningD * 0.5);
      sMesh.rotation.x = awningSlopeRad;
      awningGrp.add(sMesh);

      const scMesh = makeMesh(`awning_scallop_${i + 1}`, scallopGeo, sMat);
      scMesh.rotation.x = Math.PI * 0.5;
      scMesh.position.set(sxPos, -Math.sin(awningSlopeRad) * awningD - 0.012 * S, Math.cos(awningSlopeRad) * awningD + 0.002 * S);
      awningGrp.add(scMesh);
    }
    stripeGeo.dispose();
    scallopGeo.dispose();

    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      makeStrutBetween(
        `awning_bracket_${tag}`,
        [sx * (L.boardW * 0.46), -0.14 * S, 0.012 * S],
        [sx * (L.boardW * 0.46), -Math.sin(awningSlopeRad) * awningD * 0.85, Math.cos(awningSlopeRad) * awningD * 0.85],
        0.0075 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 8, parent: awningGrp }
      );
    }
  }

  // Optional Structure 2: Warm Cafe Gooseneck Lantern illuminator
  if (L.hasLantern) {
    const lampBaseY = L.apexY + L.headerH * 0.72;
    const lampReachZ = L.hasMiniAwning ? 0.28 * S : 0.20 * S;
    const lampHeadY = lampBaseY + 0.09 * S;

    const armPts = [
      [0, lampBaseY, 0.012 * S],
      [0, lampBaseY + 0.11 * S, lampReachZ * 0.35],
      [0, lampHeadY + 0.05 * S, lampReachZ * 0.82],
      [0, lampHeadY, lampReachZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], 14, 8, { capEnds: true });
    const lampArm = markNamedPart(makeMesh('lantern_gooseneck_arm', armGeo, matBrass));
    animGroup.add(lampArm);
    armGeo.dispose();

    const shadeProfile = [
      [0, 0.036 * S],
      [0.022 * S, 0.036 * S],
      [0.034 * S, 0.018 * S],
      [0.072 * S, -0.018 * S],
      [0.078 * S, -0.024 * S],
      [0.068 * S, -0.024 * S],
      [0.026 * S, 0.014 * S],
      [0, 0.020 * S]
    ];
    const shadeGeo = makeLatheProfile(shadeProfile, 16);
    const lampShade = markNamedPart(makeMesh('lantern_bell_shade', shadeGeo, matIron));
    lampShade.position.set(0, lampHeadY - 0.018 * S, lampReachZ);
    lampShade.rotation.x = 0.28;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbCoreGeo = new THREE.SphereGeometry(L.rGlobe * 0.56, 12, 10);
    const bulbCore = markNamedPart(makeMesh('lantern_bulb_core', bulbCoreGeo, matGlow, false));
    bulbCore.position.set(0, lampHeadY - 0.036 * S, lampReachZ - 0.006 * S);
    animGroup.add(bulbCore);
    bulbCoreGeo.dispose();

    const bulbGlassGeo = new THREE.SphereGeometry(L.rGlobe, 14, 10);
    const bulbGlass = makeMesh('lantern_bulb_glass', bulbGlassGeo, matGlass, false);
    bulbGlass.position.set(0, lampHeadY - 0.038 * S, lampReachZ - 0.006 * S);
    animGroup.add(bulbGlass);
    bulbGlassGeo.dispose();

    // Subtle warm accent fairy bulbs on header corners
    const accentBulbGeo = new THREE.SphereGeometry(0.014 * S, 10, 8);
    for (const [sx, tag] of [[-1, 'r'], [1, 'l']]) {
      const aBulb = makeMesh(`header_accent_bulb_${tag}`, accentBulbGeo, matGlow, false);
      aBulb.position.set(sx * (L.boardW * 0.36), L.apexY + L.headerH * 0.34, 0.028 * S);
      animGroup.add(aBulb);
    }
    accentBulbGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.apexY + L.headerH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', frontLeafGrp, [0, -L.boardH + 0.036 * S, L.frameThick * 0.5 + ledgeD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bakery_price_sign',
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