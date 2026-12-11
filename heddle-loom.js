// Asset: heddle_loom | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Traditional Artisan Heddle Weaving Loom with articulated beater, sliding heddle harness,
// boat shuttle, ratchet warp beam, woven tapestry decal, side yarn creel, and brass workshop lantern.

export const meta = {
  id: 'heddle_loom',
  name: 'Artisan Heddle Loom',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'articulated_mechanism', 'customizable_colorway'],
  sceneTags: ['crafting', 'loom', 'weaving', 'textile', 'artisan', 'workshop', 'medieval', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of crown beam for stacking yarn spools, candles, or small craft props',
    slot_1: 'Active weaving surface on front cloth web for craft pickups or status VFX',
    interior_socket: 'Moving boat shuttle cavity for weft bobbin pickups or weaving sparks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'artisan_oak',
      options: ['artisan_oak', 'indigo_workshop', 'gilded_tapestry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    loomWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.82,
      max: 1.38,
      step: 0.04
    },
    hasYarnRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    weavePhase: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Oak Loom',
      values: { colorway: 'artisan_oak', accentColor: '', loomWidth: 1.08, hasYarnRack: true, weavePhase: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Apprentice Loom',
      values: { colorway: 'indigo_workshop', accentColor: '', loomWidth: 0.82, hasYarnRack: false, weavePhase: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tapestry Loom',
      values: { colorway: 'gilded_tapestry', accentColor: '', loomWidth: 1.38, hasYarnRack: true, weavePhase: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Night Loom',
      values: { colorway: 'indigo_workshop', accentColor: '#FF9E2C', loomWidth: 1.12, hasYarnRack: true, weavePhase: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Guild Loom',
      values: { colorway: 'gilded_tapestry', accentColor: '#C93B4B', loomWidth: 0.96, hasYarnRack: false, weavePhase: 0.90, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_spinning_wheel',
    'dyer_vat_station',
    'woven_yarn_basket',
    'tailor_cutting_table'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['artisan_oak', 'indigo_workshop', 'gilded_tapestry'], 'artisan_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const loomWidth = clamp(options.loomWidth, 0.82, 1.38, 1.08);
  const hasYarnRack = options.hasYarnRack !== undefined ? Boolean(options.hasYarnRack) : true;
  const weavePhase = clamp(options.weavePhase, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, loomWidth, hasYarnRack, weavePhase, nightMode, scale: scaleVal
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
    artisan_oak:     { wood: '#9C6B3F', darkWood: '#644023', iron: '#3A414A', brass: '#D4A24C', cloth: '#C93B4B', yarnA: '#2F6FD6', yarnB: '#E2A642', warp: '#F2E7D3', glow: '#FF9E2C' },
    indigo_workshop: { wood: '#875F3B', darkWood: '#4E3622', iron: '#323A46', brass: '#C8A355', cloth: '#2B5B8C', yarnA: '#D85A3F', yarnB: '#5AA882', warp: '#EEE5D4', glow: '#FFB347' },
    gilded_tapestry: { wood: '#724626', darkWood: '#472B16', iron: '#3B3632', brass: '#E3B44B', cloth: '#7A2844', yarnA: '#D9A438', yarnB: '#2E7868', warp: '#F7EEDB', glow: '#FFAE34' }
  };
  const pal = PALETTES[colorway] || PALETTES.artisan_oak;
  const clothHex = resolveHex(accentColor, pal.cloth);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = loomWidth * S;
  const halfW = frameW * 0.5;
  const postW = 0.074 * S;
  const postD = 0.074 * S;
  const innerW = frameW - postW;
  const loomD = 0.90 * S;
  const halfD = loomD * 0.5;
  const footH = 0.044 * S;
  const skidH = 0.068 * S;
  const skidY = footH + skidH * 0.5;
  const frontPostZ = halfD - 0.085 * S;
  const rearPostZ = -halfD + 0.085 * S;
  const castleZ = -0.04 * S;
  const frontPostH = 0.84 * S;
  const rearPostH = 0.88 * S;
  const castleH = 1.38 * S;
  const crownY = castleH - 0.052 * S;
  const clothBeamY = 0.44 * S;
  const clothBeamZ = frontPostZ - 0.055 * S;
  const breastBeamY = frontPostH - 0.028 * S;
  const breastBeamZ = frontPostZ + 0.012 * S;
  const warpBeamY = 0.48 * S;
  const warpBeamZ = rearPostZ + 0.045 * S;
  const backBeamY = rearPostH - 0.028 * S;
  const backBeamZ = rearPostZ - 0.008 * S;
  const webY = 0.835 * S;
  const heddleZ = castleZ - 0.015 * S;
  const beaterHingeY = crownY - 0.042 * S;
  const beaterHingeZ = castleZ + 0.075 * S;
  const fellZ = castleZ + 0.24 * S;
  const treadleY = 0.145 * S;
  const rBeam = 0.046 * S;
  const rWarpRoll = 0.078 * S;
  const rClothRoll = 0.064 * S;
  const rGuideBeam = 0.032 * S;
  const rPulley = 0.036 * S;
  const rSpool = 0.042 * S;
  const rLantern = 0.052 * S;

  const L = strictLayout({
    S, frameW, halfW, postW, postD, innerW, loomD, halfD,
    footH, skidH, skidY, frontPostZ, rearPostZ, castleZ,
    frontPostH, rearPostH, castleH, crownY,
    clothBeamY, clothBeamZ, breastBeamY, breastBeamZ,
    warpBeamY, warpBeamZ, backBeamY, backBeamZ,
    webY, heddleZ, beaterHingeY, beaterHingeZ, fellZ, treadleY,
    rBeam, rWarpRoll, rClothRoll, rGuideBeam, rPulley, rSpool, rLantern,
    hasYarnRack
  });

  const smooth = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_loom_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03, weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_loom_wood_dark', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_loom_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_loom_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWarp = makeMat('mat_loom_warp', 'cloth_accent', {
    color: pal.warp, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matCloth = makeMat('mat_loom_cloth', 'primary_surface', {
    color: clothHex, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarnA = makeMat('mat_loom_yarn_a', 'cloth_accent', {
    color: pal.yarnA, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matYarnB = makeMat('mat_loom_yarn_b', 'cloth_accent', {
    color: pal.yarnB, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_loom_glass', 'glass_clear', {
    color: '#FFF2CC', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternGlow = makeMat('mat_loom_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.artisan_oak;
    const cHex = rHex(applied.accentColor, p.cloth);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_loom_wood) matByName.mat_loom_wood.color.set(p.wood);
    if (matByName.mat_loom_wood_dark) matByName.mat_loom_wood_dark.color.set(p.darkWood);
    if (matByName.mat_loom_iron) matByName.mat_loom_iron.color.set(p.iron);
    if (matByName.mat_loom_brass) matByName.mat_loom_brass.color.set(p.brass);
    if (matByName.mat_loom_warp) matByName.mat_loom_warp.color.set(p.warp);
    if (matByName.mat_loom_cloth) matByName.mat_loom_cloth.color.set(cHex);
    if (matByName.mat_loom_yarn_a) matByName.mat_loom_yarn_a.color.set(p.yarnA);
    if (matByName.mat_loom_yarn_b) matByName.mat_loom_yarn_b.color.set(p.yarnB);
    if (matByName.mat_loom_lantern_core) {
      matByName.mat_loom_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_loom_lantern_core, gHex, 0.22);
      setNightEmissive(matByName.mat_loom_lantern_core, gHex, 1.85);
    }
  });

  // ---- 1. Primary Timber Frame (Skids, Feet, Posts, Rails, Crown Beam, Braces) ----
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.38, L.footH, 0.13 * S, 0.011 * S, 2, smooth, 0.90));
  const skidGeo = makeRoundedBox(L.postW, L.skidH, L.loomD, 0.012 * S, 2, smooth);
  const frontPostGeo = makeRoundedBox(L.postW * 0.90, L.frontPostH - L.footH, L.postD * 0.90, 0.011 * S, 2, smooth, 0.94);
  const rearPostGeo = makeRoundedBox(L.postW * 0.90, L.rearPostH - L.footH, L.postD * 0.90, 0.011 * S, 2, smooth, 0.94);
  const castlePostGeo = makeRoundedBox(L.postW * 0.92, L.castleH - L.footH, L.postD * 0.96, 0.012 * S, 2, smooth, 0.95);
  const sideRailGeo = makeRoundedBox(L.postW * 0.74, 0.056 * S, L.loomD - 0.16 * S, 0.009 * S, 2, smooth);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW * 1.10, 0.064 * S, L.postD * 1.12, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const finialGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.038 * S, 0.014 * S], [0.022 * S, 0.032 * S],
    [0.030 * S, 0.058 * S], [0.016 * S, 0.082 * S], [0, 0.095 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const xPos = sx * L.halfW;

    const skid = markNamedPart(makeMesh(`loom_skid_${tag}`, skidGeo, matWood));
    skid.position.set(xPos, L.skidY, 0);
    animGroup.add(skid);

    for (const [fzTag, fz] of [['f', L.frontPostZ], ['b', L.rearPostZ]]) {
      const foot = makeMesh(`loom_foot_${tag}_${fzTag}`, footGeo, matDarkWood);
      foot.position.set(xPos, L.footH * 0.5, fz);
      animGroup.add(foot);
    }

    const frontPost = makeMesh(`loom_front_post_${tag}`, frontPostGeo, matWood);
    frontPost.position.set(xPos, L.footH + (L.frontPostH - L.footH) * 0.5, L.frontPostZ);
    animGroup.add(frontPost);

    const rearPost = makeMesh(`loom_rear_post_${tag}`, rearPostGeo, matWood);
    rearPost.position.set(xPos, L.footH + (L.rearPostH - L.footH) * 0.5, L.rearPostZ);
    animGroup.add(rearPost);

    const castlePost = markNamedPart(makeMesh(`loom_castle_post_${tag}`, castlePostGeo, matWood));
    castlePost.position.set(xPos, L.footH + (L.castleH - L.footH) * 0.5, L.castleZ);
    animGroup.add(castlePost);

    const finial = makeMesh(`loom_castle_finial_${tag}`, finialGeo, matDarkWood);
    finial.position.set(xPos, L.castleH - 0.008 * S, L.castleZ);
    animGroup.add(finial);

    const sideRail = makeMesh(`loom_side_rail_${tag}`, sideRailGeo, matDarkWood);
    sideRail.position.set(xPos, 0.68 * S, 0);
    animGroup.add(sideRail);

    // Diagonal knee braces from castle upright to front/rear skids
    makeStrutBetween(`loom_brace_f_${tag}`, [xPos, 0.42 * S, L.castleZ + 0.02 * S], [xPos, L.skidY + 0.02 * S, L.frontPostZ - 0.04 * S], 0.022 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween(`loom_brace_b_${tag}`, [xPos, 0.44 * S, L.castleZ - 0.02 * S], [xPos, L.skidY + 0.02 * S, L.rearPostZ + 0.04 * S], 0.022 * S, matDarkWood, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

    // Forged iron mortise collars + brass rivets at key timber intersections
    for (const [bTag, by, bz] of [['cf', L.skidY + 0.02 * S, L.frontPostZ], ['cb', L.skidY + 0.02 * S, L.rearPostZ], ['cc', 0.68 * S, L.castleZ]]) {
      const collar = makeMesh(`loom_collar_${tag}_${bTag}`, bracketGeo, matIron);
      collar.position.set(xPos, by, bz);
      animGroup.add(collar);

      const rivet = makeMesh(`loom_rivet_${tag}_${bTag}`, rivetGeo, matBrass);
      rivet.position.set(xPos + sx * (L.postW * 0.56), by, bz);
      animGroup.add(rivet);
    }
  }
  footGeo.dispose(); skidGeo.dispose(); frontPostGeo.dispose(); rearPostGeo.dispose();
  castlePostGeo.dispose(); sideRailGeo.dispose(); bracketGeo.dispose(); finialGeo.dispose();

  // Cross tie-bars & top crown beam
  const tieBarGeo = makeRoundedBox(L.frameW + 0.04 * S, 0.052 * S, 0.052 * S, 0.009 * S, 2, smooth);
  const frontTie = makeMesh('loom_tie_front', tieBarGeo, matDarkWood);
  frontTie.position.set(0, 0.21 * S, L.frontPostZ);
  animGroup.add(frontTie);

  const rearTie = makeMesh('loom_tie_rear', tieBarGeo, matDarkWood);
  rearTie.position.set(0, 0.21 * S, L.rearPostZ);
  animGroup.add(rearTie);
  tieBarGeo.dispose();

  const crownBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.16 * S, 0.078 * S, 0.088 * S, 0.014 * S, 2, smooth));
  const crownBeam = markNamedPart(makeMesh('loom_crown_beam', crownBeamGeo, matDarkWood));
  crownBeam.position.set(0, L.crownY, L.castleZ);
  animGroup.add(crownBeam);
  crownBeamGeo.dispose();

  // Guild crest medallion plaque on crown beam front (+Z)
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.095 * S, 0.036 * S], [0.095 * S, 0.036 * S], [0.082 * S, -0.036 * S], [0, -0.052 * S], [-0.082 * S, -0.036 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const crownPlaque = markNamedPart(makeMesh('loom_guild_plaque', plaqueGeo, matBrass));
  crownPlaque.position.set(0, L.crownY - 0.004 * S, L.castleZ + 0.048 * S);
  animGroup.add(crownPlaque);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_loom_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D388';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GUILD LOOM', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.25 });
  mountSurfaceDecal('loom_plaque_emblem', crownPlaque, matPlaqueDecal, [0.135 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top guide beams (Breast Beam + Back Beam)
  const guideBeamGeo = makeLatheProfile([
    [0, -L.frameW * 0.5 - 0.04 * S],
    [L.rGuideBeam, -L.frameW * 0.5 - 0.04 * S],
    [L.rGuideBeam, L.frameW * 0.5 + 0.04 * S],
    [0, L.frameW * 0.5 + 0.04 * S]
  ], 14);
  const breastBeam = markNamedPart(makeMesh('loom_breast_beam', guideBeamGeo, matWood));
  breastBeam.rotation.z = Math.PI * 0.5;
  breastBeam.position.set(0, L.breastBeamY, L.breastBeamZ);
  animGroup.add(breastBeam);

  const backBeam = markNamedPart(makeMesh('loom_back_beam', guideBeamGeo, matWood));
  backBeam.rotation.z = Math.PI * 0.5;
  backBeam.position.set(0, L.backBeamY, L.backBeamZ);
  animGroup.add(backBeam);
  guideBeamGeo.dispose();

  // ---- 2. Front Cloth Beam (Wound Finished Tapestry) ----
  const clothHalfL = L.innerW * 0.45;
  const clothRollGeo = makeLatheProfile([
    [0, -L.frameW * 0.5 - 0.03 * S],
    [L.rBeam * 0.58, -L.frameW * 0.5 - 0.03 * S],
    [L.rBeam * 0.58, -clothHalfL - 0.018 * S],
    [L.rClothRoll * 1.08, -clothHalfL - 0.018 * S],
    [L.rClothRoll * 1.08, -clothHalfL],
    [L.rClothRoll * 0.92, -clothHalfL],
    [L.rClothRoll * 0.92, clothHalfL],
    [L.rClothRoll * 1.08, clothHalfL],
    [L.rClothRoll * 1.08, clothHalfL + 0.018 * S],
    [L.rBeam * 0.58, clothHalfL + 0.018 * S],
    [L.rBeam * 0.58, L.frameW * 0.5 + 0.03 * S],
    [0, L.frameW * 0.5 + 0.03 * S]
  ], 16);
  const clothBeam = markNamedPart(makeMesh('loom_cloth_beam', clothRollGeo, matDarkWood));
  clothBeam.rotation.z = Math.PI * 0.5;
  clothBeam.position.set(0, L.clothBeamY, L.clothBeamZ);
  animGroup.add(clothBeam);
  clothRollGeo.dispose();

  const clothWrapGeo = makeLatheProfile([
    [0, -clothHalfL + 0.008 * S],
    [L.rClothRoll * 1.02, -clothHalfL + 0.008 * S],
    [L.rClothRoll * 1.04, 0],
    [L.rClothRoll * 1.02, clothHalfL - 0.008 * S],
    [0, clothHalfL - 0.008 * S]
  ], 16);
  const clothWrap = makeMesh('loom_cloth_beam_wrap', clothWrapGeo, matCloth);
  clothWrap.rotation.z = Math.PI * 0.5;
  clothWrap.position.set(0, L.clothBeamY, L.clothBeamZ);
  animGroup.add(clothWrap);
  clothWrapGeo.dispose();

  // ---- 3. Rear Warp Beam Pivot (Articulated Roller + Iron Ratchet Cog) ----
  const warpBeamPivot = markNamedPart(mountPivotAtLocal('warp_beam_pivot', animGroup, [0, L.warpBeamY, L.warpBeamZ], {
    role: 'warp_roller',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));
  const warpOffset = makeOffsetGroup(warpBeamPivot, 'warp_roll_offset', { rot: [weavePhase * 0.65, 0, 0] });

  const warpAxleGeo = makeLatheProfile([
    [0, -L.frameW * 0.5 - 0.075 * S],
    [L.rBeam * 0.62, -L.frameW * 0.5 - 0.075 * S],
    [L.rBeam * 0.62, -clothHalfL - 0.018 * S],
    [L.rWarpRoll * 1.14, -clothHalfL - 0.018 * S],
    [L.rWarpRoll * 1.14, -clothHalfL],
    [L.rBeam * 0.72, -clothHalfL],
    [L.rBeam * 0.72, clothHalfL],
    [L.rWarpRoll * 1.14, clothHalfL],
    [L.rWarpRoll * 1.14, clothHalfL + 0.018 * S],
    [L.rBeam * 0.62, clothHalfL + 0.018 * S],
    [L.rBeam * 0.62, L.frameW * 0.5 + 0.04 * S],
    [0, L.frameW * 0.5 + 0.04 * S]
  ], 16);
  const warpAxle = makeMesh('loom_warp_beam_axle', warpAxleGeo, matDarkWood);
  warpAxle.rotation.z = Math.PI * 0.5;
  warpOffset.add(warpAxle);
  warpAxleGeo.dispose();

  const warpSpoolGeo = makeLatheProfile([
    [0, -clothHalfL + 0.008 * S],
    [L.rWarpRoll * 0.98, -clothHalfL + 0.008 * S],
    [L.rWarpRoll * 1.03, 0],
    [L.rWarpRoll * 0.98, clothHalfL - 0.008 * S],
    [0, clothHalfL - 0.008 * S]
  ], 16);
  const warpSpool = makeMesh('loom_warp_yarn_roll', warpSpoolGeo, matWarp);
  warpSpool.rotation.z = Math.PI * 0.5;
  warpOffset.add(warpSpool);
  warpSpoolGeo.dispose();

  // Iron ratchet wheel mounted on -X end of warp beam
  const ratchetPts = makeCogPoints(12, 0.095 * S, 0.070 * S, 0.42);
  const ratchetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ratchetPts, 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
  const ratchetWheel = markNamedPart(makeMesh('loom_warp_ratchet', ratchetGeo, matIron));
  ratchetWheel.position.set(-L.halfW - 0.055 * S, 0, 0);
  warpOffset.add(ratchetWheel);
  ratchetGeo.dispose();

  // Brass pawl latch anchored on -X rear post engaging ratchet wheel
  makeStrutBetween('loom_ratchet_pawl', [-L.halfW - 0.055 * S, L.warpBeamY + 0.14 * S, L.rearPostZ], [-L.halfW - 0.055 * S, L.warpBeamY + 0.088 * S, L.warpBeamZ + 0.02 * S], 0.011 * S, matBrass, { embed: 0.010 * S, radialSeg: 8, parent: animGroup });

  // ---- 4. Woven Tapestry Web, Drape & Tensioned Warp Shed Strands ----
  const clothW = L.innerW * 0.80;
  const webLen = L.breastBeamZ - L.fellZ;
  const clothWebGeo = makeRoundedBox(clothW, 0.016 * S, webLen, 0.005 * S, 1, 2.2);
  const clothWeb = markNamedPart(makeMesh('loom_woven_tapestry', clothWebGeo, matCloth));
  clothWeb.position.set(0, L.webY, L.fellZ + webLen * 0.5);
  animGroup.add(clothWeb);
  clothWebGeo.dispose();

  // Rich 512x512 procedural woven tapestry motif on top of woven cloth
  const matTapestryDecal = makeCanvasDecal('mat_loom_tapestry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = clothHex;
    ctx2d.fillRect(0, 0, w, h);
    // Subtle weft weave grain
    ctx2d.fillStyle = 'rgba(255,255,255,0.08)';
    for (let y = 0; y < h; y += 8) ctx2d.fillRect(0, y, w, 3);
    // Artisan geometric tapestry bands
    const bands = [
      { y: h * 0.14, bh: h * 0.08, col: pal.yarnB },
      { y: h * 0.44, bh: h * 0.14, col: pal.yarnA },
      { y: h * 0.78, bh: h * 0.08, col: pal.warp }
    ];
    for (const b of bands) {
      ctx2d.fillStyle = b.col;
      ctx2d.fillRect(0, b.y, w, b.bh);
    }
    // Diamond folk motifs across central band
    ctx2d.fillStyle = pal.warp;
    const cols = 6;
    const stepX = w / cols;
    const cy = h * 0.51;
    for (let i = 0; i < cols; i++) {
      const cx = stepX * (i + 0.5);
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy - 26);
      ctx2d.lineTo(cx + 22, cy);
      ctx2d.lineTo(cx, cy + 26);
      ctx2d.lineTo(cx - 22, cy);
      ctx2d.closePath();
      ctx2d.fill();
    }
    // Selvedge trim borders
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillRect(10, 0, 12, h);
    ctx2d.fillRect(w - 22, 0, 12, h);
  }, { width: 512, height: 256, roughness: 0.82, metalness: 0.02 });
  mountSurfaceDecal('loom_tapestry_pattern', clothWeb, matTapestryDecal, [clothW * 0.94, webLen * 0.92], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Vertical cloth drape descending from front breast beam to cloth roller
  const drapeH = L.breastBeamY - L.clothBeamY;
  const drapeGeo = makeRoundedBox(clothW, drapeH, 0.014 * S, 0.004 * S, 1, 2.2);
  const clothDrape = makeMesh('loom_cloth_drape', drapeGeo, matCloth);
  clothDrape.position.set(0, L.clothBeamY + drapeH * 0.5, (L.breastBeamZ + L.clothBeamZ) * 0.5 + 0.032 * S);
  clothDrape.rotation.x = 0.14;
  animGroup.add(clothDrape);
  drapeGeo.dispose();

  // Tensioned warp strands from rear warp roll -> back beam -> heddle -> fell line
  const heddleLift = Math.sin(weavePhase * Math.PI * 2) * 0.052 * S;
  const warpStrandCount = 9;
  for (let i = 0; i < warpStrandCount; i++) {
    const u = i / (warpStrandCount - 1);
    const wx = (u - 0.5) * (clothW * 0.92);
    const shedSign = (i % 2 === 0) ? 1 : -1;
    const midY = L.webY + shedSign * (0.026 * S + Math.abs(heddleLift) * 0.45);
    // Rear warp roll up to back beam
    makeStrutBetween(`loom_warp_rear_${i}`, [wx, L.warpBeamY + L.rWarpRoll * 0.85, L.warpBeamZ], [wx, L.backBeamY + L.rGuideBeam * 0.85, L.backBeamZ], 0.0055 * S, matWarp, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
    // Back beam to heddle eyelet
    makeStrutBetween(`loom_warp_back_${i}`, [wx, L.backBeamY + L.rGuideBeam * 0.80, L.backBeamZ], [wx, midY, L.heddleZ], 0.0055 * S, matWarp, { embed: 0.006 * S, radialSeg: 6, parent: animGroup });
    // Heddle eyelet through shed to woven fell line
    makeStrutBetween(`loom_warp_shed_${i}`, [wx, midY, L.heddleZ], [wx, L.webY, L.fellZ + 0.012 * S], 0.0055 * S, matWarp, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  }

  // ---- 5. Sliding Heddle Harness Pivot (prismatic_slide on Y) ----
  const heddlePivot = markNamedPart(mountPivotAtLocal('heddle_frame_pivot', animGroup, [0, L.webY, L.heddleZ], {
    role: 'heddle_harness',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.07 * S, 0.09 * S] },
    defaultOpenRatio: weavePhase
  }));
  const heddleOffset = makeOffsetGroup(heddlePivot, 'heddle_slide_offset', { pos: [0, heddleLift, 0] });

  const heddleW = L.innerW - 0.036 * S;
  const heddleH = 0.28 * S;
  const heddleBarGeo = makeRoundedBox(heddleW, 0.028 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  const heddleTop = makeMesh('loom_heddle_bar_top', heddleBarGeo, matDarkWood);
  heddleTop.position.set(0, heddleH * 0.5, 0);
  heddleOffset.add(heddleTop);

  const heddleBot = makeMesh('loom_heddle_bar_bot', heddleBarGeo, matDarkWood);
  heddleBot.position.set(0, -heddleH * 0.5, 0);
  heddleOffset.add(heddleBot);
  heddleBarGeo.dispose();

  const heddleStileGeo = makeRoundedBox(0.024 * S, heddleH + 0.012 * S, 0.024 * S, 0.005 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const stile = makeMesh(`loom_heddle_stile_${sx > 0 ? 'l' : 'r'}`, heddleStileGeo, matDarkWood);
    stile.position.set(sx * (heddleW * 0.5 - 0.012 * S), 0, 0);
    heddleOffset.add(stile);
  }
  heddleStileGeo.dispose();

  // Vertical brass heddle slats + eyelet beads
  for (let i = 0; i < warpStrandCount; i++) {
    const u = i / (warpStrandCount - 1);
    const hx = (u - 0.5) * (clothW * 0.92);
    makeStrutBetween(`loom_heddle_wire_${i}`, [hx, -heddleH * 0.48, 0], [hx, heddleH * 0.48, 0], 0.0042 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: heddleOffset });
    const eyeBead = makeMesh(`loom_heddle_eye_${i}`, rivetGeo, matBrass);
    eyeBead.position.set(hx, 0, 0);
    heddleOffset.add(eyeBead);
  }

  // Overhead crown pulleys + suspension cords
  const pulleyGeo = makeLatheProfile([
    [0, -0.014 * S], [L.rPulley, -0.014 * S], [L.rPulley * 0.76, 0], [L.rPulley, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const px = sx * (heddleW * 0.34);
    const pulley = makeMesh(`loom_crown_pulley_${sx > 0 ? 'l' : 'r'}`, pulleyGeo, matBrass);
    pulley.rotation.z = Math.PI * 0.5;
    pulley.position.set(px, L.crownY - 0.068 * S, L.heddleZ);
    animGroup.add(pulley);
    makeStrutBetween(`loom_pulley_bracket_${sx > 0 ? 'l' : 'r'}`, [px, L.crownY - 0.02 * S, L.heddleZ], [px, L.crownY - 0.068 * S, L.heddleZ], 0.009 * S, matIron, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
    makeStrutBetween(`loom_heddle_cord_${sx > 0 ? 'l' : 'r'}`, [px, L.crownY - 0.072 * S, L.heddleZ], [px, L.webY + heddleLift + heddleH * 0.5, L.heddleZ], 0.0045 * S, matWarp, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
  }
  pulleyGeo.dispose();

  // ---- 6. Swinging Beater / Reed Frame (Mandatory `lever_pivot` Hinge) ----
  const beaterAngle = Math.cos(weavePhase * Math.PI * 2) * 0.14 + 0.05;
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.beaterHingeY, L.beaterHingeZ], {
    role: 'beater_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-26, 22] },
    defaultOpenRatio: weavePhase
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_swing_offset', { rot: [beaterAngle, 0, 0] });

  const beaterArmLen = L.beaterHingeY - (L.webY - 0.065 * S);
  const beaterW = L.innerW - 0.028 * S;
  const beaterArmGeo = makeRoundedBox(0.030 * S, beaterArmLen, 0.036 * S, 0.007 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const arm = makeMesh(`loom_beater_arm_${sx > 0 ? 'l' : 'r'}`, beaterArmGeo, matWood);
    arm.position.set(sx * (beaterW * 0.5 - 0.015 * S), -beaterArmLen * 0.5, 0);
    leverOffset.add(arm);

    const pivotPin = makeMesh(`loom_beater_pin_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    pivotPin.position.set(sx * (beaterW * 0.5 + 0.006 * S), 0, 0);
    leverOffset.add(pivotPin);
  }
  beaterArmGeo.dispose();

  // Beater top hand-cap rail + central brass grip affordance + bottom shuttle race
  const beaterCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(beaterW + 0.02 * S, 0.042 * S, 0.048 * S, 0.011 * S, 2, smooth));
  const beaterCap = markNamedPart(makeMesh('loom_beater_cap', beaterCapGeo, matDarkWood));
  beaterCap.position.set(0, -beaterArmLen + 0.135 * S, 0);
  leverOffset.add(beaterCap);
  beaterCapGeo.dispose();

  const beaterGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.050 * S, 0.056 * S, 0.012 * S, 2, smooth));
  const beaterGrip = makeMesh('loom_beater_brass_grip', beaterGripGeo, matBrass);
  beaterGrip.position.set(0, -beaterArmLen + 0.135 * S, 0);
  leverOffset.add(beaterGrip);
  beaterGripGeo.dispose();

  const beaterRaceGeo = makeRoundedBox(beaterW + 0.01 * S, 0.036 * S, 0.058 * S, 0.008 * S, 2, smooth);
  const beaterRace = makeMesh('loom_beater_race', beaterRaceGeo, matWood);
  beaterRace.position.set(0, -beaterArmLen + 0.018 * S, 0.008 * S);
  leverOffset.add(beaterRace);
  beaterRaceGeo.dispose();

  // Vertical iron reed dents inside beater
  const reedCount = 11;
  for (let i = 0; i < reedCount; i++) {
    const u = i / (reedCount - 1);
    const rx = (u - 0.5) * (clothW * 0.96);
    makeStrutBetween(`loom_reed_dent_${i}`, [rx, -beaterArmLen + 0.030 * S, 0], [rx, -beaterArmLen + 0.125 * S, 0], 0.0036 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: leverOffset });
  }

  // ---- 7. Wooden Boat Shuttle Pivot (prismatic_slide on X) ----
  const shuttleX = Math.sin(weavePhase * Math.PI * 2) * (clothW * 0.28);
  const shuttlePivot = markNamedPart(mountPivotAtLocal('shuttle_pivot', animGroup, [0, L.webY + 0.022 * S, L.fellZ - 0.045 * S], {
    role: 'weaving_shuttle',
    kind: 'prismatic_slide',
    axes: ['x'],
    limitsMeters: { x: [-clothW * 0.36, clothW * 0.36] },
    defaultOpenRatio: weavePhase
  }));
  const shuttleOffset = makeOffsetGroup(shuttlePivot, 'shuttle_slide_offset', { pos: [shuttleX, 0, 0] });

  const shuttlePts = [
    [-0.135 * S, 0], [-0.075 * S, 0.026 * S], [0.075 * S, 0.026 * S],
    [0.135 * S, 0], [0.075 * S, -0.026 * S], [-0.075 * S, -0.026 * S]
  ];
  const shuttleBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shuttlePts, 0.028 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const shuttleBody = markNamedPart(makeMesh('loom_boat_shuttle', shuttleBodyGeo, matDarkWood));
  shuttleOffset.add(shuttleBody);
  shuttleBodyGeo.dispose();

  const bobbinGeo = makeLatheProfile([
    [0, -0.056 * S], [0.011 * S, -0.056 * S], [0.017 * S, -0.036 * S],
    [0.019 * S, 0], [0.017 * S, 0.036 * S], [0.011 * S, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const shuttleBobbin = makeMesh('loom_shuttle_bobbin', bobbinGeo, matYarnA);
  shuttleBobbin.rotation.z = Math.PI * 0.5;
  shuttleBobbin.position.set(0, 0.014 * S, 0);
  shuttleOffset.add(shuttleBobbin);
  bobbinGeo.dispose();

  // ---- 8. Foot Treadles + Tie-Up Cords ----
  const treadleGeo = makeRoundedBox(0.088 * S, 0.028 * S, 0.44 * S, 0.006 * S, 1, 2.4);
  for (const [ti, tx, tilt] of [[1, -0.11 * S, 0.08], [2, 0.11 * S, -0.05]]) {
    const treadle = makeMesh(`loom_treadle_${ti}`, treadleGeo, matWood);
    treadle.position.set(tx, L.treadleY, L.castleZ + 0.12 * S);
    treadle.rotation.x = tilt;
    animGroup.add(treadle);
    makeStrutBetween(`loom_treadle_cord_${ti}`, [tx, L.treadleY + 0.01 * S, L.heddleZ], [tx, L.webY + heddleLift - heddleH * 0.5, L.heddleZ], 0.0042 * S, matWarp, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
  }
  treadleGeo.dispose();

  // ---- 9. Always-On Asymmetric Brass Weaver's Lantern (+X Castle Post) ----
  const lanX = L.halfW + 0.135 * S;
  const lanY = L.castleH - 0.14 * S;
  const lanZ = L.castleZ + 0.04 * S;
  makeStrutBetween('loom_lantern_arm', [L.halfW, L.castleH - 0.06 * S, L.castleZ], [lanX, lanY + 0.085 * S, lanZ], 0.012 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('loom_lantern_brace', [L.halfW, L.castleH - 0.20 * S, L.castleZ], [lanX - 0.04 * S, lanY + 0.075 * S, lanZ], 0.009 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup });
  makeStrutBetween('loom_lantern_chain', [lanX, lanY + 0.085 * S, lanZ], [lanX, lanY + 0.048 * S, lanZ], 0.006 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });

  const lanCapGeo = makeLatheProfile([
    [0, -0.082 * S], [L.rLantern * 0.96, -0.082 * S], [L.rLantern * 1.06, -0.064 * S],
    [L.rLantern * 0.78, -0.056 * S], [0, -0.056 * S]
  ], 12);
  const lanRoofGeo = makeLatheProfile([
    [0, 0.020 * S], [L.rLantern * 1.18, 0.020 * S], [L.rLantern * 0.82, 0.046 * S],
    [L.rLantern * 0.34, 0.064 * S], [0, 0.074 * S]
  ], 12);
  const lanGlassGeo = makeLatheProfile([
    [0, -0.056 * S], [L.rLantern * 0.74, -0.056 * S], [L.rLantern * 0.84, -0.018 * S],
    [L.rLantern * 0.76, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const lanCoreGeo = makeLatheProfile([
    [0, -0.042 * S], [L.rLantern * 0.34, -0.036 * S], [L.rLantern * 0.42, -0.015 * S],
    [L.rLantern * 0.22, 0.010 * S], [0, 0.018 * S]
  ], 10);

  const lanBase = makeMesh('loom_lantern_base', lanCapGeo, matBrass);
  lanBase.position.set(lanX, lanY, lanZ);
  animGroup.add(lanBase);

  const lanRoof = markNamedPart(makeMesh('loom_lantern_hood', lanRoofGeo, matBrass));
  lanRoof.position.set(lanX, lanY, lanZ);
  animGroup.add(lanRoof);

  const lanGlass = makeMesh('loom_lantern_glass', lanGlassGeo, matGlass, false);
  lanGlass.position.set(lanX, lanY, lanZ);
  animGroup.add(lanGlass);

  const lanCore = markNamedPart(makeMesh('loom_lantern_flame', lanCoreGeo, matLanternGlow, false));
  lanCore.position.set(lanX, lanY, lanZ);
  animGroup.add(lanCore);
  lanCapGeo.dispose(); lanRoofGeo.dispose(); lanGlassGeo.dispose(); lanCoreGeo.dispose();

  // ---- 10. Optional Side Yarn Spool Creel Rack (Structure Knob: `hasYarnRack`) ----
  if (L.hasYarnRack) {
    const rackX = L.halfW + 0.095 * S;
    const rackBarGeo = makeRoundedBox(0.036 * S, 0.036 * S, 0.42 * S, 0.007 * S, 1, 2.4);
    const rackBar = markNamedPart(makeMesh('loom_yarn_rack_bar', rackBarGeo, matDarkWood));
    rackBar.position.set(rackX, 0.68 * S, 0);
    animGroup.add(rackBar);
    rackBarGeo.dispose();

    makeStrutBetween('loom_rack_mount_f', [L.halfW, 0.68 * S, 0.14 * S], [rackX, 0.68 * S, 0.14 * S], 0.014 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('loom_rack_mount_b', [L.halfW, 0.68 * S, -0.14 * S], [rackX, 0.68 * S, -0.14 * S], 0.014 * S, matIron, { embed: 0.016 * S, radialSeg: 8, parent: animGroup });

    const spoolGeo = makeLatheProfile([
      [0, 0], [L.rSpool * 0.96, 0], [L.rSpool * 0.96, 0.014 * S],
      [L.rSpool * 0.78, 0.016 * S], [L.rSpool * 0.88, 0.068 * S],
      [L.rSpool * 0.74, 0.122 * S], [L.rSpool * 0.92, 0.124 * S],
      [L.rSpool * 0.92, 0.138 * S], [0, 0.138 * S]
    ], 14);
    const spoolMats = [matCloth, matYarnA, matYarnB];
    for (const [si, sz] of [[0, -0.135 * S], [1, 0], [2, 0.135 * S]]) {
      const spool = makeMesh(`loom_yarn_spool_${si + 1}`, spoolGeo, spoolMats[si]);
      spool.position.set(rackX, 0.695 * S, sz);
      spool.rotation.set((rand() - 0.5) * 0.06, rand() * Math.PI * 2, (rand() - 0.5) * 0.06);
      animGroup.add(spool);
      makeStrutBetween(`loom_spool_peg_${si + 1}`, [rackX, 0.68 * S, sz], [rackX, 0.855 * S, sz], 0.008 * S, matWood, { embed: 0.010 * S, radialSeg: 6, parent: animGroup });
    }
    spoolGeo.dispose();
  }
  rivetGeo.dispose();

  // ---- 11. Sockets & Colliders ----
  addSocket('top_stack', animGroup, [0, L.crownY + 0.042 * S, L.castleZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.webY + 0.018 * S, L.frontPostZ - 0.14 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('interior_socket', shuttleOffset, [0, 0.028 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_loom_frame',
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