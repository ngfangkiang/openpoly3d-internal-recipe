// Asset: ship_bell | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Deck-mounted timber & wrought-iron ship's bell belfry with hollow cast-brass bell,
// articulated yoke swing (`lever_pivot`), counter-lagging clapper + hemp lanyard, and optional storm lantern.

export const meta = {
  id: 'ship_bell',
  name: 'Nautical Ship Bell',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_bell', 'audio_signal', 'customizable_colorway'],
  sceneTags: ['nautical', 'ship', 'bell', 'harbor', 'brass', 'maritime', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex of the timber belfry arch for pennants, seagulls, or small maritime props',
    slot_1: 'Deck plinth shelf beside the left post for coiled ropes, lanterns, or small pickups',
    interior_socket: 'Pull-rope monkey-fist handle anchor at the bottom of the swinging clapper lanyard'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_brass',
      options: ['royal_brass', 'weathered_bronze', 'naval_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    belfryHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.25,
      max: 1.75,
      step: 0.05
    },
    hasDeckLantern: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    ringSwing: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -1.0,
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
      label: "Captain's Brass Belfry",
      values: { colorway: 'royal_brass', accentColor: '', belfryHeight: 1.48, hasDeckLantern: true, ringSwing: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Deck Bell',
      values: { colorway: 'naval_iron', accentColor: '', belfryHeight: 1.25, hasDeckLantern: false, ringSwing: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Admiral Belfry',
      values: { colorway: 'royal_brass', accentColor: '', belfryHeight: 1.75, hasDeckLantern: true, ringSwing: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fog Watch Bell',
      values: { colorway: 'weathered_bronze', accentColor: '#FF9E2C', belfryHeight: 1.55, hasDeckLantern: true, ringSwing: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Harbor Bell',
      values: { colorway: 'weathered_bronze', accentColor: '#00E5FF', belfryHeight: 1.60, hasDeckLantern: false, ringSwing: -0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'brass_ship_lantern',
    'wooden_ship_wheel',
    'coiled_dock_rope'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_brass', 'weathered_bronze', 'naval_iron'], 'royal_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const belfryHeight = clamp(options.belfryHeight, 1.25, 1.75, 1.48);
  const hasDeckLantern = options.hasDeckLantern !== undefined ? Boolean(options.hasDeckLantern) : true;
  const ringSwing = clamp(options.ringSwing, -1.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, belfryHeight, hasDeckLantern, ringSwing, nightMode, scale: scaleVal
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
    royal_brass:      { wood: '#8E5B34', darkWood: '#5E3A20', bell: '#DDA94B', iron: '#3A424C', rope: '#D9C092', glow: '#FF9E2C' },
    weathered_bronze: { wood: '#70543E', darkWood: '#4A3628', bell: '#A8824E', iron: '#353C42', rope: '#C8B48E', glow: '#FFB74D' },
    naval_iron:       { wood: '#5A4A3E', darkWood: '#3A3028', bell: '#B8C4D0', iron: '#2E353F', rope: '#D4C7AD', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.4);
  const frameH = belfryHeight * S;
  const plinthW = 0.86 * S;
  const plinthD = 0.54 * S;
  const plinthH = 0.095 * S;
  const stepW = 0.74 * S;
  const stepD = 0.42 * S;
  const stepH = 0.055 * S;
  const plinthTopY = plinthH + stepH;

  const postW = 0.095 * S;
  const postD = 0.095 * S;
  const postX = 0.285 * S;
  const postH = frameH - plinthTopY - 0.16 * S;
  const postTopY = plinthTopY + postH;

  const archSpanW = postX * 2 + postW * 1.45;
  const archBaseY = postTopY - 0.02 * S;
  const archRiseH = 0.15 * S;
  const archTopY = archBaseY + archRiseH;

  const trunnionY = postTopY - 0.12 * S;
  const yokeW = postX * 2 - postW * 0.78;
  const yokeH = 0.068 * S;
  const yokeD = 0.072 * S;

  const rBellRim = 0.175 * S;
  const rBellWaist = 0.105 * S;
  const rBellShoulder = 0.088 * S;
  const bellH = 0.31 * S;
  const bellTopOffsetY = -yokeH * 0.5 - 0.028 * S;
  const bellRimLocalY = bellTopOffsetY - bellH;

  const clapperHangY = bellTopOffsetY - 0.065 * S;
  const clapperStemLen = bellH - 0.085 * S;
  const rClapper = 0.032 * S;
  const lanyardLen = Math.max(0.24 * S, (trunnionY + bellRimLocalY) - plinthTopY - 0.14 * S);
  const rKnot = 0.026 * S;

  const rLantern = 0.062 * S;
  const lanternH = 0.165 * S;
  const lanternArmX = postX + postW * 0.5 + 0.14 * S;
  const lanternHangY = postTopY - 0.15 * S;

  const L = strictLayout({
    S, smooth, frameH,
    plinthW, plinthD, plinthH, stepW, stepD, stepH, plinthTopY,
    postW, postD, postX, postH, postTopY,
    archSpanW, archBaseY, archRiseH, archTopY,
    trunnionY, yokeW, yokeH, yokeD,
    rBellRim, rBellWaist, rBellShoulder, bellH, bellTopOffsetY, bellRimLocalY,
    clapperHangY, clapperStemLen, rClapper, lanyardLen, rKnot,
    rLantern, lanternH, lanternArmX, lanternHangY
  });

  const matWood = makeMat('mat_belfry_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.75, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_belfry_darkwood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBell = makeMat('mat_ship_bell_brass', 'primary_surface', {
    color: pal.bell, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_belfry_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    weathering: roleProfile.weatheringPreset
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_belfry_wood) matByName.mat_belfry_wood.color.set(p.wood);
    if (matByName.mat_belfry_darkwood) matByName.mat_belfry_darkwood.color.set(p.darkWood);
    if (matByName.mat_ship_bell_brass) matByName.mat_ship_bell_brass.color.set(p.bell);
    if (matByName.mat_belfry_iron) matByName.mat_belfry_iron.color.set(p.iron);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Timber Deck Plinth & Corner Iron Deck-Bolt Shoes
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, { segments: 2, smoothness: L.smooth, taper: 0.96 });
  const plinthMesh = markNamedPart(makeMesh('belfry_plinth_base', plinthGeo, matDarkWood));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.95 });
  const stepMesh = markNamedPart(makeMesh('belfry_plinth_step', stepGeo, matWood));
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5 - 0.008 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.036 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const shoe = makeMesh(`plinth_shoe_${tag}`, shoeGeo, matIron);
      shoe.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), 0.018 * S, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(shoe);

      const bolt = makeMesh(`plinth_bolt_${tag}`, rivetGeo, matBell);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.032 * S), 0.038 * S, sz * (L.plinthD * 0.5 - 0.032 * S));
      animGroup.add(bolt);
    }
  }
  shoeGeo.dispose();

  // Front Brass Nameplate + Canvas Decal & Rear Inspection Plate
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('belfry_front_plaque', plaqueGeo, matBell));
  plaqueMesh.position.set(0, L.plinthH * 0.54, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);

  const matNameplateDecal = makeCanvasDecal('mat_bell_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2610';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B95C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5D37E';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S.S. MARINER', w * 0.5, h * 0.42, w - 36);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#D9A648';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('belfry_nameplate_decal', plaqueMesh, matNameplateDecal, [0.24 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backPlate = makeMesh('belfry_rear_plate', plaqueGeo, matIron);
  backPlate.position.set(0, L.plinthH * 0.54, -L.plinthD * 0.5 - 0.004 * S);
  animGroup.add(backPlate);
  plaqueGeo.dispose();

  // 2. Twin Timber Belfry Posts, Knee Braces, Rear Tie Beam & Arched Cap Beam
  const postGeo = makeRoundedBox(L.postW, L.postH + 0.02 * S, L.postD, 0.015 * S, { segments: 2, smoothness: L.smooth, taper: 0.90 });
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.024 * S, 0.042 * S, L.postD + 0.024 * S, 0.008 * S, 1, 2.8));
  const trunnionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.072 * S, 0.076 * S, 0.010 * S, 1, 2.6));
  const braceGeo = makeRoundedBox(0.058 * S, 0.24 * S, 0.068 * S, 0.010 * S, { segments: 2, smoothness: L.smooth });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`belfry_post_${side}`, postGeo, matWood));
    post.position.set(sx * L.postX, L.plinthTopY + L.postH * 0.5 - 0.012 * S, 0);
    post.rotation.z = sx * (0.012 + (rand() - 0.5) * 0.008);
    animGroup.add(post);

    const botCollar = makeMesh(`post_base_collar_${side}`, collarGeo, matIron);
    botCollar.position.set(sx * L.postX, L.plinthTopY + 0.016 * S, 0);
    animGroup.add(botCollar);

    const topCollar = makeMesh(`post_top_collar_${side}`, collarGeo, matIron);
    topCollar.position.set(sx * L.postX, L.postTopY - 0.036 * S, 0);
    animGroup.add(topCollar);

    const trunnion = markNamedPart(makeMesh(`trunnion_block_${side}`, trunnionGeo, matIron));
    trunnion.position.set(sx * (L.postX - L.postW * 0.44), L.trunnionY, 0);
    animGroup.add(trunnion);

    // Side knee brace anchoring post to plinth outer edge
    const brace = makeMesh(`post_knee_brace_${side}`, braceGeo, matDarkWood);
    brace.position.set(sx * (L.postX + 0.068 * S), L.plinthTopY + 0.095 * S, 0);
    brace.rotation.z = sx * 0.56;
    animGroup.add(brace);

    // Forged wrought-iron scroll bracket under the arch beam
    const scrollPts = [
      [sx * (L.postX - L.postW * 0.35), L.postTopY - 0.24 * S, 0],
      [sx * (L.postX - L.postW * 0.55), L.postTopY - 0.14 * S, 0],
      [sx * (L.postX - L.postW * 0.85), L.postTopY - 0.05 * S, 0],
      [sx * (L.postX - L.postW * 1.28), L.archBaseY + 0.018 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.014 * S], lodSeg(14, 8), lodSeg(8, 6), { profile: 'rect' });
    const scrollMesh = makeMesh(`arch_scroll_${side}`, scrollGeo, matIron);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }
  postGeo.dispose(); collarGeo.dispose(); trunnionGeo.dispose(); braceGeo.dispose();

  // Rear Lower Timber Tie-Beam (details back_34 view without obstructing bell swing)
  const tieBeamGeo = makeRoundedBox(L.postX * 2 + 0.02 * S, 0.062 * S, 0.048 * S, 0.010 * S, { segments: 2, smoothness: L.smooth });
  const tieBeam = markNamedPart(makeMesh('belfry_rear_tie_beam', tieBeamGeo, matDarkWood));
  tieBeam.position.set(0, L.plinthTopY + 0.14 * S, -L.postD * 0.36);
  animGroup.add(tieBeam);
  tieBeamGeo.dispose();

  // Arched Timber Cap Beam (`makeBeveledExtrude`) + Keystone Signal Jewel
  const hw = L.archSpanW * 0.5;
  const archPts = [
    [-hw, 0],
    [-hw * 0.94, L.archRiseH * 0.55],
    [-hw * 0.52, L.archRiseH * 0.92],
    [0, L.archRiseH],
    [hw * 0.52, L.archRiseH * 0.92],
    [hw * 0.94, L.archRiseH * 0.55],
    [hw, 0],
    [hw * 0.72, -0.018 * S],
    [0, L.archRiseH * 0.24],
    [-hw * 0.72, -0.018 * S]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.postD + 0.036 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const archBeam = markNamedPart(makeMesh('belfry_arch_beam', archGeo, matWood));
  archBeam.position.set(0, L.archBaseY, 0);
  animGroup.add(archBeam);
  archGeo.dispose();

  const keystoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.095 * S, L.postD + 0.056 * S, 0.010 * S, 1, 2.8));
  const keystone = makeMesh('arch_keystone', keystoneGeo, matIron);
  keystone.position.set(0, L.archBaseY + L.archRiseH * 0.56, 0);
  animGroup.add(keystone);
  keystoneGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
  const signalJewel = markNamedPart(makeMesh('arch_signal_jewel', jewelGeo, matGlow, false));
  signalJewel.position.set(0, L.archBaseY + L.archRiseH * 0.56, (L.postD + 0.056 * S) * 0.5 + 0.008 * S);
  animGroup.add(signalJewel);
  jewelGeo.dispose();

  // 3. Ornamental Cast-Brass Anchor Finial atop the Arch
  const finialBaseY = L.archTopY - 0.012 * S;
  const finialPlinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.052 * S, 0.018 * S], [0.032 * S, 0.032 * S], [0, 0.032 * S]
  ], lodSeg(14, 8)));
  const finialPlinth = makeMesh('anchor_finial_plinth', finialPlinthGeo, matBell);
  finialPlinth.position.set(0, finialBaseY, 0);
  animGroup.add(finialPlinth);
  finialPlinthGeo.dispose();

  const shankMesh = makeStrutBetween('anchor_finial_shank',
    [0, finialBaseY + 0.022 * S, 0], [0, finialBaseY + 0.165 * S, 0],
    [0.013 * S, 0.010 * S], matBell, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(shankMesh);

  makeStrutBetween('anchor_finial_stock',
    [-0.052 * S, finialBaseY + 0.125 * S, 0], [0.052 * S, finialBaseY + 0.125 * S, 0],
    [0.009 * S, 0.009 * S], matBell, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
  );

  const flukeGeo = makeTaperedTube([
    [-0.078 * S, finialBaseY + 0.095 * S, 0],
    [-0.048 * S, finialBaseY + 0.045 * S, 0],
    [0, finialBaseY + 0.034 * S, 0],
    [0.048 * S, finialBaseY + 0.045 * S, 0],
    [0.078 * S, finialBaseY + 0.095 * S, 0]
  ], [0.006 * S, 0.014 * S, 0.016 * S, 0.014 * S, 0.006 * S], lodSeg(16, 10), lodSeg(8, 6));
  const flukeMesh = makeMesh('anchor_finial_flukes', flukeGeo, matBell);
  animGroup.add(flukeMesh);
  flukeGeo.dispose();

  const finialRingGeo = new THREE.TorusGeometry(0.022 * S, 0.0065 * S, 8, 14);
  const finialRing = makeMesh('anchor_finial_ring', finialRingGeo, matBell);
  finialRing.position.set(0, finialBaseY + 0.182 * S, 0);
  animGroup.add(finialRing);
  finialRingGeo.dispose();

  // 4. Deck Rope Cleat (left post) & Coiled Spare Hawser (asymmetric plinth detail)
  const cleatY = L.plinthTopY + 0.32 * S;
  makeStrutBetween('rope_cleat_stem',
    [L.postX + L.postW * 0.38, cleatY, 0], [L.postX + L.postW * 0.5 + 0.034 * S, cleatY, 0],
    [0.012 * S, 0.010 * S], matIron, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
  );
  const cleatHornGeo = makeTaperedTube([
    [L.postX + L.postW * 0.5 + 0.032 * S, cleatY, -0.056 * S],
    [L.postX + L.postW * 0.5 + 0.038 * S, cleatY, 0],
    [L.postX + L.postW * 0.5 + 0.032 * S, cleatY, 0.056 * S]
  ], [0.007 * S, 0.014 * S, 0.007 * S], 10, 8);
  const cleatHorn = markNamedPart(makeMesh('rope_cleat_horns', cleatHornGeo, matIron));
  animGroup.add(cleatHorn);
  cleatHornGeo.dispose();

  const coilPts = [];
  const coilSteps = 28;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = t * Math.PI * 5.2;
    const rad = (0.048 + t * 0.038) * S;
    coilPts.push([
      -L.postX * 0.42 + Math.cos(ang) * rad,
      L.plinthTopY + 0.011 * S + Math.floor(t * 2) * 0.012 * S,
      -0.06 * S + Math.sin(ang) * rad
    ]);
  }
  const coilGeo = makeTaperedTube(coilPts, 0.012 * S, lodSeg(26, 14), lodSeg(7, 6));
  const coilMesh = markNamedPart(makeMesh('plinth_coiled_hawser', coilGeo, matRope));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // 5. Articulated Bell Yoke & Hollow Cast-Brass Ship Bell (`lever_pivot` -> `bell_swing_offset`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.trunnionY, 0], {
    role: 'bell_swing_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-42, 42] },
    defaultOpenRatio: ringSwing
  }));
  const bellSwingOffset = makeOffsetGroup(leverPivot, 'bell_swing_offset', {
    rot: [ringSwing * 0.58, 0, 0]
  });

  // Trunnion Axle Shaft spanning both bearing blocks
  makeStrutBetween('yoke_trunnion_axle',
    [-L.postX + L.postW * 0.28, 0, 0], [L.postX - L.postW * 0.28, 0, 0],
    [0.018 * S, 0.018 * S], matIron, { embed: 0.012 * S, radialSeg: 10, parent: bellSwingOffset }
  );

  // Sculpted Curved Bell Yoke Beam + Iron Straps
  const yokeGeo = makeRoundedBox(L.yokeW, L.yokeH, L.yokeD, 0.014 * S, { segments: 2, smoothness: L.smooth, taper: 0.88 });
  const yokeMesh = markNamedPart(makeMesh('bell_yoke_beam', yokeGeo, matDarkWood));
  yokeMesh.position.set(0, 0.012 * S, 0);
  bellSwingOffset.add(yokeMesh);
  yokeGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.yokeH + 0.016 * S, L.yokeD + 0.016 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`yoke_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * L.yokeW * 0.30, 0.012 * S, 0);
    bellSwingOffset.add(strap);

    const yokeRivet = makeMesh(`yoke_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBell);
    yokeRivet.position.set(sx * L.yokeW * 0.30, 0.012 * S, (L.yokeD + 0.016 * S) * 0.5 + 0.005 * S);
    bellSwingOffset.add(yokeRivet);
  }
  strapGeo.dispose();
  rivetGeo.dispose();

  // Bell Crown Loop bridging yoke to bell apex
  const crownLoopGeo = new THREE.TorusGeometry(0.036 * S, 0.013 * S, 8, 14);
  const crownLoop = makeMesh('bell_crown_loop', crownLoopGeo, matBell);
  crownLoop.position.set(0, L.bellTopOffsetY + 0.012 * S, 0);
  bellSwingOffset.add(crownLoop);
  crownLoopGeo.dispose();

  // Watertight Double-Walled Hollow Cast-Brass Ship Bell (`makeLatheProfile`, CCW closed loop)
  const bTop = L.bellTopOffsetY;
  const bBot = L.bellRimLocalY;
  const bH = L.bellH;
  const wallT = 0.018 * S;
  const bellProfile = [
    // Inner cavity (top apex down to inner rim lip)
    [0, bTop - 0.042 * S],
    [L.rBellShoulder - wallT * 1.1, bTop - 0.055 * S],
    [L.rBellWaist - wallT * 1.0, bBot + bH * 0.52],
    [L.rBellRim * 0.72 - wallT, bBot + bH * 0.22],
    [L.rBellRim - wallT * 1.15, bBot + 0.014 * S],
    // Rounded sound-bow bottom lip
    [L.rBellRim - wallT * 0.45, bBot],
    [L.rBellRim, bBot + 0.012 * S],
    // Outer flared sound bow + decorative cast rings + waist + shoulder + crown
    [L.rBellRim * 0.94, bBot + bH * 0.14],
    [L.rBellRim * 0.78, bBot + bH * 0.22],
    [L.rBellRim * 0.80, bBot + bH * 0.245],
    [L.rBellRim * 0.74, bBot + bH * 0.27],
    [L.rBellWaist * 1.05, bBot + bH * 0.46],
    [L.rBellWaist * 0.98, bBot + bH * 0.64],
    [L.rBellShoulder * 1.06, bBot + bH * 0.78],
    [L.rBellShoulder * 1.09, bBot + bH * 0.81],
    [L.rBellShoulder * 0.96, bBot + bH * 0.84],
    [L.rBellShoulder * 0.74, bTop - 0.022 * S],
    [L.rBellShoulder * 0.40, bTop - 0.005 * S],
    [0, bTop]
  ];
  const bellGeo = makeLatheProfile(bellProfile, lodSeg(28, 16), null, 38);
  const bellMesh = markNamedPart(makeMesh('ship_bell_body', bellGeo, matBell));
  bellSwingOffset.add(bellMesh);
  bellGeo.dispose();

  // 6. Articulated Clapper & Braided Hemp Pull Lanyard (`clapper_pivot` -> `clapper_offset`)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellSwingOffset, [0, L.clapperHangY, 0], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 28] }
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_offset', {
    rot: [-ringSwing * 0.34, 0, 0]
  });

  makeStrutBetween('clapper_stem',
    [0, 0.015 * S, 0], [0, -L.clapperStemLen, 0],
    [0.009 * S, 0.012 * S], matIron, { embed: 0.006 * S, radialSeg: 8, parent: clapperOffset }
  );

  const clapperBallGeo = new THREE.SphereGeometry(L.rClapper, lodSeg(14, 10), lodSeg(10, 8));
  const clapperBall = markNamedPart(makeMesh('clapper_striker_ball', clapperBallGeo, matBell));
  clapperBall.position.set(0, -L.clapperStemLen, 0);
  clapperOffset.add(clapperBall);
  clapperBallGeo.dispose();

  const clapperEyeGeo = new THREE.TorusGeometry(0.016 * S, 0.0055 * S, 8, 12);
  const clapperEye = makeMesh('clapper_bottom_eye', clapperEyeGeo, matIron);
  clapperEye.position.set(0, -L.clapperStemLen - L.rClapper - 0.008 * S, 0);
  clapperOffset.add(clapperEye);
  clapperEyeGeo.dispose();

  // Braided Hemp Pull Lanyard + Monkey's-Fist Knot
  const ropeTopY = -L.clapperStemLen - L.rClapper - 0.016 * S;
  const ropeBotY = ropeTopY - L.lanyardLen;
  const lanyardPts = [
    [0, ropeTopY, 0],
    [0.004 * S, ropeTopY - L.lanyardLen * 0.35, 0.008 * S],
    [-0.003 * S, ropeTopY - L.lanyardLen * 0.70, 0.012 * S],
    [0, ropeBotY, 0.006 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, [0.011 * S, 0.013 * S, 0.014 * S, 0.012 * S], lodSeg(14, 8), lodSeg(8, 6));
  const lanyardMesh = markNamedPart(makeMesh('bell_pull_lanyard', lanyardGeo, matRope));
  clapperOffset.add(lanyardMesh);
  lanyardGeo.dispose();

  const knotGeo = makeSmoothBlob(L.rKnot, { wSeg: 12, hSeg: 10, amp: 0.10, freq: 4.5, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 19 });
  const knotMesh = markNamedPart(makeMesh('lanyard_monkeys_fist', knotGeo, matRope));
  knotMesh.position.set(0, ropeBotY - L.rKnot * 0.65, 0.006 * S);
  clapperOffset.add(knotMesh);
  knotGeo.dispose();

  // 7. Structure Knob (`hasDeckLantern`): Side-Mounted Cantilevered Brass Storm Lantern
  if (hasDeckLantern) {
    const bracketY = L.lanternHangY + 0.055 * S;
    makeStrutBetween('lantern_crane_arm',
      [-L.postX - L.postW * 0.32, bracketY, 0],
      [-L.lanternArmX - 0.015 * S, bracketY, 0],
      [0.013 * S, 0.011 * S], matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween('lantern_crane_brace',
      [-L.postX - L.postW * 0.32, bracketY - 0.13 * S, 0],
      [-L.lanternArmX + 0.032 * S, bracketY - 0.005 * S, 0],
      [0.010 * S, 0.010 * S], matIron, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    const lx = -L.lanternArmX;
    const bailGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 12);
    const bail = makeMesh('lantern_bail_ring', bailGeo, matIron);
    bail.position.set(lx, bracketY - 0.016 * S, 0);
    animGroup.add(bail);
    bailGeo.dispose();

    const capY = bracketY - 0.032 * S;
    const lanternCapGeo = makeLatheProfile([
      [0, 0.042 * S],
      [0.022 * S, 0.038 * S],
      [0.038 * S, 0.020 * S],
      [L.rLantern * 1.18, 0.004 * S],
      [L.rLantern * 1.18, -0.008 * S],
      [0, -0.008 * S]
    ], lodSeg(16, 10));
    const lanternCap = markNamedPart(makeMesh('deck_lantern_cap', lanternCapGeo, matBell));
    lanternCap.position.set(lx, capY - 0.038 * S, 0);
    animGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const baseY = capY - 0.038 * S - L.lanternH;
    const lanternBaseGeo = makeLatheProfile([
      [0, -0.022 * S],
      [L.rLantern * 0.95, -0.022 * S],
      [L.rLantern * 1.12, -0.006 * S],
      [L.rLantern * 1.02, 0.016 * S],
      [0, 0.016 * S]
    ], lodSeg(16, 10));
    const lanternBase = markNamedPart(makeMesh('deck_lantern_base', lanternBaseGeo, matBell));
    lanternBase.position.set(lx, baseY, 0);
    animGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, 0.012 * S],
      [L.rLantern * 0.78, 0.012 * S],
      [L.rLantern * 0.92, L.lanternH * 0.48],
      [L.rLantern * 0.76, L.lanternH - 0.008 * S],
      [0, L.lanternH - 0.008 * S]
    ], lodSeg(16, 10));
    const lanternGlass = markNamedPart(makeMesh('deck_lantern_glass', glassGeo, matGlass, false));
    lanternGlass.position.set(lx, baseY, 0);
    animGroup.add(lanternGlass);
    glassGeo.dispose();

    const wickGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 0.85, scaleY: 1.45, scaleZ: 0.85, seed: 11 });
    const lanternWick = markNamedPart(makeMesh('deck_lantern_wick', wickGeo, matGlow, false));
    lanternWick.position.set(lx, baseY + L.lanternH * 0.44, 0);
    animGroup.add(lanternWick);
    wickGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const gx = lx + Math.cos(ang) * L.rLantern * 1.04;
      const gz = Math.sin(ang) * L.rLantern * 1.04;
      makeStrutBetween(`lantern_guard_${i + 1}`,
        [gx, baseY + 0.006 * S, gz],
        [gx, baseY + L.lanternH - 0.002 * S, gz],
        [0.0045 * S, 0.0045 * S], matIron, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.archTopY + 0.205 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.postX * 0.42, L.plinthTopY, L.plinthD * 0.16], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', clapperOffset, [0, ropeBotY - L.rKnot * 0.65, 0.006 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_belfry_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellMesh, {
    name: 'col_ship_bell',
    type: 'capsule',
    parentNode: bellSwingOffset,
    axis: 'y',
    layer: 'mechanism'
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