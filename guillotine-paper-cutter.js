// Asset: guillotine_paper_cutter | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'guillotine_paper_cutter',
  name: 'Guillotine Paper Cutter',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'hinged_lever', 'sliding_guide', 'customizable_colorway'],
  sceneTags: ['office', 'studio', 'paper_cutter', 'guillotine', 'trimmer', 'stationery', 'retro_tech', 'craft'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the calibrated cutting bed for placing paper sheets, blueprints, or stationery',
    interior_socket: 'Guide rail alignment zone for magnetic accessories or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_maple',
      options: ['vintage_maple', 'studio_slate', 'retro_cream']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.64,
      step: 0.02
    },
    hasPaperStack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Vintage Maple Trimmer',
      values: { colorway: 'vintage_maple', accentColor: '', boardWidth: 0.48, hasPaperStack: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Slate Latched',
      values: { colorway: 'studio_slate', accentColor: '', boardWidth: 0.38, hasPaperStack: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Studio A3 Cutter',
      values: { colorway: 'retro_cream', accentColor: '', boardWidth: 0.64, hasPaperStack: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Laser-Guided Night Trim',
      values: { colorway: 'studio_slate', accentColor: '#00E5FF', boardWidth: 0.50, hasPaperStack: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Drafting Bed',
      values: { colorway: 'vintage_maple', accentColor: '#FF9E2C', boardWidth: 0.60, hasPaperStack: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_desk_stapler',
    'drafting_architect_lamp',
    'desktop_rotary_pencil_sharpener',
    'metal_paper_tray_organizer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_maple', 'studio_slate', 'retro_cream'], 'vintage_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.38, 0.64, 0.48);
  const hasPaperStack = options.hasPaperStack !== undefined ? Boolean(options.hasPaperStack) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasPaperStack, openAmount, nightMode, scale: scaleVal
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
    vintage_maple: {
      board: '#C7965B',
      frame: '#2E5B48',
      steel: '#C4CFD9',
      iron: '#3A414A',
      brass: '#D4A24C',
      grip: '#C93B4B',
      rubber: '#2A2F36',
      paper: '#F6F1E6',
      laser: '#FF3B4E',
      gridInk: '#3D2B1B'
    },
    studio_slate: {
      board: '#4A525E',
      frame: '#2C323B',
      steel: '#CFD9E3',
      iron: '#262B33',
      brass: '#D4A24C',
      grip: '#2F6FD6',
      rubber: '#1F2329',
      paper: '#F4F6F8',
      laser: '#00E5FF',
      gridInk: '#DCE6F0'
    },
    retro_cream: {
      board: '#E6DCC6',
      frame: '#4D867A',
      steel: '#C2CDD8',
      iron: '#4A3B2D',
      brass: '#D9A74A',
      grip: '#DF782C',
      rubber: '#342D26',
      paper: '#FFFDF7',
      laser: '#FF9E2C',
      gridInk: '#3B4A46'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_maple;
  const gripHex = resolveHex(accentColor, pal.grip);
  const laserHex = resolveHex(accentColor, pal.laser);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardD = 0.56 * S;
  const boardH = 0.032 * S;
  const footH = 0.016 * S;
  const bedTopY = footH + boardH;
  const railH = 0.022 * S;
  const railD = 0.030 * S;
  const railZ = -boardD * 0.5 + railD * 0.5 + 0.006 * S;
  const cutX = boardW * 0.5 + 0.004 * S;
  const hingeX = cutX + 0.015 * S;
  const hingeY = bedTopY + 0.024 * S;
  const hingeZ = -boardD * 0.5 + 0.030 * S;
  const bladeLen = boardD - 0.022 * S;
  const guideBaseX = -boardW * 0.14;
  const rFootBot = 0.022 * S;
  const rFootTop = 0.017 * S;
  const rBolt = 0.012 * S;
  const rHandle = 0.020 * S;

  const L = strictLayout({
    S, boardW, boardD, boardH, footH, bedTopY, railH, railD, railZ,
    cutX, hingeX, hingeY, hingeZ, bladeLen, guideBaseX,
    rFootBot, rFootTop, rBolt, rHandle
  });

  const isMaple = colorway === 'vintage_maple';
  const matBoard = makeMat('mat_cutter_board', isMaple ? 'wood_natural' : 'primary_surface', {
    color: pal.board,
    roughness: isMaple ? 0.72 : 0.48,
    metalness: 0.02,
    microTexture: true,
    microKind: isMaple ? 'wood' : 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matFrame = makeMat('mat_cutter_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.36,
    metalness: 0.32,
    hdrMetalness: 0.55
  });
  const matSteel = makeMat('mat_cutter_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_cutter_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_cutter_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGrip = makeMat('mat_cutter_grip', 'cloth_accent', {
    color: gripHex,
    roughness: 0.42,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_cutter_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPaper = makeMat('mat_cutter_paper', 'primary_surface', {
    color: pal.paper,
    roughness: 0.84,
    metalness: 0.0
  });
  const matGlass = makeMat('mat_cutter_guard_glass', 'glass_clear', {
    color: '#DDF2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLaser = makeMat('mat_cutter_laser', 'emissive_core', {
    color: laserHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: laserHex,
    emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: laserHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: laserHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_maple;
    const gHex = rHex(applied.accentColor, p.grip);
    const lHex = rHex(applied.accentColor, p.laser);
    if (matByName.mat_cutter_board) matByName.mat_cutter_board.color.set(p.board);
    if (matByName.mat_cutter_frame) matByName.mat_cutter_frame.color.set(p.frame);
    if (matByName.mat_cutter_steel) matByName.mat_cutter_steel.color.set(p.steel);
    if (matByName.mat_cutter_iron) matByName.mat_cutter_iron.color.set(p.iron);
    if (matByName.mat_cutter_brass) matByName.mat_cutter_brass.color.set(p.brass);
    if (matByName.mat_cutter_grip) matByName.mat_cutter_grip.color.set(gHex);
    if (matByName.mat_cutter_rubber) matByName.mat_cutter_rubber.color.set(p.rubber);
    if (matByName.mat_cutter_paper) matByName.mat_cutter_paper.color.set(p.paper);
    if (matByName.mat_cutter_laser) {
      matByName.mat_cutter_laser.color.set(lHex);
      setDayEmissive(matByName.mat_cutter_laser, lHex, 0.18);
      setNightEmissive(matByName.mat_cutter_laser, lHex, 1.55);
    }
  });

  // 1. Anti-slip rubber feet (4x)
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFootBot, 0],
    [L.rFootBot, 0.004 * S],
    [L.rFootTop, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cutter_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.boardW * 0.5 - 0.045 * S), 0, sz * (L.boardD * 0.5 - 0.048 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Under-bed steel chassis apron & main cutting baseboard
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.028 * S, 0.012 * S, L.boardD - 0.028 * S, 0.004 * S, 1, 2.6));
  const apronMesh = makeMesh('cutter_under_apron', apronGeo, matFrame);
  apronMesh.position.set(0, L.footH + 0.003 * S, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.boardH, L.boardD, 0.008 * S, 2, 2.45));
  const boardMesh = markNamedPart(makeMesh('cutter_board', boardGeo, matBoard));
  boardMesh.position.set(0, L.footH + L.boardH * 0.5, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Calibrated cutting grid decal on top of board
  const matGridDecal = makeCanvasDecal('mat_cutter_grid_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const pad = 22;
    ctx2d.strokeStyle = pal.gridInk;
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(pad, pad, w - pad * 2, h - pad * 2);

    const cols = 10;
    const rows = 12;
    const cw = (w - pad * 2) / cols;
    const rh = (h - pad * 2) / rows;
    ctx2d.lineWidth = 1.2;
    for (let i = 1; i < cols; i++) {
      const gx = pad + i * cw;
      ctx2d.globalAlpha = i % 2 === 0 ? 0.72 : 0.36;
      ctx2d.beginPath();
      ctx2d.moveTo(gx, pad);
      ctx2d.lineTo(gx, h - pad);
      ctx2d.stroke();
    }
    for (let j = 1; j < rows; j++) {
      const gy = pad + j * rh;
      ctx2d.globalAlpha = j % 2 === 0 ? 0.72 : 0.36;
      ctx2d.beginPath();
      ctx2d.moveTo(pad, gy);
      ctx2d.lineTo(w - pad, gy);
      ctx2d.stroke();
    }

    // Standard paper format crop guides (A4 / B5 / A5)
    ctx2d.globalAlpha = 0.85;
    ctx2d.setLineDash([8, 6]);
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(w - pad - cw * 6.5, pad, cw * 6.5, rh * 8.5);
    ctx2d.strokeRect(w - pad - cw * 4.6, pad, cw * 4.6, rh * 6.0);
    ctx2d.setLineDash([]);

    // Protractor 45-deg guide
    ctx2d.globalAlpha = 0.55;
    ctx2d.beginPath();
    ctx2d.moveTo(w - pad, pad);
    ctx2d.lineTo(w - pad - cw * 5.0, pad + rh * 5.0);
    ctx2d.stroke();

    // Crisp typography with maxWidth
    ctx2d.globalAlpha = 0.92;
    ctx2d.fillStyle = pal.gridInk;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('A4', w - pad - cw * 6.3, pad + rh * 8.3, 60);
    ctx2d.fillText('A5', w - pad - cw * 4.4, pad + rh * 5.8, 60);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRECISION TRIMMER • 480MM', pad + 14, h - pad - 14, w - pad * 2 - 28);
  }, { width: 512, height: 512, roughness: 0.58, metalness: 0.02 });
  mountSurfaceDecal('cutter_bed_grid', boardMesh, matGridDecal, [L.boardW - 0.055 * S, L.boardD - 0.085 * S], {
    face: '+y',
    offsetUV: [-0.012 * S, -0.018 * S],
    surfaceOffset: 0.0028 * S,
    parent: animGroup
  });

  // Rear spec plate decal on -Z for back_34 polish
  const matSpecDecal = makeCanvasDecal('mat_cutter_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2E7CF';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('MODEL PC-480', 18, 30, w - 36);
    ctx2d.font = '13px monospace';
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillText('HARDENED STEEL BLADE', 18, 52, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.45 });
  mountSurfaceDecal('cutter_rear_spec_plate', boardMesh, matSpecDecal, [0.11 * S, 0.022 * S], {
    face: '-z',
    offsetUV: [-0.04 * S, 0],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 3. Top alignment ruler rail at rear (-Z)
  const railLen = L.boardW - 0.036 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(railLen, L.railH, L.railD, 0.004 * S, 2, 2.55));
  const railMesh = markNamedPart(makeMesh('cutter_ruler_rail', railGeo, matFrame));
  railMesh.position.set(-0.012 * S, L.bedTopY + L.railH * 0.5 - 0.004 * S, L.railZ);
  animGroup.add(railMesh);
  railGeo.dispose();

  const matRulerDecal = makeCanvasDecal('mat_cutter_ruler_scale', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E5ECF2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242B';
    const ticks = 30;
    for (let i = 0; i <= ticks; i++) {
      const tx = 14 + (i / ticks) * (w - 28);
      const isMajor = i % 5 === 0;
      const th = isMajor ? h * 0.48 : h * 0.26;
      ctx2d.fillRect(tx - 1, h - th, 2, th);
      if (isMajor) {
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText(String(30 - i), tx - 9, 20, 28);
      }
    }
  }, { width: 512, height: 64, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('cutter_ruler_scale', railMesh, matRulerDecal, [railLen - 0.024 * S, L.railD * 0.72], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0022 * S,
    parent: animGroup
  });

  const screwGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.005 * S, 8);
  for (const [si, sx] of [-railLen * 0.44, 0, railLen * 0.44].entries()) {
    const screw = makeMesh(`cutter_rail_screw_${si + 1}`, screwGeo, matBrass);
    screw.position.set(-0.012 * S + sx, L.bedTopY + L.railH - 0.003 * S, L.railZ - L.railD * 0.22);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  // 4. Sliding magnetic paper guide (prismatic_slide along X)
  const guidePivot = markNamedPart(mountPivotAtLocal('guide_slide_pivot', animGroup, [L.guideBaseX, L.bedTopY + 0.004 * S, L.railZ + L.railD * 0.5], {
    role: 'guide_slide',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-L.boardW * 0.24, L.boardW * 0.26] },
    defaultOpenRatio: 0.5
  }));
  const guideOffset = makeOffsetGroup(guidePivot, 'guide_slide_offset', { pos: [0, 0, 0] });

  const guideCarriageGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.040 * S, 0.004 * S, 1, 2.5));
  const guideCarriage = makeMesh('cutter_guide_carriage', guideCarriageGeo, matIron);
  guideCarriage.position.set(0, 0.010 * S, -0.006 * S);
  guideOffset.add(guideCarriage);
  guideCarriageGeo.dispose();

  const guideFenceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, 0.17 * S, 0.003 * S, 1, 2.5));
  const guideFence = makeMesh('cutter_guide_fence', guideFenceGeo, matSteel);
  guideFence.position.set(0, 0.005 * S, 0.090 * S);
  guideOffset.add(guideFence);
  guideFenceGeo.dispose();

  const thumbKnobGeo = makeLatheProfile([
    [0, 0],
    [0.005 * S, 0],
    [0.005 * S, 0.010 * S],
    [0.013 * S, 0.012 * S],
    [0.013 * S, 0.022 * S],
    [0.010 * S, 0.025 * S],
    [0, 0.025 * S]
  ], 12);
  const thumbKnob = makeMesh('cutter_guide_knob', thumbKnobGeo, matBrass);
  thumbKnob.position.set(0, 0.020 * S, -0.006 * S);
  guideOffset.add(thumbKnob);
  thumbKnobGeo.dispose();

  // 5. Hardened lower shear edge, rear pivot trunnion, tension spring & front safety latch
  const shearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.024 * S, L.boardD - 0.008 * S, 0.003 * S, 1, 2.6));
  const shearBar = markNamedPart(makeMesh('cutter_lower_shear_edge', shearBarGeo, matSteel));
  shearBar.position.set(L.cutX - 0.004 * S, L.bedTopY - 0.010 * S, 0);
  animGroup.add(shearBar);
  shearBarGeo.dispose();

  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.064 * S, 0.006 * S, 2, 2.5));
  const trunnion = markNamedPart(makeMesh('cutter_pivot_bracket', trunnionGeo, matIron));
  trunnion.position.set(L.cutX + 0.004 * S, L.bedTopY + 0.012 * S, L.hingeZ);
  animGroup.add(trunnion);
  trunnionGeo.dispose();

  // Brass pivot axle bolt spanning trunnion & blade boss
  const axleBoltGeo = makeLatheProfile([
    [0, -0.024 * S],
    [L.rBolt * 0.65, -0.024 * S],
    [L.rBolt * 0.65, 0.020 * S],
    [L.rBolt, 0.021 * S],
    [L.rBolt, 0.029 * S],
    [L.rBolt * 0.85, 0.031 * S],
    [0, 0.031 * S]
  ], 10);
  const axleBolt = makeMesh('cutter_pivot_bolt', axleBoltGeo, matBrass);
  axleBolt.rotation.z = -Math.PI / 2;
  axleBolt.position.set(L.hingeX, L.hingeY, L.hingeZ);
  animGroup.add(axleBolt);
  axleBoltGeo.dispose();

  // Helical torsion spring collar around pivot
  const springPts = [];
  const springTurns = 3.2;
  const springSteps = 28;
  for (let i = 0; i <= springSteps; i++) {
    const t = i / springSteps;
    const ang = t * Math.PI * 2 * springTurns;
    const rSpring = 0.016 * S;
    springPts.push([
      L.hingeX - 0.018 * S - t * 0.016 * S,
      L.hingeY + Math.cos(ang) * rSpring,
      L.hingeZ + Math.sin(ang) * rSpring
    ]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0032 * S, 28, 6);
  const springMesh = makeMesh('cutter_tension_spring', springGeo, matSteel);
  animGroup.add(springMesh);
  springGeo.dispose();

  // Front safety latch J-hook on +X front corner
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, -0.018 * S],
    [0.014 * S, -0.018 * S],
    [0.014 * S, 0.026 * S],
    [0.004 * S, 0.032 * S],
    [-0.004 * S, 0.022 * S],
    [0.004 * S, 0.016 * S],
    [0.004 * S, -0.006 * S],
    [-0.014 * S, -0.006 * S]
  ], 0.012 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const latchMesh = makeMesh('cutter_front_latch', latchGeo, matIron);
  latchMesh.position.set(L.cutX + 0.008 * S, L.bedTopY + 0.006 * S, L.boardD * 0.5 - 0.022 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // 6. Transparent acrylic safety finger guard & laser alignment pod
  const guardX = L.cutX - 0.024 * S;
  const guardPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  for (const [pi, pz] of [-L.boardD * 0.32, L.boardD * 0.36].entries()) {
    const post = makeMesh(`cutter_guard_post_${pi + 1}`, guardPostGeo, matIron);
    post.position.set(guardX - 0.008 * S, L.bedTopY + 0.018 * S, pz);
    animGroup.add(post);
  }
  guardPostGeo.dispose();

  const guardShieldGeo = makeBeveledExtrude([
    [-0.016 * S, 0],
    [-0.008 * S, 0],
    [0.005 * S, 0.038 * S],
    [-0.003 * S, 0.042 * S]
  ], L.boardD * 0.78, 0.0015 * S, { axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1 });
  const guardShield = markNamedPart(makeMesh('cutter_safety_guard', guardShieldGeo, matGlass, false));
  guardShield.position.set(guardX, L.bedTopY + 0.005 * S, 0.02 * S);
  animGroup.add(guardShield);
  guardShieldGeo.dispose();

  // Optical laser emitter pod mounted on rear guard area
  const laserPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.020 * S, 0.036 * S, 0.004 * S, 1, 2.5));
  const laserPod = makeMesh('cutter_laser_pod', laserPodGeo, matIron);
  laserPod.position.set(guardX - 0.004 * S, L.bedTopY + 0.042 * S, L.railZ + 0.026 * S);
  animGroup.add(laserPod);
  laserPodGeo.dispose();

  const laserLensGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, 0.008 * S, 10);
  const laserLens = makeMesh('cutter_laser_lens', laserLensGeo, matLaser, false);
  laserLens.rotation.x = Math.PI / 2;
  laserLens.position.set(guardX - 0.004 * S, L.bedTopY + 0.042 * S, L.railZ + 0.044 * S);
  animGroup.add(laserLens);
  laserLensGeo.dispose();

  // Thin localized laser cut-line indicator strip along cutting bed edge
  const laserStripGeo = makeRoundedBox(0.0035 * S, 0.0022 * S, L.boardD * 0.78, 0.0008 * S, 1, 2.2);
  const laserStrip = makeMesh('cutter_laser_beam_line', laserStripGeo, matLaser, false);
  laserStrip.position.set(L.cutX - 0.009 * S, L.bedTopY + 0.0018 * S, 0.02 * S);
  animGroup.add(laserStrip);
  laserStripGeo.dispose();

  // 7. Hinged Guillotine Blade Arm (Zeroed lever_pivot + lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.hingeX, L.hingeY, L.hingeZ], {
    role: 'lever_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.08, 0, 0] });

  // Pivot collar boss centered at [0,0,0] inside leverOffset
  const bossGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.022 * S, -0.008 * S],
    [0.022 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14);
  const bossMesh = makeMesh('cutter_blade_boss', bossGeo, matIron);
  bossMesh.rotation.z = -Math.PI / 2;
  leverOffset.add(bossMesh);
  bossGeo.dispose();

  // Curved guillotine steel blade (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u), so u = +Z, v = +Y)
  const bladePts = [
    [-0.018 * S, -0.014 * S],
    [L.bladeLen * 0.25, -0.020 * S],
    [L.bladeLen * 0.58, -0.018 * S],
    [L.bladeLen * 0.88, -0.006 * S],
    [L.bladeLen + 0.014 * S, 0.010 * S],
    [L.bladeLen + 0.010 * S, 0.028 * S],
    [L.bladeLen * 0.72, 0.024 * S],
    [L.bladeLen * 0.34, 0.022 * S],
    [-0.016 * S, 0.018 * S]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.007 * S, 0.0022 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const bladeMesh = markNamedPart(makeMesh('cutter_guillotine_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, 0, 0);
  leverOffset.add(bladeMesh);
  bladeGeo.dispose();

  // Reinforced painted enamel spine rib along top of blade
  const spinePts = [
    [0.002 * S, 0.019 * S, -0.008 * S],
    [0.002 * S, 0.023 * S, L.bladeLen * 0.35],
    [0.002 * S, 0.025 * S, L.bladeLen * 0.72],
    [0.002 * S, 0.027 * S, L.bladeLen + 0.008 * S]
  ];
  const spineGeo = makeTaperedTube(spinePts, 0.0065 * S, 18, 8, { profile: 'd_trim', aspect: 1.15, normalHint: [0, 1, 0] });
  const spineMesh = makeMesh('cutter_blade_spine', spineGeo, matFrame);
  leverOffset.add(spineMesh);
  spineGeo.dispose();

  // Brass mounting rivets along blade spine (3x)
  const bRivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
  for (const [ri, rz] of [L.bladeLen * 0.22, L.bladeLen * 0.54, L.bladeLen * 0.84].entries()) {
    const rivet = makeMesh(`cutter_blade_rivet_${ri + 1}`, bRivetGeo, matBrass);
    rivet.position.set(0.0055 * S, 0.015 * S, rz);
    leverOffset.add(rivet);
  }
  bRivetGeo.dispose();

  // Steel tang bridge connecting blade tip to ergonomic grip
  makeStrutBetween(
    'cutter_handle_tang',
    [0.002 * S, 0.018 * S, L.bladeLen - 0.006 * S],
    [0.004 * S, 0.032 * S, L.bladeLen + 0.048 * S],
    [0.007 * S, 0.0085 * S],
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: leverOffset }
  );

  // Ergonomic contoured handle (vinyl_chibi chunky lathe grip)
  const handleLen = 0.118 * S;
  const handleGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 0.72, 0],
    [L.rHandle * 0.88, handleLen * 0.14],
    [L.rHandle * 1.12, handleLen * 0.42],
    [L.rHandle * 1.05, handleLen * 0.72],
    [L.rHandle * 0.92, handleLen * 0.92],
    [L.rHandle * 0.65, handleLen],
    [0, handleLen]
  ], 14);
  const handleMesh = markNamedPart(makeMesh('cutter_ergonomic_handle', handleGeo, matGrip));
  handleMesh.rotation.x = Math.PI / 2 - 0.14;
  handleMesh.position.set(0.004 * S, 0.030 * S, L.bladeLen + 0.034 * S);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  // Brass ferrule collar at handle base
  const ferruleGeo = new THREE.CylinderGeometry(L.rHandle * 0.80, L.rHandle * 0.74, 0.014 * S, 12);
  const ferruleMesh = makeMesh('cutter_handle_ferrule', ferruleGeo, matBrass);
  ferruleMesh.rotation.x = Math.PI / 2 - 0.14;
  ferruleMesh.position.set(0.004 * S, 0.030 * S, L.bladeLen + 0.036 * S);
  leverOffset.add(ferruleMesh);
  ferruleGeo.dispose();

  // 8. Optional Paper Stack & Freshly Trimmed Offcut (structure knob)
  if (hasPaperStack) {
    const stackW = Math.min(L.boardW * 0.56, 0.28 * S);
    const stackD = L.boardD * 0.62;
    const stackH = 0.010 * S;
    const stackX = L.cutX - 0.016 * S - stackW * 0.5;
    const stackZ = L.railZ + L.railD * 0.5 + stackD * 0.5 + 0.008 * S;

    const stackGeo = makeRoundedBox(stackW, stackH, stackD, 0.0018 * S, 1, 2.2);
    const stackMesh = markNamedPart(makeMesh('cutter_paper_stack', stackGeo, matPaper));
    stackMesh.position.set(stackX, L.bedTopY + stackH * 0.5, stackZ);
    animGroup.add(stackMesh);
    stackGeo.dispose();

    // Slightly fanned top sheet for natural tactile charm
    const topSheetGeo = makeRoundedBox(stackW * 0.99, 0.0024 * S, stackD * 0.99, 0.0006 * S, 1, 2.2);
    const topSheet = makeMesh('cutter_paper_top_sheet', topSheetGeo, matPaper);
    topSheet.position.set(stackX - 0.003 * S, L.bedTopY + stackH + 0.0012 * S, stackZ + 0.002 * S);
    topSheet.rotation.y = 0.025;
    animGroup.add(topSheet);
    topSheetGeo.dispose();

    // Minimalist printed draft layout decal on top sheet
    const matDraftDecal = makeCanvasDecal('mat_cutter_paper_draft', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A4A5E';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#52657A';
      ctx2d.fillRect(36, 40, w * 0.45, 14);
      ctx2d.fillStyle = '#9AA8B8';
      for (let r = 0; r < 6; r++) {
        ctx2d.fillRect(36, 74 + r * 22, w * (0.68 - (r % 2) * 0.14), 8);
      }
      ctx2d.strokeStyle = '#D94B4B';
      ctx2d.setLineDash([8, 6]);
      ctx2d.lineWidth = 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(w - 30, 12);
      ctx2d.lineTo(w - 30, h - 12);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.80, metalness: 0.0 });
    mountSurfaceDecal('cutter_paper_print', topSheet, matDraftDecal, [stackW * 0.88, stackD * 0.88], {
      face: '+y',
      offsetUV: [0, 0],
      surfaceOffset: 0.0016 * S,
      parent: topSheet
    });

    // Freshly trimmed offcut paper strip resting on desk outside cutting edge
    const offcutGeo = makeRoundedBox(0.026 * S, 0.0035 * S, stackD * 0.94, 0.0008 * S, 1, 2.2);
    const offcutMesh = makeMesh('cutter_paper_offcut', offcutGeo, matPaper);
    offcutMesh.position.set(L.cutX + 0.044 * S, 0.0018 * S, stackZ + 0.012 * S);
    offcutMesh.rotation.y = -0.11;
    animGroup.add(offcutMesh);
    offcutGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [-0.02 * S, L.bedTopY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', guideOffset, [0, 0.026 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider(boardMesh, {
    name: 'col_cutter_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_cutter_blade_arm',
    type: 'box',
    parentNode: leverOffset,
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