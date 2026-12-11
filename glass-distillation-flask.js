// Asset: glass_distillation_flask | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized tabletop glass distillation apparatus with retort stand, spirit burner, pressure gauge, and optional Liebig condenser + receiving flask.
export const meta = {
  id: 'glass_distillation_flask',
  name: 'Glass Distillation Flask',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'crafting_station', 'liquid_vessel', 'customizable_colorway'],
  sceneTags: ['alchemy', 'chemistry', 'lab', 'flask', 'distillation', 'glass', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top neck port of the distillation flask for cork stoppers, funnels, or vapor sensors',
    interior_socket: 'Center of the boiling bulb for bubbling reagent or steam VFX',
    slot_1: 'Condenser outlet or side-arm nozzle for piping, collection vials, or drip VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'emerald_alchemy',
      options: ['emerald_alchemy', 'cobalt_lab', 'amber_apothecary']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flaskHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    liquidFill: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.15,
      max: 0.85,
      step: 0.05
    },
    hasCondenserArm: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alchemist Retort Flask',
      values: { colorway: 'emerald_alchemy', accentColor: '', flaskHeight: 0.56, liquidFill: 0.55, hasCondenserArm: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Boiling Flask',
      values: { colorway: 'cobalt_lab', accentColor: '', flaskHeight: 0.42, liquidFill: 0.35, hasCondenserArm: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Apothecary Still',
      values: { colorway: 'amber_apothecary', accentColor: '', flaskHeight: 0.74, liquidFill: 0.75, hasCondenserArm: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Luminous Night Elixir',
      values: { colorway: 'emerald_alchemy', accentColor: '#00E5FF', flaskHeight: 0.60, liquidFill: 0.65, hasCondenserArm: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standalone Tall Retort',
      values: { colorway: 'amber_apothecary', accentColor: '#FF9E2C', flaskHeight: 0.68, liquidFill: 0.50, hasCondenserArm: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'alchemy_mortar_pestle',
    'glass_potion_vial',
    'brass_spirit_burner',
    'wooden_apothecary_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['emerald_alchemy', 'cobalt_lab', 'amber_apothecary'], 'emerald_alchemy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flaskHeight = clamp(options.flaskHeight, 0.42, 0.74, 0.56);
  const liquidFill = clamp(options.liquidFill, 0.15, 0.85, 0.55);
  const hasCondenserArm = options.hasCondenserArm !== undefined ? Boolean(options.hasCondenserArm) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, flaskHeight, liquidFill, hasCondenserArm, nightMode, scale: scaleVal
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
    emerald_alchemy: {
      wood: '#7A5132',
      brass: '#D4A24C',
      iron: '#3A414A',
      steel: '#B8C4D0',
      cork: '#B68A5A',
      glass: '#8FD3F4',
      liquid: '#36D68B',
      flame: '#FF9E2C'
    },
    cobalt_lab: {
      wood: '#5E6672',
      brass: '#C6CED8',
      iron: '#2F3640',
      steel: '#D0DBE6',
      cork: '#A88258',
      glass: '#A4E2FF',
      liquid: '#00C8FF',
      flame: '#4EA8FF'
    },
    amber_apothecary: {
      wood: '#6E4226',
      brass: '#E0A844',
      iron: '#42362E',
      steel: '#B9B0A4',
      cork: '#C2935E',
      glass: '#B8E0EE',
      liquid: '#FF9E2C',
      flame: '#FF5E3A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.emerald_alchemy;
  const liquidHex = resolveHex(accentColor, pal.liquid);
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = flaskHeight * S;
  const footH = 0.016 * S;
  const plinthH = 0.044 * S;
  const deckY = footH + plinthH;
  const plinthW = (hasCondenserArm ? 0.58 : 0.36) * S;
  const plinthD = 0.30 * S;
  const flaskX = (hasCondenserArm ? -0.105 : 0.018) * S;
  const flaskZ = 0.016 * S;
  const rBulb = clamp(totalH * 0.19, 0.078 * S, 0.125 * S, 0.104 * S);
  const rNeck = rBulb * 0.29;
  const tripodH = 0.118 * S;
  const tripodTopY = deckY + tripodH;
  const bulbCenterY = tripodTopY + rBulb * 0.86;
  const neckStartY = bulbCenterY + rBulb * 0.84;
  const neckTopY = Math.max(neckStartY + 0.115 * S, deckY + totalH * 0.78);
  const rodX = flaskX - rBulb * 0.92 - 0.028 * S;
  const rodZ = -0.092 * S;
  const rodH = (neckTopY - deckY) + 0.055 * S;
  const rRod = 0.010 * S;
  const rBurner = rBulb * 0.48;
  const burnerH = 0.062 * S;
  const rGauge = 0.032 * S;
  const recvX = 0.165 * S;
  const rRecv = rBulb * 0.66;
  const recvH = Math.max(0.14 * S, totalH * 0.30);
  const sidePortY = neckStartY + (neckTopY - neckStartY) * 0.58;

  const L = strictLayout({
    S, totalH, footH, plinthH, deckY, plinthW, plinthD,
    flaskX, flaskZ, rBulb, rNeck, tripodH, tripodTopY,
    bulbCenterY, neckStartY, neckTopY,
    rodX, rodZ, rodH, rRod, rBurner, burnerH, rGauge,
    recvX, rRecv, recvH, sidePortY
  });

  const matWood = makeMat('mat_lab_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matCork = makeMat('mat_lab_cork', 'wood_natural', {
    color: pal.cork,
    roughness: 0.84,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cork'
  });
  const matBrass = makeMat('mat_lab_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_lab_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matSteel = makeMat('mat_lab_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_lab_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.09,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    clearcoat: 0.92,
    clearcoatRoughness: 0.08,
    transparentLayer: 'outer'
  });
  const matLiquid = makeMat('mat_lab_liquid', 'emissive_core', {
    color: liquidHex,
    roughness: 0.14,
    metalness: 0.08,
    emissive: liquidHex,
    emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: liquidHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: liquidHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lab_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.16,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.emerald_alchemy;
    const lHex = rHex(applied.accentColor, p.liquid);
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lab_wood) matByName.mat_lab_wood.color.set(p.wood);
    if (matByName.mat_lab_cork) matByName.mat_lab_cork.color.set(p.cork);
    if (matByName.mat_lab_brass) matByName.mat_lab_brass.color.set(p.brass);
    if (matByName.mat_lab_iron) matByName.mat_lab_iron.color.set(p.iron);
    if (matByName.mat_lab_steel) matByName.mat_lab_steel.color.set(p.steel);
    if (matByName.mat_lab_glass) matByName.mat_lab_glass.color.set(p.glass);
    if (matByName.mat_lab_liquid) {
      matByName.mat_lab_liquid.color.set(lHex);
      setDayEmissive(matByName.mat_lab_liquid, lHex, 0.22);
      setNightEmissive(matByName.mat_lab_liquid, lHex, 1.15);
    }
    if (matByName.mat_lab_flame) {
      matByName.mat_lab_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lab_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_lab_flame, fHex, 1.45);
    }
  });

  // 1. Stepped Lab Plinth, Brass Trim & Corner Feet
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW, L.plinthH, L.plinthD, 0.012 * S,
    { segments: 2, smoothness: roleProfile.smoothness, taper: 0.94 }
  ));
  const plinthMesh = markNamedPart(makeMesh('lab_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.plinthW * 0.985, 0.012 * S, L.plinthD * 0.985, 0.004 * S, 1, 2.5
  ));
  const plinthBand = makeMesh('lab_plinth_trim', plinthBandGeo, matBrass);
  plinthBand.position.set(0, L.footH + 0.010 * S, 0);
  animGroup.add(plinthBand);
  plinthBandGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.025 * S, L.footH * 0.45],
    [0.020 * S, L.footH + 0.006 * S],
    [0, L.footH + 0.006 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matIron);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.042 * S), 0, sz * (L.plinthD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_lab_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DISTILLATION 500ML', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.32 });
  mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaqueDecal, [Math.min(0.18 * S, L.plinthW * 0.55), 0.026 * S], {
    face: '+z',
    offsetUV: [0, 0.003 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Retort Stand Rod, Collar & Clamp Assembly
  const rodBaseGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.030 * S, 0.012 * S],
    [0.020 * S, 0.024 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  const rodBase = markNamedPart(makeMesh('retort_rod_base', rodBaseGeo, matIron));
  rodBase.position.set(L.rodX, L.deckY - 0.006 * S, L.rodZ);
  animGroup.add(rodBase);
  rodBaseGeo.dispose();

  const rodShaft = markNamedPart(makeStrutBetween(
    'retort_rod_shaft',
    [L.rodX, L.deckY + 0.018 * S, L.rodZ],
    [L.rodX, L.deckY + L.rodH, L.rodZ],
    L.rRod,
    matSteel,
    { embed: 0.008 * S, radialSeg: 12, parent: animGroup }
  ));
  void rodShaft;

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rRod * 1.35, 0],
    [L.rRod * 1.55, 0.012 * S],
    [L.rRod * 0.85, 0.024 * S],
    [0, 0.028 * S]
  ], 12);
  const finial = makeMesh('retort_rod_finial', finialGeo, matBrass);
  finial.position.set(L.rodX, L.deckY + L.rodH - 0.004 * S, L.rodZ);
  animGroup.add(finial);
  finialGeo.dispose();

  const clampY = L.neckStartY + (L.neckTopY - L.neckStartY) * 0.34;
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.036 * S, 0.038 * S, 0.006 * S, 1, 2.4));
  const bossHead = markNamedPart(makeMesh('clamp_bosshead', bossGeo, matIron));
  bossHead.position.set(L.rodX, clampY, L.rodZ);
  animGroup.add(bossHead);
  bossGeo.dispose();

  const thumbGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.016 * S],
    [0.014 * S, 0.018 * S],
    [0.014 * S, 0.028 * S],
    [0, 0.028 * S]
  ], 12);
  const thumbScrew = makeMesh('clamp_thumbscrew', thumbGeo, matBrass);
  thumbScrew.rotation.x = -Math.PI * 0.5;
  thumbScrew.position.set(L.rodX, clampY, L.rodZ - 0.014 * S);
  animGroup.add(thumbScrew);
  thumbGeo.dispose();

  makeStrutBetween(
    'clamp_arm_strut',
    [L.rodX, clampY, L.rodZ],
    [L.flaskX, clampY, L.flaskZ],
    0.0075 * S,
    matBrass,
    { embedA: 0.006 * S, embedB: -L.rNeck * 0.92, radialSeg: 10, parent: animGroup }
  );

  const clampCollarGeo = new THREE.TorusGeometry(L.rNeck + 0.009 * S, 0.0085 * S, 10, 20);
  const clampCollar = markNamedPart(makeMesh('clamp_neck_collar', clampCollarGeo, matBrass));
  clampCollar.rotation.x = Math.PI * 0.5;
  clampCollar.position.set(L.flaskX, clampY, L.flaskZ);
  animGroup.add(clampCollar);
  clampCollarGeo.dispose();

  // 3. Spirit Burner & Tripod Heating Cradle
  const burnerGeo = makeLatheProfile([
    [0, 0],
    [L.rBurner * 1.05, 0],
    [L.rBurner * 1.12, L.burnerH * 0.22],
    [L.rBurner * 0.96, L.burnerH * 0.68],
    [L.rBurner * 0.44, L.burnerH * 0.92],
    [L.rBurner * 0.34, L.burnerH],
    [0, L.burnerH]
  ], 18);
  const burnerMesh = markNamedPart(makeMesh('spirit_burner_body', burnerGeo, matBrass));
  burnerMesh.position.set(L.flaskX, L.deckY - 0.005 * S, L.flaskZ);
  animGroup.add(burnerMesh);
  burnerGeo.dispose();

  const wickCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rBurner * 0.30, 0],
    [L.rBurner * 0.26, 0.016 * S],
    [L.rBurner * 0.20, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const wickCollar = makeMesh('burner_wick_collar', wickCollarGeo, matIron);
  wickCollar.position.set(L.flaskX, L.deckY + L.burnerH - 0.006 * S, L.flaskZ);
  animGroup.add(wickCollar);
  wickCollarGeo.dispose();

  const flameGeo = makeSmoothBlob(0.017 * S, {
    wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.8, scaleX: 0.85, scaleY: 1.55, scaleZ: 0.85, seed: 11
  });
  const flameMesh = markNamedPart(makeMesh('burner_flame_core', flameGeo, matFlame, false));
  flameMesh.position.set(L.flaskX, L.deckY + L.burnerH + 0.022 * S, L.flaskZ);
  animGroup.add(flameMesh);
  flameGeo.dispose();

  const rTripodRing = L.rBulb * 0.72;
  const tripodRingGeo = new THREE.TorusGeometry(rTripodRing, 0.008 * S, 10, 24);
  const tripodRing = markNamedPart(makeMesh('tripod_support_ring', tripodRingGeo, matIron));
  tripodRing.rotation.x = Math.PI * 0.5;
  tripodRing.position.set(L.flaskX, L.tripodTopY, L.flaskZ);
  animGroup.add(tripodRing);
  tripodRingGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const pTop = [
      L.flaskX + Math.cos(ang) * rTripodRing,
      L.tripodTopY,
      L.flaskZ + Math.sin(ang) * rTripodRing
    ];
    const pBot = [
      L.flaskX + Math.cos(ang) * (rTripodRing + 0.026 * S),
      L.deckY - 0.006 * S,
      L.flaskZ + Math.sin(ang) * (rTripodRing + 0.026 * S)
    ];
    makeStrutBetween(`tripod_leg_${i + 1}`, pBot, pTop, [0.0085 * S, 0.007 * S], matIron, {
      embed: 0.006 * S,
      radialSeg: 8,
      parent: animGroup
    });
  }

  // 4. Hero Round-Bottom Glass Boiling Flask + Inner Reagent Liquid + Bubbles
  const bulbPts = [[0, L.bulbCenterY - L.rBulb]];
  const bulbSegs = 14;
  for (let i = 1; i <= bulbSegs; i++) {
    const t = i / bulbSegs;
    const phi = -Math.PI * 0.5 + t * (Math.PI * 0.88);
    const rx = Math.max(L.rNeck, Math.cos(phi) * L.rBulb);
    const py = L.bulbCenterY + Math.sin(phi) * L.rBulb;
    bulbPts.push([rx, py]);
  }
  bulbPts.push(
    [L.rNeck * 1.04, L.neckStartY + 0.012 * S],
    [L.rNeck, L.neckStartY + 0.032 * S],
    [L.rNeck, L.neckTopY - 0.014 * S],
    [L.rNeck * 1.24, L.neckTopY - 0.004 * S],
    [L.rNeck * 1.26, L.neckTopY + 0.004 * S],
    [L.rNeck * 0.88, L.neckTopY + 0.004 * S],
    [0, L.neckTopY + 0.002 * S]
  );
  const flaskGlassGeo = makeLatheProfile(bulbPts, 28);
  const flaskGlassMesh = markNamedPart(makeMesh('flask_glass_body', flaskGlassGeo, matGlass, false));
  flaskGlassMesh.position.set(L.flaskX, 0, L.flaskZ);
  animGroup.add(flaskGlassMesh);
  flaskGlassGeo.dispose();

  // Inner boiling reagent liquid (strictly inset inside glass bulb)
  const rLiq = L.rBulb - 0.011 * S;
  const liqBotY = L.bulbCenterY - rLiq;
  const liqSpan = 2 * rLiq * (0.18 + liquidFill * 0.62);
  const liqTopY = liqBotY + liqSpan;
  const liqPts = [[0, liqBotY]];
  const liqSegs = 12;
  for (let i = 1; i <= liqSegs; i++) {
    const py = liqBotY + (i / liqSegs) * liqSpan;
    const dy = py - L.bulbCenterY;
    const rx = Math.sqrt(Math.max(0.0001, rLiq * rLiq - dy * dy));
    liqPts.push([rx, py]);
  }
  liqPts.push([0, liqTopY]);
  const liquidGeo = makeLatheProfile(liqPts, 24);
  const liquidMesh = markNamedPart(makeMesh('flask_liquid_core', liquidGeo, matLiquid, false));
  liquidMesh.position.set(L.flaskX, 0, L.flaskZ);
  animGroup.add(liquidMesh);
  liquidGeo.dispose();

  // Rising bubbles inside the boiling liquid
  const bubbleGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (let bi = 0; bi < 4; bi++) {
    const bAng = bi * 1.65 + 0.4;
    const bRad = rLiq * (0.24 + (bi % 2) * 0.22);
    const bY = liqTopY - 0.018 * S + (bi % 3) * 0.012 * S;
    const bubble = makeMesh(`flask_bubble_${bi + 1}`, bubbleGeo, matLiquid, false);
    bubble.position.set(
      L.flaskX + Math.cos(bAng) * bRad,
      Math.min(bY, L.bulbCenterY + rLiq * 0.65),
      L.flaskZ + Math.sin(bAng) * bRad
    );
    bubble.scale.setScalar(0.75 + rand() * 0.5);
    animGroup.add(bubble);
  }
  bubbleGeo.dispose();

  // 5. Cork Stopper, Brass Collar & Circular Pressure Gauge
  const corkGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rNeck * 0.78, -0.022 * S],
    [L.rNeck * 0.96, 0.012 * S],
    [L.rNeck * 1.05, 0.032 * S],
    [0, 0.032 * S]
  ], 18);
  const corkMesh = markNamedPart(makeMesh('flask_cork_stopper', corkGeo, matCork));
  corkMesh.position.set(L.flaskX, L.neckTopY, L.flaskZ);
  animGroup.add(corkMesh);
  corkGeo.dispose();

  const stopperCapGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.12, 0],
    [L.rNeck * 1.14, 0.012 * S],
    [L.rNeck * 0.78, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const stopperCap = makeMesh('stopper_brass_collar', stopperCapGeo, matBrass);
  stopperCap.position.set(L.flaskX, L.neckTopY + 0.024 * S, L.flaskZ);
  animGroup.add(stopperCap);
  stopperCapGeo.dispose();

  const gaugeCenterY = L.neckTopY + 0.088 * S;
  makeStrutBetween(
    'pressure_gauge_stem',
    [L.flaskX, L.neckTopY + 0.032 * S, L.flaskZ],
    [L.flaskX, gaugeCenterY - L.rGauge * 0.85, L.flaskZ],
    0.0065 * S,
    matBrass,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.013 * S],
    [L.rGauge * 0.92, -0.013 * S],
    [L.rGauge, -0.008 * S],
    [L.rGauge, 0.008 * S],
    [L.rGauge * 0.94, 0.013 * S],
    [0, 0.013 * S]
  ], 20);
  const gaugeBody = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBodyGeo, matBrass));
  gaugeBody.rotation.x = Math.PI * 0.5;
  gaugeBody.position.set(L.flaskX, gaugeCenterY, L.flaskZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_gauge_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.44;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.75 + (t / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = t >= 6 ? '#C93B4B' : '#2F3640';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rad * 0.68, cy + Math.sin(a) * rad * 0.68);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.88, cy + Math.sin(a) * rad * 0.88);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.45);
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
  mountSurfaceDecal('pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.65, L.rGauge * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 6. Optional Liebig Condenser Arm, Helical Coil & Receiving Flask
  let outletPos = [L.flaskX + L.rNeck * 1.3, L.sidePortY, L.flaskZ];
  if (hasCondenserArm) {
    const recvNeckTopY = L.deckY + L.recvH;
    const pStart = [L.flaskX + L.rNeck * 0.85, L.sidePortY, L.flaskZ];
    const pElbow = [L.flaskX + L.rNeck + 0.045 * S, L.sidePortY + 0.025 * S, L.flaskZ];
    const pCondA = [L.flaskX + L.rNeck + 0.078 * S, L.sidePortY - 0.005 * S, L.flaskZ];
    const pCondB = [L.recvX - 0.025 * S, recvNeckTopY + 0.042 * S, L.flaskZ];
    const pDrop = [L.recvX, recvNeckTopY - 0.012 * S, L.flaskZ];
    outletPos = [L.recvX, recvNeckTopY + 0.01 * S, L.flaskZ];

    const vaporPipeGeo = makeTaperedTube([pStart, pElbow, pCondA, pCondB, pDrop], 0.0075 * S, 24, 10, {
      capEnds: true
    });
    const vaporPipe = markNamedPart(makeMesh('condenser_vapor_tube', vaporPipeGeo, matGlass, false));
    animGroup.add(vaporPipe);
    vaporPipeGeo.dispose();

    // Outer glass Liebig cooling jacket
    makeStrutBetween('condenser_cooling_jacket', pCondA, pCondB, 0.024 * S, matGlass, {
      embed: -0.008 * S,
      radialSeg: 16,
      shadow: false,
      parent: animGroup
    });

    // Brass condenser end collars
    const dxC = pCondB[0] - pCondA[0];
    const dyC = pCondB[1] - pCondA[1];
    const lenC = Math.hypot(dxC, dyC) || 0.1;
    const ux = dxC / lenC;
    const uy = dyC / lenC;
    const nx = -uy;
    const ny = ux;

    makeStrutBetween(
      'condenser_collar_top',
      [pCondA[0] - ux * 0.006 * S, pCondA[1] - uy * 0.006 * S, L.flaskZ],
      [pCondA[0] + ux * 0.016 * S, pCondA[1] + uy * 0.016 * S, L.flaskZ],
      0.027 * S,
      matBrass,
      { embed: 0, radialSeg: 14, parent: animGroup }
    );
    makeStrutBetween(
      'condenser_collar_bot',
      [pCondB[0] - ux * 0.016 * S, pCondB[1] - uy * 0.016 * S, L.flaskZ],
      [pCondB[0] + ux * 0.006 * S, pCondB[1] + uy * 0.006 * S, L.flaskZ],
      0.027 * S,
      matBrass,
      { embed: 0, radialSeg: 14, parent: animGroup }
    );

    // Internal glowing helical distillate coil inside cooling jacket
    const coilPts = [];
    const coilSteps = 26;
    const coilTurns = 4.5;
    const rCoil = 0.013 * S;
    for (let ci = 0; ci <= coilSteps; ci++) {
      const t = ci / coilSteps;
      const dist = (0.016 * S) + t * Math.max(0.02 * S, lenC - 0.032 * S);
      const ang = t * Math.PI * 2 * coilTurns;
      const bx = pCondA[0] + ux * dist + nx * Math.cos(ang) * rCoil;
      const by = pCondA[1] + uy * dist + ny * Math.cos(ang) * rCoil;
      const bz = L.flaskZ + Math.sin(ang) * rCoil;
      coilPts.push([bx, by, bz]);
    }
    const coilGeo = makeTaperedTube(coilPts, 0.0038 * S, 36, 6, { capEnds: true });
    const coilMesh = markNamedPart(makeMesh('condenser_vapor_coil', coilGeo, matLiquid, false));
    animGroup.add(coilMesh);
    coilGeo.dispose();

    // Vertical brass support post under condenser midpoint (zero floating!)
    const midX = (pCondA[0] + pCondB[0]) * 0.5;
    const midY = (pCondA[1] + pCondB[1]) * 0.5;
    makeStrutBetween(
      'condenser_support_post',
      [midX, L.deckY - 0.006 * S, L.flaskZ],
      [midX, midY - 0.016 * S, L.flaskZ],
      [0.010 * S, 0.0075 * S],
      matBrass,
      { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
    );
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.020 * S, 0.034 * S, 0.005 * S, 1, 2.4));
    const cradleMesh = makeMesh('condenser_support_cradle', cradleGeo, matIron);
    cradleMesh.position.set(midX, midY - 0.022 * S, L.flaskZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    // Receiving Erlenmeyer flask + brass coaster + collected distillate
    const coasterGeo = makeLatheProfile([
      [0, 0],
      [L.rRecv * 1.12, 0],
      [L.rRecv * 1.10, 0.010 * S],
      [L.rRecv * 0.96, 0.012 * S],
      [0, 0.012 * S]
    ], 18);
    const coaster = makeMesh('receiving_flask_coaster', coasterGeo, matBrass);
    coaster.position.set(L.recvX, L.deckY - 0.004 * S, L.flaskZ);
    animGroup.add(coaster);
    coasterGeo.dispose();

    const recvGlassGeo = makeLatheProfile([
      [0, 0],
      [L.rRecv * 0.92, 0],
      [L.rRecv, 0.016 * S],
      [L.rRecv * 0.34, L.recvH * 0.70],
      [L.rRecv * 0.32, L.recvH * 0.94],
      [L.rRecv * 0.42, L.recvH],
      [0, L.recvH]
    ], 22);
    const recvGlass = markNamedPart(makeMesh('receiving_flask_glass', recvGlassGeo, matGlass, false));
    recvGlass.position.set(L.recvX, L.deckY + 0.008 * S, L.flaskZ);
    animGroup.add(recvGlass);
    recvGlassGeo.dispose();

    const rRecvLiq = L.rRecv - 0.010 * S;
    const recvLiqH = L.recvH * (0.18 + liquidFill * 0.34);
    const recvLiqTopR = rRecvLiq * (1.0 - (recvLiqH / (L.recvH * 0.72)) * 0.62);
    const recvLiqGeo = makeLatheProfile([
      [0, 0.008 * S],
      [rRecvLiq * 0.88, 0.008 * S],
      [rRecvLiq * 0.94, 0.018 * S],
      [Math.max(0.014 * S, recvLiqTopR), recvLiqH],
      [0, recvLiqH]
    ], 18);
    const recvLiq = markNamedPart(makeMesh('receiving_flask_liquid', recvLiqGeo, matLiquid, false));
    recvLiq.position.set(L.recvX, L.deckY + 0.008 * S, L.flaskZ);
    animGroup.add(recvLiq);
    recvLiqGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [L.flaskX, L.neckTopY + 0.032 * S, L.flaskZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.flaskX, L.bulbCenterY, L.flaskZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, outletPos, [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_trail', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_distillation_flask',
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