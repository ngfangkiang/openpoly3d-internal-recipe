// Asset: angler_lure | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'angler_lure',
  name: 'Angler Lure',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'lure_tackle', 'customizable_colorway'],
  sceneTags: ['fishing', 'angler', 'lure', 'tackle', 'cozy', 'prop', 'crankbait'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding tackle plinth drawer for spare hooks, split rings, or bait pellets',
    top_stack: 'Top dorsal mount above the lure body for bobbers, floats, or status markers',
    slot_1: 'Front nose line-tie eyelet for attaching fishing line or leader swivels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'sunrise_perch',
      options: ['sunrise_perch', 'abyssal_angler', 'crimson_minnow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lureLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.02,
      step: 0.04
    },
    hasSpinnerRig: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Sunrise Perch Lure',
      values: { colorway: 'sunrise_perch', accentColor: '', lureLength: 0.78, hasSpinnerRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Minnow Plug',
      values: { colorway: 'crimson_minnow', accentColor: '', lureLength: 0.58, hasSpinnerRig: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Trophy Spinnerbait Rig',
      values: { colorway: 'sunrise_perch', accentColor: '#FF9E2C', lureLength: 1.02, hasSpinnerRig: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Abyssal Glow Angler',
      values: { colorway: 'abyssal_angler', accentColor: '#00E5FF', lureLength: 0.84, hasSpinnerRig: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Crankbait',
      values: { colorway: 'crimson_minnow', accentColor: '#FF3B6B', lureLength: 0.90, hasSpinnerRig: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'bamboo_fishing_rod',
    'cozy_tackle_box',
    'bobber_float_set',
    'wooden_dock_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeLoftSurface, makeTaperedTube,
    makeCurvedPatch, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['sunrise_perch', 'abyssal_angler', 'crimson_minnow'], 'sunrise_perch');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lureLength = clamp(options.lureLength, 0.58, 1.02, 0.78);
  const hasSpinnerRig = options.hasSpinnerRig !== undefined ? Boolean(options.hasSpinnerRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, lureLength, hasSpinnerRig, openAmount, nightMode, scale: scaleVal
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
    sunrise_perch: {
      wood: '#9C6B3F', darkWood: '#6E4726', leather: '#5A3A22',
      body: '#48A856', belly: '#F6D365', fin: '#E86A33', stripe: '#235933',
      brass: '#D4A24C', steel: '#B8C4D0', glass: '#8FD3F4', glow: '#FF9E2C'
    },
    abyssal_angler: {
      wood: '#6E4E37', darkWood: '#4B3424', leather: '#3F2D22',
      body: '#2F5DA8', belly: '#6FA8DC', fin: '#3BC9DB', stripe: '#1A2D59',
      brass: '#C99B49', steel: '#A8B8C8', glass: '#7CE8FF', glow: '#00E5FF'
    },
    crimson_minnow: {
      wood: '#8F5B34', darkWood: '#623C20', leather: '#52301C',
      body: '#C93B4B', belly: '#FFF6E5', fin: '#FF9E2C', stripe: '#7B1E2B',
      brass: '#DCA84E', steel: '#C2CDD8', glass: '#A9DEF9', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.sunrise_perch;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const lureLen = lureLength * S;
  const bodyRx = 0.082 * S;
  const bodyRy = 0.108 * S;
  const footH = 0.024 * S;
  const plinthW = Math.max(0.46 * S, lureLen * 0.78);
  const plinthH = 0.136 * S;
  const plinthD = Math.max(0.32 * S, lureLen * 0.50);
  const plinthTopY = footH + plinthH;
  const capH = 0.028 * S;
  const capTopY = plinthTopY + capH;
  const lureY = capTopY + 0.255 * S;
  const drawerSlideMax = plinthD * 0.48;
  const zNose = lureLen * 0.48;
  const zTailJoint = -lureLen * 0.34;
  const zFrontStand = lureLen * 0.18;
  const zRearStand = -lureLen * 0.16;

  const L = strictLayout({
    S, lureLen, bodyRx, bodyRy, footH, plinthW, plinthH, plinthD,
    plinthTopY, capH, capTopY, lureY, drawerSlideMax,
    zNose, zTailJoint, zFrontStand, zRearStand
  });

  const matWood = makeMat('mat_plinth_wood', 'wood_natural', {
    color: pal.wood, roughness: roleProfile.roughnessLadder.fabricOrWood || 0.74, metalness: 0.02
  });
  const matDarkWood = makeMat('mat_plinth_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.76, metalness: 0.02
  });
  const matLeather = makeMat('mat_cradle_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.80, metalness: 0.02, microKind: 'leather'
  });
  const matBody = makeMat('mat_lure_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.18,
    microKind: 'scales'
  });
  const matBelly = makeMat('mat_lure_belly', 'secondary_trim', {
    color: pal.belly, roughness: 0.38, metalness: 0.05
  });
  const matFin = makeMat('mat_lure_fin', 'cloth_accent', {
    color: pal.fin, roughness: 0.46, metalness: 0.04, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_lure_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_lure_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matEyeDark = makeMat('mat_eye_pupil', 'glass_clear', {
    color: '#161A22', roughness: 0.08, metalness: 0.12
  });
  const matEyeWhite = makeMat('mat_eye_sclera', 'glass_clear', {
    color: '#FFF9EC', roughness: 0.12, metalness: 0.08
  });
  const matGlass = makeMat('mat_lure_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_angler_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.sunrise_perch;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plinth_wood) matByName.mat_plinth_wood.color.set(p.wood);
    if (matByName.mat_plinth_dark_wood) matByName.mat_plinth_dark_wood.color.set(p.darkWood);
    if (matByName.mat_cradle_leather) matByName.mat_cradle_leather.color.set(p.leather);
    if (matByName.mat_lure_body) matByName.mat_lure_body.color.set(p.body);
    if (matByName.mat_lure_belly) matByName.mat_lure_belly.color.set(p.belly);
    if (matByName.mat_lure_fin) matByName.mat_lure_fin.color.set(p.fin);
    if (matByName.mat_lure_brass) matByName.mat_lure_brass.color.set(p.brass);
    if (matByName.mat_lure_steel) matByName.mat_lure_steel.color.set(p.steel);
    if (matByName.mat_lure_glass) matByName.mat_lure_glass.color.set(p.glass);
    if (matByName.mat_angler_glow) {
      matByName.mat_angler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_angler_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_angler_glow, gHex, 1.45);
    }
  });

  // 1. Cozy Timber Display Plinth + Corner Brackets + Engraved Nameplate
  const plinthGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, 0.034 * S, L.plinthD * 0.72, 0.012 * S, { upAxis: '+z' });
  const plinthMesh = markNamedPart(makeMesh('tackle_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.032 * S, L.capH, L.plinthD + 0.028 * S, 0.009 * S, 2, 2.5));
  const capMesh = markNamedPart(makeMesh('tackle_plinth_cap', capGeo, matDarkWood));
  capMesh.position.set(0, L.plinthTopY + L.capH * 0.5, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.030 * S, 0.008 * S], [0.024 * S, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 12);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.plinthH - 0.016 * S, 0.034 * S, 0.006 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.048 * S), 0, sz * (L.plinthD * 0.5 - 0.048 * S));
      animGroup.add(foot);

      const corner = makeMesh(`plinth_clamp_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, clampGeo, matBrass);
      corner.position.set(sx * (L.plinthW * 0.5 - 0.008 * S), L.footH + L.plinthH * 0.5, sz * (L.plinthD * 0.5 - 0.008 * S));
      animGroup.add(corner);

      const rivet = makeMesh(`plinth_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.plinthW * 0.5 + 0.008 * S), L.footH + L.plinthH * 0.78, sz * (L.plinthD * 0.5 - 0.006 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.022 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('plinth_nameplate', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthTopY + L.capH * 0.5, (L.plinthD + 0.028 * S) * 0.5 + 0.004 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2814';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANGLER LURE', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('plinth_nameplate_text', plaqueMesh, matPlaqueDecal, [0.16 * S, 0.018 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 2. Sliding Tackle Drawer (prismatic_slide) + Interior Spare Bait
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_tackle_pivot', animGroup, [0, L.footH + L.plinthH * 0.5, L.plinthD * 0.5], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerSlideMax] },
    defaultOpenRatio: openAmount
  }));
  const drawerOffset = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax] });

  const drwW = L.plinthW - 0.084 * S;
  const drwH = L.plinthH - 0.082 * S;
  const drwD = L.plinthD * 0.64;
  const drwTrayGeo = makeRecessedPanel(drwW, drwH, drwD, 0.016 * S, drwH * 0.72, 0.006 * S, { upAxis: '+y' });
  const drwTray = markNamedPart(makeMesh('tackle_drawer_tray', drwTrayGeo, matDarkWood));
  drwTray.position.set(0, 0, -drwD * 0.5 - 0.004 * S);
  drawerOffset.add(drwTray);
  drwTrayGeo.dispose();

  const drwFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(drwW + 0.016 * S, drwH + 0.012 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const drwFace = makeMesh('tackle_drawer_face', drwFaceGeo, matWood);
  drwFace.position.set(0, 0, 0.008 * S);
  drawerOffset.add(drwFace);
  drwFaceGeo.dispose();

  const knobGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.008 * S, 0.010 * S], [0.016 * S, 0.018 * S], [0.014 * S, 0.025 * S], [0, 0.027 * S]
  ], 12);
  const drwKnob = makeMesh('tackle_drawer_knob', knobGeo, matBrass);
  drwKnob.rotation.x = Math.PI / 2;
  drwKnob.position.set(0, 0, 0.014 * S);
  drawerOffset.add(drwKnob);
  knobGeo.dispose();

  const rBead = 0.014 * S;
  const beadGeo = new THREE.SphereGeometry(rBead, 10, 8);
  for (const [bi, bx, bz] of [[1, -0.055, -0.06], [2, -0.015, -0.08], [3, 0.032, -0.05]]) {
    const bead = makeMesh(`drawer_bait_bead_${bi}`, beadGeo, bi === 2 ? matCore : matFin, false);
    bead.position.set(bx * S, -drwH * 0.16, bz * S);
    drawerOffset.add(bead);
  }
  beadGeo.dispose();

  const spareRingGeo = new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12);
  for (const [ri, rx, rz] of [[1, 0.072, -0.07], [2, 0.095, -0.10]]) {
    const ring = makeMesh(`drawer_split_ring_${ri}`, spareRingGeo, matBrass, false);
    ring.rotation.x = Math.PI / 2 + (rand() - 0.5) * 0.15;
    ring.position.set(rx * S, -drwH * 0.22, rz * S);
    drawerOffset.add(ring);
  }
  spareRingGeo.dispose();

  // 3. Twin Brass & Leather Cradle Stanchions (Support Lure Above Plinth)
  const collarGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.028 * S, 0.014 * S], [0.016 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const yokeYTop = L.lureY - L.bodyRy * 0.34;
  const yokeYBot = L.lureY - L.bodyRy * 0.94;
  for (const [si, sz, yokeHalfW] of [[1, L.zFrontStand, L.bodyRx * 0.88], [2, L.zRearStand, L.bodyRx * 0.72]]) {
    const collar = makeMesh(`cradle_collar_${si}`, collarGeo, matBrass);
    collar.position.set(0, L.capTopY - 0.004 * S, sz);
    animGroup.add(collar);

    const postPts = [[0, L.capTopY - 0.008 * S, sz], [0, (L.capTopY + yokeYBot) * 0.5, sz], [0, yokeYBot + 0.008 * S, sz]];
    const postGeo = makeTaperedTube(postPts, [0.014 * S, 0.011 * S, 0.013 * S], 8, 10);
    const post = makeMesh(`cradle_post_${si}`, postGeo, matBrass);
    animGroup.add(post);
    postGeo.dispose();

    const yokePts = [
      [-yokeHalfW, yokeYTop, sz],
      [-yokeHalfW * 0.78, yokeYBot + 0.012 * S, sz],
      [0, yokeYBot, sz],
      [yokeHalfW * 0.78, yokeYBot + 0.012 * S, sz],
      [yokeHalfW, yokeYTop, sz]
    ];
    const yokeGeo = makeTaperedTube(yokePts, 0.011 * S, 14, 8, { profile: 'strap', aspect: 1.45, normalHint: [0, 0, 1] });
    const yoke = markNamedPart(makeMesh(`cradle_yoke_${si}`, yokeGeo, matLeather));
    animGroup.add(yoke);
    yokeGeo.dispose();
  }
  collarGeo.dispose();

  // 4. Hero Sculpted Angler Crankbait Lure Body (+Z Front)
  const hullPath = [
    [0, L.lureY, L.zTailJoint],
    [0, L.lureY + 0.008 * S, L.zTailJoint * 0.35],
    [0, L.lureY + 0.012 * S, L.lureLen * 0.14],
    [0, L.lureY + 0.004 * S, L.lureLen * 0.36],
    [0, L.lureY - 0.004 * S, L.zNose]
  ];
  const hullStations = [
    { t: 0.0, profile: 'circle', scaleX: L.bodyRx * 0.40, scaleY: L.bodyRy * 0.46 },
    { t: 0.25, profile: 'circle', scaleX: L.bodyRx * 0.78, scaleY: L.bodyRy * 0.86 },
    { t: 0.58, profile: 'circle', scaleX: L.bodyRx * 1.00, scaleY: L.bodyRy * 1.04 },
    { t: 0.84, profile: 'circle', scaleX: L.bodyRx * 0.86, scaleY: L.bodyRy * 0.84 },
    { t: 1.0, profile: 'circle', scaleX: L.bodyRx * 0.16, scaleY: L.bodyRy * 0.18 }
  ];
  const hullGeo = makeLoftSurface(hullPath, hullStations, {
    tubularSeg: 24, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
  });
  const hullMesh = markNamedPart(makeMesh('lure_body_hull', hullGeo, matBody));
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const bellyPts = [
    [0, L.lureY - L.bodyRy * 0.44, L.zTailJoint + 0.03 * S],
    [0, L.lureY - L.bodyRy * 0.82, L.lureLen * 0.08],
    [0, L.lureY - L.bodyRy * 0.66, L.lureLen * 0.36]
  ];
  const bellyGeo = makeTaperedTube(bellyPts, [L.bodyRx * 0.42, L.bodyRx * 0.68, L.bodyRx * 0.44], 14, 10, {
    profile: 'd_trim', aspect: 0.55, normalHint: [0, -1, 0]
  });
  const bellyMesh = makeMesh('lure_belly_keel', bellyGeo, matBelly);
  animGroup.add(bellyMesh);
  bellyGeo.dispose();

  // Flank Tiger-Stripe & Scale Decals
  const matFlankDecal = makeCanvasDecal('mat_lure_flank_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let i = 0; i < 5; i++) {
      const sx = w * (0.18 + i * 0.15);
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h * 0.08);
      ctx2d.quadraticCurveTo(sx + 18, h * 0.42, sx - 6, h * 0.72);
      ctx2d.lineTo(sx - 18, h * 0.72);
      ctx2d.quadraticCurveTo(sx + 2, h * 0.42, sx - 12, h * 0.08);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.belly;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.64);
    ctx2d.quadraticCurveTo(w * 0.52, h * 0.72, w * 0.86, h * 0.58);
    ctx2d.stroke();
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.05 });

  for (const faceName of ['+x', '-x']) {
    mountSurfaceDecal(`lure_stripe_${faceName === '+x' ? 'l' : 'r'}`, hullMesh, matFlankDecal, [L.lureLen * 0.48, L.bodyRy * 1.15], {
      face: faceName,
      surfaceOffset: 0.004 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // Gill Plates, Glossy 3D Vinyl Eyes, Lateral Glow Pips & Pectoral Fins
  const gillGeo = makeCurvedPatch(0.068 * S, 0.105 * S, 0.012 * S, 3.2, 1.4, { segX: 8, segY: 8, oval: 0.85 });
  const rEye = 0.025 * S;
  const eyeBezelGeo = new THREE.TorusGeometry(rEye * 1.05, 0.005 * S, 8, 16);
  const eyeWhiteGeo = new THREE.SphereGeometry(rEye, 12, 10);
  const eyePupilGeo = new THREE.SphereGeometry(rEye * 0.58, 10, 8);
  const pipGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  const pecFinGeo = makeBeveledExtrude(
    [[0, 0], [0.065 * S, -0.018 * S], [0.088 * S, -0.056 * S], [0.032 * S, -0.064 * S], [-0.012 * S, -0.028 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const gill = makeMesh(`lure_gill_${tag}`, gillGeo, matBelly);
    gill.position.set(sgn * (L.bodyRx * 0.86), L.lureY - 0.004 * S, L.lureLen * 0.21);
    gill.rotation.y = sgn * Math.PI * 0.52;
    animGroup.add(gill);

    const eyeX = sgn * (L.bodyRx * 0.66);
    const eyeY = L.lureY + L.bodyRy * 0.20;
    const eyeZ = L.lureLen * 0.34;
    const bezel = makeMesh(`lure_eye_bezel_${tag}`, eyeBezelGeo, matBrass);
    bezel.position.set(eyeX, eyeY, eyeZ);
    bezel.rotation.y = sgn * 1.25;
    animGroup.add(bezel);

    const sclera = markNamedPart(makeMesh(`lure_eye_${tag}`, eyeWhiteGeo, matEyeWhite));
    sclera.scale.set(0.65, 1.0, 1.0);
    sclera.position.set(eyeX + sgn * 0.003 * S, eyeY, eyeZ);
    sclera.rotation.y = sgn * 0.26;
    animGroup.add(sclera);

    const pupil = makeMesh(`lure_pupil_${tag}`, eyePupilGeo, matEyeDark, false);
    pupil.scale.set(0.55, 1.0, 1.0);
    pupil.position.set(eyeX + sgn * 0.013 * S, eyeY + 0.002 * S, eyeZ + 0.006 * S);
    animGroup.add(pupil);

    for (const [pi, pz, pxScale] of [[1, 0.06, 0.96], [2, -0.06, 0.88], [3, -0.18, 0.72]]) {
      const pip = makeMesh(`lure_glow_pip_${tag}_${pi}`, pipGeo, matCore, false);
      pip.position.set(sgn * L.bodyRx * pxScale, L.lureY + 0.006 * S, L.lureLen * pz);
      animGroup.add(pip);
    }

    const pec = makeMesh(`lure_pec_fin_${tag}`, pecFinGeo, matFin);
    pec.position.set(sgn * (L.bodyRx * 0.78), L.lureY - L.bodyRy * 0.36, L.lureLen * 0.16);
    pec.rotation.set(0.22, sgn > 0 ? -0.45 : Math.PI + 0.45, sgn * -0.35);
    animGroup.add(pec);
  }
  gillGeo.dispose();
  eyeBezelGeo.dispose();
  eyeWhiteGeo.dispose();
  eyePupilGeo.dispose();
  pipGeo.dispose();
  pecFinGeo.dispose();

  // Dorsal Fin Crest
  const dorsalGeo = makeBeveledExtrude(
    [[-0.10 * S, -0.01 * S], [-0.05 * S, 0.058 * S], [0.06 * S, 0.066 * S], [0.11 * S, 0.018 * S], [0.08 * S, -0.012 * S]],
    0.014 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const dorsalMesh = markNamedPart(makeMesh('lure_dorsal_fin', dorsalGeo, matFin));
  dorsalMesh.position.set(0, L.lureY + L.bodyRy * 0.92, L.lureLen * 0.02);
  animGroup.add(dorsalMesh);
  dorsalGeo.dispose();

  // Translucent Polycarbonate Diving Lip + Nose Line-Tie Eyelet
  const lipGeo = makeBeveledExtrude(
    [[-0.044 * S, 0.0], [0.044 * S, 0.0], [0.052 * S, 0.072 * S], [0.032 * S, 0.115 * S], [-0.032 * S, 0.115 * S], [-0.052 * S, 0.072 * S]],
    0.012 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.012 * S, bevelSegments: 1 }
  );
  const lipMesh = markNamedPart(makeMesh('lure_diving_lip', lipGeo, matGlass, false));
  lipMesh.position.set(0, L.lureY - 0.028 * S, L.zNose - 0.022 * S);
  lipMesh.rotation.x = 0.56;
  animGroup.add(lipMesh);
  lipGeo.dispose();

  const noseRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 8, 14);
  const noseEyelet = markNamedPart(makeMesh('lure_nose_eyelet', noseRingGeo, matBrass));
  noseEyelet.rotation.y = Math.PI / 2;
  noseEyelet.position.set(0, L.lureY - 0.064 * S, L.zNose + 0.068 * S);
  animGroup.add(noseEyelet);

  // 5. Belly Swivel & Articulated Treble Hook (hook_belly_pivot)
  const bellyEyelet = makeMesh('lure_belly_eyelet', noseRingGeo, matBrass);
  bellyEyelet.rotation.y = Math.PI / 2;
  bellyEyelet.position.set(0, L.lureY - L.bodyRy * 0.90, L.lureLen * 0.02);
  animGroup.add(bellyEyelet);

  const hookBellyPivot = markNamedPart(mountPivotAtLocal('hook_belly_pivot', animGroup, [0, L.lureY - L.bodyRy * 0.94, L.lureLen * 0.02], {
    role: 'dangling_hook',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-35, 35], z: [-35, 35] }
  }));
  const hookBellyOffset = makeOffsetGroup(hookBellyPivot, 'hook_belly_offset', {
    rot: [openAmount * 0.24, 0, openAmount * 0.14]
  });

  const buildTrebleHook = (prefix, parentNode, scaleFactor) => {
    const hs = S * scaleFactor;
    const splitRing = makeMesh(`${prefix}_split_ring`, new THREE.TorusGeometry(0.011 * hs, 0.003 * hs, 6, 12), matBrass);
    splitRing.position.set(0, -0.008 * hs, 0);
    parentNode.add(splitRing);

    const shankGeo = makeTaperedTube([[0, -0.012 * hs, 0], [0, -0.066 * hs, 0]], 0.0042 * hs, 6, 8);
    parentNode.add(makeMesh(`${prefix}_shank`, shankGeo, matSteel));
    shankGeo.dispose();

    const beadMesh = makeMesh(`${prefix}_bead`, new THREE.SphereGeometry(0.0085 * hs, 8, 6), matFin, false);
    beadMesh.position.set(0, -0.028 * hs, 0);
    parentNode.add(beadMesh);

    for (let k = 0; k < 3; k++) {
      const ang = (k * Math.PI * 2) / 3;
      const cx = Math.cos(ang);
      const cz = Math.sin(ang);
      const tinePts = [
        [0, -0.056 * hs, 0],
        [cx * 0.014 * hs, -0.082 * hs, cz * 0.014 * hs],
        [cx * 0.032 * hs, -0.074 * hs, cz * 0.032 * hs],
        [cx * 0.028 * hs, -0.044 * hs, cz * 0.028 * hs]
      ];
      const tineGeo = makeTaperedTube(tinePts, [0.004 * hs, 0.0038 * hs, 0.0034 * hs, 0.0014 * hs], 10, 6);
      parentNode.add(makeMesh(`${prefix}_tine_${k + 1}`, tineGeo, matSteel));
      tineGeo.dispose();
    }
  };
  buildTrebleHook('belly_hook', hookBellyOffset, 1.0);

  // 6. Articulated Jointed Swimbait Tail + Caudal Fin + Rear Treble Hook (tail_joint_pivot)
  const hingeRing = makeMesh('tail_hinge_ring', noseRingGeo, matBrass);
  hingeRing.position.set(0, L.lureY, L.zTailJoint - 0.006 * S);
  animGroup.add(hingeRing);
  noseRingGeo.dispose();

  const tailPivot = markNamedPart(mountPivotAtLocal('tail_joint_pivot', animGroup, [0, L.lureY, L.zTailJoint - 0.012 * S], {
    role: 'tail_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-38, 38] }
  }));
  const tailOffset = makeOffsetGroup(tailPivot, 'tail_swing_offset', { rot: [0, openAmount * 0.36, 0] });

  const tailLen = L.lureLen * 0.24;
  const tailSegGeo = makeLoftSurface(
    [[0, 0, 0.006 * S], [0, 0.002 * S, -tailLen * 0.5], [0, 0, -tailLen]],
    [
      { t: 0.0, profile: 'circle', scaleX: L.bodyRx * 0.36, scaleY: L.bodyRy * 0.42 },
      { t: 0.55, profile: 'circle', scaleX: L.bodyRx * 0.28, scaleY: L.bodyRy * 0.34 },
      { t: 1.0, profile: 'circle', scaleX: L.bodyRx * 0.14, scaleY: L.bodyRy * 0.18 }
    ],
    { tubularSeg: 10, radialSeg: 12, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true }
  );
  const tailSegMesh = markNamedPart(makeMesh('lure_tail_segment', tailSegGeo, matBody));
  tailOffset.add(tailSegMesh);
  tailSegGeo.dispose();

  const caudalGeo = makeBeveledExtrude(
    [
      [0.010 * S, 0.016 * S], [-0.088 * S, 0.095 * S], [-0.115 * S, 0.056 * S],
      [-0.068 * S, 0.0], [-0.115 * S, -0.056 * S], [-0.088 * S, -0.095 * S], [0.010 * S, -0.016 * S]
    ],
    0.012 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  );
  const caudalMesh = markNamedPart(makeMesh('lure_caudal_fin', caudalGeo, matFin));
  caudalMesh.position.set(0, 0, -tailLen + 0.010 * S);
  tailOffset.add(caudalMesh);
  caudalGeo.dispose();

  const rearHookPivot = mountPivotAtLocal('hook_tail_pivot', tailOffset, [0, -0.022 * S, -tailLen * 0.62], {
    role: 'dangling_hook',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-30, 30], z: [-30, 30] }
  });
  const rearHookOffset = makeOffsetGroup(rearHookPivot, 'hook_tail_offset', { rot: [openAmount * 0.20, 0, 0] });
  buildTrebleHook('tail_hook', rearHookOffset, 0.88);

  // 7. Optional Overhead Angler Spinner Rig + Bioluminescent Esca Orb (hasSpinnerRig)
  let topSocketY = L.lureY + L.bodyRy * 1.48;
  if (hasSpinnerRig) {
    const armStartY = L.lureY + L.bodyRy * 0.62;
    const armPeakY = L.lureY + L.bodyRy * 2.15;
    const armTipZ = L.lureLen * 0.02;
    const armPts = [
      [0, armStartY - 0.016 * S, L.lureLen * 0.30],
      [0, armPeakY * 0.94, L.lureLen * 0.34],
      [0, armPeakY, L.lureLen * 0.18],
      [0, armPeakY - 0.022 * S, armTipZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.0075 * S, 0.006 * S, 0.0055 * S, 0.005 * S], 18, 8);
    const armMesh = markNamedPart(makeMesh('angler_wire_arm', armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const mountCollar = makeMesh('angler_arm_collar', new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12), matBrass);
    mountCollar.rotation.x = Math.PI / 2;
    mountCollar.position.set(0, armStartY + 0.006 * S, L.lureLen * 0.30);
    animGroup.add(mountCollar);

    const armBeadGeo = new THREE.SphereGeometry(0.012 * S, 10, 8);
    for (const [bi, by, bz] of [[1, armPeakY * 0.97, L.lureLen * 0.27], [2, armPeakY, L.lureLen * 0.20]]) {
      const ab = makeMesh(`angler_arm_bead_${bi}`, armBeadGeo, bi === 1 ? matBrass : matFin);
      ab.position.set(0, by, bz);
      animGroup.add(ab);
    }
    armBeadGeo.dispose();

    // Spinning Hammered Willowleaf Blade
    const spinnerPivot = markNamedPart(mountPivotAtLocal('spinner_pivot', animGroup, [0, armPeakY - 0.008 * S, L.lureLen * 0.13], {
      role: 'spinner_blade',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 42, spinAxis: 'y' }
    }));
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.024 * S, -0.028 * S], [0.028 * S, -0.068 * S], [0, -0.102 * S], [-0.028 * S, -0.068 * S], [-0.024 * S, -0.028 * S]],
      0.006 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const bladeMesh = markNamedPart(makeMesh('angler_spinner_blade', bladeGeo, matBrass));
    bladeMesh.position.set(0, -0.008 * S, 0);
    bladeMesh.rotation.y = 0.45;
    spinnerPivot.add(bladeMesh);
    bladeGeo.dispose();

    // Bioluminescent Angler Esca Lantern (core_pivot)
    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, armPeakY - 0.056 * S, armTipZ], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-25, 25], y: [-360, 360], z: [-25, 25] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.9 }
    }));

    const escaCapGeo = makeLatheProfile([
      [0, 0.036 * S], [0.012 * S, 0.034 * S], [0.024 * S, 0.018 * S], [0.018 * S, 0.014 * S], [0, 0.014 * S]
    ], 12);
    const escaCap = makeMesh('angler_esca_cap', escaCapGeo, matBrass);
    corePivot.add(escaCap);
    escaCapGeo.dispose();

    const rCore = 0.024 * S;
    const coreInnerGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 1)));
    const coreInner = markNamedPart(makeMesh('angler_esca_core', coreInnerGeo, matCore, false));
    corePivot.add(coreInner);
    coreInnerGeo.dispose();

    const coreBulbGeo = makeSmoothBlob(rCore * 1.48, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, scaleY: 1.18, seed: 3 });
    const coreBulb = makeMesh('angler_esca_bulb', coreBulbGeo, matGlass, false);
    corePivot.add(coreBulb);
    coreBulbGeo.dispose();

    topSocketY = armPeakY + 0.025 * S;
  }

  // 8. Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOffset, [0, 0.004 * S, -drwD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.lureY - 0.064 * S, L.zNose + 0.084 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_trail']
  });

  addAutoCollider([plinthMesh, capMesh], {
    name: 'col_tackle_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(hullMesh, {
    name: 'col_lure_body',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'z',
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