// Asset: swing_balls | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Overhead minigame gantry with articulated pendulum wrecking balls (hinge_mechanism).
// Supports 2–3 swinging balls, removable side bumpers, live swing phase preview, and day/night beacons.

export const meta = {
  id: 'swing_balls',
  name: 'Swing Balls Obstacle',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_obstacle', 'hazard_pendulum', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'pendulum', 'swing', 'balls', 'party', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of overhead gantry beam for mounting scoreboards, flags, or small props',
    slot_1: 'Left gantry plinth mount for hazard beacons, cones, or status VFX',
    slot_2: 'Right gantry plinth mount for hazard beacons, cones, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'cyber_volt', 'industrial_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gantryWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    ballCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 3,
      step: 1
    },
    hasSideBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingPhase: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: -1.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Party Gate',
      values: { colorway: 'arcade_coral', accentColor: '', gantryWidth: 3.2, ballCount: 3, hasSideBumpers: true, swingPhase: 0.35, nightMode: false }
    },
    compact_min: {
      label: 'Compact Twin Swing',
      values: { colorway: 'industrial_hazard', accentColor: '', gantryWidth: 2.6, ballCount: 2, hasSideBumpers: false, swingPhase: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Triple Gauntlet',
      values: { colorway: 'arcade_coral', accentColor: '#FFCA3A', gantryWidth: 4.0, ballCount: 3, hasSideBumpers: true, swingPhase: 0.75, nightMode: false }
    },
    night_or_state: {
      label: 'Neon Night Course',
      values: { colorway: 'cyber_volt', accentColor: '#00E5FF', gantryWidth: 3.4, ballCount: 3, hasSideBumpers: true, swingPhase: -0.55, nightMode: true }
    },
    alt_silhouette: {
      label: 'Twin Bumper Frame',
      values: { colorway: 'industrial_hazard', accentColor: '#FF9E2C', gantryWidth: 3.0, ballCount: 2, hasSideBumpers: true, swingPhase: 0.50, nightMode: false }
    }
  },
  relatedAssets: [
    'rotating_sweeper_bar',
    'bouncer_bumper_pad',
    'minigame_finish_arch',
    'spring_launch_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'cyber_volt', 'industrial_hazard'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gantryWidth = clamp(options.gantryWidth, 2.6, 4.0, 3.2);
  const ballCount = clampInt(options.ballCount, 2, 3, 3);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const swingPhase = clamp(options.swingPhase, -1.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, gantryWidth, ballCount, hasSideBumpers, swingPhase, nightMode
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
    arcade_coral: {
      frame: '#2F6FD6',
      ball: '#E84A5F',
      trim: '#FFCA3A',
      steel: '#B8C4D0',
      rubber: '#2E333B',
      glow: '#00E5FF',
      signBg: '#1D2B4A'
    },
    cyber_volt: {
      frame: '#3B2F63',
      ball: '#FF3B6B',
      trim: '#2ED3C6',
      steel: '#9AA8BA',
      rubber: '#232630',
      glow: '#00E5FF',
      signBg: '#16142B'
    },
    industrial_hazard: {
      frame: '#D98E2B',
      ball: '#3A414A',
      trim: '#F2C12E',
      steel: '#A6B0BC',
      rubber: '#282C34',
      glow: '#FF9E2C',
      signBg: '#23272E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const halfSpan = gantryWidth * 0.5;
  const padW = 0.62;
  const padD = 0.86;
  const padH = 0.06;
  const plinthW = 0.46;
  const plinthD = 0.64;
  const plinthH = 0.20;
  const colW = 0.26;
  const colD = 0.28;
  const gantryH = 3.10;
  const beamH = 0.28;
  const beamD = 0.34;
  const beamY = gantryH - beamH * 0.5;
  const colBotY = padH + plinthH - 0.015;
  const colTopY = beamY - beamH * 0.5 + 0.02;
  const colH = colTopY - colBotY;
  const innerClearW = gantryWidth - colW - 0.24;
  const ballSpacing = Math.min(0.96, innerClearW / ballCount);
  const rBall = Math.min(0.34, ballSpacing * 0.39);
  const pivotY = beamY - beamH * 0.5 - 0.06;
  const armLen = 1.94;
  const rRod = 0.036;
  const rPin = 0.028;
  const rBeacon = 0.072;
  const rMedallion = rBall * 0.42;
  const maxSwingRad = 54 * Math.PI / 180;

  const L = strictLayout({
    gantryWidth, halfSpan, padW, padD, padH, plinthW, plinthD, plinthH,
    colW, colD, gantryH, beamH, beamD, beamY, colBotY, colTopY, colH,
    innerClearW, ballSpacing, rBall, pivotY, armLen, rRod, rPin,
    rBeacon, rMedallion, maxSwingRad, ballCount, hasSideBumpers: hasSideBumpers ? 1 : 0
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matFrame = makeMat('mat_swing_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matBall = makeMat('mat_swing_ball', 'cloth_accent', {
    color: pal.ball, roughness: 0.42, metalness: 0.04, microTexture: true, microKind: 'rubber', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_swing_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.50, metalness: 0.04, aoMode: 'warm'
  });
  const matSteel = makeMat('mat_swing_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_swing_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_swing_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_swing_glass', 'glass_clear', {
    color: '#D8F4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });

  const matHeaderDecal = makeCanvasDecal('mat_swing_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.signBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    for (let i = -2; i < 12; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 52, 0);
      ctx2d.lineTo(i * 52 + 24, 0);
      ctx2d.lineTo(i * 52 + 8, 22);
      ctx2d.lineTo(i * 52 - 16, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(i * 52, h - 22);
      ctx2d.lineTo(i * 52 + 24, h - 22);
      ctx2d.lineTo(i * 52 + 8, h);
      ctx2d.lineTo(i * 52 - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 26, w - 20, h - 52);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SWING ZONE', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.32,
    nightUseAccent: true
  });

  const matChevronDecal = makeCanvasDecal('mat_swing_chevron_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.rubber;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.trim;
    for (let i = -2; i < 8; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, i * 44);
      ctx2d.lineTo(w, i * 44 + 34);
      ctx2d.lineTo(w, i * 44 + 54);
      ctx2d.lineTo(0, i * 44 + 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
  }, { width: 128, height: 256, roughness: 0.46, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_swing_frame) matByName.mat_swing_frame.color.set(p.frame);
    if (matByName.mat_swing_ball) matByName.mat_swing_ball.color.set(p.ball);
    if (matByName.mat_swing_trim) matByName.mat_swing_trim.color.set(p.trim);
    if (matByName.mat_swing_steel) matByName.mat_swing_steel.color.set(p.steel);
    if (matByName.mat_swing_rubber) matByName.mat_swing_rubber.color.set(p.rubber);
    if (matByName.mat_swing_glow) {
      matByName.mat_swing_glow.color.set(gHex);
      setDayEmissive(matByName.mat_swing_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_swing_glow, gHex, 1.45);
    }
    if (matByName.mat_swing_header_decal) {
      setDayEmissive(matByName.mat_swing_header_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_swing_header_decal, gHex, 0.32);
    }
  });

  // ---- Primary Gantry Structure: Plinths, Columns & Buttresses ----
  const padGeo = makeRoundedBox(L.padW, L.padH, L.padD, 0.018, 2, smooth);
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024, 2, smooth, 0.88));
  const boltGeo = new THREE.SphereGeometry(0.024, 8, 6);
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.0, 0.0], [0.22, 0.0], [0.22, 0.08], [0.05, 0.44], [0.0, 0.44]],
    0.09, 0.012, { axis: 'x', cornerRadius: 0.012, bevelSegments: 1 }
  ));
  const colGeo = makeRoundedBox(L.colW, L.colH, L.colD, 0.042, 2, smooth, 0.94);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.044, 0.085, L.colD + 0.044, 0.016, 2, smooth));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW + 0.08, 0.09, L.beamD + 0.06, 0.022, 2, smooth));
  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.18, 0], [L.rBeacon * 1.12, 0.045], [L.rBeacon * 0.92, 0.065], [0, 0.065]
  ], 14);
  const beaconBulbGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.56, 0], [L.rBeacon * 0.58, 0.055], [L.rBeacon * 0.36, 0.092], [0, 0.10]
  ], 12);
  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.92, 0], [L.rBeacon * 0.94, 0.075], [L.rBeacon * 0.70, 0.135], [L.rBeacon * 0.32, 0.158], [0, 0.162]
  ], 14);
  const bumperSleeveGeo = makeLatheProfile([
    [0, 0], [0.20, 0], [0.225, 0.06], [0.225, 0.72], [0.20, 0.78], [0, 0.78]
  ], 18);
  const sideSignGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.46, 0.22, 0.010, 1, 2.6));

  const leftColNodes = [];
  const rightColNodes = [];

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const cx = sgn * L.halfSpan;
    const bucket = side === 'l' ? leftColNodes : rightColNodes;

    const pad = markNamedPart(makeMesh(`gantry_pad_${side}`, padGeo, matRubber));
    pad.position.set(cx, L.padH * 0.5, 0);
    animGroup.add(pad);
    bucket.push(pad);

    const plinth = markNamedPart(makeMesh(`gantry_plinth_${side}`, plinthGeo, matSteel));
    plinth.position.set(cx, L.padH + L.plinthH * 0.5 - 0.008, 0);
    animGroup.add(plinth);
    bucket.push(plinth);

    for (const bx of [-0.15, 0.15]) {
      for (const bz of [-0.22, 0.22]) {
        const bolt = makeMesh(`plinth_bolt_${side}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matTrim);
        bolt.position.set(cx + bx, L.padH + L.plinthH - 0.008, bz);
        animGroup.add(bolt);
      }
    }

    for (const sz of [-1, 1]) {
      const buttress = makeMesh(`gantry_buttress_${side}_${sz > 0 ? 'f' : 'b'}`, buttressGeo, matFrame);
      buttress.position.set(cx, L.padH + L.plinthH - 0.02, sz * (L.colD * 0.5 - 0.02));
      if (sz < 0) buttress.rotation.y = Math.PI;
      animGroup.add(buttress);
    }

    const col = markNamedPart(makeMesh(`gantry_column_${side}`, colGeo, matFrame));
    col.position.set(cx, L.colBotY + L.colH * 0.5, 0);
    animGroup.add(col);
    bucket.push(col);

    for (const [ci, cy] of [[1, 0.52], [2, 2.26]]) {
      const collar = makeMesh(`gantry_collar_${side}_${ci}`, collarGeo, matSteel);
      collar.position.set(cx, cy, 0);
      animGroup.add(collar);
    }

    const cap = makeMesh(`gantry_cap_${side}`, capGeo, matTrim);
    cap.position.set(cx, L.gantryH + 0.025, 0);
    animGroup.add(cap);
    bucket.push(cap);

    const beaconY = L.gantryH + 0.068;
    const beaconBase = makeMesh(`beacon_base_${side}`, beaconBaseGeo, matRubber);
    beaconBase.position.set(cx, beaconY, 0);
    animGroup.add(beaconBase);

    const beaconBulb = markNamedPart(makeMesh(`beacon_bulb_${side}`, beaconBulbGeo, matGlow, false));
    beaconBulb.position.set(cx, beaconY + 0.048, 0);
    animGroup.add(beaconBulb);

    const beaconDome = makeMesh(`beacon_dome_${side}`, beaconDomeGeo, matGlass, false);
    beaconDome.position.set(cx, beaconY + 0.045, 0);
    animGroup.add(beaconDome);

    if (hasSideBumpers) {
      const bumper = markNamedPart(makeMesh(`column_bumper_${side}`, bumperSleeveGeo, matTrim));
      bumper.position.set(cx, 0.68, 0);
      animGroup.add(bumper);
      bucket.push(bumper);

      const signPlate = makeMesh(`side_warning_plate_${side}`, sideSignGeo, matRubber);
      signPlate.position.set(cx + sgn * (L.colW * 0.5 + 0.020), 1.84, 0);
      animGroup.add(signPlate);

      mountSurfaceDecal(`side_chevron_${side}`, signPlate, matChevronDecal, [0.18, 0.40], {
        face: sgn > 0 ? '+x' : '-x',
        surfaceOffset: 0.0045,
        parent: animGroup
      });
    }
  }

  padGeo.dispose(); plinthGeo.dispose(); boltGeo.dispose(); buttressGeo.dispose();
  colGeo.dispose(); collarGeo.dispose(); capGeo.dispose();
  beaconBaseGeo.dispose(); beaconBulbGeo.dispose(); beaconDomeGeo.dispose();
  bumperSleeveGeo.dispose(); sideSignGeo.dispose();

  // ---- Overhead Crossbar, Gussets, Motor Housing & Header Signboards ----
  const beamW = L.gantryWidth + L.colW + 0.14;
  const beamGeo = makeRoundedBox(beamW, L.beamH, L.beamD, 0.036, 2, smooth);
  const beamMesh = markNamedPart(makeMesh('gantry_top_beam', beamGeo, matFrame));
  beamMesh.position.set(0, L.beamY, 0);
  animGroup.add(beamMesh);
  beamGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryWidth - 0.42, 0.055, 0.055, 0.012, 1, 2.5));
  for (const [ri, rz] of [[1, -0.10], [2, 0.10]]) {
    const rib = makeMesh(`beam_top_rib_${ri}`, ribGeo, matSteel);
    rib.position.set(0, L.gantryH + 0.016, rz);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    makeStrutBetween(
      `gantry_gusset_${side}`,
      [sgn * (L.halfSpan - L.colW * 0.42), L.beamY - 0.46, 0],
      [sgn * (L.halfSpan - 0.54), L.beamY - L.beamH * 0.35, 0],
      [0.038, 0.038],
      matSteel,
      { embed: 0.03, radialSeg: 8, parent: animGroup }
    );
  }

  const motorBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56, 0.18, 0.36, 0.028, 2, smooth));
  const motorBox = markNamedPart(makeMesh('gantry_motor_housing', motorBoxGeo, matSteel));
  motorBox.position.set(0, L.gantryH + 0.078, 0);
  animGroup.add(motorBox);
  motorBoxGeo.dispose();

  const louverGeo = makeRecessedPanel(0.36, 0.036, 0.22, 0.032, 0.022, 0.008, { upAxis: '+y' });
  const louver = makeMesh('motor_top_louver', louverGeo, matRubber);
  louver.position.set(0, L.gantryH + 0.168, 0);
  animGroup.add(louver);
  louverGeo.dispose();

  const headerW = Math.min(1.56, L.gantryWidth * 0.48);
  const headerH = 0.34;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, headerH, 0.048, 0.014, 1, 2.5));
  for (const [hTag, hz, faceName] of [['front', L.beamD * 0.5 + 0.022, '+z'], ['back', -(L.beamD * 0.5 + 0.022), '-z']]) {
    const headerBoard = markNamedPart(makeMesh(`gantry_header_${hTag}`, headerGeo, matRubber));
    headerBoard.position.set(0, L.beamY + 0.04, hz);
    animGroup.add(headerBoard);
    mountSurfaceDecal(`gantry_header_sign_${hTag}`, headerBoard, matHeaderDecal, [headerW * 0.90, headerH * 0.82], {
      face: faceName,
      surfaceOffset: 0.005,
      parent: animGroup
    });
  }
  headerGeo.dispose();

  // ---- Articulated Pendulum Swing Balls (hinge_mechanism) ----
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.15, 0.14, 0.010, 1, 2.6));
  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.22, 12);
  pinGeo.rotateZ(Math.PI * 0.5);

  const pivotCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.13, 0.13, 0.022, 2, smooth));
  const rodGeo = makeLatheProfile([
    [0, 0], [L.rRod * 1.45, 0], [L.rRod * 1.45, 0.10], [L.rRod, 0.14],
    [L.rRod, L.armLen * 0.42], [L.rRod * 1.65, L.armLen * 0.46],
    [L.rRod * 1.65, L.armLen * 0.56], [L.rRod, L.armLen * 0.60],
    [L.rRod, L.armLen - L.rBall * 0.84], [L.rRod * 1.65, L.armLen - L.rBall * 0.80],
    [L.rRod * 1.65, L.armLen - L.rBall * 0.68], [0, L.armLen - L.rBall * 0.68]
  ], 14);
  rodGeo.rotateX(Math.PI);

  const shackleGeo = makeLatheProfile([
    [0, 0], [L.rBall * 0.46, 0], [L.rBall * 0.44, 0.05], [L.rBall * 0.28, 0.095], [0, 0.105]
  ], 16);

  const ballProfile = [];
  const ballSegY = 16;
  for (let s = 0; s <= ballSegY; s++) {
    const theta = (s / ballSegY) * Math.PI - Math.PI * 0.5;
    const xR = Math.max(0, Math.cos(theta) * L.rBall);
    const yV = Math.sin(theta) * L.rBall;
    ballProfile.push([s === 0 || s === ballSegY ? 0 : xR, yV]);
  }
  const ballGeo = makeLatheProfile(ballProfile, 22);

  const bandGeo = makeLatheProfile([
    [L.rBall * 0.96, -0.068], [L.rBall + 0.016, -0.056],
    [L.rBall + 0.018, 0.056], [L.rBall * 0.96, 0.068]
  ], 22);

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rMedallion * 1.15, 0], [L.rMedallion * 1.06, 0.032], [0, 0.032]
  ], 16);
  bezelGeo.rotateX(Math.PI * 0.5);

  const targetGlowGeo = makeLatheProfile([
    [0, 0], [L.rMedallion * 0.78, 0], [L.rMedallion * 0.74, 0.022], [0, 0.022]
  ], 16);
  targetGlowGeo.rotateX(Math.PI * 0.5);

  for (let i = 1; i <= ballCount; i++) {
    const bx = (i - (ballCount + 1) * 0.5) * L.ballSpacing;
    const phaseSign = i % 2 === 1 ? -1 : 1;
    const previewRotX = phaseSign * swingPhase * L.maxSwingRad;

    for (const [cTag, cxOff] of [['l', 0.082], ['r', -0.082]]) {
      const cheek = makeMesh(`hinge_cheek_${i}_${cTag}`, cheekGeo, matSteel);
      cheek.position.set(bx + cxOff, L.pivotY + 0.045, 0);
      animGroup.add(cheek);
    }

    const pin = makeMesh(`hinge_pin_${i}`, pinGeo, matRubber);
    pin.position.set(bx, L.pivotY, 0);
    animGroup.add(pin);

    const pPivot = markNamedPart(mountPivotAtLocal(`pendulum_${i}_pivot`, animGroup, [bx, L.pivotY, 0], {
      role: 'pendulum_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-65, 65] },
      defaultOpenRatio: 0,
      idleMotion: { swayAmpDeg: 52, swayHz: 0.62 }
    }));

    const pOffset = makeOffsetGroup(pPivot, `pendulum_${i}_offset`, { rot: [previewRotX, 0, 0] });

    const collar = makeMesh(`pendulum_collar_${i}`, pivotCollarGeo, matTrim);
    pOffset.add(collar);

    const rod = markNamedPart(makeMesh(`pendulum_rod_${i}`, rodGeo, matSteel));
    pOffset.add(rod);

    const shackle = makeMesh(`pendulum_shackle_${i}`, shackleGeo, matSteel);
    shackle.position.set(0, -L.armLen + L.rBall * 0.90, 0);
    pOffset.add(shackle);

    const ballMesh = markNamedPart(makeMesh(`swing_ball_${i}`, ballGeo, matBall));
    ballMesh.position.set(0, -L.armLen, 0);
    pOffset.add(ballMesh);

    const band = makeMesh(`swing_ball_band_${i}`, bandGeo, matTrim);
    band.position.set(0, -L.armLen, 0);
    pOffset.add(band);

    for (const [fTag, fz] of [['f', 1], ['b', -1]]) {
      const bezel = makeMesh(`ball_bezel_${i}_${fTag}`, bezelGeo, matRubber);
      bezel.position.set(0, -L.armLen, fz * (L.rBall - 0.018));
      if (fz < 0) bezel.rotation.y = Math.PI;
      pOffset.add(bezel);

      const targetCore = makeMesh(`ball_core_${i}_${fTag}`, targetGlowGeo, matGlow, false);
      targetCore.position.set(0, -L.armLen, fz * (L.rBall + 0.008));
      if (fz < 0) targetCore.rotation.y = Math.PI;
      pOffset.add(targetCore);
    }

    addAutoCollider(ballMesh, {
      name: `col_swing_ball_${i}`,
      type: 'sphere',
      parentNode: pOffset,
      layer: 'mechanism'
    });
  }

  cheekGeo.dispose(); pinGeo.dispose(); pivotCollarGeo.dispose();
  rodGeo.dispose(); shackleGeo.dispose(); ballGeo.dispose();
  bandGeo.dispose(); bezelGeo.dispose(); targetGlowGeo.dispose();

  // ---- Sockets & Structural Colliders ----
  addSocket('top_stack', animGroup, [0, L.gantryH + 0.175, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.halfSpan, L.padH + L.plinthH, 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.halfSpan, L.padH + L.plinthH, 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(leftColNodes, { name: 'col_gantry_col_l', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(rightColNodes, { name: 'col_gantry_col_r', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider([beamMesh, motorBox], { name: 'col_gantry_beam', type: 'box', parentNode: animGroup, layer: 'prop' });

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