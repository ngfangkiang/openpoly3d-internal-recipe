// Asset: wooden_wheelbarrow | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Cozy artisan vinyl_chibi wooden wheelbarrow with rotating spoked front wheel, flared planked hopper, and modular cargo.

export const meta = {
  id: 'wooden_wheelbarrow',
  name: 'Wooden Wheelbarrow',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'pushable_cart', 'cargo_container', 'customizable_colorway'],
  sceneTags: ['wheelbarrow', 'wooden', 'farm', 'garden', 'crafting', 'cart', 'prop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    cargo_bed: 'Inside the flared wooden hopper for soil, crops, firewood, or ore loads',
    handle_l: 'Left turned wooden handle grip for pushing or hanging small tools',
    handle_r: 'Right turned wooden handle grip for pushing or hanging small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_oak',
      options: ['warm_oak', 'weathered_pine', 'dark_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.78,
      step: 0.04
    },
    cargoType: {
      type: 'select',
      group: 'structure',
      default: 'harvest_soil',
      options: ['empty', 'harvest_soil', 'firewood_logs']
    },
    hasLanternHook: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Farm Wheelbarrow',
      values: {
        colorway: 'warm_oak',
        accentColor: '',
        trayWidth: 0.62,
        cargoType: 'harvest_soil',
        hasLanternHook: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Empty Barrow',
      values: {
        colorway: 'weathered_pine',
        accentColor: '',
        trayWidth: 0.48,
        cargoType: 'empty',
        hasLanternHook: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Heavy Timber Hauler',
      values: {
        colorway: 'dark_walnut',
        accentColor: '',
        trayWidth: 0.78,
        cargoType: 'firewood_logs',
        hasLanternHook: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Twilight Lantern Barrow',
      values: {
        colorway: 'dark_walnut',
        accentColor: '#FF9E2C',
        trayWidth: 0.66,
        cargoType: 'harvest_soil',
        hasLanternHook: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Wide Firewood Cart',
      values: {
        colorway: 'weathered_pine',
        accentColor: '#56A846',
        trayWidth: 0.74,
        cargoType: 'firewood_logs',
        hasLanternHook: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'wooden_garden_crate',
    'rustic_watering_can',
    'farm_hay_bale_stack',
    'blacksmith_firewood_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_oak', 'weathered_pine', 'dark_walnut'], 'warm_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayWidth = clamp(options.trayWidth, 0.48, 0.78, 0.62);
  const cargoType = pick(options.cargoType, ['empty', 'harvest_soil', 'firewood_logs'], 'harvest_soil');
  const hasLanternHook = options.hasLanternHook !== undefined ? Boolean(options.hasLanternHook) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayWidth, cargoType, hasLanternHook, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_oak: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      iron: '#3A414A',
      brass: '#D4A24C',
      leather: '#5A3A22',
      soil: '#4A3728',
      crop: '#E8832A',
      leaf: '#56A846',
      glow: '#FF9E2C'
    },
    weathered_pine: {
      wood: '#B79263',
      woodDark: '#7F623E',
      iron: '#4A525C',
      brass: '#C99B49',
      leather: '#6B492E',
      soil: '#544232',
      crop: '#E59D32',
      leaf: '#62AF4F',
      glow: '#FFB347'
    },
    dark_walnut: {
      wood: '#68442B',
      woodDark: '#472D1C',
      iron: '#2F353E',
      brass: '#E2B454',
      leather: '#432919',
      soil: '#3D2E22',
      crop: '#D96B27',
      leaf: '#3B8C5A',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_oak;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.21 * S;
  const wheelW = 0.068 * S;
  const wheelZ = 0.56 * S;
  const wheelY = rWheel;
  const rHub = 0.048 * S;
  const hubHalfW = 0.066 * S;

  const trayTopW = trayWidth * S;
  const trayBotW = trayTopW * 0.72;
  const trayBotLen = 0.56 * S;
  const trayTopLen = 0.74 * S;
  const trayH = 0.28 * S;
  const trayBotY = 0.34 * S;
  const trayCenterZ = 0.01 * S;
  const wallThick = 0.028 * S;

  const shaftFrontX = 0.112 * S;
  const shaftRearX = trayTopW * 0.38;
  const shaftFrontZ = wheelZ + 0.055 * S;
  const shaftRearZ = -0.78 * S;
  const shaftFrontY = wheelY + 0.028 * S;
  const shaftRearY = 0.52 * S;

  const legTopZ = -0.22 * S;
  const legBotZ = -0.26 * S;
  const legFootH = 0.024 * S;
  const legBotX = trayBotW * 0.44;
  const rLog = 0.056 * S;
  const rLantern = 0.058 * S;

  const L = strictLayout({
    S, rWheel, wheelW, wheelZ, wheelY, rHub, hubHalfW,
    trayTopW, trayBotW, trayBotLen, trayTopLen, trayH, trayBotY, trayCenterZ, wallThick,
    shaftFrontX, shaftRearX, shaftFrontZ, shaftRearZ, shaftFrontY, shaftRearY,
    legTopZ, legBotZ, legFootH, legBotX, rLog, rLantern,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matWood = makeMat('mat_barrow_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_barrow_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_barrow_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_barrow_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_barrow_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microKind: 'leather'
  });
  const matSoil = makeMat('mat_barrow_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.0, microKind: 'stone'
  });
  const matCrop = makeMat('mat_barrow_crop', 'primary_surface', {
    color: pal.crop, roughness: 0.44, metalness: 0.02
  });
  const matLeaf = makeMat('mat_barrow_leaf', 'secondary_trim', {
    color: pal.leaf, roughness: 0.56, metalness: 0.02
  });
  const matGlass = makeMat('mat_barrow_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_barrow_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrow_wood) matByName.mat_barrow_wood.color.set(p.wood);
    if (matByName.mat_barrow_wood_dark) matByName.mat_barrow_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrow_iron) matByName.mat_barrow_iron.color.set(p.iron);
    if (matByName.mat_barrow_brass) matByName.mat_barrow_brass.color.set(p.brass);
    if (matByName.mat_barrow_leather) matByName.mat_barrow_leather.color.set(p.leather);
    if (matByName.mat_barrow_soil) matByName.mat_barrow_soil.color.set(p.soil);
    if (matByName.mat_barrow_crop) matByName.mat_barrow_crop.color.set(p.crop);
    if (matByName.mat_barrow_leaf) matByName.mat_barrow_leaf.color.set(p.leaf);
    if (matByName.mat_barrow_glow) {
      matByName.mat_barrow_glow.color.set(gHex);
      setDayEmissive(matByName.mat_barrow_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_barrow_glow, gHex, 1.65);
    }
  });

  const evalShaftAtZ = (zVal, side) => {
    const t = Math.max(0, Math.min(1, (L.shaftFrontZ - zVal) / (L.shaftFrontZ - L.shaftRearZ)));
    const x = side * (L.shaftFrontX + (L.shaftRearX - L.shaftFrontX) * Math.pow(t, 0.85));
    const y = L.shaftFrontY + (L.shaftRearY - L.shaftFrontY) * Math.pow(t, 0.92);
    return [x, y, zVal];
  };

  // --- 1. Front Spoked Wheel Assembly (Autonomous Rotary Pivot) ---
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', animGroup, [0, L.wheelY, L.wheelZ], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const halfTireW = L.wheelW * 0.5;
  const rTireIn = L.rWheel - 0.014 * S;
  const ironTireGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rTireIn, -halfTireW],
    [L.rWheel, -halfTireW * 0.92],
    [L.rWheel, halfTireW * 0.92],
    [rTireIn, halfTireW],
    [rTireIn, -halfTireW]
  ], 24));
  const ironTireMesh = markNamedPart(makeMesh('wheel_iron_tire', ironTireGeo, matIron));
  ironTireMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(ironTireMesh);
  ironTireGeo.dispose();

  const halfRimW = L.wheelW * 0.42;
  const rFelloeIn = L.rWheel - 0.052 * S;
  const woodRimGeo = makeLatheProfile([
    [rFelloeIn, -halfRimW],
    [rTireIn + 0.003 * S, -halfRimW],
    [rTireIn + 0.003 * S, halfRimW],
    [rFelloeIn, halfRimW],
    [rFelloeIn, -halfRimW]
  ], 24);
  const woodRimMesh = markNamedPart(makeMesh('wheel_wood_rim', woodRimGeo, matWood));
  woodRimMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(woodRimMesh);
  woodRimGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -L.hubHalfW],
    [L.rHub * 0.72, -L.hubHalfW],
    [L.rHub * 0.82, -L.hubHalfW * 0.65],
    [L.rHub, -L.hubHalfW * 0.25],
    [L.rHub, L.hubHalfW * 0.25],
    [L.rHub * 0.82, L.hubHalfW * 0.65],
    [L.rHub * 0.72, L.hubHalfW],
    [0, L.hubHalfW]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('wheel_wood_hub', hubGeo, matWoodDark));
  hubMesh.rotation.z = Math.PI * 0.5;
  wheelPivot.add(hubMesh);
  hubGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rHub * 0.70, -0.011 * S],
    [L.rHub * 0.86, -0.009 * S],
    [L.rHub * 0.86, 0.009 * S],
    [L.rHub * 0.70, 0.011 * S],
    [L.rHub * 0.70, -0.011 * S]
  ], 14);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const collar = makeMesh(`wheel_hub_collar_${sideTag}`, collarGeo, matIron);
    collar.rotation.z = Math.PI * 0.5;
    collar.position.set(sx * (L.hubHalfW * 0.74), 0, 0);
    wheelPivot.add(collar);
  }
  collarGeo.dispose();

  const spokeCount = 8;
  const rSpokeEnd = rFelloeIn + 0.012 * S;
  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2;
    makeStrutBetween(
      `wheel_spoke_${i + 1}`,
      [0, Math.cos(ang) * (L.rHub * 0.55), Math.sin(ang) * (L.rHub * 0.55)],
      [0, Math.cos(ang) * rSpokeEnd, Math.sin(ang) * rSpokeEnd],
      [0.013 * S, 0.010 * S],
      matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: wheelPivot }
    );
  }

  // Stationary steel axle bridging wheel hub to both front shaft forks
  makeStrutBetween(
    'wheel_axle_shaft',
    [-L.shaftFrontX - 0.025 * S, L.wheelY, L.wheelZ],
    [L.shaftFrontX + 0.025 * S, L.wheelY, L.wheelZ],
    0.014 * S,
    matIron,
    { embed: 0.008 * S, radialSeg: 10, parent: animGroup }
  );

  // --- 2. Twin Long Wooden Shafts, Grips, Axle Brackets & Support Legs ---
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.064 * S, 0.008 * S, 2, 2.5));
  const gripCapGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.024 * S, -0.015 * S],
    [0.026 * S, 0],
    [0.021 * S, 0.018 * S],
    [0, 0.022 * S]
  ], 12);
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.legFootH, 0.11 * S, 0.007 * S, 2, 2.6));

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const shaftPts = [
      evalShaftAtZ(L.shaftFrontZ, sx),
      evalShaftAtZ(L.wheelZ - 0.08 * S, sx),
      evalShaftAtZ(L.trayCenterZ, sx),
      evalShaftAtZ(L.legTopZ - 0.08 * S, sx),
      evalShaftAtZ(L.shaftRearZ, sx)
    ];
    const shaftGeo = makeTaperedTube(shaftPts, [0.024 * S, 0.027 * S, 0.029 * S, 0.027 * S, 0.021 * S], 20, 8, {
      profile: 'rect', aspect: 1.18, squareness: 0.55, capEnds: true
    });
    const shaftMesh = markNamedPart(makeMesh(`barrow_shaft_${sideTag}`, shaftGeo, matWoodDark));
    animGroup.add(shaftMesh);
    shaftGeo.dispose();

    // Axle pillow-block bracket under front shaft
    const frontShaftPos = evalShaftAtZ(L.wheelZ, sx);
    const axleBracket = makeMesh(`axle_bracket_${sideTag}`, bracketGeo, matIron);
    axleBracket.position.set(frontShaftPos[0], L.wheelY + 0.008 * S, L.wheelZ);
    animGroup.add(axleBracket);

    // Ergonomic leather grip sleeve + brass end ferrule near rear handle
    const gripStart = evalShaftAtZ(L.shaftRearZ + 0.19 * S, sx);
    const gripEnd = evalShaftAtZ(L.shaftRearZ + 0.02 * S, sx);
    const gripGeo = makeTaperedTube([gripStart, gripEnd], [0.026 * S, 0.025 * S], 10, 10, {
      profile: 'round', capEnds: true
    });
    const gripMesh = markNamedPart(makeMesh(`handle_grip_${sideTag}`, gripGeo, matLeather));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const rearEnd = evalShaftAtZ(L.shaftRearZ, sx);
    const gripCap = makeMesh(`handle_cap_${sideTag}`, gripCapGeo, matBrass);
    gripCap.rotation.x = Math.PI * 0.5;
    gripCap.position.set(rearEnd[0], rearEnd[1], rearEnd[2] - 0.008 * S);
    animGroup.add(gripCap);

    // Rear wooden support leg + iron floor skid shoe (bottom strictly at y = 0)
    const legTop = evalShaftAtZ(L.legTopZ, sx);
    const legBot = [sx * L.legBotX, L.legFootH * 0.8, L.legBotZ];
    makeStrutBetween(`support_leg_${sideTag}`, legTop, legBot, [0.024 * S, 0.021 * S], matWoodDark, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const skid = markNamedPart(makeMesh(`leg_skid_${sideTag}`, skidGeo, matIron));
    skid.position.set(sx * L.legBotX, L.legFootH * 0.5, L.legBotZ);
    animGroup.add(skid);

    // Diagonal knee-brace from lower leg forward to shaft
    const braceShaftPt = evalShaftAtZ(L.legTopZ + 0.22 * S, sx);
    const braceLegPt = [
      legBot[0] + (legTop[0] - legBot[0]) * 0.42,
      legBot[1] + (legTop[1] - legBot[1]) * 0.42,
      legBot[2] + (legTop[2] - legBot[2]) * 0.42
    ];
    makeStrutBetween(`leg_brace_${sideTag}`, braceLegPt, braceShaftPt, 0.013 * S, matIron, {
      embed: 0.014 * S, radialSeg: 6, parent: animGroup
    });
  }
  bracketGeo.dispose();
  gripCapGeo.dispose();
  skidGeo.dispose();

  // Horizontal cross-stretcher between rear legs + 2 under-tray chassis crossbars
  makeStrutBetween(
    'leg_crossbar',
    [-L.legBotX, 0.14 * S, L.legBotZ + 0.015 * S],
    [L.legBotX, 0.14 * S, L.legBotZ + 0.015 * S],
    0.016 * S,
    matWoodDark,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  for (const [idx, cz] of [[1, 0.20 * S], [2, -0.16 * S]]) {
    const pL = evalShaftAtZ(cz, 1);
    const pR = evalShaftAtZ(cz, -1);
    makeStrutBetween(`chassis_crossbar_${idx}`, [pR[0], pR[1] + 0.012 * S, cz], [pL[0], pL[1] + 0.012 * S, cz], 0.018 * S, matWoodDark, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }

  // --- 3. Flared Hollow Wooden Hopper (5-Wall Planked Basin) ---
  const trayGroup = animGroup;
  const botHalfW = L.trayBotW * 0.5;
  const topHalfW = L.trayTopW * 0.5;
  const botHalfL = L.trayBotLen * 0.5;
  const topHalfL = L.trayTopLen * 0.5;
  const zFrontBot = L.trayCenterZ + botHalfL;
  const zRearBot = L.trayCenterZ - botHalfL;
  const zFrontTop = L.trayCenterZ + topHalfL + 0.04 * S;
  const zRearTop = L.trayCenterZ - topHalfL + 0.02 * S;
  const trayTopY = L.trayBotY + L.trayH;

  // Floor planks (3 chunky planks with subtle seam spacing)
  const floorPlankCount = 3;
  const plankW = (L.trayBotW - 0.012 * S) / floorPlankCount;
  const floorPlankGeo = makeRoundedBox(plankW - 0.005 * S, L.wallThick, L.trayBotLen + 0.01 * S, 0.006 * S, 2, L.smoothness);
  for (let i = 0; i < floorPlankCount; i++) {
    const px = -botHalfW + plankW * (i + 0.5) + 0.006 * S;
    const plank = makeMesh(`tray_floor_plank_${i + 1}`, floorPlankGeo, i === 1 ? matWood : matWoodDark);
    plank.position.set(px, L.trayBotY, L.trayCenterZ);
    plank.rotation.z = (rand() - 0.5) * 0.022;
    trayGroup.add(plank);
  }
  floorPlankGeo.dispose();

  // Front sloped trapezoid board (+Z)
  const frontDz = zFrontTop - zFrontBot;
  const frontSlantH = Math.hypot(L.trayH, frontDz);
  const frontTiltX = Math.atan2(frontDz, L.trayH);
  const frontBoardGeo = makeBeveledExtrude([
    [-botHalfW, 0],
    [botHalfW, 0],
    [topHalfW, frontSlantH],
    [-topHalfW, frontSlantH]
  ], L.wallThick, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const frontBoard = markNamedPart(makeMesh('tray_wall_front', frontBoardGeo, matWood));
  frontBoard.position.set(0, L.trayBotY, zFrontBot);
  frontBoard.rotation.x = frontTiltX;
  trayGroup.add(frontBoard);
  frontBoardGeo.dispose();

  // Rear sloped trapezoid board (-Z)
  const rearDz = zRearBot - zRearTop;
  const rearSlantH = Math.hypot(L.trayH, rearDz);
  const rearTiltX = -Math.atan2(rearDz, L.trayH);
  const rearBoardGeo = makeBeveledExtrude([
    [-botHalfW, 0],
    [botHalfW, 0],
    [topHalfW, rearSlantH],
    [-topHalfW, rearSlantH]
  ], L.wallThick, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 });
  const rearBoard = markNamedPart(makeMesh('tray_wall_rear', rearBoardGeo, matWood));
  rearBoard.position.set(0, L.trayBotY, zRearBot);
  rearBoard.rotation.x = rearTiltX;
  trayGroup.add(rearBoard);
  rearBoardGeo.dispose();

  // Left & Right flared trapezoidal side boards (±X)
  const sideDx = topHalfW - botHalfW;
  const sideSlantH = Math.hypot(L.trayH, sideDx);
  const sideTiltZ = Math.atan2(sideDx, L.trayH);
  const sideBoardGeo = makeBeveledExtrude([
    [zRearBot - L.trayCenterZ, 0],
    [zFrontBot - L.trayCenterZ, 0],
    [zFrontTop - L.trayCenterZ, sideSlantH],
    [zRearTop - L.trayCenterZ, sideSlantH]
  ], L.wallThick, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 2 });
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sideBoard = markNamedPart(makeMesh(`tray_wall_${sideTag}`, sideBoardGeo, matWood));
    sideBoard.position.set(sx * botHalfW, L.trayBotY, L.trayCenterZ);
    sideBoard.rotation.z = -sx * sideTiltZ;
    trayGroup.add(sideBoard);

    // Front iron support strut bridging front shaft to upper front hopper corner
    const frontShaftAnchor = evalShaftAtZ(L.wheelZ - 0.10 * S, sx);
    makeStrutBetween(
      `front_hopper_brace_${sideTag}`,
      frontShaftAnchor,
      [sx * (topHalfW * 0.86), trayTopY - 0.04 * S, zFrontTop - 0.03 * S],
      0.011 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }
  sideBoardGeo.dispose();

  // Chunky wooden top rim rails capping all 4 walls
  const cornerFL = [topHalfW, trayTopY, zFrontTop];
  const cornerFR = [-topHalfW, trayTopY, zFrontTop];
  const cornerRL = [topHalfW, trayTopY, zRearTop];
  const cornerRR = [-topHalfW, trayTopY, zRearTop];
  makeStrutBetween('tray_rim_front', cornerFR, cornerFL, 0.022 * S, matWoodDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('tray_rim_rear', cornerRR, cornerRL, 0.022 * S, matWoodDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('tray_rim_l', cornerRL, cornerFL, 0.022 * S, matWoodDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('tray_rim_r', cornerRR, cornerFR, 0.022 * S, matWoodDark, { embed: 0.012 * S, radialSeg: 8, parent: animGroup });

  // Forged iron corner brackets + 1.5x domed brass rivets at all 4 upper corners
  const cornerCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.056 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const corners = [
    ['fl', cornerFL, 1, 1],
    ['fr', cornerFR, -1, 1],
    ['rl', cornerRL, 1, -1],
    ['rr', cornerRR, -1, -1]
  ];
  for (const [tag, pos, sx, sz] of corners) {
    const cap = makeMesh(`tray_corner_bracket_${tag}`, cornerCapGeo, matIron);
    cap.position.set(pos[0], pos[1] - 0.014 * S, pos[2]);
    animGroup.add(cap);

    const rivet = makeMesh(`tray_corner_rivet_${tag}`, rivetGeo, matBrass);
    rivet.position.set(pos[0] + sx * 0.024 * S, pos[1] - 0.014 * S, pos[2] + sz * 0.022 * S);
    animGroup.add(rivet);
  }
  cornerCapGeo.dispose();
  rivetGeo.dispose();

  // Rear 256x128 wooden maker plaque decal (details back_34 view)
  const matRearCrest = makeCanvasDecal('mat_barrow_rear_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4A2F1B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DEB3';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FARM CRAFT', w * 0.5, h * 0.42, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NO. 04', w * 0.5, h * 0.74, w - 60);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.14 });
  mountSurfaceDecal('tray_rear_plaque', rearBoard, matRearCrest, [L.trayBotW * 0.48, L.trayH * 0.42], {
    face: '-z',
    offsetUV: [0, 0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // --- 4. Hero Asymmetry: Right-Shaft Hand Trowel + Optional Left-Front Brass Lantern ---
  const trowelShaftPt = evalShaftAtZ(-0.46 * S, -1);
  const strapLoopGeo = makeTaperedTube([
    [trowelShaftPt[0] - 0.026 * S, trowelShaftPt[1] + 0.024 * S, trowelShaftPt[2]],
    [trowelShaftPt[0] - 0.042 * S, trowelShaftPt[1], trowelShaftPt[2]],
    [trowelShaftPt[0] - 0.026 * S, trowelShaftPt[1] - 0.028 * S, trowelShaftPt[2]],
    [trowelShaftPt[0] + 0.018 * S, trowelShaftPt[1], trowelShaftPt[2]]
  ], 0.008 * S, 12, 6, { profile: 'strap', closed: true });
  const strapLoop = makeMesh('trowel_leather_loop', strapLoopGeo, matLeather);
  animGroup.add(strapLoop);
  strapLoopGeo.dispose();

  const trowelHandleGeo = makeLatheProfile([
    [0, 0],
    [0.012 * S, 0.01 * S],
    [0.015 * S, 0.055 * S],
    [0.011 * S, 0.105 * S],
    [0, 0.112 * S]
  ], 10);
  const trowelHandle = makeMesh('side_trowel_handle', trowelHandleGeo, matWood);
  trowelHandle.position.set(trowelShaftPt[0] - 0.036 * S, trowelShaftPt[1] - 0.02 * S, trowelShaftPt[2]);
  trowelHandle.rotation.z = 0.14;
  animGroup.add(trowelHandle);
  trowelHandleGeo.dispose();

  const trowelBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.014 * S, 0],
    [0.014 * S, 0],
    [0.028 * S, -0.055 * S],
    [0, -0.115 * S],
    [-0.028 * S, -0.055 * S]
  ], 0.008 * S, 0.002 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const trowelBlade = makeMesh('side_trowel_blade', trowelBladeGeo, matIron);
  trowelBlade.position.set(trowelShaftPt[0] - 0.036 * S, trowelShaftPt[1] - 0.018 * S, trowelShaftPt[2]);
  trowelBlade.rotation.y = Math.PI * 0.5;
  trowelBlade.rotation.x = 0.14;
  animGroup.add(trowelBlade);
  trowelBladeGeo.dispose();

  if (hasLanternHook) {
    const hookBase = [topHalfW + 0.010 * S, trayTopY - 0.01 * S, zFrontTop - 0.03 * S];
    const hookTip = [topHalfW + 0.115 * S, trayTopY + 0.075 * S, zFrontTop + 0.045 * S];
    const hookPts = [
      [hookBase[0] - 0.015 * S, hookBase[1] - 0.02 * S, hookBase[2]],
      [hookBase[0] + 0.035 * S, hookBase[1] + 0.045 * S, hookBase[2] + 0.02 * S],
      [hookBase[0] + 0.085 * S, hookBase[1] + 0.105 * S, hookBase[2] + 0.05 * S],
      hookTip
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.010 * S, 0.009 * S, 0.008 * S, 0.007 * S], 14, 8, { capEnds: true });
    const hookMesh = markNamedPart(makeMesh('lantern_iron_hook', hookGeo, matIron));
    animGroup.add(hookMesh);
    hookGeo.dispose();

    const lanY = hookTip[1] - 0.115 * S;
    const lanX = hookTip[0];
    const lanZ = hookTip[2];

    makeStrutBetween('lantern_bail_link', hookTip, [lanX, lanY + 0.085 * S, lanZ], 0.005 * S, matBrass, {
      embed: 0.006 * S, radialSeg: 6, parent: animGroup
    });

    const capGeo = makeLatheProfile([
      [0, 0.095 * S],
      [L.rLantern * 0.45, 0.085 * S],
      [L.rLantern * 1.15, 0.055 * S],
      [L.rLantern * 0.92, 0.048 * S],
      [0, 0.048 * S]
    ], 12);
    const lanCap = markNamedPart(makeMesh('lantern_brass_cap', capGeo, matBrass));
    lanCap.position.set(lanX, lanY, lanZ);
    animGroup.add(lanCap);
    capGeo.dispose();

    const baseLanGeo = makeLatheProfile([
      [0, -0.068 * S],
      [L.rLantern * 1.05, -0.068 * S],
      [L.rLantern * 0.95, -0.042 * S],
      [0, -0.042 * S]
    ], 12);
    const lanBase = makeMesh('lantern_brass_base', baseLanGeo, matBrass);
    lanBase.position.set(lanX, lanY, lanZ);
    animGroup.add(lanBase);
    baseLanGeo.dispose();

    const glassGeo = makeLatheProfile([
      [0, -0.044 * S],
      [L.rLantern * 0.80, -0.042 * S],
      [L.rLantern * 0.88, 0.004 * S],
      [L.rLantern * 0.80, 0.050 * S],
      [0, 0.050 * S]
    ], 14);
    const lanGlass = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    lanGlass.position.set(lanX, lanY, lanZ);
    animGroup.add(lanGlass);
    glassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.40, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.5, scaleX: 0.82, scaleY: 1.35, scaleZ: 0.82, seed: 3
    });
    const lanFlame = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matGlow, false));
    lanFlame.position.set(lanX, lanY + 0.002 * S, lanZ);
    animGroup.add(lanFlame);
    flameGeo.dispose();
  }

  // --- 5. Structure Knob: Modular Cargo Load ---
  if (cargoType === 'harvest_soil') {
    const moundGeo = makeSmoothBlob(L.trayBotW * 0.42, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2,
      scaleX: 1.12, scaleY: 0.56, scaleZ: (L.trayBotLen / L.trayBotW) * 1.06, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('cargo_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, L.trayBotY + L.trayH * 0.62, L.trayCenterZ + 0.01 * S);
    animGroup.add(soilMound);
    moundGeo.dispose();

    const crops = [
      ['pumpkin_hero', -0.08 * S, L.trayBotY + L.trayH * 1.04, L.trayCenterZ + 0.06 * S, 0.115 * S],
      ['pumpkin_mid', 0.11 * S, L.trayBotY + L.trayH * 0.96, L.trayCenterZ - 0.06 * S, 0.092 * S],
      ['pumpkin_small', 0.09 * S, L.trayBotY + L.trayH * 0.92, L.trayCenterZ + 0.14 * S, 0.074 * S]
    ];
    for (const [cName, cx, cy, cz, cRad] of crops) {
      const pGeo = makeSmoothBlob(cRad, {
        wSeg: 12, hSeg: 8, amp: 0.06, freq: 5.0, scaleX: 1.08, scaleY: 0.82, scaleZ: 1.08, seed: Math.round(cRad * 900)
      });
      const pMesh = markNamedPart(makeMesh(`cargo_${cName}`, pGeo, matCrop));
      pMesh.position.set(cx, cy, cz);
      pMesh.rotation.set((rand() - 0.5) * 0.18, rand() * Math.PI, (rand() - 0.5) * 0.18);
      animGroup.add(pMesh);
      pGeo.dispose();

      const stemGeo = makeTaperedTube([
        [cx, cy + cRad * 0.68, cz],
        [cx + 0.012 * S, cy + cRad * 1.02, cz + 0.008 * S],
        [cx + 0.032 * S, cy + cRad * 1.15, cz + 0.018 * S]
      ], [0.014 * S, 0.010 * S, 0.006 * S], 8, 6, { capEnds: true });
      const stemMesh = makeMesh(`cargo_${cName}_stem`, stemGeo, matLeaf);
      animGroup.add(stemMesh);
      stemGeo.dispose();
    }
  } else if (cargoType === 'firewood_logs') {
    const logLen = L.trayBotLen * 0.96;
    const logGeo = makeLatheProfile([
      [0, -logLen * 0.5],
      [L.rLog * 0.96, -logLen * 0.5],
      [L.rLog, -logLen * 0.2],
      [L.rLog * 0.95, logLen * 0.25],
      [L.rLog * 0.98, logLen * 0.5],
      [0, logLen * 0.5]
    ], 10);
    const yRow1 = L.trayBotY + L.wallThick * 0.5 + L.rLog;
    const yRow2 = yRow1 + L.rLog * Math.sqrt(3);
    const yRow3 = yRow1 + 2 * L.rLog * Math.sqrt(3);
    const logCoords = [
      [-2 * L.rLog, yRow1], [0, yRow1], [2 * L.rLog, yRow1],
      [-L.rLog, yRow2], [L.rLog, yRow2],
      [0, yRow3]
    ];
    for (let i = 0; i < logCoords.length; i++) {
      const [lx, ly] = logCoords[i];
      const logMesh = markNamedPart(makeMesh(`cargo_log_${i + 1}`, logGeo, i % 2 === 0 ? matWoodDark : matWood));
      logMesh.rotation.x = Math.PI * 0.5;
      logMesh.rotation.z = (rand() - 0.5) * 0.05;
      logMesh.position.set(lx, ly, L.trayCenterZ + (rand() - 0.5) * 0.025 * S);
      animGroup.add(logMesh);
    }
    logGeo.dispose();

    const strapPts = [
      [-2.35 * L.rLog, yRow1 - 0.01 * S, L.trayCenterZ],
      [-1.55 * L.rLog, yRow2 + 0.03 * S, L.trayCenterZ],
      [0, yRow3 + L.rLog + 0.012 * S, L.trayCenterZ],
      [1.55 * L.rLog, yRow2 + 0.03 * S, L.trayCenterZ],
      [2.35 * L.rLog, yRow1 - 0.01 * S, L.trayCenterZ],
      [0, yRow1 - L.rLog + 0.008 * S, L.trayCenterZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.012 * S, 18, 6, { profile: 'strap', closed: true });
    const strapMesh = makeMesh('cargo_log_strap', strapGeo, matLeather);
    animGroup.add(strapMesh);
    strapGeo.dispose();
  }

  // --- 6. Standard Sockets & Analytical Colliders ---
  const handlePosL = evalShaftAtZ(L.shaftRearZ + 0.10 * S, 1);
  const handlePosR = evalShaftAtZ(L.shaftRearZ + 0.10 * S, -1);

  addSocket('cargo_bed', animGroup, [0, L.trayBotY + L.trayH * 0.72, L.trayCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('handle_l', animGroup, handlePosL, [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('handle_r', animGroup, handlePosR, [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrow_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wheelPivot, {
    name: 'col_barrow_wheel',
    type: 'sphere',
    parentNode: wheelPivot,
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