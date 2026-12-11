// Asset: gothic_candle_stand | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'gothic_candle_stand',
  name: 'Gothic Candle Stand',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['gothic', 'candle', 'candelabra', 'lamp', 'cathedral', 'dungeon', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above central pillar candle for magical aura or flame VFX emitters',
    slot_1: 'Front-left plinth ledge for small offerings, keys, or rolled scrolls',
    slot_2: 'Front-right plinth ledge for small props or ritual relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_iron',
      options: ['obsidian_iron', 'cathedral_brass', 'crypt_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.35,
      step: 0.05
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 1
    },
    hasGothicCrown: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cathedral Iron Candelabra',
      values: { colorway: 'obsidian_iron', accentColor: '', standHeight: 1.85, armCount: 4, hasGothicCrown: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Crypt Side Torchstand',
      values: { colorway: 'crypt_verdigris', accentColor: '', standHeight: 1.40, armCount: 2, hasGothicCrown: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctuary Candelabra',
      values: { colorway: 'cathedral_brass', accentColor: '', standHeight: 2.30, armCount: 6, hasGothicCrown: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Midnight Arcane Vigil',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', standHeight: 1.95, armCount: 4, hasGothicCrown: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Tri-Branch Brass Stand',
      values: { colorway: 'cathedral_brass', accentColor: '#FF3B6B', standHeight: 2.15, armCount: 3, hasGothicCrown: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_wall_sconce',
    'cathedral_hanging_chandelier',
    'wrought_iron_brazier',
    'stone_altar_pedestal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_iron', 'cathedral_brass', 'crypt_verdigris'], 'obsidian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.40, 2.35, 1.85);
  const armCount = clampInt(options.armCount, 2, 6, 4);
  const hasGothicCrown = options.hasGothicCrown !== undefined ? Boolean(options.hasGothicCrown) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, armCount, hasGothicCrown, nightMode, scale: scaleVal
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
    obsidian_iron:   { iron: '#343A44', trim: '#C99848', stone: '#5B626E', wax: '#F2E7CF', flame: '#FF9E2C', gem: '#C93B4B' },
    cathedral_brass: { iron: '#9E7B3B', trim: '#E0B85A', stone: '#78756E', wax: '#FFF4DC', flame: '#FFB340', gem: '#9B30FF' },
    crypt_verdigris: { iron: '#3E5B58', trim: '#A88A52', stone: '#545B63', wax: '#E5DEC9', flame: '#FF8C24', gem: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_iron;
  const flameHex = resolveHex(accentColor, pal.flame);
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = standHeight * S;
  const plinthBotH = 0.095 * S;
  const plinthTopH = 0.055 * S;
  const plinthY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.30 * S;
  const rPlinthTop = 0.24 * S;
  const shaftBotY = plinthY - 0.015 * S;
  const shaftTopY = totalH - 0.34 * S;
  const shaftH = shaftTopY - shaftBotY;
  const knopY = shaftBotY + shaftH * 0.56;
  const hubY = shaftTopY - 0.07 * S;
  const rShaft = 0.036 * S;
  const rKnop = 0.078 * S;
  const branchSpan = (0.28 + Math.min(armCount, 6) * 0.014) * S;
  const branchTopY = shaftTopY + 0.055 * S;
  const rPanHero = 0.092 * S;
  const rPanBranch = 0.068 * S;
  const heroCandleH = 0.22 * S;
  const rHeroCandle = 0.044 * S;
  const branchCandleH = 0.17 * S;
  const rBranchCandle = 0.027 * S;
  const rCrown = 0.145 * S;

  const L = strictLayout({
    S, totalH, plinthBotH, plinthTopH, plinthY, rPlinthBot, rPlinthTop,
    shaftBotY, shaftTopY, shaftH, knopY, hubY, rShaft, rKnop,
    branchSpan, branchTopY, rPanHero, rPanBranch,
    heroCandleH, rHeroCandle, branchCandleH, rBranchCandle, rCrown,
    armCount, hasGothicCrown
  });

  const matIron = makeMat('mat_stand_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.88,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_stand_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matStone = makeMat('mat_stand_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.62,
    metalness: 0.01,
    aoMode: 'warm'
  });
  const matWick = makeMat('mat_candle_wick', 'cloth_accent', {
    color: '#2B2523',
    roughness: 0.90,
    metalness: 0.0
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.95 : 0.55,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.55,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.95,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_gothic_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.10,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_trim) matByName.mat_stand_trim.color.set(p.trim);
    if (matByName.mat_stand_stone) matByName.mat_stand_stone.color.set(p.stone);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.55);
      setNightEmissive(matByName.mat_candle_flame, fHex, 1.95);
    }
    if (matByName.mat_gothic_gem) {
      matByName.mat_gothic_gem.color.set(gHex);
      setDayEmissive(matByName.mat_gothic_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_gothic_gem, gHex, 1.45);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // ---- Primary: Stepped Octagonal Gothic Stone Plinth ----
  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.012 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.010 * S }
  ));
  const plinthBot = markNamedPart(makeMesh('plinth_base', plinthBotGeo, matStone));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH, 0.010 * S, { axis: 'y', bevelSegments: 2, cornerRadius: 0.008 * S }
  ));
  const plinthTop = markNamedPart(makeMesh('plinth_tier_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // Gothic rose-window crest medallion decals on front (+Z) and back (-Z) plinth faces
  const matPlinthCrest = makeCanvasDecal('mat_plinth_crest', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#2C313A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E6C272';
    ctx2d.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const px = cx + Math.cos(a) * (rOuter * 0.45);
      const py = cy + Math.sin(a) * (rOuter * 0.45);
      ctx2d.beginPath();
      ctx2d.arc(px, py, rOuter * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.16, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('plinth_crest_front', plinthBot, matPlinthCrest, [0.072 * S, 0.072 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_crest_back', plinthBot, matPlinthCrest, [0.072 * S, 0.072 * S], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // ---- Secondary: 4 Scrolled Gothic Wrought-Iron Feet & Buttresses ----
  const feetGroup = markNamedPart(makeGroup('gothic_scroll_feet'));
  animGroup.add(feetGroup);

  const clawPadGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.032 * S, {
    wSeg: 10, hSeg: 8, amp: 0.07, freq: 2.8, scaleX: 1.15, scaleY: 0.65, scaleZ: 1.35, seed: 11
  }));
  const finPts = [
    [0.0, 0.0],
    [0.085 * S, 0.0],
    [0.075 * S, 0.06 * S],
    [0.042 * S, 0.14 * S],
    [0.015 * S, 0.22 * S],
    [0.0, 0.24 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    finPts, 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.006 * S }
  ));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const cs = Math.cos(ang);
    const sn = Math.sin(ang);

    const scrollPts = [
      [cs * (L.rShaft * 0.65), L.shaftBotY + 0.24 * S, sn * (L.rShaft * 0.65)],
      [cs * (0.11 * S), L.shaftBotY + 0.22 * S, sn * (0.11 * S)],
      [cs * (0.18 * S), L.shaftBotY + 0.11 * S, sn * (0.18 * S)],
      [cs * (0.21 * S), L.plinthY + 0.018 * S, sn * (0.21 * S)],
      [cs * (0.175 * S), L.plinthY + 0.036 * S, sn * (0.175 * S)]
    ];
    const scrollGeo = makeTaperedTube(
      scrollPts,
      [0.022 * S, 0.020 * S, 0.018 * S, 0.020 * S, 0.014 * S],
      lodSeg(16, 10), lodSeg(8, 6),
      { profile: 'd_trim', aspect: 1.25, capEnds: true }
    );
    const scrollMesh = makeMesh(`foot_scroll_${i + 1}`, scrollGeo, matIron);
    feetGroup.add(scrollMesh);
    scrollGeo.dispose();

    const pad = makeMesh(`foot_claw_pad_${i + 1}`, clawPadGeo, matTrim);
    pad.position.set(cs * (0.205 * S), L.plinthY + 0.010 * S, sn * (0.205 * S));
    pad.rotation.y = -ang;
    feetGroup.add(pad);

    const fin = makeMesh(`shaft_buttress_fin_${i + 1}`, finGeo, matIron);
    fin.position.set(cs * (L.rShaft * 0.80), L.shaftBotY + 0.01 * S, sn * (L.rShaft * 0.80));
    fin.rotation.y = -ang;
    feetGroup.add(fin);
  }
  clawPadGeo.dispose();
  finGeo.dispose();

  // ---- Primary: Turned Gothic Baluster Central Column (Watertight Lathe) ----
  const shaftSeg = lodSeg(16, 10);
  const shaftProfile = [
    [0, L.shaftBotY],
    [0.105 * S, L.shaftBotY],
    [0.112 * S, L.shaftBotY + 0.028 * S],
    [0.088 * S, L.shaftBotY + 0.065 * S],
    [0.056 * S, L.shaftBotY + 0.14 * S],
    [L.rShaft * 1.15, L.shaftBotY + 0.28 * S],
    [L.rShaft * 0.92, L.knopY - 0.12 * S],
    [L.rShaft * 1.38, L.knopY - 0.068 * S],
    [L.rKnop, L.knopY - 0.018 * S],
    [L.rKnop * 1.04, L.knopY],
    [L.rKnop, L.knopY + 0.018 * S],
    [L.rShaft * 1.38, L.knopY + 0.068 * S],
    [L.rShaft * 0.88, L.knopY + 0.12 * S],
    [L.rShaft * 0.82, L.hubY - 0.09 * S],
    [L.rShaft * 1.55, L.hubY - 0.03 * S],
    [L.rShaft * 1.95, L.hubY + 0.015 * S],
    [L.rShaft * 1.50, L.hubY + 0.055 * S],
    [0.068 * S, L.shaftTopY - 0.012 * S],
    [0, L.shaftTopY]
  ];
  const shaftGeo = makeLatheProfile(shaftProfile, shaftSeg);
  const shaftMesh = markNamedPart(makeMesh('central_column', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  // Brass Moulded Rings along the Column
  const collarRingHeights = [L.shaftBotY + 0.068 * S, L.knopY - 0.072 * S, L.knopY + 0.072 * S, L.hubY - 0.032 * S];
  const collarRingRadii = [0.092 * S, L.rShaft * 1.44, L.rShaft * 1.44, L.rShaft * 1.62];
  for (let i = 0; i < collarRingHeights.length; i++) {
    const ringGeo = new THREE.TorusGeometry(collarRingRadii[i], 0.011 * S, 8, lodSeg(18, 12));
    const ring = makeMesh(`column_collar_${i + 1}`, ringGeo, matTrim);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, collarRingHeights[i], 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }

  // Knop Bosses & Faceted Gothic Gems (Front +Z & Back -Z for 4-View Polish)
  const bossGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const bezelGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 6, 12);

  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const bx = Math.sin(a) * (L.rKnop + 0.004 * S);
    const bz = Math.cos(a) * (L.rKnop + 0.004 * S);
    if (i === 0 || i === 2) {
      const bezel = makeMesh(`knop_gem_bezel_${i === 0 ? 'f' : 'b'}`, bezelGeo, matTrim);
      bezel.position.set(bx, L.knopY, bz);
      bezel.rotation.y = a;
      animGroup.add(bezel);

      const gem = makeMesh(`knop_gem_${i === 0 ? 'f' : 'b'}`, gemGeo, matGem, false);
      gem.position.set(Math.sin(a) * (L.rKnop + 0.010 * S), L.knopY, Math.cos(a) * (L.rKnop + 0.010 * S));
      gem.scale.set(0.85, 1.25, 0.72);
      animGroup.add(gem);
    } else {
      const boss = makeMesh(`knop_boss_${i === 1 ? 'l' : 'r'}`, bossGeo, matTrim);
      boss.position.set(bx, L.knopY, bz);
      animGroup.add(boss);
    }
  }
  bossGeo.dispose();
  gemGeo.dispose();
  bezelGeo.dispose();

  // Helper to build a watertight drip-pan bobèche, candle, wax drips, wick, and flame
  const addCandleAssembly = (parent, prefix, pos, rPan, rCandle, candleH, isHero) => {
    const grp = makeGroup(`${prefix}_group`);
    grp.position.set(pos[0], pos[1], pos[2]);
    parent.add(grp);

    const panPts = [
      [0, -0.022 * S],
      [rPan * 0.36, -0.018 * S],
      [rPan * 0.62, -0.006 * S],
      [rPan, 0.016 * S],
      [rPan * 1.04, 0.024 * S],
      [rPan * 0.90, 0.026 * S],
      [rPan * 0.64, 0.008 * S],
      [0, 0.004 * S]
    ];
    const panGeo = makeLatheProfile(panPts, lodSeg(16, 10));
    const panMesh = makeMesh(`${prefix}_bobeche`, panGeo, isHero ? matTrim : matIron);
    grp.add(panMesh);
    panGeo.dispose();

    const cupRimGeo = new THREE.TorusGeometry(rCandle * 1.24, 0.006 * S, 6, lodSeg(14, 10));
    const cupRim = makeMesh(`${prefix}_cup_rim`, cupRimGeo, matTrim);
    cupRim.rotation.x = Math.PI / 2;
    cupRim.position.set(0, 0.022 * S, 0);
    grp.add(cupRim);
    cupRimGeo.dispose();

    const tiltX = isHero ? 0 : (rand() - 0.5) * 0.055;
    const tiltZ = isHero ? 0 : (rand() - 0.5) * 0.055;
    const candleHolder = makeGroup(`${prefix}_candle_tilt`);
    candleHolder.position.set(0, 0.004 * S, 0);
    candleHolder.rotation.set(tiltX, rand() * Math.PI * 2, tiltZ);
    grp.add(candleHolder);

    const candlePts = [
      [0, 0],
      [rCandle * 1.04, 0],
      [rCandle * 1.02, candleH * 0.35],
      [rCandle * 0.98, candleH * 0.78],
      [rCandle * 1.05, candleH * 0.95],
      [rCandle * 0.92, candleH],
      [rCandle * 0.45, candleH - 0.012 * S],
      [0, candleH - 0.015 * S]
    ];
    const candleGeo = makeLatheProfile(candlePts, lodSeg(14, 10));
    const candleMesh = makeMesh(`${prefix}_wax_pillar`, candleGeo, matWax);
    candleHolder.add(candleMesh);
    candleGeo.dispose();

    const dripCount = isHero ? 3 : 2;
    for (let d = 0; d < dripCount; d++) {
      const da = (d * Math.PI * 2) / dripCount + rand() * 0.65;
      const dropLen = candleH * (0.28 + rand() * 0.32);
      const dx = Math.cos(da) * (rCandle * 0.96);
      const dz = Math.sin(da) * (rCandle * 0.96);
      const dripPts = [
        [dx * 0.88, candleH - 0.004 * S, dz * 0.88],
        [dx * 1.06, candleH - dropLen * 0.35, dz * 1.06],
        [dx * 1.08, candleH - dropLen * 0.78, dz * 1.08],
        [dx * 1.04, candleH - dropLen, dz * 1.04]
      ];
      const dripGeo = makeTaperedTube(
        dripPts,
        [0.007 * S, 0.006 * S, 0.008 * S, 0.004 * S],
        8, 6, { capEnds: true }
      );
      const dripMesh = makeMesh(`${prefix}_wax_drip_${d + 1}`, dripGeo, matWax);
      candleHolder.add(dripMesh);
      dripGeo.dispose();
    }

    const wickH = 0.022 * S;
    const wickGeo = makeLatheProfile([
      [0, candleH - 0.018 * S],
      [0.0032 * S, candleH - 0.016 * S],
      [0.0024 * S, candleH + wickH],
      [0, candleH + wickH + 0.002 * S]
    ], 6);
    const wickMesh = makeMesh(`${prefix}_wick`, wickGeo, matWick, false);
    candleHolder.add(wickMesh);
    wickGeo.dispose();

    const flameH = (isHero ? 0.095 : 0.072) * S;
    const rFlame = (isHero ? 0.024 : 0.018) * S;
    const flameBaseY = candleH + wickH - 0.005 * S;
    const flameGeo = makeLatheProfile([
      [0, flameBaseY],
      [rFlame * 0.78, flameBaseY + flameH * 0.16],
      [rFlame, flameBaseY + flameH * 0.34],
      [rFlame * 0.68, flameBaseY + flameH * 0.64],
      [rFlame * 0.24, flameBaseY + flameH * 0.88],
      [0, flameBaseY + flameH]
    ], lodSeg(12, 8));
    const flameMesh = makeMesh(`${prefix}_flame`, flameGeo, matFlame, false);
    candleHolder.add(flameMesh);
    flameGeo.dispose();

    return grp;
  };

  // ---- Central Hero Candle ----
  const centralCandle = markNamedPart(addCandleAssembly(
    animGroup, 'hero_candle', [0, L.shaftTopY, 0], L.rPanHero, L.rHeroCandle, L.heroCandleH, true
  ));

  // ---- Secondary: Radial Wrought-Iron Candelabra Arms & Branch Candles ----
  const armsGroup = markNamedPart(makeGroup('candelabra_branches'));
  animGroup.add(armsGroup);

  const armAngleOffset = L.armCount % 2 === 0 ? Math.PI / L.armCount : Math.PI / 2;
  const branchEndpoints = [];

  for (let i = 0; i < L.armCount; i++) {
    const ang = armAngleOffset + (i * Math.PI * 2) / L.armCount;
    const cs = Math.cos(ang);
    const sn = Math.sin(ang);

    const armPts = [
      [cs * (L.rShaft * 0.9), L.hubY + 0.012 * S, sn * (L.rShaft * 0.9)],
      [cs * (L.branchSpan * 0.38), L.hubY - 0.075 * S, sn * (L.branchSpan * 0.38)],
      [cs * (L.branchSpan * 0.78), L.hubY - 0.035 * S, sn * (L.branchSpan * 0.78)],
      [cs * L.branchSpan, L.branchTopY - 0.045 * S, sn * L.branchSpan],
      [cs * L.branchSpan, L.branchTopY - 0.010 * S, sn * L.branchSpan]
    ];
    const armGeo = makeTaperedTube(
      armPts,
      [0.018 * S, 0.016 * S, 0.014 * S, 0.013 * S, 0.016 * S],
      lodSeg(18, 12), lodSeg(8, 6),
      { profile: 'd_trim', aspect: 1.25, capEnds: true }
    );
    const armMesh = makeMesh(`branch_arm_${i + 1}`, armGeo, matIron);
    armsGroup.add(armMesh);
    armGeo.dispose();

    // Under-arm gothic volute reinforcement strut
    const volutePts = [
      [cs * (L.rShaft * 0.85), L.hubY - 0.16 * S, sn * (L.rShaft * 0.85)],
      [cs * (L.branchSpan * 0.34), L.hubY - 0.17 * S, sn * (L.branchSpan * 0.34)],
      [cs * (L.branchSpan * 0.56), L.hubY - 0.08 * S, sn * (L.branchSpan * 0.56)],
      [cs * (L.branchSpan * 0.62), L.hubY - 0.048 * S, sn * (L.branchSpan * 0.62)]
    ];
    const voluteGeo = makeTaperedTube(
      volutePts,
      [0.012 * S, 0.011 * S, 0.010 * S, 0.009 * S],
      lodSeg(12, 8), 6,
      { profile: 'round', capEnds: true }
    );
    const voluteMesh = makeMesh(`branch_volute_${i + 1}`, voluteGeo, matTrim);
    armsGroup.add(voluteMesh);
    voluteGeo.dispose();

    const tipPos = [cs * L.branchSpan, L.branchTopY, sn * L.branchSpan];
    branchEndpoints.push({ ang, pos: tipPos });
    const hVar = L.branchCandleH * (0.86 + rand() * 0.24);
    addCandleAssembly(armsGroup, `branch_${i + 1}`, tipPos, L.rPanBranch, L.rBranchCandle, hVar, false);
  }

  // ---- Structure Toggle: Ornate Gothic Tracery Crown Ring, Finials & Draped Chains ----
  if (L.hasGothicCrown) {
    const crownGroup = markNamedPart(makeGroup('gothic_crown_gallery'));
    animGroup.add(crownGroup);

    const crownY = L.hubY + 0.025 * S;
    const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.012 * S, 8, lodSeg(24, 16));
    const crownRing = makeMesh('crown_gallery_ring', crownRingGeo, matTrim);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, crownY, 0);
    crownGroup.add(crownRing);
    crownRingGeo.dispose();

    const finialPts = [
      [-0.018 * S, 0.0],
      [0.018 * S, 0.0],
      [0.022 * S, 0.036 * S],
      [0.008 * S, 0.072 * S],
      [0.0, 0.095 * S],
      [-0.008 * S, 0.072 * S],
      [-0.022 * S, 0.036 * S]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      finialPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1, cornerRadius: 0.003 * S }
    ));

    const finialCount = 6;
    for (let f = 0; f < finialCount; f++) {
      const fa = (f * Math.PI * 2) / finialCount;
      const fx = Math.cos(fa) * L.rCrown;
      const fz = Math.sin(fa) * L.rCrown;

      const finial = makeMesh(`crown_finial_${f + 1}`, finialGeo, matIron);
      finial.position.set(fx, crownY + 0.004 * S, fz);
      finial.rotation.y = -fa + Math.PI / 2;
      crownGroup.add(finial);

      makeStrutBetween(
        `crown_spoke_${f + 1}`,
        [0, crownY - 0.012 * S, 0],
        [fx, crownY, fz],
        0.008 * S, matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: crownGroup }
      );
    }
    finialGeo.dispose();

    // Draped gothic swag chains between adjacent branches
    if (branchEndpoints.length >= 2) {
      for (let i = 0; i < branchEndpoints.length; i++) {
        const aNode = branchEndpoints[i];
        const bNode = branchEndpoints[(i + 1) % branchEndpoints.length];
        const pA = [aNode.pos[0] * 0.92, aNode.pos[1] - 0.025 * S, aNode.pos[2] * 0.92];
        const pB = [bNode.pos[0] * 0.92, bNode.pos[1] - 0.025 * S, bNode.pos[2] * 0.92];
        const midX = (pA[0] + pB[0]) * 0.5;
        const midZ = (pA[2] + pB[2]) * 0.5;
        const sagY = Math.min(pA[1], pB[1]) - 0.095 * S;
        const chainPts = [
          pA,
          [pA[0] * 0.72 + midX * 0.28, pA[1] * 0.45 + sagY * 0.55, pA[2] * 0.72 + midZ * 0.28],
          [midX, sagY, midZ],
          [pB[0] * 0.72 + midX * 0.28, pB[1] * 0.45 + sagY * 0.55, pB[2] * 0.72 + midZ * 0.28],
          pB
        ];
        const chainGeo = makeTaperedTube(chainPts, 0.0055 * S, 10, 6, { capEnds: true });
        const chainMesh = makeMesh(`crown_swag_chain_${i + 1}`, chainGeo, matTrim);
        crownGroup.add(chainMesh);
        chainGeo.dispose();
      }
    }
  }

  // ---- Sockets & Analytical Colliders ----
  const apexY = L.shaftTopY + L.heroCandleH + 0.115 * S;
  addSocket('top_stack', centralCandle, [0, L.heroCandleH + 0.115 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('slot_1', animGroup, [-0.15 * S, L.plinthY, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0.15 * S, L.plinthY, 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_stand_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthY * 0.5 + 0.04 * S, 0],
    halfExtents: [L.rPlinthBot, L.plinthY * 0.5 + 0.04 * S, L.rPlinthBot],
    layer: 'prop'
  });
  addCollider({
    name: 'col_stand_column',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, (L.plinthY + apexY) * 0.5, 0],
    radius: Math.max(0.14 * S, L.branchSpan * 0.65),
    height: Math.max(0.4 * S, apexY - L.plinthY),
    axis: 'y',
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