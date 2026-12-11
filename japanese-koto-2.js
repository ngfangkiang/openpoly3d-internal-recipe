// Asset: japanese_koto | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Traditional 13-string Japanese paulownia koto with diagonal movable ji bridges, brocade wrap, optional concert trestle stand, and kendai music stand.

export const meta = {
  id: 'japanese_koto',
  name: 'Traditional Japanese Koto',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['music_instrument', 'placeable_floor', 'stage_prop', 'customizable_colorway'],
  sceneTags: ['koto', 'music', 'instrument', 'japanese', 'stage', 'wood', 'strings'],
  region: ['japan'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Top center of the koto soundboard above the strings for visual accents or alignment',
    prop_tray: 'Side rest for koto finger picks (tsume) or small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'imperial_paulownia',
      options: ['imperial_paulownia', 'lacquer_crimson', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.50,
      max: 2.00,
      step: 0.10
    },
    hasMusicStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloorStand: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Imperial Paulownia Koto',
      values: { colorway: 'imperial_paulownia', accentColor: '', bodyLength: 1.80, hasMusicStand: true, hasFloorStand: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tatami Koto',
      values: { colorway: 'imperial_paulownia', accentColor: '', bodyLength: 1.50, hasMusicStand: false, hasFloorStand: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Concert Koto',
      values: { colorway: 'lacquer_crimson', accentColor: '', bodyLength: 2.00, hasMusicStand: true, hasFloorStand: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Moonlight Recital Koto',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', bodyLength: 1.80, hasMusicStand: true, hasFloorStand: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Stage Koto',
      values: { colorway: 'lacquer_crimson', accentColor: '#00E5FF', bodyLength: 1.70, hasMusicStand: false, hasFloorStand: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'japanese_taiko_drum',
    'wooden_shamisen_stand',
    'tatami_floor_cushion',
    'stage_paper_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['imperial_paulownia', 'lacquer_crimson', 'obsidian_gold'], 'imperial_paulownia');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 1.50, 2.00, 1.80);
  const hasMusicStand = options.hasMusicStand !== undefined ? Boolean(options.hasMusicStand) : true;
  const hasFloorStand = options.hasFloorStand !== undefined ? Boolean(options.hasFloorStand) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasMusicStand, hasFloorStand, nightMode, scale: S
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
    imperial_paulownia: {
      wood: '#C89B67',
      lacquer: '#3C2418',
      brocade: '#B32E3A',
      ivory: '#F5EFE2',
      brass: '#D8A94B',
      string: '#EFE6CE',
      glow: '#FF9E2C'
    },
    lacquer_crimson: {
      wood: '#A87446',
      lacquer: '#7C1F28',
      brocade: '#274C6B',
      ivory: '#FAF4E8',
      brass: '#E2B654',
      string: '#F2EAD4',
      glow: '#FFAA3B'
    },
    obsidian_gold: {
      wood: '#6B4E37',
      lacquer: '#23262E',
      brocade: '#4A2B5F',
      ivory: '#EDE7DC',
      brass: '#E0B44C',
      string: '#E8DEC6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.imperial_paulownia;
  const glowHex = resolveHex(accentColor, pal.glow);

  const bodyL = bodyLength * S;
  const bodyW = 0.275 * S;
  const bodyH = 0.086 * S;
  const bodyBotY = (hasFloorStand ? 0.42 : 0.145) * S;
  const deckBaseY = bodyBotY + bodyH * 0.56;
  const deckArchH = bodyH * 0.44;
  const standSpanX = bodyL * 0.33;
  const xHeadNut = bodyL * 0.385;
  const xTailNut = -bodyL * 0.42;
  const stringSpanZ = bodyW * 0.74;
  const trayY = hasFloorStand ? bodyBotY - 0.11 * S : 0.014 * S;

  const L = strictLayout({
    S,
    bodyL,
    bodyW,
    bodyH,
    bodyBotY,
    deckBaseY,
    deckArchH,
    deckCenterY: deckBaseY + deckArchH,
    standSpanX,
    xHeadNut,
    xTailNut,
    stringSpanZ,
    trayY,
    hasMusicStand,
    hasFloorStand,
    smoothness: clamp(roleProfile.smoothness, 2.2, 2.6, 2.45)
  });

  const matWood = makeMat('mat_koto_paulownia', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matLacquer = makeMat('mat_koto_lacquer', 'primary_surface', {
    color: pal.lacquer, roughness: 0.34, metalness: 0.06, clearcoat: 0.45, clearcoatRoughness: 0.24
  });
  const matCloth = makeMat('mat_koto_brocade', 'cloth_accent', {
    color: pal.brocade, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matIvory = makeMat('mat_koto_ivory', 'secondary_trim', {
    color: pal.ivory, roughness: 0.42, metalness: 0.03
  });
  const matBrass = makeMat('mat_koto_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matString = makeMat('mat_koto_string', 'secondary_trim', {
    color: pal.string, roughness: 0.56, metalness: 0.05
  });
  const matGlow = makeMat('mat_koto_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.imperial_paulownia;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_koto_paulownia) matByName.mat_koto_paulownia.color.set(p.wood);
    if (matByName.mat_koto_lacquer) matByName.mat_koto_lacquer.color.set(p.lacquer);
    if (matByName.mat_koto_brocade) matByName.mat_koto_brocade.color.set(p.brocade);
    if (matByName.mat_koto_ivory) matByName.mat_koto_ivory.color.set(p.ivory);
    if (matByName.mat_koto_brass) matByName.mat_koto_brass.color.set(p.brass);
    if (matByName.mat_koto_string) matByName.mat_koto_string.color.set(p.string);
    if (matByName.mat_koto_glow) {
      matByName.mat_koto_glow.color.set(gHex);
      setDayEmissive(matByName.mat_koto_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_koto_glow, gHex, 1.45);
    }
  });

  // Helper evaluating exact arched soundboard top Y for bridge & nut seating
  const evalDeckTopY = (x, z) => {
    const xNorm = clamp(x / (L.bodyL * 0.5), -1, 1, 0);
    const zNorm = clamp(z / (L.bodyW * 0.5), -1, 1, 0);
    const longCamber = 0.012 * S * (1 - xNorm * xNorm);
    const transArch = L.deckArchH * Math.max(0, 1 - zNorm * zNorm * 0.82);
    return L.deckBaseY + longCamber + transArch;
  };

  // --- 1. Primary Soundboard Body (Lofted Arched Paulownia Shell) ---
  const archProfile = [
    [-0.38, -0.47],
    [-0.38,  0.47],
    [-0.10,  0.50],
    [ 0.20,  0.48],
    [ 0.44,  0.34],
    [ 0.58,  0.16],
    [ 0.62,  0.00],
    [ 0.58, -0.16],
    [ 0.44, -0.34],
    [ 0.20, -0.48],
    [-0.10, -0.50]
  ];
  const bodyCenterY = L.bodyBotY + L.bodyH * 0.38;
  const bodyPath = [
    [-L.bodyL * 0.50, bodyCenterY - 0.012 * S, 0],
    [-L.bodyL * 0.42, bodyCenterY + 0.002 * S, 0],
    [ 0,              bodyCenterY + 0.012 * S, 0],
    [ L.bodyL * 0.40, bodyCenterY + 0.003 * S, 0],
    [ L.bodyL * 0.50, bodyCenterY - 0.016 * S, 0]
  ];
  const bodyStations = [
    { t: 0.00, profile: archProfile, scaleX: L.bodyH * 0.86, scaleY: L.bodyW * 0.90 },
    { t: 0.10, profile: archProfile, scaleX: L.bodyH * 0.98, scaleY: L.bodyW * 0.96 },
    { t: 0.50, profile: archProfile, scaleX: L.bodyH * 1.02, scaleY: L.bodyW * 1.00 },
    { t: 0.88, profile: archProfile, scaleX: L.bodyH * 1.00, scaleY: L.bodyW * 1.02 },
    { t: 1.00, profile: archProfile, scaleX: L.bodyH * 0.88, scaleY: L.bodyW * 0.96 }
  ];
  const bodyGeo = makeLoftSurface(bodyPath, bodyStations, {
    tubularSeg: 18, radialSeg: 16, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: false
  });
  const bodyMesh = markNamedPart(makeMesh('koto_soundboard_body', bodyGeo, matWood));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Underside uraita backplate & twin oval sound vents for bottom/back-3/4 richness
  const backplateGeo = makeRoundedBox(L.bodyL * 0.84, 0.016 * S, L.bodyW * 0.78, 0.006 * S, 1, L.smoothness);
  const backplate = makeMesh('koto_underside_backplate', backplateGeo, matLacquer);
  backplate.position.set(0, L.bodyBotY + 0.004 * S, 0);
  animGroup.add(backplate);
  backplateGeo.dispose();

  // Side lacquer binding rails (iso) along front (+Z) and back (-Z)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyL * 0.88, 0.022 * S, 0.016 * S, 0.006 * S, 1, L.smoothness));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`koto_side_rail_${sz > 0 ? 'f' : 'b'}`, railGeo, matLacquer);
    rail.position.set(0, L.bodyBotY + L.bodyH * 0.24, sz * (L.bodyW * 0.495));
    animGroup.add(rail);
  }
  railGeo.dispose();

  // --- 2. End Caps (Ryuto Head & Ryubi Tail), Brocade Wrap & Brass Hardware ---
  const headCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.bodyH * 0.94, L.bodyW * 1.04, 0.014 * S, 2, L.smoothness));
  const headCap = markNamedPart(makeMesh('koto_head_cap_ryuto', headCapGeo, matLacquer));
  headCap.position.set(L.bodyL * 0.475, L.bodyBotY + L.bodyH * 0.42, 0);
  headCap.rotation.z = -0.10;
  animGroup.add(headCap);
  headCapGeo.dispose();

  const tailCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.bodyH * 0.88, L.bodyW * 0.98, 0.014 * S, 2, L.smoothness));
  const tailCap = markNamedPart(makeMesh('koto_tail_cap_ryubi', tailCapGeo, matLacquer));
  tailCap.position.set(-L.bodyL * 0.478, L.bodyBotY + L.bodyH * 0.40, 0);
  tailCap.rotation.z = 0.09;
  animGroup.add(tailCap);
  tailCapGeo.dispose();

  // Brocade silk cloth wrap (kuchimae) at the dragon-head end (+X)
  const brocadeW = 0.135 * S;
  const brocadeGeo = makeRoundedBox(brocadeW, L.bodyH * 0.98, L.bodyW * 1.03, 0.014 * S, 2, 2.3);
  const brocadeMesh = markNamedPart(makeMesh('koto_brocade_wrap', brocadeGeo, matCloth));
  brocadeMesh.position.set(L.xHeadNut + 0.072 * S, L.bodyBotY + L.bodyH * 0.48, 0);
  animGroup.add(brocadeMesh);
  brocadeGeo.dispose();

  // Decorative 256px gold-on-silk crest decal mounted on top of the brocade wrap
  const matBrocadeDecal = makeCanvasDecal('mat_koto_brocade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.brocade;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B654';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = 'rgba(242, 206, 114, 0.82)';
    ctx2d.lineWidth = 3;
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 3; col++) {
        const cx = 42 + col * 86 + (row % 2) * 43;
        const cy = 36 + row * 62;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 24, Math.PI, 0);
        ctx2d.stroke();
      }
    }
    ctx2d.fillStyle = '#F2CA66';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 22, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.brocade;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.28 });
  mountSurfaceDecal('koto_brocade_crest_decal', brocadeMesh, matBrocadeDecal, [brocadeW * 0.82, L.bodyW * 0.82], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Brass end trim collars & chunky domed corner rivets
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bodyH * 1.02, L.bodyW * 1.06, 0.006 * S, 1, 2.8));
  for (const [tag, cx] of [['head', L.xHeadNut + 0.004 * S], ['tail', L.xTailNut - 0.016 * S]]) {
    const collar = makeMesh(`koto_brass_collar_${tag}`, collarGeo, matBrass);
    collar.position.set(cx, L.bodyBotY + L.bodyH * 0.48, 0);
    animGroup.add(collar);
  }
  collarGeo.dispose();

  const rRivet = 0.0085 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const riv = makeMesh(`koto_corner_rivet_${sx > 0 ? 'h' : 't'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.bodyL * 0.44), L.bodyBotY + L.bodyH * 0.46, sz * (L.bodyW * 0.515));
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // Twin silk cord tassels (o-fusa) hanging from the tail (-X) end
  const tasselBellGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0.004 * S], [0.013 * S, 0.048 * S], [0.006 * S, 0.068 * S], [0, 0.072 * S]
  ], 10);
  const tasselTopY = L.bodyBotY + 0.018 * S;
  const tasselDrop = hasFloorStand ? 0.14 * S : 0.055 * S;
  for (const sz of [-1, 1]) {
    const tz = sz * 0.048 * S;
    const cordPts = [
      [-L.bodyL * 0.455, tasselTopY, tz],
      [-L.bodyL * 0.485, tasselTopY - tasselDrop * 0.45, tz * 1.15],
      [-L.bodyL * 0.475, tasselTopY - tasselDrop, tz * 1.1]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.0045 * S, 8, 6);
    const cord = makeMesh(`koto_tassel_cord_${sz > 0 ? 'f' : 'b'}`, cordGeo, matCloth);
    const bell = makeMesh(`koto_tassel_bell_${sz > 0 ? 'f' : 'b'}`, tasselBellGeo, matCloth);
    bell.position.set(-L.bodyL * 0.475, Math.max(0.012 * S, tasselTopY - tasselDrop - 0.068 * S), tz * 1.1);
    animGroup.add(cord, bell);
    cordGeo.dispose();
  }
  tasselBellGeo.dispose();

  // --- 3. Dragon-Head Nut (Ryukaku) & Tail Nut (Unkaku) ---
  const nutH = 0.024 * S;
  const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, nutH, L.stringSpanZ + 0.036 * S, 0.005 * S, 1, 2.8));
  const headNutTopY = evalDeckTopY(L.xHeadNut, 0) + nutH * 0.55;
  const tailNutTopY = evalDeckTopY(L.xTailNut, 0) + nutH * 0.55;

  const headNut = markNamedPart(makeMesh('koto_head_nut_ryukaku', nutGeo, matIvory));
  headNut.position.set(L.xHeadNut, headNutTopY - nutH * 0.5, 0);
  const tailNut = markNamedPart(makeMesh('koto_tail_nut_unkaku', nutGeo, matIvory));
  tailNut.position.set(L.xTailNut, tailNutTopY - nutH * 0.5, 0);
  animGroup.add(headNut, tailNut);
  nutGeo.dispose();

  // --- 4. 13 Movable Ivory Bridges (Ji) & 13 Tensioned Silk Strings ---
  const bridgeH = 0.052 * S;
  const bridgeHalfW = 0.022 * S;
  const bridgeThick = 0.010 * S;
  const bridgePts = [
    [-bridgeHalfW, 0],
    [-bridgeHalfW * 0.48, 0],
    [-bridgeHalfW * 0.22, bridgeH * 0.34],
    [ bridgeHalfW * 0.22, bridgeH * 0.34],
    [ bridgeHalfW * 0.48, 0],
    [ bridgeHalfW, 0],
    [ bridgeHalfW * 0.56, bridgeH * 0.78],
    [ bridgeHalfW * 0.24, bridgeH],
    [-bridgeHalfW * 0.24, bridgeH],
    [-bridgeHalfW * 0.56, bridgeH * 0.78]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, bridgeThick, 0.0022 * S, {
    axis: 'x', cornerRadius: 0.002 * S, bevelSegments: 1
  }));
  const rString = 0.0022 * S;

  for (let i = 0; i < 13; i++) {
    const u = i / 12; // 0 (back/-Z low bass string) -> 1 (front/+Z high treble string)
    const sz = (-0.5 + u) * L.stringSpanZ;
    // Authentic Hirajoshi diagonal curve for the 13 ji bridges
    const bx = (-0.31 + u * 0.54 + Math.sin(u * Math.PI) * 0.045) * L.bodyL;
    const deckY = evalDeckTopY(bx, sz);
    const bridgeBaseY = deckY - 0.004 * S;
    const bridgeTopY = bridgeBaseY + bridgeH;

    const bridge = makeMesh(`koto_bridge_ji_${i + 1}`, bridgeGeo, matIvory);
    bridge.position.set(bx, bridgeBaseY, sz);
    animGroup.add(bridge);

    // 3-point tensioned string rising over the bridge saddle
    const sPts = [
      [L.xTailNut, tailNutTopY + rString, sz],
      [bx, bridgeTopY + rString, sz],
      [L.xHeadNut, headNutTopY + rString, sz]
    ];
    const strGeo = makeTaperedTube(sPts, rString, 6, 5);
    const strMesh = makeMesh(`koto_string_${i + 1}`, strGeo, matString, false);
    animGroup.add(strMesh);
    strGeo.dispose();
  }
  bridgeGeo.dispose();

  // --- 5. Support Structure: Elevated Concert Stand vs Tatami Nekoashi Feet ---
  if (L.hasFloorStand) {
    const cradleY = L.bodyBotY - 0.012 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, L.bodyW * 1.12, 0.010 * S, 2, L.smoothness));
    const padGeo = makeRoundedBox(0.072 * S, 0.016 * S, L.bodyW * 0.96, 0.005 * S, 1, 2.3);
    const footSkiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.032 * S, L.bodyW * 1.38, 0.010 * S, 2, L.smoothness));

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'r' : 'l';
      const sx = sgn * L.standSpanX;

      const cradle = markNamedPart(makeMesh(`koto_stand_cradle_${tag}`, cradleGeo, matLacquer));
      cradle.position.set(sx, cradleY, 0);
      const pad = makeMesh(`koto_stand_pad_${tag}`, padGeo, matCloth);
      pad.position.set(sx, cradleY + 0.022 * S, 0);
      const ski = markNamedPart(makeMesh(`koto_stand_foot_${tag}`, footSkiGeo, matLacquer));
      ski.position.set(sx, 0.016 * S, 0);
      animGroup.add(cradle, pad, ski);

      // Splayed front & rear trestle legs embedding cleanly into foot ski and top cradle
      for (const sz of [-1, 1]) {
        const lTag = `${tag}_${sz > 0 ? 'f' : 'b'}`;
        makeStrutBetween(
          `koto_stand_leg_${lTag}`,
          [sx, 0.022 * S, sz * L.bodyW * 0.56],
          [sx, cradleY, sz * L.bodyW * 0.34],
          [0.022 * S, 0.018 * S],
          matLacquer,
          { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
        );
      }
      // Mid cross-brace per trestle
      makeStrutBetween(
        `koto_stand_brace_${tag}`,
        [sx, cradleY * 0.45, -L.bodyW * 0.46],
        [sx, cradleY * 0.45,  L.bodyW * 0.46],
        0.015 * S,
        matLacquer,
        { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
      );
    }
    cradleGeo.dispose(); padGeo.dispose(); footSkiGeo.dispose();

    // Central horizontal stretcher connecting left & right trestles + brass center medallion
    const stretcherY = cradleY * 0.45;
    makeStrutBetween(
      'koto_stand_stretcher',
      [-L.standSpanX, stretcherY, 0],
      [ L.standSpanX, stretcherY, 0],
      0.018 * S,
      matLacquer,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
    const centerRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.048 * S, 0.048 * S, 0.008 * S, 1, 2.8));
    const centerRing = makeMesh('koto_stand_brass_joint', centerRingGeo, matBrass);
    centerRing.position.set(0, stretcherY, 0);
    animGroup.add(centerRing);
    centerRingGeo.dispose();

    // Side accessory tray mounted onto the right trestle for koto picks
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.018 * S, 0.12 * S, 0.006 * S, 1, L.smoothness));
    const trayMesh = markNamedPart(makeMesh('koto_pick_tray_shelf', trayGeo, matLacquer));
    trayMesh.position.set(L.standSpanX + 0.06 * S, L.trayY, L.bodyW * 0.56);
    animGroup.add(trayMesh);
    trayGeo.dispose();
  } else {
    // Traditional low Tatami Nekoashi (cat-foot blocks) resting flat on y = 0
    const footBlockH = L.bodyBotY + 0.008 * S;
    const nekoPts = [
      [-0.042 * S, 0],
      [ 0.042 * S, 0],
      [ 0.036 * S, footBlockH * 0.62],
      [ 0.026 * S, footBlockH],
      [-0.026 * S, footBlockH],
      [-0.036 * S, footBlockH * 0.62]
    ];
    const nekoGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nekoPts, L.bodyW * 0.96, 0.008 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    for (const [tag, fx] of [['tail', -L.standSpanX * 1.05], ['head', L.standSpanX * 1.05]]) {
      const foot = markNamedPart(makeMesh(`koto_nekoashi_${tag}`, nekoGeo, matLacquer));
      foot.position.set(fx, 0, 0);
      animGroup.add(foot);
    }
    nekoGeo.dispose();
  }

  // Lacquer Pick Box (Tsume-bako) + 3 Ivory Finger Picks (Tsume)
  const boxX = L.standSpanX + 0.06 * S;
  const boxZ = L.hasFloorStand ? L.bodyW * 0.56 : L.bodyW * 0.72;
  const boxBaseY = L.hasFloorStand ? L.trayY + 0.009 * S : 0;
  const pickBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.026 * S, 0.068 * S, 0.006 * S, 1, L.smoothness));
  const pickBox = markNamedPart(makeMesh('koto_tsume_box', pickBoxGeo, matLacquer));
  pickBox.position.set(boxX, boxBaseY + 0.013 * S, boxZ);
  pickBox.rotation.y = -0.18;
  animGroup.add(pickBox);
  pickBoxGeo.dispose();

  const tsumeGeo = makeRoundedBox(0.016 * S, 0.008 * S, 0.026 * S, 0.003 * S, 1, 2.4);
  for (let pIdx = 0; pIdx < 3; pIdx++) {
    const pickMesh = makeMesh(`koto_tsume_pick_${pIdx + 1}`, tsumeGeo, matIvory);
    pickMesh.position.set(boxX + (pIdx - 1) * 0.024 * S, boxBaseY + 0.028 * S, boxZ);
    pickMesh.rotation.y = -0.18 + (pIdx - 1) * 0.08;
    animGroup.add(pickMesh);
  }
  tsumeGeo.dispose();

  // --- 6. Optional Traditional Music Stand (Kendai) + Sheet Music + Recital Lamp ---
  if (L.hasMusicStand) {
    const msX = 0.06 * S;
    const msZ = -(L.bodyW * 0.5 + 0.30 * S);
    const postH = (L.hasFloorStand ? 0.86 : 0.58) * S;

    const rBase = 0.145 * S;
    const baseStandGeo = makeLatheProfile([
      [0, 0], [rBase, 0], [rBase * 0.94, 0.024 * S], [0.055 * S, 0.048 * S], [0.028 * S, 0.072 * S], [0, 0.072 * S]
    ], 14);
    const msBase = markNamedPart(makeMesh('kendai_base', baseStandGeo, matLacquer));
    msBase.position.set(msX, 0, msZ);
    animGroup.add(msBase);
    baseStandGeo.dispose();

    const rPost = 0.017 * S;
    const postGeo = makeLatheProfile([
      [0, 0.060 * S], [rPost * 1.15, 0.060 * S], [rPost, postH * 0.55], [rPost * 0.88, postH], [0, postH]
    ], 10);
    const msPost = markNamedPart(makeMesh('kendai_post', postGeo, matLacquer));
    msPost.position.set(msX, 0, msZ);
    animGroup.add(msPost);
    postGeo.dispose();

    const rCollar = 0.026 * S;
    const collarStandGeo = makeLatheProfile([
      [0, 0], [rCollar, 0], [rCollar * 1.05, 0.022 * S], [rCollar * 0.88, 0.044 * S], [0, 0.044 * S]
    ], 10);
    const msCollar = makeMesh('kendai_brass_collar', collarStandGeo, matBrass);
    msCollar.position.set(msX, postH * 0.52, msZ);
    animGroup.add(msCollar);
    collarStandGeo.dispose();

    // Tilted wooden reading desk facing +Z toward the koto player
    const deskW = 0.42 * S;
    const deskH = 0.28 * S;
    const deskTilt = -0.34;
    const deskY = postH + 0.06 * S;
    const deskGeo = bakeConvexEdgeHighlight(makeRoundedBox(deskW, deskH, 0.022 * S, 0.008 * S, 2, L.smoothness));
    const msDesk = markNamedPart(makeMesh('kendai_reading_desk', deskGeo, matLacquer));
    msDesk.position.set(msX, deskY, msZ + 0.02 * S);
    msDesk.rotation.x = deskTilt;
    animGroup.add(msDesk);
    deskGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(deskW + 0.012 * S, 0.024 * S, 0.044 * S, 0.006 * S, 1, L.smoothness));
    const msLip = makeMesh('kendai_desk_lip', lipGeo, matBrass);
    msLip.position.set(msX, deskY - Math.cos(deskTilt) * (deskH * 0.46), msZ + 0.02 * S - Math.sin(deskTilt) * (deskH * 0.46) + 0.022 * S);
    msLip.rotation.x = deskTilt;
    animGroup.add(msLip);
    lipGeo.dispose();

    // Open vertical koto-fu sheet music decal on the reading desk
    const matScoreDecal = makeCanvasDecal('mat_koto_score_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A2A1E';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 10);
      ctx2d.lineTo(w * 0.5, h - 10);
      ctx2d.stroke();
      ctx2d.strokeStyle = 'rgba(80, 62, 46, 0.35)';
      ctx2d.lineWidth = 2;
      for (let col = 1; col < 10; col++) {
        if (col === 5) continue;
        const cx = (col / 10) * w;
        ctx2d.beginPath();
        ctx2d.moveTo(cx, 24);
        ctx2d.lineTo(cx, h - 24);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2B221C';
      ctx2d.font = 'bold 18px serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SAKURA  KOTO-FU', w * 0.5, 34, w - 36);
      ctx2d.fillStyle = '#B32E3A';
      for (let i = 0; i < 12; i++) {
        const nx = 34 + (i % 6) * 38 + (i >= 6 ? 12 : 0);
        const ny = 64 + ((i * 37) % 140);
        ctx2d.beginPath();
        ctx2d.arc(nx, ny, 4.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('kendai_sheet_music', msDesk, matScoreDecal, [deskW * 0.84, deskH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Localized stage recital clip lamp at top of the music stand (nightMode focal glow)
    const lampY = deskY + Math.cos(deskTilt) * (deskH * 0.52) + 0.025 * S;
    const lampZ = msZ + 0.02 * S + Math.sin(deskTilt) * (deskH * 0.52) + 0.03 * S;
    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.026 * S, 0.042 * S, 0.008 * S, 1, 2.6));
    const lampHood = markNamedPart(makeMesh('kendai_lamp_hood', lampHoodGeo, matBrass));
    lampHood.position.set(msX, lampY, lampZ);
    animGroup.add(lampHood);
    lampHoodGeo.dispose();

    const lampLensGeo = makeRoundedBox(0.115 * S, 0.012 * S, 0.026 * S, 0.004 * S, 1, 2.4);
    const lampLens = makeMesh('kendai_lamp_lens', lampLensGeo, matGlow, false);
    lampLens.position.set(msX, lampY - 0.012 * S, lampZ + 0.004 * S);
    animGroup.add(lampLens);
    lampLensGeo.dispose();
  } else {
    // Subtle lacquer crest glow accent on dragon head when music stand is omitted so nightMode still shines
    const crestJewelGeo = makeRoundedBox(0.026 * S, 0.012 * S, 0.048 * S, 0.004 * S, 1, 2.4);
    const crestJewel = makeMesh('koto_head_crest_glow', crestJewelGeo, matGlow, false);
    crestJewel.position.set(L.bodyL * 0.475, L.bodyBotY + L.bodyH * 0.86, 0);
    animGroup.add(crestJewel);
    crestJewelGeo.dispose();
  }

  // --- 7. Sockets & Analytical Colliders ---
  addSocket('tabletop_center', animGroup, [0, L.deckCenterY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('prop_tray', animGroup, [boxX, boxBaseY + 0.026 * S, boxZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_koto_main',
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