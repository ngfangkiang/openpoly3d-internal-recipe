// Asset: arcane_rune_pedestal | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'arcane_rune_pedestal',
  name: 'Arcane Rune Pedestal',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_trigger', 'relic_stand', 'customizable_colorway'],
  sceneTags: ['dungeon', 'rune', 'pedestal', 'arcane', 'altar', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top altar basin center for placing relics, tomes, or quest items',
    vfx_origin: 'Center of the levitating arcane focus core for spell or status VFX',
    slot_1: 'Lower plinth step ledge for candles, scrolls, or small offerings'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_ruin', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    crystalMode: {
      type: 'select',
      group: 'structure',
      default: 'levitating_shard',
      options: ['levitating_shard', 'orb_relic', 'dormant_empty']
    },
    hasRuneLanterns: {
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
      label: 'Obsidian Shard Pedestal',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '',
        pedestalHeight: 1.08,
        crystalMode: 'levitating_shard',
        hasRuneLanterns: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Dormant Ruin Plinth',
      values: {
        colorway: 'mossy_ruin',
        accentColor: '',
        pedestalHeight: 0.85,
        crystalMode: 'dormant_empty',
        hasRuneLanterns: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Sanctum Astrolabe',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '',
        pedestalHeight: 1.35,
        crystalMode: 'orb_relic',
        hasRuneLanterns: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Awakened Cyan Conduit',
      values: {
        colorway: 'obsidian_arcane',
        accentColor: '#00E5FF',
        pedestalHeight: 1.15,
        crystalMode: 'levitating_shard',
        hasRuneLanterns: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Crimson Orb Altar',
      values: {
        colorway: 'gilded_sanctum',
        accentColor: '#FF3B6B',
        pedestalHeight: 1.0,
        crystalMode: 'orb_relic',
        hasRuneLanterns: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'dungeon_brazier_stand',
    'arcane_spellbook_lectern',
    'glowing_mana_crystal',
    'runic_dungeon_doorway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_ruin', 'gilded_sanctum'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.85, 1.35, 1.08);
  const crystalMode = pick(options.crystalMode, ['levitating_shard', 'orb_relic', 'dormant_empty'], 'levitating_shard');
  const hasRuneLanterns = options.hasRuneLanterns !== undefined ? Boolean(options.hasRuneLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    pedestalHeight,
    crystalMode,
    hasRuneLanterns,
    nightMode,
    scale: scaleVal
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
    obsidian_arcane: {
      stone: '#5B6270',
      slate: '#3A404B',
      iron: '#2F3540',
      brass: '#D4A24C',
      cloth: '#5A3A22',
      glass: '#8FD3F4',
      rune: '#00E5FF'
    },
    mossy_ruin: {
      stone: '#7A827A',
      slate: '#4F5A4F',
      iron: '#3E4540',
      brass: '#B8944A',
      cloth: '#6E4726',
      glass: '#A4E5C6',
      rune: '#3FB950'
    },
    gilded_sanctum: {
      stone: '#8C857B',
      slate: '#5D564E',
      iron: '#453F3A',
      brass: '#E6B84C',
      cloth: '#7A2E3A',
      glass: '#B8E4FF',
      rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = pedestalHeight * S;
  const plinthBotH = 0.11 * S;
  const plinthTopH = 0.095 * S;
  const plinthTopY = plinthBotH + plinthTopH;
  const capitalH = 0.145 * S;
  const shaftH = Math.max(0.36 * S, totalH - plinthTopY - capitalH);
  const shaftTopY = plinthTopY + shaftH;
  const capitalTopY = shaftTopY + capitalH;
  const basinFloorY = capitalTopY - 0.022 * S;
  const coreCenterY = capitalTopY + 0.28 * S;

  const rPlinthBot = 0.44 * S;
  const rPlinthTop = 0.34 * S;
  const rShaftBase = 0.235 * S;
  const rShaftWaist = 0.165 * S;
  const rShaftNeck = 0.215 * S;
  const rCapital = 0.345 * S;
  const rBasinInner = 0.23 * S;
  const rRingOuter = 0.255 * S;
  const rCore = 0.088 * S;
  const rOrb = 0.115 * S;
  const rRivet = 0.011 * S;
  const rClaw = 0.017 * S;

  const L = strictLayout({
    S,
    totalH,
    plinthBotH,
    plinthTopH,
    plinthTopY,
    capitalH,
    shaftH,
    shaftTopY,
    capitalTopY,
    basinFloorY,
    coreCenterY,
    rPlinthBot,
    rPlinthTop,
    rShaftBase,
    rShaftWaist,
    rShaftNeck,
    rCapital,
    rBasinInner,
    rRingOuter,
    rCore,
    rOrb,
    rRivet,
    rClaw
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matSlate = makeMat('mat_pedestal_slate', 'secondary_trim', {
    color: pal.slate,
    roughness: 0.82,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_pedestal_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_pedestal_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_pedestal_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'leather'
  });
  const matGlass = makeMat('mat_pedestal_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 2
  });
  const matRuneCore = makeMat('mat_rune_core', 'emissive_core', {
    color: runeHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matRuneDial = makeCanvasDecal('mat_rune_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.46;
    ctx2d.fillStyle = '#242933';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      const x1 = cx + Math.cos(a) * rMax * 0.72;
      const y1 = cy + Math.sin(a) * rMax * 0.72;
      const aNext = ((i + 3) % 8) * (Math.PI / 4);
      const x2 = cx + Math.cos(aNext) * rMax * 0.72;
      const y2 = cy + Math.sin(aNext) * rMax * 0.72;
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
    }
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      const rx = cx + Math.cos(a) * rMax * 0.82;
      const ry = cy + Math.sin(a) * rMax * 0.82;
      ctx2d.fillStyle = runeHex;
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 7, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.22, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.2 : 0.2,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.2,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.2,
    nightUseAccent: true
  });

  const matRunePlaque = makeCanvasDecal('mat_rune_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 7;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.84);
    ctx2d.moveTo(w * 0.5, h * 0.24);
    ctx2d.lineTo(w * 0.74, h * 0.40);
    ctx2d.lineTo(w * 0.5, h * 0.56);
    ctx2d.moveTo(w * 0.5, h * 0.44);
    ctx2d.lineTo(w * 0.26, h * 0.62);
    ctx2d.lineTo(w * 0.5, h * 0.78);
    ctx2d.stroke();
  }, {
    width: 128,
    height: 256,
    roughness: 0.32,
    metalness: 0.22,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_slate) matByName.mat_pedestal_slate.color.set(p.slate);
    if (matByName.mat_pedestal_iron) matByName.mat_pedestal_iron.color.set(p.iron);
    if (matByName.mat_pedestal_brass) matByName.mat_pedestal_brass.color.set(p.brass);
    if (matByName.mat_pedestal_cloth) matByName.mat_pedestal_cloth.color.set(p.cloth);
    if (matByName.mat_pedestal_glass) matByName.mat_pedestal_glass.color.set(p.glass);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.45);
    }
    if (matByName.mat_rune_dial_decal) {
      setDayEmissive(matByName.mat_rune_dial_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_rune_dial_decal, gHex, 1.20);
    }
    if (matByName.mat_rune_plaque_decal) {
      setDayEmissive(matByName.mat_rune_plaque_decal, gHex, 0.18);
      setNightEmissive(matByName.mat_rune_plaque_decal, gHex, 1.15);
    }
  });

  const bodyGroup = makeGroup('pedestal_static_body');
  animGroup.add(bodyGroup);

  const plinthBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBot),
    L.plinthBotH,
    0.014 * S,
    { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('pedestal_plinth_lower', plinthBotGeo, matSlate));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  bodyGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthTop),
    L.plinthTopH + 0.012 * S,
    0.012 * S,
    { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }
  ));
  const plinthTopMesh = markNamedPart(makeMesh('pedestal_plinth_upper', plinthTopGeo, matStone));
  plinthTopMesh.position.set(0, L.plinthBotH + L.plinthTopH * 0.5 - 0.006 * S, 0);
  bodyGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.plinthTopH * 1.15, 0.125 * S, 0.012 * S, 2, 2.35, 0.82));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.plinthTopH * 0.92, 0.135 * S, 0.006 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const dist = L.rPlinthTop * 0.86;
    const bx = Math.cos(ang) * dist;
    const bz = Math.sin(ang) * dist;

    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matSlate);
    buttress.position.set(bx, L.plinthBotH + L.plinthTopH * 0.48, bz);
    buttress.rotation.set((rand() - 0.5) * 0.04, -ang + Math.PI / 2, (rand() - 0.5) * 0.04);
    bodyGroup.add(buttress);

    const strap = makeMesh(`plinth_strap_${i + 1}`, strapGeo, matIron);
    strap.position.set(bx * 1.02, L.plinthBotH + L.plinthTopH * 0.52, bz * 1.02);
    strap.rotation.y = -ang + Math.PI / 2;
    bodyGroup.add(strap);

    const rivet = makeMesh(`plinth_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * (dist + 0.068 * S), L.plinthBotH + L.plinthTopH * 0.72, Math.sin(ang) * (dist + 0.068 * S));
    bodyGroup.add(rivet);
  }
  buttressGeo.dispose();
  strapGeo.dispose();

  const shaftProfile = [
    [0, 0],
    [L.rShaftBase * 1.04, 0],
    [L.rShaftBase * 1.04, L.shaftH * 0.09],
    [L.rShaftBase * 0.90, L.shaftH * 0.16],
    [L.rShaftWaist, L.shaftH * 0.46],
    [L.rShaftWaist * 1.05, L.shaftH * 0.68],
    [L.rShaftNeck * 0.94, L.shaftH * 0.86],
    [L.rShaftNeck * 1.06, L.shaftH * 0.94],
    [L.rShaftNeck * 1.06, L.shaftH + 0.024 * S],
    [0, L.shaftH + 0.024 * S]
  ];
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile(shaftProfile, lodSeg(12, 8), null, 34));
  const shaftMesh = markNamedPart(makeMesh('pedestal_column_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, L.plinthTopY - 0.012 * S, 0);
  bodyGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarBotGeo = new THREE.TorusGeometry(L.rShaftBase * 0.96, 0.019 * S, 8, lodSeg(16, 10));
  const collarBot = makeMesh('shaft_collar_lower', collarBotGeo, matBrass);
  collarBot.rotation.x = Math.PI / 2;
  collarBot.position.set(0, L.plinthTopY + L.shaftH * 0.11, 0);
  bodyGroup.add(collarBot);
  collarBotGeo.dispose();

  const collarTopGeo = new THREE.TorusGeometry(L.rShaftNeck * 0.98, 0.018 * S, 8, lodSeg(16, 10));
  const collarTop = makeMesh('shaft_collar_upper', collarTopGeo, matBrass);
  collarTop.rotation.x = Math.PI / 2;
  collarTop.position.set(0, L.plinthTopY + L.shaftH * 0.89, 0);
  bodyGroup.add(collarTop);
  collarTopGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.shaftH * 0.72, 0.056 * S, 0.008 * S, 1, 2.4, 0.92));
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rDist = L.rShaftWaist * 0.98;
    const rib = makeMesh(`shaft_rib_${i + 1}`, ribGeo, matSlate);
    rib.position.set(Math.cos(ang) * rDist, L.plinthTopY + L.shaftH * 0.5, Math.sin(ang) * rDist);
    rib.rotation.y = -ang + Math.PI / 2;
    bodyGroup.add(rib);

    const clasp = makeMesh(`shaft_clasp_${i + 1}`, claspGeo, matIron);
    clasp.position.set(Math.cos(ang) * (rDist + 0.004 * S), L.plinthTopY + L.shaftH * 0.5, Math.sin(ang) * (rDist + 0.004 * S));
    clasp.rotation.y = -ang + Math.PI / 2;
    bodyGroup.add(clasp);
  }
  ribGeo.dispose();
  claspGeo.dispose();

  const tabletW = 0.145 * S;
  const tabletH = Math.min(0.28 * S, L.shaftH * 0.56);
  const tabletD = 0.046 * S;
  for (const [tag, sz, face] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const tabGeo = makeRecessedPanel(tabletW, tabletH, tabletD, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: face });
    const tabMesh = markNamedPart(makeMesh(`shaft_rune_tablet_${tag}`, tabGeo, matIron));
    tabMesh.position.set(0, L.plinthTopY + L.shaftH * 0.5, sz * (L.rShaftWaist + 0.018 * S));
    bodyGroup.add(tabMesh);
    tabGeo.dispose();

    mountSurfaceDecal(`shaft_rune_glyph_${tag}`, tabMesh, matRunePlaque, [tabletW * 0.68, tabletH * 0.78], {
      face,
      insideRecess: true,
      recessDepth: 0.012 * S,
      surfaceOffset: 0.0045 * S,
      parent: bodyGroup
    });
  }

  const capitalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCapital),
    L.capitalH * 0.72,
    0.014 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2 }
  ));
  const capitalMesh = markNamedPart(makeMesh('pedestal_capital_base', capitalGeo, matStone));
  capitalMesh.position.set(0, L.shaftTopY + L.capitalH * 0.36, 0);
  bodyGroup.add(capitalMesh);
  capitalGeo.dispose();

  const basinRimGeo = makeRecessedPanel(L.rCapital * 1.62, L.capitalH * 0.42, L.rCapital * 1.62, 0.052 * S, 0.028 * S, 0.010 * S, { upAxis: '+y' });
  const basinRimMesh = markNamedPart(makeMesh('pedestal_altar_basin', basinRimGeo, matSlate));
  basinRimMesh.position.set(0, L.capitalTopY - L.capitalH * 0.21, 0);
  bodyGroup.add(basinRimMesh);
  basinRimGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rBasinInner + 0.014 * S, 0.015 * S, 8, lodSeg(20, 12));
  const bezelMesh = markNamedPart(makeMesh('altar_brass_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI / 2;
  bezelMesh.position.set(0, L.capitalTopY - 0.006 * S, 0);
  bodyGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('altar_top_rune_dial', basinRimMesh, matRuneDial, [L.rBasinInner * 1.76, L.rBasinInner * 1.76], {
    face: '+y',
    shape: 'circle',
    insideRecess: true,
    recessDepth: 0.028 * S,
    surfaceOffset: 0.0045 * S,
    parent: bodyGroup
  });

  const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const clawPts = [
      [c * (L.rCapital * 0.78), L.capitalTopY - 0.032 * S, s * (L.rCapital * 0.78)],
      [c * (L.rCapital * 0.96), L.capitalTopY + 0.055 * S, s * (L.rCapital * 0.96)],
      [c * (L.rCapital * 0.90), L.capitalTopY + 0.165 * S, s * (L.rCapital * 0.90)],
      [c * (L.rCapital * 0.66), L.capitalTopY + 0.235 * S, s * (L.rCapital * 0.66)]
    ];
    const clawGeo = makeTaperedTube(clawPts, [L.rClaw * 1.15, L.rClaw, L.rClaw * 0.85, L.rClaw * 0.45], 10, 8, {
      profile: 'd_trim',
      capEnds: true
    });
    const clawMesh = makeMesh(`altar_focus_prong_${i + 1}`, clawGeo, matIron);
    bodyGroup.add(clawMesh);
    clawGeo.dispose();

    const tip = makeMesh(`altar_prong_tip_${i + 1}`, tipGeo, matBrass);
    tip.position.set(clawPts[3][0], clawPts[3][1], clawPts[3][2]);
    bodyGroup.add(tip);
  }
  tipGeo.dispose();

  if (hasRuneLanterns) {
    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [0.052 * S, 0], [0.044 * S, 0.028 * S], [0.016 * S, 0.058 * S], [0, 0.068 * S]],
      8
    ));
    const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));

    for (const [idx, sx] of [[1, -1], [2, 1]]) {
      const mountY = L.plinthTopY + L.shaftH * 0.64;
      const armEndX = sx * (L.rShaftWaist + 0.165 * S);
      const armEndY = mountY + 0.045 * S;
      makeStrutBetween(
        `rune_sconce_arm_${idx}`,
        [sx * (L.rShaftWaist - 0.02 * S), mountY - 0.02 * S, 0],
        [armEndX, armEndY, 0],
        [0.014 * S, 0.011 * S],
        matIron,
        { embed: 0.015 * S, parent: bodyGroup }
      );
      makeStrutBetween(
        `rune_sconce_brace_${idx}`,
        [sx * (L.rShaftWaist - 0.015 * S), mountY - 0.11 * S, 0],
        [armEndX * 0.86, armEndY - 0.015 * S, 0],
        [0.011 * S, 0.009 * S],
        matIron,
        { embed: 0.015 * S, parent: bodyGroup }
      );

      const cap = makeMesh(`rune_lantern_cap_${idx}`, lanternCapGeo, matBrass);
      cap.position.set(armEndX, armEndY - 0.02 * S, 0);
      bodyGroup.add(cap);

      const lCore = makeMesh(`rune_lantern_core_${idx}`, lanternCoreGeo, matRuneCore, false);
      lCore.position.set(armEndX, armEndY - 0.052 * S, 0);
      lCore.scale.set(0.85, 1.35, 0.85);
      bodyGroup.add(lCore);
    }
    lanternCapGeo.dispose();
    lanternCoreGeo.dispose();

    const scrollGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.095 * S, 0.008 * S, 1, 2.2));
    const scrollMesh = markNamedPart(makeMesh('plinth_offering_tome', scrollGeo, matCloth));
    scrollMesh.position.set(L.rPlinthBot * 0.56, L.plinthBotH + 0.015 * S, L.rPlinthBot * 0.42);
    scrollMesh.rotation.y = 0.42 + (rand() - 0.5) * 0.08;
    bodyGroup.add(scrollMesh);
    scrollGeo.dispose();

    const claspTomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.038 * S, 0.098 * S, 0.004 * S, 1, 2.5));
    const claspTome = makeMesh('plinth_tome_clasp', claspTomeGeo, matBrass);
    claspTome.position.set(scrollMesh.position.x, scrollMesh.position.y, scrollMesh.position.z);
    claspTome.rotation.y = scrollMesh.rotation.y;
    bodyGroup.add(claspTome);
    claspTomeGeo.dispose();
  }

  const ringPivotY = crystalMode === 'dormant_empty' ? L.capitalTopY + 0.008 * S : L.coreCenterY;
  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, ringPivotY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: {
      spinRpm: crystalMode === 'dormant_empty' ? 6 : 16,
      spinAxis: 'y',
      bobAmpMeters: crystalMode === 'dormant_empty' ? 0 : 0.025,
      bobHz: 0.65
    }
  }));

  const ringOffsetRot = crystalMode === 'dormant_empty' ? [0, 0, 0] : [0.22, 0, -0.14];
  const ringOffset = makeOffsetGroup(ringOuterPivot, 'ring_outer_offset', { rot: ringOffsetRot });
  const ringRadius = crystalMode === 'dormant_empty' ? L.rBasinInner * 0.86 : L.rRingOuter;
  const outerRingGeo = new THREE.TorusGeometry(ringRadius, 0.013 * S, 8, lodSeg(24, 14));
  const outerRingMesh = markNamedPart(makeMesh('arcane_rune_ring', outerRingGeo, matBrass));
  outerRingMesh.rotation.x = Math.PI / 2;
  if (crystalMode !== 'dormant_empty') outerRingMesh.userData.allowFloat = true;
  ringOffset.add(outerRingMesh);
  outerRingGeo.dispose();

  const nodeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    const nGem = makeMesh(`rune_ring_node_${i + 1}`, nodeGemGeo, matRuneCore, false);
    nGem.position.set(Math.cos(a) * ringRadius, 0, Math.sin(a) * ringRadius);
    if (crystalMode !== 'dormant_empty') nGem.userData.allowFloat = true;
    ringOffset.add(nGem);
  }
  nodeGemGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: {
      spinRpm: -24,
      spinAxis: 'y',
      bobAmpMeters: 0.045,
      bobHz: 0.9
    }
  }));

  if (crystalMode === 'levitating_shard') {
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    const shardMesh = markNamedPart(makeMesh('arcane_focus_shard', shardGeo, matRuneCore, false));
    shardMesh.scale.set(0.82, 1.85, 0.82);
    shardMesh.userData.allowFloat = true;
    corePivot.add(shardMesh);
    shardGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.011 * S, 8, lodSeg(16, 10));
    const bandMesh = makeMesh('arcane_shard_collar', bandGeo, matBrass);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.userData.allowFloat = true;
    corePivot.add(bandMesh);
    bandGeo.dispose();

    const splinterGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
    for (const [si, sx, sy, sz] of [[1, 0.135, 0.06, 0.04], [2, -0.135, -0.05, -0.04]]) {
      const sp = makeMesh(`arcane_shard_splinter_${si}`, splinterGeo, matRuneCore, false);
      sp.position.set(sx * S, sy * S, sz * S);
      sp.scale.set(0.65, 1.55, 0.65);
      sp.rotation.set(0.35 * si, 0.6 * si, 0.25);
      sp.userData.allowFloat = true;
      corePivot.add(sp);
    }
    splinterGeo.dispose();
  } else if (crystalMode === 'orb_relic') {
    const innerOrbGeo = new THREE.SphereGeometry(L.rOrb * 0.62, lodSeg(16, 10), lodSeg(12, 8));
    const innerOrb = markNamedPart(makeMesh('arcane_orb_core', innerOrbGeo, matRuneCore, false));
    innerOrb.userData.allowFloat = true;
    corePivot.add(innerOrb);
    innerOrbGeo.dispose();

    const outerOrbGeo = new THREE.SphereGeometry(L.rOrb, lodSeg(18, 12), lodSeg(14, 8));
    const outerOrb = markNamedPart(makeMesh('arcane_orb_glass', outerOrbGeo, matGlass, false));
    outerOrb.userData.allowFloat = true;
    corePivot.add(outerOrb);
    outerOrbGeo.dispose();

    const astroGeo = new THREE.TorusGeometry(L.rOrb * 1.24, 0.010 * S, 8, lodSeg(20, 12));
    const astro1 = makeMesh('arcane_astrolabe_ring_1', astroGeo, matBrass);
    astro1.rotation.set(0.55, 0.2, 0);
    astro1.userData.allowFloat = true;
    corePivot.add(astro1);

    const astro2 = makeMesh('arcane_astrolabe_ring_2', astroGeo, matIron);
    astro2.rotation.set(-0.55, 0.9, Math.PI / 2);
    astro2.userData.allowFloat = true;
    corePivot.add(astro2);
    astroGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.basinFloorY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.rPlinthBot * 0.58, L.plinthBotH, L.rPlinthBot * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(bodyGroup, {
    name: 'col_pedestal_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}