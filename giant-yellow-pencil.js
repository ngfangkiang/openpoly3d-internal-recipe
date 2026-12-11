// Asset: giant_yellow_pencil | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi giant #2 yellow pencil with hexagonal beveled barrel, scalloped cedar cone, crimped ferrule, and studio plinth.

export const meta = {
  id: 'giant_yellow_pencil',
  name: 'Giant Yellow Pencil',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'obstacle_column', 'customizable_colorway'],
  sceneTags: ['pencil', 'giant', 'stationery', 'school', 'art', 'studio', 'minigame', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the sharpened graphite tip for trail or status VFX',
    front_entry: 'Front deck edge of the base plinth for small companion stationery props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_yellow',
      options: ['classic_yellow', 'pastel_mint', 'royal_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pencilHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.50,
      min: 1.80,
      max: 3.40,
      step: 0.10
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    shavingCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 0,
      max: 4,
      step: 1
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
      label: 'Classic No. 2 Giant',
      values: { colorway: 'classic_yellow', accentColor: '', pencilHeight: 2.50, hasDisplayStand: true, shavingCount: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stubby Desk Pencil',
      values: { colorway: 'classic_yellow', accentColor: '', pencilHeight: 1.80, hasDisplayStand: false, shavingCount: 0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Towering Studio Monument',
      values: { colorway: 'classic_yellow', accentColor: '#FF9E2C', pencilHeight: 3.40, hasDisplayStand: true, shavingCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Draftsman Pencil',
      values: { colorway: 'royal_crimson', accentColor: '#00E5FF', pencilHeight: 2.60, hasDisplayStand: true, shavingCount: 2, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Mint Bare Pencil',
      values: { colorway: 'pastel_mint', accentColor: '#FF3B6B', pencilHeight: 2.90, hasDisplayStand: false, shavingCount: 2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_pink_block_eraser',
    'wooden_classroom_ruler_bridge',
    'oversized_brass_pencil_sharpener',
    'spiral_sketchbook_platform'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_yellow', 'pastel_mint', 'royal_crimson'], 'classic_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pencilHeight = clamp(options.pencilHeight, 1.80, 3.40, 2.50);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const shavingCount = clampInt(options.shavingCount, 0, 4, 3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pencilHeight, hasDisplayStand, shavingCount, nightMode, scale: scaleVal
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
    classic_yellow: {
      body: '#F5C428',
      stripe: '#2B6E47',
      cedar: '#E0B483',
      standWood: '#8D5B34',
      ferrule: '#D4A24C',
      eraser: '#F48C9C',
      graphite: '#2E333B',
      steel: '#B8C4D0',
      glow: '#FF9E2C'
    },
    pastel_mint: {
      body: '#6ED4B4',
      stripe: '#2F6FD6',
      cedar: '#E4BD92',
      standWood: '#9C6B3F',
      ferrule: '#C6CFD8',
      eraser: '#FFA0B4',
      graphite: '#363C47',
      steel: '#C4D0DC',
      glow: '#00E5FF'
    },
    royal_crimson: {
      body: '#C93B4B',
      stripe: '#252B36',
      cedar: '#DDB080',
      standWood: '#6E4726',
      ferrule: '#E0B04E',
      eraser: '#F293A2',
      graphite: '#262B33',
      steel: '#B4C0CC',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);
  const stripeHex = resolveHex(accentColor, pal.stripe);

  const S = scaleVal;
  const totalH = pencilHeight * S;
  const plinthH = hasDisplayStand ? 0.16 * S : 0.0;
  const rPlinth = 0.56 * S;
  const rBarrel = 0.185 * S;
  const rApothem = rBarrel * Math.cos(Math.PI / 6);
  const rFerrule = rBarrel * 1.035;
  const rEraser = rBarrel * 0.94;
  const eraserH = 0.24 * S;
  const ferruleH = 0.26 * S;
  const coneH = 0.44 * S;
  const tipH = 0.18 * S;
  const barrelH = Math.max(0.65 * S, totalH - eraserH - ferruleH - coneH - tipH);
  const eraserBaseY = hasDisplayStand ? plinthH - 0.018 * S : 0.0;
  const ferruleBaseY = eraserBaseY + eraserH - 0.022 * S;
  const barrelBaseY = ferruleBaseY + ferruleH - 0.018 * S;
  const coneBaseY = barrelBaseY + barrelH - 0.016 * S;
  const tipBaseY = coneBaseY + coneH - 0.018 * S;
  const tipTopY = tipBaseY + tipH;
  const L = strictLayout({
    S, totalH, plinthH, rPlinth, rBarrel, rApothem, rFerrule, rEraser,
    eraserH, ferruleH, barrelH, coneH, tipH,
    eraserBaseY, ferruleBaseY, barrelBaseY, coneBaseY, tipBaseY, tipTopY,
    hasDisplayStand, shavingCount
  });

  const matBody = makeMat('mat_pencil_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.05,
    clearcoat: 0.32,
    clearcoatRoughness: 0.24,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStripe = makeMat('mat_pencil_stripe', 'secondary_trim', {
    color: stripeHex,
    roughness: 0.42,
    metalness: 0.08
  });
  const matCedar = makeMat('mat_pencil_cedar', 'wood_natural', {
    color: pal.cedar,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.standWood,
    roughness: 0.70,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matFerrule = makeMat('mat_pencil_ferrule', 'metal_hardware', {
    color: pal.ferrule,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_pencil_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matEraser = makeMat('mat_pencil_eraser', 'organic_skin', {
    color: pal.eraser,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGraphite = makeMat('mat_pencil_graphite', 'stone_mineral', {
    color: pal.graphite,
    roughness: 0.28,
    metalness: 0.42,
    hdrMetalness: 0.68
  });
  const matGlow = makeMat('mat_pencil_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.16,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.38 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.38,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    const sHex = rHex(applied.accentColor, p.stripe);
    if (matByName.mat_pencil_body) matByName.mat_pencil_body.color.set(p.body);
    if (matByName.mat_pencil_stripe) matByName.mat_pencil_stripe.color.set(sHex);
    if (matByName.mat_pencil_cedar) matByName.mat_pencil_cedar.color.set(p.cedar);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.standWood);
    if (matByName.mat_pencil_ferrule) matByName.mat_pencil_ferrule.color.set(p.ferrule);
    if (matByName.mat_pencil_steel) matByName.mat_pencil_steel.color.set(p.steel);
    if (matByName.mat_pencil_eraser) matByName.mat_pencil_eraser.color.set(p.eraser);
    if (matByName.mat_pencil_graphite) matByName.mat_pencil_graphite.color.set(p.graphite);
    if (matByName.mat_pencil_glow) {
      matByName.mat_pencil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pencil_glow, gHex, 0.12);
      setNightEmissive(matByName.mat_pencil_glow, gHex, 1.38);
    }
  });

  const shaftGroup = makeGroup('pencil_shaft_group');
  animGroup.add(shaftGroup);

  const eraserGeo = makeLatheProfile([
    [0, 0],
    [L.rEraser * 0.86, 0],
    [L.rEraser * 0.96, 0.022 * S],
    [L.rEraser, 0.055 * S],
    [L.rEraser, L.eraserH - 0.020 * S],
    [L.rEraser * 0.95, L.eraserH],
    [0, L.eraserH]
  ], lodSeg(20, 12));
  const eraserMesh = markNamedPart(makeMesh('pencil_eraser', eraserGeo, matEraser));
  eraserMesh.position.set(0, L.eraserBaseY, 0);
  shaftGroup.add(eraserMesh);
  eraserGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFerrule * 0.96, 0],
    [L.rFerrule * 1.02, 0.018 * S],
    [L.rFerrule, 0.042 * S],
    [L.rFerrule * 1.045, 0.068 * S],
    [L.rFerrule, 0.092 * S],
    [L.rFerrule * 0.985, 0.112 * S],
    [L.rFerrule * 0.985, L.ferruleH - 0.092 * S],
    [L.rFerrule * 1.045, L.ferruleH - 0.068 * S],
    [L.rFerrule, L.ferruleH - 0.042 * S],
    [L.rFerrule * 1.02, L.ferruleH - 0.018 * S],
    [L.rFerrule * 0.96, L.ferruleH],
    [0, L.ferruleH]
  ], lodSeg(22, 12));
  const ferruleMesh = markNamedPart(makeMesh('pencil_ferrule', ferruleGeo, matFerrule));
  ferruleMesh.position.set(0, L.ferruleBaseY, 0);
  shaftGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const stripeGeo = new THREE.TorusGeometry(L.rFerrule * 0.995, 0.012 * S, 8, lodSeg(22, 12));
  for (const [idx, yFrac] of [0.43, 0.57].entries()) {
    const stripe = makeMesh(`pencil_ferrule_stripe_${idx + 1}`, stripeGeo, matStripe);
    stripe.rotation.x = Math.PI * 0.5;
    stripe.position.set(0, L.ferruleBaseY + L.ferruleH * yFrac, 0);
    shaftGroup.add(stripe);
  }
  stripeGeo.dispose();

  const crimpGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let row = 0; row < 2; row++) {
    const cy = L.ferruleBaseY + L.ferruleH * (row === 0 ? 0.16 : 0.84);
    for (let i = 0; i < 6; i++) {
      const ang = (i / 6) * Math.PI * 2 + (row === 0 ? 0 : Math.PI / 6);
      const crimp = makeMesh(`pencil_ferrule_crimp_${row * 6 + i + 1}`, crimpGeo, matSteel);
      crimp.position.set(Math.cos(ang) * (L.rFerrule + 0.004 * S), cy, Math.sin(ang) * (L.rFerrule + 0.004 * S));
      shaftGroup.add(crimp);
    }
  }
  crimpGeo.dispose();

  const hexPts = [];
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    hexPts.push([Math.cos(ang) * L.rBarrel, Math.sin(ang) * L.rBarrel]);
  }
  const barrelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.barrelH, 0.012 * S, {
    axis: 'y',
    cornerRadius: L.rBarrel * 0.14,
    cornerSegments: 3,
    bevelSegments: 2,
    smoothBevel: true,
    bevelHighlight: 0.14
  }));
  const barrelMesh = markNamedPart(makeMesh('pencil_barrel', barrelGeo, matBody));
  barrelMesh.position.set(0, L.barrelBaseY + L.barrelH * 0.5, 0);
  shaftGroup.add(barrelMesh);
  barrelGeo.dispose();

  const matFrontStamp = makeCanvasDecal('mat_pencil_front_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2810';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 14, w - 20, h - 28);
    ctx2d.fillStyle = '#2B2012';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 2  HB', w * 0.5, h * 0.52, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(44, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.arc(w - 44, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.42 });

  const stampH = Math.min(L.barrelH * 0.56, 0.72 * S);
  const stampW = L.rBarrel * 0.72;
  mountSurfaceDecal('pencil_front_stamp', barrelMesh, matFrontStamp, [stampH, stampW], {
    face: '+z',
    rollDeg: 90,
    surfaceOffset: 0.0045 * S,
    parent: shaftGroup
  });

  const matBackStamp = makeCanvasDecal('mat_pencil_back_stamp', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#2E2314';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STUDIO · GIANT', w * 0.5, h * 0.36, w - 44);
    ctx2d.strokeStyle = '#3E2D18';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.70);
    ctx2d.lineTo(w - 28, h * 0.70);
    ctx2d.stroke();
    for (let t = 0; t <= 12; t++) {
      const tx = 32 + (t / 12) * (w - 64);
      const tickH = t % 4 === 0 ? 18 : 10;
      ctx2d.beginPath();
      ctx2d.moveTo(tx, h * 0.70);
      ctx2d.lineTo(tx, h * 0.70 + tickH);
      ctx2d.stroke();
    }
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.28 });

  mountSurfaceDecal('pencil_back_stamp', barrelMesh, matBackStamp, [stampH * 0.88, stampW * 0.92], {
    face: '-z',
    rollDeg: -90,
    surfaceOffset: 0.0045 * S,
    parent: shaftGroup
  });

  const rConeBase = L.rApothem * 0.99;
  const rConeTop = 0.056 * S;
  const coneGeo = makeLatheProfile([
    [0, 0],
    [rConeBase, 0],
    [rConeBase * 0.985, 0.025 * S],
    [rConeBase * 0.68, L.coneH * 0.48],
    [rConeTop * 1.15, L.coneH * 0.92],
    [rConeTop, L.coneH],
    [0, L.coneH]
  ], lodSeg(20, 12));
  const coneMesh = markNamedPart(makeMesh('pencil_cedar_cone', coneGeo, matCedar));
  coneMesh.position.set(0, L.coneBaseY, 0);
  shaftGroup.add(coneMesh);
  coneGeo.dispose();

  const fluteGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.068 * S, 0.036 * S, 0.012 * S, 2, 2.35, 0.72));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3 + Math.PI / 6;
    const flute = makeMesh(`pencil_scallop_flute_${i + 1}`, fluteGeo, matBody);
    flute.position.set(Math.cos(ang) * (L.rApothem - 0.004 * S), L.coneBaseY + 0.022 * S, Math.sin(ang) * (L.rApothem - 0.004 * S));
    flute.rotation.y = -ang + Math.PI * 0.5;
    flute.rotation.x = -0.22;
    shaftGroup.add(flute);
  }
  fluteGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(rConeBase * 0.98, 0.015 * S, 10, lodSeg(24, 14));
  const collarRing = markNamedPart(makeMesh('pencil_collar_ring', collarRingGeo, matFerrule));
  collarRing.rotation.x = Math.PI * 0.5;
  collarRing.position.set(0, L.coneBaseY + 0.008 * S, 0);
  shaftGroup.add(collarRing);
  collarRingGeo.dispose();

  const studGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (let i = 0; i < 6; i++) {
    const ang = (i * Math.PI) / 3;
    const stud = makeMesh(`pencil_collar_stud_${i + 1}`, studGeo, matGlow, false);
    stud.position.set(Math.cos(ang) * (L.rBarrel + 0.002 * S), L.coneBaseY + 0.008 * S, Math.sin(ang) * (L.rBarrel + 0.002 * S));
    stud.rotation.y = -ang;
    shaftGroup.add(stud);
  }
  studGeo.dispose();

  const tipGeo = makeLatheProfile([
    [0, 0],
    [rConeTop * 1.04, 0],
    [rConeTop * 0.96, 0.024 * S],
    [rConeTop * 0.52, L.tipH * 0.56],
    [0.014 * S, L.tipH * 0.92],
    [0.007 * S, L.tipH],
    [0, L.tipH]
  ], lodSeg(18, 10));
  const tipMesh = markNamedPart(makeMesh('pencil_graphite_tip', tipGeo, matGraphite));
  tipMesh.position.set(0, L.tipBaseY, 0);
  shaftGroup.add(tipMesh);
  tipGeo.dispose();

  const tipRingGeo = new THREE.TorusGeometry(rConeTop * 1.02, 0.008 * S, 8, lodSeg(18, 10));
  const tipRing = makeMesh('pencil_tip_glow_ring', tipRingGeo, matGlow, false);
  tipRing.rotation.x = Math.PI * 0.5;
  tipRing.position.set(0, L.tipBaseY + 0.018 * S, 0);
  shaftGroup.add(tipRing);
  tipRingGeo.dispose();

  if (L.hasDisplayStand) {
    const standGroup = makeGroup('pencil_stand_group');
    animGroup.add(standGroup);

    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth, 0.045 * S],
      [L.rPlinth * 0.94, 0.068 * S],
      [L.rPlinth * 0.88, 0.088 * S],
      [L.rPlinth * 0.85, L.plinthH - 0.016 * S],
      [L.rPlinth * 0.81, L.plinthH],
      [0, L.plinthH]
    ], lodSeg(28, 16));
    const plinthMesh = markNamedPart(makeMesh('pencil_display_plinth', plinthGeo, matStandWood));
    plinthMesh.position.set(0, 0, 0);
    standGroup.add(plinthMesh);
    plinthGeo.dispose();

    const cradleGeo = makeLatheProfile([
      [0, 0],
      [L.rEraser * 1.32, 0],
      [L.rEraser * 1.28, 0.042 * S],
      [L.rEraser * 1.16, 0.095 * S],
      [L.rEraser * 1.06, 0.115 * S],
      [0, 0.115 * S]
    ], lodSeg(22, 12));
    const cradleMesh = markNamedPart(makeMesh('pencil_brass_cradle', cradleGeo, matFerrule));
    cradleMesh.position.set(0, L.plinthH - 0.012 * S, 0);
    standGroup.add(cradleMesh);
    cradleGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.115 * S, 0.042 * S, 0.010 * S, 2, 2.5));
    const claspRivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const clasp = makeMesh(`stand_clasp_${i + 1}`, claspGeo, matFerrule);
      clasp.position.set(Math.cos(ang) * (L.rEraser * 1.12), L.plinthH + 0.045 * S, Math.sin(ang) * (L.rEraser * 1.12));
      clasp.rotation.y = -ang + Math.PI * 0.5;
      standGroup.add(clasp);

      const rivet = makeMesh(`stand_clasp_rivet_${i + 1}`, claspRivetGeo, matSteel);
      rivet.position.set(Math.cos(ang) * (L.rEraser * 1.24), L.plinthH + 0.062 * S, Math.sin(ang) * (L.rEraser * 1.24));
      standGroup.add(rivet);
    }
    claspGeo.dispose();
    claspRivetGeo.dispose();

    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.082 * S, 0.026 * S, 0.008 * S, 2, 2.5));
    const plaqueMesh = markNamedPart(makeMesh('stand_nameplate', plaqueGeo, matFerrule));
    plaqueMesh.position.set(0, L.plinthH * 0.50, L.rPlinth * 0.90);
    plaqueMesh.rotation.x = -0.18;
    standGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#382612';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 5;
      ctx2d.strokeRect(7, 7, w - 14, h - 14);
      ctx2d.fillStyle = '#FFE4A0';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GIANT NO. 2', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 80, roughness: 0.30, metalness: 0.38 });

    mountSurfaceDecal('stand_nameplate_decal', plaqueMesh, matPlaqueDecal, [0.23 * S, 0.056 * S], {
      face: '+z',
      surfaceOffset: 0.004 * S,
      parent: standGroup
    });

    const sharpW = 0.145 * S;
    const sharpH = 0.095 * S;
    const sharpD = 0.115 * S;
    const sharpGroup = makeGroup('stand_mini_sharpener');
    sharpGroup.position.set(L.rPlinth * 0.50, L.plinthH - 0.008 * S, L.rPlinth * 0.34);
    sharpGroup.rotation.y = -0.46;
    standGroup.add(sharpGroup);

    const sharpBodyGeo = bakeConvexEdgeHighlight(makeRecessedPanel(sharpW, sharpH, sharpD, 0.020 * S, 0.022 * S, 0.010 * S, { upAxis: '+y' }));
    const sharpBody = markNamedPart(makeMesh('sharpener_body', sharpBodyGeo, matFerrule));
    sharpBody.position.set(0, sharpH * 0.5, 0);
    sharpGroup.add(sharpBody);
    sharpBodyGeo.dispose();

    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(sharpW * 0.62, 0.010 * S, sharpD * 0.38, 0.003 * S, 1, 2.8));
    const blade = makeMesh('sharpener_blade', bladeGeo, matSteel);
    blade.position.set(0, sharpH - 0.014 * S, 0.006 * S);
    blade.rotation.z = -0.10;
    sharpGroup.add(blade);
    bladeGeo.dispose();

    const screwGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 8);
    const screw = makeMesh('sharpener_screw', screwGeo, matGraphite);
    screw.position.set(0.024 * S, sharpH - 0.008 * S, 0.006 * S);
    sharpGroup.add(screw);
    screwGeo.dispose();

    const indicatorGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    const indicator = makeMesh('sharpener_glow_dot', indicatorGeo, matGlow, false);
    indicator.position.set(-sharpW * 0.34, sharpH * 0.56, sharpD * 0.5 + 0.002 * S);
    sharpGroup.add(indicator);
    indicatorGeo.dispose();

    const rulerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.024 * S, 0.088 * S, 0.006 * S, 2, 2.4));
    const rulerMesh = markNamedPart(makeMesh('stand_mini_ruler', rulerGeo, matCedar));
    rulerMesh.position.set(-L.rPlinth * 0.44, L.plinthH + 0.006 * S, -L.rPlinth * 0.24);
    rulerMesh.rotation.y = 0.62 + (rand() - 0.5) * 0.08;
    standGroup.add(rulerMesh);
    rulerGeo.dispose();

    addAutoCollider(standGroup, {
      name: 'col_pencil_plinth',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  if (L.shavingCount > 0) {
    const shBaseY = L.hasDisplayStand ? L.plinthH + 0.006 * S : 0.012 * S;
    const shOrbitR = L.hasDisplayStand ? L.rPlinth * 0.52 : L.rBarrel * 1.75;
    const shConfigs = [
      { ang: 2.35, rScale: 1.0, curl: 1.0 },
      { ang: -0.78, rScale: 0.92, curl: -1.0 },
      { ang: 3.82, rScale: 1.05, curl: 1.0 },
      { ang: 0.58, rScale: 0.96, curl: -1.0 }
    ];
    for (let i = 0; i < L.shavingCount; i++) {
      const cfg = shConfigs[i];
      const shPts = [];
      const shRadii = [];
      for (let k = 0; k <= 6; k++) {
        const u = k / 6;
        const theta = u * Math.PI * 1.45 * cfg.curl;
        const rad = (0.048 + u * 0.042) * S;
        shPts.push([
          Math.cos(theta) * rad,
          (0.008 + Math.sin(u * Math.PI) * 0.032 + u * 0.016) * S,
          Math.sin(theta) * rad
        ]);
        shRadii.push((0.014 + Math.sin(u * Math.PI) * 0.022) * S);
      }
      const shGeo = makeTaperedTube(shPts, shRadii, 14, 8, {
        profile: 'ribbon',
        aspect: 0.28,
        normalHint: [0, 1, 0]
      });
      const shMesh = makeMesh(`pencil_shaving_${i + 1}`, shGeo, i % 2 === 0 ? matCedar : matBody);
      shMesh.position.set(
        Math.cos(cfg.ang) * shOrbitR * cfg.rScale,
        shBaseY,
        Math.sin(cfg.ang) * shOrbitR * cfg.rScale
      );
      shMesh.rotation.y = cfg.ang + (rand() - 0.5) * 0.24;
      animGroup.add(shMesh);
      shGeo.dispose();
    }
  }

  addSocket('top_stack', animGroup, [0, L.tipTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket('front_entry', animGroup, [0, L.hasDisplayStand ? L.plinthH : 0.02 * S, L.hasDisplayStand ? L.rPlinth * 0.72 : L.rBarrel * 1.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(shaftGroup, {
    name: 'col_pencil_shaft',
    type: 'capsule',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}