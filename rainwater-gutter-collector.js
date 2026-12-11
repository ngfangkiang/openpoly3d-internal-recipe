// Asset: rainwater_gutter_collector | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (#11) | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Blueprint: Elevated timber stand + hollow ribbed cistern + hinged lid + brass spigot + sight gauge + roof gutter diverter

export const meta = {
  id: 'rainwater_gutter_collector',
  name: 'Rainwater Gutter Collector',
  pack: 'camping_outdoor',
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
  affordances: ['placeable_floor', 'openable_container', 'water_source', 'customizable_colorway'],
  sceneTags: ['rainwater', 'gutter', 'collector', 'barrel', 'outdoor', 'eco', 'camp', 'utility', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top cistern basin for water-level pickups or purification tablets',
    top_stack: 'Top center of hinged inspection lid for small camp props or planters',
    slot_1: 'Floor pad directly beneath front brass spigot for placing a watering can or bucket'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_copper',
      options: ['cedar_copper', 'galvanized_slate', 'forest_poly']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasGutterDownspout: {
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
      label: 'Cedar & Copper Collector',
      values: {
        colorway: 'cedar_copper',
        accentColor: '',
        tankHeight: 0.88,
        hasGutterDownspout: true,
        openAmount: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Garden Barrel',
      values: {
        colorway: 'forest_poly',
        accentColor: '',
        tankHeight: 0.68,
        hasGutterDownspout: false,
        openAmount: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Tall Galvanized Cistern',
      values: {
        colorway: 'galvanized_slate',
        accentColor: '',
        tankHeight: 1.12,
        hasGutterDownspout: true,
        openAmount: 0.5,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Eco-Sensor Station',
      values: {
        colorway: 'galvanized_slate',
        accentColor: '#00E5FF',
        tankHeight: 0.92,
        hasGutterDownspout: true,
        openAmount: 0.6,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Open Cedar Rain Tub',
      values: {
        colorway: 'cedar_copper',
        accentColor: '#FF9E2C',
        tankHeight: 0.80,
        hasGutterDownspout: false,
        openAmount: 0.4,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'galvanized_watering_can',
    'wooden_garden_compost_bin',
    'solar_camp_lantern_post',
    'cedar_raised_planter_bed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_copper', 'galvanized_slate', 'forest_poly'], 'cedar_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 0.68, 1.12, 0.88);
  const hasGutterDownspout = options.hasGutterDownspout !== undefined ? Boolean(options.hasGutterDownspout) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasGutterDownspout, openAmount, nightMode, scale: scaleVal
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
    cedar_copper: {
      tank: '#9C6B3F',
      wood: '#6E4726',
      hardware: '#C87D4B',
      iron: '#3A414A',
      gutter: '#7A828E',
      water: '#36A8D8',
      accent: '#FF9E2C'
    },
    galvanized_slate: {
      tank: '#8C97A4',
      wood: '#5E4B3C',
      hardware: '#D4A24C',
      iron: '#363C45',
      gutter: '#646E7A',
      water: '#2D9FD4',
      accent: '#00E5FF'
    },
    forest_poly: {
      tank: '#3B7A57',
      wood: '#7A5434',
      hardware: '#D4A24C',
      iron: '#343B42',
      gutter: '#525964',
      water: '#38B6DB',
      accent: '#56E39F'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_copper;
  const glowHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const standH = 0.34 * S;
  const footH = 0.032 * S;
  const deckH = 0.048 * S;
  const tankH = tankHeight * S;
  const rBot = 0.275 * S;
  const rBelly = 0.33 * S;
  const rTop = 0.295 * S;
  const wallT = 0.026 * S;
  const cavityDepth = 0.16 * S;
  const standHalfW = rBot * 0.88;
  const legW = 0.068 * S;
  const lidH = 0.065 * S;
  const lidHingeY = standH + tankH;
  const lidHingeZ = -rTop * 0.92;
  const stanchionZ = -(rTop + 0.155 * S);
  const stanchionTopY = standH + tankH + 0.56 * S;
  const rPipe = 0.036 * S;
  const rSpout = 0.018 * S;
  const rGauge = 0.015 * S;
  const spigotY = standH + 0.145 * S;

  const L = strictLayout({
    S,
    standH,
    footH,
    deckH,
    tankH,
    rBot,
    rBelly,
    rTop,
    wallT,
    cavityDepth,
    standHalfW,
    legW,
    lidH,
    lidHingeY,
    lidHingeZ,
    stanchionZ,
    stanchionTopY,
    rPipe,
    rSpout,
    rGauge,
    spigotY,
    hasGutterDownspout
  });

  const smoothN = roleProfile.smoothness || 2.4;
  const tankIsWood = colorway === 'cedar_copper';
  const matTank = makeMat('mat_collector_tank', tankIsWood ? 'wood_natural' : 'primary_surface', {
    color: pal.tank,
    roughness: tankIsWood ? 0.72 : (colorway === 'galvanized_slate' ? 0.44 : 0.56),
    metalness: colorway === 'galvanized_slate' ? 0.36 : 0.04,
    hdrMetalness: colorway === 'galvanized_slate' ? 0.68 : 0.06,
    weathering: 'subtle',
    microTexture: true,
    microKind: tankIsWood ? 'wood' : 'panel_lines'
  });
  const matStandWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle',
    microTexture: true,
    microKind: 'wood'
  });
  const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dark_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matGutter = makeMat('mat_gutter_metal', 'secondary_trim', {
    color: pal.gutter,
    roughness: 0.38,
    metalness: 0.44,
    hdrMetalness: 0.78
  });
  const matRubber = makeMat('mat_rubber_pad', 'stone_mineral', {
    color: '#2E333B',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.FrontSide,
    transparentLayer: 'outer',
    renderOrder: 6
  });
  const matWater = makeMat('mat_rain_water', 'primary_surface', {
    color: pal.water,
    roughness: 0.12,
    metalness: 0.14,
    emissive: pal.water,
    emissiveIntensity: nightMode ? 0.35 : 0.04,
    dayEmissive: pal.water,
    dayEmissiveIntensity: 0.04,
    nightEmissive: pal.water,
    nightEmissiveIntensity: 0.35
  });
  const matLamp = makeMat('mat_eco_lamp', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_copper;
    const gHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_collector_tank) matByName.mat_collector_tank.color.set(p.tank);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
    if (matByName.mat_dark_iron) matByName.mat_dark_iron.color.set(p.iron);
    if (matByName.mat_gutter_metal) matByName.mat_gutter_metal.color.set(p.gutter);
    if (matByName.mat_rain_water) {
      matByName.mat_rain_water.color.set(p.water);
      setDayEmissive(matByName.mat_rain_water, p.water, 0.04);
      setNightEmissive(matByName.mat_rain_water, p.water, 0.35);
    }
    if (matByName.mat_eco_lamp) {
      matByName.mat_eco_lamp.color.set(gHex);
      setDayEmissive(matByName.mat_eco_lamp, gHex, 0.20);
      setNightEmissive(matByName.mat_eco_lamp, gHex, 1.45);
    }
  });

  // 1. Elevated 4-Leg Timber Plinth Stand
  const legH = L.standH - L.footH - L.deckH * 0.45;
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW * 1.24, L.footH, L.legW * 1.24, 0.008 * S, 1, smoothN));
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legW, legH, L.legW, 0.011 * S, 1, smoothN));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`stand_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * L.standHalfW, L.footH * 0.5, sz * L.standHalfW);
      animGroup.add(foot);

      const leg = makeMesh(`stand_leg_${tag}`, legGeo, matStandWood);
      leg.position.set(sx * L.standHalfW, L.footH + legH * 0.5 - 0.004 * S, sz * L.standHalfW);
      animGroup.add(leg);
    }
  }
  footGeo.dispose();
  legGeo.dispose();

  const railSpan = L.standHalfW * 2 - L.legW * 0.5;
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(railSpan, 0.044 * S, 0.038 * S, 0.008 * S, 1, smoothN));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, railSpan, 0.008 * S, 1, smoothN));
  for (const sz of [-1, 1]) {
    const railX = makeMesh(`stand_rail_${sz > 0 ? 'f' : 'b'}`, railXGeo, matStandWood);
    railX.position.set(0, L.footH + legH * 0.46, sz * L.standHalfW);
    animGroup.add(railX);
  }
  for (const sx of [-1, 1]) {
    const railZ = makeMesh(`stand_rail_${sx > 0 ? 'l' : 'r'}`, railZGeo, matStandWood);
    railZ.position.set(sx * L.standHalfW, L.footH + legH * 0.62, 0);
    animGroup.add(railZ);
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBot * 2.12, L.deckH, L.rBot * 2.12, 0.016 * S, 2, smoothN, 0.96));
  const deckMesh = markNamedPart(makeMesh('stand_cradle_deck', deckGeo, matStandWood));
  deckMesh.position.set(0, L.standH - L.deckH * 0.5 + 0.008 * S, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Watertight Hollow-Top Collector Barrel / Cistern
  const barrelSegs = lodSeg(26, 16);
  const barrelPts = [
    [0, 0],
    [L.rBot, 0],
    [L.rBot * 1.04, L.tankH * 0.10],
    [L.rBelly * 0.98, L.tankH * 0.30],
    [L.rBelly, L.tankH * 0.50],
    [L.rBelly * 0.97, L.tankH * 0.72],
    [L.rTop * 1.03, L.tankH * 0.91],
    [L.rTop + 0.014 * S, L.tankH * 0.96],
    [L.rTop + 0.014 * S, L.tankH],
    [L.rTop - L.wallT, L.tankH],
    [L.rTop - L.wallT - 0.008 * S, L.tankH - L.cavityDepth],
    [0, L.tankH - L.cavityDepth]
  ];
  const barrelGeo = makeLatheProfile(barrelPts, barrelSegs, null, 38);
  const barrelMesh = markNamedPart(makeMesh('collector_barrel', barrelGeo, matTank));
  barrelMesh.position.set(0, L.standH - 0.008 * S, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Structural Compression Hoops + Rear Tension Clasps
  const hoopFracs = [0.22, 0.52, 0.82];
  const hoopRadii = [L.rBelly * 0.975, L.rBelly + 0.008 * S, L.rBelly * 0.955];
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.007 * S, 1, smoothN));
  for (let i = 0; i < hoopFracs.length; i++) {
    const rHoop = hoopRadii[i];
    const hoopY = L.standH - 0.008 * S + L.tankH * hoopFracs[i];
    const hoopGeo = new THREE.TorusGeometry(rHoop, 0.012 * S, 8, barrelSegs);
    const hoop = makeMesh(`barrel_hoop_${i + 1}`, hoopGeo, matIron);
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, hoopY, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const clasp = makeMesh(`barrel_hoop_clasp_${i + 1}`, claspGeo, matHardware);
    clasp.position.set(0, hoopY, -(rHoop + 0.006 * S));
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  // Interior Water Surface & Leaf-Strainer Mesh Ring
  const waterY = L.standH - 0.008 * S + L.tankH - L.cavityDepth + 0.052 * S;
  const rWater = L.rTop - L.wallT - 0.012 * S;
  const waterGeo = makeLatheProfile([
    [0, 0],
    [rWater, 0],
    [rWater, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(20, 14), null, 45);
  const waterMesh = markNamedPart(makeMesh('interior_water_surface', waterGeo, matWater, false));
  waterMesh.position.set(0, waterY, 0);
  animGroup.add(waterMesh);
  waterGeo.dispose();

  const strainerY = L.standH - 0.008 * S + L.tankH - 0.048 * S;
  const rStrainer = L.rTop - L.wallT - 0.006 * S;
  const strainerRimGeo = new THREE.TorusGeometry(rStrainer, 0.010 * S, 8, lodSeg(20, 14));
  const strainerRim = markNamedPart(makeMesh('leaf_strainer_ring', strainerRimGeo, matGutter));
  strainerRim.rotation.x = Math.PI * 0.5;
  strainerRim.position.set(0, strainerY, 0);
  animGroup.add(strainerRim);
  strainerRimGeo.dispose();

  const barGeo = makeRoundedBox(rStrainer * 1.92, 0.008 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const [idx, ang] of [0, Math.PI * 0.33, Math.PI * 0.66].entries()) {
    const bar = makeMesh(`strainer_bar_${idx + 1}`, barGeo, matIron, false);
    bar.position.set(0, strainerY + (idx - 1) * 0.004 * S, 0);
    bar.rotation.y = ang;
    animGroup.add(bar);
  }
  barGeo.dispose();

  // 3. Front Brass Spigot Assembly + Articulated Valve Handle
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.044 * S, 0.018 * S],
    [0.028 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 14, null, 35);
  const spigotFlange = markNamedPart(makeMesh('spigot_flange', flangeGeo, matHardware));
  spigotFlange.rotation.x = Math.PI * 0.5;
  spigotFlange.position.set(0, L.spigotY, L.rBelly * 0.90);
  animGroup.add(spigotFlange);
  flangeGeo.dispose();

  const spoutGeo = makeTaperedTube(
    [
      [0, L.spigotY, L.rBelly * 0.90],
      [0, L.spigotY, L.rBelly + 0.085 * S],
      [0, L.spigotY - 0.018 * S, L.rBelly + 0.135 * S],
      [0, L.spigotY - 0.072 * S, L.rBelly + 0.148 * S]
    ],
    [L.rSpout * 1.15, L.rSpout, L.rSpout * 0.92, L.rSpout * 0.85],
    14, 10
  );
  const spoutMesh = markNamedPart(makeMesh('brass_spigot_spout', spoutGeo, matHardware));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.spigotY + 0.034 * S, L.rBelly + 0.076 * S], {
    role: 'valve_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 90] },
    defaultOpenRatio: 0
  }));
  const valveStemGeo = makeLatheProfile([[0, -0.024 * S], [0.011 * S, -0.024 * S], [0.011 * S, 0.018 * S], [0, 0.018 * S]], 10, null, 35);
  const valveStem = makeMesh('valve_stem', valveStemGeo, matHardware);
  valvePivot.add(valveStem);
  valveStemGeo.dispose();

  const valveCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.018 * S, 0.020 * S, 0.006 * S, 1, smoothN));
  const valveHandle = makeMesh('valve_t_handle', valveCrossGeo, matIron);
  valveHandle.position.set(0, 0.016 * S, 0);
  valvePivot.add(valveHandle);
  valveCrossGeo.dispose();

  // 4. Front Eco Capacity Plate + Surface Decal
  const badgePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.022 * S, 0.008 * S, 1, smoothN));
  const badgePlate = markNamedPart(makeMesh('collector_nameplate', badgePlateGeo, matIron));
  badgePlate.position.set(0, L.standH + L.tankH * 0.52, L.rBelly + 0.010 * S);
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  const matPlateDecal = makeCanvasDecal('mat_collector_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24303C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#56D4FF';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 26);
    ctx2d.bezierCurveTo(64, 58, 66, 86, 46, 94);
    ctx2d.bezierCurveTo(26, 86, 28, 58, 46, 26);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('H2O HARVEST', 78, 56, w - 94);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('250L · FILTERED', 78, 92, w - 94);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('collector_front_decal', badgePlate, matPlateDecal, [0.21 * S, 0.098 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. External Sight-Glass Water Level Gauge + Eco Status Lamp (Front-Right -X/+Z)
  const gaugeAng = -0.62;
  const gaugeSin = Math.sin(gaugeAng);
  const gaugeCos = Math.cos(gaugeAng);
  const gaugeDist = L.rBelly + 0.048 * S;
  const gaugeX = gaugeSin * gaugeDist;
  const gaugeZ = gaugeCos * gaugeDist;
  const gaugeBotY = L.standH + L.tankH * 0.16;
  const gaugeTopY = L.standH + L.tankH * 0.80;
  const gaugeH = gaugeTopY - gaugeBotY;

  for (const [idx, gy] of [gaugeBotY, gaugeTopY].entries()) {
    makeStrutBetween(
      `sight_gauge_fitting_${idx + 1}`,
      [gaugeSin * (L.rBelly * 0.86), gy, gaugeCos * (L.rBelly * 0.86)],
      [gaugeX, gy, gaugeZ],
      [0.018 * S, 0.016 * S],
      matHardware,
      { embed: 0.012 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const glassTubeGeo = makeLatheProfile([
    [L.rGauge * 0.82, 0],
    [L.rGauge, 0],
    [L.rGauge, gaugeH],
    [L.rGauge * 0.82, gaugeH]
  ], 14, null, 35);
  const glassTube = markNamedPart(makeMesh('sight_glass_tube', glassTubeGeo, matGlass, false));
  glassTube.position.set(gaugeX, gaugeBotY, gaugeZ);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  const innerColH = gaugeH * 0.72;
  const waterColGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge * 0.64, 0],
    [L.rGauge * 0.64, innerColH],
    [0, innerColH]
  ], 12, null, 35);
  const waterCol = makeMesh('sight_water_column', waterColGeo, matWater, false);
  waterCol.position.set(gaugeX, gaugeBotY + 0.012 * S, gaugeZ);
  animGroup.add(waterCol);
  waterColGeo.dispose();

  const lampBezelGeo = makeLatheProfile([
    [0, 0],
    [0.028 * S, 0],
    [0.032 * S, 0.022 * S],
    [0.024 * S, 0.038 * S],
    [0, 0.038 * S]
  ], 14, null, 35);
  const lampBezel = makeMesh('eco_lamp_bezel', lampBezelGeo, matHardware);
  lampBezel.position.set(gaugeX, gaugeTopY + 0.010 * S, gaugeZ);
  animGroup.add(lampBezel);
  lampBezelGeo.dispose();

  const lampLensGeo = new THREE.SphereGeometry(0.021 * S, 12, 10);
  const lampLens = markNamedPart(makeMesh('eco_status_lamp', lampLensGeo, matLamp, false));
  lampLens.position.set(gaugeX, gaugeTopY + 0.048 * S, gaugeZ);
  animGroup.add(lampLens);
  lampLensGeo.dispose();

  // 6. Side Overflow Bypass Outlet (+X Side)
  const overY = L.standH + L.tankH * 0.80;
  const overflowGeo = makeTaperedTube(
    [
      [L.rBelly * 0.88, overY, 0.06 * S],
      [L.rBelly + 0.065 * S, overY, 0.06 * S],
      [L.rBelly + 0.095 * S, overY - 0.045 * S, 0.06 * S],
      [L.rBelly + 0.095 * S, L.standH + 0.08 * S, 0.06 * S]
    ],
    [0.024 * S, 0.022 * S, 0.021 * S, 0.021 * S],
    14, 10
  );
  const overflowMesh = markNamedPart(makeMesh('overflow_bypass_pipe', overflowGeo, matGutter));
  animGroup.add(overflowMesh);
  overflowGeo.dispose();

  makeStrutBetween(
    'overflow_clamp',
    [L.rBelly * 0.90, L.standH + L.tankH * 0.36, 0.06 * S],
    [L.rBelly + 0.095 * S, L.standH + L.tankH * 0.36, 0.06 * S],
    0.014 * S,
    matIron,
    { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
  );

  // 7. Articulated Hinged Inspection Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-72, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, 0],
    [L.rTop + 0.022 * S, 0],
    [L.rTop + 0.026 * S, 0.024 * S],
    [L.rTop * 0.96, 0.042 * S],
    [L.rTop * 0.52, L.lidH],
    [0, L.lidH + 0.012 * S]
  ], barrelSegs, null, 38);
  const lidMesh = markNamedPart(makeMesh('collector_lid', lidGeo, matGutter));
  lidMesh.position.set(0, 0, -L.lidHingeZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, smoothN));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matHardware);
    knuckle.position.set(sx * 0.095 * S, 0.006 * S, 0.012 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidHandleGeo = new THREE.TorusGeometry(0.048 * S, 0.011 * S, 8, 14, Math.PI);
  const lidHandle = makeMesh('lid_pull_handle', lidHandleGeo, matHardware);
  lidHandle.position.set(0, L.lidH + 0.004 * S, -L.lidHingeZ + L.rTop * 0.42);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 8. Optional Rear Roof-Eaves Gutter & Side-Entry Leaf Diverter Downspout
  if (L.hasGutterDownspout) {
    const postH = L.stanchionTopY;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, postH, 0.072 * S, 0.012 * S, 1, smoothN));
    const postMesh = markNamedPart(makeMesh('gutter_stanchion_post', postGeo, matStandWood));
    postMesh.position.set(0, postH * 0.5, L.stanchionZ);
    animGroup.add(postMesh);
    postGeo.dispose();

    const postFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.11 * S, 0.008 * S, 1, smoothN));
    const postFoot = makeMesh('gutter_stanchion_foot', postFootGeo, matRubber);
    postFoot.position.set(0, L.footH * 0.5, L.stanchionZ);
    animGroup.add(postFoot);
    postFootGeo.dispose();

    // Twin horizontal braces anchoring stanchion to stand deck & upper barrel shoulder
    for (const [idx, by] of [L.standH - 0.02 * S, L.standH + L.tankH * 0.52].entries()) {
      makeStrutBetween(
        `stanchion_brace_${idx + 1}`,
        [0, by, L.stanchionZ + 0.02 * S],
        [0, by, -(L.rBelly * 0.90)],
        0.018 * S,
        matIron,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Half-round roof gutter eaves trough along X
    const gutterLen = 0.88 * S;
    const gutterY = L.stanchionTopY - 0.02 * S;
    const gutterZ = L.stanchionZ + 0.078 * S;
    const gutterU = [
      [-0.068 * S, 0.056 * S],
      [-0.054 * S, 0.056 * S],
      [-0.046 * S, -0.028 * S],
      [0, -0.044 * S],
      [0.046 * S, -0.028 * S],
      [0.054 * S, 0.056 * S],
      [0.068 * S, 0.056 * S],
      [0.058 * S, -0.042 * S],
      [0, -0.060 * S],
      [-0.058 * S, -0.042 * S]
    ];
    const gutterGeo = makeBeveledExtrude(gutterU, gutterLen, 0.005 * S, {
      axis: 'x',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    });
    const gutterMesh = markNamedPart(makeMesh('roof_gutter_trough', gutterGeo, matGutter));
    gutterMesh.position.set(0, gutterY, gutterZ);
    gutterMesh.rotation.z = -0.045;
    animGroup.add(gutterMesh);
    gutterGeo.dispose();

    const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.115 * S, 0.132 * S, 0.005 * S, 1, smoothN));
    for (const sx of [-1, 1]) {
      const cap = makeMesh(`gutter_endcap_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHardware);
      cap.position.set(sx * (gutterLen * 0.5 + 0.004 * S), gutterY - sx * gutterLen * 0.022, gutterZ);
      animGroup.add(cap);
    }
    endCapGeo.dispose();

    // Fascia hanger straps from stanchion crossbar to gutter
    const crossBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(gutterLen * 0.72, 0.048 * S, 0.044 * S, 0.008 * S, 1, smoothN));
    const crossBar = makeMesh('gutter_fascia_bar', crossBarGeo, matStandWood);
    crossBar.position.set(0, gutterY + 0.018 * S, L.stanchionZ + 0.010 * S);
    animGroup.add(crossBar);
    crossBarGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `gutter_hanger_${sx > 0 ? 'l' : 'r'}`,
        [sx * gutterLen * 0.28, gutterY + 0.018 * S, L.stanchionZ + 0.025 * S],
        [sx * gutterLen * 0.28, gutterY - 0.018 * S, gutterZ],
        0.012 * S,
        matHardware,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // Leaf-Filter Diverter Box & Side-Entry Downspout Pipe (+X Rear Shoulder, clear of lid hinge)
    const dropX = L.rTop * 0.86;
    const diverterY = L.standH + L.tankH + 0.16 * S;
    const diverterGeo = makeRecessedPanel(0.145 * S, 0.19 * S, 0.135 * S, 0.020 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' });
    const diverterBox = markNamedPart(makeMesh('leaf_diverter_box', diverterGeo, matIron));
    diverterBox.position.set(dropX, diverterY, gutterZ);
    animGroup.add(diverterBox);
    diverterGeo.dispose();

    const screenGeo = makeRoundedBox(0.095 * S, 0.135 * S, 0.010 * S, 0.003 * S, 1, 2.4);
    const screenMesh = makeMesh('diverter_filter_screen', screenGeo, matHardware);
    screenMesh.position.set(dropX, diverterY, gutterZ + 0.046 * S);
    animGroup.add(screenMesh);
    screenGeo.dispose();

    const upperDownspoutGeo = makeTaperedTube(
      [
        [dropX, gutterY - 0.036 * S, gutterZ],
        [dropX, diverterY + 0.08 * S, gutterZ]
      ],
      [L.rPipe, L.rPipe],
      8, 12
    );
    const upperDownspout = makeMesh('downspout_upper_drop', upperDownspoutGeo, matGutter);
    animGroup.add(upperDownspout);
    upperDownspoutGeo.dispose();

    const entryY = L.standH + L.tankH - 0.14 * S;
    const lowerDownspoutGeo = makeTaperedTube(
      [
        [dropX, diverterY - 0.08 * S, gutterZ],
        [dropX + 0.055 * S, entryY + 0.10 * S, gutterZ * 0.65],
        [L.rBelly + 0.05 * S, entryY + 0.02 * S, -0.14 * S],
        [L.rBelly * 0.84, entryY, -0.10 * S]
      ],
      [L.rPipe, L.rPipe * 0.96, L.rPipe * 0.94, L.rPipe * 0.92],
      16, 12
    );
    const lowerDownspout = markNamedPart(makeMesh('downspout_inlet_elbow', lowerDownspoutGeo, matGutter));
    animGroup.add(lowerDownspout);
    lowerDownspoutGeo.dispose();

    const inletCollarGeo = makeLatheProfile([
      [0, 0],
      [L.rPipe * 1.45, 0],
      [L.rPipe * 1.45, 0.022 * S],
      [L.rPipe * 1.15, 0.036 * S],
      [0, 0.036 * S]
    ], 14, null, 35);
    const inletCollar = makeMesh('tank_inlet_collar', inletCollarGeo, matHardware);
    inletCollar.rotation.z = -Math.PI * 0.5;
    inletCollar.position.set(L.rBelly * 0.88, entryY, -0.10 * S);
    animGroup.add(inletCollar);
    inletCollarGeo.dispose();
  }

  // 9. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, waterY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, -L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, 0.01 * S, L.rBelly + 0.15 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rainwater_collector',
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