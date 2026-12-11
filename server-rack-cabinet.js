// Asset: server_rack_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Modular 42U Data Center Server Rack with Hinged Glass Door, Sliding Maintenance Blade & Top Cooling Plenum
// Rig: hinge_mechanism (door_front_pivot + blade_slide_pivot prismatic_slide) | Align: bottom-only

export const meta = {
  id: 'server_rack_cabinet',
  name: 'Modular Server Rack Cabinet',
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
  affordances: ['placeable_floor', 'openable_container', 'workstation_pro_rig', 'customizable_colorway'],
  sceneTags: ['server', 'rack', 'datacenter', 'office', 'tech', 'cabinet', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown surface for stacking switches, routers, or diagnostic monitors',
    interior_socket: 'Inside the sliding maintenance server blade for hot-swap drive modules or status VFX',
    slot_1: 'Rear conduit port on -Z face for power or fiber-optic trunk hookups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_datacenter',
      options: ['obsidian_datacenter', 'arctic_cloud', 'amber_industrial']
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
      min: 1.36,
      max: 2.12,
      step: 0.12
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 3,
      max: 8,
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
      label: 'Obsidian 42U Rack',
      values: { colorway: 'obsidian_datacenter', accentColor: '', rackHeight: 1.88, bladeCount: 6, hasTopCoolingUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Edge Half-Rack',
      values: { colorway: 'arctic_cloud', accentColor: '', rackHeight: 1.36, bladeCount: 3, hasTopCoolingUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Height Service Mode',
      values: { colorway: 'obsidian_datacenter', accentColor: '', rackHeight: 2.12, bladeCount: 8, hasTopCoolingUnit: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Dark-Room NOC Telemetry',
      values: { colorway: 'obsidian_datacenter', accentColor: '#00E5FF', rackHeight: 1.88, bladeCount: 7, hasTopCoolingUnit: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Industrial Mid-Rack Open',
      values: { colorway: 'amber_industrial', accentColor: '#FF9E2C', rackHeight: 1.64, bladeCount: 5, hasTopCoolingUnit: false, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'datacenter_cable_tray',
    'kvm_console_cart',
    'ups_battery_tower',
    'network_patch_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_datacenter', 'arctic_cloud', 'amber_industrial'], 'obsidian_datacenter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.36, 2.12, 1.88);
  const bladeCount = clampInt(options.bladeCount, 3, 8, 6);
  const hasTopCoolingUnit = options.hasTopCoolingUnit !== undefined ? Boolean(options.hasTopCoolingUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackHeight, bladeCount, hasTopCoolingUnit, openAmount, nightMode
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
    obsidian_datacenter: {
      chassis: '#2C323C',
      frame: '#434C5A',
      blade: '#353D49',
      hardware: '#B8C4D0',
      rubber: '#23272E',
      cable: '#2F6FD6',
      glass: '#8FD3F4',
      led: '#00E5FF',
      ledOk: '#3FB950'
    },
    arctic_cloud: {
      chassis: '#D8E0E8',
      frame: '#7D8999',
      blade: '#4A5566',
      hardware: '#C8D3DE',
      rubber: '#343B46',
      cable: '#00A8CC',
      glass: '#A8DEF8',
      led: '#2F6FD6',
      ledOk: '#3FB950'
    },
    amber_industrial: {
      chassis: '#3D424A',
      frame: '#5A616B',
      blade: '#2F343B',
      hardware: '#D4A24C',
      rubber: '#24272B',
      cable: '#D97724',
      glass: '#99C7DB',
      led: '#FF9E2C',
      ledOk: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_datacenter;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.055;
  const plinthH = 0.075;
  const crownH = 0.058;
  const coolUnitH = hasTopCoolingUnit ? 0.135 : 0.0;
  const bodyH = rackHeight - footH - plinthH - crownH;
  const rackW = 0.72;
  const rackD = 0.82;
  const wallThick = 0.052;
  const cavityW = rackW - wallThick * 2;
  const cavityH = bodyH - wallThick * 2;
  const cavityDepth = rackD - 0.085;
  const bodyCenterY = footH + plinthH + bodyH * 0.5;
  const cavityBotY = footH + plinthH + wallThick + 0.022;
  const cavityTopY = footH + plinthH + bodyH - wallThick - 0.022;
  const doorH = bodyH - 0.024;
  const doorW = rackW - 0.036;
  const doorThick = 0.032;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = rackD * 0.5 + 0.014;
  const bladeW = cavityW - 0.036;
  const bladeD = cavityDepth - 0.075;
  const slideStroke = 0.42;
  const slideRatio = Math.max(0, Math.min(1, (openAmount - 0.35) / 0.65));
  const topSurfaceY = footH + plinthH + bodyH + crownH + coolUnitH;

  const L = strictLayout({
    footH, plinthH, crownH, coolUnitH, bodyH, rackW, rackD, wallThick,
    cavityW, cavityH, cavityDepth, bodyCenterY, cavityBotY, cavityTopY,
    doorH, doorW, doorThick, doorHingeX, doorHingeZ,
    bladeW, bladeD, slideStroke, slideRatio, topSurfaceY,
    bladeCount, hasTopCoolingUnit,
    smooth: roleProfile.smoothness || 2.55
  });

  const matChassis = makeMat('mat_rack_chassis', 'primary_surface', {
    color: pal.chassis,
    roughness: 0.46,
    metalness: 0.28,
    hdrMetalness: 0.55,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_rack_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.54,
    metalness: 0.24,
    hdrMetalness: 0.50,
    microKind: 'metal'
  });
  const matBlade = makeMat('mat_rack_blade', 'secondary_trim', {
    color: pal.blade,
    roughness: 0.48,
    metalness: 0.34,
    hdrMetalness: 0.62,
    microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_rack_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCable = makeMat('mat_rack_cable', 'cloth_accent', {
    color: pal.cable,
    roughness: 0.76,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.26,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLedPrimary = makeMat('mat_rack_led_primary', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_rack_led_ok', 'emissive_core', {
    color: pal.ledOk,
    roughness: 0.14,
    metalness: 0.10,
    emissive: pal.ledOk,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: pal.ledOk,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.ledOk,
    nightEmissiveIntensity: 1.15
  });

  const matOledScreen = makeCanvasDecal('mat_rack_oled_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F3A52';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('RACK-04A · ONLINE', 22, 42, w - 44);
    ctx2d.fillStyle = '#A8C7DF';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('TEMP 24.8C  LOAD 68%', 22, 76, w - 44);
    const bars = [0.42, 0.65, 0.78, 0.54, 0.88, 0.72, 0.61, 0.82];
    const barW = 24;
    for (let i = 0; i < bars.length; i++) {
      const bh = Math.round(bars[i] * 56);
      ctx2d.fillStyle = i % 3 === 0 ? '#3FB950' : ledHex;
      ctx2d.fillRect(24 + i * 34, 148 - bh, barW, bh);
    }
  }, {
    width: 320,
    height: 168,
    roughness: 0.18,
    metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF',
    emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: '#FFFFFF',
    dayEmissiveIntensity: 0.25,
    nightEmissive: '#FFFFFF',
    nightEmissiveIntensity: 0.95
  });

  const matRearPlate = makeCanvasDecal('mat_rack_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PDU 240V · 32A', 22, 46, w - 44);
    ctx2d.fillStyle = '#C8D3DE';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DUAL REDUNDANT FEED', 22, 82, w - 44);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.20 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_datacenter;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_blade) matByName.mat_rack_blade.color.set(p.blade);
    if (matByName.mat_rack_hardware) matByName.mat_rack_hardware.color.set(p.hardware);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_cable) matByName.mat_rack_cable.color.set(p.cable);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_led_primary) {
      matByName.mat_rack_led_primary.color.set(gHex);
      setDayEmissive(matByName.mat_rack_led_primary, gHex, 0.28);
      setNightEmissive(matByName.mat_rack_led_primary, gHex, 1.45);
    }
    if (matByName.mat_rack_led_ok) {
      matByName.mat_rack_led_ok.color.set(p.ledOk);
      setDayEmissive(matByName.mat_rack_led_ok, p.ledOk, 0.22);
      setNightEmissive(matByName.mat_rack_led_ok, p.ledOk, 1.15);
    }
    if (matByName.mat_rack_oled_screen) {
      setDayEmissive(matByName.mat_rack_oled_screen, '#FFFFFF', 0.25);
      setNightEmissive(matByName.mat_rack_oled_screen, '#FFFFFF', 0.95);
    }
  });

  // 1. Base Plinth & Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.016], [0.024, 0.024], [0.020, L.footH + 0.014], [0, L.footH + 0.014]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`rack_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.rackW * 0.5 - 0.075), 0, sz * (L.rackD * 0.5 - 0.085));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.024, L.plinthH, L.rackD + 0.024, 0.014, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main Hollow Cabinet Shell (true +Z cavity) & Internal Rails
  const shellGeo = makeRecessedPanel(L.rackW, L.bodyH, L.rackD, L.wallThick, L.cavityDepth, 0.014, { upAxis: '+z' });
  const shellMesh = markNamedPart(makeMesh('rack_cabinet_shell', shellGeo, matChassis));
  shellMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const railGeo = makeRoundedBox(0.018, L.cavityH, 0.024, 0.004, 1, 2.8);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = makeMesh(`rack_mount_rail_${tag}`, railGeo, matHardware);
    rail.position.set(sx * (L.cavityW * 0.5 - 0.010), L.bodyCenterY, L.rackD * 0.5 - 0.045);
    animGroup.add(rail);

    // Side recessed intake/exhaust louver panels (strictly proud of outer side wall, zero Z-fighting)
    const sidePanelGeo = makeRecessedPanel(0.024, L.bodyH * 0.76, L.rackD * 0.72, 0.032, 0.014, 0.006, { upAxis: sx > 0 ? '+x' : '-x' });
    const sidePanel = makeMesh(`rack_side_panel_${tag}`, sidePanelGeo, matFrame);
    sidePanel.position.set(sx * (L.rackW * 0.5 + 0.006), L.bodyCenterY, -0.01);
    animGroup.add(sidePanel);
    sidePanelGeo.dispose();

    // Side transport handles
    makeStrutBetween(
      `rack_side_handle_${tag}`,
      [sx * (L.rackW * 0.5 + 0.024), L.bodyCenterY + L.bodyH * 0.24, -0.14],
      [sx * (L.rackW * 0.5 + 0.024), L.bodyCenterY + L.bodyH * 0.24, 0.14],
      0.009,
      matHardware,
      { parent: animGroup, embed: 0.006 }
    );
    for (const sz of [-0.14, 0.14]) {
      makeStrutBetween(
        `rack_side_handle_post_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [sx * (L.rackW * 0.5 - 0.004), L.bodyCenterY + L.bodyH * 0.24, sz],
        [sx * (L.rackW * 0.5 + 0.026), L.bodyCenterY + L.bodyH * 0.24, sz],
        0.008,
        matHardware,
        { parent: animGroup, embed: 0.005 }
      );
    }
  }
  railGeo.dispose();

  // 3. Top Crown & Optional Dual-Fan Cooling Plenum
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW + 0.018, L.crownH, L.rackD + 0.018, 0.012, 2, L.smooth));
  const crownMesh = markNamedPart(makeMesh('rack_top_crown', crownGeo, matFrame));
  crownMesh.position.set(0, L.footH + L.plinthH + L.bodyH + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const crownTopY = L.footH + L.plinthH + L.bodyH + L.crownH;
  if (L.hasTopCoolingUnit) {
    const plenumW = L.rackW * 0.84;
    const plenumD = L.rackD * 0.78;
    const plenumGeo = bakeConvexEdgeHighlight(makeRoundedBox(plenumW, L.coolUnitH, plenumD, 0.014, 2, L.smooth));
    const plenumMesh = markNamedPart(makeMesh('rack_cooling_plenum', plenumGeo, matChassis));
    plenumMesh.position.set(0, crownTopY + L.coolUnitH * 0.5 - 0.006, -0.02);
    animGroup.add(plenumMesh);
    plenumGeo.dispose();

    const rFan = 0.125;
    const shroudGeo = makeLatheProfile([
      [0, 0], [rFan + 0.018, 0], [rFan + 0.018, 0.028], [rFan, 0.032], [0, 0.032]
    ], 16);
    const hubGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.032, 0.038], [0, 0.038]], 10);
    for (const [fIdx, fz] of [[-0.16], [0.16]].map((v, idx) => [idx + 1, v[0]])) {
      const shroud = makeMesh(`rack_cooling_fan_shroud_${fIdx}`, shroudGeo, matFrame);
      shroud.position.set(0, crownTopY + L.coolUnitH - 0.012, fz - 0.02);
      const hub = makeMesh(`rack_cooling_fan_hub_${fIdx}`, hubGeo, matHardware);
      hub.position.set(0, crownTopY + L.coolUnitH - 0.012, fz - 0.02);
      animGroup.add(shroud, hub);
    }
    shroudGeo.dispose();
    hubGeo.dispose();

    // Asymmetric right-side NOC status beacon + top cable waterfall conduit
    const beaconBaseGeo = makeLatheProfile([[0, 0], [0.024, 0], [0.018, 0.045], [0, 0.045]], 10);
    const beaconBase = makeMesh('rack_status_beacon_base', beaconBaseGeo, matHardware);
    beaconBase.position.set(plenumW * 0.36, crownTopY + L.coolUnitH - 0.012, plenumD * 0.32);
    const beaconTip = makeMesh('rack_status_beacon_led', new THREE.SphereGeometry(0.018, 10, 8), matLedPrimary, false);
    beaconTip.position.set(plenumW * 0.36, crownTopY + L.coolUnitH + 0.038, plenumD * 0.32);
    animGroup.add(beaconBase, beaconTip);
    beaconBaseGeo.dispose();

    const topConduitGeo = makeTaperedTube(
      [
        [-plenumW * 0.28, crownTopY + L.coolUnitH * 0.45, -plenumD * 0.42],
        [-plenumW * 0.28, crownTopY + L.coolUnitH * 0.42, -L.rackD * 0.5 - 0.032],
        [-plenumW * 0.28, crownTopY - 0.08, -L.rackD * 0.5 - 0.036]
      ],
      0.018,
      14,
      8
    );
    const topConduit = makeMesh('rack_top_cable_conduit', topConduitGeo, matCable);
    animGroup.add(topConduit);
    topConduitGeo.dispose();
  }

  // 4. Server Blades + Hero Sliding Maintenance Blade (prismatic_slide)
  const slotPitch = (L.cavityTopY - L.cavityBotY) / L.bladeCount;
  const bladeH = Math.min(0.155, slotPitch * 0.80);
  const heroSlideIdx = Math.floor(L.bladeCount * 0.5);
  const frontFaceZ = L.rackD * 0.5 - 0.034;

  const bladeHandleGeo = makeRoundedBox(0.016, bladeH * 0.58, 0.026, 0.004, 1, 2.8);
  const ledPipGeo = makeRoundedBox(0.022, 0.011, 0.010, 0.002, 1, 2.6);
  const ventBarGeo = makeRoundedBox(L.bladeW * 0.52, bladeH * 0.14, 0.012, 0.002, 1, 2.6);

  let bladeSlideOff = null;
  let kvmFaceMesh = null;

  for (let i = 0; i < L.bladeCount; i++) {
    const slotY = L.cavityBotY + (i + 0.5) * slotPitch;
    const isHeroSlide = i === heroSlideIdx;
    const isTopKvm = i === L.bladeCount - 1;

    if (isHeroSlide) {
      const slidePivot = markNamedPart(mountPivotAtLocal('blade_slide_pivot', animGroup, [0, slotY, frontFaceZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.slideStroke] },
        defaultOpenRatio: L.slideRatio
      }));
      bladeSlideOff = makeOffsetGroup(slidePivot, 'blade_slide_offset', { pos: [0, 0, L.slideRatio * L.slideStroke] });

      const trayGeo = makeRecessedPanel(L.bladeW - 0.016, bladeH * 0.86, L.bladeD, 0.018, bladeH * 0.62, 0.005, { upAxis: '+y' });
      const trayMesh = markNamedPart(makeMesh('rack_service_blade_tray', trayGeo, matBlade));
      trayMesh.position.set(0, 0, -L.bladeD * 0.5 - 0.010);
      bladeSlideOff.add(trayMesh);
      trayGeo.dispose();

      // Internal heatsink blocks visible when pulled out
      const sinkGeo = makeRoundedBox(0.095, bladeH * 0.44, 0.11, 0.005, 1, 2.6);
      for (const sx of [-0.12, 0.12]) {
        const sink = makeMesh(`rack_blade_heatsink_${sx > 0 ? 'l' : 'r'}`, sinkGeo, matHardware);
        sink.position.set(sx, -bladeH * 0.08, -L.bladeD * 0.46);
        bladeSlideOff.add(sink);
      }
      sinkGeo.dispose();

      // Side slide rails
      const slideRailGeo = makeRoundedBox(0.012, bladeH * 0.34, L.bladeD * 0.94, 0.003, 1, 2.8);
      for (const sx of [-1, 1]) {
        const sRail = makeMesh(`rack_blade_slide_rail_${sx > 0 ? 'l' : 'r'}`, slideRailGeo, matHardware);
        sRail.position.set(sx * (L.bladeW * 0.5 - 0.004), 0, -L.bladeD * 0.48);
        bladeSlideOff.add(sRail);
      }
      slideRailGeo.dispose();

      const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, bladeH, 0.026, 0.006, 2, L.smooth));
      const frontMesh = markNamedPart(makeMesh('rack_service_blade_front', frontGeo, matBlade));
      frontMesh.position.set(0, 0, 0);
      bladeSlideOff.add(frontMesh);
      frontGeo.dispose();

      for (const sx of [-1, 1]) {
        const hMesh = makeMesh(`rack_service_blade_handle_${sx > 0 ? 'l' : 'r'}`, bladeHandleGeo, matHardware);
        hMesh.position.set(sx * (L.bladeW * 0.5 - 0.026), 0, 0.018);
        bladeSlideOff.add(hMesh);
      }
      const ledA = makeMesh('rack_service_blade_led_a', ledPipGeo, matLedPrimary, false);
      ledA.position.set(L.bladeW * 0.32, bladeH * 0.20, 0.014);
      const ledB = makeMesh('rack_service_blade_led_b', ledPipGeo, matLedOk, false);
      ledB.position.set(L.bladeW * 0.32, -bladeH * 0.16, 0.014);
      bladeSlideOff.add(ledA, ledB);
    } else {
      const unitGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeW, bladeH, 0.068, 0.006, 2, L.smooth));
      const unitMesh = markNamedPart(makeMesh(`rack_blade_unit_${i + 1}`, unitGeo, matBlade));
      unitMesh.position.set(0, slotY, frontFaceZ - 0.022);
      animGroup.add(unitMesh);
      unitGeo.dispose();

      if (isTopKvm) {
        kvmFaceMesh = unitMesh;
      } else {
        for (const vy of [-bladeH * 0.18, bladeH * 0.18]) {
          const vBar = makeMesh(`rack_blade_vent_${i + 1}_${vy > 0 ? 't' : 'b'}`, ventBarGeo, matFrame);
          vBar.position.set(-L.bladeW * 0.08, slotY + vy, frontFaceZ + 0.014);
          animGroup.add(vBar);
        }
      }

      for (const sx of [-1, 1]) {
        const hMesh = makeMesh(`rack_blade_handle_${i + 1}_${sx > 0 ? 'l' : 'r'}`, bladeHandleGeo, matHardware);
        hMesh.position.set(sx * (L.bladeW * 0.5 - 0.026), slotY, frontFaceZ + 0.018);
        animGroup.add(hMesh);
      }

      const ledMain = makeMesh(`rack_blade_led_main_${i + 1}`, ledPipGeo, matLedPrimary, false);
      ledMain.position.set(L.bladeW * 0.33, slotY + bladeH * 0.18, frontFaceZ + 0.014);
      const ledOk = makeMesh(`rack_blade_led_ok_${i + 1}`, ledPipGeo, matLedOk, false);
      ledOk.position.set(L.bladeW * 0.33, slotY - bladeH * 0.18, frontFaceZ + 0.014);
      animGroup.add(ledMain, ledOk);
    }
  }
  bladeHandleGeo.dispose();
  ledPipGeo.dispose();
  ventBarGeo.dispose();

  if (kvmFaceMesh) {
    mountSurfaceDecal('rack_kvm_oled_display', kvmFaceMesh, matOledScreen, [L.bladeW * 0.52, bladeH * 0.72], {
      face: '+z',
      offsetUV: [-L.bladeW * 0.06, 0],
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 5. Hinged Front Observation Door (viewer-left -X hinge, swings outward around -Y)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_front_pivot', animGroup, [L.doorHingeX, L.bodyCenterY, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_front_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.058;
  const railH = 0.062;
  const glassW = L.doorW - stileW * 2;
  const glassH = L.doorH - railH * 2;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008, 2, L.smooth));
  const stileL = markNamedPart(makeMesh('rack_door_stile_hinge', stileGeo, matFrame));
  stileL.position.set(stileW * 0.5, 0, 0);
  const stileR = markNamedPart(makeMesh('rack_door_stile_latch', stileGeo, matFrame));
  stileR.position.set(L.doorW - stileW * 0.5, 0, 0);
  stileGeo.dispose();

  const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(glassW + 0.008, railH, L.doorThick - 0.004, 0.007, 2, L.smooth));
  const barTop = makeMesh('rack_door_rail_top', hBarGeo, matFrame);
  barTop.position.set(L.doorW * 0.5, L.doorH * 0.5 - railH * 0.5, 0);
  const barBot = makeMesh('rack_door_rail_bot', hBarGeo, matFrame);
  barBot.position.set(L.doorW * 0.5, -L.doorH * 0.5 + railH * 0.5, 0);
  hBarGeo.dispose();

  const glassGeo = makeRoundedBox(glassW + 0.010, glassH + 0.010, 0.008, 0.002, 1, 2.4);
  const glassMesh = markNamedPart(makeMesh('rack_door_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.doorW * 0.5, 0, 0);
  glassGeo.dispose();

  const doorHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.16, 0.028, 0.006, 2, L.smooth));
  const doorHandle = markNamedPart(makeMesh('rack_door_handle', doorHandleGeo, matHardware));
  doorHandle.position.set(L.doorW - stileW * 0.5, 0.02, L.doorThick * 0.5 + 0.012);
  doorHandleGeo.dispose();

  const doorLockLed = makeMesh('rack_door_lock_led', makeRoundedBox(0.014, 0.028, 0.010, 0.003, 1, 2.6), matLedPrimary, false);
  doorLockLed.position.set(L.doorW - stileW * 0.5, 0.135, L.doorThick * 0.5 + 0.004);
  doorOff.add(stileL, stileR, barTop, barBot, glassMesh, doorHandle, doorLockLed);

  // Hinge knuckles bridging door pivot to cabinet frame
  const hingeGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.068], [0, 0.068]], 10);
  for (const [hIdx, hy] of [[1, L.bodyH * 0.32], [2, -L.bodyH * 0.32]]) {
    const knuckle = makeMesh(`rack_hinge_knuckle_${hIdx}`, hingeGeo, matHardware);
    knuckle.position.set(L.doorHingeX - 0.004, L.bodyCenterY + hy - 0.034, L.doorHingeZ - 0.006);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 6. Back 3/4 Service Detail (-Z Face: Recessed Exhaust Bay, Vertical PDU, Cable Bundle & Spec Plate)
  const rearBayGeo = makeRecessedPanel(L.rackW * 0.80, L.bodyH * 0.78, 0.028, 0.036, 0.016, 0.006, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rack_rear_service_panel', rearBayGeo, matFrame));
  rearBay.position.set(0, L.bodyCenterY, -L.rackD * 0.5 - 0.006);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const pduGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.bodyH * 0.68, 0.038, 0.008, 2, L.smooth));
  const pduMesh = markNamedPart(makeMesh('rack_rear_pdu_strip', pduGeo, matBlade));
  pduMesh.position.set(L.rackW * 0.24, L.bodyCenterY, -L.rackD * 0.5 - 0.018);
  animGroup.add(pduMesh);
  pduGeo.dispose();

  const rearCableGeo = makeTaperedTube(
    [
      [-L.rackW * 0.22, L.bodyCenterY + L.bodyH * 0.32, -L.rackD * 0.5 - 0.014],
      [-L.rackW * 0.24, L.bodyCenterY + L.bodyH * 0.10, -L.rackD * 0.5 - 0.036],
      [-L.rackW * 0.20, L.bodyCenterY - L.bodyH * 0.14, -L.rackD * 0.5 - 0.034],
      [-L.rackW * 0.22, L.footH + L.plinthH + 0.06, -L.rackD * 0.5 - 0.014]
    ],
    0.016,
    18,
    8
  );
  const rearCable = makeMesh('rack_rear_cable_bundle', rearCableGeo, matCable);
  animGroup.add(rearCable);
  rearCableGeo.dispose();

  mountSurfaceDecal('rack_rear_spec_plate', rearBay, matRearPlate, [0.24, 0.105], {
    face: '-z',
    offsetUV: [-0.02, L.bodyH * 0.24],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  if (bladeSlideOff) {
    addSocket('interior_socket', bladeSlideOff, [0, 0.035, -L.bladeD * 0.42], [0, 0, 0], {
      accepts: ['pickup', 'prop_small', 'vfx_status']
    });
  }
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH + 0.18, -L.rackD * 0.5 - 0.022], [0, Math.PI, 0], {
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