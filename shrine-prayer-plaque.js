// Asset: shrine_prayer_plaque | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Traditional wooden shrine votive prayer plaque (ema) stand with flared eaves, braided cords, and warm night lantern.

export const meta = {
  id: 'shrine_prayer_plaque',
  name: 'Shrine Prayer Plaque',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'readable_signage', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['shrine', 'plaque', 'prayer', 'ema', 'wood', 'signage', 'lantern', 'cultural'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ground interaction point facing the hero prayer plaque',
    top_stack: 'Roof ridge apex for mounting small rooftop ornaments or birds',
    slot_1: 'Lower crossrail anchor for hanging extra votive tags or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_hinoki',
      options: ['vermilion_hinoki', 'aged_cedar', 'gilded_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.30,
      min: 0.95,
      max: 1.65,
      step: 0.05
    },
    plaqueCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasLantern: {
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
      label: 'Vermilion Hinoki Shrine Plaque',
      values: { colorway: 'vermilion_hinoki', accentColor: '', frameWidth: 1.30, plaqueCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Solo Cedar Plaque',
      values: { colorway: 'aged_cedar', accentColor: '', frameWidth: 0.95, plaqueCount: 1, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Gilded Five-Plaque Stand',
      values: { colorway: 'gilded_ebony', accentColor: '', frameWidth: 1.65, plaqueCount: 5, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Shrine',
      values: { colorway: 'vermilion_hinoki', accentColor: '#FF9E2C', frameWidth: 1.35, plaqueCount: 3, hasLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Five-Plaque Cedar Rack',
      values: { colorway: 'aged_cedar', accentColor: '#00E5FF', frameWidth: 1.45, plaqueCount: 5, hasLantern: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stone_shrine_lantern',
    'wooden_offering_box',
    'hanging_paper_talisman',
    'torii_wooden_signpost'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, evalFlaredRoofY, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_hinoki', 'aged_cedar', 'gilded_ebony'], 'vermilion_hinoki');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameWidth = clamp(options.frameWidth, 0.95, 1.65, 1.30);
  const plaqueCount = clampInt(options.plaqueCount, 1, 5, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameWidth, plaqueCount, hasLantern, nightMode, scale: scaleVal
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
    vermilion_hinoki: {
      frame: '#B5382B',
      plaque: '#DFC08E',
      roof: '#3B424D',
      stone: '#7C848F',
      cord: '#C93B4B',
      brass: '#D8A84E',
      iron: '#363D47',
      glow: '#FF9E2C'
    },
    aged_cedar: {
      frame: '#6F4A2E',
      plaque: '#D2B07E',
      roof: '#49423B',
      stone: '#84888C',
      cord: '#355E8C',
      brass: '#C6994B',
      iron: '#3E434A',
      glow: '#FFB14A'
    },
    gilded_ebony: {
      frame: '#33363E',
      plaque: '#E4CAA0',
      roof: '#272C35',
      stone: '#6D7480',
      cord: '#B83244',
      brass: '#E5B952',
      iron: '#2B3038',
      glow: '#FFAE38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_hinoki;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const frameW = frameWidth * S;
  const postW = 0.095 * S;
  const postD = 0.095 * S;
  const postHalfSpan = frameW * 0.5 - postW * 0.5;
  const plinthBaseW = 0.24 * S;
  const plinthBaseD = 0.30 * S;
  const plinthBaseH = 0.11 * S;
  const plinthCapW = 0.168 * S;
  const plinthCapD = 0.228 * S;
  const plinthCapH = 0.075 * S;
  const plinthTopY = plinthBaseH + plinthCapH;
  const eaveY = 1.62 * S;
  const postH = eaveY - plinthTopY + 0.03 * S;
  const topBeamY = eaveY - 0.11 * S;
  const hangRailY = topBeamY - 0.14 * S;
  const lowRailY = plinthTopY + 0.34 * S;
  const roofW = frameW + 0.50 * S;
  const roofD = 0.60 * S;
  const roofPitchH = 0.24 * S;
  const roofThick = 0.052 * S;
  const roofSag = 0.14;
  const roofPeakY = eaveY + evalFlaredRoofY(0, 0, roofW, roofPitchH, roofD, roofSag, 'x') + 0.055 * S;
  const heroW = 0.44 * S;
  const heroSideH = 0.25 * S;
  const heroPeakH = 0.36 * S;
  const heroD = 0.038 * S;
  const heroCenterY = hangRailY - 0.36 * S;
  const rRail = 0.021 * S;
  const rCord = 0.0085 * S;
  const rLantern = 0.095 * S;
  const rGem = 0.022 * S;

  const L = strictLayout({
    S, frameW, postW, postD, postHalfSpan,
    plinthBaseW, plinthBaseD, plinthBaseH, plinthCapW, plinthCapD, plinthCapH, plinthTopY,
    eaveY, postH, topBeamY, hangRailY, lowRailY,
    roofW, roofD, roofPitchH, roofThick, roofSag, roofPeakY,
    heroW, heroSideH, heroPeakH, heroD, heroCenterY,
    rRail, rCord, rLantern, rGem, plaqueCount, hasLantern
  });

  const matStone = makeMat('mat_plaque_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_plaque_frame', 'wood_natural', {
    color: pal.frame, roughness: 0.72, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matPlaqueWood = makeMat('mat_plaque_wood', 'primary_surface', {
    color: pal.plaque, roughness: 0.66, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matRoof = makeMat('mat_plaque_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.78, metalness: 0.04, microTexture: true, microKind: 'roof_tiles'
  });
  const matCord = makeMat('mat_plaque_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_plaque_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_plaque_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLanternPaper = makeMat('mat_lantern_paper', 'emissive_core', {
    color: '#FFF4DC',
    roughness: 0.46,
    metalness: 0.02,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSealGlow = makeMat('mat_seal_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_hinoki;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plaque_stone) matByName.mat_plaque_stone.color.set(p.stone);
    if (matByName.mat_plaque_frame) matByName.mat_plaque_frame.color.set(p.frame);
    if (matByName.mat_plaque_wood) matByName.mat_plaque_wood.color.set(p.plaque);
    if (matByName.mat_plaque_roof) matByName.mat_plaque_roof.color.set(p.roof);
    if (matByName.mat_plaque_cord) matByName.mat_plaque_cord.color.set(p.cord);
    if (matByName.mat_plaque_brass) matByName.mat_plaque_brass.color.set(p.brass);
    if (matByName.mat_plaque_iron) matByName.mat_plaque_iron.color.set(p.iron);
    if (matByName.mat_lantern_paper) {
      setDayEmissive(matByName.mat_lantern_paper, gHex, 0.14);
      setNightEmissive(matByName.mat_lantern_paper, gHex, 1.45);
    }
    if (matByName.mat_seal_glow) {
      matByName.mat_seal_glow.color.set(gHex);
      setDayEmissive(matByName.mat_seal_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_seal_glow, gHex, 1.15);
    }
  });

  // 1. Stone Plinth Bases & Twin Timber Posts
  const plinthBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBaseW, L.plinthBaseH, L.plinthBaseD, 0.016 * S, 2, 2.4, 0.94));
  const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthCapW, L.plinthCapH, L.plinthCapD, 0.014 * S, 2, 2.4, 0.92));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, 2.5));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022 * S, 0.055 * S, L.postD + 0.022 * S, 0.010 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const [idx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postHalfSpan;

    const pBase = markNamedPart(makeMesh(`plinth_base_${tag}`, plinthBaseGeo, matStone));
    pBase.position.set(px, L.plinthBaseH * 0.5, 0);
    animGroup.add(pBase);

    const pCap = makeMesh(`plinth_cap_${tag}`, plinthCapGeo, matStone);
    pCap.position.set(px, L.plinthBaseH + L.plinthCapH * 0.5, 0);
    animGroup.add(pCap);

    const post = markNamedPart(makeMesh(`frame_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.plinthTopY - 0.015 * S + L.postH * 0.5, 0);
    animGroup.add(post);

    const botCollar = makeMesh(`post_collar_bot_${tag}`, collarGeo, matBrass);
    botCollar.position.set(px, L.plinthTopY + 0.032 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`post_collar_top_${tag}`, collarGeo, matBrass);
    topCollar.position.set(px, L.topBeamY - 0.08 * S, 0);
    animGroup.add(topCollar);

    for (const sz of [-1, 1]) {
      const brace = makeStrutBetween(
        `post_brace_${tag}_${sz > 0 ? 'f' : 'b'}`,
        [px, L.plinthTopY + 0.20 * S, sz * (L.postD * 0.35)],
        [px, L.plinthBaseH + 0.04 * S, sz * (L.plinthBaseD * 0.38)],
        [0.020 * S, 0.024 * S],
        matFrame,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
      brace.userData.idx = idx;
    }

    const rFront = makeMesh(`post_rivet_${tag}`, rivetGeo, matBrass);
    rFront.position.set(px, L.topBeamY, L.postD * 0.5 + 0.012 * S);
    animGroup.add(rFront);
  }
  plinthBaseGeo.dispose();
  plinthCapGeo.dispose();
  postGeo.dispose();
  collarGeo.dispose();

  // 2. Crossbeams, Rails & Eave Rafters
  const topBeamW = L.frameW + 0.28 * S;
  const topBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(topBeamW, 0.088 * S, L.postD + 0.018 * S, 0.014 * S, 2, 2.5));
  const topBeam = markNamedPart(makeMesh('frame_top_beam', topBeamGeo, matFrame));
  topBeam.position.set(0, L.topBeamY, 0);
  animGroup.add(topBeam);
  topBeamGeo.dispose();

  const beamCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.102 * S, L.postD + 0.030 * S, 0.008 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`beam_cap_${sx > 0 ? 'l' : 'r'}`, beamCapGeo, matBrass);
    cap.position.set(sx * (topBeamW * 0.5 - 0.008 * S), L.topBeamY, 0);
    animGroup.add(cap);
  }
  beamCapGeo.dispose();

  const hangRail = markNamedPart(makeStrutBetween(
    'plaque_hang_rail',
    [-L.postHalfSpan, L.hangRailY, 0],
    [L.postHalfSpan, L.hangRailY, 0],
    L.rRail,
    matIron,
    { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
  ));
  hangRail.castShadow = true;

  const lowRailW = L.postHalfSpan * 2 - L.postW * 0.55;
  const lowRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowRailW, 0.056 * S, 0.064 * S, 0.010 * S, 2, 2.5));
  const lowRail = markNamedPart(makeMesh('frame_low_rail', lowRailGeo, matFrame));
  lowRail.position.set(0, L.lowRailY, 0);
  animGroup.add(lowRail);
  lowRailGeo.dispose();

  const footRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(lowRailW, 0.048 * S, 0.054 * S, 0.010 * S, 2, 2.5));
  const footRail = makeMesh('frame_foot_rail', footRailGeo, matFrame);
  footRail.position.set(0, L.plinthTopY + 0.075 * S, 0);
  animGroup.add(footRail);
  footRailGeo.dispose();

  // Center crest medallion on top beam (+Z)
  const crestFrameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.062 * S, 0.045 * S], [0.062 * S, 0.045 * S], [0.048 * S, -0.052 * S], [0, -0.072 * S], [-0.048 * S, -0.052 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }
  ));
  const crestFrame = markNamedPart(makeMesh('beam_crest_frame', crestFrameGeo, matBrass));
  crestFrame.position.set(0, L.topBeamY, (L.postD + 0.018 * S) * 0.5 + 0.006 * S);
  animGroup.add(crestFrame);
  crestFrameGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const crestGem = makeMesh('beam_crest_gem', crestGemGeo, matSealGlow, false);
  crestGem.position.set(0, L.topBeamY - 0.004 * S, (L.postD + 0.018 * S) * 0.5 + 0.022 * S);
  animGroup.add(crestGem);
  crestGemGeo.dispose();

  // 3. Flared Shrine Roof & Ridge Finials
  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('shrine_flared_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.eaveY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeY = L.eaveY + evalFlaredRoofY(0, 0, L.roofW, L.roofPitchH, L.roofD, L.roofSag, 'x') + 0.026 * S;
  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.05 * S, 0.062 * S, 0.072 * S, 0.012 * S, 2, 2.5));
  const ridgeMesh = markNamedPart(makeMesh('roof_ridge_beam', ridgeGeo, matFrame));
  ridgeMesh.position.set(0, ridgeY, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.038 * S], [0.036 * S, -0.038 * S], [0.048 * S, 0.056 * S], [-0.016 * S, 0.046 * S]],
    0.046 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`roof_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(sx * (L.roofW * 0.5 + 0.018 * S), ridgeY + 0.028 * S, 0);
    if (sx < 0) finial.rotation.y = Math.PI;
    animGroup.add(finial);

    makeStrutBetween(
      `eave_rafter_${sx > 0 ? 'l' : 'r'}`,
      [sx * L.postHalfSpan, L.topBeamY + 0.015 * S, 0],
      [sx * (L.postHalfSpan + 0.16 * S), L.eaveY + 0.018 * S, 0],
      0.019 * S,
      matFrame,
      { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
  }
  finialGeo.dispose();

  // 4. Hero Pentagonal Prayer Plaque (Center, gentle breeze sway pivot)
  const plaqueHeroPivot = markNamedPart(mountPivotAtLocal('plaque_hero_pivot', animGroup, [0, L.hangRailY, 0], {
    role: 'hanging_sign',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  const heroLocalY = L.heroCenterY - L.hangRailY;
  const hw = L.heroW * 0.5;
  const hBot = -L.heroPeakH * 0.5;
  const hEave = hBot + L.heroSideH;
  const hPeak = L.heroPeakH * 0.5;
  const heroPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-hw, hBot], [hw, hBot], [hw, hEave], [0, hPeak], [-hw, hEave]],
    L.heroD, 0.009 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }
  ));
  const heroPlaqueMesh = markNamedPart(makeMesh('plaque_hero_board', heroPlaqueGeo, matPlaqueWood));
  heroPlaqueMesh.position.set(0, heroLocalY, 0);
  plaqueHeroPivot.add(heroPlaqueMesh);
  heroPlaqueGeo.dispose();

  // Twin braided silk cords & grommets suspending hero plaque
  const grommetGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cx = sx * 0.072 * S;
    const topAttachY = heroLocalY + hPeak - 0.048 * S;

    const cordGeo = makeTaperedTube(
      [
        [cx * 0.92, 0.016 * S, 0],
        [cx * 0.96, topAttachY * 0.45, 0.004 * S],
        [cx, topAttachY, 0]
      ],
      [L.rCord, L.rCord * 0.95, L.rCord],
      10,
      8,
      { profile: 'round', capEnds: true }
    );
    const cordMesh = makeMesh(`plaque_hero_cord_${tag}`, cordGeo, matCord);
    plaqueHeroPivot.add(cordMesh);
    cordGeo.dispose();

    const grommet = makeMesh(`plaque_hero_grommet_${tag}`, grommetGeo, matBrass);
    grommet.position.set(cx, topAttachY + 0.004 * S, 0);
    plaqueHeroPivot.add(grommet);

    // Rail knot ring
    const railRing = makeMesh(`plaque_rail_knot_${tag}`, grommetGeo, matCord);
    railRing.rotation.y = Math.PI * 0.5;
    railRing.position.set(cx * 0.92, 0, 0);
    plaqueHeroPivot.add(railRing);
  }
  grommetGeo.dispose();

  // Brass corner protectors & rivets on hero plaque
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.048 * S, L.heroD + 0.012 * S, 0.008 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    for (const [cyTag, cyPos] of [['bot', hBot + 0.018 * S], ['mid', hEave - 0.016 * S]]) {
      const corner = makeMesh(`plaque_corner_${sx > 0 ? 'l' : 'r'}_${cyTag}`, cornerGeo, matBrass);
      corner.position.set(sx * (hw - 0.016 * S), heroLocalY + cyPos, 0);
      plaqueHeroPivot.add(corner);

      const rv = makeMesh(`plaque_rivet_${sx > 0 ? 'l' : 'r'}_${cyTag}`, rivetGeo, matBrass);
      rv.position.set(sx * (hw - 0.016 * S), heroLocalY + cyPos, L.heroD * 0.5 + 0.009 * S);
      plaqueHeroPivot.add(rv);
    }
  }
  cornerGeo.dispose();

  // Hanging crimson silk tassel on bottom center of hero plaque
  const tasselGeo = makeLatheProfile(
    [[0, -0.095 * S], [0.022 * S, -0.088 * S], [0.016 * S, -0.032 * S], [0.011 * S, -0.014 * S], [0.015 * S, 0], [0, 0]],
    10
  );
  const heroTassel = markNamedPart(makeMesh('plaque_hero_tassel', tasselGeo, matCord));
  heroTassel.position.set(0, heroLocalY + hBot + 0.008 * S, 0);
  plaqueHeroPivot.add(heroTassel);

  // Front 512px artwork decal (rising sun, golden clouds, shrine wave motif)
  const matFrontDecal = makeCanvasDecal('mat_plaque_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C3024';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 32, w - 64, h - 64);

    // Rising sun disc
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, 72, 0, Math.PI * 2);
    ctx2d.fill();

    // Stylized mountain silhouette
    ctx2d.fillStyle = '#38465C';
    ctx2d.beginPath();
    ctx2d.moveTo(56, h * 0.72);
    ctx2d.lineTo(w * 0.38, h * 0.44);
    ctx2d.lineTo(w * 0.56, h * 0.60);
    ctx2d.lineTo(w * 0.70, h * 0.48);
    ctx2d.lineTo(w - 56, h * 0.72);
    ctx2d.closePath();
    ctx2d.fill();

    // Golden cloud bands
    ctx2d.fillStyle = '#E5B952';
    ctx2d.fillRect(64, h * 0.25, 118, 16);
    ctx2d.fillRect(w - 182, h * 0.31, 118, 16);

    // Blessing banner caption
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PEACE · HARMONY', w * 0.5, h * 0.86, w - 96);

    // Red hanko seal
    ctx2d.fillStyle = '#B5382B';
    ctx2d.fillRect(w - 104, h * 0.54, 44, 44);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(w - 98, h * 0.54 + 6, 32, 32);
  }, { width: 512, height: 384, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('plaque_hero_front_decal', heroPlaqueMesh, matFrontDecal, [L.heroW * 0.80, L.heroSideH * 0.86], {
    face: '+z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: plaqueHeroPivot
  });

  // Back 256px ruled wish-writing decal so back_34 has crisp handcrafted detail
  const matBackDecal = makeCanvasDecal('mat_plaque_back_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E4726';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = 'rgba(110, 71, 38, 0.55)';
    ctx2d.lineWidth = 3;
    for (let i = 1; i <= 4; i++) {
      const ly = 36 + i * 32;
      ctx2d.beginPath();
      ctx2d.moveTo(32, ly);
      ctx2d.lineTo(w - 32, ly);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#B5382B';
    ctx2d.fillRect(30, h - 54, 28, 28);
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.font = 'bold 20px serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('SHRINE WISH', w - 30, h - 34, w - 90);
  }, { width: 256, height: 192, roughness: 0.64, metalness: 0.02 });

  mountSurfaceDecal('plaque_hero_back_decal', heroPlaqueMesh, matBackDecal, [L.heroW * 0.74, L.heroSideH * 0.78], {
    face: '-z',
    offsetUV: [0, -0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: plaqueHeroPivot
  });

  // 5. Flanking Votive Plaques (structure knob: plaqueCount 1..5)
  const extraCount = L.plaqueCount - 1;
  if (extraCount > 0) {
    const miniW = 0.18 * S;
    const miniSideH = 0.125 * S;
    const miniPeakH = 0.175 * S;
    const miniD = 0.024 * S;
    const mhw = miniW * 0.5;
    const mBot = -miniPeakH * 0.5;
    const mEave = mBot + miniSideH;
    const mPeak = miniPeakH * 0.5;

    const miniGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-mhw, mBot], [mhw, mBot], [mhw, mEave], [0, mPeak], [-mhw, mEave]],
      miniD, 0.005 * S, { axis: 'z', cornerRadius: 0.007 * S, bevelSegments: 1 }
    ));

    const matMiniDecal = makeCanvasDecal('mat_mini_plaque_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#9C3024';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#5A3A22';
      ctx2d.fillRect(26, h * 0.72, w - 52, 8);
    }, { width: 128, height: 128, roughness: 0.62, metalness: 0.02 });

    const sideClearMin = L.heroW * 0.5 + miniW * 0.5 + 0.045 * S;
    const sideClearMax = L.postHalfSpan - L.postW * 0.5 - miniW * 0.5 - 0.030 * S;
    const safeMidX = Math.max(sideClearMin, Math.min(sideClearMax, (sideClearMin + sideClearMax) * 0.5));

    const miniSlots = [];
    if (extraCount >= 1) miniSlots.push({ x: -safeMidX, yRail: L.hangRailY, drop: 0.25 * S });
    if (extraCount >= 2) miniSlots.push({ x: safeMidX, yRail: L.hangRailY, drop: 0.27 * S });
    if (extraCount >= 3) miniSlots.push({ x: -L.heroW * 0.42, yRail: L.lowRailY, drop: 0.16 * S });
    if (extraCount >= 4) miniSlots.push({ x: L.heroW * 0.42, yRail: L.lowRailY, drop: 0.17 * S });

    for (const [mIdx, slot] of miniSlots.entries()) {
      const mY = slot.yRail - slot.drop;
      const mPlaque = makeMesh(`votive_plaque_${mIdx + 1}`, miniGeo, matPlaqueWood);
      mPlaque.position.set(slot.x, mY, 0.004 * S);
      mPlaque.rotation.set(0, (rand() - 0.5) * 0.07, (rand() - 0.5) * 0.08);
      animGroup.add(mPlaque);

      makeStrutBetween(
        `votive_cord_${mIdx + 1}`,
        [slot.x, slot.yRail, 0],
        [slot.x, mY + mPeak - 0.015 * S, 0.004 * S],
        0.0055 * S,
        matCord,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );

      mountSurfaceDecal(`votive_decal_${mIdx + 1}`, mPlaque, matMiniDecal, [miniW * 0.72, miniSideH * 0.78], {
        face: '+z',
        offsetUV: [0, -0.018 * S],
        surfaceOffset: 0.004 * S,
        parent: animGroup
      });
    }
    miniGeo.dispose();
  }

  // 6. Optional Hanging Paper Shrine Lantern (+X asymmetric focal accent)
  if (L.hasLantern) {
    const bracketBaseX = L.postHalfSpan + L.postW * 0.42;
    const bracketY = L.topBeamY - 0.04 * S;
    const lanternX = bracketBaseX + 0.23 * S;
    const lanternTopY = bracketY - 0.11 * S;
    const lanternH = 0.25 * S;

    const armGeo = makeTaperedTube(
      [
        [bracketBaseX - 0.02 * S, bracketY, 0],
        [bracketBaseX + 0.12 * S, bracketY + 0.025 * S, 0],
        [lanternX, bracketY + 0.010 * S, 0],
        [lanternX, bracketY - 0.028 * S, 0]
      ],
      [0.015 * S, 0.013 * S, 0.012 * S, 0.010 * S],
      10,
      8,
      { profile: 'round', capEnds: true }
    );
    const armMesh = markNamedPart(makeMesh('lantern_bracket_arm', armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'lantern_bracket_brace',
      [bracketBaseX - 0.01 * S, bracketY - 0.16 * S, 0],
      [bracketBaseX + 0.14 * S, bracketY + 0.015 * S, 0],
      0.010 * S,
      matIron,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      'lantern_hang_rod',
      [lanternX, bracketY - 0.020 * S, 0],
      [lanternX, lanternTopY + 0.008 * S, 0],
      0.006 * S,
      matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
    );

    const lanternBodyGeo = makeLatheProfile(
      [
        [0, -lanternH * 0.5],
        [L.rLantern * 0.62, -lanternH * 0.48],
        [L.rLantern * 0.96, -lanternH * 0.22],
        [L.rLantern, 0],
        [L.rLantern * 0.96, lanternH * 0.22],
        [L.rLantern * 0.62, lanternH * 0.48],
        [0, lanternH * 0.5]
      ],
      16
    );
    const lanternCenterY = lanternTopY - lanternH * 0.5;
    const lanternMesh = markNamedPart(makeMesh('shrine_lantern_body', lanternBodyGeo, matLanternPaper, false));
    lanternMesh.position.set(lanternX, lanternCenterY, 0);
    animGroup.add(lanternMesh);
    lanternBodyGeo.dispose();

    const capGeo = makeLatheProfile(
      [[0, -0.014 * S], [L.rLantern * 0.68, -0.014 * S], [L.rLantern * 0.72, 0.014 * S], [0, 0.014 * S]],
      14
    );
    for (const [cTag, cY] of [['top', lanternTopY], ['bot', lanternTopY - lanternH]]) {
      const cap = makeMesh(`shrine_lantern_cap_${cTag}`, capGeo, matFrame);
      cap.position.set(lanternX, cY, 0);
      animGroup.add(cap);
    }
    capGeo.dispose();

    for (const [rIdx, ry] of [-0.065 * S, 0, 0.065 * S].entries()) {
      const ribR = L.rLantern * (ry === 0 ? 1.01 : 0.94);
      const ribGeo = new THREE.TorusGeometry(ribR, 0.005 * S, 6, 16);
      const rib = makeMesh(`shrine_lantern_rib_${rIdx + 1}`, ribGeo, matIron);
      rib.rotation.x = Math.PI * 0.5;
      rib.position.set(lanternX, lanternCenterY + ry, 0);
      animGroup.add(rib);
      ribGeo.dispose();
    }

    const lanternTassel = makeMesh('shrine_lantern_tassel', tasselGeo, matCord);
    lanternTassel.position.set(lanternX, lanternTopY - lanternH - 0.006 * S, 0);
    animGroup.add(lanternTassel);
  }

  tasselGeo.dispose();
  rivetGeo.dispose();

  // 7. Sockets & Analytical Collider
  addSocket('front_entry', animGroup, [0, 0, L.plinthBaseD * 0.5 + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.roofPeakY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.lowRailY, 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_prayer_plaque_stand',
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