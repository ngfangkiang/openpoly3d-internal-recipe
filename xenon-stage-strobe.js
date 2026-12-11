// Asset: xenon_stage_strobe | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Industrial concert xenon stage strobe with U-yoke floor skids, tilting head,
// rear DMX control panel, quick-release yoke lock lever, and optional 4-leaf barn doors.

export const meta = {
  id: 'xenon_stage_strobe',
  name: 'Xenon Stage Strobe',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'articulated_lighting', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'lamp', 'strobe', 'stage', 'concert', 'xenon', 'studio', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    flash_fx: 'Front lens focal point for strobe flash cones, volumetric beams, or lens flare VFX',
    top_stack: 'Top rigging mount on housing crown for truss clamps or small indicator beacons',
    slot_1: 'Rear DMX and PowerCON inlet bay for stage cabling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_black',
      options: ['tour_black', 'studio_silver', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    housingWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.5,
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring Black Strobe',
      values: { colorway: 'tour_black', accentColor: '', housingWidth: 0.48, hasBarnDoors: true, openAmount: 0.5, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Strobe',
      values: { colorway: 'studio_silver', accentColor: '', housingWidth: 0.38, hasBarnDoors: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Arena 3000W Rig',
      values: { colorway: 'hazard_amber', accentColor: '', housingWidth: 0.62, hasBarnDoors: true, openAmount: 0.8, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Live Flash Active',
      values: { colorway: 'tour_black', accentColor: '#00E5FF', housingWidth: 0.50, hasBarnDoors: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Blinder Array',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', housingWidth: 0.56, hasBarnDoors: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_par_can_light',
    'moving_head_beam_spot',
    'dmx_lighting_console',
    'aluminum_stage_truss_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_black', 'studio_silver', 'hazard_amber'], 'tour_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const housingWidth = clamp(options.housingWidth, 0.38, 0.62, 0.48);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.5);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, housingWidth, hasBarnDoors, openAmount, nightMode, scale: scaleVal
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
    tour_black:    { body: '#363C45', trim: '#D4A24C', metal: '#9AA6B4', rubber: '#23272E', xenon: '#C8F4FF', led: '#3FB950' },
    studio_silver: { body: '#A5B1BE', trim: '#2F6FD6', metal: '#CFD8E2', rubber: '#2B3038', xenon: '#E6F7FF', led: '#00E5FF' },
    hazard_amber:  { body: '#454A52', trim: '#E69F28', metal: '#8F9AA8', rubber: '#262A30', xenon: '#FFF2CC', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_black;
  const xenonHex = resolveHex(accentColor, pal.xenon);

  const S = scaleVal;
  const housingW = housingWidth * S;
  const housingH = 0.25 * S;
  const housingD = 0.24 * S;
  const footH = 0.024 * S;
  const baseBarH = 0.034 * S;
  const baseBarD = 0.085 * S;
  const skidLen = 0.28 * S;
  const skidW = 0.056 * S;
  const yokeThick = 0.024 * S;
  const yokeArmX = housingW * 0.5 + 0.038 * S;
  const pivotY = footH + baseBarH + housingH * 0.5 + 0.072 * S;
  const rKnob = 0.030 * S;
  const rTube = 0.013 * S;
  const rPort = 0.017 * S;
  const rFan = 0.058 * S;
  const rFoot = 0.020 * S;

  const L = strictLayout({
    S, housingW, housingH, housingD, footH, baseBarH, baseBarD,
    skidLen, skidW, yokeThick, yokeArmX, pivotY,
    rKnob, rTube, rPort, rFan, rFoot, hasBarnDoors
  });

  const matBody = makeMat('mat_strobe_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.28,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_strobe_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.46, hdrMetalness: 0.78
  });
  const matMetal = makeMat('mat_strobe_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matReflector = makeMat('mat_strobe_reflector', 'metal_hardware', {
    color: '#DDE5EE', roughness: 0.14, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_strobe_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_strobe_glass', 'glass_clear', {
    color: '#DDF2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matXenon = makeMat('mat_strobe_xenon', 'emissive_core', {
    color: '#F4FAFF', roughness: 0.14, metalness: 0.06,
    emissive: xenonHex, emissiveIntensity: nightMode ? 2.1 : 0.25,
    dayEmissive: xenonHex, dayEmissiveIntensity: 0.25,
    nightEmissive: xenonHex, nightEmissiveIntensity: 2.1,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_strobe_led', 'emissive_core', {
    color: pal.led, roughness: 0.18, metalness: 0.08,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.5 : 0.35,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.5
  });

  const matRearPanel = makeCanvasDecal('mat_strobe_rear_dmx', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#505B6B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0D2538';
    ctx2d.fillRect(28, 28, w - 56, 98);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, 98);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DMX 001', w * 0.5, 92, w - 76);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('XENON 3000W PRO', w * 0.5, 174, w - 64);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MENU   UP   DN   SET', w * 0.5, 224, w - 64);
  }, {
    width: 512, height: 256, roughness: 0.32, metalness: 0.12, transparent: false,
    dayEmissive: '#10384A', dayEmissiveIntensity: 0.18,
    nightEmissive: '#00C8E6', nightEmissiveIntensity: 0.85
  });

  const matFrontBadge = makeCanvasDecal('mat_strobe_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ATOMIC X-3000', w * 0.5, 42, w - 24);
  }, { width: 256, height: 64, roughness: 0.35, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_black;
    const xHex = rHex(applied.accentColor, p.xenon);
    if (matByName.mat_strobe_body) matByName.mat_strobe_body.color.set(p.body);
    if (matByName.mat_strobe_trim) matByName.mat_strobe_trim.color.set(p.trim);
    if (matByName.mat_strobe_metal) matByName.mat_strobe_metal.color.set(p.metal);
    if (matByName.mat_strobe_rubber) matByName.mat_strobe_rubber.color.set(p.rubber);
    if (matByName.mat_strobe_xenon) {
      setDayEmissive(matByName.mat_strobe_xenon, xHex, 0.25);
      setNightEmissive(matByName.mat_strobe_xenon, xHex, 2.1);
    }
    if (matByName.mat_strobe_led) {
      matByName.mat_strobe_led.color.set(p.led);
      setDayEmissive(matByName.mat_strobe_led, p.led, 0.35);
      setNightEmissive(matByName.mat_strobe_led, p.led, 1.5);
    }
    if (matByName.mat_strobe_rear_dmx) {
      setDayEmissive(matByName.mat_strobe_rear_dmx, '#10384A', 0.18);
      setNightEmissive(matByName.mat_strobe_rear_dmx, '#00C8E6', 0.85);
    }
  });

  // ---- Primary Floor Skids & U-Yoke Assembly ----
  const baseCrossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmX * 2 + L.yokeThick, L.baseBarH, L.baseBarD, 0.008 * S, 2, 2.4));
  const baseCrossbar = markNamedPart(makeMesh('yoke_base_bar', baseCrossbarGeo, matMetal));
  baseCrossbar.position.set(0, L.footH + L.baseBarH * 0.5, 0);
  animGroup.add(baseCrossbar);
  baseCrossbarGeo.dispose();

  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.baseBarH * 0.78, L.skidLen, 0.008 * S, 2, 2.4));
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.94, L.footH * 0.72], [L.rFoot * 0.76, L.footH], [0, L.footH]
  ], 12);
  const yokeArmH = L.pivotY - (L.footH + L.baseBarH * 0.4) + 0.036 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeThick, yokeArmH, 0.056 * S, 0.007 * S, 2, 2.4));
  const knobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.72, 0], [L.rKnob, 0.012 * S], [L.rKnob, 0.028 * S],
    [L.rKnob * 0.82, 0.034 * S], [0, 0.034 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const side = sgn > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`yoke_skid_${side}`, skidGeo, matBody));
    skid.position.set(sgn * L.yokeArmX, L.footH + L.baseBarH * 0.42, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const foot = makeMesh(`yoke_foot_${side}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sgn * L.yokeArmX, 0, sz * (L.skidLen * 0.5 - 0.034 * S));
      animGroup.add(foot);
    }

    const arm = markNamedPart(makeMesh(`yoke_arm_${side}`, yokeArmGeo, matMetal));
    arm.position.set(sgn * L.yokeArmX, L.footH + L.baseBarH * 0.4 + yokeArmH * 0.5, 0);
    animGroup.add(arm);

    const gusset = makeStrutBetween(`yoke_gusset_${side}`,
      [sgn * (L.yokeArmX - 0.058 * S), L.footH + L.baseBarH * 0.8, 0],
      [sgn * (L.yokeArmX - 0.006 * S), L.footH + L.baseBarH + 0.058 * S, 0],
      [0.011 * S, 0.011 * S], matTrim, { embed: 0.010 * S, parent: animGroup }
    );
    gusset.castShadow = true;

    const knob = makeMesh(`yoke_knob_${side}`, knobGeo, matRubber);
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sgn * (L.yokeArmX + L.yokeThick * 0.5 - 0.004 * S), L.pivotY, 0);
    animGroup.add(knob);

    makeStrutBetween(`yoke_axle_${side}`,
      [sgn * (L.yokeArmX + 0.004 * S), L.pivotY, 0],
      [sgn * (L.housingW * 0.5 - 0.015 * S), L.pivotY, 0],
      [0.016 * S, 0.016 * S], matMetal, { embed: 0.008 * S, parent: animGroup }
    );
  }
  skidGeo.dispose(); footGeo.dispose(); yokeArmGeo.dispose(); knobGeo.dispose();

  const spigotGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.028 * S, 0.016 * S], [0.020 * S, 0.024 * S], [0.020 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const spigot = makeMesh('yoke_spigot_boss', spigotGeo, matTrim);
  spigot.position.set(0, L.footH + L.baseBarH - 0.006 * S, 0);
  animGroup.add(spigot);
  spigotGeo.dispose();

  // ---- Mandatory Hinge Mechanism Lever (Yoke Quick-Release Cam Lever) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup,
    [-(L.yokeArmX + L.yokeThick * 0.5 + 0.024 * S), L.pivotY, 0], {
      role: 'yoke_lock_lever',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      defaultOpenRatio: openAmount
    }
  ));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-0.28 + openAmount * 0.56, 0, 0] });
  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.095 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const leverArm = makeMesh('yoke_lock_lever_arm', leverArmGeo, matMetal);
  leverArm.position.set(-0.004 * S, -0.042 * S, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.036 * S, 0.024 * S, 0.007 * S, 2, 2.4));
  const leverTip = makeMesh('yoke_lock_lever_grip', leverTipGeo, matTrim);
  leverTip.position.set(-0.004 * S, -0.088 * S, 0);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  // ---- Articulated Tilting Xenon Strobe Head ----
  const headPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'head_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 65] },
    defaultOpenRatio: 0.15
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_tilt_offset', { rot: [-0.14, 0, 0] });

  const housingGeo = makeRecessedPanel(L.housingW, L.housingH, L.housingD, 0.028 * S, L.housingD * 0.44, 0.014 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('strobe_housing', housingGeo, matBody));
  headOffset.add(housingMesh);
  housingGeo.dispose();

  // Stepped top & bottom extrusion bumper rails
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW - 0.024 * S, 0.018 * S, L.housingD - 0.028 * S, 0.006 * S, 2, 2.4));
  for (const [rName, ry] of [['housing_rail_top', L.housingH * 0.5 + 0.004 * S], ['housing_rail_bot', -(L.housingH * 0.5 + 0.004 * S)]]) {
    const rail = makeMesh(rName, railGeo, matTrim);
    rail.position.set(0, ry, -0.006 * S);
    headOffset.add(rail);
  }
  railGeo.dispose();

  // 4 Corner rubber bumpers
  const cornerBumpGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.044 * S, 0.009 * S, 2, 2.3));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cb = makeMesh(`housing_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerBumpGeo, matRubber);
      cb.position.set(sx * (L.housingW * 0.5 - 0.008 * S), sy * (L.housingH * 0.5 - 0.008 * S), -L.housingD * 0.5 + 0.018 * S);
      headOffset.add(cb);
    }
  }
  cornerBumpGeo.dispose();

  // Top-down detail: die-cast heatsink cooling fins + carry handle + safety eye
  const finCount = Math.max(5, Math.min(9, Math.round(housingWidth / 0.07)));
  const finSpanW = L.housingW * 0.72;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.026 * S, L.housingD * 0.56, 0.003 * S, 1, 2.5));
  for (let i = 0; i < finCount; i++) {
    const u = finCount > 1 ? (i / (finCount - 1) - 0.5) : 0;
    const fin = makeMesh(`cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(u * finSpanW, L.housingH * 0.5 + 0.020 * S, -0.018 * S);
    headOffset.add(fin);
  }
  finGeo.dispose();

  const handlePts = [
    [-0.088 * S, L.housingH * 0.5 + 0.006 * S, -L.housingD * 0.34],
    [-0.082 * S, L.housingH * 0.5 + 0.056 * S, -L.housingD * 0.34],
    [0.082 * S,  L.housingH * 0.5 + 0.056 * S, -L.housingD * 0.34],
    [0.088 * S,  L.housingH * 0.5 + 0.006 * S, -L.housingD * 0.34]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 18, 10);
  const carryHandle = markNamedPart(makeMesh('top_carry_handle', handleGeo, matRubber));
  headOffset.add(carryHandle);
  handleGeo.dispose();

  const safetyRing = makeMesh('safety_cable_eye', new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14), matMetal);
  safetyRing.position.set(L.housingW * 0.34, L.housingH * 0.5 + 0.022 * S, -L.housingD * 0.36);
  headOffset.add(safetyRing);

  // ---- Interior Parabolic Reflector, Xenon Arc Tube, Front Glass & Safety Grille ----
  const innerW = L.housingW - 0.068 * S;
  const innerH = L.housingH - 0.068 * S;
  const cavBackZ = L.housingD * 0.5 - L.housingD * 0.44 + 0.008 * S;

  const refBackGeo = makeRoundedBox(innerW, innerH * 0.88, 0.012 * S, 0.004 * S, 1, 2.4);
  const refBack = makeMesh('reflector_back_plate', refBackGeo, matReflector);
  refBack.position.set(0, 0, cavBackZ + 0.006 * S);
  headOffset.add(refBack);
  refBackGeo.dispose();

  const refScoopGeo = makeRoundedBox(innerW, 0.010 * S, L.housingD * 0.34, 0.003 * S, 1, 2.4);
  for (const sy of [-1, 1]) {
    const scoop = makeMesh(`reflector_scoop_${sy > 0 ? 'top' : 'bot'}`, refScoopGeo, matReflector);
    scoop.position.set(0, sy * (innerH * 0.38), cavBackZ + L.housingD * 0.18);
    scoop.rotation.x = sy * 0.32;
    headOffset.add(scoop);
  }
  refScoopGeo.dispose();

  const tubeHalfW = innerW * 0.40;
  const tubeZ = cavBackZ + L.housingD * 0.16;
  const xenonPts = [
    [-tubeHalfW, 0, tubeZ - 0.014 * S],
    [-tubeHalfW * 0.86, 0, tubeZ + 0.012 * S],
    [0, 0, tubeZ + 0.018 * S],
    [tubeHalfW * 0.86, 0, tubeZ + 0.012 * S],
    [tubeHalfW, 0, tubeZ - 0.014 * S]
  ];
  const xenonGeo = makeTaperedTube(xenonPts, L.rTube, 20, 12);
  const xenonTube = markNamedPart(makeMesh('xenon_arc_tube', xenonGeo, matXenon, false));
  headOffset.add(xenonTube);
  xenonGeo.dispose();

  const elecGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.45, 0], [L.rTube * 1.45, 0.026 * S], [L.rTube * 1.1, 0.032 * S], [0, 0.032 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const elec = makeMesh(`xenon_electrode_${sx > 0 ? 'l' : 'r'}`, elecGeo, matMetal);
    elec.rotation.z = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    elec.position.set(sx * (tubeHalfW + 0.014 * S), 0, tubeZ - 0.010 * S);
    headOffset.add(elec);
  }
  elecGeo.dispose();

  const triggerClip = makeMesh('xenon_trigger_clip', makeRoundedBox(0.022 * S, 0.032 * S, 0.030 * S, 0.005 * S, 1, 2.4), matMetal);
  triggerClip.position.set(0, 0, tubeZ + 0.010 * S);
  headOffset.add(triggerClip);

  const lensGeo = makeRoundedBox(innerW + 0.012 * S, innerH + 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4);
  const frontLens = markNamedPart(makeMesh('strobe_front_lens', lensGeo, matGlass, false));
  frontLens.position.set(0, 0, L.housingD * 0.5 - 0.014 * S);
  headOffset.add(frontLens);
  lensGeo.dispose();

  for (const [gi, gy] of [[1, -innerH * 0.28], [2, 0], [3, innerH * 0.28]]) {
    makeStrutBetween(`front_grille_bar_${gi}`,
      [-(innerW * 0.5 + 0.012 * S), gy, L.housingD * 0.5 - 0.005 * S],
      [(innerW * 0.5 + 0.012 * S), gy, L.housingD * 0.5 - 0.005 * S],
      [0.0035 * S, 0.0035 * S], matMetal, { embed: 0.004 * S, parent: headOffset }
    );
  }

  const screwGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.008 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const sc = makeMesh(`bezel_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      sc.rotation.x = Math.PI * 0.5;
      sc.position.set(sx * (L.housingW * 0.5 - 0.015 * S), sy * (L.housingH * 0.5 - 0.015 * S), L.housingD * 0.5 + 0.002 * S);
      headOffset.add(sc);
    }
  }
  screwGeo.dispose();

  mountSurfaceDecal('strobe_front_badge', housingMesh, matFrontBadge, [0.115 * S, 0.022 * S], {
    face: '+z',
    offsetUV: [0, -(L.housingH * 0.5 - 0.014 * S)],
    surfaceOffset: 0.0045 * S,
    parent: headOffset
  });

  // ---- Back-3/4 Industrial DMX Control Panel, Cooling Fan & XLR Ports ----
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW * 0.86, L.housingH * 0.78, 0.018 * S, 0.006 * S, 2, 2.4));
  const rearPlate = markNamedPart(makeMesh('rear_io_plate', rearPlateGeo, matRubber));
  rearPlate.position.set(0, 0, -(L.housingD * 0.5 + 0.005 * S));
  headOffset.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_dmx_lcd', rearPlate, matRearPanel, [0.155 * S, 0.078 * S], {
    face: '-z',
    offsetUV: [0.055 * S, 0.022 * S],
    surfaceOffset: 0.0045 * S,
    parent: headOffset
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4));
  for (let bi = 0; bi < 4; bi++) {
    const bx = 0.055 * S + (bi - 1.5) * 0.032 * S;
    const btn = makeMesh(`dmx_btn_${bi + 1}`, btnGeo, matMetal);
    btn.position.set(bx, -0.044 * S, -(L.housingD * 0.5 + 0.015 * S));
    headOffset.add(btn);
  }
  btnGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [L.rPort, 0], [L.rPort, 0.016 * S], [L.rPort * 0.82, 0.020 * S], [0, 0.020 * S]
  ], 12);
  for (const [pName, px, py] of [
    ['dmx_in_port', -L.housingW * 0.31, -0.046 * S],
    ['dmx_out_port', -L.housingW * 0.21, -0.046 * S],
    ['power_in_port', L.housingW * 0.34, -0.046 * S]
  ]) {
    const port = makeMesh(pName, portGeo, pName === 'power_in_port' ? matTrim : matMetal);
    port.rotation.x = -Math.PI * 0.5;
    port.position.set(px, py, -(L.housingD * 0.5 + 0.008 * S));
    headOffset.add(port);
  }
  portGeo.dispose();

  const fanX = -L.housingW * 0.25;
  const fanY = 0.024 * S;
  const fanZ = -(L.housingD * 0.5 + 0.016 * S);
  const fanRing = makeMesh('rear_fan_ring', new THREE.TorusGeometry(L.rFan, 0.0065 * S, 8, 18), matMetal);
  fanRing.position.set(fanX, fanY, fanZ);
  headOffset.add(fanRing);

  const fanHub = makeMesh('rear_fan_hub', new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.012 * S, 10), matBody);
  fanHub.rotation.x = Math.PI * 0.5;
  fanHub.position.set(fanX, fanY, fanZ + 0.002 * S);
  headOffset.add(fanHub);

  for (const ang of [0, Math.PI / 3, (2 * Math.PI) / 3]) {
    const dx = Math.cos(ang) * L.rFan;
    const dy = Math.sin(ang) * L.rFan;
    makeStrutBetween(`rear_fan_bar_${Math.round(ang * 10)}`,
      [fanX - dx, fanY - dy, fanZ],
      [fanX + dx, fanY + dy, fanZ],
      [0.003 * S, 0.003 * S], matMetal, { embed: 0.003 * S, parent: headOffset }
    );
  }

  const ledMesh = makeMesh('rear_status_led', new THREE.SphereGeometry(0.0075 * S, 8, 6), matLed, false);
  ledMesh.position.set(L.housingW * 0.34, 0.036 * S, -(L.housingD * 0.5 + 0.015 * S));
  headOffset.add(ledMesh);

  // ---- Optional 4-Leaf Articulated Stage Barn Doors (Structure Knob) ----
  if (L.hasBarnDoors) {
    const collarZ = L.housingD * 0.5 + 0.009 * S;
    const collarGeo = makeRecessedPanel(L.housingW + 0.010 * S, L.housingH + 0.010 * S, 0.018 * S, 0.022 * S, 0.014 * S, 0.004 * S, { upAxis: '+z', omitBack: true });
    const collar = markNamedPart(makeMesh('barn_frame_collar', collarGeo, matMetal));
    collar.position.set(0, 0, collarZ);
    headOffset.add(collar);
    collarGeo.dispose();

    const leafLen = 0.145 * S;
    const sideLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -L.housingH * 0.46],
      [leafLen, -L.housingH * 0.36],
      [leafLen, L.housingH * 0.36],
      [0, L.housingH * 0.46]
    ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

    const flareRad = 0.25 + openAmount * 1.35;

    const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', headOffset,
      [L.housingW * 0.5 + 0.002 * S, 0, collarZ + 0.008 * S], {
        role: 'barn_door_l',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [-135, 0] },
        defaultOpenRatio: openAmount
      }
    ));
    const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_offset', { rot: [0, -(Math.PI * 0.5 - flareRad * 0.52), 0] });
    const doorLMesh = makeMesh('barn_door_leaf_l', sideLeafGeo, matBody);
    doorLMesh.position.set(0, 0, 0.004 * S);
    doorLOffset.add(doorLMesh);

    const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', headOffset,
      [-(L.housingW * 0.5 + 0.002 * S), 0, collarZ + 0.008 * S], {
        role: 'barn_door_r',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['y'],
        limitsDeg: { y: [0, 135] },
        defaultOpenRatio: openAmount
      }
    ));
    const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_offset', { rot: [0, (Math.PI * 0.5 - flareRad * 0.52), 0] });
    const doorRMesh = makeMesh('barn_door_leaf_r', sideLeafGeo, matBody);
    doorRMesh.rotation.y = Math.PI;
    doorRMesh.position.set(0, 0, 0.004 * S);
    doorROffset.add(doorRMesh);
    sideLeafGeo.dispose();

    const cowlGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.housingW * 0.46, 0],
      [L.housingW * 0.46, 0],
      [L.housingW * 0.36, 0.115 * S],
      [-L.housingW * 0.36, 0.115 * S]
    ], 0.008 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));

    const cowlTop = makeMesh('barn_cowl_top', cowlGeo, matBody);
    cowlTop.position.set(0, L.housingH * 0.5 + 0.002 * S, collarZ + 0.008 * S);
    cowlTop.rotation.x = Math.PI * 0.5 - flareRad * 0.48;
    headOffset.add(cowlTop);

    const cowlBot = makeMesh('barn_cowl_bot', cowlGeo, matBody);
    cowlBot.position.set(0, -(L.housingH * 0.5 + 0.002 * S), collarZ + 0.008 * S);
    cowlBot.rotation.x = -(Math.PI * 0.5 - flareRad * 0.48) + Math.PI;
    headOffset.add(cowlBot);
    cowlGeo.dispose();
  }

  // ---- Sockets & Colliders ----
  addSocket('flash_fx', headOffset, [0, 0, L.housingD * 0.5 + 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', headOffset, [0, L.housingH * 0.5 + 0.058 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', headOffset, [0, -0.046 * S, -(L.housingD * 0.5 + 0.028 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([baseCrossbar, ...animGroup.children.filter((c) => c.name.startsWith('yoke_'))], {
    name: 'col_strobe_yoke',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headOffset, {
    name: 'col_strobe_head',
    type: 'box',
    parentNode: headOffset,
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