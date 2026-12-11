// Asset: street_payphone_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic hollow-interior street payphone booth with articulated outward-swinging door,
// interior payphone console, handset pivot, backlit transom signage, and optional directory shelf.

export const meta = {
  id: 'street_payphone_box',
  name: 'Street Payphone Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'interactive_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['street', 'payphone', 'telephone_booth', 'retro_tech', 'urban', 'prop', 'booth'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside booth above shelf for coins, notebooks, or small pickups',
    top_stack: 'Crown finial top of booth dome for rooftop props or perches',
    slot_1: 'Right exterior wall mount for notices, stickers, or small status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'metro_blue', 'vintage_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boothHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.38,
      min: 2.05,
      max: 2.70,
      step: 0.05
    },
    hasDirectoryShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Booth',
      values: { colorway: 'classic_red', accentColor: '', boothHeight: 2.38, hasDirectoryShelf: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Metro Booth',
      values: { colorway: 'metro_blue', accentColor: '', boothHeight: 2.05, hasDirectoryShelf: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Vintage Booth',
      values: { colorway: 'vintage_cream', accentColor: '', boothHeight: 2.70, hasDirectoryShelf: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Illuminated Booth',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', boothHeight: 2.40, hasDirectoryShelf: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Cyan Metro Booth',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', boothHeight: 2.25, hasDirectoryShelf: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_street_postbox',
    'retro_parking_meter',
    'neon_diner_signboard',
    'cast_iron_street_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'metro_blue', 'vintage_cream'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boothHeight = clamp(options.boothHeight, 2.05, 2.70, 2.38);
  const hasDirectoryShelf = options.hasDirectoryShelf !== undefined ? Boolean(options.hasDirectoryShelf) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boothHeight, hasDirectoryShelf, openAmount, nightMode, scale: scaleVal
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
    classic_red: {
      body: '#C9323B',
      trim: '#2E343D',
      brass: '#D4A24C',
      chrome: '#B8C4D0',
      plinth: '#6E7580',
      shelfWood: '#8A5A32',
      book: '#E4B844',
      lamp: '#FF9E2C',
      signBg: '#FFF4DC',
      signInk: '#242930'
    },
    metro_blue: {
      body: '#2C60A8',
      trim: '#2A3038',
      brass: '#C9B896',
      chrome: '#C4D0DC',
      plinth: '#656D78',
      shelfWood: '#5A4636',
      book: '#E09F3E',
      lamp: '#00E5FF',
      signBg: '#ECF7FF',
      signInk: '#1A2B42'
    },
    vintage_cream: {
      body: '#E4DAC4',
      trim: '#3B423D',
      brass: '#D9A74A',
      chrome: '#BCC6CE',
      plinth: '#7A7E82',
      shelfWood: '#7C4E2B',
      book: '#C94B3B',
      lamp: '#FFB44C',
      signBg: '#FFF7E8',
      signInk: '#2D332E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const glowHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);
  const totalH = boothHeight * S;
  const boothW = 0.98 * S;
  const boothD = 0.98 * S;
  const plinthLowerH = 0.064 * S;
  const plinthUpperH = 0.052 * S;
  const plinthH = plinthLowerH + plinthUpperH;
  const domeBaseH = 0.068 * S;
  const domeArchH = 0.145 * S;
  const finialH = 0.075 * S;
  const roofStackH = domeBaseH + domeArchH + finialH;
  const bodyH = Math.max(1.45 * S, totalH - plinthH - roofStackH);
  const pillarW = 0.094 * S;
  const wallThick = 0.044 * S;
  const kickH = 0.54 * S;
  const transomH = 0.21 * S;
  const windowBotY = plinthH + kickH;
  const windowTopY = plinthH + bodyH - transomH;
  const windowH = Math.max(0.55 * S, windowTopY - windowBotY);
  const openingW = boothW - pillarW * 2;
  const doorGap = 0.012 * S;
  const doorW = openingW - doorGap * 2;
  const doorH = bodyH - transomH - 0.024 * S;
  const doorThick = 0.042 * S;
  const doorHingeX = -openingW * 0.5 + doorGap;
  const doorHingeY = plinthH + 0.012 * S;
  const doorHingeZ = boothD * 0.5 - pillarW * 0.34;
  const phoneCenterY = plinthH + bodyH * 0.58;
  const phoneBackZ = -boothD * 0.5 + wallThick + 0.008 * S;
  const shelfY = plinthH + bodyH * 0.39;
  const roofBaseY = plinthH + bodyH;

  const L = strictLayout({
    S, smooth, totalH, boothW, boothD,
    plinthLowerH, plinthUpperH, plinthH,
    domeBaseH, domeArchH, finialH, roofStackH,
    bodyH, pillarW, wallThick, kickH, transomH,
    windowBotY, windowTopY, windowH, openingW,
    doorGap, doorW, doorH, doorThick,
    doorHingeX, doorHingeY, doorHingeZ,
    phoneCenterY, phoneBackZ, shelfY, roofBaseY,
    hasDirectoryShelf
  });

  const matPlinth = makeMat('mat_booth_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matBody = makeMat('mat_booth_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14,
    hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.24,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_booth_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.68
  });
  const matBrass = makeMat('mat_booth_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_booth_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBakelite = makeMat('mat_phone_bakelite', 'secondary_trim', {
    color: '#22262C', roughness: 0.24, metalness: 0.08,
    hdrClearcoat: 0.35, hdrClearcoatRoughness: 0.20
  });
  const matWood = makeMat('mat_shelf_wood', 'wood_natural', {
    color: pal.shelfWood, roughness: 0.74, metalness: 0.02
  });
  const matBook = makeMat('mat_directory_book', 'cloth_accent', {
    color: pal.book, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matGlass = makeMat('mat_booth_glass', 'glass_clear', {
    color: '#9ED8F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_booth_lamp', 'emissive_core', {
    color: '#FFF4D8', roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matSignDecal = makeCanvasDecal('mat_telephone_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.signInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.signInk;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELEPHONE', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 128, roughness: 0.28, metalness: 0.06,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matKeypadDecal = makeCanvasDecal('mat_payphone_keypad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(14, 14, w - 28, 72);
    ctx2d.fillStyle = '#FFE4A8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOCAL CALL 25c', w * 0.5, 50, w - 48);

    const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];
    const cols = 3;
    const cellW = 58;
    const cellH = 44;
    const startX = (w - cols * cellW - 2 * 12) * 0.5;
    const startY = 104;
    for (let i = 0; i < keys.length; i++) {
      const c = i % cols;
      const r = Math.floor(i / cols);
      const kx = startX + c * (cellW + 12);
      const ky = startY + r * (cellH + 10);
      ctx2d.fillStyle = '#2C333D';
      ctx2d.fillRect(kx, ky, cellW, cellH);
      ctx2d.strokeStyle = '#8F9AA6';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(kx + 2, ky + 2, cellW - 4, cellH - 4);
      ctx2d.fillStyle = '#F8FAFC';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText(keys[i], kx + cellW * 0.5, ky + cellH * 0.52, cellW - 10);
    }
  }, { width: 256, height: 340, roughness: 0.36, metalness: 0.18, transparent: false });

  const matPlaqueDecal = makeCanvasDecal('mat_booth_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4D58D';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUBLIC CALL BOX', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('DIAL 999 EMERGENCY', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.24, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const gHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_booth_body) matByName.mat_booth_body.color.set(p.body);
    if (matByName.mat_booth_trim) matByName.mat_booth_trim.color.set(p.trim);
    if (matByName.mat_booth_brass) matByName.mat_booth_brass.color.set(p.brass);
    if (matByName.mat_booth_chrome) matByName.mat_booth_chrome.color.set(p.chrome);
    if (matByName.mat_booth_plinth) matByName.mat_booth_plinth.color.set(p.plinth);
    if (matByName.mat_shelf_wood) matByName.mat_shelf_wood.color.set(p.shelfWood);
    if (matByName.mat_directory_book) matByName.mat_directory_book.color.set(p.book);
    if (matByName.mat_booth_lamp) {
      setDayEmissive(matByName.mat_booth_lamp, gHex, 0.12);
      setNightEmissive(matByName.mat_booth_lamp, gHex, 1.45);
    }
    if (matByName.mat_telephone_sign) {
      setDayEmissive(matByName.mat_telephone_sign, gHex, 0.06);
      setNightEmissive(matByName.mat_telephone_sign, gHex, 1.10);
    }
  });

  // 1. Stepped Sidewalk Plinth & Interior Floor
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.14 * S, L.plinthLowerH, L.boothD + 0.14 * S, 0.014 * S, 2, L.smooth));
  const plinthLow = markNamedPart(makeMesh('booth_plinth_base', plinthLowGeo, matPlinth));
  plinthLow.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.04 * S, L.plinthUpperH, L.boothD + 0.04 * S, 0.010 * S, 2, L.smooth));
  const plinthUp = makeMesh('booth_plinth_curb', plinthUpGeo, matTrim);
  plinthUp.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5, 0);
  plinthUp.userData.aoOccluder = false;
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  // 2. Four Structural Corner Pillars
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.bodyH + 0.02 * S, L.pillarW, 0.014 * S, 2, L.smooth));
  const capBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.018 * S, 0.045 * S, L.pillarW + 0.018 * S, 0.008 * S, 1, 2.8));
  const pillarOffX = L.boothW * 0.5 - L.pillarW * 0.5;
  const pillarOffZ = L.boothD * 0.5 - L.pillarW * 0.5;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pMesh = makeMesh(`booth_pillar_${tag}`, pillarGeo, matBody);
      pMesh.position.set(sx * pillarOffX, L.plinthH + L.bodyH * 0.5, sz * pillarOffZ);
      pMesh.userData.aoOccluder = false;
      animGroup.add(pMesh);

      const baseBand = makeMesh(`booth_pillar_foot_${tag}`, capBandGeo, matTrim);
      baseBand.position.set(sx * pillarOffX, L.plinthH + 0.022 * S, sz * pillarOffZ);
      animGroup.add(baseBand);
    }
  }
  pillarGeo.dispose();
  capBandGeo.dispose();

  // 3. Solid Sculpted Back Wall (-Z) with Exterior Recessed Panels & Rear Plaque
  const backWallGeo = makeRecessedPanel(L.openingW + 0.02 * S, L.bodyH - L.transomH, L.wallThick, 0.072 * S, 0.018 * S, 0.010 * S, { upAxis: '-z' });
  const backWall = markNamedPart(makeMesh('booth_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.plinthH + (L.bodyH - L.transomH) * 0.5, -L.boothD * 0.5 + L.wallThick * 0.5);
  backWall.userData.aoOccluder = false;
  animGroup.add(backWall);
  backWallGeo.dispose();

  const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.openingW - 0.02 * S, 0.046 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  for (const [idx, ry] of [[1, L.windowBotY], [2, L.windowBotY + L.windowH * 0.52]]) {
    const bRail = makeMesh(`booth_back_rail_${idx}`, backRailGeo, matBody);
    bRail.position.set(0, ry, -L.boothD * 0.5 - 0.004 * S);
    animGroup.add(bRail);
  }
  backRailGeo.dispose();

  mountSurfaceDecal('booth_rear_plaque', backWall, matPlaqueDecal, [0.34 * S, 0.16 * S], {
    face: '-z',
    offsetUV: [0, 0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Left (+X) & Right (-X) Side Walls (Kickplate + Glazed Mullion Grid)
  const sideKickGeo = makeRecessedPanel(L.wallThick, L.kickH, L.openingW + 0.02 * S, 0.062 * S, 0.016 * S, 0.010 * S, { upAxis: '+x' });
  const sideKickGeoR = makeRecessedPanel(L.wallThick, L.kickH, L.openingW + 0.02 * S, 0.062 * S, 0.016 * S, 0.010 * S, { upAxis: '-x' });
  const sideSillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.020 * S, 0.042 * S, L.openingW + 0.01 * S, 0.008 * S, 1, 2.8));
  const sideMullionVGeo = makeRoundedBox(0.024 * S, L.windowH - 0.01 * S, 0.026 * S, 0.005 * S, 1, 2.8);
  const sideMullionHGeo = makeRoundedBox(0.032 * S, 0.024 * S, L.openingW - 0.01 * S, 0.005 * S, 1, 2.8);
  const sideGlassGeo = makeRoundedBox(0.010 * S, L.windowH - 0.02 * S, L.openingW - 0.02 * S, 0.002 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const wallX = sx * (L.boothW * 0.5 - L.wallThick * 0.5);

    const kick = makeMesh(`booth_side_kick_${sideTag}`, sx > 0 ? sideKickGeo : sideKickGeoR, matBody);
    kick.position.set(wallX, L.plinthH + L.kickH * 0.5, 0);
    kick.userData.aoOccluder = false;
    animGroup.add(kick);

    const sill = makeMesh(`booth_side_sill_${sideTag}`, sideSillGeo, matBody);
    sill.position.set(wallX, L.windowBotY, 0);
    animGroup.add(sill);

    const vMullion = makeMesh(`booth_side_mullion_v_${sideTag}`, sideMullionVGeo, matBody);
    vMullion.position.set(wallX, L.windowBotY + L.windowH * 0.5, 0);
    animGroup.add(vMullion);

    for (const [mIdx, frac] of [[1, 0.34], [2, 0.68]]) {
      const hMullion = makeMesh(`booth_side_mullion_h_${sideTag}_${mIdx}`, sideMullionHGeo, matBody);
      hMullion.position.set(wallX, L.windowBotY + L.windowH * frac, 0);
      animGroup.add(hMullion);
    }

    const glass = makeMesh(`booth_side_glass_${sideTag}`, sideGlassGeo, matGlass, false);
    glass.position.set(wallX, L.windowBotY + L.windowH * 0.5, 0);
    animGroup.add(glass);
  }
  sideKickGeo.dispose();
  sideKickGeoR.dispose();
  sideSillGeo.dispose();
  sideMullionVGeo.dispose();
  sideMullionHGeo.dispose();
  sideGlassGeo.dispose();

  // 5. Four-Sided Illuminated "TELEPHONE" Transom Band
  const transomCoreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW - 0.018 * S, L.transomH, L.boothD - 0.018 * S, 0.010 * S, 1, 2.8));
  const transomCore = markNamedPart(makeMesh('booth_transom_box', transomCoreGeo, matTrim));
  transomCore.position.set(0, L.roofBaseY - L.transomH * 0.5, 0);
  transomCore.userData.aoOccluder = false;
  animGroup.add(transomCore);
  transomCoreGeo.dispose();

  const signW = L.openingW - 0.04 * S;
  const signH = L.transomH - 0.055 * S;
  for (const [face, tag] of [['+z', 'front'], ['-z', 'back'], ['+x', 'left'], ['-x', 'right']]) {
    mountSurfaceDecal(`booth_sign_${tag}`, transomCore, matSignDecal, [signW, signH], {
      face,
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
  }

  // 6. Cornice, Vaulted Dome Roof, Crown Finial & Asymmetric Side Vent Conduit
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boothW + 0.08 * S, L.domeBaseH, L.boothD + 0.08 * S, 0.014 * S, 2, L.smooth));
  const cornice = markNamedPart(makeMesh('booth_cornice', corniceGeo, matBody));
  cornice.position.set(0, L.roofBaseY + L.domeBaseH * 0.5, 0);
  animGroup.add(cornice);
  corniceGeo.dispose();

  const domeGeo = makeVaultedChestBox(L.boothW - 0.02 * S, L.boothW - 0.14 * S, 0.042 * S, L.boothD - 0.02 * S, L.boothD - 0.14 * S, L.domeArchH);
  const dome = markNamedPart(makeMesh('booth_roof_dome', domeGeo, matBody));
  dome.position.set(0, L.roofBaseY + L.domeBaseH + 0.014 * S, 0);
  animGroup.add(dome);
  domeGeo.dispose();

  const rFinial = 0.068 * S;
  const finialGeo = makeLatheProfile([
    [0, 0],
    [rFinial, 0],
    [rFinial * 0.92, 0.018 * S],
    [rFinial * 0.52, 0.036 * S],
    [rFinial * 0.64, 0.056 * S],
    [rFinial * 0.28, L.finialH * 0.88],
    [0, L.finialH]
  ], 14);
  const finial = markNamedPart(makeMesh('booth_crown_finial', finialGeo, matBrass));
  finial.position.set(0, L.roofBaseY + L.domeBaseH + 0.042 * S + L.domeArchH - 0.018 * S, 0);
  animGroup.add(finial);
  finialGeo.dispose();

  // Subtle asymmetric rooftop utility conduit & weather cap on rear-left (-X, -Z)
  const conduitY0 = L.plinthH + 0.04 * S;
  const conduitY1 = L.roofBaseY - 0.04 * S;
  makeStrutBetween('booth_rear_conduit',
    [-L.boothW * 0.5 + 0.02 * S, conduitY0, -L.boothD * 0.5 - 0.022 * S],
    [-L.boothW * 0.5 + 0.02 * S, conduitY1, -L.boothD * 0.5 - 0.022 * S],
    0.014 * S, matTrim, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );
  const conduitBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.052 * S, 0.010 * S, 1, 2.8));
  const conduitBox = makeMesh('booth_junction_box', conduitBoxGeo, matTrim);
  conduitBox.position.set(-L.boothW * 0.5 + 0.02 * S, L.plinthH + 0.42 * S, -L.boothD * 0.5 - 0.024 * S);
  animGroup.add(conduitBox);
  conduitBoxGeo.dispose();

  // 7. Interior Ceiling Lantern
  const lampCollarGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.024 * S], [0.068 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  const lampCollar = makeMesh('booth_ceiling_collar', lampCollarGeo, matBrass);
  lampCollar.position.set(0, L.roofBaseY - 0.028 * S, 0);
  animGroup.add(lampCollar);
  lampCollarGeo.dispose();

  const lampGlobeGeo = makeLatheProfile([
    [0, 0], [0.045 * S, 0.008 * S], [0.072 * S, 0.036 * S], [0.066 * S, 0.068 * S], [0, 0.076 * S]
  ], 12);
  const lampGlobe = markNamedPart(makeMesh('booth_interior_lamp', lampGlobeGeo, matLamp, false));
  lampGlobe.position.set(0, L.roofBaseY - 0.098 * S, 0);
  animGroup.add(lampGlobe);
  lampGlobeGeo.dispose();

  // 8. Interior Wall-Mounted Payphone Console, Coiled Cord & Articulated Handset
  const backboardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.64 * S, 0.028 * S, 0.010 * S, 1, 2.8));
  const backboard = makeMesh('payphone_backboard', backboardGeo, matTrim);
  backboard.position.set(0, L.phoneCenterY, L.phoneBackZ + 0.010 * S);
  animGroup.add(backboard);
  backboardGeo.dispose();

  const phoneW = 0.25 * S;
  const phoneH = 0.42 * S;
  const phoneD = 0.14 * S;
  const phoneBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(phoneW, phoneH, phoneD, 0.018 * S, 2, L.smooth));
  const phoneBody = markNamedPart(makeMesh('payphone_console', phoneBodyGeo, matChrome));
  phoneBody.position.set(0, L.phoneCenterY + 0.02 * S, L.phoneBackZ + 0.024 * S + phoneD * 0.5);
  animGroup.add(phoneBody);
  phoneBodyGeo.dispose();

  // Coin slot bezel on top-right of console
  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const coinBezel = makeMesh('payphone_coin_bezel', coinBezelGeo, matBrass);
  coinBezel.position.set(0.056 * S, L.phoneCenterY + 0.165 * S, L.phoneBackZ + 0.024 * S + phoneD + 0.008 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  // Keypad decal on front face of payphone
  mountSurfaceDecal('payphone_keypad_decal', phoneBody, matKeypadDecal, [phoneW * 0.78, phoneH * 0.56], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Lower coin return hopper
  const hopperGeo = makeRecessedPanel(0.11 * S, 0.072 * S, 0.032 * S, 0.014 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' });
  const hopper = makeMesh('payphone_coin_return', hopperGeo, matTrim);
  hopper.position.set(0, L.phoneCenterY - 0.135 * S, L.phoneBackZ + 0.024 * S + phoneD + 0.010 * S);
  animGroup.add(hopper);
  hopperGeo.dispose();

  // Left-side cradle bracket & articulated handset pivot
  const cradleX = -phoneW * 0.5 - 0.024 * S;
  const cradleY = L.phoneCenterY + 0.095 * S;
  const cradleZ = L.phoneBackZ + 0.024 * S + phoneD * 0.62;
  makeStrutBetween('payphone_cradle_arm',
    [-phoneW * 0.5 + 0.01 * S, cradleY, cradleZ],
    [cradleX - 0.018 * S, cradleY, cradleZ],
    0.012 * S, matBrass, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
  );

  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [cradleX, cradleY, cradleZ], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 20], z: [-25, 35] },
    defaultOpenRatio: 0
  }));

  const handsetGripGeo = makeTaperedTube([
    [0, 0.075 * S, 0],
    [-0.012 * S, 0.02 * S, 0.010 * S],
    [-0.012 * S, -0.05 * S, 0.010 * S],
    [0, -0.105 * S, 0]
  ], [0.018 * S, 0.016 * S, 0.016 * S, 0.018 * S], 10, 8, { capEnds: true });
  const handsetGrip = makeMesh('payphone_handset_grip', handsetGripGeo, matBakelite);
  handsetPivot.add(handsetGrip);
  handsetGripGeo.dispose();

  const rCup = 0.032 * S;
  const cupGeo = makeLatheProfile([
    [0, 0], [rCup * 0.72, 0], [rCup, 0.018 * S], [rCup * 0.92, 0.034 * S], [0, 0.038 * S]
  ], 10);
  for (const [cTag, cy] of [['ear', 0.078 * S], ['mouth', -0.108 * S]]) {
    const cup = makeMesh(`payphone_handset_${cTag}`, cupGeo, matBakelite);
    cup.rotation.z = -Math.PI * 0.5;
    cup.position.set(0.004 * S, cy, 0.004 * S);
    handsetPivot.add(cup);
  }
  cupGeo.dispose();

  // Armored flexible handset cord
  const rCord = 0.0085 * S;
  const cordGeo = makeTaperedTube([
    [-phoneW * 0.28, L.phoneCenterY - 0.18 * S, L.phoneBackZ + 0.024 * S + phoneD * 0.65],
    [-phoneW * 0.44, L.phoneCenterY - 0.29 * S, cradleZ + 0.018 * S],
    [cradleX - 0.012 * S, L.phoneCenterY - 0.22 * S, cradleZ + 0.012 * S],
    [cradleX, cradleY - 0.11 * S, cradleZ]
  ], rCord, 16, 7, { capEnds: true });
  const cordMesh = makeMesh('payphone_cord', cordGeo, matChrome);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 9. Optional Structure Knob: Directory Shelf & Telephone Book
  if (L.hasDirectoryShelf) {
    const shelfW = L.openingW - 0.12 * S;
    const shelfD = 0.24 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.034 * S, shelfD, 0.008 * S, 1, 2.8));
    const shelfMesh = markNamedPart(makeMesh('booth_directory_shelf', shelfGeo, matWood));
    shelfMesh.position.set(0, L.shelfY, L.phoneBackZ + shelfD * 0.5 + 0.004 * S);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`booth_shelf_bracket_${sx > 0 ? 'l' : 'r'}`,
        [sx * (shelfW * 0.36), L.shelfY - 0.15 * S, L.phoneBackZ + 0.006 * S],
        [sx * (shelfW * 0.36), L.shelfY - 0.006 * S, L.phoneBackZ + shelfD * 0.78],
        0.012 * S, matTrim, { embed: 0.01 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const bookW = 0.21 * S;
    const bookH = 0.048 * S;
    const bookD = 0.16 * S;
    const bookGeo = bakeConvexEdgeHighlight(makeRoundedBox(bookW, bookH, bookD, 0.008 * S, 1, 2.6));
    const bookMesh = markNamedPart(makeMesh('booth_directory_book', bookGeo, matBook));
    bookMesh.position.set(0.06 * S, L.shelfY + 0.017 * S + bookH * 0.5, L.phoneBackZ + shelfD * 0.52);
    bookMesh.rotation.y = (rand() - 0.5) * 0.14;
    animGroup.add(bookMesh);
    bookGeo.dispose();
  }

  // 10. Articulated Outward-Swinging Front Door (door_l_pivot, hinge on -X viewer-left)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileW = 0.064 * S;
  const doorInnerW = L.doorW - stileW * 2;
  const doorKickH = L.kickH - 0.012 * S;
  const doorTopRailH = 0.064 * S;
  const doorWinH = L.doorH - doorKickH - doorTopRailH;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.009 * S, 1, 2.8));
  const stileL = makeMesh('door_stile_hinge', stileGeo, matBody);
  stileL.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileL);
  const stileR = makeMesh('door_stile_latch', stileGeo, matBody);
  stileR.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const doorKickGeo = makeRecessedPanel(doorInnerW + 0.008 * S, doorKickH, L.doorThick - 0.006 * S, 0.048 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const doorKick = markNamedPart(makeMesh('door_kick_panel', doorKickGeo, matBody));
  doorKick.position.set(L.doorW * 0.5, doorKickH * 0.5, 0);
  doorOffset.add(doorKick);
  doorKickGeo.dispose();

  const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorInnerW + 0.008 * S, doorTopRailH, L.doorThick - 0.004 * S, 0.007 * S, 1, 2.8));
  const topRail = makeMesh('door_top_rail', topRailGeo, matBody);
  topRail.position.set(L.doorW * 0.5, L.doorH - doorTopRailH * 0.5, 0);
  doorOffset.add(topRail);
  topRailGeo.dispose();

  const doorMullionVGeo = makeRoundedBox(0.022 * S, doorWinH - 0.01 * S, 0.022 * S, 0.004 * S, 1, 2.8);
  const doorMullionV = makeMesh('door_mullion_v', doorMullionVGeo, matBody);
  doorMullionV.position.set(L.doorW * 0.5, doorKickH + doorWinH * 0.5, 0);
  doorOffset.add(doorMullionV);
  doorMullionVGeo.dispose();

  const doorMullionHGeo = makeRoundedBox(doorInnerW - 0.006 * S, 0.022 * S, 0.030 * S, 0.004 * S, 1, 2.8);
  for (const [mIdx, frac] of [[1, 0.34], [2, 0.68]]) {
    const dmh = makeMesh(`door_mullion_h_${mIdx}`, doorMullionHGeo, matBody);
    dmh.position.set(L.doorW * 0.5, doorKickH + doorWinH * frac, 0);
    doorOffset.add(dmh);
  }
  doorMullionHGeo.dispose();

  const doorGlassGeo = makeRoundedBox(doorInnerW - 0.012 * S, doorWinH - 0.012 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  const doorGlass = makeMesh('door_glass_pane', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, doorKickH + doorWinH * 0.5, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  // Chunky Vertical Brass Pull Handle (exterior + interior)
  const handleX = L.doorW - stileW * 0.52;
  const handleY = L.doorH * 0.48;
  const handlePlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.14 * S], [0.022 * S, 0.14 * S], [0.022 * S, -0.14 * S], [-0.022 * S, -0.14 * S]],
    0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const handlePlate = makeMesh('door_handle_plate', handlePlateGeo, matBrass);
  handlePlate.position.set(handleX, handleY, L.doorThick * 0.5 + 0.004 * S);
  doorOffset.add(handlePlate);
  handlePlateGeo.dispose();

  const rHandle = 0.011 * S;
  const handleBarGeo = makeTaperedTube([
    [handleX, handleY + 0.105 * S, L.doorThick * 0.5 + 0.008 * S],
    [handleX, handleY + 0.095 * S, L.doorThick * 0.5 + 0.056 * S],
    [handleX, handleY - 0.095 * S, L.doorThick * 0.5 + 0.056 * S],
    [handleX, handleY - 0.105 * S, L.doorThick * 0.5 + 0.008 * S]
  ], rHandle, 12, 8, { capEnds: true });
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matBrass));
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  // Barrel Hinge Knuckles along hinge axis
  const rHinge = 0.013 * S;
  const hingeKnuckleGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.076 * S, 8);
  for (const [hIdx, hy] of [[1, L.doorH * 0.18], [2, L.doorH * 0.82]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0, hy, L.doorThick * 0.42);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 11. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.shelfY + 0.06 * S, L.phoneBackZ + 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofBaseY + L.roofStackH - 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.boothW * 0.5 + 0.008 * S, L.plinthH + L.kickH * 0.55, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([plinthLow, backWall, transomCore, dome], {
    name: 'col_booth_enclosure',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_booth_door',
    type: 'box',
    parentNode: doorOffset,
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