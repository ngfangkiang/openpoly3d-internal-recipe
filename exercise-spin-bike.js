// Asset: exercise_spin_bike | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial indoor cycling spin bike with weighted flywheel, belt-drive shroud, resistance lever, and telemetry console.

export const meta = {
  id: 'exercise_spin_bike',
  name: 'Exercise Spin Bike',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'rideable_fitness', 'interactive_lever', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'spin_bike', 'cardio', 'equipment', 'workout', 'cycling'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top center of the adjustable ergonomic racing saddle for a seated rider',
    cup_slot: 'Side-mounted water bottle cage on the main down-tube for hydration bottles',
    monitor_slot: 'Handlebar center bridge mount for telemetry tablet or phone accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_crimson',
      options: ['carbon_crimson', 'studio_silver', 'volt_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameLength: {
      type: 'number',
      group: 'proportion',
      default: 1.14,
      min: 1.00,
      max: 1.30,
      step: 0.05
    },
    hasConsole: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    resistanceLevel: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carbon Crimson Pro',
      values: { colorway: 'carbon_crimson', accentColor: '', frameLength: 1.14, hasConsole: true, resistanceLevel: 0.3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Sprint',
      values: { colorway: 'studio_silver', accentColor: '', frameLength: 1.00, hasConsole: false, resistanceLevel: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Endurance Trainer',
      values: { colorway: 'volt_obsidian', accentColor: '', frameLength: 1.30, hasConsole: true, resistanceLevel: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Neon Spin Class',
      values: { colorway: 'volt_obsidian', accentColor: '#00E5FF', frameLength: 1.18, hasConsole: true, resistanceLevel: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Road Trainer',
      values: { colorway: 'studio_silver', accentColor: '#FF9E2C', frameLength: 1.22, hasConsole: false, resistanceLevel: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'hex_dumbbell_rack',
    'commercial_treadmill',
    'kettlebell_storage_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_crimson', 'studio_silver', 'volt_obsidian'], 'carbon_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameLength = clamp(options.frameLength, 1.00, 1.30, 1.14);
  const hasConsole = options.hasConsole !== undefined ? Boolean(options.hasConsole) : true;
  const resistanceLevel = clamp(options.resistanceLevel, 0.0, 1.0, 0.3);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameLength, hasConsole, resistanceLevel, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    carbon_crimson: {
      frame: '#2D323B', shroud: '#3A404B', chrome: '#C4CFD9',
      accent: '#C93B4B', rubber: '#22252A', leather: '#2B2D33',
      glow: '#FF3B6B', bottle: '#2F6FD6'
    },
    studio_silver: {
      frame: '#B6C0CA', shroud: '#464E59', chrome: '#DCE4EC',
      accent: '#2F6FD6', rubber: '#262A30', leather: '#33373E',
      glow: '#00E5FF', bottle: '#3B8C5A'
    },
    volt_obsidian: {
      frame: '#23272F', shroud: '#2E343E', chrome: '#B8C4D0',
      accent: '#FF9E2C', rubber: '#1C1F24', leather: '#262930',
      glow: '#00E5FF', bottle: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const len = frameLength * S;
  const stabW = 0.54 * S;
  const stabHalfW = stabW * 0.5;
  const footH = 0.032 * S;
  const stabH = 0.048 * S;
  const stabY = footH + stabH * 0.5 - 0.008 * S;
  const zRearStab = -len * 0.42;
  const zFrontStab = len * 0.40;
  const spineY = stabY + 0.016 * S;
  const rFlywheel = 0.22 * S;
  const flywheelW = 0.056 * S;
  const flywheelY = 0.44 * S;
  const flywheelZ = zFrontStab - 0.06 * S;
  const crankY = 0.34 * S;
  const crankZ = -len * 0.07;
  const crankLen = 0.16 * S;
  const crankHalfX = 0.088 * S;
  const seatCollarZ = -len * 0.26;
  const seatCollarY = 0.70 * S;
  const seatStroke = 0.14 * S;
  const seatBaseY = 0.86 * S;
  const headCollarZ = zFrontStab - 0.16 * S;
  const headCollarY = 0.78 * S;
  const stemTopZ = headCollarZ + 0.04 * S;
  const stemTopY = 0.98 * S;
  const handleHalfW = 0.235 * S;
  const topTubeRearZ = seatCollarZ + 0.05 * S;
  const topTubeRearY = 0.58 * S;
  const topTubeFrontZ = headCollarZ - 0.03 * S;
  const topTubeFrontY = 0.69 * S;
  const leverT = 0.56;
  const leverZ = topTubeRearZ + (topTubeFrontZ - topTubeRearZ) * leverT;
  const leverY = topTubeRearY + (topTubeFrontY - topTubeRearY) * leverT + 0.036 * S;
  const rCaster = 0.030 * S;

  const L = strictLayout({
    S, len, stabW, stabHalfW, footH, stabH, stabY,
    zRearStab, zFrontStab, spineY,
    rFlywheel, flywheelW, flywheelY, flywheelZ,
    crankY, crankZ, crankLen, crankHalfX,
    seatCollarZ, seatCollarY, seatStroke, seatBaseY,
    headCollarZ, headCollarY, stemTopZ, stemTopY, handleHalfW,
    topTubeRearZ, topTubeRearY, topTubeFrontZ, topTubeFrontY,
    leverZ, leverY, rCaster
  });

  const smoothVal = roleProfile.smoothness || 2.55;
  const matFrame = makeMat('mat_bike_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.46,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matShroud = makeMat('mat_bike_shroud', 'secondary_trim', {
    color: pal.shroud, roughness: 0.52, metalness: 0.12, microKind: 'panel_lines'
  });
  const matChrome = makeMat('mat_bike_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFlywheel = makeMat('mat_bike_flywheel', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matAccent = makeMat('mat_bike_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_bike_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matLeather = makeMat('mat_bike_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather'
  });
  const matBottle = makeMat('mat_bike_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.16, metalness: 0.06,
    transparent: true, opacity: 0.82, depthWrite: false
  });
  const matGlow = makeMat('mat_bike_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matShroudDecal = makeCanvasDecal('mat_bike_shroud_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.beginPath();
    ctx2d.moveTo(16, h * 0.72);
    ctx2d.lineTo(w * 0.88, h * 0.22);
    ctx2d.lineTo(w * 0.94, h * 0.38);
    ctx2d.lineTo(24, h * 0.88);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('VELO-PRO', 26, h * 0.44, w - 52);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18, transparent: true });

  const matScreenDecal = makeCanvasDecal('mat_bike_console_hud', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CADENCE RPM', 28, 52, w * 0.45);
    ctx2d.fillText('RESISTANCE', w * 0.54, 52, w * 0.42);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('86', 28, 126, w * 0.42);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillText(`${Math.round(resistanceLevel * 100)}%`, w * 0.54, 126, w * 0.42);
    const barW = w - 56;
    ctx2d.fillStyle = '#253042';
    ctx2d.fillRect(28, 162, barW, 24);
    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 162, barW * (0.25 + resistanceLevel * 0.72), 24);
    ctx2d.fillStyle = '#CFE4F8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('214 W   |   142 BPM   |   18.4 KM', 28, 224, barW);
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.95 : 0.35,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bike_frame) matByName.mat_bike_frame.color.set(p.frame);
    if (matByName.mat_bike_shroud) matByName.mat_bike_shroud.color.set(p.shroud);
    if (matByName.mat_bike_chrome) matByName.mat_bike_chrome.color.set(p.chrome);
    if (matByName.mat_bike_flywheel) matByName.mat_bike_flywheel.color.set(p.chrome);
    if (matByName.mat_bike_accent) matByName.mat_bike_accent.color.set(aHex);
    if (matByName.mat_bike_bottle) matByName.mat_bike_bottle.color.set(p.bottle);
    if (matByName.mat_bike_glow) {
      matByName.mat_bike_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bike_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_bike_glow, gHex, 1.45);
    }
    if (matByName.mat_bike_console_hud) {
      setDayEmissive(matByName.mat_bike_console_hud, '#FFFFFF', 0.35);
      setNightEmissive(matByName.mat_bike_console_hud, '#FFFFFF', 0.95);
    }
  });

  // 1. Base Stabilizers, Leveling Feet & Front Transport Casters
  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S],
    [0.022 * S, 0.024 * S], [0.016 * S, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  const stabBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.stabW, L.stabH, 0.068 * S, 0.014 * S, 2, smoothVal));
  const endCapGeo = makeRoundedBox(0.026 * S, L.stabH + 0.008 * S, 0.074 * S, 0.010 * S, 2, 2.4);

  for (const [tag, zPos] of [['rear', L.zRearStab], ['front', L.zFrontStab]]) {
    const stabBar = markNamedPart(makeMesh(`bike_stabilizer_${tag}`, stabBarGeo, matFrame));
    stabBar.position.set(0, L.stabY, zPos);
    animGroup.add(stabBar);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const foot = makeMesh(`bike_foot_${tag}_${side}`, footGeo, matRubber);
      foot.position.set(sx * (L.stabHalfW - 0.048 * S), 0, zPos);
      animGroup.add(foot);

      const cap = makeMesh(`bike_stab_cap_${tag}_${side}`, endCapGeo, matRubber);
      cap.position.set(sx * (L.stabHalfW + 0.004 * S), L.stabY, zPos);
      animGroup.add(cap);
    }
  }
  footGeo.dispose(); stabBarGeo.dispose(); endCapGeo.dispose();

  const casterGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rCaster, -0.014 * S], [L.rCaster, 0.014 * S], [0, 0.014 * S]
  ], lodSeg(14, 8));
  const casterBrkGeo = makeRoundedBox(0.042 * S, 0.038 * S, 0.048 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cx = sx * (L.stabHalfW - 0.11 * S);
    const cz = L.zFrontStab + 0.044 * S;
    const brk = makeMesh(`bike_caster_bracket_${side}`, casterBrkGeo, matFrame);
    brk.position.set(cx, L.stabY, L.zFrontStab + 0.028 * S);
    const wheel = makeMesh(`bike_caster_wheel_${side}`, casterGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    wheel.position.set(cx, L.rCaster + 0.006 * S, cz);
    animGroup.add(brk, wheel);
  }
  casterGeo.dispose(); casterBrkGeo.dispose();

  const spineLen = (L.zFrontStab - L.zRearStab) + 0.02 * S;
  const spineCenterZ = (L.zFrontStab + L.zRearStab) * 0.5;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, spineLen, 0.014 * S, 2, smoothVal));
  const spineMesh = markNamedPart(makeMesh('bike_lower_spine', spineGeo, matFrame));
  spineMesh.position.set(0, L.spineY, spineCenterZ);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.112 * S, 0.020 * S, 0.095 * S, 0.006 * S, 1, 2.6));
  const boltGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const [tag, zPos] of [['rear', L.zRearStab], ['front', L.zFrontStab]]) {
    const gusset = makeMesh(`bike_gusset_${tag}`, gussetGeo, matChrome);
    gusset.position.set(0, L.stabY + L.stabH * 0.48, zPos);
    animGroup.add(gusset);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`bike_gusset_bolt_${tag}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matAccent);
      bolt.position.set(sx * 0.036 * S, L.stabY + L.stabH * 0.58, zPos);
      animGroup.add(bolt);
    }
  }
  gussetGeo.dispose();

  // 2. Triangulated Main Frame, Collars, Front Fork & Belt-Drive Shroud
  makeStrutBetween('bike_seat_tube', [0, L.spineY, L.crankZ - 0.03 * S], [0, L.seatCollarY, L.seatCollarZ], [0.038 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 12 });
  makeStrutBetween('bike_head_tube', [0, L.spineY, L.zFrontStab - 0.22 * S], [0, L.headCollarY, L.headCollarZ], [0.040 * S, 0.036 * S], matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 12 });
  makeStrutBetween('bike_top_tube', [0, L.topTubeRearY, L.topTubeRearZ], [0, L.topTubeFrontY, L.topTubeFrontZ], [0.034 * S, 0.038 * S], matFrame, { parent: animGroup, embed: 0.025 * S, radialSeg: 12 });
  makeStrutBetween('bike_down_stay', [0, L.crankY, L.crankZ], [0, L.topTubeFrontY - 0.06 * S, L.topTubeFrontZ - 0.02 * S], [0.030 * S, 0.034 * S], matFrame, { parent: animGroup, embed: 0.022 * S, radialSeg: 12 });
  makeStrutBetween('bike_rear_brace', [0, L.spineY, L.zRearStab + 0.03 * S], [0, L.seatCollarY - 0.14 * S, L.seatCollarZ + 0.04 * S], [0.024 * S, 0.024 * S], matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: 10 });

  const bbShellGeo = makeLatheProfile([
    [0, -0.056 * S], [0.048 * S, -0.056 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]
  ], lodSeg(14, 10));
  const bbShell = markNamedPart(makeMesh('bike_bottom_bracket', bbShellGeo, matFrame));
  bbShell.rotation.z = Math.PI * 0.5;
  bbShell.position.set(0, L.crankY, L.crankZ);
  animGroup.add(bbShell);
  bbShellGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.048 * S], [0.038 * S, 0.056 * S], [0, 0.056 * S]
  ], lodSeg(14, 8));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.028 * S], [0.024 * S, 0.032 * S], [0.024 * S, 0.048 * S], [0, 0.048 * S]
  ], lodSeg(10, 8));
  const seatCollar = markNamedPart(makeMesh('bike_seat_collar', collarGeo, matAccent));
  seatCollar.position.set(0, L.seatCollarY - 0.02 * S, L.seatCollarZ);
  const seatKnob = makeMesh('bike_seat_pin_knob', knobGeo, matAccent);
  seatKnob.rotation.x = -Math.PI * 0.5;
  seatKnob.position.set(0, L.seatCollarY + 0.008 * S, L.seatCollarZ - 0.036 * S);

  const headCollar = markNamedPart(makeMesh('bike_head_collar', collarGeo, matAccent));
  headCollar.position.set(0, L.headCollarY - 0.02 * S, L.headCollarZ);
  const headKnob = makeMesh('bike_head_pin_knob', knobGeo, matAccent);
  headKnob.rotation.x = Math.PI * 0.5;
  headKnob.position.set(0, L.headCollarY + 0.008 * S, L.headCollarZ + 0.036 * S);
  animGroup.add(seatCollar, seatKnob, headCollar, headKnob);
  collarGeo.dispose(); knobGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `bike_front_fork_${side}`,
      [sx * 0.034 * S, L.headCollarY - 0.09 * S, L.headCollarZ - 0.02 * S],
      [sx * 0.048 * S, L.flywheelY, L.flywheelZ],
      [0.024 * S, 0.018 * S],
      matFrame,
      { parent: animGroup, embed: 0.02 * S, radialSeg: 10 }
    );
    const dropout = makeMesh(`bike_fork_dropout_${side}`, makeRoundedBox(0.018 * S, 0.048 * S, 0.052 * S, 0.006 * S, 1, 2.5), matChrome);
    dropout.position.set(sx * 0.048 * S, L.flywheelY, L.flywheelZ);
    animGroup.add(dropout);
  }

  const shroudPts = [
    [L.crankZ - 0.115 * S, L.crankY - 0.075 * S],
    [L.crankZ - 0.115 * S, L.crankY + 0.085 * S],
    [L.flywheelZ - 0.03 * S, L.flywheelY + 0.068 * S],
    [L.flywheelZ + 0.05 * S, L.flywheelY + 0.02 * S],
    [L.flywheelZ + 0.05 * S, L.flywheelY - 0.06 * S],
    [L.crankZ + 0.06 * S, L.crankY - 0.105 * S]
  ];
  const shroudGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shroudPts, 0.032 * S, 0.009 * S, {
    axis: 'x', cornerRadius: 0.036 * S, cornerSegments: 4, bevelSegments: 2
  }));
  const beltShroud = markNamedPart(makeMesh('bike_belt_shroud', shroudGeo, matShroud));
  beltShroud.position.set(-0.054 * S, 0, 0);
  animGroup.add(beltShroud);
  shroudGeo.dispose();

  mountSurfaceDecal('bike_shroud_logo_r', beltShroud, matShroudDecal, [0.34 * S, 0.10 * S], {
    face: '-x', offsetUV: [-0.02 * S, 0.01 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Asymmetric Side Water Bottle Cage & Sport Bottle (Hero Asymmetry on +X)
  const cageX = 0.066 * S;
  const cageY = L.topTubeRearY + 0.02 * S;
  const cageZ = (L.topTubeRearZ + L.topTubeFrontZ) * 0.5 + 0.02 * S;
  const cageBracket = makeMesh('bike_bottle_cage_mount', makeRoundedBox(0.042 * S, 0.14 * S, 0.036 * S, 0.008 * S, 1, 2.5), matFrame);
  cageBracket.position.set(cageX - 0.022 * S, cageY, cageZ);
  const cageRingBot = makeMesh('bike_bottle_cage_ring_bot', new THREE.TorusGeometry(0.039 * S, 0.006 * S, 8, 16), matAccent);
  cageRingBot.rotation.x = Math.PI * 0.5;
  cageRingBot.position.set(cageX + 0.018 * S, cageY - 0.042 * S, cageZ);
  const cageRingTop = makeMesh('bike_bottle_cage_ring_top', new THREE.TorusGeometry(0.039 * S, 0.006 * S, 8, 16), matAccent);
  cageRingTop.rotation.x = Math.PI * 0.5;
  cageRingTop.position.set(cageX + 0.018 * S, cageY + 0.042 * S, cageZ);
  const bottleGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.036 * S, 0.13 * S],
    [0.031 * S, 0.155 * S], [0.024 * S, 0.175 * S], [0, 0.175 * S]
  ], lodSeg(14, 8));
  const bottleCapGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.025 * S, 0.024 * S],
    [0.011 * S, 0.028 * S], [0.010 * S, 0.044 * S], [0, 0.044 * S]
  ], lodSeg(12, 8));
  const bottleMesh = markNamedPart(makeMesh('bike_sport_bottle', bottleGeo, matBottle, false));
  bottleMesh.position.set(cageX + 0.018 * S, cageY - 0.062 * S, cageZ);
  const bottleCap = makeMesh('bike_sport_bottle_cap', bottleCapGeo, matRubber);
  bottleCap.position.set(cageX + 0.018 * S, cageY + 0.110 * S, cageZ);
  animGroup.add(cageBracket, cageRingBot, cageRingTop, bottleMesh, bottleCap);
  bottleGeo.dispose(); bottleCapGeo.dispose();

  // 3. Weighted Front Flywheel (rotary pivot) & Magnetic Brake Caliper
  const flywheelPivot = markNamedPart(mountPivotAtLocal('flywheel_pivot', animGroup, [0, L.flywheelY, L.flywheelZ], {
    role: 'flywheel_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 75, spinAxis: 'x' }
  }));

  const fwRimGeo = makeLatheProfile([
    [0, -L.flywheelW * 0.5], [L.rFlywheel * 0.34, -L.flywheelW * 0.5],
    [L.rFlywheel * 0.36, -L.flywheelW * 0.24], [L.rFlywheel * 0.78, -L.flywheelW * 0.24],
    [L.rFlywheel * 0.80, -L.flywheelW * 0.5], [L.rFlywheel, -L.flywheelW * 0.44],
    [L.rFlywheel, L.flywheelW * 0.44], [L.rFlywheel * 0.80, L.flywheelW * 0.5],
    [L.rFlywheel * 0.78, L.flywheelW * 0.24], [L.rFlywheel * 0.36, L.flywheelW * 0.24],
    [L.rFlywheel * 0.34, L.flywheelW * 0.5], [0, L.flywheelW * 0.5]
  ], lodSeg(24, 14));
  const flywheelMesh = markNamedPart(makeMesh('bike_flywheel_disc', fwRimGeo, matFlywheel));
  flywheelMesh.rotation.z = Math.PI * 0.5;
  flywheelPivot.add(flywheelMesh);
  fwRimGeo.dispose();

  const fwAccentRing = makeMesh('bike_flywheel_accent_ring', new THREE.TorusGeometry(L.rFlywheel * 0.82, 0.011 * S, 8, lodSeg(24, 14)), matAccent);
  fwAccentRing.rotation.y = Math.PI * 0.5;
  flywheelPivot.add(fwAccentRing);

  const fwSpokeGeo = makeRoundedBox(L.flywheelW * 0.62, L.rFlywheel * 1.56, 0.022 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const spoke = makeMesh(`bike_flywheel_spoke_${i + 1}`, fwSpokeGeo, matFrame);
    spoke.rotation.x = (i * Math.PI) / 3;
    flywheelPivot.add(spoke);
  }
  fwSpokeGeo.dispose();

  const fwAxleGeo = makeLatheProfile([
    [0, -0.062 * S], [0.016 * S, -0.062 * S], [0.016 * S, 0.062 * S], [0, 0.062 * S]
  ], lodSeg(12, 8));
  const fwAxle = makeMesh('bike_flywheel_axle', fwAxleGeo, matChrome);
  fwAxle.rotation.z = Math.PI * 0.5;
  flywheelPivot.add(fwAxle);
  fwAxleGeo.dispose();

  const caliperGeo = makeRoundedBox(L.flywheelW + 0.044 * S, 0.048 * S, 0.095 * S, 0.012 * S, 2, 2.5);
  const brakeCaliper = markNamedPart(makeMesh('bike_brake_caliper', caliperGeo, matAccent));
  brakeCaliper.position.set(0, L.flywheelY + L.rFlywheel * 0.86, L.flywheelZ - L.rFlywheel * 0.64);
  brakeCaliper.rotation.x = 0.68;
  animGroup.add(brakeCaliper);
  caliperGeo.dispose();

  // 4. Resistance Brake Lever (Mandatory hinge_mechanism baseline `lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, L.leverZ], {
    role: 'brake_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-35, 35] }, defaultOpenRatio: resistanceLevel
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_resistance_offset', {
    rot: [(resistanceLevel - 0.5) * 0.95, 0, 0]
  });

  const leverStemGeo = makeLatheProfile([
    [0, -0.032 * S], [0.012 * S, -0.032 * S], [0.014 * S, 0.048 * S],
    [0.036 * S, 0.056 * S], [0.036 * S, 0.082 * S], [0, 0.082 * S]
  ], lodSeg(14, 10));
  const leverKnob = markNamedPart(makeMesh('bike_resistance_knob', leverStemGeo, matAccent));
  const leverPaddle = makeMesh('bike_resistance_paddle', bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.088 * S, 0.007 * S, 1, 2.5)), matChrome);
  leverPaddle.position.set(0, 0.068 * S, -0.026 * S);
  const leverRingGlow = makeMesh('bike_resistance_led', new THREE.TorusGeometry(0.037 * S, 0.005 * S, 8, 16), matGlow, false);
  leverRingGlow.rotation.x = Math.PI * 0.5;
  leverRingGlow.position.set(0, 0.070 * S, 0);
  leverOff.add(leverKnob, leverPaddle, leverRingGlow);
  leverStemGeo.dispose();

  // 5. Crankset, Pulley & Caged Pedals (`crank_pivot`)
  const crankPivot = markNamedPart(mountPivotAtLocal('crank_pivot', animGroup, [0, L.crankY, L.crankZ], {
    role: 'crank_spin', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 65, spinAxis: 'x' }
  }));

  const pulleyGeo = makeBeveledExtrude(makeCogPoints(16, 0.072 * S, 0.058 * S, 0.45), 0.018 * S, 0.003 * S, {
    axis: 'x', bevelSegments: 1
  });
  const drivePulley = makeMesh('bike_drive_pulley', pulleyGeo, matChrome);
  drivePulley.position.set(-0.052 * S, 0, 0);
  crankPivot.add(drivePulley);
  pulleyGeo.dispose();

  const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.crankLen + 0.036 * S, 0.032 * S, 0.008 * S, 2, 2.5));
  const pedalPlatGeo = makeRoundedBox(0.095 * S, 0.024 * S, 0.115 * S, 0.007 * S, 2, 2.5);
  const cageLoopPts = [
    [-0.038 * S, 0.008 * S, 0.038 * S],
    [-0.036 * S, 0.048 * S, 0.058 * S],
    [0, 0.056 * S, 0.068 * S],
    [0.036 * S, 0.048 * S, 0.058 * S],
    [0.038 * S, 0.008 * S, 0.038 * S]
  ];
  const pedalCageGeo = makeTaperedTube(cageLoopPts, 0.007 * S, 10, 6, { profile: 'strap', aspect: 1.5 });
  const spindleGeo = makeLatheProfile([
    [0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.022 * S], [0, 0.022 * S]
  ], 8);

  for (const [side, sx, ySign] of [['l', 1, -1], ['r', -1, 1]]) {
    const arm = markNamedPart(makeMesh(`bike_crank_arm_${side}`, crankArmGeo, matChrome));
    arm.position.set(sx * L.crankHalfX, ySign * (L.crankLen * 0.5), 0);
    crankPivot.add(arm);

    const tipY = ySign * L.crankLen;
    const spindle = makeMesh(`bike_pedal_spindle_${side}`, spindleGeo, matChrome);
    spindle.rotation.z = Math.PI * 0.5;
    spindle.position.set(sx * (L.crankHalfX + 0.024 * S), tipY, 0);
    const plat = markNamedPart(makeMesh(`bike_pedal_platform_${side}`, pedalPlatGeo, matRubber));
    plat.position.set(sx * (L.crankHalfX + 0.068 * S), tipY, 0);
    const cage = makeMesh(`bike_pedal_cage_${side}`, pedalCageGeo, matFrame);
    cage.position.set(sx * (L.crankHalfX + 0.068 * S), tipY, 0);
    crankPivot.add(spindle, plat, cage);
  }
  crankArmGeo.dispose(); pedalPlatGeo.dispose(); pedalCageGeo.dispose(); spindleGeo.dispose();

  // 6. Telescoping Seat Post (`seat_slide_pivot`) & Ergonomic Racing Saddle
  const seatSlidePivot = markNamedPart(mountPivotAtLocal('seat_slide_pivot', animGroup, [0, L.seatBaseY, L.seatCollarZ - 0.035 * S], {
    role: 'seat_height_slide', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [0, L.seatStroke] }, defaultOpenRatio: 0.35
  }));
  const seatOff = makeOffsetGroup(seatSlidePivot, 'seat_slide_offset', { pos: [0, 0.35 * L.seatStroke, 0] });

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.28 * S, 0.044 * S, 0.010 * S, 2, 2.5));
  const seatPost = markNamedPart(makeMesh('bike_seat_post', postGeo, matChrome));
  seatPost.position.set(0, -0.11 * S, 0.018 * S);
  seatPost.rotation.x = -0.16;

  const railClamp = makeMesh('bike_saddle_clamp', makeRoundedBox(0.062 * S, 0.038 * S, 0.135 * S, 0.010 * S, 1, 2.5), matFrame);
  railClamp.position.set(0, 0.018 * S, 0);

  const saddlePts = [
    [0, -0.14 * S], [0.088 * S, -0.125 * S], [0.095 * S, -0.055 * S],
    [0.042 * S, 0.045 * S], [0.024 * S, 0.135 * S], [0, 0.155 * S],
    [-0.024 * S, 0.135 * S], [-0.042 * S, 0.045 * S],
    [-0.095 * S, -0.055 * S], [-0.088 * S, -0.125 * S]
  ];
  const saddleGeo = makeBeveledExtrude(saddlePts, 0.044 * S, 0.018 * S, {
    axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
  });
  const saddleMesh = markNamedPart(makeMesh('bike_ergonomic_saddle', saddleGeo, matLeather));
  saddleMesh.position.set(0, 0.058 * S, 0.01 * S);

  const saddleTrim = makeMesh('bike_saddle_accent_strip', makeRoundedBox(0.028 * S, 0.012 * S, 0.15 * S, 0.005 * S, 1, 2.4), matAccent);
  saddleTrim.position.set(0, 0.082 * S, -0.015 * S);
  const rearBadge = makeMesh('bike_saddle_rear_led', makeRoundedBox(0.056 * S, 0.016 * S, 0.016 * S, 0.005 * S, 1, 2.4), matGlow, false);
  rearBadge.position.set(0, 0.056 * S, -0.145 * S);

  seatOff.add(seatPost, railClamp, saddleMesh, saddleTrim, rearBadge);
  postGeo.dispose(); saddleGeo.dispose();

  // Rear Twin Dumbbell Holster (Adds rich back_34 silhouette detail)
  const holsterGeo = makeRoundedBox(0.22 * S, 0.036 * S, 0.068 * S, 0.010 * S, 2, 2.5);
  const holster = makeMesh('bike_rear_weight_cradle', holsterGeo, matFrame);
  holster.position.set(0, L.seatCollarY - 0.05 * S, L.seatCollarZ - 0.058 * S);
  animGroup.add(holster);
  holsterGeo.dispose();

  const dbHeadGeo = makeLatheProfile([
    [0, -0.024 * S], [0.032 * S, -0.024 * S], [0.032 * S, 0.024 * S], [0, 0.024 * S]
  ], 6);
  const dbBarGeo = makeLatheProfile([
    [0, -0.055 * S], [0.011 * S, -0.055 * S], [0.011 * S, 0.055 * S], [0, 0.055 * S]
  ], 8);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const dx = sx * 0.088 * S;
    const dy = L.seatCollarY - 0.022 * S;
    const dz = L.seatCollarZ - 0.064 * S;
    const dBar = makeMesh(`bike_dumbbell_bar_${side}`, dbBarGeo, matChrome);
    dBar.position.set(dx, dy, dz);
    const dTop = makeMesh(`bike_dumbbell_top_${side}`, dbHeadGeo, matAccent);
    dTop.position.set(dx, dy + 0.048 * S, dz);
    const dBot = makeMesh(`bike_dumbbell_bot_${side}`, dbHeadGeo, matAccent);
    dBot.position.set(dx, dy - 0.048 * S, dz);
    animGroup.add(dBar, dTop, dBot);
  }
  dbHeadGeo.dispose(); dbBarGeo.dispose();

  // 7. Handlebar Stem, Multi-Grip Aero Handlebars & Optional Smart Console
  const hStemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.24 * S, 0.046 * S, 0.010 * S, 2, 2.5));
  const hStem = markNamedPart(makeMesh('bike_handlebar_stem', hStemGeo, matChrome));
  hStem.position.set(0, L.stemTopY - 0.10 * S, L.stemTopZ - 0.016 * S);
  hStem.rotation.x = 0.14;
  const stemClamp = makeMesh('bike_handlebar_clamp', makeRoundedBox(0.11 * S, 0.044 * S, 0.072 * S, 0.012 * S, 2, 2.5), matFrame);
  stemClamp.position.set(0, L.stemTopY, L.stemTopZ);
  animGroup.add(hStem, stemClamp);
  hStemGeo.dispose();

  const barPts = [
    [-L.handleHalfW * 0.42, L.stemTopY + 0.055 * S, L.stemTopZ + 0.14 * S],
    [-L.handleHalfW, L.stemTopY + 0.042 * S, L.stemTopZ + 0.095 * S],
    [-L.handleHalfW, L.stemTopY + 0.012 * S, L.stemTopZ - 0.035 * S],
    [-L.handleHalfW * 0.55, L.stemTopY + 0.004 * S, L.stemTopZ - 0.045 * S],
    [0, L.stemTopY + 0.004 * S, L.stemTopZ - 0.025 * S],
    [L.handleHalfW * 0.55, L.stemTopY + 0.004 * S, L.stemTopZ - 0.045 * S],
    [L.handleHalfW, L.stemTopY + 0.012 * S, L.stemTopZ - 0.035 * S],
    [L.handleHalfW, L.stemTopY + 0.042 * S, L.stemTopZ + 0.095 * S],
    [L.handleHalfW * 0.42, L.stemTopY + 0.055 * S, L.stemTopZ + 0.14 * S]
  ];
  const handleGeo = makeTaperedTube(barPts, 0.018 * S, lodSeg(26, 14), lodSeg(10, 6), { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('bike_aero_handlebars', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const pulsePadGeo = makeRoundedBox(0.024 * S, 0.026 * S, 0.064 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`bike_hr_sensor_${sx > 0 ? 'l' : 'r'}`, pulsePadGeo, matChrome);
    pad.position.set(sx * L.handleHalfW, L.stemTopY + 0.032 * S, L.stemTopZ + 0.038 * S);
    animGroup.add(pad);
  }
  pulsePadGeo.dispose();

  let consoleAnchor = animGroup;
  if (hasConsole) {
    makeStrutBetween(
      'bike_console_neck',
      [0, L.stemTopY + 0.01 * S, L.stemTopZ + 0.01 * S],
      [0, L.stemTopY + 0.15 * S, L.stemTopZ + 0.08 * S],
      [0.018 * S, 0.015 * S],
      matFrame,
      { parent: animGroup, embed: 0.015 * S, radialSeg: 10 }
    );

    const consolePivot = markNamedPart(mountPivotAtLocal('console_tilt_pivot', animGroup, [0, L.stemTopY + 0.155 * S, L.stemTopZ + 0.082 * S], {
      role: 'console_tilt', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
      limitsDeg: { x: [-25, 25] }, defaultOpenRatio: 0.5
    }));
    const consoleOff = makeOffsetGroup(consolePivot, 'console_tilt_offset', { rot: [-0.24, 0, 0] });
    consoleAnchor = consoleOff;

    const screenW = 0.30 * S;
    const screenH = 0.20 * S;
    const screenD = 0.028 * S;
    const consoleBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(screenW, screenH, screenD, 0.018 * S, 0.010 * S, 0.008 * S, { upAxis: '-z' }));
    const consoleBody = markNamedPart(makeMesh('bike_telemetry_console', consoleBodyGeo, matFrame));
    consoleBody.position.set(0, 0.055 * S, 0);
    consoleOff.add(consoleBody);
    consoleBodyGeo.dispose();

    const rearShell = makeMesh('bike_console_rear_housing', makeRoundedBox(screenW * 0.72, screenH * 0.68, 0.018 * S, 0.008 * S, 2, 2.5), matShroud);
    rearShell.position.set(0, 0.055 * S, screenD * 0.5 + 0.006 * S);
    const ledBar = makeMesh('bike_console_status_led', makeRoundedBox(screenW * 0.44, 0.010 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
    ledBar.position.set(0, 0.055 * S + screenH * 0.38, screenD * 0.5 + 0.012 * S);
    consoleOff.add(rearShell, ledBar);

    mountSurfaceDecal('bike_console_hud_face', consoleBody, matScreenDecal, [screenW - 0.042 * S, screenH - 0.042 * S], {
      face: '-z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: consoleOff
    });
  }
  boltGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('seat_point', seatOff, [0, 0.092 * S, -0.01 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('cup_slot', animGroup, [cageX + 0.018 * S, cageY, cageZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('monitor_slot', consoleAnchor, hasConsole ? [0, 0.16 * S, 0] : [0, L.stemTopY + 0.03 * S, L.stemTopZ + 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_spin_bike_main',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}