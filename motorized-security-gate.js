// Asset: motorized_security_gate | Pack: boundary_fence | OpenPoly3D V1.0 Recipe
// Dual-leaf motorized swing security gate with telescoping linear actuators, RFID keypad, and optional overhead gantry.
// Grid-locked 2.000 m width (x in [-1.000, +1.000]) for seamless boundary_fence tiling.

export const meta = {
  id: 'motorized_security_gate',
  name: 'Motorized Security Gate',
  pack: 'boundary_fence',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_gate', 'motorized_access', 'tiling_fence'],
  sceneTags: ['security', 'gate', 'motorized', 'fence', 'industrial', 'barrier', 'modular'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2m modular fence snap mating plane at x = -1.0m',
    snap_right: 'Right 2m modular fence snap mating plane at x = +1.0m',
    top_stack: 'Top mount point on gantry beam or pier cap for cameras, beacons, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_steel',
      options: ['industrial_steel', 'hazard_depot', 'cyber_facility']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gateHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 2.0,
      max: 2.8,
      step: 0.2
    },
    picketCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasOverheadArch: {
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
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Industrial Motorized Gate',
      values: { colorway: 'industrial_steel', accentColor: '', gateHeight: 2.4, picketCount: 4, hasOverheadArch: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Low Open-Top Security Gate',
      values: { colorway: 'industrial_steel', accentColor: '', gateHeight: 2.0, picketCount: 3, hasOverheadArch: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Hazard Depot Gate',
      values: { colorway: 'hazard_depot', accentColor: '', gateHeight: 2.8, picketCount: 5, hasOverheadArch: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Cyber Facility Night Mode',
      values: { colorway: 'cyber_facility', accentColor: '#00E5FF', gateHeight: 2.4, picketCount: 5, hasOverheadArch: true, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Top Hazard Checkpoint',
      values: { colorway: 'hazard_depot', accentColor: '#FF9E2C', gateHeight: 2.6, picketCount: 4, hasOverheadArch: false, openAmount: 0.6, nightMode: false }
    }
  },
  relatedAssets: [
    'perimeter_barbed_fence',
    'security_guard_booth',
    'hydraulic_road_bollard',
    'rfid_access_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_steel', 'hazard_depot', 'cyber_facility'], 'industrial_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gateHeight = clamp(options.gateHeight, 2.0, 2.8, 2.4);
  const picketCount = clampInt(options.picketCount, 3, 5, 4);
  const hasOverheadArch = options.hasOverheadArch !== undefined ? Boolean(options.hasOverheadArch) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gateHeight, picketCount, hasOverheadArch, openAmount, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    industrial_steel: {
      concrete: '#767E8A',
      frame: '#424B57',
      trim: '#5A6472',
      hardware: '#A8B4C2',
      beacon: '#FF9E2C',
      led: '#00E5FF',
      stripe: '#F2B83B'
    },
    hazard_depot: {
      concrete: '#6E7278',
      frame: '#3A4048',
      trim: '#C9962E',
      hardware: '#9AA4B0',
      beacon: '#FF9E2C',
      led: '#3FB950',
      stripe: '#FFCA3A'
    },
    cyber_facility: {
      concrete: '#505866',
      frame: '#2B3240',
      trim: '#3C4759',
      hardware: '#B8C4D0',
      beacon: '#FF3B6B',
      led: '#00E5FF',
      stripe: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);
  const ledHex = resolveHex(accentColor, pal.led);

  const wallW = 2.0;
  const pierW = 0.28;
  const pierD = 0.32;
  const pierX = wallW * 0.5 - pierW * 0.5;
  const openW = wallW - pierW * 2;
  const capH = 0.075;
  const archH = 0.24;
  const totalH = gateHeight + capH + (hasOverheadArch ? archH : 0.16);
  const leafH = gateHeight - 0.16;
  const hingeX = openW * 0.5 - 0.04;
  const leafW = hingeX - 0.012;
  const frameD = 0.064;
  const stileW = 0.056;
  const railH = 0.058;
  const kickTopY = 0.58;
  const rBeacon = 0.048;
  const rCamLens = 0.024;
  const rPistonCyl = 0.028;
  const rPistonRod = 0.015;
  const rConduit = 0.012;

  const L = strictLayout({
    wallW, pierW, pierD, pierX, openW, gateH: gateHeight, capH, archH, totalH,
    leafH, hingeX, leafW, frameD, stileW, railH, kickTopY,
    picketCount, hasOverheadArch, openAmount,
    rBeacon, rCamLens, rPistonCyl, rPistonRod, rConduit
  });

  const smoothVal = roleProfile.smoothness || 2.5;
  const matConcrete = makeMat('mat_gate_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, aoYRange: [0, L.totalH]
  });
  const matFrame = makeMat('mat_gate_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.28, aoYRange: [0, L.totalH]
  });
  const matHardware = makeMat('mat_gate_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_gate_chrome', 'metal_hardware', {
    color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_gate_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_gate_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matBeacon = makeMat('mat_gate_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_gate_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_gate_concrete) matByName.mat_gate_concrete.color.set(p.concrete);
    if (matByName.mat_gate_frame) matByName.mat_gate_frame.color.set(p.frame);
    if (matByName.mat_gate_trim) matByName.mat_gate_trim.color.set(p.trim);
    if (matByName.mat_gate_hardware) matByName.mat_gate_hardware.color.set(p.hardware);
    if (matByName.mat_gate_beacon) {
      matByName.mat_gate_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_gate_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_gate_beacon, bHex, 1.55);
    }
    if (matByName.mat_gate_led) {
      matByName.mat_gate_led.color.set(lHex);
      setDayEmissive(matByName.mat_gate_led, lHex, 0.35);
      setNightEmissive(matByName.mat_gate_led, lHex, 1.65);
    }
  });

  // --- Decals ---
  const matHazardDecal = makeCanvasDecal('mat_gate_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const step = 36;
    for (let x = -h; x < w + h; x += step * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + step, h);
      ctx2d.lineTo(x + step + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(18, h * 0.26, w - 36, h * 0.48);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, h * 0.26, w - 36, h * 0.48);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTO GATE', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.12 });

  const matKeypadDecal = makeCanvasDecal('mat_gate_keypad_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#0F1824';
    ctx2d.fillRect(20, 18, w - 40, 56);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(20, 18, w - 40, 56);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(openAmount > 0.1 ? 'GRANTED' : 'SCAN ID', w * 0.5, 46, w - 52);
    const cols = 3;
    const rows = 4;
    const bw = 54;
    const bh = 28;
    const gx = 28;
    const gy = 92;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        ctx2d.fillStyle = (r === 3 && c === 0) ? '#C93B4B' : (r === 3 && c === 2) ? '#3B8C5A' : '#3A4454';
        ctx2d.fillRect(gx + c * (bw + 16), gy + r * (bh + 10), bw, bh);
      }
    }
  }, {
    width: 256, height: 256, roughness: 0.24, metalness: 0.10, transparent: false,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
  });

  const matVoltageDecal = makeCanvasDecal('mat_gate_voltage_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1F242B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1F242B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.55, 22);
    ctx2d.lineTo(w * 0.34, h * 0.54);
    ctx2d.lineTo(w * 0.52, h * 0.54);
    ctx2d.lineTo(w * 0.44, h - 22);
    ctx2d.lineTo(w * 0.68, h * 0.46);
    ctx2d.lineTo(w * 0.50, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.46, metalness: 0.08 });

  // --- Primary Structure: Left & Right 2.000m Grid-Locked Piers ---
  const pierGeo = makeRoundedBox(L.pierW, L.gateH, L.pierD, 0.012, { segments: 1, smoothness: smoothVal, flatAxes: ['x'] });
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.012, 0.24, L.pierD + 0.044, 0.012, 1, 2.6));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.008, L.capH, L.pierD + 0.036, 0.012, 1, 2.6));
  const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pierW - 0.014, 0.068, L.pierD + 0.024, 0.008, 1, 2.8));
  const photoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.095, 0.048, 0.006, 1, 2.6));
  const photoLensGeo = new THREE.CylinderGeometry(0.014, 0.014, 0.012, 8);
  photoLensGeo.rotateZ(Math.PI * 0.5);

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon, 0], [L.rBeacon * 0.96, 0.045], [L.rBeacon * 0.72, 0.088], [0, 0.105]
  ], 12);
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.032], [0, 0.032]
  ], 12);

  const piers = {};
  for (const sgn of [-1, 1]) {
    const tag = sgn < 0 ? 'l' : 'r';
    const pier = markNamedPart(makeMesh(`gate_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(sgn * L.pierX, L.gateH * 0.5, 0);
    animGroup.add(pier);
    piers[tag] = pier;

    const plinth = makeMesh(`pier_plinth_${tag}`, plinthGeo, matTrim);
    plinth.position.set(sgn * (L.pierX - 0.002), 0.12, 0);
    animGroup.add(plinth);

    const cap = makeMesh(`pier_cap_${tag}`, capGeo, matTrim);
    cap.position.set(sgn * (L.pierX - 0.002), L.gateH + L.capH * 0.5, 0);
    animGroup.add(cap);

    const midBand = makeMesh(`pier_collar_${tag}`, bandGeo, matFrame);
    midBand.position.set(sgn * (L.pierX - 0.003), L.gateH * 0.62, 0);
    animGroup.add(midBand);

    // Photocell infrared safety sensor on inner pier face
    const photoPod = makeMesh(`photocell_pod_${tag}`, photoGeo, matFrame);
    photoPod.position.set(sgn * (L.openW * 0.5 - 0.010), 0.42, 0.10);
    animGroup.add(photoPod);

    const photoLens = makeMesh(`photocell_lens_${tag}`, photoLensGeo, matLed, false);
    photoLens.position.set(sgn * (L.openW * 0.5 - 0.025), 0.42, 0.10);
    animGroup.add(photoLens);

    // Top strobe beacons when open-top, or shoulder beacons beside arch
    const beaconY = L.hasOverheadArch ? L.gateH + L.capH + L.archH : L.gateH + L.capH;
    const beaconX = sgn * (L.hasOverheadArch ? 0.78 : L.pierX - 0.01);
    const bBase = makeMesh(`beacon_base_${tag}`, beaconBaseGeo, matFrame);
    bBase.position.set(beaconX, beaconY, 0);
    animGroup.add(bBase);

    const bDome = markNamedPart(makeMesh(`beacon_dome_${tag}`, beaconDomeGeo, matBeacon, false));
    bDome.position.set(beaconX, beaconY + 0.030, 0);
    animGroup.add(bDome);
  }
  pierGeo.dispose(); plinthGeo.dispose(); capGeo.dispose(); bandGeo.dispose();
  photoGeo.dispose(); photoLensGeo.dispose(); beaconDomeGeo.dispose(); beaconBaseGeo.dispose();

  // --- Ground Threshold Sill & Track ---
  const sillMesh = markNamedPart(makeMesh(
    'gate_threshold_sill',
    makeRoundedBox(L.openW - 0.008, 0.028, 0.24, 0.006, 1, 2.8),
    matTrim
  ));
  sillMesh.position.set(0, 0.014, 0);
  animGroup.add(sillMesh);

  const trackStripGeo = makeRoundedBox(L.openW - 0.024, 0.012, 0.032, 0.003, 1, 2.8);
  for (const [ti, tz] of [[1, -0.065], [2, 0.065]]) {
    const strip = makeMesh(`gate_track_strip_${ti}`, trackStripGeo, matHardware);
    strip.position.set(0, 0.032, tz);
    animGroup.add(strip);
  }
  trackStripGeo.dispose();

  // --- Access Control Keypad on Front of Right Pier (+X, +Z) ---
  const keypadGeo = makeRecessedPanel(0.16, 0.24, 0.064, 0.020, 0.016, 0.008, { upAxis: '+z' });
  const keypadBox = markNamedPart(makeMesh('access_keypad_housing', keypadGeo, matFrame));
  keypadBox.position.set(L.pierX - 0.01, 1.18, L.pierD * 0.5 + 0.020);
  animGroup.add(keypadBox);
  keypadGeo.dispose();

  mountSurfaceDecal('access_keypad_screen', keypadBox, matKeypadDecal, [0.115, 0.185], {
    face: '+z', insideRecess: true, recessDepth: 0.016, surfaceOffset: 0.004, parent: animGroup
  });

  const keypadHood = makeMesh(
    'access_keypad_hood',
    bakeConvexEdgeHighlight(makeRoundedBox(0.172, 0.022, 0.088, 0.005, 1, 2.8)),
    matHardware
  );
  keypadHood.position.set(L.pierX - 0.01, 1.305, L.pierD * 0.5 + 0.034);
  animGroup.add(keypadHood);

  const statusBar = makeMesh(
    'access_status_led',
    makeRoundedBox(0.09, 0.016, 0.014, 0.004, 1, 2.6),
    matLed,
    false
  );
  statusBar.position.set(L.pierX - 0.01, 1.288, L.pierD * 0.5 + 0.056);
  animGroup.add(statusBar);

  // --- Motorized Drive Control Cabinet on Rear of Left Pier (-X, -Z) ---
  const ctrlBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20, 0.34, 0.12, 0.012, 1, 2.6));
  const ctrlBox = markNamedPart(makeMesh('motor_control_box', ctrlBoxGeo, matFrame));
  ctrlBox.position.set(-L.pierX + 0.01, 0.88, -(L.pierD * 0.5 + 0.045));
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  mountSurfaceDecal('motor_voltage_warning', ctrlBox, matVoltageDecal, [0.095, 0.095], {
    face: '-z', surfaceOffset: 0.0045, parent: animGroup
  });

  const conduitGeo = makeTaperedTube([
    [-L.pierX + 0.01, 0.72, -(L.pierD * 0.5 + 0.055)],
    [-L.pierX + 0.01, 0.54, -(L.pierD * 0.5 + 0.055)],
    [-L.openW * 0.5 + 0.02, 0.50, -0.14]
  ], L.rConduit, 10, 8, { profile: 'round' });
  const conduitMesh = makeMesh('motor_power_conduit', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // --- Optional Overhead Security Gantry Arch (structure knob) ---
  let archBeamMesh = null;
  if (L.hasOverheadArch) {
    const archGeo = bakeConvexEdgeHighlight(makeRoundedBox(1.92, L.archH, L.pierD - 0.02, 0.014, 1, 2.6));
    archBeamMesh = markNamedPart(makeMesh('gate_overhead_arch', archGeo, matFrame));
    archBeamMesh.position.set(0, L.gateH + L.capH + L.archH * 0.5, 0);
    animGroup.add(archBeamMesh);
    archGeo.dispose();

    const matSignDecal = makeCanvasDecal('mat_gate_header_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1D232B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.stripe;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.stripe;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RESTRICTED ACCESS', w * 0.5, h * 0.5, w - 56);
    }, { width: 512, height: 128, roughness: 0.36, metalness: 0.14 });

    mountSurfaceDecal('gate_header_sign_front', archBeamMesh, matSignDecal, [1.16, 0.165], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    // Asymmetric security dome/bullet camera on right side of overhead gantry
    const camMount = makeMesh('security_cam_bracket', makeRoundedBox(0.055, 0.055, 0.10, 0.008, 1, 2.6), matHardware);
    camMount.position.set(0.56, L.gateH + L.capH + 0.06, L.pierD * 0.5 + 0.03);
    animGroup.add(camMount);

    const camBody = markNamedPart(makeMesh('security_cam_body', makeRoundedBox(0.075, 0.068, 0.14, 0.012, 1, 2.6), matConcrete));
    camBody.position.set(0.56, L.gateH + L.capH + 0.02, L.pierD * 0.5 + 0.10);
    camBody.rotation.x = 0.28;
    animGroup.add(camBody);

    const camLensGeo = new THREE.CylinderGeometry(L.rCamLens, L.rCamLens * 0.85, 0.025, 10);
    camLensGeo.rotateX(Math.PI * 0.5);
    const camLens = makeMesh('security_cam_lens', camLensGeo, matGlass);
    camLens.position.set(0.56, L.gateH + L.capH + 0.002, L.pierD * 0.5 + 0.168);
    camLens.rotation.x = 0.28;
    animGroup.add(camLens);
    camLensGeo.dispose();

    // Twin overhead downlight strips under gantry
    const lampGeo = makeRoundedBox(0.28, 0.018, 0.06, 0.004, 1, 2.6);
    for (const [li, lx] of [[1, -0.34], [2, 0.34]]) {
      const lamp = makeMesh(`gantry_downlight_${li}`, lampGeo, matLed, false);
      lamp.position.set(lx, L.gateH + L.capH - 0.004, 0);
      animGroup.add(lamp);
    }
    lampGeo.dispose();
  }

  // --- Dual Articulated Motorized Gate Leaves (door_l_pivot, door_r_pivot) ---
  const openRad = L.openAmount * 1.48;
  const leafOffMap = {};
  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018, 0], [0.018, 0], [0.012, 0.048], [0, 0.088], [-0.012, 0.048]],
    0.020, 0.004, { axis: 'z', cornerRadius: 0.003, bevelSegments: 1 }
  ));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.095, 10);
  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075, 0.072, 0.042, 0.006, 1, 2.6));
  const motorMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065, 0.095, 0.12, 0.008, 1, 2.6));

  for (const side of ['l', 'r']) {
    const isLeft = side === 'l';
    const dir = isLeft ? 1 : -1;
    const pivotX = isLeft ? -L.hingeX : L.hingeX;
    const pierInnerX = isLeft ? -L.openW * 0.5 : L.openW * 0.5;
    const limitsY = isLeft ? [-95, 0] : [0, 95];
    const previewRotY = isLeft ? -openRad : openRad;

    // Stationary pier-side hinge plates + actuator rear mount
    for (const [hi, hy] of [[1, 0.34], [2, L.leafH - 0.24]]) {
      const hPlate = makeMesh(`gate_hinge_plate_${side}_${hi}`, hingePlateGeo, matHardware);
      hPlate.position.set(pierInnerX + dir * 0.016, hy, 0);
      animGroup.add(hPlate);

      const hPin = makeMesh(`gate_hinge_pin_${side}_${hi}`, hingeKnuckleGeo, matChrome);
      hPin.position.set(pivotX, hy, 0);
      animGroup.add(hPin);
    }

    const motorBracket = makeMesh(`actuator_pier_bracket_${side}`, motorMountGeo, matHardware);
    motorBracket.position.set(pierInnerX - dir * 0.010, 0.48, -0.12);
    animGroup.add(motorBracket);

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [pivotX, 0.045, 0], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: limitsY },
      defaultOpenRatio: L.openAmount
    }));

    const doorOff = makeOffsetGroup(doorPivot, `door_${side}_open_offset`, { rot: [0, previewRotY, 0] });
    leafOffMap[side] = doorOff;

    // Outer vertical stiles (hinge stile & center meeting stile)
    const stileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stileW, L.leafH, L.frameD, 0.008, 1, 2.6));
    const hingeStile = markNamedPart(makeMesh(`gate_hinge_stile_${side}`, stileGeo, matFrame));
    hingeStile.position.set(dir * (L.stileW * 0.5), L.leafH * 0.5, 0);
    doorOff.add(hingeStile);

    const meetStile = makeMesh(`gate_meet_stile_${side}`, stileGeo, matFrame);
    meetStile.position.set(dir * (L.leafW - L.stileW * 0.5), L.leafH * 0.5, 0);
    doorOff.add(meetStile);
    stileGeo.dispose();

    // Rubber safety bumper along center meeting edge
    const bumper = makeMesh(
      `gate_safety_bumper_${side}`,
      makeRoundedBox(0.016, L.leafH - 0.04, L.frameD - 0.014, 0.005, 1, 2.5),
      matRubber
    );
    bumper.position.set(dir * (L.leafW + 0.004), L.leafH * 0.5, 0);
    doorOff.add(bumper);

    // Horizontal rails cleanly spanning between inner faces of the stiles
    const innerSpanW = L.leafW - L.stileW * 2;
    const innerCenterX = dir * (L.leafW * 0.5);
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(innerSpanW, L.railH, L.frameD - 0.008, 0.007, 1, 2.6));
    for (const [rName, ry] of [
      ['bot', L.railH * 0.5 + 0.01],
      ['mid', L.kickTopY],
      ['top', L.leafH - L.railH * 0.5 - 0.01]
    ]) {
      const rail = makeMesh(`gate_rail_${rName}_${side}`, railGeo, matFrame);
      rail.position.set(innerCenterX, ry, 0);
      doorOff.add(rail);
    }
    railGeo.dispose();

    // Armored lower kick panel with recessed bevel face + hazard decal
    const kickH = L.kickTopY - L.railH - 0.01;
    const kickGeo = makeRecessedPanel(innerSpanW - 0.006, kickH, L.frameD - 0.014, 0.036, 0.014, 0.006, { upAxis: '+z' });
    const kickMesh = markNamedPart(makeMesh(`gate_kick_panel_${side}`, kickGeo, matTrim));
    kickMesh.position.set(innerCenterX, L.railH + 0.01 + kickH * 0.5, 0);
    doorOff.add(kickMesh);
    kickGeo.dispose();

    mountSurfaceDecal(`gate_hazard_stripe_${side}`, kickMesh, matHazardDecal, [innerSpanW * 0.78, kickH * 0.58], {
      face: '+z', insideRecess: true, recessDepth: 0.014, surfaceOffset: 0.004, parent: doorOff
    });

    // Vertical security picket bars + spear finials (picketCount knob)
    const picketBotY = L.kickTopY + L.railH * 0.5 - 0.008;
    const picketTopY = L.leafH - L.railH - 0.002;
    const picketH = picketTopY - picketBotY;
    const picketGeo = makeRoundedBox(0.024, picketH, 0.024, 0.005, 1, 2.6);
    for (let pi = 0; pi < L.picketCount; pi++) {
      const frac = (pi + 1) / (L.picketCount + 1);
      const px = dir * (L.stileW + innerSpanW * frac);
      const picket = makeMesh(`gate_picket_${side}_${pi + 1}`, picketGeo, matHardware);
      picket.position.set(px, picketBotY + picketH * 0.5, 0);
      doorOff.add(picket);

      const finial = makeMesh(`gate_finial_${side}_${pi + 1}`, finialGeo, matHardware);
      finial.position.set(px, L.leafH - 0.012, 0);
      doorOff.add(finial);
    }
    picketGeo.dispose();

    // Rear diagonal structural tension brace (back_34 detail)
    makeStrutBetween(
      `gate_rear_brace_${side}`,
      [dir * (L.stileW + 0.02), L.kickTopY + 0.06, -0.020],
      [dir * (L.leafW - L.stileW - 0.02), L.leafH - 0.14, -0.020],
      0.013,
      matTrim,
      { embed: 0.012, radialSeg: 8, parent: doorOff }
    );

    // Center electromagnetic lock block at mid-rail
    const magLock = makeMesh(
      `gate_maglock_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.048, 0.11, L.frameD + 0.016, 0.006, 1, 2.6)),
      matHardware
    );
    magLock.position.set(dir * (L.leafW - 0.032), L.kickTopY + 0.42, 0);
    doorOff.add(magLock);

    // Leaf-side actuator clevis bracket
    const leafClevis = makeMesh(
      `actuator_leaf_clevis_${side}`,
      makeRoundedBox(0.056, 0.062, 0.044, 0.006, 1, 2.6),
      matHardware
    );
    leafClevis.position.set(dir * 0.34, 0.435, -0.040);
    doorOff.add(leafClevis);

    // Telescoping electro-mechanical linear gate actuator (coupled look_at_pair)
    buildTelescopingPiston(
      `motor_actuator_${side}`,
      animGroup,
      [pierInnerX - dir * 0.015, 0.48, -0.135],
      doorOff,
      [dir * 0.34, 0.435, -0.048],
      [L.rPistonCyl, L.rPistonRod],
      { cylinder: matFrame, rod: matChrome },
      { embed: 0.012, maxStrokeRatio: 1.85 }
    );
  }
  finialGeo.dispose(); hingeKnuckleGeo.dispose(); hingePlateGeo.dispose(); motorMountGeo.dispose();

  // --- Standard Modular 2m Sockets & Analytical Colliders ---
  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket(
    'top_stack',
    animGroup,
    L.hasOverheadArch ? [0, L.gateH + L.capH + L.archH, 0] : [-L.pierX, L.gateH + L.capH, 0],
    [0, 0, 0],
    { accepts: ['prop_small', 'vfx_status'] }
  );

  addAutoCollider(piers.l, { name: 'col_pier_l', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(piers.r, { name: 'col_pier_r', type: 'box', parentNode: animGroup, layer: 'architecture' });
  addAutoCollider(leafOffMap.l, { name: 'col_gate_leaf_l', type: 'box', parentNode: leafOffMap.l, layer: 'mechanism' });
  addAutoCollider(leafOffMap.r, { name: 'col_gate_leaf_r', type: 'box', parentNode: leafOffMap.r, layer: 'mechanism' });
  if (archBeamMesh) {
    addAutoCollider(archBeamMesh, { name: 'col_overhead_arch', type: 'box', parentNode: animGroup, layer: 'architecture' });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}