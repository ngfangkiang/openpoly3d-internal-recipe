// Asset: hoverbike_charging_dock | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: 16C Precision Machinery — Inductive Hoverbike Charging Dock with spinning Y-axis rotor,
// articulated magnetic docking clamps + telescoping hydraulic pistons, telemetry display, and optional gantry canopy.

export const meta = {
  id: 'hoverbike_charging_dock',
  name: 'Hoverbike Charging Dock',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'vehicle_docking', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['hoverbike', 'charging', 'dock', 'scifi', 'space', 'machinery', 'energy', 'station'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left rear high-voltage coolant/power conduit flange',
    port_b: 'Right rear high-voltage coolant/power conduit flange',
    dock_pad_center: 'Center of inductive landing bay for docked hoverbike VFX or status props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'cyber_cobalt', 'foundry_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padLength: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.90,
      max: 2.75,
      step: 0.05
    },
    hasOverheadCanopy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    clampOpen: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Supercharger',
      values: { colorway: 'orbital_white', accentColor: '', padLength: 2.30, hasOverheadCanopy: true, clampOpen: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Pad',
      values: { colorway: 'cyber_cobalt', accentColor: '', padLength: 1.90, hasOverheadCanopy: false, clampOpen: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Foundry Gantry',
      values: { colorway: 'foundry_amber', accentColor: '', padLength: 2.75, hasOverheadCanopy: true, clampOpen: 0.7, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Active Cyber Bay',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', padLength: 2.35, hasOverheadCanopy: true, clampOpen: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Air Wide Bay',
      values: { colorway: 'foundry_amber', accentColor: '#FF9E2C', padLength: 2.50, hasOverheadCanopy: false, clampOpen: 0.9, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'scifi_hoverbike',
    'plasma_fuel_cell',
    'orbital_repair_drone',
    'modular_hangar_bay'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'cyber_cobalt', 'foundry_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padLength = clamp(options.padLength, 1.90, 2.75, 2.30);
  const hasOverheadCanopy = options.hasOverheadCanopy !== undefined ? Boolean(options.hasOverheadCanopy) : true;
  const clampOpen = clamp(options.clampOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, padLength, hasOverheadCanopy, clampOpen, nightMode, scale: scaleVal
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
    orbital_white: { armor: '#DCE4EC', frame: '#3A414A', pad: '#262B33', chrome: '#B8C4D0', glow: '#00E5FF', stripe: '#FF9E2C' },
    cyber_cobalt:  { armor: '#2F6FD6', frame: '#2B313C', pad: '#1F242C', chrome: '#C2CDD8', glow: '#FF3B6B', stripe: '#00E5FF' },
    foundry_amber: { armor: '#D49A3A', frame: '#363C44', pad: '#25282E', chrome: '#B0BAC4', glow: '#3FB950', stripe: '#E6B84C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const padW = 1.48 * S;
  const padH = 0.14 * S;
  const padL = padLength * S;
  const padCenterZ = 0.18 * S;
  const padRearZ = padCenterZ - padL * 0.5;
  const padFrontZ = padCenterZ + padL * 0.5;
  const pylonW = 1.18 * S;
  const pylonH = 1.62 * S;
  const pylonD = 0.58 * S;
  const pylonZ = padRearZ - pylonD * 0.28;
  const pylonFrontZ = pylonZ + pylonD * 0.5;
  const rotorZ = padCenterZ + 0.18 * S;
  const rRotor = 0.42 * S;
  const rCore = 0.14 * S;
  const rGauge = 0.095 * S;
  const clampX = padW * 0.44;
  const clampY = padH;
  const clampZ = rotorZ;
  const canopyY = 2.08 * S;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.35);

  const L = strictLayout({
    S, padW, padH, padL, padCenterZ, padRearZ, padFrontZ,
    pylonW, pylonH, pylonD, pylonZ, pylonFrontZ,
    rotorZ, rRotor, rCore, rGauge,
    clampX, clampY, clampZ, canopyY, smooth, hasOverheadCanopy
  });

  const matPadBase = makeMat('mat_dock_pad_base', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matArmor = makeMat('mat_dock_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_dock_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matChrome = makeMat('mat_dock_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_dock_rotor', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matCable = makeMat('mat_dock_cable', 'secondary_trim', {
    color: '#2B3038', roughness: 0.78, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_dock_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false
  });
  const matGlow = makeMat('mat_dock_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_dock_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A52';
    ctx2d.lineWidth = 2;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HOVERBIKE BAY 04', 28, 56, w - 56);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('IND-SYNC  420 kW', 28, 96, w - 56);
    ctx2d.fillStyle = '#192838';
    ctx2d.fillRect(28, 122, w - 56, 36);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(34, 128, (w - 68) * 0.84, 24);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CHARGE: 84%  CLAMP LOCK', 28, 196, w - 56);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 224);
    ctx2d.lineTo(110, 224);
    ctx2d.lineTo(145, 206);
    ctx2d.lineTo(185, 232);
    ctx2d.lineTo(235, 212);
    ctx2d.lineTo(w - 28, 212);
    ctx2d.stroke();
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.05, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.24,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.05
  });

  const matGaugeDecal = makeCanvasDecal('mat_dock_gauge', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#141B24';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad, 0, Math.PI * 2); ctx2d.fill();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2); ctx2d.stroke();
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 0.78 + (i / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = i >= 6 ? '#FF9E2C' : glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * (rad - 34), cy + Math.sin(a) * (rad - 34));
      ctx2d.lineTo(cx + Math.cos(a) * (rad - 16), cy + Math.sin(a) * (rad - 16));
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', cx, cy + rad * 0.52, rad * 1.1);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10
  });

  const matHazardDecal = makeCanvasDecal('mat_dock_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const step = 64;
    for (let x = -h; x < w + h; x += step) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 28, h);
      ctx2d.lineTo(x + 28 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.30, 14, w * 0.40, h - 28);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DOCK ZONE', w * 0.5, h * 0.64, w * 0.36);
  }, { width: 512, height: 128, roughness: 0.68, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dock_armor) matByName.mat_dock_armor.color.set(p.armor);
    if (matByName.mat_dock_frame) matByName.mat_dock_frame.color.set(p.frame);
    if (matByName.mat_dock_pad_base) matByName.mat_dock_pad_base.color.set(p.pad);
    if (matByName.mat_dock_chrome) matByName.mat_dock_chrome.color.set(p.chrome);
    if (matByName.mat_dock_rotor) matByName.mat_dock_rotor.color.set(p.chrome);
    if (matByName.mat_dock_glow) {
      matByName.mat_dock_glow.color.set(g);
      setDayEmissive(matByName.mat_dock_glow, g, 0.28);
      setNightEmissive(matByName.mat_dock_glow, g, 1.55);
    }
    if (matByName.mat_dock_gauge) {
      setDayEmissive(matByName.mat_dock_gauge, g, 0.20);
      setNightEmissive(matByName.mat_dock_gauge, g, 1.10);
    }
    if (matByName.mat_dock_screen) {
      setDayEmissive(matByName.mat_dock_screen, '#FFFFFF', 0.24);
      setNightEmissive(matByName.mat_dock_screen, '#FFFFFF', 1.05);
    }
  });

  // 1. Primary Inductive Landing Pad Base & Entry Ramp
  const padBaseGeo = makeRoundedBox(L.padW, L.padH, L.padL, 0.032 * S, 2, L.smooth);
  const padBase = markNamedPart(makeMesh('dock_pad_base', padBaseGeo, matPadBase));
  padBase.position.set(0, L.padH * 0.5, L.padCenterZ);
  animGroup.add(padBase);
  padBaseGeo.dispose();

  const padTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.12 * S, 0.026 * S, L.padL - 0.16 * S, 0.010 * S, 1, 2.5));
  const padTrim = makeMesh('dock_pad_deck_plate', padTrimGeo, matFrame);
  padTrim.position.set(0, L.padH + 0.008 * S, L.padCenterZ);
  animGroup.add(padTrim);
  padTrimGeo.dispose();

  const rampPts = [
    [-L.padW * 0.44, 0],
    [L.padW * 0.44, 0],
    [L.padW * 0.36, 0.24 * S],
    [-L.padW * 0.36, 0.24 * S]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, 0.08 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 }));
  const rampMesh = markNamedPart(makeMesh('dock_entry_ramp', rampGeo, matFrame));
  rampMesh.position.set(0, 0.04 * S, L.padFrontZ + 0.07 * S);
  animGroup.add(rampMesh);
  rampGeo.dispose();

  mountSurfaceDecal('dock_hazard_strip', padTrim, matHazardDecal, [L.padW * 0.68, 0.16 * S], {
    face: '+y',
    offsetUV: [0, -(L.padL * 0.5 - 0.24 * S)],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const cornerFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.padH + 0.028 * S, 0.18 * S, 0.018 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.024 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`dock_corner_anchor_${tag}`, cornerFootGeo, matFrame);
      foot.position.set(sx * (L.padW * 0.48), (L.padH + 0.028 * S) * 0.5, L.padCenterZ + sz * (L.padL * 0.44));
      animGroup.add(foot);

      const bolt = makeMesh(`dock_anchor_bolt_${tag}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.padW * 0.48), L.padH + 0.036 * S, L.padCenterZ + sz * (L.padL * 0.44));
      animGroup.add(bolt);
    }

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.055 * S, L.padL * 0.64, 0.012 * S, 1, 2.5));
    const rail = makeMesh(`dock_side_guide_${sx > 0 ? 'l' : 'r'}`, railGeo, matArmor);
    rail.position.set(sx * (L.padW * 0.48), L.padH + 0.032 * S, L.padCenterZ + 0.02 * S);
    animGroup.add(rail);
    railGeo.dispose();

    const stripGeo = makeRoundedBox(0.022 * S, 0.016 * S, L.padL * 0.50, 0.005 * S, 1, 2.5);
    const strip = makeMesh(`dock_pad_led_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
    strip.position.set(sx * (L.padW * 0.43), L.padH + 0.024 * S, L.padCenterZ + 0.02 * S);
    animGroup.add(strip);
    stripGeo.dispose();
  }
  cornerFootGeo.dispose();
  boltGeo.dispose();

  // 2. Spinning Concentric Inductive Rotor & Core Pivot (Zeroed Rest Pose, Radial-Y AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.padH + 0.030 * S, L.rotorZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorOuterGeo = new THREE.TorusGeometry(L.rRotor, 0.032 * S, 10, 28);
  rotorOuterGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('dock_inductive_rotor_ring', rotorOuterGeo, matRotor)));
  rotorOuterGeo.dispose();

  const rotorInnerGeo = new THREE.TorusGeometry(L.rRotor * 0.68, 0.018 * S, 8, 24);
  rotorInnerGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('dock_inductive_inner_ring', rotorInnerGeo, matGlow, false));
  rotorInnerGeo.dispose();

  const rotorVaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.028 * S, L.rRotor * 0.56, 0.008 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const vane = makeMesh(`dock_rotor_vane_${i + 1}`, rotorVaneGeo, matRotor);
    vane.position.set(Math.sin(ang) * (L.rRotor * 0.72), 0.006 * S, Math.cos(ang) * (L.rRotor * 0.72));
    vane.rotation.y = ang;
    rotorPivot.add(vane);
  }
  rotorVaneGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.padH + 0.044 * S, L.rotorZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreHousingGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rCore * 1.15, -0.022 * S], [L.rCore * 1.05, 0.024 * S], [L.rCore * 0.72, 0.036 * S], [0, 0.036 * S]
  ], 16);
  corePivot.add(makeMesh('dock_core_collar', coreHousingGeo, matFrame));
  coreHousingGeo.dispose();
  const coreLensGeo = makeLatheProfile([
    [0, 0.028 * S], [L.rCore * 0.66, 0.028 * S], [L.rCore * 0.52, 0.052 * S], [0, 0.058 * S]
  ], 14);
  corePivot.add(markNamedPart(makeMesh('dock_core_emitter', coreLensGeo, matGlow, false)));
  coreLensGeo.dispose();

  // 3. Articulated Magnetic Docking Clamps + Telescoping Hydraulic Pistons
  const openRad = clampOpen * 0.62;
  const clampArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.44 * S, 0.24 * S, 0.020 * S, 2, L.smooth));
  const clampJawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, 0.30 * S, 0.018 * S, 1, 2.5));
  const clampPadGeo = makeRoundedBox(0.032 * S, 0.11 * S, 0.24 * S, 0.008 * S, 1, 2.5);
  const pistonLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.08 * S, 0.14 * S, 0.012 * S, 1, 2.6));

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const clampPivot = markNamedPart(mountPivotAtLocal(`clamp_${sideTag}_pivot`, animGroup, [sgn * L.clampX, L.clampY, L.clampZ], {
      role: 'docking_clamp',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: sgn > 0 ? { z: [-42, 0] } : { z: [0, 42] },
      defaultOpenRatio: clampOpen
    }));
    const clampOffset = makeOffsetGroup(clampPivot, `clamp_${sideTag}_offset`, { rot: [0, 0, -sgn * openRad] });

    const knuckleGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.28 * S, 12);
    knuckleGeo.rotateX(Math.PI * 0.5);
    const knuckle = makeMesh(`dock_clamp_knuckle_${sideTag}`, knuckleGeo, matChrome);
    clampOffset.add(knuckle);
    knuckleGeo.dispose();

    const arm = makeMesh(`dock_clamp_arm_${sideTag}`, clampArmGeo, matArmor);
    arm.position.set(0, 0.21 * S, 0);
    clampOffset.add(arm);

    const jaw = makeMesh(`dock_clamp_jaw_${sideTag}`, clampJawGeo, matFrame);
    jaw.position.set(-sgn * 0.055 * S, 0.42 * S, 0);
    clampOffset.add(jaw);

    const magPad = makeMesh(`dock_clamp_magpad_${sideTag}`, clampPadGeo, matGlow, false);
    magPad.position.set(-sgn * 0.125 * S, 0.42 * S, 0);
    clampOffset.add(magPad);

    const lug = makeMesh(`dock_piston_lug_${sideTag}`, pistonLugGeo, matFrame);
    lug.position.set(sgn * (L.padW * 0.53), L.padH * 0.62, L.clampZ);
    animGroup.add(lug);

    buildTelescopingPiston(
      `clamp_piston_${sideTag}`,
      animGroup,
      [sgn * (L.padW * 0.54), L.padH * 0.72, L.clampZ],
      clampOffset,
      [sgn * 0.055 * S, 0.24 * S, 0],
      [0.026 * S, 0.015 * S],
      { cylinder: matFrame, rod: matChrome },
      { embed: 0.022 * S, maxStrokeRatio: 1.85 }
    );
  }
  clampArmGeo.dispose();
  clampJawGeo.dispose();
  clampPadGeo.dispose();
  pistonLugGeo.dispose();

  // 4. Main Power Pylon, Telemetry Bay, Circular Voltage Gauge & Back-3/4 Cooling Detail
  const pylonPlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW + 0.14 * S, 0.22 * S, L.pylonD + 0.12 * S, 0.026 * S, 2, L.smooth));
  const pylonPlinth = makeMesh('dock_pylon_plinth', pylonPlinthGeo, matFrame);
  pylonPlinth.position.set(0, 0.11 * S, L.pylonZ);
  animGroup.add(pylonPlinth);
  pylonPlinthGeo.dispose();

  const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.pylonH - 0.18 * S, L.pylonD, 0.052 * S, 2, L.smooth, 0.90));
  const pylonBody = markNamedPart(makeMesh('dock_pylon_body', pylonBodyGeo, matArmor));
  pylonBody.position.set(0, 0.18 * S + (L.pylonH - 0.18 * S) * 0.5, L.pylonZ);
  animGroup.add(pylonBody);
  pylonBodyGeo.dispose();

  const pylonCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 0.94, 0.12 * S, L.pylonD * 0.96, 0.026 * S, 2, L.smooth));
  const pylonCap = markNamedPart(makeMesh('dock_pylon_cap', pylonCapGeo, matFrame));
  pylonCap.position.set(0, L.pylonH + 0.04 * S, L.pylonZ);
  animGroup.add(pylonCap);
  pylonCapGeo.dispose();

  const screenBayGeo = makeRecessedPanel(0.68 * S, 0.38 * S, 0.10 * S, 0.042 * S, 0.045 * S, 0.012 * S, { face: '+z' });
  const screenBay = markNamedPart(makeMesh('dock_telemetry_bay', screenBayGeo, matFrame));
  screenBay.position.set(-0.08 * S, 1.18 * S, L.pylonFrontZ + 0.024 * S);
  animGroup.add(screenBay);
  screenBayGeo.dispose();

  mountSurfaceDecal('dock_telemetry_screen', screenBay, matScreenDecal, [0.56 * S, 0.28 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.040 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(0.58 * S, 0.29 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const screenGlass = makeMesh('dock_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(-0.08 * S, 1.18 * S, L.pylonFrontZ + 0.068 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.036 * S], [L.rGauge * 0.96, 0.044 * S], [0, 0.044 * S]
  ], 18);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('dock_voltage_gauge_bezel', gaugeBezelGeo, matChrome));
  gaugeBezel.position.set(0.37 * S, 1.18 * S, L.pylonFrontZ + 0.016 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('dock_voltage_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Lower front charger coupler bay
  const couplerBayGeo = makeRecessedPanel(0.54 * S, 0.26 * S, 0.09 * S, 0.036 * S, 0.042 * S, 0.010 * S, { face: '+z' });
  const couplerBay = makeMesh('dock_coupler_bay', couplerBayGeo, matFrame);
  couplerBay.position.set(0, 0.64 * S, L.pylonFrontZ + 0.018 * S);
  animGroup.add(couplerBay);
  couplerBayGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.048 * S, 0.095 * S], [0, 0.095 * S]
  ], 12);
  nozzleGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const nozzle = makeMesh(`dock_charge_nozzle_${sx > 0 ? 'l' : 'r'}`, nozzleGeo, matChrome);
    nozzle.position.set(sx * 0.13 * S, 0.64 * S, L.pylonFrontZ + 0.010 * S);
    animGroup.add(nozzle);
  }
  nozzleGeo.dispose();

  // Rear cooling fins & power junction box (Back-3/4 visual richness)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.84 * S, 0.040 * S, 0.095 * S, 0.008 * S, 1, 2.6));
  for (let f = 0; f < 5; f++) {
    const fin = makeMesh(`dock_rear_heatsink_${f + 1}`, finGeo, matFrame);
    fin.position.set(0, 0.52 * S + f * 0.17 * S, L.pylonZ - L.pylonD * 0.5 - 0.036 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const rearBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.52 * S, 0.28 * S, 0.14 * S, 0.018 * S, 1, 2.5));
  const rearBox = makeMesh('dock_rear_junction_box', rearBoxGeo, matFrame);
  rearBox.position.set(0, 0.28 * S, L.pylonZ - L.pylonD * 0.5 - 0.055 * S);
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  // Side pipe flanges (port_a, port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.13 * S, 0], [0.13 * S, 0.036 * S], [0.095 * S, 0.036 * S], [0.095 * S, 0.14 * S], [0, 0.14 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = makeMesh(`dock_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matChrome);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.pylonW * 0.48), 0.78 * S, L.pylonZ - 0.04 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // Hero Asymmetry A (-X): Heavy Power Umbilical Cable linking pylon to inductive pad
  const cablePts = [
    [-L.pylonW * 0.46, 0.54 * S, L.pylonZ + 0.08 * S],
    [-L.pylonW * 0.60, 0.44 * S, L.pylonZ + 0.28 * S],
    [-L.padW * 0.50, 0.24 * S, L.padRearZ + 0.28 * S],
    [-L.padW * 0.44, L.padH * 0.55, L.rotorZ - 0.46 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, [0.042 * S, 0.038 * S, 0.038 * S, 0.042 * S], 18, 10, { capEnds: true });
  const cableMesh = markNamedPart(makeMesh('dock_power_umbilical', cableGeo, matCable));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // Hero Asymmetry B (+X): Side Telemetry Antenna & Status Beacon Mast
  const mastBase = makeMesh('dock_antenna_mount', bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.16 * S, 0.14 * S, 0.016 * S, 1, 2.5)), matFrame);
  mastBase.position.set(L.pylonW * 0.50, 1.38 * S, L.pylonZ - 0.04 * S);
  animGroup.add(mastBase);

  const mastRod = makeStrutBetween(
    'dock_antenna_mast',
    [L.pylonW * 0.52, 1.42 * S, L.pylonZ - 0.04 * S],
    [L.pylonW * 0.52, 2.26 * S, L.pylonZ - 0.04 * S],
    [0.024 * S, 0.015 * S],
    matChrome,
    { embed: 0.02 * S, parent: animGroup }
  );
  markNamedPart(mastRod);

  const beaconMesh = markNamedPart(makeMesh('dock_status_beacon', new THREE.SphereGeometry(0.056 * S, 12, 10), matGlow, false));
  beaconMesh.position.set(L.pylonW * 0.52, 2.30 * S, L.pylonZ - 0.04 * S);
  animGroup.add(beaconMesh);

  // 5. Optional Cantilevered Overhead Charging Gantry Canopy (Structure Knob)
  let canopyRoof = null;
  if (hasOverheadCanopy) {
    const canopySpanZ = (L.rotorZ + 0.24 * S) - L.pylonZ;
    const canopyCenterZ = L.pylonZ + canopySpanZ * 0.5;
    const canopyW = 1.12 * S;

    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const riserPts = [
        [sgn * 0.42 * S, L.pylonH - 0.02 * S, L.pylonZ - 0.04 * S],
        [sgn * 0.42 * S, L.canopyY - 0.08 * S, L.pylonZ + 0.08 * S],
        [sgn * 0.42 * S, L.canopyY, L.rotorZ + 0.12 * S]
      ];
      const ribGeo = makeTaperedTube(riserPts, [0.072 * S, 0.068 * S, 0.052 * S], 14, 8, { profile: 'rect', capEnds: true });
      animGroup.add(makeMesh(`dock_canopy_rib_${sideTag}`, ribGeo, matFrame));
      ribGeo.dispose();

      makeStrutBetween(
        `dock_canopy_brace_${sideTag}`,
        [sgn * 0.42 * S, L.pylonH - 0.28 * S, L.pylonFrontZ - 0.04 * S],
        [sgn * 0.42 * S, L.canopyY - 0.04 * S, L.pylonFrontZ + 0.42 * S],
        0.028 * S,
        matChrome,
        { embed: 0.025 * S, parent: animGroup }
      );
    }

    const roofGeo = bakeConvexEdgeHighlight(makeRoundedBox(canopyW, 0.10 * S, canopySpanZ, 0.028 * S, 2, L.smooth));
    canopyRoof = markNamedPart(makeMesh('dock_canopy_roof', roofGeo, matArmor));
    canopyRoof.position.set(0, L.canopyY + 0.02 * S, canopyCenterZ);
    animGroup.add(canopyRoof);
    roofGeo.dispose();

    // Top-down view collector array cells
    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.026 * S, canopySpanZ * 0.36, 0.008 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cell = makeMesh(`dock_solar_cell_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cellGeo, matFrame);
        cell.position.set(sx * 0.25 * S, L.canopyY + 0.076 * S, canopyCenterZ + sz * (canopySpanZ * 0.22));
        animGroup.add(cell);
      }
    }
    cellGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(0.26 * S, 0.024 * S, 8, 22);
    emitterRingGeo.rotateX(Math.PI * 0.5);
    const emitterRing = makeMesh('dock_canopy_emitter_ring', emitterRingGeo, matGlow, false);
    emitterRing.position.set(0, L.canopyY - 0.042 * S, L.rotorZ);
    animGroup.add(emitterRing);
    emitterRingGeo.dispose();

    const emitterCapGeo = makeLatheProfile([[0, 0], [0.22 * S, 0], [0.28 * S, 0.04 * S], [0, 0.04 * S]], 16);
    const emitterCap = makeMesh('dock_canopy_emitter_housing', emitterCapGeo, matFrame);
    emitterCap.position.set(0, L.canopyY - 0.055 * S, L.rotorZ);
    animGroup.add(emitterCap);
    emitterCapGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.pylonW * 0.48 - 0.14 * S, 0.78 * S, L.pylonZ - 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pylonW * 0.48 + 0.14 * S, 0.78 * S, L.pylonZ - 0.04 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('dock_pad_center', animGroup, [0, L.padH + 0.08 * S, L.rotorZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(padBase, { name: 'col_dock_pad', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(pylonBody, { name: 'col_dock_pylon', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  if (canopyRoof) {
    addAutoCollider(canopyRoof, { name: 'col_dock_canopy', type: 'box', parentNode: animGroup, layer: 'mechanism' });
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