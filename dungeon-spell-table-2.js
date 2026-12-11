// Asset: dungeon_spell_table | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Stylized Dungeon Spell Table

export const meta = {
  id: 'dungeon_spell_table',
  name: 'Dungeon Spell Table',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'openable_drawer', 'arcane_emissive', 'customizable_colorway'],
  sceneTags: ['dungeon', 'spell_table', 'enchanting', 'arcane', 'magic', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding front reagent drawer for scrolls, runes, or small pickups',
    top_stack: 'Center of arcane tabletop ritual circle for tomes, relics, or small props',
    slot_1: 'Front-left tabletop slot for spellbooks, candles, or small props',
    slot_2: 'Front-right tabletop slot for alchemical vials or focus crystals'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'ancient_oak', 'gilded_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.06,
      max: 1.66,
      step: 0.06
    },
    hasSpellbookAndVials: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Obsidian Arcane Table',
      values: { colorway: 'obsidian_arcane', accentColor: '', tableWidth: 1.36, hasSpellbookAndVials: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Altar',
      values: { colorway: 'ancient_oak', accentColor: '', tableWidth: 1.06, hasSpellbookAndVials: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum Table',
      values: { colorway: 'gilded_sanctum', accentColor: '', tableWidth: 1.66, hasSpellbookAndVials: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Ritual Night',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', tableWidth: 1.42, hasSpellbookAndVials: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Sanctum Desk',
      values: { colorway: 'gilded_sanctum', accentColor: '#FF3B6B', tableWidth: 1.54, hasSpellbookAndVials: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arcane_spellbook_lectern',
    'alchemical_potion_rack',
    'dungeon_rune_brazier',
    'wizard_scroll_cabinet'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'ancient_oak', 'gilded_sanctum'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 1.06, 1.66, 1.36);
  const hasSpellbookAndVials = options.hasSpellbookAndVials !== undefined ? Boolean(options.hasSpellbookAndVials) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasSpellbookAndVials, openAmount, nightMode, scale: scaleVal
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
      stone: '#4B5260', wood: '#5A3D2B', brass: '#D4A24C', iron: '#353C46',
      cloth: '#7A2438', paper: '#F3E5C8', wax: '#EDE0C4', core: '#00E5FF', potion: '#FF3B6B'
    },
    ancient_oak: {
      stone: '#737A84', wood: '#8B5A32', brass: '#C99642', iron: '#3D444E',
      cloth: '#2E6247', paper: '#F6EBD2', wax: '#F2E7CF', core: '#3FB950', potion: '#00E5FF'
    },
    gilded_sanctum: {
      stone: '#6D6875', wood: '#6E4128', brass: '#E8BC52', iron: '#3F3847',
      cloth: '#9C2B3B', paper: '#FFF4DC', wax: '#FFF2D8', core: '#FF3B6B', potion: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const tableW = tableWidth * S;
  const tableD = 0.78 * S;
  const plinthH = 0.065 * S;
  const legH = 0.64 * S;
  const legW = 0.115 * S;
  const legTopY = plinthH + legH;
  const slabH = 0.088 * S;
  const topSurfaceY = legTopY + slabH;
  const apronH = 0.165 * S;
  const apronW = tableW - legW * 2.15;
  const apronD = tableD - 0.14 * S;
  const apronCenterY = legTopY - apronH * 0.5 + 0.008 * S;
  const apronFrontZ = apronD * 0.5;
  const drawerW = apronW - 0.12 * S;
  const drawerH = apronH - 0.056 * S;
  const drawerD = apronD * 0.66;
  const drawerMaxSlide = 0.24 * S;
  const legOffsetX = tableW * 0.5 - legW * 0.88;
  const legOffsetZ = tableD * 0.5 - legW * 0.92;
  const runeDiam = Math.min(tableW * 0.44, tableD * 0.72);
  const coreZ = -tableD * 0.21;
  const coreY = topSurfaceY + 0.255 * S;
  const L = strictLayout({
    S, tableW, tableD, plinthH, legH, legW, legTopY, slabH, topSurfaceY,
    apronH, apronW, apronD, apronCenterY, apronFrontZ,
    drawerW, drawerH, drawerD, drawerMaxSlide,
    legOffsetX, legOffsetZ, runeDiam, coreZ, coreY
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_table_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03, weathering: 'subtle'
  });
  const matWood = makeMat('mat_table_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_table_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_book_leather', 'primary_surface', {
    color: pal.cloth, roughness: 0.68, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matPaper = makeMat('mat_parchment', 'secondary_trim', {
    color: pal.paper, roughness: 0.84, metalness: 0.0
  });
  const matWax = makeMat('mat_candle_wax', 'secondary_trim', {
    color: pal.wax, roughness: 0.52, metalness: 0.0
  });
  const matCork = makeMat('mat_vial_cork', 'wood_natural', {
    color: '#A67C52', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cork'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#CBEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_arcane_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });
  const matPotion = makeMat('mat_potion_liquid', 'emissive_core', {
    color: pal.potion, roughness: 0.14, metalness: 0.10,
    emissive: pal.potion, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: pal.potion, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.potion, nightEmissiveIntensity: 1.15
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: '#FF9E2C', roughness: 0.18, metalness: 0.0,
    emissive: '#FF9E2C', emissiveIntensity: nightMode ? 1.65 : 0.45,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.45,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.65
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.45;
    const rMid = w * 0.35;
    const rInner = w * 0.18;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(24, 28, 38, 0.72)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = coreHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 6, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMid, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a0 = (i * Math.PI) / 3 - Math.PI / 2;
      const a1 = ((i + 2) * Math.PI) / 3 - Math.PI / 2;
      ctx2d.moveTo(cx + Math.cos(a0) * rMid, cy + Math.sin(a0) * rMid);
      ctx2d.lineTo(cx + Math.cos(a1) * rMid, cy + Math.sin(a1) * rMid);
    }
    ctx2d.stroke();

    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      const rx = cx + Math.cos(a) * ((rOuter + rMid) * 0.5 - 3);
      const ry = cy + Math.sin(a) * ((rOuter + rMid) * 0.5 - 3);
      ctx2d.fillStyle = i % 2 === 0 ? coreHex : pal.brass;
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.30, metalness: 0.20,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.22,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_table_stone) matByName.mat_table_stone.color.set(p.stone);
    if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
    if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
    if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
    if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
    if (matByName.mat_book_leather) matByName.mat_book_leather.color.set(p.cloth);
    if (matByName.mat_parchment) matByName.mat_parchment.color.set(p.paper);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_arcane_core) {
      matByName.mat_arcane_core.color.set(cHex);
      setDayEmissive(matByName.mat_arcane_core, cHex, 0.28);
      setNightEmissive(matByName.mat_arcane_core, cHex, 1.50);
    }
    if (matByName.mat_potion_liquid) {
      matByName.mat_potion_liquid.color.set(p.potion);
      setDayEmissive(matByName.mat_potion_liquid, p.potion, 0.16);
      setNightEmissive(matByName.mat_potion_liquid, p.potion, 1.15);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, '#FF9E2C', 0.45);
      setNightEmissive(matByName.mat_candle_flame, '#FF9E2C', 1.65);
    }
    if (matByName.mat_rune_circle_decal) {
      setDayEmissive(matByName.mat_rune_circle_decal, cHex, 0.22);
      setNightEmissive(matByName.mat_rune_circle_decal, cHex, 1.25);
    }
  });

  // 1. Primary Base: Trestle Foot Plinths, Stretcher Beam & 4 Sculpted Pillar Legs
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.65, L.plinthH, L.tableD * 0.88, 0.014 * S, 2, smoothVal, 0.92));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH + 0.025 * S, L.legW, 0.016 * S, 2, smoothVal, 0.88));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW + 0.024 * S, 0.042 * S, L.legW + 0.024 * S, 0.008 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const plinth = markNamedPart(makeMesh(`table_plinth_${sideTag}`, plinthGeo, matStone));
    plinth.position.set(sx * L.legOffsetX, L.plinthH * 0.5, 0);
    animGroup.add(plinth);

    for (const sz of [-1, 1]) {
      const fbTag = sz > 0 ? 'f' : 'b';
      const leg = makeMesh(`table_leg_${sideTag}_${fbTag}`, legGeo, matStone);
      leg.position.set(sx * L.legOffsetX, L.plinthH + L.legH * 0.5, sz * L.legOffsetZ);
      animGroup.add(leg);

      const botCollar = makeMesh(`leg_collar_bot_${sideTag}_${fbTag}`, collarGeo, matIron);
      botCollar.position.set(sx * L.legOffsetX, L.plinthH + 0.036 * S, sz * L.legOffsetZ);
      animGroup.add(botCollar);

      const topCollar = makeMesh(`leg_collar_top_${sideTag}_${fbTag}`, collarGeo, matBrass);
      topCollar.position.set(sx * L.legOffsetX, L.legTopY - 0.032 * S, sz * L.legOffsetZ);
      animGroup.add(topCollar);

      const rivet = makeMesh(`leg_rivet_${sideTag}_${fbTag}`, rivetGeo, matBrass);
      rivet.position.set(sx * L.legOffsetX, L.legTopY - 0.032 * S, sz * (L.legOffsetZ + L.legW * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  plinthGeo.dispose();
  legGeo.dispose();
  collarGeo.dispose();

  const stretcherGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legOffsetX * 2.0, 0.068 * S, 0.095 * S, 0.012 * S, 2, smoothVal));
  const stretcher = markNamedPart(makeMesh('table_stretcher_beam', stretcherGeo, matWood));
  stretcher.position.set(0, L.plinthH + 0.14 * S, 0);
  animGroup.add(stretcher);
  stretcherGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.088 * S, 0.118 * S, 0.010 * S, 1, 2.5));
  const stretcherClamp = makeMesh('stretcher_center_clamp', clampGeo, matBrass);
  stretcherClamp.position.set(0, L.plinthH + 0.14 * S, 0);
  animGroup.add(stretcherClamp);
  clampGeo.dispose();

  // 2. Hollow Recessed Apron Bay (+Z Drawer Cavity) & Rear Storytelling Relief (-Z)
  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.044 * S, L.apronD * 0.72, 0.012 * S, { face: '+z' });
  const apronMesh = markNamedPart(makeMesh('table_apron_housing', apronGeo, matWood));
  apronMesh.position.set(0, L.apronCenterY, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const rearCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.046 * S], [0.14 * S, 0.046 * S], [0.10 * S, -0.042 * S], [0, -0.062 * S], [-0.10 * S, -0.042 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rearCrest = makeMesh('apron_rear_crest', rearCrestGeo, matBrass);
  rearCrest.position.set(0, L.apronCenterY, -L.apronD * 0.5 - 0.008 * S);
  animGroup.add(rearCrest);
  rearCrestGeo.dispose();

  const rearHookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.062 * S, 0.056 * S, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`rear_scroll_bracket_${sx > 0 ? 'l' : 'r'}`, rearHookGeo, matIron);
    hook.position.set(sx * 0.24 * S, L.apronCenterY - 0.015 * S, -L.apronD * 0.5 - 0.022 * S);
    animGroup.add(hook);
  }
  rearHookGeo.dispose();

  const rRearScroll = 0.024 * S;
  const rearScrollGeo = makeLatheProfile([
    [0, -0.28 * S], [rRearScroll * 0.5, -0.28 * S], [rRearScroll * 0.5, -0.25 * S],
    [rRearScroll, -0.24 * S], [rRearScroll, 0.24 * S],
    [rRearScroll * 0.5, 0.25 * S], [rRearScroll * 0.5, 0.28 * S], [0, 0.28 * S]
  ], 12);
  const rearScroll = makeMesh('rear_stowed_scroll', rearScrollGeo, matPaper);
  rearScroll.rotation.z = Math.PI * 0.5;
  rearScroll.position.set(0, L.apronCenterY - 0.022 * S, -L.apronD * 0.5 - 0.036 * S);
  animGroup.add(rearScroll);
  rearScrollGeo.dispose();

  // 3. Chunky Beveled Tabletop Slab, Corner Brass Brackets & Glowing Rune Circle
  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.slabH, L.tableD, 0.022 * S, 2, smoothVal, 1.03));
  const slabMesh = markNamedPart(makeMesh('table_top_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.legTopY + L.slabH * 0.5, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.slabH + 0.016 * S, 0.115 * S, 0.014 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`table_corner_cap_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.tableW * 0.5 - 0.044 * S), L.legTopY + L.slabH * 0.5, sz * (L.tableD * 0.5 - 0.044 * S));
      animGroup.add(cap);

      const topRivet = makeMesh(`table_corner_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
      topRivet.position.set(sx * (L.tableW * 0.5 - 0.044 * S), L.topSurfaceY + 0.008 * S, sz * (L.tableD * 0.5 - 0.044 * S));
      animGroup.add(topRivet);
    }
  }
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  const rRuneRing = L.runeDiam * 0.5 + 0.014 * S;
  const runeRingGeo = new THREE.TorusGeometry(rRuneRing, 0.010 * S, 8, 32);
  const runeRing = makeMesh('table_rune_brass_ring', runeRingGeo, matBrass);
  runeRing.rotation.x = Math.PI * 0.5;
  runeRing.position.set(0, L.topSurfaceY + 0.003 * S, 0.02 * S);
  animGroup.add(runeRing);
  runeRingGeo.dispose();

  mountSurfaceDecal('table_rune_circle_decal', slabMesh, matRuneDecal, [L.runeDiam, L.runeDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Interactive Sliding Front Reagent Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.apronCenterY, L.apronFrontZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    rotationMode: 'linear',
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', [0, 0, 0], [0, 0, openAmount * L.drawerMaxSlide]);

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.007 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('drawer_cavity_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.036 * S, L.drawerH + 0.018 * S, 0.026 * S, 0.007 * S, 1, 2.5));
  const drawerFace = makeMesh('drawer_front_faceplate', drawerFaceGeo, matWood);
  drawerFace.position.set(0, 0, 0.010 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const pullPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  const pullPlate = makeMesh('drawer_pull_plate', pullPlateGeo, matBrass);
  pullPlate.position.set(0, 0, 0.026 * S);
  drawerOffset.add(pullPlate);
  pullPlateGeo.dispose();

  const pullRingGeo = new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14);
  const pullRing = makeMesh('drawer_pull_ring', pullRingGeo, matBrass);
  pullRing.rotation.x = 0.28;
  pullRing.position.set(0, -0.012 * S, 0.038 * S);
  drawerOffset.add(pullRing);
  pullRingGeo.dispose();

  const linerGeo = makeRoundedBox(L.drawerW - 0.052 * S, 0.012 * S, L.drawerD - 0.052 * S, 0.003 * S, 1, 2.2);
  const drawerLiner = makeMesh('drawer_velvet_liner', linerGeo, matCloth);
  drawerLiner.position.set(0, -L.drawerH * 0.34, -L.drawerD * 0.5);
  drawerOffset.add(drawerLiner);
  linerGeo.dispose();

  const runeStoneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  for (const [idx, rx, rz] of [[1, -0.09, -0.14], [2, 0.08, -0.11]]) {
    const st = makeMesh(`drawer_rune_stone_${idx}`, runeStoneGeo, matCore, false);
    st.position.set(rx * S, -L.drawerH * 0.16, rz * S);
    st.rotation.set(0.35 * idx, 0.8 * idx, 0.25 * idx);
    drawerOffset.add(st);
  }
  runeStoneGeo.dispose();

  const miniScrollGeo = makeLatheProfile([
    [0, -0.095 * S], [0.016 * S, -0.095 * S], [0.016 * S, 0.095 * S], [0, 0.095 * S]
  ], 10);
  const miniScroll = makeMesh('drawer_reagent_scroll', miniScrollGeo, matPaper);
  miniScroll.rotation.set(0, 0.22, Math.PI * 0.5);
  miniScroll.position.set(0, -L.drawerH * 0.18, -L.drawerD * 0.62);
  drawerOffset.add(miniScroll);
  miniScrollGeo.dispose();

  // 5. Arcane Crystal Pedestal & Floating Energy Core (core_pivot)
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.105 * S, 0.024 * S], [0.068 * S, 0.048 * S],
    [0.055 * S, 0.082 * S], [0.078 * S, 0.105 * S], [0, 0.105 * S]
  ], 16));
  const pedMesh = markNamedPart(makeMesh('arcane_focus_pedestal', pedGeo, matIron));
  pedMesh.position.set(0, L.topSurfaceY - 0.008 * S, L.coreZ);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const cx = Math.cos(a);
    const cz = Math.sin(a);
    const prongGeo = makeTaperedTube([
      [cx * 0.055 * S, L.topSurfaceY + 0.080 * S, L.coreZ + cz * 0.055 * S],
      [cx * 0.115 * S, L.topSurfaceY + 0.165 * S, L.coreZ + cz * 0.115 * S],
      [cx * 0.088 * S, L.topSurfaceY + 0.245 * S, L.coreZ + cz * 0.088 * S]
    ], [0.014 * S, 0.011 * S, 0.005 * S], 10, 7);
    const prong = makeMesh(`focus_claw_prong_${i + 1}`, prongGeo, matBrass);
    animGroup.add(prong);
    prongGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, L.coreZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.018, bobHz: 0.75 }
  }));

  const rCrystal = 0.068 * S;
  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
  crystalGeo.scale(0.82, 1.48, 0.82);
  const crystalMesh = markNamedPart(makeMesh('arcane_focus_crystal', crystalGeo, matCore, false));
  crystalMesh.userData.allowFloat = true;
  corePivot.add(crystalMesh);
  crystalGeo.dispose();

  const gyroGeo = new THREE.TorusGeometry(0.115 * S, 0.008 * S, 8, 24);
  const gyroRing = makeMesh('arcane_focus_gyro_ring', gyroGeo, matBrass);
  gyroRing.rotation.set(0.55, 0.2, 0.35);
  gyroRing.userData.allowFloat = true;
  corePivot.add(gyroRing);
  gyroGeo.dispose();

  // 6. Optional Tabletop Props: Spellbook Lectern, Alchemical Vials, Candles & Scroll
  if (hasSpellbookAndVials) {
    const bookX = -L.tableW * 0.28;
    const bookZ = 0.06 * S;
    const lecternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.042 * S, 0.20 * S, 0.008 * S, 1, 2.4));
    const lecternBase = makeMesh('spellbook_lectern_base', lecternBaseGeo, matWood);
    lecternBase.position.set(bookX, L.topSurfaceY + 0.014 * S, bookZ);
    lecternBase.rotation.y = 0.24;
    animGroup.add(lecternBase);
    lecternBaseGeo.dispose();

    const bookGroup = makeOffsetGroup(animGroup, 'spellbook_tilt_group', {
      rot: [0.34, 0.24, 0],
      pos: [bookX, L.topSurfaceY + 0.068 * S, bookZ]
    });

    const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.024 * S, 0.23 * S, 0.006 * S, 1, 2.4));
    const bookCover = markNamedPart(makeMesh('spellbook_cover', coverGeo, matLeather));
    bookGroup.add(bookCover);
    coverGeo.dispose();

    const pagesGeo = makeRoundedBox(0.295 * S, 0.032 * S, 0.208 * S, 0.004 * S, 1, 2.2);
    const bookPages = makeMesh('spellbook_pages', pagesGeo, matPaper);
    bookPages.position.set(0, 0.022 * S, 0);
    bookGroup.add(bookPages);
    pagesGeo.dispose();

    const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.046 * S, 0.236 * S, 0.006 * S, 1, 2.4));
    const bookSpine = makeMesh('spellbook_spine_clasp', spineGeo, matBrass);
    bookSpine.position.set(0, 0.012 * S, 0);
    bookGroup.add(bookSpine);
    spineGeo.dispose();

    const matPageDecal = makeCanvasDecal('mat_spellbook_page_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5E8CB';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E4726';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, 10);
      ctx2d.lineTo(w * 0.5, h - 10);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3B2818';
      ctx2d.lineWidth = 3;
      for (let i = 0; i < 6; i++) {
        const y = 36 + i * 26;
        ctx2d.beginPath();
        ctx2d.moveTo(24, y);
        ctx2d.lineTo(w * 0.44, y);
        ctx2d.stroke();
      }
      ctx2d.strokeStyle = coreHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.75, h * 0.5, 42, 0, Math.PI * 2);
      ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('spellbook_open_pages_decal', bookPages, matPageDecal, [0.275 * S, 0.190 * S], {
      face: '+y',
      surfaceOffset: 0.004 * S,
      parent: bookGroup
    });

    // Alchemical Potion Flask & Secondary Vial (right side, sum-of-radii spaced)
    const flaskX = L.tableW * 0.27;
    const flaskZ = -0.02 * S;
    const rFlask = 0.064 * S;
    const flaskGeo = makeLatheProfile([
      [0, 0], [rFlask * 0.72, 0], [rFlask, 0.055 * S], [rFlask * 0.92, 0.105 * S],
      [rFlask * 0.34, 0.145 * S], [rFlask * 0.34, 0.188 * S], [rFlask * 0.46, 0.200 * S], [0, 0.200 * S]
    ], 16);
    const flaskMesh = markNamedPart(makeMesh('alchemical_potion_flask', flaskGeo, matGlass));
    flaskMesh.position.set(flaskX, L.topSurfaceY - 0.004 * S, flaskZ);
    animGroup.add(flaskMesh);
    flaskGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, 0.008 * S], [rFlask * 0.64, 0.008 * S], [rFlask * 0.86, 0.055 * S],
      [rFlask * 0.78, 0.095 * S], [0, 0.095 * S]
    ], 14);
    const liquidMesh = makeMesh('alchemical_potion_core', liquidGeo, matPotion, false);
    liquidMesh.position.set(flaskX, L.topSurfaceY - 0.004 * S, flaskZ);
    animGroup.add(liquidMesh);
    liquidGeo.dispose();

    const corkGeo = makeLatheProfile([
      [0, 0], [rFlask * 0.28, 0], [rFlask * 0.36, 0.036 * S], [0, 0.036 * S]
    ], 10);
    const flaskCork = makeMesh('potion_flask_cork', corkGeo, matCork);
    flaskCork.position.set(flaskX, L.topSurfaceY + 0.192 * S, flaskZ);
    animGroup.add(flaskCork);
    corkGeo.dispose();

    const rVial = 0.038 * S;
    const vialX = flaskX + rFlask + rVial + 0.028 * S;
    const vialZ = flaskZ + 0.085 * S;
    const vialGeo = makeLatheProfile([
      [0, 0], [rVial, 0], [rVial, 0.092 * S], [rVial * 0.45, 0.118 * S],
      [rVial * 0.56, 0.134 * S], [0, 0.134 * S]
    ], 12);
    const vialMesh = makeMesh('reagent_vial_small', vialGeo, matGlass);
    vialMesh.position.set(vialX, L.topSurfaceY - 0.004 * S, vialZ);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const vialCoreGeo = makeLatheProfile([
      [0, 0.008 * S], [rVial * 0.82, 0.008 * S], [rVial * 0.82, 0.070 * S], [0, 0.070 * S]
    ], 12);
    const vialCore = makeMesh('reagent_vial_liquid', vialCoreGeo, matCore, false);
    vialCore.position.set(vialX, L.topSurfaceY - 0.004 * S, vialZ);
    animGroup.add(vialCore);
    vialCoreGeo.dispose();

    // Twin Drip Wax Candles on Brass Saucers (asymmetric corners)
    const saucerGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.068 * S, 0.016 * S], [0.048 * S, 0.020 * S], [0, 0.012 * S]
    ], 14);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.012 * S, 0.014 * S], [0.008 * S, 0.032 * S], [0, 0.046 * S]
    ], 10);

    const candleSpecs = [
      { tag: 'l', x: -L.tableW * 0.37, z: -L.tableD * 0.28, h: 0.145 * S },
      { tag: 'r', x: L.tableW * 0.37, z: -L.tableD * 0.25, h: 0.105 * S }
    ];
    for (const c of candleSpecs) {
      const saucer = makeMesh(`candle_saucer_${c.tag}`, saucerGeo, matBrass);
      saucer.position.set(c.x, L.topSurfaceY - 0.004 * S, c.z);
      animGroup.add(saucer);

      const rCandle = 0.024 * S;
      const waxGeo = makeLatheProfile([
        [0, 0], [rCandle, 0], [rCandle * 0.96, c.h * 0.88], [rCandle * 0.82, c.h], [0, c.h]
      ], 12);
      const tiltX = (rand() - 0.5) * 0.07;
      const tiltZ = (rand() - 0.5) * 0.07;
      const wax = makeMesh(`candle_wax_${c.tag}`, waxGeo, matWax);
      wax.position.set(c.x, L.topSurfaceY + 0.008 * S, c.z);
      wax.rotation.set(tiltX, 0, tiltZ);
      animGroup.add(wax);
      waxGeo.dispose();

      const flame = makeMesh(`candle_flame_${c.tag}`, flameGeo, matFlame, false);
      flame.position.set(c.x + Math.sin(tiltZ) * c.h, L.topSurfaceY + 0.012 * S + c.h, c.z - Math.sin(tiltX) * c.h);
      animGroup.add(flame);
    }
    saucerGeo.dispose();
    flameGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSurfaceY, 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('interior_socket', drawerOffset, [0, -L.drawerH * 0.12, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.tableW * 0.32, L.topSurfaceY, L.tableD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tome']
  });
  addSocket('slot_2', animGroup, [L.tableW * 0.32, L.topSurfaceY, L.tableD * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([slabMesh, apronMesh], {
    name: 'col_table_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(drawerBox, {
    name: 'col_drawer_front',
    type: 'box',
    parentNode: drawerOffset,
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