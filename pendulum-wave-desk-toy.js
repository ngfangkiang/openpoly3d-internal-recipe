// Asset: pendulum_wave_desk_toy | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Sculpted kinetic pendulum wave desk toy with graduated V-suspension bobs, arched gantry & telemetry plaque.
export const meta = {
  id: 'pendulum_wave_desk_toy',
  name: 'Pendulum Wave Desk Toy',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'kinetic_sculpture', 'science_demo', 'customizable_colorway'],
  sceneTags: ['science', 'physics', 'pendulum', 'wave', 'desk_toy', 'kinetic', 'edu', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top suspension crossbar for floating phase telemetry or formula callouts',
    top_stack: 'Top center of suspension bridge for calibration markers or tiny science props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'lab_titanium', 'obsidian_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ballCount: {
      type: 'number',
      group: 'structure',
      default: 9,
      min: 7,
      max: 13,
      step: 2
    },
    wavePhase: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    hasStarterBar: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Wave',
      values: { colorway: 'walnut_brass', accentColor: '', ballCount: 9, wavePhase: 0.35, hasStarterBar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 7-Bob Lab Unit',
      values: { colorway: 'lab_titanium', accentColor: '', ballCount: 7, wavePhase: 0.0, hasStarterBar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 13-Bob Executive',
      values: { colorway: 'walnut_brass', accentColor: '', ballCount: 13, wavePhase: 0.65, hasStarterBar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Night Telemetry',
      values: { colorway: 'obsidian_cyan', accentColor: '#00E5FF', ballCount: 11, wavePhase: 0.50, hasStarterBar: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Open Titanium',
      values: { colorway: 'lab_titanium', accentColor: '#FF9E2C', ballCount: 9, wavePhase: 0.80, hasStarterBar: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'newtons_cradle_desk_toy',
    'desktop_armillary_sphere',
    'gyroscope_precision_stand',
    'magnetic_levitation_globe'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'lab_titanium', 'obsidian_cyan'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rawBalls = clampInt(options.ballCount, 7, 13, 9);
  const ballCount = rawBalls % 2 === 0 ? rawBalls + 1 : rawBalls;
  const wavePhase = clamp(options.wavePhase, 0.0, 1.0, 0.35);
  const hasStarterBar = options.hasStarterBar !== undefined ? Boolean(options.hasStarterBar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, ballCount, wavePhase, hasStarterBar, nightMode, scale: S
  });

  const PALETTES = {
    walnut_brass:  { plinth: '#7C4F2C', pad: '#2B2623', gantry: '#D4A24C', chrome: '#E2E8F0', wire: '#4A525E', glow: '#FF9E2C' },
    lab_titanium:  { plinth: '#DCE3EC', pad: '#333B47', gantry: '#9AA6B6', chrome: '#F1F5F9', wire: '#424A56', glow: '#2F6FD6' },
    obsidian_cyan: { plinth: '#242933', pad: '#171B22', gantry: '#4C5668', chrome: '#CFD9E6', wire: '#647082', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.028 * S;
  const plinthW = 1.18 * S;
  const plinthH = 0.125 * S;
  const plinthD = 0.54 * S;
  const plinthTopY = footH + plinthH;
  const gantryX = 0.495 * S;
  const legSpreadZ = 0.185 * S;
  const beamY = 0.96 * S;
  const railHalfZ = 0.052 * S;
  const spanHalfX = 0.385 * S;
  const lenMin = 0.43 * S;
  const lenMax = 0.67 * S;
  const rBob = (ballCount >= 13 ? 0.028 : ballCount >= 11 ? 0.032 : 0.036) * S;
  const rRail = 0.013 * S;
  const rLeg = 0.019 * S;
  const rCable = 0.0042 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, plinthTopY,
    gantryX, legSpreadZ, beamY, railHalfZ, spanHalfX,
    lenMin, lenMax, rBob, rRail, rLeg, rCable
  });

  const matPlinth = makeMat('mat_pw_plinth', 'wood_natural', {
    color: pal.plinth, roughness: colorway === 'walnut_brass' ? 0.74 : 0.44, metalness: 0.04,
    microKind: colorway === 'walnut_brass' ? 'wood' : 'panel_lines'
  });
  const matPad = makeMat('mat_pw_pad', 'secondary_trim', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGantry = makeMat('mat_pw_gantry', 'primary_surface', {
    color: pal.gantry, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matChrome = makeMat('mat_pw_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94, hdrClearcoat: 0.55
  });
  const matWire = makeMat('mat_pw_wire', 'metal_hardware', {
    color: pal.wire, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlow = makeMat('mat_pw_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matPlaque = makeCanvasDecal('mat_pw_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PENDULUM WAVE', 28, h * 0.32, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = '600 22px monospace';
    ctx2d.fillText('T = 2\u03C0 \u221A(L / g)', 28, h * 0.72, w * 0.46);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let px = 0; px <= 160; px += 8) {
      const x = w * 0.56 + px;
      const y = h * 0.70 + Math.sin(px * 0.085) * 16;
      if (px === 0) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
  }, {
    width: 512, height: 160, roughness: 0.24, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matScaleDecal = makeCanvasDecal('mat_pw_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#E2E8F0';
    for (let i = 0; i <= 24; i++) {
      const tx = 20 + ((w - 40) * i) / 24;
      const th = i % 4 === 0 ? h * 0.48 : h * 0.26;
      ctx2d.fillRect(tx - 1.5, h - 8 - th, 3, th);
    }
  }, { width: 512, height: 64, roughness: 0.32, metalness: 0.35 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pw_plinth) matByName.mat_pw_plinth.color.set(p.plinth);
    if (matByName.mat_pw_pad) matByName.mat_pw_pad.color.set(p.pad);
    if (matByName.mat_pw_gantry) matByName.mat_pw_gantry.color.set(p.gantry);
    if (matByName.mat_pw_chrome) matByName.mat_pw_chrome.color.set(p.chrome);
    if (matByName.mat_pw_wire) matByName.mat_pw_wire.color.set(p.wire);
    if (matByName.mat_pw_glow) {
      matByName.mat_pw_glow.color.set(g);
      setDayEmissive(matByName.mat_pw_glow, g, 0.24);
      setNightEmissive(matByName.mat_pw_glow, g, 1.45);
    }
    if (matByName.mat_pw_plaque_decal) {
      setDayEmissive(matByName.mat_pw_plaque_decal, g, 0.22);
      setNightEmissive(matByName.mat_pw_plaque_decal, g, 1.25);
    }
  });

  // 1. Stepped Plinth, Leveling Feet, Recessed Acoustic Tray & Front/Rear Consoles
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, 3, roleProfile.smoothness);
  const plinthMesh = markNamedPart(makeMesh('pw_plinth_base', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footProfile = [
    [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S],
    [0.042 * S, 0.022 * S], [0.036 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ];
  const footGeo = makeLatheProfile(footProfile, lodSeg(14, 10));
  const footCollarGeo = new THREE.CylinderGeometry(0.049 * S, 0.049 * S, 0.008 * S, lodSeg(14, 10));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.plinthW * 0.5 - 0.09 * S);
      const fz = sz * (L.plinthD * 0.5 - 0.08 * S);
      const foot = makeMesh(`pw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPad);
      foot.position.set(fx, 0, fz);
      const collar = makeMesh(`pw_foot_ring_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footCollarGeo, matGantry);
      collar.position.set(fx, L.footH - 0.004 * S, fz);
      animGroup.add(foot, collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  const trayGeo = makeRecessedPanel(L.plinthW * 0.76, 0.032 * S, L.plinthD * 0.68, 0.028 * S, 0.018 * S, 0.007 * S, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('pw_acoustic_tray', trayGeo, matPad));
  trayMesh.position.set(0, L.plinthTopY + 0.008 * S, 0);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const glowStripGeo = makeRoundedBox(L.spanHalfX * 2.02, 0.010 * S, 0.026 * S, 0.004 * S, 2, 2.5);
  const glowStrip = markNamedPart(makeMesh('pw_wave_lightbar', glowStripGeo, matGlow, false));
  glowStrip.position.set(0, L.plinthTopY + 0.009 * S, 0);
  animGroup.add(glowStrip);
  glowStripGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.086 * S, 0.034 * S, 0.009 * S, 2, 2.5));
  const plaqueHousing = markNamedPart(makeMesh('pw_spec_plaque', plaqueGeo, matGantry));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);
  mountSurfaceDecal('pw_spec_plaque_face', plaqueHousing, matPlaque, [0.31 * S, 0.064 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  plaqueGeo.dispose();

  const rearBayGeo = makeRecessedPanel(0.32 * S, 0.072 * S, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S);
  const rearBay = markNamedPart(makeMesh('pw_rear_service_bay', rearBayGeo, matPad));
  rearBay.rotation.y = Math.PI;
  mountOnBounds(rearBay, plinthMesh, '-z', 0.010 * S, [0, 0, 0], animGroup);
  rearBayGeo.dispose();

  const toggleGeo = makeRoundedBox(0.026 * S, 0.038 * S, 0.024 * S, 0.006 * S, 1, 2.4);
  const rearSwitch = makeMesh('pw_rear_power_switch', toggleGeo, matGantry);
  rearSwitch.position.set(0.08 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.010 * S);
  const rearPort = makeMesh('pw_rear_power_port', new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 10), matChrome);
  rearPort.rotation.x = Math.PI * 0.5;
  rearPort.position.set(-0.08 * S, L.footH + L.plinthH * 0.5, -L.plinthD * 0.5 - 0.008 * S);
  animGroup.add(rearSwitch, rearPort);
  toggleGeo.dispose();

  // 2. Sculpted Twin A-Frame Gantries, Upper Yokes, Finials & Dual Suspension Rails
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.040 * S, 0], [0.038 * S, 0.014 * S],
    [0.026 * S, 0.024 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(14, 10));
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.074 * S, L.railHalfZ * 2.0 + 0.085 * S, 0.014 * S, 2, 2.5));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.028 * S, 0.012 * S],
    [0.016 * S, 0.028 * S], [0.020 * S, 0.046 * S], [0, 0.058 * S]
  ], lodSeg(14, 10));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const gx = sx * L.gantryX;

    const yoke = markNamedPart(makeMesh(`pw_gantry_yoke_${tag}`, yokeGeo, matGantry));
    yoke.position.set(gx, L.beamY, 0);
    animGroup.add(yoke);

    const finial = makeMesh(`pw_gantry_finial_${tag}`, finialGeo, matChrome);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    finial.position.set(gx + sx * 0.032 * S, L.beamY, 0);
    animGroup.add(finial);

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const footZ = sz * L.legSpreadZ;
      const topZ = sz * L.railHalfZ;

      const flange = makeMesh(`pw_leg_flange_${tag}_${zTag}`, flangeGeo, matGantry);
      flange.position.set(gx, L.plinthTopY - 0.008 * S, footZ);
      animGroup.add(flange);

      makeStrutBetween(
        `pw_gantry_leg_${tag}_${zTag}`,
        [gx, L.plinthTopY + 0.016 * S, footZ],
        [gx, L.beamY - 0.018 * S, topZ],
        [L.rLeg * 1.15, L.rLeg * 0.88],
        matGantry,
        { embed: 0.018 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
      );

      const bolt = makeMesh(`pw_yoke_bolt_${tag}_${zTag}`, boltGeo, matChrome);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(gx, L.beamY, sz * (L.railHalfZ + 0.044 * S));
      animGroup.add(bolt);
    }

    const midY = L.plinthTopY + (L.beamY - L.plinthTopY) * 0.42;
    const midZ = L.legSpreadZ * 0.58 + L.railHalfZ * 0.42;
    makeStrutBetween(
      `pw_gantry_brace_${tag}`,
      [gx, midY, -midZ],
      [gx, midY, midZ],
      L.rLeg * 0.72,
      matChrome,
      { embed: 0.014 * S, radialSeg: 10, parent: animGroup }
    );
  }
  flangeGeo.dispose();
  yokeGeo.dispose();
  finialGeo.dispose();
  boltGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `pw_suspension_rail_${sz > 0 ? 'f' : 'b'}`,
      [-L.gantryX, L.beamY, sz * L.railHalfZ],
      [L.gantryX, L.beamY, sz * L.railHalfZ],
      L.rRail,
      matChrome,
      { embed: 0.016 * S, radialSeg: lodSeg(12, 8), parent: animGroup }
    );
  }

  const bridgeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryX * 1.92, 0.022 * S, L.railHalfZ * 1.65, 0.006 * S, 2, 2.5));
  const bridgeCap = markNamedPart(makeMesh('pw_top_scale_bridge', bridgeCapGeo, matGantry));
  bridgeCap.position.set(0, L.beamY + 0.026 * S, 0);
  animGroup.add(bridgeCap);
  mountSurfaceDecal('pw_top_scale_ruler', bridgeCap, matScaleDecal, [L.gantryX * 1.66, L.railHalfZ * 1.25], {
    face: '+y', surfaceOffset: 0.0035 * S, parent: animGroup
  });
  bridgeCapGeo.dispose();

  // 3. Graduated Pendulum Wave Array (Zeroed Pivots + Wave Phase Sunk into Offset Groups)
  const bobProfile = [
    [0, -L.rBob],
    [L.rBob * 0.52, -L.rBob * 0.85],
    [L.rBob * 0.88, -L.rBob * 0.48],
    [L.rBob * 1.00, -L.rBob * 0.08],
    [L.rBob * 1.03, 0],
    [L.rBob * 1.00, L.rBob * 0.08],
    [L.rBob * 0.88, L.rBob * 0.48],
    [L.rBob * 0.52, L.rBob * 0.85],
    [L.rBob * 0.24, L.rBob * 1.04],
    [L.rBob * 0.18, L.rBob * 1.26],
    [0, L.rBob * 1.28]
  ];
  const bobGeo = makeLatheProfile(bobProfile, lodSeg(18, 12));
  const bobBandGeo = new THREE.TorusGeometry(L.rBob * 1.01, 0.0045 * S, 6, lodSeg(16, 10));
  const clampCollarGeo = new THREE.CylinderGeometry(L.rRail * 1.38, L.rRail * 1.38, 0.018 * S, 10);
  clampCollarGeo.rotateZ(Math.PI * 0.5);

  const maxSwingRad = 0.46;
  const midIdx = Math.floor(ballCount * 0.5);

  for (let i = 0; i < ballCount; i++) {
    const u = ballCount > 1 ? i / (ballCount - 1) : 0.5;
    const px = -L.spanHalfX + u * (L.spanHalfX * 2.0);
    const pendLen = L.lenMin + (L.lenMax - L.lenMin) * u;
    const swayHz = 0.72 + (1.0 - u) * 0.34;
    const swingRad = wavePhase > 0.001
      ? maxSwingRad * Math.sin(wavePhase * Math.PI * 2.0 + u * Math.PI * 1.85)
      : 0;

    const pPivot = mountPivotAtLocal(`pendulum_${i + 1}_pivot`, animGroup, [px, L.beamY, 0], {
      role: 'pendulum_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-42, 42] },
      idleMotion: { swayAmpDeg: 26, swayHz: Number(swayHz.toFixed(2)) }
    });
    if (i === 0 || i === midIdx || i === ballCount - 1) markNamedPart(pPivot);

    const pOffset = makeOffsetGroup(pPivot, `pendulum_${i + 1}_offset`, { rot: [swingRad, 0, 0] });

    for (const sz of [-1, 1]) {
      const collar = makeMesh(`pw_clamp_${i + 1}_${sz > 0 ? 'f' : 'b'}`, clampCollarGeo, matGantry);
      collar.position.set(0, 0, sz * L.railHalfZ);
      pOffset.add(collar);

      makeStrutBetween(
        `pw_cable_${i + 1}_${sz > 0 ? 'f' : 'b'}`,
        [0, 0, sz * L.railHalfZ],
        [0, -pendLen + L.rBob * 1.05, 0],
        L.rCable,
        matWire,
        { embed: 0.008 * S, radialSeg: 6, shadow: false, parent: pOffset }
      );
    }

    const bob = makeMesh(`pw_bob_${i + 1}`, bobGeo, matChrome);
    bob.position.set(0, -pendLen, 0);
    pOffset.add(bob);

    const isAccentBob = i === midIdx || (i % 2 === 0 && nightMode);
    const band = makeMesh(`pw_bob_band_${i + 1}`, bobBandGeo, isAccentBob ? matGlow : matGantry, false);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, -pendLen, 0);
    pOffset.add(band);
  }
  bobGeo.dispose();
  bobBandGeo.dispose();
  clampCollarGeo.dispose();

  // 4. Optional Hinged Magnetic Starter / Launch Paddle
  if (hasStarterBar) {
    const starterPivot = markNamedPart(mountPivotAtLocal('starter_bar_pivot', animGroup, [0, L.plinthTopY + 0.022 * S, L.plinthD * 0.5 - 0.052 * S], {
      role: 'launch_paddle',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 0] }
    }));
    const starterOffset = makeOffsetGroup(starterPivot, 'starter_bar_offset', { rot: [-0.22, 0, 0] });

    const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.044 * S, 10);
    knuckleGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      const knuckle = makeMesh(`pw_starter_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matGantry);
      knuckle.position.set(sx * (L.spanHalfX + 0.02 * S), L.plinthTopY + 0.014 * S, L.plinthD * 0.5 - 0.052 * S);
      animGroup.add(knuckle);

      makeStrutBetween(
        `pw_starter_arm_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.spanHalfX + 0.02 * S), 0, 0],
        [sx * (L.spanHalfX + 0.02 * S), 0.14 * S, 0.022 * S],
        0.0085 * S,
        matChrome,
        { embed: 0.008 * S, radialSeg: 8, parent: starterOffset }
      );
    }
    knuckleGeo.dispose();

    const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.spanHalfX * 2.12, 0.036 * S, 0.020 * S, 0.007 * S, 2, 2.5));
    const paddleMesh = markNamedPart(makeMesh('pw_starter_paddle', paddleGeo, matPlinth));
    paddleMesh.position.set(0, 0.145 * S, 0.024 * S);
    starterOffset.add(paddleMesh);
    paddleGeo.dispose();

    const tabGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.034 * S, 0.006 * S, 2, 2.4);
    const tabMesh = makeMesh('pw_starter_tab', tabGeo, matGantry);
    tabMesh.position.set(0, 0.168 * S, 0.034 * S);
    starterOffset.add(tabMesh);
    tabGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.beamY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.beamY + 0.038 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_pendulum_wave_main',
    type: 'box',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}