// Asset: tall_server_cabinet | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tall_server_cabinet',
  name: 'Tall Server Cabinet',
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
  affordances: ['storage_cabinet', 'openable_door', 'pullout_console', 'datacenter_hardware', 'customizable_colorway'],
  sceneTags: ['server', 'cabinet', 'rack', 'datacenter', 'office', 'tech', 'hardware', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center crown surface for stacking diagnostic tools or small network switches',
    interior_socket: 'Pull-out KVM console tray surface for diagnostic laptops or hardware tokens',
    slot_1: 'Rear lower power and fiber uplink conduit port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_datacenter',
      options: ['obsidian_datacenter', 'arctic_cloud', 'tactical_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.00,
      min: 1.70,
      max: 2.20,
      step: 0.10
    },
    bladeUnits: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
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
      values: { colorway: 'obsidian_datacenter', accentColor: '', cabinetHeight: 2.00, bladeUnits: 5, hasTopCoolingUnit: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Edge Cabinet',
      values: { colorway: 'arctic_cloud', accentColor: '', cabinetHeight: 1.70, bladeUnits: 3, hasTopCoolingUnit: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Full-Stack Service Open',
      values: { colorway: 'tactical_cobalt', accentColor: '', cabinetHeight: 2.20, bladeUnits: 6, hasTopCoolingUnit: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Lights-Out Datacenter',
      values: { colorway: 'obsidian_datacenter', accentColor: '#00E5FF', cabinetHeight: 2.00, bladeUnits: 6, hasTopCoolingUnit: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Arctic Cloud Node',
      values: { colorway: 'arctic_cloud', accentColor: '#FF9E2C', cabinetHeight: 1.90, bladeUnits: 4, hasTopCoolingUnit: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'datacenter_cable_bridge',
    'mobile_diagnostic_cart',
    'office_ups_battery_tower',
    'ergonomic_operator_workstation'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_datacenter', 'arctic_cloud', 'tactical_cobalt'], 'obsidian_datacenter');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetHeight = clamp(options.cabinetHeight, 1.70, 2.20, 2.00);
  const bladeUnits = clampInt(options.bladeUnits, 3, 6, 5);
  const hasTopCoolingUnit = options.hasTopCoolingUnit !== undefined ? Boolean(options.hasTopCoolingUnit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetHeight, bladeUnits, hasTopCoolingUnit, openAmount, nightMode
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
    obsidian_datacenter: { chassis: '#2D333D', dark: '#1E222A', blade: '#3A424F', metal: '#B4C0CE', glass: '#7CC6EB', cable: '#2F6FD6', led: '#00E5FF', ledOk: '#3FB950' },
    arctic_cloud:        { chassis: '#D8E0E8', dark: '#3A4350', blade: '#515C6B', metal: '#C2CDD8', glass: '#8FD3F4', cable: '#E07A2F', led: '#2F6FD6', ledOk: '#3FB950' },
    tactical_cobalt:     { chassis: '#2A3E59', dark: '#1B2534', blade: '#364A66', metal: '#B8C4D0', glass: '#7CC6EB', cable: '#D4A24C', led: '#FF9E2C', ledOk: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_datacenter;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = cabinetHeight / 2.00;
  const footH = 0.045;
  const plinthH = 0.085;
  const crownH = 0.055;
  const cabW = 0.78;
  const cabD = 0.92;
  const cabH = cabinetHeight - footH - plinthH - crownH;
  const wallT = 0.052;
  const innerW = cabW - wallT * 2;
  const innerH = cabH - wallT * 2;
  const cavityD = cabD - 0.075;
  const cabBotY = footH + plinthH;
  const cabCenterY = cabBotY + cabH * 0.5;
  const cabTopY = cabBotY + cabH;
  const crownTopY = cabTopY + crownH;
  const coolingH = hasTopCoolingUnit ? 0.145 : 0;
  const doorThick = 0.032;
  const doorW = cabW - 0.024;
  const doorH = cabH - 0.024;
  const kvmH = 0.056;
  const kvmW = innerW - 0.056;
  const kvmD = 0.58;
  const kvmStroke = 0.36;
  const kvmY = cabBotY + wallT + innerH * 0.56;
  const rFoot = 0.032;
  const rFan = 0.115;

  const L = strictLayout({
    S, cabinetHeight, bladeUnits, hasTopCoolingUnit,
    footH, plinthH, crownH, cabW, cabD, cabH, wallT,
    innerW, innerH, cavityD, cabBotY, cabCenterY, cabTopY, crownTopY, coolingH,
    doorThick, doorW, doorH, kvmH, kvmW, kvmD, kvmStroke, kvmY, rFoot, rFan
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matChassis = makeMat('mat_rack_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_rack_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matBlade = makeMat('mat_rack_blade', 'secondary_trim', {
    color: pal.blade, roughness: 0.50, metalness: 0.32, hdrMetalness: 0.66
  });
  const matMetal = makeMat('mat_rack_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_rack_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matCable = makeMat('mat_rack_cable', 'cloth_accent', {
    color: pal.cable, roughness: 0.76, metalness: 0.02, microKind: 'cloth'
  });
  const matLed = makeMat('mat_rack_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedOk = makeMat('mat_rack_led_ok', 'emissive_core', {
    color: pal.ledOk, roughness: 0.14, metalness: 0.10,
    emissive: pal.ledOk, emissiveIntensity: nightMode ? 1.25 : 0.26,
    dayEmissive: pal.ledOk, dayEmissiveIntensity: 0.26,
    nightEmissive: pal.ledOk, nightEmissiveIntensity: 1.25
  });

  const matKvmScreen = makeCanvasDecal('mat_rack_kvm_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('RACK-04 TELEMETRY', 28, 52, w - 56);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = '20px monospace';
    ctx2d.fillText('NODES: ONLINE  TEMP: 24.6C', 28, 88, w - 56);
    for (let i = 0; i < 6; i++) {
      const barW = 140 + ((i * 53) % 210);
      ctx2d.fillStyle = '#1E3148';
      ctx2d.fillRect(28, 114 + i * 24, w - 56, 14);
      ctx2d.fillStyle = i % 3 === 0 ? '#FF9E2C' : '#00E5FF';
      ctx2d.fillRect(28, 114 + i * 24, barW, 14);
    }
  }, {
    width: 512, height: 288, roughness: 0.18, metalness: 0.10, transparent: false,
    dayEmissive: '#38BDF8', dayEmissiveIntensity: 0.35,
    nightEmissive: '#38BDF8', nightEmissiveIntensity: 1.15, nightUseAccent: true
  });

  const matBrandBadge = makeCanvasDecal('mat_rack_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#161B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B4C0CE';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.fillRect(16, 16, 14, h - 32);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CORE-42U', 44, 44, w - 58);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.25, transparent: false });

  const matRearSpec = makeCanvasDecal('mat_rack_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8EDF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(10, 10, w - 20, 26);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('240V AC / 30A PDU', 18, 28, w - 36);
    ctx2d.fillStyle = '#222831';
    ctx2d.font = '14px monospace';
    ctx2d.fillText('SN: OP3D-SRV-4208', 18, 56, w - 36);
    ctx2d.fillText('MAX LOAD: 1200 KG', 18, 78, w - 36);
    for (let b = 0; b < 14; b++) {
      ctx2d.fillRect(18 + b * 14, 92, (b % 3 === 0 ? 8 : 4), 22);
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.10, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_datacenter;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_rack_chassis) matByName.mat_rack_chassis.color.set(p.chassis);
    if (matByName.mat_rack_dark) matByName.mat_rack_dark.color.set(p.dark);
    if (matByName.mat_rack_blade) matByName.mat_rack_blade.color.set(p.blade);
    if (matByName.mat_rack_metal) matByName.mat_rack_metal.color.set(p.metal);
    if (matByName.mat_rack_glass) matByName.mat_rack_glass.color.set(p.glass);
    if (matByName.mat_rack_cable) matByName.mat_rack_cable.color.set(p.cable);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(lHex);
      setDayEmissive(matByName.mat_rack_led, lHex, 0.32);
      setNightEmissive(matByName.mat_rack_led, lHex, 1.45);
    }
    if (matByName.mat_rack_led_ok) {
      matByName.mat_rack_led_ok.color.set(p.ledOk);
      setDayEmissive(matByName.mat_rack_led_ok, p.ledOk, 0.26);
      setNightEmissive(matByName.mat_rack_led_ok, p.ledOk, 1.25);
    }
    if (matByName.mat_rack_kvm_screen) {
      setDayEmissive(matByName.mat_rack_kvm_screen, lHex, 0.35);
      setNightEmissive(matByName.mat_rack_kvm_screen, lHex, 1.15);
    }
  });

  // 1. Leveling feet + base plinth
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 1.04, 0.014], [L.rFoot * 0.62, 0.022],
    [L.rFoot * 0.62, L.footH + 0.012], [0, L.footH + 0.012]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`rack_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      f.position.set(sx * (L.cabW * 0.5 - 0.08), 0, sz * (L.cabD * 0.5 - 0.08));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016, L.plinthH, L.cabD + 0.016, 0.012, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('rack_base_plinth', plinthGeo, matDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Main hollow server cabinet body (true +Z cavity)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.cavityD, 0.016, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('rack_main_chassis', cabGeo, matChassis));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  // Side recessed acoustic/vent panels + flush lift handles
  const sidePanelGeo = makeRecessedPanel(0.022, L.cabH - 0.14, L.cabD - 0.14, 0.045, 0.012, 0.008, { upAxis: '+x' });
  const sidePanelLGeo = makeRecessedPanel(0.022, L.cabH - 0.14, L.cabD - 0.14, 0.045, 0.012, 0.008, { upAxis: '-x' });
  const sidePanelPos = markNamedPart(makeMesh('rack_side_panel_l', sidePanelGeo, matChassis));
  sidePanelPos.position.set(L.cabW * 0.5 + 0.008, L.cabCenterY, 0);
  const sidePanelNeg = markNamedPart(makeMesh('rack_side_panel_r', sidePanelLGeo, matChassis));
  sidePanelNeg.position.set(-L.cabW * 0.5 - 0.008, L.cabCenterY, 0);
  animGroup.add(sidePanelPos, sidePanelNeg);
  sidePanelGeo.dispose();
  sidePanelLGeo.dispose();

  const sideLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.11, 0.046, 0.004, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const latch = makeMesh(`rack_side_latch_${sgn > 0 ? 'l' : 'r'}`, sideLatchGeo, matMetal);
    latch.position.set(sgn * (L.cabW * 0.5 + 0.014), L.cabCenterY + L.cabH * 0.24, 0);
    animGroup.add(latch);
  }
  sideLatchGeo.dispose();

  // 3. Top crown cap + lifting eyebolts + optional dual-fan rooftop cooling unit
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.018, L.crownH, L.cabD + 0.018, 0.012, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('rack_top_crown', crownGeo, matChassis));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const boltGeo = new THREE.TorusGeometry(0.024, 0.007, 8, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const eyeBolt = makeMesh(`rack_eyebolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      eyeBolt.position.set(sx * (L.cabW * 0.5 - 0.06), L.crownTopY + 0.014, sz * (L.cabD * 0.5 - 0.06));
      eyeBolt.rotation.y = sx * sz * Math.PI * 0.25;
      animGroup.add(eyeBolt);
    }
  }
  boltGeo.dispose();

  if (L.hasTopCoolingUnit) {
    const plenumGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.80, L.coolingH, L.cabD * 0.72, 0.016, 2, smoothVal));
    const plenumMesh = markNamedPart(makeMesh('rack_top_cooling_plenum', plenumGeo, matDark));
    plenumMesh.position.set(0, L.crownTopY + L.coolingH * 0.5 - 0.008, 0.02);
    animGroup.add(plenumMesh);
    plenumGeo.dispose();

    const shroudGeo = makeLatheProfile([
      [L.rFan * 0.76, 0], [L.rFan, 0], [L.rFan, 0.032], [L.rFan * 0.86, 0.038], [L.rFan * 0.76, 0.022], [L.rFan * 0.76, 0]
    ], 16);
    const hubGeo = makeLatheProfile([[0, 0], [0.034, 0], [0.032, 0.026], [0, 0.028]], 10);
    const fanBladeGeo = makeRoundedBox(L.rFan * 1.48, 0.008, 0.026, 0.003, 1, 2.5);
    const fanY = L.crownTopY + L.coolingH - 0.010;
    for (const [fIdx, fx] of [[-0.16], [0.16]].map((v, i) => [i + 1, v[0]])) {
      const shroud = makeMesh(`rack_cooling_shroud_${fIdx}`, shroudGeo, matMetal);
      shroud.position.set(fx, fanY, 0.02);
      const hub = makeMesh(`rack_cooling_hub_${fIdx}`, hubGeo, matChassis);
      hub.position.set(fx, fanY - 0.004, 0.02);
      const b1 = makeMesh(`rack_cooling_blade_${fIdx}_a`, fanBladeGeo, matMetal);
      b1.position.set(fx, fanY + 0.008, 0.02);
      b1.rotation.set(0.22, 0.35, 0);
      const b2 = makeMesh(`rack_cooling_blade_${fIdx}_b`, fanBladeGeo, matMetal);
      b2.position.set(fx, fanY + 0.008, 0.02);
      b2.rotation.set(0.22, 0.35 + Math.PI * 0.5, 0);
      animGroup.add(shroud, hub, b1, b2);
    }
    shroudGeo.dispose();
    hubGeo.dispose();
    fanBladeGeo.dispose();

    const ductPts = [[0, L.crownTopY + 0.02, -L.cabD * 0.34], [0, L.crownTopY + L.coolingH + 0.04, -L.cabD * 0.36], [0, L.crownTopY + L.coolingH + 0.02, -L.cabD * 0.48]];
    const ductGeo = makeTaperedTube(ductPts, [0.065, 0.062, 0.058], 10, 8, { profile: 'rect', aspect: 0.45, normalHint: [0, 0, 1] });
    const ductMesh = markNamedPart(makeMesh('rack_top_cable_duct', ductGeo, matChassis));
    animGroup.add(ductMesh);
    ductGeo.dispose();
  }

  // 4. Rear service face (-Z): louvered exhaust panel, twin vertical cable channels, PDU & spec decal
  const rearLouvGeo = makeRecessedPanel(L.cabW * 0.64, L.cabH * 0.78, 0.026, 0.036, 0.014, 0.006, { upAxis: '-z' });
  const rearLouv = markNamedPart(makeMesh('rack_rear_exhaust_panel', rearLouvGeo, matDark));
  rearLouv.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.012);
  animGroup.add(rearLouv);
  rearLouvGeo.dispose();

  const louverSlatGeo = makeRoundedBox(L.cabW * 0.54, 0.018, 0.012, 0.003, 1, 2.4);
  for (let i = 0; i < 6; i++) {
    const ly = L.cabBotY + L.cabH * (0.20 + i * 0.12);
    const slat = makeMesh(`rack_rear_louver_${i + 1}`, louverSlatGeo, matChassis);
    slat.position.set(0, ly, -L.cabD * 0.5 - 0.022);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverSlatGeo.dispose();

  const pduGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.cabH * 0.72, 0.042, 0.008, 1, 2.6));
  const pduMesh = markNamedPart(makeMesh('rack_rear_pdu_strip', pduGeo, matMetal));
  pduMesh.position.set(L.cabW * 0.39, L.cabCenterY - 0.04, -L.cabD * 0.5 - 0.016);
  animGroup.add(pduMesh);
  pduGeo.dispose();

  const rearSpecPlate = makeMesh('rack_rear_spec_plate', makeRoundedBox(0.18, 0.092, 0.010, 0.003, 1, 2.5), matMetal);
  rearSpecPlate.position.set(-L.cabW * 0.24, L.cabTopY - 0.14, -L.cabD * 0.5 - 0.024);
  animGroup.add(rearSpecPlate);
  mountSurfaceDecal('rack_rear_spec_decal', rearSpecPlate, matRearSpec, [0.16, 0.078], {
    face: '-z', surfaceOffset: 0.0035, parent: animGroup
  });

  const whipPts = [
    [L.cabW * 0.39, L.cabBotY + 0.22, -L.cabD * 0.5 - 0.025],
    [L.cabW * 0.36, L.cabBotY + 0.08, -L.cabD * 0.5 - 0.075],
    [0.14, L.footH + 0.04, -L.cabD * 0.5 - 0.045],
    [0.0, L.footH + 0.05, -L.cabD * 0.5 + 0.01]
  ];
  const whipMesh = makeMesh('rack_rear_power_whip', makeTaperedTube(whipPts, 0.015, 12, 8), matCable);
  animGroup.add(whipMesh);

  // 5. Interior 19-inch mounting rails, modular blade servers, UPS block & patch cable loom
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028, L.innerH - 0.02, 0.036, 0.004, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const rail = markNamedPart(makeMesh(`rack_inner_rail_${sgn > 0 ? 'l' : 'r'}`, railGeo, matMetal));
    rail.position.set(sgn * (L.innerW * 0.5 - 0.022), L.cabCenterY, L.cabD * 0.5 - 0.085);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Bottom 4U UPS Battery Block
  const upsH = 0.20;
  const upsY = L.cabBotY + L.wallT + upsH * 0.5 + 0.012;
  const upsGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.05, upsH, L.cavityD * 0.84, 0.008, 2, smoothVal));
  const upsMesh = markNamedPart(makeMesh('rack_ups_unit', upsGeo, matDark));
  upsMesh.position.set(0, upsY, L.cabD * 0.5 - 0.075 - L.cavityD * 0.42);
  animGroup.add(upsMesh);
  upsGeo.dispose();

  const upsLedBar = makeMesh('rack_ups_led_bar', makeRoundedBox(0.14, 0.014, 0.010, 0.003, 1, 2.4), matLedOk, false);
  upsLedBar.position.set(-L.innerW * 0.28, upsY + 0.035, L.cabD * 0.5 - 0.072);
  animGroup.add(upsLedBar);

  // Pull-out KVM Console Drawer (prismatic_slide)
  const drawerKvmPivot = markNamedPart(mountPivotAtLocal('drawer_kvm_pivot', animGroup, [0, L.kvmY, L.cabD * 0.5 - 0.072], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.kvmStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerKvmOffset = makeOffsetGroup(drawerKvmPivot, 'drawer_kvm_offset', { pos: [0, 0, openAmount * L.kvmStroke] });

  const kvmTrayGeo = makeRecessedPanel(L.kvmW, L.kvmH, L.kvmD, 0.022, L.kvmH * 0.62, 0.006, { upAxis: '+y' });
  const kvmTray = markNamedPart(makeMesh('rack_kvm_tray', kvmTrayGeo, matBlade));
  kvmTray.position.set(0, 0, -L.kvmD * 0.5);
  const kvmFront = makeMesh('rack_kvm_bezel', bakeConvexEdgeHighlight(makeRoundedBox(L.kvmW + 0.016, L.kvmH + 0.008, 0.020, 0.005, 1, 2.6)), matMetal);
  kvmFront.position.set(0, 0, 0.004);
  const kvmPull = makeMesh('rack_kvm_handle', makeRoundedBox(0.14, 0.016, 0.022, 0.004, 1, 2.5), matDark);
  kvmPull.position.set(0, 0, 0.020);
  const kvmScreenBase = makeMesh('rack_kvm_screen_panel', makeRoundedBox(L.kvmW * 0.64, 0.012, L.kvmD * 0.44, 0.004, 1, 2.5), matDark);
  kvmScreenBase.position.set(0, L.kvmH * 0.22, -L.kvmD * 0.62);
  const kvmKeyDeck = makeMesh('rack_kvm_keyboard', makeRoundedBox(L.kvmW * 0.72, 0.010, L.kvmD * 0.28, 0.003, 1, 2.5), matDark);
  kvmKeyDeck.position.set(0, L.kvmH * 0.20, -L.kvmD * 0.22);
  drawerKvmOffset.add(kvmTray, kvmFront, kvmPull, kvmScreenBase, kvmKeyDeck);
  kvmTrayGeo.dispose();

  mountSurfaceDecal('rack_kvm_telemetry_decal', kvmScreenBase, matKvmScreen, [L.kvmW * 0.58, L.kvmD * 0.38], {
    face: '+y', surfaceOffset: 0.0035, parent: drawerKvmOffset
  });

  // Modular Blade Server Units (dynamically distributed above & below KVM tray)
  const lowerMinY = upsY + upsH * 0.5 + 0.04;
  const lowerMaxY = L.kvmY - L.kvmH * 0.5 - 0.04;
  const upperMinY = L.kvmY + L.kvmH * 0.5 + 0.04;
  const upperMaxY = L.cabTopY - L.wallT - 0.04;

  const lowerCount = Math.floor(L.bladeUnits * 0.5);
  const upperCount = L.bladeUnits - lowerCount;
  const bladeSlotsY = [];
  for (let i = 0; i < lowerCount; i++) {
    const t = (i + 0.5) / Math.max(1, lowerCount);
    bladeSlotsY.push(lowerMinY + t * (lowerMaxY - lowerMinY));
  }
  for (let i = 0; i < upperCount; i++) {
    const t = (i + 0.5) / Math.max(1, upperCount);
    bladeSlotsY.push(upperMinY + t * (upperMaxY - upperMinY));
  }

  const bladeH = Math.min(0.145, Math.max(0.095, (upperMaxY - upperMinY) / Math.max(2, upperCount) - 0.022));
  const bladeW = L.innerW - 0.056;
  const bladeD = L.cavityD * 0.80;
  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(bladeW, bladeH, bladeD, 0.007, 1, smoothVal));
  const bladeHandleGeo = makeRoundedBox(0.016, bladeH * 0.62, 0.024, 0.004, 1, 2.5);
  const ledPipGeo = makeRoundedBox(0.022, 0.010, 0.008, 0.002, 1, 2.4);
  const bayDividerGeo = makeRoundedBox(0.010, bladeH * 0.72, 0.010, 0.002, 1, 2.4);

  bladeSlotsY.forEach((by, idx) => {
    const bIdx = idx + 1;
    const faceZ = L.cabD * 0.5 - 0.075;
    const bladeMesh = markNamedPart(makeMesh(`rack_blade_unit_${bIdx}`, bladeGeo, matBlade));
    bladeMesh.position.set(0, by, faceZ - bladeD * 0.5);
    animGroup.add(bladeMesh);

    for (const sgn of [-1, 1]) {
      const h = makeMesh(`rack_blade_handle_${bIdx}_${sgn > 0 ? 'l' : 'r'}`, bladeHandleGeo, matMetal);
      h.position.set(sgn * (bladeW * 0.5 - 0.024), by, faceZ + 0.008);
      animGroup.add(h);
    }

    for (const dx of [-0.14, 0.0, 0.14]) {
      const div = makeMesh(`rack_blade_bay_${bIdx}_${dx < 0 ? 'a' : dx > 0 ? 'c' : 'b'}`, bayDividerGeo, matDark);
      div.position.set(dx, by, faceZ + 0.003);
      animGroup.add(div);
    }

    const ledMain = makeMesh(`rack_blade_led_${bIdx}`, ledPipGeo, bIdx % 2 === 0 ? matLed : matLedOk, false);
    ledMain.position.set(-bladeW * 0.5 + 0.068, by + bladeH * 0.22, faceZ + 0.005);
    const ledSub = makeMesh(`rack_blade_led_sub_${bIdx}`, ledPipGeo, matLed, false);
    ledSub.position.set(-bladeW * 0.5 + 0.102, by + bladeH * 0.22, faceZ + 0.005);
    animGroup.add(ledMain, ledSub);
  });
  bladeGeo.dispose();
  bladeHandleGeo.dispose();
  ledPipGeo.dispose();
  bayDividerGeo.dispose();

  // Asymmetric interior vertical patch cable bundle along +X rail
  const loomPts = [
    [L.innerW * 0.5 - 0.044, L.cabBotY + L.wallT + 0.08, L.cabD * 0.5 - 0.11],
    [L.innerW * 0.5 - 0.048, L.cabCenterY, L.cabD * 0.5 - 0.105],
    [L.innerW * 0.5 - 0.044, L.cabTopY - L.wallT - 0.08, L.cabD * 0.5 - 0.11]
  ];
  const cableLoom = markNamedPart(makeMesh('rack_patch_cable_loom', makeTaperedTube(loomPts, 0.016, 12, 8), matCable));
  animGroup.add(cableLoom);

  // 6. Articulated Front Tempered-Glass Door (hinged on -X viewer-left, swings outward with -Y rotation)
  const doorPivotX = -L.cabW * 0.5 + 0.014;
  const doorPivotZ = L.cabD * 0.5 + 0.012;
  const doorFrontPivot = markNamedPart(mountPivotAtLocal('door_front_pivot', animGroup, [doorPivotX, L.cabCenterY, doorPivotZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorFrontOffset = makeOffsetGroup(doorFrontPivot, 'door_front_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.072;
  const railH = 0.086;
  const doorCenterX = L.doorW * 0.5;
  const winW = L.doorW - stileW * 2;
  const winH = L.doorH - railH * 2;

  const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH, L.doorThick, 0.008, 2, smoothVal));
  const doorStileL = markNamedPart(makeMesh('rack_door_stile_l', stileGeo, matChassis));
  doorStileL.position.set(stileW * 0.5, 0, L.doorThick * 0.5);
  const doorStileR = markNamedPart(makeMesh('rack_door_stile_r', stileGeo, matChassis));
  doorStileR.position.set(L.doorW - stileW * 0.5, 0, L.doorThick * 0.5);
  stileGeo.dispose();

  const doorRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(winW + 0.012, railH, L.doorThick, 0.008, 2, smoothVal));
  const doorRailTop = markNamedPart(makeMesh('rack_door_rail_top', doorRailGeo, matChassis));
  doorRailTop.position.set(doorCenterX, L.doorH * 0.5 - railH * 0.5, L.doorThick * 0.5);
  const doorRailBot = markNamedPart(makeMesh('rack_door_rail_bot', doorRailGeo, matChassis));
  doorRailBot.position.set(doorCenterX, -L.doorH * 0.5 + railH * 0.5, L.doorThick * 0.5);
  doorRailGeo.dispose();

  const glassGeo = makeRoundedBox(winW + 0.006, winH + 0.006, 0.008, 0.002, 1, 2.4);
  const doorGlass = markNamedPart(makeMesh('rack_door_glass', glassGeo, matGlass, false));
  doorGlass.position.set(doorCenterX, 0, L.doorThick * 0.5);
  glassGeo.dispose();

  const doorHandle = markNamedPart(makeMesh('rack_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.028, 0.24, 0.026, 0.006, 1, 2.6)), matMetal));
  doorHandle.position.set(L.doorW - stileW * 0.5, 0.04, L.doorThick + 0.016);
  const doorStatusStrip = makeMesh('rack_door_status_led', makeRoundedBox(0.010, 0.14, 0.008, 0.002, 1, 2.4), matLed, false);
  doorStatusStrip.position.set(L.doorW - stileW * 0.5, 0.24, L.doorThick + 0.005);
  doorFrontOffset.add(doorStileL, doorStileR, doorRailTop, doorRailBot, doorGlass, doorHandle, doorStatusStrip);

  // Top door bezel brand badge decal
  mountSurfaceDecal('rack_door_brand_decal', doorRailTop, matBrandBadge, [0.22, 0.052], {
    face: '+z', surfaceOffset: 0.004, parent: doorFrontOffset
  });

  // 3 External barrel hinges bridging door stile and cabinet left rim
  const hingeGeo = makeLatheProfile([[0, -0.026], [0.012, -0.026], [0.012, 0.026], [0, 0.026]], 10);
  for (const [hIdx, hy] of [[-L.doorH * 0.36], [0], [L.doorH * 0.36]].map((v, i) => [i + 1, v[0]])) {
    const knuckle = makeMesh(`rack_door_hinge_${hIdx}`, hingeGeo, matMetal);
    knuckle.position.set(doorPivotX, L.cabCenterY + hy, doorPivotZ);
    animGroup.add(knuckle);
    makeStrutBetween(`rack_hinge_bridge_${hIdx}`, [doorPivotX, L.cabCenterY + hy, doorPivotZ], [doorPivotX + 0.024, L.cabCenterY + hy, doorPivotZ - 0.026], 0.008, matMetal, { parent: animGroup, embed: 0.008 });
  }
  hingeGeo.dispose();

  // 7. Standard Sockets & Analytical Collider
  const topStackY = L.hasTopCoolingUnit ? (L.crownTopY + L.coolingH) : L.crownTopY;
  addSocket('top_stack', animGroup, [0, topStackY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerKvmOffset, [0, L.kvmH * 0.32, -L.kvmD * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.plinthH + 0.14, -L.cabD * 0.5 - 0.02], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_server_cabinet_body',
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