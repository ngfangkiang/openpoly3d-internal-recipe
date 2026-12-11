// Asset: rain_barrel_spigot | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rain_barrel_spigot',
  name: 'Rain Barrel Spigot',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_valve', 'openable_container', 'water_source', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'garden', 'rain_barrel', 'spigot', 'water', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    spigot_out: 'Brass spigot nozzle tip for water stream VFX or garden hose coupling',
    bucket_bay: 'Open floor bay directly beneath the spigot for a bucket or watering can',
    interior_socket: 'Recessed rainwater basin inside the barrel top for floating VFX or markers',
    top_stack: 'Top center of hinged barrel lid for stacking garden tools, pots, or lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cedar_brass',
      options: ['cedar_brass', 'weathered_oak', 'mossy_garden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    hasTimberStand: {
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
      label: 'Cedar & Brass Rain Barrel',
      values: { colorway: 'cedar_brass', accentColor: '', barrelHeight: 0.90, hasTimberStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ground Keg',
      values: { colorway: 'weathered_oak', accentColor: '', barrelHeight: 0.72, hasTimberStand: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Garden Cistern (Open)',
      values: { colorway: 'mossy_garden', accentColor: '', barrelHeight: 1.12, hasTimberStand: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Evening Barrel',
      values: { colorway: 'cedar_brass', accentColor: '#FF9E2C', barrelHeight: 0.95, hasTimberStand: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Plinth-Mounted Oak Barrel',
      values: { colorway: 'weathered_oak', accentColor: '#00E5FF', barrelHeight: 1.05, hasTimberStand: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'galvanized_watering_can',
    'wooden_garden_bucket',
    'coiled_garden_hose_reel',
    'outdoor_solar_path_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cedar_brass', 'weathered_oak', 'mossy_garden'], 'cedar_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.72, 1.12, 0.90);
  const hasTimberStand = options.hasTimberStand !== undefined ? Boolean(options.hasTimberStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, hasTimberStand, openAmount, nightMode, scale: scaleVal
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
    cedar_brass:   { wood: '#9C6B3F', woodDark: '#6E4726', iron: '#3A414A', brass: '#D4A24C', grip: '#C93B4B', water: '#2A7FA8', glow: '#FF9E2C' },
    weathered_oak: { wood: '#7F6852', woodDark: '#564536', iron: '#343A42', brass: '#C49A52', grip: '#2F6FD6', water: '#367D9E', glow: '#00E5FF' },
    mossy_garden:  { wood: '#7A633E', woodDark: '#4D5C38', iron: '#3B453F', brass: '#CFA44E', grip: '#3B8C5A', water: '#2B8A7E', glow: '#FFB74D' }
  };
  const pal = PALETTES[colorway] || PALETTES.cedar_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const standH = hasTimberStand ? 0.31 * S : 0.048 * S;
  const bH = barrelHeight * S;
  const rBot = 0.255 * S;
  const rBelly = 0.315 * S;
  const rTop = 0.265 * S;
  const wallThick = 0.032 * S;
  const basinDepth = 0.135 * S;
  const barrelBaseY = standH;
  const barrelTopY = standH + bH;
  const spigotU = 0.17;
  const spigotY = barrelBaseY + bH * spigotU;
  const rAtSpigot = rBot * (1 - spigotU) + rTop * spigotU + (rBelly - 0.5 * (rBot + rTop)) * Math.sin(Math.PI * spigotU);
  const lidHingeY = barrelTopY + 0.008 * S;
  const lidHingeZ = -(rTop - 0.014 * S);
  const spigotTipY = spigotY - 0.068 * S;
  const spigotTipZ = rAtSpigot + 0.192 * S;

  const L = strictLayout({
    S, standH, bH, rBot, rBelly, rTop, wallThick, basinDepth,
    barrelBaseY, barrelTopY, spigotU, spigotY, rAtSpigot,
    lidHingeY, lidHingeZ, spigotTipY, spigotTipZ, hasTimberStand
  });

  const evalBarrelR = (u) => {
    const t = Math.max(0, Math.min(1, u));
    return L.rBot * (1 - t) + L.rTop * t + (L.rBelly - 0.5 * (L.rBot + L.rTop)) * Math.sin(Math.PI * t);
  };

  const matWood = makeMat('mat_barrel_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWoodDark = makeMat('mat_barrel_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrel_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_spigot_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_valve_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.42,
    metalness: 0.06
  });
  const matScreen = makeMat('mat_debris_screen', 'metal_hardware', {
    color: '#8D98A4',
    roughness: 0.44,
    metalness: 0.50,
    hdrMetalness: 0.80
  });
  const matWater = makeMat('mat_rainwater', 'glass_clear', {
    color: pal.water,
    roughness: 0.10,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_sight_glass', 'glass_clear', {
    color: '#CFEFFF',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.34,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 4
  });
  const matGlow = makeMat('mat_barrel_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cedar_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_wood) matByName.mat_barrel_wood.color.set(p.wood);
    if (matByName.mat_barrel_wood_dark) matByName.mat_barrel_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrel_iron) matByName.mat_barrel_iron.color.set(p.iron);
    if (matByName.mat_spigot_brass) matByName.mat_spigot_brass.color.set(p.brass);
    if (matByName.mat_valve_grip) matByName.mat_valve_grip.color.set(p.grip);
    if (matByName.mat_rainwater) matByName.mat_rainwater.color.set(p.water);
    if (matByName.mat_barrel_glow) {
      matByName.mat_barrel_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_barrel_glow, gHex, 1.35);
    }
  });

  // 1. Primary Coopered Barrel Body with Recessed Top Rainwater Basin
  const barrelProfile = [[0, 0], [L.rBot * 0.94, 0]];
  const bodySteps = 12;
  for (let i = 0; i <= bodySteps; i++) {
    const u = i / bodySteps;
    barrelProfile.push([evalBarrelR(u), u * L.bH]);
  }
  barrelProfile.push(
    [L.rTop - L.wallThick * 0.35, L.bH + 0.008 * S],
    [L.rTop - L.wallThick, L.bH],
    [L.rTop - L.wallThick - 0.008 * S, L.bH - L.basinDepth],
    [0, L.bH - L.basinDepth]
  );
  const barrelGeo = makeLatheProfile(barrelProfile, 28, null, 38);
  const barrelMesh = markNamedPart(makeMesh('rain_barrel_body', barrelGeo, matWood));
  barrelMesh.position.set(0, L.barrelBaseY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  // Recessed rainwater pool & inner screen lip
  const rBasin = L.rTop - L.wallThick - 0.010 * S;
  const waterPoolGeo = new THREE.CylinderGeometry(rBasin, rBasin * 0.98, 0.018 * S, 24);
  const waterPool = markNamedPart(makeMesh('barrel_water_surface', waterPoolGeo, matWater));
  waterPool.position.set(0, L.barrelTopY - L.basinDepth + 0.052 * S, 0);
  animGroup.add(waterPool);
  waterPoolGeo.dispose();

  // 2. Forged Iron Barrel Hoops + Chunky Rivets + Lap Seams
  const hoopFracs = [0.10, 0.36, 0.66, 0.90];
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const [hIdx, hu] of hoopFracs.entries()) {
    const rHoop = evalBarrelR(hu);
    const hoopHalfH = 0.022 * S;
    const hoopProfile = [
      [rHoop - 0.006 * S, -hoopHalfH],
      [rHoop + 0.011 * S, -hoopHalfH + 0.004 * S],
      [rHoop + 0.013 * S, 0],
      [rHoop + 0.011 * S, hoopHalfH - 0.004 * S],
      [rHoop - 0.006 * S, hoopHalfH]
    ];
    const hoopGeo = makeLatheProfile(hoopProfile, 28, null, 32);
    const hoopMesh = markNamedPart(makeMesh(`barrel_hoop_${hIdx + 1}`, hoopGeo, matIron));
    hoopMesh.position.set(0, L.barrelBaseY + L.bH * hu, 0);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    // Rivets distributed around back and sides for 4-view richness
    for (const [rIdx, angDeg] of [45, 135, 215, 315].entries()) {
      const ang = (angDeg * Math.PI) / 180;
      const riv = makeMesh(`hoop_${hIdx + 1}_rivet_${rIdx + 1}`, rivetGeo, matBrass);
      riv.position.set(
        Math.sin(ang) * (rHoop + 0.014 * S),
        L.barrelBaseY + L.bH * hu,
        Math.cos(ang) * (rHoop + 0.014 * S)
      );
      animGroup.add(riv);
    }
  }
  rivetGeo.dispose();

  // 3. Elevated Timber Stand OR Low Chamfered Plinth Base
  const octPts = [];
  const rPlinth = L.rBot + 0.044 * S;
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4;
    octPts.push([Math.cos(a) * rPlinth, Math.sin(a) * rPlinth]);
  }
  if (L.hasTimberStand) {
    const deckH = 0.048 * S;
    const deckGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, deckH, 0.008 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2 }));
    const deckMesh = markNamedPart(makeMesh('timber_stand_deck', deckGeo, matWoodDark));
    deckMesh.position.set(0, L.standH - deckH * 0.5 + 0.004 * S, 0);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    const legAngles = [42, 138, 222, 318];
    const legTopR = L.rBot - 0.015 * S;
    const legBotR = L.rBot + 0.042 * S;
    const legTopY = L.standH - deckH * 0.35;
    const legMidY = L.standH * 0.36;
    const legAnchorsMid = [];
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.009 * S, 1, 2.8));

    for (const [lIdx, deg] of legAngles.entries()) {
      const a = (deg * Math.PI) / 180;
      const topPt = [Math.sin(a) * legTopR, legTopY, Math.cos(a) * legTopR];
      const botPt = [Math.sin(a) * legBotR, 0.002 * S, Math.cos(a) * legBotR];
      const leg = makeStrutBetween(`stand_leg_${lIdx + 1}`, botPt, topPt, [0.032 * S, 0.028 * S], matWoodDark, {
        embedA: 0.002 * S,
        embedB: 0.016 * S,
        radialSeg: 8,
        parent: animGroup
      });
      if (lIdx === 0) markNamedPart(leg);

      const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.072 * S, 0.008 * S, 1, 2.6));
      const footPad = makeMesh(`stand_foot_${lIdx + 1}`, footPadGeo, matIron);
      footPad.position.set(botPt[0], 0.012 * S, botPt[2]);
      footPad.rotation.y = a;
      animGroup.add(footPad);
      footPadGeo.dispose();

      const brk = makeMesh(`stand_bracket_${lIdx + 1}`, bracketGeo, matIron);
      brk.position.set(topPt[0], legTopY - 0.018 * S, topPt[2]);
      brk.rotation.y = a;
      animGroup.add(brk);

      const uMid = legMidY / Math.max(0.01, legTopY);
      legAnchorsMid.push([
        botPt[0] + (topPt[0] - botPt[0]) * uMid,
        legMidY,
        botPt[2] + (topPt[2] - botPt[2]) * uMid
      ]);
    }
    bracketGeo.dispose();

    // Side and rear cross-stretchers (leave +Z front bay open for bucket/watering can)
    for (const [sIdx, iA, iB] of [[1, 0, 1], [2, 1, 2], [3, 2, 3]]) {
      makeStrutBetween(`stand_stretcher_${sIdx}`, legAnchorsMid[iA], legAnchorsMid[iB], 0.020 * S, matWood, {
        embed: 0.014 * S,
        radialSeg: 8,
        parent: animGroup
      });
    }
  } else {
    const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.standH + 0.008 * S, 0.010 * S, { axis: 'y', cornerRadius: 0.018 * S, bevelSegments: 2 }));
    const plinthMesh = markNamedPart(makeMesh('barrel_plinth_base', plinthGeo, matWoodDark));
    plinthMesh.position.set(0, L.standH * 0.5 + 0.002 * S, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();
  }

  // 4. Hero Brass Spigot Assembly (+Z Front Face)
  const flangeProfile = [
    [0, 0],
    [0.056 * S, 0],
    [0.056 * S, 0.012 * S],
    [0.044 * S, 0.022 * S],
    [0.032 * S, 0.026 * S],
    [0, 0.026 * S]
  ];
  const gasketGeo = makeLatheProfile([[0, 0], [0.060 * S, 0], [0.060 * S, 0.012 * S], [0, 0.012 * S]], 20);
  const gasket = makeMesh('spigot_rubber_gasket', gasketGeo, matIron);
  gasket.rotation.x = Math.PI * 0.5;
  gasket.position.set(0, L.spigotY, L.rAtSpigot - 0.010 * S);
  animGroup.add(gasket);
  gasketGeo.dispose();

  const flangeGeo = makeLatheProfile(flangeProfile, 22, null, 30);
  const flange = markNamedPart(makeMesh('spigot_bulkhead_flange', flangeGeo, matBrass));
  flange.rotation.x = Math.PI * 0.5;
  flange.position.set(0, L.spigotY, L.rAtSpigot - 0.002 * S);
  animGroup.add(flange);
  flangeGeo.dispose();

  // Hex locknut + horizontal valve neck
  const hexNutGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.024 * S, 6)));
  const hexNut = makeMesh('spigot_hex_nut', hexNutGeo, matBrass);
  hexNut.rotation.x = Math.PI * 0.5;
  hexNut.position.set(0, L.spigotY, L.rAtSpigot + 0.032 * S);
  animGroup.add(hexNut);
  hexNutGeo.dispose();

  const neckProfile = [
    [0, 0],
    [0.022 * S, 0],
    [0.022 * S, 0.058 * S],
    [0.028 * S, 0.068 * S],
    [0.028 * S, 0.104 * S],
    [0.021 * S, 0.114 * S],
    [0, 0.114 * S]
  ];
  const neckGeo = makeLatheProfile(neckProfile, 20, null, 34);
  const neckMesh = markNamedPart(makeMesh('spigot_valve_body', neckGeo, matBrass));
  neckMesh.rotation.x = Math.PI * 0.5;
  neckMesh.position.set(0, L.spigotY, L.rAtSpigot + 0.022 * S);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // Vertical valve bonnet turret & packing gland
  const bonnetProfile = [
    [0, 0],
    [0.026 * S, 0],
    [0.026 * S, 0.030 * S],
    [0.020 * S, 0.038 * S],
    [0.020 * S, 0.048 * S],
    [0.012 * S, 0.052 * S],
    [0, 0.052 * S]
  ];
  const bonnetGeo = makeLatheProfile(bonnetProfile, 18, null, 30);
  const bonnetMesh = makeMesh('spigot_valve_bonnet', bonnetGeo, matBrass);
  bonnetMesh.position.set(0, L.spigotY - 0.004 * S, L.rAtSpigot + 0.105 * S);
  animGroup.add(bonnetMesh);
  bonnetGeo.dispose();

  // Curved downward spout + hose-threaded nozzle collar
  const spoutPts = [
    [0, L.spigotY, L.rAtSpigot + 0.118 * S],
    [0, L.spigotY - 0.004 * S, L.rAtSpigot + 0.162 * S],
    [0, L.spigotY - 0.024 * S, L.rAtSpigot + 0.188 * S],
    [0, L.spigotTipY + 0.010 * S, L.spigotTipZ]
  ];
  const spoutGeo = makeTaperedTube(spoutPts, [0.020 * S, 0.019 * S, 0.017 * S, 0.016 * S], 14, 14, { capEnds: true });
  const spoutMesh = markNamedPart(makeMesh('spigot_curved_spout', spoutGeo, matBrass));
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const nozzleProfile = [
    [0, 0],
    [0.020 * S, 0],
    [0.022 * S, 0.008 * S],
    [0.018 * S, 0.014 * S],
    [0.022 * S, 0.020 * S],
    [0.017 * S, 0.026 * S],
    [0, 0.026 * S]
  ];
  const nozzleGeo = makeLatheProfile(nozzleProfile, 18, null, 30);
  const nozzleMesh = makeMesh('spigot_hose_threads', nozzleGeo, matBrass);
  nozzleMesh.position.set(0, L.spigotTipY - 0.006 * S, L.spigotTipZ);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  // Articulated Quarter-Turn Spigot Lever (lever_pivot -> lever_open_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.spigotY + 0.048 * S, L.rAtSpigot + 0.105 * S], {
    role: 'valve_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, -openAmount * Math.PI * 0.5, 0] });

  const hubGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.012 * S, 0.024 * S], [0, 0.024 * S]], 16);
  const leverHub = makeMesh('spigot_lever_hub', hubGeo, matBrass);
  leverOffset.add(leverHub);
  hubGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.016 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const leverArm = markNamedPart(makeMesh('spigot_lever_arm', armGeo, matBrass));
  leverArm.position.set(0.044 * S, 0.012 * S, 0);
  leverOffset.add(leverArm);
  armGeo.dispose();

  const gripGeo = makeRoundedBox(0.082 * S, 0.024 * S, 0.030 * S, 0.010 * S, 2, 2.3);
  const leverGrip = markNamedPart(makeMesh('spigot_lever_grip', gripGeo, matGrip));
  leverGrip.position.set(0.068 * S, 0.014 * S, 0);
  leverOffset.add(leverGrip);
  gripGeo.dispose();

  // Active water droplet / stream when spigot is turned open
  if (openAmount > 0.25) {
    const streamH = L.hasTimberStand ? 0.14 * S : 0.065 * S;
    const dropProfile = [
      [0, 0],
      [0.011 * S, streamH * 0.12],
      [0.008 * S, streamH * 0.45],
      [0.009 * S, streamH * 0.88],
      [0.012 * S, streamH],
      [0, streamH]
    ];
    const dropGeo = makeLatheProfile(dropProfile, 14);
    const dropMesh = makeMesh('spigot_water_stream', dropGeo, matWater, false);
    dropMesh.position.set(0, L.spigotTipY - streamH + 0.006 * S, L.spigotTipZ);
    animGroup.add(dropMesh);
    dropGeo.dispose();
  }

  // 5. Front Brass Heritage Nameplate + Crisp Decal
  const plateU = 0.53;
  const rAtPlate = evalBarrelR(plateU);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.095 * S, 0.022 * S, 0.008 * S, 1, 2.8));
  const plateMesh = markNamedPart(makeMesh('barrel_front_plaque', plateGeo, matBrass));
  plateMesh.position.set(0, L.barrelBaseY + L.bH * plateU, rAtPlate - 0.002 * S);
  animGroup.add(plateMesh);
  plateGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_barrel_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#5CC8FF';
    ctx2d.beginPath();
    ctx2d.moveTo(46, 30);
    ctx2d.quadraticCurveTo(64, 58, 46, 78);
    ctx2d.quadraticCurveTo(28, 58, 46, 30);
    ctx2d.fill();
    ctx2d.fillStyle = '#F7E7C4';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAINWATER', 78, h * 0.38, w - 98);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('200L CISTERN', 78, h * 0.68, w - 98);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.20 });

  mountSurfaceDecal('barrel_plaque_graphic', plateMesh, matPlaqueDecal, [0.185 * S, 0.076 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Asymmetric Secondary Details: Sight-Glass Level Gauge (+X) & Overflow Elbow (-X)
  const gaugeAng = (68 * Math.PI) / 180;
  const gCos = Math.cos(gaugeAng);
  const gSin = Math.sin(gaugeAng);
  const gBotY = L.barrelBaseY + L.bH * 0.24;
  const gTopY = L.barrelBaseY + L.bH * 0.78;
  const gTubeR = L.rBelly + 0.044 * S;
  const gTubeH = gTopY - gBotY;

  for (const [gIdx, gy, gu] of [[1, gBotY, 0.24], [2, gTopY, 0.78]]) {
    const rWall = evalBarrelR(gu);
    makeStrutBetween(
      `sight_gauge_elbow_${gIdx}`,
      [gSin * (rWall - 0.015 * S), gy, gCos * (rWall - 0.015 * S)],
      [gSin * gTubeR, gy, gCos * gTubeR],
      0.013 * S,
      matBrass,
      { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const waterColH = gTubeH * 0.72;
  const waterColGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, waterColH, 12);
  const waterCol = makeMesh('sight_gauge_water', waterColGeo, matWater, false);
  waterCol.position.set(gSin * gTubeR, gBotY + waterColH * 0.5, gCos * gTubeR);
  animGroup.add(waterCol);
  waterColGeo.dispose();

  const bobberGeo = new THREE.SphereGeometry(0.011 * S, 10, 8);
  const bobber = makeMesh('sight_gauge_bobber', bobberGeo, matGlow, false);
  bobber.position.set(gSin * gTubeR, gBotY + waterColH, gCos * gTubeR);
  animGroup.add(bobber);
  bobberGeo.dispose();

  const glassTubeGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, gTubeH + 0.016 * S, 16);
  const glassTube = markNamedPart(makeMesh('sight_gauge_glass', glassTubeGeo, matGlass, false));
  glassTube.position.set(gSin * gTubeR, (gBotY + gTopY) * 0.5, gCos * gTubeR);
  animGroup.add(glassTube);
  glassTubeGeo.dispose();

  // Left-side (-X) Brass Overflow Elbow
  const ovU = 0.80;
  const ovY = L.barrelBaseY + L.bH * ovU;
  const rAtOv = evalBarrelR(ovU);
  const ovPts = [
    [-(rAtOv - 0.018 * S), ovY, -0.02 * S],
    [-(rAtOv + 0.055 * S), ovY, -0.02 * S],
    [-(rAtOv + 0.088 * S), ovY - 0.024 * S, -0.02 * S],
    [-(rAtOv + 0.095 * S), ovY - 0.072 * S, -0.02 * S]
  ];
  const ovGeo = makeTaperedTube(ovPts, [0.020 * S, 0.019 * S, 0.018 * S, 0.017 * S], 12, 12, { capEnds: true });
  const ovMesh = markNamedPart(makeMesh('barrel_overflow_elbow', ovGeo, matBrass));
  animGroup.add(ovMesh);
  ovGeo.dispose();

  // Rear-left Solar Garden Beacon (localized nightMode accent + back-3/4 silhouette)
  const bcnAng = (-138 * Math.PI) / 180;
  const rAtBcn = evalBarrelR(0.88);
  const bcnY = L.barrelBaseY + L.bH * 0.88;
  const bcnArmEnd = [Math.sin(bcnAng) * (rAtBcn + 0.078 * S), bcnY + 0.032 * S, Math.cos(bcnAng) * (rAtBcn + 0.078 * S)];
  makeStrutBetween(
    'beacon_mount_arm',
    [Math.sin(bcnAng) * (rAtBcn - 0.014 * S), bcnY, Math.cos(bcnAng) * (rAtBcn - 0.014 * S)],
    bcnArmEnd,
    0.010 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
  );
  const bcnCapGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.036 * S, 0.010 * S], [0.018 * S, 0.024 * S], [0, 0.026 * S]], 14);
  const bcnCap = makeMesh('solar_beacon_cap', bcnCapGeo, matBrass);
  bcnCap.position.set(bcnArmEnd[0], bcnArmEnd[1] + 0.018 * S, bcnArmEnd[2]);
  animGroup.add(bcnCap);
  bcnCapGeo.dispose();

  const bcnLensGeo = new THREE.CylinderGeometry(0.022 * S, 0.020 * S, 0.034 * S, 12);
  const bcnLens = markNamedPart(makeMesh('solar_beacon_lens', bcnLensGeo, matGlow, false));
  bcnLens.position.set(bcnArmEnd[0], bcnArmEnd[1], bcnArmEnd[2]);
  animGroup.add(bcnLens);
  bcnLensGeo.dispose();

  // 7. Hinged Top Inspection Lid with Debris Screen & Strap Hinges (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const rLid = L.rTop + 0.014 * S;
  const lidThick = 0.032 * S;
  const lidProfile = [
    [0, 0],
    [rLid * 0.94, 0],
    [rLid, 0.007 * S],
    [rLid, lidThick - 0.007 * S],
    [rLid * 0.94, lidThick],
    [0, lidThick]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 28, null, 34);
  const lidMesh = markNamedPart(makeMesh('barrel_top_lid', lidGeo, matWood));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin oak lid battens with subtle artisan micro-tilt
  const battenGeo = makeRoundedBox(rLid * 1.48, 0.020 * S, 0.052 * S, 0.006 * S, 1, 2.5);
  for (const [bIdx, bz] of [[1, lidCenterZ - 0.11 * S], [2, lidCenterZ + 0.11 * S]]) {
    const bat = makeMesh(`lid_batten_${bIdx}`, battenGeo, matWoodDark);
    bat.position.set(0, lidThick + 0.008 * S, bz);
    bat.rotation.y = (rand() - 0.5) * 0.025;
    lidOffset.add(bat);
  }
  battenGeo.dispose();

  // Asymmetric brass-rimmed downspout leaf-catcher screen on lid
  const screenX = -0.055 * S;
  const screenZ = lidCenterZ + 0.018 * S;
  const bezelProfile = [
    [0.068 * S, 0],
    [0.088 * S, 0],
    [0.088 * S, 0.018 * S],
    [0.068 * S, 0.018 * S]
  ];
  const bezelGeo = makeLatheProfile(bezelProfile, 20, null, 30);
  const bezel = markNamedPart(makeMesh('lid_screen_bezel', bezelGeo, matBrass));
  bezel.position.set(screenX, lidThick - 0.002 * S, screenZ);
  lidOffset.add(bezel);
  bezelGeo.dispose();

  const screenDiscGeo = new THREE.CylinderGeometry(0.070 * S, 0.070 * S, 0.010 * S, 18);
  const screenDisc = makeMesh('lid_debris_screen', screenDiscGeo, matScreen);
  screenDisc.position.set(screenX, lidThick + 0.004 * S, screenZ);
  lidOffset.add(screenDisc);
  screenDiscGeo.dispose();

  // Rear forged strap hinges + front arched brass lift handle
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, 0.115 * S, 0.004 * S, 1, 2.8));
  for (const [sIdx, sx] of [[1, -0.095 * S], [2, 0.095 * S]]) {
    const strap = makeMesh(`lid_hinge_strap_${sIdx}`, strapGeo, matIron);
    strap.position.set(sx, lidThick + 0.004 * S, 0.048 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const handlePts = [
    [-0.058 * S, lidThick - 0.004 * S, lidCenterZ + rLid * 0.72],
    [-0.042 * S, lidThick + 0.044 * S, lidCenterZ + rLid * 0.72],
    [0.042 * S, lidThick + 0.044 * S, lidCenterZ + rLid * 0.72],
    [0.058 * S, lidThick - 0.004 * S, lidCenterZ + rLid * 0.72]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.010 * S, 12, 10, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('lid_brass_handle', handleGeo, matBrass));
  lidOffset.add(lidHandle);
  handleGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('spigot_out', animGroup, [0, L.spigotTipY - 0.008 * S, L.spigotTipZ], [Math.PI * 0.5, 0, 0], {
    accepts: ['vfx_trail', 'pipe_port']
  });
  addSocket('bucket_bay', animGroup, [0, 0, L.spigotTipZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.barrelTopY - L.basinDepth + 0.065 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0.04 * S, lidThick + 0.018 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rain_barrel_body',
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