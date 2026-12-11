// Asset: newspaper_vending_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'newspaper_vending_box',
  name: 'Newspaper Vending Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['street', 'newspaper', 'vending', 'retro', 'kiosk', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside newspaper dispenser cavity for folded dailies or collectible pickups',
    top_stack: 'Top center of rain hood or marquee header for placing small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'crimson_press', 'sunshine_yellow', 'slate_editorial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.44,
      max: 0.64,
      step: 0.04
    },
    hasTopMarquee: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Blue Dispenser',
      values: { colorway: 'metro_blue', accentColor: '', boxWidth: 0.52, hasTopMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Box',
      values: { colorway: 'slate_editorial', accentColor: '', boxWidth: 0.44, hasTopMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Crimson Press',
      values: { colorway: 'crimson_press', accentColor: '', boxWidth: 0.64, hasTopMarquee: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Street Edition',
      values: { colorway: 'metro_blue', accentColor: '#FF9E2C', boxWidth: 0.52, hasTopMarquee: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sunshine Sidewalk Box',
      values: { colorway: 'sunshine_yellow', accentColor: '#00E5FF', boxWidth: 0.60, hasTopMarquee: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'coin_payphone_booth',
    'vintage_mailbox_post',
    'retro_parking_meter',
    'street_corner_trash_bin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'crimson_press', 'sunshine_yellow', 'slate_editorial'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.44, 0.64, 0.52);
  const hasTopMarquee = options.hasTopMarquee !== undefined ? Boolean(options.hasTopMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasTopMarquee, openAmount, nightMode, scale: scaleVal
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
    metro_blue:      { body: '#2B5EA8', trim: '#2A313C', chrome: '#C4CED8', base: '#464C56', glow: '#FF9E2C', poster: '#E8EEF6', masthead: '#1A3A6E' },
    crimson_press:   { body: '#B8343E', trim: '#2E2A2B', chrome: '#D4B46A', base: '#4A4644', glow: '#FFB84D', poster: '#F8EFE6', masthead: '#7A1C24' },
    sunshine_yellow: { body: '#D99B26', trim: '#2C313A', chrome: '#BFC8D2', base: '#474B52', glow: '#00E5FF', poster: '#FFF9E8', masthead: '#262B33' },
    slate_editorial: { body: '#4C5866', trim: '#252B33', chrome: '#C8D0D8', base: '#3C414A', glow: '#4DE8FF', poster: '#EEF2F5', masthead: '#222831' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = boxWidth * S;
  const cabH = 0.64 * S;
  const cabD = 0.42 * S;
  const wallT = 0.036 * S;
  const recessD = cabD * 0.78;
  const plinthH = 0.085 * S;
  const plinthW = cabW + 0.075 * S;
  const plinthD = cabD + 0.075 * S;
  const pedH = 0.275 * S;
  const pedW = cabW * 0.62;
  const pedD = cabD * 0.62;
  const cabBotY = plinthH + pedH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const hoodH = 0.072 * S;
  const hoodW = cabW + 0.032 * S;
  const hoodD = cabD + 0.048 * S;
  const hoodTopY = cabTopY + hoodH - 0.010 * S;
  const coinW = Math.min(0.165 * S, cabW * 0.34);
  const coinH = 0.145 * S;
  const coinD = 0.175 * S;
  const coinX = cabW * 0.24;
  const coinZ = 0.025 * S;
  const coinTopY = hoodTopY + coinH - 0.012 * S;
  const doorW = cabW - wallT * 1.1;
  const doorH = cabH - wallT * 1.1;
  const doorThick = 0.026 * S;
  const doorBarW = 0.044 * S;
  const kickH = doorH * 0.26;
  const marqueeW = cabW + 0.016 * S;
  const marqueeH = 0.145 * S;
  const marqueeD = 0.088 * S;
  const marqueeBotY = coinTopY + 0.028 * S;
  const marqueeCenterY = marqueeBotY + marqueeH * 0.5;
  const marqueeTopY = marqueeBotY + marqueeH;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.7, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, wallT, recessD,
    plinthH, plinthW, plinthD, pedH, pedW, pedD,
    cabBotY, cabCenterY, cabTopY, hoodH, hoodW, hoodD, hoodTopY,
    coinW, coinH, coinD, coinX, coinZ, coinTopY,
    doorW, doorH, doorThick, doorBarW, kickH,
    marqueeW, marqueeH, marqueeD, marqueeBotY, marqueeCenterY, marqueeTopY,
    smooth
  });

  const matBody = makeMat('mat_box_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.16, hdrMetalness: 0.34,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_box_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.58, metalness: 0.28, hdrMetalness: 0.54,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_box_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBase = makeMat('mat_box_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matPaper = makeMat('mat_box_paper', 'cloth_accent', {
    color: '#EFE8D8', roughness: 0.88, metalness: 0.0
  });
  const matGlass = makeMat('mat_box_glass', 'glass_clear', {
    color: '#B8E0F2', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_box_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontPageDecal = makeCanvasDecal('mat_frontpage_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2ECDD';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.masthead;
    ctx2d.fillRect(10, 10, w - 20, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THE DAILY CHRONICLE', w * 0.5, 33, w - 34);
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(14, 64, w - 28, 3);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('METRO LINE OPENS', w * 0.5, 86, w - 32);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.fillRect(16, 106, w * 0.48, 86);
    ctx2d.fillStyle = '#3B424D';
    for (let i = 0; i < 6; i++) {
      ctx2d.fillRect(w * 0.54, 110 + i * 14, w * 0.38, 6);
    }
    for (let i = 0; i < 3; i++) {
      ctx2d.fillRect(16, 204 + i * 14, w - 32, 6);
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0, transparent: false });

  const matSidePosterDecal = makeCanvasDecal('mat_side_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.poster;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.masthead;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.masthead;
    ctx2d.fillRect(22, 24, w - 44, 58);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MORNING EDITION', w * 0.5, 53, w - 58);
    ctx2d.fillStyle = '#252B33';
    ctx2d.font = 'bold 42px serif';
    ctx2d.fillText('50¢', w * 0.5, 134, w - 56);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(36, 174, w - 72, 34);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LOCAL & WORLD NEWS', w * 0.5, 191, w - 84);
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04 });

  const matCoinPlateDecal = makeCanvasDecal('mat_coin_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50¢', w * 0.5, h * 0.38, w - 24);
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillText('EXACT COIN', w * 0.5, h * 0.72, w - 22);
  }, { width: 128, height: 128, roughness: 0.36, metalness: 0.22 });

  const matDoorBadgeDecal = makeCanvasDecal('mat_door_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E0E8';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PULL DOOR · DAILY', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.16 });

  const matBackSerialDecal = makeCanvasDecal('mat_back_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#E5ECF2';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO PRESS', w * 0.5, h * 0.34, w - 18);
    ctx2d.fillText('BOX #042-A', w * 0.5, h * 0.68, w - 18);
  }, { width: 128, height: 96, roughness: 0.44, metalness: 0.24 });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.masthead;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.masthead;
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY GAZETTE', w * 0.5, h * 0.52, w - 28);
  }, {
    width: 256, height: 96, roughness: 0.22, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.85 : 0.08,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_box_body) matByName.mat_box_body.color.set(p.body);
    if (matByName.mat_box_trim) matByName.mat_box_trim.color.set(p.trim);
    if (matByName.mat_box_chrome) matByName.mat_box_chrome.color.set(p.chrome);
    if (matByName.mat_box_base) matByName.mat_box_base.color.set(p.base);
    if (matByName.mat_box_glow) {
      matByName.mat_box_glow.color.set(gHex);
      setDayEmissive(matByName.mat_box_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_box_glow, gHex, 1.45);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF4DC', 0.08);
      setNightEmissive(matByName.mat_marquee_decal, gHex, 0.85);
    }
  });

  // 1. Weighted Sidewalk Plinth & Pedestal Riser
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('vending_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rBolt = 0.013 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.018 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.03 * S, L.pedD, 0.016 * S, 2, L.smooth, 0.96));
  const pedMesh = markNamedPart(makeMesh('vending_pedestal', pedGeo, matTrim));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.04 * S, 0.032 * S, L.pedD + 0.04 * S, 0.008 * S, 1, L.smooth));
  const pedCollarBot = makeMesh('pedestal_collar_bot', collarGeo, matBody);
  pedCollarBot.position.set(0, L.plinthH + 0.014 * S, 0);
  animGroup.add(pedCollarBot);
  const pedCollarTop = makeMesh('pedestal_collar_top', collarGeo, matBody);
  pedCollarTop.position.set(0, L.cabBotY - 0.014 * S, 0);
  animGroup.add(pedCollarTop);
  collarGeo.dispose();

  // 2. Main Hollow Dispenser Cabinet
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('vending_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Side recessed poster frames (+X and -X)
  const sideFrameH = L.cabH * 0.72;
  const sideFrameD = L.cabD * 0.74;
  const sideFrameThick = 0.018 * S;
  const sidePanelGeoL = makeRecessedPanel(sideFrameThick, sideFrameH, sideFrameD, 0.024 * S, 0.008 * S, 0.006 * S, { upAxis: '+x' });
  const sideFrameL = makeMesh('cabinet_side_frame_l', sidePanelGeoL, matTrim);
  sideFrameL.position.set(L.cabW * 0.5 + sideFrameThick * 0.5 - 0.004 * S, L.cabCenterY, 0);
  animGroup.add(sideFrameL);
  sidePanelGeoL.dispose();
  mountSurfaceDecal('side_poster_l', sideFrameL, matSidePosterDecal, [sideFrameD - 0.056 * S, sideFrameH - 0.056 * S], {
    face: '+x', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const sidePanelGeoR = makeRecessedPanel(sideFrameThick, sideFrameH, sideFrameD, 0.024 * S, 0.008 * S, 0.006 * S, { upAxis: '-x' });
  const sideFrameR = makeMesh('cabinet_side_frame_r', sidePanelGeoR, matTrim);
  sideFrameR.position.set(-L.cabW * 0.5 - sideFrameThick * 0.5 + 0.004 * S, L.cabCenterY, 0);
  animGroup.add(sideFrameR);
  sidePanelGeoR.dispose();
  mountSurfaceDecal('side_poster_r', sideFrameR, matSidePosterDecal, [sideFrameD - 0.056 * S, sideFrameH - 0.056 * S], {
    face: '-x', insideRecess: true, recessDepth: 0.008 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back-3/4 service panel, ventilation louvers & anchor bracket (-Z)
  const backPanelW = L.cabW * 0.78;
  const backPanelH = L.cabH * 0.74;
  const backPanelGeo = makeRecessedPanel(backPanelW, backPanelH, 0.020 * S, 0.028 * S, 0.010 * S, 0.006 * S, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('cabinet_back_service_panel', backPanelGeo, matTrim));
  backPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(backPanelW * 0.62, 0.014 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`back_vent_louver_${i + 1}`, louverGeo, matBody);
    louver.position.set(0, L.cabCenterY - backPanelH * 0.24 + i * 0.032 * S, -L.cabD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('back_serial_plate', backPanel, matBackSerialDecal, [0.16 * S, 0.11 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.010 * S, offsetUV: [0, 0.11 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const anchorLoop = makeMesh('back_anchor_loop', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 12), matChrome);
  anchorLoop.position.set(0, L.plinthH + L.pedH * 0.45, -L.pedD * 0.5 - 0.014 * S);
  animGroup.add(anchorLoop);

  // 3. Interior Spring Tray & Folded Newspaper Stack
  const innerW = L.cabW - 2 * L.wallT;
  const innerH = L.cabH - 2 * L.wallT;
  const cavityBackZ = L.cabD * 0.5 - L.recessD;
  const trayW = innerW - 0.032 * S;
  const trayD = L.recessD - 0.056 * S;
  const trayZ = cavityBackZ + trayD * 0.5 + 0.016 * S;
  const trayY = L.cabBotY + L.wallT + 0.048 * S;

  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.018 * S, trayD, 0.004 * S, 1, 2.5));
  const trayMesh = markNamedPart(makeMesh('interior_spring_tray', trayGeo, matChrome));
  trayMesh.position.set(0, trayY, trayZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  makeStrutBetween('interior_spring_l', [-trayW * 0.28, L.cabBotY + L.wallT, trayZ], [-trayW * 0.28, trayY, trayZ], 0.012 * S, matTrim, { embed: 0.008 * S, parent: animGroup });
  makeStrutBetween('interior_spring_r', [trayW * 0.28, L.cabBotY + L.wallT, trayZ], [trayW * 0.28, trayY, trayZ], 0.012 * S, matTrim, { embed: 0.008 * S, parent: animGroup });

  const paperW = trayW - 0.024 * S;
  const paperD = trayD - 0.024 * S;
  const stackLayers = 5;
  const sheetH = 0.024 * S;
  const sheetGeo = makeRoundedBox(paperW, sheetH, paperD, 0.005 * S, 1, 2.2);
  let topSheetMesh = null;
  for (let i = 0; i < stackLayers; i++) {
    const sheet = makeMesh(`newspaper_stack_${i + 1}`, sheetGeo, matPaper);
    sheet.position.set((i % 2 === 0 ? 1 : -1) * 0.004 * S, trayY + 0.009 * S + sheetH * 0.5 + i * (sheetH + 0.0015 * S), trayZ);
    sheet.rotation.y = (i - 2) * 0.022;
    animGroup.add(sheet);
    topSheetMesh = sheet;
  }
  sheetGeo.dispose();

  // Upright display sample newspaper behind the front window so headlines read clearly
  const displayPaperW = innerW - 0.056 * S;
  const displayPaperH = innerH * 0.62;
  const displayPaperGeo = makeRoundedBox(displayPaperW, displayPaperH, 0.018 * S, 0.004 * S, 1, 2.2);
  const displayPaper = markNamedPart(makeMesh('display_front_newspaper', displayPaperGeo, matPaper));
  displayPaper.position.set(0, L.cabCenterY + innerH * 0.08, trayZ + trayD * 0.24);
  displayPaper.rotation.x = -0.14;
  animGroup.add(displayPaper);
  displayPaperGeo.dispose();

  mountSurfaceDecal('newspaper_frontpage_decal', displayPaper, matFrontPageDecal, [displayPaperW * 0.90, displayPaperH * 0.90], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  if (topSheetMesh) {
    mountSurfaceDecal('newspaper_stack_top_decal', topSheetMesh, matFrontPageDecal, [paperW * 0.88, paperD * 0.88], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 4. Top Rain Hood & Asymmetric Coin Mechanism Turret
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.016 * S, 2, L.smooth, 0.96));
  const hoodMesh = markNamedPart(makeMesh('vending_rain_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.cabTopY + L.hoodH * 0.5 - 0.010 * S, 0.008 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.42, 0.014 * S, 0.026 * S, 0.005 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`hood_top_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(-L.cabW * 0.22, L.hoodTopY + 0.005 * S, -0.10 * S + i * 0.085 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const coinGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinW, L.coinH, L.coinD, 0.014 * S, 2, L.smooth, 0.95));
  const coinTurret = markNamedPart(makeMesh('coin_mechanism_turret', coinGeo, matTrim));
  coinTurret.position.set(L.coinX, L.hoodTopY + L.coinH * 0.5 - 0.012 * S, L.coinZ);
  animGroup.add(coinTurret);
  coinGeo.dispose();

  mountSurfaceDecal('coin_price_plate', coinTurret, matCoinPlateDecal, [L.coinW * 0.72, L.coinH * 0.56], {
    face: '+z', offsetUV: [0, 0.014 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const coinSlotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.044 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const coinSlotBezel = makeMesh('coin_slot_bezel', coinSlotBezelGeo, matChrome);
  coinSlotBezel.position.set(L.coinX + L.coinW * 0.5 + 0.004 * S, L.hoodTopY + L.coinH * 0.54, L.coinZ + 0.02 * S);
  animGroup.add(coinSlotBezel);
  coinSlotBezelGeo.dispose();

  const rLamp = 0.016 * S;
  const lampDome = makeMesh('coin_status_lamp', new THREE.SphereGeometry(rLamp, 12, 8), matGlow, false);
  lampDome.position.set(L.coinX - L.coinW * 0.24, L.coinTopY + 0.006 * S, L.coinZ + L.coinD * 0.22);
  animGroup.add(lampDome);

  // Coin-return hinged lever (secondary articulated joint)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    L.coinX + L.coinW * 0.24, L.hoodTopY + L.coinH * 0.22, L.coinZ + L.coinD * 0.5 + 0.004 * S
  ], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] }
  }));
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const leverArm = makeMesh('coin_return_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0, -0.014 * S, 0.008 * S);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  // 5. Optional Top Illuminated Marquee Sign (structure knob)
  if (hasTopMarquee) {
    const postX = L.cabW * 0.34;
    const postZ = -0.055 * S;
    makeStrutBetween('marquee_post_l', [-postX, L.hoodTopY - 0.012 * S, postZ], [-postX, L.marqueeBotY + 0.014 * S, postZ], 0.016 * S, matChrome, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween('marquee_post_r', [postX, L.hoodTopY - 0.012 * S, postZ], [postX, L.marqueeBotY + 0.014 * S, postZ], 0.016 * S, matChrome, { embed: 0.008 * S, parent: animGroup });

    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.014 * S, 2, L.smooth));
    const marqueeBox = markNamedPart(makeMesh('top_marquee_box', marqueeGeo, matTrim));
    marqueeBox.position.set(0, L.marqueeCenterY, postZ);
    animGroup.add(marqueeBox);
    marqueeGeo.dispose();

    const stripGeo = makeRoundedBox(L.marqueeW - 0.04 * S, 0.012 * S, L.marqueeD + 0.008 * S, 0.004 * S, 1, 2.4);
    const marqueeGlowStrip = makeMesh('marquee_glow_strip', stripGeo, matGlow, false);
    marqueeGlowStrip.position.set(0, L.marqueeTopY - 0.006 * S, postZ);
    animGroup.add(marqueeGlowStrip);
    stripGeo.dispose();

    mountSurfaceDecal('marquee_front_sign', marqueeBox, matMarqueeDecal, [L.marqueeW - 0.036 * S, L.marqueeH - 0.032 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('marquee_back_sign', marqueeBox, matMarqueeDecal, [L.marqueeW - 0.036 * S, L.marqueeH - 0.032 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 6. Articulated Side-Hinged Front Door with Clear Display Window
  const doorHingeX = -L.cabW * 0.5 + L.wallT * 0.55;
  const doorHingeZ = L.cabD * 0.5 + L.doorThick * 0.5 + 0.004 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.cabCenterY, doorHingeZ], {
    role: 'front_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorBarW, L.doorH, L.doorThick, 0.008 * S, 1, L.smooth));
  const leftStile = makeMesh('door_stile_l', stileGeo, matTrim);
  leftStile.position.set(L.doorBarW * 0.5, 0, 0);
  doorLOffset.add(leftStile);

  const rightStile = makeMesh('door_stile_r', stileGeo, matTrim);
  rightStile.position.set(L.doorW - L.doorBarW * 0.5, 0, 0);
  doorLOffset.add(rightStile);
  stileGeo.dispose();

  const innerSpanW = L.doorW - 2 * L.doorBarW - 0.002 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.doorBarW, L.doorThick, 0.007 * S, 1, L.smooth));
  const topRail = makeMesh('door_rail_top', railGeo, matTrim);
  topRail.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorBarW * 0.5, 0);
  doorLOffset.add(topRail);

  const botRail = makeMesh('door_rail_bot', railGeo, matTrim);
  botRail.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorBarW * 0.5, 0);
  doorLOffset.add(botRail);
  railGeo.dispose();

  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.kickH, L.doorThick * 0.78, 0.006 * S, 1, L.smooth));
  const kickPlate = markNamedPart(makeMesh('door_kick_plate', kickGeo, matBody));
  kickPlate.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorBarW + L.kickH * 0.5, 0);
  doorLOffset.add(kickPlate);
  kickGeo.dispose();

  mountSurfaceDecal('door_pull_badge', kickPlate, matDoorBadgeDecal, [innerSpanW * 0.84, L.kickH * 0.62], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: doorLOffset
  });

  const midMullionY = -L.doorH * 0.5 + L.doorBarW + L.kickH + 0.012 * S;
  const midMullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, 0.024 * S, L.doorThick * 0.92, 0.005 * S, 1, 2.5));
  const midMullion = makeMesh('door_mid_mullion', midMullionGeo, matTrim);
  midMullion.position.set(L.doorW * 0.5, midMullionY, 0);
  doorLOffset.add(midMullion);
  midMullionGeo.dispose();

  const winTopY = L.doorH * 0.5 - L.doorBarW;
  const winBotY = midMullionY + 0.012 * S;
  const winH = Math.max(0.10 * S, winTopY - winBotY);
  const glassGeo = makeRoundedBox(innerSpanW + 0.008 * S, winH + 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassPane = markNamedPart(makeMesh('door_display_window', glassGeo, matGlass, false));
  glassPane.position.set(L.doorW * 0.5, (winTopY + winBotY) * 0.5, 0);
  doorLOffset.add(glassPane);
  glassGeo.dispose();

  // Pull handle on right stile
  const handleX = L.doorW - L.doorBarW * 0.5;
  const handleLen = 0.14 * S;
  const handleZ = L.doorThick * 0.5 + 0.036 * S;
  const rHandle = 0.011 * S;
  makeStrutBetween('door_handle_post_top', [handleX, handleLen * 0.42, L.doorThick * 0.3], [handleX, handleLen * 0.42, handleZ], rHandle * 0.85, matChrome, { embed: 0.008 * S, parent: doorLOffset });
  makeStrutBetween('door_handle_post_bot', [handleX, -handleLen * 0.42, L.doorThick * 0.3], [handleX, -handleLen * 0.42, handleZ], rHandle * 0.85, matChrome, { embed: 0.008 * S, parent: doorLOffset });
  const handleBarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -handleLen * 0.5], [0.012 * S, -handleLen * 0.5], [0.012 * S, handleLen * 0.5], [-0.012 * S, handleLen * 0.5]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matChrome));
  handleBar.position.set(handleX, 0, handleZ);
  doorLOffset.add(handleBar);
  handleBarGeo.dispose();

  // Twin mechanical hinge barrels bridging cabinet to door
  const rHinge = 0.012 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.056 * S, 8);
  for (const [hIdx, hy] of [[1, L.cabCenterY + L.doorH * 0.32], [2, L.cabCenterY - L.doorH * 0.32]]) {
    const hingeKnuckle = makeMesh(`door_hinge_knuckle_${hIdx}`, hingeGeo, matChrome);
    hingeKnuckle.position.set(doorHingeX, hy, doorHingeZ - 0.006 * S);
    animGroup.add(hingeKnuckle);
  }
  hingeGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, trayY + 0.08 * S, trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasTopMarquee ? L.marqueeTopY : L.hoodTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_vending_box',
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