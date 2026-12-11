// Asset: urban_vending_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized urban vending unit with illuminated showcase bay, articulated pickup flap, and optional canopy + side recycling bin.

export const meta = {
  id: 'urban_vending_unit',
  name: 'Urban Vending Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'item_dispenser', 'customizable_colorway'],
  sceneTags: ['urban', 'vending', 'kiosk', 'street', 'prop', 'retro_tech', 'dispenser'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pickup chute bay for dispensed beverage cans or small pickups',
    top_stack: 'Top cabinet roof deck for rooftop signage, compact AC units, or small props',
    slot_1: 'Side service ledge / bin top for placing cups, tokens, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_crimson',
      options: ['tokyo_crimson', 'metro_cobalt', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.88,
      max: 1.28,
      step: 0.04
    },
    hasSideBinAndCanopy: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tokyo Crimson Hero',
      values: { colorway: 'tokyo_crimson', accentColor: '', unitWidth: 1.06, hasSideBinAndCanopy: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Kiosk',
      values: { colorway: 'mint_retro', accentColor: '', unitWidth: 0.88, hasSideBinAndCanopy: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Metro Station Unit',
      values: { colorway: 'metro_cobalt', accentColor: '', unitWidth: 1.28, hasSideBinAndCanopy: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Neon Dispenser',
      values: { colorway: 'tokyo_crimson', accentColor: '#00E5FF', unitWidth: 1.10, hasSideBinAndCanopy: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Cobalt',
      values: { colorway: 'metro_cobalt', accentColor: '#FF9E2C', unitWidth: 1.18, hasSideBinAndCanopy: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'street_recycling_bin',
    'retro_arcade_cabinet',
    'neon_street_signpost',
    'urban_payphone_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_crimson', 'metro_cobalt', 'mint_retro'], 'tokyo_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.88, 1.28, 1.06);
  const hasSideBinAndCanopy = options.hasSideBinAndCanopy !== undefined ? Boolean(options.hasSideBinAndCanopy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasSideBinAndCanopy, openAmount, nightMode, scale: scaleVal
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
    tokyo_crimson: {
      body: '#C93B4B',
      panel: '#FFF6E5',
      trim: '#353C46',
      metal: '#B8C4D0',
      canA: '#2F6FD6',
      canB: '#FF9E2C',
      canC: '#3B8C5A',
      bin: '#4A5564',
      emissive: '#00E5FF',
      marqueeBg: '#FFF6E5',
      marqueeInk: '#C93B4B'
    },
    metro_cobalt: {
      body: '#2F6FD6',
      panel: '#EEF5FB',
      trim: '#2B313B',
      metal: '#C2CDD8',
      canA: '#C93B4B',
      canB: '#F2B83B',
      canC: '#38B2AC',
      bin: '#3E4B5B',
      emissive: '#FF9E2C',
      marqueeBg: '#EEF5FB',
      marqueeInk: '#2F6FD6'
    },
    mint_retro: {
      body: '#4FA88C',
      panel: '#FFF6E5',
      trim: '#3D3734',
      metal: '#C9C3B8',
      canA: '#E05A47',
      canB: '#F2B83B',
      canC: '#2F6FD6',
      bin: '#52635D',
      emissive: '#FF3B6B',
      marqueeBg: '#FFF6E5',
      marqueeInk: '#2E6F5A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_crimson;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const bodyW = unitWidth * S;
  const bodyH = 1.78 * S;
  const bodyD = 0.74 * S;
  const footH = 0.068 * S;
  const plinthH = 0.11 * S;
  const frontModuleD = 0.17 * S;
  const rearCoreD = bodyD - frontModuleD;
  const rearCoreZ = -frontModuleD * 0.5;
  const rearFrontZ = rearCoreZ + rearCoreD * 0.5;
  const frontFaceZ = rearFrontZ + frontModuleD;
  const backFaceZ = rearCoreZ - rearCoreD * 0.5;

  const marqueeH = 0.21 * S;
  const marqueeY = footH + bodyH + marqueeH * 0.5 - 0.015 * S;
  const roofTopY = footH + bodyH;

  const ctrlW = Math.max(0.26 * S, bodyW * 0.29);
  const displayW = bodyW - ctrlW - 0.055 * S;
  const displayH = 0.94 * S;
  const displayX = (bodyW * 0.5) - 0.025 * S - displayW * 0.5;
  const displayY = footH + bodyH - 0.06 * S - displayH * 0.5;

  const ctrlX = -(bodyW * 0.5) + 0.025 * S + ctrlW * 0.5;
  const ctrlH = 0.94 * S;
  const ctrlY = displayY;

  const chuteW = displayW * 0.92;
  const chuteH = 0.34 * S;
  const chuteX = displayX;
  const chuteY = footH + plinthH + 0.09 * S + chuteH * 0.5;
  const flapHingeY = chuteY + chuteH * 0.5 - 0.042 * S;
  const flapHingeZ = frontFaceZ - 0.030 * S;

  const binW = 0.34 * S;
  const binH = 0.78 * S;
  const binD = 0.42 * S;
  const binX = -bodyW * 0.5 - binW * 0.5 - 0.032 * S;
  const binZ = 0.04 * S;

  const cansPerShelf = clampInt(Math.round((displayW / S) * 5.2), 3, 6, 4);
  const rCan = 0.032 * S;
  const canH = 0.118 * S;
  const rFoot = 0.042 * S;
  const rButton = 0.014 * S;
  const rHole = 0.058 * S;
  const rConduit = 0.015 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, plinthH,
    frontModuleD, rearCoreD, rearCoreZ, rearFrontZ, frontFaceZ, backFaceZ,
    marqueeH, marqueeY, roofTopY,
    ctrlW, ctrlH, ctrlX, ctrlY,
    displayW, displayH, displayX, displayY,
    chuteW, chuteH, chuteX, chuteY, flapHingeY, flapHingeZ,
    binW, binH, binD, binX, binZ,
    cansPerShelf, rCan, canH, rFoot, rButton, rHole, rConduit,
    hasSideBinAndCanopy
  });

  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.14,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matPanel = makeMat('mat_vending_panel', 'secondary_trim', {
    color: pal.panel,
    roughness: 0.46,
    metalness: 0.05
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.78,
    metalness: 0.08,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_vending_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBin = makeMat('mat_vending_bin', 'secondary_trim', {
    color: pal.bin,
    roughness: 0.64,
    metalness: 0.18,
    microKind: 'panel_lines'
  });
  const matCanA = makeMat('mat_can_a', 'primary_surface', { color: pal.canA, roughness: 0.30, metalness: 0.42 });
  const matCanB = makeMat('mat_can_b', 'primary_surface', { color: pal.canB, roughness: 0.30, metalness: 0.42 });
  const matCanC = makeMat('mat_can_c', 'primary_surface', { color: pal.canC, roughness: 0.30, metalness: 0.42 });
  const matGlass = makeMat('mat_vending_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_vending_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matWarmLed = makeMat('mat_vending_warm_led', 'emissive_core', {
    color: '#FFF6E5',
    roughness: 0.18,
    metalness: 0.05,
    emissive: '#FFE4B5',
    emissiveIntensity: nightMode ? 1.15 : 0.25,
    dayEmissive: '#FFE4B5',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFE4B5',
    nightEmissiveIntensity: 1.15
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.marqueeInk;
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.strokeStyle = pal.marqueeInk;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 24, w - 28, h - 48);
    ctx2d.fillStyle = pal.marqueeInk;
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('COLD DRINKS · 24H', w * 0.5, h * 0.52, w - 64);
  }, {
    width: 512,
    height: 128,
    roughness: 0.28,
    metalness: 0.04,
    transparent: false,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFF2DC',
    nightEmissiveIntensity: 0.92
  });

  const matLcdDecal = makeCanvasDecal('mat_lcd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('READY  ¥150', w * 0.5, h * 0.42, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TAP CARD / COIN', w * 0.5, h * 0.76, w - 32);
  }, {
    width: 256,
    height: 128,
    roughness: 0.18,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.24,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matBackStencil = makeCanvasDecal('mat_rear_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(10, 10, w - 20, 22);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION · 220V', w * 0.5, 21, w - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UNIT UV-09', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.12 });

  const matRecycleDecal = makeCanvasDecal('mat_recycle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 26, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PET', w * 0.5, h * 0.43, 46);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('RECYCLE', w * 0.5, h * 0.80, w - 36);
  }, { width: 192, height: 192, roughness: 0.42, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_crimson;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.body);
    if (matByName.mat_vending_panel) matByName.mat_vending_panel.color.set(p.panel);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_metal) matByName.mat_vending_metal.color.set(p.metal);
    if (matByName.mat_vending_bin) matByName.mat_vending_bin.color.set(p.bin);
    if (matByName.mat_can_a) matByName.mat_can_a.color.set(p.canA);
    if (matByName.mat_can_b) matByName.mat_can_b.color.set(p.canB);
    if (matByName.mat_can_c) matByName.mat_can_c.color.set(p.canC);
    if (matByName.mat_vending_emissive) {
      matByName.mat_vending_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_vending_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_vending_emissive, gHex, 1.40);
    }
    if (matByName.mat_vending_warm_led) {
      setDayEmissive(matByName.mat_vending_warm_led, '#FFE4B5', 0.25);
      setNightEmissive(matByName.mat_vending_warm_led, '#FFE4B5', 1.15);
    }
    if (matByName.mat_marquee_sign) {
      setDayEmissive(matByName.mat_marquee_sign, '#FFFFFF', 0.12);
      setNightEmissive(matByName.mat_marquee_sign, '#FFF2DC', 0.92);
    }
    if (matByName.mat_lcd_screen) {
      setDayEmissive(matByName.mat_lcd_screen, gHex, 0.24);
      setNightEmissive(matByName.mat_lcd_screen, gHex, 1.10);
    }
  });

  // 1. Leveling Feet & Kickplate Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.05, 0], [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.68, L.footH * 0.55], [L.rFoot * 0.68, L.footH + 0.015 * S], [0, L.footH + 0.015 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.095 * S), 0, sz * (L.bodyD * 0.5 - 0.105 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.03 * S, L.plinthH, L.bodyD - 0.03 * S, 0.014 * S, 1, 2.5));
  const plinthMesh = markNamedPart(makeMesh('vending_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Rear Cabinet Shell & Front Facade Surround
  const rearCoreGeo = makeRoundedBox(L.bodyW, L.bodyH, L.rearCoreD, 0.038 * S, 2, 2.35);
  const rearCoreMesh = markNamedPart(makeMesh('vending_cabinet_core', rearCoreGeo, matBody));
  rearCoreMesh.position.set(0, L.footH + L.bodyH * 0.5, L.rearCoreZ);
  animGroup.add(rearCoreMesh);
  rearCoreGeo.dispose();

  // Front lower kick apron & side jambs framing the recessed modules
  const lowerApronH = L.chuteY - L.chuteH * 0.5 - L.footH;
  const lowerApronGeo = makeRoundedBox(L.bodyW - 0.016 * S, lowerApronH + 0.02 * S, L.frontModuleD - 0.012 * S, 0.016 * S, 1, 2.4);
  const lowerApron = makeMesh('vending_front_apron', lowerApronGeo, matBody);
  lowerApron.position.set(0, L.footH + lowerApronH * 0.5, L.rearFrontZ + (L.frontModuleD - 0.012 * S) * 0.5);
  animGroup.add(lowerApron);
  lowerApronGeo.dispose();

  const midDividerH = (L.displayY - L.displayH * 0.5) - (L.chuteY + L.chuteH * 0.5);
  if (midDividerH > 0.02 * S) {
    const midDividerGeo = makeRoundedBox(L.bodyW - 0.016 * S, midDividerH + 0.024 * S, L.frontModuleD - 0.016 * S, 0.014 * S, 1, 2.4);
    const midDivider = makeMesh('vending_mid_divider', midDividerGeo, matBody);
    midDivider.position.set(0, (L.chuteY + L.chuteH * 0.5) + midDividerH * 0.5, L.rearFrontZ + (L.frontModuleD - 0.016 * S) * 0.5);
    animGroup.add(midDivider);
    midDividerGeo.dispose();
  }

  const sideBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.bodyH * 0.88, 0.044 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`vending_side_bumper_${sx > 0 ? 'l' : 'r'}`, sideBumperGeo, matTrim);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.5, L.rearFrontZ + 0.01 * S);
    animGroup.add(bumper);
  }
  sideBumperGeo.dispose();

  // 3. Recessed Illuminated Product Showcase Bay
  const displayBayGeo = makeRecessedPanel(L.displayW, L.displayH, L.frontModuleD, 0.038 * S, 0.135 * S, 0.012 * S, { face: '+z' });
  const displayBay = markNamedPart(makeMesh('vending_display_bay', displayBayGeo, matPanel));
  displayBay.position.set(L.displayX, L.displayY, L.rearFrontZ + L.frontModuleD * 0.5);
  animGroup.add(displayBay);
  displayBayGeo.dispose();

  const displayLedGeo = makeRoundedBox(L.displayW - 0.11 * S, 0.020 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  const displayLed = makeMesh('vending_display_led', displayLedGeo, matWarmLed, false);
  displayLed.position.set(L.displayX, L.displayY + L.displayH * 0.5 - 0.052 * S, L.frontFaceZ - 0.058 * S);
  animGroup.add(displayLed);
  displayLedGeo.dispose();

  // Shelves & Stocked Beverage Cans (Lathe with watertight caps)
  const shelfW = L.displayW - 0.095 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.018 * S, 0.105 * S, 0.004 * S, 1, 2.5));
  const railGeo = makeRoundedBox(shelfW - 0.01 * S, 0.024 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  const canGeo = makeLatheProfile([
    [0, 0], [L.rCan * 0.84, 0], [L.rCan, 0.012 * S],
    [L.rCan, L.canH - 0.016 * S], [L.rCan * 0.80, L.canH], [0, L.canH]
  ], 10);
  const canMats = [matCanA, matCanB, matCanC];
  const shelfRows = 3;
  const shelfSpanY = L.displayH - 0.18 * S;

  for (let row = 0; row < shelfRows; row++) {
    const sy = (L.displayY - L.displayH * 0.5 + 0.08 * S) + (row / shelfRows) * shelfSpanY;
    const shelf = makeMesh(`vending_shelf_${row + 1}`, shelfGeo, matMetal);
    shelf.position.set(L.displayX, sy, L.frontFaceZ - 0.085 * S);
    animGroup.add(shelf);

    const rail = makeMesh(`vending_price_rail_${row + 1}`, railGeo, matTrim);
    rail.position.set(L.displayX, sy + 0.004 * S, L.frontFaceZ - 0.032 * S);
    animGroup.add(rail);

    const canStepX = (shelfW - 0.06 * S) / L.cansPerShelf;
    for (let col = 0; col < L.cansPerShelf; col++) {
      const cx = L.displayX - (shelfW - 0.06 * S) * 0.5 + canStepX * (col + 0.5);
      const canMat = canMats[(row + col) % canMats.length];
      const can = makeMesh(`vending_can_${row + 1}_${col + 1}`, canGeo, canMat);
      can.position.set(cx, sy + 0.009 * S, L.frontFaceZ - 0.082 * S);
      animGroup.add(can);
    }
  }
  shelfGeo.dispose(); railGeo.dispose();

  // Clear Showcase Glass Pane (strictly in front of cans & rails)
  const glassGeo = makeRoundedBox(L.displayW - 0.072 * S, L.displayH - 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const glassPane = markNamedPart(makeMesh('vending_showcase_glass', glassGeo, matGlass, false));
  glassPane.position.set(L.displayX, L.displayY, L.frontFaceZ - 0.014 * S);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // 4. Right-Side Payment & Control Column
  const ctrlBoxGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.frontModuleD, 0.026 * S, 0.032 * S, 0.009 * S, { face: '+z' });
  const ctrlBox = markNamedPart(makeMesh('vending_control_panel', ctrlBoxGeo, matTrim));
  ctrlBox.position.set(L.ctrlX, L.ctrlY, L.rearFrontZ + L.frontModuleD * 0.5);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  const lcdBezelGeo = makeRoundedBox(L.ctrlW - 0.072 * S, 0.135 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const lcdBezel = makeMesh('vending_lcd_bezel', lcdBezelGeo, matMetal);
  lcdBezel.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.30, L.frontFaceZ - 0.024 * S);
  animGroup.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('vending_lcd_display', lcdBezel, matLcdDecal, [L.ctrlW - 0.095 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Tactile 2x3 Selection Keypad + Glowing Confirm Key
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rButton * 2.1, L.rButton * 1.5, 0.022 * S, 0.004 * S, 1, 2.6));
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const isConfirm = r === 2 && c === 1;
      const btn = makeMesh(`vending_key_${r + 1}_${c + 1}`, btnGeo, isConfirm ? matEmissive : matPanel, !isConfirm);
      btn.position.set(
        L.ctrlX + (c === 0 ? -0.036 * S : 0.036 * S),
        L.ctrlY + 0.06 * S - r * 0.048 * S,
        L.frontFaceZ - 0.022 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Coin Slot, Bill Acceptor & Articulated Coin-Return Lever
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW - 0.08 * S, 0.16 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const coinPlate = makeMesh('vending_coin_plate', coinPlateGeo, matMetal);
  coinPlate.position.set(L.ctrlX, L.ctrlY - 0.19 * S, L.frontFaceZ - 0.024 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const billGlowGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.016 * S, 0.003 * S, 1, 2.5);
  const billGlow = makeMesh('vending_bill_slot_glow', billGlowGeo, matEmissive, false);
  billGlow.position.set(L.ctrlX - 0.015 * S, L.ctrlY - 0.15 * S, L.frontFaceZ - 0.012 * S);
  animGroup.add(billGlow);
  billGlowGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlX + 0.048 * S, L.ctrlY - 0.22 * S, L.frontFaceZ - 0.014 * S], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 35] },
    defaultOpenRatio: 0
  }));
  const leverHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const leverHandle = makeMesh('vending_return_lever', leverHandleGeo, matBody);
  leverHandle.position.set(0, -0.014 * S, 0.012 * S);
  leverPivot.add(leverHandle);
  leverHandleGeo.dispose();

  // Lower-right Maintenance Panel under Control Column
  const lowerRightH = L.chuteH;
  const lowerRightGeo = makeRoundedBox(L.ctrlW, lowerRightH, L.frontModuleD - 0.018 * S, 0.014 * S, 1, 2.4);
  const lowerRight = makeMesh('vending_service_panel', lowerRightGeo, matBody);
  lowerRight.position.set(L.ctrlX, L.chuteY, L.rearFrontZ + (L.frontModuleD - 0.018 * S) * 0.5);
  animGroup.add(lowerRight);
  lowerRightGeo.dispose();

  // 5. Recessed Lower Pickup Chute Bay & Hinged Pickup Flap (door_l_pivot)
  const chuteBayGeo = makeRecessedPanel(L.chuteW, L.chuteH, L.frontModuleD, 0.034 * S, 0.13 * S, 0.010 * S, { face: '+z' });
  const chuteBay = markNamedPart(makeMesh('vending_chute_bay', chuteBayGeo, matTrim));
  chuteBay.position.set(L.chuteX, L.chuteY, L.rearFrontZ + L.frontModuleD * 0.5);
  animGroup.add(chuteBay);
  chuteBayGeo.dispose();

  // Dispensed Can resting inside chute bay
  const dispensedCan = markNamedPart(makeMesh('vending_dispensed_can', canGeo, matCanB));
  dispensedCan.rotation.z = Math.PI * 0.5;
  dispensedCan.position.set(L.chuteX + 0.04 * S, L.chuteY - L.chuteH * 0.5 + 0.034 * S + L.rCan, L.frontFaceZ - 0.088 * S);
  animGroup.add(dispensedCan);
  canGeo.dispose();

  // Hinged Pickup Flap (Zeroed Rest Pose, opens outward & upward around -X)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.chuteX, L.flapHingeY, L.flapHingeZ], {
    role: 'pickup_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [-openAmount * 1.18, 0, 0] });

  const flapW = L.chuteW - 0.078 * S;
  const flapH = L.chuteH - 0.082 * S;
  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW, flapH, 0.022 * S, 0.006 * S, 1, 2.5));
  const flapMesh = markNamedPart(makeMesh('vending_pickup_flap', flapGeo, matMetal));
  flapMesh.position.set(0, -flapH * 0.5, 0.006 * S);
  doorOffset.add(flapMesh);
  flapGeo.dispose();

  const flapGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(flapW * 0.42, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const flapGrip = makeMesh('vending_flap_handle', flapGripGeo, matBody);
  flapGrip.position.set(0, -flapH + 0.038 * S, 0.022 * S);
  doorOffset.add(flapGrip);
  flapGripGeo.dispose();

  // 6. Illuminated Top Marquee Crown
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.024 * S, L.marqueeH, L.bodyD * 0.56, 0.024 * S, 2, 2.4));
  const marqueeMesh = markNamedPart(makeMesh('vending_marquee_crown', marqueeGeo, matTrim));
  marqueeMesh.position.set(0, L.marqueeY, L.frontFaceZ - L.bodyD * 0.28 + 0.008 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('vending_marquee_banner', marqueeMesh, matMarqueeDecal, [L.bodyW - 0.06 * S, L.marqueeH - 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Top-Down Rooftop Condenser & Lifting Lugs
  const acUnitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, 0.14 * S, 0.28 * S, 0.016 * S, 1, 2.5));
  const acUnit = markNamedPart(makeMesh('vending_roof_condenser', acUnitGeo, matMetal));
  acUnit.position.set(L.bodyW * 0.14, L.roofTopY + 0.065 * S, L.backFaceZ + 0.18 * S);
  animGroup.add(acUnit);
  acUnitGeo.dispose();

  const finGeo = makeRoundedBox(L.bodyW * 0.40, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.5);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`vending_roof_fin_${fi + 1}`, finGeo, matTrim);
    fin.position.set(L.bodyW * 0.14, L.roofTopY + 0.136 * S, L.backFaceZ + 0.10 * S + fi * 0.052 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 8. Back-3/4 Industrial Details (Vent Louvers, Service Hatch, Power Conduit, Stencil)
  const ventW = L.bodyW * 0.68;
  const ventH = 0.44 * S;
  const ventBoxGeo = makeRecessedPanel(ventW, ventH, 0.055 * S, 0.032 * S, 0.032 * S, 0.008 * S, { face: '-z' });
  const ventBox = markNamedPart(makeMesh('vending_rear_vent_bay', ventBoxGeo, matTrim));
  ventBox.position.set(0, L.footH + 0.44 * S, L.backFaceZ - 0.018 * S);
  animGroup.add(ventBox);
  ventBoxGeo.dispose();

  const louverGeo = makeRoundedBox(ventW - 0.072 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 5; li++) {
    const louver = makeMesh(`vending_rear_louver_${li + 1}`, louverGeo, matMetal);
    louver.rotation.x = 0.32;
    louver.position.set(0, L.footH + 0.29 * S + li * 0.074 * S, L.backFaceZ - 0.028 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, 0.56 * S, 0.028 * S, 0.010 * S, 1, 2.5));
  const rearHatch = makeMesh('vending_rear_hatch', rearHatchGeo, matPanel);
  rearHatch.position.set(0, L.footH + 1.24 * S, L.backFaceZ - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  mountSurfaceDecal('vending_rear_caution_decal', rearHatch, matBackStencil, [L.bodyW * 0.34, 0.18 * S], {
    face: '-z',
    offsetUV: [0, 0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitPts = [
    [L.bodyW * 0.32, L.footH + 0.32 * S, L.backFaceZ + 0.01 * S],
    [L.bodyW * 0.36, L.footH + 0.30 * S, L.backFaceZ - 0.065 * S],
    [L.bodyW * 0.36, L.footH + 0.08 * S, L.backFaceZ - 0.055 * S],
    [L.bodyW * 0.28, L.footH + 0.04 * S, L.backFaceZ + 0.02 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 12, 8);
  const conduitMesh = makeMesh('vending_power_conduit', conduitGeo, matTrim);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 9. Optional Structure Knob: Rain Canopy, Side Recycling Bin & Roof Beacon (Hero Asymmetry)
  let sideBinGroup = null;
  if (L.hasSideBinAndCanopy) {
    // Angled Rain Canopy over Marquee
    const canopyW = L.bodyW + 0.14 * S;
    const canopyD = 0.44 * S;
    const canopyProfile = [
      [-canopyD * 0.5, 0.04 * S],
      [canopyD * 0.5, -0.05 * S],
      [canopyD * 0.5, -0.095 * S],
      [-canopyD * 0.5, -0.01 * S]
    ];
    const canopyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(canopyProfile, canopyW, 0.009 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const canopyMesh = markNamedPart(makeMesh('vending_rain_canopy', canopyGeo, matBody));
    canopyMesh.position.set(0, L.marqueeY + L.marqueeH * 0.5 + 0.02 * S, L.frontFaceZ + 0.06 * S);
    animGroup.add(canopyMesh);
    canopyGeo.dispose();

    for (const sx of [-1, 1]) {
      const bx = sx * (L.bodyW * 0.5 - 0.01 * S);
      makeStrutBetween(
        `vending_canopy_strut_${sx > 0 ? 'l' : 'r'}`,
        [bx, L.marqueeY - 0.06 * S, L.frontFaceZ - 0.06 * S],
        [bx, L.marqueeY + L.marqueeH * 0.5 - 0.02 * S, L.frontFaceZ + 0.22 * S],
        0.016 * S, matMetal, { embed: 0.018 * S, parent: animGroup }
      );
    }

    // Asymmetric Rooftop Status Beacon (+X rear corner)
    const beaconBaseGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.036 * S, 0.045 * S], [0.018 * S, 0.055 * S], [0.014 * S, 0.18 * S], [0, 0.18 * S]
    ], 10);
    const beaconBase = makeMesh('vending_roof_beacon_mast', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.bodyW * 0.36, L.roofTopY - 0.01 * S, L.backFaceZ + 0.14 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCapGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const beaconCap = makeMesh('vending_roof_beacon_light', beaconCapGeo, matEmissive, false);
    beaconCap.position.set(L.bodyW * 0.36, L.roofTopY + 0.18 * S, L.backFaceZ + 0.14 * S);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    // Side Recycling Bin (-X side, grounded at y = 0, bridged with twin struts)
    sideBinGroup = makeGroup('vending_side_bin_group');
    animGroup.add(sideBinGroup);

    const binBodyGeo = makeRoundedBox(L.binW, L.binH, L.binD, 0.028 * S, 2, 2.4);
    const binBody = markNamedPart(makeMesh('vending_recycle_bin', binBodyGeo, matBin));
    binBody.position.set(L.binX, L.binH * 0.5, L.binZ);
    sideBinGroup.add(binBody);
    binBodyGeo.dispose();

    const binLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.024 * S, 0.075 * S, L.binD + 0.024 * S, 0.018 * S, 1, 2.5));
    const binLid = makeMesh('vending_recycle_lid', binLidGeo, matPanel);
    binLid.position.set(L.binX, L.binH + 0.025 * S, L.binZ);
    sideBinGroup.add(binLid);
    binLidGeo.dispose();

    const holeCollarGeo = new THREE.TorusGeometry(L.rHole, 0.014 * S, 8, 16);
    const holeCollar = makeMesh('vending_recycle_hole_collar', holeCollarGeo, matMetal);
    holeCollar.rotation.x = Math.PI * 0.5;
    holeCollar.position.set(L.binX, L.binH + 0.064 * S, L.binZ + 0.04 * S);
    sideBinGroup.add(holeCollar);
    holeCollarGeo.dispose();

    const holeInnerGeo = new THREE.CylinderGeometry(L.rHole * 0.88, L.rHole * 0.88, 0.012 * S, 12);
    const holeInner = makeMesh('vending_recycle_hole_inner', holeInnerGeo, matTrim, false);
    holeInner.position.set(L.binX, L.binH + 0.060 * S, L.binZ + 0.04 * S);
    sideBinGroup.add(holeInner);
    holeInnerGeo.dispose();

    mountSurfaceDecal('vending_recycle_sign', binBody, matRecycleDecal, [L.binW * 0.68, L.binW * 0.68], {
      face: '+z',
      offsetUV: [0, 0.04 * S],
      surfaceOffset: 0.0045 * S,
      parent: sideBinGroup
    });

    for (const by of [0.22 * S, 0.62 * S]) {
      makeStrutBetween(
        `vending_bin_bridge_${by > 0.4 * S ? 'top' : 'bot'}`,
        [-L.bodyW * 0.5 + 0.01 * S, by, L.binZ],
        [L.binX + L.binW * 0.5 - 0.01 * S, by, L.binZ],
        0.016 * S, matTrim, { embed: 0.018 * S, parent: sideBinGroup }
      );
    }
  }

  // 10. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.chuteX, L.chuteY - L.chuteH * 0.5 + 0.055 * S, L.frontFaceZ - 0.088 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [-L.bodyW * 0.16, L.roofTopY, L.backFaceZ + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    L.hasSideBinAndCanopy ? L.binX : L.ctrlX,
    L.hasSideBinAndCanopy ? L.binH + 0.068 * S : L.chuteY + L.chuteH * 0.5 + 0.012 * S,
    L.hasSideBinAndCanopy ? L.binZ - 0.08 * S : L.frontFaceZ - 0.02 * S
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([rearCoreMesh, displayBay, marqueeMesh], {
    name: 'col_vending_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sideBinGroup) {
    addAutoCollider(sideBinGroup, {
      name: 'col_vending_side_bin',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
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