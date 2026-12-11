// Asset: laboratory_server_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Role: Clinical Lab Pro / Storage Equipment Cabinet with Hinged Glass Door & Prismatic KVM Console
// Rig: hinge_mechanism (door_l_pivot [Y] + drawer_kvm_pivot [prismatic Z]) | Zeroed Rest Pose

export const meta = {
  id: 'laboratory_server_cabinet',
  name: 'Laboratory Server Cabinet',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'equipment_rack', 'customizable_colorway'],
  sceneTags: ['laboratory', 'server', 'cabinet', 'rack', 'tech', 'office', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside server bay for diagnostic modules or hot-swap data cartridges',
    tabletop_center: 'Pull-out KVM diagnostic tray surface for calibration tablets or tools',
    top_stack: 'Top deck of cabinet or cooling shroud for network switches or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'obsidian_rack', 'cobalt_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.10,
      step: 0.05
    },
    bladeTiers: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasTopCoolingUnit: {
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
      label: 'Clinical Lab Rack',
      values: { colorway: 'clinical_white', accentColor: '', cabinetHeight: 1.85, bladeTiers: 4, hasTopCoolingUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Obsidian Cabinet',
      values: { colorway: 'obsidian_rack', accentColor: '', cabinetHeight: 1.45, bladeTiers: 3, hasTopCoolingUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Height Cobalt Cluster',
      values: { colorway: 'cobalt_lab', accentColor: '', cabinetHeight: 2.10, bladeTiers: 5, hasTopCoolingUnit: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Telemetry Rack',
      values: { colorway: 'obsidian_rack', accentColor: '#00E5FF', cabinetHeight: 1.90, bladeTiers: 4, hasTopCoolingUnit: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Maintenance Bay',
      values: { colorway: 'clinical_white', accentColor: '#FF9E2C', cabinetHeight: 1.70, bladeTiers: 5, hasTopCoolingUnit: false, openAmount: 0.7, nightMode: false }
    }
  },
  relatedAssets: [
    'laboratory_workstation_desk',
    'portable_oscilloscope_cart',
    'cryo_sample_freezer',
    'modular_server_ups_unit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'obsidian_rack', 'cobalt_lab'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.45, 2.10, 1.85);
  const bladeTiers = clampInt(options.bladeTiers, 3, 5, 4);
  const hasTopCoolingUnit = options.hasTopCoolingUnit !== undefined ? Boolean(options.hasTopCoolingUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, bladeTiers, hasTopCoolingUnit, openAmount, nightMode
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
    clinical_white: { shell: '#E6ECF2', frame: '#363E4A', blade: '#2B313C', metal: '#B8C4D0', rubber: '#262A30', glass: '#7CC6E8', led: '#00E5FF', warn: '#FF9E2C' },
    obsidian_rack:  { shell: '#303640', frame: '#1F242C', blade: '#252B34', metal: '#9AA7B6', rubber: '#181B20', glass: '#5FA8D3', led: '#3FB950', warn: '#FF9E2C' },
    cobalt_lab:     { shell: '#2F5FA8', frame: '#273142', blade: '#232A36', metal: '#C2CDD8', rubber: '#20242A', glass: '#8FD3F4', led: '#00E5FF', warn: '#FF5C5C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const cabW = 0.76;
  const cabD = 0.84;
  const footH = 0.062;
  const plinthH = 0.082;
  const roofCapH = 0.056;
  const coolH = hasTopCoolingUnit ? 0.145 : 0.0;
  const bodyH = cabinetHeight - footH - plinthH - roofCapH;
  const frameWall = 0.054;
  const recessDepth = cabD - 0.085;
  const innerW = cabW - frameWall * 2;
  const innerH = bodyH - frameWall * 2;
  const bodyBotY = footH + plinthH;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const roofTopY = bodyTopY + roofCapH;
  const kvmH = 0.072;
  const kvmY = bodyBotY + frameWall + innerH * 0.42;
  const kvmStroke = 0.34;
  const doorW = cabW - 0.036;
  const doorH = bodyH - 0.028;
  const doorThick = 0.034;

  const L = strictLayout({
    cabW, cabD, cabH: cabinetHeight, footH, plinthH, roofCapH, coolH,
    bodyH, frameWall, recessDepth, innerW, innerH,
    bodyBotY, bodyCenterY, bodyTopY, roofTopY,
    kvmH, kvmY, kvmStroke, doorW, doorH, doorThick,
    bladeTiers, hasTopCoolingUnit
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_cab_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_cab_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.54, metalness: 0.32, hdrMetalness: 0.60,
    microKind: 'panel_lines'
  });
  const matBlade = makeMat('mat_cab_blade', 'secondary_trim', {
    color: pal.blade, roughness: 0.58, metalness: 0.36, hdrMetalness: 0.66,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_cab_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cab_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_cab_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarn = makeMat('mat_cab_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.25
  });

  const matLcdDecal = makeCanvasDecal('mat_cab_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E4A6E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('LAB-CLUSTER 04  [OK]', 18, 36, w - 36);
    ctx2d.fillStyle = '#8AD8FF';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('TEMP 21.4C   LOAD 68%', 18, 66, w - 36);
    for (let i = 0; i < 12; i++) {
      const bh = 12 + ((i * 19 + 7) % 34);
      ctx2d.fillStyle = i > 9 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(18 + i * 24, h - 14 - bh, 16, bh);
    }
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    for (let i = 0; i <= 16; i++) {
      const px = 320 + i * 11;
      const py = 92 + Math.sin(i * 0.9) * 16;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();
  }, {
    width: 512, height: 128, roughness: 0.16, metalness: 0.05, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.30,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cab_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C232D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(14, 14, 12, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('RACK // LAB-04', 38, 46, w - 52);
    ctx2d.fillStyle = '#9AA7B6';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('BIOSAFETY TELEMETRY', 38, 76, w - 52);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.20, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cab_shell) matByName.mat_cab_shell.color.set(p.shell);
    if (matByName.mat_cab_frame) matByName.mat_cab_frame.color.set(p.frame);
    if (matByName.mat_cab_blade) matByName.mat_cab_blade.color.set(p.blade);
    if (matByName.mat_cab_metal) matByName.mat_cab_metal.color.set(p.metal);
    if (matByName.mat_cab_rubber) matByName.mat_cab_rubber.color.set(p.rubber);
    if (matByName.mat_cab_glass) matByName.mat_cab_glass.color.set(p.glass);
    if (matByName.mat_cab_led) {
      matByName.mat_cab_led.color.set(lHex);
      setDayEmissive(matByName.mat_cab_led, lHex, 0.35);
      setNightEmissive(matByName.mat_cab_led, lHex, 1.55);
    }
    if (matByName.mat_cab_warn) {
      matByName.mat_cab_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_cab_warn, p.warn, 0.25);
      setNightEmissive(matByName.mat_cab_warn, p.warn, 1.25);
    }
    if (matByName.mat_cab_lcd_decal) {
      setDayEmissive(matByName.mat_cab_lcd_decal, lHex, 0.30);
      setNightEmissive(matByName.mat_cab_lcd_decal, lHex, 1.10);
    }
  });

  // --- Primary Structure: Leveling Feet, Plinth, Recessed Hollow Chassis & Roof Cap ---
  const footGeo = makeLatheProfile([
    [0, 0], [0.040, 0], [0.042, 0.016], [0.028, 0.026], [0.020, L.footH + 0.015], [0, L.footH + 0.015]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cab_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.cabW * 0.5 - 0.095), 0, sz * (L.cabD * 0.5 - 0.095));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020, L.plinthH, L.cabD + 0.020, 0.016, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('cab_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthVentGeo = makeRecessedPanel(L.cabW * 0.68, L.plinthH * 0.52, 0.022, 0.010, 0.014, 0.004, { upAxis: '+z' });
  const plinthVent = makeMesh('cab_plinth_intake', plinthVentGeo, matBlade);
  plinthVent.position.set(0, L.footH + L.plinthH * 0.5, L.cabD * 0.5 + 0.012);
  animGroup.add(plinthVent);
  plinthVentGeo.dispose();

  const bodyGeo = makeRecessedPanel(L.cabW, L.bodyH, L.cabD, L.frameWall, L.recessDepth, 0.018, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('cab_chassis', bodyGeo, matShell));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022, L.roofCapH, L.cabD + 0.022, 0.016, 2, smoothVal));
  const roofMesh = markNamedPart(makeMesh('cab_roof_cap', roofGeo, matFrame));
  roofMesh.position.set(0, L.bodyTopY + L.roofCapH * 0.5, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  // --- Side Inspection Panels, Louvers & Corner Bumpers (±X) ---
  const sidePanelGeo = makeRecessedPanel(0.024, L.bodyH * 0.78, L.cabD * 0.74, 0.036, 0.014, 0.006, { upAxis: '+x' });
  const sidePanelGeoR = makeRecessedPanel(0.024, L.bodyH * 0.78, L.cabD * 0.74, 0.036, 0.014, 0.006, { upAxis: '-x' });
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030, 0.090, 0.030, 0.008, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sp = markNamedPart(makeMesh(`cab_side_panel_${tag}`, sx > 0 ? sidePanelGeo : sidePanelGeoR, matShell));
    sp.position.set(sx * (L.cabW * 0.5 + 0.005), L.bodyCenterY, 0);
    animGroup.add(sp);

    for (let li = 0; li < 4; li++) {
      const ly = L.bodyBotY + L.bodyH * 0.22 + li * 0.042;
      const louver = makeMesh(`cab_side_louver_${tag}_${li + 1}`, makeRoundedBox(0.016, 0.016, L.cabD * 0.44, 0.004, 1, 2.5), matFrame);
      louver.position.set(sx * (L.cabW * 0.5 + 0.010), ly, 0);
      animGroup.add(louver);
    }

    for (const sz of [-1, 1]) {
      const bump = makeMesh(`cab_bumper_${tag}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bump.position.set(sx * (L.cabW * 0.5 + 0.006), L.footH + L.plinthH * 0.5, sz * (L.cabD * 0.5 + 0.006));
      animGroup.add(bump);
    }
  }
  sidePanelGeo.dispose();
  sidePanelGeoR.dispose();
  bumperGeo.dispose();

  // --- Rear Service Face (-Z): Exhaust Louver Plenum, PDU Strip & Cable Spine ---
  const rearPlenumGeo = makeRecessedPanel(L.cabW * 0.76, L.bodyH * 0.84, 0.030, 0.032, 0.018, 0.008, { upAxis: '-z' });
  const rearPlenum = markNamedPart(makeMesh('cab_rear_plenum', rearPlenumGeo, matFrame));
  rearPlenum.position.set(0, L.bodyCenterY, -L.cabD * 0.5 - 0.008);
  animGroup.add(rearPlenum);
  rearPlenumGeo.dispose();

  const rearFanRingGeo = makeLatheProfile([
    [0.070, 0], [0.095, 0], [0.095, 0.018], [0.070, 0.018], [0.070, 0]
  ], 14);
  for (let fi = 0; fi < 3; fi++) {
    const fy = L.bodyBotY + L.bodyH * (0.26 + fi * 0.24);
    const fanRing = makeMesh(`cab_rear_fan_ring_${fi + 1}`, rearFanRingGeo, matMetal);
    fanRing.rotation.x = Math.PI / 2;
    fanRing.position.set(-0.04, fy, -L.cabD * 0.5 - 0.012);
    animGroup.add(fanRing);
  }
  rearFanRingGeo.dispose();

  const pduStrip = markNamedPart(makeMesh('cab_rear_pdu_strip', makeRoundedBox(0.068, L.bodyH * 0.76, 0.036, 0.008, 1, 2.5), matBlade));
  pduStrip.position.set(L.cabW * 0.25, L.bodyCenterY, -L.cabD * 0.5 - 0.022);
  animGroup.add(pduStrip);

  const breakerLed = makeMesh('cab_rear_breaker_led', makeRoundedBox(0.024, 0.034, 0.014, 0.004, 1, 2.5), matWarn, false);
  breakerLed.position.set(L.cabW * 0.25, L.bodyTopY - 0.18, -L.cabD * 0.5 - 0.040);
  animGroup.add(breakerLed);

  const rearCableGeo = makeTaperedTube([
    [L.cabW * 0.25, L.bodyBotY + 0.16, -L.cabD * 0.5 - 0.026],
    [L.cabW * 0.22, L.bodyBotY + 0.06, -L.cabD * 0.5 - 0.062],
    [L.cabW * 0.14, L.footH + 0.04, -L.cabD * 0.5 - 0.030]
  ], 0.012, 12, 8);
  const rearCable = makeMesh('cab_rear_power_whip', rearCableGeo, matRubber);
  animGroup.add(rearCable);
  rearCableGeo.dispose();

  // --- Optional Roof Cooling Unit & Asymmetric Side Conduit ---
  if (L.hasTopCoolingUnit) {
    const coolGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, L.coolH, L.cabD * 0.74, 0.020, 2, smoothVal));
    const coolUnit = markNamedPart(makeMesh('cab_top_cooling_unit', coolGeo, matShell));
    coolUnit.position.set(0, L.roofTopY + L.coolH * 0.5 - 0.008, -0.02);
    animGroup.add(coolUnit);
    coolGeo.dispose();

    const topFanGeo = makeLatheProfile([
      [0.095, 0], [0.125, 0], [0.125, 0.026], [0.095, 0.026], [0.095, 0]
    ], 16);
    const fanHubGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.036, 0.024], [0, 0.024]], 10);
    for (const sx of [-1, 1]) {
      const fx = sx * 0.16;
      const topFan = makeMesh(`cab_top_fan_ring_${sx > 0 ? 'l' : 'r'}`, topFanGeo, matMetal);
      topFan.position.set(fx, L.roofTopY + L.coolH - 0.010, -0.02);
      const hub = makeMesh(`cab_top_fan_hub_${sx > 0 ? 'l' : 'r'}`, fanHubGeo, matFrame);
      hub.position.set(fx, L.roofTopY + L.coolH - 0.014, -0.02);
      animGroup.add(topFan, hub);
    }
    topFanGeo.dispose();
    fanHubGeo.dispose();

    const beaconBar = makeMesh('cab_top_status_bar', makeRoundedBox(L.cabW * 0.42, 0.018, 0.018, 0.005, 1, 2.5), matLed, false);
    beaconBar.position.set(0, L.roofTopY + L.coolH * 0.55 - 0.008, L.cabD * 0.37 - 0.016);
    animGroup.add(beaconBar);

    const conduitGeo = makeTaperedTube([
      [-L.cabW * 0.38, L.roofTopY + L.coolH * 0.55, -0.14],
      [-L.cabW * 0.53, L.roofTopY + 0.04, -0.18],
      [-L.cabW * 0.53, L.bodyCenterY + 0.12, -L.cabD * 0.32],
      [-L.cabW * 0.48, L.bodyBotY + 0.24, -L.cabD * 0.46]
    ], 0.022, 16, 8);
    const conduit = markNamedPart(makeMesh('cab_side_conduit', conduitGeo, matRubber));
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  // --- Interior 19-Inch Rack Rails, UPS Battery & Modular Server Blades ---
  const railGeo = makeRoundedBox(0.028, L.innerH - 0.02, 0.032, 0.004, 1, 2.6);
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`cab_rack_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.innerW * 0.5 - 0.020), L.bodyCenterY, L.cabD * 0.5 - 0.095);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bladeW = L.innerW - 0.056;
  const bladeD = 0.56;
  const bladeFaceZ = L.cabD * 0.5 - 0.088;
  const upperCount = Math.ceil(L.bladeTiers / 2);
  const lowerCount = Math.floor(L.bladeTiers / 2);

  const upperBotY = L.kvmY + L.kvmH * 0.5 + 0.028;
  const upperTopY = L.bodyTopY - L.frameWall - 0.024;
  const upperSlotH = (upperTopY - upperBotY) / Math.max(1, upperCount);

  const lowerBotY = L.bodyBotY + L.frameWall + 0.024;
  const lowerTopY = L.kvmY - L.kvmH * 0.5 - 0.028;
  const lowerSlotH = (lowerTopY - lowerBotY) / Math.max(1, lowerCount);

  const bladeSlots = [];
  for (let i = 0; i < upperCount; i++) {
    const h = Math.min(0.185, upperSlotH - 0.020);
    const y = upperBotY + (i + 0.5) * upperSlotH;
    bladeSlots.push({ idx: bladeSlots.length + 1, y, h, isHeroLcd: i === upperCount - 1 });
  }
  for (let i = 0; i < lowerCount; i++) {
    const h = Math.min(0.200, lowerSlotH - 0.022);
    const y = lowerBotY + (i + 0.5) * lowerSlotH;
    bladeSlots.push({ idx: bladeSlots.length + 1, y, h, isHeroLcd: false });
  }

  for (const slot of bladeSlots) {
    const bMesh = markNamedPart(makeMesh(`cab_server_blade_${slot.idx}`, makeRoundedBox(bladeW, slot.h, bladeD, 0.008, 1, 2.6), matBlade));
    bMesh.position.set(0, slot.y, bladeFaceZ - bladeD * 0.5);
    animGroup.add(bMesh);

    const bezel = makeMesh(`cab_blade_bezel_${slot.idx}`, bakeConvexEdgeHighlight(makeRoundedBox(bladeW + 0.014, slot.h - 0.006, 0.020, 0.005, 1, 2.6)), matFrame);
    bezel.position.set(0, slot.y, bladeFaceZ + 0.006);
    animGroup.add(bezel);

    for (const sx of [-1, 1]) {
      const hBar = makeMesh(`cab_blade_handle_${slot.idx}_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.016, slot.h * 0.62, 0.024, 0.004, 1, 2.6), matMetal);
      hBar.position.set(sx * (bladeW * 0.5 - 0.026), slot.y, bladeFaceZ + 0.022);
      animGroup.add(hBar);
    }

    if (slot.isHeroLcd) {
      mountSurfaceDecal('cab_hero_lcd_screen', bezel, matLcdDecal, [bladeW * 0.70, Math.min(slot.h * 0.72, 0.11)], {
        face: '+z',
        surfaceOffset: 0.004,
        parent: animGroup
      });
    } else {
      const ledPipA = makeMesh(`cab_blade_led_a_${slot.idx}`, makeRoundedBox(0.018, 0.010, 0.008, 0.002, 1, 2.5), matLed, false);
      ledPipA.position.set(-bladeW * 0.34, slot.y + slot.h * 0.16, bladeFaceZ + 0.018);
      const ledPipB = makeMesh(`cab_blade_led_b_${slot.idx}`, makeRoundedBox(0.018, 0.010, 0.008, 0.002, 1, 2.5), slot.idx % 2 === 0 ? matWarn : matLed, false);
      ledPipB.position.set(-bladeW * 0.28, slot.y + slot.h * 0.16, bladeFaceZ + 0.018);
      const driveBay = makeMesh(`cab_blade_bay_${slot.idx}`, makeRoundedBox(bladeW * 0.54, slot.h * 0.44, 0.010, 0.003, 1, 2.5), matMetal);
      driveBay.position.set(bladeW * 0.08, slot.y - slot.h * 0.06, bladeFaceZ + 0.016);
      animGroup.add(ledPipA, ledPipB, driveBay);
    }
  }

  // --- Articulated Prismatic KVM Diagnostic Console Drawer ---
  const doorAngle = Math.min(1.0, openAmount * 1.8) * 1.75;
  const kvmSlide = Math.max(0.0, (openAmount - 0.35) / 0.65) * L.kvmStroke;

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_kvm_pivot', animGroup, [0, L.kvmY, bladeFaceZ + 0.012], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.kvmStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_kvm_offset', { pos: [0, 0, kvmSlide] });

  const trayW = bladeW - 0.02;
  const trayD = 0.44;
  const trayBox = markNamedPart(makeMesh('cab_kvm_tray', makeRecessedPanel(trayW, L.kvmH * 0.72, trayD, 0.018, L.kvmH * 0.46, 0.005, { upAxis: '+y' }), matFrame));
  trayBox.position.set(0, 0, -trayD * 0.5);
  const kbPad = makeMesh('cab_kvm_keyboard', makeRoundedBox(trayW * 0.72, 0.012, trayD * 0.46, 0.004, 1, 2.6), matRubber);
  kbPad.position.set(-trayW * 0.06, 0.006, -trayD * 0.34);
  const trackPad = makeMesh('cab_kvm_trackpad', makeRoundedBox(0.085, 0.012, 0.065, 0.003, 1, 2.6), matMetal);
  trackPad.position.set(trayW * 0.36, 0.006, -trayD * 0.34);
  const trayHandle = makeMesh('cab_kvm_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.020, 0.022, 0.005, 1, 2.6)), matMetal);
  trayHandle.position.set(0, 0, 0.016);
  drawerOff.add(trayBox, kbPad, trackPad, trayHandle);

  // --- Articulated Front Smoked-Glass Door (Hinged on +X, Swings Outward via +Y) ---
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabW * 0.5 - 0.018, L.bodyCenterY, L.cabD * 0.5 + 0.014], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, doorAngle, 0] });

  const stileW = 0.064;
  const topRailH = 0.115;
  const botRailH = 0.085;
  const glassW = L.doorW - stileW * 2;
  const glassH = L.doorH - topRailH - botRailH;
  const glassCenterY = (botRailH - topRailH) * 0.5;

  const stileL = markNamedPart(makeMesh('cab_door_stile_l', bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008, 2, smoothVal)), matFrame));
  stileL.position.set(-stileW * 0.5, 0, 0);
  const stileR = makeMesh('cab_door_stile_r', bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008, 2, smoothVal)), matFrame);
  stileR.position.set(-L.doorW + stileW * 0.5, 0, 0);

  const railTop = markNamedPart(makeMesh('cab_door_rail_top', bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.012, topRailH, L.doorThick, 0.008, 2, smoothVal)), matFrame));
  railTop.position.set(-L.doorW * 0.5, L.doorH * 0.5 - topRailH * 0.5, 0);
  const railBot = makeMesh('cab_door_rail_bot', bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.012, botRailH, L.doorThick, 0.008, 2, smoothVal)), matFrame);
  railBot.position.set(-L.doorW * 0.5, -L.doorH * 0.5 + botRailH * 0.5, 0);

  const glassMesh = markNamedPart(makeMesh('cab_door_glass', makeRoundedBox(glassW + 0.006, glassH + 0.006, 0.010, 0.003, 1, 2.5), matGlass, false));
  glassMesh.position.set(-L.doorW * 0.5, glassCenterY, 0);

  const handleBase = makeMesh('cab_door_handle_base', bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.24, 0.022, 0.006, 1, 2.6)), matMetal);
  handleBase.position.set(-L.doorW + 0.034, -0.04, L.doorThick * 0.5 + 0.010);
  const handleGrip = makeMesh('cab_door_handle_grip', bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.16, 0.026, 0.006, 1, 2.5)), matRubber);
  handleGrip.position.set(-L.doorW + 0.034, -0.04, L.doorThick * 0.5 + 0.030);
  const lockLed = makeMesh('cab_door_lock_led', makeRoundedBox(0.016, 0.024, 0.010, 0.003, 1, 2.5), matLed, false);
  lockLed.position.set(-L.doorW + 0.034, 0.055, L.doorThick * 0.5 + 0.022);

  doorOff.add(stileL, stileR, railTop, railBot, glassMesh, handleBase, handleGrip, lockLed);

  mountSurfaceDecal('cab_door_id_badge', railTop, matBadgeDecal, [0.22, 0.078], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: doorOff
  });

  // Heavy Hinge Knuckles Bridging Chassis to Door
  for (const hy of [L.bodyCenterY - L.doorH * 0.34, L.bodyCenterY + L.doorH * 0.34]) {
    makeStrutBetween(`cab_hinge_knuckle_${hy > L.bodyCenterY ? 'top' : 'bot'}`,
      [L.cabW * 0.5 - 0.014, hy - 0.032, L.cabD * 0.5 + 0.014],
      [L.cabW * 0.5 - 0.014, hy + 0.032, L.cabD * 0.5 + 0.014],
      0.014, matMetal, { parent: animGroup, embed: 0.006 }
    );
  }

  // --- Standard Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.kvmY + 0.18, bladeFaceZ - 0.12], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', drawerOff, [0, 0.024, -trayD * 0.32], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.roofTopY + (L.hasTopCoolingUnit ? L.coolH - 0.008 : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, bodyMesh, roofMesh], {
    name: 'col_cabinet_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOff, {
    name: 'col_cabinet_door',
    type: 'box',
    parentNode: doorOff,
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