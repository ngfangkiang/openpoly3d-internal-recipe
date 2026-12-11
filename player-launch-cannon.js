// Asset: player_launch_cannon | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Rig: hinge_mechanism (turret_yaw_pivot -> barrel_pitch_pivot -> recoil_pivot + lever_pivot + core_pivot)
// Features: Hollow flared player bore, dual telescoping pistons, 256px gauge & star decals, optional boarding steps

export const meta = {
  id: 'player_launch_cannon',
  name: 'Player Launch Cannon',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'player_launcher', 'aimable_turret', 'trigger_lever', 'customizable_colorway'],
  sceneTags: ['cannon', 'launcher', 'player', 'trigger', 'platformer', 'arcade', 'minigame'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow cannon bore for a player character or launchable prop',
    top_stack: 'Top mount behind barrel sight for status icons or flag toppers',
    turret_muzzle: 'Flared cannon muzzle exit for launch blast and smoke ring VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'circus_crimson',
      options: ['circus_crimson', 'cobalt_arcade', 'brass_corsair']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    launchAngleDeg: {
      type: 'number',
      group: 'proportion',
      default: 36,
      min: 15,
      max: 60,
      step: 3
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.95,
      step: 0.05
    },
    hasBoardingSteps: {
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
      label: 'Circus Crimson Launcher',
      values: { colorway: 'circus_crimson', accentColor: '', launchAngleDeg: 36, barrelLength: 1.55, hasBoardingSteps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arcade Cannon',
      values: { colorway: 'cobalt_arcade', accentColor: '', launchAngleDeg: 24, barrelLength: 1.25, hasBoardingSteps: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Grand Corsair Sky-Cannon',
      values: { colorway: 'brass_corsair', accentColor: '', launchAngleDeg: 54, barrelLength: 1.90, hasBoardingSteps: true, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Neon Night Launcher',
      values: { colorway: 'cobalt_arcade', accentColor: '#00E5FF', launchAngleDeg: 42, barrelLength: 1.60, hasBoardingSteps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'High-Angle Bare Barrel',
      values: { colorway: 'brass_corsair', accentColor: '#FF9E2C', launchAngleDeg: 48, barrelLength: 1.75, hasBoardingSteps: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'spring_jump_pad',
    'bullseye_landing_mat',
    'checkpoint_flag_post',
    'pressure_plate_switch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['circus_crimson', 'cobalt_arcade', 'brass_corsair'], 'circus_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const launchAngleDeg = clamp(options.launchAngleDeg, 15, 60, 36);
  const barrelLength = clamp(options.barrelLength, 1.25, 1.95, 1.55);
  const hasBoardingSteps = options.hasBoardingSteps !== undefined ? Boolean(options.hasBoardingSteps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, launchAngleDeg, barrelLength, hasBoardingSteps, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    circus_crimson: { body: '#C93B4B', trim: '#D4A24C', iron: '#3A414A', base: '#2B3038', grip: '#FFF6E5', glow: '#FF9E2C' },
    cobalt_arcade:  { body: '#2F6FD6', trim: '#B8C4D0', iron: '#343C48', base: '#252A32', grip: '#FFCA3A', glow: '#00E5FF' },
    brass_corsair:  { body: '#3B5E4E', trim: '#E0AC48', iron: '#3E3632', base: '#2D2926', grip: '#C93B4B', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.circus_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const barrelLen = barrelLength * S;
  const breechLen = barrelLen * 0.28;
  const muzzleLen = barrelLen - breechLen;
  const elevRad = (launchAngleDeg * Math.PI) / 180;

  const L = strictLayout({
    S,
    baseH: 0.14 * S,
    slewH: 0.06 * S,
    deckY: 0.20 * S,
    deckH: 0.10 * S,
    rBase: 0.84 * S,
    rDeck: 0.68 * S,
    cheekX: 0.43 * S,
    trunnionLocalY: 0.78 * S,
    barrelLen,
    breechLen,
    muzzleLen,
    elevRad,
    rBreech: 0.35 * S,
    rMid: 0.33 * S,
    rMuzzle: 0.43 * S,
    rBore: 0.28 * S,
    recoilStroke: 0.22 * S
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBase = makeMat('mat_cannon_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matBody = makeMat('mat_cannon_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_cannon_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matTrim = makeMat('mat_cannon_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSlew = makeMat('mat_cannon_slew', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86, aoAxis: 'radial_y'
  });
  const matGrip = makeMat('mat_cannon_grip', 'cloth_accent', {
    color: pal.grip, roughness: 0.16, metalness: 0.06
  });
  const matGlow = makeMat('mat_cannon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.circus_crimson;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cannon_base) matByName.mat_cannon_base.color.set(p.base);
    if (matByName.mat_cannon_body) matByName.mat_cannon_body.color.set(p.body);
    if (matByName.mat_cannon_iron) matByName.mat_cannon_iron.color.set(p.iron);
    if (matByName.mat_cannon_trim) matByName.mat_cannon_trim.color.set(p.trim);
    if (matByName.mat_cannon_slew) matByName.mat_cannon_slew.color.set(p.iron);
    if (matByName.mat_cannon_grip) matByName.mat_cannon_grip.color.set(p.grip);
    if (matByName.mat_cannon_glow) {
      matByName.mat_cannon_glow.color.set(g);
      setDayEmissive(matByName.mat_cannon_glow, g, 0.28);
      setNightEmissive(matByName.mat_cannon_glow, g, 1.55);
    }
  });

  // 1. Static Ground Anchor Base Plinth & Slew Bearing
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.baseH * 0.55],
    [L.rBase * 0.92, L.baseH],
    [0, L.baseH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('cannon_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const slewGeo = makeLatheProfile([
    [0, 0],
    [L.rDeck * 1.04, 0],
    [L.rDeck * 1.04, L.slewH * 0.72],
    [L.rDeck * 0.96, L.slewH],
    [0, L.slewH]
  ], 18);
  const slewMesh = markNamedPart(makeMesh('cannon_slew_ring', slewGeo, matSlew));
  slewMesh.position.set(0, L.baseH - 0.01 * S, 0);
  animGroup.add(slewMesh);
  slewGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, L.baseH * 0.76, 0.34 * S, 0.028 * S, 2, smoothVal));
  const anchorBoltGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.044 * S, 0.036 * S], [0.032 * S, 0.048 * S], [0, 0.048 * S]
  ], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rBase * 0.92);
    const fz = Math.sin(ang) * (L.rBase * 0.92);
    const pad = makeMesh(`cannon_outrigger_${i + 1}`, footPadGeo, matIron);
    pad.position.set(fx, L.baseH * 0.38, fz);
    pad.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(pad);

    const bolt = makeMesh(`cannon_anchor_bolt_${i + 1}`, anchorBoltGeo, matTrim);
    bolt.position.set(Math.cos(ang) * (L.rBase * 0.98), L.baseH * 0.74, Math.sin(ang) * (L.rBase * 0.98));
    animGroup.add(bolt);
  }
  footPadGeo.dispose();
  anchorBoltGeo.dispose();

  const frontBumper = makeMesh('cannon_front_marker', bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.08 * S, 0.12 * S, 0.018 * S, 2, smoothVal)), matTrim);
  frontBumper.position.set(0, L.baseH * 0.45, L.rBase * 0.96);
  animGroup.add(frontBumper);

  // 2. Rotating Turntable Deck (360-deg Yaw)
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.deckY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const deckGeo = makeLatheProfile([
    [0, 0],
    [L.rDeck, 0],
    [L.rDeck * 1.03, L.deckH * 0.35],
    [L.rDeck * 1.03, L.deckH * 0.85],
    [L.rDeck * 0.96, L.deckH],
    [0, L.deckH]
  ], 20);
  const deckMesh = markNamedPart(makeMesh('cannon_turntable_deck', deckGeo, matIron));
  turretYawPivot.add(deckMesh);
  deckGeo.dispose();

  const deckTrimRing = makeMesh('cannon_deck_rim', new THREE.TorusGeometry(L.rDeck * 0.97, 0.022 * S, 8, 24), matTrim);
  deckTrimRing.rotation.x = Math.PI * 0.5;
  deckTrimRing.position.set(0, L.deckH, 0);
  turretYawPivot.add(deckTrimRing);

  const deckRivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rv = makeMesh(`cannon_deck_rivet_${i + 1}`, deckRivetGeo, matTrim);
    rv.position.set(Math.cos(a) * L.rDeck * 0.86, L.deckH + 0.008 * S, Math.sin(a) * L.rDeck * 0.86);
    turretYawPivot.add(rv);
  }
  deckRivetGeo.dispose();

  // Twin Sculpted Trunnion Cheeks (U-Cradle)
  const cheekPts = [
    [-0.36 * S, 0],
    [0.36 * S, 0],
    [0.28 * S, L.trunnionLocalY - 0.14 * S],
    [0.14 * S, L.trunnionLocalY + 0.14 * S],
    [-0.14 * S, L.trunnionLocalY + 0.14 * S],
    [-0.28 * S, L.trunnionLocalY - 0.14 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.095 * S, 0.016 * S, {
    axis: 'x', cornerRadius: 0.035 * S, bevelSegments: 2
  }));
  const capGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.042 * S], [0.088 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const boltCapGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`cannon_trunnion_cheek_${tag}`, cheekGeo, matBody));
    cheek.position.set(sgn * L.cheekX, L.deckH - 0.02 * S, 0);
    turretYawPivot.add(cheek);

    const cap = makeMesh(`cannon_trunnion_cap_${tag}`, capGeo, matTrim);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.cheekX + 0.044 * S), L.trunnionLocalY, 0);
    turretYawPivot.add(cap);

    const knob = makeMesh(`cannon_trunnion_hub_${tag}`, boltCapGeo, matIron);
    knob.position.set(sgn * (L.cheekX + 0.105 * S), L.trunnionLocalY, 0);
    turretYawPivot.add(knob);

    makeStrutBetween(
      `cannon_cheek_brace_${tag}`,
      [sgn * (L.cheekX + 0.16 * S), L.deckH - 0.01 * S, -0.06 * S],
      [sgn * (L.cheekX + 0.02 * S), L.trunnionLocalY * 0.55, -0.04 * S],
      [0.032 * S, 0.024 * S],
      matIron,
      { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
    );
  }
  cheekGeo.dispose();
  capGeo.dispose();
  boltCapGeo.dispose();

  // Asymmetric Side Firing Lever Console (+X Left Side of Turntable)
  const consoleX = L.cheekX + 0.18 * S;
  const consoleZ = -0.18 * S;
  const consoleBox = markNamedPart(makeMesh(
    'cannon_control_console',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.44 * S, 0.28 * S, 0.024 * S, 2, smoothVal)),
    matIron
  ));
  consoleBox.position.set(consoleX, L.deckH + 0.21 * S, consoleZ);
  turretYawPivot.add(consoleBox);

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.028 * S], [0.076 * S, 0.034 * S], [0, 0.034 * S]
  ], 16);
  const gaugeBezel = makeMesh('cannon_gauge_bezel', gaugeBezelGeo, matTrim);
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(consoleX, L.deckH + 0.28 * S, consoleZ + 0.135 * S);
  turretYawPivot.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_cannon_pressure_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E28';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.55);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 1.55, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('cannon_pressure_gauge', gaugeBezel, matGaugeDecal, [0.135 * S, 0.135 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: turretYawPivot
  });

  // Mandatory Hinge Mechanism Lever Pivot (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', turretYawPivot, [consoleX, L.deckH + 0.42 * S, consoleZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: 0
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_rest_offset', { rot: [-0.26, 0, 0] });

  const leverBaseGeo = makeLatheProfile([[0, -0.02 * S], [0.055 * S, -0.02 * S], [0.042 * S, 0.038 * S], [0, 0.038 * S]], 12);
  leverOffset.add(makeMesh('cannon_lever_collar', leverBaseGeo, matTrim));
  leverBaseGeo.dispose();

  const leverShaftGeo = makeLatheProfile([[0, 0], [0.020 * S, 0], [0.018 * S, 0.28 * S], [0, 0.28 * S]], 10);
  leverOffset.add(makeMesh('cannon_lever_shaft', leverShaftGeo, matTrim));
  leverShaftGeo.dispose();

  const leverKnob = markNamedPart(makeMesh('cannon_lever_knob', new THREE.SphereGeometry(0.062 * S, 14, 10), matGrip));
  leverKnob.position.set(0, 0.30 * S, 0);
  leverOffset.add(leverKnob);

  // Optional Rear Player Boarding Steps & Handrails (Structure Knob)
  if (hasBoardingSteps) {
    const step1 = markNamedPart(makeMesh(
      'cannon_board_step_1',
      bakeConvexEdgeHighlight(makeRoundedBox(0.54 * S, 0.055 * S, 0.24 * S, 0.012 * S, 2, smoothVal)),
      matIron
    ));
    step1.position.set(0, L.deckH - 0.01 * S, -L.rDeck - 0.06 * S);
    turretYawPivot.add(step1);

    const step2 = markNamedPart(makeMesh(
      'cannon_board_step_2',
      bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.055 * S, 0.22 * S, 0.012 * S, 2, smoothVal)),
      matTrim
    ));
    step2.position.set(0, L.deckH + 0.14 * S, -L.rDeck + 0.08 * S);
    turretYawPivot.add(step2);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const railGeo = makeTaperedTube([
        [sgn * 0.25 * S, L.deckH - 0.01 * S, -L.rDeck - 0.14 * S],
        [sgn * 0.25 * S, L.deckH + 0.30 * S, -L.rDeck - 0.14 * S],
        [sgn * 0.25 * S, L.deckH + 0.38 * S, -L.rDeck + 0.14 * S],
        [sgn * 0.25 * S, L.deckH + 0.08 * S, -L.rDeck + 0.16 * S]
      ], 0.020 * S, 12, 8);
      turretYawPivot.add(makeMesh(`cannon_board_rail_${tag}`, railGeo, matTrim));
      railGeo.dispose();

      makeStrutBetween(
        `cannon_step_brace_${tag}`,
        [sgn * 0.22 * S, L.deckH * 0.35, -L.rDeck * 0.82],
        [sgn * 0.22 * S, L.deckH - 0.01 * S, -L.rDeck - 0.10 * S],
        0.022 * S,
        matIron,
        { embed: 0.02 * S, radialSeg: 8, parent: turretYawPivot }
      );
    }
  }

  // 3. Elevating Barrel Pitch Pivot & Recoil Slide Pivot (Zeroed Rest Pose)
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionLocalY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 5] }
  }));
  const barrelOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-L.elevRad, 0, 0] });

  // Trunnion Saddle Cradle Sleeve
  const cradleRingGeo = makeLatheProfile([
    [L.rMid * 0.96, -0.18 * S],
    [L.rMid * 1.12, -0.18 * S],
    [L.rMid * 1.12, 0.18 * S],
    [L.rMid * 0.96, 0.18 * S],
    [L.rMid * 0.96, -0.18 * S]
  ], 20);
  cradleRingGeo.rotateX(Math.PI * 0.5);
  barrelOffset.add(markNamedPart(makeMesh('cannon_trunnion_sleeve', cradleRingGeo, matIron)));
  cradleRingGeo.dispose();

  const trunnionAxleGeo = makeLatheProfile([
    [0, -L.cheekX - 0.04 * S],
    [0.072 * S, -L.cheekX - 0.04 * S],
    [0.072 * S, L.cheekX + 0.04 * S],
    [0, L.cheekX + 0.04 * S]
  ], 12);
  trunnionAxleGeo.rotateZ(Math.PI * 0.5);
  barrelOffset.add(makeMesh('cannon_trunnion_axle', trunnionAxleGeo, matTrim));
  trunnionAxleGeo.dispose();

  // Dual Telescoping Hydraulic Elevation Pistons
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    buildTelescopingPiston(
      `cannon_elev_piston_${tag}`,
      turretYawPivot,
      [sgn * 0.30 * S, L.deckH + 0.04 * S, 0.36 * S],
      barrelOffset,
      [sgn * 0.30 * S, -L.rMid * 0.92, 0.24 * S],
      [0.044 * S, 0.026 * S],
      { cylinder: matIron, rod: matTrim },
      { embed: 0.02 * S, maxStrokeRatio: 0.85 }
    );
  }

  // Recoil Prismatic Slide Pivot
  const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelOffset, [0, 0, 0], {
    role: 'barrel_recoil',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.recoilStroke, 0] },
    slideAxis: [0, 0, -1]
  }));

  // Watertight Hollow Flared Player Launch Barrel (+Y lathe rotated +90 deg X -> +Z forward)
  const barrelProfile = [
    [0, -L.breechLen - 0.095 * S],
    [0.095 * S, -L.breechLen - 0.075 * S],
    [0.095 * S, -L.breechLen - 0.025 * S],
    [0.062 * S, -L.breechLen],
    [L.rBreech * 0.84, -L.breechLen],
    [L.rBreech * 1.04, -L.breechLen * 0.65],
    [L.rBreech * 1.06, -L.breechLen * 0.15],
    [L.rMid * 1.02, L.muzzleLen * 0.16],
    [L.rMid * 0.94, L.muzzleLen * 0.72],
    [L.rMuzzle * 0.96, L.muzzleLen * 0.92],
    [L.rMuzzle, L.muzzleLen * 0.98],
    [L.rMuzzle * 0.92, L.muzzleLen],
    [L.rBore * 1.18, L.muzzleLen],
    [L.rBore * 1.02, L.muzzleLen * 0.84],
    [L.rBore, -L.breechLen * 0.56],
    [0, -L.breechLen * 0.56]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, 24);
  barrelGeo.rotateX(Math.PI * 0.5);
  const barrelMesh = markNamedPart(makeMesh('cannon_hollow_barrel', barrelGeo, matBody));
  recoilPivot.add(barrelMesh);
  barrelGeo.dispose();

  // Metallic Reinforcing Bands & Muzzle Collar Rivets
  const bandSpecs = [
    ['breech', -L.breechLen * 0.62, L.rBreech * 1.07, 0.085 * S],
    ['mid', L.muzzleLen * 0.36, L.rMid * 1.00, 0.080 * S],
    ['muzzle', L.muzzleLen * 0.86, L.rMuzzle * 0.95, 0.078 * S]
  ];
  for (const [bName, bz, bRad, bLen] of bandSpecs) {
    const bGeo = makeLatheProfile([
      [bRad - 0.02 * S, -bLen * 0.5],
      [bRad + 0.026 * S, -bLen * 0.42],
      [bRad + 0.026 * S, bLen * 0.42],
      [bRad - 0.02 * S, bLen * 0.5],
      [bRad - 0.02 * S, -bLen * 0.5]
    ], 22);
    bGeo.rotateX(Math.PI * 0.5);
    const band = makeMesh(`cannon_band_${bName}`, bGeo, matTrim);
    band.position.set(0, 0, bz);
    recoilPivot.add(band);
    bGeo.dispose();
  }

  const mRivetGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rv = makeMesh(`cannon_muzzle_rivet_${i + 1}`, mRivetGeo, matTrim);
    rv.position.set(Math.cos(a) * (L.rMuzzle * 0.96), Math.sin(a) * (L.rMuzzle * 0.96), L.muzzleLen * 0.86);
    recoilPivot.add(rv);
  }
  mRivetGeo.dispose();

  // Glowing Launch Core Pivot (Inside Bore + Subtle Charge Ring)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', recoilPivot, [0, 0, -L.breechLen * 0.52], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const padGeo = makeLatheProfile([[0, 0], [L.rBore * 0.86, 0], [L.rBore * 0.82, 0.045 * S], [0, 0.045 * S]], 16);
  padGeo.rotateX(Math.PI * 0.5);
  corePivot.add(markNamedPart(makeMesh('cannon_launch_pad_core', padGeo, matGlow, false)));
  padGeo.dispose();

  const chargeRing = makeMesh('cannon_charge_ring', new THREE.TorusGeometry(L.rMid * 1.01, 0.016 * S, 8, 24), matGlow, false);
  chargeRing.position.set(0, 0, L.muzzleLen * 0.44);
  recoilPivot.add(chargeRing);

  // Top Aiming Ring Sight
  const sightStalk = makeMesh('cannon_sight_stalk', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.11 * S, 0.068 * S, 0.010 * S, 1, smoothVal)), matIron);
  sightStalk.position.set(0, L.rMuzzle * 0.94 + 0.035 * S, L.muzzleLen * 0.86);
  recoilPivot.add(sightStalk);

  const sightRing = markNamedPart(makeMesh('cannon_sight_ring', new THREE.TorusGeometry(0.088 * S, 0.015 * S, 8, 18), matTrim));
  sightRing.position.set(0, L.rMuzzle * 0.94 + 0.145 * S, L.muzzleLen * 0.86);
  recoilPivot.add(sightRing);

  const sightPip = makeMesh('cannon_sight_pip', new THREE.SphereGeometry(0.020 * S, 8, 6), matGlow, false);
  sightPip.position.set(0, L.rMuzzle * 0.94 + 0.145 * S, L.muzzleLen * 0.86);
  recoilPivot.add(sightPip);

  // Side Circus/Arcade Star Emblem Decal on Barrel Sides
  const matStarDecal = makeCanvasDecal('mat_cannon_star_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    const cx = w * 0.5;
    const cy = h * 0.44;
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? w * 0.34 : w * 0.15;
      const a = (i * Math.PI) / 5 - Math.PI * 0.5;
      const px = cx + Math.cos(a) * r;
      const py = cy + Math.sin(a) * r;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAUNCH', w * 0.5, h * 0.92, w * 0.84);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.10 });

  mountSurfaceDecal('cannon_emblem_l', barrelMesh, matStarDecal, [0.30 * S, 0.30 * S], {
    face: '+x', offsetUV: [-L.muzzleLen * 0.08, 0], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: recoilPivot
  });
  mountSurfaceDecal('cannon_emblem_r', barrelMesh, matStarDecal, [0.30 * S, 0.30 * S], {
    face: '-x', offsetUV: [L.muzzleLen * 0.08, 0], surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: recoilPivot
  });

  // 4. Sockets & Analytical Colliders
  addSocket('interior_socket', recoilPivot, [0, 0, -L.breechLen * 0.18], [0, 0, 0], {
    accepts: ['character_rider', 'pickup', 'prop_small']
  });
  addSocket('top_stack', recoilPivot, [0, L.rMid + 0.03 * S, L.muzzleLen * 0.22], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('turret_muzzle', recoilPivot, [0, 0, L.muzzleLen + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });

  addAutoCollider([plinthMesh, deckMesh], {
    name: 'col_cannon_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(barrelMesh, {
    name: 'col_cannon_barrel',
    type: 'capsule',
    axis: 'z',
    parentNode: recoilPivot,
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