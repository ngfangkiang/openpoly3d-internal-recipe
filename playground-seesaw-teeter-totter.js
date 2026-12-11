// Asset: playground_seesaw_teeter_totter | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center | Direction: vinyl_chibi

export const meta = {
  id: 'playground_seesaw_teeter_totter',
  name: 'Playground Seesaw Teeter-Totter',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'kinetic_seesaw',
    'character_seating',
    'customizable_colorway'
  ],
  sceneTags: [
    'seesaw',
    'teeter_totter',
    'playground',
    'minigame',
    'park',
    'interactive',
    'prop',
    'vinyl_chibi'
  ],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point_1: 'Left rider seat anchor (+X side, facing center -X)',
    seat_point_2: 'Right rider seat anchor (-X side, facing center +X)',
    top_stack: 'Center pivot cap mount for trophy, flag, or status indicator',
    slot_1: 'Front base plinth slot for park props or minigame pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunshine_park',
      options: ['sunshine_park', 'candy_arcade', 'timber_camp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    beamLength: {
      type: 'number',
      group: 'proportion',
      default: 2.40,
      min: 1.85,
      max: 2.95,
      step: 0.05
    },
    hasSafetyBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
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
      label: 'Sunshine Park Seesaw',
      values: {
        colorway: 'sunshine_park',
        accentColor: '',
        beamLength: 2.40,
        hasSafetyBumpers: true,
        openAmount: 0.35,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Backyard Teeter',
      values: {
        colorway: 'timber_camp',
        accentColor: '',
        beamLength: 1.85,
        hasSafetyBumpers: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Carnival Seesaw',
      values: {
        colorway: 'candy_arcade',
        accentColor: '',
        beamLength: 2.95,
        hasSafetyBumpers: true,
        openAmount: 0.85,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Neon Arcade Night Tilt',
      values: {
        colorway: 'candy_arcade',
        accentColor: '#00E5FF',
        beamLength: 2.50,
        hasSafetyBumpers: true,
        openAmount: 1.0,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Woodland Camp Balance Beam',
      values: {
        colorway: 'timber_camp',
        accentColor: '#FF9E2C',
        beamLength: 2.65,
        hasSafetyBumpers: false,
        openAmount: 0.50,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'playground_merry_go_round',
    'park_wooden_bench',
    'carnival_spring_rider',
    'outdoor_sandbox_pit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunshine_park', 'candy_arcade', 'timber_camp'], 'sunshine_park');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const beamLength = clamp(options.beamLength, 1.85, 2.95, 2.40);
  const hasSafetyBumpers = options.hasSafetyBumpers !== undefined ? Boolean(options.hasSafetyBumpers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    beamLength,
    hasSafetyBumpers,
    openAmount,
    nightMode,
    scale: scaleVal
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
    sunshine_park: {
      plank: '#2F6FD6',
      frame: '#D4A24C',
      seat: '#C93B4B',
      wood: '#9C6B3F',
      hardware: '#B8C4D0',
      rubber: '#2E333B',
      plinth: '#7A828E',
      glow: '#FF9E2C'
    },
    candy_arcade: {
      plank: '#FF3B6B',
      frame: '#2F6FD6',
      seat: '#FFCA3A',
      wood: '#6E4726',
      hardware: '#D8E2EC',
      rubber: '#3A414A',
      plinth: '#525964',
      glow: '#00E5FF'
    },
    timber_camp: {
      plank: '#9C6B3F',
      frame: '#3B8C5A',
      seat: '#6E4726',
      wood: '#5A3A22',
      hardware: '#D4A24C',
      rubber: '#2E333B',
      plinth: '#7A828E',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunshine_park;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const maxTiltDeg = 16;
  const maxTiltRad = (maxTiltDeg * Math.PI) / 180;
  const previewTiltRad = (openAmount * 2.0 - 1.0) * maxTiltRad;

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    hasSafetyBumpers,
    beamL: beamLength * S,
    beamW: 0.28 * S,
    beamH: 0.068 * S,
    fulcrumY: 0.52 * S,
    plinthW: 0.78 * S,
    plinthH: 0.056 * S,
    plinthD: 0.56 * S,
    aFrameSpanX: 0.44 * S,
    aFrameSpanZ: 0.36 * S,
    rAxle: 0.044 * S,
    rBolt: 0.015 * S,
    rGrip: 0.018 * S,
    rTire: 0.135 * S,
    tireThick: 0.088 * S,
    seatX: (beamLength * 0.5 - 0.25) * S,
    seatW: 0.32 * S,
    seatH: 0.048 * S,
    seatD: 0.26 * S,
    backrestH: 0.14 * S,
    handleX: (beamLength * 0.5 - 0.52) * S,
    handleH: 0.19 * S,
    handleW: 0.24 * S,
    bumperX: (beamLength * 0.5 - 0.27) * S,
    maxTiltDeg,
    previewTiltRad
  });

  const matPlank = makeMat('mat_seesaw_plank', 'primary_surface', {
    color: pal.plank,
    roughness: colorway === 'timber_camp' ? 0.74 : 0.46,
    metalness: 0.04,
    microTexture: true,
    microKind: colorway === 'timber_camp' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_seesaw_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.38,
    hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matSeat = makeMat('mat_seesaw_seat', 'cloth_accent', {
    color: pal.seat,
    roughness: 0.68,
    metalness: 0.03,
    microTexture: true,
    microKind: 'leather'
  });
  const matWood = makeMat('mat_seesaw_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matHardware = makeMat('mat_seesaw_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_seesaw_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPlinth = makeMat('mat_seesaw_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matGlow = makeMat('mat_seesaw_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunshine_park;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_seesaw_plank) matByName.mat_seesaw_plank.color.set(p.plank);
    if (matByName.mat_seesaw_frame) matByName.mat_seesaw_frame.color.set(p.frame);
    if (matByName.mat_seesaw_seat) matByName.mat_seesaw_seat.color.set(p.seat);
    if (matByName.mat_seesaw_wood) matByName.mat_seesaw_wood.color.set(p.wood);
    if (matByName.mat_seesaw_hardware) matByName.mat_seesaw_hardware.color.set(p.hardware);
    if (matByName.mat_seesaw_rubber) matByName.mat_seesaw_rubber.color.set(p.rubber);
    if (matByName.mat_seesaw_plinth) matByName.mat_seesaw_plinth.color.set(p.plinth);
    if (matByName.mat_seesaw_glow) {
      matByName.mat_seesaw_glow.color.set(gHex);
      setDayEmissive(matByName.mat_seesaw_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_seesaw_glow, gHex, 1.45);
    }
  });

  // ---- 1. Ground Foundation Plinth & A-Frame Fulcrum Stand ----
  const baseRoot = makeGroup('seesaw_fulcrum_stand');
  animGroup.add(baseRoot);

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, L.smoothness, 0.94)
  );
  const plinthMesh = markNamedPart(makeMesh('fulcrum_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  baseRoot.add(plinthMesh);

  const matPadGeo = makeRoundedBox(L.plinthW - 0.08 * S, 0.018 * S, L.plinthD - 0.08 * S, 0.008 * S, 2, L.smoothness);
  const centerMatPad = makeMesh('fulcrum_rubber_pad', matPadGeo, matRubber);
  centerMatPad.position.set(0, L.plinthH + 0.006 * S, 0);
  baseRoot.add(centerMatPad);

  const anchorFootGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.11 * S, 0.032 * S, 0.11 * S, 0.008 * S, 1, 2.6)
  );
  const boltCapGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.15, 0.018 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.aFrameSpanX * 0.5);
      const fz = sz * (L.aFrameSpanZ * 0.5);

      const footPlate = makeMesh(`fulcrum_anchor_foot_${tag}`, anchorFootGeo, matHardware);
      footPlate.position.set(fx, L.plinthH + 0.014 * S, fz);
      baseRoot.add(footPlate);

      const bolt = makeMesh(`fulcrum_anchor_bolt_${tag}`, boltCapGeo, matHardware);
      bolt.position.set(fx + sx * 0.026 * S, L.plinthH + 0.032 * S, fz + sz * 0.026 * S);
      baseRoot.add(bolt);

      // A-Frame angled support legs converging to front/back bearing blocks outside beam width
      const topZ = sz * (L.beamW * 0.5 + 0.048 * S);
      makeStrutBetween(
        `fulcrum_leg_${tag}`,
        [fx, L.plinthH + 0.018 * S, fz],
        [0, L.fulcrumY, topZ],
        [0.034 * S, 0.028 * S],
        matFrame,
        { parent: baseRoot, embed: 0.018 * S, radialSeg: 10 }
      );
    }
  }
  anchorFootGeo.dispose();

  // Front and rear central bearing pillar housings (placed outside plank width Z so beam tilts freely)
  const bearingBlockGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.16 * S, 0.15 * S, 0.068 * S, 0.018 * S, 2, L.smoothness)
  );
  for (const sz of [-1, 1]) {
    const zSide = sz > 0 ? 'front' : 'back';
    const bz = sz * (L.beamW * 0.5 + 0.048 * S);
    const block = markNamedPart(makeMesh(`fulcrum_bearing_${zSide}`, bearingBlockGeo, matHardware));
    block.position.set(0, L.fulcrumY, bz);
    baseRoot.add(block);

    // Cross-brace between front & back A-frame legs at mid-height
    makeStrutBetween(
      `fulcrum_cross_tie_${zSide}`,
      [-L.aFrameSpanX * 0.28, L.fulcrumY * 0.54, sz * (L.aFrameSpanZ * 0.38)],
      [L.aFrameSpanX * 0.28, L.fulcrumY * 0.54, sz * (L.aFrameSpanZ * 0.38)],
      0.022 * S,
      matHardware,
      { parent: baseRoot, embed: 0.016 * S, radialSeg: 8 }
    );
  }
  bearingBlockGeo.dispose();

  // Central horizontal Z-axis fulcrum axle shaft bridging front and back bearing housings
  const axleLen = L.beamW + 0.17 * S;
  const axleGeo = makeLatheProfile(
    [
      [0, -axleLen * 0.5],
      [L.rAxle * 1.22, -axleLen * 0.5],
      [L.rAxle * 1.22, -axleLen * 0.40],
      [L.rAxle, -axleLen * 0.40],
      [L.rAxle, axleLen * 0.40],
      [L.rAxle * 1.22, axleLen * 0.40],
      [L.rAxle * 1.22, axleLen * 0.5],
      [0, axleLen * 0.5]
    ],
    14
  );
  axleGeo.rotateX(Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('fulcrum_axle_shaft', axleGeo, matHardware));
  axleMesh.position.set(0, L.fulcrumY, 0);
  baseRoot.add(axleMesh);

  // Glowing balance dial medallions on front (+Z) and back (-Z) bearing caps
  const dialCapGeo = new THREE.CylinderGeometry(L.rAxle * 0.86, L.rAxle * 0.86, 0.016 * S, 12);
  dialCapGeo.rotateX(Math.PI * 0.5);
  for (const sz of [-1, 1]) {
    const cap = makeMesh(`fulcrum_glow_hub_${sz > 0 ? 'front' : 'back'}`, dialCapGeo, matGlow, false);
    cap.position.set(0, L.fulcrumY, sz * (axleLen * 0.5 + 0.005 * S));
    baseRoot.add(cap);
  }
  dialCapGeo.dispose();

  // ---- 2. Ground Shock-Absorber Bumpers (Structure Knob: hasSafetyBumpers) ----
  if (L.hasSafetyBumpers) {
    const tireFootGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.24 * S, 0.036 * S, 0.20 * S, 0.010 * S, 2, L.smoothness)
    );
    const tireProfile = [
      [0, -L.tireThick * 0.5],
      [L.rTire * 0.88, -L.tireThick * 0.5],
      [L.rTire, -L.tireThick * 0.26],
      [L.rTire, L.tireThick * 0.26],
      [L.rTire * 0.88, L.tireThick * 0.5],
      [0, L.tireThick * 0.5]
    ];
    const tireGeo = makeLatheProfile(tireProfile, 16);
    tireGeo.rotateX(Math.PI * 0.5);

    const hubGeo = new THREE.CylinderGeometry(L.rTire * 0.42, L.rTire * 0.42, L.tireThick + 0.014 * S, 10);
    hubGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.bumperX;

      const tireBase = markNamedPart(makeMesh(`ground_bumper_base_${sideTag}`, tireFootGeo, matPlinth));
      tireBase.position.set(bx, 0.018 * S, 0);
      baseRoot.add(tireBase);

      const tireCushion = markNamedPart(makeMesh(`ground_bumper_tire_${sideTag}`, tireGeo, matRubber));
      tireCushion.position.set(bx, 0.025 * S + L.rTire * 0.72, 0);
      baseRoot.add(tireCushion);

      const tireHub = makeMesh(`ground_bumper_hub_${sideTag}`, hubGeo, matFrame);
      tireHub.position.set(bx, 0.025 * S + L.rTire * 0.72, 0);
      baseRoot.add(tireHub);
    }
    tireFootGeo.dispose();
    tireGeo.dispose();
    hubGeo.dispose();
  }

  // ---- 3. Articulated Seesaw Beam Hierarchy (Zeroed Rest Pose on lever_pivot) ----
  const leverPivot = markNamedPart(
    mountPivotAtLocal('lever_pivot', animGroup, [0, L.fulcrumY, 0], {
      role: 'seesaw_rocker',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: [-L.maxTiltDeg, L.maxTiltDeg] },
      defaultOpenRatio: openAmount
    })
  );

  // Sink preview tilt angle into makeOffsetGroup so lever_pivot stays strictly [0, 0, 0]
  const beamOffset = makeOffsetGroup(leverPivot, 'lever_tilt_offset', {
    rot: [0, 0, L.previewTiltRad]
  });

  // Main contoured plank beam
  const plankGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.beamL, L.beamH, L.beamW, 0.018 * S, 2, L.smoothness)
  );
  const plankMesh = markNamedPart(makeMesh('seesaw_main_plank', plankGeo, matPlank));
  plankMesh.position.set(0, L.beamH * 0.5 + 0.012 * S, 0);
  beamOffset.add(plankMesh);

  // Central metal fulcrum saddle clamp wrapping the beam at X = 0
  const clampW = 0.26 * S;
  const clampH = L.beamH + 0.028 * S;
  const clampD = L.beamW + 0.022 * S;
  const saddleClampGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(clampW, clampH, clampD, 0.012 * S, 2, L.smoothness)
  );
  const saddleClamp = markNamedPart(makeMesh('seesaw_center_clamp', saddleClampGeo, matHardware));
  saddleClamp.position.set(0, L.beamH * 0.5 + 0.012 * S, 0);
  beamOffset.add(saddleClamp);

  // Top luminous spirit-level indicator dome on center clamp
  const levelHousingGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.14 * S, 0.024 * S, 0.11 * S, 0.008 * S, 1, 2.5)
  );
  const levelHousing = makeMesh('seesaw_level_housing', levelHousingGeo, matFrame);
  levelHousing.position.set(0, L.beamH + 0.032 * S, 0);
  beamOffset.add(levelHousing);

  const levelGemGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.095 * S, 0.016 * S, 0.055 * S, 0.006 * S, 1, 2.4)
  );
  const levelGem = makeMesh('seesaw_level_glow_core', levelGemGeo, matGlow, false);
  levelGem.position.set(0, L.beamH + 0.044 * S, 0);
  beamOffset.add(levelGem);

  // Under-plank tapered reinforcement keel ribs (left and right of fulcrum)
  const keelPts = [
    [-L.beamL * 0.36, -0.006 * S],
    [-0.12 * S, -0.048 * S],
    [0.12 * S, -0.048 * S],
    [L.beamL * 0.36, -0.006 * S],
    [L.beamL * 0.36, 0.022 * S],
    [-L.beamL * 0.36, 0.022 * S]
  ];
  const keelGeo = bakeConvexEdgeHighlight(
    makeBeveledExtrude(keelPts, 0.056 * S, 0.006 * S, {
      axis: 'z',
      cornerRadius: 0.010 * S,
      bevelSegments: 2
    })
  );
  const underKeel = markNamedPart(makeMesh('seesaw_under_keel', keelGeo, matWood));
  underKeel.position.set(0, 0.012 * S, 0);
  beamOffset.add(underKeel);

  // ---- 4. Sculpted Rider Seats, Backrests, Grab Handles & Footrest Pegs ----
  const seatCushionGeo = makeRoundedBox(L.seatW, L.seatH, L.seatD, 0.018 * S, 2, 2.3);
  const backrestGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.046 * S, L.backrestH, L.seatD * 0.88, 0.014 * S, 2, 2.4)
  );
  const endBumperCapGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.048 * S, L.beamH + 0.016 * S, L.beamW + 0.018 * S, 0.012 * S, 2, 2.5)
  );
  const gripSleeveGeo = makeLatheProfile(
    [
      [0, -0.048 * S],
      [L.rGrip * 1.35, -0.048 * S],
      [L.rGrip * 1.25, 0.048 * S],
      [0, 0.048 * S]
    ],
    10
  );
  gripSleeveGeo.rotateX(Math.PI * 0.5);

  for (const sx of [1, -1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const seatCenterX = sx * L.seatX;
    const handleCenterX = sx * L.handleX;
    const plankTopY = L.beamH + 0.012 * S;

    // Contoured seat cushion
    const seatMesh = markNamedPart(makeMesh(`seesaw_seat_${sideTag}`, seatCushionGeo, matSeat));
    seatMesh.position.set(seatCenterX, plankTopY + L.seatH * 0.5 - 0.006 * S, 0);
    beamOffset.add(seatMesh);

    // Outer lumbar backrest bolster
    const backrestMesh = markNamedPart(makeMesh(`seesaw_backrest_${sideTag}`, backrestGeo, matSeat));
    backrestMesh.position.set(
      seatCenterX + sx * (L.seatW * 0.5 - 0.022 * S),
      plankTopY + L.seatH + L.backrestH * 0.5 - 0.014 * S,
      0
    );
    backrestMesh.rotation.z = -sx * 0.14;
    beamOffset.add(backrestMesh);

    // Protective rubber end-bumper cap at beam tip
    const tipCap = makeMesh(`seesaw_tip_cap_${sideTag}`, endBumperCapGeo, matRubber);
    tipCap.position.set(sx * (L.beamL * 0.5 - 0.018 * S), L.beamH * 0.5 + 0.012 * S, 0);
    beamOffset.add(tipCap);

    // Sculpted U-loop rider grab handle arch using makeTaperedTube
    const hHalfZ = L.handleW * 0.5;
    const hBaseY = plankTopY - 0.012 * S;
    const hTopY = plankTopY + L.handleH;
    const handleLoopPts = [
      [handleCenterX, hBaseY, -hHalfZ],
      [handleCenterX - sx * 0.015 * S, hTopY * 0.72, -hHalfZ],
      [handleCenterX - sx * 0.022 * S, hTopY, -hHalfZ * 0.55],
      [handleCenterX - sx * 0.022 * S, hTopY, hHalfZ * 0.55],
      [handleCenterX - sx * 0.015 * S, hTopY * 0.72, hHalfZ],
      [handleCenterX, hBaseY, hHalfZ]
    ];
    const handleLoopGeo = makeTaperedTube(handleLoopPts, 0.014 * S, 18, 10, {
      profile: 'round',
      capEnds: true
    });
    const handleBar = markNamedPart(makeMesh(`seesaw_handle_loop_${sideTag}`, handleLoopGeo, matHardware));
    beamOffset.add(handleBar);

    // Left/Right ribbed rubber grip sleeves on top handle bar
    for (const sz of [-1, 1]) {
      const grip = makeMesh(`seesaw_handle_grip_${sideTag}_${sz > 0 ? 'f' : 'b'}`, gripSleeveGeo, matRubber);
      grip.position.set(handleCenterX - sx * 0.020 * S, hTopY - 0.008 * S, sz * (hHalfZ * 0.52));
      beamOffset.add(grip);
    }

    // Side footrest pegs below the handle mount
    const footPegX = handleCenterX + sx * 0.04 * S;
    makeStrutBetween(
      `seesaw_foot_peg_${sideTag}`,
      [footPegX, L.beamH * 0.45 + 0.012 * S, -(L.beamW * 0.5 + 0.095 * S)],
      [footPegX, L.beamH * 0.45 + 0.012 * S, L.beamW * 0.5 + 0.095 * S],
      0.015 * S,
      matHardware,
      { parent: beamOffset, radialSeg: 8 }
    );
  }
  seatCushionGeo.dispose();
  backrestGeo.dispose();
  endBumperCapGeo.dispose();
  gripSleeveGeo.dispose();

  // ---- 5. Top-Down & Side Signage Decals (4-View Polish) ----
  const matStripeDecal = makeCanvasDecal(
    'mat_seesaw_stripe_decal',
    (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFCA3A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);

      ctx2d.fillStyle = '#FFCA3A';
      for (let i = -h; i < w; i += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(i, h - 12);
        ctx2d.lineTo(i + 20, h - 12);
        ctx2d.lineTo(i + 38, 12);
        ctx2d.lineTo(i + 18, 12);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E242B';
      ctx2d.fillRect(w * 0.25, 14, w * 0.5, h - 28);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PLAY ZONE', w * 0.5, h * 0.5, w * 0.44);
    },
    { width: 256, height: 64, roughness: 0.38, metalness: 0.15 }
  );

  mountSurfaceDecal('seesaw_front_badge', saddleClamp, matStripeDecal, [0.21 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: beamOffset
  });

  mountSurfaceDecal('seesaw_back_badge', saddleClamp, matStripeDecal, [0.21 * S, 0.048 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: beamOffset
  });

  // ---- 6. Strongly-Bound Sockets & Analytical Physics Colliders ----
  const seatSocketY = L.beamH + L.seatH + 0.008 * S;
  // seat_point_1 on +X left beam end, rotated -90° Y to face inward toward center (-X)
  addSocket('seat_point_1', beamOffset, [L.seatX, seatSocketY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup', 'vfx_status']
  });
  // seat_point_2 on -X right beam end, rotated +90° Y to face inward toward center (+X)
  addSocket('seat_point_2', beamOffset, [-L.seatX, seatSocketY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['character_rider', 'prop_small', 'pickup', 'vfx_status']
  });
  addSocket('top_stack', beamOffset, [0, L.beamH + 0.052 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.plinthH + 0.018 * S, L.plinthD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseRoot, {
    name: 'col_seesaw_fulcrum_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  addCollider({
    name: 'col_seesaw_plank_beam',
    type: 'box',
    parentNode: beamOffset,
    center: [0, L.beamH * 0.5 + 0.04 * S, 0],
    halfExtents: [L.beamL * 0.5, L.beamH * 0.85, L.beamW * 0.55],
    rot: [0, 0, 0],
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