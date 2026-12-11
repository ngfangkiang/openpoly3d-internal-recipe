// Asset: swivel_joint_hinge | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Dual-axis industrial swivel joint hinge (360° yaw slew turret + articulated pitch yoke)
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Scale: 1:1 meters

export const meta = {
  id: 'swivel_joint_hinge',
  name: 'Swivel Joint Hinge',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'articulated_hinge', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['swivel', 'joint', 'hinge', 'factory', 'machinery', 'industrial', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Rear base intake manifold flange for stationary conduit or hydraulic line',
    port_b: 'Top articulating coupler flange mounted on the hinged upper yoke'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_steel',
      options: ['industrial_steel', 'hazard_amber', 'brass_foundry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flangeBolts: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasLockingPin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hingeAngle: {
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
      label: 'Industrial Steel Swivel',
      values: { colorway: 'industrial_steel', accentColor: '', flangeBolts: 6, hasLockingPin: true, hingeAngle: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 4-Bolt Hinge',
      values: { colorway: 'hazard_amber', accentColor: '', flangeBolts: 4, hasLockingPin: false, hingeAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy 8-Bolt Foundry Joint',
      values: { colorway: 'brass_foundry', accentColor: '', flangeBolts: 8, hasLockingPin: true, hingeAngle: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Swivel',
      values: { colorway: 'industrial_steel', accentColor: '#00E5FF', flangeBolts: 6, hasLockingPin: true, hingeAngle: 0.45, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'High-Tilt Hazard Joint',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', flangeBolts: 8, hasLockingPin: false, hingeAngle: 0.85, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_hydraulic_piston',
    'flanged_pressure_valve',
    'heavy_gearbox_coupler',
    'modular_conduit_elbow'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_steel', 'hazard_amber', 'brass_foundry'], 'industrial_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flangeBolts = clampInt(options.flangeBolts, 4, 8, 6);
  const hasLockingPin = options.hasLockingPin !== undefined ? Boolean(options.hasLockingPin) : true;
  const hingeAngle = clamp(options.hingeAngle, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, flangeBolts, hasLockingPin, hingeAngle, nightMode, scale: scaleVal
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
    industrial_steel: { housing: '#4A5564', metal: '#B8C4D0', brass: '#D4A24C', dark: '#2E343E', rubber: '#22262D', glow: '#00E5FF' },
    hazard_amber:     { housing: '#D68A28', metal: '#9AA6B4', brass: '#E2B44E', dark: '#2C313A', rubber: '#1F2329', glow: '#FF9E2C' },
    brass_foundry:    { housing: '#3E4744', metal: '#C99A48', brass: '#E8C068', dark: '#2A2724', rubber: '#23201E', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const sm = roleProfile.smoothness || 2.5;
  const rBase = 0.34 * S;
  const padH = 0.036 * S;
  const flangeH = 0.068 * S;
  const baseTopY = padH + flangeH;
  const raceH = 0.072 * S;
  const swivelY = baseTopY + raceH;
  const rRace = 0.22 * S;
  const rCollar = 0.20 * S;
  const collarH = 0.095 * S;
  const cheekX = 0.148 * S;
  const cheekW = 0.064 * S;
  const cheekD = 0.22 * S;
  const hingeLocalY = 0.295 * S;
  const rBarrel = 0.094 * S;
  const barrelW = 0.216 * S;
  const rPin = 0.044 * S;
  const upperNeckH = 0.26 * S;
  const topFlangeH = 0.056 * S;
  const rTopFlange = 0.175 * S;
  const rGauge = 0.068 * S;
  const hingeTiltRad = hingeAngle * (58 * Math.PI / 180);

  const L = strictLayout({
    S, sm, rBase, padH, flangeH, baseTopY, raceH, swivelY,
    rRace, rCollar, collarH, cheekX, cheekW, cheekD,
    hingeLocalY, rBarrel, barrelW, rPin, upperNeckH, topFlangeH, rTopFlange, rGauge, hingeTiltRad
  });

  const matRubber = makeMat('mat_swivel_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_swivel_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.82, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_swivel_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_swivel_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matDark = makeMat('mat_swivel_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.34, hdrMetalness: 0.72, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_swivel_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32,
    depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_swivel_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_swivel_rubber) matByName.mat_swivel_rubber.color.set(p.rubber);
    if (matByName.mat_swivel_housing) matByName.mat_swivel_housing.color.set(p.housing);
    if (matByName.mat_swivel_steel) matByName.mat_swivel_steel.color.set(p.metal);
    if (matByName.mat_swivel_brass) matByName.mat_swivel_brass.color.set(p.brass);
    if (matByName.mat_swivel_dark) matByName.mat_swivel_dark.color.set(p.dark);
    if (matByName.mat_swivel_led) {
      matByName.mat_swivel_led.color.set(g);
      setDayEmissive(matByName.mat_swivel_led, g, 0.28);
      setNightEmissive(matByName.mat_swivel_led, g, 1.55);
    }
  });

  // --- Stationary Base Plinth & Isolator Pad ---
  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 1.03, 0], [L.rBase * 1.04, L.padH * 0.45],
    [L.rBase * 1.01, L.padH], [0, L.padH]
  ], 24);
  const padMesh = markNamedPart(makeMesh('swivel_rubber_pad', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.padH - 0.008 * S], [L.rBase * 0.98, L.padH - 0.008 * S],
    [L.rBase, L.padH + 0.012 * S], [L.rBase, L.baseTopY - 0.014 * S],
    [L.rBase * 0.94, L.baseTopY], [L.rRace * 1.08, L.baseTopY],
    [L.rRace * 1.06, L.baseTopY + 0.012 * S], [0, L.baseTopY + 0.012 * S]
  ], 24));
  const baseFlange = markNamedPart(makeMesh('swivel_base_flange', flangeGeo, matHousing));
  animGroup.add(baseFlange);
  flangeGeo.dispose();

  const baseBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.020 * S, 0.032 * S], [0, 0.032 * S]
  ], 6));
  const washerGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.009 * S], [0, 0.009 * S]
  ], 12);
  for (let i = 0; i < flangeBolts; i++) {
    const ang = (i / flangeBolts) * Math.PI * 2 + Math.PI / flangeBolts;
    const bx = Math.cos(ang) * (L.rBase * 0.80);
    const bz = Math.sin(ang) * (L.rBase * 0.80);
    const washer = makeMesh(`swivel_base_washer_${i + 1}`, washerGeo, matDark);
    washer.position.set(bx, L.baseTopY - 0.002 * S, bz);
    const bolt = makeMesh(`swivel_base_bolt_${i + 1}`, baseBoltGeo, matBrass);
    bolt.position.set(bx, L.baseTopY + 0.005 * S, bz);
    animGroup.add(washer, bolt);
  }
  baseBoltGeo.dispose();
  washerGeo.dispose();

  // --- Lower Bearing Race ---
  const raceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.baseTopY - 0.006 * S], [L.rRace, L.baseTopY - 0.006 * S],
    [L.rRace * 1.02, L.baseTopY + L.raceH * 0.35],
    [L.rRace * 0.94, L.baseTopY + L.raceH * 0.55],
    [L.rRace * 1.03, L.baseTopY + L.raceH * 0.82],
    [L.rRace * 0.96, L.swivelY + 0.008 * S],
    [0, L.swivelY + 0.008 * S]
  ], 24));
  const bearingRace = markNamedPart(makeMesh('swivel_bearing_race', raceGeo, matDark));
  animGroup.add(bearingRace);
  raceGeo.dispose();

  // --- Rear Base Manifold (port_a, below swivel sweep plane) ---
  const manifoldBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.095 * S, 0.14 * S, 0.016 * S, 2, L.sm));
  const manifoldBody = markNamedPart(makeMesh('swivel_rear_manifold', manifoldBodyGeo, matHousing));
  manifoldBody.position.set(0, L.padH + 0.052 * S, -L.rBase * 0.86);
  animGroup.add(manifoldBody);
  manifoldBodyGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.026 * S],
    [0.052 * S, 0.026 * S], [0.052 * S, 0.075 * S], [0, 0.075 * S]
  ], 14);
  const portFlange = makeMesh('swivel_port_a_flange', portFlangeGeo, matBrass);
  portFlange.rotation.x = -Math.PI * 0.5;
  portFlange.position.set(0, L.padH + 0.052 * S, -L.rBase * 1.02);
  animGroup.add(portFlange);
  portFlangeGeo.dispose();

  // --- Asymmetric Front-Left Pressure/Torque Gauge Pod (Hero Asymmetry, below swivelY) ---
  const gaugePod = makeMesh('swivel_gauge_pod', bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.088 * S, 0.13 * S, 0.018 * S, 2, L.sm)), matDark);
  gaugePod.position.set(-L.rBase * 0.66, L.padH + 0.056 * S, L.rBase * 0.62);
  gaugePod.rotation.y = -Math.PI * 0.22;
  animGroup.add(gaugePod);

  const gaugeFaceCapGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.022 * S], [L.rGauge * 0.88, 0.028 * S], [0, 0.028 * S]
  ], 18);
  const gaugeFaceCap = markNamedPart(makeMesh('swivel_gauge_casing', gaugeFaceCapGeo, matBrass));
  gaugeFaceCap.position.set(-L.rBase * 0.66, L.padH + 0.098 * S, L.rBase * 0.62);
  animGroup.add(gaugeFaceCap);
  gaugeFaceCapGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_swivel_gauge_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181D26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, -Math.PI * 0.3, Math.PI * 0.15);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NM', w * 0.5, h * 0.78, w * 0.55);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8C068';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  const gaugeDialSize = L.rGauge * 1.66;
  mountSurfaceDecal('swivel_gauge_dial_decal', gaugeFaceCap, matGaugeDial, [gaugeDialSize, gaugeDialSize], {
    face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
  });

  const gaugeLens = makeMesh('swivel_gauge_lens', new THREE.CylinderGeometry(L.rGauge * 0.86, L.rGauge * 0.86, 0.008 * S, 16), matGlass, false);
  gaugeLens.position.set(-L.rBase * 0.66, L.padH + 0.130 * S, L.rBase * 0.62);
  animGroup.add(gaugeLens);

  // --- 360° Yaw Swivel Turret (turret_yaw_pivot) ---
  const turretPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.swivelY, 0], {
    role: 'swivel_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.010 * S], [L.rCollar, -0.010 * S],
    [L.rCollar * 1.04, 0.022 * S], [L.rCollar * 0.96, 0.056 * S],
    [L.rCollar * 0.92, L.collarH], [0, L.collarH]
  ], 24));
  const turretCollar = markNamedPart(makeMesh('swivel_turret_collar', collarGeo, matSteel));
  turretPivot.add(turretCollar);
  collarGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rCollar * 0.98, 0.010 * S, 8, 24);
  ledRingGeo.rotateX(Math.PI * 0.5);
  const ledRing = markNamedPart(makeMesh('swivel_status_ring', ledRingGeo, matGlow, false));
  ledRing.position.set(0, 0.052 * S, 0);
  turretPivot.add(ledRing);
  ledRingGeo.dispose();

  const yokeBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cheekX * 2 + L.cheekW * 0.85, 0.082 * S, L.cheekD * 0.96, 0.018 * S, 2, L.sm));
  const yokeBridge = markNamedPart(makeMesh('swivel_yoke_bridge', yokeBridgeGeo, matHousing));
  yokeBridge.position.set(0, L.collarH + 0.028 * S, 0);
  turretPivot.add(yokeBridge);
  yokeBridgeGeo.dispose();

  // Sculpted Clevis Yoke Cheeks
  const cheekPts = [
    [-L.cheekD * 0.50, 0],
    [L.cheekD * 0.50, 0],
    [L.cheekD * 0.44, L.hingeLocalY - 0.105 * S],
    [L.cheekD * 0.34, L.hingeLocalY - 0.030 * S],
    [0, L.hingeLocalY + L.rBarrel * 0.92 - 0.115 * S],
    [-L.cheekD * 0.34, L.hingeLocalY - 0.030 * S],
    [-L.cheekD * 0.44, L.hingeLocalY - 0.105 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.13 * S, 0.044 * S, 0.008 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`swivel_yoke_cheek_${side}`, cheekGeo, matHousing));
    cheek.position.set(sgn * L.cheekX, L.collarH + 0.020 * S, 0);
    turretPivot.add(cheek);

    const rib = makeMesh(`swivel_yoke_rib_${side}`, ribGeo, matDark);
    rib.position.set(sgn * (L.cheekX + L.cheekW * 0.50 + 0.006 * S), L.collarH + 0.095 * S, 0);
    turretPivot.add(rib);
  }
  cheekGeo.dispose();
  ribGeo.dispose();

  // Front Stencil Decal on Yoke Bridge
  const matStencil = makeCanvasDecal('mat_swivel_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E2A832';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 28, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(28, 14, w - 56, h - 28);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 14, w - 56, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SW-360 MAX', w * 0.5, h * 0.62, w - 72);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('swivel_yoke_stencil', yokeBridge, matStencil, [0.22 * S, 0.058 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: turretPivot
  });

  // --- Articulated Horizontal Hinge Axis (hinge_pitch_pivot) ---
  const hingePivot = markNamedPart(mountPivotAtLocal('hinge_pitch_pivot', turretPivot, [0, L.hingeLocalY, 0], {
    role: 'hinge_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: hingeAngle
  }));
  const hingeOffset = makeOffsetGroup(hingePivot, 'hinge_angle_offset', { rot: [L.hingeTiltRad, 0, 0] });

  // Center Rotating Knuckle Barrel
  const barrelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.barrelW * 0.5], [L.rBarrel * 0.94, -L.barrelW * 0.5],
    [L.rBarrel, -L.barrelW * 0.42], [L.rBarrel, L.barrelW * 0.42],
    [L.rBarrel * 0.94, L.barrelW * 0.5], [0, L.barrelW * 0.5]
  ], 22));
  barrelGeo.rotateZ(-Math.PI * 0.5);
  const barrelMesh = markNamedPart(makeMesh('hinge_center_barrel', barrelGeo, matSteel));
  hingeOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Through-Axis Hinge Pin & Twin Brass Retainer Caps (mounted on turretPivot so pin spans both cheeks cleanly)
  const pinHalfLen = L.cheekX + L.cheekW * 0.5 + 0.036 * S;
  const pinGeo = makeLatheProfile([
    [0, -pinHalfLen], [L.rPin * 0.85, -pinHalfLen],
    [L.rPin, -pinHalfLen + 0.012 * S], [L.rPin, pinHalfLen - 0.012 * S],
    [L.rPin * 0.85, pinHalfLen], [0, pinHalfLen]
  ], 18);
  pinGeo.rotateZ(-Math.PI * 0.5);
  const pinMesh = markNamedPart(makeMesh('hinge_axis_pin', pinGeo, matBrass));
  hingePivot.add(pinMesh);
  pinGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPin * 1.48, 0], [L.rPin * 1.48, 0.024 * S],
    [L.rPin * 1.15, 0.038 * S], [0, 0.038 * S]
  ], 6));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`hinge_pin_cap_${sgn > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.cheekX + L.cheekW * 0.5 + 0.002 * S), 0, 0);
    hingePivot.add(cap);
  }
  capGeo.dispose();

  // Upper Articulating Neck, Structural Gussets & Top Coupler Flange
  const upperNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, L.upperNeckH, 0.145 * S, 0.022 * S, 2, L.sm, 0.92));
  const upperNeck = markNamedPart(makeMesh('hinge_upper_neck', upperNeckGeo, matHousing));
  upperNeck.position.set(0, L.upperNeckH * 0.5, 0);
  hingeOffset.add(upperNeck);
  upperNeckGeo.dispose();

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `hinge_upper_gusset_${side}`,
      [sgn * 0.088 * S, L.rBarrel * 0.65, 0],
      [sgn * (L.rTopFlange * 0.72), L.upperNeckH - 0.010 * S, 0],
      [0.022 * S, 0.018 * S],
      matDark,
      { embed: 0.016 * S, radialSeg: 8, parent: hingeOffset }
    );
  }

  const topFlangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rTopFlange * 0.94, 0], [L.rTopFlange, 0.012 * S],
    [L.rTopFlange, L.topFlangeH - 0.010 * S], [L.rTopFlange * 0.94, L.topFlangeH],
    [0, L.topFlangeH]
  ], 20));
  const topFlange = markNamedPart(makeMesh('hinge_top_flange', topFlangeGeo, matSteel));
  topFlange.position.set(0, L.upperNeckH - 0.008 * S, 0);
  hingeOffset.add(topFlange);
  topFlangeGeo.dispose();

  const topBoltGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.020 * S], [0.015 * S, 0.026 * S], [0, 0.026 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const tb = makeMesh(`hinge_top_bolt_${i + 1}`, topBoltGeo, matBrass);
    tb.position.set(Math.cos(ang) * (L.rTopFlange * 0.72), L.upperNeckH + L.topFlangeH - 0.010 * S, Math.sin(ang) * (L.rTopFlange * 0.72));
    hingeOffset.add(tb);
  }
  topBoltGeo.dispose();

  const topPortRingGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.022 * S], [0.056 * S, 0.030 * S], [0, 0.030 * S]
  ], 16);
  const topPortRing = makeMesh('hinge_top_port_collar', topPortRingGeo, matDark);
  topPortRing.position.set(0, L.upperNeckH + L.topFlangeH - 0.010 * S, 0);
  hingeOffset.add(topPortRing);
  topPortRingGeo.dispose();

  // --- Structure Knob: Locking Detent T-Pin, Grease Zerk & Knuckle Guard Collars ---
  if (hasLockingPin) {
    const lockBossGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.036 * S, 0.045 * S], [0.026 * S, 0.055 * S], [0, 0.055 * S]
    ], 12);
    const lockBoss = markNamedPart(makeMesh('hinge_lock_boss', lockBossGeo, matDark));
    lockBoss.rotation.z = Math.PI * 0.5;
    lockBoss.position.set(-(L.cheekX + L.cheekW * 0.45), L.hingeLocalY - 0.095 * S, 0.035 * S);
    turretPivot.add(lockBoss);
    lockBossGeo.dispose();

    const lockStemGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.014 * S, 0.085 * S], [0, 0.085 * S]
    ], 10);
    const lockStem = makeMesh('hinge_lock_stem', lockStemGeo, matSteel);
    lockStem.rotation.z = Math.PI * 0.5;
    lockStem.position.set(-(L.cheekX + L.cheekW * 0.45 + 0.038 * S), L.hingeLocalY - 0.095 * S, 0.035 * S);
    turretPivot.add(lockStem);
    lockStemGeo.dispose();

    const lockHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.032 * S, 0.135 * S, 0.010 * S, 1, 2.4));
    const lockHandle = markNamedPart(makeMesh('hinge_lock_t_handle', lockHandleGeo, matBrass));
    lockHandle.position.set(-(L.cheekX + L.cheekW * 0.45 + 0.120 * S), L.hingeLocalY - 0.095 * S, 0.035 * S);
    turretPivot.add(lockHandle);
    lockHandleGeo.dispose();

    const zerkGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.010 * S, 0.032 * S], [0.014 * S, 0.044 * S], [0, 0.048 * S]
    ], 10);
    const greaseZerk = makeMesh('hinge_grease_zerk', zerkGeo, matBrass);
    greaseZerk.rotation.x = Math.PI * 0.5;
    greaseZerk.position.set(0, 0.015 * S, L.rBarrel - 0.008 * S);
    hingeOffset.add(greaseZerk);
    zerkGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rBarrel * 0.98, 0.014 * S, 8, 20);
    guardRingGeo.rotateY(Math.PI * 0.5);
    for (const sgn of [-1, 1]) {
      const guard = makeMesh(`hinge_guard_collar_${sgn > 0 ? 'l' : 'r'}`, guardRingGeo, matBrass);
      guard.position.set(sgn * (L.barrelW * 0.42), 0, 0);
      hingeOffset.add(guard);
    }
    guardRingGeo.dispose();
  }

  // --- Sockets & Colliders ---
  addSocket('port_a', animGroup, [0, L.padH + 0.052 * S, -L.rBase * 1.02 - 0.075 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', hingeOffset, [0, L.upperNeckH + L.topFlangeH + 0.020 * S, 0], [-Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([padMesh, baseFlange, bearingRace], {
    name: 'col_swivel_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(turretPivot, {
    name: 'col_swivel_turret',
    type: 'box',
    parentNode: turretPivot,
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