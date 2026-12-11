// Asset: server_blade_chassis | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'server_blade_chassis',
  name: 'Server Blade Chassis',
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
  affordances: ['placeable_floor', 'openable_drawer', 'hot_swap_blades', 'customizable_colorway'],
  sceneTags: ['server', 'blade', 'chassis', 'datacenter', 'rack', 'office_tech', 'hardware', 'workstation'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of chassis roof for stacking network switches, KVM consoles, or telemetry monitors',
    interior_socket: 'Hero hot-swap blade tray cavity for NVMe storage modules or diagnostic pickups',
    slot_1: 'Top-left auxiliary rack mount point for status beacons or diagnostic sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'datacenter_obsidian',
      options: ['datacenter_obsidian', 'cloud_titanium', 'edge_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.68,
      max: 0.85,
      step: 0.05
    },
    bladeColumns: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasTopSwitchUnit: {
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
      label: 'Obsidian 6-Blade Rack Chassis',
      values: { colorway: 'datacenter_obsidian', accentColor: '', chassisHeight: 0.78, bladeColumns: 6, hasTopSwitchUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 4-Blade Edge Unit',
      values: { colorway: 'cloud_titanium', accentColor: '', chassisHeight: 0.68, bladeColumns: 4, hasTopSwitchUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Expanded 8-Blade Service Open',
      values: { colorway: 'edge_cobalt', accentColor: '', chassisHeight: 0.85, bladeColumns: 8, hasTopSwitchUnit: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Ops Telemetry Cluster',
      values: { colorway: 'datacenter_obsidian', accentColor: '#00E5FF', chassisHeight: 0.80, bladeColumns: 6, hasTopSwitchUnit: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Titanium Bare Chassis',
      values: { colorway: 'cloud_titanium', accentColor: '#FF9E2C', chassisHeight: 0.75, bladeColumns: 8, hasTopSwitchUnit: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'network_patch_switch_1u',
    'datacenter_ups_battery_pack',
    'mobile_kvm_crash_cart',
    'fiber_optic_cable_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['datacenter_obsidian', 'cloud_titanium', 'edge_cobalt'], 'datacenter_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisHeight = clamp(options.chassisHeight, 0.68, 0.85, 0.78);
  const rawCols = clampInt(options.bladeColumns, 4, 8, 6);
  const bladeColumns = rawCols % 2 === 0 ? rawCols : rawCols - 1;
  const hasTopSwitchUnit = options.hasTopSwitchUnit !== undefined ? Boolean(options.hasTopSwitchUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chassisHeight, bladeColumns, hasTopSwitchUnit, openAmount, nightMode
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
    datacenter_obsidian: {
      body: '#2C323B',
      trim: '#1D2128',
      alu: '#B8C4D0',
      copper: '#D48A4C',
      latch: '#2F6FD6',
      pcb: '#1E5B45',
      glow: '#00E5FF'
    },
    cloud_titanium: {
      body: '#9AA4B2',
      trim: '#363D47',
      alu: '#D4DCE6',
      copper: '#D4A24C',
      latch: '#D95D39',
      pcb: '#264E6B',
      glow: '#38BDF8'
    },
    edge_cobalt: {
      body: '#273A54',
      trim: '#1A2433',
      alu: '#BCC8D6',
      copper: '#D9944A',
      latch: '#E6A23C',
      pcb: '#1D4D4F',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.datacenter_obsidian;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const chassisW = (0.34 + bladeColumns * 0.064) * S;
  const chassisH = chassisHeight * S;
  const chassisD = 0.76 * S;
  const footH = 0.048 * S;
  const topSwitchGap = hasTopSwitchUnit ? 0.010 * S : 0.0;
  const topSwitchH = hasTopSwitchUnit ? 0.092 * S : 0.0;
  const bodyH = chassisH - footH - topSwitchH - topSwitchGap;
  const psuZoneH = 0.145 * S;
  const dividerH = 0.022 * S;
  const bayMarginX = 0.044 * S;
  const bayMarginTop = 0.036 * S;
  const bladeBayW = chassisW - bayMarginX * 2;
  const bladeBayH = bodyH - psuZoneH - dividerH - bayMarginTop - 0.024 * S;
  const bladeBayY0 = footH + psuZoneH + dividerH + 0.012 * S;
  const bladeGap = 0.008 * S;
  const bladeSlotW = (bladeBayW - bladeGap * (bladeColumns + 1)) / bladeColumns;
  const bladeDepth = chassisD * 0.56;
  const bladeStroke = 0.34 * S;
  const heroBladeIdx = Math.floor(bladeColumns / 2);
  const rearDoorW = (chassisW - 0.076 * S) * 0.5;
  const rearDoorH = bodyH - 0.056 * S;
  const rearDoorHingeY = footH + bodyH * 0.5;
  const rearDoorHingeZ = -chassisD * 0.5 - 0.008 * S;
  const smoothness = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    S, chassisW, chassisH, chassisD, footH, topSwitchGap, topSwitchH, bodyH,
    psuZoneH, dividerH, bayMarginX, bayMarginTop, bladeBayW, bladeBayH, bladeBayY0,
    bladeGap, bladeSlotW, bladeDepth, bladeStroke, heroBladeIdx,
    rearDoorW, rearDoorH, rearDoorHingeY, rearDoorHingeZ, smoothness
  });

  const matBody = makeMat('mat_chassis_body', 'primary_surface', {
    color: pal.body, roughness: 0.52, metalness: 0.28, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chassis_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.06, microKind: 'rubber'
  });
  const matAlu = makeMat('mat_chassis_alu', 'metal_hardware', {
    color: pal.alu, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matCopper = makeMat('mat_chassis_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLatch = makeMat('mat_chassis_latch', 'secondary_trim', {
    color: pal.latch, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.76
  });
  const matPcb = makeMat('mat_chassis_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.68, metalness: 0.08
  });
  const matGlass = makeMat('mat_chassis_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_chassis_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matOled = makeCanvasDecal('mat_chassis_oled', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('BLADE-X900 // OK', 26, 56, w - 52);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('TEMP 41C   PWR 1.8kW', 26, 98, w - 52);
    const barColors = ['#22C55E', '#22C55E', '#00E5FF', '#00E5FF', '#F59E0B', '#00E5FF'];
    for (let i = 0; i < 6; i++) {
      const bh = 36 + ((i * 19) % 52);
      ctx2d.fillStyle = barColors[i];
      ctx2d.fillRect(28 + i * 74, h - 26 - bh, 52, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.10, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matTopLabel = makeCanvasDecal('mat_chassis_top_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E2E8F0';
    ctx2d.font = 'bold 32px monospace';
    ctx2d.fillText('HOT-SWAP BLADE MAP', 28, 60, w - 56);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('CAUTION: DUAL PSU ACTIVE - LIFT WITH 2 TECHS', 28, 102, w - 56);
    ctx2d.strokeStyle = '#64748B';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      ctx2d.strokeRect(28 + i * 74, 128, 62, 92);
      ctx2d.fillStyle = '#94A3B8';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText(`B${i + 1}`, 46 + i * 74, 182, 42);
    }
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.datacenter_obsidian;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_chassis_body) matByName.mat_chassis_body.color.set(p.body);
    if (matByName.mat_chassis_trim) matByName.mat_chassis_trim.color.set(p.trim);
    if (matByName.mat_chassis_alu) matByName.mat_chassis_alu.color.set(p.alu);
    if (matByName.mat_chassis_copper) matByName.mat_chassis_copper.color.set(p.copper);
    if (matByName.mat_chassis_latch) matByName.mat_chassis_latch.color.set(p.latch);
    if (matByName.mat_chassis_pcb) matByName.mat_chassis_pcb.color.set(p.pcb);
    if (matByName.mat_chassis_glow) {
      matByName.mat_chassis_glow.color.set(g);
      setDayEmissive(matByName.mat_chassis_glow, g, 0.35);
      setNightEmissive(matByName.mat_chassis_glow, g, 1.55);
    }
    if (matByName.mat_chassis_oled) {
      setDayEmissive(matByName.mat_chassis_oled, g, 0.35);
      setNightEmissive(matByName.mat_chassis_oled, g, 1.15);
    }
  });

  // 1. Primary Chassis Enclosure (true hollow +Z blade bay cavity)
  const bodyGeo = makeRecessedPanel(L.chassisW, L.bodyH, L.chassisD, 0.036 * S, L.chassisD * 0.62, 0.014 * S, { upAxis: '+z' });
  const bodyMesh = markNamedPart(makeMesh('chassis_enclosure', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower plinth skirt & 4 heavy-duty leveling feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.048 * S, 0.024 * S, L.chassisD - 0.048 * S, 0.008 * S, 2, L.smoothness));
  const plinthMesh = markNamedPart(makeMesh('chassis_lower_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const rFoot = 0.036 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot, 0.016 * S], [rFoot * 0.78, 0.022 * S],
    [rFoot * 0.68, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`chassis_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.068 * S), 0, sz * (L.chassisD * 0.5 - 0.078 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Side recessed ventilation louvers & structural rack rails
  const sideVentGeo = makeRecessedPanel(0.024 * S, L.bodyH * 0.56, L.chassisD * 0.58, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '+x' });
  const sideVentGeoNeg = makeRecessedPanel(0.024 * S, L.bodyH * 0.56, L.chassisD * 0.58, 0.022 * S, 0.014 * S, 0.006 * S, { upAxis: '-x' });
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.036 * S, L.chassisD - 0.08 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const vent = makeMesh(`chassis_side_vent_${tag}`, sx > 0 ? sideVentGeo : sideVentGeoNeg, matTrim);
    vent.position.set(sx * (L.chassisW * 0.5 + 0.004 * S), L.footH + L.bodyH * 0.54, -0.02 * S);
    const rail = makeMesh(`chassis_side_rail_${tag}`, railGeo, matAlu);
    rail.position.set(sx * (L.chassisW * 0.5 + 0.005 * S), L.footH + L.bodyH * 0.16, 0);
    animGroup.add(vent, rail);
  }
  sideVentGeo.dispose();
  sideVentGeoNeg.dispose();
  railGeo.dispose();

  // Front rackmount ear flanges, thumbscrews & grab handles
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.bodyH - 0.024 * S, 0.026 * S, 0.007 * S, 2, L.smoothness));
  const rScrew = 0.012 * S;
  const screwGeo = makeLatheProfile([[0, 0], [rScrew, 0], [rScrew, 0.016 * S], [rScrew * 0.72, 0.022 * S], [0, 0.022 * S]], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const earX = sx * (L.chassisW * 0.5 + 0.012 * S);
    const ear = markNamedPart(makeMesh(`rack_ear_${tag}`, earGeo, matAlu));
    ear.position.set(earX, L.footH + L.bodyH * 0.5, L.chassisD * 0.5 - 0.016 * S);
    animGroup.add(ear);

    for (const [sIdx, syFrac] of [[1, 0.14], [2, 0.86]]) {
      const screw = makeMesh(`rack_thumbscrew_${tag}_${sIdx}`, screwGeo, matCopper);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(earX + sx * 0.002 * S, L.footH + L.bodyH * syFrac, L.chassisD * 0.5 - 0.004 * S);
      animGroup.add(screw);
    }

    const handlePts = [
      [earX, L.footH + L.bodyH * 0.30, L.chassisD * 0.5 - 0.012 * S],
      [earX, L.footH + L.bodyH * 0.32, L.chassisD * 0.5 + 0.044 * S],
      [earX, L.footH + L.bodyH * 0.68, L.chassisD * 0.5 + 0.044 * S],
      [earX, L.footH + L.bodyH * 0.70, L.chassisD * 0.5 - 0.012 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 14, 8, { profile: 'round', capEnds: true });
    const handle = markNamedPart(makeMesh(`rack_handle_${tag}`, handleGeo, matTrim));
    animGroup.add(handle);
    handleGeo.dispose();
  }
  earGeo.dispose();
  screwGeo.dispose();

  // Horizontal midplane divider shelf + dual redundant PSUs + Front OLED Telemetry Panel
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bladeBayW + 0.016 * S, L.dividerH, L.chassisD * 0.58, 0.005 * S, 1, 2.8));
  const dividerMesh = markNamedPart(makeMesh('blade_bay_divider', dividerGeo, matAlu));
  dividerMesh.position.set(0, L.footH + L.psuZoneH + L.dividerH * 0.5, L.chassisD * 0.5 - L.chassisD * 0.29 - 0.010 * S);
  animGroup.add(dividerMesh);
  dividerGeo.dispose();

  const psuW = (L.bladeBayW * 0.58 - 0.018 * S) * 0.5;
  const psuH = L.psuZoneH - 0.026 * S;
  const psuY = L.footH + L.psuZoneH * 0.5 + 0.004 * S;
  const psuGeo = makeRecessedPanel(psuW, psuH, 0.064 * S, 0.014 * S, 0.028 * S, 0.005 * S, { upAxis: '+z' });
  const psuLoopGeo = makeRoundedBox(psuW * 0.56, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.6);
  const psuLedGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (let pi = 0; pi < 2; pi++) {
    const px = -L.bladeBayW * 0.5 + 0.012 * S + psuW * 0.5 + pi * (psuW + 0.012 * S);
    const psu = markNamedPart(makeMesh(`psu_module_${pi + 1}`, psuGeo, matTrim));
    psu.position.set(px, psuY, L.chassisD * 0.5 - 0.036 * S);
    const psuLoop = makeMesh(`psu_handle_${pi + 1}`, psuLoopGeo, matCopper);
    psuLoop.position.set(px, psuY - psuH * 0.22, L.chassisD * 0.5 + 0.002 * S);
    const psuLed = makeMesh(`psu_led_${pi + 1}`, psuLedGeo, matGlow, false);
    psuLed.position.set(px + psuW * 0.30, psuY + psuH * 0.26, L.chassisD * 0.5 - 0.002 * S);
    animGroup.add(psu, psuLoop, psuLed);
  }
  psuGeo.dispose();
  psuLoopGeo.dispose();
  psuLedGeo.dispose();

  // Front Telemetry OLED Display Bezel (lower right of front face)
  const oledW = L.bladeBayW * 0.36;
  const oledH = psuH;
  const oledX = L.bladeBayW * 0.5 - oledW * 0.5 - 0.006 * S;
  const oledBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(oledW, oledH, 0.036 * S, 0.007 * S, 2, L.smoothness));
  const oledBezel = markNamedPart(makeMesh('chassis_oled_bezel', oledBezelGeo, matAlu));
  oledBezel.position.set(oledX, psuY, L.chassisD * 0.5 - 0.014 * S);
  animGroup.add(oledBezel);
  oledBezelGeo.dispose();

  mountSurfaceDecal('chassis_oled_screen', oledBezel, matOled, [oledW * 0.86, oledH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const oledGlassGeo = makeRoundedBox(oledW * 0.88, oledH * 0.80, 0.006 * S, 0.002 * S, 1, 2.5);
  const oledGlass = makeMesh('chassis_oled_glass', oledGlassGeo, matGlass, false);
  oledGlass.position.set(oledX, psuY, L.chassisD * 0.5 + 0.011 * S);
  animGroup.add(oledGlass);
  oledGlassGeo.dispose();

  // 2. Modular Vertical Hot-Swap Server Blades + Hero Slide-Out Blade (prismatic_slide)
  const bladeFaceW = L.bladeSlotW;
  const bladeFaceH = L.bladeBayH;
  const bladeCenterY = L.bladeBayY0 + bladeFaceH * 0.5;
  const bladeFrontZ = L.chassisD * 0.5 - 0.022 * S;

  const staticFaceGeo = makeRecessedPanel(bladeFaceW, bladeFaceH, 0.056 * S, 0.010 * S, 0.022 * S, 0.004 * S, { upAxis: '+z' });
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.009 * S, -0.044 * S], [0.009 * S, -0.044 * S], [0.012 * S, 0.038 * S], [-0.012 * S, 0.044 * S]],
    0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const ledStripGeo = makeRoundedBox(bladeFaceW * 0.52, 0.010 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const driveTabGeo = makeRoundedBox(bladeFaceW * 0.66, 0.028 * S, 0.012 * S, 0.003 * S, 1, 2.6);

  let drawerBladeOff = null;

  for (let i = 0; i < bladeColumns; i++) {
    const bx = -L.bladeBayW * 0.5 + L.bladeGap + bladeFaceW * 0.5 + i * (bladeFaceW + L.bladeGap);

    if (i === L.heroBladeIdx) {
      const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_blade_pivot', animGroup, [bx, bladeCenterY, bladeFrontZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.bladeStroke] },
        defaultOpenRatio: openAmount
      }));
      drawerBladeOff = makeOffsetGroup(drawerPivot, 'drawer_blade_offset', { pos: [0, 0, openAmount * L.bladeStroke] });

      // Full-depth slide-out blade tray cavity (native +Y recessed tray)
      const trayGeo = makeRecessedPanel(bladeFaceW - 0.004 * S, bladeFaceH * 0.86, L.bladeDepth, 0.008 * S, bladeFaceH * 0.68, 0.004 * S, { upAxis: '+y' });
      const trayMesh = markNamedPart(makeMesh('hero_blade_tray', trayGeo, matAlu));
      trayMesh.position.set(0, -bladeFaceH * 0.04, -L.bladeDepth * 0.5 - 0.012 * S);
      drawerBladeOff.add(trayMesh);
      trayGeo.dispose();

      // Internal PCB motherboard
      const pcbGeo = makeRoundedBox(bladeFaceW - 0.022 * S, 0.012 * S, L.bladeDepth - 0.036 * S, 0.002 * S, 1, 2.6);
      const pcbMesh = markNamedPart(makeMesh('hero_blade_pcb', pcbGeo, matPcb));
      pcbMesh.position.set(0, -bladeFaceH * 0.34, -L.bladeDepth * 0.5 - 0.012 * S);
      drawerBladeOff.add(pcbMesh);
      pcbGeo.dispose();

      // Dual copper CPU heatsinks inside tray
      const sinkGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeFaceW * 0.62, bladeFaceH * 0.32, 0.072 * S, 0.005 * S, 1, 2.8));
      for (const [si, szOff] of [[1, -0.11 * S], [2, -0.23 * S]]) {
        const sink = makeMesh(`hero_blade_heatsink_${si}`, sinkGeo, matCopper);
        sink.position.set(0, -bladeFaceH * 0.14, szOff);
        drawerBladeOff.add(sink);
      }
      sinkGeo.dispose();

      // 4 DIMM RAM sticks & gold rear backplane edge
      const dimmGeo = makeRoundedBox(0.006 * S, bladeFaceH * 0.28, 0.068 * S, 0.001 * S, 1, 2.4);
      for (let di = 0; di < 4; di++) {
        const dx = (-0.015 + di * 0.010) * S;
        const dimm = makeMesh(`hero_blade_dimm_${di + 1}`, dimmGeo, matTrim);
        dimm.position.set(dx, -bladeFaceH * 0.16, -0.33 * S);
        drawerBladeOff.add(dimm);
      }
      dimmGeo.dispose();

      const edgeGeo = makeRoundedBox(bladeFaceW * 0.72, bladeFaceH * 0.42, 0.016 * S, 0.003 * S, 1, 2.6);
      const edgeMesh = makeMesh('hero_blade_backplane', edgeGeo, matCopper);
      edgeMesh.position.set(0, -bladeFaceH * 0.06, -L.bladeDepth - 0.014 * S);
      drawerBladeOff.add(edgeMesh);
      edgeGeo.dispose();

      // Hero blade front faceplate, ejector latch & glowing activity bar
      const heroFace = markNamedPart(makeMesh('hero_blade_faceplate', staticFaceGeo, matBody));
      heroFace.position.set(0, 0, -0.012 * S);
      const heroLatch = makeMesh('hero_blade_latch', latchGeo, matLatch);
      heroLatch.position.set(0, -bladeFaceH * 0.24, 0.022 * S);
      const heroLed = makeMesh('hero_blade_led', ledStripGeo, matGlow, false);
      heroLed.position.set(0, bladeFaceH * 0.36, 0.018 * S);
      const heroTab = makeMesh('hero_blade_nvme_tab', driveTabGeo, matAlu);
      heroTab.position.set(0, bladeFaceH * 0.14, 0.018 * S);
      drawerBladeOff.add(heroFace, heroLatch, heroLed, heroTab);
    } else {
      const face = makeMesh(`server_blade_face_${i + 1}`, staticFaceGeo, matBody);
      face.position.set(bx, bladeCenterY, bladeFrontZ - 0.012 * S);
      const latch = makeMesh(`server_blade_latch_${i + 1}`, latchGeo, matLatch);
      latch.position.set(bx, bladeCenterY - bladeFaceH * 0.24, bladeFrontZ + 0.022 * S);
      const led = makeMesh(`server_blade_led_${i + 1}`, ledStripGeo, matGlow, false);
      led.position.set(bx, bladeCenterY + bladeFaceH * 0.36, bladeFrontZ + 0.018 * S);
      const tab = makeMesh(`server_blade_tab_${i + 1}`, driveTabGeo, matAlu);
      tab.position.set(bx, bladeCenterY + bladeFaceH * 0.14, bladeFrontZ + 0.018 * S);
      animGroup.add(face, latch, led, tab);
    }
  }
  staticFaceGeo.dispose();
  latchGeo.dispose();
  ledStripGeo.dispose();
  driveTabGeo.dispose();

  // 3. Optional Top-of-Rack Management Switch Unit + Asymmetric Telemetry Antenna/Patch Arm
  if (hasTopSwitchUnit) {
    const swY = L.footH + L.bodyH + L.topSwitchGap + L.topSwitchH * 0.5;
    const swW = L.chassisW - 0.016 * S;
    const swD = L.chassisD - 0.048 * S;
    const swGeo = makeRecessedPanel(swW, L.topSwitchH, swD, 0.016 * S, 0.036 * S, 0.008 * S, { upAxis: '+z' });
    const swMesh = markNamedPart(makeMesh('top_switch_unit', swGeo, matBody));
    swMesh.position.set(0, swY, -0.012 * S);
    animGroup.add(swMesh);
    swGeo.dispose();

    // 4 rubber isolation pads between chassis and switch unit
    const isoPadGeo = makeRoundedBox(0.056 * S, L.topSwitchGap + 0.008 * S, 0.056 * S, 0.004 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`switch_iso_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, isoPadGeo, matTrim);
        pad.position.set(sx * (swW * 0.5 - 0.068 * S), L.footH + L.bodyH + L.topSwitchGap * 0.5, sz * (swD * 0.5 - 0.072 * S) - 0.012 * S);
        animGroup.add(pad);
      }
    }
    isoPadGeo.dispose();

    // 8 SFP+ fiber optic transceiver ports + upper status lightbar
    const sfpGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.028 * S, 0.003 * S, 1, 2.6);
    const sfpSpan = swW * 0.56;
    for (let fi = 0; fi < 8; fi++) {
      const fx = -sfpSpan * 0.5 + (fi / 7) * sfpSpan;
      const sfp = makeMesh(`switch_sfp_port_${fi + 1}`, sfpGeo, matAlu);
      sfp.position.set(fx, swY - 0.006 * S, swD * 0.5 - 0.028 * S);
      animGroup.add(sfp);
    }
    sfpGeo.dispose();

    const barGeo = makeRoundedBox(swW * 0.24, 0.012 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const barMesh = makeMesh('switch_status_bar', barGeo, matGlow, false);
    barMesh.position.set(swW * 0.34, swY + 0.018 * S, swD * 0.5 - 0.010 * S);
    animGroup.add(barMesh);
    barGeo.dispose();

    // Asymmetric focal accent: rear-right diagnostic fiber cable loop & telemetry pod
    const podX = -swW * 0.38;
    const podZ = -swD * 0.28;
    const podBase = makeMesh('telemetry_pod_base', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.068 * S, 0.006 * S, 1, 2.6)), matAlu);
    podBase.position.set(podX, L.chassisH + 0.008 * S, podZ);
    const podStem = makeStrutBetween('telemetry_pod_mast', [podX, L.chassisH + 0.012 * S, podZ], [podX - 0.022 * S, L.chassisH + 0.115 * S, podZ - 0.016 * S], [0.012 * S, 0.009 * S], matTrim, { parent: animGroup, embed: 0.010 * S });
    const podTip = makeMesh('telemetry_pod_beacon', makeRoundedBox(0.026 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.4), matGlow, false);
    podTip.position.set(podX - 0.022 * S, L.chassisH + 0.120 * S, podZ - 0.016 * S);
    animGroup.add(podBase, podTip);
    void podStem;
  }

  // 4. Top-Down Detail: Ventilation Louver Bay, Lifting Brackets & Service Nameplate Decal
  const roofY = hasTopSwitchUnit ? L.chassisH : L.footH + L.bodyH;
  const roofW = hasTopSwitchUnit ? L.chassisW - 0.016 * S : L.chassisW;
  const roofD = hasTopSwitchUnit ? L.chassisD - 0.048 * S : L.chassisD;
  const topBayGeo = makeRecessedPanel(roofW * 0.72, 0.016 * S, roofD * 0.36, 0.018 * S, 0.008 * S, 0.004 * S, { upAxis: '+y' });
  const topBayMesh = markNamedPart(makeMesh('chassis_top_louver_bay', topBayGeo, matTrim));
  topBayMesh.position.set(0, roofY + 0.002 * S, -roofD * 0.18);
  animGroup.add(topBayMesh);
  topBayGeo.dispose();

  const roofPlateGeo = makeRoundedBox(roofW * 0.64, 0.008 * S, roofD * 0.28, 0.003 * S, 1, 2.6);
  const roofPlate = makeMesh('chassis_top_schematic_plate', roofPlateGeo, matAlu);
  roofPlate.position.set(0, roofY + 0.003 * S, roofD * 0.22);
  animGroup.add(roofPlate);
  roofPlateGeo.dispose();

  mountSurfaceDecal('chassis_top_map_decal', roofPlate, matTopLabel, [roofW * 0.58, roofD * 0.24], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear 3/4 Detail: Recessed Cooling Fan Wall + Outward-Swinging Dual Rear Service Doors (-Z)
  const rearBulkGeo = makeRecessedPanel(L.chassisW - 0.068 * S, L.bodyH - 0.048 * S, 0.042 * S, 0.022 * S, 0.022 * S, 0.005 * S, { upAxis: '-z' });
  const rearBulk = markNamedPart(makeMesh('chassis_rear_fan_bulkhead', rearBulkGeo, matTrim));
  rearBulk.position.set(0, L.footH + L.bodyH * 0.5, -L.chassisD * 0.5 + 0.018 * S);
  animGroup.add(rearBulk);
  rearBulkGeo.dispose();

  const rFan = 0.068 * S;
  const fanRingGeo = new THREE.TorusGeometry(rFan, 0.012 * S, 8, 16);
  const rHub = 0.022 * S;
  const fanHubGeo = makeLatheProfile([[0, 0], [rHub, 0], [rHub, 0.018 * S], [rHub * 0.6, 0.024 * S], [0, 0.024 * S]], 10);
  const fanCols = [-L.chassisW * 0.23, L.chassisW * 0.23];
  const fanRows = [L.footH + L.bodyH * 0.34, L.footH + L.bodyH * 0.68];
  let fanIdx = 0;
  for (const fy of fanRows) {
    for (const fx of fanCols) {
      fanIdx++;
      const ring = makeMesh(`rear_cooling_fan_ring_${fanIdx}`, fanRingGeo, matAlu);
      ring.position.set(fx, fy, -L.chassisD * 0.5 + 0.008 * S);
      const hub = makeMesh(`rear_cooling_fan_hub_${fanIdx}`, fanHubGeo, matCopper);
      hub.rotation.x = -Math.PI * 0.5;
      hub.position.set(fx, fy, -L.chassisD * 0.5 + 0.012 * S);
      animGroup.add(ring, hub);
    }
  }
  fanRingGeo.dispose();
  fanHubGeo.dispose();

  // Rear service doors hinged at +-X on -Z face, swinging OUTWARD toward -Z
  const doorGeo = makeRecessedPanel(L.rearDoorW - 0.006 * S, L.rearDoorH, 0.022 * S, 0.022 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const doorLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.085 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const hingeGeo = makeLatheProfile([[0, 0], [0.011 * S, 0], [0.011 * S, 0.044 * S], [0, 0.044 * S]], 8);

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hingeX = sx * (L.chassisW * 0.5 - 0.036 * S);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_rear_${tag}_pivot`, animGroup, [hingeX, L.rearDoorHingeY, L.rearDoorHingeZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sx > 0 ? { y: [0, 105] } : { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const openYaw = sx > 0 ? openAmount * 1.15 : -openAmount * 1.15;
    const doorOff = makeOffsetGroup(doorPivot, `door_rear_${tag}_offset`, { rot: [0, openYaw, 0] });

    const doorMesh = markNamedPart(makeMesh(`rear_service_door_${tag}`, doorGeo, matBody));
    doorMesh.position.set(-sx * (L.rearDoorW * 0.5), 0, -0.008 * S);
    const doorLatch = makeMesh(`rear_door_latch_${tag}`, doorLatchGeo, matAlu);
    doorLatch.position.set(-sx * (L.rearDoorW - 0.028 * S), 0, -0.022 * S);
    doorOff.add(doorMesh, doorLatch);

    for (const [hIdx, hyOff] of [[1, -L.rearDoorH * 0.34], [2, L.rearDoorH * 0.34]]) {
      const knuckle = makeMesh(`rear_door_hinge_${tag}_${hIdx}`, hingeGeo, matAlu);
      knuckle.position.set(hingeX, L.rearDoorHingeY + hyOff - 0.022 * S, L.rearDoorHingeZ + 0.004 * S);
      animGroup.add(knuckle);
    }
  }
  doorGeo.dispose();
  doorLatchGeo.dispose();
  hingeGeo.dispose();

  // 6. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, roofY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerBladeOff || animGroup, [0, 0.015 * S, -L.bladeDepth * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.chassisW * 0.34, roofY, -L.chassisD * 0.25], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_chassis_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (drawerBladeOff) {
    addAutoCollider(drawerBladeOff, {
      name: 'col_hero_blade_tray',
      type: 'box',
      parentNode: drawerBladeOff,
      layer: 'mechanism'
    });
  }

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