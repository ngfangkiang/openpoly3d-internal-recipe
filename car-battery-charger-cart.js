// Asset: car_battery_charger_cart | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Wheeled automotive 12V/24V battery charger cart with hinged top tool lid, ammeter, boost toggle & booster cables.

export const meta = {
  id: 'car_battery_charger_cart',
  name: 'Car Battery Charger Cart',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_station', 'customizable_colorway'],
  sceneTags: ['garage', 'automotive', 'battery_charger', 'workshop', 'retro_tech', 'industrial', 'cart'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top recessed storage tray inside the hinged lid for spare fuses or handheld testers',
    top_stack: 'Top center of the hinged lid for stacking diagnostic manuals or small tools',
    slot_1: 'Right-flank utility holster hook for hanging jumper clamps or workshop tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'shop_crimson',
      options: ['shop_crimson', 'hazard_amber', 'cobalt_fleet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasCableReelAndClamps: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Shop Crimson 200A Charger',
      values: { colorway: 'shop_crimson', accentColor: '', bodyHeight: 0.72, hasCableReelAndClamps: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Service Unit',
      values: { colorway: 'cobalt_fleet', accentColor: '', bodyHeight: 0.58, hasCableReelAndClamps: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Fleet Boost Rig',
      values: { colorway: 'hazard_amber', accentColor: '', bodyHeight: 0.86, hasCableReelAndClamps: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Bay Active Charge',
      values: { colorway: 'shop_crimson', accentColor: '#00E5FF', bodyHeight: 0.76, hasCableReelAndClamps: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Open Bay Stripped Cart',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', bodyHeight: 0.68, hasCableReelAndClamps: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'car_battery_12v',
    'hydraulic_floor_jack',
    'rolling_tool_cabinet',
    'diagnostic_obd_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['shop_crimson', 'hazard_amber', 'cobalt_fleet'], 'shop_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.58, 0.86, 0.72);
  const hasCableReelAndClamps = options.hasCableReelAndClamps !== undefined ? Boolean(options.hasCableReelAndClamps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasCableReelAndClamps, openAmount, nightMode, scale: scaleVal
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
    shop_crimson: { body: '#C6343E', trim: '#2E343D', chrome: '#C2CCD6', brass: '#D8A24A', lamp: '#FF9E2C', stripe: '#F2C14E' },
    hazard_amber: { body: '#D98C26', trim: '#2A2F38', chrome: '#BDC7D1', brass: '#D4A24C', lamp: '#FF4B3E', stripe: '#252A32' },
    cobalt_fleet: { body: '#2B64B8', trim: '#323A45', chrome: '#C6D0DA', brass: '#D6A650', lamp: '#00E5FF', stripe: '#E8EEF5' }
  };
  const pal = PALETTES[colorway] || PALETTES.shop_crimson;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const rWheel = 0.095 * S;
  const wheelW = 0.046 * S;
  const chassisW = 0.48 * S;
  const chassisD = 0.42 * S;
  const chassisH = 0.048 * S;
  const chassisBotY = rWheel;
  const bodyW = 0.43 * S;
  const bodyD = 0.35 * S;
  const bodyH = bodyHeight * S;
  const bodyBotY = chassisBotY + chassisH - 0.010 * S;
  const bodyTopY = bodyBotY + bodyH;
  const trayW = bodyW * 0.94;
  const trayD = bodyD * 0.92;
  const trayH = 0.072 * S;
  const trayTopY = bodyTopY + trayH - 0.010 * S;
  const lidW = trayW * 1.01;
  const lidD = trayD * 1.01;
  const lidH = 0.034 * S;
  const lidArchH = 0.042 * S;
  const lidHingeY = trayTopY;
  const lidHingeZ = -trayD * 0.5 + 0.008 * S;
  const wheelX = chassisW * 0.5 + wheelW * 0.5 + 0.018 * S;
  const wheelZ = -chassisD * 0.30;
  const frontFootX = chassisW * 0.36;
  const frontFootZ = chassisD * 0.34;
  const ctrlW = bodyW * 0.84;
  const ctrlH = 0.24 * S;
  const ctrlD = 0.056 * S;
  const ctrlRecess = 0.024 * S;
  const ctrlY = bodyTopY - ctrlH * 0.5 - 0.045 * S;
  const ctrlZ = bodyD * 0.5 + 0.012 * S;
  const ctrlRecessZ = ctrlZ + ctrlD * 0.5 - ctrlRecess;
  const rMeter = 0.064 * S;
  const handleSideX = bodyW * 0.5 + 0.032 * S;
  const handleTopY = trayTopY + 0.25 * S;
  const handleBackZ = -bodyD * 0.5 - 0.17 * S;

  const L = strictLayout({
    S, rWheel, wheelW, chassisW, chassisD, chassisH, chassisBotY,
    bodyW, bodyD, bodyH, bodyBotY, bodyTopY,
    trayW, trayD, trayH, trayTopY,
    lidW, lidD, lidH, lidArchH, lidHingeY, lidHingeZ,
    wheelX, wheelZ, frontFootX, frontFootZ,
    ctrlW, ctrlH, ctrlD, ctrlRecess, ctrlY, ctrlZ, ctrlRecessZ, rMeter,
    handleSideX, handleTopY, handleBackZ,
    hasCableReelAndClamps
  });

  const smoothVal = roleProfile.smoothness || 2.4;

  const matBody = makeMat('mat_charger_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.24, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_charger_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.30, hdrMetalness: 0.55,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_charger_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_charger_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_charger_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matTire = makeMat('mat_charger_tire', 'secondary_trim', {
    color: '#22262C', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matCableRed = makeMat('mat_cable_red', 'cloth_accent', {
    color: '#D6323B', roughness: 0.52, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matCableBlk = makeMat('mat_cable_blk', 'secondary_trim', {
    color: '#2B3038', roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_handle_grip', 'secondary_trim', {
    color: '#20242A', roughness: 0.84, metalness: 0.03,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_meter_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLampBoost = makeMat('mat_lamp_boost', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLampReady = makeMat('mat_lamp_ready', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.10,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.15
  });

  const matMeterDecal = makeCanvasDecal('mat_ammeter_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F1DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.82, Math.PI * 1.85);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D6323B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.85, Math.PI * 2.18);
    ctx2d.stroke();

    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.82 + (i / 10) * Math.PI * 1.36;
      const r0 = rad * (i % 2 === 0 ? 0.62 : 0.68);
      const r1 = rad * 0.82;
      ctx2d.strokeStyle = i >= 8 ? '#C6343E' : '#252A32';
      ctx2d.lineWidth = i % 2 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AMPS', cx, cy + 54, w * 0.56);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillStyle = '#C6343E';
    ctx2d.fillText('12V / 24V', cx, cy + 78, w * 0.60);

    const needleA = Math.PI * 1.42;
    ctx2d.strokeStyle = '#D6323B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy + 8);
    ctx2d.lineTo(cx + Math.cos(needleA) * rad * 0.72, cy + Math.sin(needleA) * rad * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#252A32';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + 8, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.35, metalness: 0.05,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.06,
    nightEmissive: '#FFE4A8', nightEmissiveIntensity: 0.85
  });

  const matBrandDecal = makeCanvasDecal('mat_charger_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22272F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.fillRect(0, 0, w, 16);
    ctx2d.fillRect(0, h - 16, w, 16);
    ctx2d.strokeStyle = '#C2CCD6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 22, w - 16, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VOLT-MAX 200A', w * 0.5, h * 0.52, w - 32);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('ENGINE START / FAST CHARGE', w * 0.5, h * 0.75, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.18 });

  const matSpecDecal = makeCanvasDecal('mat_charger_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A24A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION: HIGH CURRENT', w * 0.5, 42, w - 28);
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.font = 'bold 17px sans-serif';
    ctx2d.fillText('INPUT: 240V AC 50/60Hz', w * 0.5, 74, w - 28);
    ctx2d.fillText('OUTPUT: 12V 60A / 24V 200A', w * 0.5, 102, w - 28);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.14 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.shop_crimson;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_charger_body) matByName.mat_charger_body.color.set(p.body);
    if (matByName.mat_charger_trim) matByName.mat_charger_trim.color.set(p.trim);
    if (matByName.mat_charger_chrome) matByName.mat_charger_chrome.color.set(p.chrome);
    if (matByName.mat_charger_brass) matByName.mat_charger_brass.color.set(p.brass);
    if (matByName.mat_lamp_boost) {
      matByName.mat_lamp_boost.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_boost, lHex, 0.22);
      setNightEmissive(matByName.mat_lamp_boost, lHex, 1.45);
    }
    if (matByName.mat_lamp_ready) {
      setDayEmissive(matByName.mat_lamp_ready, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_lamp_ready, '#3FB950', 1.15);
    }
    if (matByName.mat_ammeter_dial) {
      setDayEmissive(matByName.mat_ammeter_dial, '#FFF6E5', 0.06);
      setNightEmissive(matByName.mat_ammeter_dial, '#FFE4A8', 0.85);
    }
  });

  // 1. Base Chassis Platform, Front Rubber Feet & Rear Axle + Wheels
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW, L.chassisH, L.chassisD, 0.012 * S, 2, smoothVal));
  const chassisMesh = markNamedPart(makeMesh('charger_chassis', chassisGeo, matTrim));
  chassisMesh.position.set(0, L.chassisBotY + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.chassisH + 0.010 * S, 0.068 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.chassisW * 0.5 - 0.022 * S), L.chassisBotY + L.chassisH * 0.5, sz * (L.chassisD * 0.5 - 0.022 * S));
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  const footLegH = L.chassisBotY + 0.015 * S;
  const footLegGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.022 * S], [0.024 * S, 0.030 * S], [0.020 * S, footLegH], [0, footLegH]
  ], 14);
  for (const sx of [-1, 1]) {
    const foot = markNamedPart(makeMesh(`front_foot_${sx > 0 ? 'l' : 'r'}`, footLegGeo, matRubber));
    foot.position.set(sx * L.frontFootX, 0, L.frontFootZ);
    animGroup.add(foot);
  }
  footLegGeo.dispose();

  const axleShaft = markNamedPart(makeStrutBetween(
    'rear_axle_shaft',
    [-L.wheelX - 0.01 * S, L.rWheel, L.wheelZ],
    [L.wheelX + 0.01 * S, L.rWheel, L.wheelZ],
    0.015 * S, matChrome, { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  ));
  const axleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.055 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const br = makeMesh(`axle_bracket_${sx > 0 ? 'l' : 'r'}`, axleBracketGeo, matTrim);
    br.position.set(sx * (L.chassisW * 0.40), L.rWheel + 0.014 * S, L.wheelZ);
    animGroup.add(br);
  }
  axleBracketGeo.dispose();

  const halfWW = L.wheelW * 0.5;
  const tireGeo = makeLatheProfile([
    [L.rWheel * 0.54, -halfWW],
    [L.rWheel * 0.88, -halfWW],
    [L.rWheel, -halfWW * 0.72],
    [L.rWheel, halfWW * 0.72],
    [L.rWheel * 0.88, halfWW],
    [L.rWheel * 0.54, halfWW],
    [L.rWheel * 0.54, -halfWW]
  ], 22);
  tireGeo.rotateZ(Math.PI * 0.5);

  const rimGeo = makeLatheProfile([
    [0, -halfWW * 0.84],
    [L.rWheel * 0.57, -halfWW * 0.84],
    [L.rWheel * 0.57, halfWW * 0.84],
    [L.rWheel * 0.24, halfWW * 0.96],
    [0, halfWW * 0.96]
  ], 18);
  rimGeo.rotateZ(Math.PI * 0.5);

  const hubCapGeo = new THREE.CylinderGeometry(L.rWheel * 0.22, L.rWheel * 0.26, L.wheelW + 0.012 * S, 12);
  hubCapGeo.rotateZ(Math.PI * 0.5);

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${side}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    wPivot.add(makeMesh(`wheel_${side}_tire`, tireGeo, matTire));
    wPivot.add(makeMesh(`wheel_${side}_rim`, rimGeo, matChrome));
    wPivot.add(makeMesh(`wheel_${side}_hub`, hubCapGeo, matBrass));
  }
  tireGeo.dispose(); rimGeo.dispose(); hubCapGeo.dispose();

  // 2. Main Upright Steel Cabinet & Top Recessed Storage Bay
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.022 * S, 2, smoothVal, 0.96));
  const bodyMesh = markNamedPart(makeMesh('charger_cabinet_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.016 * S, 0.026 * S, L.bodyD + 0.016 * S, 0.008 * S, 1, 2.8));
  const trimBandBot = makeMesh('cabinet_trim_band_bot', trimBandGeo, matTrim);
  trimBandBot.position.set(0, L.bodyBotY + 0.036 * S, 0);
  animGroup.add(trimBandBot);
  trimBandGeo.dispose();

  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.028 * S, L.trayH * 0.66, 0.008 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('top_storage_tray', trayGeo, matTrim));
  trayMesh.position.set(0, L.bodyTopY + L.trayH * 0.5 - 0.010 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  // Interior accessories inside the top recessed tray (visible when lid opens)
  const trayFloorY = L.trayTopY - L.trayH * 0.66;
  const testerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.075 * S, 0.006 * S, 1, 2.6));
  const testerMesh = makeMesh('tray_multimeter_box', testerGeo, matBody);
  testerMesh.position.set(-0.07 * S, trayFloorY + 0.013 * S, 0.01 * S);
  testerMesh.rotation.y = 0.14;
  animGroup.add(testerMesh);
  testerGeo.dispose();

  const fuseGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.056 * S, 10);
  fuseGeo.rotateZ(Math.PI * 0.5);
  for (let fi = 0; fi < 3; fi++) {
    const fuse = makeMesh(`tray_spare_fuse_${fi + 1}`, fuseGeo, fi === 1 ? matBrass : matChrome);
    fuse.position.set(0.085 * S, trayFloorY + 0.011 * S, (-0.045 + fi * 0.038) * S);
    animGroup.add(fuse);
  }
  fuseGeo.dispose();

  // 3. Hinged Top Domed Storage Lid (`lid_pivot` with Zeroed Rest Pose + Hollow Vault)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.lidW, L.lidW * 0.94, L.lidH, L.lidD, L.lidD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.020 * S
  });
  const lidMesh = markNamedPart(makeMesh('charger_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5 - 0.008 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, L.lidD * 0.72, 0.005 * S, 1, 2.6));
  for (const [ri, rx] of [[1, -L.lidW * 0.24], [2, 0], [3, L.lidW * 0.24]]) {
    const rib = makeMesh(`lid_stiffener_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(rx, L.lidH + L.lidArchH * 0.86, L.lidD * 0.5 - 0.008 * S);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const lidLatch = makeMesh('lid_front_latch', latchGeo, matChrome);
  lidLatch.position.set(0, 0.006 * S, L.lidD + 0.004 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  // 4. Front Recessed Control Panel: Ammeter, Selector Dial, Boost Lever & Status Lamps
  const ctrlGeo = makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.022 * S, L.ctrlRecess, 0.008 * S, { face: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('front_control_panel', ctrlGeo, matTrim));
  ctrlPanel.position.set(0, L.ctrlY, L.ctrlZ);
  animGroup.add(ctrlPanel);
  ctrlGeo.dispose();

  const meterX = -L.ctrlW * 0.21;
  const meterY = L.ctrlY + 0.012 * S;
  const meterBackGeo = new THREE.CylinderGeometry(L.rMeter * 0.90, L.rMeter * 0.90, 0.016 * S, 20);
  meterBackGeo.rotateX(Math.PI * 0.5);
  const meterBacking = markNamedPart(makeMesh('ammeter_backing', meterBackGeo, matTrim));
  meterBacking.position.set(meterX, meterY, L.ctrlRecessZ + 0.008 * S);
  animGroup.add(meterBacking);
  meterBackGeo.dispose();

  const meterBezel = makeMesh('ammeter_bezel', new THREE.TorusGeometry(L.rMeter * 0.94, 0.010 * S, 10, 22), matChrome);
  meterBezel.position.set(meterX, meterY, L.ctrlRecessZ + 0.016 * S);
  animGroup.add(meterBezel);

  mountSurfaceDecal('ammeter_dial_decal', meterBacking, matMeterDecal, [L.rMeter * 1.62, L.rMeter * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const meterGlassGeo = new THREE.CylinderGeometry(L.rMeter * 0.86, L.rMeter * 0.86, 0.004 * S, 20);
  meterGlassGeo.rotateX(Math.PI * 0.5);
  const meterGlass = makeMesh('ammeter_glass', meterGlassGeo, matGlass, false);
  meterGlass.position.set(meterX, meterY, L.ctrlRecessZ + 0.023 * S);
  animGroup.add(meterGlass);
  meterGlassGeo.dispose();

  // Rotary Selector Knob (Right upper side of control panel)
  const knobX = L.ctrlW * 0.22;
  const knobY = L.ctrlY + 0.036 * S;
  const knobGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.032 * S, 0.016 * S], [0.026 * S, 0.030 * S], [0, 0.030 * S]
  ], 16);
  knobGeo.rotateX(Math.PI * 0.5);
  const selectorKnob = markNamedPart(makeMesh('mode_selector_knob', knobGeo, matRubber));
  selectorKnob.position.set(knobX, knobY, L.ctrlRecessZ);
  animGroup.add(selectorKnob);
  knobGeo.dispose();

  const knobBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, 2.6));
  const knobBar = makeMesh('mode_selector_pointer', knobBarGeo, matChrome);
  knobBar.position.set(knobX, knobY, L.ctrlRecessZ + 0.028 * S);
  knobBar.rotation.z = -0.42;
  animGroup.add(knobBar);
  knobBarGeo.dispose();

  // Boost Mode Articulated Toggle Lever (`lever_pivot`)
  const leverX = L.ctrlW * 0.14;
  const leverY = L.ctrlY - 0.056 * S;
  const leverBaseGeo = new THREE.CylinderGeometry(0.016 * S, 0.019 * S, 0.014 * S, 12);
  leverBaseGeo.rotateX(Math.PI * 0.5);
  const leverBase = makeMesh('boost_lever_collar', leverBaseGeo, matChrome);
  leverBase.position.set(leverX, leverY, L.ctrlRecessZ + 0.006 * S);
  animGroup.add(leverBase);
  leverBaseGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX, leverY, L.ctrlRecessZ + 0.012 * S], {
    role: 'toggle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] },
    defaultOpenRatio: openAmount
  }));
  const leverPitch = (openAmount > 0.25 || nightMode) ? -0.45 : 0.45;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [leverPitch, 0, 0] });
  const leverStemGeo = new THREE.CylinderGeometry(0.006 * S, 0.007 * S, 0.044 * S, 10);
  leverStemGeo.rotateX(Math.PI * 0.5);
  const leverStem = makeMesh('boost_lever_stem', leverStemGeo, matChrome);
  leverStem.position.set(0, 0, 0.020 * S);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverTip = makeMesh('boost_lever_tip', new THREE.SphereGeometry(0.012 * S, 10, 8), matCableRed);
  leverTip.position.set(0, 0, 0.044 * S);
  leverOffset.add(leverTip);

  // Twin Jeweled Status Indicator Lamps
  const lampBezelGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.012 * S, 12);
  lampBezelGeo.rotateX(Math.PI * 0.5);
  const lampBulbGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  for (const [lName, lx, lMat] of [['ready', L.ctrlW * 0.28, matLampReady], ['boost', L.ctrlW * 0.35, matLampBoost]]) {
    const lb = makeMesh(`status_lamp_${lName}_bezel`, lampBezelGeo, matChrome);
    lb.position.set(lx, leverY, L.ctrlRecessZ + 0.005 * S);
    animGroup.add(lb);
    const bulb = makeMesh(`status_lamp_${lName}_bulb`, lampBulbGeo, lMat, false);
    bulb.position.set(lx, leverY, L.ctrlRecessZ + 0.013 * S);
    animGroup.add(bulb);
  }
  lampBezelGeo.dispose(); lampBulbGeo.dispose();

  // 5. Front Cooling Louvers, Brand Badge & Output Cable Grommets
  const louverFrameY = L.ctrlY - L.ctrlH * 0.5 - 0.125 * S;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.014 * S, 0.026 * S, 0.004 * S, 1, 2.4));
  for (let li = 0; li < 5; li++) {
    const slat = makeMesh(`front_louver_${li + 1}`, louverGeo, matTrim);
    slat.position.set(0, louverFrameY + (2 - li) * 0.026 * S, L.bodyD * 0.5 + 0.008 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  louverGeo.dispose();

  mountSurfaceDecal('charger_brand_badge', bodyMesh, matBrandDecal, [L.bodyW * 0.68, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -L.bodyH * 0.28],
    surfaceOffset: 0.0048 * S,
    parent: animGroup
  });

  // Positive (+) and Negative (-) heavy output terminals at lower front
  const termY = L.bodyBotY + 0.095 * S;
  const termGeo = new THREE.CylinderGeometry(0.019 * S, 0.022 * S, 0.028 * S, 12);
  termGeo.rotateX(Math.PI * 0.5);
  for (const [tSide, tx, tMat] of [['pos', -L.bodyW * 0.28, matCableRed], ['neg', L.bodyW * 0.28, matCableBlk]]) {
    const boot = makeMesh(`output_terminal_${tSide}`, termGeo, tMat);
    boot.position.set(tx, termY, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(boot);
    const nut = makeMesh(`output_stud_${tSide}`, new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 10).rotateX(Math.PI * 0.5), matBrass);
    nut.position.set(tx, termY, L.bodyD * 0.5 + 0.026 * S);
    animGroup.add(nut);
  }
  termGeo.dispose();

  // 6. Swept Chrome Tubular Push Handle (Rear-Mounted, Clear of Hinged Lid)
  const handleMountY = L.bodyTopY - 0.09 * S;
  const handleMountZ = -L.bodyD * 0.5 + 0.005 * S;
  const handlePts = [
    [-L.handleSideX, handleMountY, handleMountZ],
    [-L.handleSideX, L.trayTopY + 0.06 * S, -L.bodyD * 0.5 - 0.07 * S],
    [-L.handleSideX * 0.94, L.handleTopY, L.handleBackZ],
    [0, L.handleTopY + 0.01 * S, L.handleBackZ - 0.012 * S],
    [L.handleSideX * 0.94, L.handleTopY, L.handleBackZ],
    [L.handleSideX, L.trayTopY + 0.06 * S, -L.bodyD * 0.5 - 0.07 * S],
    [L.handleSideX, handleMountY, handleMountZ]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.015 * S, 28, 10, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('rear_push_handle', handleGeo, matChrome));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripPts = [
    [-L.handleSideX * 0.62, L.handleTopY + 0.006 * S, L.handleBackZ - 0.006 * S],
    [0, L.handleTopY + 0.010 * S, L.handleBackZ - 0.012 * S],
    [L.handleSideX * 0.62, L.handleTopY + 0.006 * S, L.handleBackZ - 0.006 * S]
  ];
  const gripGeo = makeTaperedTube(gripPts, 0.022 * S, 14, 12, { capEnds: true });
  const gripMesh = markNamedPart(makeMesh('push_handle_grip', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.048 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const gusset = makeMesh(`handle_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matTrim);
    gusset.position.set(sx * (L.bodyW * 0.5 + 0.012 * S), handleMountY, handleMountZ + 0.012 * S);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 7. Rear Detail (Back-3/4 Polish): Vent Grille, Spec Decal & AC Cord Cleats
  const rearVentGeo = makeRecessedPanel(L.bodyW * 0.72, 0.17 * S, 0.044 * S, 0.018 * S, 0.018 * S, 0.007 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('rear_cooling_vent', rearVentGeo, matTrim));
  rearVent.position.set(0, L.bodyBotY + L.bodyH * 0.34, -(L.bodyD * 0.5 + 0.008 * S));
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.64, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (let bi = 0; bi < 4; bi++) {
    const bar = makeMesh(`rear_vent_bar_${bi + 1}`, rearBarGeo, matChrome);
    bar.position.set(0, L.bodyBotY + L.bodyH * 0.34 + (1.5 - bi) * 0.032 * S, -(L.bodyD * 0.5 + 0.022 * S));
    animGroup.add(bar);
  }
  rearBarGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', bodyMesh, matSpecDecal, [L.bodyW * 0.62, 0.095 * S], {
    face: '-z',
    offsetUV: [0, L.bodyH * 0.24],
    surfaceOffset: 0.0048 * S,
    parent: animGroup
  });

  // Rear AC power cord cleats & coiled mains cord
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.046 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const cleat = makeMesh(`rear_cord_cleat_${sx > 0 ? 'l' : 'r'}`, cleatGeo, matTrim);
    cleat.position.set(sx * 0.11 * S, L.bodyBotY + L.bodyH * 0.58, -(L.bodyD * 0.5 + 0.016 * S));
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const acCordPts = [];
  for (let i = 0; i <= 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    acCordPts.push([
      Math.cos(a) * 0.125 * S,
      L.bodyBotY + L.bodyH * 0.58 + Math.sin(a) * 0.055 * S,
      -(L.bodyD * 0.5 + 0.028 * S + Math.sin(a * 2) * 0.005 * S)
    ]);
  }
  const acCordGeo = makeTaperedTube(acCordPts, 0.008 * S, 20, 8, { closed: true });
  animGroup.add(makeMesh('rear_ac_cord_coil', acCordGeo, matCableBlk));
  acCordGeo.dispose();

  // 8. Side Flanks: Structure Knob (`hasCableReelAndClamps`) + Asymmetric Fuse Box
  const fuseBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.13 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  const fuseBox = markNamedPart(makeMesh('side_fuse_box', fuseBoxGeo, matTrim));
  fuseBox.position.set(-(L.bodyW * 0.5 + 0.016 * S), L.bodyTopY - 0.16 * S, -0.055 * S);
  animGroup.add(fuseBox);
  fuseBoxGeo.dispose();

  const hookBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.092 * S, 0.006 * S, 1, 2.6));
  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const topHook = makeMesh(`side_hook_top_${side}`, hookBarGeo, matChrome);
    topHook.position.set(sx * (L.bodyW * 0.5 + 0.020 * S), L.bodyBotY + L.bodyH * 0.72, 0.045 * S);
    animGroup.add(topHook);
    const botHook = makeMesh(`side_hook_bot_${side}`, hookBarGeo, matChrome);
    botHook.position.set(sx * (L.bodyW * 0.5 + 0.020 * S), L.bodyBotY + L.bodyH * 0.30, 0.045 * S);
    animGroup.add(botHook);
  }
  hookBarGeo.dispose();

  if (L.hasCableReelAndClamps) {
    const clampJawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.072 * S, 0.012 * S], [0.068 * S, 0.032 * S], [0.018 * S, 0.026 * S], [0, 0.016 * S]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const clampGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.020 * S, 0.024 * S, 0.006 * S, 1, 2.6));

    for (const [side, sx, cMat] of [['pos_l', 1, matCableRed], ['neg_r', -1, matCableBlk]]) {
      const coilX = sx * (L.bodyW * 0.5 + 0.036 * S);
      const coilMidY = L.bodyBotY + L.bodyH * 0.51;
      const coilPts = [];
      for (let i = 0; i <= 20; i++) {
        const a = (i / 20) * Math.PI * 2;
        coilPts.push([
          coilX + sx * Math.sin(a * 2) * 0.006 * S,
          coilMidY + Math.cos(a) * (L.bodyH * 0.22),
          0.045 * S + Math.sin(a) * 0.068 * S
        ]);
      }
      const coilGeo = makeTaperedTube(coilPts, 0.012 * S, 24, 8, { closed: true });
      animGroup.add(markNamedPart(makeMesh(`booster_cable_${side}`, coilGeo, cMat)));
      coilGeo.dispose();

      // Lead from lower front output stud around flank to coiled cable
      const leadPts = [
        [-sx * L.bodyW * 0.28, termY, L.bodyD * 0.5 + 0.020 * S],
        [sx * (L.bodyW * 0.5 + 0.030 * S), termY + 0.02 * S, L.bodyD * 0.42],
        [coilX, L.bodyBotY + L.bodyH * 0.32, 0.075 * S]
      ];
      // Route each lead from its matching front side (+X left = red, -X right = black)
      leadPts[0][0] = sx * L.bodyW * 0.28;
      const leadGeo = makeTaperedTube(leadPts, 0.011 * S, 14, 8, { capEnds: true });
      animGroup.add(makeMesh(`booster_lead_${side}`, leadGeo, cMat));
      leadGeo.dispose();

      // Sculpted Alligator Clamp holstered on the upper side hook
      const clampY = L.bodyBotY + L.bodyH * 0.72 + 0.014 * S;
      const clampX = sx * (L.bodyW * 0.5 + 0.042 * S);
      const jawTop = makeMesh(`alligator_jaw_top_${side}`, clampJawGeo, matBrass);
      jawTop.position.set(clampX, clampY + 0.004 * S, 0.045 * S);
      jawTop.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      jawTop.rotation.z = 0.14;
      animGroup.add(jawTop);

      const jawBot = makeMesh(`alligator_jaw_bot_${side}`, clampJawGeo, matBrass);
      jawBot.position.set(clampX, clampY - 0.006 * S, 0.045 * S);
      jawBot.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      jawBot.rotation.z = -0.18;
      animGroup.add(jawBot);

      const gripA = makeMesh(`alligator_grip_a_${side}`, clampGripGeo, cMat);
      gripA.position.set(clampX, clampY + 0.016 * S, 0.095 * S);
      gripA.rotation.y = Math.PI * 0.5;
      animGroup.add(gripA);

      const gripB = makeMesh(`alligator_grip_b_${side}`, clampGripGeo, cMat);
      gripB.position.set(clampX, clampY - 0.012 * S, 0.095 * S);
      gripB.rotation.y = Math.PI * 0.5;
      animGroup.add(gripB);
    }
    clampJawGeo.dispose(); clampGripGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, trayFloorY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.lidD * 0.5 - 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.bodyW * 0.5 + 0.045 * S), L.bodyBotY + L.bodyH * 0.72, 0.045 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_charger_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([chassisMesh, axleShaft, handleMesh], {
    name: 'col_charger_frame',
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