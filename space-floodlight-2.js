// Asset: space_floodlight | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (turret_yaw_pivot -> barrel_pitch_pivot)
// Blueprint: Quad-outrigger lunar power base -> telescoping mast -> 360° yaw yoke -> recessed LED floodlight array + optional side pods & strobe beacon.

export const meta = {
  id: 'space_floodlight',
  name: 'Space Floodlight',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'area_lighting', 'customizable_colorway'],
  sceneTags: ['space', 'floodlight', 'lamp', 'lunar', 'scifi', 'machinery', 'colony'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front optical axis of the main floodlight array for volumetric light cone or glare VFX',
    port_a: 'Left flanged power umbilical port on the battery base',
    port_b: 'Right flanged power umbilical port on the battery base'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lunar_white',
      options: ['lunar_white', 'orbital_hazard', 'deep_space_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.0,
      min: 1.5,
      max: 2.6,
      step: 0.1
    },
    hasSidePods: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRadarBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Lunar Colony Floodlight',
      values: { colorway: 'lunar_white', accentColor: '', mastHeight: 2.0, hasSidePods: true, hasRadarBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Worklight',
      values: { colorway: 'orbital_hazard', accentColor: '', mastHeight: 1.5, hasSidePods: false, hasRadarBeacon: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Mast Landing Array',
      values: { colorway: 'lunar_white', accentColor: '', mastHeight: 2.6, hasSidePods: true, hasRadarBeacon: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Crater Illumination',
      values: { colorway: 'deep_space_navy', accentColor: '#00E5FF', mastHeight: 2.1, hasSidePods: true, hasRadarBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Hazard Single-Head Tower',
      values: { colorway: 'orbital_hazard', accentColor: '#FF9E2C', mastHeight: 1.8, hasSidePods: false, hasRadarBeacon: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'space_power_generator',
    'lunar_comms_relay',
    'space_cargo_rover',
    'orbital_solar_array'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lunar_white', 'orbital_hazard', 'deep_space_navy'], 'lunar_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 1.5, 2.6, 2.0);
  const hasSidePods = options.hasSidePods !== undefined ? Boolean(options.hasSidePods) : true;
  const hasRadarBeacon = options.hasRadarBeacon !== undefined ? Boolean(options.hasRadarBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, hasSidePods, hasRadarBeacon, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    lunar_white:     { shell: '#E6ECF2', frame: '#3A424D', chrome: '#BCC7D4', brass: '#D4A24C', rubber: '#23272E', led: '#E8FAFF', beacon: '#FF9E2C' },
    orbital_hazard:  { shell: '#E0A32E', frame: '#323842', chrome: '#B5C0CC', brass: '#C98A2E', rubber: '#21252B', led: '#FFF5D6', beacon: '#FF3B6B' },
    deep_space_navy: { shell: '#34465C', frame: '#262E38', chrome: '#B8C6D6', brass: '#D4A24C', rubber: '#1D2128', led: '#C9F6FF', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.lunar_white;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = 0.64 * S;
  const baseH = 0.34 * S;
  const baseD = 0.58 * S;
  const baseBotY = 0.05 * S;
  const baseTopY = baseBotY + baseH;
  const legSpread = 0.44 * S;
  const rFoot = 0.11 * S;
  const footH = 0.055 * S;
  const mastBaseY = baseTopY + 0.11 * S;
  const turretY = mastHeight * S;
  const mastMidY = mastBaseY + (turretY - mastBaseY) * 0.52;
  const rMastLower = 0.072 * S;
  const rMastUpper = 0.052 * S;
  const rSlew = 0.095 * S;
  const yokeW = 0.62 * S;
  const pitchLocalY = 0.32 * S;
  const lampW = 0.48 * S;
  const lampH = 0.30 * S;
  const lampD = 0.22 * S;
  const rBeacon = 0.052 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, baseBotY, baseTopY, legSpread, rFoot, footH,
    mastBaseY, mastMidY, turretY, rMastLower, rMastUpper, rSlew,
    yokeW, pitchLocalY, lampW, lampH, lampD, rBeacon, hasSidePods, hasRadarBeacon
  });

  const sm = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_fl_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_fl_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_fl_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_fl_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_fl_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matLens = makeMat('mat_fl_lens', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_fl_emitter', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_fl_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lunar_white;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fl_shell) matByName.mat_fl_shell.color.set(p.shell);
    if (matByName.mat_fl_frame) matByName.mat_fl_frame.color.set(p.frame);
    if (matByName.mat_fl_brass) matByName.mat_fl_brass.color.set(p.brass);
    if (matByName.mat_fl_emitter) {
      matByName.mat_fl_emitter.color.set(lHex);
      setDayEmissive(matByName.mat_fl_emitter, lHex, 0.32);
      setNightEmissive(matByName.mat_fl_emitter, lHex, 1.65);
    }
    if (matByName.mat_fl_beacon) {
      matByName.mat_fl_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_fl_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_fl_beacon, bHex, 1.55);
    }
  });

  // ---- 1. Quad-Outrigger Power Base ----
  const baseBody = markNamedPart(makeMesh(
    'fl_power_base',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, sm, 0.94)),
    matShell
  ));
  baseBody.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseBody);

  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot, L.footH * 0.55], [L.rFoot * 0.82, L.footH], [0, L.footH]
  ], 12);
  const ankleGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.042 * S], [0.052 * S, 0.056 * S], [0, 0.056 * S]
  ], 10);
  const boltGeo = makeRoundedBox(0.042 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.6);

  const baseColliderTargets = [baseBody];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * L.legSpread;
      const fz = sz * L.legSpread;

      const foot = makeMesh(`fl_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);
      baseColliderTargets.push(foot);

      const ankle = makeMesh(`fl_ankle_${tag}`, ankleGeo, matFrame);
      ankle.position.set(fx, L.footH * 0.82, fz);
      animGroup.add(ankle);

      makeStrutBetween(
        `fl_outrigger_upper_${tag}`,
        [sx * (L.baseW * 0.36), L.baseBotY + L.baseH * 0.72, sz * (L.baseD * 0.36)],
        [fx, L.footH + 0.026 * S, fz],
        [0.036 * S, 0.028 * S],
        matFrame,
        { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `fl_outrigger_lower_${tag}`,
        [sx * (L.baseW * 0.38), L.baseBotY + 0.055 * S, sz * (L.baseD * 0.38)],
        [fx, L.footH + 0.02 * S, fz],
        [0.022 * S, 0.020 * S],
        matChrome,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );

      const topBolt = makeMesh(`fl_deck_bolt_${tag}`, boltGeo, matBrass);
      topBolt.position.set(sx * (L.baseW * 0.36), L.baseTopY + 0.008 * S, sz * (L.baseD * 0.34));
      animGroup.add(topBolt);
    }
  }
  footGeo.dispose();
  ankleGeo.dispose();
  boltGeo.dispose();

  // Side battery packs & umbilical power ports
  const battGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.34 * S, 0.02 * S, 2, 2.5));
  const latchGeo = makeRoundedBox(0.028 * S, 0.065 * S, 0.14 * S, 0.008 * S, 1, 2.6);
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.024 * S], [0.052 * S, 0.024 * S],
    [0.052 * S, 0.095 * S], [0.062 * S, 0.095 * S], [0.062 * S, 0.115 * S], [0, 0.115 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const batt = makeMesh(`fl_battery_pack_${side}`, battGeo, matFrame);
    batt.position.set(sgn * (L.baseW * 0.5 + 0.03 * S), L.baseBotY + L.baseH * 0.48, -0.02 * S);
    animGroup.add(batt);

    const latch = makeMesh(`fl_battery_latch_${side}`, latchGeo, matBrass);
    latch.position.set(sgn * (L.baseW * 0.5 + 0.082 * S), L.baseBotY + L.baseH * 0.56, -0.02 * S);
    animGroup.add(latch);

    const port = makeMesh(`fl_power_port_${side}`, flangeGeo, matChrome);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.baseW * 0.5 + 0.02 * S), L.baseBotY + L.baseH * 0.42, 0.16 * S);
    animGroup.add(port);
  }
  battGeo.dispose();
  latchGeo.dispose();
  flangeGeo.dispose();

  // Front recessed telemetry console & decal
  const panelD = 0.065 * S;
  const ctrlPanelGeo = makeRecessedPanel(0.36 * S, 0.21 * S, panelD, 0.032 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('fl_control_console', ctrlPanelGeo, matFrame));
  ctrlPanel.position.set(0, L.baseBotY + L.baseH * 0.52, L.baseD * 0.5 + panelD * 0.5 - 0.014 * S);
  animGroup.add(ctrlPanel);
  ctrlPanelGeo.dispose();

  const matTelemetryDecal = makeCanvasDecal('mat_fl_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E151F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A536B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SOLAR-LUX 04', 28, 60, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, 86, w - 120, 26);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(28, 128, w - 180, 22);
    ctx2d.fillStyle = '#CFEFFF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PWR 98%  OK', 28, 198, w - 56);
  }, {
    width: 384, height: 224, transparent: false, roughness: 0.24, metalness: 0.10,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('fl_telemetry_screen', ctrlPanel, matTelemetryDecal, [0.27 * S, 0.135 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const guardBarGeo = makeRoundedBox(0.020 * S, 0.19 * S, 0.028 * S, 0.006 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const bar = makeMesh(`fl_console_guard_${sgn > 0 ? 'l' : 'r'}`, guardBarGeo, matBrass);
    bar.position.set(sgn * 0.20 * S, L.baseBotY + L.baseH * 0.52, L.baseD * 0.5 + 0.044 * S);
    animGroup.add(bar);
  }
  guardBarGeo.dispose();

  // Rear cooling fins on power base (back_34 detail)
  const rearFinGeo = makeRoundedBox(0.46 * S, 0.026 * S, 0.065 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`fl_base_fin_${i + 1}`, rearFinGeo, matFrame);
    fin.position.set(0, L.baseBotY + 0.075 * S + i * 0.064 * S, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  // ---- 2. Telescoping Mast & Coiled Power Umbilical ----
  const pedestalGeo = makeLatheProfile([
    [0, 0], [0.21 * S, 0], [0.19 * S, 0.045 * S], [0.13 * S, 0.085 * S],
    [0.115 * S, 0.135 * S], [0, 0.135 * S]
  ], 14);
  const pedestal = markNamedPart(makeMesh('fl_mast_pedestal', pedestalGeo, matFrame));
  pedestal.position.set(0, L.baseTopY - 0.015 * S, 0);
  animGroup.add(pedestal);
  pedestalGeo.dispose();

  const lowerMastH = (L.mastMidY - L.mastBaseY) + 0.05 * S;
  const lowerMastGeo = makeLatheProfile([
    [0, 0], [L.rMastLower * 1.12, 0], [L.rMastLower, 0.05 * S],
    [L.rMastLower, lowerMastH - 0.04 * S], [L.rMastLower * 1.18, lowerMastH], [0, lowerMastH]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('fl_mast_lower', lowerMastGeo, matShell));
  lowerMast.position.set(0, L.mastBaseY - 0.03 * S, 0);
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const clampGeo = makeLatheProfile([
    [0, 0], [L.rMastLower * 1.38, 0], [L.rMastLower * 1.38, 0.085 * S],
    [L.rMastLower * 1.16, 0.105 * S], [0, 0.105 * S]
  ], 12);
  const mastClamp = makeMesh('fl_mast_clamp', clampGeo, matBrass);
  mastClamp.position.set(0, L.mastMidY - 0.02 * S, 0);
  animGroup.add(mastClamp);
  clampGeo.dispose();

  const clampLever = makeMesh('fl_mast_clamp_lever', makeRoundedBox(0.11 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.5), matFrame);
  clampLever.position.set(L.rMastLower * 1.55, L.mastMidY + 0.035 * S, 0);
  animGroup.add(clampLever);

  const upperMastH = (L.turretY - L.mastMidY) + 0.06 * S;
  const upperMastGeo = makeLatheProfile([
    [0, 0], [L.rMastUpper, 0], [L.rMastUpper, upperMastH], [0, upperMastH]
  ], 14);
  const upperMast = markNamedPart(makeMesh('fl_mast_upper', upperMastGeo, matChrome));
  upperMast.position.set(0, L.mastMidY - 0.03 * S, 0);
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  // Spiral power cable hugging mast below turret sweep
  const cablePts = [];
  const cableEndY = L.turretY - 0.08 * S;
  const cableTurns = 3.5;
  const cableSteps = 22;
  for (let i = 0; i <= cableSteps; i++) {
    const t = i / cableSteps;
    const ang = -Math.PI * 0.5 + t * cableTurns * Math.PI * 2;
    const y = L.baseTopY + 0.02 * S + t * (cableEndY - L.baseTopY - 0.02 * S);
    const rCoil = (t < 0.5 ? L.rMastLower : L.rMastUpper) + 0.038 * S;
    cablePts.push([Math.cos(ang) * rCoil, y, Math.sin(ang) * rCoil]);
  }
  const cableGeo = makeTaperedTube(cablePts, 0.014 * S, 24, 6);
  animGroup.add(makeMesh('fl_power_cable', cableGeo, matRubber));
  cableGeo.dispose();

  // ---- 3. 360° Yawing Yoke (turret_yaw_pivot) ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.turretY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const slewGeo = makeLatheProfile([
    [0, -0.045 * S], [L.rSlew * 0.92, -0.045 * S], [L.rSlew, -0.015 * S],
    [L.rSlew, 0.055 * S], [L.rSlew * 0.84, 0.082 * S], [0, 0.082 * S]
  ], 16);
  turretYawPivot.add(markNamedPart(makeMesh('fl_slew_hub', slewGeo, matFrame)));
  slewGeo.dispose();

  const yokeBar = markNamedPart(makeMesh(
    'fl_yoke_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.yokeW, 0.072 * S, 0.13 * S, 0.016 * S, 2, sm)),
    matShell
  ));
  yokeBar.position.set(0, 0.095 * S, 0);
  turretYawPivot.add(yokeBar);

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.29 * S, 0.115 * S, 0.014 * S, 2, sm));
  const capGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.062 * S, 0.026 * S], [0.042 * S, 0.040 * S], [0, 0.040 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const arm = makeMesh(`fl_yoke_arm_${side}`, yokeArmGeo, matFrame);
    arm.position.set(sgn * (L.yokeW * 0.5 - 0.025 * S), 0.23 * S, 0);
    turretYawPivot.add(arm);

    const cap = makeMesh(`fl_trunnion_cap_${side}`, capGeo, matBrass);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.yokeW * 0.5 + 0.002 * S), L.pitchLocalY, 0);
    turretYawPivot.add(cap);
  }
  yokeArmGeo.dispose();
  capGeo.dispose();

  // Optional Rear Strobe Beacon & Telemetry Mini-Dish (mounted on turretYawPivot behind pitch sweep)
  if (L.hasRadarBeacon) {
    const bMastZ = -0.25 * S;
    makeStrutBetween(
      'fl_beacon_bracket',
      [0, 0.095 * S, -0.04 * S],
      [0, 0.14 * S, bMastZ],
      [0.026 * S, 0.022 * S],
      matFrame,
      { embed: 0.018 * S, radialSeg: 8, parent: turretYawPivot }
    );
    makeStrutBetween(
      'fl_beacon_mast',
      [0, 0.13 * S, bMastZ],
      [0, 0.58 * S, bMastZ],
      [0.022 * S, 0.016 * S],
      matChrome,
      { embed: 0.016 * S, radialSeg: 8, parent: turretYawPivot }
    );

    const bCollarGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.032 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
    ], 12);
    const bCollar = makeMesh('fl_beacon_collar', bCollarGeo, matFrame);
    bCollar.position.set(0, 0.56 * S, bMastZ);
    turretYawPivot.add(bCollar);
    bCollarGeo.dispose();

    const beaconDome = markNamedPart(makeMesh('fl_strobe_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 10), matBeacon, false));
    beaconDome.position.set(0, 0.625 * S, bMastZ);
    turretYawPivot.add(beaconDome);

    const dishGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0.004 * S], [0.095 * S, 0.034 * S], [0.092 * S, 0.042 * S], [0.024 * S, 0.016 * S], [0, 0.012 * S]
    ], 14);
    const miniDish = makeMesh('fl_telemetry_dish', dishGeo, matShell);
    miniDish.rotation.x = Math.PI * 0.35;
    miniDish.position.set(0.08 * S, 0.44 * S, bMastZ - 0.02 * S);
    turretYawPivot.add(miniDish);
    dishGeo.dispose();

    makeStrutBetween(
      'fl_dish_arm',
      [0, 0.42 * S, bMastZ],
      [0.075 * S, 0.435 * S, bMastZ - 0.015 * S],
      0.012 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 6, parent: turretYawPivot }
    );
  }

  // ---- 4. Pitching Floodlight Head (barrel_pitch_pivot) ----
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.pitchLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] }
  }));

  const lampGeo = makeRecessedPanel(L.lampW, L.lampH, L.lampD, 0.038 * S, 0.068 * S, 0.016 * S, { upAxis: '+z' });
  const mainLamp = markNamedPart(makeMesh('fl_main_lamp_housing', lampGeo, matShell));
  barrelPitchPivot.add(mainLamp);
  lampGeo.dispose();

  const baffle = makeMesh('fl_reflector_baffle', makeRoundedBox(L.lampW - 0.085 * S, L.lampH - 0.085 * S, 0.018 * S, 0.005 * S, 1, 2.5), matChrome);
  baffle.position.set(0, 0, 0.048 * S);
  barrelPitchPivot.add(baffle);

  // 6-cell localized LED array
  const ledCellGeo = makeRoundedBox(0.105 * S, 0.082 * S, 0.018 * S, 0.012 * S, 1, 2.4);
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const cell = makeMesh(`fl_led_cell_${row * 3 + col + 1}`, ledCellGeo, matEmitter, false);
      cell.position.set((col - 1) * 0.125 * S, (row === 0 ? 0.052 : -0.052) * S, 0.064 * S);
      barrelPitchPivot.add(cell);
    }
  }
  ledCellGeo.dispose();

  const mainLens = makeMesh('fl_main_lens', makeRoundedBox(L.lampW - 0.072 * S, L.lampH - 0.072 * S, 0.012 * S, 0.004 * S, 1, 2.5), matLens, false);
  mainLens.position.set(0, 0, 0.088 * S);
  barrelPitchPivot.add(mainLens);

  // Glare visors & protective front cage rails
  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lampW - 0.02 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.6));
  for (const sy of [-1, 1]) {
    const visor = makeMesh(`fl_lamp_visor_${sy > 0 ? 'top' : 'bot'}`, visorGeo, matFrame);
    visor.position.set(0, sy * (L.lampH * 0.5 + 0.004 * S), L.lampD * 0.5 + 0.025 * S);
    visor.rotation.x = -sy * 0.24;
    barrelPitchPivot.add(visor);
  }
  visorGeo.dispose();

  const railGeo = makeRoundedBox(L.lampW + 0.02 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  for (const sy of [-1, 1]) {
    const rail = makeMesh(`fl_cage_rail_${sy > 0 ? 'upper' : 'lower'}`, railGeo, matBrass);
    rail.position.set(0, sy * 0.075 * S, L.lampD * 0.5 + 0.022 * S);
    barrelPitchPivot.add(rail);
  }
  railGeo.dispose();

  // Rear heatsink fins on main lamp (back_34 detail)
  const lampFinGeo = makeRoundedBox(0.022 * S, L.lampH - 0.05 * S, 0.055 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 5; i++) {
    const fin = makeMesh(`fl_lamp_heatsink_${i + 1}`, lampFinGeo, matFrame);
    fin.position.set((i - 2) * 0.088 * S, 0, -L.lampD * 0.5 - 0.018 * S);
    barrelPitchPivot.add(fin);
  }
  lampFinGeo.dispose();

  // Trunnion axle stubs bridging main lamp to yoke arms
  const stubGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.075 * S], [0, 0.075 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const stub = makeMesh(`fl_trunnion_stub_${sgn > 0 ? 'l' : 'r'}`, stubGeo, matChrome);
    stub.rotation.z = -sgn * Math.PI * 0.5;
    stub.position.set(sgn * (L.lampW * 0.5 - 0.015 * S), 0, 0);
    barrelPitchPivot.add(stub);
  }
  stubGeo.dispose();

  // Optional Twin Outboard Auxiliary Floodlight Pods
  if (L.hasSidePods) {
    const podW = 0.175 * S;
    const podH = 0.155 * S;
    const podD = 0.145 * S;
    const podGeo = makeRecessedPanel(podW, podH, podD, 0.022 * S, 0.044 * S, 0.010 * S, { upAxis: '+z' });
    const podLedGeo = makeRoundedBox(0.105 * S, 0.085 * S, 0.014 * S, 0.010 * S, 1, 2.4);
    const podLensGeo = makeRoundedBox(podW - 0.046 * S, podH - 0.046 * S, 0.010 * S, 0.004 * S, 1, 2.4);
    const podVisorGeo = makeRoundedBox(podW - 0.01 * S, 0.014 * S, 0.065 * S, 0.004 * S, 1, 2.5);
    const podFinGeo = makeRoundedBox(podW - 0.035 * S, 0.095 * S, 0.038 * S, 0.006 * S, 1, 2.5);

    for (const sgn of [-1, 1]) {
      const side = sgn > 0 ? 'l' : 'r';
      const podX = sgn * (L.yokeW * 0.5 + 0.145 * S);

      makeStrutBetween(
        `fl_side_pod_arm_${side}`,
        [sgn * (L.yokeW * 0.5 - 0.01 * S), 0, 0],
        [podX, 0, 0],
        0.022 * S,
        matChrome,
        { embed: 0.016 * S, radialSeg: 8, parent: barrelPitchPivot }
      );

      const pod = markNamedPart(makeMesh(`fl_side_pod_${side}`, podGeo, matShell));
      pod.position.set(podX, 0, 0.01 * S);
      barrelPitchPivot.add(pod);

      const podLed = makeMesh(`fl_side_pod_led_${side}`, podLedGeo, matEmitter, false);
      podLed.position.set(podX, 0, 0.048 * S);
      barrelPitchPivot.add(podLed);

      const podLens = makeMesh(`fl_side_pod_lens_${side}`, podLensGeo, matLens, false);
      podLens.position.set(podX, 0, 0.068 * S);
      barrelPitchPivot.add(podLens);

      const podVisor = makeMesh(`fl_side_pod_visor_${side}`, podVisorGeo, matFrame);
      podVisor.position.set(podX, podH * 0.5 + 0.004 * S, podD * 0.5 + 0.02 * S);
      podVisor.rotation.x = -0.22;
      barrelPitchPivot.add(podVisor);

      const podFin = makeMesh(`fl_side_pod_fin_${side}`, podFinGeo, matFrame);
      podFin.position.set(podX, 0, -podD * 0.5 - 0.008 * S);
      barrelPitchPivot.add(podFin);
    }
    podGeo.dispose();
    podLedGeo.dispose();
    podLensGeo.dispose();
    podVisorGeo.dispose();
    podFinGeo.dispose();
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', barrelPitchPivot, [0, 0, L.lampD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('port_a', animGroup, [-(L.baseW * 0.5 + 0.135 * S), L.baseBotY + L.baseH * 0.42, 0.16 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.135 * S, L.baseBotY + L.baseH * 0.42, 0.16 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(baseColliderTargets, {
    name: 'col_floodlight_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(barrelPitchPivot, {
    name: 'col_floodlight_head',
    type: 'box',
    parentNode: barrelPitchPivot,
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