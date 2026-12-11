// Asset: dungeon_ritual_table | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'dungeon_ritual_table',
  name: 'Dungeon Ritual Table',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ritual_altar', 'surface_mount', 'customizable_colorway'],
  sceneTags: ['dungeon', 'ritual', 'altar', 'table', 'arcane', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the arcane summoning circle on the stone ritual slab',
    slot_1: 'Left ritual offering spot over the embroidered altar runner',
    slot_2: 'Right ritual offering spot for chalices, relics, or blades',
    top_stack: 'Upper clearance anchor above the central crystal focus for floating runes or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'mossy_crypt', 'crimson_cult']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.20,
      max: 2.00,
      step: 0.08
    },
    hasRitualOfferings: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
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
      label: 'Obsidian Arcane Altar',
      values: { colorway: 'obsidian_arcane', accentColor: '', tableWidth: 1.56, hasRitualOfferings: true, hasCornerBraziers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Bare Crypt Slab',
      values: { colorway: 'mossy_crypt', accentColor: '', tableWidth: 1.20, hasRitualOfferings: false, hasCornerBraziers: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crimson Sanctum',
      values: { colorway: 'crimson_cult', accentColor: '', tableWidth: 2.00, hasRitualOfferings: true, hasCornerBraziers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Summoning Rite',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', tableWidth: 1.64, hasRitualOfferings: true, hasCornerBraziers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Relic Table',
      values: { colorway: 'mossy_crypt', accentColor: '#FF9E2C', tableWidth: 1.44, hasRitualOfferings: true, hasCornerBraziers: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_ritual_brazier',
    'arcane_grimoire_lectern',
    'crypt_stone_pillar',
    'iron_dungeon_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    makeDiamondBlade, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'mossy_crypt', 'crimson_cult'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 1.20, 2.00, 1.56);
  const hasRitualOfferings = options.hasRitualOfferings !== undefined ? Boolean(options.hasRitualOfferings) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasRitualOfferings, hasCornerBraziers, nightMode, scale: scaleVal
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
      stone: '#5E6573', stoneDark: '#3A3F4B', iron: '#2F3540', brass: '#D4A24C',
      cloth: '#5B2B6E', leather: '#4B2E1E', wax: '#EFE5D1', rune: '#00E5FF', flame: '#FF9E2C'
    },
    mossy_crypt: {
      stone: '#6E7A72', stoneDark: '#47524A', iron: '#3A414A', brass: '#C79B4B',
      cloth: '#2E6F40', leather: '#5A3A22', wax: '#F2E7CF', rune: '#3FB950', flame: '#FFB347'
    },
    crimson_cult: {
      stone: '#59535B', stoneDark: '#363038', iron: '#2C2A32', brass: '#DFAA46',
      cloth: '#8F2436', leather: '#3F231E', wax: '#F5E9D6', rune: '#FF3B6B', flame: '#FF8C2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const topW = tableWidth * S;
  const topD = 0.92 * S;
  const topH = 0.13 * S;
  const tableY = 0.82 * S;
  const plinthH = 0.11 * S;
  const plinthW = topW * 0.92;
  const plinthD = topD * 0.90;
  const legH = tableY - topH - plinthH;
  const legW = 0.23 * S;
  const legD = topD * 0.68;
  const legSpanX = topW * 0.34;
  const runnerX = -topW * 0.27;
  const runnerW = Math.min(0.32 * S, topW * 0.24);
  const coreZ = -0.04 * S;

  const L = strictLayout({
    S, topW, topD, topH, tableY, plinthH, plinthW, plinthD,
    legH, legW, legD, legSpanX, runnerX, runnerW, coreZ
  });

  const smoothVal = Math.max(2.2, Math.min(2.6, roleProfile.smoothness || 2.35));

  const matStone = makeMat('mat_ritual_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_ritual_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.84, metalness: 0.04, weathering: 'subtle'
  });
  const matIron = makeMat('mat_ritual_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_ritual_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_ritual_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_ritual_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matWax = makeMat('mat_ritual_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRuneCore = makeMat('mat_ritual_rune_core', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_ritual_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.0,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.65 : 0.65,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.65,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.65
  });

  const matCircleDecal = makeCanvasDecal('mat_ritual_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(22, 24, 32, 0.52)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a0 = (i * Math.PI * 2) / 6 - Math.PI * 0.5;
      const a1 = ((i + 2) * Math.PI * 2) / 6 - Math.PI * 0.5;
      ctx2d.moveTo(cx + Math.cos(a0) * w * 0.34, cy + Math.sin(a0) * w * 0.34);
      ctx2d.lineTo(cx + Math.cos(a1) * w * 0.34, cy + Math.sin(a1) * w * 0.34);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = runeHex;
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const glyphs = ['I', 'V', 'X', 'A', 'O', 'M', 'S', 'R'];
    for (let i = 0; i < glyphs.length; i++) {
      const ang = (i * Math.PI * 2) / glyphs.length;
      const gx = cx + Math.cos(ang) * w * 0.39;
      const gy = cy + Math.sin(ang) * w * 0.39;
      ctx2d.fillText(glyphs[i], gx, gy, 36);
    }
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.36, metalness: 0.12,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_ritual_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = runeHex;
    ctx2d.font = 'bold 40px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARCANA', w * 0.5, h * 0.5, w - 44);
  }, {
    width: 256, height: 128,
    roughness: 0.38, metalness: 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_ritual_stone) matByName.mat_ritual_stone.color.set(p.stone);
    if (matByName.mat_ritual_stone_dark) matByName.mat_ritual_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_ritual_iron) matByName.mat_ritual_iron.color.set(p.iron);
    if (matByName.mat_ritual_brass) matByName.mat_ritual_brass.color.set(p.brass);
    if (matByName.mat_ritual_cloth) matByName.mat_ritual_cloth.color.set(p.cloth);
    if (matByName.mat_ritual_leather) matByName.mat_ritual_leather.color.set(p.leather);
    if (matByName.mat_ritual_wax) matByName.mat_ritual_wax.color.set(p.wax);
    if (matByName.mat_ritual_rune_core) {
      matByName.mat_ritual_rune_core.color.set(rColor);
      setDayEmissive(matByName.mat_ritual_rune_core, rColor, 0.24);
      setNightEmissive(matByName.mat_ritual_rune_core, rColor, 1.45);
    }
    if (matByName.mat_ritual_flame) {
      matByName.mat_ritual_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_ritual_flame, p.flame, 0.65);
      setNightEmissive(matByName.mat_ritual_flame, p.flame, 1.65);
    }
    if (matByName.mat_ritual_circle_decal) {
      setDayEmissive(matByName.mat_ritual_circle_decal, rColor, 0.22);
      setNightEmissive(matByName.mat_ritual_circle_decal, rColor, 1.35);
    }
    if (matByName.mat_ritual_plaque_decal) {
      setDayEmissive(matByName.mat_ritual_plaque_decal, rColor, 0.14);
      setNightEmissive(matByName.mat_ritual_plaque_decal, rColor, 0.95);
    }
  });

  const primaryColliderNodes = [];

  // 1. Stepped Stone Floor Plinth (Primary Foundation)
  const plinthBotH = L.plinthH * 0.58;
  const plinthTopH = L.plinthH * 0.48;
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, plinthBotH, L.plinthD, 0.018 * S, 2, smoothVal, 0.98));
  const plinthBot = markNamedPart(makeMesh('ritual_plinth_base', plinthBotGeo, matStoneDark));
  plinthBot.position.set(0, plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  primaryColliderNodes.push(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.10 * S, plinthTopH, L.plinthD - 0.10 * S, 0.015 * S, 2, smoothVal, 0.96));
  const plinthTop = markNamedPart(makeMesh('ritual_plinth_step', plinthTopGeo, matStone));
  plinthTop.position.set(0, plinthBotH + plinthTopH * 0.5 - 0.008 * S, 0);
  animGroup.add(plinthTop);
  primaryColliderNodes.push(plinthTop);
  plinthTopGeo.dispose();

  // 2. Twin Sculpted Pedestal Legs + Recessed Gothic Panels + Corbels
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.03 * S, L.legD, 0.022 * S, 2, smoothVal, 0.92));
  const legPanelGeo = makeRecessedPanel(L.legW * 0.76, L.legH * 0.72, 0.024 * S, 0.028 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.08 * S, 0.06 * S], [0.08 * S, 0.06 * S], [0.05 * S, -0.06 * S], [-0.05 * S, -0.06 * S]],
    L.legD + 0.05 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const legX = sx * L.legSpanX;
    const legY = L.plinthH + L.legH * 0.5;

    const leg = markNamedPart(makeMesh(`ritual_pedestal_${tag}`, legGeo, matStone));
    leg.position.set(legX, legY, 0);
    animGroup.add(leg);
    primaryColliderNodes.push(leg);

    for (const sz of [-1, 1]) {
      const panel = makeMesh(`ritual_leg_panel_${tag}_${sz > 0 ? 'f' : 'b'}`, legPanelGeo, matStoneDark);
      panel.position.set(legX, legY, sz * (L.legD * 0.5 + 0.008 * S));
      if (sz < 0) panel.rotation.y = Math.PI;
      animGroup.add(panel);
    }

    const corbel = makeMesh(`ritual_corbel_${tag}`, corbelGeo, matStoneDark);
    corbel.position.set(legX, L.tableY - L.topH - 0.045 * S, 0);
    animGroup.add(corbel);

    // Forged-iron diagonal tension brace from stretcher to slab underside
    makeStrutBetween(
      `ritual_brace_${tag}_${sideIdx}`,
      [sx * (L.legSpanX - L.legW * 0.45), L.plinthH + L.legH * 0.36, 0],
      [sx * (L.legSpanX * 0.32), L.tableY - L.topH + 0.012 * S, 0],
      [0.018 * S, 0.016 * S],
      matIron,
      { embed: 0.02 * S, parent: animGroup }
    );
  }
  legGeo.dispose(); legPanelGeo.dispose(); corbelGeo.dispose();

  // Central Stretcher Beam & Forged Collar
  const stretcherLen = L.legSpanX * 2 - L.legW * 0.6;
  const stretcherY = L.plinthH + L.legH * 0.36;
  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(stretcherLen, 0.11 * S, 0.14 * S, 0.016 * S, 2, smoothVal));
  const stretcher = markNamedPart(makeMesh('ritual_stretcher_beam', stretcherGeo, matStoneDark));
  stretcher.position.set(0, stretcherY, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.135 * S, 0.165 * S, 0.012 * S, 1, 2.8));
  const collar = makeMesh('ritual_stretcher_collar', collarGeo, matIron);
  collar.position.set(0, stretcherY, 0);
  animGroup.add(collar);
  collarGeo.dispose();

  // 3. Heavy Chiseled Stone Tabletop Slab + Apron + Iron Brackets + Side Rings
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW - 0.10 * S, 0.08 * S, L.topD - 0.10 * S, 0.014 * S, 2, smoothVal));
  const apron = markNamedPart(makeMesh('ritual_table_apron', apronGeo, matStoneDark));
  apron.position.set(0, L.tableY - L.topH - 0.032 * S, 0);
  animGroup.add(apron);
  apronGeo.dispose();

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW, L.topH, L.topD, 0.022 * S, 2, smoothVal, 1.04));
  const slabMesh = markNamedPart(makeMesh('ritual_table_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.tableY - L.topH * 0.5, 0);
  animGroup.add(slabMesh);
  primaryColliderNodes.push(slabMesh);
  slabGeo.dispose();

  // Front & Back Inscribed Rune Plaques on Apron
  mountSurfaceDecal('ritual_apron_plaque_front', apron, matPlaqueDecal, [0.28 * S, 0.068 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('ritual_apron_plaque_back', apron, matPlaqueDecal, [0.28 * S, 0.068 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Top Arcane Summoning Circle Decal (Circular, Centered)
  const circleDia = Math.min(L.topD * 0.78, L.topW * 0.52);
  mountSurfaceDecal('ritual_summoning_circle', slabMesh, matCircleDecal, [circleDia, circleDia], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4 Corner Forged-Iron Brackets + Chunky Brass Rivets
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.topH + 0.018 * S, 0.11 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cornerTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bx = sx * (L.topW * 0.5 - 0.042 * S);
      const bz = sz * (L.topD * 0.5 - 0.042 * S);
      const bracket = makeMesh(`ritual_corner_bracket_${cornerTag}`, bracketGeo, matIron);
      bracket.position.set(bx, L.tableY - L.topH * 0.5, bz);
      animGroup.add(bracket);

      const rivet = makeMesh(`ritual_corner_rivet_${cornerTag}`, rivetGeo, matBrass);
      rivet.position.set(bx, L.tableY + 0.010 * S, bz);
      animGroup.add(rivet);

      const runeStud = makeMesh(`ritual_corner_rune_${cornerTag}`, studGeo, matRuneCore, false);
      runeStud.position.set(sx * (L.topW * 0.5 - 0.042 * S), L.tableY - L.topH * 0.5, sz * (L.topD * 0.5 + 0.016 * S));
      animGroup.add(runeStud);
    }

    // Side Forged-Iron Carrying Boss & Ring
    const sideTag = sx > 0 ? 'l' : 'r';
    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.072 * S, 0.072 * S, 0.010 * S, 1, 2.6));
    const boss = makeMesh(`ritual_side_boss_${sideTag}`, bossGeo, matIron);
    boss.position.set(sx * (L.topW * 0.5 + 0.008 * S), L.tableY - L.topH * 0.52, 0);
    animGroup.add(boss);
    bossGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.012 * S, 8, 16);
    const ring = makeMesh(`ritual_side_ring_${sideTag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI * 0.5;
    ring.rotation.z = sx * 0.14;
    ring.position.set(sx * (L.topW * 0.5 + 0.026 * S), L.tableY - L.topH * 0.52 - 0.038 * S, 0);
    animGroup.add(ring);
    ringGeo.dispose();
  }
  bracketGeo.dispose(); rivetGeo.dispose(); studGeo.dispose();

  // 4. Asymmetric Embroidered Altar Runner Cloth (Top + Front & Back Drape)
  const runnerTopGeo = makeRoundedBox(L.runnerW, 0.012 * S, L.topD + 0.020 * S, 0.004 * S, 1, 2.4);
  const runnerTop = markNamedPart(makeMesh('ritual_runner_top', runnerTopGeo, matCloth));
  runnerTop.position.set(L.runnerX, L.tableY + 0.006 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeH = 0.28 * S;
  const drapeGeo = makeSubdividedSheet(L.runnerW, drapeH, 0.010 * S, {
    segX: 6, segY: 6, topWidthRatio: 1.0, bottomWidthRatio: 0.90,
    curveZ: 0.012 * S, pleatAmp: 0.005 * S, pleatCount: 2, centered: false
  });
  const hemBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.runnerW * 0.94, 0.016 * S, 0.018 * S, 0.006 * S, 1, 2.5));

  for (const sz of [-1, 1]) {
    const dTag = sz > 0 ? 'front' : 'back';
    const drape = makeMesh(`ritual_runner_drape_${dTag}`, drapeGeo, matCloth);
    drape.position.set(L.runnerX, L.tableY + 0.004 * S, sz * (L.topD * 0.5 + 0.014 * S));
    if (sz < 0) drape.rotation.y = Math.PI;
    animGroup.add(drape);

    const hemBar = makeMesh(`ritual_runner_hem_${dTag}`, hemBarGeo, matBrass);
    hemBar.position.set(L.runnerX, L.tableY - drapeH + 0.010 * S, sz * (L.topD * 0.5 + 0.020 * S));
    animGroup.add(hemBar);
  }
  drapeGeo.dispose(); hemBarGeo.dispose();

  // 5. Optional Tabletop Ritual Offerings (Crystal Core, Grimoire, Chalice, Athame Dagger)
  if (hasRitualOfferings) {
    // Brass Tri-Claw Crystal Cradle
    const cradleBaseGeo = makeLatheProfile([
      [0, 0], [0.088 * S, 0], [0.082 * S, 0.018 * S], [0.056 * S, 0.028 * S],
      [0.048 * S, 0.058 * S], [0.068 * S, 0.072 * S], [0.052 * S, 0.078 * S], [0, 0.068 * S]
    ], 14);
    const cradleBase = markNamedPart(makeMesh('ritual_crystal_cradle', cradleBaseGeo, matBrass));
    cradleBase.position.set(0, L.tableY - 0.004 * S, L.coreZ);
    animGroup.add(cradleBase);
    cradleBaseGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci * Math.PI * 2) / 3 + Math.PI * 0.18;
      const clawGeo = makeTaperedTube([
        [Math.cos(ang) * 0.045 * S, 0.055 * S, Math.sin(ang) * 0.045 * S],
        [Math.cos(ang) * 0.072 * S, 0.115 * S, Math.sin(ang) * 0.072 * S],
        [Math.cos(ang) * 0.052 * S, 0.175 * S, Math.sin(ang) * 0.052 * S]
      ], [0.012 * S, 0.010 * S, 0.005 * S], 6, 6);
      const claw = makeMesh(`ritual_cradle_claw_${ci + 1}`, clawGeo, matBrass);
      claw.position.set(0, L.tableY, L.coreZ);
      animGroup.add(claw);
      clawGeo.dispose();
    }

    // Standard core_pivot Energy Core Node
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tableY + 0.175 * S, L.coreZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
    crystalGeo.scale(0.76, 1.55, 0.76);
    const crystalMesh = markNamedPart(makeMesh('ritual_arcane_crystal', crystalGeo, matRuneCore, false));
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const haloRingGeo = new THREE.TorusGeometry(0.088 * S, 0.008 * S, 8, 20);
    const haloRing = makeMesh('ritual_crystal_ring', haloRingGeo, matBrass, false);
    haloRing.rotation.x = Math.PI * 0.38;
    haloRing.userData.allowFloat = true;
    corePivot.add(haloRing);
    haloRingGeo.dispose();

    // Open Ritual Grimoire on Altar Runner (Left-Front)
    const tomeX = L.runnerX;
    const tomeZ = 0.15 * S;
    const tomeRotY = 0.24;
    const tomeCoverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.020 * S, 0.28 * S, 0.006 * S, 1, 2.5));
    const tomeCover = markNamedPart(makeMesh('ritual_grimoire_cover', tomeCoverGeo, matLeather));
    tomeCover.position.set(tomeX, L.tableY + 0.018 * S, tomeZ);
    tomeCover.rotation.y = tomeRotY;
    animGroup.add(tomeCover);
    tomeCoverGeo.dispose();

    const pageGeo = makeRoundedBox(0.105 * S, 0.024 * S, 0.25 * S, 0.005 * S, 1, 2.4);
    for (const ps of [-1, 1]) {
      const page = makeMesh(`ritual_grimoire_pages_${ps > 0 ? 'l' : 'r'}`, pageGeo, matWax);
      const offX = Math.cos(tomeRotY) * (ps * 0.056 * S);
      const offZ = -Math.sin(tomeRotY) * (ps * 0.056 * S);
      page.position.set(tomeX + offX, L.tableY + 0.036 * S, tomeZ + offZ);
      page.rotation.set(0, tomeRotY, -ps * 0.11);
      animGroup.add(page);
    }
    pageGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.028 * S, 0.034 * S, 0.005 * S, 1, 2.6));
    const clasp = makeMesh('ritual_grimoire_clasp', claspGeo, matBrass);
    clasp.position.set(tomeX + Math.sin(tomeRotY) * 0.13 * S, L.tableY + 0.026 * S, tomeZ + Math.cos(tomeRotY) * 0.13 * S);
    clasp.rotation.y = tomeRotY;
    animGroup.add(clasp);
    claspGeo.dispose();

    // Brass Ritual Chalice (Right-Rear)
    const chaliceX = L.topW * 0.27;
    const chaliceZ = -0.14 * S;
    const chaliceGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.048 * S, 0.014 * S], [0.018 * S, 0.028 * S],
      [0.015 * S, 0.088 * S], [0.032 * S, 0.102 * S], [0.058 * S, 0.142 * S],
      [0.064 * S, 0.188 * S], [0.054 * S, 0.188 * S], [0.044 * S, 0.132 * S], [0, 0.125 * S]
    ], 16);
    const chalice = markNamedPart(makeMesh('ritual_chalice', chaliceGeo, matBrass));
    chalice.position.set(chaliceX, L.tableY - 0.003 * S, chaliceZ);
    animGroup.add(chalice);
    chaliceGeo.dispose();

    const elixirGeo = new THREE.CylinderGeometry(0.050 * S, 0.044 * S, 0.014 * S, 12);
    const elixir = makeMesh('ritual_chalice_elixir', elixirGeo, matRuneCore, false);
    elixir.position.set(chaliceX, L.tableY + 0.158 * S, chaliceZ);
    animGroup.add(elixir);
    elixirGeo.dispose();

    // Ritual Athame Dagger (Right-Front)
    const dagX = L.topW * 0.25;
    const dagZ = 0.21 * S;
    const dagRotY = -0.58;
    const bladeGeo = makeDiamondBlade(0.22 * S, 0.026 * S, 0.034 * S, 0.010 * S, 0.72);
    const blade = markNamedPart(makeMesh('ritual_athame_blade', bladeGeo, matIron));
    blade.position.set(dagX, L.tableY + 0.010 * S, dagZ);
    blade.rotation.set(Math.PI * 0.5, 0, dagRotY);
    animGroup.add(blade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.018 * S, 0.018 * S, 0.005 * S, 1, 2.5));
    const guard = makeMesh('ritual_athame_guard', guardGeo, matBrass);
    guard.position.set(dagX, L.tableY + 0.012 * S, dagZ);
    guard.rotation.y = -dagRotY;
    animGroup.add(guard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0], [0.012 * S, 0.045 * S], [0.015 * S, 0.095 * S], [0, 0.105 * S]
    ], 10);
    const grip = makeMesh('ritual_athame_grip', gripGeo, matLeather);
    grip.position.set(dagX, L.tableY + 0.012 * S, dagZ);
    grip.rotation.set(-Math.PI * 0.5, 0, -dagRotY);
    animGroup.add(grip);
    gripGeo.dispose();
  }

  // 6. Optional Corner Forged-Iron Candle Braziers & Side Chains
  if (hasCornerBraziers) {
    const dishGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.052 * S, 0.014 * S], [0.024 * S, 0.024 * S],
      [0.022 * S, 0.056 * S], [0.066 * S, 0.072 * S], [0.068 * S, 0.088 * S],
      [0.056 * S, 0.088 * S], [0.046 * S, 0.074 * S], [0, 0.070 * S]
    ], 14);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.010 * S], [0.013 * S, 0.026 * S], [0.006 * S, 0.048 * S], [0, 0.062 * S]
    ], 10);

    for (const [cIdx, sx] of [-1, 1].entries()) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cx = sx * (L.topW * 0.5 - 0.115 * S);
        const cz = sz * (L.topD * 0.5 - 0.115 * S);

        const dish = markNamedPart(makeMesh(`ritual_brazier_${cTag}`, dishGeo, matIron));
        dish.position.set(cx, L.tableY - 0.005 * S, cz);
        animGroup.add(dish);

        const tallH = (0.14 + (cIdx * 0.018) + (sz > 0 ? 0.012 : 0)) * S;
        const candleGeo = makeLatheProfile([
          [0, 0], [0.024 * S, 0], [0.023 * S, tallH * 0.72],
          [0.025 * S, tallH * 0.92], [0.018 * S, tallH], [0, tallH - 0.006 * S]
        ], 10);
        const tiltX = (rand() - 0.5) * 0.07;
        const tiltZ = (rand() - 0.5) * 0.07;
        const candle = makeMesh(`ritual_candle_${cTag}`, candleGeo, matWax);
        candle.position.set(cx, L.tableY + 0.068 * S, cz);
        candle.rotation.set(tiltX, 0, tiltZ);
        animGroup.add(candle);
        candleGeo.dispose();

        const flame = makeMesh(`ritual_flame_${cTag}`, flameGeo, matFlame, false);
        flame.position.set(cx - Math.sin(tiltZ) * tallH, L.tableY + 0.066 * S + tallH, cz + Math.sin(tiltX) * tallH);
        animGroup.add(flame);
      }

      // Draped Iron Rim Chain between Front & Rear Corner Brackets
      const chainX = sx * (L.topW * 0.5 + 0.014 * S);
      const chainY = L.tableY - L.topH * 0.45;
      const chainHalfZ = L.topD * 0.5 - 0.06 * S;
      const chainGeo = makeTaperedTube([
        [chainX, chainY, -chainHalfZ],
        [chainX + sx * 0.010 * S, chainY - 0.065 * S, -chainHalfZ * 0.45],
        [chainX + sx * 0.014 * S, chainY - 0.088 * S, 0],
        [chainX + sx * 0.010 * S, chainY - 0.065 * S, chainHalfZ * 0.45],
        [chainX, chainY, chainHalfZ]
      ], 0.010 * S, 12, 6);
      const chain = makeMesh(`ritual_side_chain_${sx > 0 ? 'l' : 'r'}`, chainGeo, matIron);
      animGroup.add(chain);
      chainGeo.dispose();
    }
    dishGeo.dispose(); flameGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('tabletop_center', animGroup, [0, L.tableY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.runnerX, L.tableY + 0.012 * S, 0.15 * S], [0, 0, 0], {
    accepts: ['tome', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.topW * 0.27, L.tableY, -0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.tableY + 0.34 * S, L.coreZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(primaryColliderNodes, {
    name: 'col_ritual_table_body',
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