// Asset: motor_oil_bottle_rack | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Freestanding garage & auto-retail motor oil display rack with angled gravity-feed shelves,
// sculpted multi-grade oil jugs, illuminated header marquee, side funnel caddy, and sliding service drawer.

export const meta = {
  id: 'motor_oil_bottle_rack',
  name: 'Motor Oil Bottle Rack',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'retail_display', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['garage', 'auto', 'retail', 'motor_oil', 'rack', 'display', 'workshop', 'furniture'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top crown deck center for small promotional standees or oil cans',
    interior_socket: 'Inside lower pull-out service drawer for funnels, rags, or spare oil filters',
    slot_1: 'Right-side utility hook for hanging a funnel, wrench, or rag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'racing_red',
      options: ['racing_red', 'pit_blue', 'vintage_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.68,
      max: 1.10,
      step: 0.06
    },
    shelfTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHeaderSign: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Apex Racing Red Rack',
      values: { colorway: 'racing_red', accentColor: '', rackWidth: 0.86, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 2-Tier Pit Caddy',
      values: { colorway: 'pit_blue', accentColor: '', rackWidth: 0.68, shelfTiers: 2, hasHeaderSign: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand 4-Tier Service Tower',
      values: { colorway: 'vintage_amber', accentColor: '', rackWidth: 1.10, shelfTiers: 4, hasHeaderSign: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Bay Illuminated Rack',
      values: { colorway: 'racing_red', accentColor: '#FF9E2C', rackWidth: 0.92, shelfTiers: 3, hasHeaderSign: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Top Wide Bay Rack',
      values: { colorway: 'pit_blue', accentColor: '#00E5FF', rackWidth: 0.98, shelfTiers: 3, hasHeaderSign: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'hydraulic_floor_jack',
    'rolling_mechanic_tool_chest',
    'garage_oil_drain_pan',
    'workshop_air_compressor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['racing_red', 'pit_blue', 'vintage_amber'], 'racing_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.68, 1.10, 0.86);
  const shelfTiers = clampInt(options.shelfTiers, 2, 4, 3);
  const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, shelfTiers, hasHeaderSign, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    racing_red: {
      frame: '#C93B4B', darkSteel: '#2E343E', trim: '#C4CED8', rubber: '#262A30',
      bottleA: '#F2B83B', bottleB: '#2F6FD6', bottleC: '#3A414A', bottleD: '#3B8C5A',
      cap: '#D9383A', rag: '#E34B4B', glow: '#FF9E2C', headerBg: '#1D222B'
    },
    pit_blue: {
      frame: '#2A5FA8', darkSteel: '#2A313C', trim: '#CBD5E0', rubber: '#23272D',
      bottleA: '#F2B83B', bottleB: '#D9434F', bottleC: '#444C58', bottleD: '#E8EDF2',
      cap: '#F2A922', rag: '#3B82C4', glow: '#00E5FF', headerBg: '#16243A'
    },
    vintage_amber: {
      frame: '#C97B2B', darkSteel: '#35312D', trim: '#D4A24C', rubber: '#2A2724',
      bottleA: '#C93B4B', bottleB: '#2F6F5E', bottleC: '#3B4048', bottleD: '#E8D8B8',
      cap: '#2D333B', rag: '#D4A24C', glow: '#FFB84D', headerBg: '#2B2118'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.racing_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.048;
  const plinthH = 0.24;
  const rackW = rackWidth;
  const rackD = 0.44;
  const postW = 0.048;
  const postD = 0.056;
  const shelfPitch = 0.34;
  const shelfThick = 0.028;
  const topY = footH + plinthH + shelfTiers * shelfPitch + 0.04;
  const headerH = 0.20;
  const headerGap = 0.08;
  const drawerW = rackW - postW * 2 - 0.06;
  const drawerH = plinthH - 0.075;
  const drawerD = rackD - 0.10;
  const drawerStroke = 0.26;

  const L = strictLayout({
    footH, plinthH, rackW, rackD, postW, postD,
    shelfPitch, shelfThick, topY, headerH, headerGap,
    drawerW, drawerH, drawerD, drawerStroke,
    shelfTiers, hasHeaderSign
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matDarkSteel = makeMat('mat_rack_steel', 'secondary_trim', {
    color: pal.darkSteel, roughness: 0.52, metalness: 0.44, hdrMetalness: 0.78,
    microKind: 'metal', weathering: 'subtle'
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matRag = makeMat('mat_shop_rag', 'cloth_accent', {
    color: pal.rag, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBottleA = makeMat('mat_oil_bottle_a', 'primary_surface', {
    color: pal.bottleA, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matBottleB = makeMat('mat_oil_bottle_b', 'primary_surface', {
    color: pal.bottleB, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matBottleC = makeMat('mat_oil_bottle_c', 'secondary_trim', {
    color: pal.bottleC, roughness: 0.44, metalness: 0.06, surfaceFinish: 'satin'
  });
  const matBottleD = makeMat('mat_oil_bottle_d', 'primary_surface', {
    color: pal.bottleD, roughness: 0.38, metalness: 0.04, surfaceFinish: 'satin'
  });
  const matCap = makeMat('mat_oil_cap', 'secondary_trim', {
    color: pal.cap, roughness: 0.46, metalness: 0.04
  });
  const matGlow = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.racing_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.darkSteel);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.trim);
    if (matByName.mat_shop_rag) matByName.mat_shop_rag.color.set(p.rag);
    if (matByName.mat_oil_bottle_a) matByName.mat_oil_bottle_a.color.set(p.bottleA);
    if (matByName.mat_oil_bottle_b) matByName.mat_oil_bottle_b.color.set(p.bottleB);
    if (matByName.mat_oil_bottle_c) matByName.mat_oil_bottle_c.color.set(p.bottleC);
    if (matByName.mat_oil_bottle_d) matByName.mat_oil_bottle_d.color.set(p.bottleD);
    if (matByName.mat_oil_cap) matByName.mat_oil_cap.color.set(p.cap);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led, gHex, 0.18);
      setNightEmissive(matByName.mat_rack_led, gHex, 1.45);
    }
  });

  // 1. Leveling Feet & Plinth Base Cavity
  const rFootPad = 0.032;
  const footPadGeo = makeLatheProfile([
    [0, 0], [rFootPad, 0], [rFootPad * 0.96, 0.022], [0.018, 0.028], [0, 0.028]
  ], 12);
  const footStemGeo = makeLatheProfile([
    [0, 0.024], [0.014, 0.024], [0.016, L.footH + 0.012], [0, L.footH + 0.012]
  ], 10);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.rackW * 0.5 - 0.065);
      const fz = sz * (L.rackD * 0.5 - 0.065);
      const pad = makeMesh(`rack_foot_pad_${tag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      const stem = makeMesh(`rack_foot_stem_${tag}`, footStemGeo, matChrome);
      stem.position.set(fx, 0, fz);
      animGroup.add(pad, stem);
    }
  }
  footPadGeo.dispose();
  footStemGeo.dispose();

  const plinthGeo = makeRecessedPanel(L.rackW, L.plinthH, L.rackD, 0.044, L.rackD * 0.82, 0.012, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('rack_plinth_base', plinthGeo, matDarkSteel));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTopTrim = makeMesh(
    'rack_plinth_top_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.016, 0.024, L.rackD + 0.016, 0.008, 2, smooth)),
    matFrame
  );
  plinthTopTrim.position.set(0, L.footH + L.plinthH + 0.008, 0);
  animGroup.add(plinthTopTrim);

  // 2. Pull-Out Lower Service Drawer (prismatic_slide)
  const drawerCenterY = L.footH + L.plinthH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_service_pivot', animGroup, [0, drawerCenterY, L.rackD * 0.5 - 0.02], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_service_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018, L.drawerH * 0.78, 0.005, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('rack_service_drawer', drawerBoxGeo, matDarkSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5 - 0.006);
  drawerBoxGeo.dispose();

  const drawerFront = makeMesh(
    'rack_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018, L.drawerH + 0.012, 0.022, 0.007, 2, smooth)),
    matFrame
  );
  drawerFront.position.set(0, 0, 0.008);

  const drawerHandle = makeMesh(
    'rack_drawer_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(Math.min(0.24, L.drawerW * 0.42), 0.022, 0.026, 0.007, 1, 2.6)),
    matChrome
  );
  drawerHandle.position.set(0, 0.012, 0.026);
  drawerOff.add(drawerBox, drawerFront, drawerHandle);

  // Interior service drawer contents: shop rag + spare spin-on oil filter
  const ragMesh = makeMesh(
    'drawer_shop_rag',
    makeSmoothBlob(0.055, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 1.45, scaleY: 0.48, scaleZ: 1.15, seed: 11 }),
    matRag
  );
  ragMesh.position.set(-L.drawerW * 0.24, -L.drawerH * 0.22, -L.drawerD * 0.48);
  const rFilter = 0.038;
  const filterGeo = makeLatheProfile([
    [0, 0], [rFilter, 0], [rFilter, 0.088], [rFilter * 0.92, 0.096], [rFilter * 0.85, 0.098], [0, 0.098]
  ], 14);
  const filterMesh = makeMesh('drawer_spare_filter', filterGeo, matBottleB);
  filterMesh.rotation.z = Math.PI * 0.5;
  filterMesh.position.set(L.drawerW * 0.24, -L.drawerH * 0.20, -L.drawerD * 0.44);
  drawerOff.add(ragMesh, filterMesh);
  filterGeo.dispose();

  // 3. Side Upright Columns, Crown Bar & Detailed Rear Backboard
  const colH = L.topY - (L.footH + L.plinthH);
  const colY = L.footH + L.plinthH + colH * 0.5;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, colH, L.postD, 0.010, 2, smooth));
  const boltGeo = new THREE.SphereGeometry(0.009, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.rackW * 0.5 - L.postW * 0.5);
    const col = markNamedPart(makeMesh(`rack_upright_${tag}`, colGeo, matFrame));
    col.position.set(px, colY, -0.02);
    animGroup.add(col);

    for (let bi = 0; bi < 3; bi++) {
      const bolt = makeMesh(`rack_bolt_${tag}_${bi + 1}`, boltGeo, matChrome);
      bolt.position.set(px + sx * (L.postW * 0.5 + 0.002), L.footH + L.plinthH + 0.14 + bi * (colH * 0.36), -0.02);
      animGroup.add(bolt);
    }
  }
  colGeo.dispose();
  boltGeo.dispose();

  const crownBar = markNamedPart(makeMesh(
    'rack_crown_bar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024, 0.046, L.postD + 0.024, 0.010, 2, smooth)),
    matDarkSteel
  ));
  crownBar.position.set(0, L.topY + 0.018, -0.02);
  animGroup.add(crownBar);

  // Rear perforated service backboard & offset X-brace (rich BACK 3/4 view)
  const backPanelW = L.rackW - L.postW * 1.4;
  const backPanelH = colH - 0.04;
  const backPanelZ = -L.rackD * 0.5 + 0.026;
  const backPanel = markNamedPart(makeMesh(
    'rack_back_panel',
    makeRecessedPanel(backPanelW, backPanelH, 0.024, 0.032, 0.010, 0.005, { upAxis: '-z' }),
    matDarkSteel
  ));
  backPanel.position.set(0, colY, backPanelZ);
  animGroup.add(backPanel);

  // Rear louvers & offset cross-bracing
  const louverCount = Math.max(4, L.shelfTiers * 2);
  const louverGeo = makeRoundedBox(backPanelW * 0.72, 0.016, 0.012, 0.004, 1, 2.6);
  for (let li = 0; li < louverCount; li++) {
    const ly = L.footH + L.plinthH + 0.14 + (li / (louverCount - 1)) * (backPanelH - 0.24);
    const louver = makeMesh(`rack_rear_louver_${li + 1}`, louverGeo, matFrame);
    louver.position.set(0, ly, backPanelZ - 0.012);
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const bxSpan = L.rackW * 0.5 - L.postW * 0.55;
  const byBot = L.footH + L.plinthH + 0.06;
  const byTop = L.topY - 0.04;
  makeStrutBetween('rack_rear_brace_a', [-bxSpan, byBot, backPanelZ - 0.024], [bxSpan, byTop, backPanelZ - 0.024], 0.009, matChrome, { parent: animGroup, embed: 0.012 });
  makeStrutBetween('rack_rear_brace_b', [bxSpan, byBot, backPanelZ - 0.038], [-bxSpan, byTop, backPanelZ - 0.038], 0.009, matChrome, { parent: animGroup, embed: 0.012 });

  // Rear spec plate decal
  const matRearSpecDecal = makeCanvasDecal('mat_rack_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX LOAD 120 KG', w * 0.5, h * 0.44, w - 36);
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SAE LUBRICANT BAY · SERIES IV', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('rack_rear_spec_plate', plinthMesh, matRearSpecDecal, [0.34, 0.14], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  // 4. Sculpted Motor Oil Bottle Geometries (1L Bottle & 4L Heavy Jug)
  const bottle1LBodyGeo = makeBeveledExtrude([
    [-0.048, 0.0], [0.048, 0.0],
    [0.050, 0.145], [0.042, 0.178],
    [0.030, 0.198], [0.010, 0.198],
    [-0.004, 0.172], [-0.044, 0.162],
    [-0.050, 0.142]
  ], 0.058, 0.010, { axis: 'z', cornerRadius: 0.012, bevelSegments: 2 });

  const rCap1L = 0.014;
  const bottle1LCapGeo = makeLatheProfile([
    [0, 0], [rCap1L * 0.85, 0], [rCap1L * 0.85, 0.012],
    [rCap1L, 0.014], [rCap1L, 0.032], [rCap1L * 0.86, 0.036], [0, 0.036]
  ], 10);

  const bottle4LBodyGeo = makeBeveledExtrude([
    [-0.078, 0.0], [0.078, 0.0],
    [0.080, 0.185], [0.068, 0.228],
    [0.046, 0.246], [0.018, 0.246],
    [0.002, 0.214], [-0.064, 0.205],
    [-0.080, 0.175]
  ], 0.078, 0.012, { axis: 'z', cornerRadius: 0.014, bevelSegments: 2 });

  const jugHandleGeo = makeTaperedTube([
    [-0.068, 0.182, 0], [-0.098, 0.168, 0], [-0.100, 0.105, 0], [-0.072, 0.088, 0]
  ], [0.011, 0.012, 0.012, 0.011], 10, 8);

  const rCap4L = 0.018;
  const bottle4LCapGeo = makeLatheProfile([
    [0, 0], [rCap4L * 0.85, 0], [rCap4L * 0.85, 0.014],
    [rCap4L, 0.016], [rCap4L, 0.038], [rCap4L * 0.86, 0.042], [0, 0.042]
  ], 10);

  // Reusable bottle label decals by oil grade
  const GRADES = [
    { label: '5W-30', sub: 'FULL SYNTH', bg: '#1D222B', band: '#F2B83B', text: '#FFFFFF', mat: matBottleA },
    { label: '0W-20', sub: 'ECO TURBO',  bg: '#162A44', band: '#00E5FF', text: '#FFFFFF', mat: matBottleB },
    { label: '10W-40', sub: 'HIGH MILE', bg: '#2B1E1E', band: '#FF5252', text: '#FFFFFF', mat: matBottleC },
    { label: '5W-40', sub: 'EURO SPEC',  bg: '#183324', band: '#4ADE80', text: '#FFFFFF', mat: matBottleD }
  ];

  const gradeLabelMats = GRADES.map((g, gi) => makeCanvasDecal(`mat_oil_label_${gi}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = g.bg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = g.band;
    ctx2d.fillRect(0, 0, w, h * 0.24);
    ctx2d.fillRect(0, h * 0.82, w, h * 0.18);
    ctx2d.fillStyle = g.text;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText(g.label, w * 0.5, h * 0.56, w - 20);
    ctx2d.fillStyle = g.band;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText(g.sub, w * 0.5, h * 0.76, w - 20);
  }, { width: 160, height: 192, roughness: 0.26, metalness: 0.06 }));

  // 5. Multi-Tier Shelves, Guardrails, Price Strips & Bottles
  const innerSpanW = L.rackW - L.postW * 2 - 0.012;
  const shelfDepth = L.rackD - 0.04;
  const shelfDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.shelfThick, shelfDepth, 0.008, 2, smooth));
  const shelfLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW + 0.016, 0.038, 0.014, 0.004, 1, 2.6));
  const ledStripGeo = makeRoundedBox(innerSpanW - 0.08, 0.010, 0.014, 0.003, 1, 2.4);

  for (let ti = 0; ti < L.shelfTiers; ti++) {
    const shelfY = L.footH + L.plinthH + (ti + 1) * L.shelfPitch - 0.04;
    const deck = markNamedPart(makeMesh(`rack_shelf_${ti + 1}`, shelfDeckGeo, matDarkSteel));
    deck.position.set(0, shelfY, 0.01);
    animGroup.add(deck);

    // Side mounting gussets connecting shelf cleanly to uprights
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `rack_shelf_gusset_${ti + 1}_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rackW * 0.5 - L.postW * 0.65), shelfY - 0.06, -0.02],
        [sx * (L.rackW * 0.5 - L.postW * 0.65), shelfY - 0.005, L.rackD * 0.36],
        0.009, matFrame, { parent: animGroup, embed: 0.010 }
      );
    }

    // Front viscosity price strip lip
    const lip = makeMesh(`rack_shelf_lip_${ti + 1}`, shelfLipGeo, matFrame);
    lip.position.set(0, shelfY + 0.006, shelfDepth * 0.5 + 0.016);
    animGroup.add(lip);

    const gInfo = GRADES[ti % GRADES.length];
    const matStripDecal = makeCanvasDecal(`mat_shelf_strip_${ti + 1}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181D25';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = gInfo.band;
      ctx2d.fillRect(0, 0, 26, h);
      ctx2d.fillRect(w - 26, 0, 26, h);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(`SAE ${gInfo.label} · ${gInfo.sub}`, w * 0.5, h * 0.68, w - 72);
    }, { width: 320, height: 48, roughness: 0.34, metalness: 0.05 });
    mountSurfaceDecal(`rack_shelf_tag_${ti + 1}`, lip, matStripDecal, [innerSpanW * 0.72, 0.028], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Chrome front bottle retainer rail + end posts
    const railY = shelfY + 0.068;
    const railZ = shelfDepth * 0.5 + 0.012;
    makeStrutBetween(
      `rack_guardrail_${ti + 1}`,
      [-innerSpanW * 0.48, railY, railZ],
      [innerSpanW * 0.48, railY, railZ],
      0.007, matChrome, { parent: animGroup, embed: 0.008 }
    );
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `rack_guardpost_${ti + 1}_${sx > 0 ? 'l' : 'r'}`,
        [sx * innerSpanW * 0.48, shelfY + 0.008, railZ],
        [sx * innerSpanW * 0.48, railY, railZ],
        0.007, matChrome, { parent: animGroup, embed: 0.008 }
      );
    }

    // Under-shelf accent LED strip (localized night glow)
    const led = makeMesh(`rack_shelf_led_${ti + 1}`, ledStripGeo, matGlow, false);
    led.position.set(0, shelfY - L.shelfThick * 0.5 - 0.004, shelfDepth * 0.32);
    animGroup.add(led);

    // Populate shelf with motor oil bottles (bottom tier = 4L heavy jugs; upper tiers = 1L bottles in front + staggered back row)
    const deckTopY = shelfY + L.shelfThick * 0.5 - 0.002;
    const isJugTier = ti === 0;
    if (isJugTier) {
      const jugCount = Math.max(3, Math.floor((innerSpanW - 0.06) / 0.215));
      const spanX = (jugCount - 1) * 0.205;
      for (let ji = 0; ji < jugCount; ji++) {
        const jx = -spanX * 0.5 + ji * 0.205;
        const jz = 0.045 + (rand() - 0.5) * 0.018;
        const gIdx = (ti + ji) % GRADES.length;
        const jugMat = GRADES[gIdx].mat;
        const jugGroup = new THREE.Group();
        jugGroup.position.set(jx, deckTopY, jz);
        jugGroup.rotation.y = (rand() - 0.5) * 0.10;

        const jugBody = makeMesh(`oil_jug_t${ti + 1}_${ji + 1}`, bottle4LBodyGeo, jugMat);
        const jugHandle = makeMesh(`oil_jug_handle_t${ti + 1}_${ji + 1}`, jugHandleGeo, jugMat);
        const jugCap = makeMesh(`oil_jug_cap_t${ti + 1}_${ji + 1}`, bottle4LCapGeo, matCap);
        jugCap.position.set(0.032, 0.240, 0);
        jugGroup.add(jugBody, jugHandle, jugCap);
        animGroup.add(jugGroup);

        mountSurfaceDecal(`oil_jug_label_t${ti + 1}_${ji + 1}`, jugBody, gradeLabelMats[gIdx], [0.105, 0.125], {
          face: '+z', offsetUV: [0.005, -0.018], surfaceOffset: 0.0045, parent: jugGroup
        });
      }
    } else {
      const bCount = Math.max(4, Math.floor((innerSpanW - 0.04) / 0.132));
      const spacing = Math.min(0.145, (innerSpanW - 0.08) / Math.max(1, bCount - 1));
      const spanX = (bCount - 1) * spacing;
      for (let bi = 0; bi < bCount; bi++) {
        const bx = -spanX * 0.5 + bi * spacing;
        const isPulledHero = ti === 1 && bi === Math.floor(bCount * 0.5);
        const bz = isPulledHero ? 0.105 : 0.075 + (rand() - 0.5) * 0.014;
        const gIdx = (ti + Math.floor(bi / 2)) % GRADES.length;
        const bMat = GRADES[gIdx].mat;

        const bGroup = new THREE.Group();
        bGroup.position.set(bx, deckTopY, bz);
        bGroup.rotation.y = isPulledHero ? 0.14 : (rand() - 0.5) * 0.10;

        const bBody = makeMesh(`oil_bottle_f_t${ti + 1}_${bi + 1}`, bottle1LBodyGeo, bMat);
        const bCap = makeMesh(`oil_cap_f_t${ti + 1}_${bi + 1}`, bottle1LCapGeo, matCap);
        bCap.position.set(0.020, 0.194, 0);
        bGroup.add(bBody, bCap);
        animGroup.add(bGroup);

        mountSurfaceDecal(`oil_label_f_t${ti + 1}_${bi + 1}`, bBody, gradeLabelMats[gIdx], [0.068, 0.086], {
          face: '+z', offsetUV: [0.0, -0.012], surfaceOffset: 0.0045, parent: bGroup
        });

        // Second row behind for full retail stock depth
        const backBody = makeMesh(`oil_bottle_b_t${ti + 1}_${bi + 1}`, bottle1LBodyGeo, bMat);
        backBody.position.set(bx + (rand() - 0.5) * 0.008, deckTopY, -0.055);
        backBody.rotation.y = (rand() - 0.5) * 0.08;
        const backCap = makeMesh(`oil_cap_b_t${ti + 1}_${bi + 1}`, bottle1LCapGeo, matCap);
        backCap.position.set(backBody.position.x + 0.020, deckTopY + 0.194, -0.055);
        animGroup.add(backBody, backCap);
      }
    }
  }
  shelfDeckGeo.dispose();
  shelfLipGeo.dispose();
  ledStripGeo.dispose();
  bottle1LBodyGeo.dispose();
  bottle1LCapGeo.dispose();
  bottle4LBodyGeo.dispose();
  jugHandleGeo.dispose();
  bottle4LCapGeo.dispose();

  // 6. Optional Illuminated Header Sign & Asymmetric Side Funnel Caddy
  if (L.hasHeaderSign) {
    const signCenterY = L.topY + L.headerGap + L.headerH * 0.5;
    for (const sx of [-1, 1]) {
      const rx = sx * (L.rackW * 0.36);
      makeStrutBetween(
        `rack_header_riser_${sx > 0 ? 'l' : 'r'}`,
        [rx, L.topY + 0.015, -0.02],
        [rx, L.topY + L.headerGap + 0.015, -0.02],
        0.014, matChrome, { parent: animGroup, embed: 0.012 }
      );
    }

    const headerBox = markNamedPart(makeMesh(
      'rack_header_marquee',
      makeRecessedPanel(L.rackW + 0.04, L.headerH, 0.068, 0.018, 0.014, 0.008, { upAxis: '+z' }),
      matFrame
    ));
    headerBox.position.set(0, signCenterY, -0.02);
    animGroup.add(headerBox);

    // Top accent glow trim bar on header
    const headerLed = makeMesh(
      'rack_header_led_bar',
      makeRoundedBox(L.rackW - 0.04, 0.014, 0.016, 0.004, 1, 2.4),
      matGlow, false
    );
    headerLed.position.set(0, signCenterY + L.headerH * 0.5 + 0.004, 0.004);
    animGroup.add(headerLed);

    const matHeaderDecal = makeCanvasDecal('mat_rack_header_banner', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.headerBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.frame;
      ctx2d.fillRect(0, 0, w, 14);
      ctx2d.fillRect(0, h - 14, w, 14);
      // Stylized oil drop emblem on left
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.beginPath();
      ctx2d.moveTo(64, 34);
      ctx2d.bezierCurveTo(96, 86, 94, 134, 64, 134);
      ctx2d.bezierCurveTo(34, 134, 32, 86, 64, 34);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('APEX MOTOR OIL', 114, 96, w - 134);
      ctx2d.fillStyle = '#F2B83B';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText('FULL SYNTHETIC · SAE CERTIFIED', 116, 138, w - 136);
    }, {
      width: 512, height: 168, roughness: 0.24, metalness: 0.04,
      transparent: false,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
      nightEmissive: '#FFE8B8', nightEmissiveIntensity: 0.72
    });
    mountSurfaceDecal('rack_header_sign_face', headerBox, matHeaderDecal, [L.rackW - 0.015, L.headerH - 0.04], {
      face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.0045, parent: animGroup
    });

    // Asymmetric side pouring-funnel caddy on right upright (-X)
    const hookX = -(L.rackW * 0.5 + 0.004);
    const hookY = L.footH + L.plinthH + L.shelfPitch * 1.35;
    makeStrutBetween('rack_funnel_arm', [hookX + 0.015, hookY, -0.02], [hookX - 0.065, hookY, -0.02], 0.008, matChrome, { parent: animGroup, embed: 0.010 });
    const funnelRing = makeMesh('rack_funnel_ring', new THREE.TorusGeometry(0.044, 0.007, 8, 16), matChrome);
    funnelRing.rotation.x = Math.PI * 0.5;
    funnelRing.position.set(hookX - 0.068, hookY, -0.02);
    animGroup.add(funnelRing);

    const rFunnelTop = 0.056;
    const funnelGeo = makeLatheProfile([
      [0, -0.105], [0.010, -0.105], [0.014, -0.025],
      [rFunnelTop, 0.055], [rFunnelTop * 0.88, 0.058],
      [0.009, -0.022], [0.006, -0.100], [0, -0.100]
    ], 14);
    const funnelMesh = markNamedPart(makeMesh('rack_oil_funnel', funnelGeo, matCap));
    funnelMesh.position.set(hookX - 0.068, hookY + 0.008, -0.02);
    animGroup.add(funnelMesh);
    funnelGeo.dispose();
  }

  // 7. Standard Sockets & Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.topY + 0.042, -0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.02, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_1', animGroup, [-(L.rackW * 0.5 + 0.072), L.footH + L.plinthH + L.shelfPitch * 1.35, -0.02], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_main',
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