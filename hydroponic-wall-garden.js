// Asset: hydroponic_wall_garden | Pack: interior | OpenPoly3D V1.0 Recipe
// Architectural smart vertical hydroponic wall garden with tiered ceramic troughs,
// sliding nutrient reservoir drawer, side sight-glass manifold, and hinged LED grow hood.

export const meta = {
  id: 'hydroponic_wall_garden',
  name: 'Hydroponic Wall Garden',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['vertical_garden', 'openable_drawer', 'grow_lighting', 'interior_fixture', 'customizable_colorway'],
  sceneTags: ['hydroponic', 'garden', 'planter', 'interior', 'smart_home', 'botanical', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside sliding nutrient reservoir drawer for water cartridges or nutrient pods',
    slot_1: 'Lower hydroponic trough center for swappable herb pods or small botanical props',
    slot_2: 'Upper hydroponic trough center for swappable herb pods or moisture sensors',
    top_stack: 'Top center of hinged grow-light canopy for small decor or environmental sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'nordic_oak',
      options: ['nordic_oak', 'botanical_sage', 'obsidian_lab']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.78,
      max: 1.32,
      step: 0.06
    },
    tierCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Nordic Oak Wall Garden',
      values: { colorway: 'nordic_oak', accentColor: '', widthSpan: 1.04, tierCount: 3, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sage Herb Wall',
      values: { colorway: 'botanical_sage', accentColor: '', widthSpan: 0.78, tierCount: 2, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Hydro Tower',
      values: { colorway: 'obsidian_lab', accentColor: '', widthSpan: 1.32, tierCount: 4, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Full-Spectrum Bloom',
      values: { colorway: 'obsidian_lab', accentColor: '#FF3B6B', widthSpan: 1.08, tierCount: 3, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Botanical Bar',
      values: { colorway: 'botanical_sage', accentColor: '#00E5FF', widthSpan: 1.20, tierCount: 2, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_indoor_planter_pot',
    'botanical_watering_can',
    'minimalist_oak_sideboard',
    'desk_grow_lamp_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, makeGroundFoliageClump,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['nordic_oak', 'botanical_sage', 'obsidian_lab'], 'nordic_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.78, 1.32, 1.04);
  const tierCount = clampInt(options.tierCount, 2, 4, 3);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, tierCount, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    nordic_oak: {
      wood: '#B88958',
      frame: '#3A414A',
      brass: '#D4A24C',
      ceramic: '#F2ECE1',
      pebble: '#7B543E',
      leafA: '#54A847',
      leafB: '#2E7240',
      water: '#3CBBD8',
      led: '#FFF0C2'
    },
    botanical_sage: {
      wood: '#7E9680',
      frame: '#495450',
      brass: '#D9AE5F',
      ceramic: '#FAF5EA',
      pebble: '#845942',
      leafA: '#5DB84E',
      leafB: '#337D47',
      water: '#43C7D9',
      led: '#E8FFF2'
    },
    obsidian_lab: {
      wood: '#3E444E',
      frame: '#232830',
      brass: '#B8C4D0',
      ceramic: '#E4EAF0',
      pebble: '#5A4A42',
      leafA: '#4BB352',
      leafB: '#276B3E',
      water: '#00D4EE',
      led: '#FF6B9D'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.nordic_oak;
  const ledHex = resolveHex(accentColor, pal.led);

  const smoothVal = clamp(roleProfile?.smoothness, 2.2, 2.6, 2.45);
  const frameW = widthSpan * S;
  const frameD = 0.36 * S;
  const footH = 0.048 * S;
  const cabH = 0.34 * S;
  const baseTopY = footH + cabH;
  const tierPitch = 0.31 * S;
  const spineH = (0.28 + tierCount * 0.31) * S;
  const totalH = baseTopY + spineH;
  const pillarW = 0.044 * S;
  const pillarD = 0.056 * S;
  const backD = 0.036 * S;
  const backW = frameW - pillarW * 1.4;
  const troughW = frameW - pillarW * 2.6 - 0.04 * S;
  const troughH = 0.115 * S;
  const troughD = 0.205 * S;
  const drawerW = frameW - 0.12 * S;
  const drawerH = cabH - 0.095 * S;
  const drawerD = frameD - 0.08 * S;
  const drawerStroke = 0.22 * S;
  const hoodW = frameW + 0.02 * S;
  const hoodH = 0.068 * S;
  const hoodD = frameD + 0.05 * S;
  const hoodHingeZ = -frameD * 0.5 + 0.03 * S;
  const podsPerTier = clampInt(Math.round(widthSpan * 3.4), 3, 5, 4);

  const L = strictLayout({
    S, smoothVal, frameW, frameD, footH, cabH, baseTopY, tierPitch,
    spineH, totalH, pillarW, pillarD, backD, backW, troughW, troughH,
    troughD, drawerW, drawerH, drawerD, drawerStroke, hoodW, hoodH,
    hoodD, hoodHingeZ, tierCount, podsPerTier
  });

  const matWood = makeMat('mat_garden_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_garden_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_garden_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCeramic = makeMat('mat_garden_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.42, metalness: 0.04
  });
  const matPebble = makeMat('mat_garden_pebble', 'stone_mineral', {
    color: pal.pebble, roughness: 0.88, metalness: 0.02
  });
  const matLeafA = makeMat('mat_garden_leaf_a', 'organic_skin', {
    color: pal.leafA, roughness: 0.56, metalness: 0.02
  });
  const matLeafB = makeMat('mat_garden_leaf_b', 'secondary_trim', {
    color: pal.leafB, roughness: 0.62, metalness: 0.02
  });
  const matWater = makeMat('mat_garden_water', 'primary_surface', {
    color: pal.water, roughness: 0.14, metalness: 0.12
  });
  const matGlass = makeMat('mat_garden_glass', 'glass_clear', {
    color: '#D8F4FF', roughness: 0.08, metalness: 0.15,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matLed = makeMat('mat_garden_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.05,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.26,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matTelemetry = makeCanvasDecal('mat_garden_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3CBBD8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('HYDRO-OS v2', 28, 54, w - 56);
    ctx2d.fillStyle = '#6AE37C';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.fillText('pH 6.2   H2O 88%', 28, 118, w - 56);
    ctx2d.fillStyle = '#253545';
    ctx2d.fillRect(28, 148, w - 56, 26);
    ctx2d.fillStyle = '#4CE08A';
    ctx2d.fillRect(28, 148, (w - 56) * 0.84, 26);
    ctx2d.fillStyle = '#D8E6F2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('EC 1.4 mS  |  LED AUTO', 28, 218, w - 56);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.05,
    transparent: false,
    dayEmissive: '#3CBBD8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#3CBBD8', nightEmissiveIntensity: 0.95
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.nordic_oak;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_garden_wood) matByName.mat_garden_wood.color.set(p.wood);
    if (matByName.mat_garden_frame) matByName.mat_garden_frame.color.set(p.frame);
    if (matByName.mat_garden_brass) matByName.mat_garden_brass.color.set(p.brass);
    if (matByName.mat_garden_ceramic) matByName.mat_garden_ceramic.color.set(p.ceramic);
    if (matByName.mat_garden_pebble) matByName.mat_garden_pebble.color.set(p.pebble);
    if (matByName.mat_garden_leaf_a) matByName.mat_garden_leaf_a.color.set(p.leafA);
    if (matByName.mat_garden_leaf_b) matByName.mat_garden_leaf_b.color.set(p.leafB);
    if (matByName.mat_garden_water) matByName.mat_garden_water.color.set(p.water);
    if (matByName.mat_garden_led) {
      matByName.mat_garden_led.color.set(gHex);
      setDayEmissive(matByName.mat_garden_led, gHex, 0.26);
      setNightEmissive(matByName.mat_garden_led, gHex, 1.45);
    }
    if (matByName.mat_garden_telemetry) {
      setDayEmissive(matByName.mat_garden_telemetry, p.water, 0.18);
      setNightEmissive(matByName.mat_garden_telemetry, p.water, 0.95);
    }
  });

  // 1. Primary Base Cabinet & Turned Leveling Feet
  const footGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.012 * S],
    [0.019 * S, 0.024 * S], [0.032 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`garden_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
      foot.position.set(sx * (L.frameW * 0.5 - 0.068 * S), 0, sz * (L.frameD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const cabGeo = makeRecessedPanel(L.frameW, L.cabH, L.frameD, 0.044 * S, L.frameD * 0.78, 0.014 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('reservoir_cabinet', cabGeo, matWood));
  cabMesh.position.set(0, L.footH + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.016 * S, 0.024 * S, L.frameD + 0.014 * S, 0.008 * S, 2, L.smoothVal));
  const cabCap = makeMesh('reservoir_cap_trim', cabCapGeo, matFrame);
  cabCap.position.set(0, L.baseTopY, 0);
  animGroup.add(cabCap);
  cabCapGeo.dispose();

  // 2. Sliding Nutrient Reservoir Drawer (prismatic_slide)
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_reservoir_pivot', animGroup, [0, L.footH + L.cabH * 0.5, L.frameD * 0.5 - 0.022 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_reservoir_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const basinGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.76, 0.008 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('reservoir_basin', basinGeo, matCeramic));
  basinMesh.position.set(0, 0, -L.drawerD * 0.5);
  drawerOff.add(basinMesh);
  basinGeo.dispose();

  const waterSlabGeo = makeRoundedBox(L.drawerW - 0.052 * S, L.drawerH * 0.42, L.drawerD - 0.052 * S, 0.006 * S, 1, 2.4);
  const waterSlab = makeMesh('reservoir_nutrient_water', waterSlabGeo, matWater);
  waterSlab.position.set(0, -L.drawerH * 0.08, -L.drawerD * 0.5);
  drawerOff.add(waterSlab);
  waterSlabGeo.dispose();

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.020 * S, L.drawerH + 0.016 * S, 0.024 * S, 0.008 * S, 2, L.smoothVal));
  const fasciaMesh = markNamedPart(makeMesh('reservoir_drawer_front', fasciaGeo, matWood));
  fasciaMesh.position.set(0, 0, 0.010 * S);
  drawerOff.add(fasciaMesh);
  fasciaGeo.dispose();

  const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const pullMesh = makeMesh('reservoir_drawer_pull', pullGeo, matBrass);
  pullMesh.position.set(0, L.drawerH * 0.24, 0.032 * S);
  drawerOff.add(pullMesh);
  pullGeo.dispose();

  const gaugeWinGeo = makeRoundedBox(0.14 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  const gaugeWin = makeMesh('reservoir_level_window', gaugeWinGeo, matWater);
  gaugeWin.position.set(0, -L.drawerH * 0.16, 0.022 * S);
  drawerOff.add(gaugeWin);
  gaugeWinGeo.dispose();

  // 3. Architectural Backboard, Twin Side Uprights & Rear Service Detail (-Z)
  const backZ = -L.frameD * 0.5 + L.backD * 0.5 + 0.012 * S;
  const backGeo = makeRecessedPanel(L.backW, L.spineH, L.backD, 0.034 * S, 0.016 * S, 0.010 * S, { upAxis: '+z' });
  const backMesh = markNamedPart(makeMesh('garden_backboard', backGeo, matWood));
  backMesh.position.set(0, L.baseTopY + L.spineH * 0.5 - 0.010 * S, backZ);
  animGroup.add(backMesh);
  backGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pillarW, L.spineH + 0.024 * S, L.pillarD, 0.010 * S, 2, L.smoothVal));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.frameW * 0.5 - L.pillarW * 0.5 - 0.010 * S);
    const pillar = markNamedPart(makeMesh(`garden_pillar_${tag}`, pillarGeo, matFrame));
    pillar.position.set(px, L.baseTopY + L.spineH * 0.5 - 0.008 * S, backZ + 0.018 * S);
    animGroup.add(pillar);
  }
  pillarGeo.dispose();

  // Rear (-Z) French-cleat wall mounting bars, service louvers & cable channel
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.78, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  const boltGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [ci, cy] of [[1, L.baseTopY + L.spineH * 0.26], [2, L.baseTopY + L.spineH * 0.78]]) {
    const cleat = makeMesh(`rear_wall_cleat_${ci}`, cleatGeo, matFrame);
    cleat.position.set(0, cy, -L.frameD * 0.5 + 0.006 * S);
    animGroup.add(cleat);
    for (const bx of [-L.frameW * 0.30, L.frameW * 0.30]) {
      const bolt = makeMesh(`rear_cleat_bolt_${ci}_${bx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.position.set(bx, cy, -L.frameD * 0.5 - 0.003 * S);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  const rearLouvGeo = makeRecessedPanel(L.frameW * 0.44, L.cabH * 0.62, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearLouv = markNamedPart(makeMesh('rear_pump_service_panel', rearLouvGeo, matFrame));
  rearLouv.position.set(0, L.footH + L.cabH * 0.5, -L.frameD * 0.5 - 0.006 * S);
  animGroup.add(rearLouv);
  rearLouvGeo.dispose();

  const cableChanGeo = makeRoundedBox(0.036 * S, L.spineH * 0.72, 0.018 * S, 0.005 * S, 1, 2.4);
  const cableChan = makeMesh('rear_cable_channel', cableChanGeo, matFrame);
  cableChan.position.set(-L.frameW * 0.16, L.baseTopY + L.spineH * 0.36, -L.frameD * 0.5 + 0.006 * S);
  animGroup.add(cableChan);
  cableChanGeo.dispose();

  // 4. Tiered Hydroponic Planter Troughs, Net-Cups, Foliage & Under-Tier LEDs
  const troughGeo = makeRecessedPanel(L.troughW, L.troughH, L.troughD, 0.022 * S, L.troughH * 0.72, 0.014 * S, { upAxis: '+y' });
  const pebbleGeo = makeRoundedBox(L.troughW - 0.056 * S, 0.026 * S, L.troughD - 0.056 * S, 0.006 * S, 1, 2.4);
  const cupGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.034 * S, 0.028 * S], [0.042 * S, 0.034 * S],
    [0.042 * S, 0.042 * S], [0, 0.042 * S]
  ], 8);
  const ledBarGeo = makeRoundedBox(L.troughW * 0.84, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const ledHouseGeo = makeRoundedBox(L.troughW * 0.88, 0.016 * S, 0.034 * S, 0.005 * S, 1, 2.4);

  const troughZ = backZ + L.backD * 0.5 + L.troughD * 0.5 + 0.016 * S;
  const firstTierY = L.baseTopY + 0.19 * S;
  const tierYs = [];

  for (let t = 0; t < L.tierCount; t++) {
    const ty = firstTierY + t * L.tierPitch;
    tierYs.push(ty);

    const trough = markNamedPart(makeMesh(`hydro_trough_${t + 1}`, troughGeo, matCeramic));
    trough.position.set(0, ty, troughZ);
    animGroup.add(trough);

    const pebbles = makeMesh(`hydro_pebbles_${t + 1}`, pebbleGeo, matPebble);
    pebbles.position.set(0, ty + 0.012 * S, troughZ);
    animGroup.add(pebbles);

    // Side structural support struts embedding into pillars and trough underside
    for (const sgn of [-1, 1]) {
      const px = sgn * (L.frameW * 0.5 - L.pillarW * 0.5 - 0.010 * S);
      const tx = sgn * (L.troughW * 0.5 - 0.014 * S);
      makeStrutBetween(
        `trough_bracket_${t + 1}_${sgn > 0 ? 'l' : 'r'}`,
        [px, ty - 0.075 * S, backZ + 0.022 * S],
        [tx, ty - L.troughH * 0.42, troughZ + 0.020 * S],
        0.011 * S, matBrass, { parent: animGroup, embed: 0.016 * S }
      );
    }

    // Under-tier grow-light strip for tiers above tier 0
    if (t > 0) {
      const lHouse = makeMesh(`tier_led_housing_${t + 1}`, ledHouseGeo, matFrame);
      lHouse.position.set(0, ty - L.troughH * 0.5 - 0.006 * S, troughZ);
      const lBar = makeMesh(`tier_led_bar_${t + 1}`, ledBarGeo, matLed, false);
      lBar.position.set(0, ty - L.troughH * 0.5 - 0.014 * S, troughZ);
      animGroup.add(lHouse, lBar);
    }

    // Hydroponic net cups + lush layered stylized herbs/greens
    const podSpan = L.troughW - 0.14 * S;
    for (let p = 0; p < L.podsPerTier; p++) {
      const u = L.podsPerTier > 1 ? p / (L.podsPerTier - 1) - 0.5 : 0;
      const px = u * podSpan;
      const pz = troughZ + (rand() - 0.5) * 0.018 * S;
      const cup = makeMesh(`pod_cup_${t + 1}_${p + 1}`, cupGeo, matFrame);
      cup.position.set(px, ty + 0.018 * S, pz);
      animGroup.add(cup);

      const leafMat = (t + p) % 2 === 0 ? matLeafA : matLeafB;
      const altLeafMat = (t + p) % 2 === 0 ? matLeafB : matLeafA;
      const rBlob = (0.044 + rand() * 0.014) * S;

      const bushGeo = makeSmoothBlob(rBlob, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 3.4,
        scaleX: 1.18, scaleY: 0.88, scaleZ: 1.08, seed: 19 + t * 13 + p * 7
      });
      const bush = makeMesh(`pod_foliage_${t + 1}_${p + 1}`, bushGeo, leafMat);
      bush.position.set(px, ty + 0.068 * S + rBlob * 0.35, pz);
      bush.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
      animGroup.add(bush);
      bushGeo.dispose();

      const tuft = makeGroundFoliageClump(`pod_sprout_${t + 1}_${p + 1}`, altLeafMat, {
        blades: 5, width: 0.078 * S, height: (0.085 + rand() * 0.030) * S, tiltDeg: 28
      });
      tuft.position.set(px, ty + 0.055 * S, pz);
      tuft.rotation.y = rand() * Math.PI * 2;
      animGroup.add(tuft);
    }
  }
  troughGeo.dispose();
  pebbleGeo.dispose();
  cupGeo.dispose();
  ledBarGeo.dispose();
  ledHouseGeo.dispose();

  // 5. Asymmetric Left (+X) Water Circulation Manifold, Sight-Glass & Smart Telemetry Panel
  const sideX = L.frameW * 0.5 + 0.022 * S;
  const rPipe = 0.012 * S;
  const manifoldTopY = tierYs[tierYs.length - 1] + 0.04 * S;
  const pipeGeo = makeTaperedTube([
    [sideX - 0.04 * S, L.footH + L.cabH * 0.55, backZ + 0.02 * S],
    [sideX, L.footH + L.cabH * 0.55, backZ + 0.02 * S],
    [sideX, manifoldTopY, backZ + 0.02 * S],
    [L.troughW * 0.5 - 0.01 * S, manifoldTopY, troughZ]
  ], rPipe, { tubularSeg: 18, radialSeg: 8 });
  const pipeMesh = markNamedPart(makeMesh('circulation_manifold_pipe', pipeGeo, matBrass));
  animGroup.add(pipeMesh);
  pipeGeo.dispose();

  // Feed branches into lower tiers
  for (let t = 0; t < tierYs.length - 1; t++) {
    makeStrutBetween(
      `manifold_branch_${t + 1}`,
      [sideX, tierYs[t] + 0.015 * S, backZ + 0.02 * S],
      [L.troughW * 0.5 - 0.008 * S, tierYs[t] + 0.015 * S, troughZ],
      0.008 * S, matBrass, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // Clear sight-glass nutrient column on +X side
  const sightY0 = L.baseTopY + 0.06 * S;
  const sightH = 0.28 * S;
  const rSight = 0.022 * S;
  const sightGlassGeo = makeLatheProfile([
    [0, 0], [rSight, 0], [rSight, sightH], [0, sightH]
  ], 10);
  const sightGlass = markNamedPart(makeMesh('nutrient_sight_glass', sightGlassGeo, matGlass, false));
  sightGlass.position.set(sideX + 0.026 * S, sightY0, troughZ - 0.04 * S);
  animGroup.add(sightGlass);
  sightGlassGeo.dispose();

  const sightLiquidGeo = makeLatheProfile([
    [0, 0], [rSight * 0.72, 0], [rSight * 0.72, sightH * 0.74], [0, sightH * 0.74]
  ], 8);
  const sightLiquid = makeMesh('nutrient_sight_liquid', sightLiquidGeo, matWater, false);
  sightLiquid.position.set(sideX + 0.026 * S, sightY0 + 0.016 * S, troughZ - 0.04 * S);
  animGroup.add(sightLiquid);
  sightLiquidGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [rSight * 1.18, 0], [rSight * 1.18, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [ci, cy] of [[1, sightY0 - 0.006 * S], [2, sightY0 + sightH - 0.016 * S]]) {
    const cap = makeMesh(`sight_glass_cap_${ci}`, capGeo, matBrass);
    cap.position.set(sideX + 0.026 * S, cy, troughZ - 0.04 * S);
    animGroup.add(cap);
    makeStrutBetween(
      `sight_glass_brace_${ci}`,
      [L.frameW * 0.5 - L.pillarW * 0.5, cy + 0.011 * S, backZ + 0.02 * S],
      [sideX + 0.026 * S, cy + 0.011 * S, troughZ - 0.04 * S],
      0.007 * S, matFrame, { parent: animGroup, embed: 0.010 * S }
    );
  }
  capGeo.dispose();

  // Smart Hydro-OS telemetry bezel + 512px decal mounted on +X side upright
  const ctrlY = Math.min(L.totalH - 0.24 * S, L.baseTopY + 0.52 * S);
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.115 * S, 0.036 * S, 0.010 * S, 2, L.smoothVal));
  const ctrlBezel = markNamedPart(makeMesh('smart_controller_bezel', ctrlGeo, matFrame));
  ctrlBezel.position.set(L.frameW * 0.5 + 0.052 * S, ctrlY, backZ + 0.034 * S);
  animGroup.add(ctrlBezel);
  ctrlGeo.dispose();

  makeStrutBetween(
    'controller_arm',
    [L.frameW * 0.5 - L.pillarW * 0.4, ctrlY, backZ + 0.022 * S],
    [L.frameW * 0.5 + 0.018 * S, ctrlY, backZ + 0.034 * S],
    0.012 * S, matBrass, { parent: animGroup, embed: 0.014 * S }
  );

  mountSurfaceDecal('garden_telemetry_screen', ctrlBezel, matTelemetry, [0.148 * S, 0.082 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Top Hinged LED Grow-Light Canopy Hood (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.totalH - L.hoodH * 0.5, L.hoodHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 10] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.42, 0, 0] });

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodH, L.hoodD, 0.018 * S, 2, L.smoothVal));
  const hoodMesh = markNamedPart(makeMesh('grow_light_canopy', hoodGeo, matWood));
  hoodMesh.position.set(0, 0, L.hoodD * 0.5 - 0.03 * S);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW + 0.012 * S, 0.018 * S, L.hoodD + 0.012 * S, 0.006 * S, 1, 2.5));
  const hoodTrim = makeMesh('grow_canopy_trim', hoodTrimGeo, matFrame);
  hoodTrim.position.set(0, -L.hoodH * 0.36, L.hoodD * 0.5 - 0.03 * S);
  lidOffset.add(hoodTrim);
  hoodTrimGeo.dispose();

  const topLedGeo = makeRoundedBox(L.hoodW * 0.84, 0.014 * S, 0.056 * S, 0.005 * S, 1, 2.4);
  const topLed = markNamedPart(makeMesh('grow_canopy_led_panel', topLedGeo, matLed, false));
  topLed.position.set(0, -L.hoodH * 0.5 - 0.004 * S, L.hoodD * 0.58 - 0.03 * S);
  lidOffset.add(topLed);
  topLedGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.054 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const knuckle = makeMesh(`canopy_hinge_${sgn > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(sgn * (L.frameW * 0.36), -0.008 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', drawerOff, [0, 0.01 * S, -L.drawerD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, tierYs[0] + 0.06 * S, troughZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [0, tierYs[tierYs.length - 1] + 0.06 * S, troughZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH * 0.5, L.hoodD * 0.5 - 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_garden_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_garden_canopy',
    type: 'box',
    parentNode: lidOffset,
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