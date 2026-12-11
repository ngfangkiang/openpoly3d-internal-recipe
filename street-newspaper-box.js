// Asset: street_newspaper_box | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Iconic stylized street newspaper dispenser with hollow cavity, clear-glass hinged door,
// coin-op mechanism hood, stacked front-page newspapers, and optional backlit marquee header.

export const meta = {
  id: 'street_newspaper_box',
  name: 'Street Newspaper Box',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'street_prop', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'newspaper', 'dispenser', 'signage', 'urban', 'retro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside newspaper cabinet cavity for pickup editions or flyers',
    slot_1: 'Top of the interior newspaper stack for featured hero edition pickups',
    top_stack: 'Top center surface of the dispenser hood or marquee for stacking small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_red',
      options: ['metro_red', 'harbor_blue', 'sunburst_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Red Newsrack',
      values: { colorway: 'metro_red', accentColor: '', boxWidth: 0.56, hasMarqueeHeader: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Box',
      values: { colorway: 'harbor_blue', accentColor: '', boxWidth: 0.46, hasMarqueeHeader: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Sunday Edition',
      values: { colorway: 'sunburst_yellow', accentColor: '', boxWidth: 0.68, hasMarqueeHeader: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Edition Night Glow',
      values: { colorway: 'harbor_blue', accentColor: '#00E5FF', boxWidth: 0.58, hasMarqueeHeader: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Dispenser',
      values: { colorway: 'metro_red', accentColor: '#FF9E2C', boxWidth: 0.64, hasMarqueeHeader: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_trash_bin',
    'retro_payphone_booth',
    'bus_stop_sign_post',
    'sidewalk_mailbox'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_red', 'harbor_blue', 'sunburst_yellow'], 'metro_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.46, 0.68, 0.56);
  const hasMarqueeHeader = options.hasMarqueeHeader !== undefined ? Boolean(options.hasMarqueeHeader) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasMarqueeHeader, openAmount, nightMode, scale: scaleVal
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
    metro_red:       { body: '#C93B4B', trim: '#2E343D', iron: '#3A414A', chrome: '#C4CFD9', glow: '#FF9E2C', paper: '#EFE8D8', masthead: 'METRO DAILY' },
    harbor_blue:     { body: '#2F6FD6', trim: '#26303E', iron: '#38404B', chrome: '#C8D3DE', glow: '#00E5FF', paper: '#F2ECE0', masthead: 'HARBOR POST' },
    sunburst_yellow: { body: '#E5A932', trim: '#2F333B', iron: '#3E424A', chrome: '#CBD5DF', glow: '#FFF1B8', paper: '#F4EFE2', masthead: 'CITY CHRONICLE' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const basePlateW = Math.max(boxWidth * 0.84, 0.42) * S;
  const basePlateH = 0.042 * S;
  const basePlateD = 0.42 * S;
  const pedestalW = 0.21 * S;
  const pedestalH = 0.35 * S;
  const pedestalD = 0.19 * S;
  const collarH = 0.044 * S;

  const cabW = boxWidth * S;
  const cabH = 0.62 * S;
  const cabD = 0.44 * S;
  const cabBorder = 0.044 * S;
  const cabRecessD = cabD - 0.052 * S;
  const cabBotY = basePlateH + pedestalH + collarH * 0.42;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const innerW = cabW - 2 * cabBorder;
  const innerH = cabH - 2 * cabBorder;

  const doorW = cabW - 0.044 * S;
  const doorH = cabH - 0.044 * S;
  const doorThick = 0.024 * S;
  const doorFrameW = 0.042 * S;
  const doorHingeX = -cabW * 0.5 + 0.022 * S;
  const doorHingeZ = cabD * 0.5 + 0.014 * S;

  const hoodW = cabW * 0.94;
  const hoodH = 0.21 * S;
  const hoodD = cabD * 0.88;
  const hoodCenterY = cabTopY + hoodH * 0.5 - 0.012 * S;
  const hoodCenterZ = -0.010 * S;
  const hoodTopY = hoodCenterY + hoodH * 0.5;
  const roofCapH = 0.032 * S;
  const roofCapTopY = hoodTopY + roofCapH * 0.72;

  const marqueeW = cabW * 0.96;
  const marqueeH = 0.16 * S;
  const marqueeD = 0.072 * S;
  const marqueePostH = 0.058 * S;
  const marqueeCenterY = roofCapTopY + marqueePostH + marqueeH * 0.5;

  const L = strictLayout({
    S, basePlateW, basePlateH, basePlateD, pedestalW, pedestalH, pedestalD, collarH,
    cabW, cabH, cabD, cabBorder, cabRecessD, cabBotY, cabCenterY, cabTopY, innerW, innerH,
    doorW, doorH, doorThick, doorFrameW, doorHingeX, doorHingeZ,
    hoodW, hoodH, hoodD, hoodCenterY, hoodCenterZ, hoodTopY, roofCapH, roofCapTopY,
    marqueeW, marqueeH, marqueeD, marqueePostH, marqueeCenterY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_newsbox_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_newsbox_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14,
    microTexture: true, microKind: 'rubber', normalScale: 0.25
  });
  const matIron = makeMat('mat_newsbox_iron', 'stone_mineral', {
    color: pal.iron, roughness: 0.74, metalness: 0.18,
    microTexture: true, microKind: 'metal', normalScale: 0.32,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_newsbox_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_newsbox_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth', normalScale: 0.14
  });
  const matGlass = makeMat('mat_newsbox_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_newsbox_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCoinDecal = makeCanvasDecal('mat_newsbox_coin_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('50c DAILY', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#E5B454';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSERT COINS · PULL DOOR', w * 0.5, h * 0.72, w - 24);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  const matSideDecal = makeCanvasDecal('mat_newsbox_side_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343D';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2E343D';
    ctx2d.fillRect(24, 24, w - 48, 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH EDITION', w * 0.5, 50, w - 64);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(28, 92, w - 56, 8);
    ctx2d.fillStyle = '#3A414A';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(28, 116 + i * 26, w - 56, 12);
    }
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04 });

  const matFrontPageDecal = makeCanvasDecal('mat_newsbox_frontpage_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3EDE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(14, 14, w - 28, 42);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THE DAILY NEWS', w * 0.5, 35, w - 40);
    ctx2d.fillStyle = '#2A313B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CITY BLOOMS IN 3D!', w * 0.5, 76, w - 32);
    ctx2d.fillStyle = '#5B8FB9';
    ctx2d.fillRect(18, 94, w * 0.44, 78);
    ctx2d.fillStyle = '#3E4550';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(w * 0.52, 98 + i * 19, w * 0.40, 10);
    }
    for (let i = 0; i < 3; i++) {
      ctx2d.fillRect(18, 186 + i * 20, w - 36, 10);
    }
  }, { width: 256, height: 256, roughness: 0.84, metalness: 0.0 });

  const matMarqueeDecal = makeCanvasDecal('mat_newsbox_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E242C';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.masthead, w * 0.5, h * 0.46, w - 44);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(36, h * 0.76, w - 72, 8);
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.04,
    emissive: '#FFF4DC', emissiveIntensity: nightMode ? 0.85 : 0.0,
    dayEmissive: '#FFF4DC', dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF4DC', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_newsbox_body) matByName.mat_newsbox_body.color.set(p.body);
    if (matByName.mat_newsbox_trim) matByName.mat_newsbox_trim.color.set(p.trim);
    if (matByName.mat_newsbox_iron) matByName.mat_newsbox_iron.color.set(p.iron);
    if (matByName.mat_newsbox_chrome) matByName.mat_newsbox_chrome.color.set(p.chrome);
    if (matByName.mat_newsbox_paper) matByName.mat_newsbox_paper.color.set(p.paper);
    if (matByName.mat_newsbox_glow) {
      matByName.mat_newsbox_glow.color.set(gHex);
      setDayEmissive(matByName.mat_newsbox_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_newsbox_glow, gHex, 1.45);
    }
    if (matByName.mat_newsbox_marquee_decal) {
      setDayEmissive(matByName.mat_newsbox_marquee_decal, '#FFF4DC', 0.0);
      setNightEmissive(matByName.mat_newsbox_marquee_decal, '#FFF4DC', 0.85);
    }
  });

  // 1. Pedestal Base, Anchor Bolts & Support Column
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basePlateW, L.basePlateH, L.basePlateD, 0.012 * S, 2, smoothVal));
  const basePlate = markNamedPart(makeMesh('pedestal_base_plate', basePlateGeo, matIron));
  basePlate.position.set(0, L.basePlateH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const rBolt = 0.015 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.basePlateW * 0.5 - 0.048 * S), L.basePlateH + 0.004 * S, sz * (L.basePlateD * 0.5 - 0.048 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pedestalGeo = makeRoundedBox(L.pedestalW, L.pedestalH + 0.02 * S, L.pedestalD, 0.018 * S, 2, smoothVal, 0.92);
  const pedestal = markNamedPart(makeMesh('pedestal_column', pedestalGeo, matIron));
  pedestal.position.set(0, L.basePlateH + L.pedestalH * 0.5 - 0.005 * S, 0);
  animGroup.add(pedestal);
  pedestalGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW * 1.48, L.collarH, L.pedestalD * 1.48, 0.012 * S, 2, smoothVal));
  const collar = markNamedPart(makeMesh('pedestal_collar', collarGeo, matTrim));
  collar.position.set(0, L.basePlateH + L.pedestalH + L.collarH * 0.25, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  const rearBrace = makeStrutBetween(
    'pedestal_rear_brace',
    [0, L.basePlateH + L.pedestalH * 0.35, -L.pedestalD * 0.42],
    [0, L.cabBotY + 0.018 * S, -L.cabD * 0.38],
    [0.018 * S, 0.016 * S],
    matIron,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearBrace);

  // 2. Main Hollow Cabinet Body (+Z opening via makeRecessedPanel)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.cabBorder, L.cabRecessD, 0.016 * S, { face: '+z' });
  const cabMesh = markNamedPart(makeMesh('cabinet_body', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Side recessed ad frames + decals (+X and -X)
  const sidePanelGeoX = makeRecessedPanel(0.024 * S, L.cabH * 0.68, L.cabD * 0.66, 0.024 * S, 0.010 * S, 0.006 * S, { face: '+x' });
  const sidePanelL = makeMesh('cabinet_side_frame_l', sidePanelGeoX, matTrim);
  sidePanelL.position.set(L.cabW * 0.5 + 0.006 * S, L.cabCenterY, 0);
  animGroup.add(sidePanelL);
  sidePanelGeoX.dispose();

  const sidePanelGeoNegX = makeRecessedPanel(0.024 * S, L.cabH * 0.68, L.cabD * 0.66, 0.024 * S, 0.010 * S, 0.006 * S, { face: '-x' });
  const sidePanelR = makeMesh('cabinet_side_frame_r', sidePanelGeoNegX, matTrim);
  sidePanelR.position.set(-L.cabW * 0.5 - 0.006 * S, L.cabCenterY, 0);
  animGroup.add(sidePanelR);
  sidePanelGeoNegX.dispose();

  mountSurfaceDecal('side_poster_l', sidePanelL, matSideDecal, [L.cabD * 0.54, L.cabH * 0.54], {
    face: '+x', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('side_poster_r', sidePanelR, matSideDecal, [L.cabD * 0.54, L.cabH * 0.54], {
    face: '-x', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Back-3/4 Polish: Rear Service Access Panel, Ventilation Louvers & Padlock Latch
  const backPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.74, L.cabH * 0.72, 0.016 * S, 0.008 * S, 1, 2.8));
  const backPanel = markNamedPart(makeMesh('cabinet_rear_service_panel', backPanelGeo, matTrim));
  backPanel.position.set(0, L.cabCenterY - 0.01 * S, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.48, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`cabinet_rear_louver_${i + 1}`, louverGeo, matIron);
    louver.position.set(0, L.cabCenterY + 0.12 * S - i * 0.036 * S, -L.cabD * 0.5 - 0.016 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const rearLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.072 * S, 0.020 * S, 0.006 * S, 1, 3.0));
  const rearLatch = makeMesh('cabinet_rear_latch', rearLatchGeo, matChrome);
  rearLatch.position.set(L.cabW * 0.24, L.cabCenterY - 0.04 * S, -L.cabD * 0.5 - 0.018 * S);
  animGroup.add(rearLatch);
  rearLatchGeo.dispose();

  // 3. Interior Shelf, Stacked Newspapers, Display Front-Page & Night Showcase Strip
  const shelfW = L.innerW - 0.016 * S;
  const shelfH = 0.018 * S;
  const shelfD = L.cabRecessD - 0.036 * S;
  const shelfY = L.cabBotY + L.cabBorder + 0.026 * S;
  const shelfZ = L.cabD * 0.5 - L.cabRecessD * 0.5;

  const shelfGeo = makeRoundedBox(shelfW, shelfH, shelfD, 0.005 * S, 1, 2.8);
  const shelfMesh = markNamedPart(makeMesh('interior_spring_shelf', shelfGeo, matIron));
  shelfMesh.position.set(0, shelfY, shelfZ);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const paperW = shelfW * 0.84;
  const paperD = shelfD * 0.78;
  const paperThick = 0.024 * S;
  const paperGeo = makeRoundedBox(paperW, paperThick, paperD, 0.005 * S, 1, 2.6);
  const stackCount = 6;
  for (let i = 0; i < stackCount; i++) {
    const sheet = makeMesh(`newspaper_stack_${i + 1}`, paperGeo, matPaper);
    const jitterYaw = (rand() - 0.5) * 0.08;
    const jitterX = (rand() - 0.5) * 0.012 * S;
    sheet.position.set(jitterX, shelfY + shelfH * 0.5 + paperThick * (i + 0.5), shelfZ - 0.008 * S);
    sheet.rotation.y = jitterYaw;
    animGroup.add(sheet);
  }
  paperGeo.dispose();

  const stackTopY = shelfY + shelfH * 0.5 + stackCount * paperThick;
  const displayPaperGeo = makeRoundedBox(paperW * 0.94, L.innerH * 0.56, 0.016 * S, 0.004 * S, 1, 2.6);
  const displayPaper = markNamedPart(makeMesh('newspaper_display_copy', displayPaperGeo, matPaper));
  displayPaper.position.set(0, stackTopY + L.innerH * 0.24, shelfZ - 0.022 * S);
  displayPaper.rotation.x = -0.14;
  animGroup.add(displayPaper);
  displayPaperGeo.dispose();

  mountSurfaceDecal('newspaper_frontpage_decal', displayPaper, matFrontPageDecal, [paperW * 0.84, L.innerH * 0.48], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const stripGeo = makeRoundedBox(L.innerW * 0.76, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.8);
  const interiorLightStrip = markNamedPart(makeMesh('interior_light_strip', stripGeo, matGlow, false));
  interiorLightStrip.position.set(0, L.cabTopY - L.cabBorder - 0.012 * S, L.cabD * 0.5 - 0.045 * S);
  animGroup.add(interiorLightStrip);
  stripGeo.dispose();

  // 4. Hinged Clear-Glass Front Door (Zeroed Rest Pose + Full-Arc Clearance)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.cabCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameW, L.doorH, L.doorThick, 0.006 * S, 1, smoothVal));
  const stileL = makeMesh('door_stile_l', stileGeo, matBody);
  stileL.position.set(L.doorFrameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileL);

  const stileR = makeMesh('door_stile_r', stileGeo, matBody);
  stileR.position.set(L.doorW - L.doorFrameW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(stileR);
  stileGeo.dispose();

  const railW = L.doorW - 2 * L.doorFrameW + 0.008 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, L.doorFrameW, L.doorThick, 0.006 * S, 1, smoothVal));
  const railTop = makeMesh('door_rail_top', railGeo, matBody);
  railTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - L.doorFrameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(railTop);

  const railBot = makeMesh('door_rail_bot', railGeo, matBody);
  railBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + L.doorFrameW * 0.5, L.doorThick * 0.5);
  doorOffset.add(railBot);
  railGeo.dispose();

  const glassW = L.doorW - 2 * L.doorFrameW + 0.012 * S;
  const glassH = L.doorH - 2 * L.doorFrameW + 0.012 * S;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.008 * S, 0.002 * S, 1, 2.5);
  const doorGlass = markNamedPart(makeMesh('door_window_glass', glassGeo, matGlass, false));
  doorGlass.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOffset.add(doorGlass);
  glassGeo.dispose();

  const rHandle = 0.011 * S;
  const handleLen = L.doorH * 0.34;
  const handleX = L.doorW - L.doorFrameW * 0.5;
  const handleZ = L.doorThick + 0.036 * S;
  const handleBarGeo = new THREE.CylinderGeometry(rHandle, rHandle, handleLen, 10);
  const handleBar = markNamedPart(makeMesh('door_pull_handle', handleBarGeo, matChrome));
  handleBar.position.set(handleX, 0, handleZ);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();

  for (const [idx, hy] of [[1, handleLen * 0.42], [2, -handleLen * 0.42]]) {
    makeStrutBetween(
      `door_handle_post_${idx}`,
      [handleX, hy, L.doorThick - 0.008 * S],
      [handleX, hy, handleZ],
      rHandle * 0.85,
      matChrome,
      { embed: 0.006 * S, radialSeg: 8, parent: doorOffset }
    );
  }

  const rHinge = 0.011 * S;
  const hingeGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.062 * S, 8);
  for (const [idx, hy] of [[1, L.cabCenterY + L.doorH * 0.32], [2, L.cabCenterY - L.doorH * 0.32]]) {
    const hinge = makeMesh(`door_barrel_hinge_${idx}`, hingeGeo, matChrome);
    hinge.position.set(L.doorHingeX, hy, L.doorHingeZ);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 5. Upper Coin-Mechanism Hood, Faceplate, Lever Pivot & Rain Cap
  const hoodGeo = makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.018 * S, 2, smoothVal, 0.92);
  const hoodMesh = markNamedPart(makeMesh('coin_mechanism_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodCenterY, L.hoodCenterZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.032 * S, L.roofCapH, L.hoodD + 0.036 * S, 0.012 * S, 2, smoothVal));
  const roofCap = markNamedPart(makeMesh('hood_rain_cap', roofCapGeo, matTrim));
  roofCap.position.set(0, L.hoodTopY + L.roofCapH * 0.22, L.hoodCenterZ);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const faceplateW = L.hoodW * 0.82;
  const faceplateH = L.hoodH * 0.72;
  const faceplateZ = L.hoodCenterZ + L.hoodD * 0.5 + 0.006 * S;
  const faceplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(faceplateW, faceplateH, 0.018 * S, 0.006 * S, 1, 3.0));
  const faceplate = markNamedPart(makeMesh('coin_faceplate', faceplateGeo, matChrome));
  faceplate.position.set(0, L.hoodCenterY, faceplateZ);
  animGroup.add(faceplate);
  faceplateGeo.dispose();

  mountSurfaceDecal('coin_price_decal', faceplate, matCoinDecal, [faceplateW * 0.54, faceplateH * 0.74], {
    face: '+z', offsetUV: [-faceplateW * 0.18, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const coinSlotGeo = makeRoundedBox(0.024 * S, 0.056 * S, 0.014 * S, 0.004 * S, 1, 2.8);
  const coinSlot = makeMesh('coin_slot_bezel', coinSlotGeo, matTrim);
  coinSlot.position.set(faceplateW * 0.24, L.hoodCenterY + 0.022 * S, faceplateZ + 0.011 * S);
  animGroup.add(coinSlot);
  coinSlotGeo.dispose();

  const returnCupGeo = makeRecessedPanel(0.064 * S, 0.050 * S, 0.026 * S, 0.010 * S, 0.018 * S, 0.004 * S, { face: '+z' });
  const returnCup = markNamedPart(makeMesh('coin_return_cup', returnCupGeo, matTrim));
  returnCup.position.set(faceplateW * 0.28, L.hoodCenterY - 0.036 * S, faceplateZ + 0.010 * S);
  animGroup.add(returnCup);
  returnCupGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [faceplateW * 0.36, L.hoodCenterY + 0.022 * S, faceplateZ + 0.008 * S], {
    role: 'coin_return_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [openAmount * 0.42, 0, 0] });
  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, 0.016 * S], [0.014 * S, 0.016 * S], [0.011 * S, -0.022 * S], [-0.011 * S, -0.022 * S]],
    0.022 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const leverHandle = makeMesh('coin_return_lever', leverGeo, matChrome);
  leverHandle.position.set(0, -0.004 * S, 0.012 * S);
  leverOffset.add(leverHandle);
  leverGeo.dispose();

  const rLed = 0.014 * S;
  const statusLed = markNamedPart(makeMesh('hood_status_led', new THREE.SphereGeometry(rLed, 10, 8), matGlow, false));
  statusLed.position.set(faceplateW * 0.14, L.hoodCenterY + 0.036 * S, faceplateZ + 0.010 * S);
  animGroup.add(statusLed);

  // 6. Optional Backlit Top Marquee Header (Structure Knob)
  let topStackY = L.roofCapTopY;
  if (hasMarqueeHeader) {
    for (const [idx, px] of [[1, -L.marqueeW * 0.34], [2, L.marqueeW * 0.34]]) {
      makeStrutBetween(
        `marquee_post_${idx}`,
        [px, L.roofCapTopY - 0.012 * S, L.hoodCenterZ],
        [px, L.marqueeCenterY - L.marqueeH * 0.44, L.hoodCenterZ],
        0.016 * S,
        matChrome,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, L.marqueeD, 0.014 * S, 2, smoothVal));
    const marqueeMesh = markNamedPart(makeMesh('marquee_header_box', marqueeGeo, matTrim));
    marqueeMesh.position.set(0, L.marqueeCenterY, L.hoodCenterZ);
    animGroup.add(marqueeMesh);
    marqueeGeo.dispose();

    mountSurfaceDecal('marquee_sign_front', marqueeMesh, matMarqueeDecal, [L.marqueeW * 0.88, L.marqueeH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('marquee_sign_back', marqueeMesh, matMarqueeDecal, [L.marqueeW * 0.88, L.marqueeH * 0.78], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    topStackY = L.marqueeCenterY + L.marqueeH * 0.5;
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cabCenterY, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, stackTopY + 0.01 * S, shelfZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topStackY, L.hoodCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_newsbox_body',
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