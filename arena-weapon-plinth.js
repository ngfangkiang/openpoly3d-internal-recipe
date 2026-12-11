// Asset: arena_weapon_plinth | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_weapon_plinth',
  name: 'Arena Weapon Plinth',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'weapon_spawner', 'gameplay_trigger', 'customizable_colorway'],
  sceneTags: ['arena', 'weapon', 'plinth', 'pedestal', 'spawner', 'pvp', 'fantasy', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center weapon cradle above the rune basin for displaying or spawning melee weapons, rifles, or shields',
    slot_1: 'Central energy emitter node for spawning status or cooldown aura VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_stone',
      options: ['colosseum_stone', 'obsidian_forge', 'arcane_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.72,
      max: 1.24,
      step: 0.04
    },
    hasGuardClamps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasArcaneHalo: {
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
      label: 'Champion Arena Plinth',
      values: {
        colorway: 'colosseum_stone',
        accentColor: '',
        plinthHeight: 0.92,
        hasGuardClamps: true,
        hasArcaneHalo: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Skirmish Pedestal',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '',
        plinthHeight: 0.72,
        hasGuardClamps: false,
        hasArcaneHalo: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Colosseum Altar',
      values: {
        colorway: 'arcane_citadel',
        accentColor: '',
        plinthHeight: 1.24,
        hasGuardClamps: true,
        hasArcaneHalo: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Midnight Relic Spawner',
      values: {
        colorway: 'obsidian_forge',
        accentColor: '#00E5FF',
        plinthHeight: 0.96,
        hasGuardClamps: true,
        hasArcaneHalo: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Forged Cradle',
      values: {
        colorway: 'colosseum_stone',
        accentColor: '#FF9E2C',
        plinthHeight: 1.08,
        hasGuardClamps: false,
        hasArcaneHalo: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_flame_brazier',
    'arena_healing_crystal',
    'arena_shield_rack',
    'arena_victory_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_stone', 'obsidian_forge', 'arcane_citadel'], 'colosseum_stone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.72, 1.24, 0.92);
  const hasGuardClamps = options.hasGuardClamps !== undefined ? Boolean(options.hasGuardClamps) : true;
  const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway,
    accentColor,
    plinthHeight,
    hasGuardClamps,
    hasArcaneHalo,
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
    colosseum_stone: {
      stone: '#8B877E',
      stoneDark: '#595D66',
      iron: '#3A414A',
      brass: '#D4A24C',
      enamel: '#9E323E',
      core: '#FF9E2C'
    },
    obsidian_forge: {
      stone: '#484E59',
      stoneDark: '#2E333D',
      iron: '#333942',
      brass: '#C98A42',
      enamel: '#2A3E52',
      core: '#FF3B6B'
    },
    arcane_citadel: {
      stone: '#7E8796',
      stoneDark: '#475061',
      iron: '#3B4558',
      brass: '#E0B85A',
      enamel: '#2F5FA8',
      core: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_stone;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = plinthHeight * S;
  const baseH = 0.14 * S;
  const midH = 0.11 * S;
  const midY0 = baseH - 0.010 * S;
  const midTopY = midY0 + midH;
  const deckH = 0.13 * S;
  const deckTopY = totalH;
  const deckBotY = deckTopY - deckH;
  const colBotY = midTopY - 0.015 * S;
  const colTopY = deckBotY + 0.015 * S;
  const colH = colTopY - colBotY;
  const rBase = 0.60 * S;
  const rMid = 0.47 * S;
  const rColBot = 0.34 * S;
  const rColWaist = 0.25 * S;
  const rColTop = 0.36 * S;
  const rDeck = 0.49 * S;
  const rBasin = 0.35 * S;
  const rHalo = 0.41 * S;
  const basinFloorTopY = deckTopY + 0.022 * S;
  const basinRimTopY = deckTopY + 0.044 * S;
  const cradleTopY = deckTopY + 0.25 * S;
  const weaponCenterY = deckTopY + 0.21 * S;

  const L = strictLayout({
    S, totalH, baseH, midH, midY0, midTopY, deckH, deckTopY, deckBotY,
    colBotY, colTopY, colH, rBase, rMid, rColBot, rColWaist, rColTop,
    rDeck, rBasin, rHalo, basinFloorTopY, basinRimTopY, cradleTopY, weaponCenterY,
    hasGuardClamps, hasArcaneHalo
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * (Math.PI / 4);
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneDark = makeMat('mat_plinth_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_plinth_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_plinth_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_plinth_enamel', 'secondary_trim', {
    color: pal.enamel,
    roughness: 0.44,
    metalness: 0.08
  });
  const matCore = makeMat('mat_plinth_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.18,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_plinth_halo', 'emissive_core', {
    color: coreHex,
    roughness: 0.16,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.35 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.82, 1.22] });
  registerMaterialEffect(matHalo, { pulseHz: 0.65, pulseAmpRange: [0.85, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_stone;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
    if (matByName.mat_plinth_stone_dark) matByName.mat_plinth_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_plinth_iron) matByName.mat_plinth_iron.color.set(p.iron);
    if (matByName.mat_plinth_brass) matByName.mat_plinth_brass.color.set(p.brass);
    if (matByName.mat_plinth_enamel) matByName.mat_plinth_enamel.color.set(p.enamel);
    if (matByName.mat_plinth_core) {
      matByName.mat_plinth_core.color.set(cHex);
      setDayEmissive(matByName.mat_plinth_core, cHex, 0.24);
      setNightEmissive(matByName.mat_plinth_core, cHex, 1.45);
    }
    if (matByName.mat_plinth_halo) {
      matByName.mat_plinth_halo.color.set(cHex);
      setDayEmissive(matByName.mat_plinth_halo, cHex, 0.28);
      setNightEmissive(matByName.mat_plinth_halo, cHex, 1.35);
    }
  });

  // 1. Primary Stepped Octagonal Pedestal
  const baseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rBase), L.baseH, 0.018 * S, { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const baseMesh = markNamedPart(makeMesh('plinth_base_tier', baseGeo, matStone));
  baseMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const midGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rMid), L.midH, 0.014 * S, { axis: 'y', cornerRadius: 0.020 * S, bevelSegments: 2 }
  ));
  const midMesh = markNamedPart(makeMesh('plinth_mid_tier', midGeo, matStoneDark));
  midMesh.position.set(0, L.midY0 + L.midH * 0.5, 0);
  animGroup.add(midMesh);
  midGeo.dispose();

  const colProfile = [
    [0, 0],
    [L.rColBot, 0],
    [L.rColBot * 0.96, L.colH * 0.14],
    [L.rColWaist, L.colH * 0.44],
    [L.rColWaist * 1.03, L.colH * 0.68],
    [L.rColTop * 0.92, L.colH * 0.88],
    [L.rColTop, L.colH],
    [0, L.colH]
  ];
  const colGeo = bakeConvexEdgeHighlight(makeLatheProfile(colProfile, 8, null, 35));
  const colMesh = markNamedPart(makeMesh('plinth_column_core', colGeo, matStone));
  colMesh.rotation.y = Math.PI / 8;
  colMesh.position.set(0, L.colBotY, 0);
  animGroup.add(colMesh);
  colGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rColWaist + 0.028 * S, 0],
    [L.rColWaist + 0.036 * S, 0.022 * S],
    [L.rColWaist + 0.028 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 8, null, 35));
  const collarMesh = markNamedPart(makeMesh('plinth_waist_collar', collarGeo, matBrass));
  collarMesh.rotation.y = Math.PI / 8;
  collarMesh.position.set(0, L.colBotY + L.colH * 0.46, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDeck), L.deckH, 0.016 * S, { axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2 }
  ));
  const deckMesh = markNamedPart(makeMesh('plinth_upper_deck', deckGeo, matStoneDark));
  deckMesh.position.set(0, L.deckBotY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Recessed Upper Rune Basin & Forged Iron Bezel
  const bezelH = L.basinRimTopY - (L.deckTopY - 0.012 * S);
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rBasin + 0.068 * S),
    bezelH,
    0.010 * S,
    { axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2, holes: [makeOctagonPts(L.rBasin)] }
  ));
  const bezelMesh = markNamedPart(makeMesh('plinth_basin_rim', bezelGeo, matIron));
  bezelMesh.position.set(0, L.deckTopY - 0.012 * S + bezelH * 0.5, 0);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const basinFloorH = 0.024 * S;
  const basinFloorGeo = makeLatheProfile([
    [0, 0],
    [L.rBasin + 0.010 * S, 0],
    [L.rBasin + 0.010 * S, basinFloorH],
    [0, basinFloorH]
  ], 16, null, 35);
  const basinFloor = markNamedPart(makeMesh('plinth_basin_floor', basinFloorGeo, matStoneDark));
  basinFloor.position.set(0, L.basinFloorTopY - basinFloorH, 0);
  animGroup.add(basinFloor);
  basinFloorGeo.dispose();

  // Top-Down Circular Rune Dial Decal
  const matRuneDial = makeCanvasDecal('mat_plinth_rune_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.45;
    ctx2d.fillStyle = '#242933';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.68, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const x1 = cx + Math.cos(ang) * r * 0.34;
      const y1 = cy + Math.sin(ang) * r * 0.34;
      const x2 = cx + Math.cos(ang) * r * 0.84;
      const y2 = cy + Math.sin(ang) * r * 0.84;
      ctx2d.strokeStyle = i % 2 === 0 ? coreHex : '#D4A24C';
      ctx2d.lineWidth = i % 2 === 0 ? 5 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(x1, y1);
      ctx2d.lineTo(x2, y2);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2) + Math.PI / 4;
      const px = cx + Math.cos(a) * r * 0.52;
      const py = cy + Math.sin(a) * r * 0.52;
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.30,
    metalness: 0.25,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  mountSurfaceDecal('decal_top_rune_dial', basinFloor, matRuneDial, [L.rBasin * 1.72, L.rBasin * 1.72], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Four Diagonal Armored Buttresses & Base Corner Studs
  const buttressH = L.colH + 0.05 * S;
  const buttressGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.04 * S, 0],
    [0.14 * S, 0],
    [0.095 * S, buttressH * 0.35],
    [0.075 * S, buttressH * 0.72],
    [0.125 * S, buttressH],
    [-0.04 * S, buttressH]
  ], 0.072 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }));

  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const footBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.075 * S, 0.09 * S, 0.012 * S, 2, roleProfile.smoothness || 2.4));

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const buttress = markNamedPart(makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron));
    buttress.position.set(ca * (L.rColWaist - 0.015 * S), L.midTopY - 0.025 * S, sa * (L.rColWaist - 0.015 * S));
    buttress.rotation.y = -ang;
    animGroup.add(buttress);

    const footBracket = makeMesh(`plinth_foot_bracket_${i + 1}`, footBracketGeo, matIron);
    footBracket.position.set(ca * (L.rBase - 0.045 * S), L.baseH * 0.56, sa * (L.rBase - 0.045 * S));
    footBracket.rotation.y = -ang;
    animGroup.add(footBracket);

    const rivet = makeMesh(`plinth_base_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(ca * (L.rBase - 0.012 * S), L.baseH * 0.68, sa * (L.rBase - 0.012 * S));
    animGroup.add(rivet);
  }
  buttressGeo.dispose();
  footBracketGeo.dispose();

  // 3. Front & Back Heraldic Arena Crest Shields + Side Tether Rings (4-View Detail)
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.105 * S, 0.11 * S],
    [0.105 * S, 0.11 * S],
    [0.092 * S, -0.045 * S],
    [0, -0.135 * S],
    [-0.092 * S, -0.045 * S]
  ], 0.036 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }));

  const crestY = L.colBotY + L.colH * 0.50;
  const crestZ = L.rColWaist + 0.016 * S;
  const crestFront = markNamedPart(makeMesh('plinth_crest_front', crestGeo, matEnamel));
  crestFront.position.set(0, crestY, crestZ);
  animGroup.add(crestFront);

  const crestBack = markNamedPart(makeMesh('plinth_crest_back', crestGeo, matEnamel));
  crestBack.position.set(0, crestY, -crestZ);
  crestBack.rotation.y = Math.PI;
  animGroup.add(crestBack);
  crestGeo.dispose();

  const matArenaCrest = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, h * 0.14);
    ctx2d.lineTo(w * 0.84, h * 0.14);
    ctx2d.lineTo(w * 0.78, h * 0.62);
    ctx2d.lineTo(w * 0.50, h * 0.88);
    ctx2d.lineTo(w * 0.22, h * 0.62);
    ctx2d.closePath();
    ctx2d.stroke();

    // Crossed arena blades motif
    ctx2d.strokeStyle = '#EEF4FA';
    ctx2d.lineWidth = 12;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.28);
    ctx2d.lineTo(w * 0.72, h * 0.70);
    ctx2d.moveTo(w * 0.72, h * 0.28);
    ctx2d.lineTo(w * 0.28, h * 0.70);
    ctx2d.stroke();

    ctx2d.fillStyle = coreHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.49, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('decal_arena_emblem_front', crestFront, matArenaCrest, [0.16 * S, 0.19 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('decal_arena_emblem_back', crestBack, matArenaCrest, [0.16 * S, 0.19 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ringBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const ringTorusGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`plinth_ring_boss_${tag}`, ringBossGeo, matBrass);
    boss.position.set(sx * (L.rMid - 0.018 * S), L.midY0 + L.midH * 0.52, 0);
    animGroup.add(boss);

    const ring = makeMesh(`plinth_tether_ring_${tag}`, ringTorusGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(sx * (L.rMid + 0.004 * S), L.midY0 + L.midH * 0.42, 0);
    animGroup.add(ring);
  }
  ringBossGeo.dispose();
  ringTorusGeo.dispose();

  // 4. Twin Sculpted Weapon Cradle Forks (X-axis weapon display rests)
  const forkProfile = [
    [-0.055 * S, 0],
    [0.055 * S, 0],
    [0.062 * S, 0.095 * S],
    [0.088 * S, 0.24 * S],
    [0.048 * S, 0.255 * S],
    [0.034 * S, 0.175 * S],
    [0, 0.155 * S],
    [-0.034 * S, 0.175 * S],
    [-0.048 * S, 0.255 * S],
    [-0.088 * S, 0.24 * S],
    [-0.062 * S, 0.095 * S]
  ];
  const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    forkProfile, 0.048 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const forkFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.044 * S, 0.14 * S, 0.010 * S, 2, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * (L.rDeck * 0.58);
    const foot = makeMesh(`cradle_foot_${tag}`, forkFootGeo, matBrass);
    foot.position.set(fx, L.deckTopY + 0.016 * S, 0);
    animGroup.add(foot);

    const fork = markNamedPart(makeMesh(`cradle_fork_${tag}`, forkGeo, matIron));
    fork.position.set(fx, L.deckTopY + 0.012 * S, 0);
    animGroup.add(fork);

    const stud = makeMesh(`cradle_rivet_${tag}`, rivetGeo, matBrass);
    stud.position.set(fx + sx * 0.026 * S, L.deckTopY + 0.12 * S, 0);
    animGroup.add(stud);
  }
  forkGeo.dispose();
  forkFootGeo.dispose();
  rivetGeo.dispose();

  // 5. Central Energy Core Emitter (`core_pivot`)
  const emitterCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.105 * S, 0],
    [0.095 * S, 0.022 * S],
    [0.068 * S, 0.042 * S],
    [0.052 * S, 0.046 * S],
    [0, 0.046 * S]
  ], 8, null, 35));
  const emitterCollar = markNamedPart(makeMesh('core_emitter_collar', emitterCollarGeo, matBrass));
  emitterCollar.position.set(0, L.basinFloorTopY - 0.008 * S, 0);
  animGroup.add(emitterCollar);
  emitterCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.basinFloorTopY + 0.036 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y' }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.058 * S, 0)));
  coreCrystalGeo.scale(0.85, 1.35, 0.85);
  const coreCrystal = markNamedPart(makeMesh('core_emitter_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.position.set(0, 0.042 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  // 6. Optional Corner Containment Pylons (`hasGuardClamps`)
  if (L.hasGuardClamps) {
    const pylonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.038 * S, 0],
      [0.052 * S, 0],
      [0.068 * S, 0.15 * S],
      [0.028 * S, 0.25 * S],
      [-0.024 * S, 0.23 * S],
      [-0.042 * S, 0.09 * S]
    ], 0.058 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
    const tipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rPylon = L.rDeck * 0.80;
      const px = ca * rPylon;
      const pz = sa * rPylon;

      const pylon = markNamedPart(makeMesh(`guard_pylon_${i + 1}`, pylonGeo, matIron));
      pylon.position.set(px, L.deckBotY + 0.06 * S, pz);
      pylon.rotation.y = -ang;
      animGroup.add(pylon);

      const tip = makeMesh(`guard_pylon_tip_${i + 1}`, tipGeo, matCore, false);
      tip.position.set(ca * (rPylon - 0.010 * S), L.deckBotY + 0.305 * S, sa * (rPylon - 0.010 * S));
      animGroup.add(tip);

      makeStrutBetween(
        `guard_brace_${i + 1}`,
        [ca * (L.rColTop - 0.02 * S), L.deckBotY + 0.03 * S, sa * (L.rColTop - 0.02 * S)],
        [px, L.deckTopY + 0.08 * S, pz],
        [0.018 * S, 0.014 * S],
        matBrass,
        { embed: 0.018 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pylonGeo.dispose();
    tipGeo.dispose();
  }

  // 7. Optional Spinning Arcane Containment Halo (`hasArcaneHalo`)
  let weaponSocketParent = animGroup;
  let weaponSocketPos = [0, L.weaponCenterY, 0];

  if (L.hasArcaneHalo) {
    const haloPivot = markNamedPart(mountPivotAtLocal('cradle_ring_pivot', animGroup, [0, L.weaponCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y' }
    }));

    const haloPts = [];
    const ringSegs = 24;
    for (let i = 0; i < ringSegs; i++) {
      const a = (i / ringSegs) * Math.PI * 2;
      haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
    }
    const haloGeo = makeTaperedTube(haloPts, 0.013 * S, 36, 6, {
      closed: true,
      profile: 'd_trim',
      aspect: 1.5,
      normalHint: [0, 1, 0]
    });
    const haloMesh = markNamedPart(makeMesh('cradle_arcane_halo', haloGeo, matHalo, false));
    haloMesh.userData.allowFloat = true;
    haloPivot.add(haloMesh);
    haloGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const shard = makeMesh(`cradle_halo_shard_${i + 1}`, shardGeo, matBrass, false);
      shard.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
      shard.rotation.y = -a;
      shard.userData.allowFloat = true;
      haloPivot.add(shard);
    }
    shardGeo.dispose();

    weaponSocketParent = animGroup;
    weaponSocketPos = [0, L.weaponCenterY, 0];
  }

  // 8. Hardware Sockets & Analytical Colliders
  addSocket('top_stack', weaponSocketParent, weaponSocketPos, [0, 0, 0], {
    accepts: ['weapon_melee', 'weapon_ranged', 'shield', 'pickup']
  });
  addSocket('slot_1', corePivot, [0, 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider([baseMesh, midMesh, colMesh, deckMesh], {
    name: 'col_plinth_body',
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