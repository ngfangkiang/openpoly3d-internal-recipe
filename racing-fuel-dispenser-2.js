// Asset: racing_fuel_dispenser | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Pit-lane high-flow motorsport refueling dispenser with rotary flow turbine, swivel boom, and reserve drum.
// Rig: rotary_mechanism (gear_pivot flow turbine + rotor_pivot overhead swivel boom + valve_pivot shutoff).

export const meta = {
  id: 'racing_fuel_dispenser',
  name: 'Racing Fuel Dispenser',
  pack: 'racing_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'refueling_station', 'customizable_colorway'],
  sceneTags: ['racing', 'pit_lane', 'fuel', 'dispenser', 'motorsport', 'machinery', 'garage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left-side flanged fuel supply intake port for pit-lane underground line',
    port_b: 'Right-side auxiliary manifold port for vapor recovery or secondary hose',
    nozzle_tip: 'Dry-break racing fuel nozzle coupling tip for vehicle tank docking or VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red',
      options: ['apex_red', 'pit_gold', 'cyber_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dispenserHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.20,
      max: 1.80,
      step: 0.05
    },
    hasOverheadBoom: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSpareCanister: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apex Red Pit Rig',
      values: { colorway: 'apex_red', accentColor: '', dispenserHeight: 1.45, hasOverheadBoom: true, hasSpareCanister: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Track Pump',
      values: { colorway: 'pit_gold', accentColor: '', dispenserHeight: 1.20, hasOverheadBoom: false, hasSpareCanister: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Endurance Grand Rig',
      values: { colorway: 'apex_red', accentColor: '#FF9E2C', dispenserHeight: 1.80, hasOverheadBoom: true, hasSpareCanister: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Endurance Bay',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', dispenserHeight: 1.55, hasOverheadBoom: true, hasSpareCanister: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pit Gold Reserve Rig',
      values: { colorway: 'pit_gold', accentColor: '#3FB950', dispenserHeight: 1.35, hasOverheadBoom: false, hasSpareCanister: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pit_lane_tire_rack',
    'racing_air_jack_gun',
    'motorsport_pit_wall_monitor',
    'checkered_start_gantry'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferHeroMechVehicleRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red', 'pit_gold', 'cyber_cyan'], 'apex_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dispenserHeight = clamp(options.dispenserHeight, 1.20, 1.80, 1.45);
  const hasOverheadBoom = options.hasOverheadBoom !== undefined ? Boolean(options.hasOverheadBoom) : true;
  const hasSpareCanister = options.hasSpareCanister !== undefined ? Boolean(options.hasSpareCanister) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, dispenserHeight, hasOverheadBoom, hasSpareCanister, nightMode, scale: scaleVal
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
    apex_red:   { body: '#C93B4B', trim: '#2E343E', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#22262E', stripe: '#F4F6F8', glow: '#00E5FF' },
    pit_gold:   { body: '#D99B26', trim: '#272C35', metal: '#C4CED8', brass: '#E6B84C', rubber: '#20242B', stripe: '#1C2026', glow: '#FF9E2C' },
    cyber_cyan: { body: '#236B8E', trim: '#1F2530', metal: '#C0CCD8', brass: '#D4A24C', rubber: '#1C2028', stripe: '#E4F3FA', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 0.92 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.68 * S;
  const cabW = 0.66 * S;
  const cabH = dispenserHeight * S;
  const cabD = 0.46 * S;
  const cabBaseY = plinthH - 0.012 * S;
  const cabCenterY = cabBaseY + cabH * 0.5;
  const cabTopY = cabBaseY + cabH;
  const crownH = 0.11 * S;
  const crownTopY = cabTopY + crownH - 0.014 * S;
  const rFlowGear = 0.112 * S;
  const flowCenterY = cabBaseY + cabH * 0.27;
  const rGauge = 0.068 * S;
  const gaugeY = cabTopY - 0.53 * S;
  const rValve = 0.105 * S;
  const valveY = cabBaseY + cabH * 0.62;
  const rDrum = 0.165 * S;
  const drumH = 0.72 * S;
  const drumX = -(cabW * 0.5 + rDrum + 0.15 * S);
  const boomPivotY = crownTopY + 0.055 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD,
    cabW, cabH, cabD, cabBaseY, cabCenterY, cabTopY, crownH, crownTopY,
    rFlowGear, flowCenterY, rGauge, gaugeY, rValve, valveY,
    rDrum, drumH, drumX, boomPivotY,
    hasOverheadBoom, hasSpareCanister
  });

  const smooth = roleProfile.smoothness || 2.45;
  const bevSeg = roleProfile.bevelSegments || 2;

  const matBody = makeMat('mat_fuel_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.14,
    hdrClearcoat: 0.62, hdrClearcoatRoughness: 0.18,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fuel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.80,
    microKind: 'panel_lines'
  });
  const matStripe = makeMat('mat_fuel_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.36, metalness: 0.10
  });
  const matSteel = makeMat('mat_fuel_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_fuel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotorZ = makeMat('mat_fuel_rotor_z', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matBoomY = makeMat('mat_fuel_boom_y', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90,
    aoAxis: 'radial_y'
  });
  const matValveX = makeMat('mat_fuel_valve_x', 'primary_surface', {
    color: '#D63844', roughness: 0.34, metalness: 0.22,
    aoAxis: 'radial_x'
  });
  const matRubber = makeMat('mat_fuel_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.03,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_fuel_glass', 'glass_clear', {
    color: '#A9DFF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_fuel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fuel_body) matByName.mat_fuel_body.color.set(p.body);
    if (matByName.mat_fuel_trim) matByName.mat_fuel_trim.color.set(p.trim);
    if (matByName.mat_fuel_stripe) matByName.mat_fuel_stripe.color.set(p.stripe);
    if (matByName.mat_fuel_steel) matByName.mat_fuel_steel.color.set(p.metal);
    if (matByName.mat_fuel_boom_y) matByName.mat_fuel_boom_y.color.set(p.metal);
    if (matByName.mat_fuel_brass) matByName.mat_fuel_brass.color.set(p.brass);
    if (matByName.mat_fuel_rotor_z) matByName.mat_fuel_rotor_z.color.set(p.brass);
    if (matByName.mat_fuel_rubber) matByName.mat_fuel_rubber.color.set(p.rubber);
    if (matByName.mat_fuel_glow) {
      matByName.mat_fuel_glow.color.set(g);
      setDayEmissive(matByName.mat_fuel_glow, g, 0.28);
      setNightEmissive(matByName.mat_fuel_glow, g, 1.55);
    }
  });

  // 1. Heavy Pit-Lane Base Plinth, Anchor Bolts & Crash Guard Rails
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, bevSeg, smooth);
  const plinthMesh = markNamedPart(makeMesh('fuel_base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, 0.048 * S, L.cabD + 0.06 * S, 0.014 * S, 1, 2.6));
  const baseCollar = makeMesh('fuel_base_collar', collarGeo, matTrim);
  baseCollar.position.set(0, L.plinthH + 0.016 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const boltPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.022 * S, 0.085 * S, 0.008 * S, 1, 2.6));
  const boltCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.014 * S, 0.030 * S], [0, 0.030 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.plinthW * 0.42);
      const bz = sz * (L.plinthD * 0.38);
      const plate = makeMesh(`fuel_anchor_plate_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltPlateGeo, matSteel);
      plate.position.set(bx, L.plinthH + 0.006 * S, bz);
      const bolt = makeMesh(`fuel_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltCapGeo, matBrass);
      bolt.position.set(bx, L.plinthH + 0.015 * S, bz);
      animGroup.add(plate, bolt);
    }
  }
  boltPlateGeo.dispose();
  boltCapGeo.dispose();

  for (const sz of [-1, 1]) {
    const railPts = [
      [-L.plinthW * 0.36, L.plinthH - 0.015 * S, sz * (L.plinthD * 0.42)],
      [-L.plinthW * 0.36, L.plinthH + 0.085 * S, sz * (L.plinthD * 0.44)],
      [-L.plinthW * 0.24, L.plinthH + 0.115 * S, sz * (L.plinthD * 0.47)],
      [L.plinthW * 0.24, L.plinthH + 0.115 * S, sz * (L.plinthD * 0.47)],
      [L.plinthW * 0.36, L.plinthH + 0.085 * S, sz * (L.plinthD * 0.44)],
      [L.plinthW * 0.36, L.plinthH - 0.015 * S, sz * (L.plinthD * 0.42)]
    ];
    const railGeo = makeTaperedTube(railPts, 0.022 * S, 18, 10, { capEnds: true });
    const rail = markNamedPart(makeMesh(`fuel_crash_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matSteel));
    animGroup.add(rail);
    railGeo.dispose();
  }

  // 2. Main Sculpted Racing Cabinet & Side Trim Ribs
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.044 * S, bevSeg, smooth, 0.94));
  const cabMesh = markNamedPart(makeMesh('fuel_main_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const stripeGeo = makeRoundedBox(L.cabW + 0.016 * S, 0.058 * S, L.cabD + 0.016 * S, 0.012 * S, 1, 2.5);
  const stripeMid = makeMesh('fuel_livery_stripe', stripeGeo, matStripe);
  stripeMid.position.set(0, L.cabBaseY + L.cabH * 0.46, 0);
  animGroup.add(stripeMid);
  stripeGeo.dispose();

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.cabH * 0.86, 0.075 * S, 0.010 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rib = makeMesh(`fuel_corner_stanchion_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, sideRibGeo, matTrim);
      rib.position.set(sx * (L.cabW * 0.48), L.cabCenterY, sz * (L.cabD * 0.43));
      animGroup.add(rib);
    }
  }
  sideRibGeo.dispose();

  // 3. Recessed Digital Telemetry Display Bay & Protective Glass (+Z Front Upper)
  const dispW = 0.50 * S;
  const dispH = 0.34 * S;
  const dispD = 0.074 * S;
  const dispY = L.cabTopY - 0.27 * S;
  const dispZ = L.cabD * 0.5 + 0.018 * S;
  const dispGeo = bakeConvexEdgeHighlight(makeRecessedPanel(dispW, dispH, dispD, 0.042 * S, 0.036 * S, 0.012 * S, { face: '+z' }));
  const dispMesh = markNamedPart(makeMesh('fuel_telemetry_bezel', dispGeo, matTrim));
  dispMesh.position.set(0, dispY, dispZ);
  animGroup.add(dispMesh);
  dispGeo.dispose();

  const matDisplayDecal = makeCanvasDecal('mat_fuel_display_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B131E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#142436';
    ctx2d.fillRect(26, 26, w - 52, 62);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('OCTANE 102', 40, 68, w - 180);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('READY', w - 40, 68, 130);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('48.5 L', w - 42, 194, w - 84);

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FLOW 12.0 L/S', 40, 264, w - 80);

    for (let i = 0; i < 10; i++) {
      ctx2d.fillStyle = i < 8 ? glowHex : '#233548';
      ctx2d.fillRect(40 + i * 43, 286, 32, 24);
    }
  }, {
    width: 512, height: 340, transparent: false, roughness: 0.22, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('fuel_telemetry_screen', dispMesh, matDisplayDecal, [dispW - 0.095 * S, dispH - 0.095 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const dispGlassGeo = makeRoundedBox(dispW - 0.082 * S, dispH - 0.082 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const dispGlass = makeMesh('fuel_telemetry_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, dispY, dispZ + dispD * 0.5 - 0.010 * S);
  animGroup.add(dispGlass);
  dispGlassGeo.dispose();

  // 4. Mid-Front Circular Analog Pressure Gauge & Emergency Stop Cluster
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.16, 0], [L.rGauge * 1.16, 0.036 * S],
    [L.rGauge * 1.02, 0.048 * S], [0, 0.048 * S]
  ], 18);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('fuel_pressure_gauge_housing', gaugeBezelGeo, matSteel));
  gaugeBezel.position.set(-0.16 * S, L.gaugeY, L.cabD * 0.5 - 0.006 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_fuel_pressure_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#222831';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r - 6, 0, Math.PI * 2); ctx2d.stroke();

    ctx2d.strokeStyle = '#D63844';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, r * 0.76, -0.4, 0.65); ctx2d.stroke();

    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = '#222831';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.66, cy + Math.sin(a) * r * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.86, cy + Math.sin(a) * r * 0.86);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#222831';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 54, w * 0.46);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + r * 0.52, cy - r * 0.34); ctx2d.stroke();
    ctx2d.fillStyle = '#222831';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05 });
  mountSurfaceDecal('fuel_pressure_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const estopBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.042 * S, 0.012 * S, 1, 2.5));
  const estopBox = makeMesh('fuel_estop_box', estopBoxGeo, matBrass);
  estopBox.position.set(0.16 * S, L.gaugeY, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(estopBox);
  estopBoxGeo.dispose();

  const estopCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.036 * S, 0.022 * S], [0.034 * S, 0.042 * S], [0, 0.044 * S]], 14);
  estopCapGeo.rotateX(Math.PI * 0.5);
  const estopCap = markNamedPart(makeMesh('fuel_estop_button', estopCapGeo, matValveX));
  estopCap.position.set(0.16 * S, L.gaugeY, L.cabD * 0.5 + 0.028 * S);
  animGroup.add(estopCap);
  estopCapGeo.dispose();

  for (const [li, lx] of [[1, 0.02 * S], [2, 0.07 * S]]) {
    const led = makeMesh(`fuel_status_led_${li}`, new THREE.SphereGeometry(0.013 * S, 8, 6), matGlow, false);
    led.position.set(lx, L.gaugeY, L.cabD * 0.5 + 0.010 * S);
    animGroup.add(led);
  }

  // 5. Front-Lower Rotary Flow-Meter Sight Turbine (gear_pivot — Continuous Spin)
  const sightBackGeo = makeLatheProfile([
    [0, 0], [L.rFlowGear * 1.24, 0], [L.rFlowGear * 1.24, 0.032 * S],
    [L.rFlowGear * 1.14, 0.032 * S], [0, 0.032 * S]
  ], 20);
  sightBackGeo.rotateX(Math.PI * 0.5);
  const sightBack = makeMesh('fuel_flow_sight_housing', sightBackGeo, matTrim);
  sightBack.position.set(0, L.flowCenterY, L.cabD * 0.5 - 0.008 * S);
  animGroup.add(sightBack);
  sightBackGeo.dispose();

  const sightRimGeo = new THREE.TorusGeometry(L.rFlowGear * 1.18, 0.018 * S, 8, 22);
  const sightRim = markNamedPart(makeMesh('fuel_flow_sight_rim', sightRimGeo, matSteel));
  sightRim.position.set(0, L.flowCenterY, L.cabD * 0.5 + 0.054 * S);
  animGroup.add(sightRim);
  sightRimGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.flowCenterY, L.cabD * 0.5 + 0.038 * S], {
    role: 'flow_turbine',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const turbineCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rFlowGear, L.rFlowGear * 0.72, 0.44),
    0.032 * S, 0.006 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('fuel_flow_turbine', turbineCogGeo, matRotorZ)));
  turbineCogGeo.dispose();

  const turbineHubGeo = makeLatheProfile([
    [0, -0.024 * S], [0.038 * S, -0.024 * S], [0.038 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  turbineHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('fuel_flow_turbine_hub', turbineHubGeo, matSteel));
  turbineHubGeo.dispose();

  const sightLensGeo = new THREE.CylinderGeometry(L.rFlowGear * 1.12, L.rFlowGear * 1.12, 0.008 * S, 18);
  sightLensGeo.rotateX(Math.PI * 0.5);
  const sightLens = makeMesh('fuel_flow_sight_glass', sightLensGeo, matGlass, false);
  sightLens.position.set(0, L.flowCenterY, L.cabD * 0.5 + 0.068 * S);
  animGroup.add(sightLens);
  sightLensGeo.dispose();

  // 6. Top Aerodynamic Crown, Pit-Lane Status Light Bars & Top Manifold
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.96, L.crownH, L.cabD * 0.94, 0.030 * S, bevSeg, smooth, 0.90));
  const crownMesh = markNamedPart(makeMesh('fuel_top_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.014 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const lightBarGeo = makeRoundedBox(L.cabW * 0.56, 0.026 * S, 0.018 * S, 0.006 * S, 1, 2.2);
  for (const sz of [-1, 1]) {
    const bar = makeMesh(`fuel_crown_lightbar_${sz > 0 ? 'f' : 'b'}`, lightBarGeo, matGlow, false);
    bar.position.set(0, L.cabTopY + L.crownH * 0.44 - 0.014 * S, sz * (L.cabD * 0.47));
    animGroup.add(bar);
  }
  lightBarGeo.dispose();

  const reliefCapGeo = makeLatheProfile([
    [0, 0], [0.055 * S, 0], [0.055 * S, 0.022 * S], [0.036 * S, 0.036 * S], [0.036 * S, 0.052 * S], [0, 0.056 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`fuel_top_vent_${sx > 0 ? 'l' : 'r'}`, reliefCapGeo, matBrass);
    cap.position.set(sx * 0.21 * S, L.crownTopY - 0.008 * S, -0.06 * S);
    animGroup.add(cap);
  }
  reliefCapGeo.dispose();

  // 7. Right Side (+X): Recessed Nozzle Holster, Dry-Break Nozzle & Sweeping Fuel Hose
  const holstGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.105 * S, 0.34 * S, 0.18 * S, 0.022 * S, 0.052 * S, 0.010 * S, { face: '+x' }));
  const holstMesh = markNamedPart(makeMesh('fuel_nozzle_holster', holstGeo, matTrim));
  holstMesh.position.set(L.cabW * 0.5 + 0.038 * S, L.cabBaseY + L.cabH * 0.56, 0.04 * S);
  animGroup.add(holstMesh);
  holstGeo.dispose();

  const nozzleBodyGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.038 * S, 0.06 * S], [0.028 * S, 0.12 * S],
    [0.022 * S, 0.16 * S], [0.026 * S, 0.19 * S], [0.020 * S, 0.22 * S], [0, 0.22 * S]
  ], 14);
  const sideNozzle = markNamedPart(makeMesh('fuel_side_nozzle', nozzleBodyGeo, matSteel));
  sideNozzle.position.set(L.cabW * 0.5 + 0.072 * S, L.cabBaseY + L.cabH * 0.52, 0.04 * S);
  sideNozzle.rotation.z = -0.18;
  animGroup.add(sideNozzle);
  nozzleBodyGeo.dispose();

  const nozzleGripGeo = makeRoundedBox(0.032 * S, 0.12 * S, 0.042 * S, 0.008 * S, 1, 2.4);
  const nozzleGrip = makeMesh('fuel_side_nozzle_grip', nozzleGripGeo, matRubber);
  nozzleGrip.position.set(L.cabW * 0.5 + 0.095 * S, L.cabBaseY + L.cabH * 0.48, 0.04 * S);
  nozzleGrip.rotation.z = 0.28;
  animGroup.add(nozzleGrip);
  nozzleGripGeo.dispose();

  const sideHosePts = [
    [L.cabW * 0.5 - 0.01 * S, L.cabBaseY + 0.22 * S, 0.06 * S],
    [L.cabW * 0.5 + 0.13 * S, L.cabBaseY + 0.19 * S, 0.09 * S],
    [L.cabW * 0.5 + 0.17 * S, L.cabBaseY + 0.30 * S, 0.08 * S],
    [L.cabW * 0.5 + 0.11 * S, L.cabBaseY + L.cabH * 0.44, 0.05 * S]
  ];
  const sideHoseGeo = makeTaperedTube(sideHosePts, 0.024 * S, 20, 10, { capEnds: true });
  const sideHose = markNamedPart(makeMesh('fuel_side_hose', sideHoseGeo, matRubber));
  animGroup.add(sideHose);
  sideHoseGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S],
    [0.046 * S, 0.026 * S], [0.046 * S, 0.11 * S], [0, 0.11 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`fuel_pipe_port_${sgn > 0 ? 'r' : 'l'}`, portFlangeGeo, matSteel);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.cabW * 0.5 - 0.008 * S), L.cabBaseY + 0.22 * S, -0.08 * S);
    animGroup.add(flange);
  }
  portFlangeGeo.dispose();

  // 8. Left Side (-X): Manual Emergency Shutoff Valve Wheel (valve_pivot)
  const valveStemGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.095 * S], [0, 0.095 * S]], 10);
  valveStemGeo.rotateZ(Math.PI * 0.5);
  const valveStem = makeMesh('fuel_valve_stem', valveStemGeo, matSteel);
  valveStem.position.set(-L.cabW * 0.5 + 0.01 * S, L.valveY, 0.06 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [-L.cabW * 0.5 - 0.085 * S, L.valveY, 0.06 * S], {
    role: 'shutoff_valve',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.017 * S, 8, 18);
  valveRimGeo.rotateY(Math.PI * 0.5);
  valvePivot.add(markNamedPart(makeMesh('fuel_valve_wheel_rim', valveRimGeo, matValveX)));
  valveRimGeo.dispose();

  const valveSpokeGeo = makeRoundedBox(0.018 * S, L.rValve * 1.92, 0.018 * S, 0.005 * S, 1, 2.4);
  const vSp1 = makeMesh('fuel_valve_spoke_1', valveSpokeGeo, matValveX);
  const vSp2 = makeMesh('fuel_valve_spoke_2', valveSpokeGeo, matValveX);
  vSp2.rotation.x = Math.PI * 0.5;
  valvePivot.add(vSp1, vSp2);
  valveSpokeGeo.dispose();

  // 9. Rear Service Access Panel, Heat-Exchanger Louvers & Safety Stencil (-Z Back Detail)
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW * 0.72, L.cabH * 0.42, 0.044 * S, 0.032 * S, 0.018 * S, 0.008 * S, { face: '-z' }));
  const rearDoor = markNamedPart(makeMesh('fuel_rear_service_door', rearDoorGeo, matTrim));
  rearDoor.position.set(0, L.cabBaseY + L.cabH * 0.34, -L.cabD * 0.5 - 0.006 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const rearLatchGeo = makeRoundedBox(0.034 * S, 0.095 * S, 0.026 * S, 0.006 * S, 1, 2.4);
  const rearLatch = makeMesh('fuel_rear_door_latch', rearLatchGeo, matSteel);
  rearLatch.position.set(L.cabW * 0.24, L.cabBaseY + L.cabH * 0.34, -L.cabD * 0.5 - 0.024 * S);
  animGroup.add(rearLatch);
  rearLatchGeo.dispose();

  const louverGeo = makeRoundedBox(L.cabW * 0.64, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`fuel_rear_louver_${i + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.cabTopY - 0.18 * S - i * 0.075 * S, -L.cabD * 0.5 - 0.010 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const matStencilDecal = makeCanvasDecal('mat_fuel_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 20);
    ctx2d.fillRect(0, h - 20, w, 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH FLOW 102', w * 0.5, h * 0.56, w - 36);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('fuel_rear_warning_stencil', rearDoor, matStencilDecal, [0.34 * S, 0.14 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 10. Optional Overhead Swivel Refueling Boom (rotor_pivot — Structure Knob 1)
  let nozzleHost = animGroup;
  let nozzleTipPos = [L.cabW * 0.5 + 0.072 * S, L.cabBaseY + L.cabH * 0.74, 0.04 * S];
  let nozzleTipRot = [0, 0, 0];

  if (hasOverheadBoom) {
    const turretBaseGeo = makeLatheProfile([
      [0, -0.02 * S], [0.115 * S, -0.02 * S], [0.115 * S, 0.045 * S], [0.085 * S, 0.068 * S], [0, 0.068 * S]
    ], 16);
    const turretBase = makeMesh('fuel_boom_pedestal', turretBaseGeo, matSteel);
    turretBase.position.set(0, L.crownTopY - 0.005 * S, 0);
    animGroup.add(turretBase);
    turretBaseGeo.dispose();

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.boomPivotY, 0], {
      role: 'overhead_boom_swivel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-110, 110] }
    }));

    const swivelColGeo = makeLatheProfile([
      [0, -0.015 * S], [0.078 * S, -0.015 * S], [0.078 * S, 0.18 * S], [0.056 * S, 0.22 * S], [0, 0.22 * S]
    ], 16);
    rotorPivot.add(markNamedPart(makeMesh('fuel_boom_swivel_column', swivelColGeo, matBoomY)));
    swivelColGeo.dispose();

    const boomPts = [
      [0, 0.16 * S, -0.22 * S],
      [0, 0.22 * S, 0.02 * S],
      [0.10 * S, 0.34 * S, 0.34 * S],
      [0.24 * S, 0.36 * S, 0.58 * S]
    ];
    const boomGeo = makeTaperedTube(boomPts, [0.044 * S, 0.042 * S, 0.036 * S, 0.030 * S], 18, 12, { capEnds: true });
    rotorPivot.add(markNamedPart(makeMesh('fuel_overhead_boom_arm', boomGeo, matBoomY)));
    boomGeo.dispose();

    const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.16 * S, 0.018 * S, 1, 2.5));
    const counterMesh = makeMesh('fuel_boom_counterweight', counterGeo, matBody);
    counterMesh.position.set(0, 0.16 * S, -0.24 * S);
    rotorPivot.add(counterMesh);
    counterGeo.dispose();

    const dropHosePts = [
      [0.24 * S, 0.35 * S, 0.58 * S],
      [0.28 * S, 0.12 * S, 0.62 * S],
      [0.26 * S, -0.18 * S, 0.56 * S],
      [0.22 * S, -0.44 * S, 0.48 * S]
    ];
    const dropHoseGeo = makeTaperedTube(dropHosePts, 0.026 * S, 18, 10, { capEnds: true });
    rotorPivot.add(markNamedPart(makeMesh('fuel_boom_drop_hose', dropHoseGeo, matRubber)));
    dropHoseGeo.dispose();

    const dryBreakGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, -0.055 * S], [0.036 * S, -0.11 * S],
      [0.042 * S, -0.14 * S], [0.030 * S, -0.18 * S], [0, -0.18 * S]
    ], 14);
    const dryBreak = markNamedPart(makeMesh('fuel_drybreak_coupler', dryBreakGeo, matBrass));
    dryBreak.position.set(0.22 * S, -0.43 * S, 0.48 * S);
    rotorPivot.add(dryBreak);
    dryBreakGeo.dispose();

    nozzleHost = rotorPivot;
    nozzleTipPos = [0.22 * S, -0.61 * S, 0.48 * S];
    nozzleTipRot = [Math.PI * 0.5, 0, 0];
  }

  // 11. Optional Pressurized Side Reserve Fuel Drum (-X Structure Knob 2)
  let drumMesh = null;
  if (hasSpareCanister) {
    const drumPadGeo = makeRoundedBox(L.rDrum * 2.25, 0.055 * S, L.rDrum * 2.25, 0.014 * S, 1, 2.5);
    const drumPad = makeMesh('fuel_drum_pad', drumPadGeo, matRubber);
    drumPad.position.set(L.drumX, 0.0275 * S, -0.04 * S);
    animGroup.add(drumPad);
    drumPadGeo.dispose();

    const drumGeo = makeLatheProfile([
      [0, 0], [L.rDrum * 0.96, 0], [L.rDrum, 0.04 * S],
      [L.rDrum, L.drumH * 0.34], [L.rDrum * 1.05, L.drumH * 0.36], [L.rDrum * 1.05, L.drumH * 0.40], [L.rDrum, L.drumH * 0.42],
      [L.rDrum, L.drumH * 0.64], [L.rDrum * 1.05, L.drumH * 0.66], [L.rDrum * 1.05, L.drumH * 0.70], [L.rDrum, L.drumH * 0.72],
      [L.rDrum, L.drumH * 0.90], [L.rDrum * 0.86, L.drumH], [0, L.drumH]
    ], 20);
    drumMesh = markNamedPart(makeMesh('fuel_reserve_drum', drumGeo, matBody));
    drumMesh.position.set(L.drumX, 0.048 * S, -0.04 * S);
    animGroup.add(drumMesh);
    drumGeo.dispose();

    const drumCapGeo = makeLatheProfile([[0, 0], [0.055 * S, 0], [0.055 * S, 0.042 * S], [0.036 * S, 0.064 * S], [0, 0.064 * S]], 12);
    const drumCap = makeMesh('fuel_reserve_drum_cap', drumCapGeo, matBrass);
    drumCap.position.set(L.drumX, 0.048 * S + L.drumH - 0.008 * S, -0.04 * S);
    animGroup.add(drumCap);
    drumCapGeo.dispose();

    const feedPts = [
      [L.drumX, 0.048 * S + L.drumH + 0.045 * S, -0.04 * S],
      [L.drumX, 0.048 * S + L.drumH + 0.14 * S, -0.04 * S],
      [-L.cabW * 0.5 - 0.06 * S, 0.048 * S + L.drumH + 0.14 * S, -0.04 * S],
      [-L.cabW * 0.5 + 0.015 * S, 0.048 * S + L.drumH + 0.06 * S, -0.04 * S]
    ];
    const feedGeo = makeTaperedTube(feedPts, 0.022 * S, 16, 10, { capEnds: true });
    const feedPipe = makeMesh('fuel_reserve_feed_pipe', feedGeo, matSteel);
    animGroup.add(feedPipe);
    feedGeo.dispose();

    makeStrutBetween('fuel_drum_brace_low', [L.drumX + L.rDrum * 0.85, 0.28 * S, -0.04 * S], [-L.cabW * 0.5 + 0.02 * S, 0.28 * S, -0.04 * S], 0.020 * S, matTrim, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('fuel_drum_brace_high', [L.drumX + L.rDrum * 0.85, 0.58 * S, -0.04 * S], [-L.cabW * 0.5 + 0.02 * S, 0.58 * S, -0.04 * S], 0.020 * S, matTrim, { embed: 0.02 * S, parent: animGroup });
  }

  // 12. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.cabW * 0.5 - 0.105 * S, L.cabBaseY + 0.22 * S, -0.08 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.cabW * 0.5 + 0.105 * S, L.cabBaseY + 0.22 * S, -0.08 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('nozzle_tip', nozzleHost, nozzleTipPos, nozzleTipRot, {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider([plinthMesh, cabMesh, crownMesh], {
    name: 'col_fuel_dispenser_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (drumMesh) {
    addAutoCollider(drumMesh, {
      name: 'col_fuel_reserve_drum',
      type: 'capsule',
      parentNode: animGroup,
      axis: 'y',
      layer: 'mechanism'
    });
  }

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