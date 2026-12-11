// Asset: wrought_iron_triple_lantern_streetlamp | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Victorian wrought-iron triple-lantern gas streetlamp with fluted pedestal, gas valve riser, optional scrollwork & hanging street sign.

export const meta = {
  id: 'wrought_iron_triple_lantern_streetlamp',
  name: 'Wrought-Iron Triple-Lantern Gas Streetlamp',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'night_toggle', 'customizable_colorway'],
  sceneTags: ['streetlamp', 'gas_lamp', 'wrought_iron', 'victorian', 'lantern', 'lighting', 'urban'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center finial apex mount for perched birds, wreaths, or weathervanes',
    slot_1: 'Center gas lantern flame emitter for warm flicker or firefly VFX',
    slot_2: 'Left cross-arm lantern flame emitter for gas glow VFX',
    slot_3: 'Right cross-arm lantern flame emitter for gas glow VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'victorian_iron',
      options: ['victorian_iron', 'verdigris_bronze', 'gilded_boulevard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    lampHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.40,
      min: 2.60,
      max: 4.10,
      step: 0.10
    },
    armSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.72,
      step: 0.02
    },
    hasScrollworkAndSign: {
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
      min: 0.75,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Victorian Iron Boulevard',
      values: {
        colorway: 'victorian_iron',
        accentColor: '',
        lampHeight: 3.40,
        armSpread: 0.56,
        hasScrollworkAndSign: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Verdigris Alley',
      values: {
        colorway: 'verdigris_bronze',
        accentColor: '',
        lampHeight: 2.60,
        armSpread: 0.42,
        hasScrollworkAndSign: false,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Gilded Promenade',
      values: {
        colorway: 'gilded_boulevard',
        accentColor: '',
        lampHeight: 4.10,
        armSpread: 0.72,
        hasScrollworkAndSign: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Gaslight Fog Night',
      values: {
        colorway: 'victorian_iron',
        accentColor: '#FF9E2C',
        lampHeight: 3.50,
        armSpread: 0.58,
        hasScrollworkAndSign: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Arcane Harbor Lamp',
      values: {
        colorway: 'verdigris_bronze',
        accentColor: '#00E5FF',
        lampHeight: 3.10,
        armSpread: 0.64,
        hasScrollworkAndSign: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wall_mounted_gas_sconce',
    'cast_iron_park_bollard',
    'victorian_brass_table_lamp',
    'hanging_iron_alley_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['victorian_iron', 'verdigris_bronze', 'gilded_boulevard'], 'victorian_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const lampHeight = clamp(options.lampHeight, 2.60, 4.10, 3.40);
  const armSpread = clamp(options.armSpread, 0.42, 0.72, 0.56);
  const hasScrollworkAndSign = options.hasScrollworkAndSign !== undefined ? Boolean(options.hasScrollworkAndSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, lampHeight, armSpread, hasScrollworkAndSign, nightMode, scale: scaleVal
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
    victorian_iron: {
      iron: '#2E3540',
      trim: '#434C5B',
      brass: '#D4A24C',
      stone: '#7A828E',
      glass: '#CFEAF7',
      flame: '#FF9E2C',
      signBg: '#1F2D3D',
      signBorder: '#D4A24C'
    },
    verdigris_bronze: {
      iron: '#3B4D47',
      trim: '#5A8478',
      brass: '#C98A4B',
      stone: '#7E858C',
      glass: '#D2F0E8',
      flame: '#FFB347',
      signBg: '#273A34',
      signBorder: '#C98A4B'
    },
    gilded_boulevard: {
      iron: '#252E3D',
      trim: '#3D485C',
      brass: '#E5B84B',
      stone: '#B2ADA0',
      glass: '#DFF2FF',
      flame: '#FFA73B',
      signBg: '#36222E',
      signBorder: '#E5B84B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.victorian_iron;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const totalH = lampHeight * S;
  const spreadX = armSpread * S;
  const plinthH = 0.22 * S;
  const rPlinth = 0.34 * S;
  const pedH = 0.78 * S;
  const pedTopY = plinthH + pedH;
  const crownBaseY = totalH - 0.86 * S;
  const shaftH = Math.max(0.85 * S, crownBaseY - pedTopY);
  const crossBarY = crownBaseY - 0.28 * S;
  const sideLanternY = crownBaseY + 0.14 * S;
  const centerLanternY = crownBaseY + 0.32 * S;
  const rShaftBot = 0.082 * S;
  const rShaftTop = 0.056 * S;
  const lanternBodyH = 0.32 * S;
  const rLanternBot = 0.105 * S;
  const rLanternTop = 0.148 * S;
  const hoodH = 0.17 * S;
  const centerScale = 1.14;
  const finialTipY = centerLanternY + (0.095 + 0.32 + 0.17 + 0.145) * S * centerScale;

  const L = strictLayout({
    S, totalH, spreadX, plinthH, rPlinth, pedH, pedTopY, crownBaseY, shaftH,
    crossBarY, sideLanternY, centerLanternY, rShaftBot, rShaftTop,
    lanternBodyH, rLanternBot, rLanternTop, hoodH, centerScale, finialTipY,
    hasScrollworkAndSign
  });

  const matStone = makeMat('mat_lamp_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_lamp_iron', 'primary_surface', {
    color: pal.iron,
    roughness: 0.44,
    metalness: 0.48,
    hdrMetalness: 0.78,
    microTexture: true,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_lamp_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matBrass = makeMat('mat_lamp_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.40,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 0.38 : 0.03,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.03,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lamp_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.04,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 1.85 : 0.22,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matMantle = makeMat('mat_lamp_mantle', 'emissive_core', {
    color: '#FFF4D6',
    roughness: 0.18,
    metalness: 0.02,
    emissive: '#FFF4D6',
    emissiveIntensity: nightMode ? 2.10 : 0.12,
    dayEmissive: '#FFF4D6',
    dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFF4D6',
    nightEmissiveIntensity: 2.10
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.victorian_iron;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_lamp_stone) matByName.mat_lamp_stone.color.set(p.stone);
    if (matByName.mat_lamp_iron) matByName.mat_lamp_iron.color.set(p.iron);
    if (matByName.mat_lamp_trim) matByName.mat_lamp_trim.color.set(p.trim);
    if (matByName.mat_lamp_brass) matByName.mat_lamp_brass.color.set(p.brass);
    if (matByName.mat_lamp_glass) {
      matByName.mat_lamp_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_lamp_glass, fHex, 0.03);
      setNightEmissive(matByName.mat_lamp_glass, fHex, 0.38);
    }
    if (matByName.mat_lamp_flame) {
      matByName.mat_lamp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lamp_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lamp_flame, fHex, 1.85);
    }
    if (matByName.mat_lamp_mantle) {
      setDayEmissive(matByName.mat_lamp_mantle, '#FFF4D6', 0.12);
      setNightEmissive(matByName.mat_lamp_mantle, '#FFF4D6', 2.10);
    }
  });

  // 1. Stepped Octagonal Granite Plinth & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.52],
    [L.rPlinth - 0.022 * S, L.plinthH * 0.58],
    [L.rPlinth * 0.84, L.plinthH * 0.58],
    [L.rPlinth * 0.82, L.plinthH * 0.94],
    [L.rPlinth * 0.75, L.plinthH],
    [0, L.plinthH]
  ], 8, null, 28));
  const plinthMesh = markNamedPart(makeMesh('lamp_plinth_base', plinthGeo, matStone));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.028 * S, 0.072 * S, 0.008 * S, 1, 2.6));
  const boltHeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.026 * S, 6)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rBolt = L.rPlinth * 0.68;
    const bx = Math.cos(ang) * rBolt;
    const bz = Math.sin(ang) * rBolt;
    const pad = makeMesh(`plinth_anchor_pad_${i + 1}`, boltPadGeo, matTrim);
    pad.position.set(bx, L.plinthH + 0.006 * S, bz);
    pad.rotation.y = -ang;
    animGroup.add(pad);

    const head = makeMesh(`plinth_anchor_bolt_${i + 1}`, boltHeadGeo, matBrass);
    head.position.set(bx, L.plinthH + 0.026 * S, bz);
    animGroup.add(head);
  }
  boltPadGeo.dispose();
  boltHeadGeo.dispose();

  // 2. Sculpted Baroque Cast-Iron Pedestal + Buttresses + Gas Service Hatch
  const segRound = lodSeg(14, 10);
  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [0.235 * S, L.plinthH - 0.01 * S],
    [0.235 * S, L.plinthH + 0.06 * S],
    [0.195 * S, L.plinthH + 0.11 * S],
    [0.215 * S, L.plinthH + 0.24 * S],
    [0.175 * S, L.plinthH + 0.44 * S],
    [0.128 * S, L.plinthH + 0.62 * S],
    [0.155 * S, L.plinthH + 0.69 * S],
    [0.155 * S, L.plinthH + 0.74 * S],
    [0.112 * S, L.pedTopY],
    [0, L.pedTopY]
  ], segRound, null, 32));
  const pedMesh = markNamedPart(makeMesh('lamp_cast_pedestal', pedGeo, matIron));
  animGroup.add(pedMesh);
  pedGeo.dispose();

  // Four wrought-iron corner scroll buttresses grounding the pedestal
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * 0.22 * S, L.plinthH + 0.01 * S, sa * 0.22 * S],
      [ca * 0.235 * S, L.plinthH + 0.14 * S, sa * 0.235 * S],
      [ca * 0.195 * S, L.plinthH + 0.34 * S, sa * 0.195 * S],
      [ca * 0.145 * S, L.plinthH + 0.56 * S, sa * 0.145 * S],
      [ca * 0.118 * S, L.plinthH + 0.66 * S, sa * 0.118 * S]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.024 * S, 0.022 * S, 0.019 * S, 0.016 * S, 0.014 * S], 10, 6, { profile: 'd_trim' });
    const rib = makeMesh(`pedestal_buttress_${i + 1}`, ribGeo, matTrim);
    animGroup.add(rib);
    ribGeo.dispose();
  }

  // Front (+Z) Gas Regulator Inspection Hatch + Brass Latch
  const hatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(0.145 * S, 0.24 * S, 0.048 * S, 0.022 * S, 0.016 * S, 0.007 * S, { face: '+z' }));
  const hatchMesh = markNamedPart(makeMesh('pedestal_service_hatch', hatchGeo, matTrim));
  hatchMesh.position.set(0, L.plinthH + 0.31 * S, 0.185 * S);
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const hatchLatch = makeMesh('hatch_brass_latch', latchGeo, matBrass);
  hatchLatch.position.set(0.042 * S, L.plinthH + 0.31 * S, 0.214 * S);
  animGroup.add(hatchLatch);
  latchGeo.dispose();

  // Rear (-Z) Cast Foundry Medallion Plaque (back_34 storytelling)
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.11 * S, 0.036 * S, 0.012 * S, 1, 2.6));
  const rearPlaque = markNamedPart(makeMesh('pedestal_foundry_plaque', plaqueGeo, matBrass));
  rearPlaque.position.set(0, L.plinthH + 0.31 * S, -0.186 * S);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matFoundryDecal = makeCanvasDecal('mat_foundry_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2318';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B84B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5D67B';
    ctx2d.font = 'bold 42px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('1889', w * 0.5, h * 0.42, w - 44);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('GAS WORKS', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 192, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('pedestal_foundry_decal', rearPlaque, matFoundryDecal, [0.115 * S, 0.086 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Tapered Fluted Column Shaft & Brass Collar Rings + Capital Hub
  const shaftMidY = L.pedTopY + L.shaftH * 0.46;
  const shaftGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.pedTopY - 0.015 * S],
    [L.rShaftBot * 1.18, L.pedTopY - 0.015 * S],
    [L.rShaftBot * 1.12, L.pedTopY + 0.05 * S],
    [L.rShaftBot, L.pedTopY + 0.09 * S],
    [L.rShaftBot * 0.88, shaftMidY - 0.04 * S],
    [L.rShaftBot * 1.06, shaftMidY],
    [L.rShaftBot * 0.84, shaftMidY + 0.04 * S],
    [L.rShaftTop, L.crownBaseY - 0.14 * S],
    [L.rShaftTop * 1.45, L.crownBaseY - 0.07 * S],
    [L.rShaftTop * 2.15, L.crownBaseY],
    [L.rShaftTop * 1.92, L.crownBaseY + 0.075 * S],
    [L.rShaftTop * 1.25, L.crownBaseY + 0.11 * S],
    [0, L.crownBaseY + 0.11 * S]
  ], segRound, null, 30));
  const shaftMesh = markNamedPart(makeMesh('lamp_column_shaft', shaftGeo, matIron));
  animGroup.add(shaftMesh);
  shaftGeo.dispose();

  const collarRingGeo = new THREE.TorusGeometry(L.rShaftBot * 1.06, 0.016 * S, 8, segRound);
  for (const [ci, cy, cScale] of [[1, L.pedTopY + 0.02 * S, 1.12], [2, shaftMidY, 0.96], [3, L.crownBaseY - 0.08 * S, 0.86]]) {
    const ring = makeMesh(`column_brass_collar_${ci}`, collarRingGeo, matBrass);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, cy, 0);
    ring.scale.set(cScale, cScale, 1);
    animGroup.add(ring);
  }
  collarRingGeo.dispose();

  // 4. Asymmetric Side Gas Riser Pipe & Brass Shutoff Handwheel (+X Side)
  const valveY = L.pedTopY + 0.24 * S;
  const riserPts = [
    [0.105 * S, L.plinthH + 0.56 * S, 0.02 * S],
    [0.145 * S, L.pedTopY + 0.04 * S, 0.02 * S],
    [0.128 * S, valveY, 0.02 * S],
    [0.118 * S, valveY + 0.34 * S, 0.02 * S],
    [0.052 * S, valveY + 0.44 * S, 0.01 * S]
  ];
  const riserGeo = makeTaperedTube(riserPts, 0.016 * S, 12, 8);
  const riserMesh = markNamedPart(makeMesh('gas_riser_pipe', riserGeo, matBrass));
  animGroup.add(riserMesh);
  riserGeo.dispose();

  const valveBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.056 * S, 0.012 * S, 1, 2.4));
  const valveBody = makeMesh('gas_valve_body', valveBodyGeo, matTrim);
  valveBody.position.set(0.128 * S, valveY, 0.02 * S);
  animGroup.add(valveBody);
  valveBodyGeo.dispose();

  const valveWheelGeo = new THREE.TorusGeometry(0.056 * S, 0.011 * S, 8, 12);
  const valveWheel = markNamedPart(makeMesh('gas_shutoff_wheel', valveWheelGeo, matBrass));
  valveWheel.position.set(0.172 * S, valveY, 0.02 * S);
  valveWheel.rotation.y = Math.PI / 2;
  animGroup.add(valveWheel);
  valveWheelGeo.dispose();

  const valveStem = makeStrutBetween('gas_valve_stem', [0.128 * S, valveY, 0.02 * S], [0.174 * S, valveY, 0.02 * S], 0.010 * S, matBrass, { embed: 0.008 * S, radialSeg: 6, parent: animGroup });
  valveStem.name = 'gas_valve_stem';

  for (const sAng of [0, Math.PI / 2]) {
    const dy = Math.sin(sAng) * 0.052 * S;
    const dz = Math.cos(sAng) * 0.052 * S;
    makeStrutBetween(
      `gas_wheel_spoke_${sAng === 0 ? 'h' : 'v'}`,
      [0.172 * S, valveY - dy, 0.02 * S - dz],
      [0.172 * S, valveY + dy, 0.02 * S + dz],
      0.007 * S,
      matBrass,
      { embed: 0.004 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 5. Lamplighter's Ladder-Rest Crossbar
  const crossHalfW = 0.28 * S;
  const crossBarGeo = makeTaperedTube([[-crossHalfW, L.crossBarY, 0], [crossHalfW, L.crossBarY, 0]], 0.016 * S, 8, 8);
  const crossBar = markNamedPart(makeMesh('ladder_rest_crossbar', crossBarGeo, matIron));
  animGroup.add(crossBar);
  crossBarGeo.dispose();

  const acornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.022 * S],
    [0.024 * S, -0.012 * S],
    [0.028 * S, 0.010 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.050 * S]
  ], 8));
  for (const sgn of [-1, 1]) {
    const acorn = makeMesh(`crossbar_finial_${sgn > 0 ? 'l' : 'r'}`, acornGeo, matBrass);
    acorn.position.set(sgn * (crossHalfW + 0.014 * S), L.crossBarY, 0);
    acorn.rotation.z = -sgn * (Math.PI / 2);
    animGroup.add(acorn);
  }
  acornGeo.dispose();

  // 6. Optional Ornate Wrought-Iron Scrollwork & Hanging Street Sign
  if (L.hasScrollworkAndSign) {
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      // Upper S-scroll bracing the side lantern arms
      const upperScrollPts = [
        [sgn * 0.055 * S, L.crownBaseY - 0.16 * S, 0],
        [sgn * (L.spreadX * 0.34), L.crownBaseY - 0.12 * S, 0],
        [sgn * (L.spreadX * 0.44), L.crownBaseY - 0.01 * S, 0],
        [sgn * (L.spreadX * 0.28), L.crownBaseY + 0.06 * S, 0],
        [sgn * (L.spreadX * 0.62), L.crownBaseY + 0.05 * S, 0],
        [sgn * (L.spreadX * 0.78), L.sideLanternY - 0.01 * S, 0]
      ];
      const upperScrollGeo = makeTaperedTube(upperScrollPts, [0.014 * S, 0.013 * S, 0.012 * S, 0.011 * S, 0.012 * S, 0.013 * S], 16, 6, { profile: 'rect', aspect: 0.75 });
      const upperScroll = markNamedPart(makeMesh(`crown_scroll_volute_${tag}`, upperScrollGeo, matTrim));
      animGroup.add(upperScroll);
      upperScrollGeo.dispose();

      // Lower C-scroll bracing the ladder crossbar
      const lowerScrollPts = [
        [sgn * 0.06 * S, L.crossBarY - 0.19 * S, 0],
        [sgn * 0.16 * S, L.crossBarY - 0.15 * S, 0],
        [sgn * 0.20 * S, L.crossBarY - 0.06 * S, 0],
        [sgn * 0.18 * S, L.crossBarY - 0.005 * S, 0]
      ];
      const lowerScrollGeo = makeTaperedTube(lowerScrollPts, 0.012 * S, 10, 6);
      const lowerScroll = makeMesh(`crossbar_scroll_${tag}`, lowerScrollGeo, matTrim);
      animGroup.add(lowerScroll);
      lowerScrollGeo.dispose();
    }

    // Hanging Street Nameplate Sign cantilevered on -X side
    const signArmY = L.crossBarY - 0.34 * S;
    const signCenterX = -0.34 * S;
    const signW = 0.44 * S;
    const signH = 0.165 * S;
    const signD = 0.028 * S;
    const signY = signArmY - 0.155 * S;

    const signArmGeo = makeTaperedTube([
      [-0.045 * S, signArmY, 0],
      [signCenterX - signW * 0.52, signArmY, 0]
    ], 0.015 * S, 6, 8);
    const signArm = markNamedPart(makeMesh('street_sign_arm', signArmGeo, matIron));
    animGroup.add(signArm);
    signArmGeo.dispose();

    const signBraceGeo = makeTaperedTube([
      [-0.055 * S, signArmY - 0.18 * S, 0],
      [-0.18 * S, signArmY - 0.12 * S, 0],
      [-0.26 * S, signArmY - 0.01 * S, 0]
    ], 0.011 * S, 10, 6);
    const signBrace = makeMesh('street_sign_brace', signBraceGeo, matTrim);
    animGroup.add(signBrace);
    signBraceGeo.dispose();

    const signBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.012 * S, 2, 2.5));
    const signBoard = markNamedPart(makeMesh('street_sign_board', signBoardGeo, matIron));
    signBoard.position.set(signCenterX, signY, 0);
    animGroup.add(signBoard);
    signBoardGeo.dispose();

    // Twin suspension chain struts bridging sign arm to sign board
    for (const [ci, ox] of [[1, -signW * 0.32], [2, signW * 0.32]]) {
      makeStrutBetween(
        `street_sign_chain_${ci}`,
        [signCenterX + ox, signArmY, 0],
        [signCenterX + ox, signY + signH * 0.5, 0],
        0.008 * S,
        matBrass,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matSignDecal = makeCanvasDecal('mat_street_sign_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.signBorder;
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.strokeStyle = 'rgba(255,244,214,0.45)';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(24, 24, w - 48, h - 48);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 64px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GASLIGHT LN.', w * 0.5, h * 0.52, w - 72);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.14 });

    mountSurfaceDecal('street_sign_face_front', signBoard, matSignDecal, [signW * 0.90, signH * 0.84], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('street_sign_face_back', signBoard, matSignDecal, [signW * 0.90, signH * 0.84], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 7. Sweeping Side Arms & Central Riser Stem
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armPts = [
      [sgn * 0.04 * S, L.crownBaseY + 0.02 * S, 0],
      [sgn * (L.spreadX * 0.42), L.crownBaseY + 0.09 * S, 0],
      [sgn * (L.spreadX * 0.78), L.crownBaseY + 0.03 * S, 0],
      [sgn * L.spreadX, L.sideLanternY - 0.04 * S, 0],
      [sgn * L.spreadX, L.sideLanternY + 0.02 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.032 * S, 0.026 * S, 0.022 * S, 0.022 * S, 0.026 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh(`lantern_arm_${tag}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();
  }

  const centerStemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownBaseY + 0.06 * S],
    [0.056 * S, L.crownBaseY + 0.06 * S],
    [0.042 * S, L.crownBaseY + 0.14 * S],
    [0.052 * S, L.centerLanternY - 0.04 * S],
    [0.038 * S, L.centerLanternY + 0.02 * S],
    [0, L.centerLanternY + 0.02 * S]
  ], segRound));
  const centerStem = markNamedPart(makeMesh('center_lantern_stem', centerStemGeo, matIron));
  animGroup.add(centerStem);
  centerStemGeo.dispose();

  // 8. Triple Hexagonal Victorian Gas Lantern Builder (Center + Left + Right)
  const buildLanternUnit = (tag, cx, baseY, unitScale, isHero) => {
    const u = S * unitScale;
    const grp = makeGroup(`lantern_unit_${tag}`);
    grp.position.set(cx, baseY, 0);
    animGroup.add(grp);

    const cradleH = 0.095 * u;
    const bodyH = 0.32 * u;
    const rBot = 0.105 * u;
    const rTop = 0.148 * u;
    const uHoodH = 0.17 * u;

    // Brass & iron cradle cup
    const cradleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.015 * u],
      [0.044 * u, -0.015 * u],
      [0.058 * u, 0.025 * u],
      [0.036 * u, 0.052 * u],
      [rBot * 1.06, cradleH],
      [rBot * 0.92, cradleH + 0.016 * u],
      [0, cradleH + 0.016 * u]
    ], 6, null, 28));
    const cradle = markNamedPart(makeMesh(`lantern_cradle_${tag}`, cradleGeo, matBrass));
    grp.add(cradle);
    cradleGeo.dispose();

    // Upper hexagonal cornice ring
    const corniceGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rTop * 0.86, cradleH + bodyH - 0.012 * u],
      [rTop * 1.12, cradleH + bodyH],
      [rTop * 1.15, cradleH + bodyH + 0.026 * u],
      [rTop * 0.96, cradleH + bodyH + 0.036 * u],
      [0, cradleH + bodyH + 0.036 * u]
    ], 6, null, 28));
    const cornice = makeMesh(`lantern_cornice_${tag}`, corniceGeo, matIron);
    grp.add(cornice);
    corniceGeo.dispose();

    // 6 Wrought-iron corner mullions
    for (let m = 0; m < 6; m++) {
      const ang = (m * Math.PI) / 3;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      makeStrutBetween(
        `lantern_mullion_${tag}_${m + 1}`,
        [ca * rBot * 0.96, cradleH + 0.005 * u, sa * rBot * 0.96],
        [ca * rTop * 1.02, cradleH + bodyH + 0.008 * u, sa * rTop * 1.02],
        0.0085 * u,
        matIron,
        { embed: 0.012 * u, radialSeg: 6, parent: grp }
      );
    }

    // Tapered hexagonal frosted glass shade (inset from mullions to avoid coplanar Z-fighting)
    const glassGeo = makeLatheProfile([
      [0, cradleH + 0.018 * u],
      [rBot * 0.88, cradleH + 0.018 * u],
      [rTop * 0.90, cradleH + bodyH - 0.008 * u],
      [0, cradleH + bodyH - 0.008 * u]
    ], 6, null, 20);
    const glassMesh = markNamedPart(makeMesh(`lantern_glass_${tag}`, glassGeo, matGlass, false));
    grp.add(glassMesh);
    glassGeo.dispose();

    // Internal Gas Burner Nozzle, Incandescent Mantle & Flame
    const burnerY = cradleH + 0.095 * u;
    makeStrutBetween(
      `lantern_burner_stem_${tag}`,
      [0, cradleH + 0.01 * u, 0],
      [0, burnerY, 0],
      0.013 * u,
      matBrass,
      { embed: 0.010 * u, radialSeg: 6, parent: grp }
    );

    const mantleGeo = makeLatheProfile([
      [0, burnerY - 0.006 * u],
      [0.022 * u, burnerY + 0.012 * u],
      [0.026 * u, burnerY + 0.042 * u],
      [0.016 * u, burnerY + 0.072 * u],
      [0, burnerY + 0.082 * u]
    ], 8);
    const mantleMesh = makeMesh(`lantern_mantle_${tag}`, mantleGeo, matMantle, false);
    grp.add(mantleMesh);
    mantleGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, burnerY + 0.010 * u],
      [0.036 * u, burnerY + 0.042 * u],
      [0.038 * u, burnerY + 0.082 * u],
      [0.018 * u, burnerY + 0.132 * u],
      [0, burnerY + 0.162 * u]
    ], 10);
    const flameMesh = markNamedPart(makeMesh(`lantern_flame_${tag}`, flameGeo, matFlame, false));
    grp.add(flameMesh);
    flameGeo.dispose();

    // Tiered Bell Ventilator Hood & Brass Spire Finial
    const hoodBaseY = cradleH + bodyH + 0.028 * u;
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hoodBaseY],
      [rTop * 1.16, hoodBaseY],
      [rTop * 1.06, hoodBaseY + uHoodH * 0.18],
      [rTop * 0.62, hoodBaseY + uHoodH * 0.56],
      [rTop * 0.42, hoodBaseY + uHoodH * 0.72],
      [rTop * 0.52, hoodBaseY + uHoodH * 0.80],
      [rTop * 0.24, hoodBaseY + uHoodH],
      [0, hoodBaseY + uHoodH]
    ], 6, null, 28));
    const hoodMesh = markNamedPart(makeMesh(`lantern_hood_${tag}`, hoodGeo, matIron));
    grp.add(hoodMesh);
    hoodGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, hoodBaseY + uHoodH - 0.01 * u],
      [0.028 * u, hoodBaseY + uHoodH],
      [0.036 * u, hoodBaseY + uHoodH + 0.032 * u],
      [0.018 * u, hoodBaseY + uHoodH + 0.068 * u],
      [0.010 * u, hoodBaseY + uHoodH + 0.115 * u],
      [0, hoodBaseY + uHoodH + 0.145 * u]
    ], 8));
    const finialMesh = makeMesh(`lantern_finial_${tag}`, finialGeo, matBrass);
    grp.add(finialMesh);
    finialGeo.dispose();

    // Extra hero detail on center lantern: front service latch & decorative brass ventilator ring
    if (isHero) {
      const ventRingGeo = new THREE.TorusGeometry(rTop * 0.48, 0.011 * u, 6, 12);
      const ventRing = makeMesh('center_lantern_vent_ring', ventRingGeo, matBrass);
      ventRing.rotation.x = Math.PI / 2;
      ventRing.position.set(0, hoodBaseY + uHoodH * 0.74, 0);
      grp.add(ventRing);
      ventRingGeo.dispose();

      const doorKnobGeo = new THREE.SphereGeometry(0.013 * u, 8, 6);
      const doorKnob = makeMesh('center_lantern_latch', doorKnobGeo, matBrass);
      doorKnob.position.set(0, cradleH + bodyH * 0.5, rTop * 0.94);
      grp.add(doorKnob);
      doorKnobGeo.dispose();
    }

    return [cx, baseY + burnerY + 0.07 * u, 0];
  };

  const flamePosCenter = buildLanternUnit('center', 0, L.centerLanternY, L.centerScale, true);
  const flamePosLeft = buildLanternUnit('left', L.spreadX, L.sideLanternY, 0.94, false);
  const flamePosRight = buildLanternUnit('right', -L.spreadX, L.sideLanternY, 0.94, false);

  // 9. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.finialTipY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, flamePosCenter, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_2', animGroup, flamePosLeft, [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_3', animGroup, flamePosRight, [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_lamp_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.crownBaseY * 0.5, 0],
    radius: L.rPlinth * 0.72,
    height: Math.max(0.4 * S, L.crownBaseY - L.rPlinth * 1.44),
    axis: 'y',
    layer: 'prop'
  });
  addCollider({
    name: 'col_lamp_crown',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.crownBaseY + L.finialTipY) * 0.5, 0],
    halfExtents: [L.spreadX + L.rLanternTop * 1.15, (L.finialTipY - L.crownBaseY) * 0.5, L.rLanternTop * 1.30],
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