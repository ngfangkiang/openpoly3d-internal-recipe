// Asset: metal_ammo_tin_green | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Green stamped-steel military ammo tin with hollow cavity, brass cartridges, cam latch, and folding handle.

export const meta = {
  id: 'metal_ammo_tin_green',
  name: 'Green Metal Ammo Tin',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['military', 'ammo', 'tin', 'crate', 'industrial', 'prop', 'supply', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside ammo tin cavity for cartridge belts, spare magazines, or supply pickups',
    top_stack: 'Top center of closed lid for stacking additional ammo tins or tactical gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'forest_surplus', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.64,
      min: 0.48,
      max: 0.86,
      step: 0.02
    },
    hasAmmoContents: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Ammo Tin',
      values: { colorway: 'olive_drab', accentColor: '', tinWidth: 0.64, hasAmmoContents: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Surplus Tin',
      values: { colorway: 'forest_surplus', accentColor: '', tinWidth: 0.48, hasAmmoContents: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Open Munitions Can',
      values: { colorway: 'olive_drab', accentColor: '', tinWidth: 0.86, hasAmmoContents: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Tactical Supply Tin',
      values: { colorway: 'forest_surplus', accentColor: '#FF9E2C', tinWidth: 0.68, hasAmmoContents: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Desert Empty Tin',
      values: { colorway: 'desert_sand', accentColor: '#00E5FF', tinWidth: 0.76, hasAmmoContents: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_munitions_crate',
    'red_steel_fuel_jerrycan',
    'tactical_supply_barrel',
    'military_field_radio_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'forest_surplus', 'desert_sand'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinWidth = clamp(options.tinWidth, 0.48, 0.86, 0.64);
  const hasAmmoContents = options.hasAmmoContents !== undefined ? Boolean(options.hasAmmoContents) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinWidth, hasAmmoContents, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      body: '#4A633A',
      trim: '#2E3D26',
      steel: '#8C97A2',
      rubber: '#24282C',
      brass: '#D9A741',
      copper: '#C26C3B',
      led: '#FFB82E',
      stencil: '#E8C547'
    },
    forest_surplus: {
      body: '#334E38',
      trim: '#213125',
      steel: '#7E8A96',
      rubber: '#1F2327',
      brass: '#D4A24C',
      copper: '#B86438',
      led: '#39E58C',
      stencil: '#E2D492'
    },
    desert_sand: {
      body: '#8F845C',
      trim: '#524B34',
      steel: '#949BA2',
      rubber: '#2A2724',
      brass: '#E2B44E',
      copper: '#C87342',
      led: '#FF9E2C',
      stencil: '#2B281E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = tinWidth * S;
  const baseH = 0.34 * S;
  const baseD = 0.34 * S;
  const footH = 0.022 * S;
  const wallT = 0.028 * S;
  const cavityD = baseH * 0.78;
  const innerW = baseW - wallT * 2;
  const innerD = baseD - wallT * 2;
  const cavityFloorY = footH + baseH - cavityD;
  const lidW = baseW + 0.024 * S;
  const lidD = baseD + 0.024 * S;
  const lidH = 0.068 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, cavityD, innerW, innerD,
    cavityFloorY, lidW, lidD, lidH, lidHingeY, lidHingeZ, smoothness
  });

  const matBody = makeMat('mat_tin_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.36,
    hdrMetalness: 0.68,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_tin_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.42,
    metalness: 0.46,
    hdrMetalness: 0.78,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_tin_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_tin_rubber', 'cloth_accent', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matBrass = makeMat('mat_ammo_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCopper = makeMat('mat_ammo_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_tin_body) matByName.mat_tin_body.color.set(p.body);
    if (matByName.mat_tin_trim) matByName.mat_tin_trim.color.set(p.trim);
    if (matByName.mat_tin_steel) matByName.mat_tin_steel.color.set(p.steel);
    if (matByName.mat_tin_rubber) matByName.mat_tin_rubber.color.set(p.rubber);
    if (matByName.mat_ammo_brass) matByName.mat_ammo_brass.color.set(p.brass);
    if (matByName.mat_ammo_copper) matByName.mat_ammo_copper.color.set(p.copper);
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_status_led, lHex, 0.18);
      setNightEmissive(matByName.mat_status_led, lHex, 1.35);
    }
  });

  // --- Primary Hollow Steel Base ---
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.cavityD, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('tin_base', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // --- Rubberized Corner Skid Feet & Vertical Corner Bumpers ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.008 * S, 2, L.smoothness));
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.baseH - 0.036 * S, 0.036 * S, 0.008 * S, 2, L.smoothness));
  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`tin_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH * 0.5 + 0.002 * S, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`tin_corner_${tag}`, cornerGeo, matTrim);
      corner.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivetTop = makeMesh(`tin_rivet_top_${tag}`, rivetGeo, matSteel);
      rivetTop.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivetTop);

      const rivetBot = makeMesh(`tin_rivet_bot_${tag}`, rivetGeo, matSteel);
      rivetBot.position.set(sx * (L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.16, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivetBot);
    }
  }
  footGeo.dispose();
  cornerGeo.dispose();
  rivetGeo.dispose();

  // --- Stamped Horizontal Reinforcement Ribs (Front & Back) ---
  const ribW = L.baseW - 0.11 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(ribW, 0.022 * S, 0.016 * S, 0.006 * S, 2, L.smoothness));
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'f' : 'b';
    const ribLow = makeMesh(`tin_rib_low_${faceTag}`, ribGeo, matTrim);
    ribLow.position.set(0, L.footH + L.baseH * 0.18, sz * (L.baseD * 0.5 + 0.003 * S));
    animGroup.add(ribLow);

    if (sz < 0) {
      const ribHigh = makeMesh('tin_rib_high_b', ribGeo, matTrim);
      ribHigh.position.set(0, L.footH + L.baseH * 0.80, -(L.baseD * 0.5 + 0.003 * S));
      animGroup.add(ribHigh);
    }
  }
  ribGeo.dispose();

  // --- Waterproof Rubber Rim Gasket ---
  const gasketSideXGeo = makeRoundedBox(L.baseW - 0.012 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const gasketSideZGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.baseD - 0.036 * S, 0.004 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const gBar = makeMesh(`tin_gasket_${sz > 0 ? 'f' : 'b'}`, gasketSideXGeo, matRubber);
    gBar.position.set(0, L.lidHingeY - 0.002 * S, sz * (L.baseD * 0.5 - L.wallT * 0.45));
    animGroup.add(gBar);
  }
  for (const sx of [-1, 1]) {
    const gSide = makeMesh(`tin_gasket_${sx > 0 ? 'l' : 'r'}`, gasketSideZGeo, matRubber);
    gSide.position.set(sx * (L.baseW * 0.5 - L.wallT * 0.45), L.lidHingeY - 0.002 * S, 0);
    animGroup.add(gSide);
  }
  gasketSideXGeo.dispose();
  gasketSideZGeo.dispose();

  // --- Side Carry Handles & Brackets (±X) ---
  const sideBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.056 * S, 0.12 * S, 0.006 * S, 2, L.smoothness));
  const rSideHandle = 0.0085 * S;
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bracket = makeMesh(`tin_side_bracket_${sideTag}`, sideBracketGeo, matTrim);
    bracket.position.set(sx * (L.baseW * 0.5 + 0.005 * S), L.footH + L.baseH * 0.64, 0);
    animGroup.add(bracket);

    const bailPts = [
      [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.64, -0.044 * S],
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.56, -0.046 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.46, -0.036 * S],
      [sx * (L.baseW * 0.5 + 0.038 * S), L.footH + L.baseH * 0.46, 0.036 * S],
      [sx * (L.baseW * 0.5 + 0.032 * S), L.footH + L.baseH * 0.56, 0.046 * S],
      [sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.64, 0.044 * S]
    ];
    const bailGeo = makeTaperedTube(bailPts, rSideHandle, 14, 8, { capEnds: true });
    const bailMesh = markNamedPart(makeMesh(`tin_side_handle_${sideTag}`, bailGeo, matSteel));
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }
  sideBracketGeo.dispose();

  // --- Rear Heavy Steel Hinge Knuckles & Pins (-Z Back Detail) ---
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.046 * S, 0.026 * S, 0.006 * S, 2, L.smoothness));
  const rPin = 0.009 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.078 * S, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`tin_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(hx, L.lidHingeY - 0.010 * S, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`tin_hinge_pin_${hIdx}`, hingePinGeo, matSteel);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  // --- Front Over-Center Cam Latch & Tactical Status Indicator (+Z) ---
  const keeperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.042 * S], [0.046 * S, 0.042 * S], [0.038 * S, -0.046 * S], [-0.038 * S, -0.046 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const keeperMesh = markNamedPart(makeMesh('tin_latch_keeper', keeperGeo, matTrim));
  keeperMesh.position.set(0, L.lidHingeY - 0.056 * S, L.baseD * 0.5 + 0.006 * S);
  animGroup.add(keeperMesh);
  keeperGeo.dispose();

  const latchPivot = markNamedPart(mountPivotAtLocal('latch_pivot', animGroup, [0, L.lidHingeY - 0.078 * S, L.baseD * 0.5 + 0.018 * S], {
    role: 'latch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const latchOffset = makeOffsetGroup(latchPivot, 'latch_open_offset', { rot: [openAmount * 0.95, 0, 0] });

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.092 * S, 0.016 * S, 0.005 * S, 2, L.smoothness));
  const leverMesh = makeMesh('tin_latch_lever', leverGeo, matSteel);
  leverMesh.position.set(0, 0.036 * S, 0.006 * S);
  latchOffset.add(leverMesh);
  leverGeo.dispose();

  const leverTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.020 * S, 0.026 * S, 0.005 * S, 2, L.smoothness));
  const leverTab = makeMesh('tin_latch_tab', leverTabGeo, matRubber);
  leverTab.position.set(0, -0.010 * S, 0.012 * S);
  latchOffset.add(leverTab);
  leverTabGeo.dispose();

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const ledHousing = makeMesh('tin_status_housing', ledHousingGeo, matTrim);
  ledHousing.position.set(L.baseW * 0.28, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledPipGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.2);
  const ledPip = markNamedPart(makeMesh('tin_status_led', ledPipGeo, matLed, false));
  ledPip.position.set(L.baseW * 0.28, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.011 * S);
  animGroup.add(ledPip);
  ledPipGeo.dispose();

  // --- Front & Rear Military Stencil Decals ---
  const matFrontStencil = makeCanvasDecal('mat_tin_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.fillStyle = pal.stencil;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillRect(22, 24, w - 44, 10);
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('7.62 MM NATO', w * 0.5, h * 0.48, w - 44);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LOT 08-26  //  200 RDS', w * 0.5, h * 0.78, w - 44);
  }, { width: 512, height: 192, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('tin_front_stencil', baseMesh, matFrontStencil, [L.baseW * 0.58, L.baseH * 0.34], {
    face: '+z',
    offsetUV: [0, -0.022 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_tin_back_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.fillStyle = pal.stencil;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORDNANCE M2A1', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('KEEP SEALED · DRY', w * 0.5, h * 0.72, w - 40);
  }, { width: 384, height: 144, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('tin_back_stencil', baseMesh, matBackStencil, [L.baseW * 0.48, L.baseH * 0.30], {
    face: '-z',
    offsetUV: [0, -0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // --- Interior Slotted Divider Tray & Brass Cartridge Loadout ---
  if (hasAmmoContents) {
    const trayH = 0.018 * S;
    const trayGeo = makeRoundedBox(L.innerW - 0.016 * S, trayH, L.innerD - 0.016 * S, 0.004 * S, 1, 2.2);
    const trayMesh = markNamedPart(makeMesh('tin_ammo_tray', trayGeo, matRubber));
    trayMesh.position.set(0, L.cavityFloorY + trayH * 0.5 + 0.004 * S, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const divGeo = makeRoundedBox(L.innerW - 0.024 * S, L.cavityD * 0.55, 0.010 * S, 0.003 * S, 1, 2.2);
    const divMesh = makeMesh('tin_tray_divider', divGeo, matTrim);
    divMesh.position.set(0, L.cavityFloorY + trayH + L.cavityD * 0.275, 0);
    animGroup.add(divMesh);
    divGeo.dispose();

    const rCart = 0.018 * S;
    const cartBaseH = L.cavityD * 0.54;
    const cartTipH = L.cavityD * 0.24;
    const casingGeo = makeLatheProfile([
      [0, 0],
      [rCart * 1.04, 0],
      [rCart * 1.04, cartBaseH * 0.08],
      [rCart * 0.90, cartBaseH * 0.11],
      [rCart * 0.98, cartBaseH * 0.16],
      [rCart * 0.94, cartBaseH * 0.78],
      [rCart * 0.68, cartBaseH * 0.90],
      [rCart * 0.68, cartBaseH],
      [0, cartBaseH]
    ], 12);
    const bulletGeo = makeLatheProfile([
      [0, 0],
      [rCart * 0.66, 0],
      [rCart * 0.64, cartTipH * 0.35],
      [rCart * 0.42, cartTipH * 0.75],
      [rCart * 0.14, cartTipH * 0.96],
      [0, cartTipH]
    ], 12);

    const cols = Math.max(4, Math.min(7, Math.floor((L.innerW - 0.06 * S) / (rCart * 2.55))));
    const spanX = (cols - 1) * (rCart * 2.45);
    const rowZOff = Math.min(L.innerD * 0.25, rCart * 2.25);
    const cartY0 = L.cavityFloorY + trayH + 0.004 * S;

    for (const [rIdx, rz] of [[1, -rowZOff], [2, rowZOff]]) {
      for (let ci = 0; ci < cols; ci++) {
        const cx = -spanX * 0.5 + ci * (rCart * 2.45);
        const casing = makeMesh(`ammo_casing_r${rIdx}_c${ci + 1}`, casingGeo, matBrass);
        casing.position.set(cx, cartY0, rz);
        animGroup.add(casing);

        const tip = makeMesh(`ammo_tip_r${rIdx}_c${ci + 1}`, bulletGeo, matCopper);
        tip.position.set(cx, cartY0 + cartBaseH - 0.002 * S, rz);
        animGroup.add(tip);
      }
    }
    casingGeo.dispose();
    bulletGeo.dispose();
  }

  // --- Articulated Hinged Lid (Zeroed Rest Pose + Hollow Cavity) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.lidW, L.lidH, L.lidD, 0.026 * S, L.lidH * 0.64, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('tin_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5 - 0.006 * S, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // --- Top-Down Stacking Ribs & Folding Top Carry Handle ---
  const lidRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW * 0.78, 0.014 * S, 0.026 * S, 0.005 * S, 2, L.smoothness));
  for (const [lrIdx, lrz] of [[1, L.baseD * 0.22], [2, L.baseD * 0.78]]) {
    const lRib = makeMesh(`tin_lid_rib_${lrIdx}`, lidRibGeo, matTrim);
    lRib.position.set(0, L.lidH - 0.002 * S, lrz);
    lidOffset.add(lRib);
  }
  lidRibGeo.dispose();

  const topBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.056 * S, 0.005 * S, 2, L.smoothness));
  const handleSpanX = Math.min(L.lidW * 0.34, 0.14 * S);
  for (const sx of [-1, 1]) {
    const tBracket = makeMesh(`tin_top_handle_bracket_${sx > 0 ? 'l' : 'r'}`, topBracketGeo, matTrim);
    tBracket.position.set(sx * handleSpanX, L.lidH + 0.002 * S, L.baseD * 0.5);
    lidOffset.add(tBracket);
  }
  topBracketGeo.dispose();

  const rTopHandle = 0.010 * S;
  const topHandlePts = [
    [-handleSpanX, L.lidH + 0.006 * S, L.baseD * 0.5],
    [-handleSpanX * 1.02, L.lidH + 0.054 * S, L.baseD * 0.5],
    [-handleSpanX * 0.76, L.lidH + 0.068 * S, L.baseD * 0.5],
    [handleSpanX * 0.76, L.lidH + 0.068 * S, L.baseD * 0.5],
    [handleSpanX * 1.02, L.lidH + 0.054 * S, L.baseD * 0.5],
    [handleSpanX, L.lidH + 0.006 * S, L.baseD * 0.5]
  ];
  const topHandleGeo = makeTaperedTube(topHandlePts, rTopHandle, 16, 8, { capEnds: true });
  const topHandleMesh = markNamedPart(makeMesh('tin_top_handle', topHandleGeo, matSteel));
  lidOffset.add(topHandleMesh);
  topHandleGeo.dispose();

  const gripSleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpanX * 1.05, 0.024 * S, 0.024 * S, 0.008 * S, 2, 2.2));
  const gripSleeve = makeMesh('tin_top_handle_grip', gripSleeveGeo, matRubber);
  gripSleeve.position.set(0, L.lidH + 0.068 * S, L.baseD * 0.5);
  lidOffset.add(gripSleeve);
  gripSleeveGeo.dispose();

  // --- Lid Front Hasp Tongue ---
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.020 * S, 0.006 * S, 2, L.smoothness));
  const haspMesh = makeMesh('tin_lid_hasp', haspGeo, matSteel);
  haspMesh.position.set(0, 0.008 * S, L.baseD + 0.014 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // --- Top Lid Stencil Decal ---
  const matTopStencil = makeCanvasDecal('mat_tin_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('▲ THIS SIDE UP ▲', w * 0.5, h * 0.5, w - 24);
  }, { width: 384, height: 96, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('tin_top_stencil', lidMesh, matTopStencil, [L.lidW * 0.52, L.lidD * 0.18], {
    face: '+y',
    offsetUV: [0, -0.072 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // --- Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityD * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_ammo_tin_body',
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