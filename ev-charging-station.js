// Asset: ev_charging_station | Pack: green_energy | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (rear cooling turbine + dual CCS fast chargers + optional solar canopy)
// Proportions: 2.05m industrial DC fast-charging monolith on chamfered concrete plinth with protective bollards

export const meta = {
  id: 'ev_charging_station',
  name: 'EV Fast Charging Station',
  pack: 'green_energy',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'ev_charging_dock', 'night_illuminated'],
  sceneTags: ['ev', 'charger', 'green_energy', 'solar', 'electric', 'station', 'machinery', 'modern'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear left armored AC grid conduit flange',
    port_b: 'Rear right liquid-cooling / grid conduit flange',
    top_beacon_fx: 'Top status crown mount for charging indicator VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'eco_white',
      options: ['eco_white', 'cyber_graphite', 'solar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stationHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.05,
      min: 1.70,
      max: 2.30,
      step: 0.05
    },
    hasSolarCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDualCharger: {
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
      label: 'Dual Solar Fast Charger',
      values: { colorway: 'eco_white', accentColor: '', stationHeight: 2.05, hasSolarCanopy: true, hasDualCharger: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Pedestal',
      values: { colorway: 'cyber_graphite', accentColor: '', stationHeight: 1.70, hasSolarCanopy: false, hasDualCharger: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Solar Fleet Hub',
      values: { colorway: 'solar_amber', accentColor: '', stationHeight: 2.30, hasSolarCanopy: true, hasDualCharger: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Active Cyber Hub',
      values: { colorway: 'cyber_graphite', accentColor: '#00E5FF', stationHeight: 2.05, hasSolarCanopy: true, hasDualCharger: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Dual Station',
      values: { colorway: 'eco_white', accentColor: '#FF9E2C', stationHeight: 1.95, hasSolarCanopy: false, hasDualCharger: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'solar_panel_array',
    'battery_storage_cabinet',
    'electric_compact_car',
    'smart_grid_transformer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['eco_white', 'cyber_graphite', 'solar_amber'], 'eco_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stationHeight = clamp(options.stationHeight, 1.70, 2.30, 2.05);
  const hasSolarCanopy = options.hasSolarCanopy !== undefined ? Boolean(options.hasSolarCanopy) : true;
  const hasDualCharger = options.hasDualCharger !== undefined ? Boolean(options.hasDualCharger) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, stationHeight, hasSolarCanopy, hasDualCharger, nightMode, scale: scaleVal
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
    eco_white:      { body: '#E6EDF3', frame: '#2E3642', trim: '#3FB950', bollard: '#E2B93B', glow: '#00E676', concrete: '#727A85' },
    cyber_graphite: { body: '#343C48', frame: '#1F242D', trim: '#7F8FA6', bollard: '#00B8D4', glow: '#00E5FF', concrete: '#5E6670' },
    solar_amber:    { body: '#DCE3EA', frame: '#2B323C', trim: '#E59A28', bollard: '#F2A922', glow: '#FF9E2C', concrete: '#6F7680' }
  };
  const pal = PALETTES[colorway] || PALETTES.eco_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = 1.48 * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.06 * S;
  const collarH = 0.08 * S;
  const pylonW = 0.78 * S;
  const pylonD = 0.48 * S;
  const pylonH = Math.max(1.25 * S, stationHeight * S - plinthH - collarH - 0.08 * S);
  const pylonBaseY = plinthH + collarH;
  const pylonTopY = pylonBaseY + pylonH;
  const screenY = pylonBaseY + pylonH * 0.62;
  const fanY = pylonBaseY + pylonH * 0.44;
  const rFan = 0.175 * S;
  const rBollard = 0.052 * S;
  const rCable = 0.022 * S;
  const rFlange = 0.072 * S;
  const rEstop = 0.032 * S;
  const canopyY = pylonTopY + 0.34 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, collarH,
    pylonW, pylonD, pylonH, pylonBaseY, pylonTopY,
    screenY, fanY, rFan, rBollard, rCable, rFlange, rEstop, canopyY,
    hasSolarCanopy, hasDualCharger
  });

  const matConcrete = makeMat('mat_ev_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02
  });
  const matBody = makeMat('mat_ev_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.36,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_ev_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matTrim = makeMat('mat_ev_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBollard = makeMat('mat_ev_bollard', 'metal_hardware', {
    color: pal.bollard, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82
  });
  const matRotor = makeMat('mat_ev_rotor', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matRubber = makeMat('mat_ev_rubber', 'secondary_trim', {
    color: '#222730', roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matSolar = makeMat('mat_ev_solar', 'secondary_trim', {
    color: '#152A4A', roughness: 0.16, metalness: 0.36, hdrMetalness: 0.55
  });
  const matEstop = makeMat('mat_ev_estop', 'cloth_accent', {
    color: '#D9383A', roughness: 0.34, metalness: 0.08
  });
  const matGlass = makeMat('mat_ev_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_ev_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_ev_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#152232';
    ctx2d.fillRect(24, 24, w - 48, 64);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DC ULTRA-FAST 350kW', w * 0.5, 66, w - 72);

    ctx2d.strokeStyle = '#1E3148';
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, 108, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 22;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.46, 108, -Math.PI * 0.5, Math.PI * 1.12);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('82%', w * 0.5, h * 0.49, 170);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('CHARGING ACTIVE', w * 0.5, h * 0.74, w - 80);

    ctx2d.fillStyle = '#1A2B3F';
    ctx2d.fillRect(48, h - 98, w - 96, 54);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('TAP RFID CARD OR APP', w * 0.5, h - 64, w - 120);
  }, {
    width: 512, height: 512, roughness: 0.24, metalness: 0.05, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_ev_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(10, 10, w - 20, 34);
    ctx2d.fillStyle = '#151920';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HIGH VOLTAGE 800V DC', w * 0.5, 35, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SERVICE ACCESS ONLY', w * 0.5, 78, w - 36);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, { width: 256, height: 112, roughness: 0.44, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.eco_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ev_concrete) matByName.mat_ev_concrete.color.set(p.concrete);
    if (matByName.mat_ev_body) matByName.mat_ev_body.color.set(p.body);
    if (matByName.mat_ev_frame) matByName.mat_ev_frame.color.set(p.frame);
    if (matByName.mat_ev_trim) matByName.mat_ev_trim.color.set(p.trim);
    if (matByName.mat_ev_bollard) matByName.mat_ev_bollard.color.set(p.bollard);
    if (matByName.mat_ev_glow) {
      matByName.mat_ev_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ev_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_ev_glow, gHex, 1.55);
    }
    if (matByName.mat_ev_screen_decal) {
      setDayEmissive(matByName.mat_ev_screen_decal, gHex, 0.28);
      setNightEmissive(matByName.mat_ev_screen_decal, gHex, 1.15);
    }
  });

  // 1. Concrete Foundation Plinth, Anchor Bolts & Protective Steel Bollards
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, 2.45);
  const plinth = markNamedPart(makeMesh('ev_concrete_plinth', plinthGeo, matConcrete));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.14 * S, L.collarH + 0.02 * S, L.pylonD + 0.14 * S, 0.024 * S, 2, 2.5));
  const collar = markNamedPart(makeMesh('ev_pedestal_collar', collarGeo, matFrame));
  collar.position.set(0, L.plinthH + L.collarH * 0.5 - 0.01 * S, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  const boltGeo = makeRoundedBox(0.044 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`ev_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matRotor);
      bolt.position.set(sx * (L.pylonW * 0.5 + 0.022 * S), L.plinthH + 0.011 * S, sz * (L.pylonD * 0.5 + 0.022 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const bollardGeo = makeLatheProfile([
    [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.028 * S],
    [L.rBollard, 0.042 * S], [L.rBollard, 0.52 * S], [L.rBollard * 0.72, 0.56 * S], [0, 0.575 * S]
  ], 12);
  const bollardRingGeo = makeLatheProfile([
    [L.rBollard * 1.04, 0], [L.rBollard * 1.09, 0.005 * S], [L.rBollard * 1.09, 0.055 * S], [L.rBollard * 1.04, 0.06 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.plinthW * 0.5 - 0.14 * S);
    const bz = L.plinthD * 0.5 - 0.14 * S;
    const bollard = markNamedPart(makeMesh(`ev_bollard_${tag}`, bollardGeo, matBollard));
    bollard.position.set(bx, L.plinthH - 0.015 * S, bz);
    animGroup.add(bollard);

    const bRing = makeMesh(`ev_bollard_collar_${tag}`, bollardRingGeo, matFrame);
    bRing.position.set(bx, L.plinthH + 0.38 * S, bz);
    animGroup.add(bRing);
  }
  bollardGeo.dispose();
  bollardRingGeo.dispose();

  // 2. Primary Tapered Pylon Shell, Side Cheeks, Status Strips & Crown
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH, L.pylonD, 0.052 * S, 2, 2.35, 0.94));
  const pylon = markNamedPart(makeMesh('ev_main_pylon', pylonGeo, matBody));
  pylon.position.set(0, L.pylonBaseY + L.pylonH * 0.5 - 0.015 * S, 0);
  animGroup.add(pylon);
  pylonGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.pylonH * 0.94, L.pylonD * 0.80, 0.018 * S, 2, 2.4));
  const stripGeo = makeRoundedBox(0.022 * S, L.pylonH * 0.72, 0.026 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`ev_side_cheek_${tag}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.pylonW * 0.5 - 0.012 * S), L.pylonBaseY + L.pylonH * 0.48, 0);
    animGroup.add(cheek);

    const strip = makeMesh(`ev_status_strip_${tag}`, stripGeo, matGlow, false);
    strip.position.set(sx * (L.pylonW * 0.5 + 0.010 * S), L.pylonBaseY + L.pylonH * 0.54, L.pylonD * 0.36);
    animGroup.add(strip);
  }
  cheekGeo.dispose();
  stripGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.98, 0.095 * S, L.pylonD * 0.96, 0.028 * S, 2, 2.3));
  const crown = markNamedPart(makeMesh('ev_crown_cap', crownGeo, matFrame));
  crown.position.set(0, L.pylonTopY + 0.02 * S, 0);
  animGroup.add(crown);
  crownGeo.dispose();

  const beaconGeo = makeRoundedBox(L.pylonW * 0.62, 0.042 * S, L.pylonD * 0.42, 0.016 * S, 2, 2.2);
  const beacon = markNamedPart(makeMesh('ev_top_beacon', beaconGeo, matGlow, false));
  beacon.position.set(0, L.pylonTopY + 0.072 * S, 0);
  animGroup.add(beacon);
  beaconGeo.dispose();

  // 3. Front Interactive Interface: Recessed Screen, Glass, RFID Pad, E-Stop & Service Hatch
  const screenW = L.pylonW * 0.68;
  const screenH = 0.50 * S;
  const screenBayD = 0.068 * S;
  const screenBayGeo = makeRecessedPanel(screenW, screenH, screenBayD, 0.042 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const screenBay = markNamedPart(makeMesh('ev_screen_bay', screenBayGeo, matFrame));
  screenBay.position.set(0, L.screenY, L.pylonD * 0.5 + 0.012 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  mountSurfaceDecal('ev_screen_display', screenBay, matScreenDecal, [screenW - 0.095 * S, screenH - 0.095 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.026 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW - 0.088 * S, screenH - 0.088 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const screenGlass = makeMesh('ev_screen_glass', glassGeo, matGlass, false);
  screenGlass.position.set(0, L.screenY, L.pylonD * 0.5 + screenBayD * 0.5 + 0.004 * S);
  animGroup.add(screenGlass);
  glassGeo.dispose();

  const rfidY = L.screenY - screenH * 0.5 - 0.13 * S;
  const rfidPadGeo = makeRoundedBox(0.18 * S, 0.12 * S, 0.036 * S, 0.010 * S, 2, 2.4);
  const rfidPad = markNamedPart(makeMesh('ev_rfid_pad', rfidPadGeo, matFrame));
  rfidPad.position.set(-0.12 * S, rfidY, L.pylonD * 0.5 + 0.008 * S);
  animGroup.add(rfidPad);
  rfidPadGeo.dispose();

  const rfidRingGeo = new THREE.TorusGeometry(0.036 * S, 0.006 * S, 8, 16);
  const rfidRing = makeMesh('ev_rfid_ring', rfidRingGeo, matGlow, false);
  rfidRing.position.set(-0.12 * S, rfidY, L.pylonD * 0.5 + 0.028 * S);
  animGroup.add(rfidRing);
  rfidRingGeo.dispose();

  const estopBaseGeo = makeRoundedBox(0.105 * S, 0.105 * S, 0.038 * S, 0.010 * S, 1, 2.5);
  const estopBase = makeMesh('ev_estop_base', estopBaseGeo, matBollard);
  estopBase.position.set(0.15 * S, rfidY, L.pylonD * 0.5 + 0.008 * S);
  animGroup.add(estopBase);
  estopBaseGeo.dispose();

  const estopBtnGeo = makeLatheProfile([
    [0, 0], [L.rEstop * 0.55, 0], [L.rEstop * 0.55, 0.020 * S],
    [L.rEstop, 0.024 * S], [L.rEstop, 0.044 * S], [L.rEstop * 0.72, 0.052 * S], [0, 0.054 * S]
  ], 12);
  estopBtnGeo.rotateX(Math.PI * 0.5);
  const estopBtn = markNamedPart(makeMesh('ev_estop_button', estopBtnGeo, matEstop));
  estopBtn.position.set(0.15 * S, rfidY, L.pylonD * 0.5 + 0.024 * S);
  animGroup.add(estopBtn);
  estopBtnGeo.dispose();

  const hatchH = L.pylonH * 0.28;
  const hatchY = L.pylonBaseY + hatchH * 0.5 + 0.07 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.72, hatchH, 0.032 * S, 0.010 * S, 1, 2.5));
  const hatch = markNamedPart(makeMesh('ev_service_hatch', hatchGeo, matFrame));
  hatch.position.set(0, hatchY, L.pylonD * 0.5 + 0.008 * S);
  animGroup.add(hatch);
  hatchGeo.dispose();

  mountSurfaceDecal('ev_hazard_stencil', hatch, matHazardDecal, [L.pylonW * 0.52, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rear Industrial Cooling Turbine (`rotor_pivot`), Heatsink Louvers & Grid Conduit Ports
  const fanZ = -L.pylonD * 0.5 - 0.024 * S;
  const shroudGeo = makeLatheProfile([
    [L.rFan * 1.02, 0], [L.rFan * 1.24, 0], [L.rFan * 1.24, 0.075 * S],
    [L.rFan * 1.08, 0.090 * S], [L.rFan * 1.02, 0.082 * S], [L.rFan * 1.02, 0]
  ], 18);
  shroudGeo.rotateX(-Math.PI * 0.5);
  const coolerShroud = markNamedPart(makeMesh('ev_cooler_shroud', shroudGeo, matFrame));
  coolerShroud.position.set(0, L.fanY, -L.pylonD * 0.5 + 0.015 * S);
  animGroup.add(coolerShroud);
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.fanY, fanZ], {
    role: 'cooling_fan',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.032 * S], [0.056 * S, -0.032 * S], [0.056 * S, 0.022 * S], [0.042 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('ev_cooling_fan_hub', hubGeo, matRotor)));
  hubGeo.dispose();

  const bladeGeo = makeRoundedBox(0.056 * S, L.rFan * 0.78, 0.012 * S, 0.004 * S, 1, 2.4);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`ev_cooling_blade_${b + 1}`, bladeGeo, matRotor);
    const rMid = L.rFan * 0.54;
    blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
    blade.rotation.set(0.32 * Math.cos(ang), 0.32 * Math.sin(ang), ang - Math.PI * 0.5);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const guardRingGeo = new THREE.TorusGeometry(L.rFan * 0.88, 0.008 * S, 6, 18);
  const guardRing = makeMesh('ev_fan_guard_ring', guardRingGeo, matFrame);
  guardRing.position.set(0, L.fanY, fanZ - 0.048 * S);
  animGroup.add(guardRing);
  guardRingGeo.dispose();

  const louverGeo = makeRoundedBox(L.pylonW * 0.68, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`ev_rear_louver_${i + 1}`, louverGeo, matFrame);
    louver.position.set(0, L.fanY + L.rFan + 0.14 * S + i * 0.085 * S, -L.pylonD * 0.5 - 0.012 * S);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rFlange * 1.38, 0], [L.rFlange * 1.38, 0.028 * S],
    [L.rFlange, 0.028 * S], [L.rFlange, 0.11 * S], [0, 0.11 * S]
  ], 14);
  flangeGeo.rotateX(-Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const flange = markNamedPart(makeMesh(`ev_conduit_flange_${tag}`, flangeGeo, matFrame));
    flange.position.set(sx * 0.22 * S, L.pylonBaseY + 0.16 * S, -L.pylonD * 0.5 + 0.01 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // 5. Charging Holsters, Coiled CCS Cables & Connector Handles (Single or Dual)
  const chargerSides = L.hasDualCharger ? [-1, 1] : [-1];
  const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.22 * S, 0.15 * S, 0.018 * S, 2, 2.4));
  const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.15 * S, 0.11 * S, 0.014 * S, 2, 2.3));
  const plugGripGeo = makeRoundedBox(0.048 * S, 0.13 * S, 0.046 * S, 0.012 * S, 1, 2.3);
  const plugCollarGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.048 * S], [0, 0.048 * S]], 10);

  for (const sx of chargerSides) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideX = sx * (L.pylonW * 0.5);
    const holsterY = L.pylonBaseY + L.pylonH * 0.52;

    const holster = markNamedPart(makeMesh(`ev_holster_${tag}`, holsterGeo, matFrame));
    holster.position.set(sideX + sx * 0.052 * S, holsterY, 0.02 * S);
    animGroup.add(holster);

    const plugBody = markNamedPart(makeMesh(`ev_plug_body_${tag}`, plugBodyGeo, matTrim));
    plugBody.position.set(sideX + sx * 0.072 * S, holsterY + 0.02 * S, 0.05 * S);
    plugBody.rotation.x = -0.22;
    animGroup.add(plugBody);

    const plugGrip = makeMesh(`ev_plug_grip_${tag}`, plugGripGeo, matRubber);
    plugGrip.position.set(sideX + sx * 0.072 * S, holsterY - 0.095 * S, 0.095 * S);
    plugGrip.rotation.x = 0.26;
    animGroup.add(plugGrip);

    const gland = makeMesh(`ev_cable_gland_${tag}`, plugCollarGeo, matRotor);
    gland.rotation.z = -sx * Math.PI * 0.5;
    gland.position.set(sideX + sx * 0.012 * S, L.pylonBaseY + L.pylonH * 0.80, -0.02 * S);
    animGroup.add(gland);

    const cablePts = [
      [sideX + sx * 0.02 * S, L.pylonBaseY + L.pylonH * 0.80, -0.02 * S],
      [sideX + sx * 0.18 * S, L.pylonBaseY + L.pylonH * 0.68, -0.04 * S],
      [sideX + sx * 0.25 * S, L.pylonBaseY + L.pylonH * 0.34, 0.01 * S],
      [sideX + sx * 0.19 * S, L.pylonBaseY + L.pylonH * 0.16, 0.09 * S],
      [sideX + sx * 0.11 * S, holsterY - 0.20 * S, 0.12 * S],
      [sideX + sx * 0.072 * S, holsterY - 0.14 * S, 0.105 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 24, 8, { profile: 'round', capEnds: true });
    const cable = markNamedPart(makeMesh(`ev_charge_cable_${tag}`, cableGeo, matRubber));
    animGroup.add(cable);
    cableGeo.dispose();

    const boomAnchorA = [sideX + sx * 0.01 * S, L.pylonTopY - 0.05 * S, -0.02 * S];
    const boomAnchorB = [sideX + sx * 0.17 * S, L.pylonBaseY + L.pylonH * 0.72, -0.03 * S];
    makeStrutBetween(`ev_cable_retractor_${tag}`, boomAnchorA, boomAnchorB, 0.016 * S, matFrame, { embed: 0.015 * S, parent: animGroup });
  }
  holsterGeo.dispose();
  plugBodyGeo.dispose();
  plugGripGeo.dispose();
  plugCollarGeo.dispose();

  // Asymmetric Side Intake Grille when Single Charger is active
  if (!L.hasDualCharger) {
    const intakeGeo = makeRecessedPanel(0.05 * S, L.pylonH * 0.42, L.pylonD * 0.56, 0.032 * S, 0.024 * S, 0.008 * S, { upAxis: '+x' });
    const intake = markNamedPart(makeMesh('ev_side_intake_grille', intakeGeo, matFrame));
    intake.position.set(L.pylonW * 0.5 + 0.014 * S, L.pylonBaseY + L.pylonH * 0.50, 0);
    animGroup.add(intake);
    intakeGeo.dispose();
  }

  // 6. Optional Cantilevered Solar Canopy Roof
  const canopyGroup = [];
  if (L.hasSolarCanopy) {
    const canopyW = L.plinthW * 1.18;
    const canopyD = L.plinthD * 1.32;
    const postZ = -L.plinthD * 0.5 + 0.14 * S;

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.pylonW * 0.5 + 0.14 * S);
      const post = makeStrutBetween(
        `ev_canopy_post_${tag}`,
        [px, L.plinthH - 0.015 * S, postZ],
        [px, L.canopyY + 0.04 * S, postZ + 0.06 * S],
        [0.048 * S, 0.040 * S],
        matFrame,
        { embed: 0.02 * S, parent: animGroup }
      );
      canopyGroup.push(post);

      const brace = makeStrutBetween(
        `ev_canopy_brace_${tag}`,
        [px, L.canopyY - 0.28 * S, postZ + 0.04 * S],
        [px, L.canopyY + 0.03 * S, 0.24 * S],
        0.026 * S,
        matFrame,
        { embed: 0.02 * S, parent: animGroup }
      );
      canopyGroup.push(brace);
    }

    const roofFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.075 * S, canopyD, 0.022 * S, 2, 2.4));
    const roofFrame = markNamedPart(makeMesh('ev_canopy_frame', roofFrameGeo, matFrame));
    roofFrame.position.set(0, L.canopyY + 0.05 * S, 0.06 * S);
    roofFrame.rotation.x = 0.09;
    animGroup.add(roofFrame);
    canopyGroup.push(roofFrame);
    roofFrameGeo.dispose();

    const solarTileGeo = makeRoundedBox(canopyW * 0.44, 0.020 * S, canopyD * 0.84, 0.006 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const tile = makeMesh(`ev_solar_panel_${sx > 0 ? 'l' : 'r'}`, solarTileGeo, matSolar);
      tile.position.set(sx * (canopyW * 0.24), L.canopyY + 0.094 * S, 0.06 * S);
      tile.rotation.x = 0.09;
      animGroup.add(tile);
      canopyGroup.push(tile);
    }
    solarTileGeo.dispose();

    const downlightGeo = makeRoundedBox(canopyW * 0.56, 0.018 * S, 0.075 * S, 0.006 * S, 1, 2.4);
    const downlight = makeMesh('ev_canopy_downlight', downlightGeo, matGlow, false);
    downlight.position.set(0, L.canopyY + 0.004 * S, 0.14 * S);
    downlight.rotation.x = 0.09;
    animGroup.add(downlight);
    downlightGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-0.22 * S, L.pylonBaseY + 0.16 * S, -L.pylonD * 0.5 - 0.10 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [0.22 * S, L.pylonBaseY + 0.16 * S, -L.pylonD * 0.5 - 0.10 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_beacon_fx', animGroup, [0, L.pylonTopY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([plinth, collar, pylon, crown], {
    name: 'col_ev_station_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  if (L.hasSolarCanopy && canopyGroup.length > 0) {
    addAutoCollider(canopyGroup, {
      name: 'col_ev_solar_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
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