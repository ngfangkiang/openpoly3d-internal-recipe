// Asset: wizard_rune_stone | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Standing arcane monolith on a stepped octagonal plinth with glowing rune inlays, levitating crown crystal, and optional boundary pillars.

export const meta = {
  id: 'wizard_rune_stone',
  name: 'Wizard Rune Stone',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'arcane_waypoint', 'interactive_shrine', 'customizable_colorway'],
  sceneTags: ['dungeon', 'wizard', 'rune', 'stone', 'arcane', 'monolith', 'shrine', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level ritual interaction point in front of the primary rune face',
    top_stack: 'Crown apex above the levitating crystal for aura or status VFX',
    slot_1: 'Plinth offering ledge for placing potions, tomes, or small relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcane_cobalt',
      options: ['arcane_cobalt', 'elder_emerald', 'ember_obsidian']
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
      max: 2.50,
      step: 0.05
    },
    hasArcaneHalo: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pillarCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 0,
      max: 4,
      step: 2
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
      label: 'Arcane Cobalt Waystone',
      values: { colorway: 'arcane_cobalt', accentColor: '', stoneHeight: 1.85, hasArcaneHalo: true, pillarCount: 2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Field Marker',
      values: { colorway: 'elder_emerald', accentColor: '', stoneHeight: 1.35, hasArcaneHalo: false, pillarCount: 0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Archmage Obelisk',
      values: { colorway: 'arcane_cobalt', accentColor: '#FF3B6B', stoneHeight: 2.45, hasArcaneHalo: true, pillarCount: 4, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Awakened Night Monolith',
      values: { colorway: 'ember_obsidian', accentColor: '#00E5FF', stoneHeight: 1.95, hasArcaneHalo: true, pillarCount: 4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Elder Grove Shrine',
      values: { colorway: 'elder_emerald', accentColor: '#FF9E2C', stoneHeight: 1.65, hasArcaneHalo: false, pillarCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spell_pedestal',
    'wizard_crystal_staff',
    'glowing_mana_potion',
    'ancient_grimoire_tome'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcane_cobalt', 'elder_emerald', 'ember_obsidian'], 'arcane_cobalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stoneHeight = clamp(options.stoneHeight, 1.35, 2.50, 1.85);
  const hasArcaneHalo = options.hasArcaneHalo !== undefined ? Boolean(options.hasArcaneHalo) : true;
  const pillarCountRaw = clampInt(options.pillarCount, 0, 4, 2);
  const pillarCount = pillarCountRaw >= 3 ? 4 : (pillarCountRaw >= 1 ? 2 : 0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stoneHeight, hasArcaneHalo, pillarCount, nightMode, scale: scaleVal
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
    arcane_cobalt:  { stone: '#76808E', stoneDark: '#525A66', iron: '#3A424D', brass: '#D4A24C', moss: '#4C7A52', rune: '#00E5FF' },
    elder_emerald:  { stone: '#808780', stoneDark: '#5B635B', iron: '#3E4640', brass: '#C99A48', moss: '#4E8F4E', rune: '#3BFF9C' },
    ember_obsidian: { stone: '#575A64', stoneDark: '#3A3D47', iron: '#2C313A', brass: '#D68B45', moss: '#5C5449', rune: '#FF6B2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcane_cobalt;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPlinthBase = 0.72 * S;
  const hPlinthBase = 0.14 * S;
  const rPlinthMid = 0.56 * S;
  const hPlinthMid = 0.11 * S;
  const rPlinthCap = 0.42 * S;
  const hPlinthCap = 0.08 * S;
  const plinthTopY = hPlinthBase + hPlinthMid + hPlinthCap;

  const monoH = stoneHeight * S;
  const monoWBot = 0.56 * S;
  const monoWMid = 0.46 * S;
  const monoWTop = 0.24 * S;
  const monoD = 0.28 * S;
  const monoEmbed = 0.06 * S;
  const monoBaseY = plinthTopY - monoEmbed;
  const monoTopY = monoBaseY + monoH;

  const rCrystal = 0.105 * S;
  const crystalH = 0.34 * S;
  const coreY = monoTopY + 0.22 * S;
  const rHalo = 0.28 * S;
  const rPillar = 0.085 * S;
  const pillarH = 0.54 * S;
  const rPillarOrbit = rPlinthBase + 0.22 * S;

  const L = strictLayout({
    S, rPlinthBase, hPlinthBase, rPlinthMid, hPlinthMid, rPlinthCap, hPlinthCap, plinthTopY,
    monoH, monoWBot, monoWMid, monoWTop, monoD, monoEmbed, monoBaseY, monoTopY,
    rCrystal, crystalH, coreY, rHalo, rPillar, pillarH, rPillarOrbit,
    hasArcaneHalo, pillarCount
  });

  const matStone = makeMat('mat_stone_primary', 'stone_mineral', {
    color: pal.stone,
    roughness: Math.max(0.86, roleProfile.roughnessLadder.primary || 0.88),
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_stone_trim', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.84,
    metalness: 0.04,
    microTexture: true,
    microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_frame', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_moss_accent', 'primary_surface', {
    color: pal.moss,
    roughness: 0.88,
    metalness: 0.0
  });
  const matCrystal = makeMat('mat_rune_crystal', 'emissive_core', {
    color: runeHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const drawRuneTablet = (ctx2d, w, h, variant) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.fillStyle = runeHex;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';

    // Outer recessed carved frame
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);

    // Corner arcane ticks
    ctx2d.lineWidth = 6;
    const corners = [[42, 42], [w - 42, 42], [42, h - 42], [w - 42, h - 42]];
    for (const [cx, cy] of corners) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
      ctx2d.fill();
    }

    // Central wizard sigil spine
    const midX = w * 0.5;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(midX, 72);
    ctx2d.lineTo(midX, h - 72);
    ctx2d.stroke();

    // Arcane diamond & chevrons
    ctx2d.beginPath();
    ctx2d.moveTo(midX, 92);
    ctx2d.lineTo(midX + 68, h * 0.34);
    ctx2d.lineTo(midX, h * 0.54);
    ctx2d.lineTo(midX - 68, h * 0.34);
    ctx2d.closePath();
    ctx2d.stroke();

    if (variant === 'front') {
      ctx2d.beginPath();
      ctx2d.arc(midX, h * 0.34, 24, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(midX - 58, h * 0.66);
      ctx2d.lineTo(midX, h * 0.56);
      ctx2d.lineTo(midX + 58, h * 0.66);
      ctx2d.moveTo(midX - 44, h * 0.78);
      ctx2d.lineTo(midX, h * 0.70);
      ctx2d.lineTo(midX + 44, h * 0.78);
      ctx2d.stroke();
    } else {
      ctx2d.lineWidth = 9;
      ctx2d.beginPath();
      ctx2d.moveTo(midX - 52, h * 0.64);
      ctx2d.lineTo(midX + 52, h * 0.64);
      ctx2d.moveTo(midX - 36, h * 0.76);
      ctx2d.lineTo(midX + 36, h * 0.76);
      ctx2d.stroke();
    }
  };

  const matRuneFront = makeCanvasDecal('mat_rune_decal_front', (ctx2d, w, h) => drawRuneTablet(ctx2d, w, h, 'front'), {
    width: 256, height: 512, roughness: 0.28, metalness: 0.1,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matRuneBack = makeCanvasDecal('mat_rune_decal_back', (ctx2d, w, h) => drawRuneTablet(ctx2d, w, h, 'back'), {
    width: 256, height: 512, roughness: 0.28, metalness: 0.1,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcane_cobalt;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_stone_primary) matByName.mat_stone_primary.color.set(p.stone);
    if (matByName.mat_stone_trim) matByName.mat_stone_trim.color.set(p.stoneDark);
    if (matByName.mat_iron_frame) matByName.mat_iron_frame.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_moss_accent) matByName.mat_moss_accent.color.set(p.moss);
    if (matByName.mat_rune_crystal) {
      matByName.mat_rune_crystal.color.set(gHex);
      setDayEmissive(matByName.mat_rune_crystal, gHex, 0.24);
      setNightEmissive(matByName.mat_rune_crystal, gHex, 1.45);
    }
    if (matByName.mat_rune_decal_front) {
      matByName.mat_rune_decal_front.color.set(gHex);
      setDayEmissive(matByName.mat_rune_decal_front, gHex, 0.28);
      setNightEmissive(matByName.mat_rune_decal_front, gHex, 1.45);
    }
    if (matByName.mat_rune_decal_back) {
      matByName.mat_rune_decal_back.color.set(gHex);
      setDayEmissive(matByName.mat_rune_decal_back, gHex, 0.22);
      setNightEmissive(matByName.mat_rune_decal_back, gHex, 1.25);
    }
  });

  // 1. Stepped Octagonal Stone Plinth (Big Massing)
  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthBaseGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthBase), L.hPlinthBase, 0.018 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinthBase = markNamedPart(makeMesh('plinth_tier_base', plinthBaseGeo, matStoneDark));
  plinthBase.position.set(0, L.hPlinthBase * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthMid), L.hPlinthMid, 0.015 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinthMid = markNamedPart(makeMesh('plinth_tier_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.hPlinthBase + L.hPlinthMid * 0.5, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    makeOctagonPts(L.rPlinthCap), L.hPlinthCap, 0.012 * S, { axis: 'y', bevelSegments: 1 }
  )));
  const plinthCap = markNamedPart(makeMesh('plinth_tier_cap', plinthCapGeo, matStoneDark));
  plinthCap.position.set(0, L.hPlinthBase + L.hPlinthMid + L.hPlinthCap * 0.5, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  // Inlaid brass ritual circle on mid plinth step (clear of monolith, visible in top_down)
  const inlayRingGeo = new THREE.TorusGeometry(L.rPlinthMid * 0.84, 0.014 * S, 8, 24);
  const inlayRing = markNamedPart(makeMesh('plinth_inlay_ring', inlayRingGeo, matBrass));
  inlayRing.rotation.x = Math.PI * 0.5;
  inlayRing.position.set(0, L.hPlinthBase + L.hPlinthMid + 0.008 * S, 0);
  animGroup.add(inlayRing);
  inlayRingGeo.dispose();

  // 2. Carved Standing Wizard Rune Monolith (Primary Hero Silhouette)
  const monolithPts = [
    [-L.monoWBot * 0.5, 0],
    [L.monoWBot * 0.5, 0],
    [L.monoWMid * 0.52, L.monoH * 0.36],
    [L.monoWMid * 0.44, L.monoH * 0.74],
    [L.monoWTop * 0.52, L.monoH * 0.92],
    [0.06 * S, L.monoH],
    [-0.08 * S, L.monoH * 0.96],
    [-L.monoWTop * 0.56, L.monoH * 0.88],
    [-L.monoWMid * 0.48, L.monoH * 0.68],
    [-L.monoWMid * 0.54, L.monoH * 0.32]
  ];
  const monolithGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    monolithPts, L.monoD, 0.024 * S, { axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2 }
  )));
  const monolithMesh = markNamedPart(makeMesh('rune_monolith_main', monolithGeo, matStone));
  monolithMesh.position.set(0, L.monoBaseY, 0);
  animGroup.add(monolithMesh);
  monolithGeo.dispose();

  // Front & Back Glowing Carved Rune Decals
  const decalW = L.monoWMid * 0.64;
  const decalH = L.monoH * 0.48;
  mountSurfaceDecal('front_rune_decal', monolithMesh, matRuneFront, [decalW, decalH], {
    face: '+z',
    offsetUV: [0, L.monoH * 0.03],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });
  mountSurfaceDecal('back_rune_decal', monolithMesh, matRuneBack, [decalW * 0.90, decalH * 0.88], {
    face: '-z',
    offsetUV: [0, L.monoH * 0.02],
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 3. Forged Iron & Brass Hardware (Secondary Massing)
  const collarY = L.plinthTopY + 0.14 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.monoWBot * 1.04, 0.11 * S, L.monoD * 1.14, 0.018 * S, 2, 2.5
  ));
  const collarMesh = markNamedPart(makeMesh('iron_waist_collar', collarGeo, matIron));
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.24 * S, L.monoD * 1.20, 0.014 * S, 2, 2.6));
  const crownProngGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.075 * S, 0.03 * S], [0.095 * S, 0.24 * S], [0.025 * S, 0.30 * S], [-0.015 * S, 0.12 * S]],
    0.065 * S, 0.009 * S, { axis: 'z', bevelSegments: 1 }
  ));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const clampMesh = makeMesh(`iron_clamp_${sideTag}`, clampGeo, matBrass);
    clampMesh.position.set(sx * (L.monoWMid * 0.50), L.monoBaseY + L.monoH * 0.44, 0);
    animGroup.add(clampMesh);

    const prong = markNamedPart(makeMesh(`iron_crown_prong_${sideTag}`, crownProngGeo, matIron));
    prong.position.set(sx * (L.monoWTop * 0.38), L.monoTopY - 0.14 * S, 0);
    if (sx < 0) prong.rotation.y = Math.PI;
    animGroup.add(prong);
  }
  clampGeo.dispose();
  crownProngGeo.dispose();

  // Chunky 1.5x Brass Rivets on waist collar (front and back)
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const [rIdx, rx, rz] of [
    [1, -L.monoWBot * 0.34, L.monoD * 0.58],
    [2, L.monoWBot * 0.34, L.monoD * 0.58],
    [3, -L.monoWBot * 0.34, -L.monoD * 0.58],
    [4, L.monoWBot * 0.34, -L.monoD * 0.58]
  ]) {
    const rivet = makeMesh(`monolith_rivet_${rIdx}`, rivetGeo, matBrass);
    rivet.position.set(rx, collarY, rz);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // 4. Corner Plinth Bollards & Asymmetric Side Shard + Crystal Clusters (Tertiary Detail)
  const bollardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.065 * S, 0], [0.058 * S, 0.12 * S], [0.042 * S, 0.18 * S], [0, 0.21 * S]
  ], 6)));
  for (let b = 0; b < 4; b++) {
    const ang = b * (Math.PI * 0.5) + Math.PI * 0.25;
    const bx = Math.cos(ang) * (L.rPlinthBase * 0.80);
    const bz = Math.sin(ang) * (L.rPlinthBase * 0.80);
    const bollard = makeMesh(`plinth_bollard_${b + 1}`, bollardGeo, matStoneDark);
    bollard.position.set(bx, L.hPlinthBase - 0.02 * S, bz);
    animGroup.add(bollard);
  }
  bollardGeo.dispose();

  // Hero Asymmetry: Tilted weathered subsidiary rune shard embedded on +X side of plinth
  const sideShardGeo = bakeConvexEdgeHighlight(makeFaceted(makeBeveledExtrude(
    [[-0.09 * S, 0], [0.08 * S, 0], [0.06 * S, 0.38 * S], [-0.01 * S, 0.52 * S], [-0.08 * S, 0.34 * S]],
    0.12 * S, 0.014 * S, { axis: 'z', bevelSegments: 1 }
  )));
  const sideShard = markNamedPart(makeMesh('asymmetric_side_shard', sideShardGeo, matStone));
  sideShard.position.set(L.monoWBot * 0.56, L.plinthTopY - 0.05 * S, -0.04 * S);
  sideShard.rotation.set(0.05, -0.28, -0.16);
  animGroup.add(sideShard);
  sideShardGeo.dispose();

  // Subtle moss pad nestled at the base of the side shard
  const mossPadGeo = makeFaceted(makeLatheProfile([
    [0, 0], [0.11 * S, 0], [0.10 * S, 0.028 * S], [0.05 * S, 0.048 * S], [0, 0.052 * S]
  ], 7));
  const mossPad = makeMesh('plinth_moss_tuft', mossPadGeo, matMoss);
  mossPad.position.set(L.monoWBot * 0.48, L.plinthTopY - 0.015 * S, 0.07 * S);
  mossPad.rotation.y = rand() * Math.PI;
  animGroup.add(mossPad);
  mossPadGeo.dispose();

  // Crevice glowing crystal clusters embedded into plinth step
  const clusterGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0], [0.036 * S, 0.01 * S], [0.042 * S, 0.09 * S], [0, 0.16 * S]
  ], 5)));
  const clusterSpecs = [
    [-L.monoWBot * 0.46, L.plinthTopY - 0.02 * S, 0.11 * S, 0.18, 0.2, 0.24],
    [-L.monoWBot * 0.52, L.plinthTopY - 0.02 * S, 0.04 * S, -0.12, 0.8, 0.32],
    [L.monoWBot * 0.40, L.plinthTopY - 0.02 * S, -0.12 * S, -0.22, -0.4, -0.18]
  ];
  for (let ci = 0; ci < clusterSpecs.length; ci++) {
    const [cx, cy, cz, rx, ry, rz] = clusterSpecs[ci];
    const cMesh = makeMesh(`crevice_crystal_${ci + 1}`, clusterGeo, matCrystal, false);
    cMesh.position.set(cx, cy, cz);
    cMesh.rotation.set(rx, ry, rz);
    animGroup.add(cMesh);
  }
  clusterGeo.dispose();

  // 5. Levitating Energy Core Pivot (`core_pivot`) & Optional Arcane Astrolabe Halo
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.032 * S, bobHz: 0.75 }
  }));

  const crownCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -L.crystalH * 0.5],
    [L.rCrystal * 0.76, -L.crystalH * 0.14],
    [L.rCrystal, L.crystalH * 0.04],
    [L.rCrystal * 0.62, L.crystalH * 0.26],
    [0, L.crystalH * 0.5]
  ], 6)));
  const crownCrystal = markNamedPart(makeMesh('arcane_crown_crystal', crownCrystalGeo, matCrystal, false));
  crownCrystal.userData.allowFloat = true;
  corePivot.add(crownCrystal);
  crownCrystalGeo.dispose();

  if (L.hasArcaneHalo) {
    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.016 * S, 8, 24);
    const haloRing = markNamedPart(makeMesh('arcane_halo_ring', haloRingGeo, matBrass));
    haloRing.rotation.set(0.32, 0, -0.18);
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    for (let si = 0; si < 4; si++) {
      const a = (si / 4) * Math.PI * 2;
      const orbShard = makeMesh(`orbit_rune_shard_${si + 1}`, shardGeo, matCrystal, false);
      orbShard.position.set(
        Math.cos(a) * (L.rHalo + 0.055 * S),
        Math.sin(a) * 0.045 * S,
        Math.sin(a) * (L.rHalo + 0.055 * S)
      );
      orbShard.rotation.set(0.3 * si, a, 0.2 * si);
      orbShard.userData.allowFloat = true;
      corePivot.add(orbShard);
    }
    shardGeo.dispose();
  }

  // 6. Optional Flanking Boundary Rune Pillars + Draped Iron Chains (`pillarCount`: 0, 2, 4)
  if (L.pillarCount > 0) {
    const pillarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, 0],
      [L.rPillar * 1.18, 0],
      [L.rPillar * 1.05, L.pillarH * 0.16],
      [L.rPillar * 0.86, L.pillarH * 0.82],
      [L.rPillar * 0.62, L.pillarH * 0.94],
      [0, L.pillarH]
    ], 6)));
    const pillarCapCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));

    const angles = L.pillarCount === 2
      ? [0, Math.PI]
      : [0.35, Math.PI - 0.35, Math.PI + 0.35, Math.PI * 2 - 0.35];

    for (let pi = 0; pi < angles.length; pi++) {
      const ang = angles[pi];
      const px = Math.cos(ang) * L.rPillarOrbit;
      const pz = Math.sin(ang) * L.rPillarOrbit;

      const pillar = markNamedPart(makeMesh(`boundary_pillar_${pi + 1}`, pillarGeo, matStone));
      pillar.position.set(px, 0, pz);
      pillar.rotation.y = -ang;
      animGroup.add(pillar);

      const pGem = makeMesh(`boundary_pillar_gem_${pi + 1}`, pillarCapCrystalGeo, matCrystal, false);
      pGem.position.set(px, L.pillarH + 0.022 * S, pz);
      animGroup.add(pGem);

      // Bridged iron anchor chain from each boundary pillar to the plinth mid tier
      const pStart = [px * 0.92, L.pillarH * 0.68, pz * 0.92];
      const pEnd = [Math.cos(ang) * (L.rPlinthMid * 0.92), L.hPlinthBase + L.hPlinthMid * 0.65, Math.sin(ang) * (L.rPlinthMid * 0.92)];
      const pMid = [
        (pStart[0] + pEnd[0]) * 0.5,
        Math.min(pStart[1], pEnd[1]) - 0.08 * S,
        (pStart[2] + pEnd[2]) * 0.5
      ];
      const chainGeo = makeTaperedTube([pStart, pMid, pEnd], 0.015 * S, 10, 6);
      const chainMesh = makeMesh(`pillar_chain_${pi + 1}`, chainGeo, matIron);
      animGroup.add(chainMesh);
      chainGeo.dispose();

      // Solid stone plinth foot bridge for zero-gap visual grounding
      makeStrutBetween(
        `pillar_brace_${pi + 1}`,
        [px, 0.06 * S, pz],
        [Math.cos(ang) * (L.rPlinthBase * 0.88), 0.06 * S, Math.sin(ang) * (L.rPlinthBase * 0.88)],
        0.026 * S,
        matStoneDark,
        { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );
    }
    pillarGeo.dispose();
    pillarCapCrystalGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBase + 0.14 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', corePivot, [0, L.crystalH * 0.5 + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rPlinthMid * 0.42, L.hPlinthBase + L.hPlinthMid, L.rPlinthMid * 0.58], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });

  addAutoCollider([plinthBase, plinthMid, plinthCap], {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([monolithMesh, collarMesh], {
    name: 'col_monolith_shaft',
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