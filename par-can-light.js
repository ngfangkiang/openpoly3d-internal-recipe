// Asset: par_can_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stage PAR-64 / LED PAR Can Spotlight with tilting yoke, optional 4-leaf barn doors, floor/truss mount & rear DMX panel.
export const meta = {
  id: 'par_can_light',
  name: 'Stage PAR Can Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'tiltable_fixture', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'stage', 'concert', 'spotlight', 'par_can', 'studio', 'dmx'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    beam_vfx: 'Front optical aperture for volumetric light cones or lens flare VFX (tilts with lamp barrel)',
    mount_base: 'Bottom floor or truss coupler anchor point',
    power_in: 'Rear DMX/power cable input port'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_black',
      options: ['matte_black', 'chrome_retro', 'studio_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.22,
      max: 0.48,
      step: 0.02
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    mountStyle: {
      type: 'select',
      group: 'structure',
      default: 'floor_yoke',
      options: ['floor_yoke', 'truss_clamp']
    },
    tiltAngleDeg: {
      type: 'number',
      group: 'state',
      default: -18,
      min: -60,
      max: 45,
      step: 3
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Touring PAR-64 Floor Can',
      values: { colorway: 'matte_black', accentColor: '', barrelLength: 0.36, hasBarnDoors: true, mountStyle: 'floor_yoke', tiltAngleDeg: -18, nightMode: false }
    },
    compact_min: {
      label: 'Slim LED Uplight',
      values: { colorway: 'studio_white', accentColor: '', barrelLength: 0.22, hasBarnDoors: false, mountStyle: 'floor_yoke', tiltAngleDeg: -45, nightMode: false }
    },
    grand_max: {
      label: 'Long-Nose Truss Spot',
      values: { colorway: 'chrome_retro', accentColor: '', barrelLength: 0.48, hasBarnDoors: true, mountStyle: 'truss_clamp', tiltAngleDeg: 24, nightMode: false }
    },
    night_or_state: {
      label: 'Live Concert Beam',
      values: { colorway: 'matte_black', accentColor: '#FF9E2C', barrelLength: 0.38, hasBarnDoors: true, mountStyle: 'floor_yoke', tiltAngleDeg: -24, nightMode: true }
    },
    alt_silhouette: {
      label: 'Rigged Truss Wash',
      values: { colorway: 'chrome_retro', accentColor: '#00E5FF', barrelLength: 0.30, hasBarnDoors: false, mountStyle: 'truss_clamp', tiltAngleDeg: 18, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_truss_beam',
    'moving_head_spotlight',
    'dmx_lighting_console',
    'floor_stage_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeCogPoints, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_black', 'chrome_retro', 'studio_white'], 'matte_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.22, 0.48, 0.36);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const mountStyle = pick(options.mountStyle, ['floor_yoke', 'truss_clamp'], 'floor_yoke');
  const tiltAngleDeg = clamp(options.tiltAngleDeg, -60, 45, -18);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasBarnDoors, mountStyle, tiltAngleDeg, nightMode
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
    matte_black:  { body: '#2B3038', trim: '#B4C0CC', yoke: '#3E4652', hardware: '#D4A24C', rubber: '#202329', beam: '#FF9E2C', reflector: '#CFD8E3' },
    chrome_retro: { body: '#C6D0DA', trim: '#3A414A', yoke: '#464F5B', hardware: '#C93B4B', rubber: '#22262C', beam: '#00E5FF', reflector: '#DCE5EE' },
    studio_white: { body: '#E6EAEE', trim: '#4A5360', yoke: '#555F6E', hardware: '#C97A4A', rubber: '#30353D', beam: '#FF3B6B', reflector: '#D4DDE6' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_black;
  const beamHex = resolveHex(accentColor, pal.beam);

  const rCan = 0.135;
  const halfLen = barrelLength * 0.5;
  const frontZ = halfLen + 0.026;
  const rearZ = -halfLen - 0.036;
  const yokeClearX = 0.026;
  const yokeThick = 0.018;
  const yokeDepth = 0.044;
  const yokeArmX = rCan + yokeClearX + yokeThick * 0.5;
  const yokeBaseY = mountStyle === 'floor_yoke' ? 0.036 : 0.096;
  const trunnionY = yokeBaseY + Math.max(0.24, barrelLength * 0.58 + 0.075);
  const rKnob = 0.032;
  const rFoot = 0.024;
  const rTruss = 0.026;
  const tiltRad = (tiltAngleDeg * Math.PI) / 180;
  const smooth = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    rCan, barrelLength, halfLen, frontZ, rearZ,
    yokeClearX, yokeThick, yokeDepth, yokeArmX, yokeBaseY, trunnionY,
    rKnob, rFoot, rTruss, tiltRad, smooth
  });

  const isChrome = colorway === 'chrome_retro';
  const matBody = makeMat('mat_par_body', 'primary_surface', {
    color: pal.body,
    roughness: isChrome ? 0.26 : 0.48,
    metalness: isChrome ? 0.56 : 0.20,
    hdrMetalness: isChrome ? 0.90 : 0.35,
    microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_par_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.32,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matYoke = makeMat('mat_par_yoke', 'metal_hardware', {
    color: pal.yoke,
    roughness: 0.38,
    metalness: 0.48,
    hdrMetalness: 0.80
  });
  const matHardware = makeMat('mat_par_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92
  });
  const matReflector = makeMat('mat_par_reflector', 'metal_hardware', {
    color: pal.reflector,
    roughness: 0.18,
    metalness: 0.58,
    hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_par_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_par_lens_glass', 'glass_clear', {
    color: '#D8EEFF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.32,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmitter = makeMat('mat_par_emitter', 'emissive_core', {
    color: beamHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beamHex,
    emissiveIntensity: nightMode ? 1.85 : 0.28,
    dayEmissive: beamHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: beamHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_par_status_led', 'emissive_core', {
    color: '#3FB950',
    roughness: 0.16,
    metalness: 0.08,
    emissive: '#3FB950',
    emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: '#3FB950',
    dayEmissiveIntensity: 0.22,
    nightEmissive: '#3FB950',
    nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_black;
    const bHex = rHex(applied.accentColor, p.beam);
    const chrome = applied.colorway === 'chrome_retro';
    if (matByName.mat_par_body) {
      matByName.mat_par_body.color.set(p.body);
      setBasePbr(matByName.mat_par_body, {
        roughness: chrome ? 0.26 : 0.48,
        metalness: chrome ? 0.56 : 0.20,
        hdrMetalness: chrome ? 0.90 : 0.35
      });
    }
    if (matByName.mat_par_trim) matByName.mat_par_trim.color.set(p.trim);
    if (matByName.mat_par_yoke) matByName.mat_par_yoke.color.set(p.yoke);
    if (matByName.mat_par_hardware) matByName.mat_par_hardware.color.set(p.hardware);
    if (matByName.mat_par_reflector) matByName.mat_par_reflector.color.set(p.reflector);
    if (matByName.mat_par_rubber) matByName.mat_par_rubber.color.set(p.rubber);
    if (matByName.mat_par_emitter) {
      matByName.mat_par_emitter.color.set(bHex);
      setDayEmissive(matByName.mat_par_emitter, bHex, 0.28);
      setNightEmissive(matByName.mat_par_emitter, bHex, 1.85);
    }
    if (matByName.mat_par_status_led) {
      setDayEmissive(matByName.mat_par_status_led, '#3FB950', 0.22);
      setNightEmissive(matByName.mat_par_status_led, '#3FB950', 1.35);
    }
  });

  // ---- 1. Base & Mounting Assembly (Stationary on animGroup) ----
  const crossbarW = L.yokeArmX * 2 + L.yokeThick;
  const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(crossbarW, 0.024, L.yokeDepth, 0.006, 2, L.smooth));
  const crossbarMesh = markNamedPart(makeMesh('yoke_crossbar', crossbarGeo, matYoke));
  crossbarMesh.position.set(0, L.yokeBaseY, 0);
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  if (mountStyle === 'floor_yoke') {
    const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.018, 0.29, 0.006, 2, L.smooth));
    const footGeo = makeLatheProfile([
      [0, 0], [L.rFoot, 0], [L.rFoot, 0.012], [L.rFoot * 0.78, 0.022], [0, 0.022]
    ], 12);
    for (const [si, sx] of [-1, 1].entries()) {
      const side = sx > 0 ? 'l' : 'r';
      const leg = makeMesh(`floor_outrigger_${side}`, legGeo, matYoke);
      leg.position.set(sx * (L.yokeArmX - 0.018), 0.024, 0);
      animGroup.add(leg);

      for (const sz of [-1, 1]) {
        const foot = makeMesh(`rubber_foot_${side}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.yokeArmX - 0.018), 0, sz * 0.122);
        animGroup.add(foot);
      }
      if (si === 0) {
        const rearBailGeo = makeTaperedTube([
          [-L.yokeArmX + 0.018, 0.024, -0.105],
          [-L.yokeArmX + 0.035, 0.055, -0.145],
          [0, 0.068, -0.155],
          [L.yokeArmX - 0.035, 0.055, -0.145],
          [L.yokeArmX - 0.018, 0.024, -0.105]
        ], 0.009, 18, 8);
        const rearBail = markNamedPart(makeMesh('floor_kickstand_bail', rearBailGeo, matTrim));
        animGroup.add(rearBail);
        rearBailGeo.dispose();
      }
    }
    legGeo.dispose();
    footGeo.dispose();

    const centerNut = makeMesh('yoke_center_bolt', new THREE.CylinderGeometry(0.018, 0.018, 0.016, 6), matHardware);
    centerNut.position.set(0, L.yokeBaseY + 0.014, 0);
    animGroup.add(centerNut);
  } else {
    // Truss C-clamp gripping a short machined aluminum truss chord bar on rubberized cradles
    const trussBarGeo = makeLatheProfile([
      [0, -0.185], [L.rTruss * 1.18, -0.185], [L.rTruss * 1.18, -0.172],
      [L.rTruss, -0.170], [L.rTruss, 0.170],
      [L.rTruss * 1.18, 0.172], [L.rTruss * 1.18, 0.185], [0, 0.185]
    ], 16);
    const trussBar = markNamedPart(makeMesh('truss_chord_pipe', trussBarGeo, matTrim));
    trussBar.rotation.z = Math.PI / 2;
    trussBar.position.set(0, L.rTruss + 0.012, 0);
    animGroup.add(trussBar);
    trussBarGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.024, 0.078, 0.005, 1, 2.4));
    for (const sx of [-1, 1]) {
      const cradle = makeMesh(`truss_cradle_${sx > 0 ? 'l' : 'r'}`, cradleGeo, matRubber);
      cradle.position.set(sx * 0.135, 0.012, 0);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const clampBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.036, -0.038], [0.036, -0.038], [0.042, 0.010], [0.026, 0.046],
      [-0.026, 0.046], [-0.042, 0.010]
    ], 0.042, 0.005, { axis: 'x', cornerRadius: 0.007, bevelSegments: 1 }));
    const clampBody = markNamedPart(makeMesh('truss_c_clamp', clampBodyGeo, matYoke));
    clampBody.position.set(0, 0.056, 0);
    animGroup.add(clampBody);
    clampBodyGeo.dispose();

    const tBoltStem = makeMesh('clamp_tbolt_stem', new THREE.CylinderGeometry(0.008, 0.008, 0.046, 10), matHardware);
    tBoltStem.rotation.x = Math.PI / 2;
    tBoltStem.position.set(0, 0.048, -0.048);
    animGroup.add(tBoltStem);

    const tBoltBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.014, 0.014, 0.005, 1, 2.4));
    const tBoltBar = makeMesh('clamp_tbolt_handle', tBoltBarGeo, matHardware);
    tBoltBar.position.set(0, 0.048, -0.072);
    animGroup.add(tBoltBar);
    tBoltBarGeo.dispose();

    const clampPin = makeMesh('clamp_yoke_stud', new THREE.CylinderGeometry(0.015, 0.015, 0.028, 10), matHardware);
    clampPin.position.set(0, L.yokeBaseY - 0.008, 0);
    animGroup.add(clampPin);
  }

  // ---- 2. Yoke Arms, Trunnion Axles & Oversized Locking Thumb-Knobs ----
  const armH = L.trunnionY - L.yokeBaseY + 0.012;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThick, armH, L.yokeDepth, 0.005, 2, L.smooth));
  const bossGeo = makeLatheProfile([
    [0, -0.014], [0.026, -0.014], [0.028, 0], [0.024, 0.014], [0, 0.014]
  ], 14);
  const knobFlutePts = makeCogPoints(10, L.rKnob, L.rKnob * 0.80, 0.45);
  const knobGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(knobFlutePts, 0.024, 0.004, {
    axis: 'x', bevelSegments: 1
  }));
  const knobCapGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.46, 0], [L.rKnob * 0.42, 0.008], [0, 0.010]
  ], 12);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`yoke_arm_${side}`, armGeo, matYoke));
    arm.position.set(sx * L.yokeArmX, L.yokeBaseY + armH * 0.5, 0);
    animGroup.add(arm);

    const trunnionBoss = makeMesh(`yoke_trunnion_boss_${side}`, bossGeo, matTrim);
    trunnionBoss.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    trunnionBoss.position.set(sx * L.yokeArmX, L.trunnionY, 0);
    animGroup.add(trunnionBoss);

    const axleSpan = L.yokeClearX + L.yokeThick + 0.028;
    const axle = makeMesh(`trunnion_axle_${side}`, new THREE.CylinderGeometry(0.011, 0.011, axleSpan, 10), matTrim);
    axle.rotation.z = Math.PI / 2;
    axle.position.set(sx * (L.rCan + L.yokeClearX * 0.5), L.trunnionY, 0);
    animGroup.add(axle);

    const knob = markNamedPart(makeMesh(`yoke_lock_knob_${side}`, knobGeo, matRubber));
    knob.position.set(sx * (L.yokeArmX + L.yokeThick * 0.5 + 0.018), L.trunnionY, 0);
    animGroup.add(knob);

    const knobCap = makeMesh(`yoke_knob_cap_${side}`, knobCapGeo, matHardware);
    knobCap.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    knobCap.position.set(sx * (L.yokeArmX + L.yokeThick * 0.5 + 0.028), L.trunnionY, 0);
    animGroup.add(knobCap);
  }
  armGeo.dispose();
  bossGeo.dispose();
  knobGeo.dispose();
  knobCapGeo.dispose();

  // ---- 3. Tilting Lamp Barrel Assembly (Zeroed Rest Pose Pivot + Offset Sink) ----
  const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-60, 45] }
  }));
  const lampTiltOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Main cylindrical PAR can housing (+Y in lathe maps to +Z via rotation.x = +Math.PI / 2)
  const barrelProfile = [
    [0, L.rearZ],
    [L.rCan * 0.68, L.rearZ],
    [L.rCan * 0.86, L.rearZ + 0.016],
    [L.rCan * 0.96, -L.halfLen + 0.008],
    [L.rCan, -L.halfLen + 0.022],
    [L.rCan, -L.halfLen * 0.12],
    [L.rCan * 1.032, -L.halfLen * 0.06],
    [L.rCan * 1.032, L.halfLen * 0.06],
    [L.rCan, L.halfLen * 0.12],
    [L.rCan, L.halfLen - 0.018],
    [L.rCan * 1.055, L.halfLen],
    [L.rCan * 1.055, L.frontZ],
    [L.rCan * 0.94, L.frontZ],
    [L.rCan * 0.90, L.halfLen - 0.025],
    [L.rCan * 0.62, L.halfLen - 0.065],
    [0, L.halfLen - 0.065]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 24);
  const barrelMesh = markNamedPart(makeMesh('par_can_barrel', barrelGeo, matBody));
  barrelMesh.rotation.x = Math.PI / 2;
  lampTiltOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Side trunnion mounting pads embedded into the barrel walls
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.056, 0.064, 0.006, 1, 2.4));
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`barrel_trunnion_pad_${sx > 0 ? 'l' : 'r'}`, padGeo, matTrim);
    pad.position.set(sx * (L.rCan - 0.002), 0, 0);
    lampTiltOffset.add(pad);
  }
  padGeo.dispose();

  // Rear cooling fin rings (distinct secondary detail for side & top-down views)
  const finCount = barrelLength >= 0.34 ? 5 : 3;
  const finRingGeo = makeLatheProfile([
    [L.rCan * 0.98, -0.004], [L.rCan * 1.048, -0.003], [L.rCan * 1.048, 0.003], [L.rCan * 0.98, 0.004]
  ], 22);
  for (let i = 0; i < finCount; i++) {
    const fz = -L.halfLen + 0.032 + i * 0.018;
    const fin = makeMesh(`cooling_fin_${i + 1}`, finRingGeo, matTrim);
    fin.rotation.x = Math.PI / 2;
    fin.position.set(0, 0, fz);
    lampTiltOffset.add(fin);
  }
  finRingGeo.dispose();

  // Top rear aiming handle (classic PAR-64 stagehand grip)
  const handleGeo = makeTaperedTube([
    [-0.048, L.rCan - 0.010, -L.halfLen + 0.042],
    [-0.048, L.rCan + 0.036, -L.halfLen + 0.042],
    [0, L.rCan + 0.042, -L.halfLen + 0.042],
    [0.048, L.rCan + 0.036, -L.halfLen + 0.042],
    [0.048, L.rCan - 0.010, -L.halfLen + 0.042]
  ], 0.0085, 16, 8);
  const handleMesh = markNamedPart(makeMesh('top_aiming_handle', handleGeo, matRubber));
  lampTiltOffset.add(handleMesh);
  handleGeo.dispose();

  // ---- 4. Front Optical Reflector, LED Array & Protective Fresnel Lens ----
  const dishGeo = makeLatheProfile([
    [0, -0.052], [L.rCan * 0.42, -0.046], [L.rCan * 0.72, -0.022],
    [L.rCan * 0.88, 0.004], [L.rCan * 0.86, 0.008], [0, -0.046]
  ], 20);
  const dishMesh = markNamedPart(makeMesh('parabolic_reflector', dishGeo, matReflector));
  dishMesh.rotation.x = Math.PI / 2;
  dishMesh.position.set(0, 0, L.halfLen - 0.004);
  lampTiltOffset.add(dishMesh);
  dishGeo.dispose();

  const rCell = 0.024;
  const cellGeo = makeLatheProfile([
    [0, 0], [rCell, 0], [rCell * 0.92, 0.012], [rCell * 0.55, 0.019], [0, 0.021]
  ], 12);
  const centerCell = markNamedPart(makeMesh('led_emitter_center', cellGeo, matEmitter, false));
  centerCell.rotation.x = Math.PI / 2;
  centerCell.position.set(0, 0, L.halfLen - 0.044);
  lampTiltOffset.add(centerCell);

  const ringR = 0.062;
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const cell = makeMesh(`led_emitter_${i + 1}`, cellGeo, matEmitter, false);
    cell.rotation.x = Math.PI / 2;
    cell.position.set(Math.cos(ang) * ringR, Math.sin(ang) * ringR, L.halfLen - 0.032);
    lampTiltOffset.add(cell);
  }
  cellGeo.dispose();

  const lensGeo = makeLatheProfile([
    [0, -0.004], [L.rCan * 0.91, -0.004], [L.rCan * 0.91, 0.004],
    [L.rCan * 0.60, 0.011], [0, 0.014]
  ], 22);
  const lensMesh = markNamedPart(makeMesh('front_fresnel_lens', lensGeo, matGlass, false));
  lensMesh.rotation.x = Math.PI / 2;
  lensMesh.position.set(0, 0, L.halfLen + 0.006);
  lampTiltOffset.add(lensMesh);
  lensGeo.dispose();

  // Front gel-frame retention clips + top brass spring latch
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024, 0.022, 0.018, 0.004, 1, 2.4));
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + (i * Math.PI) / 2;
    const clip = makeMesh(`gel_frame_clip_${i + 1}`, clipGeo, matTrim);
    clip.position.set(Math.cos(ang) * (L.rCan * 1.03), Math.sin(ang) * (L.rCan * 1.03), L.frontZ - 0.004);
    clip.rotation.z = ang;
    lampTiltOffset.add(clip);
  }
  clipGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.026, 0.020, 0.005, 1, 2.4));
  const latchMesh = markNamedPart(makeMesh('gel_spring_latch', latchGeo, matHardware));
  latchMesh.position.set(0, L.rCan * 1.06, L.frontZ - 0.005);
  lampTiltOffset.add(latchMesh);
  latchGeo.dispose();

  // ---- 5. Optional 4-Leaf Barn Doors (Structure Knob) ----
  if (hasBarnDoors) {
    const frameHalf = L.rCan * 1.04;
    const barThick = 0.018;
    const barLen = frameHalf * 2 + barThick;
    const hBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, barThick, 0.016, 0.004, 1, 2.4));
    const vBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(barThick, barLen - barThick * 2, 0.016, 0.004, 1, 2.4));
    for (const sy of [-1, 1]) {
      const hBar = makeMesh(`barn_frame_${sy > 0 ? 'top' : 'bot'}`, hBarGeo, matYoke);
      hBar.position.set(0, sy * frameHalf, L.frontZ + 0.008);
      lampTiltOffset.add(hBar);
    }
    for (const sx of [-1, 1]) {
      const vBar = makeMesh(`barn_frame_${sx > 0 ? 'l' : 'r'}`, vBarGeo, matYoke);
      vBar.position.set(sx * frameHalf, 0, L.frontZ + 0.008);
      lampTiltOffset.add(vBar);
    }
    hBarGeo.dispose();
    vBarGeo.dispose();

    const flapWBase = frameHalf * 1.82;
    const flapWTip = frameHalf * 1.38;
    const flapLen = 0.132;
    const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-flapWBase * 0.5, 0],
      [flapWBase * 0.5, 0],
      [flapWTip * 0.5, flapLen],
      [-flapWTip * 0.5, flapLen]
    ], 0.009, 0.0025, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }));
    const knuckleGeo = new THREE.CylinderGeometry(0.007, 0.007, 0.026, 8);

    const doorSpecs = [
      { tag: 'top', pos: [0, frameHalf, L.frontZ + 0.014], rot: [Math.PI * 0.5 - 0.56, 0, 0] },
      { tag: 'bot', pos: [0, -frameHalf, L.frontZ + 0.014], rot: [Math.PI * 0.5 + 0.56, 0, Math.PI] },
      { tag: 'l',   pos: [frameHalf, 0, L.frontZ + 0.014], rot: [Math.PI * 0.5 - 0.56, 0, -Math.PI * 0.5] },
      { tag: 'r',   pos: [-frameHalf, 0, L.frontZ + 0.014], rot: [Math.PI * 0.5 - 0.56, 0, Math.PI * 0.5] }
    ];
    for (const d of doorSpecs) {
      const doorHost = new THREE.Group();
      doorHost.name = `barn_door_${d.tag}_host`;
      doorHost.position.set(d.pos[0], d.pos[1], d.pos[2]);
      doorHost.rotation.set(d.rot[0], d.rot[1], d.rot[2], 'ZYX');
      lampTiltOffset.add(doorHost);

      const flap = markNamedPart(makeMesh(`barn_door_${d.tag}`, flapGeo, matBody));
      doorHost.add(flap);

      for (const kx of [-flapWBase * 0.30, flapWBase * 0.30]) {
        const kn = makeMesh(`barn_hinge_${d.tag}_${kx > 0 ? 'a' : 'b'}`, knuckleGeo, matHardware);
        kn.rotation.z = Math.PI / 2;
        kn.position.set(kx, 0.002, 0);
        doorHost.add(kn);
      }
    }
    flapGeo.dispose();
    knuckleGeo.dispose();
  }

  // ---- 6. Rear DMX Control Panel, XLR Ports, Cable Gland & Safety Ring (Back-3/4 Polish) ----
  const rearPanelGeo = makeRecessedPanel(0.132, 0.118, 0.022, 0.012, 0.010, 0.004, { upAxis: '-z' });
  const rearPanelMesh = markNamedPart(makeMesh('rear_dmx_panel', rearPanelGeo, matYoke));
  rearPanelMesh.position.set(0, 0.004, L.rearZ - 0.004);
  lampTiltOffset.add(rearPanelMesh);
  rearPanelGeo.dispose();

  const matDmxScreen = makeCanvasDecal('mat_par_dmx_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D131A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2A3A4A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DMX 001', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('CH-08  PRO-PAR', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.22,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.18,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('rear_dmx_oled', rearPanelMesh, matDmxScreen, [0.094, 0.044], {
    face: '-z',
    offsetUV: [0, 0.022],
    insideRecess: true,
    recessDepth: 0.009,
    surfaceOffset: 0.003,
    parent: lampTiltOffset
  });

  // 4 tactile menu buttons + green power/DMX status LED
  const btnGeo = makeRoundedBox(0.014, 0.010, 0.009, 0.003, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const bx = -0.036 + i * 0.024;
    const btn = makeMesh(`dmx_btn_${i + 1}`, btnGeo, matRubber);
    btn.position.set(bx, -0.016, L.rearZ - 0.012);
    lampTiltOffset.add(btn);
  }
  btnGeo.dispose();

  const statusLed = makeMesh('dmx_status_led', new THREE.SphereGeometry(0.0055, 8, 6), matStatusLed, false);
  statusLed.position.set(0.048, -0.016, L.rearZ - 0.012);
  lampTiltOffset.add(statusLed);

  // Twin DMX XLR sockets (lower-left) + Power cable gland & stub (lower-right asymmetric detail)
  const xlrGeo = makeLatheProfile([
    [0, 0], [0.013, 0], [0.013, 0.012], [0.009, 0.012], [0.009, 0.004], [0, 0.004]
  ], 12);
  for (const [xi, xPos] of [-0.042, -0.012].entries()) {
    const xlr = makeMesh(`dmx_xlr_${xi === 0 ? 'in' : 'out'}`, xlrGeo, matTrim);
    xlr.rotation.x = -Math.PI / 2;
    xlr.position.set(xPos, -0.040, L.rearZ - 0.008);
    lampTiltOffset.add(xlr);
  }
  xlrGeo.dispose();

  const cableGeo = makeTaperedTube([
    [0.040, -0.038, L.rearZ - 0.006],
    [0.046, -0.044, L.rearZ - 0.042],
    [0.036, -0.068, L.rearZ - 0.056]
  ], [0.011, 0.0075, 0.0065], 12, 8);
  const cableMesh = markNamedPart(makeMesh('power_cable_stub', cableGeo, matRubber));
  lampTiltOffset.add(cableMesh);
  cableGeo.dispose();

  // Asymmetric safety-wire eyelet on upper-left rear rim
  const safetyRing = makeMesh('safety_wire_eyelet', new THREE.TorusGeometry(0.016, 0.0042, 8, 14), matHardware);
  safetyRing.position.set(-0.072, 0.078, L.rearZ + 0.012);
  safetyRing.rotation.y = 0.35;
  lampTiltOffset.add(safetyRing);

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('beam_vfx', lampTiltOffset, [0, 0, L.frontZ + 0.038], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('mount_base', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small'],
    provides: 'prop_small'
  });
  addSocket('power_in', lampTiltOffset, [0.040, -0.038, L.rearZ - 0.025], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(animGroup, {
    name: 'col_par_can_body',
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