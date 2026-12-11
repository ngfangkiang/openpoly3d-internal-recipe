// Asset: bank_teller_iron_bars | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit | Rig: hinge_mechanism | Pivot: bottom-center (locked 2.0m grid)
export const meta = {
  id: 'bank_teller_iron_bars',
  name: 'Bank Teller Iron Bars',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_wicket', 'tiling_wall', 'customizable_colorway'],
  sceneTags: ['bank', 'teller', 'iron_bars', 'grille', 'counter', 'victorian', 'modular', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall snap interface (-X)',
    snap_right: 'Right 2.0m modular wall snap interface (+X)',
    tabletop_center: 'Front brass deal tray surface for currency, documents, or props',
    interior_socket: 'Teller-side counter surface for ledgers, stamps, or desk props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_brass',
      options: ['victorian_brass', 'wild_west_iron', 'gilded_marble']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.6,
      min: 2.3,
      max: 3.0,
      step: 0.1
    },
    barCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 6,
      max: 14,
      step: 2
    },
    hasBankerLamp: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Brass Teller',
      values: { colorway: 'victorian_brass', accentColor: '', wallHeight: 2.6, barCount: 10, hasBankerLamp: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Frontier Iron Cage',
      values: { colorway: 'wild_west_iron', accentColor: '', wallHeight: 2.3, barCount: 6, hasBankerLamp: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Reserve Counter',
      values: { colorway: 'gilded_marble', accentColor: '', wallHeight: 3.0, barCount: 14, hasBankerLamp: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Teller',
      values: { colorway: 'victorian_brass', accentColor: '#FF9E2C', wallHeight: 2.7, barCount: 10, hasBankerLamp: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Minimal Marble Grille',
      values: { colorway: 'gilded_marble', accentColor: '#00E5FF', wallHeight: 2.8, barCount: 8, hasBankerLamp: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'bank_vault_door',
    'banker_green_desk_lamp',
    'brass_coin_stack_tray',
    'modular_bank_marble_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_brass', 'wild_west_iron', 'gilded_marble'], 'victorian_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.3, 3.0, 2.6);
  const barCount = clampInt(options.barCount, 6, 14, 10);
  const hasBankerLamp = options.hasBankerLamp !== undefined ? Boolean(options.hasBankerLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, barCount, hasBankerLamp, openAmount, nightMode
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
    victorian_brass: { wood: '#6B3E26', stone: '#E6DEC8', iron: '#2F353E', brass: '#D4A24C', shade: '#246B47', glow: '#FF9E2C' },
    wild_west_iron:  { wood: '#875734', stone: '#B8A890', iron: '#353940', brass: '#B68942', shade: '#3A5E4B', glow: '#FFB347' },
    gilded_marble:   { wood: '#4D3326', stone: '#EDEAE2', iron: '#292F38', brass: '#E2B659', shade: '#2D628A', glow: '#FFE08A' }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const counterH = 1.00;
  const topThick = 0.056;
  const dadoH = 0.14;
  const corniceH = 0.18;
  const barBotY = counterH + topThick + 0.012;
  const barTopY = wallHeight - corniceH - 0.14;
  const windowW = 0.56;
  const windowH = Math.min(0.54, (barTopY - barBotY) * 0.46);

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    counterH,
    counterD: 0.44,
    topThick,
    topD: 0.54,
    dadoH,
    corniceH,
    pilasterW: 0.14,
    pilasterD: 0.22,
    grilleZ: 0.02,
    barBotY,
    barTopY,
    windowW,
    windowH,
    rBar: 0.014,
    barCount,
    hasBankerLamp
  });

  const matWood = makeMat('mat_teller_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    aoYRange: [0, L.wallH], weathering: roleProfile.weatheringPreset
  });
  const matStone = makeMat('mat_teller_marble', 'stone_mineral', {
    color: pal.stone, roughness: 0.84, metalness: 0.02,
    aoYRange: [0, L.wallH]
  });
  const matIron = makeMat('mat_teller_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_teller_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matShade = makeMat('mat_teller_shade', 'glass_clear', {
    color: pal.shade, roughness: 0.16, metalness: 0.12
  });
  const matGlow = makeMat('mat_teller_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_teller_wood) matByName.mat_teller_wood.color.set(p.wood);
    if (matByName.mat_teller_marble) matByName.mat_teller_marble.color.set(p.stone);
    if (matByName.mat_teller_iron) matByName.mat_teller_iron.color.set(p.iron);
    if (matByName.mat_teller_brass) matByName.mat_teller_brass.color.set(p.brass);
    if (matByName.mat_teller_shade) matByName.mat_teller_shade.color.set(p.shade);
    if (matByName.mat_teller_glow) {
      matByName.mat_teller_glow.color.set(gHex);
      setDayEmissive(matByName.mat_teller_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_teller_glow, gHex, 1.45);
    }
  });

  // 1. Lower Bank Counter Base (Strict 2.000m mating slabs with flat X ends)
  const kickGeo = makeRoundedBox(L.wallW, L.dadoH, L.counterD + 0.04, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const kickMesh = markNamedPart(makeMesh('counter_kickplate', kickGeo, matBrass));
  kickMesh.position.set(0, L.dadoH * 0.5, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const bodyH = L.counterH - L.dadoH;
  const counterBodyGeo = makeRoundedBox(L.wallW, bodyH, L.counterD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const counterBody = markNamedPart(makeMesh('counter_base_body', counterBodyGeo, matWood));
  counterBody.position.set(0, L.dadoH + bodyH * 0.5, 0);
  animGroup.add(counterBody);
  counterBodyGeo.dispose();

  const topGeo = makeRoundedBox(L.wallW, L.topThick, L.topD, 0.014, { segments: 2, smoothness: 2.4, flatAxes: ['x'] });
  const counterTop = markNamedPart(makeMesh('counter_marble_top', topGeo, matStone));
  counterTop.position.set(0, L.counterH + L.topThick * 0.5, 0);
  animGroup.add(counterTop);
  topGeo.dispose();

  // Front coffered wood wainscot panels (proud of counter front face)
  const cofferGeo = makeRecessedPanel(0.54, bodyH - 0.14, 0.042, 0.055, 0.022, 0.008, { upAxis: '+z' });
  for (const [idx, px] of [[1, -0.64], [2, 0.0], [3, 0.64]]) {
    const panel = makeMesh(`counter_front_panel_${idx}`, cofferGeo, matWood);
    panel.position.set(px, L.dadoH + bodyH * 0.5, L.counterD * 0.5 + 0.012);
    animGroup.add(panel);
  }
  cofferGeo.dispose();

  // Recessed Brass Deal Tray on countertop in front of wicket
  const dealTrayGeo = makeRecessedPanel(L.windowW - 0.06, 0.024, 0.24, 0.032, 0.014, 0.006, { upAxis: '+y' });
  const dealTray = markNamedPart(makeMesh('teller_deal_tray', dealTrayGeo, matBrass));
  dealTray.position.set(0, L.counterH + L.topThick + 0.006, 0.11);
  animGroup.add(dealTray);
  dealTrayGeo.dispose();

  // Rear teller-side under-counter shelf & sliding cash drawer
  const rearShelfGeo = makeRoundedBox(1.86, 0.036, 0.20, 0.008, 1, 2.5);
  const rearShelf = makeMesh('teller_rear_shelf', rearShelfGeo, matWood);
  rearShelf.position.set(0, L.dadoH + 0.28, -L.counterD * 0.5 - 0.08);
  animGroup.add(rearShelf);
  rearShelfGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [0, L.counterH - 0.12, -L.counterD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-0.24, 0] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, -openAmount * 0.16] });
  const drawerBoxGeo = makeRecessedPanel(0.56, 0.14, 0.24, 0.028, 0.10, 0.008, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('teller_cash_drawer', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -0.02);
  drawerOff.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.024, 0.026, 0.006, 1, 2.6));
  const drawerPull = makeMesh('teller_drawer_pull', drawerPullGeo, matBrass);
  drawerPull.position.set(0, 0, -0.15);
  drawerOff.add(drawerPull);
  drawerPullGeo.dispose();

  // 2. Twin Fluted Side Pilasters & Upper Cornice Header (Strictly within x in [-1.0, +1.0])
  const pilasterH = L.wallH - L.corniceH - (L.counterH + L.topThick);
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW, pilasterH, L.pilasterD, 0.012, 1, 2.6));
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pilasterW + 0.028, 0.08, L.pilasterD + 0.028, 0.010, 1, 2.6));
  const fluteGeo = makeRoundedBox(0.022, pilasterH - 0.18, L.pilasterD + 0.018, 0.006, 1, 2.4);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.wallW * 0.5 - L.pilasterW * 0.5 - 0.018);

    const pilaster = markNamedPart(makeMesh(`teller_pilaster_${tag}`, pilasterGeo, matWood));
    pilaster.position.set(px, L.counterH + L.topThick + pilasterH * 0.5, L.grilleZ);
    animGroup.add(pilaster);

    const basePlinth = makeMesh(`pilaster_base_${tag}`, plinthGeo, matBrass);
    basePlinth.position.set(px, L.counterH + L.topThick + 0.04, L.grilleZ);
    animGroup.add(basePlinth);

    const capPlinth = makeMesh(`pilaster_cap_${tag}`, plinthGeo, matBrass);
    capPlinth.position.set(px, L.wallH - L.corniceH - 0.04, L.grilleZ);
    animGroup.add(capPlinth);

    const flute = makeMesh(`pilaster_flute_${tag}`, fluteGeo, matBrass);
    flute.position.set(px, L.counterH + L.topThick + pilasterH * 0.5, L.grilleZ);
    animGroup.add(flute);
  }
  pilasterGeo.dispose();
  plinthGeo.dispose();
  fluteGeo.dispose();

  // Upper Transom Fascia & Tiling Cornice Crown
  const fasciaH = 0.14;
  const fasciaGeo = makeRoundedBox(L.wallW, fasciaH, 0.20, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const fasciaMesh = markNamedPart(makeMesh('teller_upper_fascia', fasciaGeo, matWood));
  fasciaMesh.position.set(0, L.barTopY + fasciaH * 0.5, L.grilleZ);
  animGroup.add(fasciaMesh);
  fasciaGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, 0.30, 0.014, { segments: 2, smoothness: 2.5, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('teller_cornice', corniceGeo, matStone));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, L.grilleZ);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const corniceTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.96, 0.032, 0.32, 0.008, 1, 2.6));
  const corniceTrim = makeMesh('teller_cornice_trim', corniceTrimGeo, matBrass);
  corniceTrim.position.set(0, L.wallH - L.corniceH + 0.012, L.grilleZ);
  animGroup.add(corniceTrim);
  corniceTrimGeo.dispose();

  // 3. Wrought Iron Teller Grille, Horizontal Transoms & Window Aperture Frame
  const innerSpan = L.wallW - (L.pilasterW + 0.018) * 2;
  const railW = innerSpan + 0.04;
  const sillRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railW, 0.036, 0.056, 0.008, 1, 2.6));
  const sillRail = markNamedPart(makeMesh('grille_bottom_rail', sillRailGeo, matIron));
  sillRail.position.set(0, L.barBotY, L.grilleZ);
  animGroup.add(sillRail);

  const topRail = markNamedPart(makeMesh('grille_top_rail', sillRailGeo, matIron));
  topRail.position.set(0, L.barTopY - 0.018, L.grilleZ);
  animGroup.add(topRail);

  const winTopY = L.barBotY + L.windowH;
  const winHeaderRail = markNamedPart(makeMesh('grille_window_transom', sillRailGeo, matIron));
  winHeaderRail.position.set(0, winTopY, L.grilleZ);
  animGroup.add(winHeaderRail);
  sillRailGeo.dispose();

  // Twin vertical iron jamb posts framing the central wicket window
  const jambH = L.barTopY - L.barBotY;
  const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, jambH, 0.052, 0.008, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const jamb = markNamedPart(makeMesh(`grille_window_jamb_${tag}`, jambGeo, matIron));
    jamb.position.set(sgn * (L.windowW * 0.5 + 0.022), L.barBotY + jambH * 0.5, L.grilleZ);
    animGroup.add(jamb);
  }
  jambGeo.dispose();

  // Brass decorative arch crest over the wicket transom
  const archPts = [
    [-L.windowW * 0.52, 0.0],
    [-L.windowW * 0.36, 0.11],
    [0.0, 0.16],
    [L.windowW * 0.36, 0.11],
    [L.windowW * 0.52, 0.0],
    [L.windowW * 0.38, 0.0],
    [0.0, 0.085],
    [-L.windowW * 0.38, 0.0]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.032, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }));
  const archCrest = markNamedPart(makeMesh('grille_brass_arch', archGeo, matBrass));
  archCrest.position.set(0, winTopY + 0.012, L.grilleZ + 0.012);
  animGroup.add(archCrest);
  archGeo.dispose();

  // Parametric vertical forged iron bars + lathe brass collar rings
  const fullBarH = L.barTopY - L.barBotY - 0.02;
  const upperBarH = L.barTopY - winTopY - 0.02;
  const fullBarGeo = makeLatheProfile([
    [0, -fullBarH * 0.5],
    [L.rBar, -fullBarH * 0.5],
    [L.rBar, fullBarH * 0.5],
    [0, fullBarH * 0.5]
  ], 10);
  const upperBarGeo = makeLatheProfile([
    [0, -upperBarH * 0.5],
    [L.rBar, -upperBarH * 0.5],
    [L.rBar, upperBarH * 0.5],
    [0, upperBarH * 0.5]
  ], 10);
  const collarGeo = makeLatheProfile([
    [0, -0.024],
    [L.rBar * 1.45, -0.020],
    [L.rBar * 1.72, 0.0],
    [L.rBar * 1.45, 0.020],
    [0, 0.024]
  ], 10);

  const sideStart = L.windowW * 0.5 + 0.068;
  const sideEnd = innerSpan * 0.5 - 0.042;
  const barsPerSide = Math.max(2, Math.floor((L.barCount - 2) / 2));

  let barIdx = 0;
  for (const sgn of [-1, 1]) {
    for (let i = 0; i < barsPerSide; i++) {
      const t = barsPerSide > 1 ? i / (barsPerSide - 1) : 0.5;
      const bx = sgn * (sideStart + t * (sideEnd - sideStart));
      barIdx++;
      const bar = makeMesh(`iron_bar_${barIdx}`, fullBarGeo, matIron);
      bar.position.set(bx, L.barBotY + fullBarH * 0.5 + 0.01, L.grilleZ);
      animGroup.add(bar);

      const collar = makeMesh(`iron_bar_collar_${barIdx}`, collarGeo, matBrass);
      collar.position.set(bx, winTopY, L.grilleZ);
      animGroup.add(collar);
    }
  }

  // Upper transom bars directly above the wicket window
  const topWindowBars = Math.max(2, L.barCount - barsPerSide * 2);
  for (let i = 0; i < topWindowBars; i++) {
    const t = (i + 1) / (topWindowBars + 1);
    const bx = -L.windowW * 0.5 + t * L.windowW;
    barIdx++;
    const uBar = makeMesh(`iron_bar_upper_${barIdx}`, upperBarGeo, matIron);
    uBar.position.set(bx, winTopY + upperBarH * 0.5 + 0.01, L.grilleZ);
    animGroup.add(uBar);
  }
  fullBarGeo.dispose();
  upperBarGeo.dispose();
  collarGeo.dispose();

  // 4. Articulated Hinged Iron-Bar Wicket Gate (door_l_pivot)
  const wicketPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-L.windowW * 0.5, L.barBotY + 0.018, L.grilleZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const wicketOff = makeOffsetGroup(wicketPivot, 'door_open_offset', { rot: [0, -openAmount * 1.42, 0] });

  const leafW = L.windowW - 0.016;
  const leafH = L.windowH - 0.036;
  const frameBarH = makeRoundedBox(leafW, 0.026, 0.030, 0.006, 1, 2.5);
  const frameBarV = makeRoundedBox(0.026, leafH, 0.030, 0.006, 1, 2.5);

  const wTop = makeMesh('wicket_frame_top', frameBarH, matIron);
  wTop.position.set(leafW * 0.5, leafH - 0.013, 0);
  const wBot = makeMesh('wicket_frame_bot', frameBarH, matIron);
  wBot.position.set(leafW * 0.5, 0.013, 0);
  const wLeft = makeMesh('wicket_frame_l', frameBarV, matIron);
  wLeft.position.set(0.013, leafH * 0.5, 0);
  const wRight = makeMesh('wicket_frame_r', frameBarV, matIron);
  wRight.position.set(leafW - 0.013, leafH * 0.5, 0);
  wicketOff.add(wTop, wBot, wLeft, wRight);
  frameBarH.dispose();
  frameBarV.dispose();

  const wBarGeo = makeLatheProfile([
    [0, -(leafH - 0.02) * 0.5],
    [0.011, -(leafH - 0.02) * 0.5],
    [0.011, (leafH - 0.02) * 0.5],
    [0, (leafH - 0.02) * 0.5]
  ], 8);
  for (let i = 1; i <= 3; i++) {
    const wb = makeMesh(`wicket_bar_${i}`, wBarGeo, matIron);
    wb.position.set((leafW * i) / 4, leafH * 0.5, 0);
    wicketOff.add(wb);
  }
  wBarGeo.dispose();

  const wLockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, 0.068, 0.042, 0.008, 1, 2.6));
  const wLock = markNamedPart(makeMesh('wicket_brass_latch', wLockGeo, matBrass));
  wLock.position.set(leafW - 0.036, leafH * 0.48, 0.004);
  wicketOff.add(wLock);
  wLockGeo.dispose();

  // 5. Etched Brass Teller Plaque + 512px Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52, 0.11, 0.026, 0.008, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('teller_sign_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.barTopY + fasciaH * 0.5, L.grilleZ + 0.112);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_teller_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241C14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B659';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5D688';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TELLER  01', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.35, transparent: false });

  mountSurfaceDecal('teller_sign_decal', plaqueMesh, matSignDecal, [0.47, 0.088], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 6. Optional Twin Banker Sconces & Decorative Finials
  if (L.hasBankerLamp) {
    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072, 0.14, 0.024, 0.008, 1, 2.5));
    const armGeo = makeRoundedBox(0.024, 0.024, 0.12, 0.006, 1, 2.4);
    const shadeGeo = makeLatheProfile([
      [0.018, 0.06],
      [0.036, 0.048],
      [0.072, -0.024],
      [0.066, -0.032],
      [0.028, 0.036],
      [0, 0.044]
    ], 12);
    const bulbGeo = new THREE.SphereGeometry(0.026, 10, 8);
    const finialGeo = makeLatheProfile([
      [0, 0.0],
      [0.042, 0.0],
      [0.028, 0.032],
      [0.046, 0.078],
      [0.022, 0.118],
      [0, 0.142]
    ], 10);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const px = sgn * (L.wallW * 0.5 - L.pilasterW * 0.5 - 0.018);
      const lampY = L.counterH + L.topThick + pilasterH * 0.68;

      const bp = makeMesh(`sconce_plate_${tag}`, backplateGeo, matBrass);
      bp.position.set(px, lampY, L.grilleZ + L.pilasterD * 0.5 + 0.01);
      const arm = makeMesh(`sconce_arm_${tag}`, armGeo, matBrass);
      arm.position.set(px, lampY, L.grilleZ + L.pilasterD * 0.5 + 0.07);
      const shade = markNamedPart(makeMesh(`sconce_shade_${tag}`, shadeGeo, matShade));
      shade.position.set(px, lampY - 0.02, L.grilleZ + L.pilasterD * 0.5 + 0.12);
      const bulb = makeMesh(`sconce_bulb_${tag}`, bulbGeo, matGlow, false);
      bulb.position.set(px, lampY - 0.045, L.grilleZ + L.pilasterD * 0.5 + 0.12);
      const finial = makeMesh(`cornice_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(px, L.wallH - 0.01, L.grilleZ);
      animGroup.add(bp, arm, shade, bulb, finial);
    }
    backplateGeo.dispose();
    armGeo.dispose();
    shadeGeo.dispose();
    bulbGeo.dispose();
    finialGeo.dispose();
  }

  // 7. Standard Modular Snap & Interaction Sockets + Analytical Collider
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('tabletop_center', animGroup, [0, L.counterH + L.topThick + 0.018, 0.11], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.counterH + L.topThick + 0.004, -0.14], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_bank_teller_partition',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}