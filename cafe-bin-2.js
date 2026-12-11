// Asset: cafe_bin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Cafe Waste & Tray Return Bin — hollow service bay, swinging chute flap, tray deck, backsplash signage & side caddy.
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
  sceneTags: ['cafe', 'bin', 'trash', 'waste', 'tray_return', 'retail', 'bistro', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the stainless tray-return deck for trays, cups, or condiment caddies',
    top_stack: 'Top surface above tray deck or stacked trays for small props',
    interior_socket: 'Inside the lower cabinet cavity for inner waste bin liner or dropped items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'espresso_oak',
      options: ['espresso_oak', 'sage_bistro', 'matte_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.80,
      step: 0.05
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Espresso Oak Cafe Bin',
      values: { colorway: 'espresso_oak', accentColor: '', binWidth: 0.62, hasTrayStack: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Bistro Bin',
      values: { colorway: 'sage_bistro', accentColor: '', binWidth: 0.50, hasTrayStack: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Open Graphite Station',
      values: { colorway: 'matte_graphite', accentColor: '', binWidth: 0.80, hasTrayStack: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Glow Espresso Bin',
      values: { colorway: 'espresso_oak', accentColor: '#FF9E2C', binWidth: 0.66, hasTrayStack: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Wide Bistro Bin',
      values: { colorway: 'sage_bistro', accentColor: '#00E5FF', binWidth: 0.72, hasTrayStack: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_espresso_counter',
    'bistro_menu_chalkboard',
    'cafe_bistro_table',
    'wooden_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['espresso_oak', 'sage_bistro', 'matte_graphite'], 'espresso_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.50, 0.80, 0.62);
  const hasTrayStack = options.hasTrayStack !== undefined ? Boolean(options.hasTrayStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasTrayStack, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    espresso_oak: {
      wood: '#7E5233', steel: '#B8C4D0', brass: '#D4A24C', dark: '#31363E',
      tray: '#C94E3B', paper: '#F5ECDC', sleeve: '#C49A6C', glow: '#FF9E2C'
    },
    sage_bistro: {
      wood: '#5E7A67', steel: '#C4CDD6', brass: '#D9AE59', dark: '#363E3B',
      tray: '#E5B85C', paper: '#FAF5EA', sleeve: '#B98C5E', glow: '#FFF2A6'
    },
    matte_graphite: {
      wood: '#454C56', steel: '#AEB9C6', brass: '#C8A055', dark: '#242830',
      tray: '#2F6FD6', paper: '#F2EFE9', sleeve: '#B58B60', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.espresso_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = binWidth * S;
  const bodyD = 0.52 * S;
  const footH = 0.022 * S;
  const plinthH = 0.085 * S;
  const lowerH = 0.62 * S;
  const trimH = 0.024 * S;
  const chuteH = 0.29 * S;
  const deckThick = 0.036 * S;
  const railH = 0.095 * S;
  const backsplashH = 0.20 * S;
  const lowerY = footH + plinthH + lowerH * 0.5;
  const trimY = footH + plinthH + lowerH + trimH * 0.5;
  const chuteY = footH + plinthH + lowerH + trimH + chuteH * 0.5;
  const deckY = footH + plinthH + lowerH + trimH + chuteH + deckThick * 0.5;
  const deckTopY = footH + plinthH + lowerH + trimH + chuteH + deckThick;
  const doorW = bodyW - 0.076 * S;
  const doorH = lowerH - 0.068 * S;
  const chuteBorder = 0.046 * S;
  const flapW = bodyW - chuteBorder * 2 - 0.018 * S;
  const flapH = chuteH - chuteBorder * 2 - 0.016 * S;
  const flapHingeY = chuteY + chuteH * 0.5 - chuteBorder - 0.006 * S;

  const L = strictLayout({
    S, bodyW, bodyD, footH, plinthH, lowerH, trimH, chuteH, deckThick,
    railH, backsplashH, lowerY, trimY, chuteY, deckY, deckTopY,
    doorW, doorH, chuteBorder, flapW, flapH, flapHingeY,
    smooth: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matWood = makeMat('mat_bin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_bin_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.54, metalness: 0.20, microKind: 'rubber'
  });
  const matTray = makeMat('mat_bin_tray', 'primary_surface', {
    color: pal.tray, roughness: 0.42, metalness: 0.04
  });
  const matPaper = makeMat('mat_bin_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matSleeve = makeMat('mat_bin_sleeve', 'secondary_trim', {
    color: pal.sleeve, roughness: 0.82, metalness: 0.0, microKind: 'cork'
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.espresso_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_wood) matByName.mat_bin_wood.color.set(p.wood);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_bin_dark) matByName.mat_bin_dark.color.set(p.dark);
    if (matByName.mat_bin_tray) matByName.mat_bin_tray.color.set(p.tray);
    if (matByName.mat_bin_paper) matByName.mat_bin_paper.color.set(p.paper);
    if (matByName.mat_bin_sleeve) matByName.mat_bin_sleeve.color.set(p.sleeve);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.35);
    }
  });

  // 1. Leveling feet & recessed toe-kick plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S],
    [0.018 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bin_foot_${fTag}`, footGeo, matDark);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.068 * S), 0, sz * (L.bodyD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW - 0.044 * S, L.plinthH + 0.008 * S, L.bodyD - 0.044 * S, 0.010 * S, 2, L.smooth
  ));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Lower hollow service cabinet + removable inner waste liner
  const lowerGeo = makeRecessedPanel(
    L.bodyW, L.lowerH, L.bodyD, 0.038 * S, L.bodyD * 0.76, 0.014 * S, { upAxis: '+z' }
  );
  const lowerMesh = markNamedPart(makeMesh('bin_lower_cabinet', lowerGeo, matWood));
  lowerMesh.position.set(0, L.lowerY, 0);
  animGroup.add(lowerMesh);
  lowerGeo.dispose();

  const linerW = L.bodyW - 0.13 * S;
  const linerH = L.lowerH - 0.12 * S;
  const linerD = L.bodyD * 0.64;
  const linerGeo = makeRecessedPanel(linerW, linerH, linerD, 0.022 * S, linerH * 0.84, 0.010 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matDark));
  linerMesh.position.set(0, L.footH + L.plinthH + 0.038 * S + linerH * 0.5, 0.025 * S);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const bagRimGeo = makeRoundedBox(linerW + 0.014 * S, 0.026 * S, linerD + 0.014 * S, 0.010 * S, 2, 2.3);
  const bagRim = makeMesh('bin_liner_collar', bagRimGeo, matSteel);
  bagRim.position.set(0, L.footH + L.plinthH + 0.038 * S + linerH - 0.004 * S, 0.025 * S);
  animGroup.add(bagRim);
  bagRimGeo.dispose();

  // 3. Articulated lower front service door (hinged on -X viewer-left, swings outward -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -L.doorW * 0.5, L.lowerY, L.bodyD * 0.5 + 0.008 * S
  ], {
    role: 'service_door',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, -openAmount * 0.92, 0] });

  const doorPanelGeo = makeRecessedPanel(L.doorW, L.doorH, 0.026 * S, 0.040 * S, 0.011 * S, 0.008 * S, { upAxis: '+z' });
  const doorPanel = markNamedPart(makeMesh('bin_service_door', doorPanelGeo, matWood));
  doorPanel.position.set(L.doorW * 0.5, 0, 0.013 * S);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  const handleX = L.doorW - 0.056 * S;
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.16 * S, 0.018 * S, 0.007 * S, 2, 2.4));
  const handleBar = makeMesh('bin_door_handle', handleGeo, matBrass);
  handleBar.position.set(handleX, 0.06 * S, 0.052 * S);
  doorOffset.add(handleBar);
  handleGeo.dispose();

  for (const [si, sy] of [[1, 0.125 * S], [2, -0.005 * S]]) {
    makeStrutBetween(
      `bin_door_standoff_${si}`,
      [handleX, sy, 0.020 * S],
      [handleX, sy, 0.052 * S],
      0.007 * S, matBrass, { parent: doorOffset, embed: 0.006 * S }
    );
  }

  const lockGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.012 * S], [0.011 * S, 0.015 * S], [0, 0.015 * S]
  ], 10);
  const lockCyl = makeMesh('bin_door_lock', lockGeo, matSteel);
  lockCyl.rotation.x = Math.PI * 0.5;
  lockCyl.position.set(handleX, 0.185 * S, 0.022 * S);
  doorOffset.add(lockCyl);
  lockGeo.dispose();

  const hingeGeo = makeLatheProfile([
    [0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
  ], 8);
  for (const [hi, hy] of [[1, L.doorH * 0.34], [2, -L.doorH * 0.34]]) {
    const hinge = makeMesh(`bin_door_hinge_${hi}`, hingeGeo, matBrass);
    hinge.position.set(-L.doorW * 0.5 - 0.002 * S, L.lowerY + hy, L.bodyD * 0.5 + 0.008 * S);
    animGroup.add(hinge);
  }
  hingeGeo.dispose();

  // 4. Stainless divider trim & upper hollow waste chute bay
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.016 * S, L.trimH, L.bodyD + 0.016 * S, 0.007 * S, 2, 2.5
  ));
  const dividerMesh = markNamedPart(makeMesh('bin_mid_trim', dividerGeo, matSteel));
  dividerMesh.position.set(0, L.trimY, 0);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const chuteGeo = makeRecessedPanel(
    L.bodyW, L.chuteH, L.bodyD, L.chuteBorder, L.bodyD * 0.68, 0.012 * S, { upAxis: '+z' }
  );
  const chuteMesh = markNamedPart(makeMesh('bin_chute_housing', chuteGeo, matWood));
  chuteMesh.position.set(0, L.chuteY, 0);
  animGroup.add(chuteMesh);
  chuteGeo.dispose();

  // 5. Hinged stainless push-flap inside upper chute (swings inward +X into hollow cavity)
  const flapPivot = markNamedPart(mountPivotAtLocal('chute_flap_pivot', animGroup, [
    0, L.flapHingeY, L.bodyD * 0.5 - 0.014 * S
  ], {
    role: 'chute_flap',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'chute_flap_offset', { rot: [openAmount * 0.85, 0, 0] });

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, 0.018 * S, 0.006 * S, 2, 2.5));
  const flapMesh = markNamedPart(makeMesh('bin_push_flap', flapGeo, matSteel));
  flapMesh.position.set(0, -L.flapH * 0.5, 0);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const pushLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW * 0.52, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const pushLip = makeMesh('bin_flap_push_bar', pushLipGeo, matBrass);
  pushLip.position.set(0, -L.flapH * 0.78, 0.012 * S);
  flapOffset.add(pushLip);
  pushLipGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FAF5EA';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.44, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('WASTE & CUPS', w * 0.5, h * 0.76, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.15 });
  mountSurfaceDecal('bin_flap_label', flapMesh, matPushDecal, [L.flapW * 0.68, L.flapH * 0.56], {
    face: '+z',
    offsetUV: [0, 0.014 * S],
    surfaceOffset: 0.0045 * S,
    parent: flapOffset
  });

  // 6. Top tray-return deck, under-lip LED strip, 3-sided tray guard rails & backsplash signage
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.036 * S, L.deckThick, L.bodyD + 0.036 * S, 0.014 * S, 2, L.smooth
  ));
  const deckMesh = markNamedPart(makeMesh('bin_tray_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const ledGeo = makeRoundedBox(L.flapW * 0.82, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('bin_chute_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.deckY - L.deckThick * 0.5 - 0.004 * S, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const railX = L.bodyW * 0.5 + 0.002 * S;
  const railFrontZ = L.bodyD * 0.5 - 0.035 * S;
  const railBackZ = -L.bodyD * 0.5 + 0.010 * S;
  const railTopY = L.deckTopY + L.railH;
  for (const sgn of [-1, 1]) {
    const rTag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `bin_rail_post_f_${rTag}`,
      [sgn * railX, L.deckTopY, railFrontZ],
      [sgn * railX, railTopY, railFrontZ],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
    );
    makeStrutBetween(
      `bin_rail_post_b_${rTag}`,
      [sgn * railX, L.deckTopY, railBackZ],
      [sgn * railX, railTopY, railBackZ],
      0.011 * S, matBrass, { parent: animGroup, embed: 0.010 * S }
    );
    makeStrutBetween(
      `bin_rail_bar_${rTag}`,
      [sgn * railX, railTopY - 0.008 * S, railFrontZ],
      [sgn * railX, railTopY - 0.008 * S, railBackZ],
      0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
    );
  }
  makeStrutBetween(
    'bin_rail_bar_back',
    [-railX, railTopY - 0.008 * S, railBackZ],
    [railX, railTopY - 0.008 * S, railBackZ],
    0.010 * S, matBrass, { parent: animGroup, embed: 0.008 * S }
  );

  // Raised backsplash header with THANK YOU graphic plaque
  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.012 * S, L.backsplashH, 0.032 * S, 0.012 * S, 2, L.smooth
  ));
  const splashMesh = markNamedPart(makeMesh('bin_backsplash_header', splashGeo, matWood));
  splashMesh.position.set(0, L.deckTopY + L.backsplashH * 0.5 - 0.006 * S, -L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 0.84, L.backsplashH * 0.72, 0.016 * S, 0.006 * S, 1, 2.5
  ));
  const plaqueMesh = makeMesh('bin_header_plaque', plaqueGeo, matDark);
  mountOnBounds(plaqueMesh, splashMesh, '+z', 0.003 * S, [0, 0.004 * S, 0], animGroup);
  plaqueGeo.dispose();

  const matHeaderDecal = makeCanvasDecal('mat_bin_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Coffee cup icon on left
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 40); ctx2d.lineTo(82, 40); ctx2d.lineTo(76, 94); ctx2d.lineTo(52, 94);
    ctx2d.closePath(); ctx2d.fill();
    ctx2d.fillRect(42, 32, 44, 8);
    // Text
    ctx2d.fillStyle = '#FAF5EA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('THANK YOU', w * 0.55, h * 0.40, w - 140);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('PLEASE RETURN TRAYS', w * 0.55, h * 0.74, w - 140);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('bin_header_sign', plaqueMesh, matHeaderDecal, [L.bodyW * 0.78, L.backsplashH * 0.60], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Asymmetric side napkin caddy (+X) & brass bag hook (-X)
  const caddyGeo = makeRecessedPanel(0.11 * S, 0.15 * S, 0.17 * S, 0.014 * S, 0.12 * S, 0.006 * S, { upAxis: '+y' });
  const caddyMesh = markNamedPart(makeMesh('bin_side_napkin_caddy', caddyGeo, matSteel));
  caddyMesh.position.set(L.bodyW * 0.5 + 0.052 * S, L.chuteY - 0.015 * S, 0.04 * S);
  animGroup.add(caddyMesh);
  caddyGeo.dispose();

  const napkinGeo = makeRoundedBox(0.068 * S, 0.13 * S, 0.125 * S, 0.008 * S, 2, 2.3);
  const napkinMesh = makeMesh('bin_napkin_stack', napkinGeo, matPaper);
  napkinMesh.position.set(L.bodyW * 0.5 + 0.052 * S, L.chuteY + 0.012 * S, 0.04 * S);
  napkinMesh.rotation.z = -0.05;
  animGroup.add(napkinMesh);
  napkinGeo.dispose();

  const hookBaseGeo = makeRoundedBox(0.016 * S, 0.075 * S, 0.048 * S, 0.006 * S, 1, 2.5);
  const hookBase = makeMesh('bin_side_hook_plate', hookBaseGeo, matBrass);
  hookBase.position.set(-L.bodyW * 0.5 - 0.006 * S, L.chuteY - 0.02 * S, 0.06 * S);
  animGroup.add(hookBase);
  hookBaseGeo.dispose();
  makeStrutBetween(
    'bin_side_hook_pin',
    [-L.bodyW * 0.5 - 0.008 * S, L.chuteY - 0.032 * S, 0.06 * S],
    [-L.bodyW * 0.5 - 0.048 * S, L.chuteY - 0.012 * S, 0.06 * S],
    0.008 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
  );

  // 8. Back 3/4 detail: recessed service panel, louvered vents & wall bumper rail (-Z)
  const rearPanelGeo = makeRecessedPanel(
    L.bodyW * 0.78, L.lowerH * 0.72, 0.022 * S, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }
  );
  const rearPanel = markNamedPart(makeMesh('bin_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(0, L.lowerY, -L.bodyD * 0.5 - 0.007 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.56, 0.014 * S, 0.020 * S, 0.004 * S, 1, 2.6);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`bin_rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.lowerY + (0.12 - li * 0.055) * S, -L.bodyD * 0.5 - 0.014 * S);
    louver.rotation.x = 0.36;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  makeStrutBetween(
    'bin_rear_bumper_rail',
    [-L.bodyW * 0.42, L.footH + L.plinthH + 0.05 * S, -L.bodyD * 0.5 - 0.022 * S],
    [L.bodyW * 0.42, L.footH + L.plinthH + 0.05 * S, -L.bodyD * 0.5 - 0.022 * S],
    0.012 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
  );
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `bin_rear_bumper_arm_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * L.bodyW * 0.38, L.footH + L.plinthH + 0.05 * S, -L.bodyD * 0.5 + 0.008 * S],
      [sgn * L.bodyW * 0.38, L.footH + L.plinthH + 0.05 * S, -L.bodyD * 0.5 - 0.022 * S],
      0.010 * S, matSteel, { parent: animGroup, embed: 0.008 * S }
    );
  }

  // 9. Optional stacked serving trays & takeaway coffee cup on tray deck
  let trayStackTopY = L.deckTopY;
  if (hasTrayStack) {
    const trayW = L.bodyW * 0.78;
    const trayD = L.bodyD * 0.70;
    const trayH = 0.022 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, trayH * 0.62, 0.006 * S, { upAxis: '+y' });
    for (let ti = 0; ti < 3; ti++) {
      const tray = markNamedPart(makeMesh(`bin_serving_tray_${ti + 1}`, trayGeo, matTray));
      const yPos = L.deckTopY + trayH * 0.5 + ti * (trayH - 0.003 * S);
      tray.position.set((rand() - 0.5) * 0.018 * S, yPos, 0.02 * S + (rand() - 0.5) * 0.014 * S);
      tray.rotation.y = (rand() - 0.5) * 0.08;
      animGroup.add(tray);
      trayStackTopY = yPos + trayH * 0.5;
    }
    trayGeo.dispose();

    const cupBaseY = trayStackTopY - 0.010 * S;
    const cupX = L.bodyW * 0.14;
    const cupZ = 0.05 * S;
    const cupGeo = makeLatheProfile([
      [0, 0], [0.027 * S, 0], [0.038 * S, 0.105 * S], [0.041 * S, 0.108 * S], [0, 0.108 * S]
    ], 12);
    const cupMesh = markNamedPart(makeMesh('bin_coffee_cup', cupGeo, matPaper));
    cupMesh.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const sleeveGeo = makeLatheProfile([
      [0, 0.032 * S], [0.033 * S, 0.032 * S], [0.037 * S, 0.078 * S], [0, 0.078 * S]
    ], 12);
    const sleeveMesh = makeMesh('bin_coffee_sleeve', sleeveGeo, matSleeve);
    sleeveMesh.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0.104 * S], [0.043 * S, 0.104 * S], [0.043 * S, 0.114 * S],
      [0.036 * S, 0.126 * S], [0.028 * S, 0.128 * S], [0, 0.128 * S]
    ], 12);
    const cupLid = makeMesh('bin_coffee_lid', lidGeo, matDark);
    cupLid.position.set(cupX, cupBaseY, cupZ);
    animGroup.add(cupLid);
    lidGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('tabletop_center', animGroup, [0, L.deckTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, trayStackTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.lowerY, 0.025 * S], [0, 0, 0], {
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