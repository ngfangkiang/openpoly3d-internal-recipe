// Asset: moka_espresso_pot | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Octagonal Italian stovetop moka espresso pot with hollow brewing chamber,
// zeroed hinged lid, brass pressure safety valve, ergonomic handle, and optional retro warmer base.

export const meta = {
  id: 'moka_espresso_pot',
  name: 'Moka Espresso Pot',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'customizable_colorway'],
  sceneTags: ['coffee', 'espresso', 'moka', 'kitchen', 'retro', 'cafe', 'prop'],
  region: ['italy', 'europe'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow upper brewing chamber for brewed coffee or steam VFX',
    top_stack: 'Top center of lid finial knob for small props or rising aroma VFX',
    spout_fx: 'Front pouring spout tip for espresso stream or steam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_silver',
      options: ['classic_silver', 'venetian_red', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cupCapacity: {
      type: 'number',
      group: 'proportion',
      default: 6,
      min: 3,
      max: 9,
      step: 3
    },
    hasWarmerBase: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic 6-Cup Silver Moka',
      values: { colorway: 'classic_silver', accentColor: '', cupCapacity: 6, hasWarmerBase: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Cup Venetian Red',
      values: { colorway: 'venetian_red', accentColor: '', cupCapacity: 3, hasWarmerBase: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand 9-Cup Obsidian Brass',
      values: { colorway: 'obsidian_brass', accentColor: '', cupCapacity: 9, hasWarmerBase: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Brew Glowing Warmer',
      values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', cupCapacity: 6, hasWarmerBase: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall 9-Cup Stovetop Only',
      values: { colorway: 'venetian_red', accentColor: '#FF9E2C', cupCapacity: 9, hasWarmerBase: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_espresso_cup',
    'retro_coffee_grinder',
    'stainless_milk_frother',
    'wooden_coffee_tamper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_silver', 'venetian_red', 'obsidian_brass'], 'classic_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cupCapacity = clampInt(options.cupCapacity, 3, 9, 6);
  const hasWarmerBase = options.hasWarmerBase !== undefined ? Boolean(options.hasWarmerBase) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cupCapacity, hasWarmerBase, openAmount, nightMode, scale: scaleVal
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
    classic_silver: { body: '#C4CDD6', trim: '#D4A24C', bakelite: '#23262B', iron: '#3A4048', gasket: '#EAE2D3', glow: '#FF9E2C', roughBody: 0.26, metalBody: 0.56 },
    venetian_red:   { body: '#C63943', trim: '#D9A84E', bakelite: '#202226', iron: '#363B42', gasket: '#EDE5D8', glow: '#FF8A3D', roughBody: 0.34, metalBody: 0.24 },
    obsidian_brass: { body: '#2E333B', trim: '#E0AE4F', bakelite: '#1A1C20', iron: '#252930', gasket: '#B5895A', glow: '#FF9E2C', roughBody: 0.36, metalBody: 0.44 }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const capRatio = (cupCapacity - 3) / 6;
  const capScaleH = 0.86 + capRatio * 0.28;
  const capScaleR = 0.92 + capRatio * 0.16;

  const warmerFootH = hasWarmerBase ? 0.014 * S : 0;
  const warmerDeckH = hasWarmerBase ? 0.044 * S : 0;
  const warmerTrivetLift = hasWarmerBase ? 0.010 * S : 0;
  const potBaseY = warmerFootH + warmerDeckH + warmerTrivetLift;

  const rBoilerBot = 0.104 * S * capScaleR;
  const rBoilerTop = 0.074 * S * capScaleR;
  const boilerH = 0.148 * S * capScaleH;

  const waistH = 0.030 * S;
  const rWaist = rBoilerTop * 0.96;

  const rUpperBot = 0.076 * S * capScaleR;
  const rUpperTop = 0.108 * S * capScaleR;
  const upperH = 0.172 * S * capScaleH;
  const rimH = 0.016 * S;
  const wallThick = 0.011 * S;

  const upperBaseY = potBaseY + boilerH + waistH;
  const lidHingeY = upperBaseY + upperH + rimH;
  const lidHingeZ = -(rUpperTop * 0.92 + 0.006 * S);
  const lidCenterZ = -lidHingeZ;
  const lidDomeH = 0.056 * S;
  const knobH = 0.052 * S;
  const spoutLen = 0.062 * S * capScaleR;
  const rWarmer = rBoilerBot * 1.32;

  const L = strictLayout({
    S, capScaleH, capScaleR,
    warmerFootH, warmerDeckH, warmerTrivetLift, potBaseY, rWarmer,
    rBoilerBot, rBoilerTop, boilerH,
    waistH, rWaist,
    rUpperBot, rUpperTop, upperH, rimH, wallThick,
    upperBaseY, lidHingeY, lidHingeZ, lidCenterZ,
    lidDomeH, knobH, spoutLen
  });

  const matBody = makeMat('mat_moka_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.roughBody,
    metalness: pal.metalBody,
    hdrMetalness: colorway === 'classic_silver' ? 0.90 : 0.55,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_moka_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBakelite = makeMat('mat_moka_bakelite', 'secondary_trim', {
    color: pal.bakelite,
    roughness: 0.52,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber'
  });
  const matIron = makeMat('mat_moka_iron', 'stone_mineral', {
    color: pal.iron,
    roughness: 0.84,
    metalness: 0.12,
    microTexture: true,
    microKind: 'metal'
  });
  const matGasket = makeMat('mat_moka_gasket', 'cloth_accent', {
    color: pal.gasket,
    roughness: 0.86,
    metalness: 0.02
  });
  const matEspresso = makeMat('mat_moka_espresso', 'glass_clear', {
    color: '#341B0F',
    roughness: 0.10,
    metalness: 0.08
  });
  const matGlow = makeMat('mat_moka_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_silver;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_moka_body) {
      matByName.mat_moka_body.color.set(p.body);
      setBasePbr(matByName.mat_moka_body, {
        roughness: p.roughBody,
        metalness: p.metalBody,
        hdrMetalness: applied.colorway === 'classic_silver' ? 0.90 : 0.55
      });
    }
    if (matByName.mat_moka_brass) matByName.mat_moka_brass.color.set(p.trim);
    if (matByName.mat_moka_bakelite) matByName.mat_moka_bakelite.color.set(p.bakelite);
    if (matByName.mat_moka_iron) matByName.mat_moka_iron.color.set(p.iron);
    if (matByName.mat_moka_gasket) matByName.mat_moka_gasket.color.set(p.gasket);
    if (matByName.mat_moka_glow) {
      matByName.mat_moka_glow.color.set(gHex);
      setDayEmissive(matByName.mat_moka_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_moka_glow, gHex, 1.45);
    }
  });

  // --- Optional Retro Induction / Electric Warmer Base ---
  if (hasWarmerBase) {
    const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rWarmer * 0.92, 0],
      [L.rWarmer, 0.008 * S],
      [L.rWarmer * 0.98, L.warmerDeckH - 0.008 * S],
      [L.rWarmer * 0.90, L.warmerDeckH],
      [L.rBoilerBot * 0.86, L.warmerDeckH],
      [L.rBoilerBot * 0.82, L.warmerDeckH - 0.007 * S],
      [0, L.warmerDeckH - 0.007 * S]
    ], 24, null, 28));
    const deckMesh = markNamedPart(makeMesh('moka_warmer_plinth', deckGeo, matIron));
    deckMesh.position.set(0, L.warmerFootH, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0],
      [0.017 * S, 0],
      [0.020 * S, L.warmerFootH + 0.005 * S],
      [0, L.warmerFootH + 0.005 * S]
    ], 10);
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const foot = makeMesh(`moka_warmer_foot_${i + 1}`, footGeo, matBakelite);
      foot.position.set(Math.cos(ang) * L.rWarmer * 0.76, 0, Math.sin(ang) * L.rWarmer * 0.76);
      animGroup.add(foot);
    }
    footGeo.dispose();

    const heatRingGeo = new THREE.TorusGeometry(L.rBoilerBot * 0.66, 0.0065 * S, 8, 24);
    heatRingGeo.rotateX(Math.PI / 2);
    const heatRing = markNamedPart(makeMesh('moka_warmer_heat_ring', heatRingGeo, matGlow, false));
    heatRing.position.set(0, L.warmerFootH + L.warmerDeckH - 0.003 * S, 0);
    animGroup.add(heatRing);
    heatRingGeo.dispose();

    const trivetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.warmerTrivetLift + 0.012 * S, L.rBoilerBot * 0.56, 0.004 * S, 1, 2.8));
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const fin = makeMesh(`moka_warmer_trivet_${i + 1}`, trivetGeo, matIron);
      fin.position.set(
        Math.cos(ang) * (L.rBoilerBot * 0.78),
        L.warmerFootH + L.warmerDeckH + L.warmerTrivetLift * 0.5 - 0.004 * S,
        Math.sin(ang) * (L.rBoilerBot * 0.78)
      );
      fin.rotation.y = -ang + Math.PI / 2;
      animGroup.add(fin);
    }
    trivetGeo.dispose();

    const dialHousingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.017 * S, 0.014 * S],
      [0.014 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 12));
    const dialMesh = markNamedPart(makeMesh('moka_warmer_dial', dialHousingGeo, matBrass));
    const dialAng = Math.PI * 0.24;
    dialMesh.position.set(Math.sin(dialAng) * (L.rWarmer - 0.006 * S), L.warmerFootH + L.warmerDeckH * 0.48, Math.cos(dialAng) * (L.rWarmer - 0.006 * S));
    dialMesh.rotation.set(Math.PI / 2, 0, -dialAng);
    animGroup.add(dialMesh);
    dialHousingGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    const ledAng = Math.PI * 0.12;
    const ledMesh = makeMesh('moka_warmer_led', ledGeo, matGlow, false);
    ledMesh.position.set(Math.sin(ledAng) * (L.rWarmer - 0.002 * S), L.warmerFootH + L.warmerDeckH * 0.52, Math.cos(ledAng) * (L.rWarmer - 0.002 * S));
    animGroup.add(ledMesh);
    ledGeo.dispose();
  }

  // --- Primary Octagonal Lower Boiler ---
  const boilerRaw = makeLatheProfile([
    [0, 0],
    [L.rBoilerBot * 0.94, 0],
    [L.rBoilerBot, 0.010 * S],
    [L.rBoilerBot * 0.985, 0.022 * S],
    [L.rBoilerTop * 1.03, L.boilerH - 0.012 * S],
    [L.rBoilerTop * 0.98, L.boilerH],
    [0, L.boilerH]
  ], 8, null, 25);
  const boilerGeo = bakeConvexEdgeHighlight(makeFaceted(boilerRaw), 0.14, 0.25);
  const boilerMesh = markNamedPart(makeMesh('moka_boiler_body', boilerGeo, matBody));
  boilerMesh.position.set(0, L.potBaseY, 0);
  boilerMesh.rotation.y = Math.PI / 8;
  animGroup.add(boilerMesh);
  boilerGeo.dispose();

  // --- Center Waist Collar & Gasket Ring ---
  const waistGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rWaist * 1.02, -0.008 * S],
    [L.rWaist * 1.05, 0.004 * S],
    [L.rWaist * 1.01, L.waistH * 0.5],
    [L.rWaist * 1.06, L.waistH - 0.004 * S],
    [L.rWaist * 1.02, L.waistH + 0.008 * S],
    [0, L.waistH + 0.008 * S]
  ], 24, null, 28));
  const waistMesh = markNamedPart(makeMesh('moka_waist_collar', waistGeo, matBrass));
  waistMesh.position.set(0, L.potBaseY + L.boilerH, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rWaist * 1.025, 0.0055 * S, 8, 24);
  gasketGeo.rotateX(Math.PI / 2);
  const gasketMesh = makeMesh('moka_gasket_ring', gasketGeo, matGasket);
  gasketMesh.position.set(0, L.potBaseY + L.boilerH + L.waistH * 0.5, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // --- Hollow Octagonal Upper Brewing Chamber ---
  const upperRaw = makeLatheProfile([
    [0, 0],
    [L.rUpperBot, 0],
    [L.rUpperTop * 0.99, L.upperH],
    [L.rUpperTop * 1.045, L.upperH + L.rimH * 0.55],
    [L.rUpperTop * 1.03, L.upperH + L.rimH],
    [L.rUpperTop - L.wallThick, L.upperH + L.rimH],
    [L.rUpperTop - L.wallThick * 1.05, L.upperH - 0.004 * S],
    [L.rUpperBot - L.wallThick, 0.022 * S],
    [0, 0.022 * S]
  ], 8, null, 25);
  const upperGeo = bakeConvexEdgeHighlight(makeFaceted(upperRaw), 0.14, 0.25);
  const upperMesh = markNamedPart(makeMesh('moka_upper_chamber', upperGeo, matBody));
  upperMesh.position.set(0, L.upperBaseY, 0);
  upperMesh.rotation.y = Math.PI / 8;
  animGroup.add(upperMesh);
  upperGeo.dispose();

  // --- Interior Coffee Chimney Column & Brewed Espresso Pool ---
  const chimneyH = L.upperH * 0.80;
  const chimneyRaw = makeLatheProfile([
    [0, 0],
    [0.022 * S * L.capScaleR, 0],
    [0.015 * S * L.capScaleR, chimneyH - 0.014 * S],
    [0.012 * S * L.capScaleR, chimneyH],
    [0, chimneyH]
  ], 8, null, 25);
  const chimneyGeo = bakeConvexEdgeHighlight(makeFaceted(chimneyRaw), 0.12, 0.25);
  const chimneyMesh = markNamedPart(makeMesh('moka_chimney_column', chimneyGeo, matBody));
  chimneyMesh.position.set(0, L.upperBaseY + 0.018 * S, 0);
  chimneyMesh.rotation.y = Math.PI / 8;
  animGroup.add(chimneyMesh);
  chimneyGeo.dispose();

  const chimneyCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.018 * S * L.capScaleR, 0],
    [0.019 * S * L.capScaleR, 0.008 * S],
    [0.011 * S * L.capScaleR, 0.018 * S],
    [0, 0.020 * S]
  ], 12));
  const chimneyCap = makeMesh('moka_chimney_cap', chimneyCapGeo, matBrass);
  chimneyCap.position.set(0, L.upperBaseY + 0.018 * S + chimneyH - 0.004 * S, 0);
  animGroup.add(chimneyCap);
  chimneyCapGeo.dispose();

  const rPool = (L.rUpperBot + (L.rUpperTop - L.rUpperBot) * 0.42 - L.wallThick * 1.15) * 0.94;
  const poolGeo = makeLatheProfile([
    [0, 0],
    [rPool, 0],
    [rPool * 0.98, 0.008 * S],
    [0, 0.008 * S]
  ], 16);
  const poolMesh = markNamedPart(makeMesh('moka_espresso_pool', poolGeo, matEspresso, false));
  poolMesh.position.set(0, L.upperBaseY + L.upperH * 0.40, 0);
  animGroup.add(poolMesh);
  poolGeo.dispose();

  // --- Front Pouring Spout (+Z) ---
  const spoutPts = [
    [-0.026 * S, 0],
    [0.026 * S, 0],
    [0.015 * S, 0.064 * S],
    [0.007 * S, 0.072 * S],
    [-0.007 * S, 0.072 * S],
    [-0.015 * S, 0.064 * S]
  ];
  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(spoutPts, L.spoutLen + 0.022 * S, 0.0045 * S, {
    axis: 'z',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const spoutMesh = markNamedPart(makeMesh('moka_pouring_spout', spoutGeo, matBody));
  spoutMesh.position.set(0, L.lidHingeY - 0.076 * S, L.rUpperTop * 0.88 + L.spoutLen * 0.42);
  spoutMesh.rotation.x = 0.24;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const spoutChannelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.012 * S, L.spoutLen * 0.82, 0.003 * S, 1, 2.6));
  const spoutChannel = makeMesh('moka_spout_lip', spoutChannelGeo, matEspresso, false);
  spoutChannel.position.set(0, L.lidHingeY - 0.014 * S, L.rUpperTop * 0.90 + L.spoutLen * 0.48);
  spoutChannel.rotation.x = 0.24;
  animGroup.add(spoutChannel);
  spoutChannelGeo.dispose();

  // --- Brass Safety Pressure Valve (+X Flat Facet of Lower Boiler) ---
  const valveY = L.potBaseY + L.boilerH * 0.62;
  const rBoilerAtValve = (L.rBoilerBot + (L.rBoilerTop - L.rBoilerBot) * 0.62) * Math.cos(Math.PI / 8);
  const valveHexRaw = makeLatheProfile([
    [0, -0.014 * S],
    [0.015 * S, -0.014 * S],
    [0.015 * S, 0.012 * S],
    [0.012 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 6, null, 20);
  const valveHexGeo = bakeConvexEdgeHighlight(makeFaceted(valveHexRaw), 0.14, 0.25);
  const valveHex = markNamedPart(makeMesh('moka_safety_valve_hex', valveHexGeo, matBrass));
  valveHex.position.set(rBoilerAtValve - 0.002 * S, valveY, 0);
  valveHex.rotation.z = -Math.PI / 2;
  animGroup.add(valveHex);
  valveHexGeo.dispose();

  const valvePinGeo = makeLatheProfile([
    [0, 0],
    [0.0065 * S, 0],
    [0.0055 * S, 0.010 * S],
    [0, 0.011 * S]
  ], 10);
  const valvePin = makeMesh('moka_safety_valve_pin', valvePinGeo, matIron);
  valvePin.position.set(rBoilerAtValve + 0.011 * S, valveY, 0);
  valvePin.rotation.z = -Math.PI / 2;
  animGroup.add(valvePin);
  valvePinGeo.dispose();

  // --- Rear Ergonomic Bakelite C-Handle (-Z) ---
  const hTopY = L.upperBaseY + L.upperH - 0.022 * S;
  const hBotY = L.upperBaseY + 0.026 * S;
  const zBackTop = -(L.rUpperTop * Math.cos(Math.PI / 8));
  const zBackBot = -(L.rUpperBot * Math.cos(Math.PI / 8));

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.026 * S, 0.036 * S, 0.005 * S, 1, 2.8));
  const topBracket = markNamedPart(makeMesh('moka_handle_mount_top', bracketGeo, matBody));
  topBracket.position.set(0, hTopY, zBackTop - 0.006 * S);
  animGroup.add(topBracket);

  const botBracket = makeMesh('moka_handle_mount_bot', bracketGeo, matBody);
  botBracket.position.set(0, hBotY, zBackBot - 0.008 * S);
  animGroup.add(botBracket);
  bracketGeo.dispose();

  const handlePts = [
    [0, hTopY, zBackTop - 0.014 * S],
    [0, hTopY + 0.006 * S, zBackTop - 0.068 * S],
    [0, hTopY - 0.026 * S, zBackTop - 0.098 * S],
    [0, (hTopY + hBotY) * 0.5, zBackTop - 0.104 * S],
    [0, hBotY + 0.024 * S, zBackBot - 0.092 * S],
    [0, hBotY - 0.004 * S, zBackBot - 0.056 * S],
    [0, hBotY, zBackBot - 0.014 * S]
  ];
  const handleRadii = [0.012 * S, 0.014 * S, 0.016 * S, 0.017 * S, 0.015 * S, 0.013 * S, 0.011 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 18, 10, {
    profile: 'rect',
    aspect: 0.72,
    squareness: 0.55,
    normalHint: [0, 0, -1],
    capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('moka_handle_loop', handleGeo, matBakelite));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  for (const [rName, ry, rz] of [
    ['moka_handle_rivet_top', hTopY, zBackTop - 0.018 * S],
    ['moka_handle_rivet_bot', hBotY, zBackBot - 0.020 * S]
  ]) {
    for (const sx of [-1, 1]) {
      const rv = makeMesh(`${rName}_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      rv.position.set(sx * 0.016 * S, ry, rz);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // --- Front Retro Medallion Decal (+Z Lower Boiler Flat Facet) ---
  const matBadgeDecal = makeCanvasDecal('mat_moka_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.46;
    ctx2d.fillStyle = '#1E2228';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#E0AE4F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#F5DCA0';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 22, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#E0AE4F';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MOKA', cx, cy - 14, w * 0.68);

    ctx2d.fillStyle = '#F5E6C8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText(`${cupCapacity} CUP`, cx, cy + 28, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('moka_front_badge', boilerMesh, matBadgeDecal, [0.068 * S, 0.068 * S], {
    face: '+z',
    shape: 'circle',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // --- Rear Hinge Knuckles & Brass Hinge Pin ---
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.018 * S, 0.022 * S, 0.003 * S, 1, 2.8));
  for (const [kTag, kx] of [['l', 0.016 * S], ['r', -0.016 * S]]) {
    const kn = makeMesh(`moka_hinge_knuckle_${kTag}`, knuckleGeo, matBody);
    kn.position.set(kx, L.lidHingeY - 0.006 * S, L.lidHingeZ + 0.006 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.0055 * S, -0.024 * S],
    [0.0055 * S, 0.024 * S],
    [0, 0.024 * S]
  ], 10);
  const pinMesh = markNamedPart(makeMesh('moka_hinge_pin', pinGeo, matBrass));
  pinMesh.position.set(0, L.lidHingeY, L.lidHingeZ);
  pinMesh.rotation.z = Math.PI / 2;
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // --- Zeroed Hinged Lid Assembly (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidRaw = makeLatheProfile([
    [0, -0.006 * S],
    [L.rUpperTop - L.wallThick * 1.15, -0.006 * S],
    [L.rUpperTop - L.wallThick * 1.15, 0],
    [L.rUpperTop * 1.035, 0],
    [L.rUpperTop * 1.015, 0.012 * S],
    [L.rUpperTop * 0.56, L.lidDomeH * 0.72],
    [0.022 * S, L.lidDomeH],
    [0, L.lidDomeH]
  ], 8, null, 25);
  const lidGeo = bakeConvexEdgeHighlight(makeFaceted(lidRaw), 0.14, 0.25);
  const lidMesh = markNamedPart(makeMesh('moka_lid_dome', lidGeo, matBody));
  lidMesh.position.set(0, 0, L.lidCenterZ);
  lidMesh.rotation.y = Math.PI / 8;
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.014 * S, 0.026 * S, 0.003 * S, 1, 2.8));
  const hingeLeaf = makeMesh('moka_lid_hinge_leaf', hingeLeafGeo, matBrass);
  hingeLeaf.position.set(0, 0.004 * S, 0.010 * S);
  lidOffset.add(hingeLeaf);
  hingeLeafGeo.dispose();

  const knobRaw = makeLatheProfile([
    [0, -0.006 * S],
    [0.016 * S, -0.006 * S],
    [0.012 * S, L.knobH * 0.36],
    [0.026 * S, L.knobH * 0.84],
    [0.022 * S, L.knobH],
    [0, L.knobH]
  ], 8, null, 25);
  const knobGeo = bakeConvexEdgeHighlight(makeFaceted(knobRaw), 0.12, 0.25);
  const knobMesh = markNamedPart(makeMesh('moka_lid_knob', knobGeo, matBakelite));
  knobMesh.position.set(0, L.lidDomeH - 0.002 * S, L.lidCenterZ);
  knobMesh.rotation.y = Math.PI / 8;
  lidOffset.add(knobMesh);
  knobGeo.dispose();

  const knobCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.014 * S, 0],
    [0.012 * S, 0.006 * S],
    [0, 0.007 * S]
  ], 12));
  const knobCap = makeMesh('moka_lid_knob_cap', knobCapGeo, matBrass);
  knobCap.position.set(0, L.lidDomeH + L.knobH - 0.003 * S, L.lidCenterZ);
  lidOffset.add(knobCap);
  knobCapGeo.dispose();

  const thumbTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.011 * S, 0.036 * S, 0.0035 * S, 1, 2.8));
  const thumbTab = markNamedPart(makeMesh('moka_lid_thumb_tab', thumbTabGeo, matBakelite));
  thumbTab.position.set(0, 0.022 * S, 0.002 * S);
  thumbTab.rotation.x = -0.32;
  lidOffset.add(thumbTab);
  thumbTabGeo.dispose();

  // --- Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.upperBaseY + L.upperH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidDomeH + L.knobH + 0.004 * S, L.lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('spout_fx', animGroup, [0, L.lidHingeY - 0.012 * S, L.rUpperTop * 0.90 + L.spoutLen], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_moka_body',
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