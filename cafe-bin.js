// Asset: cafe_bin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Cozy artisan cafe waste & tray-return cabinet with hinged lower service door & swinging push-flap

export const meta = {
  id: 'cafe_bin',
  name: 'Cafe Waste & Tray Bin',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'openable_container', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['cafe', 'bin', 'waste', 'trash', 'retail', 'coffee_shop', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top tray-return deck center for cafe serving trays or baskets',
    top_stack: 'Uppermost tray surface for stacking cups, napkins, or small props',
    interior_socket: 'Inside lower waste cabinet cavity for trash bags or hidden pickups',
    cup_slot: 'Front-right tray deck spot for a takeaway coffee cup or condiment jar'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_oak',
      options: ['espresso_oak', 'matcha_birch', 'bistro_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    hasTrayStack: {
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
      label: 'Espresso Oak Cafe Bin',
      values: { colorway: 'espresso_oak', accentColor: '', widthSpan: 0.62, hasTrayStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Bin',
      values: { colorway: 'matcha_birch', accentColor: '', widthSpan: 0.50, hasTrayStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Service Open Bin',
      values: { colorway: 'bistro_charcoal', accentColor: '', widthSpan: 0.78, hasTrayStack: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Cafe Glow',
      values: { colorway: 'espresso_oak', accentColor: '#FF9E2C', widthSpan: 0.66, hasTrayStack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Bistro Bin',
      values: { colorway: 'matcha_birch', accentColor: '#3B8C5A', widthSpan: 0.70, hasTrayStack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_espresso_counter',
    'cafe_condiment_station',
    'cafe_menu_aframe',
    'cafe_bistro_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_oak', 'matcha_birch', 'bistro_charcoal'], 'espresso_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.50, 0.78, 0.62);
  const hasTrayStack = options.hasTrayStack !== undefined ? Boolean(options.hasTrayStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasTrayStack, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    espresso_oak:    { wood: '#8B5A32', body: '#3E2E24', tray: '#6E4726', brass: '#D4A24C', steel: '#B8C4D0', liner: '#2B3038', cup: '#FFF6E5', sleeve: '#B88454', glow: '#FF9E2C', badgeBg: '#2F4F3E' },
    matcha_birch:    { wood: '#D2B084', body: '#4A6B53', tray: '#9C6B3F', brass: '#D9AE5B', steel: '#C2CDD8', liner: '#30363E', cup: '#FFF6E5', sleeve: '#7B9B74', glow: '#FFF0A8', badgeBg: '#365640' },
    bistro_charcoal: { wood: '#704B2D', body: '#323842', tray: '#4A3628', brass: '#C99B48', steel: '#B8C4D0', liner: '#22262E', cup: '#F5EFE6', sleeve: '#C93B4B', glow: '#00E5FF', badgeBg: '#2C3440' }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = widthSpan * S;
  const cabD = 0.52 * S;
  const footH = 0.042 * S;
  const plinthH = 0.068 * S;
  const plinthTopY = footH + plinthH;
  const lowerH = 0.45 * S;
  const lowerMidY = plinthTopY + lowerH * 0.5;
  const lowerTopY = plinthTopY + lowerH;
  const chuteH = 0.24 * S;
  const chuteMidY = lowerTopY + chuteH * 0.5;
  const chuteTopY = lowerTopY + chuteH;
  const topThick = 0.042 * S;
  const trayDeckY = chuteTopY + topThick;
  const railH = 0.048 * S;
  const doorW = cabW - 0.056 * S;
  const doorH = lowerH - 0.048 * S;
  const doorThick = 0.022 * S;
  const chuteBorder = 0.042 * S;
  const chuteRecessD = cabD * 0.62;
  const flapW = cabW - chuteBorder * 2.0 - 0.018 * S;
  const flapH = chuteH - chuteBorder * 2.0 - 0.014 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, cabW, cabD, footH, plinthH, plinthTopY,
    lowerH, lowerMidY, lowerTopY, chuteH, chuteMidY, chuteTopY,
    topThick, trayDeckY, railH, doorW, doorH, doorThick,
    chuteBorder, chuteRecessD, flapW, flapH, smoothVal
  });

  const matWood = makeMat('mat_bin_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matBody = makeMat('mat_bin_body', 'primary_surface', { color: pal.body, roughness: 0.48, metalness: 0.04, microKind: 'panel_lines' });
  const matTray = makeMat('mat_bin_tray', 'wood_natural', { color: pal.tray, roughness: 0.68, metalness: 0.03 });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90 });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', { color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', { color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'rubber' });
  const matCup = makeMat('mat_bin_cup', 'secondary_trim', { color: pal.cup, roughness: 0.58, metalness: 0.02 });
  const matSleeve = makeMat('mat_bin_sleeve', 'cloth_accent', { color: pal.sleeve, roughness: 0.82, metalness: 0.02 });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_tray) matByName.mat_bin_tray.color.set(p.tray);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_sleeve) matByName.mat_bin_sleeve.color.set(p.sleeve);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.35);
    }
  });

  // 1. Plinth Base & 4 Rubber Leveling Feet
  const plinthGeo = makeRoundedBox(L.cabW - 0.044 * S, L.plinthH + 0.012 * S, L.cabD - 0.044 * S, 0.010 * S, 2, L.smoothVal);
  const plinthMesh = markNamedPart(makeMesh('bin_plinth_base', plinthGeo, matLiner));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFootBot = 0.032 * S;
  const rFootTop = 0.024 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFootBot, 0], [rFootBot, 0.014 * S], [rFootTop, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matLiner);
      foot.position.set(sx * (L.cabW * 0.5 - 0.072 * S), 0, sz * (L.cabD * 0.5 - 0.072 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Lower Service Cabinet (True Hollow Recessed Cavity) + Removable Inner Liner
  const lowerCabGeo = makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.036 * S, L.cabD * 0.76, 0.012 * S, { upAxis: '+z' });
  const lowerCab = markNamedPart(makeMesh('bin_lower_cabinet', lowerCabGeo, matBody));
  lowerCab.position.set(0, L.lowerMidY, 0);
  animGroup.add(lowerCab);
  lowerCabGeo.dispose();

  const linerW = L.cabW - 0.115 * S;
  const linerH = L.lowerH - 0.105 * S;
  const linerD = L.cabD * 0.62;
  const linerGeo = makeRecessedPanel(linerW, linerH, linerD, 0.018 * S, linerH * 0.84, 0.006 * S, { upAxis: '+y' });
  const innerLiner = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matLiner));
  innerLiner.position.set(0, L.plinthTopY + 0.038 * S + linerH * 0.5, 0.016 * S);
  animGroup.add(innerLiner);
  linerGeo.dispose();

  const linerRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(linerW + 0.018 * S, 0.018 * S, linerD + 0.018 * S, 0.006 * S, 1, 2.6));
  const linerRim = makeMesh('bin_liner_rim', linerRimGeo, matSteel);
  linerRim.position.set(0, L.plinthTopY + 0.038 * S + linerH - 0.006 * S, 0.016 * S);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  // 3. Lower Front Service Door (Zeroed Rest Pose Hinge on -X Viewer-Left, Swings Outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.doorW * 0.5, L.lowerMidY, L.cabD * 0.5 + 0.008 * S], {
    role: 'cabinet_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.15, 0] });

  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorH, L.doorThick, 0.009 * S, 2, L.smoothVal));
  const doorMesh = markNamedPart(makeMesh('bin_service_door', doorGeo, matWood));
  doorMesh.position.set(L.doorW * 0.5, 0, L.doorThick * 0.5);
  doorOff.add(doorMesh);
  doorGeo.dispose();

  const plaqueW = Math.min(L.doorW * 0.56, 0.28 * S);
  const plaqueH = Math.min(L.doorH * 0.54, 0.22 * S);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.012 * S, 0.005 * S, 1, 2.6));
  const doorPlaque = markNamedPart(makeMesh('bin_door_plaque', plaqueGeo, matBrass));
  mountOnBounds(doorPlaque, doorMesh, '+z', 0.002 * S, [0, 0.016 * S, 0], doorOff);
  plaqueGeo.dispose();

  const matRecycleDecal = makeCanvasDecal('mat_bin_recycle_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized coffee cup silhouette
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.36, h * 0.28);
    ctx2d.lineTo(w * 0.64, h * 0.28);
    ctx2d.lineTo(w * 0.59, h * 0.66);
    ctx2d.lineTo(w * 0.41, h * 0.66);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(w * 0.33, h * 0.22, w * 0.34, h * 0.07);
    ctx2d.fillRect(w * 0.38, h * 0.42, w * 0.24, h * 0.11);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CUPS & WASTE', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 224, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('bin_door_recycle_decal', doorPlaque, matRecycleDecal, [plaqueW * 0.90, plaqueH * 0.88], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorOff
  });

  // Door D-handle pull (latch side +X) & brass barrel hinges (hinge side X=0)
  const pullX = L.doorW - 0.056 * S;
  const pullZ = L.doorThick + 0.024 * S;
  makeStrutBetween('bin_door_handle_bar', [pullX, -0.055 * S, pullZ], [pullX, 0.055 * S, pullZ], 0.009 * S, matBrass, { parent: doorOff, embed: 0.004 * S });
  makeStrutBetween('bin_door_handle_top', [pullX, 0.048 * S, L.doorThick - 0.004 * S], [pullX, 0.048 * S, pullZ], 0.007 * S, matBrass, { parent: doorOff, embed: 0.003 * S });
  makeStrutBetween('bin_door_handle_bot', [pullX, -0.048 * S, L.doorThick - 0.004 * S], [pullX, -0.048 * S, pullZ], 0.007 * S, matBrass, { parent: doorOff, embed: 0.003 * S });

  const hingeGeo = makeLatheProfile([[0, -0.024 * S], [0.011 * S, -0.024 * S], [0.011 * S, 0.024 * S], [0, 0.024 * S]], 10);
  for (const [hi, hy] of [[-1, -L.doorH * 0.32], [1, L.doorH * 0.32]]) {
    const knuckle = makeMesh(`bin_door_hinge_${hi > 0 ? 'top' : 'bot'}`, hingeGeo, matBrass);
    knuckle.position.set(0.002 * S, hy, 0.004 * S);
    doorOff.add(knuckle);
  }
  hingeGeo.dispose();

  // 4. Mid Brass Trim Divider Band
  const midTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.016 * S, L.cabD + 0.016 * S, 0.005 * S, 1, 2.8));
  const midTrim = markNamedPart(makeMesh('bin_mid_brass_trim', midTrimGeo, matBrass));
  midTrim.position.set(0, L.lowerTopY, 0);
  animGroup.add(midTrim);
  midTrimGeo.dispose();

  // 5. Upper Chute Hood (Deep Recessed Cavity) + Swinging Push-Flap
  const chuteHoodGeo = makeRecessedPanel(L.cabW, L.chuteH, L.cabD, L.chuteBorder, L.chuteRecessD, 0.012 * S, { upAxis: '+z' });
  const chuteHood = markNamedPart(makeMesh('bin_chute_hood', chuteHoodGeo, matBody));
  chuteHood.position.set(0, L.chuteMidY, 0);
  animGroup.add(chuteHood);
  chuteHoodGeo.dispose();

  // Localized warm LED strip tucked inside upper chute rim
  const ledGeo = makeRoundedBox(L.flapW * 0.86, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const chuteLed = markNamedPart(makeMesh('bin_chute_led', ledGeo, matGlow, false));
  chuteLed.position.set(0, L.chuteTopY - L.chuteBorder - 0.007 * S, L.cabD * 0.5 - 0.055 * S);
  animGroup.add(chuteLed);
  ledGeo.dispose();

  // Swinging Push-Flap (Top-hinged; +X rotation swings bottom edge INWARD toward -Z into hollow chute)
  const flapPivot = markNamedPart(mountPivotAtLocal('flap_pivot', animGroup, [0, L.chuteTopY - L.chuteBorder - 0.008 * S, L.cabD * 0.5 - 0.018 * S], {
    role: 'push_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 68] },
    defaultOpenRatio: openAmount
  }));
  const flapOff = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [openAmount * 0.85, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, 0.018 * S, 0.006 * S, 2, L.smoothVal));
  const flapMesh = markNamedPart(makeMesh('bin_push_flap', flapGeo, matSteel));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  flapOff.add(flapMesh);
  flapGeo.dispose();

  const flapBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW * 0.62, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const flapBar = makeMesh('bin_flap_push_bar', flapBarGeo, matBrass);
  flapBar.position.set(0, -L.flapH * 0.78, 0.012 * S);
  flapOff.add(flapBar);
  flapBarGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.20 });
  mountSurfaceDecal('bin_flap_push_decal', flapMesh, matPushDecal, [L.flapW * 0.68, L.flapH * 0.48], {
    face: '+z',
    offsetUV: [0, 0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: flapOff
  });

  // 6. Top Tray-Return Deck + 3-Sided Raised Retaining Rails + Brass Corner Caps
  const deckW = L.cabW + 0.036 * S;
  const deckD = L.cabD + 0.036 * S;
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW, L.topThick, deckD, 0.014 * S, 2, L.smoothVal));
  const trayDeck = markNamedPart(makeMesh('bin_tray_deck', deckGeo, matWood));
  trayDeck.position.set(0, L.trayDeckY - L.topThick * 0.5, 0);
  animGroup.add(trayDeck);
  deckGeo.dispose();

  const railThick = 0.026 * S;
  const railBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(deckW - 0.012 * S, L.railH, railThick, 0.008 * S, 2, L.smoothVal));
  const railBack = markNamedPart(makeMesh('bin_deck_rail_back', railBackGeo, matWood));
  railBack.position.set(0, L.trayDeckY + L.railH * 0.5 - 0.008 * S, -deckD * 0.5 + railThick * 0.5 + 0.004 * S);
  animGroup.add(railBack);
  railBackGeo.dispose();

  const railSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.railH, deckD - railThick - 0.020 * S, 0.008 * S, 2, L.smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railSide = makeMesh(`bin_deck_rail_${tag}`, railSideGeo, matWood);
    railSide.position.set(sgn * (deckW * 0.5 - railThick * 0.5 - 0.004 * S), L.trayDeckY + L.railH * 0.5 - 0.008 * S, railThick * 0.5);
    animGroup.add(railSide);

    // Side brass carry / towel-rail handle
    const sx = sgn * (L.cabW * 0.5 + 0.034 * S);
    const wallX = sgn * (L.cabW * 0.5 - 0.004 * S);
    makeStrutBetween(`bin_side_handle_bar_${tag}`, [sx, L.chuteMidY, -0.09 * S], [sx, L.chuteMidY, 0.09 * S], 0.009 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween(`bin_side_handle_f_${tag}`, [wallX, L.chuteMidY, 0.08 * S], [sx, L.chuteMidY, 0.08 * S], 0.007 * S, matBrass, { parent: animGroup, embed: 0.004 * S });
    makeStrutBetween(`bin_side_handle_b_${tag}`, [wallX, L.chuteMidY, -0.08 * S], [sx, L.chuteMidY, -0.08 * S], 0.007 * S, matBrass, { parent: animGroup, embed: 0.004 * S });

    // Front corner brass accent rivets
    const rivetTop = makeMesh(`bin_front_rivet_top_${tag}`, rivetGeo, matBrass);
    rivetTop.position.set(sgn * (L.cabW * 0.5 - 0.022 * S), L.chuteTopY - 0.022 * S, L.cabD * 0.5 + 0.006 * S);
    const rivetBot = makeMesh(`bin_front_rivet_bot_${tag}`, rivetGeo, matBrass);
    rivetBot.position.set(sgn * (L.cabW * 0.5 - 0.022 * S), L.plinthTopY + 0.022 * S, L.cabD * 0.5 + 0.006 * S);
    animGroup.add(rivetTop, rivetBot);
  }
  railSideGeo.dispose();
  rivetGeo.dispose();

  // 7. Rear Service Paneling, Louvered Vents & Rubber Wall Bumper (Back-3/4 Polish)
  const rearPanelGeo = makeRecessedPanel(L.cabW - 0.08 * S, L.lowerH - 0.06 * S, 0.020 * S, 0.026 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const rearPanel = markNamedPart(makeMesh('bin_rear_panel', rearPanelGeo, matWood));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.lowerMidY, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.56, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (let li = 0; li < 3; li++) {
    const slat = makeMesh(`bin_rear_louver_${li + 1}`, louverGeo, matSteel);
    slat.position.set(0, L.chuteMidY + (li - 1) * 0.036 * S, -L.cabD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  const bumperGeo = makeRoundedBox(L.cabW - 0.06 * S, 0.026 * S, 0.018 * S, 0.007 * S, 1, 2.4);
  const rearBumper = markNamedPart(makeMesh('bin_rear_bumper', bumperGeo, matLiner));
  rearBumper.position.set(0, L.lowerTopY, -L.cabD * 0.5 - 0.012 * S);
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  // 8. Optional Structure Knob: Stacked Cafe Serving Trays + Takeaway Coffee Cup
  let topStackY = L.trayDeckY;
  if (hasTrayStack) {
    const trayW = Math.min(L.cabW - 0.11 * S, 0.42 * S);
    const trayD = Math.min(L.cabD - 0.11 * S, 0.34 * S);
    const trayH = 0.022 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.018 * S, trayH * 0.62, 0.005 * S, { upAxis: '+y' });

    const tray1 = markNamedPart(makeMesh('bin_cafe_tray_1', trayGeo, matTray));
    tray1.position.set(-0.012 * S, L.trayDeckY + trayH * 0.5 - 0.003 * S, 0.010 * S);
    tray1.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(tray1);

    const tray2 = markNamedPart(makeMesh('bin_cafe_tray_2', trayGeo, matTray));
    tray2.position.set(0.010 * S, L.trayDeckY + trayH * 1.44 - 0.003 * S, -0.006 * S);
    tray2.rotation.y = (rand() - 0.5) * 0.08 + 0.04;
    animGroup.add(tray2);
    trayGeo.dispose();

    topStackY = L.trayDeckY + trayH * 1.92;

    // Stylized takeaway coffee cup resting on top tray
    const cupX = trayW * 0.22;
    const cupZ = trayD * 0.14;
    const cupBaseY = L.trayDeckY + trayH * 1.24;
    const cupBodyGeo = makeLatheProfile([
      [0, 0], [0.027 * S, 0], [0.036 * S, 0.102 * S], [0, 0.102 * S]
    ], 14);
    const cupBody = markNamedPart(makeMesh('bin_takeaway_cup', cupBodyGeo, matCup));
    cupBody.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(cupBody);
    cupBodyGeo.dispose();

    const sleeveGeo = makeLatheProfile([
      [0.0305 * S, 0.028 * S], [0.0345 * S, 0.072 * S], [0.0325 * S, 0.072 * S], [0.0285 * S, 0.028 * S]
    ], 14);
    const cupSleeve = makeMesh('bin_cup_sleeve', sleeveGeo, matSleeve);
    cupSleeve.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(cupSleeve);
    sleeveGeo.dispose();

    const cupLidGeo = makeLatheProfile([
      [0, 0.098 * S], [0.040 * S, 0.098 * S], [0.040 * S, 0.109 * S],
      [0.034 * S, 0.118 * S], [0.031 * S, 0.118 * S], [0, 0.116 * S]
    ], 14);
    const cupLid = makeMesh('bin_cup_lid', cupLidGeo, matLiner);
    cupLid.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(cupLid);
    cupLidGeo.dispose();
  }

  // 9. Strongly-Bound Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.trayDeckY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.12 * S, 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cup_slot', animGroup, [L.cabW * 0.24, L.trayDeckY, L.cabD * 0.18], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_cafe_bin_body',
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