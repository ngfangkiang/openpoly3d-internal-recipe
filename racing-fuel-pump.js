// Asset: racing_fuel_pump | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Motorsport pit-lane high-flow racing fuel dispenser with rotary flow meter, dry-break nozzle, and optional overhead swivel boom.

export const meta = {
  id: 'racing_fuel_pump',
  name: 'Racing Fuel Pump',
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
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'refueling_station', 'customizable_colorway'],
  sceneTags: ['racing', 'motorsport', 'pit_lane', 'fuel_pump', 'machinery', 'garage', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Lower left flanged fuel supply line port',
    port_b: 'Rear lower flanged fuel return line port',
    nozzle_dock: 'Right-side refueling nozzle holster mount'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'scuderia_red',
      options: ['scuderia_red', 'apex_gulf', 'carbon_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pumpHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.72,
      min: 1.45,
      max: 2.05,
      step: 0.05
    },
    hasOverheadBoom: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHoseReel: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Scuderia Pit Dispenser',
      values: { colorway: 'scuderia_red', accentColor: '', pumpHeight: 1.72, hasOverheadBoom: true, hasSideHoseReel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Unit',
      values: { colorway: 'carbon_volt', accentColor: '', pumpHeight: 1.45, hasOverheadBoom: false, hasSideHoseReel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Endurance Dual-Rig Tower',
      values: { colorway: 'apex_gulf', accentColor: '', pumpHeight: 2.05, hasOverheadBoom: true, hasSideHoseReel: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Endurance Pit Rig',
      values: { colorway: 'carbon_volt', accentColor: '#00E5FF', pumpHeight: 1.80, hasOverheadBoom: true, hasSideHoseReel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gulf Side-Reel Station',
      values: { colorway: 'apex_gulf', accentColor: '#FF9E2C', pumpHeight: 1.65, hasOverheadBoom: false, hasSideHoseReel: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'pit_lane_tire_rack',
    'racing_tool_cabinet',
    'pit_wall_timing_stand',
    'motorsport_air_jack_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCogPoints,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['scuderia_red', 'apex_gulf', 'carbon_volt'], 'scuderia_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pumpHeight = clamp(options.pumpHeight, 1.45, 2.05, 1.72);
  const hasOverheadBoom = options.hasOverheadBoom !== undefined ? Boolean(options.hasOverheadBoom) : true;
  const hasSideHoseReel = options.hasSideHoseReel !== undefined ? Boolean(options.hasSideHoseReel) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, pumpHeight, hasOverheadBoom, hasSideHoseReel, nightMode, scale: scaleVal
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
    scuderia_red: { body: '#C9323B', stripe: '#F5EFE2', frame: '#2E343E', metal: '#C0CAD4', brass: '#D4A24C', tank: '#2F6FD6', glow: '#FF9E2C' },
    apex_gulf:    { body: '#4FA8D5', stripe: '#F07A28', frame: '#2A313C', metal: '#C8D2DC', brass: '#D9A74A', tank: '#E06B22', glow: '#00E5FF' },
    carbon_volt:  { body: '#343B46', stripe: '#C6E62E', frame: '#20252E', metal: '#B8C4D0', brass: '#D4A24C', tank: '#3B8C5A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.scuderia_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = 1.08 * S;
  const baseH = 0.16 * S;
  const baseD = 0.84 * S;
  const bodyW = 0.72 * S;
  const bodyH = pumpHeight * 0.72 * S;
  const bodyD = 0.48 * S;
  const crownH = 0.18 * S;
  const crownW = bodyW * 1.04;
  const crownD = bodyD * 1.06;
  const bodyBotY = baseH - 0.015 * S;
  const bodyTopY = bodyBotY + bodyH;
  const crownTopY = bodyTopY + crownH;
  const screenY = bodyBotY + bodyH * 0.72;
  const meterY = bodyBotY + bodyH * 0.36;
  const rGear = 0.095 * S;
  const rGauge = 0.088 * S;
  const rReel = 0.21 * S;
  const rTank = 0.085 * S;
  const portY = baseH + 0.24 * S;
  const boomMastY = crownTopY + 0.48 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, bodyW, bodyH, bodyD, crownH, crownW, crownD,
    bodyBotY, bodyTopY, crownTopY, screenY, meterY,
    rGear, rGauge, rReel, rTank, portY, boomMastY,
    hasOverheadBoom, hasSideHoseReel
  });

  const smooth = clamp(roleProfile && roleProfile.smoothness, 2.2, 2.6, 2.45);
  const wPreset = (roleProfile && roleProfile.weatheringPreset) || 'subtle';

  const matBase = makeMat('mat_pump_base', 'stone_mineral', {
    color: '#2A2F38', roughness: 0.88, metalness: 0.04, weathering: wPreset
  });
  const matBody = makeMat('mat_pump_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.24, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.18,
    microKind: 'panel_lines', weathering: wPreset
  });
  const matStripe = makeMat('mat_pump_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.44, metalness: 0.10
  });
  const matFrame = makeMat('mat_pump_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.46, metalness: 0.38, hdrMetalness: 0.74, microKind: 'carbon_weave'
  });
  const matHose = makeMat('mat_pump_hose', 'secondary_trim', {
    color: '#1E2228', roughness: 0.82, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pump_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pump_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotorZ = makeMat('mat_pump_rotor_z', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matReelX = makeMat('mat_pump_reel_x', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, aoAxis: 'radial_x'
  });
  const matValveY = makeMat('mat_pump_valve_y', 'metal_hardware', {
    color: pal.body, roughness: 0.32, metalness: 0.44, hdrMetalness: 0.78, aoAxis: 'radial_y'
  });
  const matTank = makeMat('mat_pump_tank', 'primary_surface', {
    color: pal.tank, roughness: 0.38, metalness: 0.22, hdrClearcoat: 0.50
  });
  const matGlass = makeMat('mat_pump_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pump_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_pump_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D141C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3E52';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8FA6BC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('PIT TELEMETRY · 102 OCT', 28, 52, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 76px monospace';
    ctx2d.fillText('42.8 L', 28, 140, w - 56);
    ctx2d.fillStyle = '#E6F0FA';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('FLOW 12.0 L/S   68 PSI', 28, 192, w - 56);
    ctx2d.fillStyle = '#1E2C3A';
    ctx2d.fillRect(28, 210, w - 56, 22);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 210, (w - 56) * 0.78, 22);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_pump_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(0, 0, w, 14);
    ctx2d.fillRect(0, h - 14, w, 14);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APEX RACE FUEL', w * 0.5, h * 0.52, w - 40);
  }, {
    width: 512, height: 128, transparent: false, roughness: 0.24, metalness: 0.08,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#FFE8C2', nightEmissiveIntensity: 1.05
  });

  const matGaugeDecal = makeCanvasDecal('mat_pump_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#242C36';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#D63638' : '#242C36';
      ctx2d.lineWidth = i % 2 === 0 ? 8 : 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#242C36';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + 56, 90);
    ctx2d.strokeStyle = '#D63638';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.25, cy - w * 0.18);
    ctx2d.stroke();
    ctx2d.fillStyle = '#242C36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#DCEEFF', nightEmissiveIntensity: 0.55
  });

  const matHazardDecal = makeCanvasDecal('mat_pump_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 24 + h * 0.6, 0);
      ctx2d.lineTo(x + h * 0.6, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181F';
    ctx2d.fillRect(40, 14, w - 80, h - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH FLOW · NO SPARKS', w * 0.5, h * 0.52, w - 100);
  }, { width: 512, height: 96, transparent: false, roughness: 0.42, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pump_body) matByName.mat_pump_body.color.set(p.body);
    if (matByName.mat_pump_stripe) matByName.mat_pump_stripe.color.set(p.stripe);
    if (matByName.mat_pump_frame) matByName.mat_pump_frame.color.set(p.frame);
    if (matByName.mat_pump_steel) matByName.mat_pump_steel.color.set(p.metal);
    if (matByName.mat_pump_brass) matByName.mat_pump_brass.color.set(p.brass);
    if (matByName.mat_pump_rotor_z) matByName.mat_pump_rotor_z.color.set(p.brass);
    if (matByName.mat_pump_reel_x) matByName.mat_pump_reel_x.color.set(p.metal);
    if (matByName.mat_pump_valve_y) matByName.mat_pump_valve_y.color.set(p.body);
    if (matByName.mat_pump_tank) matByName.mat_pump_tank.color.set(p.tank);
    if (matByName.mat_pump_glow) {
      matByName.mat_pump_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pump_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_pump_glow, gHex, 1.55);
    }
    if (matByName.mat_pump_screen_decal) {
      setDayEmissive(matByName.mat_pump_screen_decal, gHex, 0.32);
      setNightEmissive(matByName.mat_pump_screen_decal, gHex, 1.35);
    }
    if (matByName.mat_pump_marquee_decal) {
      setDayEmissive(matByName.mat_pump_marquee_decal, '#FFFFFF', 0.16);
      setNightEmissive(matByName.mat_pump_marquee_decal, '#FFE8C2', 1.05);
    }
    if (matByName.mat_pump_gauge_decal) {
      setDayEmissive(matByName.mat_pump_gauge_decal, '#FFFFFF', 0.08);
      setNightEmissive(matByName.mat_pump_gauge_decal, '#DCEEFF', 0.55);
    }
  });

  // ---- Primary Massing: Plinth, Cabinet, Crown & Racing Marquee ----
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('pump_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.08 * S, 0.045 * S, L.bodyD + 0.08 * S, 0.014 * S, 1, smooth));
  const plinthCollar = makeMesh('pump_plinth_collar', plinthCollarGeo, matFrame);
  plinthCollar.position.set(0, L.baseH + 0.016 * S, 0);
  animGroup.add(plinthCollar);
  plinthCollarGeo.dispose();

  const boltGeo = makeRoundedBox(0.048 * S, 0.030 * S, 0.048 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`pump_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.012 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  for (const sx of [-1, 1]) {
    const barPts = [
      [sx * (L.baseW * 0.44), L.baseH - 0.01 * S, L.baseD * 0.38],
      [sx * (L.baseW * 0.44), L.baseH + 0.24 * S, L.baseD * 0.38],
      [sx * (L.baseW * 0.34), L.baseH + 0.24 * S, L.baseD * 0.41],
      [sx * (L.baseW * 0.34), L.baseH - 0.01 * S, L.baseD * 0.41]
    ];
    const barGeo = makeTaperedTube(barPts, 0.022 * S, 16, 8, { capEnds: true });
    const crashBar = makeMesh(`pump_crash_bar_${sx > 0 ? 'l' : 'r'}`, barGeo, matSteel);
    animGroup.add(crashBar);
    barGeo.dispose();
  }

  const cabinetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.042 * S, 2, smooth, 0.94));
  const cabinetMesh = markNamedPart(makeMesh('pump_cabinet', cabinetGeo, matBody));
  cabinetMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const stripeBandGeo = makeRoundedBox(L.bodyW * 0.985, 0.048 * S, L.bodyD * 0.99, 0.012 * S, 1, smooth);
  const stripeBand = makeMesh('pump_racing_stripe_band', stripeBandGeo, matStripe);
  stripeBand.position.set(0, L.bodyBotY + L.bodyH * 0.54, 0);
  animGroup.add(stripeBand);
  stripeBandGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crownW, L.crownH, L.crownD, 0.032 * S, 2, smooth, 0.92));
  const crownMesh = markNamedPart(makeMesh('pump_crown', crownGeo, matFrame));
  crownMesh.position.set(0, L.bodyTopY + L.crownH * 0.5 - 0.012 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const marqueeGeo = makeRoundedBox(L.crownW * 0.84, 0.11 * S, 0.042 * S, 0.010 * S, 1, smooth);
  const marqueeMesh = markNamedPart(makeMesh('pump_marquee', marqueeGeo, matFrame));
  marqueeMesh.position.set(0, L.bodyTopY + L.crownH * 0.52, L.crownD * 0.5 + 0.010 * S);
  animGroup.add(marqueeMesh);
  marqueeGeo.dispose();

  mountSurfaceDecal('pump_marquee_sign', marqueeMesh, matMarqueeDecal, [L.crownW * 0.78, 0.088 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- Front Hero Assembly (+Z): Telemetry Screen, Rotary Flow Meter, Pressure Gauge ----
  const screenBayGeo = makeRecessedPanel(0.52 * S, 0.30 * S, 0.068 * S, 0.038 * S, 0.036 * S, 0.010 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('pump_screen_bay', screenBayGeo, matFrame));
  screenBay.position.set(0, L.screenY, L.bodyD * 0.5 + 0.018 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  const screenBackGeo = makeRoundedBox(0.43 * S, 0.215 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const screenBack = makeMesh('pump_screen_backing', screenBackGeo, matFrame);
  screenBack.position.set(0, L.screenY, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('pump_screen_display', screenBack, matScreenDecal, [0.42 * S, 0.205 * S], {
    face: '+z', surfaceOffset: 0.005 * S, parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(0.44 * S, 0.22 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const screenGlass = makeMesh('pump_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenY, L.bodyD * 0.5 + 0.044 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Sight-glass rotary flow-meter impeller (Z-axis continuous spin)
  const sightHousingGeo = makeLatheProfile([
    [0, 0], [L.rGear + 0.032 * S, 0], [L.rGear + 0.032 * S, 0.056 * S],
    [L.rGear + 0.014 * S, 0.068 * S], [L.rGear + 0.006 * S, 0.068 * S],
    [L.rGear + 0.006 * S, 0.018 * S], [0, 0.018 * S]
  ], 18);
  sightHousingGeo.rotateX(Math.PI * 0.5);
  const sightHousing = markNamedPart(makeMesh('pump_sight_housing', sightHousingGeo, matFrame));
  sightHousing.position.set(-0.14 * S, L.meterY, L.bodyD * 0.5 - 0.006 * S);
  animGroup.add(sightHousing);
  sightHousingGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [-0.14 * S, L.meterY, L.bodyD * 0.5 + 0.028 * S], {
    role: 'flow_impeller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const impellerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rGear * 0.92, L.rGear * 0.64, 0.44),
    0.024 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('pump_flow_impeller', impellerGeo, matRotorZ)));
  impellerGeo.dispose();

  const impellerHubGeo = makeLatheProfile([[0, -0.018 * S], [0.028 * S, -0.018 * S], [0.028 * S, 0.020 * S], [0, 0.020 * S]], 12);
  impellerHubGeo.rotateX(Math.PI * 0.5);
  gearPivot.add(makeMesh('pump_impeller_hub', impellerHubGeo, matSteel));
  impellerHubGeo.dispose();

  const sightLensGeo = new THREE.CylinderGeometry(L.rGear + 0.008 * S, L.rGear + 0.008 * S, 0.008 * S, 16);
  sightLensGeo.rotateX(Math.PI * 0.5);
  const sightLens = makeMesh('pump_sight_glass', sightLensGeo, matGlass, false);
  sightLens.position.set(-0.14 * S, L.meterY, L.bodyD * 0.5 + 0.056 * S);
  animGroup.add(sightLens);
  sightLensGeo.dispose();

  // Circular Pressure Gauge (front right)
  const gaugeCasingGeo = makeLatheProfile([
    [0, 0], [L.rGauge + 0.018 * S, 0], [L.rGauge + 0.018 * S, 0.044 * S],
    [L.rGauge * 0.96, 0.052 * S], [0, 0.052 * S]
  ], 18);
  gaugeCasingGeo.rotateX(Math.PI * 0.5);
  const gaugeCasing = markNamedPart(makeMesh('pump_pressure_gauge', gaugeCasingGeo, matBrass));
  gaugeCasing.position.set(0.15 * S, L.meterY, L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(gaugeCasing);
  gaugeCasingGeo.dispose();

  mountSurfaceDecal('pump_pressure_dial', gaugeCasing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  mountSurfaceDecal('pump_hazard_plate', cabinetMesh, matHazardDecal, [L.bodyW * 0.78, 0.11 * S], {
    face: '+z', offsetUV: [0, -L.bodyH * 0.34], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // ---- Top Crown Details: Pit Beacon & Pressure Relief Valve Wheel ----
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.050 * S, 0.056 * S], [0, 0.056 * S]], 12);
  const beaconBase = makeMesh('pump_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(-0.20 * S, L.crownTopY - 0.016 * S, 0.06 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.054 * S, 12, 10);
  const beaconDome = markNamedPart(makeMesh('pump_status_beacon', beaconDomeGeo, matGlow, false));
  beaconDome.position.set(-0.20 * S, L.crownTopY + 0.056 * S, 0.06 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const valveStemGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.11 * S], [0, 0.11 * S]], 10);
  const valveStem = makeMesh('pump_valve_stem', valveStemGeo, matSteel);
  valveStem.position.set(0.04 * S, L.crownTopY - 0.015 * S, 0.08 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0.04 * S, L.crownTopY + 0.105 * S, 0.08 * S], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const valveRimGeo = new THREE.TorusGeometry(0.115 * S, 0.018 * S, 8, 16);
  valveRimGeo.rotateX(Math.PI * 0.5);
  valvePivot.add(makeMesh('pump_valve_rim', valveRimGeo, matValveY));
  valveRimGeo.dispose();
  const valveSpokeGeo = makeRoundedBox(0.21 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const vSpoke1 = makeMesh('pump_valve_spoke_1', valveSpokeGeo, matValveY);
  const vSpoke2 = makeMesh('pump_valve_spoke_2', valveSpokeGeo, matValveY);
  vSpoke2.rotation.y = Math.PI * 0.5;
  valvePivot.add(vSpoke1, vSpoke2);
  valveSpokeGeo.dispose();

  // ---- Right Side (-X): Dry-Break Fuel Nozzle Holster & Curved Supply Hose ----
  const holsterX = -L.bodyW * 0.5 - 0.018 * S;
  const holsterY = L.bodyBotY + L.bodyH * 0.58;
  const holsterGeo = makeRecessedPanel(0.085 * S, 0.34 * S, 0.18 * S, 0.024 * S, 0.042 * S, 0.008 * S, { upAxis: '-x' });
  const holsterMesh = markNamedPart(makeMesh('pump_nozzle_holster', holsterGeo, matFrame));
  holsterMesh.position.set(holsterX, holsterY, 0.02 * S);
  animGroup.add(holsterMesh);
  holsterGeo.dispose();

  const nozzleBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.17 * S, 0.11 * S, 0.014 * S, 1, 2.5));
  const nozzleBody = markNamedPart(makeMesh('pump_nozzle_body', nozzleBodyGeo, matSteel));
  nozzleBody.position.set(holsterX - 0.045 * S, holsterY - 0.02 * S, 0.02 * S);
  animGroup.add(nozzleBody);
  nozzleBodyGeo.dispose();

  const nozzleSpoutGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.06 * S], [0.024 * S, 0.07 * S],
    [0.024 * S, 0.18 * S], [0.030 * S, 0.19 * S], [0.028 * S, 0.22 * S], [0, 0.22 * S]
  ], 12);
  const nozzleSpout = makeMesh('pump_nozzle_spout', nozzleSpoutGeo, matBrass);
  nozzleSpout.position.set(holsterX - 0.045 * S, holsterY + 0.055 * S, 0.02 * S);
  nozzleSpout.rotation.z = 0.22;
  animGroup.add(nozzleSpout);
  nozzleSpoutGeo.dispose();

  const nozzleGuardGeo = makeRoundedBox(0.026 * S, 0.12 * S, 0.085 * S, 0.006 * S, 1, 2.5);
  const nozzleGuard = makeMesh('pump_nozzle_trigger_guard', nozzleGuardGeo, matBody);
  nozzleGuard.position.set(holsterX - 0.085 * S, holsterY - 0.04 * S, 0.02 * S);
  animGroup.add(nozzleGuard);
  nozzleGuardGeo.dispose();

  const hoseCouplingGeo = makeLatheProfile([[0, 0], [0.045 * S, 0], [0.045 * S, 0.035 * S], [0.032 * S, 0.04 * S], [0.032 * S, 0.09 * S], [0, 0.09 * S]], 12);
  hoseCouplingGeo.rotateZ(Math.PI * 0.5);
  const hoseCoupling = makeMesh('pump_hose_coupling', hoseCouplingGeo, matBrass);
  hoseCoupling.position.set(-L.bodyW * 0.5 + 0.01 * S, L.bodyBotY + 0.28 * S, -0.08 * S);
  animGroup.add(hoseCoupling);
  hoseCouplingGeo.dispose();

  const mainHosePts = [
    [-L.bodyW * 0.5 - 0.05 * S, L.bodyBotY + 0.28 * S, -0.08 * S],
    [-L.bodyW * 0.5 - 0.19 * S, L.bodyBotY + 0.20 * S, -0.10 * S],
    [-L.bodyW * 0.5 - 0.24 * S, L.bodyBotY + 0.06 * S, -0.02 * S],
    [-L.bodyW * 0.5 - 0.19 * S, holsterY - 0.22 * S, 0.05 * S],
    [holsterX - 0.045 * S, holsterY - 0.10 * S, 0.02 * S]
  ];
  const mainHoseGeo = makeTaperedTube(mainHosePts, 0.026 * S, 24, 10, { capEnds: true });
  const mainHose = markNamedPart(makeMesh('pump_main_hose', mainHoseGeo, matHose));
  animGroup.add(mainHose);
  mainHoseGeo.dispose();

  // ---- Left Side (+X): Pipe Supply Port & Optional Rotary Hose Reel ----
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.032 * S], [0.068 * S, 0.036 * S],
    [0.068 * S, 0.13 * S], [0.088 * S, 0.13 * S], [0.088 * S, 0.16 * S], [0, 0.16 * S]
  ], 14);
  const portLeft = markNamedPart(makeMesh('pump_pipe_port_a', flangeGeo, matSteel));
  portLeft.rotation.z = -Math.PI * 0.5;
  portLeft.position.set(L.bodyW * 0.5 - 0.015 * S, L.portY, -0.08 * S);
  animGroup.add(portLeft);

  const portRear = markNamedPart(makeMesh('pump_pipe_port_b', flangeGeo, matSteel));
  portRear.rotation.x = -Math.PI * 0.5;
  portRear.position.set(-0.14 * S, L.portY, -L.bodyD * 0.5 + 0.015 * S);
  animGroup.add(portRear);
  flangeGeo.dispose();

  if (L.hasSideHoseReel) {
    const reelY = L.bodyBotY + L.bodyH * 0.58;
    const reelX = L.bodyW * 0.5 + 0.15 * S;
    makeStrutBetween(
      'pump_reel_bracket_top',
      [L.bodyW * 0.5 - 0.02 * S, reelY + 0.12 * S, 0.02 * S],
      [reelX, reelY, 0.02 * S],
      0.022 * S, matFrame, { parent: animGroup }
    );
    makeStrutBetween(
      'pump_reel_bracket_bot',
      [L.bodyW * 0.5 - 0.02 * S, reelY - 0.12 * S, 0.02 * S],
      [reelX, reelY, 0.02 * S],
      0.022 * S, matFrame, { parent: animGroup }
    );

    const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [reelX, reelY, 0.02 * S], {
      role: 'hose_reel_drum',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const cheekGeo = makeLatheProfile([
      [0, -0.014 * S], [L.rReel, -0.014 * S], [L.rReel, 0.014 * S], [0, 0.014 * S]
    ], 18);
    cheekGeo.rotateZ(-Math.PI * 0.5);
    for (const [ci, cx] of [[1, -0.075 * S], [2, 0.075 * S]]) {
      const cheek = makeMesh(`pump_reel_cheek_${ci}`, cheekGeo, matReelX);
      cheek.position.set(cx, 0, 0);
      rotorPivot.add(cheek);
    }
    cheekGeo.dispose();

    const coreGeo = makeLatheProfile([[0, -0.08 * S], [L.rReel * 0.42, -0.08 * S], [L.rReel * 0.42, 0.08 * S], [0, 0.08 * S]], 14);
    coreGeo.rotateZ(-Math.PI * 0.5);
    rotorPivot.add(makeMesh('pump_reel_core', coreGeo, matFrame));
    coreGeo.dispose();

    const coilGeo = new THREE.TorusGeometry(L.rReel * 0.66, 0.026 * S, 8, 18);
    coilGeo.rotateY(Math.PI * 0.5);
    for (let c = 0; c < 3; c++) {
      const coil = makeMesh(`pump_reel_hose_coil_${c + 1}`, coilGeo, matHose);
      coil.position.set((-0.05 + c * 0.05) * S, 0, 0);
      rotorPivot.add(coil);
    }
    coilGeo.dispose();

    const crankArm = makeMesh('pump_reel_crank_arm', makeRoundedBox(0.024 * S, 0.14 * S, 0.028 * S, 0.006 * S, 1, 2.5), matBrass);
    crankArm.position.set(0.105 * S, 0.055 * S, 0);
    const crankKnob = makeMesh('pump_reel_crank_knob', makeRoundedBox(0.068 * S, 0.028 * S, 0.028 * S, 0.008 * S, 1, 2.5), matBody);
    crankKnob.position.set(0.145 * S, 0.115 * S, 0);
    rotorPivot.add(crankArm, crankKnob);
  } else {
    const sideManifoldGeo = makeRecessedPanel(0.055 * S, 0.36 * S, 0.24 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' });
    const sideManifold = markNamedPart(makeMesh('pump_side_manifold', sideManifoldGeo, matFrame));
    sideManifold.position.set(L.bodyW * 0.5 + 0.012 * S, L.bodyBotY + L.bodyH * 0.58, 0.02 * S);
    animGroup.add(sideManifold);
    sideManifoldGeo.dispose();
  }

  // ---- Back (-Z) 4-View Polish: Service Hatch, Radiator Fins & Nitrogen Purge Tank ----
  const rearHatchGeo = makeRecessedPanel(0.42 * S, 0.46 * S, 0.048 * S, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('pump_rear_hatch', rearHatchGeo, matFrame));
  rearHatch.position.set(-0.08 * S, L.bodyBotY + L.bodyH * 0.62, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const finGeo = makeRoundedBox(0.34 * S, 0.024 * S, 0.045 * S, 0.006 * S, 1, 2.5);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`pump_rear_fin_${f + 1}`, finGeo, matSteel);
    fin.position.set(-0.08 * S, L.bodyBotY + L.bodyH * 0.50 + f * 0.085 * S, -L.bodyD * 0.5 - 0.026 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.92, 0], [L.rTank, 0.04 * S], [L.rTank, 0.56 * S],
    [L.rTank * 0.65, 0.65 * S], [0.028 * S, 0.69 * S], [0.028 * S, 0.74 * S], [0, 0.74 * S]
  ], 14);
  const purgeTank = markNamedPart(makeMesh('pump_nitrogen_tank', tankGeo, matTank));
  purgeTank.position.set(0.24 * S, L.baseH - 0.01 * S, -L.bodyD * 0.5 - L.rTank - 0.018 * S);
  animGroup.add(purgeTank);
  tankGeo.dispose();

  const tankBandGeo = new THREE.TorusGeometry(L.rTank + 0.010 * S, 0.012 * S, 6, 16);
  tankBandGeo.rotateX(Math.PI * 0.5);
  for (const [ti, ty] of [[1, 0.18 * S], [2, 0.46 * S]]) {
    const band = makeMesh(`pump_tank_strap_${ti}`, tankBandGeo, matSteel);
    band.position.set(0.24 * S, L.baseH + ty, -L.bodyD * 0.5 - L.rTank - 0.018 * S);
    animGroup.add(band);
  }
  tankBandGeo.dispose();

  // ---- Optional Overhead Pit-Lane Swivel Boom (Hero Asymmetry) ----
  if (L.hasOverheadBoom) {
    const mastX = 0.22 * S;
    const mastZ = -0.10 * S;
    const mastH = L.boomMastY - (L.crownTopY - 0.02 * S);
    const mastGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.072 * S, 0.04 * S],
      [0.048 * S, 0.06 * S], [0.044 * S, mastH], [0.062 * S, mastH], [0, mastH]
    ], 14);
    const mastMesh = markNamedPart(makeMesh('pump_boom_mast', mastGeo, matFrame));
    mastMesh.position.set(mastX, L.crownTopY - 0.02 * S, mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const turretYaw = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [mastX, L.boomMastY, mastZ], {
      role: 'boom_swivel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-120, 120] }
    }));

    const swivelHeadGeo = makeRoundedBox(0.15 * S, 0.13 * S, 0.15 * S, 0.020 * S, 1, smooth);
    turretYaw.add(makeMesh('pump_boom_swivel_head', swivelHeadGeo, matBrass));
    swivelHeadGeo.dispose();

    const boomArmPts = [
      [0, 0.02 * S, 0],
      [-0.22 * S, 0.12 * S, 0.22 * S],
      [-0.58 * S, 0.14 * S, 0.44 * S],
      [-0.78 * S, 0.06 * S, 0.50 * S]
    ];
    const boomArmGeo = makeTaperedTube(boomArmPts, [0.040 * S, 0.036 * S, 0.032 * S, 0.026 * S], 18, 10, { capEnds: true });
    turretYaw.add(markNamedPart(makeMesh('pump_boom_arm', boomArmGeo, matSteel)));
    boomArmGeo.dispose();

    const lampBarGeo = makeRoundedBox(0.32 * S, 0.042 * S, 0.085 * S, 0.010 * S, 1, 2.5);
    const lampBar = makeMesh('pump_boom_lamp_housing', lampBarGeo, matFrame);
    lampBar.position.set(-0.42 * S, 0.095 * S, 0.34 * S);
    lampBar.rotation.y = -0.58;
    const lampStripGeo = makeRoundedBox(0.28 * S, 0.016 * S, 0.052 * S, 0.004 * S, 1, 2.5);
    const lampStrip = makeMesh('pump_boom_lamp_led', lampStripGeo, matGlow, false);
    lampStrip.position.set(-0.42 * S, 0.072 * S, 0.34 * S);
    lampStrip.rotation.y = -0.58;
    turretYaw.add(lampBar, lampStrip);
    lampBarGeo.dispose();
    lampStripGeo.dispose();

    const dropHosePts = [
      [-0.78 * S, 0.05 * S, 0.50 * S],
      [-0.82 * S, -0.20 * S, 0.52 * S],
      [-0.76 * S, -0.46 * S, 0.48 * S]
    ];
    const dropHoseGeo = makeTaperedTube(dropHosePts, 0.022 * S, 14, 8, { capEnds: true });
    turretYaw.add(makeMesh('pump_boom_drop_hose', dropHoseGeo, matHose));
    dropHoseGeo.dispose();

    const dropCouplingGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.032 * S, 0.07 * S], [0.020 * S, 0.09 * S], [0, 0.09 * S]], 10);
    const dropCoupling = makeMesh('pump_boom_drop_coupler', dropCouplingGeo, matBrass);
    dropCoupling.position.set(-0.76 * S, -0.54 * S, 0.48 * S);
    turretYaw.add(dropCoupling);
    dropCouplingGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('port_a', animGroup, [L.bodyW * 0.5 + 0.145 * S, L.portY, -0.08 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-0.14 * S, L.portY, -L.bodyD * 0.5 - 0.145 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('nozzle_dock', animGroup, [holsterX - 0.05 * S, holsterY, 0.02 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_pump_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([cabinetMesh, crownMesh], {
    name: 'col_pump_cabinet',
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