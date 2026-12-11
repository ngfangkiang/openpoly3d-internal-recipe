// Asset: brick_baker_oven | Pack: medieval_kingdom | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'brick_baker_oven',
  name: 'Brick Baker Oven',
  pack: 'medieval_kingdom',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'heatable_surface', 'cooker_appliance', 'light_source'],
  sceneTags: ['medieval', 'kitchen', 'bakery', 'oven', 'furnace', 'cooking', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    internal_fire_socket: 'Inside oven cavity for flame VFX or cooking utensils',
    top_chimney_socket: 'Top of chimney exhaust for smoke particles',
    baker_side_holder: 'Side rack for holding a pizza peel or shovel'
  },
  parameters: {
    stoneColorway: {
      type: 'select',
      group: 'style',
      default: 'terracotta_clay',
      options: ['terracotta_clay', 'gray_cobble', 'royal_sandstone']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ovenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.90,
      max: 1.40,
      step: 0.05
    },
    hasChimney: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rustic Baker Oven',
      values: { stoneColorway: 'terracotta_clay', accentColor: '', ovenWidth: 1.10, hasChimney: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Tabletop Oven',
      values: { stoneColorway: 'gray_cobble', accentColor: '', ovenWidth: 0.90, hasChimney: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Royal Hearth',
      values: { stoneColorway: 'royal_sandstone', accentColor: '', ovenWidth: 1.40, hasChimney: true, openAmount: 0.8, nightMode: true, scale: 1.25 }
    },
    night_or_state: {
      label: 'Glowing Midnight Hearth',
      values: { stoneColorway: 'terracotta_clay', accentColor: '#FF6D00', ovenWidth: 1.15, hasChimney: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Ash Hearth (Open)',
      values: { stoneColorway: 'gray_cobble', accentColor: '#FFA726', ovenWidth: 1.30, hasChimney: true, openAmount: 1.0, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'bakers_wooden_peel',
    'rustic_bread_loaf',
    'firewood_stack_small',
    'kitchen_stone_hearth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const stoneColorway = pick(options.stoneColorway, ['terracotta_clay', 'gray_cobble', 'royal_sandstone'], 'terracotta_clay');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ovenWidth = clamp(options.ovenWidth, 0.90, 1.40, 1.10);
  const hasChimney = options.hasChimney !== undefined ? Boolean(options.hasChimney) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    stoneColorway, accentColor, ovenWidth, hasChimney, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    terracotta_clay: { stone: '#A25A3F', brick: '#8E3F24', iron: '#3E3735', glow: '#FF6D00', mortar: '#D1C4B9' },
    gray_cobble:     { stone: '#6D747A', brick: '#545B60', iron: '#2A2B2D', glow: '#FF8F00', mortar: '#A3ADB5' },
    royal_sandstone: { stone: '#D6C097', brick: '#BC9F75', iron: '#4C423B', glow: '#FFAB40', mortar: '#F4ECE1' }
  };
  const pal = PALETTES[stoneColorway] || PALETTES.terracotta_clay;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = ovenWidth * S;
  const baseH = 0.65 * S;
  const baseD = 0.95 * S;
  const archH = 0.55 * S;
  const chimneyH = 0.48 * S;
  const doorHingeY = baseH + 0.08 * S;
  const doorHingeX = -baseW * 0.28;
  const L = strictLayout({ S, baseW, baseH, baseD, archH, chimneyH, doorHingeY, doorHingeX });

  // Materials definition
  const matStone = makeMat('mat_oven_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matBrick = makeMat('mat_oven_brick', 'stone_mineral', { color: pal.brick, roughness: 0.92, metalness: 0.01 });
  const matIron = makeMat('mat_oven_iron', 'metal_hardware', { color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82 });
  const matMortar = makeMat('mat_oven_mortar', 'stone_mineral', { color: pal.mortar, roughness: 0.90, metalness: 0.01 });
  const matGlow = makeMat('mat_oven_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.stoneColorway] || PALETTES.terracotta_clay;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_oven_stone) matByName.mat_oven_stone.color.set(p.stone);
    if (matByName.mat_oven_brick) matByName.mat_oven_brick.color.set(p.brick);
    if (matByName.mat_oven_iron) matByName.mat_oven_iron.color.set(p.iron);
    if (matByName.mat_oven_mortar) matByName.mat_oven_mortar.color.set(p.mortar);
    if (matByName.mat_oven_glow) {
      matByName.mat_oven_glow.color.set(gHex);
      setDayEmissive(matByName.mat_oven_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_oven_glow, gHex, 1.85);
    }
  });

  // Base Pedestal/Plinth (Hollow Wood Storage underneath)
  const pedestalGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.08 * S, L.baseH * 0.70, 0.14 * S, { upAxis: '+y' });
  const pedestalMesh = markNamedPart(makeMesh('oven_pedestal', pedestalGeo, matStone));
  pedestalMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  // Decorative logs stacked in the base niche
  const logGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.08 * S, 0.08 * S, L.baseD * 0.78, 0.02 * S, 1, 3.0));
  const logEndGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.01 * S, 6);
  logEndGeo.rotateX(Math.PI / 2);

  const logCoords = [
    [-0.15, 0.08, -0.05], [0.15, 0.08, -0.05],
    [0.0, 0.08, 0.05], [-0.08, 0.16, 0.0], [0.08, 0.16, 0.0]
  ];
  logCoords.forEach(([lx, ly, lz], idx) => {
    const logGroup = new THREE.Group();
    logGroup.position.set(lx * L.baseW, ly * S, lz * S);
    
    const logTrunk = makeMesh(`oven_log_${idx}`, logGeo, matStone); // Warm wood shade using stone base or default wood
    const logEndF = makeMesh(`oven_log_end_f_${idx}`, logEndGeo, matMortar);
    logEndF.position.set(0, 0, L.baseD * 0.39);
    
    logGroup.add(logTrunk, logEndF);
    animGroup.add(logGroup);
  });
  logGeo.dispose(); logEndGeo.dispose();

  // Dome/Arch of Oven Cavity (Thick brick dome with hollow center)
  const domeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.archH, L.baseD * 0.94, 0.06 * S, 1, 3.2));
  const domeMesh = markNamedPart(makeMesh('oven_dome', domeGeo, matBrick));
  domeMesh.position.set(0, L.baseH + L.archH * 0.5, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // Oven Door Arch Trim (Asymmetric Brick lining)
  const archBrickW = 0.12 * S;
  const archBrickH = 0.08 * S;
  const archOuterGeo = bakeConvexEdgeHighlight(makeRoundedBox(archBrickW, archBrickH, 0.04 * S, 0.012 * S, 1, 3.0));
  
  for (let angle = 0; angle <= Math.PI; angle += Math.PI / 8) {
    const bx = Math.cos(angle) * (L.baseW * 0.35);
    const by = Math.sin(angle) * (L.archH * 0.65) + (L.baseH + 0.06 * S);
    const brickTrim = makeMesh(`arch_trim_brick_${Math.round(angle * 100)}`, archOuterGeo, matBrick);
    brickTrim.position.set(bx, by, L.baseD * 0.46);
    brickTrim.rotation.z = angle + Math.PI / 2;
    animGroup.add(brickTrim);
  }
  archOuterGeo.dispose();

  // Internal Oven Cavity Glow (Backwall fiery emissive core)
  const interiorGlowGeo = makeSmoothBlob(L.baseW * 0.28, {
    wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.2, scaleY: 0.5, scaleZ: 0.3, seed: 12
  });
  const cavityGlow = markNamedPart(makeMesh('oven_cavity_glow', interiorGlowGeo, matGlow, false));
  cavityGlow.position.set(0, L.baseH + L.archH * 0.32, -L.baseD * 0.18);
  animGroup.add(cavityGlow);
  interiorGlowGeo.dispose();

  // Asymmetric Brick Details (Popping out slightly from stone dome)
  const popBrickGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.07 * S, 0.06 * S, 0.008 * S, 1, 3.0));
  const popBrickCoords = [
    [-L.baseW * 0.44, L.baseH + L.archH * 0.45, L.baseD * 0.25, 0.15],
    [L.baseW * 0.42, L.baseH + L.archH * 0.68, -L.baseD * 0.10, -0.22],
    [-L.baseW * 0.32, L.baseH + L.archH * 0.85, -L.baseD * 0.20, 0.05],
    [L.baseW * 0.18, L.baseH + L.archH * 0.88, L.baseD * 0.32, 0.35]
  ];
  popBrickCoords.forEach(([px, py, pz, prot], idx) => {
    const popBrick = makeMesh(`oven_pop_brick_${idx}`, popBrickGeo, matBrick);
    popBrick.position.set(px, py, pz);
    popBrick.rotation.y = prot;
    animGroup.add(popBrick);
  });
  popBrickGeo.dispose();

  // Optional Chimney Assembly
  if (hasChimney) {
    const chimneyBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.24 * S, 0.02 * S, 1, 3.0));
    const chimneyBase = makeMesh('oven_chimney_base', chimneyBaseGeo, matStone);
    chimneyBase.position.set(0, L.baseH + L.archH + 0.06 * S, -L.baseD * 0.24);
    animGroup.add(chimneyBase);
    chimneyBaseGeo.dispose();

    const chimneyShaftGeo = makeRecessedPanel(0.18 * S, L.chimneyH, 0.18 * S, 0.03 * S, L.chimneyH * 0.85, 0.02 * S, { upAxis: '+y' });
    const chimneyShaft = markNamedPart(makeMesh('oven_chimney_shaft', chimneyShaftGeo, matBrick));
    chimneyShaft.position.set(0, L.baseH + L.archH + 0.12 * S + L.chimneyH * 0.5, -L.baseD * 0.24);
    animGroup.add(chimneyShaft);
    chimneyShaftGeo.dispose();

    const chimneyCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.26 * S, 0.06 * S, 0.26 * S, 0.015 * S, 1, 3.0));
    const chimneyCap = makeMesh('oven_chimney_cap', chimneyCapGeo, matIron);
    chimneyCap.position.set(0, L.baseH + L.archH + 0.12 * S + L.chimneyH + 0.03 * S, -L.baseD * 0.24);
    animGroup.add(chimneyCap);
    chimneyCapGeo.dispose();
  }

  // Hinged Oven Door System (Hinge mechanism)
  const doorPivot = markNamedPart(mountPivotAtLocal('door_pivot', animGroup, [L.doorHingeX, L.doorHingeY, L.baseD * 0.48], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 115] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, openAmount * 1.65, 0] });

  // Main Heavy Iron Frame / Door
  const doorW = L.baseW * 0.56;
  const doorH = L.archH * 0.58;
  const doorThick = 0.024 * S;
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorH, doorThick, 0.015 * S, 1, 3.0));
  const doorMesh = markNamedPart(makeMesh('oven_door', doorGeo, matIron));
  // Place door offset relative to pivot hinge
  doorMesh.position.set(-L.doorHingeX, 0, 0);
  doorOffset.add(doorMesh);
  doorGeo.dispose();

  // Iron Handle on Door
  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.16 * S, 0.024 * S, 0.008 * S, 1, 3.0));
  const doorHandle = makeMesh('oven_door_handle', handleGeo, matIron);
  doorHandle.position.set(-L.doorHingeX + (doorW * 0.34), 0, doorThick);
  doorOffset.add(doorHandle);
  handleGeo.dispose();

  // Vent sliders on the door for texture and depth
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.016 * S, 0.008 * S, 0.004 * S, 1, 3.0));
  for (const vy of [-0.06 * S, 0, 0.06 * S]) {
    const vent = makeMesh(`oven_door_vent_${vy}`, ventGeo, matIron);
    vent.position.set(-L.doorHingeX, vy, doorThick * 0.6);
    doorOffset.add(vent);
  }
  ventGeo.dispose();

  // Sockets Setup
  addSocket('internal_fire_socket', animGroup, [0, L.baseH + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  if (hasChimney) {
    addSocket('top_chimney_socket', animGroup, [0, L.baseH + L.archH + 0.12 * S + L.chimneyH + 0.06 * S, -L.baseD * 0.24], [0, 0, 0], {
      accepts: ['vfx_status']
    });
  }
  addSocket('baker_side_holder', animGroup, [L.baseW * 0.52, L.baseH * 1.1, 0], [0, 0, Math.PI / 6], {
    accepts: ['prop_small']
  });

  // Auto Collider for Physics
  addAutoCollider(animGroup, {
    name: 'col_oven_body',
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