// Asset: mech_target_dummy | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Spring-loaded armored mech combat training target dummy with bullseye shields, hit-counter HUD, and recoil hinge.
// Archetype: interactive_prop | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'mech_target_dummy',
  name: 'Mech Target Dummy',
  pack: 'gameplay_trigger',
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
  affordances: ['placeable_floor', 'hit_reactive_target', 'recoil_hinge', 'customizable_colorway'],
  sceneTags: ['mech', 'target', 'dummy', 'training', 'range', 'scifi', 'combat', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Front chest bullseye center for impact VFX or status markers',
    slot_2: 'Rear plinth power bay for battery pickups or diagnostic tools',
    top_stack: 'Top of armored sensor head for stacking hats, helmets, or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'tactical_olive', 'cyber_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dummyHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.50,
      max: 2.20,
      step: 0.05
    },
    hasTargetArms: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArmorPlating: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hitTilt: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Range Spec Mech Dummy',
      values: { colorway: 'hazard_yellow', accentColor: '', dummyHeight: 1.85, hasTargetArms: true, hasArmorPlating: true, hitTilt: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Core Target',
      values: { colorway: 'tactical_olive', accentColor: '', dummyHeight: 1.50, hasTargetArms: false, hasArmorPlating: false, hitTilt: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Titan Range Dummy',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', dummyHeight: 2.20, hasTargetArms: true, hasArmorPlating: true, hitTilt: 0.4, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Op Laser Target',
      values: { colorway: 'cyber_white', accentColor: '#00E5FF', dummyHeight: 1.90, hasTargetArms: true, hasArmorPlating: false, hitTilt: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Armored Pillar Dummy',
      values: { colorway: 'cyber_white', accentColor: '#FF3B6B', dummyHeight: 1.75, hasTargetArms: false, hasArmorPlating: true, hitTilt: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'firing_range_console',
    'mech_ammo_crate',
    'hover_target_drone',
    'hydraulic_barrier_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'tactical_olive', 'cyber_white'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dummyHeight = clamp(options.dummyHeight, 1.50, 2.20, 1.85);
  const hasTargetArms = options.hasTargetArms !== undefined ? Boolean(options.hasTargetArms) : true;
  const hasArmorPlating = options.hasArmorPlating !== undefined ? Boolean(options.hasArmorPlating) : true;
  const hitTilt = clamp(options.hitTilt, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, dummyHeight, hasTargetArms, hasArmorPlating, hitTilt, nightMode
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
    hazard_yellow:  { primary: '#E5A823', secondary: '#363D47', trim: '#252A31', metal: '#9AA6B4', brass: '#D4A24C', grip: '#C93B4B', glow: '#00E5FF', target: '#D9383A' },
    tactical_olive: { primary: '#556B45', secondary: '#343B37', trim: '#242926', metal: '#8F99A3', brass: '#C89B46', grip: '#E07A22', glow: '#FF9E2C', target: '#E04832' },
    cyber_white:    { primary: '#D8E0E8', secondary: '#3A4352', trim: '#232833', metal: '#B8C4D0', brass: '#5496D6', grip: '#FF3B6B', glow: '#00E5FF', target: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = dummyHeight / 1.85;
  const footH = 0.032 * S;
  const baseW = 0.86 * S;
  const baseH = 0.145 * S;
  const baseD = 0.78 * S;
  const plinthTopY = footH + baseH;
  const yokeH = 0.11 * S;
  const hingeY = plinthTopY + yokeH;
  const springH = 0.28 * S;
  const pelvisY = springH;
  const pelvisH = 0.16 * S;
  const torsoW = 0.64 * S;
  const torsoH = 0.62 * S;
  const torsoD = 0.42 * S;
  const torsoY = pelvisY + pelvisH * 0.5 + torsoH * 0.5 - 0.02 * S;
  const neckH = 0.10 * S;
  const headY = torsoY + torsoH * 0.5 + neckH * 0.72;
  const headW = 0.34 * S;
  const headH = 0.28 * S;
  const headD = 0.32 * S;
  const rTarget = 0.185 * S;
  const rArmTarget = 0.145 * S;
  const rCoil = 0.095 * S;
  const rShaft = 0.042 * S;
  const rDrum = 0.088 * S;
  const rLeverKnob = 0.036 * S;
  const rRivet = 0.011 * S;
  const armAnchorX = torsoW * 0.5 + 0.055 * S;
  const armAnchorY = torsoY + torsoH * 0.22;
  const armLen = 0.36 * S;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, plinthTopY, yokeH, hingeY, springH,
    pelvisY, pelvisH, torsoW, torsoH, torsoD, torsoY, neckH,
    headY, headW, headH, headD,
    rTarget, rArmTarget, rCoil, rShaft, rDrum, rLeverKnob, rRivet,
    armAnchorX, armAnchorY, armLen,
    hasTargetArms, hasArmorPlating
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matPrimary = makeMat('mat_dummy_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSecondary = makeMat('mat_dummy_secondary', 'secondary_trim', {
    color: pal.secondary, roughness: 0.58, metalness: 0.24,
    microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_dummy_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_dummy_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_dummy_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_dummy_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmissive = makeMat('mat_dummy_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_primary) matByName.mat_dummy_primary.color.set(p.primary);
    if (matByName.mat_dummy_secondary) matByName.mat_dummy_secondary.color.set(p.secondary);
    if (matByName.mat_dummy_rubber) matByName.mat_dummy_rubber.color.set(p.trim);
    if (matByName.mat_dummy_metal) matByName.mat_dummy_metal.color.set(p.metal);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_grip) matByName.mat_dummy_grip.color.set(p.grip);
    if (matByName.mat_dummy_emissive) {
      matByName.mat_dummy_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_dummy_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_dummy_emissive, gHex, 1.45);
    }
  });

  // ---- 1. Heavy Anchored Plinth Base & Reset Lever (animGroup) ----
  const baseNodes = [];
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const plinthMesh = markNamedPart(makeMesh('dummy_base_plinth', plinthGeo, matSecondary));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  baseNodes.push(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, L.footH + 0.014 * S, 0.16 * S, 0.012 * S, 2, 2.6));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.baseH * 0.72, 0.085 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.095 * S), (L.footH + 0.014 * S) * 0.5, sz * (L.baseD * 0.5 - 0.095 * S));
      animGroup.add(foot);
      baseNodes.push(foot);

      const bracket = makeMesh(`base_bracket_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBracketGeo, matPrimary);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH + L.baseH * 0.44, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(bracket);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.048 * S), L.footH + L.baseH * 0.82, sz * (L.baseD * 0.5 - 0.048 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  // Front plinth rubber bumper & rear diagnostic power bay
  const frontBumperGeo = makeRoundedBox(L.baseW * 0.56, 0.055 * S, 0.055 * S, 0.014 * S, 2, 2.5);
  const frontBumper = makeMesh('base_front_bumper', frontBumperGeo, matRubber);
  frontBumper.position.set(0, L.footH + L.baseH * 0.36, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(frontBumper);
  frontBumperGeo.dispose();

  const rearBayGeo = makeRecessedPanel(0.38 * S, 0.105 * S, 0.08 * S, 0.022 * S, 0.032 * S, 0.008 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('base_rear_power_bay', rearBayGeo, matMetal));
  rearBay.position.set(0, L.footH + L.baseH * 0.56, -L.baseD * 0.5 - 0.012 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearLedGeo = makeRoundedBox(0.14 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const rearLed = makeMesh('base_rear_status_led', rearLedGeo, matEmissive, false);
  rearLed.position.set(0, L.footH + L.baseH * 0.58, -L.baseD * 0.5 - 0.028 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  // Central steel mounting ring & twin hinge yoke cheeks
  const collarGeo = makeLatheProfile([
    [0, 0], [0.22 * S, 0], [0.21 * S, 0.032 * S], [0.16 * S, 0.058 * S], [0, 0.058 * S]
  ], 18);
  const baseCollar = markNamedPart(makeMesh('base_recoil_collar', collarGeo, matMetal));
  baseCollar.position.set(0, L.plinthTopY - 0.012 * S, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const yokeCheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0], [0.085 * S, 0], [0.062 * S, L.yokeH + 0.042 * S], [-0.062 * S, L.yokeH + 0.042 * S]
  ], 0.034 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2 }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`base_yoke_cheek_${sx > 0 ? 'l' : 'r'}`, yokeCheekGeo, matSecondary);
    cheek.position.set(sx * 0.115 * S, L.plinthTopY - 0.01 * S, 0);
    animGroup.add(cheek);
  }
  yokeCheekGeo.dispose();

  const hingeAxleGeo = makeLatheProfile([
    [0, -0.155 * S], [0.026 * S, -0.155 * S], [0.026 * S, 0.155 * S], [0, 0.155 * S]
  ], 12);
  const hingeAxle = makeMesh('base_hinge_axle', hingeAxleGeo, matBrass);
  hingeAxle.rotation.z = -Math.PI * 0.5;
  hingeAxle.position.set(0, L.hingeY, 0);
  animGroup.add(hingeAxle);
  hingeAxleGeo.dispose();

  // Manual Reset / Spring-Tension Lever (hinge_mechanism baseline joint)
  const leverHubGeo = makeRoundedBox(0.065 * S, 0.082 * S, 0.095 * S, 0.012 * S, 2, 2.5);
  const leverHub = makeMesh('base_lever_housing', leverHubGeo, matMetal);
  leverHub.position.set(-(L.baseW * 0.5 - 0.01 * S), L.footH + L.baseH * 0.56, 0.06 * S);
  animGroup.add(leverHub);
  leverHubGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.baseW * 0.5 + 0.018 * S), L.footH + L.baseH * 0.58, 0.06 * S], {
    role: 'reset_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 15] },
    defaultOpenRatio: hitTilt
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [-hitTilt * 0.65, 0, 0] });
  const leverShaft = makeStrutBetween('reset_lever_shaft', [0, 0, 0], [-0.045 * S, 0.21 * S, 0.04 * S], [0.013 * S, 0.011 * S], matMetal, { embed: 0.012 * S, parent: leverOffset });
  const leverKnob = markNamedPart(makeMesh('reset_lever_knob', new THREE.SphereGeometry(L.rLeverKnob, 12, 10), matGrip));
  leverKnob.position.set(-0.045 * S, 0.21 * S, 0.04 * S);
  leverOffset.add(leverKnob);
  baseNodes.push(leverShaft, leverKnob);

  // ---- 2. Recoil-Hinged Upper Assembly (torso_pivot -> torsoOffset) ----
  const torsoPivot = markNamedPart(mountPivotAtLocal('torso_pivot', animGroup, [0, L.hingeY, 0], {
    role: 'recoil_hinge',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-42, 16], y: [-35, 35] },
    defaultOpenRatio: hitTilt
  }));
  const torsoOffset = makeOffsetGroup(torsoPivot, 'torso_recoil_offset', { rot: [-hitTilt * 0.48, 0, 0] });
  const torsoNodes = [];

  // Heavy hydraulic damper column + helical recoil coil spring
  const damperGeo = makeLatheProfile([
    [0, -0.025 * S], [0.078 * S, -0.025 * S], [0.078 * S, 0.055 * S],
    [L.rShaft * 1.35, 0.065 * S], [L.rShaft * 1.35, L.springH * 0.56],
    [L.rShaft, L.springH * 0.58], [L.rShaft, L.springH + 0.03 * S], [0, L.springH + 0.03 * S]
  ], 14);
  const damperMesh = markNamedPart(makeMesh('recoil_damper_shaft', damperGeo, matMetal));
  torsoOffset.add(damperMesh);
  torsoNodes.push(damperMesh);
  damperGeo.dispose();

  const coilPts = [];
  const coilTurns = 4.5;
  const coilSteps = 44;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * coilTurns * Math.PI * 2;
    coilPts.push([Math.cos(ang) * L.rCoil, 0.028 * S + t * (L.springH - 0.052 * S), Math.sin(ang) * L.rCoil]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.017 * S, 44, 8);
  const coilMesh = markNamedPart(makeMesh('recoil_coil_spring', coilGeo, matBrass));
  torsoOffset.add(coilMesh);
  coilGeo.dispose();

  // Waist shock boot & armored pelvis block
  const pelvisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.66, L.pelvisH, L.torsoD * 0.74, 0.026 * S, { segments: 2, smoothness: smooth, taper: 1.08 }));
  const pelvisMesh = markNamedPart(makeMesh('dummy_pelvis', pelvisGeo, matSecondary));
  pelvisMesh.position.set(0, L.pelvisY + L.pelvisH * 0.5 - 0.02 * S, 0);
  torsoOffset.add(pelvisMesh);
  torsoNodes.push(pelvisMesh);
  pelvisGeo.dispose();

  const waistBootGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.165 * S, 0.025 * S], [0.135 * S, 0.05 * S],
    [0.16 * S, 0.075 * S], [0.135 * S, 0.10 * S], [0, 0.10 * S]
  ], 14);
  const waistBoot = makeMesh('dummy_waist_boot', waistBootGeo, matRubber);
  waistBoot.position.set(0, L.pelvisY - 0.035 * S, 0);
  torsoOffset.add(waistBoot);
  waistBootGeo.dispose();

  // Primary V-tapered Armored Mech Chest Cuirass
  const chestGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.042 * S, { segments: 2, smoothness: 2.32, taper: 1.12 }));
  const chestMesh = markNamedPart(makeMesh('dummy_chest_cuirass', chestGeo, matPrimary));
  chestMesh.position.set(0, L.torsoY, 0);
  torsoOffset.add(chestMesh);
  torsoNodes.push(chestMesh);
  chestGeo.dispose();

  // Recessed Front Chest Target Bay + Layered Bullseye Shield
  const chestFrontZ = L.torsoD * 0.5;
  const targetBayGeo = makeRecessedPanel(L.rTarget * 2.28, L.rTarget * 2.28, 0.072 * S, 0.032 * S, 0.028 * S, 0.010 * S, { face: '+z' });
  const targetBay = markNamedPart(makeMesh('chest_target_bay', targetBayGeo, matSecondary));
  targetBay.position.set(0, L.torsoY - 0.025 * S, chestFrontZ + 0.012 * S);
  torsoOffset.add(targetBay);
  targetBayGeo.dispose();

  const bullseyeGeo = makeLatheProfile([
    [0, 0], [L.rTarget, 0], [L.rTarget, 0.024 * S],
    [L.rTarget * 0.90, 0.036 * S], [0, 0.036 * S]
  ], 24);
  const bullseyeDisc = markNamedPart(makeMesh('chest_bullseye_disc', bullseyeGeo, matMetal));
  bullseyeDisc.rotation.x = Math.PI * 0.5;
  bullseyeDisc.position.set(0, L.torsoY - 0.025 * S, chestFrontZ + 0.022 * S);
  torsoOffset.add(bullseyeDisc);
  bullseyeGeo.dispose();

  const matBullseyeDecal = makeCanvasDecal('mat_chest_bullseye_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.48;
    const rings = [
      [1.00, '#F5F7FA'],
      [0.82, '#D9383A'],
      [0.62, '#F5F7FA'],
      [0.42, '#D9383A'],
      [0.22, '#FFB81C']
    ];
    for (const [frac, col] of rings) {
      ctx2d.fillStyle = col;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#1E242B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - rMax * 0.9, cy);
    ctx2d.lineTo(cx + rMax * 0.9, cy);
    ctx2d.moveTo(cx, cy - rMax * 0.9);
    ctx2d.lineTo(cx, cy + rMax * 0.9);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('T-01', cx, cy + rMax * 0.72, w * 0.5);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('chest_bullseye_decal', bullseyeDisc, matBullseyeDecal, [L.rTarget * 1.72, L.rTarget * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: torsoOffset
  });

  // Glowing target-lock rim indicator
  const targetLedRing = makeMesh('chest_target_led_ring', new THREE.TorusGeometry(L.rTarget * 0.96, 0.008 * S, 8, 24), matEmissive, false);
  targetLedRing.position.set(0, L.torsoY - 0.025 * S, chestFrontZ + 0.052 * S);
  torsoOffset.add(targetLedRing);

  // ---- Hero Asymmetry: Right-Chest Digital Hit-Counter HUD + Left-Shoulder Telemetry Mast ----
  const hudPodGeo = makeRecessedPanel(0.19 * S, 0.105 * S, 0.055 * S, 0.018 * S, 0.022 * S, 0.008 * S, { face: '+z' });
  const hudPod = markNamedPart(makeMesh('chest_hit_counter_pod', hudPodGeo, matSecondary));
  hudPod.position.set(-0.18 * S, L.torsoY + 0.22 * S, chestFrontZ + 0.016 * S);
  torsoOffset.add(hudPod);
  hudPodGeo.dispose();

  const matHudDecal = makeCanvasDecal('mat_hit_counter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1721';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#7CEEFF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HIT SCORE', 18, 36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('0042', w - 18, 96, w - 36);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.20, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.16,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal('chest_hit_counter_screen', hudPod, matHudDecal, [0.145 * S, 0.064 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.020 * S,
    surfaceOffset: 0.003 * S,
    parent: torsoOffset
  });

  const hudGlassGeo = makeRoundedBox(0.152 * S, 0.070 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const hudGlass = makeMesh('chest_hit_counter_glass', hudGlassGeo, matGlass, false);
  hudGlass.position.set(-0.18 * S, L.torsoY + 0.22 * S, chestFrontZ + 0.036 * S);
  torsoOffset.add(hudGlass);
  hudGlassGeo.dispose();

  // Left-Shoulder Telemetry Antenna Mast (Macro Asymmetric Focal Accent)
  const mastBaseGeo = makeRoundedBox(0.085 * S, 0.065 * S, 0.085 * S, 0.012 * S, 2, 2.5);
  const mastBase = makeMesh('shoulder_antenna_base', mastBaseGeo, matSecondary);
  mastBase.position.set(0.24 * S, L.torsoY + L.torsoH * 0.5 + 0.015 * S, -0.04 * S);
  torsoOffset.add(mastBase);
  mastBaseGeo.dispose();

  makeStrutBetween('shoulder_antenna_mast',
    [0.24 * S, L.torsoY + L.torsoH * 0.5 + 0.03 * S, -0.04 * S],
    [0.28 * S, L.torsoY + L.torsoH * 0.5 + 0.34 * S, -0.07 * S],
    [0.014 * S, 0.007 * S], matMetal, { embed: 0.012 * S, parent: torsoOffset });

  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const beaconMesh = markNamedPart(makeMesh('shoulder_antenna_beacon', beaconGeo, matEmissive, false));
  beaconMesh.position.set(0.28 * S, L.torsoY + L.torsoH * 0.5 + 0.345 * S, -0.07 * S);
  torsoOffset.add(beaconMesh);
  beaconGeo.dispose();

  // ---- Rich Back-3/4 & Top-Down Detail (Heat-Sink, Battery Canister, Lift Ring, Warning Stencil) ----
  const backPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.62, L.torsoH * 0.66, 0.14 * S, 0.024 * S, 2, smooth));
  const backPack = markNamedPart(makeMesh('dummy_back_heatsink', backPackGeo, matSecondary));
  backPack.position.set(0, L.torsoY + 0.02 * S, -(L.torsoD * 0.5 + 0.045 * S));
  torsoOffset.add(backPack);
  backPackGeo.dispose();

  const finGeo = makeRoundedBox(L.torsoW * 0.52, 0.022 * S, 0.055 * S, 0.006 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`back_cooling_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, L.torsoY + 0.14 * S - i * 0.058 * S, -(L.torsoD * 0.5 + 0.115 * S));
    torsoOffset.add(fin);
  }
  finGeo.dispose();

  const grabPts = [
    [-0.14 * S, L.torsoY + 0.22 * S, -(L.torsoD * 0.5 + 0.095 * S)],
    [-0.14 * S, L.torsoY + 0.22 * S, -(L.torsoD * 0.5 + 0.155 * S)],
    [0.14 * S, L.torsoY + 0.22 * S, -(L.torsoD * 0.5 + 0.155 * S)],
    [0.14 * S, L.torsoY + 0.22 * S, -(L.torsoD * 0.5 + 0.095 * S)]
  ];
  const grabBarGeo = makeTaperedTube(grabPts, 0.013 * S, 18, 8);
  const grabBar = makeMesh('back_grab_handle', grabBarGeo, matBrass);
  torsoOffset.add(grabBar);
  grabBarGeo.dispose();

  const liftRing = makeMesh('top_crane_lift_ring', new THREE.TorusGeometry(0.038 * S, 0.009 * S, 8, 14), matBrass);
  liftRing.position.set(0, L.torsoY + L.torsoH * 0.5 + 0.022 * S, -(L.torsoD * 0.5 - 0.02 * S));
  torsoOffset.add(liftRing);

  const matBackWarning = makeCanvasDecal('mat_back_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A823';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 14 - 18, 22);
      ctx2d.lineTo(x - 18, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION RECOIL', w * 0.5, 62, w - 20);
  }, { width: 256, height: 84, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('back_warning_stencil', backPack, matBackWarning, [0.28 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [0, -0.125 * S],
    surfaceOffset: 0.0045 * S,
    parent: torsoOffset
  });

  // ---- Optional Heavy Armor Plating (Structure Knob: hasArmorPlating) ----
  if (L.hasArmorPlating) {
    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.15 * S, 0.34 * S, 0.026 * S, { segments: 2, smoothness: 2.35, taper: 0.86 }));
    for (const sx of [-1, 1]) {
      const pauldron = markNamedPart(makeMesh(`armor_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matPrimary));
      pauldron.position.set(sx * (L.torsoW * 0.5 + 0.045 * S), L.torsoY + L.torsoH * 0.34, 0);
      pauldron.rotation.z = -sx * 0.18;
      torsoOffset.add(pauldron);
      torsoNodes.push(pauldron);

      const pRivet = makeMesh(`pauldron_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      pRivet.position.set(sx * (L.torsoW * 0.5 + 0.128 * S), L.torsoY + L.torsoH * 0.34, 0.09 * S);
      torsoOffset.add(pRivet);
    }
    pauldronGeo.dispose();

    const bellyPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.18 * S, 0.08 * S], [0.18 * S, 0.08 * S], [0.13 * S, -0.09 * S], [-0.13 * S, -0.09 * S]
    ], 0.055 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const bellyPlate = markNamedPart(makeMesh('armor_belly_bumper', bellyPlateGeo, matPrimary));
    bellyPlate.position.set(0, L.pelvisY + L.pelvisH * 0.42, L.torsoD * 0.38);
    torsoOffset.add(bellyPlate);
    bellyPlateGeo.dispose();

    const batteryCanGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.072 * S, 0.025 * S], [0.072 * S, 0.22 * S], [0.058 * S, 0.25 * S], [0, 0.25 * S]
    ], 14);
    const batteryCan = markNamedPart(makeMesh('armor_rear_battery_pod', batteryCanGeo, matPrimary));
    batteryCan.position.set(-0.15 * S, L.torsoY - 0.14 * S, -(L.torsoD * 0.5 + 0.14 * S));
    torsoOffset.add(batteryCan);
    batteryCanGeo.dispose();
  }

  // ---- 3. Armored Sensor Head (head_pivot) ----
  const neckBootGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.092 * S, L.neckH * 0.5], [0.102 * S, L.neckH], [0, L.neckH]
  ], 14);
  const neckBoot = makeMesh('dummy_neck_boot', neckBootGeo, matRubber);
  neckBoot.position.set(0, L.torsoY + L.torsoH * 0.5 - 0.018 * S, 0);
  torsoOffset.add(neckBoot);
  neckBootGeo.dispose();

  const headPivot = markNamedPart(mountPivotAtLocal('head_pivot', torsoOffset, [0, L.headY, 0], {
    role: 'head_bobble',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y', 'z'],
    limitsDeg: { x: [-24, 24], y: [-45, 45], z: [-18, 18] }
  }));

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.036 * S, { segments: 2, smoothness: 2.35, taper: 0.92 }));
  const headMesh = markNamedPart(makeMesh('dummy_head_helmet', headGeo, matPrimary));
  headMesh.position.set(0, L.headH * 0.5, 0);
  headPivot.add(headMesh);
  torsoNodes.push(headMesh);
  headGeo.dispose();

  const visorBayGeo = makeRecessedPanel(L.headW * 0.78, L.headH * 0.44, 0.048 * S, 0.018 * S, 0.022 * S, 0.008 * S, { face: '+z' });
  const visorBay = markNamedPart(makeMesh('head_visor_frame', visorBayGeo, matSecondary));
  visorBay.position.set(0, L.headH * 0.54, L.headD * 0.5 + 0.006 * S);
  headPivot.add(visorBay);
  visorBayGeo.dispose();

  const opticBarGeo = makeRoundedBox(L.headW * 0.58, L.headH * 0.16, 0.016 * S, 0.006 * S, 1, 2.2);
  const opticBar = makeMesh('head_optic_sensor', opticBarGeo, matEmissive, false);
  opticBar.position.set(0, L.headH * 0.54, L.headD * 0.5 + 0.014 * S);
  headPivot.add(opticBar);
  opticBarGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.headW * 0.66, L.headH * 0.30, 0.008 * S, 0.003 * S, 1, 2.2);
  const visorGlass = makeMesh('head_visor_glass', visorGlassGeo, matGlass, false);
  visorGlass.position.set(0, L.headH * 0.54, L.headD * 0.5 + 0.026 * S);
  headPivot.add(visorGlass);
  visorGlassGeo.dispose();

  const earDrumGeo = makeLatheProfile([
    [0, 0], [0.062 * S, 0], [0.056 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const ear = makeMesh(`head_ear_drum_${sx > 0 ? 'l' : 'r'}`, earDrumGeo, matMetal);
    ear.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    ear.position.set(sx * (L.headW * 0.5 - 0.008 * S), L.headH * 0.52, 0);
    headPivot.add(ear);
  }
  earDrumGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08 * S, 0], [0.095 * S, 0], [0.065 * S, 0.062 * S], [-0.055 * S, 0.048 * S]
  ], 0.042 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const headCrest = makeMesh('head_crown_crest', crestGeo, matSecondary);
  headCrest.position.set(0, L.headH - 0.012 * S, 0);
  headPivot.add(headCrest);
  crestGeo.dispose();

  // ---- 4. Optional Articulated Target-Paddle Arms (Structure Knob: hasTargetArms) ----
  const armNodes = [];
  if (L.hasTargetArms) {
    const armDrumGeo = makeLatheProfile([
      [0, -0.045 * S], [L.rDrum, -0.045 * S], [L.rDrum, 0.045 * S], [0, 0.045 * S]
    ], 16);
    const armTargetGeo = makeLatheProfile([
      [0, 0], [L.rArmTarget, 0], [L.rArmTarget, 0.028 * S],
      [L.rArmTarget * 0.88, 0.038 * S], [0, 0.038 * S]
    ], 20);
    const matArmTargetDecal = makeCanvasDecal('mat_arm_target_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = w * 0.47;
      for (const [frac, col] of [[1.0, '#F5F7FA'], [0.74, '#D9383A'], [0.46, '#F5F7FA'], [0.22, '#FFB81C']]) {
        ctx2d.fillStyle = col;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rMax * frac, 0, Math.PI * 2);
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E242B';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('HIT', cx, cy + rMax * 0.68, w * 0.5);
    }, { width: 192, height: 192, clipCircle: true, roughness: 0.38, metalness: 0.12 });

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const armPivot = markNamedPart(mountPivotAtLocal(`arm_${tag}_pivot`, torsoOffset, [sx * L.armAnchorX, L.armAnchorY, 0], {
        role: 'target_arm_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x', 'z'],
        limitsDeg: sx > 0 ? { x: [-45, 45], z: [-15, 35] } : { x: [-45, 45], z: [-35, 15] }
      }));
      const armOffset = makeOffsetGroup(armPivot, `arm_${tag}_pose_offset`, { rot: [-hitTilt * 0.25, 0, sx * 0.06] });

      const drum = makeMesh(`arm_${tag}_shoulder_drum`, armDrumGeo, matMetal);
      drum.rotation.z = -Math.PI * 0.5;
      armOffset.add(drum);

      const bridge = makeStrutBetween(`arm_${tag}_torso_axle`, [-sx * 0.095 * S, 0, 0], [0, 0, 0], 0.036 * S, matSecondary, { embed: 0.018 * S, parent: armOffset });
      const strut = makeStrutBetween(`arm_${tag}_strut`, [0, 0, 0], [sx * L.armLen, -0.05 * S, 0], [0.032 * S, 0.026 * S], matSecondary, { embed: 0.018 * S, parent: armOffset });

      const paddleBacking = makeMesh(`arm_${tag}_paddle_backing`, makeRoundedBox(0.065 * S, 0.09 * S, 0.055 * S, 0.012 * S, 2, 2.5), matBrass);
      paddleBacking.position.set(sx * L.armLen, -0.05 * S, -0.015 * S);
      armOffset.add(paddleBacking);

      const paddle = markNamedPart(makeMesh(`arm_${tag}_target_paddle`, armTargetGeo, matMetal));
      paddle.rotation.x = Math.PI * 0.5;
      paddle.position.set(sx * L.armLen, -0.05 * S, 0.008 * S);
      armOffset.add(paddle);

      mountSurfaceDecal(`arm_${tag}_bullseye_decal`, paddle, matArmTargetDecal, [L.rArmTarget * 1.72, L.rArmTarget * 1.72], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0045 * S,
        parent: armOffset
      });

      armNodes.push(drum, bridge, strut, paddle);
    }
    armDrumGeo.dispose();
    armTargetGeo.dispose();
  }

  rivetGeo.dispose();

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('slot_1', torsoOffset, [0, L.torsoY - 0.025 * S, chestFrontZ + 0.064 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [0, L.footH + L.baseH * 0.56, -(L.baseD * 0.5 + 0.052 * S)], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', headPivot, [0, L.headH + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['hat', 'helmet', 'prop_small', 'vfx_status']
  });

  addAutoCollider(baseNodes, {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torsoNodes, {
    name: 'col_dummy_torso',
    type: 'box',
    parentNode: torsoOffset,
    layer: 'prop'
  });
  if (armNodes.length > 0) {
    addAutoCollider(armNodes, {
      name: 'col_dummy_arms',
      type: 'box',
      parentNode: torsoOffset,
      layer: 'prop'
    });
  }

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