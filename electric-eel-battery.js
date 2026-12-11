// Asset: electric_eel_battery | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Bio-electric eel containment cell
// Features: coiled vinyl eel in glass chamber, voltage gauge decal, hinged cap, breaker lever

export const meta = {
  id: 'electric_eel_battery',
  name: 'Electric Eel Battery',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'power_source', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'battery', 'bioelectric', 'eel', 'generator', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside bio-containment chamber for eel specimen or energy core',
    top_stack: 'Top center of battery cap for stacking cells or telemetry relays',
    slot_1: 'Left copper terminal post for high-voltage cable attachment',
    slot_2: 'Right copper terminal post for high-voltage cable attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_lab',
      options: ['copper_lab', 'abyssal_cobalt', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.60,
      max: 1.05,
      step: 0.05
    },
    cageGuardRails: {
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
      min: 0.70,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Copper Lab Eel Cell',
      values: { colorway: 'copper_lab', accentColor: '', tankHeight: 0.78, cageGuardRails: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Uncaged Cell',
      values: { colorway: 'abyssal_cobalt', accentColor: '', tankHeight: 0.60, cageGuardRails: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Hazard Dynamo',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 1.05, cageGuardRails: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Overcharged Night Cell',
      values: { colorway: 'abyssal_cobalt', accentColor: '#00E5FF', tankHeight: 0.85, cageGuardRails: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Open-Cap Cell',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', tankHeight: 0.95, cageGuardRails: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'copper_tesla_relay',
    'bio_fluid_siphon_pump',
    'analog_voltage_console',
    'insulated_power_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeLightningBoltGeo, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_lab', 'abyssal_cobalt', 'hazard_amber'], 'copper_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.60, 1.05, 0.78);
  const cageGuardRails = options.cageGuardRails !== undefined ? Boolean(options.cageGuardRails) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.70, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, cageGuardRails, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    copper_lab: {
      body: '#3C5E68', trim: '#D49A4A', iron: '#353C46', rubber: '#262B32',
      eel: '#23687A', plasma: '#00E5FF', grip: '#D9433B', ceramic: '#E8E3D5', glass: '#9CE4FA'
    },
    abyssal_cobalt: {
      body: '#2C4268', trim: '#B8C4D0', iron: '#2A313C', rubber: '#1F242B',
      eel: '#2B5B94', plasma: '#38F2FF', grip: '#FF5A5F', ceramic: '#DDE7F0', glass: '#8FD3F4'
    },
    hazard_amber: {
      body: '#D4942A', trim: '#C77E38', iron: '#333840', rubber: '#23272D',
      eel: '#2E6B5E', plasma: '#FFAA2C', grip: '#C93B4B', ceramic: '#F2EAD9', glass: '#B5E8F7'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_lab;
  const plasmaHex = resolveHex(accentColor, pal.plasma);

  const S = scaleVal;
  const footH = 0.030 * S;
  const baseH = 0.165 * S;
  const rBase = 0.245 * S;
  const rTank = 0.172 * S;
  const tankH = tankHeight * 0.62 * S;
  const tankBotY = footH + baseH;
  const tankTopY = tankBotY + tankH;
  const collarH = 0.088 * S;
  const rCollar = rTank * 1.15;
  const lidHingeY = tankTopY + collarH;
  const lidHingeZ = -rCollar * 0.96;
  const lidH = 0.072 * S;
  const rGauge = 0.044 * S;
  const rCathode = 0.020 * S;

  const L = strictLayout({
    S, footH, baseH, rBase, rTank, tankH, tankBotY, tankTopY,
    collarH, rCollar, lidHingeY, lidHingeZ, lidH, rGauge, rCathode,
    cageGuardRails
  });

  const matBody = makeMat('mat_eel_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_eel_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matIron = makeMat('mat_eel_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_eel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_eel_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.22, metalness: 0.06
  });
  const matGrip = makeMat('mat_eel_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.42, metalness: 0.05
  });
  const matEelSkin = makeMat('mat_eel_skin', 'organic_skin', {
    color: pal.eel, roughness: 0.42, metalness: 0.06, microKind: 'scales'
  });
  const matGlass = makeMat('mat_eel_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide, renderOrder: 6
  });
  const matPlasma = makeMat('mat_eel_plasma', 'emissive_core', {
    color: plasmaHex, roughness: 0.14, metalness: 0.10,
    emissive: plasmaHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: plasmaHex, dayEmissiveIntensity: 0.42,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_eel_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#333840';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.75, Math.PI * 1.45);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.45, Math.PI * 1.90);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D93B3B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.90, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.54, cy - rad * 0.34);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D9433B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#222830';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('850V', cx, cy + rad * 0.52, rad * 1.2);
  }, {
    size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08,
    dayEmissive: '#223844', dayEmissiveIntensity: 0.12,
    nightEmissive: plasmaHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
  });

  const matPlateDecal = makeCanvasDecal('mat_eel_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D49A4A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.fillRect(16, 16, w - 32, 18);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EEL-CELL 09', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_lab;
    const pHex = rHex(applied.accentColor, p.plasma);
    if (matByName.mat_eel_body) matByName.mat_eel_body.color.set(p.body);
    if (matByName.mat_eel_trim) matByName.mat_eel_trim.color.set(p.trim);
    if (matByName.mat_eel_iron) matByName.mat_eel_iron.color.set(p.iron);
    if (matByName.mat_eel_rubber) matByName.mat_eel_rubber.color.set(p.rubber);
    if (matByName.mat_eel_ceramic) matByName.mat_eel_ceramic.color.set(p.ceramic);
    if (matByName.mat_eel_grip) matByName.mat_eel_grip.color.set(p.grip);
    if (matByName.mat_eel_skin) matByName.mat_eel_skin.color.set(p.eel);
    if (matByName.mat_eel_glass) matByName.mat_eel_glass.color.set(p.glass);
    if (matByName.mat_eel_plasma) {
      matByName.mat_eel_plasma.color.set(pHex);
      setDayEmissive(matByName.mat_eel_plasma, pHex, 0.42);
      setNightEmissive(matByName.mat_eel_plasma, pHex, 1.55);
    }
    if (matByName.mat_eel_gauge_decal) {
      setDayEmissive(matByName.mat_eel_gauge_decal, '#223844', 0.12);
      setNightEmissive(matByName.mat_eel_gauge_decal, pHex, 0.72);
    }
  });

  // 1. Primary Base Housing & Shock-Absorber Feet
  const footGeo = makeRoundedBox(0.088 * S, L.footH + 0.014 * S, 0.088 * S, 0.014 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`battery_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * L.rBase * 0.66, (L.footH + 0.014 * S) * 0.5, sz * L.rBase * 0.66);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase, 0.018 * S],
    [L.rBase, L.baseH * 0.36],
    [L.rBase * 0.92, L.baseH * 0.48],
    [L.rBase * 0.88, L.baseH * 0.86],
    [L.rCollar * 1.02, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 24));
  const baseMesh = markNamedPart(makeMesh('battery_base_housing', baseGeo, matBody));
  baseMesh.position.set(0, L.footH, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, 0], [L.rBase * 1.03, 0], [L.rBase * 1.03, 0.022 * S], [L.rBase * 0.98, 0.028 * S], [0, 0.028 * S]
  ], 24);
  const baseRing = makeMesh('battery_base_bumper', baseRingGeo, matRubber);
  baseRing.position.set(0, L.footH + 0.008 * S, 0);
  animGroup.add(baseRing);
  baseRingGeo.dispose();

  // Front Control Console, Circular Voltage Gauge & Hazard Nameplate
  const consoleW = 0.21 * S;
  const consoleH = 0.132 * S;
  const consoleD = 0.068 * S;
  const consoleGeo = bakeConvexEdgeHighlight(makeRecessedPanel(consoleW, consoleH, consoleD, 0.018 * S, 0.022 * S, 0.008 * S, { face: '+z' }));
  const consoleMesh = markNamedPart(makeMesh('front_control_bay', consoleGeo, matIron));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.54, L.rBase * 0.82);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [L.rGauge * 1.18, -0.012 * S], [L.rGauge * 1.18, 0.012 * S],
    [L.rGauge * 1.02, 0.018 * S], [L.rGauge * 0.96, 0.010 * S], [0, 0.010 * S]
  ], 20));
  const gaugeBezel = markNamedPart(makeMesh('voltage_gauge_bezel', gaugeBezelGeo, matTrim));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(-0.044 * S, L.footH + L.baseH * 0.56, L.rBase * 0.82 + consoleD * 0.42);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const gaugeBackGeo = makeLatheProfile([
    [0, -0.006 * S], [L.rGauge * 0.94, -0.006 * S], [L.rGauge * 0.94, 0.006 * S], [0, 0.006 * S]
  ], 20);
  const gaugeBack = makeMesh('voltage_gauge_backing', gaugeBackGeo, matCeramic);
  gaugeBack.rotation.x = Math.PI / 2;
  gaugeBack.position.set(-0.044 * S, L.footH + L.baseH * 0.56, L.rBase * 0.82 + consoleD * 0.48);
  animGroup.add(gaugeBack);
  gaugeBackGeo.dispose();

  mountSurfaceDecal('voltage_gauge_face', gaugeBack, matGaugeDecal, [L.rGauge * 1.66, L.rGauge * 1.66], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const plateW = 0.092 * S;
  const plateH = 0.036 * S;
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, 0.016 * S, 0.004 * S, 1, 2.8));
  const plateMesh = makeMesh('front_nameplate', plateGeo, matTrim);
  plateMesh.position.set(0.046 * S, L.footH + L.baseH * 0.66, L.rBase * 0.82 + consoleD * 0.44);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  mountSurfaceDecal('front_nameplate_decal', plateMesh, matPlateDecal, [plateW * 0.88, plateH * 0.82], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const statusLedGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  for (const [idx, lx] of [[1, 0.028 * S], [2, 0.062 * S]]) {
    const led = makeMesh(`status_indicator_${idx}`, statusLedGeo, idx === 1 ? matPlasma : matGrip, false);
    led.position.set(lx, L.footH + L.baseH * 0.36, L.rBase * 0.82 + consoleD * 0.45);
    animGroup.add(led);
  }
  statusLedGeo.dispose();

  // Rear Coolant Manifold & Pressure Valve (Back-3/4 Polish)
  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.062 * S, 0.010 * S, 1, 2.6));
  const rearBox = markNamedPart(makeMesh('rear_drain_manifold', rearBoxGeo, matIron));
  rearBox.position.set(0, L.footH + L.baseH * 0.54, -L.rBase * 0.84);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const valveRim = makeMesh('rear_valve_wheel', new THREE.TorusGeometry(0.036 * S, 0.008 * S, 8, 16), matGrip);
  valveRim.position.set(0, L.footH + L.baseH * 0.54, -L.rBase * 0.84 - 0.048 * S);
  animGroup.add(valveRim);
  makeStrutBetween('rear_valve_stem', [0, L.footH + L.baseH * 0.54, -L.rBase * 0.80], [0, L.footH + L.baseH * 0.54, -L.rBase * 0.84 - 0.048 * S], 0.010 * S, matTrim, { parent: animGroup });

  for (const sx of [-1, 1]) {
    const pipeGeo = makeTaperedTube([
      [sx * 0.055 * S, L.footH + L.baseH * 0.72, -L.rBase * 0.84],
      [sx * 0.095 * S, L.footH + L.baseH * 0.88, -L.rBase * 0.94],
      [sx * 0.088 * S, L.tankBotY + 0.025 * S, -L.rCollar * 0.86]
    ], [0.011 * S, 0.011 * S, 0.010 * S], 14, 8, { capEnds: true });
    animGroup.add(makeMesh(`rear_coolant_pipe_${sx > 0 ? 'l' : 'r'}`, pipeGeo, matTrim));
    pipeGeo.dispose();
  }

  // 2. Bio-Electric Glass Containment Chamber & Inner Cathode Column
  const gasketGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCollar * 1.02, 0], [L.rCollar * 1.04, 0.014 * S], [L.rCollar * 0.96, 0.028 * S], [0, 0.028 * S]
  ], 24));
  const botGasket = makeMesh('chamber_bottom_gasket', gasketGeo, matTrim);
  botGasket.position.set(0, L.tankBotY - 0.006 * S, 0);
  animGroup.add(botGasket);
  const topGasket = makeMesh('chamber_top_gasket', gasketGeo, matTrim);
  topGasket.position.set(0, L.tankTopY - 0.020 * S, 0);
  animGroup.add(topGasket);
  gasketGeo.dispose();

  const floorGlowGeo = makeLatheProfile([
    [0, 0], [L.rTank * 0.88, 0], [L.rTank * 0.86, 0.016 * S], [0, 0.018 * S]
  ], 20);
  const floorGlow = makeMesh('chamber_electrolyte_bed', floorGlowGeo, matPlasma, false);
  floorGlow.position.set(0, L.tankBotY + 0.012 * S, 0);
  animGroup.add(floorGlow);
  floorGlowGeo.dispose();

  const cathodeGeo = makeLatheProfile([
    [0, 0], [L.rCathode * 1.8, 0], [L.rCathode * 1.5, 0.03 * S], [L.rCathode, 0.04 * S],
    [L.rCathode, L.tankH - 0.04 * S], [L.rCathode * 1.6, L.tankH - 0.02 * S], [0, L.tankH]
  ], 14);
  const cathodeMesh = markNamedPart(makeMesh('central_cathode_rod', cathodeGeo, matTrim));
  cathodeMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(cathodeMesh);
  cathodeGeo.dispose();

  const insulGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rCathode * 2.1, -0.010 * S], [L.rCathode * 2.35, 0],
    [L.rCathode * 2.1, 0.010 * S], [0, 0.012 * S]
  ], 14);
  for (let i = 1; i <= 3; i++) {
    const disc = makeMesh(`cathode_insulator_${i}`, insulGeo, matCeramic);
    disc.position.set(0, L.tankBotY + L.tankH * (i / 4), 0);
    animGroup.add(disc);
  }
  insulGeo.dispose();

  // 3. Coiled Electric Eel Core & Plasma Arcs (core_pivot)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tankBotY + L.tankH * 0.5, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.55 }
  }));

  const eelPts = [];
  const eelRadii = [];
  const finPts = [];
  const finRadii = [];
  const coilSamples = 24;
  const rCoil = L.rTank * 0.56;
  const spanY = L.tankH * 0.66;

  for (let i = 0; i < coilSamples; i++) {
    const t = i / (coilSamples - 1);
    const theta = -0.35 + t * Math.PI * 2.65;
    const wobble = Math.sin(t * Math.PI * 3.0) * 0.012 * S;
    const rad = rCoil * (0.94 - 0.18 * t) + wobble;
    const px = Math.sin(theta) * rad;
    const pz = Math.cos(theta) * rad;
    const py = (0.5 - t) * spanY;
    eelPts.push([px, py, pz]);
    const bodyR = t < 0.12
      ? (0.025 + 0.009 * (t / 0.12)) * S
      : (0.034 * Math.pow(1 - (t - 0.12) / 0.88, 0.65) + 0.006) * S;
    eelRadii.push(bodyR);
    finPts.push([Math.sin(theta) * (rad + bodyR * 0.72), py + 0.008 * S, Math.cos(theta) * (rad + bodyR * 0.72)]);
    finRadii.push(Math.max(0.004 * S, bodyR * 0.32));
  }

  const eelBodyGeo = makeTaperedTube(eelPts, eelRadii, 36, 12, { profile: 'round', capEnds: true });
  const eelBody = markNamedPart(makeMesh('electric_eel_body', eelBodyGeo, matEelSkin));
  corePivot.add(eelBody);
  eelBodyGeo.dispose();

  const eelFinGeo = makeTaperedTube(finPts, finRadii, 32, 8, { profile: 'ribbon', aspect: 1.55, capEnds: true });
  const eelFin = markNamedPart(makeMesh('electric_eel_glow_fin', eelFinGeo, matPlasma, false));
  corePivot.add(eelFin);
  eelFinGeo.dispose();

  const headPt = eelPts[0];
  const neckPt = eelPts[1];
  const headFwd = new THREE.Vector3(headPt[0] - neckPt[0], headPt[1] - neckPt[1], headPt[2] - neckPt[2]).normalize();
  const eelHeadGroup = new THREE.Group();
  eelHeadGroup.name = 'electric_eel_head_group';
  eelHeadGroup.position.set(headPt[0], headPt[1], headPt[2]);
  eelHeadGroup.lookAt(headPt[0] + headFwd.x, headPt[1] + headFwd.y, headPt[2] + headFwd.z);
  corePivot.add(eelHeadGroup);

  const eelHeadGeo = makeSmoothBlob(0.036 * S, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.86, scaleZ: 1.38, seed: 19 });
  const eelHead = markNamedPart(makeMesh('electric_eel_head', eelHeadGeo, matEelSkin));
  eelHead.position.set(0, 0, 0.016 * S);
  eelHeadGroup.add(eelHead);
  eelHeadGeo.dispose();

  for (const sx of [-1, 1]) {
    const eye = buildStylizedEye(`eel_eye_${sx > 0 ? 'l' : 'r'}`, {
      radius: 0.011 * S, irisColor: plasmaHex, scleraColor: '#FFF8EB',
      pupilShape: 'round', highlightStyle: 'anime_dual', showLash: false, showEyelid: false
    });
    eye.group.position.set(sx * 0.025 * S, 0.008 * S, 0.032 * S);
    eye.group.rotation.y = sx * 0.42;
    eelHeadGroup.add(eye.group);

    const cheekFinGeo = makeBeveledExtrude([
      [0, 0], [0.028 * S, 0.012 * S], [0.034 * S, -0.008 * S], [0.006 * S, -0.016 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S });
    const cheekFin = makeMesh(`eel_cheek_fin_${sx > 0 ? 'l' : 'r'}`, cheekFinGeo, matPlasma, false);
    cheekFin.position.set(sx * 0.024 * S, -0.006 * S, -0.008 * S);
    cheekFin.rotation.y = sx > 0 ? -0.55 : Math.PI + 0.55;
    eelHeadGroup.add(cheekFin);
    cheekFinGeo.dispose();
  }

  const nodeGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 3; i < coilSamples - 3; i += 3) {
    const fp = finPts[i];
    const node = makeMesh(`eel_electrocyte_${i}`, nodeGeo, matPlasma, false);
    node.position.set(fp[0], fp[1], fp[2]);
    corePivot.add(node);
  }
  nodeGeo.dispose();

  for (const [bIdx, sampleIdx] of [[1, 4], [2, 11], [3, 17]]) {
    const ep = eelPts[sampleIdx];
    const boltGeo = makeLightningBoltGeo([ep[0], ep[1], ep[2]], [0, ep[1] + 0.02 * S, 0], {
      segments: 7, jaggedness: 0.016 * S, radius: 0.0045 * S, branches: 1, seed: 30 + bIdx
    });
    corePivot.add(makeMesh(`eel_plasma_arc_${bIdx}`, boltGeo, matPlasma, false));
    boltGeo.dispose();
  }

  const bubbleGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = i * 1.12 + rand() * 0.3;
    const rad = L.rTank * (0.45 + 0.32 * (i % 2));
    const bub = makeMesh(`bio_bubble_${i + 1}`, bubbleGeo, matGlass, false);
    bub.scale.setScalar(0.65 + (i % 3) * 0.32);
    bub.position.set(Math.sin(ang) * rad, (-0.34 + i * 0.13) * L.tankH, Math.cos(ang) * rad);
    bub.userData.allowFloat = true;
    corePivot.add(bub);
  }
  bubbleGeo.dispose();

  // Outer Clear Glass Vessel (Watertight Barrel-Bulge Cylinder)
  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.98, 0],
    [L.rTank, L.tankH * 0.12],
    [L.rTank * 1.025, L.tankH * 0.50],
    [L.rTank, L.tankH * 0.88],
    [L.rTank * 0.98, L.tankH],
    [0, L.tankH]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('containment_glass_tank', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 4. Upper Collar, Copper Induction Rings & Terminal Posts
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.02, 0],
    [L.rCollar * 1.05, L.collarH * 0.30],
    [L.rCollar * 0.98, L.collarH * 0.55],
    [L.rCollar * 1.03, L.collarH * 0.85],
    [L.rCollar * 0.94, L.collarH],
    [0, L.collarH]
  ], 24));
  const collarMesh = markNamedPart(makeMesh('upper_crown_collar', collarGeo, matBody));
  collarMesh.position.set(0, L.tankTopY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  for (let i = 0; i < 2; i++) {
    const coilRing = makeMesh(`induction_coil_ring_${i + 1}`, new THREE.TorusGeometry(L.rCollar * 1.03, 0.011 * S, 8, 24), matTrim);
    coilRing.rotation.x = Math.PI / 2;
    coilRing.position.set(0, L.tankTopY + L.collarH * (0.28 + i * 0.42), 0);
    animGroup.add(coilRing);
  }

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matTrim);
    rv.position.set(Math.sin(ang) * L.rCollar * 1.02, L.tankTopY + L.collarH * 0.50, Math.cos(ang) * L.rCollar * 1.02);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // Left (+) and Right (-) High-Voltage Terminal Posts
  const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.022 * S], [0.022 * S, 0.036 * S],
    [0.028 * S, 0.048 * S], [0.020 * S, 0.062 * S], [0.018 * S, 0.095 * S], [0, 0.095 * S]
  ], 14));
  const cogPts = makeCogPoints(8, 0.026 * S, 0.019 * S, 0.45);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.018 * S, 0.004 * S, { axis: 'y', bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const tx = sx * (L.rCollar * 0.96);
    const ty = L.tankTopY + L.collarH * 0.52;
    const postGroup = new THREE.Group();
    postGroup.position.set(tx, ty, 0.028 * S);
    postGroup.rotation.z = -sx * 0.48;
    animGroup.add(postGroup);

    const insBase = makeMesh(`terminal_insulator_${sx > 0 ? 'l' : 'r'}`, postGeo, matCeramic);
    postGroup.add(insBase);

    const capNut = makeMesh(`terminal_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, sx > 0 ? matGrip : matIron);
    capNut.position.set(0, 0.088 * S, 0);
    postGroup.add(capNut);
  }
  postGeo.dispose();
  knobGeo.dispose();

  // 5. Optional Protective Cage Guard Rails & Asymmetric Side Ballast (Structure Knob)
  if (L.cageGuardRails) {
    const rCage = L.rTank + 0.028 * S;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const gx = Math.sin(ang) * rCage;
      const gz = Math.cos(ang) * rCage;
      makeStrutBetween(
        `cage_guard_strut_${i + 1}`,
        [gx, L.tankBotY - 0.018 * S, gz],
        [gx, L.tankTopY + 0.018 * S, gz],
        0.012 * S,
        matIron,
        { parent: animGroup }
      );
    }

    const midCageRing = markNamedPart(makeMesh('cage_mid_protection_ring', new THREE.TorusGeometry(rCage, 0.011 * S, 8, 24), matIron));
    midCageRing.rotation.x = Math.PI / 2;
    midCageRing.position.set(0, L.tankBotY + L.tankH * 0.50, 0);
    animGroup.add(midCageRing);

    // Asymmetric Hero Accent (+X): Tall Copper-Capped Boost Capacitor + Braided Power Lead
    const capH = 0.24 * S;
    const rCap = 0.044 * S;
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [rCap, 0], [rCap, capH * 0.84], [rCap * 0.85, capH], [0, capH]
    ], 16));
    const boostCap = markNamedPart(makeMesh('side_boost_capacitor', capGeo, matTrim));
    boostCap.position.set(L.rBase * 0.94, L.footH + 0.04 * S, -0.02 * S);
    animGroup.add(boostCap);
    capGeo.dispose();

    makeStrutBetween('capacitor_mount_bot', [L.rBase * 0.65, L.footH + 0.09 * S, -0.02 * S], [L.rBase * 0.94, L.footH + 0.09 * S, -0.02 * S], 0.014 * S, matIron, { parent: animGroup });
    makeStrutBetween('capacitor_mount_top', [L.rTank * 0.95, L.footH + 0.21 * S, -0.02 * S], [L.rBase * 0.94, L.footH + 0.21 * S, -0.02 * S], 0.012 * S, matIron, { parent: animGroup });

    const leadGeo = makeTaperedTube([
      [L.rBase * 0.94, L.footH + 0.04 * S + capH - 0.01 * S, -0.02 * S],
      [L.rBase * 1.04, L.tankBotY + L.tankH * 0.62, -0.03 * S],
      [L.rCollar * 0.94, L.tankTopY + L.collarH * 0.32, -0.02 * S]
    ], 0.010 * S, 18, 8, { capEnds: true });
    animGroup.add(makeMesh('capacitor_braided_lead', leadGeo, matRubber));
    leadGeo.dispose();

    // Asymmetric Counterbalance (-X): Compact Fuse Junction Box
    const fuseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.115 * S, 0.095 * S, 0.010 * S, 1, 2.5));
    const fuseBox = markNamedPart(makeMesh('side_fuse_box', fuseGeo, matIron));
    fuseBox.position.set(-L.rBase * 0.92, L.footH + L.baseH * 0.56, -0.01 * S);
    animGroup.add(fuseBox);
    fuseGeo.dispose();
  }

  // 6. Articulated Breaker Lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rBase * 0.72, L.footH + L.baseH * 0.56, L.rBase * 0.58], {
    role: 'breaker_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [openAmount * 0.72 - 0.36, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.016 * S], [0.024 * S, -0.016 * S], [0.024 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const leverHub = makeMesh('breaker_lever_hub', leverHubGeo, matIron);
  leverHub.rotation.z = Math.PI / 2;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('breaker_lever_arm', [0.012 * S, 0, 0], [0.018 * S, 0.088 * S, 0.042 * S], 0.008 * S, matTrim, { parent: leverOffset });
  const leverKnobGeo = makeRoundedBox(0.036 * S, 0.026 * S, 0.026 * S, 0.009 * S, 2, 2.2);
  const leverKnob = markNamedPart(makeMesh('breaker_lever_grip', leverKnobGeo, matGrip));
  leverKnob.position.set(0.018 * S, 0.092 * S, 0.045 * S);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 7. Hinged Pressure-Cap Lid (lid_pivot at Upper-Rear Rim)
  const hingeKnuckleGeo = makeLatheProfile([
    [0, -0.028 * S], [0.016 * S, -0.028 * S], [0.016 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const hingeKnuckle = makeMesh('lid_hinge_knuckle', hingeKnuckleGeo, matIron);
  hingeKnuckle.rotation.z = Math.PI / 2;
  hingeKnuckle.position.set(0, L.lidHingeY - 0.006 * S, L.lidHingeZ);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.96, 0],
    [L.rCollar * 0.98, L.lidH * 0.28],
    [L.rCollar * 0.84, L.lidH * 0.65],
    [L.rCollar * 0.56, L.lidH],
    [0, L.lidH]
  ], 24));
  const lidMesh = markNamedPart(makeMesh('battery_top_lid', lidGeo, matTrim));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const handleGeo = makeTaperedTube([
    [-0.088 * S, L.lidH * 0.68, lidCenterZ],
    [-0.072 * S, L.lidH + 0.056 * S, lidCenterZ],
    [0.072 * S, L.lidH + 0.056 * S, lidCenterZ],
    [0.088 * S, L.lidH * 0.68, lidCenterZ]
  ], 0.012 * S, 18, 10, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('battery_carry_handle', handleGeo, matIron));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const crownGem = markNamedPart(makeMesh('lid_charge_crystal', crownGemGeo, matPlasma, false));
  crownGem.position.set(0, L.lidH + 0.012 * S, lidCenterZ);
  lidOffset.add(crownGem);
  crownGemGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const frontClasp = makeMesh('lid_front_clasp', claspGeo, matIron);
  frontClasp.position.set(0, -0.012 * S, lidCenterZ + L.rCollar * 0.98);
  lidOffset.add(frontClasp);
  claspGeo.dispose();

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.tankBotY + L.tankH * 0.50, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.062 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rCollar * 1.18, L.tankTopY + L.collarH * 0.92, 0.028 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.rCollar * 1.18, L.tankTopY + L.collarH * 0.92, 0.028 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_battery_body',
    type: 'capsule',
    axis: 'y',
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