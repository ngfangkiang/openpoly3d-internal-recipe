// Asset: park_drinking_fountain | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron park drinking fountain with hollow basin, push-lever valve, optional pet bowl & bottle filler.
export const meta = {
  id: 'park_drinking_fountain',
  name: 'Park Drinking Fountain',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_prop', 'water_source', 'customizable_colorway'],
  sceneTags: ['park', 'fountain', 'drinking', 'outdoor', 'water', 'trail', 'campground', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the upper drinking basin for water splash VFX or small pickups',
    cup_slot: 'Bottle or cup resting point on the basin rim or bottle-filler drip tray',
    slot_1: 'Bubbler nozzle tip emitter anchor for flowing water or mist VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'park_green',
      options: ['park_green', 'terracotta_stone', 'slate_steel']
    },
    fountainHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.98,
      min: 0.85,
      max: 1.15,
      step: 0.05
    },
    hasPetBowl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBottleFiller: {
      type: 'boolean',
      group: 'structure',
      default: false
    },
    valveOpen: {
      type: 'number',
      group: 'state',
      default: 0.4,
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
      label: 'Heritage Park Fountain',
      values: { colorway: 'park_green', fountainHeight: 0.98, hasPetBowl: true, hasBottleFiller: false, valveOpen: 0.4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trail Post',
      values: { colorway: 'terracotta_stone', fountainHeight: 0.85, hasPetBowl: false, hasBottleFiller: false, valveOpen: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Full Hydration Station',
      values: { colorway: 'slate_steel', fountainHeight: 1.12, hasPetBowl: true, hasBottleFiller: true, valveOpen: 0.8, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Park Glow',
      values: { colorway: 'park_green', fountainHeight: 1.0, hasPetBowl: true, hasBottleFiller: true, valveOpen: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Bottle Filler Post',
      values: { colorway: 'terracotta_stone', fountainHeight: 1.05, hasPetBowl: false, hasBottleFiller: true, valveOpen: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_park_bench',
    'park_trash_bin',
    'trailhead_signpost',
    'cast_iron_park_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['park_green', 'terracotta_stone', 'slate_steel'], 'park_green');
  const fountainHeight = clamp(options.fountainHeight, 0.85, 1.15, 0.98);
  const hasPetBowl = options.hasPetBowl !== undefined ? Boolean(options.hasPetBowl) : true;
  const hasBottleFiller = options.hasBottleFiller !== undefined ? Boolean(options.hasBottleFiller) : false;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, fountainHeight, hasPetBowl, hasBottleFiller, valveOpen, nightMode, scale: scaleVal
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
    park_green:       { body: '#2F6F4E', trim: '#224536', stone: '#8B9096', brass: '#D4A24C', water: '#7AD7F0', led: '#00E5FF', badgeBg: '#1D4230' },
    terracotta_stone: { body: '#A85B43', trim: '#5B392E', stone: '#9B8E80', brass: '#C99646', water: '#82DCF2', led: '#FF9E2C', badgeBg: '#4A2B20' },
    slate_steel:      { body: '#4C5B6B', trim: '#2E3742', stone: '#7C848E', brass: '#C4CDD6', water: '#88E0F8', led: '#00E5FF', badgeBg: '#26303B' }
  };
  const pal = PALETTES[colorway] || PALETTES.park_green;

  const S = scaleVal;
  const plinthH = 0.072 * S;
  const rPlinth = 0.245 * S;
  const rFlange = 0.178 * S;
  const basinH = 0.145 * S;
  const rBasinOuter = 0.228 * S;
  const rBasinInner = 0.188 * S;
  const totalBasinTopY = fountainHeight * S;
  const basinY = totalBasinTopY - basinH;
  const colH = Math.max(0.45 * S, basinY - plinthH + 0.025 * S);
  const rColBot = 0.145 * S;
  const rColMid = 0.106 * S;
  const rColTop = 0.136 * S;
  const petCenterX = rColBot + 0.21 * S;
  const rPetOuter = 0.152 * S;
  const rPetInner = 0.122 * S;
  const petBowlH = 0.092 * S;
  const petBowlY = plinthH + 0.048 * S;
  const towerW = 0.24 * S;
  const towerH = 0.50 * S;
  const towerD = 0.165 * S;
  const towerZ = -rBasinOuter * 0.62 - towerD * 0.42;
  const towerBaseY = basinY - 0.03 * S;

  const L = strictLayout({
    S, plinthH, rPlinth, rFlange, basinH, rBasinOuter, rBasinInner,
    totalBasinTopY, basinY, colH, rColBot, rColMid, rColTop,
    petCenterX, rPetOuter, rPetInner, petBowlH, petBowlY,
    towerW, towerH, towerD, towerZ, towerBaseY,
    hasPetBowl, hasBottleFiller
  });

  const matStone = makeMat('mat_fountain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matBody = makeMat('mat_fountain_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.16, microKind: 'metal', aoMode: 'warm'
  });
  const matTrim = makeMat('mat_fountain_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.24, microKind: 'metal'
  });
  const matBrass = makeMat('mat_fountain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWater = makeMat('mat_fountain_water', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_fountain_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.35
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.park_green;
    if (matByName.mat_fountain_stone) matByName.mat_fountain_stone.color.set(p.stone);
    if (matByName.mat_fountain_body) matByName.mat_fountain_body.color.set(p.body);
    if (matByName.mat_fountain_trim) matByName.mat_fountain_trim.color.set(p.trim);
    if (matByName.mat_fountain_brass) matByName.mat_fountain_brass.color.set(p.brass);
    if (matByName.mat_fountain_water) matByName.mat_fountain_water.color.set(p.water);
    if (matByName.mat_fountain_led) {
      matByName.mat_fountain_led.color.set(p.led);
      setDayEmissive(matByName.mat_fountain_led, p.led, 0.16);
      setNightEmissive(matByName.mat_fountain_led, p.led, 1.35);
    }
  });

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.56],
    [L.rPlinth * 0.92, L.plinthH * 0.84],
    [L.rPlinth * 0.84, L.plinthH],
    [0, L.plinthH]
  ], 16);
  const plinthMesh = markNamedPart(makeMesh('fountain_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rFlange, 0],
    [L.rFlange, 0.018 * S],
    [L.rFlange * 0.88, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const flangeMesh = markNamedPart(makeMesh('fountain_flange_ring', flangeGeo, matTrim));
  flangeMesh.position.y = L.plinthH - 0.004 * S;
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.020 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`fountain_anchor_bolt_${i + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rFlange * 0.86), L.plinthH + 0.018 * S, Math.sin(ang) * (L.rFlange * 0.86));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const pedGeo = makeLatheProfile([
    [0, 0],
    [L.rColBot, 0],
    [L.rColBot * 0.96, L.colH * 0.12],
    [L.rColMid * 1.08, L.colH * 0.26],
    [L.rColMid, L.colH * 0.50],
    [L.rColMid * 1.12, L.colH * 0.72],
    [L.rColTop * 0.94, L.colH * 0.86],
    [L.rColTop, L.colH],
    [0, L.colH]
  ], 18);
  const pedMesh = markNamedPart(makeMesh('fountain_pedestal', pedGeo, matBody));
  pedMesh.position.y = L.plinthH + 0.012 * S;
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const midCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rColMid * 1.18, 0],
    [L.rColMid * 1.24, 0.018 * S],
    [L.rColMid * 1.18, 0.036 * S],
    [0, 0.036 * S]
  ], 18);
  const midCollar = makeMesh('fountain_mid_collar', midCollarGeo, matTrim);
  midCollar.position.y = L.plinthH + L.colH * 0.52;
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.195 * S, 0.028 * S, 0.008 * S, 1, 2.5));
  const rearHatch = markNamedPart(makeMesh('fountain_rear_hatch', hatchGeo, matTrim));
  rearHatch.position.set(0, L.plinthH + L.colH * 0.34, -L.rColMid - 0.006 * S);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  const smallBoltGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [idx, sx, sy] of [[1, -1, -1], [2, 1, -1], [3, -1, 1], [4, 1, 1]]) {
    const hb = makeMesh(`fountain_hatch_bolt_${idx}`, smallBoltGeo, matBrass);
    hb.position.set(sx * 0.038 * S, L.plinthH + L.colH * 0.34 + sy * 0.072 * S, -L.rColMid - 0.020 * S);
    animGroup.add(hb);
  }
  smallBoltGeo.dispose();

  const supplyPipeGeo = makeTaperedTube([
    [0, L.plinthH + 0.14 * S, -L.rColBot * 0.72],
    [0, L.plinthH + 0.13 * S, -L.rPlinth * 0.78],
    [0, L.plinthH * 0.65, -L.rPlinth * 0.78]
  ], 0.018 * S, 10, 10);
  const supplyPipe = makeMesh('fountain_supply_pipe', supplyPipeGeo, matBrass);
  animGroup.add(supplyPipe);
  supplyPipeGeo.dispose();

  const plaquePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.132 * S, 0.088 * S, 0.024 * S, 0.008 * S, 1, 2.4));
  const plaquePlate = markNamedPart(makeMesh('fountain_plaque_plate', plaquePlateGeo, matTrim));
  plaquePlate.position.set(0, L.plinthH + L.colH * 0.68, L.rColMid + 0.008 * S);
  animGroup.add(plaquePlate);
  plaquePlateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_fountain_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#7AD7F0';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.31, h * 0.56, w * 0.22, h * 0.76);
    ctx2d.quadraticCurveTo(w * 0.13, h * 0.56, w * 0.22, h * 0.22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARK', w * 0.62, h * 0.38, w * 0.52);
    ctx2d.fillText('SPRING', w * 0.62, h * 0.68, w * 0.52);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('fountain_front_plaque', plaquePlate, matPlaqueDecal, [0.112 * S, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledRingGeo = makeLatheProfile([
    [0, 0],
    [L.rColTop * 1.06, 0],
    [L.rColTop * 1.09, 0.011 * S],
    [L.rColTop * 1.06, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const ledRing = markNamedPart(makeMesh('fountain_led_ring', ledRingGeo, matLed, false));
  ledRing.position.y = L.basinY - 0.016 * S;
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const basinGeo = makeLatheProfile([
    [0, 0],
    [L.rColTop * 0.96, 0.008 * S],
    [L.rBasinOuter * 0.88, L.basinH * 0.36],
    [L.rBasinOuter, L.basinH * 0.78],
    [L.rBasinOuter, L.basinH * 0.96],
    [L.rBasinOuter - 0.014 * S, L.basinH + 0.014 * S],
    [L.rBasinInner + 0.010 * S, L.basinH + 0.012 * S],
    [L.rBasinInner, L.basinH * 0.88],
    [L.rBasinInner * 0.78, L.basinH * 0.44],
    [L.rBasinInner * 0.34, L.basinH * 0.28],
    [0, L.basinH * 0.26]
  ], 22);
  const basinMesh = markNamedPart(makeMesh('fountain_basin', basinGeo, matBody));
  basinMesh.position.y = L.basinY;
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const drainFloorY = L.basinY + L.basinH * 0.26 + 0.005 * S;
  const drainGrateGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.008 * S],
    [0, 0.010 * S]
  ], 14);
  const drainGrate = markNamedPart(makeMesh('fountain_drain_grate', drainGrateGeo, matBrass));
  drainGrate.position.y = drainFloorY;
  animGroup.add(drainGrate);
  drainGrateGeo.dispose();

  const drainRing = makeMesh('fountain_drain_ring', new THREE.TorusGeometry(0.032 * S, 0.005 * S, 6, 14), matTrim);
  drainRing.rotation.x = Math.PI * 0.5;
  drainRing.position.y = drainFloorY + 0.009 * S;
  animGroup.add(drainRing);

  const bubblerZ = -L.rBasinInner * 0.62;
  const bubblerBaseY = L.basinY + L.basinH * 0.68;
  const bubblerBaseGeo = new THREE.CylinderGeometry(0.022 * S, 0.028 * S, 0.048 * S, 10);
  const bubblerBase = markNamedPart(makeMesh('fountain_bubbler_base', bubblerBaseGeo, matBrass));
  bubblerBase.position.set(0, bubblerBaseY, bubblerZ);
  animGroup.add(bubblerBase);
  bubblerBaseGeo.dispose();

  const nozzleTip = [0, bubblerBaseY + 0.068 * S, bubblerZ + 0.038 * S];
  const nozzleGeo = makeTaperedTube([
    [0, bubblerBaseY + 0.010 * S, bubblerZ],
    [0, bubblerBaseY + 0.056 * S, bubblerZ + 0.012 * S],
    nozzleTip
  ], [0.016 * S, 0.013 * S, 0.009 * S], 10, 10);
  const nozzleMesh = markNamedPart(makeMesh('fountain_bubbler_nozzle', nozzleGeo, matBrass));
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const guardGeo = makeTaperedTube([
    [-0.034 * S, bubblerBaseY + 0.012 * S, bubblerZ - 0.004 * S],
    [-0.032 * S, bubblerBaseY + 0.088 * S, bubblerZ + 0.016 * S],
    [0, bubblerBaseY + 0.104 * S, bubblerZ + 0.026 * S],
    [0.032 * S, bubblerBaseY + 0.088 * S, bubblerZ + 0.016 * S],
    [0.034 * S, bubblerBaseY + 0.012 * S, bubblerZ - 0.004 * S]
  ], 0.0075 * S, 14, 8);
  const guardMesh = markNamedPart(makeMesh('fountain_bubbler_guard', guardGeo, matBrass));
  animGroup.add(guardMesh);
  guardGeo.dispose();

  if (valveOpen > 0.05) {
    const arcPeakY = nozzleTip[1] + (0.045 + 0.085 * valveOpen) * S;
    const arcLandZ = bubblerZ + (0.095 + 0.125 * valveOpen) * S;
    const streamGeo = makeTaperedTube([
      nozzleTip,
      [0, arcPeakY, (nozzleTip[2] + arcLandZ) * 0.45],
      [0, (arcPeakY + drainFloorY) * 0.56, (nozzleTip[2] + arcLandZ) * 0.78],
      [0, drainFloorY + 0.008 * S, arcLandZ]
    ], [0.0065 * S, 0.0085 * S, 0.0075 * S, 0.0055 * S], 14, 8);
    const streamMesh = markNamedPart(makeMesh('fountain_water_stream', streamGeo, matWater, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();

    const poolGeo = makeLatheProfile([
      [0, 0],
      [L.rBasinInner * 0.52, 0],
      [L.rBasinInner * 0.50, 0.008 * S],
      [0, 0.008 * S]
    ], 16);
    const poolMesh = makeMesh('fountain_basin_pool', poolGeo, matWater, false);
    poolMesh.position.y = drainFloorY + 0.010 * S;
    animGroup.add(poolMesh);
    poolGeo.dispose();
  }

  const leverMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.054 * S, 0.034 * S, 0.009 * S, 1, 2.4));
  const leverMount = makeMesh('fountain_lever_mount', leverMountGeo, matTrim);
  leverMount.position.set(0, L.basinY + L.basinH * 0.58, L.rBasinOuter - 0.008 * S);
  animGroup.add(leverMount);
  leverMountGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.basinY + L.basinH * 0.58, L.rBasinOuter + 0.006 * S], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 28] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [valveOpen * 0.42, 0, 0] });

  const paddleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, -0.014 * S], [0.048 * S, -0.014 * S], [0.042 * S, 0.016 * S], [-0.042 * S, 0.016 * S]],
    0.044 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const leverPaddle = markNamedPart(makeMesh('fountain_lever_paddle', paddleGeo, matBrass));
  leverPaddle.position.set(0, 0, 0.022 * S);
  leverOffset.add(leverPaddle);
  paddleGeo.dispose();

  const leverTipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.020 * S, 0.018 * S, 0.006 * S, 1, 2.4));
  const leverTip = makeMesh('fountain_lever_tip', leverTipGeo, matLed, false);
  leverTip.position.set(0, 0, 0.042 * S);
  leverOffset.add(leverTip);
  leverTipGeo.dispose();

  if (L.hasPetBowl) {
    const petFootGeo = makeLatheProfile([
      [0, 0],
      [L.rPetOuter * 0.72, 0],
      [L.rPetOuter * 0.64, L.petBowlY * 0.72],
      [L.rPetOuter * 0.52, L.petBowlY + 0.014 * S],
      [0, L.petBowlY + 0.014 * S]
    ], 14);
    const petFoot = markNamedPart(makeMesh('pet_bowl_pedestal', petFootGeo, matStone));
    petFoot.position.set(L.petCenterX, 0, 0);
    animGroup.add(petFoot);
    petFootGeo.dispose();

    const petArmGeo = makeTaperedTube([
      [L.rColBot * 0.72, L.petBowlY + L.petBowlH * 0.45, 0],
      [(L.rColBot + L.petCenterX) * 0.52, L.petBowlY + L.petBowlH * 0.38, 0],
      [L.petCenterX - L.rPetOuter * 0.72, L.petBowlY + L.petBowlH * 0.45, 0]
    ], 0.024 * S, 10, 10);
    const petArm = makeMesh('pet_bowl_arm', petArmGeo, matTrim);
    animGroup.add(petArm);
    petArmGeo.dispose();

    const petBowlGeo = makeLatheProfile([
      [0, 0],
      [L.rPetOuter * 0.80, 0.010 * S],
      [L.rPetOuter, L.petBowlH * 0.72],
      [L.rPetOuter, L.petBowlH * 0.96],
      [L.rPetOuter - 0.012 * S, L.petBowlH + 0.010 * S],
      [L.rPetInner + 0.008 * S, L.petBowlH + 0.008 * S],
      [L.rPetInner, L.petBowlH * 0.80],
      [L.rPetInner * 0.72, L.petBowlH * 0.34],
      [0, L.petBowlH * 0.28]
    ], 18);
    const petBowl = markNamedPart(makeMesh('pet_drinking_bowl', petBowlGeo, matBody));
    petBowl.position.set(L.petCenterX, L.petBowlY, 0);
    animGroup.add(petBowl);
    petBowlGeo.dispose();

    const petPoolGeo = makeLatheProfile([
      [0, 0],
      [L.rPetInner * 0.82, 0],
      [L.rPetInner * 0.80, 0.010 * S],
      [0, 0.010 * S]
    ], 16);
    const petPool = makeMesh('pet_bowl_water', petPoolGeo, matWater, false);
    petPool.position.set(L.petCenterX, L.petBowlY + L.petBowlH * 0.54, 0);
    animGroup.add(petPool);
    petPoolGeo.dispose();

    const petSpigotGeo = makeTaperedTube([
      [L.rColMid * 0.78, L.petBowlY + L.petBowlH + 0.075 * S, 0],
      [L.petCenterX - L.rPetInner * 0.52, L.petBowlY + L.petBowlH + 0.070 * S, 0],
      [L.petCenterX - L.rPetInner * 0.42, L.petBowlY + L.petBowlH + 0.036 * S, 0]
    ], [0.014 * S, 0.012 * S, 0.009 * S], 10, 8);
    const petSpigot = makeMesh('pet_bowl_spigot', petSpigotGeo, matBrass);
    animGroup.add(petSpigot);
    petSpigotGeo.dispose();
  }

  if (L.hasBottleFiller) {
    const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.022 * S, 2, 2.4));
    const towerMesh = markNamedPart(makeMesh('bottle_filler_tower', towerGeo, matBody));
    towerMesh.position.set(0, L.towerBaseY + L.towerH * 0.5, L.towerZ);
    animGroup.add(towerMesh);
    towerGeo.dispose();

    const alcoveH = 0.285 * S;
    const alcoveW = L.towerW * 0.78;
    const alcoveD = 0.078 * S;
    const alcoveY = L.towerBaseY + L.towerH * 0.56;
    const alcoveGeo = makeRecessedPanel(alcoveW, alcoveH, alcoveD, 0.020 * S, 0.056 * S, 0.008 * S, { upAxis: '+z' });
    const alcoveMesh = markNamedPart(makeMesh('bottle_filler_alcove', alcoveGeo, matTrim));
    alcoveMesh.position.set(0, alcoveY, L.towerZ + L.towerD * 0.5 + alcoveD * 0.5 - 0.052 * S);
    animGroup.add(alcoveMesh);
    alcoveGeo.dispose();

    const fillerSpoutGeo = new THREE.CylinderGeometry(0.011 * S, 0.014 * S, 0.042 * S, 10);
    const fillerSpout = makeMesh('bottle_filler_spout', fillerSpoutGeo, matBrass);
    fillerSpout.position.set(0, alcoveY + alcoveH * 0.36, L.towerZ + L.towerD * 0.5 + 0.006 * S);
    animGroup.add(fillerSpout);
    fillerSpoutGeo.dispose();

    const dripTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(alcoveW * 0.86, 0.016 * S, 0.072 * S, 0.004 * S, 1, 2.4));
    const dripTray = makeMesh('bottle_filler_tray', dripTrayGeo, matBrass);
    dripTray.position.set(0, alcoveY - alcoveH * 0.42, L.towerZ + L.towerD * 0.5 + 0.014 * S);
    animGroup.add(dripTray);
    dripTrayGeo.dispose();

    const sensorStripGeo = makeRoundedBox(alcoveW * 0.58, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
    const sensorStrip = makeMesh('bottle_filler_led', sensorStripGeo, matLed, false);
    sensorStrip.position.set(0, alcoveY + alcoveH * 0.56, L.towerZ + L.towerD * 0.5 + 0.008 * S);
    animGroup.add(sensorStrip);
    sensorStripGeo.dispose();

    const towerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.022 * S, 0.032 * S, L.towerD + 0.022 * S, 0.010 * S, 1, 2.4));
    const towerCap = makeMesh('bottle_filler_cap', towerCapGeo, matTrim);
    towerCap.position.set(0, L.towerBaseY + L.towerH + 0.008 * S, L.towerZ);
    animGroup.add(towerCap);
    towerCapGeo.dispose();

    const matFillerDecal = makeCanvasDecal('mat_bottle_filler_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1C2833';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#7AD7F0';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('H2O FILL', w * 0.5, h * 0.5, w - 32);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.15 });
    mountSurfaceDecal('bottle_filler_sign', towerMesh, matFillerDecal, [L.towerW * 0.72, 0.056 * S], {
      face: '+z',
      offsetUV: [0, L.towerH * 0.38],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('interior_socket', animGroup, [0, drainFloorY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, nozzleTip, [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });
  addSocket(
    'cup_slot',
    animGroup,
    L.hasBottleFiller
      ? [0, L.towerBaseY + L.towerH * 0.56 - 0.105 * S, L.towerZ + L.towerD * 0.5 + 0.016 * S]
      : [L.rBasinOuter * 0.65, L.totalBasinTopY + 0.014 * S, 0],
    [0, 0, 0],
    { accepts: ['pickup', 'prop_small'] }
  );

  addAutoCollider(animGroup, {
    name: 'col_fountain_body',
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