// Asset: siege_mantlet_shield | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Deployable medieval siege mantlet with twin hinged embrasure shutters, rear A-frame bracing, heraldry decal, and night lantern.

export const meta = {
  id: 'siege_mantlet_shield',
  name: 'Siege Mantlet Shield',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_cover', 'openable_shutter', 'customizable_colorway'],
  sceneTags: ['siege', 'mantlet', 'shield', 'barricade', 'medieval', 'dungeon', 'prop', 'fortification'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Rear archer bolt-rack shelf behind the shield wall for quivers, potions, or small supplies',
    top_stack: 'Top storm-hood eave deck for mounting banners, torches, or warning beacons',
    slot_1: 'Rear timber push-bar utility hook for hanging lanterns or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_oak',
      options: ['royal_oak', 'ironclad_siege', 'ranger_bastion']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.92,
      max: 1.48,
      step: 0.04
    },
    hasSiegeWheels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Royal Oak Wheeled Mantlet',
      values: { colorway: 'royal_oak', accentColor: '', shieldWidth: 1.18, hasSiegeWheels: true, openAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Anchored Pavise',
      values: { colorway: 'ranger_bastion', accentColor: '', shieldWidth: 0.92, hasSiegeWheels: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Ironclad Siege Wall',
      values: { colorway: 'ironclad_siege', accentColor: '', shieldWidth: 1.48, hasSiegeWheels: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Lantern Mantlet',
      values: { colorway: 'ironclad_siege', accentColor: '#00E5FF', shieldWidth: 1.22, hasSiegeWheels: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Fortified Skids',
      values: { colorway: 'ranger_bastion', accentColor: '#FF9E2C', shieldWidth: 1.36, hasSiegeWheels: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'medieval_battering_ram',
    'wooden_spiked_barricade',
    'siege_arrow_quiver_rack',
    'iron_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_oak', 'ironclad_siege', 'ranger_bastion'], 'royal_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.92, 1.48, 1.18);
  const hasSiegeWheels = options.hasSiegeWheels !== undefined ? Boolean(options.hasSiegeWheels) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasSiegeWheels, openAmount, nightMode, scale: scaleVal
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
    royal_oak: {
      wood: '#946238',
      timber: '#653F21',
      iron: '#3B424D',
      brass: '#D4A24C',
      leather: '#5B3922',
      heraldBg: '#8F2936',
      heraldPrimary: '#E8BC54',
      flame: '#FF9E2C'
    },
    ironclad_siege: {
      wood: '#6B5D52',
      timber: '#433A33',
      iron: '#303640',
      brass: '#AEB9C6',
      leather: '#483529',
      heraldBg: '#264E8E',
      heraldPrimary: '#DCE5F0',
      flame: '#00E5FF'
    },
    ranger_bastion: {
      wood: '#9E6D3E',
      timber: '#4E5A3E',
      iron: '#3E434B',
      brass: '#C99646',
      leather: '#613E24',
      heraldBg: '#2F6E47',
      heraldPrimary: '#F0D078',
      flame: '#FFB732'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_oak;
  const glowHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = 1.66 * S;
  const wallD = 0.095 * S;
  const rakeRad = 0.165;
  const skidH = 0.115 * S;
  const skidW = 0.105 * S;
  const skidFrontZ = 0.44 * S;
  const skidRearZ = -0.60 * S;
  const skidX = shieldW * 0.36;
  const wallOriginY = skidH * 0.56;
  const wallBaseZ = 0.24 * S;
  const portW = Math.min(0.46 * S, shieldW * 0.38);
  const portH = 0.34 * S;
  const portBotY = 0.96 * S;
  const portTopY = portBotY + portH;
  const rWheel = 0.23 * S;
  const tireW = 0.075 * S;
  const wheelZ = -0.16 * S;
  const wheelX = skidX + skidW * 0.5 + tireW * 0.5 + 0.032 * S;
  const rAxle = 0.026 * S;
  const rRivet = 0.013 * S;
  const rLantern = 0.068 * S;
  const rBolt = 0.009 * S;

  const L = strictLayout({
    S, shieldW, shieldH, wallD, rakeRad,
    skidH, skidW, skidFrontZ, skidRearZ, skidX,
    wallOriginY, wallBaseZ, portW, portH, portBotY, portTopY,
    rWheel, tireW, wheelZ, wheelX, rAxle, rRivet, rLantern, rBolt,
    hasSiegeWheels
  });

  const smoothVal = roleProfile.smoothness || 2.35;

  const matWood = makeMat('mat_mantlet_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matTimber = makeMat('mat_mantlet_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.80, metalness: 0.02, weathering: 'subtle'
  });
  const matIron = makeMat('mat_mantlet_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_mantlet_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_mantlet_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.04, microKind: 'leather'
  });
  const matFletch = makeMat('mat_arrow_fletch', 'cloth_accent', {
    color: pal.heraldBg, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matLanternCore = makeMat('mat_lantern_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_oak;
    const gHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_mantlet_wood) matByName.mat_mantlet_wood.color.set(p.wood);
    if (matByName.mat_mantlet_timber) matByName.mat_mantlet_timber.color.set(p.timber);
    if (matByName.mat_mantlet_iron) matByName.mat_mantlet_iron.color.set(p.iron);
    if (matByName.mat_mantlet_brass) matByName.mat_mantlet_brass.color.set(p.brass);
    if (matByName.mat_mantlet_leather) matByName.mat_mantlet_leather.color.set(p.leather);
    if (matByName.mat_arrow_fletch) matByName.mat_arrow_fletch.color.set(p.heraldBg);
    if (matByName.mat_lantern_core) {
      matByName.mat_lantern_core.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_core, gHex, 0.24);
      setNightEmissive(matByName.mat_lantern_core, gHex, 1.55);
    }
  });

  // ---- 1. Base Timber Skids, Cross-Beams & Wheels / Ground Cleats ----
  const skidPts = [
    [L.skidRearZ, 0],
    [L.skidFrontZ - 0.08 * S, 0],
    [L.skidFrontZ, 0.055 * S],
    [L.skidFrontZ - 0.04 * S, L.skidH + 0.025 * S],
    [L.skidFrontZ - 0.14 * S, L.skidH],
    [L.skidRearZ + 0.06 * S, L.skidH],
    [L.skidRearZ, L.skidH * 0.65]
  ];
  const skidGeo = makeBeveledExtrude(skidPts, L.skidW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const skid = markNamedPart(makeMesh(`mantlet_skid_${sideTag}`, skidGeo, matTimber));
    skid.position.set(sx * L.skidX, 0, 0);
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossBeamGeo = makeRoundedBox(L.skidX * 2 + L.skidW * 0.6, L.skidH * 0.72, 0.10 * S, 0.014 * S, 2, smoothVal);
  for (const [bTag, bz] of [['front', L.wallBaseZ - 0.02 * S], ['rear', L.skidRearZ + 0.14 * S]]) {
    const beam = makeMesh(`mantlet_cross_beam_${bTag}`, crossBeamGeo, matTimber);
    beam.position.set(0, L.skidH * 0.44, bz);
    animGroup.add(beam);
  }
  crossBeamGeo.dispose();

  if (L.hasSiegeWheels) {
    const stanchionH = L.rWheel + 0.045 * S - L.skidH * 0.75;
    const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW * 0.92, stanchionH, 0.13 * S, 0.012 * S, 2, smoothVal));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const stanchion = makeMesh(`wheel_stanchion_${sideTag}`, stanchionGeo, matIron);
      stanchion.position.set(sx * L.skidX, L.skidH * 0.75 + stanchionH * 0.5, L.wheelZ);
      animGroup.add(stanchion);
    }
    stanchionGeo.dispose();

    const axleBeam = makeStrutBetween(
      'siege_wheel_axle',
      [-L.wheelX - 0.02 * S, L.rWheel, L.wheelZ],
      [L.wheelX + 0.02 * S, L.rWheel, L.wheelZ],
      L.rAxle,
      matIron,
      { embed: 0.01 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(axleBeam);

    const rimOuterGeo = new THREE.TorusGeometry(L.rWheel - 0.022 * S, 0.024 * S, 10, 20);
    const rimWoodGeo = new THREE.TorusGeometry(L.rWheel - 0.050 * S, 0.024 * S, 10, 18);
    const hubGeo = makeLatheProfile([
      [0, -L.tireW * 0.65],
      [0.056 * S, -L.tireW * 0.65],
      [0.064 * S, -L.tireW * 0.35],
      [0.064 * S, L.tireW * 0.35],
      [0.052 * S, L.tireW * 0.68],
      [0, L.tireW * 0.74]
    ], 12);
    const spokeGeo = makeRoundedBox(0.032 * S, (L.rWheel - 0.05 * S) * 1.9, 0.030 * S, 0.006 * S, 1, 2.4);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelX, L.rWheel, L.wheelZ], {
        role: 'wheel_roll',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-360, 360] }
      }));

      const tire = makeMesh(`wheel_tire_${sideTag}`, rimOuterGeo, matIron);
      tire.rotation.y = Math.PI * 0.5;
      wheelPivot.add(tire);

      const felloe = makeMesh(`wheel_felloe_${sideTag}`, rimWoodGeo, matTimber);
      felloe.rotation.y = Math.PI * 0.5;
      wheelPivot.add(felloe);

      const hub = makeMesh(`wheel_hub_${sideTag}`, hubGeo, matBrass);
      hub.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      wheelPivot.add(hub);

      for (let sp = 0; sp < 3; sp++) {
        const spoke = makeMesh(`wheel_spoke_${sideTag}_${sp + 1}`, spokeGeo, matWood);
        spoke.rotation.x = (sp * Math.PI) / 3;
        wheelPivot.add(spoke);
      }
    }
    rimOuterGeo.dispose(); rimWoodGeo.dispose(); hubGeo.dispose(); spokeGeo.dispose();
  } else {
    const cleatGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.06 * S, 0], [0.06 * S, 0], [0.04 * S, 0.14 * S], [-0.04 * S, 0.14 * S]],
      0.045 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      for (const [zTag, cz] of [['f', L.wallBaseZ + 0.05 * S], ['r', L.skidRearZ + 0.12 * S]]) {
        const cleat = makeMesh(`anchor_cleat_${sideTag}_${zTag}`, cleatGeo, matIron);
        cleat.position.set(sx * (L.skidX + L.skidW * 0.5 + 0.015 * S), 0, cz);
        animGroup.add(cleat);
      }
    }
    cleatGeo.dispose();
  }

  // ---- 2. Angled Heavy Planked Shield Wall (True Open Arrow-Slit Embrasure) ----
  const shieldWallGroup = makeGroup('mantlet_wall_frame');
  shieldWallGroup.position.set(0, L.wallOriginY, L.wallBaseZ);
  shieldWallGroup.rotation.x = -L.rakeRad;
  animGroup.add(shieldWallGroup);

  const plankCount = 5;
  const plankW = L.shieldW / plankCount;
  const lowerPlankGeo = makeRoundedBox(plankW - 0.005 * S, L.portBotY, L.wallD, 0.012 * S, 2, smoothVal);
  let apronCenterPlank = null;
  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + plankW * (i + 0.5);
    const zJitter = i === 2 ? 0 : (rand() - 0.5) * 0.004 * S;
    const pMesh = makeMesh(`mantlet_lower_plank_${i + 1}`, lowerPlankGeo, i % 2 === 0 ? matWood : matTimber);
    pMesh.position.set(px, L.portBotY * 0.5, zJitter);
    shieldWallGroup.add(pMesh);
    if (i === 2) apronCenterPlank = markNamedPart(pMesh);
  }
  lowerPlankGeo.dispose();

  const cheekW = (L.shieldW - L.portW) * 0.5;
  const cheekGeo = makeRoundedBox(cheekW, L.portH + 0.012 * S, L.wallD, 0.012 * S, 2, smoothVal);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const cheek = markNamedPart(makeMesh(`mantlet_cheek_${sideTag}`, cheekGeo, matWood));
    cheek.position.set(sx * (L.portW * 0.5 + cheekW * 0.5), L.portBotY + L.portH * 0.5, 0);
    shieldWallGroup.add(cheek);
  }
  cheekGeo.dispose();

  const upperH = L.shieldH - L.portTopY;
  const upperPlankGeo = makeRoundedBox(plankW - 0.005 * S, upperH, L.wallD, 0.012 * S, 2, smoothVal);
  for (let i = 0; i < plankCount; i++) {
    const px = -L.shieldW * 0.5 + plankW * (i + 0.5);
    const pMesh = makeMesh(`mantlet_upper_plank_${i + 1}`, upperPlankGeo, i % 2 === 1 ? matWood : matTimber);
    pMesh.position.set(px, L.portTopY + upperH * 0.5, (rand() - 0.5) * 0.003 * S);
    shieldWallGroup.add(pMesh);
  }
  upperPlankGeo.dispose();

  // Embrasure Iron Perimeter Frame (4 non-overlapping bars around open firing port)
  const frameThick = 0.036 * S;
  const frameDepth = L.wallD + 0.022 * S;
  const portHBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.portW + frameThick * 2, frameThick, frameDepth, 0.008 * S, 1, 2.8));
  const portVBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frameThick, L.portH, frameDepth, 0.008 * S, 1, 2.8));
  const portBotBar = makeMesh('embrasure_frame_bot', portHBarGeo, matIron);
  portBotBar.position.set(0, L.portBotY - frameThick * 0.45, 0);
  shieldWallGroup.add(portBotBar);
  const portTopBar = makeMesh('embrasure_frame_top', portHBarGeo, matIron);
  portTopBar.position.set(0, L.portTopY + frameThick * 0.45, 0);
  shieldWallGroup.add(portTopBar);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const vBar = makeMesh(`embrasure_frame_${sideTag}`, portVBarGeo, matIron);
    vBar.position.set(sx * (L.portW * 0.5 + frameThick * 0.45), L.portBotY + L.portH * 0.5, 0);
    shieldWallGroup.add(vBar);
  }
  portHBarGeo.dispose(); portVBarGeo.dispose();

  // Horizontal Iron Reinforcement Straps & Chunky 1.5x Domed Rivets
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.028 * S, 0.068 * S, 0.020 * S, 0.007 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const strapYs = [0.16 * S, L.portBotY - 0.085 * S, L.portTopY + 0.095 * S];
  for (const [sIdx, sy] of strapYs.entries()) {
    const strapFront = markNamedPart(makeMesh(`mantlet_iron_strap_f_${sIdx + 1}`, strapGeo, matIron));
    strapFront.position.set(0, sy, L.wallD * 0.5 + 0.009 * S);
    shieldWallGroup.add(strapFront);

    const strapRear = makeMesh(`mantlet_iron_strap_b_${sIdx + 1}`, strapGeo, matIron);
    strapRear.position.set(0, sy, -L.wallD * 0.5 - 0.009 * S);
    shieldWallGroup.add(strapRear);

    for (const [rIdx, rxFrac] of [-0.44, -0.22, 0, 0.22, 0.44].entries()) {
      const rv = makeMesh(`mantlet_rivet_${sIdx + 1}_${rIdx + 1}`, rivetGeo, matBrass);
      rv.position.set(rxFrac * L.shieldW, sy, L.wallD * 0.5 + 0.020 * S);
      shieldWallGroup.add(rv);
    }
  }
  strapGeo.dispose();

  // Heavy Side Steel Edge Channels
  const edgeRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.shieldH + 0.015 * S, L.wallD + 0.018 * S, 0.009 * S, 1, 3.0));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`mantlet_edge_rail_${sideTag}`, edgeRailGeo, matIron);
    rail.position.set(sx * (L.shieldW * 0.5 + 0.010 * S), L.shieldH * 0.5, 0);
    shieldWallGroup.add(rail);
  }
  edgeRailGeo.dispose();

  // Lower Front Scalloped Ram-Guard Apron
  const ramGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.016 * S, 0.095 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const ramGuard = makeMesh('mantlet_ram_guard', ramGuardGeo, matIron);
  ramGuard.position.set(0, 0.055 * S, L.wallD * 0.5 + 0.014 * S);
  shieldWallGroup.add(ramGuard);
  ramGuardGeo.dispose();

  // Top Pitched Defensive Storm-Hood & Iron Spikes
  const hoodD = 0.34 * S;
  const hoodGeo = makeRoundedBox(L.shieldW + 0.08 * S, 0.068 * S, hoodD, 0.014 * S, 2, smoothVal);
  const hoodMesh = markNamedPart(makeMesh('mantlet_storm_hood', hoodGeo, matTimber));
  hoodMesh.position.set(0, L.shieldH + 0.025 * S, 0.08 * S);
  hoodMesh.rotation.x = 0.24;
  shieldWallGroup.add(hoodMesh);
  hoodGeo.dispose();

  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW + 0.092 * S, 0.032 * S, 0.036 * S, 0.007 * S, 1, 3.0));
  const hoodTrim = makeMesh('mantlet_hood_trim', hoodTrimGeo, matBrass);
  hoodTrim.position.set(0, L.shieldH - 0.012 * S, 0.08 * S + hoodD * 0.46);
  hoodTrim.rotation.x = 0.24;
  shieldWallGroup.add(hoodTrim);
  hoodTrimGeo.dispose();

  const spikeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.026 * S, 0.145 * S, 6)));
  for (const [spIdx, sxFrac] of [-0.42, -0.21, 0, 0.21, 0.42].entries()) {
    const spike = makeMesh(`mantlet_top_spike_${spIdx + 1}`, spikeGeo, matIron);
    spike.position.set(sxFrac * L.shieldW, L.shieldH + 0.10 * S, 0.05 * S);
    spike.rotation.x = 0.22;
    shieldWallGroup.add(spike);
  }
  spikeGeo.dispose();

  // ---- 3. Twin Hinged Embrasure Shutters (door_l_pivot, door_r_pivot) ----
  const shutterW = L.portW * 0.5 - 0.006 * S;
  const shutterH = L.portH - 0.012 * S;
  const shutterD = 0.032 * S;
  const shutterGeo = makeRoundedBox(shutterW, shutterH, shutterD, 0.008 * S, 2, smoothVal);
  const shutterBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(shutterW + 0.008 * S, 0.036 * S, shutterD + 0.010 * S, 0.005 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.055 * S, 8);
  const pullRingGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12);

  const maxSwingRad = 1.65;
  const doorConfigs = [
    { tag: 'l', sgn: 1, limits: [0, 115], rotY: openAmount * maxSwingRad },
    { tag: 'r', sgn: -1, limits: [-115, 0], rotY: -openAmount * maxSwingRad }
  ];

  for (const dc of doorConfigs) {
    const hingeX = dc.sgn * (L.portW * 0.5 + 0.012 * S);
    const hingeY = L.portBotY + L.portH * 0.5;
    const hingeZ = L.wallD * 0.5 + 0.016 * S;

    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${dc.tag}_pivot`, shieldWallGroup, [hingeX, hingeY, hingeZ], {
      role: 'shutter_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: dc.limits },
      defaultOpenRatio: openAmount
    }));
    const doorOffset = makeOffsetGroup(doorPivot, `door_${dc.tag}_open_offset`, { rot: [0, dc.rotY, 0] });

    const leafCenterX = -dc.sgn * (shutterW * 0.5 + 0.008 * S);
    const leaf = makeMesh(`shutter_leaf_${dc.tag}`, shutterGeo, matTimber);
    leaf.position.set(leafCenterX, 0, shutterD * 0.5);
    doorOffset.add(leaf);

    for (const [bIdx, by] of [[-shutterH * 0.28], [shutterH * 0.28]].entries()) {
      const band = makeMesh(`shutter_band_${dc.tag}_${bIdx + 1}`, shutterBandGeo, matIron);
      band.position.set(leafCenterX, by[0], shutterD * 0.5);
      doorOffset.add(band);

      const knuckle = makeMesh(`shutter_hinge_${dc.tag}_${bIdx + 1}`, hingeKnuckleGeo, matBrass);
      knuckle.position.set(0, by[0], 0);
      doorOffset.add(knuckle);
    }

    const pull = makeMesh(`shutter_pull_${dc.tag}`, pullRingGeo, matBrass);
    pull.position.set(leafCenterX - dc.sgn * (shutterW * 0.26), 0, shutterD + 0.012 * S);
    doorOffset.add(pull);
  }
  shutterGeo.dispose(); shutterBandGeo.dispose(); hingeKnuckleGeo.dispose(); pullRingGeo.dispose();

  // ---- 4. Front Heraldic Crest Decal & Embedded Battlefield Arrows ----
  const matHeraldryDecal = makeCanvasDecal('mat_mantlet_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.heraldBg,
      primaryColor: pal.heraldPrimary,
      accentColor: pal.brass,
      transparentBg: false
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.18 });

  if (apronCenterPlank) {
    mountSurfaceDecal('mantlet_heraldry_decal', apronCenterPlank, matHeraldryDecal, [0.34 * S, 0.34 * S], {
      face: '+z',
      offsetUV: [0, 0.04 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: shieldWallGroup
    });
  }

  // Asymmetric Battlefield Storytelling: Two Embedded Arrows in Upper-Right Front Planks
  const arrowShaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.008 * S, 0.34 * S, 6);
  const arrowFletchGeo = makeBeveledExtrude(
    [[-0.028 * S, 0], [0.028 * S, 0], [0.016 * S, 0.085 * S], [-0.016 * S, 0.085 * S]],
    0.005 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 }
  );
  for (const [aIdx, ax, ay, rx, ry] of [
    [1, -L.shieldW * 0.31, L.portTopY + 0.14 * S, 1.38, -0.18],
    [2, -L.shieldW * 0.24, L.portBotY - 0.22 * S, 1.48, 0.14]
  ]) {
    const arrowGrp = makeGroup(`embedded_arrow_${aIdx}`);
    arrowGrp.position.set(ax, ay, L.wallD * 0.5 - 0.025 * S);
    arrowGrp.rotation.set(rx, ry, 0);
    const shaft = makeMesh(`arrow_shaft_${aIdx}`, arrowShaftGeo, matWood);
    shaft.position.set(0, 0.15 * S, 0);
    arrowGrp.add(shaft);
    const fletch = makeMesh(`arrow_fletch_${aIdx}`, arrowFletchGeo, matFletch);
    fletch.position.set(0, 0.23 * S, 0);
    arrowGrp.add(fletch);
    shieldWallGroup.add(arrowGrp);
  }
  arrowShaftGeo.dispose(); arrowFletchGeo.dispose();

  // ---- 5. Rear A-Frame Structural Bracing, Push Handle & Archer Bolt Shelf ----
  const cosR = Math.cos(-L.rakeRad);
  const sinR = Math.sin(-L.rakeRad);
  const braceWallYLocal = 1.24 * S;
  const braceWallZLocal = -L.wallD * 0.42;
  const braceTopY = L.wallOriginY + braceWallYLocal * cosR - braceWallZLocal * sinR;
  const braceTopZ = L.wallBaseZ + braceWallYLocal * sinR + braceWallZLocal * cosR;

  const braceBotY = L.skidH * 0.72;
  const braceBotZ = L.skidRearZ + 0.11 * S;
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const strut = makeStrutBetween(
      `rear_brace_strut_${sideTag}`,
      [sx * L.skidX, braceBotY, braceBotZ],
      [sx * L.skidX, braceTopY, braceTopZ],
      0.042 * S,
      matTimber,
      { embed: 0.028 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(strut);
  }

  // Waist-Height Horizontal Push-Handle Bar with Leather Grips
  const pushT = 0.64;
  const pushY = braceBotY + (braceTopY - braceBotY) * pushT;
  const pushZ = braceBotZ + (braceTopZ - braceBotZ) * pushT;
  const pushBar = markNamedPart(makeStrutBetween(
    'rear_push_handle_bar',
    [-L.skidX - 0.06 * S, pushY, pushZ],
    [L.skidX + 0.06 * S, pushY, pushZ],
    0.028 * S,
    matWood,
    { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
  ));

  const gripSleeveGeo = new THREE.CylinderGeometry(0.034 * S, 0.034 * S, 0.19 * S, 10);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const grip = makeMesh(`push_grip_${sideTag}`, gripSleeveGeo, matLeather);
    grip.rotation.z = Math.PI * 0.5;
    grip.position.set(sx * (L.skidX * 0.56), pushY, pushZ);
    animGroup.add(grip);
  }
  gripSleeveGeo.dispose();

  // Rear Archer Bolt-Rack Shelf & Crossbow Bolts
  const shelfW = L.portW + 0.14 * S;
  const shelfD = 0.14 * S;
  const shelfGeo = makeRoundedBox(shelfW, 0.032 * S, shelfD, 0.008 * S, 1, 2.5);
  const shelfMesh = markNamedPart(makeMesh('rear_archer_shelf', shelfGeo, matTimber));
  shelfMesh.position.set(0, L.portBotY - 0.14 * S, -L.wallD * 0.5 - shelfD * 0.45);
  shieldWallGroup.add(shelfMesh);
  shelfGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.28 * S, 6);
  const boltTipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(L.rBolt * 1.6, 0.048 * S, 5)));
  for (let bi = 0; bi < 4; bi++) {
    const bx = (-0.12 + bi * 0.08) * S;
    const bolt = makeMesh(`shelf_bolt_${bi + 1}`, boltGeo, matWood);
    bolt.rotation.z = Math.PI * 0.5;
    bolt.rotation.y = (bi % 2 === 0 ? 0.05 : -0.05);
    bolt.position.set(bx * 0.4, L.portBotY - 0.115 * S, -L.wallD * 0.5 - shelfD * 0.35 - bi * 0.022 * S);
    shieldWallGroup.add(bolt);

    const tip = makeMesh(`shelf_bolt_tip_${bi + 1}`, boltTipGeo, matIron);
    tip.rotation.z = -Math.PI * 0.5;
    tip.position.set(bx * 0.4 + 0.155 * S, L.portBotY - 0.115 * S, -L.wallD * 0.5 - shelfD * 0.35 - bi * 0.022 * S);
    shieldWallGroup.add(tip);
  }
  boltGeo.dispose(); boltTipGeo.dispose();

  // ---- 6. Asymmetric Side Siege Lantern (Night Mode Hero Focal Accent) ----
  const lanternX = L.shieldW * 0.5 + 0.12 * S;
  const lanternTopY = L.portTopY + 0.06 * S;
  const lanternZ = -L.wallD * 0.22;

  const bracketGeo = makeTaperedTube([
    [L.shieldW * 0.5 - 0.02 * S, lanternTopY - 0.16 * S, lanternZ],
    [L.shieldW * 0.5 + 0.07 * S, lanternTopY - 0.04 * S, lanternZ],
    [lanternX, lanternTopY + 0.02 * S, lanternZ],
    [lanternX, lanternTopY - 0.04 * S, lanternZ]
  ], [0.015 * S, 0.013 * S, 0.012 * S, 0.010 * S], 12, 8);
  const lanternBracket = markNamedPart(makeMesh('siege_lantern_bracket', bracketGeo, matIron));
  shieldWallGroup.add(lanternBracket);
  bracketGeo.dispose();

  const lanternGroup = makeGroup('siege_lantern_assembly');
  lanternGroup.position.set(lanternX, lanternTopY - 0.16 * S, lanternZ);
  lanternGroup.rotation.x = L.rakeRad; // Hang plumb with gravity
  shieldWallGroup.add(lanternGroup);

  const lanternCapGeo = makeLatheProfile([
    [0, 0.12 * S],
    [0.022 * S, 0.115 * S],
    [0.082 * S, 0.065 * S],
    [0.088 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 8);
  const lanternCap = makeMesh('lantern_cap', lanternCapGeo, matBrass);
  lanternGroup.add(lanternCap);
  lanternCapGeo.dispose();

  const lanternBaseGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.078 * S, -0.090 * S],
    [0.084 * S, -0.065 * S],
    [0, -0.065 * S]
  ], 8);
  const lanternBase = makeMesh('lantern_base', lanternBaseGeo, matBrass);
  lanternGroup.add(lanternBase);
  lanternBaseGeo.dispose();

  const lanternGlassGeo = new THREE.CylinderGeometry(L.rLantern, L.rLantern * 0.92, 0.12 * S, 8);
  const lanternGlass = makeMesh('lantern_glass', lanternGlassGeo, matGlass, false);
  lanternGlass.position.set(0, -0.008 * S, 0);
  lanternGroup.add(lanternGlass);
  lanternGlassGeo.dispose();

  const lanternCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.036 * S, 0)));
  const lanternCore = markNamedPart(makeMesh('lantern_flame_core', lanternCoreGeo, matLanternCore, false));
  lanternCore.position.set(0, -0.012 * S, 0);
  lanternGroup.add(lanternCore);
  lanternCoreGeo.dispose();

  rivetGeo.dispose();

  // ---- 7. Strongly-Bound Sockets & Analytical Physics Colliders ----
  addSocket('interior_socket', shieldWallGroup, [0, L.portBotY - 0.10 * S, -L.wallD * 0.5 - shelfD * 0.45], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', shieldWallGroup, [0, L.shieldH + 0.075 * S, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, pushY + 0.035 * S, pushZ], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // OBB collider for the raked shield wall + AABB collider for base skids & bracing
  const shieldMidY = L.wallOriginY + (L.shieldH * 0.5) * cosR;
  const shieldMidZ = L.wallBaseZ + (L.shieldH * 0.5) * sinR;
  addCollider({
    name: 'col_mantlet_shield_wall',
    type: 'box',
    parentNode: animGroup,
    center: [0, shieldMidY, shieldMidZ],
    rot: [-L.rakeRad, 0, 0],
    halfExtents: [L.shieldW * 0.52, L.shieldH * 0.52, L.wallD * 0.85],
    layer: 'prop'
  });
  addCollider({
    name: 'col_mantlet_carriage',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.rWheel * 0.72, (L.skidFrontZ + L.skidRearZ) * 0.5],
    rot: [0, 0, 0],
    halfExtents: [
      L.hasSiegeWheels ? L.wheelX + L.tireW * 0.5 : L.skidX + L.skidW * 0.65,
      L.rWheel * 0.72,
      (L.skidFrontZ - L.skidRearZ) * 0.5
    ],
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