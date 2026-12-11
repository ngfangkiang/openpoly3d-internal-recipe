// Asset: spiced_wine_barrel_tap | Pack: holiday | OpenPoly3D V1.0 Recipe
// Coopered festive mulled-wine cask on carved timber cradle with articulated brass tap, warming brazier & spice garnish.

export const meta = {
  id: 'spiced_wine_barrel_tap',
  name: 'Spiced Wine Barrel Tap',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_tap', 'beverage_dispenser', 'customizable_colorway'],
  sceneTags: ['holiday', 'winter_market', 'barrel', 'spiced_wine', 'tavern', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of barrel crown for stacking spice jars, candles, or small lanterns',
    slot_1: 'Copper drip tray grate directly beneath the brass spigot nozzle for a mug',
    slot_2: 'Left front serving ledge for an extra ceramic cup or festive pastry plate',
    interior_socket: 'Barrel interior core for warm aroma steam or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mulled_oak',
      options: ['mulled_oak', 'nordic_pine', 'royal_mahogany']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    hasWarmerBrazier: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Winter Market Mulled Cask',
      values: { colorway: 'mulled_oak', accentColor: '', barrelLength: 0.78, hasWarmerBrazier: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Cider Keg',
      values: { colorway: 'nordic_pine', accentColor: '', barrelLength: 0.62, hasWarmerBrazier: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Royal Banquet Tun',
      values: { colorway: 'royal_mahogany', accentColor: '', barrelLength: 0.96, hasWarmerBrazier: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Hearthglow Pouring Cask',
      values: { colorway: 'mulled_oak', accentColor: '#FF9E2C', barrelLength: 0.82, hasWarmerBrazier: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Cellar Reserve Cask',
      values: { colorway: 'royal_mahogany', accentColor: '#FF3B6B', barrelLength: 0.90, hasWarmerBrazier: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'holiday_mulled_wine_mug',
    'festive_lantern_post',
    'winter_market_stall',
    'roasted_chestnut_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mulled_oak', 'nordic_pine', 'royal_mahogany'], 'mulled_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelLength = clamp(options.barrelLength, 0.62, 0.98, 0.78);
  const hasWarmerBrazier = options.hasWarmerBrazier !== undefined ? Boolean(options.hasWarmerBrazier) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelLength, hasWarmerBrazier, openAmount, nightMode, scale: scaleVal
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
    mulled_oak:     { oak: '#8E5A34', darkWood: '#5E391F', brass: '#D4A24C', copper: '#C46D43', iron: '#3A414A', ceramic: '#F2E7D3', wine: '#6E1428', ribbon: '#C93B4B', ember: '#FF9E2C' },
    nordic_pine:    { oak: '#B28352', darkWood: '#7A5432', brass: '#C7A96B', copper: '#B8764C', iron: '#434C56', ceramic: '#E8EFF5', wine: '#8C1D35', ribbon: '#2F6FD6', ember: '#FFB347' },
    royal_mahogany: { oak: '#6A3224', darkWood: '#421E16', brass: '#E2B654', copper: '#B85D3B', iron: '#2F333B', ceramic: '#F5EBD8', wine: '#580E22', ribbon: '#3B8C5A', ember: '#FF6B35' }
  };
  const pal = PALETTES[colorway] || PALETTES.mulled_oak;
  const glowHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const barrelL = barrelLength * S;
  const halfL = barrelL * 0.5;
  const rBelly = 0.27 * S;
  const rHead = 0.215 * S;
  const barrelCenterY = 0.58 * S;
  const zTrestle = halfL * 0.56;
  const trestleThick = 0.056 * S;
  const hearthDeckY = 0.14 * S;
  const shelfTopY = 0.255 * S;
  const shelfThick = 0.036 * S;
  const frontHeadZ = halfL - 0.032 * S;
  const tapY = barrelCenterY - 0.095 * S;
  const tapValveZ = halfL + 0.115 * S;
  const spoutTipZ = halfL + 0.168 * S;
  const spoutTipY = tapY - 0.072 * S;
  const rPlaque = 0.072 * S;
  const rMug = 0.044 * S;
  const mugH = 0.102 * S;
  const rBrazier = 0.145 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, barrelL, halfL, rBelly, rHead, barrelCenterY, zTrestle, trestleThick,
    hearthDeckY, shelfTopY, shelfThick, frontHeadZ, tapY, tapValveZ,
    spoutTipZ, spoutTipY, rPlaque, rMug, mugH, rBrazier, smoothness
  });

  const evalBarrelR = (zVal) => {
    const u = Math.min(1, Math.abs(zVal) / L.halfL);
    return L.rBelly - (L.rBelly - L.rHead) * u * u;
  };

  const matOak = makeMat('mat_barrel_oak', 'wood_natural', {
    color: pal.oak, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDarkWood = makeMat('mat_cradle_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_tap_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matCopper = makeMat('mat_drip_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matIron = makeMat('mat_forge_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matCeramic = makeMat('mat_mug_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matWine = makeMat('mat_spiced_wine', 'primary_surface', {
    color: pal.wine, roughness: 0.12, metalness: 0.08
  });
  const matSpice = makeMat('mat_spice_cinnamon', 'wood_natural', {
    color: '#7D4424', roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'bark'
  });
  const matPine = makeMat('mat_holly_pine', 'cloth_accent', {
    color: '#2E6F40', roughness: 0.76, metalness: 0.0
  });
  const matRibbon = makeMat('mat_festive_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCitrus = makeMat('mat_orange_slice', 'primary_surface', {
    color: '#E8832A', roughness: 0.48, metalness: 0.02
  });
  const matEmber = makeMat('mat_warmer_ember', 'emissive_core', {
    color: glowHex, roughness: 0.24, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGem = makeMat('mat_tap_gem', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mulled_oak;
    const gHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_barrel_oak) matByName.mat_barrel_oak.color.set(p.oak);
    if (matByName.mat_cradle_wood) matByName.mat_cradle_wood.color.set(p.darkWood);
    if (matByName.mat_tap_brass) matByName.mat_tap_brass.color.set(p.brass);
    if (matByName.mat_drip_copper) matByName.mat_drip_copper.color.set(p.copper);
    if (matByName.mat_forge_iron) matByName.mat_forge_iron.color.set(p.iron);
    if (matByName.mat_mug_ceramic) matByName.mat_mug_ceramic.color.set(p.ceramic);
    if (matByName.mat_spiced_wine) matByName.mat_spiced_wine.color.set(p.wine);
    if (matByName.mat_festive_ribbon) matByName.mat_festive_ribbon.color.set(p.ribbon);
    if (matByName.mat_warmer_ember) {
      matByName.mat_warmer_ember.color.set(gHex);
      setDayEmissive(matByName.mat_warmer_ember, gHex, 0.28);
      setNightEmissive(matByName.mat_warmer_ember, gHex, 1.65);
    }
    if (matByName.mat_tap_gem) {
      matByName.mat_tap_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tap_gem, gHex, 0.20);
      setNightEmissive(matByName.mat_tap_gem, gHex, 1.45);
    }
  });

  // 1. Primary Coopered Wine Barrel
  const barrelPairs = [[0, -L.frontHeadZ], [L.rHead - 0.022 * S, -L.frontHeadZ], [L.rHead - 0.018 * S, -L.halfL]];
  const profileSteps = 12;
  for (let i = 0; i <= profileSteps; i++) {
    const t = i / profileSteps;
    const zPos = -L.halfL + t * L.barrelL;
    barrelPairs.push([evalBarrelR(zPos), zPos]);
  }
  barrelPairs.push([L.rHead - 0.018 * S, L.halfL], [L.rHead - 0.022 * S, L.frontHeadZ], [0, L.frontHeadZ]);

  const barrelGeo = makeLatheProfile(barrelPairs, lodSeg(28, 16), null, 34);
  const barrelMesh = markNamedPart(makeMesh('barrel_body', barrelGeo, matOak));
  barrelMesh.rotation.x = Math.PI * 0.5;
  barrelMesh.position.set(0, L.barrelCenterY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // 2. Sculpted Brass Hoops & 1.5x Domed Rivets
  const hoopZFracs = [-0.84, -0.34, 0.34, 0.84];
  const rivetGeo = new THREE.SphereGeometry(0.0105 * S, 8, 6);
  for (const [hIdx, frac] of hoopZFracs.entries()) {
    const hz = frac * L.halfL;
    const bandHalfW = 0.024 * S;
    const rLeft = evalBarrelR(hz - bandHalfW);
    const rMid = evalBarrelR(hz);
    const rRight = evalBarrelR(hz + bandHalfW);
    const rInner = Math.min(rLeft, rRight) - 0.008 * S;
    const hoopThick = 0.014 * S;
    const hoopPairs = [
      [rInner, hz - bandHalfW],
      [rLeft + hoopThick * 0.65, hz - bandHalfW],
      [rLeft + hoopThick, hz - bandHalfW * 0.72],
      [rMid + hoopThick, hz],
      [rRight + hoopThick, hz + bandHalfW * 0.72],
      [rRight + hoopThick * 0.65, hz + bandHalfW],
      [rInner, hz + bandHalfW]
    ];
    const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoopPairs, lodSeg(26, 14), null, 32));
    const hoopMesh = makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, hIdx === 0 || hIdx === 3 ? matIron : matBrass);
    hoopMesh.rotation.x = Math.PI * 0.5;
    hoopMesh.position.set(0, L.barrelCenterY, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    const rivetAngles = [0, 60, 120, 180, 240, 300];
    for (const [rIdx, deg] of rivetAngles.entries()) {
      const rad = (deg * Math.PI) / 180;
      const rPos = rMid + hoopThick + 0.003 * S;
      const rivet = makeMesh(`hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.cos(rad) * rPos, L.barrelCenterY + Math.sin(rad) * rPos, hz);
      animGroup.add(rivet);
    }
  }
  rivetGeo.dispose();

  // 3. Timber Cradle Trestles, Stretchers, Hearth Deck & Front Serving Shelf
  const rAtTrestle = evalBarrelR(L.zTrestle);
  const saddleR = rAtTrestle - 0.008 * S;
  const trestlePts = [
    [-0.30 * S, 0],
    [-0.275 * S, L.barrelCenterY - 0.055 * S]
  ];
  const arcSegs = 10;
  for (let i = 0; i <= arcSegs; i++) {
    const a = Math.PI * 1.10 + (i / arcSegs) * (Math.PI * 0.80);
    trestlePts.push([Math.cos(a) * saddleR, L.barrelCenterY + Math.sin(a) * saddleR]);
  }
  trestlePts.push(
    [0.275 * S, L.barrelCenterY - 0.055 * S],
    [0.30 * S, 0],
    [0.18 * S, 0],
    [0.145 * S, 0.095 * S],
    [-0.145 * S, 0.095 * S],
    [-0.18 * S, 0]
  );
  const trestleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trestlePts, L.trestleThick, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const trestleFront = markNamedPart(makeMesh('cradle_trestle_front', trestleGeo, matDarkWood));
  trestleFront.position.set(0, 0, L.zTrestle);
  animGroup.add(trestleFront);

  const trestleRear = markNamedPart(makeMesh('cradle_trestle_rear', trestleGeo, matDarkWood));
  trestleRear.position.set(0, 0, -L.zTrestle);
  animGroup.add(trestleRear);
  trestleGeo.dispose();

  const stretcherLen = L.zTrestle * 2 + L.trestleThick + 0.055 * S;
  const stretcherGeo = makeRoundedBox(0.052 * S, 0.048 * S, stretcherLen, 0.009 * S, 2, L.smoothness);
  for (const [sIdx, sx] of [-1, 1].entries()) {
    const beam = makeMesh(`cradle_stretcher_${sIdx === 0 ? 'r' : 'l'}`, stretcherGeo, matDarkWood);
    beam.position.set(sx * 0.215 * S, 0.116 * S, 0);
    animGroup.add(beam);
  }
  stretcherGeo.dispose();

  const hearthDeckGeo = makeRoundedBox(0.39 * S, 0.032 * S, L.zTrestle * 2 - 0.022 * S, 0.008 * S, 2, L.smoothness);
  const hearthDeck = markNamedPart(makeMesh('cradle_hearth_deck', hearthDeckGeo, matDarkWood));
  hearthDeck.position.set(0, L.hearthDeckY - 0.016 * S, 0);
  animGroup.add(hearthDeck);
  hearthDeckGeo.dispose();

  const shelfFrontZ = L.halfL + 0.265 * S;
  const shelfRearZ = L.zTrestle - 0.012 * S;
  const shelfDepth = shelfFrontZ - shelfRearZ;
  const shelfGeo = makeRoundedBox(0.48 * S, L.shelfThick, shelfDepth, 0.010 * S, 2, L.smoothness);
  const shelfMesh = markNamedPart(makeMesh('serving_shelf', shelfGeo, matOak));
  shelfMesh.position.set(0, L.shelfTopY - L.shelfThick * 0.5, (shelfFrontZ + shelfRearZ) * 0.5);
  animGroup.add(shelfMesh);
  shelfGeo.dispose();

  const corbelPts = [
    [L.zTrestle + 0.01 * S, L.shelfTopY - L.shelfThick + 0.006 * S],
    [shelfFrontZ - 0.045 * S, L.shelfTopY - L.shelfThick + 0.006 * S],
    [L.zTrestle + 0.01 * S, L.hearthDeckY - 0.01 * S]
  ];
  const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.034 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  for (const [cIdx, sx] of [-1, 1].entries()) {
    const corbel = makeMesh(`shelf_corbel_${cIdx === 0 ? 'r' : 'l'}`, corbelGeo, matDarkWood);
    corbel.position.set(sx * 0.175 * S, 0, 0);
    animGroup.add(corbel);
  }
  corbelGeo.dispose();

  const handleRingGeo = new THREE.TorusGeometry(0.036 * S, 0.0085 * S, 8, 14);
  for (const [hIdx, sx] of [-1, 1].entries()) {
    const ring = makeMesh(`rear_carry_handle_${hIdx === 0 ? 'r' : 'l'}`, handleRingGeo, matIron);
    ring.position.set(sx * 0.22 * S, 0.29 * S, -L.zTrestle - L.trestleThick * 0.5 - 0.006 * S);
    animGroup.add(ring);
  }
  handleRingGeo.dispose();

  // 4. Front & Rear Vintage Medallion Plaques + Canvas Decals
  const plaqueGeo = makeLatheProfile([
    [0, -0.010 * S],
    [L.rPlaque, -0.010 * S],
    [L.rPlaque, 0.006 * S],
    [L.rPlaque - 0.007 * S, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(22, 12), null, 34);
  const frontPlaque = markNamedPart(makeMesh('front_plaque_disc', plaqueGeo, matDarkWood));
  frontPlaque.rotation.x = Math.PI * 0.5;
  frontPlaque.position.set(0, L.barrelCenterY + 0.068 * S, L.frontHeadZ + 0.004 * S);
  animGroup.add(frontPlaque);

  const rearPlaque = markNamedPart(makeMesh('rear_plaque_disc', plaqueGeo, matDarkWood));
  rearPlaque.rotation.x = -Math.PI * 0.5;
  rearPlaque.position.set(0, L.barrelCenterY + 0.020 * S, -L.frontHeadZ - 0.004 * S);
  animGroup.add(rearPlaque);
  plaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_barrel_front_label', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C97D';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.37, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('SPICED', cx, cy - 26, w * 0.66);
    ctx2d.font = 'bold 38px Georgia, serif';
    ctx2d.fillText('WINE', cx, cy + 12, w * 0.66);
    ctx2d.fillStyle = '#E8B85B';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('EST. 1884', cx, cy + 50, w * 0.54);
  }, { size: 256, clipCircle: true, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('barrel_front_label', frontPlaque, matFrontDecal, [L.rPlaque * 1.72, L.rPlaque * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_barrel_rear_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#4A2B18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.47, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#C99846';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F5DFB0';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('RESERVE', cx, cy - 16, w * 0.68);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('NO. 12', cx, cy + 20, w * 0.56);
  }, { size: 256, clipCircle: true, roughness: 0.48, metalness: 0.12 });
  mountSurfaceDecal('barrel_rear_stamp', rearPlaque, matRearDecal, [L.rPlaque * 1.72, L.rPlaque * 1.72], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Top Oak Bung Collar & Rear Drain Plug
  const bungCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.030 * S, -0.015 * S], [0.056 * S, -0.015 * S], [0.054 * S, 0.012 * S],
    [0.046 * S, 0.022 * S], [0.030 * S, 0.022 * S]
  ], lodSeg(18, 12), null, 32));
  const bungCollar = markNamedPart(makeMesh('top_bung_collar', bungCollarGeo, matBrass));
  bungCollar.position.set(0, L.barrelCenterY + L.rBelly - 0.004 * S, 0);
  animGroup.add(bungCollar);
  bungCollarGeo.dispose();

  const bungPlugGeo = makeLatheProfile([
    [0, -0.014 * S], [0.032 * S, -0.014 * S], [0.038 * S, 0.030 * S],
    [0.034 * S, 0.038 * S], [0, 0.038 * S]
  ], lodSeg(16, 10), null, 34);
  const bungPlug = markNamedPart(makeMesh('top_bung_stopper', bungPlugGeo, matDarkWood));
  bungPlug.position.set(0, L.barrelCenterY + L.rBelly + 0.010 * S, 0);
  bungPlug.rotation.z = (rand() - 0.5) * 0.06;
  animGroup.add(bungPlug);
  bungPlugGeo.dispose();

  const bungRing = makeMesh('top_bung_pull_ring', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 14), matBrass);
  bungRing.position.set(0, L.barrelCenterY + L.rBelly + 0.056 * S, 0);
  animGroup.add(bungRing);

  const rearPlugGeo = makeLatheProfile([
    [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.028 * S, 0.014 * S],
    [0.022 * S, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(14, 10), null, 34);
  const rearPlug = makeMesh('rear_drain_plug', rearPlugGeo, matBrass);
  rearPlug.rotation.x = -Math.PI * 0.5;
  rearPlug.position.set(0, L.barrelCenterY - 0.11 * S, -L.frontHeadZ - 0.002 * S);
  animGroup.add(rearPlug);
  rearPlugGeo.dispose();

  // 6. Hero Brass Spigot Assembly + Articulated lever_pivot
  const escGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.056 * S, -0.012 * S], [0.054 * S, 0.010 * S],
    [0.040 * S, 0.022 * S], [0.026 * S, 0.026 * S], [0, 0.026 * S]
  ], lodSeg(20, 12), null, 30));
  const escMesh = markNamedPart(makeMesh('spigot_escutcheon', escGeo, matBrass));
  escMesh.rotation.x = Math.PI * 0.5;
  escMesh.position.set(0, L.tapY, L.frontHeadZ + 0.002 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.0075 * S, 7, 5);
  for (let bi = 0; bi < 4; bi++) {
    const ba = (bi * Math.PI) * 0.5 + Math.PI * 0.25;
    const bolt = makeMesh(`spigot_bolt_${bi + 1}`, boltGeo, matIron);
    bolt.position.set(Math.cos(ba) * 0.043 * S, L.tapY + Math.sin(ba) * 0.043 * S, L.frontHeadZ + 0.014 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const spigotLen = L.tapValveZ - L.frontHeadZ + 0.025 * S;
  const spigotBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.022 * S, spigotLen * 0.35],
    [0.027 * S, spigotLen * 0.50], [0.020 * S, spigotLen * 0.62],
    [0.022 * S, spigotLen], [0, spigotLen]
  ], lodSeg(18, 12), null, 32));
  const spigotBody = markNamedPart(makeMesh('spigot_body', spigotBodyGeo, matBrass));
  spigotBody.rotation.x = Math.PI * 0.5;
  spigotBody.position.set(0, L.tapY, L.frontHeadZ);
  animGroup.add(spigotBody);
  spigotBodyGeo.dispose();

  const spoutCurve = [
    [0, L.tapY, L.tapValveZ - 0.005 * S],
    [0, L.tapY - 0.006 * S, L.tapValveZ + 0.032 * S],
    [0, L.tapY - 0.034 * S, L.spoutTipZ - 0.004 * S],
    [0, L.spoutTipY, L.spoutTipZ]
  ];
  const spoutGeo = makeTaperedTube(spoutCurve, [0.019 * S, 0.017 * S, 0.014 * S, 0.012 * S], lodSeg(14, 8), lodSeg(12, 8), {
    capEnds: true
  });
  const spoutMesh = markNamedPart(makeMesh('spigot_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const turretGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.026 * S], [0.020 * S, -0.026 * S], [0.024 * S, 0.018 * S],
    [0.028 * S, 0.034 * S], [0.018 * S, 0.044 * S], [0.016 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(16, 10), null, 32));
  const turretMesh = markNamedPart(makeMesh('spigot_valve_turret', turretGeo, matBrass));
  turretMesh.position.set(0, L.tapY, L.tapValveZ);
  animGroup.add(turretMesh);
  turretGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.tapY + 0.068 * S, L.tapValveZ], {
    role: 'tap_valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 75] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [openAmount * 1.15, 0, 0] });

  const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S], [0.011 * S, -0.012 * S], [0.014 * S, 0.024 * S],
    [0.018 * S, 0.056 * S], [0.013 * S, 0.078 * S], [0, 0.078 * S]
  ], lodSeg(14, 10), null, 32));
  const stemMesh = markNamedPart(makeMesh('tap_lever_stem', stemGeo, matBrass));
  leverOffset.add(stemMesh);
  stemGeo.dispose();

  const tBarGeo = makeLatheProfile([
    [0, -0.072 * S], [0.011 * S, -0.072 * S], [0.017 * S, -0.054 * S],
    [0.011 * S, -0.022 * S], [0.011 * S, 0.022 * S],
    [0.017 * S, 0.054 * S], [0.011 * S, 0.072 * S], [0, 0.072 * S]
  ], lodSeg(14, 10), null, 32);
  const tBarMesh = markNamedPart(makeMesh('tap_lever_handle', tBarGeo, matDarkWood));
  tBarMesh.rotation.z = Math.PI * 0.5;
  tBarMesh.position.set(0, 0.058 * S, 0);
  leverOffset.add(tBarMesh);
  tBarGeo.dispose();

  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const finialGem = markNamedPart(makeMesh('tap_lever_gem', finialGeo, matGem, false));
  finialGem.position.set(0, 0.088 * S, 0);
  leverOffset.add(finialGem);
  finialGeo.dispose();

  if (openAmount > 0.1) {
    const streamGeo = makeTaperedTube([
      [0, L.spoutTipY + 0.006 * S, L.spoutTipZ],
      [0, (L.spoutTipY + L.shelfTopY + 0.095 * S) * 0.5, L.spoutTipZ + 0.004 * S],
      [0, L.shelfTopY + 0.092 * S, L.spoutTipZ]
    ], [0.0075 * S, 0.0062 * S, 0.0085 * S], lodSeg(10, 6), lodSeg(10, 6), { capEnds: true });
    const streamMesh = markNamedPart(makeMesh('spiced_wine_stream', streamGeo, matWine, false));
    animGroup.add(streamMesh);
    streamGeo.dispose();
  }

  // 7. Copper Drip Tray, Grate & Glazed Ceramic Mulled-Wine Mug
  const dripTrayH = 0.026 * S;
  const dripTrayGeo = makeRecessedPanel(0.21 * S, dripTrayH, 0.17 * S, 0.018 * S, dripTrayH * 0.72, 0.005 * S, { upAxis: '+y' });
  const dripTray = markNamedPart(makeMesh('copper_drip_tray', dripTrayGeo, matCopper));
  dripTray.position.set(0, L.shelfTopY + dripTrayH * 0.5 - 0.002 * S, L.spoutTipZ);
  animGroup.add(dripTray);
  dripTrayGeo.dispose();

  const grateBarGeo = makeRoundedBox(0.168 * S, 0.005 * S, 0.010 * S, 0.002 * S, 1, 2.5);
  for (const [gIdx, gz] of [-0.048, -0.016, 0.016, 0.048].entries()) {
    const bar = makeMesh(`drip_grate_bar_${gIdx + 1}`, grateBarGeo, matBrass);
    bar.position.set(0, L.shelfTopY + dripTrayH - 0.005 * S, L.spoutTipZ + gz * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  const mugBaseY = L.shelfTopY + dripTrayH - 0.003 * S;
  const mugGeo = makeLatheProfile([
    [0, 0], [L.rMug * 0.86, 0], [L.rMug, L.mugH * 0.14],
    [L.rMug * 1.04, L.mugH * 0.52], [L.rMug * 0.96, L.mugH * 0.92],
    [L.rMug * 1.02, L.mugH], [L.rMug * 0.86, L.mugH],
    [L.rMug * 0.82, L.mugH * 0.76], [0, L.mugH * 0.76]
  ], lodSeg(18, 12), null, 34);
  const mugMesh = markNamedPart(makeMesh('mulled_wine_mug', mugGeo, matCeramic));
  mugMesh.position.set(0, mugBaseY, L.spoutTipZ);
  animGroup.add(mugMesh);
  mugGeo.dispose();

  const mugHandleGeo = makeTaperedTube([
    [L.rMug * 0.88, mugBaseY + L.mugH * 0.78, L.spoutTipZ],
    [L.rMug * 1.52, mugBaseY + L.mugH * 0.72, L.spoutTipZ],
    [L.rMug * 1.50, mugBaseY + L.mugH * 0.30, L.spoutTipZ],
    [L.rMug * 0.88, mugBaseY + L.mugH * 0.22, L.spoutTipZ]
  ], 0.0075 * S, lodSeg(10, 6), lodSeg(8, 6), { capEnds: true });
  const mugHandle = makeMesh('mug_handle', mugHandleGeo, matCeramic);
  animGroup.add(mugHandle);
  mugHandleGeo.dispose();

  const mugWineGeo = makeLatheProfile([
    [0, 0], [L.rMug * 0.83, 0], [L.rMug * 0.83, 0.008 * S], [0, 0.008 * S]
  ], lodSeg(14, 10), null, 30);
  const mugWine = makeMesh('mug_wine_fill', mugWineGeo, matWine, false);
  mugWine.position.set(0, mugBaseY + L.mugH * 0.80, L.spoutTipZ);
  animGroup.add(mugWine);
  mugWineGeo.dispose();

  const mugStickGeo = makeTaperedTube([
    [-0.014 * S, mugBaseY + L.mugH * 0.74, L.spoutTipZ - 0.008 * S],
    [-0.032 * S, mugBaseY + L.mugH * 1.24, L.spoutTipZ - 0.016 * S]
  ], 0.0055 * S, 6, 7, { capEnds: true });
  const mugStick = makeMesh('mug_cinnamon_stick', mugStickGeo, matSpice);
  animGroup.add(mugStick);
  mugStickGeo.dispose();

  const orangeGeo = makeLatheProfile([
    [0, -0.003 * S], [0.022 * S, -0.003 * S], [0.022 * S, 0.003 * S], [0, 0.003 * S]
  ], lodSeg(12, 8), null, 30);
  const orangeSlice = makeMesh('mug_orange_garnish', orangeGeo, matCitrus);
  orangeSlice.position.set(0.020 * S, mugBaseY + L.mugH * 0.94, L.spoutTipZ + 0.016 * S);
  orangeSlice.rotation.set(0.55, 0.35, -0.45);
  animGroup.add(orangeSlice);
  orangeGeo.dispose();

  // 8. Asymmetric Festive Spice Bundle & Holly Accent
  const spiceX = 0.165 * S;
  const spiceZ = L.spoutTipZ - 0.015 * S;
  const quillOffsets = [[-0.009, 0.008], [0.009, 0.008], [0, 0.022]];
  for (const [qIdx, [qx, qy]] of quillOffsets.entries()) {
    const quillGeo = makeTaperedTube([
      [spiceX + qx * S, L.shelfTopY + qy * S, spiceZ - 0.055 * S],
      [spiceX + qx * S + 0.008 * S, L.shelfTopY + qy * S, spiceZ + 0.055 * S]
    ], 0.0085 * S, 6, 8, { capEnds: true });
    const quill = makeMesh(`cinnamon_quill_${qIdx + 1}`, quillGeo, matSpice);
    animGroup.add(quill);
    quillGeo.dispose();
  }

  const bundleWrapGeo = makeTaperedTube([
    [spiceX - 0.022 * S, L.shelfTopY + 0.015 * S, spiceZ],
    [spiceX, L.shelfTopY + 0.034 * S, spiceZ],
    [spiceX + 0.022 * S, L.shelfTopY + 0.015 * S, spiceZ],
    [spiceX, L.shelfTopY + 0.002 * S, spiceZ]
  ], 0.006 * S, 12, 6, { closed: true, profile: 'strap', aspect: 2.2 });
  const bundleWrap = makeMesh('cinnamon_ribbon_wrap', bundleWrapGeo, matRibbon);
  animGroup.add(bundleWrap);
  bundleWrapGeo.dispose();

  const anisePts = [];
  for (let ai = 0; ai < 12; ai++) {
    const ang = (ai / 12) * Math.PI * 2;
    const rad = ai % 2 === 0 ? 0.022 * S : 0.009 * S;
    anisePts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
  }
  const aniseGeo = makeBeveledExtrude(anisePts, 0.009 * S, 0.0025 * S, { axis: 'y', bevelSegments: 1 });
  const aniseMesh = makeMesh('star_anise_pod', aniseGeo, matSpice);
  aniseMesh.position.set(spiceX - 0.022 * S, L.shelfTopY + 0.004 * S, spiceZ + 0.068 * S);
  aniseMesh.rotation.y = 0.4;
  animGroup.add(aniseMesh);
  aniseGeo.dispose();

  const berryGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const hollyBaseX = -0.145 * S;
  const hollyBaseY = L.barrelCenterY + Math.sqrt(Math.max(0.001, L.rHead * L.rHead - hollyBaseX * hollyBaseX)) * 0.92;
  for (const [bIdx, [bx, by, bz]] of [[0, 0, 0], [0.016, 0.008, 0.004], [-0.012, 0.014, 0.005]].entries()) {
    const berry = makeMesh(`holly_berry_${bIdx + 1}`, berryGeo, matRibbon);
    berry.position.set(hollyBaseX + bx * S, hollyBaseY + by * S, L.halfL - 0.012 * S + bz * S);
    animGroup.add(berry);
  }
  berryGeo.dispose();

  const leafPts = [[0, 0], [0.026 * S, 0.014 * S], [0.052 * S, 0.004 * S], [0.026 * S, -0.014 * S]];
  const leafGeo = makeBeveledExtrude(leafPts, 0.006 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (const [lIdx, lRot] of [0.35, -0.85].entries()) {
    const leaf = makeMesh(`holly_leaf_${lIdx + 1}`, leafGeo, matPine);
    leaf.position.set(hollyBaseX, hollyBaseY, L.halfL - 0.018 * S);
    leaf.rotation.z = lRot;
    animGroup.add(leaf);
  }
  leafGeo.dispose();

  // 9. Optional Cast-Iron Warming Ember Brazier (Structure Knob)
  if (hasWarmerBrazier) {
    const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBrazier + 0.026 * S, 0], [L.rBrazier + 0.020 * S, 0.012 * S], [0, 0.012 * S]
    ], lodSeg(20, 12), null, 30));
    const hearthPlate = markNamedPart(makeMesh('brazier_hearth_plate', plateGeo, matIron));
    hearthPlate.position.set(0, L.hearthDeckY - 0.002 * S, 0);
    animGroup.add(hearthPlate);
    plateGeo.dispose();

    const bowlBaseY = L.hearthDeckY + 0.026 * S;
    const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBrazier * 0.58, 0], [L.rBrazier * 0.92, 0.032 * S],
      [L.rBrazier, 0.066 * S], [L.rBrazier * 0.88, 0.068 * S],
      [L.rBrazier * 0.80, 0.036 * S], [0, 0.028 * S]
    ], lodSeg(22, 12), null, 32));
    const bowlMesh = markNamedPart(makeMesh('brazier_iron_bowl', bowlGeo, matIron));
    bowlMesh.position.set(0, bowlBaseY, 0);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const emberGeo = makeSmoothBlob(L.rBrazier * 0.68, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.36, scaleZ: 1.0, seed: 19
    });
    const emberMesh = markNamedPart(makeMesh('brazier_ember_bed', emberGeo, matEmber, false));
    emberMesh.position.set(0, bowlBaseY + 0.050 * S, 0);
    animGroup.add(emberMesh);
    emberGeo.dispose();

    const guardRing = makeMesh('brazier_guard_ring', new THREE.TorusGeometry(L.rBrazier * 0.96, 0.007 * S, 8, 22), matBrass);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(0, bowlBaseY + 0.088 * S, 0);
    animGroup.add(guardRing);

    for (let fi = 0; fi < 4; fi++) {
      const fa = (fi * Math.PI) * 0.5 + Math.PI * 0.25;
      const fx = Math.cos(fa) * L.rBrazier * 0.72;
      const fz = Math.sin(fa) * L.rBrazier * 0.72;
      makeStrutBetween(
        `brazier_foot_${fi + 1}`,
        [fx * 1.08, L.hearthDeckY + 0.006 * S, fz * 1.08],
        [fx * 0.85, bowlBaseY + 0.022 * S, fz * 0.85],
        0.011 * S, matIron, { embed: 0.008 * S, parent: animGroup }
      );
      const gx = Math.cos(fa) * L.rBrazier * 0.94;
      const gz = Math.sin(fa) * L.rBrazier * 0.94;
      makeStrutBetween(
        `brazier_guard_strut_${fi + 1}`,
        [gx, bowlBaseY + 0.058 * S, gz],
        [gx, bowlBaseY + 0.088 * S, gz],
        0.0065 * S, matBrass, { embed: 0.006 * S, parent: animGroup }
      );
    }
  }

  // 10. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.barrelCenterY + L.rBelly + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, mugBaseY, L.spoutTipZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-0.16 * S, L.shelfTopY, L.spoutTipZ - 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelCenterY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider([barrelMesh, trestleFront, trestleRear, hearthDeck], {
    name: 'col_barrel_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([shelfMesh, dripTray], {
    name: 'col_serving_shelf',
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