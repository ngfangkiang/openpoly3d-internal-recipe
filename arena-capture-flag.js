// Asset: arena_capture_flag | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Stepped octagonal capture dais, telescoping steel mast with prismatic hoist,
// skinned waving cloth banner, asymmetric halyard cleat, and optional gyro beacon core.

export const meta = {
  id: 'arena_capture_flag',
  name: 'Arena Capture Flag',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'capture_objective', 'team_signifier', 'customizable_colorway'],
  sceneTags: ['arena', 'flag', 'capture', 'objective', 'trigger', 'gameplay', 'banner', 'beacon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial crown mount for attaching status halos, team crests, or beacon VFX',
    interior_socket: 'Center of upper capture dais for ground capture aura or pickup props',
    slot_1: 'Front-left plinth deck bay for small props or capture progress nodes',
    slot_2: 'Front-right plinth deck bay for small props or capture progress nodes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_defender',
      options: ['cobalt_defender', 'crimson_raider', 'emerald_vanguard', 'gold_neutral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.1,
      max: 3.6,
      step: 0.1
    },
    hasCaptureBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    captureState: {
      type: 'number',
      group: 'state',
      default: 0.85,
      min: 0.0,
      max: 1.0,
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
      label: 'Cobalt Defender Flag',
      values: { colorway: 'cobalt_defender', accentColor: '', poleHeight: 2.8, hasCaptureBeacon: true, captureState: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Field Banner',
      values: { colorway: 'emerald_vanguard', accentColor: '', poleHeight: 2.1, hasCaptureBeacon: false, captureState: 0.25, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Standard',
      values: { colorway: 'crimson_raider', accentColor: '', poleHeight: 3.6, hasCaptureBeacon: true, captureState: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Beacon',
      values: { colorway: 'cobalt_defender', accentColor: '#00E5FF', poleHeight: 2.9, hasCaptureBeacon: true, captureState: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Neutral Contested Mast',
      values: { colorway: 'gold_neutral', accentColor: '#FF9E2C', poleHeight: 3.1, hasCaptureBeacon: false, captureState: 0.5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'arena_capture_pad',
    'arena_spawn_beacon',
    'arena_health_pedestal',
    'arena_barrier_wall'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, registerJoint,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_defender', 'crimson_raider', 'emerald_vanguard', 'gold_neutral'], 'cobalt_defender');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 2.1, 3.6, 2.8);
  const hasCaptureBeacon = options.hasCaptureBeacon !== undefined ? Boolean(options.hasCaptureBeacon) : true;
  const captureState = clamp(options.captureState, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, hasCaptureBeacon, captureState, nightMode, scale: scaleVal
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
    cobalt_defender:  { stone: '#6E7784', cloth: '#2F6FD6', trim: '#D4A24C', iron: '#3A414A', steel: '#B8C4D0', glow: '#00E5FF', code: 'DEF' },
    crimson_raider:   { stone: '#6A656E', cloth: '#C93B4B', trim: '#D9A443', iron: '#38343C', steel: '#C0C8D2', glow: '#FF3B6B', code: 'ATK' },
    emerald_vanguard: { stone: '#64756E', cloth: '#3B8C5A', trim: '#CFA34A', iron: '#35403B', steel: '#B5C4BE', glow: '#39FF88', code: 'VAN' },
    gold_neutral:     { stone: '#7A7972', cloth: '#D4A24C', trim: '#E5BE67', iron: '#43403A', steel: '#C4C2BA', glow: '#FF9E2C', code: 'CTF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_defender;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBaseLower = 0.62 * S;
  const baseLowerH = 0.11 * S;
  const rBaseUpper = 0.45 * S;
  const baseUpperH = 0.10 * S;
  const plinthTopY = baseLowerH + baseUpperH;
  const collarH = 0.30 * S;
  const poleTopY = poleHeight * S;
  const rPoleBot = 0.044 * S;
  const rPoleTop = 0.028 * S;
  const flagW = 0.96 * S;
  const flagH = 0.62 * S;
  const hoistMinY = plinthTopY + collarH + flagH + 0.16 * S;
  const hoistMaxY = Math.max(hoistMinY + 0.18 * S, poleTopY - 0.14 * S);
  const hoistTravel = hoistMaxY - hoistMinY;
  const rGyro = 0.19 * S;
  const rCore = 0.088 * S;

  const L = strictLayout({
    S, rBaseLower, baseLowerH, rBaseUpper, baseUpperH, plinthTopY,
    collarH, poleTopY, rPoleBot, rPoleTop, flagW, flagH,
    hoistMinY, hoistMaxY, hoistTravel, rGyro, rCore,
    hasCaptureBeacon: hasCaptureBeacon ? 1 : 0,
    captureState
  });

  const matStone = makeMat('mat_flag_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_flag_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_flag_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_flag_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCloth = makeMat('mat_flag_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.78,
    metalness: 0.02,
    side: THREE.DoubleSide,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matRope = makeMat('mat_flag_rope', 'wood_natural', {
    color: '#B89B6E',
    roughness: 0.84,
    metalness: 0.0,
    microTexture: true,
    microKind: 'woven_basket'
  });
  const dayCoreIntensity = 0.22 + L.captureState * 0.28;
  const nightCoreIntensity = 1.15 + L.captureState * 0.45;
  const matCore = makeMat('mat_flag_core', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: glowHex,
    emissiveIntensity: nightMode ? nightCoreIntensity : dayCoreIntensity,
    dayEmissive: glowHex,
    dayEmissiveIntensity: dayCoreIntensity,
    nightEmissive: glowHex,
    nightEmissiveIntensity: nightCoreIntensity,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_defender;
    const gHex = rHex(applied.accentColor, p.glow);
    const cState = typeof applied.captureState === 'number' ? applied.captureState : L.captureState;
    if (matByName.mat_flag_stone) matByName.mat_flag_stone.color.set(p.stone);
    if (matByName.mat_flag_iron) matByName.mat_flag_iron.color.set(p.iron);
    if (matByName.mat_flag_steel) matByName.mat_flag_steel.color.set(p.steel);
    if (matByName.mat_flag_brass) matByName.mat_flag_brass.color.set(p.trim);
    if (matByName.mat_flag_cloth) matByName.mat_flag_cloth.color.set(p.cloth);
    if (matByName.mat_flag_core) {
      matByName.mat_flag_core.color.set(gHex);
      setDayEmissive(matByName.mat_flag_core, gHex, 0.22 + cState * 0.28);
      setNightEmissive(matByName.mat_flag_core, gHex, 1.15 + cState * 0.45);
    }
  });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const lowerOctGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rBaseLower), L.baseLowerH, 0.016 * S,
    { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const lowerPlinth = markNamedPart(makeMesh('plinth_lower', lowerOctGeo, matStone));
  lowerPlinth.position.set(0, L.baseLowerH * 0.5, 0);
  plinthGroup.add(lowerPlinth);
  lowerOctGeo.dispose();

  const upperOctGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rBaseUpper), L.baseUpperH, 0.014 * S,
    { axis: 'y', cornerRadius: 0.02 * S, bevelSegments: 2 }
  ));
  const upperPlinth = markNamedPart(makeMesh('plinth_upper', upperOctGeo, matStone));
  upperPlinth.position.set(0, L.baseLowerH + L.baseUpperH * 0.5, 0);
  plinthGroup.add(upperPlinth);
  upperOctGeo.dispose();

  const trimRingGeo = new THREE.TorusGeometry(L.rBaseUpper * 0.86, 0.018 * S, 10, 24);
  const trimRing = markNamedPart(makeMesh('plinth_trim_ring', trimRingGeo, matBrass));
  trimRing.rotation.x = Math.PI / 2;
  trimRing.position.set(0, L.plinthTopY + 0.004 * S, 0);
  plinthGroup.add(trimRing);
  trimRingGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rBaseUpper * 0.72, 0.012 * S, 8, 24);
  const glowRing = markNamedPart(makeMesh('plinth_capture_ring', glowRingGeo, matCore, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.plinthTopY + 0.005 * S, 0);
  plinthGroup.add(glowRing);
  glowRingGeo.dispose();

  const buttressGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.22 * S, 0.22 * S, 0.012 * S, 2, 2.4, 0.72));
  const boltGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const bx = Math.cos(ang) * (L.rBaseUpper * 0.62);
    const bz = Math.sin(ang) * (L.rBaseUpper * 0.62);
    const buttress = makeMesh(`plinth_buttress_${i + 1}`, buttressGeo, matIron);
    buttress.position.set(bx, L.plinthTopY + 0.09 * S, bz);
    buttress.rotation.y = -ang + Math.PI / 2;
    plinthGroup.add(buttress);

    const bolt = makeMesh(`plinth_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rBaseLower * 0.82), L.baseLowerH + 0.008 * S, Math.sin(ang) * (L.rBaseLower * 0.82));
    plinthGroup.add(bolt);
  }
  buttressGeo.dispose();
  boltGeo.dispose();

  const matEmblemDecal = makeCanvasDecal('mat_flag_emblem_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#232832';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.cloth;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.18);
    ctx2d.lineTo(w * 0.74, h * 0.54);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.lineTo(w * 0.26, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.code, w * 0.5, h * 0.52, w * 0.56);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.20, clipCircle: true });

  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.045 * S, 0.012 * S, 2, 2.3));
  for (const [tag, sz, faceName] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const boss = makeMesh(`plinth_boss_${tag}`, bossGeo, matBrass);
    boss.position.set(0, L.baseLowerH + L.baseUpperH * 0.48, sz * (L.rBaseUpper * 0.92));
    plinthGroup.add(boss);
    mountSurfaceDecal(`plinth_emblem_${tag}`, boss, matEmblemDecal, [0.125 * S, 0.125 * S], {
      face: faceName,
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: plinthGroup
    });
  }
  bossGeo.dispose();

  const mastGroup = makeGroup('mast_group');
  animGroup.add(mastGroup);

  const collarGeo = makeLatheProfile([
    [0, 0],
    [0.18 * S, 0],
    [0.17 * S, 0.04 * S],
    [0.13 * S, 0.08 * S],
    [0.11 * S, 0.20 * S],
    [0.085 * S, 0.26 * S],
    [0.072 * S, L.collarH],
    [0, L.collarH]
  ], 16);
  const mastCollar = markNamedPart(makeMesh('mast_base_collar', collarGeo, matIron));
  mastCollar.position.set(0, L.plinthTopY - 0.015 * S, 0);
  mastGroup.add(mastCollar);
  collarGeo.dispose();

  const poleStartY = L.plinthTopY + L.collarH - 0.04 * S;
  const poleLen = L.poleTopY - poleStartY;
  const poleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot, 0],
    [L.rPoleBot * 0.94, poleLen * 0.35],
    [L.rPoleTop * 1.08, poleLen * 0.72],
    [L.rPoleTop, poleLen],
    [0, poleLen]
  ], 16);
  const mastPole = markNamedPart(makeMesh('mast_pole', poleGeo, matSteel));
  mastPole.position.set(0, poleStartY, 0);
  mastGroup.add(mastPole);
  poleGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.24, 0],
    [L.rPoleBot * 1.32, 0.018 * S],
    [L.rPoleBot * 1.24, 0.036 * S],
    [0, 0.036 * S]
  ], 14);
  for (const [kIdx, frac] of [[1, 0.16], [2, 0.48], [3, 0.82]]) {
    const knuckle = makeMesh(`mast_knuckle_${kIdx}`, knuckleGeo, matBrass);
    knuckle.position.set(0, poleStartY + poleLen * frac, 0);
    mastGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const cleatY = L.plinthTopY + L.collarH + 0.42 * S;
  const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.018 * S, -0.08 * S], [0.022 * S, -0.065 * S], [0.022 * S, 0.065 * S], [-0.018 * S, 0.08 * S]],
    0.036 * S, 0.005 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const halyardCleat = markNamedPart(makeMesh('mast_halyard_cleat', cleatGeo, matBrass));
  halyardCleat.position.set(-(L.rPoleBot + 0.014 * S), cleatY, 0);
  mastGroup.add(halyardCleat);
  cleatGeo.dispose();

  const ropeLoopGeo = makeTaperedTube([
    [-(L.rPoleBot + 0.024 * S), cleatY + 0.055 * S, 0.018 * S],
    [-(L.rPoleBot + 0.032 * S), cleatY, 0.026 * S],
    [-(L.rPoleBot + 0.026 * S), cleatY - 0.062 * S, 0.012 * S],
    [-(L.rPoleBot + 0.026 * S), cleatY - 0.062 * S, -0.016 * S],
    [-(L.rPoleBot + 0.032 * S), cleatY, -0.024 * S],
    [-(L.rPoleBot + 0.024 * S), cleatY + 0.055 * S, -0.018 * S]
  ], 0.009 * S, 18, 8, { closed: true });
  const ropeCoil = markNamedPart(makeMesh('mast_halyard_coil', ropeLoopGeo, matRope));
  mastGroup.add(ropeCoil);
  ropeLoopGeo.dispose();

  const halyardCord = makeStrutBetween(
    'mast_halyard_line',
    [-(L.rPoleBot + 0.022 * S), cleatY + 0.04 * S, 0],
    [-(L.rPoleTop + 0.018 * S), L.poleTopY - 0.05 * S, 0],
    0.006 * S,
    matRope,
    { embed: 0.012 * S, radialSeg: 6, parent: mastGroup }
  );
  markNamedPart(halyardCord);

  const finialGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleTop * 1.45, 0],
    [L.rPoleTop * 1.85, 0.035 * S],
    [L.rPoleTop * 1.15, 0.08 * S],
    [L.rPoleTop * 1.65, 0.13 * S],
    [L.rPoleTop * 0.45, 0.22 * S],
    [0, 0.26 * S]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('mast_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.poleTopY - 0.015 * S, 0);
  mastGroup.add(finialMesh);
  finialGeo.dispose();

  const hoistPivot = markNamedPart(mountPivotAtLocal('hoist_pivot', animGroup, [0, L.hoistMinY, 0], {
    role: 'flag_hoist',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.hoistTravel] },
    defaultOpenRatio: L.captureState
  }));
  const hoistOffset = makeOffsetGroup(hoistPivot, 'hoist_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, L.hoistTravel * L.captureState, 0]
  });

  const slideCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPoleBot * 1.38, 0],
    [L.rPoleBot * 1.48, 0.028 * S],
    [L.rPoleBot * 1.38, 0.056 * S],
    [0, 0.056 * S]
  ], 14);
  const topHoistCollar = markNamedPart(makeMesh('hoist_collar_top', slideCollarGeo, matBrass));
  topHoistCollar.position.set(0, -0.028 * S, 0);
  hoistOffset.add(topHoistCollar);

  const botHoistCollar = markNamedPart(makeMesh('hoist_collar_bot', slideCollarGeo, matBrass));
  botHoistCollar.position.set(0, -L.flagH - 0.028 * S, 0);
  hoistOffset.add(botHoistCollar);
  slideCollarGeo.dispose();

  const crossbar = makeStrutBetween(
    'flag_crossbar',
    [L.rPoleTop * 0.5, 0, 0],
    [L.rPoleTop + L.flagW + 0.05 * S, 0, 0],
    [0.016 * S, 0.013 * S],
    matBrass,
    { embed: 0.015 * S, radialSeg: 10, parent: hoistOffset }
  );
  markNamedPart(crossbar);

  const crossbarTipGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
  const crossbarTip = makeMesh('flag_crossbar_tip', crossbarTipGeo, matBrass);
  crossbarTip.position.set(L.rPoleTop + L.flagW + 0.055 * S, 0, 0);
  hoistOffset.add(crossbarTip);
  crossbarTipGeo.dispose();

  makeStrutBetween(
    'flag_crossbar_brace',
    [L.rPoleBot * 0.9, -0.22 * S, 0],
    [L.rPoleTop + 0.24 * S, -0.008 * S, 0],
    0.010 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: hoistOffset }
  );

  const flagGeo = makeSubdividedSheet(L.flagW, L.flagH, 0.012 * S, {
    segX: 14,
    segY: 8,
    topWidthRatio: 1.0,
    bottomWidthRatio: 0.90,
    curveZ: 0.065 * S,
    pleatAmp: 0.024 * S,
    pleatCount: 2.5,
    centered: false
  });
  flagGeo.computeBoundingBox();
  const fbb = flagGeo.boundingBox;
  flagGeo.translate(-fbb.min.x + L.rPoleTop * 0.75, -fbb.max.y - 0.008 * S, 0);

  const flagRig = bindAutoSkinByAxis('flag_banner', flagGeo, matCloth, {
    boneCount: 4,
    bonePrefix: 'flag',
    axis: 'x',
    pinRoot: true,
    parent: hoistOffset,
    shadow: true
  });
  flagRig.mesh.receiveShadow = false;
  markNamedPart(flagRig.mesh);
  flagGeo.dispose();

  for (let i = 0; i < flagRig.bones.length; i++) {
    registerJoint(flagRig.bones[i], {
      role: 'cloth_chain',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['y', 'z'],
      limitsDeg: { y: [-28, 28], z: [-14, 14] }
    });
  }

  const crestMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.065 * S, 0.055 * S], [0.065 * S, 0.055 * S], [0.055 * S, -0.045 * S], [0, -0.088 * S], [-0.055 * S, -0.045 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const crestMedallion = markNamedPart(makeMesh('hoist_crest_shield', crestMedallionGeo, matBrass));
  crestMedallion.position.set(L.rPoleBot * 1.18, -0.04 * S, L.rPoleBot * 1.15);
  hoistOffset.add(crestMedallion);
  crestMedallionGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const crestGem = makeMesh('hoist_crest_gem', crestGemGeo, matCore, false);
  crestGem.position.set(L.rPoleBot * 1.18, -0.036 * S, L.rPoleBot * 1.15 + 0.020 * S);
  hoistOffset.add(crestGem);
  crestGemGeo.dispose();

  if (hasCaptureBeacon) {
    const pylonBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.24 * S, 0.072 * S, 0.012 * S, 2, 2.3, 0.78));
    const pylonGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2;
      const px = Math.cos(ang) * (L.rBaseLower * 0.80);
      const pz = Math.sin(ang) * (L.rBaseLower * 0.80);
      const pylon = makeMesh(`beacon_pylon_${i + 1}`, pylonBodyGeo, matIron);
      pylon.position.set(px, L.baseLowerH + 0.11 * S, pz);
      pylon.rotation.y = -ang;
      plinthGroup.add(pylon);

      const pGem = makeMesh(`beacon_pylon_gem_${i + 1}`, pylonGemGeo, matCore, false);
      pGem.position.set(px, L.baseLowerH + 0.24 * S, pz);
      plinthGroup.add(pGem);

      makeStrutBetween(
        `beacon_conduit_${i + 1}`,
        [px * 0.92, L.baseLowerH + 0.08 * S, pz * 0.92],
        [Math.cos(ang) * (L.rBaseUpper * 0.85), L.plinthTopY - 0.02 * S, Math.sin(ang) * (L.rBaseUpper * 0.85)],
        0.012 * S,
        matBrass,
        { embed: 0.015 * S, radialSeg: 8, parent: plinthGroup }
      );
    }
    pylonBodyGeo.dispose();
    pylonGemGeo.dispose();

    const beaconCenterY = L.poleTopY + 0.36 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `beacon_cradle_prong_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.024 * S, L.poleTopY + 0.14 * S, 0],
        [sx * (L.rGyro + 0.018 * S), beaconCenterY, 0],
        0.012 * S,
        matBrass,
        { embed: 0.015 * S, radialSeg: 8, parent: mastGroup }
      );
    }

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, beaconCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.8 }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
    coreGeo.scale(0.82, 1.42, 0.82);
    const coreMesh = markNamedPart(makeMesh('beacon_core_crystal', coreGeo, matCore, false));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const gyroPivot = markNamedPart(mountPivotAtLocal('beacon_ring_pivot', animGroup, [0, beaconCenterY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gyroGeo = new THREE.TorusGeometry(L.rGyro, 0.014 * S, 10, 24);
    const gyroMesh = markNamedPart(makeMesh('beacon_gyro_ring', gyroGeo, matBrass));
    gyroPivot.add(gyroMesh);
    gyroGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const sa = (sIdx / 4) * Math.PI * 2;
      const stud = makeMesh(`beacon_gyro_stud_${sIdx + 1}`, studGeo, matIron);
      stud.position.set(Math.cos(sa) * L.rGyro, Math.sin(sa) * L.rGyro, 0);
      gyroPivot.add(stud);
    }
    studGeo.dispose();
  }

  const topSocketY = hasCaptureBeacon ? L.poleTopY + 0.58 * S : L.poleTopY + 0.25 * S;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.plinthTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBaseUpper * 0.45, L.plinthTopY + 0.01 * S, L.rBaseUpper * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.rBaseUpper * 0.45, L.plinthTopY + 0.01 * S, L.rBaseUpper * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_flag_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(mastGroup, {
    name: 'col_flag_mast',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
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