// Asset: tilting_seesaw_plank | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'tilting_seesaw_plank',
  name: 'Tilting Seesaw Plank',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.9,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'physics_seesaw', 'obstacle_course', 'customizable_colorway'],
  sceneTags: ['casual', 'minigame', 'seesaw', 'obstacle', 'plank', 'tilting', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center top of the tilting seesaw plank for pickups or powerups',
    slot_1: 'Left deck end anchor on the seesaw plank for weights or pickups',
    slot_2: 'Right deck end anchor on the seesaw plank for weights or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_sunset',
      options: ['arcade_sunset', 'mint_breeze', 'neon_cyber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plankLength: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.4,
      step: 0.2
    },
    hasSideBumpers: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arcade Sunset Seesaw',
      values: { colorway: 'arcade_sunset', accentColor: '', plankLength: 3.4, hasSideBumpers: true, tiltAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Plank',
      values: { colorway: 'mint_breeze', accentColor: '', plankLength: 2.6, hasSideBumpers: false, tiltAmount: -0.4, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arena Seesaw',
      values: { colorway: 'arcade_sunset', accentColor: '#FF9E2C', plankLength: 4.4, hasSideBumpers: true, tiltAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Night Course',
      values: { colorway: 'neon_cyber', accentColor: '#00E5FF', plankLength: 3.6, hasSideBumpers: true, tiltAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Bare Balance Beam',
      values: { colorway: 'mint_breeze', accentColor: '#FF3B6B', plankLength: 3.8, hasSideBumpers: false, tiltAmount: -0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'spinning_sweeper_bar',
    'spring_bounce_pad',
    'checkered_finish_arch',
    'moving_bumper_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_sunset', 'mint_breeze', 'neon_cyber'], 'arcade_sunset');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plankLength = clamp(options.plankLength, 2.6, 4.4, 3.4);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const tiltAmount = clamp(options.tiltAmount, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, plankLength, hasSideBumpers, tiltAmount, nightMode, scale: scaleVal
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
    arcade_sunset: { primary: '#FF6B4A', trim: '#FFD166', rubber: '#323846', steel: '#B4C0CE', brass: '#D4A24C', glow: '#00E5FF' },
    mint_breeze:   { primary: '#38B89A', trim: '#FFF6E5', rubber: '#2F3944', steel: '#C2CDD8', brass: '#E2B454', glow: '#FF9E2C' },
    neon_cyber:    { primary: '#3A4668', trim: '#FF3B6B', rubber: '#232834', steel: '#9BA8BA', brass: '#7E8FA6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_sunset;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plankL = plankLength * S;
  const plankW = 1.04 * S;
  const plankH = 0.125 * S;
  const maxTiltDeg = 16;
  const maxTiltRad = (maxTiltDeg * Math.PI) / 180;
  const plinthW = 0.92 * S;
  const plinthH = 0.115 * S;
  const plinthD = plankW + 0.28 * S;
  const fulcrumY = Math.max(0.72 * S, (plankL * 0.5) * Math.sin(maxTiltRad) + 0.15 * S);
  const towerZ = plankW * 0.5 + 0.068 * S;
  const towerThick = 0.095 * S;
  const rAxle = 0.056 * S;
  const rBearing = 0.092 * S;
  const deckCenterY = rAxle + 0.048 * S + plankH * 0.5;
  const deckTopY = deckCenterY + plankH * 0.5;
  const deckBotY = deckCenterY - plankH * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, plankL, plankW, plankH, maxTiltDeg, maxTiltRad,
    plinthW, plinthH, plinthD, fulcrumY, towerZ, towerThick,
    rAxle, rBearing, deckCenterY, deckTopY, deckBotY, smooth
  });

  const matPrimary = makeMat('mat_plank_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.44, metalness: 0.04, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_plank_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_rubber_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steel_frame', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_bolts', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_emissive_accent', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_sunset;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plank_primary) matByName.mat_plank_primary.color.set(p.primary);
    if (matByName.mat_plank_trim) matByName.mat_plank_trim.color.set(p.trim);
    if (matByName.mat_rubber_grip) matByName.mat_rubber_grip.color.set(p.rubber);
    if (matByName.mat_steel_frame) matByName.mat_steel_frame.color.set(p.steel);
    if (matByName.mat_brass_bolts) matByName.mat_brass_bolts.color.set(p.brass);
    if (matByName.mat_emissive_accent) {
      matByName.mat_emissive_accent.color.set(gHex);
      setDayEmissive(matByName.mat_emissive_accent, gHex, 0.22);
      setNightEmissive(matByName.mat_emissive_accent, gHex, 1.45);
    }
  });

  // ---- 1. Stationary Fulcrum Base Pedestal ----
  const baseGroup = animGroup;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matRubber));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.048 * S, 0.16 * S, 0.012 * S, 1, 2.5));
  const boltGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`anchor_pad_${tag}`, padGeo, matSteel);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.06 * S), 0.024 * S, sz * (L.plinthD * 0.5 - 0.06 * S));
      baseGroup.add(pad);

      const bolt = makeMesh(`anchor_bolt_${tag}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.11 * S), L.plinthH + 0.008 * S, sz * (L.plinthD * 0.5 - 0.11 * S));
      baseGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const towerBotY = L.plinthH - 0.02 * S;
  const towerTopY = L.fulcrumY + L.rBearing + 0.03 * S;
  const towerH = towerTopY - towerBotY;
  const towerPts = [
    [-0.30 * S, 0],
    [0.30 * S, 0],
    [0.145 * S, towerH * 0.84],
    [0.095 * S, towerH],
    [-0.095 * S, towerH],
    [-0.145 * S, towerH * 0.84]
  ];
  const towerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(towerPts, L.towerThick, 0.014 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2
  }));

  const bearingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.025 * S],
    [L.rBearing, -0.025 * S],
    [L.rBearing + 0.012 * S, -0.008 * S],
    [L.rBearing + 0.012 * S, 0.032 * S],
    [L.rBearing * 0.78, 0.044 * S],
    [0, 0.044 * S]
  ], 18));

  const hubCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rAxle * 0.92, 0],
    [L.rAxle * 0.92, 0.022 * S],
    [L.rAxle * 0.52, 0.034 * S],
    [0, 0.034 * S]
  ], 14));

  const statusRingGeo = new THREE.TorusGeometry(L.rBearing * 0.86, 0.013 * S, 8, 20);

  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    const tower = markNamedPart(makeMesh(`fulcrum_tower_${sideTag}`, towerGeo, matSteel));
    tower.position.set(0, towerBotY, sz * L.towerZ);
    baseGroup.add(tower);

    const collar = makeMesh(`bearing_cap_${sideTag}`, bearingGeo, matBrass);
    collar.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    collar.position.set(0, L.fulcrumY, sz * (L.towerZ + L.towerThick * 0.42));
    baseGroup.add(collar);

    const cap = makeMesh(`hub_bolt_${sideTag}`, hubCapGeo, matSteel);
    cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    cap.position.set(0, L.fulcrumY, sz * (L.towerZ + L.towerThick * 0.42 + 0.038 * S));
    baseGroup.add(cap);

    const ring = makeMesh(`status_ring_${sideTag}`, statusRingGeo, matGlow, false);
    ring.position.set(0, L.fulcrumY, sz * (L.towerZ + L.towerThick * 0.42 + 0.044 * S));
    baseGroup.add(ring);

    for (const sx of [-1, 1]) {
      const bTag = `${sideTag}_${sx > 0 ? 'l' : 'r'}`;
      makeStrutBetween(
        `base_brace_${bTag}`,
        [sx * (L.plinthW * 0.36), L.plinthH - 0.01 * S, sz * (L.towerZ - 0.02 * S)],
        [sx * 0.14 * S, L.fulcrumY - 0.12 * S, sz * L.towerZ],
        [0.026 * S, 0.022 * S],
        matSteel,
        { embed: 0.018 * S, radialSeg: 8, parent: baseGroup }
      );
    }
  }
  towerGeo.dispose();
  bearingGeo.dispose();
  hubCapGeo.dispose();
  statusRingGeo.dispose();

  const tieBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.075 * S, L.towerZ * 2.0, 0.014 * S, 1, 2.4));
  const tieBeam = markNamedPart(makeMesh('base_tie_beam', tieBeamGeo, matSteel));
  tieBeam.position.set(0, L.plinthH + 0.095 * S, 0);
  baseGroup.add(tieBeam);
  tieBeamGeo.dispose();

  const axleHalfSpan = L.towerZ + L.towerThick * 0.48;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfSpan],
    [L.rAxle, -axleHalfSpan],
    [L.rAxle, axleHalfSpan],
    [0, axleHalfSpan]
  ], 16);
  const axleMesh = markNamedPart(makeMesh('fulcrum_axle', axleGeo, matSteel));
  axleMesh.rotation.x = Math.PI * 0.5;
  axleMesh.position.set(0, L.fulcrumY, 0);
  baseGroup.add(axleMesh);
  axleGeo.dispose();

  // ---- 2. Tilting Seesaw Plank Assembly (Zeroed Rest Pose) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
    role: 'seesaw_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-L.maxTiltDeg, L.maxTiltDeg] },
    defaultOpenRatio: 0
  }));

  const leverTiltOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', {
    rot: [0, 0, -tiltAmount * L.maxTiltRad]
  });

  const saddlePts = [
    [-0.14 * S, -L.rAxle * 0.45],
    [0.14 * S, -L.rAxle * 0.45],
    [0.24 * S, L.deckBotY + 0.025 * S],
    [-0.24 * S, L.deckBotY + 0.025 * S]
  ];
  const saddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(saddlePts, L.plankW * 0.78, 0.014 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const saddleMesh = markNamedPart(makeMesh('plank_saddle', saddleGeo, matBrass));
  saddleMesh.position.set(0, 0, 0);
  leverTiltOffset.add(saddleMesh);
  saddleGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankL, L.plankH, L.plankW, 0.028 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('seesaw_plank_deck', deckGeo, matPrimary));
  deckMesh.position.set(0, L.deckCenterY, 0);
  leverTiltOffset.add(deckMesh);
  deckGeo.dispose();

  const treadW = L.plankL * 0.34;
  const treadD = L.plankW * 0.78;
  const treadH = 0.026 * S;
  const treadGeo = makeRecessedPanel(treadW, treadH, treadD, 0.036 * S, 0.012 * S, 0.008 * S, { upAxis: '+y' });
  for (const sx of [-1, 1]) {
    const tread = markNamedPart(makeMesh(`tread_bay_${sx > 0 ? 'l' : 'r'}`, treadGeo, matRubber));
    tread.position.set(sx * (L.plankL * 0.285), L.deckTopY + 0.004 * S, 0);
    leverTiltOffset.add(tread);
  }
  treadGeo.dispose();

  const centerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.plankH + 0.018 * S, L.plankW + 0.018 * S, 0.014 * S, 1, 2.5));
  const centerBand = markNamedPart(makeMesh('center_balance_plate', centerBandGeo, matBrass));
  centerBand.position.set(0, L.deckCenterY, 0);
  leverTiltOffset.add(centerBand);
  centerBandGeo.dispose();

  const rRivet = 0.016 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`center_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matSteel);
      rivet.position.set(sx * 0.075 * S, L.deckTopY + 0.010 * S, sz * (L.plankW * 0.42));
      leverTiltOffset.add(rivet);
    }
  }
  rivetGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plankL * 0.86, 0.044 * S, 0.064 * S, 0.010 * S, 1, 2.4));
  for (const sz of [-1, 1]) {
    const spine = makeMesh(`under_spine_${sz > 0 ? 'f' : 'b'}`, spineGeo, matSteel);
    spine.position.set(0, L.deckBotY - 0.012 * S, sz * (L.plankW * 0.30));
    leverTiltOffset.add(spine);
  }
  spineGeo.dispose();

  // ---- 3. Surface Decals (Top Chevrons + Front/Back Side Arcade Stripes) ----
  const matChevronDecal = makeCanvasDecal('mat_plank_chevron_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFD166';
    for (let i = 0; i < 3; i++) {
      const ox = 28 + i * 68;
      ctx2d.beginPath();
      ctx2d.moveTo(ox, h * 0.16);
      ctx2d.lineTo(ox + 34, h * 0.16);
      ctx2d.lineTo(ox + 64, h * 0.5);
      ctx2d.lineTo(ox + 34, h * 0.84);
      ctx2d.lineTo(ox, h * 0.84);
      ctx2d.lineTo(ox + 30, h * 0.5);
      ctx2d.closePath();
      ctx2d.fill();
    }
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.05 });

  for (const sx of [-1, 1]) {
    mountSurfaceDecal(`plank_chevron_${sx > 0 ? 'l' : 'r'}`, deckMesh, matChevronDecal, [treadW * 0.68, treadD * 0.56], {
      face: '+y',
      offsetUV: [sx * (L.plankL * 0.285), 0],
      rollDeg: sx > 0 ? 0 : 180,
      surfaceOffset: 0.012 * S,
      parent: leverTiltOffset
    });
  }

  const matSideDecal = makeCanvasDecal('mat_plank_side_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(10, 12, w - 20, h - 24);
    ctx2d.fillStyle = '#FFD166';
    for (let x = -h; x < w; x += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 12);
      ctx2d.lineTo(x + 24, h - 12);
      ctx2d.lineTo(x + 56, 12);
      ctx2d.lineTo(x + 32, 12);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(w * 0.32, 16, w * 0.36, h - 32);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.32, 16, w * 0.36, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALANCE', w * 0.5, h * 0.52, w * 0.32);
  }, { width: 512, height: 128, roughness: 0.45, metalness: 0.08 });

  for (const [fName, face] of [['f', '+z'], ['b', '-z']]) {
    mountSurfaceDecal(`plank_side_decal_${fName}`, deckMesh, matSideDecal, [L.plankL * 0.62, L.plankH * 0.68], {
      face,
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: leverTiltOffset
    });
  }

  // ---- 4. Optional Structure: Side Bumper Rails, Shock Stoppers & End Beacons ----
  if (hasSideBumpers) {
    const railH = 0.082 * S;
    const rRail = 0.024 * S;
    const railInnerX = 0.24 * S;
    const railOuterX = L.plankL * 0.5 - 0.14 * S;
    const railZ = L.plankW * 0.5 - 0.042 * S;

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const railGeo = makeTaperedTube([
          [sx * railInnerX, L.deckTopY - 0.012 * S, sz * railZ],
          [sx * (railInnerX + 0.04 * S), L.deckTopY + railH, sz * railZ],
          [sx * (railOuterX - 0.04 * S), L.deckTopY + railH, sz * railZ],
          [sx * railOuterX, L.deckTopY - 0.012 * S, sz * railZ]
        ], rRail, 16, 10, { profile: 'round', capEnds: true });
        const railMesh = makeMesh(`side_curb_${tag}`, railGeo, matTrim);
        leverTiltOffset.add(railMesh);
        railGeo.dispose();

        const midX = sx * ((railInnerX + railOuterX) * 0.5);
        makeStrutBetween(
          `curb_post_${tag}`,
          [midX, L.deckTopY - 0.014 * S, sz * railZ],
          [midX, L.deckTopY + railH - 0.008 * S, sz * railZ],
          [0.018 * S, 0.016 * S],
          matSteel,
          { embed: 0.01 * S, radialSeg: 8, parent: leverTiltOffset }
        );
      }
    }

    const rBumper = 0.072 * S;
    const bumperGeo = makeLatheProfile([
      [0, -0.075 * S],
      [rBumper * 0.72, -0.075 * S],
      [rBumper * 0.86, -0.048 * S],
      [rBumper * 0.78, -0.036 * S],
      [rBumper, -0.016 * S],
      [rBumper, 0.018 * S],
      [0, 0.018 * S]
    ], 14);
    const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.24 * S, 0.008 * S, 1, 2.4));
    const beaconLensGeo = makeRoundedBox(0.022 * S, 0.036 * S, 0.17 * S, 0.006 * S, 1, 2.2);

    for (const sx of [-1, 1]) {
      const sTag = sx > 0 ? 'l' : 'r';
      const bumper = markNamedPart(makeMesh(`shock_bumper_${sTag}`, bumperGeo, matRubber));
      bumper.position.set(sx * (L.plankL * 0.5 - 0.22 * S), L.deckBotY, 0);
      leverTiltOffset.add(bumper);

      const housing = makeMesh(`end_beacon_frame_${sTag}`, beaconHousingGeo, matSteel);
      housing.position.set(sx * (L.plankL * 0.5 + 0.006 * S), L.deckCenterY, 0);
      leverTiltOffset.add(housing);

      const lens = makeMesh(`end_beacon_${sTag}`, beaconLensGeo, matGlow, false);
      lens.position.set(sx * (L.plankL * 0.5 + 0.018 * S), L.deckCenterY, 0);
      leverTiltOffset.add(lens);
    }
    bumperGeo.dispose();
    beaconHousingGeo.dispose();
    beaconLensGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('top_stack', leverTiltOffset, [0, L.deckTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', leverTiltOffset, [-L.plankL * 0.34, L.deckTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', leverTiltOffset, [L.plankL * 0.34, L.deckTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([plinthMesh, tieBeam, axleMesh], {
    name: 'col_fulcrum_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(leverTiltOffset, {
    name: 'col_seesaw_plank',
    type: 'box',
    parentNode: leverTiltOffset,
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