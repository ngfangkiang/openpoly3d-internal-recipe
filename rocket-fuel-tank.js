// Asset: rocket_fuel_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Cryogenic propellant tank with rotary pressure valve, top vent turbine, sight-glass column, and flanged pipe ports.
export const meta = {
  id: 'rocket_fuel_tank',
  name: 'Cryogenic Rocket Fuel Tank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon', 'customizable_colorway'],
  sceneTags: ['rocket', 'fuel_tank', 'cryogenic', 'space', 'aerospace', 'machinery', 'propellant'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left (-X) flanged cryogenic propellant intake pipe port',
    port_b: 'Right (+X) flanged cryogenic propellant discharge pipe port',
    top_vent: 'Top dome cryogenic vent exhaust port for vapor VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cryo_orange',
      options: ['cryo_orange', 'orbital_white', 'titanium_navy']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.15
    },
    hasTransferRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasProtectiveCage: {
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
      label: 'SLS Cryo Orange Tank',
      values: {
        colorway: 'cryo_orange',
        accentColor: '',
        tankHeight: 1.85,
        hasTransferRig: true,
        hasProtectiveCage: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Orbital Reserve',
      values: {
        colorway: 'orbital_white',
        accentColor: '',
        tankHeight: 1.45,
        hasTransferRig: false,
        hasProtectiveCage: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Heavy Booster Propellant Tower',
      values: {
        colorway: 'cryo_orange',
        accentColor: '',
        tankHeight: 2.35,
        hasTransferRig: true,
        hasProtectiveCage: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Night Pressurized Launch Tank',
      values: {
        colorway: 'titanium_navy',
        accentColor: '#00E5FF',
        tankHeight: 1.95,
        hasTransferRig: true,
        hasProtectiveCage: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean Orbital White Silo',
      values: {
        colorway: 'orbital_white',
        accentColor: '#FF9E2C',
        tankHeight: 2.15,
        hasTransferRig: true,
        hasProtectiveCage: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'launch_pad_gantry',
    'cryo_transfer_pump',
    'orbital_thruster_nozzle',
    'telemetry_radar_dish'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCogPoints, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cryo_orange', 'orbital_white', 'titanium_navy'], 'cryo_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.45, 2.35, 1.85);
  const hasTransferRig = options.hasTransferRig !== undefined ? Boolean(options.hasTransferRig) : true;
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasTransferRig, hasProtectiveCage, nightMode, scale: S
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
    cryo_orange:   { hull: '#D96B27', frame: '#3A414A', hardware: '#C4CDD6', valve: '#D9383A', base: '#2D323A', glow: '#00E5FF' },
    orbital_white: { hull: '#E6ECF2', frame: '#323A46', hardware: '#B8C4D0', valve: '#E87A24', base: '#2B3038', glow: '#3FB950' },
    titanium_navy: { hull: '#384D6B', frame: '#272D36', hardware: '#D4A24C', valve: '#FF6B35', base: '#22262E', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cryo_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.24 * S;
  const baseH = 0.16 * S;
  const baseD = 1.24 * S;
  const rTank = 0.42 * S;
  const domeH = rTank * 0.62;
  const vesselH = tankHeight * S;
  const tankBotY = baseH + 0.28 * S;
  const tankTopY = tankBotY + vesselH;
  const lowerCollarY = tankBotY + domeH + 0.08 * S;
  const upperCollarY = tankTopY - domeH - 0.08 * S;
  const midTankY = (lowerCollarY + upperCollarY) * 0.5;
  const manifoldY = baseH + 0.16 * S;
  const portHalfX = 0.68 * S;
  const rValve = 0.105 * S;
  const rVent = 0.185 * S;
  const rGauge = 0.082 * S;
  const rSight = 0.036 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, rTank, domeH, vesselH,
    tankBotY, tankTopY, lowerCollarY, upperCollarY, midTankY,
    manifoldY, portHalfX, rValve, rVent, rGauge, rSight
  });

  const matBase = makeMat('mat_tank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matHull = makeMat('mat_tank_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.22,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_tank_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84,
    microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_tank_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matValve = makeMat('mat_tank_valve', 'metal_hardware', {
    color: pal.valve, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.82,
    aoAxis: 'radial_z'
  });
  const matVentRotor = makeMat('mat_tank_vent_rotor', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: '#A8E0F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#151A22';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.74, -Math.PI * 0.35, Math.PI * 0.15);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#FF5252' : '#B8C4D0';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.58, cy + Math.sin(a) * rad * 0.58);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.78, cy + Math.sin(a) * rad * 0.78);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.44, rad * 0.9);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.56, cy - rad * 0.38);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_tank_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(22, 27, 34, 0.88)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(24, 24, w - 48, 30);
    ctx2d.fillStyle = '#181C24';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRYOGENIC PROPELLANT', w * 0.5, 47, w - 64);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 58px monospace';
    ctx2d.fillText('LOX-04', w * 0.5, 118, w - 64);
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PRESSURE 320 BAR', w * 0.5, 160, w - 64);
  }, { width: 384, height: 192, roughness: 0.42, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cryo_orange;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
    if (matByName.mat_tank_hull) matByName.mat_tank_hull.color.set(p.hull);
    if (matByName.mat_tank_frame) matByName.mat_tank_frame.color.set(p.frame);
    if (matByName.mat_tank_hardware) matByName.mat_tank_hardware.color.set(p.hardware);
    if (matByName.mat_tank_valve) matByName.mat_tank_valve.color.set(p.valve);
    if (matByName.mat_tank_vent_rotor) matByName.mat_tank_vent_rotor.color.set(p.hardware);
    if (matByName.mat_tank_glow) {
      matByName.mat_tank_glow.color.set(g);
      setDayEmissive(matByName.mat_tank_glow, g, 0.28);
      setNightEmissive(matByName.mat_tank_glow, g, 1.50);
    }
    if (matByName.mat_tank_gauge_decal) {
      setDayEmissive(matByName.mat_tank_gauge_decal, g, 0.22);
      setNightEmissive(matByName.mat_tank_gauge_decal, g, 1.15);
    }
  });

  // ---- 1. Primary Blast Plinth Base & Anchor Hardware ----
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, 2, 2.55);
  const plinthMesh = markNamedPart(makeMesh('tank_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const anchorPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.042 * S, 0.18 * S, 0.012 * S, 1, 2.8));
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.032 * S, 0.048 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`tank_anchor_pad_${tag}`, anchorPadGeo, matFrame);
      pad.position.set(sx * 0.46 * S, L.baseH + 0.015 * S, sz * 0.46 * S);
      animGroup.add(pad);

      const bolt = makeMesh(`tank_anchor_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * 0.52 * S, L.baseH + 0.042 * S, sz * 0.52 * S);
      animGroup.add(bolt);
    }
  }
  anchorPadGeo.dispose();
  boltGeo.dispose();

  // ---- 2. Main Pressurized Cryogenic Tank Vessel (Watertight Lathe) ----
  const bellyBotY = L.tankBotY + L.domeH;
  const bellyTopY = L.tankTopY - L.domeH;
  const tankPairs = [
    [0, L.tankBotY],
    [L.rTank * 0.34, L.tankBotY + L.domeH * 0.08],
    [L.rTank * 0.66, L.tankBotY + L.domeH * 0.28],
    [L.rTank * 0.90, L.tankBotY + L.domeH * 0.60],
    [L.rTank, bellyBotY],
    [L.rTank, L.midTankY - 0.025 * S],
    [L.rTank * 1.018, L.midTankY],
    [L.rTank, L.midTankY + 0.025 * S],
    [L.rTank, bellyTopY],
    [L.rTank * 0.90, L.tankTopY - L.domeH * 0.60],
    [L.rTank * 0.66, L.tankTopY - L.domeH * 0.28],
    [L.rTank * 0.34, L.tankTopY - L.domeH * 0.08],
    [0, L.tankTopY]
  ];
  const tankGeo = makeLatheProfile(tankPairs, 28);
  const tankMesh = markNamedPart(makeMesh('tank_vessel_core', tankGeo, matHull));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  mountSurfaceDecal('tank_hazard_stencil', tankMesh, matStencilDecal, [0.36 * S, 0.18 * S], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // ---- 3. Structural Cradle Collars, Support Legs & Sump Manifold ----
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rTank - 0.015 * S, -0.048 * S],
    [L.rTank + 0.036 * S, -0.048 * S],
    [L.rTank + 0.046 * S, -0.030 * S],
    [L.rTank + 0.046 * S, 0.030 * S],
    [L.rTank + 0.036 * S, 0.048 * S],
    [L.rTank - 0.015 * S, 0.048 * S]
  ], 24));
  const lowerCollar = markNamedPart(makeMesh('tank_collar_lower', collarGeo, matFrame));
  lowerCollar.position.set(0, L.lowerCollarY, 0);
  const upperCollar = markNamedPart(makeMesh('tank_collar_upper', collarGeo, matFrame));
  upperCollar.position.set(0, L.upperCollarY, 0);
  animGroup.add(lowerCollar, upperCollar);
  collarGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      makeStrutBetween(
        `tank_cradle_leg_${tag}`,
        [sx * 0.46 * S, L.baseH + 0.01 * S, sz * 0.46 * S],
        [sx * (L.rTank * 0.72), L.lowerCollarY, sz * (L.rTank * 0.72)],
        [0.046 * S, 0.038 * S],
        matFrame,
        { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
      );
    }
  }

  const sumpGeo = makeLatheProfile([
    [0, L.baseH - 0.01 * S],
    [0.19 * S, L.baseH - 0.01 * S],
    [0.19 * S, L.manifoldY + 0.09 * S],
    [0.14 * S, L.tankBotY + 0.04 * S],
    [0, L.tankBotY + 0.04 * S]
  ], 16);
  const sumpMesh = markNamedPart(makeMesh('tank_sump_manifold', sumpGeo, matFrame));
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  const pipeFlangeGeo = makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.088 * S, 0.36 * S],
    [0.135 * S, 0.36 * S],
    [0.135 * S, 0.41 * S],
    [0.088 * S, 0.41 * S],
    [0.088 * S, 0.46 * S],
    [0, 0.46 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const portPipe = markNamedPart(makeMesh(`tank_pipe_port_${sgn < 0 ? 'a' : 'b'}`, pipeFlangeGeo, matHardware));
    portPipe.rotation.z = -sgn * Math.PI * 0.5;
    portPipe.position.set(sgn * 0.16 * S, L.manifoldY, 0);
    animGroup.add(portPipe);
  }
  pipeFlangeGeo.dispose();

  // ---- 4. Front Cryogenic Control Box, Circular Pressure Gauge & Rotary Valve Wheel ----
  const ctrlPedGeo = makeRoundedBox(0.24 * S, 0.30 * S, 0.18 * S, 0.016 * S, 1, 2.6);
  const ctrlPed = makeMesh('tank_ctrl_pedestal', ctrlPedGeo, matFrame);
  ctrlPed.position.set(-0.08 * S, L.baseH + 0.14 * S, L.rTank * 0.72);
  animGroup.add(ctrlPed);
  ctrlPedGeo.dispose();

  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.30 * S, 0.24 * S, 0.16 * S, 0.026 * S, 0.022 * S, 0.014 * S, { face: '+z' }));
  const ctrlBox = markNamedPart(makeMesh('tank_ctrl_console', ctrlBoxGeo, matFrame));
  ctrlBox.position.set(-0.08 * S, L.baseH + 0.34 * S, L.rTank + 0.04 * S);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  makeStrutBetween(
    'tank_ctrl_bridge',
    [-0.08 * S, L.baseH + 0.34 * S, L.rTank - 0.05 * S],
    [-0.08 * S, L.baseH + 0.34 * S, L.rTank + 0.02 * S],
    0.065 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.032 * S],
    [L.rGauge * 0.88, 0.038 * S],
    [0, 0.038 * S]
  ], 18);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('tank_pressure_gauge_bezel', gaugeBezelGeo, matHardware));
  gaugeBezel.position.set(-0.08 * S, L.baseH + 0.34 * S, L.rTank + 0.105 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('tank_pressure_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const valvePos = [0.22 * S, L.lowerCollarY, L.rTank + 0.145 * S];
  makeStrutBetween(
    'tank_valve_stem',
    [0.22 * S, L.lowerCollarY, L.rTank - 0.03 * S],
    valvePos,
    0.026 * S,
    matHardware,
    { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, valvePos, {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.018 * S, 10, 20);
  rotorPivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', valveRimGeo, matValve)));
  valveRimGeo.dispose();

  const valveSpokeGeo = makeRoundedBox(L.rValve * 1.92, 0.020 * S, 0.018 * S, 0.005 * S, 1, 2.6);
  const sp1 = makeMesh('tank_valve_spoke_1', valveSpokeGeo, matValve);
  const sp2 = makeMesh('tank_valve_spoke_2', valveSpokeGeo, matValve);
  sp2.rotation.z = Math.PI * 0.5;
  rotorPivot.add(sp1, sp2);
  valveSpokeGeo.dispose();

  const valveNutGeo = makeLatheProfile([[0, -0.022 * S], [0.032 * S, -0.022 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]], 8);
  valveNutGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('tank_valve_hub', valveNutGeo, matHardware));
  valveNutGeo.dispose();

  // ---- 5. Top Cryogenic Vent Neck & Rotary Vent Impeller (gear_pivot) ----
  const neckGeo = makeLatheProfile([
    [0, L.tankTopY - 0.04 * S],
    [0.19 * S, L.tankTopY - 0.04 * S],
    [0.19 * S, L.tankTopY + 0.05 * S],
    [0.14 * S, L.tankTopY + 0.05 * S],
    [0.14 * S, L.tankTopY + 0.12 * S],
    [0, L.tankTopY + 0.12 * S]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('tank_top_vent_neck', neckGeo, matFrame));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [0, L.tankTopY + 0.135 * S, 0], {
    role: 'vent_turbine',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const ventCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(10, L.rVent, L.rVent * 0.78, 0.44),
    0.052 * S, 0.008 * S, { axis: 'y', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('tank_vent_impeller', ventCogGeo, matVentRotor)));
  ventCogGeo.dispose();

  const ventCapGeo = makeLatheProfile([
    [0, -0.01 * S],
    [0.10 * S, -0.01 * S],
    [0.10 * S, 0.045 * S],
    [0.065 * S, 0.078 * S],
    [0, 0.078 * S]
  ], 14);
  gearPivot.add(makeMesh('tank_vent_cap', ventCapGeo, matFrame));
  ventCapGeo.dispose();

  // ---- 6. Asymmetric Side Sight-Glass Column (-X) & Status Beacon ----
  const sightX = -L.rTank - 0.085 * S;
  const sightZ = 0.08 * S;
  const sightH = L.upperCollarY - L.lowerCollarY;
  makeStrutBetween('tank_sight_elbow_bot', [-L.rTank * 0.92, L.lowerCollarY, sightZ], [sightX, L.lowerCollarY, sightZ], 0.024 * S, matHardware, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });
  makeStrutBetween('tank_sight_elbow_top', [-L.rTank * 0.92, L.upperCollarY, sightZ], [sightX, L.upperCollarY, sightZ], 0.024 * S, matHardware, { embed: 0.02 * S, radialSeg: 10, parent: animGroup });

  const sightCoreGeo = makeLatheProfile([
    [0, 0],
    [L.rSight * 0.62, 0],
    [L.rSight * 0.62, sightH * 0.76],
    [0, sightH * 0.76]
  ], 12);
  const sightCore = markNamedPart(makeMesh('tank_sight_propellant_core', sightCoreGeo, matGlow, false));
  sightCore.position.set(sightX, L.lowerCollarY + 0.02 * S, sightZ);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightGlassGeo = makeLatheProfile([
    [0, 0],
    [L.rSight, 0],
    [L.rSight, sightH],
    [0, sightH]
  ], 14);
  const sightGlass = markNamedPart(makeMesh('tank_sight_glass_tube', sightGlassGeo, matGlass, false));
  sightGlass.position.set(sightX, L.lowerCollarY, sightZ);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const beaconX = -L.rTank - 0.095 * S;
  const beaconZ = -0.14 * S;
  makeStrutBetween(
    'tank_beacon_arm',
    [-L.rTank * 0.92, L.upperCollarY, beaconZ],
    [beaconX, L.upperCollarY + 0.04 * S, beaconZ],
    0.022 * S,
    matFrame,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.036 * S], [0.040 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const beaconBase = makeMesh('tank_beacon_housing', beaconBaseGeo, matFrame);
  beaconBase.position.set(beaconX, L.upperCollarY + 0.03 * S, beaconZ);
  const beaconDome = markNamedPart(makeMesh('tank_status_beacon', new THREE.SphereGeometry(0.046 * S, 12, 8), matGlow, false));
  beaconDome.position.set(beaconX, L.upperCollarY + 0.092 * S, beaconZ);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // ---- 7. Conditional Structure A: External Transfer Standpipe (+X) & Rear Maintenance Ladder (-Z) ----
  if (hasTransferRig) {
    const pipeX = L.rTank + 0.115 * S;
    const pipePts = [
      [L.rTank * 0.56, L.tankTopY - L.domeH * 0.38, 0],
      [pipeX, L.upperCollarY + 0.12 * S, 0],
      [pipeX, L.upperCollarY - 0.04 * S, 0],
      [pipeX, L.lowerCollarY, 0],
      [pipeX, L.manifoldY + 0.06 * S, 0],
      [0.44 * S, L.manifoldY, 0]
    ];
    const standpipeGeo = makeTaperedTube(pipePts, 0.042 * S, 24, 12, { capEnds: true });
    const standpipe = markNamedPart(makeMesh('tank_cryo_standpipe', standpipeGeo, matHardware));
    animGroup.add(standpipe);
    standpipeGeo.dispose();

    for (const [ci, cy] of [[1, L.lowerCollarY], [2, L.upperCollarY]]) {
      makeStrutBetween(
        `tank_pipe_clamp_${ci}`,
        [L.rTank - 0.01 * S, cy, 0],
        [pipeX, cy, 0],
        0.026 * S,
        matFrame,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const ladderZ = -L.rTank - 0.095 * S;
    const ladderTopY = L.upperCollarY + 0.14 * S;
    for (const sx of [-1, 1]) {
      const lx = sx * 0.13 * S;
      makeStrutBetween(
        `tank_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
        [lx, L.baseH - 0.01 * S, ladderZ],
        [lx, ladderTopY, ladderZ],
        0.018 * S,
        matHardware,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `tank_ladder_standoff_bot_${sx > 0 ? 'l' : 'r'}`,
        [lx, L.lowerCollarY, -L.rTank * 0.90],
        [lx, L.lowerCollarY, ladderZ],
        0.016 * S,
        matFrame,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `tank_ladder_standoff_top_${sx > 0 ? 'l' : 'r'}`,
        [lx, L.upperCollarY, -L.rTank * 0.90],
        [lx, L.upperCollarY, ladderZ],
        0.016 * S,
        matFrame,
        { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
      );
    }
    const rungCount = 6;
    for (let r = 0; r < rungCount; r++) {
      const ry = L.baseH + 0.20 * S + (r / (rungCount - 1)) * (ladderTopY - L.baseH - 0.32 * S);
      makeStrutBetween(
        `tank_ladder_rung_${r + 1}`,
        [-0.13 * S, ry, ladderZ],
        [0.13 * S, ry, ladderZ],
        0.013 * S,
        matHardware,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // ---- 8. Conditional Structure B: Diagonal Roll-Cage Ribs & Bumper Guard Rings ----
  if (hasProtectiveCage) {
    const rCage = L.rTank + 0.088 * S;
    const guardRingGeo = new THREE.TorusGeometry(rCage, 0.022 * S, 8, 28);
    guardRingGeo.rotateX(Math.PI * 0.5);
    const guardBot = markNamedPart(makeMesh('tank_cage_ring_bot', guardRingGeo, matFrame));
    guardBot.position.set(0, L.lowerCollarY, 0);
    const guardTop = markNamedPart(makeMesh('tank_cage_ring_top', guardRingGeo, matFrame));
    guardTop.position.set(0, L.upperCollarY, 0);
    animGroup.add(guardBot, guardTop);
    guardRingGeo.dispose();

    const diag = Math.SQRT1_2;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `tank_cage_rib_${tag}`,
          [sx * rCage * diag, L.lowerCollarY, sz * rCage * diag],
          [sx * rCage * diag, L.upperCollarY, sz * rCage * diag],
          0.022 * S,
          matFrame,
          { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
          `tank_cage_tie_top_${tag}`,
          [sx * (L.rTank * 0.94) * diag, L.upperCollarY, sz * (L.rTank * 0.94) * diag],
          [sx * rCage * diag, L.upperCollarY, sz * rCage * diag],
          0.020 * S,
          matHardware,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
        makeStrutBetween(
          `tank_cage_tie_bot_${tag}`,
          [sx * (L.rTank * 0.94) * diag, L.lowerCollarY, sz * (L.rTank * 0.94) * diag],
          [sx * rCage * diag, L.lowerCollarY, sz * rCage * diag],
          0.020 * S,
          matHardware,
          { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }

  // ---- 9. Standard Sockets & Analytical Colliders ----
  addSocket('port_a', animGroup, [-L.portHalfX, L.manifoldY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portHalfX, L.manifoldY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_vent', animGroup, [0, L.tankTopY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_thruster']
  });

  addAutoCollider([plinthMesh, tankMesh, sumpMesh], {
    name: 'col_rocket_fuel_tank_main',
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