// Asset: arena_relic_altar | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'arena_relic_altar',
  name: 'Arena Relic Altar',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.82,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gameplay_trigger', 'relic_pedestal', 'customizable_colorway'],
  sceneTags: ['arena', 'altar', 'relic', 'shrine', 'trigger', 'fantasy', 'dungeon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    relic_socket: 'Levitating center above the offering basin for arena relics or buff orbs',
    top_stack: 'Center of the altar offering basin for placing quest items or small props',
    slot_1: 'Front-left corner pylon top for brazier flames or status VFX',
    slot_2: 'Front-right corner pylon top for brazier flames or status VFX',
    slot_3: 'Rear-left corner pylon top for brazier flames or status VFX',
    slot_4: 'Rear-right corner pylon top for brazier flames or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_gold',
      options: ['obsidian_gold', 'sandstone_sun', 'frost_citadel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    altarHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    hasCornerBraziers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRelicOrb: {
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
      label: 'Obsidian Arena Altar',
      values: { colorway: 'obsidian_gold', accentColor: '', altarHeight: 1.05, hasCornerBraziers: true, hasRelicOrb: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sun Plinth',
      values: { colorway: 'sandstone_sun', accentColor: '', altarHeight: 0.80, hasCornerBraziers: false, hasRelicOrb: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Sanctum',
      values: { colorway: 'obsidian_gold', accentColor: '#FF9E2C', altarHeight: 1.35, hasCornerBraziers: true, hasRelicOrb: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Frost Relic',
      values: { colorway: 'frost_citadel', accentColor: '#00E5FF', altarHeight: 1.10, hasCornerBraziers: true, hasRelicOrb: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Reliquary Pedestal',
      values: { colorway: 'sandstone_sun', accentColor: '#FF3B6B', altarHeight: 0.95, hasCornerBraziers: false, hasRelicOrb: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_brazier_pillar',
    'arena_capture_banner',
    'ancient_rune_obelisk',
    'champion_trophy_chalice'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_gold', 'sandstone_sun', 'frost_citadel'], 'obsidian_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const altarHeight = clamp(options.altarHeight, 0.80, 1.35, 1.05);
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, altarHeight, hasCornerBraziers, hasRelicOrb, nightMode, scale: scaleVal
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
    obsidian_gold: { stone: '#58606E', stoneDark: '#3A404B', brass: '#D4A24C', iron: '#313742', cloth: '#9E2A3A', rune: '#00E5FF', ember: '#FF9E2C' },
    sandstone_sun: { stone: '#C9B18A', stoneDark: '#9A825E', brass: '#DFAA46', iron: '#4B433B', cloth: '#B83B32', rune: '#FF9E2C', ember: '#FF6B2B' },
    frost_citadel: { stone: '#8FA0B2', stoneDark: '#5D6E80', brass: '#B8C4D0', iron: '#2E3846', cloth: '#2F6FD6', rune: '#00E5FF', ember: '#5CE1FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_gold;
  const runeHex = resolveHex(accentColor, pal.rune);
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rDaisBot = 0.70 * S;
  const hDaisBot = 0.14 * S;
  const rDaisTop = 0.54 * S;
  const hDaisTop = 0.11 * S;
  const daisTopY = hDaisBot + hDaisTop;
  const pedW = 0.56 * S;
  const pedD = 0.50 * S;
  const pedH = (altarHeight - 0.34) * S;
  const tableW = 0.78 * S;
  const tableD = 0.68 * S;
  const tableH = 0.12 * S;
  const tableTopY = daisTopY + pedH + tableH;
  const rBasinOuter = 0.25 * S;
  const rBasinInner = 0.19 * S;
  const basinH = 0.055 * S;
  const coreY = tableTopY + basinH + 0.34 * S;
  const rOrb = 0.13 * S;
  const rRing = 0.27 * S;
  const rPylonDist = 0.59 * S;
  const rPylon = 0.088 * S;
  const pylonH = daisTopY + pedH * 0.68;

  const L = strictLayout({
    S, rDaisBot, hDaisBot, rDaisTop, hDaisTop, daisTopY,
    pedW, pedD, pedH, tableW, tableD, tableH, tableTopY,
    rBasinOuter, rBasinInner, basinH, coreY, rOrb, rRing,
    rPylonDist, rPylon, pylonH, hasCornerBraziers, hasRelicOrb
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matStone = makeMat('mat_altar_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_altar_stone_dark', 'secondary_trim', {
    color: pal.stoneDark, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matCloth = makeMat('mat_altar_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matIron = makeMat('mat_altar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_altar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRelicCore = makeMat('mat_relic_core', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.24,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matEmber = makeMat('mat_brazier_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matRuneDial = makeCanvasDecal('mat_rune_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#272C36';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * w * 0.28, cy + Math.sin(a) * w * 0.28);
      ctx2d.lineTo(cx + Math.cos(a) * w * 0.41, cy + Math.sin(a) * w * 0.41);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = runeHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.25 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_altar_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E3440';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 24);
    ctx2d.lineTo(w * 0.72, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 24);
    ctx2d.lineTo(w * 0.28, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.24 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_gold;
    const rCol = rHex(applied.accentColor, p.rune);
    const eCol = rHex(applied.accentColor, p.ember);
    if (matByName.mat_altar_stone) matByName.mat_altar_stone.color.set(p.stone);
    if (matByName.mat_altar_stone_dark) matByName.mat_altar_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_altar_cloth) matByName.mat_altar_cloth.color.set(p.cloth);
    if (matByName.mat_altar_iron) matByName.mat_altar_iron.color.set(p.iron);
    if (matByName.mat_altar_brass) matByName.mat_altar_brass.color.set(p.brass);
    if (matByName.mat_relic_core) {
      matByName.mat_relic_core.color.set(rCol);
      setDayEmissive(matByName.mat_relic_core, rCol, 0.24);
      setNightEmissive(matByName.mat_relic_core, rCol, 1.45);
    }
    if (matByName.mat_brazier_ember) {
      matByName.mat_brazier_ember.color.set(eCol);
      setDayEmissive(matByName.mat_brazier_ember, eCol, 0.18);
      setNightEmissive(matByName.mat_brazier_ember, eCol, 1.35);
    }
    if (matByName.mat_rune_dial_decal) {
      setDayEmissive(matByName.mat_rune_dial_decal, rCol, 0.20);
      setNightEmissive(matByName.mat_rune_dial_decal, rCol, 1.25);
    }
  });

  const makeOctPts = (rad) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    return pts;
  };

  const daisBotGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rDaisBot), L.hDaisBot, 0.014 * S, {
    axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const daisBot = markNamedPart(makeMesh('altar_dais_lower', daisBotGeo, matStoneDark));
  daisBot.position.set(0, L.hDaisBot * 0.5, 0);
  animGroup.add(daisBot);
  daisBotGeo.dispose();

  const daisTopGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeOctPts(L.rDaisTop), L.hDaisTop, 0.012 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const daisTop = markNamedPart(makeMesh('altar_dais_upper', daisTopGeo, matStone));
  daisTop.position.set(0, L.hDaisBot + L.hDaisTop * 0.5, 0);
  animGroup.add(daisTop);
  daisTopGeo.dispose();

  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, L.hDaisBot * 0.78, 0.20 * S, 0.016 * S, 2, smoothVal));
  const frontStep = markNamedPart(makeMesh('altar_front_step', stepGeo, matStone));
  frontStep.position.set(0, L.hDaisBot * 0.39, L.rDaisBot * 0.88 + 0.05 * S);
  animGroup.add(frontStep);
  stepGeo.dispose();

  const pedBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.08 * S, 0.08 * S, L.pedD + 0.08 * S, 0.016 * S, 2, smoothVal, 0.94));
  const pedBase = makeMesh('altar_pedestal_plinth', pedBaseGeo, matStoneDark);
  pedBase.position.set(0, L.daisTopY + 0.032 * S, 0);
  animGroup.add(pedBase);
  pedBaseGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH, L.pedD, 0.024 * S, 2, smoothVal, 0.90));
  const pedMesh = markNamedPart(makeMesh('altar_pedestal', pedGeo, matStone));
  pedMesh.position.set(0, L.daisTopY + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const nicheW = L.pedW * 0.56;
  const nicheH = L.pedH * 0.54;
  const nicheD = 0.048 * S;
  const nicheFrontGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.032 * S, 0.024 * S, 0.008 * S, { face: '+z' });
  const nicheFront = markNamedPart(makeMesh('altar_front_niche', nicheFrontGeo, matStoneDark));
  nicheFront.position.set(0, L.daisTopY + L.pedH * 0.50, L.pedD * 0.5 + 0.006 * S);
  animGroup.add(nicheFront);
  nicheFrontGeo.dispose();

  const nicheBackGeo = makeRecessedPanel(nicheW, nicheH, nicheD, 0.032 * S, 0.024 * S, 0.008 * S, { face: '-z' });
  const nicheBack = markNamedPart(makeMesh('altar_back_niche', nicheBackGeo, matStoneDark));
  nicheBack.position.set(0, L.daisTopY + L.pedH * 0.50, -(L.pedD * 0.5 + 0.006 * S));
  animGroup.add(nicheBack);
  nicheBackGeo.dispose();

  const tabletGeo = makeRoundedBox(nicheW * 0.72, nicheH * 0.52, 0.016 * S, 0.005 * S, 1, 2.8);
  const frontTablet = makeMesh('altar_front_tablet', tabletGeo, matIron);
  frontTablet.position.set(0, L.daisTopY + L.pedH * 0.50, L.pedD * 0.5 + 0.014 * S);
  animGroup.add(frontTablet);
  const backTablet = makeMesh('altar_back_tablet', tabletGeo, matIron);
  backTablet.position.set(0, L.daisTopY + L.pedH * 0.50, -(L.pedD * 0.5 + 0.014 * S));
  animGroup.add(backTablet);
  tabletGeo.dispose();

  mountSurfaceDecal('altar_front_crest', frontTablet, matCrestDecal, [nicheW * 0.64, nicheH * 0.42], {
    face: '+z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });
  mountSurfaceDecal('altar_back_crest', backTablet, matCrestDecal, [nicheW * 0.64, nicheH * 0.42], {
    face: '-z', surfaceOffset: 0.0045 * S, conformToSurface: 'auto', parent: animGroup
  });

  const runnerGeo = makeSubdividedSheet(0.24 * S, L.pedH * 0.56, 0.014 * S, {
    segX: 6, segY: 8, topWidthRatio: 1.0, bottomWidthRatio: 0.84, curveZ: 0.022 * S, pleatAmp: 0.005 * S, pleatCount: 3, centered: false
  });
  const runnerFront = markNamedPart(makeMesh('altar_cloth_runner_f', runnerGeo, matCloth));
  runnerFront.position.set(0, L.daisTopY + L.pedH + 0.01 * S, L.tableD * 0.5 - 0.012 * S);
  animGroup.add(runnerFront);
  const runnerBack = makeMesh('altar_cloth_runner_b', runnerGeo, matCloth);
  runnerBack.rotation.y = Math.PI;
  runnerBack.position.set(0, L.daisTopY + L.pedH + 0.01 * S, -(L.tableD * 0.5 - 0.012 * S));
  animGroup.add(runnerBack);
  runnerGeo.dispose();

  const tableGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW, L.tableH, L.tableD, 0.022 * S, 2, smoothVal, 1.06));
  const tableMesh = markNamedPart(makeMesh('altar_table_slab', tableGeo, matStone));
  tableMesh.position.set(0, L.daisTopY + L.pedH + L.tableH * 0.5, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tableW + 0.024 * S, 0.036 * S, L.tableD + 0.024 * S, 0.010 * S, 1, 3.0));
  const trimBand = makeMesh('altar_table_trim_band', trimBandGeo, matBrass);
  trimBand.position.set(0, L.daisTopY + L.pedH + L.tableH * 0.52, 0);
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.pedH + 0.04 * S, 0.068 * S, 0.012 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const brk = makeMesh(`altar_corner_brace_${tag}`, bracketGeo, matIron);
      brk.position.set(sx * (L.pedW * 0.46), L.daisTopY + L.pedH * 0.50, sz * (L.pedD * 0.46));
      animGroup.add(brk);

      const riv = makeMesh(`altar_table_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.tableW * 0.5 + 0.010 * S), L.daisTopY + L.pedH + L.tableH * 0.52, sz * (L.tableD * 0.5 + 0.010 * S));
      animGroup.add(riv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const basinRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBasinOuter, 0],
    [L.rBasinOuter * 1.04, L.basinH * 0.55],
    [L.rBasinOuter * 0.96, L.basinH],
    [L.rBasinInner, L.basinH],
    [L.rBasinInner * 0.96, L.basinH * 0.35],
    [0, L.basinH * 0.35]
  ], 20));
  const basinRim = markNamedPart(makeMesh('altar_offering_basin', basinRimGeo, matBrass));
  basinRim.position.set(0, L.tableTopY - 0.010 * S, 0);
  animGroup.add(basinRim);
  basinRimGeo.dispose();

  const basinDiskGeo = makeLatheProfile([
    [0, 0],
    [L.rBasinInner * 0.95, 0],
    [L.rBasinInner * 0.95, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const basinDisk = makeMesh('altar_basin_floor', basinDiskGeo, matStoneDark);
  basinDisk.position.set(0, L.tableTopY + L.basinH * 0.25, 0);
  animGroup.add(basinDisk);
  basinDiskGeo.dispose();

  mountSurfaceDecal('altar_rune_dial', basinDisk, matRuneDial, [L.rBasinInner * 1.72, L.rBasinInner * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const c = Math.cos(ang);
    const s = Math.sin(ang);
    const clawPts = [
      [c * (L.rBasinOuter * 0.88), L.tableTopY + 0.008 * S, s * (L.rBasinOuter * 0.88)],
      [c * (L.rBasinOuter * 1.18), L.tableTopY + 0.14 * S, s * (L.rBasinOuter * 1.18)],
      [c * (L.rBasinOuter * 1.06), L.tableTopY + 0.28 * S, s * (L.rBasinOuter * 1.06)],
      [c * (L.rBasinOuter * 0.72), L.tableTopY + 0.37 * S, s * (L.rBasinOuter * 0.72)]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeTaperedTube(clawPts, [0.026 * S, 0.022 * S, 0.017 * S, 0.008 * S], 10, 8, {
      profile: 'd_trim', normalHint: [c, 0.2, s]
    }));
    const claw = makeMesh(`altar_relic_claw_${i + 1}`, clawGeo, matIron);
    animGroup.add(claw);
    clawGeo.dispose();
  }

  // Asymmetric hero accent on front-right dais step: ceremonial wax candle pair
  const candleBaseY = L.hDaisBot;
  const candleOffsets = [
    [0.36 * S, 0.34 * S, 0.11 * S, 0.026 * S, 0.03],
    [0.42 * S, 0.29 * S, 0.075 * S, 0.022 * S, -0.04]
  ];
  for (let ci = 0; ci < candleOffsets.length; ci++) {
    const [cx, cz, ch, cr, tilt] = candleOffsets[ci];
    const cGeo = makeLatheProfile([
      [0, 0], [cr * 1.12, 0], [cr, ch * 0.88], [cr * 0.85, ch], [0, ch]
    ], 10);
    const candle = makeMesh(`altar_votive_candle_${ci + 1}`, cGeo, matStone);
    candle.position.set(cx, candleBaseY - 0.008 * S + cr * Math.sin(Math.abs(tilt)), cz);
    candle.rotation.z = tilt + (rand() - 0.5) * 0.03;
    animGroup.add(candle);
    cGeo.dispose();

    const flameGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const flame = makeMesh(`altar_candle_flame_${ci + 1}`, flameGeo, matEmber, false);
    flame.scale.set(0.65, 1.45, 0.65);
    flame.position.set(cx, candleBaseY + ch + 0.012 * S, cz);
    animGroup.add(flame);
    flameGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.035, bobHz: 0.8 }
  }));

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: -12, spinAxis: 'y', bobAmpMeters: 0.02, bobHz: 0.6 }
  }));

  if (L.hasRelicOrb) {
    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 0)));
    const orbMesh = markNamedPart(makeMesh('relic_core_crystal', orbGeo, matRelicCore, false));
    orbMesh.scale.set(0.86, 1.42, 0.86);
    orbMesh.userData.allowFloat = true;
    corePivot.add(orbMesh);
    orbGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rOrb * 1.12, 0.015 * S, 8, 20);
    const bandMesh = makeMesh('relic_equator_band', bandGeo, matBrass);
    bandMesh.rotation.x = Math.PI / 2;
    bandMesh.userData.allowFloat = true;
    corePivot.add(bandMesh);
    bandGeo.dispose();

    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (const [si, sx] of [[1, -1], [2, 1]]) {
      const shard = makeMesh(`relic_orbit_shard_${si}`, shardGeo, matRelicCore, false);
      shard.scale.set(0.65, 1.5, 0.65);
      shard.position.set(sx * (L.rOrb * 1.55), sx * 0.035 * S, 0);
      shard.userData.allowFloat = true;
      corePivot.add(shard);
    }
    shardGeo.dispose();

    const ringOffset = makeOffsetGroup(ringOuterPivot, 'ring_tilt_offset', { rot: [0.32, 0, -0.24] });
    const ringGeo = new THREE.TorusGeometry(L.rRing, 0.018 * S, 10, 28);
    const ringMesh = markNamedPart(makeMesh('relic_astrolabe_ring', ringGeo, matBrass));
    ringMesh.userData.allowFloat = true;
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.042 * S, 0.028 * S, 0.008 * S, 1, 2.8));
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      const stud = makeMesh(`relic_ring_stud_${k + 1}`, studGeo, matIron);
      stud.position.set(Math.cos(a) * L.rRing, Math.sin(a) * L.rRing, 0);
      stud.rotation.z = a;
      stud.userData.allowFloat = true;
      ringOffset.add(stud);
    }
    studGeo.dispose();
  }

  const cornerAngles = [
    ['fl', Math.PI * 0.25],
    ['fr', -Math.PI * 0.25],
    ['bl', Math.PI * 0.75],
    ['br', -Math.PI * 0.75]
  ];

  if (L.hasCornerBraziers) {
    const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPylon * 1.65, L.pylonH - L.hDaisBot, L.rPylon * 1.65, 0.016 * S, 2, smoothVal, 0.86));
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rPylon * 0.72, 0],
      [L.rPylon * 1.18, 0.048 * S],
      [L.rPylon * 1.24, 0.095 * S],
      [L.rPylon * 0.96, 0.095 * S],
      [L.rPylon * 0.78, 0.038 * S],
      [0, 0.038 * S]
    ], 14));
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));

    for (let i = 0; i < cornerAngles.length; i++) {
      const [tag, ang] = cornerAngles[i];
      const px = Math.sin(ang) * L.rPylonDist;
      const pz = Math.cos(ang) * L.rPylonDist;
      const pyBot = L.hDaisBot - 0.014 * S;
      const pHeight = L.pylonH - L.hDaisBot;

      const pylon = makeMesh(`altar_corner_pylon_${tag}`, pylonGeo, matStoneDark);
      pylon.position.set(px, pyBot + pHeight * 0.5, pz);
      pylon.rotation.y = ang;
      animGroup.add(pylon);

      const bowl = makeMesh(`altar_brazier_bowl_${tag}`, bowlGeo, matIron);
      bowl.position.set(px, L.pylonH - 0.018 * S, pz);
      animGroup.add(bowl);

      const ember = makeMesh(`altar_brazier_ember_${tag}`, emberGeo, matEmber, false);
      ember.scale.set(0.95, 1.35, 0.95);
      ember.position.set(px, L.pylonH + 0.052 * S, pz);
      ember.rotation.y = i * 0.7;
      animGroup.add(ember);

      const anchorX = Math.sign(px) * (L.pedW * 0.42);
      const anchorZ = Math.sign(pz) * (L.pedD * 0.42);
      makeStrutBetween(
        `altar_pylon_strut_${tag}`,
        [anchorX, L.daisTopY + L.pedH * 0.48, anchorZ],
        [px, L.pylonH - 0.14 * S, pz],
        [0.016 * S, 0.014 * S],
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
    pylonGeo.dispose();
    bowlGeo.dispose();
    emberGeo.dispose();
  }

  addSocket('relic_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.tableTopY + L.basinH * 0.45, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < cornerAngles.length; i++) {
    const [, ang] = cornerAngles[i];
    const sx = Math.sin(ang) * L.rPylonDist;
    const sz = Math.cos(ang) * L.rPylonDist;
    const sy = L.hasCornerBraziers ? (L.pylonH + 0.095 * S) : L.hDaisBot;
    addSocket(`slot_${i + 1}`, animGroup, [sx, sy, sz], [0, 0, 0], {
      accepts: ['prop_small', 'vfx_status']
    });
  }

  addAutoCollider([daisBot, daisTop, frontStep], {
    name: 'col_altar_dais',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([pedMesh, tableMesh, basinRim], {
    name: 'col_altar_pedestal',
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