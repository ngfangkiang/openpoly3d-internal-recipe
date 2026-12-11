// Asset: chin_up_bar_frame | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Freestanding multi-grip chin-up & dip power tower with telescoping height slide and LED timer.
export const meta = {
  id: 'chin_up_bar_frame',
  name: 'Chin Up Bar Frame',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'exercise_station', 'adjustable_height', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'chin_up', 'pull_up', 'calisthenics', 'power_tower', 'workout', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper chin-up crossbar for mounting gym rings, resistance bands, or hanging accessories',
    slot_1: 'Front floor exercise zone for placing a workout mat, plyo box, or weight bench',
    slot_2: 'Right-side utility peg for hanging a gym towel, jump rope, or resistance band'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_crimson',
      options: ['obsidian_crimson', 'titanium_volt', 'cobalt_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.94,
      max: 1.32,
      step: 0.06
    },
    hasDipStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    heightAdjust: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      label: 'Pro Power Tower',
      values: { colorway: 'obsidian_crimson', accentColor: '', frameWidth: 1.12, hasDipStation: true, heightAdjust: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pull-Up Rig',
      values: { colorway: 'cobalt_iron', accentColor: '', frameWidth: 0.94, hasDipStation: false, heightAdjust: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Extended Tower',
      values: { colorway: 'titanium_volt', accentColor: '', frameWidth: 1.32, hasDipStation: true, heightAdjust: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Gym Session',
      values: { colorway: 'obsidian_crimson', accentColor: '#00E5FF', frameWidth: 1.18, hasDipStation: true, heightAdjust: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimal Calisthenics',
      values: { colorway: 'titanium_volt', accentColor: '#FF9E2C', frameWidth: 1.24, hasDipStation: false, heightAdjust: 0.75, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'adjustable_weight_bench',
    'dumbbell_storage_rack',
    'kettlebell_set',
    'gym_chalk_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_crimson', 'titanium_volt', 'cobalt_iron'], 'obsidian_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.94, 1.32, 1.12);
  const hasDipStation = options.hasDipStation !== undefined ? Boolean(options.hasDipStation) : true;
  const heightAdjust = clamp(options.heightAdjust, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, frameWidth, hasDipStation, heightAdjust, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_crimson: { frame: '#2A3038', trim: '#C93B4B', chrome: '#C2CDD8', rubber: '#1F2329', pad: '#333A45', glow: '#FF3B6B' },
    titanium_volt:    { frame: '#48505C', trim: '#D9A726', chrome: '#D0D8E2', rubber: '#22262C', pad: '#2E343E', glow: '#00E5FF' },
    cobalt_iron:      { frame: '#323B48', trim: '#2F6FD6', chrome: '#B8C4D0', rubber: '#1E2228', pad: '#2A3648', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.55,
    frameW: frameWidth * S,
    postX: (frameWidth * 0.5 - 0.05 * 1.0) * S,
    baseD: 1.08 * S,
    footH: 0.032 * S,
    skidW: 0.078 * S,
    skidH: 0.068 * S,
    postW: 0.072 * S,
    postD: 0.072 * S,
    postZ: -0.18 * S,
    lowerH: 1.38 * S,
    collarY: 0.032 * S + 0.068 * S + 1.38 * S - 0.014 * S,
    innerW: 0.054 * S,
    innerH: 0.72 * S,
    slideStroke: 0.22 * S,
    topBarLocalY: 0.62 * S,
    rBar: 0.020 * S,
    rGrip: 0.026 * S,
    rPin: 0.020 * S,
    rPeg: 0.018 * S,
    rPlate: 0.145 * S,
    dipY: 1.18 * S,
    dipLen: 0.48 * S,
    midCrossY: 1.04 * S
  });

  const matFrame = makeMat('mat_frame_steel', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.38, hdrMetalness: 0.64,
    microKind: 'metal', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matTrim = makeMat('mat_frame_accent', 'secondary_trim', {
    color: pal.trim, roughness: 0.30, metalness: 0.52, hdrMetalness: 0.86
  });
  const matChrome = makeMat('mat_frame_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_grip_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matPad = makeMat('mat_cushion_pad', 'cloth_accent', {
    color: pal.pad, roughness: 0.74, metalness: 0.02, microKind: 'leather'
  });
  const matGlow = makeMat('mat_timer_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4656';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('12 · 00:45', w * 0.5, h * 0.46, w - 28);
    ctx2d.fillStyle = '#8FA3B8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('REPS   TIMER', w * 0.5, h * 0.78, w - 36);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C222B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO CALISTHENICS', w * 0.5, h * 0.36, w - 24);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('MAX LOAD 180 KG', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, transparent: false, roughness: 0.36, metalness: 0.28 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_frame_steel) matByName.mat_frame_steel.color.set(p.frame);
    if (matByName.mat_frame_accent) matByName.mat_frame_accent.color.set(p.trim);
    if (matByName.mat_frame_chrome) matByName.mat_frame_chrome.color.set(p.chrome);
    if (matByName.mat_grip_rubber) matByName.mat_grip_rubber.color.set(p.rubber);
    if (matByName.mat_cushion_pad) matByName.mat_cushion_pad.color.set(p.pad);
    if (matByName.mat_timer_led) {
      matByName.mat_timer_led.color.set(gHex);
      setDayEmissive(matByName.mat_timer_led, gHex, 0.20);
      setNightEmissive(matByName.mat_timer_led, gHex, 1.45);
    }
    if (matByName.mat_timer_screen_decal) {
      setDayEmissive(matByName.mat_timer_screen_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_timer_screen_decal, gHex, 1.15);
    }
  });

  // 1. Heavy H-Base Skids, Anti-Slip Rubber Feet & Crossbeams
  const skidCenterY = L.footH + L.skidH * 0.5 - 0.004 * S;
  const footGeo = makeRoundedBox(L.skidW + 0.036 * S, L.footH, 0.14 * S, 0.012 * S, 2, 2.3);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.baseD, 0.014 * S, 2, L.smooth));
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.012 * S, L.skidH + 0.010 * S, 0.026 * S, 0.008 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(px, skidCenterY, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`base_foot_${tag}_${fTag}`, footGeo, matRubber);
      foot.position.set(px, L.footH * 0.5, sz * (L.baseD * 0.5 - 0.095 * S));
      const cap = makeMesh(`base_cap_${tag}_${fTag}`, endCapGeo, matTrim);
      cap.position.set(px, skidCenterY, sz * (L.baseD * 0.5 + 0.004 * S));
      animGroup.add(foot, cap);
    }
  }
  footGeo.dispose(); skidGeo.dispose(); endCapGeo.dispose();

  const spanInner = Math.max(0.2 * S, L.postX * 2 - L.skidW + 0.024 * S);
  const rearBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanInner, L.skidH - 0.012 * S, 0.064 * S, 0.012 * S, 2, L.smooth));
  const rearBeam = markNamedPart(makeMesh('base_rear_crossbeam', rearBeamGeo, matFrame));
  rearBeam.position.set(0, skidCenterY, -L.baseD * 0.5 + 0.10 * S);
  animGroup.add(rearBeam);

  const midBeam = markNamedPart(makeMesh('base_mid_crossbeam', rearBeamGeo, matFrame));
  midBeam.position.set(0, skidCenterY, L.postZ);
  animGroup.add(midBeam);
  rearBeamGeo.dispose();

  const stepPadGeo = makeRoundedBox(spanInner * 0.52, 0.016 * S, 0.072 * S, 0.006 * S, 1, 2.4);
  const stepPad = makeMesh('base_step_pad', stepPadGeo, matRubber);
  stepPad.position.set(0, skidCenterY + (L.skidH - 0.012 * S) * 0.5 + 0.006 * S, L.postZ);
  animGroup.add(stepPad);
  stepPadGeo.dispose();

  // 2. Lower Outer Uprights, Gusset Plates, Diagonal Braces & Pop-Pin Collars
  const lowerPostBaseY = L.footH + L.skidH - 0.012 * S;
  const lowerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.lowerH, L.postD, 0.014 * S, 2, L.smooth));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.076 * S, L.postD + 0.022 * S, 0.012 * S, 2, 2.5));
  const gussetPts = [[0, 0], [0.16 * S, 0], [0.16 * S, 0.032 * S], [0.032 * S, 0.16 * S], [0, 0.16 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const popPinGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.026 * S], [L.rPin, 0.030 * S],
    [L.rPin * 1.06, 0.048 * S], [L.rPin * 0.85, 0.058 * S], [0, 0.058 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const post = markNamedPart(makeMesh(`upright_lower_${tag}`, lowerPostGeo, matFrame));
    post.position.set(px, lowerPostBaseY + L.lowerH * 0.5, L.postZ);
    animGroup.add(post);

    const collar = markNamedPart(makeMesh(`height_lock_collar_${tag}`, collarGeo, matTrim));
    collar.position.set(px, L.collarY, L.postZ);
    animGroup.add(collar);

    const popPin = makeMesh(`height_pop_pin_${tag}`, popPinGeo, matChrome);
    popPin.position.set(px + sx * (L.postW * 0.5 + 0.006 * S), L.collarY, L.postZ);
    popPin.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(popPin);

    // Front & rear diagonal stabilizer struts from base skids to uprights
    makeStrutBetween(
      `brace_front_${tag}`,
      [px, skidCenterY + 0.01 * S, L.postZ + 0.42 * S],
      [px, lowerPostBaseY + 0.46 * S, L.postZ + 0.02 * S],
      0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
    );
    makeStrutBetween(
      `brace_rear_${tag}`,
      [px, skidCenterY + 0.01 * S, -L.baseD * 0.5 + 0.10 * S],
      [px, lowerPostBaseY + 0.42 * S, L.postZ - 0.02 * S],
      0.018 * S, matFrame, { parent: animGroup, embed: 0.02 * S }
    );

    const gusF = makeMesh(`base_gusset_f_${tag}`, gussetGeo, matTrim);
    gusF.position.set(px, lowerPostBaseY, L.postZ + L.postD * 0.5 - 0.006 * S);
    animGroup.add(gusF);

    for (const [bIdx, by] of [[1, lowerPostBaseY + 0.05 * S], [2, L.midCrossY], [3, L.collarY - 0.05 * S]]) {
      const bolt = makeMesh(`post_bolt_${tag}_${bIdx}`, boltGeo, matChrome);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(px + sx * (L.postW * 0.5 + 0.004 * S), by, L.postZ);
      animGroup.add(bolt);
    }
  }
  lowerPostGeo.dispose(); collarGeo.dispose(); gussetGeo.dispose(); popPinGeo.dispose();

  // Mid Horizontal Crossbar + Rear Spec Plaque (ensures rich back_34 detail)
  const midCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanInner + 0.016 * S, 0.088 * S, 0.054 * S, 0.012 * S, 2, L.smooth));
  const midCross = markNamedPart(makeMesh('mid_stabilizer_crossbar', midCrossGeo, matFrame));
  midCross.position.set(0, L.midCrossY, L.postZ);
  animGroup.add(midCross);
  midCrossGeo.dispose();

  const rearPlaqueGeo = makeRecessedPanel(0.32 * S, 0.11 * S, 0.022 * S, 0.012 * S, 0.008 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlaque = makeMesh('rear_spec_plaque', rearPlaqueGeo, matTrim);
  rearPlaque.position.set(0, L.midCrossY, L.postZ - 0.032 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', rearPlaque, matSpecDecal, [0.27 * S, 0.082 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rear Counter-Weight Pegs & Bumper Plates (adds grounded stability & back_34 richness)
  const pegGeo = makeLatheProfile([
    [0, 0], [L.rPeg * 1.45, 0], [L.rPeg * 1.45, 0.018 * S],
    [L.rPeg, 0.022 * S], [L.rPeg, 0.19 * S], [L.rPeg * 0.85, 0.20 * S], [0, 0.20 * S]
  ], 10);
  const plateGeo = makeLatheProfile([
    [0, 0], [L.rPlate * 0.92, 0], [L.rPlate, 0.008 * S], [L.rPlate, 0.032 * S],
    [L.rPlate * 0.92, 0.040 * S], [L.rPlate * 0.36, 0.040 * S], [L.rPlate * 0.32, 0.034 * S], [0, 0.034 * S]
  ], 14);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.postX + L.skidW * 0.5 - 0.006 * S);
    const pz = -L.baseD * 0.5 + 0.14 * S;

    const peg = markNamedPart(makeMesh(`weight_peg_${tag}`, pegGeo, matChrome));
    peg.position.set(px, skidCenterY, pz);
    peg.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(peg);

    const plate = makeMesh(`bumper_plate_${tag}`, plateGeo, matRubber);
    plate.position.set(px + sx * 0.036 * S, skidCenterY, pz);
    plate.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(plate);

    const plateRing = makeMesh(`bumper_ring_${tag}`, new THREE.TorusGeometry(L.rPlate * 0.62, 0.006 * S, 6, 14), matTrim);
    plateRing.rotation.y = Math.PI * 0.5;
    plateRing.position.set(px + sx * 0.077 * S, skidCenterY, pz);
    animGroup.add(plateRing);
  }
  pegGeo.dispose(); plateGeo.dispose();

  // Macro Asymmetry Focal Accents: Right Towel/Band Hook + Left Chalk/Bottle Holder
  const hookPts = [
    [0, 0, 0], [0.06 * S, 0, 0], [0.09 * S, 0.022 * S, 0], [0.095 * S, 0.055 * S, 0]
  ];
  const towelHook = makeMesh('side_utility_hook_r', makeTaperedTube(hookPts, 0.011 * S, 10, 8), matChrome);
  towelHook.position.set(-L.postX - L.postW * 0.5 + 0.008 * S, L.midCrossY + 0.14 * S, L.postZ);
  towelHook.rotation.y = Math.PI;
  animGroup.add(towelHook);

  const cupBracket = makeMesh('chalk_holder_bracket_l', makeRoundedBox(0.065 * S, 0.026 * S, 0.048 * S, 0.006 * S, 1, 2.5), matTrim);
  cupBracket.position.set(L.postX + L.postW * 0.5 + 0.024 * S, L.midCrossY + 0.04 * S, L.postZ);
  const cupGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.048 * S, 0.095 * S], [0.042 * S, 0.10 * S],
    [0.038 * S, 0.095 * S], [0.036 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const chalkCup = makeMesh('chalk_cup_l', cupGeo, matFrame);
  chalkCup.position.set(L.postX + L.postW * 0.5 + 0.075 * S, L.midCrossY + 0.012 * S, L.postZ);
  animGroup.add(cupBracket, chalkCup);
  cupGeo.dispose();

  // 3. Optional Dip Station, Forearm Armrests, Lumbar Pad & Lower Push-Up Handles (Structure Knob)
  if (hasDipStation) {
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.14 * S, L.postD + 0.018 * S, 0.010 * S, 2, 2.5));
    const dipArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, L.dipLen, 0.010 * S, 2, L.smooth));
    const armrestGeo = makeRoundedBox(0.115 * S, 0.056 * S, 0.30 * S, 0.020 * S, 2, 2.2);
    const dipGripGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0], [0.018 * S, 0.018 * S], [L.rGrip * 0.92, 0.024 * S],
      [L.rGrip * 0.92, 0.135 * S], [0.020 * S, 0.145 * S], [0, 0.145 * S]
    ], 10);
    const pushupPts = [
      [0, 0, -0.08 * S], [0, 0.085 * S, -0.065 * S],
      [0, 0.095 * S, 0.065 * S], [0, 0, 0.08 * S]
    ];
    const pushupGeo = makeTaperedTube(pushupPts, 0.017 * S, 14, 8);
    const pushGripGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.11 * S], [0, 0.11 * S]
    ], 10);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const px = sx * L.postX;
      const armX = sx * (L.postX - 0.075 * S);

      const brk = makeMesh(`dip_bracket_${tag}`, bracketGeo, matTrim);
      brk.position.set(px, L.dipY, L.postZ);
      animGroup.add(brk);

      const arm = markNamedPart(makeMesh(`dip_arm_${tag}`, dipArmGeo, matFrame));
      arm.position.set(armX, L.dipY, L.postZ + L.dipLen * 0.5);
      animGroup.add(arm);

      makeStrutBetween(
        `dip_arm_link_${tag}`,
        [px, L.dipY, L.postZ + 0.02 * S],
        [armX, L.dipY, L.postZ + 0.02 * S],
        0.022 * S, matFrame, { parent: animGroup, embed: 0.015 * S }
      );
      makeStrutBetween(
        `dip_underbrace_${tag}`,
        [px, L.dipY - 0.28 * S, L.postZ + 0.02 * S],
        [armX, L.dipY - 0.015 * S, L.postZ + L.dipLen * 0.62],
        0.016 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
      );

      const pad = markNamedPart(makeMesh(`dip_armrest_${tag}`, armrestGeo, matPad));
      pad.position.set(armX, L.dipY + 0.048 * S, L.postZ + 0.20 * S);
      animGroup.add(pad);

      const grip = makeMesh(`dip_grip_${tag}`, dipGripGeo, matRubber);
      grip.position.set(armX, L.dipY + 0.018 * S, L.postZ + L.dipLen - 0.032 * S);
      animGroup.add(grip);

      // Lower front push-up handle on each base skid
      const puZ = L.baseD * 0.5 - 0.15 * S;
      const puBar = markNamedPart(makeMesh(`pushup_bar_${tag}`, pushupGeo, matChrome));
      puBar.position.set(px, skidCenterY + L.skidH * 0.5 - 0.006 * S, puZ);
      const puGrip = makeMesh(`pushup_grip_${tag}`, pushGripGeo, matRubber);
      puGrip.rotation.x = Math.PI * 0.5;
      puGrip.position.set(px, skidCenterY + L.skidH * 0.5 + 0.088 * S, puZ - 0.055 * S);
      animGroup.add(puBar, puGrip);
    }
    bracketGeo.dispose(); dipArmGeo.dispose(); armrestGeo.dispose(); dipGripGeo.dispose(); pushupGeo.dispose(); pushGripGeo.dispose();

    // Vertical Lumbar Backrest Cushion for Vertical Knee Raises
    const backPlate = makeMesh('lumbar_back_plate', makeRoundedBox(0.30 * S, 0.44 * S, 0.022 * S, 0.008 * S, 1, 2.5), matFrame);
    backPlate.position.set(0, L.dipY + 0.10 * S, L.postZ + 0.034 * S);
    const backPad = markNamedPart(makeMesh('lumbar_back_pad', makeRoundedBox(0.28 * S, 0.42 * S, 0.068 * S, 0.024 * S, 2, 2.2), matPad));
    backPad.position.set(0, L.dipY + 0.10 * S, L.postZ + 0.072 * S);
    const backStripe = makeMesh('lumbar_accent_stripe', makeRoundedBox(0.22 * S, 0.026 * S, 0.012 * S, 0.005 * S, 1, 2.5), matTrim);
    backStripe.position.set(0, L.dipY + 0.24 * S, L.postZ + 0.106 * S);
    animGroup.add(backPlate, backPad, backStripe);

    makeStrutBetween('lumbar_mount_l', [0.10 * S, L.midCrossY, L.postZ], [0.10 * S, L.dipY + 0.06 * S, L.postZ + 0.034 * S], 0.016 * S, matFrame, { parent: animGroup });
    makeStrutBetween('lumbar_mount_r', [-0.10 * S, L.midCrossY, L.postZ], [-0.10 * S, L.dipY + 0.06 * S, L.postZ + 0.034 * S], 0.016 * S, matFrame, { parent: animGroup });
  }

  // 4. Telescoping Upper Chin-Up Bar Assembly (Prismatic Slide Pivot)
  const barSlidePivot = markNamedPart(mountPivotAtLocal('bar_slide_pivot', animGroup, [0, L.collarY, L.postZ], {
    role: 'height_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.slideStroke] },
    defaultOpenRatio: heightAdjust
  }));
  const barSlideOff = makeOffsetGroup(barSlidePivot, 'bar_slide_offset', { pos: [0, heightAdjust * L.slideStroke, 0] });

  const innerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW, L.innerH, L.innerW, 0.010 * S, 2, 2.5));
  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.018 * S, 0.044 * S, L.innerW + 0.018 * S, 0.008 * S, 1, 2.5));
  const detentGeo = new THREE.SphereGeometry(0.006 * S, 6, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const innerPost = markNamedPart(makeMesh(`upright_upper_${tag}`, innerPostGeo, matChrome));
    innerPost.position.set(px, L.innerH * 0.5 - 0.10 * S, 0);
    barSlideOff.add(innerPost);

    const topCap = makeMesh(`upright_top_cap_${tag}`, topCapGeo, matTrim);
    topCap.position.set(px, L.topBarLocalY, 0);
    barSlideOff.add(topCap);

    // Height detent index markers along outer upper tube
    for (const [dIdx, dy] of [[1, 0.08 * S], [2, 0.16 * S], [3, 0.24 * S], [4, 0.32 * S]]) {
      const det = makeMesh(`height_detent_${tag}_${dIdx}`, detentGeo, matFrame);
      det.position.set(px + sx * (L.innerW * 0.5 + 0.002 * S), dy, 0);
      barSlideOff.add(det);
    }

    // Upper corner wing gussets
    makeStrutBetween(
      `upper_gusset_${tag}`,
      [px, L.topBarLocalY - 0.22 * S, 0],
      [px - sx * 0.20 * S, L.topBarLocalY, 0],
      0.014 * S, matTrim, { parent: barSlideOff, embed: 0.018 * S }
    );
  }
  innerPostGeo.dispose(); topCapGeo.dispose(); detentGeo.dispose();

  // Multi-Grip Curved Chin-Up Bar
  const wideHalfX = L.postX + 0.16 * S;
  const barDropY = L.topBarLocalY - 0.055 * S;
  const chinBarPts = [
    [-wideHalfX, barDropY, 0.06 * S],
    [-L.postX - 0.04 * S, L.topBarLocalY, 0],
    [0, L.topBarLocalY, 0],
    [L.postX + 0.04 * S, L.topBarLocalY, 0],
    [wideHalfX, barDropY, 0.06 * S]
  ];
  const chinBar = markNamedPart(makeMesh('chinup_main_bar', makeTaperedTube(chinBarPts, L.rBar, 24, 10), matFrame));
  barSlideOff.add(chinBar);

  // Knurled Grip Sleeves (Wide Angled + Close Standard)
  const closeGripGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.9, 0], [L.rGrip, 0.010 * S],
    [L.rGrip, 0.15 * S], [L.rGrip * 0.9, 0.16 * S], [0, 0.16 * S]
  ], 12);
  const wideGripGeo = makeLatheProfile([
    [0, 0], [L.rGrip * 0.9, 0], [L.rGrip, 0.010 * S],
    [L.rGrip, 0.14 * S], [L.rGrip * 0.9, 0.15 * S], [0, 0.15 * S]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.054 * S, 0.062 * S, 0.008 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    // Close/shoulder-width grip sleeve
    const cGrip = makeMesh(`grip_close_${tag}`, closeGripGeo, matRubber);
    cGrip.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cGrip.position.set(sx * 0.16 * S, L.topBarLocalY, 0);
    barSlideOff.add(cGrip);

    // Wide outer angled grip sleeve
    const wGrip = makeMesh(`grip_wide_${tag}`, wideGripGeo, matRubber);
    wGrip.position.set(sx * (L.postX + 0.055 * S), L.topBarLocalY - 0.008 * S, 0.008 * S);
    wGrip.rotation.set(0.32, 0, sx > 0 ? -Math.PI * 0.5 - 0.36 : Math.PI * 0.5 + 0.36);
    barSlideOff.add(wGrip);

    // Forward neutral-grip hammer handle
    const nhX = sx * (L.postX * 0.56);
    const clampMesh = makeMesh(`neutral_clamp_${tag}`, clampGeo, matTrim);
    clampMesh.position.set(nhX, L.topBarLocalY, 0);
    const nPts = [[nhX, L.topBarLocalY, 0.01 * S], [nhX, L.topBarLocalY, 0.21 * S]];
    const nBar = makeMesh(`neutral_handle_${tag}`, makeTaperedTube(nPts, 0.017 * S, 8, 8), matChrome);
    const nGrip = makeMesh(`neutral_grip_${tag}`, wideGripGeo, matRubber);
    nGrip.rotation.x = Math.PI * 0.5;
    nGrip.position.set(nhX, L.topBarLocalY, 0.065 * S);
    barSlideOff.add(clampMesh, nBar, nGrip);
  }
  closeGripGeo.dispose(); wideGripGeo.dispose(); clampGeo.dispose();

  // Top-Center Digital Gym Timer / Rep Counter Console
  const timerBoxGeo = makeRecessedPanel(0.22 * S, 0.105 * S, 0.056 * S, 0.014 * S, 0.010 * S, 0.008 * S, { upAxis: '+z' });
  const timerBox = markNamedPart(makeMesh('timer_console_housing', timerBoxGeo, matFrame));
  timerBox.position.set(0, L.topBarLocalY + 0.068 * S, 0.010 * S);
  barSlideOff.add(timerBox);
  timerBoxGeo.dispose();

  mountSurfaceDecal('timer_screen_decal', timerBox, matTimerDecal, [0.18 * S, 0.072 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.0045 * S, parent: barSlideOff
  });

  const ledStrip = makeMesh('timer_status_led', makeRoundedBox(0.14 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5), matGlow, false);
  ledStrip.position.set(0, L.topBarLocalY + 0.124 * S, 0.016 * S);
  const timerBackPlate = makeMesh('timer_rear_plate', makeRoundedBox(0.16 * S, 0.068 * S, 0.012 * S, 0.004 * S, 1, 2.5), matTrim);
  timerBackPlate.position.set(0, L.topBarLocalY + 0.068 * S, -0.022 * S);
  barSlideOff.add(ledStrip, timerBackPlate);

  boltGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', barSlideOff, [0, L.topBarLocalY + 0.022 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0, 0.34 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.postX - L.postW * 0.5 - 0.085 * S, L.midCrossY + 0.18 * S, L.postZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, { name: 'col_chinup_base_frame', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(barSlideOff, { name: 'col_chinup_upper_bar', type: 'box', parentNode: barSlideOff, layer: 'prop' });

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