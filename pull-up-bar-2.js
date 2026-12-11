// Asset: pull_up_bar | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (#10) | Rig: static_diorama | Pivot: bottom-center
// Primary: H-base + telescoping steel uprights + winged multi-grip bar | Secondary: gussets + dip station | Tertiary: knurled grips + telemetry plaque

export const meta = {
  id: 'pull_up_bar',
  name: 'Pull-Up Bar Station',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_apparatus', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'pull_up_bar', 'calisthenics', 'power_tower', 'workout'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper crossbeam for attaching timers or resistance bands',
    slot_1: 'Left overhead pull-up bar grip anchor for gymnastic rings or straps',
    slot_2: 'Right overhead pull-up bar grip anchor for gymnastic rings or straps'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'titanium_volt', 'iron_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.95,
      max: 2.35,
      step: 0.05
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.96,
      max: 1.32,
      step: 0.06
    },
    hasDipStation: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Obsidian Power Tower',
      values: { colorway: 'obsidian_crimson', accentColor: '', barHeight: 2.15, widthSpan: 1.12, hasDipStation: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Calisthenics Rack',
      values: { colorway: 'iron_amber', accentColor: '', barHeight: 1.95, widthSpan: 0.96, hasDipStation: false, nightMode: false, scale: 0.90 }
    },
    grand_max: {
      label: 'Tall Pro Titanium Tower',
      values: { colorway: 'titanium_volt', accentColor: '', barHeight: 2.35, widthSpan: 1.32, hasDipStation: true, nightMode: false, scale: 1.10 }
    },
    night_or_state: {
      label: 'Night Studio LED Rack',
      values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', barHeight: 2.20, widthSpan: 1.14, hasDipStation: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Pull-Up Frame',
      values: { colorway: 'titanium_volt', accentColor: '#FF9E2C', barHeight: 2.10, widthSpan: 1.24, hasDipStation: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'dumbbell_storage_rack',
    'kettlebell_set_stand',
    'squat_power_cage'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_volt', 'iron_amber'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barHeight = clamp(options.barHeight, 1.95, 2.35, 2.15);
  const widthSpan = clamp(options.widthSpan, 0.96, 1.32, 1.12);
  const hasDipStation = options.hasDipStation !== undefined ? Boolean(options.hasDipStation) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, barHeight, widthSpan, hasDipStation, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_crimson: { frame: '#2E333B', steel: '#B8C4D0', accent: '#C93B4B', rubber: '#22262C', pad: '#363C46', glow: '#FF3B6B' },
    titanium_volt:    { frame: '#525964', steel: '#CFD8E3', accent: '#3B8C5A', rubber: '#242930', pad: '#2F3640', glow: '#00E5FF' },
    iron_amber:       { frame: '#3A414A', steel: '#B4BFC9', accent: '#D4A24C', rubber: '#23262B', pad: '#453A32', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfW = widthSpan * 0.5 * S;
  const barH = barHeight * S;
  const baseD = 1.06 * S;
  const baseHalfD = baseD * 0.5;
  const footH = 0.032 * S;
  const railW = 0.068 * S;
  const railH = 0.062 * S;
  const railCenterY = footH + railH * 0.5 - 0.008 * S;
  const uprightZ = -0.10 * S;
  const postW = 0.064 * S;
  const postD = 0.064 * S;
  const midSplitY = 1.18 * S;
  const topY = barH - 0.04 * S;
  const barZ = uprightZ + 0.28 * S;
  const rBar = 0.017 * S;
  const rGrip = 0.022 * S;
  const dipY = 1.24 * S;
  const dipArmLen = 0.54 * S;

  const L = strictLayout({
    S, halfW, barH, baseD, baseHalfD, footH, railW, railH, railCenterY,
    uprightZ, postW, postD, midSplitY, topY, barZ, rBar, rGrip, dipY, dipArmLen,
    smooth: roleProfile.smoothness || 2.55
  });

  const matFrame = makeMat('mat_bar_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.66, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bar_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_bar_accent', 'secondary_trim', {
    color: accentHex, roughness: 0.30, metalness: 0.46, hdrMetalness: 0.80
  });
  const matRubber = makeMat('mat_bar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matFootPad = makeMat('mat_bar_footpad', 'secondary_trim', {
    color: pal.rubber, roughness: 0.90, metalness: 0.02, microKind: 'rubber'
  });
  const matPad = makeMat('mat_bar_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.72, metalness: 0.02, microKind: 'leather'
  });
  const matGlow = makeMat('mat_bar_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bar_frame) matByName.mat_bar_frame.color.set(p.frame);
    if (matByName.mat_bar_steel) matByName.mat_bar_steel.color.set(p.steel);
    if (matByName.mat_bar_accent) matByName.mat_bar_accent.color.set(aHex);
    if (matByName.mat_bar_rubber) matByName.mat_bar_rubber.color.set(p.rubber);
    if (matByName.mat_bar_footpad) matByName.mat_bar_footpad.color.set(p.rubber);
    if (matByName.mat_bar_pad) matByName.mat_bar_pad.color.set(p.pad);
    if (matByName.mat_bar_glow) {
      matByName.mat_bar_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bar_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_bar_glow, gHex, 1.45);
    }
  });

  const footGeo = makeRoundedBox(0.115 * S, L.footH, 0.145 * S, 0.010 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 });
  const baseRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.baseD - 0.04 * S, 0.011 * S, 2, L.smooth));
  const lowerPostH = L.midSplitY - L.railCenterY + 0.015 * S;
  const lowerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, lowerPostH, L.postD, 0.010 * S, 2, L.smooth));
  const upperPostH = L.topY - L.midSplitY + 0.08 * S;
  const upperPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.014 * S, upperPostH, L.postD - 0.014 * S, 0.008 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.068 * S, L.postD + 0.018 * S, 0.010 * S, 2, L.smooth));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.012 * S, 0.022 * S],
    [0.026 * S, 0.028 * S], [0.026 * S, 0.052 * S], [0.016 * S, 0.058 * S], [0, 0.058 * S]
  ], 10);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0.16 * S, 0.028 * S], [0.028 * S, 0.18 * S], [0, 0.18 * S]],
    0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const topArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.03 * S, -0.04 * S], [0.32 * S, 0.02 * S], [0.32 * S, 0.075 * S], [0.02 * S, 0.075 * S], [-0.03 * S, 0.04 * S]],
    0.044 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const pushArchGeo = makeTaperedTube([
    [0, 0, -0.09 * S], [0, 0.085 * S, -0.075 * S], [0, 0.105 * S, 0], [0, 0.085 * S, 0.075 * S], [0, 0, 0.09 * S]
  ], 0.015 * S, 14, 8);
  const pushGripGeo = makeTaperedTube([
    [0, 0.105 * S, -0.055 * S], [0, 0.105 * S, 0.055 * S]
  ], 0.020 * S, 6, 8);
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.024 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const xPos = sgn * L.halfW;

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`base_foot_${tag}_${fTag}`, footGeo, matFootPad);
      foot.position.set(xPos, L.footH * 0.5, sz * (L.baseHalfD - 0.068 * S));
      animGroup.add(foot);
    }

    const rail = markNamedPart(makeMesh(`base_rail_${tag}`, baseRailGeo, matFrame));
    rail.position.set(xPos, L.railCenterY, 0);
    animGroup.add(rail);

    const pushArch = makeMesh(`pushup_arch_${tag}`, pushArchGeo, matSteel);
    pushArch.position.set(xPos, L.railCenterY + L.railH * 0.5 - 0.010 * S, L.baseHalfD - 0.19 * S);
    const pushGrip = makeMesh(`pushup_grip_${tag}`, pushGripGeo, matRubber);
    pushGrip.position.set(xPos, L.railCenterY + L.railH * 0.5 - 0.010 * S, L.baseHalfD - 0.19 * S);
    animGroup.add(pushArch, pushGrip);

    const lowPost = markNamedPart(makeMesh(`upright_lower_${tag}`, lowerPostGeo, matFrame));
    lowPost.position.set(xPos, L.railCenterY + lowerPostH * 0.5 - 0.010 * S, L.uprightZ);
    const upPost = markNamedPart(makeMesh(`upright_upper_${tag}`, upperPostGeo, matFrame));
    upPost.position.set(xPos, L.midSplitY + upperPostH * 0.5 - 0.04 * S, L.uprightZ);
    const collar = makeMesh(`upright_collar_${tag}`, collarGeo, matAccent);
    collar.position.set(xPos, L.midSplitY, L.uprightZ);
    const knob = makeMesh(`upright_lock_knob_${tag}`, knobGeo, matSteel);
    knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(xPos + sgn * (L.postW * 0.5 + 0.004 * S), L.midSplitY, L.uprightZ);
    animGroup.add(lowPost, upPost, collar, knob);

    for (let hi = 0; hi < 4; hi++) {
      const pin = makeMesh(`height_index_${tag}_${hi + 1}`, boltGeo, matSteel);
      pin.rotation.z = Math.PI * 0.5;
      pin.position.set(xPos + sgn * (L.postW * 0.5 - 0.006 * S), L.midSplitY + (0.14 + hi * 0.12) * S, L.uprightZ);
      animGroup.add(pin);
    }

    const gussetF = makeMesh(`base_gusset_f_${tag}`, gussetGeo, matAccent);
    gussetF.position.set(xPos, L.railCenterY + L.railH * 0.5 - 0.008 * S, L.uprightZ + L.postD * 0.5 - 0.008 * S);
    const gussetB = makeMesh(`base_gusset_b_${tag}`, gussetGeo, matAccent);
    gussetB.rotation.y = Math.PI;
    gussetB.position.set(xPos, L.railCenterY + L.railH * 0.5 - 0.008 * S, L.uprightZ - L.postD * 0.5 + 0.008 * S);
    animGroup.add(gussetF, gussetB);

    makeStrutBetween(
      `rear_stabilizer_${tag}`,
      [xPos, L.railCenterY + 0.010 * S, -L.baseHalfD + 0.13 * S],
      [xPos, L.midSplitY * 0.84, L.uprightZ],
      0.019 * S, matFrame, { parent: animGroup, embed: 0.022 * S }
    );

    const topArm = markNamedPart(makeMesh(`top_bracket_${tag}`, topArmGeo, matFrame));
    topArm.position.set(xPos, L.topY - 0.02 * S, L.uprightZ);
    animGroup.add(topArm);

    makeStrutBetween(
      `top_gusset_strut_${tag}`,
      [xPos, L.topY - 0.24 * S, L.uprightZ],
      [xPos, L.barH - 0.01 * S, L.barZ - 0.04 * S],
      0.016 * S, matAccent, { parent: animGroup, embed: 0.022 * S }
    );
  }
  footGeo.dispose(); baseRailGeo.dispose(); lowerPostGeo.dispose(); upperPostGeo.dispose();
  collarGeo.dispose(); knobGeo.dispose(); gussetGeo.dispose(); topArmGeo.dispose();
  pushArchGeo.dispose(); pushGripGeo.dispose(); boltGeo.dispose();

  const crossSpan = L.halfW * 2 - L.railW + 0.024 * S;
  const crossRear = markNamedPart(makeMesh('base_cross_rear', bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.railH - 0.012 * S, 0.056 * S, 0.010 * S, 2, L.smooth)), matFrame));
  crossRear.position.set(0, L.railCenterY, -L.baseHalfD + 0.14 * S);
  const crossMid = makeMesh('base_cross_mid', bakeConvexEdgeHighlight(makeRoundedBox(crossSpan, L.railH - 0.012 * S, 0.054 * S, 0.010 * S, 2, L.smooth)), matFrame);
  crossMid.position.set(0, L.railCenterY, L.uprightZ);
  animGroup.add(crossRear, crossMid);

  const upperBeamY = L.topY - 0.20 * S;
  const upperBeam = markNamedPart(makeMesh('upper_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2 - L.postW + 0.024 * S, 0.088 * S, 0.050 * S, 0.010 * S, 2, L.smooth)), matFrame));
  upperBeam.position.set(0, upperBeamY, L.uprightZ);
  animGroup.add(upperBeam);

  const rearSpecPlate = makeMesh('rear_spec_panel', makeRecessedPanel(0.38 * S, 0.072 * S, 0.018 * S, 0.012 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }), matSteel);
  rearSpecPlate.position.set(0, upperBeamY, L.uprightZ - 0.030 * S);
  animGroup.add(rearSpecPlate);

  const loopGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 12);
  for (const sgn of [-1, 1]) {
    const loop = makeMesh(`rear_band_loop_${sgn > 0 ? 'l' : 'r'}`, loopGeo, matSteel);
    loop.position.set(sgn * (L.halfW * 0.56), upperBeamY - 0.044 * S, L.uprightZ - 0.012 * S);
    animGroup.add(loop);
  }
  loopGeo.dispose();

  const plaqueW = Math.min(0.42 * S, L.halfW * 1.35);
  const plaqueH = 0.076 * S;
  const headerPlaque = markNamedPart(makeMesh('header_brand_plaque', bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.018 * S, 0.006 * S, 2, L.smooth)), matFrame));
  headerPlaque.position.set(0, upperBeamY, L.uprightZ + 0.032 * S);
  animGroup.add(headerPlaque);

  const matPlaqueDecal = makeCanvasDecal('mat_pullup_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.accent;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('APEX POWER TOWER', w * 0.5, h * 0.46, w - 48);
    ctx2d.fillStyle = pal.steel;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX LOAD 250 KG  •  MULTI-GRIP', w * 0.5, h * 0.78, w - 48);
  }, { width: 512, height: 128, roughness: 0.26, metalness: 0.12 });
  mountSurfaceDecal('header_brand_decal', headerPlaque, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledStrip = makeMesh('header_led_strip', makeRoundedBox(plaqueW * 0.74, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.4), matGlow, false);
  ledStrip.position.set(0, upperBeamY - plaqueH * 0.5 - 0.008 * S, L.uprightZ + 0.030 * S);
  animGroup.add(ledStrip);

  const wingOutX = L.halfW + 0.16 * S;
  const wingDropY = L.barH - 0.045 * S;
  const wingFwdZ = L.barZ + 0.055 * S;
  const mainBarGeo = makeTaperedTube([
    [-wingOutX, wingDropY, wingFwdZ],
    [-L.halfW - 0.02 * S, L.barH, L.barZ],
    [0, L.barH, L.barZ],
    [L.halfW + 0.02 * S, L.barH, L.barZ],
    [wingOutX, wingDropY, wingFwdZ]
  ], L.rBar, 24, 12);
  const mainBar = markNamedPart(makeMesh('pullup_main_bar', mainBarGeo, matSteel));
  animGroup.add(mainBar);
  mainBarGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wideGripGeo = makeTaperedTube([
      [sgn * (L.halfW + 0.035 * S), L.barH - 0.006 * S, L.barZ + 0.008 * S],
      [sgn * (wingOutX - 0.012 * S), wingDropY + 0.004 * S, wingFwdZ - 0.005 * S]
    ], L.rGrip, 8, 10);
    const wideGrip = markNamedPart(makeMesh(`pullup_wide_grip_${tag}`, wideGripGeo, matRubber));
    animGroup.add(wideGrip);
    wideGripGeo.dispose();

    const midGripGeo = makeTaperedTube([
      [sgn * (L.halfW * 0.34), L.barH, L.barZ],
      [sgn * (L.halfW * 0.72), L.barH, L.barZ]
    ], L.rGrip, 8, 10);
    const midGrip = makeMesh(`pullup_mid_grip_${tag}`, midGripGeo, matRubber);
    animGroup.add(midGrip);
    midGripGeo.dispose();

    const neutralX = sgn * 0.21 * S;
    const neutralGeo = makeTaperedTube([
      [neutralX, L.barH, L.barZ - 0.01 * S],
      [neutralX, L.barH - 0.015 * S, L.barZ + 0.14 * S],
      [neutralX, L.barH - 0.025 * S, L.barZ + 0.19 * S]
    ], L.rBar * 0.92, 10, 8);
    const neutralBar = makeMesh(`neutral_grip_bar_${tag}`, neutralGeo, matSteel);
    const neutralSleeveGeo = makeTaperedTube([
      [neutralX, L.barH - 0.008 * S, L.barZ + 0.055 * S],
      [neutralX, L.barH - 0.022 * S, L.barZ + 0.175 * S]
    ], L.rGrip * 0.94, 6, 8);
    const neutralSleeve = makeMesh(`neutral_grip_sleeve_${tag}`, neutralSleeveGeo, matRubber);
    animGroup.add(neutralBar, neutralSleeve);
    neutralGeo.dispose(); neutralSleeveGeo.dispose();
  }

  if (hasDipStation) {
    const dipCross = markNamedPart(makeMesh('dip_crossbeam', bakeConvexEdgeHighlight(makeRoundedBox(L.halfW * 2 - L.postW + 0.024 * S, 0.068 * S, 0.048 * S, 0.009 * S, 2, L.smooth)), matFrame));
    dipCross.position.set(0, L.dipY, L.uprightZ);
    animGroup.add(dipCross);

    const backPlate = makeMesh('backrest_steel_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.42 * S, 0.018 * S, 0.006 * S, 2, L.smooth)), matFrame);
    backPlate.position.set(0, L.dipY + 0.15 * S, L.uprightZ + L.postD * 0.5 + 0.006 * S);
    const backPad = markNamedPart(makeMesh('backrest_cushion', makeRoundedBox(0.32 * S, 0.44 * S, 0.062 * S, 0.022 * S, 3, 2.2), matPad));
    backPad.position.set(0, L.dipY + 0.15 * S, L.uprightZ + L.postD * 0.5 + 0.044 * S);
    animGroup.add(backPlate, backPad);

    const dipRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.046 * S, L.dipArmLen, 0.009 * S, 2, L.smooth));
    const armPadGeo = makeRoundedBox(0.118 * S, 0.056 * S, 0.30 * S, 0.018 * S, 3, 2.2);
    const dipHandleGeo = makeTaperedTube([[0, 0, 0], [0, 0.115 * S, 0.025 * S]], L.rGrip * 0.96, 8, 8);
    const dipArmX = Math.min(L.halfW, 0.32 * S + L.halfW * 0.38);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ax = sgn * dipArmX;
      const dipRail = markNamedPart(makeMesh(`dip_arm_rail_${tag}`, dipRailGeo, matFrame));
      dipRail.position.set(ax, L.dipY, L.uprightZ + L.dipArmLen * 0.5);
      const armPad = markNamedPart(makeMesh(`dip_forearm_pad_${tag}`, armPadGeo, matPad));
      armPad.position.set(ax, L.dipY + 0.044 * S, L.uprightZ + 0.22 * S);
      const dipHandle = makeMesh(`dip_grip_handle_${tag}`, dipHandleGeo, matRubber);
      dipHandle.position.set(ax, L.dipY + 0.016 * S, L.uprightZ + L.dipArmLen - 0.045 * S);
      animGroup.add(dipRail, armPad, dipHandle);

      makeStrutBetween(
        `dip_support_brace_${tag}`,
        [sgn * L.halfW, L.dipY - 0.28 * S, L.uprightZ],
        [ax, L.dipY - 0.012 * S, L.uprightZ + L.dipArmLen * 0.62],
        0.015 * S, matAccent, { parent: animGroup, embed: 0.020 * S }
      );
    }
    dipRailGeo.dispose(); armPadGeo.dispose(); dipHandleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, upperBeamY + 0.044 * S, L.uprightZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.halfW * 0.52, L.barH - L.rGrip, L.barZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.halfW * 0.52, L.barH - L.rGrip, L.barZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pullup_tower',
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