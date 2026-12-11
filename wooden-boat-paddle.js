// Asset: wooden_boat_paddle | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Sculpted artisan canoe/boat paddle with brass tip guard, dihedral spine, spiral leather grip,
// compass medallions, ergonomic T-grip, and toggleable braided dock lanyard with cork bobber.

export const meta = {
  id: 'wooden_boat_paddle',
  name: 'Artisan Wooden Boat Paddle',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equippable_tool', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'boat', 'paddle', 'oar', 'canoe', 'wood', 'maritime', 'outdoor'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
  socketDescriptions: {
    grip: 'Primary lower-shaft leather grip anchor for handheld rowing or display racks',
    grip_offhand: 'Upper T-grip handle anchor for two-handed paddling poses',
    top_stack: 'Top center of T-grip handle for hanging charms or small accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_classic',
      options: ['cedar_classic', 'driftwood_nordic', 'lacquered_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    paddleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.18,
      max: 1.78,
      step: 0.06
    },
    bladeWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasDockLanyard: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cedar Canoe Paddle',
      values: { colorway: 'cedar_classic', accentColor: '', paddleHeight: 1.48, bladeWidth: 0.24, hasDockLanyard: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dinghy Oar',
      values: { colorway: 'driftwood_nordic', accentColor: '', paddleHeight: 1.18, bladeWidth: 0.18, hasDockLanyard: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Expedition Paddle',
      values: { colorway: 'lacquered_mahogany', accentColor: '', paddleHeight: 1.78, bladeWidth: 0.32, hasDockLanyard: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Beacon Paddle',
      values: { colorway: 'driftwood_nordic', accentColor: '#00E5FF', paddleHeight: 1.54, bladeWidth: 0.26, hasDockLanyard: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Racing Scull',
      values: { colorway: 'lacquered_mahogany', accentColor: '#FF9E2C', paddleHeight: 1.42, bladeWidth: 0.30, hasDockLanyard: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rowboat',
    'cozy_dock_lantern',
    'woven_tackle_basket',
    'coiled_mooring_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_classic', 'driftwood_nordic', 'lacquered_mahogany'], 'cedar_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const paddleHeight = clamp(options.paddleHeight, 1.18, 1.78, 1.48);
  const bladeWidth = clamp(options.bladeWidth, 0.18, 0.32, 0.24);
  const hasDockLanyard = options.hasDockLanyard !== undefined ? Boolean(options.hasDockLanyard) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, paddleHeight, bladeWidth, hasDockLanyard, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    cedar_classic:      { wood: '#A86E3E', woodDark: '#5E381E', brass: '#D4A24C', leather: '#5A3A22', rope: '#D8C4A0', cork: '#C89B6E', bobber: '#C93B4B', glow: '#FF9E2C' },
    driftwood_nordic:   { wood: '#8E8478', woodDark: '#4D4742', brass: '#B8C4D0', leather: '#3B4A58', rope: '#CBD4DC', cork: '#B8A286', bobber: '#2F6FD6', glow: '#00E5FF' },
    lacquered_mahogany: { wood: '#7A3A26', woodDark: '#3E1E16', brass: '#E2B456', leather: '#4A261B', rope: '#E2C89C', cork: '#C48C5A', bobber: '#3B8C5A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_classic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = paddleHeight * S;
  const bladeH = totalH * 0.39;
  const bladeW = bladeWidth * S;
  const bladeDepth = 0.014 * S;
  const bladeBevel = 0.005 * S;
  const tipGuardH = 0.042 * S;
  const rShaft = 0.021 * S;
  const rCollar = 0.030 * S;
  const throatY = bladeH + 0.012 * S;
  const tgripY = totalH - 0.036 * S;
  const rTgrip = 0.023 * S;
  const gripLowY0 = throatY + (tgripY - throatY) * 0.22;
  const gripLowY1 = throatY + (tgripY - throatY) * 0.50;
  const gripCenterY = (gripLowY0 + gripLowY1) * 0.5;
  const medallionY = tipGuardH + (bladeH - tipGuardH) * 0.52;
  const rMedallion = Math.min(bladeW * 0.22, 0.044 * S);
  const rRope = 0.0075 * S;
  const rBobber = 0.026 * S;

  const L = strictLayout({
    S, totalH, bladeH, bladeW, bladeDepth, bladeBevel, tipGuardH,
    rShaft, rCollar, throatY, tgripY, rTgrip,
    gripLowY0, gripLowY1, gripCenterY, medallionY, rMedallion,
    rRope, rBobber
  });

  const matWood = makeMat('mat_paddle_wood', 'wood_natural', {
    color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.72, metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_paddle_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_paddle_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_paddle_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
  });
  const matRope = makeMat('mat_paddle_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matCork = makeMat('mat_paddle_cork', 'secondary_trim', {
    color: pal.cork, roughness: 0.86, metalness: 0.02, microKind: 'cork'
  });
  const matBobber = makeMat('mat_paddle_bobber', 'primary_surface', {
    color: pal.bobber, roughness: 0.44, metalness: 0.04
  });
  const matBeacon = makeMat('mat_paddle_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_classic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_paddle_wood) matByName.mat_paddle_wood.color.set(p.wood);
    if (matByName.mat_paddle_wood_dark) matByName.mat_paddle_wood_dark.color.set(p.woodDark);
    if (matByName.mat_paddle_brass) matByName.mat_paddle_brass.color.set(p.brass);
    if (matByName.mat_paddle_leather) matByName.mat_paddle_leather.color.set(p.leather);
    if (matByName.mat_paddle_rope) matByName.mat_paddle_rope.color.set(p.rope);
    if (matByName.mat_paddle_cork) matByName.mat_paddle_cork.color.set(p.cork);
    if (matByName.mat_paddle_bobber) matByName.mat_paddle_bobber.color.set(p.bobber);
    if (matByName.mat_paddle_beacon) {
      matByName.mat_paddle_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_paddle_beacon, gHex, 0.20);
      setNightEmissive(matByName.mat_paddle_beacon, gHex, 1.45);
    }
  });

  const hw = L.bladeW * 0.5;
  const b0 = L.tipGuardH * 0.45;
  const bSpan = L.bladeH - b0;
  const bladePts = [
    [-hw * 0.62, b0],
    [-hw * 0.96, b0 + bSpan * 0.16],
    [-hw,        b0 + bSpan * 0.42],
    [-hw * 0.84, b0 + bSpan * 0.68],
    [-hw * 0.46, b0 + bSpan * 0.88],
    [-L.rShaft * 1.38, L.bladeH + 0.016 * S],
    [ L.rShaft * 1.38, L.bladeH + 0.016 * S],
    [ hw * 0.46, b0 + bSpan * 0.88],
    [ hw * 0.84, b0 + bSpan * 0.68],
    [ hw,        b0 + bSpan * 0.42],
    [ hw * 0.96, b0 + bSpan * 0.16],
    [ hw * 0.62, b0]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeDepth, L.bladeBevel, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }), 0.10);
  const bladeMesh = markNamedPart(makeMesh('paddle_blade', bladeGeo, matWood));
  animGroup.add(bladeMesh);
  bladeGeo.dispose();

  const stripeH = bSpan * 0.62;
  const stripeGeo = makeRoundedBox(0.024 * S, stripeH, L.bladeDepth + L.bladeBevel * 2 + 0.012 * S, 0.006 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`paddle_blade_inlay_${sx > 0 ? 'l' : 'r'}`, stripeGeo, matWoodDark);
    stripe.position.set(sx * (hw * 0.54), b0 + bSpan * 0.44, 0);
    stripe.rotation.z = -sx * 0.055;
    animGroup.add(stripe);
  }
  stripeGeo.dispose();

  for (const sz of [-1, 1]) {
    const spinePts = [
      [0, b0 + bSpan * 0.14, sz * (L.bladeDepth * 0.5 + 0.003 * S)],
      [0, b0 + bSpan * 0.46, sz * (L.bladeDepth * 0.5 + 0.007 * S)],
      [0, b0 + bSpan * 0.78, sz * (L.bladeDepth * 0.5 + 0.010 * S)],
      [0, L.bladeH + 0.010 * S, sz * (L.rShaft * 0.55)]
    ];
    const spineGeo = makeTaperedTube(spinePts, [0.008 * S, 0.015 * S, 0.018 * S, 0.015 * S], 10, 8, {
      profile: 'd_trim', aspect: 0.72, normalHint: [0, 0, sz]
    });
    const spine = markNamedPart(makeMesh(`paddle_blade_spine_${sz > 0 ? 'f' : 'b'}`, spineGeo, matWoodDark));
    animGroup.add(spine);
    spineGeo.dispose();
  }

  const guardPts = [
    [-hw * 0.68, 0],
    [-hw * 0.96, L.tipGuardH * 0.72],
    [-hw * 0.88, L.tipGuardH * 1.48],
    [-hw * 0.52, L.tipGuardH * 1.05],
    [0,          L.tipGuardH * 1.18],
    [ hw * 0.52, L.tipGuardH * 1.05],
    [ hw * 0.88, L.tipGuardH * 1.48],
    [ hw * 0.96, L.tipGuardH * 0.72],
    [ hw * 0.68, 0]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.bladeDepth + 0.014 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }), 0.14);
  const guardMesh = markNamedPart(makeMesh('paddle_tip_guard', guardGeo, matBrass));
  animGroup.add(guardMesh);
  guardGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0072 * S, 8, 6);
  const guardFaceZ = (L.bladeDepth + 0.014 * S) * 0.5 + 0.006 * S;
  for (const sz of [-1, 1]) {
    for (const sx of [-1, 1]) {
      const riv = makeMesh(`tip_guard_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      riv.position.set(sx * (hw * 0.56), L.tipGuardH * 0.62, sz * guardFaceZ);
      animGroup.add(riv);
    }
  }

  const bezelProfile = [
    [0, 0],
    [L.rMedallion * 1.08, 0],
    [L.rMedallion * 1.12, 0.009 * S],
    [L.rMedallion * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, 18), 0.12);

  const compassDecalMat = makeCanvasDecal('mat_paddle_compass_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B2118', primaryColor: '#E6B84C', accentColor: glowHex
    });
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.28, clipCircle: true });

  const anchorDecalMat = makeCanvasDecal('mat_paddle_anchor_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_anchor', {
      bgColor: '#3A281A', primaryColor: '#D4A24C', accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22, clipCircle: true });

  const decalDiam = L.rMedallion * 1.72;
  const bezelF = markNamedPart(makeMesh('paddle_medallion_f', bezelGeo, matBrass));
  bezelF.rotation.x = Math.PI * 0.5;
  bezelF.position.set(0, L.medallionY, L.bladeDepth * 0.5 + 0.008 * S);
  animGroup.add(bezelF);
  mountSurfaceDecal('paddle_compass_decal_f', bezelF, compassDecalMat, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bezelB = markNamedPart(makeMesh('paddle_medallion_b', bezelGeo, matBrass));
  bezelB.rotation.x = -Math.PI * 0.5;
  bezelB.position.set(0, L.medallionY, -(L.bladeDepth * 0.5 + 0.008 * S));
  animGroup.add(bezelB);
  mountSurfaceDecal('paddle_anchor_decal_b', bezelB, anchorDecalMat, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });
  bezelGeo.dispose();

  const throatH = 0.088 * S;
  const throatGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 1.24, 0],
    [L.rCollar * 1.28, throatH * 0.24],
    [L.rCollar * 1.06, throatH * 0.55],
    [L.rCollar * 1.16, throatH * 0.78],
    [L.rCollar * 0.96, throatH],
    [0, throatH]
  ], 16), 0.12);
  const throatMesh = markNamedPart(makeMesh('paddle_throat_collar', throatGeo, matBrass));
  throatMesh.position.set(0, L.throatY - 0.026 * S, 0);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  for (const sz of [-1, 1]) {
    const gem = markNamedPart(makeMesh(`paddle_beacon_gem_${sz > 0 ? 'f' : 'b'}`, gemGeo, matBeacon, false));
    gem.position.set(0, L.throatY + 0.016 * S, sz * (L.rCollar * 1.08));
    animGroup.add(gem);
  }
  gemGeo.dispose();

  for (const sx of [-1, 1]) {
    const tRiv = makeMesh(`throat_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    tRiv.position.set(sx * (L.rCollar * 1.14), L.throatY + 0.016 * S, 0);
    animGroup.add(tRiv);
  }
  rivetGeo.dispose();

  const shaftY0 = L.throatY + 0.020 * S;
  const shaftY1 = L.tgripY + 0.008 * S;
  const shaftSpan = shaftY1 - shaftY0;
  const shaftGeo = makeLatheProfile([
    [0, shaftY0],
    [L.rShaft * 1.12, shaftY0],
    [L.rShaft * 1.00, shaftY0 + shaftSpan * 0.14],
    [L.rShaft * 1.14, L.gripCenterY],
    [L.rShaft * 0.98, shaftY0 + shaftSpan * 0.78],
    [L.rShaft * 1.08, shaftY1],
    [0, shaftY1]
  ], 16);
  const shaftMesh = markNamedPart(makeMesh('paddle_shaft', shaftGeo, matWood));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const nightBandY = L.throatY + 0.088 * S;
  const nightBandGeo = makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.24, 0],
    [L.rShaft * 1.28, 0.012 * S],
    [L.rShaft * 1.24, 0.024 * S],
    [0, 0.024 * S]
  ], 16);
  const nightBand = markNamedPart(makeMesh('paddle_night_band', nightBandGeo, matBeacon, false));
  nightBand.position.set(0, nightBandY, 0);
  animGroup.add(nightBand);
  nightBandGeo.dispose();

  const evalShaftR = (y) => {
    const d = Math.abs(y - L.gripCenterY) / Math.max(0.05 * S, (L.gripLowY1 - L.gripLowY0) * 0.5);
    return L.rShaft * (1.14 - 0.10 * Math.min(1, d));
  };
  const wrapGeo = wrapRibbonOnSurface(evalShaftR, L.gripLowY0, L.gripLowY1, {
    turns: 6.5, samples: 44, thickness: 0.0065 * S, width: 0.028 * S, embed: 0.002 * S, profile: 'strap'
  });
  const wrapMesh = markNamedPart(makeMesh('paddle_leather_wrap', wrapGeo, matLeather));
  animGroup.add(wrapMesh);
  wrapGeo.dispose();

  const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rShaft * 1.32, 0],
    [L.rShaft * 1.38, 0.011 * S],
    [L.rShaft * 1.32, 0.022 * S],
    [0, 0.022 * S]
  ], 16), 0.12);
  const wrapRingBot = makeMesh('paddle_wrap_ring_bot', ringGeo, matBrass);
  wrapRingBot.position.set(0, L.gripLowY0 - 0.014 * S, 0);
  animGroup.add(wrapRingBot);
  const wrapRingTop = makeMesh('paddle_wrap_ring_top', ringGeo, matBrass);
  wrapRingTop.position.set(0, L.gripLowY1 - 0.006 * S, 0);
  animGroup.add(wrapRingTop);
  ringGeo.dispose();

  const neckH = 0.064 * S;
  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCollar * 0.94, 0],
    [L.rCollar * 1.12, neckH * 0.48],
    [L.rCollar * 1.24, neckH],
    [0, neckH]
  ], 16), 0.12);
  const neckCollar = markNamedPart(makeMesh('paddle_neck_collar', neckCollarGeo, matBrass));
  neckCollar.position.set(0, L.tgripY - neckH + 0.006 * S, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const tgHalf = 0.092 * S;
  const tgripGeo = makeTaperedTube([
    [-tgHalf, L.tgripY - 0.006 * S, 0],
    [-tgHalf * 0.55, L.tgripY + 0.008 * S, 0],
    [0, L.tgripY + 0.014 * S, 0],
    [tgHalf * 0.55, L.tgripY + 0.008 * S, 0],
    [tgHalf, L.tgripY - 0.006 * S, 0]
  ], [L.rTgrip * 1.12, L.rTgrip * 0.96, L.rTgrip * 1.06, L.rTgrip * 0.96, L.rTgrip * 1.12], 14, 12, {
    profile: 'round', capEnds: true
  });
  const tgripMesh = markNamedPart(makeMesh('paddle_tgrip_bar', tgripGeo, matWoodDark));
  animGroup.add(tgripMesh);
  tgripGeo.dispose();

  const padGeo = makeRoundedBox(0.082 * S, 0.016 * S, 0.032 * S, 0.007 * S, 2, 2.4);
  const tgripPad = markNamedPart(makeMesh('paddle_tgrip_pad', padGeo, matLeather));
  tgripPad.position.set(0, L.tgripY + L.rTgrip + 0.010 * S, 0);
  animGroup.add(tgripPad);
  padGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rTgrip * 1.18, 0],
    [L.rTgrip * 1.14, 0.014 * S],
    [L.rTgrip * 0.72, 0.026 * S],
    [0, 0.030 * S]
  ], 14), 0.12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`paddle_tgrip_cap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matBrass);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (tgHalf - 0.006 * S), L.tgripY - 0.006 * S, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  if (hasDockLanyard) {
    const eyeY = L.tgripY - neckH * 0.45;
    const eyeX = L.rCollar * 1.18;
    const eyeGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 8, 14);
    const eyeRing = markNamedPart(makeMesh('paddle_lanyard_eye', eyeGeo, matBrass));
    eyeRing.position.set(eyeX, eyeY, 0);
    animGroup.add(eyeRing);
    eyeGeo.dispose();

    const microTilt = (rand() - 0.5) * 0.06;
    const ropePts = [
      [eyeX + 0.008 * S, eyeY - 0.004 * S, 0.004 * S],
      [eyeX + 0.056 * S, eyeY - 0.072 * S, 0.018 * S],
      [eyeX + 0.078 * S, eyeY - 0.168 * S, 0.010 * S],
      [eyeX + 0.054 * S, eyeY - 0.236 * S, -0.006 * S],
      [eyeX + 0.022 * S, eyeY - 0.175 * S, -0.018 * S],
      [eyeX + 0.010 * S, eyeY - 0.068 * S, -0.012 * S],
      [eyeX + 0.006 * S, eyeY - 0.004 * S, -0.004 * S]
    ];
    const ropeGeo = makeTaperedTube(ropePts, L.rRope, 18, 8, { profile: 'round' });
    const ropeMesh = markNamedPart(makeMesh('paddle_lanyard_rope', ropeGeo, matRope));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();

    const bobberH = 0.072 * S;
    const bobberGeo = makeLatheProfile([
      [0, -bobberH * 0.5],
      [L.rBobber * 0.48, -bobberH * 0.42],
      [L.rBobber * 0.96, -bobberH * 0.14],
      [L.rBobber,        bobberH * 0.08],
      [L.rBobber * 0.86, bobberH * 0.34],
      [L.rBobber * 0.42, bobberH * 0.46],
      [0, bobberH * 0.5]
    ], 14);
    const bobber = markNamedPart(makeMesh('paddle_lanyard_bobber', bobberGeo, matCork));
    bobber.position.set(eyeX + 0.054 * S, eyeY - 0.232 * S, -0.005 * S);
    bobber.rotation.set(0.12, 0, -0.22 + microTilt);
    animGroup.add(bobber);
    bobberGeo.dispose();

    const bandGeo = makeLatheProfile([
      [0, -0.012 * S],
      [L.rBobber * 1.07, -0.012 * S],
      [L.rBobber * 1.09, 0],
      [L.rBobber * 1.07, 0.012 * S],
      [0, 0.012 * S]
    ], 14);
    const bobberBand = makeMesh('paddle_bobber_band', bandGeo, matBobber);
    bobberBand.position.copy(bobber.position);
    bobberBand.rotation.copy(bobber.rotation);
    animGroup.add(bobberBand);
    bandGeo.dispose();
  }

  addSocket('grip', animGroup, [0, L.gripCenterY, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('grip_offhand', animGroup, [0, L.tgripY, 0], [0, 0, 0], { provides: 'tool' });
  addSocket('top_stack', animGroup, [0, L.tgripY + L.rTgrip + 0.018 * S, 0], [0, 0, 0], { accepts: ['prop_small'] });
  addAutoCollider(animGroup, { name: 'col_paddle_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'prop' });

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