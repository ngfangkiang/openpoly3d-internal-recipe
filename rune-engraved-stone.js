// Asset: rune_engraved_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'rune_engraved_stone',
  name: 'Rune Engraved Stone',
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
  affordances: ['placeable_floor', 'arcane_trigger', 'waypoint_marker', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rune', 'stone', 'monolith', 'arcane', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ritual approach zone for player interaction or ground runes',
    top_stack: 'Apex crest or crystal focal anchor for status VFX or spirit flames',
    slot_1: 'Front plinth offering ledge for small relics, candles, or ritual tomes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_granite',
      options: ['nordic_granite', 'obsidian_crypt', 'mossy_druid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stoneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.45,
      step: 0.05
    },
    hasIronBandsAndCrystal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasMossAndCairn: {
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
      label: 'Nordic Rune Monolith',
      values: {
        colorway: 'nordic_granite',
        accentColor: '',
        stoneHeight: 1.85,
        hasIronBandsAndCrystal: true,
        hasMossAndCairn: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Weathered Waystone',
      values: {
        colorway: 'mossy_druid',
        accentColor: '',
        stoneHeight: 1.35,
        hasIronBandsAndCrystal: false,
        hasMossAndCairn: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Obsidian Obelisk',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        stoneHeight: 2.45,
        hasIronBandsAndCrystal: true,
        hasMossAndCairn: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Night Runestone',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#00E5FF',
        stoneHeight: 1.95,
        hasIronBandsAndCrystal: true,
        hasMossAndCairn: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Druid Grove Standing Stone',
      values: {
        colorway: 'mossy_druid',
        accentColor: '#FF9E2C',
        stoneHeight: 1.70,
        hasIronBandsAndCrystal: false,
        hasMossAndCairn: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arcane_ritual_brazier',
    'dungeon_stone_altar',
    'glowing_mana_crystal',
    'ancient_stone_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_granite', 'obsidian_crypt', 'mossy_druid'], 'nordic_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 1.35, 2.45, 1.85);
  const hasIronBandsAndCrystal = options.hasIronBandsAndCrystal !== undefined ? Boolean(options.hasIronBandsAndCrystal) : true;
  const hasMossAndCairn = options.hasMossAndCairn !== undefined ? Boolean(options.hasMossAndCairn) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, hasIronBandsAndCrystal, hasMossAndCairn, nightMode, scale: scaleVal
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
    nordic_granite: {
      stone: '#7A828E',
      plinth: '#545B66',
      trim: '#9BA3AF',
      iron: '#363D47',
      brass: '#D4A24C',
      moss: '#467F48',
      rune: '#00E5FF',
      wax: '#EDE3CC',
      flame: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#424754',
      plinth: '#2E323D',
      trim: '#626B7C',
      iron: '#262B33',
      brass: '#C99646',
      moss: '#3A5E4B',
      rune: '#FF3B6B',
      wax: '#DDD2BE',
      flame: '#FF9E2C'
    },
    mossy_druid: {
      stone: '#7E857A',
      plinth: '#596154',
      trim: '#9EA698',
      iron: '#434A42',
      brass: '#C8A458',
      moss: '#56A846',
      rune: '#4CE07A',
      wax: '#F2E7CE',
      flame: '#FFAE34'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_granite;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPlinthLower = 0.62 * S;
  const plinthLowerH = 0.14 * S;
  const rPlinthUpper = 0.48 * S;
  const plinthUpperH = 0.11 * S;
  const plinthTopY = plinthLowerH + plinthUpperH;
  const ledgeW = 0.44 * S;
  const ledgeH = 0.12 * S;
  const ledgeD = 0.24 * S;
  const ledgeZ = rPlinthUpper + ledgeD * 0.34;
  const ledgeTopY = plinthLowerH + ledgeH;

  const monoH = stoneHeight * S;
  const monoBaseW = 0.68 * S;
  const monoTopW = 0.42 * S;
  const monoD = 0.30 * S;
  const monoEmbed = 0.04 * S;
  const monoBaseY = plinthTopY - monoEmbed;
  const monoTopY = monoBaseY + monoH;

  const tabletW = monoBaseW * 0.62;
  const tabletH = monoH * 0.56;
  const tabletD = 0.052 * S;
  const tabletRecess = 0.020 * S;
  const tabletCenterY = monoBaseY + monoH * 0.48;
  const backTabletW = monoBaseW * 0.46;
  const backTabletH = monoH * 0.38;
  const backTabletD = 0.044 * S;
  const backTabletRecess = 0.016 * S;
  const backTabletCenterY = monoBaseY + monoH * 0.46;

  const crystalY = monoTopY + 0.19 * S;
  const apexTopY = hasIronBandsAndCrystal ? crystalY + 0.17 * S : monoTopY + 0.08 * S;

  const L = strictLayout({
    S,
    rPlinthLower,
    plinthLowerH,
    rPlinthUpper,
    plinthUpperH,
    plinthTopY,
    ledgeW,
    ledgeH,
    ledgeD,
    ledgeZ,
    ledgeTopY,
    monoH,
    monoBaseW,
    monoTopW,
    monoD,
    monoEmbed,
    monoBaseY,
    monoTopY,
    tabletW,
    tabletH,
    tabletD,
    tabletRecess,
    tabletCenterY,
    backTabletW,
    backTabletH,
    backTabletD,
    backTabletRecess,
    backTabletCenterY,
    crystalY,
    apexTopY,
    hasIronBandsAndCrystal,
    hasMossAndCairn
  });

  const matStoneMain = makeMat('mat_rune_stone_main', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStonePlinth = makeMat('mat_rune_stone_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneTrim = makeMat('mat_rune_stone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_rune_moss', 'cloth_accent', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.0
  });
  const matWax = makeMat('mat_candle_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02
  });
  const matRuneGlow = makeMat('mat_rune_emissive', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matCandleFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: pal.flame,
    roughness: 0.16,
    metalness: 0.05,
    emissive: pal.flame,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: pal.flame,
    dayEmissiveIntensity: 0.35,
    nightEmissive: pal.flame,
    nightEmissiveIntensity: 1.65
  });

  const drawFrontRuneCanvas = (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(38, 43, 52, 0.92)';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(165, 176, 192, 0.55)';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.strokeStyle = '#E6F9FF';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    const cx = w * 0.5;
    const cy = h * 0.34;
    const rRing = w * 0.24;
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rRing, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rRing * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rRing * 1.18);
    ctx2d.lineTo(cx, h * 0.88);
    ctx2d.moveTo(cx - rRing * 0.72, cy - rRing * 0.22);
    ctx2d.lineTo(cx, cy - rRing * 0.85);
    ctx2d.lineTo(cx + rRing * 0.72, cy - rRing * 0.22);
    ctx2d.moveTo(cx - rRing * 0.65, cy + rRing * 0.30);
    ctx2d.lineTo(cx, cy + rRing * 0.86);
    ctx2d.lineTo(cx + rRing * 0.65, cy + rRing * 0.30);
    ctx2d.stroke();

    const glyphRows = [0.64, 0.73, 0.82];
    ctx2d.lineWidth = 7;
    for (const [idx, ry] of glyphRows.entries()) {
      const yPos = h * ry;
      const span = w * (0.20 - idx * 0.03);
      ctx2d.beginPath();
      ctx2d.moveTo(cx - span, yPos - 14);
      ctx2d.lineTo(cx, yPos + 10);
      ctx2d.lineTo(cx + span, yPos - 14);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#E6F9FF';
    for (const [dx, dy] of [[-0.31, 0.14], [0.31, 0.14], [-0.31, 0.86], [0.31, 0.86]]) {
      ctx2d.beginPath();
      ctx2d.arc(cx + w * dx, h * dy, 9, 0, Math.PI * 2);
      ctx2d.fill();
    }
  };

  const matFrontRuneDecal = makeCanvasDecal('mat_front_rune_decal', drawFrontRuneCanvas, {
    width: 256,
    height: 512,
    tint: runeHex,
    roughness: 0.42,
    metalness: 0.08,
    transparent: false,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matBackRuneDecal = makeCanvasDecal('mat_back_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(38, 43, 52, 0.92)';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(160, 170, 185, 0.5)';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.strokeStyle = '#E6F9FF';
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, h * 0.16);
    ctx2d.lineTo(cx + w * 0.24, cy);
    ctx2d.lineTo(cx, h * 0.84);
    ctx2d.lineTo(cx - w * 0.24, cy);
    ctx2d.closePath();
    ctx2d.moveTo(cx, h * 0.24);
    ctx2d.lineTo(cx, h * 0.76);
    ctx2d.moveTo(cx - w * 0.16, cy - h * 0.10);
    ctx2d.lineTo(cx + w * 0.16, cy + h * 0.10);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    tint: runeHex,
    roughness: 0.45,
    metalness: 0.08,
    transparent: false,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 0.95 : 0.12,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matLedgeSealDecal = makeCanvasDecal('mat_ledge_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(36, 40, 48, 0.86)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E6F9FF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.32, cy + Math.sin(a) * rOuter * 0.32);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.78, cy + Math.sin(a) * rOuter * 0.78);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.32, 0, Math.PI * 2);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    tint: runeHex,
    clipCircle: true,
    roughness: 0.42,
    metalness: 0.10,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_granite;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_rune_stone_main) matByName.mat_rune_stone_main.color.set(p.stone);
    if (matByName.mat_rune_stone_plinth) matByName.mat_rune_stone_plinth.color.set(p.plinth);
    if (matByName.mat_rune_stone_trim) matByName.mat_rune_stone_trim.color.set(p.trim);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_rune_moss) matByName.mat_rune_moss.color.set(p.moss);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_rune_emissive) {
      matByName.mat_rune_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_rune_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_emissive, gHex, 1.55);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_candle_flame, p.flame, 0.35);
      setNightEmissive(matByName.mat_candle_flame, p.flame, 1.65);
    }
    if (matByName.mat_front_rune_decal) {
      matByName.mat_front_rune_decal.color.set(gHex);
      setDayEmissive(matByName.mat_front_rune_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_front_rune_decal, gHex, 1.15);
    }
    if (matByName.mat_back_rune_decal) {
      matByName.mat_back_rune_decal.color.set(gHex);
      setDayEmissive(matByName.mat_back_rune_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_back_rune_decal, gHex, 0.95);
    }
    if (matByName.mat_ledge_seal_decal) {
      matByName.mat_ledge_seal_decal.color.set(gHex);
      setDayEmissive(matByName.mat_ledge_seal_decal, gHex, 0.14);
      setNightEmissive(matByName.mat_ledge_seal_decal, gHex, 1.05);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthLowerGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(makeOctagonPts(L.rPlinthLower), L.plinthLowerH, 0.020 * S, {
      axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2
    })
  ));
  const plinthLower = markNamedPart(makeMesh('plinth_lower_tier', plinthLowerGeo, matStonePlinth));
  plinthLower.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLower);
  plinthLowerGeo.dispose();

  const plinthUpperGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(makeOctagonPts(L.rPlinthUpper), L.plinthUpperH + 0.014 * S, 0.018 * S, {
      axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2
    })
  ));
  const plinthUpper = markNamedPart(makeMesh('plinth_upper_tier', plinthUpperGeo, matStoneTrim));
  plinthUpper.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.007 * S, 0);
  animGroup.add(plinthUpper);
  plinthUpperGeo.dispose();

  const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ledgeW, L.ledgeH, L.ledgeD, 0.018 * S, 2, 2.6, 0.94));
  const offeringLedge = markNamedPart(makeMesh('plinth_offering_ledge', ledgeGeo, matStoneTrim));
  offeringLedge.position.set(0, L.plinthLowerH + L.ledgeH * 0.5 - 0.008 * S, L.ledgeZ);
  animGroup.add(offeringLedge);
  ledgeGeo.dispose();

  const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.018 * S, 2, 2.5, 0.88));
  for (const [idx, angDeg] of [45, 135, 225, 315].entries()) {
    const a = (angDeg * Math.PI) / 180;
    const dist = L.rPlinthUpper * 0.96;
    const blk = makeMesh(`plinth_corner_block_${idx + 1}`, cornerBlockGeo, matStonePlinth);
    blk.position.set(Math.cos(a) * dist, L.plinthLowerH + 0.065 * S, Math.sin(a) * dist);
    blk.rotation.y = -a + Math.PI * 0.25;
    animGroup.add(blk);
  }
  cornerBlockGeo.dispose();

  const halfBaseW = L.monoBaseW * 0.5;
  const halfMidW = L.monoBaseW * 0.44;
  const halfTopW = L.monoTopW * 0.5;
  const monoPts = [
    [-halfBaseW, 0],
    [halfBaseW, 0],
    [halfMidW, L.monoH * 0.46],
    [halfTopW, L.monoH * 0.84],
    [halfTopW * 0.42, L.monoH * 0.96],
    [0.03 * S, L.monoH],
    [-halfTopW * 0.55, L.monoH * 0.93],
    [-halfTopW * 1.04, L.monoH * 0.80],
    [-halfMidW * 1.02, L.monoH * 0.42]
  ];
  const monoGeo = bakeConvexEdgeHighlight(makeFaceted(
    makeBeveledExtrude(monoPts, L.monoD, 0.032 * S, {
      axis: 'z', cornerRadius: 0.026 * S, bevelSegments: 2
    })
  ));
  const monolithMesh = markNamedPart(makeMesh('monolith_body', monoGeo, matStoneMain));
  monolithMesh.position.set(0, L.monoBaseY, 0);
  animGroup.add(monolithMesh);
  monoGeo.dispose();

  const frontTabletGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.tabletW, L.tabletH, L.tabletD, 0.036 * S, L.tabletRecess, 0.010 * S, { upAxis: '+z' })
  );
  const frontTablet = markNamedPart(makeMesh('front_rune_tablet', frontTabletGeo, matStoneTrim));
  frontTablet.position.set(0, L.tabletCenterY, L.monoD * 0.5 + L.tabletD * 0.5 - 0.012 * S);
  animGroup.add(frontTablet);
  frontTabletGeo.dispose();

  const backTabletGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.backTabletW, L.backTabletH, L.backTabletD, 0.030 * S, L.backTabletRecess, 0.009 * S, { upAxis: '-z' })
  );
  const backTablet = markNamedPart(makeMesh('back_rune_tablet', backTabletGeo, matStoneTrim));
  backTablet.position.set(0, L.backTabletCenterY, -(L.monoD * 0.5 + L.backTabletD * 0.5 - 0.012 * S));
  animGroup.add(backTablet);
  backTabletGeo.dispose();

  for (const [side, sgn, hRatio] of [['l', 1, 0.44], ['r', -1, 0.36]]) {
    const bH = L.monoH * hRatio;
    const buttressPts = [
      [0, 0],
      [0.14 * S, 0],
      [0.11 * S, bH * 0.58],
      [0.03 * S, bH],
      [0, bH * 0.94]
    ];
    const bGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeBeveledExtrude(buttressPts, L.monoD * 0.62, 0.016 * S, {
        axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
      })
    ));
    const buttress = markNamedPart(makeMesh(`side_buttress_${side}`, bGeo, matStonePlinth));
    buttress.position.set(sgn * (halfBaseW - 0.035 * S), L.monoBaseY, 0);
    if (sgn < 0) buttress.rotation.y = Math.PI;
    animGroup.add(buttress);
    bGeo.dispose();
  }

  const keystoneGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.monoTopW * 0.62, 0.11 * S, L.monoD * 0.86, 0.018 * S, 2, 2.5, 1.12)
  );
  const crownKeystone = markNamedPart(makeMesh('crown_keystone', keystoneGeo, matStoneTrim));
  crownKeystone.position.set(0.01 * S, L.monoTopY - 0.015 * S, 0);
  crownKeystone.rotation.z = -0.04;
  animGroup.add(crownKeystone);
  keystoneGeo.dispose();

  const frontRecessZ = frontTablet.position.z + L.tabletD * 0.5 - L.tabletRecess;
  const focusGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const focusGem = markNamedPart(makeMesh('rune_inlay_core_gem', focusGemGeo, matRuneGlow, false));
  focusGem.scale.set(0.75, 1.35, 0.55);
  focusGem.position.set(0, L.tabletCenterY + L.tabletH * 0.16, frontRecessZ + 0.012 * S);
  animGroup.add(focusGem);
  focusGemGeo.dispose();

  const inlayBarHGeo = makeRoundedBox(L.tabletW * 0.36, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  const inlayBarVGeo = makeRoundedBox(0.018 * S, L.tabletH * 0.18, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const [idx, by] of [[1, L.tabletCenterY + L.tabletH * 0.34], [2, L.tabletCenterY - L.tabletH * 0.34]]) {
    const hBar = makeMesh(`rune_inlay_bar_h_${idx}`, inlayBarHGeo, matRuneGlow, false);
    hBar.position.set(0, by, frontRecessZ + 0.006 * S);
    animGroup.add(hBar);
  }
  for (const [idx, bx] of [[1, -L.tabletW * 0.28], [2, L.tabletW * 0.28]]) {
    const vBar = makeMesh(`rune_inlay_bar_v_${idx}`, inlayBarVGeo, matRuneGlow, false);
    vBar.position.set(bx, L.tabletCenterY + L.tabletH * 0.16, frontRecessZ + 0.006 * S);
    animGroup.add(vBar);
  }
  inlayBarHGeo.dispose();
  inlayBarVGeo.dispose();

  const rStud = 0.022 * S;
  const studGeo = makeLatheProfile(
    [[0, 0], [rStud, 0], [rStud * 0.85, 0.012 * S], [rStud * 0.42, 0.020 * S], [0, 0.022 * S]],
    10
  );
  for (const [idx, sx, sy] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const stud = makeMesh(`tablet_stud_${idx}`, studGeo, matBrass);
    stud.rotation.x = Math.PI * 0.5;
    stud.position.set(
      sx * (L.tabletW * 0.5 - 0.018 * S),
      L.tabletCenterY + sy * (L.tabletH * 0.5 - 0.018 * S),
      frontTablet.position.z + L.tabletD * 0.5 - 0.002 * S
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  mountSurfaceDecal('front_rune_decal', frontTablet, matFrontRuneDecal, [L.tabletW - 0.080 * S, L.tabletH - 0.080 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.tabletRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('back_rune_decal', backTablet, matBackRuneDecal, [L.backTabletW - 0.068 * S, L.backTabletH - 0.068 * S], {
    face: '-z',
    insideRecess: true,
    recessDepth: L.backTabletRecess,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('ledge_seal_decal', offeringLedge, matLedgeSealDecal, [0.16 * S, 0.16 * S], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0.06 * S, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasIronBandsAndCrystal) {
    const lowerBandY = L.monoBaseY + L.monoH * 0.15;
    const upperBandY = L.monoBaseY + L.monoH * 0.80;
    const lowerBandW = L.monoBaseW * 0.98 + 0.032 * S;
    const upperBandW = L.monoTopW * 1.12 + 0.032 * S;
    const bandD = L.monoD + 0.036 * S;
    const bandH = 0.056 * S;

    const lowerBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowerBandW, bandH, bandD, 0.010 * S, 1, 2.8));
    const lowerBand = markNamedPart(makeMesh('iron_band_lower', lowerBandGeo, matIron));
    lowerBand.position.set(0, lowerBandY, 0);
    animGroup.add(lowerBand);
    lowerBandGeo.dispose();

    const upperBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(upperBandW, bandH * 0.92, bandD, 0.010 * S, 1, 2.8));
    const upperBand = markNamedPart(makeMesh('iron_band_upper', upperBandGeo, matIron));
    upperBand.position.set(0, upperBandY, 0);
    animGroup.add(upperBand);
    upperBandGeo.dispose();

    const rRivet = 0.013 * S;
    const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
    for (const [bTag, by, bw] of [['low', lowerBandY, lowerBandW], ['up', upperBandY, upperBandW]]) {
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const rv = makeMesh(`iron_rivet_${bTag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
          rv.position.set(sx * (bw * 0.5 - 0.045 * S), by, sz * (bandD * 0.5 + 0.004 * S));
          animGroup.add(rv);
        }
      }
    }
    rivetGeo.dispose();

    const shackleGeo = new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 12);
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const anchorPos = [sgn * (L.rPlinthUpper * 0.84), L.plinthTopY + 0.010 * S, 0.04 * S];
      const bandPos = [sgn * (lowerBandW * 0.48), lowerBandY, 0.02 * S];
      const shackle = makeMesh(`plinth_shackle_${side}`, shackleGeo, matIron);
      shackle.position.set(anchorPos[0], anchorPos[1], anchorPos[2]);
      shackle.rotation.y = Math.PI * 0.5;
      animGroup.add(shackle);

      makeStrutBetween(`iron_anchor_chain_${side}`, anchorPos, bandPos, [0.014 * S, 0.012 * S], matIron, {
        embed: 0.022 * S,
        radialSeg: 8,
        parent: animGroup
      });
    }
    shackleGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
      const prongPts = [
        [sgn * 0.06 * S, L.monoTopY - 0.02 * S, 0],
        [sgn * 0.14 * S, L.monoTopY + 0.07 * S, 0],
        [sgn * 0.12 * S, L.crystalY + 0.04 * S, 0],
        [sgn * 0.075 * S, L.crystalY + 0.11 * S, 0]
      ];
      const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.020 * S, 0.017 * S, 0.013 * S, 0.008 * S], 10, 6));
      const prong = markNamedPart(makeMesh(`iron_apex_prong_${side}`, prongGeo, matIron));
      animGroup.add(prong);
      prongGeo.dispose();
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
    }));

    const rCrystal = 0.068 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeLatheProfile(
        [[0, -0.13 * S], [rCrystal * 0.72, -0.04 * S], [rCrystal, 0.02 * S], [rCrystal * 0.62, 0.09 * S], [0, 0.15 * S]],
        6
      )
    ));
    const crystalMesh = markNamedPart(makeMesh('apex_rune_crystal', crystalGeo, matRuneGlow, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const orbitRingGeo = new THREE.TorusGeometry(0.115 * S, 0.009 * S, 8, 20);
    const orbitRing = makeMesh('apex_rune_orbit_ring', orbitRingGeo, matBrass, false);
    orbitRing.rotation.set(Math.PI * 0.36, 0.25, 0.32);
    orbitRing.userData.allowFloat = true;
    corePivot.add(orbitRing);
    orbitRingGeo.dispose();
  }

  if (L.hasMossAndCairn) {
    const mossSpecs = [
      ['moss_pad_shoulder_l', 0.105 * S, [halfBaseW * 0.88, L.monoBaseY + L.monoH * 0.42, 0.03 * S], [1.1, 0.42, 0.92], 11],
      ['moss_pad_plinth_r', 0.120 * S, [-L.rPlinthUpper * 0.66, L.plinthTopY - 0.008 * S, 0.22 * S], [1.25, 0.32, 0.88], 23],
      ['moss_pad_rear_top', 0.095 * S, [-0.08 * S, L.monoTopY - 0.03 * S, -L.monoD * 0.34], [1.15, 0.38, 0.78], 37]
    ];
    for (const [mName, rMoss, pos, scl, mSeed] of mossSpecs) {
      const mGeo = makeSmoothBlob(rMoss, {
        wSeg: 10, hSeg: 7, amp: 0.14, freq: 3.2, scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: mSeed
      });
      const mMesh = makeMesh(mName, mGeo, matMoss);
      mMesh.position.set(pos[0], pos[1], pos[2]);
      mMesh.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
      animGroup.add(mMesh);
      mGeo.dispose();
    }

    const cairnSpecs = [
      ['cairn_stone_1', 0.088 * S, [L.rPlinthUpper * 0.74, L.plinthLowerH + 0.036 * S, 0.34 * S], [1.2, 0.62, 0.95], 51],
      ['cairn_stone_2', 0.056 * S, [L.rPlinthUpper * 0.74, L.plinthLowerH + 0.092 * S, 0.34 * S], [1.1, 0.58, 0.90], 63],
      ['cairn_stone_3', 0.078 * S, [-L.rPlinthUpper * 0.78, L.plinthLowerH + 0.032 * S, -0.28 * S], [1.15, 0.56, 1.05], 79],
      ['cairn_stone_4', 0.068 * S, [L.rPlinthUpper * 0.42, L.plinthLowerH + 0.028 * S, -0.44 * S], [1.08, 0.52, 0.92], 91]
    ];
    for (const [cName, rCairn, pos, scl, cSeed] of cairnSpecs) {
      const cGeo = bakeConvexEdgeHighlight(makeFaceted(
        makeSmoothBlob(rCairn, {
          wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.6, scaleX: scl[0], scaleY: scl[1], scaleZ: scl[2], seed: cSeed
        })
      ));
      const cMesh = makeMesh(cName, cGeo, matStonePlinth);
      cMesh.position.set(pos[0], pos[1], pos[2]);
      cMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
      animGroup.add(cMesh);
      cGeo.dispose();
    }

    const candleX = -0.14 * S;
    const candleZ = L.ledgeZ + 0.01 * S;
    const rCandle = 0.028 * S;
    const candleH = 0.11 * S;
    const candleBaseGeo = makeLatheProfile(
      [[0, 0], [rCandle * 1.55, 0], [rCandle * 1.35, 0.012 * S], [rCandle * 1.05, 0.020 * S], [0, 0.020 * S]],
      10
    );
    const candleBase = makeMesh('offering_candle_saucer', candleBaseGeo, matBrass);
    candleBase.position.set(candleX, L.ledgeTopY - 0.008 * S, candleZ);
    animGroup.add(candleBase);
    candleBaseGeo.dispose();

    const candleBodyGeo = makeLatheProfile(
      [[0, 0], [rCandle, 0], [rCandle * 0.94, candleH * 0.72], [rCandle * 0.86, candleH], [0, candleH - 0.006 * S]],
      10
    );
    const candleBody = markNamedPart(makeMesh('offering_candle_body', candleBodyGeo, matWax));
    candleBody.position.set(candleX, L.ledgeTopY + 0.008 * S, candleZ);
    animGroup.add(candleBody);
    candleBodyGeo.dispose();

    const flameGeo = makeLatheProfile(
      [[0, 0], [0.014 * S, 0.014 * S], [0.011 * S, 0.032 * S], [0, 0.052 * S]],
      8
    );
    const candleFlame = makeMesh('offering_candle_flame', flameGeo, matCandleFlame, false);
    candleFlame.position.set(candleX, L.ledgeTopY + 0.008 * S + candleH, candleZ);
    animGroup.add(candleFlame);
    flameGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, 0, L.rPlinthLower + 0.18 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.apexTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0.06 * S, L.ledgeTopY - 0.004 * S, L.ledgeZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider([plinthLower, plinthUpper, offeringLedge], {
    name: 'col_stone_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monolithMesh, frontTablet, backTablet], {
    name: 'col_monolith_body',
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