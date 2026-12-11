// Asset: pendulum_wrecking_ball | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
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
    clearanceRadius: 2.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_obstacle', 'swinging_hazard', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'pendulum', 'wrecking_ball', 'trap', 'arcade', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead gantry beam for banners, scoreboards, or status beacons',
    interior_socket: 'Floor center beneath the pendulum arc for bait pickups or floor triggers',
    impact_fx: 'Center of the swinging wrecking ball for knockout impact sparks or motion trails'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_hazard',
      options: ['arcade_hazard', 'industrial_steel', 'candy_knockout']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gantryHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    hasSafetyBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: -1.0,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Hazard Pendulum',
      values: { colorway: 'arcade_hazard', accentColor: '', gantryHeight: 3.2, hasSafetyBumpers: true, swingAngle: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Steel Rig',
      values: { colorway: 'industrial_steel', accentColor: '', gantryHeight: 2.6, hasSafetyBumpers: false, swingAngle: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Candy Knockout',
      values: { colorway: 'candy_knockout', accentColor: '', gantryHeight: 4.0, hasSafetyBumpers: true, swingAngle: -0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Gauntlet',
      values: { colorway: 'arcade_hazard', accentColor: '#00E5FF', gantryHeight: 3.4, hasSafetyBumpers: true, swingAngle: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Demolition Rig',
      values: { colorway: 'industrial_steel', accentColor: '#FF9E2C', gantryHeight: 3.0, hasSafetyBumpers: false, swingAngle: -0.35, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spinning_sweeper_bar',
    'bumper_bounce_pad',
    'tilting_seesaw_plank',
    'finish_line_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_hazard', 'industrial_steel', 'candy_knockout'], 'arcade_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gantryHeight = clamp(options.gantryHeight, 2.6, 4.0, 3.2);
  const hasSafetyBumpers = options.hasSafetyBumpers !== undefined ? Boolean(options.hasSafetyBumpers) : true;
  const swingAngle = clamp(options.swingAngle, -1.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gantryHeight, hasSafetyBumpers, swingAngle, nightMode, scale: scaleVal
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
    arcade_hazard:    { primary: '#F4B829', trim: '#2F6FD6', ball: '#D93848', iron: '#3A414A', steel: '#B8C4D0', rubber: '#323842', bumper: '#EEF5FB', glow: '#FF9E2C' },
    industrial_steel: { primary: '#D9822B', trim: '#525964', ball: '#3E4652', iron: '#2B3038', steel: '#B8C4D0', rubber: '#262A30', bumper: '#E2C285', glow: '#FF3B6B' },
    candy_knockout:   { primary: '#FF6B9D', trim: '#3EC6E0', ball: '#7B5CE6', iron: '#4A4E69', steel: '#D8E2EC', rubber: '#3D3A52', bumper: '#FFF6E5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const beamY = gantryHeight * S;
  const beamH = 0.24 * S;
  const beamD = 0.30 * S;
  const footH = 0.10 * S;
  const plinthH = 0.16 * S;
  const baseFootW = 0.56 * S;
  const baseFootD = 1.24 * S;
  const rBall = 0.46 * S;
  const rDrum = 0.18 * S;
  const rLeg = 0.072 * S;
  const rBrace = 0.042 * S;
  const rBeacon = 0.088 * S;
  const pivotY = beamY - 0.04 * S;
  const armLen = Math.max(1.35 * S, pivotY - rBall - 0.38 * S);
  const maxSwingRad = 0.62;
  const spanHalfX = Math.max(1.68 * S, armLen * Math.sin(0.68) + rBall + 0.26 * S);
  const topSpanHalfX = spanHalfX * 0.90;
  const beamW = topSpanHalfX * 2 + 0.46 * S;
  const L = strictLayout({
    S, beamY, beamH, beamD, beamW, footH, plinthH, baseFootW, baseFootD,
    rBall, rDrum, rLeg, rBrace, rBeacon, pivotY, armLen, maxSwingRad,
    spanHalfX, topSpanHalfX, hasSafetyBumpers
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matPrimary = makeMat('mat_gantry_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_gantry_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.06
  });
  const matBall = makeMat('mat_ball_shell', 'primary_surface', {
    color: pal.ball, roughness: 0.36, metalness: 0.14, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_brushed_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_pad', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBumper = makeMat('mat_bumper_foam', 'cloth_accent', {
    color: pal.bumper, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_gantry_primary) matByName.mat_gantry_primary.color.set(p.primary);
    if (matByName.mat_gantry_trim) matByName.mat_gantry_trim.color.set(p.trim);
    if (matByName.mat_ball_shell) matByName.mat_ball_shell.color.set(p.ball);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_brushed_steel) matByName.mat_brushed_steel.color.set(p.steel);
    if (matByName.mat_rubber_pad) matByName.mat_rubber_pad.color.set(p.rubber);
    if (matByName.mat_bumper_foam) matByName.mat_bumper_foam.color.set(p.bumper);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.45);
    }
  });

  // --- 1. Overhead Main Crossbeam & Top Gusset Saddles ---
  const beamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW, L.beamH, L.beamD, 0.036 * S, 2, smoothVal));
  const beamMesh = markNamedPart(makeMesh('gantry_top_beam', beamGeo, matPrimary));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.beamW - 0.16 * S, 0.048 * S, L.beamD * 0.62, 0.014 * S, 2, smoothVal));
  const capRail = makeMesh('gantry_top_cap_rail', capRailGeo, matTrim);
  capRail.position.set(0, L.beamY + L.beamH * 0.5 + 0.016 * S, 0);
  animGroup.add(capRail);
  capRailGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.18 * S, 0.12 * S, 0.018 * S, 2, smoothVal));
  const junctionBox = makeMesh('gantry_rear_junction_box', junctionGeo, matIron);
  junctionBox.position.set(L.topSpanHalfX * 0.42, L.beamY + 0.01 * S, -L.beamD * 0.5 - 0.042 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_stripe_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F4B829';
    const stripeW = 28;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.65, h);
      ctx2d.lineTo(x - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(w * 0.28, h * 0.16, w * 0.44, h * 0.68);
    ctx2d.strokeStyle = '#F4B829';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.28 + 2, h * 0.16 + 2, w * 0.44 - 4, h * 0.68 - 4);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.38);
  }, { width: 512, height: 96, roughness: 0.42, metalness: 0.08 });

  for (const [tag, face] of [['front', '+z'], ['back', '-z']]) {
    mountSurfaceDecal(`gantry_beam_hazard_${tag}`, beamMesh, matHazardDecal, [L.beamW * 0.42, L.beamH * 0.56], {
      face,
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // --- 2. Central Pivot Drum Housing & Pillow Blocks ---
  const drumProfile = [
    [0, -0.22 * S], [L.rDrum * 0.88, -0.22 * S], [L.rDrum, -0.18 * S],
    [L.rDrum, -0.09 * S], [L.rDrum * 1.12, -0.07 * S], [L.rDrum * 1.12, 0.07 * S],
    [L.rDrum, 0.09 * S], [L.rDrum, 0.18 * S], [L.rDrum * 0.88, 0.22 * S], [0, 0.22 * S]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(20, 12));
  const drumMesh = markNamedPart(makeMesh('pivot_drum_housing', drumGeo, matIron));
  drumMesh.rotation.z = Math.PI * 0.5;
  drumMesh.position.set(0, L.pivotY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.30 * S, 0.34 * S, 0.018 * S, 2, smoothVal));
  const boltGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.026 * S, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pillow = makeMesh(`drum_pillow_block_${tag}`, pillowGeo, matSteel);
    pillow.position.set(sx * 0.25 * S, L.pivotY + 0.01 * S, 0);
    animGroup.add(pillow);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`drum_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matIron);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * 0.25 * S, L.pivotY - 0.04 * S, sz * 0.175 * S);
      animGroup.add(bolt);
    }
  }
  pillowGeo.dispose();

  // --- 3. Left & Right A-Frame Gantry Legs, Footpads & Gussets ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseFootW, L.footH, L.baseFootD, 0.024 * S, 2, smoothVal));
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseFootW - 0.07 * S, L.plinthH, L.baseFootD - 0.10 * S, 0.022 * S, 2, smoothVal, 0.94));
  const gussetPts = [
    [-0.18 * S, 0.10 * S], [0.18 * S, 0.10 * S],
    [0.24 * S, -0.18 * S], [-0.24 * S, -0.18 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.34 * S, 0.014 * S, {
    axis: 'x', cornerRadius: 0.024 * S, bevelSegments: 2
  }));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseFootW - 0.10 * S, 0.16 * S, 0.11 * S, 0.032 * S, 2, 2.2));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.05, 0.06 * S], [0, 0.06 * S]
  ], lodSeg(14, 10));
  const beaconCoreGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.58, 0], [L.rBeacon * 0.54, 0.11 * S], [L.rBeacon * 0.34, 0.15 * S], [0, 0.16 * S]
  ], lodSeg(12, 8));
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.96, 0], [L.rBeacon * 0.94, 0.11 * S], [L.rBeacon * 0.72, 0.18 * S], [L.rBeacon * 0.34, 0.21 * S], [0, 0.22 * S]
  ], lodSeg(16, 10));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const baseX = sx * L.spanHalfX;
    const topX = sx * L.topSpanHalfX;

    const foot = markNamedPart(makeMesh(`gantry_foot_${tag}`, footGeo, matRubber));
    foot.position.set(baseX, L.footH * 0.5, 0);
    animGroup.add(foot);

    const plinth = markNamedPart(makeMesh(`gantry_plinth_${tag}`, plinthGeo, matIron));
    plinth.position.set(baseX, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
    animGroup.add(plinth);

    const shoulder = makeMesh(`gantry_shoulder_gusset_${tag}`, gussetGeo, matTrim);
    shoulder.position.set(topX, L.beamY - 0.08 * S, 0);
    animGroup.add(shoulder);

    const legTopY = L.beamY - 0.14 * S;
    const legBotY = L.footH + L.plinthH - 0.02 * S;
    const legSpanZ = L.baseFootD * 0.35;
    const topLegZ = 0.09 * S;

    makeStrutBetween(`gantry_leg_${tag}_f`, [baseX, legBotY, legSpanZ], [topX, legTopY, topLegZ], [L.rLeg, L.rLeg * 0.90], matPrimary, {
      embed: 0.045 * S, radialSeg: lodSeg(12, 8), parent: animGroup
    });
    makeStrutBetween(`gantry_leg_${tag}_b`, [baseX, legBotY, -legSpanZ], [topX, legTopY, -topLegZ], [L.rLeg, L.rLeg * 0.90], matPrimary, {
      embed: 0.045 * S, radialSeg: lodSeg(12, 8), parent: animGroup
    });

    const midFrac = 0.44;
    const midX = baseX + (topX - baseX) * midFrac;
    const midY = legBotY + (legTopY - legBotY) * midFrac;
    const midZ = legSpanZ + (topLegZ - legSpanZ) * midFrac;
    makeStrutBetween(`gantry_mid_tie_${tag}`, [midX, midY, -midZ], [midX, midY, midZ], L.rBrace, matIron, {
      embed: 0.03 * S, radialSeg: lodSeg(10, 6), parent: animGroup
    });

    const hiFrac = 0.74;
    const hiX = baseX + (topX - baseX) * hiFrac;
    const hiY = legBotY + (legTopY - legBotY) * hiFrac;
    const hiZ = legSpanZ + (topLegZ - legSpanZ) * hiFrac;
    makeStrutBetween(`gantry_diag_brace_${tag}`, [midX, midY, -midZ], [hiX, hiY, hiZ], L.rBrace * 0.85, matSteel, {
      embed: 0.025 * S, radialSeg: lodSeg(8, 6), parent: animGroup
    });

    makeStrutBetween(`gantry_knee_brace_${tag}`, [hiX, hiY, 0], [topX - sx * 0.52 * S, L.beamY - L.beamH * 0.36, 0], L.rBrace * 1.05, matTrim, {
      embed: 0.035 * S, radialSeg: lodSeg(10, 6), parent: animGroup
    });

    if (L.hasSafetyBumpers) {
      for (const sz of [-1, 1]) {
        const bTag = sz > 0 ? 'f' : 'b';
        const bumper = makeMesh(`safety_bumper_${tag}_${bTag}`, bumperGeo, matBumper);
        bumper.position.set(baseX, L.footH + L.plinthH * 0.56, sz * (L.baseFootD * 0.5 + 0.025 * S));
        animGroup.add(bumper);
      }

      const beaconX = topX;
      const beaconY = L.beamY + L.beamH * 0.5 + 0.028 * S;
      const bBase = makeMesh(`warning_beacon_base_${tag}`, beaconBaseGeo, matIron);
      bBase.position.set(beaconX, beaconY, 0);
      animGroup.add(bBase);

      const bCore = makeMesh(`warning_beacon_core_${tag}`, beaconCoreGeo, matGlow, false);
      bCore.position.set(beaconX, beaconY + 0.045 * S, 0);
      animGroup.add(bCore);

      const bDome = markNamedPart(makeMesh(`warning_beacon_dome_${tag}`, beaconDomeGeo, matGlass, false));
      bDome.position.set(beaconX, beaconY + 0.045 * S, 0);
      animGroup.add(bDome);
    }
  }
  footGeo.dispose(); plinthGeo.dispose(); gussetGeo.dispose(); bumperGeo.dispose();
  beaconBaseGeo.dispose(); beaconCoreGeo.dispose(); beaconDomeGeo.dispose(); boltGeo.dispose();

  // --- 4. Asymmetric Control Console & Interactive Release Lever (lever_pivot) ---
  const ctrlFrac = 0.34;
  const ctrlX = L.spanHalfX + (L.topSpanHalfX - L.spanHalfX) * ctrlFrac - 0.08 * S;
  const ctrlY = (L.footH + L.plinthH) + (L.beamY - 0.14 * S - (L.footH + L.plinthH)) * ctrlFrac;
  const ctrlZ = L.baseFootD * 0.35 * (1 - ctrlFrac) + 0.09 * S * ctrlFrac + 0.10 * S;

  const consoleGeo = makeRecessedPanel(0.28 * S, 0.34 * S, 0.18 * S, 0.032 * S, 0.045 * S, 0.016 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('control_console_box', consoleGeo, matIron));
  consoleMesh.position.set(ctrlX, ctrlY, ctrlZ);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  makeStrutBetween('control_console_mount', [ctrlX + 0.08 * S, ctrlY, ctrlZ - 0.08 * S], [ctrlX, ctrlY, ctrlZ - 0.02 * S], 0.032 * S, matSteel, {
    embed: 0.03 * S, radialSeg: 8, parent: animGroup
  });

  const matGaugeDecal = makeCanvasDecal('mat_console_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#1B222C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.74, Math.PI * 0.85, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + r * 0.52, cy - r * 0.36);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('RPM', cx, cy + r * 0.52, r * 1.1);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.12 });

  mountSurfaceDecal('control_console_gauge', consoleMesh, matGaugeDecal, [0.14 * S, 0.14 * S], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.045 * S,
    offsetUV: [0, 0.045 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const consoleLed = makeMesh('control_status_led', ledGeo, matGlow, false);
  consoleLed.position.set(ctrlX - 0.055 * S, ctrlY - 0.082 * S, ctrlZ + 0.052 * S);
  animGroup.add(consoleLed);
  ledGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [ctrlX + 0.145 * S, ctrlY - 0.02 * S, ctrlZ], {
    role: 'release_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: swingAngle > 0 ? 0.6 : 0.0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [swingAngle >= 0 ? -0.42 : 0.35, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.032 * S, 0.036 * S, 0.05 * S, 10);
  const leverHub = makeMesh('lever_pivot_hub', leverHubGeo, matSteel);
  leverHub.rotation.z = Math.PI * 0.5;
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  makeStrutBetween('lever_shaft', [0.02 * S, 0, 0], [0.04 * S, 0.22 * S, 0], [0.015 * S, 0.013 * S], matSteel, {
    embed: 0.015 * S, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = new THREE.SphereGeometry(0.042 * S, 12, 10);
  const leverKnob = markNamedPart(makeMesh('lever_grip_knob', knobGeo, matBall));
  leverKnob.position.set(0.04 * S, 0.23 * S, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // --- 5. Swinging Pendulum Assembly (pendulum_pivot -> pendulum_swing_offset) ---
  const pendulumPivot = markNamedPart(mountPivotAtLocal('pendulum_pivot', animGroup, [0, L.pivotY, 0], {
    role: 'pendulum_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-38, 38] },
    idleMotion: { swayAmpDeg: 35, swayHz: 0.42 }
  }));
  const pendulumOffset = makeOffsetGroup(pendulumPivot, 'pendulum_swing_offset', {
    rot: [0, 0, swingAngle * L.maxSwingRad]
  });

  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.16 * S, 0.024 * S, 2, smoothVal));
  const clevisMesh = markNamedPart(makeMesh('pendulum_top_clevis', clevisGeo, matSteel));
  clevisMesh.position.set(0, -0.09 * S, 0);
  pendulumOffset.add(clevisMesh);
  clevisGeo.dispose();

  // Interlocked Heavy Chain Links from Clevis down to Wrecking Ball Collar
  const chainStartY = -0.22 * S;
  const chainEndY = -L.armLen + L.rBall * 0.84;
  const chainSpan = Math.max(0.45 * S, chainStartY - chainEndY);
  const linkCount = Math.max(5, Math.min(11, Math.round(chainSpan / (0.16 * S))));
  const linkStep = chainSpan / linkCount;
  const rLinkMajor = Math.max(0.068 * S, linkStep * 0.56);
  const rLinkTube = 0.024 * S;
  const linkGeo = new THREE.TorusGeometry(rLinkMajor, rLinkTube, lodSeg(8, 6), lodSeg(14, 10));
  linkGeo.scale(0.66, 1.18, 1.0);

  for (let i = 0; i <= linkCount; i++) {
    const ly = chainStartY - i * linkStep;
    const link = makeMesh(`pendulum_chain_link_${i + 1}`, linkGeo, i % 2 === 0 ? matIron : matSteel);
    link.position.set(0, ly, 0);
    if (i % 2 === 1) link.rotation.y = Math.PI * 0.5;
    pendulumOffset.add(link);
  }
  linkGeo.dispose();

  // Anchor Collar & Swivel Crown on Top of Wrecking Ball
  const collarProfile = [
    [0, 0], [0.16 * S, 0], [0.18 * S, 0.05 * S], [0.12 * S, 0.11 * S],
    [0.09 * S, 0.16 * S], [0, 0.16 * S]
  ];
  const collarGeo = makeLatheProfile(collarProfile, lodSeg(16, 10));
  const collarMesh = markNamedPart(makeMesh('wrecking_ball_collar', collarGeo, matSteel));
  collarMesh.position.set(0, -L.armLen + L.rBall * 0.82, 0);
  pendulumOffset.add(collarMesh);
  collarGeo.dispose();

  // Sculpted Wrecking Ball Body (Lathe with subtle equatorial groove)
  const ballPts = [];
  const ballSegs = 18;
  for (let i = 0; i <= ballSegs; i++) {
    const theta = -Math.PI * 0.5 + (i / ballSegs) * Math.PI;
    const eqGroove = Math.abs(theta) < 0.14 ? -0.014 * S * Math.cos((theta / 0.14) * Math.PI * 0.5) : 0;
    const r = Math.max(0, Math.cos(theta) * (L.rBall + eqGroove));
    const y = Math.sin(theta) * L.rBall;
    ballPts.push([i === 0 || i === ballSegs ? 0 : r, y]);
  }
  const ballGeo = makeLatheProfile(ballPts, lodSeg(26, 16));
  const ballMesh = markNamedPart(makeMesh('wrecking_ball_body', ballGeo, matBall));
  ballMesh.position.set(0, -L.armLen, 0);
  pendulumOffset.add(ballMesh);
  ballGeo.dispose();

  const beltGeo = new THREE.TorusGeometry(L.rBall * 0.995, 0.036 * S, lodSeg(10, 6), lodSeg(24, 16));
  const beltMesh = markNamedPart(makeMesh('wrecking_ball_band', beltGeo, matIron));
  beltMesh.rotation.x = Math.PI * 0.5;
  beltMesh.position.set(0, -L.armLen, 0);
  pendulumOffset.add(beltMesh);
  beltGeo.dispose();

  const capBottomGeo = makeLatheProfile([
    [0, 0], [0.14 * S, 0], [0.12 * S, -0.045 * S], [0, -0.055 * S]
  ], lodSeg(14, 10));
  const capBottom = makeMesh('wrecking_ball_bottom_boss', capBottomGeo, matSteel);
  capBottom.position.set(0, -L.armLen - L.rBall * 0.94, 0);
  pendulumOffset.add(capBottom);
  capBottomGeo.dispose();

  if (L.hasSafetyBumpers) {
    const studGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.046 * S, 0.034 * S], [0.024 * S, 0.052 * S], [0, 0.056 * S]
    ], lodSeg(10, 8));
    const studCount = 8;
    for (let i = 0; i < studCount; i++) {
      const ang = (i / studCount) * Math.PI * 2 + Math.PI / 8;
      const sx = Math.cos(ang) * (L.rBall + 0.008 * S);
      const sz = Math.sin(ang) * (L.rBall + 0.008 * S);
      const stud = makeMesh(`wrecking_ball_stud_${i + 1}`, studGeo, i % 2 === 0 ? matSteel : matTrim);
      stud.position.set(sx, -L.armLen, sz);
      stud.lookAt(sx * 2, -L.armLen, sz * 2);
      stud.rotateX(Math.PI * 0.5);
      pendulumOffset.add(stud);
    }
    studGeo.dispose();
  }

  // Front & Back Knockout Target Emblems on Wrecking Ball
  const matTargetDecal = makeCanvasDecal('mat_ball_target_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#232830';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F4B829';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.21, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', cx, cy + 2, w * 0.28);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06 });

  for (const [tag, face] of [['front', '+z'], ['back', '-z']]) {
    mountSurfaceDecal(`wrecking_ball_emblem_${tag}`, ballMesh, matTargetDecal, [L.rBall * 0.72, L.rBall * 0.72], {
      face,
      shape: 'circle',
      offsetUV: [0, L.rBall * 0.16],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: pendulumOffset
    });
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.beamY + L.beamH * 0.5 + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('impact_fx', pendulumOffset, [0, -L.armLen, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_trail']
  });

  addCollider({
    name: 'col_leg_l',
    type: 'box',
    parentNode: animGroup,
    center: [L.spanHalfX * 0.96, L.beamY * 0.5, 0],
    halfExtents: [L.baseFootW * 0.52, L.beamY * 0.5, L.baseFootD * 0.52],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_leg_r',
    type: 'box',
    parentNode: animGroup,
    center: [-L.spanHalfX * 0.96, L.beamY * 0.5, 0],
    halfExtents: [L.baseFootW * 0.52, L.beamY * 0.5, L.baseFootD * 0.52],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_top_beam',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.beamY, 0],
    halfExtents: [L.beamW * 0.5, L.beamH * 0.56, L.beamD * 0.56],
    layer: 'mechanism'
  });
  addCollider({
    name: 'col_wrecking_ball',
    type: 'sphere',
    parentNode: pendulumOffset,
    center: [0, -L.armLen, 0],
    radius: L.rBall * 1.04,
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