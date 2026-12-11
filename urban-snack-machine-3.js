// Asset: urban_snack_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Urban vending snack machine with recessed showcase, spiral shelves, articulated service door & dispense flap.

export const meta = {
  id: 'urban_snack_machine',
  name: 'Urban Snack Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactable_terminal', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'vending', 'snack', 'machine', 'street', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside lower pickup trough where dispensed snacks and drinks land',
    top_stack: 'Top center of machine roof for stacking signage, plants, or small props',
    slot_1: 'Front payment and NFC terminal zone for UI prompt or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_crimson',
      options: ['metro_crimson', 'tokyo_mint', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    machineWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.86,
      max: 1.14,
      step: 0.04
    },
    hasSideRecycleBin: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Crimson Standard',
      values: { colorway: 'metro_crimson', accentColor: '', machineWidth: 0.98, hasSideRecycleBin: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Unit',
      values: { colorway: 'midnight_steel', accentColor: '', machineWidth: 0.86, hasSideRecycleBin: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Plaza Kiosk',
      values: { colorway: 'tokyo_mint', accentColor: '', machineWidth: 1.14, hasSideRecycleBin: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Night Station',
      values: { colorway: 'midnight_steel', accentColor: '#00E5FF', machineWidth: 1.02, hasSideRecycleBin: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Standalone Vendor',
      values: { colorway: 'tokyo_mint', accentColor: '#FF9E2C', machineWidth: 1.08, hasSideRecycleBin: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_drink_cooler',
    'street_parking_meter',
    'subway_ticket_kiosk',
    'sidewalk_trash_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_crimson', 'tokyo_mint', 'midnight_steel'], 'metro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const machineWidth = clamp(options.machineWidth, 0.86, 1.14, 0.98);
  const hasSideRecycleBin = options.hasSideRecycleBin !== undefined ? Boolean(options.hasSideRecycleBin) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, machineWidth, hasSideRecycleBin, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_crimson:  { body: '#C93B4B', trim: '#2F3540', metal: '#B8C4D0', bin: '#3A6B8C', glow: '#FF9E2C', screen: '#00E5FF', stripe: '#FFF6E5' },
    tokyo_mint:     { body: '#3B9E8C', trim: '#2E343D', metal: '#C4CFD9', bin: '#E07A48', glow: '#FFE066', screen: '#00E5FF', stripe: '#FFF6E5' },
    midnight_steel: { body: '#3A4556', trim: '#222730', metal: '#A8B6C4', bin: '#4E5B6E', glow: '#00E5FF', screen: '#38F2AF', stripe: '#D4A24C' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);
  const screenHex = resolveHex(accentColor, pal.screen);

  const S = scaleVal;
  const cabW = machineWidth * S;
  const cabH = 1.66 * S;
  const cabD = 0.76 * S;
  const footH = 0.072 * S;
  const headerH = 0.16 * S;
  const totalH = footH + cabH + headerH;

  const ctrlW = cabW * 0.285;
  const dispW = cabW - ctrlW - 0.024 * S;
  const dispX = -cabW * 0.5 + dispW * 0.5 + 0.012 * S;
  const ctrlX = cabW * 0.5 - ctrlW * 0.5 - 0.008 * S;

  const binH = 0.28 * S;
  const binY = footH + 0.07 * S + binH * 0.5;
  const binTopY = binY + binH * 0.5;
  const binBotY = binY - binH * 0.5;
  const dispH = cabH - binH - 0.14 * S;
  const dispY = binTopY + 0.045 * S + dispH * 0.5;
  const dispD = 0.26 * S;
  const dispFrontZ = cabD * 0.5;
  const dispBackZ = dispFrontZ - dispD;

  const doorHingeX = dispX - dispW * 0.5 + 0.012 * S;
  const doorHingeZ = dispFrontZ + 0.012 * S;
  const shelfCount = 4;

  const binW = 0.30 * S;
  const binSideH = 0.68 * S;
  const binSideD = 0.36 * S;
  const binSideX = cabW * 0.5 + binW * 0.5 + 0.032 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, footH, headerH, totalH,
    ctrlW, dispW, dispX, ctrlX,
    binH, binY, binTopY, binBotY,
    dispH, dispY, dispD, dispFrontZ, dispBackZ,
    doorHingeX, doorHingeZ, shelfCount,
    binW, binSideH, binSideD, binSideX,
    hasSideRecycleBin
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matBody = makeMat('mat_machine_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_machine_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber', normalScale: 0.3
  });
  const matInterior = makeMat('mat_machine_interior', 'secondary_trim', {
    color: '#232832', roughness: 0.84, metalness: 0.04
  });
  const matMetal = makeMat('mat_machine_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStripe = makeMat('mat_machine_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.48, metalness: 0.04
  });
  const matBin = makeMat('mat_recycle_bin', 'secondary_trim', {
    color: pal.bin, roughness: 0.68, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22
  });
  const matGlass = makeMat('mat_display_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_machine_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_status_led', 'emissive_core', {
    color: screenHex, roughness: 0.14, metalness: 0.10,
    emissive: screenHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: screenHex, dayEmissiveIntensity: 0.35,
    nightEmissive: screenHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const snackColors = ['#E84855', '#F9C80E', '#3FA7D6', '#59CD90', '#FF7F50', '#9B5DE5'];
  const snackMats = snackColors.map((hex, i) => makeMat(`mat_snack_pack_${i}`, 'cloth_accent', {
    color: hex, roughness: 0.46, metalness: 0.06
  }));

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#1B2230');
    grad.addColorStop(0.5, '#263248');
    grad.addColorStop(1, '#1B2230');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO SNACKS', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('24H FRESH CHIPS & DRINKS', w * 0.5, h * 0.78, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.24, metalness: 0.06, transparent: false,
    dayEmissive: '#FFF2D6', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFE4B5', nightEmissiveIntensity: 1.05
  });

  const matScreenDecal = makeCanvasDecal('mat_terminal_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SELECT A1-D4', w * 0.5, h * 0.34, w - 40);
    ctx2d.fillStyle = '#38F2AF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('TAP PAY  $2.50', w * 0.5, h * 0.70, w - 40);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matSideBadge = makeCanvasDecal('mat_side_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222936';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 44, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN 24/7', w * 0.5, h * 0.80, w - 48);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.screen);
    if (matByName.mat_machine_body) matByName.mat_machine_body.color.set(p.body);
    if (matByName.mat_machine_trim) matByName.mat_machine_trim.color.set(p.trim);
    if (matByName.mat_machine_metal) matByName.mat_machine_metal.color.set(p.metal);
    if (matByName.mat_machine_stripe) matByName.mat_machine_stripe.color.set(p.stripe);
    if (matByName.mat_recycle_bin) matByName.mat_recycle_bin.color.set(p.bin);
    if (matByName.mat_machine_glow) {
      matByName.mat_machine_glow.color.set(gHex);
      setDayEmissive(matByName.mat_machine_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_machine_glow, gHex, 1.45);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(sHex);
      setDayEmissive(matByName.mat_status_led, sHex, 0.35);
      setNightEmissive(matByName.mat_status_led, sHex, 1.55);
    }
    if (matByName.mat_terminal_screen) {
      setDayEmissive(matByName.mat_terminal_screen, sHex, 0.22);
      setNightEmissive(matByName.mat_terminal_screen, sHex, 1.25);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF2D6', 0.14);
      setNightEmissive(matByName.mat_marquee_decal, '#FFE4B5', 1.05);
    }
  });

  // --- Base Plinth & Leveling Feet ---
  const kickGeo = makeRoundedBox(L.cabW - 0.04 * S, L.footH * 0.72, L.cabD - 0.05 * S, 0.012 * S, 2, smooth);
  const kickMesh = markNamedPart(makeMesh('machine_kickplate', kickGeo, matTrim));
  kickMesh.position.set(0, L.footH * 0.56, -0.008 * S);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const rFoot = 0.042 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.36],
    [rFoot * 0.62, L.footH * 0.55], [rFoot * 0.62, L.footH], [0, L.footH]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`leveling_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      f.position.set(sx * (L.cabW * 0.5 - 0.08 * S), 0, sz * (L.cabD * 0.5 - 0.08 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  // --- Main Rear Cabinet Hull (Behind Display & Control Bay) ---
  const rearD = L.cabD - L.dispD + 0.018 * S;
  const rearHullGeo = makeRoundedBox(L.cabW, L.cabH, rearD, 0.028 * S, 2, smooth);
  const rearHull = markNamedPart(makeMesh('cabinet_rear_hull', rearHullGeo, matBody));
  rearHull.position.set(0, L.footH + L.cabH * 0.5, -L.cabD * 0.5 + rearD * 0.5);
  animGroup.add(rearHull);
  rearHullGeo.dispose();

  // --- Lower Front Apron & Recessed Pickup Bin Cavity ---
  const binHousingGeo = makeRecessedPanel(L.dispW + 0.016 * S, L.binH + 0.09 * S, L.dispD, 0.046 * S, L.dispD * 0.74, 0.016 * S, { upAxis: '+z' });
  const binHousing = markNamedPart(makeMesh('dispense_bin_housing', binHousingGeo, matTrim));
  binHousing.position.set(L.dispX, L.footH + (L.binH + 0.09 * S) * 0.5, L.dispFrontZ - L.dispD * 0.5);
  animGroup.add(binHousing);
  binHousingGeo.dispose();

  // --- Hollow Recessed Showcase Display Bay ---
  const showcaseGeo = makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.036 * S, L.dispD * 0.82, 0.014 * S, { upAxis: '+z' });
  const showcaseMesh = markNamedPart(makeMesh('showcase_recess_bay', showcaseGeo, matInterior));
  showcaseMesh.position.set(L.dispX, L.dispY, L.dispFrontZ - L.dispD * 0.5);
  animGroup.add(showcaseMesh);
  showcaseGeo.dispose();

  // --- Interior Overhead LED Bar ---
  const ledBarGeo = makeRoundedBox(L.dispW - 0.10 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  const ledBar = markNamedPart(makeMesh('showcase_led_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(L.dispX, L.dispY + L.dispH * 0.5 - 0.046 * S, L.dispFrontZ - 0.045 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // --- Interior Shelves, Spiral Coils & Stylized Snack Stock ---
  const innerW = L.dispW - 0.092 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.016 * S, L.dispD * 0.70, 0.004 * S, 1, 2.6));
  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.026 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  const rCoil = 0.028 * S;
  const coilGeo = new THREE.TorusGeometry(rCoil, 0.0045 * S, 6, 12);
  const bagGeo = makeRoundedBox(0.088 * S, 0.135 * S, 0.042 * S, 0.012 * S, 2, 2.2, 0.92);
  const rCan = 0.028 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.88, 0], [rCan, 0.010 * S], [rCan, 0.098 * S],
    [rCan * 0.84, 0.112 * S], [rCan * 0.84, 0.118 * S], [0, 0.118 * S]
  ], 12);

  const colsPerShelf = 4;
  const shelfStepY = (L.dispH - 0.14 * S) / L.shelfCount;
  const shelfBaseY = L.dispY - L.dispH * 0.5 + 0.055 * S;

  for (let row = 0; row < L.shelfCount; row++) {
    const sy = shelfBaseY + row * shelfStepY;
    const shelf = makeMesh(`snack_shelf_${row + 1}`, shelfGeo, matMetal);
    shelf.position.set(L.dispX, sy, L.dispBackZ + L.dispD * 0.44);
    animGroup.add(shelf);

    const lip = makeMesh(`shelf_price_lip_${row + 1}`, lipGeo, matTrim);
    lip.position.set(L.dispX, sy - 0.004 * S, L.dispFrontZ - 0.042 * S);
    animGroup.add(lip);

    for (let col = 0; col < colsPerShelf; col++) {
      const u = (col + 0.5) / colsPerShelf - 0.5;
      const cx = L.dispX + u * (innerW - 0.04 * S);
      const coil = makeMesh(`auger_coil_${row}_${col}`, coilGeo, matMetal, false);
      coil.position.set(cx, sy + rCoil + 0.008 * S, L.dispFrontZ - 0.072 * S);
      animGroup.add(coil);

      const sMat = snackMats[(row * colsPerShelf + col) % snackMats.length];
      const tiltZ = (rand() - 0.5) * 0.08;
      const isCanRow = row === 0;
      const item = makeMesh(`snack_item_${row}_${col}`, isCanRow ? canGeo : bagGeo, sMat);
      item.position.set(
        cx,
        sy + (isCanRow ? 0.008 * S : 0.076 * S),
        L.dispFrontZ - 0.115 * S
      );
      item.rotation.set(isCanRow ? 0 : -0.08, (rand() - 0.5) * 0.14, tiltZ);
      animGroup.add(item);
    }
  }
  shelfGeo.dispose(); lipGeo.dispose(); coilGeo.dispose(); bagGeo.dispose(); canGeo.dispose();

  // --- Right-Side Payment & Control Column ---
  const ctrlColGeo = makeRoundedBox(L.ctrlW, L.cabH - 0.016 * S, L.dispD + 0.014 * S, 0.022 * S, 2, smooth);
  const ctrlCol = markNamedPart(makeMesh('control_column_housing', ctrlColGeo, matBody));
  ctrlCol.position.set(L.ctrlX, L.footH + L.cabH * 0.5, L.dispFrontZ - (L.dispD + 0.014 * S) * 0.5 + 0.007 * S);
  animGroup.add(ctrlCol);
  ctrlColGeo.dispose();

  const panelW = L.ctrlW - 0.042 * S;
  const panelH = 0.72 * S;
  const panelY = L.footH + L.cabH * 0.58;
  const ctrlBezelGeo = makeRecessedPanel(panelW, panelH, 0.042 * S, 0.018 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const ctrlBezel = markNamedPart(makeMesh('payment_panel_bezel', ctrlBezelGeo, matTrim));
  ctrlBezel.position.set(L.ctrlX, panelY, L.dispFrontZ + 0.012 * S);
  animGroup.add(ctrlBezel);
  ctrlBezelGeo.dispose();

  mountSurfaceDecal('terminal_lcd_screen', ctrlBezel, matScreenDecal, [panelW - 0.046 * S, 0.095 * S], {
    face: '+z', offsetUV: [0, panelH * 0.34], insideRecess: true, recessDepth: 0.016 * S,
    surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Status LED indicator
  const ledDotGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const ledDot = makeMesh('payment_status_led', ledDotGeo, matStatusLed, false);
  ledDot.position.set(L.ctrlX + panelW * 0.28, panelY + panelH * 0.16, L.dispFrontZ + 0.024 * S);
  animGroup.add(ledDot);
  ledDotGeo.dispose();

  // Tactile 3x4 Keypad Buttons
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      const btn = makeMesh(`keypad_btn_${r}_${c}`, btnGeo, matMetal, false);
      btn.position.set(
        L.ctrlX + (c - 1) * 0.036 * S,
        panelY + 0.08 * S - r * 0.034 * S,
        L.dispFrontZ + 0.022 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  // Bill Acceptor & Coin Slot + Coin Return Cup
  const billSlotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const billSlot = markNamedPart(makeMesh('bill_acceptor_unit', billSlotGeo, matMetal));
  billSlot.position.set(L.ctrlX, panelY - 0.12 * S, L.dispFrontZ + 0.022 * S);
  animGroup.add(billSlot);
  billSlotGeo.dispose();

  const coinCupGeo = makeRecessedPanel(0.092 * S, 0.082 * S, 0.036 * S, 0.014 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' });
  const coinCup = markNamedPart(makeMesh('coin_return_cup', coinCupGeo, matMetal));
  coinCup.position.set(L.ctrlX, panelY - 0.25 * S, L.dispFrontZ + 0.018 * S);
  animGroup.add(coinCup);
  coinCupGeo.dispose();

  // --- Backlit Top Marquee Header ---
  const marqueeGeo = makeRoundedBox(L.cabW + 0.016 * S, L.headerH, L.cabD + 0.018 * S, 0.026 * S, 2, smooth);
  const marqueeMesh = markNamedPart(makeMesh('top_marquee_box', marqueeGeo, matTrim));
  marqueeMesh.position.set(0, L.footH + L.cabH + L.headerH * 0.5 - 0.008 * S, 0.004 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('marquee_sign_decal', marqueeMesh, matMarqueeDecal, [L.cabW - 0.08 * S, L.headerH - 0.036 * S], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Top roof service vent & cap
  const roofVentGeo = makeRoundedBox(L.cabW * 0.56, 0.038 * S, L.cabD * 0.44, 0.010 * S, 1, 2.6);
  const roofVent = makeMesh('roof_exhaust_unit', roofVentGeo, matMetal);
  roofVent.position.set(-0.04 * S, L.totalH + 0.008 * S, -0.06 * S);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  // --- Side Accent Stripes & Badges ---
  const stripeGeo = makeRoundedBox(0.016 * S, L.cabH * 0.86, 0.14 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`side_stripe_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matStripe, false);
    stripe.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.footH + L.cabH * 0.5, -0.10 * S);
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  mountSurfaceDecal('side_badge_left', rearHull, matSideBadge, [0.30 * S, 0.30 * S], {
    face: '-x', offsetUV: [0, 0.18 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // --- Rear Compressor Grille, Service Ribs & Power Junction (back_34 detail) ---
  const rearGrilleGeo = makeRecessedPanel(L.cabW * 0.68, 0.36 * S, 0.034 * S, 0.024 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' });
  const rearGrille = markNamedPart(makeMesh('rear_compressor_grille', rearGrilleGeo, matTrim));
  rearGrille.position.set(0, L.footH + 0.28 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearGrille);
  rearGrilleGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.58, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const louv = makeMesh(`rear_louver_${i + 1}`, louverGeo, matMetal, false);
    louv.position.set(0, L.footH + 0.16 * S + i * 0.046 * S, -L.cabD * 0.5 - 0.012 * S);
    louv.rotation.x = 0.28;
    animGroup.add(louv);
  }
  louverGeo.dispose();

  const rearRibGeo = makeRoundedBox(0.042 * S, L.cabH * 0.56, 0.024 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`rear_bump_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matTrim);
    rib.position.set(sx * (L.cabW * 0.34), L.footH + L.cabH * 0.66, -L.cabD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.14 * S, 0.18 * S, 0.042 * S, 0.008 * S, 1, 2.5);
  const powerBox = makeMesh('rear_power_junction', powerBoxGeo, matMetal);
  powerBox.position.set(0, L.footH + L.cabH * 0.66, -L.cabD * 0.5 - 0.012 * S);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // --- Articulated Front Glass Service Door (`door_l_pivot` -> Hinge Mechanism) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.dispY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.18, 0] });

  const frameThick = 0.038 * S;
  const frameDepth = 0.028 * S;
  const doorW = L.dispW;
  const doorH = L.dispH;
  const doorCX = doorW * 0.5 - 0.012 * S;

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, frameThick, frameDepth, 0.008 * S, 1, 2.6));
  const vRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, doorH - frameThick * 1.6, frameDepth, 0.008 * S, 1, 2.6));
  const topRail = makeMesh('door_frame_top', hRailGeo, matMetal);
  topRail.position.set(doorCX, doorH * 0.5 - frameThick * 0.5, 0);
  doorOffset.add(topRail);

  const botRail = makeMesh('door_frame_bot', hRailGeo, matMetal);
  botRail.position.set(doorCX, -doorH * 0.5 + frameThick * 0.5, 0);
  doorOffset.add(botRail);

  const leftRail = makeMesh('door_frame_left', vRailGeo, matMetal);
  leftRail.position.set(doorCX - doorW * 0.5 + frameThick * 0.5, 0, 0);
  doorOffset.add(leftRail);

  const rightRail = makeMesh('door_frame_right', vRailGeo, matMetal);
  rightRail.position.set(doorCX + doorW * 0.5 - frameThick * 0.5, 0, 0);
  doorOffset.add(rightRail);
  hRailGeo.dispose(); vRailGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - frameThick * 1.6, doorH - frameThick * 1.6, 0.008 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('door_display_glass', glassGeo, matGlass, false));
  glassMesh.position.set(doorCX, 0, 0);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Door Handle & Hinges
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.22 * S, 0.020 * S, 0.006 * S, 1, 2.5));
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matMetal));
  handleBar.position.set(doorCX + doorW * 0.5 - frameThick * 0.5, -0.04 * S, 0.036 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const hy of [-0.075 * S, 0.075 * S]) {
    makeStrutBetween(`door_handle_standoff_${hy > 0 ? 't' : 'b'}`,
      [doorCX + doorW * 0.5 - frameThick * 0.5, -0.04 * S + hy, 0.004 * S],
      [doorCX + doorW * 0.5 - frameThick * 0.5, -0.04 * S + hy, 0.034 * S],
      0.008 * S, matTrim, { embed: 0.008 * S, parent: doorOffset }
    );
  }

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 8);
  for (const ky of [-doorH * 0.34, doorH * 0.34]) {
    const kn = makeMesh(`door_hinge_knuckle_${ky > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matTrim);
    kn.position.set(0, ky, -0.004 * S);
    doorOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // --- Articulated Lower Dispense Pickup Flap (`flap_pivot`) ---
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [L.dispX, L.binTopY - 0.018 * S, L.dispFrontZ - 0.016 * S], {
    role: 'dispense_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 62] },
    defaultOpenRatio: openAmount * 0.6
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 0.68, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.dispW - 0.095 * S, L.binH - 0.036 * S, 0.018 * S, 0.005 * S, 1, 2.4));
  const flapMesh = markNamedPart(makeMesh('dispense_push_flap', flapGeo, matMetal));
  flapMesh.position.set(0, -(L.binH - 0.036 * S) * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapGripGeo = makeRoundedBox(L.dispW * 0.42, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.4);
  const flapGrip = makeMesh('dispense_flap_grip', flapGripGeo, matGlow, false);
  flapGrip.position.set(0, -(L.binH - 0.075 * S), 0.012 * S);
  flapOffset.add(flapGrip);
  flapGripGeo.dispose();

  // --- Optional Side Urban Recycling Bin + Rain Visor (Structure Knob) ---
  if (L.hasSideRecycleBin) {
    const binBodyGeo = makeRoundedBox(L.binW, L.binSideH, L.binSideD, 0.026 * S, 2, smooth, 1.04);
    const binBody = markNamedPart(makeMesh('side_recycle_bin', binBodyGeo, matBin));
    binBody.position.set(L.binSideX, L.binSideH * 0.5, 0.02 * S);
    animGroup.add(binBody);
    binBodyGeo.dispose();

    const binHoodGeo = makeBeveledExtrude(
      [[-L.binSideD * 0.48, 0], [L.binSideD * 0.48, 0], [L.binSideD * 0.44, 0.14 * S], [-L.binSideD * 0.32, 0.20 * S], [-L.binSideD * 0.48, 0.14 * S]],
      L.binW + 0.014 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 2 }
    );
    const binHood = markNamedPart(makeMesh('side_recycle_hood', binHoodGeo, matTrim));
    binHood.position.set(L.binSideX, L.binSideH - 0.010 * S, 0.02 * S);
    animGroup.add(binHood);
    binHoodGeo.dispose();

    const slotRingGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
    const slotRing = makeMesh('recycle_bottle_ring', slotRingGeo, matStripe);
    slotRing.position.set(L.binSideX, L.binSideH + 0.072 * S, 0.02 * S + L.binSideD * 0.46);
    animGroup.add(slotRing);
    slotRingGeo.dispose();

    // Structural mounting straps bridging machine wall to side bin
    for (const by of [0.22 * S, 0.54 * S]) {
      makeStrutBetween(`bin_mount_bracket_${by > 0.35 * S ? 't' : 'b'}`,
        [L.cabW * 0.5 - 0.015 * S, by, 0.02 * S],
        [L.binSideX - L.binW * 0.5 + 0.015 * S, by, 0.02 * S],
        0.016 * S, matTrim, { embed: 0.012 * S, parent: animGroup }
      );
    }

    // Angled front urban rain canopy over marquee
    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.032 * S, 0.24 * S, 0.010 * S, 1, 2.5));
    const visor = markNamedPart(makeMesh('urban_rain_visor', visorGeo, matTrim));
    visor.position.set(0, L.totalH - 0.010 * S, L.cabD * 0.5 + 0.08 * S);
    visor.rotation.x = 0.16;
    animGroup.add(visor);
    visorGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [L.dispX, L.binBotY + 0.035 * S, L.dispFrontZ - 0.12 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.ctrlX, panelY, L.dispFrontZ + 0.035 * S], [0, 0, 0], {
    accepts: ['vfx_status']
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