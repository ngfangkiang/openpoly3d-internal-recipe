// Asset: chrome_beer_tower | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Commercial countertop draft beer tower with articulated pull taps, recessed drip tray, and rear glycol manifold.

export const meta = {
  id: 'chrome_beer_tower',
  name: 'Chrome Beer Tower',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'interactive_lever', 'beverage_dispenser', 'customizable_colorway'],
  sceneTags: ['bar', 'pub', 'tavern', 'beer', 'chrome', 'dispenser', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary glass placement spot on the drip tray directly beneath the main faucet spout',
    slot_2: 'Secondary glass placement spot beneath the flanking faucet spout',
    top_stack: 'Top crown cap of the draft tower for a coaster or miniature bar emblem'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mirror_chrome',
      options: ['mirror_chrome', 'vintage_brass', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    tapCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasDripTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pourAmount: {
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
      label: 'Triple Chrome Draft',
      values: { colorway: 'mirror_chrome', accentColor: '', towerHeight: 0.48, tapCount: 3, hasDripTray: true, pourAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Single Tap',
      values: { colorway: 'matte_obsidian', accentColor: '', towerHeight: 0.38, tapCount: 1, hasDripTray: false, pourAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Brass Pour',
      values: { colorway: 'vintage_brass', accentColor: '', towerHeight: 0.60, tapCount: 3, hasDripTray: true, pourAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Late-Night Pub Glow',
      values: { colorway: 'mirror_chrome', accentColor: '#FF9E2C', towerHeight: 0.50, tapCount: 2, hasDripTray: true, pourAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Twin Obsidian Bar Tap',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', towerHeight: 0.44, tapCount: 2, hasDripTray: false, pourAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'frosted_beer_mug',
    'oak_bar_stool',
    'neon_pub_sign',
    'wooden_beer_keg'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mirror_chrome', 'vintage_brass', 'matte_obsidian'], 'mirror_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.38, 0.60, 0.48);
  const tapCount = clampInt(options.tapCount, 1, 3, 3);
  const hasDripTray = options.hasDripTray !== undefined ? Boolean(options.hasDripTray) : true;
  const pourAmount = clamp(options.pourAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, towerHeight, tapCount, hasDripTray, pourAmount, nightMode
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
    mirror_chrome:  { metal: '#DCE4EC', trim: '#525C68', wood: '#6E3F24', rubber: '#262A30', badgeBg: '#1E293B', glow: '#FF9E2C' },
    vintage_brass:  { metal: '#D9A74A', trim: '#5C4426', wood: '#4A2B18', rubber: '#2B241E', badgeBg: '#2C1B12', glow: '#FFD166' },
    matte_obsidian: { metal: '#3B424D', trim: '#B8C4D0', wood: '#8B5A32', rubber: '#1C1F24', badgeBg: '#161B22', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mirror_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const gasketH = 0.012;
  const flangeH = 0.036;
  const rFlange = 0.088;
  const rColBot = 0.048;
  const rColTop = 0.044;
  const rBridge = 0.040;
  const bridgeY = towerHeight - 0.058;
  const tapSpacing = 0.112;
  const bridgeW = tapCount > 1 ? (tapCount - 1) * tapSpacing + 0.132 : 0.0;
  const trayW = Math.max(0.24, tapCount * 0.115 + 0.085);
  const trayH = 0.032;
  const trayD = 0.175;
  const trayZ = rFlange + trayD * 0.5 + 0.010;
  const tapFrontZ = tapCount > 1 ? rBridge : rColTop;
  const rMedallion = 0.025;
  const rGauge = 0.028;

  const L = strictLayout({
    towerHeight, tapCount, smooth,
    gasketH, flangeH, rFlange, rColBot, rColTop, rBridge,
    bridgeY, tapSpacing, bridgeW,
    trayW, trayH, trayD, trayZ, tapFrontZ,
    rMedallion, rGauge
  });

  const matChrome = makeMat('mat_tower_chrome', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58,
    hdrMetalness: 0.92, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.08,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tower_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.32, metalness: 0.52,
    hdrMetalness: 0.84, microKind: 'metal'
  });
  const matWood = makeMat('mat_tap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matRubber = makeMat('mat_tower_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_tap_acrylic', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tower_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mirror_chrome;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tower_chrome) matByName.mat_tower_chrome.color.set(p.metal);
    if (matByName.mat_tower_trim) matByName.mat_tower_trim.color.set(p.trim);
    if (matByName.mat_tap_wood) matByName.mat_tap_wood.color.set(p.wood);
    if (matByName.mat_tower_rubber) matByName.mat_tower_rubber.color.set(p.rubber);
    if (matByName.mat_tower_glow) {
      matByName.mat_tower_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tower_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_tower_glow, gHex, 1.35);
    }
  });

  // --- Base Gasket & Mounting Flange ---
  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rFlange + 0.006, 0], [L.rFlange + 0.006, L.gasketH * 0.72],
    [L.rFlange + 0.002, L.gasketH], [0, L.gasketH]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('tower_base_gasket', gasketGeo, matRubber));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, L.gasketH - 0.002], [L.rFlange, L.gasketH - 0.002],
    [L.rFlange, L.gasketH + 0.010], [L.rFlange * 0.86, L.gasketH + 0.018],
    [L.rColBot + 0.014, L.gasketH + L.flangeH * 0.72],
    [L.rColBot + 0.008, L.gasketH + L.flangeH], [0, L.gasketH + L.flangeH]
  ], 24);
  const flangeMesh = markNamedPart(makeMesh('tower_base_flange', flangeGeo, matChrome));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.010, 6);
  for (let bi = 0; bi < 4; bi++) {
    const ang = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`tower_base_bolt_${bi + 1}`, boltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * (L.rFlange - 0.014), L.gasketH + 0.014, Math.sin(ang) * (L.rFlange - 0.014));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // --- Main Vertical Draft Column ---
  const colTopY = L.tapCount > 1 ? L.bridgeY + L.rBridge * 0.92 : L.towerHeight;
  const colGeo = makeLatheProfile([
    [0, L.gasketH + L.flangeH - 0.010],
    [L.rColBot, L.gasketH + L.flangeH - 0.010],
    [L.rColBot + 0.004, L.gasketH + L.flangeH + 0.014],
    [L.rColBot, L.gasketH + L.flangeH + 0.026],
    [L.rColTop, colTopY - 0.032],
    [L.rColTop + 0.006, colTopY - 0.020],
    [L.rColTop + 0.006, colTopY - 0.008],
    [L.rColTop * 0.92, colTopY],
    [0, colTopY]
  ], 24);
  const colMesh = markNamedPart(makeMesh('tower_main_column', colGeo, matChrome));
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rColBot + 0.009, 0], [L.rColBot + 0.011, 0.009],
    [L.rColBot + 0.009, 0.018], [0, 0.018]
  ], 24);
  const midCollar = makeMesh('tower_mid_collar', collarGeo, matTrim);
  midCollar.position.set(0, L.gasketH + L.flangeH + (colTopY - L.gasketH - L.flangeH) * 0.36, 0);
  animGroup.add(midCollar);
  collarGeo.dispose();

  // --- Top Crown Cap & Crest Decal ---
  const crownBaseY = L.tapCount > 1 ? L.bridgeY + L.rBridge - 0.004 : L.towerHeight - 0.004;
  const crownGeo = makeLatheProfile([
    [0, 0], [L.rColTop + 0.008, 0], [L.rColTop + 0.008, 0.012],
    [L.rColTop * 0.88, 0.022], [L.rColTop * 0.72, 0.024], [0, 0.024]
  ], 24);
  const crownCap = markNamedPart(makeMesh('tower_crown_cap', crownGeo, matChrome));
  crownCap.position.set(0, crownBaseY, 0);
  animGroup.add(crownCap);
  crownGeo.dispose();

  const matTopCrest = makeCanvasDecal('mat_tower_top_crest', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DRAFT', w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EST. 1954', w * 0.5, h * 0.66, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('tower_crown_crest', crownCap, matTopCrest, [L.rColTop * 1.24, L.rColTop * 1.24], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: animGroup
  });

  // --- Horizontal T-Bar Manifold Bridge (tapCount >= 2) ---
  if (L.tapCount > 1) {
    const halfB = L.bridgeW * 0.5;
    const bridgeGeo = makeLatheProfile([
      [0, -halfB], [L.rBridge * 0.78, -halfB], [L.rBridge * 0.96, -halfB + 0.010],
      [L.rBridge + 0.005, -halfB + 0.018], [L.rBridge + 0.005, -halfB + 0.028],
      [L.rBridge, -halfB + 0.032], [L.rBridge, halfB - 0.032],
      [L.rBridge + 0.005, halfB - 0.028], [L.rBridge + 0.005, halfB - 0.018],
      [L.rBridge * 0.96, halfB - 0.010], [L.rBridge * 0.78, halfB], [0, halfB]
    ], 24);
    const bridgeMesh = markNamedPart(makeMesh('tower_manifold_bridge', bridgeGeo, matChrome));
    bridgeMesh.rotation.z = -Math.PI * 0.5;
    bridgeMesh.position.set(0, L.bridgeY, 0);
    animGroup.add(bridgeMesh);
    bridgeGeo.dispose();

    const ledStripGeo = makeRoundedBox(L.bridgeW * 0.72, 0.008, 0.012, 0.003, 1, 2.4);
    const ledStrip = markNamedPart(makeMesh('tower_underbridge_led', ledStripGeo, matGlow, false));
    ledStrip.position.set(0, L.bridgeY - L.rBridge - 0.002, 0.008);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    for (const sgn of [-1, 1]) {
      makeStrutBetween(
        `tower_bridge_gusset_${sgn > 0 ? 'l' : 'r'}`,
        [sgn * (L.rColTop * 0.72), L.bridgeY - 0.088, 0],
        [sgn * Math.min(halfB - 0.038, 0.115), L.bridgeY - L.rBridge * 0.68, 0],
        0.011, matTrim, { parent: animGroup, embed: 0.014 }
      );
    }
  }

  // --- Rear Cooling Service Plate, Glycol Lines & Pressure Gauge (Back-3/4 Detail) ---
  const rearPlateGeo = makeRecessedPanel(0.056, 0.115, 0.022, 0.008, 0.010, 0.004, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('tower_rear_service_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.gasketH + L.flangeH + 0.125, -(L.rColBot - 0.004));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const linePts = [
      [sgn * 0.016, L.gasketH + L.flangeH + 0.082, -(L.rColBot + 0.004)],
      [sgn * 0.026, L.gasketH + L.flangeH + 0.048, -(L.rColBot + 0.024)],
      [sgn * 0.028, L.gasketH + 0.026, -(L.rFlange - 0.014)],
      [sgn * 0.024, L.gasketH + 0.006, -(L.rFlange - 0.020)]
    ];
    const lineGeo = makeTaperedTube(linePts, 0.007, 10, 8, { capEnds: true });
    const lineMesh = makeMesh(`tower_glycol_line_${tag}`, lineGeo, matRubber);
    animGroup.add(lineMesh);
    lineGeo.dispose();
  }

  const gaugeY = L.gasketH + L.flangeH + 0.225;
  const gaugeStem = makeStrutBetween(
    'tower_gauge_stem',
    [0, gaugeY, -(L.rColTop * 0.65)],
    [0, gaugeY, -(L.rColTop + 0.024)],
    0.008, matTrim, { parent: animGroup, embed: 0.008 }
  );
  const gaugeGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 0.85, 0], [L.rGauge, 0.006],
    [L.rGauge, 0.022], [L.rGauge * 0.94, 0.026], [0, 0.026]
  ], 20);
  const gaugeBody = markNamedPart(makeMesh('tower_pressure_gauge', gaugeGeo, matTrim));
  gaugeBody.rotation.x = -Math.PI * 0.5;
  gaugeBody.position.set(0, gaugeY, -(L.rColTop + 0.018));
  animGroup.add(gaugeBody);
  gaugeGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.4, 0.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#262A30';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.32);
    ctx2d.stroke();
    ctx2d.fillStyle = '#262A30';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12 PSI', w * 0.5, h * 0.74, w * 0.56);
  }, { size: 256, clipCircle: true, roughness: 0.20, metalness: 0.05 });
  mountSurfaceDecal('tower_gauge_dial', gaugeBody, matGaugeDial, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '-z', shape: 'circle', surfaceOffset: 0.003, parent: animGroup
  });

  // --- Articulated Draft Tap Faucets & Pull Levers ---
  const BREW_LABELS = ['LAGER', 'IPA', 'STOUT'];
  const BREW_COLORS = ['#D99B26', '#2F8F5B', '#7B2C3B'];
  const tapXList = L.tapCount === 1
    ? [0]
    : L.tapCount === 2
      ? [-L.tapSpacing * 0.5, L.tapSpacing * 0.5]
      : [-L.tapSpacing, 0, L.tapSpacing];
  const primaryTapIdx = L.tapCount === 3 ? 1 : 0;

  const escutcheonGeo = makeLatheProfile([
    [0, -0.014], [0.025, -0.014], [0.025, 0.008],
    [0.019, 0.018], [0.016, 0.032], [0, 0.032]
  ], 18);
  const spoutPts = [
    [0, 0, 0.024],
    [0, 0.002, 0.068],
    [0, -0.008, 0.092],
    [0, -0.032, 0.100],
    [0, -0.066, 0.100]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.014, 0.015, 0.013, 0.010, 0.009], 14, 12, { capEnds: true });
  const bonnetGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.014, 0.016], [0.011, 0.024], [0, 0.024]
  ], 14);
  const handleStemGeo = makeLatheProfile([
    [0, -0.006], [0.0055, -0.006], [0.006, 0.026], [0.012, 0.036], [0.012, 0.044], [0, 0.044]
  ], 14);
  const handleGripGeo = makeLatheProfile([
    [0, 0.040], [0.011, 0.040], [0.016, 0.088],
    [0.022, 0.145], [0.019, 0.174], [0.012, 0.184], [0, 0.184]
  ], 18);
  const bezelGeo = makeLatheProfile([
    [0, -0.005], [L.rMedallion + 0.004, -0.005], [L.rMedallion + 0.004, 0.006],
    [L.rMedallion + 0.001, 0.009], [0, 0.009]
  ], 20);
  const glowRingGeo = new THREE.TorusGeometry(L.rMedallion + 0.003, 0.0035, 8, 20);
  const finialGeo = new THREE.SphereGeometry(0.013, 12, 10);

  const spoutTips = [];
  for (let i = 0; i < tapXList.length; i++) {
    const tx = tapXList[i];
    const tag = i === primaryTapIdx ? 'main' : (tx < 0 ? 'r' : 'l');
    const pivotName = i === primaryTapIdx ? 'lever_pivot' : `lever_${tag}_pivot`;
    const isPrimary = i === primaryTapIdx;

    const esc = makeMesh(`tap_escutcheon_${tag}`, escutcheonGeo, matChrome);
    esc.rotation.x = Math.PI * 0.5;
    esc.position.set(tx, L.bridgeY, L.tapFrontZ);
    animGroup.add(esc);

    const faucet = markNamedPart(makeMesh(`tap_faucet_${tag}`, spoutGeo, matChrome));
    faucet.position.set(tx, L.bridgeY, L.tapFrontZ);
    animGroup.add(faucet);

    const bonnet = makeMesh(`tap_bonnet_${tag}`, bonnetGeo, matTrim);
    bonnet.position.set(tx, L.bridgeY + 0.010, L.tapFrontZ + 0.068);
    animGroup.add(bonnet);

    const pullRad = isPrimary ? pourAmount * 0.48 : 0.0;
    const leverPivot = markNamedPart(mountPivotAtLocal(pivotName, animGroup, [tx, L.bridgeY + 0.032, L.tapFrontZ + 0.068], {
      role: 'tap_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 32] },
      defaultOpenRatio: isPrimary ? pourAmount : 0.0
    }));
    const leverOff = makeOffsetGroup(leverPivot, `${pivotName}_offset`, { rot: [pullRad, 0, 0] });

    const stem = makeMesh(`tap_stem_${tag}`, handleStemGeo, matChrome);
    const grip = markNamedPart(makeMesh(`tap_handle_${tag}`, handleGripGeo, matWood));
    const finial = makeMesh(`tap_finial_${tag}`, finialGeo, matGlass, false);
    finial.position.set(0, 0.191, 0);
    leverOff.add(stem, grip, finial);

    const bezel = makeMesh(`tap_medallion_bezel_${tag}`, bezelGeo, matChrome);
    bezel.rotation.x = Math.PI * 0.5;
    bezel.position.set(0, 0.128, 0.018);
    leverOff.add(bezel);

    const glowRing = makeMesh(`tap_medallion_glow_${tag}`, glowRingGeo, matGlow, false);
    glowRing.position.set(0, 0.128, 0.018);
    leverOff.add(glowRing);

    const labelText = BREW_LABELS[i % BREW_LABELS.length];
    const badgeCol = BREW_COLORS[i % BREW_COLORS.length];
    const matBadge = makeCanvasDecal(`mat_tap_badge_${tag}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = badgeCol;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFF6E5';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, w * 0.72);
    }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.12 });
    mountSurfaceDecal(`tap_badge_decal_${tag}`, bezel, matBadge, [L.rMedallion * 1.72, L.rMedallion * 1.72], {
      face: '+z', shape: 'circle', surfaceOffset: 0.003, parent: leverOff
    });

    spoutTips.push([tx, L.bridgeY - 0.066, L.tapFrontZ + 0.100]);
  }
  escutcheonGeo.dispose(); spoutGeo.dispose(); bonnetGeo.dispose();
  handleStemGeo.dispose(); handleGripGeo.dispose(); bezelGeo.dispose();
  glowRingGeo.dispose(); finialGeo.dispose();

  // --- Recessed Stainless Drip Tray & Slotted Grate ---
  if (hasDripTray) {
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.trayW, L.trayH, L.trayD, 0.014, L.trayH * 0.62, 0.005, { upAxis: '+y' }
    ));
    const trayMesh = markNamedPart(makeMesh('tower_drip_tray', trayGeo, matChrome));
    trayMesh.position.set(0, L.trayH * 0.5 + 0.004, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const padGeo = makeRoundedBox(0.026, 0.006, 0.026, 0.002, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(sx * (L.trayW * 0.5 - 0.024), 0.003, L.trayZ + sz * (L.trayD * 0.5 - 0.024));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();

    const slatCount = 6;
    const slatW = L.trayW - 0.036;
    const slatGeo = makeRoundedBox(slatW, 0.004, 0.011, 0.0015, 1, 2.4);
    for (let si = 0; si < slatCount; si++) {
      const frac = (si / (slatCount - 1)) - 0.5;
      const slat = makeMesh(`tray_grate_slat_${si + 1}`, slatGeo, matTrim);
      slat.position.set(0, L.trayH - 0.001, L.trayZ + frac * (L.trayD - 0.044));
      animGroup.add(slat);
    }
    slatGeo.dispose();

    const rinserGeo = makeLatheProfile([
      [0, 0], [0.022, 0], [0.022, 0.006], [0.014, 0.010], [0, 0.010]
    ], 16);
    const rinser = markNamedPart(makeMesh('tray_glass_rinser', rinserGeo, matChrome));
    rinser.position.set(0, L.trayH + 0.001, L.trayZ);
    animGroup.add(rinser);
    rinserGeo.dispose();

    makeStrutBetween(
      'tray_base_bridge',
      [0, L.gasketH * 0.9, L.rFlange * 0.72],
      [0, L.gasketH * 0.9, L.trayZ - L.trayD * 0.5 + 0.012],
      0.012, matRubber, { parent: animGroup, embed: 0.010 }
    );
  }

  // --- Sockets & Analytical Colliders ---
  const cupBaseY = hasDripTray ? L.trayH + 0.004 : 0.0;
  const primaryTip = spoutTips[primaryTapIdx] || [0, L.bridgeY - 0.066, L.tapFrontZ + 0.100];
  addSocket('slot_1', animGroup, [primaryTip[0], cupBaseY, primaryTip[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (spoutTips.length > 1) {
    const secondTip = spoutTips[primaryTapIdx === 0 ? 1 : 0];
    addSocket('slot_2', animGroup, [secondTip[0], cupBaseY, secondTip[2]], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('top_stack', animGroup, [0, crownBaseY + 0.024, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_beer_tower',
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