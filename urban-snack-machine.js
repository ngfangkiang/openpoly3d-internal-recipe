// Asset: urban_snack_machine | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'urban_snack_machine',
  name: 'Urban Snack Machine',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'vending_dispenser', 'illuminated_display', 'customizable_colorway'],
  sceneTags: ['vending', 'snack', 'urban', 'retail', 'shop', 'cabinet', 'street', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pickup delivery chute for dispensed snack or drink pickups',
    top_stack: 'Flat top roof deck for signage toppers, plants, or small urban props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red',
      options: ['metro_red', 'tokyo_mint', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.06,
      min: 0.90,
      max: 1.24,
      step: 0.06
    },
    hasSideBin: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Red Snack Machine',
      values: { colorway: 'metro_red', accentColor: '', widthSpan: 1.06, hasSideBin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Kiosk',
      values: { colorway: 'tokyo_mint', accentColor: '', widthSpan: 0.90, hasSideBin: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Midnight Dispenser',
      values: { colorway: 'midnight_slate', accentColor: '', widthSpan: 1.24, hasSideBin: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Late Night Street Glow',
      values: { colorway: 'metro_red', accentColor: '#00E5FF', widthSpan: 1.08, hasSideBin: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Mint Wide',
      values: { colorway: 'tokyo_mint', accentColor: '#FF9E2C', widthSpan: 1.16, hasSideBin: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_recycle_bin_set',
    'metro_bus_stop_bench',
    'corner_newsstand_kiosk',
    'street_coffee_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red', 'tokyo_mint', 'midnight_slate'], 'metro_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.90, 1.24, 1.06);
  const hasSideBin = options.hasSideBin !== undefined ? Boolean(options.hasSideBin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasSideBin, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    metro_red: {
      body: '#C93B4B',
      bodyDark: '#8F2634',
      trim: '#2D333D',
      interior: '#ECEFF4',
      metal: '#B8C4D0',
      glow: '#FFF2C6',
      accent: '#FF9E2C',
      bin: '#3B8C5A'
    },
    tokyo_mint: {
      body: '#4FA89B',
      bodyDark: '#357A70',
      trim: '#353C46',
      interior: '#F7F5EE',
      metal: '#C5D0DA',
      glow: '#FFF5D6',
      accent: '#FF6B6B',
      bin: '#2F6FD6'
    },
    midnight_slate: {
      body: '#394252',
      bodyDark: '#262C38',
      trim: '#1E222A',
      interior: '#DCE3EC',
      metal: '#B0BCC9',
      glow: '#00E5FF',
      accent: '#00E5FF',
      bin: '#D4A24C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red;
  const glowHex = resolveHex(accentColor, pal.glow);
  const accentHex = resolveHex(accentColor, pal.accent);

  const cabW = widthSpan * S;
  const cabH = 1.84 * S;
  const cabD = 0.78 * S;
  const footH = 0.055 * S;
  const plinthH = 0.11 * S;
  const headerH = 0.15 * S;
  const bayD = 0.28 * S;
  const rearD = cabD - bayD;
  const ctrlW = 0.26 * S;
  const marginX = 0.028 * S;
  const gapX = 0.022 * S;
  const dispW = cabW - ctrlW - marginX * 2 - gapX;
  const dispH = 1.18 * S;
  const chuteH = 0.30 * S;
  const dividerH = 0.045 * S;
  const frontZ = cabD * 0.5;
  const backZ = -cabD * 0.5;
  const rearFrontZ = backZ + rearD;
  const dispCenterX = cabW * 0.5 - marginX - dispW * 0.5;
  const ctrlCenterX = -cabW * 0.5 + marginX + ctrlW * 0.5;
  const chuteCenterY = footH + plinthH + chuteH * 0.5 + 0.02 * S;
  const dispCenterY = footH + plinthH + chuteH + dividerH + dispH * 0.5 + 0.02 * S;
  const headerCenterY = footH + cabH + headerH * 0.5 - 0.01 * S;
  const chuteTopInnerY = chuteCenterY + chuteH * 0.5 - 0.036 * S;
  const binW = 0.32 * S;
  const binH = 0.78 * S;
  const binD = 0.38 * S;
  const rearDoorW = cabW * 0.54;
  const rearDoorH = cabH * 0.52;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, plinthH, headerH, bayD, rearD,
    ctrlW, marginX, gapX, dispW, dispH, chuteH, dividerH,
    frontZ, backZ, rearFrontZ, dispCenterX, ctrlCenterX,
    chuteCenterY, dispCenterY, headerCenterY, chuteTopInnerY,
    binW, binH, binD, rearDoorW, rearDoorH
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_vending_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.32, microKind: 'panel_lines'
  });
  const matBodyDark = makeMat('mat_vending_body_dark', 'primary_surface', {
    color: pal.bodyDark, roughness: 0.48, metalness: 0.12
  });
  const matTrim = makeMat('mat_vending_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matInterior = makeMat('mat_vending_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.56, metalness: 0.06
  });
  const matMetal = makeMat('mat_vending_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_vending_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matBin = makeMat('mat_vending_bin', 'cloth_accent', {
    color: pal.bin, roughness: 0.52, metalness: 0.10
  });
  const matGlow = makeMat('mat_vending_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matAccentLed = makeMat('mat_vending_accent_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.08,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.30,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSnackRed = makeMat('mat_snack_red', 'cloth_accent', { color: '#D9434E', roughness: 0.36, metalness: 0.18 });
  const matSnackGold = makeMat('mat_snack_gold', 'cloth_accent', { color: '#F0B43A', roughness: 0.36, metalness: 0.20 });
  const matSnackBlue = makeMat('mat_snack_blue', 'cloth_accent', { color: '#2F6FD6', roughness: 0.34, metalness: 0.22 });
  const matSnackGreen = makeMat('mat_snack_green', 'cloth_accent', { color: '#45A85C', roughness: 0.36, metalness: 0.18 });

  const matMarqueeDecal = makeCanvasDecal('mat_vending_marquee', (ctx, w, h) => {
    ctx.fillStyle = '#1E242E';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#FF9E2C';
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#FFF6E5';
    ctx.font = 'bold 54px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('URBAN SNACK 24H', w * 0.5, h * 0.52, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.26, metalness: 0.06, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_vending_lcd', (ctx, w, h) => {
    ctx.fillStyle = '#0B1D26';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 5;
    ctx.strokeRect(6, 6, w - 12, h - 12);
    ctx.fillStyle = '#00E5FF';
    ctx.font = 'bold 34px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('READY  $1.50', w * 0.5, h * 0.36, w - 28);
    ctx.fillStyle = '#7CEEFF';
    ctx.font = 'bold 24px monospace';
    ctx.fillText('TAP CARD / COIN', w * 0.5, h * 0.72, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.05, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red;
    const gHex = rHex(applied.accentColor, p.glow);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_vending_body) matByName.mat_vending_body.color.set(p.body);
    if (matByName.mat_vending_body_dark) matByName.mat_vending_body_dark.color.set(p.bodyDark);
    if (matByName.mat_vending_trim) matByName.mat_vending_trim.color.set(p.trim);
    if (matByName.mat_vending_interior) matByName.mat_vending_interior.color.set(p.interior);
    if (matByName.mat_vending_metal) matByName.mat_vending_metal.color.set(p.metal);
    if (matByName.mat_vending_bin) matByName.mat_vending_bin.color.set(p.bin);
    if (matByName.mat_vending_glow) {
      matByName.mat_vending_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vending_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vending_glow, gHex, 1.45);
    }
    if (matByName.mat_vending_accent_led) {
      matByName.mat_vending_accent_led.color.set(aHex);
      setDayEmissive(matByName.mat_vending_accent_led, aHex, 0.30);
      setNightEmissive(matByName.mat_vending_accent_led, aHex, 1.55);
    }
    if (matByName.mat_vending_marquee) {
      setDayEmissive(matByName.mat_vending_marquee, gHex, 0.15);
      setNightEmissive(matByName.mat_vending_marquee, gHex, 1.15);
    }
    if (matByName.mat_vending_lcd) {
      setDayEmissive(matByName.mat_vending_lcd, '#00E5FF', 0.35);
      setNightEmissive(matByName.mat_vending_lcd, '#00E5FF', 1.25);
    }
  });

  // 1. Leveling Feet & Kick Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.018 * S], [0.026 * S, 0.028 * S],
    [0.024 * S, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`vending_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      f.position.set(sx * (L.cabW * 0.5 - 0.10 * S), 0, sz * (L.cabD * 0.5 - 0.10 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'vending_plinth',
    makeRoundedBox(L.cabW - 0.032 * S, L.plinthH, L.cabD - 0.032 * S, 0.012 * S, 2, 2.5),
    matTrim
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  // 2. Main Rear Structural Chassis & Side Cheek Panels
  const chassisRear = markNamedPart(makeMesh(
    'vending_chassis_rear',
    makeRoundedBox(L.cabW, L.cabH - L.plinthH + 0.01 * S, L.rearD, 0.022 * S, 2, smoothVal),
    matBody
  ));
  chassisRear.position.set(0, L.footH + L.plinthH + (L.cabH - L.plinthH) * 0.5, L.backZ + L.rearD * 0.5);
  animGroup.add(chassisRear);

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.cabH - L.plinthH - 0.012 * S, L.bayD + 0.014 * S, 0.010 * S, 2, smoothVal));
  for (const sgn of [-1, 1]) {
    const cheek = makeMesh(`vending_side_cheek_${sgn > 0 ? 'l' : 'r'}`, cheekGeo, matBodyDark);
    cheek.position.set(sgn * (L.cabW * 0.5 - 0.014 * S), L.footH + L.plinthH + (L.cabH - L.plinthH) * 0.5, L.rearFrontZ + L.bayD * 0.5 - 0.008 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 3. Recessed Showcase Display Cavity (True Hollow Bay)
  const displayBayGeo = makeRecessedPanel(L.dispW, L.dispH, L.bayD + 0.012 * S, 0.038 * S, L.bayD - 0.024 * S, 0.012 * S, { upAxis: '+z' });
  const displayBay = markNamedPart(makeMesh('vending_display_bay', displayBayGeo, matInterior));
  displayBay.position.set(L.dispCenterX, L.dispCenterY, L.rearFrontZ + L.bayD * 0.5 - 0.006 * S);
  animGroup.add(displayBay);
  displayBayGeo.dispose();

  // Outer Bezel Trim around Display
  const dispFrameTop = makeMesh('vending_disp_trim_top', bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.016 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
  dispFrameTop.position.set(L.dispCenterX, L.dispCenterY + L.dispH * 0.5 - 0.012 * S, L.frontZ + 0.004 * S);
  const dispFrameBot = makeMesh('vending_disp_trim_bot', bakeConvexEdgeHighlight(makeRoundedBox(L.dispW + 0.016 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.6)), matMetal);
  dispFrameBot.position.set(L.dispCenterX, L.dispCenterY - L.dispH * 0.5 + 0.012 * S, L.frontZ + 0.004 * S);
  animGroup.add(dispFrameTop, dispFrameBot);

  // Interior LED Strip at Top of Showcase
  const ledBar = makeMesh('vending_interior_led', makeRoundedBox(L.dispW - 0.10 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4), matGlow, false);
  ledBar.position.set(L.dispCenterX, L.dispCenterY + L.dispH * 0.5 - 0.048 * S, L.frontZ - 0.055 * S);
  animGroup.add(ledBar);

  // 4. Interior Shelves, Spiral Coils & Snack Merchandise (4 Tiers)
  const innerW = L.dispW - 0.088 * S;
  const shelfD = L.bayD - 0.068 * S;
  const shelfZ = L.frontZ - 0.036 * S - shelfD * 0.5;
  const shelfGeo = makeRoundedBox(innerW, 0.016 * S, shelfD, 0.004 * S, 1, 2.5);
  const coilGeo = new THREE.TorusGeometry(0.022 * S, 0.0045 * S, 6, 10);
  const bagGeo = makeRoundedBox(0.088 * S, 0.135 * S, 0.044 * S, 0.014 * S, 2, 2.15);
  const rCan = 0.028 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.88, 0], [rCan, 0.012 * S], [rCan, 0.095 * S],
    [rCan * 0.84, 0.112 * S], [rCan * 0.84, 0.116 * S], [0, 0.116 * S]
  ], 10);

  const snackMats = [matSnackRed, matSnackGold, matSnackBlue, matSnackGreen];
  const shelfCount = 4;
  const shelfStepY = (L.dispH - 0.18 * S) / shelfCount;
  const shelfBaseY = L.dispCenterY - L.dispH * 0.5 + 0.095 * S;

  for (let t = 0; t < shelfCount; t++) {
    const sy = shelfBaseY + t * shelfStepY;
    const shelf = makeMesh(`vending_shelf_${t + 1}`, shelfGeo, matMetal);
    shelf.position.set(L.dispCenterX, sy, shelfZ);
    animGroup.add(shelf);

    if (t >= 2) {
      // Upper 2 tiers: plump snack bags + spiral coils
      const cols = Math.max(3, Math.floor(innerW / (0.145 * S)));
      const colSpan = innerW - 0.09 * S;
      for (let c = 0; c < cols; c++) {
        const u = cols > 1 ? c / (cols - 1) - 0.5 : 0;
        const ix = L.dispCenterX + u * colSpan;
        const bag = makeMesh(`vending_snack_t${t + 1}_c${c + 1}`, bagGeo, snackMats[(t + c) % snackMats.length]);
        bag.position.set(ix, sy + 0.008 * S + 0.068 * S, shelfZ + 0.01 * S);
        bag.rotation.set(-0.08, (rand() - 0.5) * 0.10, (rand() - 0.5) * 0.05);
        animGroup.add(bag);

        const coil = makeMesh(`vending_coil_t${t + 1}_c${c + 1}`, coilGeo, matMetal);
        coil.position.set(ix, sy + 0.032 * S, shelfZ + shelfD * 0.5 - 0.018 * S);
        animGroup.add(coil);
      }
    } else {
      // Lower 2 tiers: stylized beverage cans
      const cols = Math.max(4, Math.floor(innerW / (0.105 * S)));
      const colSpan = innerW - 0.08 * S;
      for (let c = 0; c < cols; c++) {
        const u = cols > 1 ? c / (cols - 1) - 0.5 : 0;
        const ix = L.dispCenterX + u * colSpan;
        const can = makeMesh(`vending_can_t${t + 1}_c${c + 1}`, canGeo, snackMats[(t * 2 + c) % snackMats.length]);
        can.position.set(ix, sy + 0.008 * S, shelfZ + 0.015 * S);
        animGroup.add(can);
      }
    }
  }
  shelfGeo.dispose(); coilGeo.dispose(); bagGeo.dispose(); canGeo.dispose();

  // Front Showcase Glass Pane (FrontSide, depthWrite: false)
  const glassMesh = markNamedPart(makeMesh(
    'vending_display_glass',
    makeRoundedBox(L.dispW - 0.068 * S, L.dispH - 0.068 * S, 0.010 * S, 0.003 * S, 1, 2.5),
    matGlass,
    false
  ));
  glassMesh.position.set(L.dispCenterX, L.dispCenterY, L.frontZ - 0.014 * S);
  animGroup.add(glassMesh);

  // 5. Lower Recessed Pickup Delivery Chute & Hinged Flap (door_l_pivot)
  const chuteBayGeo = makeRecessedPanel(L.dispW, L.chuteH, L.bayD + 0.012 * S, 0.034 * S, 0.22 * S, 0.010 * S, { upAxis: '+z' });
  const chuteBay = markNamedPart(makeMesh('vending_pickup_chute', chuteBayGeo, matTrim));
  chuteBay.position.set(L.dispCenterX, L.chuteCenterY, L.rearFrontZ + L.bayD * 0.5 - 0.006 * S);
  animGroup.add(chuteBay);
  chuteBayGeo.dispose();

  const flapPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.dispCenterX, L.chuteTopInnerY, L.frontZ - 0.026 * S], {
    role: 'dispense_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-62, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOff = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 1.02, 0, 0] });
  const flapH = L.chuteH - 0.082 * S;
  const flapMesh = markNamedPart(makeMesh(
    'vending_pickup_flap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.dispW - 0.082 * S, flapH, 0.018 * S, 0.006 * S, 1, 2.5)),
    matMetal
  ));
  flapMesh.position.set(0, -flapH * 0.5, 0);
  const flapHandle = makeMesh('vending_flap_handle', makeRoundedBox(L.dispW * 0.36, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6), matTrim);
  flapHandle.position.set(0, -flapH * 0.72, 0.016 * S);
  flapOff.add(flapMesh, flapHandle);

  // 6. Right Control Console Column (LCD, Keypad, NFC Reader, Coin/Bill Slots)
  const ctrlColH = L.dispH + L.chuteH + L.dividerH;
  const ctrlColY = L.footH + L.plinthH + ctrlColH * 0.5 + 0.02 * S;
  const ctrlCol = markNamedPart(makeMesh(
    'vending_control_column',
    bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, ctrlColH, L.bayD + 0.012 * S, 0.016 * S, 2, 2.5)),
    matTrim
  ));
  ctrlCol.position.set(L.ctrlCenterX, ctrlColY, L.rearFrontZ + L.bayD * 0.5 - 0.006 * S);
  animGroup.add(ctrlCol);

  // LCD Price Display Screen (opaque decal)
  const lcdBezel = makeMesh('vending_lcd_bezel', makeRoundedBox(L.ctrlW * 0.78, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.5), matMetal);
  lcdBezel.position.set(L.ctrlCenterX, L.dispCenterY + L.dispH * 0.32, L.frontZ + 0.008 * S);
  animGroup.add(lcdBezel);
  mountSurfaceDecal('vending_lcd_screen', lcdBezel, matLcdDecal, [L.ctrlW * 0.68, 0.088 * S], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3x3 Chunky Tactile Keypad Buttons
  const keyGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const kMat = (row === 2 && col === 2) ? matAccentLed : matMetal;
      const key = makeMesh(`vending_key_${row}_${col}`, keyGeo, kMat, false);
      key.position.set(
        L.ctrlCenterX + (col - 1) * 0.048 * S,
        L.dispCenterY + L.dispH * 0.14 - row * 0.046 * S,
        L.frontZ + 0.008 * S
      );
      animGroup.add(key);
    }
  }
  keyGeo.dispose();

  // Contactless NFC Card Reader & Payment Slots
  const nfcPad = makeMesh('vending_nfc_reader', makeRoundedBox(L.ctrlW * 0.64, 0.11 * S, 0.024 * S, 0.008 * S, 1, 2.5), matBodyDark);
  nfcPad.position.set(L.ctrlCenterX, L.dispCenterY - L.dispH * 0.08, L.frontZ + 0.010 * S);
  const nfcLed = makeMesh('vending_nfc_led', makeRoundedBox(L.ctrlW * 0.44, 0.014 * S, 0.008 * S, 0.003 * S, 1, 2.4), matAccentLed, false);
  nfcLed.position.set(L.ctrlCenterX, L.dispCenterY - L.dispH * 0.045, L.frontZ + 0.023 * S);
  const billSlot = makeMesh('vending_bill_acceptor', makeRoundedBox(L.ctrlW * 0.52, 0.042 * S, 0.022 * S, 0.005 * S, 1, 2.5), matMetal);
  billSlot.position.set(L.ctrlCenterX, L.dispCenterY - L.dispH * 0.22, L.frontZ + 0.008 * S);
  const coinReturn = makeMesh('vending_coin_return', makeRecessedPanel(L.ctrlW * 0.46, 0.082 * S, 0.036 * S, 0.010 * S, 0.024 * S, 0.004 * S, { upAxis: '+z' }), matMetal);
  coinReturn.position.set(L.ctrlCenterX, L.chuteCenterY + 0.04 * S, L.frontZ + 0.006 * S);
  animGroup.add(nfcPad, nfcLed, billSlot, coinReturn);

  // 7. Top Illuminated Marquee Header Crown & Roof Cooling Unit
  const headerCrown = markNamedPart(makeMesh(
    'vending_header_crown',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020 * S, L.headerH, L.cabD + 0.016 * S, 0.018 * S, 2, smoothVal)),
    matBodyDark
  ));
  headerCrown.position.set(0, L.headerCenterY, 0.006 * S);
  animGroup.add(headerCrown);

  mountSurfaceDecal('vending_marquee_sign', headerCrown, matMarqueeDecal, [L.cabW * 0.86, L.headerH * 0.68], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const roofUnit = makeMesh('vending_roof_vent_unit', makeRoundedBox(L.cabW * 0.48, 0.042 * S, L.cabD * 0.42, 0.010 * S, 1, 2.5), matTrim);
  roofUnit.position.set(-L.cabW * 0.14, L.headerCenterY + L.headerH * 0.5 + 0.018 * S, -L.cabD * 0.12);
  animGroup.add(roofUnit);

  // 8. Rear Service Bay, Outward Service Door (door_r_pivot), Louvers & Power Conduit
  const rearBayY = L.footH + L.plinthH + L.cabH * 0.54;
  const rearBay = markNamedPart(makeMesh(
    'vending_rear_service_bay',
    makeRecessedPanel(L.rearDoorW + 0.05 * S, L.rearDoorH + 0.05 * S, 0.08 * S, 0.025 * S, 0.055 * S, 0.008 * S, { upAxis: '-z' }),
    matTrim
  ));
  rearBay.position.set(0, rearBayY, L.backZ + 0.024 * S);
  animGroup.add(rearBay);

  const rearDoorPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [-L.rearDoorW * 0.5, rearBayY, L.backZ - 0.014 * S], {
    role: 'rear_service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: 0
  }));
  const rearDoorOff = makeOffsetGroup(rearDoorPivot, 'rear_door_offset', { rot: [0, 0, 0] });
  const rearDoorMesh = makeMesh(
    'vending_rear_service_door',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rearDoorW, L.rearDoorH, 0.022 * S, 0.008 * S, 1, 2.5)),
    matBodyDark
  );
  rearDoorMesh.position.set(L.rearDoorW * 0.5, 0, 0);
  const rearLatch = makeMesh('vending_rear_latch', makeRoundedBox(0.026 * S, 0.09 * S, 0.024 * S, 0.006 * S, 1, 2.6), matMetal);
  rearLatch.position.set(L.rearDoorW - 0.048 * S, 0, -0.016 * S);
  rearDoorOff.add(rearDoorMesh, rearLatch);

  // Lower Rear Condenser Louvers & Wall Bumpers
  const louverGeo = makeRoundedBox(L.cabW * 0.66, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const slat = makeMesh(`vending_rear_louver_${i + 1}`, louverGeo, matTrim);
    slat.position.set(0, L.footH + L.plinthH + 0.09 * S + i * 0.044 * S, L.backZ - 0.006 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const bumperGeo = makeRoundedBox(0.055 * S, 0.14 * S, 0.036 * S, 0.010 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const bump = makeMesh(`vending_rear_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bump.position.set(sgn * (L.cabW * 0.5 - 0.08 * S), L.footH + L.plinthH + 0.22 * S, L.backZ - 0.014 * S);
    animGroup.add(bump);
  }
  bumperGeo.dispose();

  const cordGeo = makeTaperedTube([
    [L.cabW * 0.34, L.footH + L.plinthH + 0.14 * S, L.backZ + 0.015 * S],
    [L.cabW * 0.36, L.footH + L.plinthH + 0.08 * S, L.backZ - 0.045 * S],
    [L.cabW * 0.32, L.footH + 0.02 * S, L.backZ - 0.055 * S]
  ], 0.012 * S, 10, 6);
  const cordMesh = makeMesh('vending_power_cord', cordGeo, matTrim);
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 9. Optional Asymmetric Side Recycling Bin & Overhead Rain Visor (hasSideBin)
  if (hasSideBin) {
    const binX = -L.cabW * 0.5 - L.binW * 0.5 - 0.032 * S;
    const binBodyGeo = makeRecessedPanel(L.binW, L.binH, L.binD, 0.028 * S, L.binH * 0.72, 0.012 * S, { upAxis: '+y' });
    const binBody = markNamedPart(makeMesh('vending_side_bin', binBodyGeo, matBin));
    binBody.position.set(binX, L.footH + L.binH * 0.5, 0.04 * S);
    animGroup.add(binBody);
    binBodyGeo.dispose();

    const binBase = makeMesh('vending_side_bin_base', makeRoundedBox(L.binW - 0.024 * S, L.footH + 0.01 * S, L.binD - 0.024 * S, 0.008 * S, 1, 2.5), matTrim);
    binBase.position.set(binX, L.footH * 0.5, 0.04 * S);
    const binHood = makeMesh('vending_side_bin_hood', bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.018 * S, 0.072 * S, L.binD + 0.018 * S, 0.014 * S, 2, 2.4)), matTrim);
    binHood.position.set(binX, L.footH + L.binH + 0.024 * S, 0.04 * S);
    const binSlotRing = makeMesh('vending_side_bin_slot', new THREE.TorusGeometry(0.058 * S, 0.012 * S, 8, 14), matMetal);
    binSlotRing.rotation.x = Math.PI * 0.5;
    binSlotRing.position.set(binX, L.footH + L.binH + 0.062 * S, 0.06 * S);
    animGroup.add(binBase, binHood, binSlotRing);

    // Twin Steel Mounting Brackets bridging Bin to Cabinet
    for (const by of [L.footH + 0.24 * S, L.footH + L.binH - 0.14 * S]) {
      makeStrutBetween(
        `vending_bin_bracket_${by > 0.5 * S ? 'top' : 'bot'}`,
        [-L.cabW * 0.5 + 0.015 * S, by, 0.04 * S],
        [binX + L.binW * 0.5 - 0.015 * S, by, 0.04 * S],
        0.016 * S,
        matMetal,
        { parent: animGroup, embed: 0.015 * S }
      );
    }

    // Overhead Front Rain-Shield Visor Canopy
    const visorY = L.headerCenterY + L.headerH * 0.5 - 0.018 * S;
    const visorMesh = markNamedPart(makeMesh(
      'vending_rain_visor',
      bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.026 * S, 0.24 * S, 0.008 * S, 1, 2.5)),
      matMetal
    ));
    visorMesh.position.set(0, visorY, L.frontZ + 0.11 * S);
    visorMesh.rotation.x = 0.14;
    animGroup.add(visorMesh);

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `vending_visor_strut_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.cabW * 0.5 - 0.03 * S), visorY - 0.11 * S, L.frontZ - 0.01 * S],
        [sgn * (L.cabW * 0.5 - 0.03 * S), visorY - 0.015 * S, L.frontZ + 0.18 * S],
        0.012 * S,
        matTrim,
        { parent: animGroup, embed: 0.014 * S }
      );
    }
  }

  // 10. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [L.dispCenterX, L.chuteCenterY - L.chuteH * 0.22, L.frontZ - 0.11 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.headerCenterY + L.headerH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_urban_snack_machine',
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