// Asset: urban_cash_machine | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Urban Street ATM Kiosk · Recessed Screen/Keypad Bay · Hinged Cash Shutter & Vault Door
// Stylized Vinyl-Tech Proportions · Localized Day/Night Emissives · Optional Canopy & Bollards

export const meta = {
  id: 'urban_cash_machine',
  name: 'Urban Cash Machine',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'interactive_terminal', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'atm', 'cash_machine', 'kiosk', 'finance', 'street', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed cash dispenser tray for dispensed banknotes or small pickups',
    slot_1: 'Card reader bezel entry point for smart card or NFC tap interaction',
    top_stack: 'Top center of kiosk roof or canopy for security camera, antenna, or street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'emerald_bank', 'obsidian_fintech']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    kioskHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.75,
      max: 2.35,
      step: 0.05
    },
    hasPrivacyCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyBollards: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Street ATM',
      values: {
        colorway: 'metro_blue',
        accentColor: '',
        kioskHeight: 2.05,
        hasPrivacyCanopy: true,
        hasSafetyBollards: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Bare Terminal',
      values: {
        colorway: 'obsidian_fintech',
        accentColor: '',
        kioskHeight: 1.75,
        hasPrivacyCanopy: false,
        hasSafetyBollards: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Emerald Cash Kiosk',
      values: {
        colorway: 'emerald_bank',
        accentColor: '',
        kioskHeight: 2.35,
        hasPrivacyCanopy: true,
        hasSafetyBollards: true,
        openAmount: 0.8,
        nightMode: false
      }
    },
    night_or_state: {
      label: '24H Night Fintech Terminal',
      values: {
        colorway: 'obsidian_fintech',
        accentColor: '#00E5FF',
        kioskHeight: 2.10,
        hasPrivacyCanopy: true,
        hasSafetyBollards: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Open-Top Protected ATM',
      values: {
        colorway: 'emerald_bank',
        accentColor: '#FF9E2C',
        kioskHeight: 1.90,
        hasPrivacyCanopy: false,
        hasSafetyBollards: true,
        openAmount: 0.3,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'urban_parking_meter',
    'city_bus_stop_sign',
    'street_newspaper_box',
    'illuminated_city_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'emerald_bank', 'obsidian_fintech'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const kioskHeight = clamp(options.kioskHeight, 1.75, 2.35, 2.05);
  const hasPrivacyCanopy = options.hasPrivacyCanopy !== undefined ? Boolean(options.hasPrivacyCanopy) : true;
  const hasSafetyBollards = options.hasSafetyBollards !== undefined ? Boolean(options.hasSafetyBollards) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, kioskHeight, hasPrivacyCanopy, hasSafetyBollards, openAmount, nightMode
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
    metro_blue: {
      body: '#2C5AA0',
      trim: '#353C47',
      steel: '#BCC6D2',
      accent: '#2F6FD6',
      concrete: '#7D8590',
      emissive: '#00E5FF',
      screenBg: '#0E2440',
      marqueeBg: '#163A6E',
      cash: '#4E9A5A'
    },
    emerald_bank: {
      body: '#2A6F52',
      trim: '#343D39',
      steel: '#C4CCD4',
      accent: '#3B8C5A',
      concrete: '#80878C',
      emissive: '#3FF08A',
      screenBg: '#0D2B22',
      marqueeBg: '#144D38',
      cash: '#58A864'
    },
    obsidian_fintech: {
      body: '#3C434E',
      trim: '#252A32',
      steel: '#AEB8C4',
      accent: '#D4A24C',
      concrete: '#737A84',
      emissive: '#FF9E2C',
      screenBg: '#161B24',
      marqueeBg: '#222834',
      cash: '#539E60'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = kioskHeight / 2.05;
  const plinthW = 0.98 * S;
  const plinthH = 0.08 * S;
  const plinthD = 0.88 * S;
  const baseW = 0.82 * S;
  const baseH = 0.86 * S;
  const baseD = 0.72 * S;
  const waistH = 0.045 * S;
  const upperW = 0.80 * S;
  const upperH = 0.84 * S;
  const upperD = 0.68 * S;
  const baseY0 = plinthH;
  const waistY = baseY0 + baseH + waistH * 0.5;
  const upperY0 = baseY0 + baseH + waistH;
  const upperTopY = upperY0 + upperH;
  const canopyH = 0.22 * S;
  const canopyOverhangZ = 0.28 * S;
  const topStackY = hasPrivacyCanopy ? upperTopY + canopyH : upperTopY;

  const bayW = 0.68 * S;
  const bayH = 0.68 * S;
  const bayD = 0.14 * S;
  const bayCenterY = upperY0 + upperH * 0.52;
  const bayFrontZ = upperD * 0.5 + 0.04 * S;

  const deskY = upperY0 + 0.04 * S;
  const deskDepthZ = 0.20 * S;

  const trayW = 0.34 * S;
  const trayH = 0.11 * S;
  const trayD = 0.12 * S;
  const trayCenterY = baseY0 + baseH - 0.13 * S;
  const trayFrontZ = baseD * 0.5 + 0.045 * S;
  const shutterHingeY = trayCenterY + trayH * 0.40;
  const shutterHingeZ = trayFrontZ - 0.012 * S;

  const vaultW = 0.58 * S;
  const vaultH = 0.50 * S;
  const vaultD = 0.08 * S;
  const vaultCenterY = baseY0 + 0.31 * S;
  const vaultFrontZ = baseD * 0.5 + 0.028 * S;

  const rBollard = 0.055 * S;
  const bollardH = 0.88 * S;
  const bollardX = plinthW * 0.5 + rBollard + 0.09 * S;
  const bollardZ = plinthD * 0.5 - 0.06 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    baseW, baseH, baseD, waistH,
    upperW, upperH, upperD,
    baseY0, waistY, upperY0, upperTopY,
    canopyH, canopyOverhangZ, topStackY,
    bayW, bayH, bayD, bayCenterY, bayFrontZ,
    deskY, deskDepthZ,
    trayW, trayH, trayD, trayCenterY, trayFrontZ,
    shutterHingeY, shutterHingeZ,
    vaultW, vaultH, vaultD, vaultCenterY, vaultFrontZ,
    rBollard, bollardH, bollardX, bollardZ,
    hasPrivacyCanopy, hasSafetyBollards
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const matBody = makeMat('mat_atm_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_atm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_atm_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal'
  });
  const matAccent = makeMat('mat_atm_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.48, metalness: 0.10
  });
  const matConcrete = makeMat('mat_atm_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matCash = makeMat('mat_atm_cash', 'cloth_accent', {
    color: pal.cash, roughness: 0.72, metalness: 0.02
  });
  const matGlass = makeMat('mat_atm_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_atm_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_atm_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.accent;
    ctx2d.fillRect(0, 0, w, 62);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('24H CASH ATM', 24, 32, w - 130);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w - 36, 32, 12, 0, Math.PI * 2);
    ctx2d.fill();

    const labelsL = ['WITHDRAW', 'BALANCE', 'TRANSFER'];
    const labelsR = ['FAST $50', 'FAST $100', 'RECEIPT'];
    ctx2d.font = 'bold 20px sans-serif';
    for (let i = 0; i < 3; i++) {
      const by = 104 + i * 74;
      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.fillRect(20, by, 190, 50);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, by, 190, 50);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(labelsL[i], 34, by + 26, 162);

      ctx2d.fillStyle = '#1E3A5F';
      ctx2d.fillRect(w - 210, by, 190, 50);
      ctx2d.strokeRect(w - 210, by, 190, 50);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.textAlign = 'right';
      ctx2d.fillText(labelsR[i], w - 34, by + 26, 162);
    }
    ctx2d.fillStyle = '#B8D4EE';
    ctx2d.font = '18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('INSERT CARD OR TAP NFC', w * 0.5, h - 26, w - 40);
  }, {
    width: 512, height: 384, roughness: 0.22, metalness: 0.08, transparent: false,
    emissive: '#8FD3F4', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#8FD3F4', dayEmissiveIntensity: 0.35,
    nightEmissive: '#8FD3F4', nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_atm_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATM · 24H', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CASH & CONTACTLESS', w * 0.5, h * 0.78, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.20 : 0.22,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.20
  });

  const matKeypadDecal = makeCanvasDecal('mat_atm_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 4;
    const rows = 4;
    const padX = 14;
    const padY = 12;
    const cellW = (w - padX * 2 - 24) / cols;
    const cellH = (h - padY * 2 - 24) / rows;
    const grid = [
      ['1', '2', '3', 'X'],
      ['4', '5', '6', '<'],
      ['7', '8', '9', 'OK'],
      ['*', '0', '#', '']
    ];
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const lbl = grid[r][c];
        if (!lbl) continue;
        const x = padX + c * (cellW + 8);
        const y = padY + r * (cellH + 8);
        ctx2d.fillStyle = lbl === 'X' ? '#C93B4B' : lbl === '<' ? '#E6A82E' : lbl === 'OK' ? '#3B8C5A' : '#CBD4DE';
        ctx2d.fillRect(x, y, cellW, cellH);
        ctx2d.fillStyle = c === 3 ? '#FFFFFF' : '#1E242B';
        ctx2d.fillText(lbl, x + cellW * 0.5, y + cellH * 0.5, cellW - 6);
      }
    }
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.12, transparent: false });

  const matBackPlateDecal = makeCanvasDecal('mat_atm_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333A44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E6A82E';
    ctx2d.fillRect(22, 24, w - 44, 38);
    ctx2d.fillStyle = '#1C2026';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE · SERVICE', w * 0.5, 43, w - 56);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('UNIT ID: UCM-2409', w * 0.5, 96, w - 48);
    ctx2d.fillText('240V AC · 50/60Hz', w * 0.5, 128, w - 48);
    ctx2d.fillText('ARMORED ENCLOSURE', w * 0.5, 160, w - 48);
  }, { width: 256, height: 200, roughness: 0.58, metalness: 0.18, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_atm_body) matByName.mat_atm_body.color.set(p.body);
    if (matByName.mat_atm_trim) matByName.mat_atm_trim.color.set(p.trim);
    if (matByName.mat_atm_steel) matByName.mat_atm_steel.color.set(p.steel);
    if (matByName.mat_atm_accent) matByName.mat_atm_accent.color.set(p.accent);
    if (matByName.mat_atm_concrete) matByName.mat_atm_concrete.color.set(p.concrete);
    if (matByName.mat_atm_cash) matByName.mat_atm_cash.color.set(p.cash);
    if (matByName.mat_atm_emissive) {
      matByName.mat_atm_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_atm_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_atm_emissive, gHex, 1.45);
    }
    if (matByName.mat_atm_screen_decal) {
      setDayEmissive(matByName.mat_atm_screen_decal, '#8FD3F4', 0.35);
      setNightEmissive(matByName.mat_atm_screen_decal, '#8FD3F4', 1.15);
    }
    if (matByName.mat_atm_marquee_decal) {
      setDayEmissive(matByName.mat_atm_marquee_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_atm_marquee_decal, '#FFFFFF', 1.20);
    }
  });

  // --- Primary Massing: Concrete Plinth, Armored Safe Base, Waist Collar, Upper Cabinet ---
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, 2.4);
  const plinthMesh = markNamedPart(makeMesh('atm_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, smoothVal, 0.988);
  const baseMesh = markNamedPart(makeMesh('atm_safe_base', baseGeo, matBody));
  baseMesh.position.set(0, L.baseY0 + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.022 * S, L.waistH, L.baseD + 0.022 * S, 0.012 * S, 2, 2.6));
  const waistMesh = markNamedPart(makeMesh('atm_waist_collar', waistGeo, matSteel));
  waistMesh.position.set(0, L.waistY, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const upperGeo = makeRoundedBox(L.upperW, L.upperH, L.upperD, 0.028 * S, 2, smoothVal, 0.985);
  const upperMesh = markNamedPart(makeMesh('atm_upper_cabinet', upperGeo, matBody));
  upperMesh.position.set(0, L.upperY0 + L.upperH * 0.5, -0.012 * S);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // Side accent trim strips on upper cabinet
  const sideBandGeo = makeRoundedBox(0.018 * S, L.upperH * 0.78, L.upperD * 0.74, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const band = makeMesh(`atm_side_trim_${sx > 0 ? 'l' : 'r'}`, sideBandGeo, matTrim);
    band.position.set(sx * (L.upperW * 0.5 + 0.004 * S), L.upperY0 + L.upperH * 0.5, -0.012 * S);
    animGroup.add(band);
  }
  sideBandGeo.dispose();

  // --- Recessed Upper Interaction Bay (Screen, Buttons, Card Reader, Receipt Slot) ---
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.042 * S, 0.075 * S, 0.012 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('atm_interaction_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayCenterY, L.bayFrontZ - L.bayD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const screenFrameW = 0.40 * S;
  const screenFrameH = 0.32 * S;
  const screenFrameD = 0.045 * S;
  const screenCenterX = -0.075 * S;
  const screenCenterY = L.bayCenterY + 0.08 * S;
  const screenBackZ = L.bayFrontZ - 0.072 * S;

  const screenBezelGeo = makeRecessedPanel(screenFrameW, screenFrameH, screenFrameD, 0.022 * S, 0.020 * S, 0.006 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('atm_screen_bezel', screenBezelGeo, matSteel));
  screenBezel.position.set(screenCenterX, screenCenterY, screenBackZ + screenFrameD * 0.5);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenPlateGeo = makeRoundedBox(screenFrameW - 0.048 * S, screenFrameH - 0.048 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  const screenPlate = makeMesh('atm_screen_backing', screenPlateGeo, matTrim, false);
  screenPlate.position.set(screenCenterX, screenCenterY, screenBackZ + 0.024 * S);
  animGroup.add(screenPlate);
  screenPlateGeo.dispose();

  mountSurfaceDecal('atm_screen_ui', screenPlate, matScreenDecal, [screenFrameW - 0.056 * S, screenFrameH - 0.056 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenFrameW - 0.044 * S, screenFrameH - 0.044 * S, 0.008 * S, 0.002 * S, 1, 2.8);
  const screenGlass = makeMesh('atm_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(screenCenterX, screenCenterY, screenBackZ + 0.042 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Tactile side function keys (3 left + 3 right of screen)
  const keyBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.028 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) {
      const btn = makeMesh(`atm_fn_btn_${sx > 0 ? 'l' : 'r'}_${i + 1}`, keyBtnGeo, matSteel);
      btn.position.set(
        screenCenterX + sx * (screenFrameW * 0.5 + 0.016 * S),
        screenCenterY + (0.068 - i * 0.068) * S,
        screenBackZ + 0.032 * S
      );
      animGroup.add(btn);
    }
  }
  keyBtnGeo.dispose();

  // Right-side column inside interaction bay: Card Reader, Glowing LED Ring, NFC Pad & Receipt Slot
  const colX = 0.215 * S;
  const cardBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.048 * S, 0.010 * S, 1, 2.6));
  const cardBezel = markNamedPart(makeMesh('atm_card_reader', cardBezelGeo, matSteel));
  cardBezel.position.set(colX, L.bayCenterY + 0.11 * S, screenBackZ + 0.026 * S);
  animGroup.add(cardBezel);
  cardBezelGeo.dispose();

  const cardSlotGeo = makeRoundedBox(0.082 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.8);
  const cardSlot = makeMesh('atm_card_slot_mouth', cardSlotGeo, matTrim, false);
  cardSlot.position.set(colX, L.bayCenterY + 0.11 * S, screenBackZ + 0.050 * S);
  animGroup.add(cardSlot);
  cardSlotGeo.dispose();

  const cardGlowGeo = makeRoundedBox(0.094 * S, 0.024 * S, 0.010 * S, 0.005 * S, 1, 2.6);
  const cardGlow = makeMesh('atm_card_slot_glow', cardGlowGeo, matEmissive, false);
  cardGlow.position.set(colX, L.bayCenterY + 0.145 * S, screenBackZ + 0.048 * S);
  animGroup.add(cardGlow);
  cardGlowGeo.dispose();

  // Receipt Printer Slot below card reader
  const receiptBezelGeo = makeRoundedBox(0.11 * S, 0.075 * S, 0.036 * S, 0.008 * S, 1, 2.6);
  const receiptBezel = markNamedPart(makeMesh('atm_receipt_printer', receiptBezelGeo, matSteel));
  receiptBezel.position.set(colX, L.bayCenterY - 0.045 * S, screenBackZ + 0.020 * S);
  animGroup.add(receiptBezel);
  receiptBezelGeo.dispose();

  const receiptMouthGeo = makeRoundedBox(0.076 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.8);
  const receiptMouth = makeMesh('atm_receipt_slot', receiptMouthGeo, matTrim, false);
  receiptMouth.position.set(colX, L.bayCenterY - 0.045 * S, screenBackZ + 0.038 * S);
  animGroup.add(receiptMouth);
  receiptMouthGeo.dispose();

  // --- Angled Ergonomic Keypad Desk & Privacy Side Shields ---
  const deskProfile = [
    [-0.02 * S, 0],
    [L.deskDepthZ, 0],
    [L.deskDepthZ, 0.055 * S],
    [-0.02 * S, 0.125 * S]
  ];
  const deskGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(deskProfile, L.bayW + 0.02 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const deskMesh = markNamedPart(makeMesh('atm_keypad_desk', deskGeo, matSteel));
  deskMesh.position.set(0, L.deskY, L.upperD * 0.5 - 0.015 * S);
  animGroup.add(deskMesh);
  deskGeo.dispose();

  const keypadPadGeo = makeRoundedBox(0.26 * S, 0.018 * S, 0.155 * S, 0.005 * S, 1, 2.6);
  const keypadPad = markNamedPart(makeMesh('atm_keypad_module', keypadPadGeo, matTrim));
  keypadPad.position.set(-0.04 * S, L.deskY + 0.095 * S, L.upperD * 0.5 + 0.080 * S);
  keypadPad.rotation.x = 0.305;
  animGroup.add(keypadPad);
  keypadPadGeo.dispose();

  mountSurfaceDecal('atm_keypad_keys', keypadPad, matKeypadDecal, [0.235 * S, 0.135 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: keypadPad
  });

  // Chunky privacy cowl around keypad
  const cowlGeo = makeRoundedBox(0.018 * S, 0.072 * S, 0.16 * S, 0.005 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const cowl = makeMesh(`atm_pin_guard_${sx > 0 ? 'l' : 'r'}`, cowlGeo, matTrim);
    cowl.position.set(-0.04 * S + sx * 0.142 * S, L.deskY + 0.126 * S, L.upperD * 0.5 + 0.082 * S);
    cowl.rotation.x = 0.305;
    animGroup.add(cowl);
  }
  cowlGeo.dispose();

  // Contactless NFC badge on right side of keypad desk
  const nfcPadGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.11 * S, 0.008 * S, 1, 2.4);
  const nfcPad = makeMesh('atm_nfc_pad', nfcPadGeo, matAccent);
  nfcPad.position.set(0.21 * S, L.deskY + 0.092 * S, L.upperD * 0.5 + 0.082 * S);
  nfcPad.rotation.x = 0.305;
  animGroup.add(nfcPad);
  nfcPadGeo.dispose();

  // --- Recessed Cash Dispenser Alcove + Banknote Stack + Hinged Shutter (`lid_pivot`) ---
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.022 * S, 0.085 * S, 0.008 * S, { upAxis: '+z' });
  const trayMesh = markNamedPart(makeMesh('atm_cash_tray', trayGeo, matTrim));
  trayMesh.position.set(0, L.trayCenterY, L.trayFrontZ - L.trayD * 0.5);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Stylized fanned banknote stack inside the recessed tray
  const billGeo = makeRoundedBox(0.155 * S, 0.014 * S, 0.075 * S, 0.003 * S, 1, 2.8);
  for (let b = 0; b < 3; b++) {
    const bill = makeMesh(`atm_banknote_${b + 1}`, billGeo, matCash);
    bill.position.set((b - 1) * 0.012 * S, L.trayCenterY - 0.022 * S + b * 0.012 * S, L.trayFrontZ - 0.048 * S + b * 0.006 * S);
    bill.rotation.y = (b - 1) * 0.08;
    animGroup.add(bill);
  }
  billGeo.dispose();

  const billBandGeo = makeRoundedBox(0.032 * S, 0.044 * S, 0.080 * S, 0.004 * S, 1, 2.6);
  const billBand = makeMesh('atm_banknote_band', billBandGeo, matAccent);
  billBand.position.set(0, L.trayCenterY - 0.010 * S, L.trayFrontZ - 0.042 * S);
  animGroup.add(billBand);
  billBandGeo.dispose();

  // Primary Hinge Mechanism: Cash Dispenser Shutter (`lid_pivot` at upper-rear rim of tray)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.shutterHingeY, L.shutterHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.35, 0, 0] });

  const shutterH = L.trayH - 0.026 * S;
  const shutterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW - 0.032 * S, shutterH, 0.016 * S, 0.004 * S, 1, 2.8));
  const shutterMesh = markNamedPart(makeMesh('atm_cash_shutter', shutterGeo, matSteel));
  shutterMesh.position.set(0, -shutterH * 0.5, 0.010 * S);
  lidOffset.add(shutterMesh);
  shutterGeo.dispose();

  const shutterLipGeo = makeRoundedBox(L.trayW * 0.46, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6);
  const shutterLip = makeMesh('atm_shutter_lip', shutterLipGeo, matAccent);
  shutterLip.position.set(0, -shutterH + 0.010 * S, 0.022 * S);
  lidOffset.add(shutterLip);
  shutterLipGeo.dispose();

  // --- Secondary Hinge Mechanism: Lower Armored Vault Service Door (`door_l_pivot`) ---
  const vaultJambGeo = makeRecessedPanel(L.vaultW, L.vaultH, L.vaultD, 0.032 * S, 0.052 * S, 0.008 * S, { upAxis: '+z' });
  const vaultJamb = markNamedPart(makeMesh('atm_vault_jamb', vaultJambGeo, matTrim));
  vaultJamb.position.set(0, L.vaultCenterY, L.vaultFrontZ - L.vaultD * 0.5);
  animGroup.add(vaultJamb);
  vaultJambGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.vaultW * 0.5 + 0.022 * S, L.vaultCenterY, L.vaultFrontZ - 0.010 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: 0
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, 0, 0] });

  const vaultDoorW = L.vaultW - 0.052 * S;
  const vaultDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(vaultDoorW, L.vaultH - 0.052 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const vaultDoor = markNamedPart(makeMesh('atm_vault_door', vaultDoorGeo, matBody));
  vaultDoor.position.set(vaultDoorW * 0.5 + 0.004 * S, 0, 0.012 * S);
  doorLOffset.add(vaultDoor);
  vaultDoorGeo.dispose();

  const rDial = 0.042 * S;
  const dialGeo = makeLatheProfile([
    [0, 0],
    [rDial, 0],
    [rDial, 0.016 * S],
    [rDial * 0.72, 0.028 * S],
    [0, 0.028 * S]
  ], 16);
  const dialMesh = makeMesh('atm_vault_dial', dialGeo, matSteel);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(vaultDoorW * 0.68, 0.04 * S, 0.024 * S);
  doorLOffset.add(dialMesh);
  dialGeo.dispose();

  const handleBar = makeStrutBetween(
    'atm_vault_handle',
    [vaultDoorW * 0.86, -0.09 * S, 0.036 * S],
    [vaultDoorW * 0.86, 0.09 * S, 0.036 * S],
    0.011 * S, matSteel, { parent: doorLOffset }
  );
  handleBar.castShadow = true;

  // --- Top Roof Detail & Optional Overhanging Privacy Canopy (`hasPrivacyCanopy`) ---
  const roofCapGeo = makeRoundedBox(L.upperW + 0.032 * S, 0.045 * S, L.upperD + 0.032 * S, 0.014 * S, 2, 2.4);
  const roofCap = markNamedPart(makeMesh('atm_roof_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.upperTopY + 0.016 * S, -0.012 * S);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  if (L.hasPrivacyCanopy) {
    const hoodProfile = [
      [-L.upperD * 0.52, 0],
      [L.upperD * 0.50 + L.canopyOverhangZ, 0.03 * S],
      [L.upperD * 0.50 + L.canopyOverhangZ + 0.02 * S, L.canopyH * 0.85],
      [L.upperD * 0.35, L.canopyH],
      [-L.upperD * 0.52, L.canopyH * 0.92]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodProfile, L.upperW + 0.08 * S, 0.016 * S, {
      axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const canopyMesh = markNamedPart(makeMesh('atm_privacy_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.upperTopY + 0.012 * S, -0.012 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    const marqueeGeo = makeRoundedBox(L.upperW - 0.04 * S, L.canopyH * 0.62, 0.026 * S, 0.008 * S, 1, 2.6);
    const marqueeBox = markNamedPart(makeMesh('atm_marquee_lightbox', marqueeGeo, matTrim));
    marqueeBox.position.set(0, L.upperTopY + L.canopyH * 0.50, L.upperD * 0.5 + L.canopyOverhangZ + 0.010 * S);
    animGroup.add(marqueeBox);
    marqueeGeo.dispose();

    mountSurfaceDecal('atm_marquee_sign', marqueeBox, matMarqueeDecal, [L.upperW - 0.08 * S, L.canopyH * 0.50], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Under-canopy localized LED downlight strip
    const downlightGeo = makeRoundedBox(L.upperW * 0.72, 0.014 * S, 0.045 * S, 0.005 * S, 1, 2.6);
    const downlight = makeMesh('atm_canopy_downlight', downlightGeo, matEmissive, false);
    downlight.position.set(0, L.upperTopY + 0.022 * S, L.upperD * 0.5 + L.canopyOverhangZ * 0.48);
    animGroup.add(downlight);
    downlightGeo.dispose();

    // Translucent side privacy wings hanging cleanly from canopy flanks
    const wingGeo = makeRoundedBox(0.014 * S, 0.62 * S, L.canopyOverhangZ * 0.88, 0.005 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`atm_privacy_wing_${sx > 0 ? 'l' : 'r'}`, wingGeo, matGlass, false);
      wing.position.set(sx * (L.upperW * 0.5 + 0.026 * S), L.upperTopY - 0.28 * S, L.upperD * 0.5 + L.canopyOverhangZ * 0.42);
      animGroup.add(wing);
    }
    wingGeo.dispose();
  }

  // Asymmetric Hero Accents: Top-Right Security Dome Camera + Back-Left Cellular Antenna
  const rCam = 0.046 * S;
  const camBaseGeo = makeLatheProfile([
    [0, 0],
    [rCam * 1.15, 0],
    [rCam * 1.05, 0.025 * S],
    [rCam * 0.92, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const camBase = markNamedPart(makeMesh('atm_security_cam_base', camBaseGeo, matSteel));
  camBase.position.set(-L.upperW * 0.34, L.topStackY + 0.004 * S, L.upperD * 0.28);
  animGroup.add(camBase);
  camBaseGeo.dispose();

  const camDomeGeo = makeLatheProfile([
    [0, 0],
    [rCam * 0.82, 0],
    [rCam * 0.72, rCam * 0.48],
    [rCam * 0.38, rCam * 0.78],
    [0, rCam * 0.86]
  ], 14);
  const camDome = makeMesh('atm_security_cam_dome', camDomeGeo, matTrim);
  camDome.position.set(-L.upperW * 0.34, L.topStackY + 0.032 * S, L.upperD * 0.28);
  animGroup.add(camDome);
  camDomeGeo.dispose();

  const antX = L.upperW * 0.36;
  const antZ = -L.upperD * 0.32;
  makeStrutBetween(
    'atm_roof_antenna',
    [antX, L.topStackY - 0.01 * S, antZ],
    [antX + 0.025 * S, L.topStackY + 0.26 * S, antZ - 0.02 * S],
    [0.012 * S, 0.006 * S], matTrim, { parent: animGroup }
  );

  // --- Back-3/4 Polish: Rear Cooling Louvers, Service Placard & Armored Power Conduit ---
  const backZ = -L.upperD * 0.5 - 0.012 * S;
  const louverFrameGeo = makeRecessedPanel(0.50 * S, 0.24 * S, 0.042 * S, 0.024 * S, 0.024 * S, 0.006 * S, { upAxis: '-z' });
  const louverFrame = markNamedPart(makeMesh('atm_rear_vent_frame', louverFrameGeo, matTrim));
  louverFrame.position.set(0, L.upperY0 + L.upperH * 0.70, backZ - 0.014 * S);
  animGroup.add(louverFrame);
  louverFrameGeo.dispose();

  const slatGeo = makeRoundedBox(0.42 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.8);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`atm_rear_louver_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.upperY0 + L.upperH * 0.62 + i * 0.044 * S, backZ - 0.018 * S);
    slat.rotation.x = 0.42;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const backPlateGeo = makeRoundedBox(0.36 * S, 0.28 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const backPlate = markNamedPart(makeMesh('atm_rear_service_plate', backPlateGeo, matSteel));
  backPlate.position.set(0, L.baseY0 + L.baseH * 0.56, -L.baseD * 0.5 - 0.006 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  mountSurfaceDecal('atm_rear_placard', backPlate, matBackPlateDecal, [0.32 * S, 0.24 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [L.baseW * 0.34, L.upperY0 + 0.18 * S, backZ - 0.020 * S],
    [L.baseW * 0.34, L.baseY0 + 0.16 * S, -L.baseD * 0.5 - 0.032 * S],
    [L.baseW * 0.34, L.plinthH + 0.02 * S, -L.baseD * 0.5 - 0.032 * S]
  ], 0.018 * S, 12, 8);
  const conduitMesh = makeMesh('atm_rear_conduit', conduitGeo, matSteel);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- Optional Structure Knob 2: Twin Safety Bollards & Side Receipt Waste Bin (`hasSafetyBollards`) ---
  const bollardNodes = [];
  if (L.hasSafetyBollards) {
    const bollardGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.48, 0],
      [L.rBollard * 1.48, 0.028 * S],
      [L.rBollard, 0.038 * S],
      [L.rBollard, L.bollardH - L.rBollard * 0.9],
      [L.rBollard * 0.72, L.bollardH - L.rBollard * 0.25],
      [0, L.bollardH]
    ], 16);
    const stripeGeo = makeLatheProfile([
      [0, 0],
      [L.rBollard * 1.07, 0],
      [L.rBollard * 1.07, 0.065 * S],
      [0, 0.065 * S]
    ], 16);

    for (const sx of [-1, 1]) {
      const bMesh = markNamedPart(makeMesh(`atm_bollard_${sx > 0 ? 'l' : 'r'}`, bollardGeo, matSteel));
      bMesh.position.set(sx * L.bollardX, 0, L.bollardZ);
      animGroup.add(bMesh);
      bollardNodes.push(bMesh);

      const stripe = makeMesh(`atm_bollard_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matAccent);
      stripe.position.set(sx * L.bollardX, L.bollardH * 0.72, L.bollardZ);
      animGroup.add(stripe);
    }
    bollardGeo.dispose();
    stripeGeo.dispose();

    // Side-mounted receipt waste bin on right flank (-X) for functional asymmetry
    const binW = 0.17 * S;
    const binH = 0.42 * S;
    const binD = 0.26 * S;
    const binGeo = makeRecessedPanel(binW, binH, binD, 0.018 * S, binH * 0.78, 0.008 * S, { upAxis: '+y' });
    const binMesh = markNamedPart(makeMesh('atm_receipt_bin', binGeo, matTrim));
    binMesh.position.set(-L.baseW * 0.5 - binW * 0.5 - 0.012 * S, L.baseY0 + 0.44 * S, 0.08 * S);
    animGroup.add(binMesh);
    binGeo.dispose();

    const binBracketGeo = makeRoundedBox(0.036 * S, 0.06 * S, binD * 0.76, 0.005 * S, 1, 2.6);
    const binBracket = makeMesh('atm_bin_bracket', binBracketGeo, matSteel);
    binBracket.position.set(-L.baseW * 0.5 - 0.008 * S, L.baseY0 + 0.44 * S, 0.08 * S);
    animGroup.add(binBracket);
    binBracketGeo.dispose();
  }

  // --- Standard Strongly-Bound Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.trayCenterY, L.trayFrontZ - 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [colX, L.bayCenterY + 0.11 * S, screenBackZ + 0.056 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, baseMesh, upperMesh, bayMesh, deskMesh], {
    name: 'col_atm_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bollardNodes.length === 2) {
    addAutoCollider(bollardNodes[0], { name: 'col_bollard_l', type: 'capsule', parentNode: animGroup, layer: 'prop' });
    addAutoCollider(bollardNodes[1], { name: 'col_bollard_r', type: 'capsule', parentNode: animGroup, layer: 'prop' });
  }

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