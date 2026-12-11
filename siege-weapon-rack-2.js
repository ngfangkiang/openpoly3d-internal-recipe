// Asset: siege_weapon_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Heavy timber A-frame siege weapon rack with hinged iron security locking bar,
// sculpted medieval polearms/warhammers, side ballista bolt tub, and hanging lantern.

export const meta = {
  id: 'siege_weapon_rack',
  name: 'Siege Weapon Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'interactive_mechanism', 'weapon_storage', 'customizable_colorway'],
  sceneTags: ['dungeon', 'siege', 'armory', 'weapon_rack', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed floor weapon-butt trough for small armory props or oil flasks',
    top_stack: 'Top center of header beam for banners, torches, or small props',
    slot_1: 'Primary weapon cradle slot 1',
    slot_2: 'Primary weapon cradle slot 2',
    slot_3: 'Primary weapon cradle slot 3'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironbound_fortress', 'crimson_vanguard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.36,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    slotCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSiegeArsenal: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Oak Armory Rack',
      values: { colorway: 'royal_oak', accentColor: '', rackWidth: 1.36, slotCount: 4, hasSiegeArsenal: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Empty Iron Rack',
      values: { colorway: 'ironbound_fortress', accentColor: '', rackWidth: 1.05, slotCount: 3, hasSiegeArsenal: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Vanguard Arsenal',
      values: { colorway: 'crimson_vanguard', accentColor: '', rackWidth: 1.70, slotCount: 5, hasSiegeArsenal: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Unlocked Rack',
      values: { colorway: 'ironbound_fortress', accentColor: '#00E5FF', rackWidth: 1.40, slotCount: 4, hasSiegeArsenal: true, openAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Rack',
      values: { colorway: 'crimson_vanguard', accentColor: '#FF9E2C', rackWidth: 1.55, slotCount: 5, hasSiegeArsenal: false, openAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'ballista_bolt_crate',
    'armory_shield_stand',
    'blacksmith_whetstone_bench',
    'wall_mounted_torch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironbound_fortress', 'crimson_vanguard'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.05, 1.70, 1.36);
  const slotCount = clampInt(options.slotCount, 3, 5, 4);
  const hasSiegeArsenal = options.hasSiegeArsenal !== undefined ? Boolean(options.hasSiegeArsenal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, slotCount, hasSiegeArsenal, openAmount, nightMode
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
    royal_oak: {
      wood: '#8C5B34', woodDark: '#613D21', iron: '#3A414A', steel: '#B6C2CE',
      brass: '#D4A24C', leather: '#5A3820', cloth: '#B83342', glow: '#FF9E2C'
    },
    ironbound_fortress: {
      wood: '#5E4939', woodDark: '#3E3026', iron: '#2F3540', steel: '#A8B5C4',
      brass: '#9EA8B8', leather: '#47362A', cloth: '#2F6FD6', glow: '#00E5FF'
    },
    crimson_vanguard: {
      wood: '#6E3C24', woodDark: '#4A2616', iron: '#34383F', steel: '#C2CCD6',
      brass: '#E2B24A', leather: '#4E2A1A', cloth: '#C93B4B', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = 1.0;
  const rackW = rackWidth * S;
  const rackH = 1.62 * S;
  const skidL = 0.72 * S;
  const skidW = 0.115 * S;
  const skidH = 0.085 * S;
  const postW = 0.088 * S;
  const postD = 0.082 * S;
  const postX = rackW * 0.5 - 0.075 * S;
  const deckW = rackW - 0.03 * S;
  const deckH = 0.078 * S;
  const deckD = 0.52 * S;
  const yBot = skidH - 0.01 * S;
  const yTop = rackH - 0.08 * S;
  const zBotF = 0.22 * S;
  const zBotB = -0.26 * S;
  const zTop = -0.02 * S;
  const restBeamY = 1.12 * S;
  const rearBeamY = 0.86 * S;
  const lockPivotY = 0.72 * S;
  const sideTieY = 0.58 * S;
  const troughFloorY = skidH + deckH * 0.34;
  const rShaft = 0.021 * S;
  const rTub = 0.135 * S;
  const tubH = 0.46 * S;

  const L = strictLayout({
    S, rackW, rackH, skidL, skidW, skidH, postW, postD, postX,
    deckW, deckH, deckD, yBot, yTop, zBotF, zBotB, zTop,
    restBeamY, rearBeamY, lockPivotY, sideTieY, troughFloorY,
    rShaft, rTub, tubH, slotCount, hasSiegeArsenal
  });

  const evalFrontZ = (y) => L.zBotF + (L.zTop - L.zBotF) * ((y - L.yBot) / (L.yTop - L.yBot));
  const evalRearZ = (y) => L.zBotB + (L.zTop - L.zBotB) * ((y - L.yBot) / (L.yTop - L.yBot));

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_weapon_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_rack_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_rack_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_weapon_steel) matByName.mat_weapon_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_cloth) matByName.mat_rack_cloth.color.set(p.cloth);
    if (matByName.mat_rack_glow) {
      matByName.mat_rack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rack_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_rack_glow, gHex, 1.45);
    }
  });

  // 1. Primary Timber Skids & Recessed Weapon Trough Deck
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.skidL, 0.016 * S, 2, smooth);
  const skidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH + 0.010 * S, 0.075 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(sx * L.postX, L.skidH * 0.5, -0.02 * S);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, skidCapGeo, matIron);
      cap.position.set(sx * L.postX, L.skidH * 0.5 + 0.002 * S, -0.02 * S + sz * (L.skidL * 0.5 - 0.036 * S));
      animGroup.add(cap);

      const rv = makeMesh(`skid_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.postX + L.skidW * 0.5 + 0.008 * S), L.skidH * 0.55, -0.02 * S + sz * (L.skidL * 0.5 - 0.036 * S));
      animGroup.add(rv);
    }
  }
  skidGeo.dispose();
  skidCapGeo.dispose();

  const deckGeo = makeRecessedPanel(L.deckW, L.deckH, L.deckD, 0.056 * S, L.deckH * 0.62, 0.012 * S, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('rack_base_deck', deckGeo, matWood));
  deckMesh.position.set(0, L.skidH + L.deckH * 0.5 - 0.008 * S, -0.01 * S);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // Iron floor kick-plate along front edge of trough deck
  const kickGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.14 * S, 0.046 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const kickPlate = makeMesh('deck_front_iron_strip', kickGeo, matIron);
  kickPlate.position.set(0, L.skidH + L.deckH * 0.45, -0.01 * S + L.deckD * 0.5 + 0.006 * S);
  animGroup.add(kickPlate);
  kickGeo.dispose();

  // 2. A-Frame Timber Posts, Side Ties & Iron Gussets
  const dyPost = L.yTop - L.yBot;
  const dzF = L.zTop - L.zBotF;
  const dzB = L.zTop - L.zBotB;
  const lenF = Math.hypot(dyPost, dzF);
  const lenB = Math.hypot(dyPost, dzB);
  const rxF = Math.atan2(dzF, dyPost);
  const rxB = Math.atan2(dzB, dyPost);

  const postFGeo = makeRoundedBox(L.postW, lenF, L.postD, 0.014 * S, 2, smooth);
  const postBGeo = makeRoundedBox(L.postW, lenB, L.postD, 0.014 * S, 2, smooth);
  const gussetPts = [
    [-0.08 * S, -0.06 * S], [0.08 * S, -0.06 * S], [0.065 * S, 0.095 * S], [0, 0.125 * S], [-0.065 * S, 0.095 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, L.postW + 0.022 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const sideTieLen = (evalFrontZ(L.sideTieY) - evalRearZ(L.sideTieY)) + 0.04 * S;
  const sideTieGeo = makeRoundedBox(L.postW * 0.78, 0.072 * S, sideTieLen, 0.010 * S, 1, smooth);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const pF = markNamedPart(makeMesh(`rack_post_front_${tag}`, postFGeo, matWood));
    pF.position.set(sx * L.postX, (L.yBot + L.yTop) * 0.5, (L.zBotF + L.zTop) * 0.5);
    pF.rotation.x = rxF;
    animGroup.add(pF);

    const pB = markNamedPart(makeMesh(`rack_post_rear_${tag}`, postBGeo, matWood));
    pB.position.set(sx * L.postX, (L.yBot + L.yTop) * 0.5, (L.zBotB + L.zTop) * 0.5);
    pB.rotation.x = rxB;
    animGroup.add(pB);

    const tie = makeMesh(`rack_side_tie_${tag}`, sideTieGeo, matWoodDark);
    tie.position.set(sx * L.postX, L.sideTieY, (evalFrontZ(L.sideTieY) + evalRearZ(L.sideTieY)) * 0.5);
    animGroup.add(tie);

    const gus = makeMesh(`rack_apex_gusset_${tag}`, gussetGeo, matIron);
    gus.position.set(sx * L.postX, L.yTop - 0.02 * S, L.zTop);
    animGroup.add(gus);

    // Side tie rivets
    for (const sz of [-1, 1]) {
      const rTie = makeMesh(`side_tie_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rTie.position.set(sx * (L.postX + L.postW * 0.5 + 0.004 * S), L.sideTieY, (sz > 0 ? evalFrontZ(L.sideTieY) : evalRearZ(L.sideTieY)));
      animGroup.add(rTie);
    }
  }
  postFGeo.dispose();
  postBGeo.dispose();
  gussetGeo.dispose();
  sideTieGeo.dispose();

  // 3. Header Beam, Heraldic Crest Plaque & Upper Weapon Rest Beam
  const headerW = L.rackW + 0.16 * S;
  const headerGeo = makeRoundedBox(headerW, 0.125 * S, 0.115 * S, 0.018 * S, 2, smooth);
  const headerMesh = markNamedPart(makeMesh('rack_header_beam', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.rackH - 0.06 * S, L.zTop);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  // Header end iron caps + brass finial spikes
  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.140 * S, 0.130 * S, 0.010 * S, 1, 2.8));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.022 * S], [0.018 * S, 0.055 * S], [0.024 * S, 0.075 * S], [0, 0.115 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const eCap = makeMesh(`header_end_cap_${tag}`, endCapGeo, matIron);
    eCap.position.set(sx * (headerW * 0.5 - 0.022 * S), L.rackH - 0.06 * S, L.zTop);
    animGroup.add(eCap);

    const fin = makeMesh(`header_finial_${tag}`, finialGeo, matBrass);
    fin.position.set(sx * (headerW * 0.5 - 0.022 * S), L.rackH + 0.008 * S, L.zTop);
    animGroup.add(fin);
  }
  endCapGeo.dispose();
  finialGeo.dispose();

  // Center Heraldic Crest Plaque + Canvas Decal
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.165 * S, 0.028 * S, 0.010 * S, 1, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('header_crest_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.rackH - 0.055 * S, L.zTop + 0.066 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_siege_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#2E2318',
      primaryColor: '#C93B4B',
      accentColor: '#E2B24A',
      transparentBg: false
    });
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SIEGE ARMORY', w * 0.5, h * 0.80, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('header_crest_decal', plaqueMesh, matCrestDecal, [0.27 * S, 0.13 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Upper Weapon Rest Beam & Sculpted Iron U-Cradles
  const restBeamZ = evalFrontZ(L.restBeamY);
  const restBeamGeo = makeRoundedBox(L.rackW - 0.04 * S, 0.086 * S, 0.074 * S, 0.012 * S, 2, smooth);
  const restBeam = markNamedPart(makeMesh('weapon_rest_beam', restBeamGeo, matWood));
  restBeam.position.set(0, L.restBeamY, restBeamZ);
  animGroup.add(restBeam);
  restBeamGeo.dispose();

  const cradlePts = [
    [-0.042 * S, -0.022 * S], [-0.042 * S, 0.048 * S], [-0.026 * S, 0.048 * S],
    [-0.026 * S, 0.002 * S], [0.026 * S, 0.002 * S], [0.026 * S, 0.048 * S],
    [0.042 * S, 0.048 * S], [0.042 * S, -0.022 * S]
  ];
  const cradleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cradlePts, 0.032 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1
  }));

  const innerSpan = (L.postX - L.postW * 0.5 - 0.06 * S) * 2;
  const slotXs = [];
  for (let i = 0; i < L.slotCount; i++) {
    const frac = L.slotCount > 1 ? (i / (L.slotCount - 1)) - 0.5 : 0;
    const sxPos = frac * innerSpan * 0.84;
    slotXs.push(sxPos);

    const cradle = makeMesh(`weapon_cradle_${i + 1}`, cradleGeo, matIron);
    cradle.position.set(sxPos, L.restBeamY, restBeamZ + 0.046 * S);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 4. Rear Crossbar, Diagonal X-Bracing & Back-3/4 Armory Details
  const rearBeamZ = evalRearZ(L.rearBeamY);
  const rearBeamGeo = makeRoundedBox(L.rackW - 0.04 * S, 0.082 * S, 0.068 * S, 0.012 * S, 2, smooth);
  const rearBeam = markNamedPart(makeMesh('rear_mid_beam', rearBeamGeo, matWoodDark));
  rearBeam.position.set(0, L.rearBeamY, rearBeamZ);
  animGroup.add(rearBeam);
  rearBeamGeo.dispose();

  // Diagonal X-brace struts on back frame for strong back_34 silhouette
  const rearLowY = L.skidH + 0.14 * S;
  const rearLowZ = evalRearZ(rearLowY);
  makeStrutBetween('rear_xbrace_1', [-L.postX + 0.04 * S, rearLowY, rearLowZ], [L.postX - 0.04 * S, L.rearBeamY, rearBeamZ], [0.026 * S, 0.026 * S], matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('rear_xbrace_2', [L.postX - 0.04 * S, rearLowY, rearLowZ], [-L.postX + 0.04 * S, L.rearBeamY, rearBeamZ], [0.026 * S, 0.026 * S], matWoodDark, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  const xHub = makeMesh('rear_xbrace_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, 0.056 * S, 0.012 * S, 1, 2.8)), matIron);
  xHub.position.set(0, (rearLowY + L.rearBeamY) * 0.5, (rearLowZ + rearBeamZ) * 0.5);
  animGroup.add(xHub);

  // Rear hanging iron tool hooks & coiled siege rope
  const hookGeo = makeTaperedTube([[0, 0.03 * S, 0], [0, -0.02 * S, -0.035 * S], [0, 0.015 * S, -0.052 * S]], 0.009 * S, 10, 8);
  for (const [hi, hx] of [[-1, -L.postX * 0.45], [1, L.postX * 0.45]]) {
    const hook = makeMesh(`rear_gear_hook_${hi < 0 ? 'r' : 'l'}`, hookGeo, matIron);
    hook.position.set(hx, L.rearBeamY - 0.01 * S, rearBeamZ - 0.032 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  const ropeCoilGeo = new THREE.TorusGeometry(0.095 * S, 0.022 * S, 8, 16);
  const ropeCoil = markNamedPart(makeMesh('rear_siege_rope', ropeCoilGeo, matLeather));
  ropeCoil.position.set(-L.postX * 0.45, L.rearBeamY - 0.11 * S, rearBeamZ - 0.062 * S);
  ropeCoil.rotation.y = 0.14;
  animGroup.add(ropeCoil);
  ropeCoilGeo.dispose();

  // 5. Hinged Iron Security Locking Bar (lever_pivot -> lever_open_offset)
  const lockPivotZ = evalFrontZ(L.lockPivotY) + 0.048 * S;
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.085 * S, 0.062 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`lock_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matIron);
    kn.position.set(sx * L.postX, L.lockPivotY, lockPivotZ - 0.028 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.lockPivotY, lockPivotZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.22, 0, 0] });

  const armLenZ = 0.145 * S;
  const sideArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.042 * S, armLenZ + 0.02 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sArm = makeMesh(`lock_bar_arm_${sx > 0 ? 'l' : 'r'}`, sideArmGeo, matIron);
    sArm.position.set(sx * L.postX, 0, armLenZ * 0.5);
    leverOffset.add(sArm);
  }
  sideArmGeo.dispose();

  const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rackW - 0.04 * S, 0.046 * S, 0.034 * S, 0.009 * S, 1, 2.8));
  const crossBar = markNamedPart(makeMesh('lock_crossbar', crossBarGeo, matIron));
  crossBar.position.set(0, 0, armLenZ);
  leverOffset.add(crossBar);
  crossBarGeo.dispose();

  // Right-side leather-wrapped lift handle on locking bar
  const handleBarGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.022 * S, 0.02 * S], [0.020 * S, 0.11 * S], [0.024 * S, 0.13 * S], [0, 0.135 * S]
  ], 10);
  const liftHandle = markNamedPart(makeMesh('lock_lift_handle', handleBarGeo, matLeather));
  liftHandle.rotation.z = -Math.PI * 0.5;
  liftHandle.position.set(L.postX + 0.015 * S, 0, armLenZ);
  leverOffset.add(liftHandle);
  handleBarGeo.dispose();

  // Center heraldic padlock escutcheon + glowing rune gem affordance
  const padlockGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.056 * S, 0.052 * S], [0.056 * S, 0.052 * S], [0.046 * S, -0.052 * S], [0, -0.078 * S], [-0.046 * S, -0.052 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
  ));
  const padlock = markNamedPart(makeMesh('lock_bar_padlock', padlockGeo, matBrass));
  padlock.position.set(0, -0.008 * S, armLenZ + 0.018 * S);
  leverOffset.add(padlock);
  padlockGeo.dispose();

  const lockGem = markNamedPart(makeMesh('lock_bar_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matGlow, false));
  lockGem.position.set(0, -0.006 * S, armLenZ + 0.036 * S);
  leverOffset.add(lockGem);

  // 6. Sculpted Siege Weapons (when hasSiegeArsenal === true)
  if (L.hasSiegeArsenal) {
    const leanRotX = Math.atan2((restBeamZ + 0.048 * S) - 0.11 * S, L.restBeamY - L.troughFloorY);

    for (let i = 0; i < L.slotCount; i++) {
      const wType = i % 5;
      const wGroup = makeGroup(`siege_weapon_slot_${i + 1}`);
      wGroup.position.set(slotXs[i], L.troughFloorY, 0.11 * S);
      wGroup.rotation.x = leanRotX + (rand() - 0.5) * 0.02;
      wGroup.rotation.z = (rand() - 0.5) * 0.035;
      animGroup.add(wGroup);

      const shaftLen = (wType === 1 ? 1.38 : wType === 3 ? 1.46 : 1.56) * S;
      const shaftGeo = makeTaperedTube(
        [[0, 0, 0], [0, shaftLen * 0.5, 0], [0, shaftLen, 0]],
        [L.rShaft * 0.92, L.rShaft, L.rShaft * 1.06], 10, 10
      );
      const shaft = makeMesh(`weapon_shaft_${i + 1}`, shaftGeo, matWoodDark);
      wGroup.add(shaft);
      shaftGeo.dispose();

      // Butt cap & leather grip wrap
      const buttGeo = makeLatheProfile([[0, 0], [L.rShaft * 1.15, 0.01 * S], [L.rShaft * 1.12, 0.06 * S], [0, 0.065 * S]], 8);
      const butt = makeMesh(`weapon_butt_${i + 1}`, buttGeo, matIron);
      wGroup.add(butt);
      buttGeo.dispose();

      const wrapGeo = wrapRibbonOnSurface(L.rShaft * 1.04, 0.24 * S, 0.56 * S, {
        turns: 5, samples: 36, thickness: 0.006 * S, width: 0.022 * S, profile: 'strap'
      });
      const wrap = makeMesh(`weapon_grip_${i + 1}`, wrapGeo, matLeather);
      wGroup.add(wrap);
      wrapGeo.dispose();

      // Brass upper collar
      const collarGeo = makeLatheProfile([
        [0, 0], [L.rShaft * 1.35, 0], [L.rShaft * 1.42, 0.035 * S], [L.rShaft * 1.35, 0.07 * S], [0, 0.07 * S]
      ], 10);
      const collar = makeMesh(`weapon_collar_${i + 1}`, collarGeo, matBrass);
      collar.position.set(0, shaftLen - 0.05 * S, 0);
      wGroup.add(collar);
      collarGeo.dispose();

      if (wType === 0) {
        // Siege Halberd: curved axe blade + rear fluke + top spear spike
        const axePts = [
          [0.015 * S, -0.09 * S], [0.135 * S, -0.115 * S], [0.165 * S, 0.0],
          [0.145 * S, 0.115 * S], [0.015 * S, 0.085 * S]
        ];
        const axeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(axePts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
        const axe = markNamedPart(makeMesh(`halberd_blade_${i + 1}`, axeGeo, matSteel));
        axe.position.set(0, shaftLen + 0.06 * S, 0);
        wGroup.add(axe);
        axeGeo.dispose();

        const flukePts = [[-0.015 * S, 0.04 * S], [-0.115 * S, 0.01 * S], [-0.095 * S, -0.045 * S], [-0.015 * S, -0.025 * S]];
        const flukeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flukePts, 0.016 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
        const fluke = makeMesh(`halberd_fluke_${i + 1}`, flukeGeo, matIron);
        fluke.position.set(0, shaftLen + 0.06 * S, 0);
        wGroup.add(fluke);
        flukeGeo.dispose();

        const spikeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.24 * S, 0.034 * S, 0.042 * S, 0.018 * S, 0.72));
        const spike = makeMesh(`halberd_spike_${i + 1}`, spikeGeo, matSteel);
        spike.position.set(0, shaftLen + 0.11 * S, 0);
        wGroup.add(spike);
        spikeGeo.dispose();
      } else if (wType === 1) {
        // Breaching Warhammer: faceted octagonal iron maul + rear beak spike
        const maulGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.115 * S, 0.115 * S, 0.018 * S, 1, 2.8));
        const maul = markNamedPart(makeMesh(`warhammer_head_${i + 1}`, maulGeo, matIron));
        maul.position.set(0.02 * S, shaftLen + 0.05 * S, 0);
        wGroup.add(maul);
        maulGeo.dispose();

        const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.128 * S, 0.128 * S, 0.010 * S, 1, 2.8));
        const band = makeMesh(`warhammer_band_${i + 1}`, bandGeo, matBrass);
        band.position.set(0.02 * S, shaftLen + 0.05 * S, 0);
        wGroup.add(band);
        bandGeo.dispose();

        const beakGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.14 * S, 0.036 * S, 0.042 * S, 0.026 * S, 0.65));
        const beak = makeMesh(`warhammer_spike_${i + 1}`, beakGeo, matSteel);
        beak.rotation.z = Math.PI * 0.5;
        beak.position.set(-0.08 * S, shaftLen + 0.05 * S, 0);
        wGroup.add(beak);
        beakGeo.dispose();
      } else if (wType === 2) {
        // Heavy Siege Glaive: broad diamond blade + crossbar lugs + crimson tassel
        const glaiveGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.38 * S, 0.055 * S, 0.072 * S, 0.020 * S, 0.68));
        const glaive = markNamedPart(makeMesh(`siege_glaive_blade_${i + 1}`, glaiveGeo, matSteel));
        glaive.position.set(0, shaftLen + 0.01 * S, 0);
        wGroup.add(glaive);
        glaiveGeo.dispose();

        const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.8));
        const lug = makeMesh(`siege_glaive_lug_${i + 1}`, lugGeo, matBrass);
        lug.position.set(0, shaftLen + 0.02 * S, 0);
        wGroup.add(lug);
        lugGeo.dispose();

        const tasselGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.015 * S], [0.018 * S, 0.11 * S], [0, 0.12 * S]], 8);
        const tassel = makeMesh(`siege_glaive_tassel_${i + 1}`, tasselGeo, matCloth);
        tassel.position.set(0.038 * S, shaftLen - 0.12 * S, 0);
        wGroup.add(tassel);
        tasselGeo.dispose();
      } else if (wType === 3) {
        // Bearded Siege Cleaver / Pole-Axe
        const cleaverPts = [
          [0.012 * S, -0.14 * S], [0.125 * S, -0.105 * S], [0.145 * S, 0.05 * S],
          [0.105 * S, 0.19 * S], [0.012 * S, 0.14 * S]
        ];
        const cleaverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cleaverPts, 0.018 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));
        const cleaver = markNamedPart(makeMesh(`siege_cleaver_blade_${i + 1}`, cleaverGeo, matSteel));
        cleaver.position.set(0, shaftLen + 0.08 * S, 0);
        wGroup.add(cleaver);
        cleaverGeo.dispose();
      } else {
        // 6-Flanged Siege Mace
        const coreGeo = makeLatheProfile([[0, 0], [0.042 * S, 0.03 * S], [0.046 * S, 0.12 * S], [0.024 * S, 0.18 * S], [0, 0.22 * S]], 10);
        const core = markNamedPart(makeMesh(`flanged_mace_core_${i + 1}`, coreGeo, matIron));
        core.position.set(0, shaftLen + 0.01 * S, 0);
        wGroup.add(core);
        coreGeo.dispose();

        const flangePts = [[0.022 * S, 0], [0.078 * S, 0.04 * S], [0.072 * S, 0.13 * S], [0.022 * S, 0.17 * S]];
        const flangeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flangePts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }));
        for (let f = 0; f < 6; f++) {
          const fl = makeMesh(`mace_flange_${i + 1}_${f + 1}`, flangeGeo, matSteel);
          fl.position.set(0, shaftLen + 0.01 * S, 0);
          fl.rotation.y = (f * Math.PI) / 3;
          wGroup.add(fl);
        }
        flangeGeo.dispose();
      }
    }
  }

  // 7. Asymmetric Left Focal Accent (-X): Iron-Banded Ballista Bolt Tub
  const tubX = -(L.rackW * 0.5 + L.rTub + 0.045 * S);
  const tubZ = 0.04 * S;
  const tubGeo = makeLatheProfile([
    [0, 0], [L.rTub * 0.88, 0], [L.rTub, L.tubH * 0.52], [L.rTub * 0.94, L.tubH],
    [L.rTub * 0.78, L.tubH], [L.rTub * 0.72, 0.06 * S], [0, 0.06 * S]
  ], 14);
  const boltTub = markNamedPart(makeMesh('ballista_bolt_tub', tubGeo, matWoodDark));
  boltTub.position.set(tubX, 0, tubZ);
  animGroup.add(boltTub);
  tubGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rTub * 0.97, 0.011 * S, 8, 16);
  for (const [hi, hy] of [[1, 0.11 * S], [2, L.tubH - 0.08 * S]]) {
    const hoop = makeMesh(`bolt_tub_hoop_${hi}`, hoopGeo, matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(tubX, hy, tubZ);
    animGroup.add(hoop);
  }
  hoopGeo.dispose();

  // Iron tie bracket anchoring tub to left floor skid
  makeStrutBetween('bolt_tub_tie_strap', [-L.postX, L.skidH * 0.65, tubZ], [tubX + L.rTub * 0.75, 0.11 * S, tubZ], [0.014 * S, 0.014 * S], matIron, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  if (L.hasSiegeArsenal) {
    const boltShaftGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.72 * S], [0, 0.72 * S]], 8);
    const boltHeadGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.15 * S, 0.028 * S, 0.036 * S, 0.020 * S, 0.7));
    const boltOffsets = [[-0.036, 0.02, 0.06, -0.04], [0.038, -0.02, -0.05, 0.06], [0.0, 0.038, 0.04, 0.05]];
    for (let b = 0; b < boltOffsets.length; b++) {
      const [bx, bz, rx, rz] = boltOffsets[b];
      const bGrp = makeGroup(`ballista_bolt_${b + 1}`);
      bGrp.position.set(tubX + bx * S, 0.06 * S, tubZ + bz * S);
      bGrp.rotation.set(rx, b * 0.8, rz);
      animGroup.add(bGrp);

      const bs = makeMesh(`ballista_bolt_shaft_${b + 1}`, boltShaftGeo, matWood);
      bGrp.add(bs);
      const bh = makeMesh(`ballista_bolt_head_${b + 1}`, boltHeadGeo, matSteel);
      bh.position.set(0, 0.70 * S, 0);
      bGrp.add(bh);
    }
    boltShaftGeo.dispose();
    boltHeadGeo.dispose();
  }

  // 8. Asymmetric Right Focal Accent (+X): Forged Iron Scroll Arm & Hanging Lantern
  const lanternBaseY = 1.40 * S;
  const lanternArmX = L.postX + 0.03 * S;
  const lanternX = L.postX + 0.24 * S;
  const scrollPts = [
    [lanternArmX, lanternBaseY - 0.10 * S, L.zTop],
    [lanternArmX + 0.08 * S, lanternBaseY + 0.02 * S, L.zTop],
    [lanternX, lanternBaseY + 0.04 * S, L.zTop],
    [lanternX, lanternBaseY - 0.02 * S, L.zTop]
  ];
  const scrollGeo = makeTaperedTube(scrollPts, [0.016 * S, 0.013 * S, 0.011 * S, 0.010 * S], 12, 8);
  const scrollArm = markNamedPart(makeMesh('lantern_scroll_arm', scrollGeo, matIron));
  animGroup.add(scrollArm);
  scrollGeo.dispose();

  const lanternGroup = makeGroup('armory_lantern');
  lanternGroup.position.set(lanternX, lanternBaseY - 0.04 * S, L.zTop);
  animGroup.add(lanternGroup);

  const lCapGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.082 * S, 0.032 * S], [0.036 * S, 0.072 * S], [0.022 * S, 0.092 * S], [0, 0.098 * S]
  ], 8);
  const lCap = makeMesh('lantern_hood', lCapGeo, matIron);
  lCap.position.set(0, -0.07 * S, 0);
  lanternGroup.add(lCap);
  lCapGeo.dispose();

  const lBaseGeo = makeLatheProfile([
    [0, 0], [0.045 * S, 0], [0.078 * S, 0.028 * S], [0.086 * S, 0.045 * S], [0, 0.045 * S]
  ], 8);
  const lBase = makeMesh('lantern_base', lBaseGeo, matIron);
  lBase.position.set(0, -0.275 * S, 0);
  lanternGroup.add(lBase);
  lBaseGeo.dispose();

  const lGlassGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.076 * S, 0.165 * S], [0, 0.165 * S]
  ], 8);
  const lGlass = makeMesh('lantern_glass', lGlassGeo, matGlass, false);
  lGlass.position.set(0, -0.232 * S, 0);
  lanternGroup.add(lGlass);
  lGlassGeo.dispose();

  const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const lCore = markNamedPart(makeMesh('lantern_flame_core', lCoreGeo, matGlow, false));
  lCore.position.set(0, -0.155 * S, 0);
  lCore.scale.set(0.85, 1.35, 0.85);
  lanternGroup.add(lCore);
  lCoreGeo.dispose();

  for (let m = 0; m < 4; m++) {
    const ang = (m * Math.PI) * 0.5 + Math.PI * 0.25;
    const mx = Math.cos(ang) * 0.074 * S;
    const mz = Math.sin(ang) * 0.074 * S;
    makeStrutBetween(`lantern_mullion_${m + 1}`, [mx, -0.235 * S, mz], [mx * 1.08, -0.068 * S, mz * 1.08], 0.007 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup });
  }

  rivetGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.troughFloorY + 0.02 * S, 0.06 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.rackH + 0.005 * S, L.zTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  for (let i = 0; i < Math.min(3, slotXs.length); i++) {
    addSocket(`slot_${i + 1}`, animGroup, [slotXs[i], L.restBeamY, restBeamZ + 0.055 * S], [0, 0, 0], {
      accepts: ['weapon_melee', 'weapon_ranged', 'tool']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_siege_rack',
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