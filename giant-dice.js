// Asset: giant_dice | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'giant_dice',
  name: 'Giant Dice',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_obstacle', 'stackable_top', 'customizable_colorway'],
  sceneTags: ['minigame', 'dice', 'giant', 'casual', 'boardgame', 'prop', 'obstacle'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top face center for stacking coins, trophies, or small props',
    front_entry: 'Front face center anchor for status badges or impact VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_ivory',
      options: ['classic_ivory', 'casino_ruby', 'arcane_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cubeSize: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPedestalPlinth: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Classic Ivory Giant Die',
      values: { colorway: 'classic_ivory', accentColor: '', cubeSize: 1.0, hasCornerBumpers: true, hasPedestalPlinth: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Smooth Die',
      values: { colorway: 'casino_ruby', accentColor: '', cubeSize: 0.75, hasCornerBumpers: false, hasPedestalPlinth: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Trophy Plinth Die',
      values: { colorway: 'classic_ivory', accentColor: '#FF9E2C', cubeSize: 1.30, hasCornerBumpers: true, hasPedestalPlinth: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Neon Arcane Die',
      values: { colorway: 'arcane_obsidian', accentColor: '#00E5FF', cubeSize: 1.05, hasCornerBumpers: true, hasPedestalPlinth: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Ruby Casino Pedestal Die',
      values: { colorway: 'casino_ruby', accentColor: '#FFD166', cubeSize: 0.95, hasCornerBumpers: false, hasPedestalPlinth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'oversized_chess_pawn',
    'giant_domino_tile',
    'minigame_bumper_pad',
    'spinning_prize_wheel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_ivory', 'casino_ruby', 'arcane_obsidian'], 'classic_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cubeSize = clamp(options.cubeSize, 0.75, 1.35, 1.0);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const hasPedestalPlinth = options.hasPedestalPlinth !== undefined ? Boolean(options.hasPedestalPlinth) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cubeSize, hasCornerBumpers, hasPedestalPlinth, nightMode, scale: scaleVal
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
    classic_ivory: {
      body: '#F7EFE0',
      frame: '#DFD2BC',
      hardware: '#D4A24C',
      pip: '#2E3440',
      pipHero: '#C93B4B',
      pipGlow: '#FF9E2C',
      plinthWood: '#8B5A32',
      plinthFelt: '#2E6F40'
    },
    casino_ruby: {
      body: '#B8283B',
      frame: '#8F1E2E',
      hardware: '#E5B84B',
      pip: '#FFF6E5',
      pipHero: '#FFD166',
      pipGlow: '#FFCA3A',
      plinthWood: '#5A3A22',
      plinthFelt: '#1E5631'
    },
    arcane_obsidian: {
      body: '#353C4A',
      frame: '#262C37',
      hardware: '#9AA8BA',
      pip: '#6AD4F5',
      pipHero: '#00E5FF',
      pipGlow: '#00E5FF',
      plinthWood: '#464C58',
      plinthFelt: '#3D2B56'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_ivory;
  const heroHex = resolveHex(accentColor, pal.pipHero);
  const glowHex = resolveHex(accentColor, pal.pipGlow);

  const S = scaleVal;
  const dieW = cubeSize * S;
  const halfW = dieW * 0.5;
  const rCorner = dieW * 0.145;
  const faceFrameW = dieW * 0.74;
  const faceFrameD = 0.030 * S;
  const faceEmbed = 0.012 * S;
  const faceProtrude = faceFrameD - faceEmbed;
  const faceBorder = dieW * 0.055;
  const faceRecess = 0.010 * S;
  const faceRecessY = halfW + faceProtrude - faceRecess;
  const pipSpread = dieW * 0.215;
  const rPipCollar = dieW * 0.086;
  const rPipCore = dieW * 0.064;
  const pipCollarH = 0.014 * S;
  const bumperSize = dieW * 0.165;
  const bumperOffset = halfW - bumperSize * 0.44;
  const rRivet = dieW * 0.020;
  const plinthFootH = 0.032 * S;
  const plinthBaseH = 0.095 * S;
  const plinthFeltH = 0.026 * S;
  const plinthTotalH = hasPedestalPlinth ? (plinthFootH + plinthBaseH + plinthFeltH) : 0;
  const rPlinth = dieW * 0.72;
  const dieCenterY = plinthTotalH + halfW + faceProtrude - (hasPedestalPlinth ? 0.008 * S : 0);
  const topSurfaceY = dieCenterY + halfW + faceProtrude;

  const L = strictLayout({
    S, dieW, halfW, rCorner, faceFrameW, faceFrameD, faceEmbed, faceProtrude,
    faceBorder, faceRecess, faceRecessY, pipSpread, rPipCollar, rPipCore,
    pipCollarH, bumperSize, bumperOffset, rRivet, plinthFootH, plinthBaseH,
    plinthFeltH, plinthTotalH, rPlinth, dieCenterY, topSurfaceY
  });

  const matBody = makeMat('mat_dice_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.22,
    clearcoatRoughness: 0.35,
    aoMode: 'warm'
  });
  const matFrame = makeMat('mat_dice_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'leather'
  });
  const matHardware = makeMat('mat_dice_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPip = makeMat('mat_dice_pip', 'emissive_core', {
    color: pal.pip,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.05 : 0.04,
    dayEmissive: pal.pip,
    dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });
  const matPipHero = makeMat('mat_dice_pip_hero', 'emissive_core', {
    color: heroHex,
    roughness: 0.12,
    metalness: 0.15,
    emissive: heroHex,
    emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: heroHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: heroHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matPlinthWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.plinthWood,
    roughness: 0.76,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matPlinthFelt = makeMat('mat_plinth_felt', 'cloth_accent', {
    color: pal.plinthFelt,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_ivory;
    const hHex = rHex(applied.accentColor, p.pipHero);
    const gHex = rHex(applied.accentColor, p.pipGlow);
    if (matByName.mat_dice_body) matByName.mat_dice_body.color.set(p.body);
    if (matByName.mat_dice_frame) matByName.mat_dice_frame.color.set(p.frame);
    if (matByName.mat_dice_hardware) matByName.mat_dice_hardware.color.set(p.hardware);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.plinthWood);
    if (matByName.mat_plinth_felt) matByName.mat_plinth_felt.color.set(p.plinthFelt);
    if (matByName.mat_dice_pip) {
      matByName.mat_dice_pip.color.set(p.pip);
      setDayEmissive(matByName.mat_dice_pip, p.pip, 0.04);
      setNightEmissive(matByName.mat_dice_pip, gHex, 1.05);
    }
    if (matByName.mat_dice_pip_hero) {
      matByName.mat_dice_pip_hero.color.set(hHex);
      setDayEmissive(matByName.mat_dice_pip_hero, hHex, 0.16);
      setNightEmissive(matByName.mat_dice_pip_hero, hHex, 1.40);
    }
  });

  // Primary silhouette: G2 rounded vinyl die body
  const bodyGeo = makeRoundedBox(L.dieW, L.dieW, L.dieW, L.rCorner, {
    segments: lodSeg(3, 2),
    smoothness: roleProfile.smoothness || 2.35
  });
  const bodyMesh = markNamedPart(makeMesh('dice_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.dieCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Shared sculpted pip collar (closed watertight lathe dish) and cabochon dome
  const pipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPipCollar, 0],
    [L.rPipCollar * 1.04, L.pipCollarH * 0.45],
    [L.rPipCollar * 0.90, L.pipCollarH],
    [L.rPipCore * 0.92, L.pipCollarH * 0.85],
    [0, L.pipCollarH * 0.35]
  ], lodSeg(12, 8)));
  const pipDomeGeo = new THREE.SphereGeometry(L.rPipCore, lodSeg(10, 8), lodSeg(6, 5));
  pipDomeGeo.scale(1, 0.46, 1);

  // Standard western die face map (opposite faces sum to 7)
  // +Y: 6, -Y: 1, +Z: 5, -Z: 2, +X: 3, -X: 4
  const FACE_SPECS = [
    {
      key: 'top', face: '+y', dims: [L.faceFrameW, L.faceFrameD, L.faceFrameW],
      center: [0, L.dieCenterY + L.halfW + L.faceProtrude - L.faceFrameD * 0.5, 0],
      rot: [0, 0, 0],
      normal: [0, 1, 0], uAxis: [1, 0, 0], vAxis: [0, 0, 1],
      pips: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
      heroIdx: -1
    },
    {
      key: 'bottom', face: '-y', dims: [L.faceFrameW, L.faceFrameD, L.faceFrameW],
      center: [0, L.dieCenterY - L.halfW - L.faceProtrude + L.faceFrameD * 0.5, 0],
      rot: [Math.PI, 0, 0],
      normal: [0, -1, 0], uAxis: [1, 0, 0], vAxis: [0, 0, -1],
      pips: [[0, 0]],
      heroIdx: 0
    },
    {
      key: 'front', face: '+z', dims: [L.faceFrameW, L.faceFrameW, L.faceFrameD],
      center: [0, L.dieCenterY, L.halfW + L.faceProtrude - L.faceFrameD * 0.5],
      rot: [Math.PI * 0.5, 0, 0],
      normal: [0, 0, 1], uAxis: [1, 0, 0], vAxis: [0, 1, 0],
      pips: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      heroIdx: 2
    },
    {
      key: 'back', face: '-z', dims: [L.faceFrameW, L.faceFrameW, L.faceFrameD],
      center: [0, L.dieCenterY, -L.halfW - L.faceProtrude + L.faceFrameD * 0.5],
      rot: [-Math.PI * 0.5, 0, 0],
      normal: [0, 0, -1], uAxis: [-1, 0, 0], vAxis: [0, 1, 0],
      pips: [[-1, 1], [1, -1]],
      heroIdx: -1
    },
    {
      key: 'left', face: '+x', dims: [L.faceFrameD, L.faceFrameW, L.faceFrameW],
      center: [L.halfW + L.faceProtrude - L.faceFrameD * 0.5, L.dieCenterY, 0],
      rot: [0, 0, -Math.PI * 0.5],
      normal: [1, 0, 0], uAxis: [0, 0, -1], vAxis: [0, 1, 0],
      pips: [[-1, 1], [0, 0], [1, -1]],
      heroIdx: 1
    },
    {
      key: 'right', face: '-x', dims: [L.faceFrameD, L.faceFrameW, L.faceFrameW],
      center: [-L.halfW - L.faceProtrude + L.faceFrameD * 0.5, L.dieCenterY, 0],
      rot: [0, 0, Math.PI * 0.5],
      normal: [-1, 0, 0], uAxis: [0, 0, 1], vAxis: [0, 1, 0],
      pips: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
      heroIdx: -1
    }
  ];

  let topFrameMesh = null;
  let backFrameMesh = null;

  for (const spec of FACE_SPECS) {
    const fGeo = makeRecessedPanel(
      spec.dims[0], spec.dims[1], spec.dims[2],
      L.faceBorder, L.faceRecess, 0.006 * S,
      { upAxis: spec.face }
    );
    const fMesh = markNamedPart(makeMesh(`dice_face_${spec.key}`, fGeo, matFrame));
    fMesh.position.set(spec.center[0], spec.center[1], spec.center[2]);
    animGroup.add(fMesh);
    fGeo.dispose();

    if (spec.key === 'top') topFrameMesh = fMesh;
    if (spec.key === 'back') backFrameMesh = fMesh;

    for (let pi = 0; pi < spec.pips.length; pi++) {
      const [pu, pv] = spec.pips[pi];
      const isHero = pi === spec.heroIdx;
      const pipScale = isHero ? 1.18 : 1.0;
      const baseDist = L.faceRecessY - 0.002 * S;
      const px = spec.normal[0] * baseDist + spec.uAxis[0] * pu * L.pipSpread + spec.vAxis[0] * pv * L.pipSpread;
      const py = L.dieCenterY + spec.normal[1] * baseDist + spec.uAxis[1] * pu * L.pipSpread + spec.vAxis[1] * pv * L.pipSpread;
      const pz = spec.normal[2] * baseDist + spec.uAxis[2] * pu * L.pipSpread + spec.vAxis[2] * pv * L.pipSpread;

      const collar = makeMesh(`pip_collar_${spec.key}_${pi + 1}`, pipCollarGeo, matHardware);
      collar.position.set(px, py, pz);
      collar.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      collar.scale.set(pipScale, 1, pipScale);
      animGroup.add(collar);

      const coreLift = L.pipCollarH * 0.72;
      const core = makeMesh(`pip_core_${spec.key}_${pi + 1}`, pipDomeGeo, isHero ? matPipHero : matPip, false);
      core.position.set(
        px + spec.normal[0] * coreLift,
        py + spec.normal[1] * coreLift,
        pz + spec.normal[2] * coreLift
      );
      core.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
      core.scale.set(pipScale, pipScale, pipScale);
      animGroup.add(core);
    }
  }
  pipCollarGeo.dispose();
  pipDomeGeo.dispose();

  // Circular lucky star emblem decals on unobstructed center of +Y (face 6) and -Z (face 2)
  const matLuckyCrest = makeCanvasDecal('mat_dice_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2B241A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E5B84B';
    ctx2d.lineWidth = w * 0.045;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
      const rr = i % 2 === 0 ? rOuter * 0.56 : rOuter * 0.24;
      const sx = cx + Math.cos(ang) * rr;
      const sy = cy + Math.sin(ang) * rr;
      if (i === 0) ctx2d.moveTo(sx, sy);
      else ctx2d.lineTo(sx, sy);
    }
    ctx2d.closePath();
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.30, metalness: 0.28,
    dayEmissive: '#E5B84B', dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.35
  });

  if (topFrameMesh) {
    mountSurfaceDecal('dice_top_crest', topFrameMesh, matLuckyCrest, [L.dieW * 0.19, L.dieW * 0.19], {
      face: '+y',
      shape: 'circle',
      insideRecess: true,
      recessDepth: L.faceRecess,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }
  if (backFrameMesh) {
    mountSurfaceDecal('dice_back_crest', backFrameMesh, matLuckyCrest, [L.dieW * 0.22, L.dieW * 0.22], {
      face: '-z',
      shape: 'circle',
      insideRecess: true,
      recessDepth: L.faceRecess,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Optional structure 1: 8 sculpted corner bumpers + corner rivets
  if (hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bumperSize, L.bumperSize, L.bumperSize, L.bumperSize * 0.30, 1, 2.6
    ));
    const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${sz > 0 ? 'f' : 'k'}`;
          const bMesh = makeMesh(`dice_bumper_${tag}`, bumperGeo, matHardware);
          bMesh.position.set(
            sx * L.bumperOffset,
            L.dieCenterY + sy * L.bumperOffset,
            sz * L.bumperOffset
          );
          animGroup.add(bMesh);

          const rMesh = makeMesh(`dice_rivet_${tag}`, rivetGeo, matPipHero, false);
          rMesh.position.set(
            sx * (L.bumperOffset + L.bumperSize * 0.36),
            L.dieCenterY + sy * (L.bumperOffset + L.bumperSize * 0.36),
            sz * (L.bumperOffset + L.bumperSize * 0.36)
          );
          animGroup.add(rMesh);
        }
      }
    }
    bumperGeo.dispose();
    rivetGeo.dispose();
  }

  // Optional structure 2: stepped octagonal tabletop display plinth
  if (hasPedestalPlinth) {
    const octPts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
    }
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      octPts, L.plinthBaseH, 0.014 * S,
      { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
    ));
    const plinthBase = markNamedPart(makeMesh('dice_plinth_base', plinthBaseGeo, matPlinthWood));
    plinthBase.position.set(0, L.plinthFootH + L.plinthBaseH * 0.5, 0);
    animGroup.add(plinthBase);
    plinthBaseGeo.dispose();

    const feltPts = octPts.map(([px, pz]) => [px * 0.88, pz * 0.88]);
    const feltGeo = makeBeveledExtrude(
      feltPts, L.plinthFeltH, 0.008 * S,
      { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 1 }
    );
    const plinthFelt = markNamedPart(makeMesh('dice_plinth_felt', feltGeo, matPlinthFelt));
    plinthFelt.position.set(0, L.plinthFootH + L.plinthBaseH + L.plinthFeltH * 0.5, 0);
    animGroup.add(plinthFelt);
    feltGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.plinthFootH + 0.010 * S, 0.11 * S, 0.014 * S, 1, 2.8));
    for (let fi = 0; fi < 4; fi++) {
      const fa = (fi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const foot = makeMesh(`plinth_foot_${fi + 1}`, footGeo, matHardware);
      foot.position.set(
        Math.cos(fa) * L.rPlinth * 0.72,
        L.plinthFootH * 0.5,
        Math.sin(fa) * L.rPlinth * 0.72
      );
      foot.rotation.y = -fa;
      animGroup.add(foot);
    }
    footGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.dieCenterY, L.halfW + L.faceProtrude], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_dice',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}