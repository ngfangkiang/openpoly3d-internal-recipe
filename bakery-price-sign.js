// Asset: bakery_price_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Cozy artisan A-frame bakery chalkboard price sign with optional awning, lamp & chalk tray.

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
  affordances: ['placeable_floor', 'signage_display', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['bakery', 'sign', 'chalkboard', 'price', 'cafe', 'shop', 'artisan', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ridge bar for mounting a pastry topper, bunting, or decorative cafe prop',
    slot_1: 'Front chalk tray slot for placing chalk sticks, eraser, or small tabletop prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_patisserie',
      options: ['warm_patisserie', 'french_bistro', 'matcha_bakery']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    hasTopAwningAndLamp: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChalkTrayAndBasket: {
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
      label: 'Warm Patisserie Sign',
      values: {
        colorway: 'warm_patisserie',
        accentColor: '',
        signHeight: 1.22,
        hasTopAwningAndLamp: true,
        hasChalkTrayAndBasket: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Minimal Board',
      values: {
        colorway: 'matcha_bakery',
        accentColor: '',
        signHeight: 0.95,
        hasTopAwningAndLamp: false,
        hasChalkTrayAndBasket: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Sidewalk Menu',
      values: {
        colorway: 'warm_patisserie',
        accentColor: '',
        signHeight: 1.50,
        hasTopAwningAndLamp: true,
        hasChalkTrayAndBasket: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Evening Bistro Illuminated',
      values: {
        colorway: 'french_bistro',
        accentColor: '#FF9E2C',
        signHeight: 1.28,
        hasTopAwningAndLamp: true,
        hasChalkTrayAndBasket: true,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Open-Top Bistro Easel',
      values: {
        colorway: 'french_bistro',
        accentColor: '#E05A47',
        signHeight: 1.15,
        hasTopAwningAndLamp: false,
        hasChalkTrayAndBasket: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'artisan_croissant_basket',
    'bakery_display_case',
    'cafe_patio_table',
    'hanging_bakery_lantern'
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

  const colorway = pick(options.colorway, ['warm_patisserie', 'french_bistro', 'matcha_bakery'], 'warm_patisserie');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 0.95, 1.55, 1.22);
  const hasTopAwningAndLamp = options.hasTopAwningAndLamp !== undefined ? Boolean(options.hasTopAwningAndLamp) : true;
  const hasChalkTrayAndBasket = options.hasChalkTrayAndBasket !== undefined ? Boolean(options.hasChalkTrayAndBasket) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    signHeight,
    hasTopAwningAndLamp,
    hasChalkTrayAndBasket,
    nightMode,
    scale: scaleVal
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
    warm_patisserie: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      slate: '#262B30',
      brass: '#D4A24C',
      awningA: '#C94A3E',
      awningB: '#FFF5E4',
      wicker: '#C49558',
      bread: '#D99644',
      glow: '#FFB347'
    },
    french_bistro: {
      wood: '#5E3D28',
      woodDark: '#3E271A',
      slate: '#20262D',
      brass: '#E0B253',
      awningA: '#2C4D75',
      awningB: '#F8F1E3',
      wicker: '#B5844A',
      bread: '#D48D3B',
      glow: '#FF9E2C'
    },
    matcha_bakery: {
      wood: '#B08455',
      woodDark: '#7C5734',
      slate: '#252E2A',
      brass: '#CCA04E',
      awningA: '#4E7D54',
      awningB: '#FAF3E3',
      wicker: '#C9A26B',
      bread: '#DDA04F',
      glow: '#FFD166'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_patisserie;
  const awningMainHex = resolveHex(accentColor, pal.awningA);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tiltDeg = 12.5;
  const tiltRad = (tiltDeg * Math.PI) / 180;
  const footH = 0.028 * S;
  const footEmbedY = footH * 0.60;
  const apexY = signHeight * S;
  const legSpanY = apexY - footEmbedY;
  const legLen = legSpanY / Math.cos(tiltRad);
  const footZ = legSpanY * Math.tan(tiltRad);
  const frameW = 0.68 * S;
  const stileW = 0.056 * S;
  const railH = 0.058 * S;
  const frameD = 0.040 * S;
  const legX = frameW * 0.5 - stileW * 0.5;
  const boardTopOffset = 0.045 * S;
  const boardH = Math.max(0.46 * S, legLen * 0.68);
  const boardW = frameW - stileW * 2 + 0.016 * S;
  const boardCenterLocalY = -(boardTopOffset + railH + boardH * 0.5);
  const lowerRailLocalY = -(legLen * 0.84);
  const stayLocalY = -(legLen * 0.54);
  const shelfY = apexY + lowerRailLocalY * Math.cos(tiltRad);
  const shelfHalfD = Math.abs(lowerRailLocalY) * Math.sin(tiltRad);
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S,
    tiltRad,
    footH,
    footEmbedY,
    apexY,
    legSpanY,
    legLen,
    footZ,
    frameW,
    stileW,
    railH,
    frameD,
    legX,
    boardTopOffset,
    boardH,
    boardW,
    boardCenterLocalY,
    lowerRailLocalY,
    stayLocalY,
    shelfY,
    shelfHalfD,
    smoothness
  });

  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_sign_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.70,
    metalness: 0.03,
    weathering: 'subtle'
  });
  const matSlate = makeMat('mat_sign_slate', 'stone_mineral', {
    color: pal.slate,
    roughness: 0.88,
    metalness: 0.01
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#2B2E33',
    roughness: 0.90,
    metalness: 0.0,
    microKind: 'rubber'
  });
  const matAwningA = makeMat('mat_sign_awning_a', 'cloth_accent', {
    color: awningMainHex,
    roughness: 0.82,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matAwningB = makeMat('mat_sign_awning_b', 'cloth_accent', {
    color: pal.awningB,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matWicker = makeMat('mat_sign_wicker', 'wood_natural', {
    color: pal.wicker,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'woven_basket'
  });
  const matBread = makeMat('mat_sign_bread', 'primary_surface', {
    color: pal.bread,
    roughness: 0.54,
    metalness: 0.02
  });
  const matChalkWhite = makeMat('mat_sign_chalk_white', 'primary_surface', {
    color: '#F5F1E6',
    roughness: 0.92,
    metalness: 0.0
  });
  const matChalkPink = makeMat('mat_sign_chalk_pink', 'cloth_accent', {
    color: '#F29CA3',
    roughness: 0.90,
    metalness: 0.0
  });
  const matChalkYellow = makeMat('mat_sign_chalk_yellow', 'cloth_accent', {
    color: '#F4D36B',
    roughness: 0.90,
    metalness: 0.0
  });
  const matLampBulb = makeMat('mat_sign_lamp_bulb', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_patisserie;
    const awnHex = rHex(applied.accentColor, p.awningA);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_sign_wood_dark) matByName.mat_sign_wood_dark.color.set(p.woodDark);
    if (matByName.mat_sign_slate) matByName.mat_sign_slate.color.set(p.slate);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_awning_a) matByName.mat_sign_awning_a.color.set(awnHex);
    if (matByName.mat_sign_awning_b) matByName.mat_sign_awning_b.color.set(p.awningB);
    if (matByName.mat_sign_wicker) matByName.mat_sign_wicker.color.set(p.wicker);
    if (matByName.mat_sign_bread) matByName.mat_sign_bread.color.set(p.bread);
    if (matByName.mat_sign_lamp_bulb) {
      setDayEmissive(matByName.mat_sign_lamp_bulb, gHex, 0.18);
      setNightEmissive(matByName.mat_sign_lamp_bulb, gHex, 1.65);
    }
  });

  const matMenuFront = makeCanvasDecal('mat_bakery_menu_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292E';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#EFE6D2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = 'rgba(239, 230, 210, 0.45)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#F7D27A';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRESH BAKERY', w * 0.5, 86, w - 84);

    ctx2d.fillStyle = '#E8B86D';
    ctx2d.beginPath();
    ctx2d.ellipse(w * 0.5, 118, 52, 16, 0, Math.PI, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#24292E';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5 - 20, 104);
    ctx2d.lineTo(w * 0.5 - 12, 120);
    ctx2d.moveTo(w * 0.5, 102);
    ctx2d.lineTo(w * 0.5, 120);
    ctx2d.moveTo(w * 0.5 + 20, 104);
    ctx2d.lineTo(w * 0.5 + 12, 120);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F7D27A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(56, 138);
    ctx2d.lineTo(w - 56, 138);
    ctx2d.stroke();

    const rows = [
      ['Croissant', '$3.50'],
      ['Sourdough', '$6.00'],
      ['Baguette', '$4.00'],
      ['Brioche', '$4.50'],
      ['Cinnamon Roll', '$3.80']
    ];
    ctx2d.font = 'bold 28px Georgia, serif';
    rows.forEach(([item, price], idx) => {
      const y = 192 + idx * 52;
      ctx2d.fillStyle = '#F5EFE2';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(item, 54, y, w * 0.58);
      ctx2d.fillStyle = '#F7D27A';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(price, w - 54, y, w * 0.28);
      ctx2d.strokeStyle = 'rgba(245, 239, 226, 0.22)';
      ctx2d.lineWidth = 2;
      ctx2d.beginPath();
      ctx2d.moveTo(54, y + 12);
      ctx2d.lineTo(w - 54, y + 12);
      ctx2d.stroke();
    });

    ctx2d.fillStyle = '#F29CA3';
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAKED WARM EVERY MORNING', w * 0.5, h - 46, w - 88);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  const matMenuBack = makeCanvasDecal('mat_bakery_menu_back', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292E';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#EFE6D2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#F29CA3';
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText("TODAY'S SPECIAL", w * 0.5, 92, w - 84);

    ctx2d.strokeStyle = '#F7D27A';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(64, 118);
    ctx2d.lineTo(w - 64, 118);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF5E4';
    ctx2d.font = 'bold 32px Georgia, serif';
    ctx2d.fillText('Coffee + Croissant', w * 0.5, 200, w - 84);

    ctx2d.fillStyle = '#F7D27A';
    ctx2d.font = 'bold 64px Georgia, serif';
    ctx2d.fillText('$5.50', w * 0.5, 290, w - 84);

    ctx2d.fillStyle = '#DCE8D5';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.fillText('Artisan Loaf & Pastries', w * 0.5, 372, w - 84);
    ctx2d.fillStyle = '#F5EFE2';
    ctx2d.font = '24px Georgia, serif';
    ctx2d.fillText('OPEN 7:00 AM - 7:00 PM', w * 0.5, 434, w - 84);
  }, { width: 512, height: 512, roughness: 0.86, metalness: 0.0 });

  // Four flat floor-resting rubber foot pads + brass ferrules
  const footPadGeo = makeRoundedBox(0.078 * S, L.footH, 0.078 * S, 0.010 * S, 2, L.smoothness);
  const ferruleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const fbTag = sz > 0 ? 'f' : 'b';
      const pad = makeMesh(`sign_foot_pad_${sideTag}_${fbTag}`, footPadGeo, matRubber);
      pad.position.set(sx * L.legX, L.footH * 0.5, sz * L.footZ);
      animGroup.add(pad);

      const ferrule = makeMesh(`sign_foot_ferrule_${sideTag}_${fbTag}`, ferruleGeo, matBrass);
      ferrule.position.set(sx * L.legX, L.footH + 0.006 * S, sz * L.footZ);
      animGroup.add(ferrule);
    }
  }
  footPadGeo.dispose();
  ferruleGeo.dispose();

  // Shared panel geometries
  const stileGeo = makeRoundedBox(L.stileW, L.legLen, L.frameD, 0.010 * S, 2, L.smoothness);
  const topRailGeo = makeRoundedBox(L.frameW - L.stileW * 1.4, L.railH, L.frameD * 0.96, 0.010 * S, 2, L.smoothness);
  const botRailGeo = makeRoundedBox(L.frameW - L.stileW * 1.4, L.railH, L.frameD * 0.96, 0.010 * S, 2, L.smoothness);
  const lowerCrossGeo = makeRoundedBox(L.frameW - L.stileW * 1.4, 0.044 * S, L.frameD * 0.78, 0.008 * S, 2, L.smoothness);
  const slateGeo = makeRoundedBox(L.boardW, L.boardH, L.frameD * 0.42, 0.006 * S, 2, 2.6);
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, L.frameD + 0.014 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  const buildBoardFace = (sideName, faceDir, decalMat) => {
    const panelGroup = markNamedPart(makeGroup(`sign_${sideName}_panel`));
    panelGroup.position.set(0, L.apexY, 0);
    animGroup.add(panelGroup);

    for (const sx of [-1, 1]) {
      const stile = makeMesh(`sign_${sideName}_stile_${sx > 0 ? 'l' : 'r'}`, stileGeo, matWood);
      stile.position.set(sx * L.legX, -L.legLen * 0.5, 0);
      panelGroup.add(stile);
    }

    const topRailY = -(L.boardTopOffset + L.railH * 0.5);
    const botRailY = -(L.boardTopOffset + L.railH + L.boardH + L.railH * 0.5);

    const topRail = makeMesh(`sign_${sideName}_top_rail`, topRailGeo, matWood);
    topRail.position.set(0, topRailY, 0);
    panelGroup.add(topRail);

    const botRail = makeMesh(`sign_${sideName}_bot_rail`, botRailGeo, matWood);
    botRail.position.set(0, botRailY, 0);
    panelGroup.add(botRail);

    const lowRail = makeMesh(`sign_${sideName}_lower_cross`, lowerCrossGeo, matWoodDark);
    lowRail.position.set(0, L.lowerRailLocalY, 0);
    panelGroup.add(lowRail);

    const slateMesh = markNamedPart(makeMesh(`sign_${sideName}_slate`, slateGeo, matSlate));
    slateMesh.position.set(0, L.boardCenterLocalY, 0);
    panelGroup.add(slateMesh);

    // Mount decal while panelGroup is axis-aligned before tilting
    mountSurfaceDecal(`sign_${sideName}_menu_decal`, slateMesh, decalMat, [L.boardW * 0.92, L.boardH * 0.92], {
      face: faceDir > 0 ? '+z' : '-z',
      surfaceOffset: 0.0045 * S,
      parent: panelGroup
    });

    for (const sx of [-1, 1]) {
      for (const [cyTag, cy] of [['top', topRailY], ['bot', botRailY]]) {
        const brk = makeMesh(`sign_${sideName}_bracket_${sx > 0 ? 'l' : 'r'}_${cyTag}`, cornerBracketGeo, matBrass);
        brk.position.set(sx * (L.frameW * 0.5 - 0.022 * S), cy, 0);
        panelGroup.add(brk);

        const riv = makeMesh(`sign_${sideName}_rivet_${sx > 0 ? 'l' : 'r'}_${cyTag}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.frameW * 0.5 - 0.022 * S), cy, faceDir * (L.frameD * 0.5 + 0.009 * S));
        panelGroup.add(riv);
      }
    }

    // Compact brass micro-LED gallery bar under top header on front face for guaranteed night visibility
    if (faceDir > 0) {
      const ledBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.6));
      const ledBar = makeMesh('sign_front_led_housing', ledBarGeo, matBrass);
      ledBar.position.set(0, topRailY - L.railH * 0.36, L.frameD * 0.5 + 0.010 * S);
      panelGroup.add(ledBar);
      ledBarGeo.dispose();

      const ledStripGeo = makeRoundedBox(L.boardW * 0.64, 0.009 * S, 0.012 * S, 0.003 * S, 1, 2.4);
      const ledStrip = makeMesh('sign_front_led_strip', ledStripGeo, matLampBulb, false);
      ledStrip.position.set(0, topRailY - L.railH * 0.36 - 0.011 * S, L.frameD * 0.5 + 0.012 * S);
      panelGroup.add(ledStrip);
      ledStripGeo.dispose();
    }

    // Optional front chalk tray, chalk sticks & wooden felt eraser
    if (faceDir > 0 && hasChalkTrayAndBasket) {
      const trayW = L.boardW * 0.88;
      const trayD = 0.068 * S;
      const trayH = 0.020 * S;
      const trayY = botRailY - 0.008 * S;
      const trayZ = L.frameD * 0.5 + trayD * 0.5 - 0.008 * S;

      const trayGeo = makeRoundedBox(trayW, trayH, trayD, 0.006 * S, 2, L.smoothness);
      const tray = markNamedPart(makeMesh('sign_chalk_tray', trayGeo, matWoodDark));
      tray.position.set(0, trayY, trayZ);
      panelGroup.add(tray);
      trayGeo.dispose();

      const lipGeo = makeRoundedBox(trayW, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6);
      const lip = makeMesh('sign_chalk_tray_lip', lipGeo, matWood);
      lip.position.set(0, trayY + 0.014 * S, trayZ + trayD * 0.5 - 0.007 * S);
      panelGroup.add(lip);
      lipGeo.dispose();

      const chalkGeo = makeLatheProfile(
        [[0, -0.028 * S], [0.007 * S, -0.028 * S], [0.0065 * S, 0.028 * S], [0, 0.028 * S]],
        10
      );
      const chalkSpecs = [
        ['white', -0.14 * S, 0.004 * S, 0.14, matChalkWhite],
        ['pink', -0.06 * S, -0.004 * S, -0.18, matChalkPink],
        ['yellow', 0.01 * S, 0.005 * S, 0.08, matChalkYellow]
      ];
      for (const [cTag, cx, czOff, yaw, cMat] of chalkSpecs) {
        const stick = makeMesh(`sign_chalk_${cTag}`, chalkGeo, cMat);
        stick.position.set(cx, trayY + trayH * 0.5 + 0.006 * S, trayZ + czOff);
        stick.rotation.set(0, yaw + (rand() - 0.5) * 0.08, Math.PI * 0.5);
        panelGroup.add(stick);
      }
      chalkGeo.dispose();

      const eraserBaseGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.036 * S, 0.005 * S, 2, 2.5);
      const eraserTop = makeMesh('sign_eraser_wood', eraserBaseGeo, matWood);
      eraserTop.position.set(0.14 * S, trayY + trayH * 0.5 + 0.020 * S, trayZ - 0.002 * S);
      eraserTop.rotation.y = -0.12;
      panelGroup.add(eraserTop);
      eraserBaseGeo.dispose();

      const eraserFeltGeo = makeRoundedBox(0.086 * S, 0.013 * S, 0.034 * S, 0.004 * S, 1, 2.4);
      const eraserFelt = makeMesh('sign_eraser_felt', eraserFeltGeo, matRubber);
      eraserFelt.position.set(0.14 * S, trayY + trayH * 0.5 + 0.007 * S, trayZ - 0.002 * S);
      eraserFelt.rotation.y = -0.12;
      panelGroup.add(eraserFelt);
      eraserFeltGeo.dispose();
    }

    // Apply A-frame tilt after all local mounts and decals are placed
    panelGroup.rotation.x = faceDir > 0 ? -L.tiltRad : L.tiltRad;
    return panelGroup;
  };

  buildBoardFace('front', 1, matMenuFront);
  buildBoardFace('rear', -1, matMenuBack);

  stileGeo.dispose();
  topRailGeo.dispose();
  botRailGeo.dispose();
  lowerCrossGeo.dispose();
  slateGeo.dispose();
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // Top ridge cap & twin chunky brass apex hinges
  const ridgeCapGeo = makeRoundedBox(L.frameW + 0.036 * S, 0.056 * S, 0.076 * S, 0.018 * S, 2, L.smoothness);
  const ridgeCap = markNamedPart(makeMesh('sign_apex_ridge', ridgeCapGeo, matWoodDark));
  ridgeCap.position.set(0, L.apexY + 0.010 * S, 0);
  animGroup.add(ridgeCap);
  ridgeCapGeo.dispose();

  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, 0.088 * S, 0.012 * S, 2, 2.6));
  const hingePinGeo = makeLatheProfile(
    [[0, -0.044 * S], [0.013 * S, -0.044 * S], [0.013 * S, 0.044 * S], [0, 0.044 * S]],
    12
  );
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strap = makeMesh(`sign_apex_hinge_${tag}`, hingeStrapGeo, matBrass);
    strap.position.set(sx * (L.frameW * 0.5 - 0.065 * S), L.apexY + 0.008 * S, 0);
    animGroup.add(strap);

    const pin = makeMesh(`sign_apex_pin_${tag}`, hingePinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * (L.frameW * 0.5 - 0.065 * S), L.apexY + 0.034 * S, 0);
    animGroup.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  // Side brass folding spreader stays bridging front and rear stiles
  const stayWorldY = L.apexY + L.stayLocalY * Math.cos(L.tiltRad);
  const stayWorldZ = Math.abs(L.stayLocalY) * Math.sin(L.tiltRad);
  const stayMidY = stayWorldY + 0.022 * S;
  const stayRivetGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const stayX = sx * (L.legX + L.stileW * 0.35);
    makeStrutBetween(
      `sign_stay_f_${tag}`,
      [stayX, stayWorldY, stayWorldZ],
      [stayX, stayMidY, 0],
      0.008 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `sign_stay_b_${tag}`,
      [stayX, stayWorldY, -stayWorldZ],
      [stayX, stayMidY, 0],
      0.008 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    const stayPin = makeMesh(`sign_stay_pin_${tag}`, stayRivetGeo, matBrass);
    stayPin.position.set(stayX, stayMidY, 0);
    animGroup.add(stayPin);
  }
  stayRivetGeo.dispose();

  // Optional lower shelf + woven baguette basket tucked cleanly inside A-frame
  if (hasChalkTrayAndBasket) {
    const shelfW = L.frameW - L.stileW * 1.5;
    const shelfD = L.shelfHalfD * 2 + 0.020 * S;
    const shelfH = 0.024 * S;

    const shelfGeo = makeRoundedBox(shelfW, shelfH, shelfD, 0.007 * S, 2, L.smoothness);
    const shelf = markNamedPart(makeMesh('sign_lower_shelf', shelfGeo, matWood));
    shelf.position.set(0, L.shelfY, 0);
    animGroup.add(shelf);
    shelfGeo.dispose();

    const basketW = shelfW * 0.56;
    const basketH = 0.14 * S;
    const basketD = Math.min(shelfD * 0.66, 0.20 * S);
    const basketGeo = makeRoundedBox(basketW, basketH, basketD, 0.022 * S, 2, 2.3, 1.12);
    const basket = markNamedPart(makeMesh('sign_pastry_basket', basketGeo, matWicker));
    basket.position.set(-0.04 * S, L.shelfY + shelfH * 0.5 + basketH * 0.5 - 0.006 * S, 0);
    basket.rotation.y = 0.09;
    animGroup.add(basket);
    basketGeo.dispose();

    const basketRimGeo = makeRoundedBox(basketW * 1.08, 0.024 * S, basketD * 1.08, 0.010 * S, 2, 2.4);
    const basketRim = makeMesh('sign_pastry_basket_rim', basketRimGeo, matWicker);
    basketRim.position.set(-0.04 * S, L.shelfY + shelfH * 0.5 + basketH - 0.012 * S, 0);
    basketRim.rotation.y = 0.09;
    animGroup.add(basketRim);
    basketRimGeo.dispose();

    const baguetteGeo = makeLatheProfile(
      [
        [0, -0.15 * S],
        [0.022 * S, -0.13 * S],
        [0.032 * S, -0.05 * S],
        [0.033 * S, 0.05 * S],
        [0.022 * S, 0.13 * S],
        [0, 0.15 * S]
      ],
      12
    );
    const bagSpecs = [
      [1, -0.09 * S, 0.01 * S, 0.18, -0.32],
      [2, 0.01 * S, -0.015 * S, -0.14, -0.18]
    ];
    for (const [bi, bx, bz, rx, rz] of bagSpecs) {
      const loaf = makeMesh(`sign_basket_baguette_${bi}`, baguetteGeo, matBread);
      loaf.position.set(bx, L.shelfY + shelfH * 0.5 + basketH * 0.92, bz);
      loaf.rotation.set(rx, 0.25 * bi, rz);
      animGroup.add(loaf);
    }
    baguetteGeo.dispose();
  }

  // Optional top scalloped cafe awning, carved croissant crest & brass gooseneck lamp
  let topSocketY = L.apexY + 0.038 * S;
  if (hasTopAwningAndLamp) {
    const awningGroup = markNamedPart(makeGroup('sign_top_awning_group'));
    awningGroup.position.set(0, L.apexY + 0.036 * S, 0);
    animGroup.add(awningGroup);

    const stripeCount = 5;
    const awningTotalW = L.frameW + 0.08 * S;
    const stripeW = awningTotalW / stripeCount;
    const awningSlopePts = [
      [-0.14 * S, 0.005 * S],
      [0.0, 0.088 * S],
      [0.18 * S, -0.012 * S],
      [0.18 * S, -0.052 * S],
      [0.145 * S, -0.052 * S],
      [0.145 * S, -0.024 * S],
      [0.0, 0.058 * S],
      [-0.12 * S, -0.014 * S]
    ];
    const stripeGeo = makeBeveledExtrude(awningSlopePts, stripeW - 0.004 * S, 0.005 * S, {
      axis: 'x',
      cornerRadius: 0.008 * S,
      bevelSegments: 2
    });
    for (let i = 0; i < stripeCount; i++) {
      const sx = -awningTotalW * 0.5 + stripeW * (i + 0.5);
      const stripe = makeMesh(
        `sign_awning_stripe_${i + 1}`,
        stripeGeo,
        i % 2 === 0 ? matAwningA : matAwningB
      );
      stripe.position.set(sx, 0.024 * S, 0.02 * S);
      awningGroup.add(stripe);
    }
    stripeGeo.dispose();

    // Brass support brackets tying awning cleanly to apex ridge
    for (const sx of [-1, 1]) {
      const bx = sx * (L.frameW * 0.42);
      makeStrutBetween(
        `sign_awning_bracket_${sx > 0 ? 'l' : 'r'}`,
        [bx, -0.016 * S, 0],
        [bx, 0.052 * S, 0.09 * S],
        0.010 * S,
        matBrass,
        { embed: 0.014 * S, radialSeg: 8, parent: awningGroup }
      );
    }

    // Carved wooden croissant crest plaque perched asymmetrically on top ridge
    const crestPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.082 * S, 0.026 * S, 0.012 * S, 2, 2.4));
    const crestPlaque = markNamedPart(makeMesh('sign_crest_plaque', crestPlaqueGeo, matWoodDark));
    crestPlaque.position.set(-0.08 * S, 0.125 * S, 0.01 * S);
    crestPlaque.rotation.z = 0.04;
    awningGroup.add(crestPlaque);
    crestPlaqueGeo.dispose();

    const croissantPts = [
      [-0.058 * S, -0.010 * S, 0],
      [-0.032 * S, 0.014 * S, 0],
      [0, 0.022 * S, 0],
      [0.032 * S, 0.014 * S, 0],
      [0.058 * S, -0.010 * S, 0]
    ];
    const croissantGeo = makeTaperedTube(
      croissantPts,
      [0.010 * S, 0.020 * S, 0.024 * S, 0.020 * S, 0.010 * S],
      14,
      10
    );
    const croissant = makeMesh('sign_crest_croissant', croissantGeo, matBread);
    croissant.position.set(-0.08 * S, 0.122 * S, 0.026 * S);
    croissant.rotation.z = 0.04;
    awningGroup.add(croissant);
    croissantGeo.dispose();

    // Brass gooseneck cafe lamp arching forward over the front menu
    const armPts = [
      [0.14 * S, 0.042 * S, 0.02 * S],
      [0.14 * S, 0.165 * S, 0.08 * S],
      [0.14 * S, 0.195 * S, 0.21 * S],
      [0.14 * S, 0.135 * S, 0.28 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.012 * S, 0.010 * S, 0.009 * S, 0.009 * S], 16, 10);
    const lampArm = markNamedPart(makeMesh('sign_lamp_arm', armGeo, matBrass));
    awningGroup.add(lampArm);
    armGeo.dispose();

    const shadeGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [
        [0, 0.048 * S],
        [0.020 * S, 0.046 * S],
        [0.036 * S, 0.028 * S],
        [0.072 * S, 0.0],
        [0.066 * S, -0.006 * S],
        [0.026 * S, 0.024 * S],
        [0, 0.032 * S]
      ],
      18
    ));
    const lampShade = markNamedPart(makeMesh('sign_lamp_shade', shadeGeo, matBrass));
    lampShade.position.set(0.14 * S, 0.095 * S, 0.28 * S);
    lampShade.rotation.x = -0.22;
    awningGroup.add(lampShade);
    shadeGeo.dispose();

    const bulbGeo = makeLatheProfile(
      [
        [0, -0.030 * S],
        [0.018 * S, -0.024 * S],
        [0.022 * S, -0.008 * S],
        [0.014 * S, 0.016 * S],
        [0, 0.022 * S]
      ],
      14
    );
    const lampBulb = markNamedPart(makeMesh('sign_lamp_bulb', bulbGeo, matLampBulb, false));
    lampBulb.position.set(0.14 * S, 0.088 * S, 0.276 * S);
    lampBulb.rotation.x = -0.22;
    awningGroup.add(lampBulb);
    bulbGeo.dispose();

    topSocketY = L.apexY + 0.205 * S;
  }

  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket(
    'slot_1',
    animGroup,
    [0, L.apexY + (L.boardCenterLocalY - L.boardH * 0.52) * Math.cos(L.tiltRad), Math.abs(L.boardCenterLocalY - L.boardH * 0.52) * Math.sin(L.tiltRad) + 0.045 * S],
    [0, 0, 0],
    { accepts: ['prop_small', 'pickup'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_bakery_sign_body',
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