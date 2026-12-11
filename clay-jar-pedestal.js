// Asset: clay_jar_pedestal | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted stone dungeon pedestal with recessed runic panels, draped runner,
// and hand-thrown terracotta clay jar (amphora or temple urn) with offerings.

export const meta = {
  id: 'clay_jar_pedestal',
  name: 'Clay Jar Pedestal',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_prop', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'pedestal', 'clay', 'jar', 'pottery', 'amphora', 'ruins', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of clay jar lid or finial for stacking small relics or VFX',
    interior_socket: 'Inside clay jar cavity for hidden loot drops or glowing embers',
    slot_1: 'Front pedestal ledge for small offerings, keys, or potion vials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_sandstone',
      options: ['terracotta_sandstone', 'jade_temple', 'obsidian_crypt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    jarStyle: {
      type: 'select',
      group: 'structure',
      default: 'amphora',
      options: ['amphora', 'urn']
    },
    hasOfferings: {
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
      label: 'Terracotta Amphora Pedestal',
      values: {
        colorway: 'terracotta_sandstone',
        accentColor: '',
        pedestalHeight: 0.78,
        jarStyle: 'amphora',
        hasOfferings: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Low Crypt Urn Plinth',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '',
        pedestalHeight: 0.55,
        jarStyle: 'urn',
        hasOfferings: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Jade Temple Pedestal',
      values: {
        colorway: 'jade_temple',
        accentColor: '',
        pedestalHeight: 1.05,
        jarStyle: 'amphora',
        hasOfferings: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Ember Rune Crypt Pedestal',
      values: {
        colorway: 'obsidian_crypt',
        accentColor: '#FF9E2C',
        pedestalHeight: 0.85,
        jarStyle: 'amphora',
        hasOfferings: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Ceremonial Jade Urn Stand',
      values: {
        colorway: 'jade_temple',
        accentColor: '#00E5FF',
        pedestalHeight: 0.70,
        jarStyle: 'urn',
        hasOfferings: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'cracked_clay_amphora',
    'carved_stone_brazier',
    'temple_offering_bowl',
    'mossy_dungeon_pillar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeSmoothBlob,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['terracotta_sandstone', 'jade_temple', 'obsidian_crypt'], 'terracotta_sandstone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.55, 1.05, 0.78);
  const jarStyle = pick(options.jarStyle, ['amphora', 'urn'], 'amphora');
  const hasOfferings = options.hasOfferings !== undefined ? Boolean(options.hasOfferings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, jarStyle, hasOfferings, nightMode, scale: scaleVal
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
    terracotta_sandstone: {
      stone: '#8A847C',
      stoneTrim: '#6B655E',
      clay: '#B85D3B',
      glaze: '#D99B4E',
      bronze: '#C99848',
      cork: '#9B764F',
      cloth: '#A83A3E',
      parchment: '#E4D5B7',
      rune: '#FF9E2C'
    },
    jade_temple: {
      stone: '#7C8885',
      stoneTrim: '#576360',
      clay: '#3F8875',
      glaze: '#C9A858',
      bronze: '#D4A84E',
      cork: '#7E5E3E',
      cloth: '#2E5B7D',
      parchment: '#E6DEC8',
      rune: '#00E5FF'
    },
    obsidian_crypt: {
      stone: '#484D56',
      stoneTrim: '#343942',
      clay: '#7E4638',
      glaze: '#8B96A6',
      bronze: '#A68346',
      cork: '#6C523B',
      cloth: '#5B344D',
      parchment: '#CFC2A6',
      rune: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.terracotta_sandstone;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const pedH = pedestalHeight * S;
  const plinthBotH = 0.085 * S;
  const plinthTopH = 0.065 * S;
  const capNeckH = 0.055 * S;
  const capSlabH = 0.082 * S;
  const shaftH = Math.max(0.24 * S, pedH - plinthBotH - plinthTopH - capNeckH - capSlabH);
  const plinthBotW = 0.64 * S;
  const plinthTopW = 0.54 * S;
  const shaftW = 0.42 * S;
  const capNeckW = 0.48 * S;
  const capW = 0.60 * S;
  const pedestalTopY = plinthBotH + plinthTopH + shaftH + capNeckH + capSlabH - 0.024 * S;

  const isAmphora = jarStyle === 'amphora';
  const jarH = (isAmphora ? 0.48 : 0.38) * S;
  const rJarBelly = (isAmphora ? 0.185 : 0.215) * S;
  const rJarFoot = (isAmphora ? 0.105 : 0.130) * S;
  const rJarNeck = (isAmphora ? 0.072 : 0.112) * S;
  const rJarLip = (isAmphora ? 0.104 : 0.138) * S;
  const matThick = 0.014 * S;
  const jarBaseY = pedestalTopY + matThick + 0.012 * S;
  const jarTopY = jarBaseY + jarH + (isAmphora ? 0.055 : 0.105) * S;

  const L = strictLayout({
    S, pedH, plinthBotH, plinthTopH, shaftH, capNeckH, capSlabH,
    plinthBotW, plinthTopW, shaftW, capNeckW, capW, pedestalTopY,
    jarH, rJarBelly, rJarFoot, rJarNeck, rJarLip, matThick, jarBaseY, jarTopY
  });

  const smooth = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.4);

  const matStone = makeMat('mat_pedestal_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneTrim = makeMat('mat_pedestal_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matClay = makeMat('mat_jar_clay', 'primary_surface', {
    color: pal.clay, roughness: 0.56, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matGlaze = makeMat('mat_jar_glaze', 'secondary_trim', {
    color: pal.glaze, roughness: 0.30, metalness: 0.08
  });
  const matBronze = makeMat('mat_pedestal_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCork = makeMat('mat_jar_cork', 'wood_natural', {
    color: pal.cork, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cork'
  });
  const matCloth = makeMat('mat_pedestal_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matParchment = makeMat('mat_offering_parchment', 'cloth_accent', {
    color: pal.parchment, roughness: 0.80, metalness: 0.0, microTexture: true, microKind: 'cloth'
  });
  const matRune = makeMat('mat_pedestal_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.18,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.terracotta_sandstone;
    const rCol = rHex(applied.accentColor, p.rune);
    if (matByName.mat_pedestal_stone) matByName.mat_pedestal_stone.color.set(p.stone);
    if (matByName.mat_pedestal_trim) matByName.mat_pedestal_trim.color.set(p.stoneTrim);
    if (matByName.mat_jar_clay) matByName.mat_jar_clay.color.set(p.clay);
    if (matByName.mat_jar_glaze) matByName.mat_jar_glaze.color.set(p.glaze);
    if (matByName.mat_pedestal_bronze) matByName.mat_pedestal_bronze.color.set(p.bronze);
    if (matByName.mat_jar_cork) matByName.mat_jar_cork.color.set(p.cork);
    if (matByName.mat_pedestal_cloth) matByName.mat_pedestal_cloth.color.set(p.cloth);
    if (matByName.mat_offering_parchment) matByName.mat_offering_parchment.color.set(p.parchment);
    if (matByName.mat_pedestal_rune) {
      matByName.mat_pedestal_rune.color.set(rCol);
      setDayEmissive(matByName.mat_pedestal_rune, rCol, 0.16);
      setNightEmissive(matByName.mat_pedestal_rune, rCol, 1.35);
    }
  });

  // --- 1. Stepped Stone Pedestal Group ---
  const pedGroup = makeGroup('pedestal_group');
  animGroup.add(pedGroup);

  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthBotW, L.plinthBotH, L.plinthBotW, 0.016 * S,
    { segments: 2, smoothness: smooth, taper: 0.96 }
  ));
  const plinthBotMesh = markNamedPart(makeMesh('pedestal_plinth_base', plinthBotGeo, matStone));
  plinthBotMesh.position.set(0, L.plinthBotH * 0.5, 0);
  pedGroup.add(plinthBotMesh);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthTopW, L.plinthTopH, L.plinthTopW, 0.014 * S,
    { segments: 2, smoothness: smooth, taper: 0.94 }
  ));
  const plinthTopY = L.plinthBotH - 0.008 * S + L.plinthTopH * 0.5;
  const plinthTopMesh = markNamedPart(makeMesh('pedestal_plinth_step', plinthTopGeo, matStoneTrim));
  plinthTopMesh.position.set(0, plinthTopY, 0);
  pedGroup.add(plinthTopMesh);
  plinthTopGeo.dispose();

  const shaftBotY = L.plinthBotH + L.plinthTopH - 0.016 * S;
  const shaftMidY = shaftBotY + L.shaftH * 0.5;
  const shaftGeo = makeRoundedBox(
    L.shaftW, L.shaftH, L.shaftW, 0.018 * S,
    { segments: 2, smoothness: smooth, taper: 0.95 }
  );
  const shaftMesh = markNamedPart(makeMesh('pedestal_shaft', shaftGeo, matStone));
  shaftMesh.position.set(0, shaftMidY, 0);
  pedGroup.add(shaftMesh);
  shaftGeo.dispose();

  // 4-sided recessed architectural panels (proud of tapered shaft to guarantee zero Z-fighting)
  const panelW = L.shaftW * 0.68;
  const panelH = L.shaftH * 0.72;
  const panelD = 0.036 * S;
  const panelBorder = 0.034 * S;
  const panelRecess = 0.014 * S;
  const shaftHalfOuter = L.shaftW * 0.5 * 0.975;
  const panelCenterOffset = shaftHalfOuter + 0.005 * S;

  const panelZGeoF = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, panelBorder, panelRecess, 0.008 * S, { upAxis: '+z' }));
  const panelF = markNamedPart(makeMesh('pedestal_panel_front', panelZGeoF, matStoneTrim));
  panelF.position.set(0, shaftMidY, panelCenterOffset);
  pedGroup.add(panelF);
  panelZGeoF.dispose();

  const panelZGeoB = bakeConvexEdgeHighlight(makeRecessedPanel(panelW, panelH, panelD, panelBorder, panelRecess, 0.008 * S, { upAxis: '-z' }));
  const panelB = markNamedPart(makeMesh('pedestal_panel_back', panelZGeoB, matStoneTrim));
  panelB.position.set(0, shaftMidY, -panelCenterOffset);
  pedGroup.add(panelB);
  panelZGeoB.dispose();

  const panelXGeoL = bakeConvexEdgeHighlight(makeRecessedPanel(panelD, panelH, panelW, panelBorder, panelRecess, 0.008 * S, { upAxis: '+x' }));
  const panelL = makeMesh('pedestal_panel_left', panelXGeoL, matStoneTrim);
  panelL.position.set(panelCenterOffset, shaftMidY, 0);
  pedGroup.add(panelL);
  panelXGeoL.dispose();

  const panelXGeoR = bakeConvexEdgeHighlight(makeRecessedPanel(panelD, panelH, panelW, panelBorder, panelRecess, 0.008 * S, { upAxis: '-x' }));
  const panelR = makeMesh('pedestal_panel_right', panelXGeoR, matStoneTrim);
  panelR.position.set(-panelCenterOffset, shaftMidY, 0);
  pedGroup.add(panelR);
  panelXGeoR.dispose();

  // Glowing runic gems embedded in front & back panel recesses
  const runeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const rune = markNamedPart(makeMesh(`pedestal_rune_${tag}`, runeGeo, matRune, false));
    rune.scale.set(0.78, 1.35, 0.45);
    rune.position.set(0, shaftMidY, sz * (panelCenterOffset + 0.004 * S));
    pedGroup.add(rune);
  }
  runeGeo.dispose();

  // 4 chunky corner pilasters & bronze cap studs
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.shaftH * 0.96, 0.056 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const cornerOff = L.shaftW * 0.5 - 0.016 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pil = makeMesh(`pedestal_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pilasterGeo, matStoneTrim);
      pil.position.set(sx * cornerOff, shaftMidY, sz * cornerOff);
      pedGroup.add(pil);

      const studTop = makeMesh(`pedestal_stud_top_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
      studTop.position.set(sx * (cornerOff + 0.014 * S), shaftMidY + L.shaftH * 0.36, sz * (cornerOff + 0.014 * S));
      pedGroup.add(studTop);

      const studBot = makeMesh(`pedestal_stud_bot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBronze);
      studBot.position.set(sx * (cornerOff + 0.014 * S), shaftMidY - L.shaftH * 0.36, sz * (cornerOff + 0.014 * S));
      pedGroup.add(studBot);
    }
  }
  pilasterGeo.dispose();
  rivetGeo.dispose();

  // Capital neck & broad tabletop slab
  const capNeckY = shaftBotY + L.shaftH - 0.008 * S + L.capNeckH * 0.5;
  const capNeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.capNeckW, L.capNeckH, L.capNeckW, 0.012 * S,
    { segments: 2, smoothness: smooth, taper: 1.12 }
  ));
  const capNeckMesh = makeMesh('pedestal_capital_neck', capNeckGeo, matStoneTrim);
  capNeckMesh.position.set(0, capNeckY, 0);
  pedGroup.add(capNeckMesh);
  capNeckGeo.dispose();

  const capSlabY = L.pedestalTopY - L.capSlabH * 0.5;
  const capSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.capW, L.capSlabH, L.capW, 0.015 * S,
    { segments: 2, smoothness: smooth, taper: 1.04 }
  ));
  const capSlabMesh = markNamedPart(makeMesh('pedestal_capital_slab', capSlabGeo, matStone));
  capSlabMesh.position.set(0, capSlabY, 0);
  pedGroup.add(capSlabMesh);
  capSlabGeo.dispose();

  // Front frieze plaque decal on capital slab
  const matFriezeDecal = makeCanvasDecal('mat_pedestal_frieze_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2D22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A84E';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#C99848';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const cx = 34 + i * 47;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, h * 0.25);
      ctx2d.lineTo(cx + 14, h * 0.5);
      ctx2d.lineTo(cx, h * 0.75);
      ctx2d.lineTo(cx - 14, h * 0.5);
      ctx2d.closePath();
      ctx2d.stroke();
    }
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.20 });
  mountSurfaceDecal('pedestal_front_frieze', capSlabMesh, matFriezeDecal, [L.capW * 0.58, L.capSlabH * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: pedGroup
  });

  // --- 2. Draped Cloth Runner & Bronze Jar Cradle ---
  const clothMatGeo = makeRoundedBox(
    L.capW * 0.76, L.matThick, L.capW * 0.84, 0.005 * S,
    { segments: 1, smoothness: 2.3 }
  );
  const clothMatMesh = markNamedPart(makeMesh('pedestal_cloth_mat', clothMatGeo, matCloth));
  clothMatMesh.position.set(0, L.pedestalTopY + L.matThick * 0.5 - 0.002 * S, 0.02 * S);
  pedGroup.add(clothMatMesh);
  clothMatGeo.dispose();

  const drapeH = 0.095 * S;
  const drapeGeo = makeRoundedBox(L.capW * 0.44, drapeH, 0.014 * S, 0.005 * S, { segments: 1, smoothness: 2.3, taper: 1.08 });
  const drapeMesh = makeMesh('pedestal_cloth_drape', drapeGeo, matCloth);
  drapeMesh.position.set(0, L.pedestalTopY - drapeH * 0.45, L.capW * 0.5 + 0.014 * S);
  pedGroup.add(drapeMesh);
  drapeGeo.dispose();

  const drapeTrimGeo = makeRoundedBox(L.capW * 0.45, 0.014 * S, 0.016 * S, 0.004 * S, { segments: 1, smoothness: 2.4 });
  const drapeTrim = makeMesh('pedestal_cloth_trim', drapeTrimGeo, matGlaze);
  drapeTrim.position.set(0, L.pedestalTopY - drapeH * 0.86, L.capW * 0.5 + 0.016 * S);
  pedGroup.add(drapeTrim);
  drapeTrimGeo.dispose();

  const cradleSeg = lodSeg(20, 12);
  const cradlePts = [
    [0, 0],
    [L.rJarFoot * 1.24, 0],
    [L.rJarFoot * 1.28, 0.012 * S],
    [L.rJarFoot * 1.18, 0.032 * S],
    [L.rJarFoot * 0.98, 0.030 * S],
    [L.rJarFoot * 0.92, 0.014 * S],
    [0, 0.014 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile(cradlePts, cradleSeg));
  const cradleMesh = markNamedPart(makeMesh('jar_cradle_ring', cradleGeo, matBronze));
  cradleMesh.position.set(0, L.pedestalTopY + L.matThick - 0.004 * S, 0);
  pedGroup.add(cradleMesh);
  cradleGeo.dispose();

  // --- 3. Hero Hand-Thrown Clay Jar Group ---
  const jarGroup = makeGroup('clay_jar_group');
  jarGroup.position.set(0, L.jarBaseY, 0);
  animGroup.add(jarGroup);

  const jarSeg = lodSeg(26, 14);
  const jarProfile = isAmphora
    ? [
        [0, 0],
        [L.rJarFoot, 0],
        [L.rJarFoot * 1.04, L.jarH * 0.07],
        [L.rJarFoot * 0.94, L.jarH * 0.14],
        [L.rJarBelly * 0.84, L.jarH * 0.30],
        [L.rJarBelly, L.jarH * 0.50],
        [L.rJarBelly * 0.95, L.jarH * 0.65],
        [L.rJarBelly * 0.66, L.jarH * 0.78],
        [L.rJarNeck, L.jarH * 0.87],
        [L.rJarNeck * 1.06, L.jarH * 0.93],
        [L.rJarLip, L.jarH * 0.97],
        [L.rJarLip * 0.96, L.jarH],
        [L.rJarNeck * 0.78, L.jarH * 0.99],
        [L.rJarNeck * 0.72, L.jarH * 0.88],
        [0, L.jarH * 0.86]
      ]
    : [
        [0, 0],
        [L.rJarFoot, 0],
        [L.rJarFoot * 1.05, L.jarH * 0.08],
        [L.rJarBelly * 0.88, L.jarH * 0.28],
        [L.rJarBelly, L.jarH * 0.52],
        [L.rJarBelly * 0.94, L.jarH * 0.72],
        [L.rJarNeck * 1.08, L.jarH * 0.86],
        [L.rJarLip, L.jarH * 0.94],
        [L.rJarLip * 0.95, L.jarH],
        [L.rJarNeck * 0.82, L.jarH * 0.98],
        [L.rJarNeck * 0.78, L.jarH * 0.88],
        [0, L.jarH * 0.86]
      ];
  const jarGeo = makeLatheProfile(jarProfile, jarSeg);
  const jarMesh = markNamedPart(makeMesh('clay_jar_body', jarGeo, matClay));
  jarGroup.add(jarMesh);
  jarGeo.dispose();

  // Conformal glazed ceramic belly band & bronze accent collars
  const bandPts = [
    [0, L.jarH * 0.41],
    [L.rJarBelly * 0.985, L.jarH * 0.41],
    [L.rJarBelly + 0.007 * S, L.jarH * 0.46],
    [L.rJarBelly + 0.007 * S, L.jarH * 0.56],
    [L.rJarBelly * 0.975, L.jarH * 0.61],
    [0, L.jarH * 0.61]
  ];
  const bandGeo = makeLatheProfile(bandPts, jarSeg);
  const bandMesh = markNamedPart(makeMesh('clay_jar_glaze_band', bandGeo, matGlaze));
  jarGroup.add(bandMesh);
  bandGeo.dispose();

  const ringGeoTop = new THREE.TorusGeometry(L.rJarNeck * 1.04, 0.009 * S, 8, jarSeg);
  const neckRing = makeMesh('clay_jar_neck_ring', ringGeoTop, matBronze);
  neckRing.rotation.x = Math.PI * 0.5;
  neckRing.position.set(0, L.jarH * 0.85, 0);
  jarGroup.add(neckRing);
  ringGeoTop.dispose();

  // Circular emblem decal on front of jar belly
  const matJarEmblem = makeCanvasDecal('mat_jar_emblem_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'desert_sunburst', {
      bgColor: '#3B2316',
      primaryColor: '#E6B84C',
      accentColor: '#FFF3D6',
      transparentBg: false
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.14 });
  mountSurfaceDecal('clay_jar_front_emblem', bandMesh, matJarEmblem, [0.115 * S, 0.115 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: jarGroup
  });

  if (isAmphora) {
    // Twin curved amphora ear handles embedded into neck & shoulder
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const hPts = [
        [sx * (L.rJarNeck * 0.88), L.jarH * 0.90, 0],
        [sx * (L.rJarNeck * 1.65), L.jarH * 0.91, 0],
        [sx * (L.rJarBelly * 1.12), L.jarH * 0.78, 0],
        [sx * (L.rJarBelly * 0.98), L.jarH * 0.64, 0],
        [sx * (L.rJarBelly * 0.78), L.jarH * 0.61, 0]
      ];
      const handleGeo = makeTaperedTube(hPts, [0.017 * S, 0.019 * S, 0.020 * S, 0.018 * S, 0.016 * S], {
        tubularSeg: 14, radialSeg: 8, profile: 'strap', aspect: 0.62, normalHint: [0, 0, 1]
      });
      const handleMesh = markNamedPart(makeMesh(`clay_jar_handle_${sideTag}`, handleGeo, matClay));
      jarGroup.add(handleMesh);
      handleGeo.dispose();
    }

    // Tapered cork stopper + wax-sealed knob
    const stopperPts = [
      [0, L.jarH * 0.87],
      [L.rJarNeck * 0.70, L.jarH * 0.87],
      [L.rJarNeck * 0.84, L.jarH * 1.01],
      [L.rJarNeck * 0.94, L.jarH * 1.05],
      [L.rJarNeck * 0.82, L.jarH * 1.08],
      [0, L.jarH * 1.09]
    ];
    const stopperGeo = makeLatheProfile(stopperPts, lodSeg(16, 10));
    const stopperMesh = markNamedPart(makeMesh('clay_jar_stopper', stopperGeo, matCork));
    jarGroup.add(stopperMesh);
    stopperGeo.dispose();

    const knobGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    const knobMesh = makeMesh('clay_jar_stopper_knob', knobGeo, matBronze);
    knobMesh.position.set(0, L.jarH * 1.11, 0);
    jarGroup.add(knobMesh);
    knobGeo.dispose();
  } else {
    // Ceremonial urn domed lid + lotus finial + 4 bronze shoulder medallions
    const urnLidPts = [
      [0, L.jarH * 0.90],
      [L.rJarNeck * 0.80, L.jarH * 0.90],
      [L.rJarLip * 1.04, L.jarH * 0.99],
      [L.rJarLip * 0.98, L.jarH * 1.07],
      [L.rJarLip * 0.62, L.jarH * 1.16],
      [L.rJarLip * 0.24, L.jarH * 1.21],
      [0, L.jarH * 1.22]
    ];
    const urnLidGeo = makeLatheProfile(urnLidPts, jarSeg);
    const urnLidMesh = markNamedPart(makeMesh('clay_urn_lid', urnLidGeo, matClay));
    jarGroup.add(urnLidMesh);
    urnLidGeo.dispose();

    const finialPts = [
      [0, L.jarH * 1.19],
      [0.026 * S, L.jarH * 1.20],
      [0.036 * S, L.jarH * 1.26],
      [0.018 * S, L.jarH * 1.32],
      [0, L.jarH * 1.36]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialPts, lodSeg(14, 8)));
    const finialMesh = markNamedPart(makeMesh('clay_urn_finial', finialGeo, matBronze));
    jarGroup.add(finialMesh);
    finialGeo.dispose();

    const medGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.010 * S, { segments: 1, smoothness: 2.5 }));
    for (let mi = 0; mi < 4; mi++) {
      const ang = mi * Math.PI * 0.5 + Math.PI * 0.25;
      const rMed = L.rJarBelly * 0.93;
      const med = makeMesh(`clay_urn_medallion_${mi + 1}`, medGeo, matBronze);
      med.position.set(Math.sin(ang) * rMed, L.jarH * 0.72, Math.cos(ang) * rMed);
      med.rotation.y = ang;
      jarGroup.add(med);
    }
    medGeo.dispose();
  }

  // --- 4. Optional Asymmetric Offerings & Grounded Stone Pebbles ---
  if (hasOfferings) {
    const rCup = 0.044 * S;
    const cupH = 0.058 * S;
    const cupPts = [
      [0, 0],
      [rCup * 0.68, 0],
      [rCup, cupH * 0.55],
      [rCup * 0.94, cupH],
      [rCup * 0.74, cupH * 0.96],
      [rCup * 0.62, cupH * 0.35],
      [0, cupH * 0.32]
    ];
    const cupGeo = makeLatheProfile(cupPts, lodSeg(14, 10));
    const cupMesh = markNamedPart(makeMesh('offering_clay_cup', cupGeo, matClay));
    cupMesh.position.set(-L.capW * 0.34, L.pedestalTopY - 0.002 * S, L.capW * 0.31);
    pedGroup.add(cupMesh);
    cupGeo.dispose();

    const rScroll = 0.020 * S;
    const scrollLen = 0.145 * S;
    const scrollPts = [
      [0, -scrollLen * 0.5],
      [rScroll, -scrollLen * 0.5],
      [rScroll * 0.96, 0],
      [rScroll, scrollLen * 0.5],
      [0, scrollLen * 0.5]
    ];
    const scrollGeo = makeLatheProfile(scrollPts, lodSeg(12, 8));
    const scrollMesh = markNamedPart(makeMesh('offering_parchment_scroll', scrollGeo, matParchment));
    scrollMesh.rotation.set(0, 0.42 + (rand() - 0.5) * 0.16, Math.PI * 0.5);
    scrollMesh.position.set(L.capW * 0.30, L.pedestalTopY + rScroll - 0.002 * S, L.capW * 0.32);
    pedGroup.add(scrollMesh);
    scrollGeo.dispose();

    const tieGeo = new THREE.TorusGeometry(rScroll * 1.05, 0.0045 * S, 6, 12);
    const tieMesh = makeMesh('offering_scroll_ribbon', tieGeo, matCloth);
    tieMesh.position.copy(scrollMesh.position);
    tieMesh.rotation.set(0, scrollMesh.rotation.y + Math.PI * 0.5, 0);
    pedGroup.add(tieMesh);
    tieGeo.dispose();

    // Grounded decorative stone pebbles near pedestal base corners
    const pebbleGeo1 = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.95, seed: 11 });
    const pebble1 = makeMesh('pedestal_base_pebble_1', pebbleGeo1, matStoneTrim);
    pebble1.position.set(-L.plinthBotW * 0.52, 0.018 * S, L.plinthBotW * 0.44);
    pedGroup.add(pebble1);
    pebbleGeo1.dispose();

    const pebbleGeo2 = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, scaleX: 1.0, scaleY: 0.58, scaleZ: 1.15, seed: 23 });
    const pebble2 = makeMesh('pedestal_base_pebble_2', pebbleGeo2, matStone);
    pebble2.position.set(L.plinthBotW * 0.49, 0.014 * S, -L.plinthBotW * 0.46);
    pedGroup.add(pebble2);
    pebbleGeo2.dispose();
  }

  // --- 5. Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [0, L.jarTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.jarBaseY + L.jarH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.pedestalTopY + L.matThick, L.capW * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(pedGroup, {
    name: 'col_pedestal_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(jarGroup, {
    name: 'col_clay_jar',
    type: 'capsule',
    axis: 'y',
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