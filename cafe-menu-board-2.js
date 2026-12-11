// Asset: cafe_menu_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cozy artisan sidewalk A-frame cafe chalkboard menu board with brass stays, optional Edison light bar, and chalk tray.
// Double-sided 512px chalk menus, carved top medallion, zero-clipping splay geometry, and day/night emissive bulbs.

export const meta = {
  id: 'cafe_menu_board',
  name: 'Cafe Menu Board',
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
  affordances: ['placeable_floor', 'signage_display', 'light_source', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee', 'menu', 'chalkboard', 'sign', 'street', 'cozy', 'bistro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex rail mount for hanging seasonal banners, mini lanterns, or status icons',
    slot_1: 'Front chalk tray slot for small cafe props such as coffee cups or mini planters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'paris_bistro', 'matcha_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.92,
      step: 0.04
    },
    hasTopLanternBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTray: {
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
      label: 'Warm Walnut Bistro Board',
      values: { colorway: 'warm_walnut', accentColor: '', boardWidth: 0.72, hasTopLanternBar: true, hasChalkTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Matcha Sidewalk Sign',
      values: { colorway: 'matcha_cream', accentColor: '', boardWidth: 0.58, hasTopLanternBar: false, hasChalkTray: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Paris Cafe Easel',
      values: { colorway: 'paris_bistro', accentColor: '', boardWidth: 0.92, hasTopLanternBar: true, hasChalkTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Glow Espresso Sign',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', boardWidth: 0.76, hasTopLanternBar: true, hasChalkTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Classic Chalkboard',
      values: { colorway: 'paris_bistro', accentColor: '#00E5FF', boardWidth: 0.84, hasTopLanternBar: false, hasChalkTray: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sidewalk_cafe_table',
    'espresso_cup_saucer',
    'vintage_cafe_awning',
    'potted_bistro_olive_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'paris_bistro', 'matcha_cream'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.58, 0.92, 0.72);
  const hasTopLanternBar = options.hasTopLanternBar !== undefined ? Boolean(options.hasTopLanternBar) : true;
  const hasChalkTray = options.hasChalkTray !== undefined ? Boolean(options.hasChalkTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasTopLanternBar, hasChalkTray, nightMode, scale: scaleVal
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
    warm_walnut:  { wood: '#7D4E2D', trim: '#59361E', slate: '#242A2F', brass: '#D4A24C', rubber: '#2D3138', accent: '#C94B3B', bulb: '#FF9E2C', chalk: '#F6F1E5' },
    paris_bistro: { wood: '#2D3E52', trim: '#1E2A38', slate: '#1F2429', brass: '#DFB15B', rubber: '#24282E', accent: '#C93B4B', bulb: '#FFB547', chalk: '#FAF5EB' },
    matcha_cream: { wood: '#587856', trim: '#EAE0CC', slate: '#27302C', brass: '#CFA052', rubber: '#333834', accent: '#D97B4A', bulb: '#FFAA3B', chalk: '#FFF8EB' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const frameW = boardWidth * S;
  const legLen = 1.18 * S;
  const stileW = 0.068 * S;
  const frameD = 0.044 * S;
  const splayRad = 0.24;
  const footPadH = 0.032 * S;
  const hingeGapZ = frameD * 0.56;
  const apexY = legLen * Math.cos(splayRad) + footPadH * 0.5;
  const footZ = hingeGapZ + legLen * Math.sin(splayRad);
  const stileX = frameW * 0.5 - stileW * 0.5;
  const innerW = frameW - stileW * 2;
  const topRailH = 0.11 * S;
  const botRailH = 0.072 * S;
  const legClearBottom = 0.17 * S;
  const slateTopLocalY = -topRailH;
  const slateBotLocalY = -(legLen - legClearBottom);
  const slateH = Math.abs(slateTopLocalY - slateBotLocalY);
  const slateCenterLocalY = (slateTopLocalY + slateBotLocalY) * 0.5;
  const slateD = 0.022 * S;
  const stayLocalY = -(legLen * 0.63);
  const lanternLiftY = hasTopLanternBar ? 0.19 * S : 0.055 * S;
  const topSocketY = apexY + lanternLiftY;

  const L = strictLayout({
    S, frameW, legLen, stileW, frameD, splayRad, footPadH, hingeGapZ,
    apexY, footZ, stileX, innerW, topRailH, botRailH, legClearBottom,
    slateTopLocalY, slateBotLocalY, slateH, slateCenterLocalY, slateD,
    stayLocalY, lanternLiftY, topSocketY,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matWood = makeMat('mat_board_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_board_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.04, microKind: 'wood'
  });
  const matSlate = makeMat('mat_board_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02
  });
  const matBrass = makeMat('mat_board_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_board_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_board_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.54, metalness: 0.04
  });
  const matChalk = makeMat('mat_board_chalk', 'cloth_accent', {
    color: pal.chalk, roughness: 0.90, metalness: 0.0
  });
  const matBulb = makeMat('mat_board_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFrontMenu = makeCanvasDecal('mat_front_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#21272C';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(246, 241, 229, 0.85)';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.78)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('CAFE MENU', w * 0.5, 92, w - 90);

    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(76, 114);
    ctx2d.lineTo(w - 76, 114);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E8C478';
    ctx2d.font = 'italic 24px Georgia, serif';
    ctx2d.fillText('Freshly Roasted Daily', w * 0.5, 148, w - 100);

    const rows = [
      ['ESPRESSO', '$3.50'],
      ['OAT LATTE', '$5.00'],
      ['CAPPUCCINO', '$4.50'],
      ['MATCHA LATTE', '$5.25'],
      ['CROISSANT', '$4.00']
    ];
    ctx2d.font = 'bold 26px sans-serif';
    for (let i = 0; i < rows.length; i++) {
      const ry = 204 + i * 48;
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(rows[i][0], 54, ry, w * 0.56);
      ctx2d.fillStyle = '#E5B965';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(rows[i][1], w - 54, ry, w * 0.28);
      ctx2d.strokeStyle = 'rgba(245, 239, 226, 0.24)';
      ctx2d.lineWidth = 1.5;
      ctx2d.beginPath();
      ctx2d.moveTo(54, ry + 13);
      ctx2d.lineTo(w - 54, ry + 13);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#D97B4A';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('OPEN 7:00 AM - 8:00 PM', w * 0.5, h - 48, w - 96);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02 });

  const matRearMenu = makeCanvasDecal('mat_rear_menu_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22282D';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(246, 241, 229, 0.82)';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = 'rgba(212, 162, 76, 0.72)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 40px Georgia, serif';
    ctx2d.fillText('DAILY SPECIALS', w * 0.5, 92, w - 88);

    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(76, 114);
    ctx2d.lineTo(w - 76, 114);
    ctx2d.stroke();

    const specials = [
      ['ICED CARAMEL', '$5.50'],
      ['COLD BREW', '$4.75'],
      ['ALMOND TART', '$4.50'],
      ['CHAI SPICE', '$4.80']
    ];
    ctx2d.font = 'bold 26px sans-serif';
    for (let i = 0; i < specials.length; i++) {
      const ry = 186 + i * 54;
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(specials[i][0], 54, ry, w * 0.56);
      ctx2d.fillStyle = '#E5B965';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(specials[i][1], w - 54, ry, w * 0.28);
    }

    ctx2d.fillStyle = '#89C98E';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('FREE WI-FI INSIDE', w * 0.5, h - 54, w - 96);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.02 });

  const matCrestDecal = makeCanvasDecal('mat_cafe_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2119';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFB15B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F6EFE0';
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.30, h * 0.44, w * 0.34, h * 0.28, 12);
    ctx2d.fill();

    ctx2d.strokeStyle = '#F6EFE0';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.66, h * 0.56, w * 0.09, -Math.PI * 0.5, Math.PI * 0.5);
    ctx2d.stroke();

    ctx2d.fillStyle = '#DFB15B';
    ctx2d.fillRect(w * 0.24, h * 0.74, w * 0.50, h * 0.06);

    ctx2d.strokeStyle = '#E8C478';
    ctx2d.lineWidth = 6;
    for (const sx of [0.39, 0.48, 0.57]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * sx, h * 0.38);
      ctx2d.quadraticCurveTo(w * (sx - 0.04), h * 0.30, w * (sx + 0.02), h * 0.22);
      ctx2d.stroke();
    }
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.06,
    nightEmissive: bulbHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_board_wood) matByName.mat_board_wood.color.set(p.wood);
    if (matByName.mat_board_trim) matByName.mat_board_trim.color.set(p.trim);
    if (matByName.mat_board_slate) matByName.mat_board_slate.color.set(p.slate);
    if (matByName.mat_board_brass) matByName.mat_board_brass.color.set(p.brass);
    if (matByName.mat_board_rubber) matByName.mat_board_rubber.color.set(p.rubber);
    if (matByName.mat_board_accent) matByName.mat_board_accent.color.set(p.accent);
    if (matByName.mat_board_chalk) matByName.mat_board_chalk.color.set(p.chalk);
    if (matByName.mat_board_bulb) {
      matByName.mat_board_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_board_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_board_bulb, bHex, 1.65);
    }
    if (matByName.mat_cafe_crest_decal) {
      setDayEmissive(matByName.mat_cafe_crest_decal, bHex, 0.06);
      setNightEmissive(matByName.mat_cafe_crest_decal, bHex, 0.45);
    }
  });

  const stileGeo = makeRoundedBox(L.stileW, L.legLen, L.frameD, 0.011 * S, 2, L.smoothness);
  const topArchPts = [
    [-L.innerW * 0.5 - 0.014 * S, -L.topRailH * 0.5],
    [L.innerW * 0.5 + 0.014 * S, -L.topRailH * 0.5],
    [L.innerW * 0.5 + 0.014 * S, L.topRailH * 0.25],
    [L.innerW * 0.24, L.topRailH * 0.54],
    [0, L.topRailH * 0.66],
    [-L.innerW * 0.24, L.topRailH * 0.54],
    [-L.innerW * 0.5 - 0.014 * S, L.topRailH * 0.25]
  ];
  const topRailGeo = makeBeveledExtrude(topArchPts, L.frameD * 0.92, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  const botRailGeo = makeRoundedBox(L.innerW + 0.022 * S, L.botRailH, L.frameD * 0.90, 0.009 * S, 2, L.smoothness);
  const slateGeo = makeRoundedBox(L.innerW + 0.018 * S, L.slateH + 0.018 * S, L.slateD, 0.004 * S, 1, 2.2);
  const bracketPts = [
    [0, 0], [0.064 * S, 0], [0.064 * S, 0.020 * S],
    [0.020 * S, 0.020 * S], [0.020 * S, 0.064 * S], [0, 0.064 * S]
  ];
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.008 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const rRivet = 0.008 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const frontFrameGroup = markNamedPart(makeGroup('front_board_frame'));
  frontFrameGroup.position.set(0, L.apexY, L.hingeGapZ);
  frontFrameGroup.rotation.x = -L.splayRad;
  animGroup.add(frontFrameGroup);

  const rearFrameGroup = markNamedPart(makeGroup('rear_board_frame'));
  rearFrameGroup.position.set(0, L.apexY, -L.hingeGapZ);
  rearFrameGroup.rotation.x = L.splayRad;
  animGroup.add(rearFrameGroup);

  const buildFrameFace = (group, tag, isFront) => {
    const faceSign = isFront ? 1 : -1;
    const faceName = isFront ? '+z' : '-z';

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const stile = markNamedPart(makeMesh(`${tag}_stile_${sideTag}`, stileGeo, matWood));
      stile.position.set(sx * L.stileX, -L.legLen * 0.5, 0);
      group.add(stile);
    }

    const topRail = markNamedPart(makeMesh(`${tag}_top_rail`, topRailGeo, matWood));
    topRail.position.set(0, -L.topRailH * 0.5, 0);
    group.add(topRail);

    const botRail = markNamedPart(makeMesh(`${tag}_bot_rail`, botRailGeo, matTrim));
    botRail.position.set(0, L.slateBotLocalY - L.botRailH * 0.5, 0);
    group.add(botRail);

    const slateMesh = markNamedPart(makeMesh(`${tag}_chalkboard_slate`, slateGeo, matSlate));
    slateMesh.position.set(0, L.slateCenterLocalY, 0);
    group.add(slateMesh);

    mountSurfaceDecal(`${tag}_menu_art`, slateMesh, isFront ? matFrontMenu : matRearMenu, [L.innerW * 0.94, L.slateH * 0.94], {
      face: faceName,
      surfaceOffset: 0.0045 * S,
      parent: group
    });

    const cornerCoords = [
      ['tl', -1, 1, -L.frameW * 0.5 + 0.008 * S, -0.012 * S, -Math.PI * 0.5],
      ['tr', 1, 1, L.frameW * 0.5 - 0.008 * S, -0.012 * S, Math.PI],
      ['bl', -1, -1, -L.frameW * 0.5 + 0.008 * S, L.slateBotLocalY - L.botRailH + 0.006 * S, 0],
      ['br', 1, -1, L.frameW * 0.5 - 0.008 * S, L.slateBotLocalY - L.botRailH + 0.006 * S, Math.PI * 0.5]
    ];
    for (const [cTag, sx, sy, cx, cy, rotZ] of cornerCoords) {
      const brk = makeMesh(`${tag}_bracket_${cTag}`, cornerBracketGeo, matBrass);
      brk.position.set(cx, cy, faceSign * (L.frameD * 0.5 + 0.003 * S));
      brk.rotation.z = rotZ;
      group.add(brk);

      const rv = makeMesh(`${tag}_rivet_${cTag}`, rivetGeo, matBrass);
      rv.position.set(cx - sx * 0.016 * S, cy - sy * 0.016 * S, faceSign * (L.frameD * 0.5 + 0.009 * S));
      group.add(rv);
    }
  };

  buildFrameFace(frontFrameGroup, 'front', true);
  buildFrameFace(rearFrameGroup, 'rear', false);

  const rMedallion = 0.056 * S;
  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rMedallion * 1.06, 0], [rMedallion * 1.12, 0.008 * S],
    [rMedallion, 0.018 * S], [0, 0.018 * S]
  ], 18));
  const medallion = markNamedPart(makeMesh('front_crest_medallion', medallionGeo, matBrass));
  medallion.rotation.x = Math.PI * 0.5;
  medallion.position.set(0, -L.topRailH * 0.30, L.frameD * 0.5 + 0.004 * S);
  frontFrameGroup.add(medallion);
  mountSurfaceDecal('front_crest_art', medallion, matCrestDecal, [rMedallion * 1.76, rMedallion * 1.76], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: frontFrameGroup
  });
  medallionGeo.dispose();

  const rHinge = 0.016 * S;
  const hingeBarrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.044 * S], [rHinge, -0.044 * S], [rHinge * 1.15, -0.032 * S],
    [rHinge, -0.020 * S], [rHinge * 1.15, 0], [rHinge, 0.020 * S],
    [rHinge * 1.15, 0.032 * S], [rHinge, 0.044 * S], [0, 0.044 * S]
  ], 14));
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, L.hingeGapZ * 2.25, 0.005 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const hx = sx * (L.stileX * 0.68);
    const barrel = markNamedPart(makeMesh(`apex_hinge_barrel_${sideTag}`, hingeBarrelGeo, matBrass));
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(hx, L.apexY + 0.016 * S, 0);
    animGroup.add(barrel);

    const strap = makeMesh(`apex_hinge_strap_${sideTag}`, hingeStrapGeo, matBrass);
    strap.position.set(hx, L.apexY + 0.004 * S, 0);
    animGroup.add(strap);
  }
  hingeBarrelGeo.dispose();
  hingeStrapGeo.dispose();

  const footPadGeo = makeRoundedBox(L.stileW * 1.24, L.footPadH, L.frameD * 1.65, 0.009 * S, 2, 2.5);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW * 1.14, 0.026 * S, L.frameD * 1.38, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = markNamedPart(makeMesh(`foot_pad_${fTag}`, footPadGeo, matRubber));
      pad.position.set(sx * L.stileX, L.footPadH * 0.5, sz * L.footZ);
      animGroup.add(pad);

      const collar = makeMesh(`foot_collar_${fTag}`, footCollarGeo, matBrass);
      collar.position.set(sx * L.stileX, L.footPadH + 0.012 * S, sz * (L.footZ - 0.004 * S));
      animGroup.add(collar);
    }
  }
  footPadGeo.dispose();
  footCollarGeo.dispose();

  const stayWorldY = L.apexY + L.stayLocalY * Math.cos(L.splayRad);
  const stayHalfZ = L.hingeGapZ + Math.abs(L.stayLocalY) * Math.sin(L.splayRad);
  const stayDipY = stayWorldY - 0.032 * S;
  const rStay = 0.0085 * S;
  const stayKnuckleGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xOuter = sx * (L.stileX + L.stileW * 0.42);
    const pFront = [xOuter, stayWorldY, stayHalfZ];
    const pMid = [xOuter + sx * 0.012 * S, stayDipY, 0];
    const pRear = [xOuter, stayWorldY, -stayHalfZ];

    makeStrutBetween(`side_stay_front_${sideTag}`, pFront, pMid, rStay, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`side_stay_rear_${sideTag}`, pRear, pMid, rStay, matBrass, { embed: 0.014 * S, radialSeg: 8, parent: animGroup });

    const knuckle = markNamedPart(makeMesh(`side_stay_knuckle_${sideTag}`, stayKnuckleGeo, matBrass));
    knuckle.position.set(pMid[0], pMid[1], pMid[2]);
    animGroup.add(knuckle);
  }
  stayKnuckleGeo.dispose();

  if (hasTopLanternBar) {
    const barY = L.apexY + 0.165 * S;
    const barHalfW = L.frameW * 0.36;
    const rArm = 0.011 * S;
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const armGeo = makeTaperedTube([
        [sx * barHalfW, L.apexY + 0.006 * S, 0],
        [sx * (barHalfW + 0.026 * S), L.apexY + 0.095 * S, 0],
        [sx * barHalfW, barY, 0]
      ], [rArm * 1.15, rArm, rArm * 0.95], 12, 8, { capEnds: true });
      const arm = markNamedPart(makeMesh(`lantern_arm_${sideTag}`, armGeo, matBrass));
      animGroup.add(arm);
      armGeo.dispose();
    }

    const crossBarGeo = makeTaperedTube([
      [-barHalfW - 0.025 * S, barY, 0],
      [barHalfW + 0.025 * S, barY, 0]
    ], rArm, 8, 10, { capEnds: true });
    const crossBar = markNamedPart(makeMesh('lantern_cross_bar', crossBarGeo, matBrass));
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    const rShade = 0.044 * S;
    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.036 * S], [0.014 * S, 0.036 * S], [0.018 * S, 0.020 * S],
      [rShade * 0.72, 0.008 * S], [rShade, -0.014 * S], [rShade * 0.88, -0.018 * S], [0, -0.004 * S]
    ], 16));
    const rBulb = 0.021 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);

    for (const [bIdx, bx] of [[-barHalfW * 0.78], [0], [barHalfW * 0.78]].map((v, i) => [i + 1, v[0]])) {
      const dropY = barY - 0.038 * S;
      makeStrutBetween(`lantern_stem_${bIdx}`, [bx, barY, 0], [bx, dropY + 0.024 * S, 0], 0.007 * S, matBrass, { embed: 0.008 * S, radialSeg: 8, parent: animGroup });

      const shade = markNamedPart(makeMesh(`lantern_shade_${bIdx}`, shadeGeo, matBrass));
      shade.position.set(bx, dropY, 0);
      animGroup.add(shade);

      const bulb = markNamedPart(makeMesh(`lantern_bulb_${bIdx}`, bulbGeo, matBulb, false));
      bulb.position.set(bx, dropY - 0.020 * S, 0);
      animGroup.add(bulb);
    }
    shadeGeo.dispose();
    bulbGeo.dispose();
  } else {
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.014 * S, 0.014 * S], [0.022 * S, 0.032 * S], [0.010 * S, 0.048 * S], [0, 0.052 * S]
    ], 12));
    for (const sx of [-1, 1]) {
      const fin = markNamedPart(makeMesh(`apex_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass));
      fin.position.set(sx * (L.stileX * 0.68), L.apexY + 0.018 * S, 0);
      animGroup.add(fin);
    }
    finialGeo.dispose();
  }

  const trayLocalY = L.slateBotLocalY - L.botRailH * 0.34;
  const trayD = 0.095 * S;
  const trayH = 0.022 * S;
  const trayZ = L.frameD * 0.5 + trayD * 0.44;

  if (hasChalkTray) {
    const trayGroup = markNamedPart(makeGroup('chalk_tray_group'));
    trayGroup.position.set(0, trayLocalY, trayZ);
    trayGroup.rotation.x = L.splayRad;
    frontFrameGroup.add(trayGroup);

    const trayShelfGeo = makeRoundedBox(L.innerW * 0.94, trayH, trayD, 0.006 * S, 2, L.smoothness);
    const trayShelf = markNamedPart(makeMesh('chalk_tray_shelf', trayShelfGeo, matTrim));
    trayGroup.add(trayShelf);
    trayShelfGeo.dispose();

    const trayLipGeo = makeRoundedBox(L.innerW * 0.94, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6);
    const trayLip = makeMesh('chalk_tray_lip', trayLipGeo, matWood);
    trayLip.position.set(0, trayH * 0.5 + 0.005 * S, trayD * 0.5 - 0.007 * S);
    trayGroup.add(trayLip);
    trayLipGeo.dispose();

    const corbelPts = [
      [0, 0], [trayD * 0.72, 0], [trayD * 0.72, -0.014 * S],
      [0.018 * S, -0.056 * S], [0, -0.056 * S]
    ];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.016 * S, 0.003 * S, {
      axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
    }));
    for (const sx of [-1, 1]) {
      const corbel = makeMesh(`tray_corbel_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matBrass);
      corbel.position.set(sx * (L.innerW * 0.32), -trayH * 0.42, -trayD * 0.46);
      trayGroup.add(corbel);
    }
    corbelGeo.dispose();

    const rChalk = 0.0065 * S;
    const chalkGeo = makeLatheProfile([
      [0, -0.036 * S], [rChalk, -0.036 * S], [rChalk * 0.92, 0.036 * S], [0, 0.036 * S]
    ], 10);
    for (const [cIdx, cx, cz, ry] of [[1, -L.innerW * 0.28, -0.008 * S, 0.12], [2, -L.innerW * 0.21, 0.012 * S, -0.18], [3, -L.innerW * 0.12, 0.002 * S, 0.08]]) {
      const chalk = makeMesh(`chalk_stick_${cIdx}`, chalkGeo, cIdx === 3 ? matAccent : matChalk);
      chalk.rotation.set(0, ry + (rand() - 0.5) * 0.08, Math.PI * 0.5);
      chalk.position.set(cx, trayH * 0.5 + rChalk * 0.92, cz);
      trayGroup.add(chalk);
    }
    chalkGeo.dispose();

    const eraserFeltGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.038 * S, 0.003 * S, 1, 2.2);
    const eraserTopGeo = makeRoundedBox(0.086 * S, 0.018 * S, 0.042 * S, 0.005 * S, 1, 2.5);
    const eraserFelt = makeMesh('chalk_eraser_felt', eraserFeltGeo, matRubber);
    eraserFelt.position.set(0.02 * S, trayH * 0.5 + 0.007 * S, 0.002 * S);
    eraserFelt.rotation.y = 0.07;
    trayGroup.add(eraserFelt);
    const eraserTop = markNamedPart(makeMesh('chalk_eraser_handle', eraserTopGeo, matWood));
    eraserTop.position.set(0.02 * S, trayH * 0.5 + 0.022 * S, 0.002 * S);
    eraserTop.rotation.y = 0.07;
    trayGroup.add(eraserTop);
    eraserFeltGeo.dispose();
    eraserTopGeo.dispose();

    const rCup = 0.027 * S;
    const cupBodyGeo = makeLatheProfile([
      [0, 0], [rCup * 0.72, 0], [rCup, 0.074 * S], [rCup * 1.06, 0.078 * S], [0, 0.078 * S]
    ], 14);
    const cupSleeveGeo = makeLatheProfile([
      [0, 0.022 * S], [rCup * 0.86, 0.022 * S], [rCup * 0.96, 0.052 * S], [0, 0.052 * S]
    ], 14);
    const cupLidGeo = makeLatheProfile([
      [0, 0.076 * S], [rCup * 1.12, 0.076 * S], [rCup * 1.12, 0.084 * S], [rCup * 0.92, 0.092 * S], [0, 0.092 * S]
    ], 14);
    const cupX = L.innerW * 0.30;
    const cupBaseY = trayH * 0.5 - 0.002 * S;
    const cupBody = markNamedPart(makeMesh('tray_coffee_cup', cupBodyGeo, matChalk));
    cupBody.position.set(cupX, cupBaseY, 0.002 * S);
    trayGroup.add(cupBody);
    const cupSleeve = makeMesh('tray_coffee_sleeve', cupSleeveGeo, matAccent);
    cupSleeve.position.set(cupX, cupBaseY, 0.002 * S);
    trayGroup.add(cupSleeve);
    const cupLid = makeMesh('tray_coffee_lid', cupLidGeo, matRubber);
    cupLid.position.set(cupX, cupBaseY, 0.002 * S);
    trayGroup.add(cupLid);
    cupBodyGeo.dispose();
    cupSleeveGeo.dispose();
    cupLidGeo.dispose();
  }

  stileGeo.dispose();
  topRailGeo.dispose();
  botRailGeo.dispose();
  slateGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', frontFrameGroup, [0, trayLocalY + trayH * 0.5, trayZ], [L.splayRad, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_menu_board',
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