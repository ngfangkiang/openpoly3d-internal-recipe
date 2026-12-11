// Asset: arena_fury_shrine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Sculpted combat-arena fury buff shrine with stepped octagonal stone dais, horned iron pylons,
// brazier pedestal, levitating fury crystal core, orbiting rune halo, and battle-trophy rear rack.

export const meta = {
  id: 'arena_fury_shrine',
  name: 'Arena Fury Shrine',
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
  affordances: ['placeable_floor', 'buff_trigger', 'glowing_core', 'customizable_colorway'],
  sceneTags: ['arena', 'shrine', 'fury', 'altar', 'buff', 'trigger', 'dungeon', 'brazier', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the altar brazier basin for ember VFX or offering pickups',
    top_stack: 'Crown apex above the levitating fury crystal for overhead status sigils',
    slot_1: 'Front altar offering ledge for small relics, potions, or combat tokens',
    vfx_origin: 'Attached to core_pivot for pulsing fury aura and burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_obsidian',
      options: ['crimson_obsidian', 'gilded_colosseum', 'frost_berserker']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.15,
      min: 1.70,
      max: 2.65,
      step: 0.05
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 4,
      step: 2
    },
    hasRuneHalo: {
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
      label: 'Crimson Obsidian Fury Shrine',
      values: {
        colorway: 'crimson_obsidian',
        accentColor: '',
        shrineHeight: 2.15,
        pillarCount: 4,
        hasRuneHalo: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Twin-Horn Altar',
      values: {
        colorway: 'gilded_colosseum',
        accentColor: '',
        shrineHeight: 1.75,
        pillarCount: 2,
        hasRuneHalo: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Colosseum War Shrine',
      values: {
        colorway: 'gilded_colosseum',
        accentColor: '#FF9E2C',
        shrineHeight: 2.60,
        pillarCount: 4,
        hasRuneHalo: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Overcharged Bloodmoon Shrine',
      values: {
        colorway: 'crimson_obsidian',
        accentColor: '#FF3B6B',
        shrineHeight: 2.20,
        pillarCount: 4,
        hasRuneHalo: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Frost Berserker Twin Spire',
      values: {
        colorway: 'frost_berserker',
        accentColor: '#00E5FF',
        shrineHeight: 2.00,
        pillarCount: 2,
        hasRuneHalo: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'arena_shield_shrine',
    'gladiator_weapon_rack',
    'colosseum_flame_brazier',
    'berserker_war_banner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, rand, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeOffsetGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_obsidian', 'gilded_colosseum', 'frost_berserker'], 'crimson_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineHeight = clamp(options.shrineHeight, 1.70, 2.65, 2.15);
  const rawPillars = clampInt(options.pillarCount, 2, 4, 4);
  const pillarCount = rawPillars >= 3 ? 4 : 2;
  const hasRuneHalo = options.hasRuneHalo !== undefined ? Boolean(options.hasRuneHalo) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineHeight, pillarCount, hasRuneHalo, nightMode, scale: scaleVal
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
    crimson_obsidian: {
      stone: '#484E5A',
      stoneDark: '#30353F',
      iron: '#2B303A',
      brass: '#D49B42',
      cloth: '#A82A38',
      core: '#FF452E',
      rune: '#FF8A2B'
    },
    gilded_colosseum: {
      stone: '#9C907E',
      stoneDark: '#706658',
      iron: '#3B414B',
      brass: '#DFAA46',
      cloth: '#B83242',
      core: '#FF9E2C',
      rune: '#FFD15C'
    },
    frost_berserker: {
      stone: '#6B7786',
      stoneDark: '#475261',
      iron: '#333C49',
      brass: '#B8C6D6',
      cloth: '#2B5C9E',
      core: '#00E5FF',
      rune: '#6BF0FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_obsidian;
  const coreHex = resolveHex(accentColor, pal.core);
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const totalH = shrineHeight * S;
  const step1H = 0.16 * S;
  const step2H = 0.14 * S;
  const daisTopY = step1H + step2H - 0.012 * S;
  const rPlinth = 0.78 * S;
  const rDais = 0.60 * S;
  const pedH = clamp(totalH * 0.36, 0.56 * S, 0.96 * S, 0.76 * S);
  const rPedBase = 0.28 * S;
  const rPedWaist = 0.19 * S;
  const bowlH = 0.22 * S;
  const rBowlOuter = 0.33 * S;
  const bowlBaseY = daisTopY + pedH - 0.02 * S;
  const bowlRimY = bowlBaseY + bowlH;
  const coreY = bowlRimY + 0.34 * S;
  const coreH = clamp(totalH * 0.24, 0.38 * S, 0.64 * S, 0.50 * S);
  const rCore = 0.14 * S;
  const rHalo = 0.38 * S;
  const pylonOrbitR = 0.53 * S;
  const pylonH = clamp(totalH * 0.68, 1.15 * S, 1.85 * S, 1.46 * S);
  const rCrest = 0.145 * S;

  const L = strictLayout({
    S, totalH, step1H, step2H, daisTopY,
    rPlinth, rDais, pedH, rPedBase, rPedWaist,
    bowlH, rBowlOuter, bowlBaseY, bowlRimY,
    coreY, coreH, rCore, rHalo,
    pylonOrbitR, pylonH, rCrest,
    pillarCount, hasRuneHalo
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_shrine_stone_dark', 'stone_mineral', {
    color: pal.stoneDark,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_shrine_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matCloth = makeMat('mat_shrine_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCore = makeMat('mat_shrine_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRune = makeMat('mat_shrine_rune', 'emissive_core', {
    color: runeHex,
    roughness: 0.18,
    metalness: 0.12,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.25 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 1.15, pulseAmpRange: [0.82, 1.22] });
  registerMaterialEffect(matRune, { pulseHz: 0.75, pulseAmpRange: [0.85, 1.15] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_obsidian;
    const cHex = rHex(applied.accentColor, p.core);
    const rnHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_stone_dark) matByName.mat_shrine_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_shrine_iron) matByName.mat_shrine_iron.color.set(p.iron);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_cloth) matByName.mat_shrine_cloth.color.set(p.cloth);
    if (matByName.mat_shrine_core) {
      matByName.mat_shrine_core.color.set(cHex);
      setDayEmissive(matByName.mat_shrine_core, cHex, 0.42);
      setNightEmissive(matByName.mat_shrine_core, cHex, 1.55);
    }
    if (matByName.mat_shrine_rune) {
      matByName.mat_shrine_rune.color.set(rnHex);
      setDayEmissive(matByName.mat_shrine_rune, rnHex, 0.24);
      setNightEmissive(matByName.mat_shrine_rune, rnHex, 1.25);
    }
  });

  // Helper to build an octagonal 2D footprint
  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // 1. Stepped Octagonal Stone Dais (Primary Base)
  const step1Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rPlinth), L.step1H, 0.018 * S,
    { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
  ));
  const step1Mesh = markNamedPart(makeMesh('shrine_plinth_lower', step1Geo, matStoneDark));
  step1Mesh.position.set(0, L.step1H * 0.5, 0);
  animGroup.add(step1Mesh);
  step1Geo.dispose();

  const step2Geo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rDais), L.step2H, 0.016 * S,
    { axis: 'y', cornerRadius: 0.024 * S, bevelSegments: 2 }
  ));
  const step2Mesh = markNamedPart(makeMesh('shrine_plinth_upper', step2Geo, matStone));
  step2Mesh.position.set(0, L.step1H + L.step2H * 0.5 - 0.012 * S, 0);
  animGroup.add(step2Mesh);
  step2Geo.dispose();

  // Front approach threshold step (+Z)
  const threshGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.step1H * 0.88, 0.22 * S, 0.016 * S, 2, 2.35, 0.92));
  const threshMesh = markNamedPart(makeMesh('shrine_front_threshold', threshGeo, matStone));
  threshMesh.position.set(0, L.step1H * 0.44, L.rPlinth * 0.86);
  animGroup.add(threshMesh);
  threshGeo.dispose();

  // 4 Heavy Corner Buttress Blocks around lower plinth
  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.step1H + 0.05 * S, 0.16 * S, 0.016 * S, 2, 2.4, 0.88));
  const buttressAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (let i = 0; i < 4; i++) {
    const ang = buttressAngles[i];
    const b = makeMesh(`shrine_corner_buttress_${i + 1}`, buttressGeo, matIron);
    b.position.set(Math.cos(ang) * L.rPlinth * 0.84, (L.step1H + 0.05 * S) * 0.5, Math.sin(ang) * L.rPlinth * 0.84);
    b.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(b);
  }
  buttressGeo.dispose();

  // Radiating Floor Brass Rune Inlays on upper dais (proud by 8mm, zero crossing)
  const floorStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.016 * S, (L.rDais - L.rPedBase) * 0.82, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4;
    const midR = (L.rPedBase + L.rDais * 0.92) * 0.5;
    const strip = makeMesh(`shrine_floor_inlay_${i + 1}`, floorStripGeo, i % 2 === 0 ? matBrass : matIron);
    strip.position.set(Math.sin(ang) * midR, L.daisTopY + 0.004 * S, Math.cos(ang) * midR);
    strip.rotation.y = ang;
    animGroup.add(strip);
  }
  floorStripGeo.dispose();

  // 2. Sculpted Central Altar Pedestal & Brazier Basin
  const pedProfile = [
    [0, 0],
    [L.rPedBase * 1.06, 0],
    [L.rPedBase * 1.02, L.pedH * 0.10],
    [L.rPedBase * 0.86, L.pedH * 0.22],
    [L.rPedWaist, L.pedH * 0.54],
    [L.rPedWaist * 1.08, L.pedH * 0.78],
    [L.rPedBase * 0.96, L.pedH * 0.92],
    [L.rPedBase * 1.04, L.pedH],
    [0, L.pedH]
  ];
  const pedGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(pedProfile, 8)));
  const pedMesh = markNamedPart(makeMesh('shrine_altar_pedestal', pedGeo, matStoneDark));
  pedMesh.position.set(0, L.daisTopY - 0.018 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Pedestal Brass Collar Ring + Rivets
  const collarGeo = new THREE.TorusGeometry(L.rPedWaist * 1.08, 0.022 * S, 8, lodSeg(16, 12));
  const collarMesh = makeMesh('shrine_pedestal_collar', collarGeo, matBrass);
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.daisTopY + L.pedH * 0.54, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Heavy Forged Brazier Basin (closed watertight lathe profile)
  const bowlProfile = [
    [0, 0],
    [L.rPedBase * 0.88, 0],
    [L.rBowlOuter * 0.86, L.bowlH * 0.34],
    [L.rBowlOuter * 1.04, L.bowlH * 0.78],
    [L.rBowlOuter * 1.08, L.bowlH],
    [L.rBowlOuter * 0.88, L.bowlH],
    [L.rBowlOuter * 0.72, L.bowlH * 0.42],
    [0, L.bowlH * 0.36]
  ];
  const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile(bowlProfile, lodSeg(16, 12)));
  const bowlMesh = markNamedPart(makeMesh('shrine_brazier_bowl', bowlGeo, matIron));
  bowlMesh.position.set(0, L.bowlBaseY, 0);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // 4 Forged Brass Rim Claws gripping the brazier
  const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, 0], [0.032 * S, 0], [0.022 * S, 0.14 * S], [0, 0.20 * S], [-0.022 * S, 0.14 * S]],
    0.038 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const claw = makeMesh(`shrine_brazier_claw_${i + 1}`, clawGeo, matBrass);
    claw.position.set(Math.cos(ang) * L.rBowlOuter * 0.96, L.bowlRimY - 0.04 * S, Math.sin(ang) * L.rBowlOuter * 0.96);
    claw.rotation.y = -ang + Math.PI * 0.5;
    claw.rotation.x = -0.22;
    animGroup.add(claw);
  }
  clawGeo.dispose();

  // Glowing Ember Bed inside brazier
  const emberGeo = makeSmoothBlob(L.rBowlOuter * 0.64, {
    wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
  });
  const emberMesh = markNamedPart(makeMesh('shrine_ember_bed', emberGeo, matCore, false));
  emberMesh.position.set(0, L.bowlBaseY + L.bowlH * 0.56, 0);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  // Charred slag coals nestled on ember bed
  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.048 * S, 0)));
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 + 0.3;
    const coal = makeMesh(`shrine_ember_coal_${i + 1}`, coalGeo, matStoneDark);
    coal.position.set(Math.cos(a) * L.rBowlOuter * 0.42, L.bowlBaseY + L.bowlH * 0.64, Math.sin(a) * L.rBowlOuter * 0.42);
    coal.rotation.set(rand() * 0.8, rand() * 1.6, rand() * 0.8);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 3. Front Fury Crest Medallion (+Z) & Rear War-Gong Plate (-Z) with Circular Decals
  const bossGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rCrest * 1.06, -0.022 * S],
    [L.rCrest * 1.06, 0.008 * S],
    [L.rCrest * 0.94, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(18, 12));
  bossGeo.rotateX(Math.PI * 0.5);

  const frontBoss = markNamedPart(makeMesh('shrine_front_crest_boss', bossGeo, matBrass));
  frontBoss.position.set(0, L.daisTopY + L.pedH * 0.56, L.rPedWaist * 1.12);
  animGroup.add(frontBoss);

  const rearBoss = markNamedPart(makeMesh('shrine_rear_sigil_boss', bossGeo, matIron));
  rearBoss.position.set(0, L.daisTopY + L.pedH * 0.56, -L.rPedWaist * 1.12);
  rearBoss.rotation.y = Math.PI;
  animGroup.add(rearBoss);
  bossGeo.dispose();

  const matFuryCrestDecal = makeCanvasDecal('mat_shrine_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#24191C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E0A845';
    ctx2d.lineWidth = w * 0.055;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    // Stylized crossed arena fury flame emblem
    ctx2d.fillStyle = '#FF5232';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - h * 0.30);
    ctx2d.lineTo(cx + w * 0.16, cy + h * 0.04);
    ctx2d.lineTo(cx + w * 0.06, cy + h * 0.02);
    ctx2d.lineTo(cx + w * 0.12, cy + h * 0.28);
    ctx2d.lineTo(cx, cy + h * 0.16);
    ctx2d.lineTo(cx - w * 0.12, cy + h * 0.28);
    ctx2d.lineTo(cx - w * 0.06, cy + h * 0.02);
    ctx2d.lineTo(cx - w * 0.16, cy + h * 0.04);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFE08A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + h * 0.02, w * 0.07, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.32,
    metalness: 0.28,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  mountSurfaceDecal('shrine_front_crest_decal', frontBoss, matFuryCrestDecal, [L.rCrest * 1.66, L.rCrest * 1.66], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('shrine_rear_sigil_decal', rearBoss, matFuryCrestDecal, [L.rCrest * 1.66, L.rCrest * 1.66], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Crimson Altar Cloth Banner draping down front pedestal (-Y below boss)
  const bannerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0], [0.095 * S, 0], [0.085 * S, -0.26 * S], [0, -0.34 * S], [-0.085 * S, -0.26 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const frontBanner = markNamedPart(makeMesh('shrine_front_banner', bannerGeo, matCloth));
  frontBanner.position.set(0, L.daisTopY + L.pedH * 0.44, L.rPedBase * 0.88);
  frontBanner.rotation.x = -0.14;
  animGroup.add(frontBanner);
  bannerGeo.dispose();

  // 4. Horned Iron & Obsidian Arena Pylons (2 or 4 via pillarCount)
  const pylonAngles = L.pillarCount === 4
    ? [Math.PI * 0.22, Math.PI * 0.78, -Math.PI * 0.78, -Math.PI * 0.22]
    : [0, Math.PI];

  const pylonBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.22 * S, 0.20 * S, 0.018 * S, 2, 2.4, 0.86));
  const hornCurveGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.068 * S, 0],
      [0.068 * S, 0],
      [0.082 * S, L.pylonH * 0.48],
      [0.025 * S, L.pylonH * 0.86],
      [-0.085 * S, L.pylonH],
      [-0.042 * S, L.pylonH * 0.72],
      [-0.056 * S, L.pylonH * 0.34]
    ],
    0.095 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const runeInlayGeo = makeRoundedBox(0.032 * S, L.pylonH * 0.34, 0.112 * S, 0.006 * S, 1, 2.4);
  const bandCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.052 * S, 0.132 * S, 0.010 * S, 1, 2.8));

  for (let i = 0; i < pylonAngles.length; i++) {
    const ang = pylonAngles[i];
    const px = Math.cos(ang) * L.pylonOrbitR;
    const pz = Math.sin(ang) * L.pylonOrbitR;
    const pylonGrp = new THREE.Group();
    pylonGrp.name = `shrine_pylon_group_${i + 1}`;
    pylonGrp.position.set(px, L.daisTopY - 0.016 * S, pz);
    // Face inward toward shrine center so horn tips curve over the crystal
    pylonGrp.rotation.y = -ang;
    animGroup.add(pylonGrp);

    const pBase = makeMesh(`shrine_pylon_base_${i + 1}`, pylonBaseGeo, matStoneDark);
    pBase.position.set(0, 0.11 * S, 0);
    pylonGrp.add(pBase);

    const pHorn = markNamedPart(makeMesh(`shrine_pylon_horn_${i + 1}`, hornCurveGeo, matIron));
    pHorn.position.set(0, 0.16 * S, 0);
    pylonGrp.add(pHorn);

    const pBand = makeMesh(`shrine_pylon_collar_${i + 1}`, bandCollarGeo, matBrass);
    pBand.position.set(0.008 * S, 0.16 * S + L.pylonH * 0.36, 0);
    pylonGrp.add(pBand);

    const pRune = makeMesh(`shrine_pylon_rune_${i + 1}`, runeInlayGeo, matRune, false);
    pRune.position.set(0.006 * S, 0.16 * S + L.pylonH * 0.52, 0);
    pylonGrp.add(pRune);

    // Forged Iron Chain Strut bridging pylon collar to central brazier rim
    const pFrom = [
      px - Math.cos(ang) * 0.04 * S,
      L.daisTopY + 0.16 * S + L.pylonH * 0.36,
      pz - Math.sin(ang) * 0.04 * S
    ];
    const pTo = [
      Math.cos(ang) * (L.rBowlOuter * 0.96),
      L.bowlRimY - 0.03 * S,
      Math.sin(ang) * (L.rBowlOuter * 0.96)
    ];
    makeStrutBetween(`shrine_chain_bridge_${i + 1}`, pFrom, pTo, [0.016 * S, 0.014 * S], matIron, {
      embed: 0.025 * S,
      radialSeg: 8,
      parent: animGroup
    });
  }
  pylonBaseGeo.dispose();
  hornCurveGeo.dispose();
  runeInlayGeo.dispose();
  bandCollarGeo.dispose();

  // 5. Hero Asymmetry & Rear Battle-Trophy Detail (Back-3/4 Polish)
  // Embedded Challenger's Greatsword Fragment on right-front dais corner (+X, +Z)
  const trophyBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.038 * S, 0], [0.038 * S, 0], [0.046 * S, 0.36 * S], [0, 0.46 * S], [-0.046 * S, 0.36 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const trophyGroup = new THREE.Group();
  trophyGroup.name = 'shrine_challenger_trophy';
  trophyGroup.position.set(L.rDais * 0.62, L.daisTopY - 0.025 * S, L.rDais * 0.56);
  trophyGroup.rotation.set(0.18, -0.52, -0.22);
  animGroup.add(trophyGroup);

  const trophyBlade = markNamedPart(makeMesh('shrine_embedded_blade', trophyBladeGeo, matIron));
  trophyBlade.position.set(0, 0, 0);
  trophyGroup.add(trophyBlade);

  const trophyGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const trophyGuard = makeMesh('shrine_blade_guard', trophyGuardGeo, matBrass);
  trophyGuard.position.set(0, 0.34 * S, 0);
  trophyGroup.add(trophyGuard);

  const trophyPommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.14 * S, 0.034 * S, 0.010 * S, 1, 2.6));
  const trophyPommel = makeMesh('shrine_blade_hilt', trophyPommelGeo, matCloth);
  trophyPommel.position.set(0, 0.42 * S, 0);
  trophyGroup.add(trophyPommel);
  trophyBladeGeo.dispose();
  trophyGuardGeo.dispose();
  trophyPommelGeo.dispose();

  // Rear Heavy Chain Anchor Bollard (-Z)
  const rearBollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.09 * S, 0],
    [0.075 * S, 0.18 * S],
    [0.105 * S, 0.24 * S],
    [0.08 * S, 0.28 * S],
    [0, 0.28 * S]
  ], 8));
  const rearBollard = markNamedPart(makeMesh('shrine_rear_bollard', rearBollardGeo, matIron));
  rearBollard.position.set(0, L.daisTopY - 0.018 * S, -L.rDais * 0.72);
  animGroup.add(rearBollard);
  rearBollardGeo.dispose();

  const rearRingGeo = new THREE.TorusGeometry(0.052 * S, 0.014 * S, 8, 12);
  const rearRing = makeMesh('shrine_rear_chain_ring', rearRingGeo, matBrass);
  rearRing.position.set(0, L.daisTopY + 0.16 * S, -L.rDais * 0.72 - 0.075 * S);
  rearRing.rotation.x = 0.28;
  animGroup.add(rearRing);
  rearRingGeo.dispose();

  // 6. Standard Energy Core Pivot (core_pivot) — Levitating Fury Crystal + Orbiting Shardlets
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 22, spinAxis: 'y', bobAmpMeters: 0.045 * S, bobHz: 0.9 }
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_tilt_offset', { rot: [0.06, 0, -0.05] });

  const crystalProfile = [
    [0, -L.coreH * 0.52],
    [L.rCore * 0.78, -L.coreH * 0.18],
    [L.rCore, L.coreH * 0.08],
    [L.rCore * 0.62, L.coreH * 0.34],
    [0, L.coreH * 0.54]
  ];
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(crystalProfile, 6)));
  const crystalMesh = markNamedPart(makeMesh('shrine_fury_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  coreOffset.add(crystalMesh);
  crystalGeo.dispose();

  // Forged Brass Equatorial Cage gripping the crystal
  const cageGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(L.rCore * 1.16, 0.018 * S, 6, 6)));
  const cageMesh = makeMesh('shrine_crystal_cage', cageGeo, matBrass);
  cageMesh.rotation.x = Math.PI * 0.5;
  cageMesh.userData.allowFloat = true;
  coreOffset.add(cageMesh);
  cageGeo.dispose();

  // 4 Floating Micro-Shards orbiting crystal
  const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.042 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2 + Math.PI / 4;
    const shard = makeMesh(`shrine_core_shard_${i + 1}`, shardGeo, matRune, false);
    shard.position.set(
      Math.cos(a) * L.rCore * 1.68,
      (i % 2 === 0 ? 0.07 : -0.06) * S,
      Math.sin(a) * L.rCore * 1.68
    );
    shard.scale.set(0.65, 1.45, 0.65);
    shard.rotation.set(0.25 * i, a, 0.2);
    shard.userData.allowFloat = true;
    coreOffset.add(shard);
  }
  shardGeo.dispose();

  // 7. Optional Orbiting Fury Rune Halo (ring_outer_pivot)
  if (L.hasRuneHalo) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: -14, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.6 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_tilt_offset', { rot: [0.22, 0, -0.14] });

    const haloPts = [];
    const haloSteps = lodSeg(20, 14);
    for (let i = 0; i < haloSteps; i++) {
      const a = (i / haloSteps) * Math.PI * 2;
      haloPts.push([Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo]);
    }
    const haloGeo = makeTaperedTube(haloPts, 0.020 * S, haloSteps, 6, {
      closed: true,
      profile: 'rect',
      aspect: 1.8,
      normalHint: [0, 1, 0]
    });
    const haloMesh = markNamedPart(makeMesh('shrine_rune_halo', haloGeo, matIron));
    haloMesh.userData.allowFloat = true;
    ringOffset.add(haloMesh);
    haloGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.028 * S, 0], [0.028 * S, 0], [0, 0.11 * S]],
      0.022 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }
    ));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2;
      const cleat = makeMesh(`shrine_halo_spike_${i + 1}`, cleatGeo, i % 2 === 0 ? matBrass : matRune, false);
      cleat.position.set(Math.cos(a) * (L.rHalo + 0.012 * S), 0, Math.sin(a) * (L.rHalo + 0.012 * S));
      cleat.rotation.y = -a + Math.PI * 0.5;
      cleat.rotation.x = Math.PI * 0.5;
      cleat.userData.allowFloat = true;
      ringOffset.add(cleat);
    }
    cleatGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bowlRimY - 0.03 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.coreY + L.coreH * 0.62, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.daisTopY, L.rDais * 0.72], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_origin', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addCollider({
    name: 'col_shrine_dais',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.daisTopY * 0.5, 0],
    halfExtents: [L.rPlinth * 0.96, L.daisTopY * 0.5, L.rPlinth * 0.96],
    layer: 'prop'
  });
  addCollider({
    name: 'col_shrine_spire',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.daisTopY + (L.totalH - L.daisTopY) * 0.5, 0],
    halfExtents: [L.pylonOrbitR + 0.10 * S, (L.totalH - L.daisTopY) * 0.5, L.pylonOrbitR + 0.10 * S],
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