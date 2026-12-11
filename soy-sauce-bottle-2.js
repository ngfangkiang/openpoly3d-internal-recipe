// Asset: soy_sauce_bottle | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Iconic stylized tabletop soy sauce dispenser bottle with twin pouring spouts,
// opaque glossy shoyu liquid inside clear glass, washi label decal, and optional hinoki coaster tray.

export const meta = {
  id: 'soy_sauce_bottle',
  name: 'Soy Sauce Bottle',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'culinary_condiment', 'customizable_colorway'],
  sceneTags: ['food', 'soy_sauce', 'bottle', 'condiment', 'kitchen', 'ramen', 'sushi', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip/pickup anchor for tabletop placement or character interaction'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_red',
      options: ['classic_red', 'low_sodium_green', 'aged_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.25,
      max: 0.88,
      step: 0.05
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.32,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasCoasterTray: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Red Shoyu',
      values: { colorway: 'classic_red', accentColor: '', fillRatio: 0.72, bodyHeight: 0.32, hasCoasterTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Green Table Bottle',
      values: { colorway: 'low_sodium_green', accentColor: '', fillRatio: 0.35, bodyHeight: 0.26, hasCoasterTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Aged Tamari Set',
      values: { colorway: 'aged_black', accentColor: '', fillRatio: 0.88, bodyHeight: 0.40, hasCoasterTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Izakaya Lantern Table',
      values: { colorway: 'classic_red', accentColor: '#FF9E2C', fillRatio: 0.65, bodyHeight: 0.34, hasCoasterTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bare Dispenser',
      values: { colorway: 'low_sodium_green', accentColor: '#3B8C5A', fillRatio: 0.55, bodyHeight: 0.38, hasCoasterTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'steaming_ramen_bowl',
    'wooden_sushi_platter',
    'ceramic_sake_carafe',
    'bamboo_chopstick_bundle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeTaperedTube,
    makeRoundedBox, makeRecessedPanel, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferPropVfxRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_red', 'low_sodium_green', 'aged_black'], 'classic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fillRatio = clamp(options.fillRatio, 0.25, 0.88, 0.72);
  const bodyHeight = clamp(options.bodyHeight, 0.26, 0.42, 0.32);
  const hasCoasterTray = options.hasCoasterTray !== undefined ? Boolean(options.hasCoasterTray) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, fillRatio, bodyHeight, hasCoasterTray, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    classic_red: {
      cap: '#C93B4B',
      liquid: '#1F0B05',
      meniscus: '#5E240B',
      wood: '#C89B65',
      woodFoot: '#6E4726',
      ceramic: '#F4EFE4',
      brass: '#D4A24C',
      paper: '#FFF6E5',
      emblem: '#FF9E2C',
      labelTitle: 'SHOYU',
      labelSub: 'BREWED SOY'
    },
    low_sodium_green: {
      cap: '#3B8C5A',
      liquid: '#281108',
      meniscus: '#6E3212',
      wood: '#D6B07B',
      woodFoot: '#7A5430',
      ceramic: '#EBF2EC',
      brass: '#C9A85B',
      paper: '#F9F8EE',
      emblem: '#7CE8A0',
      labelTitle: 'LIGHT',
      labelSub: 'LESS SODIUM'
    },
    aged_black: {
      cap: '#2D323A',
      liquid: '#140603',
      meniscus: '#481908',
      wood: '#7A4F2B',
      woodFoot: '#3D2514',
      ceramic: '#3A414A',
      brass: '#E2B454',
      paper: '#F5E8CE',
      emblem: '#FF9E2C',
      labelTitle: 'TAMARI',
      labelSub: 'AGED RESERVE'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_red;
  const capHex = resolveHex(accentColor, pal.cap);
  const emblemHex = resolveHex(accentColor, pal.emblem);

  const rFoot = 0.082 * S;
  const rBelly = 0.095 * S;
  const rMid = 0.070 * S;
  const rShoulder = 0.046 * S;
  const rNeck = 0.036 * S;
  const bodyH = bodyHeight * S;
  const neckH = 0.056 * S;
  const capH = 0.072 * S;
  const footH = 0.012 * S;
  const coasterH = 0.024 * S;
  const trayBorder = 0.020 * S;
  const trayRecess = 0.008 * S;
  const rSaucer = 0.062 * S;
  const trayW = 0.404 * S;
  const trayD = 0.270 * S;
  const yBase = hasCoasterTray ? (footH + coasterH - trayRecess) : 0;
  const bottleX = hasCoasterTray ? -0.071 * S : 0;
  const saucerX = 0.104 * S;
  const saucerZ = -0.018 * S;
  const labelY0 = bodyH * 0.27;
  const labelY1 = bodyH * 0.68;
  const labelH = labelY1 - labelY0;

  const L = strictLayout({
    S, rFoot, rBelly, rMid, rShoulder, rNeck, bodyH, neckH, capH,
    footH, coasterH, trayBorder, trayRecess, rSaucer, trayW, trayD,
    yBase, bottleX, saucerX, saucerZ, labelY0, labelY1, labelH
  });

  const matGlass = makeMat('mat_soy_glass', 'glass_clear', {
    color: '#EEF7FB', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
  });
  const matLiquid = makeMat('mat_soy_liquid', 'primary_surface', {
    color: pal.liquid, roughness: 0.10, metalness: 0.06
  });
  const matMeniscus = makeMat('mat_soy_meniscus', 'primary_surface', {
    color: pal.meniscus, roughness: 0.12, metalness: 0.04
  });
  const matCap = makeMat('mat_soy_cap', 'primary_surface', {
    color: capHex, roughness: 0.30, metalness: 0.04
  });
  const matBrass = makeMat('mat_soy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_soy_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.82, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_soy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matWoodFoot = makeMat('mat_soy_wood_foot', 'wood_natural', {
    color: pal.woodFoot, roughness: 0.78, metalness: 0.02
  });
  const matCeramic = makeMat('mat_soy_ceramic', 'secondary_trim', {
    color: pal.ceramic, roughness: 0.24, metalness: 0.04
  });
  const matEmblem = makeMat('mat_soy_emblem', 'emissive_core', {
    color: emblemHex, roughness: 0.18, metalness: 0.35,
    emissive: emblemHex, emissiveIntensity: nightMode ? 1.25 : 0.10,
    dayEmissive: emblemHex, dayEmissiveIntensity: 0.10,
    nightEmissive: emblemHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_red;
    const cHex = rHex(applied.accentColor, p.cap);
    const eHex = rHex(applied.accentColor, p.emblem);
    if (matByName.mat_soy_cap) matByName.mat_soy_cap.color.set(cHex);
    if (matByName.mat_soy_liquid) matByName.mat_soy_liquid.color.set(p.liquid);
    if (matByName.mat_soy_meniscus) matByName.mat_soy_meniscus.color.set(p.meniscus);
    if (matByName.mat_soy_wood) matByName.mat_soy_wood.color.set(p.wood);
    if (matByName.mat_soy_wood_foot) matByName.mat_soy_wood_foot.color.set(p.woodFoot);
    if (matByName.mat_soy_ceramic) matByName.mat_soy_ceramic.color.set(p.ceramic);
    if (matByName.mat_soy_brass) matByName.mat_soy_brass.color.set(p.brass);
    if (matByName.mat_soy_paper) matByName.mat_soy_paper.color.set(p.paper);
    if (matByName.mat_soy_emblem) {
      matByName.mat_soy_emblem.color.set(eHex);
      setDayEmissive(matByName.mat_soy_emblem, eHex, 0.10);
      setNightEmissive(matByName.mat_soy_emblem, eHex, 1.25);
    }
  });

  const profileKnots = [
    [0.00, L.rFoot],
    [0.08 * L.bodyH, L.rFoot * 1.06],
    [0.24 * L.bodyH, L.rBelly],
    [0.58 * L.bodyH, L.rMid],
    [0.86 * L.bodyH, L.rShoulder],
    [0.98 * L.bodyH, L.rNeck],
    [L.bodyH + L.neckH, L.rNeck]
  ];

  const evalOuterR = (y) => {
    if (y <= profileKnots[0][0]) return profileKnots[0][1];
    for (let i = 1; i < profileKnots.length; i++) {
      const [y0, r0] = profileKnots[i - 1];
      const [y1, r1] = profileKnots[i];
      if (y <= y1) {
        const t = (y - y0) / Math.max(1e-6, y1 - y0);
        return r0 + (r1 - r0) * t;
      }
    }
    return L.rNeck;
  };

  if (hasCoasterTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.coasterH, L.trayD, L.trayBorder, L.trayRecess, 0.006 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('coaster_tray', trayGeo, matWood));
    trayMesh.position.set(0, L.footH + L.coasterH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.footH, 0.044 * S, 0.005 * S, 1, 2.4));
    for (const [fi, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
      const foot = makeMesh(`coaster_foot_${fi}`, footGeo, matWoodFoot);
      foot.position.set(sx * (L.trayW * 0.5 - 0.036 * S), L.footH * 0.5, sz * (L.trayD * 0.5 - 0.036 * S));
      animGroup.add(foot);
    }
    footGeo.dispose();

    const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.010 * S, 0.095 * S, 0.004 * S, 1, 2.4));
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const hMesh = makeMesh(`coaster_handle_${tag}`, handleGeo, matBrass);
      hMesh.position.set(sx * (L.trayW * 0.5 + 0.004 * S), L.footH + L.coasterH * 0.56, 0);
      animGroup.add(hMesh);
    }
    handleGeo.dispose();

    const saucerH = 0.026 * S;
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [L.rSaucer * 0.58, 0],
      [L.rSaucer * 0.66, saucerH * 0.25],
      [L.rSaucer, saucerH * 0.92],
      [L.rSaucer * 0.96, saucerH],
      [L.rSaucer * 0.84, saucerH],
      [L.rSaucer * 0.52, saucerH * 0.34],
      [0, saucerH * 0.32]
    ], 18);
    const saucerMesh = markNamedPart(makeMesh('soy_dipping_saucer', saucerGeo, matCeramic));
    saucerMesh.position.set(L.saucerX, L.yBase, L.saucerZ);
    animGroup.add(saucerMesh);
    saucerGeo.dispose();

    const puddleGeo = makeLatheProfile([
      [0, saucerH * 0.33],
      [L.rSaucer * 0.50, saucerH * 0.33],
      [L.rSaucer * 0.72, saucerH * 0.56],
      [0, saucerH * 0.58]
    ], 16);
    const puddleMesh = makeMesh('saucer_soy_puddle', puddleGeo, matLiquid, false);
    puddleMesh.position.set(L.saucerX, L.yBase, L.saucerZ);
    animGroup.add(puddleMesh);
    puddleGeo.dispose();

    const restGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.018 * S, 0.022 * S, 0.006 * S, 2, 2.3, 0.86));
    const restMesh = markNamedPart(makeMesh('chopstick_rest', restGeo, matCeramic));
    restMesh.position.set(L.saucerX, L.yBase + 0.009 * S, 0.076 * S);
    animGroup.add(restMesh);
    restGeo.dispose();
  }

  const bottleGroup = makeGroup('soy_bottle_assembly');
  bottleGroup.position.set(L.bottleX, L.yBase, 0);
  animGroup.add(bottleGroup);

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, 0.008 * S],
    [L.rFoot * 1.06, 0.08 * L.bodyH],
    [L.rBelly, 0.24 * L.bodyH],
    [L.rMid, 0.58 * L.bodyH],
    [L.rShoulder, 0.86 * L.bodyH],
    [L.rNeck, 0.98 * L.bodyH],
    [L.rNeck, L.bodyH + L.neckH * 0.82],
    [L.rNeck * 1.16, L.bodyH + L.neckH],
    [L.rNeck * 0.78, L.bodyH + L.neckH],
    [0, L.bodyH + L.neckH * 0.88]
  ], 20);
  const glassMesh = markNamedPart(makeMesh('soy_glass_body', glassGeo, matGlass, false));
  bottleGroup.add(glassMesh);
  glassGeo.dispose();

  const puntGeo = makeLatheProfile([
    [0, 0.003 * S],
    [L.rFoot * 0.84, 0.003 * S],
    [L.rFoot * 0.78, 0.014 * S],
    [0, 0.015 * S]
  ], 16);
  bottleGroup.add(makeMesh('soy_glass_base_punt', puntGeo, matGlass, false));
  puntGeo.dispose();

  const liqBotY = 0.016 * S;
  const liqMaxY = L.bodyH * 0.84;
  const liqTopY = liqBotY + (liqMaxY - liqBotY) * fillRatio;
  const liqPairs = [[0, liqBotY]];
  const liqSteps = 6;
  for (let i = 0; i <= liqSteps; i++) {
    const y = liqBotY + (liqTopY - liqBotY) * (i / liqSteps);
    liqPairs.push([evalOuterR(y) * 0.86, y]);
  }
  liqPairs.push([0, liqTopY]);
  const liqGeo = makeLatheProfile(liqPairs, 18);
  bottleGroup.add(markNamedPart(makeMesh('soy_inner_liquid', liqGeo, matLiquid, false)));
  liqGeo.dispose();

  const rMeniscus = evalOuterR(liqTopY) * 0.86;
  const meniscusGeo = makeLatheProfile([
    [0, liqTopY - 0.002 * S],
    [rMeniscus, liqTopY - 0.001 * S],
    [rMeniscus * 1.01, liqTopY + 0.005 * S],
    [rMeniscus * 0.86, liqTopY + 0.003 * S],
    [0, liqTopY + 0.002 * S]
  ], 18);
  bottleGroup.add(makeMesh('soy_meniscus_ring', meniscusGeo, matMeniscus, false));
  meniscusGeo.dispose();

  const labelBandGeo = makeLatheProfile([
    [evalOuterR(L.labelY0) + 0.002 * S, L.labelY0],
    [evalOuterR(L.labelY0) + 0.005 * S, L.labelY0],
    [evalOuterR(L.labelY0 + L.labelH * 0.5) + 0.005 * S, L.labelY0 + L.labelH * 0.5],
    [evalOuterR(L.labelY1) + 0.005 * S, L.labelY1],
    [evalOuterR(L.labelY1) + 0.002 * S, L.labelY1],
    [evalOuterR(L.labelY0) + 0.002 * S, L.labelY0]
  ], 20);
  const labelBandMesh = markNamedPart(makeMesh('soy_washi_label_band', labelBandGeo, matPaper));
  bottleGroup.add(labelBandMesh);
  labelBandGeo.dispose();

  const foilY0 = L.bodyH * 0.85;
  const foilY1 = L.bodyH * 0.99;
  const foilGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [evalOuterR(foilY0) + 0.001 * S, foilY0],
    [evalOuterR(foilY0) + 0.0045 * S, foilY0],
    [evalOuterR(foilY1) + 0.0045 * S, foilY1],
    [evalOuterR(foilY1) + 0.001 * S, foilY1],
    [evalOuterR(foilY0) + 0.001 * S, foilY0]
  ], 18));
  bottleGroup.add(markNamedPart(makeMesh('soy_neck_foil_wrap', foilGeo, matBrass)));
  foilGeo.dispose();

  const capBaseY = L.bodyH + L.neckH * 0.15;
  const capMidY = capBaseY + L.capH * 0.56;
  const capTopY = capBaseY + L.capH;
  const rCapBase = L.rNeck * 1.30;
  const rCapTop = L.rNeck * 1.12;

  const capCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, capBaseY],
    [rCapBase * 0.96, capBaseY],
    [rCapBase, capBaseY + 0.008 * S],
    [rCapBase * 0.98, capMidY],
    [0, capMidY]
  ], 18));
  bottleGroup.add(markNamedPart(makeMesh('soy_cap_collar', capCollarGeo, matCap)));
  capCollarGeo.dispose();

  const capDomeGeo = makeLatheProfile([
    [0, capMidY - 0.002 * S],
    [rCapBase * 0.97, capMidY],
    [rCapTop, capTopY - 0.010 * S],
    [rCapTop * 0.82, capTopY],
    [0, capTopY]
  ], 18);
  bottleGroup.add(markNamedPart(makeMesh('soy_cap_dome', capDomeGeo, matCap)));
  capDomeGeo.dispose();

  const gripGeo = makeRoundedBox(0.006 * S, L.capH * 0.42, 0.008 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const grip = makeMesh(`soy_cap_grip_${i + 1}`, gripGeo, matCap);
    grip.position.set(Math.cos(a) * (rCapBase + 0.001 * S), capBaseY + L.capH * 0.28, Math.sin(a) * (rCapBase + 0.001 * S));
    grip.rotation.y = -a;
    bottleGroup.add(grip);
  }
  gripGeo.dispose();

  const spoutY0 = capMidY + 0.006 * S;
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const spoutPts = [
      [sx * (rCapBase * 0.55), spoutY0, 0],
      [sx * (rCapBase * 1.18), spoutY0 + 0.006 * S, 0],
      [sx * (rCapBase * 1.54), spoutY0 + 0.017 * S, 0]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.013 * S, 0.010 * S, 0.0075 * S], 10, 10, { capEnds: true });
    bottleGroup.add(markNamedPart(makeMesh(`soy_spout_${tag}`, spoutGeo, matCap)));
    spoutGeo.dispose();

    const tipGeo = makeLatheProfile([
      [0, 0], [0.0068 * S, 0], [0.0068 * S, 0.005 * S], [0.0038 * S, 0.005 * S], [0, 0.002 * S]
    ], 10);
    const tipMesh = makeMesh(`soy_spout_tip_${tag}`, tipGeo, matBrass);
    tipMesh.position.set(sx * (rCapBase * 1.53), spoutY0 + 0.0165 * S, 0);
    tipMesh.rotation.z = sx * (-Math.PI * 0.42);
    bottleGroup.add(tipMesh);
    tipGeo.dispose();
  }

  const topRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rCapTop * 0.44, capTopY - 0.001 * S],
    [rCapTop * 0.70, capTopY - 0.001 * S],
    [rCapTop * 0.68, capTopY + 0.005 * S],
    [rCapTop * 0.46, capTopY + 0.005 * S],
    [rCapTop * 0.44, capTopY - 0.001 * S]
  ], 16));
  bottleGroup.add(makeMesh('soy_cap_top_ring', topRingGeo, matBrass));
  topRingGeo.dispose();

  const crestGeo = makeLatheProfile([
    [0, capTopY - 0.001 * S],
    [rCapTop * 0.44, capTopY - 0.001 * S],
    [rCapTop * 0.40, capTopY + 0.006 * S],
    [0, capTopY + 0.008 * S]
  ], 12);
  bottleGroup.add(markNamedPart(makeMesh('soy_cap_crest', crestGeo, matEmblem, false)));
  crestGeo.dispose();

  const cordY = L.bodyH * 0.94;
  const rCord = evalOuterR(cordY) + 0.0055 * S;
  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    cordPts.push([Math.cos(a) * rCord, cordY, Math.sin(a) * rCord]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0042 * S, 18, 6, { closed: true });
  bottleGroup.add(makeMesh('soy_neck_cord', cordGeo, matWoodFoot));
  cordGeo.dispose();

  const tagAz = 0.66;
  const tagYTop = L.bodyH * 0.87;
  const tagH = 0.056 * S;
  const tagYBot = tagYTop - tagH;
  const rTagMaxBody = Math.max(evalOuterR(tagYTop), evalOuterR(tagYBot));
  const rTag = rTagMaxBody + 0.013 * S;
  const tagX = Math.sin(tagAz) * rTag;
  const tagZ = Math.cos(tagAz) * rTag;

  makeStrutBetween(
    'soy_tag_cord',
    [Math.sin(tagAz) * rCord, cordY, Math.cos(tagAz) * rCord],
    [tagX, tagYTop - 0.004 * S, tagZ],
    0.0026 * S,
    matWoodFoot,
    { embed: 0.003 * S, radialSeg: 6, parent: bottleGroup }
  );

  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, tagH, 0.008 * S, 0.003 * S, 1, 2.3));
  const tagMesh = markNamedPart(makeMesh('soy_neck_tag', tagGeo, matWood));
  tagMesh.position.set(tagX, tagYTop - tagH * 0.5, tagZ);
  tagMesh.rotation.set(0.06, tagAz, -0.05);
  bottleGroup.add(tagMesh);
  tagGeo.dispose();

  animGroup.updateMatrixWorld(true);

  const matFrontLabel = makeCanvasDecal('mat_soy_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = capHex;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    ctx2d.fillStyle = capHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.28, 52, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.fillStyle = pal.paper;
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('醤', w * 0.5, h * 0.28, 84);

    ctx2d.fillStyle = '#2A1A10';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.62, w - 96);

    ctx2d.fillStyle = capHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText(pal.labelSub, w * 0.5, h * 0.78, w - 96);
  }, { width: 512, height: 512, roughness: 0.76, metalness: 0.02 });

  mountSurfaceDecal('soy_front_label_decal', labelBandMesh, matFrontLabel, [0.105 * S, L.labelH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bottleGroup
  });

  const matBackLabel = makeCanvasDecal('mat_soy_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.paper;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2A1A10';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NATURALLY BREWED', w * 0.5, 62, w - 56);
    ctx2d.fillStyle = '#6E4726';
    for (let i = 0; i < 4; i++) {
      ctx2d.fillRect(36, 94 + i * 32, w - 72, 10);
    }
    ctx2d.fillStyle = capHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('150 ML · EST. 1630', w * 0.5, h - 38, w - 56);
  }, { width: 256, height: 256, roughness: 0.78, metalness: 0.02 });

  mountSurfaceDecal('soy_back_label_decal', labelBandMesh, matBackLabel, [0.088 * S, L.labelH * 0.74], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: bottleGroup
  });

  addSocket('pickup_center', animGroup, [0, L.yBase + L.bodyH * 0.52, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_soy_bottle',
    type: hasCoasterTray ? 'box' : 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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