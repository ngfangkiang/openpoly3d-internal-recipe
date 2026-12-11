// Asset: japanese_kitsune_statue | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Stylized Japanese stone Kitsune shrine guardian statue on a mossy granite plinth with sacred bib, shimenawa, optional tōrō lantern, and optional timber hokora canopy.
export const meta = {
  id: 'japanese_kitsune_statue',
  name: 'Japanese Kitsune Shrine Statue',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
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
  affordances: ['landmark_prop', 'shrine_altar', 'night_lantern', 'customizable_colorway'],
  sceneTags: ['feudal_japan', 'japanese', 'statue', 'kitsune', 'shrine', 'stone', 'lantern', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stone plinth step for placing incense, sake cups, or small shrine offerings',
    roof_mount: 'Top crown or canopy ridge anchor for seasonal blossoms, birds, or status VFX',
    top_stack: 'Pedestal altar ledge anchor for small offerings or glowing spirit orbs'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'mossy_jade', 'imperial_basalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.54,
      max: 1.08,
      step: 0.06
    },
    hasShrineLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTimberCanopy: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Weathered Granite Kitsune',
      values: { colorway: 'weathered_granite', accentColor: '', pedestalHeight: 0.78, hasShrineLantern: true, hasTimberCanopy: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Guardian',
      values: { colorway: 'weathered_granite', accentColor: '', pedestalHeight: 0.54, hasShrineLantern: false, hasTimberCanopy: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Imperial Shrine',
      values: { colorway: 'imperial_basalt', accentColor: '', pedestalHeight: 1.08, hasShrineLantern: true, hasTimberCanopy: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Lantern-Lit Jade Shrine',
      values: { colorway: 'mossy_jade', accentColor: '#FF9E2C', pedestalHeight: 0.84, hasShrineLantern: true, hasTimberCanopy: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Covered Forest Hokora',
      values: { colorway: 'mossy_jade', accentColor: '#00E5FF', pedestalHeight: 0.72, hasShrineLantern: false, hasTimberCanopy: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'feudal_torii_gate',
    'japanese_stone_lantern',
    'shrine_ema_plaque_stand',
    'sacred_sakura_tree'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    inferWorldTerrainRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
    makeCreatureHeadLoft, makeFlaredRoof, evalFlaredRoofY, makeStrutBetween,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'mossy_jade', 'imperial_basalt'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.54, 1.08, 0.78);
  const hasShrineLantern = options.hasShrineLantern !== undefined ? Boolean(options.hasShrineLantern) : true;
  const hasTimberCanopy = options.hasTimberCanopy !== undefined ? Boolean(options.hasTimberCanopy) : false;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, hasShrineLantern, hasTimberCanopy, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_granite: {
      stone: '#8C929A', stoneDark: '#626872', moss: '#4F8A47', cloth: '#C93B4B',
      rope: '#C9A86A', timber: '#7E5130', roof: '#38414C', brass: '#D4A24C', glow: '#FF9E2C'
    },
    mossy_jade: {
      stone: '#7C8E85', stoneDark: '#53635C', moss: '#428043', cloth: '#B83240',
      rope: '#C4A66E', timber: '#6B4428', roof: '#2E4542', brass: '#CFA052', glow: '#FFBE42'
    },
    imperial_basalt: {
      stone: '#5E636E', stoneDark: '#3E434D', moss: '#4A7A42', cloth: '#D12E3C',
      rope: '#D4B472', timber: '#5C3120', roof: '#292D36', brass: '#E3B44E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = 0.16 * S;
  const pedBaseH = 0.14 * S;
  const pedCapH = 0.13 * S;
  const pedShaftH = Math.max(0.24 * S, pedestalHeight * S - pedBaseH - pedCapH);
  const pedBaseY = plinthH - 0.014 * S;
  const pedShaftY = pedBaseY + pedBaseH - 0.012 * S;
  const pedCapY = pedShaftY + pedShaftH - 0.012 * S;
  const pedTopY = pedCapY + pedCapH;
  const statueH = 1.02 * S;
  const canopyPostTopY = pedTopY + statueH + 0.18 * S;

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.4,
    plinthW: 1.78 * S, plinthH, plinthD: 1.68 * S,
    pedBaseW: 0.72 * S, pedBaseH, pedBaseD: 0.72 * S,
    pedShaftW: 0.50 * S, pedShaftH, pedShaftD: 0.50 * S,
    pedCapW: 0.68 * S, pedCapH, pedCapD: 0.68 * S,
    pedBaseY, pedShaftY, pedCapY, pedTopY,
    statueH,
    rTorso: 0.18 * S,
    rHead: 0.14 * S,
    rOrb: 0.056 * S,
    rPost: 0.052 * S,
    canopySpanX: 1.36 * S,
    canopySpanZ: 1.28 * S,
    canopyPostTopY,
    roofW: 2.08 * S,
    roofD: 1.94 * S,
    roofPitchH: 0.62 * S,
    roofThick: 0.095 * S,
    roofSag: 0.12 * S,
    hasShrineLantern: hasShrineLantern ? 1 : 0,
    hasTimberCanopy: hasTimberCanopy ? 1 : 0
  });

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_statue_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matMoss = makeMat('mat_statue_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.55
  });
  const matCloth = makeMat('mat_statue_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_statue_rope', 'secondary_trim', {
    color: pal.rope, roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
  });
  const matPaper = makeMat('mat_statue_paper', 'secondary_trim', {
    color: '#F6F1E4', roughness: 0.74, metalness: 0.01
  });
  const matTimber = makeMat('mat_statue_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matRoof = makeMat('mat_statue_roof', 'primary_surface', {
    color: pal.roof, roughness: 0.56, metalness: 0.08, microKind: 'roof_tiles'
  });
  const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlow = makeMat('mat_statue_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_stone_dark) matByName.mat_statue_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_statue_moss) matByName.mat_statue_moss.color.set(p.moss);
    if (matByName.mat_statue_cloth) matByName.mat_statue_cloth.color.set(p.cloth);
    if (matByName.mat_statue_rope) matByName.mat_statue_rope.color.set(p.rope);
    if (matByName.mat_statue_timber) matByName.mat_statue_timber.color.set(p.timber);
    if (matByName.mat_statue_roof) matByName.mat_statue_roof.color.set(p.roof);
    if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
    if (matByName.mat_statue_glow) {
      matByName.mat_statue_glow.color.set(gHex);
      setDayEmissive(matByName.mat_statue_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_statue_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Shrine Plinth & Tiered Granite Pedestal
  const plinthMesh = markNamedPart(makeMesh(
    'shrine_plinth',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.055 * S, 2, L.smooth, 0.96)),
    matStoneDark
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const stepSlab = makeMesh(
    'shrine_front_step',
    bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.08 * S, 0.24 * S, 0.024 * S, 2, 2.4)),
    matStone
  );
  stepSlab.position.set(0, 0.04 * S, L.plinthD * 0.5 + 0.06 * S);
  animGroup.add(stepSlab);

  const pedBase = markNamedPart(makeMesh(
    'pedestal_base_tier',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedBaseW, L.pedBaseH, L.pedBaseD, 0.032 * S, 2, 2.4, 0.92)),
    matStoneDark
  ));
  pedBase.position.set(0, L.pedBaseY + L.pedBaseH * 0.5, 0);
  animGroup.add(pedBase);

  const pedShaft = markNamedPart(makeMesh(
    'pedestal_shaft',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedShaftW, L.pedShaftH, L.pedShaftD, 0.026 * S, 2, 2.45, 0.95)),
    matStone
  ));
  pedShaft.position.set(0, L.pedShaftY + L.pedShaftH * 0.5, 0);
  animGroup.add(pedShaft);

  const pedCap = markNamedPart(makeMesh(
    'pedestal_lotus_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.pedCapW, L.pedCapH, L.pedCapD, 0.032 * S, 2, 2.35, 1.06)),
    matStoneDark
  ));
  pedCap.position.set(0, L.pedCapY + L.pedCapH * 0.5, 0);
  animGroup.add(pedCap);

  // Sacred East Asian Wadang Medallion Decal on Front Pedestal Face
  const wadangDecalMat = makeCanvasDecal('mat_pedestal_wadang_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.stoneDark,
      primaryColor: '#E3B44E',
      accentColor: pal.cloth
    });
  }, { width: 512, height: 512, roughness: 0.42, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('pedestal_front_medallion', pedShaft, wadangDecalMat, [0.24 * S, 0.24 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Shimenawa Sacred Rope & Hanging Shide Streamers around Pedestal Cap Neck
  const shimeY = L.pedCapY - 0.015 * S;
  const ropePts = [];
  const ropeSegs = 20;
  for (let i = 0; i < ropeSegs; i++) {
    const a = (i / ropeSegs) * Math.PI * 2;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const sq = 1 / Math.pow(Math.pow(Math.abs(c), 4) + Math.pow(Math.abs(s), 4), 0.25);
    const rLoop = L.pedShaftW * 0.505 * sq;
    ropePts.push([c * rLoop, shimeY - 0.012 * S * Math.cos(a * 4), s * rLoop]);
  }
  const shimenawaGeo = makeTaperedTube(ropePts, 0.024 * S, 32, 8, { closed: true, profile: 'round' });
  const shimenawaMesh = markNamedPart(makeMesh('pedestal_shimenawa_rope', shimenawaGeo, matRope));
  animGroup.add(shimenawaMesh);
  shimenawaGeo.dispose();

  const shideGeo = makeBeveledExtrude(
    [
      [-0.016 * S, 0], [0.016 * S, 0], [0.026 * S, -0.048 * S],
      [0.006 * S, -0.056 * S], [0.028 * S, -0.105 * S], [0.004 * S, -0.114 * S],
      [0.020 * S, -0.155 * S], [-0.012 * S, -0.155 * S], [-0.004 * S, -0.114 * S],
      [-0.026 * S, -0.105 * S], [-0.008 * S, -0.056 * S], [-0.024 * S, -0.048 * S]
    ],
    0.007 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 }
  );
  for (const [si, sx, sz, ry] of [
    [1, -0.15 * S, L.pedShaftD * 0.515, 0],
    [2, 0.15 * S, L.pedShaftD * 0.515, 0],
    [3, 0, -L.pedShaftD * 0.515, Math.PI]
  ]) {
    const shide = makeMesh(`shimenawa_shide_${si}`, shideGeo, matPaper);
    shide.position.set(sx, shimeY - 0.010 * S, sz);
    shide.rotation.set(0.08, ry, (si - 1.5) * 0.05);
    animGroup.add(shide);
  }
  shideGeo.dispose();

  // 2. Sculpted Stone Kitsune Shrine Guardian Statue
  const statueGroup = makeGroup('kitsune_statue_group');
  const sY = L.pedTopY - 0.014 * S;
  animGroup.add(statueGroup);

  const lotusCushionGeo = makeLatheProfile([
    [0, 0], [0.27 * S, 0], [0.29 * S, 0.032 * S], [0.25 * S, 0.068 * S], [0.21 * S, 0.075 * S], [0, 0.075 * S]
  ], 18, [1.0, 1.0, 1.06], 38);
  const lotusCushion = markNamedPart(makeMesh('statue_lotus_cushion', lotusCushionGeo, matStone));
  lotusCushion.position.set(0, sY, 0);
  statueGroup.add(lotusCushion);
  lotusCushionGeo.dispose();

  const bodyBaseY = sY + 0.060 * S;
  const bodyH = 0.52 * S;
  const torsoGeo = makeLatheProfile([
    [0, 0],
    [0.21 * S, 0],
    [0.23 * S, 0.10 * S],
    [0.19 * S, 0.25 * S],
    [0.165 * S, 0.40 * S],
    [0.125 * S, 0.50 * S],
    [0, bodyH]
  ], 20, [0.96, 1.0, 1.12], 45);
  const torsoMesh = markNamedPart(makeMesh('kitsune_stone_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, bodyBaseY, -0.02 * S);
  statueGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Rounded Seated Haunches (Left & Right)
  const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 12, hSeg: 9, amp: 0.04, scaleX: 0.92, scaleY: 1.08, scaleZ: 1.18, seed: 11 });
  for (const sgn of [-1, 1]) {
    const haunch = makeMesh(`kitsune_haunch_${sgn > 0 ? 'l' : 'r'}`, haunchGeo, matStone);
    haunch.position.set(sgn * 0.145 * S, bodyBaseY + 0.135 * S, -0.045 * S);
    haunch.rotation.set(0.14, sgn * 0.18, sgn * -0.10);
    statueGroup.add(haunch);
  }
  haunchGeo.dispose();

  // Sculpted Front Forelegs & Paws resting on Lotus Cushion
  const pawGeo = makeRoundedBox(0.088 * S, 0.056 * S, 0.115 * S, 0.022 * S, 2, 2.3);
  for (const sgn of [-1, 1]) {
    const legPts = [
      [sgn * 0.115 * S, bodyBaseY + 0.41 * S, 0.06 * S],
      [sgn * 0.105 * S, bodyBaseY + 0.22 * S, 0.115 * S],
      [sgn * 0.095 * S, bodyBaseY + 0.04 * S, 0.125 * S]
    ];
    const legGeo = makeTaperedTube(legPts, [0.064 * S, 0.050 * S, 0.044 * S], 12, 10);
    const legMesh = makeMesh(`kitsune_foreleg_${sgn > 0 ? 'l' : 'r'}`, legGeo, matStone);
    statueGroup.add(legMesh);
    legGeo.dispose();

    const pawMesh = makeMesh(`kitsune_paw_${sgn > 0 ? 'l' : 'r'}`, pawGeo, matStone);
    pawMesh.position.set(sgn * 0.092 * S, bodyBaseY + 0.028 * S, 0.155 * S);
    statueGroup.add(pawMesh);
  }
  pawGeo.dispose();

  // Sacred Hōju (Wish-Fulfilling Jewel) on Carved Cup between Paws
  const cupGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.044 * S, 0.028 * S], [0.064 * S, 0.054 * S], [0, 0.054 * S]
  ], 14, null, 35);
  const orbCup = makeMesh('kitsune_hoju_cup', cupGeo, matBrass);
  orbCup.position.set(0, bodyBaseY + 0.008 * S, 0.185 * S);
  statueGroup.add(orbCup);
  cupGeo.dispose();

  const hojuGeo = makeLatheProfile([
    [0, 0],
    [L.rOrb * 0.72, 0.016 * S],
    [L.rOrb, 0.054 * S],
    [L.rOrb * 0.86, 0.096 * S],
    [L.rOrb * 0.44, 0.132 * S],
    [0, 0.162 * S]
  ], 16, null, 45);
  const hojuOrb = markNamedPart(makeMesh('kitsune_hoju_jewel', hojuGeo, matGlow, false));
  hojuOrb.position.set(0, bodyBaseY + 0.054 * S, 0.185 * S);
  statueGroup.add(hojuOrb);
  hojuGeo.dispose();

  // Vermilion Red Cloth Bib (Yodarekake) + Neck Cord + Back Tie Knot
  const bibGeo = makeCurvedPatch(0.24 * S, 0.22 * S, 0.018 * S, 0.075 * S, 0.032 * S, { segX: 10, segY: 8, oval: 0.85 });
  const bibMesh = markNamedPart(makeMesh('kitsune_red_bib', bibGeo, matCloth));
  bibMesh.position.set(0, bodyBaseY + 0.345 * S, 0.152 * S);
  bibMesh.rotation.x = -0.18;
  statueGroup.add(bibMesh);
  bibGeo.dispose();

  const neckCordPts = [];
  const neckY = bodyBaseY + 0.475 * S;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    neckCordPts.push([Math.cos(a) * 0.132 * S, neckY - 0.018 * S * Math.sin(a), -0.01 * S + Math.sin(a) * 0.138 * S]);
  }
  const neckCordGeo = makeTaperedTube(neckCordPts, 0.014 * S, 24, 8, { closed: true });
  const neckCord = makeMesh('kitsune_bib_cord', neckCordGeo, matCloth);
  statueGroup.add(neckCord);
  neckCordGeo.dispose();

  const bellGeo = new THREE.SphereGeometry(0.026 * S, 10, 8);
  const chestBell = makeMesh('kitsune_suzu_bell', bellGeo, matBrass);
  chestBell.position.set(0, neckY - 0.025 * S, 0.145 * S);
  statueGroup.add(chestBell);
  bellGeo.dispose();

  const backKnot = makeMesh('kitsune_bib_back_knot', makeRoundedBox(0.056 * S, 0.044 * S, 0.036 * S, 0.014 * S, 1, 2.4), matCloth);
  backKnot.position.set(0, neckY + 0.008 * S, -0.152 * S);
  statueGroup.add(backKnot);
  for (const sgn of [-1, 1]) {
    const tiePts = [
      [0, neckY + 0.004 * S, -0.158 * S],
      [sgn * 0.045 * S, neckY - 0.055 * S, -0.175 * S],
      [sgn * 0.072 * S, neckY - 0.125 * S, -0.170 * S]
    ];
    const tieGeo = makeTaperedTube(tiePts, [0.012 * S, 0.014 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.45 });
    const tie = makeMesh(`kitsune_bib_tie_${sgn > 0 ? 'l' : 'r'}`, tieGeo, matCloth);
    statueGroup.add(tie);
    tieGeo.dispose();
  }

  // Sculpted Stone Neck & Kitsune Head
  const neckGeo = makeLatheProfile([
    [0, 0], [0.118 * S, 0], [0.098 * S, 0.095 * S], [0.092 * S, 0.155 * S], [0, 0.165 * S]
  ], 16, [1.0, 1.0, 1.06], 40);
  const neckMesh = makeMesh('kitsune_stone_neck', neckGeo, matStone);
  neckMesh.position.set(0, bodyBaseY + 0.44 * S, -0.005 * S);
  statueGroup.add(neckMesh);
  neckGeo.dispose();

  const headY = bodyBaseY + 0.675 * S;
  const headZ = 0.035 * S;
  const headGeo = makeCreatureHeadLoft({
    stylizedPet: true,
    headProfile: 'canine_fox',
    headLen: 0.34 * S,
    craniumW: 0.27 * S,
    craniumH: 0.25 * S,
    snoutW: 0.13 * S,
    snoutH: 0.10 * S,
    snoutDrop: 0.012 * S,
    cheekFullness: 0.22,
    snoutProtrude: 0.34,
    tubularSeg: 14,
    radialSeg: 16
  });
  const headMesh = markNamedPart(makeMesh('kitsune_stone_head', headGeo, matStone));
  headMesh.position.set(0, headY, headZ);
  headMesh.rotation.x = 0.06;
  statueGroup.add(headMesh);
  headGeo.dispose();

  // Serene Carved Stone Eyes, Brow Ridges & Nose Tip
  const noseMesh = makeMesh('kitsune_stone_nose', makeRoundedBox(0.036 * S, 0.026 * S, 0.028 * S, 0.010 * S, 1, 2.4), matStoneDark);
  noseMesh.position.set(0, headY - 0.020 * S, headZ + 0.205 * S);
  statueGroup.add(noseMesh);

  for (const sgn of [-1, 1]) {
    const eyeArcPts = [
      [sgn * 0.036 * S, headY + 0.016 * S, headZ + 0.135 * S],
      [sgn * 0.068 * S, headY + 0.030 * S, headZ + 0.122 * S],
      [sgn * 0.096 * S, headY + 0.022 * S, headZ + 0.098 * S]
    ];
    const eyeArcGeo = makeTaperedTube(eyeArcPts, [0.007 * S, 0.010 * S, 0.006 * S], 8, 6);
    const eyeArc = makeMesh(`kitsune_carved_eye_${sgn > 0 ? 'l' : 'r'}`, eyeArcGeo, matStoneDark);
    statueGroup.add(eyeArc);
    eyeArcGeo.dispose();
  }

  // Prominent Pointed Kitsune Ears with Inner Hollow Accent
  const earOuterGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0], [0.056 * S, 0], [0.032 * S, 0.155 * S], [0, 0.225 * S], [-0.032 * S, 0.155 * S]],
    0.044 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const earInnerGeo = makeBeveledExtrude(
    [[-0.028 * S, 0.022 * S], [0.028 * S, 0.022 * S], [0, 0.155 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  for (const sgn of [-1, 1]) {
    const ear = markNamedPart(makeMesh(`kitsune_ear_${sgn > 0 ? 'l' : 'r'}`, earOuterGeo, matStone));
    ear.position.set(sgn * 0.092 * S, headY + 0.088 * S, headZ - 0.018 * S);
    ear.rotation.set(-0.14, sgn * 0.24, sgn * -0.22);
    statueGroup.add(ear);

    const earInner = makeMesh(`kitsune_ear_inner_${sgn > 0 ? 'l' : 'r'}`, earInnerGeo, matStoneDark);
    earInner.position.set(0, 0.008 * S, 0.022 * S);
    ear.add(earInner);
  }
  earOuterGeo.dispose();
  earInnerGeo.dispose();

  // Iconic Sweeping Curled Bushy Fox Tail (Macro Back & Side Focal Accent)
  const tailPts = [
    [0, bodyBaseY + 0.11 * S, -0.18 * S],
    [-0.06 * S, bodyBaseY + 0.18 * S, -0.29 * S],
    [-0.14 * S, bodyBaseY + 0.36 * S, -0.32 * S],
    [-0.17 * S, bodyBaseY + 0.56 * S, -0.27 * S],
    [-0.12 * S, bodyBaseY + 0.72 * S, -0.18 * S],
    [-0.04 * S, bodyBaseY + 0.80 * S, -0.13 * S]
  ];
  const tailGeo = makeTaperedTube(
    tailPts,
    [0.076 * S, 0.105 * S, 0.128 * S, 0.118 * S, 0.082 * S, 0.022 * S],
    22, 12, { profile: 'round' }
  );
  const tailMesh = markNamedPart(makeMesh('kitsune_bushy_tail', tailGeo, matStone));
  statueGroup.add(tailMesh);
  tailGeo.dispose();

  // Organic Moss Patches hugging Plinth & Pedestal Corners
  const mossPatchGeo = makeSmoothBlob(0.11 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.45, scaleY: 0.32, scaleZ: 1.25, seed: 23 });
  for (const [mi, mx, my, mz, sM] of [
    [1, -0.56 * S, L.plinthH + 0.012 * S, -0.44 * S, 1.15],
    [2, 0.52 * S, L.plinthH + 0.010 * S, -0.48 * S, 0.92],
    [3, 0.24 * S, L.pedCapY + L.pedCapH + 0.006 * S, -0.22 * S, 0.58]
  ]) {
    const mp = makeMesh(`shrine_moss_patch_${mi}`, mossPatchGeo, matMoss);
    mp.position.set(mx, my, mz);
    mp.scale.setScalar(sM);
    mp.rotation.y = (rand() - 0.5) * 1.4;
    animGroup.add(mp);
  }
  mossPatchGeo.dispose();

  // 3. Optional Asymmetric Stone Tōrō Lantern & Offering Bowl (Strictly inside Plinth Bounds)
  if (hasShrineLantern) {
    const lanX = -0.48 * S;
    const lanZ = 0.45 * S;
    const lanBaseY = L.plinthH - 0.010 * S;
    const lanGroup = makeGroup('stone_toro_lantern');
    lanGroup.position.set(lanX, lanBaseY, lanZ);
    animGroup.add(lanGroup);

    const lanFoot = makeMesh('toro_base', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.08 * S, 0.22 * S, 0.018 * S, 1, 2.4, 0.88)), matStoneDark);
    lanFoot.position.set(0, 0.04 * S, 0);
    lanGroup.add(lanFoot);

    const lanPostGeo = makeLatheProfile([
      [0, 0], [0.068 * S, 0], [0.052 * S, 0.06 * S], [0.046 * S, 0.26 * S], [0.064 * S, 0.34 * S], [0, 0.34 * S]
    ], 12, null, 35);
    const lanPost = makeMesh('toro_shaft', lanPostGeo, matStone);
    lanPost.position.set(0, 0.072 * S, 0);
    lanGroup.add(lanPost);
    lanPostGeo.dispose();

    const lanDeck = makeMesh('toro_platform', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.065 * S, 0.24 * S, 0.016 * S, 1, 2.4, 1.08)), matStoneDark);
    lanDeck.position.set(0, 0.435 * S, 0);
    lanGroup.add(lanDeck);

    const fireboxY = 0.545 * S;
    const lanCore = markNamedPart(makeMesh('toro_firebox_glow', makeRoundedBox(0.115 * S, 0.145 * S, 0.115 * S, 0.014 * S, 1, 2.4), matGlow, false));
    lanCore.position.set(0, fireboxY, 0);
    lanGroup.add(lanCore);

    const lanPillarGeo = makeRoundedBox(0.028 * S, 0.175 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lp = makeMesh(`toro_pillar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lanPillarGeo, matStone);
        lp.position.set(sx * 0.072 * S, fireboxY, sz * 0.072 * S);
        lanGroup.add(lp);
      }
    }
    lanPillarGeo.dispose();

    const lanRoof = markNamedPart(makeMesh('toro_pagoda_roof', makeFlaredRoof(0.32 * S, 0.13 * S, 0.32 * S, 0.036 * S, 0.03 * S, { ridgeAxis: 'x' }), matStoneDark));
    lanRoof.position.set(0, 0.625 * S, 0);
    lanGroup.add(lanRoof);

    const lanFinialGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.038 * S, 0.035 * S], [0.018 * S, 0.072 * S], [0, 0.092 * S]
    ], 10, null, 40);
    const lanFinial = makeMesh('toro_finial', lanFinialGeo, matStone);
    lanFinial.position.set(0, 0.745 * S, 0);
    lanGroup.add(lanFinial);
    lanFinialGeo.dispose();

    // Offering Water/Sake Bowl & Garden Stones on Opposite Front-Left Plinth Corner
    const offX = 0.46 * S;
    const offZ = 0.47 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.105 * S, 0.045 * S], [0.112 * S, 0.088 * S],
      [0.094 * S, 0.088 * S], [0.076 * S, 0.038 * S], [0, 0.032 * S]
    ], 16, null, 35);
    const offeringBowl = markNamedPart(makeMesh('shrine_offering_bowl', bowlGeo, matStone));
    offeringBowl.position.set(offX, L.plinthH - 0.008 * S, offZ);
    animGroup.add(offeringBowl);
    bowlGeo.dispose();

    const rockGeo = makeSmoothBlob(0.085 * S, { wSeg: 9, hSeg: 7, amp: 0.14, scaleX: 1.25, scaleY: 0.65, scaleZ: 1.05, seed: 31 });
    const rockA = makeMesh('shrine_garden_rock_1', rockGeo, matStoneDark);
    rockA.position.set(offX + 0.14 * S, L.plinthH + 0.025 * S, offZ - 0.14 * S);
    rockA.rotation.set(0.05, 0.6, -0.04);
    animGroup.add(rockA);
    rockGeo.dispose();
  }

  // 4. Optional Traditional Timber Hokora Shelter Canopy
  const canopyGroup = makeGroup('shrine_timber_canopy');
  if (hasTimberCanopy) {
    animGroup.add(canopyGroup);
    const postH = L.canopyPostTopY - L.plinthH + 0.04 * S;
    const postCenterY = L.plinthH - 0.02 * S + postH * 0.5;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2, postH, L.rPost * 2, 0.014 * S, 1, 2.5));
    const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPost * 2.5, 0.09 * S, L.rPost * 2.5, 0.016 * S, 1, 2.5));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * L.canopySpanX * 0.5;
        const pz = sz * L.canopySpanZ * 0.5;
        const pBase = makeMesh(`canopy_post_shoe_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postBaseGeo, matStone);
        pBase.position.set(px, L.plinthH + 0.032 * S, pz);
        canopyGroup.add(pBase);

        const post = makeMesh(`canopy_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matTimber);
        post.position.set(px, postCenterY, pz);
        canopyGroup.add(post);

        const collar = makeMesh(`canopy_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, makeRoundedBox(L.rPost * 2.35, 0.055 * S, L.rPost * 2.35, 0.010 * S, 1, 2.5), matBrass);
        collar.position.set(px, L.canopyPostTopY - 0.12 * S, pz);
        canopyGroup.add(collar);
      }
    }
    postGeo.dispose();
    postBaseGeo.dispose();

    // Horizontal Tie Beams & Corner Knee Braces
    const beamY = L.canopyPostTopY - 0.06 * S;
    for (const sz of [-1, 1]) {
      const beamX = makeMesh(`canopy_beam_x_${sz > 0 ? 'f' : 'b'}`, bakeConvexEdgeHighlight(makeRoundedBox(L.canopySpanX + 0.24 * S, 0.09 * S, 0.09 * S, 0.015 * S, 1, 2.5)), matTimber);
      beamX.position.set(0, beamY, sz * L.canopySpanZ * 0.5);
      canopyGroup.add(beamX);
    }
    for (const sx of [-1, 1]) {
      const beamZ = makeMesh(`canopy_beam_z_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.08 * S, L.canopySpanZ + 0.20 * S, 0.014 * S, 1, 2.5)), matTimber);
      beamZ.position.set(sx * L.canopySpanX * 0.5, beamY - 0.075 * S, 0);
      canopyGroup.add(beamZ);

      for (const sz of [-1, 1]) {
        const px = sx * L.canopySpanX * 0.5;
        const pz = sz * L.canopySpanZ * 0.5;
        makeStrutBetween(
          `canopy_brace_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, beamY - 0.26 * S, pz],
          [px - sx * 0.22 * S, beamY, pz],
          0.026 * S, matTimber, { parent: canopyGroup, embed: 0.02 * S }
        );
      }
    }

    // Sweeping Flared East Asian Roof (`ridgeAxis: 'x'`) + Gables + Ridge Beam & Brass Caps
    const roofBaseY = L.canopyPostTopY - 0.02 * S;
    const roofMesh = markNamedPart(makeMesh(
      'canopy_flared_roof',
      makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
      matRoof
    ));
    roofMesh.position.set(0, roofBaseY, 0);
    canopyGroup.add(roofMesh);

    const gHalfD = L.canopySpanZ * 0.5;
    const gablePts = [[-gHalfD, -0.02 * S]];
    for (let k = 0; k <= 8; k++) {
      const gz = -gHalfD + (k / 8) * gHalfD * 2;
      const gy = evalFlaredRoofY(L.canopySpanX * 0.5, gz, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.025 * S;
      gablePts.push([gz, gy]);
    }
    gablePts.push([gHalfD, -0.02 * S]);
    const gableGeo = makeBeveledExtrude(gablePts, 0.07 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S });
    for (const sgn of [-1, 1]) {
      const gable = makeMesh(`canopy_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matTimber);
      gable.position.set(sgn * L.canopySpanX * 0.5, roofBaseY, 0);
      canopyGroup.add(gable);
    }
    gableGeo.dispose();

    const ridgeY = roofBaseY + L.roofPitchH + 0.045 * S;
    const ridgeBeam = markNamedPart(makeMesh(
      'canopy_ridge_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.10 * S, 0.11 * S, 0.12 * S, 0.022 * S, 2, 2.5)),
      matRoof
    ));
    ridgeBeam.position.set(0, ridgeY, 0);
    canopyGroup.add(ridgeBeam);

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.145 * S, 0.145 * S, 0.018 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const cap = makeMesh(`canopy_ridge_cap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
      cap.position.set(sgn * (L.roofW * 0.5 + 0.055 * S), ridgeY + 0.012 * S, 0);
      canopyGroup.add(cap);
    }
    endCapGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.44], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  const roofMountY = hasTimberCanopy
    ? L.canopyPostTopY + L.roofPitchH + 0.10 * S
    : L.pedTopY + L.statueH;
  addSocket('roof_mount', animGroup, [0, roofMountY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.pedTopY, L.pedCapD * 0.36], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([plinthMesh, pedBase, pedShaft, pedCap], {
    name: 'col_shrine_pedestal',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(statueGroup, {
    name: 'col_kitsune_statue',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  if (hasTimberCanopy) {
    addAutoCollider(canopyGroup, {
      name: 'col_timber_canopy',
      type: 'box',
      parentNode: animGroup,
      layer: 'architecture'
    });
  }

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