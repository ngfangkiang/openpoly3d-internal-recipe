// Asset: tower_ups_battery_backup | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Tower Uninterruptible Power Supply (UPS) with OLED telemetry, hinged battery door, and hot-swap cartridge.
// Rig: hinge_mechanism (door_l_pivot + drawer_battery_pivot prismatic_slide) | Align: bottom-only

export const meta = {
  id: 'tower_ups_battery_backup',
  name: 'Tower UPS Battery Backup',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_service_bay', 'hot_swap_battery', 'power_distribution', 'customizable_colorway'],
  sceneTags: ['ups', 'battery', 'backup', 'office', 'tech', 'server', 'hardware', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the UPS chassis for stacking a router, NAS, or small office prop',
    interior_socket: 'Inside the hot-swap battery cartridge tray for battery cells or diagnostic probes',
    slot_1: 'Rear AC power distribution panel anchor for plugging in power distribution cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_pro',
      options: ['obsidian_pro', 'arctic_datacenter', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    towerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.40,
      max: 0.64,
      step: 0.04
    },
    hasTopCarrier: {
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
      label: 'Obsidian Pro 1500VA',
      values: { colorway: 'obsidian_pro', accentColor: '', towerHeight: 0.48, hasTopCarrier: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic 750VA',
      values: { colorway: 'arctic_datacenter', accentColor: '', towerHeight: 0.40, hasTopCarrier: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Industrial 3000VA Service',
      values: { colorway: 'industrial_amber', accentColor: '', towerHeight: 0.64, hasTopCarrier: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Server Room Night Mode',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', towerHeight: 0.52, hasTopCarrier: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Datacenter Tower',
      values: { colorway: 'arctic_datacenter', accentColor: '#3FB950', towerHeight: 0.60, hasTopCarrier: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'server_rack_cabinet',
    'surge_protector_strip',
    'desktop_workstation_pc',
    'network_patch_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_pro', 'arctic_datacenter', 'industrial_amber'], 'obsidian_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const towerHeight = clamp(options.towerHeight, 0.40, 0.64, 0.48);
  const hasTopCarrier = options.hasTopCarrier !== undefined ? Boolean(options.hasTopCarrier) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, towerHeight, hasTopCarrier, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_pro:      { body: '#2C313A', bezel: '#1D2128', trim: '#B8C4D0', rubber: '#1F2329', battery: '#3B424D', tab: '#FF9E2C', led: '#00E5FF', copper: '#D48A42', breaker: '#C93B4B' },
    arctic_datacenter: { body: '#DCE3EC', bezel: '#434C59', trim: '#98A6B8', rubber: '#2C313A', battery: '#4A5464', tab: '#2F6FD6', led: '#3FB950', copper: '#D48A42', breaker: '#C93B4B' },
    industrial_amber:  { body: '#3B414B', bezel: '#252930', trim: '#D4A24C', rubber: '#1E2126', battery: '#524634', tab: '#FF9E2C', led: '#FF9E2C', copper: '#C87D36', breaker: '#D93848' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_pro;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.022 * S;
  const bodyW = 0.215 * S;
  const bodyH = towerHeight * S;
  const bodyD = 0.445 * S;
  const bayOuterH = Math.min(bodyH * 0.44, 0.22 * S);
  const upperH = bodyH - bayOuterH;
  const bayWall = 0.022 * S;
  const bayInnerW = bodyW - bayWall * 2;
  const bayInnerH = bayOuterH - bayWall * 2;
  const bayDepth = 0.28 * S;
  const bayCenterY = footH + bayOuterH * 0.5;
  const upperCenterY = footH + bayOuterH + upperH * 0.5;
  const topY = footH + bodyH;
  const frontZ = bodyD * 0.5;
  const rearZ = -bodyD * 0.5;
  const trayStroke = 0.20 * S;
  const doorOpenFrac = Math.min(1.0, openAmount / 0.40);
  const traySlideFrac = Math.max(0.0, (openAmount - 0.38) / 0.62);
  const outletRows = towerHeight >= 0.54 ? 4 : 3;

  const L = strictLayout({
    S, footH, bodyW, bodyH, bodyD, bayOuterH, upperH, bayWall,
    bayInnerW, bayInnerH, bayDepth, bayCenterY, upperCenterY, topY,
    frontZ, rearZ, trayStroke, doorOpenFrac, traySlideFrac, outletRows,
    smoothness: clamp(roleProfile.smoothness, 2.35, 2.65, 2.55)
  });

  const matBody = makeMat('mat_ups_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.12, hdrMetalness: 0.35, microKind: 'panel_lines'
  });
  const matBezel = makeMat('mat_ups_bezel', 'secondary_trim', {
    color: pal.bezel, roughness: 0.40, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_ups_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ups_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBattery = makeMat('mat_ups_battery', 'secondary_trim', {
    color: pal.battery, roughness: 0.58, metalness: 0.06
  });
  const matTab = makeMat('mat_ups_tab', 'cloth_accent', {
    color: pal.tab, roughness: 0.62, metalness: 0.04
  });
  const matCopper = makeMat('mat_ups_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBreaker = makeMat('mat_ups_breaker', 'cloth_accent', {
    color: pal.breaker, roughness: 0.42, metalness: 0.05
  });
  const matGlass = makeMat('mat_ups_glass', 'glass_clear', {
    color: '#1A2636', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_ups_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.45,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matOledDecal = makeCanvasDecal('mat_ups_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#09111B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A56';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('ONLINE  230V AC', 26, 54, w - 52);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('BATT 100%', 26, 108, 210);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillText('LOAD 42%', 265, 108, 210);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = '#3FB950';
      ctx2d.fillRect(26 + i * 32, 126, 24, 34);
    }
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 3 ? '#00E5FF' : '#1B2E42';
      ctx2d.fillRect(265 + i * 32, 126, 24, 34);
    }
    ctx2d.fillStyle = '#9BBAD6';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('RUNTIME 48 MIN  ·  50.0 Hz', 26, 214, w - 52);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matBattDecal = makeCanvasDecal('mat_ups_batt_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(8, 8, w - 16, 36);
    ctx2d.fillStyle = '#181B20';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('HOT-SWAP RBC 24V', 18, 34, w - 36);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEALED LEAD-ACID PACK', 16, 76, w - 32);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DO NOT INCINERATE · RECYCLE', 16, 108, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.04, transparent: false });

  const matRearSpec = makeCanvasDecal('mat_ups_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8E99A8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SMART-UPS 1500VA', 18, 38, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('BACKUP + SURGE OUTLETS', 18, 72, w - 36);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('INPUT: 230V~ 50/60Hz 10A', 18, 104, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.08, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_pro;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ups_body) matByName.mat_ups_body.color.set(p.body);
    if (matByName.mat_ups_bezel) matByName.mat_ups_bezel.color.set(p.bezel);
    if (matByName.mat_ups_trim) matByName.mat_ups_trim.color.set(p.trim);
    if (matByName.mat_ups_rubber) matByName.mat_ups_rubber.color.set(p.rubber);
    if (matByName.mat_ups_battery) matByName.mat_ups_battery.color.set(p.battery);
    if (matByName.mat_ups_tab) matByName.mat_ups_tab.color.set(p.tab);
    if (matByName.mat_ups_led) {
      matByName.mat_ups_led.color.set(lHex);
      setDayEmissive(matByName.mat_ups_led, lHex, 0.45);
      setNightEmissive(matByName.mat_ups_led, lHex, 1.55);
    }
    if (matByName.mat_ups_oled_decal) {
      setDayEmissive(matByName.mat_ups_oled_decal, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_ups_oled_decal, '#FFFFFF', 1.15);
    }
  });

  // 1. Heavy-duty anti-vibration rubber feet
  const footGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.026 * S, L.footH * 0.6], [0.020 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`ups_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.036 * S), 0, sz * (L.bodyD * 0.5 - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Two-tier main tower housing: genuine hollow lower battery bay + upper electronics chassis
  const lowerBayGeo = makeRecessedPanel(L.bodyW, L.bayOuterH, L.bodyD, L.bayWall, L.bayDepth, 0.012 * S, { upAxis: '+z' });
  const lowerBayMesh = markNamedPart(makeMesh('ups_lower_battery_bay', lowerBayGeo, matBody));
  lowerBayMesh.position.set(0, L.bayCenterY, 0);
  animGroup.add(lowerBayMesh);
  lowerBayGeo.dispose();

  const upperBodyGeo = makeRoundedBox(L.bodyW - 0.004 * S, L.upperH + 0.012 * S, L.bodyD - 0.004 * S, 0.016 * S, 2, L.smoothness);
  const upperBodyMesh = markNamedPart(makeMesh('ups_upper_chassis', upperBodyGeo, matBody));
  upperBodyMesh.position.set(0, L.upperCenterY - 0.004 * S, 0);
  animGroup.add(upperBodyMesh);
  upperBodyGeo.dispose();

  // Midline structural belt seam trim separating upper inverter bay & lower battery compartment
  const beltTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.010 * S, 0.014 * S, L.bodyD + 0.008 * S, 0.004 * S, 1, 2.8));
  const beltTrim = makeMesh('ups_midline_trim', beltTrimGeo, matTrim);
  beltTrim.position.set(0, L.footH + L.bayOuterH, 0);
  animGroup.add(beltTrim);
  beltTrimGeo.dispose();

  // Top crown plate & recessed top cooling vents
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.022 * S, 0.016 * S, L.bodyD - 0.036 * S, 0.006 * S, 2, 2.5));
  const crownMesh = markNamedPart(makeMesh('ups_top_crown', crownGeo, matBezel));
  crownMesh.position.set(0, L.topY + 0.004 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const topVentGeo = makeRoundedBox(L.bodyW * 0.56, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const vz = -L.bodyD * 0.30 + i * 0.032 * S;
    const vent = makeMesh(`ups_top_vent_${i + 1}`, topVentGeo, matRubber);
    vent.position.set(0, L.topY + 0.011 * S, vz);
    animGroup.add(vent);
  }
  topVentGeo.dispose();

  // 3. Upper front sculpted bezel, OLED telemetry console, tactile buttons & status LED bar
  const frontBezelW = L.bodyW - 0.012 * S;
  const frontBezelH = L.upperH - 0.016 * S;
  const frontBezelD = 0.030 * S;
  const frontBezelGeo = makeRoundedBox(frontBezelW, frontBezelH, frontBezelD, 0.010 * S, 2, L.smoothness);
  const frontBezel = markNamedPart(makeMesh('ups_front_upper_bezel', frontBezelGeo, matBezel));
  frontBezel.position.set(0, L.upperCenterY, L.frontZ + 0.004 * S);
  animGroup.add(frontBezel);
  frontBezelGeo.dispose();

  const bezelFaceZ = L.frontZ + 0.004 * S + frontBezelD * 0.5;

  // Recessed OLED screen frame proud of front bezel
  const oledW = frontBezelW * 0.78;
  const oledH = Math.min(frontBezelH * 0.44, 0.088 * S);
  const oledY = L.upperCenterY + frontBezelH * 0.16;
  const oledFrameGeo = makeRecessedPanel(oledW, oledH, 0.018 * S, 0.010 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const oledFrame = markNamedPart(makeMesh('ups_oled_frame', oledFrameGeo, matTrim));
  oledFrame.position.set(0, oledY, bezelFaceZ + 0.003 * S);
  animGroup.add(oledFrame);
  oledFrameGeo.dispose();

  // Opaque OLED backing plate inside recess + 512px telemetry decal + front protective glass
  const oledBackGeo = makeRoundedBox(oledW - 0.022 * S, oledH - 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.8);
  const oledBack = makeMesh('ups_oled_panel', oledBackGeo, matRubber);
  oledBack.position.set(0, oledY, bezelFaceZ + 0.003 * S);
  animGroup.add(oledBack);
  oledBackGeo.dispose();

  mountSurfaceDecal('ups_oled_screen_decal', oledBack, matOledDecal, [oledW - 0.026 * S, oledH - 0.026 * S], {
    face: '+z',
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  const oledGlassGeo = makeRoundedBox(oledW - 0.018 * S, oledH - 0.018 * S, 0.003 * S, 0.002 * S, 1, 2.8);
  const oledGlass = makeMesh('ups_oled_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(0, oledY, bezelFaceZ + 0.011 * S);
  animGroup.add(oledGlass);
  oledGlassGeo.dispose();

  // Horizontal glowing status LED bar below OLED
  const ledBarGeo = makeRoundedBox(oledW * 0.88, 0.010 * S, 0.008 * S, 0.004 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('ups_status_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, oledY - oledH * 0.5 - 0.018 * S, bezelFaceZ + 0.002 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Tactile Power Button with glowing halo ring + Mute / Menu buttons
  const btnY = oledY - oledH * 0.5 - 0.048 * S;
  const rPowerBtn = 0.015 * S;
  const powerRingGeo = new THREE.TorusGeometry(rPowerBtn, 0.0032 * S, 8, 16);
  const powerRing = makeMesh('ups_power_ring', powerRingGeo, matLed, false);
  powerRing.position.set(0, btnY, bezelFaceZ + 0.004 * S);
  const powerCapGeo = new THREE.CylinderGeometry(rPowerBtn * 0.78, rPowerBtn * 0.82, 0.010 * S, 12);
  const powerCap = markNamedPart(makeMesh('ups_power_button', powerCapGeo, matTrim));
  powerCap.rotation.x = Math.PI * 0.5;
  powerCap.position.set(0, btnY, bezelFaceZ + 0.002 * S);
  animGroup.add(powerRing, powerCap);
  powerRingGeo.dispose(); powerCapGeo.dispose();

  const sideBtnGeo = makeRoundedBox(0.022 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const sBtn = makeMesh(`ups_ctrl_btn_${sgn > 0 ? 'l' : 'r'}`, sideBtnGeo, matTrim);
    sBtn.position.set(sgn * 0.046 * S, btnY, bezelFaceZ + 0.002 * S);
    animGroup.add(sBtn);
  }
  sideBtnGeo.dispose();

  // 4. Side cooling louver bays (+X and -X)
  const louverD = 0.024 * S;
  const louverRecess = 0.012 * S;
  const louverH = L.upperH * 0.62;
  const louverLen = L.bodyD * 0.54;
  const louverSlats = 5;
  const slatGeo = makeRoundedBox(0.008 * S, 0.009 * S, louverLen - 0.036 * S, 0.002 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sidePanelGeo = makeRecessedPanel(louverD, louverH, louverLen, 0.014 * S, louverRecess, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const sidePanel = makeMesh(`ups_side_vent_bay_${tag}`, sidePanelGeo, matBezel);
    sidePanel.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.upperCenterY, 0.01 * S);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();

    for (let i = 0; i < louverSlats; i++) {
      const sy = L.upperCenterY - louverH * 0.34 + (i / (louverSlats - 1)) * (louverH * 0.68);
      const slat = makeMesh(`ups_side_slat_${tag}_${i + 1}`, slatGeo, matTrim);
      slat.position.set(sgn * (L.bodyW * 0.5 + 0.010 * S), sy, 0.01 * S);
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 5. Articulated Front Battery Service Door (hinge_mechanism) + Hot-Swap Battery Cartridge (prismatic_slide)
  const doorW = L.bodyW - 0.012 * S;
  const doorH = L.bayOuterH - 0.016 * S;
  const doorD = 0.024 * S;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [-doorW * 0.5, L.bayCenterY, L.frontZ + 0.002 * S], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -L.doorOpenFrac * 1.72, 0] });

  const doorPanelGeo = makeRoundedBox(doorW, doorH, doorD, 0.009 * S, 2, L.smoothness);
  const doorPanel = markNamedPart(makeMesh('ups_battery_door', doorPanelGeo, matBezel));
  doorPanel.position.set(doorW * 0.5, 0, doorD * 0.5);
  doorOffset.add(doorPanel);
  doorPanelGeo.dispose();

  // Intake louver slots + recessed finger-pull latch on the service door
  const doorSlotGeo = makeRoundedBox(doorW * 0.72, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const dy = -doorH * 0.28 + i * (doorH * 0.18);
    const dSlot = makeMesh(`ups_door_vent_${i + 1}`, doorSlotGeo, matRubber);
    dSlot.position.set(doorW * 0.48, dy, doorD + 0.001 * S);
    doorOffset.add(dSlot);
  }
  doorSlotGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, doorH * 0.42, 0.014 * S, 0.004 * S, 1, 2.8));
  const latch = makeMesh('ups_door_latch', latchGeo, matTrim);
  latch.position.set(doorW - 0.018 * S, 0, doorD + 0.003 * S);
  doorOffset.add(latch);
  latchGeo.dispose();

  // Prismatic Hot-Swap Battery Cartridge inside the hollow lower bay
  const cartW = L.bayInnerW - 0.018 * S;
  const cartH = L.bayInnerH - 0.018 * S;
  const cartD = L.bayDepth - 0.028 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_battery_pivot', animGroup, [0, L.bayCenterY, L.frontZ - L.bayDepth + cartD * 0.5 + 0.012 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, L.traySlideFrac * L.trayStroke] });

  const cartBodyGeo = makeRoundedBox(cartW, cartH, cartD, 0.008 * S, 2, 2.6);
  const cartBody = markNamedPart(makeMesh('ups_battery_cartridge', cartBodyGeo, matBattery));
  drawerOff.add(cartBody);
  cartBodyGeo.dispose();

  mountSurfaceDecal('ups_battery_label_decal', cartBody, matBattDecal, [cartW * 0.80, cartH * 0.54], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0035 * S,
    parent: drawerOff
  });

  // High-visibility pull handle tab + twin copper quick-disconnect terminals
  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(cartW * 0.58, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const pullTab = makeMesh('ups_battery_pull_tab', pullTabGeo, matTab);
  pullTab.position.set(0, -cartH * 0.30, cartD * 0.5 + 0.008 * S);
  drawerOff.add(pullTab);
  pullTabGeo.dispose();

  const termGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.014 * S, 0.003 * S, 1, 2.6);
  for (const sgn of [-1, 1]) {
    const term = makeMesh(`ups_batt_terminal_${sgn > 0 ? 'pos' : 'neg'}`, termGeo, matCopper);
    term.position.set(sgn * cartW * 0.28, cartH * 0.38, cartD * 0.5 - 0.002 * S);
    drawerOff.add(term);
  }
  termGeo.dispose();

  // 6. Detailed Rear Panel (-Z): Exhaust Fan Grille, AC Outlet Bank, Circuit Breaker & Telemetry Ports
  const rearPanelW = L.bodyW - 0.026 * S;
  const rearPanelH = L.bodyH - 0.044 * S;
  const rearBayD = 0.026 * S;
  const rearBayRecess = 0.012 * S;
  const rearBayGeo = makeRecessedPanel(rearPanelW, rearPanelH, rearBayD, 0.012 * S, rearBayRecess, 0.004 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('ups_rear_io_panel', rearBayGeo, matBezel));
  rearBay.position.set(0, L.footH + L.bodyH * 0.5, L.rearZ - 0.006 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearBackZ = L.rearZ - 0.006 * S - rearBayD * 0.5 + rearBayRecess;

  // Rear spec plate decal at upper rear
  const rearSpecBackGeo = makeRoundedBox(rearPanelW * 0.80, 0.056 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const rearSpecBack = makeMesh('ups_rear_spec_plate', rearSpecBackGeo, matRubber);
  rearSpecBack.position.set(0, L.topY - 0.056 * S, rearBackZ - 0.003 * S);
  animGroup.add(rearSpecBack);
  rearSpecBackGeo.dispose();

  mountSurfaceDecal('ups_rear_spec_decal', rearSpecBack, matRearSpec, [rearPanelW * 0.76, 0.050 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Rear exhaust fan shroud + concentric grille rings + center hub
  const rFan = Math.min(rearPanelW * 0.28, 0.046 * S);
  const fanY = L.topY - 0.145 * S;
  const fanHousingGeo = new THREE.CylinderGeometry(rFan * 1.06, rFan * 1.06, 0.014 * S, 16);
  const fanHousing = makeMesh('ups_rear_fan_shroud', fanHousingGeo, matRubber);
  fanHousing.rotation.x = Math.PI * 0.5;
  fanHousing.position.set(0, fanY, rearBackZ - 0.004 * S);
  animGroup.add(fanHousing);
  fanHousingGeo.dispose();

  for (const [idx, radScale] of [[1, 0.92], [2, 0.60]]) {
    const ringGeo = new THREE.TorusGeometry(rFan * radScale, 0.0032 * S, 6, 16);
    const ring = makeMesh(`ups_fan_grille_ring_${idx}`, ringGeo, matTrim);
    ring.position.set(0, fanY, rearBackZ - 0.011 * S);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  const fanHubGeo = new THREE.CylinderGeometry(rFan * 0.26, rFan * 0.26, 0.012 * S, 10);
  const fanHub = makeMesh('ups_fan_hub', fanHubGeo, matTrim);
  fanHub.rotation.x = Math.PI * 0.5;
  fanHub.position.set(0, fanY, rearBackZ - 0.008 * S);
  animGroup.add(fanHub);
  fanHubGeo.dispose();

  // Rear AC Battery-Backup & Surge Outlet Bank (2 columns x 3 or 4 rows)
  const outletGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.012 * S, 0.004 * S, 1, 2.8);
  const outletTrimGeo = makeRoundedBox(0.042 * S, 0.031 * S, 0.006 * S, 0.003 * S, 1, 2.8);
  const outletTopY = fanY - rFan - 0.036 * S;
  const outletStepY = 0.038 * S;
  for (let row = 0; row < L.outletRows; row++) {
    const oy = outletTopY - row * outletStepY;
    if (oy < L.footH + 0.088 * S) break;
    for (const sgn of [-1, 1]) {
      const ox = sgn * 0.036 * S;
      const colMat = sgn > 0 ? matTrim : matTab;
      const oTrim = makeMesh(`ups_outlet_trim_${row + 1}_${sgn > 0 ? 'l' : 'r'}`, outletTrimGeo, colMat);
      oTrim.position.set(ox, oy, rearBackZ - 0.003 * S);
      const outlet = makeMesh(`ups_outlet_${row + 1}_${sgn > 0 ? 'l' : 'r'}`, outletGeo, matRubber);
      outlet.position.set(ox, oy, rearBackZ - 0.007 * S);
      animGroup.add(oTrim, outlet);
    }
  }
  outletGeo.dispose(); outletTrimGeo.dispose();

  // Bottom rear IEC C14 AC Inlet, Red Circuit Breaker Button, USB/RJ45 Telemetry Port & Ground Lug
  const ioBottomY = L.footH + 0.052 * S;
  const acInletGeo = makeRoundedBox(0.038 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const acInlet = markNamedPart(makeMesh('ups_rear_ac_inlet', acInletGeo, matRubber));
  acInlet.position.set(-0.038 * S, ioBottomY, rearBackZ - 0.006 * S);
  animGroup.add(acInlet);
  acInletGeo.dispose();

  const breakerGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.016 * S, 10);
  const breaker = markNamedPart(makeMesh('ups_rear_circuit_breaker', breakerGeo, matBreaker));
  breaker.rotation.x = Math.PI * 0.5;
  breaker.position.set(0.012 * S, ioBottomY, rearBackZ - 0.007 * S);
  animGroup.add(breaker);
  breakerGeo.dispose();

  const portBlockGeo = makeRoundedBox(0.034 * S, 0.020 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const portBlock = makeMesh('ups_rear_telemetry_ports', portBlockGeo, matTrim);
  portBlock.position.set(0.052 * S, ioBottomY, rearBackZ - 0.006 * S);
  animGroup.add(portBlock);
  portBlockGeo.dispose();

  const rLug = 0.007 * S;
  const gndLugGeo = new THREE.CylinderGeometry(rLug, rLug, 0.014 * S, 8);
  const gndLug = makeMesh('ups_rear_ground_lug', gndLugGeo, matCopper);
  gndLug.rotation.x = Math.PI * 0.5;
  gndLug.position.set(-0.072 * S, ioBottomY, rearBackZ - 0.006 * S);
  animGroup.add(gndLug);
  gndLugGeo.dispose();

  // 7. Structure Knob: Top Heavy-Duty Carry Rails, SNMP Wireless Telemetry Pod & Rear Cable-Retention Guard
  if (hasTopCarrier) {
    const railH = 0.036 * S;
    const railZ0 = -L.bodyD * 0.34;
    const railZ1 = L.bodyD * 0.34;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const rx = sgn * (L.bodyW * 0.5 - 0.028 * S);
      makeStrutBetween(`ups_rail_post_f_${tag}`, [rx, L.topY + 0.002 * S, railZ1], [rx, L.topY + railH, railZ1], 0.0085 * S, matTrim, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`ups_rail_post_b_${tag}`, [rx, L.topY + 0.002 * S, railZ0], [rx, L.topY + railH, railZ0], 0.0085 * S, matTrim, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`ups_rail_bar_${tag}`, [rx, L.topY + railH, railZ0], [rx, L.topY + railH, railZ1], 0.0095 * S, matTrim, { parent: animGroup, embed: 0.008 * S });
    }

    // Asymmetric SNMP smart telemetry dongle + stub antenna on rear-left corner
    const podGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, -0.016 * S], [0.024 * S, -0.016 * S], [0.028 * S, 0.016 * S], [-0.028 * S, 0.016 * S]],
      0.032 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const snmpPod = markNamedPart(makeMesh('ups_snmp_telemetry_pod', podGeo, matBezel));
    snmpPod.position.set(L.bodyW * 0.24, L.topY + 0.016 * S, -L.bodyD * 0.38);
    animGroup.add(snmpPod);
    podGeo.dispose();

    makeStrutBetween('ups_snmp_antenna', [L.bodyW * 0.24, L.topY + 0.028 * S, -L.bodyD * 0.38], [L.bodyW * 0.24, L.topY + 0.115 * S, -L.bodyD * 0.40], [0.0055 * S, 0.0038 * S], matRubber, { parent: animGroup, embed: 0.010 * S });

    // Rear horizontal cable-retention guard bar
    const guardZ = L.rearZ - 0.044 * S;
    const guardY = L.footH + L.bodyH * 0.26;
    const guardHalfX = L.bodyW * 0.42;
    makeStrutBetween('ups_cable_guard_l', [guardHalfX, guardY, L.rearZ], [guardHalfX, guardY, guardZ], 0.006 * S, matTrim, { parent: animGroup, embed: 0.010 * S });
    makeStrutBetween('ups_cable_guard_r', [-guardHalfX, guardY, L.rearZ], [-guardHalfX, guardY, guardZ], 0.006 * S, matTrim, { parent: animGroup, embed: 0.010 * S });
    makeStrutBetween('ups_cable_guard_bar', [-guardHalfX, guardY, guardZ], [guardHalfX, guardY, guardZ], 0.0065 * S, matTrim, { parent: animGroup, embed: 0.006 * S });
  }

  // 8. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.topY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOff, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.bodyH * 0.45, L.rearZ - 0.018 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ups_tower',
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