// Asset: cafe_espresso_machine | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Commercial Italian dual/single-group cafe espresso machine with articulated brew lever, steam wand, and sliding drip tray.
// Style: vinyl_chibi stylized hardware with 5-tier PBR lacquer, chrome, walnut, rubber, porcelain, and warm night LEDs.

export const meta = {
  id: 'cafe_espresso_machine',
  name: 'Cafe Espresso Machine',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'counter',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_counter', 'interactive_appliance', 'brew_station', 'customizable_colorway'],
  sceneTags: ['cafe', 'espresso', 'coffee', 'machine', 'barista', 'retro_tech', 'prop', 'appliance'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary left/center drip grate slot for espresso demitasse or latte cup',
    slot_2: 'Secondary right drip grate slot for second espresso cup on dual-group builds',
    top_stack: 'Top cup-warmer tray center for stacking preheated ceramic cups or saucers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'milano_crimson',
      options: ['milano_crimson', 'espresso_brass', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    groupHeads: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasCupWarmerSet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    brewLeverPull: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Milano Dual-Group Cafe',
      values: { colorway: 'milano_crimson', accentColor: '', groupHeads: 2, hasCupWarmerSet: true, brewLeverPull: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single-Group Home Bar',
      values: { colorway: 'mint_retro', accentColor: '', groupHeads: 1, hasCupWarmerSet: false, brewLeverPull: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Brass Roastery',
      values: { colorway: 'espresso_brass', accentColor: '', groupHeads: 2, hasCupWarmerSet: true, brewLeverPull: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Espresso Bar',
      values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', groupHeads: 2, hasCupWarmerSet: true, brewLeverPull: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Single-Group Studio',
      values: { colorway: 'mint_retro', accentColor: '#00E5FF', groupHeads: 1, hasCupWarmerSet: true, brewLeverPull: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_coffee_grinder',
    'ceramic_latte_cup_set',
    'pastry_display_case',
    'barista_knock_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['milano_crimson', 'espresso_brass', 'mint_retro'], 'milano_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const groupHeads = clampInt(options.groupHeads, 1, 2, 2);
  const hasCupWarmerSet = options.hasCupWarmerSet !== undefined ? Boolean(options.hasCupWarmerSet) : true;
  const brewLeverPull = clamp(options.brewLeverPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, groupHeads, hasCupWarmerSet, brewLeverPull, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    milano_crimson: { enamel: '#B82E3A', chrome: '#CFD8E2', brass: '#D4A24C', dark: '#2F343D', wood: '#7C4D2B', ceramic: '#FFF6E5', glow: '#FF9E2C' },
    espresso_brass: { enamel: '#2D323B', chrome: '#C5CFD9', brass: '#DFAB4E', dark: '#1F2329', wood: '#6A3E21', ceramic: '#F5EBD8', glow: '#FFB347' },
    mint_retro:     { enamel: '#5FA899', chrome: '#D5DEE7', brass: '#D6A654', dark: '#363E47', wood: '#9C6B3F', ceramic: '#FFF9F0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.milano_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyW = (groupHeads === 2 ? 0.68 : 0.44) * S;
  const bodyH = 0.44 * S;
  const bodyD = 0.48 * S;
  const footH = 0.036 * S;
  const plinthH = 0.052 * S;
  const rearD = 0.27 * S;
  const trayD = 0.21 * S;
  const trayH = 0.064 * S;
  const hoodH = 0.145 * S;
  const hoodD = 0.45 * S;
  const hoodY = footH + bodyH - hoodH * 0.5;
  const deckY = footH + bodyH;
  const bayFloorY = footH + trayH;
  const traySlideMax = 0.075 * S;
  const rGauge = 0.036 * S;

  const L = strictLayout({
    S, groupHeads, hasCupWarmerSet: hasCupWarmerSet ? 1 : 0,
    bodyW, bodyH, bodyD, footH, plinthH, rearD, trayD, trayH,
    hoodH, hoodD, hoodY, deckY, bayFloorY, traySlideMax, rGauge,
    smoothness: clamp(roleProfile.smoothness, 2.15, 2.65, 2.35)
  });

  const matEnamel = makeMat('mat_espresso_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.30, metalness: 0.12, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.14
  });
  const matChrome = makeMat('mat_espresso_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_espresso_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDark = makeMat('mat_espresso_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.32, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_espresso_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matRubber = makeMat('mat_espresso_rubber', 'secondary_trim', {
    color: '#25282E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_espresso_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.36, metalness: 0.02
  });
  const matCrema = makeMat('mat_espresso_crema', 'organic_skin', {
    color: '#5C3216', roughness: 0.14, metalness: 0.04
  });
  const matGlow = makeMat('mat_espresso_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.milano_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_espresso_enamel) matByName.mat_espresso_enamel.color.set(p.enamel);
    if (matByName.mat_espresso_chrome) matByName.mat_espresso_chrome.color.set(p.chrome);
    if (matByName.mat_espresso_brass) matByName.mat_espresso_brass.color.set(p.brass);
    if (matByName.mat_espresso_dark) matByName.mat_espresso_dark.color.set(p.dark);
    if (matByName.mat_espresso_wood) matByName.mat_espresso_wood.color.set(p.wood);
    if (matByName.mat_espresso_ceramic) matByName.mat_espresso_ceramic.color.set(p.ceramic);
    if (matByName.mat_espresso_glow) {
      matByName.mat_espresso_glow.color.set(g);
      setDayEmissive(matByName.mat_espresso_glow, g, 0.22);
      setNightEmissive(matByName.mat_espresso_glow, g, 1.45);
    }
  });

  // 1. Feet & Lower Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S], [0.018 * S, 0.020 * S],
    [0.022 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`espresso_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.065 * S), 0, sz * (L.bodyD * 0.5 - 0.075 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.bodyW - 0.024 * S, L.plinthH, L.bodyD - 0.04 * S, 0.014 * S, 2, L.smoothness);
  const plinth = markNamedPart(makeMesh('espresso_base_plinth', plinthGeo, matDark));
  plinth.position.set(0, L.footH + L.plinthH * 0.5, -0.01 * S);
  animGroup.add(plinth);
  plinthGeo.dispose();

  // 2. Rear Boiler Housing & Back Splash Panel
  const rearZ = -L.bodyD * 0.5 + L.rearD * 0.5;
  const rearH = L.bodyH - L.plinthH * 0.5;
  const rearCoreGeo = makeRoundedBox(L.bodyW - 0.036 * S, rearH, L.rearD, 0.022 * S, 2, L.smoothness, 0.97);
  const rearCore = markNamedPart(makeMesh('espresso_boiler_housing', rearCoreGeo, matChrome));
  rearCore.position.set(0, L.footH + L.plinthH * 0.5 + rearH * 0.5, rearZ);
  animGroup.add(rearCore);
  rearCoreGeo.dispose();

  const splashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.08 * S, L.bodyH - L.hoodH - L.trayH + 0.02 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const splashMesh = makeMesh('espresso_brew_backsplash', splashGeo, matChrome);
  splashMesh.position.set(0, L.bayFloorY + (L.bodyH - L.hoodH - L.trayH) * 0.5, rearZ + L.rearD * 0.5 + 0.004 * S);
  animGroup.add(splashMesh);
  splashGeo.dispose();

  // 3. Upper Cantilevered Group Hood & Front Control Fascia
  const hoodZ = -L.bodyD * 0.5 + L.hoodD * 0.5;
  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, L.hoodH, L.hoodD, 0.020 * S, 2, L.smoothness));
  const hoodMesh = markNamedPart(makeMesh('espresso_upper_hood', hoodGeo, matChrome));
  hoodMesh.position.set(0, L.hoodY, hoodZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const fasciaH = L.hoodH * 0.72;
  const fasciaD = 0.026 * S;
  const fasciaZ = hoodZ + L.hoodD * 0.5 + 0.004 * S;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.072 * S, fasciaH, fasciaD, 0.008 * S, 2, 2.5));
  const fasciaMesh = markNamedPart(makeMesh('espresso_control_fascia', fasciaGeo, matDark));
  fasciaMesh.position.set(0, L.hoodY + 0.004 * S, fasciaZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  // Localized under-hood warm LED strip (<= 10% emissive accent)
  const ledStrip = makeMesh('espresso_bay_led_strip', makeRoundedBox(L.bodyW * 0.58, 0.010 * S, 0.018 * S, 0.004 * S, 1, 2.4), matGlow, false);
  ledStrip.position.set(0, L.hoodY - L.hoodH * 0.5 - 0.002 * S, rearZ + L.rearD * 0.5 + 0.036 * S);
  animGroup.add(ledStrip);

  // 4. Sculpted Retro-Italian Side Cheeks (Left & Right, Enamel)
  const cheekPts = [
    [-L.bodyD * 0.5 + 0.006 * S, L.footH + 0.018 * S],
    [L.bodyD * 0.5 - 0.045 * S, L.footH + 0.018 * S],
    [L.bodyD * 0.5 - 0.055 * S, L.bayFloorY + 0.022 * S],
    [rearZ + L.rearD * 0.5 + 0.024 * S, L.bayFloorY + 0.036 * S],
    [rearZ + L.rearD * 0.5 + 0.036 * S, L.hoodY - L.hoodH * 0.5 - 0.010 * S],
    [hoodZ + L.hoodD * 0.5 + 0.014 * S, L.hoodY - L.hoodH * 0.5 + 0.016 * S],
    [hoodZ + L.hoodD * 0.5 + 0.004 * S, L.deckY - 0.008 * S],
    [-L.bodyD * 0.5 + 0.016 * S, L.deckY - 0.008 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.020 * S, bevelSegments: 2
  }));
  const trimStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, L.hoodD - 0.06 * S, 0.005 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`espresso_side_cheek_${tag}`, cheekGeo, matEnamel));
    cheek.position.set(sgn * (L.bodyW * 0.5 - 0.008 * S), 0, 0);
    animGroup.add(cheek);

    const trim = makeMesh(`espresso_side_trim_${tag}`, trimStripGeo, matBrass);
    trim.position.set(sgn * (L.bodyW * 0.5 + 0.012 * S), L.hoodY, hoodZ);
    animGroup.add(trim);
  }
  cheekGeo.dispose(); trimStripGeo.dispose();

  // 5. Back 3/4 Polish: Rear Louvered Vent Panel, Retro Emblem Decal, Power Cord
  const rearVentFrame = markNamedPart(makeMesh('espresso_rear_vent_panel',
    makeRecessedPanel(L.bodyW * 0.64, L.bodyH * 0.56, 0.026 * S, 0.024 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' }), matEnamel));
  rearVentFrame.position.set(0, L.footH + L.bodyH * 0.50, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearVentFrame);

  const slatGeo = makeRoundedBox(L.bodyW * 0.48, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const slat = makeMesh(`espresso_rear_slat_${i + 1}`, slatGeo, matDark);
    slat.position.set(0, L.footH + L.bodyH * 0.34 + i * 0.032 * S, -L.bodyD * 0.5 - 0.006 * S);
    slat.rotation.x = 0.25;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_espresso_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DFAB4E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MILANO 1961', w * 0.5, h * 0.42, w - 40);
    ctx2d.fillStyle = '#DFAB4E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('ESPRESSO', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('espresso_rear_emblem', rearVentFrame, matRearBadge, [0.22 * S, 0.095 * S], {
    face: '-z',
    offsetUV: [0, 0.068 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const cordGeo = makeTaperedTube([
    [L.bodyW * 0.24, L.footH + 0.055 * S, -L.bodyD * 0.5 + 0.01 * S],
    [L.bodyW * 0.26, L.footH + 0.040 * S, -L.bodyD * 0.5 - 0.042 * S],
    [L.bodyW * 0.22, L.footH * 0.65, -L.bodyD * 0.5 - 0.065 * S],
    [L.bodyW * 0.14, 0.010 * S, -L.bodyD * 0.5 - 0.050 * S]
  ], 0.009 * S, 12, 8);
  animGroup.add(makeMesh('espresso_power_cord', cordGeo, matRubber));
  cordGeo.dispose();

  // 6. Top Cup-Warmer Deck & Chrome Perimeter Guard Rail
  const warmerDeck = markNamedPart(makeMesh('espresso_warmer_deck',
    makeRecessedPanel(L.bodyW - 0.072 * S, 0.024 * S, L.hoodD - 0.06 * S, 0.022 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }), matChrome));
  warmerDeck.position.set(0, L.deckY + 0.006 * S, hoodZ);
  animGroup.add(warmerDeck);

  const railY = L.deckY + 0.052 * S;
  const railHalfW = L.bodyW * 0.5 - 0.044 * S;
  const railRearZ = -L.bodyD * 0.5 + 0.042 * S;
  const railFrontZ = hoodZ + L.hoodD * 0.5 - 0.048 * S;
  const railGeo = makeTaperedTube([
    [-railHalfW, railY, railFrontZ],
    [-railHalfW, railY, railRearZ],
    [railHalfW, railY, railRearZ],
    [railHalfW, railY, railFrontZ]
  ], 0.0075 * S, 24, 8);
  animGroup.add(markNamedPart(makeMesh('espresso_warmer_rail', railGeo, matBrass)));
  railGeo.dispose();

  const postPts = [
    [-railHalfW, railFrontZ], [-railHalfW, railRearZ], [0, railRearZ],
    [railHalfW, railRearZ], [railHalfW, railFrontZ]
  ];
  for (const [pIdx, [px, pz]] of postPts.entries()) {
    makeStrutBetween(`espresso_rail_post_${pIdx + 1}`, [px, L.deckY - 0.006 * S, pz], [px, railY + 0.004 * S, pz], 0.0065 * S, matChrome, { parent: animGroup });
  }

  // 7. Articulated Sliding Drip Tray (prismatic_slide) & Slatted Grate
  const trayPivotZ = L.bodyD * 0.5 - L.trayD * 0.5 + 0.022 * S;
  const dripTrayPivot = markNamedPart(mountPivotAtLocal('drip_tray_pivot', animGroup, [0, L.footH + L.trayH * 0.5, trayPivotZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.traySlideMax] },
    defaultOpenRatio: brewLeverPull * 0.35
  }));
  const dripTrayOffset = makeOffsetGroup(dripTrayPivot, 'drip_tray_offset', {
    pos: [0, 0, brewLeverPull * 0.35 * L.traySlideMax]
  });

  const trayBasin = markNamedPart(makeMesh('espresso_drip_basin',
    makeRecessedPanel(L.bodyW - 0.048 * S, L.trayH, L.trayD, 0.020 * S, L.trayH * 0.72, 0.008 * S, { upAxis: '+y' }), matChrome));
  dripTrayOffset.add(trayBasin);

  const grateFrame = makeMesh('espresso_drip_grate_frame',
    makeRoundedBox(L.bodyW - 0.088 * S, 0.010 * S, L.trayD - 0.044 * S, 0.004 * S, 1, 2.5), matDark);
  grateFrame.position.set(0, L.trayH * 0.5 - 0.010 * S, 0);
  dripTrayOffset.add(grateFrame);

  const grateSlatCount = groupHeads === 2 ? 7 : 5;
  const grateSlatGeo = makeRoundedBox(L.bodyW - 0.098 * S, 0.007 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < grateSlatCount; i++) {
    const t = grateSlatCount > 1 ? (i / (grateSlatCount - 1)) - 0.5 : 0;
    const gSlat = makeMesh(`espresso_grate_slat_${i + 1}`, grateSlatGeo, matChrome);
    gSlat.position.set(0, L.trayH * 0.5 - 0.002 * S, t * (L.trayD - 0.072 * S));
    dripTrayOffset.add(gSlat);
  }
  grateSlatGeo.dispose();

  // 8. Dual Pressure Gauges (Circular 256px Decals + Chrome Bezels) & Control Buttons
  const matGaugeDecal = makeCanvasDecal('mat_espresso_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
    ctx2d.fillStyle = '#FFF9ED';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, Math.PI * 0.78, Math.PI * 2.22);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.38, Math.PI * 1.72);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.72, Math.PI * 1.82, Math.PI * 2.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#22262E';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy + rad * 0.44, rad * 0.9);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#22262E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.10 });

  const gaugeOffsets = groupHeads === 2 ? [-0.052 * S, 0.052 * S] : [0];
  const bezelGeo = new THREE.TorusGeometry(L.rGauge * 0.94, 0.0055 * S, 8, 18);
  for (const [gi, gx] of gaugeOffsets.entries()) {
    const bezel = markNamedPart(makeMesh(`espresso_gauge_bezel_${gi + 1}`, bezelGeo, matBrass));
    bezel.position.set(gx, L.hoodY + 0.008 * S, fasciaZ + fasciaD * 0.5 + 0.005 * S);
    animGroup.add(bezel);

    mountSurfaceDecal(`espresso_gauge_dial_${gi + 1}`, fasciaMesh, matGaugeDecal, [L.rGauge * 1.50, L.rGauge * 1.50], {
      face: '+z',
      shape: 'circle',
      offsetUV: [gx, 0.004 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  bezelGeo.dispose();

  // Control status LEDs & brew buttons
  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.018 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const ledGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const groupXList = groupHeads === 2 ? [-0.155 * S, 0.155 * S] : [0];
  for (const [gi, gx] of groupXList.entries()) {
    const bx = groupHeads === 2 ? gx : -0.105 * S;
    const btn = makeMesh(`espresso_brew_button_${gi + 1}`, btnGeo, matChrome);
    btn.position.set(bx, L.hoodY + 0.016 * S, fasciaZ + fasciaD * 0.5 + 0.006 * S);
    const led = makeMesh(`espresso_status_led_${gi + 1}`, ledGeo, matGlow, false);
    led.position.set(bx, L.hoodY - 0.014 * S, fasciaZ + fasciaD * 0.5 + 0.006 * S);
    animGroup.add(btn, led);
  }
  btnGeo.dispose(); ledGeo.dispose();

  // 9. E61 Group Heads & Locked Portafilters (1 or 2)
  const groupZ = hoodZ + L.hoodD * 0.5 - 0.075 * S;
  const bellGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.044 * S, 0.018 * S], [0.038 * S, 0.056 * S],
    [0.048 * S, 0.088 * S], [0.044 * S, 0.106 * S], [0, 0.106 * S]
  ], 16);
  const basketGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.038 * S, 0.016 * S], [0.042 * S, 0.044 * S],
    [0.046 * S, 0.048 * S], [0, 0.048 * S]
  ], 14);
  const handleGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.011 * S, 0.032 * S], [0.017 * S, 0.085 * S],
    [0.015 * S, 0.128 * S], [0.009 * S, 0.136 * S], [0, 0.136 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.014 * S, 0.024 * S], [0, 0.024 * S]
  ], 10);

  for (const [gi, gx] of groupXList.entries()) {
    const tag = gi + 1;
    const bellTopY = L.hoodY - L.hoodH * 0.5 + 0.012 * S;
    const bell = markNamedPart(makeMesh(`espresso_group_head_${tag}`, bellGeo, matChrome));
    bell.position.set(gx, bellTopY - 0.098 * S, groupZ);
    animGroup.add(bell);

    const basketY = bellTopY - 0.138 * S;
    const basket = markNamedPart(makeMesh(`espresso_portafilter_basket_${tag}`, basketGeo, matChrome));
    basket.position.set(gx, basketY, groupZ);
    animGroup.add(basket);

    // Dual espresso spouts
    for (const ss of [-1, 1]) {
      const spoutGeo = makeTaperedTube([
        [gx, basketY + 0.006 * S, groupZ],
        [gx + ss * 0.016 * S, basketY - 0.012 * S, groupZ],
        [gx + ss * 0.018 * S, basketY - 0.026 * S, groupZ]
      ], [0.0065 * S, 0.0055 * S, 0.0042 * S], 8, 8);
      animGroup.add(makeMesh(`espresso_spout_${tag}_${ss > 0 ? 'l' : 'r'}`, spoutGeo, matBrass));
      spoutGeo.dispose();
    }

    // Portafilter collar & turned walnut handle pointing forward (+Z)
    const yawSplay = groupHeads === 2 ? (gi === 0 ? -0.14 : 0.14) : 0.08;
    const pfGroup = new THREE.Group();
    pfGroup.name = `espresso_portafilter_handle_grp_${tag}`;
    pfGroup.position.set(gx, basketY + 0.024 * S, groupZ + 0.036 * S);
    pfGroup.rotation.set(Math.PI * 0.5 + 0.12, yawSplay, 0);
    const collar = makeMesh(`espresso_pf_collar_${tag}`, collarGeo, matBrass);
    const handle = markNamedPart(makeMesh(`espresso_pf_handle_${tag}`, handleGeo, matWood));
    handle.position.set(0, 0.020 * S, 0);
    pfGroup.add(collar, handle);
    animGroup.add(pfGroup);
  }
  bellGeo.dispose(); basketGeo.dispose(); handleGeo.dispose(); collarGeo.dispose();

  // 10. Articulated Mechanical Brew Lever (Primary Hinge Joint)
  const leverX = groupHeads === 2 ? groupXList[1] + 0.056 * S : 0.056 * S;
  const leverY = L.hoodY - L.hoodH * 0.5 - 0.026 * S;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, groupZ], {
    role: 'brew_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: brewLeverPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [brewLeverPull * 1.15, 0, 0]
  });

  const leverHub = makeMesh('espresso_lever_hub', makeRoundedBox(0.026 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.4), matBrass);
  leverOffset.add(leverHub);
  makeStrutBetween('espresso_lever_arm', [0, 0, 0], [0.012 * S, 0.048 * S, 0.072 * S], 0.006 * S, matChrome, { parent: leverOffset });
  const leverKnobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0.004 * S], [0.018 * S, 0.018 * S], [0.014 * S, 0.034 * S], [0, 0.038 * S]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('espresso_lever_knob', leverKnobGeo, matWood));
  leverKnob.position.set(0.012 * S, 0.048 * S, 0.072 * S);
  leverKnob.rotation.x = 0.72;
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 11. Articulated Steam Wand (Left) & Hot Water Tap (Right) + Rotary Valve Knobs
  const valveKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.026 * S, 0.014 * S], [0.028 * S, 0.032 * S], [0.020 * S, 0.038 * S], [0, 0.038 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const vKnob = markNamedPart(makeMesh(`espresso_valve_knob_${sgn > 0 ? 'l' : 'r'}`, valveKnobGeo, matRubber));
    vKnob.rotation.x = Math.PI * 0.5;
    vKnob.position.set(sgn * (L.bodyW * 0.5 - 0.074 * S), L.hoodY - 0.004 * S, fasciaZ + fasciaD * 0.5 + 0.004 * S);
    animGroup.add(vKnob);

    const vCap = makeMesh(`espresso_valve_cap_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.006 * S, 10), matBrass);
    vCap.rotation.x = Math.PI * 0.5;
    vCap.position.set(sgn * (L.bodyW * 0.5 - 0.074 * S), L.hoodY - 0.004 * S, fasciaZ + fasciaD * 0.5 + 0.042 * S);
    animGroup.add(vCap);
  }
  valveKnobGeo.dispose();

  const wandOriginX = L.bodyW * 0.5 - 0.076 * S;
  const wandOriginY = L.hoodY - L.hoodH * 0.5 + 0.006 * S;
  const wandOriginZ = groupZ - 0.010 * S;
  const steamWandPivot = markNamedPart(mountPivotAtLocal('steam_wand_pivot', animGroup, [wandOriginX, wandOriginY, wandOriginZ], {
    role: 'steam_wand',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-28, 28] },
    defaultOpenRatio: brewLeverPull * 0.4
  }));
  const steamWandOffset = makeOffsetGroup(steamWandPivot, 'steam_wand_offset', {
    rot: [brewLeverPull * 0.28, 0, brewLeverPull * 0.18]
  });

  const wandBall = makeMesh('espresso_steam_balljoint', new THREE.SphereGeometry(0.015 * S, 10, 8), matBrass);
  const wandTubeGeo = makeTaperedTube([
    [0, 0, 0],
    [0.018 * S, -0.055 * S, 0.020 * S],
    [0.026 * S, -0.125 * S, 0.042 * S],
    [0.014 * S, -0.168 * S, 0.056 * S]
  ], [0.0055 * S, 0.0055 * S, 0.0052 * S, 0.0068 * S], 14, 8);
  const wandTube = markNamedPart(makeMesh('espresso_steam_wand', wandTubeGeo, matChrome));
  const wandGrip = makeMesh('espresso_steam_grip', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 10), matRubber);
  wandGrip.position.set(0.018 * S, -0.058 * S, 0.020 * S);
  wandGrip.rotation.set(0.32, 0, 0.16);
  steamWandOffset.add(wandBall, wandTube, wandGrip);
  wandTubeGeo.dispose();

  // Right-side hot water dispenser spout
  const waterX = -(L.bodyW * 0.5 - 0.076 * S);
  const waterTubeGeo = makeTaperedTube([
    [waterX, wandOriginY + 0.008 * S, wandOriginZ],
    [waterX - 0.010 * S, wandOriginY - 0.052 * S, wandOriginZ + 0.014 * S],
    [waterX - 0.012 * S, wandOriginY - 0.095 * S, wandOriginZ + 0.016 * S]
  ], [0.006 * S, 0.0055 * S, 0.009 * S], 10, 8);
  animGroup.add(makeMesh('espresso_hot_water_spout', waterTubeGeo, matChrome));
  waterTubeGeo.dispose();

  // 12. Optional Porcelain Cups on Drip Grate & Top Warmer Deck (hasCupWarmerSet)
  if (hasCupWarmerSet) {
    const cupGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.028 * S, 0.016 * S], [0.034 * S, 0.054 * S],
      [0.030 * S, 0.054 * S], [0.024 * S, 0.012 * S], [0, 0.012 * S]
    ], 14);
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.052 * S, 0.010 * S], [0.048 * S, 0.013 * S], [0, 0.006 * S]
    ], 14);
    const cupHandleGeo = makeTaperedTube([
      [0.028 * S, 0.044 * S, 0], [0.044 * S, 0.040 * S, 0], [0.042 * S, 0.022 * S, 0], [0.025 * S, 0.018 * S, 0]
    ], 0.0045 * S, 10, 8);
    const cremaGeo = new THREE.CylinderGeometry(0.029 * S, 0.028 * S, 0.006 * S, 12);

    // Demitasse cup(s) sitting cleanly on the sliding drip tray grate
    for (const [ci, cx] of groupXList.entries()) {
      const cupGrp = new THREE.Group();
      cupGrp.name = `espresso_drip_cup_${ci + 1}`;
      cupGrp.position.set(cx, L.trayH * 0.5 + 0.001 * S, groupZ - trayPivotZ);
      cupGrp.rotation.y = (ci === 0 ? -0.45 : 0.55) + (rand() - 0.5) * 0.12;
      const saucer = makeMesh(`espresso_saucer_${ci + 1}`, saucerGeo, matCeramic);
      const cup = markNamedPart(makeMesh(`espresso_demitasse_${ci + 1}`, cupGeo, matCeramic));
      cup.position.y = 0.005 * S;
      const cHandle = makeMesh(`espresso_cup_handle_${ci + 1}`, cupHandleGeo, matCeramic);
      cHandle.position.y = 0.005 * S;
      const crema = makeMesh(`espresso_crema_${ci + 1}`, cremaGeo, matCrema);
      crema.position.y = 0.046 * S;
      cupGrp.add(saucer, cup, cHandle, crema);
      dripTrayOffset.add(cupGrp);
    }

    // Preheated inverted porcelain cups stacked on the top warmer deck
    const warmSpots = groupHeads === 2
      ? [[-0.17 * S, hoodZ - 0.05 * S], [-0.07 * S, hoodZ - 0.02 * S], [0.14 * S, hoodZ - 0.04 * S]]
      : [[-0.08 * S, hoodZ - 0.04 * S], [0.07 * S, hoodZ - 0.02 * S]];
    for (const [wi, [wx, wz]] of warmSpots.entries()) {
      const wCup = makeMesh(`espresso_warmer_cup_${wi + 1}`, cupGeo, matCeramic);
      wCup.rotation.x = Math.PI;
      wCup.rotation.y = (rand() - 0.5) * 1.2;
      wCup.position.set(wx, L.deckY + 0.058 * S, wz);
      animGroup.add(wCup);
    }

    cupGeo.dispose(); saucerGeo.dispose(); cupHandleGeo.dispose(); cremaGeo.dispose();
  }

  // 13. Standard Sockets & Analytical Colliders
  addSocket('slot_1', dripTrayOffset, [groupXList[0], L.trayH * 0.5 + 0.002 * S, groupZ - trayPivotZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (groupHeads === 2) {
    addSocket('slot_2', dripTrayOffset, [groupXList[1], L.trayH * 0.5 + 0.002 * S, groupZ - trayPivotZ], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('top_stack', animGroup, [0, L.deckY + 0.012 * S, hoodZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_espresso_body',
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