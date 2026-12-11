// Asset: spring_bounce_pad | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'spring_bounce_pad',
  name: 'Spring Bounce Pad',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_launcher', 'interactive_trigger', 'customizable_colorway'],
  sceneTags: ['arcade', 'bounce', 'spring', 'pad', 'minigame', 'obstacle', 'trigger', 'kinetic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the articulated launch pad for stacking props, pickups, or landing characters',
    vfx_launch: 'Launch emitter anchor on the upper pad surface for shockwave or boost VFX',
    interior_socket: 'Central spring bay anchor for status glow or charge VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_crimson',
      options: ['arcade_crimson', 'cyber_volt', 'hazard_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.80,
      max: 1.40,
      step: 0.05
    },
    hasGuardBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    extensionAmount: {
      type: 'number',
      group: 'state',
      default: 0.15,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Arcade Bounce Pad',
      values: { colorway: 'arcade_crimson', accentColor: '', padDiameter: 1.08, hasGuardBumpers: true, extensionAmount: 0.15, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Jump Disc',
      values: { colorway: 'hazard_gold', accentColor: '', padDiameter: 0.80, hasGuardBumpers: false, extensionAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Super Mega Launcher',
      values: { colorway: 'arcade_crimson', accentColor: '', padDiameter: 1.40, hasGuardBumpers: true, extensionAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Neon Night Booster',
      values: { colorway: 'cyber_volt', accentColor: '#00E5FF', padDiameter: 1.15, hasGuardBumpers: true, extensionAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Heavy Pad',
      values: { colorway: 'hazard_gold', accentColor: '#FF9E2C', padDiameter: 1.25, hasGuardBumpers: false, extensionAmount: 0.60, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcade_boost_gate',
    'spinning_bumper_post',
    'finish_line_archway',
    'checkered_start_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_crimson', 'cyber_volt', 'hazard_gold'], 'arcade_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padDiameter = clamp(options.padDiameter, 0.80, 1.40, 1.08);
  const hasGuardBumpers = options.hasGuardBumpers !== undefined ? Boolean(options.hasGuardBumpers) : true;
  const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.15);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, padDiameter, hasGuardBumpers, extensionAmount, nightMode, scale: scaleVal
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
    arcade_crimson: { primary: '#D93848', base: '#3A414A', trim: '#E6B44C', rubber: '#2A2F38', steel: '#C4CFD9', glow: '#00E5FF' },
    cyber_volt:     { primary: '#2F6FD6', base: '#2D3442', trim: '#B8C4D0', rubber: '#222630', steel: '#D8E3EE', glow: '#00E5FF' },
    hazard_gold:    { primary: '#E29E2B', base: '#3D424A', trim: '#D4A24C', rubber: '#272B32', steel: '#BCC6D0', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPad = (padDiameter * 0.5) * S;
  const rBase = rPad * 1.04;
  const footH = 0.036 * S;
  const baseH = 0.145 * S;
  const baseTopY = footH + baseH;
  const wellH = 0.038 * S;
  const rWell = rPad * 0.56;
  const rCoil = rPad * 0.44;
  const rWire = 0.030 * S;
  const restSpringH = 0.185 * S;
  const maxLift = 0.34 * S;
  const liftY = extensionAmount * maxLift;
  const restPadBotY = baseTopY + restSpringH;
  const padBackH = 0.044 * S;
  const padCushionH = 0.098 * S;
  const padTotalH = padBackH + padCushionH;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, rPad, rBase, footH, baseH, baseTopY, wellH, rWell, rCoil, rWire,
    restSpringH, maxLift, liftY, restPadBotY, padBackH, padCushionH, padTotalH, smooth
  });

  const matPrimary = makeMat('mat_pad_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matBase = makeMat('mat_pad_base', 'secondary_trim', {
    color: pal.base, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_pad_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_pad_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTopDecal = makeCanvasDecal('mat_pad_top_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#2A2F38';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6B44C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.76, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r * 0.79, cy + Math.sin(a) * r * 0.79);
      ctx2d.lineTo(cx + Math.cos(a) * r * 0.85, cy + Math.sin(a) * r * 0.85);
      ctx2d.stroke();
    }

    const drawChevron = (yCenter, scaleW, fill) => {
      ctx2d.fillStyle = fill;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, yCenter + 54);
      ctx2d.lineTo(cx - scaleW, yCenter - 18);
      ctx2d.lineTo(cx - scaleW * 0.62, yCenter - 40);
      ctx2d.lineTo(cx, yCenter + 12);
      ctx2d.lineTo(cx + scaleW * 0.62, yCenter - 40);
      ctx2d.lineTo(cx + scaleW, yCenter - 18);
      ctx2d.closePath();
      ctx2d.fill();
    };
    drawChevron(cy - 58, 92, '#FFF6E5');
    drawChevron(cy + 14, 114, '#E6B44C');
    drawChevron(cy + 86, 86, '#FFF6E5');
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.36, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  const matFrontDecal = makeCanvasDecal('mat_pad_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6B44C';
    const stripeW = 24;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 18, 22);
      ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + stripeW, h - 22);
      ctx2d.lineTo(x + stripeW - 18, h);
      ctx2d.lineTo(x - 18, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6B44C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 26, w - 16, h - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BOUNCE', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_primary) matByName.mat_pad_primary.color.set(p.primary);
    if (matByName.mat_pad_base) matByName.mat_pad_base.color.set(p.base);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_steel) matByName.mat_pad_steel.color.set(p.steel);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.45);
    }
    if (matByName.mat_pad_top_decal) {
      setDayEmissive(matByName.mat_pad_top_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_pad_top_decal, gHex, 0.85);
    }
  });

  // 1. Anchored Octagonal Base Plinth & Floor Feet
  const footGeo = makeRoundedBox(0.16 * S, L.footH, 0.16 * S, 0.014 * S, 2, L.smooth);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const foot = makeMesh(`base_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rBase * 0.78, L.footH * 0.5, Math.sin(ang) * L.rBase * 0.78);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase * 1.01, L.baseH * 0.16],
    [L.rBase * 0.99, L.baseH * 0.58],
    [L.rBase * 0.92, L.baseH * 0.76],
    [L.rBase * 0.88, L.baseH * 0.92],
    [L.rBase * 0.82, L.baseH],
    [0, L.baseH]
  ], 8));
  const basePlinth = markNamedPart(makeMesh('base_plinth', plinthGeo, matBase));
  basePlinth.position.set(0, L.footH * 0.55, 0);
  basePlinth.rotation.y = Math.PI / 8;
  animGroup.add(basePlinth);
  plinthGeo.dispose();

  const wellCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rWell * 1.12, 0],
    [L.rWell * 1.15, L.wellH * 0.40],
    [L.rWell * 1.06, L.wellH * 0.88],
    [L.rWell * 0.94, L.wellH],
    [0, L.wellH]
  ], 16));
  const wellCollar = markNamedPart(makeMesh('base_spring_well', wellCollarGeo, matTrim));
  wellCollar.position.set(0, L.baseTopY - 0.012 * S, 0);
  animGroup.add(wellCollar);
  wellCollarGeo.dispose();

  // Front & Rear Hazard Bumper Plates (+Z / -Z)
  const plateW = L.rBase * 0.74;
  const plateH = L.baseH * 0.72;
  const plateD = 0.068 * S;
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.012 * S, 2, L.smooth));
  const frontPlate = markNamedPart(makeMesh('front_bumper_plate', frontPlateGeo, matBase));
  frontPlate.position.set(0, L.footH + L.baseH * 0.44, L.rBase * 0.90);
  animGroup.add(frontPlate);

  const rearPlate = markNamedPart(makeMesh('rear_bumper_plate', frontPlateGeo, matBase));
  rearPlate.position.set(0, L.footH + L.baseH * 0.44, -L.rBase * 0.90);
  animGroup.add(rearPlate);
  frontPlateGeo.dispose();

  mountSurfaceDecal('base_front_decal', frontPlate, matFrontDecal, [plateW * 0.84, plateH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Asymmetric Pneumatic Regulator & Braided Hose (-Z / -X)
  const regBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.11 * S, 0.095 * S, 0.014 * S, 2, L.smooth));
  const regBox = markNamedPart(makeMesh('rear_regulator_box', regBoxGeo, matTrim));
  regBox.position.set(-L.rBase * 0.34, L.footH + L.baseH * 0.56, -L.rBase * 0.92);
  animGroup.add(regBox);
  regBoxGeo.dispose();

  const regLed = makeMesh('rear_status_led', new THREE.SphereGeometry(0.018 * S, 10, 8), matGlow, false);
  regLed.position.set(-L.rBase * 0.34, L.footH + L.baseH * 0.58, -L.rBase * 0.968);
  animGroup.add(regLed);

  const hosePts = [
    [-L.rBase * 0.25, L.footH + L.baseH * 0.52, -L.rBase * 0.92],
    [-L.rBase * 0.08, L.footH + L.baseH * 0.62, -L.rBase * 0.98],
    [L.rBase * 0.12, L.footH + L.baseH * 0.56, -L.rBase * 0.92],
    [L.rBase * 0.22, L.footH + L.baseH * 0.48, -L.rBase * 0.80]
  ];
  const hoseGeo = makeTaperedTube(hosePts, 0.017 * S, 16, 8, { capEnds: true });
  const rearHose = makeMesh('rear_pneumatic_hose', hoseGeo, matRubber);
  animGroup.add(rearHose);
  hoseGeo.dispose();

  // Side Mechanical Tension Lever (+X flank, zeroed lever_pivot)
  const leverHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.105 * S, 0.145 * S, 0.014 * S, 2, L.smooth));
  const leverHousing = markNamedPart(makeMesh('lever_housing', leverHousingGeo, matBase));
  leverHousing.position.set(L.rBase * 0.91, L.footH + L.baseH * 0.52, 0);
  animGroup.add(leverHousing);
  leverHousingGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.rBase * 0.97, L.footH + L.baseH * 0.52, 0], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: extensionAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(0.5 - extensionAmount) * 0.65, 0, 0] });

  const leverHubGeo = makeLatheProfile([
    [0, -0.022 * S], [0.036 * S, -0.022 * S], [0.038 * S, 0.024 * S], [0.024 * S, 0.034 * S], [0, 0.034 * S]
  ], 12);
  const leverHub = makeMesh('lever_hub', leverHubGeo, matTrim);
  leverHub.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = makeTaperedTube([
    [0.012 * S, 0, 0],
    [0.038 * S, 0.095 * S, 0],
    [0.042 * S, 0.175 * S, 0]
  ], [0.013 * S, 0.012 * S, 0.011 * S], 10, 8, { capEnds: true });
  const leverArm = makeMesh('lever_arm', leverArmGeo, matSteel);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = makeLatheProfile([
    [0, -0.034 * S], [0.016 * S, -0.032 * S], [0.028 * S, -0.012 * S],
    [0.028 * S, 0.016 * S], [0.016 * S, 0.034 * S], [0, 0.036 * S]
  ], 12);
  const leverKnob = makeMesh('lever_handle_knob', leverKnobGeo, matPrimary);
  leverKnob.position.set(0.042 * S, 0.185 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // Optional 4 Corner Stabilizer Guard Bumpers (structure knob)
  if (hasGuardBumpers) {
    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.baseH * 0.66, 0.16 * S, 0.012 * S, 2, L.smooth));
    const bumperGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.068 * S, 0.028 * S],
      [0.068 * S, 0.092 * S],
      [0.052 * S, 0.122 * S],
      [0, 0.122 * S]
    ], 12);
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.044 * S, 0.024 * S], [0, 0.024 * S]
    ], 12));
    const ledGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);

    for (let i = 0; i < 4; i++) {
      const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);

      const fin = makeMesh(`guard_fin_${i + 1}`, finGeo, matBase);
      fin.position.set(cosA * L.rBase * 0.90, L.footH + L.baseH * 0.42, sinA * L.rBase * 0.90);
      fin.rotation.y = Math.atan2(cosA, sinA);
      animGroup.add(fin);

      const pod = markNamedPart(makeMesh(`guard_bumper_${i + 1}`, bumperGeo, matRubber));
      pod.position.set(cosA * (L.rBase * 1.01), L.footH * 0.72, sinA * (L.rBase * 1.01));
      animGroup.add(pod);

      const cap = makeMesh(`guard_cap_${i + 1}`, capGeo, matTrim);
      cap.position.set(cosA * (L.rBase * 1.01), L.footH * 0.72 + 0.114 * S, sinA * (L.rBase * 1.01));
      animGroup.add(cap);

      const led = makeMesh(`guard_led_${i + 1}`, ledGeo, matGlow, false);
      led.position.set(cosA * (L.rBase * 1.01), L.footH * 0.72 + 0.138 * S, sinA * (L.rBase * 1.01));
      animGroup.add(led);
    }
    finGeo.dispose();
    bumperGeo.dispose();
    capGeo.dispose();
    ledGeo.dispose();
  }

  // 2. Articulated Launch Pad Plate (Prismatic Slide Pivot + Offset)
  const padPlatePivot = markNamedPart(mountPivotAtLocal('pad_plate_pivot', animGroup, [0, L.restPadBotY, 0], {
    role: 'bounce_plate',
    kind: 'prismatic_slide',
    axes: ['y'],
    slideAxis: [0, 1, 0],
    limitsMeters: { y: [0, L.maxLift] },
    defaultOpenRatio: extensionAmount
  }));
  const padPlateOffset = makeOffsetGroup(padPlatePivot, 'pad_plate_offset', { rot: [0, 0, 0], pos: [0, L.liftY, 0] });

  // Central Telescoping Pneumatic Damper (animGroup <-> padPlateOffset)
  buildTelescopingPiston(
    'center_damper',
    animGroup, [0, L.baseTopY - 0.012 * S, 0],
    padPlateOffset, [0, 0.022 * S, 0],
    [0.056 * S, 0.032 * S],
    { cylinder: matBase, rod: matSteel },
    { embed: 0.015 * S, maxExtensionMeters: L.maxLift + 0.08 * S }
  );

  // Heavy Helical Coil Spring spanning dynamically from base well to pad underside
  const ySpringBot = L.baseTopY + L.wellH * 0.45;
  const ySpringTop = L.restPadBotY + L.liftY + 0.012 * S;
  const turns = 4.25;
  const springSamples = 54;
  const springPts = [];
  for (let i = 0; i <= springSamples; i++) {
    const t = i / springSamples;
    const theta = t * turns * Math.PI * 2;
    const yT = t < 0.08 ? 0 : (t > 0.92 ? 1 : (t - 0.08) / 0.84);
    const y = ySpringBot + (ySpringTop - ySpringBot) * yT;
    const rad = L.rCoil * (1.0 - 0.06 * Math.sin(t * Math.PI));
    springPts.push([Math.cos(theta) * rad, y, Math.sin(theta) * rad]);
  }
  const springGeo = makeTaperedTube(springPts, L.rWire, 54, 10, { capEnds: true });
  const coilSpring = markNamedPart(makeMesh('bounce_coil_spring', springGeo, matSteel));
  animGroup.add(coilSpring);
  springGeo.dispose();

  // 3 Vertical Guide Bump-Stops seated on the base deck around the spring
  const stopGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.048 * S], [0.018 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
    const stop = makeMesh(`base_bump_stop_${i + 1}`, stopGeo, matRubber);
    stop.position.set(Math.cos(a) * L.rPad * 0.68, L.baseTopY - 0.010 * S, Math.sin(a) * L.rPad * 0.68);
    animGroup.add(stop);
  }
  stopGeo.dispose();

  // Launch Pad Backing Plate, Cushion Top, Clamps, Rivets, Glow Ring & Top Decal
  const backingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCoil * 1.18, 0],
    [L.rPad * 0.96, L.padBackH * 0.35],
    [L.rPad * 1.01, L.padBackH * 0.85],
    [L.rPad * 0.98, L.padBackH],
    [0, L.padBackH]
  ], 24));
  const padBacking = markNamedPart(makeMesh('pad_backing_plate', backingGeo, matBase));
  padPlateOffset.add(padBacking);
  backingGeo.dispose();

  const flatTopR = L.rPad * 0.78;
  const cushionGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.96, 0],
    [L.rPad * 1.00, L.padCushionH * 0.32],
    [L.rPad * 0.97, L.padCushionH * 0.72],
    [L.rPad * 0.86, L.padCushionH * 0.95],
    [flatTopR, L.padCushionH],
    [0, L.padCushionH]
  ], 28);
  const padCushion = markNamedPart(makeMesh('pad_cushion_top', cushionGeo, matPrimary));
  padCushion.position.set(0, L.padBackH - 0.008 * S, 0);
  padPlateOffset.add(padCushion);
  cushionGeo.dispose();

  const glowRing = makeMesh('pad_glow_ring', new THREE.TorusGeometry(L.rPad * 0.87, 0.012 * S, 8, 28), matGlow, false);
  glowRing.rotation.x = Math.PI * 0.5;
  glowRing.position.set(0, L.padBackH + L.padCushionH * 0.86, 0);
  padPlateOffset.add(glowRing);

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.padBackH + L.padCushionH * 0.52, 0.056 * S, 0.011 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * (Math.PI * 0.5);
    const cosA = Math.cos(ang);
    const sinA = Math.sin(ang);
    const clampMesh = makeMesh(`pad_rim_clamp_${i + 1}`, clampGeo, matTrim);
    clampMesh.position.set(cosA * (L.rPad * 0.985), L.padBackH * 0.5 + L.padCushionH * 0.24, sinA * (L.rPad * 0.985));
    clampMesh.rotation.y = Math.atan2(cosA, sinA);
    padPlateOffset.add(clampMesh);

    const rivet = makeMesh(`pad_rim_rivet_${i + 1}`, rivetGeo, matSteel);
    rivet.position.set(cosA * (L.rPad * 1.015), L.padBackH + L.padCushionH * 0.28, sinA * (L.rPad * 1.015));
    padPlateOffset.add(rivet);
  }
  clampGeo.dispose();
  rivetGeo.dispose();

  // Diagonal Under-Pad Structural Ribs connecting backing plate to spring seat
  for (let i = 0; i < 4; i++) {
    const a = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    makeStrutBetween(
      `pad_under_rib_${i + 1}`,
      [Math.cos(a) * L.rCoil * 0.82, 0.010 * S, Math.sin(a) * L.rCoil * 0.82],
      [Math.cos(a) * L.rPad * 0.88, L.padBackH * 0.72, Math.sin(a) * L.rPad * 0.88],
      0.016 * S,
      matTrim,
      { parent: padPlateOffset, embed: 0.010 * S, radialSeg: 8 }
    );
  }

  const decalDia = flatTopR * 1.82;
  mountSurfaceDecal('pad_top_decal', padCushion, matTopDecal, [decalDia, decalDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: padPlateOffset
  });

  // 3. Sockets & Colliders
  addSocket('top_stack', padPlateOffset, [0, L.padTotalH - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_launch', padPlateOffset, [0, L.padTotalH + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.baseTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(basePlinth, {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(padCushion, {
    name: 'col_pad_plate',
    type: 'box',
    parentNode: padPlateOffset,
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