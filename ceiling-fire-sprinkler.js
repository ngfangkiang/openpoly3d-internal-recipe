// Asset: ceiling_fire_sprinkler | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'ceiling_fire_sprinkler',
  name: 'Ceiling Fire Sprinkler',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.26,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['mount_ceiling', 'fire_suppression_trigger', 'thermal_bulb_indicator', 'customizable_colorway'],
  sceneTags: ['sprinkler', 'fire_safety', 'ceiling', 'industrial', 'trigger', 'emergency', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_emitter: 'Bottom deflector nozzle origin for water spray cone VFX',
    pipe_inlet: 'Top threaded riser port for ceiling water supply pipe connection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brass_industrial',
      options: ['brass_industrial', 'chrome_clinic', 'matte_black_loft']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flangeDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasWireGuard: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRiserManifold: {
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
      min: 0.75,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brass Industrial Sprinkler',
      values: { colorway: 'brass_industrial', accentColor: '', flangeDiameter: 0.24, hasWireGuard: true, hasRiserManifold: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Pendent',
      values: { colorway: 'chrome_clinic', accentColor: '', flangeDiameter: 0.18, hasWireGuard: false, hasRiserManifold: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Manifold Assembly',
      values: { colorway: 'brass_industrial', accentColor: '#FF9E2C', flangeDiameter: 0.34, hasWireGuard: true, hasRiserManifold: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Active Thermal Alarm',
      values: { colorway: 'matte_black_loft', accentColor: '#FF3B6B', flangeDiameter: 0.26, hasWireGuard: true, hasRiserManifold: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Exposed Chrome Manifold',
      values: { colorway: 'chrome_clinic', accentColor: '#00E5FF', flangeDiameter: 0.28, hasWireGuard: false, hasRiserManifold: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wall_fire_alarm_pull',
    'red_fire_extinguisher',
    'ceiling_smoke_detector',
    'emergency_exit_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeCogPoints, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brass_industrial', 'chrome_clinic', 'matte_black_loft'], 'brass_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flangeDiameter = clamp(options.flangeDiameter, 0.18, 0.34, 0.24);
  const hasWireGuard = options.hasWireGuard !== undefined ? Boolean(options.hasWireGuard) : true;
  const hasRiserManifold = options.hasRiserManifold !== undefined ? Boolean(options.hasRiserManifold) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, flangeDiameter, hasWireGuard, hasRiserManifold, nightMode, scale: scaleVal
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
    brass_industrial: {
      escutcheon: '#D8D4C8',
      body: '#D4A24C',
      gasket: '#2F343D',
      cage: '#B8C4D0',
      valve: '#C93B4B',
      bulb: '#FF3B30'
    },
    chrome_clinic: {
      escutcheon: '#E8EEF2',
      body: '#C6D1DC',
      gasket: '#3A414A',
      cage: '#DCE4EC',
      valve: '#D64545',
      bulb: '#FF453A'
    },
    matte_black_loft: {
      escutcheon: '#363C45',
      body: '#525964',
      gasket: '#22262D',
      cage: '#8E99A8',
      valve: '#E0483E',
      bulb: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.brass_industrial;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const rFlange = flangeDiameter * 0.5 * S;
  const escutcheonH = 0.036 * S;
  const deflectorY = 0.058 * S;
  const yokeBotY = deflectorY + 0.014 * S;
  const escutcheonY = 0.275 * S;
  const bossTopY = escutcheonY + 0.010 * S;
  const bossH = 0.048 * S;
  const bossBotY = bossTopY - bossH;
  const yokeTopY = bossBotY + 0.012 * S;
  const rYokeSpread = 0.056 * S;
  const rDeflector = 0.054 * S;
  const rPipe = 0.026 * S;
  const riserTopY = escutcheonY + escutcheonH + 0.068 * S;
  const rCageTop = Math.min(rFlange * 0.72, 0.092 * S);
  const rCageMid = 0.088 * S;
  const rCageBot = 0.068 * S;
  const cageBotY = 0.016 * S;
  const manifoldY = riserTopY + 0.026 * S;
  const rManifold = 0.032 * S;

  const L = strictLayout({
    S, rFlange, escutcheonH, deflectorY, yokeBotY, escutcheonY,
    bossTopY, bossH, bossBotY, yokeTopY, rYokeSpread, rDeflector,
    rPipe, riserTopY, rCageTop, rCageMid, rCageBot, cageBotY,
    manifoldY, rManifold, hasWireGuard, hasRiserManifold
  });

  const matEscutcheon = makeMat('mat_sprinkler_escutcheon', 'primary_surface', {
    color: pal.escutcheon,
    roughness: 0.42,
    metalness: 0.24,
    hdrMetalness: 0.62,
    weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_sprinkler_body', 'metal_hardware', {
    color: pal.body,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matGasket = makeMat('mat_sprinkler_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.86,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCage = makeMat('mat_sprinkler_cage', 'metal_hardware', {
    color: pal.cage,
    roughness: 0.30,
    metalness: 0.54,
    hdrMetalness: 0.88
  });
  const matValve = makeMat('mat_sprinkler_valve', 'secondary_trim', {
    color: pal.valve,
    roughness: 0.44,
    metalness: 0.10
  });
  const matBulbCore = makeMat('mat_sprinkler_bulb_core', 'emissive_core', {
    color: bulbHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matBulbGlass = makeMat('mat_sprinkler_bulb_glass', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.09,
    metalness: 0.12,
    transparent: true,
    opacity: 0.44,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer'
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brass_industrial;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_sprinkler_escutcheon) matByName.mat_sprinkler_escutcheon.color.set(p.escutcheon);
    if (matByName.mat_sprinkler_body) matByName.mat_sprinkler_body.color.set(p.body);
    if (matByName.mat_sprinkler_gasket) matByName.mat_sprinkler_gasket.color.set(p.gasket);
    if (matByName.mat_sprinkler_cage) matByName.mat_sprinkler_cage.color.set(p.cage);
    if (matByName.mat_sprinkler_valve) matByName.mat_sprinkler_valve.color.set(p.valve);
    if (matByName.mat_sprinkler_bulb_core) {
      matByName.mat_sprinkler_bulb_core.color.set(bHex);
      setDayEmissive(matByName.mat_sprinkler_bulb_core, bHex, 0.24);
      setNightEmissive(matByName.mat_sprinkler_bulb_core, bHex, 1.45);
    }
  });

  const latheSeg = lodSeg(22, 14);

  // 1. Ceiling Gasket & Stepped Escutcheon Rosette
  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 1.04, 0],
    [L.rFlange * 1.04, 0.010 * S],
    [L.rFlange * 0.96, 0.014 * S],
    [0, 0.014 * S]
  ], latheSeg);
  const gasketMesh = markNamedPart(makeMesh('sprinkler_ceiling_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, L.escutcheonY + L.escutcheonH - 0.002 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const escutcheonGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange * 0.44, 0],
    [L.rFlange * 0.56, 0.008 * S],
    [L.rFlange * 0.78, 0.014 * S],
    [L.rFlange * 0.95, 0.022 * S],
    [L.rFlange, 0.030 * S],
    [L.rFlange * 0.98, L.escutcheonH],
    [0, L.escutcheonH]
  ], latheSeg);
  const escutcheonMesh = markNamedPart(makeMesh('sprinkler_escutcheon_plate', escutcheonGeo, matEscutcheon));
  escutcheonMesh.position.set(0, L.escutcheonY, 0);
  animGroup.add(escutcheonMesh);
  escutcheonGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe * 1.62, 0],
    [L.rPipe * 1.78, 0.014 * S],
    [L.rPipe * 1.68, 0.024 * S],
    [0, 0.024 * S]
  ], latheSeg);
  const collarMesh = markNamedPart(makeMesh('sprinkler_escutcheon_collar', collarGeo, matBody));
  collarMesh.position.set(0, L.escutcheonY - 0.014 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(L.rPipe * 1.76, 0.0045 * S, 8, lodSeg(20, 12));
  const statusRing = markNamedPart(makeMesh('sprinkler_status_ring', statusRingGeo, matBulbCore, false));
  statusRing.rotation.x = Math.PI * 0.5;
  statusRing.position.set(0, L.escutcheonY - 0.002 * S, 0);
  animGroup.add(statusRing);
  statusRingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.014 * S, 6);
  const rBoltRing = L.rFlange * 0.80;
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const bolt = makeMesh(`sprinkler_mount_bolt_${i + 1}`, boltGeo, matBody);
    bolt.position.set(Math.cos(ang) * rBoltRing, L.escutcheonY + 0.012 * S, Math.sin(ang) * rBoltRing);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const matInspectDecal = makeCanvasDecal('mat_sprinkler_inspect_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('68C', w * 0.5, h * 0.40, w * 0.64);
    ctx2d.fillStyle = '#FF5247';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('UL FM', w * 0.5, h * 0.66, w * 0.64);
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('sprinkler_inspection_badge', escutcheonMesh, matInspectDecal, [L.rFlange * 0.52, L.rFlange * 0.52], {
    face: '+y',
    shape: 'circle',
    offsetUV: [L.rFlange * 0.44, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Threaded Upper Riser Pipe
  const riserGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe * 1.12, 0],
    [L.rPipe * 1.12, 0.016 * S],
    [L.rPipe * 0.96, 0.020 * S],
    [L.rPipe * 1.08, 0.028 * S],
    [L.rPipe * 0.96, 0.036 * S],
    [L.rPipe * 1.08, 0.044 * S],
    [L.rPipe * 0.96, 0.052 * S],
    [L.rPipe * 1.04, 0.062 * S],
    [L.rPipe * 0.88, 0.072 * S],
    [0, 0.072 * S]
  ], latheSeg);
  const riserMesh = markNamedPart(makeMesh('sprinkler_riser_pipe', riserGeo, matBody));
  riserMesh.position.set(0, L.escutcheonY + L.escutcheonH - 0.004 * S, 0);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  // 3. Hex Wrench Boss & Nozzle Orifice
  const hexPts = [];
  const rHexBoss = L.rPipe * 1.48;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    hexPts.push([Math.cos(a) * rHexBoss, Math.sin(a) * rHexBoss]);
  }
  const hexBossGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hexPts, L.bossH * 0.62, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    bevelSegments: 2
  }));
  const hexBossMesh = markNamedPart(makeMesh('sprinkler_hex_boss', hexBossGeo, matBody));
  hexBossMesh.position.set(0, L.bossTopY - L.bossH * 0.42, 0);
  animGroup.add(hexBossMesh);
  hexBossGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0],
    [L.rPipe * 0.72, 0],
    [L.rPipe * 0.96, 0.012 * S],
    [L.rPipe * 1.18, 0.024 * S],
    [0, 0.024 * S]
  ], latheSeg);
  const nozzleMesh = markNamedPart(makeMesh('sprinkler_orifice_nozzle', nozzleGeo, matBody));
  nozzleMesh.position.set(0, L.bossBotY - 0.006 * S, 0);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // 4. Sculpted Twin Yoke Frame Arms & Lower Hub
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const armPts = [
      [sgn * L.rPipe * 0.92, L.yokeTopY + 0.006 * S, 0],
      [sgn * L.rYokeSpread * 0.88, L.yokeTopY - 0.026 * S, 0],
      [sgn * L.rYokeSpread, (L.yokeTopY + L.yokeBotY) * 0.52, 0],
      [sgn * L.rYokeSpread * 0.84, L.yokeBotY + 0.032 * S, 0],
      [sgn * 0.010 * S, L.yokeBotY + 0.006 * S, 0]
    ];
    const armGeo = makeTaperedTube(
      armPts,
      [0.0115 * S, 0.0105 * S, 0.0095 * S, 0.0095 * S, 0.0105 * S],
      lodSeg(14, 10),
      8,
      { profile: 'd_trim', aspect: 0.78, normalHint: [0, 0, 1] }
    );
    const armMesh = markNamedPart(makeMesh(`sprinkler_yoke_arm_${sideTag}`, armGeo, matBody));
    animGroup.add(armMesh);
    armGeo.dispose();
  }

  const yokeHubGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.020 * S, 0.010 * S],
    [0.018 * S, 0.022 * S],
    [0.013 * S, 0.028 * S],
    [0, 0.028 * S]
  ], latheSeg);
  const yokeHubMesh = markNamedPart(makeMesh('sprinkler_yoke_hub', yokeHubGeo, matBody));
  yokeHubMesh.position.set(0, L.yokeBotY - 0.004 * S, 0);
  animGroup.add(yokeHubMesh);
  yokeHubGeo.dispose();

  const compScrewGeo = makeLatheProfile([
    [0, 0],
    [0.007 * S, 0.004 * S],
    [0.010 * S, 0.012 * S],
    [0.008 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 12);
  const compScrew = markNamedPart(makeMesh('sprinkler_compression_screw', compScrewGeo, matGasket));
  compScrew.position.set(0, L.deflectorY - 0.014 * S, 0);
  animGroup.add(compScrew);
  compScrewGeo.dispose();

  // 5. Frangible Glass Thermal Bulb (Caps + Glowing Liquid Core + Clear Glass Shell)
  const bulbTopY = L.bossBotY - 0.004 * S;
  const bulbBotY = L.yokeBotY + 0.022 * S;
  const bulbSpan = Math.max(0.060 * S, bulbTopY - bulbBotY);
  const bulbCapGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0],
    [0.013 * S, 0.008 * S],
    [0.009 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 12);
  const bulbCapTop = makeMesh('sprinkler_bulb_cap_top', bulbCapGeo, matBody);
  bulbCapTop.position.set(0, bulbTopY - 0.010 * S, 0);
  animGroup.add(bulbCapTop);

  const bulbCapBot = makeMesh('sprinkler_bulb_cap_bot', bulbCapGeo, matBody);
  bulbCapBot.position.set(0, bulbBotY - 0.004 * S, 0);
  animGroup.add(bulbCapBot);
  bulbCapGeo.dispose();

  const bulbCoreGeo = makeLatheProfile([
    [0, 0],
    [0.0075 * S, 0.006 * S],
    [0.0095 * S, bulbSpan * 0.35],
    [0.0095 * S, bulbSpan * 0.70],
    [0.0070 * S, bulbSpan - 0.006 * S],
    [0, bulbSpan]
  ], 14);
  const bulbCore = markNamedPart(makeMesh('sprinkler_thermal_liquid', bulbCoreGeo, matBulbCore, false));
  bulbCore.position.set(0, bulbBotY, 0);
  animGroup.add(bulbCore);
  bulbCoreGeo.dispose();

  const bulbGlassGeo = makeLatheProfile([
    [0, 0],
    [0.0105 * S, 0.006 * S],
    [0.0145 * S, bulbSpan * 0.25],
    [0.0145 * S, bulbSpan * 0.75],
    [0.0105 * S, bulbSpan - 0.006 * S],
    [0, bulbSpan]
  ], 16);
  const bulbGlass = markNamedPart(makeMesh('sprinkler_thermal_glass', bulbGlassGeo, matBulbGlass, false));
  bulbGlass.position.set(0, bulbBotY, 0);
  animGroup.add(bulbGlass);
  bulbGlassGeo.dispose();

  // 6. Serrated Starburst Deflector Disc & Splitter Cone
  const cogPts = makeCogPoints(12, L.rDeflector, L.rDeflector * 0.72, 0.44);
  const deflectorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.010 * S, 0.003 * S, {
    axis: 'y',
    bevelSegments: 2
  }));
  const deflectorMesh = markNamedPart(makeMesh('sprinkler_deflector_disc', deflectorGeo, matBody));
  deflectorMesh.position.set(0, L.deflectorY, 0);
  animGroup.add(deflectorMesh);
  deflectorGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rDeflector * 0.42, 0],
    [L.rDeflector * 0.22, 0.014 * S],
    [0.004 * S, 0.022 * S],
    [0, 0.024 * S]
  ], 16);
  const coneMesh = markNamedPart(makeMesh('sprinkler_deflector_cone', coneGeo, matBody));
  coneMesh.position.set(0, L.deflectorY + 0.003 * S, 0);
  animGroup.add(coneMesh);
  coneGeo.dispose();

  // 7. Optional Protective Wire Guard Cage
  if (hasWireGuard) {
    const wireSeg = lodSeg(22, 14);
    const rWire = 0.0048 * S;
    const cageTopY = L.escutcheonY - 0.006 * S;
    const cageMidY = (L.yokeTopY + L.deflectorY) * 0.52;

    const ringTopGeo = new THREE.TorusGeometry(L.rCageTop, rWire * 1.25, 8, wireSeg);
    const ringTop = markNamedPart(makeMesh('sprinkler_cage_ring_top', ringTopGeo, matCage));
    ringTop.rotation.x = Math.PI * 0.5;
    ringTop.position.set(0, cageTopY, 0);
    animGroup.add(ringTop);
    ringTopGeo.dispose();

    const ringMidGeo = new THREE.TorusGeometry(L.rCageMid, rWire, 8, wireSeg);
    const ringMid = makeMesh('sprinkler_cage_ring_mid', ringMidGeo, matCage);
    ringMid.rotation.x = Math.PI * 0.5;
    ringMid.position.set(0, cageMidY, 0);
    animGroup.add(ringMid);
    ringMidGeo.dispose();

    const ringBotGeo = new THREE.TorusGeometry(L.rCageBot, rWire * 1.1, 8, wireSeg);
    const ringBot = makeMesh('sprinkler_cage_ring_bot', ringBotGeo, matCage);
    ringBot.rotation.x = Math.PI * 0.5;
    ringBot.position.set(0, L.cageBotY, 0);
    animGroup.add(ringBot);
    ringBotGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * L.rCageTop, cageTopY + 0.006 * S, sa * L.rCageTop],
        [ca * (L.rCageMid * 1.02), cageMidY + 0.025 * S, sa * (L.rCageMid * 1.02)],
        [ca * L.rCageMid, cageMidY - 0.022 * S, sa * L.rCageMid],
        [ca * L.rCageBot, L.cageBotY, sa * L.rCageBot],
        [ca * (L.rCageBot * 0.35), L.cageBotY - 0.004 * S, sa * (L.rCageBot * 0.35)]
      ];
      const ribGeo = makeTaperedTube(ribPts, rWire, lodSeg(12, 8), 8);
      const ribMesh = makeMesh(`sprinkler_cage_rib_${i + 1}`, ribGeo, matCage);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.022 * S, 0.026 * S, 0.004 * S, 1, 2.5));
    for (const [cIdx, sgn] of [[1, 1], [2, -1]]) {
      const clip = makeMesh(`sprinkler_cage_clip_${cIdx}`, clipGeo, matGasket);
      clip.position.set(sgn * L.rCageTop, cageTopY + 0.006 * S, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();
  }

  // 8. Optional Industrial Ceiling Riser T-Manifold, Shutoff Valve & Pressure Gauge
  if (hasRiserManifold) {
    const pipeLen = 0.26 * S;
    const teeGeo = makeLatheProfile([
      [0, -pipeLen * 0.5],
      [L.rManifold, -pipeLen * 0.5],
      [L.rManifold, -0.042 * S],
      [L.rManifold * 1.24, -0.036 * S],
      [L.rManifold * 1.24, 0.036 * S],
      [L.rManifold, 0.042 * S],
      [L.rManifold, pipeLen * 0.5],
      [0, pipeLen * 0.5]
    ], latheSeg);
    const teeMesh = markNamedPart(makeMesh('sprinkler_manifold_tee', teeGeo, matGasket));
    teeMesh.rotation.z = -Math.PI * 0.5;
    teeMesh.position.set(0, L.manifoldY, 0);
    animGroup.add(teeMesh);
    teeGeo.dispose();

    const endFlangeGeo = makeLatheProfile([
      [0, 0],
      [L.rManifold * 1.55, 0],
      [L.rManifold * 1.55, 0.018 * S],
      [L.rManifold * 1.28, 0.022 * S],
      [0, 0.022 * S]
    ], latheSeg);
    for (const [fTag, sgn] of [['l', 1], ['r', -1]]) {
      const fl = makeMesh(`sprinkler_manifold_flange_${fTag}`, endFlangeGeo, matBody);
      fl.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      fl.position.set(sgn * (pipeLen * 0.5 - 0.012 * S), L.manifoldY, 0);
      animGroup.add(fl);
    }
    endFlangeGeo.dispose();

    // Shutoff Valve Handwheel on +X side
    const valveX = pipeLen * 0.28;
    const stemGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.014 * S, 0.032 * S],
      [0.010 * S, 0.056 * S],
      [0, 0.058 * S]
    ], 12);
    const stemMesh = makeMesh('sprinkler_valve_stem', stemGeo, matBody);
    stemMesh.position.set(valveX, L.manifoldY + L.rManifold * 0.72, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const rWheel = 0.044 * S;
    const wheelY = L.manifoldY + L.rManifold * 0.72 + 0.052 * S;
    const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.0075 * S, 8, lodSeg(18, 12));
    const wheelRim = markNamedPart(makeMesh('sprinkler_valve_wheel', wheelRimGeo, matValve));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.set(valveX, wheelY, 0);
    animGroup.add(wheelRim);
    wheelRimGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI * 0.5;
      makeStrutBetween(
        `sprinkler_valve_spoke_${i + 1}`,
        [valveX, wheelY, 0],
        [valveX + Math.cos(a) * rWheel, wheelY, Math.sin(a) * rWheel],
        0.0045 * S,
        matValve,
        { parent: animGroup, embed: 0.004 * S }
      );
    }

    // Pressure Gauge facing +Z on -X side
    const gaugeX = -pipeLen * 0.26;
    const gaugeZ = L.rManifold + 0.018 * S;
    const rGauge = 0.030 * S;
    const gaugeGeo = makeLatheProfile([
      [0, 0],
      [rGauge * 0.45, 0],
      [rGauge * 0.45, 0.010 * S],
      [rGauge, 0.014 * S],
      [rGauge, 0.030 * S],
      [rGauge * 0.88, 0.034 * S],
      [0, 0.034 * S]
    ], 18);
    const gaugeMesh = markNamedPart(makeMesh('sprinkler_pressure_gauge', gaugeGeo, matBody));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(gaugeX, L.manifoldY, gaugeZ - 0.014 * S);
    animGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_sprinkler_gauge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F5EE';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#2B303A';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E0483E';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 1.65, Math.PI * 2.15);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.68, h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1C2026';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', w * 0.5, h * 0.74, w * 0.50);
    }, { width: 128, height: 128, clipCircle: true, roughness: 0.22, metalness: 0.08 });
    mountSurfaceDecal('sprinkler_gauge_dial', gaugeMesh, matGaugeDecal, [rGauge * 1.68, rGauge * 1.68], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  addSocket('vfx_emitter', animGroup, [0, L.deflectorY - 0.012 * S, 0], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });
  addSocket('pipe_inlet', animGroup, [0, hasRiserManifold ? L.manifoldY + L.rManifold : L.riserTopY, 0], [0, 0, 0], {
    accepts: ['pipe_port']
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