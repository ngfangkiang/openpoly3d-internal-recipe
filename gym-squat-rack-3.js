// Asset: gym_squat_rack | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Commercial 4-post Olympic squat rack with lifting platform, knurled barbell, bumper plates, J-hooks & pull-up rig.

export const meta = {
  id: 'gym_squat_rack',
  name: 'Gym Squat Rack',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'fitness_station', 'interactive_mechanism', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'squat_rack', 'power_rack', 'barbell', 'weights', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of oak lifting platform inside squat cage for character or workout bench placement',
    slot_1: 'Left knurled grip zone on Olympic barbell shaft',
    slot_2: 'Right knurled grip zone on Olympic barbell shaft',
    top_stack: 'Top rear crossbeam mount for gym timer clock, signage, or accessory props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'iron_crimson',
      options: ['iron_crimson', 'matte_cobalt', 'titanium_volt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.90,
      max: 2.35,
      step: 0.05
    },
    platePairs: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 3,
      step: 1
    },
    hasPullupRig: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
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
      label: 'Pro Crimson Power Rack',
      values: { colorway: 'iron_crimson', accentColor: '', rackHeight: 2.15, platePairs: 2, hasPullupRig: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Unloaded Frame',
      values: { colorway: 'matte_cobalt', accentColor: '', rackHeight: 1.90, platePairs: 0, hasPullupRig: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Max-Load Competition Rig',
      values: { colorway: 'titanium_volt', accentColor: '', rackHeight: 2.35, platePairs: 3, hasPullupRig: true, openAmount: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'After-Hours Neon Gym',
      values: { colorway: 'iron_crimson', accentColor: '#00E5FF', rackHeight: 2.20, platePairs: 2, hasPullupRig: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open-Top Cobalt Rack',
      values: { colorway: 'matte_cobalt', accentColor: '#FF9E2C', rackHeight: 2.05, platePairs: 1, hasPullupRig: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'gym_adjustable_bench',
    'gym_dumbbell_rack',
    'gym_kettlebell_set',
    'gym_treadmill_pro'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['iron_crimson', 'matte_cobalt', 'titanium_volt'], 'iron_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackHeight = clamp(options.rackHeight, 1.90, 2.35, 2.15);
  const platePairs = clampInt(options.platePairs, 0, 3, 2);
  const hasPullupRig = options.hasPullupRig !== undefined ? Boolean(options.hasPullupRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({ colorway, accentColor, rackHeight, platePairs, hasPullupRig, openAmount, nightMode });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    iron_crimson:  { frame: '#2B303A', accent: '#C93B4B', chrome: '#B8C4D0', rubber: '#262A30', oak: '#A6784B', glow: '#FF4B5C' },
    matte_cobalt:  { frame: '#2E3644', accent: '#2F6FD6', chrome: '#C2CDD8', rubber: '#24282E', oak: '#9E7044', glow: '#00E5FF' },
    titanium_volt: { frame: '#48505C', accent: '#D4A24C', chrome: '#C6D0DA', rubber: '#23272D', oak: '#8E623A', glow: '#B8FF2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.iron_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    platW: 1.56, platD: 1.48, platH: 0.028,
    oakW: 0.88, oakD: 1.24, oakH: 0.008,
    postX: 0.56, postW: 0.082,
    frontZ: 0.42, rearZ: -0.44,
    runnerL: 1.24, runnerH: 0.068,
    rackH: rackHeight,
    jHookY: Math.min(1.36, rackHeight * 0.65),
    spotterY: 0.78,
    barRestY: Math.min(1.36, rackHeight * 0.65) + 0.046,
    barZ: 0.42 + 0.082 * 0.5 + 0.056,
    barLiftStroke: 0.34,
    barInnerHalf: 0.66,
    barSleeveLen: 0.36,
    rBar: 0.016,
    rSleeve: 0.026,
    rPeg: 0.024,
    rPullup: 0.018,
    smooth: roleProfile.smoothness || 2.55,
    platePairs,
    hasPullupRig
  });

  const matFrame = makeMat('mat_rack_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.34, hdrMetalness: 0.58,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matAccent = makeMat('mat_rack_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.36, metalness: 0.38, hdrMetalness: 0.62,
    weathering: roleProfile.weatheringPreset
  });
  const matChrome = makeMat('mat_rack_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rack_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matOak = makeMat('mat_rack_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matPlateRed = makeMat('mat_plate_25kg', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matPlateBlue = makeMat('mat_plate_20kg', 'cloth_accent', {
    color: '#2F6FD6', roughness: 0.76, metalness: 0.02, microKind: 'rubber'
  });
  const matPlateGold = makeMat('mat_plate_10kg', 'cloth_accent', {
    color: '#D4A24C', roughness: 0.74, metalness: 0.04, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_rack_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.iron_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_frame) matByName.mat_rack_frame.color.set(p.frame);
    if (matByName.mat_rack_accent) matByName.mat_rack_accent.color.set(p.accent);
    if (matByName.mat_rack_chrome) matByName.mat_rack_chrome.color.set(p.chrome);
    if (matByName.mat_rack_rubber) matByName.mat_rack_rubber.color.set(p.rubber);
    if (matByName.mat_rack_oak) matByName.mat_rack_oak.color.set(p.oak);
    if (matByName.mat_rack_led) {
      matByName.mat_rack_led.color.set(g);
      setDayEmissive(matByName.mat_rack_led, g, 0.18);
      setNightEmissive(matByName.mat_rack_led, g, 1.45);
    }
  });

  // 1. Lifting Platform (Rubber Base + Stepped Oak Inlay)
  const platMesh = markNamedPart(makeMesh('rack_rubber_platform',
    makeRoundedBox(L.platW, L.platH, L.platD, 0.012, 2, L.smooth), matRubber));
  platMesh.position.set(0, L.platH * 0.5, 0);
  animGroup.add(platMesh);

  const oakInlay = markNamedPart(makeMesh('rack_oak_inlay',
    makeRoundedBox(L.oakW, L.oakH, L.oakD, 0.004, 1, 2.6), matOak));
  oakInlay.position.set(0, L.platH + L.oakH * 0.5, 0.02);
  animGroup.add(oakInlay);

  // 2. Floor Runners, Rubber Foot Caps & 4 Uprights
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.010, L.runnerH, L.runnerL, 0.010, 2, L.smooth));
  const footCapGeo = makeRoundedBox(L.postW + 0.024, L.runnerH + 0.010, 0.056, 0.010, 1, 2.4);
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.rackH - L.platH, L.postW, 0.011, 2, L.smooth));
  const postCapGeo = makeRoundedBox(L.postW + 0.012, 0.022, L.postW + 0.012, 0.006, 1, 2.5);
  const boltGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.016, 6);
  const holeDotGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.008, 6);

  const runnerY = L.platH + L.runnerH * 0.5 - 0.004;
  const postCenterY = L.platH + (L.rackH - L.platH) * 0.5;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const runner = markNamedPart(makeMesh(`rack_runner_${side}`, runnerGeo, matFrame));
    runner.position.set(px, runnerY, -0.01);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const cap = makeMesh(`rack_foot_cap_${side}_${endTag}`, footCapGeo, matRubber);
      cap.position.set(px, runnerY, -0.01 + sz * (L.runnerL * 0.5 - 0.012));
      animGroup.add(cap);

      const pz = sz > 0 ? L.frontZ : L.rearZ;
      const post = markNamedPart(makeMesh(`rack_upright_${side}_${endTag}`, postGeo, matFrame));
      post.position.set(px, postCenterY, pz);
      animGroup.add(post);

      const topCap = makeMesh(`rack_post_cap_${side}_${endTag}`, postCapGeo, matRubber);
      topCap.position.set(px, L.rackH + 0.006, pz);
      animGroup.add(topCap);

      // Hole-indexing markers along front uprights
      if (sz > 0) {
        for (let hi = 0; hi < 7; hi++) {
          const hy = 0.42 + hi * 0.20;
          if (hy < L.rackH - 0.22) {
            const dot = makeMesh(`rack_hole_${side}_${hi}`, holeDotGeo, matChrome, false);
            dot.rotation.x = Math.PI * 0.5;
            dot.position.set(px, hy, pz + L.postW * 0.5 + 0.002);
            animGroup.add(dot);
          }
        }
      }
    }

    // Upper Side Tie-Beam & Safety Spotter Arm
    const topSideBeam = markNamedPart(makeMesh(`rack_top_tie_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(L.postW - 0.012, 0.072, Math.abs(L.frontZ - L.rearZ) + 0.02, 0.008, 2, L.smooth)),
      matFrame));
    topSideBeam.position.set(px, L.rackH - 0.062, (L.frontZ + L.rearZ) * 0.5);
    animGroup.add(topSideBeam);

    const spotterBar = markNamedPart(makeMesh(`rack_spotter_arm_${side}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.056, Math.abs(L.frontZ - L.rearZ) - L.postW + 0.04, 0.008, 2, L.smooth)),
      matAccent));
    spotterBar.position.set(px, L.spotterY, (L.frontZ + L.rearZ) * 0.5);
    animGroup.add(spotterBar);

    const spotterPad = makeMesh(`rack_spotter_pad_${side}`,
      makeRoundedBox(0.058, 0.014, Math.abs(L.frontZ - L.rearZ) - L.postW - 0.04, 0.004, 1, 2.4), matRubber);
    spotterPad.position.set(px, L.spotterY + 0.032, (L.frontZ + L.rearZ) * 0.5);
    animGroup.add(spotterPad);
  }
  runnerGeo.dispose(); footCapGeo.dispose(); postGeo.dispose(); postCapGeo.dispose(); holeDotGeo.dispose();

  // 3. Bolted Gusset Plates (Front/Rear & Top/Bottom Corners)
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.18, 0], [0.18, 0.045], [0.045, 0.18], [0, 0.18]],
    0.018, 0.004, { axis: 'x', cornerRadius: 0.008, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const gBotF = makeMesh(`rack_gusset_bot_f_${side}`, gussetGeo, matAccent);
    gBotF.position.set(px, runnerY + L.runnerH * 0.5 - 0.008, L.frontZ - L.postW * 0.5 + 0.006);
    gBotF.rotation.y = Math.PI;
    animGroup.add(gBotF);

    const gBotB = makeMesh(`rack_gusset_bot_b_${side}`, gussetGeo, matAccent);
    gBotB.position.set(px, runnerY + L.runnerH * 0.5 - 0.008, L.rearZ + L.postW * 0.5 - 0.006);
    animGroup.add(gBotB);

    const gTopF = makeMesh(`rack_gusset_top_f_${side}`, gussetGeo, matAccent);
    gTopF.position.set(px, L.rackH - 0.092, L.frontZ - L.postW * 0.5 + 0.006);
    gTopF.rotation.set(Math.PI, Math.PI, 0);
    animGroup.add(gTopF);

    const gTopB = makeMesh(`rack_gusset_top_b_${side}`, gussetGeo, matAccent);
    gTopB.position.set(px, L.rackH - 0.092, L.rearZ + L.postW * 0.5 - 0.006);
    gTopB.rotation.x = Math.PI;
    animGroup.add(gTopB);

    for (const [bi, by, bz] of [[1, runnerY + 0.055, L.frontZ - 0.095], [2, runnerY + 0.055, L.rearZ + 0.095], [3, L.rackH - 0.062, L.frontZ - 0.095], [4, L.rackH - 0.062, L.rearZ + 0.095]]) {
      const bolt = makeMesh(`rack_bolt_${side}_${bi}`, boltGeo, matChrome, false);
      bolt.rotation.z = Math.PI * 0.5;
      bolt.position.set(px + sx * (L.postW * 0.5 + 0.006), by, bz);
      animGroup.add(bolt);
    }
  }
  gussetGeo.dispose();

  // 4. Rear Crossbeams, Service Panel, LED Accent Strip & Spare Bar Holder (Back 3/4 Polish)
  const rearSpanW = L.postX * 2 - L.postW + 0.02;
  const rearBotBeam = markNamedPart(makeMesh('rack_rear_bot_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(rearSpanW, L.runnerH, L.postW - 0.010, 0.008, 2, L.smooth)), matFrame));
  rearBotBeam.position.set(0, runnerY, L.rearZ);
  animGroup.add(rearBotBeam);

  const rearMidBeam = markNamedPart(makeMesh('rack_rear_mid_beam',
    makeRecessedPanel(rearSpanW, 0.14, 0.054, 0.022, 0.018, 0.006, { upAxis: '-z' }), matFrame));
  rearMidBeam.position.set(0, 0.56, L.rearZ);
  animGroup.add(rearMidBeam);

  const rearTopBeam = markNamedPart(makeMesh('rack_rear_top_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(rearSpanW + 0.04, 0.084, L.postW - 0.006, 0.010, 2, L.smooth)), matFrame));
  rearTopBeam.position.set(0, L.rackH - 0.062, L.rearZ);
  animGroup.add(rearTopBeam);

  const ledHousing = makeMesh('rack_led_housing',
    makeRoundedBox(rearSpanW * 0.72, 0.024, 0.032, 0.005, 1, 2.5), matFrame);
  ledHousing.position.set(0, L.rackH - 0.112, L.rearZ + 0.010);
  animGroup.add(ledHousing);

  const ledStrip = markNamedPart(makeMesh('rack_led_strip',
    makeRoundedBox(rearSpanW * 0.66, 0.012, 0.022, 0.004, 1, 2.4), matGlow, false));
  ledStrip.position.set(0, L.rackH - 0.122, L.rearZ + 0.014);
  animGroup.add(ledStrip);

  // Asymmetric rear-right vertical barbell storage sleeve + chalk tray on rear-left
  const sleeveGeo = makeLatheProfile([[0, 0], [0.042, 0], [0.042, 0.018], [0.034, 0.022], [0.034, 0.24], [0, 0.24]], 12);
  const spareSleeve = markNamedPart(makeMesh('rack_rear_bar_holder', sleeveGeo, matAccent));
  spareSleeve.position.set(-L.postX + 0.12, L.platH + 0.004, L.rearZ - 0.062);
  animGroup.add(spareSleeve);
  sleeveGeo.dispose();

  const chalkTray = markNamedPart(makeMesh('rack_chalk_bowl',
    makeRecessedPanel(0.18, 0.09, 0.16, 0.016, 0.062, 0.008, { upAxis: '+y' }), matAccent));
  chalkTray.position.set(L.postX - 0.14, 0.65, L.rearZ - 0.095);
  animGroup.add(chalkTray);
  makeStrutBetween('rack_chalk_bracket', [L.postX - 0.14, 0.56, L.rearZ], [L.postX - 0.14, 0.62, L.rearZ - 0.095], 0.014, matFrame, { parent: animGroup });

  // 5. Sculpted J-Hooks & Articulated Quick-Lock Lever
  const jHookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.015, 0.12], [0.022, 0.12], [0.022, -0.02], [0.088, -0.02], [0.088, 0.042], [0.066, 0.042], [0.066, 0.008], [0.008, 0.008], [-0.015, 0.03]],
    0.072, 0.006, { axis: 'x', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const jPadGeo = makeRoundedBox(0.076, 0.014, 0.064, 0.004, 1, 2.4);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;
    const jHook = markNamedPart(makeMesh(`rack_jhook_${side}`, jHookGeo, matAccent));
    jHook.position.set(px, L.jHookY, L.frontZ + L.postW * 0.5 - 0.008);
    animGroup.add(jHook);

    const jPad = makeMesh(`rack_jhook_pad_${side}`, jPadGeo, matRubber);
    jPad.position.set(px, L.jHookY + 0.014, L.frontZ + L.postW * 0.5 + 0.040);
    animGroup.add(jPad);

    const pin = makeMesh(`rack_jhook_pin_${side}`, boltGeo, matChrome, false);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(px + sx * (L.postW * 0.5 + 0.012), L.jHookY + 0.065, L.frontZ);
    animGroup.add(pin);
  }
  jHookGeo.dispose(); jPadGeo.dispose();

  // Articulated J-hook safety lock lever on right front upright
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup,
    [-L.postX - L.postW * 0.5 - 0.012, L.jHookY + 0.025, L.frontZ + 0.018], {
      role: 'lock_lever', kind: 'rigid_pivot', order: 'XYZ',
      axes: ['x'], limitsDeg: { x: [0, 45] }, defaultOpenRatio: openAmount
    }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 0.65, 0, 0] });
  const leverArm = makeMesh('rack_lock_lever_arm',
    bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.11, 0.024, 0.005, 1, 2.5)), matChrome);
  leverArm.position.set(-0.012, -0.045, 0);
  const leverKnob = makeMesh('rack_lock_lever_knob', new THREE.SphereGeometry(0.020, 10, 8), matAccent);
  leverKnob.position.set(-0.012, -0.102, 0);
  leverOff.add(leverArm, leverKnob);

  // 6. Optional Top Pull-Up Crown & Front Branded Nameplate Decal
  if (L.hasPullupRig) {
    const headerPlate = markNamedPart(makeMesh('rack_front_header',
      bakeConvexEdgeHighlight(makeRoundedBox(rearSpanW + 0.04, 0.15, 0.036, 0.008, 2, L.smooth)), matAccent));
    headerPlate.position.set(0, L.rackH - 0.075, L.frontZ + 0.004);
    animGroup.add(headerPlate);

    const matHeaderDecal = makeCanvasDecal('mat_rack_header_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E222A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F2F5FA';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('APEX POWER RACK', w * 0.5, h * 0.42, w - 48);
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('MAX LOAD 500 KG', w * 0.5, h * 0.76, w - 64);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.18 });
    mountSurfaceDecal('rack_header_signage', headerPlate, matHeaderDecal, [0.58, 0.11], {
      face: '+z', surfaceOffset: 0.0045, parent: animGroup
    });

    const pullupBar = markNamedPart(makeMesh('rack_pullup_bar',
      makeTaperedTube([
        [-L.postX + 0.02, L.rackH - 0.055, L.frontZ + 0.01],
        [-L.postX + 0.06, L.rackH - 0.015, L.frontZ + 0.18],
        [0, L.rackH + 0.015, L.frontZ + 0.21],
        [L.postX - 0.06, L.rackH - 0.015, L.frontZ + 0.18],
        [L.postX - 0.02, L.rackH - 0.055, L.frontZ + 0.01]
      ], L.rPullup, 20, 10), matChrome));
    animGroup.add(pullupBar);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const grip = makeMesh(`rack_pullup_grip_${side}`,
        makeTaperedTube([
          [sx * 0.20, L.rackH + 0.006, L.frontZ + 0.204],
          [sx * 0.42, L.rackH - 0.008, L.frontZ + 0.188]
        ], L.rPullup + 0.005, 8, 10), matRubber);
      animGroup.add(grip);

      makeStrutBetween(`rack_neutral_grip_${side}`,
        [sx * 0.24, L.rackH - 0.055, L.frontZ + 0.015],
        [sx * 0.24, L.rackH + 0.006, L.frontZ + 0.202],
        0.015, matRubber, { parent: animGroup });
    }
  } else {
    const frontTie = markNamedPart(makeMesh('rack_front_tie_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(rearSpanW + 0.02, 0.068, L.postW - 0.014, 0.008, 2, L.smooth)), matFrame));
    frontTie.position.set(0, L.rackH - 0.062, L.frontZ);
    animGroup.add(frontTie);
  }

  // 7. Bumper Plate Geometry Builder (Watertight Lathe Profile along Y, rotated to X)
  const makePlateGeo = (rOuter, thick) => {
    const hT = thick * 0.5;
    const rWeb = rOuter * 0.72;
    const rHub = 0.042;
    return makeLatheProfile([
      [0, -hT],
      [rHub, -hT],
      [rHub + 0.010, -hT * 0.66],
      [rWeb, -hT * 0.66],
      [rWeb + 0.014, -hT],
      [rOuter - 0.012, -hT],
      [rOuter, -hT * 0.65],
      [rOuter, hT * 0.65],
      [rOuter - 0.012, hT],
      [rWeb + 0.014, hT],
      [rWeb, hT * 0.66],
      [rHub + 0.010, hT * 0.66],
      [rHub, hT],
      [0, hT]
    ], 16);
  };

  const plateSpecs = [
    { key: '25kg', rOuter: 0.225, thick: 0.050, mat: matPlateRed },
    { key: '20kg', rOuter: 0.205, thick: 0.044, mat: matPlateBlue },
    { key: '10kg', rOuter: 0.175, thick: 0.036, mat: matPlateGold }
  ];
  const plateGeos = plateSpecs.map((sp) => makePlateGeo(sp.rOuter, sp.thick));

  // 8. Rear Weight Storage Horns & Stored Plates
  const hornGeo = makeLatheProfile([[0, 0], [0.038, 0], [0.038, 0.018], [L.rPeg, 0.022], [L.rPeg, 0.24], [0, 0.24]], 10);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const baseX = sx * (L.postX + L.postW * 0.5 - 0.008);
    for (const [hi, hy] of [[1, 0.42], [2, 0.92]]) {
      const horn = markNamedPart(makeMesh(`rack_weight_horn_${side}_${hi}`, hornGeo, matChrome));
      horn.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      horn.position.set(baseX, hy, L.rearZ);
      animGroup.add(horn);

      if (L.platePairs > 0 && hi === 1) {
        const storedIdx = Math.min(2, L.platePairs - 1);
        const sp = plateSpecs[storedIdx];
        const stored = makeMesh(`rack_stored_plate_${side}_${hi}`, plateGeos[storedIdx], sp.mat);
        stored.rotation.z = Math.PI * 0.5;
        stored.position.set(baseX + sx * (0.042 + sp.thick * 0.5), hy, L.rearZ);
        animGroup.add(stored);
      }
    }
  }
  hornGeo.dispose();

  // 9. Articulated Olympic Barbell (`barbell_lift_pivot` prismatic_slide along +Y)
  const barbellPivot = markNamedPart(mountPivotAtLocal('barbell_lift_pivot', animGroup, [0, L.barRestY, L.barZ], {
    role: 'barbell_lift', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [0, L.barLiftStroke] }, defaultOpenRatio: openAmount
  }));
  const barbellOff = makeOffsetGroup(barbellPivot, 'barbell_lift_offset', { pos: [0, openAmount * L.barLiftStroke, 0] });

  const shaftGeo = makeLatheProfile([
    [0, -L.barInnerHalf], [L.rBar, -L.barInnerHalf], [L.rBar, L.barInnerHalf], [0, L.barInnerHalf]
  ], 10);
  const shaftMesh = markNamedPart(makeMesh('barbell_shaft', shaftGeo, matChrome));
  shaftMesh.rotation.z = Math.PI * 0.5;
  barbellOff.add(shaftMesh);
  shaftGeo.dispose();

  const knurlGeo = makeLatheProfile([
    [0, -0.14], [L.rBar + 0.0025, -0.14], [L.rBar + 0.0025, 0.14], [0, 0.14]
  ], 10);
  const sleeveFullGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.036, 0.026], [L.rSleeve, 0.030], [L.rSleeve, L.barSleeveLen], [0, L.barSleeveLen]
  ], 12);
  const clampGeo = makeLatheProfile([
    [0, -0.018], [0.038, -0.018], [0.038, 0.018], [0, 0.018]
  ], 10);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const knurl = makeMesh(`barbell_knurl_${side}`, knurlGeo, matRubber);
    knurl.rotation.z = Math.PI * 0.5;
    knurl.position.set(sx * 0.36, 0, 0);
    barbellOff.add(knurl);

    const sleeve = markNamedPart(makeMesh(`barbell_sleeve_${side}`, sleeveFullGeo, matChrome));
    sleeve.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    sleeve.position.set(sx * (L.barInnerHalf - 0.006), 0, 0);
    barbellOff.add(sleeve);

    let cursorX = L.barInnerHalf + 0.034;
    for (let pi = 0; pi < L.platePairs; pi++) {
      const sp = plateSpecs[pi];
      const plate = markNamedPart(makeMesh(`barbell_plate_${side}_${sp.key}`, plateGeos[pi], sp.mat));
      plate.rotation.z = Math.PI * 0.5;
      plate.position.set(sx * (cursorX + sp.thick * 0.5), 0, 0);
      barbellOff.add(plate);
      cursorX += sp.thick + 0.006;
    }

    if (L.platePairs > 0) {
      const collar = makeMesh(`barbell_clamp_${side}`, clampGeo, matAccent);
      collar.rotation.z = Math.PI * 0.5;
      collar.position.set(sx * (cursorX + 0.020), 0, 0);
      barbellOff.add(collar);
    }
  }
  knurlGeo.dispose(); sleeveFullGeo.dispose(); clampGeo.dispose(); boltGeo.dispose();
  plateGeos.forEach((g) => g.dispose());

  // 10. Sockets & Walk-In Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.platH + L.oakH, 0.02], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', barbellOff, [0.36, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', barbellOff, [-0.36, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rackH, L.rearZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_rack_platform', type: 'box', parentNode: animGroup,
    center: [0, L.platH * 0.5, 0], halfExtents: [L.platW * 0.5, L.platH * 0.5 + 0.004, L.platD * 0.5], layer: 'prop'
  });
  addCollider({
    name: 'col_rack_side_l', type: 'box', parentNode: animGroup,
    center: [L.postX, L.rackH * 0.5, -0.01], halfExtents: [0.06, L.rackH * 0.5, L.runnerL * 0.5], layer: 'prop'
  });
  addCollider({
    name: 'col_rack_side_r', type: 'box', parentNode: animGroup,
    center: [-L.postX, L.rackH * 0.5, -0.01], halfExtents: [0.06, L.rackH * 0.5, L.runnerL * 0.5], layer: 'prop'
  });
  addCollider({
    name: 'col_rack_rear_frame', type: 'box', parentNode: animGroup,
    center: [0, L.rackH * 0.5, L.rearZ], halfExtents: [L.postX, L.rackH * 0.5, 0.06], layer: 'prop'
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