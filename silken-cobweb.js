// Asset: silken_cobweb | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'silken_cobweb',
  name: 'Silken Cobweb',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_hazard', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cobweb', 'spiderweb', 'silk', 'spooky', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    web_center: 'Center hub of the silken cobweb for perched spiders, trapped relics, or status VFX',
    beam_hang: 'Underside of the upper timber beam for hanging lanterns, cocoons, or iron chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_silver',
      options: ['crypt_silver', 'gilded_amber', 'frost_widow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    webSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    ringCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasCocoonAndSpider: {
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
      label: 'Crypt Silver Cobweb',
      values: { colorway: 'crypt_silver', accentColor: '', webSpan: 1.25, ringCount: 5, hasCocoonAndSpider: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sparse Corner Web',
      values: { colorway: 'crypt_silver', accentColor: '', webSpan: 0.95, ringCount: 3, hasCocoonAndSpider: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Amber Lair Web',
      values: { colorway: 'gilded_amber', accentColor: '', webSpan: 1.60, ringCount: 7, hasCocoonAndSpider: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Frost Widow Nocturne',
      values: { colorway: 'frost_widow', accentColor: '#00E5FF', webSpan: 1.35, ringCount: 6, hasCocoonAndSpider: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Empty Arch Web',
      values: { colorway: 'gilded_amber', accentColor: '#FF9E2C', webSpan: 1.45, ringCount: 4, hasCocoonAndSpider: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'dungeon_iron_sconce',
    'ancient_stone_archway',
    'giant_cave_spider',
    'dusty_crypt_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeLatheProfile,
    makeSmoothBlob, makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight,
    makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_silver', 'gilded_amber', 'frost_widow'], 'crypt_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const webSpan = clamp(options.webSpan, 0.95, 1.65, 1.25);
  const ringCount = clampInt(options.ringCount, 3, 7, 5);
  const hasCocoonAndSpider = options.hasCocoonAndSpider !== undefined ? Boolean(options.hasCocoonAndSpider) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, webSpan, ringCount, hasCocoonAndSpider, nightMode, scale: scaleVal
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
    crypt_silver: { stone: '#727A86', wood: '#6E4A2E', iron: '#3A414A', silk: '#E8EEF4', veil: '#D8E4F0', spider: '#353142', dew: '#8FD3F4' },
    gilded_amber: { stone: '#7C7468', wood: '#8C5B34', iron: '#4A3C2C', silk: '#F5EAD4', veil: '#EFE0BE', spider: '#4B2E22', dew: '#FF9E2C' },
    frost_widow:  { stone: '#647284', wood: '#4D5566', iron: '#2F3947', silk: '#DFF3FF', veil: '#BFE4FA', spider: '#28334A', dew: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_silver;
  const dewHex = resolveHex(accentColor, pal.dew);

  const S = scaleVal;
  const spanW = webSpan * S;
  const plinthW = spanW + 0.24 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.44 * S;
  const pillarW = 0.24 * S;
  const pillarD = 0.26 * S;
  const totalH = (1.18 + (webSpan - 0.95) * 0.48) * S;
  const pillarX = -spanW * 0.5 + pillarW * 0.42;
  const pillarInnerX = pillarX + pillarW * 0.5;
  const beamH = 0.14 * S;
  const beamD = 0.16 * S;
  const beamY = totalH - beamH * 0.68;
  const beamBotY = beamY - beamH * 0.5;
  const beamEndX = spanW * 0.5 + 0.04 * S;
  const rightPostW = 0.18 * S;
  const rightPostD = 0.20 * S;
  const rightPostH = totalH * 0.34;
  const rightPostX = spanW * 0.5 - rightPostW * 0.42;
  const rightPostTopY = plinthH + rightPostH;
  const openingW = rightPostX - pillarInnerX;
  const openingH = beamBotY - plinthH;
  const hubX = pillarInnerX + openingW * 0.39;
  const hubY = plinthH + openingH * 0.57;
  const webZ = 0.032 * S;
  const rStrand = 0.011 * S;
  const rRing = 0.0075 * S;
  const rDew = 0.017 * S;

  const L = strictLayout({
    S, spanW, plinthW, plinthH, plinthD,
    pillarW, pillarD, totalH, pillarX, pillarInnerX,
    beamH, beamD, beamY, beamBotY, beamEndX,
    rightPostW, rightPostD, rightPostH, rightPostX, rightPostTopY,
    openingW, openingH, hubX, hubY, webZ, rStrand, rRing, rDew,
    ringCount, hasCocoonAndSpider
  });

  const matStone = makeMat('mat_cobweb_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_cobweb_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_cobweb_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matSilk = makeMat('mat_cobweb_silk', 'cloth_accent', {
    color: pal.silk,
    roughness: 0.42,
    metalness: 0.06,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matVeil = makeMat('mat_cobweb_veil', 'glass_clear', {
    color: pal.veil,
    roughness: 0.16,
    metalness: 0.08,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const matSpider = makeMat('mat_cobweb_spider', 'organic_skin', {
    color: pal.spider,
    roughness: 0.38,
    metalness: 0.08
  });
  const matDew = makeMat('mat_cobweb_dew', 'emissive_core', {
    color: dewHex,
    roughness: 0.10,
    metalness: 0.15,
    emissive: dewHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: dewHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: dewHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_silver;
    const dHex = rHex(applied.accentColor, p.dew);
    if (matByName.mat_cobweb_stone) matByName.mat_cobweb_stone.color.set(p.stone);
    if (matByName.mat_cobweb_wood) matByName.mat_cobweb_wood.color.set(p.wood);
    if (matByName.mat_cobweb_iron) matByName.mat_cobweb_iron.color.set(p.iron);
    if (matByName.mat_cobweb_silk) matByName.mat_cobweb_silk.color.set(p.silk);
    if (matByName.mat_cobweb_veil) matByName.mat_cobweb_veil.color.set(p.veil);
    if (matByName.mat_cobweb_spider) matByName.mat_cobweb_spider.color.set(p.spider);
    if (matByName.mat_cobweb_dew) {
      matByName.mat_cobweb_dew.color.set(dHex);
      setDayEmissive(matByName.mat_cobweb_dew, dHex, 0.18);
      setNightEmissive(matByName.mat_cobweb_dew, dHex, 1.35);
    }
  });

  // 1. Stepped Dungeon Stone Plinth
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW, L.plinthH * 0.62, L.plinthD, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.96 })));
  const plinthBase = markNamedPart(makeMesh('stone_plinth_base', plinthBaseGeo, matStone));
  plinthBase.position.set(0, L.plinthH * 0.31, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.plinthW - 0.06 * S, L.plinthH * 0.44, L.plinthD - 0.06 * S, 0.014 * S, { segments: 2, smoothness: 2.35, taper: 0.97 })));
  const plinthTop = markNamedPart(makeMesh('stone_plinth_top', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthH * 0.78, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_cobweb_plinth_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(42, 48, 56, 0.85)';
    ctx2d.fillRect(6, 6, w - 12, h - 12);
    ctx2d.strokeStyle = '#9BA6B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#DCE6F2';
    ctx2d.lineWidth = 2.5;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + Math.cos(a) * 38, cy + Math.sin(a) * 20);
      ctx2d.stroke();
    }
    for (const frac of [0.42, 0.78]) {
      ctx2d.beginPath();
      ctx2d.ellipse(cx, cy, 36 * frac, 19 * frac, 0, 0, Math.PI * 2);
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, roughness: 0.72, metalness: 0.08 });
  mountSurfaceDecal('cobweb_plinth_crest', plinthBase, matRuneDecal, [0.28 * S, 0.072 * S], {
    face: '+z',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Left Dungeon Stone Corner Pillar (Stacked Ashlar Courses + Capstone)
  const courseCount = 3;
  const pillarBodyH = L.totalH - L.plinthH - 0.09 * S;
  const courseH = pillarBodyH / courseCount;
  for (let c = 0; c < courseCount; c++) {
    const cw = L.pillarW * (1.0 - c * 0.035);
    const cd = L.pillarD * (1.0 - c * 0.03);
    const cGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(cw, courseH + 0.014 * S, cd, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.97 })));
    const block = markNamedPart(makeMesh(`stone_pillar_course_${c + 1}`, cGeo, matStone));
    block.position.set(L.pillarX + (rand() - 0.5) * 0.012 * S, L.plinthH + (c + 0.5) * courseH - 0.006 * S, (rand() - 0.5) * 0.010 * S);
    block.rotation.set((rand() - 0.5) * 0.03, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.03);
    animGroup.add(block);
    cGeo.dispose();
  }

  const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.pillarW + 0.06 * S, 0.10 * S, L.pillarD + 0.06 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 1.04 })));
  const pillarCap = markNamedPart(makeMesh('stone_pillar_cap', capGeo, matStone));
  pillarCap.position.set(L.pillarX, L.totalH - 0.04 * S, 0);
  animGroup.add(pillarCap);
  capGeo.dispose();

  // 3. Right Ruined Stone Boundary Stub
  const rightPostGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rightPostW, L.rightPostH + 0.02 * S, L.rightPostD, 0.016 * S, { segments: 2, smoothness: 2.4, taper: 0.90 })));
  const rightPost = markNamedPart(makeMesh('stone_right_stub', rightPostGeo, matStone));
  rightPost.position.set(L.rightPostX, L.plinthH + L.rightPostH * 0.5 - 0.01 * S, 0);
  rightPost.rotation.set(0.02, -0.06, -0.035);
  animGroup.add(rightPost);
  rightPostGeo.dispose();

  const rightCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(L.rightPostW + 0.04 * S, 0.065 * S, L.rightPostD + 0.04 * S, 0.012 * S, { segments: 2, smoothness: 2.35, taper: 0.94 })));
  const rightCap = makeMesh('stone_right_cap', rightCapGeo, matStone);
  rightCap.position.set(L.rightPostX - 0.006 * S, L.rightPostTopY + 0.018 * S, 0);
  rightCap.rotation.z = -0.04;
  animGroup.add(rightCap);
  rightCapGeo.dispose();

  // 4. Upper Weathered Timber Beam & Diagonal Knee Brace
  const beamLen = L.beamEndX - (L.pillarX - L.pillarW * 0.42);
  const beamCenterX = (L.beamEndX + (L.pillarX - L.pillarW * 0.42)) * 0.5;
  const beamGeo = makeRoundedBox(beamLen, L.beamH, L.beamD, 0.018 * S, { segments: 2, smoothness: 2.45 });
  const timberBeam = markNamedPart(makeMesh('timber_cross_beam', beamGeo, matWood));
  timberBeam.position.set(beamCenterX, L.beamY, 0);
  animGroup.add(timberBeam);
  beamGeo.dispose();

  const braceMesh = markNamedPart(makeStrutBetween(
    'timber_knee_brace',
    [L.pillarInnerX - 0.03 * S, L.beamBotY - 0.30 * S, -0.02 * S],
    [L.pillarInnerX + 0.30 * S, L.beamBotY + 0.02 * S, -0.02 * S],
    [0.038 * S, 0.036 * S],
    matWood,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  ));
  braceMesh.castShadow = true;

  // 5. Forged Iron Corner Brackets, End-Cap, Anchor Rings & Rivets
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, L.beamH + 0.032 * S, L.beamD + 0.032 * S, 0.010 * S, { segments: 2, smoothness: 2.6 }));
  const ironCollar = markNamedPart(makeMesh('iron_beam_collar', collarGeo, matIron));
  ironCollar.position.set(L.pillarInnerX + 0.05 * S, L.beamY, 0);
  animGroup.add(ironCollar);

  const ironTipCap = makeMesh('iron_beam_tip_cap', collarGeo, matIron);
  ironTipCap.position.set(L.beamEndX - 0.055 * S, L.beamY, 0);
  animGroup.add(ironTipCap);
  collarGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW + 0.04 * S, 0.16 * S, 0.026 * S, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const rearPlate = makeMesh('iron_rear_brace_plate', backPlateGeo, matIron);
  rearPlate.position.set(L.pillarX, L.beamY - 0.04 * S, -L.pillarD * 0.5 - 0.004 * S);
  animGroup.add(rearPlate);
  backPlateGeo.dispose();

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rivetPositions = [
    [L.pillarInnerX + 0.05 * S, L.beamY + 0.04 * S, L.beamD * 0.5 + 0.016 * S],
    [L.pillarInnerX + 0.05 * S, L.beamY - 0.04 * S, L.beamD * 0.5 + 0.016 * S],
    [L.beamEndX - 0.055 * S, L.beamY + 0.04 * S, L.beamD * 0.5 + 0.016 * S],
    [L.beamEndX - 0.055 * S, L.beamY - 0.04 * S, L.beamD * 0.5 + 0.016 * S],
    [L.pillarX - 0.06 * S, L.beamY - 0.04 * S, -L.pillarD * 0.5 - 0.018 * S],
    [L.pillarX + 0.06 * S, L.beamY - 0.04 * S, -L.pillarD * 0.5 - 0.018 * S]
  ];
  for (const [idx, rp] of rivetPositions.entries()) {
    const rv = makeMesh(`iron_rivet_${idx + 1}`, rivetGeo, matIron);
    rv.position.set(rp[0], rp[1], rp[2]);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  const ringEyeGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 8, 14);
  const eyeLocations = [
    [L.beamEndX - 0.07 * S, L.beamBotY - 0.014 * S, 0.01 * S, 0],
    [L.pillarInnerX + 0.014 * S, L.hubY + 0.04 * S, 0.02 * S, Math.PI * 0.5],
    [L.rightPostX - 0.02 * S, L.rightPostTopY + 0.045 * S, 0.02 * S, 0]
  ];
  for (const [idx, loc] of eyeLocations.entries()) {
    const eye = makeMesh(`iron_anchor_ring_${idx + 1}`, ringEyeGeo, matIron);
    eye.position.set(loc[0], loc[1], loc[2]);
    eye.rotation.y = loc[3];
    animGroup.add(eye);
  }
  ringEyeGeo.dispose();

  // 6. Primary Silken Cobweb: Outer Tension Border Cable + 8 Radial Spokes
  const anchorA0 = [L.beamEndX - 0.07 * S, L.beamBotY + 0.012 * S, 0.012 * S];
  const anchorA6 = [L.rightPostX - 0.015 * S, L.rightPostTopY + 0.025 * S, 0.018 * S];
  const borderMid = [
    (anchorA0[0] + anchorA6[0]) * 0.5 - L.openingW * 0.11,
    (anchorA0[1] + anchorA6[1]) * 0.5 + 0.01 * S,
    L.webZ * 0.85
  ];

  const borderCableGeo = makeTaperedTube(
    [anchorA0, borderMid, anchorA6],
    [L.rStrand * 1.15, L.rStrand * 1.05, L.rStrand * 1.15],
    { tubularSeg: 14, radialSeg: 6 }
  );
  const borderCable = markNamedPart(makeMesh('silk_outer_border_cable', borderCableGeo, matSilk));
  animGroup.add(borderCable);
  borderCableGeo.dispose();

  const anchors = [
    anchorA0,
    [L.hubX + L.openingW * 0.14, L.beamBotY + 0.016 * S, 0.022 * S],
    [L.pillarInnerX - 0.016 * S, L.beamBotY + 0.012 * S, 0.014 * S],
    [L.pillarInnerX - 0.016 * S, L.hubY + 0.04 * S, 0.020 * S],
    [L.pillarInnerX - 0.016 * S, L.plinthH + L.openingH * 0.18, 0.014 * S],
    [L.hubX - L.openingW * 0.04, L.plinthH - 0.014 * S, 0.036 * S],
    anchorA6,
    borderMid
  ];

  const hubPt = [L.hubX, L.hubY, L.webZ];
  const evalSpokePoint = (sIdx, t) => {
    const a = anchors[sIdx];
    const sagY = -Math.sin(t * Math.PI) * 0.018 * S;
    const bowZ = Math.sin(t * Math.PI) * 0.012 * S;
    return [
      hubPt[0] + (a[0] - hubPt[0]) * t,
      hubPt[1] + (a[1] - hubPt[1]) * t + sagY,
      hubPt[2] + (a[2] - hubPt[2]) * t + bowZ
    ];
  };

  for (let sIdx = 0; sIdx < anchors.length; sIdx++) {
    const p0 = evalSpokePoint(sIdx, 0.0);
    const p1 = evalSpokePoint(sIdx, 0.35);
    const p2 = evalSpokePoint(sIdx, 0.70);
    const p3 = evalSpokePoint(sIdx, 1.0);
    const spokeGeo = makeTaperedTube(
      [p0, p1, p2, p3],
      [L.rStrand * 1.08, L.rStrand * 0.92, L.rStrand * 0.96, L.rStrand * 1.15],
      { tubularSeg: 10, radialSeg: 5 }
    );
    const spoke = markNamedPart(makeMesh(`silk_radial_spoke_${sIdx + 1}`, spokeGeo, matSilk));
    animGroup.add(spoke);
    spokeGeo.dispose();
  }

  // 7. Concentric Catenary Silk Spiral Rings (Controlled by ringCount)
  const dewCandidates = [];
  for (let rIdx = 0; rIdx < L.ringCount; rIdx++) {
    const frac = 0.18 + (rIdx / Math.max(1, L.ringCount - 1)) * 0.67;
    const ringPts = [];
    for (let sIdx = 0; sIdx < anchors.length; sIdx++) {
      const nextIdx = (sIdx + 1) % anchors.length;
      const pa = evalSpokePoint(sIdx, frac);
      const pb = evalSpokePoint(nextIdx, frac);
      const inwardPull = 0.095 + 0.03 * (rIdx / Math.max(1, L.ringCount));
      const mx = (pa[0] + pb[0]) * 0.5;
      const my = (pa[1] + pb[1]) * 0.5;
      const mz = (pa[2] + pb[2]) * 0.5;
      const midPt = [
        mx + (hubPt[0] - mx) * inwardPull,
        my + (hubPt[1] - my) * inwardPull - 0.016 * S,
        mz + 0.005 * S
      ];
      ringPts.push(pa, midPt);
      if ((rIdx + sIdx) % 3 === 1 && rIdx >= 1) {
        dewCandidates.push(pa);
      }
    }
    const rScale = 0.85 + 0.25 * (1.0 - rIdx / Math.max(1, L.ringCount));
    const ringGeo = makeTaperedTube(ringPts, L.rRing * rScale, {
      tubularSeg: 32,
      radialSeg: 5,
      closed: true
    });
    const ringMesh = markNamedPart(makeMesh(`silk_spiral_ring_${rIdx + 1}`, ringGeo, matSilk));
    animGroup.add(ringMesh);
    ringGeo.dispose();
  }

  // 8. Silk Hub Knot & Translucent Gossamer Veil Sheet
  const hubKnotGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.0, scaleX: 1.1, scaleY: 1.1, scaleZ: 0.55, seed: 11 });
  const hubKnot = markNamedPart(makeMesh('silk_hub_knot', hubKnotGeo, matSilk));
  hubKnot.position.set(L.hubX, L.hubY, L.webZ);
  animGroup.add(hubKnot);
  hubKnotGeo.dispose();

  const veilGeo = makeCurvedPatch(L.openingW * 0.44, L.openingH * 0.42, 0.004 * S, 0.08 * S, 0.08 * S, { segX: 8, segY: 8, oval: 0.78 });
  const veilMesh = markNamedPart(makeMesh('silk_gossamer_veil', veilGeo, matVeil, false));
  veilMesh.receiveShadow = false;
  veilMesh.position.set(L.hubX, L.hubY, L.webZ - 0.008 * S);
  animGroup.add(veilMesh);
  veilGeo.dispose();

  // 9. Secondary Rear Corner Cobweb (Back-3/4 Polish)
  const rearHub = [L.pillarInnerX + 0.16 * S, L.beamBotY - 0.16 * S, -0.055 * S];
  const rearAnchors = [
    [L.pillarInnerX - 0.015 * S, L.beamBotY - 0.04 * S, -0.06 * S],
    [L.pillarInnerX + 0.32 * S, L.beamBotY + 0.014 * S, -0.045 * S],
    [L.pillarInnerX - 0.015 * S, L.beamBotY - 0.34 * S, -0.05 * S],
    [L.pillarInnerX + 0.18 * S, L.beamBotY - 0.24 * S, -0.025 * S]
  ];
  for (const [rIdx, ra] of rearAnchors.entries()) {
    const rSpokeGeo = makeTaperedTube([rearHub, ra], L.rRing * 0.95, { tubularSeg: 8, radialSeg: 5 });
    const rSpoke = makeMesh(`rear_cobweb_strand_${rIdx + 1}`, rSpokeGeo, matSilk);
    animGroup.add(rSpoke);
    rSpokeGeo.dispose();
  }
  const rearArcGeo = makeTaperedTube(
    [
      [L.pillarInnerX + 0.01 * S, L.beamBotY - 0.24 * S, -0.052 * S],
      [L.pillarInnerX + 0.14 * S, L.beamBotY - 0.18 * S, -0.048 * S],
      [L.pillarInnerX + 0.24 * S, L.beamBotY - 0.02 * S, -0.048 * S]
    ],
    L.rRing * 0.85,
    { tubularSeg: 12, radialSeg: 5 }
  );
  const rearArc = makeMesh('rear_cobweb_arc', rearArcGeo, matSilk);
  animGroup.add(rearArc);
  rearArcGeo.dispose();

  // 10. Glistening Dewdrop Pearls (Day Shimmer + Night Bioluminescence)
  const dewGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDew, 1)));
  const maxDews = Math.min(8, dewCandidates.length);
  for (let d = 0; d < maxDews; d++) {
    const dp = dewCandidates[d];
    const dew = makeMesh(`silk_dewdrop_${d + 1}`, dewGeo, matDew, false);
    const dScale = 0.78 + (d % 3) * 0.18;
    dew.scale.set(dScale, dScale * 1.18, dScale);
    dew.position.set(dp[0], dp[1] - L.rDew * 0.35, dp[2] + 0.008 * S);
    animGroup.add(dew);
  }
  dewGeo.dispose();

  // 11. Optional Hanging Silk Cocoon & Perched Stylized Spider
  if (L.hasCocoonAndSpider) {
    const cocoonX = L.beamEndX - 0.24 * S;
    const cocoonZ = -0.015 * S;
    const cocoonTopY = L.beamBotY - 0.24 * S;
    const cocoonH = 0.26 * S;

    makeStrutBetween(
      'silk_cocoon_dropline',
      [cocoonX, L.beamBotY + 0.015 * S, cocoonZ],
      [cocoonX, cocoonTopY - 0.015 * S, cocoonZ],
      L.rStrand * 0.9,
      matSilk,
      { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
    );

    const cocoonGeo = makeLatheProfile([
      [0, 0],
      [0.028 * S, 0.025 * S],
      [0.062 * S, 0.08 * S],
      [0.072 * S, 0.14 * S],
      [0.056 * S, 0.21 * S],
      [0.024 * S, 0.25 * S],
      [0, cocoonH]
    ], 14);
    const cocoonMesh = markNamedPart(makeMesh('silk_hanging_cocoon', cocoonGeo, matSilk));
    cocoonMesh.position.set(cocoonX, cocoonTopY - cocoonH, cocoonZ);
    cocoonMesh.rotation.z = 0.06;
    animGroup.add(cocoonMesh);
    cocoonGeo.dispose();

    for (let b = 0; b < 3; b++) {
      const by = cocoonTopY - cocoonH * (0.28 + b * 0.22);
      const rBand = (0.064 + (b === 1 ? 0.010 : 0.0)) * S;
      const bandPts = [];
      for (let k = 0; k < 10; k++) {
        const ang = (k / 10) * Math.PI * 2;
        bandPts.push([cocoonX + Math.cos(ang) * rBand, by + Math.sin(ang) * 0.014 * S, cocoonZ + Math.sin(ang) * rBand]);
      }
      const bandGeo = makeTaperedTube(bandPts, L.rRing * 1.15, { tubularSeg: 14, radialSeg: 5, closed: true });
      const band = makeMesh(`silk_cocoon_wrap_${b + 1}`, bandGeo, matSilk);
      animGroup.add(band);
      bandGeo.dispose();
    }

    // Perched Stylized Vinyl Spider on Web Hub
    const spX = L.hubX + 0.01 * S;
    const spY = L.hubY + 0.01 * S;
    const spZ = L.webZ + 0.030 * S;

    const abdGeo = makeSmoothBlob(0.056 * S, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.05, scaleY: 1.18, scaleZ: 0.92, seed: 3 });
    const spAbd = markNamedPart(makeMesh('spider_abdomen', abdGeo, matSpider));
    spAbd.position.set(spX, spY + 0.044 * S, spZ + 0.008 * S);
    animGroup.add(spAbd);
    abdGeo.dispose();

    const markGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
    const spMark = makeMesh('spider_abdomen_gem', markGeo, matDew, false);
    spMark.position.set(spX, spY + 0.052 * S, spZ + 0.054 * S);
    spMark.scale.set(0.85, 1.25, 0.55);
    animGroup.add(spMark);
    markGeo.dispose();

    const cephGeo = makeSmoothBlob(0.034 * S, { wSeg: 10, hSeg: 8, amp: 0.03, freq: 2.0, scaleX: 1.02, scaleY: 0.95, scaleZ: 0.90, seed: 5 });
    const spCeph = markNamedPart(makeMesh('spider_cephalothorax', cephGeo, matSpider));
    spCeph.position.set(spX, spY - 0.016 * S, spZ + 0.004 * S);
    animGroup.add(spCeph);
    cephGeo.dispose();

    const rEye = 0.009 * S;
    const eyeGeo = new THREE.SphereGeometry(rEye, 8, 6);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`spider_eye_${sx > 0 ? 'l' : 'r'}`, eyeGeo, matDew, false);
      eye.position.set(spX + sx * 0.014 * S, spY - 0.036 * S, spZ + 0.028 * S);
      animGroup.add(eye);
    }
    eyeGeo.dispose();

    const rSpiderLeg = 0.0075 * S;
    const legConfigs = [
      [0.015, 0.095, 0.055, 0.145, 0.095],
      [0.005, 0.115, 0.015, 0.165, 0.025],
      [-0.010, 0.110, -0.025, 0.155, -0.055],
      [-0.022, 0.090, -0.065, 0.125, -0.115]
    ];
    for (const sx of [-1, 1]) {
      for (const [lIdx, cfg] of legConfigs.entries()) {
        const legPts = [
          [spX + sx * 0.020 * S, spY + cfg[0] * S, spZ + 0.002 * S],
          [spX + sx * cfg[1] * S, spY + cfg[2] * S, spZ + 0.036 * S],
          [spX + sx * cfg[3] * S, spY + cfg[4] * S, L.webZ + 0.002 * S]
        ];
        const legGeo = makeTaperedTube(legPts, [rSpiderLeg * 1.1, rSpiderLeg * 0.85, rSpiderLeg * 0.5], { tubularSeg: 6, radialSeg: 5 });
        const legMesh = makeMesh(`spider_leg_${sx > 0 ? 'l' : 'r'}_${lIdx + 1}`, legGeo, matSpider);
        animGroup.add(legMesh);
        legGeo.dispose();
      }
    }
  }

  // 12. Sockets & Analytical Collider
  addSocket('web_center', animGroup, [L.hubX, L.hubY, L.webZ + 0.03 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('beam_hang', animGroup, [L.beamEndX - 0.24 * S, L.beamBotY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_cobweb_frame',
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