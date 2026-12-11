// Asset: dungeon_spell_table | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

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
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['dungeon', 'magic', 'spell', 'table', 'altar', 'arcane', 'grimoire', 'fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the arcane grimoire cover for stacking small relics or candles',
    interior_socket: 'Inside the sliding front spell drawer for scrolls, runes, or pickups',
    slot_1: 'Left tabletop workspace for potion flasks or alchemical props',
    slot_2: 'Right tabletop workspace for candles, scrolls, or arcane focus items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_arcane',
      options: ['obsidian_arcane', 'ancient_oak', 'blood_sanctum']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tableWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.60,
      step: 0.05
    },
    hasArcaneProps: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      values: { colorway: 'obsidian_arcane', accentColor: '', tableWidth: 1.28, hasArcaneProps: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apprentice Desk',
      values: { colorway: 'ancient_oak', accentColor: '', tableWidth: 1.00, hasArcaneProps: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Sanctum Altar',
      values: { colorway: 'blood_sanctum', accentColor: '', tableWidth: 1.60, hasArcaneProps: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ritual Table',
      values: { colorway: 'obsidian_arcane', accentColor: '#00E5FF', tableWidth: 1.35, hasArcaneProps: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Bare Enchanter Slab',
      values: { colorway: 'ancient_oak', accentColor: '#FF9E2C', tableWidth: 1.45, hasArcaneProps: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_potion_rack',
    'arcane_spellbook_stand',
    'dungeon_crystal_brazier',
    'alchemist_cauldron_prop'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_arcane', 'ancient_oak', 'blood_sanctum'], 'obsidian_arcane');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tableWidth = clamp(options.tableWidth, 1.00, 1.60, 1.28);
  const hasArcaneProps = options.hasArcaneProps !== undefined ? Boolean(options.hasArcaneProps) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tableWidth, hasArcaneProps, openAmount, nightMode, scale: scaleVal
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
      stone: '#484E5C', wood: '#5A4335', cloth: '#4C2E7A', leather: '#3B2846',
      brass: '#D4A24C', iron: '#353C46', paper: '#F1E3C6', rune: '#00E5FF', potion: '#45D9FF'
    },
    ancient_oak: {
      stone: '#7A828E', wood: '#8B5A32', cloth: '#2F5E4E', leather: '#5C3822',
      brass: '#D9A74A', iron: '#3E4652', paper: '#F5EAD2', rune: '#3FB950', potion: '#64E878'
    },
    blood_sanctum: {
      stone: '#524952', wood: '#5E322B', cloth: '#8E2334', leather: '#471C22',
      brass: '#E2B24E', iron: '#2F333B', paper: '#EFE0C2', rune: '#FF3B6B', potion: '#FF4F7B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_arcane;
  const runeHex = resolveHex(accentColor, pal.rune);
  const flameHex = '#FF9E2C';

  const S = scaleVal;
  const tableW = tableWidth * S;
  const tableD = 0.76 * S;
  const topH = 0.085 * S;
  const legH = 0.74 * S;
  const footH = 0.055 * S;
  const legW = 0.105 * S;
  const apronH = 0.165 * S;
  const apronW = tableW - 0.15 * S;
  const apronD = tableD - 0.13 * S;
  const topY = legH + topH;
  const apronCenterY = legH - apronH * 0.5 + 0.01 * S;
  const legOffsetX = tableW * 0.5 - 0.115 * S;
  const legOffsetZ = tableD * 0.5 - 0.105 * S;
  const stretcherY = footH + 0.13 * S;
  const drawerW = Math.min(0.46 * S, apronW * 0.48);
  const drawerH = apronH - 0.044 * S;
  const drawerD = apronD * 0.56;
  const drawerRestZ = apronD * 0.5 - drawerD * 0.5 + 0.008 * S;
  const drawerMaxSlide = 0.22 * S;
  const bookW = 0.28 * S;
  const bookD = 0.22 * S;
  const bookBaseH = 0.032 * S;
  const lecternH = 0.055 * S;
  const lecternZ = -0.04 * S;
  const lidHingeY = topY + lecternH + bookBaseH + 0.006 * S;
  const lidHingeZ = lecternZ - bookD * 0.5;
  const crystalY = topY + 0.43 * S;
  const L = strictLayout({
    S, tableW, tableD, topH, legH, footH, legW, apronH, apronW, apronD,
    topY, apronCenterY, legOffsetX, legOffsetZ, stretcherY,
    drawerW, drawerH, drawerD, drawerRestZ, drawerMaxSlide,
    bookW, bookD, bookBaseH, lecternH, lecternZ, lidHingeY, lidHingeZ, crystalY
  });

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matStone = makeMat('mat_table_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.87, metalness: 0.02, weathering: 'subtle'
  });
  const matWood = makeMat('mat_table_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matCloth = makeMat('mat_table_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_grimoire_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matBrass = makeMat('mat_table_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_table_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matPaper = makeMat('mat_grimoire_paper', 'secondary_trim', {
    color: pal.paper, roughness: 0.82, metalness: 0.0
  });
  const matWax = makeMat('mat_candle_wax', 'organic_skin', {
    color: '#F5ECDA', roughness: 0.46, metalness: 0.01
  });
  const matCork = makeMat('mat_vial_cork', 'wood_natural', {
    color: '#9C734B', roughness: 0.84, metalness: 0.0, microKind: 'cork'
  });
  const matGlass = makeMat('mat_vial_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matRune = makeMat('mat_arcane_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.28,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPotion = makeMat('mat_potion_liquid', 'emissive_core', {
    color: pal.potion, roughness: 0.12, metalness: 0.08,
    emissive: pal.potion, emissiveIntensity: nightMode ? 1.05 : 0.22,
    dayEmissive: pal.potion, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.potion, nightEmissiveIntensity: 1.05
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.15, metalness: 0.0,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55
  });

  const matRuneCircleDecal = makeCanvasDecal('mat_rune_circle_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    const rMid = w * 0.34;
    const rInner = w * 0.22;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMid, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    for (let i = 0; i < 6; i++) {
      const a0 = (i * Math.PI * 2) / 6 - Math.PI * 0.5;
      const a1 = ((i + 2) * Math.PI * 2) / 6 - Math.PI * 0.5;
      ctx2d.moveTo(cx + Math.cos(a0) * rMid, cy + Math.sin(a0) * rMid);
      ctx2d.lineTo(cx + Math.cos(a1) * rMid, cy + Math.sin(a1) * rMid);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = runeHex;
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI * 2) / 12;
      const rx = cx + Math.cos(ang) * ((rOuter + rMid) * 0.5);
      const ry = cy + Math.sin(ang) * ((rOuter + rMid) * 0.5);
      ctx2d.beginPath();
      ctx2d.arc(rx, ry, 5, 0, Math.PI * 2);
      ctx2d.fill();
    }
  }, {
    size: 512, clipCircle: true, roughness: 0.28, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matPageDecal = makeCanvasDecal('mat_grimoire_page_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F3E5C8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A5430';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#4A3321';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(36, h * 0.58 + i * 20, w - 72 - (i % 2) * 28, 7);
    }
  }, {
    width: 256, height: 256, roughness: 0.78, metalness: 0.02,
    emissive: runeHex, emissiveIntensity: nightMode ? 0.65 : 0.12,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.12,
    nightEmissive: runeHex, nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matCoverDecal = makeCanvasDecal('mat_grimoire_cover_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B24E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 44);
    ctx2d.lineTo(w - 54, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 44);
    ctx2d.lineTo(54, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_arcane;
    const rColor = rHex(applied.accentColor, p.rune);
    if (matByName.mat_table_stone) matByName.mat_table_stone.color.set(p.stone);
    if (matByName.mat_table_wood) matByName.mat_table_wood.color.set(p.wood);
    if (matByName.mat_table_cloth) matByName.mat_table_cloth.color.set(p.cloth);
    if (matByName.mat_grimoire_leather) matByName.mat_grimoire_leather.color.set(p.leather);
    if (matByName.mat_table_brass) matByName.mat_table_brass.color.set(p.brass);
    if (matByName.mat_table_iron) matByName.mat_table_iron.color.set(p.iron);
    if (matByName.mat_grimoire_paper) matByName.mat_grimoire_paper.color.set(p.paper);
    if (matByName.mat_arcane_rune) {
      matByName.mat_arcane_rune.color.set(rColor);
      setDayEmissive(matByName.mat_arcane_rune, rColor, 0.28);
      setNightEmissive(matByName.mat_arcane_rune, rColor, 1.45);
    }
    if (matByName.mat_potion_liquid) {
      matByName.mat_potion_liquid.color.set(p.potion);
      setDayEmissive(matByName.mat_potion_liquid, p.potion, 0.22);
      setNightEmissive(matByName.mat_potion_liquid, p.potion, 1.05);
    }
    if (matByName.mat_candle_flame) {
      setDayEmissive(matByName.mat_candle_flame, flameHex, 0.45);
      setNightEmissive(matByName.mat_candle_flame, flameHex, 1.55);
    }
    if (matByName.mat_rune_circle_decal) {
      setDayEmissive(matByName.mat_rune_circle_decal, rColor, 0.24);
      setNightEmissive(matByName.mat_rune_circle_decal, rColor, 1.35);
    }
    if (matByName.mat_grimoire_page_decal) {
      setDayEmissive(matByName.mat_grimoire_page_decal, rColor, 0.12);
      setNightEmissive(matByName.mat_grimoire_page_decal, rColor, 0.65);
    }
  });

  // ---- Primary Massing: Tabletop, Apron, 4 Sculpted Legs & Stretchers ----
  const topGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.topH, L.tableD, 0.018 * S, { segments: 2, smoothness: smooth, taper: 1.04 }));
  const topMesh = markNamedPart(makeMesh('tabletop_slab', topGeo, matStone));
  topMesh.position.set(0, L.legH + L.topH * 0.5, 0);
  animGroup.add(topMesh);
  topGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW - 0.055 * S, 0.032 * S, L.tableD - 0.055 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const trimBand = makeMesh('tabletop_under_collar', trimBandGeo, matWood);
  trimBand.position.set(0, L.legH - 0.012 * S, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const apronGeo = makeRecessedPanel(L.apronW, L.apronH, L.apronD, 0.048 * S, L.apronD * 0.62, 0.012 * S, { upAxis: '+z' });
  const apronMesh = markNamedPart(makeMesh('table_apron', apronGeo, matWood));
  apronMesh.position.set(0, L.apronCenterY, 0);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const backReliefGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.apronW * 0.72, L.apronH * 0.54, 0.022 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const backRelief = makeMesh('apron_back_relief', backReliefGeo, matStone);
  backRelief.position.set(0, L.apronCenterY, -L.apronD * 0.5 - 0.006 * S);
  animGroup.add(backRelief);
  backReliefGeo.dispose();

  const backSigilGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const backSigil = makeMesh('apron_back_sigil', backSigilGeo, matBrass);
  backSigil.scale.set(1.2, 0.85, 0.55);
  backSigil.position.set(0, L.apronCenterY, -L.apronD * 0.5 - 0.020 * S);
  animGroup.add(backSigil);
  backSigilGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.32, L.footH, L.legW * 1.32, 0.012 * S, { segments: 2, smoothness: smooth, taper: 0.88 }));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, L.legH - L.footH + 0.016 * S, L.legW, 0.016 * S, { segments: 2, smoothness: smooth, taper: 0.86 }));
  const legCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.16, 0.042 * S, L.legW * 1.16, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  const cornerCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.065 * S], [0.065 * S, 0.065 * S], [0.065 * S, 0.012 * S], [0.012 * S, 0.012 * S], [0.012 * S, -0.065 * S], [-0.065 * S, -0.065 * S]],
    L.topH + 0.016 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const lx = sx * L.legOffsetX;
      const lz = sz * L.legOffsetZ;

      const foot = makeMesh(`table_foot_${tag}`, footGeo, matIron);
      foot.position.set(lx, L.footH * 0.5, lz);
      animGroup.add(foot);

      const leg = markNamedPart(makeMesh(`table_leg_${tag}`, legGeo, matStone));
      leg.position.set(lx, L.footH + (L.legH - L.footH) * 0.5, lz);
      animGroup.add(leg);

      const collar = makeMesh(`table_leg_collar_${tag}`, legCollarGeo, matBrass);
      collar.position.set(lx, L.legH - L.apronH - 0.025 * S, lz);
      animGroup.add(collar);

      const cap = makeMesh(`tabletop_corner_cap_${tag}`, cornerCapGeo, matBrass);
      cap.position.set(sx * (L.tableW * 0.5 - 0.045 * S), L.legH + L.topH * 0.5, sz * (L.tableD * 0.5 - 0.045 * S));
      cap.rotation.y = sx > 0 ? (sz > 0 ? Math.PI : Math.PI * 0.5) : (sz > 0 ? -Math.PI * 0.5 : 0);
      animGroup.add(cap);

      const rivet = makeMesh(`tabletop_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(sx * (L.tableW * 0.5 - 0.025 * S), L.topY + 0.008 * S, sz * (L.tableD * 0.5 - 0.025 * S));
      animGroup.add(rivet);
    }

    const sideBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.064 * S, L.legOffsetZ * 2.0, 0.010 * S, { segments: 1, smoothness: 2.5 }));
    const sideBeam = makeMesh(`table_stretcher_${sx > 0 ? 'l' : 'r'}`, sideBeamGeo, matWood);
    sideBeam.position.set(sx * L.legOffsetX, L.stretcherY, 0);
    animGroup.add(sideBeam);
    sideBeamGeo.dispose();

    makeStrutBetween(
      `table_knee_brace_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.legOffsetX - 0.02 * S), L.stretcherY + 0.02 * S, 0],
      [sx * (L.legOffsetX - 0.16 * S), L.apronCenterY - L.apronH * 0.35, 0],
      0.016 * S, matIron, { embed: 0.02 * S, parent: animGroup }
    );
  }
  footGeo.dispose(); legGeo.dispose(); legCollarGeo.dispose(); cornerCapGeo.dispose(); rivetGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legOffsetX * 2.0, 0.056 * S, 0.066 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  const crossBeam = markNamedPart(makeMesh('table_cross_stretcher', crossBeamGeo, matWood));
  crossBeam.position.set(0, L.stretcherY + 0.006 * S, 0);
  animGroup.add(crossBeam);
  crossBeamGeo.dispose();

  // ---- Cloth Altar Runner & Tabletop Arcane Rune Decal ----
  const runnerW = 0.34 * S;
  const runnerTopGeo = makeRoundedBox(runnerW, 0.012 * S, L.tableD + 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const runnerTop = markNamedPart(makeMesh('altar_cloth_runner', runnerTopGeo, matCloth));
  runnerTop.position.set(0, L.topY + 0.004 * S, 0);
  animGroup.add(runnerTop);
  runnerTopGeo.dispose();

  const drapeGeo = makeBeveledExtrude(
    [[-runnerW * 0.5, 0.11 * S], [runnerW * 0.5, 0.11 * S], [runnerW * 0.44, -0.06 * S], [0, -0.13 * S], [-runnerW * 0.44, -0.06 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  );
  const tasselGeo = makeLatheProfile([[0, 0], [0.016 * S, 0.008 * S], [0.012 * S, 0.042 * S], [0, 0.052 * S]], 10);
  for (const sz of [-1, 1]) {
    const drape = makeMesh(`altar_cloth_drape_${sz > 0 ? 'f' : 'b'}`, drapeGeo, matCloth);
    drape.position.set(0, L.topY - 0.10 * S, sz * (L.tableD * 0.5 + 0.010 * S));
    animGroup.add(drape);

    const tassel = makeMesh(`altar_cloth_tassel_${sz > 0 ? 'f' : 'b'}`, tasselGeo, matBrass);
    tassel.position.set(0, L.topY - 0.275 * S, sz * (L.tableD * 0.5 + 0.012 * S));
    animGroup.add(tassel);
  }
  drapeGeo.dispose(); tasselGeo.dispose();

  const runeDiameter = Math.min(L.tableD * 0.80, L.tableW * 0.52);
  mountSurfaceDecal('tabletop_rune_circle', topMesh, matRuneCircleDecal, [runeDiameter, runeDiameter], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    offsetUV: [0, 0],
    parent: animGroup
  });

  // ---- Secondary Mechanism 1: Sliding Front Spell Drawer (prismatic_slide) ----
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_front_pivot', animGroup, [0, L.apronCenterY, L.drawerRestZ], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerMaxSlide] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, openAmount * L.drawerMaxSlide]
  });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('spell_drawer_box', drawerBoxGeo, matWood));
  drawerOffset.add(drawerBox);
  drawerBoxGeo.dispose();

  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.026 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.006 * S, { segments: 1, smoothness: 2.6 }));
  const drawerFace = makeMesh('spell_drawer_face', drawerFaceGeo, matStone);
  drawerFace.position.set(0, 0, L.drawerD * 0.5 + 0.008 * S);
  drawerOffset.add(drawerFace);
  drawerFaceGeo.dispose();

  const drawerPull = makeMesh('spell_drawer_pull', new THREE.TorusGeometry(0.026 * S, 0.007 * S, 8, 14), matBrass);
  drawerPull.position.set(0, -0.006 * S, L.drawerD * 0.5 + 0.026 * S);
  drawerOffset.add(drawerPull);

  const rScroll = 0.018 * S;
  const drawerScrollGeo = makeLatheProfile([[0, -0.10 * S], [rScroll, -0.10 * S], [rScroll, 0.10 * S], [0, 0.10 * S]], 10);
  const drawerScroll = makeMesh('drawer_hidden_scroll', drawerScrollGeo, matPaper);
  drawerScroll.rotation.z = Math.PI * 0.5;
  drawerScroll.rotation.y = 0.14;
  drawerScroll.position.set(-0.04 * S, -L.drawerH * 0.12, 0.02 * S);
  drawerOffset.add(drawerScroll);
  drawerScrollGeo.dispose();

  const drawerRuneStone = makeMesh('drawer_rune_stone', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matRune, false);
  drawerRuneStone.scale.set(1.1, 0.7, 1.1);
  drawerRuneStone.position.set(0.11 * S, -L.drawerH * 0.10, 0.01 * S);
  drawerOffset.add(drawerRuneStone);

  // ---- Secondary Mechanism 2: Lectern & Rear-Hinged Arcane Grimoire (lid_pivot) ----
  const lecternGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW + 0.04 * S, L.lecternH, L.bookD + 0.04 * S, 0.010 * S, { segments: 2, smoothness: 2.5, taper: 0.88 }));
  const lecternMesh = markNamedPart(makeMesh('grimoire_lectern', lecternGeo, matBrass));
  lecternMesh.position.set(0, L.topY + L.lecternH * 0.5, L.lecternZ);
  animGroup.add(lecternMesh);
  lecternGeo.dispose();

  const bookBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW, L.bookBaseH, L.bookD, 0.007 * S, { segments: 1, smoothness: 2.5 }));
  const bookBase = markNamedPart(makeMesh('grimoire_base', bookBaseGeo, matLeather));
  bookBase.position.set(0, L.topY + L.lecternH + L.bookBaseH * 0.5 - 0.004 * S, L.lecternZ);
  animGroup.add(bookBase);
  bookBaseGeo.dispose();

  const pagesGeo = makeRoundedBox(L.bookW - 0.024 * S, L.bookBaseH * 0.72, L.bookD - 0.022 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const pagesMesh = makeMesh('grimoire_pages', pagesGeo, matPaper);
  pagesMesh.position.set(0, L.topY + L.lecternH + L.bookBaseH * 0.72, L.lecternZ + 0.004 * S);
  animGroup.add(pagesMesh);
  pagesGeo.dispose();

  mountSurfaceDecal('grimoire_page_runes', pagesMesh, matPageDecal, [(L.bookW - 0.045 * S), (L.bookD - 0.045 * S)], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', {
    rot: [-openAmount * 1.35, 0, 0]
  });

  const coverH = 0.018 * S;
  const coverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bookW + 0.008 * S, coverH, L.bookD + 0.008 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const coverMesh = markNamedPart(makeMesh('grimoire_cover', coverGeo, matLeather));
  coverMesh.position.set(0, coverH * 0.5, L.bookD * 0.5);
  lidOffset.add(coverMesh);
  coverGeo.dispose();

  const coverGem = makeMesh('grimoire_cover_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0))), matRune, false);
  coverGem.scale.set(1.0, 0.45, 1.3);
  coverGem.position.set(0, coverH + 0.006 * S, L.bookD * 0.5);
  lidOffset.add(coverGem);

  const bookCornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, coverH + 0.008 * S, 0.036 * S, 0.004 * S, { segments: 1, smoothness: 2.6 }));
  for (const sx of [-1, 1]) {
    const bc = makeMesh(`grimoire_corner_${sx > 0 ? 'l' : 'r'}`, bookCornerGeo, matBrass);
    bc.position.set(sx * (L.bookW * 0.5 - 0.012 * S), coverH * 0.5, L.bookD - 0.012 * S);
    lidOffset.add(bc);
  }
  bookCornerGeo.dispose();

  mountSurfaceDecal('grimoire_cover_sigil', coverMesh, matCoverDecal, [L.bookW * 0.86, L.bookD * 0.86], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // ---- Tertiary & Optional Arcane Props Cluster (hasArcaneProps) ----
  if (hasArcaneProps) {
    // 1. Levitating Arcane Energy Core (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crystalY, -0.02 * S], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.022 * S, bobHz: 0.85 }
    }));

    const rCrystal = 0.056 * S;
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCrystal, 0)));
    const crystalMesh = markNamedPart(makeMesh('arcane_focus_crystal', crystalGeo, matRune, false));
    crystalMesh.scale.set(0.82, 1.48, 0.82);
    crystalMesh.userData.allowFloat = true;
    corePivot.add(crystalMesh);
    crystalGeo.dispose();

    const rRing = 0.088 * S;
    const ringOuter = makeMesh('arcane_orbit_ring_outer', new THREE.TorusGeometry(rRing, 0.007 * S, 8, 20), matBrass, false);
    ringOuter.rotation.set(0.55, 0.25, 0.35);
    ringOuter.userData.allowFloat = true;
    corePivot.add(ringOuter);

    const ringInner = makeMesh('arcane_orbit_ring_inner', new THREE.TorusGeometry(rRing * 0.78, 0.006 * S, 8, 18), matBrass, false);
    ringInner.rotation.set(-0.62, 0.45, -0.28);
    ringInner.userData.allowFloat = true;
    corePivot.add(ringInner);

    // 2. Left Side (+X): Alchemical Potion Flask + Elixir Vial (sum-of-radii spaced)
    const flaskX = L.tableW * 0.33;
    const flaskZ = -0.08 * S;
    const rFlask = 0.068 * S;
    const flaskProfile = [
      [0, 0], [rFlask * 0.65, 0], [rFlask, 0.048 * S], [rFlask * 0.94, 0.095 * S],
      [rFlask * 0.34, 0.135 * S], [rFlask * 0.32, 0.175 * S], [rFlask * 0.44, 0.190 * S], [0, 0.190 * S]
    ];
    const flaskGeo = makeLatheProfile(flaskProfile, 14);
    const flaskMesh = markNamedPart(makeMesh('alchemical_mana_flask', flaskGeo, matGlass));
    flaskMesh.position.set(flaskX, L.topY - 0.004 * S, flaskZ);
    animGroup.add(flaskMesh);
    flaskGeo.dispose();

    const liqGeo = makeLatheProfile([
      [0, 0.010 * S], [rFlask * 0.56, 0.010 * S], [rFlask * 0.86, 0.048 * S],
      [rFlask * 0.80, 0.088 * S], [0, 0.090 * S]
    ], 12);
    const liqMesh = makeMesh('alchemical_mana_liquid', liqGeo, matPotion, false);
    liqMesh.position.set(flaskX, L.topY - 0.004 * S, flaskZ);
    animGroup.add(liqMesh);
    liqGeo.dispose();

    const corkGeo = makeLatheProfile([[0, 0], [rFlask * 0.28, 0], [rFlask * 0.34, 0.032 * S], [0, 0.032 * S]], 10);
    const corkMesh = makeMesh('alchemical_flask_cork', corkGeo, matCork);
    corkMesh.position.set(flaskX, L.topY + 0.172 * S, flaskZ);
    animGroup.add(corkMesh);
    corkGeo.dispose();

    const rVial = 0.040 * S;
    const vialX = flaskX - 0.045 * S;
    const vialZ = flaskZ + rFlask + rVial + 0.028 * S;
    const vialGeo = makeLatheProfile([
      [0, 0], [rVial * 0.80, 0], [rVial, 0.055 * S], [rVial * 0.38, 0.095 * S],
      [rVial * 0.45, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const vialMesh = makeMesh('alchemical_elixir_vial', vialGeo, matGlass);
    vialMesh.position.set(vialX, L.topY - 0.004 * S, vialZ);
    animGroup.add(vialMesh);
    vialGeo.dispose();

    const vialLiqGeo = makeLatheProfile([[0, 0.008 * S], [rVial * 0.72, 0.008 * S], [rVial * 0.84, 0.055 * S], [0, 0.064 * S]], 10);
    const vialLiq = makeMesh('alchemical_elixir_liquid', vialLiqGeo, matRune, false);
    vialLiq.position.set(vialX, L.topY - 0.004 * S, vialZ);
    animGroup.add(vialLiq);
    vialLiqGeo.dispose();

    // 3. Right Side (-X): Brass Candle Dish + Trio of Wax Candles + Tied Scroll Pair
    const dishX = -L.tableW * 0.33;
    const dishZ = -0.10 * S;
    const rDish = 0.095 * S;
    const dishGeo = makeLatheProfile([[0, 0], [rDish * 0.78, 0], [rDish, 0.022 * S], [rDish * 0.88, 0.024 * S], [0, 0.012 * S]], 14);
    const dishMesh = markNamedPart(makeMesh('candle_brass_dish', dishGeo, matBrass));
    dishMesh.position.set(dishX, L.topY - 0.004 * S, dishZ);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const candleSpecs = [
      [1, 0.0, -0.015 * S, 0.145 * S, 0.022 * S],
      [2, -0.036 * S, 0.026 * S, 0.102 * S, 0.019 * S],
      [3, 0.036 * S, 0.022 * S, 0.078 * S, 0.018 * S]
    ];
    const flameGeo = makeLatheProfile([[0, 0], [0.011 * S, 0.012 * S], [0.008 * S, 0.028 * S], [0, 0.044 * S]], 8);
    for (const [ci, cx, cz, ch, rCandle] of candleSpecs) {
      const cGeo = makeLatheProfile([[0, 0], [rCandle, 0], [rCandle * 0.94, ch], [0, ch]], 10);
      const cMesh = makeMesh(`ritual_candle_${ci}`, cGeo, matWax);
      cMesh.position.set(dishX + cx, L.topY + 0.008 * S, dishZ + cz);
      cMesh.rotation.z = (rand() - 0.5) * 0.05;
      animGroup.add(cMesh);
      cGeo.dispose();

      const fMesh = makeMesh(`ritual_candle_flame_${ci}`, flameGeo, matFlame, false);
      fMesh.position.set(dishX + cx, L.topY + 0.008 * S + ch, dishZ + cz);
      animGroup.add(fMesh);
    }
    flameGeo.dispose();

    const scrollGeo = makeLatheProfile([[0, -0.105 * S], [rScroll, -0.105 * S], [rScroll, 0.105 * S], [0, 0.105 * S]], 10);
    const scrollBandGeo = new THREE.TorusGeometry(rScroll + 0.002 * S, 0.004 * S, 6, 12);
    for (const [si, sx, sz, ry] of [[1, dishX + 0.02 * S, 0.18 * S, 0.28], [2, dishX - 0.02 * S, 0.23 * S, 0.08]]) {
      const sc = makeMesh(`tabletop_scroll_${si}`, scrollGeo, matPaper);
      sc.rotation.set(0, ry, Math.PI * 0.5);
      sc.position.set(sx, L.topY + rScroll - 0.004 * S, sz);
      animGroup.add(sc);

      const sb = makeMesh(`tabletop_scroll_band_${si}`, scrollBandGeo, matCloth);
      sb.rotation.set(0, ry + Math.PI * 0.5, 0);
      sb.position.set(sx, L.topY + rScroll - 0.004 * S, sz);
      animGroup.add(sb);
    }
    scrollGeo.dispose(); scrollBandGeo.dispose();

    // 4. Asymmetric Side-Mounted Iron Censer Hook (+X Flank)
    const hookPts = [
      [L.tableW * 0.5 - 0.02 * S, L.apronCenterY + 0.04 * S, 0],
      [L.tableW * 0.5 + 0.065 * S, L.apronCenterY + 0.03 * S, 0],
      [L.tableW * 0.5 + 0.085 * S, L.apronCenterY - 0.02 * S, 0],
      [L.tableW * 0.5 + 0.055 * S, L.apronCenterY - 0.05 * S, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.012 * S, 0.010 * S, 0.008 * S, 0.006 * S], 10, 8);
    const hookMesh = makeMesh('side_iron_hook', hookGeo, matIron);
    animGroup.add(hookMesh);
    hookGeo.dispose();
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('top_stack', lidOffset, [0, coverH + 0.006 * S, L.bookD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', drawerOffset, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.tableW * 0.33, L.topY, 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome']
  });
  addSocket('slot_2', animGroup, [-L.tableW * 0.33, L.topY, 0.16 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([topMesh, apronMesh], {
    name: 'col_spell_table_top',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_spell_table_body',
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