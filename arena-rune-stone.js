// Asset: arena_rune_stone | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted stylized arena monolith with recessed glowing runes, forged iron collars,
// optional levitating arcane core (core_pivot) and chained flanking brazier pylons.

export const meta = {
  id: 'arena_rune_stone',
  name: 'Arena Rune Stone',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'arcane_beacon', 'customizable_colorway'],
  sceneTags: ['arena', 'rune', 'stone', 'obelisk', 'monolith', 'trigger', 'fantasy', 'magic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex crystal crown above the monolith for floating VFX halos or status indicators',
    front_entry: 'Front activation threshold (+Z) where players interact with the rune stone',
    slot_1: 'Left flanking plinth socket for brazier flames or relic pickups',
    slot_2: 'Right flanking plinth socket for brazier flames or relic pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_granite', 'sunforged_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    monolithHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.70,
      max: 3.10,
      step: 0.10
    },
    hasFloatingCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSidePillars: {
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
      label: 'Arcane Arena Monolith',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '',
        monolithHeight: 2.35,
        hasFloatingCrown: true,
        hasSidePillars: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Wayfinder Rune Marker',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        monolithHeight: 1.75,
        hasFloatingCrown: false,
        hasSidePillars: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Champion Obelisk',
      values: {
        colorway: 'sunforged_sandstone',
        accentColor: '',
        monolithHeight: 3.05,
        hasFloatingCrown: true,
        hasSidePillars: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Night Shrine',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '#00E5FF',
        monolithHeight: 2.45,
        hasFloatingCrown: true,
        hasSidePillars: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bound Solitary Menhir',
      values: {
        colorway: 'mossy_granite',
        accentColor: '#FF9E2C',
        monolithHeight: 2.60,
        hasFloatingCrown: true,
        hasSidePillars: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_healing_shrine',
    'arcane_portal_pad',
    'stone_brazier_stand',
    'ancient_waystone_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_granite', 'sunforged_sandstone'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const monolithHeight = clamp(options.monolithHeight, 1.70, 3.10, 2.35);
  const hasFloatingCrown = options.hasFloatingCrown !== undefined ? Boolean(options.hasFloatingCrown) : true;
  const hasSidePillars = options.hasSidePillars !== undefined ? Boolean(options.hasSidePillars) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, monolithHeight, hasFloatingCrown, hasSidePillars, nightMode, scale: scaleVal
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
    obsidian_arcane:     { stone: '#5B6270', stoneDark: '#3A404B', iron: '#353C46', brass: '#D4A24C', rune: '#00E5FF' },
    mossy_granite:       { stone: '#7C857E', stoneDark: '#525B54', iron: '#3E454A', brass: '#C69749', rune: '#46E88A' },
    sunforged_sandstone: { stone: '#B99A72', stoneDark: '#866A4A', iron: '#473D35', brass: '#E2B24E', rune: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const plinthBotH = 0.16 * S;
  const plinthTopH = 0.14 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const rPlinthBot = 0.78 * S;
  const rPlinthTop = 0.56 * S;
  const monoBaseY = plinthTopY - 0.03 * S;
  const monoH = (monolithHeight - plinthTopY) * S;
  const monoTopY = plinthTopY + monoH;
  const monoHalfW = 0.34 * S;
  const monoHalfD = 0.25 * S;
  const collarLowY = plinthTopY + monoH * 0.14;
  const collarHighY = plinthTopY + monoH * 0.74;
  const crownCenterY = monoTopY + 0.34 * S;
  const rCore = 0.13 * S;
  const rOrbitRing = 0.26 * S;
  const pillarOffsetX = rPlinthBot * 0.88;
  const pillarOffsetZ = -0.06 * S;
  const pillarLeftH = 0.86 * S;
  const pillarRightH = 0.74 * S;
  const rPillar = 0.135 * S;

  const L = strictLayout({
    S,
    plinthBotH,
    plinthTopH,
    plinthTopY,
    rPlinthBot,
    rPlinthTop,
    monoBaseY,
    monoH,
    monoTopY,
    monoHalfW,
    monoHalfD,
    collarLowY,
    collarHighY,
    crownCenterY,
    rCore,
    rOrbitRing,
    pillarOffsetX,
    pillarOffsetZ,
    pillarLeftH,
    pillarRightH,
    rPillar
  });

  const makeOctagonPts = (rx, rz) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * rx, Math.sin(a) * rz]);
    }
    return pts;
  };

  const sMonolithProfile = [
    [-0.78, -1.0],
    [0.78, -1.0],
    [1.0, -0.58],
    [1.0, 0.58],
    [0.78, 1.0],
    [-0.78, 1.0],
    [-1.0, 0.58],
    [-1.0, -0.58]
  ];

  const matStone = makeMat('mat_rune_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_rune_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_rune_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rune_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const matFrontRuneDecal = makeCanvasDecal('mat_rune_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A24D';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.5, h * 0.86);
    ctx2d.moveTo(w * 0.5, h * 0.20);
    ctx2d.lineTo(w * 0.76, h * 0.38);
    ctx2d.lineTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.24, h * 0.38);
    ctx2d.closePath();
    ctx2d.moveTo(w * 0.28, h * 0.64);
    ctx2d.lineTo(w * 0.5, h * 0.54);
    ctx2d.lineTo(w * 0.72, h * 0.64);
    ctx2d.moveTo(w * 0.34, h * 0.78);
    ctx2d.lineTo(w * 0.66, h * 0.78);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.38, 16, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 512,
    tint: runeHex,
    roughness: 0.28,
    metalness: 0.12,
    transparent: false,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBackRuneDecal = makeCanvasDecal('mat_rune_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA7B3';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, 0, Math.PI * 2);
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.5, h * 0.82);
    ctx2d.moveTo(w * 0.22, h * 0.5);
    ctx2d.lineTo(w * 0.78, h * 0.5);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    tint: runeHex,
    roughness: 0.34,
    metalness: 0.10,
    transparent: false,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matAltarSealDecal = makeCanvasDecal('mat_altar_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332A20';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.24, 0, Math.PI * 2);
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.64, h * 0.5);
    ctx2d.lineTo(w * 0.5, h * 0.86);
    ctx2d.lineTo(w * 0.36, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    tint: runeHex,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.20,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const cRune = rHex(applied.accentColor, p.rune);
    if (matByName.mat_rune_stone) matByName.mat_rune_stone.color.set(p.stone);
    if (matByName.mat_rune_stone_dark) matByName.mat_rune_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_rune_iron) matByName.mat_rune_iron.color.set(p.iron);
    if (matByName.mat_rune_brass) matByName.mat_rune_brass.color.set(p.brass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(cRune);
      setDayEmissive(matByName.mat_rune_core, cRune, 0.32);
      setNightEmissive(matByName.mat_rune_core, cRune, 1.65);
    }
    if (matByName.mat_rune_front_decal) {
      matByName.mat_rune_front_decal.color.set(cRune);
      setDayEmissive(matByName.mat_rune_front_decal, cRune, 0.28);
      setNightEmissive(matByName.mat_rune_front_decal, cRune, 1.45);
    }
    if (matByName.mat_rune_back_decal) {
      matByName.mat_rune_back_decal.color.set(cRune);
      setDayEmissive(matByName.mat_rune_back_decal, cRune, 0.18);
      setNightEmissive(matByName.mat_rune_back_decal, cRune, 1.15);
    }
    if (matByName.mat_altar_seal_decal) {
      matByName.mat_altar_seal_decal.color.set(cRune);
      setDayEmissive(matByName.mat_altar_seal_decal, cRune, 0.20);
      setNightEmissive(matByName.mat_altar_seal_decal, cRune, 1.20);
    }
  });

  const plinthBotGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot, L.rPlinthBot * 0.94),
    L.plinthBotH,
    0.022 * S,
    { axis: 'y', cornerRadius: 0.04 * S, bevelSegments: 2 }
  )));
  const plinthBotMesh = markNamedPart(makeMesh('plinth_tier_lower', plinthBotGeo, matStoneDark));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop, L.rPlinthTop * 0.92),
    L.plinthTopH,
    0.018 * S,
    { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
  )));
  const plinthTopMesh = markNamedPart(makeMesh('plinth_tier_upper', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, L.plinthBotH * 0.92, 0.28 * S, 0.022 * S, 2, 2.5));
  const frontStep = markNamedPart(makeMesh('altar_front_step', stepGeo, matStone));
  frontStep.position.set(0, L.plinthBotH * 0.46, L.rPlinthBot * 0.86);
  animGroup.add(frontStep);
  stepGeo.dispose();

  const sealDiscGeo = makeLatheProfile([
    [0, 0],
    [0.14 * S, 0],
    [0.145 * S, 0.012 * S],
    [0.132 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const altarSealDisc = markNamedPart(makeMesh('altar_seal_disc', sealDiscGeo, matBrass));
  altarSealDisc.position.set(0, L.plinthBotH * 0.92 - 0.004 * S, L.rPlinthBot * 0.88);
  animGroup.add(altarSealDisc);
  sealDiscGeo.dispose();

  mountSurfaceDecal('altar_seal_decal', altarSealDisc, matAltarSealDecal, [0.22 * S, 0.22 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ringPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ringPts.push([Math.cos(a) * (L.rPlinthTop * 0.82), L.plinthTopY + 0.010 * S, Math.sin(a) * (L.rPlinthTop * 0.76)]);
  }
  const deckRingGeo = makeTaperedTube(ringPts, 0.016 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.65 });
  const deckRingMesh = markNamedPart(makeMesh('plinth_deck_ring', deckRingGeo, matBrass));
  animGroup.add(deckRingMesh);
  deckRingGeo.dispose();

  const bolsterGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, L.plinthTopH + 0.05 * S, 0.16 * S, 0.018 * S, 1, 2.8, 0.86)));
  for (const [idx, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const bolster = makeMesh(`plinth_bolster_${idx}`, bolsterGeo, matStoneDark);
    bolster.position.set(sx * L.rPlinthTop * 0.76, L.plinthBotH + (L.plinthTopH + 0.04 * S) * 0.5 - 0.01 * S, sz * L.rPlinthTop * 0.70);
    bolster.rotation.y = Math.atan2(sx, sz) + (rand() - 0.5) * 0.06;
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const monoPath = [
    [0, L.monoBaseY, 0],
    [0, L.plinthTopY + L.monoH * 0.18, 0],
    [0.012 * S, L.plinthTopY + L.monoH * 0.52, 0.008 * S],
    [0.018 * S, L.plinthTopY + L.monoH * 0.82, 0.004 * S],
    [0.010 * S, L.monoTopY - 0.18 * S, 0],
    [0, L.monoTopY, 0]
  ];
  const monoStations = [
    { t: 0.0, profile: sMonolithProfile, scaleX: L.monoHalfW * 1.12, scaleY: L.monoHalfD * 1.12 },
    { t: 0.18, profile: sMonolithProfile, scaleX: L.monoHalfW * 0.96, scaleY: L.monoHalfD * 0.98 },
    { t: 0.52, profile: sMonolithProfile, scaleX: L.monoHalfW * 1.04, scaleY: L.monoHalfD * 1.02 },
    { t: 0.82, profile: sMonolithProfile, scaleX: L.monoHalfW * 0.84, scaleY: L.monoHalfD * 0.84 },
    { t: 0.92, profile: sMonolithProfile, scaleX: L.monoHalfW * 0.62, scaleY: L.monoHalfD * 0.62 },
    { t: 1.0, profile: sMonolithProfile, scaleX: L.monoHalfW * 0.22, scaleY: L.monoHalfD * 0.22 }
  ];
  const monoGeo = bakeConvexEdgeHighlight(makeFaceted(makeLoftSurface(monoPath, monoStations, {
    tubularSeg: 18,
    radialSeg: 8,
    normalHint: [1, 0, 0],
    binormalHint: [0, 0, 1],
    smoothCapNormals: false
  })));
  const monoMesh = markNamedPart(makeMesh('rune_monolith_body', monoGeo, matStone));
  animGroup.add(monoMesh);
  monoGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.monoHalfW * 0.56, 0.02 * S],
    [L.monoHalfW * 0.34, 0.16 * S],
    [0, 0.24 * S]
  ], 6)));
  const capMesh = markNamedPart(makeMesh('monolith_apex_cap', capGeo, matStoneDark));
  capMesh.position.set(0, L.monoTopY - 0.10 * S, 0);
  capMesh.rotation.y = Math.PI / 6;
  animGroup.add(capMesh);
  capGeo.dispose();

  const collarLowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.monoHalfW * 1.14, L.monoHalfD * 1.18),
    0.11 * S,
    0.014 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 1 }
  ));
  const collarLow = markNamedPart(makeMesh('iron_collar_lower', collarLowGeo, matIron));
  collarLow.position.set(0, L.collarLowY, 0);
  animGroup.add(collarLow);
  collarLowGeo.dispose();

  const collarHighGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.monoHalfW * 0.96, L.monoHalfD * 1.02),
    0.12 * S,
    0.015 * S,
    { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 1 }
  ));
  const collarHigh = markNamedPart(makeMesh('iron_collar_upper', collarHighGeo, matIron));
  collarHigh.position.set(0.014 * S, L.collarHighY, 0.005 * S);
  animGroup.add(collarHigh);
  collarHighGeo.dispose();

  const rRivet = 0.019 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const [ci, cy, rx, rz] of [
    [1, L.collarLowY, L.monoHalfW * 1.10, L.monoHalfD * 1.14],
    [2, L.collarHighY, L.monoHalfW * 0.92, L.monoHalfD * 0.98]
  ]) {
    for (let k = 0; k < 4; k++) {
      const a = (k + 0.5) * (Math.PI / 2);
      const rv = makeMesh(`collar_rivet_${ci}_${k + 1}`, rivetGeo, matBrass);
      rv.position.set(Math.cos(a) * rx, cy, Math.sin(a) * rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const frontFrameW = L.monoHalfW * 1.24;
  const frontFrameH = L.monoH * 0.48;
  const frontFrameD = 0.075 * S;
  const frontTabletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    frontFrameW,
    frontFrameH,
    frontFrameD,
    0.042 * S,
    0.028 * S,
    0.012 * S,
    { upAxis: '+z' }
  ));
  const frontTablet = markNamedPart(makeMesh('front_rune_tablet', frontTabletGeo, matStoneDark));
  frontTablet.position.set(0.008 * S, L.plinthTopY + L.monoH * 0.45, L.monoHalfD + 0.018 * S);
  animGroup.add(frontTablet);
  frontTabletGeo.dispose();

  mountSurfaceDecal('front_rune_glyph_decal', frontTablet, matFrontRuneDecal, [frontFrameW * 0.72, frontFrameH * 0.80], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.024 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backFrameW = L.monoHalfW * 1.06;
  const backFrameH = L.monoH * 0.34;
  const backTabletGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    backFrameW,
    backFrameH,
    0.064 * S,
    0.036 * S,
    0.022 * S,
    0.010 * S,
    { upAxis: '-z' }
  ));
  const backTablet = markNamedPart(makeMesh('back_rune_tablet', backTabletGeo, matStoneDark));
  backTablet.position.set(0.006 * S, L.plinthTopY + L.monoH * 0.46, -(L.monoHalfD + 0.014 * S));
  animGroup.add(backTablet);
  backTabletGeo.dispose();

  mountSurfaceDecal('back_rune_seal_decal', backTablet, matBackRuneDecal, [backFrameW * 0.70, backFrameW * 0.70], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.018 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spineBrace = makeStrutBetween(
    'back_iron_spine',
    [0, L.collarLowY, -(L.monoHalfD + 0.016 * S)],
    [0.010 * S, L.collarHighY, -(L.monoHalfD * 0.92 + 0.016 * S)],
    [0.024 * S, 0.020 * S],
    matIron,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(spineBrace);

  const wardPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.08 * S], [0.065 * S, 0.08 * S], [0.052 * S, -0.05 * S], [0, -0.095 * S], [-0.052 * S, -0.05 * S]],
    0.024 * S,
    0.006 * S,
    { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const wardPlate = markNamedPart(makeMesh('asymmetric_ward_seal', wardPlateGeo, matBrass));
  wardPlate.position.set(-(L.monoHalfW * 0.96 + 0.012 * S), L.collarHighY - 0.06 * S, 0.02 * S);
  wardPlate.rotation.z = 0.08;
  animGroup.add(wardPlate);
  wardPlateGeo.dispose();

  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0.02 * S],
    [0.044 * S, 0.14 * S],
    [0, 0.22 * S]
  ], 5)));
  for (const [si, sx, sy, sz, rx, rz, sc] of [
    [1, L.monoHalfW * 1.05, L.plinthTopY - 0.02 * S, 0.18 * S, 0.18, -0.24, 1.0],
    [2, L.monoHalfW * 1.18, L.plinthTopY - 0.02 * S, 0.06 * S, -0.10, -0.34, 0.72],
    [3, -L.monoHalfW * 0.98, L.plinthTopY - 0.02 * S, -0.18 * S, -0.16, 0.22, 0.85]
  ]) {
    const sh = makeMesh(`base_crystal_shard_${si}`, shardGeo, matRuneCore, false);
    sh.position.set(sx, sy, sz);
    sh.rotation.set(rx, si * 0.9, rz);
    sh.scale.setScalar(sc);
    animGroup.add(sh);
  }
  shardGeo.dispose();

  const rubbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.20 * S, 0.14 * S, 0.18 * S, 0.028 * S, 1, 2.4, 0.82)));
  const rubbleLeft = makeMesh('plinth_asymmetric_boulder', rubbleGeo, matStoneDark);
  rubbleLeft.position.set(L.rPlinthBot * 0.62, 0.068 * S, -L.rPlinthBot * 0.56);
  rubbleLeft.rotation.set(0.03, 0.52, -0.04);
  animGroup.add(rubbleLeft);
  rubbleGeo.dispose();

  if (hasFloatingCrown) {
    for (let i = 0; i < 4; i++) {
      const a = (i + 0.5) * (Math.PI / 2);
      const pBase = [
        0.012 * S + Math.cos(a) * L.monoHalfW * 0.86,
        L.collarHighY + 0.02 * S,
        0.004 * S + Math.sin(a) * L.monoHalfD * 0.88
      ];
      const pTip = [
        Math.cos(a) * (L.rOrbitRing * 0.92),
        L.monoTopY + 0.14 * S,
        Math.sin(a) * (L.rOrbitRing * 0.92)
      ];
      const prong = makeStrutBetween(`crown_cradle_prong_${i + 1}`, pBase, pTip, [0.022 * S, 0.013 * S], matIron, {
        embedA: 0.03 * S,
        embedB: 0.008 * S,
        radialSeg: 6,
        parent: animGroup
      });
      markNamedPart(prong);
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032, bobHz: 0.75 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.22 * S],
      [L.rCore, -0.02 * S],
      [L.rCore * 0.92, 0.05 * S],
      [0, 0.25 * S]
    ], 6)));
    const crystalMesh = markNamedPart(makeMesh('arcane_core_crystal', crystalGeo, matRuneCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const orbitOffset = makeOffsetGroup(corePivot, 'crown_ring_offset', { rot: [0.34, 0, -0.22] });
    const orbitGeo = new THREE.TorusGeometry(L.rOrbitRing, 0.018 * S, 8, 24);
    const orbitMesh = markNamedPart(makeMesh('arcane_orbit_ring', orbitGeo, matBrass));
    orbitMesh.userData.allowFloat = true;
    orbitOffset.add(orbitMesh);
    orbitGeo.dispose();

    const moteGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const [mi, mx, my, mz] of [[1, L.rOrbitRing * 1.05, 0.04 * S, 0], [2, -L.rOrbitRing * 1.05, -0.04 * S, 0]]) {
      const mote = makeMesh(`arcane_orbit_mote_${mi}`, moteGeo, matRuneCore, false);
      mote.position.set(mx, my, mz);
      mote.userData.allowFloat = true;
      orbitOffset.add(mote);
    }
    moteGeo.dispose();
  }

  let sidePillarGroup = null;
  if (hasSidePillars) {
    sidePillarGroup = K.makeGroup('flanking_pillars_group');
    animGroup.add(sidePillarGroup);

    for (const [tag, sgn, pH] of [['l', 1, L.pillarLeftH], ['r', -1, L.pillarRightH]]) {
      const px = sgn * L.pillarOffsetX;
      const pz = L.pillarOffsetZ;

      const pBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
        makeOctagonPts(L.rPillar * 1.32, L.rPillar * 1.32),
        0.12 * S,
        0.014 * S,
        { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 1 }
      )));
      const pBase = makeMesh(`side_pillar_base_${tag}`, pBaseGeo, matStoneDark);
      pBase.position.set(px, 0.06 * S, pz);
      sidePillarGroup.add(pBase);
      pBaseGeo.dispose();

      const pShaftGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
        L.rPillar * 1.48,
        pH - 0.14 * S,
        L.rPillar * 1.48,
        0.020 * S,
        1,
        2.6,
        0.84
      )));
      const pShaft = markNamedPart(makeMesh(`side_pillar_shaft_${tag}`, pShaftGeo, matStone));
      pShaft.position.set(px, 0.10 * S + (pH - 0.14 * S) * 0.5, pz);
      pShaft.rotation.y = sgn * 0.18;
      sidePillarGroup.add(pShaft);
      pShaftGeo.dispose();

      const cupGeo = makeLatheProfile([
        [0, 0],
        [L.rPillar * 0.65, 0],
        [L.rPillar * 1.05, 0.06 * S],
        [L.rPillar * 0.96, 0.10 * S],
        [L.rPillar * 0.68, 0.05 * S],
        [0, 0.04 * S]
      ], 12);
      const cup = markNamedPart(makeMesh(`side_brazier_cup_${tag}`, cupGeo, matIron));
      cup.position.set(px, pH - 0.05 * S, pz);
      sidePillarGroup.add(cup);
      cupGeo.dispose();

      const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
      const ember = makeMesh(`side_brazier_ember_${tag}`, emberGeo, matRuneCore, false);
      ember.position.set(px, pH + 0.045 * S, pz);
      ember.rotation.set(0.25, sgn * 0.7, 0.15);
      sidePillarGroup.add(ember);
      emberGeo.dispose();

      makeStrutBetween(
        `pillar_tether_chain_${tag}`,
        [px - sgn * L.rPillar * 0.60, pH - 0.16 * S, pz],
        [sgn * L.monoHalfW * 0.88, L.collarHighY - 0.02 * S, 0.004 * S],
        [0.015 * S, 0.015 * S],
        matIron,
        { embed: 0.025 * S, radialSeg: 6, parent: sidePillarGroup }
      );
    }
  }

  addSocket('top_stack', animGroup, [0, hasFloatingCrown ? L.crownCenterY + 0.30 * S : L.monoTopY + 0.16 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('front_entry', animGroup, [0, L.plinthBotH * 0.94, L.rPlinthBot * 0.88], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.pillarOffsetX, hasSidePillars ? L.pillarLeftH + 0.10 * S : L.plinthBotH, L.pillarOffsetZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.pillarOffsetX, hasSidePillars ? L.pillarRightH + 0.10 * S : L.plinthBotH, L.pillarOffsetZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthBotMesh, plinthTopMesh, frontStep], {
    name: 'col_rune_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monoMesh, capMesh, frontTablet, backTablet], {
    name: 'col_rune_monolith',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (sidePillarGroup) {
    addAutoCollider(sidePillarGroup, {
      name: 'col_rune_side_pillars',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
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