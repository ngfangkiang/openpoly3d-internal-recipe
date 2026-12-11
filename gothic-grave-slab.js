// Asset: gothic_grave_slab | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Stepped Victorian gothic ledger grave slab with pointed-arch headstone, wrought-iron perimeter railing, and asymmetric vigil lantern & candles.
export const meta = {
  id: 'gothic_grave_slab',
  name: 'Gothic Grave Slab',
  pack: 'victorian_gothic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['gothic', 'victorian', 'grave', 'tomb', 'cemetery', 'stone', 'monument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Ground-level offering spot in front of the grave slab foot',
    top_stack: 'Center surface of the ledger slab for flowers, skulls, or relics',
    roof_mount: 'Apex of the gothic headstone for raven perches or ethereal VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_granite',
      options: ['weathered_granite', 'obsidian_crypt', 'mossy_limestone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabLength: {
      type: 'number',
      group: 'proportion',
      default: 2.10,
      min: 1.70,
      max: 2.50,
      step: 0.10
    },
    hasIronRailing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVigilLantern: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Ledger Tomb',
      values: { colorway: 'weathered_granite', accentColor: '', slabLength: 2.10, hasIronRailing: true, hasVigilLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Humble Bare Slab',
      values: { colorway: 'mossy_limestone', accentColor: '', slabLength: 1.70, hasIronRailing: false, hasVigilLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Baron Monument',
      values: { colorway: 'obsidian_crypt', accentColor: '', slabLength: 2.50, hasIronRailing: true, hasVigilLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Vigil Grave',
      values: { colorway: 'obsidian_crypt', accentColor: '#00E5FF', slabLength: 2.20, hasIronRailing: true, hasVigilLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Lantern Memorial',
      values: { colorway: 'mossy_limestone', accentColor: '#FF9E2C', slabLength: 2.00, hasIronRailing: false, hasVigilLantern: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gothic_iron_cemetery_gate',
    'victorian_stone_mausoleum',
    'wrought_iron_street_lamp',
    'weathered_gargoyle_plinth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_granite', 'obsidian_crypt', 'mossy_limestone'], 'weathered_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabLength = clamp(options.slabLength, 1.70, 2.50, 2.10);
  const hasIronRailing = options.hasIronRailing !== undefined ? Boolean(options.hasIronRailing) : true;
  const hasVigilLantern = options.hasVigilLantern !== undefined ? Boolean(options.hasVigilLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabLength, hasIronRailing, hasVigilLantern, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    weathered_granite: {
      stone: '#7A828E', trim: '#5B626E', turf: '#3D483C', moss: '#4E7A44',
      iron: '#2F353E', brass: '#B8924A', wax: '#EFE7D6', glow: '#FF9E2C'
    },
    obsidian_crypt: {
      stone: '#484E5A', trim: '#323742', turf: '#2D3438', moss: '#3B6648',
      iron: '#242930', brass: '#C79B4B', wax: '#E8DFCF', glow: '#00E5FF'
    },
    mossy_limestone: {
      stone: '#9A9688', trim: '#787568', turf: '#45543E', moss: '#5C8F46',
      iron: '#3A3E42', brass: '#C29A52', wax: '#F4ECDC', glow: '#FFB347'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const turfW = 1.64 * S;
  const turfH = 0.12 * S;
  const turfD = (slabLength + 0.56) * S;
  const plinthLowW = 1.40 * S;
  const plinthLowH = 0.11 * S;
  const plinthLowD = (slabLength + 0.34) * S;
  const plinthLowTopY = turfH + plinthLowH - 0.015 * S;
  const plinthUpW = 1.12 * S;
  const plinthUpH = 0.10 * S;
  const plinthUpD = (slabLength + 0.08) * S;
  const plinthUpTopY = plinthLowTopY + plinthUpH - 0.012 * S;
  const slabW = 0.96 * S;
  const slabH = 0.13 * S;
  const slabD = slabLength * 0.80 * S;
  const slabCenterZ = 0.11 * S;
  const slabTopY = plinthUpTopY + slabH - 0.012 * S;
  const headstoneW = 0.88 * S;
  const headstoneH = 0.94 * S;
  const headstoneD = 0.18 * S;
  const headstoneZ = -plinthUpD * 0.5 + 0.16 * S;
  const headstoneBaseY = plinthUpTopY - 0.02 * S;
  const headstoneTopY = headstoneBaseY + headstoneH;
  const cornerX = plinthLowW * 0.5 - 0.08 * S;
  const cornerZ = plinthLowD * 0.5 - 0.08 * S;
  const postH = 0.44 * S;
  const postTopY = plinthLowTopY + postH - 0.015 * S;

  const L = strictLayout({
    S, turfW, turfH, turfD,
    plinthLowW, plinthLowH, plinthLowD, plinthLowTopY,
    plinthUpW, plinthUpH, plinthUpD, plinthUpTopY,
    slabW, slabH, slabD, slabCenterZ, slabTopY,
    headstoneW, headstoneH, headstoneD, headstoneZ, headstoneBaseY, headstoneTopY,
    cornerX, cornerZ, postH, postTopY,
    smooth: roleProfile.smoothness || 2.45
  });

  const matStone = makeMat('mat_grave_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_grave_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04, microKind: 'stone', weathering: 'subtle'
  });
  const matTurf = makeMat('mat_grave_turf', 'primary_surface', {
    color: pal.turf, roughness: 0.90, metalness: 0.02, microKind: 'stone'
  });
  const matMoss = makeMat('mat_grave_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matIron = makeMat('mat_grave_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_grave_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_grave_wax', 'organic_skin', {
    color: pal.wax, roughness: 0.44, metalness: 0.02
  });
  const matGlass = makeMat('mat_grave_glass', 'glass_clear', {
    color: '#A9D6EC', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_grave_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_granite;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grave_stone) matByName.mat_grave_stone.color.set(p.stone);
    if (matByName.mat_grave_trim) matByName.mat_grave_trim.color.set(p.trim);
    if (matByName.mat_grave_turf) matByName.mat_grave_turf.color.set(p.turf);
    if (matByName.mat_grave_moss) matByName.mat_grave_moss.color.set(p.moss);
    if (matByName.mat_grave_iron) matByName.mat_grave_iron.color.set(p.iron);
    if (matByName.mat_grave_brass) matByName.mat_grave_brass.color.set(p.brass);
    if (matByName.mat_grave_wax) matByName.mat_grave_wax.color.set(p.wax);
    if (matByName.mat_grave_glow) {
      matByName.mat_grave_glow.color.set(g);
      setDayEmissive(matByName.mat_grave_glow, g, 0.22);
      setNightEmissive(matByName.mat_grave_glow, g, 1.45);
    }
  });

  const turfMesh = markNamedPart(makeMesh(
    'grave_turf_base',
    makeRoundedBox(L.turfW, L.turfH, L.turfD, 0.045 * S, 2, L.smooth, 0.95),
    matTurf
  ));
  turfMesh.position.set(0, L.turfH * 0.5, 0);
  animGroup.add(turfMesh);

  const plinthLowMesh = markNamedPart(makeMesh(
    'grave_plinth_lower',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthLowW, L.plinthLowH, L.plinthLowD, 0.028 * S, 2, 2.5, 0.97)),
    matTrim
  ));
  plinthLowMesh.position.set(0, L.turfH - 0.015 * S + L.plinthLowH * 0.5, 0);
  animGroup.add(plinthLowMesh);

  const plinthUpMesh = markNamedPart(makeMesh(
    'grave_plinth_upper',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthUpW, L.plinthUpH, L.plinthUpD, 0.024 * S, 2, 2.5, 0.97)),
    matStone
  ));
  plinthUpMesh.position.set(0, L.plinthLowTopY - 0.012 * S + L.plinthUpH * 0.5, 0);
  animGroup.add(plinthUpMesh);

  const slabMesh = markNamedPart(makeMesh(
    'grave_ledger_slab',
    bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.028 * S, 2, 2.55, 0.94)),
    matStone
  ));
  slabMesh.position.set(0, L.plinthUpTopY - 0.012 * S + L.slabH * 0.5, L.slabCenterZ);
  animGroup.add(slabMesh);

  const railTrimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, L.slabD - 0.14 * S, 0.009 * S, 1, 2.6));
  const railTrimShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW - 0.24 * S, 0.026 * S, 0.052 * S, 0.009 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const bSide = makeMesh(`grave_slab_border_${sx > 0 ? 'l' : 'r'}`, railTrimLongGeo, matTrim);
    bSide.position.set(sx * (L.slabW * 0.5 - 0.08 * S), L.slabTopY + 0.006 * S, L.slabCenterZ);
    animGroup.add(bSide);
  }
  for (const sz of [-1, 1]) {
    const bEnd = makeMesh(`grave_slab_border_${sz > 0 ? 'f' : 'b'}`, railTrimShortGeo, matTrim);
    bEnd.position.set(0, L.slabTopY + 0.006 * S, L.slabCenterZ + sz * (L.slabD * 0.5 - 0.08 * S));
    animGroup.add(bEnd);
  }
  railTrimLongGeo.dispose();
  railTrimShortGeo.dispose();

  const crossCenterZ = L.slabCenterZ - L.slabD * 0.17;
  const crossV = markNamedPart(makeMesh(
    'grave_slab_cross_v',
    bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.032 * S, L.slabD * 0.42, 0.011 * S, 2, 2.6)),
    matTrim
  ));
  crossV.position.set(0, L.slabTopY + 0.009 * S, crossCenterZ);
  animGroup.add(crossV);

  const crossH = makeMesh(
    'grave_slab_cross_h',
    bakeConvexEdgeHighlight(makeRoundedBox(L.slabW * 0.44, 0.028 * S, 0.076 * S, 0.010 * S, 2, 2.6)),
    matTrim
  );
  crossH.position.set(0, L.slabTopY + 0.008 * S, crossCenterZ - L.slabD * 0.06);
  animGroup.add(crossH);

  const rosetteGeo = makeLatheProfile(
    [[0, 0], [0.068 * S, 0], [0.064 * S, 0.016 * S], [0.036 * S, 0.028 * S], [0, 0.032 * S]],
    12
  );
  const rosette = makeMesh('grave_slab_rosette', bakeConvexEdgeHighlight(rosetteGeo), matBrass);
  rosette.position.set(0, L.slabTopY + 0.014 * S, crossCenterZ - L.slabD * 0.06);
  animGroup.add(rosette);
  rosetteGeo.dispose();

  const matEpitaphDecal = makeCanvasDecal('mat_grave_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(34, 38, 44, 0.72)';
    ctx2d.fillRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#C79B4B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.strokeStyle = 'rgba(210, 198, 174, 0.55)';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, 34, w - 68, h - 68);
    ctx2d.fillStyle = '#E5DCC8';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 46px Georgia, serif';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.30, w - 104);
    ctx2d.font = 'italic 34px Georgia, serif';
    ctx2d.fillStyle = '#C79B4B';
    ctx2d.fillText('IN PACE', w * 0.5, h * 0.52, w - 104);
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillStyle = '#CFC7B8';
    ctx2d.fillText('MDCCCLXXXIV', w * 0.5, h * 0.74, w - 104);
  }, { width: 512, height: 320, roughness: 0.62, metalness: 0.16 });

  mountSurfaceDecal('grave_epitaph_decal', slabMesh, matEpitaphDecal, [L.slabW * 0.62, L.slabD * 0.28], {
    face: '+y',
    offsetUV: [0, -L.slabD * 0.24],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const hw = L.headstoneW * 0.5;
  const hh = L.headstoneH;
  const headPts = [
    [-hw, 0],
    [-hw, hh * 0.56],
    [-hw * 0.84, hh * 0.62],
    [-hw * 0.80, hh * 0.72],
    [-hw * 0.46, hh * 0.89],
    [0, hh],
    [hw * 0.46, hh * 0.89],
    [hw * 0.80, hh * 0.72],
    [hw * 0.84, hh * 0.62],
    [hw, hh * 0.56],
    [hw, 0]
  ];
  const headGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(headPts, L.headstoneD, 0.020 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const headMesh = markNamedPart(makeMesh('grave_headstone', headGeo, matStone));
  headMesh.position.set(0, L.headstoneBaseY, L.headstoneZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const nicheMesh = markNamedPart(makeMesh(
    'grave_headstone_niche',
    makeRecessedPanel(L.headstoneW * 0.58, L.headstoneH * 0.52, 0.064 * S, 0.055 * S, 0.036 * S, 0.012 * S),
    matTrim
  ));
  nicheMesh.position.set(0, L.headstoneBaseY + L.headstoneH * 0.42, L.headstoneZ + L.headstoneD * 0.5 + 0.018 * S);
  animGroup.add(nicheMesh);

  const matCrestDecal = makeCanvasDecal('mat_grave_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C79B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.5, h * 0.86);
    ctx2d.moveTo(w * 0.22, h * 0.42);
    ctx2d.lineTo(w * 0.78, h * 0.42);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5DCC8';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.30, clipCircle: true });

  mountSurfaceDecal('grave_headstone_plaque', nicheMesh, matCrestDecal, [L.headstoneW * 0.34, L.headstoneW * 0.34], {
    face: '+z',
    shape: 'circle',
    insideRecess: true,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const backPilaster = markNamedPart(makeMesh(
    'grave_headstone_back_pilaster',
    bakeConvexEdgeHighlight(makeRoundedBox(L.headstoneW * 0.28, L.headstoneH * 0.68, 0.075 * S, 0.016 * S, 2, 2.5, 0.86)),
    matTrim
  ));
  backPilaster.position.set(0, L.headstoneBaseY + L.headstoneH * 0.34, L.headstoneZ - L.headstoneD * 0.5 - 0.018 * S);
  animGroup.add(backPilaster);

  const apexFinialGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.048 * S, 0.045 * S],
    [0.024 * S, 0.095 * S], [0.042 * S, 0.135 * S], [0, 0.205 * S]
  ], 10);
  const apexFinial = markNamedPart(makeMesh('grave_headstone_finial', bakeConvexEdgeHighlight(apexFinialGeo), matTrim));
  apexFinial.position.set(0, L.headstoneTopY - 0.025 * S, L.headstoneZ);
  animGroup.add(apexFinial);
  apexFinialGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, L.postH, 0.105 * S, 0.016 * S, 2, 2.6, 0.90));
  const finialGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.054 * S, 0.028 * S],
    [0.032 * S, 0.068 * S], [0.044 * S, 0.096 * S], [0, 0.138 * S]
  ], 8);

  for (const [ci, sx, sz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
    const px = sx * L.cornerX;
    const pz = sz * L.cornerZ;
    const post = makeMesh(`grave_corner_post_${ci}`, postGeo, matTrim);
    post.position.set(px, L.plinthLowTopY - 0.015 * S + L.postH * 0.5, pz);
    animGroup.add(post);

    const finial = makeMesh(`grave_corner_finial_${ci}`, bakeConvexEdgeHighlight(finialGeo), matStone);
    finial.position.set(px, L.postTopY - 0.008 * S, pz);
    animGroup.add(finial);
  }
  postGeo.dispose();
  finialGeo.dispose();

  if (hasIronRailing) {
    const railBotY = L.plinthLowTopY + 0.11 * S;
    const railTopY = L.plinthLowTopY + 0.39 * S;
    const rRail = 0.014 * S;
    const rPicket = 0.010 * S;
    const spearGeo = makeLatheProfile([
      [0, 0], [0.016 * S, 0.018 * S], [0.022 * S, 0.048 * S], [0, 0.095 * S]
    ], 6);

    const sideCount = Math.max(5, Math.round(slabLength * 3));
    for (const sx of [-1, 1]) {
      const rx = sx * L.cornerX;
      makeStrutBetween(`grave_rail_bot_${sx > 0 ? 'l' : 'r'}`, [rx, railBotY, -L.cornerZ], [rx, railBotY, L.cornerZ], rRail, matIron, { parent: animGroup, embed: 0.02 * S });
      makeStrutBetween(`grave_rail_top_${sx > 0 ? 'l' : 'r'}`, [rx, railTopY, -L.cornerZ], [rx, railTopY, L.cornerZ], rRail, matIron, { parent: animGroup, embed: 0.02 * S });

      for (let i = 1; i <= sideCount; i++) {
        const t = i / (sideCount + 1);
        const pz = -L.cornerZ + t * (L.cornerZ * 2);
        makeStrutBetween(`grave_picket_${sx > 0 ? 'l' : 'r'}_${i}`, [rx, L.plinthLowTopY - 0.01 * S, pz], [rx, railTopY + 0.04 * S, pz], rPicket, matIron, { parent: animGroup, embed: 0.012 * S });
        const spear = makeMesh(`grave_spear_${sx > 0 ? 'l' : 'r'}_${i}`, spearGeo, matIron);
        spear.position.set(rx, railTopY + 0.032 * S, pz);
        animGroup.add(spear);
      }
    }

    makeStrutBetween('grave_rail_rear_bot', [-L.cornerX, railBotY, -L.cornerZ], [L.cornerX, railBotY, -L.cornerZ], rRail, matIron, { parent: animGroup, embed: 0.02 * S });
    makeStrutBetween('grave_rail_rear_top', [-L.cornerX, railTopY, -L.cornerZ], [L.cornerX, railTopY, -L.cornerZ], rRail, matIron, { parent: animGroup, embed: 0.02 * S });
    for (let j = 1; j <= 4; j++) {
      const rx = -L.cornerX + (j / 5) * (L.cornerX * 2);
      makeStrutBetween(`grave_picket_rear_${j}`, [rx, L.plinthLowTopY - 0.01 * S, -L.cornerZ], [rx, railTopY + 0.04 * S, -L.cornerZ], rPicket, matIron, { parent: animGroup, embed: 0.012 * S });
      const spear = makeMesh(`grave_spear_rear_${j}`, spearGeo, matIron);
      spear.position.set(rx, railTopY + 0.032 * S, -L.cornerZ);
      animGroup.add(spear);
    }
    spearGeo.dispose();
  }

  if (hasVigilLantern) {
    const lx = L.cornerX;
    const lz = -L.cornerZ;
    const crookPts = [
      [lx, L.postTopY + 0.04 * S, lz],
      [lx, L.postTopY + 0.42 * S, lz + 0.02 * S],
      [lx - 0.04 * S, L.postTopY + 0.64 * S, lz + 0.08 * S],
      [lx - 0.14 * S, L.postTopY + 0.70 * S, lz + 0.16 * S],
      [lx - 0.21 * S, L.postTopY + 0.62 * S, lz + 0.21 * S]
    ];
    const crookGeo = makeTaperedTube(crookPts, [0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S, 0.012 * S], 18, 8);
    const crookMesh = markNamedPart(makeMesh('grave_lantern_crook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const hangX = lx - 0.21 * S;
    const hangZ = lz + 0.21 * S;
    const hangTopY = L.postTopY + 0.62 * S;
    const lanternCapY = L.postTopY + 0.50 * S;
    const lanternMidY = lanternCapY - 0.105 * S;
    const lanternBotY = lanternCapY - 0.20 * S;

    makeStrutBetween('grave_lantern_chain', [hangX, hangTopY, hangZ], [hangX, lanternCapY + 0.02 * S, hangZ], 0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S });

    const capGeo = makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.075 * S, 0.032 * S], [0.028 * S, 0.068 * S], [0, 0.085 * S]
    ], 6);
    const lanternCap = markNamedPart(makeMesh('grave_lantern_cap', bakeConvexEdgeHighlight(capGeo), matIron));
    lanternCap.position.set(hangX, lanternCapY - 0.012 * S, hangZ);
    animGroup.add(lanternCap);
    capGeo.dispose();

    const lanternBase = makeMesh('grave_lantern_base', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.034 * S, 0.14 * S, 0.008 * S, 1, 2.6)), matIron);
    lanternBase.position.set(hangX, lanternBotY, hangZ);
    animGroup.add(lanternBase);

    for (const [ci, ox, oz] of [[1, 1, 1], [2, -1, 1], [3, 1, -1], [4, -1, -1]]) {
      makeStrutBetween(
        `grave_lantern_rib_${ci}`,
        [hangX + ox * 0.058 * S, lanternBotY + 0.01 * S, hangZ + oz * 0.058 * S],
        [hangX + ox * 0.066 * S, lanternCapY - 0.005 * S, hangZ + oz * 0.066 * S],
        0.007 * S, matIron, { parent: animGroup, embed: 0.01 * S }
      );
    }

    const lanternGlass = makeMesh('grave_lantern_glass', makeRoundedBox(0.112 * S, 0.165 * S, 0.112 * S, 0.012 * S, 1, 2.4), matGlass, false);
    lanternGlass.position.set(hangX, lanternMidY, hangZ);
    animGroup.add(lanternGlass);

    const flameCore = markNamedPart(makeMesh('grave_lantern_flame', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGlow, false));
    flameCore.position.set(hangX, lanternMidY - 0.012 * S, hangZ);
    flameCore.scale.set(0.85, 1.35, 0.85);
    animGroup.add(flameCore);

    const candleBaseX = -L.slabW * 0.30;
    const candleBaseZ = L.slabCenterZ + L.slabD * 0.33;
    const candleSpecs = [
      [1, 0, 0, 0.14 * S, 0.032 * S],
      [2, 0.072 * S, -0.045 * S, 0.10 * S, 0.026 * S],
      [3, -0.058 * S, -0.055 * S, 0.075 * S, 0.024 * S]
    ];
    for (const [ci, dx, dz, ch, rCandle] of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0], [rCandle * 1.15, 0], [rCandle, ch * 0.18],
        [rCandle * 0.94, ch * 0.82], [rCandle * 1.06, ch * 0.92],
        [rCandle * 0.72, ch], [0, ch * 0.95]
      ], 10);
      const candle = makeMesh(`grave_candle_${ci}`, cGeo, matWax);
      candle.position.set(candleBaseX + dx, L.slabTopY - 0.004 * S, candleBaseZ + dz);
      candle.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
      animGroup.add(candle);
      cGeo.dispose();

      const wickFlame = makeMesh(`grave_candle_flame_${ci}`, makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)), matGlow, false);
      wickFlame.position.set(candleBaseX + dx, L.slabTopY + ch + 0.014 * S, candleBaseZ + dz);
      wickFlame.scale.set(0.75, 1.45, 0.75);
      animGroup.add(wickFlame);
    }
  }

  const mossSpecs = [
    [1, L.plinthUpW * 0.44, L.plinthLowTopY + 0.022 * S, L.plinthUpD * 0.40, 0.11 * S, 1.35, 0.45, 1.15],
    [2, -L.plinthUpW * 0.46, L.plinthLowTopY + 0.020 * S, -L.plinthUpD * 0.36, 0.12 * S, 1.25, 0.42, 1.30],
    [3, L.slabW * 0.38, L.slabTopY + 0.010 * S, L.slabCenterZ - L.slabD * 0.38, 0.085 * S, 1.30, 0.38, 1.10],
    [4, -L.turfW * 0.40, L.turfH + 0.015 * S, L.turfD * 0.38, 0.115 * S, 1.20, 0.45, 1.05]
  ];
  for (const [mi, mx, my, mz, rMoss, sx, sy, sz] of mossSpecs) {
    const mGeo = makeSmoothBlob(rMoss, { wSeg: 9, hSeg: 7, amp: 0.14, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 11 + mi * 3 });
    const moss = makeMesh(`grave_moss_${mi}`, mGeo, matMoss);
    moss.position.set(mx, my, mz);
    moss.rotation.y = rand() * Math.PI * 2;
    animGroup.add(moss);
    mGeo.dispose();
  }

  const pebbleSpecs = [
    [1, L.turfW * 0.41, L.turfH + 0.012 * S, L.turfD * 0.42, 0.062 * S],
    [2, -L.turfW * 0.42, L.turfH + 0.010 * S, -L.turfD * 0.40, 0.054 * S],
    [3, L.turfW * 0.36, L.turfH + 0.008 * S, -L.turfD * 0.43, 0.046 * S]
  ];
  for (const [pi, px, py, pz, rPebble] of pebbleSpecs) {
    const pGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rPebble, { wSeg: 7, hSeg: 5, amp: 0.12, scaleX: 1.2, scaleY: 0.65, scaleZ: 1.05, seed: 31 + pi })));
    const pebble = makeMesh(`grave_pebble_${pi}`, pGeo, matTrim);
    pebble.position.set(px, py, pz);
    pebble.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    animGroup.add(pebble);
    pGeo.dispose();
  }

  addSocket('front_entry', animGroup, [0, L.turfH, L.turfD * 0.5 + 0.10 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.slabTopY, L.slabCenterZ + L.slabD * 0.10], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.headstoneTopY + 0.17 * S, L.headstoneZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([turfMesh, plinthLowMesh, plinthUpMesh, slabMesh], {
    name: 'col_grave_slab_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([headMesh, nicheMesh, backPilaster], {
    name: 'col_grave_headstone',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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