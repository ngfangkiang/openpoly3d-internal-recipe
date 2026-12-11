// Asset: urban_newspaper_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_prop', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'newspaper', 'dispenser', 'kiosk', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside dispenser bay above the spring tray for newspaper bundles or small pickups',
    slot_1: 'Top of the interior newspaper stack for a hero folded edition or flyer',
    top_stack: 'Flat upper roof deck beside the coin box for coffee cups, flyers, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_crimson',
      options: ['metro_crimson', 'daily_cobalt', 'emerald_weekly', 'vintage_mustard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.22,
      min: 1.02,
      max: 1.42,
      step: 0.05
    },
    hasCoinMechanism: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNewspaperStack: {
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
      label: 'Metro Crimson Box',
      values: { colorway: 'metro_crimson', accentColor: '', boxHeight: 1.22, hasCoinMechanism: true, hasNewspaperStack: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Free Weekly',
      values: { colorway: 'emerald_weekly', accentColor: '', boxHeight: 1.02, hasCoinMechanism: false, hasNewspaperStack: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Daily Cobalt Open',
      values: { colorway: 'daily_cobalt', accentColor: '', boxHeight: 1.42, hasCoinMechanism: true, hasNewspaperStack: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Nighttime Sold-Out Box',
      values: { colorway: 'vintage_mustard', accentColor: '#FF9E2C', boxHeight: 1.22, hasCoinMechanism: true, hasNewspaperStack: false, openAmount: 0.3, nightMode: true }
    },
    alt_silhouette: {
      label: 'Free Street Rag Dispenser',
      values: { colorway: 'emerald_weekly', accentColor: '#00E5FF', boxHeight: 1.12, hasCoinMechanism: false, hasNewspaperStack: true, openAmount: 0.4, nightMode: false }
    }
  },
  relatedAssets: [
    'urban_mailbox_pillar',
    'street_parking_meter',
    'sidewalk_trash_receptacle',
    'bus_stop_info_totem'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_crimson', 'daily_cobalt', 'emerald_weekly', 'vintage_mustard'], 'metro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 1.02, 1.42, 1.22);
  const hasCoinMechanism = options.hasCoinMechanism !== undefined ? Boolean(options.hasCoinMechanism) : true;
  const hasNewspaperStack = options.hasNewspaperStack !== undefined ? Boolean(options.hasNewspaperStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasCoinMechanism, hasNewspaperStack, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_crimson:   { enamel: '#C93B4B', iron: '#353C46', chrome: '#C4CDD6', paper: '#F1EAD8', accent: '#FF9E2C', title: 'DAILY METRO' },
    daily_cobalt:    { enamel: '#2B64B8', iron: '#2F3642', chrome: '#C8D2DC', paper: '#EFE9DA', accent: '#00E5FF', title: 'CITY CHRONICLE' },
    emerald_weekly:  { enamel: '#2F855A', iron: '#383E44', chrome: '#BDC7D1', paper: '#F3EDE0', accent: '#F4C44E', title: 'FREE WEEKLY' },
    vintage_mustard: { enamel: '#D49A2A', iron: '#3C3530', chrome: '#BCC5CE', paper: '#EDE3CD', accent: '#FF5A36', title: 'SUNDAY TIMES' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_crimson;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = boxHeight / 1.22;
  const footH = 0.044 * S;
  const footW = 0.44 * S;
  const footD = 0.40 * S;
  const postH = 0.30 * S;
  const postW = 0.16 * S;
  const postD = 0.16 * S;
  const cabY0 = footH + postH;
  const cabW = 0.50 * S;
  const cabH = 0.64 * S;
  const cabD = 0.42 * S;
  const wallT = 0.036 * S;
  const roofH = 0.056 * S;
  const roofY = cabY0 + cabH + roofH * 0.5;
  const marqueeH = 0.105 * S;
  const doorW = cabW - wallT * 1.15;
  const doorH = cabH - marqueeH - wallT * 1.15;
  const doorT = 0.028 * S;
  const doorCenterY = cabY0 + wallT * 0.58 + doorH * 0.5;
  const coinW = 0.175 * S;
  const coinH = 0.165 * S;
  const coinD = 0.165 * S;
  const L = strictLayout({
    S, footH, footW, footD, postH, postW, postD, cabY0, cabW, cabH, cabD,
    wallT, roofH, roofY, marqueeH, doorW, doorH, doorT, doorCenterY, coinW, coinH, coinD
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matEnamel = makeMat('mat_box_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.38, metalness: 0.16,
    hdrClearcoat: 0.45, hdrClearcoatRoughness: 0.22, weathering: 'subtle'
  });
  const matIron = makeMat('mat_box_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.66, metalness: 0.24,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.35, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_box_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_box_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_box_glass', 'glass_clear', {
    color: '#A8DCF5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_box_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D232B';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E8B84A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 56);
  }, {
    width: 256, height: 64, roughness: 0.36, metalness: 0.05, transparent: false,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.72
  });

  const matDoorApronDecal = makeCanvasDecal('mat_door_apron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(hasCoinMechanism ? 'PULL HANDLE' : 'TAKE ONE FREE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08, transparent: false });

  const matNewsDecal = makeCanvasDecal('mat_newspaper_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2EBD9';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO DAILY', w * 0.5, 32, w - 44);
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(16, 60, w - 32, 16);
    ctx2d.fillStyle = '#5D7082';
    ctx2d.fillRect(16, 86, w * 0.46, 86);
    ctx2d.fillStyle = '#4B525C';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(w * 0.56, 88 + i * 15, w * 0.36, 7);
    }
    for (let i = 0; i < 3; i++) {
      ctx2d.fillRect(16, 186 + i * 16, w - 32, 7);
    }
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, transparent: false });

  const matPriceDecal = makeCanvasDecal('mat_coin_price_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFDF73';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50c', w * 0.5, h * 0.54, w - 28);
  }, { width: 128, height: 96, roughness: 0.34, metalness: 0.22, transparent: false });

  const matSerialDecal = makeCanvasDecal('mat_back_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA5B1';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DDE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT #042-B', w * 0.5, h * 0.52, w - 24);
  }, { width: 192, height: 64, roughness: 0.45, metalness: 0.15, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_box_enamel) matByName.mat_box_enamel.color.set(p.enamel);
    if (matByName.mat_box_iron) matByName.mat_box_iron.color.set(p.iron);
    if (matByName.mat_box_chrome) matByName.mat_box_chrome.color.set(p.chrome);
    if (matByName.mat_box_paper) matByName.mat_box_paper.color.set(p.paper);
    if (matByName.mat_box_led) {
      matByName.mat_box_led.color.set(gHex);
      setDayEmissive(matByName.mat_box_led, gHex, 0.16);
      setNightEmissive(matByName.mat_box_led, gHex, 1.35);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF4DC', 0.06);
      setNightEmissive(matByName.mat_marquee_decal, '#FFE8B8', 0.72);
    }
  });

  // 1. Weighted Pedestal Base & Sidewalk Anchor Hardware
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.footH, L.footD, 0.014 * S, 2, smooth, 0.94));
  const footMesh = markNamedPart(makeMesh('pedestal_base', footGeo, matIron));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);
  footGeo.dispose();

  const rBolt = 0.015 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.08, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.footW * 0.5 - 0.048 * S), L.footH + 0.005 * S, sz * (L.footD * 0.5 - 0.048 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH + 0.024 * S, L.postD, 0.016 * S, 2, smooth, 0.96));
  const postMesh = markNamedPart(makeMesh('pedestal_column', postGeo, matIron));
  postMesh.position.set(0, L.footH + L.postH * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.048 * S, 0.030 * S, L.postD + 0.048 * S, 0.010 * S, 2, smooth));
  const collarBot = makeMesh('pedestal_collar_bot', collarGeo, matEnamel);
  collarBot.position.set(0, L.footH + 0.015 * S, 0);
  animGroup.add(collarBot);

  const collarTop = makeMesh('pedestal_collar_top', collarGeo, matEnamel);
  collarTop.position.set(0, L.cabY0 - 0.010 * S, 0);
  animGroup.add(collarTop);
  collarGeo.dispose();

  // Asymmetric lower-right security chain bracket & ring
  const anchorTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.048 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const anchorTab = makeMesh('security_anchor_tab', anchorTabGeo, matChrome);
  anchorTab.position.set(-(L.postW * 0.5 + 0.012 * S), L.footH + 0.075 * S, 0);
  animGroup.add(anchorTab);
  anchorTabGeo.dispose();

  const rRing = 0.024 * S;
  const anchorRing = makeMesh('security_anchor_ring', new THREE.TorusGeometry(rRing, 0.006 * S, 8, 14), matChrome);
  anchorRing.rotation.y = Math.PI * 0.5;
  anchorRing.position.set(-(L.postW * 0.5 + 0.032 * S), L.footH + 0.064 * S, 0);
  animGroup.add(anchorRing);

  // 2. Main Hollow Cabinet Shell (+Z recessed cavity for zero Z-fighting)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cabD * 0.78, 0.015 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matEnamel));
  cabMesh.position.set(0, L.cabY0 + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Marquee Header Strip above the hinged door
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036 * S, L.marqueeH - 0.012 * S, 0.026 * S, 0.008 * S, 2, smooth));
  const marqueeMesh = markNamedPart(makeMesh('marquee_header', marqueeGeo, matIron));
  marqueeMesh.position.set(0, L.cabY0 + L.cabH - L.marqueeH * 0.5 - 0.008 * S, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('marquee_banner_decal', marqueeMesh, matMarqueeDecal, [L.cabW - 0.068 * S, L.marqueeH - 0.032 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Recessed Structural Panels & Corner Rivets
  const sidePanelW = 0.022 * S;
  const sidePanelH = L.cabH * 0.72;
  const sidePanelD = L.cabD * 0.72;
  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const faceDir = sx > 0 ? '+x' : '-x';
    const sideGeo = makeRecessedPanel(sidePanelW, sidePanelH, sidePanelD, 0.026 * S, 0.009 * S, 0.006 * S, { upAxis: faceDir });
    const sidePanel = makeMesh(`cabinet_side_panel_${sx > 0 ? 'l' : 'r'}`, sideGeo, matEnamel);
    sidePanel.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.cabY0 + L.cabH * 0.48, 0);
    animGroup.add(sidePanel);
    sideGeo.dispose();

    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`side_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matChrome);
        riv.position.set(
          sx * (L.cabW * 0.5 + 0.015 * S),
          L.cabY0 + L.cabH * 0.48 + sy * (sidePanelH * 0.5 - 0.016 * S),
          sz * (sidePanelD * 0.5 - 0.016 * S)
        );
        animGroup.add(riv);
      }
    }
  }
  rivetGeo.dispose();

  // Back Service Panel, Vent Louvers & Serial Stencil (-Z detail)
  const backPanelGeo = makeRecessedPanel(L.cabW * 0.76, L.cabH * 0.74, 0.022 * S, 0.026 * S, 0.009 * S, 0.006 * S, { face: '-z' });
  const backPanel = markNamedPart(makeMesh('back_service_panel', backPanelGeo, matIron));
  backPanel.position.set(0, L.cabY0 + L.cabH * 0.49, -(L.cabD * 0.5 + 0.006 * S));
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.46, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  for (const [vi, vy] of [[1, 0.12], [2, 0.06]]) {
    const vent = makeMesh(`back_vent_louver_${vi}`, ventGeo, matChrome);
    vent.position.set(0, L.cabY0 + L.cabH * 0.49 + vy * S, -(L.cabD * 0.5 + 0.015 * S));
    animGroup.add(vent);
  }
  ventGeo.dispose();

  mountSurfaceDecal('back_serial_decal', backPanel, matSerialDecal, [0.19 * S, 0.062 * S], {
    face: '-z',
    offsetUV: [0, -0.10 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Roof Cap & Coin Mechanism (or Free-Weekly Rain Cowl)
  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, L.roofH, L.cabD + 0.052 * S, 0.016 * S, 2, smooth, 0.94));
  const roofMesh = markNamedPart(makeMesh('cabinet_roof', roofGeo, matEnamel));
  roofMesh.position.set(0, L.roofY, 0.008 * S);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const dripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.054 * S, 0.014 * S, L.cabD + 0.060 * S, 0.005 * S, 1, 2.8));
  const dripMesh = makeMesh('roof_drip_trim', dripGeo, matIron);
  dripMesh.position.set(0, L.cabY0 + L.cabH + 0.006 * S, 0.008 * S);
  animGroup.add(dripMesh);
  dripGeo.dispose();

  const roofTopY = L.cabY0 + L.cabH + L.roofH;
  if (hasCoinMechanism) {
    const coinX = -L.cabW * 0.24;
    const coinZ = 0.025 * S;
    const coinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinW, L.coinH, L.coinD, 0.014 * S, 2, smooth, 0.95));
    const coinBox = markNamedPart(makeMesh('coin_mechanism_box', coinGeo, matIron));
    coinBox.position.set(coinX, roofTopY + L.coinH * 0.5 - 0.010 * S, coinZ);
    animGroup.add(coinBox);
    coinGeo.dispose();

    const slotPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.072 * S, 0.016 * S, 0.005 * S, 1, 2.8));
    const slotPlate = makeMesh('coin_slot_plate', slotPlateGeo, matChrome);
    slotPlate.position.set(coinX + 0.038 * S, roofTopY + L.coinH * 0.62 - 0.010 * S, coinZ + L.coinD * 0.5 + 0.004 * S);
    animGroup.add(slotPlate);
    slotPlateGeo.dispose();

    const slotCutGeo = makeRoundedBox(0.010 * S, 0.036 * S, 0.008 * S, 0.002 * S, 1, 2.6);
    const slotCut = makeMesh('coin_slot_slit', slotCutGeo, matIron);
    slotCut.position.set(coinX + 0.038 * S, roofTopY + L.coinH * 0.62 - 0.010 * S, coinZ + L.coinD * 0.5 + 0.011 * S);
    animGroup.add(slotCut);
    slotCutGeo.dispose();

    const returnCupGeo = makeRecessedPanel(0.056 * S, 0.044 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.004 * S, { face: '+z' });
    const returnCup = makeMesh('coin_return_cup', returnCupGeo, matChrome);
    returnCup.position.set(coinX + 0.038 * S, roofTopY + L.coinH * 0.24 - 0.010 * S, coinZ + L.coinD * 0.5 + 0.006 * S);
    animGroup.add(returnCup);
    returnCupGeo.dispose();

    const rBtn = 0.013 * S;
    const returnBtn = makeMesh('coin_return_btn', new THREE.CylinderGeometry(rBtn, rBtn, 0.018 * S, 10), matChrome);
    returnBtn.rotation.x = Math.PI * 0.5;
    returnBtn.position.set(coinX - 0.036 * S, roofTopY + L.coinH * 0.28 - 0.010 * S, coinZ + L.coinD * 0.5 + 0.006 * S);
    animGroup.add(returnBtn);

    const rLed = 0.011 * S;
    const statusLed = makeMesh('coin_status_led', new THREE.SphereGeometry(rLed, 10, 8), matLed, false);
    statusLed.position.set(coinX - 0.036 * S, roofTopY + L.coinH * 0.78 - 0.010 * S, coinZ + L.coinD * 0.5 + 0.005 * S);
    animGroup.add(statusLed);

    const lockCyl = makeMesh('coin_service_lock', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 10), matChrome);
    lockCyl.rotation.z = Math.PI * 0.5;
    lockCyl.position.set(coinX - L.coinW * 0.5 - 0.004 * S, roofTopY + L.coinH * 0.5 - 0.010 * S, coinZ);
    animGroup.add(lockCyl);

    mountSurfaceDecal('coin_price_decal', coinBox, matPriceDecal, [0.064 * S, 0.048 * S], {
      face: '+z',
      offsetUV: [-0.038 * S, 0.008 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  } else {
    const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.62, 0.054 * S, L.cabD * 0.54, 0.018 * S, 2, smooth, 0.84));
    const cowlMesh = markNamedPart(makeMesh('free_roof_cowl', cowlGeo, matIron));
    cowlMesh.position.set(0, roofTopY + 0.020 * S, 0.010 * S);
    animGroup.add(cowlMesh);
    cowlGeo.dispose();

    const rLed = 0.012 * S;
    const freeLed = makeMesh('free_status_led', new THREE.SphereGeometry(rLed, 10, 8), matLed, false);
    freeLed.position.set(0, roofTopY + 0.024 * S, 0.010 * S + L.cabD * 0.27 + 0.004 * S);
    animGroup.add(freeLed);
  }

  // 4. Interior Spring Tray & Optional Folded Newspaper Stack
  const trayY = L.cabY0 + L.wallT + 0.095 * S;
  const trayW = L.cabW - L.wallT * 2.4;
  const trayD = L.cabD * 0.66;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.018 * S, trayD, 0.005 * S, 1, 2.8));
  const trayMesh = markNamedPart(makeMesh('interior_spring_tray', trayGeo, matIron));
  trayMesh.position.set(0, trayY, 0.018 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const rSpring = 0.026 * S;
  const springGeo = new THREE.CylinderGeometry(rSpring, rSpring, 0.092 * S, 10);
  for (const sx of [-1, 1]) {
    const spring = makeMesh(`tray_spring_${sx > 0 ? 'l' : 'r'}`, springGeo, matChrome);
    spring.position.set(sx * (trayW * 0.28), L.cabY0 + L.wallT + 0.046 * S, 0.018 * S);
    animGroup.add(spring);
  }
  springGeo.dispose();

  if (hasNewspaperStack) {
    const stackW = trayW * 0.86;
    const stackD = trayD * 0.86;
    const sheetH = 0.036 * S;
    const newsGeo = bakeConvexEdgeHighlight(makeRoundedBox(stackW, sheetH, stackD, 0.006 * S, 1, 2.6));
    let topPaperMesh = null;
    for (let i = 0; i < 4; i++) {
      const sheet = makeMesh(`newspaper_bundle_${i + 1}`, newsGeo, matPaper);
      sheet.position.set(
        (i % 2 === 0 ? 1 : -1) * 0.004 * S,
        trayY + 0.009 * S + sheetH * (i + 0.5),
        0.020 * S + (i === 3 ? 0.006 * S : 0)
      );
      sheet.rotation.y = (i - 1.5) * 0.022;
      animGroup.add(sheet);
      if (i === 3) topPaperMesh = markNamedPart(sheet);
    }
    newsGeo.dispose();

    if (topPaperMesh) {
      mountSurfaceDecal('newspaper_headline_decal', topPaperMesh, matNewsDecal, [stackW * 0.84, stackD * 0.84], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });
    }
  }

  // 5. Hinged Side-Opening Dispenser Door (Zeroed Rest Pose + Offset Group)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.doorW * 0.5, L.doorCenterY, L.cabD * 0.5 + 0.004 * S
  ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const hw = L.doorW * 0.5;
  const hh = L.doorH * 0.5;
  const winW = L.doorW * 0.74;
  const winH = L.doorH * 0.56;
  const winCenterY = L.doorH * 0.11;
  const frameOuter = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  const frameHole = [
    [-winW * 0.5, winCenterY - winH * 0.5],
    [winW * 0.5, winCenterY - winH * 0.5],
    [winW * 0.5, winCenterY + winH * 0.5],
    [-winW * 0.5, winCenterY + winH * 0.5]
  ];
  const doorFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuter, L.doorT, 0.006 * S, {
    axis: 'z', cornerRadius: 0.012 * S, cornerSegments: 2, bevelSegments: 1, holes: [frameHole]
  }));
  const doorFrame = markNamedPart(makeMesh('dispenser_door_frame', doorFrameGeo, matEnamel));
  doorFrame.position.set(L.doorW * 0.5, 0, L.doorT * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  // Clear Window Pane seated inside the door cutout
  const glassGeo = makeRoundedBox(winW + 0.012 * S, winH + 0.012 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('dispenser_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.doorW * 0.5, winCenterY, L.doorT * 0.45);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  // Lower Door Apron Decal
  mountSurfaceDecal('door_apron_decal', doorFrame, matDoorApronDecal, [L.doorW * 0.72, L.doorH * 0.16], {
    face: '+z',
    offsetUV: [0, -L.doorH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: doorOffset
  });

  // Chunky Chrome Pull Handle on right edge of door
  const handleX = L.doorW - 0.036 * S;
  const rHandle = 0.010 * S;
  const handleBar = markNamedPart(makeMesh('door_pull_handle', new THREE.CylinderGeometry(rHandle, rHandle, 0.16 * S, 10), matChrome));
  handleBar.position.set(handleX, 0.02 * S, L.doorT + 0.032 * S);
  doorOffset.add(handleBar);

  const postGeoH = new THREE.CylinderGeometry(rHandle * 0.85, rHandle * 0.85, 0.038 * S, 8);
  for (const [pi, py] of [[1, 0.085], [2, -0.045]]) {
    const hPost = makeMesh(`door_handle_post_${pi}`, postGeoH, matChrome);
    hPost.rotation.x = Math.PI * 0.5;
    hPost.position.set(handleX, py * S, L.doorT + 0.014 * S);
    doorOffset.add(hPost);
  }
  postGeoH.dispose();

  // Twin Hinge Knuckles bridging door_l_pivot to cabinet body
  const rHinge = 0.012 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 10);
  for (const [hi, hy] of [[1, L.doorH * 0.30], [2, -L.doorH * 0.30]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hi}`, hingeGeo, matChrome);
    knuckle.position.set(0, hy, 0.004 * S);
    doorOffset.add(knuckle);
  }
  hingeGeo.dispose();

  // 6. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, trayY + 0.08 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, trayY + (hasNewspaperStack ? 0.16 : 0.02) * S, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [hasCoinMechanism ? L.cabW * 0.22 : 0, roofTopY, 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_newspaper_box',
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