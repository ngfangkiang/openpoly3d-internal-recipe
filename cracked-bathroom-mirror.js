// Asset: cracked_bathroom_mirror | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Wall-mounted hinged bathroom medicine cabinet with 3D fractured mirror pane, spiderweb crack decal,
// interior shelves with props, optional vanity sconce light bar, and lower porcelain shelf with fallen shard.

export const meta = {
  id: 'cracked_bathroom_mirror',
  name: 'Cracked Bathroom Mirror',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_container', 'light_source', 'destructible_prop', 'customizable_colorway'],
  sceneTags: ['bathroom', 'mirror', 'cracked', 'cabinet', 'interior', 'destructible', 'debris', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed medicine cabinet interior cavity for small bottles or key pickups',
    slot_1: 'Lower vanity shelf or interior upper shelf anchor for small bathroom props',
    top_stack: 'Top ledge of the mirror cabinet housing for small stacked items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_porcelain',
      options: ['vintage_porcelain', 'rusted_motel', 'clinical_steel']
    },
    mirrorWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.54,
      max: 0.98,
      step: 0.04
    },
    hasVanityShelf: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTopLight: {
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
      label: 'Vintage Cracked Mirror',
      values: { colorway: 'vintage_porcelain', mirrorWidth: 0.72, hasVanityShelf: true, hasTopLight: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Clinic Mirror',
      values: { colorway: 'clinical_steel', mirrorWidth: 0.54, hasVanityShelf: false, hasTopLight: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Open Vanity Cabinet',
      values: { colorway: 'vintage_porcelain', mirrorWidth: 0.98, hasVanityShelf: true, hasTopLight: true, openAmount: 0.55, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Motel Night Sconce',
      values: { colorway: 'rusted_motel', mirrorWidth: 0.76, hasVanityShelf: true, hasTopLight: true, openAmount: 0.35, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sconce-Only Open Cabinet',
      values: { colorway: 'rusted_motel', mirrorWidth: 0.86, hasVanityShelf: false, hasTopLight: true, openAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cracked_porcelain_sink',
    'flickering_bathroom_sconce',
    'rusted_towel_rack',
    'shattered_tile_debris'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_porcelain', 'rusted_motel', 'clinical_steel'], 'vintage_porcelain');
  const mirrorWidth = clamp(options.mirrorWidth, 0.54, 0.98, 0.72);
  const hasVanityShelf = options.hasVanityShelf !== undefined ? Boolean(options.hasVanityShelf) : true;
  const hasTopLight = options.hasTopLight !== undefined ? Boolean(options.hasTopLight) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, mirrorWidth, hasVanityShelf, hasTopLight, openAmount, nightMode, scale: scaleVal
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
    vintage_porcelain: {
      frame: '#DDD5C7',
      trim: '#EFEAE0',
      metal: '#C4B38E',
      darkMetal: '#3E444D',
      mirror: '#9FB6BE',
      porcelain: '#E7E4DC',
      soap: '#E89B8C',
      bottle: '#C97B36',
      bulb: '#FFF1D0',
      glow: '#FFBF5E'
    },
    rusted_motel: {
      frame: '#7F6858',
      trim: '#B7A796',
      metal: '#8A735C',
      darkMetal: '#35312E',
      mirror: '#8CA0A3',
      porcelain: '#CFC7B8',
      soap: '#8AB89B',
      bottle: '#B85A3A',
      bulb: '#FFE9C2',
      glow: '#FF9E2C'
    },
    clinical_steel: {
      frame: '#B8C4D0',
      trim: '#DCE4EC',
      metal: '#9AA8B8',
      darkMetal: '#38404A',
      mirror: '#A6C2CE',
      porcelain: '#E8EEF2',
      soap: '#7AB8D9',
      bottle: '#3B8C5A',
      bulb: '#EBF9FF',
      glow: '#6BE4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_porcelain;

  const S = scaleVal;
  const cabW = mirrorWidth * S;
  const cabH = 0.86 * S;
  const cabD = 0.135 * S;
  const backMountD = 0.018 * S;
  const cabCenterZ = backMountD + cabD * 0.5;
  const cabFrontZ = backMountD + cabD;
  const doorW = cabW + 0.016 * S;
  const doorH = cabH + 0.016 * S;
  const doorD = 0.034 * S;
  const frameBorder = 0.042 * S;
  const paneW = doorW - frameBorder * 2.0 + 0.008 * S;
  const paneH = doorH - frameBorder * 2.0 + 0.008 * S;
  const hingeX = -cabW * 0.5 + 0.010 * S;
  const lightBaseY = cabH * 0.5 + 0.064 * S;
  const shelfY = -cabH * 0.5 - 0.068 * S;
  const shelfW = cabW * 0.92;
  const shelfD = 0.155 * S;

  const L = strictLayout({
    S, cabW, cabH, cabD, backMountD, cabCenterZ, cabFrontZ,
    doorW, doorH, doorD, frameBorder, paneW, paneH,
    hingeX, lightBaseY, shelfY, shelfW, shelfD
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matFrame = makeMat('mat_mirror_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.54, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mirror_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.04
  });
  const matMetal = makeMat('mat_mirror_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matDarkMetal = makeMat('mat_mirror_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.82
  });
  const matMirror = makeMat('mat_mirror_glass', 'glass_clear', {
    color: pal.mirror, roughness: 0.10, metalness: 0.48,
    hdrMetalness: 0.90, hdrClearcoat: 1.0, hdrClearcoatRoughness: 0.06
  });
  const matGlassShard = makeMat('mat_mirror_shard', 'glass_clear', {
    color: '#CBE4EE', roughness: 0.12, metalness: 0.14,
    transparent: true, opacity: 0.72, depthWrite: false
  });
  const matPorcelain = makeMat('mat_mirror_porcelain', 'stone_mineral', {
    color: pal.porcelain, roughness: 0.76, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSoap = makeMat('mat_mirror_soap', 'cloth_accent', {
    color: pal.soap, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBottle = makeMat('mat_mirror_bottle', 'cloth_accent', {
    color: pal.bottle, roughness: 0.36, metalness: 0.06
  });
  const matBulb = makeMat('mat_mirror_bulb', 'emissive_core', {
    color: pal.bulb, roughness: 0.18, metalness: 0.04,
    emissive: pal.glow, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: pal.glow, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.glow, nightEmissiveIntensity: 1.55
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_porcelain;
    if (matByName.mat_mirror_frame) matByName.mat_mirror_frame.color.set(p.frame);
    if (matByName.mat_mirror_trim) matByName.mat_mirror_trim.color.set(p.trim);
    if (matByName.mat_mirror_metal) matByName.mat_mirror_metal.color.set(p.metal);
    if (matByName.mat_mirror_dark_metal) matByName.mat_mirror_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_mirror_glass) matByName.mat_mirror_glass.color.set(p.mirror);
    if (matByName.mat_mirror_porcelain) matByName.mat_mirror_porcelain.color.set(p.porcelain);
    if (matByName.mat_mirror_soap) matByName.mat_mirror_soap.color.set(p.soap);
    if (matByName.mat_mirror_bottle) matByName.mat_mirror_bottle.color.set(p.bottle);
    if (matByName.mat_mirror_bulb) {
      matByName.mat_mirror_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_mirror_bulb, p.glow, 0.16);
      setNightEmissive(matByName.mat_mirror_bulb, p.glow, 1.55);
    }
  });

  // 1. Recessed Medicine Cabinet Housing & Rear Wall-Mount Hardware
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.026 * S, L.cabD * 0.78, 0.011 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('mirror_cabinet_body', cabGeo, matFrame));
  cabMesh.position.set(0, 0, L.cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.82, 0.068 * S, L.backMountD + 0.008 * S, 0.006 * S, 1, 2.8));
  const cleatTop = markNamedPart(makeMesh('cabinet_wall_cleat_top', cleatGeo, matDarkMetal));
  cleatTop.position.set(0, L.cabH * 0.30, L.backMountD * 0.5 + 0.003 * S);
  animGroup.add(cleatTop);

  const cleatBot = makeMesh('cabinet_wall_cleat_bot', cleatGeo, matDarkMetal);
  cleatBot.position.set(0, -L.cabH * 0.30, L.backMountD * 0.5 + 0.003 * S);
  animGroup.add(cleatBot);
  cleatGeo.dispose();

  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.095 * S, L.backMountD + 0.010 * S, 0.008 * S, 1, 2.6));
  const jbox = makeMesh('rear_junction_box', jboxGeo, matDarkMetal);
  jbox.position.set(0, L.cabH * 0.10, L.backMountD * 0.5 + 0.004 * S);
  animGroup.add(jbox);
  jboxGeo.dispose();

  const screwGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const screw = makeMesh(`wall_cleat_screw_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matMetal);
      screw.rotation.x = Math.PI * 0.5;
      screw.position.set(sx * L.cabW * 0.34, sy * L.cabH * 0.30, 0.006 * S);
      animGroup.add(screw);
    }
  }
  screwGeo.dispose();

  // Interior shelves, latch, and bathroom medicine props
  const innerW = L.cabW - 0.068 * S;
  const innerD = L.cabD * 0.66;
  const innerShelfGeo = makeRoundedBox(innerW, 0.016 * S, innerD, 0.004 * S, 1, smoothVal);
  const shelfUpperY = L.cabH * 0.15;
  const shelfLowerY = -L.cabH * 0.16;

  const innerShelfTop = markNamedPart(makeMesh('cabinet_shelf_upper', innerShelfGeo, matTrim));
  innerShelfTop.position.set(0, shelfUpperY, L.backMountD + L.cabD * 0.24 + innerD * 0.5);
  animGroup.add(innerShelfTop);

  const innerShelfBot = makeMesh('cabinet_shelf_lower', innerShelfGeo, matTrim);
  innerShelfBot.position.set(0, shelfLowerY, L.backMountD + L.cabD * 0.24 + innerD * 0.5);
  animGroup.add(innerShelfBot);
  innerShelfGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.056 * S, 0.022 * S, 0.004 * S, 1, 2.8));
  const magCatch = makeMesh('cabinet_magnetic_catch', catchGeo, matMetal);
  magCatch.position.set(L.cabW * 0.5 - 0.032 * S, 0, L.cabFrontZ - 0.022 * S);
  animGroup.add(magCatch);
  catchGeo.dispose();

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.008 * S], [0.028 * S, 0.072 * S],
    [0.016 * S, 0.088 * S], [0.016 * S, 0.104 * S], [0, 0.104 * S]
  ], 12);
  const medBottle = markNamedPart(makeMesh('interior_medicine_bottle', bottleGeo, matBottle));
  medBottle.position.set(-innerW * 0.24, shelfUpperY + 0.008 * S, L.cabCenterZ + 0.006 * S);
  animGroup.add(medBottle);
  bottleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.020 * S, 0], [0.020 * S, 0.022 * S], [0.018 * S, 0.025 * S], [0, 0.025 * S]
  ], 10);
  const bottleCap = makeMesh('interior_bottle_cap', capGeo, matPorcelain);
  bottleCap.position.set(-innerW * 0.24, shelfUpperY + 0.108 * S, L.cabCenterZ + 0.006 * S);
  animGroup.add(bottleCap);
  capGeo.dispose();

  const jarGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.012 * S], [0.034 * S, 0.068 * S],
    [0.030 * S, 0.074 * S], [0.034 * S, 0.084 * S], [0, 0.084 * S]
  ], 12);
  const cottonJar = makeMesh('interior_cotton_jar', jarGeo, matPorcelain);
  cottonJar.position.set(innerW * 0.20, shelfUpperY + 0.008 * S, L.cabCenterZ + 0.005 * S);
  animGroup.add(cottonJar);
  jarGeo.dispose();

  const tubeGeo = makeRoundedBox(0.115 * S, 0.024 * S, 0.028 * S, 0.009 * S, 1, 2.2);
  const pasteTube = makeMesh('interior_toothpaste_tube', tubeGeo, matSoap);
  pasteTube.position.set(-innerW * 0.06, shelfLowerY + 0.020 * S, L.cabCenterZ + 0.008 * S);
  pasteTube.rotation.y = 0.14;
  animGroup.add(pasteTube);
  tubeGeo.dispose();

  // 2. Hinged Cracked Mirror Door (Zeroed Rest Pose Pivot + Offset Sink)
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.cabFrontZ + 0.004 * S], {
    role: 'cabinet_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', {
    rot: [0, -openAmount * 1.45, 0]
  });

  // Twin knuckle barrel hinges along -X hinge axis
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.068 * S, 8);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.056 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  for (const [hIdx, hy] of [[1, L.cabH * 0.30], [2, -L.cabH * 0.30]]) {
    const barrel = makeMesh(`door_hinge_barrel_${hIdx}`, hingeBarrelGeo, matMetal);
    barrel.position.set(0, hy, 0);
    doorLPivot.add(barrel);

    const leafCab = makeMesh(`door_hinge_leaf_cab_${hIdx}`, hingeLeafGeo, matMetal);
    leafCab.position.set(0.010 * S, hy, -0.014 * S);
    doorLPivot.add(leafCab);

    const leafDoor = makeMesh(`door_hinge_leaf_door_${hIdx}`, hingeLeafGeo, matMetal);
    leafDoor.position.set(0.014 * S, hy, 0.012 * S);
    doorLOffset.add(leafDoor);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  // Sculpted outer mirror door frame
  const doorCenterX = L.doorW * 0.5 - 0.018 * S;
  const frameGeo = makeRecessedPanel(L.doorW, L.doorH, L.doorD, L.frameBorder, 0.018 * S, 0.010 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('mirror_door_frame', frameGeo, matFrame));
  frameMesh.position.set(doorCenterX, 0, L.doorD * 0.5);
  doorLOffset.add(frameMesh);
  frameGeo.dispose();

  // 4 decorative corner clasp brackets
  const cornerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.doorD + 0.008 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cb = makeMesh(`frame_corner_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, cornerBracketGeo, matMetal);
      cb.position.set(doorCenterX + sx * (L.doorW * 0.5 - 0.016 * S), sy * (L.doorH * 0.5 - 0.016 * S), L.doorD * 0.5);
      doorLOffset.add(cb);
    }
  }
  cornerBracketGeo.dispose();

  // Chrome pull handle on right edge (+X)
  const handleX = doorCenterX + L.doorW * 0.5 - 0.022 * S;
  const handleCurve = [
    [handleX, -0.068 * S, L.doorD - 0.004 * S],
    [handleX, -0.062 * S, L.doorD + 0.030 * S],
    [handleX, 0, L.doorD + 0.036 * S],
    [handleX, 0.062 * S, L.doorD + 0.030 * S],
    [handleX, 0.068 * S, L.doorD - 0.004 * S]
  ];
  const handleGeo = makeTaperedTube(handleCurve, 0.009 * S, 14, 8, { profile: 'round', capEnds: true });
  const handleMesh = markNamedPart(makeMesh('mirror_door_handle', handleGeo, matMetal));
  doorLOffset.add(handleMesh);
  handleGeo.dispose();

  const escutcheonGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.008 * S, 10);
  for (const sy of [-1, 1]) {
    const esc = makeMesh(`door_handle_mount_${sy > 0 ? 't' : 'b'}`, escutcheonGeo, matMetal);
    esc.rotation.x = Math.PI * 0.5;
    esc.position.set(handleX, sy * 0.066 * S, L.doorD + 0.002 * S);
    doorLOffset.add(esc);
  }
  escutcheonGeo.dispose();

  // Dark backing plate inside the mirror recess (shows behind chipped-out glass notch)
  const backPlateGeo = makeRoundedBox(L.paneW - 0.006 * S, L.paneH - 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.6);
  const backPlate = makeMesh('mirror_recess_backing', backPlateGeo, matDarkMetal);
  backPlate.position.set(doorCenterX, 0, L.doorD - 0.015 * S);
  doorLOffset.add(backPlate);
  backPlateGeo.dispose();

  // Primary Cracked Mirror Glass Pane with a 3D jagged missing-shard notch at upper-right
  const hw = L.paneW * 0.5;
  const hh = L.paneH * 0.5;
  const mirrorPoly = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh * 0.16],
    [hw * 0.62, hh * 0.28],
    [hw * 0.38, hh * 0.44],
    [hw * 0.56, hh * 0.72],
    [hw * 0.24, hh],
    [-hw, hh]
  ];
  const mirrorPaneGeo = makeBeveledExtrude(mirrorPoly, 0.007 * S, 0.002 * S, {
    axis: 'z', bevelSegments: 1, creaseDeg: 45
  });
  const mirrorPane = markNamedPart(makeMesh('cracked_mirror_pane', mirrorPaneGeo, matMirror));
  mirrorPane.position.set(doorCenterX, 0, L.doorD - 0.008 * S);
  doorLOffset.add(mirrorPane);
  mirrorPaneGeo.dispose();

  // 3D Dislodged / Tilted Mirror Shards catching specular light near the impact notch
  const shard1Geo = makeBeveledExtrude([
    [0, 0], [hw * 0.36, -hh * 0.08], [hw * 0.42, hh * 0.24], [hw * 0.10, hh * 0.16]
  ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  const shard1 = markNamedPart(makeMesh('mirror_fracture_shard_1', shard1Geo, matMirror));
  shard1.position.set(doorCenterX + hw * 0.44, hh * 0.46, L.doorD - 0.002 * S);
  shard1.rotation.set(0.08, -0.14, -0.06);
  doorLOffset.add(shard1);
  shard1Geo.dispose();

  const shard2Geo = makeBeveledExtrude([
    [0, 0], [hw * 0.26, hh * 0.05], [hw * 0.14, hh * 0.30], [-hw * 0.06, hh * 0.20]
  ], 0.006 * S, 0.0015 * S, { axis: 'z', bevelSegments: 1 });
  const shard2 = makeMesh('mirror_fracture_shard_2', shard2Geo, matMirror);
  shard2.position.set(doorCenterX + hw * 0.58, hh * 0.64, L.doorD - 0.001 * S);
  shard2.rotation.set(-0.09, -0.11, 0.10);
  doorLOffset.add(shard2);
  shard2Geo.dispose();

  // 512x512 Procedural Spiderweb Fracture, Specular Streaks & Condensation Decal
  const matCrackDecal = makeCanvasDecal('mat_mirror_crack_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);

    // Subtle frosted steam & water spots near bottom corners
    const fogGrad = ctx2d.createLinearGradient(0, h * 0.62, 0, h);
    fogGrad.addColorStop(0, 'rgba(220, 236, 242, 0.0)');
    fogGrad.addColorStop(1, 'rgba(205, 224, 230, 0.34)');
    ctx2d.fillStyle = fogGrad;
    ctx2d.fillRect(0, h * 0.62, w, h * 0.38);

    // Stylized diagonal mirror reflection sheen bands
    ctx2d.save();
    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.06, h * 0.45);
    ctx2d.lineTo(w * 0.56, 0);
    ctx2d.lineTo(w * 0.72, 0);
    ctx2d.lineTo(w * 0.06, h * 0.60);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.14, h * 0.74);
    ctx2d.lineTo(w * 0.88, h * 0.06);
    ctx2d.lineTo(w * 0.94, h * 0.12);
    ctx2d.lineTo(w * 0.22, h * 0.80);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.restore();

    // Spiderweb fracture epicenter aligned with the upper-right jagged impact
    const cx = w * 0.70;
    const cy = h * 0.30;
    const rays = [
      [cx, cy, w * 0.08, h * 0.14],
      [cx, cy, w * 0.04, h * 0.48],
      [cx, cy, w * 0.18, h * 0.86],
      [cx, cy, w * 0.52, h * 0.96],
      [cx, cy, w * 0.84, h * 0.84],
      [cx, cy, w * 0.96, h * 0.56],
      [cx, cy, w * 0.42, h * 0.04],
      [cx, cy, w * 0.22, h * 0.66],
      [cx, cy, w * 0.66, h * 0.72]
    ];

    const drawJagged = (x0, y0, x1, y1, segs, jitter, stroke, widthPx) => {
      ctx2d.strokeStyle = stroke;
      ctx2d.lineWidth = widthPx;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      ctx2d.moveTo(x0, y0);
      for (let i = 1; i < segs; i++) {
        const t = i / segs;
        const bx = x0 + (x1 - x0) * t;
        const by = y0 + (y1 - y0) * t;
        const perpX = -(y1 - y0);
        const perpY = x1 - x0;
        const pLen = Math.hypot(perpX, perpY) || 1;
        const wave = Math.sin(i * 2.7 + x1 * 0.03) * jitter;
        ctx2d.lineTo(bx + (perpX / pLen) * wave, by + (perpY / pLen) * wave);
      }
      ctx2d.lineTo(x1, y1);
      ctx2d.stroke();
    };

    // Dark fracture shadow lines
    for (const [x0, y0, x1, y1] of rays) {
      drawJagged(x0, y0, x1, y1, 6, 11, 'rgba(20, 30, 36, 0.88)', 3.6);
    }
    // Crisp bright beveled glass highlight offset alongside cracks
    for (const [x0, y0, x1, y1] of rays) {
      drawJagged(x0 + 2, y0 + 2, x1 + 2, y1 + 2, 6, 11, 'rgba(240, 252, 255, 0.82)', 1.6);
    }

    // Concentric secondary spiderweb fracture arcs
    const ringRadii = [44, 88, 146, 215];
    for (const rRing of ringRadii) {
      ctx2d.strokeStyle = 'rgba(24, 36, 42, 0.72)';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      for (let a = 0; a <= 16; a++) {
        const ang = (a / 16) * Math.PI * 1.45 + 0.85;
        const rr = rRing + Math.sin(a * 3.1) * 7;
        const px = cx + Math.cos(ang) * rr;
        const py = cy + Math.sin(ang) * rr;
        if (a === 0) ctx2d.moveTo(px, py);
        else ctx2d.lineTo(px, py);
      }
      ctx2d.stroke();

      ctx2d.strokeStyle = 'rgba(235, 250, 255, 0.65)';
      ctx2d.lineWidth = 1.1;
      ctx2d.stroke();
    }

    // Impact shatter core
    ctx2d.fillStyle = 'rgba(18, 26, 32, 0.85)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 512, roughness: 0.14, metalness: 0.12, transparent: true });

  mountSurfaceDecal('mirror_crack_overlay', mirrorPane, matCrackDecal, [L.paneW * 0.94, L.paneH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: doorLOffset
  });

  // 3. Optional Overhead Vanity Sconce Light Bar (Structure Knob 1)
  if (hasTopLight) {
    const barW = L.cabW * 0.74;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.056 * S, 0.044 * S, 0.010 * S, 1, 2.5));
    const lightBar = markNamedPart(makeMesh('vanity_light_backplate', barGeo, matMetal));
    lightBar.position.set(0, L.lightBaseY, 0.022 * S);
    animGroup.add(lightBar);
    barGeo.dispose();

    // Armored electrical conduit bridging rear junction box up to light bar
    const conduitGeo = makeTaperedTube([
      [0, L.cabH * 0.14, L.backMountD * 0.5 + 0.004 * S],
      [0, L.cabH * 0.44, L.backMountD * 0.5 + 0.004 * S],
      [0, L.lightBaseY, 0.016 * S]
    ], 0.011 * S, 10, 8, { profile: 'round', capEnds: true });
    const conduit = makeMesh('vanity_light_conduit', conduitGeo, matDarkMetal);
    animGroup.add(conduit);
    conduitGeo.dispose();

    const shadeGeo = makeLatheProfile([
      [0, 0.042 * S], [0.022 * S, 0.042 * S], [0.032 * S, 0.024 * S],
      [0.058 * S, -0.026 * S], [0.054 * S, -0.030 * S], [0.024 * S, 0.018 * S], [0, 0.018 * S]
    ], 14);
    const bulbGeo = makeLatheProfile([
      [0, 0.016 * S], [0.015 * S, 0.016 * S], [0.028 * S, -0.006 * S],
      [0.025 * S, -0.028 * S], [0.014 * S, -0.040 * S], [0, -0.044 * S]
    ], 12);

    const lampOffsetX = barW * 0.34;
    for (const [lIdx, sx] of [[1, -1], [2, 1]]) {
      const lx = sx * lampOffsetX;
      const armGeo = makeTaperedTube([
        [lx, L.lightBaseY, 0.036 * S],
        [lx, L.lightBaseY + 0.016 * S, 0.095 * S],
        [lx, L.lightBaseY - 0.004 * S, 0.142 * S]
      ], 0.010 * S, 10, 8, { profile: 'round', capEnds: true });
      const arm = makeMesh(`vanity_lamp_arm_${lIdx}`, armGeo, matMetal);
      animGroup.add(arm);
      armGeo.dispose();

      const shade = markNamedPart(makeMesh(`vanity_lamp_shade_${lIdx}`, shadeGeo, matDarkMetal));
      shade.position.set(lx, L.lightBaseY - 0.018 * S, 0.146 * S);
      // Slight asymmetric crook on right lamp for weathered storytelling
      shade.rotation.z = sx > 0 ? -0.08 : 0.02;
      animGroup.add(shade);

      const bulb = markNamedPart(makeMesh(`vanity_lamp_bulb_${lIdx}`, bulbGeo, matBulb, false));
      bulb.position.set(lx, L.lightBaseY - 0.024 * S, 0.146 * S);
      bulb.rotation.z = sx > 0 ? -0.08 : 0.02;
      animGroup.add(bulb);
    }
    shadeGeo.dispose();
    bulbGeo.dispose();
  }

  // 4. Optional Lower Porcelain Vanity Shelf & Bathroom Props (Structure Knob 2)
  if (hasVanityShelf) {
    const shelfSlabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.026 * S, L.shelfD, 0.008 * S, 2, 2.3));
    const shelfSlab = markNamedPart(makeMesh('vanity_shelf_slab', shelfSlabGeo, matPorcelain));
    shelfSlab.position.set(0, L.shelfY, L.shelfD * 0.5);
    animGroup.add(shelfSlab);
    shelfSlabGeo.dispose();

    // Twin cast-metal L-brackets supporting shelf against wall
    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, 0], [L.shelfD * 0.82, 0], [L.shelfD * 0.82, -0.016 * S],
      [0.028 * S, -0.036 * S], [0.016 * S, -0.095 * S], [0, -0.095 * S]
    ], 0.022 * S, 0.004 * S, { axis: 'x', bevelSegments: 1 }));
    for (const [bIdx, sx] of [[1, -1], [2, 1]]) {
      const brk = makeMesh(`vanity_shelf_bracket_${bIdx}`, bracketGeo, matMetal);
      brk.position.set(sx * L.shelfW * 0.36, L.shelfY - 0.010 * S, 0.002 * S);
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    // Protective chrome gallery rail along front of shelf
    const railZ = L.shelfD - 0.018 * S;
    const railY = L.shelfY + 0.034 * S;
    const railGeo = makeTaperedTube([
      [-L.shelfW * 0.44, L.shelfY + 0.008 * S, railZ],
      [-L.shelfW * 0.44, railY, railZ],
      [L.shelfW * 0.44, railY, railZ],
      [L.shelfW * 0.44, L.shelfY + 0.008 * S, railZ]
    ], 0.006 * S, 14, 8, { profile: 'round', capEnds: true });
    const railMesh = makeMesh('vanity_shelf_rail', railGeo, matMetal);
    animGroup.add(railMesh);
    railGeo.dispose();

    // Left: Ceramic toothbrush tumbler + 2 angled toothbrushes
    const cupX = -L.shelfW * 0.30;
    const cupZ = L.shelfD * 0.48;
    const cupGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.034 * S, 0.082 * S], [0.029 * S, 0.084 * S],
      [0.024 * S, 0.014 * S], [0, 0.014 * S]
    ], 14);
    const cupMesh = markNamedPart(makeMesh('vanity_toothbrush_cup', cupGeo, matPorcelain));
    cupMesh.position.set(cupX, L.shelfY + 0.013 * S, cupZ);
    animGroup.add(cupMesh);
    cupGeo.dispose();

    const brushGeo = makeRoundedBox(0.010 * S, 0.132 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const bristleGeo = makeRoundedBox(0.012 * S, 0.024 * S, 0.013 * S, 0.003 * S, 1, 2.4);
    for (const [tIdx, tx, tiltZ, matBrush] of [[1, -0.008, 0.16, matSoap], [2, 0.009, -0.14, matBottle]]) {
      const bHandle = makeMesh(`toothbrush_handle_${tIdx}`, brushGeo, matBrush);
      bHandle.position.set(cupX + tx * S, L.shelfY + 0.082 * S, cupZ);
      bHandle.rotation.z = tiltZ;
      animGroup.add(bHandle);

      const bHead = makeMesh(`toothbrush_bristles_${tIdx}`, bristleGeo, matTrim);
      bHead.position.set(cupX + tx * S - Math.sin(tiltZ) * 0.052 * S, L.shelfY + 0.132 * S, cupZ + 0.005 * S);
      bHead.rotation.z = tiltZ;
      animGroup.add(bHead);
    }
    brushGeo.dispose();
    bristleGeo.dispose();

    // Center: Sculpted soap dish & soap bar
    const dishGeo = makeRoundedBox(0.115 * S, 0.014 * S, 0.078 * S, 0.006 * S, 1, 2.2);
    const dishMesh = makeMesh('vanity_soap_dish', dishGeo, matTrim);
    dishMesh.position.set(0.01 * S, L.shelfY + 0.019 * S, L.shelfD * 0.48);
    animGroup.add(dishMesh);
    dishGeo.dispose();

    const soapGeo = makeSmoothBlob(0.034 * S, {
      wSeg: 12, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.35, scaleY: 0.42, scaleZ: 0.88, seed: 11
    });
    const soapBar = markNamedPart(makeMesh('vanity_soap_bar', soapGeo, matSoap));
    soapBar.position.set(0.01 * S, L.shelfY + 0.036 * S, L.shelfD * 0.48);
    soapBar.rotation.y = -0.18;
    animGroup.add(soapBar);
    soapGeo.dispose();

    // Right: Fallen jagged glass shard beneath the mirror's missing upper-right corner
    const fallenShardGeo = makeBeveledExtrude([
      [-0.042 * S, -0.022 * S], [0.038 * S, -0.030 * S],
      [0.048 * S, 0.018 * S], [-0.012 * S, 0.032 * S]
    ], 0.006 * S, 0.0015 * S, { axis: 'y', bevelSegments: 1 });
    const fallenShard = markNamedPart(makeMesh('shelf_fallen_glass_shard', fallenShardGeo, matGlassShard));
    fallenShard.position.set(L.shelfW * 0.28, L.shelfY + 0.016 * S, L.shelfD * 0.50);
    fallenShard.rotation.y = 0.42;
    animGroup.add(fallenShard);
    fallenShardGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, shelfLowerY + 0.06 * S, L.cabCenterZ + 0.01 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, hasVanityShelf ? L.shelfY + 0.014 * S : shelfUpperY + 0.01 * S, hasVanityShelf ? L.shelfD * 0.5 : L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.cabH * 0.5 + 0.002 * S, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_mirror_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorLOffset, {
    name: 'col_mirror_door',
    type: 'box',
    parentNode: doorLOffset,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}