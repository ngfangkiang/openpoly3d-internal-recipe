// Asset: library_wayfinding_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Standing library directory monolith with recessed dual-sided glazing, cantilevered arrow blades & banker lamp

export const meta = {
  id: 'library_wayfinding_sign',
  name: 'Library Wayfinding Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['library', 'wayfinding', 'sign', 'directory', 'campus', 'signage', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the crown pediment for small decorative finials or status markers',
    front_entry: 'Floor-level front inspection point facing the main directory board',
    slot_1: 'Front brochure pocket for library maps, flyers, or handheld guidebooks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_oak',
      options: ['heritage_oak', 'modern_slate', 'emerald_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.20,
      step: 0.05
    },
    arrowBladeCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
    },
    hasOverheadLamp: {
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
      label: 'Heritage Oak Directory',
      values: { colorway: 'heritage_oak', accentColor: '', signHeight: 2.55, arrowBladeCount: 3, hasOverheadLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Floor Monolith',
      values: { colorway: 'modern_slate', accentColor: '', signHeight: 2.15, arrowBladeCount: 0, hasOverheadLamp: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Hall Wayfinder',
      values: { colorway: 'emerald_brass', accentColor: '', signHeight: 3.10, arrowBladeCount: 4, hasOverheadLamp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Study Beacon',
      values: { colorway: 'heritage_oak', accentColor: '#FF9E2C', signHeight: 2.65, arrowBladeCount: 3, hasOverheadLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Modern Twin-Arrow Kiosk',
      values: { colorway: 'modern_slate', accentColor: '#00E5FF', signHeight: 2.40, arrowBladeCount: 2, hasOverheadLamp: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'library_book_return_drop',
    'campus_directory_kiosk',
    'brass_reading_lamp',
    'hanging_aisle_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_oak', 'modern_slate', 'emerald_brass'], 'heritage_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.10, 3.20, 2.55);
  const arrowBladeCount = clampInt(options.arrowBladeCount, 0, 4, 3);
  const hasOverheadLamp = options.hasOverheadLamp !== undefined ? Boolean(options.hasOverheadLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, arrowBladeCount, hasOverheadLamp, nightMode, scale: scaleVal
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
    heritage_oak: {
      wood: '#8E5E38',
      darkMetal: '#39404A',
      brass: '#D4A24C',
      stone: '#7D848F',
      boardBg: '#25352E',
      bladeBg: '#6B4426',
      glow: '#FF9E2C',
      paper: '#F5EEDB'
    },
    modern_slate: {
      wood: '#5A6370',
      darkMetal: '#2D333B',
      brass: '#B8C4D0',
      stone: '#8B929C',
      boardBg: '#1D2733',
      bladeBg: '#3D4754',
      glow: '#00E5FF',
      paper: '#EEF3F8'
    },
    emerald_brass: {
      wood: '#2B5B4A',
      darkMetal: '#2D3835',
      brass: '#E0B052',
      stone: '#7E8480',
      boardBg: '#1B382E',
      bladeBg: '#22473A',
      glow: '#FFB347',
      paper: '#FBF4E4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthH1 = 0.11 * S;
  const plinthH2 = 0.09 * S;
  const plinthTopY = plinthH1 + plinthH2;
  const plinthW = 1.08 * S;
  const plinthD = 0.56 * S;

  const cabW = 0.78 * S;
  const postW = 0.085 * S;
  const postD = 0.095 * S;
  const postX = cabW * 0.5 + postW * 0.5 + 0.008 * S;
  const postTopY = totalH - 0.14 * S;

  const legClearH = 0.42 * S;
  const cabBotY = plinthTopY + legClearH;
  const cabTopY = postTopY - 0.12 * S;
  const cabH = cabTopY - cabBotY;
  const cabCenterY = (cabBotY + cabTopY) * 0.5;
  const spineD = 0.024 * S;
  const frontD = 0.056 * S;
  const rearD = 0.048 * S;
  const frameBorder = 0.052 * S;
  const recessDepth = 0.032 * S;
  const innerW = cabW - frameBorder * 2 - 0.008 * S;
  const innerH = cabH - frameBorder * 2 - 0.008 * S;

  const crownH = 0.11 * S;
  const crownTopY = postTopY + crownH * 0.85;
  const pocketY = cabBotY - 0.12 * S;
  const lampFwdZ = 0.28 * S;
  const rPostCap = 0.036 * S;
  const rRivet = 0.011 * S;
  const rLampArm = 0.013 * S;

  const L = strictLayout({
    S, totalH, plinthH1, plinthH2, plinthTopY, plinthW, plinthD,
    cabW, postW, postD, postX, postTopY,
    legClearH, cabBotY, cabTopY, cabH, cabCenterY,
    spineD, frontD, rearD, frameBorder, recessDepth, innerW, innerH,
    crownH, crownTopY, pocketY, lampFwdZ, rPostCap, rRivet, rLampArm,
    arrowBladeCount, hasOverheadLamp: hasOverheadLamp ? 1 : 0
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matDarkMetal = makeMat('mat_sign_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_sign_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matBoardBg = makeMat('mat_sign_board_bg', 'secondary_trim', {
    color: pal.boardBg, roughness: 0.62, metalness: 0.04
  });
  const matBlade = makeMat('mat_sign_blade', 'primary_surface', {
    color: pal.bladeBg, roughness: 0.66, metalness: 0.04, microKind: 'wood'
  });
  const matPaper = makeMat('mat_sign_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#B8E4F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_sign_lamp_glow', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHeaderGlow = makeMat('mat_sign_header_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_dark_metal) matByName.mat_sign_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_stone) matByName.mat_sign_stone.color.set(p.stone);
    if (matByName.mat_sign_board_bg) matByName.mat_sign_board_bg.color.set(p.boardBg);
    if (matByName.mat_sign_blade) matByName.mat_sign_blade.color.set(p.bladeBg);
    if (matByName.mat_sign_paper) matByName.mat_sign_paper.color.set(p.paper);
    if (matByName.mat_sign_lamp_glow) {
      setDayEmissive(matByName.mat_sign_lamp_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_sign_lamp_glow, gHex, 1.45);
    }
    if (matByName.mat_sign_header_glow) {
      matByName.mat_sign_header_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sign_header_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_sign_header_glow, gHex, 1.25);
    }
  });

  // --- Primary Massing: Stepped Stone Plinth ---
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH1, L.plinthD, 0.018 * S, 2, smoothVal, 0.96));
  const plinthBase = markNamedPart(makeMesh('sign_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH1 * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthStepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.88, L.plinthH2, L.plinthD * 0.78, 0.016 * S, 2, smoothVal, 0.94));
  const plinthStep = markNamedPart(makeMesh('sign_plinth_step', plinthStepGeo, matStone));
  plinthStep.position.set(0, L.plinthH1 + L.plinthH2 * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthStep);
  plinthStepGeo.dispose();

  const kickCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.91, 0.022 * S, L.plinthD * 0.81, 0.006 * S, 1, 2.8));
  const kickCollar = makeMesh('sign_plinth_collar', kickCollarGeo, matBrass);
  kickCollar.position.set(0, L.plinthH1 + 0.005 * S, 0);
  animGroup.add(kickCollar);
  kickCollarGeo.dispose();

  // --- Twin Side Posts + Finials + Lower Crossbar ---
  const postH = L.postTopY - (L.plinthTopY - 0.024 * S);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, postH, L.postD, 0.014 * S, 2, smoothVal));
  const postShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, 0.055 * S, L.postD + 0.036 * S, 0.010 * S, 1, 2.8));
  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rPostCap * 1.15, 0],
    [L.rPostCap * 1.15, 0.018 * S],
    [L.rPostCap * 0.72, 0.034 * S],
    [L.rPostCap * 0.95, 0.068 * S],
    [L.rPostCap * 0.55, 0.105 * S],
    [0, 0.125 * S]
  ], 14);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const post = markNamedPart(makeMesh(`sign_post_${sideTag}`, postGeo, matDarkMetal));
    post.position.set(sx * L.postX, L.plinthTopY - 0.024 * S + postH * 0.5, 0);
    animGroup.add(post);

    const shoe = makeMesh(`sign_post_shoe_${sideTag}`, postShoeGeo, matBrass);
    shoe.position.set(sx * L.postX, L.plinthTopY + 0.016 * S, 0);
    animGroup.add(shoe);

    const finial = makeMesh(`sign_post_finial_${sideTag}`, finialGeo, matBrass);
    finial.position.set(sx * L.postX, L.postTopY - 0.012 * S, 0);
    animGroup.add(finial);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sign_shoe_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matDarkMetal);
      bolt.position.set(sx * (L.postX + 0.042 * S), L.plinthTopY + 0.046 * S, sz * 0.042 * S);
      animGroup.add(bolt);
    }
  }
  postGeo.dispose(); postShoeGeo.dispose(); finialGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 - L.postW * 0.5, 0.056 * S, 0.052 * S, 0.010 * S, 1, 2.6));
  const lowerRail = makeMesh('sign_lower_rail', lowerRailGeo, matDarkMetal);
  lowerRail.position.set(0, L.plinthTopY + L.legClearH * 0.42, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  // --- Central Dual-Sided Directory Cabinet ---
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032 * S, L.cabH + 0.018 * S, L.spineD, 0.008 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('sign_cabinet_spine', spineGeo, matDarkMetal));
  spineMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const frontFrameGeo = makeRecessedPanel(L.cabW, L.cabH, L.frontD, L.frameBorder, L.recessDepth, 0.010 * S, { upAxis: '+z' });
  const frontFrame = markNamedPart(makeMesh('sign_front_frame', frontFrameGeo, matWood));
  frontFrame.position.set(0, L.cabCenterY, L.spineD * 0.5 + L.frontD * 0.5);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  const rearFrameGeo = makeRecessedPanel(L.cabW, L.cabH, L.rearD, L.frameBorder, 0.026 * S, 0.010 * S, { upAxis: '-z' });
  const rearFrame = markNamedPart(makeMesh('sign_rear_frame', rearFrameGeo, matWood));
  rearFrame.position.set(0, L.cabCenterY, -(L.spineD * 0.5 + L.rearD * 0.5));
  animGroup.add(rearFrame);
  rearFrameGeo.dispose();

  const dirBackGeo = makeRoundedBox(L.innerW, L.innerH, 0.008 * S, 0.002 * S, 1, 2.0);
  const dirBackMesh = markNamedPart(makeMesh('sign_directory_backplate', dirBackGeo, matBoardBg));
  dirBackMesh.position.set(0, L.cabCenterY, L.spineD * 0.5 + L.frontD - L.recessDepth + 0.005 * S);
  animGroup.add(dirBackMesh);

  const rearBackMesh = markNamedPart(makeMesh('sign_rear_backplate', dirBackGeo, matBoardBg));
  rearBackMesh.position.set(0, L.cabCenterY, -(L.spineD * 0.5 + L.rearD - 0.026 * S + 0.005 * S));
  animGroup.add(rearBackMesh);
  dirBackGeo.dispose();

  // Front Directory Board 512x512 Decal (opaque full-bleed behind glass)
  const matFrontDirectory = makeCanvasDecal('mat_library_directory_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E312A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(26, 26, w - 52, 66);
    ctx2d.fillStyle = '#18241F';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CENTRAL LIBRARY', w * 0.5, 70, w - 80);

    const rows = [
      ['3F', 'ARCHIVES & QUIET STUDY', '->'],
      ['2F', 'SCIENCE & DIGITAL LAB', '->'],
      ['1F', 'FICTION, PERIODICALS', '<-'],
      ['GF', 'MAIN DESK & CAFE', '*'],
      ['B1', 'GROUP STUDY PODS', '<-']
    ];
    ctx2d.textAlign = 'left';
    rows.forEach(([fl, label, dir], idx) => {
      const ry = 128 + idx * 54;
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(34, ry - 26, 56, 36);
      ctx2d.fillStyle = '#18241F';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(fl, 62, ry, 50);

      ctx2d.fillStyle = '#F5EEDB';
      ctx2d.font = 'bold 21px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(label, 106, ry, 310);

      ctx2d.fillStyle = '#FFCC66';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(dir, w - 36, ry, 54);

      ctx2d.strokeStyle = 'rgba(212,162,76,0.35)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(34, ry + 16);
      ctx2d.lineTo(w - 34, ry + 16);
      ctx2d.stroke();
    });

    // Mini floor-plan graphic at bottom
    ctx2d.strokeStyle = '#9BC4B2';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(44, 398, w - 88, 76);
    ctx2d.beginPath();
    ctx2d.moveTo(190, 398);
    ctx2d.lineTo(190, 474);
    ctx2d.moveTo(324, 398);
    ctx2d.lineTo(324, 474);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF7A59';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 436, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F5EEDB';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('YOU ARE HERE', w * 0.5, 464, 180);
  }, { width: 512, height: 512, transparent: false, roughness: 0.42, metalness: 0.04 });

  mountSurfaceDecal('sign_front_directory_decal', dirBackMesh, matFrontDirectory, [L.innerW * 0.96, L.innerH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Notice Decal (back_34 polish)
  const matRearNotice = makeCanvasDecal('mat_library_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E312A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OPENING HOURS', w * 0.5, 58, w - 48);
    ctx2d.fillStyle = '#F5EEDB';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('MON - FRI : 08:00 - 21:00', w * 0.5, 108, w - 48);
    ctx2d.fillText('SAT - SUN : 09:00 - 18:00', w * 0.5, 142, w - 48);
    ctx2d.fillStyle = '#FFCC66';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('QUIET READING ZONE', w * 0.5, 198, w - 48);
    ctx2d.fillStyle = '#9BC4B2';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('FREE WI-FI : LIBRARY_GUEST', w * 0.5, 232, w - 48);
  }, { width: 256, height: 256, transparent: false, roughness: 0.46, metalness: 0.04 });

  mountSurfaceDecal('sign_rear_notice_decal', rearBackMesh, matRearNotice, [L.innerW * 0.94, L.innerH * 0.94], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Recessed Front Clear Glass Pane (clean Z clearance from decal)
  const glassGeo = makeRoundedBox(L.innerW + 0.004 * S, L.innerH + 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.0);
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.cabCenterY, L.spineD * 0.5 + L.frontD - 0.008 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Corner Brass Frame Brackets & Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.frontD + L.rearD + L.spineD + 0.014 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const br = makeMesh(`sign_frame_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matBrass);
      br.position.set(sx * (L.cabW * 0.5 - 0.016 * S), L.cabCenterY + sy * (L.cabH * 0.5 - 0.016 * S), 0.004 * S);
      animGroup.add(br);

      const rv = makeMesh(`sign_frame_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matDarkMetal);
      rv.position.set(sx * (L.cabW * 0.5 - 0.016 * S), L.cabCenterY + sy * (L.cabH * 0.5 - 0.016 * S), L.spineD * 0.5 + L.frontD + 0.010 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  // --- Crown Pediment, Illuminated Header Strip & Open-Book Crest ---
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.08 * S, L.crownH, L.postD + 0.08 * S, 0.016 * S, 2, smoothVal, 0.90));
  const crownMesh = markNamedPart(makeMesh('sign_crown_pediment', crownGeo, matWood));
  crownMesh.position.set(0, L.postTopY + L.crownH * 0.35, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const headerGlowGeo = makeRoundedBox(L.cabW * 0.72, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const headerGlow = makeMesh('sign_crown_glow_strip', headerGlowGeo, matHeaderGlow, false);
  headerGlow.position.set(0, L.postTopY + L.crownH * 0.35, (L.postD + 0.08 * S) * 0.5 + 0.002 * S);
  animGroup.add(headerGlow);
  headerGlowGeo.dispose();

  // Sculpted Brass Open-Book Finial Emblem on Crown Top
  const bookBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.024 * S, 0.11 * S, 0.006 * S, 1, 2.6));
  const bookBase = makeMesh('sign_crest_plinth', bookBaseGeo, matBrass);
  bookBase.position.set(0, L.crownTopY + 0.008 * S, 0);
  animGroup.add(bookBase);
  bookBaseGeo.dispose();

  const pageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.018 * S, 0.082 * S, 0.004 * S, 1, 2.2));
  for (const [pTag, px] of [['l', 1], ['r', -1]]) {
    const page = makeMesh(`sign_crest_book_page_${pTag}`, pageGeo, matPaper);
    page.position.set(px * 0.044 * S, L.crownTopY + 0.032 * S, 0);
    page.rotation.z = px * 0.28;
    animGroup.add(page);
  }
  pageGeo.dispose();

  // --- Front Brochure / Floor-Map Pocket with Pamphlets ---
  const pocketW = 0.28 * S;
  const pocketH = 0.16 * S;
  const pocketD = 0.056 * S;
  const pocketGeo = makeRecessedPanel(pocketW, pocketH, pocketD, 0.016 * S, pocketH * 0.72, 0.006 * S, { upAxis: '+y' });
  const pocketMesh = markNamedPart(makeMesh('sign_brochure_pocket', pocketGeo, matBrass));
  pocketMesh.position.set(0, L.pocketY, L.spineD * 0.5 + pocketD * 0.5 + 0.008 * S);
  animGroup.add(pocketMesh);
  pocketGeo.dispose();

  const flyerGeo = makeRoundedBox(0.088 * S, 0.155 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  for (const [fIdx, fx, fRot] of [[1, -0.055 * S, 0.07], [2, 0.015 * S, -0.04], [3, 0.068 * S, -0.10]]) {
    const flyer = makeMesh(`sign_brochure_flyer_${fIdx}`, flyerGeo, matPaper);
    flyer.position.set(fx, L.pocketY + 0.048 * S, L.spineD * 0.5 + pocketD * 0.5 + 0.008 * S + (fIdx - 2) * 0.008 * S);
    flyer.rotation.z = fRot;
    animGroup.add(flyer);
  }
  flyerGeo.dispose();

  // --- Cantilevered Directional Arrow Wayfinding Blades (Structure Knob: 0..4) ---
  if (arrowBladeCount > 0) {
    const bladeLen = 0.52 * S;
    const bladeH = 0.145 * S;
    const bladeD = 0.034 * S;
    const tipLen = 0.11 * S;
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, bladeH + 0.032 * S, L.postD + 0.022 * S, 0.008 * S, 1, 2.8));

    const bladeLabels = [
      { dir: 1, text: 'READING ROOM ->', yFrac: 0.80 },
      { dir: -1, text: '<- ARCHIVES', yFrac: 0.64 },
      { dir: 1, text: 'DIGITAL LAB ->', yFrac: 0.44 },
      { dir: -1, text: '<- KIDS WING', yFrac: 0.26 }
    ];

    for (let i = 0; i < arrowBladeCount; i++) {
      const cfg = bladeLabels[i];
      const sx = cfg.dir;
      const by = L.cabBotY + L.cabH * cfg.yFrac;

      const collar = makeMesh(`sign_blade_collar_${i + 1}`, collarGeo, matBrass);
      collar.position.set(sx * L.postX, by, 0);
      animGroup.add(collar);

      const pts = sx > 0
        ? [
            [0, -bladeH * 0.5],
            [bladeLen - tipLen, -bladeH * 0.5],
            [bladeLen, 0],
            [bladeLen - tipLen, bladeH * 0.5],
            [0, bladeH * 0.5]
          ]
        : [
            [0, -bladeH * 0.5],
            [0, bladeH * 0.5],
            [-(bladeLen - tipLen), bladeH * 0.5],
            [-bladeLen, 0],
            [-(bladeLen - tipLen), -bladeH * 0.5]
          ];

      const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(pts, bladeD, 0.006 * S, {
        axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
      }));
      const bladeMesh = markNamedPart(makeMesh(`sign_arrow_blade_${i + 1}`, bladeGeo, matBlade));
      bladeMesh.position.set(sx * (L.postX + L.postW * 0.5 - 0.012 * S), by, 0);
      animGroup.add(bladeMesh);
      bladeGeo.dispose();

      const matBladeDecal = makeCanvasDecal(`mat_sign_blade_decal_${i + 1}`, (ctx2d, w, h) => {
        ctx2d.fillStyle = '#24362E';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = '#D4A24C';
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(6, 6, w - 12, h - 12);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 26px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText(cfg.text, w * 0.5, h * 0.62, w - 32);
      }, { width: 256, height: 96, transparent: false, roughness: 0.44, metalness: 0.05 });

      mountSurfaceDecal(`sign_blade_label_${i + 1}`, bladeMesh, matBladeDecal, [(bladeLen - tipLen) * 0.86, bladeH * 0.72], {
        face: '+z',
        offsetUV: [sx * (-tipLen * 0.45), 0],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
    collarGeo.dispose();
  }

  // --- Overhead Hooded Banker Reading Lamp (Structure Knob: boolean) ---
  if (hasOverheadLamp) {
    const lampW = L.cabW * 0.76;
    const lampY = L.crownTopY + 0.09 * S;

    for (const [armTag, ax] of [['l', 1], ['r', -1]]) {
      const armGeo = makeTaperedTube([
        [ax * lampW * 0.34, L.crownTopY - 0.02 * S, 0.01 * S],
        [ax * lampW * 0.34, L.crownTopY + 0.13 * S, 0.08 * S],
        [ax * lampW * 0.34, L.crownTopY + 0.14 * S, L.lampFwdZ * 0.72],
        [ax * lampW * 0.34, lampY + 0.02 * S, L.lampFwdZ]
      ], [L.rLampArm * 1.15, L.rLampArm, L.rLampArm, L.rLampArm * 0.9], 12, 8);
      const armMesh = makeMesh(`sign_lamp_arm_${armTag}`, armGeo, matBrass);
      animGroup.add(armMesh);
      armGeo.dispose();
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampW, 0.068 * S, 0.125 * S, 0.014 * S, 2, 2.5, 0.74));
    const hoodMesh = markNamedPart(makeMesh('sign_lamp_hood', hoodGeo, matDarkMetal));
    hoodMesh.position.set(0, lampY, L.lampFwdZ);
    hoodMesh.rotation.x = 0.24;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.13 * S, 0.006 * S, 1, 2.8));
    for (const [cTag, cx] of [['l', 1], ['r', -1]]) {
      const cap = makeMesh(`sign_lamp_cap_${cTag}`, capGeo, matBrass);
      cap.position.set(cx * (lampW * 0.5 + 0.006 * S), lampY, L.lampFwdZ);
      cap.rotation.x = 0.24;
      animGroup.add(cap);
    }
    capGeo.dispose();

    const diffuserGeo = makeRoundedBox(lampW * 0.88, 0.018 * S, 0.075 * S, 0.006 * S, 1, 2.2);
    const diffuserMesh = markNamedPart(makeMesh('sign_lamp_diffuser', diffuserGeo, matLampGlow, false));
    diffuserMesh.position.set(0, lampY - 0.032 * S, L.lampFwdZ - 0.008 * S);
    diffuserMesh.rotation.x = 0.24;
    animGroup.add(diffuserMesh);
    diffuserGeo.dispose();
  }

  rivetGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.pocketY + 0.05 * S, L.spineD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider([plinthBase, plinthStep], {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([frontFrame, rearFrame, crownMesh], {
    name: 'col_sign_body',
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