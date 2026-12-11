// Asset: pendulum_wrecking_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Heavy-duty portal gantry with articulated swinging wrecking ball, forged chain, and side brake lever.
// Rig: hinge_mechanism (pendulum_pivot Z-swing + lever_pivot X-throw) | Align: bottom-only | Forward: +Z.

export const meta = {
  id: 'pendulum_wrecking_ball',
  name: 'Pendulum Wrecking Ball',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.25,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'swinging_hazard', 'kinetic_obstacle', 'customizable_colorway'],
  sceneTags: ['obstacle', 'pendulum', 'wrecking_ball', 'minigame', 'trap', 'hazard', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead gantry crossbeam for mounting banners, cameras, or extra beacons',
    interior_socket: 'Center floor hazard zone beneath the pendulum sweep for floor pads or status VFX',
    slot_1: 'Right-side equatorial impact point on the wrecking ball for hit sparks or trail VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'arcade_coral', 'iron_forge']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gantryHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.20,
      min: 2.60,
      max: 4.00,
      step: 0.20
    },
    hasSpikesAndBumper: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 18,
      min: -45,
      max: 45,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Yellow Gantry',
      values: { colorway: 'hazard_yellow', accentColor: '', gantryHeight: 3.20, hasSpikesAndBumper: true, swingAngle: 18, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Pendulum',
      values: { colorway: 'arcade_coral', accentColor: '', gantryHeight: 2.60, hasSpikesAndBumper: false, swingAngle: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Iron Demolition',
      values: { colorway: 'iron_forge', accentColor: '', gantryHeight: 4.00, hasSpikesAndBumper: true, swingAngle: 35, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Arcade Night Run',
      values: { colorway: 'arcade_coral', accentColor: '#00E5FF', gantryHeight: 3.40, hasSpikesAndBumper: true, swingAngle: -30, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Clean Swinger',
      values: { colorway: 'hazard_yellow', accentColor: '#FF3B6B', gantryHeight: 3.00, hasSpikesAndBumper: false, swingAngle: 25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spinning_sweeper_bar',
    'spring_bounce_pad',
    'tilting_seesaw_plank',
    'rotating_hammer_gate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'arcade_coral', 'iron_forge'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gantryHeight = clamp(options.gantryHeight, 2.60, 4.00, 3.20);
  const hasSpikesAndBumper = options.hasSpikesAndBumper !== undefined ? Boolean(options.hasSpikesAndBumper) : true;
  const swingAngle = clamp(options.swingAngle, -45, 45, 18);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gantryHeight, hasSpikesAndBumper, swingAngle, nightMode, scale: scaleVal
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
    hazard_yellow: { paint: '#F2B830', steel: '#3A424E', ball: '#363D47', hardware: '#D4A24C', rubber: '#262A31', bumper: '#E0483E', glow: '#FF9E2C' },
    arcade_coral:  { paint: '#2F6FD6', steel: '#465266', ball: '#E84A5F', hardware: '#D9E2EC', rubber: '#2B303A', bumper: '#FFD166', glow: '#00E5FF' },
    iron_forge:    { paint: '#6E7785', steel: '#2E343E', ball: '#2A2F38', hardware: '#C49A45', rubber: '#1F2329', bumper: '#D9534F', glow: '#FF5E3A' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const gantryH = gantryHeight * S;
  const plinthH = 0.18 * S;
  const plinthW = 0.56 * S;
  const plinthD = 1.38 * S;
  const footHalfD = plinthD * 0.38;
  const beamH = 0.30 * S;
  const beamD = 0.36 * S;
  const beamY = gantryH - beamH * 0.5;
  const beamTopY = gantryH;
  const axleY = beamY - beamH * 0.5 - 0.11 * S;
  const rBall = 0.44 * S;
  const spikeLen = hasSpikesAndBumper ? 0.085 * S : 0.0;
  const rBallOuter = rBall + spikeLen;
  const floorClear = 0.34 * S;
  const pendulumLen = Math.max(1.15 * S, axleY - (floorClear + rBallOuter));
  const maxSwingRad = (45 * Math.PI) / 180;
  const spanHalfW = Math.max(1.55 * S, pendulumLen * Math.sin(maxSwingRad) + rBallOuter + 0.24 * S);
  const beamW = spanHalfW * 2 + 0.48 * S;
  const padH = 0.032 * S;
  const rAxle = 0.075 * S;
  const rLink = 0.068 * S;
  const rLinkTube = 0.022 * S;
  const rBeacon = 0.078 * S;
  const rBolt = 0.024 * S;
  const rLeverKnob = 0.044 * S;
  const swingRad = (swingAngle * Math.PI) / 180;
  const ctrlX = -spanHalfW + 0.16 * S;
  const ctrlY = plinthH + 1.02 * S;
  const ctrlZ = footHalfD * 0.56;

  const L = strictLayout({
    S, gantryH, plinthH, plinthW, plinthD, footHalfD,
    beamH, beamD, beamY, beamTopY, axleY,
    rBall, spikeLen, rBallOuter, floorClear, pendulumLen,
    spanHalfW, beamW, padH, rAxle, rLink, rLinkTube,
    rBeacon, rBolt, rLeverKnob, swingRad,
    ctrlX, ctrlY, ctrlZ
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matPaint = makeMat('mat_gantry_paint', 'primary_surface', {
    color: pal.paint, roughness: 0.44, metalness: 0.06, weathering: 'subtle', microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_steel_frame', 'secondary_trim', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matHardware = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBall = makeMat('mat_ball_iron', 'metal_hardware', {
    color: pal.ball, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_pad', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matBumper = makeMat('mat_bumper_accent', 'cloth_accent', {
    color: pal.bumper, roughness: 0.46, metalness: 0.04
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#DDF4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gantry_paint) matByName.mat_gantry_paint.color.set(p.paint);
    if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.hardware);
    if (matByName.mat_ball_iron) matByName.mat_ball_iron.color.set(p.ball);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_bumper_accent) matByName.mat_bumper_accent.color.set(p.bumper);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_core, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_core, gHex, 1.45);
    }
  });

  // 1. Twin Plinths, Rubber Pads, Anchor Bolts & A-Frame Towers
  const rubberSoleH = 0.036 * S;
  const rubberSoleGeo = makeRoundedBox(L.plinthW + 0.04 * S, rubberSoleH, L.plinthD + 0.04 * S, 0.014 * S, { segments: 2, smoothness: smooth });
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH - rubberSoleH, L.plinthD, 0.024 * S, { segments: 2, smoothness: smooth, taper: 0.90 }));
  const boltGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.034 * S, 6)));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.24 * S, 0.018 * S, { segments: 2, smoothness: smooth, taper: 0.88 }));
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.26 * S, 0], [0.26 * S, 0], [0.14 * S, 0.30 * S], [-0.14 * S, 0.30 * S]],
    0.16 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.spanHalfW;

    const sole = makeMesh(`gantry_sole_${tag}`, rubberSoleGeo, matRubber);
    sole.position.set(px, rubberSoleH * 0.5, 0);
    animGroup.add(sole);

    const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matSteel));
    plinth.position.set(px, rubberSoleH + (L.plinthH - rubberSoleH) * 0.5, 0);
    animGroup.add(plinth);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`plinth_bolt_${tag}_${bx > 0 ? 'o' : 'i'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
        bolt.position.set(px + bx * (L.plinthW * 0.36), L.plinthH + 0.012 * S, bz * (L.plinthD * 0.42));
        animGroup.add(bolt);
      }
    }

    const topJoinY = L.beamY - L.beamH * 0.22;
    const midY = L.plinthH + (topJoinY - L.plinthH) * 0.48;
    const midZ = L.footHalfD * 0.56;

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`tower_shoe_${tag}_${zTag}`, shoeGeo, matPaint);
      shoe.position.set(px, L.plinthH + 0.06 * S, sz * L.footHalfD);
      animGroup.add(shoe);

      makeStrutBetween(
        `tower_leg_${tag}_${zTag}`,
        [px, L.plinthH + 0.08 * S, sz * L.footHalfD],
        [px, topJoinY, sz * 0.08 * S],
        [0.082 * S, 0.072 * S],
        matPaint,
        { embed: 0.04 * S, radialSeg: 10, parent: animGroup }
      );
    }

    makeStrutBetween(
      `tower_brace_${tag}`,
      [px, midY, -midZ],
      [px, midY, midZ],
      [0.048 * S, 0.048 * S],
      matSteel,
      { embed: 0.05 * S, radialSeg: 8, parent: animGroup }
    );

    const gusset = makeMesh(`tower_gusset_${tag}`, gussetGeo, matSteel);
    gusset.position.set(px, L.beamY - L.beamH * 0.5 - 0.16 * S, 0);
    animGroup.add(gusset);
  }
  rubberSoleGeo.dispose(); plinthGeo.dispose(); boltGeo.dispose(); shoeGeo.dispose(); gussetGeo.dispose();

  // 2. Floor Hazard Conduit & Center Target Pad (grounds both towers cleanly)
  const conduitY = 0.022 * S;
  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `floor_conduit_${sz > 0 ? 'f' : 'b'}`,
      [-L.spanHalfW + L.plinthW * 0.42, conduitY, sz * (L.plinthD * 0.36)],
      [L.spanHalfW - L.plinthW * 0.42, conduitY, sz * (L.plinthD * 0.36)],
      [0.022 * S, 0.022 * S],
      matRubber,
      { embed: 0.06 * S, radialSeg: 8, parent: animGroup }
    );
  }

  const centerPadGeo = makeLatheProfile([
    [0, 0], [0.58 * S, 0], [0.60 * S, L.padH * 0.45], [0.54 * S, L.padH], [0, L.padH]
  ], 24);
  const centerPad = markNamedPart(makeMesh('hazard_floor_pad', centerPadGeo, matRubber));
  centerPad.position.set(0, 0, 0);
  animGroup.add(centerPad);
  centerPadGeo.dispose();

  const padRingGeo = makeLatheProfile([
    [0, 0], [0.46 * S, 0], [0.46 * S, 0.012 * S], [0.38 * S, 0.012 * S], [0.38 * S, 0], [0, 0]
  ], 24);
  const padRing = makeMesh('hazard_pad_ring', padRingGeo, matPaint);
  padRing.position.set(0, L.padH - 0.002 * S, 0);
  animGroup.add(padRing);
  padRingGeo.dispose();

  if (hasSpikesAndBumper) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, L.plinthD * 0.78, 0.024 * S, { segments: 2, smoothness: smooth }));
    for (const sx of [-1, 1]) {
      const rail = markNamedPart(makeMesh(`floor_bumper_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matBumper));
      rail.position.set(sx * (L.spanHalfW - L.plinthW * 0.5 - 0.075 * S), 0.09 * S, 0);
      animGroup.add(rail);
    }
    railGeo.dispose();
  }

  // 3. Overhead Crossbeam, Flanges, Central Gearbox & Twin Warning Beacons
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.026 * S, { segments: 2, smoothness: smooth }));
  const beamMesh = markNamedPart(makeMesh('gantry_crossbeam', beamGeo, matPaint));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.12 * S, 0.036 * S, L.beamD + 0.044 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  for (const [fTag, fy] of [['top', L.beamY + L.beamH * 0.5 - 0.012 * S], ['bot', L.beamY - L.beamH * 0.5 + 0.012 * S]]) {
    const flange = makeMesh(`beam_flange_${fTag}`, flangeGeo, matSteel);
    flange.position.set(0, fy, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const gearboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, L.beamH + 0.14 * S, L.beamD + 0.12 * S, 0.032 * S, { segments: 2, smoothness: smooth }));
  const gearboxMesh = markNamedPart(makeMesh('gantry_gearbox', gearboxGeo, matSteel));
  gearboxMesh.position.set(0, L.beamY + 0.02 * S, 0);
  animGroup.add(gearboxMesh);
  gearboxGeo.dispose();

  const motorCapGeo = makeLatheProfile([
    [0, -0.04 * S], [0.14 * S, -0.04 * S], [0.14 * S, 0.07 * S], [0.10 * S, 0.11 * S], [0, 0.11 * S]
  ], 16);
  for (const sz of [-1, 1]) {
    const cap = makeMesh(`gearbox_hub_${sz > 0 ? 'f' : 'b'}`, motorCapGeo, matHardware);
    cap.rotation.x = sz * Math.PI * 0.5;
    cap.position.set(0, L.beamY + 0.02 * S, sz * (L.beamD * 0.5 + 0.06 * S));
    animGroup.add(cap);
  }
  motorCapGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.045 * S], [L.rBeacon * 0.92, 0.065 * S], [0, 0.065 * S]
  ], 14);
  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.58, 0.08 * S], [L.rBeacon * 0.36, 0.11 * S], [0, 0.12 * S]
  ], 12);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.92, 0.095 * S], [L.rBeacon * 0.68, 0.145 * S], [0, 0.16 * S]
  ], 16);
  for (const sx of [-1, 1]) {
    const bx = sx * L.spanHalfW * 0.62;
    const bTag = sx > 0 ? 'l' : 'r';
    const bBase = makeMesh(`beacon_base_${bTag}`, beaconBaseGeo, matSteel);
    bBase.position.set(bx, L.beamTopY + 0.008 * S, 0);
    animGroup.add(bBase);

    const bCore = makeMesh(`beacon_core_${bTag}`, beaconCoreGeo, matBeaconCore, false);
    bCore.position.set(bx, L.beamTopY + 0.065 * S, 0);
    animGroup.add(bCore);

    const bDome = makeMesh(`beacon_dome_${bTag}`, beaconDomeGeo, matBeaconGlass, false);
    bDome.position.set(bx, L.beamTopY + 0.062 * S, 0);
    animGroup.add(bDome);
  }
  beaconBaseGeo.dispose(); beaconCoreGeo.dispose(); beaconDomeGeo.dispose();

  // Overhead Beam Hazard Signage Decals (front +Z and back -Z)
  const matHazardDecal = makeCanvasDecal('mat_beam_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#20242B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B830';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 16, h);
      ctx2d.lineTo(x - 38, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(82, 18, w - 164, h - 36);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(86, 22, w - 172, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION // SWING ZONE', w * 0.5, h * 0.52, w - 200);
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.08 });

  for (const [sTag, face, offsetX] of [
    ['f_l', '+z', L.spanHalfW * 0.50], ['f_r', '+z', -L.spanHalfW * 0.50],
    ['b_l', '-z', L.spanHalfW * 0.50], ['b_r', '-z', -L.spanHalfW * 0.50]
  ]) {
    mountSurfaceDecal(`beam_hazard_sign_${sTag}`, beamMesh, matHazardDecal, [0.84 * S, 0.19 * S], {
      face,
      offsetUV: [offsetX, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 4. Side Control Box & Interactive Brake Lever (Asymmetric Hero Accent)
  const ctrlBoxGeo = makeRecessedPanel(0.28 * S, 0.36 * S, 0.18 * S, 0.032 * S, 0.045 * S, 0.014 * S, { upAxis: '+z' });
  const ctrlBox = markNamedPart(makeMesh('control_box', ctrlBoxGeo, matSteel));
  ctrlBox.position.set(L.ctrlX, L.ctrlY, L.ctrlZ);
  animGroup.add(ctrlBox);
  ctrlBoxGeo.dispose();

  makeStrutBetween(
    'control_box_bracket',
    [L.ctrlX, L.ctrlY, L.ctrlZ - 0.04 * S],
    [-L.spanHalfW, L.ctrlY, L.ctrlZ - 0.04 * S],
    [0.032 * S, 0.032 * S],
    matSteel,
    { embed: 0.04 * S, radialSeg: 8, parent: animGroup }
  );

  const ctrlLed = makeMesh('control_status_led', new THREE.SphereGeometry(0.022 * S, 10, 8), matBeaconCore, false);
  ctrlLed.position.set(L.ctrlX - 0.065 * S, L.ctrlY + 0.095 * S, L.ctrlZ + 0.072 * S);
  animGroup.add(ctrlLed);

  const matGaugeDecal = makeCanvasDecal('mat_ctrl_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.44;
    ctx2d.fillStyle = '#1E242B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 0.8, Math.PI * 1.65);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.72, Math.PI * 1.65, Math.PI * 2.2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.15 });

  mountSurfaceDecal('control_gauge_dial', ctrlBox, matGaugeDecal, [0.13 * S, 0.13 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0.032 * S, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.045 * S,
    parent: animGroup
  });

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.ctrlX + 0.14 * S, L.ctrlY, L.ctrlZ], {
    role: 'brake_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: nightMode ? 1.0 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [nightMode ? -0.45 : 0.25, 0, 0] });
  const leverArm = makeStrutBetween('brake_lever_arm', [0, 0, 0], [0.04 * S, 0.22 * S, 0], [0.016 * S, 0.014 * S], matHardware, { embed: 0.015 * S, radialSeg: 8, parent: leverOffset });
  const leverKnob = makeMesh('brake_lever_knob', new THREE.SphereGeometry(L.rLeverKnob, 12, 10), matBumper);
  leverKnob.position.set(0.04 * S, 0.24 * S, 0);
  leverOffset.add(leverKnob);
  if (leverArm) leverArm.castShadow = true;

  // 5. Stationary Pillow-Block Axle Bracket + Zeroed Pendulum Pivot
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.30 * S, 0.18 * S, 0.11 * S, 0.018 * S, { segments: 2, smoothness: smooth }));
  for (const sz of [-1, 1]) {
    const brk = makeMesh(`axle_bracket_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matSteel);
    brk.position.set(0, L.axleY + 0.04 * S, sz * 0.13 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const axlePinGeo = makeLatheProfile([
    [0, -0.21 * S], [L.rAxle * 1.12, -0.21 * S], [L.rAxle * 1.12, -0.17 * S],
    [L.rAxle, -0.17 * S], [L.rAxle, 0.17 * S],
    [L.rAxle * 1.12, 0.17 * S], [L.rAxle * 1.12, 0.21 * S], [0, 0.21 * S]
  ], 16);
  const axlePin = markNamedPart(makeMesh('pendulum_axle_pin', axlePinGeo, matHardware));
  axlePin.rotation.x = Math.PI * 0.5;
  axlePin.position.set(0, L.axleY, 0);
  animGroup.add(axlePin);
  axlePinGeo.dispose();

  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.axleY, 0], {
    role: 'pendulum_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-45, 45] },
    idleMotion: { swayAmpDeg: 36, swayHz: 0.45 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', { rot: [0, 0, L.swingRad] });

  // Rotating Yoke Collar
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.20 * S, 0.14 * S, 0.024 * S, { segments: 2, smoothness: smooth }));
  const yokeMesh = markNamedPart(makeMesh('pendulum_yoke', yokeGeo, matPaint));
  yokeMesh.position.set(0, -0.06 * S, 0);
  pendulumOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Forged Heavy Chain Links bridging Yoke -> Shackle Lug
  const chainTopY = -0.14 * S;
  const chainBotY = -L.pendulumLen + L.rBall + 0.12 * S;
  const chainSpan = Math.max(0.24 * S, chainTopY - chainBotY);
  const linkPitch = 0.095 * S;
  const linkCount = Math.max(4, Math.round(chainSpan / linkPitch));
  const actualStep = chainSpan / linkCount;
  const linkGeo = new THREE.TorusGeometry(L.rLink, L.rLinkTube, 8, 14);
  linkGeo.scale(0.76, 1.18, 1.0);

  for (let i = 0; i <= linkCount; i++) {
    const ly = chainTopY - i * actualStep;
    const link = makeMesh(`pendulum_chain_link_${i + 1}`, linkGeo, matSteel);
    link.position.set(0, ly, 0);
    link.rotation.y = (i % 2 === 0) ? 0 : Math.PI * 0.5;
    pendulumOffset.add(link);
  }
  linkGeo.dispose();

  // Shackle Lug & Clevis Pin at top of Wrecking Ball
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.09 * S, 0], [0.09 * S, 0], [0.072 * S, 0.16 * S], [-0.072 * S, 0.16 * S]],
    0.09 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const lugMesh = markNamedPart(makeMesh('ball_shackle_lug', lugGeo, matHardware));
  lugMesh.position.set(0, -L.pendulumLen + L.rBall - 0.03 * S, 0);
  pendulumOffset.add(lugMesh);
  lugGeo.dispose();

  const clevisPinGeo = makeLatheProfile([
    [0, -0.075 * S], [0.032 * S, -0.075 * S], [0.032 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const clevisPin = makeMesh('ball_clevis_pin', clevisPinGeo, matPaint);
  clevisPin.rotation.x = Math.PI * 0.5;
  clevisPin.position.set(0, -L.pendulumLen + L.rBall + 0.075 * S, 0);
  pendulumOffset.add(clevisPin);
  clevisPinGeo.dispose();

  // Sculpted Hero Wrecking Ball (Watertight Lathe with Equatorial Flange)
  const ballProfile = [];
  const ballRings = 16;
  for (let i = 0; i <= ballRings; i++) {
    const t = i / ballRings;
    const ang = -Math.PI * 0.5 + t * Math.PI;
    let r = Math.cos(ang) * L.rBall;
    const y = Math.sin(ang) * L.rBall;
    if (i === 0 || i === ballRings) {
      r = 0;
    } else if (Math.abs(ang) < 0.18) {
      r += 0.014 * S * Math.cos((ang / 0.18) * Math.PI * 0.5);
    }
    ballProfile.push([Math.max(0, r), y]);
  }
  const ballGeo = makeLatheProfile(ballProfile, 24);
  const ballMesh = markNamedPart(makeMesh('wrecking_ball_core', ballGeo, matBall));
  ballMesh.position.set(0, -L.pendulumLen, 0);
  pendulumOffset.add(ballMesh);
  ballGeo.dispose();

  // Equatorial Heavy Riveted Belly Band & Bottom Boss Cap
  const bellyBandGeo = new THREE.TorusGeometry(L.rBall + 0.010 * S, 0.036 * S, 10, 24);
  const bellyBand = markNamedPart(makeMesh('wrecking_ball_band', bellyBandGeo, matPaint));
  bellyBand.rotation.x = Math.PI * 0.5;
  bellyBand.position.set(0, -L.pendulumLen, 0);
  pendulumOffset.add(bellyBand);
  bellyBandGeo.dispose();

  const botCapGeo = makeLatheProfile([
    [0, -0.04 * S], [0.14 * S, -0.04 * S], [0.16 * S, 0.01 * S], [0.10 * S, 0.04 * S], [0, 0.04 * S]
  ], 14);
  const botCap = makeMesh('wrecking_ball_cap', botCapGeo, matHardware);
  botCap.position.set(0, -L.pendulumLen - L.rBall + 0.01 * S, 0);
  pendulumOffset.add(botCap);
  botCapGeo.dispose();

  // Wrecking Ball Target Emblem Decals (Front +Z and Back -Z)
  const matBallEmblem = makeCanvasDecal('mat_ball_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2B830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.45, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#262A31';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#E0483E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.21, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.10 });

  for (const [eTag, face] of [['f', '+z'], ['b', '-z']]) {
    mountSurfaceDecal(`ball_emblem_${eTag}`, ballMesh, matBallEmblem, [0.28 * S, 0.28 * S], {
      face,
      shape: 'circle',
      offsetUV: [0, 0.14 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: pendulumOffset
    });
  }

  // Conditional Structure: Chunky Vinyl Bumper Spikes around Wrecking Ball
  if (hasSpikesAndBumper) {
    const spikeGeo = makeLatheProfile([
      [0, -0.02 * S], [0.068 * S, -0.02 * S], [0.068 * S, 0.015 * S],
      [0.052 * S, 0.022 * S], [0.024 * S, L.spikeLen * 0.84], [0, L.spikeLen]
    ], 10);
    const upVec = new THREE.Vector3(0, 1, 0);
    const dirVec = new THREE.Vector3();
    const spikeCoords = [];
    for (let i = 0; i < 8; i++) {
      const az = (i * Math.PI * 2) / 8;
      spikeCoords.push([Math.cos(az), 0, Math.sin(az)]);
    }
    for (let i = 0; i < 4; i++) {
      const az = (i * Math.PI * 2) / 4 + Math.PI * 0.25;
      spikeCoords.push([Math.cos(az) * 0.78, -0.62, Math.sin(az) * 0.78]);
    }
    for (let i = 0; i < spikeCoords.length; i++) {
      const [dx, dy, dz] = spikeCoords[i];
      dirVec.set(dx, dy, dz).normalize();
      const sp = makeMesh(`ball_spike_${i + 1}`, spikeGeo, i < 8 ? matBumper : matHardware);
      sp.position.set(
        dirVec.x * (L.rBall - 0.012 * S),
        -L.pendulumLen + dirVec.y * (L.rBall - 0.012 * S),
        dirVec.z * (L.rBall - 0.012 * S)
      );
      sp.quaternion.setFromUnitVectors(upVec, dirVec);
      pendulumOffset.add(sp);
    }
    spikeGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.beamTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.padH, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', pendulumOffset, [L.rBallOuter, -L.pendulumLen, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });

  addCollider({
    name: 'col_tower_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.spanHalfW, L.gantryH * 0.5, 0],
    halfExtents: [L.plinthW * 0.55, L.gantryH * 0.5, L.plinthD * 0.52],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_tower_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.spanHalfW, L.gantryH * 0.5, 0],
    halfExtents: [L.plinthW * 0.55, L.gantryH * 0.5, L.plinthD * 0.52],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_crossbeam',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.beamY, 0],
    halfExtents: [L.beamW * 0.5, L.beamH * 0.65, L.beamD * 0.62],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_wrecking_ball',
    type: 'sphere',
    parentNode: pendulumOffset,
    center: [0, -L.pendulumLen, 0],
    radius: L.rBallOuter,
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