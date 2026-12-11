// Asset: balance_seesaw_plank | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (lever_pivot Z-roll fulcrum)
// Design: Stylized arcade balance seesaw obstacle with A-frame fulcrum, bearings, tread deck & night LEDs

export const meta = {
  id: 'balance_seesaw_plank',
  name: 'Balance Seesaw Plank',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.8,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_obstacle', 'balance_seesaw', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'obstacle', 'seesaw', 'balance', 'plank', 'playground', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center balance point atop the seesaw plank for pickups or markers',
    slot_1: 'Left end (+X) deck zone for character landing, pickups, or counterweights',
    slot_2: 'Right end (-X) deck zone for character landing, pickups, or counterweights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_coral',
      options: ['arcade_coral', 'sunny_wood', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankLength: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.4,
      max: 4.0,
      step: 0.2
    },
    hasSideRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Coral Seesaw',
      values: { colorway: 'arcade_coral', accentColor: '', plankLength: 3.2, hasSideRails: true, tiltAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Timber Beam',
      values: { colorway: 'sunny_wood', accentColor: '', plankLength: 2.4, hasSideRails: false, tiltAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gauntlet Seesaw',
      values: { colorway: 'arcade_coral', accentColor: '', plankLength: 4.0, hasSideRails: true, tiltAmount: -0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Course',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', plankLength: 3.4, hasSideRails: true, tiltAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Rail-Free Plank',
      values: { colorway: 'sunny_wood', accentColor: '#FF9E2C', plankLength: 3.6, hasSideRails: false, tiltAmount: -0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'spinning_bumper_bar',
    'spring_bounce_pad',
    'finish_line_archway',
    'pendulum_wrecking_ball'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_coral', 'sunny_wood', 'neon_cyber'], 'arcade_coral');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankLength = clamp(options.plankLength, 2.4, 4.0, 3.2);
  const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, plankLength, hasSideRails, tiltAmount, nightMode, scale: scaleVal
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
    arcade_coral: { plank: '#F2A65A', base: '#3E4858', trim: '#E84A5F', rail: '#2F80ED', metal: '#B8C4D0', rubber: '#2C313A', glow: '#00E5FF' },
    sunny_wood:   { plank: '#A87444', base: '#5A6470', trim: '#D4A24C', rail: '#3B8C5A', metal: '#C4CCD4', rubber: '#32363E', glow: '#FF9E2C' },
    neon_cyber:   { plank: '#374050', base: '#252B36', trim: '#FF3B6B', rail: '#6C4CE6', metal: '#9AA8B8', rubber: '#1F242D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_coral;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plankLen = plankLength * S;
  const halfLen = plankLen * 0.5;
  const plankW = 0.78 * S;
  const plankH = 0.13 * S;
  const maxTiltDeg = 22;
  const maxTiltRad = (maxTiltDeg * Math.PI) / 180;
  const tiltRad = -tiltAmount * maxTiltRad;

  const baseH = 0.11 * S;
  const baseW = 1.06 * S;
  const baseD = plankW + 0.42 * S;
  const fulcrumH = Math.max(0.68 * S, halfLen * Math.sin(maxTiltRad) + plankH * 0.8 + 0.14 * S);
  const stanchionZ = plankW * 0.5 + 0.10 * S;
  const stanchionThick = 0.095 * S;
  const rAxle = 0.052 * S;
  const rBearing = 0.115 * S;
  const deckOffsetY = 0.125 * S;
  const deckTopY = deckOffsetY + plankH * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.32);

  const L = strictLayout({
    S, plankLen, halfLen, plankW, plankH, maxTiltDeg, maxTiltRad, tiltRad,
    baseH, baseW, baseD, fulcrumH, stanchionZ, stanchionThick,
    rAxle, rBearing, deckOffsetY, deckTopY, smooth
  });

  const matPlank = makeMat('mat_seesaw_plank', 'wood_natural', {
    color: pal.plank, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matBase = makeMat('mat_seesaw_base', 'stone_mineral', {
    color: pal.base, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_seesaw_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.06
  });
  const matRail = makeMat('mat_seesaw_rail', 'primary_surface', {
    color: pal.rail, roughness: 0.42, metalness: 0.06
  });
  const matMetal = makeMat('mat_seesaw_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_seesaw_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_seesaw_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_coral;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seesaw_plank) matByName.mat_seesaw_plank.color.set(p.plank);
    if (matByName.mat_seesaw_base) matByName.mat_seesaw_base.color.set(p.base);
    if (matByName.mat_seesaw_trim) matByName.mat_seesaw_trim.color.set(p.trim);
    if (matByName.mat_seesaw_rail) matByName.mat_seesaw_rail.color.set(p.rail);
    if (matByName.mat_seesaw_metal) matByName.mat_seesaw_metal.color.set(p.metal);
    if (matByName.mat_seesaw_rubber) matByName.mat_seesaw_rubber.color.set(p.rubber);
    if (matByName.mat_seesaw_glow) {
      matByName.mat_seesaw_glow.color.set(gHex);
      setDayEmissive(matByName.mat_seesaw_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_seesaw_glow, gHex, 1.45);
    }
  });

  // --- Fulcrum Base Plinth & Grounded Feet ---
  const baseFootH = 0.032 * S;
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, { segments: 2, smoothness: L.smooth, taper: 0.94 });
  const plinthMesh = markNamedPart(makeMesh('fulcrum_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, baseFootH + L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = makeRoundedBox(0.18 * S, baseFootH, 0.18 * S, 0.012 * S, { segments: 2, smoothness: 2.3 });
  const anchorBoltGeo = new THREE.SphereGeometry(0.020 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.11 * S);
      const fz = sz * (L.baseD * 0.5 - 0.11 * S);
      const pad = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, baseFootH * 0.5, fz);
      animGroup.add(pad);

      const bolt = makeMesh(`base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matMetal);
      bolt.position.set(fx, baseFootH + L.baseH + 0.004 * S, fz);
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  anchorBoltGeo.dispose();

  // --- Front & Back Plinth Emblem Decals ---
  const matPlinthDecal = makeCanvasDecal('mat_fulcrum_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 16, 0);
      ctx2d.lineTo(x - 4, h);
      ctx2d.lineTo(x - 20, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(28, 18, w - 56, h - 36);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 22, w - 64, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALANCE', w * 0.5, h * 0.5 + 2, w - 88);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.10 });

  mountSurfaceDecal('fulcrum_front_badge', plinthMesh, matPlinthDecal, [0.46 * S, 0.075 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('fulcrum_back_badge', plinthMesh, matPlinthDecal, [0.46 * S, 0.075 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- A-Frame Fulcrum Stanchions, Cross-Ties & Pillow-Block Bearings ---
  const stanBaseY = baseFootH + L.baseH - 0.015 * S;
  const stanTopY = L.fulcrumH + 0.02 * S;
  const aFramePts = [
    [-0.36 * S, stanBaseY],
    [0.36 * S, stanBaseY],
    [0.14 * S, stanTopY],
    [-0.14 * S, stanTopY]
  ];
  const aFrameHole = [
    [-0.14 * S, stanBaseY + 0.09 * S],
    [0.14 * S, stanBaseY + 0.09 * S],
    [0.065 * S, stanTopY - 0.16 * S],
    [-0.065 * S, stanTopY - 0.16 * S]
  ];
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(aFramePts, L.stanchionThick, 0.014 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, holes: [aFrameHole]
  }));

  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.055 * S],
    [L.rBearing, -0.055 * S],
    [L.rBearing * 1.06, -0.032 * S],
    [L.rBearing * 1.06, 0.032 * S],
    [L.rBearing * 0.86, 0.055 * S],
    [0, 0.055 * S]
  ], 20));
  const hubGlowGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rBearing * 0.52, -0.012 * S],
    [L.rBearing * 0.44, 0.018 * S],
    [0, 0.018 * S]
  ], 16);

  for (const sz of [-1, 1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const stan = markNamedPart(makeMesh(`fulcrum_stanchion_${tag}`, stanchionGeo, matTrim));
    stan.position.set(0, 0, sz * L.stanchionZ);
    animGroup.add(stan);

    const bearing = markNamedPart(makeMesh(`fulcrum_bearing_${tag}`, bearingGeo, matMetal));
    bearing.rotation.x = Math.PI * 0.5;
    bearing.position.set(0, L.fulcrumH, sz * (L.stanchionZ + 0.012 * S));
    animGroup.add(bearing);

    const hubCap = makeMesh(`fulcrum_hub_glow_${tag}`, hubGlowGeo, matGlow, false);
    hubCap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    hubCap.position.set(0, L.fulcrumH, sz * (L.stanchionZ + 0.064 * S));
    animGroup.add(hubCap);
  }
  stanchionGeo.dispose();
  bearingGeo.dispose();
  hubGlowGeo.dispose();

  // Cross-tie beam & diagonal braces bridging front and rear stanchions
  const tieGeo = makeRoundedBox(0.24 * S, 0.075 * S, L.stanchionZ * 2 - 0.04 * S, 0.014 * S, { segments: 2, smoothness: 2.3 });
  const tieMesh = makeMesh('fulcrum_cross_tie', tieGeo, matBase);
  tieMesh.position.set(0, stanBaseY + 0.13 * S, 0);
  animGroup.add(tieMesh);
  tieGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `fulcrum_brace_${side}`,
      [sx * 0.40 * S, baseFootH + L.baseH - 0.01 * S, 0],
      [sx * 0.16 * S, L.fulcrumH - 0.16 * S, 0],
      [0.032 * S, 0.026 * S],
      matMetal,
      { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
    );
  }

  // Stationary Rubberized Base Shoulder Bump Stops
  const stopGeo = makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.062 * S, 0.055 * S],
    [0.052 * S, 0.075 * S],
    [0, 0.078 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const stop = makeMesh(`base_bump_stop_${sx > 0 ? 'l' : 'r'}`, stopGeo, matRubber);
    stop.position.set(sx * (L.baseW * 0.5 - 0.14 * S), baseFootH + L.baseH - 0.008 * S, 0);
    animGroup.add(stop);
  }
  stopGeo.dispose();

  // Central Fulcrum Axle Shaft spanning both bearings
  const axleHalfZ = L.stanchionZ + 0.055 * S;
  const axleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -axleHalfZ],
    [L.rAxle, -axleHalfZ],
    [L.rAxle, axleHalfZ],
    [0, axleHalfZ]
  ], 16));
  const axleMesh = markNamedPart(makeMesh('fulcrum_axle_shaft', axleGeo, matMetal));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.fulcrumH, 0);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // --- Articulated Seesaw Plank (Zeroed lever_pivot + Preview Offset Sink) ---
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumH, 0], {
    role: 'seesaw_fulcrum',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxTiltDeg, L.maxTiltDeg] },
    defaultOpenRatio: tiltAmount
  }));
  const plankOffset = makeOffsetGroup(leverPivot, 'plank_tilt_offset', { rot: [0, 0, L.tiltRad] });

  // Main Sculpted Plank Deck
  const deckGeo = makeRoundedBox(L.plankLen, L.plankH, L.plankW, 0.028 * S, { segments: 2, smoothness: L.smooth });
  const deckMesh = markNamedPart(makeMesh('seesaw_plank_deck', deckGeo, matPlank));
  deckMesh.position.set(0, L.deckOffsetY, 0);
  plankOffset.add(deckMesh);
  deckGeo.dispose();

  // Underside Box-Girder Spine & Central Fulcrum Saddle Clamp
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankLen * 0.84, 0.068 * S, L.plankW * 0.42, 0.014 * S, { segments: 2, smoothness: 2.4 }));
  const spineMesh = markNamedPart(makeMesh('plank_under_spine', spineGeo, matBase));
  spineMesh.position.set(0, L.deckOffsetY - L.plankH * 0.5 - 0.024 * S, 0);
  plankOffset.add(spineMesh);
  spineGeo.dispose();

  const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, L.plankW * 0.84, 0.018 * S, { segments: 2, smoothness: 2.4 }));
  const saddleMesh = markNamedPart(makeMesh('plank_fulcrum_saddle', saddleGeo, matMetal));
  saddleMesh.position.set(0, 0.012 * S, 0);
  plankOffset.add(saddleMesh);
  saddleGeo.dispose();

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `plank_gusset_${side}`,
      [sx * 0.14 * S, -0.02 * S, 0],
      [sx * (L.halfLen * 0.52), L.deckOffsetY - L.plankH * 0.5 - 0.02 * S, 0],
      [0.026 * S, 0.022 * S],
      matMetal,
      { embed: 0.022 * S, radialSeg: 10, parent: plankOffset }
    );
  }

  // Center Balance Graphic Decal on Top Surface
  const matDeckDecal = makeCanvasDecal('mat_plank_center_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(37, 43, 54, 0.88)';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 42, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#252B36';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#F2B83B';
    for (const dir of [-1, 1]) {
      const cx = w * 0.5 + dir * 135;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + dir * 45, h * 0.5);
      ctx2d.lineTo(cx - dir * 18, h * 0.5 - 42);
      ctx2d.lineTo(cx - dir * 18, h * 0.5 + 42);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.05 });

  mountSurfaceDecal('plank_center_gauge', deckMesh, matDeckDecal, [0.92 * S, L.plankW * 0.72], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: plankOffset
  });

  // Anti-Slip Rubber Tread Slats along Left & Right Wings
  const treadGeo = makeRoundedBox(0.10 * S, 0.018 * S, L.plankW * 0.78, 0.006 * S, { segments: 1, smoothness: 2.2 });
  const treadCountPerSide = Math.max(3, Math.round((L.halfLen - 0.58 * S) / (0.28 * S)));
  for (const sx of [-1, 1]) {
    for (let i = 0; i < treadCountPerSide; i++) {
      const t = (i + 0.5) / treadCountPerSide;
      const tx = sx * (0.56 * S + t * (L.halfLen - 0.74 * S));
      const tread = makeMesh(`plank_tread_${sx > 0 ? 'l' : 'r'}_${i + 1}`, treadGeo, matRubber);
      tread.position.set(tx, L.deckTopY + 0.006 * S, 0);
      plankOffset.add(tread);
    }
  }
  treadGeo.dispose();

  // Chunky End Cap Bumpers & Underside Rubber Impact Pods
  const endCapGeo = makeRoundedBox(0.11 * S, L.plankH + 0.024 * S, L.plankW + 0.028 * S, 0.024 * S, { segments: 2, smoothness: L.smooth });
  const podGeo = makeLatheProfile([
    [0, 0],
    [0.062 * S, 0],
    [0.072 * S, 0.032 * S],
    [0.056 * S, 0.072 * S],
    [0, 0.076 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const endCap = markNamedPart(makeMesh(`plank_end_bumper_${side}`, endCapGeo, matTrim));
    endCap.position.set(sx * (L.halfLen - 0.02 * S), L.deckOffsetY, 0);
    plankOffset.add(endCap);

    for (const sz of [-1, 1]) {
      const pod = makeMesh(`plank_impact_pod_${side}_${sz > 0 ? 'f' : 'b'}`, podGeo, matRubber);
      pod.rotation.x = Math.PI;
      pod.position.set(sx * (L.halfLen - 0.18 * S), L.deckOffsetY - L.plankH * 0.5 + 0.008 * S, sz * (L.plankW * 0.28));
      plankOffset.add(pod);
    }
  }
  endCapGeo.dispose();
  podGeo.dispose();

  // Localized Night-Reactive Balance LED Strips on Plank Front & Back Edges
  const ledStripGeo = makeRoundedBox(L.plankLen * 0.72, 0.026 * S, 0.018 * S, 0.006 * S, { segments: 1, smoothness: 2.2 });
  for (const sz of [-1, 1]) {
    const led = makeMesh(`plank_edge_led_${sz > 0 ? 'f' : 'b'}`, ledStripGeo, matGlow, false);
    led.position.set(0, L.deckOffsetY, sz * (L.plankW * 0.5 + 0.004 * S));
    plankOffset.add(led);
  }
  ledStripGeo.dispose();

  // Optional Raised Side Curb Guardrails & Standoffs (Structure Knob)
  if (hasSideRails) {
    const railLen = L.plankLen - 0.24 * S;
    const railH = 0.056 * S;
    const railD = 0.054 * S;
    const railY = L.deckTopY + 0.052 * S;
    const railGeo = makeRoundedBox(railLen, railH, railD, 0.016 * S, { segments: 2, smoothness: L.smooth });
    const postPositions = [-railLen * 0.42, -railLen * 0.15, railLen * 0.15, railLen * 0.42];

    for (const sz of [-1, 1]) {
      const tag = sz > 0 ? 'f' : 'b';
      const railZ = sz * (L.plankW * 0.5 - 0.032 * S);
      const rail = markNamedPart(makeMesh(`plank_side_rail_${tag}`, railGeo, matRail));
      rail.position.set(0, railY, railZ);
      plankOffset.add(rail);

      for (const [pIdx, px] of postPositions.entries()) {
        makeStrutBetween(
          `rail_post_${tag}_${pIdx + 1}`,
          [px, L.deckTopY - 0.012 * S, railZ],
          [px, railY, railZ],
          [0.018 * S, 0.016 * S],
          matMetal,
          { embed: 0.012 * S, radialSeg: 8, parent: plankOffset }
        );
      }
    }
    railGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('top_stack', plankOffset, [0, L.deckTopY + 0.005 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', plankOffset, [L.halfLen * 0.72, L.deckTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', plankOffset, [-L.halfLen * 0.72, L.deckTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_fulcrum_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (baseFootH + L.fulcrumH + L.rBearing) * 0.5, 0],
    halfExtents: [L.baseW * 0.5, (baseFootH + L.fulcrumH + L.rBearing) * 0.5, L.baseD * 0.5],
    layer: 'prop'
  });
  addCollider({
    name: 'col_seesaw_plank',
    type: 'box',
    parentNode: plankOffset,
    center: [0, L.deckOffsetY + (hasSideRails ? 0.03 * S : 0), 0],
    halfExtents: [L.halfLen + 0.04 * S, L.plankH * 0.5 + (hasSideRails ? 0.04 * S : 0.01 * S), L.plankW * 0.5 + 0.02 * S],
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