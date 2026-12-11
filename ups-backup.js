// Asset: ups_backup | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tower UPS battery backup with pull-out hot-swap battery tray, LCD telemetry, rear outlets, and optional EBM.
export const meta = {
  id: 'ups_backup',
  name: 'UPS Battery Backup',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'power_backup', 'openable_bay', 'customizable_colorway'],
  sceneTags: ['ups', 'backup', 'battery', 'power', 'office', 'workstation', 'server', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top chassis deck for stacking a router, mini PC, or small office prop',
    interior_socket: 'Pull-out hot-swap battery tray interior cavity for battery cells or pickups',
    power_out_1: 'Rear battery-backup AC outlet bank for power cable routing'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'silver_rack', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasExtendedBattery: {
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
      label: 'Obsidian Pro Tower + EBM',
      values: { colorway: 'obsidian_pro', accentColor: '', chassisHeight: 0.44, hasExtendedBattery: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk UPS',
      values: { colorway: 'silver_rack', accentColor: '', chassisHeight: 0.34, hasExtendedBattery: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Industrial 3000VA Open Bay',
      values: { colorway: 'industrial_amber', accentColor: '', chassisHeight: 0.56, hasExtendedBattery: true, openAmount: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Battery Active',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', chassisHeight: 0.46, hasExtendedBattery: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Standalone Silver UPS',
      values: { colorway: 'silver_rack', accentColor: '#FF9E2C', chassisHeight: 0.48, hasExtendedBattery: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rack_server_unit',
    'network_switch_hub',
    'surge_protector_strip',
    'ergonomic_standing_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'silver_rack', 'industrial_amber'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisHeight = clamp(options.chassisHeight, 0.34, 0.56, 0.44);
  const hasExtendedBattery = options.hasExtendedBattery !== undefined ? Boolean(options.hasExtendedBattery) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisHeight, hasExtendedBattery, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_pro:     { body: '#2C323B', bezel: '#1E232A', metal: '#B8C4D0', trim: '#46505E', cell: '#39424E', glow: '#00E5FF', alert: '#D93B48' },
    silver_rack:      { body: '#C6CFD8', bezel: '#323944', metal: '#DCE4EC', trim: '#6B7685', cell: '#2E3A4A', glow: '#3FB950', alert: '#E0483E' },
    industrial_amber: { body: '#3C424A', bezel: '#262B32', metal: '#C8B07A', trim: '#D4942A', cell: '#4A3F32', glow: '#FF9E2C', alert: '#E63946' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.026 * S;
  const bodyW = 0.24 * S;
  const bodyH = chassisHeight * S;
  const bodyD = 0.44 * S;
  const bayH = bodyH * 0.44;
  const upperH = bodyH - bayH;
  const topCapH = 0.024 * S;
  const bayBorder = 0.018 * S;
  const bayRecessD = bodyD * 0.78;
  const trayW = bodyW - bayBorder * 2 - 0.012 * S;
  const trayH = bayH - bayBorder * 2 - 0.010 * S;
  const trayD = bayRecessD - 0.018 * S;
  const trayStroke = bodyD * 0.56;
  const ebmW = bodyW * 0.56;
  const ebmH = bodyH * 0.78;
  const ebmD = bodyD * 0.88;
  const ebmGap = 0.022 * S;
  const ebmX = -(bodyW * 0.5 + ebmGap + ebmW * 0.5);
  const topY = footH + bodyH + topCapH - 0.004 * S;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, bayH, upperH, topCapH,
    bayBorder, bayRecessD, trayW, trayH, trayD, trayStroke,
    ebmW, ebmH, ebmD, ebmGap, ebmX, topY,
    smooth: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_ups_chassis', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.14, hdrMetalness: 0.36, microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_ups_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.38, metalness: 0.18, hdrMetalness: 0.40
  });
  const matMetal = makeMat('mat_ups_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.88
  });
  const matTrim = makeMat('mat_ups_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.62
  });
  const matBrass = makeMat('mat_ups_brass', 'metal_hardware', {
    color: '#D4A24C', roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ups_rubber', 'secondary_trim', {
    color: '#1E2126', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCell = makeMat('mat_ups_cell', 'secondary_trim', {
    color: pal.cell, roughness: 0.48, metalness: 0.06
  });
  const matAlert = makeMat('mat_ups_alert', 'cloth_accent', {
    color: pal.alert, roughness: 0.42, metalness: 0.04
  });
  const matGlass = makeMat('mat_ups_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, side: THREE.FrontSide, depthWrite: false
  });
  const matGlow = makeMat('mat_ups_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_ups_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091521';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D4F6E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('ONLINE  230V AC', 28, 56, w - 56);
    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BATT 100%', 28, 108, 210);
    ctx2d.fillText('LOAD 38%', 274, 108, 210);
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = '#2FE68D';
      ctx2d.fillRect(28 + i * 38, 126, 30, 42);
    }
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 2 ? '#00E5FF' : '#1A3447';
      ctx2d.fillRect(274 + i * 38, 126, 30, 42);
    }
    ctx2d.fillStyle = '#B4E4F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('EST RUNTIME: 48 MIN', 28, 218, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    emissive: '#38B8E0', emissiveIntensity: nightMode ? 1.15 : 0.32,
    dayEmissive: '#38B8E0', dayEmissiveIntensity: 0.32,
    nightEmissive: '#4CE8FF', nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matRearDecal = makeCanvasDecal('mat_ups_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('UPS 1500VA / 900W', 18, 42, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('BATTERY BACKUP + SURGE', 18, 76, w - 36);
    ctx2d.fillText('INPUT: 230V~ 50/60Hz', 18, 106, w - 36);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15, transparent: false });

  const matCellDecal = makeCanvasDecal('mat_ups_cell_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 28);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HOT-SWAP LiFePO4', 12, 21, w - 24);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('24V 18Ah PACK', 12, 66, w - 24);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('DO NOT SHORT TERMINALS', 12, 102, w - 24);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ups_chassis) matByName.mat_ups_chassis.color.set(p.body);
    if (matByName.mat_ups_bezel) matByName.mat_ups_bezel.color.set(p.bezel);
    if (matByName.mat_ups_metal) matByName.mat_ups_metal.color.set(p.metal);
    if (matByName.mat_ups_trim) matByName.mat_ups_trim.color.set(p.trim);
    if (matByName.mat_ups_cell) matByName.mat_ups_cell.color.set(p.cell);
    if (matByName.mat_ups_alert) matByName.mat_ups_alert.color.set(p.alert);
    if (matByName.mat_ups_glow) {
      matByName.mat_ups_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ups_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_ups_glow, gHex, 1.40);
    }
    if (matByName.mat_ups_lcd_decal) {
      setDayEmissive(matByName.mat_ups_lcd_decal, '#38B8E0', 0.32);
      setNightEmissive(matByName.mat_ups_lcd_decal, gHex, 1.15);
    }
  });

  // 1. Rubber anti-vibration feet & brushed collars
  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.55], [rFoot * 0.82, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 12);
  const footCollarGeo = makeLatheProfile([
    [0, L.footH * 0.45], [rFoot * 1.06, L.footH * 0.45], [rFoot * 1.06, L.footH * 0.78], [0, L.footH * 0.78]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.bodyW * 0.5 - 0.036 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.044 * S);
      const foot = makeMesh(`ups_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`ups_foot_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matMetal);
      collar.position.set(fx, 0, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Primary Chassis: Lower Hollow Battery Bay + Mid Belt + Upper Housing + Top Cooling Deck
  const bayGeo = makeRecessedPanel(L.bodyW, L.bayH, L.bodyD, L.bayBorder, L.bayRecessD, 0.010 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('ups_battery_bay', bayGeo, matChassis));
  bayMesh.position.set(0, L.footH + L.bayH * 0.5, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const beltGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, 0.018 * S, L.bodyD + 0.014 * S, 0.006 * S, 2, L.smooth));
  const beltMesh = markNamedPart(makeMesh('ups_mid_belt', beltGeo, matTrim));
  beltMesh.position.set(0, L.footH + L.bayH, 0);
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const upperGeo = makeRoundedBox(L.bodyW, L.upperH, L.bodyD, 0.016 * S, 2, L.smooth);
  const upperMesh = markNamedPart(makeMesh('ups_upper_housing', upperGeo, matChassis));
  upperMesh.position.set(0, L.footH + L.bayH + L.upperH * 0.5, 0);
  animGroup.add(upperMesh);
  upperGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.022 * S, L.topCapH, L.bodyD - 0.022 * S, 0.009 * S, 2, L.smooth));
  const topCap = markNamedPart(makeMesh('ups_top_deck', topCapGeo, matBezel));
  topCap.position.set(0, L.footH + L.bodyH + L.topCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(topCap);
  topCapGeo.dispose();

  // Top cooling louver fins & twin carry handles for top_down detail
  const topFinGeo = makeRoundedBox(L.bodyW * 0.62, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 6; i++) {
    const fin = makeMesh(`ups_top_fin_${i + 1}`, topFinGeo, matTrim);
    fin.position.set(0, L.topY + 0.002 * S, -L.bodyD * 0.24 + i * 0.044 * S);
    animGroup.add(fin);
  }
  topFinGeo.dispose();

  for (const sz of [-1, 1]) {
    const hz = sz * (L.bodyD * 0.38);
    const hTag = sz > 0 ? 'front' : 'rear';
    const postL = makeStrutBetween(`ups_handle_${hTag}_l`, [0.056 * S, L.topY - 0.008 * S, hz], [0.056 * S, L.topY + 0.022 * S, hz], 0.008 * S, matMetal, { parent: animGroup });
    const postR = makeStrutBetween(`ups_handle_${hTag}_r`, [-0.056 * S, L.topY - 0.008 * S, hz], [-0.056 * S, L.topY + 0.022 * S, hz], 0.008 * S, matMetal, { parent: animGroup });
    const bar = makeStrutBetween(`ups_handle_${hTag}_bar`, [-0.058 * S, L.topY + 0.022 * S, hz], [0.058 * S, L.topY + 0.022 * S, hz], 0.009 * S, matMetal, { parent: animGroup });
    if (postL && postR && bar) { /* mounted via parent */ }
  }

  // 3. Front Hero Control Bezel (+Z): LCD Display, Glass Cover, Status LEDs, Power Button & Breaker Lever
  const bezelW = L.bodyW * 0.86;
  const bezelH = L.upperH * 0.82;
  const bezelD = 0.028 * S;
  const bezelY = L.footH + L.bayH + L.upperH * 0.52;
  const bezelZ = L.bodyD * 0.5 + bezelD * 0.5 - 0.006 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(bezelW, bezelH, bezelD, 0.016 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }));
  const bezelMesh = markNamedPart(makeMesh('ups_front_bezel', bezelGeo, matBezel));
  bezelMesh.position.set(0, bezelY, bezelZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const lcdW = bezelW - 0.044 * S;
  const lcdH = bezelH * 0.44;
  const lcdY = bezelY + bezelH * 0.19;
  const lcdBackGeo = makeRoundedBox(lcdW, lcdH, 0.008 * S, 0.003 * S, 1, 2.5);
  const lcdBack = markNamedPart(makeMesh('ups_lcd_backing', lcdBackGeo, matRubber));
  lcdBack.position.set(0, lcdY, bezelZ - 0.001 * S);
  animGroup.add(lcdBack);
  lcdBackGeo.dispose();

  mountSurfaceDecal('ups_lcd_screen', lcdBack, matLcdDecal, [lcdW * 0.94, lcdH * 0.90], {
    face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
  });

  const glassGeo = makeRoundedBox(lcdW * 0.98, lcdH * 0.96, 0.005 * S, 0.002 * S, 1, 2.5);
  const glassMesh = makeMesh('ups_lcd_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, lcdY, bezelZ + 0.009 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Tactile buttons & LED status bar below LCD
  const ctrlY = bezelY - bezelH * 0.22;
  const rPowerBtn = 0.018 * S;
  const pwrRingGeo = new THREE.TorusGeometry(rPowerBtn, 0.004 * S, 8, 16);
  const pwrRing = makeMesh('ups_power_ring', pwrRingGeo, matGlow, false);
  pwrRing.position.set(-bezelW * 0.26, ctrlY, bezelZ + 0.006 * S);
  const pwrCapGeo = makeLatheProfile([[0, 0], [rPowerBtn * 0.76, 0], [rPowerBtn * 0.72, 0.010 * S], [0, 0.010 * S]], 12);
  const pwrCap = markNamedPart(makeMesh('ups_power_button', pwrCapGeo, matMetal));
  pwrCap.rotation.x = Math.PI * 0.5;
  pwrCap.position.set(-bezelW * 0.26, ctrlY, bezelZ + 0.002 * S);
  animGroup.add(pwrRing, pwrCap);
  pwrRingGeo.dispose();
  pwrCapGeo.dispose();

  const ledGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const led = makeMesh(`ups_status_led_${i + 1}`, ledGeo, i === 0 ? matGlow : matTrim, false);
    led.position.set(-0.014 * S + i * 0.024 * S, ctrlY + 0.014 * S, bezelZ + 0.004 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  const btnGeo = makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (const [bi, bx] of [[1, -0.008 * S], [2, 0.024 * S]]) {
    const btn = makeMesh(`ups_ctrl_btn_${bi}`, btnGeo, matMetal);
    btn.position.set(bx, ctrlY - 0.010 * S, bezelZ + 0.004 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Articulated Front Breaker Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [bezelW * 0.30, ctrlY, bezelZ + 0.003 * S], {
    role: 'breaker_switch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [nightMode ? -0.34 : 0.34, 0, 0] });
  const leverArmGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.5);
  const leverArm = makeMesh('ups_breaker_arm', leverArmGeo, matMetal);
  leverArm.position.set(0, 0, 0.012 * S);
  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.5));
  const leverTip = makeMesh('ups_breaker_tip', leverTipGeo, matAlert);
  leverTip.position.set(0, 0, 0.026 * S);
  leverOff.add(leverArm, leverTip);
  leverArmGeo.dispose();
  leverTipGeo.dispose();

  // 4. Articulated Hot-Swap Battery Cartridge Drawer (drawer_battery_pivot -> prismatic_slide)
  const drawerY = L.footH + L.bayH * 0.5;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_battery_pivot', animGroup, [0, drawerY, L.bodyD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.trayStroke] });

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.012 * S, L.trayH * 0.78, 0.005 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('ups_battery_tray', trayGeo, matMetal));
  trayMesh.position.set(0, 0, -L.trayD * 0.5 - 0.004 * S);
  drawerOff.add(trayMesh);
  trayGeo.dispose();

  // Two chunky LiFePO4 battery cell blocks inside the tray + brass terminals + red jumper busbar
  const cellW = L.trayW * 0.80;
  const cellH = L.trayH * 0.68;
  const cellD = L.trayD * 0.40;
  const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, cellH, cellD, 0.008 * S, 2, 2.5));
  const termGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.007 * S, 0.014 * S], [0, 0.014 * S]], 8);
  let frontCellMesh = null;
  for (const [ci, cz] of [[1, -L.trayD * 0.28], [2, -L.trayD * 0.74]]) {
    const cell = markNamedPart(makeMesh(`ups_battery_cell_${ci}`, cellGeo, matCell));
    cell.position.set(0, -L.trayH * 0.06, cz);
    drawerOff.add(cell);
    if (ci === 1) frontCellMesh = cell;
    for (const [ti, tx] of [[1, -cellW * 0.28], [2, cellW * 0.28]]) {
      const term = makeMesh(`ups_batt_term_${ci}_${ti}`, termGeo, ti === 1 ? matAlert : matBrass);
      term.position.set(tx, -L.trayH * 0.06 + cellH * 0.5 - 0.002 * S, cz);
      drawerOff.add(term);
    }
  }
  cellGeo.dispose();
  termGeo.dispose();

  if (frontCellMesh) {
    mountSurfaceDecal('ups_batt_cell_label', frontCellMesh, matCellDecal, [cellW * 0.78, cellD * 0.64], {
      face: '+y', surfaceOffset: 0.003 * S, parent: drawerOff
    });
  }

  const jumperGeo = makeTaperedTube([
    [-cellW * 0.28, -L.trayH * 0.06 + cellH * 0.5 + 0.008 * S, -L.trayD * 0.28],
    [-cellW * 0.30, -L.trayH * 0.06 + cellH * 0.5 + 0.022 * S, -L.trayD * 0.51],
    [-cellW * 0.28, -L.trayH * 0.06 + cellH * 0.5 + 0.008 * S, -L.trayD * 0.74]
  ], 0.006 * S, 10, 8);
  drawerOff.add(makeMesh('ups_batt_busbar_cable', jumperGeo, matAlert));
  jumperGeo.dispose();

  // Front fascia plate of battery drawer + pull handle + 2 knurled thumbscrews
  const fasciaW = L.bodyW * 0.88;
  const fasciaH = L.bayH * 0.84;
  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, 0.022 * S, 0.008 * S, 2, L.smooth));
  const fasciaMesh = markNamedPart(makeMesh('ups_drawer_fascia', fasciaGeo, matBezel));
  fasciaMesh.position.set(0, 0, 0.006 * S);
  drawerOff.add(fasciaMesh);
  fasciaGeo.dispose();

  const pullL = makeStrutBetween('ups_drawer_pull_l', [-fasciaW * 0.24, 0, 0.012 * S], [-fasciaW * 0.24, 0, 0.036 * S], 0.007 * S, matMetal, { parent: drawerOff });
  const pullR = makeStrutBetween('ups_drawer_pull_r', [fasciaW * 0.24, 0, 0.012 * S], [fasciaW * 0.24, 0, 0.036 * S], 0.007 * S, matMetal, { parent: drawerOff });
  const pullBar = makeStrutBetween('ups_drawer_pull_bar', [-fasciaW * 0.25, 0, 0.036 * S], [fasciaW * 0.25, 0, 0.036 * S], 0.008 * S, matMetal, { parent: drawerOff });
  if (pullL && pullR && pullBar) { /* mounted via parent */ }

  const rKnob = 0.010 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.014 * S], [0, 0.014 * S]], 10);
  for (const sx of [-1, 1]) {
    const knob = makeMesh(`ups_thumbscrew_${sx > 0 ? 'l' : 'r'}`, knobGeo, matMetal);
    knob.rotation.x = Math.PI * 0.5;
    knob.position.set(sx * (fasciaW * 0.39), fasciaH * 0.30, 0.014 * S);
    drawerOff.add(knob);
  }
  knobGeo.dispose();

  // 5. Side Cooling Louver Bays (±X)
  const sideBayH = L.upperH * 0.56;
  const sideBayD = L.bodyD * 0.62;
  const sideSlatGeo = makeRoundedBox(0.010 * S, 0.008 * S, sideBayD * 0.84, 0.002 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideRecGeo = makeRecessedPanel(0.018 * S, sideBayH, sideBayD, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const sideRec = makeMesh(`ups_side_vent_${tag}`, sideRecGeo, matBezel);
    sideRec.position.set(sgn * (L.bodyW * 0.5 + 0.002 * S), L.footH + L.bayH + L.upperH * 0.52, -0.01 * S);
    animGroup.add(sideRec);
    sideRecGeo.dispose();
    for (let i = 0; i < 4; i++) {
      const slat = makeMesh(`ups_side_slat_${tag}_${i + 1}`, sideSlatGeo, matTrim);
      slat.position.set(sgn * (L.bodyW * 0.5 + 0.006 * S), L.footH + L.bayH + L.upperH * 0.34 + i * (sideBayH * 0.21), -0.01 * S);
      animGroup.add(slat);
    }
  }
  sideSlatGeo.dispose();

  // 6. Rear Panel (-Z): Exhaust Fan Shroud, 6 AC Outlets, IEC Inlet, Breaker & Spec Plate
  const rearPanelW = L.bodyW * 0.86;
  const rearPanelH = L.bodyH * 0.88;
  const rearPanelGeo = makeRecessedPanel(rearPanelW, rearPanelH, 0.020 * S, 0.014 * S, 0.010 * S, 0.005 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('ups_rear_panel', rearPanelGeo, matBezel));
  rearPanel.position.set(0, L.footH + L.bodyH * 0.5, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  // Rear exhaust fan assembly (upper rear)
  const rFan = Math.min(rearPanelW * 0.24, L.upperH * 0.28);
  const fanY = L.footH + L.bayH + L.upperH * 0.62;
  const fanZ = -L.bodyD * 0.5 - 0.008 * S;
  const fanRingGeo = new THREE.TorusGeometry(rFan, 0.006 * S, 8, 18);
  const fanRing = markNamedPart(makeMesh('ups_rear_fan_ring', fanRingGeo, matMetal));
  fanRing.position.set(-rearPanelW * 0.16, fanY, fanZ);
  const fanHubGeo = makeLatheProfile([[0, 0], [rFan * 0.34, 0], [rFan * 0.30, 0.012 * S], [0, 0.012 * S]], 10);
  const fanHub = makeMesh('ups_rear_fan_hub', fanHubGeo, matRubber);
  fanHub.rotation.x = -Math.PI * 0.5;
  fanHub.position.set(-rearPanelW * 0.16, fanY, fanZ + 0.004 * S);
  animGroup.add(fanRing, fanHub);
  fanRingGeo.dispose();
  fanHubGeo.dispose();

  // Rear AC Outlet Bank (2x3 IEC/NEMA sockets)
  const outletGeo = makeRecessedPanel(0.036 * S, 0.028 * S, 0.014 * S, 0.005 * S, 0.007 * S, 0.002 * S, { upAxis: '-z' });
  const outletBaseY = L.footH + L.bayH * 0.34;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const ox = (col === 0 ? -1 : 1) * (rearPanelW * 0.22);
      const oy = outletBaseY + row * (0.044 * S);
      const outlet = makeMesh(`ups_ac_outlet_${row * 2 + col + 1}`, outletGeo, matRubber);
      outlet.position.set(ox, oy, fanZ);
      animGroup.add(outlet);
    }
  }
  outletGeo.dispose();

  // Rear IEC input socket, red reset breaker pin, and spec plate decal
  const iecInletGeo = makeRoundedBox(0.042 * S, 0.028 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const iecInlet = markNamedPart(makeMesh('ups_ac_inlet', iecInletGeo, matRubber));
  iecInlet.position.set(rearPanelW * 0.22, fanY - 0.012 * S, fanZ);
  const resetPinGeo = makeLatheProfile([[0, 0], [0.008 * S, 0], [0.008 * S, 0.014 * S], [0, 0.014 * S]], 8);
  const resetPin = makeMesh('ups_rear_breaker_reset', resetPinGeo, matAlert);
  resetPin.rotation.x = -Math.PI * 0.5;
  resetPin.position.set(rearPanelW * 0.22, fanY + 0.026 * S, fanZ);
  animGroup.add(iecInlet, resetPin);
  iecInletGeo.dispose();
  resetPinGeo.dispose();

  const specPlateGeo = makeRoundedBox(rearPanelW * 0.78, 0.046 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const specPlate = makeMesh('ups_rear_spec_plate', specPlateGeo, matTrim);
  specPlate.position.set(0, L.footH + L.bayH + 0.006 * S, fanZ + 0.002 * S);
  animGroup.add(specPlate);
  specPlateGeo.dispose();
  mountSurfaceDecal('ups_rear_spec_decal', specPlate, matRearDecal, [rearPanelW * 0.74, 0.040 * S], {
    face: '-z', surfaceOffset: 0.003 * S, parent: animGroup
  });

  // 7. Optional Side-Mounted Extended Battery Module (EBM) + Tie Brackets + Curved DC Jumper Cable
  if (hasExtendedBattery) {
    const ebmBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ebmW, L.ebmH, L.ebmD, 0.014 * S, 2, L.smooth));
    const ebmBody = markNamedPart(makeMesh('ups_ebm_chassis', ebmBodyGeo, matChassis));
    ebmBody.position.set(L.ebmX, L.footH + L.ebmH * 0.5, -0.012 * S);
    animGroup.add(ebmBody);
    ebmBodyGeo.dispose();

    const ebmFootGeo = makeLatheProfile([[0, 0], [rFoot * 0.85, 0], [rFoot * 0.72, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 10);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const ef = makeMesh(`ups_ebm_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, ebmFootGeo, matRubber);
        ef.position.set(L.ebmX + sx * (L.ebmW * 0.5 - 0.026 * S), 0, -0.012 * S + sz * (L.ebmD * 0.5 - 0.036 * S));
        animGroup.add(ef);
      }
    }
    ebmFootGeo.dispose();

    const ebmBezelGeo = makeRecessedPanel(L.ebmW * 0.80, L.ebmH * 0.82, 0.020 * S, 0.012 * S, 0.009 * S, 0.005 * S, { upAxis: '+z' });
    const ebmBezel = makeMesh('ups_ebm_front_bezel', ebmBezelGeo, matBezel);
    ebmBezel.position.set(L.ebmX, L.footH + L.ebmH * 0.5, -0.012 * S + L.ebmD * 0.5 + 0.004 * S);
    const ebmLedGeo = makeRoundedBox(0.010 * S, L.ebmH * 0.44, 0.008 * S, 0.003 * S, 1, 2.4);
    const ebmLed = makeMesh('ups_ebm_status_strip', ebmLedGeo, matGlow, false);
    ebmLed.position.set(L.ebmX, L.footH + L.ebmH * 0.56, -0.012 * S + L.ebmD * 0.5 + 0.008 * S);
    animGroup.add(ebmBezel, ebmLed);
    ebmBezelGeo.dispose();
    ebmLedGeo.dispose();

    // Twin structural tie-brackets bridging main UPS and EBM
    const brkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ebmGap + 0.044 * S, 0.032 * S, 0.044 * S, 0.005 * S, 1, 2.5));
    for (const [bi, bz] of [[1, 0.10 * S], [2, -0.12 * S]]) {
      const brk = makeMesh(`ups_ebm_bracket_${bi}`, brkGeo, matMetal);
      brk.position.set(-(L.bodyW * 0.5 + L.ebmGap * 0.5), L.footH + L.ebmH * 0.22, bz);
      animGroup.add(brk);
    }
    brkGeo.dispose();

    // Heavy-duty curved Anderson DC expansion cable on rear (-Z)
    const rCable = 0.011 * S;
    const plugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.024 * S, 0.026 * S, 0.004 * S, 1, 2.4));
    const plugMain = makeMesh('ups_dc_plug_main', plugGeo, matTrim);
    plugMain.position.set(-L.bodyW * 0.34, L.footH + L.ebmH * 0.72, -L.bodyD * 0.5 - 0.010 * S);
    const plugEbm = makeMesh('ups_dc_plug_ebm', plugGeo, matTrim);
    plugEbm.position.set(L.ebmX, L.footH + L.ebmH * 0.72, -0.012 * S - L.ebmD * 0.5 - 0.010 * S);
    const dcCableGeo = makeTaperedTube([
      [-L.bodyW * 0.34, L.footH + L.ebmH * 0.72, -L.bodyD * 0.5 - 0.016 * S],
      [-L.bodyW * 0.48, L.footH + L.ebmH * 0.64, -L.bodyD * 0.5 - 0.068 * S],
      [L.ebmX + 0.02 * S, L.footH + L.ebmH * 0.64, -L.bodyD * 0.5 - 0.068 * S],
      [L.ebmX, L.footH + L.ebmH * 0.72, -0.012 * S - L.ebmD * 0.5 - 0.016 * S]
    ], rCable, 16, 8);
    const dcCable = markNamedPart(makeMesh('ups_ebm_dc_cable', dcCableGeo, matRubber));
    animGroup.add(plugMain, plugEbm, dcCable);
    plugGeo.dispose();
    dcCableGeo.dispose();
  }

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, -0.01 * S, -L.trayD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('power_out_1', animGroup, [0, L.footH + L.bayH * 0.55, -L.bodyD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ups_main',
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