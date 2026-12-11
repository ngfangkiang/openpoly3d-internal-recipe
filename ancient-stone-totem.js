// Asset: ancient_stone_totem | Pack: mesoamerican_ruins | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'ancient_stone_totem',
  name: 'Ancient Stone Totem',
  pack: 'mesoamerican_ruins',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_monolith', 'night_glow_runes', 'offering_altar', 'customizable_colorway'],
  sceneTags: ['totem', 'ancient', 'stone', 'ruins', 'mesoamerican', 'monolith', 'shrine', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ritual approach at base of steps for kneeling NPCs or ground runes',
    offering_slot: 'Upper plinth step altar for placing relic pickups, bowls, or candles',
    roof_mount: 'Top center of totem capstone for spirit VFX or perched companions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'moss_basalt',
      options: ['moss_basalt', 'sun_sandstone', 'obsidian_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    hasSideWingsAndBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownCrystal: {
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
      label: 'Mossy Jungle Totem',
      values: {
        colorway: 'moss_basalt',
        accentColor: '',
        totemHeight: 2.8,
        hasSideWingsAndBraziers: true,
        hasCrownCrystal: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: {
        colorway: 'sun_sandstone',
        accentColor: '',
        totemHeight: 2.2,
        hasSideWingsAndBraziers: false,
        hasCrownCrystal: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Temple Monolith',
      values: {
        colorway: 'obsidian_jade',
        accentColor: '',
        totemHeight: 3.6,
        hasSideWingsAndBraziers: true,
        hasCrownCrystal: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Rune Totem',
      values: {
        colorway: 'obsidian_jade',
        accentColor: '#00E5FF',
        totemHeight: 3.0,
        hasSideWingsAndBraziers: true,
        hasCrownCrystal: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wingless Sun Obelisk',
      values: {
        colorway: 'sun_sandstone',
        accentColor: '#FF9E2C',
        totemHeight: 3.2,
        hasSideWingsAndBraziers: false,
        hasCrownCrystal: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'stepped_temple_altar',
    'carved_stone_brazier',
    'jungle_vine_archway',
    'jade_serpent_idol'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    drawCivilizationMotif, registerStyleUpdater, markNamedPart, addSocket,
    addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['moss_basalt', 'sun_sandstone', 'obsidian_jade'], 'moss_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 2.2, 3.6, 2.8);
  const hasSideWingsAndBraziers = options.hasSideWingsAndBraziers !== undefined ? Boolean(options.hasSideWingsAndBraziers) : true;
  const hasCrownCrystal = options.hasCrownCrystal !== undefined ? Boolean(options.hasCrownCrystal) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasSideWingsAndBraziers, hasCrownCrystal, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'nature_structure',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    moss_basalt: {
      stone: '#737B84',
      stoneDark: '#4D545E',
      moss: '#4D9644',
      gold: '#D4A24C',
      jade: '#2E9B7D',
      rune: '#00E5FF',
      decalBg: '#3D444D'
    },
    sun_sandstone: {
      stone: '#C69F6E',
      stoneDark: '#8F6A43',
      moss: '#6A9440',
      gold: '#E3B248',
      jade: '#2D8A7B',
      rune: '#FF9E2C',
      decalBg: '#6B4C2D'
    },
    obsidian_jade: {
      stone: '#484E5C',
      stoneDark: '#2E333E',
      moss: '#3A7D56',
      gold: '#DCA848',
      jade: '#25B88E',
      rune: '#3CF2B8',
      decalBg: '#232833'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.moss_basalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const plinth1H = 0.20 * S;
  const plinth2H = 0.16 * S;
  const plinthTopY = plinth1H + plinth2H - 0.012 * S;
  const crownCapH = 0.14 * S;
  const shaftTotalH = Math.max(1.40 * S, (totemHeight - 0.50) * S);
  const tier1H = shaftTotalH * 0.36;
  const tier2H = shaftTotalH * 0.34;
  const tier3H = shaftTotalH * 0.30;
  const collarH = 0.085 * S;

  const t1BaseY = plinthTopY - 0.014 * S;
  const t1TopY = t1BaseY + tier1H;
  const t2BaseY = t1TopY + collarH * 0.65;
  const t2TopY = t2BaseY + tier2H;
  const t3BaseY = t2TopY + collarH * 0.65;
  const t3TopY = t3BaseY + tier3H;
  const crownBaseY = t3TopY - 0.012 * S;
  const crownTopY = crownBaseY + crownCapH;

  const L = strictLayout({
    S,
    smooth: roleProfile.smoothness || 2.45,
    plinth1W: 1.66 * S,
    plinth1D: 1.54 * S,
    plinth1H,
    plinth2W: 1.24 * S,
    plinth2D: 1.14 * S,
    plinth2H,
    plinthTopY,
    w1: 0.86 * S,
    d1: 0.76 * S,
    tier1H,
    t1BaseY,
    t1TopY,
    w2: 0.76 * S,
    d2: 0.68 * S,
    tier2H,
    t2BaseY,
    t2TopY,
    w3: 0.66 * S,
    d3: 0.60 * S,
    tier3H,
    t3BaseY,
    t3TopY,
    collarH,
    crownCapH,
    crownBaseY,
    crownTopY,
    hasSideWingsAndBraziers,
    hasCrownCrystal
  });

  const matStone = makeMat('mat_totem_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.89,
    metalness: 0.02,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_totem_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matMoss = makeMat('mat_totem_moss', 'primary_surface', {
    color: pal.moss,
    roughness: 0.84,
    metalness: 0.02
  });
  const matGold = makeMat('mat_totem_gold', 'metal_hardware', {
    color: pal.gold,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matJade = makeMat('mat_totem_jade', 'secondary_trim', {
    color: pal.jade,
    roughness: 0.18,
    metalness: 0.12
  });
  const matRune = makeMat('mat_totem_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.moss_basalt;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_totem_stone) matByName.mat_totem_stone.color.set(p.stone);
    if (matByName.mat_totem_stone_dark) matByName.mat_totem_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_totem_moss) matByName.mat_totem_moss.color.set(p.moss);
    if (matByName.mat_totem_gold) matByName.mat_totem_gold.color.set(p.gold);
    if (matByName.mat_totem_jade) matByName.mat_totem_jade.color.set(p.jade);
    if (matByName.mat_totem_rune) {
      matByName.mat_totem_rune.color.set(rColor);
      setDayEmissive(matByName.mat_totem_rune, rColor, 0.24);
      setNightEmissive(matByName.mat_totem_rune, rColor, 1.55);
    }
  });

  const plinthNodes = [];
  const shaftNodes = [];

  // ---- 1. Stepped Ceremonial Plinth ----
  const plinth1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth1W, L.plinth1H, L.plinth1D, 0.045 * S, 2, L.smooth, 0.94));
  const plinth1 = markNamedPart(makeMesh('totem_plinth_base', plinth1Geo, matStoneDark));
  plinth1.position.set(0, L.plinth1H * 0.5, 0);
  animGroup.add(plinth1);
  plinthNodes.push(plinth1);
  plinth1Geo.dispose();

  const plinth2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinth2W, L.plinth2H, L.plinth2D, 0.036 * S, 2, L.smooth, 0.93));
  const plinth2 = markNamedPart(makeMesh('totem_plinth_tier', plinth2Geo, matStone));
  plinth2.position.set(0, L.plinth1H + L.plinth2H * 0.5 - 0.012 * S, 0);
  animGroup.add(plinth2);
  plinthNodes.push(plinth2);
  plinth2Geo.dispose();

  const step1Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.68 * S, 0.11 * S, 0.26 * S, 0.022 * S, 2, 2.5));
  const step1 = makeMesh('totem_front_step_low', step1Geo, matStone);
  step1.position.set(0, 0.055 * S, L.plinth1D * 0.5 + 0.08 * S);
  animGroup.add(step1);
  plinthNodes.push(step1);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.10 * S, 0.22 * S, 0.020 * S, 2, 2.5));
  const step2 = makeMesh('totem_front_step_high', step2Geo, matStoneDark);
  step2.position.set(0, L.plinth1H - 0.015 * S, L.plinth2D * 0.5 + 0.07 * S);
  animGroup.add(step2);
  plinthNodes.push(step2);
  step2Geo.dispose();

  const bollardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.19 * S, 0.16 * S, 0.024 * S, 2, 2.5, 0.86));
  const bollardCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.032 * S, 0.14 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bx = sx * (L.plinth1W * 0.5 - 0.15 * S);
      const bz = sz * (L.plinth1D * 0.5 - 0.15 * S);
      const b = makeMesh(`plinth_bollard_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardGeo, matStoneDark);
      b.position.set(bx, L.plinth1H + 0.08 * S, bz);
      animGroup.add(b);
      const bc = makeMesh(`plinth_bollard_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bollardCapGeo, matGold);
      bc.position.set(bx, L.plinth1H + 0.18 * S, bz);
      animGroup.add(bc);
    }
  }
  bollardGeo.dispose();
  bollardCapGeo.dispose();

  // ---- 2. Tier 1: Lower Jaguar Guardian Mask ----
  const t1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.w1, L.tier1H, L.d1, 0.055 * S, 2, L.smooth, 0.92));
  const t1Mesh = markNamedPart(makeMesh('totem_tier1_jaguar', t1Geo, matStone));
  t1Mesh.position.set(0, L.t1BaseY + L.tier1H * 0.5, 0);
  animGroup.add(t1Mesh);
  shaftNodes.push(t1Mesh);
  t1Geo.dispose();

  const t1BrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w1 * 0.82, 0.11 * S, 0.14 * S, 0.026 * S, 2, 2.4));
  const t1Brow = makeMesh('tier1_brow_ridge', t1BrowGeo, matStoneDark);
  t1Brow.position.set(0, L.t1BaseY + L.tier1H * 0.72, L.d1 * 0.46 + 0.03 * S);
  t1Brow.rotation.x = 0.12;
  animGroup.add(t1Brow);
  t1BrowGeo.dispose();

  const eyeSocketGeo = makeRecessedPanel(0.18 * S, 0.13 * S, 0.07 * S, 0.026 * S, 0.042 * S, 0.010 * S);
  const eyePupilGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
  for (const sx of [-1, 1]) {
    const es = makeMesh(`tier1_eye_socket_${sx > 0 ? 'l' : 'r'}`, eyeSocketGeo, matStoneDark);
    es.position.set(sx * 0.18 * S, L.t1BaseY + L.tier1H * 0.57, L.d1 * 0.46 + 0.025 * S);
    es.rotation.z = sx * -0.10;
    animGroup.add(es);

    const ep = makeMesh(`tier1_eye_rune_${sx > 0 ? 'l' : 'r'}`, eyePupilGeo, matRune, false);
    ep.position.set(sx * 0.18 * S, L.t1BaseY + L.tier1H * 0.57, L.d1 * 0.46 + 0.045 * S);
    ep.scale.set(1.2, 0.75, 0.7);
    animGroup.add(ep);
  }
  eyeSocketGeo.dispose();

  const nose1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, -0.09 * S], [0.08 * S, -0.09 * S], [0.05 * S, 0.09 * S], [-0.05 * S, 0.09 * S]],
    0.09 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.015 * S, bevelSegments: 2 }
  ));
  const nose1 = makeMesh('tier1_nose_bridge', nose1Geo, matStoneDark);
  nose1.position.set(0, L.t1BaseY + L.tier1H * 0.46, L.d1 * 0.48 + 0.02 * S);
  animGroup.add(nose1);
  nose1Geo.dispose();

  const jawGeo = makeRecessedPanel(L.w1 * 0.64, 0.18 * S, 0.09 * S, 0.032 * S, 0.055 * S, 0.012 * S);
  const jaw = makeMesh('tier1_mouth_recess', jawGeo, matStoneDark);
  jaw.position.set(0, L.t1BaseY + L.tier1H * 0.24, L.d1 * 0.47 + 0.022 * S);
  animGroup.add(jaw);
  jawGeo.dispose();

  const fangGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.036 * S], [0.024 * S, 0.036 * S], [0, -0.042 * S]],
    0.038 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (const [fi, fx, fy, rotZ] of [
    [1, -0.15 * S, 0.036 * S, 0],
    [2, 0.15 * S, 0.036 * S, 0],
    [3, -0.07 * S, -0.036 * S, Math.PI],
    [4, 0.07 * S, -0.036 * S, Math.PI]
  ]) {
    const f = makeMesh(`tier1_fang_${fi}`, fangGeo, matGold);
    f.position.set(fx, L.t1BaseY + L.tier1H * 0.24 + fy, L.d1 * 0.47 + 0.044 * S);
    f.rotation.z = rotZ;
    animGroup.add(f);
  }
  fangGeo.dispose();

  const t1BackGeo = makeRecessedPanel(L.w1 * 0.62, L.tier1H * 0.62, 0.07 * S, 0.045 * S, 0.035 * S, 0.012 * S);
  const t1Back = makeMesh('tier1_back_relief', t1BackGeo, matStoneDark);
  t1Back.position.set(0, L.t1BaseY + L.tier1H * 0.5, -(L.d1 * 0.47 + 0.018 * S));
  t1Back.rotation.y = Math.PI;
  animGroup.add(t1Back);
  t1BackGeo.dispose();

  // ---- Divider Collar 1 ----
  const collar1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.w1 * 1.05, L.collarH, L.d1 * 1.05, 0.022 * S, 2, 2.5));
  const collar1 = markNamedPart(makeMesh('totem_collar_lower', collar1Geo, matStoneDark));
  collar1.position.set(0, L.t1TopY + L.collarH * 0.32, 0);
  animGroup.add(collar1);
  collar1Geo.dispose();

  const collar1TrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w1 * 1.08, 0.028 * S, L.d1 * 1.08, 0.008 * S, 1, 2.8));
  const collar1Trim = makeMesh('totem_collar_lower_gold', collar1TrimGeo, matGold);
  collar1Trim.position.set(0, L.t1TopY + L.collarH * 0.32, 0);
  animGroup.add(collar1Trim);
  collar1TrimGeo.dispose();

  // ---- 3. Tier 2: Middle Serpent / Rune Guardian Mask ----
  const t2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.w2, L.tier2H, L.d2, 0.050 * S, 2, L.smooth, 0.93));
  const t2Mesh = markNamedPart(makeMesh('totem_tier2_serpent', t2Geo, matStone));
  t2Mesh.position.set(0, L.t2BaseY + L.tier2H * 0.5, 0);
  animGroup.add(t2Mesh);
  shaftNodes.push(t2Mesh);
  t2Geo.dispose();

  const t2BrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.068 * S, 0.09 * S, 0.018 * S, 2, 2.5));
  const t2EyeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.06 * S, 0.018 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const tb = makeMesh(`tier2_brow_${sx > 0 ? 'l' : 'r'}`, t2BrowGeo, matStoneDark);
    tb.position.set(sx * 0.16 * S, L.t2BaseY + L.tier2H * 0.78, L.d2 * 0.46 + 0.025 * S);
    tb.rotation.z = sx * 0.22;
    animGroup.add(tb);

    const te = makeMesh(`tier2_eye_jade_${sx > 0 ? 'l' : 'r'}`, t2EyeGeo, matJade);
    te.position.set(sx * 0.15 * S, L.t2BaseY + L.tier2H * 0.65, L.d2 * 0.46 + 0.022 * S);
    te.rotation.z = sx * 0.14;
    animGroup.add(te);

    const tr = makeMesh(`tier2_eye_rune_${sx > 0 ? 'l' : 'r'}`, eyePupilGeo, matRune, false);
    tr.position.set(sx * 0.15 * S, L.t2BaseY + L.tier2H * 0.65, L.d2 * 0.46 + 0.048 * S);
    tr.scale.set(0.65, 1.05, 0.55);
    animGroup.add(tr);
  }
  t2BrowGeo.dispose();
  t2EyeGeo.dispose();

  const runeTabletGeo = makeRecessedPanel(L.w2 * 0.58, L.tier2H * 0.42, 0.08 * S, 0.032 * S, 0.038 * S, 0.012 * S);
  const runeTablet = markNamedPart(makeMesh('tier2_rune_tablet', runeTabletGeo, matStoneDark));
  runeTablet.position.set(0, L.t2BaseY + L.tier2H * 0.32, L.d2 * 0.47 + 0.032 * S);
  animGroup.add(runeTablet);
  runeTabletGeo.dispose();

  const matHieroglyph = makeCanvasDecal('mat_totem_hieroglyph_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: pal.decalBg,
      primaryColor: pal.gold,
      accentColor: runeHex
    });
  }, {
    width: 512,
    height: 512,
    roughness: 0.42,
    metalness: 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('tier2_hieroglyph_plaque', runeTablet, matHieroglyph, [L.w2 * 0.44, L.tier2H * 0.30], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.036 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const t2BackRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w2 * 0.52, 0.075 * S, 0.07 * S, 0.016 * S, 2, 2.5));
  for (let ri = 0; ri < 3; ri++) {
    const rib = makeMesh(`tier2_back_rib_${ri + 1}`, t2BackRibGeo, matStoneDark);
    rib.position.set(0, L.t2BaseY + L.tier2H * (0.24 + ri * 0.26), -(L.d2 * 0.46 + 0.022 * S));
    animGroup.add(rib);
  }
  t2BackRibGeo.dispose();

  // ---- Divider Collar 2 ----
  const collar2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.w2 * 1.06, L.collarH, L.d2 * 1.06, 0.020 * S, 2, 2.5));
  const collar2 = markNamedPart(makeMesh('totem_collar_upper', collar2Geo, matStoneDark));
  collar2.position.set(0, L.t2TopY + L.collarH * 0.32, 0);
  animGroup.add(collar2);
  collar2Geo.dispose();

  const collar2TrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w2 * 1.09, 0.026 * S, L.d2 * 1.09, 0.008 * S, 1, 2.8));
  const collar2Trim = makeMesh('totem_collar_upper_gold', collar2TrimGeo, matGold);
  collar2Trim.position.set(0, L.t2TopY + L.collarH * 0.32, 0);
  animGroup.add(collar2Trim);
  collar2TrimGeo.dispose();

  // ---- 4. Tier 3: Upper Sky Eagle Chief Mask ----
  const t3Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.w3, L.tier3H, L.d3, 0.046 * S, 2, L.smooth, 0.91));
  const t3Mesh = markNamedPart(makeMesh('totem_tier3_eagle', t3Geo, matStone));
  t3Mesh.position.set(0, L.t3BaseY + L.tier3H * 0.5, 0);
  animGroup.add(t3Mesh);
  shaftNodes.push(t3Mesh);
  t3Geo.dispose();

  const beakGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.09 * S], [0.16 * S, 0.04 * S], [0.19 * S, -0.09 * S], [0.09 * S, -0.05 * S], [0, -0.08 * S]],
    0.13 * S, 0.016 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const beak = markNamedPart(makeMesh('tier3_eagle_beak', beakGeo, matGold));
  beak.position.set(0, L.t3BaseY + L.tier3H * 0.44, L.d3 * 0.44);
  animGroup.add(beak);
  beakGeo.dispose();

  const t3BrowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w3 * 0.86, 0.09 * S, 0.12 * S, 0.022 * S, 2, 2.4));
  const t3Brow = makeMesh('tier3_brow_crest', t3BrowGeo, matStoneDark);
  t3Brow.position.set(0, L.t3BaseY + L.tier3H * 0.76, L.d3 * 0.46 + 0.024 * S);
  animGroup.add(t3Brow);
  t3BrowGeo.dispose();

  for (const sx of [-1, 1]) {
    const e3 = makeMesh(`tier3_eye_rune_${sx > 0 ? 'l' : 'r'}`, eyePupilGeo, matRune, false);
    e3.position.set(sx * 0.14 * S, L.t3BaseY + L.tier3H * 0.60, L.d3 * 0.46 + 0.032 * S);
    e3.scale.set(1.1, 0.85, 0.7);
    animGroup.add(e3);
  }
  eyePupilGeo.dispose();

  const rSpool = 0.095 * S;
  const spoolGeo = makeLatheProfile([
    [0, 0],
    [rSpool * 0.65, 0],
    [rSpool * 0.65, 0.024 * S],
    [rSpool, 0.036 * S],
    [rSpool, 0.068 * S],
    [rSpool * 0.58, 0.072 * S],
    [0, 0.072 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const sp = makeMesh(`tier3_ear_spool_${sx > 0 ? 'l' : 'r'}`, spoolGeo, matGold);
    sp.position.set(sx * (L.w3 * 0.46), L.t3BaseY + L.tier3H * 0.50, 0);
    sp.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(sp);
  }
  spoolGeo.dispose();

  const t3BackSpineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -L.tier3H * 0.36], [0.09 * S, -L.tier3H * 0.22], [0.11 * S, L.tier3H * 0.18], [0, L.tier3H * 0.36]],
    0.10 * S, 0.015 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const t3BackSpine = makeMesh('tier3_back_crest', t3BackSpineGeo, matStoneDark);
  t3BackSpine.position.set(0, L.t3BaseY + L.tier3H * 0.50, -(L.d3 * 0.44));
  t3BackSpine.rotation.y = Math.PI;
  animGroup.add(t3BackSpine);
  t3BackSpineGeo.dispose();

  // ---- 5. Carved Capstone & Optional Headdress + Levitating Arcane Crystal ----
  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.w3 * 1.18, L.crownCapH, L.d3 * 1.18, 0.030 * S, 2, 2.5, 1.06));
  const crownCap = markNamedPart(makeMesh('totem_crown_cap', crownCapGeo, matStoneDark));
  crownCap.position.set(0, L.crownBaseY + L.crownCapH * 0.5, 0);
  animGroup.add(crownCap);
  shaftNodes.push(crownCap);
  crownCapGeo.dispose();

  const matTopCompass = makeCanvasDecal('mat_totem_top_seal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: pal.decalBg,
      primaryColor: pal.gold,
      accentColor: runeHex
    });
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.22, clipCircle: true });
  mountSurfaceDecal('totem_crown_top_seal', crownCap, matTopCompass, [L.w3 * 0.72, L.w3 * 0.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (L.hasCrownCrystal) {
    const plumeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.055 * S, 0], [0.055 * S, 0], [0.075 * S, 0.28 * S], [0, 0.38 * S], [-0.075 * S, 0.28 * S]],
      0.065 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    for (let pi = -2; pi <= 2; pi++) {
      const ang = pi * 0.26;
      const pl = makeMesh(`crown_plume_${pi + 3}`, plumeGeo, pi % 2 === 0 ? matStone : matJade);
      pl.position.set(Math.sin(ang) * 0.24 * S, L.crownTopY - 0.02 * S, -L.d3 * 0.36);
      pl.rotation.set(-0.18, 0, -ang);
      animGroup.add(pl);
    }
    plumeGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.24 * S, 0.055 * S, 0.012 * S, 1, 2.6, 0.78));
    for (let ki = 0; ki < 4; ki++) {
      const a = (ki * Math.PI * 0.5) + Math.PI * 0.25;
      const pr = makeMesh(`crown_cradle_prong_${ki + 1}`, prongGeo, matGold);
      pr.position.set(Math.cos(a) * 0.16 * S, L.crownTopY + 0.09 * S, Math.sin(a) * 0.16 * S);
      pr.rotation.set(-Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24);
      animGroup.add(pr);
    }
    prongGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY + 0.26 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.7 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.115 * S, 0)));
    const crystal = markNamedPart(makeMesh('totem_crown_crystal', crystalGeo, matRune, false));
    crystal.scale.set(0.85, 1.55, 0.85);
    crystal.userData.allowFloat = true;
    corePivot.add(crystal);
    crystalGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(0.17 * S, 0.014 * S, 8, 20);
    const haloRing = makeMesh('totem_crown_halo', haloRingGeo, matGold, false);
    haloRing.rotation.x = Math.PI * 0.5;
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();
  }

  // ---- 6. Optional Carved Stone Side Wings & Flanking Ritual Braziers ----
  if (L.hasSideWingsAndBraziers) {
    const wingMainGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-0.04 * S, -0.18 * S],
        [0.44 * S, -0.10 * S],
        [0.54 * S, 0.16 * S],
        [0.36 * S, 0.26 * S],
        [0.18 * S, 0.20 * S],
        [-0.04 * S, 0.18 * S]
      ],
      0.11 * S, 0.018 * S, { axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2 }
    ));
    const wingTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [0.04 * S, -0.10 * S],
        [0.36 * S, -0.04 * S],
        [0.42 * S, 0.12 * S],
        [0.24 * S, 0.15 * S],
        [0.04 * S, 0.10 * S]
      ],
      0.135 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const wMain = markNamedPart(makeMesh(`totem_stone_wing_${sx > 0 ? 'l' : 'r'}`, wingMainGeo, matStone));
      wMain.position.set(sx * (L.w2 * 0.44), L.t2BaseY + L.tier2H * 0.52, -0.02 * S);
      if (sx < 0) wMain.rotation.y = Math.PI;
      animGroup.add(wMain);

      const wTrim = makeMesh(`totem_wing_inlay_${sx > 0 ? 'l' : 'r'}`, wingTrimGeo, matGold);
      wTrim.position.set(sx * (L.w2 * 0.44), L.t2BaseY + L.tier2H * 0.52, -0.02 * S);
      if (sx < 0) wTrim.rotation.y = Math.PI;
      animGroup.add(wTrim);
    }
    wingMainGeo.dispose();
    wingTrimGeo.dispose();

    const rBrazier = 0.145 * S;
    const brazierGeo = makeLatheProfile([
      [0, 0],
      [rBrazier * 0.78, 0],
      [rBrazier * 0.68, 0.06 * S],
      [rBrazier * 0.48, 0.14 * S],
      [rBrazier * 0.96, 0.24 * S],
      [rBrazier, 0.30 * S],
      [rBrazier * 0.78, 0.30 * S],
      [rBrazier * 0.62, 0.22 * S],
      [0, 0.22 * S]
    ], 14);
    const emberGeo = makeSmoothBlob(rBrazier * 0.62, {
      wSeg: 10, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.0, scaleY: 0.45, scaleZ: 1.0, seed: 19
    });
    const brazierRimGeo = new THREE.TorusGeometry(rBrazier * 0.94, 0.014 * S, 8, 18);
    const brazierX = L.plinth1W * 0.5 - 0.20 * S;
    const brazierZ = L.plinth1D * 0.26;
    for (const sx of [-1, 1]) {
      const bzMesh = markNamedPart(makeMesh(`ritual_brazier_${sx > 0 ? 'l' : 'r'}`, brazierGeo, matStoneDark));
      bzMesh.position.set(sx * brazierX, L.plinth1H - 0.012 * S, brazierZ);
      animGroup.add(bzMesh);

      const rim = makeMesh(`ritual_brazier_rim_${sx > 0 ? 'l' : 'r'}`, brazierRimGeo, matGold);
      rim.position.set(sx * brazierX, L.plinth1H + 0.285 * S, brazierZ);
      rim.rotation.x = Math.PI * 0.5;
      animGroup.add(rim);

      const emb = makeMesh(`ritual_brazier_embers_${sx > 0 ? 'l' : 'r'}`, emberGeo, matRune, false);
      emb.position.set(sx * brazierX, L.plinth1H + 0.235 * S, brazierZ);
      animGroup.add(emb);
    }
    brazierGeo.dispose();
    emberGeo.dispose();
    brazierRimGeo.dispose();
  }

  // ---- 7. Hero Asymmetry: Vinyl Moss Cushions, Creeping Vine & Offering Tablet ----
  const mossConfigs = [
    { name: 'moss_plinth_corner_l', pos: [L.plinth2W * 0.44, L.plinth1H + 0.06 * S, -L.plinth2D * 0.34], r: 0.16 * S, sx: 1.35, sy: 0.62, sz: 1.15, seed: 3 },
    { name: 'moss_collar1_edge_r', pos: [-L.w1 * 0.44, L.t1TopY + L.collarH * 0.72, L.d1 * 0.26], r: 0.11 * S, sx: 1.25, sy: 0.55, sz: 1.05, seed: 11 },
    { name: 'moss_collar2_edge_l', pos: [L.w2 * 0.42, L.t2TopY + L.collarH * 0.70, -L.d2 * 0.24], r: 0.10 * S, sx: 1.2, sy: 0.52, sz: 1.1, seed: 23 },
    { name: 'moss_step_tuft_r', pos: [-0.42 * S, L.plinth1H + 0.02 * S, L.plinth1D * 0.42], r: 0.11 * S, sx: 1.3, sy: 0.50, sz: 0.95, seed: 31 }
  ];
  for (const mc of mossConfigs) {
    const mGeo = makeSmoothBlob(mc.r, { wSeg: 10, hSeg: 7, amp: 0.14, freq: 2.6, scaleX: mc.sx, scaleY: mc.sy, scaleZ: mc.sz, seed: mc.seed });
    const mMesh = makeMesh(mc.name, mGeo, matMoss);
    mMesh.position.set(mc.pos[0], mc.pos[1], mc.pos[2]);
    mMesh.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    animGroup.add(mMesh);
    mGeo.dispose();
  }

  const vinePts = [
    [L.w1 * 0.46, L.plinthTopY - 0.01 * S, -L.d1 * 0.26],
    [L.w1 * 0.49, L.t1BaseY + L.tier1H * 0.34, -L.d1 * 0.42],
    [L.w1 * 0.24, L.t1BaseY + L.tier1H * 0.72, -(L.d1 * 0.48 + 0.015 * S)],
    [-L.w1 * 0.12, L.t1TopY + L.collarH * 0.55, -(L.d1 * 0.48 + 0.02 * S)]
  ];
  const vineGeo = makeTaperedTube(vinePts, [0.036 * S, 0.030 * S, 0.024 * S, 0.016 * S], 18, 8);
  const vineMesh = makeMesh('totem_creeping_vine', vineGeo, matMoss);
  animGroup.add(vineMesh);
  vineGeo.dispose();

  const offeringStoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.18 * S, 0.024 * S, 2, 2.4, 0.88));
  const offeringStone = makeMesh('plinth_offering_tablet', offeringStoneGeo, matStone);
  offeringStone.position.set(-L.plinth2W * 0.36, L.plinthTopY + 0.055 * S, L.plinth2D * 0.36);
  offeringStone.rotation.set(0, 0.32, 0);
  animGroup.add(offeringStone);
  offeringStoneGeo.dispose();

  makeStrutBetween(
    'totem_plinth_brace_back',
    [0, L.plinthTopY - 0.01 * S, -L.plinth2D * 0.44],
    [0, L.t1BaseY + L.tier1H * 0.30, -L.d1 * 0.44],
    [0.055 * S, 0.042 * S],
    matStoneDark,
    { parent: animGroup, embed: 0.03 * S }
  );

  // ---- 8. Sockets & Colliders ----
  addSocket('front_entry', animGroup, [0, L.plinth1H, L.plinth1D * 0.5 + 0.22 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('offering_slot', animGroup, [0, L.plinthTopY, L.plinth2D * 0.38], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY + (L.hasCrownCrystal ? 0.46 * S : 0.02 * S), 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(plinthNodes, {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(shaftNodes, {
    name: 'col_totem_shaft',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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