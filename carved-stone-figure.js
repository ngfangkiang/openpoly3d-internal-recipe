// Asset: carved_stone_figure | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized carved stone guardian idol on a stepped rune plinth with optional ceremonial headdress, moss & relic orb
export const meta = {
  id: 'carved_stone_figure',
  name: 'Carved Stone Figure',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'arcane_shrine', 'customizable_colorway'],
  sceneTags: ['dungeon', 'stone', 'statue', 'idol', 'carved', 'figure', 'ruins', 'shrine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Carved offering bowl cradled in the figure hands for relics, candles, or pickups',
    top_stack: 'Crown apex for stacking small props, lanterns, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_basalt',
      options: ['mossy_basalt', 'gilded_sandstone', 'jade_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    figureHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.45,
      step: 0.05
    },
    hasHeaddressAndMoss: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Guardian Idol',
      values: { colorway: 'mossy_basalt', accentColor: '', figureHeight: 1.15, hasHeaddressAndMoss: true, hasRelicOrb: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Shrine Figurine',
      values: { colorway: 'gilded_sandstone', accentColor: '', figureHeight: 0.85, hasHeaddressAndMoss: false, hasRelicOrb: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Temple Monolith',
      values: { colorway: 'gilded_sandstone', accentColor: '', figureHeight: 1.45, hasHeaddressAndMoss: true, hasRelicOrb: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Obsidian Idol',
      values: { colorway: 'jade_obsidian', accentColor: '#00E5FF', figureHeight: 1.20, hasHeaddressAndMoss: true, hasRelicOrb: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Crowned Offering Totem',
      values: { colorway: 'jade_obsidian', accentColor: '#FF9E2C', figureHeight: 1.05, hasHeaddressAndMoss: true, hasRelicOrb: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'carved_stone_altar',
    'ancient_rune_brazier',
    'mossy_dungeon_pillar',
    'stone_offering_bowl'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_basalt', 'gilded_sandstone', 'jade_obsidian'], 'mossy_basalt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const figureHeight = clamp(options.figureHeight, 0.85, 1.45, 1.15);
  const hasHeaddressAndMoss = options.hasHeaddressAndMoss !== undefined ? Boolean(options.hasHeaddressAndMoss) : true;
  const hasRelicOrb = options.hasRelicOrb !== undefined ? Boolean(options.hasRelicOrb) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, figureHeight, hasHeaddressAndMoss, hasRelicOrb, nightMode, scale: scaleVal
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
    mossy_basalt:     { stone: '#78808C', stoneDark: '#505763', trim: '#CFA04A', moss: '#4D8C46', gem: '#00E5FF', runeBg: '#3A404B' },
    gilded_sandstone: { stone: '#C9AE82', stoneDark: '#947B56', trim: '#E0B046', moss: '#6B8E4E', gem: '#FF9E2C', runeBg: '#6F5A3D' },
    jade_obsidian:    { stone: '#3E4552', stoneDark: '#282D36', trim: '#52B788', moss: '#3A7D5C', gem: '#FF3B6B', runeBg: '#1E232B' }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_basalt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const totalH = figureHeight * S;
  const plinthBaseH = totalH * 0.115;
  const plinthMidH = totalH * 0.068;
  const plinthCapH = totalH * 0.028;
  const plinthW = 0.56 * S;
  const plinthD = 0.50 * S;
  const plinthTopY = plinthBaseH + plinthMidH + plinthCapH;

  const robeH = totalH * 0.235;
  const robeW = 0.36 * S;
  const robeD = 0.30 * S;
  const torsoH = totalH * 0.255;
  const torsoW = 0.42 * S;
  const torsoD = 0.28 * S;
  const torsoBaseY = plinthTopY + robeH - 0.022 * S;
  const torsoTopY = torsoBaseY + torsoH;

  const neckH = totalH * 0.048;
  const headH = totalH * 0.265;
  const headW = 0.30 * S;
  const headD = 0.26 * S;
  const headCenterY = torsoTopY + neckH * 0.65 + headH * 0.5;
  const headTopY = headCenterY + headH * 0.5;

  const cupY = torsoBaseY + torsoH * 0.30;
  const cupZ = torsoD * 0.5 + 0.088 * S;
  const rCup = 0.072 * S;
  const cupTopY = cupY + 0.048 * S;
  const rOrb = 0.056 * S;
  const orbY = cupTopY + rOrb + 0.022 * S;

  const smoothVal = clamp(roleProfile.smoothness || 2.4, 2.2, 2.65, 2.4);

  const L = strictLayout({
    S, totalH, plinthBaseH, plinthMidH, plinthCapH, plinthW, plinthD, plinthTopY,
    robeH, robeW, robeD, torsoH, torsoW, torsoD, torsoBaseY, torsoTopY,
    neckH, headH, headW, headD, headCenterY, headTopY,
    cupY, cupZ, rCup, cupTopY, rOrb, orbY, smoothVal
  });

  const matStone = makeMat('mat_figure_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_figure_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.90, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_figure_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matMoss = makeMat('mat_figure_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.84, metalness: 0.0,
    microTexture: true, microKind: 'cloth'
  });
  const matGem = makeMat('mat_figure_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.20,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_basalt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_figure_stone) matByName.mat_figure_stone.color.set(p.stone);
    if (matByName.mat_figure_stone_dark) matByName.mat_figure_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_figure_trim) matByName.mat_figure_trim.color.set(p.trim);
    if (matByName.mat_figure_moss) matByName.mat_figure_moss.color.set(p.moss);
    if (matByName.mat_figure_gem) {
      matByName.mat_figure_gem.color.set(gHex);
      setDayEmissive(matByName.mat_figure_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_figure_gem, gHex, 1.45);
    }
  });

  // --- 1. Stepped Ritual Plinth ---
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthBaseH, L.plinthD, 0.020 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const plinthBase = markNamedPart(makeMesh('plinth_base', plinthBaseGeo, matStoneDark));
  plinthBase.position.set(0, L.plinthBaseH * 0.5, 0);
  animGroup.add(plinthBase);
  plinthBaseGeo.dispose();

  const plinthMidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.85, L.plinthMidH + 0.012 * S, L.plinthD * 0.85, 0.016 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.95
  }));
  const plinthMid = markNamedPart(makeMesh('plinth_mid', plinthMidGeo, matStone));
  plinthMid.position.set(0, L.plinthBaseH + L.plinthMidH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMid);
  plinthMidGeo.dispose();

  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.78, L.plinthCapH + 0.008 * S, L.plinthD * 0.78, 0.009 * S, {
    segments: 2, smoothness: 2.6, taper: 1.0
  }));
  const plinthCap = markNamedPart(makeMesh('plinth_trim_cap', plinthCapGeo, matTrim));
  plinthCap.position.set(0, L.plinthBaseH + L.plinthMidH + L.plinthCapH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthCap);
  plinthCapGeo.dispose();

  const cornerBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthBaseH * 0.78, 0.068 * S, 0.010 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cb = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerBlockGeo, matStone);
      cb.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), L.plinthBaseH * 0.39, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(cb);
    }
  }
  cornerBlockGeo.dispose();

  // Plinth front & back carved rune decals
  const matRuneDecal = makeCanvasDecal('mat_plinth_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.runeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = gemHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 22);
    ctx2d.lineTo(w * 0.5 + 30, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 22);
    ctx2d.lineTo(w * 0.5 - 30, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 5;
    for (const dir of [-1, 1]) {
      const bx = w * 0.5 + dir * 68;
      ctx2d.strokeRect(bx - 16, h * 0.5 - 16, 32, 32);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + dir * 36, h * 0.5);
      ctx2d.lineTo(bx - dir * 16, h * 0.5);
      ctx2d.stroke();
    }
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.20 });

  mountSurfaceDecal('plinth_front_rune_decal', plinthBase, matRuneDecal, [L.plinthW * 0.56, L.plinthBaseH * 0.62], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('plinth_back_rune_decal', plinthBase, matRuneDecal, [L.plinthW * 0.52, L.plinthBaseH * 0.58], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // --- 2. Lower Draped Monolith Robe & Upper Carved Torso ---
  const robeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.robeW, L.robeH + 0.016 * S, L.robeD, 0.032 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.86
  }));
  const robeMesh = markNamedPart(makeMesh('figure_robe_base', robeGeo, matStone));
  robeMesh.position.set(0, L.plinthTopY + L.robeH * 0.5 - 0.008 * S, 0);
  animGroup.add(robeMesh);
  robeGeo.dispose();

  // Carved front & rear drapery pleats
  const pleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.robeH * 0.86, 0.026 * S, 0.009 * S, 2, 2.4));
  for (const [pi, px] of [-0.085, 0, 0.085].entries()) {
    const pf = makeMesh(`robe_pleat_f_${pi + 1}`, pleatGeo, matStoneDark);
    pf.position.set(px * S, L.plinthTopY + L.robeH * 0.46, L.robeD * 0.45);
    animGroup.add(pf);
    const pb = makeMesh(`robe_pleat_b_${pi + 1}`, pleatGeo, matStoneDark);
    pb.position.set(px * S, L.plinthTopY + L.robeH * 0.46, -L.robeD * 0.45);
    animGroup.add(pb);
  }
  pleatGeo.dispose();

  // Waist carved sash belt
  const sashGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.robeW * 0.94, 0.046 * S, L.robeD * 0.96, 0.012 * S, 2, 2.5));
  const sashMesh = markNamedPart(makeMesh('figure_waist_sash', sashGeo, matTrim));
  sashMesh.position.set(0, L.torsoBaseY + 0.018 * S, 0);
  animGroup.add(sashMesh);
  sashGeo.dispose();

  // Broad monolithic torso
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.040 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 1.10
  }));
  const torsoMesh = markNamedPart(makeMesh('figure_torso', torsoGeo, matStone));
  torsoMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.5, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  // Carved pectoral collar plate (front)
  const collarPts = [
    [-0.145 * S, 0.048 * S], [0.145 * S, 0.048 * S],
    [0.115 * S, -0.028 * S], [0, -0.068 * S], [-0.115 * S, -0.028 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const collarMesh = markNamedPart(makeMesh('figure_chest_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.torsoTopY - 0.068 * S, L.torsoD * 0.5 + 0.004 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // Chest carved glowing rune inlay
  const chestRuneGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const chestRune = markNamedPart(makeMesh('figure_chest_rune', chestRuneGeo, matGem, false));
  chestRune.scale.set(0.85, 1.25, 0.45);
  chestRune.position.set(0, L.torsoTopY - 0.072 * S, L.torsoD * 0.5 + 0.024 * S);
  animGroup.add(chestRune);
  chestRuneGeo.dispose();

  // Back carved spine chevrons (for back_34 visual richness)
  const spineBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.032 * S, 0.010 * S, 2, 2.5));
  for (let si = 0; si < 3; si++) {
    const sb = makeMesh(`figure_back_spine_${si + 1}`, spineBlockGeo, si === 1 ? matTrim : matStoneDark);
    sb.position.set(0, L.torsoBaseY + L.torsoH * (0.28 + si * 0.24), -L.torsoD * 0.5 - 0.004 * S);
    animGroup.add(sb);
  }
  spineBlockGeo.dispose();

  // --- 3. Sculpted Carved Arms, Forearms & Offering Bowl ---
  const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.135 * S, 0.026 * S, 2, 2.4));
  const cuffGeo = new THREE.TorusGeometry(0.052 * S, 0.013 * S, 8, 16);
  const handGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.076 * S, 0.088 * S, 0.018 * S, 2, 2.3));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sh = makeMesh(`figure_shoulder_${tag}`, shoulderGeo, matStone);
    sh.position.set(sgn * (L.torsoW * 0.5 + 0.018 * S), L.torsoTopY - 0.062 * S, 0.006 * S);
    sh.rotation.z = -sgn * (0.14 + (rand() - 0.5) * 0.04);
    animGroup.add(sh);

    const armPts = [
      [sgn * (L.torsoW * 0.5 + 0.024 * S), L.torsoTopY - 0.085 * S, 0.006 * S],
      [sgn * (L.torsoW * 0.5 + 0.036 * S), L.cupY + 0.016 * S, 0.032 * S],
      [sgn * (L.rCup + 0.046 * S), L.cupY - 0.004 * S, L.cupZ - 0.010 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.056 * S, 0.050 * S, 0.044 * S], 12, 8, {
      profile: 'rect', squareness: 0.55, capEnds: true
    });
    const armMesh = makeMesh(`figure_arm_${tag}`, armGeo, matStone);
    animGroup.add(armMesh);
    armGeo.dispose();

    const cuff = makeMesh(`figure_cuff_${tag}`, cuffGeo, matTrim);
    cuff.position.set(sgn * (L.rCup + 0.068 * S), L.cupY + 0.002 * S, L.cupZ - 0.024 * S);
    cuff.rotation.y = sgn * 0.65;
    animGroup.add(cuff);

    const hand = makeMesh(`figure_hand_${tag}`, handGeo, matStoneDark);
    hand.position.set(sgn * (L.rCup + 0.026 * S), L.cupY - 0.004 * S, L.cupZ + 0.006 * S);
    hand.rotation.y = -sgn * 0.28;
    animGroup.add(hand);
  }
  shoulderGeo.dispose();
  cuffGeo.dispose();
  handGeo.dispose();

  // Watertight carved offering bowl held in front
  const cupProfile = [
    [0, -0.042 * S],
    [0.046 * S, -0.042 * S],
    [L.rCup * 0.92, -0.014 * S],
    [L.rCup * 1.06, 0.036 * S],
    [L.rCup * 0.96, 0.048 * S],
    [L.rCup * 0.72, 0.048 * S],
    [L.rCup * 0.58, 0.012 * S],
    [0, 0.008 * S]
  ];
  const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile(cupProfile, 16));
  const cupMesh = markNamedPart(makeMesh('figure_offering_bowl', cupGeo, matStoneDark));
  cupMesh.position.set(0, L.cupY, L.cupZ);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const cupRim = makeMesh('figure_bowl_rim', new THREE.TorusGeometry(L.rCup * 0.98, 0.009 * S, 8, 18), matTrim);
  cupRim.rotation.x = Math.PI * 0.5;
  cupRim.position.set(0, L.cupY + 0.042 * S, L.cupZ);
  animGroup.add(cupRim);

  // --- 4. Carved Monolithic Head & Iconic Stone Face ---
  const neckGeo = makeRoundedBox(0.16 * S, L.neckH + 0.032 * S, 0.15 * S, 0.022 * S, 2, 2.3);
  const neckMesh = makeMesh('figure_neck', neckGeo, matStoneDark);
  neckMesh.position.set(0, L.torsoTopY + L.neckH * 0.45, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.036 * S, {
    segments: 2, smoothness: 2.30, taper: 0.92
  }));
  const headMesh = markNamedPart(makeMesh('figure_head', headGeo, matStone));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  // Overhanging chiseled brow ridge
  const browPts = [
    [-L.headW * 0.48, 0.032 * S], [L.headW * 0.48, 0.032 * S],
    [L.headW * 0.44, -0.016 * S], [0, -0.026 * S], [-L.headW * 0.44, -0.016 * S]
  ];
  const browGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(browPts, 0.048 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const browMesh = markNamedPart(makeMesh('figure_brow_ridge', browGeo, matStoneDark));
  browMesh.position.set(0, L.headCenterY + L.headH * 0.19, L.headD * 0.5 - 0.004 * S);
  animGroup.add(browMesh);
  browGeo.dispose();

  // Chiseled T-shaped nose bridge
  const nosePts = [
    [-0.024 * S, 0.052 * S], [0.024 * S, 0.052 * S],
    [0.036 * S, -0.042 * S], [-0.036 * S, -0.042 * S]
  ];
  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nosePts, 0.044 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const noseMesh = markNamedPart(makeMesh('figure_nose', noseGeo, matStone));
  noseMesh.position.set(0, L.headCenterY - L.headH * 0.02, L.headD * 0.5 + 0.006 * S);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  // Recessed eye sockets + glowing carved eye inlays
  const socketGeo = makeRoundedBox(0.068 * S, 0.042 * S, 0.022 * S, 0.008 * S, 1, 2.5);
  const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.098 * S, 0.062 * S, 0.012 * S, 2, 2.5));
  const earSpoolGeo = new THREE.TorusGeometry(0.024 * S, 0.008 * S, 8, 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const eyeSock = makeMesh(`figure_eye_socket_${tag}`, socketGeo, matStoneDark);
    eyeSock.position.set(sgn * 0.066 * S, L.headCenterY + L.headH * 0.06, L.headD * 0.5 - 0.002 * S);
    animGroup.add(eyeSock);

    const eyeGem = makeMesh(`figure_eye_${tag}`, eyeGemGeo, matGem, false);
    eyeGem.scale.set(1.25, 0.62, 0.52);
    eyeGem.position.set(sgn * 0.066 * S, L.headCenterY + L.headH * 0.06, L.headD * 0.5 + 0.010 * S);
    animGroup.add(eyeGem);

    const ear = makeMesh(`figure_ear_${tag}`, earGeo, matStoneDark);
    ear.position.set(sgn * (L.headW * 0.5 + 0.008 * S), L.headCenterY - 0.008 * S, -0.006 * S);
    animGroup.add(ear);

    const spool = makeMesh(`figure_ear_spool_${tag}`, earSpoolGeo, matTrim);
    spool.rotation.y = Math.PI * 0.5;
    spool.position.set(sgn * (L.headW * 0.5 + 0.026 * S), L.headCenterY - 0.028 * S, -0.004 * S);
    animGroup.add(spool);
  }
  socketGeo.dispose();
  eyeGemGeo.dispose();
  earGeo.dispose();
  earSpoolGeo.dispose();

  // Carved serene mouth / chin block
  const mouthGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.036 * S, 0.030 * S, 0.009 * S, 2, 2.5));
  const mouthMesh = makeMesh('figure_mouth_block', mouthGeo, matStoneDark);
  mouthMesh.position.set(0, L.headCenterY - L.headH * 0.26, L.headD * 0.5 + 0.004 * S);
  animGroup.add(mouthMesh);
  mouthGeo.dispose();

  // Rear carved head relief / hair slab (for back_34 & top_down)
  const backHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.72, L.headH * 0.78, 0.034 * S, 0.012 * S, 2, 2.5));
  const backHeadRelief = makeMesh('figure_head_back_relief', backHeadGeo, matStoneDark);
  backHeadRelief.position.set(0, L.headCenterY - 0.008 * S, -L.headD * 0.5 - 0.004 * S);
  animGroup.add(backHeadRelief);
  backHeadGeo.dispose();

  // --- 5. Structural Toggle 1: Ceremonial Headdress, Asymmetric Moss & Cairn Stones ---
  let crownTopY = L.headTopY;
  if (hasHeaddressAndMoss) {
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.04, 0.044 * S, L.headD * 1.04, 0.012 * S, 2, 2.5));
    const bandMesh = markNamedPart(makeMesh('figure_crown_band', bandGeo, matTrim));
    bandMesh.position.set(0, L.headTopY - 0.012 * S, 0);
    animGroup.add(bandMesh);
    bandGeo.dispose();

    const crestH = 0.145 * S;
    const crestPts = [
      [-0.145 * S, 0], [0.145 * S, 0],
      [0.175 * S, crestH * 0.55], [0.095 * S, crestH * 0.88],
      [0, crestH], [-0.095 * S, crestH * 0.88], [-0.175 * S, crestH * 0.55]
    ];
    const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.056 * S, 0.011 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    }));
    const crestMesh = markNamedPart(makeMesh('figure_crown_crest', crestGeo, matStone));
    crestMesh.position.set(0, L.headTopY + 0.004 * S, -0.006 * S);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
    const crownGem = makeMesh('figure_crown_gem', crownGemGeo, matGem, false);
    crownGem.position.set(0, L.headTopY + crestH * 0.48, 0.026 * S);
    animGroup.add(crownGem);
    crownGemGeo.dispose();

    crownTopY = L.headTopY + crestH + 0.008 * S;

    // Asymmetric plush moss cushions (left shoulder + front-right & back-left plinth)
    const mossShoulderGeo = makeSmoothBlob(0.064 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.2, scaleX: 1.25, scaleY: 0.52, scaleZ: 1.15, seed: 11
    });
    const mossShoulder = markNamedPart(makeMesh('moss_shoulder_l', mossShoulderGeo, matMoss));
    mossShoulder.position.set(L.torsoW * 0.5 + 0.012 * S, L.torsoTopY - 0.008 * S, 0.010 * S);
    mossShoulder.rotation.z = -0.22;
    animGroup.add(mossShoulder);
    mossShoulderGeo.dispose();

    const mossPlinthGeo = makeSmoothBlob(0.068 * S, {
      wSeg: 10, hSeg: 8, amp: 0.15, freq: 3.0, scaleX: 1.30, scaleY: 0.42, scaleZ: 1.05, seed: 23
    });
    const mossRF = makeMesh('moss_plinth_rf', mossPlinthGeo, matMoss);
    mossRF.position.set(-L.plinthW * 0.34, L.plinthBaseH + 0.006 * S, L.plinthD * 0.30);
    animGroup.add(mossRF);

    const mossLB = makeMesh('moss_plinth_lb', mossPlinthGeo, matMoss);
    mossLB.position.set(L.plinthW * 0.32, L.plinthBaseH + L.plinthMidH + 0.004 * S, -L.plinthD * 0.28);
    mossLB.scale.setScalar(0.82);
    animGroup.add(mossLB);
    mossPlinthGeo.dispose();

    // Asymmetric carved rubble/cairn stones resting flat at y >= 0 beside plinth
    const cairn1Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.4, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 31
    })));
    const cairn1 = makeMesh('plinth_cairn_1', cairn1Geo, matStone);
    cairn1.position.set(-L.plinthW * 0.5 - 0.036 * S, 0.038 * S, L.plinthD * 0.22);
    animGroup.add(cairn1);
    cairn1Geo.dispose();

    const cairn2Geo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
      wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.6, scaleX: 1.15, scaleY: 0.68, scaleZ: 1.0, seed: 47
    })));
    const cairn2 = makeMesh('plinth_cairn_2', cairn2Geo, matStoneDark);
    cairn2.position.set(-L.plinthW * 0.5 - 0.032 * S, 0.082 * S, L.plinthD * 0.21);
    animGroup.add(cairn2);
    cairn2Geo.dispose();
  }

  // --- 6. Structural Toggle 2: Hovering Relic Core on `core_pivot` ---
  if (hasRelicOrb) {
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.orbY, L.cupZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.85 }
    }));

    const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.IcosahedronGeometry(L.rOrb, 0)));
    const orbMesh = markNamedPart(makeMesh('relic_orb_core', orbGeo, matGem, false));
    orbMesh.userData.allowFloat = true;
    corePivot.add(orbMesh);
    orbGeo.dispose();

    const orbRing = makeMesh('relic_orb_ring', new THREE.TorusGeometry(L.rOrb * 1.38, 0.009 * S, 8, 20), matTrim);
    orbRing.rotation.set(0.55, 0.25, 0.35);
    orbRing.userData.allowFloat = true;
    corePivot.add(orbRing);
  }

  // --- 7. Sockets & Analytical Physics Collider ---
  addSocket('interior_socket', animGroup, [0, L.cupTopY, L.cupZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, crownTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_stone_figure_body',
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