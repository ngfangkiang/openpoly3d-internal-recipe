// Asset: aluminum_par_can_light | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Spun-aluminum PAR64 stage can light with split floor yoke, tilt-lock ratchet lever, vented rear cap, DMX panel, Fresnel lens & 4-leaf barn doors.

export const meta = {
  id: 'aluminum_par_can_light',
  name: 'Aluminum PAR Can Light',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'aimable_light', 'articulated_barn_doors', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'stage', 'studio', 'par_can', 'aluminum', 'spotlight', 'concert', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Front Fresnel lens aperture for volumetric stage beam cone or lens flare VFX',
    slot_1: 'Center yoke crossbar stud for mounting onto truss clamps, light stands, or floor plates',
    top_stack: 'Upper barrel mounting point for safety cables, wireless DMX transceivers, or small rigging gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'stage_black', 'studio_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: 15,
      min: -40,
      max: 55,
      step: 5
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Brushed PAR64',
      values: { colorway: 'brushed_silver', accentColor: '', canLength: 0.36, hasBarnDoors: true, tiltAngle: 15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Short-Nose PAR',
      values: { colorway: 'stage_black', accentColor: '', canLength: 0.26, hasBarnDoors: false, tiltAngle: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long-Nose Touring PAR',
      values: { colorway: 'brushed_silver', accentColor: '#FF9E2C', canLength: 0.48, hasBarnDoors: true, tiltAngle: 30, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Live Concert Stage Glow',
      values: { colorway: 'stage_black', accentColor: '#00E5FF', canLength: 0.38, hasBarnDoors: true, tiltAngle: 20, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Uplight Floor Can',
      values: { colorway: 'studio_brass', accentColor: '#FF3B6B', canLength: 0.32, hasBarnDoors: false, tiltAngle: 40, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'stage_truss_spotlight_rig',
    'studio_softbox_stand',
    'dmx_lighting_console',
    'heavy_power_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'stage_black', 'studio_brass'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canLength = clamp(options.canLength, 0.26, 0.48, 0.36);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngle = clamp(options.tiltAngle, -40, 55, 15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, canLength, hasBarnDoors, tiltAngle, nightMode, scale: scaleVal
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
    brushed_silver: { body: '#C6CFD9', yoke: '#3B424D', hardware: '#D4A24C', rubber: '#262B32', lens: '#DDEEFF', gel: '#FF9E2C', lever: '#C93B4B' },
    stage_black:    { body: '#363C46', yoke: '#252A32', hardware: '#B8C4D0', rubber: '#1C2026', lens: '#CCE8FF', gel: '#00E5FF', lever: '#FF9E2C' },
    studio_brass:   { body: '#C9A15A', yoke: '#3E362E', hardware: '#E8C56E', rubber: '#292522', lens: '#FFF1D6', gel: '#FF3B6B', lever: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const gelHex = resolveHex(accentColor, pal.gel);

  const S = scaleVal;
  const rCan = 0.125 * S;
  const canLen = canLength * S;
  const rCap = rCan * 0.84;
  const capLen = 0.068 * S;
  const footH = 0.024 * S;
  const rFoot = 0.022 * S;
  const yokeBarH = 0.024 * S;
  const yokeBarY = footH + yokeBarH * 0.5 + 0.012 * S;
  const yokeArmW = 0.026 * S;
  const yokeArmD = 0.044 * S;
  const yokeHalfW = rCan + 0.046 * S;
  const trunnionY = Math.max(rCan + 0.165 * S, canLen * 0.56 + 0.068 * S);
  const footSpreadZ = 0.145 * S;
  const frameOuter = rCan * 2.24;
  const frameThick = 0.018 * S;
  const frontZ = canLen * 0.48;
  const rearZ = -canLen * 0.52;
  const tiltRad = (tiltAngle * Math.PI) / 180;
  const sm = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rCan, canLen, rCap, capLen, footH, rFoot, yokeBarH, yokeBarY,
    yokeArmW, yokeArmD, yokeHalfW, trunnionY, footSpreadZ,
    frameOuter, frameThick, frontZ, rearZ, tiltRad, sm
  });

  const matBody = makeMat('mat_par_body', 'primary_surface', {
    color: pal.body, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matYoke = makeMat('mat_par_yoke', 'secondary_trim', {
    color: pal.yoke, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.74,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_par_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_par_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matLever = makeMat('mat_par_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.42, metalness: 0.12
  });
  const matReflector = makeMat('mat_par_reflector', 'metal_hardware', {
    color: '#E6EEF5', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_par_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLamp = makeMat('mat_par_lamp', 'emissive_core', {
    color: gelHex, roughness: 0.14, metalness: 0.10,
    emissive: gelHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: gelHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gelHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_par_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.14, metalness: 0.10,
    emissive: nightMode ? '#00E5FF' : '#3FB950',
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.20,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const gHex = rHex(applied.accentColor, p.gel);
    if (matByName.mat_par_body) matByName.mat_par_body.color.set(p.body);
    if (matByName.mat_par_yoke) matByName.mat_par_yoke.color.set(p.yoke);
    if (matByName.mat_par_hardware) matByName.mat_par_hardware.color.set(p.hardware);
    if (matByName.mat_par_rubber) matByName.mat_par_rubber.color.set(p.rubber);
    if (matByName.mat_par_lever) matByName.mat_par_lever.color.set(p.lever);
    if (matByName.mat_par_lens) matByName.mat_par_lens.color.set(p.lens);
    if (matByName.mat_par_lamp) {
      matByName.mat_par_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_par_lamp, gHex, 0.22);
      setNightEmissive(matByName.mat_par_lamp, gHex, 1.65);
    }
    if (matByName.mat_par_led) {
      setDayEmissive(matByName.mat_par_led, '#3FB950', 0.20);
      setNightEmissive(matByName.mat_par_led, '#00E5FF', 1.45);
    }
  });

  // ---- 1. Split Floor Yoke & Base Stand (animGroup) ----
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot, 0],
    [L.rFoot * 1.04, L.footH * 0.45],
    [L.rFoot * 0.86, L.footH],
    [0, L.footH]
  ], lodSeg(14, 10));

  const railLen = L.footSpreadZ * 2 + 0.04 * S;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.yokeBarH, railLen, 0.006 * S, 2, L.sm));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railX = sx * (L.yokeHalfW - 0.008 * S);
    const sideRail = markNamedPart(makeMesh(`yoke_floor_rail_${tag}`, sideRailGeo, matYoke));
    sideRail.position.set(railX, L.yokeBarY - 0.008 * S, 0);
    animGroup.add(sideRail);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`yoke_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(railX, 0, sz * L.footSpreadZ);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();
  sideRailGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + L.yokeArmW, L.yokeBarH, L.yokeArmD, 0.007 * S, 2, L.sm));
  const crossBar = markNamedPart(makeMesh('yoke_crossbar', crossBarGeo, matYoke));
  crossBar.position.set(0, L.yokeBarY + 0.004 * S, 0);
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const mountBossGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.016 * S],
    [0.014 * S, 0.018 * S],
    [0.014 * S, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(12, 8));
  const mountBoss = makeMesh('yoke_truss_stud', mountBossGeo, matHardware);
  mountBoss.position.set(0, L.yokeBarY + L.yokeBarH * 0.45, 0);
  animGroup.add(mountBoss);
  mountBossGeo.dispose();

  const armH = L.trunnionY - L.yokeBarY + 0.028 * S;
  const armPts = [
    [-L.yokeArmD * 0.58, 0],
    [L.yokeArmD * 0.58, 0],
    [L.yokeArmD * 0.48, armH],
    [-L.yokeArmD * 0.48, armH]
  ];
  const yokeArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.yokeArmW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const washerGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.028 * S, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 10));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matYoke));
    arm.position.set(sx * L.yokeHalfW, L.yokeBarY, 0);
    animGroup.add(arm);

    const washer = makeMesh(`yoke_trunnion_washer_${tag}`, washerGeo, matRubber);
    washer.rotation.z = sx > 0 ? Math.PI / 2 : -Math.PI / 2;
    washer.position.set(sx * (L.yokeHalfW - L.yokeArmW * 0.45), L.trunnionY, 0);
    animGroup.add(washer);
  }
  yokeArmGeo.dispose();
  washerGeo.dispose();

  // -X side: knurled star tension knob
  const rKnob = 0.028 * S;
  const knobCoreGeo = makeLatheProfile([
    [0, 0],
    [rKnob * 0.65, 0],
    [rKnob * 0.65, 0.014 * S],
    [rKnob, 0.018 * S],
    [rKnob, 0.036 * S],
    [rKnob * 0.72, 0.042 * S],
    [0, 0.042 * S]
  ], lodSeg(16, 10));
  const knobCore = markNamedPart(makeMesh('yoke_tension_knob_r', knobCoreGeo, matRubber));
  knobCore.rotation.z = Math.PI / 2;
  knobCore.position.set(-(L.yokeHalfW + L.yokeArmW * 0.35), L.trunnionY, 0);
  animGroup.add(knobCore);
  knobCoreGeo.dispose();

  const lobeGeo = makeRoundedBox(0.018 * S, 0.014 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const lobe = makeMesh(`yoke_knob_lobe_${i + 1}`, lobeGeo, matRubber);
    lobe.position.set(
      -(L.yokeHalfW + L.yokeArmW * 0.35 + 0.028 * S),
      L.trunnionY + Math.cos(ang) * rKnob * 0.86,
      Math.sin(ang) * rKnob * 0.86
    );
    lobe.rotation.x = ang;
    animGroup.add(lobe);
  }
  lobeGeo.dispose();

  // +X side: articulated tilt-lock ratchet lever (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.yokeHalfW + L.yokeArmW * 0.45, L.trunnionY, 0], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] }
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [0.35, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.022 * S, 0.022 * S],
    [0.016 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  const leverHub = makeMesh('lock_lever_hub', leverHubGeo, matHardware);
  leverHub.rotation.z = -Math.PI / 2;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.092 * S, 0.020 * S, 0.006 * S, 2, 2.5));
  const leverArm = markNamedPart(makeMesh('lock_lever_handle', leverArmGeo, matLever));
  leverArm.position.set(0.018 * S, -0.036 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  // ---- 2. Tilting PAR Can Barrel Assembly (lamp_tilt_pivot) ----
  const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 75] },
    defaultOpenRatio: (tiltAngle + 40) / 95
  }));
  const lampTiltOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [-L.tiltRad, 0, 0] });

  // Spun-aluminum cylindrical barrel with rolled beads & deep inner reflector recess
  const barrelProfile = [
    [0, L.rearZ + 0.010 * S],
    [L.rCap * 0.94, L.rearZ + 0.010 * S],
    [L.rCan * 0.96, L.rearZ + 0.032 * S],
    [L.rCan, L.rearZ + 0.048 * S],
    [L.rCan, -L.canLen * 0.22],
    [L.rCan * 1.045, -L.canLen * 0.19],
    [L.rCan * 1.045, -L.canLen * 0.15],
    [L.rCan, -L.canLen * 0.12],
    [L.rCan, L.canLen * 0.18],
    [L.rCan * 1.045, L.canLen * 0.21],
    [L.rCan * 1.045, L.canLen * 0.25],
    [L.rCan * 1.02, L.canLen * 0.28],
    [L.rCan * 1.06, L.frontZ - 0.024 * S],
    [L.rCan * 1.08, L.frontZ],
    [L.rCan * 0.94, L.frontZ],
    [L.rCan * 0.90, L.frontZ - 0.022 * S],
    [L.rCan * 0.84, L.canLen * 0.24],
    [L.rCan * 0.36, L.canLen * 0.08],
    [0, L.canLen * 0.08]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, lodSeg(28, 18));
  const barrelMesh = markNamedPart(makeMesh('par_can_barrel', barrelGeo, matBody));
  barrelMesh.rotation.x = Math.PI / 2;
  lampTiltOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Side trunnion mounting bosses bridging barrel cleanly into yoke arms
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.068 * S, 0.008 * S, 2, L.sm));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`barrel_trunnion_boss_${tag}`, bossGeo, matYoke);
    boss.position.set(sx * (L.rCan + 0.010 * S), 0, 0);
    lampTiltOffset.add(boss);

    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const riv = makeMesh(`boss_rivet_${tag}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'r'}`, rivetGeo, matHardware);
        riv.position.set(sx * (L.rCan + 0.024 * S), sy * 0.018 * S, sz * 0.022 * S);
        lampTiltOffset.add(riv);
      }
    }
  }
  bossGeo.dispose();
  rivetGeo.dispose();

  // Rear vented cap, cooling fins, DMX/power panel & aiming bail (Back-3/4 Polish)
  const capProfile = [
    [0, L.rearZ - L.capLen],
    [L.rCap * 0.78, L.rearZ - L.capLen],
    [L.rCap * 0.96, L.rearZ - L.capLen * 0.68],
    [L.rCap * 1.04, L.rearZ - 0.008 * S],
    [L.rCap * 1.04, L.rearZ + 0.018 * S],
    [0, L.rearZ + 0.018 * S]
  ];
  const rearCapGeo = makeLatheProfile(capProfile, lodSeg(24, 16));
  const rearCap = markNamedPart(makeMesh('par_rear_vent_cap', rearCapGeo, matYoke));
  rearCap.rotation.x = Math.PI / 2;
  lampTiltOffset.add(rearCap);
  rearCapGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.022 * S, L.capLen * 0.68, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fin = makeMesh(`rear_cooling_fin_${i + 1}`, finGeo, matBody);
    fin.position.set(
      Math.cos(ang) * (L.rCap * 0.94),
      Math.sin(ang) * (L.rCap * 0.94),
      L.rearZ - L.capLen * 0.42
    );
    fin.rotation.z = ang - Math.PI / 2;
    lampTiltOffset.add(fin);
  }
  finGeo.dispose();

  // Rear DMX recessed connector plate
  const dmxPlateGeo = makeRecessedPanel(0.096 * S, 0.048 * S, 0.018 * S, 0.009 * S, 0.008 * S, 0.003 * S, { upAxis: '-z' });
  const dmxPlate = markNamedPart(makeMesh('rear_dmx_panel', dmxPlateGeo, matYoke));
  dmxPlate.position.set(0, -0.026 * S, L.rearZ - L.capLen - 0.004 * S);
  lampTiltOffset.add(dmxPlate);
  dmxPlateGeo.dispose();

  const xlrGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0],
    [0.012 * S, 0.014 * S],
    [0.008 * S, 0.014 * S],
    [0.008 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(12, 8));
  for (const [idx, dx] of [[-0.024 * S], [0.004 * S]].map((v, i) => [i + 1, v[0]])) {
    const xlr = makeMesh(`rear_dmx_xlr_${idx}`, xlrGeo, matHardware);
    xlr.rotation.x = -Math.PI / 2;
    xlr.position.set(dx, -0.026 * S, L.rearZ - L.capLen - 0.002 * S);
    lampTiltOffset.add(xlr);
  }
  xlrGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const statusLed = makeMesh('rear_dmx_status_led', statusLedGeo, matStatusLed, false);
  statusLed.position.set(0.032 * S, -0.026 * S, L.rearZ - L.capLen - 0.008 * S);
  lampTiltOffset.add(statusLed);
  statusLedGeo.dispose();

  // Rear aiming grab handle (ceramic/insulated bail)
  const bailPts = [
    [-0.046 * S, 0.028 * S, L.rearZ - L.capLen + 0.012 * S],
    [-0.046 * S, 0.032 * S, L.rearZ - L.capLen - 0.042 * S],
    [0.0, 0.036 * S, L.rearZ - L.capLen - 0.052 * S],
    [0.046 * S, 0.032 * S, L.rearZ - L.capLen - 0.042 * S],
    [0.046 * S, 0.028 * S, L.rearZ - L.capLen + 0.012 * S]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0075 * S, lodSeg(16, 10), lodSeg(8, 6));
  const bailHandle = markNamedPart(makeMesh('rear_aiming_bail', bailGeo, matRubber));
  lampTiltOffset.add(bailHandle);
  bailGeo.dispose();

  // Power pigtail cord curving down from rear cap
  const cordPts = [
    [0.038 * S, -0.052 * S, L.rearZ - L.capLen + 0.008 * S],
    [0.058 * S, -0.088 * S, L.rearZ - L.capLen - 0.028 * S],
    [0.072 * S, -0.118 * S, L.rearZ - L.capLen + 0.012 * S],
    [0.052 * S, -0.095 * S, L.rearZ + 0.038 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, 0.007 * S, lodSeg(14, 10), lodSeg(8, 6));
  const powerCord = makeMesh('rear_power_pigtail', cordGeo, matRubber);
  lampTiltOffset.add(powerCord);
  cordGeo.dispose();

  // Top maintenance latch & safety-cable ring (Top-Down Polish)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.044 * S, 0.004 * S, 1, 2.5));
  const topLatch = makeMesh('barrel_top_latch', latchGeo, matHardware);
  topLatch.position.set(0, L.rCan + 0.006 * S, L.rearZ + 0.018 * S);
  lampTiltOffset.add(topLatch);
  latchGeo.dispose();

  const safetyRing = makeMesh('barrel_safety_ring', new THREE.TorusGeometry(0.016 * S, 0.004 * S, 8, 14), matHardware);
  safetyRing.rotation.y = Math.PI / 2;
  safetyRing.position.set(0, L.rCan + 0.016 * S, L.rearZ + 0.068 * S);
  lampTiltOffset.add(safetyRing);

  // Spec nameplate decal mounted on upper barrel
  const matSpecDecal = makeCanvasDecal('mat_par_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PAR-64 AL', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('1000W · DMX512', w * 0.5, 86, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.25 });
  const specPlateGeo = makeRoundedBox(0.095 * S, 0.008 * S, 0.046 * S, 0.002 * S, 1, 2.6);
  const specPlate = makeMesh('barrel_spec_plate', specPlateGeo, matYoke);
  specPlate.position.set(0, L.rCan + 0.003 * S, 0.015 * S);
  lampTiltOffset.add(specPlate);
  specPlateGeo.dispose();
  mountSurfaceDecal('par_spec_nameplate', specPlate, matSpecDecal, [0.086 * S, 0.038 * S], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lampTiltOffset
  });

  // ---- 3. Parabolic Lamp Core & Fresnel Lens (core_pivot) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0, 0, L.canLen * 0.14], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const reflectorProfile = [
    [0, -0.02 * S],
    [L.rCan * 0.32, -0.01 * S],
    [L.rCan * 0.68, 0.04 * S],
    [L.rCan * 0.86, L.frontZ - L.canLen * 0.14 - 0.028 * S],
    [L.rCan * 0.80, L.frontZ - L.canLen * 0.14 - 0.028 * S],
    [L.rCan * 0.26, 0.005 * S],
    [0, 0.005 * S]
  ];
  const reflectorGeo = makeLatheProfile(reflectorProfile, lodSeg(22, 14));
  const reflectorMesh = markNamedPart(makeMesh('par_reflector_dish', reflectorGeo, matReflector, false));
  reflectorMesh.rotation.x = Math.PI / 2;
  corePivot.add(reflectorMesh);
  reflectorGeo.dispose();

  const emitterGeo = new THREE.SphereGeometry(L.rCan * 0.34, lodSeg(16, 10), lodSeg(12, 8));
  const emitterMesh = markNamedPart(makeMesh('par_lamp_emitter', emitterGeo, matLamp, false));
  emitterMesh.scale.set(1.0, 1.0, 0.55);
  emitterMesh.position.set(0, 0, 0.022 * S);
  corePivot.add(emitterMesh);
  emitterGeo.dispose();

  const rLens = L.rCan * 0.88;
  const lensZ = L.frontZ - L.canLen * 0.14 - 0.018 * S;
  const lensProfile = [
    [0, lensZ + 0.014 * S],
    [rLens * 0.45, lensZ + 0.011 * S],
    [rLens * 0.72, lensZ + 0.007 * S],
    [rLens, lensZ + 0.002 * S],
    [rLens, lensZ - 0.006 * S],
    [0, lensZ - 0.006 * S]
  ];
  const lensGeo = makeLatheProfile(lensProfile, lodSeg(24, 16));
  const lensMesh = markNamedPart(makeMesh('par_fresnel_lens', lensGeo, matLens, false));
  lensMesh.rotation.x = Math.PI / 2;
  corePivot.add(lensMesh);
  lensGeo.dispose();

  // Safety wire guard bars in front of lens
  const guardRing = makeMesh('par_safety_guard_ring', new THREE.TorusGeometry(L.rCan * 0.86, 0.0038 * S, 6, lodSeg(20, 14)), matHardware);
  guardRing.position.set(0, 0, L.frontZ - 0.008 * S);
  lampTiltOffset.add(guardRing);

  const wireGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, L.rCan * 1.72, 6);
  const wireV = makeMesh('par_safety_wire_v', wireGeo, matHardware);
  wireV.position.set(0, 0, L.frontZ - 0.008 * S);
  lampTiltOffset.add(wireV);
  const wireH = makeMesh('par_safety_wire_h', wireGeo, matHardware);
  wireH.rotation.z = Math.PI / 2;
  wireH.position.set(0, 0, L.frontZ - 0.008 * S);
  lampTiltOffset.add(wireH);
  wireGeo.dispose();

  // ---- 4. Front Square Gel-Frame Holder & Standoffs ----
  const hf = L.frameOuter * 0.5;
  const chamfer = 0.024 * S;
  const frameOuterPts = [
    [-hf + chamfer, -hf], [hf - chamfer, -hf],
    [hf, -hf + chamfer], [hf, hf - chamfer],
    [hf - chamfer, hf], [-hf + chamfer, hf],
    [-hf, hf - chamfer], [-hf, -hf + chamfer]
  ];
  const holeSegs = lodSeg(20, 14);
  const holePts = [];
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    holePts.push([Math.cos(a) * L.rCan * 0.90, Math.sin(a) * L.rCan * 0.90]);
  }
  const gelFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(frameOuterPts, L.frameThick, 0.0035 * S, {
    axis: 'z', bevelSegments: 1, holes: [holePts]
  }));
  const gelFrame = markNamedPart(makeMesh('par_gel_frame_holder', gelFrameGeo, matBody));
  gelFrame.position.set(0, 0, L.frontZ + 0.010 * S);
  lampTiltOffset.add(gelFrame);
  gelFrameGeo.dispose();

  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const gelClip = makeMesh('par_gel_retaining_clip', clipGeo, matHardware);
  gelClip.position.set(0, hf + 0.004 * S, L.frontZ + 0.012 * S);
  lampTiltOffset.add(gelClip);
  clipGeo.dispose();

  const standoffGeo = makeRoundedBox(0.018 * S, 0.018 * S, 0.028 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const st = makeMesh(`gel_standoff_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, standoffGeo, matYoke);
      st.position.set(sx * L.rCan * 0.74, sy * L.rCan * 0.74, L.frontZ - 0.002 * S);
      lampTiltOffset.add(st);
    }
  }
  standoffGeo.dispose();

  // ---- 5. Optional 4-Leaf Articulated Barn Doors (Structure Knob) ----
  if (hasBarnDoors) {
    const doorLen = L.rCan * 1.18;
    const doorWBase = L.frameOuter * 0.84;
    const doorWTip = L.frameOuter * 1.06;
    const doorThick = 0.009 * S;
    const doorZ = L.frontZ + L.frameThick + 0.006 * S;
    const flareRad = 0.52;

    const leafPtsH = [
      [0, -doorWBase * 0.5],
      [doorLen, -doorWTip * 0.5],
      [doorLen, doorWTip * 0.5],
      [0, doorWBase * 0.5]
    ];
    const leafGeoLR = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPtsH, doorThick, 0.002 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));

    const leafPtsV = [
      [-doorWBase * 0.5, 0],
      [doorWBase * 0.5, 0],
      [doorWTip * 0.5, doorLen],
      [-doorWTip * 0.5, doorLen]
    ];
    const leafGeoTB = bakeConvexEdgeHighlight(makeBeveledExtrude(leafPtsV, doorThick, 0.002 * S, {
      axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1
    }));

    const hingeGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.044 * S, 8);

    // Left (+X) & Right (-X) barn doors
    for (const sx of [1, -1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, lampTiltOffset, [sx * (hf - 0.006 * S), 0, doorZ], {
        role: 'barn_door',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: sx > 0 ? { y: [-110, 45] } : { y: [-45, 110] }
      }));
      const dOffset = makeOffsetGroup(dPivot, `door_${tag}_offset`, { rot: [0, sx * flareRad, 0] });
      const leaf = makeMesh(`barn_door_${tag}`, leafGeoLR, matYoke);
      dOffset.add(leaf);
      const hinge = makeMesh(`barn_hinge_${tag}`, hingeGeo, matHardware);
      dOffset.add(hinge);
    }

    // Top (+Y) & Bottom (-Y) barn doors
    for (const sy of [1, -1]) {
      const tag = sy > 0 ? 't' : 'b';
      const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, lampTiltOffset, [0, sy * (hf - 0.006 * S), doorZ], {
        role: 'barn_door',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: sy > 0 ? { x: [-45, 110] } : { x: [-110, 45] }
      }));
      const dOffset = makeOffsetGroup(dPivot, `door_${tag}_offset`, { rot: [-sy * flareRad, 0, 0] });
      const leaf = makeMesh(`barn_door_${tag}`, leafGeoTB, matYoke);
      leaf.rotation.x = Math.PI / 2;
      dOffset.add(leaf);
      const hinge = makeMesh(`barn_hinge_${tag}`, hingeGeo, matHardware);
      hinge.rotation.z = Math.PI / 2;
      dOffset.add(hinge);
    }

    leafGeoLR.dispose();
    leafGeoTB.dispose();
    hingeGeo.dispose();
  }

  // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('vfx_emitter', lampTiltOffset, [0, 0, L.frontZ + 0.022 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.yokeBarY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('top_stack', lampTiltOffset, [0, L.rCan + 0.020 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([crossBar], {
    name: 'col_yoke_base',
    type: 'box',
    parentNode: animGroup,
    pad: 0.015 * S,
    layer: 'prop'
  });
  addAutoCollider([barrelMesh, rearCap, gelFrame], {
    name: 'col_par_barrel',
    type: 'box',
    parentNode: lampTiltOffset,
    pad: 0.010 * S,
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