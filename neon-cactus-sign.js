// Asset: neon_cactus_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama
// Stylized freestanding desert saguaro neon sign with riveted base, marquee header & rear transformer truss.

export const meta = {
  id: 'neon_cactus_sign',
  name: 'Neon Cactus Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'illuminated_signage', 'night_glow', 'customizable_colorway'],
  sceneTags: ['neon', 'cactus', 'sign', 'desert', 'diner', 'retro', 'signage', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown mount for decorative accents or status markers',
    wall_mount: 'Rear spine bracket anchor for wall struts or power conduit',
    vfx_emitter: 'Front cactus focal center for subtle neon glow or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'desert_emerald',
      options: ['desert_emerald', 'sunset_synthwave', 'cantina_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.0,
      step: 0.1
    },
    hasMarqueeBox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBackCage: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Desert Emerald Oasis',
      values: { colorway: 'desert_emerald', accentColor: '', signHeight: 2.4, hasMarqueeBox: true, hasBackCage: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cantina Stand',
      values: { colorway: 'cantina_gold', accentColor: '', signHeight: 1.8, hasMarqueeBox: false, hasBackCage: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Synthwave Marquee',
      values: { colorway: 'sunset_synthwave', accentColor: '', signHeight: 3.0, hasMarqueeBox: true, hasBackCage: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'desert_emerald', accentColor: '#FF3B6B', signHeight: 2.5, hasMarqueeBox: true, hasBackCage: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Cyan Silhouette',
      values: { colorway: 'sunset_synthwave', accentColor: '#00E5FF', signHeight: 2.2, hasMarqueeBox: false, hasBackCage: true, nightMode: true, scale: 0.95 }
    }
  },
  relatedAssets: [
    'retro_diner_menu_board',
    'desert_motel_arrow_sign',
    'neon_coffee_cup_sign',
    'street_lamp_vintage_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['desert_emerald', 'sunset_synthwave', 'cantina_gold'], 'desert_emerald');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 1.8, 3.0, 2.4);
  const hasMarqueeBox = options.hasMarqueeBox !== undefined ? Boolean(options.hasMarqueeBox) : true;
  const hasBackCage = options.hasBackCage !== undefined ? Boolean(options.hasBackCage) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasMarqueeBox, hasBackCage, nightMode, scale: scaleVal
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
    desert_emerald: {
      enamel: '#263238',
      base: '#37474F',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      ceramic: '#423834',
      neonMain: '#2CE87D',
      neonPot: '#FF9E2C',
      neonBloom: '#FF3B6B'
    },
    sunset_synthwave: {
      enamel: '#241B35',
      base: '#32264A',
      metal: '#C2CCD8',
      brass: '#E2A64B',
      ceramic: '#3A2E44',
      neonMain: '#00E5FF',
      neonPot: '#FF6B9D',
      neonBloom: '#FFD166'
    },
    cantina_gold: {
      enamel: '#3A261E',
      base: '#5A3A28',
      metal: '#BFA78A',
      brass: '#DFAA48',
      ceramic: '#4A3328',
      neonMain: '#76E04A',
      neonPot: '#FF7A2F',
      neonBloom: '#FF4365'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.desert_emerald;
  const bloomHex = resolveHex(accentColor, pal.neonBloom);

  const S = scaleVal;
  const totalH = signHeight * S;
  const footH = 0.042 * S;
  const baseH = 0.16 * S;
  const collarH = 0.048 * S;
  const baseW = 0.92 * S;
  const baseD = 0.56 * S;
  const postClearH = totalH * 0.14;
  const marqueeH = hasMarqueeBox ? 0.24 * S : 0;
  const marqueeGap = hasMarqueeBox ? 0.08 * S : 0;
  const boardBotY = footH + baseH + collarH + postClearH;
  const boardH = Math.max(0.95 * S, totalH - boardBotY - marqueeH - marqueeGap);
  const boardW = boardH * 0.78;
  const boardD = 0.068 * S;
  const boardFrontZ = boardD * 0.5;
  const boardBackZ = -boardD * 0.5;
  const standoffLen = 0.046 * S;
  const tubeZ = boardFrontZ + standoffLen;
  const rNeon = 0.021 * S;
  const rPost = 0.032 * S;
  const postHalfW = boardW * 0.165;
  const marqueeW = boardW * 0.84;
  const marqueeD = 0.11 * S;
  const marqueeCenterY = boardBotY + boardH + marqueeGap + marqueeH * 0.5;
  const signCenterY = boardBotY + boardH * 0.5;
  const backMountZ = boardBackZ - (hasBackCage ? 0.14 * S : 0.02 * S);

  const L = strictLayout({
    S, totalH, footH, baseH, collarH, baseW, baseD, postClearH,
    marqueeH, marqueeGap, marqueeW, marqueeD, marqueeCenterY,
    boardBotY, boardH, boardW, boardD, boardFrontZ, boardBackZ,
    standoffLen, tubeZ, rNeon, rPost, postHalfW, signCenterY, backMountZ
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matEnamel = makeMat('mat_sign_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.76, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBase = makeMat('mat_sign_base', 'secondary_trim', {
    color: pal.base, roughness: 0.72, metalness: 0.14,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_sign_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.86, metalness: 0.04
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#D8F3FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.28, depthWrite: false
  });

  const matNeonMain = makeMat('mat_neon_main', 'emissive_core', {
    color: pal.neonMain, roughness: 0.12, metalness: 0.06,
    emissive: pal.neonMain, emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: pal.neonMain, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.neonMain, nightEmissiveIntensity: 1.85
  });
  const matNeonPot = makeMat('mat_neon_pot', 'emissive_core', {
    color: pal.neonPot, roughness: 0.12, metalness: 0.06,
    emissive: pal.neonPot, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: pal.neonPot, dayEmissiveIntensity: 0.28,
    nightEmissive: pal.neonPot, nightEmissiveIntensity: 1.65
  });
  const matNeonBloom = makeMat('mat_neon_bloom', 'emissive_core', {
    color: bloomHex, roughness: 0.11, metalness: 0.08,
    emissive: bloomHex, emissiveIntensity: nightMode ? 1.75 : 0.30,
    dayEmissive: bloomHex, dayEmissiveIntensity: 0.30,
    nightEmissive: bloomHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.desert_emerald;
    const bHex = rHex(applied.accentColor, p.neonBloom);
    if (matByName.mat_sign_enamel) matByName.mat_sign_enamel.color.set(p.enamel);
    if (matByName.mat_sign_base) matByName.mat_sign_base.color.set(p.base);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.metal);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_ceramic) matByName.mat_sign_ceramic.color.set(p.ceramic);
    if (matByName.mat_neon_main) {
      matByName.mat_neon_main.color.set(p.neonMain);
      setDayEmissive(matByName.mat_neon_main, p.neonMain, 0.32);
      setNightEmissive(matByName.mat_neon_main, p.neonMain, 1.85);
    }
    if (matByName.mat_neon_pot) {
      matByName.mat_neon_pot.color.set(p.neonPot);
      setDayEmissive(matByName.mat_neon_pot, p.neonPot, 0.28);
      setNightEmissive(matByName.mat_neon_pot, p.neonPot, 1.65);
    }
    if (matByName.mat_neon_bloom) {
      matByName.mat_neon_bloom.color.set(bHex);
      setDayEmissive(matByName.mat_neon_bloom, bHex, 0.30);
      setNightEmissive(matByName.mat_neon_bloom, bHex, 1.75);
    }
  });

  // 1. Pedestal Base, Leveling Feet & Interactive Power Switch
  const footGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, L.footH * 0.45],
    [0.052 * S, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matCeramic);
      foot.position.set(sx * (L.baseW * 0.40), 0, sz * (L.baseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.036 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.90
  }));
  const plinthMesh = markNamedPart(makeMesh('base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, L.collarH, L.baseD * 0.72, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const collarMesh = markNamedPart(makeMesh('base_trim_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.footH + L.baseH + L.collarH * 0.5 - 0.014 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_base_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON WORKS · 1958', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 80, roughness: 0.32, metalness: 0.35 });
  mountSurfaceDecal('base_front_badge', plinthMesh, matBadgeDecal, [L.baseW * 0.46, L.baseH * 0.44], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Twin vertical steel stanchions + flange collars + crossbar
  const postBotY = L.footH + L.baseH + L.collarH - 0.032 * S;
  const postTopY = L.boardBotY + L.boardH * 0.22;
  const flangeGeo = makeLatheProfile([
    [0, 0], [L.rPost * 1.85, 0], [L.rPost * 1.75, 0.024 * S],
    [L.rPost * 1.25, 0.048 * S], [0, 0.048 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const px = sx * L.postHalfW;
    makeStrutBetween(`support_post_${sx > 0 ? 'l' : 'r'}`, [px, postBotY, 0], [px, postTopY, 0], [L.rPost, L.rPost * 0.94], matSteel, {
      embedA: 0.015 * S, embedB: 0.025 * S, radialSeg: 12, parent: animGroup
    });
    const flange = makeMesh(`post_flange_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
    flange.position.set(px, L.footH + L.baseH + L.collarH - 0.016 * S, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  const crossY = L.footH + L.baseH + L.collarH + L.postClearH * 0.52;
  makeStrutBetween('support_crossbar', [-L.postHalfW, crossY, 0], [L.postHalfW, crossY, 0], 0.019 * S, matSteel, {
    embed: 0.022 * S, radialSeg: 10, parent: animGroup
  });

  // Side power toggle switch box on right stanchion
  const swX = -L.postHalfW - L.rPost - 0.032 * S;
  const swGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.125 * S, 0.072 * S, 0.012 * S, { segments: 2, smoothness: 2.4 }));
  const swBox = markNamedPart(makeMesh('power_switch_box', swGeo, matBase));
  swBox.position.set(swX, crossY, 0);
  animGroup.add(swBox);
  swGeo.dispose();

  makeStrutBetween('power_switch_bracket', [-L.postHalfW, crossY, 0], [swX + 0.025 * S, crossY, 0], 0.015 * S, matBrass, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('power_toggle_lever', [swX, crossY, 0.028 * S], [swX, crossY + (nightMode ? 0.032 : -0.028) * S, 0.068 * S], [0.008 * S, 0.011 * S], matBrass, {
    embedA: 0.015 * S, embedB: 0.0, radialSeg: 8, parent: animGroup
  });
  const pilotJewel = makeMesh('power_pilot_jewel', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0))), matNeonBloom, false);
  pilotJewel.position.set(swX, crossY + 0.036 * S, 0.038 * S);
  animGroup.add(pilotJewel);

  // 2. Sculpted Cactus Backing Silhouette (makeBeveledExtrude)
  const W = L.boardW;
  const H = L.boardH;
  const cactusContour = [
    [-0.22 * W, 0.00 * H],
    [+0.22 * W, 0.00 * H],
    [+0.28 * W, 0.24 * H],
    [+0.15 * W, 0.26 * H],
    [+0.15 * W, 0.48 * H],
    [+0.44 * W, 0.48 * H],
    [+0.44 * W, 0.78 * H],
    [+0.27 * W, 0.78 * H],
    [+0.27 * W, 0.61 * H],
    [+0.15 * W, 0.61 * H],
    [+0.15 * W, 0.96 * H],
    [0.00 * W, 1.00 * H],
    [-0.15 * W, 0.96 * H],
    [-0.15 * W, 0.55 * H],
    [-0.27 * W, 0.55 * H],
    [-0.27 * W, 0.72 * H],
    [-0.44 * W, 0.72 * H],
    [-0.44 * W, 0.42 * H],
    [-0.15 * W, 0.42 * H],
    [-0.15 * W, 0.26 * H],
    [-0.28 * W, 0.24 * H]
  ];
  const boardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cactusContour, L.boardD, 0.016 * S, {
    axis: 'z',
    cornerRadius: 0.034 * S,
    cornerSegments: 4,
    bevelSegments: 2,
    smoothBevel: true
  }));
  const boardMesh = markNamedPart(makeMesh('cactus_backing_board', boardGeo, matEnamel));
  boardMesh.position.set(0, L.boardBotY, 0);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // Rear reinforcement spine plate (stepped strictly behind backing board)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(W * 0.20, H * 0.80, 0.024 * S, 0.008 * S, { segments: 2, smoothness: 2.4 }));
  const spineMesh = makeMesh('backing_rear_spine', spineGeo, matSteel);
  spineMesh.position.set(0, L.boardBotY + H * 0.47, L.boardBackZ - 0.010 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 3. Glowing Neon Glass Tubes + Ceramic Standoffs & Electrode Boots
  const addStandoff = (idx, x, y) => {
    makeStrutBetween(
      `neon_standoff_${idx}`,
      [x, L.boardBotY + y, L.boardFrontZ - 0.014 * S],
      [x, L.boardBotY + y, L.tubeZ],
      [0.010 * S, 0.007 * S],
      matCeramic,
      { embedA: 0.008 * S, embedB: 0.004 * S, radialSeg: 8, parent: animGroup }
    );
  };

  const bootGeo = makeLatheProfile([
    [0, 0], [L.rNeon * 1.48, 0], [L.rNeon * 1.38, 0.022 * S],
    [L.rNeon * 1.15, L.standoffLen + 0.014 * S], [0, L.standoffLen + 0.014 * S]
  ], 10);
  const addElectrodeBoot = (idx, x, y) => {
    const boot = makeMesh(`neon_electrode_${idx}`, bootGeo, matCeramic);
    boot.rotation.x = Math.PI * 0.5;
    boot.position.set(x, L.boardBotY + y, L.boardFrontZ - 0.012 * S);
    animGroup.add(boot);
  };

  // Main saguaro trunk U-arch tube
  const trunkPts = [
    [-0.088 * W, L.boardBotY + 0.275 * H, L.tubeZ],
    [-0.088 * W, L.boardBotY + 0.56 * H, L.tubeZ],
    [-0.088 * W, L.boardBotY + 0.86 * H, L.tubeZ],
    [-0.058 * W, L.boardBotY + 0.925 * H, L.tubeZ],
    [0.00 * W, L.boardBotY + 0.945 * H, L.tubeZ],
    [+0.058 * W, L.boardBotY + 0.925 * H, L.tubeZ],
    [+0.088 * W, L.boardBotY + 0.86 * H, L.tubeZ],
    [+0.088 * W, L.boardBotY + 0.56 * H, L.tubeZ],
    [+0.088 * W, L.boardBotY + 0.275 * H, L.tubeZ]
  ];
  const trunkGeo = makeTaperedTube(trunkPts, L.rNeon, 30, 10, { capEnds: true });
  const trunkMesh = markNamedPart(makeMesh('neon_cactus_trunk', trunkGeo, matNeonMain, false));
  animGroup.add(trunkMesh);
  trunkGeo.dispose();

  // Inner vertical rib neon accent
  const ribPts = [
    [0, L.boardBotY + 0.34 * H, L.tubeZ],
    [0, L.boardBotY + 0.59 * H, L.tubeZ],
    [0, L.boardBotY + 0.83 * H, L.tubeZ]
  ];
  const ribGeo = makeTaperedTube(ribPts, L.rNeon * 0.72, 14, 8, { capEnds: true });
  animGroup.add(makeMesh('neon_cactus_rib', ribGeo, matNeonMain, false));
  ribGeo.dispose();

  // Left raised cactus arm neon tube
  const leftArmPts = [
    [-0.125 * W, L.boardBotY + 0.485 * H, L.tubeZ],
    [-0.26 * W, L.boardBotY + 0.485 * H, L.tubeZ],
    [-0.335 * W, L.boardBotY + 0.505 * H, L.tubeZ],
    [-0.355 * W, L.boardBotY + 0.565 * H, L.tubeZ],
    [-0.355 * W, L.boardBotY + 0.675 * H, L.tubeZ]
  ];
  const leftArmGeo = makeTaperedTube(leftArmPts, L.rNeon * 0.94, 20, 10, { capEnds: true });
  const leftArmMesh = markNamedPart(makeMesh('neon_arm_left', leftArmGeo, matNeonMain, false));
  animGroup.add(leftArmMesh);
  leftArmGeo.dispose();

  // Right raised cactus arm neon tube (higher for natural saguaro asymmetry)
  const rightArmPts = [
    [+0.125 * W, L.boardBotY + 0.545 * H, L.tubeZ],
    [+0.26 * W, L.boardBotY + 0.545 * H, L.tubeZ],
    [+0.335 * W, L.boardBotY + 0.565 * H, L.tubeZ],
    [+0.355 * W, L.boardBotY + 0.625 * H, L.tubeZ],
    [+0.355 * W, L.boardBotY + 0.735 * H, L.tubeZ]
  ];
  const rightArmGeo = makeTaperedTube(rightArmPts, L.rNeon * 0.94, 20, 10, { capEnds: true });
  const rightArmMesh = markNamedPart(makeMesh('neon_arm_right', rightArmGeo, matNeonMain, false));
  animGroup.add(rightArmMesh);
  rightArmGeo.dispose();

  // Desert pot neon outline + rim accent
  const potPts = [
    [-0.205 * W, L.boardBotY + 0.205 * H, L.tubeZ],
    [-0.165 * W, L.boardBotY + 0.048 * H, L.tubeZ],
    [0.00 * W, L.boardBotY + 0.048 * H, L.tubeZ],
    [+0.165 * W, L.boardBotY + 0.048 * H, L.tubeZ],
    [+0.205 * W, L.boardBotY + 0.205 * H, L.tubeZ]
  ];
  const potGeo = makeTaperedTube(potPts, L.rNeon * 0.92, 24, 10, { capEnds: true });
  const potMesh = markNamedPart(makeMesh('neon_pot_outline', potGeo, matNeonPot, false));
  animGroup.add(potMesh);
  potGeo.dispose();

  const potRimGeo = makeTaperedTube([
    [-0.22 * W, L.boardBotY + 0.22 * H, L.tubeZ + 0.006 * S],
    [0, L.boardBotY + 0.22 * H, L.tubeZ + 0.006 * S],
    [+0.22 * W, L.boardBotY + 0.22 * H, L.tubeZ + 0.006 * S]
  ], L.rNeon * 0.82, 12, 8, { capEnds: true });
  animGroup.add(makeMesh('neon_pot_rim', potRimGeo, matNeonPot, false));
  potRimGeo.dispose();

  // Asymmetric glowing desert cactus flower bloom on upper-right crown
  const flX = 0.068 * W;
  const flY = L.boardBotY + 0.935 * H;
  const flZ = L.tubeZ + 0.010 * S;
  const petalAngles = [-0.55, 0.05, 0.65];
  for (const [pIdx, pAng] of petalAngles.entries()) {
    const pLen = 0.088 * S;
    const dx = Math.sin(pAng);
    const dy = Math.cos(pAng);
    const px = -dy * 0.022 * S;
    const py = dx * 0.022 * S;
    const pGeo = makeTaperedTube([
      [flX, flY, flZ],
      [flX + dx * pLen * 0.65 + px, flY + dy * pLen * 0.65 + py, flZ],
      [flX + dx * pLen, flY + dy * pLen, flZ],
      [flX + dx * pLen * 0.65 - px, flY + dy * pLen * 0.65 - py, flZ],
      [flX, flY, flZ]
    ], L.rNeon * 0.64, 16, 8, { capEnds: true });
    animGroup.add(makeMesh(`neon_bloom_petal_${pIdx + 1}`, pGeo, matNeonBloom, false));
    pGeo.dispose();
  }
  const bloomCore = markNamedPart(makeMesh('neon_bloom_core', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0))), matNeonBloom, false));
  bloomCore.position.set(flX, flY, flZ + 0.006 * S);
  animGroup.add(bloomCore);

  // Standoff clips & electrode boots anchoring every neon tube to the backing board
  const standoffs = [
    [-0.088 * W, 0.56 * H], [+0.088 * W, 0.56 * H],
    [0.00 * W, 0.945 * H], [0.00 * W, 0.59 * H],
    [-0.29 * W, 0.495 * H], [+0.29 * W, 0.555 * H],
    [0.00 * W, 0.048 * H]
  ];
  for (const [si, [sx, sy]] of standoffs.entries()) addStandoff(si + 1, sx, sy);

  const electrodes = [
    [-0.088 * W, 0.275 * H], [+0.088 * W, 0.275 * H],
    [-0.355 * W, 0.675 * H], [+0.355 * W, 0.735 * H],
    [-0.205 * W, 0.205 * H], [+0.205 * W, 0.205 * H]
  ];
  for (const [ei, [ex, ey]] of electrodes.entries()) addElectrodeBoot(ei + 1, ex, ey);
  bootGeo.dispose();

  // 4. Optional Retro Marquee Header Box (hasMarqueeBox)
  if (hasMarqueeBox) {
    const mqGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.032 * S, 0.028 * S, 0.012 * S, { upAxis: '+z' }));
    const mqBox = markNamedPart(makeMesh('marquee_header_box', mqGeo, matBase));
    mqBox.position.set(0, L.marqueeCenterY, 0);
    animGroup.add(mqBox);
    mqGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `marquee_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * W * 0.11, L.boardBotY + H * 0.92, 0],
        [sx * L.marqueeW * 0.28, L.marqueeCenterY - L.marqueeH * 0.46, 0],
        0.016 * S,
        matSteel,
        { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141B22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = pal.neonMain;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('DESERT OASIS', w * 0.5, h * 0.54, w - 64);
    }, {
      width: 512, height: 128, roughness: 0.26, metalness: 0.08,
      transparent: false,
      dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.14,
      nightEmissive: '#FFF6E5', nightEmissiveIntensity: 0.85
    });
    mountSurfaceDecal('marquee_front_decal', mqBox, matMarqueeDecal, [L.marqueeW - 0.072 * S, L.marqueeH - 0.072 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.024 * S,
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });

    const glassGeo = makeRoundedBox(L.marqueeW - 0.068 * S, L.marqueeH - 0.068 * S, 0.008 * S, 0.003 * S, { segments: 1, smoothness: 2.2 });
    const glassPane = makeMesh('marquee_front_glass', glassGeo, matGlass, false);
    glassPane.position.set(0, L.marqueeCenterY, L.marqueeD * 0.5 - 0.010 * S);
    animGroup.add(glassPane);
    glassGeo.dispose();

    const rBulb = 0.014 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bulb = makeMesh(`marquee_bulb_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bulbGeo, matNeonPot, false);
        bulb.position.set(sx * (L.marqueeW * 0.5 - 0.018 * S), L.marqueeCenterY + sy * (L.marqueeH * 0.5 - 0.018 * S), L.marqueeD * 0.5 + 0.004 * S);
        animGroup.add(bulb);
      }
    }
    bulbGeo.dispose();
  }

  // 5. Optional Rear Structural Truss Cage, Transformer Box & Conduit (hasBackCage)
  if (hasBackCage) {
    const tfW = W * 0.28;
    const tfH = H * 0.20;
    const tfD = 0.115 * S;
    const tfY = L.boardBotY + H * 0.36;
    const tfZ = L.boardBackZ - tfD * 0.5 - 0.012 * S;
    const tfGeo = bakeConvexEdgeHighlight(makeRoundedBox(tfW, tfH, tfD, 0.018 * S, { segments: 2, smoothness: smoothVal }));
    const tfBox = markNamedPart(makeMesh('rear_transformer_box', tfGeo, matBase));
    tfBox.position.set(0, tfY, tfZ);
    animGroup.add(tfBox);
    tfGeo.dispose();

    const finGeo = makeRoundedBox(tfW + 0.016 * S, 0.012 * S, tfD * 0.72, 0.004 * S, { segments: 1, smoothness: 2.2 });
    for (const fi of [-1, 0, 1]) {
      const fin = makeMesh(`transformer_fin_${fi + 2}`, finGeo, matSteel);
      fin.position.set(0, tfY + fi * tfH * 0.26, tfZ);
      animGroup.add(fin);
    }
    finGeo.dispose();

    const matSpecDecal = makeCanvasDecal('mat_transformer_spec_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E1A16';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E1A16';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.36, w - 32);
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('12KV NEON DRIVER', w * 0.5, h * 0.68, w - 32);
    }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });
    mountSurfaceDecal('transformer_spec_plate', tfBox, matSpecDecal, [tfW * 0.78, tfH * 0.66], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Rear truss braces tying arms back to the central spine
    const brZ = L.boardBackZ - 0.022 * S;
    makeStrutBetween('rear_truss_left', [0, L.boardBotY + H * 0.44, brZ], [-0.35 * W, L.boardBotY + H * 0.58, L.boardBackZ + 0.01 * S], 0.014 * S, matSteel, {
      embed: 0.020 * S, radialSeg: 8, parent: animGroup
    });
    makeStrutBetween('rear_truss_right', [0, L.boardBotY + H * 0.50, brZ], [+0.35 * W, L.boardBotY + H * 0.64, L.boardBackZ + 0.01 * S], 0.014 * S, matSteel, {
      embed: 0.020 * S, radialSeg: 8, parent: animGroup
    });

    // Armored flex power conduit looping from transformer box down into base plinth
    const rConduit = 0.015 * S;
    const conduitPts = [
      [0, tfY - tfH * 0.44, tfZ],
      [0, tfY - tfH * 0.85, tfZ - 0.045 * S],
      [0.055 * S, L.boardBotY - 0.04 * S, tfZ - 0.025 * S],
      [0.085 * S, L.footH + L.baseH + L.collarH + 0.04 * S, -0.08 * S],
      [0.085 * S, L.footH + L.baseH * 0.72, -0.04 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, rConduit, 20, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matCeramic)));
    conduitGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  const topSocketY = hasMarqueeBox ? (L.marqueeCenterY + L.marqueeH * 0.5) : (L.boardBotY + H);
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signCenterY, L.backMountZ], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('vfx_emitter', animGroup, [0, L.signCenterY, L.tubeZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(boardMesh, {
    name: 'col_sign_panel',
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