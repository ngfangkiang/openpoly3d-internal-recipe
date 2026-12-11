// Asset: boxing_glove_spring | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Kinetic spring-loaded boxing glove obstacle with dynamic helical coil, prismatic punch slide, side cocking lever, and warning beacon.
// Rig: hinge_mechanism (punch_slide_pivot prismatic_slide +Z, lever_pivot rigid_pivot X, core_pivot energy_core Y).

export const meta = {
  id: 'boxing_glove_spring',
  name: 'Boxing Glove Spring',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'spring_puncher', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'trap', 'boxing', 'glove', 'spring', 'arcade', 'puncher'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of launcher housing for stacking signs or small props',
    impact_fx: 'Front knuckle impact face on the moving boxing glove for hit burst VFX',
    slot_1: 'Rear housing power port for trigger cables or status modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'champion_gold', 'cyber_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    springTurns: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extendAmount: {
      type: 'number',
      group: 'state',
      default: 0.3,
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Knockout Trap',
      values: { colorway: 'arcade_crimson', accentColor: '', springTurns: 6, hasWarningBeacon: true, extendAmount: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cocked Puncher',
      values: { colorway: 'cyber_cobalt', accentColor: '', springTurns: 4, hasWarningBeacon: false, extendAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Champion Mega Punch',
      values: { colorway: 'champion_gold', accentColor: '', springTurns: 8, hasWarningBeacon: true, extendAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arena Trap',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', springTurns: 6, hasWarningBeacon: true, extendAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Stripped Heavy Spring',
      values: { colorway: 'champion_gold', accentColor: '#FF9E2C', springTurns: 7, hasWarningBeacon: false, extendAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'spinning_bumper_pad',
    'swinging_pendulum_hammer',
    'arcade_finish_arch',
    'bouncy_trampoline_tile'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeImplicitBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'champion_gold', 'cyber_cobalt'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const springTurns = clampInt(options.springTurns, 4, 8, 6);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const extendAmount = clamp(options.extendAmount, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, springTurns, hasWarningBeacon, extendAmount, nightMode, scale: scaleVal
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
    arcade_crimson: {
      glove: '#D62839', cuff: '#FFF4E0', housing: '#3B4252',
      plinth: '#2B303A', steel: '#C2CDD8', brass: '#E2A83B',
      rubber: '#262A33', beacon: '#FF9E2C'
    },
    champion_gold: {
      glove: '#E59F24', cuff: '#2B2F3A', housing: '#2F4858',
      plinth: '#232730', steel: '#CCD4DE', brass: '#F4C542',
      rubber: '#242830', beacon: '#FF3B6B'
    },
    cyber_cobalt: {
      glove: '#256EFF', cuff: '#F0F6FF', housing: '#32384A',
      plinth: '#1F2430', steel: '#B9C7D8', brass: '#D8A64A',
      rubber: '#1E222B', beacon: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const plinthW = 0.78 * S;
  const plinthH = 0.11 * S;
  const plinthD = 0.78 * S;
  const houseW = 0.62 * S;
  const houseH = 0.58 * S;
  const houseD = 0.60 * S;
  const houseCenterY = plinthH + houseH * 0.5 - 0.015 * S;
  const houseTopY = houseCenterY + houseH * 0.5;
  const houseFrontZ = houseD * 0.5;
  const houseBackZ = -houseD * 0.5;
  const barrelY = houseCenterY + 0.01 * S;

  const muzzleBayD = 0.08 * S;
  const muzzleBayFrontZ = houseFrontZ + 0.068 * S;
  const muzzleCollarLen = 0.085 * S;
  const muzzleFrontZ = muzzleBayFrontZ + muzzleCollarLen * 0.65;

  const restSpringLen = (0.19 + springTurns * 0.022) * S;
  const maxPunchExtend = (0.48 + springTurns * 0.055) * S;
  const extendDist = extendAmount * maxPunchExtend;
  const gloveRestZ = muzzleFrontZ + restSpringLen;
  const gloveWristZ = gloveRestZ + extendDist;

  const rMuzzle = 0.165 * S;
  const rCoilStart = 0.132 * S;
  const rCoilEnd = 0.105 * S;
  const rCoilWire = 0.021 * S;
  const rCuff = 0.138 * S;
  const cuffLen = 0.145 * S;
  const gloveBodyLen = 0.36 * S;
  const rBeacon = 0.078 * S;
  const rGauge = 0.082 * S;

  const L = strictLayout({
    S, springTurns, hasWarningBeacon, extendAmount,
    plinthW, plinthH, plinthD,
    houseW, houseH, houseD, houseCenterY, houseTopY, houseFrontZ, houseBackZ, barrelY,
    muzzleBayD, muzzleBayFrontZ, muzzleCollarLen, muzzleFrontZ,
    restSpringLen, maxPunchExtend, extendDist, gloveRestZ, gloveWristZ,
    rMuzzle, rCoilStart, rCoilEnd, rCoilWire, rCuff, cuffLen, gloveBodyLen, rBeacon, rGauge
  });

  const matGlove = makeMat('mat_glove_leather', 'primary_surface', {
    color: pal.glove, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.35,
    weathering: roleProfile.weatheringPreset
  });
  const matCuff = makeMat('mat_glove_cuff', 'cloth_accent', {
    color: pal.cuff, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.32
  });
  const matHousing = makeMat('mat_launcher_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.38, metalness: 0.32, hdrMetalness: 0.65,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.28,
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_launcher_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.82, metalness: 0.06,
    microTexture: true, microKind: 'rubber', normalScale: 0.3
  });
  const matSteel = makeMat('mat_spring_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_bumper_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.35
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: beaconHex, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_glove_leather) matByName.mat_glove_leather.color.set(p.glove);
    if (matByName.mat_glove_cuff) matByName.mat_glove_cuff.color.set(p.cuff);
    if (matByName.mat_launcher_housing) matByName.mat_launcher_housing.color.set(p.housing);
    if (matByName.mat_launcher_plinth) matByName.mat_launcher_plinth.color.set(p.plinth);
    if (matByName.mat_spring_steel) matByName.mat_spring_steel.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_bumper_rubber) matByName.mat_bumper_rubber.color.set(p.rubber);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(bHex);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.28);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.45);
    }
  });

  // --- 1. Plinth & Anchor Feet ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: 2.4, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('launcher_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footBoltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.032 * S], [0.032 * S, 0.044 * S], [0, 0.044 * S]
  ], 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_anchor_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footBoltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.068 * S), L.plinthH - 0.012 * S, sz * (L.plinthD * 0.5 - 0.068 * S));
      animGroup.add(bolt);
    }
  }
  footBoltGeo.dispose();

  // --- 2. Main Launcher Housing & Muzzle Assembly ---
  const houseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.houseW, L.houseH, L.houseD, 0.036 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  }));
  const houseMesh = markNamedPart(makeMesh('launcher_housing', houseGeo, matHousing));
  houseMesh.position.set(0, L.houseCenterY, 0);
  animGroup.add(houseMesh);
  houseGeo.dispose();

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.houseH * 0.88, 0.055 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const trim = makeMesh(`housing_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      trim.position.set(sx * (L.houseW * 0.5 - 0.018 * S), L.houseCenterY, sz * (L.houseD * 0.5 - 0.018 * S));
      animGroup.add(trim);
    }
  }
  cornerTrimGeo.dispose();

  const muzzleBayGeo = makeRecessedPanel(0.44 * S, 0.44 * S, L.muzzleBayD, 0.052 * S, 0.054 * S, 0.012 * S, { upAxis: '+z' });
  const muzzleBay = markNamedPart(makeMesh('muzzle_bay', muzzleBayGeo, matPlinth));
  muzzleBay.position.set(0, L.barrelY, L.muzzleBayFrontZ - L.muzzleBayD * 0.5);
  animGroup.add(muzzleBay);
  muzzleBayGeo.dispose();

  const muzzleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMuzzle * 1.12, 0],
    [L.rMuzzle * 1.12, L.muzzleCollarLen * 0.35],
    [L.rMuzzle, L.muzzleCollarLen * 0.55],
    [L.rMuzzle, L.muzzleCollarLen],
    [L.rMuzzle * 0.78, L.muzzleCollarLen],
    [L.rMuzzle * 0.72, L.muzzleCollarLen * 0.25],
    [0, L.muzzleCollarLen * 0.25]
  ], 18));
  const muzzleCollar = markNamedPart(makeMesh('muzzle_collar', muzzleCollarGeo, matSteel));
  muzzleCollar.rotation.x = Math.PI / 2;
  muzzleCollar.position.set(0, L.barrelY, L.muzzleBayFrontZ - 0.03 * S);
  animGroup.add(muzzleCollar);
  muzzleCollarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`muzzle_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(Math.cos(ang) * L.rMuzzle * 0.94, L.barrelY + Math.sin(ang) * L.rMuzzle * 0.94, L.muzzleBayFrontZ + 0.014 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // --- 3. Back-3/4 Polish: Rear Hatch & Hydraulic Buffers ---
  const rearHatchGeo = makeRecessedPanel(0.40 * S, 0.36 * S, 0.06 * S, 0.045 * S, 0.036 * S, 0.01 * S, { upAxis: '-z' });
  const rearHatch = markNamedPart(makeMesh('rear_service_hatch', rearHatchGeo, matPlinth));
  rearHatch.position.set(0, L.barrelY, L.houseBackZ - 0.018 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const bufferGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.064 * S, 0.03 * S], [0.064 * S, 0.22 * S],
    [0.052 * S, 0.26 * S], [0.034 * S, 0.28 * S], [0, 0.28 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const buf = makeMesh(`rear_buffer_${sx > 0 ? 'l' : 'r'}`, bufferGeo, matSteel);
    buf.position.set(sx * 0.145 * S, L.plinthH + 0.12 * S, L.houseBackZ - 0.055 * S);
    animGroup.add(buf);
    makeStrutBetween(
      `rear_buffer_clamp_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.145 * S, L.plinthH + 0.26 * S, L.houseBackZ - 0.05 * S],
      [sx * 0.145 * S, L.plinthH + 0.26 * S, L.houseBackZ + 0.03 * S],
      0.022 * S, matBrass, { embed: 0.012 * S, parent: animGroup }
    );
  }
  bufferGeo.dispose();

  // --- 4. Side Cocking Lever (+X) & Pressure Gauge (-X) ---
  const leverHubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.038 * S], [0.056 * S, 0.052 * S], [0, 0.052 * S]
  ], 14));
  const leverHub = makeMesh('lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = -Math.PI / 2;
  leverHub.position.set(L.houseW * 0.5 - 0.015 * S, L.barrelY - 0.02 * S, -0.02 * S);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.houseW * 0.5 + 0.025 * S, L.barrelY - 0.02 * S, -0.02 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: extendAmount
  }));
  const leverAngleX = (extendAmount - 0.3) * 0.85;
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [leverAngleX, 0, 0] });

  makeStrutBetween('lever_arm', [0, 0, 0], [0.032 * S, 0.22 * S, 0], 0.018 * S, matSteel, {
    embed: 0.015 * S, parent: leverOffset
  });
  const knobGeo = makeSmoothBlob(0.044 * S, { wSeg: 12, hSeg: 10, amp: 0.015, freq: 2.0, seed: 3 });
  const leverKnob = markNamedPart(makeMesh('lever_knob', knobGeo, matGlove));
  leverKnob.position.set(0.036 * S, 0.24 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  const gaugeBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.034 * S], [L.rGauge * 0.96, 0.046 * S], [0, 0.046 * S]
  ], 16));
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.z = Math.PI / 2;
  gaugeBezel.position.set(-L.houseW * 0.5 + 0.014 * S, L.barrelY + 0.04 * S, 0.02 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2B303A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#D62839';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.76, -Math.PI * 0.2, Math.PI * 0.22);
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = '#2B303A';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D62839';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.58, cy - rad * 0.25);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B303A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx, cy + rad * 0.52, w * 0.55);
  }, { size: 256, clipCircle: true, roughness: 0.24, metalness: 0.08 });
  mountSurfaceDecal('pressure_gauge_face', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 5. Hazard Decal Plate (Top Front & Rear) ---
  const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#232730';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x - h + 24, h);
      ctx2d.lineTo(x - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#232730';
    ctx2d.fillRect(w * 0.14, h * 0.2, w * 0.72, h * 0.6);
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // SPRING', w * 0.5, h * 0.52, w * 0.66);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.10 });
  mountSurfaceDecal('housing_top_hazard', houseMesh, matHazardDecal, [0.42 * S, 0.105 * S], {
    face: '+y',
    offsetUV: [0, -0.175 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 6. Optional Structure: Warning Beacon & Side Hazard Bumpers ---
  if (hasWarningBeacon) {
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBeacon * 1.25, 0], [L.rBeacon * 1.15, 0.042 * S], [L.rBeacon * 0.96, 0.056 * S], [0, 0.056 * S]
    ], 14));
    const beaconBase = markNamedPart(makeMesh('beacon_pedestal', beaconBaseGeo, matPlinth));
    beaconBase.position.set(0, L.houseTopY - 0.012 * S, 0.02 * S);
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.houseTopY + 0.04 * S, 0.02 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 36, spinAxis: 'y' }
    }));

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.62, 0], [L.rBeacon * 0.62, 0.055 * S],
      [L.rBeacon * 0.45, 0.095 * S], [0, 0.105 * S]
    ], 12);
    const beaconCore = makeMesh('beacon_emitter_core', beaconCoreGeo, matBeaconCore, false);
    corePivot.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconDomeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.068 * S],
      [L.rBeacon * 0.82, 0.118 * S], [L.rBeacon * 0.42, 0.145 * S], [0, 0.152 * S]
    ], 16);
    const beaconDome = makeMesh('beacon_dome_glass', beaconDomeGeo, matBeaconGlass, false);
    beaconDome.position.set(0, L.houseTopY + 0.036 * S, 0.02 * S);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2;
      const dx = Math.cos(ang);
      const dz = Math.sin(ang);
      const cagePts = [
        [dx * L.rBeacon * 1.12, L.houseTopY + 0.028 * S, 0.02 * S + dz * L.rBeacon * 1.12],
        [dx * L.rBeacon * 1.14, L.houseTopY + 0.13 * S, 0.02 * S + dz * L.rBeacon * 1.14],
        [dx * L.rBeacon * 0.58, L.houseTopY + 0.195 * S, 0.02 * S + dz * L.rBeacon * 0.58],
        [0, L.houseTopY + 0.205 * S, 0.02 * S]
      ];
      const cageGeo = makeTaperedTube(cagePts, 0.0085 * S, 10, 6, { capEnds: true });
      animGroup.add(makeMesh(`beacon_cage_bar_${i + 1}`, cageGeo, matBrass));
      cageGeo.dispose();
    }

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.11 * S, L.houseD * 0.84, 0.016 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const bumper = makeMesh(`side_bumper_${sx > 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.houseW * 0.5 + 0.016 * S), L.plinthH + 0.11 * S, 0);
      animGroup.add(bumper);
    }
    bumperGeo.dispose();
  }

  // --- 7. Dynamic Helical Coil Spring & Center Guide Rod ---
  const zSpringStart = L.muzzleFrontZ - 0.035 * S;
  const zSpringEnd = L.gloveWristZ + 0.025 * S;
  const springSpan = Math.max(0.12 * S, zSpringEnd - zSpringStart);
  const totalCoilSamples = L.springTurns * 14;
  const coilPts = [];
  for (let i = 0; i <= totalCoilSamples; i++) {
    const t = i / totalCoilSamples;
    const ang = t * L.springTurns * Math.PI * 2;
    const rCur = L.rCoilStart + (L.rCoilEnd - L.rCoilStart) * t;
    const zCur = zSpringStart + springSpan * t;
    coilPts.push([Math.cos(ang) * rCur, L.barrelY + Math.sin(ang) * rCur, zCur]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rCoilWire, totalCoilSamples, 8, { profile: 'round', capEnds: true });
  const coilMesh = markNamedPart(makeMesh('helical_coil_spring', coilGeo, matSteel));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  const innerRodBaseLen = L.restSpringLen + 0.06 * S;
  const innerRodBaseGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, innerRodBaseLen], [0, innerRodBaseLen]
  ], 10);
  const innerRodBase = makeMesh('spring_guide_rod_base', innerRodBaseGeo, matPlinth);
  innerRodBase.rotation.x = Math.PI / 2;
  innerRodBase.position.set(0, L.barrelY, L.muzzleFrontZ - 0.05 * S);
  animGroup.add(innerRodBase);
  innerRodBaseGeo.dispose();

  // --- 8. Prismatic Punch Slide Pivot & Hero Sculpted Boxing Glove ---
  const punchSlidePivot = markNamedPart(mountPivotAtLocal('punch_slide_pivot', animGroup, [0, L.barrelY, L.gloveRestZ], {
    role: 'punch_piston_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.maxPunchExtend] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: extendAmount
  }));
  const punchSlideOffset = makeOffsetGroup(punchSlidePivot, 'punch_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.extendDist]
  });

  const innerRodTipLen = L.maxPunchExtend + 0.08 * S;
  const innerRodTipGeo = makeLatheProfile([
    [0, -innerRodTipLen], [0.022 * S, -innerRodTipLen], [0.022 * S, 0.02 * S], [0, 0.02 * S]
  ], 10);
  const innerRodTip = makeMesh('spring_guide_rod_tip', innerRodTipGeo, matSteel);
  innerRodTip.rotation.x = Math.PI / 2;
  punchSlideOffset.add(innerRodTip);
  innerRodTipGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCoilEnd * 1.18, 0], [L.rCoilEnd * 1.18, 0.028 * S],
    [L.rCuff * 0.92, 0.044 * S], [0, 0.044 * S]
  ], 16));
  const gloveFlange = markNamedPart(makeMesh('glove_mount_flange', flangeGeo, matSteel));
  gloveFlange.rotation.x = Math.PI / 2;
  gloveFlange.position.set(0, 0, -0.01 * S);
  punchSlideOffset.add(gloveFlange);
  flangeGeo.dispose();

  const cuffGeo = makeLatheProfile([
    [0, 0],
    [L.rCuff * 0.96, 0],
    [L.rCuff * 1.04, L.cuffLen * 0.16],
    [L.rCuff * 0.95, L.cuffLen * 0.52],
    [L.rCuff * 1.06, L.cuffLen * 0.88],
    [L.rCuff * 1.02, L.cuffLen],
    [0, L.cuffLen]
  ], 18);
  const gloveCuff = markNamedPart(makeMesh('glove_wrist_cuff', cuffGeo, matCuff));
  gloveCuff.rotation.x = Math.PI / 2;
  gloveCuff.position.set(0, 0, 0.026 * S);
  punchSlideOffset.add(gloveCuff);
  cuffGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const zLace = (0.052 + i * 0.028) * S;
    const laceGeo = makeTaperedTube([
      [-0.046 * S, -L.rCuff * 0.96, zLace],
      [0, -L.rCuff * 1.06, zLace + 0.008 * S],
      [0.046 * S, -L.rCuff * 0.96, zLace]
    ], 0.0085 * S, 8, 6, { capEnds: true });
    punchSlideOffset.add(makeMesh(`glove_wrist_lace_${i + 1}`, laceGeo, matBrass));
    laceGeo.dispose();
  }

  const gloveBodyStartZ = 0.026 * S + L.cuffLen - 0.025 * S;
  const gloveFistGeo = makeImplicitBlob([
    { pos: [0, 0.018 * S, gloveBodyStartZ + 0.145 * S], rx: 0.215 * S, ry: 0.175 * S, rz: 0.195 * S },
    { pos: [0, 0.055 * S, gloveBodyStartZ + 0.245 * S], rx: 0.205 * S, ry: 0.145 * S, rz: 0.135 * S },
    { pos: [0, -0.075 * S, gloveBodyStartZ + 0.195 * S], rx: 0.175 * S, ry: 0.105 * S, rz: 0.125 * S },
    { pos: [0, 0.0, gloveBodyStartZ + 0.035 * S], rx: 0.145 * S, ry: 0.135 * S, rz: 0.105 * S },
    { pos: [0.165 * S, -0.042 * S, gloveBodyStartZ + 0.125 * S], rx: 0.088 * S, ry: 0.082 * S, rz: 0.115 * S },
    { pos: [0.155 * S, -0.072 * S, gloveBodyStartZ + 0.215 * S], rx: 0.075 * S, ry: 0.072 * S, rz: 0.085 * S }
  ], { resolution: 22, blend: 0.055 * S, creaseAO: 0.18 });
  const gloveFist = markNamedPart(makeMesh('boxing_glove_head', gloveFistGeo, matGlove));
  punchSlideOffset.add(gloveFist);
  gloveFistGeo.dispose();

  const weltPts = [];
  for (let i = 0; i <= 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    weltPts.push([Math.cos(a) * L.rCuff * 1.03, Math.sin(a) * L.rCuff * 1.03, gloveBodyStartZ + 0.012 * S]);
  }
  const weltGeo = makeTaperedTube(weltPts, 0.013 * S, 20, 6, { closed: true });
  punchSlideOffset.add(makeMesh('glove_cuff_welt', weltGeo, matCuff));
  weltGeo.dispose();

  const thumbBridgeGeo = makeTaperedTube([
    [0.145 * S, -0.058 * S, gloveBodyStartZ + 0.235 * S],
    [0.105 * S, -0.085 * S, gloveBodyStartZ + 0.265 * S],
    [0.055 * S, -0.082 * S, gloveBodyStartZ + 0.255 * S]
  ], 0.016 * S, 8, 6, { capEnds: true });
  punchSlideOffset.add(makeMesh('glove_thumb_bridge', thumbBridgeGeo, matGlove));
  thumbBridgeGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_glove_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF4E0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E2A83B';
    ctx2d.lineWidth = 14;
    ctx2d.stroke();
    ctx2d.fillStyle = '#D62839';
    ctx2d.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * 0.5 + (i / 10) * Math.PI * 2;
      const r = i % 2 === 0 ? rad * 0.62 : rad * 0.28;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });
  mountSurfaceDecal('glove_backhand_crest', gloveFist, matCrestDecal, [0.155 * S, 0.155 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: punchSlideOffset
  });

  // --- 9. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.houseTopY + (hasWarningBeacon ? 0.205 * S : 0), 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('impact_fx', punchSlideOffset, [0, 0.03 * S, gloveBodyStartZ + L.gloveBodyLen + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.barrelY, L.houseBackZ - 0.055 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, houseMesh, muzzleBay], {
    name: 'col_launcher_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([gloveCuff, gloveFist], {
    name: 'col_boxing_glove',
    type: 'box',
    parentNode: punchSlideOffset,
    layer: 'mechanism'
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