// Asset: datacenter_rack_server | Pack: office_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'datacenter_rack_server',
  name: 'Datacenter Rack Server',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_cabinet', 'sliding_kvm_tray', 'customizable_colorway'],
  sceneTags: ['server', 'rack', 'datacenter', 'office', 'tech', 'cabinet', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the server cabinet or cooling plenum for cable bridges or routers',
    interior_socket: 'Pull-out KVM maintenance console surface for diagnostic laptops or drives',
    slot_1: 'Rear vertical conduit port for floor-fed power and fiber trunk lines'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_cloud',
      options: ['obsidian_cloud', 'arctic_datacenter', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.88,
      min: 1.45,
      max: 2.05,
      step: 0.10
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasTopPlenum: {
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
      label: 'Obsidian 42U Cloud Rack',
      values: { colorway: 'obsidian_cloud', accentColor: '', rackHeight: 1.88, bladeCount: 6, hasTopPlenum: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Edge Cabinet',
      values: { colorway: 'arctic_datacenter', accentColor: '', rackHeight: 1.45, bladeCount: 4, hasTopPlenum: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Stack Compute Tower',
      values: { colorway: 'industrial_slate', accentColor: '', rackHeight: 2.05, bladeCount: 8, hasTopPlenum: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Telemetry',
      values: { colorway: 'obsidian_cloud', accentColor: '#00E5FF', rackHeight: 1.88, bladeCount: 7, hasTopPlenum: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Mid-Height Lab Rack',
      values: { colorway: 'arctic_datacenter', accentColor: '#FF9E2C', rackHeight: 1.65, bladeCount: 5, hasTopPlenum: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'network_patch_panel_desk',
    'ups_battery_tower',
    'datacenter_crash_cart',
    'overhead_cable_tray_bridge'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_cloud', 'arctic_datacenter', 'industrial_slate'], 'obsidian_cloud');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.45, 2.05, 1.88);
  const bladeCount = clampInt(options.bladeCount, 4, 8, 6);
  const hasTopPlenum = options.hasTopPlenum !== undefined ? Boolean(options.hasTopPlenum) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackHeight, bladeCount, hasTopPlenum, openAmount, nightMode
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
    obsidian_cloud:    { chassis: '#2B313B', interior: '#1B1F26', trim: '#B8C4D0', blade: '#363E4A', cable: '#2F6FD6', glass: '#7FC8E8', led: '#00E5FF', ok: '#3FB950' },
    arctic_datacenter: { chassis: '#DCE4EC', interior: '#2A303A', trim: '#8E9AA8', blade: '#46505E', cable: '#00A8CC', glass: '#9ADBF5', led: '#2F6FD6', ok: '#3FB950' },
    industrial_slate:  { chassis: '#434B56', interior: '#22272F', trim: '#D4A24C', blade: '#303742', cable: '#D97724', glass: '#89B8CC', led: '#FF9E2C', ok: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_cloud;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.068;
  const plenumH = hasTopPlenum ? 0.115 : 0.0;
  const cabW = 0.72;
  const cabD = 0.84;
  const cabH = rackHeight - footH - plenumH;
  const wallT = 0.044;
  const bayW = cabW - wallT * 2;
  const bayH = cabH - wallT * 2;
  const bayDepth = cabD - 0.085;
  const bayFrontZ = cabD * 0.5;
  const bayBotY = footH + wallT;
  const bayTopY = footH + cabH - wallT;
  const doorW = cabW - 0.024;
  const doorH = cabH - 0.024;
  const doorThick = 0.026;
  const doorFrameBar = 0.056;
  const trayW = bayW - 0.056;
  const trayH = 0.046;
  const trayD = 0.46;
  const trayStroke = 0.34;
  const traySlideNow = openAmount > 0.25 ? ((openAmount - 0.25) / 0.75) * trayStroke : 0.0;
  const kvmY = bayBotY + 0.24 + (bayH - 0.34) * 0.28;
  const topStackY = footH + cabH + plenumH;

  const L = strictLayout({
    footH, plenumH, cabW, cabD, cabH, wallT,
    bayW, bayH, bayDepth, bayFrontZ, bayBotY, bayTopY,
    doorW, doorH, doorThick, doorFrameBar,
    trayW, trayH, trayD, trayStroke, traySlideNow, kvmY, topStackY,
    bladeCount, hasTopPlenum
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);

  const matChassis = makeMat('mat_rack_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.52, metalness: 0.26, hdrMetalness: 0.54,
    microTexture: true, microKind: 'panel_lines'
  });
  const matInterior = makeMat('mat_rack_interior', 'secondary_trim', {
    color: pal.interior, roughness: 0.84, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matBlade = makeMat('mat_rack_blade', 'primary_surface', {
    color: pal.blade, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68
  });
  const matTrim = makeMat('mat_rack_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCable = makeMat('mat_rack_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.78, metalness: 0.02
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLedMain = makeMat('mat_rack_led_main', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_rack_led_ok', 'emissive_core', {
    color: pal.ok, roughness: 0.14, metalness: 0.08,
    emissive: pal.ok, emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: pal.ok, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.ok, nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_cloud;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_interior) matByName.mat_rack_interior.color.set(p.interior);
    if (matByName.mat_rack_blade) matByName.mat_rack_blade.color.set(p.blade);
    if (matByName.mat_rack_trim) matByName.mat_rack_trim.color.set(p.trim);
    if (matByName.mat_rack_cable) matByName.mat_rack_cable.color.set(p.cable);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_led_main) {
      matByName.mat_rack_led_main.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led_main, lHex, 0.35);
      setNightEmissive(matByName.mat_rack_led_main, lHex, 1.55);
    }
    if (matByName.mat_rack_led_ok) {
      matByName.mat_rack_led_ok.color.set(p.ok);
      setDayEmissive(matByName.mat_rack_led_ok, p.ok, 0.28);
      setNightEmissive(matByName.mat_rack_led_ok, p.ok, 1.30);
    }
  });

  // Main hollow cabinet shell opening toward +Z
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.bayDepth, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_cabinet_shell', cabGeo, matChassis));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Base plinth & 4 heavy leveling feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.036, 0.028, L.cabD - 0.036, 0.008, 1, smooth));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matInterior));
  plinthMesh.position.set(0, L.footH - 0.008, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.018], [0.022, 0.026], [0.022, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matInterior);
      foot.position.set(sx * (L.cabW * 0.5 - 0.078), 0, sz * (L.cabD * 0.5 - 0.088));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Exterior corner trim pillars & side intake vents
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, L.cabH - 0.02, 0.034, 0.008, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`rack_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matTrim);
      pillar.position.set(sx * (L.cabW * 0.5 - 0.012), L.footH + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.012));
      animGroup.add(pillar);
    }
    const sidePanelGeo = makeRecessedPanel(0.018, L.cabH * 0.72, L.cabD * 0.64, 0.026, 0.010, 0.005, { upAxis: sx > 0 ? '+x' : '-x' });
    const sidePanel = makeMesh(`rack_side_panel_${sx > 0 ? 'l' : 'r'}`, sidePanelGeo, matInterior);
    sidePanel.position.set(sx * (L.cabW * 0.5 + 0.004), L.footH + L.cabH * 0.5, 0);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();
  }
  cornerGeo.dispose();

  // Interior vertical rack mounting rails
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, L.bayH - 0.016, 0.032, 0.004, 1, smooth));
  for (const sx of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`rack_mount_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim));
    rail.position.set(sx * (L.bayW * 0.5 - 0.020), L.footH + L.cabH * 0.5, L.bayFrontZ - 0.048);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Bottom 2U UPS Battery Backup Unit
  const upsH = 0.165;
  const upsW = L.bayW - 0.048;
  const upsD = L.bayDepth - 0.055;
  const upsY = L.bayBotY + upsH * 0.5 + 0.010;
  const upsGeo = bakeConvexEdgeHighlight(makeRoundedBox(upsW, upsH, upsD, 0.008, 1, smooth));
  const upsMesh = markNamedPart(makeMesh('rack_ups_unit', upsGeo, matBlade));
  upsMesh.position.set(0, upsY, L.bayFrontZ - 0.042 - upsD * 0.5);
  animGroup.add(upsMesh);
  upsGeo.dispose();

  const matUpsDecal = makeCanvasDecal('mat_rack_ups_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#151B22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4856';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('UPS 98%  LOAD 42%', 16, 44, w - 32);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(16, 62, (w - 32) * 0.78, 18);
    ctx2d.strokeStyle = '#6E7F91';
    ctx2d.strokeRect(16, 62, w - 32, 18);
  }, {
    width: 256, height: 96, transparent: false, roughness: 0.22, metalness: 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('rack_ups_lcd', upsMesh, matUpsDecal, [upsW * 0.44, upsH * 0.46], {
    face: '+z', offsetUV: [-upsW * 0.16, 0], surfaceOffset: 0.0045, parent: animGroup
  });

  // Top 1U Core Network Switch with RJ45/SFP decal
  const swH = 0.095;
  const swW = upsW;
  const swD = upsD;
  const swY = L.bayTopY - swH * 0.5 - 0.012;
  const swGeo = bakeConvexEdgeHighlight(makeRoundedBox(swW, swH, swD, 0.007, 1, smooth));
  const swMesh = markNamedPart(makeMesh('rack_core_switch', swGeo, matBlade));
  swMesh.position.set(0, swY, L.bayFrontZ - 0.042 - swD * 0.5);
  animGroup.add(swMesh);
  swGeo.dispose();

  const matSwitchDecal = makeCanvasDecal('mat_rack_switch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CORE-SW 48P 100GbE', 16, 26, w - 32);
    for (let i = 0; i < 16; i++) {
      const px = 16 + i * 28;
      ctx2d.fillStyle = '#0D1117';
      ctx2d.fillRect(px, 38, 22, 20);
      ctx2d.strokeStyle = '#6C7A89';
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(px, 38, 22, 20);
      ctx2d.fillStyle = i % 3 === 0 ? '#00E5FF' : '#3FB950';
      ctx2d.fillRect(px + 2, 62, 7, 5);
      ctx2d.fillStyle = i % 4 === 0 ? '#FF9E2C' : '#3FB950';
      ctx2d.fillRect(px + 13, 62, 7, 5);
    }
  }, {
    width: 512, height: 84, transparent: false, roughness: 0.28, metalness: 0.18,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('rack_switch_ports', swMesh, matSwitchDecal, [swW * 0.88, swH * 0.72], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: animGroup
  });

  // Sliding 1U KVM Maintenance Console Drawer (prismatic_slide)
  const kvmPivot = markNamedPart(mountPivotAtLocal('drawer_kvm_pivot', animGroup, [0, L.kvmY, L.bayFrontZ - 0.036], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.trayStroke] },
    defaultOpenRatio: openAmount > 0.25 ? (openAmount - 0.25) / 0.75 : 0
  }));
  const kvmOffset = makeOffsetGroup(kvmPivot, 'drawer_kvm_offset', { pos: [0, 0, L.traySlideNow] });

  const kvmChassisGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.020, L.trayH * 0.58, 0.005, { upAxis: '+y' });
  const kvmChassis = markNamedPart(makeMesh('rack_kvm_tray', kvmChassisGeo, matTrim));
  kvmChassis.position.set(0, 0, -L.trayD * 0.5);
  kvmOffset.add(kvmChassis);
  kvmChassisGeo.dispose();

  const kvmScreenGeo = makeRoundedBox(L.trayW * 0.76, 0.012, L.trayD * 0.44, 0.004, 1, smooth);
  const kvmScreen = makeMesh('rack_kvm_screen', kvmScreenGeo, matInterior);
  kvmScreen.position.set(0, L.trayH * 0.26, -L.trayD * 0.62);
  kvmOffset.add(kvmScreen);
  kvmScreenGeo.dispose();

  const matKvmDecal = makeCanvasDecal('mat_rack_kvm_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A131C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SYS TELEMETRY :: OK', 24, 52, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = '22px monospace';
    ctx2d.fillText('NODES ONLINE : 100%', 24, 96, w - 48);
    ctx2d.fillText('CORE TEMP    : 34.2 C', 24, 132, w - 48);
    ctx2d.fillText('THROUGHPUT   : 84.6 Gbps', 24, 168, w - 48);
    for (let b = 0; b < 10; b++) {
      const bh = 24 + ((b * 19) % 44);
      ctx2d.fillStyle = b > 7 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(28 + b * 44, h - 22 - bh, 28, bh);
    }
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.30,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('rack_kvm_telemetry', kvmScreen, matKvmDecal, [L.trayW * 0.68, L.trayD * 0.36], {
    face: '+y', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: kvmOffset
  });

  const kvmHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.016, 0.022, 0.005, 1, smooth));
  const kvmHandle = makeMesh('rack_kvm_handle', kvmHandleGeo, matTrim);
  kvmHandle.position.set(0, 0, 0.012);
  kvmOffset.add(kvmHandle);
  kvmHandleGeo.dispose();

  // Configurable Server Blade Stack (split cleanly above & below KVM tray)
  const lowerMinY = upsY + upsH * 0.5 + 0.016;
  const lowerMaxY = L.kvmY - L.trayH * 0.5 - 0.016;
  const upperMinY = L.kvmY + L.trayH * 0.5 + 0.016;
  const upperMaxY = swY - swH * 0.5 - 0.016;

  const lowerSlots = Math.max(1, Math.floor(L.bladeCount * 0.34));
  const upperSlots = L.bladeCount - lowerSlots;
  const bladeZones = [
    { count: lowerSlots, y0: lowerMinY, y1: lowerMaxY },
    { count: upperSlots, y0: upperMinY, y1: upperMaxY }
  ];

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016, 0.048, 0.022, 0.004, 1, smooth));
  const ledMainGeo = makeRoundedBox(0.036, 0.010, 0.008, 0.003, 1, 2.4);
  const ledOkGeo = makeRoundedBox(0.014, 0.010, 0.008, 0.003, 1, 2.4);

  let bladeIdx = 0;
  for (const zone of bladeZones) {
    const spanY = Math.max(0.10, zone.y1 - zone.y0);
    const stepY = spanY / zone.count;
    const bH = Math.min(0.145, stepY - 0.012);
    const bGeo = bakeConvexEdgeHighlight(makeRoundedBox(upsW, bH, upsD, 0.007, 1, smooth));
    const bezelGeo = makeRecessedPanel(upsW - 0.068, bH * 0.68, 0.018, 0.012, 0.010, 0.004, { upAxis: '+z' });

    for (let i = 0; i < zone.count; i++) {
      bladeIdx++;
      const cy = zone.y0 + (i + 0.5) * stepY;
      const blade = markNamedPart(makeMesh(`rack_server_blade_${bladeIdx}`, bGeo, matBlade));
      blade.position.set(0, cy, L.bayFrontZ - 0.042 - upsD * 0.5);
      animGroup.add(blade);

      const bezel = makeMesh(`rack_blade_bezel_${bladeIdx}`, bezelGeo, matInterior);
      bezel.position.set(-0.014, cy, L.bayFrontZ - 0.038);
      animGroup.add(bezel);

      for (const sx of [-1, 1]) {
        const hdl = makeMesh(`rack_blade_handle_${bladeIdx}_${sx > 0 ? 'l' : 'r'}`, handleGeo, matTrim);
        hdl.position.set(sx * (upsW * 0.5 - 0.018), cy, L.bayFrontZ - 0.034);
        animGroup.add(hdl);
      }

      const ledM = makeMesh(`rack_blade_led_main_${bladeIdx}`, ledMainGeo, matLedMain, false);
      ledM.position.set(upsW * 0.5 - 0.064, cy + bH * 0.14, L.bayFrontZ - 0.036);
      const ledO = makeMesh(`rack_blade_led_ok_${bladeIdx}`, ledOkGeo, matLedOk, false);
      ledO.position.set(upsW * 0.5 - 0.064, cy - bH * 0.14, L.bayFrontZ - 0.036);
      animGroup.add(ledM, ledO);
    }
    bGeo.dispose();
    bezelGeo.dispose();
  }
  handleGeo.dispose();
  ledMainGeo.dispose();
  ledOkGeo.dispose();

  // Asymmetric patch cable loom routed along left interior channel
  const rCable = 0.0075;
  for (let c = 0; c < 3; c++) {
    const cxStart = -0.14 + c * 0.07;
    const czBase = L.bayFrontZ - 0.026 - c * 0.005;
    const pts = [
      [cxStart, swY - 0.012, czBase],
      [L.bayW * 0.5 - 0.048, swY - 0.045 - c * 0.018, czBase],
      [L.bayW * 0.5 - 0.038, (swY + L.kvmY) * 0.5, czBase - 0.006],
      [L.bayW * 0.5 - 0.042, L.kvmY + 0.09 + c * 0.035, czBase - 0.012]
    ];
    const cableGeo = makeTaperedTube(pts, rCable, 14, 6);
    const cable = makeMesh(`rack_patch_cable_${c + 1}`, cableGeo, matCable, false);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  // Hinged Front Tempered-Glass Door (hinged on +X, swings outward +Z via +Y rotation)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.cabW * 0.5 - 0.020, L.footH + L.cabH * 0.5, L.cabD * 0.5 + 0.010], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorFrameBar, L.doorThick, 0.007, 1, smooth));
  const vBarH = L.doorH - L.doorFrameBar * 2;
  const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorFrameBar, vBarH, L.doorThick, 0.007, 1, smooth));
  const glassW = L.doorW - L.doorFrameBar * 2 + 0.012;
  const glassH = vBarH + 0.012;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.008, 0.002, 1, 2.4);

  const doorTop = markNamedPart(makeMesh('rack_door_frame_top', hBarGeo, matChassis));
  doorTop.position.set(-L.doorW * 0.5, L.doorH * 0.5 - L.doorFrameBar * 0.5, 0.012);
  const doorBot = makeMesh('rack_door_frame_bot', hBarGeo, matChassis);
  doorBot.position.set(-L.doorW * 0.5, -L.doorH * 0.5 + L.doorFrameBar * 0.5, 0.012);
  const doorLeft = makeMesh('rack_door_frame_hinge_side', vBarGeo, matChassis);
  doorLeft.position.set(-L.doorFrameBar * 0.5, 0, 0.012);
  const doorRight = makeMesh('rack_door_frame_latch_side', vBarGeo, matChassis);
  doorRight.position.set(-L.doorW + L.doorFrameBar * 0.5, 0, 0.012);
  const doorGlass = markNamedPart(makeMesh('rack_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(-L.doorW * 0.5, 0, 0.012);
  doorOffset.add(doorTop, doorBot, doorLeft, doorRight, doorGlass);
  hBarGeo.dispose(); vBarGeo.dispose(); glassGeo.dispose();

  const latchBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.16, 0.016, 0.005, 1, smooth));
  const latchBase = makeMesh('rack_door_latch_base', latchBaseGeo, matTrim);
  latchBase.position.set(-L.doorW + L.doorFrameBar * 0.5, 0, 0.028);
  const latchGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.11, 0.026, 0.005, 1, smooth));
  const latchGrip = markNamedPart(makeMesh('rack_door_handle', latchGripGeo, matTrim));
  latchGrip.position.set(-L.doorW + L.doorFrameBar * 0.5, 0, 0.044);
  doorOffset.add(latchBase, latchGrip);
  latchBaseGeo.dispose(); latchGripGeo.dispose();

  const hingePinGeo = makeLatheProfile([[0, 0], [0.011, 0], [0.011, 0.056], [0, 0.056]], 8);
  for (const hy of [-L.doorH * 0.34, L.doorH * 0.34]) {
    const pin = makeMesh(`rack_door_hinge_${hy > 0 ? 'top' : 'bot'}`, hingePinGeo, matTrim);
    pin.position.set(0, hy - 0.028, 0.002);
    doorOffset.add(pin);
  }
  hingePinGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_rack_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('RACK-04 // CLOUD CORE', 16, 36, w - 32);
  }, { width: 256, height: 52, roughness: 0.30, metalness: 0.20 });
  mountSurfaceDecal('rack_door_badge', doorTop, matBrandDecal, [0.24, 0.036], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: doorOffset
  });

  // Back 3/4 Detail: Recessed exhaust panel, twin fans, vertical PDU & cable conduit
  const rearRecessGeo = makeRecessedPanel(L.cabW - 0.10, L.cabH - 0.14, 0.028, 0.032, 0.018, 0.006, { upAxis: '-z' });
  const rearRecess = markNamedPart(makeMesh('rack_rear_exhaust_panel', rearRecessGeo, matInterior));
  rearRecess.position.set(0, L.footH + L.cabH * 0.5, -L.cabD * 0.5 - 0.006);
  animGroup.add(rearRecess);
  rearRecessGeo.dispose();

  const rFanRing = 0.115;
  const fanRingGeo = new THREE.TorusGeometry(rFanRing, 0.014, 8, 16);
  const fanHubGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.034, 0.020], [0, 0.020]], 10);
  for (const [fi, fy] of [L.footH + L.cabH * 0.68, L.footH + L.cabH * 0.36].entries()) {
    const ring = makeMesh(`rack_rear_fan_ring_${fi + 1}`, fanRingGeo, matTrim);
    ring.position.set(-0.08, fy, -L.cabD * 0.5 - 0.016);
    const hub = makeMesh(`rack_rear_fan_hub_${fi + 1}`, fanHubGeo, matChassis);
    hub.rotation.x = -Math.PI * 0.5;
    hub.position.set(-0.08, fy, -L.cabD * 0.5 - 0.008);
    animGroup.add(ring, hub);
    makeStrutBetween(`rack_rear_fan_guard_h_${fi + 1}`, [-0.08 - rFanRing, fy, -L.cabD * 0.5 - 0.022], [-0.08 + rFanRing, fy, -L.cabD * 0.5 - 0.022], 0.005, matTrim, { parent: animGroup, embed: 0.004 });
    makeStrutBetween(`rack_rear_fan_guard_v_${fi + 1}`, [-0.08, fy - rFanRing, -L.cabD * 0.5 - 0.022], [-0.08, fy + rFanRing, -L.cabD * 0.5 - 0.022], 0.005, matTrim, { parent: animGroup, embed: 0.004 });
  }
  fanRingGeo.dispose(); fanHubGeo.dispose();

  const pduGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.cabH * 0.76, 0.032, 0.006, 1, smooth));
  const pduMesh = markNamedPart(makeMesh('rack_rear_pdu_strip', pduGeo, matBlade));
  pduMesh.position.set(L.cabW * 0.5 - 0.115, L.footH + L.cabH * 0.5, -L.cabD * 0.5 - 0.018);
  animGroup.add(pduMesh);
  pduGeo.dispose();

  const conduitGeo = makeLatheProfile([[0, 0], [0.028, 0], [0.028, L.cabH * 0.42], [0, L.cabH * 0.42]], 10);
  const conduitMesh = makeMesh('rack_rear_cable_conduit', conduitGeo, matCable);
  conduitMesh.position.set(L.cabW * 0.5 - 0.21, L.footH + 0.02, -L.cabD * 0.5 - 0.020);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Optional Top Cooling Fan Plenum & Overhead Cable Bridge (structure knob)
  if (L.hasTopPlenum) {
    const plenumGeo = makeRecessedPanel(L.cabW - 0.056, L.plenumH, L.cabD - 0.064, 0.048, L.plenumH * 0.55, 0.012, { upAxis: '+y' });
    const plenumMesh = markNamedPart(makeMesh('rack_top_cooling_plenum', plenumGeo, matChassis));
    plenumMesh.position.set(0, L.footH + L.cabH + L.plenumH * 0.5 - 0.008, 0);
    animGroup.add(plenumMesh);
    plenumGeo.dispose();

    const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.19, 0.014, 0.044, 0.004, 1, smooth));
    for (let lv = 0; lv < 4; lv++) {
      const lz = -0.22 + lv * 0.145;
      const louver = makeMesh(`rack_top_louver_${lv + 1}`, louverGeo, matTrim);
      louver.position.set(0, L.topStackY - 0.028, lz);
      animGroup.add(louver);
    }
    louverGeo.dispose();

    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.026, 0], [0.022, 0.020], [0, 0.020]], 10);
    const beaconBase = makeMesh('rack_top_beacon_base', beaconBaseGeo, matTrim);
    beaconBase.position.set(L.cabW * 0.5 - 0.10, L.topStackY - 0.008, L.cabD * 0.5 - 0.10);
    const beaconLedGeo = makeLatheProfile([[0, 0], [0.019, 0], [0.019, 0.024], [0.011, 0.032], [0, 0.032]], 10);
    const beaconLed = makeMesh('rack_top_beacon_led', beaconLedGeo, matLedMain, false);
    beaconLed.position.set(L.cabW * 0.5 - 0.10, L.topStackY + 0.010, L.cabD * 0.5 - 0.10);
    animGroup.add(beaconBase, beaconLed);
    beaconBaseGeo.dispose(); beaconLedGeo.dispose();
  }

  // Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', kvmOffset, [0, L.trayH * 0.5, -L.trayD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.5 - 0.21, L.footH + 0.14, -L.cabD * 0.5 - 0.04], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_rack_cabinet',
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