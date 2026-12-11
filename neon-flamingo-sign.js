// Asset: neon_flamingo_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Sculpted Art-Deco freestanding neon flamingo marquee sign with day/night decoupled emissive tubes,
// rear transformer housing, brass standoffs, and optional marquee header & tropical palm neon accents.

export const meta = {
  id: 'neon_flamingo_sign',
  name: 'Neon Flamingo Sign',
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
  affordances: ['placeable_floor', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['neon', 'flamingo', 'sign', 'signage', 'billboard', 'retro', 'miami', 'lounge', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign crown for placing small rooftop props or status VFX',
    wall_mount: 'Rear center mounting anchor for wall bracket alignment',
    vfx_glow_center: 'Front center of the neon flamingo bay for ambient glow or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'miami_pink',
      options: ['miami_pink', 'cyber_sunset', 'retro_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.50,
      min: 1.20,
      max: 1.95,
      step: 0.05
    },
    hasMarqueeHeader: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPalmAccents: {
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
      label: 'Miami Neon Flamingo',
      values: { colorway: 'miami_pink', accentColor: '', signWidth: 1.50, hasMarqueeHeader: true, hasPalmAccents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Lounge Sign',
      values: { colorway: 'retro_mint', accentColor: '', signWidth: 1.20, hasMarqueeHeader: false, hasPalmAccents: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Boardwalk Marquee',
      values: { colorway: 'cyber_sunset', accentColor: '', signWidth: 1.90, hasMarqueeHeader: true, hasPalmAccents: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'miami_pink', accentColor: '#00E5FF', signWidth: 1.55, hasMarqueeHeader: true, hasPalmAccents: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Tropical Frame',
      values: { colorway: 'cyber_sunset', accentColor: '#FF9E2C', signWidth: 1.80, hasMarqueeHeader: false, hasPalmAccents: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_neon_palm_lamp',
    'art_deco_cocktail_counter',
    'vintage_diner_menu_board',
    'miami_sidewalk_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['miami_pink', 'cyber_sunset', 'retro_mint'], 'miami_pink');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.20, 1.95, 1.50);
  const hasMarqueeHeader = options.hasMarqueeHeader !== undefined ? Boolean(options.hasMarqueeHeader) : true;
  const hasPalmAccents = options.hasPalmAccents !== undefined ? Boolean(options.hasPalmAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasMarqueeHeader, hasPalmAccents, nightMode, scale: scaleVal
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
    miami_pink: {
      backing: '#1B2234',
      housing: '#323A4D',
      brass: '#D8A84E',
      plinth: '#5B6270',
      flamingo: '#FF3B7F',
      beak: '#FF9E2C',
      accent: '#00E5FF',
      marqueeBg: '#191D30'
    },
    cyber_sunset: {
      backing: '#22182E',
      housing: '#3B2D4A',
      brass: '#E2A44B',
      plinth: '#4D4759',
      flamingo: '#FF4F6D',
      beak: '#FFD166',
      accent: '#A855F7',
      marqueeBg: '#241432'
    },
    retro_mint: {
      backing: '#172C2D',
      housing: '#2D484A',
      brass: '#CFA45A',
      plinth: '#6A7675',
      flamingo: '#FF6B9D',
      beak: '#FFB347',
      accent: '#2CEAA3',
      marqueeBg: '#142A2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.miami_pink;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 1.72 * S;
  const cabinetD = 0.20 * S;
  const frameBorder = 0.085 * S;
  const recessDepth = 0.075 * S;
  const plinthBotH = 0.14 * S;
  const plinthTopH = 0.09 * S;
  const plinthH = plinthBotH + plinthTopH;
  const plinthW = signW * 0.86;
  const plinthD = 0.56 * S;
  const stanchionH = 0.34 * S;
  const signBotY = plinthH + stanchionH - 0.02 * S;
  const signCenterY = signBotY + signH * 0.5;
  const signTopY = signBotY + signH;
  const recessBackZ = cabinetD * 0.5 - recessDepth;
  const tubeZ = recessBackZ + 0.046 * S;
  const borderTubeZ = recessBackZ + 0.032 * S;
  const rTube = 0.019 * S;
  const rBorderTube = 0.013 * S;
  const rStandoff = 0.008 * S;
  const rBulb = 0.022 * S;
  const rRivet = 0.012 * S;
  const marqueeW = signW * 0.78;
  const marqueeH = 0.28 * S;
  const marqueeD = cabinetD * 0.86;
  const marqueeCenterY = signTopY + marqueeH * 0.5 - 0.015 * S;
  const topCrownY = hasMarqueeHeader ? (signTopY + marqueeH + 0.09 * S) : (signTopY + 0.06 * S);
  const fS = Math.min(signW * 0.36, signH * 0.38);

  const L = strictLayout({
    S, signW, signH, cabinetD, frameBorder, recessDepth,
    plinthBotH, plinthTopH, plinthH, plinthW, plinthD, stanchionH,
    signBotY, signCenterY, signTopY, recessBackZ, tubeZ, borderTubeZ,
    rTube, rBorderTube, rStandoff, rBulb, rRivet,
    marqueeW, marqueeH, marqueeD, marqueeCenterY, topCrownY, fS
  });

  const matBacking = makeMat('mat_sign_backing', 'primary_surface', {
    color: pal.backing,
    roughness: 0.56,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matHousing = makeMat('mat_sign_housing', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.34,
    hdrMetalness: 0.74,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matPlinth = makeMat('mat_sign_plinth_stone', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone'
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#23262E',
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matNeonFlamingo = makeMat('mat_neon_flamingo', 'emissive_core', {
    color: pal.flamingo,
    roughness: 0.12,
    metalness: 0.08,
    emissive: pal.flamingo,
    emissiveIntensity: nightMode ? 1.85 : 0.32,
    dayEmissive: pal.flamingo,
    dayEmissiveIntensity: 0.32,
    nightEmissive: pal.flamingo,
    nightEmissiveIntensity: 1.85
  });
  const matNeonBeak = makeMat('mat_neon_beak', 'emissive_core', {
    color: pal.beak,
    roughness: 0.12,
    metalness: 0.08,
    emissive: pal.beak,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: pal.beak,
    dayEmissiveIntensity: 0.28,
    nightEmissive: pal.beak,
    nightEmissiveIntensity: 1.65
  });
  const matNeonAccent = makeMat('mat_neon_accent', 'emissive_core', {
    color: accentHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: accentHex,
    emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: accentHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: accentHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_marquee_glass', 'glass_clear', {
    color: '#D8F3FF',
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.miami_pink;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_sign_backing) matByName.mat_sign_backing.color.set(p.backing);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_plinth_stone) matByName.mat_sign_plinth_stone.color.set(p.plinth);
    if (matByName.mat_neon_flamingo) {
      matByName.mat_neon_flamingo.color.set(p.flamingo);
      setDayEmissive(matByName.mat_neon_flamingo, p.flamingo, 0.32);
      setNightEmissive(matByName.mat_neon_flamingo, p.flamingo, 1.85);
    }
    if (matByName.mat_neon_beak) {
      matByName.mat_neon_beak.color.set(p.beak);
      setDayEmissive(matByName.mat_neon_beak, p.beak, 0.28);
      setNightEmissive(matByName.mat_neon_beak, p.beak, 1.65);
    }
    if (matByName.mat_neon_accent) {
      matByName.mat_neon_accent.color.set(aHex);
      setDayEmissive(matByName.mat_neon_accent, aHex, 0.26);
      setNightEmissive(matByName.mat_neon_accent, aHex, 1.55);
    }
  });

  // 1. Stepped Art-Deco Base Plinth & Stanchions
  const plinthBotGeo = makeRoundedBox(L.plinthW, L.plinthBotH, L.plinthD, 0.022 * S, {
    segments: 2, smoothness: 2.35, taper: 0.96
  });
  const plinthBot = markNamedPart(makeMesh('sign_plinth_base', plinthBotGeo, matPlinth));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW - 0.14 * S, L.plinthTopH + 0.012 * S, L.plinthD - 0.10 * S, 0.018 * S, {
      segments: 2, smoothness: 2.45, taper: 0.94
    }
  ));
  const plinthTop = markNamedPart(makeMesh('sign_plinth_riser', plinthTopGeo, matHousing));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(L.rRivet * 1.25, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.065 * S), L.plinthBotH - 0.004 * S, sz * (L.plinthD * 0.5 - 0.065 * S));
      bolt.scale.set(1.0, 0.55, 1.0);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const stanchionOffsetX = L.signW * 0.30;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.stanchionH + 0.04 * S, 0.095 * S, 0.014 * S, 2, 2.5));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.042 * S, 0.132 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`sign_stanchion_${tag}`, stanchionGeo, matHousing));
    post.position.set(sx * stanchionOffsetX, L.plinthH + L.stanchionH * 0.5 - 0.01 * S, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`stanchion_collar_bot_${tag}`, collarGeo, matBrass);
    botCollar.position.set(sx * stanchionOffsetX, L.plinthH + 0.015 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`stanchion_collar_top_${tag}`, collarGeo, matBrass);
    topCollar.position.set(sx * stanchionOffsetX, L.signBotY - 0.008 * S, 0);
    animGroup.add(topCollar);
  }
  stanchionGeo.dispose();
  collarGeo.dispose();

  // 2. Main Recessed Sign Cabinet & Art-Deco Frame
  const cabinetGeo = makeRecessedPanel(
    L.signW, L.signH, L.cabinetD, L.frameBorder, L.recessDepth, 0.022 * S, { upAxis: '+z' }
  );
  const cabinetMesh = markNamedPart(makeMesh('sign_cabinet_frame', cabinetGeo, matHousing));
  cabinetMesh.position.set(0, L.signCenterY, 0);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const innerBackGeo = makeRoundedBox(
    L.signW - L.frameBorder * 2.02, L.signH - L.frameBorder * 2.02, 0.018 * S, 0.006 * S, 1, 2.8
  );
  const innerBack = markNamedPart(makeMesh('sign_inner_backing', innerBackGeo, matBacking));
  innerBack.position.set(0, L.signCenterY, L.recessBackZ - 0.005 * S);
  animGroup.add(innerBack);
  innerBackGeo.dispose();

  const cornerBracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0, 0],
      [0.14 * S, 0],
      [0.14 * S, 0.044 * S],
      [0.044 * S, 0.044 * S],
      [0.044 * S, 0.14 * S],
      [0, 0.14 * S]
    ],
    0.032 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const brk = makeMesh(`frame_corner_bracket_${tag}`, cornerBracketGeo, matBrass);
      brk.position.set(
        sx * (L.signW * 0.5 + 0.006 * S),
        L.signCenterY + sy * (L.signH * 0.5 + 0.006 * S),
        L.cabinetD * 0.5 - 0.004 * S
      );
      if (sx > 0 && sy > 0) brk.rotation.z = Math.PI;
      else if (sx < 0 && sy > 0) brk.rotation.z = -Math.PI * 0.5;
      else if (sx > 0 && sy < 0) brk.rotation.z = Math.PI * 0.5;
      animGroup.add(brk);

      const riv = makeMesh(`frame_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(
        sx * (L.signW * 0.5 - L.frameBorder * 0.48),
        L.signCenterY + sy * (L.signH * 0.5 - L.frameBorder * 0.48),
        L.cabinetD * 0.5 + 0.008 * S
      );
      animGroup.add(riv);
    }
  }
  cornerBracketGeo.dispose();
  rivetGeo.dispose();

  // Top-down detail: brass hanging eye-bolts & cooling louvers on top rim
  const eyeRingGeo = new THREE.TorusGeometry(0.028 * S, 0.008 * S, 8, 14);
  const eyeBossGeo = makeRoundedBox(0.056 * S, 0.024 * S, 0.056 * S, 0.006 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ex = sx * (L.signW * 0.43);
    const boss = makeMesh(`top_eyebolt_boss_${tag}`, eyeBossGeo, matBrass);
    boss.position.set(ex, L.signTopY + 0.006 * S, 0);
    animGroup.add(boss);

    const ring = makeMesh(`top_eyebolt_ring_${tag}`, eyeRingGeo, matBrass);
    ring.position.set(ex, L.signTopY + 0.036 * S, 0);
    animGroup.add(ring);
  }
  eyeRingGeo.dispose();
  eyeBossGeo.dispose();

  // Rear-view detail: structural ribs, asymmetric high-voltage transformer box, power cable, spec decal
  const rearRibGeo = makeRoundedBox(L.signW * 0.84, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.8);
  for (const [ri, ryFrac] of [[1, -0.32], [2, 0.0], [3, 0.32]]) {
    const rib = makeMesh(`rear_stiffener_rib_${ri}`, rearRibGeo, matHousing);
    rib.position.set(0, L.signCenterY + L.signH * ryFrac, -L.cabinetD * 0.5 - 0.008 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const txW = 0.36 * S;
  const txH = 0.42 * S;
  const txD = 0.13 * S;
  const txX = -L.signW * 0.22;
  const txY = L.signCenterY - L.signH * 0.14;
  const txZ = -L.cabinetD * 0.5 - txD * 0.5 + 0.012 * S;
  const txBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.016 * S, 2, 2.5));
  const txBox = markNamedPart(makeMesh('rear_transformer_box', txBoxGeo, matHousing));
  txBox.position.set(txX, txY, txZ);
  animGroup.add(txBox);
  txBoxGeo.dispose();

  const txCapGeo = makeRoundedBox(txW + 0.016 * S, 0.028 * S, txD + 0.016 * S, 0.008 * S, 1, 2.8);
  const txCap = makeMesh('rear_transformer_cap', txCapGeo, matBrass);
  txCap.position.set(txX, txY + txH * 0.5 - 0.006 * S, txZ);
  animGroup.add(txCap);
  txCapGeo.dispose();

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242936';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(8, 8, w - 16, 38);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#181C24';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION 12kV', w * 0.5, 28, w - 28);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('NEON TRANSFORMER', w * 0.5, 86, w - 28);
    ctx2d.fillStyle = '#9AA5B4';
    ctx2d.font = '15px monospace';
    ctx2d.fillText('CLASS-B · 60Hz', w * 0.5, 122, w - 28);
    ctx2d.fillText('MODEL FLM-1986', w * 0.5, 152, w - 28);
  }, { width: 256, height: 192, roughness: 0.36, metalness: 0.20, transparent: false });
  mountSurfaceDecal('rear_spec_plate_decal', txBox, matRearPlateDecal, [txW * 0.78, txH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cablePts = [
    [txX, txY - txH * 0.45, txZ],
    [txX - 0.03 * S, L.signBotY - 0.06 * S, txZ + 0.01 * S],
    [txX * 0.65, L.plinthH + 0.14 * S, -0.08 * S],
    [txX * 0.50, L.plinthH - 0.015 * S, -0.06 * S]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.016 * S, 16, 8);
  const cableMesh = makeMesh('rear_power_conduit', cableGeo, matRubber);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  // 3. Outer Cyan Neon Border Tube + Corner Standoffs
  const bw = L.signW * 0.5 - L.frameBorder - 0.042 * S;
  const bh = L.signH * 0.5 - L.frameBorder - 0.042 * S;
  const br = 0.085 * S;
  const borderPts = [
    [-bw + br, L.signCenterY + bh, L.borderTubeZ],
    [bw - br, L.signCenterY + bh, L.borderTubeZ],
    [bw, L.signCenterY + bh - br, L.borderTubeZ],
    [bw, L.signCenterY - bh + br, L.borderTubeZ],
    [bw - br, L.signCenterY - bh, L.borderTubeZ],
    [-bw + br, L.signCenterY - bh, L.borderTubeZ],
    [-bw, L.signCenterY - bh + br, L.borderTubeZ],
    [-bw, L.signCenterY + bh - br, L.borderTubeZ]
  ];
  const borderGeo = makeTaperedTube(borderPts, L.rBorderTube, 44, 8, { closed: true });
  const borderMesh = markNamedPart(makeMesh('neon_border_tube', borderGeo, matNeonAccent, false));
  animGroup.add(borderMesh);
  borderGeo.dispose();

  for (const [si, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, 1, -1], [4, -1, -1]]) {
    const px = sx * (bw - br * 0.45);
    const py = L.signCenterY + sy * (bh - br * 0.45);
    makeStrutBetween(
      `border_standoff_${si}`,
      [px, py, L.recessBackZ - 0.01 * S],
      [px, py, L.borderTubeZ],
      L.rStandoff, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 4. Hero Sculpted Neon Flamingo (Facing Viewer's Right +X, Iconic Figure-4 Standing Pose)
  const fx = (nx) => nx * L.fS;
  const fy = (ny) => L.signCenterY + ny * L.fS;

  const bodyNeckPts = [
    [fx(0.45), fy(0.71), L.tubeZ],
    [fx(0.32), fy(0.78), L.tubeZ],
    [fx(0.14), fy(0.70), L.tubeZ],
    [fx(0.06), fy(0.48), L.tubeZ],
    [fx(0.16), fy(0.24), L.tubeZ],
    [fx(0.30), fy(0.02), L.tubeZ],
    [fx(0.28), fy(-0.18), L.tubeZ],
    [fx(0.06), fy(-0.34), L.tubeZ],
    [fx(-0.24), fy(-0.32), L.tubeZ],
    [fx(-0.56), fy(-0.14), L.tubeZ],
    [fx(-0.66), fy(-0.04), L.tubeZ]
  ];
  const bodyNeckGeo = makeTaperedTube(bodyNeckPts, L.rTube, 36, 10, { capEnds: true });
  const bodyNeckMesh = markNamedPart(makeMesh('neon_flamingo_body_neck', bodyNeckGeo, matNeonFlamingo, false));
  animGroup.add(bodyNeckMesh);
  bodyNeckGeo.dispose();

  const wingArchPts = [
    [fx(0.13), fy(0.16), L.tubeZ + 0.004 * S],
    [fx(-0.08), fy(0.22), L.tubeZ + 0.004 * S],
    [fx(-0.34), fy(0.16), L.tubeZ + 0.004 * S],
    [fx(-0.54), fy(0.04), L.tubeZ + 0.004 * S],
    [fx(-0.64), fy(-0.04), L.tubeZ + 0.004 * S]
  ];
  const wingArchGeo = makeTaperedTube(wingArchPts, L.rTube * 0.92, 22, 8, { capEnds: true });
  const wingArchMesh = markNamedPart(makeMesh('neon_flamingo_wing_arch', wingArchGeo, matNeonFlamingo, false));
  animGroup.add(wingArchMesh);
  wingArchGeo.dispose();

  const wingCurlPts = [
    [fx(0.10), fy(-0.02), L.tubeZ + 0.006 * S],
    [fx(-0.08), fy(0.05), L.tubeZ + 0.006 * S],
    [fx(-0.28), fy(-0.01), L.tubeZ + 0.006 * S],
    [fx(-0.42), fy(-0.11), L.tubeZ + 0.006 * S]
  ];
  const wingCurlGeo = makeTaperedTube(wingCurlPts, L.rTube * 0.78, 16, 8, { capEnds: true });
  const wingCurlMesh = makeMesh('neon_flamingo_wing_curl', wingCurlGeo, matNeonFlamingo, false);
  animGroup.add(wingCurlMesh);
  wingCurlGeo.dispose();

  const beakPts = [
    [fx(0.44), fy(0.71), L.tubeZ + 0.002 * S],
    [fx(0.58), fy(0.68), L.tubeZ + 0.002 * S],
    [fx(0.65), fy(0.58), L.tubeZ + 0.002 * S],
    [fx(0.62), fy(0.46), L.tubeZ + 0.002 * S]
  ];
  const beakGeo = makeTaperedTube(beakPts, [L.rTube * 0.92, L.rTube * 0.84, L.rTube * 0.72, L.rTube * 0.56], 14, 8, { capEnds: true });
  const beakMesh = markNamedPart(makeMesh('neon_flamingo_beak', beakGeo, matNeonBeak, false));
  animGroup.add(beakMesh);
  beakGeo.dispose();

  const standLegPts = [
    [fx(-0.05), fy(-0.33), L.tubeZ],
    [fx(-0.05), fy(-0.62), L.tubeZ],
    [fx(-0.05), fy(-0.92), L.tubeZ],
    [fx(0.06), fy(-0.94), L.tubeZ]
  ];
  const standLegGeo = makeTaperedTube(standLegPts, L.rTube * 0.80, 16, 8, { capEnds: true });
  const standLegMesh = markNamedPart(makeMesh('neon_flamingo_leg_stand', standLegGeo, matNeonFlamingo, false));
  animGroup.add(standLegMesh);
  standLegGeo.dispose();

  const bentLegPts = [
    [fx(0.09), fy(-0.32), L.tubeZ + 0.005 * S],
    [fx(-0.12), fy(-0.48), L.tubeZ + 0.005 * S],
    [fx(-0.28), fy(-0.60), L.tubeZ + 0.005 * S],
    [fx(-0.05), fy(-0.66), L.tubeZ + 0.005 * S]
  ];
  const bentLegGeo = makeTaperedTube(bentLegPts, L.rTube * 0.78, 16, 8, { capEnds: true });
  const bentLegMesh = markNamedPart(makeMesh('neon_flamingo_leg_bent', bentLegGeo, matNeonFlamingo, false));
  animGroup.add(bentLegMesh);
  bentLegGeo.dispose();

  const eyeGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const eyeMesh = makeMesh('neon_flamingo_eye', eyeGeo, matNeonAccent, false);
  eyeMesh.position.set(fx(0.33), fy(0.68), L.tubeZ + 0.012 * S);
  animGroup.add(eyeMesh);
  eyeGeo.dispose();

  // Physical brass standoffs & rubber electrode boots anchoring every flamingo tube to backing
  const flamingoStandoffs = [
    [fx(0.32), fy(0.76)],
    [fx(0.08), fy(0.48)],
    [fx(0.28), fy(-0.06)],
    [fx(-0.18), fy(0.19)],
    [fx(-0.56), fy(-0.11)],
    [fx(0.58), fy(0.64)],
    [fx(-0.05), fy(-0.78)],
    [fx(-0.24), fy(-0.58)]
  ];
  const bootGeo = new THREE.SphereGeometry(L.rTube * 1.12, 8, 6);
  for (const [idx, [px, py]] of flamingoStandoffs.entries()) {
    makeStrutBetween(
      `flamingo_standoff_${idx + 1}`,
      [px, py, L.recessBackZ - 0.01 * S],
      [px, py, L.tubeZ],
      L.rStandoff, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
    if (idx === 0 || idx === 4 || idx === 5) {
      const boot = makeMesh(`neon_electrode_boot_${idx + 1}`, bootGeo, matRubber);
      boot.position.set(px, py, L.tubeZ - 0.012 * S);
      animGroup.add(boot);
    }
  }
  bootGeo.dispose();

  // 5. Optional Structure Knob: Tropical Neon Palm Fronds, Water Ripples & Side Scroll Brackets
  if (hasPalmAccents) {
    const palmUpperPts = [
      [fx(-0.76), fy(0.64), L.borderTubeZ + 0.008 * S],
      [fx(-0.60), fy(0.84), L.borderTubeZ + 0.008 * S],
      [fx(-0.36), fy(0.92), L.borderTubeZ + 0.008 * S],
      [fx(-0.16), fy(0.86), L.borderTubeZ + 0.008 * S]
    ];
    const palmUpperGeo = makeTaperedTube(palmUpperPts, L.rBorderTube * 0.92, 16, 8, { capEnds: true });
    const palmUpper = markNamedPart(makeMesh('neon_palm_frond_upper', palmUpperGeo, matNeonAccent, false));
    animGroup.add(palmUpper);
    palmUpperGeo.dispose();

    const palmLowerPts = [
      [fx(-0.78), fy(0.62), L.borderTubeZ + 0.008 * S],
      [fx(-0.62), fy(0.68), L.borderTubeZ + 0.008 * S],
      [fx(-0.42), fy(0.62), L.borderTubeZ + 0.008 * S],
      [fx(-0.28), fy(0.48), L.borderTubeZ + 0.008 * S]
    ];
    const palmLowerGeo = makeTaperedTube(palmLowerPts, L.rBorderTube * 0.88, 16, 8, { capEnds: true });
    const palmLower = makeMesh('neon_palm_frond_lower', palmLowerGeo, matNeonAccent, false);
    animGroup.add(palmLower);
    palmLowerGeo.dispose();

    const wave1Pts = [
      [fx(-0.52), fy(-0.98), L.borderTubeZ + 0.008 * S],
      [fx(-0.26), fy(-0.95), L.borderTubeZ + 0.008 * S],
      [fx(0.02), fy(-0.99), L.borderTubeZ + 0.008 * S],
      [fx(0.30), fy(-0.95), L.borderTubeZ + 0.008 * S],
      [fx(0.54), fy(-0.98), L.borderTubeZ + 0.008 * S]
    ];
    const wave1Geo = makeTaperedTube(wave1Pts, L.rBorderTube * 0.85, 20, 8, { capEnds: true });
    const wave1 = markNamedPart(makeMesh('neon_water_wave_top', wave1Geo, matNeonAccent, false));
    animGroup.add(wave1);
    wave1Geo.dispose();

    const wave2Pts = [
      [fx(-0.34), fy(-1.08), L.borderTubeZ + 0.008 * S],
      [fx(-0.08), fy(-1.05), L.borderTubeZ + 0.008 * S],
      [fx(0.16), fy(-1.09), L.borderTubeZ + 0.008 * S],
      [fx(0.38), fy(-1.06), L.borderTubeZ + 0.008 * S]
    ];
    const wave2Geo = makeTaperedTube(wave2Pts, L.rBorderTube * 0.78, 16, 8, { capEnds: true });
    const wave2 = makeMesh('neon_water_wave_bot', wave2Geo, matNeonAccent, false);
    animGroup.add(wave2);
    wave2Geo.dispose();

    for (const [ai, ax, ay] of [
      [1, fx(-0.56), fy(0.82)],
      [2, fx(-0.46), fy(0.60)],
      [3, fx(-0.24), fy(-0.96)],
      [4, fx(0.28), fy(-0.96)]
    ]) {
      makeStrutBetween(
        `accent_standoff_${ai}`,
        [ax, ay, L.recessBackZ - 0.01 * S],
        [ax, ay, L.borderTubeZ + 0.008 * S],
        L.rStandoff, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0, -0.26 * S],
        [0.095 * S, -0.18 * S],
        [0.12 * S, 0],
        [0.095 * S, 0.18 * S],
        [0, 0.26 * S]
      ],
      0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const fin = makeMesh(`side_deco_fin_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
      fin.position.set(sx * (L.signW * 0.5 - 0.012 * S), L.signCenterY, 0);
      if (sx < 0) fin.rotation.y = Math.PI;
      animGroup.add(fin);
    }
    finGeo.dispose();
  }

  // 6. Optional Structure Knob: Art-Deco Top Marquee Lightbox + Canvas Decal + Bulbs + Crest
  if (hasMarqueeHeader) {
    const mqGeo = makeRecessedPanel(
      L.marqueeW, L.marqueeH, L.marqueeD, 0.036 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' }
    );
    const mqMesh = markNamedPart(makeMesh('marquee_header_housing', mqGeo, matHousing));
    mqMesh.position.set(0, L.marqueeCenterY, 0);
    animGroup.add(mqMesh);
    mqGeo.dispose();

    const matMarqueeDecal = makeCanvasDecal('mat_marquee_title_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.marqueeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.brass;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.strokeStyle = pal.accent;
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(20, 20, w - 40, h - 40);
      ctx2d.fillStyle = '#FFF5FA';
      ctx2d.font = 'bold 46px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FLAMINGO CLUB', w * 0.5, h * 0.52, w - 64);
    }, {
      width: 512,
      height: 128,
      roughness: 0.24,
      metalness: 0.05,
      transparent: false,
      dayEmissive: '#FF7EB3',
      dayEmissiveIntensity: 0.22,
      nightEmissive: '#FF5C9E',
      nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('marquee_title_decal', mqMesh, matMarqueeDecal, [L.marqueeW - 0.088 * S, L.marqueeH - 0.084 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.032 * S,
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const glassGeo = makeRoundedBox(L.marqueeW - 0.078 * S, L.marqueeH - 0.078 * S, 0.008 * S, 0.002 * S, 1, 2.8);
    const glassPane = makeMesh('marquee_glass_cover', glassGeo, matGlass, false);
    glassPane.position.set(0, L.marqueeCenterY, L.marqueeD * 0.5 - 0.012 * S);
    animGroup.add(glassPane);
    glassGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.18 * S, 0],
        [-0.12 * S, 0.055 * S],
        [0, 0.105 * S],
        [0.12 * S, 0.055 * S],
        [0.18 * S, 0]
      ],
      0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const crest = markNamedPart(makeMesh('marquee_deco_crest', crestGeo, matBrass));
    crest.position.set(0, L.marqueeCenterY + L.marqueeH * 0.5 - 0.012 * S, 0);
    animGroup.add(crest);
    crestGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
    const bulbSocketGeo = new THREE.CylinderGeometry(L.rBulb * 0.65, L.rBulb * 0.78, 0.018 * S, 8);
    const bulbCount = 7;
    const bulbSpan = L.marqueeW * 0.76;
    for (let bi = 0; bi < bulbCount; bi++) {
      const bx = -bulbSpan * 0.5 + (bi / (bulbCount - 1)) * bulbSpan;
      const by = L.marqueeCenterY + L.marqueeH * 0.5;
      const bz = L.marqueeD * 0.5 - 0.018 * S;
      const sock = makeMesh(`marquee_bulb_socket_${bi + 1}`, bulbSocketGeo, matBrass);
      sock.position.set(bx, by + 0.004 * S, bz);
      animGroup.add(sock);

      const bulb = makeMesh(`marquee_bulb_${bi + 1}`, bulbGeo, matNeonBeak, false);
      bulb.position.set(bx, by + 0.024 * S, bz);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();
    bulbSocketGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.topCrownY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signCenterY, -L.cabinetD * 0.5], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('vfx_glow_center', animGroup, [0, L.signCenterY, L.tubeZ + 0.04 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_neon_flamingo_sign',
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