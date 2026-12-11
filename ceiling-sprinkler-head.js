// Asset: ceiling_sprinkler_head | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Ceiling-mounted fire suppression sprinkler head with sculpted cast yoke arms, star deflector,
// thermal glass bulb with glowing liquid core, optional protective wire cage, and pipe T-junction.

export const meta = {
  id: 'ceiling_sprinkler_head',
  name: 'Ceiling Sprinkler Head',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'fire_suppression_trigger', 'breakable_bulb', 'customizable_colorway'],
  sceneTags: ['sprinkler', 'ceiling', 'fire_safety', 'trigger', 'industrial', 'office', 'pipe'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top escutcheon or pipe riser interface for snapping flush to ceiling slabs or overhead conduits',
    spray_fx: 'Bottom deflector orifice facing downward for water spray or mist VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chrome_standard',
      options: ['chrome_standard', 'antique_brass', 'industrial_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deflectorRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.088,
      min: 0.065,
      max: 0.115,
      step: 0.005
    },
    hasWireCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPipeJunction: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chrome Guarded Sprinkler',
      values: { colorway: 'chrome_standard', accentColor: '', deflectorRadius: 0.088, hasWireCage: true, hasPipeJunction: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Pendent',
      values: { colorway: 'chrome_standard', accentColor: '', deflectorRadius: 0.065, hasWireCage: false, hasPipeJunction: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Industrial Manifold',
      values: { colorway: 'industrial_red', accentColor: '', deflectorRadius: 0.115, hasWireCage: true, hasPipeJunction: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Thermal Alert Brass',
      values: { colorway: 'antique_brass', accentColor: '#FF3B6B', deflectorRadius: 0.095, hasWireCage: true, hasPipeJunction: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Exposed Pipe Brass',
      values: { colorway: 'antique_brass', accentColor: '#00E5FF', deflectorRadius: 0.080, hasWireCage: false, hasPipeJunction: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull_station',
    'ceiling_smoke_detector',
    'red_fire_extinguisher',
    'emergency_exit_light_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chrome_standard', 'antique_brass', 'industrial_red'], 'chrome_standard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deflectorRadius = clamp(options.deflectorRadius, 0.065, 0.115, 0.088);
  const hasWireCage = options.hasWireCage !== undefined ? Boolean(options.hasWireCage) : true;
  const hasPipeJunction = options.hasPipeJunction !== undefined ? Boolean(options.hasPipeJunction) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, deflectorRadius, hasWireCage, hasPipeJunction, nightMode, scale: scaleVal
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
    chrome_standard: { body: '#C4CED8', brass: '#D4A24C', dark: '#3A414A', gasket: '#2B3038', cage: '#B8C4D0', bulb: '#E63946' },
    antique_brass:   { body: '#C79B4B', brass: '#E2B85E', dark: '#4A3C2C', gasket: '#332A22', cage: '#B58A3E', bulb: '#FF9E2C' },
    industrial_red:  { body: '#C93B4B', brass: '#D4A24C', dark: '#363C45', gasket: '#252930', cage: '#E04F5F', bulb: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.chrome_standard;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rDeflector = deflectorRadius * S;
  const rEscutcheon = Math.max(0.135 * S, rDeflector * 1.48);
  const rCage = Math.max(rDeflector + 0.036 * S, rEscutcheon * 0.84);
  const rPipe = 0.034 * S;
  const yDeflector = 0.042 * S;
  const deflectorThick = 0.014 * S;
  const yLowerBoss = 0.058 * S;
  const yBulbBot = 0.074 * S;
  const yBulbTop = 0.174 * S;
  const yNozzleBot = 0.176 * S;
  const yNozzleTop = 0.214 * S;
  const yHexBot = 0.206 * S;
  const yHexTop = 0.244 * S;
  const yNeckBot = 0.236 * S;
  const yNeckTop = 0.278 * S;
  const yEscutcheonBot = 0.264 * S;
  const yEscutcheonTop = 0.308 * S;
  const yPipeCenter = yEscutcheonTop + 0.050 * S;
  const topMountY = hasPipeJunction ? yPipeCenter + rPipe : yEscutcheonTop + 0.008 * S;

  const L = strictLayout({
    S, rDeflector, rEscutcheon, rCage, rPipe,
    yDeflector, deflectorThick, yLowerBoss,
    yBulbBot, yBulbTop, yNozzleBot, yNozzleTop,
    yHexBot, yHexTop, yNeckBot, yNeckTop,
    yEscutcheonBot, yEscutcheonTop, yPipeCenter, topMountY,
    hasWireCage, hasPipeJunction
  });

  const matBody = makeMat('mat_sprinkler_body', 'metal_hardware', {
    color: pal.body, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_sprinkler_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.92,
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_sprinkler_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.58, metalness: 0.32, hdrMetalness: 0.62,
    microKind: 'panel_lines'
  });
  const matGasket = makeMat('mat_sprinkler_gasket', 'primary_surface', {
    color: pal.gasket, roughness: 0.86, metalness: 0.02,
    microKind: 'rubber'
  });
  const matCage = makeMat('mat_sprinkler_cage', 'metal_hardware', {
    color: pal.cage, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_sprinkler_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matBulbCore = makeMat('mat_sprinkler_bulb_core', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBubble = makeMat('mat_sprinkler_bubble', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.08, metalness: 0.08
  });
  const matLed = makeMat('mat_sprinkler_led', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.18,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chrome_standard;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_sprinkler_body) matByName.mat_sprinkler_body.color.set(p.body);
    if (matByName.mat_sprinkler_brass) matByName.mat_sprinkler_brass.color.set(p.brass);
    if (matByName.mat_sprinkler_dark) matByName.mat_sprinkler_dark.color.set(p.dark);
    if (matByName.mat_sprinkler_gasket) matByName.mat_sprinkler_gasket.color.set(p.gasket);
    if (matByName.mat_sprinkler_cage) matByName.mat_sprinkler_cage.color.set(p.cage);
    if (matByName.mat_sprinkler_bulb_core) {
      matByName.mat_sprinkler_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_sprinkler_bulb_core, bHex, 0.22);
      setNightEmissive(matByName.mat_sprinkler_bulb_core, bHex, 1.45);
    }
    if (matByName.mat_sprinkler_led) {
      matByName.mat_sprinkler_led.color.set(bHex);
      setDayEmissive(matByName.mat_sprinkler_led, bHex, 0.18);
      setNightEmissive(matByName.mat_sprinkler_led, bHex, 1.50);
    }
  });

  const segLathe = lodSeg(24, 14);
  const segSmall = lodSeg(14, 8);

  // 1. Ceiling Escutcheon Collar, Inner Bezel & Matte Rubber Gasket
  const escGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yEscutcheonBot + 0.012 * S],
    [0.056 * S, L.yEscutcheonBot + 0.012 * S],
    [0.064 * S, L.yEscutcheonBot],
    [L.rEscutcheon * 0.72, L.yEscutcheonBot + 0.004 * S],
    [L.rEscutcheon * 0.94, L.yEscutcheonBot + 0.020 * S],
    [L.rEscutcheon, L.yEscutcheonTop - 0.008 * S],
    [L.rEscutcheon * 0.98, L.yEscutcheonTop],
    [0, L.yEscutcheonTop]
  ], segLathe));
  const escMesh = markNamedPart(makeMesh('escutcheon_plate', escGeo, matBody));
  animGroup.add(escMesh);
  escGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yEscutcheonBot - 0.006 * S],
    [0.052 * S, L.yEscutcheonBot - 0.006 * S],
    [0.062 * S, L.yEscutcheonBot + 0.006 * S],
    [0.058 * S, L.yEscutcheonBot + 0.016 * S],
    [0, L.yEscutcheonBot + 0.016 * S]
  ], segLathe));
  const bezelMesh = markNamedPart(makeMesh('escutcheon_inner_bezel', bezelGeo, matDark));
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, L.yEscutcheonTop - 0.004 * S],
    [L.rEscutcheon * 1.03, L.yEscutcheonTop - 0.004 * S],
    [L.rEscutcheon * 1.03, L.yEscutcheonTop + 0.008 * S],
    [L.rEscutcheon * 0.96, L.yEscutcheonTop + 0.009 * S],
    [0, L.yEscutcheonTop + 0.009 * S]
  ], segLathe);
  const gasketMesh = markNamedPart(makeMesh('ceiling_gasket_ring', gasketGeo, matGasket));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // 4 Ceiling Mounting Bolts around Escutcheon
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [0.012 * S, -0.008 * S],
    [0.013 * S, 0.002 * S],
    [0.009 * S, 0.006 * S],
    [0, 0.006 * S]
  ], 8));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const bx = Math.cos(ang) * L.rEscutcheon * 0.84;
    const bz = Math.sin(ang) * L.rEscutcheon * 0.84;
    const bolt = makeMesh(`escutcheon_bolt_${i + 1}`, boltGeo, matDark);
    bolt.position.set(bx, L.yEscutcheonBot + 0.010 * S, bz);
    bolt.rotation.x = Math.PI;
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Threaded Pipe Neck, Hex Wrench Boss & Machined Orifice Nozzle
  const neckGeo = makeLatheProfile([
    [0, L.yNeckBot],
    [0.036 * S, L.yNeckBot],
    [0.041 * S, L.yNeckBot + 0.010 * S],
    [0.036 * S, L.yNeckBot + 0.018 * S],
    [0.041 * S, L.yNeckBot + 0.026 * S],
    [0.038 * S, L.yNeckTop],
    [0, L.yNeckTop]
  ], segSmall);
  const neckMesh = markNamedPart(makeMesh('pipe_neck', neckGeo, matBrass));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const hexPts = [];
  const rHex = 0.052 * S;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    hexPts.push([Math.cos(a) * rHex, Math.sin(a) * rHex]);
  }
  const hexGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.yHexTop - L.yHexBot, 0.006 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const hexMesh = markNamedPart(makeMesh('hex_wrench_boss', hexGeo, matBrass));
  hexMesh.position.set(0, (L.yHexBot + L.yHexTop) * 0.5, 0);
  animGroup.add(hexMesh);
  hexGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yNozzleBot],
    [0.024 * S, L.yNozzleBot],
    [0.030 * S, L.yNozzleBot + 0.008 * S],
    [0.034 * S, L.yNozzleTop - 0.006 * S],
    [0.032 * S, L.yNozzleTop],
    [0, L.yNozzleTop]
  ], segSmall));
  const nozzleMesh = markNamedPart(makeMesh('orifice_nozzle', nozzleGeo, matBrass));
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // 3. Twin Cast-Brass Frame Yoke Arms + Shoulder Gussets + Lower Deflector Boss
  const shoulderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.024 * S, 0.024 * S, 0.006 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.016 * S, L.yLowerBoss, 0],
      [sx * (L.rDeflector * 0.62), 0.078 * S, 0],
      [sx * (L.rDeflector * 0.86), 0.128 * S, 0],
      [sx * (L.rDeflector * 0.72), 0.184 * S, 0],
      [sx * 0.024 * S, L.yHexBot + 0.014 * S, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(
      armPts,
      [0.010 * S, 0.012 * S, 0.013 * S, 0.0135 * S, 0.0145 * S],
      lodSeg(18, 10),
      lodSeg(10, 6),
      { profile: 'rect', aspect: 1.35, normalHint: [0, 0, 1] }
    ));
    const armMesh = markNamedPart(makeMesh(`yoke_arm_${tag}`, armGeo, matBrass));
    animGroup.add(armMesh);
    armGeo.dispose();

    const shoulder = makeMesh(`yoke_shoulder_${tag}`, shoulderGeo, matBrass);
    shoulder.position.set(sx * 0.042 * S, L.yHexBot + 0.006 * S, 0);
    animGroup.add(shoulder);
  }
  shoulderGeo.dispose();

  const lowerBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yDeflector],
    [0.022 * S, L.yDeflector],
    [0.026 * S, L.yLowerBoss - 0.004 * S],
    [0.024 * S, L.yLowerBoss + 0.014 * S],
    [0.018 * S, L.yLowerBoss + 0.018 * S],
    [0, L.yLowerBoss + 0.018 * S]
  ], segSmall));
  const lowerBoss = markNamedPart(makeMesh('lower_deflector_boss', lowerBossGeo, matBrass));
  animGroup.add(lowerBoss);
  lowerBossGeo.dispose();

  // 4. Star-Toothed Deflector Plate, Water-Splitter Cone & Compression Screw
  const starPts = makeCogPoints(12, L.rDeflector, L.rDeflector * 0.78, 0.50);
  const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, L.deflectorThick, 0.004 * S, {
    axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 2
  }));
  const deflectorMesh = markNamedPart(makeMesh('deflector_star_plate', deflectorGeo, matBrass));
  deflectorMesh.position.set(0, L.yDeflector, 0);
  animGroup.add(deflectorMesh);
  deflectorGeo.dispose();

  const splitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yDeflector - 0.012 * S],
    [0.008 * S, L.yDeflector - 0.012 * S],
    [0.016 * S, L.yDeflector - 0.004 * S],
    [0.022 * S, L.yDeflector + 0.004 * S],
    [0, L.yDeflector + 0.004 * S]
  ], segSmall));
  const splitterMesh = markNamedPart(makeMesh('deflector_splitter_cone', splitterGeo, matBody));
  animGroup.add(splitterMesh);
  splitterGeo.dispose();

  const screwGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.yDeflector - 0.022 * S],
    [0.009 * S, L.yDeflector - 0.022 * S],
    [0.011 * S, L.yDeflector - 0.016 * S],
    [0.007 * S, L.yDeflector - 0.010 * S],
    [0.007 * S, L.yLowerBoss + 0.012 * S],
    [0, L.yLowerBoss + 0.012 * S]
  ], 10));
  const screwMesh = markNamedPart(makeMesh('compression_screw', screwGeo, matDark));
  animGroup.add(screwMesh);
  screwGeo.dispose();

  // 5. Thermal Glass Bulb Assembly (Compression Seats + Glass Ampoule + Glowing Liquid + Air Bubble)
  const seatTopGeo = makeLatheProfile([
    [0, L.yBulbTop - 0.008 * S],
    [0.015 * S, L.yBulbTop - 0.008 * S],
    [0.019 * S, L.yBulbTop + 0.002 * S],
    [0.017 * S, L.yNozzleBot + 0.010 * S],
    [0, L.yNozzleBot + 0.010 * S]
  ], segSmall);
  const seatTop = markNamedPart(makeMesh('bulb_seat_top', seatTopGeo, matBody));
  animGroup.add(seatTop);
  seatTopGeo.dispose();

  const seatBotGeo = makeLatheProfile([
    [0, L.yLowerBoss + 0.010 * S],
    [0.016 * S, L.yLowerBoss + 0.010 * S],
    [0.018 * S, L.yBulbBot + 0.002 * S],
    [0.014 * S, L.yBulbBot + 0.008 * S],
    [0, L.yBulbBot + 0.008 * S]
  ], segSmall);
  const seatBot = markNamedPart(makeMesh('bulb_seat_bot', seatBotGeo, matBody));
  animGroup.add(seatBot);
  seatBotGeo.dispose();

  const yBulbMid = (L.yBulbBot + L.yBulbTop) * 0.5;
  const bulbGlassGeo = makeLatheProfile([
    [0, L.yBulbBot],
    [0.011 * S, L.yBulbBot + 0.004 * S],
    [0.017 * S, L.yBulbBot + 0.018 * S],
    [0.013 * S, yBulbMid],
    [0.017 * S, L.yBulbTop - 0.018 * S],
    [0.011 * S, L.yBulbTop - 0.004 * S],
    [0, L.yBulbTop]
  ], segLathe);
  const bulbGlass = markNamedPart(makeMesh('thermal_bulb_glass', bulbGlassGeo, matGlass, false));
  bulbGlass.renderOrder = 4;
  animGroup.add(bulbGlass);
  bulbGlassGeo.dispose();

  const bulbLiquidGeo = makeLatheProfile([
    [0, L.yBulbBot + 0.006 * S],
    [0.008 * S, L.yBulbBot + 0.009 * S],
    [0.0125 * S, L.yBulbBot + 0.020 * S],
    [0.0095 * S, yBulbMid],
    [0.0125 * S, L.yBulbTop - 0.022 * S],
    [0.008 * S, L.yBulbTop - 0.010 * S],
    [0, L.yBulbTop - 0.008 * S]
  ], segSmall);
  const bulbLiquid = markNamedPart(makeMesh('thermal_bulb_liquid', bulbLiquidGeo, matBulbCore, false));
  bulbLiquid.renderOrder = 2;
  animGroup.add(bulbLiquid);
  bulbLiquidGeo.dispose();

  const bubbleGeo = new THREE.SphereGeometry(0.0052 * S, 10, 8);
  const bubbleMesh = makeMesh('thermal_bulb_bubble', bubbleGeo, matBubble, false);
  bubbleMesh.position.set(0.002 * S, L.yBulbTop - 0.022 * S, 0.003 * S);
  bubbleMesh.renderOrder = 3;
  animGroup.add(bubbleMesh);
  bubbleGeo.dispose();

  // 6. Front Status Sensor Pill (+Z) & Asymmetric Side Spec Tag Plate (+X) with Canvas Decal
  const sensorHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.4));
  const sensorHousing = markNamedPart(makeMesh('sensor_housing', sensorHousingGeo, matDark));
  sensorHousing.position.set(0, L.yEscutcheonBot + 0.006 * S, L.rEscutcheon * 0.72);
  animGroup.add(sensorHousing);
  sensorHousingGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('sensor_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.yEscutcheonBot + 0.002 * S, L.rEscutcheon * 0.72 + 0.011 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const tagPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4));
  const tagPlate = markNamedPart(makeMesh('spec_tag_plate', tagPlateGeo, matDark));
  tagPlate.position.set(L.rEscutcheon * 0.56, L.yEscutcheonBot + 0.002 * S, L.rEscutcheon * 0.44);
  tagPlate.rotation.y = Math.PI * 0.25;
  animGroup.add(tagPlate);
  tagPlateGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_sprinkler_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E63946';
    ctx2d.fillRect(16, 16, 26, h - 32);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('68°C UL', w * 0.58, h * 0.52, w - 72);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('spec_tag_decal', tagPlate, matSpecDecal, [0.056 * S, 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: animGroup
  });

  // 7. Optional Protective Wire Guard Cage (Structure Knob)
  if (L.hasWireCage) {
    const rCageBot = L.rDeflector * 0.62;
    const yCageBot = 0.014 * S;
    const yCageMid = 0.132 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.020 * S, 0.022 * S, 0.004 * S, 1, 2.4));

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rEscutcheon * 0.78, L.yEscutcheonBot + 0.016 * S, sa * L.rEscutcheon * 0.78],
        [ca * L.rCage, L.yEscutcheonBot - 0.032 * S, sa * L.rCage],
        [ca * L.rCage, yCageMid, sa * L.rCage],
        [ca * (L.rCage * 0.90), 0.056 * S, sa * (L.rCage * 0.90)],
        [ca * rCageBot, yCageBot, sa * rCageBot]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0055 * S, lodSeg(16, 10), 8, { profile: 'round' });
      const rib = markNamedPart(makeMesh(`wire_cage_rib_${i + 1}`, ribGeo, matCage));
      animGroup.add(rib);
      ribGeo.dispose();

      if (i % 2 === 0) {
        const clip = makeMesh(`wire_cage_clip_${i === 0 ? 'a' : 'b'}`, clipGeo, matDark);
        clip.position.set(ca * L.rEscutcheon * 0.78, L.yEscutcheonBot + 0.004 * S, sa * L.rEscutcheon * 0.78);
        clip.rotation.y = -ang;
        animGroup.add(clip);
      }
    }
    clipGeo.dispose();

    const midRingGeo = new THREE.TorusGeometry(L.rCage, 0.0052 * S, 8, lodSeg(28, 16));
    const midRing = markNamedPart(makeMesh('wire_cage_ring_mid', midRingGeo, matCage));
    midRing.rotation.x = Math.PI * 0.5;
    midRing.position.set(0, yCageMid, 0);
    animGroup.add(midRing);
    midRingGeo.dispose();

    const botRingGeo = new THREE.TorusGeometry(rCageBot, 0.0052 * S, 8, lodSeg(24, 14));
    const botRing = markNamedPart(makeMesh('wire_cage_ring_bot', botRingGeo, matCage));
    botRing.rotation.x = Math.PI * 0.5;
    botRing.position.set(0, yCageBot, 0);
    animGroup.add(botRing);
    botRingGeo.dispose();
  }

  // 8. Optional Exposed Ceiling Pipe T-Junction Manifold (Structure Knob)
  if (L.hasPipeJunction) {
    const riserGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.yEscutcheonTop - 0.008 * S],
      [0.044 * S, L.yEscutcheonTop - 0.008 * S],
      [0.048 * S, L.yEscutcheonTop + 0.016 * S],
      [0.040 * S, L.yEscutcheonTop + 0.022 * S],
      [0.040 * S, L.yPipeCenter + 0.008 * S],
      [0, L.yPipeCenter + 0.008 * S]
    ], segSmall));
    const riserMesh = markNamedPart(makeMesh('pipe_junction_riser', riserGeo, matDark));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const halfPipeLen = L.rEscutcheon * 1.25;
    const pipeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -halfPipeLen],
      [L.rPipe * 1.26, -halfPipeLen],
      [L.rPipe * 1.26, -halfPipeLen + 0.022 * S],
      [L.rPipe, -halfPipeLen + 0.026 * S],
      [L.rPipe, -0.046 * S],
      [L.rPipe * 1.24, -0.042 * S],
      [L.rPipe * 1.24, 0.042 * S],
      [L.rPipe, 0.046 * S],
      [L.rPipe, halfPipeLen - 0.026 * S],
      [L.rPipe * 1.26, halfPipeLen - 0.022 * S],
      [L.rPipe * 1.26, halfPipeLen],
      [0, halfPipeLen]
    ], segSmall));
    const pipeMesh = markNamedPart(makeMesh('pipe_junction_manifold', pipeGeo, matBody));
    pipeMesh.rotation.z = -Math.PI * 0.5;
    pipeMesh.position.set(0, L.yPipeCenter, 0);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    const bleedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.018 * S, 0.018 * S],
      [0.014 * S, 0.028 * S],
      [0, 0.028 * S]
    ], 10));
    const bleedCap = markNamedPart(makeMesh('pipe_bleed_valve', bleedGeo, matBrass));
    bleedCap.rotation.x = -Math.PI * 0.5;
    bleedCap.position.set(0, L.yPipeCenter, -L.rPipe * 1.05);
    animGroup.add(bleedCap);
    bleedGeo.dispose();
  } else {
    const capGeo = makeLatheProfile([
      [0, L.yEscutcheonTop - 0.004 * S],
      [0.046 * S, L.yEscutcheonTop - 0.004 * S],
      [0.042 * S, L.yEscutcheonTop + 0.014 * S],
      [0, L.yEscutcheonTop + 0.014 * S]
    ], segSmall);
    const topCap = markNamedPart(makeMesh('top_pipe_stub', capGeo, matDark));
    animGroup.add(topCap);
    capGeo.dispose();
  }

  addSocket('ceiling_mount', animGroup, [0, L.topMountY, 0], [0, 0, 0], {
    accepts: ['pipe_port'],
    provides: 'prop_small'
  });
  addSocket('spray_fx', animGroup, [0, L.yDeflector - 0.018 * S, 0], [Math.PI, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_sprinkler_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}