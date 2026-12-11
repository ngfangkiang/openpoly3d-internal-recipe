// Asset: washer_jar | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Blueprint: Bail-wire mason hardware jar with hollow glass vessel, hinged domed lid,
// rubber gasket, front toggle clasp, workshop label decals, and layered metal washers.

export const meta = {
  id: 'washer_jar',
  name: 'Workshop Washer Jar',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'crafting_material', 'customizable_colorway'],
  sceneTags: ['workshop', 'hardware', 'washer', 'jar', 'crafting', 'storage', 'prop', 'metal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the glass jar cavity for loose fasteners, washers, or status VFX',
    top_stack: 'Top center of the hinged jar lid for stacking small hardware or tags',
    slot_1: 'Front-right workbench apron beside the jar for a stray washer or nut pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'steel_shop',
      options: ['steel_shop', 'brass_artisan', 'amber_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.28,
      min: 0.20,
      max: 0.38,
      step: 0.02
    },
    fillLevel: {
      type: 'select',
      group: 'structure',
      default: 'full',
      options: ['empty', 'half', 'full']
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
      min: 0.75,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Steel Shop Washer Jar',
      values: { colorway: 'steel_shop', accentColor: '', jarHeight: 0.28, fillLevel: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Vintage Jar',
      values: { colorway: 'amber_vintage', accentColor: '', jarHeight: 0.20, fillLevel: 'empty', openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Tall Open Brass Jar',
      values: { colorway: 'brass_artisan', accentColor: '', jarHeight: 0.38, fillLevel: 'full', openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Workshop Inventory Jar',
      values: { colorway: 'steel_shop', accentColor: '#00E5FF', jarHeight: 0.30, fillLevel: 'half', openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Half-Full Brass Jar',
      values: { colorway: 'brass_artisan', accentColor: '#FF9E2C', jarHeight: 0.24, fillLevel: 'half', openAmount: 0.3, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'hex_bolt_tray',
    'workshop_bench_vise',
    'socket_wrench_rack',
    'brass_oil_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['steel_shop', 'brass_artisan', 'amber_vintage'], 'steel_shop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.20, 0.38, 0.28);
  const fillLevel = pick(options.fillLevel, ['empty', 'half', 'full'], 'full');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, fillLevel, openAmount, nightMode, scale: scaleVal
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
    steel_shop: {
      glass: '#B8E3F5',
      glassOpacity: 0.34,
      steel: '#BCC8D4',
      brass: '#D8A950',
      darkIron: '#3A424D',
      gasket: '#C9543B',
      rubber: '#343A42',
      claspGrip: '#D9433B',
      indicator: '#FF9E2C',
      labelBg: '#F6EEDF',
      labelInk: '#252B33'
    },
    brass_artisan: {
      glass: '#D6ECDF',
      glassOpacity: 0.34,
      steel: '#A8B5C2',
      brass: '#E2B44F',
      darkIron: '#473D35',
      gasket: '#B84B39',
      rubber: '#3C342E',
      claspGrip: '#2E6F5E',
      indicator: '#FF9E2C',
      labelBg: '#F4E6CC',
      labelInk: '#3A2B1D'
    },
    amber_vintage: {
      glass: '#D89B52',
      glassOpacity: 0.42,
      steel: '#9AA4AE',
      brass: '#C99642',
      darkIron: '#3D3530',
      gasket: '#A84232',
      rubber: '#2E2A28',
      claspGrip: '#C93B4B',
      indicator: '#00E5FF',
      labelBg: '#EFE0C4',
      labelInk: '#33251B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.steel_shop;
  const indHex = resolveHex(accentColor, pal.indicator);

  const S = scaleVal;
  const padH = 0.012 * S;
  const jarH = jarHeight * S;
  const rBody = 0.092 * S;
  const rPad = rBody * 0.92;
  const rNeck = 0.068 * S;
  const rRim = 0.074 * S;
  const wallT = 0.0085 * S;
  const rInner = rBody - wallT;
  const innerFloorY = padH + 0.016 * S;
  const shoulderBotY = padH + jarH * 0.66;
  const neckY = padH + jarH * 0.84;
  const rimY = padH + jarH;
  const cavityH = shoulderBotY - innerFloorY;
  const lidH = 0.044 * S;
  const rLid = rRim * 1.03;
  const lidHingeY = rimY + 0.006 * S;
  const lidHingeZ = -(rRim + 0.014 * S);
  const rWire = 0.0042 * S;
  const rWasher = 0.020 * S;
  const rWasherHole = 0.0085 * S;
  const washerH = 0.0065 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, padH, jarH, rBody, rPad, rNeck, rRim, wallT, rInner,
    innerFloorY, shoulderBotY, neckY, rimY, cavityH,
    lidH, rLid, lidHingeY, lidHingeZ, rWire,
    rWasher, rWasherHole, washerH, smoothness
  });

  const matGlass = makeMat('mat_jar_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: pal.glassOpacity,
    depthWrite: false,
    transparentLayer: 'outer'
  });
  const matSteel = makeMat('mat_jar_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_jar_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matDarkIron = makeMat('mat_jar_iron', 'metal_hardware', {
    color: pal.darkIron,
    roughness: 0.38,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matGasket = makeMat('mat_jar_gasket', 'secondary_trim', {
    color: pal.gasket,
    roughness: 0.80,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_jar_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matClaspGrip = makeMat('mat_clasp_grip', 'cloth_accent', {
    color: pal.claspGrip,
    roughness: 0.44,
    metalness: 0.08
  });
  const matIndicator = makeMat('mat_jar_indicator', 'emissive_core', {
    color: indHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: indHex,
    emissiveIntensity: nightMode ? 1.4 : 0.18,
    dayEmissive: indHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: indHex,
    nightEmissiveIntensity: 1.4,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.steel_shop;
    const iHex = rHex(applied.accentColor, p.indicator);
    if (matByName.mat_jar_glass) {
      matByName.mat_jar_glass.color.set(p.glass);
      matByName.mat_jar_glass.opacity = p.glassOpacity;
    }
    if (matByName.mat_jar_steel) matByName.mat_jar_steel.color.set(p.steel);
    if (matByName.mat_jar_brass) matByName.mat_jar_brass.color.set(p.brass);
    if (matByName.mat_jar_iron) matByName.mat_jar_iron.color.set(p.darkIron);
    if (matByName.mat_jar_gasket) matByName.mat_jar_gasket.color.set(p.gasket);
    if (matByName.mat_jar_rubber) matByName.mat_jar_rubber.color.set(p.rubber);
    if (matByName.mat_clasp_grip) matByName.mat_clasp_grip.color.set(p.claspGrip);
    if (matByName.mat_jar_indicator) {
      matByName.mat_jar_indicator.color.set(iHex);
      setDayEmissive(matByName.mat_jar_indicator, iHex, 0.18);
      setNightEmissive(matByName.mat_jar_indicator, iHex, 1.4);
    }
  });

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.96, 0],
    [L.rPad, L.padH * 0.35],
    [L.rPad * 0.98, L.padH],
    [0, L.padH]
  ], 24);
  const padMesh = markNamedPart(makeMesh('jar_rubber_base', padGeo, matRubber));
  animGroup.add(padMesh);
  padGeo.dispose();

  const jarProfile = [
    [0, L.padH - 0.002 * S],
    [L.rBody * 0.84, L.padH - 0.002 * S],
    [L.rBody * 0.96, L.padH + 0.008 * S],
    [L.rBody, L.padH + 0.028 * S],
    [L.rBody, L.shoulderBotY],
    [L.rBody * 0.94, L.padH + L.jarH * 0.74],
    [L.rNeck * 1.06, L.neckY - 0.012 * S],
    [L.rNeck, L.neckY],
    [L.rNeck, L.rimY - 0.022 * S],
    [L.rRim, L.rimY - 0.016 * S],
    [L.rRim, L.rimY - 0.004 * S],
    [L.rRim - 0.004 * S, L.rimY],
    [L.rNeck - L.wallT, L.rimY],
    [L.rNeck - L.wallT, L.neckY],
    [L.rInner * 0.92, L.padH + L.jarH * 0.72],
    [L.rInner, L.shoulderBotY],
    [L.rInner, L.innerFloorY + 0.012 * S],
    [L.rInner * 0.82, L.innerFloorY],
    [0, L.innerFloorY]
  ];
  const jarGeo = makeLatheProfile(jarProfile, 28);
  const jarMesh = markNamedPart(makeMesh('jar_glass_body', jarGeo, matGlass));
  animGroup.add(jarMesh);
  jarGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, (L.shoulderBotY - L.padH) * 0.52, 0.010 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const rib = makeMesh(`jar_grip_rib_${i + 1}`, ribGeo, matGlass, false);
    rib.position.set(
      Math.cos(ang) * (L.rBody - 0.001 * S),
      L.padH + (L.shoulderBotY - L.padH) * 0.50,
      Math.sin(ang) * (L.rBody - 0.001 * S)
    );
    rib.rotation.y = -ang + Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rNeck - 0.002 * S, L.neckY - 0.007 * S],
    [L.rNeck + 0.006 * S, L.neckY - 0.007 * S],
    [L.rNeck + 0.008 * S, L.neckY],
    [L.rNeck + 0.006 * S, L.neckY + 0.007 * S],
    [L.rNeck - 0.002 * S, L.neckY + 0.007 * S],
    [L.rNeck - 0.002 * S, L.neckY - 0.007 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('jar_neck_collar', collarGeo, matSteel));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [L.rNeck - 0.004 * S, L.rimY - 0.003 * S],
    [L.rRim + 0.005 * S, L.rimY - 0.003 * S],
    [L.rRim + 0.007 * S, L.rimY + 0.003 * S],
    [L.rRim + 0.004 * S, L.rimY + 0.009 * S],
    [L.rNeck - 0.004 * S, L.rimY + 0.009 * S],
    [L.rNeck - 0.004 * S, L.rimY - 0.003 * S]
  ], 24);
  const gasketMesh = markNamedPart(makeMesh('jar_rubber_gasket', gasketGeo, matGasket));
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const gasketTabGeo = makeRoundedBox(0.024 * S, 0.010 * S, 0.016 * S, 0.004 * S, 1, 2.5);
  const gasketTab = makeMesh('jar_gasket_pull_tab', gasketTabGeo, matGasket);
  gasketTab.position.set(L.rRim + 0.012 * S, L.rimY + 0.003 * S, 0.008 * S);
  gasketTab.rotation.y = -0.18;
  animGroup.add(gasketTab);
  gasketTabGeo.dispose();

  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const hingeBlock = markNamedPart(makeMesh('jar_hinge_knuckle', hingeBlockGeo, matDarkIron));
  hingeBlock.position.set(0, L.neckY + 0.012 * S, -(L.rNeck + 0.009 * S));
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const hingePinGeo = makeTaperedTube(
    [[-0.024 * S, L.lidHingeY, L.lidHingeZ], [0.024 * S, L.lidHingeY, L.lidHingeZ]],
    0.0048 * S, 8, 10, { capEnds: true }
  );
  const hingePin = makeMesh('jar_hinge_pin', hingePinGeo, matBrass);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const anc = makeMesh(`jar_clasp_anchor_${sx > 0 ? 'l' : 'r'}`, anchorGeo, matDarkIron);
    anc.position.set(sx * (L.rNeck + 0.008 * S), L.neckY, 0.006 * S);
    animGroup.add(anc);
  }
  anchorGeo.dispose();

  const frontWireZ = L.rBody + 0.016 * S;
  const upperBailGeo = makeTaperedTube([
    [-(L.rNeck + 0.008 * S), L.neckY, 0.008 * S],
    [-(L.rNeck + 0.016 * S), L.neckY + 0.008 * S, L.rNeck * 0.72],
    [-0.022 * S, L.neckY + 0.016 * S, frontWireZ],
    [0.022 * S, L.neckY + 0.016 * S, frontWireZ],
    [L.rNeck + 0.016 * S, L.neckY + 0.008 * S, L.rNeck * 0.72],
    [L.rNeck + 0.008 * S, L.neckY, 0.008 * S]
  ], L.rWire, 20, 8, { capEnds: true });
  const upperBail = markNamedPart(makeMesh('jar_clasp_wire_upper', upperBailGeo, matSteel));
  animGroup.add(upperBail);
  upperBailGeo.dispose();

  const lowerBailGeo = makeTaperedTube([
    [-0.016 * S, L.neckY + 0.012 * S, frontWireZ],
    [-0.019 * S, L.neckY - 0.030 * S, frontWireZ + 0.004 * S],
    [0, L.neckY - 0.042 * S, frontWireZ + 0.005 * S],
    [0.019 * S, L.neckY - 0.030 * S, frontWireZ + 0.004 * S],
    [0.016 * S, L.neckY + 0.012 * S, frontWireZ]
  ], L.rWire * 0.92, 16, 8, { capEnds: true });
  const lowerBail = makeMesh('jar_clasp_wire_lower', lowerBailGeo, matSteel);
  animGroup.add(lowerBail);
  lowerBailGeo.dispose();

  const leverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.018 * S, 0.018 * S],
    [0.018 * S, 0.018 * S],
    [0.014 * S, -0.020 * S],
    [-0.014 * S, -0.020 * S]
  ], 0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }));
  const claspLever = markNamedPart(makeMesh('jar_clasp_lever', leverGeo, matClaspGrip));
  claspLever.position.set(0, L.neckY - 0.024 * S, frontWireZ + 0.004 * S);
  animGroup.add(claspLever);
  leverGeo.dispose();

  const indGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const indMesh = markNamedPart(makeMesh('jar_clasp_indicator', indGeo, matIndicator, false));
  indMesh.position.set(0, L.neckY - 0.022 * S, frontWireZ + 0.013 * S);
  animGroup.add(indMesh);
  indGeo.dispose();

  const tagAnchorX = -(L.rNeck + 0.010 * S);
  const tagCenter = [tagAnchorX - 0.014 * S, L.neckY - 0.044 * S, 0.022 * S];
  makeStrutBetween(
    'jar_size_tag_wire',
    [tagAnchorX, L.neckY - 0.002 * S, 0.008 * S],
    [tagCenter[0], tagCenter[1] + 0.016 * S, tagCenter[2]],
    0.0024 * S, matSteel, { parent: animGroup, embed: 0.004 * S }
  );
  const tagGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.016 * S, 0.016 * S],
    [0.016 * S, 0.016 * S],
    [0.020 * S, 0],
    [0.012 * S, -0.018 * S],
    [-0.012 * S, -0.018 * S],
    [-0.020 * S, 0]
  ], 0.005 * S, 0.0018 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  const sizeTag = markNamedPart(makeMesh('jar_brass_size_tag', tagGeo, matBrass));
  sizeTag.position.set(tagCenter[0], tagCenter[1], tagCenter[2]);
  sizeTag.rotation.set(0.12, -0.55, 0.08);
  animGroup.add(sizeTag);
  tagGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_jar_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = pal.claspGrip;
    ctx2d.fillRect(24, 24, w - 48, 48);
    ctx2d.fillStyle = '#FFF8EC';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WORKSHOP HARDWARE', w * 0.5, 48, w - 72);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 56px sans-serif';
    ctx2d.fillText('M8 WASHERS', w * 0.5, 130, w - 64);
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('DIN 125 · ZINC & BRASS · Ø16mm', w * 0.5, 196, w - 64);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(62, 130, 22, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w - 62, 130, 22, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 256, roughness: 0.78, metalness: 0.0 });
  mountSurfaceDecal('jar_front_label', jarMesh, matFrontLabel, [L.rBody * 1.15, L.jarH * 0.30], {
    face: '+z',
    offsetUV: [0, -0.028 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackLabel = makeCanvasDecal('mat_jar_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BIN A-08 · LOT 402', w * 0.5, 46, w - 40);
    for (let b = 0; b < 18; b++) {
      const bw = (b % 3 === 0) ? 7 : 4;
      ctx2d.fillRect(28 + b * 11, 66, bw, 42);
    }
  }, { width: 256, height: 128, roughness: 0.80, metalness: 0.0 });
  mountSurfaceDecal('jar_back_label', jarMesh, matBackLabel, [L.rBody * 0.72, L.jarH * 0.17], {
    face: '-z',
    offsetUV: [0, -0.032 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (fillLevel !== 'empty') {
    const wBev = 0.0014 * S;
    const hHalf = L.washerH * 0.5;
    const washerGeo = makeLatheProfile([
      [L.rWasherHole, -hHalf + wBev],
      [L.rWasherHole + wBev, -hHalf],
      [L.rWasher - wBev, -hHalf],
      [L.rWasher, -hHalf + wBev],
      [L.rWasher, hHalf - wBev],
      [L.rWasher - wBev, hHalf],
      [L.rWasherHole + wBev, hHalf],
      [L.rWasherHole, hHalf - wBev],
      [L.rWasherHole, -hHalf + wBev]
    ], 16);

    const layerCount = fillLevel === 'full' ? 7 : 4;
    const maxRingR = Math.max(0.012 * S, L.rInner - L.rWasher - 0.006 * S);
    const layerStep = (L.cavityH * (fillLevel === 'full' ? 0.84 : 0.48)) / layerCount;
    let wIdx = 0;

    for (let ly = 0; ly < layerCount; ly++) {
      const yBase = L.innerFloorY + L.washerH * 0.5 + ly * layerStep;
      const isTopLayer = ly === layerCount - 1;
      const perLayer = isTopLayer ? 3 : (ly % 2 === 0 ? 4 : 3);
      for (let k = 0; k < perLayer; k++) {
        wIdx++;
        const ang = (k / perLayer) * Math.PI * 2 + ly * 0.75 + (rand() - 0.5) * 0.35;
        const rad = k === 0 && perLayer === 4
          ? maxRingR * 0.24
          : maxRingR * (0.68 + rand() * 0.24);
        const wMat = (wIdx % 3 === 0) ? matBrass : matSteel;
        const wMesh = makeMesh(`jar_washer_${wIdx}`, washerGeo, wMat);
        const tiltAmp = isTopLayer ? 0.34 : 0.14;
        wMesh.position.set(
          Math.cos(ang) * rad,
          yBase + (isTopLayer ? 0.004 * S : 0),
          Math.sin(ang) * rad
        );
        wMesh.rotation.set(
          (rand() - 0.5) * tiltAmp,
          rand() * Math.PI * 2,
          (rand() - 0.5) * tiltAmp
        );
        animGroup.add(wMesh);
      }
    }

    const looseDist = L.rBody + L.rWasher + 0.014 * S;
    const loose1 = markNamedPart(makeMesh('loose_washer_1', washerGeo, matSteel));
    loose1.position.set(looseDist * 0.82, L.washerH * 0.5, looseDist * 0.58);
    animGroup.add(loose1);

    const loose2 = makeMesh('loose_washer_2', washerGeo, matBrass);
    loose2.position.set(looseDist * 0.82 + L.rWasher * 1.15, L.washerH * 1.48, looseDist * 0.58 - L.rWasher * 0.45);
    loose2.rotation.set(0.18, 0.4, -0.16);
    animGroup.add(loose2);

    if (fillLevel === 'full') {
      const loose3 = makeMesh('loose_washer_3', washerGeo, matSteel);
      loose3.position.set(looseDist * 0.36, L.washerH * 0.5, looseDist * 0.94);
      animGroup.add(loose3);
    }
    washerGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidGlassGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rNeck - L.wallT - 0.003 * S, -0.010 * S],
    [L.rNeck - L.wallT - 0.002 * S, 0.002 * S],
    [L.rLid, 0.002 * S],
    [L.rLid, 0.014 * S],
    [L.rLid * 0.90, L.lidH * 0.72],
    [L.rLid * 0.62, L.lidH],
    [0, L.lidH]
  ], 28);
  const lidGlass = markNamedPart(makeMesh('jar_lid_glass', lidGlassGeo, matGlass));
  lidGlass.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidGlass);
  lidGlassGeo.dispose();

  const lidBandGeo = makeLatheProfile([
    [L.rLid - 0.002 * S, 0.001 * S],
    [L.rLid + 0.005 * S, 0.001 * S],
    [L.rLid + 0.005 * S, 0.015 * S],
    [L.rLid - 0.002 * S, 0.015 * S],
    [L.rLid - 0.002 * S, 0.001 * S]
  ], 24);
  const lidBand = markNamedPart(makeMesh('jar_lid_rim_band', lidBandGeo, matSteel));
  lidBand.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  const lidCrownGeo = makeLatheProfile([
    [0, L.lidH - 0.002 * S],
    [L.rLid * 0.42, L.lidH - 0.002 * S],
    [L.rLid * 0.46, L.lidH + 0.006 * S],
    [L.rLid * 0.36, L.lidH + 0.011 * S],
    [0, L.lidH + 0.011 * S]
  ], 20);
  const lidCrown = markNamedPart(makeMesh('jar_lid_crown', lidCrownGeo, matBrass));
  lidCrown.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidCrown);
  lidCrownGeo.dispose();

  const yokeGeo = makeTaperedTube([
    [-0.016 * S, 0.002 * S, 0],
    [-L.rLid * 0.56, L.lidH * 0.55, lidCenterZ * 0.42],
    [-L.rLid * 0.44, L.lidH + 0.006 * S, lidCenterZ],
    [0, L.lidH + 0.012 * S, lidCenterZ + L.rLid * 0.62],
    [L.rLid * 0.44, L.lidH + 0.006 * S, lidCenterZ],
    [L.rLid * 0.56, L.lidH * 0.55, lidCenterZ * 0.42],
    [0.016 * S, 0.002 * S, 0]
  ], L.rWire * 0.90, 22, 8, { capEnds: true });
  const lidYoke = markNamedPart(makeMesh('jar_lid_wire_yoke', yokeGeo, matSteel));
  lidOffset.add(lidYoke);
  yokeGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `jar_lid_hinge_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.014 * S, 0, 0],
      [sx * 0.014 * S, 0.008 * S, lidCenterZ - L.rLid + 0.004 * S],
      0.0042 * S, matDarkIron, { parent: lidOffset, embed: 0.004 * S }
    );
  }

  addSocket('interior_socket', animGroup, [0, L.innerFloorY + L.cavityH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody + 0.042 * S, 0.008 * S, L.rBody * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_washer_jar_body',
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