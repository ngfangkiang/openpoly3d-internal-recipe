// Asset: pink_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding stylized pink neon marquee sign with recessed cabinet, 3D neon tubes, and rear transformer conduit.

export const meta = {
  id: 'pink_neon_sign',
  name: 'Pink Neon Marquee Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'signage_display', 'customizable_colorway'],
  sceneTags: ['neon', 'pink', 'sign', 'cyberpunk', 'arcade', 'billboard', 'street', 'nightlife'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign cabinet or marquee crown for small rooftop props or status beacons',
    front_entry: 'Front display center for glowing holographic or status VFX attachments',
    wall_mount: 'Rear service mount port for external power conduits or wall brackets'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hot_pink_cyber',
      options: ['hot_pink_cyber', 'sakura_arcade', 'synthwave_violet']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.10,
      max: 1.85,
      step: 0.05
    },
    hasTopperCrown: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hot Pink Cyber Marquee',
      values: { colorway: 'hot_pink_cyber', accentColor: '', signWidth: 1.45, hasTopperCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sakura Sign',
      values: { colorway: 'sakura_arcade', accentColor: '', signWidth: 1.10, hasTopperCrown: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Synthwave Billboard',
      values: { colorway: 'synthwave_violet', accentColor: '', signWidth: 1.85, hasTopperCrown: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'hot_pink_cyber', accentColor: '#FF2E93', signWidth: 1.50, hasTopperCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Arcade',
      values: { colorway: 'sakura_arcade', accentColor: '#00E5FF', signWidth: 1.70, hasTopperCrown: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyber_street_lamp',
    'retro_arcade_cabinet',
    'neon_wall_arrow_sign',
    'street_vending_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hot_pink_cyber', 'sakura_arcade', 'synthwave_violet'], 'hot_pink_cyber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.10, 1.85, 1.45);
  const hasTopperCrown = options.hasTopperCrown !== undefined ? Boolean(options.hasTopperCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasTopperCrown, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    hot_pink_cyber:   { frame: '#2B2D3A', back: '#1B1626', plinth: '#505662', metal: '#B8C4D0', neon: '#FF3B9A', subNeon: '#00E5FF' },
    sakura_arcade:    { frame: '#3C2A3E', back: '#241729', plinth: '#6B626E', metal: '#D4A24C', neon: '#FF6BB5', subNeon: '#FFF0A5' },
    synthwave_violet: { frame: '#26213B', back: '#151129', plinth: '#4A485C', metal: '#A6B5CC', neon: '#FF2A85', subNeon: '#B347FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hot_pink_cyber;
  const neonHex = resolveHex(accentColor, pal.neon);
  const subNeonHex = pal.subNeon;

  const S = scaleVal;
  const plinthW = (signWidth + 0.34) * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.56 * S;
  const plinthCapH = 0.045 * S;
  const postSpanX = signWidth * 0.44 * S;
  const rPost = 0.046 * S;
  const cabinetW = signWidth * S;
  const cabinetH = 0.96 * S;
  const cabinetD = 0.24 * S;
  const frameBorder = 0.075 * S;
  const recessDepth = 0.095 * S;
  const cabinetBottomY = 1.28 * S;
  const cabinetCenterY = cabinetBottomY + cabinetH * 0.5;
  const cabinetTopY = cabinetBottomY + cabinetH;
  const postTopY = cabinetTopY + 0.06 * S;
  const recessBackZ = cabinetD * 0.5 - recessDepth;
  const tubeZ = recessBackZ + 0.052 * S;
  const rTube = 0.016 * S;
  const crownH = hasTopperCrown ? 0.42 * S : 0.0;
  const topSocketY = hasTopperCrown ? (cabinetTopY + crownH + 0.04 * S) : (cabinetTopY + 0.06 * S);

  const L = strictLayout({
    S,
    plinthW,
    plinthH,
    plinthD,
    plinthCapH,
    postSpanX,
    rPost,
    cabinetW,
    cabinetH,
    cabinetD,
    frameBorder,
    recessDepth,
    cabinetBottomY,
    cabinetCenterY,
    cabinetTopY,
    postTopY,
    recessBackZ,
    tubeZ,
    rTube,
    crownH,
    topSocketY,
    smooth: roleProfile.smoothness || 2.35
  });

  const matPlinth = makeMat('mat_neon_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matFrame = makeMat('mat_neon_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.78, microTexture: true, microKind: 'panel_lines'
  });
  const matBack = makeMat('mat_neon_backplate', 'secondary_trim', {
    color: pal.back, roughness: 0.66, metalness: 0.06, microTexture: true, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_neon_hardware', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_neon_rubber', 'secondary_trim', {
    color: '#23262E', roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_neon_beacon_glass', 'glass_clear', {
    color: '#FFE0F0', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonPink = makeMat('mat_neon_pink', 'emissive_core', {
    color: neonHex, roughness: 0.14, metalness: 0.08,
    emissive: neonHex, emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: neonHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonAccent = makeMat('mat_neon_accent', 'emissive_core', {
    color: subNeonHex, roughness: 0.14, metalness: 0.08,
    emissive: subNeonHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: subNeonHex, dayEmissiveIntensity: 0.24,
    nightEmissive: subNeonHex, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hot_pink_cyber;
    const nHex = rHex(applied.accentColor, p.neon);
    if (matByName.mat_neon_plinth) matByName.mat_neon_plinth.color.set(p.plinth);
    if (matByName.mat_neon_frame) matByName.mat_neon_frame.color.set(p.frame);
    if (matByName.mat_neon_backplate) matByName.mat_neon_backplate.color.set(p.back);
    if (matByName.mat_neon_hardware) matByName.mat_neon_hardware.color.set(p.metal);
    if (matByName.mat_neon_pink) {
      matByName.mat_neon_pink.color.set(nHex);
      setDayEmissive(matByName.mat_neon_pink, nHex, 0.32);
      setNightEmissive(matByName.mat_neon_pink, nHex, 1.85);
    }
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(p.subNeon);
      setDayEmissive(matByName.mat_neon_accent, p.subNeon, 0.24);
      setNightEmissive(matByName.mat_neon_accent, p.subNeon, 1.55);
    }
  });

  // 1. Stepped Plinth & Twin Steel Stanchions
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, L.smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('neon_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.14 * S, L.plinthCapH, L.plinthD - 0.12 * S, 0.014 * S, 2, 2.5));
  const plinthCap = markNamedPart(makeMesh('neon_plinth_cap', plinthCapGeo, matFrame));
  plinthCap.position.set(0, L.plinthH + L.plinthCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const collarProfile = [
    [0, 0],
    [L.rPost * 2.15, 0],
    [L.rPost * 2.15, 0.028 * S],
    [L.rPost * 1.48, 0.042 * S],
    [L.rPost * 1.32, 0.095 * S],
    [0, 0.095 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, lodSeg(14, 10)));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  const postCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPost * 1.24, 0], [L.rPost * 1.24, 0.032 * S], [L.rPost * 0.85, 0.062 * S], [0, 0.068 * S]
  ], lodSeg(12, 8)));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postSpanX;
    const postGeo = makeTaperedTube(
      [[px, L.plinthH * 0.5, 0], [px, L.postTopY, 0]],
      [L.rPost * 1.06, L.rPost * 0.96],
      6,
      lodSeg(12, 8)
    );
    const postMesh = markNamedPart(makeMesh(`neon_stanchion_${tag}`, postGeo, matFrame));
    animGroup.add(postMesh);
    postGeo.dispose();

    const collar = makeMesh(`neon_base_collar_${tag}`, collarGeo, matMetal);
    collar.position.set(px, L.plinthH + L.plinthCapH - 0.014 * S, 0);
    animGroup.add(collar);

    for (let bi = 0; bi < 4; bi++) {
      const ang = (bi * Math.PI * 0.5) + Math.PI * 0.25;
      const bolt = makeMesh(`neon_anchor_bolt_${tag}_${bi}`, boltGeo, matMetal);
      bolt.position.set(
        px + Math.cos(ang) * L.rPost * 1.72,
        L.plinthH + L.plinthCapH + 0.016 * S,
        Math.sin(ang) * L.rPost * 1.72
      );
      animGroup.add(bolt);
    }

    const cap = makeMesh(`neon_post_cap_${tag}`, postCapGeo, matMetal);
    cap.position.set(px, L.postTopY - 0.012 * S, 0);
    animGroup.add(cap);
  }
  collarGeo.dispose();
  boltGeo.dispose();
  postCapGeo.dispose();

  // Horizontal structural cross-brace + diagonal gussets below cabinet
  const braceY = L.cabinetBottomY - 0.34 * S;
  makeStrutBetween('neon_lower_crossbrace', [-L.postSpanX, braceY, 0], [L.postSpanX, braceY, 0], 0.026 * S, matMetal, {
    embed: 0.03 * S, radialSeg: 10, parent: animGroup
  });
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `neon_gusset_${tag}`,
      [sx * L.postSpanX, braceY + 0.02 * S, 0],
      [sx * (L.postSpanX - 0.22 * S), L.cabinetBottomY + 0.02 * S, 0],
      0.018 * S,
      matMetal,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // 2. Main Recessed Marquee Cabinet & Side Clamps
  const cabGeo = makeRecessedPanel(L.cabinetW, L.cabinetH, L.cabinetD, L.frameBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('neon_sign_cabinet', cabGeo, matFrame));
  cabMesh.position.set(0, L.cabinetCenterY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const innerW = L.cabinetW - L.frameBorder * 2.15;
  const innerH = L.cabinetH - L.frameBorder * 2.15;
  const backInsertGeo = makeRoundedBox(innerW, innerH, 0.022 * S, 0.008 * S, 1, 2.4);
  const backInsert = markNamedPart(makeMesh('neon_backplate_panel', backInsertGeo, matBack));
  backInsert.position.set(0, L.cabinetCenterY, L.recessBackZ + 0.004 * S);
  animGroup.add(backInsert);
  backInsertGeo.dispose();

  // Front Marquee Graphic Decal (Full-bleed dark acrylic grid behind neon tubes)
  const matFrontDecal = makeCanvasDecal('mat_neon_front_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#1C112B');
    grad.addColorStop(1, '#10091A');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(255, 59, 154, 0.22)';
    ctx2d.lineWidth = 2;
    for (let x = 32; x < w; x += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x, h);
      ctx2d.stroke();
    }
    for (let y = 32; y < h; y += 32) {
      ctx2d.beginPath();
      ctx2d.moveTo(0, y);
      ctx2d.lineTo(w, y);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#FF6BB5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.fillStyle = '#FFE4F4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON LOUNGE', w * 0.5, h * 0.80, w - 64);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('OPEN 24H  •  TOKYO ARCADE', w * 0.5, h * 0.90, w - 72);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.10, transparent: false });

  mountSurfaceDecal('neon_front_graphics', backInsert, matFrontDecal, [innerW * 0.94, innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Chunky Corner Bumper Brackets & Domed Rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.cabinetD + 0.024 * S, 0.014 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.cabinetW * 0.5 - 0.024 * S);
      const cy = L.cabinetCenterY + sy * (L.cabinetH * 0.5 - 0.024 * S);
      const corner = makeMesh(`neon_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matMetal);
      corner.position.set(cx, cy, 0);
      animGroup.add(corner);

      const rivet = makeMesh(`neon_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      rivet.position.set(cx, cy, L.cabinetD * 0.5 + 0.014 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // Heavy Side Clamps uniting Cabinet to Stanchions
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.085 * S, 0.14 * S, 0.012 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const [ci, cy] of [[1, L.cabinetBottomY + 0.22 * S], [2, L.cabinetTopY - 0.22 * S]]) {
      const clampMesh = makeMesh(`neon_post_clamp_${sx > 0 ? 'l' : 'r'}_${ci}`, clampGeo, matMetal);
      clampMesh.position.set(sx * L.postSpanX, cy, 0);
      animGroup.add(clampMesh);
    }
  }
  clampGeo.dispose();

  // Top Cantilevered Rain-Shedding Visor Awning
  const visorPts = [
    [-L.cabinetD * 0.45, 0],
    [L.cabinetD * 0.58, -0.028 * S],
    [L.cabinetD * 0.62, 0.018 * S],
    [-L.cabinetD * 0.42, 0.052 * S]
  ];
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, L.cabinetW + 0.05 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const visorMesh = markNamedPart(makeMesh('neon_top_visor', visorGeo, matFrame));
  visorMesh.position.set(0, L.cabinetTopY + 0.014 * S, 0);
  animGroup.add(visorMesh);
  visorGeo.dispose();

  // 3. Sculpted 3D Pink Neon Tubes + Insulated Standoffs (Localized <= 10% Emissive)
  const bHalfW = innerW * 0.45;
  const bHalfH = innerH * 0.44;
  const cr = 0.065 * S;
  const borderPts = [
    [-bHalfW + cr, L.cabinetCenterY + bHalfH, L.tubeZ],
    [bHalfW - cr, L.cabinetCenterY + bHalfH, L.tubeZ],
    [bHalfW, L.cabinetCenterY + bHalfH - cr, L.tubeZ],
    [bHalfW, L.cabinetCenterY - bHalfH + cr, L.tubeZ],
    [bHalfW - cr, L.cabinetCenterY - bHalfH, L.tubeZ],
    [-bHalfW + cr, L.cabinetCenterY - bHalfH, L.tubeZ],
    [-bHalfW, L.cabinetCenterY - bHalfH + cr, L.tubeZ],
    [-bHalfW, L.cabinetCenterY + bHalfH - cr, L.tubeZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, lodSeg(48, 28), lodSeg(10, 6), { closed: true });
  const borderTube = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeonPink, false));
  animGroup.add(borderTube);
  borderTubeGeo.dispose();

  for (const [si, sx, sy] of [
    [1, -bHalfW * 0.65, bHalfH], [2, bHalfW * 0.65, bHalfH],
    [3, -bHalfW * 0.65, -bHalfH], [4, bHalfW * 0.65, -bHalfH],
    [5, -bHalfW, 0], [6, bHalfW, 0]
  ]) {
    makeStrutBetween(
      `neon_border_standoff_${si}`,
      [sx, L.cabinetCenterY + sy, L.recessBackZ],
      [sx, L.cabinetCenterY + sy, L.tubeZ],
      0.0085 * S,
      matRubber,
      { embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Hero Center Sculpted 3D Pink Neon Heart Emblem
  const heartY = L.cabinetCenterY + 0.09 * S;
  const hS = Math.min(innerW, innerH) * 0.25;
  const heartPts = [];
  const heartSteps = 28;
  for (let i = 0; i < heartSteps; i++) {
    const t = (i / heartSteps) * Math.PI * 2;
    const hx = 16 * Math.pow(Math.sin(t), 3) / 16;
    const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16;
    heartPts.push([hx * hS * 1.12, heartY + hy * hS * 1.05, L.tubeZ + 0.012 * S]);
  }
  const heartTubeGeo = makeTaperedTube(heartPts, L.rTube * 1.18, lodSeg(42, 24), lodSeg(10, 6), { closed: true });
  const heartTube = markNamedPart(makeMesh('neon_heart_tube', heartTubeGeo, matNeonPink, false));
  animGroup.add(heartTube);
  heartTubeGeo.dispose();

  for (const [hi, hx, hy] of [[1, -hS * 0.55, hS * 0.58], [2, hS * 0.55, hS * 0.58], [3, 0, -hS * 0.85]]) {
    makeStrutBetween(
      `neon_heart_standoff_${hi}`,
      [hx, heartY + hy, L.recessBackZ],
      [hx, heartY + hy, L.tubeZ + 0.012 * S],
      0.0085 * S,
      matRubber,
      { embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // Secondary Cyan Accent Neon Lightning & Wing Bars flanking Heart
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wingX0 = sx * (hS * 1.38);
    const wingX1 = sx * (bHalfW - 0.09 * S);
    if (Math.abs(wingX1 - wingX0) > 0.08 * S) {
      for (const [wi, wy] of [[1, heartY + 0.07 * S], [2, heartY - 0.04 * S]]) {
        const barPts = [[wingX0, wy, L.tubeZ], [wingX1, wy, L.tubeZ]];
        const barGeo = makeTaperedTube(barPts, L.rTube * 0.82, 8, 8);
        const barMesh = makeMesh(`neon_accent_bar_${tag}_${wi}`, barGeo, matNeonAccent, false);
        animGroup.add(barMesh);
        barGeo.dispose();

        const midX = (wingX0 + wingX1) * 0.5;
        makeStrutBetween(
          `neon_accent_standoff_${tag}_${wi}`,
          [midX, wy, L.recessBackZ],
          [midX, wy, L.tubeZ],
          0.0075 * S,
          matRubber,
          { embedA: 0.012 * S, embedB: 0.004 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }
  }

  // Side-Mounted Glass Beacon Domes on Left & Right Cabinet Edges
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.032 * S, 0.024 * S], [0, 0.024 * S]], 10);
  const beaconCoreGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
  const beaconGlassGeo = new THREE.SphereGeometry(0.030 * S, 12, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.cabinetW * 0.5 + 0.008 * S);
    const by = L.cabinetTopY - 0.14 * S;

    const bBase = makeMesh(`neon_beacon_base_${tag}`, beaconBaseGeo, matMetal);
    bBase.position.set(bx, by, 0);
    bBase.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(bBase);

    const bCore = makeMesh(`neon_beacon_core_${tag}`, beaconCoreGeo, matNeonAccent, false);
    bCore.position.set(bx + sx * 0.034 * S, by, 0);
    animGroup.add(bCore);

    const bGlass = makeMesh(`neon_beacon_glass_${tag}`, beaconGlassGeo, matGlass, false);
    bGlass.position.set(bx + sx * 0.036 * S, by, 0);
    animGroup.add(bGlass);
  }
  beaconBaseGeo.dispose();
  beaconCoreGeo.dispose();
  beaconGlassGeo.dispose();

  // 4. Optional Marquee Crown Topper (Structure Knob)
  if (hasTopperCrown) {
    const crownW = L.cabinetW * 0.58;
    const crownBaseY = L.cabinetTopY + 0.06 * S;
    const crownCenterY = crownBaseY + L.crownH * 0.52;

    const crownPts = [
      [-crownW * 0.5, -L.crownH * 0.34],
      [-crownW * 0.36, L.crownH * 0.34],
      [0, L.crownH * 0.48],
      [crownW * 0.36, L.crownH * 0.34],
      [crownW * 0.5, -L.crownH * 0.34]
    ];
    const crownPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, 0.068 * S, 0.014 * S, {
      axis: 'z', cornerRadius: 0.025 * S, bevelSegments: 2
    }));
    const crownPlate = markNamedPart(makeMesh('neon_crown_plate', crownPlateGeo, matFrame));
    crownPlate.position.set(0, crownCenterY, 0);
    animGroup.add(crownPlate);
    crownPlateGeo.dispose();

    const crownTubePts = [
      [-crownW * 0.42, crownCenterY - L.crownH * 0.24, 0.056 * S],
      [-crownW * 0.30, crownCenterY + L.crownH * 0.24, 0.056 * S],
      [0, crownCenterY + L.crownH * 0.36, 0.056 * S],
      [crownW * 0.30, crownCenterY + L.crownH * 0.24, 0.056 * S],
      [crownW * 0.42, crownCenterY - L.crownH * 0.24, 0.056 * S]
    ];
    const crownTubeGeo = makeTaperedTube(crownTubePts, L.rTube * 1.05, lodSeg(26, 16), lodSeg(10, 6), { closed: true });
    const crownTube = markNamedPart(makeMesh('neon_crown_tube', crownTubeGeo, matNeonPink, false));
    animGroup.add(crownTube);
    crownTubeGeo.dispose();

    // Asymmetric Neon Lightning Bolt inside Crown
    const boltPts = [
      [0.03 * S, crownCenterY + L.crownH * 0.22, 0.062 * S],
      [-0.06 * S, crownCenterY + 0.02 * S, 0.062 * S],
      [0.02 * S, crownCenterY + 0.01 * S, 0.062 * S],
      [-0.04 * S, crownCenterY - L.crownH * 0.18, 0.062 * S]
    ];
    const crownBoltGeo = makeTaperedTube(boltPts, L.rTube * 0.85, 16, 8);
    const crownBolt = makeMesh('neon_crown_bolt', crownBoltGeo, matNeonAccent, false);
    animGroup.add(crownBolt);
    crownBoltGeo.dispose();

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `neon_crown_strut_${tag}`,
        [sx * crownW * 0.30, L.cabinetTopY - 0.01 * S, 0],
        [sx * crownW * 0.30, crownCenterY - L.crownH * 0.26, 0],
        0.020 * S,
        matMetal,
        { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `neon_crown_standoff_${tag}`,
        [sx * crownW * 0.28, crownCenterY + L.crownH * 0.16, 0.028 * S],
        [sx * crownW * 0.28, crownCenterY + L.crownH * 0.16, 0.056 * S],
        0.0075 * S,
        matRubber,
        { embedA: 0.010 * S, embedB: 0.004 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 5. Rear Back-3/4 Polish: High-Voltage Transformer Box, Service Plate, Power Switch & Braided Conduit
  const rearZ = -L.cabinetD * 0.5;
  const txX = -L.cabinetW * 0.22;
  const txY = L.cabinetCenterY - 0.06 * S;
  const txGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.36 * S, 0.12 * S, 0.016 * S, 2, 2.6));
  const txBox = markNamedPart(makeMesh('neon_rear_transformer', txGeo, matFrame));
  txBox.position.set(txX, txY, rearZ - 0.048 * S);
  animGroup.add(txBox);
  txGeo.dispose();

  // Cooling fins on transformer
  const finGeo = makeRoundedBox(0.26 * S, 0.018 * S, 0.032 * S, 0.004 * S, 1, 2.4);
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`neon_tx_fin_${fi}`, finGeo, matMetal);
    fin.position.set(txX, txY + (fi - 1.5) * 0.058 * S, rearZ - 0.112 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear Service Panel + High-Voltage Warning Decal on opposite side (Asymmetry)
  const svcX = L.cabinetW * 0.20;
  const svcGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.44 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const svcPlate = makeMesh('neon_rear_service_plate', svcGeo, matMetal);
  svcPlate.position.set(svcX, L.cabinetCenterY + 0.04 * S, rearZ - 0.008 * S);
  animGroup.add(svcPlate);
  svcGeo.dispose();

  const matWarnDecal = makeCanvasDecal('mat_neon_warn_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D2028';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1D2028';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.38, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('NEON 12KV', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.46, metalness: 0.05, transparent: false });

  mountSurfaceDecal('neon_rear_warning_decal', svcPlate, matWarnDecal, [0.28 * S, 0.14 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Braided Power Conduit routing from Transformer Box down into Right Stanchion & Plinth
  const conduitPts = [
    [txX, txY - 0.14 * S, rearZ - 0.05 * S],
    [txX - 0.08 * S, L.cabinetBottomY - 0.14 * S, rearZ - 0.07 * S],
    [-L.postSpanX + 0.03 * S, braceY, -L.rPost * 1.15],
    [-L.postSpanX + 0.02 * S, L.plinthH + 0.28 * S, -L.rPost * 1.12],
    [-L.postSpanX + 0.02 * S, L.plinthH + 0.01 * S, -L.rPost * 0.65]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.016 * S, lodSeg(24, 14), 8);
  const conduitMesh = markNamedPart(makeMesh('neon_power_conduit', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Industrial Toggle Switch Box mounted on Left Stanchion (Asymmetric Hero Detail)
  const swY = L.cabinetBottomY - 0.18 * S;
  const swGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.14 * S, 0.095 * S, 0.012 * S, 1, 2.6));
  const swBox = markNamedPart(makeMesh('neon_switch_box', swGeo, matMetal));
  swBox.position.set(L.postSpanX + L.rPost + 0.028 * S, swY, 0);
  animGroup.add(swBox);
  swGeo.dispose();

  const swLed = makeMesh('neon_switch_indicator', new THREE.SphereGeometry(0.014 * S, 8, 6), matNeonPink, false);
  swLed.position.set(L.postSpanX + L.rPost + 0.070 * S, swY + 0.032 * S, 0.015 * S);
  animGroup.add(swLed);

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.cabinetCenterY, L.cabinetD * 0.5 + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('wall_mount', animGroup, [0, L.cabinetCenterY, rearZ - 0.04 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_pink_neon_sign',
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