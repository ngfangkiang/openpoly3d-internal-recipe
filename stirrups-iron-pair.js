// Asset: stirrups_iron_pair | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized equestrian forged-iron stirrups pair with stitched leather leathers, brass roller buckles & oak tack stand.
// Dual silhouette: full stable tack stand or compact saddler's cleat block, plus 3 arch styles & pendulum swing.

export const meta = {
  id: 'stirrups_iron_pair',
  name: 'Iron Stirrups Pair',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'equestrian_tack', 'blacksmith_craft', 'customizable_colorway'],
  sceneTags: ['stirrups', 'iron', 'equestrian', 'stable', 'tack', 'blacksmith', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left stirrup footplate contact point for rider boot IK or small prop',
    slot_2: 'Right stirrup footplate contact point for rider boot IK or small prop',
    top_stack: 'Top center of tack crossbar for hanging reins, lantern, or stable tag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'forged_iron',
      options: ['forged_iron', 'royal_brass', 'blued_cavalry']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    archStyle: {
      type: 'select',
      group: 'structure',
      default: 'classic_arch',
      options: ['classic_arch', 'knights_hood', 'wide_western']
    },
    hasTackStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    swingAngle: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: -0.45,
      max: 0.45,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forged Stable Stirrups',
      values: {
        colorway: 'forged_iron',
        accentColor: '',
        archStyle: 'classic_arch',
        hasTackStand: true,
        swingAngle: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Bench Cleat Pair',
      values: {
        colorway: 'blued_cavalry',
        accentColor: '',
        archStyle: 'classic_arch',
        hasTackStand: false,
        swingAngle: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Royal Knight Hooded Pair',
      values: {
        colorway: 'royal_brass',
        accentColor: '',
        archStyle: 'knights_hood',
        hasTackStand: true,
        swingAngle: 0.15,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Forge-Marked Night Tack',
      values: {
        colorway: 'blued_cavalry',
        accentColor: '#FF9E2C',
        archStyle: 'knights_hood',
        hasTackStand: true,
        swingAngle: -0.15,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Western Concho Pair',
      values: {
        colorway: 'royal_brass',
        accentColor: '#D4A24C',
        archStyle: 'wide_western',
        hasTackStand: true,
        swingAngle: 0.25,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'leather_riding_saddle',
    'blacksmith_horseshoe_rack',
    'stable_bridle_reins',
    'oak_tack_trunk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['forged_iron', 'royal_brass', 'blued_cavalry'], 'forged_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const archStyle = pick(options.archStyle, ['classic_arch', 'knights_hood', 'wide_western'], 'classic_arch');
  const hasTackStand = options.hasTackStand !== undefined ? Boolean(options.hasTackStand) : true;
  const swingAngle = clamp(options.swingAngle, -0.45, 0.45, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, archStyle, hasTackStand, swingAngle, nightMode, scale: scaleVal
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
    forged_iron:   { iron: '#434B56', brass: '#D4A24C', leather: '#5E3B23', wood: '#8D5E38', tread: '#2C3138', glow: '#FF9E2C' },
    royal_brass:   { iron: '#C79642', brass: '#E8C268', leather: '#6F3922', wood: '#724929', tread: '#332C28', glow: '#00E5FF' },
    blued_cavalry: { iron: '#35455B', brass: '#CFA052', leather: '#3F2B21', wood: '#614A38', tread: '#262B33', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.forged_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const isWestern = archStyle === 'wide_western';
  const isHooded = archStyle === 'knights_hood';
  const plinthW = (hasTackStand ? 0.62 : 0.50) * S;
  const plinthD = (hasTackStand ? 0.30 : 0.24) * S;
  const footH = 0.022 * S;
  const plinthH = (hasTackStand ? 0.056 : 0.048) * S;
  const plinthTopY = footH + plinthH;
  const standH = (hasTackStand ? 0.62 : 0.41) * S;
  const postX = (hasTackStand ? 0.245 : 0.165) * S;
  const stirrupX = (isWestern ? 0.142 : 0.128) * S;
  const rCrossbar = 0.023 * S;
  const strapDrop = (hasTackStand ? 0.245 : 0.105) * S;
  const archW = (isWestern ? 0.168 : 0.144) * S;
  const archH = (isWestern ? 0.188 : 0.182) * S;
  const treadW = archW * 0.94;
  const treadD = (isWestern ? 0.098 : 0.078) * S;
  const treadH = 0.020 * S;
  const rArchTube = (isWestern ? 0.0155 : 0.0135) * S;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, isWestern, isHooded, hasTackStand,
    plinthW, plinthD, footH, plinthH, plinthTopY,
    standH, postX, stirrupX, rCrossbar,
    strapDrop, archW, archH, treadW, treadD, treadH, rArchTube, smooth
  });

  const matIron = makeMat('mat_stirrup_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_brass_buckle', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_strap', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matTread = makeMat('mat_tread_rubber', 'primary_surface', {
    color: pal.tread, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_forge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.forged_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stirrup_iron) matByName.mat_stirrup_iron.color.set(p.iron);
    if (matByName.mat_brass_buckle) matByName.mat_brass_buckle.color.set(p.brass);
    if (matByName.mat_leather_strap) matByName.mat_leather_strap.color.set(p.leather);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_tread_rubber) matByName.mat_tread_rubber.color.set(p.tread);
    if (matByName.mat_forge_glow) {
      matByName.mat_forge_glow.color.set(gHex);
      setDayEmissive(matByName.mat_forge_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_forge_glow, gHex, 1.35);
    }
  });

  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.014 * S, 2, L.smooth, 0.94);
  const plinthMesh = markNamedPart(makeMesh('tack_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.068 * S, 0.009 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.045 * S));
      animGroup.add(foot);

      const baseRivet = makeMesh(`base_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      baseRivet.position.set(sx * (L.plinthW * 0.5 - 0.045 * S), L.plinthTopY + 0.002 * S, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(baseRivet);
    }
  }
  footGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_saddlery_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS · PAIR', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 64, roughness: 0.36, metalness: 0.28 });

  const plaqueHostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.042 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  const plaqueHost = makeMesh('tack_front_plaque', plaqueHostGeo, matBrass);
  plaqueHost.position.set(0, L.footH + L.plinthH * 0.50, L.plinthD * 0.5 + 0.004 * S);
  animGroup.add(plaqueHost);
  plaqueHostGeo.dispose();

  mountSurfaceDecal('tack_plaque_label', plaqueHost, matPlaqueDecal, [0.195 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (L.hasTackStand) {
    const postH = L.standH - L.plinthTopY + 0.025 * S;
    const postGeo = makeRoundedBox(0.046 * S, postH, 0.056 * S, 0.010 * S, 2, L.smooth, 0.86);
    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.038 * S, 0.072 * S, 0.008 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const post = markNamedPart(makeMesh(`stand_post_${side}`, postGeo, matWood));
      post.position.set(sx * L.postX, L.plinthTopY + postH * 0.5 - 0.012 * S, 0);
      animGroup.add(post);

      const collar = makeMesh(`stand_collar_${side}`, collarGeo, matIron);
      collar.position.set(sx * L.postX, L.plinthTopY + 0.016 * S, 0);
      animGroup.add(collar);

      makeStrutBetween(
        `stand_brace_back_${side}`,
        [sx * L.postX, L.plinthTopY + 0.008 * S, -L.plinthD * 0.34],
        [sx * L.postX, L.plinthTopY + postH * 0.36, -0.012 * S],
        [0.012 * S, 0.010 * S],
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
    postGeo.dispose();
    collarGeo.dispose();

    const barLen = L.postX * 2 + 0.12 * S;
    const barProfile = [
      [0, -barLen * 0.5],
      [L.rCrossbar * 0.85, -barLen * 0.5],
      [L.rCrossbar * 1.18, -barLen * 0.45],
      [L.rCrossbar, -barLen * 0.41],
      [L.rCrossbar, barLen * 0.41],
      [L.rCrossbar * 1.18, barLen * 0.45],
      [L.rCrossbar * 0.85, barLen * 0.5],
      [0, barLen * 0.5]
    ];
    const barGeo = makeLatheProfile(barProfile, 16);
    const barMesh = markNamedPart(makeMesh('stand_crossbar', barGeo, matWood));
    barMesh.rotation.z = -Math.PI * 0.5;
    barMesh.position.set(0, L.standH, 0);
    animGroup.add(barMesh);
    barGeo.dispose();

    const finialProfile = [
      [0, 0],
      [L.rCrossbar * 1.05, 0],
      [L.rCrossbar * 1.25, 0.014 * S],
      [L.rCrossbar * 0.72, 0.032 * S],
      [L.rCrossbar * 0.92, 0.044 * S],
      [0, 0.056 * S]
    ];
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile(finialProfile, 14));
    for (const sx of [-1, 1]) {
      const finial = makeMesh(`stand_finial_${sx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
      finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      finial.position.set(sx * (barLen * 0.5 - 0.008 * S), L.standH, 0);
      animGroup.add(finial);
    }
    finialGeo.dispose();

    const crestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.032 * S, 0.010 * S, 1, 2.8));
    const crest = makeMesh('stand_center_crest', crestGeo, matIron);
    crest.position.set(0, L.standH + 0.010 * S, 0);
    animGroup.add(crest);
    crestGeo.dispose();

    const hallmarkGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    const hallmark = makeMesh('stand_forge_mark', hallmarkGeo, matGlow, false);
    hallmark.position.set(0, L.standH + 0.010 * S, 0.018 * S);
    animGroup.add(hallmark);
    hallmarkGeo.dispose();

    const backHookPts = [
      [0.05 * S, L.standH - 0.005 * S, -0.018 * S],
      [0.05 * S, L.standH - 0.052 * S, -0.048 * S],
      [0.05 * S, L.standH - 0.088 * S, -0.042 * S],
      [0.05 * S, L.standH - 0.076 * S, -0.072 * S]
    ];
    const backHookGeo = bakeConvexEdgeHighlight(makeTaperedTube(backHookPts, [0.009 * S, 0.008 * S, 0.007 * S, 0.005 * S], 12, 8));
    const backHook = makeMesh('stand_rear_tack_hook', backHookGeo, matIron);
    animGroup.add(backHook);
    backHookGeo.dispose();
  } else {
    const cleatH = L.standH - L.plinthTopY + 0.018 * S;
    const cleatPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, cleatH, 0.042 * S, 0.008 * S, 1, 2.8, 0.90));
    const cleatCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.032 * S, 0.046 * S, 0.009 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const cPost = markNamedPart(makeMesh(`bench_cleat_post_${side}`, cleatPostGeo, matIron));
      cPost.position.set(sx * L.stirrupX, L.plinthTopY + cleatH * 0.5 - 0.010 * S, -0.028 * S);
      animGroup.add(cPost);

      const cCap = makeMesh(`bench_cleat_cap_${side}`, cleatCapGeo, matBrass);
      cCap.position.set(sx * L.stirrupX, L.standH, 0);
      animGroup.add(cCap);
    }
    cleatPostGeo.dispose();
    cleatCapGeo.dispose();
  }

  const eyeY = -L.strapDrop;
  const treadY = eyeY - L.archH;

  const archHalfW = L.archW * 0.5;
  const archPts = [
    [-archHalfW * 0.88, treadY + 0.006 * S, 0],
    [-archHalfW * 1.00, treadY + L.archH * 0.24, 0],
    [-archHalfW * 0.96, treadY + L.archH * 0.58, 0],
    [-archHalfW * 0.62, treadY + L.archH * 0.88, 0],
    [0, eyeY - 0.006 * S, 0],
    [archHalfW * 0.62, treadY + L.archH * 0.88, 0],
    [archHalfW * 0.96, treadY + L.archH * 0.58, 0],
    [archHalfW * 1.00, treadY + L.archH * 0.24, 0],
    [archHalfW * 0.88, treadY + 0.006 * S, 0]
  ];
  const archRadii = [
    L.rArchTube * 1.15,
    L.rArchTube * 1.02,
    L.rArchTube * 0.96,
    L.rArchTube * 1.05,
    L.rArchTube * 1.18,
    L.rArchTube * 1.05,
    L.rArchTube * 0.96,
    L.rArchTube * 1.02,
    L.rArchTube * 1.15
  ];
  const archGeo = bakeConvexEdgeHighlight(makeTaperedTube(archPts, archRadii, 24, 8, {
    profile: 'rect',
    aspect: 1.35,
    normalHint: [0, 0, 1]
  }));

  const eyeBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.036 * S, 0.034 * S, 0.008 * S, 1, 2.8));
  const treadBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.treadW, L.treadH, L.treadD, 0.007 * S, 2, 2.35, 0.96));
  const treadPadGeo = makeRoundedBox(L.treadW * 0.82, 0.011 * S, L.treadD * 0.80, 0.004 * S, 1, 2.4);
  const gripBarGeo = makeRoundedBox(L.treadW * 0.72, 0.007 * S, 0.009 * S, 0.002 * S, 1, 2.6);
  const strapHangerGeo = makeTaperedTube(
    [
      [0, L.rCrossbar * 0.95, -L.rCrossbar * 0.85],
      [0, L.rCrossbar * 1.25, 0],
      [0, L.rCrossbar * 0.95, L.rCrossbar * 0.85],
      [0, eyeY * 0.45, 0.015 * S],
      [0, eyeY + 0.008 * S, 0.008 * S],
      [0, eyeY - 0.010 * S, 0],
      [0, eyeY + 0.008 * S, -0.008 * S],
      [0, eyeY * 0.45, -0.015 * S],
      [0, L.rCrossbar * 0.95, -L.rCrossbar * 0.85]
    ],
    0.017 * S,
    24,
    8,
    { profile: 'strap', aspect: 0.38, normalHint: [0, 0, 1], closed: true }
  );

  const buckleY = eyeY * 0.42;
  const buckleFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.048 * S, 0.012 * S, 0.004 * S, 1, 2.8));
  const bucklePinGeo = makeRoundedBox(0.038 * S, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.8);
  const keeperGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.038 * S, 0.004 * S, 1, 2.6);
  const collarRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.022 * S, 0.030 * S, 0.006 * S, 1, 2.8));
  const eyeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));

  const hoodGeo = L.isHooded
    ? makeCurvedPatch(L.archW * 0.94, L.archH * 0.66, 0.014 * S, 1.35, 0.85, { segX: 10, segY: 8, oval: 0.72 })
    : null;
  const conchoGeo = L.isWestern
    ? bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.024 * S, 0],
        [0.022 * S, 0.008 * S],
        [0.010 * S, 0.013 * S],
        [0, 0.015 * S]
      ], 12))
    : null;

  const stirrupHosts = {};

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const pivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, animGroup, [sx * L.stirrupX, L.standH, 0], {
      role: 'stirrup_swing',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-25, 25] }
    }));

    const asymSwing = sx > 0 ? swingAngle : -swingAngle * 0.65;
    const offset = makeOffsetGroup(pivot, `stirrup_${side}_offset`, {
      rot: [asymSwing, 0, sx * 0.035]
    });
    stirrupHosts[side] = offset;

    const strapMesh = markNamedPart(makeMesh(`stirrup_strap_${side}`, strapHangerGeo, matLeather));
    offset.add(strapMesh);

    const buckle = makeMesh(`stirrup_buckle_${side}`, buckleFrameGeo, matBrass);
    buckle.position.set(0, buckleY, 0.018 * S);
    offset.add(buckle);

    const bucklePin = makeMesh(`stirrup_buckle_pin_${side}`, bucklePinGeo, matIron);
    bucklePin.position.set(0, buckleY, 0.021 * S);
    offset.add(bucklePin);

    const keeper = makeMesh(`stirrup_keeper_${side}`, keeperGeo, matLeather);
    keeper.position.set(0, buckleY - 0.036 * S, 0);
    offset.add(keeper);

    const archMesh = markNamedPart(makeMesh(`stirrup_arch_${side}`, archGeo, matIron));
    offset.add(archMesh);

    const eyeBoss = makeMesh(`stirrup_eye_${side}`, eyeBossGeo, matIron);
    eyeBoss.position.set(0, eyeY + 0.006 * S, 0);
    offset.add(eyeBoss);

    const eyeStud = makeMesh(`stirrup_hallmark_${side}`, eyeStudGeo, matGlow, false);
    eyeStud.position.set(0, eyeY + 0.006 * S, 0.019 * S);
    offset.add(eyeStud);

    const treadBase = markNamedPart(makeMesh(`stirrup_tread_${side}`, treadBaseGeo, matIron));
    treadBase.position.set(0, treadY, 0);
    offset.add(treadBase);

    const treadPad = makeMesh(`stirrup_pad_${side}`, treadPadGeo, matTread);
    treadPad.position.set(0, treadY + L.treadH * 0.5 + 0.003 * S, 0);
    offset.add(treadPad);

    for (const [gi, gz] of [-0.024, -0.008, 0.008, 0.024].entries()) {
      const gBar = makeMesh(`stirrup_grip_${side}_${gi + 1}`, gripBarGeo, matIron);
      gBar.position.set(0, treadY + L.treadH * 0.5 + 0.008 * S, gz * S);
      offset.add(gBar);
    }

    for (const bx of [-1, 1]) {
      const bTag = bx > 0 ? 'o' : 'i';
      const collarRing = makeMesh(`stirrup_collar_${side}_${bTag}`, collarRingGeo, matBrass);
      collarRing.position.set(bx * archHalfW * 0.94, treadY + L.archH * 0.34, 0);
      offset.add(collarRing);

      const branchRivet = makeMesh(`stirrup_rivet_${side}_${bTag}`, rivetGeo, matBrass);
      branchRivet.position.set(bx * archHalfW * 0.94, treadY + L.archH * 0.34, 0.015 * S);
      offset.add(branchRivet);
    }

    if (L.isHooded && hoodGeo) {
      const hood = markNamedPart(makeMesh(`stirrup_hood_${side}`, hoodGeo, matLeather));
      hood.position.set(0, treadY + L.archH * 0.38, L.treadD * 0.44);
      hood.rotation.x = -0.18;
      offset.add(hood);

      const hoodRiv = makeMesh(`stirrup_hood_stud_${side}`, rivetGeo, matBrass);
      hoodRiv.position.set(0, treadY + L.archH * 0.56, L.treadD * 0.52);
      offset.add(hoodRiv);
    }

    if (L.isWestern && conchoGeo) {
      const concho = markNamedPart(makeMesh(`stirrup_concho_${side}`, conchoGeo, matBrass));
      concho.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      concho.position.set(sx * (archHalfW + 0.008 * S), treadY + L.archH * 0.46, 0);
      offset.add(concho);
    }
  }

  archGeo.dispose();
  eyeBossGeo.dispose();
  treadBaseGeo.dispose();
  treadPadGeo.dispose();
  gripBarGeo.dispose();
  strapHangerGeo.dispose();
  buckleFrameGeo.dispose();
  bucklePinGeo.dispose();
  keeperGeo.dispose();
  collarRingGeo.dispose();
  eyeStudGeo.dispose();
  rivetGeo.dispose();
  if (hoodGeo) hoodGeo.dispose();
  if (conchoGeo) conchoGeo.dispose();

  addSocket('slot_1', stirrupHosts.l, [0, treadY + L.treadH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('slot_2', stirrupHosts.r, [0, treadY + L.treadH * 0.5 + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['character_foot_ik', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.standH + L.rCrossbar + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stirrups_pair',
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