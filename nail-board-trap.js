// Asset: nail_board_trap | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center
// Hinged timber & iron nail-board trap with recessed spring pit, coupled pistons, side lever, and optional tripwire posts.

export const meta = {
  id: 'nail_board_trap',
  name: 'Nail Board Trap',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap', 'trigger_hazard', 'customizable_colorway'],
  sceneTags: ['trap', 'nail_board', 'dungeon', 'hazard', 'trigger', 'kinetic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed spring pit cavity for arcane rune modules or status VFX',
    top_stack: 'Above the nail-board strike zone for impact VFX or warning markers',
    slot_1: 'Side arming lever grip tip for interaction highlight VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'dungeon_iron',
      options: ['dungeon_iron', 'rustic_timber', 'arcane_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.72,
      max: 1.28,
      step: 0.04
    },
    nailRows: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasTripwirePosts: {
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
      label: 'Armed Dungeon Nail Trap',
      values: {
        colorway: 'dungeon_iron',
        accentColor: '',
        boardWidth: 0.96,
        nailRows: 3,
        hasTripwirePosts: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Corridor Plank',
      values: {
        colorway: 'rustic_timber',
        accentColor: '',
        boardWidth: 0.72,
        nailRows: 2,
        hasTripwirePosts: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Sprung Brass Trap',
      values: {
        colorway: 'arcane_brass',
        accentColor: '',
        boardWidth: 1.28,
        nailRows: 4,
        hasTripwirePosts: true,
        openAmount: 0.65,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Crypt Night Rune Trap',
      values: {
        colorway: 'dungeon_iron',
        accentColor: '#FF3B6B',
        boardWidth: 1.00,
        nailRows: 3,
        hasTripwirePosts: true,
        openAmount: 0.45,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Open Heavy Snare',
      values: {
        colorway: 'rustic_timber',
        accentColor: '#FF9E2C',
        boardWidth: 1.12,
        nailRows: 4,
        hasTripwirePosts: false,
        openAmount: 0.85,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'dungeon_pressure_plate',
    'wall_arrow_slit_trap',
    'spiked_barricade_beam',
    'iron_bear_snare_trap'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, buildTelescopingPiston,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['dungeon_iron', 'rustic_timber', 'arcane_brass'], 'dungeon_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.72, 1.28, 0.96);
  const nailRows = clampInt(options.nailRows, 2, 4, 3);
  const hasTripwirePosts = options.hasTripwirePosts !== undefined ? Boolean(options.hasTripwirePosts) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, boardWidth, nailRows, hasTripwirePosts, openAmount, nightMode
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
    dungeon_iron:  { wood: '#8A5D38', darkWood: '#5E3D24', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', grip: '#C93B4B', core: '#FF9E2C' },
    rustic_timber: { wood: '#9C6B3F', darkWood: '#6E4726', iron: '#4B453F', steel: '#A8B3BE', brass: '#C48D3E', grip: '#D9534F', core: '#FF8A2B' },
    arcane_brass:  { wood: '#6A4A3A', darkWood: '#473026', iron: '#323A46', steel: '#C2CEDB', brass: '#E2B44F', grip: '#2F6FD6', core: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.dungeon_iron;
  const coreHex = resolveHex(accentColor, pal.core);

  const boardW = boardWidth;
  const boardD = 0.72;
  const footH = 0.032;
  const baseH = 0.116;
  const baseW = boardW + 0.09;
  const baseD = boardD + 0.09;
  const baseTopY = footH + baseH;
  const pitFloorY = footH + baseH * 0.34;
  const plankThick = 0.044;
  const nailH = 0.145;
  const hingeY = baseTopY + 0.014;
  const hingeZ = -boardD * 0.5;
  const nailCols = Math.max(3, Math.round(boardW / 0.22));
  const L = strictLayout({
    boardW, boardD, footH, baseH, baseW, baseD, baseTopY, pitFloorY,
    plankThick, nailH, hingeY, hingeZ, nailRows, nailCols,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matWood = makeMat('mat_trap_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_trap_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_trap_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_trap_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_trap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_trap_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.42, metalness: 0.06, microKind: 'leather'
  });
  const matCore = makeMat('mat_trap_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.dungeon_iron;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_trap_wood) matByName.mat_trap_wood.color.set(p.wood);
    if (matByName.mat_trap_dark_wood) matByName.mat_trap_dark_wood.color.set(p.darkWood);
    if (matByName.mat_trap_iron) matByName.mat_trap_iron.color.set(p.iron);
    if (matByName.mat_trap_steel) matByName.mat_trap_steel.color.set(p.steel);
    if (matByName.mat_trap_brass) matByName.mat_trap_brass.color.set(p.brass);
    if (matByName.mat_trap_grip) matByName.mat_trap_grip.color.set(p.grip);
    if (matByName.mat_trap_core) {
      matByName.mat_trap_core.color.set(cHex);
      setDayEmissive(matByName.mat_trap_core, cHex, 0.22);
      setNightEmissive(matByName.mat_trap_core, cHex, 1.35);
    }
  });

  // 1. Base Timber & Iron Recessed Spring-Pit Frame
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.068, L.baseH * 0.66, 0.014, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('trap_base_frame', baseGeo, matDarkWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105, L.footH + 0.014, 0.105, 0.010, 1, L.smoothness));
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, L.baseH + 0.012, 0.064, 0.010, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`trap_foot_${tag}`, footGeo, matIron);
      foot.position.set(sx * (L.baseW * 0.5 - 0.048), (L.footH + 0.014) * 0.5, sz * (L.baseD * 0.5 - 0.048));
      animGroup.add(foot);

      const bracket = makeMesh(`trap_corner_bracket_${tag}`, cornerBracketGeo, matIron);
      bracket.position.set(sx * (L.baseW * 0.5 - 0.018), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.018));
      animGroup.add(bracket);

      const rivet = makeMesh(`trap_corner_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.baseW * 0.5 - 0.014), L.footH + L.baseH * 0.78, sz * (L.baseD * 0.5 + 0.015));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerBracketGeo.dispose();

  // Front hazard warning decal on unobstructed front face
  const matHazardDecal = makeCanvasDecal('mat_trap_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A838';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#23272E';
    ctx2d.fillRect(46, 10, w - 92, h - 20);
    ctx2d.strokeStyle = '#E8A838';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(48, 12, w - 96, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.5 + 1, w - 116);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('trap_front_hazard_decal', baseMesh, matHazardDecal, [0.30, 0.068], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Interior recessed spring pit hardware & central trigger core
  const axleBar = makeStrutBetween(
    'trap_pit_axle',
    [-L.baseW * 0.41, L.pitFloorY + 0.024, -L.boardD * 0.24],
    [L.baseW * 0.41, L.pitFloorY + 0.024, -L.boardD * 0.24],
    0.016, matIron, { embed: 0.012, radialSeg: 10, parent: animGroup }
  );
  markNamedPart(axleBar);

  const springDrumGeo = makeLatheProfile([
    [0, -0.048], [0.030, -0.048], [0.036, -0.036], [0.028, -0.020],
    [0.036, 0.0], [0.028, 0.020], [0.036, 0.036], [0.030, 0.048], [0, 0.048]
  ], 12);
  for (const [idx, sx] of [-1, 1].entries()) {
    const drum = makeMesh(`trap_torsion_spring_${idx + 1}`, springDrumGeo, matSteel);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(sx * L.boardW * 0.24, L.pitFloorY + 0.024, -L.boardD * 0.24);
    animGroup.add(drum);
  }
  springDrumGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.pitFloorY + 0.018, L.boardD * 0.10], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const coreBezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.056, 0.024], [-0.024, 0.056], [0.024, 0.056], [0.056, 0.024],
    [0.056, -0.024], [0.024, -0.056], [-0.024, -0.056], [-0.056, -0.024]
  ], 0.022, 0.005, { axis: 'y', bevelSegments: 1 }));
  const coreBezel = makeMesh('trap_trigger_bezel', coreBezelGeo, matBrass);
  coreBezel.position.set(0, -0.006, 0);
  corePivot.add(coreBezel);
  coreBezelGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0)));
  const coreCrystal = markNamedPart(makeMesh('trap_trigger_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(1.15, 0.58, 1.15);
  coreCrystal.position.set(0, 0.014, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // Rear hinge knuckles & back-3/4 iron spine plates
  const knuckleGeo = makeLatheProfile([
    [0, -0.044], [0.024, -0.044], [0.026, -0.032], [0.026, 0.032], [0.024, 0.044], [0, 0.044]
  ], 10);
  const rearStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052, L.baseH * 0.84, 0.026, 0.007, 1, 2.8));
  for (const [idx, sx] of [-1, 1].entries()) {
    const hx = sx * L.boardW * 0.30;
    const knuckle = makeMesh(`trap_hinge_knuckle_${idx + 1}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.hingeY, L.hingeZ);
    animGroup.add(knuckle);

    const strap = makeMesh(`trap_rear_strap_${idx + 1}`, rearStrapGeo, matIron);
    strap.position.set(hx, L.footH + L.baseH * 0.52, -L.baseD * 0.5 - 0.006);
    animGroup.add(strap);
  }
  knuckleGeo.dispose();
  rearStrapGeo.dispose();

  // 2. Hinged Nail Board Assembly (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'trap_flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const plankCount = 4;
  const plankGap = 0.008;
  const plankD = (L.boardD - plankGap * (plankCount - 1)) / plankCount;
  for (let pi = 0; pi < plankCount; pi++) {
    const wJitter = (rand() - 0.5) * 0.012;
    const pGeo = makeRoundedBox(L.boardW + wJitter, L.plankThick, plankD, 0.009, 2, L.smoothness);
    const pMat = pi % 2 === 0 ? matWood : matDarkWood;
    const plank = makeMesh(`trap_board_plank_${pi + 1}`, pGeo, pMat);
    const pz = plankD * 0.5 + pi * (plankD + plankGap);
    plank.position.set((rand() - 0.5) * 0.004, L.plankThick * 0.5, pz);
    plank.rotation.set((rand() - 0.5) * 0.018, (rand() - 0.5) * 0.012, (rand() - 0.5) * 0.018);
    lidOffset.add(plank);
    pGeo.dispose();
  }

  // Forged iron cross-battens & domed rivets
  const battenGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, L.plankThick + 0.016, L.boardD + 0.014, 0.009, 1, 2.8));
  for (const [bIdx, sx] of [-1, 1].entries()) {
    const bx = sx * L.boardW * 0.30;
    const batten = markNamedPart(makeMesh(`trap_iron_batten_${bIdx + 1}`, battenGeo, matIron));
    batten.position.set(bx, L.plankThick * 0.5, L.boardD * 0.5);
    lidOffset.add(batten);

    for (let ri = 0; ri < 4; ri++) {
      const rz = 0.09 + ri * ((L.boardD - 0.18) / 3);
      const bRivet = makeMesh(`trap_batten_rivet_${bIdx + 1}_${ri + 1}`, rivetGeo, matBrass);
      bRivet.position.set(bx, L.plankThick + 0.009, rz);
      lidOffset.add(bRivet);
    }
  }
  battenGeo.dispose();
  rivetGeo.dispose();

  // Front strike bumper & localized emissive trigger strip on board front
  const strikeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.72, L.plankThick + 0.010, 0.032, 0.008, 1, 2.6));
  const strikeBar = markNamedPart(makeMesh('trap_front_strike_bar', strikeBarGeo, matBrass));
  strikeBar.position.set(0, L.plankThick * 0.5, L.boardD + 0.008);
  lidOffset.add(strikeBar);
  strikeBarGeo.dispose();

  const strikeGlowGeo = makeRoundedBox(L.boardW * 0.28, 0.014, 0.012, 0.004, 1, 2.4);
  const strikeGlow = makeMesh('trap_front_indicator', strikeGlowGeo, matCore, false);
  strikeGlow.position.set(0, L.plankThick * 0.52, L.boardD + 0.022);
  lidOffset.add(strikeGlow);
  strikeGlowGeo.dispose();

  // Forged iron nails / spikes (structure knob: nailRows)
  const nailGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.024, 0],
    [0.024, 0.012],
    [0.014, 0.018],
    [0.011, L.nailH * 0.62],
    [0.005, L.nailH * 0.88],
    [0, L.nailH]
  ], 6)));

  const usableW = L.boardW - 0.18;
  const usableD = L.boardD - 0.18;
  for (let r = 0; r < L.nailRows; r++) {
    const zFrac = L.nailRows === 1 ? 0.5 : r / (L.nailRows - 1);
    const nz = 0.09 + zFrac * usableD;
    for (let c = 0; c < L.nailCols; c++) {
      const xFrac = L.nailCols === 1 ? 0.5 : c / (L.nailCols - 1);
      const nx = -usableW * 0.5 + xFrac * usableW;
      const nail = makeMesh(`trap_nail_r${r + 1}_c${c + 1}`, nailGeo, matSteel);
      nail.position.set(nx + (rand() - 0.5) * 0.012, L.plankThick - 0.008, nz + (rand() - 0.5) * 0.012);
      nail.rotation.set((rand() - 0.5) * 0.07, rand() * Math.PI, (rand() - 0.5) * 0.07);
      lidOffset.add(nail);
    }
  }
  nailGeo.dispose();

  // Coupled telescoping spring-damper pistons bridging base pit to hinged board underside
  for (const [pIdx, sx] of [-1, 1].entries()) {
    const px = sx * L.boardW * 0.24;
    buildTelescopingPiston(
      `trap_spring_piston_${pIdx + 1}`,
      animGroup,
      [px, L.pitFloorY + 0.016, L.boardD * 0.16],
      lidOffset,
      [px, 0.002, L.boardD * 0.62],
      [0.018, 0.011],
      { cylinder: matIron, rod: matSteel },
      { embed: 0.012, maxStrokeRatio: 2.3 }
    );
  }

  // 3. Side Arming / Trip Lever (Zeroed Rest Pose + Offset Sink)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.baseW * 0.5 + 0.012, L.footH + L.baseH * 0.52, L.baseD * 0.16], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: openAmount
  }));
  const leverHubGeo = makeLatheProfile([
    [0, -0.018], [0.032, -0.018], [0.032, 0.018], [0, 0.018]
  ], 10);
  const leverHub = makeMesh('trap_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI * 0.5;
  leverPivot.add(leverHub);
  leverHubGeo.dispose();

  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0.46 - openAmount * 0.92, 0, 0] });
  makeStrutBetween('trap_lever_shaft', [0.016, 0, 0], [0.034, 0.185, 0], [0.011, 0.009], matSteel, {
    embed: 0.010, radialSeg: 8, parent: leverOffset
  });
  const knobGeo = makeLatheProfile([
    [0, -0.024], [0.016, -0.022], [0.026, -0.006], [0.026, 0.010], [0.014, 0.024], [0, 0.026]
  ], 12);
  const leverKnob = markNamedPart(makeMesh('trap_lever_knob', knobGeo, matGrip));
  leverKnob.position.set(0.036, 0.202, 0);
  leverOffset.add(leverKnob);
  knobGeo.dispose();

  // 4. Optional Front Tripwire Posts & Taut Wire (structure knob: hasTripwirePosts)
  if (hasTripwirePosts) {
    const rPost = 0.018;
    const postH = 0.235;
    const postX = L.baseW * 0.5 + 0.042;
    const postZ = L.baseD * 0.5 - 0.018;
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPost * 1.45, 0],
      [rPost * 1.30, 0.028],
      [rPost, 0.045],
      [rPost * 0.85, postH - 0.038],
      [rPost * 1.25, postH - 0.026],
      [rPost * 0.72, postH - 0.010],
      [0, postH]
    ], 8));

    for (const [idx, sx] of [-1, 1].entries()) {
      const post = markNamedPart(makeMesh(`trap_tripwire_post_${idx + 1}`, postGeo, matIron));
      post.position.set(sx * postX, 0, postZ);
      animGroup.add(post);

      makeStrutBetween(
        `trap_post_brace_${idx + 1}`,
        [sx * (L.baseW * 0.5 - 0.012), L.footH + L.baseH * 0.48, postZ],
        [sx * postX, L.footH + L.baseH * 0.48, postZ],
        0.011, matBrass, { embed: 0.010, radialSeg: 8, parent: animGroup }
      );
    }
    postGeo.dispose();

    const wireY = postH - 0.045;
    const wireGeo = makeTaperedTube(
      [
        [-postX, wireY, postZ],
        [-postX * 0.45, wireY - 0.010, postZ + 0.008],
        [0, wireY - 0.014, postZ + 0.012],
        [postX * 0.45, wireY - 0.010, postZ + 0.008],
        [postX, wireY, postZ]
      ],
      0.0045, 16, 6, { capEnds: true }
    );
    const wireMesh = markNamedPart(makeMesh('trap_tripwire_line', wireGeo, matCore, false));
    animGroup.add(wireMesh);
    wireGeo.dispose();

    const tagGeo = makeRoundedBox(0.048, 0.054, 0.008, 0.003, 1, 2.4);
    const wireTag = makeMesh('trap_tripwire_tag', tagGeo, matGrip);
    wireTag.position.set(0, wireY - 0.038, postZ + 0.012);
    wireTag.rotation.z = 0.06;
    animGroup.add(wireTag);
    tagGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.pitFloorY + 0.045, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.plankThick + L.nailH + 0.012, L.boardD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('slot_1', leverOffset, [0.036, 0.228, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_trap_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(lidOffset, {
    name: 'col_trap_board',
    type: 'box',
    parentNode: lidOffset,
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