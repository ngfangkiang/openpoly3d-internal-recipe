// Asset: christmas_lantern | Pack: holiday | OpenPoly3D V1.0 Recipe
// Festive Victorian-cozy Christmas lantern with hinged front glass door, swinging brass bail,
// sculpted beeswax pillar candle, glowing amber flame core, and toggleable holly wreath & velvet bow.

export const meta = {
  id: 'christmas_lantern',
  name: 'Christmas Lantern',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'christmas', 'lantern', 'lamp', 'festive', 'winter', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the lantern chamber above the brass saucer for candles, glowing ornaments, or VFX',
    top_stack: 'Crown finial apex for hanging hooks, snow accents, or small festive toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'festive_crimson',
      options: ['festive_crimson', 'nordic_pine', 'antique_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lanternHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.84,
      step: 0.04
    },
    hasHollyWreath: {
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
      label: 'Festive Crimson Lantern',
      values: { colorway: 'festive_crimson', accentColor: '', lanternHeight: 0.62, hasHollyWreath: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Lantern',
      values: { colorway: 'antique_brass', accentColor: '', lanternHeight: 0.48, hasHollyWreath: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Nordic Pine Lantern',
      values: { colorway: 'nordic_pine', accentColor: '', lanternHeight: 0.84, hasHollyWreath: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Christmas Eve Hearth Glow',
      values: { colorway: 'festive_crimson', accentColor: '#FF9E2C', lanternHeight: 0.66, hasHollyWreath: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Frosted Frost-Light',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', lanternHeight: 0.72, hasHollyWreath: false, openAmount: 0.7, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'holiday_gift_box_stack',
    'festive_fireplace_stocking',
    'snowy_pine_wreath',
    'wooden_nutcracker_figurine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['festive_crimson', 'nordic_pine', 'antique_brass'], 'festive_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.48, 0.84, 0.62);
  const hasHollyWreath = options.hasHollyWreath !== undefined ? Boolean(options.hasHollyWreath) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasHollyWreath, openAmount, nightMode, scale: scaleVal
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
    festive_crimson: {
      body: '#B82937',
      brass: '#D4A24C',
      iron: '#3A414A',
      ribbon: '#D63848',
      holly: '#2E6F40',
      berry: '#E03140',
      wax: '#FFF6E5',
      wood: '#8C5B34',
      flame: '#FF9E2C',
      glass: '#D8EEF8'
    },
    nordic_pine: {
      body: '#2C5E43',
      brass: '#DFB15B',
      iron: '#323A42',
      ribbon: '#C93B4B',
      holly: '#3B8C5A',
      berry: '#E63946',
      wax: '#FBF3E4',
      wood: '#7A4E2D',
      flame: '#FFAE38',
      glass: '#CFEBF7'
    },
    antique_brass: {
      body: '#5E4B3C',
      brass: '#D8A648',
      iron: '#2F343D',
      ribbon: '#9E2A3B',
      holly: '#2B633B',
      berry: '#D62839',
      wax: '#FFF4DE',
      wood: '#6E4726',
      flame: '#FF9524',
      glass: '#E2F0F5'
    }
  };

  const pal = PALETTES[colorway] || PALETTES.festive_crimson;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const baseW = 0.285 * S;
  const footH = 0.028 * S;
  const plinthH = 0.072 * S;
  const cageW = 0.235 * S;
  const frameHalfW = cageW * 0.5;
  const postW = 0.026 * S;
  const cageBotY = footH + plinthH;
  const roofH = 0.115 * S;
  const chimneyH = 0.068 * S;
  const corniceH = 0.036 * S;
  const cageH = Math.max(0.20 * S, totalH - cageBotY - corniceH - roofH - chimneyH);
  const cageTopY = cageBotY + cageH;
  const corniceTopY = cageTopY + corniceH;
  const roofTopY = corniceTopY + roofH;
  const chimneyTopY = roofTopY + chimneyH;
  const finialTopY = chimneyTopY + 0.042 * S;
  const bailPivotY = chimneyTopY + 0.012 * S;
  const bailSpanX = 0.062 * S;
  const bailApexY = 0.145 * S;
  const doorW = cageW - postW * 1.1;
  const doorHalfW = doorW * 0.5;
  const rSaucer = 0.066 * S;
  const rCandle = 0.044 * S;
  const candleH = cageH * 0.48;
  const rFlame = 0.018 * S;
  const rBerry = 0.011 * S;
  const rBail = 0.0085 * S;

  const L = strictLayout({
    S, totalH, baseW, footH, plinthH, cageW, frameHalfW, postW,
    cageBotY, cageH, cageTopY, corniceH, corniceTopY, roofH, roofTopY,
    chimneyH, chimneyTopY, finialTopY, bailPivotY, bailSpanX, bailApexY,
    doorW, doorHalfW, rSaucer, rCandle, candleH, rFlame, rBerry, rBail
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matBody = makeMat('mat_lantern_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.18, hdrMetalness: 0.36,
    clearcoat: 0.22, clearcoatRoughness: 0.32, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_lantern_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide,
    renderOrder: 4
  });
  const matWax = makeMat('mat_candle_wax', 'stone_mineral', {
    color: pal.wax, roughness: 0.78, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 0.16 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: flameHex, nightEmissiveIntensity: 0.16,
    nightUseAccent: true
  });
  const matWood = makeMat('mat_handle_grip', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matHolly = makeMat('mat_holly_leaf', 'cloth_accent', {
    color: pal.holly, roughness: 0.46, metalness: 0.04
  });
  const matBerry = makeMat('mat_holly_berry', 'primary_surface', {
    color: pal.berry, roughness: 0.18, metalness: 0.06, clearcoat: 0.45
  });
  const matRibbon = makeMat('mat_ribbon_velvet', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matFlame = makeMat('mat_candle_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 2.15 : 0.42,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.42,
    nightEmissive: flameHex, nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });
  const matFlameCore = makeMat('mat_flame_core', 'emissive_core', {
    color: '#FFF9E0', roughness: 0.10, metalness: 0.02,
    emissive: '#FFF5CC', emissiveIntensity: nightMode ? 2.60 : 0.55,
    dayEmissive: '#FFF5CC', dayEmissiveIntensity: 0.55,
    nightEmissive: '#FFF5CC', nightEmissiveIntensity: 2.60
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.festive_crimson;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lantern_body) matByName.mat_lantern_body.color.set(p.body);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_handle_grip) matByName.mat_handle_grip.color.set(p.wood);
    if (matByName.mat_holly_leaf) matByName.mat_holly_leaf.color.set(p.holly);
    if (matByName.mat_holly_berry) matByName.mat_holly_berry.color.set(p.berry);
    if (matByName.mat_ribbon_velvet) matByName.mat_ribbon_velvet.color.set(p.ribbon);
    if (matByName.mat_candle_wax) {
      matByName.mat_candle_wax.color.set(p.wax);
      setDayEmissive(matByName.mat_candle_wax, '#000000', 0.0);
      setNightEmissive(matByName.mat_candle_wax, fHex, 0.16);
    }
    if (matByName.mat_candle_flame) {
      matByName.mat_candle_flame.color.set(fHex);
      setDayEmissive(matByName.mat_candle_flame, fHex, 0.42);
      setNightEmissive(matByName.mat_candle_flame, fHex, 2.15);
    }
    if (matByName.mat_flame_core) {
      setDayEmissive(matByName.mat_flame_core, '#FFF5CC', 0.55);
      setNightEmissive(matByName.mat_flame_core, '#FFF5CC', 2.60);
    }
  });

  // 1. Stepped Plinth & Four Bun Feet
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.baseW, L.plinthH, L.baseW, 0.032 * S, 0.022 * S, 0.010 * S, { upAxis: '+y' })
  );
  const plinthMesh = markNamedPart(makeMesh('lantern_plinth', plinthGeo, matBody));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthSkirtGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW + 0.022 * S, 0.024 * S, L.baseW + 0.022 * S, 0.008 * S, 2, smoothVal, 0.94)
  );
  const plinthSkirt = makeMesh('lantern_plinth_skirt', plinthSkirtGeo, matIron);
  plinthSkirt.position.set(0, L.footH + 0.012 * S, 0);
  animGroup.add(plinthSkirt);
  plinthSkirtGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.014 * S, 2, smoothVal, 1.12)
  );
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`lantern_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.034 * S), L.footH * 0.5, sz * (L.baseW * 0.5 - 0.034 * S));
      animGroup.add(foot);

      const stud = makeMesh(`plinth_stud_${tag}`, rivetGeo, matBrass);
      stud.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + L.plinthH * 0.62, sz * (L.baseW * 0.5 + 0.003 * S));
      animGroup.add(stud);
    }
  }
  footGeo.dispose();

  // Front festive nameplate decal + rear brass vent plate
  const matPlaqueDecal = makeCanvasDecal('mat_noel_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7D78A';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOEL', w * 0.5, h * 0.52, w - 40);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('lantern_front_plaque', plinthMesh, matPlaqueDecal, [0.135 * S, 0.044 * S], {
    face: '+z',
    offsetUV: [0, 0.006 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const rearPlate = makeMesh('lantern_rear_vent_plate', rearPlateGeo, matBrass);
  rearPlate.position.set(0, L.footH + L.plinthH * 0.58, -L.baseW * 0.5 - 0.002 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // 2. Four Corner Posts & Fixed Side/Back Panes
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.cageH + 0.016 * S, L.postW, 0.006 * S, 2, smoothVal));
  const postCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.012 * S, 0.020 * S, L.postW + 0.012 * S, 0.005 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const px = sx * (L.frameHalfW - L.postW * 0.35);
      const pz = sz * (L.frameHalfW - L.postW * 0.35);

      const post = makeMesh(`cage_post_${tag}`, postGeo, matBody);
      post.position.set(px, L.cageBotY + L.cageH * 0.5, pz);
      animGroup.add(post);

      const botCollar = makeMesh(`post_collar_bot_${tag}`, postCollarGeo, matBrass);
      botCollar.position.set(px, L.cageBotY + 0.012 * S, pz);
      animGroup.add(botCollar);

      const topCollar = makeMesh(`post_collar_top_${tag}`, postCollarGeo, matBrass);
      topCollar.position.set(px, L.cageTopY - 0.012 * S, pz);
      animGroup.add(topCollar);
    }
  }
  postGeo.dispose();
  postCollarGeo.dispose();

  const paneSpan = L.cageW - L.postW * 1.4;
  const paneH = L.cageH - 0.028 * S;
  const glassThick = 0.005 * S;
  const barThick = 0.010 * S;

  const sideGlassGeo = makeRoundedBox(glassThick, paneH, paneSpan, 0.001 * S, 1, 2.0);
  const backGlassGeo = makeRoundedBox(paneSpan, paneH, glassThick, 0.001 * S, 1, 2.0);
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.014 * S, paneSpan + 0.012 * S, 0.003 * S, 1, 2.4));
  const backRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(paneSpan + 0.012 * S, 0.014 * S, 0.014 * S, 0.003 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const xWall = sx * (L.frameHalfW - L.postW * 0.35);

    const glass = makeMesh(`glass_pane_${sideTag}`, sideGlassGeo, matGlass, false);
    glass.position.set(xWall, L.cageBotY + L.cageH * 0.5, 0);
    animGroup.add(glass);

    for (const [rIdx, ry] of [[1, L.cageBotY + 0.014 * S], [2, L.cageTopY - 0.014 * S]]) {
      const rail = makeMesh(`side_rail_${sideTag}_${rIdx}`, sideRailGeo, matIron);
      rail.position.set(xWall, ry, 0);
      animGroup.add(rail);
    }

    const pBotA = [xWall + sx * 0.007 * S, L.cageBotY + 0.020 * S, -paneSpan * 0.48];
    const pTopB = [xWall + sx * 0.007 * S, L.cageTopY - 0.020 * S, paneSpan * 0.48];
    const pBotB = [xWall + sx * 0.007 * S, L.cageBotY + 0.020 * S, paneSpan * 0.48];
    const pTopA = [xWall + sx * 0.007 * S, L.cageTopY - 0.020 * S, -paneSpan * 0.48];
    makeStrutBetween(`muntin_${sideTag}_1`, pBotA, pTopB, barThick * 0.46, matBrass, { parent: animGroup, embed: 0.006 * S });
    makeStrutBetween(`muntin_${sideTag}_2`, pBotB, pTopA, barThick * 0.46, matBrass, { parent: animGroup, embed: 0.006 * S });
  }

  const zBack = -(L.frameHalfW - L.postW * 0.35);
  const backGlass = makeMesh('glass_pane_back', backGlassGeo, matGlass, false);
  backGlass.position.set(0, L.cageBotY + L.cageH * 0.5, zBack);
  animGroup.add(backGlass);
  for (const [rIdx, ry] of [[1, L.cageBotY + 0.014 * S], [2, L.cageTopY - 0.014 * S]]) {
    const rail = makeMesh(`back_rail_${rIdx}`, backRailGeo, matIron);
    rail.position.set(0, ry, zBack);
    animGroup.add(rail);
  }
  makeStrutBetween('muntin_back_1',
    [-paneSpan * 0.48, L.cageBotY + 0.020 * S, zBack - 0.007 * S],
    [paneSpan * 0.48, L.cageTopY - 0.020 * S, zBack - 0.007 * S],
    barThick * 0.46, matBrass, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('muntin_back_2',
    [paneSpan * 0.48, L.cageBotY + 0.020 * S, zBack - 0.007 * S],
    [-paneSpan * 0.48, L.cageTopY - 0.020 * S, zBack - 0.007 * S],
    barThick * 0.46, matBrass, { parent: animGroup, embed: 0.006 * S });

  sideGlassGeo.dispose();
  backGlassGeo.dispose();
  sideRailGeo.dispose();
  backRailGeo.dispose();

  // 3. Hinged Front Glass Door (door_l_pivot on viewer-left -X post, opens outward around -Y)
  const doorHingeX = -(L.frameHalfW - L.postW * 0.35) + L.postW * 0.45;
  const doorHingeZ = L.frameHalfW - L.postW * 0.35 + L.postW * 0.45;

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.cageBotY, doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.026 * S, 8);
  for (const [kIdx, ky] of [[1, L.cageH * 0.22], [2, L.cageH * 0.78]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${kIdx}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(0, ky, 0);
    doorOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const dStileW = 0.015 * S;
  const dThick = 0.012 * S;
  const dSpan = (L.frameHalfW - L.postW * 0.35) * 2 - L.postW * 0.90;
  const dClearH = L.cageH - 0.016 * S;

  const dStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(dStileW, dClearH, dThick, 0.003 * S, 1, 2.4));
  const dRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(dSpan - dStileW * 0.5, dStileW, dThick, 0.003 * S, 1, 2.4));

  const doorStileL = makeMesh('door_stile_l', dStileGeo, matBody);
  doorStileL.position.set(dStileW * 0.5, L.cageH * 0.5, 0);
  doorOffset.add(doorStileL);

  const doorStileR = makeMesh('door_stile_r', dStileGeo, matBody);
  doorStileR.position.set(dSpan - dStileW * 0.5, L.cageH * 0.5, 0);
  doorOffset.add(doorStileR);

  const doorRailBot = makeMesh('door_rail_bot', dRailGeo, matBody);
  doorRailBot.position.set(dSpan * 0.5, 0.008 * S + dStileW * 0.5, 0);
  doorOffset.add(doorRailBot);

  const doorRailTop = makeMesh('door_rail_top', dRailGeo, matBody);
  doorRailTop.position.set(dSpan * 0.5, L.cageH - 0.008 * S - dStileW * 0.5, 0);
  doorOffset.add(doorRailTop);

  dStileGeo.dispose();
  dRailGeo.dispose();

  const frontGlassGeo = makeRoundedBox(dSpan - dStileW * 1.6, dClearH - dStileW * 1.6, glassThick, 0.001 * S, 1, 2.0);
  const frontGlass = makeMesh('door_glass_pane', frontGlassGeo, matGlass, false);
  frontGlass.position.set(dSpan * 0.5, L.cageH * 0.5, 0);
  doorOffset.add(frontGlass);
  frontGlassGeo.dispose();

  makeStrutBetween('door_muntin_1',
    [dStileW * 0.8, 0.016 * S, 0.006 * S],
    [dSpan - dStileW * 0.8, L.cageH - 0.016 * S, 0.006 * S],
    barThick * 0.44, matBrass, { parent: doorOffset, embed: 0.004 * S });
  makeStrutBetween('door_muntin_2',
    [dSpan - dStileW * 0.8, 0.016 * S, 0.006 * S],
    [dStileW * 0.8, L.cageH - 0.016 * S, 0.006 * S],
    barThick * 0.44, matBrass, { parent: doorOffset, embed: 0.004 * S });

  const latchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const latchPlate = markNamedPart(makeMesh('door_latch_plate', latchPlateGeo, matBrass));
  latchPlate.position.set(dSpan - dStileW * 0.45, L.cageH * 0.5, 0.008 * S);
  doorOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchKnob = makeMesh('door_latch_knob', new THREE.SphereGeometry(0.012 * S, 10, 8), matBrass);
  latchKnob.position.set(dSpan - dStileW * 0.45, L.cageH * 0.5, 0.020 * S);
  doorOffset.add(latchKnob);

  // 4. Interior Brass Saucer, Sculpted Beeswax Candle & Glowing Flame Core
  const saucerFloorY = L.cageBotY - 0.016 * S;
  const saucerGeo = makeLatheProfile([
    [0, 0],
    [L.rSaucer * 0.72, 0],
    [L.rSaucer, 0.010 * S],
    [L.rSaucer * 0.94, 0.018 * S],
    [L.rCandle * 1.06, 0.010 * S],
    [0, 0.010 * S]
  ], 18);
  const saucerMesh = markNamedPart(makeMesh('candle_saucer', saucerGeo, matBrass));
  saucerMesh.position.set(0, saucerFloorY, 0);
  animGroup.add(saucerMesh);
  saucerGeo.dispose();

  const candleBaseY = saucerFloorY + 0.009 * S;
  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle, 0],
    [L.rCandle * 1.02, L.candleH * 0.45],
    [L.rCandle * 0.98, L.candleH * 0.92],
    [L.rCandle * 0.86, L.candleH],
    [L.rCandle * 0.55, L.candleH - 0.008 * S],
    [0, L.candleH - 0.010 * S]
  ], 18);
  const candleMesh = markNamedPart(makeMesh('pillar_candle', candleGeo, matWax));
  candleMesh.position.set(0, candleBaseY, 0);
  animGroup.add(candleMesh);
  candleGeo.dispose();

  const dripGeo = makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.5, scaleX: 0.65, scaleY: 1.85, scaleZ: 0.65, seed: 11 });
  for (const [dIdx, ang, dropH] of [[1, 0.4, 0.018], [2, 2.3, 0.024], [3, 4.4, 0.014]]) {
    const drip = makeMesh(`candle_wax_drip_${dIdx}`, dripGeo, matWax);
    drip.position.set(
      Math.cos(ang) * (L.rCandle * 0.94),
      candleBaseY + L.candleH - dropH * S,
      Math.sin(ang) * (L.rCandle * 0.94)
    );
    animGroup.add(drip);
  }
  dripGeo.dispose();

  const wickY = candleBaseY + L.candleH - 0.010 * S;
  const wickH = 0.018 * S;
  const wickMesh = makeMesh('candle_wick', new THREE.CylinderGeometry(0.0022 * S, 0.0026 * S, wickH, 6), matIron);
  wickMesh.position.set(0, wickY + wickH * 0.5, 0);
  animGroup.add(wickMesh);

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, wickY + wickH * 0.78, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { bobAmpMeters: 0.004 * S, bobHz: 2.4 }
  }));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [L.rFlame * 0.68, L.rFlame * 0.45],
    [L.rFlame, L.rFlame * 1.10],
    [L.rFlame * 0.72, L.rFlame * 2.10],
    [L.rFlame * 0.25, L.rFlame * 3.00],
    [0, L.rFlame * 3.45]
  ], 14);
  const flameMesh = markNamedPart(makeMesh('candle_flame_outer', flameGeo, matFlame, false));
  corePivot.add(flameMesh);
  flameGeo.dispose();

  const innerFlameGeo = makeLatheProfile([
    [0, 0.002 * S],
    [L.rFlame * 0.42, L.rFlame * 0.75],
    [L.rFlame * 0.22, L.rFlame * 1.65],
    [0, L.rFlame * 2.15]
  ], 10);
  const innerFlame = makeMesh('candle_flame_core', innerFlameGeo, matFlameCore, false);
  corePivot.add(innerFlame);
  innerFlameGeo.dispose();

  // 5. Upper Cornice, Flared Pagoda Cupola Roof, Vented Chimney & Finial
  const corniceGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cageW + 0.056 * S, L.corniceH, L.cageW + 0.056 * S, 0.010 * S, 2, smoothVal, 1.06)
  );
  const corniceMesh = markNamedPart(makeMesh('lantern_cornice', corniceGeo, matBody));
  corniceMesh.position.set(0, L.cageTopY + L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const corniceBandGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.cageW + 0.064 * S, 0.012 * S, L.cageW + 0.064 * S, 0.004 * S, 1, 2.4)
  );
  const corniceBand = makeMesh('lantern_cornice_band', corniceBandGeo, matBrass);
  corniceBand.position.set(0, L.cageTopY + L.corniceH * 0.85, 0);
  animGroup.add(corniceBand);
  corniceBandGeo.dispose();

  const roofBaseR = (L.cageW + 0.044 * S) * 0.7071;
  const roofTopR = 0.078 * S;
  const roofGeo = makeLatheProfile([
    [0, 0],
    [roofBaseR, 0],
    [roofBaseR * 0.82, L.roofH * 0.34],
    [roofBaseR * 0.56, L.roofH * 0.72],
    [roofTopR, L.roofH],
    [0, L.roofH]
  ], 4);
  const roofMesh = markNamedPart(makeMesh('lantern_cupola_roof', roofGeo, matBody));
  roofMesh.rotation.y = Math.PI * 0.25;
  roofMesh.position.set(0, L.corniceTopY - 0.004 * S, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const ribA = [Math.cos(ang) * (roofBaseR * 0.98), L.corniceTopY + 0.002 * S, Math.sin(ang) * (roofBaseR * 0.98)];
    const ribB = [Math.cos(ang) * (roofTopR * 0.96), L.roofTopY - 0.002 * S, Math.sin(ang) * (roofTopR * 0.96)];
    makeStrutBetween(`roof_ridge_rib_${i + 1}`, ribA, ribB, 0.007 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
  }

  const chimneyGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, L.chimneyH * 0.22],
    [0.046 * S, L.chimneyH * 0.78],
    [0.062 * S, L.chimneyH * 0.90],
    [0.052 * S, L.chimneyH],
    [0, L.chimneyH]
  ], 16);
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney', chimneyGeo, matIron));
  chimneyMesh.position.set(0, L.roofTopY - 0.006 * S, 0);
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  for (let v = 0; v < 4; v++) {
    const ang = v * Math.PI * 0.5;
    const stud = makeMesh(`chimney_vent_stud_${v + 1}`, rivetGeo, matBrass);
    stud.position.set(Math.cos(ang) * 0.048 * S, L.roofTopY + L.chimneyH * 0.50, Math.sin(ang) * 0.048 * S);
    animGroup.add(stud);
  }
  rivetGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.036 * S, 0],
    [0.022 * S, 0.014 * S],
    [0.015 * S, 0.028 * S],
    [0.009 * S, 0.038 * S],
    [0, 0.044 * S]
  ], 14);
  const finialMesh = markNamedPart(makeMesh('lantern_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.chimneyTopY - 0.004 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const lugGeo = new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`bail_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
    lug.rotation.y = Math.PI * 0.5;
    lug.position.set(sx * L.bailSpanX, L.bailPivotY, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 6. Swinging Top Carrying Bail (handle_pivot)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.bailPivotY, 0], {
    role: 'handle_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0.16, 0, 0] });

  const bailPts = [
    [-L.bailSpanX, 0, 0],
    [-L.bailSpanX * 1.48, L.bailApexY * 0.45, 0],
    [-L.bailSpanX * 1.15, L.bailApexY * 0.90, 0],
    [0, L.bailApexY, 0],
    [L.bailSpanX * 1.15, L.bailApexY * 0.90, 0],
    [L.bailSpanX * 1.48, L.bailApexY * 0.45, 0],
    [L.bailSpanX, 0, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, L.rBail, 24, 8, { profile: 'round', capEnds: true });
  const bailMesh = markNamedPart(makeMesh('lantern_bail_wire', bailGeo, matBrass));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = makeTaperedTube(
    [[-0.036 * S, L.bailApexY * 0.985, 0], [0, L.bailApexY * 1.005, 0], [0.036 * S, L.bailApexY * 0.985, 0]],
    [0.014 * S, 0.017 * S, 0.014 * S], 10, 10, { profile: 'round', capEnds: true }
  );
  const gripMesh = markNamedPart(makeMesh('lantern_bail_grip', gripGeo, matWood));
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 7. Optional Festive Holly Wreath, Berries & Asymmetric Velvet Bow (hasHollyWreath)
  if (hasHollyWreath) {
    const leafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0],
      [0.016 * S, 0.014 * S],
      [0.010 * S, 0.026 * S],
      [0.018 * S, 0.040 * S],
      [0, 0.056 * S],
      [-0.018 * S, 0.040 * S],
      [-0.010 * S, 0.026 * S],
      [-0.016 * S, 0.014 * S]
    ], 0.006 * S, 0.002 * S, { axis: 'y', bevelSegments: 1 }));

    const wreathY = L.corniceTopY + 0.012 * S;
    const wreathR = L.frameHalfW + 0.018 * S;
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 + 0.18;
      const leaf = makeMesh(`holly_leaf_${i + 1}`, leafGeo, matHolly);
      leaf.position.set(Math.cos(ang) * wreathR, wreathY + (rand() - 0.5) * 0.006 * S, Math.sin(ang) * wreathR);
      leaf.rotation.set(0.32 + (rand() - 0.5) * 0.14, -ang + Math.PI * 0.5, (rand() - 0.5) * 0.18);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(L.rBerry, 8, 6);
    for (let b = 0; b < 4; b++) {
      const baseAng = b * Math.PI * 0.5 + Math.PI * 0.25;
      for (const [k, dAng, dy] of [[1, -0.09, 0.004], [2, 0.09, 0.002], [3, 0.0, 0.012]]) {
        const berry = makeMesh(`holly_berry_${b + 1}_${k}`, berryGeo, matBerry);
        berry.position.set(
          Math.cos(baseAng + dAng) * (wreathR + 0.008 * S),
          wreathY + dy * S,
          Math.sin(baseAng + dAng) * (wreathR + 0.008 * S)
        );
        animGroup.add(berry);
      }
    }
    berryGeo.dispose();

    // Hero Asymmetric Velvet Bow on front-right cornice corner (+X, +Z) — clear of door_l_pivot!
    const bowX = L.frameHalfW + 0.016 * S;
    const bowY = L.corniceTopY + 0.014 * S;
    const bowZ = L.frameHalfW + 0.016 * S;

    const bowKnotGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 2.0, scaleX: 1.1, scaleY: 0.9, scaleZ: 1.0, seed: 3 });
    const bowKnot = markNamedPart(makeMesh('festive_bow_knot', bowKnotGeo, matRibbon));
    bowKnot.position.set(bowX, bowY, bowZ);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.022 * S, 0.0085 * S, 8, 14);
    for (const [lIdx, sx] of [[1, -1], [2, 1]]) {
      const loop = makeMesh(`festive_bow_loop_${lIdx}`, loopGeo, matRibbon);
      loop.position.set(bowX + sx * 0.016 * S, bowY + 0.010 * S, bowZ - sx * 0.014 * S);
      loop.rotation.set(0.25, Math.PI * 0.25 + sx * 0.35, sx * 0.22);
      loop.scale.set(1.25, 0.85, 0.65);
      animGroup.add(loop);
    }
    loopGeo.dispose();

    const tail1Geo = makeTaperedTube([
      [bowX, bowY - 0.004 * S, bowZ],
      [bowX + 0.014 * S, bowY - 0.048 * S, bowZ + 0.016 * S],
      [bowX + 0.024 * S, bowY - 0.095 * S, bowZ + 0.010 * S]
    ], [0.012 * S, 0.016 * S, 0.018 * S], 10, 6, { profile: 'ribbon', aspect: 0.32, capEnds: true });
    animGroup.add(makeMesh('festive_bow_tail_1', tail1Geo, matRibbon));
    tail1Geo.dispose();

    const tail2Geo = makeTaperedTube([
      [bowX, bowY - 0.004 * S, bowZ],
      [bowX - 0.010 * S, bowY - 0.042 * S, bowZ + 0.020 * S],
      [bowX - 0.014 * S, bowY - 0.078 * S, bowZ + 0.018 * S]
    ], [0.011 * S, 0.015 * S, 0.017 * S], 10, 6, { profile: 'ribbon', aspect: 0.32, capEnds: true });
    animGroup.add(makeMesh('festive_bow_tail_2', tail2Geo, matRibbon));
    tail2Geo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, candleBaseY + L.candleH * 0.5, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.finialTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_christmas_lantern',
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