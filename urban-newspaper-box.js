// Asset: urban_newspaper_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Street-side newspaper vending dispenser with hinged glass door, interior stack & coin turret.

export const meta = {
  id: 'urban_newspaper_box',
  name: 'Urban Newspaper Box',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'newspaper', 'vending', 'kiosk', 'street', 'prop', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dispensing bay for newspaper stacks, flyers, or collectible pickups',
    top_stack: 'Top roof cap for coffee cups, flyers, or small urban props',
    slot_1: 'Front coin-return shelf for loose change or small street clutter'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'daily_crimson', 'vintage_mint']
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasCoinMechanism: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPaperStack: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Dispenser',
      values: { colorway: 'metro_blue', boxWidth: 0.52, hasCoinMechanism: true, hasPaperStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Free Weekly Box',
      values: { colorway: 'vintage_mint', boxWidth: 0.44, hasCoinMechanism: false, hasPaperStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Crimson Open Box',
      values: { colorway: 'daily_crimson', boxWidth: 0.64, hasCoinMechanism: true, hasPaperStack: true, openAmount: 0.65, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Nightlit Metro Stand',
      values: { colorway: 'metro_blue', boxWidth: 0.56, hasCoinMechanism: true, hasPaperStack: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Community Free Press',
      values: { colorway: 'vintage_mint', boxWidth: 0.60, hasCoinMechanism: false, hasPaperStack: true, openAmount: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'sidewalk_trash_bin',
    'city_bus_stop_sign',
    'retro_payphone_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'daily_crimson', 'vintage_mint'], 'metro_blue');
  const boxWidth = clamp(options.boxWidth, 0.44, 0.64, 0.52);
  const hasCoinMechanism = options.hasCoinMechanism !== undefined ? Boolean(options.hasCoinMechanism) : true;
  const hasPaperStack = options.hasPaperStack !== undefined ? Boolean(options.hasPaperStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, boxWidth, hasCoinMechanism, hasPaperStack, openAmount, nightMode, scale: scaleVal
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
    metro_blue:    { body: '#2F6FD6', trim: '#EEF3F8', iron: '#353D47', chrome: '#B8C4D0', brass: '#D4A24C', paper: '#F2EAD9', led: '#00E5FF', bannerBg: '#1B3F7A', bannerTxt: '#FFF6E5' },
    daily_crimson: { body: '#C93B4B', trim: '#FFF6E5', iron: '#343A44', chrome: '#C2CCD6', brass: '#D4A24C', paper: '#F4ECDC', led: '#FF9E2C', bannerBg: '#7A1C28', bannerTxt: '#FFF6E5' },
    vintage_mint:  { body: '#3B8C78', trim: '#F4EFE2', iron: '#3B424C', chrome: '#BDC8D2', brass: '#D4A24C', paper: '#EFE7D4', led: '#FF9E2C', bannerBg: '#1F5447', bannerTxt: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;

  const S = scaleVal;
  const cabW = boxWidth * S;
  const cabH = 0.58 * S;
  const cabD = 0.42 * S;
  const wallT = 0.036 * S;
  const recessD = cabD - 0.056 * S;
  const pedBaseW = cabW * 0.88;
  const pedBaseH = 0.048 * S;
  const pedBaseD = cabD * 0.88;
  const pedColW = cabW * 0.34;
  const pedColH = 0.34 * S;
  const pedColD = cabD * 0.34;
  const cabBotY = pedBaseH + pedColH;
  const cabTopY = cabBotY + cabH;
  const roofW = cabW + 0.034 * S;
  const roofH = 0.050 * S;
  const roofD = cabD + 0.046 * S;
  const roofTopY = cabTopY + roofH - 0.008 * S;
  const doorW = cabW - wallT * 1.05;
  const doorH = cabH - wallT * 1.05;
  const doorThick = 0.026 * S;
  const doorBorder = 0.042 * S;
  const doorCenterY = cabBotY + cabH * 0.5;
  const doorHingeX = -cabW * 0.5 + wallT * 0.52;
  const doorHingeZ = cabD * 0.5 + 0.010 * S;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const innerFloorY = cabBotY + wallT;
  const coinHeadW = cabW * 0.32;
  const coinHeadH = 0.21 * S;
  const coinHeadD = cabD * 0.72;
  const coinHeadX = cabW * 0.30;
  const marqueeW = hasCoinMechanism ? cabW * 0.56 : cabW * 0.88;
  const marqueeH = hasCoinMechanism ? 0.155 * S : 0.145 * S;
  const marqueeD = cabD * 0.64;
  const marqueeX = hasCoinMechanism ? -cabW * 0.17 : 0;
  const smoothness = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.65, 2.4) : 2.4;

  const L = strictLayout({
    S, cabW, cabH, cabD, wallT, recessD,
    pedBaseW, pedBaseH, pedBaseD, pedColW, pedColH, pedColD,
    cabBotY, cabTopY, roofW, roofH, roofD, roofTopY,
    doorW, doorH, doorThick, doorBorder, doorCenterY, doorHingeX, doorHingeZ,
    innerW, innerH, innerFloorY,
    coinHeadW, coinHeadH, coinHeadD, coinHeadX,
    marqueeW, marqueeH, marqueeD, marqueeX,
    hasCoinMechanism, hasPaperStack, smoothness
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.08
  });
  const matIron = makeMat('mat_box_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_box_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_box_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_box_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });
  const matGlass = makeMat('mat_box_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_box_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.10,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45
  });

  const matMarqueeDecal = makeCanvasDecal('mat_box_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.bannerTxt;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(L.hasCoinMechanism ? 'DAILY METRO' : 'FREE WEEKLY', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText(L.hasCoinMechanism ? 'CITY EDITION' : 'LOCAL ARTS & NEWS', w * 0.5, h * 0.74, w - 56);
  }, {
    width: 512, height: 192, roughness: 0.30, metalness: 0.05, transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.95
  });

  const matPaperDecal = makeCanvasDecal('mat_box_paper_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3ECDC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.fillRect(20, 20, w - 40, 10);
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO TIMES', w * 0.5, 62, w - 48);
    ctx2d.fillRect(20, 92, w - 40, 5);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CITY RAIL OPENS', w * 0.5, 134, w - 48);
    ctx2d.fillStyle = '#4A6B8A';
    ctx2d.fillRect(28, 168, w * 0.44, 150);
    ctx2d.fillStyle = '#333A42';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(w * 0.56, 174 + i * 24, w * 0.36, 10);
    }
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(28, 344 + i * 28, w - 56, 12);
    }
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

  const matSideAdDecal = makeCanvasDecal('mat_box_side_ad', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.bannerBg;
    ctx2d.fillRect(14, 14, w - 28, h * 0.34);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 36px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('READ LOCAL', w * 0.5, 14 + h * 0.17, w - 48);
    ctx2d.fillStyle = '#2B313A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('MORNING EDITION', w * 0.5, h * 0.58, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(42, h * 0.72, w - 84, 14);
    ctx2d.fillStyle = '#4A525E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('FRESH EVERY DAY', w * 0.5, h * 0.86, w - 48);
  }, { width: 256, height: 320, roughness: 0.44, metalness: 0.04, transparent: false });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_led) {
      matByName.mat_box_led.color.set(p.led);
      setDayEmissive(matByName.mat_box_led, p.led, 0.18);
      setNightEmissive(matByName.mat_box_led, p.led, 1.45);
    }
    if (matByName.mat_box_marquee_decal) {
      setDayEmissive(matByName.mat_box_marquee_decal, '#FFF6E5', 0.06);
      setNightEmissive(matByName.mat_box_marquee_decal, '#FFE8B8', 0.95);
    }
  });

  // 1. Cast-Iron Sidewalk Base & Tapered Pedestal
  const pedBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedBaseW, L.pedBaseH, L.pedBaseD, 0.014 * S, 2, L.smoothness, 0.94));
  const pedBaseMesh = markNamedPart(makeMesh('pedestal_base_plate', pedBaseGeo, matIron));
  pedBaseMesh.position.set(0, L.pedBaseH * 0.5, 0);
  animGroup.add(pedBaseMesh);
  pedBaseGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.pedBaseW * 0.39), L.pedBaseH + 0.005 * S, sz * (L.pedBaseD * 0.39));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pedColGeo = makeRoundedBox(L.pedColW, L.pedColH + 0.024 * S, L.pedColD, 0.018 * S, 2, L.smoothness, 0.92);
  const pedColMesh = markNamedPart(makeMesh('pedestal_column', pedColGeo, matIron));
  pedColMesh.position.set(0, L.pedBaseH + L.pedColH * 0.5, 0);
  animGroup.add(pedColMesh);
  pedColGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedColW + 0.044 * S, 0.032 * S, L.pedColD + 0.044 * S, 0.010 * S, 1, 2.5));
  const pedCollar = makeMesh('pedestal_base_collar', collarGeo, matIron);
  pedCollar.position.set(0, L.pedBaseH + 0.012 * S, 0);
  animGroup.add(pedCollar);
  collarGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, 0.030 * S, L.cabD * 0.72, 0.010 * S, 1, 2.5));
  const cabGusset = makeMesh('cabinet_under_gusset', gussetGeo, matIron);
  cabGusset.position.set(0, L.cabBotY - 0.010 * S, 0);
  animGroup.add(cabGusset);
  gussetGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pedestal_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.pedColW * 0.42), L.pedBaseH + L.pedColH * 0.48, 0],
      [sx * (L.cabW * 0.34), L.cabBotY - 0.004 * S, 0],
      0.012 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Rear pedestal security chain ring (back_34 detail)
  const secBracketGeo = makeRoundedBox(0.056 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const secBracket = makeMesh('rear_security_bracket', secBracketGeo, matIron);
  secBracket.position.set(0, L.pedBaseH + L.pedColH * 0.36, -L.pedColD * 0.5 - 0.006 * S);
  animGroup.add(secBracket);
  secBracketGeo.dispose();

  const secRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
  const secRing = makeMesh('rear_security_ring', secRingGeo, matChrome);
  secRing.rotation.y = Math.PI * 0.5;
  secRing.position.set(0, L.pedBaseH + L.pedColH * 0.36, -L.pedColD * 0.5 - 0.030 * S);
  animGroup.add(secRing);
  secRingGeo.dispose();

  // 2. Main Hollow Dispensing Cabinet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.016 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('newspaper_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Corner steel bumper guards
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cabH - 0.030 * S, 0.036 * S, 0.010 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`cab_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matIron);
      bumper.position.set(sx * (L.cabW * 0.5 - 0.010 * S), L.cabBotY + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.010 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // Side recessed ad frames + side decals (left & right silhouette depth)
  const sideFrameW = 0.020 * S;
  const sideFrameH = L.cabH * 0.68;
  const sideFrameD = L.cabD * 0.66;
  for (const sx of [-1, 1]) {
    const sfGeo = makeRecessedPanel(sideFrameW, sideFrameH, sideFrameD, 0.022 * S, 0.008 * S, 0.005 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const sfMesh = makeMesh(`side_ad_frame_${sx > 0 ? 'l' : 'r'}`, sfGeo, matTrim);
    sfMesh.position.set(sx * (L.cabW * 0.5 + sideFrameW * 0.35), L.cabBotY + L.cabH * 0.5, 0);
    animGroup.add(sfMesh);
    sfGeo.dispose();

    mountSurfaceDecal(`side_ad_poster_${sx > 0 ? 'l' : 'r'}`, sfMesh, matSideAdDecal, [sideFrameD - 0.052 * S, sideFrameH - 0.052 * S], {
      face: sx > 0 ? '+x' : '-x',
      insideRecess: true,
      recessDepth: 0.006 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // Rear service plate & cooling louvers (back_34 detail)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.64, L.cabH * 0.44, 0.018 * S, 0.006 * S, 1, 2.5));
  const rearPlate = markNamedPart(makeMesh('rear_service_plate', rearPlateGeo, matTrim));
  rearPlate.position.set(0, L.cabBotY + L.cabH * 0.40, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.54, 0.018 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const lv = makeMesh(`rear_louver_${i + 1}`, louverGeo, matIron);
    lv.position.set(0, L.cabBotY + L.cabH * 0.72 + i * 0.032 * S, -L.cabD * 0.5 - 0.004 * S);
    lv.rotation.x = 0.24;
    animGroup.add(lv);
  }
  louverGeo.dispose();

  // Interior dispensing floor tray & front stopper lip
  const trayH = 0.022 * S;
  const trayGeo = makeRoundedBox(L.innerW - 0.014 * S, trayH, L.recessD - 0.024 * S, 0.006 * S, 1, 2.5);
  const trayMesh = markNamedPart(makeMesh('interior_paper_tray', trayGeo, matChrome));
  trayMesh.position.set(0, L.innerFloorY + trayH * 0.5, L.cabD * 0.5 - L.recessD * 0.5 - 0.004 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = makeRoundedBox(L.innerW - 0.020 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const trayLip = makeMesh('interior_tray_lip', trayLipGeo, matIron);
  trayLip.position.set(0, L.innerFloorY + trayH + 0.008 * S, L.cabD * 0.5 - 0.032 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  // 3. Interior Stacked Newspapers + Hero Showcase Paper (Structure Knob)
  if (L.hasPaperStack) {
    const stackBaseY = L.innerFloorY + trayH;
    const bundleH = 0.028 * S;
    const bundleW = L.innerW * 0.78;
    const bundleD = L.recessD * 0.72;
    const bundleGeo = makeRoundedBox(bundleW, bundleH, bundleD, 0.006 * S, 1, 2.4);
    for (let i = 0; i < 5; i++) {
      const bundle = makeMesh(`newspaper_bundle_${i + 1}`, bundleGeo, matPaper);
      bundle.position.set(
        (rand() - 0.5) * 0.012 * S,
        stackBaseY + bundleH * 0.5 + i * (bundleH - 0.001 * S),
        L.cabD * 0.5 - L.recessD * 0.54
      );
      bundle.rotation.y = (rand() - 0.5) * 0.07;
      animGroup.add(bundle);
    }
    bundleGeo.dispose();

    // Tilted front showcase paper resting on wire easel behind glass
    const heroPaperW = L.innerW * 0.74;
    const heroPaperH = L.innerH * 0.64;
    const heroPaperGeo = makeRoundedBox(heroPaperW, heroPaperH, 0.016 * S, 0.004 * S, 1, 2.4);
    const heroPaper = markNamedPart(makeMesh('hero_showcase_newspaper', heroPaperGeo, matPaper));
    heroPaper.position.set(0, stackBaseY + 0.145 * S + heroPaperH * 0.36, L.cabD * 0.5 - 0.092 * S);
    heroPaper.rotation.x = -0.22;
    animGroup.add(heroPaper);
    heroPaperGeo.dispose();

    mountSurfaceDecal('hero_newspaper_frontpage', heroPaper, matPaperDecal, [heroPaperW * 0.92, heroPaperH * 0.92], {
      face: '+z',
      surfaceOffset: 0.0035 * S,
      parent: heroPaper
    });

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `paper_easel_wire_${sx > 0 ? 'l' : 'r'}`,
        [sx * heroPaperW * 0.32, stackBaseY + 0.135 * S, L.cabD * 0.5 - 0.155 * S],
        [sx * heroPaperW * 0.32, stackBaseY + 0.255 * S, L.cabD * 0.5 - 0.118 * S],
        0.005 * S, matChrome, { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 4. Hinged Front Glass Dispensing Door (door_l_pivot, Zeroed Rest Pose)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.doorCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.35, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorBorder, L.doorH, L.doorThick, 0.007 * S, 1, 2.5));
  const stileL = markNamedPart(makeMesh('door_stile_l', stileGeo, matTrim));
  stileL.position.set(L.doorBorder * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_r', stileGeo, matTrim);
  stileR.position.set(L.doorW - L.doorBorder * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const railW = L.doorW - L.doorBorder * 2 + 0.006 * S;
  const topRailGeo = makeRoundedBox(railW, L.doorBorder, L.doorThick - 0.006 * S, 0.006 * S, 1, 2.5);
  const topRail = makeMesh('door_rail_top', topRailGeo, matTrim);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorBorder * 0.5, L.doorThick * 0.5);
  doorOffset.add(topRail);
  topRailGeo.dispose();

  const botRailH = L.doorBorder * 1.45;
  const botRailGeo = makeRoundedBox(railW, botRailH, L.doorThick - 0.006 * S, 0.006 * S, 1, 2.5);
  const botRail = makeMesh('door_rail_bottom', botRailGeo, matTrim);
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + botRailH * 0.5, L.doorThick * 0.5);
  doorOffset.add(botRail);
  botRailGeo.dispose();

  const glassW = L.doorW - L.doorBorder * 2 + 0.012 * S;
  const glassH = L.doorH - L.doorBorder - botRailH + 0.012 * S;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.006 * S, 0.002 * S, 1, 2.2);
  const doorGlass = markNamedPart(makeMesh('door_window_glass', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, (botRailH - L.doorBorder) * 0.5, L.doorThick * 0.5);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  // Barrel hinge knuckles on left jamb
  const rHinge = 0.011 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.048 * S, 8);
  for (const [hi, hy] of [[1, L.doorH * 0.28], [2, -L.doorH * 0.28]]) {
    const hMesh = makeMesh(`door_hinge_knuckle_${hi}`, hingeGeo, matIron);
    hMesh.position.set(0, hy, 0);
    doorOffset.add(hMesh);
  }
  hingeGeo.dispose();

  // Chunky chrome pull handle on right stile
  const handleX = L.doorW - L.doorBorder * 0.48;
  const handleZ = L.doorThick + 0.032 * S;
  const handleH = L.doorH * 0.28;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, handleH, 0.020 * S, 0.007 * S, 1, 2.4));
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matChrome));
  handleBar.position.set(handleX, 0.02 * S, handleZ);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const [si, sy] of [[1, 0.02 * S + handleH * 0.36], [2, 0.02 * S - handleH * 0.36]]) {
    makeStrutBetween(
      `door_handle_standoff_${si}`,
      [handleX, sy, L.doorThick - 0.004 * S],
      [handleX, sy, handleZ],
      0.008 * S, matChrome, { embed: 0.008 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  // 5. Sloped Rain-Shedding Roof Cap & Backlit Masthead Marquee
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.014 * S, 2, L.smoothness, 0.94));
  const roofMesh = markNamedPart(makeMesh('cabinet_roof_cap', roofGeo, matBody));
  roofMesh.position.set(0, L.cabTopY + L.roofH * 0.5 - 0.008 * S, 0.008 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const marqueeGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.018 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const marqueeMesh = markNamedPart(makeMesh('masthead_marquee_box', marqueeGeo, matBody));
  marqueeMesh.position.set(L.marqueeX, L.roofTopY + L.marqueeH * 0.5 - 0.010 * S, 0.004 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('masthead_sign_face', marqueeMesh, matMarqueeDecal, [L.marqueeW - 0.044 * S, L.marqueeH - 0.044 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Coin-Operated Turret Mechanism OR Sleek Free-Press Finials (Structure Knob)
  if (L.hasCoinMechanism) {
    const coinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinHeadW, L.coinHeadH, L.coinHeadD, 0.016 * S, 2, L.smoothness, 0.95));
    const coinHead = markNamedPart(makeMesh('coin_mechanism_turret', coinGeo, matIron));
    coinHead.position.set(L.coinHeadX, L.roofTopY + L.coinHeadH * 0.5 - 0.010 * S, 0.010 * S);
    animGroup.add(coinHead);
    coinGeo.dispose();

    const coinFaceZ = 0.010 * S + L.coinHeadD * 0.5;
    const coinMidY = L.roofTopY + L.coinHeadH * 0.5 - 0.010 * S;

    const slotPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinHeadW * 0.58, L.coinHeadH * 0.38, 0.018 * S, 0.006 * S, 1, 2.5));
    const slotPlate = markNamedPart(makeMesh('coin_slot_bezel', slotPlateGeo, matChrome));
    slotPlate.position.set(L.coinHeadX, coinMidY + 0.022 * S, coinFaceZ + 0.005 * S);
    animGroup.add(slotPlate);
    slotPlateGeo.dispose();

    const slotCutGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.012 * S, 0.002 * S, 1, 2.2);
    const slotCut = makeMesh('coin_slot_aperture', slotCutGeo, matIron);
    slotCut.position.set(L.coinHeadX - 0.014 * S, coinMidY + 0.022 * S, coinFaceZ + 0.012 * S);
    animGroup.add(slotCut);
    slotCutGeo.dispose();

    const rBtn = 0.012 * S;
    const btnGeo = new THREE.CylinderGeometry(rBtn, rBtn, 0.018 * S, 10);
    const returnBtn = makeMesh('coin_return_button', btnGeo, matBrass);
    returnBtn.rotation.x = Math.PI * 0.5;
    returnBtn.position.set(L.coinHeadX + 0.018 * S, coinMidY + 0.022 * S, coinFaceZ + 0.012 * S);
    animGroup.add(returnBtn);
    btnGeo.dispose();

    const cupGeo = makeRecessedPanel(L.coinHeadW * 0.56, 0.044 * S, 0.034 * S, 0.008 * S, 0.020 * S, 0.004 * S, { upAxis: '+y' });
    const returnCup = makeMesh('coin_return_cup', cupGeo, matChrome);
    returnCup.position.set(L.coinHeadX, coinMidY - 0.052 * S, coinFaceZ + 0.012 * S);
    animGroup.add(returnCup);
    cupGeo.dispose();

    const rLed = 0.011 * S;
    const ledGeo = new THREE.SphereGeometry(rLed, 10, 8);
    const statusLed = markNamedPart(makeMesh('coin_status_led', ledGeo, matLed, false));
    statusLed.position.set(L.coinHeadX, coinMidY + L.coinHeadH * 0.34, coinFaceZ + 0.004 * S);
    animGroup.add(statusLed);
    ledGeo.dispose();

    const lockGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10);
    const topLock = makeMesh('coin_service_lock', lockGeo, matBrass);
    topLock.position.set(L.coinHeadX, L.roofTopY + L.coinHeadH - 0.008 * S, 0.010 * S);
    animGroup.add(topLock);
    lockGeo.dispose();
  } else {
    const capTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, -0.022 * S], [0.022 * S, -0.022 * S], [0.016 * S, 0.026 * S], [-0.016 * S, 0.026 * S]],
      L.marqueeD * 0.84, 0.005 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`header_side_finial_${sx > 0 ? 'l' : 'r'}`, capTrimGeo, matBrass);
      finial.position.set(sx * (L.marqueeW * 0.5 + 0.014 * S), L.roofTopY + L.marqueeH * 0.45, 0.004 * S);
      animGroup.add(finial);
    }
    capTrimGeo.dispose();
  }

  // 7. Standard Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.innerFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.marqueeX, L.roofTopY + L.marqueeH - 0.008 * S, 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.hasCoinMechanism ? L.coinHeadX : 0, L.roofTopY + 0.004 * S, L.roofD * 0.36], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([pedBaseMesh, pedColMesh], {
    name: 'col_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([cabMesh, roofMesh, marqueeMesh], {
    name: 'col_cabinet',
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