// Asset: newspaper_vending_rack | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'newspaper_vending_rack',
  name: 'Newspaper Vending Rack',
  pack: 'signage_billboard',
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
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway', 'night_illuminated'],
  sceneTags: ['street', 'city', 'newspaper', 'vending', 'rack', 'newsbox', 'urban', 'signage', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the newspaper cabinet cavity above the spring tray for paper bundles or pickups',
    slot_1: 'Front interior tray pickup point for an individual folded newspaper',
    top_stack: 'Top surface of the rack hood or marquee for stacking small props or flyers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_crimson',
      options: ['metro_crimson', 'harbor_blue', 'sunshine_press']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.50,
      min: 0.42,
      max: 0.66,
      step: 0.02
    },
    hasMarqueeHeader: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Crimson Newsbox',
      values: { colorway: 'metro_crimson', accentColor: '', rackWidth: 0.50, hasMarqueeHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Free-Weekly Box',
      values: { colorway: 'harbor_blue', accentColor: '', rackWidth: 0.42, hasMarqueeHeader: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Edition Newsstand',
      values: { colorway: 'sunshine_press', accentColor: '', rackWidth: 0.66, hasMarqueeHeader: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Nighttime Lit Newsbox',
      values: { colorway: 'harbor_blue', accentColor: '#00E5FF', rackWidth: 0.52, hasMarqueeHeader: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Honor Box (No Header)',
      values: { colorway: 'sunshine_press', accentColor: '#FF9E2C', rackWidth: 0.60, hasMarqueeHeader: false, openAmount: 0.6, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'street_mailbox_pillar',
    'retro_payphone_booth',
    'sidewalk_trash_receptacle',
    'urban_bus_stop_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_crimson', 'harbor_blue', 'sunshine_press'], 'metro_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.42, 0.66, 0.50);
  const hasMarqueeHeader = options.hasMarqueeHeader !== undefined ? Boolean(options.hasMarqueeHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasMarqueeHeader, openAmount, nightMode, scale: scaleVal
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
    metro_crimson:  { body: '#C93B4B', trim: '#2E343D', chrome: '#C4CED9', accent: '#FF9E2C', marqueeBg: '#1D2530' },
    harbor_blue:    { body: '#2F6FD6', trim: '#2A313C', chrome: '#C8D2DE', accent: '#00E5FF', marqueeBg: '#182436' },
    sunshine_press: { body: '#E6A82E', trim: '#323740', chrome: '#C6D0DA', accent: '#FFF0C2', marqueeBg: '#26231D' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_crimson;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const cabW = rackWidth * S;
  const cabH = 0.58 * S;
  const cabD = 0.42 * S;
  const wallThick = 0.036 * S;
  const recessDepth = cabD * 0.78;
  const footH = 0.016 * S;
  const plinthH = 0.046 * S;
  const plinthW = cabW * 0.88;
  const plinthD = cabD * 0.90;
  const pedH = 0.34 * S;
  const pedW = 0.14 * S;
  const pedD = 0.14 * S;
  const cabBotY = footH + plinthH + pedH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const hoodH = 0.034 * S;
  const doorW = cabW - 0.032 * S;
  const doorH = cabH - 0.044 * S;
  const doorThick = 0.032 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = cabD * 0.5 + 0.010 * S;
  const coinW = Math.min(0.155 * S, cabW * 0.34);
  const coinH = 0.115 * S;
  const coinD = 0.135 * S;
  const coinX = cabW * 0.5 - coinW * 0.5 - 0.022 * S;
  const coinZ = cabD * 0.5 - coinD * 0.5 - 0.028 * S;
  const marqueeW = cabW * 0.94;
  const marqueeH = 0.165 * S;
  const marqueeD = 0.078 * S;
  const marqueeZ = -cabD * 0.18;
  const marqueeStanchionH = 0.068 * S;
  const marqueeBotY = cabTopY + hoodH + marqueeStanchionH;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, wallThick, recessDepth,
    footH, plinthH, plinthW, plinthD, pedH, pedW, pedD,
    cabBotY, cabCenterY, cabTopY, hoodH,
    doorW, doorH, doorThick, doorHingeX, doorHingeZ,
    coinW, coinH, coinD, coinX, coinZ,
    marqueeW, marqueeH, marqueeD, marqueeZ, marqueeStanchionH, marqueeBotY,
    smooth, hasMarqueeHeader
  });

  const matBody = makeMat('mat_rack_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.32,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.25,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_rack_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.70, metalness: 0.20, hdrMetalness: 0.42,
    microTexture: true, microKind: 'metal', normalScale: 0.22
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matPaper = makeMat('mat_rack_paper', 'cloth_accent', {
    color: '#EFEAE0', roughness: 0.88, metalness: 0.0
  });
  const matPaperEdge = makeMat('mat_rack_paper_edge', 'cloth_accent', {
    color: '#D8D1C2', roughness: 0.90, metalness: 0.0
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: '#B8E0F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matNewsFrontDecal = makeCanvasDecal('mat_news_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(18, 18, w - 36, 68);
    ctx2d.fillStyle = '#F4EFE4';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('THE DAILY CHRONICLE', w * 0.5, 64, w - 56);

    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(18, 96, w - 36, 5);
    ctx2d.fillStyle = '#B82E3A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CITY TRANSIT EXPANDS', w * 0.5, 136, w - 48);

    ctx2d.fillStyle = '#4B5563';
    ctx2d.fillRect(24, 156, w * 0.52, 168);
    ctx2d.fillStyle = '#7A8694';
    ctx2d.fillRect(36, 170, w * 0.52 - 24, 112);
    ctx2d.fillStyle = '#D2D8E0';
    ctx2d.fillRect(54, 210, 44, 72);
    ctx2d.fillRect(112, 192, 58, 90);
    ctx2d.fillRect(184, 224, 38, 58);

    ctx2d.fillStyle = '#363D47';
    for (let r = 0; r < 8; r++) {
      ctx2d.fillRect(w * 0.58, 162 + r * 20, w * 0.36, 9);
    }
    for (let r = 0; r < 6; r++) {
      ctx2d.fillRect(24, 344 + r * 22, w * 0.44, 10);
      ctx2d.fillRect(w * 0.52, 344 + r * 22, w * 0.42, 10);
    }
  }, { width: 512, height: 512, roughness: 0.84, metalness: 0.0, transparent: false });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.marqueeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF7E6';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO PRESS', w * 0.5, 66, w - 48);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('DAILY EDITION · 25¢', w * 0.5, 104, w - 64);
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.06, transparent: false,
    emissive: '#FFF4D8', emissiveIntensity: nightMode ? 1.10 : 0.05,
    dayEmissive: '#FFF4D8', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFF4D8', nightEmissiveIntensity: 1.10
  });

  const matCoinPlaque = makeCanvasDecal('mat_coin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CED9';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('25¢', w * 0.5, 62, w - 32);
    ctx2d.fillStyle = '#E5ECF4';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('EXACT CHANGE', w * 0.5, 102, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25, transparent: false });

  const matRearPlate = makeCanvasDecal('mat_rear_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#333A44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DDE5EE';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO DIST. CO.', w * 0.5, 56, w - 32);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('UNIT #042-B', w * 0.5, 96, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_crimson;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_rack_body) matByName.mat_rack_body.color.set(p.body);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, '#FFF4D8', 0.05);
      setNightEmissive(matByName.mat_marquee_decal, '#FFF4D8', 1.10);
    }
  });

  // 1. Heavy Pedestal Base & Rubber Anchor Pads
  const footPadGeo = makeRoundedBox(0.075 * S, L.footH, 0.075 * S, 0.008 * S, 1, 2.5);
  const anchorBoltGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.052 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.052 * S);
      const pad = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, L.footH * 0.5, fz);
      animGroup.add(pad);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matChrome);
      bolt.position.set(fx, L.footH + L.plinthH + 0.005 * S, fz);
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  anchorBoltGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const pedColGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.032 * S, L.pedD, 0.016 * S, 2, L.smooth, 0.92));
  const pedCol = markNamedPart(makeMesh('rack_pedestal_column', pedColGeo, matTrim));
  pedCol.position.set(0, L.footH + L.plinthH + L.pedH * 0.5, 0);
  animGroup.add(pedCol);
  pedColGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.044 * S, 0.028 * S, L.pedD + 0.044 * S, 0.008 * S, 1, 2.8));
  const collarBot = makeMesh('pedestal_collar_bot', collarGeo, matTrim);
  collarBot.position.set(0, L.footH + L.plinthH + 0.012 * S, 0);
  animGroup.add(collarBot);
  const collarTop = makeMesh('pedestal_collar_top', collarGeo, matTrim);
  collarTop.position.set(0, L.cabBotY - 0.008 * S, 0);
  animGroup.add(collarTop);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `pedestal_gusset_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.pedW * 0.42), L.footH + L.plinthH + L.pedH * 0.42, 0],
      [sx * (L.cabW * 0.36), L.cabBotY + 0.006 * S, 0],
      [0.016 * S, 0.014 * S],
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Main Hollow Cabinet Housing (+Z recessed cavity)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallThick, L.recessDepth, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, L.hoodH, L.cabD + 0.036 * S, 0.012 * S, 2, L.smooth, 0.95));
  const hoodMesh = markNamedPart(makeMesh('rack_top_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.cabTopY + L.hoodH * 0.5 - 0.004 * S, 0.008 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.cabH * 0.72, L.cabD * 0.76, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bumper = makeMesh(`cabinet_side_trim_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matTrim);
    bumper.position.set(sx * (L.cabW * 0.5 + 0.004 * S), L.cabCenterY, -0.010 * S);
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  // Rear Service Panel, Vents & Maintenance Plaque (back_34 detail)
  const rearPanelW = L.cabW * 0.76;
  const rearPanelH = L.cabH * 0.68;
  const rearPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearPanelW, rearPanelH, 0.018 * S, 0.006 * S, 1, 2.8));
  const rearPanel = markNamedPart(makeMesh('cabinet_rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(rearPanelW * 0.72, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`rear_vent_louver_${i + 1}`, louverGeo, matBody);
    louver.position.set(0, L.cabCenterY + 0.12 * S - i * 0.036 * S, -L.cabD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('rear_unit_plaque', rearPanel, matRearPlate, [rearPanelW * 0.64, 0.088 * S], {
    face: '-z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Interior Spring Tray & Stacked Newspapers
  const innerW = L.cabW - L.wallThick * 2 - 0.024 * S;
  const innerD = L.recessDepth - 0.044 * S;
  const trayY = L.cabBotY + L.wallThick + 0.026 * S;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerW, 0.018 * S, innerD, 0.005 * S, 1, 2.6));
  const trayMesh = markNamedPart(makeMesh('interior_spring_tray', trayGeo, matChrome));
  trayMesh.position.set(0, trayY, L.cabD * 0.5 - L.recessDepth * 0.5 - 0.008 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const paperW = innerW * 0.88;
  const paperD = innerD * 0.84;
  const paperH = 0.022 * S;
  const paperCount = 5;
  const paperGeo = makeRoundedBox(paperW, paperH, paperD, 0.004 * S, 1, 2.2);
  let topPaperMesh = null;
  for (let i = 0; i < paperCount; i++) {
    const pMat = i === paperCount - 1 ? matPaper : matPaperEdge;
    const pMesh = makeMesh(`newspaper_stack_${i + 1}`, paperGeo, pMat);
    const jitterX = (rand() - 0.5) * 0.010 * S;
    const jitterYaw = (rand() - 0.5) * 0.06;
    pMesh.position.set(
      jitterX,
      trayY + 0.009 * S + paperH * (0.5 + i),
      L.cabD * 0.5 - L.recessDepth * 0.5 - 0.008 * S
    );
    pMesh.rotation.y = jitterYaw;
    animGroup.add(pMesh);
    if (i === paperCount - 1) topPaperMesh = pMesh;
  }
  paperGeo.dispose();

  if (topPaperMesh) {
    mountSurfaceDecal('top_newspaper_headline', topPaperMesh, matNewsFrontDecal, [paperW * 0.90, paperD * 0.90], {
      face: '+y',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  // 4. Hinged Front Display Door (Zeroed Rest Pose door_l_pivot)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorFrameGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorThick, 0.042 * S, L.doorThick * 0.62, 0.009 * S, { upAxis: '+z' });
  const doorFrame = markNamedPart(makeMesh('rack_front_door', doorFrameGeo, matBody));
  doorFrame.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorFrame);
  doorFrameGeo.dispose();

  const winW = L.doorW - 0.092 * S;
  const winH = L.doorH - 0.110 * S;
  const displayCardGeo = makeRoundedBox(winW, winH, 0.006 * S, 0.002 * S, 1, 2.2);
  const displayCard = makeMesh('door_display_backing', displayCardGeo, matPaper);
  displayCard.position.set(L.doorW * 0.5, 0.008 * S, L.doorThick * 0.42);
  doorOffset.add(displayCard);
  displayCardGeo.dispose();

  mountSurfaceDecal('door_front_newspaper_decal', displayCard, matNewsFrontDecal, [winW * 0.94, winH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: doorOffset
  });

  const glassGeo = makeRoundedBox(winW + 0.008 * S, winH + 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const glassPane = markNamedPart(makeMesh('door_acrylic_window', glassGeo, matGlass, false));
  glassPane.position.set(L.doorW * 0.5, 0.008 * S, L.doorThick * 0.84);
  doorOffset.add(glassPane);
  glassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.135 * S, 0.018 * S, 0.007 * S, 1, 3.0));
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matChrome));
  handleBar.position.set(L.doorW - 0.022 * S, 0.02 * S, L.doorThick + 0.028 * S);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const hy of [-0.048 * S, 0.048 * S]) {
    makeStrutBetween(
      `door_handle_standoff_${hy > 0 ? 't' : 'b'}`,
      [L.doorW - 0.022 * S, 0.02 * S + hy, L.doorThick * 0.72],
      [L.doorW - 0.022 * S, 0.02 * S + hy, L.doorThick + 0.028 * S],
      0.008 * S,
      matChrome,
      { embed: 0.006 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.056 * S, 8);
  for (const hy of [-L.doorH * 0.32, L.doorH * 0.32]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${hy > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matChrome);
    knuckle.position.set(0, hy, 0);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Coin-Op Mechanism Box & Articulated Coin Return Lever
  const coinBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinW, L.coinH, L.coinD, 0.012 * S, 2, L.smooth, 0.94));
  const coinBox = markNamedPart(makeMesh('coin_mechanism_box', coinBoxGeo, matTrim));
  coinBox.position.set(L.coinX, L.cabTopY + L.hoodH + L.coinH * 0.5 - 0.010 * S, L.coinZ);
  animGroup.add(coinBox);
  coinBoxGeo.dispose();

  const coinSlotBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.052 * S, 0.014 * S, 0.005 * S, 1, 2.8));
  const coinSlotBezel = makeMesh('coin_slot_bezel', coinSlotBezelGeo, matChrome);
  coinSlotBezel.position.set(L.coinX + L.coinW * 0.22, L.cabTopY + L.hoodH + L.coinH * 0.52 - 0.010 * S, L.coinZ + L.coinD * 0.5 + 0.004 * S);
  animGroup.add(coinSlotBezel);
  coinSlotBezelGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const statusLed = markNamedPart(makeMesh('coin_status_led', statusLedGeo, matGlow, false));
  statusLed.position.set(L.coinX - L.coinW * 0.24, L.cabTopY + L.hoodH + L.coinH * 0.72 - 0.010 * S, L.coinZ + L.coinD * 0.5 + 0.005 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  mountSurfaceDecal('coin_price_plaque', coinBox, matCoinPlaque, [L.coinW * 0.52, L.coinH * 0.44], {
    face: '+z',
    offsetUV: [-L.coinW * 0.16, -L.coinH * 0.12],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal(
    'lever_pivot',
    animGroup,
    [L.coinX + L.coinW * 0.5 + 0.004 * S, L.cabTopY + L.hoodH + L.coinH * 0.48 - 0.010 * S, L.coinZ + 0.010 * S],
    {
      role: 'coin_return_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 35] },
      defaultOpenRatio: 0
    }
  ));
  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.009 * S], [0.044 * S, -0.007 * S], [0.044 * S, 0.007 * S], [0, 0.009 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const leverArm = makeMesh('coin_return_lever_arm', leverArmGeo, matChrome);
  leverArm.position.set(0.004 * S, 0, 0);
  leverPivot.add(leverArm);
  leverArmGeo.dispose();

  // 6. Optional Illuminated Masthead Marquee Header (Structure Knob)
  let topStackY = L.cabTopY + L.hoodH;
  if (L.hasMarqueeHeader) {
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `marquee_stanchion_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.marqueeW * 0.34), L.cabTopY + L.hoodH - 0.012 * S, L.marqueeZ],
        [sx * (L.marqueeW * 0.34), L.marqueeBotY + 0.014 * S, L.marqueeZ],
        0.015 * S,
        matTrim,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.012 * S, 2, L.smooth));
    const marqueeBox = markNamedPart(makeMesh('marquee_header_box', marqueeGeo, matTrim));
    marqueeBox.position.set(0, L.marqueeBotY + L.marqueeH * 0.5, L.marqueeZ);
    animGroup.add(marqueeBox);
    marqueeGeo.dispose();

    const stripGeo = makeRoundedBox(L.marqueeW * 0.88, 0.012 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const topLightStrip = makeMesh('marquee_accent_strip', stripGeo, matGlow, false);
    topLightStrip.position.set(0, L.marqueeBotY + L.marqueeH - 0.002 * S, L.marqueeZ + L.marqueeD * 0.42);
    animGroup.add(topLightStrip);
    stripGeo.dispose();

    mountSurfaceDecal('marquee_front_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.92, L.marqueeH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('marquee_rear_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.92, L.marqueeH * 0.84], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    topStackY = L.marqueeBotY + L.marqueeH;
  }

  // 7. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, trayY + paperH * (paperCount + 1), L.cabD * 0.5 - L.recessDepth * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, trayY + paperH * paperCount + 0.01 * S, L.cabD * 0.5 - L.recessDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topStackY, L.hasMarqueeHeader ? L.marqueeZ : 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_newspaper_rack',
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