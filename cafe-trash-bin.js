// Asset: cafe_trash_bin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'cafe_trash_bin',
  name: 'Cafe Trash Bin',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['cafe', 'coffee_shop', 'trash_bin', 'waste_station', 'retail', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top tray return surface for stacking cafe trays, cups, or napkins',
    interior_socket: 'Inside waste liner cavity behind the lower service door',
    top_stack: 'Upper deck anchor for condiment caddies or small cafe signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'espresso_walnut', 'nordic_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.74,
      step: 0.05
    },
    hasTrayCorral: {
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
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Waste Station',
      values: { colorway: 'artisan_oak', accentColor: '', binWidth: 0.56, hasTrayCorral: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Counter Bin',
      values: { colorway: 'nordic_sage', accentColor: '', binWidth: 0.44, hasTrayCorral: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Espresso Service Bin',
      values: { colorway: 'espresso_walnut', accentColor: '', binWidth: 0.74, hasTrayCorral: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Cafe Glow Station',
      values: { colorway: 'espresso_walnut', accentColor: '#FF9E2C', binWidth: 0.60, hasTrayCorral: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Flat-Top',
      values: { colorway: 'nordic_sage', accentColor: '#00E5FF', binWidth: 0.66, hasTrayCorral: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cafe_espresso_counter',
    'cafe_pastry_display',
    'cafe_bistro_table',
    'cafe_condiment_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'espresso_walnut', 'nordic_sage'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.44, 0.74, 0.56);
  const hasTrayCorral = options.hasTrayCorral !== undefined ? Boolean(options.hasTrayCorral) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasTrayCorral, openAmount, nightMode, scale: scaleVal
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
    artisan_oak: {
      wood: '#9C6B3F',
      panel: '#7E532E',
      trim: '#D4A24C',
      darkMetal: '#343A44',
      liner: '#2B3038',
      tray: '#3B6E52',
      cup: '#FFF6E5',
      sleeve: '#B07D4F',
      glow: '#FF9E2C'
    },
    espresso_walnut: {
      wood: '#5E3D26',
      panel: '#462C1A',
      trim: '#C99B4E',
      darkMetal: '#262A32',
      liner: '#22262D',
      tray: '#8C3B3B',
      cup: '#F7EFE2',
      sleeve: '#8F623B',
      glow: '#FF9E2C'
    },
    nordic_sage: {
      wood: '#6D8575',
      panel: '#566C5E',
      trim: '#C2CDD8',
      darkMetal: '#363E48',
      liner: '#2A3036',
      tray: '#D8B98E',
      cup: '#FFF8EC',
      sleeve: '#C99B6B',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.45;
  const binW = binWidth * S;
  const binD = 0.48 * S;
  const footH = 0.024 * S;
  const plinthH = 0.056 * S;
  const cabBotY = footH + plinthH;
  const lowerH = 0.56 * S;
  const lowerY = cabBotY + lowerH * 0.5;
  const chuteH = 0.24 * S;
  const chuteY = cabBotY + lowerH + chuteH * 0.5;
  const topThick = 0.044 * S;
  const topY = cabBotY + lowerH + chuteH + topThick * 0.5;
  const deckY = cabBotY + lowerH + chuteH + topThick;
  const corralH = 0.092 * S;
  const doorW = binW - 0.044 * S;
  const doorH = lowerH - 0.044 * S;
  const flapW = binW - 0.092 * S;
  const flapH = chuteH - 0.092 * S;
  const linerW = binW - 0.128 * S;
  const linerH = lowerH - 0.118 * S;
  const linerD = binD - 0.124 * S;

  const L = strictLayout({
    S, smooth, binW, binD, footH, plinthH, cabBotY,
    lowerH, lowerY, chuteH, chuteY, topThick, topY, deckY, corralH,
    doorW, doorH, flapW, flapH, linerW, linerH, linerD
  });

  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matPanel = makeMat('mat_bin_panel', 'wood_natural', {
    color: pal.panel, roughness: 0.78, metalness: 0.02
  });
  const matTrim = makeMat('mat_bin_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_bin_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matTray = makeMat('mat_bin_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.46, metalness: 0.04
  });
  const matCup = makeMat('mat_bin_cup', 'primary_surface', {
    color: pal.cup, roughness: 0.42, metalness: 0.02
  });
  const matSleeve = makeMat('mat_bin_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.80, metalness: 0.02, microKind: 'cork'
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_panel) matByName.mat_bin_panel.color.set(p.panel);
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_dark_metal) matByName.mat_bin_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_tray) matByName.mat_bin_tray.color.set(p.tray);
    if (matByName.mat_bin_cup) matByName.mat_bin_cup.color.set(p.cup);
    if (matByName.mat_bin_sleeve) matByName.mat_bin_sleeve.color.set(p.sleeve);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.40);
    }
  });

  const footGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.010 * S],
    [0.018 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLiner);
      foot.position.set(sx * (L.binW * 0.5 - 0.065 * S), 0, sz * (L.binD * 0.5 - 0.065 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.048 * S, L.plinthH, L.binD - 0.048 * S, 0.008 * S, 1, 2.8));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matDarkMetal));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerBayGeo = makeRecessedPanel(L.binW, L.lowerH, L.binD, 0.038 * S, L.binD - 0.045 * S, 0.012 * S, { upAxis: '+z' });
  const lowerBay = markNamedPart(makeMesh('bin_lower_cabinet', lowerBayGeo, matWood));
  lowerBay.position.set(0, L.lowerY, 0);
  animGroup.add(lowerBay);
  lowerBayGeo.dispose();

  const linerGeo = makeRecessedPanel(L.linerW, L.linerH, L.linerD, 0.016 * S, L.linerH * 0.82, 0.008 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.cabBotY + 0.038 * S + L.linerH * 0.5 - 0.004 * S, -0.004 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const collarY = L.cabBotY + 0.038 * S + L.linerH - 0.010 * S;
  const collarPts = [
    [-L.linerW * 0.5 - 0.004 * S, collarY, L.linerD * 0.5 + 0.004 * S],
    [L.linerW * 0.5 + 0.004 * S, collarY, L.linerD * 0.5 + 0.004 * S],
    [L.linerW * 0.5 + 0.004 * S, collarY, -L.linerD * 0.5 - 0.004 * S],
    [-L.linerW * 0.5 - 0.004 * S, collarY, -L.linerD * 0.5 - 0.004 * S]
  ];
  const collarGeo = makeTaperedTube(collarPts, 0.011 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.4 });
  const collarMesh = makeMesh('bin_liner_bag_collar', collarGeo, matDarkMetal);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const midTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.014 * S, 0.022 * S, L.binD + 0.014 * S, 0.007 * S, 1, 2.8));
  const midTrim = markNamedPart(makeMesh('bin_mid_divider_trim', midTrimGeo, matDarkMetal));
  midTrim.position.set(0, L.cabBotY + L.lowerH, 0);
  animGroup.add(midTrim);
  midTrimGeo.dispose();

  const chuteGeo = makeRecessedPanel(L.binW, L.chuteH - 0.004 * S, L.binD, 0.038 * S, 0.22 * S, 0.012 * S, { upAxis: '+z' });
  const chuteMesh = markNamedPart(makeMesh('bin_upper_chute', chuteGeo, matWood));
  chuteMesh.position.set(0, L.chuteY + 0.002 * S, 0);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  const ledGeo = makeRoundedBox(L.flapW * 0.86, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const ledStrip = markNamedPart(makeMesh('bin_chute_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.chuteY + L.chuteH * 0.5 - 0.036 * S, L.binD * 0.5 - 0.006 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideGeo = makeRecessedPanel(
      0.018 * S, L.lowerH - 0.06 * S, L.binD - 0.08 * S,
      0.028 * S, 0.010 * S, 0.005 * S,
      { upAxis: sgn > 0 ? '+x' : '-x' }
    );
    const sidePanel = makeMesh(`bin_side_panel_${tag}`, sideGeo, matPanel);
    sidePanel.position.set(sgn * (L.binW * 0.5 + 0.008 * S), L.lowerY, 0);
    animGroup.add(sidePanel);
    sideGeo.dispose();
  }

  const rearGeo = makeRecessedPanel(L.binW - 0.08 * S, L.lowerH - 0.06 * S, 0.018 * S, 0.028 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('bin_rear_service_panel', rearGeo, matPanel));
  rearPanel.position.set(0, L.lowerY, -(L.binD * 0.5 + 0.008 * S));
  animGroup.add(rearPanel);
  rearGeo.dispose();

  const louverGeo = makeRoundedBox(L.binW - 0.17 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`bin_rear_louver_${i + 1}`, louverGeo, matDarkMetal);
    louver.position.set(0, L.lowerY + (0.11 - i * 0.055) * S, -(L.binD * 0.5 + 0.012 * S));
    louver.rotation.x = 0.28;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const bumperY = L.chuteY;
  const bumperZ = -(L.binD * 0.5 + 0.036 * S);
  const bumperSpan = L.binW * 0.34;
  makeStrutBetween('bin_rear_bumper_bar', [-bumperSpan, bumperY, bumperZ], [bumperSpan, bumperY, bumperZ], 0.011 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
  makeStrutBetween('bin_rear_bumper_post_l', [bumperSpan, bumperY, -L.binD * 0.5], [bumperSpan, bumperY, bumperZ], 0.010 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S });
  makeStrutBetween('bin_rear_bumper_post_r', [-bumperSpan, bumperY, -L.binD * 0.5], [-bumperSpan, bumperY, bumperZ], 0.010 * S, matDarkMetal, { parent: animGroup, embed: 0.012 * S });

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.binW * 0.5 - 0.022 * S, L.lowerY, L.binD * 0.5 + 0.012 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, openAmount * 1.15, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, 0.024 * S, 0.008 * S, 2, L.smooth));
  const doorMesh = markNamedPart(makeMesh('bin_service_door', doorGeo, matWood));
  doorMesh.position.set(-L.doorW * 0.5, 0, 0);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  const slatW = 0.024 * S;
  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(slatW, L.doorH - 0.06 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const sx = -L.doorW * 0.5 + (i - 1) * (L.doorW * 0.24);
    const slat = makeMesh(`bin_door_slat_${i + 1}`, slatGeo, matPanel);
    slat.position.set(sx, 0, 0.014 * S);
    doorOffset.add(slat);
  }
  slatGeo.dispose();

  const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]], 8);
  for (const [hi, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const hMesh = makeMesh(`bin_door_hinge_${hi}`, hingeGeo, matTrim);
    hMesh.position.set(0.004 * S, hy, 0.006 * S);
    doorOffset.add(hMesh);
  }
  hingeGeo.dispose();

  const handleX = -L.doorW + 0.044 * S;
  makeStrutBetween('bin_door_handle_bar', [handleX, -0.075 * S, 0.034 * S], [handleX, 0.075 * S, 0.034 * S], 0.009 * S, matTrim, { parent: doorOffset, embed: 0.006 * S });
  makeStrutBetween('bin_door_handle_top', [handleX, 0.062 * S, 0.008 * S], [handleX, 0.062 * S, 0.034 * S], 0.007 * S, matTrim, { parent: doorOffset, embed: 0.008 * S });
  makeStrutBetween('bin_door_handle_bot', [handleX, -0.062 * S, 0.008 * S], [handleX, -0.062 * S, 0.034 * S], 0.007 * S, matTrim, { parent: doorOffset, embed: 0.008 * S });

  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.chuteY + L.chuteH * 0.5 - 0.044 * S, L.binD * 0.5 - 0.016 * S], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 0.95, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, 0.020 * S, 0.007 * S, 2, L.smooth));
  const flapMesh = markNamedPart(makeMesh('bin_push_flap', flapGeo, matDarkMetal));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  makeStrutBetween('bin_flap_hinge_rod', [-L.flapW * 0.5 - 0.010 * S, 0, 0], [L.flapW * 0.5 + 0.010 * S, 0, 0], 0.007 * S, matTrim, { parent: flapOffset, embed: 0.008 * S });

  const pushLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW * 0.72, 0.016 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const pushLip = makeMesh('bin_flap_push_lip', pushLipGeo, matTrim);
  pushLip.position.set(0, -L.flapH + 0.016 * S, 0.013 * S);
  flapOffset.add(pushLip);
  pushLipGeo.dispose();

  const matFlapDecal = makeCanvasDecal('mat_bin_flap_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.40, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('THANK YOU', w * 0.5, h * 0.72, w - 72);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('bin_flap_signage', flapMesh, matFlapDecal, [L.flapW * 0.76, L.flapH * 0.58], {
    face: '+z',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: flapOffset
  });

  const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.036 * S, L.topThick, L.binD + 0.036 * S, 0.014 * S, 2, L.smooth));
  const topMesh = markNamedPart(makeMesh('bin_tabletop', topGeo, matWood));
  topMesh.position.set(0, L.topY, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.030 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('bin_header_plaque', plaqueGeo, matTrim));
  mountOnBounds(plaqueMesh, topMesh, '+z', 0.002 * S, [0, 0, 0], animGroup);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_bin_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WASTE · TRAYS', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25 });
  mountSurfaceDecal('bin_header_label', plaqueMesh, matPlaqueDecal, [0.16 * S, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  if (hasTrayCorral) {
    const rPost = 0.014 * S;
    const postGeo = makeLatheProfile([
      [0, 0], [rPost * 1.15, 0], [rPost, 0.012 * S],
      [rPost, L.corralH - 0.012 * S], [rPost * 1.2, L.corralH], [0, L.corralH + 0.010 * S]
    ], 10);
    const px = L.binW * 0.5 - 0.008 * S;
    const pz = L.binD * 0.5 - 0.008 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`bin_corral_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTrim);
        post.position.set(sx * px, L.deckY - 0.006 * S, sz * pz);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.corralH * 0.78, L.binD - 0.036 * S, 0.007 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const rail = makeMesh(`bin_corral_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matPanel);
      rail.position.set(sgn * px, L.deckY + L.corralH * 0.38, 0);
      animGroup.add(rail);
    }
    sideRailGeo.dispose();

    const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW - 0.036 * S, L.corralH * 0.78, 0.022 * S, 0.007 * S, 1, 2.6));
    const backRail = makeMesh('bin_corral_rail_back', backRailGeo, matPanel);
    backRail.position.set(0, L.deckY + L.corralH * 0.38, -pz);
    animGroup.add(backRail);
    backRailGeo.dispose();

    const trayW = Math.min(L.binW - 0.11 * S, 0.42 * S);
    const trayD = Math.min(L.binD - 0.11 * S, 0.30 * S);
    const trayH = 0.020 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.016 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('cafe_serving_tray', trayGeo, matTray));
    trayMesh.position.set(-0.012 * S, L.deckY + trayH * 0.5 - 0.002 * S, 0.006 * S);
    trayMesh.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cupX = trayW * 0.18;
    const cupZ = -trayD * 0.08;
    const cupY = L.deckY + 0.008 * S;
    const rCupBot = 0.028 * S;
    const rCupTop = 0.040 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [rCupBot, 0], [rCupTop, 0.112 * S], [rCupTop + 0.003 * S, 0.116 * S], [0, 0.116 * S]
    ], 12);
    const cupMesh = markNamedPart(makeMesh('cafe_takeaway_cup', cupGeo, matCup));
    cupMesh.position.set(cupX, cupY, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const sleeveGeo = makeLatheProfile([
      [0, 0.032 * S], [rCupBot + 0.006 * S, 0.032 * S],
      [rCupTop - 0.001 * S, 0.082 * S], [0, 0.082 * S]
    ], 12);
    const sleeveMesh = makeMesh('cafe_cup_sleeve', sleeveGeo, matSleeve);
    sleeveMesh.position.set(cupX, cupY, cupZ);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const cupLidGeo = makeLatheProfile([
      [0, 0.112 * S], [rCupTop + 0.006 * S, 0.112 * S], [rCupTop + 0.006 * S, 0.122 * S],
      [rCupTop - 0.004 * S, 0.132 * S], [0, 0.132 * S]
    ], 12);
    const cupLidMesh = makeMesh('cafe_cup_lid', cupLidGeo, matDarkMetal);
    cupLidMesh.position.set(cupX, cupY, cupZ);
    animGroup.add(cupLidMesh);
    cupLidGeo.dispose();
  } else {
    const padGeo = makeRoundedBox(L.binW * 0.72, 0.008 * S, L.binD * 0.68, 0.004 * S, 1, 2.6);
    const padMesh = markNamedPart(makeMesh('bin_top_coaster_pad', padGeo, matLiner));
    padMesh.position.set(0, L.deckY + 0.003 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.deckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cabBotY + 0.038 * S + L.linerH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.deckY + (hasTrayCorral ? 0.020 * S : 0.007 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_cafe_trash_bin',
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