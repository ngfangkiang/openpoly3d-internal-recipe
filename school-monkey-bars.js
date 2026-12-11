// Asset: school_monkey_bars | Pack: school_campus | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi schoolyard monkey bars with curved tubular steel arches, ribbed rungs, rubber safety pad, asymmetric gymnast rings, campus rules plaque, and solar bollard lamp.

export const meta = {
  id: 'school_monkey_bars',
  name: 'School Monkey Bars',
  pack: 'school_campus',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'campus_public_fixture', 'playground_climber', 'customizable_colorway'],
  sceneTags: ['school', 'campus', 'playground', 'monkey_bars', 'climber', 'outdoor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front center step-in edge of the rubber safety pad',
    top_stack: 'Top center of the overhead monkey bar arch for banners or status signifiers',
    slot_1: 'Right-end step-up platform surface for backpacks, cones, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'primary_recess',
      options: ['primary_recess', 'meadow_campus', 'retro_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.80,
      min: 2.20,
      max: 3.60,
      step: 0.20
    },
    rungCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    hasSideClimbAndRings: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Primary Recess Climber',
      values: { colorway: 'primary_recess', accentColor: '', barSpan: 2.80, rungCount: 7, hasSideClimbAndRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Junior Bars',
      values: { colorway: 'meadow_campus', accentColor: '', barSpan: 2.20, rungCount: 5, hasSideClimbAndRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Campus Course',
      values: { colorway: 'primary_recess', accentColor: '#FF9E2C', barSpan: 3.60, rungCount: 9, hasSideClimbAndRings: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Courtyard Lamp',
      values: { colorway: 'meadow_campus', accentColor: '#00E5FF', barSpan: 2.80, rungCount: 7, hasSideClimbAndRings: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Galvanized Span',
      values: { colorway: 'retro_steel', accentColor: '#C93B4B', barSpan: 3.20, rungCount: 8, hasSideClimbAndRings: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'school_playground_slide',
    'campus_courtyard_bench',
    'school_basketball_hoop',
    'campus_drinking_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['primary_recess', 'meadow_campus', 'retro_steel'], 'primary_recess');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barSpan = clamp(options.barSpan, 2.20, 3.60, 2.80);
  const rungCount = clampInt(options.rungCount, 5, 9, 7);
  const hasSideClimbAndRings = options.hasSideClimbAndRings !== undefined ? Boolean(options.hasSideClimbAndRings) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, barSpan, rungCount, hasSideClimbAndRings, nightMode, scale: S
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
    primary_recess: {
      frame: '#2F6FD6',
      rung: '#F2B83B',
      trim: '#C93B4B',
      pad: '#C48352',
      curb: '#7A828E',
      grip: '#2E343E',
      hardware: '#B8C4D0',
      glow: '#FF9E2C'
    },
    meadow_campus: {
      frame: '#3B8C5A',
      rung: '#E6B84C',
      trim: '#FFF6E5',
      pad: '#6B856E',
      curb: '#8C7A64',
      grip: '#343D38',
      hardware: '#A8B5C0',
      glow: '#00E5FF'
    },
    retro_steel: {
      frame: '#B8C4D0',
      rung: '#C93B4B',
      trim: '#2F6FD6',
      pad: '#D4B483',
      curb: '#69717C',
      grip: '#2B3038',
      hardware: '#525964',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.primary_recess;
  const accentHex = resolveHex(accentColor, pal.trim);
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = barSpan * 0.5 * S;
  const frameDepth = 0.86 * S;
  const halfDepth = frameDepth * 0.5;
  const padH = 0.068 * S;
  const padW = barSpan * S + (hasSideClimbAndRings ? 1.18 * S : 0.72 * S);
  const padD = frameDepth + 0.78 * S;
  const postTopY = padH + 2.02 * S;
  const archTopY = padH + 2.24 * S;
  const rPost = 0.044 * S;
  const rRail = 0.040 * S;
  const rRung = 0.024 * S;
  const rGrip = 0.029 * S;
  const rCollar = 0.056 * S;
  const rRing = 0.092 * S;
  const rChain = 0.008 * S;
  const stepY = padH + 0.34 * S;

  const L = strictLayout({
    S,
    halfSpan,
    frameDepth,
    halfDepth,
    padH,
    padW,
    padD,
    postTopY,
    archTopY,
    rPost,
    rRail,
    rRung,
    rGrip,
    rCollar,
    rRing,
    rChain,
    stepY,
    rungCount,
    hasSideClimbAndRings
  });

  const smooth = roleProfile.smoothness || 2.4;
  const matFrame = makeMat('mat_mb_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.40, metalness: 0.28, hdrMetalness: 0.55, weathering: 'subtle'
  });
  const matRung = makeMat('mat_mb_rung', 'secondary_trim', {
    color: pal.rung, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.50
  });
  const matTrim = makeMat('mat_mb_trim', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.14
  });
  const matPad = makeMat('mat_mb_pad', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matCurb = makeMat('mat_mb_curb', 'stone_mineral', {
    color: pal.curb, roughness: 0.84, metalness: 0.02, microKind: 'stone'
  });
  const matGrip = makeMat('mat_mb_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.82, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matHardware = makeMat('mat_mb_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_mb_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_mb_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.primary_recess;
    const aHex = rHex(applied.accentColor, p.trim);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mb_frame) matByName.mat_mb_frame.color.set(p.frame);
    if (matByName.mat_mb_rung) matByName.mat_mb_rung.color.set(p.rung);
    if (matByName.mat_mb_trim) matByName.mat_mb_trim.color.set(aHex);
    if (matByName.mat_mb_pad) matByName.mat_mb_pad.color.set(p.pad);
    if (matByName.mat_mb_curb) matByName.mat_mb_curb.color.set(p.curb);
    if (matByName.mat_mb_grip) matByName.mat_mb_grip.color.set(p.grip);
    if (matByName.mat_mb_hardware) matByName.mat_mb_hardware.color.set(p.hardware);
    if (matByName.mat_mb_glow) {
      matByName.mat_mb_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mb_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_mb_glow, gHex, 1.45);
    }
  });

  // 1. Poured-in-Place Rubber Safety Pad + Raised Perimeter Curb
  const curbGeo = makeRecessedPanel(L.padW, L.padH, L.padD, 0.095 * S, L.padH * 0.34, 0.014 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('safety_pad_curb', curbGeo, matCurb));
  curbMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const innerPadGeo = makeRoundedBox(L.padW - 0.17 * S, L.padH * 0.82, L.padD - 0.17 * S, 0.016 * S, 2, smooth);
  const innerPadMesh = markNamedPart(makeMesh('safety_pad_surface', innerPadGeo, matPad));
  innerPadMesh.position.set(0, L.padH * 0.44, 0);
  animGroup.add(innerPadMesh);
  innerPadGeo.dispose();

  // Contrasting playground lane trim inlays along the rubber pad
  const laneGeo = makeRoundedBox(L.halfSpan * 1.72, 0.010 * S, 0.075 * S, 0.004 * S, 1, 2.6);
  for (const [idx, lz] of [-L.halfDepth * 0.62, L.halfDepth * 0.62].entries()) {
    const lane = makeMesh(`safety_pad_lane_${idx + 1}`, laneGeo, matTrim);
    lane.position.set(0, L.padH * 0.85, lz);
    animGroup.add(lane);
  }
  laneGeo.dispose();

  // 2. Twin Continuous Curved Tubular Steel Arch Rails (Front +Z and Back -Z)
  const archSpanX = L.halfSpan;
  const kneeY = L.postTopY;
  const archPoints = [
    [-archSpanX, L.padH - 0.015 * S, 0],
    [-archSpanX, kneeY - 0.24 * S, 0],
    [-archSpanX + 0.04 * S, kneeY + 0.04 * S, 0],
    [-archSpanX + 0.28 * S, L.archTopY, 0],
    [0, L.archTopY + 0.03 * S, 0],
    [archSpanX - 0.28 * S, L.archTopY, 0],
    [archSpanX - 0.04 * S, kneeY + 0.04 * S, 0],
    [archSpanX, kneeY - 0.24 * S, 0],
    [archSpanX, L.padH - 0.015 * S, 0]
  ];
  const archRadii = [
    L.rPost, L.rPost, L.rRail * 1.04, L.rRail, L.rRail, L.rRail, L.rRail * 1.04, L.rPost, L.rPost
  ];
  const archGeo = makeTaperedTube(archPoints, archRadii, 36, 12, { capEnds: true });

  for (const [sideTag, sz] of [['front', L.halfDepth], ['back', -L.halfDepth]]) {
    const archMesh = markNamedPart(makeMesh(`monkey_bars_arch_${sideTag}`, archGeo, matFrame));
    archMesh.position.set(0, 0, sz);
    animGroup.add(archMesh);
  }
  archGeo.dispose();

  // 3. Base Anchor Flanges, Hex Bolts & Corner Collar Clamps on All 4 Uprights
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPost * 2.15, 0],
    [L.rPost * 2.15, 0.024 * S],
    [L.rPost * 1.65, 0.036 * S],
    [L.rPost * 1.38, 0.085 * S],
    [L.rPost * 1.12, 0.105 * S],
    [0, 0.105 * S]
  ], 12));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.022 * S, 6);
  const collarRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [L.rCollar, -0.028 * S],
    [L.rCollar * 1.06, 0],
    [L.rCollar, 0.028 * S],
    [0, 0.028 * S]
  ], 10));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * L.halfSpan;
      const pz = sz * L.halfDepth;
      const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
      const flange = markNamedPart(makeMesh(`post_flange_${tag}`, flangeGeo, matHardware));
      flange.position.set(px, L.padH * 0.78, pz);
      animGroup.add(flange);

      for (const bAng of [0.4, 1.97, 3.54, 5.11]) {
        const bolt = makeMesh(`post_bolt_${tag}_${Math.round(bAng * 10)}`, boltGeo, matGrip);
        bolt.position.set(px + Math.cos(bAng) * L.rPost * 1.68, L.padH * 0.78 + 0.028 * S, pz + Math.sin(bAng) * L.rPost * 1.68);
        animGroup.add(bolt);
      }

      const shoulderCollar = makeMesh(`post_shoulder_collar_${tag}`, collarRingGeo, matTrim);
      shoulderCollar.position.set(px, L.postTopY - 0.18 * S, pz);
      animGroup.add(shoulderCollar);
    }
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // 4. End Climbing Ladders (Left -X and Right +X) + Diagonal Stabilizer Braces
  const ladderRungCount = 5;
  const ladderY0 = L.padH + 0.34 * S;
  const ladderY1 = L.postTopY - 0.18 * S;
  const rungGripGeo = makeLatheProfile([
    [0, -0.14 * S],
    [L.rGrip, -0.14 * S],
    [L.rGrip * 1.05, -0.06 * S],
    [L.rGrip * 1.05, 0.06 * S],
    [L.rGrip, 0.14 * S],
    [0, 0.14 * S]
  ], 10);

  for (const sx of [-1, 1]) {
    const endTag = sx < 0 ? 'left' : 'right';
    const ex = sx * L.halfSpan;
    for (let i = 0; i < ladderRungCount; i++) {
      const t = i / (ladderRungCount - 1);
      const ry = ladderY0 + t * (ladderY1 - ladderY0);
      makeStrutBetween(
        `ladder_rung_${endTag}_${i + 1}`,
        [ex, ry, -L.halfDepth],
        [ex, ry, L.halfDepth],
        L.rRung,
        matRung,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
      );
      const grip = makeMesh(`ladder_grip_${endTag}_${i + 1}`, rungGripGeo, matGrip);
      grip.rotation.x = Math.PI * 0.5;
      grip.position.set(ex, ry, 0);
      animGroup.add(grip);
    }

    // Diagonal structural corner gusset struts tying uprights to overhead rails
    for (const [sideTag, sz] of [['f', L.halfDepth], ['b', -L.halfDepth]]) {
      makeStrutBetween(
        `brace_diag_${endTag}_${sideTag}`,
        [ex, L.postTopY - 0.36 * S, sz],
        [ex - sx * 0.42 * S, L.archTopY, sz],
        0.020 * S,
        matHardware,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
      );
    }
  }

  // 5. Overhead Monkey Bar Rungs (Dynamic via `rungCount` structure knob)
  const rungSpanHalf = L.halfSpan - 0.36 * S;
  const rungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [L.rRung * 1.55, -0.022 * S],
    [L.rRung * 1.55, 0.022 * S],
    [0, 0.022 * S]
  ], 10));

  for (let i = 0; i < L.rungCount; i++) {
    const u = L.rungCount === 1 ? 0.5 : i / (L.rungCount - 1);
    const rx = -rungSpanHalf + u * (rungSpanHalf * 2);
    const archCurveY = L.archTopY + 0.03 * S * Math.sin(u * Math.PI);
    const isAlt = i % 2 === 1;

    makeStrutBetween(
      `overhead_rung_${i + 1}`,
      [rx, archCurveY, -L.halfDepth],
      [rx, archCurveY, L.halfDepth],
      L.rRung,
      isAlt ? matTrim : matRung,
      { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
    );

    const centerGrip = makeMesh(`overhead_grip_${i + 1}`, rungGripGeo, matGrip);
    centerGrip.rotation.x = Math.PI * 0.5;
    centerGrip.position.set(rx, archCurveY, 0);
    animGroup.add(centerGrip);

    for (const [zTag, cz] of [['f', L.halfDepth - 0.048 * S], ['b', -L.halfDepth + 0.048 * S]]) {
      const rc = makeMesh(`overhead_collar_${i + 1}_${zTag}`, rungCollarGeo, matHardware);
      rc.rotation.x = Math.PI * 0.5;
      rc.position.set(rx, archCurveY, cz);
      animGroup.add(rc);
    }
  }
  rungGripGeo.dispose();
  rungCollarGeo.dispose();
  collarRingGeo.dispose();

  // 6. Optional Structure Assembly: Asymmetric Side Gymnast Rings + Step-Up Platform + Campus Signboard + Solar Lamp
  if (L.hasSideClimbAndRings) {
    // 6A. Left-End Cantilevered Gymnast Rings Bar (Hero Asymmetry)
    const outriggerLen = 0.56 * S;
    const outX0 = -L.halfSpan;
    const outX1 = -L.halfSpan - outriggerLen;
    const outY = L.postTopY - 0.08 * S;

    for (const [zTag, sz] of [['f', L.halfDepth], ['b', -L.halfDepth]]) {
      makeStrutBetween(
        `outrigger_arm_${zTag}`,
        [outX0, outY, sz],
        [outX1, outY, sz],
        0.028 * S,
        matFrame,
        { parent: animGroup, embed: 0.022 * S, radialSeg: 10 }
      );
      makeStrutBetween(
        `outrigger_strut_${zTag}`,
        [outX0, outY - 0.42 * S, sz],
        [outX1 + 0.10 * S, outY, sz],
        0.018 * S,
        matHardware,
        { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
      );
    }

    makeStrutBetween(
      'outrigger_crossbar',
      [outX1, outY, -L.halfDepth - 0.04 * S],
      [outX1, outY, L.halfDepth + 0.04 * S],
      0.030 * S,
      matTrim,
      { parent: animGroup, embed: 0.010 * S, radialSeg: 10 }
    );

    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.022 * S, 10, 18);
    const shackleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.058 * S, 0.052 * S, 0.012 * S, 1, 2.5));
    for (const [rIdx, rz] of [-L.halfDepth * 0.46, L.halfDepth * 0.46].entries()) {
      const shackle = makeMesh(`gym_ring_shackle_${rIdx + 1}`, shackleGeo, matHardware);
      shackle.position.set(outX1, outY, rz);
      animGroup.add(shackle);

      const chainBotY = outY - 0.46 * S;
      makeStrutBetween(
        `gym_ring_chain_${rIdx + 1}`,
        [outX1, outY - 0.02 * S, rz],
        [outX1, chainBotY + L.rRing, rz],
        L.rChain,
        matHardware,
        { parent: animGroup, embed: 0.016 * S, radialSeg: 6 }
      );

      const ringMesh = markNamedPart(makeMesh(`gym_ring_${rIdx + 1}`, ringGeo, matRung));
      ringMesh.rotation.y = Math.PI * 0.5;
      ringMesh.position.set(outX1, chainBotY, rz);
      animGroup.add(ringMesh);
    }
    ringGeo.dispose();
    shackleGeo.dispose();

    // 6B. Right-End Step-Up Launch Platform (Non-Slip Rubber Deck on Twin Steel Legs)
    const platX = L.halfSpan + 0.24 * S;
    const platW = 0.34 * S;
    const platD = L.frameDepth - 0.08 * S;
    const platMesh = markNamedPart(makeMesh(
      'step_up_platform',
      bakeConvexEdgeHighlight(makeRoundedBox(platW, 0.055 * S, platD, 0.014 * S, 2, smooth)),
      matGrip
    ));
    platMesh.position.set(platX, L.stepY, 0);
    animGroup.add(platMesh);

    for (const [lzTag, lz] of [['f', platD * 0.36], ['b', -platD * 0.36]]) {
      makeStrutBetween(
        `step_up_leg_${lzTag}`,
        [platX + platW * 0.32, L.padH * 0.78, lz],
        [platX + platW * 0.32, L.stepY, lz],
        0.024 * S,
        matHardware,
        { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
      );
      makeStrutBetween(
        `step_up_tie_${lzTag}`,
        [L.halfSpan, L.stepY, lz],
        [platX, L.stepY, lz],
        0.022 * S,
        matHardware,
        { parent: animGroup, embed: 0.020 * S, radialSeg: 8 }
      );
    }

    // 6C. Campus Playground Rules Signboard (Right-Front Corner of Pad)
    const signX = L.halfSpan + 0.32 * S;
    const signZ = L.halfDepth + 0.14 * S;
    const signPostH = 0.96 * S;
    const signW = 0.42 * S;
    const signH = 0.34 * S;
    const signD = 0.044 * S;

    makeStrutBetween(
      'campus_sign_post',
      [signX, L.padH * 0.78, signZ],
      [signX, L.padH + signPostH, signZ],
      0.026 * S,
      matHardware,
      { parent: animGroup, embed: 0.020 * S, radialSeg: 10 }
    );
    const signFrameMesh = markNamedPart(makeMesh(
      'campus_sign_board',
      bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.012 * S, 2, 2.5)),
      matFrame
    ));
    signFrameMesh.position.set(signX, L.padH + signPostH, signZ);
    animGroup.add(signFrameMesh);

    // Rear bolted bracket plate on -Z of signboard for back_34 finish
    const signBackPlate = makeMesh(
      'campus_sign_backplate',
      bakeConvexEdgeHighlight(makeRoundedBox(signW * 0.45, signH * 0.42, 0.016 * S, 0.004 * S, 1, 2.6)),
      matHardware
    );
    signBackPlate.position.set(signX, L.padH + signPostH, signZ - signD * 0.5 - 0.005 * S);
    animGroup.add(signBackPlate);

    const matSignDecal = makeCanvasDecal('mat_mb_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2F6FD6';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(18, 18, w - 36, 48);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PLAY SAFE', w * 0.5, 42, w - 48);
      ctx2d.fillStyle = '#2E343E';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('MONKEY BARS', w * 0.5, 102, w - 48);
      ctx2d.strokeStyle = '#F2B83B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(46, 150);
      ctx2d.lineTo(w - 46, 150);
      ctx2d.stroke();
      for (let rx = 68; rx <= w - 68; rx += 30) {
        ctx2d.beginPath();
        ctx2d.moveTo(rx, 138);
        ctx2d.lineTo(rx, 162);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#3B8C5A';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('AGES 5 - 12', w * 0.5, 206, w - 48);
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.04 });

    mountSurfaceDecal('campus_sign_decal', signFrameMesh, matSignDecal, [signW * 0.86, signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // 6D. Solar Courtyard Bollard Lamp (Left-Front Corner of Pad for Localized NightMode Glow)
    const lampX = -L.halfSpan - 0.34 * S;
    const lampZ = L.halfDepth + 0.16 * S;
    const lampBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.088 * S, 0.032 * S],
      [0.056 * S, 0.065 * S],
      [0.048 * S, 0.56 * S],
      [0.068 * S, 0.60 * S],
      [0, 0.60 * S]
    ], 12));
    const lampPost = markNamedPart(makeMesh('solar_bollard_post', lampBaseGeo, matHardware));
    lampPost.position.set(lampX, L.padH * 0.78, lampZ);
    animGroup.add(lampPost);
    lampBaseGeo.dispose();

    const lampLens = makeMesh('solar_bollard_lens', new THREE.CylinderGeometry(0.052 * S, 0.052 * S, 0.14 * S, 12), matGlass, false);
    lampLens.position.set(lampX, L.padH * 0.78 + 0.67 * S, lampZ);
    animGroup.add(lampLens);

    const lampCore = markNamedPart(makeMesh('solar_bollard_core', new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.10 * S, 10), matGlow, false));
    lampCore.position.set(lampX, L.padH * 0.78 + 0.67 * S, lampZ);
    animGroup.add(lampCore);

    const lampCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.082 * S, 0],
      [0.074 * S, 0.032 * S],
      [0.036 * S, 0.054 * S],
      [0, 0.054 * S]
    ], 12));
    const lampCap = makeMesh('solar_bollard_cap', lampCapGeo, matGrip);
    lampCap.position.set(lampX, L.padH * 0.78 + 0.735 * S, lampZ);
    animGroup.add(lampCap);
    lampCapGeo.dispose();
  }

  // 7. Standard Hardware Sockets & Analytical Colliders (Preserving Open Walkthrough Tunnel)
  addSocket('front_entry', animGroup, [0, L.padH, L.padD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.archTopY + L.rRail + 0.03 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  if (L.hasSideClimbAndRings) {
    addSocket('slot_1', animGroup, [L.halfSpan + 0.24 * S, L.stepY + 0.028 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addCollider({
    name: 'col_safety_pad',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.padH * 0.5, 0],
    halfExtents: [L.padW * 0.5, L.padH * 0.5, L.padD * 0.5],
    layer: 'terrain'
  });
  addCollider({
    name: 'col_ladder_left',
    type: 'box',
    parentNode: animGroup,
    center: [-L.halfSpan, L.padH + (L.postTopY - L.padH) * 0.5, 0],
    halfExtents: [0.09 * S, (L.postTopY - L.padH) * 0.5, L.halfDepth + 0.06 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_ladder_right',
    type: 'box',
    parentNode: animGroup,
    center: [L.halfSpan, L.padH + (L.postTopY - L.padH) * 0.5, 0],
    halfExtents: [0.09 * S, (L.postTopY - L.padH) * 0.5, L.halfDepth + 0.06 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_overhead_bars',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.archTopY, 0],
    halfExtents: [L.halfSpan + 0.05 * S, 0.12 * S, L.halfDepth + 0.06 * S],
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