// Asset: rackmount_server_chassis | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 19-inch Rackmount Server Cabinet with Hinged Tempered Glass Door & Sliding Hot-Swap Blade
// Rig: hinge_mechanism (door_l_pivot + drawer_blade_pivot prismatic_slide)

export const meta = {
  id: 'rackmount_server_chassis',
  name: 'Rackmount Server Chassis',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_door', 'sliding_blade_tray', 'rack_equipment', 'customizable_colorway'],
  sceneTags: ['server', 'rackmount', 'chassis', 'datacenter', 'office', 'tech', 'cabinet', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top deck of the server rack cabinet for stacking switches, UPS, or status beacons',
    interior_socket: 'Inside the sliding hot-swap server blade tray for diagnostic modules or drives',
    slot_1: 'Upper front service bay slot for compact network appliances or status probes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_datacenter',
      options: ['obsidian_datacenter', 'titanium_cloud', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackUnits: {
      type: 'number',
      group: 'proportion',
      default: 18,
      min: 12,
      max: 24,
      step: 3
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasTopExhaustUnit: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian 18U Datacenter Rack',
      values: { colorway: 'obsidian_datacenter', accentColor: '', rackUnits: 18, bladeCount: 4, hasTopExhaustUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 12U Edge Cabinet',
      values: { colorway: 'titanium_cloud', accentColor: '', rackUnits: 12, bladeCount: 2, hasTopExhaustUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full 24U Open Service Rack',
      values: { colorway: 'cyber_cobalt', accentColor: '', rackUnits: 24, bladeCount: 6, hasTopExhaustUnit: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Telemetry Rack',
      values: { colorway: 'obsidian_datacenter', accentColor: '#00E5FF', rackUnits: 18, bladeCount: 5, hasTopExhaustUnit: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Tower Titanium 15U',
      values: { colorway: 'titanium_cloud', accentColor: '#FF9E2C', rackUnits: 15, bladeCount: 3, hasTopExhaustUnit: false, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'datacenter_ups_tower',
    'network_patch_panel_wall',
    'server_crash_cart_workstation',
    'underfloor_cable_tray_module'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_datacenter', 'titanium_cloud', 'cyber_cobalt'], 'obsidian_datacenter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackUnits = clampInt(options.rackUnits, 12, 24, 18);
  const bladeCount = clampInt(options.bladeCount, 2, 6, 4);
  const hasTopExhaustUnit = options.hasTopExhaustUnit !== undefined ? Boolean(options.hasTopExhaustUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackUnits, bladeCount, hasTopExhaustUnit, openAmount, nightMode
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
    obsidian_datacenter: { chassis: '#2B313B', trim: '#4A5464', metal: '#B4C0CC', dark: '#1B1F26', cable: '#2C5E9E', led: '#00E5FF', glass: '#7CC6E8' },
    titanium_cloud:      { chassis: '#C6CDD6', trim: '#788494', metal: '#DCE3EC', dark: '#353C46', cable: '#D97724', led: '#2F81F7', glass: '#9AD4F5' },
    cyber_cobalt:        { chassis: '#243554', trim: '#3D5680', metal: '#BAC8D9', dark: '#172033', cable: '#E0485A', led: '#FF9E2C', glass: '#74C7EC' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_datacenter;
  const ledHex = resolveHex(accentColor, pal.led);
  const sm = roleProfile.smoothness || 2.45;

  const cabW = 0.72;
  const cabD = 0.84;
  const wallT = 0.046;
  const footH = 0.048;
  const plinthH = 0.072;
  const roofH = 0.064;
  const unitH = 0.060;
  const innerBayH = rackUnits * unitH;
  const innerW = cabW - wallT * 2;
  const bayBotY = footH + plinthH;
  const bayTopY = bayBotY + innerBayH;
  const roofTopY = bayTopY + roofH;
  const exhaustH = hasTopExhaustUnit ? 0.125 : 0.0;
  const topStackY = roofTopY + exhaustH;
  const switchH = 0.064;
  const upsH = 0.118;
  const bladeAreaBot = bayBotY + upsH + 0.024;
  const bladeAreaTop = bayTopY - switchH - 0.024;
  const bladeAreaH = bladeAreaTop - bladeAreaBot;
  const bladeSlotH = bladeAreaH / bladeCount;
  const bladeH = Math.min(0.115, bladeSlotH * 0.82);
  const bladeW = innerW - 0.024;
  const bladeD = cabD - 0.18;
  const bladeStroke = 0.36;
  const doorOpenRad = Math.min(1.88, openAmount * 2.75);
  const bladeSlideFrac = Math.max(0, (openAmount - 0.35) / 0.65);
  const heroBladeIdx = Math.max(0, bladeCount - 2);

  const L = strictLayout({
    cabW, cabD, wallT, footH, plinthH, roofH, unitH, innerBayH, innerW,
    bayBotY, bayTopY, roofTopY, exhaustH, topStackY, switchH, upsH,
    bladeAreaBot, bladeAreaTop, bladeAreaH, bladeSlotH, bladeH, bladeW, bladeD,
    bladeStroke, doorOpenRad, bladeSlideFrac, heroBladeIdx, rackUnits, bladeCount
  });

  const matChassis = makeMat('mat_server_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.68, metalness: 0.22, hdrMetalness: 0.48,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_server_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.40, metalness: 0.46, hdrMetalness: 0.78
  });
  const matMetal = makeMat('mat_server_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matDark = makeMat('mat_server_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.26, hdrMetalness: 0.50
  });
  const matRubber = makeMat('mat_server_rubber', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCable = makeMat('mat_server_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.76, metalness: 0.04, microKind: 'woven_basket'
  });
  const matPcb = makeMat('mat_server_pcb', 'secondary_trim', {
    color: '#1E5A3E', roughness: 0.48, metalness: 0.16, hdrMetalness: 0.34
  });
  const matGlass = makeMat('mat_server_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_server_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_server_led_ok', 'emissive_core', {
    color: '#3FB950', roughness: 0.12, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_datacenter;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_server_chassis) matByName.mat_server_chassis.color.set(p.chassis);
    if (matByName.mat_server_trim) matByName.mat_server_trim.color.set(p.trim);
    if (matByName.mat_server_metal) matByName.mat_server_metal.color.set(p.metal);
    if (matByName.mat_server_dark) matByName.mat_server_dark.color.set(p.dark);
    if (matByName.mat_server_cable) matByName.mat_server_cable.color.set(p.cable);
    if (matByName.mat_server_glass) matByName.mat_server_glass.color.set(p.glass);
    if (matByName.mat_server_led) {
      matByName.mat_server_led.color.set(gHex);
      setDayEmissive(matByName.mat_server_led, gHex, 0.28);
      setNightEmissive(matByName.mat_server_led, gHex, 1.45);
    }
    if (matByName.mat_server_led_ok) {
      setDayEmissive(matByName.mat_server_led_ok, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_server_led_ok, '#3FB950', 1.25);
    }
  });

  const matSwitchOled = makeCanvasDecal('mat_switch_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('NODE-01  UP 99.98%', 18, 42, w - 36);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TEMP 32C   10GbE LINK', 18, 78, w - 36);
    for (let i = 0; i < 12; i++) {
      ctx2d.fillStyle = i < 8 ? '#00E5FF' : '#253548';
      ctx2d.fillRect(18 + i * 28, 94, 20, 18);
    }
  }, {
    width: 384, height: 128, roughness: 0.16, metalness: 0.08, transparent: false,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 0.65 : 0.18,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
  });

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(16, 16, w - 32, 24);
    ctx2d.fillStyle = '#12161C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAUTION: DUAL PSU 240V', 24, 34, w - 48);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('RACK-19  SERIES V1', 24, 72, w - 48);
    ctx2d.fillStyle = '#9AA6B5';
    ctx2d.font = '16px monospace';
    ctx2d.fillText('SN: OP3D-SRV-8840', 24, 102, w - 48);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016, L.plinthH, L.cabD + 0.016, 0.014, 2, sm));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const casterGeo = makeLatheProfile([
    [0, 0], [0.032, 0], [0.036, 0.016], [0.028, 0.028], [0.022, L.footH + 0.014], [0, L.footH + 0.014]
  ], 12);
  const casterCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, 0.020, 0.088, 0.006, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.075);
      const cz = sz * (L.cabD * 0.5 - 0.085);
      const caster = makeMesh(`rack_caster_${tag}`, casterGeo, matRubber);
      caster.position.set(cx, 0, cz);
      const collar = makeMesh(`rack_caster_mount_${tag}`, casterCollarGeo, matMetal);
      collar.position.set(cx, L.footH - 0.004, cz);
      animGroup.add(caster, collar);
    }
  }
  casterGeo.dispose();
  casterCollarGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.innerBayH, L.cabD, L.wallT, L.cabD - 0.12, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_chassis_body', cabGeo, matChassis));
  cabMesh.position.set(0, L.bayBotY + L.innerBayH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.020, L.roofH, L.cabD + 0.020, 0.016, 2, sm));
  const roofMesh = markNamedPart(makeMesh('rack_roof_cap', roofGeo, matTrim));
  roofMesh.position.set(0, L.bayTopY + L.roofH * 0.5, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const sidePanelGeo = makeRecessedPanel(0.026, L.innerBayH - 0.14, L.cabD - 0.18, 0.028, 0.012, 0.008, { upAxis: '+x' });
  const sidePanelLGeo = makeRecessedPanel(0.026, L.innerBayH - 0.14, L.cabD - 0.18, 0.028, 0.012, 0.008, { upAxis: '-x' });
  const sidePanelL = markNamedPart(makeMesh('rack_side_panel_l', sidePanelGeo, matTrim));
  sidePanelL.position.set(L.cabW * 0.5 + 0.006, L.bayBotY + L.innerBayH * 0.5, 0);
  const sidePanelR = markNamedPart(makeMesh('rack_side_panel_r', sidePanelLGeo, matTrim));
  sidePanelR.position.set(-L.cabW * 0.5 - 0.006, L.bayBotY + L.innerBayH * 0.5, 0);
  animGroup.add(sidePanelL, sidePanelR);
  sidePanelGeo.dispose();
  sidePanelLGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, L.innerBayH - 0.02, 0.032, 0.005, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`rack_mount_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matMetal);
    rail.position.set(sx * (L.innerW * 0.5 - 0.012), L.bayBotY + L.innerBayH * 0.5, L.cabD * 0.5 - 0.055);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const switchY = L.bayTopY - L.switchH * 0.5 - 0.012;
  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.switchH, L.bladeD * 0.72, 0.008, 1, 2.6));
  const switchMesh = markNamedPart(makeMesh('rack_network_switch', switchGeo, matDark));
  switchMesh.position.set(0, switchY, L.cabD * 0.5 - L.bladeD * 0.36 - 0.045);
  animGroup.add(switchMesh);
  switchGeo.dispose();

  mountSurfaceDecal('switch_oled_screen', switchMesh, matSwitchOled, [0.22, 0.046], {
    face: '+z',
    offsetUV: [-0.14, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const portGeo = makeRoundedBox(0.020, 0.018, 0.012, 0.003, 1, 2.6);
  const rLedGeo = new THREE.SphereGeometry(0.0055, 6, 6);
  for (let p = 0; p < 6; p++) {
    const px = 0.04 + p * 0.038;
    const port = makeMesh(`switch_port_${p + 1}`, portGeo, matMetal);
    port.position.set(px, switchY - 0.008, L.cabD * 0.5 - 0.043);
    const pLed = makeMesh(`switch_led_${p + 1}`, rLedGeo, p % 2 === 0 ? matLedOk : matLed, false);
    pLed.position.set(px, switchY + 0.012, L.cabD * 0.5 - 0.040);
    animGroup.add(port, pLed);
  }
  portGeo.dispose();

  const upsY = L.bayBotY + L.upsH * 0.5 + 0.012;
  const upsGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.upsH, L.bladeD * 0.92, 0.010, 2, sm));
  const upsMesh = markNamedPart(makeMesh('rack_ups_unit', upsGeo, matDark));
  upsMesh.position.set(0, upsY, L.cabD * 0.5 - L.bladeD * 0.46 - 0.045);
  animGroup.add(upsMesh);
  upsGeo.dispose();

  const upsBarGeo = makeRoundedBox(0.18, 0.014, 0.014, 0.004, 1, 2.5);
  const upsBar = makeMesh('rack_ups_status_bar', upsBarGeo, matLed, false);
  upsBar.position.set(-0.16, upsY + 0.022, L.cabD * 0.5 - 0.042);
  animGroup.add(upsBar);
  upsBarGeo.dispose();

  const louverGeo = makeRoundedBox(0.24, 0.012, 0.012, 0.003, 1, 2.6);
  for (let lv = 0; lv < 3; lv++) {
    const luv = makeMesh(`rack_ups_vent_${lv + 1}`, louverGeo, matTrim);
    luv.position.set(0.12, upsY - 0.026 + lv * 0.026, L.cabD * 0.5 - 0.043);
    animGroup.add(luv);
  }
  louverGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.bladeH * 0.88, 0.018, 0.004, 1, 2.8));
  const driveSledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118, L.bladeH * 0.62, 0.020, 0.005, 1, 2.6));
  const latchGeo = makeRoundedBox(0.022, L.bladeH * 0.46, 0.012, 0.003, 1, 2.6);
  const staticBladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW - 0.012, L.bladeH, L.bladeD * 0.88, 0.008, 1, 2.6));

  const heroBladeY = L.bladeAreaBot + (L.heroBladeIdx + 0.5) * L.bladeSlotH;
  const drawerBladePivot = markNamedPart(mountPivotAtLocal('drawer_blade_pivot', animGroup, [0, heroBladeY, L.cabD * 0.5 - 0.048], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.bladeStroke] },
    defaultOpenRatio: L.bladeSlideFrac
  }));
  const drawerBladeOffset = makeOffsetGroup(drawerBladePivot, 'drawer_blade_offset', {
    pos: [0, 0, L.bladeSlideFrac * L.bladeStroke]
  });

  const trayGeo = makeRecessedPanel(L.bladeW - 0.012, L.bladeH, L.bladeD, 0.018, L.bladeH * 0.74, 0.006, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('server_blade_hero_tray', trayGeo, matMetal));
  trayMesh.position.set(0, 0, -L.bladeD * 0.5);
  drawerBladeOffset.add(trayMesh);
  trayGeo.dispose();

  const pcbGeo = makeRoundedBox(L.bladeW - 0.064, 0.012, L.bladeD - 0.08, 0.003, 1, 2.6);
  const pcbMesh = makeMesh('blade_hero_motherboard', pcbGeo, matPcb);
  pcbMesh.position.set(0, -L.bladeH * 0.30, -L.bladeD * 0.5);
  drawerBladeOffset.add(pcbMesh);
  pcbGeo.dispose();

  const heatsinkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.bladeH * 0.48, 0.095, 0.006, 1, 2.6));
  for (const sx of [-1, 1]) {
    const hs = makeMesh(`blade_hero_cpu_heatsink_${sx > 0 ? 'l' : 'r'}`, heatsinkGeo, matTrim);
    hs.position.set(sx * 0.11, -L.bladeH * 0.04, -L.bladeD * 0.46);
    drawerBladeOffset.add(hs);

    const slideRail = makeMesh(`blade_hero_slide_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.014, 0.024, L.bladeD * 0.96, 0.003, 1, 2.6), matMetal);
    slideRail.position.set(sx * (L.bladeW * 0.5 - 0.004), 0, -L.bladeD * 0.52);
    drawerBladeOffset.add(slideRail);
  }
  heatsinkGeo.dispose();

  const dimmGeo = makeRoundedBox(0.010, L.bladeH * 0.36, 0.14, 0.002, 1, 2.6);
  for (let dm = 0; dm < 4; dm++) {
    const dimm = makeMesh(`blade_hero_dimm_${dm + 1}`, dimmGeo, matDark);
    dimm.position.set(-0.22 + dm * 0.022, -L.bladeH * 0.08, -L.bladeD * 0.46);
    drawerBladeOffset.add(dimm);
  }
  dimmGeo.dispose();

  const heroFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, L.bladeH, 0.024, 0.006, 1, 2.6));
  const heroFace = makeMesh('blade_hero_bezel', heroFaceGeo, matDark);
  heroFace.position.set(0, 0, 0.006);
  drawerBladeOffset.add(heroFace);
  heroFaceGeo.dispose();

  for (let d = 0; d < 4; d++) {
    const dx = -0.20 + d * 0.133;
    const sled = makeMesh(`blade_hero_drive_${d + 1}`, driveSledGeo, matTrim);
    sled.position.set(dx, 0, 0.020);
    const latch = makeMesh(`blade_hero_latch_${d + 1}`, latchGeo, matMetal);
    latch.position.set(dx + 0.040, 0, 0.028);
    const dLed = makeMesh(`blade_hero_led_${d + 1}`, rLedGeo, d === 0 ? matLed : matLedOk, false);
    dLed.position.set(dx - 0.044, L.bladeH * 0.16, 0.030);
    drawerBladeOffset.add(sled, latch, dLed);
  }
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`blade_hero_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
    ear.position.set(sx * (L.bladeW * 0.5 - 0.004), 0, 0.018);
    drawerBladeOffset.add(ear);
  }

  for (let b = 0; b < L.bladeCount; b++) {
    if (b === L.heroBladeIdx) continue;
    const by = L.bladeAreaBot + (b + 0.5) * L.bladeSlotH;
    const bMesh = makeMesh(`server_blade_${b + 1}`, staticBladeGeo, matDark);
    bMesh.position.set(0, by, L.cabD * 0.5 - L.bladeD * 0.44 - 0.048);
    animGroup.add(bMesh);

    for (let d = 0; d < 4; d++) {
      const dx = -0.20 + d * 0.133;
      const sled = makeMesh(`blade_${b + 1}_drive_${d + 1}`, driveSledGeo, matTrim);
      sled.position.set(dx, by, L.cabD * 0.5 - 0.040);
      const dLed = makeMesh(`blade_${b + 1}_led_${d + 1}`, rLedGeo, (b + d) % 3 === 0 ? matLed : matLedOk, false);
      dLed.position.set(dx - 0.044, by + L.bladeH * 0.16, L.cabD * 0.5 - 0.030);
      animGroup.add(sled, dLed);
    }
    for (const sx of [-1, 1]) {
      const ear = makeMesh(`blade_${b + 1}_ear_${sx > 0 ? 'l' : 'r'}`, earGeo, matMetal);
      ear.position.set(sx * (L.bladeW * 0.5 - 0.004), by, L.cabD * 0.5 - 0.038);
      animGroup.add(ear);
    }
  }
  earGeo.dispose();
  driveSledGeo.dispose();
  latchGeo.dispose();
  staticBladeGeo.dispose();
  rLedGeo.dispose();

  const doorW = L.cabW - 0.024;
  const doorH = L.innerBayH + 0.024;
  const doorT = 0.028;
  const frameBar = 0.056;
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabW * 0.5 - 0.012, L.bayBotY + L.innerBayH * 0.5, L.cabD * 0.5 + 0.014], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 112] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_offset', { rot: [0, L.doorOpenRad, 0] });

  const doorStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameBar, doorH, doorT, 0.008, 2, sm));
  const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW - frameBar * 2 + 0.012, frameBar, doorT, 0.008, 2, sm));
  const stileL = markNamedPart(makeMesh('rack_door_stile_l', doorStileGeo, matChassis));
  stileL.position.set(-frameBar * 0.5, 0, 0);
  const stileR = makeMesh('rack_door_stile_r', doorStileGeo, matChassis);
  stileR.position.set(-doorW + frameBar * 0.5, 0, 0);
  const railTop = makeMesh('rack_door_rail_top', doorRailGeo, matChassis);
  railTop.position.set(-doorW * 0.5, doorH * 0.5 - frameBar * 0.5, 0);
  const railBot = makeMesh('rack_door_rail_bot', doorRailGeo, matChassis);
  railBot.position.set(-doorW * 0.5, -doorH * 0.5 + frameBar * 0.5, 0);
  doorOffset.add(stileL, stileR, railTop, railBot);
  doorStileGeo.dispose();
  doorRailGeo.dispose();

  const glassGeo = makeRoundedBox(doorW - frameBar * 2 + 0.010, doorH - frameBar * 2 + 0.010, 0.010, 0.003, 1, 2.5);
  const glassMesh = markNamedPart(makeMesh('rack_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(-doorW * 0.5, 0, 0);
  doorOffset.add(glassMesh);
  glassGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.24, 0.020, 0.007, 1, 2.6));
  const handleBar = makeMesh('rack_door_handle', handleBarGeo, matMetal);
  handleBar.position.set(-doorW + frameBar * 0.5, 0.04, doorT * 0.5 + 0.022);
  doorOffset.add(handleBar);
  handleBarGeo.dispose();
  makeStrutBetween('rack_door_handle_top', [-doorW + frameBar * 0.5, 0.13, doorT * 0.5 - 0.004], [-doorW + frameBar * 0.5, 0.13, doorT * 0.5 + 0.022], 0.008, matMetal, { parent: doorOffset });
  makeStrutBetween('rack_door_handle_bot', [-doorW + frameBar * 0.5, -0.05, doorT * 0.5 - 0.004], [-doorW + frameBar * 0.5, -0.05, doorT * 0.5 + 0.022], 0.008, matMetal, { parent: doorOffset });

  const hingeGeo = makeLatheProfile([[0, -0.026], [0.013, -0.026], [0.013, 0.026], [0, 0.026]], 10);
  for (const hy of [-L.innerBayH * 0.36, L.innerBayH * 0.36]) {
    const hPin = makeMesh(`rack_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingeGeo, matMetal);
    hPin.position.set(L.cabW * 0.5 - 0.010, L.bayBotY + L.innerBayH * 0.5 + hy, L.cabD * 0.5 + 0.010);
    animGroup.add(hPin);
  }
  hingeGeo.dispose();

  const rearAlcoveGeo = makeRecessedPanel(L.cabW - 0.12, L.innerBayH - 0.10, 0.044, 0.032, 0.026, 0.008, { upAxis: '-z' });
  const rearAlcove = markNamedPart(makeMesh('rack_rear_service_bay', rearAlcoveGeo, matDark));
  rearAlcove.position.set(0, L.bayBotY + L.innerBayH * 0.5, -L.cabD * 0.5 - 0.008);
  animGroup.add(rearAlcove);
  rearAlcoveGeo.dispose();

  const psuGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.11, 0.042, 0.008, 1, 2.6));
  const fanRingGeo = new THREE.TorusGeometry(0.034, 0.008, 8, 14);
  for (const sx of [-1, 1]) {
    const psuX = sx * 0.12;
    const psuY = L.bayBotY + 0.14;
    const psu = makeMesh(`rack_rear_psu_${sx > 0 ? 'l' : 'r'}`, psuGeo, matTrim);
    psu.position.set(psuX, psuY, -L.cabD * 0.5 - 0.014);
    const fRing = makeMesh(`rack_rear_psu_fan_${sx > 0 ? 'l' : 'r'}`, fanRingGeo, matMetal);
    fRing.position.set(psuX - 0.035, psuY, -L.cabD * 0.5 - 0.036);
    animGroup.add(psu, fRing);
  }
  psuGeo.dispose();
  fanRingGeo.dispose();

  const rearVentGeo = makeRoundedBox(L.cabW - 0.24, 0.020, 0.016, 0.004, 1, 2.6);
  for (let rv = 0; rv < 4; rv++) {
    const vent = makeMesh(`rack_rear_louver_${rv + 1}`, rearVentGeo, matTrim);
    vent.position.set(-0.02, L.bayTopY - 0.14 - rv * 0.048, -L.cabD * 0.5 - 0.020);
    animGroup.add(vent);
  }
  rearVentGeo.dispose();

  const ductGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.innerBayH - 0.20, 0.034, 0.008, 1, 2.6));
  const duct = makeMesh('rack_rear_cable_duct', ductGeo, matTrim);
  duct.position.set(L.cabW * 0.5 - 0.12, L.bayBotY + L.innerBayH * 0.5, -L.cabD * 0.5 - 0.022);
  animGroup.add(duct);
  ductGeo.dispose();

  for (let c = 0; c < 3; c++) {
    const cyTop = L.bayBotY + L.innerBayH * (0.42 + c * 0.16);
    const cablePts = [
      [L.cabW * 0.5 - 0.12, cyTop, -L.cabD * 0.5 - 0.018],
      [L.cabW * 0.5 - 0.18 - c * 0.025, cyTop - 0.04, -L.cabD * 0.5 - 0.056],
      [0.08 - c * 0.09, L.bayBotY + 0.16, -L.cabD * 0.5 - 0.052],
      [0.12 - c * 0.11, L.bayBotY + 0.14, -L.cabD * 0.5 - 0.014]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.009, 14, 7);
    const cableMesh = makeMesh(`rack_rear_cable_${c + 1}`, cableGeo, matCable);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  mountSurfaceDecal('rack_rear_spec_plate', rearAlcove, matRearSpec, [0.22, 0.11], {
    face: '-z',
    offsetUV: [-0.08, 0.02],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  if (hasTopExhaustUnit) {
    const plenumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08, L.exhaustH, L.cabD - 0.14, 0.018, 2, sm));
    const plenumMesh = markNamedPart(makeMesh('rack_top_exhaust_plenum', plenumGeo, matChassis));
    plenumMesh.position.set(0, L.roofTopY + L.exhaustH * 0.5 - 0.008, 0.02);
    animGroup.add(plenumMesh);
    plenumGeo.dispose();

    const cowlGeo = makeLatheProfile([
      [0, 0], [0.145, 0], [0.145, 0.026], [0.122, 0.026], [0.118, 0.006], [0, 0.006]
    ], 16);
    const hubGeo = makeLatheProfile([[0, 0], [0.036, 0], [0.032, 0.022], [0, 0.024]], 10);
    for (const sz of [-1, 1]) {
      const fz = 0.02 + sz * 0.165;
      const cowl = makeMesh(`rack_top_fan_cowl_${sz > 0 ? 'f' : 'b'}`, cowlGeo, matMetal);
      cowl.position.set(0, L.roofTopY + L.exhaustH - 0.012, fz);
      const hub = makeMesh(`rack_top_fan_hub_${sz > 0 ? 'f' : 'b'}`, hubGeo, matDark);
      hub.position.set(0, L.roofTopY + L.exhaustH - 0.010, fz);
      animGroup.add(cowl, hub);
    }
    cowlGeo.dispose();
    hubGeo.dispose();

    const chimneyPts = [[-0.08, -0.05], [0.08, -0.05], [0.065, 0.055], [-0.065, 0.055]];
    const chimneyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chimneyPts, 0.11, 0.008, { axis: 'y', cornerRadius: 0.012, bevelSegments: 1 }));
    const chimney = markNamedPart(makeMesh('rack_top_cable_chimney', chimneyGeo, matTrim));
    chimney.position.set(L.cabW * 0.24, L.roofTopY + 0.048, -L.cabD * 0.34);
    animGroup.add(chimney);
    chimneyGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerBladeOffset, [0, 0.012, -L.bladeD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.bayTopY - L.switchH - 0.015, L.cabD * 0.5 - 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_server_chassis',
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