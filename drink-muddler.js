// Asset: drink_muddler | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi cocktail drink muddler with lathe-turned handle, toothed crushing head,
// machined ferrule collar, circular top crest decal, and optional slate bar coaster with citrus/mint garnish.

export const meta = {
  id: 'drink_muddler',
  name: 'Artisan Drink Muddler',
  pack: 'food_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.18,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'barware_tool', 'customizable_colorway'],
  sceneTags: ['muddler', 'cocktail', 'barware', 'drink', 'food', 'culinary', 'kitchen', 'pickup', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass anchor for pickup collection and display stands',
    grip: 'Mid-handle ergonomic grip point for bartender character hand attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'brushed_steel', 'bamboo_emerald']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    muddlerHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.40,
      min: 0.32,
      max: 0.48,
      step: 0.04
    },
    hasBarCoaster: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Walnut & Brass Lounge Set',
      values: { colorway: 'walnut_brass', accentColor: '', muddlerHeight: 0.40, hasBarCoaster: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bamboo Muddler',
      values: { colorway: 'bamboo_emerald', accentColor: '', muddlerHeight: 0.32, hasBarCoaster: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Mixologist Steel Set',
      values: { colorway: 'brushed_steel', accentColor: '', muddlerHeight: 0.48, hasBarCoaster: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Neon Lounge Night Bar',
      values: { colorway: 'brushed_steel', accentColor: '#00E5FF', muddlerHeight: 0.44, hasBarCoaster: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Walnut Muddler',
      values: { colorway: 'walnut_brass', accentColor: '#FF9E2C', muddlerHeight: 0.36, hasBarCoaster: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cocktail_shaker_tin',
    'double_jigger_measure',
    'citrus_zester_tool',
    'mojito_highball_glass'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    makeGroup, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'brushed_steel', 'bamboo_emerald'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const muddlerHeight = clamp(options.muddlerHeight, 0.32, 0.48, 0.40);
  const hasBarCoaster = options.hasBarCoaster !== undefined ? Boolean(options.hasBarCoaster) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, muddlerHeight, hasBarCoaster, nightMode, scale: S });

  inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const PALETTES = {
    walnut_brass: {
      handle: '#7A4A28',
      head: '#3A3F47',
      metal: '#D4A24C',
      leather: '#5A341C',
      coaster: '#4A515C',
      glow: '#FF9E2C'
    },
    brushed_steel: {
      handle: '#B4C0CC',
      head: '#2C313A',
      metal: '#D8E2EC',
      leather: '#3E4652',
      coaster: '#343A44',
      glow: '#00E5FF'
    },
    bamboo_emerald: {
      handle: '#C99E5C',
      head: '#335243',
      metal: '#C89B45',
      leather: '#6B4426',
      coaster: '#6E5034',
      glow: '#56E39F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const coasterH = 0.022 * S;
  const coasterDeckY = 0.014 * S;
  const baseY = hasBarCoaster ? coasterDeckY - 0.001 * S : 0;
  const H = muddlerHeight * S;
  const headH = 0.072 * S;
  const ferruleH = 0.040 * S;
  const rHead = 0.056 * S;
  const rFerrule = 0.044 * S;
  const rNeck = 0.031 * S;
  const rBelly = 0.047 * S;
  const rPommel = 0.041 * S;
  const rCoaster = 0.150 * S;
  const muddlerX = hasBarCoaster ? -0.036 * S : 0;
  const muddlerZ = hasBarCoaster ? -0.012 * S : 0;

  const L = strictLayout({
    S, H, baseY, coasterH, coasterDeckY, headH, ferruleH,
    rHead, rFerrule, rNeck, rBelly, rPommel, rCoaster,
    muddlerX, muddlerZ
  });

  const isSteelHandle = colorway === 'brushed_steel';
  const matHandle = makeMat(
    'mat_muddler_handle',
    isSteelHandle ? 'metal_hardware' : 'wood_natural',
    {
      color: pal.handle,
      roughness: isSteelHandle ? 0.30 : 0.72,
      metalness: isSteelHandle ? 0.56 : 0.03,
      hdrMetalness: isSteelHandle ? 0.88 : 0.03
    }
  );
  const matHead = makeMat('mat_muddler_head', 'secondary_trim', {
    color: pal.head,
    roughness: 0.58,
    metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_muddler_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_muddler_leather', 'cloth_accent', {
    color: pal.leather,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'leather'
  });
  const matCoaster = makeMat('mat_bar_coaster', 'stone_mineral', {
    color: pal.coaster,
    roughness: 0.86,
    metalness: 0.02
  });
  const matLimeRind = makeMat('mat_lime_rind', 'organic_skin', {
    color: '#4AA83B',
    roughness: 0.44,
    metalness: 0.02
  });
  const matLimePulp = makeMat('mat_lime_pulp', 'organic_skin', {
    color: '#B8E96B',
    roughness: 0.16,
    metalness: 0.04
  });
  const matMint = makeMat('mat_mint_leaf', 'organic_skin', {
    color: '#2F8F4E',
    roughness: 0.42,
    metalness: 0.02
  });
  const matIce = makeMat('mat_ice_cube', 'glass_clear', {
    color: '#DFF6FF',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.56,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matGlow = makeMat('mat_muddler_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.18,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    const steel = applied.colorway === 'brushed_steel';
    if (matByName.mat_muddler_handle) {
      matByName.mat_muddler_handle.color.set(p.handle);
      setBasePbr(matByName.mat_muddler_handle, {
        roughness: steel ? 0.30 : 0.72,
        metalness: steel ? 0.56 : 0.03,
        hdrMetalness: steel ? 0.88 : 0.03
      });
    }
    if (matByName.mat_muddler_head) matByName.mat_muddler_head.color.set(p.head);
    if (matByName.mat_muddler_metal) matByName.mat_muddler_metal.color.set(p.metal);
    if (matByName.mat_muddler_leather) matByName.mat_muddler_leather.color.set(p.leather);
    if (matByName.mat_bar_coaster) matByName.mat_bar_coaster.color.set(p.coaster);
    if (matByName.mat_muddler_glow) {
      matByName.mat_muddler_glow.color.set(gHex);
      setDayEmissive(matByName.mat_muddler_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_muddler_glow, gHex, 1.35);
    }
  });

  const muddlerGroup = makeGroup('muddler_assembly');
  muddlerGroup.position.set(L.muddlerX, L.baseY, L.muddlerZ);
  animGroup.add(muddlerGroup);

  const headGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rHead * 0.84, 0],
    [L.rHead, 0.012 * S],
    [L.rHead * 1.02, L.headH * 0.56],
    [L.rHead * 0.92, L.headH * 0.82],
    [L.rFerrule * 0.94, L.headH],
    [0, L.headH]
  ], 20));
  muddlerGroup.add(markNamedPart(makeMesh('muddler_head', headGeo, matHead)));
  headGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.014 * S, 0.022 * S, 0.016 * S, 0.003 * S, 1, 2.8, 0.65
  )));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2;
    const tooth = makeMesh(`muddler_tooth_${i + 1}`, toothGeo, matHead);
    tooth.position.set(
      Math.cos(ang) * (L.rHead * 0.90),
      0.013 * S,
      Math.sin(ang) * (L.rHead * 0.90)
    );
    tooth.rotation.y = -ang;
    muddlerGroup.add(tooth);
  }
  toothGeo.dispose();

  const ferruleY0 = L.headH - 0.008 * S;
  const ferruleY1 = ferruleY0 + L.ferruleH;
  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, ferruleY0],
    [L.rFerrule * 1.04, ferruleY0],
    [L.rFerrule * 1.08, ferruleY0 + 0.006 * S],
    [L.rFerrule * 1.02, ferruleY0 + L.ferruleH * 0.45],
    [L.rFerrule * 0.96, ferruleY1 - 0.005 * S],
    [L.rFerrule * 0.88, ferruleY1],
    [0, ferruleY1]
  ], 20));
  muddlerGroup.add(markNamedPart(makeMesh('muddler_ferrule', ferruleGeo, matMetal)));
  ferruleGeo.dispose();

  const glowBandGeo = makeLatheProfile([
    [L.rFerrule * 0.92, ferruleY0 + L.ferruleH * 0.56],
    [L.rFerrule * 1.07, ferruleY0 + L.ferruleH * 0.60],
    [L.rFerrule * 1.07, ferruleY0 + L.ferruleH * 0.78],
    [L.rFerrule * 0.92, ferruleY0 + L.ferruleH * 0.82]
  ], 20);
  muddlerGroup.add(markNamedPart(makeMesh('muddler_glow_band', glowBandGeo, matGlow, false)));
  glowBandGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0062 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rivet = makeMesh(`muddler_ferrule_rivet_${i + 1}`, rivetGeo, matMetal);
    rivet.position.set(
      Math.cos(a) * (L.rFerrule * 1.02),
      ferruleY0 + L.ferruleH * 0.30,
      Math.sin(a) * (L.rFerrule * 1.02)
    );
    muddlerGroup.add(rivet);
  }
  rivetGeo.dispose();

  const handleY0 = ferruleY1 - 0.010 * S;
  const handleSpan = L.H - handleY0 - 0.016 * S;
  const handleGeo = makeLatheProfile([
    [0, handleY0],
    [L.rFerrule * 0.84, handleY0],
    [L.rNeck, handleY0 + handleSpan * 0.22],
    [L.rNeck * 1.04, handleY0 + handleSpan * 0.36],
    [L.rBelly * 0.92, handleY0 + handleSpan * 0.60],
    [L.rBelly, handleY0 + handleSpan * 0.78],
    [L.rBelly * 0.94, handleY0 + handleSpan * 0.92],
    [L.rPommel, L.H - 0.016 * S],
    [0, L.H - 0.016 * S]
  ], 22);
  muddlerGroup.add(markNamedPart(makeMesh('muddler_handle', handleGeo, matHandle)));
  handleGeo.dispose();

  const gripFracs = [0.22, 0.29, 0.36];
  for (let i = 0; i < gripFracs.length; i++) {
    const gy = handleY0 + handleSpan * gripFracs[i];
    const rRing = L.rNeck * (1.0 + i * 0.025);
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0048 * S, 8, 20);
    const ring = makeMesh(`muddler_grip_ring_${i + 1}`, ringGeo, matHead);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, gy, 0);
    muddlerGroup.add(ring);
    ringGeo.dispose();
  }

  const pommelCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.H - 0.022 * S],
    [L.rPommel * 1.05, L.H - 0.020 * S],
    [L.rPommel * 1.05, L.H - 0.008 * S],
    [L.rPommel * 0.96, L.H - 0.006 * S],
    [0, L.H - 0.006 * S]
  ], 20));
  muddlerGroup.add(makeMesh('muddler_pommel_collar', pommelCollarGeo, matMetal));
  pommelCollarGeo.dispose();

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.H - 0.010 * S],
    [L.rPommel * 0.92, L.H - 0.010 * S],
    [L.rPommel * 0.84, L.H],
    [0, L.H]
  ], 20));
  const pommelCap = markNamedPart(makeMesh('muddler_pommel_cap', pommelCapGeo, matMetal));
  muddlerGroup.add(pommelCap);
  pommelCapGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_muddler_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = Math.min(w, h) * 0.46;
    ctx2d.fillStyle = '#2B2219';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F7D98C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F7D98C';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BAR', cx, cy - 16, rad * 1.3);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CRAFT', cx, cy + 28, rad * 1.3);
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.32 });

  const decalDiam = L.rPommel * 1.50;
  mountSurfaceDecal('muddler_crest_decal', pommelCap, matCrestDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: muddlerGroup
  });

  const lugY = handleY0 + handleSpan * 0.80;
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const lug = makeMesh('muddler_lanyard_lug', lugGeo, matMetal);
  lug.position.set(0, lugY, -(L.rBelly - 0.003 * S));
  muddlerGroup.add(lug);
  lugGeo.dispose();

  const lugRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0038 * S, 8, 16);
  const lugRing = makeMesh('muddler_lanyard_ring', lugRingGeo, matMetal);
  lugRing.rotation.y = Math.PI * 0.5;
  lugRing.position.set(0, lugY - 0.004 * S, -(L.rBelly + 0.014 * S));
  muddlerGroup.add(lugRing);
  lugRingGeo.dispose();

  const loopPts = [
    [0.003 * S, lugY - 0.008 * S, -(L.rBelly + 0.018 * S)],
    [0.010 * S, lugY - 0.042 * S, -(L.rBelly + 0.036 * S)],
    [0.000 * S, lugY - 0.072 * S, -(L.rBelly + 0.032 * S)],
    [-0.010 * S, lugY - 0.042 * S, -(L.rBelly + 0.036 * S)],
    [-0.003 * S, lugY - 0.008 * S, -(L.rBelly + 0.018 * S)]
  ];
  const loopGeo = makeTaperedTube(loopPts, 0.0052 * S, 14, 6, { profile: 'strap', aspect: 0.55 });
  muddlerGroup.add(markNamedPart(makeMesh('muddler_leather_loop', loopGeo, matLeather)));
  loopGeo.dispose();

  let coasterGroup = null;
  if (hasBarCoaster) {
    coasterGroup = makeGroup('bar_coaster_assembly');
    animGroup.add(coasterGroup);

    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rCoaster * 0.94, 0],
      [L.rCoaster, 0.005 * S],
      [L.rCoaster, L.coasterH - 0.004 * S],
      [L.rCoaster * 0.95, L.coasterH],
      [L.rCoaster * 0.87, L.coasterH],
      [L.rCoaster * 0.85, L.coasterDeckY],
      [0, L.coasterDeckY]
    ], 24);
    coasterGroup.add(markNamedPart(makeMesh('bar_coaster_base', coasterGeo, matCoaster)));
    coasterGeo.dispose();

    const coasterRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rCoaster * 0.99, 0.004 * S],
      [L.rCoaster * 1.03, 0.006 * S],
      [L.rCoaster * 1.03, L.coasterH - 0.005 * S],
      [L.rCoaster * 0.99, L.coasterH - 0.003 * S]
    ], 24));
    coasterGroup.add(makeMesh('bar_coaster_rim', coasterRimGeo, matMetal));
    coasterRimGeo.dispose();

    const pipGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const pip = makeMesh('bar_coaster_glow_pip', pipGeo, matGlow, false);
    pip.position.set(0, L.coasterH * 0.52, L.rCoaster * 1.025);
    coasterGroup.add(pip);
    pipGeo.dispose();

    const limeX = 0.062 * S;
    const limeZ = 0.028 * S;
    const rLime = 0.036 * S;
    const rindPts = [];
    for (let k = 0; k <= 8; k++) {
      const a = Math.PI + (k / 8) * Math.PI;
      rindPts.push([Math.cos(a) * rLime, Math.sin(a) * rLime + rLime]);
    }
    const limeRindGeo = makeBeveledExtrude(rindPts, 0.024 * S, 0.004 * S, {
      axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 2
    });
    const limeRind = markNamedPart(makeMesh('garnish_lime_rind', limeRindGeo, matLimeRind));
    limeRind.position.set(limeX, L.coasterDeckY - 0.001 * S, limeZ);
    limeRind.rotation.y = -0.58;
    coasterGroup.add(limeRind);
    limeRindGeo.dispose();

    const pulpPts = [];
    for (let k = 0; k <= 8; k++) {
      const a = Math.PI + (k / 8) * Math.PI;
      pulpPts.push([Math.cos(a) * (rLime * 0.80), Math.sin(a) * (rLime * 0.80) + rLime * 0.98]);
    }
    const limePulpGeo = makeBeveledExtrude(pulpPts, 0.026 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    });
    const limePulp = makeMesh('garnish_lime_pulp', limePulpGeo, matLimePulp);
    limePulp.position.set(limeX, L.coasterDeckY + 0.001 * S, limeZ);
    limePulp.rotation.y = -0.58;
    coasterGroup.add(limePulp);
    limePulpGeo.dispose();

    const iceSize = 0.038 * S;
    const iceGeo = makeRoundedBox(iceSize, iceSize * 0.94, iceSize, 0.008 * S, 2, 2.3);
    const iceCube = markNamedPart(makeMesh('garnish_ice_cube', iceGeo, matIce, false));
    iceCube.position.set(0.046 * S, L.coasterDeckY + iceSize * 0.45, -0.056 * S);
    iceCube.rotation.y = 0.42;
    coasterGroup.add(iceCube);
    iceGeo.dispose();

    const mintStemPts = [
      [-0.022 * S, L.coasterDeckY + 0.003 * S, 0.072 * S],
      [0.002 * S, L.coasterDeckY + 0.008 * S, 0.078 * S],
      [0.024 * S, L.coasterDeckY + 0.005 * S, 0.068 * S]
    ];
    const mintStemGeo = makeTaperedTube(mintStemPts, [0.0035 * S, 0.0028 * S, 0.0022 * S], 8, 6);
    coasterGroup.add(makeMesh('garnish_mint_stem', mintStemGeo, matMint));
    mintStemGeo.dispose();

    const leafGeo = makeSmoothBlob(0.015 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.0, scaleX: 1.45, scaleY: 0.24, scaleZ: 0.85, seed: 19
    });
    for (const [li, lx, ly, lz, ry, rz] of [
      [1, -0.010, 0.007, 0.082, 0.45, 0.14],
      [2, 0.010, 0.010, 0.084, -0.35, -0.10],
      [3, 0.020, 0.007, 0.066, 0.85, -0.15]
    ]) {
      const leaf = makeMesh(`garnish_mint_leaf_${li}`, leafGeo, matMint);
      leaf.position.set(lx * S, L.coasterDeckY + ly * S, lz * S);
      leaf.rotation.set(0.08, ry, rz);
      coasterGroup.add(leaf);
    }
    leafGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [L.muddlerX, L.baseY + L.H * 0.50, L.muddlerZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('grip', animGroup, [L.muddlerX, L.baseY + L.H * 0.56, L.muddlerZ], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(muddlerGroup, {
    name: 'col_muddler_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
  });
  if (coasterGroup) {
    addAutoCollider(coasterGroup, {
      name: 'col_bar_coaster',
      type: 'box',
      parentNode: animGroup,
      layer: 'pickup'
    });
  }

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