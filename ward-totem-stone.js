// Asset: ward_totem_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted stepped-plinth arcane ward totem stone with carved monolith drums, twin guardian horns, floating rune crystal, and optional bronze ward halo.

export const meta = {
  id: 'ward_totem_stone',
  name: 'Ward Totem Stone',
  pack: 'dungeon_pack',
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
  affordances: ['placeable_floor', 'arcane_ward', 'light_emitter', 'customizable_colorway'],
  sceneTags: ['dungeon', 'ward', 'totem', 'stone', 'rune', 'magic', 'shrine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex anchor above the ward crystal for floating status VFX or magical beacons',
    slot_1: 'Front stone offering ledge on the plinth for candles, relics, or small pickups',
    slot_2: 'Upper-left iron ring bracket on the stone collar for hanging charms or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'obsidian_crypt', 'sandstone_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    totemHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.65,
      max: 2.75,
      step: 0.1
    },
    hasWardRing: {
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
      label: 'Mossy Granite Ward',
      values: { colorway: 'mossy_granite', accentColor: '', totemHeight: 2.15, hasWardRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: { colorway: 'sandstone_relic', accentColor: '', totemHeight: 1.65, hasWardRing: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Obsidian Monolith',
      values: { colorway: 'obsidian_crypt', accentColor: '', totemHeight: 2.75, hasWardRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Night Ward',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', totemHeight: 2.25, hasWardRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sun-Baked Pillar Totem',
      values: { colorway: 'sandstone_relic', accentColor: '#FF9E2C', totemHeight: 2.45, hasWardRing: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_rune_brazier',
    'dungeon_stone_pedestal',
    'ancient_offering_bowl',
    'runic_boundary_obelisk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'obsidian_crypt', 'sandstone_relic'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const totemHeight = clamp(options.totemHeight, 1.65, 2.75, 2.15);
  const hasWardRing = options.hasWardRing !== undefined ? Boolean(options.hasWardRing) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, totemHeight, hasWardRing, nightMode, scale: scaleVal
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
    mossy_granite:   { stone: '#7C858F', dark: '#545C66', iron: '#383F48', brass: '#D4A24C', moss: '#4E8F47', scroll: '#DFC9A1', rune: '#00E5FF' },
    obsidian_crypt:  { stone: '#464C59', dark: '#2E333E', iron: '#2A2F38', brass: '#BFA054', moss: '#3B665A', scroll: '#C8B89A', rune: '#FF3B6B' },
    sandstone_relic: { stone: '#C4A57B', dark: '#947551', iron: '#4B4138', brass: '#DDA84B', moss: '#6B8B46', scroll: '#EAD9B8', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = totemHeight * S;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.13 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.56 * S;
  const rPlinthTop = 0.43 * S;

  const usableShaftH = totalH - plinthTopY;
  const drum1H = usableShaftH * 0.30;
  const drum2H = usableShaftH * 0.32;
  const neckH = usableShaftH * 0.09;
  const hornH = usableShaftH * 0.29;

  const drum1W = 0.52 * S;
  const drum1D = 0.44 * S;
  const drum2W = 0.44 * S;
  const drum2D = 0.37 * S;
  const shoulderW = 0.54 * S;
  const shoulderD = 0.40 * S;

  const drum1BaseY = plinthTopY;
  const drum2BaseY = drum1BaseY + drum1H;
  const collarUpperY = drum2BaseY + drum2H;
  const crownBaseY = collarUpperY + neckH;
  const coreCenterY = crownBaseY + hornH * 0.50;
  const totemTopY = crownBaseY + hornH;

  const shelfW = 0.34 * S;
  const shelfH = 0.11 * S;
  const shelfD = 0.22 * S;
  const shelfCenterZ = rPlinthTop * 0.86 + shelfD * 0.32;
  const shelfTopY = plinthBotH + shelfH;

  const rCore = 0.095 * S;
  const coreH = hornH * 0.62;
  const rRing = 0.34 * S;
  const rRivet = 0.014 * S;

  const L = strictLayout({
    S, totalH, plinthBotH, plinthTopH, plinthTopY, rPlinthBot, rPlinthTop,
    drum1H, drum2H, neckH, hornH,
    drum1W, drum1D, drum2W, drum2D, shoulderW, shoulderD,
    drum1BaseY, drum2BaseY, collarUpperY, crownBaseY, coreCenterY, totemTopY,
    shelfW, shelfH, shelfD, shelfCenterZ, shelfTopY,
    rCore, coreH, rRing, rRivet, hasWardRing
  });

  const matStone = makeMat('mat_ward_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_ward_stone_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_ward_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_ward_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matMoss = makeMat('mat_ward_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.80, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matScroll = makeMat('mat_ward_scroll', 'wood_natural', {
    color: pal.scroll, roughness: 0.72, metalness: 0.02,
    microTexture: true, microKind: 'leather'
  });
  const matRuneGlow = makeMat('mat_ward_rune_glow', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFrontRuneDecal = makeCanvasDecal('mat_ward_front_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.08);
    ctx2d.lineTo(w * 0.5, h * 0.92);
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.78, h * 0.36);
    ctx2d.lineTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.22, h * 0.36);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.24, h * 0.66);
    ctx2d.lineTo(w * 0.5, h * 0.56);
    ctx2d.lineTo(w * 0.76, h * 0.66);
    ctx2d.moveTo(w * 0.30, h * 0.82);
    ctx2d.lineTo(w * 0.5, h * 0.72);
    ctx2d.lineTo(w * 0.70, h * 0.82);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.35, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 512, roughness: 0.18, metalness: 0.10,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.30 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.30,
    nightUseAccent: true
  });

  const matBackSealDecal = makeCanvasDecal('mat_ward_back_seal_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.78, h * 0.66);
    ctx2d.lineTo(w * 0.22, h * 0.66);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.11, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.20, metalness: 0.12,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_ward_stone) matByName.mat_ward_stone.color.set(p.stone);
    if (matByName.mat_ward_stone_dark) matByName.mat_ward_stone_dark.color.set(p.dark);
    if (matByName.mat_ward_iron) matByName.mat_ward_iron.color.set(p.iron);
    if (matByName.mat_ward_brass) matByName.mat_ward_brass.color.set(p.brass);
    if (matByName.mat_ward_moss) matByName.mat_ward_moss.color.set(p.moss);
    if (matByName.mat_ward_scroll) matByName.mat_ward_scroll.color.set(p.scroll);
    if (matByName.mat_ward_rune_glow) {
      matByName.mat_ward_rune_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ward_rune_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_ward_rune_glow, gHex, 1.45);
    }
    if (matByName.mat_ward_front_rune_decal) {
      setDayEmissive(matByName.mat_ward_front_rune_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_ward_front_rune_decal, gHex, 1.30);
    }
    if (matByName.mat_ward_back_seal_decal) {
      setDayEmissive(matByName.mat_ward_back_seal_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_ward_back_seal_decal, gHex, 1.25);
    }
  });

  const makeOctagonPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const plinthGroup = makeGroup('totem_plinth_group');
  animGroup.add(plinthGroup);

  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot), L.plinthBotH, 0.022 * S,
    { axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2 }
  ));
  const plinthBot = markNamedPart(makeMesh('totem_plinth_base', plinthBotGeo, matStoneDark));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  plinthGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop), L.plinthTopH + 0.015 * S, 0.018 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const plinthTop = markNamedPart(makeMesh('totem_plinth_dais', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.005 * S, 0);
  plinthGroup.add(plinthTop);
  plinthTopGeo.dispose();

  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, L.shelfH, L.shelfD, 0.018 * S, 2, 2.4, 0.94));
  const offeringShelf = markNamedPart(makeMesh('totem_offering_ledge', shelfGeo, matStone));
  offeringShelf.position.set(0, L.plinthBotH + L.shelfH * 0.5 - 0.006 * S, L.shelfCenterZ);
  plinthGroup.add(offeringShelf);
  shelfGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.11 * S, 0.24 * S, 0.14 * S, 0.016 * S, 1, 2.2, 0.76)));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const buttress = makeMesh(`totem_plinth_buttress_${i + 1}`, buttressGeo, matStoneDark);
    buttress.position.set(Math.cos(a) * (L.rPlinthTop * 0.88), L.plinthBotH + 0.09 * S, Math.sin(a) * (L.rPlinthTop * 0.88));
    buttress.rotation.y = -a + Math.PI / 2;
    plinthGroup.add(buttress);
  }
  buttressGeo.dispose();

  const mossTuftGeo = makeSmoothBlob(0.085 * S, { wSeg: 10, hSeg: 7, amp: 0.16, freq: 3.4, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.05, seed: 11 });
  const mossSpots = [
    [-L.rPlinthTop * 0.72, L.plinthTopY - 0.01 * S, L.rPlinthTop * 0.42, 0.14],
    [L.rPlinthTop * 0.68, L.plinthBotH + 0.01 * S, -L.rPlinthTop * 0.50, -0.35],
    [-L.drum1W * 0.44, L.drum2BaseY - 0.01 * S, -L.drum1D * 0.34, 0.22]
  ];
  for (const [mi, [mx, my, mz, mRot]] of mossSpots.entries()) {
    const moss = makeMesh(`totem_moss_tuft_${mi + 1}`, mossTuftGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = mRot;
    moss.scale.setScalar(0.85 + mi * 0.12);
    plinthGroup.add(moss);
  }
  mossTuftGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.072 * S, { wSeg: 7, hSeg: 5, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.62, scaleZ: 0.95, seed: 29 })));
  const pebble1 = makeMesh('totem_base_pebble_1', pebbleGeo, matStone);
  pebble1.position.set(L.rPlinthBot * 0.76, 0.042 * S, L.rPlinthBot * 0.46);
  pebble1.rotation.set(0.04, 0.6, -0.03);
  plinthGroup.add(pebble1);
  const pebble2 = makeMesh('totem_base_pebble_2', pebbleGeo, matStoneDark);
  pebble2.position.set(L.rPlinthBot * 0.88, 0.032 * S, L.rPlinthBot * 0.26);
  pebble2.scale.setScalar(0.72);
  pebble2.rotation.set(-0.03, 1.4, 0.05);
  plinthGroup.add(pebble2);
  pebbleGeo.dispose();

  const shaftGroup = makeGroup('totem_shaft_group');
  animGroup.add(shaftGroup);

  const drum1Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.drum1W, L.drum1H + 0.025 * S, L.drum1D, 0.036 * S, 2, 2.35, 0.90));
  const drum1Mesh = markNamedPart(makeMesh('totem_lower_drum', drum1Geo, matStone));
  drum1Mesh.position.set(0, L.drum1BaseY + L.drum1H * 0.5 - 0.008 * S, 0);
  shaftGroup.add(drum1Mesh);
  drum1Geo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drum2W * 1.09, 0.068 * S, L.drum2D * 1.09, 0.016 * S, 2, 2.5));
  const midCollar = markNamedPart(makeMesh('totem_mid_iron_band', midCollarGeo, matIron));
  midCollar.position.set(0, L.drum2BaseY, 0);
  shaftGroup.add(midCollar);
  midCollarGeo.dispose();

  const drum2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.drum2W, L.drum2H + 0.024 * S, L.drum2D, 0.032 * S, 2, 2.35, 0.92));
  const drum2Mesh = markNamedPart(makeMesh('totem_upper_drum', drum2Geo, matStone));
  drum2Mesh.position.set(0, L.drum2BaseY + L.drum2H * 0.5, 0);
  shaftGroup.add(drum2Mesh);
  drum2Geo.dispose();

  const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderW, L.neckH + 0.022 * S, L.shoulderD, 0.024 * S, 2, 2.4, 1.08));
  const shoulderMesh = markNamedPart(makeMesh('totem_crown_collar', shoulderGeo, matStoneDark));
  shoulderMesh.position.set(0, L.collarUpperY + L.neckH * 0.5, 0);
  shaftGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const upperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shoulderW * 1.04, 0.056 * S, L.shoulderD * 1.05, 0.014 * S, 2, 2.6));
  const upperBand = makeMesh('totem_upper_iron_band', upperBandGeo, matIron);
  upperBand.position.set(0, L.collarUpperY + L.neckH * 0.16, 0);
  shaftGroup.add(upperBand);
  upperBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetBands = [
    { y: L.drum2BaseY, hw: L.drum2W * 0.545, hd: L.drum2D * 0.545, tag: 'mid' },
    { y: L.collarUpperY + L.neckH * 0.16, hw: L.shoulderW * 0.52, hd: L.shoulderD * 0.525, tag: 'top' }
  ];
  for (const band of rivetBands) {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const rvF = makeMesh(`totem_rivet_${band.tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
        rvF.position.set(sx * band.hw * 0.72, band.y, sz * (band.hd + 0.004 * S));
        shaftGroup.add(rvF);
      }
      const rvS = makeMesh(`totem_rivet_${band.tag}_side_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rvS.position.set(sx * (band.hw + 0.004 * S), band.y, 0);
      shaftGroup.add(rvS);
    }
  }
  rivetGeo.dispose();

  const rearSpineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.drum1H + L.drum2H - 0.06 * S, 0.048 * S, 0.012 * S, 2, 2.6));
  const rearSpine = markNamedPart(makeMesh('totem_rear_brace', rearSpineGeo, matIron));
  rearSpine.position.set(0, L.drum1BaseY + (L.drum1H + L.drum2H) * 0.5, -(L.drum2D * 0.5 + 0.014 * S));
  shaftGroup.add(rearSpine);
  rearSpineGeo.dispose();

  const hornPts = [
    [-0.075 * S, 0],
    [0.068 * S, 0],
    [0.095 * S, L.hornH * 0.36],
    [0.052 * S, L.hornH * 0.82],
    [-0.018 * S, L.hornH],
    [-0.064 * S, L.hornH * 0.72],
    [-0.048 * S, L.hornH * 0.34]
  ];
  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hornPts, 0.145 * S, 0.018 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const horn = markNamedPart(makeMesh(`totem_guardian_horn_${sx > 0 ? 'l' : 'r'}`, hornGeo, matStone));
    horn.position.set(sx * (L.shoulderW * 0.36), L.crownBaseY - 0.025 * S, 0);
    horn.rotation.y = sx > 0 ? 0 : Math.PI;
    horn.rotation.z = sx * (0.04 + (rand() - 0.5) * 0.02);
    shaftGroup.add(horn);
  }
  hornGeo.dispose();

  const sideRingGeo = new THREE.TorusGeometry(0.048 * S, 0.012 * S, 8, 16);
  const sideRingL = markNamedPart(makeMesh('totem_talisman_ring_l', sideRingGeo, matBrass));
  sideRingL.rotation.y = Math.PI / 2;
  sideRingL.position.set(L.shoulderW * 0.5 + 0.028 * S, L.collarUpperY + L.neckH * 0.16, 0);
  shaftGroup.add(sideRingL);
  sideRingGeo.dispose();

  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const sx of [-1, 1]) {
    const pip = makeMesh(`totem_shoulder_rune_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matRuneGlow, false);
    pip.position.set(sx * (L.shoulderW * 0.36), L.crownBaseY + L.hornH * 0.24, 0.072 * S);
    shaftGroup.add(pip);
  }
  pipGeo.dispose();

  mountSurfaceDecal('totem_front_rune_glyph', drum2Mesh, matFrontRuneDecal, [L.drum2W * 0.58, L.drum2H * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  mountSurfaceDecal('totem_back_ward_seal', drum1Mesh, matBackSealDecal, [L.drum1W * 0.44, L.drum1W * 0.44], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.032, bobHz: 0.8 }
  }));

  const coreProfile = [
    [0, -L.coreH * 0.5],
    [L.rCore * 0.62, -L.coreH * 0.24],
    [L.rCore, 0],
    [L.rCore * 0.72, L.coreH * 0.28],
    [0, L.coreH * 0.5]
  ];
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(coreProfile, 6)));
  const coreMesh = markNamedPart(makeMesh('totem_ward_crystal', coreGeo, matRuneGlow, false));
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const cageGeo = new THREE.TorusGeometry(L.rCore * 1.42, 0.011 * S, 8, 16);
  const cageA = makeMesh('totem_core_cage_a', cageGeo, matBrass);
  cageA.rotation.set(Math.PI / 4, 0, Math.PI / 6);
  cageA.userData.allowFloat = true;
  corePivot.add(cageA);
  const cageB = makeMesh('totem_core_cage_b', cageGeo, matBrass);
  cageB.rotation.set(-Math.PI / 4, Math.PI / 2, -Math.PI / 6);
  cageB.userData.allowFloat = true;
  corePivot.add(cageB);
  cageGeo.dispose();

  if (L.hasWardRing) {
    const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -10, spinAxis: 'y' }
    }));
    const ringTiltOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.16, 0, -0.12] });

    const haloGeo = new THREE.TorusGeometry(L.rRing, 0.022 * S, 10, 28);
    const haloMesh = markNamedPart(makeMesh('totem_ward_halo_ring', haloGeo, matBrass));
    haloMesh.userData.allowFloat = true;
    ringTiltOffset.add(haloMesh);
    haloGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.024 * S, 0], [0.024 * S, 0], [0.012 * S, 0.075 * S], [0, 0.095 * S], [-0.012 * S, 0.075 * S]],
      0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }
    ));
    const ringGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      const fin = makeMesh(`totem_halo_fin_${i + 1}`, finGeo, matIron);
      fin.position.set(Math.cos(a) * (L.rRing + 0.008 * S), Math.sin(a) * (L.rRing + 0.008 * S), 0);
      fin.rotation.z = a - Math.PI / 2;
      fin.userData.allowFloat = true;
      ringTiltOffset.add(fin);

      const rg = makeMesh(`totem_halo_gem_${i + 1}`, ringGemGeo, matRuneGlow, false);
      rg.position.set(Math.cos(a + Math.PI / 4) * L.rRing, Math.sin(a + Math.PI / 4) * L.rRing, 0.022 * S);
      rg.userData.allowFloat = true;
      ringTiltOffset.add(rg);
    }
    finGeo.dispose();
    ringGemGeo.dispose();

    const cordPts = [
      [L.shoulderW * 0.5 + 0.032 * S, L.collarUpperY + L.neckH * 0.12, 0.012 * S],
      [L.shoulderW * 0.5 + 0.055 * S, L.collarUpperY - 0.09 * S, 0.024 * S],
      [L.shoulderW * 0.5 + 0.042 * S, L.collarUpperY - 0.22 * S, 0.015 * S]
    ];
    const cordGeo = makeTaperedTube(cordPts, 0.009 * S, 10, 6, { profile: 'round' });
    const cordMesh = makeMesh('totem_talisman_cord', cordGeo, matMoss);
    shaftGroup.add(cordMesh);
    cordGeo.dispose();

    const scrollGeo = makeSubdividedSheet(0.11 * S, 0.24 * S, 0.010 * S, {
      segX: 4, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.06,
      curveZ: 0.024 * S, pleatAmp: 0.006 * S, pleatCount: 1, centered: false
    });
    const scrollMesh = markNamedPart(makeMesh('totem_talisman_scroll', scrollGeo, matScroll));
    scrollMesh.position.set(L.shoulderW * 0.5 + 0.044 * S, L.collarUpperY - 0.16 * S, 0.018 * S);
    scrollMesh.rotation.set(0.06, Math.PI * 0.35, -0.08);
    shaftGroup.add(scrollMesh);
    scrollGeo.dispose();

    makeStrutBetween(
      'totem_horn_bridge_strut',
      [-L.shoulderW * 0.34, L.crownBaseY + 0.015 * S, 0],
      [L.shoulderW * 0.34, L.crownBaseY + 0.015 * S, 0],
      0.018 * S,
      matIron,
      { embed: 0.03 * S, radialSeg: 8, parent: shaftGroup }
    );
  }

  addSocket('top_stack', animGroup, [0, L.totemTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.shelfTopY, L.shelfCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.shoulderW * 0.5 + 0.045 * S, L.collarUpperY + L.neckH * 0.16, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_totem_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(shaftGroup, {
    name: 'col_totem_shaft',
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