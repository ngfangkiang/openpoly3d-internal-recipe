// Asset: racing_fuel_dispenser | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Motorsport pit-lane dry-break fuel dispenser with rotary flow meter, overhead boom & nitrogen purge tank.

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
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['racing', 'pitstop', 'fuel', 'dispenser', 'motorsport', 'machinery', 'garage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower intake manifold flange for pit-lane underground fuel supply line',
    port_b: 'Right lower return manifold flange for vapor recovery or secondary feed line',
    nozzle_tip: 'Dry-break quick-fill racing coupling muzzle for refueling VFX or vehicle docking'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apex_red',
      options: ['apex_red', 'gulf_blue', 'gt_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dispenserHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.55,
      max: 2.15,
      step: 0.10
    },
    hasOverheadBoom: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideCanister: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apex Red Pit Rig',
      values: { colorway: 'apex_red', accentColor: '', dispenserHeight: 1.85, hasOverheadBoom: true, hasSideCanister: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Paddock Pump',
      values: { colorway: 'gulf_blue', accentColor: '', dispenserHeight: 1.55, hasOverheadBoom: false, hasSideCanister: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Endurance Tower Rig',
      values: { colorway: 'gt_carbon', accentColor: '', dispenserHeight: 2.15, hasOverheadBoom: true, hasSideCanister: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Le Mans Pit Rig',
      values: { colorway: 'apex_red', accentColor: '#00E5FF', dispenserHeight: 1.95, hasOverheadBoom: true, hasSideCanister: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Solo Boom Dispenser',
      values: { colorway: 'gulf_blue', accentColor: '#FF9E2C', dispenserHeight: 1.75, hasOverheadBoom: true, hasSideCanister: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pit_lane_tire_rack',
    'racing_tool_cabinet',
    'pit_stop_air_jack',
    'motorsport_timing_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apex_red', 'gulf_blue', 'gt_carbon'], 'apex_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dispenserHeight = clamp(options.dispenserHeight, 1.55, 2.15, 1.85);
  const hasOverheadBoom = options.hasOverheadBoom !== undefined ? Boolean(options.hasOverheadBoom) : true;
  const hasSideCanister = options.hasSideCanister !== undefined ? Boolean(options.hasSideCanister) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, dispenserHeight, hasOverheadBoom, hasSideCanister, nightMode, scale: S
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
    apex_red:  { body: '#C9323E', trim: '#F2F5FA', frame: '#323842', steel: '#C2CDD8', brass: '#D8A348', plinth: '#262B34', tank: '#2F6FD6', glow: '#FF9E2C' },
    gulf_blue: { body: '#2E86C1', trim: '#F48C2E', frame: '#2E3440', steel: '#C8D3DF', brass: '#D4A24C', plinth: '#252A32', tank: '#E67E22', glow: '#00E5FF' },
    gt_carbon: { body: '#3A404B', trim: '#E5B83B', frame: '#252A33', steel: '#BCC7D4', brass: '#D9A74A', plinth: '#1E222A', tank: '#C93B4B', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.apex_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 0.88 * S;
  const baseH = 0.14 * S;
  const baseD = 0.68 * S;
  const cabW = 0.66 * S;
  const cabD = 0.44 * S;
  const crownH = 0.11 * S;
  const cabH = Math.max(1.12 * S, dispenserHeight * S - baseH - crownH);
  const cabCenterY = baseH + cabH * 0.5;
  const cabTopY = baseH + cabH;
  const crownTopY = cabTopY + crownH;
  const portY = baseH + 0.24 * S;
  const displayY = cabTopY - 0.30 * S;
  const meterY = cabTopY - 0.68 * S;
  const rMeter = 0.105 * S;
  const rTank = 0.088 * S;
  const rDial = 0.056 * S;
  const boomHubY = crownTopY + 0.16 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, cabW, cabD, cabH, crownH,
    cabCenterY, cabTopY, crownTopY, portY, displayY, meterY,
    rMeter, rTank, rDial, boomHubY
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matPlinth = makeMat('mat_fuel_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matBody = makeMat('mat_fuel_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.14,
    clearcoat: 0.40, hdrClearcoat: 0.82, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_fuel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.08
  });
  const matFrame = makeMat('mat_fuel_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80
  });
  const matSteel = makeMat('mat_fuel_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGear = makeMat('mat_fuel_impeller', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matValve = makeMat('mat_fuel_valve', 'metal_hardware', {
    color: pal.body, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84, aoAxis: 'radial_y'
  });
  const matTank = makeMat('mat_fuel_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.36, metalness: 0.18, clearcoat: 0.30
  });
  const matHose = makeMat('mat_fuel_hose', 'cloth_accent', {
    color: '#22262E', roughness: 0.78, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_fuel_glass', 'glass_clear', {
    color: '#9FDDF8', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matGlow = makeMat('mat_fuel_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matDisplay = makeCanvasDecal('mat_fuel_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3B52';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#182436';
    ctx2d.fillRect(24, 24, w - 48, 52);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('RACE FUEL 102', 36, 60, w - 72);
    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 64px monospace';
    ctx2d.fillText('12.4 L/S', 36, 152, w - 72);
    ctx2d.fillStyle = '#7BD88F';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('PRESSURE 4.2 BAR', 36, 212, w - 72);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.06,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matPitBadge = makeCanvasDecal('mat_fuel_pit_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 10, 34);
      ctx2d.lineTo(x - 32, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PIT 01', w * 0.5, 98, w - 32);
    ctx2d.fillStyle = '#D6DCE6';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DRY-BREAK RIG', w * 0.5, 134, w - 32);
  }, { width: 256, height: 160, roughness: 0.36, metalness: 0.10 });

  const matGaugeDial = makeCanvasDecal('mat_fuel_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#252B34';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C9323E';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.78, -0.45, 0.55);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#181D24';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.58, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#252B34';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + r * 0.52, r * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apex_red;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fuel_body) matByName.mat_fuel_body.color.set(p.body);
    if (matByName.mat_fuel_trim) matByName.mat_fuel_trim.color.set(p.trim);
    if (matByName.mat_fuel_frame) matByName.mat_fuel_frame.color.set(p.frame);
    if (matByName.mat_fuel_steel) matByName.mat_fuel_steel.color.set(p.steel);
    if (matByName.mat_fuel_impeller) matByName.mat_fuel_impeller.color.set(p.brass);
    if (matByName.mat_fuel_valve) matByName.mat_fuel_valve.color.set(p.body);
    if (matByName.mat_fuel_tank) matByName.mat_fuel_tank.color.set(p.tank);
    if (matByName.mat_fuel_glow) {
      matByName.mat_fuel_glow.color.set(g);
      setDayEmissive(matByName.mat_fuel_glow, g, 0.28);
      setNightEmissive(matByName.mat_fuel_glow, g, 1.50);
    }
    if (matByName.mat_fuel_display) {
      setDayEmissive(matByName.mat_fuel_display, g, 0.22);
      setNightEmissive(matByName.mat_fuel_display, g, 1.15);
    }
  });

  // 1. Primary Base Plinth & Pit-Lane Crash Guards
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('fuel_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.07 * S, 0.045 * S, L.cabD + 0.07 * S, 0.014 * S, 1, 2.6));
  const collarMesh = makeMesh('fuel_base_collar', collarGeo, matFrame);
  collarMesh.position.set(0, L.baseH + 0.015 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = makeRoundedBox(0.044 * S, 0.028 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`fuel_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.010 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
    const barPts = [
      [sx * (L.baseW * 0.44), L.baseH * 0.5, L.baseD * 0.34],
      [sx * (L.baseW * 0.46), L.baseH + 0.22 * S, L.baseD * 0.34],
      [sx * (L.baseW * 0.46), L.baseH + 0.22 * S, -L.baseD * 0.34],
      [sx * (L.baseW * 0.44), L.baseH * 0.5, -L.baseD * 0.34]
    ];
    const guardGeo = makeTaperedTube(barPts, 0.018 * S, 18, 10);
    animGroup.add(makeMesh(`fuel_crash_rail_${sx > 0 ? 'l' : 'r'}`, guardGeo, matTrim));
    guardGeo.dispose();
  }
  boltGeo.dispose();

  // 2. Main Motorsport Dispenser Cabinet & Racing Trim
  const cabGeo = makeRoundedBox(L.cabW, L.cabH, L.cabD, 0.036 * S, 2, smoothVal, 0.96);
  const cabMesh = markNamedPart(makeMesh('fuel_main_cabinet', cabGeo, matBody));
  cabMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.cabH - 0.04 * S, L.cabD + 0.016 * S, 0.012 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const pillar = makeMesh(`fuel_side_frame_${sx > 0 ? 'l' : 'r'}`, pillarGeo, matFrame);
    pillar.position.set(sx * (L.cabW * 0.5 - 0.014 * S), L.cabCenterY, 0);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  const stripeGeo = makeRoundedBox(L.cabW + 0.016 * S, 0.055 * S, L.cabD + 0.022 * S, 0.010 * S, 1, 2.6);
  const stripeMesh = makeMesh('fuel_racing_stripe', stripeGeo, matTrim);
  stripeMesh.position.set(0, L.baseH + L.cabH * 0.30, 0);
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  // 3. Front Recessed Telemetry Screen & Service Door (+Z)
  const dispBayW = L.cabW * 0.78;
  const dispBayH = 0.30 * S;
  const dispBayD = 0.055 * S;
  const dispBayGeo = makeRecessedPanel(dispBayW, dispBayH, dispBayD, 0.032 * S, 0.030 * S, 0.008 * S, { upAxis: '+z' });
  const dispBay = markNamedPart(makeMesh('fuel_display_bezel', dispBayGeo, matFrame));
  dispBay.position.set(0, L.displayY, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(dispBay);
  dispBayGeo.dispose();

  const screenBackGeo = makeRoundedBox(dispBayW - 0.07 * S, dispBayH - 0.07 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const screenBack = makeMesh('fuel_display_screen_panel', screenBackGeo, matFrame);
  screenBack.position.set(0, L.displayY, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('fuel_display_decal', screenBack, matDisplay, [dispBayW - 0.076 * S, dispBayH - 0.076 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const dispGlassGeo = makeRoundedBox(dispBayW - 0.068 * S, dispBayH - 0.068 * S, 0.008 * S, 0.003 * S, 1, 2.6);
  const dispGlass = makeMesh('fuel_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, L.displayY, L.cabD * 0.5 + 0.028 * S);
  animGroup.add(dispGlass);
  dispGlassGeo.dispose();

  const doorH = Math.max(0.32 * S, L.meterY - L.baseH - 0.24 * S);
  const doorY = L.baseH + 0.07 * S + doorH * 0.5;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, doorH, 0.026 * S, 0.008 * S, 1, 2.6));
  const doorMesh = markNamedPart(makeMesh('fuel_front_service_door', doorGeo, matFrame));
  doorMesh.position.set(0, doorY, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(doorMesh);
  doorGeo.dispose();

  const latchGeo = makeRoundedBox(0.065 * S, 0.022 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  const latchMesh = makeMesh('fuel_door_latch', latchGeo, matSteel);
  latchMesh.position.set(L.cabW * 0.26, doorY + doorH * 0.26, L.cabD * 0.5 + 0.024 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  mountSurfaceDecal('fuel_pit_badge_decal', doorMesh, matPitBadge, [L.cabW * 0.52, Math.min(doorH * 0.62, 0.22 * S)], {
    face: '+z', offsetUV: [-0.02 * S, -0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Rotary Sight-Glass Flow Meter (gear_pivot — Z-axis spinner, radial_z AO)
  const meterRingGeo = makeLatheProfile([
    [0, 0], [L.rMeter + 0.024 * S, 0], [L.rMeter + 0.024 * S, 0.056 * S],
    [L.rMeter + 0.012 * S, 0.064 * S], [L.rMeter - 0.008 * S, 0.064 * S],
    [L.rMeter - 0.008 * S, 0.018 * S], [0, 0.018 * S]
  ], 18);
  meterRingGeo.rotateX(Math.PI * 0.5);
  const meterHousing = markNamedPart(makeMesh('fuel_meter_housing', meterRingGeo, matSteel));
  meterHousing.position.set(0, L.meterY, L.cabD * 0.5 - 0.006 * S);
  animGroup.add(meterHousing);
  meterRingGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.meterY, L.cabD * 0.5 + 0.034 * S], {
    role: 'vfx_spinner',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 36, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(8, L.rMeter * 0.84, L.rMeter * 0.44, 0.42),
    0.026 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('fuel_flow_impeller', impellerGeo, matGear)));
  impellerGeo.dispose();

  const meterCapGeo = makeLatheProfile([[0, -0.018 * S], [0.028 * S, -0.018 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]], 12);
  meterCapGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('fuel_impeller_hub', meterCapGeo, matSteel));
  meterCapGeo.dispose();

  const meterGlassGeo = new THREE.CylinderGeometry(L.rMeter * 0.92, L.rMeter * 0.92, 0.010 * S, 18);
  meterGlassGeo.rotateX(Math.PI * 0.5);
  const meterGlass = makeMesh('fuel_meter_glass', meterGlassGeo, matGlass, false);
  meterGlass.position.set(0, L.meterY, L.cabD * 0.5 + 0.056 * S);
  animGroup.add(meterGlass);
  meterGlassGeo.dispose();

  // 5. Rear Service Manifold & Cooling Fins (-Z — back_34 polish)
  const rearBayGeo = makeRoundedBox(L.cabW * 0.74, L.cabH * 0.66, 0.045 * S, 0.012 * S, 1, 2.6);
  const rearBay = markNamedPart(makeMesh('fuel_rear_service_panel', rearBayGeo, matFrame));
  rearBay.position.set(0, L.cabCenterY - 0.04 * S, -L.cabD * 0.5 - 0.008 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const accumGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.062 * S, 0.04 * S], [0.062 * S, 0.42 * S],
    [0.042 * S, 0.46 * S], [0, 0.46 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const accum = makeMesh(`fuel_rear_accumulator_${sx > 0 ? 'l' : 'r'}`, accumGeo, matSteel);
    accum.position.set(sx * 0.13 * S, L.baseH + 0.18 * S, -L.cabD * 0.5 - 0.052 * S);
    animGroup.add(accum);
  }
  accumGeo.dispose();

  const finGeo = makeRoundedBox(L.cabW * 0.58, 0.022 * S, 0.046 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`fuel_rear_fin_${i + 1}`, finGeo, matSteel);
    fin.position.set(0, L.cabTopY - 0.16 * S - i * 0.065 * S, -L.cabD * 0.5 - 0.026 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 6. Side Intake & Return Pipe Flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.028 * S], [0.072 * S, 0.028 * S],
    [0.072 * S, 0.11 * S], [0.095 * S, 0.11 * S], [0.095 * S, 0.138 * S], [0, 0.138 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const flange = makeMesh(`fuel_pipe_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matSteel);
    flange.rotation.z = -sx * Math.PI * 0.5;
    flange.position.set(sx * (L.cabW * 0.5 - 0.012 * S), L.portY, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // 7. Crown Cap, Status Beacons & Top Shut-Off Valve Wheel (rotor_pivot)
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.06 * S, L.crownH, L.cabD + 0.06 * S, 0.022 * S, 2, smoothVal));
  const crownMesh = markNamedPart(makeMesh('fuel_crown_cap', crownGeo, matFrame));
  crownMesh.position.set(0, L.cabTopY + L.crownH * 0.5 - 0.008 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.cabW * 0.62, 0.026 * S, 0.022 * S, 0.006 * S, 1, 2.6);
  const ledStrip = makeMesh('fuel_status_led_strip', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, L.cabTopY + L.crownH * 0.45, L.cabD * 0.5 + 0.026 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const beaconCapGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.044 * S, 0.026 * S], [0, 0.026 * S]], 12);
  const beaconDomeGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const bBase = makeMesh(`fuel_beacon_base_${sx > 0 ? 'l' : 'r'}`, beaconCapGeo, matSteel);
    bBase.position.set(sx * (L.cabW * 0.38), L.crownTopY - 0.010 * S, L.cabD * 0.30);
    const bDome = makeMesh(`fuel_beacon_dome_${sx > 0 ? 'l' : 'r'}`, beaconDomeGeo, matGlow, false);
    bDome.position.set(sx * (L.cabW * 0.38), L.crownTopY + 0.032 * S, L.cabD * 0.30);
    animGroup.add(bBase, bDome);
  }
  beaconCapGeo.dispose();
  beaconDomeGeo.dispose();

  const valveX = hasOverheadBoom ? -L.cabW * 0.28 : 0;
  const valveZ = hasOverheadBoom ? -L.cabD * 0.20 : 0;
  const valveStemGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.095 * S], [0, 0.095 * S]], 10);
  const valveStem = makeMesh('fuel_valve_stem', valveStemGeo, matSteel);
  valveStem.position.set(valveX, L.crownTopY - 0.012 * S, valveZ);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [valveX, L.crownTopY + 0.082 * S, valveZ], {
    role: 'valve_wheel',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const vRimGeo = new THREE.TorusGeometry(0.105 * S, 0.016 * S, 8, 16);
  vRimGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('fuel_valve_wheel', vRimGeo, matValve)));
  vRimGeo.dispose();
  const vSpokeGeo = makeRoundedBox(0.20 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const vSp1 = makeMesh('fuel_valve_spoke_1', vSpokeGeo, matSteel);
  const vSp2 = makeMesh('fuel_valve_spoke_2', vSpokeGeo, matSteel);
  vSp2.rotation.y = Math.PI * 0.5;
  rotorPivot.add(vSp1, vSp2);
  vSpokeGeo.dispose();

  // 8. Structure Knob 1: Overhead Swinging Refueling Boom OR Compact Side Holster
  const nozzleBodyGeo = makeLatheProfile([
    [0, 0], [0.038 * S, 0], [0.044 * S, 0.08 * S], [0.040 * S, 0.16 * S],
    [0.052 * S, 0.19 * S], [0.052 * S, 0.25 * S], [0.036 * S, 0.26 * S], [0, 0.26 * S]
  ], 14);
  const nozzleGripGeo = makeRoundedBox(0.034 * S, 0.13 * S, 0.044 * S, 0.008 * S, 1, 2.6);

  if (hasOverheadBoom) {
    const slewGeo = makeLatheProfile([
      [0, 0], [0.11 * S, 0], [0.11 * S, 0.045 * S], [0.072 * S, 0.055 * S],
      [0.072 * S, 0.17 * S], [0.088 * S, 0.18 * S], [0, 0.18 * S]
    ], 14);
    const slewBase = markNamedPart(makeMesh('fuel_boom_pedestal', slewGeo, matSteel));
    slewBase.position.set(0.06 * S, L.crownTopY - 0.010 * S, -0.02 * S);
    animGroup.add(slewBase);
    slewGeo.dispose();

    const boomPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0.06 * S, L.boomHubY, -0.02 * S], {
      role: 'boom_swivel',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-120, 120] }
    }));

    const boomArmGeo = makeRoundedBox(0.072 * S, 0.072 * S, 0.86 * S, 0.016 * S, 1, 2.6);
    const boomArm = markNamedPart(makeMesh('fuel_overhead_boom_arm', boomArmGeo, matBody));
    boomArm.position.set(0, 0.04 * S, 0.26 * S);
    boomPivot.add(boomArm);
    boomArmGeo.dispose();

    const cwGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.018 * S, 1, 2.6));
    const cwMesh = makeMesh('fuel_boom_counterweight', cwGeo, matFrame);
    cwMesh.position.set(0, 0.04 * S, -0.20 * S);
    boomPivot.add(cwMesh);
    cwGeo.dispose();

    makeStrutBetween('fuel_boom_brace', [0, -0.04 * S, 0.04 * S], [0, 0.03 * S, 0.44 * S], 0.016 * S, matSteel, {
      embed: 0.018 * S, parent: boomPivot
    });

    const dropY = -Math.min(0.86 * S, L.cabH * 0.62);
    const hosePts = [
      [0, 0.02 * S, 0.64 * S],
      [0.04 * S, -0.18 * S, 0.68 * S],
      [0.09 * S, dropY * 0.55, 0.56 * S],
      [0.12 * S, dropY + 0.16 * S, 0.44 * S],
      [0.12 * S, dropY, 0.42 * S]
    ];
    const boomHoseGeo = makeTaperedTube(hosePts, 0.026 * S, 24, 10);
    boomPivot.add(markNamedPart(makeMesh('fuel_overhead_hose', boomHoseGeo, matHose)));
    boomHoseGeo.dispose();

    const nozzle = markNamedPart(makeMesh('fuel_drybreak_nozzle', nozzleBodyGeo, matSteel));
    nozzle.rotation.x = Math.PI * 0.5 + 0.35;
    nozzle.position.set(0.12 * S, dropY + 0.02 * S, 0.42 * S);
    boomPivot.add(nozzle);

    const nGrip = makeMesh('fuel_nozzle_grip', nozzleGripGeo, matTrim);
    nGrip.position.set(0.12 * S, dropY + 0.06 * S, 0.49 * S);
    nGrip.rotation.x = 0.35;
    boomPivot.add(nGrip);

    addSocket('nozzle_tip', boomPivot, [0.12 * S, dropY - 0.06 * S, 0.66 * S], [0, 0, 0], {
      accepts: ['vfx_muzzle', 'pipe_port']
    });
  } else {
    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.12 * S, 0.016 * S, 1, 2.6));
    const holster = markNamedPart(makeMesh('fuel_side_holster', holsterGeo, matFrame));
    holster.position.set(L.cabW * 0.5 + 0.045 * S, L.meterY + 0.06 * S, 0.04 * S);
    animGroup.add(holster);
    holsterGeo.dispose();

    const sideHosePts = [
      [L.cabW * 0.5 + 0.08 * S, L.portY, 0],
      [L.cabW * 0.5 + 0.20 * S, L.portY - 0.08 * S, 0.04 * S],
      [L.cabW * 0.5 + 0.22 * S, L.meterY - 0.16 * S, 0.08 * S],
      [L.cabW * 0.5 + 0.09 * S, L.meterY + 0.02 * S, 0.05 * S]
    ];
    const sideHoseGeo = makeTaperedTube(sideHosePts, 0.024 * S, 20, 10);
    animGroup.add(markNamedPart(makeMesh('fuel_side_hose', sideHoseGeo, matHose)));
    sideHoseGeo.dispose();

    const dockNozzle = markNamedPart(makeMesh('fuel_drybreak_nozzle', nozzleBodyGeo, matSteel));
    dockNozzle.position.set(L.cabW * 0.5 + 0.06 * S, L.meterY + 0.02 * S, 0.04 * S);
    dockNozzle.rotation.z = -0.18;
    animGroup.add(dockNozzle);

    const dockGrip = makeMesh('fuel_nozzle_grip', nozzleGripGeo, matTrim);
    dockGrip.position.set(L.cabW * 0.5 + 0.11 * S, L.meterY + 0.08 * S, 0.04 * S);
    animGroup.add(dockGrip);

    addSocket('nozzle_tip', animGroup, [L.cabW * 0.5 + 0.11 * S, L.meterY + 0.28 * S, 0.04 * S], [-Math.PI * 0.5, 0, 0], {
      accepts: ['vfx_muzzle', 'pipe_port']
    });
  }
  nozzleBodyGeo.dispose();
  nozzleGripGeo.dispose();

  // 9. Structure Knob 2: Asymmetric Left-Side Pressurized Nitrogen Purge Tank (-X)
  if (hasSideCanister) {
    const tankX = -(L.cabW * 0.5 + L.rTank + 0.045 * S);
    const tankBaseY = L.baseH + 0.36 * S;
    const tankH = Math.min(0.76 * S, L.cabH * 0.56);

    const tankGeo = makeLatheProfile([
      [0, 0], [L.rTank * 0.85, 0], [L.rTank, 0.045 * S], [L.rTank, tankH - 0.10 * S],
      [L.rTank * 0.72, tankH - 0.03 * S], [0.032 * S, tankH], [0.032 * S, tankH + 0.07 * S], [0, tankH + 0.07 * S]
    ], 16);
    const tankMesh = markNamedPart(makeMesh('fuel_nitrogen_tank', tankGeo, matTank));
    tankMesh.position.set(tankX, tankBaseY, -0.02 * S);
    animGroup.add(tankMesh);
    tankGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rTank * 2.1 + 0.09 * S, 0.042 * S, L.rTank * 2.1 + 0.02 * S, 0.010 * S, 1, 2.6));
    for (const [ci, frac] of [[1, 0.24], [2, 0.72]]) {
      const strap = makeMesh(`fuel_tank_clamp_${ci}`, clampGeo, matFrame);
      strap.position.set(tankX + 0.038 * S, tankBaseY + tankH * frac, -0.02 * S);
      animGroup.add(strap);
    }
    clampGeo.dispose();

    const dialGeo = makeLatheProfile([
      [0, 0], [L.rDial, 0], [L.rDial, 0.032 * S], [L.rDial * 0.90, 0.036 * S], [0, 0.036 * S]
    ], 16);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = markNamedPart(makeMesh('fuel_regulator_gauge', dialGeo, matSteel));
    dialBody.position.set(tankX, tankBaseY + tankH + 0.065 * S, 0.015 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    mountSurfaceDecal('fuel_regulator_dial_decal', dialBody, matGaugeDial, [L.rDial * 1.76, L.rDial * 1.76], {
      face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
    });

    const feedPts = [
      [tankX, tankBaseY + tankH + 0.05 * S, -0.02 * S],
      [tankX + 0.04 * S, tankBaseY + tankH + 0.14 * S, -0.02 * S],
      [-L.cabW * 0.5 + 0.02 * S, tankBaseY + tankH + 0.10 * S, -0.02 * S]
    ];
    const feedGeo = makeTaperedTube(feedPts, 0.016 * S, 14, 8);
    animGroup.add(makeMesh('fuel_nitrogen_line', feedGeo, matHose));
    feedGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.cabW * 0.5 + 0.126 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.cabW * 0.5 + 0.126 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, cabMesh, crownMesh], {
    name: 'col_fuel_dispenser_main',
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