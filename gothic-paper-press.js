// Asset: gothic_paper_press | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized Gothic wooden & forged-iron screw paper press with pointed-arch headbeam,
// articulated pull-lever, sliding platen & carriage bed, illuminated parchment decal, and lantern sconce.

export const meta = {
  id: 'gothic_paper_press',
  name: 'Gothic Paper Press',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['gothic', 'press', 'printing', 'paper', 'scriptorium', 'crafting', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the sliding press bed for parchment sheets, metal type chases, or sealed scrolls',
    top_stack: 'Crown apex of the gothic arch headbeam for small candles or workshop ornaments',
    slot_1: 'Lower storage shelf center for stacked paper reams or leather-bound tomes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'abbey_oak',
      options: ['abbey_oak', 'cathedral_iron', 'gilded_scriptorium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pressWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.16,
      step: 0.04
    },
    hasInkTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Abbey Oak Press',
      values: { colorway: 'abbey_oak', accentColor: '', pressWidth: 0.94, hasInkTray: true, pressAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Iron Press',
      values: { colorway: 'cathedral_iron', accentColor: '', pressWidth: 0.78, hasInkTray: false, pressAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gilded Press',
      values: { colorway: 'gilded_scriptorium', accentColor: '', pressWidth: 1.14, hasInkTray: true, pressAmount: 0.85, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Midnight Scriptorium Press',
      values: { colorway: 'cathedral_iron', accentColor: '#FF9E2C', pressWidth: 0.98, hasInkTray: true, pressAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Gilded Frame',
      values: { colorway: 'gilded_scriptorium', accentColor: '#00E5FF', pressWidth: 1.06, hasInkTray: false, pressAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_scriptorium_desk',
    'illuminated_manuscript_stack',
    'brass_wax_seal_kit',
    'iron_candle_candelabra'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['abbey_oak', 'cathedral_iron', 'gilded_scriptorium'], 'abbey_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pressWidth = clamp(options.pressWidth, 0.78, 1.16, 0.94);
  const hasInkTray = options.hasInkTray !== undefined ? Boolean(options.hasInkTray) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, pressWidth, hasInkTray, pressAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    abbey_oak: {
      wood: '#5E3B24', woodTrim: '#7E5233', stone: '#686E78', iron: '#343A44',
      brass: '#D4A24C', paper: '#F6EBD4', leather: '#4B2A1A', ink: '#1E222B', glow: '#FF9E2C'
    },
    cathedral_iron: {
      wood: '#463830', woodTrim: '#634E42', stone: '#545B66', iron: '#2A303A',
      brass: '#A9B5C2', paper: '#EFE6D2', leather: '#3A2820', ink: '#171A22', glow: '#FF7B29'
    },
    gilded_scriptorium: {
      wood: '#6A3826', woodTrim: '#8E5336', stone: '#767980', iron: '#38343E',
      brass: '#E6B84C', paper: '#FFF6E5', leather: '#5A2622', ink: '#241826', glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.abbey_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = pressWidth * S;
  const baseD = 0.64 * S;
  const footH = 0.045 * S;
  const legW = 0.095 * S;
  const tableY = 0.72 * S;
  const tableThick = 0.075 * S;
  const tableTopY = tableY + tableThick * 0.5;
  const shelfY = 0.24 * S;
  const postW = 0.105 * S;
  const postD = 0.145 * S;
  const postX = baseW * 0.5 - postW * 0.5 - 0.03 * S;
  const postH = 0.88 * S;
  const crownBotY = tableTopY + postH - 0.06 * S;
  const crownH = 0.26 * S;
  const crownArchRise = 0.16 * S;
  const crownTopY = crownBotY + crownH + crownArchRise;
  const bedW = (postX - postW * 0.5) * 2 - 0.07 * S;
  const bedD = baseD * 0.82;
  const bedH = 0.065 * S;
  const bedSurfaceY = tableTopY + bedH;
  const platenW = bedW * 0.86;
  const platenD = bedD * 0.76;
  const platenH = 0.075 * S;
  const platenRestY = bedSurfaceY + 0.27 * S;
  const platenStroke = 0.175 * S;
  const leverY = crownBotY - 0.135 * S;
  const rScrew = 0.044 * S;
  const rLantern = 0.068 * S;
  const rInkwell = 0.036 * S;
  const rBrayer = 0.028 * S;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, footH, legW, tableY, tableThick, tableTopY, shelfY,
    postW, postD, postX, postH, crownBotY, crownH, crownArchRise, crownTopY,
    bedW, bedD, bedH, bedSurfaceY, platenW, platenD, platenH,
    platenRestY, platenStroke, leverY, rScrew, rLantern, rInkwell, rBrayer, sm
  });

  const matWood = makeMat('mat_press_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matWoodTrim = makeMat('mat_press_wood_trim', 'wood_natural', {
    color: pal.woodTrim, roughness: 0.68, metalness: 0.04
  });
  const matStone = makeMat('mat_press_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.03
  });
  const matIron = makeMat('mat_press_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matBrass = makeMat('mat_press_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPaper = makeMat('mat_press_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_press_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.58, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_press_glass', 'glass_clear', {
    color: '#D8ECFA', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matFlame = makeMat('mat_press_flame', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.abbey_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_press_wood) matByName.mat_press_wood.color.set(p.wood);
    if (matByName.mat_press_wood_trim) matByName.mat_press_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_press_stone) matByName.mat_press_stone.color.set(p.stone);
    if (matByName.mat_press_iron) matByName.mat_press_iron.color.set(p.iron);
    if (matByName.mat_press_brass) matByName.mat_press_brass.color.set(p.brass);
    if (matByName.mat_press_paper) matByName.mat_press_paper.color.set(p.paper);
    if (matByName.mat_press_leather) matByName.mat_press_leather.color.set(p.leather);
    if (matByName.mat_press_flame) {
      matByName.mat_press_flame.color.set(gHex);
      setDayEmissive(matByName.mat_press_flame, gHex, 0.24);
      setNightEmissive(matByName.mat_press_flame, gHex, 1.55);
    }
  });

  // --- 1. Base Plinth Feet, Trestle Legs, Apron & Lower Storage Shelf ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.48, L.footH, L.legW * 1.48, 0.012 * S, 2, L.sm, 0.90));
  const legH = L.tableY - L.footH + 0.015 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legH, L.legW, 0.016 * S, 2, L.sm, 0.96));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.24, 0.048 * S, L.legW * 1.24, 0.010 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

  const legX = L.baseW * 0.5 - L.legW * 0.72;
  const legZ = L.baseD * 0.5 - L.legW * 0.72;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`press_stone_foot_${tag}`, footGeo, matStone);
      foot.position.set(sx * legX, L.footH * 0.5, sz * legZ);
      animGroup.add(foot);

      const leg = makeMesh(`press_leg_${tag}`, legGeo, matWood);
      leg.position.set(sx * legX, L.footH + legH * 0.5 - 0.008 * S, sz * legZ);
      animGroup.add(leg);

      const collar = makeMesh(`press_leg_collar_${tag}`, collarGeo, matIron);
      collar.position.set(sx * legX, L.tableY - 0.075 * S, sz * legZ);
      animGroup.add(collar);

      const rivet = makeMesh(`press_leg_rivet_${tag}`, rivetGeo, matBrass);
      rivet.position.set(sx * legX, L.tableY - 0.075 * S, sz * (legZ + L.legW * 0.62));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); legGeo.dispose(); collarGeo.dispose();

  const apronW = legX * 2 - L.legW * 0.85;
  const apronH = 0.095 * S;
  const apronD = 0.042 * S;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronW, apronH, apronD, 0.010 * S, 2, L.sm));
  const frontApron = markNamedPart(makeMesh('press_apron_front', apronGeo, matWoodTrim));
  frontApron.position.set(0, L.tableY - L.tableThick * 0.5 - apronH * 0.42, legZ - 0.010 * S);
  const backApron = makeMesh('press_apron_back', apronGeo, matWoodTrim);
  backApron.position.set(0, L.tableY - L.tableThick * 0.5 - apronH * 0.42, -(legZ - 0.010 * S));
  animGroup.add(frontApron, backApron);
  apronGeo.dispose();

  const sideRailD = legZ * 2 - L.legW * 0.85;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, apronH * 0.88, sideRailD, 0.010 * S, 1, L.sm));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`press_apron_side_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matWood);
    rail.position.set(sx * (legX - 0.010 * S), L.tableY - L.tableThick * 0.5 - apronH * 0.42, 0);
    animGroup.add(rail);
  }
  sideRailGeo.dispose();

  const shelfW = legX * 2 + L.legW * 0.35;
  const shelfD = legZ * 2 - L.legW * 0.55;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.042 * S, shelfD, 0.010 * S, 2, L.sm));
  const shelfMesh = markNamedPart(makeMesh('press_lower_shelf', shelfGeo, matWood));
  shelfMesh.position.set(0, L.shelfY, 0);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const tableGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.06 * S, L.tableThick, L.baseD + 0.05 * S, 0.018 * S, 2, L.sm));
  const tableMesh = markNamedPart(makeMesh('press_table_deck', tableGeo, matWood));
  tableMesh.position.set(0, L.tableY, 0);
  animGroup.add(tableMesh);
  tableGeo.dispose();

  // Guild brass nameplate decal on front apron
  const matGuildDecal = makeCanvasDecal('mat_press_guild_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANNO MCCCCLV', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.42 });
  mountSurfaceDecal('press_guild_plaque', frontApron, matGuildDecal, [0.28 * S, 0.065 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 2. Twin Gothic Uprights, Carved Knee Brackets & Pointed-Arch Crown Headbeam ---
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.018 * S, 2, L.sm, 0.96));
  const postBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.32, 0.065 * S, L.postD * 1.24, 0.012 * S, 1, 2.5));
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.14, 0.045 * S, L.postD * 1.12, 0.008 * S, 1, 2.6));
  const kneePts = [
    [0, 0], [0.16 * S, 0], [0.15 * S, 0.04 * S], [0.08 * S, 0.09 * S],
    [0.045 * S, 0.17 * S], [0, 0.22 * S]
  ];
  const kneeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(kneePts, 0.055 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`press_upright_${side}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.tableTopY + L.postH * 0.5 - 0.02 * S, 0);
    animGroup.add(post);

    const pBase = makeMesh(`press_upright_shoe_${side}`, postBaseGeo, matIron);
    pBase.position.set(sx * L.postX, L.tableTopY + 0.028 * S, 0);
    animGroup.add(pBase);

    for (const [bIdx, by] of [[1, L.tableTopY + 0.34 * S], [2, L.crownBotY - 0.02 * S]]) {
      const strap = makeMesh(`press_iron_band_${side}_${bIdx}`, strapGeo, matIron);
      strap.position.set(sx * L.postX, by, 0);
      animGroup.add(strap);
    }

    const knee = makeMesh(`press_gothic_knee_${side}`, kneeGeo, matWoodTrim);
    knee.position.set(sx * (L.postX - L.postW * 0.45), L.crownBotY - 0.19 * S, 0);
    if (sx > 0) knee.rotation.y = Math.PI;
    animGroup.add(knee);
  }
  postGeo.dispose(); postBaseGeo.dispose(); strapGeo.dispose(); kneeGeo.dispose();

  // Rear wrought-iron X-bracing struts between uprights (back_34 craftsmanship)
  const braceZ = -(L.postD * 0.44);
  makeStrutBetween('press_rear_brace_a', [-L.postX, L.tableTopY + 0.10 * S, braceZ], [L.postX, L.crownBotY - 0.08 * S, braceZ], 0.014 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('press_rear_brace_b', [L.postX, L.tableTopY + 0.10 * S, braceZ], [-L.postX, L.crownBotY - 0.08 * S, braceZ], 0.014 * S, matIron, { embed: 0.02 * S, parent: animGroup });
  const rearMedallionGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const rearMedallion = makeMesh('press_rear_boss', rearMedallionGeo, matBrass);
  rearMedallion.scale.set(1.0, 1.0, 0.45);
  rearMedallion.position.set(0, (L.tableTopY + L.crownBotY) * 0.5, braceZ - 0.008 * S);
  animGroup.add(rearMedallion);
  rearMedallionGeo.dispose();

  // Sculpted Gothic Pointed-Arch Headbeam (Crown)
  const cw = L.postX + L.postW * 0.85;
  const crownPts = [
    [-cw, 0], [cw, 0], [cw, L.crownH * 0.72],
    [cw * 0.68, L.crownH], [cw * 0.30, L.crownH + L.crownArchRise * 0.66],
    [0, L.crownH + L.crownArchRise],
    [-cw * 0.30, L.crownH + L.crownArchRise * 0.66], [-cw * 0.68, L.crownH],
    [-cw, L.crownH * 0.72]
  ];
  const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownPts, L.postD * 1.18, 0.018 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const crownMesh = markNamedPart(makeMesh('press_gothic_crown', crownGeo, matWood));
  crownMesh.position.set(0, L.crownBotY, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  // Front & back gothic pointed-arch iron tracery trim on crown
  const trimPts = [
    [-cw * 0.82, 0.03 * S], [cw * 0.82, 0.03 * S], [cw * 0.56, L.crownH * 0.82],
    [0, L.crownH + L.crownArchRise * 0.74], [-cw * 0.56, L.crownH * 0.82]
  ];
  const crownTrimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trimPts, 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  for (const sz of [-1, 1]) {
    const cTrim = makeMesh(`press_crown_tracery_${sz > 0 ? 'f' : 'b'}`, crownTrimGeo, matIron);
    cTrim.position.set(0, L.crownBotY, sz * (L.postD * 0.59 + 0.006 * S));
    animGroup.add(cTrim);
  }
  crownTrimGeo.dispose();

  // Twin brass gothic acorn finials atop uprights + top brass threaded nut collar
  const finialGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.052 * S, 0.025 * S], [0.032 * S, 0.055 * S],
    [0.044 * S, 0.095 * S], [0.026 * S, 0.135 * S], [0.010 * S, 0.165 * S], [0, 0.175 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`press_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    fin.position.set(sx * L.postX, L.crownBotY + L.crownH * 0.78, 0);
    animGroup.add(fin);
  }
  finialGeo.dispose();

  const nutCollarGeo = makeLatheProfile([
    [0, 0], [0.105 * S, 0], [0.105 * S, 0.045 * S], [0.082 * S, 0.065 * S],
    [0.082 * S, 0.115 * S], [0.058 * S, 0.130 * S], [0, 0.130 * S]
  ], 12);
  const topNut = markNamedPart(makeMesh('press_crown_nut_top', nutCollarGeo, matBrass));
  topNut.position.set(0, L.crownTopY - 0.03 * S, 0);
  const botNut = makeMesh('press_crown_nut_bot', nutCollarGeo, matBrass);
  botNut.rotation.x = Math.PI;
  botNut.position.set(0, L.crownBotY + 0.03 * S, 0);
  animGroup.add(topNut, botNut);
  nutCollarGeo.dispose();

  // --- 3. Sliding Paper Carriage Bed (`drawer_bed_pivot`, prismatic_slide) ---
  const bedSlideOffset = (1.0 - pressAmount) * 0.12 * S;
  const bedPivot = markNamedPart(mountPivotAtLocal('drawer_bed_pivot', animGroup, [0, L.tableTopY, 0], {
    role: 'carriage_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['z'],
    limitsMeters: { z: [0, 0.22 * S] },
    defaultOpenRatio: 1.0 - pressAmount
  }));
  const bedOffset = makeOffsetGroup(bedPivot, 'bed_slide_offset', { pos: [0, 0, bedSlideOffset] });

  // Iron slide rails on table deck
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.018 * S, L.baseD * 0.88, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`press_bed_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matIron);
    rail.position.set(sx * (L.bedW * 0.36), L.tableTopY + 0.008 * S, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const bedGeo = makeRecessedPanel(L.bedW, L.bedH, L.bedD, 0.042 * S, L.bedH * 0.45, 0.010 * S, { upAxis: '+y' });
  const bedMesh = markNamedPart(makeMesh('press_carriage_bed', bedGeo, matWoodTrim));
  bedMesh.position.set(0, L.bedH * 0.5 + 0.006 * S, 0);
  bedOffset.add(bedMesh);
  bedGeo.dispose();

  // Brass front pull handle on sliding carriage bed
  const bedPullGeo = makeTaperedTube(
    [[-0.075 * S, 0, 0], [-0.065 * S, 0, 0.042 * S], [0.065 * S, 0, 0.042 * S], [0.075 * S, 0, 0]],
    0.010 * S, 12, 8
  );
  const bedPull = makeMesh('press_bed_handle', bedPullGeo, matBrass);
  bedPull.position.set(0, L.bedH * 0.52, L.bedD * 0.5 - 0.006 * S);
  bedOffset.add(bedPull);
  bedPullGeo.dispose();

  // Stack of parchment sheets resting inside the carriage bed + illuminated manuscript decal
  const sheetW = L.bedW - 0.11 * S;
  const sheetD = L.bedD - 0.11 * S;
  const sheetH = 0.026 * S;
  const sheetGeo = makeRoundedBox(sheetW, sheetH, sheetD, 0.005 * S, 1, 2.5);
  const sheetStack = markNamedPart(makeMesh('press_parchment_stack', sheetGeo, matPaper));
  sheetStack.position.set(0, L.bedH * 0.72 + sheetH * 0.5, 0);
  bedOffset.add(sheetStack);
  sheetGeo.dispose();

  const matManuscript = makeCanvasDecal('mat_press_manuscript_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EBD1';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9E2A2B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);
    // Illuminated drop cap box
    ctx2d.fillStyle = '#9E2A2B';
    ctx2d.fillRect(54, 58, 118, 118);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(58, 62, 110, 110);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 84px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('G', 113, 120, 96);
    // Blackletter text lines
    ctx2d.fillStyle = '#2B221A';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(190, 68 + i * 28, w - 248, 12);
    }
    for (let i = 0; i < 6; i++) {
      const lineW = i === 5 ? w * 0.55 : w - 112;
      ctx2d.fillRect(56, 204 + i * 34, lineW, 13);
    }
    // Red wax seal motif at bottom-right
    ctx2d.fillStyle = '#B8292F';
    ctx2d.beginPath();
    ctx2d.arc(w - 92, h - 84, 30, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 4;
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('press_manuscript_page', sheetStack, matManuscript, [sheetW * 0.88, sheetD * 0.88], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: bedOffset
  });

  // --- 4. Vertical Screw & Sliding Platen (`platen_pivot`, prismatic_slide) ---
  const platenPivot = markNamedPart(mountPivotAtLocal('platen_pivot', animGroup, [0, L.platenRestY, 0], {
    role: 'platen_slide',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-L.platenStroke, 0] },
    defaultOpenRatio: pressAmount
  }));
  const platenOffset = makeOffsetGroup(platenPivot, 'platen_offset', { pos: [0, -pressAmount * L.platenStroke, 0] });

  const platenGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platenW, L.platenH, L.platenD, 0.014 * S, 2, L.sm));
  const platenMesh = markNamedPart(makeMesh('press_platen_block', platenGeo, matWood));
  platenMesh.position.set(0, L.platenH * 0.5, 0);
  platenOffset.add(platenMesh);
  platenGeo.dispose();

  // Forged-iron sole plate & cross-yoke strengthening ribs on platen
  const soleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platenW + 0.016 * S, 0.020 * S, L.platenD + 0.016 * S, 0.006 * S, 1, 2.6));
  const solePlate = makeMesh('press_platen_iron_sole', soleGeo, matIron);
  solePlate.position.set(0, 0.004 * S, 0);
  platenOffset.add(solePlate);
  soleGeo.dispose();

  const ribXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platenW * 0.94, 0.042 * S, 0.056 * S, 0.008 * S, 1, 2.6));
  const ribZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, L.platenD * 0.92, 0.008 * S, 1, 2.6));
  const ribX = makeMesh('press_platen_yoke_x', ribXGeo, matIron);
  ribX.position.set(0, L.platenH + 0.014 * S, 0);
  const ribZ = makeMesh('press_platen_yoke_z', ribZGeo, matIron);
  ribZ.position.set(0, L.platenH + 0.010 * S, 0);
  platenOffset.add(ribX, ribZ);
  ribXGeo.dispose(); ribZGeo.dispose();

  // Threaded forged-iron vertical screw shaft (ribbed lathe profile)
  const screwLen = L.crownTopY - L.platenRestY + L.platenStroke + 0.16 * S;
  const screwPairs = [[0, 0], [L.rScrew * 1.45, 0], [L.rScrew * 1.45, 0.045 * S]];
  const threadRings = 11;
  const threadStart = 0.06 * S;
  const threadSpan = screwLen - 0.12 * S;
  for (let i = 0; i < threadRings; i++) {
    const y0 = threadStart + (i / threadRings) * threadSpan;
    const yMid = y0 + (0.5 / threadRings) * threadSpan;
    screwPairs.push([L.rScrew * 0.84, y0]);
    screwPairs.push([L.rScrew * 1.12, yMid]);
  }
  screwPairs.push([L.rScrew * 0.92, screwLen - 0.04 * S], [L.rScrew * 1.25, screwLen - 0.02 * S], [0, screwLen]);
  const screwGeo = makeLatheProfile(screwPairs, 14);
  const screwMesh = markNamedPart(makeMesh('press_iron_screw', screwGeo, matIron));
  screwMesh.position.set(0, L.platenH, 0);
  platenOffset.add(screwMesh);
  screwGeo.dispose();

  // --- 5. Articulated Pull-Lever (`lever_pivot`, Y-axis swing in front of uprights) ---
  const leverAngle = (0.5 - pressAmount) * 1.65; // +47 deg -> -47 deg strictly in front (+Z)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.leverY, 0], {
    role: 'lever_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-55, 55] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', { rot: [0, leverAngle, 0] });

  const hubGeo = makeLatheProfile([
    [0, -0.055 * S], [0.072 * S, -0.055 * S], [0.082 * S, -0.03 * S],
    [0.082 * S, 0.03 * S], [0.072 * S, 0.055 * S], [0, 0.055 * S]
  ], 14);
  const leverHub = markNamedPart(makeMesh('press_lever_hub', hubGeo, matIron));
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const barLen = 0.56 * S;
  const barGeo = makeTaperedTube(
    [[0, 0, 0.04 * S], [0, -0.01 * S, barLen * 0.58], [0, -0.035 * S, barLen]],
    [0.022 * S, 0.020 * S, 0.017 * S], 12, 10
  );
  const leverBar = markNamedPart(makeMesh('press_lever_bar', barGeo, matIron));
  leverOffset.add(leverBar);
  barGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.032 * S, 0.045 * S], [0.036 * S, 0.11 * S],
    [0.028 * S, 0.165 * S], [0.038 * S, 0.195 * S], [0.024 * S, 0.22 * S], [0, 0.225 * S]
  ], 14);
  gripGeo.rotateX(Math.PI * 0.5);
  const leverGrip = markNamedPart(makeMesh('press_lever_grip', gripGeo, matWoodTrim));
  leverGrip.position.set(0, -0.035 * S, barLen - 0.03 * S);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  const leverPommel = makeMesh('press_lever_pommel', pommelGeo, matBrass);
  leverPommel.position.set(0, -0.035 * S, barLen + 0.195 * S);
  leverOffset.add(leverPommel);
  pommelGeo.dispose();

  // --- 6. Hero Asymmetry: Left Upright Wrought-Iron Gothic Lantern Sconce (Night Emissive) ---
  const lanX = L.postX + L.postW * 0.5 + 0.145 * S;
  const lanY = L.crownBotY - 0.22 * S;
  const lanZ = 0.02 * S;

  makeStrutBetween('press_lantern_arm_top', [L.postX + L.postW * 0.35, lanY + 0.13 * S, lanZ], [lanX, lanY + 0.13 * S, lanZ], 0.011 * S, matIron, { embed: 0.015 * S, parent: animGroup });
  makeStrutBetween('press_lantern_arm_brace', [L.postX + L.postW * 0.35, lanY - 0.04 * S, lanZ], [lanX - 0.04 * S, lanY + 0.125 * S, lanZ], 0.009 * S, matIron, { embed: 0.015 * S, parent: animGroup });

  const lanCapGeo = makeLatheProfile([
    [0, 0], [L.rLantern * 1.18, 0], [L.rLantern * 0.72, 0.055 * S], [0.020 * S, 0.095 * S], [0, 0.105 * S]
  ], 6);
  const lanCap = markNamedPart(makeMesh('press_lantern_roof', lanCapGeo, matIron));
  lanCap.position.set(lanX, lanY + 0.035 * S, lanZ);
  animGroup.add(lanCap);
  lanCapGeo.dispose();

  const lanBaseGeo = makeLatheProfile([
    [0, -0.045 * S], [0.022 * S, -0.035 * S], [L.rLantern * 1.05, 0], [L.rLantern * 0.95, 0.022 * S], [0, 0.022 * S]
  ], 6);
  const lanBase = makeMesh('press_lantern_base', lanBaseGeo, matIron);
  lanBase.position.set(lanX, lanY - 0.115 * S, lanZ);
  animGroup.add(lanBase);
  lanBaseGeo.dispose();

  const lanGlassGeo = new THREE.CylinderGeometry(L.rLantern * 0.88, L.rLantern * 0.78, 0.135 * S, 6);
  const lanGlass = makeMesh('press_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanY - 0.03 * S, lanZ);
  animGroup.add(lanGlass);
  lanGlassGeo.dispose();

  const flameGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const flameMesh = markNamedPart(makeMesh('press_lantern_flame', flameGeo, matFlame, false));
  flameMesh.scale.set(0.85, 1.45, 0.85);
  flameMesh.position.set(lanX, lanY - 0.035 * S, lanZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  // --- 7. Optional Structure (`hasInkTray`): Side Ink-Tray, Inkwell, Brayer & Lower Parchment Reams ---
  if (hasInkTray) {
    const trayW = 0.24 * S;
    const trayD = 0.34 * S;
    const trayX = -(L.baseW * 0.5 + trayW * 0.45);
    const trayY = L.tableY + 0.005 * S;

    const trayGeo = makeRecessedPanel(trayW, 0.042 * S, trayD, 0.022 * S, 0.018 * S, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('press_side_ink_tray', trayGeo, matWoodTrim));
    trayMesh.position.set(trayX, trayY, 0.02 * S);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    makeStrutBetween('press_tray_brace_f', [-(L.baseW * 0.45), trayY - 0.16 * S, 0.11 * S], [trayX - 0.04 * S, trayY - 0.012 * S, 0.11 * S], 0.012 * S, matIron, { embed: 0.018 * S, parent: animGroup });
    makeStrutBetween('press_tray_brace_b', [-(L.baseW * 0.45), trayY - 0.16 * S, -0.07 * S], [trayX - 0.04 * S, trayY - 0.012 * S, -0.07 * S], 0.012 * S, matIron, { embed: 0.018 * S, parent: animGroup });

    // Brass-capped glass inkwell
    const inkGeo = makeLatheProfile([
      [0, 0], [L.rInkwell, 0], [L.rInkwell * 1.12, 0.035 * S], [L.rInkwell * 0.88, 0.068 * S],
      [L.rInkwell * 0.52, 0.082 * S], [L.rInkwell * 0.60, 0.098 * S], [0, 0.098 * S]
    ], 10);
    const inkwell = markNamedPart(makeMesh('press_inkwell', inkGeo, matIron));
    inkwell.position.set(trayX - 0.01 * S, trayY + 0.012 * S, -0.06 * S);
    animGroup.add(inkwell);
    inkGeo.dispose();

    const inkCapGeo = makeLatheProfile([[0, 0], [L.rInkwell * 0.64, 0], [L.rInkwell * 0.56, 0.022 * S], [0, 0.022 * S]], 10);
    const inkCap = makeMesh('press_inkwell_cap', inkCapGeo, matBrass);
    inkCap.position.set(trayX - 0.01 * S, trayY + 0.106 * S, -0.06 * S);
    animGroup.add(inkCap);
    inkCapGeo.dispose();

    // Leather-wrapped ink brayer roller resting on tray
    const brayerGeo = makeLatheProfile([
      [0, -0.055 * S], [L.rBrayer, -0.055 * S], [L.rBrayer, 0.055 * S], [0, 0.055 * S]
    ], 12);
    brayerGeo.rotateZ(Math.PI * 0.5);
    const brayer = markNamedPart(makeMesh('press_ink_brayer', brayerGeo, matLeather));
    brayer.position.set(trayX, trayY + 0.012 * S + L.rBrayer, 0.08 * S);
    brayer.rotation.y = 0.28;
    animGroup.add(brayer);
    brayerGeo.dispose();

    const brayerHandleGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.018 * S, 0.055 * S], [0.012 * S, 0.095 * S], [0, 0.098 * S]], 10);
    brayerHandleGeo.rotateX(Math.PI * 0.5);
    const brayerHandle = makeMesh('press_brayer_handle', brayerHandleGeo, matWood);
    brayerHandle.position.set(trayX + 0.01 * S, trayY + 0.012 * S + L.rBrayer, 0.10 * S);
    brayerHandle.rotation.y = 0.28;
    animGroup.add(brayerHandle);
    brayerHandleGeo.dispose();

    // Stacked parchment reams & leather-bound grimoire on lower storage shelf
    const reamGeo = makeRoundedBox(0.28 * S, 0.048 * S, 0.22 * S, 0.006 * S, 1, 2.5);
    for (let i = 0; i < 3; i++) {
      const ream = makeMesh(`press_shelf_ream_${i + 1}`, reamGeo, matPaper);
      ream.position.set(-L.baseW * 0.20, L.shelfY + 0.021 * S + 0.024 * S + i * 0.049 * S, 0.02 * S);
      ream.rotation.y = (rand() - 0.5) * 0.14;
      animGroup.add(ream);
    }
    reamGeo.dispose();

    const tomeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.19 * S, 0.008 * S, 1, 2.5));
    const tome = markNamedPart(makeMesh('press_shelf_grimoire', tomeGeo, matLeather));
    tome.position.set(L.baseW * 0.18, L.shelfY + 0.021 * S + 0.028 * S, -0.02 * S);
    tome.rotation.y = -0.18;
    animGroup.add(tome);
    tomeGeo.dispose();

    const tomeClaspGeo = makeRoundedBox(0.032 * S, 0.062 * S, 0.045 * S, 0.005 * S, 1, 2.6);
    const tomeClasp = makeMesh('press_grimoire_clasp', tomeClaspGeo, matBrass);
    tomeClasp.position.set(L.baseW * 0.18 + 0.115 * S, L.shelfY + 0.049 * S, -0.04 * S);
    tomeClasp.rotation.y = -0.18;
    animGroup.add(tomeClasp);
    tomeClaspGeo.dispose();
  }

  rivetGeo.dispose();

  // --- 8. Sockets & Analytical Colliders ---
  addSocket('interior_socket', bedOffset, [0, L.bedH + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tome', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY + 0.095 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.shelfY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tome', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_press_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(platenOffset, {
    name: 'col_press_platen',
    type: 'box',
    parentNode: platenOffset,
    layer: 'mechanism'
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