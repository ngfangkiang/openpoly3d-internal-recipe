// Asset: gym_punching_bag | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Heavy-duty freestanding steel punching bag station with swinging pendulum rig,
// rear Olympic weight-plate rack, digital round timer, and leather target bag.

export const meta = {
  id: 'gym_punching_bag',
  name: 'Gym Heavy Punching Bag',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'swinging_bag', 'training_station', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'boxing', 'punching_bag', 'heavy_bag', 'training', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    bag_impact_zone: 'Front strike zone on the swinging heavy bag for impact VFX or glove contact',
    top_stack: 'Top crown of the overhead steel boom for gym cameras or interval timers',
    slot_1: 'Side accessory hook on the upright mast for hanging towels or jump ropes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_pro',
      options: ['crimson_pro', 'obsidian_gold', 'cobalt_gym']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.90,
      max: 2.40,
      step: 0.05
    },
    hasWeightRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.2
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Pro Heavy Bag',
      values: { colorway: 'crimson_pro', accentColor: '', standHeight: 2.15, hasWeightRack: true, swingAngle: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Home Trainer',
      values: { colorway: 'cobalt_gym', accentColor: '', standHeight: 1.90, hasWeightRack: false, swingAngle: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Champion Rig',
      values: { colorway: 'obsidian_gold', accentColor: '', standHeight: 2.40, hasWeightRack: true, swingAngle: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Cyber Boxing',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', standHeight: 2.20, hasWeightRack: true, swingAngle: -0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Speed Stand',
      values: { colorway: 'cobalt_gym', accentColor: '#FF9E2C', standHeight: 2.10, hasWeightRack: false, swingAngle: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_weight_bench',
    'gym_dumbbell_rack',
    'gym_kettlebell_set',
    'gym_treadmill_pro'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_pro', 'obsidian_gold', 'cobalt_gym'], 'crimson_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.90, 2.40, 2.15);
  const hasWeightRack = options.hasWeightRack !== undefined ? Boolean(options.hasWeightRack) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasWeightRack, swingAngle, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_pro:   { bag: '#B92C3A', stripe: '#F4EFE6', frame: '#2E343E', chrome: '#C2CDD8', rubber: '#1F232A', accent: '#FF9E2C' },
    obsidian_gold: { bag: '#2B2F38', stripe: '#D4A24C', frame: '#20242C', chrome: '#D8B45A', rubber: '#181B20', accent: '#00E5FF' },
    cobalt_gym:    { bag: '#285BB8', stripe: '#EEF4FA', frame: '#363E4A', chrome: '#B8C4D0', rubber: '#22262E', accent: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_pro;
  const glowHex = resolveHex(accentColor, pal.accent);

  const topY = standHeight * S;
  const footH = 0.036 * S;
  const beamH = 0.068 * S;
  const beamW = 0.072 * S;
  const baseHalfW = 0.56 * S;
  const mastZ = -0.44 * S;
  const frontFootZ = 0.44 * S;
  const rearFootZ = -0.54 * S;
  const mastW = 0.098 * S;
  const mastD = 0.098 * S;
  const boomH = 0.088 * S;
  const bagZ = 0.24 * S;
  const swivelY = topY - boomH - 0.028 * S;
  const chainLen = 0.28 * S;
  const bagH = Math.min(1.06 * S, Math.max(0.86 * S, (topY - 0.88 * S)));
  const rBag = 0.178 * S;
  const rPlate = 0.165 * S;
  const rPeg = 0.022 * S;

  const L = strictLayout({
    S, topY, footH, beamH, beamW, baseHalfW, mastZ, frontFootZ, rearFootZ,
    mastW, mastD, boomH, bagZ, swivelY, chainLen, bagH, rBag, rPlate, rPeg,
    smooth: roleProfile.smoothness || 2.55
  });

  const matLeather = makeMat('mat_bag_leather', 'primary_surface', {
    color: pal.bag, roughness: 0.72, metalness: 0.03, microKind: 'leather', weathering: 'subtle'
  });
  const matStripe = makeMat('mat_bag_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFrame = makeMat('mat_stand_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, weathering: 'subtle'
  });
  const matChrome = makeMat('mat_stand_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_stand_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_gym_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_pro;
    const g = rHex(applied.accentColor, p.accent);
    if (matByName.mat_bag_leather) matByName.mat_bag_leather.color.set(p.bag);
    if (matByName.mat_bag_stripe) matByName.mat_bag_stripe.color.set(p.stripe);
    if (matByName.mat_stand_frame) matByName.mat_stand_frame.color.set(p.frame);
    if (matByName.mat_stand_chrome) matByName.mat_stand_chrome.color.set(p.chrome);
    if (matByName.mat_stand_rubber) matByName.mat_stand_rubber.color.set(p.rubber);
    if (matByName.mat_gym_glow) {
      matByName.mat_gym_glow.color.set(g);
      setDayEmissive(matByName.mat_gym_glow, g, 0.22);
      setNightEmissive(matByName.mat_gym_glow, g, 1.45);
    }
  });

  // ---- Primary: Heavy-Duty Floor Base & Outrigger Frame ----
  const baseY = L.footH + L.beamH * 0.5;
  const rearCrossBeam = markNamedPart(makeMesh(
    'stand_rear_crossbar',
    bakeConvexEdgeHighlight(makeRoundedBox(L.baseHalfW * 2.04, L.beamH, L.beamW, 0.012 * S, 2, L.smooth)),
    matFrame
  ));
  rearCrossBeam.position.set(0, baseY, L.mastZ);
  animGroup.add(rearCrossBeam);

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, L.footH, 0.16 * S, 0.010 * S, 2, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.016 * S, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const legLen = Math.hypot(0.04 * S, L.frontFootZ - L.mastZ);
    const outrigger = markNamedPart(makeMesh(
      `stand_outrigger_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, legLen + 0.06 * S, 0.012 * S, 2, L.smooth)),
      matFrame
    ));
    outrigger.position.set(sgn * (L.baseHalfW - L.beamW * 0.5), baseY, (L.frontFootZ + L.mastZ) * 0.5);
    animGroup.add(outrigger);

    const fPad = makeMesh(`stand_foot_front_${tag}`, footPadGeo, matRubber);
    fPad.position.set(sgn * (L.baseHalfW - L.beamW * 0.5), L.footH * 0.5, L.frontFootZ);
    const rPad = makeMesh(`stand_foot_rear_${tag}`, footPadGeo, matRubber);
    rPad.position.set(sgn * (L.baseHalfW - L.beamW * 0.5), L.footH * 0.5, L.mastZ);
    animGroup.add(fPad, rPad);

    const endCap = makeMesh(`stand_cap_front_${tag}`, makeRoundedBox(L.beamW + 0.008 * S, L.beamH + 0.008 * S, 0.026 * S, 0.008 * S, 1, 2.5), matRubber);
    endCap.position.set(sgn * (L.baseHalfW - L.beamW * 0.5), baseY, L.frontFootZ + 0.038 * S);
    animGroup.add(endCap);

    // Side structural diagonal brace from outrigger to mast
    makeStrutBetween(
      `stand_side_brace_${tag}`,
      [sgn * (L.baseHalfW - L.beamW * 0.5), baseY + 0.01 * S, L.mastZ + 0.34 * S],
      [sgn * (L.mastW * 0.42), L.topY * 0.44, L.mastZ],
      0.024 * S, matFrame, { parent: animGroup, embed: 0.02 * S, radialSeg: lodSeg(10, 8) }
    );
  }

  // Center rear stabilizer foot & floor mat pad
  const rearStabFoot = makeMesh('stand_foot_rear_center', footPadGeo, matRubber);
  rearStabFoot.position.set(0, L.footH * 0.5, L.rearFootZ);
  const rearStub = makeMesh('stand_rear_stub', bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.02 * S, L.beamH, 0.22 * S, 0.010 * S, 2, L.smooth)), matFrame);
  rearStub.position.set(0, baseY, L.mastZ - 0.06 * S);
  animGroup.add(rearStabFoot, rearStub);
  footPadGeo.dispose();

  // ---- Upright Steel Mast, Gussets & Overhang Boom ----
  const mastH = L.topY - L.footH - L.beamH * 0.35;
  const mastMesh = markNamedPart(makeMesh(
    'stand_upright_mast',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mastW, mastH, L.mastD, 0.014 * S, 2, L.smooth)),
    matFrame
  ));
  mastMesh.position.set(0, L.footH + L.beamH * 0.35 + mastH * 0.5, L.mastZ);
  animGroup.add(mastMesh);

  // Base collar & twin triangular gusset plates
  const baseCollar = makeMesh('stand_mast_collar', bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.036 * S, 0.044 * S, L.mastD + 0.036 * S, 0.008 * S, 2, 2.5)), matChrome);
  baseCollar.position.set(0, L.footH + L.beamH + 0.016 * S, L.mastZ);
  animGroup.add(baseCollar);

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.16 * S, 0], [0, 0.18 * S]],
    0.016 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  for (const sgn of [-1, 1]) {
    const gPlate = makeMesh(`stand_base_gusset_${sgn > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
    gPlate.position.set(sgn * (L.mastW * 0.5 + 0.006 * S), L.footH + L.beamH - 0.006 * S, L.mastZ + L.mastD * 0.42);
    animGroup.add(gPlate);

    const b1 = makeMesh(`stand_collar_bolt_${sgn > 0 ? 'l' : 'r'}`, boltGeo, matChrome);
    b1.position.set(sgn * (L.mastW * 0.5 + 0.008 * S), L.footH + L.beamH + 0.042 * S, L.mastZ + L.mastD * 0.5);
    animGroup.add(b1);
  }
  gussetGeo.dispose();

  // Overhang cantilever boom
  const boomLen = (L.bagZ - L.mastZ) + 0.16 * S;
  const boomMesh = markNamedPart(makeMesh(
    'stand_top_boom',
    bakeConvexEdgeHighlight(makeRoundedBox(L.mastW + 0.012 * S, L.boomH, boomLen, 0.014 * S, 2, L.smooth)),
    matFrame
  ));
  boomMesh.position.set(0, L.topY - L.boomH * 0.5, L.mastZ - 0.05 * S + boomLen * 0.5);
  animGroup.add(boomMesh);

  // Angled under-boom reinforcement strut
  makeStrutBetween(
    'stand_boom_gusset_strut',
    [0, L.topY - 0.42 * S, L.mastZ + L.mastD * 0.35],
    [0, L.topY - L.boomH * 0.75, L.bagZ - 0.16 * S],
    0.026 * S, matFrame, { parent: animGroup, embed: 0.022 * S, radialSeg: lodSeg(10, 8) }
  );

  // Rear mast service channel + height-lock lever_pivot (hinge_mechanism contract)
  const rearChannel = markNamedPart(makeMesh(
    'stand_rear_service_channel',
    makeRecessedPanel(L.mastW * 0.72, mastH * 0.62, 0.026 * S, 0.014 * S, 0.014 * S, 0.004 * S),
    matFrame
  ));
  rearChannel.rotation.y = Math.PI;
  rearChannel.position.set(0, L.topY * 0.54, L.mastZ - L.mastD * 0.5 - 0.006 * S);
  animGroup.add(rearChannel);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.topY * 0.68, L.mastZ - L.mastD * 0.5 - 0.018 * S], {
    role: 'height_lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: 0
  }));
  const leverArm = makeMesh('stand_lock_lever_arm', makeRoundedBox(0.022 * S, 0.11 * S, 0.022 * S, 0.005 * S, 1, 2.5), matChrome);
  leverArm.position.set(0, -0.045 * S, -0.024 * S);
  leverArm.rotation.x = 0.25;
  const leverKnob = makeMesh('stand_lock_lever_knob', new THREE.SphereGeometry(0.024 * S, 10, 8), matLeather);
  leverKnob.position.set(0, -0.095 * S, -0.038 * S);
  leverPivot.add(leverArm, leverKnob);

  // ---- Secondary: Front Mast Digital Round Timer Display ----
  const timerY = Math.min(L.topY - 0.52 * S, 1.44 * S);
  const timerBox = markNamedPart(makeMesh(
    'stand_timer_housing',
    makeRecessedPanel(0.22 * S, 0.13 * S, 0.042 * S, 0.014 * S, 0.016 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  timerBox.position.set(0, timerY, L.mastZ + L.mastD * 0.5 + 0.014 * S);
  animGroup.add(timerBox);

  const matTimerDecal = makeCanvasDecal('mat_timer_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#11161F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4658';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ROUND 03', w * 0.5, 40, w - 28);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.fillText('02:45', w * 0.5, 96, w - 28);
  }, {
    width: 256, height: 128, transparent: false, roughness: 0.16, metalness: 0.05,
    dayEmissive: '#446677', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.95
  });
  mountSurfaceDecal('stand_timer_screen', timerBox, matTimerDecal, [0.175 * S, 0.088 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.012 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const timerLedBar = makeMesh('stand_timer_led_bar', makeRoundedBox(0.18 * S, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4), matGlow, false);
  timerLedBar.position.set(0, timerY + 0.072 * S, L.mastZ + L.mastD * 0.5 + 0.022 * S);
  animGroup.add(timerLedBar);

  // ---- Structure Toggle: Rear Olympic Weight Plate Rack + Side Boxing Gloves ----
  if (hasWeightRack) {
    const plateGeo = makeLatheProfile([
      [0, -0.020 * S], [L.rPlate * 0.88, -0.020 * S], [L.rPlate, -0.014 * S],
      [L.rPlate, 0.014 * S], [L.rPlate * 0.88, 0.020 * S], [0, 0.020 * S]
    ], lodSeg(18, 12));
    const plateHubGeo = makeLatheProfile([
      [0, -0.023 * S], [L.rPeg * 1.65, -0.023 * S], [L.rPeg * 1.65, 0.023 * S], [0, 0.023 * S]
    ], lodSeg(12, 8));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pegX = sgn * (L.baseHalfW - 0.14 * S);
      const pegH = 0.24 * S;
      const peg = markNamedPart(makeMesh(
        `weight_peg_${tag}`,
        makeLatheProfile([[0, 0], [L.rPeg, 0], [L.rPeg, pegH], [L.rPeg * 0.72, pegH + 0.012 * S], [0, pegH + 0.012 * S]], 10),
        matChrome
      ));
      peg.position.set(pegX, L.footH + L.beamH - 0.008 * S, L.mastZ);
      animGroup.add(peg);

      for (const [pIdx, py] of [0.026 * S, 0.072 * S].entries()) {
        const plate = makeMesh(`weight_plate_${tag}_${pIdx + 1}`, plateGeo, matRubber);
        plate.position.set(pegX, L.footH + L.beamH + py, L.mastZ);
        const hub = makeMesh(`weight_hub_${tag}_${pIdx + 1}`, plateHubGeo, matChrome);
        hub.position.set(pegX, L.footH + L.beamH + py, L.mastZ);
        animGroup.add(plate, hub);
      }
    }
    plateGeo.dispose();
    plateHubGeo.dispose();

    // Side glove hook & hanging stylized boxing gloves (+X side of mast)
    const hookY = Math.min(L.topY - 0.72 * S, 1.24 * S);
    const gloveHook = makeMesh('stand_glove_hook', makeRoundedBox(0.11 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5), matChrome);
    gloveHook.position.set(L.mastW * 0.5 + 0.048 * S, hookY, L.mastZ);
    animGroup.add(gloveHook);

    const gloveBodyGeo = makeSmoothBlob(0.068 * S, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.85, scaleY: 1.22, scaleZ: 0.92, seed: 11 });
    const gloveCuffGeo = makeRoundedBox(0.072 * S, 0.064 * S, 0.068 * S, 0.016 * S, 2, 2.3);
    for (const [gIdx, gz] of [-0.042 * S, 0.042 * S].entries()) {
      const gx = L.mastW * 0.5 + 0.088 * S;
      const gCuff = makeMesh(`boxing_glove_cuff_${gIdx + 1}`, gloveCuffGeo, matStripe);
      gCuff.position.set(gx, hookY - 0.055 * S, L.mastZ + gz);
      gCuff.rotation.z = 0.10 * (gIdx === 0 ? 1 : -1);
      const gFist = makeMesh(`boxing_glove_fist_${gIdx + 1}`, gloveBodyGeo, matLeather);
      gFist.position.set(gx, hookY - 0.145 * S, L.mastZ + gz);
      gFist.rotation.z = 0.08 * (gIdx === 0 ? 1 : -1);
      animGroup.add(gCuff, gFist);
    }
    gloveBodyGeo.dispose();
    gloveCuffGeo.dispose();
  }

  // ---- Swivel Anchor & Pendulum Heavy Punching Bag (`bag_swing_pivot`) ----
  const swivelPlate = makeMesh('stand_swivel_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.6)), matChrome);
  swivelPlate.position.set(0, L.topY - L.boomH - 0.006 * S, L.bagZ);
  const swivelGlowRing = makeMesh('stand_swivel_glow_ring', new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 16), matGlow, false);
  swivelGlowRing.rotation.x = Math.PI / 2;
  swivelGlowRing.position.set(0, L.topY - L.boomH - 0.018 * S, L.bagZ);
  animGroup.add(swivelPlate, swivelGlowRing);

  const bagSwingPivot = markNamedPart(mountPivotAtLocal('bag_swing_pivot', animGroup, [0, L.swivelY, L.bagZ], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-40, 40], z: [-30, 30] },
    defaultOpenRatio: swingAngle
  }));
  const bagSwingOffset = makeOffsetGroup(bagSwingPivot, 'bag_swing_offset', {
    rot: [swingAngle * 0.42, 0, swingAngle * 0.14]
  });

  // Top swivel shackle ring
  const swivelRing = makeMesh('bag_swivel_ring', new THREE.TorusGeometry(0.030 * S, 0.008 * S, 8, 14), matChrome);
  swivelRing.position.set(0, -0.018 * S, 0);
  bagSwingOffset.add(swivelRing);

  // Heavy Leather Punching Bag (watertight LatheProfile with bottom-heavy sand-fill contour)
  const bagTopY = -L.chainLen;
  const bagBotY = bagTopY - L.bagH;
  const bagGeo = makeLatheProfile([
    [0, bagBotY],
    [L.rBag * 0.56, bagBotY + 0.014 * S],
    [L.rBag * 0.94, bagBotY + 0.068 * S],
    [L.rBag * 1.04, bagBotY + L.bagH * 0.22],
    [L.rBag * 1.02, bagBotY + L.bagH * 0.52],
    [L.rBag * 0.96, bagBotY + L.bagH * 0.84],
    [L.rBag * 0.86, bagTopY - 0.036 * S],
    [L.rBag * 0.48, bagTopY - 0.006 * S],
    [0, bagTopY]
  ], lodSeg(24, 16));
  const bagMesh = markNamedPart(makeMesh('punching_bag_body', bagGeo, matLeather));
  bagSwingOffset.add(bagMesh);
  bagGeo.dispose();

  // Contrasting center strike-zone band (stepped +0.007*S proud to prevent Z-fighting)
  const bandBotY = bagBotY + L.bagH * 0.36;
  const bandTopY = bagBotY + L.bagH * 0.68;
  const bandGeo = makeLatheProfile([
    [0, bandBotY],
    [L.rBag * 1.04 + 0.007 * S, bandBotY + 0.008 * S],
    [L.rBag * 1.02 + 0.007 * S, bandTopY - 0.008 * S],
    [0, bandTopY]
  ], lodSeg(24, 16));
  const bandMesh = markNamedPart(makeMesh('punching_bag_strike_band', bandGeo, matStripe));
  bagSwingOffset.add(bandMesh);
  bandGeo.dispose();

  // Reinforced top & bottom stitched collar trims
  const collarTopGeo = makeLatheProfile([
    [0, bagTopY - 0.095 * S],
    [L.rBag * 0.96 + 0.008 * S, bagTopY - 0.090 * S],
    [L.rBag * 0.91 + 0.008 * S, bagTopY - 0.038 * S],
    [0, bagTopY - 0.032 * S]
  ], lodSeg(20, 14));
  const collarTop = makeMesh('punching_bag_top_collar', collarTopGeo, matRubber);
  bagSwingOffset.add(collarTop);
  collarTopGeo.dispose();

  const collarBotGeo = makeLatheProfile([
    [0, bagBotY + 0.032 * S],
    [L.rBag * 0.94 + 0.008 * S, bagBotY + 0.042 * S],
    [L.rBag * 1.01 + 0.008 * S, bagBotY + 0.092 * S],
    [0, bagBotY + 0.098 * S]
  ], lodSeg(20, 14));
  const collarBot = makeMesh('punching_bag_bot_collar', collarBotGeo, matRubber);
  bagSwingOffset.add(collarBot);
  collarBotGeo.dispose();

  // 4-point suspension chains, leather anchor tabs, D-rings & rivets
  const rChainAnchor = L.rBag * 0.84;
  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.095 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  const dRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 6, 12);

  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const ax = Math.cos(ang) * rChainAnchor;
    const az = Math.sin(ang) * rChainAnchor;
    makeStrutBetween(
      `bag_chain_${i + 1}`,
      [Math.cos(ang) * 0.022 * S, -0.028 * S, Math.sin(ang) * 0.022 * S],
      [ax, bagTopY - 0.024 * S, az],
      0.008 * S, matChrome, { parent: bagSwingOffset, embed: 0.012 * S, radialSeg: 8 }
    );

    const dRing = makeMesh(`bag_dring_${i + 1}`, dRingGeo, matChrome);
    dRing.position.set(ax, bagTopY - 0.028 * S, az);
    dRing.rotation.y = -ang + Math.PI * 0.5;
    bagSwingOffset.add(dRing);

    const tab = makeMesh(`bag_strap_tab_${i + 1}`, tabGeo, matRubber);
    tab.position.set(Math.cos(ang) * (L.rBag * 0.93 + 0.008 * S), bagTopY - 0.072 * S, Math.sin(ang) * (L.rBag * 0.93 + 0.008 * S));
    tab.rotation.y = -ang + Math.PI * 0.5;
    bagSwingOffset.add(tab);

    const rivet = makeMesh(`bag_strap_rivet_${i + 1}`, boltGeo, matChrome);
    rivet.position.set(Math.cos(ang) * (L.rBag * 0.94 + 0.014 * S), bagTopY - 0.088 * S, Math.sin(ang) * (L.rBag * 0.94 + 0.014 * S));
    rivet.rotation.set(Math.sin(ang) * Math.PI * 0.5, 0, -Math.cos(ang) * Math.PI * 0.5);
    bagSwingOffset.add(rivet);
  }
  tabGeo.dispose();
  dRingGeo.dispose();
  boltGeo.dispose();

  // Bottom tie-down D-ring
  const botTieRing = makeMesh('bag_bottom_tie_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12), matChrome);
  botTieRing.position.set(0, bagBotY - 0.014 * S, 0);
  bagSwingOffset.add(botTieRing);

  // Front strike-zone target decal wrapped smoothly onto the punching bag
  const matTargetDecal = makeCanvasDecal('mat_bag_target_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#1F232A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 56, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1F232A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1F232A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO HEAVY 50KG', cx, 36, w - 32);
    ctx2d.fillText('STRIKE ZONE', cx, h - 16, w - 32);
  }, { width: 256, height: 256, roughness: 0.62, metalness: 0.04 });
  mountSurfaceDecal('bag_front_target_decal', bandMesh, matTargetDecal, [0.22 * S, 0.22 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: bagSwingOffset
  });

  // ---- Sockets & Analytical Colliders ----
  addSocket('bag_impact_zone', bagSwingOffset, [0, bagBotY + L.bagH * 0.52, L.rBag * 1.05], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY, L.bagZ - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.mastW * 0.5 + 0.08 * S, Math.min(L.topY - 0.72 * S, 1.24 * S), L.mastZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([rearCrossBeam, mastMesh, boomMesh], {
    name: 'col_stand_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([bagMesh], {
    name: 'col_punching_bag',
    type: 'capsule',
    parentNode: bagSwingOffset,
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