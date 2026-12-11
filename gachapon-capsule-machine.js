// Asset: gachapon_capsule_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Japanese arcade capsule dispenser with rotary crank, hinged refill lid, clear hopper & prize capsules.
export const meta = {
  id: 'gachapon_capsule_machine',
  name: 'Gachapon Capsule Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['gachapon', 'capsule', 'vending', 'arcade', 'retro', 'toy', 'japan', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside clear capsule hopper for prize drops or glowing relic displays',
    top_stack: 'Top crown of hinged refill lid for stacking plushies, signs, or small props',
    slot_1: 'Front dispenser chute tray where freshly vended capsules appear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tokyo_red',
      options: ['tokyo_red', 'pastel_mint', 'arcade_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.60,
      step: 0.02
    },
    displayTier: {
      type: 'select',
      group: 'structure',
      default: 'marquee_pedestal',
      options: ['tabletop', 'pedestal', 'marquee_pedestal']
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
      label: 'Tokyo Arcade Hero',
      values: { colorway: 'tokyo_red', accentColor: '', bodyWidth: 0.48, displayTier: 'marquee_pedestal', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Countertop Mint Mini',
      values: { colorway: 'pastel_mint', accentColor: '', bodyWidth: 0.40, displayTier: 'tabletop', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gold Dispenser',
      values: { colorway: 'arcade_gold', accentColor: '', bodyWidth: 0.58, displayTier: 'marquee_pedestal', openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Arcade',
      values: { colorway: 'tokyo_red', accentColor: '#00E5FF', bodyWidth: 0.50, displayTier: 'marquee_pedestal', openAmount: 0.2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Refill Pedestal',
      values: { colorway: 'pastel_mint', accentColor: '#FF9E2C', bodyWidth: 0.54, displayTier: 'pedestal', openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'arcade_token_changer',
    'retro_claw_machine',
    'collectible_capsule_set',
    'neon_arcade_standee'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tokyo_red', 'pastel_mint', 'arcade_gold'], 'tokyo_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.40, 0.60, 0.48);
  const displayTier = pick(options.displayTier, ['tabletop', 'pedestal', 'marquee_pedestal'], 'marquee_pedestal');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, displayTier, openAmount, nightMode, scale: scaleVal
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
    tokyo_red:   { primary: '#D93848', trim: '#FFF6E5', dark: '#2E333B', chrome: '#C6D0DA', glow: '#FF9E2C', posterBg: '#FFE36E' },
    pastel_mint: { primary: '#49B6A0', trim: '#FFF8EC', dark: '#343B46', chrome: '#CFD8E2', glow: '#FF5E8E', posterBg: '#FFD6E5' },
    arcade_gold: { primary: '#E5A93B', trim: '#2E3542', dark: '#252A32', chrome: '#D4DCE4', glow: '#00E5FF', posterBg: '#C8F2FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.tokyo_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const hasStand = displayTier !== 'tabletop';
  const hasMarquee = displayTier === 'marquee_pedestal';
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.35);

  const cabW = bodyWidth * S;
  const cabD = bodyWidth * 0.92 * S;
  const cabH = 0.44 * S;
  const footH = (hasStand ? 0.026 : 0.032) * S;
  const plinthH = 0.056 * S;
  const standH = hasStand ? 0.46 * S : 0;
  const collarH = 0.034 * S;
  const cabBotY = hasStand ? (footH + standH) : footH;
  const cabTopY = cabBotY + cabH;
  const globeW = cabW * 0.90;
  const globeD = cabD * 0.88;
  const globeH = 0.44 * S;
  const globeBotY = cabTopY + 0.022 * S;
  const globeTopY = globeBotY + globeH;
  const lidH = 0.088 * S;
  const marqueeW = globeW * 0.86;
  const marqueeH = 0.145 * S;
  const marqueeD = 0.042 * S;
  const frontZ = cabD * 0.5;
  const crankY = cabBotY + cabH * 0.64;
  const chuteW = cabW * 0.50;
  const chuteH = 0.145 * S;
  const chuteD = 0.048 * S;
  const chuteY = cabBotY + cabH * 0.24;
  const rCap = 0.042 * S;

  const L = strictLayout({
    S, hasStand, hasMarquee, smooth,
    cabW, cabD, cabH, footH, plinthH, standH, collarH,
    cabBotY, cabTopY, globeW, globeD, globeH, globeBotY, globeTopY,
    lidH, marqueeW, marqueeH, marqueeD, frontZ,
    crankY, chuteW, chuteH, chuteD, chuteY, rCap
  });

  const matPrimary = makeMat('mat_gacha_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.38, metalness: 0.12,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_gacha_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.04
  });
  const matDark = makeMat('mat_gacha_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_gacha_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_gacha_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, renderOrder: 6
  });
  const matGlow = makeMat('mat_gacha_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCapRed = makeMat('mat_cap_coral', 'cloth_accent', { color: '#FF5C6C', roughness: 0.22, metalness: 0.04 });
  const matCapBlue = makeMat('mat_cap_sky', 'cloth_accent', { color: '#3FA4F6', roughness: 0.22, metalness: 0.04 });
  const matCapYellow = makeMat('mat_cap_sunny', 'cloth_accent', { color: '#FFD24C', roughness: 0.22, metalness: 0.04 });
  const matCapMint = makeMat('mat_cap_mint', 'cloth_accent', { color: '#58D68D', roughness: 0.22, metalness: 0.04 });
  const matCapCream = makeMat('mat_cap_cream', 'secondary_trim', { color: '#FFF8EE', roughness: 0.26, metalness: 0.02 });
  const capTopMats = [matCapRed, matCapBlue, matCapYellow, matCapMint];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tokyo_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gacha_primary) matByName.mat_gacha_primary.color.set(p.primary);
    if (matByName.mat_gacha_trim) matByName.mat_gacha_trim.color.set(p.trim);
    if (matByName.mat_gacha_dark) matByName.mat_gacha_dark.color.set(p.dark);
    if (matByName.mat_gacha_chrome) matByName.mat_gacha_chrome.color.set(p.chrome);
    if (matByName.mat_gacha_glow) {
      matByName.mat_gacha_glow.color.set(gHex);
      setDayEmissive(matByName.mat_gacha_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_gacha_glow, gHex, 1.45);
    }
  });

  // 1. Base / Pedestal Stand or Tabletop Feet
  const rFoot = 0.032 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.94, L.footH * 0.65], [rFoot * 0.72, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  const footSpanX = (L.hasStand ? L.cabW * 0.56 : L.cabW * 0.42) - rFoot;
  const footSpanZ = (L.hasStand ? L.cabD * 0.56 : L.cabD * 0.42) - rFoot;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`gacha_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * footSpanX, 0, sz * footSpanZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  if (L.hasStand) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 1.12, L.plinthH, L.cabD * 1.12, 0.018 * S, 2, L.smooth, 0.94));
    const plinth = markNamedPart(makeMesh('gacha_pedestal_plinth', plinthGeo, matDark));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const colH = L.standH - L.plinthH - L.collarH + 0.024 * S;
    const colGeo = makeRoundedBox(L.cabW * 0.68, colH, L.cabD * 0.66, 0.028 * S, 2, L.smooth, 0.90);
    const colMesh = markNamedPart(makeMesh('gacha_pedestal_column', colGeo, matTrim));
    colMesh.position.set(0, L.footH + L.plinthH + colH * 0.5 - 0.012 * S, 0);
    animGroup.add(colMesh);
    colGeo.dispose();

    const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, colH * 0.76, 0.018 * S, 0.006 * S, 1, 2.4));
    for (const [ri, rx] of [-0.10 * S, 0, 0.10 * S].entries()) {
      const rib = makeMesh(`pedestal_front_rib_${ri + 1}`, ribGeo, matPrimary);
      rib.position.set(rx, L.footH + L.plinthH + colH * 0.5 - 0.010 * S, L.cabD * 0.33 + 0.004 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.42, colH * 0.62, 0.016 * S, 0.006 * S, 1, 2.5));
    const rearDoor = makeMesh('pedestal_service_door', rearDoorGeo, matDark);
    rearDoor.position.set(0, L.footH + L.plinthH + colH * 0.48, -L.cabD * 0.33 - 0.002 * S);
    animGroup.add(rearDoor);
    rearDoorGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.94, L.collarH + 0.012 * S, L.cabD * 0.92, 0.012 * S, 2, L.smooth));
    const collar = makeMesh('gacha_pedestal_collar', collarGeo, matChrome);
    collar.position.set(0, L.cabBotY - L.collarH * 0.5 + 0.004 * S, 0);
    animGroup.add(collar);
    collarGeo.dispose();
  }

  // 2. Main Lower Cabinet Body
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.040 * S, 2, L.smooth, 0.97);
  const cabMesh = markNamedPart(makeMesh('gacha_cabinet_body', cabGeo, matPrimary));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const sideTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.cabH * 0.72, L.cabD * 0.76, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`cabinet_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matTrim);
    sideTrim.position.set(sx * (L.cabW * 0.5 + 0.002 * S), L.cabBotY + L.cabH * 0.50, 0);
    animGroup.add(sideTrim);
  }
  sideTrimGeo.dispose();

  // Rear Maintenance Panel & Coin Box Lock (back_34 detail)
  const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.70, L.cabH * 0.66, 0.016 * S, 0.008 * S, 1, 2.4));
  const backPanel = makeMesh('cabinet_rear_panel', backPanelGeo, matTrim);
  backPanel.position.set(0, L.cabBotY + L.cabH * 0.50, -L.frontZ - 0.004 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const rBackLock = 0.018 * S;
  const backLockGeo = makeLatheProfile([
    [0, 0], [rBackLock, 0], [rBackLock, 0.012 * S], [rBackLock * 0.75, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  const backLock = makeMesh('cabinet_rear_lock', backLockGeo, matChrome);
  backLock.rotation.x = -Math.PI / 2;
  backLock.position.set(0, L.cabBotY + L.cabH * 0.70, -L.frontZ - 0.010 * S);
  animGroup.add(backLock);
  backLockGeo.dispose();

  // Front Chrome Control Faceplate
  const faceW = L.cabW * 0.78;
  const faceH = L.cabH * 0.44;
  const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceW, faceH, 0.024 * S, 0.014 * S, 2, 2.5));
  const faceMesh = markNamedPart(makeMesh('gacha_control_faceplate', faceGeo, matChrome));
  faceMesh.position.set(0, L.crankY, L.frontZ + 0.004 * S);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // Rotary Turn Crank (Zeroed Rest Pose)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [-0.032 * S, L.crankY, L.frontZ + 0.016 * S], {
    role: 'crank_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const crankOffset = makeOffsetGroup(crankPivot, 'crank_spin_offset', { rot: [0, 0, -openAmount * Math.PI * 1.5] });

  const rHub = 0.062 * S;
  const hubGeo = makeLatheProfile([
    [0, 0], [rHub, 0], [rHub * 0.96, 0.018 * S], [rHub * 0.80, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(18, 12));
  const hubMesh = makeMesh('crank_dial_hub', hubGeo, matTrim);
  hubMesh.rotation.x = Math.PI / 2;
  crankOffset.add(hubMesh);
  hubGeo.dispose();

  const barPts = [
    [-0.072 * S, 0.018 * S], [0.072 * S, 0.018 * S],
    [0.080 * S, 0.0], [0.072 * S, -0.018 * S],
    [-0.072 * S, -0.018 * S], [-0.080 * S, 0.0]
  ];
  const barGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(barPts, 0.034 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const barMesh = markNamedPart(makeMesh('crank_turn_handle', barGeo, matChrome));
  barMesh.position.set(0, 0, 0.028 * S);
  crankOffset.add(barMesh);
  barGeo.dispose();

  const centerCapGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const centerCap = makeMesh('crank_center_cap', centerCapGeo, matPrimary);
  centerCap.scale.set(1, 1, 0.45);
  centerCap.position.set(0, 0, 0.046 * S);
  crankOffset.add(centerCap);
  centerCapGeo.dispose();

  // Asymmetric Coin Slot & Return Button Assembly
  const coinX = faceW * 0.30;
  const coinBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.112 * S, 0.018 * S, 0.008 * S, 1, 2.5));
  const coinBezel = makeMesh('coin_slot_bezel', coinBezelGeo, matTrim);
  coinBezel.position.set(coinX, L.crankY, L.frontZ + 0.016 * S);
  animGroup.add(coinBezel);
  coinBezelGeo.dispose();

  const coinSlitGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  const coinSlit = makeMesh('coin_entry_slit', coinSlitGeo, matDark);
  coinSlit.position.set(coinX, L.crankY + 0.022 * S, L.frontZ + 0.024 * S);
  animGroup.add(coinSlit);
  coinSlitGeo.dispose();

  const returnBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.016 * S, 0.005 * S, 1, 2.4));
  const returnBtn = makeMesh('coin_return_button', returnBtnGeo, matPrimary);
  returnBtn.position.set(coinX, L.crankY - 0.026 * S, L.frontZ + 0.024 * S);
  animGroup.add(returnBtn);
  returnBtnGeo.dispose();

  const rLed = 0.011 * S;
  const ledMesh = makeMesh('coin_status_led', new THREE.SphereGeometry(rLed, 10, 8), matGlow, false);
  ledMesh.scale.set(1, 1, 0.65);
  ledMesh.position.set(-faceW * 0.36, L.crankY + faceH * 0.28, L.frontZ + 0.018 * S);
  animGroup.add(ledMesh);

  // Lower Recessed Capsule Dispenser Chute & Hinged Flap
  const chuteGeo = makeRecessedPanel(L.chuteW, L.chuteH, L.chuteD, 0.022 * S, L.chuteD * 0.68, 0.008 * S, { face: '+z' });
  const chuteMesh = markNamedPart(makeMesh('gacha_dispenser_chute', chuteGeo, matDark));
  chuteMesh.position.set(0, L.chuteY, L.frontZ + L.chuteD * 0.5 - 0.004 * S);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const flapHingeY = L.chuteY + L.chuteH * 0.5 - 0.024 * S;
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, flapHingeY, L.frontZ + L.chuteD - 0.008 * S], {
    role: 'chute_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] }
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 0.85, 0, 0] });

  const flapH = L.chuteH - 0.048 * S;
  const flapGeo = makeRoundedBox(L.chuteW - 0.048 * S, flapH, 0.010 * S, 0.003 * S, 1, 2.4);
  const flapMesh = makeMesh('chute_clear_flap', flapGeo, matGlass, false);
  flapMesh.position.set(0, -flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const flapLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chuteW - 0.056 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const flapLip = makeMesh('chute_flap_pull_lip', flapLipGeo, matChrome);
  flapLip.position.set(0, -flapH + 0.008 * S, 0.006 * S);
  flapOffset.add(flapLip);
  flapLipGeo.dispose();

  // Dispensed Prize Capsule resting inside chute tray
  const hemiTopGeo = new THREE.SphereGeometry(L.rCap, lodSeg(14, 10), lodSeg(8, 6), 0, Math.PI * 2, 0, Math.PI * 0.5);
  const hemiBotGeo = new THREE.SphereGeometry(L.rCap, lodSeg(14, 10), lodSeg(8, 6), 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5);
  const dispCapGroup = K.makeGroup('dispensed_capsule');
  dispCapGroup.position.set(0, L.chuteY - L.chuteH * 0.5 + 0.022 * S + L.rCap * 0.86, L.frontZ + 0.016 * S);
  dispCapGroup.rotation.set(0.35, 0.4, -0.25);
  dispCapGroup.add(makeMesh('dispensed_cap_top', hemiTopGeo, matCapYellow));
  dispCapGroup.add(makeMesh('dispensed_cap_bot', hemiBotGeo, matCapCream));
  animGroup.add(dispCapGroup);

  // Price Badge Decal on front cabinet
  const matPriceDecal = makeCanvasDecal('mat_gacha_price_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D93848';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('200 YEN', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#D93848';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('TURN RIGHT ->', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05 });
  mountSurfaceDecal('gacha_price_plate', faceMesh, matPriceDecal, [faceW * 0.34, faceH * 0.24], {
    face: '+z',
    offsetUV: [-faceW * 0.22, -faceH * 0.30],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Transition Collar & Clear Acrylic Capsule Hopper
  const deckCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.globeW + 0.028 * S, 0.036 * S, L.globeD + 0.028 * S, 0.016 * S, 2, L.smooth));
  const deckCollar = makeMesh('hopper_base_collar', deckCollarGeo, matTrim);
  deckCollar.position.set(0, L.cabTopY + 0.012 * S, 0);
  animGroup.add(deckCollar);
  deckCollarGeo.dispose();

  const funnelGeo = makeLatheProfile([
    [0, 0], [L.globeW * 0.36, 0], [L.globeW * 0.42, 0.032 * S], [L.globeW * 0.20, 0.032 * S], [L.globeW * 0.14, 0.012 * S], [0, 0.012 * S]
  ], lodSeg(18, 12));
  const funnelMesh = makeMesh('hopper_inner_funnel', funnelGeo, matDark);
  funnelMesh.position.set(0, L.globeBotY + 0.004 * S, 0);
  animGroup.add(funnelMesh);
  funnelGeo.dispose();

  const haloRingGeo = new THREE.TorusGeometry(L.globeW * 0.36, 0.008 * S, 8, lodSeg(24, 16));
  const haloRing = makeMesh('hopper_glow_ring', haloRingGeo, matGlow, false);
  haloRing.rotation.x = Math.PI / 2;
  haloRing.position.set(0, L.globeBotY + 0.018 * S, 0);
  animGroup.add(haloRing);
  haloRingGeo.dispose();

  // Packed Interior Gachapon Capsules (3 analytical layers inside globe bounds)
  const capStep = L.rCap * 2.08;
  const maxCols = Math.max(2, Math.floor((L.globeW - 0.06 * S) / capStep));
  const maxRows = Math.max(2, Math.floor((L.globeD - 0.07 * S) / capStep));
  let capIdx = 0;
  for (let layer = 0; layer < 3; layer++) {
    const cols = layer === 2 ? Math.max(2, maxCols - 1) : maxCols;
    const rows = layer === 2 ? Math.max(2, maxRows - 1) : maxRows;
    const ly = L.globeBotY + 0.032 * S + L.rCap + layer * (L.rCap * 1.62);
    for (let ix = 0; ix < cols; ix++) {
      for (let iz = 0; iz < rows; iz++) {
        if (layer === 2 && (ix + iz) % 2 === 1) continue;
        const cx = (ix - (cols - 1) * 0.5) * capStep + (rand() - 0.5) * 0.010 * S;
        const cz = (iz - (rows - 1) * 0.5) * capStep + (rand() - 0.5) * 0.010 * S + (layer % 2 === 1 ? 0.012 * S : -0.008 * S);
        const capNode = K.makeGroup(`capsule_item_${++capIdx}`);
        capNode.position.set(cx, ly, cz);
        capNode.rotation.set((rand() - 0.5) * 1.8, rand() * Math.PI * 2, (rand() - 0.5) * 1.8);
        const topMat = capTopMats[(capIdx + layer) % capTopMats.length];
        capNode.add(makeMesh(`cap_top_${capIdx}`, hemiTopGeo, topMat));
        capNode.add(makeMesh(`cap_bot_${capIdx}`, hemiBotGeo, matCapCream));
        animGroup.add(capNode);
      }
    }
  }
  hemiTopGeo.dispose();
  hemiBotGeo.dispose();

  // Interior Prize Poster Board (mounted at rear inside hopper facing +Z through glass)
  const posterW = L.globeW * 0.78;
  const posterH = L.globeH * 0.52;
  const posterBoardGeo = makeRoundedBox(posterW, posterH, 0.012 * S, 0.004 * S, 1, 2.4);
  const posterBoard = markNamedPart(makeMesh('hopper_poster_board', posterBoardGeo, matTrim));
  posterBoard.position.set(0, L.globeBotY + L.globeH * 0.64, -L.globeD * 0.5 + 0.024 * S);
  animGroup.add(posterBoard);
  posterBoardGeo.dispose();

  const matPosterDecal = makeCanvasDecal('mat_gacha_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.primary;
    ctx2d.fillRect(0, 0, w, h * 0.30);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GACHA SERIES', w * 0.5, h * 0.16, w - 36);
    const cols = ['#FF5C6C', '#3FA4F6', '#FFD24C', '#58D68D'];
    for (let i = 0; i < 4; i++) {
      const bx = w * (0.18 + i * 0.215);
      const by = h * 0.62;
      ctx2d.fillStyle = cols[i];
      ctx2d.beginPath();
      ctx2d.arc(bx, by, 34, Math.PI, 0);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFF8EE';
      ctx2d.beginPath();
      ctx2d.arc(bx, by, 34, 0, Math.PI);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2E333B';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(bx, by, 34, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('COLLECT ALL 4!', w * 0.5, h * 0.88, w - 36);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.02, transparent: false });
  mountSurfaceDecal('hopper_poster_graphic', posterBoard, matPosterDecal, [posterW * 0.94, posterH * 0.92], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Outer Clear Acrylic Hopper Shell + 4 Chrome Corner Mullions
  const globeGeo = makeRoundedBox(L.globeW, L.globeH, L.globeD, 0.052 * S, 2, 2.25);
  const globeMesh = markNamedPart(makeMesh('gacha_clear_hopper', globeGeo, matGlass, false));
  globeMesh.position.set(0, L.globeBotY + L.globeH * 0.5, 0);
  animGroup.add(globeMesh);
  globeGeo.dispose();

  const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.globeH + 0.012 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const mullion = makeMesh(`hopper_mullion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, mullionGeo, matChrome);
      mullion.position.set(sx * (L.globeW * 0.5 - 0.012 * S), L.globeBotY + L.globeH * 0.5, sz * (L.globeD * 0.5 - 0.012 * S));
      animGroup.add(mullion);
    }
  }
  mullionGeo.dispose();

  // 4. Hinged Top Refill Lid (Zeroed Rest Pose, Hinge at Upper-Rear Rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.globeTopY, -L.globeD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.globeW + 0.026 * S, 0.028 * S, L.globeD + 0.026 * S, 0.012 * S, 2, L.smooth));
  const lidCollar = makeMesh('lid_rim_collar', lidCollarGeo, matTrim);
  lidCollar.position.set(0, 0.008 * S, L.globeD * 0.5);
  lidOffset.add(lidCollar);
  lidCollarGeo.dispose();

  const lidHoodGeo = makeRoundedBox(L.globeW * 1.02, L.lidH, L.globeD * 1.02, 0.036 * S, 2, 2.25, 0.84);
  const lidHood = markNamedPart(makeMesh('gacha_top_lid', lidHoodGeo, matPrimary));
  lidHood.position.set(0, 0.018 * S + L.lidH * 0.5, L.globeD * 0.5);
  lidOffset.add(lidHood);
  lidHoodGeo.dispose();

  const rTopLock = 0.026 * S;
  const topLockGeo = makeLatheProfile([
    [0, 0], [rTopLock, 0], [rTopLock * 0.92, 0.016 * S], [rTopLock * 0.68, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10));
  const topLock = makeMesh('lid_crown_lock', topLockGeo, matChrome);
  topLock.position.set(0, 0.014 * S + L.lidH, L.globeD * 0.5);
  lidOffset.add(topLock);
  topLockGeo.dispose();

  // Rear Hinge Knuckles (back_34 detail)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4));
  for (const [ki, kx] of [-L.globeW * 0.28, L.globeW * 0.28].entries()) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${ki + 1}`, knuckleGeo, matChrome);
    knuckle.position.set(kx, 0.004 * S, -0.008 * S);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // Optional Illuminated Marquee Signboard (mounted on lidOffset so it tilts with lid cleanly)
  if (L.hasMarquee) {
    const signY = 0.018 * S + L.lidH + 0.034 * S + L.marqueeH * 0.5;
    const signZ = L.globeD * 0.56;
    for (const [si, sx] of [-L.marqueeW * 0.30, L.marqueeW * 0.30].entries()) {
      makeStrutBetween(
        `marquee_post_${si + 1}`,
        [sx, 0.018 * S + L.lidH - 0.014 * S, signZ],
        [sx, signY - L.marqueeH * 0.42, signZ],
        0.011 * S, matChrome, { embed: 0.012 * S, parent: lidOffset }
      );
    }

    const marqueeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.016 * S, 2, 2.35));
    const marqueeFrame = markNamedPart(makeMesh('gacha_marquee_sign', marqueeFrameGeo, matPrimary));
    marqueeFrame.position.set(0, signY, signZ);
    lidOffset.add(marqueeFrame);
    marqueeFrameGeo.dispose();

    const marqueeStripGeo = makeRoundedBox(L.marqueeW + 0.010 * S, L.marqueeH + 0.010 * S, L.marqueeD * 0.36, 0.014 * S, 1, 2.4);
    const marqueeStrip = makeMesh('marquee_glow_trim', marqueeStripGeo, matGlow, false);
    marqueeStrip.position.set(0, signY, signZ);
    lidOffset.add(marqueeStrip);
    marqueeStripGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_gacha_marquee_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.primary;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.primary;
      ctx2d.font = 'bold 74px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GACHAPON', w * 0.5, h * 0.52, w - 44);
    }, {
      width: 512, height: 192, roughness: 0.28, metalness: 0.02,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.06,
      nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('marquee_front_graphic', marqueeFrame, matMarqueeDecal, [L.marqueeW * 0.88, L.marqueeH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // 5. Standard Hardware Interface Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.globeBotY + L.globeH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [
    0,
    0.018 * S + L.lidH + (L.hasMarquee ? 0.034 * S + L.marqueeH : 0.020 * S),
    L.globeD * 0.5
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.chuteY - L.chuteH * 0.22, L.frontZ + 0.024 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_gachapon_body',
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