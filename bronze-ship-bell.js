// Asset: bronze_ship_bell | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Maritime bronze ship bell in a carved timber deck belfry with articulated swinging yoke, clapper, and optional brass storm lantern.

export const meta = {
  id: 'bronze_ship_bell',
  name: 'Bronze Ship Bell',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'ringable_bell', 'customizable_colorway'],
  sceneTags: ['maritime', 'ship', 'bell', 'bronze', 'harbor', 'nautical', 'prop', 'trigger'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the timber belfry arch for small nautical props or perching birds',
    slot_1: 'Front-right plinth deck beside the rope coil for logbooks, compasses, or small pickups',
    interior_socket: 'Inside hollow bronze bell mouth for ringing shockwave or acoustic VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_bronze',
      options: ['aged_bronze', 'polished_brass', 'verdigris_relic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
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
      label: 'Aged Bronze Deck Bell',
      values: { colorway: 'aged_bronze', accentColor: '', frameHeight: 1.18, hasDeckLantern: true, ringSwing: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Cabin Bell',
      values: { colorway: 'polished_brass', accentColor: '', frameHeight: 0.95, hasDeckLantern: false, ringSwing: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Quarterdeck Belfry',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', frameHeight: 1.45, hasDeckLantern: true, ringSwing: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Harbor Bell',
      values: { colorway: 'verdigris_relic', accentColor: '#00E5FF', frameHeight: 1.25, hasDeckLantern: true, ringSwing: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Ringing Verdigris Relic',
      values: { colorway: 'verdigris_relic', accentColor: '#FF9E2C', frameHeight: 1.10, hasDeckLantern: false, ringSwing: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'harbor_mooring_bollard',
    'wooden_pier_lantern_post',
    'coiled_hemp_anchor_rope',
    'brass_ship_compass_binnacle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_bronze', 'polished_brass', 'verdigris_relic'], 'aged_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 0.95, 1.45, 1.18);
  const hasDeckLantern = options.hasDeckLantern !== undefined ? Boolean(options.hasDeckLantern) : true;
  const ringSwing = clamp(options.ringSwing, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, frameHeight, hasDeckLantern, ringSwing, nightMode, scale: scaleVal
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
    aged_bronze:    { bronze: '#B57B3E', brass: '#D8A64A', wood: '#7D512D', woodDark: '#4F321B', iron: '#363D46', rope: '#C8A977', flame: '#FF9E2C' },
    polished_brass: { bronze: '#DDA944', brass: '#F0C764', wood: '#8E5C34', woodDark: '#5A391E', iron: '#3D4550', rope: '#D4B98A', flame: '#FFB347' },
    verdigris_relic:{ bronze: '#5D8C7A', brass: '#B69352', wood: '#5E4B3C', woodDark: '#3A2E25', iron: '#2E343C', rope: '#A89474', flame: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_bronze;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const H = frameHeight * S;
  const plinthW = 0.78 * S;
  const plinthH = 0.085 * S;
  const plinthD = 0.56 * S;
  const stepW = 0.64 * S;
  const stepH = 0.056 * S;
  const stepD = 0.42 * S;
  const plinthTopY = plinthH + stepH - 0.008 * S;
  const postW = 0.088 * S;
  const postD = 0.115 * S;
  const postSpanX = 0.245 * S;
  const postInnerX = postSpanX - postW * 0.5;
  const postOuterX = postSpanX + postW * 0.5;
  const postBotY = plinthTopY - 0.02 * S;
  const postTopY = H - 0.14 * S;
  const postH = postTopY - postBotY;
  const archSpanX = postOuterX + 0.055 * S;
  const archBaseY = postTopY - 0.024 * S;
  const archTopY = H - 0.036 * S;
  const finialH = 0.095 * S;
  const axleY = postTopY - 0.11 * S;
  const bellH = 0.295 * S;
  const rBellLip = 0.152 * S;
  const bellCrownLocalY = -0.044 * S;
  const clapperAnchorLocalY = bellCrownLocalY - 0.048 * S;
  const clapperLen = 0.255 * S;
  const lanternX = -(postOuterX + 0.145 * S);
  const lanternHookY = axleY + 0.035 * S;

  const L = strictLayout({
    S, H, plinthW, plinthH, plinthD, stepW, stepH, stepD, plinthTopY,
    postW, postD, postSpanX, postInnerX, postOuterX, postBotY, postTopY, postH,
    archSpanX, archBaseY, archTopY, finialH, axleY, bellH, rBellLip,
    bellCrownLocalY, clapperAnchorLocalY, clapperLen, lanternX, lanternHookY,
    hasDeckLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBronze = makeMat('mat_bell_bronze', 'primary_surface', {
    color: pal.bronze, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bell_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWood = makeMat('mat_bell_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_bell_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.80, metalness: 0.03,
    microTexture: true, microKind: 'wood'
  });
  const matIron = makeMat('mat_bell_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86
  });
  const matRope = makeMat('mat_bell_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.01,
    microTexture: true, microKind: 'woven_basket'
  });
  const matGlass = makeMat('mat_bell_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_bell_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.10,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.20,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_bronze;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_bell_bronze) matByName.mat_bell_bronze.color.set(p.bronze);
    if (matByName.mat_bell_brass) matByName.mat_bell_brass.color.set(p.brass);
    if (matByName.mat_bell_wood) matByName.mat_bell_wood.color.set(p.wood);
    if (matByName.mat_bell_wood_dark) matByName.mat_bell_wood_dark.color.set(p.woodDark);
    if (matByName.mat_bell_iron) matByName.mat_bell_iron.color.set(p.iron);
    if (matByName.mat_bell_rope) matByName.mat_bell_rope.color.set(p.rope);
    if (matByName.mat_bell_flame) {
      matByName.mat_bell_flame.color.set(fHex);
      setDayEmissive(matByName.mat_bell_flame, fHex, 0.20);
      setNightEmissive(matByName.mat_bell_flame, fHex, 1.45);
    }
  });

  // 1. Stepped Timber Deck Plinth & Corner Hardware
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, { segments: 2, smoothness: smoothVal, taper: 0.95 });
  const plinthMesh = markNamedPart(makeMesh('belfry_plinth_base', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const stepGeo = makeRoundedBox(L.stepW, L.stepH, L.stepD, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.96 });
  const stepMesh = markNamedPart(makeMesh('belfry_plinth_step', stepGeo, matWood));
  stepMesh.position.set(0, L.plinthH + L.stepH * 0.5 - 0.008 * S, 0);
  animGroup.add(stepMesh);
  stepGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.88, 0.068 * S, 0.010 * S, 2, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cleat = makeMesh(`plinth_bracket_${tag}`, cleatGeo, matIron);
      cleat.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH * 0.46, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(cleat);

      const bolt = makeMesh(`plinth_rivet_${tag}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.026 * S), L.plinthH * 0.90, sz * (L.plinthD * 0.5 - 0.026 * S));
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();

  // Front Brass Nameplate + Canvas Decal & Rear Compass Medallion Decal (4-view polish)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.064 * S, 0.018 * S, 0.006 * S, 2, 2.6));
  const frontPlaque = markNamedPart(makeMesh('belfry_front_plaque', plaqueGeo, matBrass));
  frontPlaque.position.set(0, L.plinthH * 0.54, L.plinthD * 0.5 + 0.002 * S);
  animGroup.add(frontPlaque);
  plaqueGeo.dispose();

  const matNameDecal = makeCanvasDecal('mat_bell_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F6D379';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('S.S. MARINER', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#C9A25B';
    ctx2d.font = 'bold 18px Georgia, serif';
    ctx2d.fillText('EST. 1894', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('belfry_nameplate_text', frontPlaque, matNameDecal, [0.21 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearCrestPlateGeo = makeLatheProfile([
    [0, -0.009 * S], [0.044 * S, -0.009 * S], [0.046 * S, 0.004 * S], [0.040 * S, 0.009 * S], [0, 0.009 * S]
  ], lodSeg(20, 12));
  const rearCrestPlate = makeMesh('belfry_rear_medallion', rearCrestPlateGeo, matBrass);
  rearCrestPlate.rotation.x = -Math.PI * 0.5;
  rearCrestPlate.position.set(0, L.plinthH * 0.55, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearCrestPlate);
  rearCrestPlateGeo.dispose();

  const matRearCompassDecal = makeCanvasDecal('mat_bell_rear_compass', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
      bgColor: '#2B2218', primaryColor: '#E6B84C', accentColor: '#8FD3F4'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });

  mountSurfaceDecal('belfry_rear_compass_decal', plinthMesh, matRearCompassDecal, [0.068 * S, 0.068 * S], {
    face: '-z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.013 * S,
    parent: animGroup
  });

  // 2. Twin Carved Timber Belfry Posts, Knee Braces, Pediment Arch & Bearings
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, { segments: 2, smoothness: smoothVal, taper: 0.88 });
  const braceBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.018 * S, 0.042 * S, L.postD + 0.018 * S, 0.008 * S, 2, 2.8));
  const pillowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.095 * S, 0.092 * S, 0.010 * S, 2, 2.8));

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`belfry_post_${sideTag}`, postGeo, matWood));
    post.position.set(sx * L.postSpanX, L.postBotY + L.postH * 0.5, 0);
    animGroup.add(post);

    for (const [bIdx, by] of [[1, L.plinthTopY + 0.045 * S], [2, L.postTopY - 0.052 * S]]) {
      const strap = makeMesh(`post_strap_${sideTag}_${bIdx}`, braceBandGeo, matIron);
      strap.position.set(sx * L.postSpanX, by, 0);
      animGroup.add(strap);

      const strapBolt = makeMesh(`post_bolt_${sideTag}_${bIdx}`, rivetGeo, matBrass);
      strapBolt.position.set(sx * L.postSpanX, by, L.postD * 0.5 + 0.011 * S);
      animGroup.add(strapBolt);
    }

    // Curved timber knee braces anchoring post to plinth
    for (const sz of [-1, 1]) {
      const bracePts = [
        [sx * L.postSpanX, L.plinthTopY + 0.24 * S, sz * (L.postD * 0.35)],
        [sx * L.postSpanX, L.plinthTopY + 0.11 * S, sz * (L.stepD * 0.34)],
        [sx * L.postSpanX, L.plinthTopY - 0.012 * S, sz * (L.stepD * 0.42)]
      ];
      const braceGeo = makeTaperedTube(bracePts, [0.022 * S, 0.026 * S, 0.028 * S], 10, 6, { profile: 'rect', normalHint: [sx, 0, 0] });
      const brace = makeMesh(`belfry_brace_${sideTag}_${sz > 0 ? 'f' : 'b'}`, braceGeo, matWoodDark);
      animGroup.add(brace);
      braceGeo.dispose();
    }

    // Trunnion bearing pillow block on inner post face
    const pillow = markNamedPart(makeMesh(`trunnion_bearing_${sideTag}`, pillowGeo, matIron));
    pillow.position.set(sx * (L.postInnerX - 0.012 * S), L.axleY, 0);
    animGroup.add(pillow);
  }
  postGeo.dispose(); braceBandGeo.dispose(); pillowGeo.dispose();

  // Arched Pediment Crossbeam
  const archH = L.archTopY - L.archBaseY;
  const archPts = [
    [-L.archSpanX, 0],
    [-L.archSpanX, archH * 0.45],
    [-L.postSpanX * 0.72, archH * 0.84],
    [0, archH],
    [L.postSpanX * 0.72, archH * 0.84],
    [L.archSpanX, archH * 0.45],
    [L.archSpanX, 0],
    [L.postInnerX * 0.65, archH * 0.16],
    [0, archH * 0.22],
    [-L.postInnerX * 0.65, archH * 0.16]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, L.postD + 0.024 * S, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const archMesh = markNamedPart(makeMesh('belfry_arch_beam', archGeo, matWoodDark));
  archMesh.position.set(0, L.archBaseY, 0);
  animGroup.add(archMesh);
  archGeo.dispose();

  // Top Brass Finial & Anchor Cap
  const finialGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.056 * S, -0.014 * S],
    [0.058 * S, 0.012 * S],
    [0.032 * S, 0.022 * S],
    [0.024 * S, 0.042 * S],
    [0.036 * S, 0.062 * S],
    [0.026 * S, 0.080 * S],
    [0.008 * S, L.finialH],
    [0, L.finialH]
  ], lodSeg(20, 12));
  const finialMesh = markNamedPart(makeMesh('belfry_top_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.archTopY - 0.004 * S, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  // 3. Articulated Swinging Bell Assembly (Zeroed Rest Pose + makeOffsetGroup)
  const bellPivot = markNamedPart(mountPivotAtLocal('bell_pivot', animGroup, [0, L.axleY, 0], {
    role: 'bell_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] },
    defaultOpenRatio: ringSwing
  }));
  const bellOffset = makeOffsetGroup(bellPivot, 'bell_swing_offset', { rot: [ringSwing * 0.58, 0, 0] });

  // Trunnion Axle Shaft spanning seamlessly into left & right bearing pillows
  const axleHalfL = L.postInnerX + 0.022 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfL],
    [0.018 * S, -axleHalfL],
    [0.018 * S, -L.postInnerX + 0.02 * S],
    [0.026 * S, -L.postInnerX + 0.028 * S],
    [0.026 * S, L.postInnerX - 0.028 * S],
    [0.018 * S, L.postInnerX - 0.02 * S],
    [0.018 * S, axleHalfL],
    [0, axleHalfL]
  ], lodSeg(16, 10));
  const axleMesh = markNamedPart(makeMesh('bell_trunnion_axle', axleGeo, matIron));
  axleMesh.rotation.z = -Math.PI * 0.5;
  bellOffset.add(axleMesh);
  axleGeo.dispose();

  // Cast-Iron Curved Yoke Headstock
  const yokePts = [
    [-0.145 * S, 0.016 * S],
    [-0.085 * S, 0.044 * S],
    [0, 0.056 * S],
    [0.085 * S, 0.044 * S],
    [0.145 * S, 0.016 * S],
    [0.145 * S, -0.020 * S],
    [0.072 * S, -0.042 * S],
    [-0.072 * S, -0.042 * S],
    [-0.145 * S, -0.020 * S]
  ];
  const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.068 * S, 0.009 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const yokeMesh = markNamedPart(makeMesh('bell_yoke_headstock', yokeGeo, matIron));
  bellOffset.add(yokeMesh);
  yokeGeo.dispose();

  // Twin Brass Yoke Clamping Bolts
  for (const sx of [-1, 1]) {
    const uBolt = makeMesh(`yoke_bolt_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    uBolt.position.set(sx * 0.052 * S, 0.054 * S, 0);
    bellOffset.add(uBolt);
  }

  // Side Ringing Crank Lever on Left Side of Yoke
  const crankPts = [
    [0.12 * S, 0, 0],
    [0.155 * S, 0.02 * S, -0.04 * S],
    [0.165 * S, -0.02 * S, -0.10 * S],
    [0.155 * S, -0.08 * S, -0.11 * S]
  ];
  const crankGeo = makeTaperedTube(crankPts, [0.014 * S, 0.012 * S, 0.011 * S, 0.015 * S], 12, 8);
  const crankMesh = makeMesh('bell_ringing_crank', crankGeo, matIron);
  bellOffset.add(crankMesh);
  crankGeo.dispose();

  // Watertight Hollow Double-Walled Cast Bronze Bell Body (makeLatheProfile)
  const bTop = L.bellCrownLocalY;
  const bBot = bTop - L.bellH;
  const rLip = L.rBellLip;
  const wallT = 0.016 * S;
  const bellProfile = [
    // Outer crown & shoulder
    [0, bTop + 0.026 * S],
    [0.036 * S, bTop + 0.022 * S],
    [0.052 * S, bTop + 0.002 * S],
    [0.072 * S, bTop - 0.022 * S],
    // Concave waist
    [0.082 * S, bTop - L.bellH * 0.28],
    [0.095 * S, bTop - L.bellH * 0.52],
    // Flared sound bow & outer lip
    [0.122 * S, bTop - L.bellH * 0.76],
    [rLip, bBot + 0.018 * S],
    [rLip * 1.015, bBot + 0.004 * S],
    [rLip - 0.008 * S, bBot],
    // Inner lip & hollow chamber climbing back to inner crown
    [rLip - wallT, bBot + 0.008 * S],
    [0.106 * S, bTop - L.bellH * 0.74],
    [0.078 * S, bTop - L.bellH * 0.50],
    [0.064 * S, bTop - L.bellH * 0.26],
    [0.044 * S, bTop - 0.032 * S],
    [0, bTop - 0.024 * S]
  ];
  const bellGeo = makeLatheProfile(bellProfile, lodSeg(32, 20), null, 38);
  const bellMesh = markNamedPart(makeMesh('bronze_bell_body', bellGeo, matBronze));
  bellOffset.add(bellMesh);
  bellGeo.dispose();

  // Raised Decorative Brass Molding Bands on Shoulder & Sound Bow
  const bandConfigs = [
    { name: 'bell_band_shoulder', y: bTop - L.bellH * 0.16, r: 0.078 * S, tube: 0.0075 * S },
    { name: 'bell_band_waist', y: bTop - L.bellH * 0.68, r: 0.114 * S, tube: 0.007 * S },
    { name: 'bell_band_soundbow', y: bBot + 0.024 * S, r: rLip * 0.99, tube: 0.0095 * S }
  ];
  for (const bCfg of bandConfigs) {
    const ringGeo = new THREE.TorusGeometry(bCfg.r, bCfg.tube, 8, lodSeg(28, 16));
    const ringMesh = makeMesh(bCfg.name, ringGeo, matBrass);
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, bCfg.y, 0);
    bellOffset.add(ringMesh);
    ringGeo.dispose();
  }

  // Sculpted Front Brass Anchor Emblem on Bell Waist
  const emblemPts = [
    [-0.018 * S, 0.022 * S], [0.018 * S, 0.022 * S], [0.008 * S, 0.010 * S],
    [0.008 * S, -0.012 * S], [0.024 * S, -0.006 * S], [0.018 * S, -0.024 * S],
    [0, -0.032 * S], [-0.018 * S, -0.024 * S], [-0.024 * S, -0.006 * S],
    [-0.008 * S, -0.012 * S], [-0.008 * S, 0.010 * S]
  ];
  const emblemGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(emblemPts, 0.012 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const emblemMesh = makeMesh('bell_anchor_emblem', emblemGeo, matBrass);
  emblemMesh.position.set(0, bTop - L.bellH * 0.44, 0.092 * S);
  emblemMesh.rotation.x = -0.18;
  bellOffset.add(emblemMesh);
  emblemGeo.dispose();

  // 4. Articulated Clapper & Braided Pull Lanyard (Nested under bellOffset)
  const clapperPivot = markNamedPart(mountPivotAtLocal('clapper_pivot', bellOffset, [0, L.clapperAnchorLocalY, 0], {
    role: 'clapper_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-38, 38] },
    defaultOpenRatio: ringSwing
  }));
  const clapperOffset = makeOffsetGroup(clapperPivot, 'clapper_swing_offset', { rot: [-ringSwing * 0.42, 0, 0] });

  const clapperGeo = makeLatheProfile([
    [0, 0.018 * S],
    [0.014 * S, 0.012 * S],
    [0.009 * S, -0.020 * S],
    [0.009 * S, -L.clapperLen + 0.042 * S],
    [0.028 * S, -L.clapperLen + 0.022 * S],
    [0.031 * S, -L.clapperLen],
    [0.024 * S, -L.clapperLen - 0.020 * S],
    [0.010 * S, -L.clapperLen - 0.036 * S],
    [0, -L.clapperLen - 0.042 * S]
  ], lodSeg(16, 10));
  const clapperMesh = markNamedPart(makeMesh('bell_clapper_hammer', clapperGeo, matIron));
  clapperOffset.add(clapperMesh);
  clapperGeo.dispose();

  // Braided Hemp Pull Lanyard & Monkey-Fist Knot
  const lanyardTopY = -L.clapperLen - 0.032 * S;
  const lanyardLen = 0.145 * S;
  const lanyardPts = [
    [0, lanyardTopY, 0],
    [0.004 * S, lanyardTopY - lanyardLen * 0.38, 0.012 * S],
    [-0.003 * S, lanyardTopY - lanyardLen * 0.74, 0.020 * S],
    [0, lanyardTopY - lanyardLen, 0.014 * S]
  ];
  const lanyardGeo = makeTaperedTube(lanyardPts, [0.009 * S, 0.010 * S, 0.011 * S, 0.012 * S], 12, 8);
  const lanyardMesh = markNamedPart(makeMesh('bell_pull_lanyard', lanyardGeo, matRope));
  clapperOffset.add(lanyardMesh);
  lanyardGeo.dispose();

  const knotGeo = makeSmoothBlob(0.025 * S, { wSeg: 10, hSeg: 8, amp: 0.08, freq: 4.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 19 });
  const knotMesh = makeMesh('bell_pull_knot', knotGeo, matRope);
  knotMesh.position.set(0, lanyardTopY - lanyardLen - 0.014 * S, 0.014 * S);
  clapperOffset.add(knotMesh);
  knotGeo.dispose();

  // 5. Portside Deck Rope Coil & Turned Belaying Pin (Asymmetric Plinth Story Detail)
  const ropeCoilX = L.plinthW * 0.30;
  const ropeCoilZ = L.plinthD * 0.24;
  for (let ri = 0; ri < 3; ri++) {
    const rCoil = (0.068 - ri * 0.006) * S;
    const coilGeo = new THREE.TorusGeometry(rCoil, 0.013 * S, 8, lodSeg(18, 12));
    const coil = makeMesh(`deck_rope_coil_${ri + 1}`, coilGeo, matRope);
    coil.rotation.set(Math.PI * 0.5 + (rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
    coil.position.set(ropeCoilX + (rand() - 0.5) * 0.006 * S, L.plinthH + 0.007 * S + ri * 0.020 * S, ropeCoilZ);
    animGroup.add(coil);
    coilGeo.dispose();
  }

  const pinGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.012 * S, -0.012 * S],
    [0.012 * S, 0.036 * S],
    [0.020 * S, 0.044 * S],
    [0.014 * S, 0.065 * S],
    [0.022 * S, 0.095 * S],
    [0.016 * S, 0.115 * S],
    [0, 0.122 * S]
  ], lodSeg(12, 8));
  const belayPin = makeMesh('deck_belaying_pin', pinGeo, matWoodDark);
  belayPin.position.set(ropeCoilX, L.plinthH - 0.004 * S, ropeCoilZ);
  animGroup.add(belayPin);
  pinGeo.dispose();

  // 6. Optional Starboard Brass Storm Lantern on Wrought-Iron Davit (Structure Knob + Night Mode Glow)
  if (L.hasDeckLantern) {
    const davitPts = [
      [-(L.postOuterX - 0.016 * S), L.axleY - 0.06 * S, 0],
      [-(L.postOuterX + 0.055 * S), L.axleY - 0.01 * S, 0],
      [-(L.postOuterX + 0.125 * S), L.lanternHookY + 0.035 * S, 0],
      [L.lanternX, L.lanternHookY, 0]
    ];
    const davitGeo = makeTaperedTube(davitPts, [0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 14, 8);
    const davitMesh = markNamedPart(makeMesh('lantern_davit_arm', davitGeo, matIron));
    animGroup.add(davitMesh);
    davitGeo.dispose();

    const davitPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.12 * S, 0.056 * S, 0.006 * S, 1, 2.8));
    const davitPlate = makeMesh('lantern_davit_plate', davitPlateGeo, matIron);
    davitPlate.position.set(-(L.postOuterX + 0.004 * S), L.axleY - 0.04 * S, 0);
    animGroup.add(davitPlate);
    davitPlateGeo.dispose();

    const lanTopY = L.lanternHookY - 0.036 * S;
    const lanBotY = lanTopY - 0.165 * S;
    const rLan = 0.052 * S;

    // Iron Hanging Bail linking davit tip to lantern cap
    makeStrutBetween('lantern_hang_bail', [L.lanternX, L.lanternHookY + 0.006 * S, 0], [L.lanternX, lanTopY + 0.012 * S, 0], 0.0065 * S, matIron, {
      embed: 0.008 * S, radialSeg: 8, parent: animGroup
    });

    // Brass Lantern Cap & Base (watertight lathe)
    const lanCapGeo = makeLatheProfile([
      [0, 0.038 * S],
      [0.016 * S, 0.034 * S],
      [0.024 * S, 0.018 * S],
      [rLan * 1.12, 0.004 * S],
      [rLan * 1.14, -0.012 * S],
      [0, -0.012 * S]
    ], lodSeg(18, 12));
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', lanCapGeo, matBrass));
    lanCap.position.set(L.lanternX, lanTopY, 0);
    animGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0.014 * S],
      [rLan * 1.08, 0.014 * S],
      [rLan * 1.12, -0.010 * S],
      [rLan * 0.92, -0.024 * S],
      [0, -0.026 * S]
    ], lodSeg(18, 12));
    const lanBase = makeMesh('lantern_brass_base', lanBaseGeo, matBrass);
    lanBase.position.set(L.lanternX, lanBotY, 0);
    animGroup.add(lanBase);
    lanBaseGeo.dispose();

    // Translucent Glass Cylinder
    const glassH = (lanTopY - lanBotY) - 0.012 * S;
    const glassGeo = new THREE.CylinderGeometry(rLan * 0.88, rLan * 0.88, glassH, lodSeg(16, 12));
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    glassMesh.position.set(L.lanternX, (lanTopY + lanBotY) * 0.5, 0);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    // 4 Vertical Brass Guard Bars
    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi * Math.PI * 0.5) + Math.PI * 0.25;
      const gx = L.lanternX + Math.cos(ang) * (rLan * 1.02);
      const gz = Math.sin(ang) * (rLan * 1.02);
      makeStrutBetween(`lantern_guard_${gi + 1}`, [gx, lanBotY + 0.008 * S, gz], [gx, lanTopY - 0.006 * S, gz], 0.0045 * S, matBrass, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
      });
    }

    // Inner Glowing Flame Core
    const flameGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 0.78, scaleY: 1.45, scaleZ: 0.78, seed: 31 });
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(L.lanternX, (lanTopY + lanBotY) * 0.5 - 0.006 * S, 0);
    animGroup.add(flameMesh);
    flameGeo.dispose();
  } else {
    // Small glowing compass jewel accent on top of front plaque so night_or_state / compact always has subtle affordance
    const jewelGeo = makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02, freq: 2.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.65, seed: 11 });
    const jewelMesh = makeMesh('plaque_accent_jewel', jewelGeo, matFlame, false);
    jewelMesh.position.set(0, L.plinthH * 0.92, L.plinthD * 0.5 + 0.006 * S);
    animGroup.add(jewelMesh);
    jewelGeo.dispose();
  }

  rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.archTopY + L.finialH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.28, L.plinthH, L.plinthD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', bellOffset, [0, L.bellCrownLocalY - L.bellH * 0.65, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_belfry_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bellOffset, {
    name: 'col_bronze_bell',
    type: 'sphere',
    parentNode: bellOffset,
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