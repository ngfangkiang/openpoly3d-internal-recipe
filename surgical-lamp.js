// Asset: surgical_lamp | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Mobile Operating Room Surgical Lamp · Articulated Boom & Multi-LED Shadowless Dome
// Rig: hinge_mechanism (boom_yaw_pivot -> arm_pitch_pivot -> lamp_head_pivot + optional satellite_arm_pivot)

export const meta = {
  id: 'surgical_lamp',
  name: 'Surgical Operating Lamp',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['medical_equipment', 'articulated_lamp', 'illuminated_fixture', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'surgical', 'medical', 'lamp', 'operating_room', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Illuminated surgical focal zone beneath the primary shadowless dome',
    vfx_light_cone: 'Optical emission anchor on the underside of the main LED dome for volumetric light beams',
    top_stack: 'Top tray surface on the mobile UPS battery console for small medical instruments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'surgical_mint', 'stealth_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.35,
      max: 1.85,
      step: 0.05
    },
    hasBatteryModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSatelliteHead: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    armAngle: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Single Dome',
      values: { colorway: 'clinical_white', accentColor: '', mastHeight: 1.55, hasBatteryModule: true, hasSatelliteHead: false, armAngle: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Clinic Exam Lamp',
      values: { colorway: 'surgical_mint', accentColor: '', mastHeight: 1.35, hasBatteryModule: false, hasSatelliteHead: false, armAngle: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Dual-Dome OR Suite Lamp',
      values: { colorway: 'clinical_white', accentColor: '', mastHeight: 1.80, hasBatteryModule: true, hasSatelliteHead: true, armAngle: 0.50, nightMode: false }
    },
    night_or_state: {
      label: 'Active Surgery Illumination',
      values: { colorway: 'stealth_titanium', accentColor: '#00E5FF', mastHeight: 1.60, hasBatteryModule: true, hasSatelliteHead: true, armAngle: 0.35, nightMode: true }
    },
    alt_silhouette: {
      label: 'Dual-Arm Pedestal Mint',
      values: { colorway: 'surgical_mint', accentColor: '#FF9E2C', mastHeight: 1.50, hasBatteryModule: false, hasSatelliteHead: true, armAngle: 0.75, nightMode: false }
    }
  },
  relatedAssets: [
    'operating_table',
    'iv_drip_stand',
    'vital_signs_monitor',
    'medical_instrument_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'surgical_mint', 'stealth_titanium'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.35, 1.85, 1.55);
  const hasBatteryModule = options.hasBatteryModule !== undefined ? Boolean(options.hasBatteryModule) : true;
  const hasSatelliteHead = options.hasSatelliteHead !== undefined ? Boolean(options.hasSatelliteHead) : false;
  const armAngle = clamp(options.armAngle, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasBatteryModule, hasSatelliteHead, armAngle, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    clinical_white:   { shell: '#EDF2F7', trim: '#2E7D9B', steel: '#C2CDD8', dark: '#39424E', rubber: '#262B33', led: '#F4FBFF', status: '#00E5FF' },
    surgical_mint:    { shell: '#D9EFE9', trim: '#2A7A68', steel: '#BCC9D4', dark: '#354247', rubber: '#252C2E', led: '#F2FFF9', status: '#3FB950' },
    stealth_titanium: { shell: '#5A6472', trim: '#2F6FD6', steel: '#A9B6C4', dark: '#2A303A', rubber: '#1F2329', led: '#E8F7FF', status: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const statusHex = resolveHex(accentColor, pal.status);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const rWheel = 0.036;
  const rBaseSpan = 0.34;
  const hubY0 = 0.068;
  const hubH = 0.095;
  const mastMidY = mastHeight * 0.56;
  const mastTopY = mastHeight;
  const boomLen = 0.42;
  const springArmLen = 0.46;
  const rDome = 0.265;
  const rSatDome = 0.19;
  const L = strictLayout({
    S, rWheel, rBaseSpan, hubY0, hubH, mastMidY, mastTopY,
    boomLen, springArmLen, rDome, rSatDome,
    hasBatteryModule, hasSatelliteHead
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matShell = makeMat('mat_lamp_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.28
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.06, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lamp_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.36, depthWrite: false
  });
  const matLed = makeMat('mat_lamp_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.04,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_lamp_status', 'emissive_core', {
    color: statusHex, roughness: 0.16, metalness: 0.08,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.26,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const sHex = rHex(applied.accentColor, p.status);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_lamp_shell) matByName.mat_lamp_shell.color.set(p.shell);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_led) {
      matByName.mat_lamp_led.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_led, lHex, 0.32);
      setNightEmissive(matByName.mat_lamp_led, lHex, 1.85);
    }
    if (matByName.mat_lamp_status) {
      matByName.mat_lamp_status.color.set(sHex);
      setDayEmissive(matByName.mat_lamp_status, sHex, 0.26);
      setNightEmissive(matByName.mat_lamp_status, sHex, 1.45);
    }
  });

  // 1. Weighted 5-Star Clinical Caster Base
  const baseHubGeo = makeLatheProfile([
    [0, L.hubY0], [0.105, L.hubY0], [0.112, L.hubY0 + 0.025], [0.095, L.hubY0 + L.hubH - 0.015],
    [0.068, L.hubY0 + L.hubH], [0, L.hubY0 + L.hubH]
  ], 16);
  const baseHub = markNamedPart(makeMesh('lamp_base_hub', baseHubGeo, matShell));
  animGroup.add(baseHub);
  baseHubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubY0 + L.hubH - 0.006], [0.072, L.hubY0 + L.hubH - 0.006],
    [0.072, L.hubY0 + L.hubH + 0.026], [0.052, L.hubY0 + L.hubH + 0.036], [0, L.hubY0 + L.hubH + 0.036]
  ], 14);
  const hubCollar = makeMesh('lamp_base_collar', hubCollarGeo, matDark);
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const casterWheelGeo = makeLatheProfile([
    [0, -0.014], [L.rWheel * 0.85, -0.014], [L.rWheel, -0.008],
    [L.rWheel, 0.008], [L.rWheel * 0.85, 0.014], [0, 0.014]
  ], 14);
  casterWheelGeo.rotateZ(Math.PI * 0.5);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.056, 0.046, 0.008, 1, 2.5));
  const casterPedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.010, 0.036, 0.004, 1, 2.6));
  const legBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.044, L.rBaseSpan - 0.05, 0.012, 2, smoothVal, 0.88));

  for (let i = 0; i < 5; i++) {
    const ang = (i * Math.PI * 2) / 5 + Math.PI * 0.1;
    const ca = Math.sin(ang);
    const sa = Math.cos(ang);
    const legMid = L.rBaseSpan * 0.52;
    const leg = makeMesh(`lamp_base_leg_${i + 1}`, legBarGeo, matShell);
    leg.position.set(ca * legMid, L.hubY0 + 0.032, sa * legMid);
    leg.rotation.y = ang;
    animGroup.add(leg);

    const tipX = ca * L.rBaseSpan;
    const tipZ = sa * L.rBaseSpan;
    const fork = makeMesh(`lamp_caster_fork_${i + 1}`, casterForkGeo, matDark);
    fork.position.set(tipX, L.rWheel + 0.038, tipZ);
    fork.rotation.y = ang;
    animGroup.add(fork);

    const wheel = makeMesh(`lamp_caster_wheel_${i + 1}`, casterWheelGeo, matRubber);
    wheel.position.set(tipX, L.rWheel, tipZ);
    wheel.rotation.y = ang;
    animGroup.add(wheel);

    const pedal = makeMesh(`lamp_caster_brake_${i + 1}`, casterPedalGeo, matTrim);
    pedal.position.set(tipX + ca * 0.024, L.rWheel + 0.044, tipZ + sa * 0.024);
    pedal.rotation.y = ang;
    pedal.rotation.x = 0.25;
    animGroup.add(pedal);
  }
  casterWheelGeo.dispose(); casterForkGeo.dispose(); casterPedalGeo.dispose(); legBarGeo.dispose();

  // 2. Vertical Telescoping Column & Rear Push Handle
  const lowerMastGeo = makeLatheProfile([
    [0, L.hubY0 + L.hubH + 0.02], [0.044, L.hubY0 + L.hubH + 0.02],
    [0.042, L.mastMidY], [0, L.mastMidY]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('lamp_mast_lower', lowerMastGeo, matShell));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, L.mastMidY - 0.025], [0.052, L.mastMidY - 0.025], [0.054, L.mastMidY + 0.015],
    [0.048, L.mastMidY + 0.045], [0.034, L.mastMidY + 0.055], [0, L.mastMidY + 0.055]
  ], 14);
  const lockCollar = makeMesh('lamp_mast_collar', lockCollarGeo, matDark);
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, L.mastMidY + 0.03], [0.031, L.mastMidY + 0.03],
    [0.029, L.mastTopY], [0, L.mastTopY]
  ], 14);
  const upperMast = markNamedPart(makeMesh('lamp_mast_upper', upperMastGeo, matSteel));
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const handleY = Math.min(L.mastMidY + 0.14, 1.04);
  const pushHandleGeo = makeTaperedTube([
    [-0.085, handleY - 0.02, -0.02],
    [-0.095, handleY, -0.115],
    [-0.055, handleY + 0.01, -0.145],
    [0.055, handleY + 0.01, -0.145],
    [0.095, handleY, -0.115],
    [0.085, handleY - 0.02, -0.02]
  ], 0.014, { tubularSeg: 18, radialSeg: 8, capEnds: true });
  const pushHandle = markNamedPart(makeMesh('lamp_push_handle', pushHandleGeo, matRubber));
  animGroup.add(pushHandle);
  pushHandleGeo.dispose();

  const handleClamp = makeMesh('lamp_handle_clamp', bakeConvexEdgeHighlight(makeRoundedBox(0.18, 0.045, 0.075, 0.012, 2, 2.5)), matDark);
  handleClamp.position.set(0, handleY - 0.018, -0.015);
  animGroup.add(handleClamp);

  // 3. Optional Mobile UPS Battery & Telemetry Console
  if (L.hasBatteryModule) {
    const batW = 0.25;
    const batH = 0.44;
    const batD = 0.21;
    const batY = L.hubY0 + L.hubH + 0.04 + batH * 0.5;
    const batShell = markNamedPart(makeMesh('lamp_battery_module', makeRoundedBox(batW, batH, batD, 0.024, 2, smoothVal), matShell));
    batShell.position.set(0, batY, 0.015);
    animGroup.add(batShell);

    const batTrimBand = makeMesh('lamp_battery_trim', bakeConvexEdgeHighlight(makeRoundedBox(batW + 0.012, 0.036, batD + 0.012, 0.010, 2, 2.5)), matTrim);
    batTrimBand.position.set(0, batY + batH * 0.36, 0.015);
    animGroup.add(batTrimBand);

    const panelBay = makeMesh('lamp_control_bay', makeRecessedPanel(0.19, 0.16, 0.032, 0.018, 0.016, 0.005, { upAxis: '+z' }), matDark);
    panelBay.position.set(0, batY + 0.055, 0.015 + batD * 0.5 + 0.008);
    animGroup.add(panelBay);

    const matTelemetryDecal = makeCanvasDecal('mat_lamp_telemetry_ui', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B1622';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E3A52';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('160,000 LUX', 24, 54, w - 48);
      ctx2d.fillStyle = '#9FE8FF';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('4300K · CRI 98 · UPS 99%', 24, 88, w - 48);
      for (let b = 0; b < 8; b++) {
        ctx2d.fillStyle = b < 6 ? '#00E5FF' : '#1E3A52';
        ctx2d.fillRect(24 + b * 24, 108, 18, 22);
      }
    }, {
      width: 256, height: 160, transparent: false, roughness: 0.16, metalness: 0.08,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.40,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.40,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
    });
    mountSurfaceDecal('lamp_telemetry_screen', panelBay, matTelemetryDecal, [0.145, 0.095], {
      face: '+z', insideRecess: true, recessDepth: 0.012, surfaceOffset: 0.004, parent: animGroup
    });

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.020, 0.014, 0.004, 1, 2.5));
    for (let bi = 0; bi < 3; bi++) {
      const btn = makeMesh(`lamp_ctrl_btn_${bi + 1}`, btnGeo, bi === 0 ? matStatus : matSteel);
      btn.position.set(-0.048 + bi * 0.048, batY - 0.068, 0.015 + batD * 0.5 + 0.008);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    const statusBar = makeMesh('lamp_battery_status_led', makeRoundedBox(0.14, 0.012, 0.014, 0.004, 1, 2.6), matStatus, false);
    statusBar.position.set(0, batY - 0.125, 0.015 + batD * 0.5 + 0.006);
    animGroup.add(statusBar);

    // Rear service louver & compliance label for BACK 3/4 view
    const rearVent = makeMesh('lamp_rear_service_vent', makeRecessedPanel(0.17, 0.14, 0.026, 0.016, 0.014, 0.004, { upAxis: '-z' }), matDark);
    rearVent.position.set(0, batY - 0.06, 0.015 - batD * 0.5 - 0.005);
    animGroup.add(rearVent);

    const matSpecDecal = makeCanvasDecal('mat_lamp_spec_plate', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#334155';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#0F172A';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('OR-LED 700 · CLASS I', 16, 40, w - 32);
      ctx2d.font = '18px sans-serif';
      ctx2d.fillText('24V DC · IP54 STERILE', 16, 70, w - 32);
    }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });
    mountSurfaceDecal('lamp_rear_spec_plate', batShell, matSpecDecal, [0.16, 0.06], {
      face: '-z', offsetUV: [0, 0.09], surfaceOffset: 0.0045, parent: animGroup
    });

    const cordLoopGeo = makeTaperedTube([
      [-0.04, batY - 0.16, -0.095], [-0.075, batY - 0.19, -0.118],
      [0.0, batY - 0.215, -0.125], [0.075, batY - 0.19, -0.118], [0.04, batY - 0.16, -0.095]
    ], 0.009, { tubularSeg: 14, radialSeg: 7, capEnds: true });
    const cordLoop = makeMesh('lamp_rear_power_cord', cordLoopGeo, matRubber);
    animGroup.add(cordLoop);
    cordLoopGeo.dispose();
  }

  // Helper to construct a multi-LED shadowless surgical dome assembly
  const buildSurgicalDome = (prefix, hostNode, rHead, podCount, matBody, matAccent) => {
    const domeH = rHead * 0.34;
    const domeGeo = makeLatheProfile([
      [0, domeH], [rHead * 0.42, domeH], [rHead * 0.78, domeH * 0.78],
      [rHead * 0.98, domeH * 0.28], [rHead, 0.012], [rHead * 0.94, 0],
      [rHead * 0.86, 0.008], [rHead * 0.82, 0.028], [0, 0.028]
    ], 20);
    const domeMesh = markNamedPart(makeMesh(`${prefix}_dome_shell`, domeGeo, matBody));
    hostNode.add(domeMesh);
    domeGeo.dispose();

    const crownCapGeo = makeLatheProfile([
      [0, domeH - 0.005], [rHead * 0.36, domeH - 0.005], [rHead * 0.32, domeH + 0.028], [0, domeH + 0.028]
    ], 16);
    const crownCap = makeMesh(`${prefix}_crown_hub`, crownCapGeo, matAccent);
    hostNode.add(crownCap);
    crownCapGeo.dispose();

    const ventRingGeo = makeTaperedTube(
      Array.from({ length: 16 }, (_, k) => {
        const a = (k / 16) * Math.PI * 2;
        return [Math.cos(a) * rHead * 0.56, domeH * 0.88, Math.sin(a) * rHead * 0.56];
      }),
      0.010, { closed: true, tubularSeg: 24, radialSeg: 7 }
    );
    const ventRing = makeMesh(`${prefix}_cooling_ring`, ventRingGeo, matDark);
    hostNode.add(ventRing);
    ventRingGeo.dispose();

    const rimRingPts = Array.from({ length: 20 }, (_, k) => {
      const a = (k / 20) * Math.PI * 2;
      return [Math.cos(a) * (rHead + 0.032), 0.022, Math.sin(a) * (rHead + 0.032)];
    });
    const grabRailGeo = makeTaperedTube(rimRingPts, 0.009, { closed: true, tubularSeg: 28, radialSeg: 7 });
    const grabRail = makeMesh(`${prefix}_sterile_rail`, grabRailGeo, matSteel);
    hostNode.add(grabRail);
    grabRailGeo.dispose();

    for (let si = 0; si < 4; si++) {
      const a = (si * Math.PI) / 2 + Math.PI * 0.25;
      makeStrutBetween(
        `${prefix}_rail_standoff_${si + 1}`,
        [Math.cos(a) * (rHead - 0.01), 0.026, Math.sin(a) * (rHead - 0.01)],
        [Math.cos(a) * (rHead + 0.032), 0.022, Math.sin(a) * (rHead + 0.032)],
        0.007, matDark, { parent: hostNode, embed: 0.008 }
      );
    }

    const rPod = rHead * 0.21;
    const podBezelGeo = makeLatheProfile([
      [0, 0.006], [rPod, 0.006], [rPod * 1.06, 0.026], [0, 0.026]
    ], 12);
    const podLedGeo = makeLatheProfile([
      [0, 0.002], [rPod * 0.78, 0.002], [rPod * 0.82, 0.012], [0, 0.012]
    ], 12);
    const podGlassGeo = makeLatheProfile([
      [0, -0.004], [rPod * 0.88, 0.0], [rPod * 0.94, 0.008], [0, 0.008]
    ], 12);

    const ringR = rHead * 0.56;
    for (let pi = 0; pi < podCount; pi++) {
      const a = (pi * Math.PI * 2) / podCount;
      const px = Math.cos(a) * ringR;
      const pz = Math.sin(a) * ringR;
      const bezel = makeMesh(`${prefix}_led_bezel_${pi + 1}`, podBezelGeo, matDark);
      bezel.position.set(px, 0.004, pz);
      const ledDisc = makeMesh(`${prefix}_led_core_${pi + 1}`, podLedGeo, matLed, false);
      ledDisc.position.set(px, 0.002, pz);
      const lens = makeMesh(`${prefix}_led_lens_${pi + 1}`, podGlassGeo, matGlass, false);
      lens.position.set(px, 0.0, pz);
      hostNode.add(bezel, ledDisc, lens);
    }
    podBezelGeo.dispose(); podLedGeo.dispose(); podGlassGeo.dispose();

    const handleGeo = makeLatheProfile([
      [0, -0.115], [0.014, -0.112], [0.018, -0.085], [0.015, -0.045],
      [0.026, -0.012], [0.036, 0.028], [0, 0.028]
    ], 12);
    const sterileHandle = markNamedPart(makeMesh(`${prefix}_sterile_handle`, handleGeo, matAccent));
    hostNode.add(sterileHandle);
    handleGeo.dispose();

    const handleGlowGeo = makeLatheProfile([
      [0, -0.016], [0.032, -0.016], [0.034, -0.004], [0, -0.004]
    ], 12);
    const handleGlow = makeMesh(`${prefix}_focus_ring`, handleGlowGeo, matStatus, false);
    hostNode.add(handleGlow);
    handleGlowGeo.dispose();

    // Cardanic C-yoke sweeping from dome crown around -Z to gimbal knuckle
    const yokeGeo = makeTaperedTube([
      [0, domeH + 0.02, 0],
      [0, domeH + 0.085, -rHead * 0.35],
      [0, domeH + 0.06, -rHead * 0.96],
      [0, domeH * 0.35, -rHead * 1.15]
    ], [0.018, 0.016, 0.016, 0.020], { tubularSeg: 16, radialSeg: 8, capEnds: true });
    const yoke = makeMesh(`${prefix}_cardanic_yoke`, yokeGeo, matSteel);
    hostNode.add(yoke);
    yokeGeo.dispose();

    return domeMesh;
  };

  // 4. Articulated Boom & Spring-Arm Kinematic Chain
  const boomYawPivot = markNamedPart(mountPivotAtLocal('boom_yaw_pivot', animGroup, [0, L.mastTopY, 0], {
    role: 'boom_swivel', kind: 'rigid_pivot', order: 'YXZ', axes: ['y'], limitsDeg: { y: [-180, 180] }
  }));

  const turretGeo = makeLatheProfile([
    [0, -0.03], [0.046, -0.03], [0.052, 0.02], [0.048, 0.085], [0.036, 0.105], [0, 0.105]
  ], 14);
  const turretCap = makeMesh('lamp_boom_turret', turretGeo, matShell);
  boomYawPivot.add(turretCap);
  turretGeo.dispose();

  const mainBoom = makeMesh('lamp_boom_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.054, L.boomLen, 0.014, 2, smoothVal)), matShell);
  mainBoom.position.set(0, 0.048, L.boomLen * 0.5);
  boomYawPivot.add(mainBoom);

  const boomKnuckle = makeMesh('lamp_boom_knuckle', makeLatheProfile([[0, -0.038], [0.036, -0.038], [0.036, 0.038], [0, 0.038]], 12), matDark);
  boomKnuckle.rotation.z = Math.PI * 0.5;
  boomKnuckle.position.set(0, 0.048, L.boomLen);
  boomYawPivot.add(boomKnuckle);

  const armPitchPivot = markNamedPart(mountPivotAtLocal('arm_pitch_pivot', boomYawPivot, [0, 0.048, L.boomLen], {
    role: 'spring_arm', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-45, 35] }, defaultOpenRatio: armAngle
  }));
  const pitchRad = -0.22 + armAngle * 0.52;
  const armPitchOffset = makeOffsetGroup(armPitchPivot, 'arm_pitch_offset', { rot: [pitchRad, 0, 0] });

  const springHousing = markNamedPart(makeMesh('lamp_spring_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.050, 0.058, L.springArmLen, 0.014, 2, smoothVal)), matShell));
  springHousing.position.set(0, 0.012, L.springArmLen * 0.5);
  armPitchOffset.add(springHousing);

  makeStrutBetween('lamp_spring_tension_rod', [0, -0.024, 0.02], [0, -0.024, L.springArmLen - 0.02], 0.010, matSteel, { parent: armPitchOffset, embed: 0.012 });

  const armTipKnuckle = makeMesh('lamp_arm_tip_knuckle', makeRoundedBox(0.062, 0.068, 0.068, 0.014, 2, 2.5), matDark);
  armTipKnuckle.position.set(0, 0, L.springArmLen);
  armPitchOffset.add(armTipKnuckle);

  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', armPitchOffset, [0, -0.02, L.springArmLen], {
    role: 'lamp_gimbal', kind: 'rigid_pivot', order: 'YXZ', axes: ['x', 'y'],
    limitsDeg: { x: [-55, 55], y: [-120, 120] }
  }));
  const headCounterTilt = 0.28 - armAngle * 0.34;
  const headOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [headCounterTilt, 0, 0] });

  const domeMount = makeOffsetGroup(headOffset, 'lamp_dome_mount', { pos: [0, -L.rDome * 0.12, L.rDome * 1.15] });
  buildSurgicalDome('main', domeMount, L.rDome, 6, matShell, matTrim);

  // 5. Optional Satellite Secondary Surgical Dome
  if (L.hasSatelliteHead) {
    const satCollar = makeMesh('lamp_sat_collar', makeLatheProfile([[0, -0.032], [0.048, -0.032], [0.048, 0.032], [0, 0.032]], 14), matDark);
    satCollar.position.set(0, L.mastTopY - 0.14, 0);
    animGroup.add(satCollar);

    const satPivot = markNamedPart(mountPivotAtLocal('satellite_arm_pivot', animGroup, [0, L.mastTopY - 0.14, 0], {
      role: 'satellite_boom', kind: 'rigid_pivot', order: 'YXZ', axes: ['y', 'x'],
      limitsDeg: { y: [-120, 120], x: [-35, 35] }
    }));
    const satOffset = makeOffsetGroup(satPivot, 'satellite_arm_offset', { rot: [-0.14 + armAngle * 0.25, 0.78, 0] });

    const satArmLen = 0.44;
    const satBoom = makeMesh('lamp_sat_boom', bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.040, satArmLen, 0.010, 2, smoothVal)), matSteel);
    satBoom.position.set(0, 0.015, satArmLen * 0.5);
    satOffset.add(satBoom);

    const satJoint = makeMesh('lamp_sat_joint', makeRoundedBox(0.052, 0.054, 0.054, 0.012, 2, 2.5), matDark);
    satJoint.position.set(0, 0.015, satArmLen);
    satOffset.add(satJoint);

    const satDomeHost = makeOffsetGroup(satOffset, 'satellite_dome_offset', {
      rot: [0.36 - armAngle * 0.20, -0.22, 0],
      pos: [0, -0.02, satArmLen + L.rSatDome * 1.14]
    });
    buildSurgicalDome('sat', satDomeHost, L.rSatDome, 5, matShell, matTrim);
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, 0.78, 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_light_cone', domeMount, [0, -0.02, 0], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.hasBatteryModule ? L.hubY0 + L.hubH + 0.48 : L.hubY0 + L.hubH + 0.04, 0.015], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseHub, lowerMast, upperMast], {
    name: 'col_lamp_stand', type: 'capsule', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(domeMount, {
    name: 'col_lamp_head', type: 'box', parentNode: domeMount, layer: 'prop'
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