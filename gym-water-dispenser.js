// Asset: gym_water_dispenser | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial gym hydration station with hinged filter cabinet, sliding drip tray, optional 5-gal jug & cup tube.

export const meta = {
  id: 'gym_water_dispenser',
  name: 'Gym Water Dispenser',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'hydration_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'water', 'dispenser', 'hydration', 'cooler', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Drip tray grate center inside the dispensing alcove for shaker bottles or cups',
    interior_socket: 'Inside lower storage cabinet for spare filter cartridges or towels',
    top_stack: 'Top deck or bottle cap anchor for small gym props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_titanium',
      options: ['pro_titanium', 'studio_white', 'iron_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hasTopBottle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCupDispenser: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Titanium Cooler',
      values: { colorway: 'pro_titanium', accentColor: '', hasTopBottle: true, hasCupDispenser: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Plumbed Tower',
      values: { colorway: 'studio_white', accentColor: '', hasTopBottle: false, hasCupDispenser: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Open Maintenance Station',
      values: { colorway: 'iron_gym', accentColor: '', hasTopBottle: true, hasCupDispenser: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Gym Glow',
      values: { colorway: 'iron_gym', accentColor: '#00E5FF', hasTopBottle: true, hasCupDispenser: false, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bottleless Studio Station',
      values: { colorway: 'studio_white', accentColor: '#3B8C5A', hasTopBottle: false, hasCupDispenser: true, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_towel_rack',
    'gym_dumbbell_rack',
    'gym_locker_bank',
    'gym_protein_shaker'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_titanium', 'studio_white', 'iron_gym'], 'pro_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hasTopBottle = options.hasTopBottle !== undefined ? Boolean(options.hasTopBottle) : true;
  const hasCupDispenser = options.hasCupDispenser !== undefined ? Boolean(options.hasCupDispenser) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, hasTopBottle, hasCupDispenser, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    pro_titanium: { body: '#5A6370', trim: '#C2CCD8', dark: '#272C34', rubber: '#1F2329', water: '#4EC6F0', glow: '#00E5FF' },
    studio_white: { body: '#E8EDF2', trim: '#B8C4D0', dark: '#3A414A', rubber: '#2C313A', water: '#52CEF5', glow: '#2F6FD6' },
    iron_gym:     { body: '#323740', trim: '#9DA7B4', dark: '#1D2026', rubber: '#181A1F', water: '#3DBAE8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_titanium;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.028 * S;
  const plinthH = 0.056 * S;
  const cabW = 0.42 * S;
  const cabD = 0.42 * S;
  const lowerH = 0.48 * S;
  const alcoveH = 0.32 * S;
  const headerH = 0.16 * S;
  const plinthTopY = footH + plinthH;
  const lowerTopY = plinthTopY + lowerH;
  const alcoveTopY = lowerTopY + alcoveH;
  const cabTopY = alcoveTopY + headerH;
  const jugH = 0.45 * S;
  const rJug = 0.142 * S;
  const rCupTube = 0.046 * S;
  const trayStroke = 0.14 * S;

  const L = strictLayout({
    S, footH, plinthH, cabW, cabD, lowerH, alcoveH, headerH,
    plinthTopY, lowerTopY, alcoveTopY, cabTopY,
    jugH, rJug, rCupTube, trayStroke,
    hasTopBottle, hasCupDispenser,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBody = makeMat('mat_disp_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.25,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_disp_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_disp_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.55
  });
  const matRubber = makeMat('mat_disp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCold = makeMat('mat_disp_cold', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.26, metalness: 0.08
  });
  const matHot = makeMat('mat_disp_hot', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.26, metalness: 0.08
  });
  const matCup = makeMat('mat_disp_cup', 'primary_surface', {
    color: '#F4F7FA', roughness: 0.72, metalness: 0.02
  });
  const matWater = makeMat('mat_disp_water', 'primary_surface', {
    color: pal.water, roughness: 0.12, metalness: 0.08
  });
  const matGlass = makeMat('mat_disp_glass', 'glass_clear', {
    color: '#B5E6FA', roughness: 0.08, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_disp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matScreen = makeCanvasDecal('mat_disp_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F7FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HYDRA PRO', 28, 58, w - 180);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('4°C', w - 28, 64, 130);
    ctx2d.fillStyle = '#8FA8BD';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FILTER LIFE 96%', 28, 114, w - 56);
    ctx2d.fillStyle = '#1D3247';
    ctx2d.fillRect(28, 132, w - 56, 22);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(28, 132, (w - 56) * 0.94, 22);
    ctx2d.fillStyle = '#B8D4E8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BOTTLES SAVED: 4,820', 28, 206, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: '#4CE8FF', emissiveIntensity: nightMode ? 0.85 : 0.24,
    dayEmissive: '#4CE8FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#4CE8FF', nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_titanium;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_disp_body) matByName.mat_disp_body.color.set(p.body);
    if (matByName.mat_disp_trim) matByName.mat_disp_trim.color.set(p.trim);
    if (matByName.mat_disp_dark) matByName.mat_disp_dark.color.set(p.dark);
    if (matByName.mat_disp_rubber) matByName.mat_disp_rubber.color.set(p.rubber);
    if (matByName.mat_disp_water) matByName.mat_disp_water.color.set(p.water);
    if (matByName.mat_disp_glow) {
      matByName.mat_disp_glow.color.set(g);
      setDayEmissive(matByName.mat_disp_glow, g, 0.22);
      setNightEmissive(matByName.mat_disp_glow, g, 1.45);
    }
    if (matByName.mat_disp_screen) {
      setDayEmissive(matByName.mat_disp_screen, '#4CE8FF', 0.24);
      setNightEmissive(matByName.mat_disp_screen, '#4CE8FF', 0.85);
    }
  });

  // 1. Rubber Feet & Steel Plinth
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.030 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`disp_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.058 * S), 0, sz * (L.cabD * 0.5 - 0.058 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthMesh = markNamedPart(makeMesh(
    'disp_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, L.plinthH, L.cabD + 0.016 * S, 0.012 * S, 2, 2.5)),
    matDark
  ));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  // 2. Lower Recessed Storage Cabinet + Interior Filter Cartridge
  const lowerBay = markNamedPart(makeMesh(
    'disp_lower_cabinet',
    makeRecessedPanel(L.cabW, L.lowerH, L.cabD, 0.036 * S, L.cabD * 0.68, 0.014 * S, { upAxis: '+z' }),
    matBody
  ));
  lowerBay.position.set(0, L.plinthTopY + L.lowerH * 0.5, 0);
  animGroup.add(lowerBay);

  const innerShelf = makeMesh(
    'disp_inner_shelf',
    makeRoundedBox(L.cabW - 0.088 * S, 0.018 * S, L.cabD * 0.56, 0.004 * S, 1, 2.5),
    matTrim
  );
  innerShelf.position.set(0, L.plinthTopY + L.lowerH * 0.44, -0.02 * S);
  animGroup.add(innerShelf);

  const filterGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.02 * S], [0.044 * S, 0.21 * S],
    [0.028 * S, 0.24 * S], [0.028 * S, 0.26 * S], [0, 0.26 * S]
  ], 12);
  const filterCart = makeMesh('disp_spare_filter', filterGeo, matCold);
  filterCart.position.set(0.06 * S, L.plinthTopY + L.lowerH * 0.44 + 0.008 * S, -0.04 * S);
  animGroup.add(filterCart);
  filterGeo.dispose();

  // Articulated Front Cabinet Door (hinge on -X viewer-left, swings outward via -Y)
  const doorW = L.cabW - 0.036 * S;
  const doorH = L.lowerH - 0.036 * S;
  const doorThick = 0.024 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal(
    'door_l_pivot', animGroup,
    [-doorW * 0.5, L.plinthTopY + L.lowerH * 0.5, L.cabD * 0.5 + 0.008 * S],
    {
      role: 'cabinet_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: [-110, 0] }, defaultOpenRatio: openAmount
    }
  ));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorPanel = markNamedPart(makeMesh(
    'disp_door_panel',
    bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.009 * S, 2, 2.5)),
    matBody
  ));
  doorPanel.position.set(doorW * 0.5, 0, doorThick * 0.5);
  const doorInset = makeMesh(
    'disp_door_trim',
    makeRoundedBox(doorW - 0.064 * S, doorH - 0.064 * S, 0.010 * S, 0.006 * S, 1, 2.5),
    matDark
  );
  doorInset.position.set(doorW * 0.5, 0, doorThick + 0.004 * S);
  const doorHandle = makeMesh(
    'disp_door_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.14 * S, 0.028 * S, 0.007 * S, 2, 2.5)),
    matTrim
  );
  doorHandle.position.set(doorW - 0.038 * S, 0.04 * S, doorThick + 0.018 * S);
  doorOff.add(doorPanel, doorInset, doorHandle);

  const hingeGeo = makeLatheProfile([[0, -0.022 * S], [0.011 * S, -0.022 * S], [0.011 * S, 0.022 * S], [0, 0.022 * S]], 8);
  for (const [hIdx, hy] of [[1, doorH * 0.34], [2, -doorH * 0.34]]) {
    const knuckle = makeMesh(`disp_door_hinge_${hIdx}`, hingeGeo, matTrim);
    knuckle.position.set(-doorW * 0.5, L.plinthTopY + L.lowerH * 0.5 + hy, L.cabD * 0.5 + 0.010 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 3. Recessed Dispensing Alcove + Sliding Drip Tray + Dual Spigots
  const alcoveBay = markNamedPart(makeMesh(
    'disp_alcove_bay',
    makeRecessedPanel(L.cabW, L.alcoveH, L.cabD, 0.038 * S, L.cabD * 0.46, 0.014 * S, { upAxis: '+z' }),
    matDark
  ));
  alcoveBay.position.set(0, L.lowerTopY + L.alcoveH * 0.5, 0);
  animGroup.add(alcoveBay);

  const trayPivot = markNamedPart(mountPivotAtLocal(
    'tray_slide_pivot', animGroup,
    [0, L.lowerTopY + 0.042 * S, L.cabD * 0.5 - 0.06 * S],
    {
      role: 'drip_tray_slide', kind: 'prismatic_slide', axes: ['z'],
      limitsMeters: { z: [0, L.trayStroke] }, defaultOpenRatio: openAmount * 0.45
    }
  ));
  const trayOff = makeOffsetGroup(trayPivot, 'tray_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * 0.45 * L.trayStroke] });

  const trayW = L.cabW - 0.088 * S;
  const trayD = 0.17 * S;
  const trayBasin = markNamedPart(makeMesh(
    'disp_drip_tray_basin',
    makeRoundedBox(trayW, 0.036 * S, trayD, 0.008 * S, 2, 2.5),
    matDark
  ));
  trayBasin.position.set(0, 0, 0.02 * S);
  trayOff.add(trayBasin);

  const barGeo = makeRoundedBox(trayW - 0.028 * S, 0.007 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const gz = -trayD * 0.34 + i * (trayD * 0.17) + 0.02 * S;
    const bar = makeMesh(`disp_grate_bar_${i + 1}`, barGeo, matTrim);
    bar.position.set(0, 0.021 * S, gz);
    trayOff.add(bar);
  }
  barGeo.dispose();

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.013 * S, 0.028 * S], [0.019 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.016 * S, 0.005 * S, 2, 2.5));
  for (const [sideTag, sx, pMat] of [['cold', -0.072 * S, matCold], ['hot', 0.072 * S, matHot]]) {
    const nozzle = makeMesh(`disp_spout_${sideTag}`, spoutGeo, matTrim);
    nozzle.position.set(sx, L.alcoveTopY - 0.068 * S, L.cabD * 0.5 - 0.075 * S);
    const collar = makeMesh(`disp_tap_cap_${sideTag}`, makeRoundedBox(0.052 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.5), pMat);
    collar.position.set(sx, L.alcoveTopY - 0.032 * S, L.cabD * 0.5 - 0.075 * S);
    const paddle = makeMesh(`disp_paddle_${sideTag}`, paddleGeo, pMat);
    paddle.position.set(sx, L.alcoveTopY - 0.115 * S, L.cabD * 0.5 - 0.118 * S);
    paddle.rotation.x = 0.22;
    animGroup.add(nozzle, collar, paddle);
  }
  spoutGeo.dispose();
  paddleGeo.dispose();

  const alcoveLed = makeMesh(
    'disp_alcove_led',
    makeRoundedBox(L.cabW - 0.14 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4),
    matGlow, false
  );
  alcoveLed.position.set(0, L.alcoveTopY - 0.036 * S, L.cabD * 0.5 - 0.135 * S);
  animGroup.add(alcoveLed);

  // 4. Upper Header, Telemetry Screen & Side Carry Grips
  const headerMesh = markNamedPart(makeMesh(
    'disp_header',
    bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.headerH, L.cabD, 0.016 * S, 2, L.smoothness)),
    matBody
  ));
  headerMesh.position.set(0, L.alcoveTopY + L.headerH * 0.5, 0);
  animGroup.add(headerMesh);

  const screenBezel = markNamedPart(makeMesh(
    'disp_screen_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.105 * S, 0.018 * S, 0.006 * S, 2, 2.5)),
    matDark
  ));
  screenBezel.position.set(-0.035 * S, L.alcoveTopY + L.headerH * 0.5, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(screenBezel);

  mountSurfaceDecal('disp_telemetry_screen', screenBezel, matScreen, [0.205 * S, 0.082 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ledDotGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [lIdx, ly, lMat] of [[1, 0.028 * S, matGlow], [2, 0, matCold], [3, -0.028 * S, matHot]]) {
    const dot = makeMesh(`disp_status_led_${lIdx}`, ledDotGeo, lMat, false);
    dot.position.set(0.125 * S, L.alcoveTopY + L.headerH * 0.5 + ly, L.cabD * 0.5 + 0.010 * S);
    animGroup.add(dot);
  }
  ledDotGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideRib = makeMesh(
      `disp_side_trim_${tag}`,
      makeRoundedBox(0.014 * S, L.lowerH + L.alcoveH + L.headerH - 0.04 * S, 0.048 * S, 0.005 * S, 1, 2.5),
      matTrim
    );
    sideRib.position.set(sgn * (L.cabW * 0.5 + 0.002 * S), L.plinthTopY + (L.lowerH + L.alcoveH + L.headerH) * 0.5, 0.08 * S);
    const sideGrip = makeMesh(
      `disp_carry_grip_${tag}`,
      makeRoundedBox(0.016 * S, 0.032 * S, 0.12 * S, 0.006 * S, 1, 2.5),
      matDark
    );
    sideGrip.position.set(sgn * (L.cabW * 0.5 + 0.003 * S), L.alcoveTopY + L.headerH * 0.5, -0.06 * S);
    animGroup.add(sideRib, sideGrip);
  }

  // 5. Rear Condenser Grille, Power Cord & Drain Fittings (BACK 3/4 Polish)
  const rearHousing = markNamedPart(makeMesh(
    'disp_rear_grille_frame',
    makeRoundedBox(L.cabW - 0.07 * S, 0.44 * S, 0.032 * S, 0.008 * S, 1, 2.5),
    matDark
  ));
  rearHousing.position.set(0, L.plinthTopY + 0.46 * S, -L.cabD * 0.5 - 0.010 * S);
  animGroup.add(rearHousing);

  const slatGeo = makeRoundedBox(L.cabW - 0.11 * S, 0.014 * S, 0.022 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const slat = makeMesh(`disp_rear_vent_${i + 1}`, slatGeo, matTrim);
    slat.position.set(0, L.plinthTopY + 0.30 * S + i * 0.062 * S, -L.cabD * 0.5 - 0.024 * S);
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const plugGeo = makeLatheProfile([[0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]], 8);
  for (const [dIdx, dx] of [[1, -0.09 * S], [2, -0.02 * S]]) {
    const drain = makeMesh(`disp_rear_drain_${dIdx}`, plugGeo, matTrim);
    drain.rotation.x = -Math.PI * 0.5;
    drain.position.set(dx, L.plinthTopY + 0.10 * S, -L.cabD * 0.5 - 0.004 * S);
    animGroup.add(drain);
  }
  plugGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0.10 * S, L.plinthTopY + 0.11 * S, -L.cabD * 0.5 + 0.01 * S],
    [0.10 * S, L.plinthTopY + 0.09 * S, -L.cabD * 0.5 - 0.055 * S],
    [0.06 * S, L.plinthTopY + 0.03 * S, -L.cabD * 0.5 - 0.065 * S],
    [0.13 * S, L.plinthTopY - 0.01 * S, -L.cabD * 0.5 - 0.035 * S]
  ], 0.009 * S, 14, 8);
  const powerCord = makeMesh('disp_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 6. Top Structure: 5-Gallon Translucent Jug OR Sleek Plumbed Deck
  let topSocketY = L.cabTopY + 0.028 * S;
  if (L.hasTopBottle) {
    const collarGeo = makeLatheProfile([
      [0, -0.012 * S], [0.118 * S, -0.012 * S], [0.118 * S, 0.026 * S],
      [0.098 * S, 0.044 * S], [0, 0.044 * S]
    ], 16);
    const collar = markNamedPart(makeMesh('disp_bottle_collar', collarGeo, matDark));
    collar.position.set(0, L.cabTopY, 0);
    animGroup.add(collar);
    collarGeo.dispose();

    const jugY0 = L.cabTopY + 0.022 * S;
    const jugGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.052 * S, 0.045 * S],
      [L.rJug * 0.92, 0.11 * S], [L.rJug, 0.15 * S],
      [L.rJug * 0.94, 0.21 * S], [L.rJug, 0.25 * S],
      [L.rJug * 0.94, 0.31 * S], [L.rJug, 0.35 * S],
      [L.rJug * 0.96, L.jugH - 0.03 * S], [L.rJug * 0.80, L.jugH], [0, L.jugH]
    ], 20);
    const jugMesh = markNamedPart(makeMesh('disp_water_jug', jugGeo, matGlass, false));
    jugMesh.position.set(0, jugY0, 0);
    animGroup.add(jugMesh);
    jugGeo.dispose();

    const rFill = L.rJug - 0.015 * S;
    const fillH = L.jugH * 0.72;
    const waterGeo = makeLatheProfile([
      [0, 0.02 * S], [0.040 * S, 0.02 * S], [rFill * 0.88, 0.105 * S],
      [rFill, 0.145 * S], [rFill * 0.95, 0.21 * S], [rFill, 0.25 * S],
      [rFill * 0.96, fillH], [0, fillH + 0.008 * S]
    ], 18);
    const waterMesh = makeMesh('disp_water_fill', waterGeo, matWater, false);
    waterMesh.position.set(0, jugY0, 0);
    animGroup.add(waterMesh);
    waterGeo.dispose();

    const jugCap = makeMesh(
      'disp_jug_base_ring',
      makeLatheProfile([[0, 0], [L.rJug * 0.76, 0], [L.rJug * 0.76, 0.014 * S], [0, 0.014 * S]], 16),
      matTrim
    );
    jugCap.position.set(0, jugY0 + L.jugH - 0.004 * S, 0);
    animGroup.add(jugCap);
    topSocketY = jugY0 + L.jugH + 0.010 * S;
  } else {
    const topDeck = markNamedPart(makeMesh(
      'disp_plumbed_deck',
      bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.028 * S, 0.026 * S, L.cabD - 0.028 * S, 0.008 * S, 2, 2.5)),
      matTrim
    ));
    topDeck.position.set(0, L.cabTopY + 0.010 * S, 0);
    const topCap = makeMesh(
      'disp_filter_access_cap',
      makeLatheProfile([[0, 0], [0.076 * S, 0], [0.072 * S, 0.018 * S], [0, 0.018 * S]], 14),
      matDark
    );
    topCap.position.set(0, L.cabTopY + 0.020 * S, -0.02 * S);
    animGroup.add(topDeck, topCap);
    topSocketY = L.cabTopY + 0.038 * S;
  }

  // 7. Side-Mounted Paper Cup Dispenser (+X Side Asymmetry)
  if (L.hasCupDispenser) {
    const tubeX = L.cabW * 0.5 + L.rCupTube + 0.026 * S;
    const tubeBotY = L.lowerTopY + 0.04 * S;
    const tubeH = 0.36 * S;
    const tubeZ = -0.02 * S;

    const bracketGeo = makeRoundedBox(0.056 * S, 0.026 * S, 0.048 * S, 0.005 * S, 1, 2.5);
    for (const [bIdx, by] of [[1, tubeBotY + 0.08 * S], [2, tubeBotY + tubeH - 0.08 * S]]) {
      const brk = makeMesh(`disp_cup_bracket_${bIdx}`, bracketGeo, matDark);
      brk.position.set(L.cabW * 0.5 + 0.014 * S, by, tubeZ);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    const tubeGeo = makeLatheProfile([
      [0, 0], [L.rCupTube, 0], [L.rCupTube, tubeH], [0, tubeH]
    ], 14);
    const cupTube = markNamedPart(makeMesh('disp_cup_tube', tubeGeo, matGlass, false));
    cupTube.position.set(tubeX, tubeBotY, tubeZ);
    animGroup.add(cupTube);
    tubeGeo.dispose();

    const cupStackGeo = makeLatheProfile([
      [0, 0.02 * S], [L.rCupTube * 0.72, 0.02 * S], [L.rCupTube * 0.82, tubeH * 0.76], [0, tubeH * 0.76]
    ], 12);
    const cupStack = makeMesh('disp_cup_stack', cupStackGeo, matCup);
    cupStack.position.set(tubeX, tubeBotY, tubeZ);
    animGroup.add(cupStack);
    cupStackGeo.dispose();

    const cupCapGeo = makeLatheProfile([
      [0, 0], [L.rCupTube + 0.008 * S, 0], [L.rCupTube + 0.006 * S, 0.026 * S],
      [L.rCupTube * 0.65, 0.036 * S], [0, 0.036 * S]
    ], 14);
    const cupCap = makeMesh('disp_cup_lid', cupCapGeo, matDark);
    cupCap.position.set(tubeX, tubeBotY + tubeH - 0.006 * S, tubeZ);
    const cupCollar = makeMesh('disp_cup_collar', cupCapGeo, matTrim);
    cupCollar.rotation.x = Math.PI;
    cupCollar.position.set(tubeX, tubeBotY + 0.014 * S, tubeZ);
    animGroup.add(cupCap, cupCollar);
    cupCapGeo.dispose();
  }

  // 8. Sockets & Analytical Physics Collider
  addSocket('cup_slot', trayOff, [0, 0.026 * S, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [-0.05 * S, L.plinthTopY + 0.05 * S, -0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_dispenser_body',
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