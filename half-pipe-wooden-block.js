// Asset: half_pipe_wooden_block | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'half_pipe_wooden_block',
  name: 'Half Pipe Wooden Block',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ramp_obstacle', 'modular_track_piece', 'customizable_colorway'],
  sceneTags: ['minigame', 'half_pipe', 'wooden_block', 'ramp', 'toy', 'skate', 'track', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    entry_port: 'Front trough entrance at +Z for snapping adjacent wooden track blocks',
    exit_port: 'Rear trough exit at -Z for chaining modular ramps or straightaways',
    interior_socket: 'Center of the concave half-pipe floor for rolling balls, pickups, or triggers',
    top_stack: 'Flat left upper deck surface for stacking small props or score flags'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_maple',
      options: ['warm_maple', 'skate_birch', 'walnut_studio']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blockLength: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.80,
      step: 0.10
    },
    hasSideRails: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasConnectorPegs: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Warm Maple Half Pipe',
      values: { colorway: 'warm_maple', accentColor: '', blockLength: 1.20, hasSideRails: true, hasConnectorPegs: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Birch Block',
      values: { colorway: 'skate_birch', accentColor: '', blockLength: 0.80, hasSideRails: false, hasConnectorPegs: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Long Studio Walnut Ramp',
      values: { colorway: 'walnut_studio', accentColor: '', blockLength: 1.80, hasSideRails: true, hasConnectorPegs: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Guide Night Ramp',
      values: { colorway: 'walnut_studio', accentColor: '#00E5FF', blockLength: 1.30, hasSideRails: true, hasConnectorPegs: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Deck Birch Track',
      values: { colorway: 'skate_birch', accentColor: '#FF9E2C', blockLength: 1.50, hasSideRails: false, hasConnectorPegs: true, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'quarter_pipe_wooden_block',
    'wooden_marble_run_bridge',
    'mini_skate_rail_prop',
    'wooden_launch_ramp_block'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_maple', 'skate_birch', 'walnut_studio'], 'warm_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blockLength = clamp(options.blockLength, 0.80, 1.80, 1.20);
  const hasSideRails = options.hasSideRails !== undefined ? Boolean(options.hasSideRails) : true;
  const hasConnectorPegs = options.hasConnectorPegs !== undefined ? Boolean(options.hasConnectorPegs) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, blockLength, hasSideRails, hasConnectorPegs, nightMode, scale: scaleVal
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
    warm_maple:    { wood: '#C58B52', darkWood: '#7D4E28', steel: '#B8C4D0', brass: '#D4A24C', rubber: '#333942', glow: '#FF9E2C', decalBg: '#6E4726', decalInk: '#FFF6E5' },
    skate_birch:   { wood: '#DFC191', darkWood: '#9A6D3E', steel: '#C2CDD8', brass: '#D8A852', rubber: '#2E343D', glow: '#3FB950', decalBg: '#5C442B', decalInk: '#FFF6E5' },
    walnut_studio: { wood: '#8B5A36', darkWood: '#4E311D', steel: '#9AA7B5', brass: '#E0B254', rubber: '#262B33', glow: '#00E5FF', decalBg: '#3A2416', decalInk: '#F5DFC2' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const blockW = 1.08 * S;
  const halfW = blockW * 0.5;
  const blockL = blockLength * S;
  const halfL = blockL * 0.5;
  const blockH = 0.54 * S;
  const deckW = 0.17 * S;
  const rPipe = halfW - deckW;
  const floorThick = 0.12 * S;
  const pipeDepth = blockH - floorThick;
  const footH = 0.026 * S;
  const runnerH = 0.036 * S;
  const baseLiftY = footH + runnerH * 0.65;
  const deckTopY = baseLiftY + blockH;
  const floorY = baseLiftY + floorThick;
  const deckCenterX = halfW - deckW * 0.5;
  const rCoping = 0.020 * S;
  const rRivet = 0.011 * S;
  const rPost = 0.018 * S;
  const rPeg = 0.028 * S;
  const railH = 0.17 * S;

  const L = strictLayout({
    S, blockW, halfW, blockL, halfL, blockH, deckW, rPipe, floorThick, pipeDepth,
    footH, runnerH, baseLiftY, deckTopY, floorY, deckCenterX,
    rCoping, rRivet, rPost, rPeg, railH,
    hasSideRails, hasConnectorPegs
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWoodMain = makeMat('mat_block_wood_main', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02, aoMode: 'warm'
  });
  const matWoodDark = makeMat('mat_block_wood_dark', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.03, aoMode: 'warm'
  });
  const matSteel = makeMat('mat_coping_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_hardware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_rubber_feet', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGuideGlow = makeMat('mat_guide_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_maple;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_block_wood_main) matByName.mat_block_wood_main.color.set(p.wood);
    if (matByName.mat_block_wood_dark) matByName.mat_block_wood_dark.color.set(p.darkWood);
    if (matByName.mat_coping_steel) matByName.mat_coping_steel.color.set(p.steel);
    if (matByName.mat_hardware_brass) matByName.mat_hardware_brass.color.set(p.brass);
    if (matByName.mat_rubber_feet) matByName.mat_rubber_feet.color.set(p.rubber);
    if (matByName.mat_guide_glow) {
      matByName.mat_guide_glow.color.set(gHex);
      setDayEmissive(matByName.mat_guide_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_guide_glow, gHex, 1.45);
    }
  });

  // 1. Primary sculpted half-pipe U-trough wooden block
  const arcSegs = lodSeg(18, 12);
  const pipePts = [
    [-L.halfW, 0],
    [L.halfW, 0],
    [L.halfW, L.blockH]
  ];
  for (let i = 0; i <= arcSegs; i++) {
    const t = (i / arcSegs) * Math.PI;
    pipePts.push([
      Math.cos(t) * L.rPipe,
      L.blockH - Math.sin(t) * L.pipeDepth
    ]);
  }
  pipePts.push([-L.halfW, L.blockH]);

  const bodyBevel = 0.012 * S;
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    pipePts,
    L.blockL - bodyBevel * 2,
    bodyBevel,
    { axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true, bevelHighlight: 0.14 }
  ));
  const bodyMesh = markNamedPart(makeMesh('half_pipe_body', bodyGeo, matWoodMain));
  bodyMesh.position.set(0, L.baseLiftY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 2. Base structural timber runners and non-slip rubber pads
  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deckW * 1.15, L.runnerH + 0.014 * S, L.blockL - 0.05 * S, 0.008 * S, 2, smoothVal
  ));
  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.14 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const runner = markNamedPart(makeMesh(`base_runner_${sideTag}`, runnerGeo, matWoodDark));
    runner.position.set(sx * (L.halfW - L.deckW * 0.65), L.footH + L.runnerH * 0.5, 0);
    animGroup.add(runner);

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const foot = makeMesh(`rubber_foot_${sideTag}_${endTag}`, footGeo, matRubber);
      foot.position.set(sx * (L.halfW - L.deckW * 0.65), L.footH * 0.5, sz * (L.halfL - 0.14 * S));
      animGroup.add(foot);
    }
  }
  runnerGeo.dispose();
  footGeo.dispose();

  // 3. Trough center inlay plank & end-lip timber trim strips
  const inlayGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.09 * S, 0.014 * S, L.blockL - 0.036 * S, 0.004 * S, 1, 2.6
  ));
  const inlayMesh = markNamedPart(makeMesh('trough_center_inlay', inlayGeo, matWoodDark));
  inlayMesh.position.set(0, L.floorY + 0.003 * S, 0);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const endLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.rPipe * 0.95, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.6
  ));
  for (const sz of [-1, 1]) {
    const lip = makeMesh(`trough_end_lip_${sz > 0 ? 'f' : 'b'}`, endLipGeo, matWoodDark);
    lip.position.set(0, L.baseLiftY + L.floorThick * 0.45, sz * (L.halfL - 0.004 * S));
    animGroup.add(lip);
  }
  endLipGeo.dispose();

  // 4. Twin brushed-steel coping rails with lathe end-cap collars & clamps
  const copingGeo = makeTaperedTube(
    [[0, 0, -L.halfL + 0.018 * S], [0, 0, L.halfL - 0.018 * S]],
    L.rCoping,
    lodSeg(10, 6),
    lodSeg(12, 8),
    { capEnds: true }
  );
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rCoping * 1.24, -0.014 * S],
    [L.rCoping * 1.28, 0.004 * S],
    [L.rCoping * 0.85, 0.016 * S],
    [0, 0.016 * S]
  ], lodSeg(12, 8)));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.044 * S, 0.022 * S, 0.052 * S, 0.006 * S, 1, 2.8
  ));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const copingX = sx * (L.rPipe + 0.004 * S);
    const copingY = L.deckTopY + L.rCoping * 0.35;

    const coping = markNamedPart(makeMesh(`coping_rail_${sideTag}`, copingGeo, matSteel));
    coping.position.set(copingX, copingY, 0);
    animGroup.add(coping);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`coping_cap_${sideTag}_${sz > 0 ? 'f' : 'b'}`, capGeo, matBrass);
      cap.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
      cap.position.set(copingX, copingY, sz * (L.halfL - 0.012 * S));
      animGroup.add(cap);
    }

    for (const [ci, cz] of [[1, -L.halfL * 0.55], [2, 0], [3, L.halfL * 0.55]]) {
      const clampMesh = makeMesh(`coping_clamp_${sideTag}_${ci}`, clampGeo, matBrass);
      clampMesh.position.set(sx * (L.rPipe + 0.026 * S), L.deckTopY + 0.004 * S, cz);
      animGroup.add(clampMesh);
    }
  }
  copingGeo.dispose();
  capGeo.dispose();
  clampGeo.dispose();

  // 5. Sculpted side recessed frames, wooden plaques, brass L-brackets, rivets & decals
  const panelLen = L.blockL * 0.68;
  const panelH = L.blockH * 0.64;
  const panelDepth = 0.024 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.012 * S, panelH - 0.072 * S, panelLen - 0.072 * S, 0.004 * S, 1, 2.4
  ));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.036 * S, 0.095 * S, 0.095 * S, 0.008 * S, 1, 3.0
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  const matSideStencil = makeCanvasDecal('mat_block_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    // Stylized half-pipe arc emblem
    ctx2d.strokeStyle = pal.decalInk;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.28);
    ctx2d.lineTo(w * 0.26, h * 0.28);
    ctx2d.arc(w * 0.5, h * 0.28, w * 0.24, Math.PI, 0, true);
    ctx2d.lineTo(w * 0.84, h * 0.28);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.decalInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HALF PIPE · 01', w * 0.5, h * 0.78, w - 56);
  }, { width: 512, height: 256, roughness: 0.56, metalness: 0.08 });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const faceDir = sx > 0 ? '+x' : '-x';

    const sideFrameGeo = makeRecessedPanel(
      panelDepth, panelH, panelLen, 0.032 * S, 0.010 * S, 0.006 * S, { upAxis: faceDir }
    );
    const sideFrame = markNamedPart(makeMesh(`side_panel_${sideTag}`, sideFrameGeo, matWoodDark));
    sideFrame.position.set(sx * (L.halfW + panelDepth * 0.35), L.baseLiftY + L.blockH * 0.48, 0);
    animGroup.add(sideFrame);
    sideFrameGeo.dispose();

    const plaque = makeMesh(`side_plaque_${sideTag}`, plaqueGeo, matWoodMain);
    plaque.position.set(sx * (L.halfW + panelDepth * 0.48), L.baseLiftY + L.blockH * 0.48, 0);
    animGroup.add(plaque);

    mountSurfaceDecal(`side_stencil_${sideTag}`, plaque, matSideStencil, [panelLen * 0.72, panelH * 0.62], {
      face: faceDir,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const brk = makeMesh(`corner_bracket_${sideTag}_${endTag}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.halfW - 0.004 * S), L.baseLiftY + 0.055 * S, sz * (L.halfL - 0.058 * S));
      animGroup.add(brk);

      for (const [ri, ry] of [[1, 0.030 * S], [2, 0.082 * S]]) {
        const rv = makeMesh(`bracket_rivet_${sideTag}_${endTag}_${ri}`, rivetGeo, matSteel);
        rv.position.set(sx * (L.halfW + 0.016 * S), L.baseLiftY + ry, sz * (L.halfL - 0.058 * S));
        animGroup.add(rv);
      }
    }
  }
  plaqueGeo.dispose();
  bracketGeo.dispose();
  rivetGeo.dispose();

  // 6. Localized corner guide LED bezels & emissive pips (nightMode accent <= 8%)
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026 * S, 0],
    [0.024 * S, 0.010 * S],
    [0.018 * S, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(10, 8)));
  const pipGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const sz of [-1, 1]) {
      const endTag = sz > 0 ? 'f' : 'b';
      const gx = sx * L.deckCenterX;
      const gz = sz * (L.halfL - 0.075 * S);

      const bezel = makeMesh(`guide_bezel_${sideTag}_${endTag}`, bezelGeo, matBrass);
      bezel.position.set(gx, L.deckTopY - 0.002 * S, gz);
      animGroup.add(bezel);

      const pip = makeMesh(`guide_pip_${sideTag}_${endTag}`, pipGeo, matGuideGlow, false);
      pip.scale.set(1, 0.65, 1);
      pip.position.set(gx, L.deckTopY + 0.011 * S, gz);
      animGroup.add(pip);
    }
  }
  bezelGeo.dispose();
  pipGeo.dispose();

  // 7. Structure Knob A: Optional side safety guardrails
  if (L.hasSideRails) {
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rPost * 2, L.railH + 0.018 * S, L.rPost * 2, 0.006 * S, 1, 2.5
    ));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.rPost * 3.1, 0.016 * S, L.rPost * 3.1, 0.004 * S, 1, 2.8
    ));
    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.042 * S, 0.032 * S, L.blockL - 0.06 * S, 0.009 * S, 2, smoothVal
    ));
    const midBarGeo = makeTaperedTube(
      [[0, 0, -(L.halfL - 0.09 * S)], [0, 0, L.halfL - 0.09 * S]],
      0.010 * S,
      lodSeg(8, 6),
      lodSeg(8, 6),
      { capEnds: true }
    );
    const postCount = blockLength >= 1.4 ? 4 : 3;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rx = sx * (L.halfW - 0.036 * S);

      const topRail = markNamedPart(makeMesh(`guardrail_top_${sideTag}`, topRailGeo, matWoodDark));
      topRail.position.set(rx, L.deckTopY + L.railH, 0);
      animGroup.add(topRail);

      const midBar = makeMesh(`guardrail_mid_${sideTag}`, midBarGeo, matSteel);
      midBar.position.set(rx, L.deckTopY + L.railH * 0.52, 0);
      animGroup.add(midBar);

      for (let pi = 0; pi < postCount; pi++) {
        const u = postCount === 1 ? 0 : (pi / (postCount - 1)) * 2 - 1;
        const pz = u * (L.halfL - 0.11 * S);

        const flange = makeMesh(`rail_flange_${sideTag}_${pi + 1}`, flangeGeo, matBrass);
        flange.position.set(rx, L.deckTopY + 0.005 * S, pz);
        animGroup.add(flange);

        const post = makeMesh(`rail_post_${sideTag}_${pi + 1}`, postGeo, matWoodMain);
        post.position.set(rx, L.deckTopY + L.railH * 0.5 - 0.005 * S, pz);
        post.rotation.y = (rand() - 0.5) * 0.04;
        animGroup.add(post);
      }
    }
    postGeo.dispose();
    flangeGeo.dispose();
    topRailGeo.dispose();
    midBarGeo.dispose();
  }

  // 8. Structure Knob B: Optional modular end-to-end joinery connector pegs & collars
  if (L.hasConnectorPegs) {
    const pegGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPeg * 1.18, 0],
      [L.rPeg * 1.18, 0.016 * S],
      [L.rPeg * 0.96, 0.022 * S],
      [L.rPeg * 0.92, 0.056 * S],
      [L.rPeg * 0.68, 0.068 * S],
      [0, 0.068 * S]
    ], lodSeg(12, 8)));
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPeg * 1.38, 0],
      [L.rPeg * 1.38, 0.014 * S],
      [L.rPeg * 1.05, 0.020 * S],
      [0, 0.020 * S]
    ], lodSeg(12, 8)));

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const px = sx * (L.halfW - L.deckW * 0.55);
      const py = L.baseLiftY + L.blockH * 0.36;

      // Front (+Z) protruding joinery dowels
      const peg = markNamedPart(makeMesh(`connector_peg_${sideTag}`, pegGeo, matWoodDark));
      peg.rotation.x = Math.PI * 0.5;
      peg.position.set(px, py, L.halfL - 0.012 * S);
      animGroup.add(peg);

      const frontCollar = makeMesh(`connector_collar_f_${sideTag}`, collarGeo, matBrass);
      frontCollar.rotation.x = Math.PI * 0.5;
      frontCollar.position.set(px, py, L.halfL - 0.008 * S);
      animGroup.add(frontCollar);

      // Rear (-Z) matching brass receiver collars
      const rearCollar = makeMesh(`connector_collar_b_${sideTag}`, collarGeo, matBrass);
      rearCollar.rotation.x = -Math.PI * 0.5;
      rearCollar.position.set(px, py, -L.halfL + 0.008 * S);
      animGroup.add(rearCollar);
    }
    pegGeo.dispose();
    collarGeo.dispose();
  }

  // 9. Sockets & Playable U-Channel Analytical Colliders
  addSocket('entry_port', animGroup, [0, L.floorY, L.halfL], [0, 0, 0], {
    accepts: ['prop_small', 'pickup'],
    provides: 'prop_small'
  });
  addSocket('exit_port', animGroup, [0, L.floorY, -L.halfL], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup'],
    provides: 'prop_small'
  });
  addSocket('interior_socket', animGroup, [0, L.floorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.deckCenterX, L.deckTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_trough_floor',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.baseLiftY + L.floorThick) * 0.5, 0],
    halfExtents: [L.halfW, (L.baseLiftY + L.floorThick) * 0.5, L.halfL],
    layer: 'prop'
  });
  const wallColH = L.pipeDepth + (L.hasSideRails ? L.railH : 0);
  for (const sx of [-1, 1]) {
    addCollider({
      name: `col_deck_${sx > 0 ? 'l' : 'r'}`,
      type: 'box',
      parentNode: animGroup,
      center: [sx * (L.halfW - L.deckW * 0.5), L.floorY + wallColH * 0.5, 0],
      halfExtents: [L.deckW * 0.55, wallColH * 0.5, L.halfL],
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}