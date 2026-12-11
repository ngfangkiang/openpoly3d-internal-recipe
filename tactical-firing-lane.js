// Asset: tactical_firing_lane | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical firing lane bay with ballistic dividers, recessed bench, control lever, motorized overhead target trolley, and bullet trap.
// Rig: hinge_mechanism (lever_pivot + prismatic target_trolley_pivot + target_hinge_pivot) | Align: bottom-only

export const meta = {
  id: 'tactical_firing_lane',
  name: 'Tactical Firing Lane',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trigger', 'interactive_range', 'customizable_colorway'],
  sceneTags: ['tactical', 'firing_lane', 'shooting_range', 'military', 'trigger', 'target', 'training'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed bench tray for magazines, ammo boxes, or tactical pickups',
    slot_1: 'Shooting bench rest for placing a ranged weapon or sidearm',
    slot_2: 'Moving silhouette target bullseye center for impact VFX or status markers',
    top_stack: 'Top center of front gantry header for auxiliary beacons or range props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_olive',
      options: ['tactical_olive', 'swat_slate', 'desert_sand']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    laneWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.25,
      max: 1.95,
      step: 0.05
    },
    hasOverheadBaffles: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    targetDistance: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      label: 'Standard Tactical Lane',
      values: {
        colorway: 'tactical_olive',
        accentColor: '',
        laneWidth: 1.55,
        hasOverheadBaffles: true,
        targetDistance: 0.65,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Open Bay',
      values: {
        colorway: 'swat_slate',
        accentColor: '',
        laneWidth: 1.25,
        hasOverheadBaffles: false,
        targetDistance: 0.20,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Heavy Armored Range Bay',
      values: {
        colorway: 'desert_sand',
        accentColor: '',
        laneWidth: 1.95,
        hasOverheadBaffles: true,
        targetDistance: 0.90,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Low-Light Night Ops Lane',
      values: {
        colorway: 'swat_slate',
        accentColor: '#00E5FF',
        laneWidth: 1.60,
        hasOverheadBaffles: true,
        targetDistance: 0.50,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Bare Training Stall',
      values: {
        colorway: 'desert_sand',
        accentColor: '#FF9E2C',
        laneWidth: 1.80,
        hasOverheadBaffles: false,
        targetDistance: 0.05,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'pop_up_steel_target',
    'tactical_ammo_crate',
    'ballistic_range_barrier',
    'range_timer_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_olive', 'swat_slate', 'desert_sand'], 'tactical_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const laneWidth = clamp(options.laneWidth, 1.25, 1.95, 1.55);
  const hasOverheadBaffles = options.hasOverheadBaffles !== undefined ? Boolean(options.hasOverheadBaffles) : true;
  const targetDistance = clamp(options.targetDistance, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    laneWidth,
    hasOverheadBaffles,
    targetDistance,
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
    tactical_olive: {
      armor: '#4A5945',
      frame: '#343B44',
      steel: '#9AA6B4',
      acoustic: '#3E454E',
      floor: '#2E333B',
      card: '#D8C29B',
      hazard: '#E8A838',
      emissive: '#FF5A36'
    },
    swat_slate: {
      armor: '#455160',
      frame: '#2C323B',
      steel: '#B2BECB',
      acoustic: '#353C46',
      floor: '#282D34',
      card: '#D9D2C5',
      hazard: '#F2B83B',
      emissive: '#00E5FF'
    },
    desert_sand: {
      armor: '#9B8463',
      frame: '#433B33',
      steel: '#AEB6BE',
      acoustic: '#524940',
      floor: '#36322E',
      card: '#E2CEAA',
      hazard: '#E5952E',
      emissive: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_olive;
  const emissiveHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const laneW = laneWidth * S;
  const laneD = 2.65 * S;
  const laneH = 2.28 * S;
  const floorH = 0.064 * S;
  const wallThick = 0.095 * S;
  const wallInnerX = laneW * 0.5 - wallThick;
  const wallCenterX = laneW * 0.5 - wallThick * 0.5;
  const benchW = laneW - wallThick * 2 - 0.018 * S;
  const benchD = 0.54 * S;
  const benchH = 0.092 * S;
  const benchY = floorH + 0.96 * S;
  const benchZ = laneD * 0.5 - 0.34 * S;
  const frontColZ = benchZ + benchD * 0.5 - 0.04 * S;
  const midColZ = benchZ - benchD * 0.5 - 0.16 * S;
  const rearColZ = -laneD * 0.5 + 0.08 * S;
  const trapD = 0.44 * S;
  const trapW = laneW - wallThick * 2 - 0.018 * S;
  const trapH = 1.76 * S;
  const trapZ = -laneD * 0.5 + trapD * 0.5 + 0.02 * S;
  const railY = laneH - 0.17 * S;
  const railStartZ = trapZ + trapD * 0.5 + 0.16 * S;
  const railEndZ = benchZ - benchD * 0.5 - 0.22 * S;
  const railMidZ = (railStartZ + railEndZ) * 0.5;
  const railLen = railEndZ - railStartZ;
  const slideHalf = Math.max(0.18 * S, railLen * 0.5 - 0.14 * S);
  const trolleyOffsetZ = (0.5 - targetDistance) * (slideHalf * 2);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S,
    laneW,
    laneD,
    laneH,
    floorH,
    wallThick,
    wallInnerX,
    wallCenterX,
    benchW,
    benchD,
    benchH,
    benchY,
    benchZ,
    frontColZ,
    midColZ,
    rearColZ,
    trapD,
    trapW,
    trapH,
    trapZ,
    railY,
    railStartZ,
    railEndZ,
    railMidZ,
    railLen,
    slideHalf,
    trolleyOffsetZ,
    smooth
  });

  const matArmor = makeMat('mat_lane_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.48,
    metalness: 0.22,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_lane_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.42,
    hdrMetalness: 0.72,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_lane_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matAcoustic = makeMat('mat_lane_acoustic', 'cloth_accent', {
    color: pal.acoustic,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'panel_lines'
  });
  const matFloor = makeMat('mat_lane_floor', 'stone_mineral', {
    color: pal.floor,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matCard = makeMat('mat_lane_card', 'wood_natural', {
    color: pal.card,
    roughness: 0.80,
    metalness: 0.02
  });
  const matHazard = makeMat('mat_lane_hazard', 'metal_hardware', {
    color: pal.hazard,
    roughness: 0.28,
    metalness: 0.46,
    hdrMetalness: 0.78
  });
  const matGlass = makeMat('mat_lane_glass', 'glass_clear', {
    color: '#9AD8F2',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_lane_emissive', 'emissive_core', {
    color: emissiveHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: emissiveHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: emissiveHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: emissiveHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_olive;
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_lane_armor) matByName.mat_lane_armor.color.set(p.armor);
    if (matByName.mat_lane_frame) matByName.mat_lane_frame.color.set(p.frame);
    if (matByName.mat_lane_steel) matByName.mat_lane_steel.color.set(p.steel);
    if (matByName.mat_lane_acoustic) matByName.mat_lane_acoustic.color.set(p.acoustic);
    if (matByName.mat_lane_floor) matByName.mat_lane_floor.color.set(p.floor);
    if (matByName.mat_lane_card) matByName.mat_lane_card.color.set(p.card);
    if (matByName.mat_lane_hazard) matByName.mat_lane_hazard.color.set(p.hazard);
    if (matByName.mat_lane_emissive) {
      matByName.mat_lane_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_lane_emissive, eHex, 0.22);
      setNightEmissive(matByName.mat_lane_emissive, eHex, 1.45);
    }
  });

  // 1. Floor Base Deck & Firing Line Mat
  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.laneW + 0.08 * S, L.floorH, L.laneD + 0.08 * S, 0.016 * S, 2, L.smooth));
  const deckMesh = markNamedPart(makeMesh('lane_floor_deck', deckGeo, matFloor));
  deckMesh.position.set(0, L.floorH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const matRubberGeo = makeRoundedBox(L.benchW - 0.04 * S, 0.016 * S, L.laneD - L.trapD - 0.24 * S, 0.006 * S, 1, L.smooth);
  const rubberMat = makeMesh('lane_rubber_runner', matRubberGeo, matAcoustic);
  rubberMat.position.set(0, L.floorH + 0.004 * S, (L.trapZ + L.trapD * 0.5 + L.laneD * 0.5) * 0.5);
  animGroup.add(rubberMat);
  matRubberGeo.dispose();

  const matFiringLineDecal = makeCanvasDecal('mat_firing_line_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2229';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 22, h);
      ctx2d.lineTo(x + 44, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181E';
    ctx2d.fillRect(w * 0.24, h * 0.14, w * 0.52, h * 0.72);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIRING LINE', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 512, height: 96, roughness: 0.65, metalness: 0.05 });

  mountSurfaceDecal('decal_firing_line', deckMesh, matFiringLineDecal, [L.benchW * 0.86, 0.14 * S], {
    face: '+y',
    offsetUV: [0, -(L.frontColZ + 0.11 * S)],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Left & Right Ballistic Divider Walls, Structural Columns & Clear Armor Windows
  const colH = L.laneH - L.floorH + 0.02 * S;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.018 * S, colH, 0.13 * S, 0.014 * S, 2, L.smooth));
  const lowerWallH = L.benchY - L.floorH + 0.06 * S;
  const lowerWallSpan = L.frontColZ - L.rearColZ;
  const lowerWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick, lowerWallH, lowerWallSpan, 0.012 * S, 2, L.smooth));
  const upperSpan = L.midColZ - L.rearColZ;
  const upperWallH = L.laneH - L.floorH - lowerWallH - 0.09 * S;
  const upperWallGeo = makeRoundedBox(L.wallThick - 0.014 * S, upperWallH, upperSpan, 0.010 * S, 1, L.smooth);
  const ribGeo = makeRoundedBox(0.024 * S, upperWallH - 0.12 * S, 0.065 * S, 0.006 * S, 1, L.smooth);
  const winSpan = L.frontColZ - L.midColZ - 0.11 * S;
  const winH = upperWallH - 0.06 * S;
  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.006 * S, 0.048 * S, winSpan + 0.02 * S, 0.008 * S, 1, L.smooth));
  const glassGeo = makeRoundedBox(0.022 * S, winH, winSpan, 0.004 * S, 1, L.smooth);
  const anchorPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.20 * S, 0.006 * S, 1, L.smooth));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const wx = sx * L.wallCenterX;

    for (const [cName, cz] of [['front', L.frontColZ], ['mid', L.midColZ], ['rear', L.rearColZ]]) {
      const col = makeMesh(`lane_col_${tag}_${cName}`, colGeo, matFrame);
      col.position.set(wx, L.floorH + colH * 0.5 - 0.01 * S, cz);
      animGroup.add(col);
    }

    const plate = makeMesh(`lane_anchor_plate_${tag}`, anchorPlateGeo, matSteel);
    plate.position.set(wx, L.floorH + 0.01 * S, L.rearColZ);
    animGroup.add(plate);

    const lowWall = makeMesh(`lane_wall_lower_${tag}`, lowerWallGeo, matArmor);
    lowWall.position.set(wx, L.floorH + lowerWallH * 0.5 - 0.008 * S, (L.frontColZ + L.rearColZ) * 0.5);
    animGroup.add(lowWall);

    const upWall = makeMesh(`lane_wall_upper_${tag}`, upperWallGeo, matAcoustic);
    upWall.position.set(wx, L.floorH + lowerWallH + upperWallH * 0.5 - 0.01 * S, (L.midColZ + L.rearColZ) * 0.5);
    animGroup.add(upWall);

    for (let rIdx = 0; rIdx < 3; rIdx++) {
      const rz = L.rearColZ + upperSpan * (0.22 + rIdx * 0.28);
      const rib = makeMesh(`lane_acoustic_rib_${tag}_${rIdx + 1}`, ribGeo, matFrame);
      rib.position.set(wx - sx * (L.wallThick * 0.5 - 0.004 * S), L.floorH + lowerWallH + upperWallH * 0.5 - 0.01 * S, rz);
      animGroup.add(rib);
    }

    const winMidZ = (L.frontColZ + L.midColZ) * 0.5;
    const winBotY = L.floorH + lowerWallH;
    const botSill = makeMesh(`lane_win_sill_bot_${tag}`, sillGeo, matSteel);
    botSill.position.set(wx, winBotY + 0.01 * S, winMidZ);
    animGroup.add(botSill);

    const topSill = makeMesh(`lane_win_sill_top_${tag}`, sillGeo, matSteel);
    topSill.position.set(wx, winBotY + winH + 0.03 * S, winMidZ);
    animGroup.add(topSill);

    const glassPane = makeMesh(`lane_ballistic_glass_${tag}`, glassGeo, matGlass, false);
    glassPane.position.set(wx, winBotY + winH * 0.5 + 0.02 * S, winMidZ);
    animGroup.add(glassPane);

    if (sideIdx === 0) {
      const rBeacon = 0.044 * S;
      const beaconBaseGeo = makeLatheProfile(
        [[0, 0], [rBeacon * 1.18, 0], [rBeacon * 1.12, 0.036 * S], [0, 0.036 * S]],
        14
      );
      const beaconBase = makeMesh('range_beacon_base', beaconBaseGeo, matFrame);
      beaconBase.position.set(wx, L.laneH + 0.018 * S, L.frontColZ);
      animGroup.add(beaconBase);
      beaconBaseGeo.dispose();

      const beaconCoreGeo = makeLatheProfile(
        [[0, 0], [rBeacon * 0.62, 0], [rBeacon * 0.62, 0.056 * S], [rBeacon * 0.42, 0.082 * S], [0, 0.090 * S]],
        12
      );
      const beaconCore = makeMesh('range_beacon_core', beaconCoreGeo, matEmissive, false);
      beaconCore.position.set(wx, L.laneH + 0.050 * S, L.frontColZ);
      animGroup.add(beaconCore);
      beaconCoreGeo.dispose();

      const beaconDomeGeo = makeLatheProfile(
        [[0, 0], [rBeacon, 0], [rBeacon, 0.068 * S], [rBeacon * 0.72, 0.105 * S], [0, 0.118 * S]],
        14
      );
      const beaconDome = makeMesh('range_beacon_dome', beaconDomeGeo, matGlass, false);
      beaconDome.position.set(wx, L.laneH + 0.048 * S, L.frontColZ);
      animGroup.add(beaconDome);
      beaconDomeGeo.dispose();
    }
  }
  colGeo.dispose();
  lowerWallGeo.dispose();
  upperWallGeo.dispose();
  ribGeo.dispose();
  sillGeo.dispose();
  glassGeo.dispose();
  anchorPlateGeo.dispose();

  // 3. Overhead Gantry Frame, Target Rail & Optional Ballistic Baffles
  const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick + 0.030 * S, 0.11 * S, L.frontColZ - L.rearColZ + 0.14 * S, 0.014 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const beam = makeMesh(`gantry_side_beam_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matFrame);
    beam.position.set(sx * L.wallCenterX, L.laneH - 0.045 * S, (L.frontColZ + L.rearColZ) * 0.5);
    animGroup.add(beam);
  }
  sideBeamGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.laneW + 0.06 * S, 0.155 * S, 0.175 * S, 0.016 * S, 2, L.smooth));
  const frontHeader = markNamedPart(makeMesh('gantry_front_header', headerGeo, matArmor));
  frontHeader.position.set(0, L.laneH - 0.03 * S, L.frontColZ);
  animGroup.add(frontHeader);

  const rearHeader = makeMesh('gantry_rear_header', headerGeo, matArmor);
  rearHeader.position.set(0, L.laneH - 0.03 * S, L.rearColZ);
  animGroup.add(rearHeader);
  headerGeo.dispose();

  const headerGlowStripGeo = makeRoundedBox(L.laneW * 0.56, 0.018 * S, 0.022 * S, 0.005 * S, 1, L.smooth);
  const headerGlowStrip = makeMesh('gantry_status_strip', headerGlowStripGeo, matEmissive, false);
  headerGlowStrip.position.set(0, L.laneH - 0.106 * S, L.frontColZ + 0.062 * S);
  animGroup.add(headerGlowStrip);
  headerGlowStripGeo.dispose();

  const matHeaderSign = makeCanvasDecal('mat_lane_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A838';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.fillRect(24, 24, 152, h - 48);
    ctx2d.fillStyle = '#15191F';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('04', 100, h * 0.52, 130);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('TACTICAL BAY', 198, h * 0.38, w - 224);
    ctx2d.fillStyle = '#FF5A36';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('LIVE FIRE · EYES & EARS', 198, h * 0.72, w - 224);
  }, { width: 512, height: 128, roughness: 0.32, metalness: 0.18 });

  mountSurfaceDecal('decal_header_sign', frontHeader, matHeaderSign, [L.laneW * 0.72, 0.115 * S], {
    face: '+z',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const railTotalLen = L.frontColZ - L.rearColZ;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.072 * S, railTotalLen, 0.008 * S, 1, L.smooth));
  const railMesh = markNamedPart(makeMesh('target_rail_beam', railGeo, matSteel));
  railMesh.position.set(0, L.railY, (L.frontColZ + L.rearColZ) * 0.5);
  animGroup.add(railMesh);
  railGeo.dispose();

  const stopGeo = makeRoundedBox(0.088 * S, 0.092 * S, 0.042 * S, 0.008 * S, 1, L.smooth);
  for (const [sTag, sz] of [['front', L.railEndZ + 0.05 * S], ['rear', L.railStartZ - 0.05 * S]]) {
    const stop = makeMesh(`target_rail_stop_${sTag}`, stopGeo, matHazard);
    stop.position.set(0, L.railY, sz);
    animGroup.add(stop);
  }
  stopGeo.dispose();

  if (hasOverheadBaffles) {
    const baffleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW, 0.032 * S, 0.24 * S, 0.008 * S, 1, L.smooth));
    const ledHousingGeo = makeRoundedBox(L.benchW * 0.54, 0.028 * S, 0.062 * S, 0.006 * S, 1, L.smooth);
    const ledTubeGeo = makeRoundedBox(L.benchW * 0.48, 0.016 * S, 0.034 * S, 0.004 * S, 1, L.smooth);

    for (let bIdx = 0; bIdx < 3; bIdx++) {
      const bz = L.rearColZ + (L.frontColZ - L.rearColZ) * (0.24 + bIdx * 0.25);
      const baffle = makeMesh(`overhead_baffle_${bIdx + 1}`, baffleGeo, matArmor);
      baffle.position.set(0, L.laneH - 0.055 * S, bz);
      baffle.rotation.x = 0.36;
      animGroup.add(baffle);

      if (bIdx > 0) {
        const housing = makeMesh(`ceiling_led_housing_${bIdx}`, ledHousingGeo, matFrame);
        housing.position.set(0, L.laneH - 0.115 * S, bz + 0.12 * S);
        animGroup.add(housing);

        const tube = makeMesh(`ceiling_led_tube_${bIdx}`, ledTubeGeo, matEmissive, false);
        tube.position.set(0, L.laneH - 0.132 * S, bz + 0.12 * S);
        animGroup.add(tube);
      }
    }
    baffleGeo.dispose();
    ledHousingGeo.dispose();
    ledTubeGeo.dispose();
  }

  // 4. Shooting Bench, Recessed Tray, Control Console & Safety Lever
  const benchGeo = makeRecessedPanel(L.benchW, L.benchH, L.benchD, 0.062 * S, 0.038 * S, 0.014 * S, { upAxis: '+y' });
  const benchMesh = markNamedPart(makeMesh('shooting_bench_top', benchGeo, matFrame));
  benchMesh.position.set(0, L.benchY, L.benchZ);
  animGroup.add(benchMesh);
  benchGeo.dispose();

  const shelfY = L.floorH + 0.42 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.benchW - 0.02 * S, 0.044 * S, L.benchD * 0.72, 0.008 * S, 1, L.smooth));
  const shelfMesh = makeMesh('shooting_bench_shelf', shelfGeo, matArmor);
  shelfMesh.position.set(0, shelfY, L.benchZ + 0.03 * S);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `bench_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.wallInnerX + 0.01 * S), shelfY + 0.04 * S, L.benchZ - L.benchD * 0.32],
      [sx * (L.wallInnerX - 0.18 * S), L.benchY - 0.02 * S, L.benchZ - L.benchD * 0.32],
      0.022 * S,
      matSteel,
      { embed: 0.02 * S, parent: animGroup }
    );
  }

  const consoleW = 0.28 * S;
  const consoleH = 0.18 * S;
  const consoleD = 0.14 * S;
  const consoleX = -L.benchW * 0.32;
  const consoleY = L.benchY + L.benchH * 0.5 + consoleH * 0.38;
  const consoleZ = L.benchZ + 0.05 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.022 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('range_control_console', consoleGeo, matFrame));
  consoleMesh.position.set(consoleX, consoleY, consoleZ);
  consoleMesh.rotation.x = -0.34;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const distMeters = Math.round(5 + targetDistance * 20);
  const matConsoleScreen = makeCanvasDecal('mat_console_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D171E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LANE 04 READY', 24, 48, w - 48);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.fillText(`DIST ${distMeters}M`, 24, 108, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(24, 134, Math.round((w - 48) * (0.2 + targetDistance * 0.8)), 22);
    ctx2d.strokeStyle = '#6E8898';
    ctx2d.strokeRect(24, 134, w - 48, 22);
  }, {
    width: 320,
    height: 192,
    transparent: false,
    roughness: 0.16,
    metalness: 0.08,
    dayEmissive: '#00E5FF',
    dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal('decal_console_screen', consoleMesh, matConsoleScreen, [consoleW - 0.052 * S, consoleH - 0.052 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.004 * S,
    parent: consoleMesh
  });

  // Canonical hinge_mechanism lever_pivot on right side of range console
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [consoleX + consoleW * 0.5 + 0.02 * S, consoleY - 0.01 * S, consoleZ], {
    role: 'range_control_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: targetDistance
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pose_offset', { rot: [(0.5 - targetDistance) * 0.95, 0, 0] });

  const leverCollarGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.022 * S, 0.032 * S], [0, 0.032 * S]], 10);
  const leverCollar = makeMesh('lever_collar', leverCollarGeo, matSteel);
  leverCollar.rotation.z = -Math.PI * 0.5;
  leverOffset.add(leverCollar);
  leverCollarGeo.dispose();

  const leverStemGeo = makeRoundedBox(0.018 * S, 0.13 * S, 0.018 * S, 0.004 * S, 1, L.smooth);
  const leverStem = makeMesh('lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0.026 * S, 0.058 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const rGrip = 0.024 * S;
  const leverGripGeo = new THREE.SphereGeometry(rGrip, 12, 10);
  const leverGrip = makeMesh('lever_grip_ball', leverGripGeo, matHazard);
  leverGrip.position.set(0.026 * S, 0.128 * S, 0);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  if (hasOverheadBaffles) {
    const ammoBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.19 * S, 0.18 * S, 0.014 * S, 2, L.smooth));
    const ammoBox = markNamedPart(makeMesh('bench_ammo_crate', ammoBoxGeo, matArmor));
    ammoBox.position.set(L.benchW * 0.24, shelfY + 0.022 * S + 0.095 * S, L.benchZ + 0.03 * S);
    ammoBox.rotation.y = -0.18;
    animGroup.add(ammoBox);
    ammoBoxGeo.dispose();

    const ammoLatchGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.018 * S, 0.004 * S, 1, L.smooth);
    const ammoLatch = makeMesh('bench_ammo_latch', ammoLatchGeo, matHazard);
    ammoLatch.position.set(0, 0.032 * S, 0.094 * S);
    ammoBox.add(ammoLatch);
    ammoLatchGeo.dispose();

    const earX = L.benchW * 0.30;
    const earY = L.benchY + L.benchH * 0.5 + 0.02 * S;
    const earZ = L.benchZ + 0.04 * S;
    const cupGeo = makeRoundedBox(0.072 * S, 0.044 * S, 0.092 * S, 0.014 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
      const cup = makeMesh(`ear_pro_cup_${sx > 0 ? 'l' : 'r'}`, cupGeo, matHazard);
      cup.position.set(earX + sx * 0.068 * S, earY, earZ);
      animGroup.add(cup);
    }
    cupGeo.dispose();

    const bandGeo = makeTaperedTube(
      [
        [earX - 0.068 * S, earY + 0.01 * S, earZ],
        [earX - 0.055 * S, earY + 0.02 * S, earZ - 0.095 * S],
        [earX, earY + 0.024 * S, earZ - 0.125 * S],
        [earX + 0.055 * S, earY + 0.02 * S, earZ - 0.095 * S],
        [earX + 0.068 * S, earY + 0.01 * S, earZ]
      ],
      0.011 * S,
      14,
      8,
      { profile: 'strap', aspect: 1.8 }
    );
    const earBand = makeMesh('ear_pro_band', bandGeo, matFrame);
    animGroup.add(earBand);
    bandGeo.dispose();
  }

  // 5. Motorized Overhead Target Trolley (Prismatic Slide) & Silhouette Target (Hinged)
  const targetTrolleyPivot = markNamedPart(mountPivotAtLocal('target_trolley_pivot', animGroup, [0, L.railY - 0.03 * S, L.railMidZ], {
    role: 'target_carrier_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [-L.slideHalf, L.slideHalf] },
    slideAxis: [0, 0, 1],
    defaultOpenRatio: targetDistance
  }));
  const trolleyOffset = makeOffsetGroup(targetTrolleyPivot, 'target_trolley_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, L.trolleyOffsetZ]
  });

  const trolleyBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.115 * S, 0.24 * S, 0.014 * S, 2, L.smooth));
  const trolleyBody = markNamedPart(makeMesh('target_trolley_body', trolleyBodyGeo, matFrame));
  trolleyBody.position.set(0, -0.025 * S, 0);
  trolleyOffset.add(trolleyBody);
  trolleyBodyGeo.dispose();

  const rRoller = 0.026 * S;
  const rollerGeo = makeLatheProfile([[0, -0.014 * S], [rRoller, -0.014 * S], [rRoller, 0.014 * S], [0, 0.014 * S]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const roller = makeMesh(`trolley_roller_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rollerGeo, matSteel);
      roller.rotation.z = Math.PI * 0.5;
      roller.position.set(sx * 0.068 * S, 0.048 * S, sz * 0.075 * S);
      trolleyOffset.add(roller);
    }
  }
  rollerGeo.dispose();

  const trolleyLedGeo = makeRoundedBox(0.06 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, L.smooth);
  const trolleyLed = makeMesh('trolley_status_led', trolleyLedGeo, matEmissive, false);
  trolleyLed.position.set(0, -0.02 * S, 0.122 * S);
  trolleyOffset.add(trolleyLed);
  trolleyLedGeo.dispose();

  const targetHingeY = -0.24 * S;
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `trolley_hanger_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.052 * S, -0.06 * S, 0],
      [sx * 0.14 * S, targetHingeY + 0.01 * S, 0],
      0.012 * S,
      matSteel,
      { embed: 0.014 * S, parent: trolleyOffset }
    );
  }

  const targetHingePivot = markNamedPart(mountPivotAtLocal('target_hinge_pivot', trolleyOffset, [0, targetHingeY, 0], {
    role: 'target_flip_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 15] },
    defaultOpenRatio: 0
  }));
  const targetOffset = makeOffsetGroup(targetHingePivot, 'target_flip_offset', { rot: [0, 0, 0] });

  const clampBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, L.smooth));
  const clampBar = makeMesh('target_clamp_bar', clampBarGeo, matSteel);
  clampBar.position.set(0, 0, 0);
  targetOffset.add(clampBar);
  clampBarGeo.dispose();

  const tw = 0.25 * S;
  const th = 0.72 * S;
  const targetPts = [
    [-tw, -th], [tw, -th],
    [tw, -th * 0.34], [tw * 0.72, -th * 0.24],
    [tw * 0.36, -th * 0.22], [tw * 0.34, -th * 0.04],
    [tw * 0.22, 0.005 * S], [-tw * 0.22, 0.005 * S],
    [-tw * 0.34, -th * 0.04], [-tw * 0.36, -th * 0.22],
    [-tw * 0.72, -th * 0.24], [-tw, -th * 0.34]
  ];
  const targetGeo = makeBeveledExtrude(targetPts, 0.022 * S, 0.004 * S, {
    axis: 'z',
    cornerRadius: 0.012 * S,
    bevelSegments: 1
  });
  const targetMesh = markNamedPart(makeMesh('tactical_silhouette_target', targetGeo, matCard));
  targetMesh.position.set(0, -0.01 * S, 0);
  targetOffset.add(targetMesh);
  targetGeo.dispose();

  const targetSpineGeo = makeRoundedBox(0.032 * S, th * 0.76, 0.018 * S, 0.004 * S, 1, L.smooth);
  const targetSpine = makeMesh('target_rear_stiffener', targetSpineGeo, matFrame);
  targetSpine.position.set(0, -th * 0.44, -0.016 * S);
  targetOffset.add(targetSpine);
  targetSpineGeo.dispose();

  const matTargetDecal = makeCanvasDecal('mat_target_scoring_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.54;
    const rings = [
      { r: w * 0.42, fill: '#1E242B', stroke: '#D8C29B' },
      { r: w * 0.31, fill: '#2B333D', stroke: '#D8C29B' },
      { r: w * 0.20, fill: '#1B2027', stroke: '#E8A838' },
      { r: w * 0.095, fill: '#E84838', stroke: '#FFF6E5' }
    ];
    for (const rg of rings) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rg.r, 0, Math.PI * 2);
      ctx2d.fillStyle = rg.fill;
      ctx2d.fill();
      ctx2d.lineWidth = 4;
      ctx2d.strokeStyle = rg.stroke;
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 22, cy);
    ctx2d.lineTo(cx + 22, cy);
    ctx2d.moveTo(cx, cy - 22);
    ctx2d.lineTo(cx, cy + 22);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('10', cx, cy - w * 0.23, 60);
    ctx2d.fillText('8', cx, cy - w * 0.34, 60);
  }, { width: 256, height: 320, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('decal_target_rings', targetMesh, matTargetDecal, [tw * 1.62, th * 0.62], {
    face: '+z',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: targetOffset
  });

  // 6. Rear Ballistic Bullet Trap Backstop (-Z) with Front Louvers & Rear Service Hatch
  const trapBodyGeo = makeRecessedPanel(L.trapW, L.trapH, L.trapD, 0.085 * S, L.trapD * 0.64, 0.016 * S, { upAxis: '+z' });
  const trapBody = markNamedPart(makeMesh('ballistic_bullet_trap', trapBodyGeo, matFrame));
  trapBody.position.set(0, L.floorH + L.trapH * 0.5 - 0.008 * S, L.trapZ);
  animGroup.add(trapBody);
  trapBodyGeo.dispose();

  const trapHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trapW - 0.02 * S, 0.14 * S, L.trapD + 0.08 * S, 0.016 * S, 2, L.smooth));
  const trapHood = makeMesh('bullet_trap_hood', trapHoodGeo, matArmor);
  trapHood.position.set(0, L.floorH + L.trapH + 0.04 * S, L.trapZ + 0.02 * S);
  trapHood.rotation.x = 0.22;
  animGroup.add(trapHood);
  trapHoodGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trapW - 0.19 * S, 0.032 * S, L.trapD * 0.56, 0.006 * S, 1, L.smooth));
  for (let lIdx = 0; lIdx < 4; lIdx++) {
    const ly = L.floorH + 0.34 * S + lIdx * 0.36 * S;
    const louver = makeMesh(`trap_deflector_louver_${lIdx + 1}`, louverGeo, matSteel);
    louver.position.set(0, ly, L.trapZ + 0.05 * S);
    louver.rotation.x = 0.48;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear (-Z) structural buttresses & cleanout hopper hatch for 360-degree back_34 polish
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.trapH - 0.12 * S, 0.075 * S, 0.010 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const buttress = makeMesh(`trap_rear_buttress_${sx > 0 ? 'l' : 'r'}`, buttressGeo, matArmor);
    buttress.position.set(sx * (L.trapW * 0.34), L.floorH + L.trapH * 0.5 - 0.04 * S, L.trapZ - L.trapD * 0.5 - 0.024 * S);
    animGroup.add(buttress);
  }
  buttressGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trapW * 0.46, 0.48 * S, 0.052 * S, 0.012 * S, 2, L.smooth));
  const rearHatch = markNamedPart(makeMesh('trap_cleanout_hatch', hatchGeo, matArmor));
  rearHatch.position.set(0, L.floorH + 0.38 * S, L.trapZ - L.trapD * 0.5 - 0.018 * S);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const latchGeo = makeRoundedBox(0.036 * S, 0.095 * S, 0.028 * S, 0.006 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`trap_hatch_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matHazard);
    latch.position.set(sx * (L.trapW * 0.18), L.floorH + 0.38 * S, L.trapZ - L.trapD * 0.5 - 0.048 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const matTrapHazard = makeCanvasDecal('mat_trap_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A838';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALLISTIC TRAP · KEEP CLEAR', w * 0.5, h * 0.52, w - 36);
  }, { width: 512, height: 112, roughness: 0.42, metalness: 0.14 });

  mountSurfaceDecal('decal_trap_rear_warning', trapBody, matTrapHazard, [L.trapW * 0.58, 0.14 * S], {
    face: '-z',
    offsetUV: [0, 0.46 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.benchY + 0.012 * S, L.benchZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0.06 * S, L.benchY + L.benchH * 0.5, L.benchZ - 0.04 * S], [0, 0, 0], {
    accepts: ['weapon_ranged', 'prop_small', 'pickup']
  });
  addSocket('slot_2', targetOffset, [0, -th * 0.54, 0.018 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.laneH + 0.048 * S, L.frontColZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(deckMesh, {
    name: 'col_lane_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(trapBody, {
    name: 'col_lane_trap',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(benchMesh, {
    name: 'col_lane_bench',
    type: 'box',
    parentNode: animGroup,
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