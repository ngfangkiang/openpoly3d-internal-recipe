// Asset: wooden_slate_board | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'wooden_slate_board',
  name: 'Wooden Slate Board',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'readable_signage',
    'openable_drawer',
    'illuminated_sign',
    'customizable_colorway'
  ],
  sceneTags: ['slate', 'board', 'chalkboard', 'signage', 'easel', 'school', 'cafe', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the sliding chalk drawer for chalk sticks, sponge, or small tokens',
    top_stack: 'Top center frame rail for mounting clip-on lamps, sign toppers, or bunting',
    slot_1: 'Front chalk ledge slot for resting a felt eraser, chalk box, or small prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_oak',
      options: ['classic_oak', 'walnut_bistro', 'painted_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.04
    },
    hasClipLamp: {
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
      label: 'Classic Oak Slate Board',
      values: { colorway: 'classic_oak', accentColor: '', boardWidth: 0.78, hasClipLamp: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Easel',
      values: { colorway: 'painted_sage', accentColor: '', boardWidth: 0.58, hasClipLamp: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Bistro Slate',
      values: { colorway: 'walnut_bistro', accentColor: '', boardWidth: 1.04, hasClipLamp: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Evening Lit Slate Board',
      values: { colorway: 'walnut_bistro', accentColor: '#FF9E2C', boardWidth: 0.82, hasClipLamp: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Slate',
      values: { colorway: 'painted_sage', accentColor: '#00E5FF', boardWidth: 0.96, hasClipLamp: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chalk_box',
    'cafe_menu_easel',
    'vintage_school_desk',
    'brass_clip_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_oak', 'walnut_bistro', 'painted_sage'], 'classic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 0.58, 1.05, 0.78);
  const hasClipLamp = options.hasClipLamp !== undefined ? Boolean(options.hasClipLamp) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasClipLamp, openAmount, nightMode, scale: scaleVal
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
    classic_oak:   { wood: '#9C6B3F', darkWood: '#6E4726', slate: '#263238', brass: '#D4A24C', iron: '#3A414A', felt: '#C93B4B', glow: '#FF9E2C' },
    walnut_bistro: { wood: '#6B4228', darkWood: '#4A2C1A', slate: '#1F2429', brass: '#E0B254', iron: '#2E343D', felt: '#2F6FD6', glow: '#FFB347' },
    painted_sage:  { wood: '#5E8A72', darkWood: '#426352', slate: '#24302C', brass: '#D8B464', iron: '#3E474C', felt: '#E07A5F', glow: '#FFF0C2' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 0.86 * S;
  const frameThick = 0.056 * S;
  const frameDepth = 0.054 * S;
  const footH = 0.026 * S;
  const boardBotY = 0.44 * S;
  const boardTopY = boardBotY + boardH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const legW = 0.052 * S;
  const legD = 0.052 * S;
  const legX = boardW * 0.5 - legW * 0.5;
  const frontZ = 0.16 * S;
  const rearZ = -0.32 * S;
  const topHingeY = boardTopY - 0.08 * S;
  const topHingeZ = frontZ - frameDepth * 0.5;
  const stayY = 0.36 * S;
  const stayT = (stayY - footH) / Math.max(0.001, topHingeY - footH);
  const rearStayZ = rearZ + (topHingeZ - rearZ) * stayT;
  const boxW = boardW - 0.08 * S;
  const boxH = 0.095 * S;
  const boxD = 0.145 * S;
  const boxCenterY = boardBotY - boxH * 0.5;
  const boxCenterZ = frontZ + boxD * 0.5 - 0.025 * S;
  const drawerW = boxW - 0.044 * S;
  const drawerH = boxH - 0.036 * S;
  const drawerD = boxD - 0.024 * S;
  const drawerMaxSlide = 0.105 * S;
  const L = strictLayout({
    S, boardW, boardH, frameThick, frameDepth, footH,
    boardBotY, boardTopY, boardCenterY, legW, legD, legX,
    frontZ, rearZ, topHingeY, topHingeZ, stayY, rearStayZ,
    boxW, boxH, boxD, boxCenterY, boxCenterZ,
    drawerW, drawerH, drawerD, drawerMaxSlide
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_slate_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_slate_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matSlate = makeMat('mat_slate_stone', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02
  });
  const matBrass = makeMat('mat_slate_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_slate_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRubber = makeMat('mat_slate_rubber', 'secondary_trim', {
    color: '#2B3036', roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_eraser_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matChalkWhite = makeMat('mat_chalk_white', 'stone_mineral', {
    color: '#F4F1EA', roughness: 0.90, metalness: 0.0
  });
  const matChalkAmber = makeMat('mat_chalk_amber', 'stone_mineral', {
    color: '#F2C96B', roughness: 0.90, metalness: 0.0
  });
  const matChalkBlue = makeMat('mat_chalk_blue', 'stone_mineral', {
    color: '#88C9E8', roughness: 0.90, metalness: 0.0
  });
  const matGlow = makeMat('mat_slate_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_slate_wood) matByName.mat_slate_wood.color.set(p.wood);
    if (matByName.mat_slate_dark_wood) matByName.mat_slate_dark_wood.color.set(p.darkWood);
    if (matByName.mat_slate_stone) matByName.mat_slate_stone.color.set(p.slate);
    if (matByName.mat_slate_brass) matByName.mat_slate_brass.color.set(p.brass);
    if (matByName.mat_slate_iron) matByName.mat_slate_iron.color.set(p.iron);
    if (matByName.mat_eraser_felt) matByName.mat_eraser_felt.color.set(p.felt);
    if (matByName.mat_slate_glow) {
      matByName.mat_slate_glow.color.set(gHex);
      setDayEmissive(matByName.mat_slate_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_slate_glow, gHex, 1.55);
    }
  });

  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameDepth, L.frameThick, 0.016 * S, 0.010 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('slate_frame', frameGeo, matWood));
  frameMesh.position.set(0, L.boardCenterY, L.frontZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const innerW = L.boardW - L.frameThick * 2 + 0.012 * S;
  const innerH = L.boardH - L.frameThick * 2 + 0.012 * S;
  const slateGeo = makeRoundedBox(innerW, innerH, 0.012 * S, 0.004 * S, 1, 2.5);
  const slateMesh = markNamedPart(makeMesh('slate_surface', slateGeo, matSlate));
  slateMesh.position.set(0, L.boardCenterY, L.frontZ + L.frameDepth * 0.5 - 0.014 * S);
  animGroup.add(slateMesh);
  slateGeo.dispose();

  const matChalkDecal = makeCanvasDecal('mat_slate_chalk_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(244, 241, 234, 0.72)';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);
    ctx2d.strokeStyle = 'rgba(244, 241, 234, 0.35)';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = 'rgba(244, 241, 234, 0.92)';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SLATE BOARD', w * 0.5, 102, w - 96);

    ctx2d.strokeStyle = 'rgba(242, 201, 107, 0.85)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(80, 126);
    ctx2d.lineTo(w - 80, 126);
    ctx2d.stroke();

    ctx2d.textAlign = 'left';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillStyle = 'rgba(244, 241, 234, 0.86)';
    ctx2d.fillText('1. a^2 + b^2 = c^2', 64, 195, w - 128);
    ctx2d.fillStyle = 'rgba(242, 201, 107, 0.88)';
    ctx2d.fillText('2. NOTES & SKETCH', 64, 255, w - 128);
    ctx2d.fillStyle = 'rgba(136, 201, 232, 0.88)';
    ctx2d.fillText('3. DAILY SCHEDULE', 64, 315, w - 128);

    ctx2d.strokeStyle = 'rgba(244, 241, 234, 0.65)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(95, 425);
    ctx2d.lineTo(185, 425);
    ctx2d.lineTo(140, 355);
    ctx2d.closePath();
    ctx2d.stroke();

    ctx2d.beginPath();
    ctx2d.arc(w - 140, 392, 36, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = 'rgba(244, 241, 234, 0.14)';
    for (let i = 0; i < 18; i++) {
      const dx = 48 + (i * 23) % (w - 96);
      const dy = h - 54 + (i % 3) * 8;
      ctx2d.beginPath();
      ctx2d.ellipse(dx, dy, 18, 5, 0, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, { width: 512, height: 512, roughness: 0.90, metalness: 0.0 });

  mountSurfaceDecal('slate_chalk_decal', slateMesh, matChalkDecal, [innerW * 0.92, innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backPanelGeo = makeRoundedBox(innerW + 0.02 * S, innerH + 0.02 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  const backPanel = markNamedPart(makeMesh('slate_back_panel', backPanelGeo, matDarkWood));
  backPanel.position.set(0, L.boardCenterY, L.frontZ - L.frameDepth * 0.5 - 0.006 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const battenGeo = makeRoundedBox(L.boardW - 0.12 * S, 0.042 * S, 0.020 * S, 0.006 * S, 1, smoothVal);
  for (const [bi, by] of [L.boardBotY + 0.22 * S, L.boardTopY - 0.22 * S].entries()) {
    const batten = makeMesh(`slate_back_batten_${bi + 1}`, battenGeo, matWood);
    batten.position.set(0, by, L.frontZ - L.frameDepth * 0.5 - 0.018 * S);
    animGroup.add(batten);
  }
  battenGeo.dispose();

  const frontLegH = L.boardBotY - L.footH + 0.03 * S;
  const frontLegGeo = makeRoundedBox(L.legW, frontLegH, L.legD, 0.010 * S, 2, smoothVal);
  const footGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.032 * S, L.footH * 0.45],
    [0.026 * S, L.footH],
    [0, L.footH]
  ], 12);
  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.029 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 12);
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.064 * S, 0.032 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.072 * S, 0], [0.072 * S, 0.024 * S], [0.024 * S, 0.024 * S], [0.024 * S, 0.072 * S], [0, 0.072 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const lx = sx * L.legX;

    const fLeg = markNamedPart(makeMesh(`easel_front_leg_${side}`, frontLegGeo, matWood));
    fLeg.position.set(lx, L.footH + frontLegH * 0.5, L.frontZ);
    animGroup.add(fLeg);

    const fFoot = makeMesh(`easel_foot_f_${side}`, footGeo, matRubber);
    fFoot.position.set(lx, 0, L.frontZ);
    animGroup.add(fFoot);

    const fFerrule = makeMesh(`easel_ferrule_f_${side}`, ferruleGeo, matBrass);
    fFerrule.position.set(lx, L.footH - 0.004 * S, L.frontZ);
    animGroup.add(fFerrule);

    const rFoot = makeMesh(`easel_foot_r_${side}`, footGeo, matRubber);
    rFoot.position.set(lx, 0, L.rearZ);
    animGroup.add(rFoot);

    const rFerrule = makeMesh(`easel_ferrule_r_${side}`, ferruleGeo, matBrass);
    rFerrule.position.set(lx, L.footH - 0.004 * S, L.rearZ);
    animGroup.add(rFerrule);

    const rLeg = markNamedPart(makeStrutBetween(
      `easel_rear_leg_${side}`,
      [lx, L.footH + 0.010 * S, L.rearZ],
      [lx, L.topHingeY, L.topHingeZ - 0.010 * S],
      [0.022 * S, 0.020 * S],
      matWood,
      { embedA: 0.014 * S, embedB: 0.016 * S, radialSeg: 10, parent: animGroup }
    ));
    rLeg.castShadow = true;

    const knuckle = makeMesh(`rear_hinge_knuckle_${side}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(lx, L.topHingeY, L.topHingeZ - 0.012 * S);
    animGroup.add(knuckle);

    makeStrutBetween(
      `side_stay_${side}`,
      [lx, L.stayY, L.frontZ - 0.010 * S],
      [lx, L.stayY, L.rearStayZ],
      0.0085 * S,
      matBrass,
      { embedA: 0.014 * S, embedB: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    for (const sy of [-1, 1]) {
      const bTag = `${side}_${sy > 0 ? 't' : 'b'}`;
      const brk = makeMesh(`frame_corner_bracket_${bTag}`, bracketGeo, matBrass);
      const bx = sx * (L.boardW * 0.5 + 0.004 * S);
      const by = L.boardCenterY + sy * (L.boardH * 0.5 + 0.004 * S);
      brk.position.set(bx, by, L.frontZ + L.frameDepth * 0.5 + 0.005 * S);
      if (sx > 0 && sy > 0) brk.rotation.z = Math.PI;
      else if (sx < 0 && sy > 0) brk.rotation.z = -Math.PI * 0.5;
      else if (sx > 0 && sy < 0) brk.rotation.z = Math.PI * 0.5;
      animGroup.add(brk);

      const riv = makeMesh(`frame_rivet_${bTag}`, rivetGeo, matIron);
      riv.position.set(
        sx * (L.boardW * 0.5 - 0.018 * S),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.018 * S),
        L.frontZ + L.frameDepth * 0.5 + 0.013 * S
      );
      animGroup.add(riv);
    }
  }
  frontLegGeo.dispose(); footGeo.dispose(); ferruleGeo.dispose();
  hingeKnuckleGeo.dispose(); rivetGeo.dispose(); bracketGeo.dispose();

  makeStrutBetween(
    'easel_rear_crossbar',
    [-L.legX, L.stayY, L.rearStayZ],
    [L.legX, L.stayY, L.rearStayZ],
    0.019 * S,
    matDarkWood,
    { embedA: 0.016 * S, embedB: 0.016 * S, radialSeg: 10, parent: animGroup }
  );

  makeStrutBetween(
    'easel_front_crossbar',
    [-L.legX, L.stayY - 0.14 * S, L.frontZ],
    [L.legX, L.stayY - 0.14 * S, L.frontZ],
    0.018 * S,
    matDarkWood,
    { embedA: 0.016 * S, embedB: 0.016 * S, radialSeg: 10, parent: animGroup }
  );

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.12 * S, 0], [0.12 * S, 0], [0.095 * S, 0.044 * S], [0, 0.062 * S], [-0.095 * S, 0.044 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crestMesh = markNamedPart(makeMesh('slate_top_crest', crestGeo, matBrass));
  crestMesh.position.set(0, L.boardTopY - 0.006 * S, L.frontZ + 0.008 * S);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  const crestGemGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const crestGem = makeMesh('slate_crest_indicator', crestGemGeo, matGlow, false);
  crestGem.position.set(0, L.boardTopY + 0.026 * S, L.frontZ + 0.020 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  const boxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.018 * S, L.boxD * 0.82, 0.008 * S, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('chalk_box_housing', boxGeo, matDarkWood));
  boxMesh.position.set(0, L.boxCenterY, L.boxCenterZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const lipGeo = makeRoundedBox(L.boxW + 0.012 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, smoothVal);
  const lipMesh = markNamedPart(makeMesh('chalk_ledge_lip', lipGeo, matWood));
  lipMesh.position.set(0, L.boardBotY + 0.008 * S, L.boxCenterZ + L.boxD * 0.5 - 0.006 * S);
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_chalk_pivot', animGroup, [0, L.boxCenterY, L.boxCenterZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_open_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.012 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' });
  const drawerMesh = markNamedPart(makeMesh('chalk_drawer_tray', drawerGeo, matWood));
  drawerMesh.position.set(0, 0, 0.006 * S);
  drawerOffset.add(drawerMesh);
  drawerGeo.dispose();

  const pullBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.032 * S, 0.008 * S, 0.003 * S, 1, 3.0));
  const pullBack = makeMesh('drawer_pull_plate', pullBackGeo, matBrass);
  pullBack.position.set(0, 0, L.drawerD * 0.5 + 0.010 * S);
  drawerOffset.add(pullBack);
  pullBackGeo.dispose();

  const pullHandleGeo = makeTaperedTube([
    [-0.028 * S, 0, 0],
    [-0.020 * S, -0.004 * S, 0.020 * S],
    [0.020 * S, -0.004 * S, 0.020 * S],
    [0.028 * S, 0, 0]
  ], 0.006 * S, 10, 8);
  const pullHandle = markNamedPart(makeMesh('drawer_pull_handle', pullHandleGeo, matBrass));
  pullHandle.position.set(0, 0, L.drawerD * 0.5 + 0.011 * S);
  drawerOffset.add(pullHandle);
  pullHandleGeo.dispose();

  const rChalk = 0.0075 * S;
  const chalkStickGeo = makeLatheProfile([
    [0, 0],
    [rChalk, 0],
    [rChalk * 0.94, 0.072 * S],
    [0, 0.072 * S]
  ], 8);
  const chalkMats = [matChalkWhite, matChalkAmber, matChalkBlue];

  for (let i = 0; i < 3; i++) {
    const spare = makeMesh(`drawer_chalk_${i + 1}`, chalkStickGeo, chalkMats[i]);
    spare.rotation.z = Math.PI * 0.5;
    spare.rotation.y = (rand() - 0.5) * 0.14;
    spare.position.set(-0.036 * S + (i - 1) * 0.095 * S, -L.drawerH * 0.22 + rChalk, -0.008 * S + (i % 2) * 0.018 * S);
    drawerOffset.add(spare);
  }

  const ledgeY = L.boardBotY;
  const ledgeZ = L.boxCenterZ + L.boxD * 0.22;
  const eraserWoodGeo = makeRoundedBox(0.115 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, smoothVal);
  const eraserFeltGeo = makeRoundedBox(0.110 * S, 0.014 * S, 0.040 * S, 0.004 * S, 1, 2.4);
  const eraserX = -L.boxW * 0.24;
  const eraserYaw = (rand() - 0.5) * 0.12;

  const eraserFelt = markNamedPart(makeMesh('chalk_eraser_felt', eraserFeltGeo, matFelt));
  eraserFelt.position.set(eraserX, ledgeY + 0.007 * S, ledgeZ);
  eraserFelt.rotation.y = eraserYaw;
  animGroup.add(eraserFelt);

  const eraserWood = markNamedPart(makeMesh('chalk_eraser_wood', eraserWoodGeo, matWood));
  eraserWood.position.set(eraserX, ledgeY + 0.023 * S, ledgeZ);
  eraserWood.rotation.y = eraserYaw;
  animGroup.add(eraserWood);
  eraserWoodGeo.dispose(); eraserFeltGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const stick = makeMesh(`ledge_chalk_${i + 1}`, chalkStickGeo, chalkMats[i]);
    stick.rotation.z = Math.PI * 0.5;
    stick.rotation.y = (rand() - 0.5) * 0.16;
    stick.position.set(L.boxW * 0.04 + i * 0.088 * S, ledgeY + rChalk, ledgeZ + (i % 2 === 0 ? 0.006 : -0.008) * S);
    animGroup.add(stick);
  }
  chalkStickGeo.dispose();

  if (hasClipLamp) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.082 * S, 0.010 * S, 1, 2.8));
    const lampClamp = markNamedPart(makeMesh('clip_lamp_clamp', clampGeo, matIron));
    lampClamp.position.set(0, L.boardTopY + 0.012 * S, L.frontZ);
    animGroup.add(lampClamp);
    clampGeo.dispose();

    const armGeo = makeTaperedTube([
      [0, L.boardTopY + 0.024 * S, L.frontZ],
      [0, L.boardTopY + 0.145 * S, L.frontZ + 0.035 * S],
      [0, L.boardTopY + 0.195 * S, L.frontZ + 0.145 * S],
      [0, L.boardTopY + 0.135 * S, L.frontZ + 0.215 * S]
    ], [0.012 * S, 0.010 * S, 0.009 * S, 0.011 * S], 16, 10);
    const lampArm = markNamedPart(makeMesh('clip_lamp_arm', armGeo, matBrass));
    animGroup.add(lampArm);
    armGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.082 * S],
      [0.024 * S, 0.080 * S],
      [0.042 * S, 0.052 * S],
      [0.072 * S, 0.0],
      [0.064 * S, 0.0],
      [0.036 * S, 0.048 * S],
      [0.018 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 16);
    const lampShade = markNamedPart(makeMesh('clip_lamp_shade', shadeGeo, matBrass));
    lampShade.position.set(0, L.boardTopY + 0.064 * S, L.frontZ + 0.215 * S);
    lampShade.rotation.x = 0.34;
    animGroup.add(lampShade);
    shadeGeo.dispose();

    const rBulb = 0.026 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 12, 10);
    const lampBulb = markNamedPart(makeMesh('clip_lamp_bulb', bulbGeo, matGlow, false));
    lampBulb.position.set(0, L.boardTopY + 0.095 * S, L.frontZ + 0.205 * S);
    animGroup.add(lampBulb);
    bulbGeo.dispose();
  }

  addSocket('interior_socket', drawerOffset, [0, 0.005 * S, 0.006 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.boardTopY + (hasClipLamp ? 0.195 * S : 0.056 * S), L.frontZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, ledgeY + 0.005 * S, ledgeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_slate_board_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerOffset, {
    name: 'col_chalk_drawer',
    type: 'box',
    parentNode: drawerOffset,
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