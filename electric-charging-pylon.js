// Asset: electric_charging_pylon | Pack: green_energy | OpenPoly3D V1.0 Recipe
// EV fast-charging pylon with rotary inductive cooling crown, recessed 512px telemetry screen,
// draped charging cable assembly, rear radiator/conduits, and optional solar canopy wing.

export const meta = {
  id: 'electric_charging_pylon',
  name: 'Electric Charging Pylon',
  pack: 'green_energy',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'ev_charging_station', 'customizable_colorway'],
  sceneTags: ['ev', 'charger', 'pylon', 'electric', 'green_energy', 'machinery', 'scifi', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear-left high-voltage underground conduit flange for power bus piping',
    port_b: 'Rear-right high-voltage underground conduit flange for power bus piping',
    vfx_status: 'Top crown energy status emitter anchor for charging VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_white',
      options: ['eco_white', 'volt_slate', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pylonHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.20,
      min: 1.70,
      max: 2.80,
      step: 0.10
    },
    hasCanopyWing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDualCable: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Eco Fast-Charge Pylon',
      values: { colorway: 'eco_white', accentColor: '', pylonHeight: 2.20, hasCanopyWing: true, hasDualCable: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Curbside Charger',
      values: { colorway: 'volt_slate', accentColor: '', pylonHeight: 1.70, hasCanopyWing: false, hasDualCable: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Dual-Bay Supercharger',
      values: { colorway: 'solar_amber', accentColor: '', pylonHeight: 2.80, hasCanopyWing: true, hasDualCable: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Grid Pylon',
      values: { colorway: 'volt_slate', accentColor: '#00E5FF', pylonHeight: 2.30, hasCanopyWing: true, hasDualCable: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Dual-Cable Tower',
      values: { colorway: 'eco_white', accentColor: '#3FB950', pylonHeight: 2.00, hasCanopyWing: false, hasDualCable: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'solar_battery_bank',
    'wind_micro_turbine',
    'smart_grid_transformer',
    'ev_parking_wheel_stop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_white', 'volt_slate', 'solar_amber'], 'eco_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pylonHeight = clamp(options.pylonHeight, 1.70, 2.80, 2.20);
  const hasCanopyWing = options.hasCanopyWing !== undefined ? Boolean(options.hasCanopyWing) : true;
  const hasDualCable = Boolean(options.hasDualCable);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pylonHeight, hasCanopyWing, hasDualCable, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    eco_white:   { body: '#E8EFF5', chassis: '#363E4A', metal: '#B8C4D0', base: '#6D7580', glow: '#3FB950', stopBtn: '#D93848' },
    volt_slate:  { body: '#3F4A59', chassis: '#252B34', metal: '#A6B5C6', base: '#555D68', glow: '#00E5FF', stopBtn: '#E04850' },
    solar_amber: { body: '#F0ECE1', chassis: '#3C3A36', metal: '#D4A24C', base: '#69665F', glow: '#FF9E2C', stopBtn: '#D93848' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = pylonHeight * S;
  const baseW = 0.88 * S;
  const baseH = 0.14 * S;
  const baseD = 0.74 * S;
  const stepW = 0.68 * S;
  const stepH = 0.08 * S;
  const stepD = 0.54 * S;
  const plinthTopY = baseH + stepH - 0.012 * S;
  const towerW = 0.54 * S;
  const towerD = 0.36 * S;
  const towerTaper = 0.92;
  const towerBaseY = plinthTopY - 0.015 * S;
  const towerH = Math.max(1.10 * S, totalH - plinthTopY - 0.28 * S);
  const towerCenterY = towerBaseY + towerH * 0.5;
  const towerTopY = towerBaseY + towerH;
  const crownY = towerTopY + 0.075 * S;
  const rRotor = 0.21 * S;
  const rCore = 0.068 * S;
  const rCable = 0.018 * S;
  const canopyY = crownY + 0.24 * S;

  const L = strictLayout({
    S, totalH, baseW, baseH, baseD, stepW, stepH, stepD, plinthTopY,
    towerW, towerD, towerTaper, towerBaseY, towerH, towerCenterY, towerTopY,
    crownY, rRotor, rCore, rCable, canopyY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBase = makeMat('mat_pylon_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matRubber = makeMat('mat_pylon_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matBody = makeMat('mat_pylon_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matChassis = makeMat('mat_pylon_chassis', 'metal_hardware', {
    color: pal.chassis, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84
  });
  const matMetal = makeMat('mat_pylon_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_pylon_rotor', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matSolar = makeMat('mat_pylon_solar', 'secondary_trim', {
    color: '#1C2E45', roughness: 0.20, metalness: 0.35, microKind: 'panel_lines'
  });
  const matStopBtn = makeMat('mat_pylon_stop', 'cloth_accent', {
    color: pal.stopBtn, roughness: 0.36, metalness: 0.08
  });
  const matGlass = makeMat('mat_pylon_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.28, depthWrite: false
  });
  const matGlow = makeMat('mat_pylon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_pylon_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = '#8FA6C0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EV FAST CHARGE', w * 0.5, 68, w - 64);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.fillText('84%', w * 0.5, 182, w - 64);

    const barX = 48;
    const barY = 220;
    const barW = w - 96;
    const barH = 44;
    ctx2d.strokeStyle = '#4B617A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(barX, barY, barW, barH);
    const segCount = 6;
    const segGap = 8;
    const segW = (barW - 16 - segGap * (segCount - 1)) / segCount;
    for (let i = 0; i < segCount; i++) {
      ctx2d.fillStyle = i < 5 ? glowHex : '#1E2D40';
      ctx2d.fillRect(barX + 8 + i * (segW + segGap), barY + 8, segW, barH - 16);
    }

    ctx2d.fillStyle = '#E8F2FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('240 kW · 800V', w * 0.5, 336, w - 64);

    ctx2d.fillStyle = '#6D86A4';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TAP RFID TO START', w * 0.5, 412, w - 64);

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, 434);
    ctx2d.lineTo(w * 0.44, 466);
    ctx2d.lineTo(w * 0.50, 466);
    ctx2d.lineTo(w * 0.47, 492);
    ctx2d.lineTo(w * 0.57, 456);
    ctx2d.lineTo(w * 0.51, 456);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 384, height: 512, transparent: false, roughness: 0.16, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_pylon_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E2229';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 18 - 22, 22);
      ctx2d.lineTo(x - 22, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2229';
    ctx2d.fillRect(10, 28, w - 20, h - 38);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, 64, w - 32);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('800V DC · 300A MAX', w * 0.5, 96, w - 32);
  }, { width: 256, height: 128, transparent: false, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pylon_body) matByName.mat_pylon_body.color.set(p.body);
    if (matByName.mat_pylon_chassis) matByName.mat_pylon_chassis.color.set(p.chassis);
    if (matByName.mat_pylon_metal) matByName.mat_pylon_metal.color.set(p.metal);
    if (matByName.mat_pylon_rotor) matByName.mat_pylon_rotor.color.set(p.metal);
    if (matByName.mat_pylon_base) matByName.mat_pylon_base.color.set(p.base);
    if (matByName.mat_pylon_stop) matByName.mat_pylon_stop.color.set(p.stopBtn);
    if (matByName.mat_pylon_glow) {
      matByName.mat_pylon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pylon_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_pylon_glow, gHex, 1.50);
    }
    if (matByName.mat_pylon_screen) {
      setDayEmissive(matByName.mat_pylon_screen, gHex, 0.35);
      setNightEmissive(matByName.mat_pylon_screen, gHex, 1.15);
    }
  });

  // 1. Concrete Foundation Plinth, Stepped Pedestal, Anchor Bolts & Bumper Guards
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.026 * S, 2, L.smoothness);
  const baseMesh = markNamedPart(makeMesh('pylon_concrete_base', baseGeo, matBase));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.018 * S, 2, L.smoothness));
  const stepMesh = markNamedPart(makeMesh('pylon_pedestal_step', stepGeo, matChassis));
  stepMesh.position.set(0, L.baseH + L.stepH * 0.5 - 0.012 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const boltGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.018 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pylon_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.41), L.baseH - 0.008 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  for (const sz of [-1, 1]) {
    const zBar = sz * (L.baseD * 0.34);
    const bumperGeo = makeTaperedTube([
      [-L.stepW * 0.38, L.baseH - 0.02 * S, zBar],
      [-L.stepW * 0.38, L.baseH + 0.08 * S, zBar],
      [-L.stepW * 0.32, L.baseH + 0.11 * S, zBar],
      [L.stepW * 0.32, L.baseH + 0.11 * S, zBar],
      [L.stepW * 0.38, L.baseH + 0.08 * S, zBar],
      [L.stepW * 0.38, L.baseH - 0.02 * S, zBar]
    ], 0.016 * S, 18, 8);
    animGroup.add(makeMesh(`pylon_bumper_guard_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber));
    bumperGeo.dispose();
  }

  // 2. Main Sculpted Pylon Tower & Side Spine Channels
  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.044 * S, 2, 2.35, L.towerTaper));
  const towerMesh = markNamedPart(makeMesh('pylon_main_tower', towerGeo, matBody));
  towerMesh.position.set(0, L.towerCenterY, 0);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const evalTowerHalfX = (u) => L.towerW * 0.5 * (1 - (1 - L.towerTaper) * u);
  const evalTowerHalfZ = (u) => L.towerD * 0.5 * (1 - (1 - L.towerTaper) * u);

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.towerH * 0.90, 0.12 * S, 0.012 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const spine = makeMesh(`pylon_side_spine_${sx > 0 ? 'l' : 'r'}`, spineGeo, matChassis);
    spine.position.set(sx * (evalTowerHalfX(0.5) - 0.006 * S), L.towerCenterY, 0);
    animGroup.add(spine);
  }
  spineGeo.dispose();

  // 3. Front Telemetry Screen Bay (+Z), RFID Reader & E-Stop Button
  const screenU = 0.64;
  const screenY = L.towerBaseY + L.towerH * screenU;
  const zFrontScreen = evalTowerHalfZ(screenU);

  const screenBezelGeo = makeRecessedPanel(0.36 * S, 0.46 * S, 0.056 * S, 0.032 * S, 0.026 * S, 0.009 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('pylon_screen_bezel', screenBezelGeo, matChassis));
  screenBezel.position.set(0, screenY, zFrontScreen + 0.012 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const screenBackGeo = makeRoundedBox(0.29 * S, 0.39 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const screenBacking = makeMesh('pylon_screen_backing', screenBackGeo, matChassis);
  screenBacking.position.set(0, screenY, zFrontScreen + 0.018 * S);
  animGroup.add(screenBacking);
  screenBackGeo.dispose();

  mountSurfaceDecal('pylon_screen_decal', screenBacking, matScreenDecal, [0.275 * S, 0.375 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(0.292 * S, 0.392 * S, 0.006 * S, 0.003 * S, 1, 2.6);
  const screenGlass = makeMesh('pylon_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, screenY, zFrontScreen + 0.036 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const rfidU = 0.29;
  const rfidY = L.towerBaseY + L.towerH * rfidU;
  const zFrontRfid = evalTowerHalfZ(rfidU);

  const rfidPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.034 * S, 0.010 * S, 1, 2.5));
  const rfidPad = markNamedPart(makeMesh('pylon_rfid_reader', rfidPadGeo, matChassis));
  rfidPad.position.set(-0.045 * S, rfidY, zFrontRfid + 0.006 * S);
  animGroup.add(rfidPad);
  rfidPadGeo.dispose();

  const rfidRingGeo = new THREE.TorusGeometry(0.038 * S, 0.007 * S, 8, 18);
  const rfidRing = makeMesh('pylon_rfid_glow_ring', rfidRingGeo, matGlow, false);
  rfidRing.position.set(-0.045 * S, rfidY, zFrontRfid + 0.025 * S);
  animGroup.add(rfidRing);
  rfidRingGeo.dispose();

  const eStopCollarGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.016 * S], [0.028 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  eStopCollarGeo.rotateX(Math.PI * 0.5);
  const eStopCollar = makeMesh('pylon_estop_collar', eStopCollarGeo, matMetal);
  eStopCollar.position.set(0.135 * S, rfidY, zFrontRfid - 0.002 * S);
  animGroup.add(eStopCollar);
  eStopCollarGeo.dispose();

  const eStopCapGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.018 * S], [0.020 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  eStopCapGeo.rotateX(Math.PI * 0.5);
  const eStopCap = makeMesh('pylon_estop_button', eStopCapGeo, matStopBtn);
  eStopCap.position.set(0.135 * S, rfidY, zFrontRfid + 0.016 * S);
  animGroup.add(eStopCap);
  eStopCapGeo.dispose();

  // Front Accent LED Status Strips (Localized <= 10% Emissive)
  const stripGeo = makeRoundedBox(0.016 * S, L.towerH * 0.62, 0.014 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`pylon_front_led_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
    strip.position.set(sx * (evalTowerHalfX(0.55) - 0.036 * S), L.towerBaseY + L.towerH * 0.55, evalTowerHalfZ(0.55) + 0.006 * S);
    animGroup.add(strip);
  }
  stripGeo.dispose();

  // 4. Rear Heat-Sink Radiator, Hazard Placard & Underground Conduit Ports (-Z)
  const rearVentU = 0.60;
  const rearVentY = L.towerBaseY + L.towerH * rearVentU;
  const zRearVent = -evalTowerHalfZ(rearVentU);

  const rearBayGeo = makeRecessedPanel(0.36 * S, 0.52 * S, 0.050 * S, 0.030 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('pylon_rear_radiator_bay', rearBayGeo, matChassis));
  rearBay.position.set(0, rearVentY, zRearVent - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(0.28 * S, 0.022 * S, 0.034 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`pylon_radiator_fin_${i + 1}`, louverGeo, matMetal);
    fin.position.set(0, rearVentY - 0.16 * S + i * 0.08 * S, zRearVent - 0.022 * S);
    fin.rotation.x = 0.22;
    animGroup.add(fin);
  }
  louverGeo.dispose();

  const rearPlacardU = 0.27;
  const rearPlacardGeo = makeRoundedBox(0.24 * S, 0.12 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const rearPlacard = makeMesh('pylon_rear_placard', rearPlacardGeo, matChassis);
  rearPlacard.position.set(0, L.towerBaseY + L.towerH * rearPlacardU, -evalTowerHalfZ(rearPlacardU) - 0.005 * S);
  animGroup.add(rearPlacard);
  rearPlacardGeo.dispose();

  mountSurfaceDecal('pylon_hazard_decal', rearPlacard, matHazardDecal, [0.22 * S, 0.105 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S], [0.048 * S, 0.026 * S], [0.048 * S, 0.11 * S], [0, 0.11 * S]
  ], 14);
  flangeGeo.rotateX(-Math.PI * 0.5);
  const portY = L.plinthTopY + 0.12 * S;
  const portZ = -evalTowerHalfZ(0.08) + 0.015 * S;
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const port = markNamedPart(makeMesh(`pylon_conduit_port_${sideTag}`, flangeGeo, matChassis));
    port.position.set(sx * 0.15 * S, portY, portZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // 5. Charging Cable & EV Plug Holster Assembly (-X Always; +X When hasDualCable)
  const buildCableSide = (sgn, sideTag) => {
    const sideX = sgn * (evalTowerHalfX(0.46) + 0.028 * S);
    const holsterY = L.towerBaseY + L.towerH * 0.46;

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.22 * S, 0.13 * S, 0.018 * S, 2, 2.4));
    const holster = markNamedPart(makeMesh(`pylon_holster_${sideTag}`, holsterGeo, matChassis));
    holster.position.set(sideX, holsterY, 0.02 * S);
    animGroup.add(holster);
    holsterGeo.dispose();

    const bootGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.036 * S, 0.035 * S], [0.024 * S, 0.075 * S], [0, 0.075 * S]
    ], 10);
    bootGeo.rotateZ(-sgn * Math.PI * 0.5);
    const bootY = L.towerBaseY + L.towerH * 0.72;
    const boot = makeMesh(`pylon_cable_boot_${sideTag}`, bootGeo, matRubber);
    boot.position.set(sgn * (evalTowerHalfX(0.72) - 0.01 * S), bootY, -0.02 * S);
    animGroup.add(boot);
    bootGeo.dispose();

    const plugGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.16 * S, 0.068 * S, 0.014 * S, 2, 2.35));
    const plugGrip = markNamedPart(makeMesh(`pylon_ev_plug_${sideTag}`, plugGripGeo, matBody));
    plugGrip.position.set(sideX + sgn * 0.042 * S, holsterY - 0.01 * S, 0.03 * S);
    plugGrip.rotation.z = sgn * 0.22;
    animGroup.add(plugGrip);
    plugGripGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.028 * S, 0.075 * S], [0.022 * S, 0.095 * S], [0, 0.095 * S]
    ], 10);
    nozzleGeo.rotateZ(sgn * Math.PI * 0.5);
    const nozzle = makeMesh(`pylon_plug_nozzle_${sideTag}`, nozzleGeo, matMetal);
    nozzle.position.set(sideX + sgn * 0.032 * S, holsterY + 0.045 * S, 0.03 * S);
    animGroup.add(nozzle);
    nozzleGeo.dispose();

    const plugRingGeo = new THREE.TorusGeometry(0.022 * S, 0.005 * S, 8, 14);
    plugRingGeo.rotateY(Math.PI * 0.5);
    const plugRing = makeMesh(`pylon_plug_led_${sideTag}`, plugRingGeo, matGlow, false);
    plugRing.position.set(sideX + sgn * 0.068 * S, holsterY + 0.035 * S, 0.03 * S);
    animGroup.add(plugRing);
    plugRingGeo.dispose();

    const loopLowY = Math.max(L.baseH + 0.14 * S, L.towerBaseY + L.towerH * 0.16);
    const cablePts = [
      [sgn * (evalTowerHalfX(0.72) + 0.045 * S), bootY, -0.02 * S],
      [sideX + sgn * 0.11 * S, bootY - 0.18 * S, -0.05 * S],
      [sideX + sgn * 0.15 * S, loopLowY + 0.12 * S, -0.04 * S],
      [sideX + sgn * 0.13 * S, loopLowY, 0.01 * S],
      [sideX + sgn * 0.09 * S, loopLowY + 0.10 * S, 0.05 * S],
      [sideX + sgn * 0.055 * S, holsterY - 0.075 * S, 0.035 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 26, 8);
    animGroup.add(markNamedPart(makeMesh(`pylon_charging_cable_${sideTag}`, cableGeo, matRubber)));
    cableGeo.dispose();
  };

  buildCableSide(-1, 'r');

  if (hasDualCable) {
    buildCableSide(1, 'l');
  } else {
    const railX = evalTowerHalfX(0.48) - 0.005 * S;
    const railGeo = makeTaperedTube([
      [railX - 0.02 * S, L.towerBaseY + L.towerH * 0.34, 0.02 * S],
      [railX + 0.065 * S, L.towerBaseY + L.towerH * 0.34, 0.02 * S],
      [railX + 0.075 * S, L.towerBaseY + L.towerH * 0.48, 0.02 * S],
      [railX + 0.065 * S, L.towerBaseY + L.towerH * 0.62, 0.02 * S],
      [railX - 0.02 * S, L.towerBaseY + L.towerH * 0.62, 0.02 * S]
    ], 0.014 * S, 18, 8);
    animGroup.add(markNamedPart(makeMesh('pylon_side_grab_rail', railGeo, matMetal)));
    railGeo.dispose();

    const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.16 * S, 0.10 * S, 0.008 * S, 1, 2.5));
    const badge = makeMesh('pylon_side_status_pod', badgeGeo, matChassis);
    badge.position.set(evalTowerHalfX(0.22) + 0.006 * S, L.towerBaseY + L.towerH * 0.22, 0.02 * S);
    animGroup.add(badge);
    badgeGeo.dispose();
  }

  // 6. Top Inductive Cooling Crown: core_pivot + Concentric Rotary rotor_pivot
  const collarGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.22 * S, 0.035 * S], [0.16 * S, 0.075 * S], [0.16 * S, 0.095 * S], [0, 0.095 * S]
  ], 18);
  const collar = markNamedPart(makeMesh('pylon_crown_collar', collarGeo, matChassis));
  collar.position.set(0, L.towerTopY - 0.02 * S, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownY + 0.048 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  coreGeo.scale(0.85, 1.35, 0.85);
  corePivot.add(markNamedPart(makeMesh('pylon_energy_core', coreGeo, matGlow, false)));
  coreGeo.dispose();

  const shroudGeo = makeLatheProfile([
    [0, -0.055 * S], [0.11 * S, -0.055 * S], [0.115 * S, 0.045 * S], [0.08 * S, 0.085 * S], [0, 0.085 * S]
  ], 16);
  corePivot.add(makeMesh('pylon_core_shroud_glass', shroudGeo, matGlass, false));
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.crownY + 0.048 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorRingGeo = new THREE.TorusGeometry(L.rRotor, 0.022 * S, 10, 24);
  rotorRingGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('pylon_inductive_ring', rotorRingGeo, matRotor)));
  rotorRingGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`pylon_rotor_fin_${b + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(ang) * (L.rRotor - 0.045 * S), 0, Math.sin(ang) * (L.rRotor - 0.045 * S));
    blade.rotation.y = -ang;
    blade.rotation.x = 0.28;
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // 7. Optional Cantilevered Solar Canopy Wing (Clear of 360-deg Rotor Sweep)
  if (hasCanopyWing) {
    const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.92 * S, 0.064 * S, 0.78 * S, 0.018 * S, 2, 2.4));
    const deck = markNamedPart(makeMesh('pylon_solar_canopy', deckGeo, matBody));
    deck.position.set(0, L.canopyY, 0.04 * S);
    deck.rotation.x = 0.08;
    animGroup.add(deck);
    deckGeo.dispose();

    const cellGeo = makeRoundedBox(0.24 * S, 0.012 * S, 0.58 * S, 0.004 * S, 1, 2.6);
    for (let c = -1; c <= 1; c++) {
      const cell = makeMesh(`pylon_solar_cell_${c + 2}`, cellGeo, matSolar);
      cell.position.set(c * 0.27 * S, L.canopyY + 0.034 * S, 0.04 * S);
      cell.rotation.x = 0.08;
      animGroup.add(cell);
    }
    cellGeo.dispose();

    const downlightGeo = makeRoundedBox(0.46 * S, 0.016 * S, 0.048 * S, 0.005 * S, 1, 2.5);
    const downlight = makeMesh('pylon_canopy_downlight', downlightGeo, matGlow, false);
    downlight.position.set(0, L.canopyY - 0.032 * S, 0.22 * S);
    downlight.rotation.x = 0.08;
    animGroup.add(downlight);
    downlightGeo.dispose();

    // Twin rear support struts strictly outside rRotor (radial dist ~0.31*S > 0.21*S)
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const pBot = [sx * 0.22 * S, L.towerTopY - 0.14 * S, -evalTowerHalfZ(0.88) + 0.01 * S];
      const pMid = [sx * 0.24 * S, L.towerTopY + 0.04 * S, -0.24 * S];
      const pTop = [sx * 0.26 * S, L.canopyY - 0.01 * S, -0.20 * S];
      makeStrutBetween(`pylon_canopy_strut_lower_${tag}`, pBot, pMid, 0.022 * S, matChassis, { embed: 0.02 * S, parent: animGroup });
      makeStrutBetween(`pylon_canopy_strut_upper_${tag}`, pMid, pTop, 0.020 * S, matMetal, { embed: 0.02 * S, parent: animGroup });
    }
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('port_a', animGroup, [-0.15 * S, portY, portZ - 0.11 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.15 * S, portY, portZ - 0.11 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_status', animGroup, [0, L.crownY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_pylon_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}