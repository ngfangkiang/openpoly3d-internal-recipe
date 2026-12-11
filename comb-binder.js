// Asset: comb_binder | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Desktop plastic comb binding machine with articulated U-bar punch lever,
// 11-tooth steel comb spreader rack, slide-out chad waste drawer, and optional bound document.

export const meta = {
  id: 'comb_binder',
  name: 'Desktop Comb Binder',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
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
  affordances: ['office_equipment', 'hinged_lever', 'openable_drawer', 'customizable_colorway'],
  sceneTags: ['office', 'binder', 'stationery', 'desktop', 'machine', 'school', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Front paper deck alignment bed for sheets or bound booklets',
    interior_socket: 'Inside slide-out paper chad waste drawer',
    slot_1: 'Horizontal punch throat slot along the rear die housing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_graphite',
      options: ['studio_graphite', 'ivory_classic', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasDocumentStack: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Studio Graphite Binder',
      values: { colorway: 'studio_graphite', accentColor: '', widthSpan: 0.44, hasDocumentStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Binder',
      values: { colorway: 'ivory_classic', accentColor: '', widthSpan: 0.36, hasDocumentStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy-Duty Cobalt Pro',
      values: { colorway: 'cobalt_pro', accentColor: '', widthSpan: 0.54, hasDocumentStack: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Late Office Punch',
      values: { colorway: 'studio_graphite', accentColor: '#00E5FF', widthSpan: 0.46, hasDocumentStack: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Unloaded Deck',
      values: { colorway: 'ivory_classic', accentColor: '#FF9E2C', widthSpan: 0.50, hasDocumentStack: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'desktop_paper_shredder',
    'heavy_duty_stapler',
    'office_laminator',
    'stackable_document_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_graphite', 'ivory_classic', 'cobalt_pro'], 'studio_graphite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.36, 0.54, 0.44);
  const hasDocumentStack = options.hasDocumentStack !== undefined ? Boolean(options.hasDocumentStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasDocumentStack, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    studio_graphite: { body: '#464E59', trim: '#2B313A', steel: '#C4CFD9', rubber: '#22262C', comb: '#2F6FD6', cover: '#D9E4F0', led: '#00E5FF' },
    ivory_classic:   { body: '#E6E0D4', trim: '#59616E', steel: '#BCC7D2', rubber: '#333840', comb: '#C93B4B', cover: '#3B8C5A', led: '#3FB950' },
    cobalt_pro:      { body: '#2F5FA8', trim: '#222934', steel: '#CED8E2', rubber: '#1E2228', comb: '#E69F2C', cover: '#F4F7FA', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_graphite;
  const ledHex = resolveHex(accentColor, pal.led);

  const bodyW = widthSpan * S;
  const bodyD = 0.30 * S;
  const footH = 0.014 * S;
  const baseH = 0.082 * S;
  const deckY = footH + baseH;
  const housingW = bodyW - 0.018 * S;
  const housingH = 0.092 * S;
  const housingD = bodyD * 0.48;
  const housingZ = -bodyD * 0.5 + housingD * 0.5 + 0.008 * S;
  const housingTopY = deckY + housingH;
  const trayW = bodyW - 0.068 * S;
  const trayH = 0.036 * S;
  const trayD = bodyD * 0.52;
  const trayStroke = 0.14 * S;
  const leverPivotY = deckY + housingH * 0.52;
  const leverPivotZ = housingZ;
  const leverArmX = bodyW * 0.5 + 0.020 * S;
  const leverArmLen = 0.235 * S;
  const combCount = 11;
  const combSpanW = housingW * 0.80;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseH, deckY,
    housingW, housingH, housingD, housingZ, housingTopY,
    trayW, trayH, trayD, trayStroke,
    leverPivotY, leverPivotZ, leverArmX, leverArmLen,
    combCount, combSpanW,
    rFoot: 0.020 * S,
    rHub: 0.024 * S,
    rGrip: 0.017 * S,
    rDial: 0.018 * S,
    rRing: 0.011 * S
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matBody = makeMat('mat_binder_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_binder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.36, hdrMetalness: 0.72
  });
  const matSteel = makeMat('mat_binder_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_binder_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matComb = makeMat('mat_binder_comb', 'cloth_accent', {
    color: pal.comb, roughness: 0.20, metalness: 0.04
  });
  const matPaper = makeMat('mat_binder_paper', 'cloth_accent', {
    color: '#F7F4EC', roughness: 0.84, metalness: 0.0
  });
  const matCover = makeMat('mat_binder_cover', 'primary_surface', {
    color: pal.cover, roughness: 0.52, metalness: 0.02
  });
  const matLed = makeMat('mat_binder_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_graphite;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_binder_body) matByName.mat_binder_body.color.set(p.body);
    if (matByName.mat_binder_trim) matByName.mat_binder_trim.color.set(p.trim);
    if (matByName.mat_binder_steel) matByName.mat_binder_steel.color.set(p.steel);
    if (matByName.mat_binder_rubber) matByName.mat_binder_rubber.color.set(p.rubber);
    if (matByName.mat_binder_comb) matByName.mat_binder_comb.color.set(p.comb);
    if (matByName.mat_binder_cover) matByName.mat_binder_cover.color.set(p.cover);
    if (matByName.mat_binder_led) {
      matByName.mat_binder_led.color.set(gHex);
      setDayEmissive(matByName.mat_binder_led, gHex, 0.28);
      setNightEmissive(matByName.mat_binder_led, gHex, 1.55);
    }
  });

  // --- Primary Base Chassis with Recessed +Z Waste Tray Bay ---
  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, 0.016 * S, L.trayD + 0.012 * S, 0.010 * S, { upAxis: '+z' });
  const baseMesh = markNamedPart(makeMesh('binder_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Four Rubber Anti-Slip Feet
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.45], [L.rFoot * 0.85, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`binder_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.042 * S), 0, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Front Deck Alignment Ruler Decal (+Y Top Surface)
  const matDeckDecal = makeCanvasDecal('mat_binder_deck_ruler', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA8B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('A4  |  LTR  |  COMB GUIDE', w * 0.5, 48, w - 40);
    for (let i = 0; i <= 24; i++) {
      const x = 32 + (w - 64) * (i / 24);
      const tickH = i % 4 === 0 ? 34 : 18;
      ctx2d.fillStyle = i % 4 === 0 ? '#00E5FF' : '#B8C4D0';
      ctx2d.fillRect(x - 2, h - 16 - tickH, 4, tickH);
    }
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.15 });
  mountSurfaceDecal('binder_deck_ruler_decal', baseMesh, matDeckDecal, [L.bodyW * 0.84, L.bodyD * 0.28], {
    face: '+y',
    offsetUV: [0, -L.bodyD * 0.24],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Adjustable Paper Edge Guide Rail & Stop Tab
  const guideRail = markNamedPart(makeMesh('binder_edge_guide_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.84, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.6)), matTrim));
  guideRail.position.set(0, L.deckY + 0.004 * S, L.bodyD * 0.42);
  const edgeStop = makeMesh('binder_edge_stop_tab', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.048 * S, 0.004 * S, 2, 2.5)), matSteel);
  edgeStop.position.set(L.bodyW * 0.34, L.deckY + 0.012 * S, L.bodyD * 0.34);
  animGroup.add(guideRail, edgeStop);

  // --- Rear Punch Die Housing & Top Cap Bezel ---
  const housingGeo = makeRoundedBox(L.housingW, L.housingH + 0.012 * S, L.housingD, 0.014 * S, 2, smooth, 0.96);
  const housingMesh = markNamedPart(makeMesh('binder_punch_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.deckY + L.housingH * 0.5 - 0.006 * S, L.housingZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.92, 0.016 * S, L.housingD * 0.86, 0.006 * S, 2, 2.5));
  const topCapMesh = markNamedPart(makeMesh('binder_top_cap', topCapGeo, matTrim));
  topCapMesh.position.set(0, L.housingTopY + 0.006 * S, L.housingZ);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  // Top Housing Comb Size Legend Decal
  const matLegendDecal = makeCanvasDecal('mat_binder_size_legend', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6B7788';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F0F4F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('6mm  10mm  16mm  22mm  32mm', 24, 44, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 66, w - 48, 12);
  }, { width: 512, height: 112, roughness: 0.28, metalness: 0.12 });
  mountSurfaceDecal('binder_top_legend_decal', topCapMesh, matLegendDecal, [L.housingW * 0.72, L.housingD * 0.44], {
    face: '+y',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // Recessed Front Punch Throat Slot on Housing (+Z face)
  const throatW = L.combSpanW + 0.028 * S;
  const throatH = 0.028 * S;
  const throatMesh = markNamedPart(makeMesh('binder_punch_throat', makeRecessedPanel(throatW, throatH, 0.026 * S, 0.006 * S, 0.018 * S, 0.004 * S, { upAxis: '+z' }), matTrim));
  throatMesh.position.set(0, L.deckY + 0.022 * S, L.housingZ + L.housingD * 0.5 + 0.006 * S);
  animGroup.add(throatMesh);

  // --- Signature Chrome Comb-Spreader Bar & 11 Curved Steel Fingers ---
  const combBarY = L.housingTopY - 0.010 * S;
  const combBarZ = L.housingZ + L.housingD * 0.5 + 0.006 * S;
  const combBar = markNamedPart(makeMesh('binder_comb_rail', bakeConvexEdgeHighlight(makeRoundedBox(L.combSpanW + 0.024 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matSteel));
  combBar.position.set(0, combBarY, combBarZ);
  animGroup.add(combBar);

  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.008 * S, -0.004 * S],
      [0.014 * S, -0.004 * S],
      [0.028 * S, 0.014 * S],
      [0.022 * S, 0.030 * S],
      [0.008 * S, 0.026 * S],
      [0.012 * S, 0.014 * S],
      [-0.006 * S, 0.008 * S]
    ],
    0.007 * S, 0.0015 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < L.combCount; i++) {
    const u = L.combCount > 1 ? (i / (L.combCount - 1)) - 0.5 : 0;
    const hx = u * L.combSpanW;
    const hook = makeMesh(`binder_comb_tooth_${i + 1}`, hookGeo, matSteel);
    hook.position.set(hx, combBarY + 0.004 * S, combBarZ + 0.002 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  // Left-Side Margin Depth Selector Dial (+X side) & Status LED
  const dialGeo = makeLatheProfile([
    [0, 0], [L.rDial, 0], [L.rDial, 0.014 * S], [L.rDial * 0.78, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const marginDial = markNamedPart(makeMesh('binder_margin_dial', dialGeo, matTrim));
  marginDial.rotation.z = -Math.PI * 0.5;
  marginDial.position.set(L.housingW * 0.5 - 0.004 * S, L.deckY + 0.032 * S, L.housingZ + L.housingD * 0.28);
  animGroup.add(marginDial);
  dialGeo.dispose();

  const ledBezel = makeMesh('binder_led_bezel', makeRoundedBox(0.024 * S, 0.014 * S, 0.012 * S, 0.003 * S, 1, 2.6), matTrim);
  ledBezel.position.set(L.housingW * 0.40, L.housingTopY - 0.014 * S, L.housingZ + L.housingD * 0.5 + 0.004 * S);
  const ledCore = markNamedPart(makeMesh('binder_status_led', makeRoundedBox(0.014 * S, 0.007 * S, 0.006 * S, 0.002 * S, 1, 2.5), matLed, false));
  ledCore.position.set(L.housingW * 0.40, L.housingTopY - 0.014 * S, L.housingZ + L.housingD * 0.5 + 0.010 * S);
  animGroup.add(ledBezel, ledCore);

  // --- Rear (-Z) Service Panel, Louvers & Spec Badge (Back 3/4 Polish) ---
  const rearPanel = markNamedPart(makeMesh('binder_rear_service_panel', makeRecessedPanel(L.housingW * 0.78, L.housingH * 0.68, 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matTrim));
  rearPanel.position.set(0, L.deckY + L.housingH * 0.50, L.housingZ - L.housingD * 0.5 - 0.003 * S);
  animGroup.add(rearPanel);

  const louverGeo = makeRoundedBox(L.housingW * 0.34, 0.006 * S, 0.010 * S, 0.002 * S, 1, 2.6);
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`binder_rear_louver_${lv + 1}`, louverGeo, matBody);
    louver.position.set(-L.housingW * 0.16, L.deckY + L.housingH * (0.36 + lv * 0.14), L.housingZ - L.housingD * 0.5 - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_binder_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D6DCE4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OP3D-CB21 PRO', w * 0.5, 42, w - 24);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('MAX 20 SHEETS', w * 0.5, 76, w - 24);
  }, { width: 256, height: 104, roughness: 0.35, metalness: 0.20 });
  mountSurfaceDecal('binder_rear_spec_decal', rearPanel, matRearSpec, [L.housingW * 0.28, L.housingH * 0.34], {
    face: '-z',
    offsetUV: [-L.housingW * 0.18, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // --- Articulated Joint 1: Slide-Out Paper Chad Waste Drawer (prismatic_slide) ---
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_waste_pivot', animGroup, [0, L.footH + L.baseH * 0.46, L.bodyD * 0.5 - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount * 0.85
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_waste_offset', { pos: [0, 0, openAmount * 0.85 * L.trayStroke] });

  const trayBox = markNamedPart(makeMesh('binder_waste_tray_box', makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.010 * S, L.trayH * 0.72, 0.004 * S, { upAxis: '+y' }), matTrim));
  trayBox.position.set(0, 0, -L.trayD * 0.5);
  const trayFront = makeMesh('binder_waste_tray_front', bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012 * S, L.trayH + 0.008 * S, 0.016 * S, 0.005 * S, 2, 2.5)), matBody);
  trayFront.position.set(0, 0, 0.004 * S);
  const trayPull = makeMesh('binder_waste_tray_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6)), matSteel);
  trayPull.position.set(0, 0, 0.016 * S);
  const chadBed = makeMesh('binder_waste_chad_bed', makeRoundedBox(L.trayW - 0.028 * S, 0.008 * S, L.trayD - 0.028 * S, 0.003 * S, 1, 2.6), matPaper);
  chadBed.position.set(0, -L.trayH * 0.18, -L.trayD * 0.5);
  drawerOff.add(trayBox, trayFront, trayPull, chadBed);

  // --- Articulated Joint 2: Full-Width U-Bar Punch Lever (rigid_pivot around X) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverPivotY, L.leverPivotZ], {
    role: 'punch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-10, 78] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 1.25, 0, 0] });

  const hubGeo = makeLatheProfile([
    [0, 0], [L.rHub, 0], [L.rHub, 0.024 * S], [L.rHub * 0.72, 0.030 * S], [0, 0.030 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 1.15, 0], [L.rGrip * 1.15, 0.016 * S], [0, 0.016 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const hub = makeMesh(`binder_lever_hub_${tag}`, hubGeo, matTrim);
    hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hub.position.set(sgn * (L.housingW * 0.5 - 0.006 * S), 0, 0);
    leverOff.add(hub);

    makeStrutBetween(
      `binder_lever_arm_${tag}`,
      [sgn * L.leverArmX, 0, 0],
      [sgn * L.leverArmX, L.leverArmLen, 0.018 * S],
      [0.010 * S, 0.009 * S],
      matSteel,
      { parent: leverOff, embed: 0.010 * S, radialSeg: 10 }
    );

    const collar = makeMesh(`binder_lever_collar_${tag}`, collarGeo, matSteel);
    collar.rotation.z = sgn > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    collar.position.set(sgn * (L.leverArmX + 0.006 * S), L.leverArmLen, 0.018 * S);
    leverOff.add(collar);
  }
  hubGeo.dispose();
  collarGeo.dispose();

  const gripBar = markNamedPart(makeMesh('binder_lever_grip_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.leverArmX * 2.0 - 0.024 * S, L.rGrip * 2.0, L.rGrip * 2.0, L.rGrip * 0.75, 2, 2.3)), matRubber));
  gripBar.position.set(0, L.leverArmLen, 0.018 * S);
  leverOff.add(gripBar);

  // --- Optional Structure: Bound Document Stack + Coiled Plastic Comb ---
  if (hasDocumentStack) {
    const docW = L.combSpanW * 0.94;
    const docD = L.bodyD * 0.42;
    const docH = 0.014 * S;
    const docZ = L.housingZ + L.housingD * 0.5 + docD * 0.5 + 0.016 * S;

    const docPages = markNamedPart(makeMesh('binder_doc_pages', makeRoundedBox(docW, docH, docD, 0.002 * S, 1, 2.8), matPaper));
    docPages.position.set(0, L.deckY + docH * 0.5 + 0.001 * S, docZ);
    const docCover = makeMesh('binder_doc_cover', makeRoundedBox(docW + 0.004 * S, 0.003 * S, docD + 0.004 * S, 0.0015 * S, 1, 2.8), matCover);
    docCover.position.set(0, L.deckY + docH + 0.0025 * S, docZ);
    animGroup.add(docPages, docCover);

    const spineZ = docZ - docD * 0.5 - 0.004 * S;
    const spineY = L.deckY + docH * 0.65;
    const combSpine = markNamedPart(makeMesh('binder_plastic_comb_spine', makeRoundedBox(docW * 0.96, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.5), matComb));
    combSpine.position.set(0, spineY - L.rRing * 0.55, spineZ - L.rRing * 0.55);
    animGroup.add(combSpine);

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.0032 * S, 8, 14);
    const ringCount = 9;
    for (let r = 0; r < ringCount; r++) {
      const ru = ringCount > 1 ? (r / (ringCount - 1)) - 0.5 : 0;
      const ring = makeMesh(`binder_plastic_ring_${r + 1}`, ringGeo, matComb);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(ru * docW * 0.88, spineY, spineZ);
      animGroup.add(ring);
    }
    ringGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.deckY, L.bodyD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.deckY + 0.022 * S, L.housingZ + L.housingD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseMesh, guideRail], {
    name: 'col_binder_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([housingMesh, topCapMesh], {
    name: 'col_binder_housing',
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