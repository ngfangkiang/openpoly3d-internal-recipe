// Asset: ghostly_lantern | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Gothic wrought-iron lantern with hinged glass door, animated spectral wisp core, and swinging bail handle.
export const meta = {
  id: 'ghostly_lantern',
  name: 'Ghostly Lantern',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'openable_door', 'customizable_colorway'],
  sceneTags: ['lantern', 'ghostly', 'spectral', 'gothic', 'lamp', 'dungeon', 'halloween', 'arcane'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the lantern chamber hearth for swapping spectral cores or candles',
    top_stack: 'Top bail crown anchor for hanging chains, hooks, or floating status VFX',
    slot_1: 'Front plinth ledge for placing small ritual keys, charms, or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spectral_cyan',
      options: ['spectral_cyan', 'cursed_violet', 'haunted_amber']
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
      max: 0.82,
      step: 0.02
    },
    hasCageBars: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spectral Crypt Lantern',
      values: { colorway: 'spectral_cyan', accentColor: '', lanternHeight: 0.62, hasCageBars: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hand Lantern',
      values: { colorway: 'haunted_amber', accentColor: '', lanternHeight: 0.48, hasCageBars: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Cathedral Beacon',
      values: { colorway: 'cursed_violet', accentColor: '', lanternHeight: 0.82, hasCageBars: true, openAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Midnight Wisp',
      values: { colorway: 'spectral_cyan', accentColor: '#00E5FF', lanternHeight: 0.66, hasCageBars: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Uncaged Spirit Lamp',
      values: { colorway: 'haunted_amber', accentColor: '#FF9E2C', lanternHeight: 0.74, hasCageBars: false, openAmount: 0.7, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wrought_iron_lantern_post',
    'spectral_candle_candelabra',
    'crypt_hanging_brazier',
    'arcane_ward_talisman'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spectral_cyan', 'cursed_violet', 'haunted_amber'], 'spectral_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lanternHeight = clamp(options.lanternHeight, 0.48, 0.82, 0.62);
  const hasCageBars = options.hasCageBars !== undefined ? Boolean(options.hasCageBars) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, lanternHeight, hasCageBars, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    spectral_cyan: { iron: '#343C47', trim: '#7A9990', stone: '#586270', wax: '#D8DFDF', cloth: '#3A4B5C', glass: '#9CE8F5', core: '#00E5FF', halo: '#5CF2FF' },
    cursed_violet: { iron: '#2F2C3B', trim: '#B89B5E', stone: '#524D63', wax: '#DFD6E8', cloth: '#4C3359', glass: '#C7A6F5', core: '#C84BFF', halo: '#E38CFF' },
    haunted_amber: { iron: '#3A342E', trim: '#D4A24C', stone: '#686058', wax: '#F2E5C9', cloth: '#6E352C', glass: '#F5D59C', core: '#FF9E2C', halo: '#FFC86B' }
  };
  const pal = PALETTES[colorway] || PALETTES.spectral_cyan;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const totalH = lanternHeight * S;
  const footH = 0.028 * S;
  const baseH = totalH * 0.16;
  const chamberBotY = footH + baseH;
  const chamberH = totalH * 0.47;
  const chamberTopY = chamberBotY + chamberH;
  const roofH = totalH * 0.23;
  const roofTopY = chamberTopY + roofH;
  const chimneyH = totalH * 0.14;
  const chimneyTopY = roofTopY + chimneyH;
  const cageHalfW = 0.115 * S;
  const rBase = 0.168 * S;
  const rRoof = 0.196 * S;
  const rChimney = 0.056 * S;
  const rPillar = 0.015 * S;
  const doorW = (cageHalfW - rPillar * 0.9) * 2;
  const doorH = chamberH - 0.012 * S;
  const doorHingeX = -doorW * 0.5;
  const doorHingeZ = cageHalfW + 0.005 * S;
  const rCore = 0.044 * S;

  const L = strictLayout({
    S, totalH, footH, baseH, chamberBotY, chamberH, chamberTopY,
    roofH, roofTopY, chimneyH, chimneyTopY,
    cageHalfW, rBase, rRoof, rChimney, rPillar,
    doorW, doorH, doorHingeX, doorHingeZ, rCore
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;

  const matIron = makeMat('mat_lantern_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_lantern_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_lantern_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matWax = makeMat('mat_lantern_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.68, metalness: 0.02
  });
  const matCloth = makeMat('mat_lantern_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_spirit_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.06,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHalo = makeMat('mat_spirit_halo', 'emissive_core', {
    color: pal.halo, roughness: 0.12, metalness: 0.04,
    transparent: true, opacity: nightMode ? 0.34 : 0.18, depthWrite: false, side: THREE.FrontSide,
    emissive: coreHex, emissiveIntensity: nightMode ? 0.95 : 0.25,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
    nightEmissive: coreHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 1.15, pulseAmpRange: [0.82, 1.18] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spectral_cyan;
    const cHex = rHex(applied.accentColor, p.core);
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_lantern_iron) matByName.mat_lantern_iron.color.set(p.iron);
    if (matByName.mat_lantern_trim) matByName.mat_lantern_trim.color.set(p.trim);
    if (matByName.mat_lantern_stone) matByName.mat_lantern_stone.color.set(p.stone);
    if (matByName.mat_lantern_wax) matByName.mat_lantern_wax.color.set(p.wax);
    if (matByName.mat_lantern_cloth) matByName.mat_lantern_cloth.color.set(p.cloth);
    if (matByName.mat_lantern_glass) matByName.mat_lantern_glass.color.set(p.glass);
    if (matByName.mat_spirit_core) {
      matByName.mat_spirit_core.color.set(cHex);
      setDayEmissive(matByName.mat_spirit_core, cHex, 0.42);
      setNightEmissive(matByName.mat_spirit_core, cHex, 1.55);
    }
    if (matByName.mat_spirit_halo) {
      matByName.mat_spirit_halo.color.set(p.halo);
      matByName.mat_spirit_halo.opacity = isNight ? 0.34 : 0.18;
      setDayEmissive(matByName.mat_spirit_halo, cHex, 0.25);
      setNightEmissive(matByName.mat_spirit_halo, cHex, 0.95);
    }
  });

  // 1. Stepped Gothic Iron Plinth & Four Claw Feet
  const baseProfile = [
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, L.baseH * 0.18],
    [L.rBase * 0.96, L.baseH * 0.34],
    [L.rBase * 0.80, L.baseH * 0.56],
    [L.rBase * 0.84, L.baseH * 0.76],
    [L.rBase * 0.78, L.baseH],
    [0, L.baseH]
  ];
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile(baseProfile, 8, null, 28));
  const baseMesh = markNamedPart(makeMesh('lantern_base_plinth', baseGeo, matIron));
  baseMesh.position.set(0, L.footH, 0);
  baseMesh.rotation.y = Math.PI / 8;
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const hearthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageHalfW * 2.16, 0.026 * S, L.cageHalfW * 2.16, 0.008 * S, 2, smoothVal));
  const hearthMesh = markNamedPart(makeMesh('lantern_hearth_deck', hearthGeo, matStone));
  hearthMesh.position.set(0, L.chamberBotY + 0.004 * S, 0);
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH + 0.016 * S, 0.056 * S, 0.010 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`lantern_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.rBase * 0.74), (L.footH + 0.016 * S) * 0.5, sz * (L.rBase * 0.74));
      foot.rotation.y = Math.PI * 0.25;
      animGroup.add(foot);

      const rivet = makeMesh(`lantern_base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.cageHalfW * 0.92), L.chamberBotY + 0.006 * S, sz * (L.cageHalfW * 1.07));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();

  // Front Engraved Ward Medallion Plaque + Circular Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.022 * S, 0.008 * S, 2, smoothVal));
  const plaqueMesh = markNamedPart(makeMesh('lantern_front_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, L.footH + L.baseH * 0.52, L.rBase * 0.88);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_lantern_seal_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8A860';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#7EE8FA';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.76, h * 0.72);
    ctx2d.lineTo(w * 0.24, h * 0.72);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8F8FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.52, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.22 });
  mountSurfaceDecal('lantern_ward_seal', plaqueMesh, matSealDecal, [0.056 * S, 0.056 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Four Corner Pillars, Upper Cornice Frame & Fixed Glass Panes
  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2, L.chamberH + 0.024 * S, L.rPillar * 2, 0.005 * S, 2, smoothVal));
  const capRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPillar * 2.5, 0.022 * S, L.rPillar * 2.5, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = makeMesh(`lantern_pillar_${pTag}`, pillarGeo, matIron);
      pillar.position.set(sx * L.cageHalfW, L.chamberBotY + L.chamberH * 0.5, sz * L.cageHalfW);
      animGroup.add(pillar);

      const capTop = makeMesh(`lantern_pillar_cap_top_${pTag}`, capRingGeo, matTrim);
      capTop.position.set(sx * L.cageHalfW, L.chamberTopY - 0.012 * S, sz * L.cageHalfW);
      animGroup.add(capTop);

      const capBot = makeMesh(`lantern_pillar_cap_bot_${pTag}`, capRingGeo, matTrim);
      capBot.position.set(sx * L.cageHalfW, L.chamberBotY + 0.020 * S, sz * L.cageHalfW);
      animGroup.add(capBot);
    }
  }
  pillarGeo.dispose();
  capRingGeo.dispose();

  const paneThick = 0.008 * S;
  const fixedPaneGeo = makeRoundedBox(L.doorW - 0.006 * S, L.chamberH - 0.024 * S, paneThick, 0.002 * S, 1, 2.2);
  const backPane = makeMesh('lantern_glass_back', fixedPaneGeo, matGlass, false);
  backPane.position.set(0, L.chamberBotY + L.chamberH * 0.5, -L.cageHalfW);
  animGroup.add(backPane);

  for (const sx of [-1, 1]) {
    const sidePane = makeMesh(`lantern_glass_${sx > 0 ? 'l' : 'r'}`, fixedPaneGeo, matGlass, false);
    sidePane.rotation.y = Math.PI * 0.5;
    sidePane.position.set(sx * L.cageHalfW, L.chamberBotY + L.chamberH * 0.5, 0);
    animGroup.add(sidePane);
  }
  fixedPaneGeo.dispose();

  // Optional Ornate Gothic Protective Cage Bars & Hanging Talisman (Structure Knob)
  if (hasCageBars) {
    const barR = 0.0055 * S;
    const midY = L.chamberBotY + L.chamberH * 0.5;
    for (const sx of [-1, 1]) {
      const sideX = sx * (L.cageHalfW + 0.008 * S);
      makeStrutBetween(`cage_bar_v_${sx > 0 ? 'l' : 'r'}`, [sideX, L.chamberBotY + 0.01 * S, 0], [sideX, L.chamberTopY - 0.01 * S, 0], barR, matIron, { embed: 0.012 * S, parent: animGroup });
      makeStrutBetween(`cage_bar_h_${sx > 0 ? 'l' : 'r'}`, [sideX, midY, -L.cageHalfW], [sideX, midY, L.cageHalfW], barR, matIron, { embed: 0.012 * S, parent: animGroup });
    }
    const backZ = -(L.cageHalfW + 0.008 * S);
    makeStrutBetween('cage_bar_v_back', [0, L.chamberBotY + 0.01 * S, backZ], [0, L.chamberTopY - 0.01 * S, backZ], barR, matIron, { embed: 0.012 * S, parent: animGroup });
    makeStrutBetween('cage_bar_h_back', [-L.cageHalfW, midY, backZ], [L.cageHalfW, midY, backZ], barR, matIron, { embed: 0.012 * S, parent: animGroup });

    // Asymmetric Hanging Cloth Ward Talisman on Left Upper Eave (+X)
    const charmCord = makeStrutBetween('talisman_cord', [L.rRoof * 0.84, L.chamberTopY + 0.012 * S, L.rRoof * 0.36], [L.rRoof * 0.88, L.chamberTopY - 0.055 * S, L.rRoof * 0.38], 0.004 * S, matTrim, { embed: 0.008 * S, parent: animGroup });
    void charmCord;
    const tagGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('lantern_ward_talisman', tagGeo, matCloth));
    tagMesh.position.set(L.rRoof * 0.88, L.chamberTopY - 0.088 * S, L.rRoof * 0.38);
    tagMesh.rotation.set(0.06, -0.35 + (rand() - 0.5) * 0.08, 0.08);
    animGroup.add(tagMesh);
    tagGeo.dispose();
  }

  // 3. Hinged Front Door (door_l_pivot at -X edge, swings outward toward +Z via -Y rotation)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.doorHingeX, L.chamberBotY + 0.006 * S, L.doorHingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-115, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorLPivot, 'door_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const stileW = 0.016 * S;
  const stileD = 0.016 * S;
  const hStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, stileW, stileD, 0.004 * S, 1, 2.6));
  const vStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(stileW, L.doorH - stileW * 1.6, stileD, 0.004 * S, 1, 2.6));

  const doorTopBar = makeMesh('door_stile_top', hStileGeo, matIron);
  doorTopBar.position.set(L.doorW * 0.5, L.doorH - stileW * 0.5, 0);
  doorOffset.add(doorTopBar);

  const doorBotBar = makeMesh('door_stile_bot', hStileGeo, matIron);
  doorBotBar.position.set(L.doorW * 0.5, stileW * 0.5, 0);
  doorOffset.add(doorBotBar);

  const doorLeftBar = makeMesh('door_stile_l', vStileGeo, matIron);
  doorLeftBar.position.set(stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorLeftBar);

  const doorRightBar = makeMesh('door_stile_r', vStileGeo, matIron);
  doorRightBar.position.set(L.doorW - stileW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorRightBar);
  hStileGeo.dispose();
  vStileGeo.dispose();

  const doorGlassGeo = makeRoundedBox(L.doorW - stileW * 1.7, L.doorH - stileW * 1.7, 0.007 * S, 0.002 * S, 1, 2.2);
  const doorGlass = makeMesh('door_glass_front', doorGlassGeo, matGlass, false);
  doorGlass.position.set(L.doorW * 0.5, L.doorH * 0.5, 0);
  doorOffset.add(doorGlass);
  doorGlassGeo.dispose();

  // Hinge Knuckles + Front Brass Latch & Glowing Catch Gem
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([[0, -0.014 * S], [0.009 * S, -0.014 * S], [0.009 * S, 0.014 * S], [0, 0.014 * S]], 10));
  for (const [kIdx, ky] of [[1, L.doorH * 0.22], [2, L.doorH * 0.78]]) {
    const knuckle = makeMesh(`door_hinge_knuckle_${kIdx}`, knuckleGeo, matTrim);
    knuckle.position.set(0, ky, -0.002 * S);
    doorOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const latchMesh = markNamedPart(makeMesh('door_latch_clasp', latchGeo, matTrim));
  latchMesh.position.set(L.doorW - 0.004 * S, L.doorH * 0.5, 0.010 * S);
  doorOffset.add(latchMesh);
  latchGeo.dispose();

  const latchGem = makeMesh('door_latch_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0))), matCore, false);
  latchGem.position.set(L.doorW - 0.004 * S, L.doorH * 0.5, 0.021 * S);
  doorOffset.add(latchGem);

  // 4. Interior Wax Dish & Animated Ghostly Spirit Core (core_pivot)
  const dishProfile = [
    [0, 0],
    [0.062 * S, 0],
    [0.068 * S, 0.014 * S],
    [0.058 * S, 0.022 * S],
    [0.046 * S, 0.016 * S],
    [0, 0.016 * S]
  ];
  const dishGeo = bakeConvexEdgeHighlight(makeLatheProfile(dishProfile, 14));
  const dishMesh = markNamedPart(makeMesh('lantern_candle_dish', dishGeo, matTrim));
  dishMesh.position.set(0, L.chamberBotY + 0.012 * S, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const waxBlobGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.12, scaleY: 0.52, scaleZ: 1.06, seed: 19 });
  const waxMesh = makeMesh('lantern_melted_wax', waxBlobGeo, matWax);
  waxMesh.position.set(0, L.chamberBotY + 0.032 * S, 0);
  animGroup.add(waxMesh);
  waxBlobGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberBotY + L.chamberH * 0.46, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 1.1 }
  }));

  const wispProfile = [
    [0, -L.rCore * 1.15],
    [L.rCore * 0.52, -L.rCore * 0.85],
    [L.rCore * 0.96, -L.rCore * 0.20],
    [L.rCore * 0.84, L.rCore * 0.48],
    [L.rCore * 0.36, L.rCore * 1.15],
    [0.005 * S, L.rCore * 1.65],
    [0, L.rCore * 1.72]
  ];
  const wispGeo = makeLatheProfile(wispProfile, 14);
  const wispCore = markNamedPart(makeMesh('spirit_wisp_core', wispGeo, matCore, false));
  wispCore.userData.allowFloat = true;
  corePivot.add(wispCore);

  const haloMesh = makeMesh('spirit_wisp_halo', wispGeo, matHalo, false);
  haloMesh.scale.set(1.32, 1.18, 1.32);
  haloMesh.userData.allowFloat = true;
  corePivot.add(haloMesh);
  wispGeo.dispose();

  // Swirling Spectral Tendrils inside Core Pivot
  for (let i = 0; i < 2; i++) {
    const ang0 = i * Math.PI;
    const pts = [];
    for (let k = 0; k <= 6; k++) {
      const t = k / 6;
      const a = ang0 + t * Math.PI * 1.35;
      const r = L.rCore * (1.28 - t * 0.55);
      pts.push([Math.cos(a) * r, (-0.7 + t * 1.95) * L.rCore, Math.sin(a) * r]);
    }
    const tendrilGeo = makeTaperedTube(pts, [0.003 * S, 0.008 * S, 0.002 * S], 14, 6, { profile: 'ribbon', aspect: 0.55 });
    const tendril = makeMesh(`spirit_tendril_${i + 1}`, tendrilGeo, matCore, false);
    tendril.userData.allowFloat = true;
    corePivot.add(tendril);
    tendrilGeo.dispose();
  }

  // 5. Flared Gothic Pagoda Roof, Corner Ribs & Vented Chimney Crown
  const corniceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cageHalfW * 2.28, 0.028 * S, L.cageHalfW * 2.28, 0.008 * S, 2, smoothVal));
  const corniceMesh = markNamedPart(makeMesh('lantern_upper_cornice', corniceGeo, matIron));
  corniceMesh.position.set(0, L.chamberTopY + 0.008 * S, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const roofProfile = [
    [0, 0],
    [L.rRoof, 0],
    [L.rRoof * 0.94, L.roofH * 0.14],
    [L.rRoof * 0.68, L.roofH * 0.42],
    [L.rRoof * 0.48, L.roofH * 0.72],
    [L.rChimney * 1.24, L.roofH],
    [0, L.roofH]
  ];
  const roofGeo = bakeConvexEdgeHighlight(makeLatheProfile(roofProfile, 8, null, 28));
  const roofMesh = markNamedPart(makeMesh('lantern_gothic_roof', roofGeo, matIron));
  roofMesh.position.set(0, L.chamberTopY + 0.016 * S, 0);
  roofMesh.rotation.y = Math.PI / 8;
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ribPts2D = [
    [L.rChimney * 1.15, L.roofH * 0.96],
    [L.rRoof * 0.64, L.roofH * 0.46],
    [L.rRoof * 1.03, L.roofH * 0.08],
    [L.rRoof * 0.96, -0.006 * S],
    [L.rChimney * 0.95, L.roofH * 0.78]
  ];
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ribPts2D, 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const rib = makeMesh(`lantern_roof_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(0, L.chamberTopY + 0.016 * S, 0);
    rib.rotation.y = Math.PI * 0.25 + i * Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const chimneyProfile = [
    [0, 0],
    [L.rChimney * 1.12, 0],
    [L.rChimney * 0.96, L.chimneyH * 0.48],
    [L.rChimney * 1.26, L.chimneyH * 0.68],
    [L.rChimney * 0.78, L.chimneyH * 0.88],
    [L.rChimney * 0.34, L.chimneyH],
    [0, L.chimneyH]
  ];
  const chimneyGeo = bakeConvexEdgeHighlight(makeLatheProfile(chimneyProfile, 8, null, 28));
  const chimneyMesh = markNamedPart(makeMesh('lantern_chimney_crown', chimneyGeo, matIron));
  chimneyMesh.position.set(0, L.roofTopY + 0.008 * S, 0);
  chimneyMesh.rotation.y = Math.PI / 8;
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  // Four Chimney Vent Emissive Slits (Subtle top-down & night glow)
  const ventGeo = makeRoundedBox(0.022 * S, L.chimneyH * 0.30, 0.008 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const vent = makeMesh(`lantern_chimney_vent_${i + 1}`, ventGeo, matCore, false);
    vent.position.set(Math.sin(ang) * (L.rChimney * 0.96), L.roofTopY + L.chimneyH * 0.32, Math.cos(ang) * (L.rChimney * 0.96));
    vent.rotation.y = ang;
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 6. Swinging Top Bail Handle (handle_pivot)
  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.chimneyTopY - 0.012 * S, 0], {
    role: 'bail_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 85] }
  }));

  const lugGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`handle_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matTrim);
    lug.position.set(sx * (L.rChimney * 0.62), 0, 0);
    lug.rotation.y = Math.PI * 0.5;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const bailPts = [];
  const bailSpan = L.rChimney * 1.15;
  const bailH = 0.095 * S;
  for (let i = 0; i <= 10; i++) {
    const t = i / 10;
    const ang = Math.PI * (1 - t);
    bailPts.push([Math.cos(ang) * bailSpan, Math.sin(ang) * bailH, 0]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.0085 * S, 16, 8);
  const bailMesh = markNamedPart(makeMesh('lantern_bail_handle', bailGeo, matIron));
  handlePivot.add(bailMesh);
  bailGeo.dispose();

  const hangRing = makeMesh('lantern_hang_ring', new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14), matTrim);
  hangRing.position.set(0, bailH + 0.018 * S, 0);
  handlePivot.add(hangRing);

  // Corner Eave Rivets
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const r = makeMesh(`lantern_eave_rivet_${i + 1}`, rivetGeo, matTrim);
    r.position.set(Math.cos(ang) * (L.rRoof * 0.94), L.chamberTopY + 0.026 * S, Math.sin(ang) * (L.rRoof * 0.94));
    animGroup.add(r);
  }
  rivetGeo.dispose();

  // 7. Standard Sockets & Auto Collider
  addSocket('interior_socket', animGroup, [0, L.chamberBotY + 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', handlePivot, [0, bailH + 0.042 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.footH + L.baseH * 0.16, L.rBase * 0.96], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_ghostly_lantern',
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