// Asset: self_healing_cutting_mat | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Multi-ply self-healing craft cutting mat with metric grid decal, LED alignment dock,
// optional cork-backed steel straightedge, precision hobby knife, magnetic tray, and clipped cardstock sheet.

export const meta = {
  id: 'self_healing_cutting_mat',
  name: 'Self-Healing Cutting Mat',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'tool_surface', 'customizable_colorway'],
  sceneTags: ['crafting', 'cutting_mat', 'studio', 'workshop', 'hobby', 'diy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Primary work surface center for placing cardstock, fabric, or craft projects',
    slot_1: 'Right-side tool bay for resting hobby knives, rotary cutters, or pens',
    slot_2: 'Upper-right magnetic tray cavity for spare blades, pins, or tiny hardware'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_green',
      options: ['classic_green', 'blueprint_navy', 'studio_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.86,
      min: 0.55,
      max: 1.15,
      step: 0.05
    },
    hasCraftTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWorkSheet: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Green Craft Station',
      values: { colorway: 'classic_green', accentColor: '', matWidth: 0.86, hasCraftTools: true, hasWorkSheet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Charcoal Mat',
      values: { colorway: 'studio_charcoal', accentColor: '', matWidth: 0.58, hasCraftTools: false, hasWorkSheet: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand A2 Blueprint Studio',
      values: { colorway: 'blueprint_navy', accentColor: '', matWidth: 1.12, hasCraftTools: true, hasWorkSheet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night LED Precision Bench',
      values: { colorway: 'studio_charcoal', accentColor: '#00E5FF', matWidth: 0.90, hasCraftTools: true, hasWorkSheet: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Blueprint Pattern Sheet',
      values: { colorway: 'blueprint_navy', accentColor: '#FF9E2C', matWidth: 0.76, hasCraftTools: false, hasWorkSheet: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rotary_fabric_cutter',
    'desktop_craft_organizer',
    'architect_drafting_lamp',
    'precision_caliper_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_green', 'blueprint_navy', 'studio_charcoal'], 'classic_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matWidth = clamp(options.matWidth, 0.55, 1.15, 0.86);
  const hasCraftTools = options.hasCraftTools !== undefined ? Boolean(options.hasCraftTools) : true;
  const hasWorkSheet = options.hasWorkSheet !== undefined ? Boolean(options.hasWorkSheet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, matWidth, hasCraftTools, hasWorkSheet, nightMode, scale: scaleVal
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
    classic_green: {
      surface: '#2A7A58', core: '#E6F2EB', bottom: '#1D332B',
      grid: '#DFF7EA', metal: '#C2CCD6', darkMetal: '#353C46',
      brass: '#D4A24C', paper: '#FBF5E6', cutout: '#D9534F',
      led: '#00E5FF', grip: '#244A3B'
    },
    blueprint_navy: {
      surface: '#24528A', core: '#E3EEF9', bottom: '#18283F',
      grid: '#DCEEFF', metal: '#C8D2DC', darkMetal: '#2E3642',
      brass: '#E0AC4F', paper: '#F7F4EC', cutout: '#FF9E2C',
      led: '#FF9E2C', grip: '#1D3E69'
    },
    studio_charcoal: {
      surface: '#3B424D', core: '#D4DBE3', bottom: '#232830',
      grid: '#E8EEF5', metal: '#BDC7D2', darkMetal: '#262B33',
      brass: '#D4A24C', paper: '#F4F2EC', cutout: '#3B8C5A',
      led: '#00E5FF', grip: '#2B313B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_green;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const S = scaleVal;
  const matW = matWidth * S;
  const matD = matW * 0.68;
  const botH = 0.010 * S;
  const coreH = 0.008 * S;
  const topH = 0.012 * S;
  const matH = botH + coreH + topH;
  const topW = matW - 0.012 * S;
  const topD = matD - 0.012 * S;
  const topY = matH;
  const rulerLen = matW * 0.50;
  const rulerW = 0.048 * S;
  const rulerX = -matW * 0.12;
  const rulerZ = -matD * 0.28;
  const trayW = 0.105 * S;
  const trayD = 0.076 * S;
  const trayH = 0.020 * S;
  const trayX = matW * 0.33;
  const trayZ = -matD * 0.26;
  const knifeX = matW * 0.28;
  const knifeZ = matD * 0.14;
  const sheetW = matW * 0.42;
  const sheetD = matD * 0.44;
  const sheetX = -matW * 0.13;
  const sheetZ = matD * 0.12;
  const L = strictLayout({
    S, matW, matD, botH, coreH, topH, matH, topW, topD, topY,
    rulerLen, rulerW, rulerX, rulerZ,
    trayW, trayD, trayH, trayX, trayZ,
    knifeX, knifeZ, sheetW, sheetD, sheetX, sheetZ
  });

  const matSurface = makeMat('mat_cutting_surface', 'primary_surface', {
    color: pal.surface, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.32
  });
  const matCore = makeMat('mat_cutting_core', 'secondary_trim', {
    color: pal.core, roughness: 0.54, metalness: 0.04
  });
  const matBottom = makeMat('mat_cutting_bottom', 'secondary_trim', {
    color: pal.bottom, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matGrip = makeMat('mat_corner_rubber', 'secondary_trim', {
    color: pal.grip, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matSteel = makeMat('mat_steel_tool', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.40
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCork = makeMat('mat_cork_backing', 'wood_natural', {
    color: '#B5895A', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cork', normalScale: 0.48
  });
  const matPaper = makeMat('mat_cardstock_sheet', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.01
  });
  const matCutout = makeMat('mat_cutout_accent', 'cloth_accent', {
    color: pal.cutout, roughness: 0.62, metalness: 0.02
  });
  const matAcrylic = makeMat('mat_acrylic_cap', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false
  });
  const matLed = makeMat('mat_led_accent', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_green;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cutting_surface) matByName.mat_cutting_surface.color.set(p.surface);
    if (matByName.mat_cutting_core) matByName.mat_cutting_core.color.set(p.core);
    if (matByName.mat_cutting_bottom) matByName.mat_cutting_bottom.color.set(p.bottom);
    if (matByName.mat_corner_rubber) matByName.mat_corner_rubber.color.set(p.grip);
    if (matByName.mat_steel_tool) matByName.mat_steel_tool.color.set(p.metal);
    if (matByName.mat_dark_metal) matByName.mat_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_cardstock_sheet) matByName.mat_cardstock_sheet.color.set(p.paper);
    if (matByName.mat_cutout_accent) matByName.mat_cutout_accent.color.set(p.cutout);
    if (matByName.mat_led_accent) {
      matByName.mat_led_accent.color.set(lHex);
      setDayEmissive(matByName.mat_led_accent, lHex, 0.20);
      setNightEmissive(matByName.mat_led_accent, lHex, 1.45);
    }
  });

  // 1. Primary 3-Ply Self-Healing Mat Base
  const botGeo = makeRoundedBox(L.topW, L.botH, L.topD, 0.004 * S, 2, smooth);
  const botMesh = markNamedPart(makeMesh('mat_bottom_pad', botGeo, matBottom));
  botMesh.position.set(0, L.botH * 0.5, 0);
  animGroup.add(botMesh);
  botGeo.dispose();

  const coreGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW, L.coreH, L.matD, 0.003 * S, 2, smooth));
  const coreMesh = markNamedPart(makeMesh('mat_core_ply', coreGeo, matCore));
  coreMesh.position.set(0, L.botH + L.coreH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  const topGeo = makeRoundedBox(L.topW, L.topH, L.topD, 0.004 * S, 2, smooth);
  const topMesh = markNamedPart(makeMesh('mat_top_pad', topGeo, matSurface));
  topMesh.position.set(0, L.botH + L.coreH + L.topH * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const matGridDecal = makeCanvasDecal('mat_grid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const padX = 28;
    const padY = 26;
    const gw = w - padX * 2;
    const gh = h - padY * 2;
    const cols = 16;
    const rows = 10;

    ctx2d.strokeStyle = pal.grid;
    ctx2d.globalAlpha = 0.88;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(padX, padY, gw, gh);

    for (let i = 1; i < cols; i++) {
      const x = padX + (gw * i) / cols;
      ctx2d.beginPath();
      ctx2d.lineWidth = i % 4 === 0 ? 2.2 : 1.0;
      ctx2d.globalAlpha = i % 4 === 0 ? 0.78 : 0.42;
      ctx2d.moveTo(x, padY);
      ctx2d.lineTo(x, padY + gh);
      ctx2d.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const y = padY + (gh * j) / rows;
      ctx2d.beginPath();
      ctx2d.lineWidth = j % 2 === 0 ? 2.0 : 1.0;
      ctx2d.globalAlpha = j % 2 === 0 ? 0.72 : 0.40;
      ctx2d.moveTo(padX, y);
      ctx2d.lineTo(padX + gw, y);
      ctx2d.stroke();
    }

    // 30 / 45 / 60 degree bias lines + protractor arc
    ctx2d.globalAlpha = 0.55;
    ctx2d.lineWidth = 1.6;
    ctx2d.setLineDash([8, 6]);
    for (const deg of [30, 45, 60]) {
      const rad = (deg * Math.PI) / 180;
      const len = Math.min(gw * 0.55, gh * 0.88);
      ctx2d.beginPath();
      ctx2d.moveTo(padX, padY + gh);
      ctx2d.lineTo(padX + Math.cos(rad) * len, padY + gh - Math.sin(rad) * len);
      ctx2d.stroke();
    }
    ctx2d.setLineDash([]);
    ctx2d.beginPath();
    ctx2d.arc(padX + gw * 0.5, padY + gh * 0.5, gh * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();

    // Border ticks and labels
    ctx2d.globalAlpha = 0.92;
    ctx2d.fillStyle = pal.grid;
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.textAlign = 'center';
    for (let i = 0; i <= cols; i += 2) {
      const x = padX + (gw * i) / cols;
      ctx2d.fillText(String(i * 5), x, padY - 8, 28);
      ctx2d.fillText(String(i * 5), x, padY + gh + 18, 28);
    }
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SELF-HEALING · 5-PLY METRIC', padX + 12, padY + 22, gw * 0.55);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('30° / 45° / 60°', padX + gw - 12, padY + 22, gw * 0.30);
  }, { width: 512, height: 384, roughness: 0.72, metalness: 0.02, transparent: true });

  mountSurfaceDecal('mat_grid_decal', topMesh, matGridDecal, [L.topW * 0.94, L.topD * 0.90], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 2. Corner Bumpers, Side Lift Tabs, Hanging Grommet, Brand Plate & LED Alignment Dock
  const bumperH = L.matH + 0.008 * S;
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, bumperH, 0.044 * S, 0.008 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`mat_corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matGrip);
      bumper.position.set(sx * (L.matW * 0.5 - 0.016 * S), bumperH * 0.5, sz * (L.matD * 0.5 - 0.016 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.072 * S, 0.004 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    const tab = makeMesh(`mat_edge_grip_${sx > 0 ? 'l' : 'r'}`, tabGeo, matDarkMetal);
    tab.position.set(sx * (L.matW * 0.5 + 0.004 * S), L.botH + L.coreH * 0.5, 0);
    animGroup.add(tab);
  }
  tabGeo.dispose();

  const rGrommet = 0.018 * S;
  const grommetCollarGeo = makeLatheProfile([
    [0, 0], [rGrommet * 1.25, 0], [rGrommet * 1.25, 0.005 * S], [rGrommet * 0.95, 0.008 * S], [0, 0.008 * S]
  ], 16);
  const grommetCollar = makeMesh('mat_hang_grommet_collar', grommetCollarGeo, matDarkMetal);
  grommetCollar.position.set(-L.matW * 0.38, L.topY - 0.001 * S, -L.matD * 0.5 + 0.032 * S);
  animGroup.add(grommetCollar);
  grommetCollarGeo.dispose();

  const grommetRing = makeMesh('mat_hang_grommet_ring', new THREE.TorusGeometry(rGrommet * 0.82, 0.0045 * S, 8, 16), matBrass);
  grommetRing.rotation.x = Math.PI * 0.5;
  grommetRing.position.set(-L.matW * 0.38, L.topY + 0.007 * S, -L.matD * 0.5 + 0.032 * S);
  animGroup.add(grommetRing);

  const badgeW = 0.095 * S;
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(badgeW, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.6));
  const badge = markNamedPart(makeMesh('mat_brand_plate', badgeGeo, matBrass));
  badge.position.set(L.matW * 0.33, L.topY + 0.003 * S, L.matD * 0.5 - 0.022 * S);
  animGroup.add(badge);
  badgeGeo.dispose();

  const rRivet = 0.0042 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rv = makeMesh(`mat_brand_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matSteel);
    rv.position.set(L.matW * 0.33 + sx * (badgeW * 0.38), L.topY + 0.007 * S, L.matD * 0.5 - 0.022 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Rear LED Alignment Bar (localized <= 10% emissive accent)
  const dockW = L.matW * 0.32;
  const dockH = 0.018 * S;
  const dockD = 0.034 * S;
  const dockZ = -L.matD * 0.5 + 0.024 * S;
  const dockGeo = bakeConvexEdgeHighlight(makeRoundedBox(dockW, dockH, dockD, 0.005 * S, 2, smooth));
  const dockMesh = markNamedPart(makeMesh('mat_led_dock', dockGeo, matDarkMetal));
  dockMesh.position.set(0, L.topY + dockH * 0.5 - 0.002 * S, dockZ);
  animGroup.add(dockMesh);
  dockGeo.dispose();

  const ledStripGeo = makeRoundedBox(dockW * 0.82, 0.006 * S, 0.007 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('mat_led_strip', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.topY + dockH * 0.52 - 0.002 * S, dockZ + dockD * 0.5 + 0.001 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 3. Optional Work Sheet + Cutout Stencil + Brass Binder Clips
  if (hasWorkSheet) {
    const sheetGroup = K.makeGroup('work_sheet_group');
    sheetGroup.position.set(L.sheetX, L.topY, L.sheetZ);
    sheetGroup.rotation.y = 0.055;
    animGroup.add(sheetGroup);

    const sheetThick = 0.008 * S;
    const sheetGeo = makeRoundedBox(L.sheetW, sheetThick, L.sheetD, 0.002 * S, 1, 2.5);
    const sheetMesh = markNamedPart(makeMesh('craft_cardstock_sheet', sheetGeo, matPaper));
    sheetMesh.position.set(0, sheetThick * 0.5 - 0.001 * S, 0);
    sheetGroup.add(sheetMesh);
    sheetGeo.dispose();

    const cutoutPts = [
      [-0.048 * S, -0.036 * S], [0.052 * S, -0.036 * S],
      [0.034 * S, 0.042 * S], [-0.018 * S, 0.048 * S], [-0.056 * S, 0.012 * S]
    ];
    const cutoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cutoutPts, 0.006 * S, 0.0015 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    const cutoutMesh = markNamedPart(makeMesh('craft_cutout_shape', cutoutGeo, matCutout));
    cutoutMesh.position.set(0.028 * S, sheetThick + 0.002 * S, 0.018 * S);
    cutoutMesh.rotation.y = 0.24;
    sheetGroup.add(cutoutMesh);
    cutoutGeo.dispose();

    const clipBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.014 * S, 0], [0.014 * S, 0], [0.009 * S, 0.018 * S], [-0.009 * S, 0.018 * S]],
      0.034 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1 }
    ));
    const wireGeo = makeTaperedTube(
      [[-0.010 * S, 0.015 * S, -0.004 * S], [-0.014 * S, 0.022 * S, -0.024 * S], [0.014 * S, 0.022 * S, -0.024 * S], [0.010 * S, 0.015 * S, -0.004 * S]],
      0.0026 * S, 14, 6
    );
    for (const [ci, cx] of [[1, -L.sheetW * 0.30], [2, L.sheetW * 0.30]]) {
      const clipBody = makeMesh(`binder_clip_body_${ci}`, clipBodyGeo, matBrass);
      clipBody.position.set(cx, sheetThick - 0.001 * S, -L.sheetD * 0.5 + 0.010 * S);
      sheetGroup.add(clipBody);

      const clipWire = makeMesh(`binder_clip_wire_${ci}`, wireGeo, matSteel);
      clipWire.position.set(cx, sheetThick - 0.001 * S, -L.sheetD * 0.5 + 0.010 * S);
      sheetGroup.add(clipWire);
    }
    clipBodyGeo.dispose();
    wireGeo.dispose();
  }

  // 4. Optional Craft Tools (Cork-Backed Steel Ruler + Precision Hobby Knife + Magnetic Blade Tray)
  if (hasCraftTools) {
    // 4A. Steel Straightedge Ruler
    const corkH = 0.004 * S;
    const steelH = 0.008 * S;
    const corkGeo = makeRoundedBox(L.rulerLen - 0.010 * S, corkH, L.rulerW - 0.010 * S, 0.002 * S, 1, 2.4);
    const corkMesh = makeMesh('steel_ruler_cork', corkGeo, matCork);
    corkMesh.position.set(L.rulerX, L.topY + corkH * 0.5 - 0.002 * S, L.rulerZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rulerLen, steelH, L.rulerW, 0.0025 * S, 1, 2.6));
    const rulerMesh = markNamedPart(makeMesh('steel_ruler_body', rulerGeo, matSteel));
    rulerMesh.position.set(L.rulerX, L.topY + corkH + steelH * 0.5 - 0.002 * S, L.rulerZ);
    animGroup.add(rulerMesh);
    rulerGeo.dispose();

    const gripRidgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rulerLen * 0.78, 0.012 * S, 0.013 * S, 0.003 * S, 1, 2.5));
    const gripRidge = makeMesh('steel_ruler_ridge', gripRidgeGeo, matDarkMetal);
    gripRidge.position.set(L.rulerX, L.topY + corkH + steelH + 0.004 * S - 0.002 * S, L.rulerZ - L.rulerW * 0.14);
    animGroup.add(gripRidge);
    gripRidgeGeo.dispose();

    const matRulerDecal = makeCanvasDecal('mat_ruler_scale_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#1F2630';
      for (let i = 0; i <= 40; i++) {
        const x = 14 + ((w - 28) * i) / 40;
        const tickH = i % 5 === 0 ? h * 0.42 : h * 0.24;
        ctx2d.fillRect(x - 1, h - tickH, i % 5 === 0 ? 2.5 : 1.5, tickH);
      }
      ctx2d.font = 'bold 14px sans-serif';
      ctx2d.textAlign = 'center';
      for (let i = 0; i <= 40; i += 10) {
        const x = 14 + ((w - 28) * i) / 40;
        ctx2d.fillText(String(i), x, h * 0.46, 36);
      }
    }, { width: 512, height: 64, roughness: 0.34, metalness: 0.20, transparent: true });

    mountSurfaceDecal('steel_ruler_scale', rulerMesh, matRulerDecal, [L.rulerLen * 0.92, L.rulerW * 0.48], {
      face: '+y',
      offsetUV: [0, -L.rulerW * 0.22],
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    // 4B. Magnetic Spare-Blade Tray
    const trayGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.011 * S, L.trayH * 0.65, 0.004 * S, { upAxis: '+y' }));
    const trayMesh = markNamedPart(makeMesh('magnetic_blade_tray', trayGeo, matDarkMetal));
    trayMesh.position.set(L.trayX, L.topY + L.trayH * 0.5 - 0.002 * S, L.trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const spareBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.022 * S, -0.006 * S], [0.022 * S, -0.006 * S], [0.014 * S, 0.006 * S], [-0.014 * S, 0.006 * S]],
      0.003 * S, 0.0008 * S, { axis: 'y', cornerRadius: 0.001 * S, bevelSegments: 1 }
    ));
    for (const [bi, bx, bz, rot] of [[1, -0.014, -0.008, 0.16], [2, 0.014, 0.009, -0.22]]) {
      const sb = makeMesh(`spare_blade_${bi}`, spareBladeGeo, matSteel);
      sb.position.set(L.trayX + bx * S, L.topY + L.trayH * 0.42, L.trayZ + bz * S);
      sb.rotation.y = rot;
      animGroup.add(sb);
    }
    spareBladeGeo.dispose();

    // 4C. Precision Hobby Craft Knife on Low Magnetic Cradle
    const knifeGroup = K.makeGroup('hobby_knife_group');
    knifeGroup.position.set(L.knifeX, L.topY, L.knifeZ);
    knifeGroup.rotation.y = -0.28;
    animGroup.add(knifeGroup);

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.056 * S, 0.004 * S, 1, 2.5));
    const cradleMesh = makeMesh('knife_rest_cradle', cradleGeo, matGrip);
    cradleMesh.position.set(0, 0.004 * S, 0.008 * S);
    knifeGroup.add(cradleMesh);
    cradleGeo.dispose();

    const rKnife = 0.0105 * S;
    const handleGeo = makeLatheProfile([
      [0, -0.068 * S], [rKnife * 0.78, -0.068 * S], [rKnife * 0.92, -0.056 * S],
      [rKnife, 0.032 * S], [rKnife * 0.88, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const handleMesh = markNamedPart(makeMesh('hobby_knife_handle', handleGeo, matDarkMetal));
    handleMesh.rotation.x = Math.PI * 0.5;
    handleMesh.position.set(0, rKnife + 0.006 * S, 0);
    knifeGroup.add(handleMesh);
    handleGeo.dispose();

    const colletGeo = makeLatheProfile([
      [0, 0.042 * S], [rKnife * 0.96, 0.042 * S], [rKnife * 0.96, 0.054 * S],
      [rKnife * 0.56, 0.068 * S], [0, 0.068 * S]
    ], 14);
    const colletMesh = makeMesh('hobby_knife_collet', colletGeo, matBrass);
    colletMesh.rotation.x = Math.PI * 0.5;
    colletMesh.position.set(0, rKnife + 0.006 * S, 0);
    knifeGroup.add(colletMesh);
    colletGeo.dispose();

    const bladePts = [[0, 0], [0.006 * S, 0.006 * S], [0.003 * S, 0.034 * S], [-0.004 * S, 0.036 * S], [-0.004 * S, 0]];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.0024 * S, 0.0006 * S, { axis: 'y', bevelSegments: 1 }));
    const bladeMesh = markNamedPart(makeMesh('hobby_knife_blade', bladeGeo, matSteel));
    bladeMesh.position.set(0, rKnife + 0.006 * S, 0.064 * S);
    knifeGroup.add(bladeMesh);
    bladeGeo.dispose();

    const tailRingGeo = makeLatheProfile([
      [0, -0.075 * S], [rKnife * 0.72, -0.075 * S], [rKnife * 0.82, -0.067 * S], [0, -0.067 * S]
    ], 12);
    const tailRing = makeMesh('hobby_knife_tail_led', tailRingGeo, matLed, false);
    tailRing.rotation.x = Math.PI * 0.5;
    tailRing.position.set(0, rKnife + 0.006 * S, 0);
    knifeGroup.add(tailRing);
    tailRingGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, -0.022 * S], [rKnife * 0.95, -0.022 * S], [rKnife * 0.72, 0.022 * S], [0, 0.022 * S]
    ], 12);
    const capMesh = makeMesh('hobby_knife_safety_cap', capGeo, matAcrylic, false);
    capMesh.rotation.x = Math.PI * 0.5;
    capMesh.rotation.z = 0.22;
    capMesh.position.set(-0.032 * S, rKnife * 0.88, 0.056 * S);
    knifeGroup.add(capMesh);
    capGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [L.knifeX, L.topY + 0.012 * S, L.knifeZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.trayX, L.topY + L.trayH * 0.45, L.trayZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cutting_mat',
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