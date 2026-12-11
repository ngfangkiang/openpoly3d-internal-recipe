// Asset: helm_navigation_console | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Concentric rotary helm wheel, dual-axis throttle, recessed MFDs, circular gyro compass & holo-radar gimbal

export const meta = {
  id: 'helm_navigation_console',
  name: 'Helm Navigation Console',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'interactive_console', 'customizable_colorway'],
  sceneTags: ['helm', 'navigation', 'console', 'bridge', 'starship', 'space', 'radar', 'sci-fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower deck power and telemetry conduit flange',
    port_b: 'Right lower deck power and telemetry conduit flange',
    holo_core: 'Upper astrogation holo-projector mount point'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'starfleet_slate',
      options: ['starfleet_slate', 'brass_corsair', 'expedition_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.15,
      max: 1.80,
      step: 0.05
    },
    hasHoloRadar: {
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
      label: 'Starfleet Bridge Helm',
      values: { colorway: 'starfleet_slate', accentColor: '', consoleWidth: 1.45, hasHoloRadar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shuttle Helm',
      values: { colorway: 'expedition_white', accentColor: '', consoleWidth: 1.15, hasHoloRadar: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Flagship Brass Helm',
      values: { colorway: 'brass_corsair', accentColor: '', consoleWidth: 1.80, hasHoloRadar: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Watch Red-Shift',
      values: { colorway: 'starfleet_slate', accentColor: '#00E5FF', consoleWidth: 1.50, hasHoloRadar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Explorer Helm',
      values: { colorway: 'expedition_white', accentColor: '#FF9E2C', consoleWidth: 1.60, hasHoloRadar: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'bridge_command_chair',
    'starship_radar_array',
    'orbital_comms_terminal',
    'ship_bulkhead_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['starfleet_slate', 'brass_corsair', 'expedition_white'], 'starfleet_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 1.15, 1.80, 1.45);
  const hasHoloRadar = options.hasHoloRadar !== undefined ? Boolean(options.hasHoloRadar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, consoleWidth, hasHoloRadar, nightMode, scale: S });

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
    starfleet_slate: {
      hull: '#3E4856',
      trim: '#28303B',
      metal: '#B8C4D0',
      grip: '#5A3A22',
      base: '#22262E',
      glow: '#00E5FF',
      warn: '#FF9E2C'
    },
    brass_corsair: {
      hull: '#36444E',
      trim: '#2B2520',
      metal: '#D4A24C',
      grip: '#6E4726',
      base: '#242220',
      glow: '#FF9E2C',
      warn: '#FF3B6B'
    },
    expedition_white: {
      hull: '#DCE4EC',
      trim: '#3B4554',
      metal: '#8F9EAD',
      grip: '#3E444D',
      base: '#2A3038',
      glow: '#2F6FD6',
      warn: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.starfleet_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const consoleW = consoleWidth * S;
  const plinthW = consoleW * 0.92;
  const plinthH = 0.12 * S;
  const plinthD = 0.84 * S;
  const pedW = consoleW * 0.56;
  const pedH = 0.72 * S;
  const pedD = 0.52 * S;
  const deckY = plinthH + pedH;
  const deckH = 0.14 * S;
  const deckD = 0.66 * S;
  const helmY = deckY + 0.08 * S;
  const helmZ = 0.42 * S;
  const rHelm = 0.21 * S;
  const rCompass = 0.095 * S;
  const holoY = deckY + deckH + 0.16 * S;
  const holoZ = -0.10 * S;
  const rRadar = 0.21 * S;
  const pipeY = plinthH + 0.26 * S;
  const pipeZ = -0.08 * S;

  const L = strictLayout({
    S, consoleW, plinthW, plinthH, plinthD, pedW, pedH, pedD,
    deckY, deckH, deckD, helmY, helmZ, rHelm, rCompass,
    holoY, holoZ, rRadar, pipeY, pipeZ, hasHoloRadar
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBase = makeMat('mat_helm_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matHull = makeMat('mat_helm_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.72, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_helm_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82
  });
  const matMetal = makeMat('mat_helm_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWheel = makeMat('mat_helm_wheel', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matGyro = makeMat('mat_helm_gyro', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matGrip = makeMat('mat_helm_grip', 'wood_natural', {
    color: pal.grip, roughness: 0.72, metalness: 0.04, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_helm_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_helm_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matWarn = makeMat('mat_helm_warn', 'emissive_core', {
    color: pal.warn, roughness: 0.14, metalness: 0.10,
    emissive: pal.warn, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: pal.warn, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.warn, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.starfleet_slate;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_helm_base) matByName.mat_helm_base.color.set(p.base);
    if (matByName.mat_helm_hull) matByName.mat_helm_hull.color.set(p.hull);
    if (matByName.mat_helm_trim) matByName.mat_helm_trim.color.set(p.trim);
    if (matByName.mat_helm_metal) matByName.mat_helm_metal.color.set(p.metal);
    if (matByName.mat_helm_wheel) matByName.mat_helm_wheel.color.set(p.metal);
    if (matByName.mat_helm_gyro) matByName.mat_helm_gyro.color.set(p.metal);
    if (matByName.mat_helm_grip) matByName.mat_helm_grip.color.set(p.grip);
    if (matByName.mat_helm_glow) {
      matByName.mat_helm_glow.color.set(g);
      setDayEmissive(matByName.mat_helm_glow, g, 0.28);
      setNightEmissive(matByName.mat_helm_glow, g, 1.55);
    }
    if (matByName.mat_helm_warn) {
      matByName.mat_helm_warn.color.set(p.warn);
      setDayEmissive(matByName.mat_helm_warn, p.warn, 0.22);
      setNightEmissive(matByName.mat_helm_warn, p.warn, 1.35);
    }
  });

  // 1. Primary Plinth & Pedestal Base
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('helm_deck_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeRoundedBox(L.plinthW * 0.88, 0.026 * S, L.plinthD * 0.88, 0.008 * S, 1, 2.6);
  const plinthTrim = makeMesh('helm_plinth_collar', plinthTrimGeo, matTrim);
  plinthTrim.position.set(0, L.plinthH + 0.011 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const anchorBoltGeo = makeRoundedBox(0.052 * S, 0.028 * S, 0.052 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`helm_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matMetal);
      bolt.position.set(sx * (L.plinthW * 0.43), L.plinthH + 0.012 * S, sz * (L.plinthD * 0.40));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.036 * S, 2, smoothVal, 0.88));
  const pedMesh = markNamedPart(makeMesh('helm_main_pedestal', pedGeo, matHull));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5, -0.06 * S);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const footRestGeo = makeRoundedBox(L.pedW * 0.72, 0.034 * S, 0.14 * S, 0.010 * S, 1, 2.6);
  const footRest = makeMesh('helm_foot_bar', footRestGeo, matTrim);
  footRest.position.set(0, L.plinthH + 0.045 * S, 0.24 * S);
  animGroup.add(footRest);
  footRestGeo.dispose();

  // Twin side structural buttresses & pipe conduit flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.135 * S, 0.035 * S],
    [0.105 * S, 0.035 * S], [0.105 * S, 0.15 * S], [0.075 * S, 0.15 * S], [0, 0.15 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    makeStrutBetween(
      `helm_side_strut_${tag}`,
      [sgn * (L.plinthW * 0.40), L.plinthH + 0.02 * S, 0.04 * S],
      [sgn * (L.consoleW * 0.38), L.deckY + 0.02 * S, 0.04 * S],
      [0.034 * S, 0.026 * S],
      matTrim,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    const flange = makeMesh(`helm_conduit_flange_${tag}`, flangeGeo, matTrim);
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.pedW * 0.46), L.pipeY, L.pipeZ);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // 2. Main Control Deck & Angled Wrap-Around Wing Pods
  const centerDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.44, L.deckH, L.deckD, 0.028 * S, 2, smoothVal));
  const centerDeck = markNamedPart(makeMesh('helm_center_deck', centerDeckGeo, matHull));
  centerDeck.position.set(0, L.deckY + L.deckH * 0.5, -0.02 * S);
  animGroup.add(centerDeck);
  centerDeckGeo.dispose();

  const binnacleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.40, 0.17 * S, 0.34 * S, 0.026 * S, 2, smoothVal, 0.90));
  const binnacle = markNamedPart(makeMesh('helm_upper_binnacle', binnacleGeo, matTrim));
  binnacle.position.set(0, L.deckY + L.deckH + 0.07 * S, L.holoZ);
  animGroup.add(binnacle);
  binnacleGeo.dispose();

  // MFD Telemetry Decal Materials (512x256, transparent: false, explicit maxWidth)
  const matNavScreen = makeCanvasDecal('mat_helm_mfd_nav', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 2;
    for (let gx = 40; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    for (let gy = 36; gy < h; gy += 44) {
      ctx2d.beginPath(); ctx2d.moveTo(16, gy); ctx2d.lineTo(w - 16, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath(); ctx2d.arc(w * 0.32, h * 0.54, 68, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(w * 0.32, h * 0.54, 38, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.32, h * 0.54); ctx2d.lineTo(w * 0.44, h * 0.32); ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('HDG 042.8', w * 0.56, 68, w * 0.40);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('WARP 4.2', w * 0.56, 118, w * 0.40);
    ctx2d.fillStyle = pal.warn;
    ctx2d.fillRect(w * 0.56, 146, w * 0.32, 18);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(w * 0.56, 182, w * 0.24, 18);
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const matSysScreen = makeCanvasDecal('mat_helm_mfd_sys', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1520';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('THRUST VECTOR', 30, 56, w - 60);
    const bars = [0.82, 0.65, 0.90, 0.55, 0.78, 0.46];
    for (let bi = 0; bi < bars.length; bi++) {
      const bx = 34 + bi * 74;
      const bh = bars[bi] * 130;
      ctx2d.fillStyle = bi === 2 ? pal.warn : glowHex;
      ctx2d.fillRect(bx, h - 32 - bh, 46, bh);
    }
  }, {
    width: 512, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  const wingW = L.consoleW * 0.34;
  const wingD = 0.44 * S;
  const wingBayGeo = makeRecessedPanel(wingW, 0.12 * S, wingD, 0.036 * S, 0.022 * S, 0.012 * S, { upAxis: '+y' });
  const keyCapGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wingGroup = new THREE.Group();
    wingGroup.name = `helm_wing_pod_${tag}`;
    wingGroup.position.set(sgn * (L.consoleW * 0.34), L.deckY + L.deckH * 0.52, 0.05 * S);
    wingGroup.rotation.set(0.24, -sgn * 0.22, 0);
    animGroup.add(wingGroup);

    const wingMesh = markNamedPart(makeMesh(`helm_wing_housing_${tag}`, wingBayGeo, matHull));
    wingGroup.add(wingMesh);

    const screenMat = sgn > 0 ? matNavScreen : matSysScreen;
    mountSurfaceDecal(`helm_mfd_screen_${tag}`, wingMesh, screenMat, [wingW * 0.74, wingD * 0.50], {
      face: '+y', offsetUV: [0, 0.06 * S], insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.004 * S, parent: wingGroup
    });

    for (let k = 0; k < 4; k++) {
      const btn = makeMesh(`helm_btn_${tag}_${k + 1}`, keyCapGeo, k === 0 ? matWarn : matGlow, false);
      btn.position.set((-0.105 + k * 0.07) * S, 0.048 * S, 0.135 * S);
      wingGroup.add(btn);
    }
  }
  wingBayGeo.dispose();
  keyCapGeo.dispose();

  // 3. Concentric Rotary Helm Steering Wheel Assembly (rotor_pivot, radial_z AO)
  const colGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.088 * S, 0.14 * S], [0.068 * S, 0.24 * S], [0, 0.24 * S]
  ], 14);
  colGeo.rotateX(Math.PI * 0.5);
  const steerCol = markNamedPart(makeMesh('helm_steering_column', colGeo, matTrim));
  steerCol.position.set(0, L.helmY, 0.18 * S);
  animGroup.add(steerCol);
  colGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.helmY, L.helmZ], {
    role: 'helm_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 5, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rHelm, 0.022 * S, 10, 24);
  rotorPivot.add(markNamedPart(makeMesh('helm_wheel_rim', wheelRimGeo, matWheel)));
  wheelRimGeo.dispose();

  const innerRingGeo = new THREE.TorusGeometry(L.rHelm * 0.56, 0.011 * S, 8, 20);
  rotorPivot.add(makeMesh('helm_wheel_inner_ring', innerRingGeo, matTrim));
  innerRingGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.045 * S], [0.064 * S, -0.045 * S], [0.068 * S, 0.032 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]
  ], 14);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(makeMesh('helm_wheel_hub', hubGeo, matWheel));
  hubGeo.dispose();

  const hubCoreGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.014 * S, 12);
  hubCoreGeo.rotateX(Math.PI * 0.5);
  const hubCore = makeMesh('helm_wheel_hub_glow', hubCoreGeo, matGlow, false);
  hubCore.position.set(0, 0, 0.056 * S);
  rotorPivot.add(hubCore);
  hubCoreGeo.dispose();

  const spokeGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.012 * S, L.rHelm * 0.92], [0.018 * S, L.rHelm * 1.18], [0.010 * S, L.rHelm * 1.32], [0, L.rHelm * 1.32]
  ], 8);
  const gripGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.021 * S, 0.035 * S], [0.018 * S, 0.072 * S], [0.010 * S, 0.088 * S], [0, 0.088 * S]
  ], 10);
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const sp = makeMesh(`helm_wheel_spoke_${i + 1}`, spokeGeo, matWheel);
    sp.rotation.z = ang;
    rotorPivot.add(sp);

    const gr = makeMesh(`helm_wheel_handle_${i + 1}`, gripGeo, matGrip);
    gr.position.set(-Math.sin(ang) * (L.rHelm * 0.96), Math.cos(ang) * (L.rHelm * 0.96), 0);
    gr.rotation.z = ang;
    rotorPivot.add(gr);
  }
  spokeGeo.dispose();
  gripGeo.dispose();

  // 4. Asymmetric Engine Throttle Quadrant (Right Side, -X) & Circular Gyro Compass (Left Center, +X)
  const quadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.08 * S, 0.24 * S, 0.014 * S, 2, 2.5));
  const quadBase = markNamedPart(makeMesh('helm_throttle_quadrant', quadBaseGeo, matTrim));
  quadBase.position.set(-L.consoleW * 0.14, L.deckY + L.deckH + 0.032 * S, 0.14 * S);
  animGroup.add(quadBase);
  quadBaseGeo.dispose();

  const throttlePivot = markNamedPart(mountPivotAtLocal('throttle_pivot', animGroup, [-L.consoleW * 0.14, L.deckY + L.deckH + 0.045 * S, 0.14 * S], {
    role: 'throttle_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] }
  }));
  const throttleOffset = makeOffsetGroup(throttlePivot, 'throttle_rest_offset', { rot: [-0.26, 0, 0] });
  for (const sx of [-0.026 * S, 0.026 * S]) {
    makeStrutBetween(`helm_throttle_arm_${sx > 0 ? 'l' : 'r'}`, [sx, 0, 0], [sx, 0.16 * S, 0], 0.009 * S, matMetal, { embed: 0.01 * S, radialSeg: 8, parent: throttleOffset });
  }
  const tGripGeo = makeRoundedBox(0.115 * S, 0.036 * S, 0.042 * S, 0.012 * S, 2, 2.4);
  const tGrip = makeMesh('helm_throttle_handle', tGripGeo, matGrip);
  tGrip.position.set(0, 0.165 * S, 0);
  throttleOffset.add(tGrip);
  tGripGeo.dispose();

  // Circular Gyro Compass Dial (clipCircle: true + shape: 'circle')
  const compassGeo = makeLatheProfile([
    [0, 0], [L.rCompass * 1.12, 0], [L.rCompass * 1.08, 0.045 * S], [L.rCompass, 0.052 * S], [0, 0.052 * S]
  ], 18);
  const compassMesh = markNamedPart(makeMesh('helm_gyro_compass_bezel', compassGeo, matMetal));
  compassMesh.position.set(L.consoleW * 0.14, L.deckY + L.deckH - 0.006 * S, 0.14 * S);
  animGroup.add(compassMesh);
  compassGeo.dispose();

  const matCompassDecal = makeCanvasDecal('mat_helm_compass_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2); ctx2d.stroke();
    for (let t = 0; t < 12; t++) {
      const a = (t * Math.PI) / 6;
      ctx2d.strokeStyle = t % 3 === 0 ? '#DCE4EC' : glowHex;
      ctx2d.lineWidth = t % 3 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.30, cy + Math.sin(a) * w * 0.30);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.40, cy + Math.sin(a) * w * 0.40);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = pal.warn;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.30);
    ctx2d.lineTo(cx + 14, cy + 6);
    ctx2d.lineTo(cx - 14, cy + 6);
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.14, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('helm_compass_face', compassMesh, matCompassDecal, [L.rCompass * 1.72, L.rCompass * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Upper Astrogation Holo-Radar Gimbal (hasHoloRadar) OR Armored Chronometer Brow
  if (L.hasHoloRadar) {
    const wellGeo = makeLatheProfile([
      [0, 0], [L.rRadar * 1.06, 0], [L.rRadar * 1.02, 0.06 * S], [L.rRadar * 0.86, 0.072 * S], [0, 0.072 * S]
    ], 20);
    const wellMesh = markNamedPart(makeMesh('helm_holo_emitter_base', wellGeo, matMetal));
    wellMesh.position.set(0, L.holoY - 0.04 * S, L.holoZ);
    animGroup.add(wellMesh);
    wellGeo.dispose();

    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.holoY + 0.12 * S, L.holoZ], {
      role: 'radar_gimbal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gimbalRingGeo = new THREE.TorusGeometry(L.rRadar * 0.88, 0.014 * S, 8, 24);
    gimbalRingGeo.rotateX(Math.PI * 0.5);
    ringOuterPivot.add(markNamedPart(makeMesh('helm_radar_gimbal_ring', gimbalRingGeo, matGyro)));
    gimbalRingGeo.dispose();

    const finProfile = [[-0.014 * S, -0.04 * S], [0.014 * S, -0.04 * S], [0.008 * S, 0.055 * S], [-0.008 * S, 0.055 * S]];
    const emitterFinGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finProfile, 0.018 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
    for (const sgn of [-1, 1]) {
      const fin = makeMesh(`helm_radar_emitter_${sgn > 0 ? 'l' : 'r'}`, emitterFinGeo, matGyro);
      fin.position.set(sgn * (L.rRadar * 0.88), 0.01 * S, 0);
      ringOuterPivot.add(fin);
    }
    emitterFinGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoY + 0.15 * S, L.holoZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -10, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.75 }
    }));
    const starCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
    corePivot.add(markNamedPart(makeMesh('helm_holo_nav_core', starCoreGeo, matGlow, false)));
    starCoreGeo.dispose();

    const orbitRingGeo = new THREE.TorusGeometry(0.115 * S, 0.007 * S, 8, 20);
    const orbitRing = makeMesh('helm_holo_orbit_ring', orbitRingGeo, matGlow, false);
    orbitRing.rotation.set(0.45, 0.35, 0);
    corePivot.add(orbitRing);
    orbitRingGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(L.rRadar * 0.94, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56);
    const domeMesh = markNamedPart(makeMesh('helm_holo_glass_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.holoY + 0.025 * S, L.holoZ);
    animGroup.add(domeMesh);
    domeGeo.dispose();
  } else {
    const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.consoleW * 0.32, 0.11 * S, 0.22 * S, 0.022 * S, 2, smoothVal, 0.86));
    const browMesh = markNamedPart(makeMesh('helm_chronometer_brow', browGeo, matHull));
    browMesh.position.set(0, L.holoY + 0.015 * S, L.holoZ);
    animGroup.add(browMesh);
    browGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
    for (const sgn of [-1, 1]) {
      const b = makeMesh(`helm_brow_beacon_${sgn > 0 ? 'l' : 'r'}`, beaconGeo, sgn > 0 ? matGlow : matWarn, false);
      b.position.set(sgn * (L.consoleW * 0.11), L.holoY + 0.072 * S, L.holoZ);
      animGroup.add(b);
    }
    beaconGeo.dispose();
  }

  // Asymmetric Comms Antenna Mast (Rear-Left +X, strictly outside radar sweep)
  const mastX = L.consoleW * 0.44;
  const mastZ = -0.22 * S;
  const mastBaseGeo = makeLatheProfile([[0, 0], [0.044 * S, 0], [0.036 * S, 0.06 * S], [0, 0.06 * S]], 10);
  const mastBase = makeMesh('helm_comms_mast_base', mastBaseGeo, matTrim);
  mastBase.position.set(mastX, L.deckY + L.deckH - 0.01 * S, mastZ);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  makeStrutBetween(
    'helm_comms_antenna_rod',
    [mastX, L.deckY + L.deckH + 0.03 * S, mastZ],
    [mastX + 0.02 * S, L.deckY + L.deckH + 0.44 * S, mastZ - 0.03 * S],
    [0.012 * S, 0.005 * S],
    matMetal,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );
  const tipGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const tipMesh = makeMesh('helm_comms_beacon_tip', tipGeo, matWarn, false);
  tipMesh.position.set(mastX + 0.02 * S, L.deckY + L.deckH + 0.45 * S, mastZ - 0.03 * S);
  animGroup.add(tipMesh);
  tipGeo.dispose();

  // 6. Back 3/4 Service Bay, Louvers, Power Conduits & Serial Stencil
  const rearBayGeo = makeRecessedPanel(L.pedW * 0.72, L.pedH * 0.62, 0.08 * S, 0.04 * S, 0.035 * S, 0.010 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('helm_rear_service_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.plinthH + L.pedH * 0.50, -0.06 * S - L.pedD * 0.50 - 0.01 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const louverGeo = makeRoundedBox(L.pedW * 0.52, 0.022 * S, 0.035 * S, 0.005 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`helm_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, L.plinthH + L.pedH * 0.28 + i * 0.068 * S, -0.06 * S - L.pedD * 0.50 - 0.024 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  for (const sgn of [-1, 1]) {
    const cablePts = [
      [sgn * (L.pedW * 0.28), L.deckY - 0.02 * S, -0.26 * S],
      [sgn * (L.pedW * 0.34), L.plinthH + L.pedH * 0.52, -0.35 * S],
      [sgn * (L.pedW * 0.30), L.plinthH + 0.04 * S, -0.30 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, [0.020 * S, 0.022 * S, 0.024 * S], 12, 8);
    animGroup.add(makeMesh(`helm_rear_cable_${sgn > 0 ? 'l' : 'r'}`, cableGeo, matBase));
    cableGeo.dispose();
  }

  const matSerialDecal = makeCanvasDecal('mat_helm_serial_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.warn;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('NAV-HELM MK.IV', 20, 44, w - 40);
    ctx2d.fillStyle = pal.warn;
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('HIGH VOLTAGE CONDUIT', 20, 74, w - 40);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.30, transparent: false });
  mountSurfaceDecal('helm_rear_serial_plate', binnacle, matSerialDecal, [0.28 * S, 0.095 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Standard Sockets & Colliders
  addSocket('port_a', animGroup, [-L.pedW * 0.46 - 0.15 * S, L.pipeY, L.pipeZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pedW * 0.46 + 0.15 * S, L.pipeY, L.pipeZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('holo_core', animGroup, [0, L.holoY + 0.15 * S, L.holoZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_helm_console_main',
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