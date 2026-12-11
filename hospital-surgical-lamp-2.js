// Asset: hospital_surgical_lamp | Pack: hospital_clinic | OpenPoly3D V1.0 Recipe
// Mobile Operating-Theater Surgical LED Lamp with Articulated Counterbalanced Boom & Optional Satellite Head

export const meta = {
  id: 'hospital_surgical_lamp',
  name: 'Hospital Surgical Lamp',
  pack: 'hospital_clinic',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_arm', 'medical_lighting', 'customizable_colorway'],
  sceneTags: ['hospital', 'clinic', 'medical', 'surgical', 'lamp', 'operating_room', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    monitor_slot: 'Mid-mast clinical accessory rail for attaching compact monitors or surgical timers',
    custom_beam_origin: 'Underside center of the primary surgical LED dome for light cone or status VFX',
    top_stack: 'Top ledge of the battery plinth for small clinical supply trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sterile_white',
      options: ['sterile_white', 'surgical_teal', 'titanium_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.62,
      min: 1.40,
      max: 1.85,
      step: 0.05
    },
    hasAuxHead: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    boomTilt: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Operating Theater Dual Lamp',
      values: { colorway: 'sterile_white', accentColor: '', mastHeight: 1.62, hasAuxHead: true, boomTilt: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Exam Lamp',
      values: { colorway: 'surgical_teal', accentColor: '', mastHeight: 1.40, hasAuxHead: false, boomTilt: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Surgical Tower',
      values: { colorway: 'titanium_pro', accentColor: '', mastHeight: 1.85, hasAuxHead: true, boomTilt: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Active Surgery Illumination',
      values: { colorway: 'sterile_white', accentColor: '#00E5FF', mastHeight: 1.65, hasAuxHead: true, boomTilt: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Single-Head High Boom',
      values: { colorway: 'surgical_teal', accentColor: '#3FB950', mastHeight: 1.75, hasAuxHead: false, boomTilt: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hospital_operating_table',
    'hospital_vital_monitor_cart',
    'hospital_iv_drip_stand',
    'hospital_instrument_trolley'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sterile_white', 'surgical_teal', 'titanium_pro'], 'sterile_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.40, 1.85, 1.62);
  const hasAuxHead = options.hasAuxHead !== undefined ? Boolean(options.hasAuxHead) : true;
  const boomTilt = clamp(options.boomTilt, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, mastHeight, hasAuxHead, boomTilt, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const PALETTES = {
    sterile_white: { shell: '#EEF3F7', trim: '#2A8F9D', steel: '#C2CDD8', dark: '#3A434E', rubber: '#262B32', status: '#00E5FF', led: '#F4FCFF' },
    surgical_teal: { shell: '#D9ECEE', trim: '#1F6F7A', steel: '#B8C6D2', dark: '#323E48', rubber: '#23282E', status: '#3FB950', led: '#F2FBFF' },
    titanium_pro:  { shell: '#8C97A4', trim: '#2F6FD6', steel: '#CFD8E2', dark: '#2A3038', rubber: '#1F2329', status: '#FF9E2C', led: '#FFF9EE' }
  };
  const pal = PALETTES[colorway] || PALETTES.sterile_white;
  const statusHex = resolveHex(accentColor, pal.status);

  const rCaster = 0.042 * S;
  const hubY = rCaster * 2 + 0.028 * S;
  const baseSpread = 0.34 * S;
  const plinthH = 0.24 * S;
  const plinthTopY = hubY + 0.055 * S + plinthH;
  const mastTopY = mastHeight * S;
  const consoleY = Math.min(plinthTopY + 0.62 * S, mastTopY - 0.34 * S);
  const handleY = consoleY - 0.19 * S;
  const rMastLow = 0.044 * S;
  const rMastUp = 0.032 * S;
  const boomLen = 0.68 * S;
  const rDome = 0.27 * S;
  const domeH = 0.092 * S;
  const rAux = 0.155 * S;
  const auxH = 0.068 * S;

  const L = strictLayout({
    S, rCaster, hubY, baseSpread, plinthH, plinthTopY, mastTopY, consoleY, handleY,
    rMastLow, rMastUp, boomLen, rDome, domeH, rAux, auxH, hasAuxHead, boomTilt
  });

  const matShell = makeMat('mat_lamp_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.38, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.46, metalness: 0.06
  });
  const matSteel = makeMat('mat_lamp_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_lamp_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_lamp_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLens = makeMat('mat_lamp_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_lamp_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.05,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.65,
    nightUseAccent: false
  });
  const matStatus = makeMat('mat_lamp_status', 'emissive_core', {
    color: statusHex, roughness: 0.14, metalness: 0.10,
    emissive: statusHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: statusHex, dayEmissiveIntensity: 0.24,
    nightEmissive: statusHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matConsoleDecal = makeCanvasDecal('mat_lamp_console_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A8F9D';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('160,000 LUX', 28, 76, w - 56);

    ctx2d.fillStyle = '#CFE8F3';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('4300K  |  CRI 97  |  ENDO', 28, 120, w - 56);

    for (let i = 0; i < 8; i++) {
      ctx2d.fillStyle = i < 6 ? '#00E5FF' : '#263848';
      ctx2d.fillRect(28 + i * 56, 148, 44, 34);
    }

    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('BATTERY 98%  •  AC READY', 28, 224, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.08, transparent: false,
    dayEmissive: '#35A8C8', dayEmissiveIntensity: 0.16,
    nightEmissive: '#58D8F5', nightEmissiveIntensity: 0.85
  });

  const matRearPlateDecal = makeCanvasDecal('mat_lamp_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B333D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B6';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8F0F6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('OR-LED 700 SERIES', 22, 54, w - 44);
    ctx2d.fillStyle = '#A8BACB';
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('CLASS I MEDICAL • 24V DC', 22, 92, w - 44);
    ctx2d.fillText('IP54 SEALED OPTICAL HEAD', 22, 124, w - 44);
  }, { width: 384, height: 160, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sterile_white;
    const sHex = rHex(applied.accentColor, p.status);
    if (matByName.mat_lamp_shell) matByName.mat_lamp_shell.color.set(p.shell);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_steel) matByName.mat_lamp_steel.color.set(p.steel);
    if (matByName.mat_lamp_dark) matByName.mat_lamp_dark.color.set(p.dark);
    if (matByName.mat_lamp_rubber) matByName.mat_lamp_rubber.color.set(p.rubber);
    if (matByName.mat_lamp_led) {
      matByName.mat_lamp_led.color.set(p.led);
      setDayEmissive(matByName.mat_lamp_led, p.led, 0.22);
      setNightEmissive(matByName.mat_lamp_led, p.led, 1.65);
    }
    if (matByName.mat_lamp_status) {
      matByName.mat_lamp_status.color.set(sHex);
      setDayEmissive(matByName.mat_lamp_status, sHex, 0.24);
      setNightEmissive(matByName.mat_lamp_status, sHex, 1.45);
    }
    if (matByName.mat_lamp_console_ui) {
      setDayEmissive(matByName.mat_lamp_console_ui, '#35A8C8', 0.16);
      setNightEmissive(matByName.mat_lamp_console_ui, '#58D8F5', 0.85);
    }
  });

  // 1. Five-Star Mobile Clinical Base & Locking Casters
  const hubGeo = makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.118 * S, 0.018 * S],
    [0.112 * S, 0.056 * S],
    [0.092 * S, 0.072 * S],
    [0, 0.072 * S]
  ], 16);
  const baseHub = markNamedPart(makeMesh('lamp_base_hub', hubGeo, matDark));
  baseHub.position.set(0, L.hubY - 0.015 * S, 0);
  animGroup.add(baseHub);
  hubGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCaster * 0.86, -0.022 * S],
    [L.rCaster, -0.014 * S],
    [L.rCaster, 0.014 * S],
    [L.rCaster * 0.86, 0.022 * S],
    [0, 0.022 * S]
  ], 14);
  wheelGeo.rotateZ(Math.PI * 0.5);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.056 * S, 0.010 * S, 1, smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, 0.068 * S, 0.012 * S, 1, smooth));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.014 * S, 0.046 * S, 0.004 * S, 1, 2.6));

  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + Math.PI * 0.1;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const tipX = sx * L.baseSpread;
    const tipZ = sz * L.baseSpread;
    const legStartY = L.hubY + 0.024 * S;
    const legEndY = L.rCaster * 2 + 0.012 * S;

    makeStrutBetween(
      `lamp_base_leg_${i + 1}`,
      [sx * 0.07 * S, legStartY, sz * 0.07 * S],
      [tipX, legEndY, tipZ],
      [0.028 * S, 0.021 * S],
      matShell,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 10 }
    );

    const endCap = makeMesh(`lamp_leg_cap_${i + 1}`, capGeo, matTrim);
    endCap.position.set(tipX, legEndY + 0.004 * S, tipZ);
    endCap.rotation.y = ang;
    animGroup.add(endCap);

    const yoke = makeMesh(`lamp_caster_yoke_${i + 1}`, yokeGeo, matDark);
    yoke.position.set(tipX, L.rCaster + 0.026 * S, tipZ);
    yoke.rotation.y = ang;
    animGroup.add(yoke);

    const wheel = makeMesh(`lamp_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.position.set(tipX, L.rCaster, tipZ);
    wheel.rotation.y = ang;
    animGroup.add(wheel);

    if (sz > 0.2) {
      const brake = makeMesh(`lamp_caster_brake_${i + 1}`, brakeGeo, matTrim);
      brake.position.set(tipX + sx * 0.036 * S, L.rCaster + 0.022 * S, tipZ + sz * 0.036 * S);
      brake.rotation.set(0.28, ang, 0);
      animGroup.add(brake);
    }
  }
  wheelGeo.dispose(); yokeGeo.dispose(); capGeo.dispose(); brakeGeo.dispose();

  // Weighted Battery Plinth & Rear Cooling/Cord Detail
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [0.142 * S, 0],
    [0.148 * S, 0.024 * S],
    [0.132 * S, L.plinthH - 0.028 * S],
    [0.106 * S, L.plinthH],
    [0, L.plinthH]
  ], 18);
  const batteryPlinth = markNamedPart(makeMesh('lamp_battery_plinth', plinthGeo, matShell));
  batteryPlinth.position.set(0, L.hubY + 0.048 * S, 0);
  animGroup.add(batteryPlinth);
  plinthGeo.dispose();

  const plinthRingGeo = makeLatheProfile([
    [0.134 * S, 0],
    [0.144 * S, 0.012 * S],
    [0.134 * S, 0.028 * S],
    [0.122 * S, 0.028 * S],
    [0.122 * S, 0]
  ], 18);
  const plinthRing = makeMesh('lamp_plinth_trim_ring', plinthRingGeo, matTrim);
  plinthRing.position.set(0, L.hubY + 0.072 * S, 0);
  animGroup.add(plinthRing);
  plinthRingGeo.dispose();

  const rearVent = makeMesh(
    'lamp_plinth_rear_vent',
    makeRecessedPanel(0.11 * S, 0.12 * S, 0.028 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' }),
    matDark
  );
  rearVent.position.set(0, L.hubY + 0.165 * S, -0.136 * S);
  animGroup.add(rearVent);

  const cordGeo = makeTaperedTube([
    [0.03 * S, L.hubY + 0.10 * S, -0.13 * S],
    [0.05 * S, L.hubY + 0.07 * S, -0.175 * S],
    [0.01 * S, L.hubY + 0.045 * S, -0.19 * S],
    [-0.04 * S, L.hubY + 0.065 * S, -0.165 * S],
    [-0.03 * S, L.hubY + 0.095 * S, -0.13 * S]
  ], 0.009 * S, 14, 8);
  const powerCord = makeMesh('lamp_rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 2. Vertical Telescoping Mast, Push Handle & Digital Control Console
  const mastLowerH = (L.mastTopY - L.plinthTopY) * 0.56;
  const mastUpperH = (L.mastTopY - L.plinthTopY) * 0.50;
  const mastMidY = L.plinthTopY + mastLowerH;

  const lowerMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastLow * 1.15, 0],
    [L.rMastLow, 0.04 * S],
    [L.rMastLow, mastLowerH],
    [0, mastLowerH]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('lamp_mast_lower', lowerMastGeo, matShell));
  lowerMast.position.set(0, L.plinthTopY - 0.015 * S, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rMastLow * 1.24, 0],
    [L.rMastLow * 1.28, 0.025 * S],
    [L.rMastLow * 1.16, 0.068 * S],
    [0, 0.068 * S]
  ], 14);
  const mastCollar = makeMesh('lamp_mast_collar', collarGeo, matDark);
  mastCollar.position.set(0, mastMidY - 0.025 * S, 0);
  animGroup.add(mastCollar);
  collarGeo.dispose();

  const lockKnob = makeMesh('lamp_mast_lock_knob', makeRoundedBox(0.038 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, smooth), matTrim);
  lockKnob.position.set(L.rMastLow * 1.38, mastMidY + 0.008 * S, 0);
  animGroup.add(lockKnob);

  const upperMastGeo = makeLatheProfile([
    [0, 0],
    [L.rMastUp, 0],
    [L.rMastUp, mastUpperH],
    [0, mastUpperH]
  ], 14);
  const upperMast = markNamedPart(makeMesh('lamp_mast_upper', upperMastGeo, matSteel));
  upperMast.position.set(0, mastMidY - 0.03 * S, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  // Ergonomic Curved Push Handle (Front-Side Grip)
  const handleTubeGeo = makeTaperedTube([
    [-0.12 * S, L.handleY, 0.01 * S],
    [-0.145 * S, L.handleY + 0.015 * S, 0.105 * S],
    [-0.08 * S, L.handleY + 0.022 * S, 0.148 * S],
    [0.08 * S, L.handleY + 0.022 * S, 0.148 * S],
    [0.145 * S, L.handleY + 0.015 * S, 0.105 * S],
    [0.12 * S, L.handleY, 0.01 * S]
  ], 0.013 * S, 18, 8);
  const pushHandle = markNamedPart(makeMesh('lamp_push_handle', handleTubeGeo, matTrim));
  animGroup.add(pushHandle);
  handleTubeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.25 * S, 0.034 * S, 0.056 * S, 0.009 * S, 1, smooth));
  const handleClamp = makeMesh('lamp_handle_clamp', clampGeo, matDark);
  handleClamp.position.set(0, L.handleY, 0.008 * S);
  animGroup.add(handleClamp);
  clampGeo.dispose();

  // Mid-Mast Digital Control Console (Front Telemetry + Rear Service Plate)
  const consoleW = 0.21 * S;
  const consoleH = 0.155 * S;
  const consoleD = 0.125 * S;
  const consoleBody = markNamedPart(makeMesh(
    'lamp_control_console',
    makeRecessedPanel(consoleW, consoleH, consoleD, 0.022 * S, 0.014 * S, 0.010 * S, { upAxis: '+z' }),
    matShell
  ));
  consoleBody.position.set(0, L.consoleY, 0.028 * S);
  animGroup.add(consoleBody);

  mountSurfaceDecal('lamp_console_screen_decal', consoleBody, matConsoleDecal, [consoleW - 0.052 * S, consoleH - 0.058 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  for (const [bIdx, bx] of [[-1, -0.048 * S], [0, 0], [1, 0.048 * S]]) {
    const btn = makeMesh(`lamp_console_btn_${bIdx + 2}`, btnGeo, bIdx === 0 ? matStatus : matTrim, false);
    btn.position.set(bx, L.consoleY - consoleH * 0.36, 0.028 * S + consoleD * 0.5 - 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const rearServiceBox = makeMesh(
    'lamp_console_rear_bay',
    bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.115 * S, 0.024 * S, 0.007 * S, 1, smooth)),
    matDark
  );
  rearServiceBox.position.set(0, L.consoleY, 0.028 * S - consoleD * 0.5 - 0.008 * S);
  animGroup.add(rearServiceBox);

  mountSurfaceDecal('lamp_rear_spec_decal', rearServiceBox, matRearPlateDecal, [0.135 * S, 0.068 * S], {
    face: '-z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 3. Articulated Counterbalanced Boom Arm & Primary Surgical LED Head
  const armYawPivot = markNamedPart(mountPivotAtLocal('arm_yaw_pivot', animGroup, [0, L.mastTopY, 0], {
    role: 'boom_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-170, 170] }
  }));

  const turretGeo = makeLatheProfile([
    [0, -0.03 * S],
    [0.048 * S, -0.03 * S],
    [0.054 * S, 0.01 * S],
    [0.052 * S, 0.072 * S],
    [0.038 * S, 0.095 * S],
    [0, 0.095 * S]
  ], 14);
  const turretCap = markNamedPart(makeMesh('lamp_mast_turret', turretGeo, matDark));
  armYawPivot.add(turretCap);
  turretGeo.dispose();

  const armBoomPivot = markNamedPart(mountPivotAtLocal('arm_boom_pivot', armYawPivot, [0, 0.042 * S, 0.046 * S], {
    role: 'boom_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 32] },
    defaultOpenRatio: boomTilt
  }));
  const boomPreviewRad = -0.26 + boomTilt * 0.44;
  const armBoomOffset = makeOffsetGroup(armBoomPivot, 'arm_boom_offset', { rot: [boomPreviewRad, 0, 0] });

  const boomKnuckle = makeMesh('lamp_boom_knuckle', makeRoundedBox(0.082 * S, 0.074 * S, 0.082 * S, 0.018 * S, 2, smooth), matDark);
  armBoomOffset.add(boomKnuckle);

  const boomBody = markNamedPart(makeMesh(
    'lamp_boom_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.068 * S, L.boomLen, 0.018 * S, 2, smooth)),
    matShell
  ));
  boomBody.position.set(0, 0.008 * S, L.boomLen * 0.5);
  armBoomOffset.add(boomBody);

  makeStrutBetween(
    'lamp_boom_tension_rod',
    [0, -0.028 * S, 0.02 * S],
    [0, -0.026 * S, L.boomLen - 0.02 * S],
    0.011 * S,
    matSteel,
    { parent: armBoomOffset, embed: 0.015 * S, radialSeg: 8 }
  );

  const elbowKnuckle = makeMesh(
    'lamp_elbow_knuckle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.076 * S, 0.076 * S, 0.018 * S, 2, smooth)),
    matDark
  );
  elbowKnuckle.position.set(0, 0, L.boomLen);
  armBoomOffset.add(elbowKnuckle);

  // Curved C-Yoke connecting distal elbow to primary surgical dome
  const headPivotZ = L.boomLen + 0.24 * S;
  const headPivotY = -0.15 * S;
  const yokeCurveGeo = makeTaperedTube([
    [0, -0.01 * S, L.boomLen + 0.01 * S],
    [0, -0.045 * S, L.boomLen + 0.09 * S],
    [0, -0.105 * S, L.boomLen + 0.145 * S],
    [0, headPivotY, headPivotZ - 0.02 * S],
    [0, headPivotY, headPivotZ + 0.01 * S]
  ], [0.022 * S, 0.018 * S], 14, 10);
  const primaryYoke = markNamedPart(makeMesh('lamp_primary_yoke', yokeCurveGeo, matSteel));
  armBoomOffset.add(primaryYoke);
  yokeCurveGeo.dispose();

  const lampHeadPivot = markNamedPart(mountPivotAtLocal('lamp_head_pivot', armBoomOffset, [0, headPivotY, headPivotZ], {
    role: 'lamp_head_gimbal',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-45, 45], z: [-45, 45] }
  }));
  const lampHeadOffset = makeOffsetGroup(lampHeadPivot, 'lamp_head_offset', { rot: [0.36 - boomTilt * 0.24, 0, 0] });

  // Sculpted Aerodynamic Primary Surgical Dome
  const domeGeo = makeLatheProfile([
    [0, 0],
    [L.rDome * 0.94, 0],
    [L.rDome, 0.018 * S],
    [L.rDome * 0.96, 0.048 * S],
    [L.rDome * 0.72, L.domeH * 0.84],
    [L.rDome * 0.36, L.domeH],
    [0, L.domeH]
  ], 24);
  const primaryDome = markNamedPart(makeMesh('lamp_primary_dome', domeGeo, matShell));
  primaryDome.position.set(0, -0.02 * S, 0);
  lampHeadOffset.add(primaryDome);
  domeGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [L.rDome * 0.84, -0.008 * S],
    [L.rDome * 0.98, -0.008 * S],
    [L.rDome * 1.01, 0.010 * S],
    [L.rDome * 0.95, 0.022 * S],
    [L.rDome * 0.84, 0.010 * S]
  ], 24);
  const primaryBezel = makeMesh('lamp_primary_bezel', bezelGeo, matDark);
  primaryBezel.position.set(0, -0.02 * S, 0);
  lampHeadOffset.add(primaryBezel);
  bezelGeo.dispose();

  // Top-Down Cooling Fins & Status Ring
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, L.rDome * 0.44, 0.004 * S, 1, 2.5));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const fin = makeMesh(`lamp_dome_fin_${i + 1}`, finGeo, matDark);
    fin.position.set(Math.sin(a) * L.rDome * 0.56, L.domeH * 0.54, Math.cos(a) * L.rDome * 0.56);
    fin.rotation.y = a;
    lampHeadOffset.add(fin);
  }
  finGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(L.rDome * 0.24, 0.008 * S, 8, 20);
  statusRingGeo.rotateX(Math.PI * 0.5);
  const statusRing = makeMesh('lamp_dome_status_ring', statusRingGeo, matStatus, false);
  statusRing.position.set(0, L.domeH - 0.016 * S, 0);
  lampHeadOffset.add(statusRing);
  statusRingGeo.dispose();

  // Underside 6-Pod Shadowless LED Optical Array + Clear Lenses
  const podRimGeo = makeLatheProfile([
    [0.044 * S, -0.008 * S],
    [0.056 * S, -0.008 * S],
    [0.056 * S, 0.010 * S],
    [0.044 * S, 0.010 * S]
  ], 14);
  const ledDiscGeo = makeLatheProfile([
    [0, 0],
    [0.043 * S, 0],
    [0.043 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const lensDiscGeo = makeLatheProfile([
    [0, -0.004 * S],
    [0.045 * S, -0.004 * S],
    [0.045 * S, 0.002 * S],
    [0, 0.002 * S]
  ], 14);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const px = Math.sin(a) * L.rDome * 0.54;
    const pz = Math.cos(a) * L.rDome * 0.54;
    const podRim = makeMesh(`lamp_led_pod_rim_${i + 1}`, podRimGeo, matDark);
    podRim.position.set(px, -0.022 * S, pz);
    const ledDisc = makeMesh(`lamp_led_emitter_${i + 1}`, ledDiscGeo, matLed, false);
    ledDisc.position.set(px, -0.026 * S, pz);
    const lensDisc = makeMesh(`lamp_led_lens_${i + 1}`, lensDiscGeo, matLens, false);
    lensDisc.position.set(px, -0.030 * S, pz);
    lampHeadOffset.add(podRim, ledDisc, lensDisc);
  }
  podRimGeo.dispose(); ledDiscGeo.dispose(); lensDiscGeo.dispose();

  // Central Sterilizable Focus Handle & Perimeter Grab Rail
  const sterileHandleGeo = makeLatheProfile([
    [0, -0.135 * S],
    [0.016 * S, -0.132 * S],
    [0.020 * S, -0.105 * S],
    [0.017 * S, -0.045 * S],
    [0.034 * S, -0.018 * S],
    [0.042 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const sterileHandle = markNamedPart(makeMesh('lamp_sterile_handle', sterileHandleGeo, matTrim));
  sterileHandle.position.set(0, -0.022 * S, 0);
  lampHeadOffset.add(sterileHandle);
  sterileHandleGeo.dispose();

  const grabRailGeo = new THREE.TorusGeometry(L.rDome + 0.032 * S, 0.010 * S, 8, 24);
  grabRailGeo.rotateX(Math.PI * 0.5);
  const grabRail = markNamedPart(makeMesh('lamp_perimeter_rail', grabRailGeo, matTrim));
  grabRail.position.set(0, -0.006 * S, 0);
  lampHeadOffset.add(grabRail);
  grabRailGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI * 0.33;
    makeStrutBetween(
      `lamp_rail_strut_${i + 1}`,
      [Math.sin(a) * (L.rDome - 0.01 * S), -0.004 * S, Math.cos(a) * (L.rDome - 0.01 * S)],
      [Math.sin(a) * (L.rDome + 0.030 * S), -0.006 * S, Math.cos(a) * (L.rDome + 0.030 * S)],
      0.008 * S,
      matDark,
      { parent: lampHeadOffset, embed: 0.008 * S, radialSeg: 8 }
    );
  }

  // 4. Optional Secondary Satellite Surgical Head (Structure Knob)
  if (hasAuxHead) {
    const auxCollar = makeMesh('lamp_aux_collar', makeRoundedBox(0.095 * S, 0.068 * S, 0.095 * S, 0.018 * S, 1, smooth), matDark);
    auxCollar.position.set(0, L.mastTopY - 0.14 * S, 0);
    animGroup.add(auxCollar);

    const auxArmPivot = markNamedPart(mountPivotAtLocal('aux_arm_pivot', animGroup, [0, L.mastTopY - 0.14 * S, 0], {
      role: 'aux_boom_yaw',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-140, 140] }
    }));
    const auxOffset = makeOffsetGroup(auxArmPivot, 'aux_arm_offset', { rot: [0, 0.78, 0] });

    const auxElbow = [0, 0.08 * S, 0.32 * S];
    const auxHeadPos = [0, -0.03 * S, 0.56 * S];
    makeStrutBetween('lamp_aux_arm_lower', [0, 0, 0.02 * S], auxElbow, 0.016 * S, matSteel, { parent: auxOffset, embed: 0.015 * S, radialSeg: 10 });
    makeStrutBetween('lamp_aux_arm_upper', auxElbow, auxHeadPos, 0.014 * S, matSteel, { parent: auxOffset, embed: 0.015 * S, radialSeg: 10 });

    const auxJoint = makeMesh('lamp_aux_elbow', new THREE.SphereGeometry(0.026 * S, 10, 8), matDark);
    auxJoint.position.set(auxElbow[0], auxElbow[1], auxElbow[2]);
    auxOffset.add(auxJoint);

    const auxHeadGroup = makeOffsetGroup(auxOffset, 'aux_head_tilt', { rot: [0.32, 0, 0], pos: auxHeadPos });
    const auxDomeGeo = makeLatheProfile([
      [0, 0],
      [L.rAux * 0.94, 0],
      [L.rAux, 0.014 * S],
      [L.rAux * 0.72, L.auxH * 0.85],
      [L.rAux * 0.34, L.auxH],
      [0, L.auxH]
    ], 18);
    const auxDome = markNamedPart(makeMesh('lamp_aux_dome', auxDomeGeo, matShell));
    auxDome.position.set(0, -0.014 * S, 0);
    auxHeadGroup.add(auxDome);
    auxDomeGeo.dispose();

    const auxLedGeo = makeLatheProfile([
      [0, 0],
      [L.rAux * 0.66, 0],
      [L.rAux * 0.66, 0.008 * S],
      [0, 0.008 * S]
    ], 16);
    const auxLed = makeMesh('lamp_aux_led_core', auxLedGeo, matLed, false);
    auxLed.position.set(0, -0.020 * S, 0);
    const auxLensGeo = makeLatheProfile([
      [0, -0.004 * S],
      [L.rAux * 0.74, -0.004 * S],
      [L.rAux * 0.74, 0.002 * S],
      [0, 0.002 * S]
    ], 16);
    const auxLens = makeMesh('lamp_aux_lens', auxLensGeo, matLens, false);
    auxLens.position.set(0, -0.024 * S, 0);
    auxHeadGroup.add(auxLed, auxLens);
    auxLedGeo.dispose(); auxLensGeo.dispose();

    const auxHandleGeo = makeLatheProfile([
      [0, -0.092 * S],
      [0.013 * S, -0.088 * S],
      [0.015 * S, -0.025 * S],
      [0.024 * S, 0.004 * S],
      [0, 0.004 * S]
    ], 12);
    const auxHandle = makeMesh('lamp_aux_handle', auxHandleGeo, matTrim);
    auxHandle.position.set(0, -0.016 * S, 0);
    auxHeadGroup.add(auxHandle);
    auxHandleGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('monitor_slot', animGroup, [-L.rMastLow - 0.018 * S, L.consoleY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('custom_beam_origin', lampHeadOffset, [0, -0.036 * S, 0], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.plinthTopY, 0.095 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([baseHub, batteryPlinth], {
    name: 'col_lamp_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([lowerMast, upperMast, consoleBody], {
    name: 'col_lamp_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  addAutoCollider([primaryDome, grabRail], {
    name: 'col_lamp_head',
    type: 'box',
    parentNode: lampHeadOffset,
    layer: 'mechanism'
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