// Asset: arena_quiver_stand | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi arena quiver & arrow rack with recessed timber trough,
// forged iron framing, leather quivers with fletched arrows, heraldic emblem, and optional arena lantern.

export const meta = {
  id: 'arena_quiver_stand',
  name: 'Arena Quiver Stand',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'ammo_refill_station', 'weapon_rack', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arena', 'quiver', 'arrows', 'rack', 'archery', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    quiver_slot: 'Primary center quiver bay for swapping or picking up an arena quiver',
    top_stack: 'Top center of the header beam for banners, trophies, or small arena props',
    slot_1: 'Right-side forged iron bow hook for hanging a recurve bow or buckler'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'colosseum_oak',
      options: ['colosseum_oak', 'obsidian_iron', 'royal_guild']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.35,
      step: 0.05
    },
    quiverCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasArenaLantern: {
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
      label: 'Colosseum Oak Rack',
      values: { colorway: 'colosseum_oak', accentColor: '', standWidth: 1.05, quiverCount: 3, hasArenaLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Stand',
      values: { colorway: 'obsidian_iron', accentColor: '', standWidth: 0.80, quiverCount: 2, hasArenaLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Armory',
      values: { colorway: 'royal_guild', accentColor: '', standWidth: 1.35, quiverCount: 4, hasArenaLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon',
      values: { colorway: 'obsidian_iron', accentColor: '#00E5FF', standWidth: 1.10, quiverCount: 3, hasArenaLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Quad-Quiver Rack',
      values: { colorway: 'royal_guild', accentColor: '#FF9E2C', standWidth: 1.25, quiverCount: 4, hasArenaLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_archery_target',
    'gladiator_weapon_rack',
    'iron_arena_brazier',
    'bundled_arrow_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['colosseum_oak', 'obsidian_iron', 'royal_guild'], 'colosseum_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standWidth = clamp(options.standWidth, 0.80, 1.35, 1.05);
  const quiverCount = clampInt(options.quiverCount, 2, 4, 3);
  const hasArenaLantern = options.hasArenaLantern !== undefined ? Boolean(options.hasArenaLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standWidth, quiverCount, hasArenaLantern, nightMode, scale: scaleVal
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
    colosseum_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      leather: '#6B3E26',
      iron: '#3A414A',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      fletch: '#C93B4B',
      glow: '#FF9E2C'
    },
    obsidian_iron: {
      wood: '#5C4A3D',
      woodDark: '#3E322B',
      leather: '#4A332A',
      iron: '#2E343D',
      brass: '#9EA8B5',
      steel: '#C7D3DF',
      fletch: '#2F6FD6',
      glow: '#00E5FF'
    },
    royal_guild: {
      wood: '#7E4E2D',
      woodDark: '#53301A',
      leather: '#5A3122',
      iron: '#3B424D',
      brass: '#E2B44B',
      steel: '#C2CEDB',
      fletch: '#3B8C5A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.colosseum_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalW = standWidth * S;
  const baseD = 0.50 * S;
  const footH = 0.036 * S;
  const plinthH = 0.068 * S;
  const troughY = footH + plinthH;
  const troughH = 0.13 * S;
  const troughD = 0.34 * S;
  const postW = 0.088 * S;
  const postD = 0.096 * S;
  const postH = 1.24 * S;
  const postHalfSpan = totalW * 0.5 - postW * 0.5 - 0.035 * S;
  const innerW = postHalfSpan * 2 - postW;
  const troughW = innerW + 0.024 * S;
  const midBarY = troughY + 0.52 * S;
  const headerY = footH + plinthH + postH - 0.075 * S;
  const headerH = 0.135 * S;
  const headerW = totalW + 0.09 * S;
  const headerD = postD + 0.036 * S;
  const rQuiverTop = Math.min(0.088 * S, (innerW - 0.06 * S) / (quiverCount * 2.38));
  const rQuiverBot = rQuiverTop * 0.78;
  const quiverH = 0.56 * S;
  const quiverBaseY = troughY + troughH * 0.32;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, totalW, baseD, footH, plinthH, troughY, troughH, troughD, troughW,
    postW, postD, postH, postHalfSpan, innerW,
    midBarY, headerY, headerH, headerW, headerD,
    rQuiverTop, rQuiverBot, quiverH, quiverBaseY, smooth,
    quiverCount, hasArenaLantern
  });

  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_stand_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, weathering: 'subtle'
  });
  const matLeather = makeMat('mat_quiver_leather', 'primary_surface', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matIron = makeMat('mat_stand_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_stand_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_arrow_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFletch = makeMat('mat_fletch_cloth', 'cloth_accent', {
    color: pal.fletch, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10, transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_arena_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.colosseum_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_wood_dark) matByName.mat_stand_wood_dark.color.set(p.woodDark);
    if (matByName.mat_quiver_leather) matByName.mat_quiver_leather.color.set(p.leather);
    if (matByName.mat_stand_iron) matByName.mat_stand_iron.color.set(p.iron);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.brass);
    if (matByName.mat_arrow_steel) matByName.mat_arrow_steel.color.set(p.steel);
    if (matByName.mat_fletch_cloth) matByName.mat_fletch_cloth.color.set(p.fletch);
    if (matByName.mat_arena_glow) {
      matByName.mat_arena_glow.color.set(gHex);
      setDayEmissive(matByName.mat_arena_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_arena_glow, gHex, 1.45);
    }
  });

  // 1. Primary Plinth, Sled Feet & Recessed Quiver Trough
  const plinthGeo = makeRoundedBox(L.totalW, L.plinthH, L.baseD, 0.016 * S, 2, L.smooth, 0.96);
  const plinthMesh = markNamedPart(makeMesh('stand_plinth_base', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, L.baseD + 0.036 * S, 0.014 * S, 2, 2.5));
  const cornerShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.plinthH + 0.018 * S, 0.064 * S, 0.010 * S, 1, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const sledFoot = makeMesh(`stand_sled_foot_${tagX}`, footGeo, matIron);
    sledFoot.position.set(sx * (L.totalW * 0.5 - 0.075 * S), L.footH * 0.5 + 0.004 * S, 0);
    animGroup.add(sledFoot);

    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      const shoe = makeMesh(`stand_corner_shoe_${tagX}_${tagZ}`, cornerShoeGeo, matIron);
      shoe.position.set(sx * (L.totalW * 0.5 - 0.022 * S), L.footH + L.plinthH * 0.5, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(shoe);

      const rivet = makeMesh(`stand_plinth_rivet_${tagX}_${tagZ}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.totalW * 0.5 - 0.020 * S), L.footH + L.plinthH * 0.62, sz * (L.baseD * 0.5 + 0.012 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerShoeGeo.dispose();

  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.032 * S, L.troughH * 0.68, 0.010 * S, { upAxis: '+y' });
  const troughMesh = markNamedPart(makeMesh('quiver_trough_box', troughGeo, matWood));
  troughMesh.position.set(0, L.troughY + L.troughH * 0.5 - 0.008 * S, 0);
  animGroup.add(troughMesh);
  troughGeo.dispose();

  const troughStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.troughW + 0.016 * S, 0.024 * S, L.troughD + 0.016 * S, 0.006 * S, 1, 2.8));
  const troughStrap = makeMesh('trough_iron_band', troughStrapGeo, matIron);
  troughStrap.position.set(0, L.troughY + L.troughH * 0.52, 0);
  animGroup.add(troughStrap);
  troughStrapGeo.dispose();

  // 2. Twin Upright Timber Posts, Finials, Crossbar & Arched Header Beam
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, L.smooth, 0.94);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.044 * S, L.postD + 0.022 * S, 0.009 * S, 1, 2.8));
  const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.052 * S, 0],
    [0.056 * S, 0.024 * S],
    [0.034 * S, 0.045 * S],
    [0.042 * S, 0.072 * S],
    [0.018 * S, 0.115 * S],
    [0, 0.145 * S]
  ], lodSeg(12, 8)));

  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfSpan;
    const post = markNamedPart(makeMesh(`stand_post_${tagX}`, postGeo, matWood));
    post.position.set(px, L.troughY + L.postH * 0.5 - 0.015 * S, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`post_bot_collar_${tagX}`, collarGeo, matIron);
    botCollar.position.set(px, L.troughY + 0.042 * S, 0);
    animGroup.add(botCollar);

    const midCollar = makeMesh(`post_mid_collar_${tagX}`, collarGeo, matIron);
    midCollar.position.set(px, L.midBarY, 0);
    animGroup.add(midCollar);

    const finial = markNamedPart(makeMesh(`post_finial_${tagX}`, finialGeo, matBrass));
    finial.position.set(px, L.headerY + L.headerH * 0.5 - 0.006 * S, 0);
    animGroup.add(finial);

    // Front & rear angled knee braces anchoring posts into the plinth
    for (const sz of [-1, 1]) {
      const tagZ = sz > 0 ? 'f' : 'b';
      makeStrutBetween(
        `post_knee_brace_${tagX}_${tagZ}`,
        [px, L.troughY + 0.012 * S, sz * (L.baseD * 0.5 - 0.068 * S)],
        [px, L.troughY + 0.28 * S, sz * (L.postD * 0.35)],
        [0.022 * S, 0.019 * S],
        matWoodDark,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  postGeo.dispose();
  collarGeo.dispose();
  finialGeo.dispose();

  // Mid retaining crossbar (front & rear iron rails cradling quivers)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.036 * S, 0.036 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const frontRail = markNamedPart(makeMesh('mid_retaining_rail_f', railGeo, matIron));
  frontRail.position.set(0, L.midBarY, L.rQuiverTop + 0.022 * S);
  animGroup.add(frontRail);

  const rearRail = markNamedPart(makeMesh('mid_retaining_rail_b', railGeo, matIron));
  rearRail.position.set(0, L.midBarY, -(L.rQuiverTop + 0.022 * S));
  animGroup.add(rearRail);
  railGeo.dispose();

  // Side tie bars connecting front & rear rails to posts
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfSpan;
    makeStrutBetween(
      `mid_rail_tie_${tagX}`,
      [px, L.midBarY, -(L.rQuiverTop + 0.022 * S)],
      [px, L.midBarY, L.rQuiverTop + 0.022 * S],
      0.018 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Rear structural X-bracing + iron center boss (back_34 craftsmanship)
  const backZ = -(L.postD * 0.5 + 0.014 * S);
  makeStrutBetween(
    'rear_xbrace_a',
    [-L.postHalfSpan, L.troughY + 0.16 * S, backZ],
    [L.postHalfSpan, L.headerY - 0.10 * S, backZ],
    0.019 * S,
    matWoodDark,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'rear_xbrace_b',
    [L.postHalfSpan, L.troughY + 0.16 * S, backZ - 0.014 * S],
    [-L.postHalfSpan, L.headerY - 0.10 * S, backZ - 0.014 * S],
    0.019 * S,
    matWoodDark,
    { embed: 0.020 * S, radialSeg: 8, parent: animGroup }
  );

  const rearBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.028 * S, 0.012 * S, 1, 2.8));
  const rearBoss = markNamedPart(makeMesh('rear_xbrace_iron_plate', rearBossGeo, matIron));
  rearBoss.position.set(0, (L.troughY + 0.16 * S + L.headerY - 0.10 * S) * 0.5, backZ - 0.008 * S);
  rearBoss.rotation.z = Math.PI * 0.25;
  animGroup.add(rearBoss);
  rearBossGeo.dispose();

  const rearRivet = makeMesh('rear_xbrace_rivet', rivetGeo, matBrass);
  rearRivet.position.set(0, rearBoss.position.y, backZ - 0.024 * S);
  animGroup.add(rearRivet);

  // Upper Crowned Header Beam + End Caps
  const headerGeo = makeRoundedBox(L.headerW, L.headerH, L.headerD, 0.018 * S, 2, L.smooth, 1.04);
  const headerMesh = markNamedPart(makeMesh('stand_header_beam', headerGeo, matWoodDark));
  headerMesh.position.set(0, L.headerY, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.headerH + 0.018 * S, L.headerD + 0.018 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const tagX = sx > 0 ? 'l' : 'r';
    const endCap = makeMesh(`header_end_cap_${tagX}`, capGeo, matIron);
    endCap.position.set(sx * (L.headerW * 0.5 - 0.016 * S), L.headerY, 0);
    animGroup.add(endCap);

    for (const sz of [-1, 1]) {
      const hRivet = makeMesh(`header_rivet_${tagX}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      hRivet.position.set(sx * (L.postHalfSpan), L.headerY, sz * (L.headerD * 0.5 + 0.008 * S));
      animGroup.add(hRivet);
    }
  }
  capGeo.dispose();

  // 3. Front Heraldic Arena Shield Crest + Canvas Decal
  const shieldPts = [
    [-0.105 * S, 0.095 * S],
    [0.105 * S, 0.095 * S],
    [0.100 * S, -0.020 * S],
    [0, -0.115 * S],
    [-0.100 * S, -0.020 * S]
  ];
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.028 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const shieldMesh = markNamedPart(makeMesh('arena_crest_shield', shieldGeo, matBrass));
  shieldMesh.position.set(0, L.headerY - 0.012 * S, L.headerD * 0.5 + 0.014 * S);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const matArenaDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.45;
    ctx2d.fillStyle = '#2B211A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E2B44B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    // Target rings
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();

    // Crossed arrows emblem
    ctx2d.strokeStyle = '#F6E7C8';
    ctx2d.lineWidth = 9;
    ctx2d.lineCap = 'round';
    for (const ang of [-Math.PI * 0.25, Math.PI * 0.25]) {
      ctx2d.save();
      ctx2d.translate(cx, cy);
      ctx2d.rotate(ang);
      ctx2d.beginPath();
      ctx2d.moveTo(0, rad * 0.62);
      ctx2d.lineTo(0, -rad * 0.62);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E2B44B';
      ctx2d.beginPath();
      ctx2d.moveTo(0, -rad * 0.72);
      ctx2d.lineTo(-14, -rad * 0.45);
      ctx2d.lineTo(14, -rad * 0.45);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ARENA', cx, cy + rad * 0.66, rad * 1.15);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.22, clipCircle: true });

  mountSurfaceDecal('arena_crest_emblem', shieldMesh, matArenaDecal, [0.145 * S, 0.145 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Quiver Bays, Leather Quivers & Clustered Fletched Arrows
  const quiverProfile = [
    [0, 0],
    [L.rQuiverBot, 0],
    [L.rQuiverBot * 1.04, 0.04 * S],
    [L.rQuiverBot * 0.96, L.quiverH * 0.38],
    [L.rQuiverTop * 0.96, L.quiverH * 0.84],
    [L.rQuiverTop * 1.10, L.quiverH * 0.92],
    [L.rQuiverTop * 1.08, L.quiverH],
    [L.rQuiverTop * 0.84, L.quiverH],
    [L.rQuiverTop * 0.80, L.quiverH * 0.78],
    [0, L.quiverH * 0.76]
  ];
  const quiverGeo = makeLatheProfile(quiverProfile, lodSeg(16, 10));
  const quiverBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rQuiverBot * 0.98, 0],
    [L.rQuiverBot * 1.10, 0.006 * S],
    [L.rQuiverBot * 1.10, 0.042 * S],
    [L.rQuiverBot * 0.98, 0.048 * S]
  ], lodSeg(16, 10)));
  const shaftGeo = new THREE.CylinderGeometry(0.0065 * S, 0.0065 * S, 0.44 * S, 6);
  const fletchGeo = makeBeveledExtrude([
    [0, 0],
    [0.026 * S, 0.014 * S],
    [0.022 * S, 0.082 * S],
    [0, 0.095 * S]
  ], 0.004 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
  const nockGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.032 * S, L.rQuiverTop * 2 + 0.044 * S, 0.005 * S, 1, 2.8));

  const usableSpan = L.innerW - L.rQuiverTop * 2 - 0.05 * S;
  for (let i = 0; i < L.quiverCount; i++) {
    const t = L.quiverCount === 1 ? 0.5 : i / (L.quiverCount - 1);
    const qx = (t - 0.5) * usableSpan;
    const tiltZ = (rand() - 0.5) * 0.06;
    const tiltX = 0.04 + (rand() - 0.5) * 0.04;

    const qMesh = markNamedPart(makeMesh(`arena_quiver_${i + 1}`, quiverGeo, matLeather));
    qMesh.position.set(qx, L.quiverBaseY, 0);
    qMesh.rotation.set(tiltX, 0, tiltZ);
    animGroup.add(qMesh);

    const bandLow = makeMesh(`quiver_band_low_${i + 1}`, quiverBandGeo, matBrass);
    bandLow.position.set(0, L.quiverH * 0.22, 0);
    qMesh.add(bandLow);

    const bandHigh = makeMesh(`quiver_band_high_${i + 1}`, quiverBandGeo, matIron);
    bandHigh.position.set(0, L.quiverH * 0.72, 0);
    bandHigh.scale.set(1.14, 1.0, 1.14);
    qMesh.add(bandHigh);

    // Side leather carry strap loop on rear-flank of each quiver
    const strapPts = [
      [0, L.quiverH * 0.80, -L.rQuiverTop * 0.95],
      [0, L.quiverH * 0.58, -L.rQuiverTop * 1.48],
      [0, L.quiverH * 0.32, -L.rQuiverTop * 1.32],
      [0, L.quiverH * 0.22, -L.rQuiverBot * 0.96]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 0.42 });
    const strapMesh = makeMesh(`quiver_strap_${i + 1}`, strapGeo, matWoodDark);
    qMesh.add(strapMesh);
    strapGeo.dispose();

    // Cluster of 4 fletched arrows rising out of each quiver
    const arrowOffsets = [
      [-0.36, -0.22, 0.08, 0.05],
      [0.34, -0.18, -0.07, 0.06],
      [-0.14, 0.34, 0.04, -0.08],
      [0.22, 0.26, -0.06, -0.05]
    ];
    for (let a = 0; a < arrowOffsets.length; a++) {
      const [ox, oz, rx, rz] = arrowOffsets[a];
      const arrowY = L.quiverH * 0.76 + (a % 2) * 0.028 * S;
      const shaft = makeMesh(`quiver_${i + 1}_arrow_${a + 1}`, shaftGeo, matWood);
      shaft.position.set(ox * L.rQuiverTop, arrowY + 0.14 * S, oz * L.rQuiverTop);
      shaft.rotation.set(rx + (rand() - 0.5) * 0.04, a * 1.1, rz + (rand() - 0.5) * 0.04);
      qMesh.add(shaft);

      const nock = makeMesh(`quiver_${i + 1}_nock_${a + 1}`, nockGeo, a === 0 ? matSteel : matBrass);
      nock.position.set(0, 0.22 * S, 0);
      shaft.add(nock);

      for (let v = 0; v < 2; v++) {
        const vane = makeMesh(`quiver_${i + 1}_fletch_${a + 1}_${v + 1}`, fletchGeo, matFletch);
        vane.position.set(0, 0.11 * S, 0);
        vane.rotation.y = v * Math.PI + a * 0.45;
        shaft.add(vane);
      }
    }

    // Iron divider cleat between adjacent quivers
    if (i < L.quiverCount - 1) {
      const nextT = (i + 1) / (L.quiverCount - 1);
      const midX = ((t + nextT) * 0.5 - 0.5) * usableSpan;
      const divider = makeMesh(`quiver_divider_${i + 1}`, dividerGeo, matIron);
      divider.position.set(midX, L.midBarY, 0);
      animGroup.add(divider);
    }
  }
  quiverGeo.dispose();
  quiverBandGeo.dispose();
  shaftGeo.dispose();
  fletchGeo.dispose();
  nockGeo.dispose();
  dividerGeo.dispose();

  // 5. Macro Asymmetry: Right-Side Forged Bow Hook & Coiled Spare Bowstring
  const hookBaseX = -L.postHalfSpan - L.postW * 0.5;
  const hookY = L.midBarY + 0.24 * S;
  const hookPts = [
    [hookBaseX + 0.015 * S, hookY, 0],
    [hookBaseX - 0.075 * S, hookY - 0.010 * S, 0],
    [hookBaseX - 0.115 * S, hookY + 0.032 * S, 0],
    [hookBaseX - 0.105 * S, hookY + 0.068 * S, 0]
  ];
  const hookGeo = bakeConvexEdgeHighlight(makeTaperedTube(hookPts, [0.016 * S, 0.013 * S, 0.011 * S, 0.008 * S], 10, 8));
  const hookMesh = markNamedPart(makeMesh('side_bow_hook_r', hookGeo, matIron));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const coilGeo = new THREE.TorusGeometry(0.062 * S, 0.010 * S, 8, 16);
  const coilMesh = markNamedPart(makeMesh('spare_bowstring_coil', coilGeo, matBrass));
  coilMesh.position.set(hookBaseX - 0.076 * S, hookY - 0.056 * S, 0);
  coilMesh.rotation.y = Math.PI * 0.5;
  coilMesh.rotation.x = 0.14;
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 6. Optional Structure Feature: Left-Side Cantilevered Arena Lantern
  if (L.hasArenaLantern) {
    const armStartX = L.postHalfSpan + L.postW * 0.42;
    const armY = L.headerY - 0.018 * S;
    const lanternX = L.postHalfSpan + 0.23 * S;
    const lanternTopY = armY - 0.045 * S;
    const lanternH = 0.21 * S;
    const lanternCenterY = lanternTopY - lanternH * 0.52;

    makeStrutBetween(
      'lantern_arm_top',
      [armStartX, armY, 0],
      [lanternX + 0.025 * S, armY, 0],
      0.015 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_arm_brace',
      [armStartX, armY - 0.15 * S, 0],
      [lanternX - 0.04 * S, armY, 0],
      0.012 * S,
      matIron,
      { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'lantern_chain_link',
      [lanternX, armY, 0],
      [lanternX, lanternTopY, 0],
      0.009 * S,
      matBrass,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.074 * S, 0.028 * S],
      [0.036 * S, 0.058 * S],
      [0, 0.072 * S]
    ], 8));
    const lCap = markNamedPart(makeMesh('arena_lantern_cap', lCapGeo, matIron));
    lCap.position.set(lanternX, lanternTopY - 0.025 * S, 0);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.078 * S, 0.028 * S],
      [0, 0.034 * S]
    ], 8));
    const lBase = makeMesh('arena_lantern_base', lBaseGeo, matIron);
    lBase.position.set(lanternX, lanternCenterY - lanternH * 0.48, 0);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = makeLatheProfile([
      [0, 0],
      [0.058 * S, 0],
      [0.066 * S, lanternH * 0.5],
      [0.060 * S, lanternH * 0.85],
      [0, lanternH * 0.85]
    ], 8);
    const lGlass = markNamedPart(makeMesh('arena_lantern_glass', lGlassGeo, matGlass, false));
    lGlass.position.set(lanternX, lanternCenterY - lanternH * 0.36, 0);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const lCore = markNamedPart(makeMesh('arena_lantern_core', lCoreGeo, matGlow, false));
    lCore.position.set(lanternX, lanternCenterY + 0.008 * S, 0);
    lCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(lCore);
    lCoreGeo.dispose();

    for (let r = 0; r < 4; r++) {
      const ang = r * Math.PI * 0.5 + Math.PI * 0.25;
      const rx = Math.cos(ang) * 0.068 * S;
      const rz = Math.sin(ang) * 0.068 * S;
      makeStrutBetween(
        `lantern_cage_rib_${r + 1}`,
        [lanternX + rx, lanternCenterY - lanternH * 0.36, rz],
        [lanternX + rx, lanternTopY - 0.022 * S, rz],
        0.006 * S,
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  rivetGeo.dispose();

  // 7. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('quiver_slot', animGroup, [0, L.quiverBaseY + L.quiverH * 0.5, 0], [0, 0, 0], {
    accepts: ['ammo_quiver', 'weapon_ranged', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.headerY + L.headerH * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hookBaseX - 0.092 * S, hookY + 0.015 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['weapon_ranged', 'ammo_quiver', 'shield']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_quiver_stand',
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