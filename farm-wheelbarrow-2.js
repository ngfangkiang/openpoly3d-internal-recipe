// Asset: farm_wheelbarrow | Pack: farm | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama (with rolling wheel_front_pivot)
// Vinyl Chibi Farm Diorama Prop with Flared Planked Tray, Harvest Cargo & Night Lantern

export const meta = {
  id: 'farm_wheelbarrow',
  name: 'Farm Wheelbarrow',
  pack: 'farm',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'cargo_carrier', 'farm_prop', 'customizable_colorway'],
  sceneTags: ['farm', 'wheelbarrow', 'harvest', 'garden', 'wood', 'prop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the wheelbarrow tray bed for crops, soil sacks, or tools',
    top_stack: 'Above the wheelbarrow rim for overflowing harvest bundles or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'barn_oak',
      options: ['barn_oak', 'meadow_sage', 'galvanized_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    trayLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.64,
      max: 0.94,
      step: 0.04
    },
    loadType: {
      type: 'select',
      group: 'structure',
      default: 'harvest_pumpkins',
      options: ['harvest_pumpkins', 'soil_and_tools', 'empty']
    },
    hasSideLantern: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Autumn Harvest Barrow',
      values: { colorway: 'barn_oak', accentColor: '', trayLength: 0.78, loadType: 'harvest_pumpkins', hasSideLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Garden Barrow',
      values: { colorway: 'meadow_sage', accentColor: '', trayLength: 0.64, loadType: 'empty', hasSideLantern: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Festival Harvest',
      values: { colorway: 'barn_oak', accentColor: '#FF8A2B', trayLength: 0.94, loadType: 'harvest_pumpkins', hasSideLantern: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Lantern Dusk Barrow',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', trayLength: 0.82, loadType: 'soil_and_tools', hasSideLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Steel Potting Barrow',
      values: { colorway: 'galvanized_steel', accentColor: '#4BA85C', trayLength: 0.86, loadType: 'soil_and_tools', hasSideLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_farm_fence',
    'stacked_hay_bale',
    'farm_scarecrow_post',
    'rustic_apple_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['barn_oak', 'meadow_sage', 'galvanized_steel'], 'barn_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const trayLength = clamp(options.trayLength, 0.64, 0.94, 0.78);
  const loadType = pick(options.loadType, ['harvest_pumpkins', 'soil_and_tools', 'empty'], 'harvest_pumpkins');
  const hasSideLantern = options.hasSideLantern !== undefined ? Boolean(options.hasSideLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, trayLength, loadType, hasSideLantern, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    barn_oak: {
      tray: '#B84434',
      wood: '#9A683A',
      woodDark: '#684222',
      iron: '#3B424C',
      brass: '#D4A24C',
      grip: '#5A3A22',
      tire: '#2E323A',
      soil: '#523B29',
      pumpkin: '#E87A24',
      leaf: '#4D9640',
      glow: '#FF9E2C'
    },
    meadow_sage: {
      tray: '#4E865B',
      wood: '#A67848',
      woodDark: '#704B28',
      iron: '#434A54',
      brass: '#D8AC56',
      grip: '#6A4428',
      tire: '#32363E',
      soil: '#563F2C',
      pumpkin: '#F0882C',
      leaf: '#3F8848',
      glow: '#FFB340'
    },
    galvanized_steel: {
      tray: '#8B98A6',
      wood: '#8A5D36',
      woodDark: '#5A3B22',
      iron: '#333942',
      brass: '#C99642',
      grip: '#4A3120',
      tire: '#282C34',
      soil: '#4B3626',
      pumpkin: '#E06E22',
      leaf: '#478E42',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.barn_oak;
  const glowHex = resolveHex(accentColor, pal.glow);
  const pumpkinHex = resolveHex(accentColor, pal.pumpkin);

  const S = scaleVal;
  const trayLen = trayLength * S;
  const trayBotW = 0.44 * S;
  const trayTopW = 0.62 * S;
  const trayH = 0.25 * S;
  const wallThick = 0.028 * S;
  const rWheel = 0.19 * S;
  const tireTube = 0.044 * S;
  const rHub = 0.046 * S;
  const rAxle = 0.015 * S;
  const zWheel = trayLen * 0.5 + 0.17 * S;
  const forkHalfW = 0.088 * S;
  const handleLen = 0.44 * S;
  const rRail = 0.024 * S;
  const railFrontY = rWheel + 0.045 * S;
  const railRearY = rWheel + 0.23 * S;
  const zRailFront = zWheel + 0.02 * S;
  const zRailRear = -trayLen * 0.5 - handleLen;
  const zLeg = -trayLen * 0.30;
  const skidH = 0.024 * S;
  const bedY = (railFrontY + railRearY) * 0.5 + rRail * 0.95;
  const trayRimY = bedY + trayH;

  const L = strictLayout({
    S, trayLen, trayBotW, trayTopW, trayH, wallThick,
    rWheel, tireTube, rHub, rAxle, zWheel, forkHalfW,
    handleLen, rRail, railFrontY, railRearY, zRailFront, zRailRear,
    zLeg, skidH, bedY, trayRimY, hasSideLantern
  });

  const isMetalTray = colorway === 'galvanized_steel';
  const matTray = makeMat('mat_barrow_tray', 'primary_surface', {
    color: pal.tray,
    roughness: isMetalTray ? 0.36 : 0.50,
    metalness: isMetalTray ? 0.52 : 0.06,
    hdrMetalness: isMetalTray ? 0.82 : 0.08,
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matWood = makeMat('mat_barrow_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_barrow_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'wood'
  });
  const matIron = makeMat('mat_barrow_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_barrow_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matGrip = makeMat('mat_barrow_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.68,
    metalness: 0.03,
    microKind: 'leather'
  });
  const matTire = makeMat('mat_barrow_tire', 'secondary_trim', {
    color: pal.tire,
    roughness: 0.84,
    metalness: 0.03,
    microKind: 'rubber',
    aoAxis: 'radial_x'
  });
  const matSoil = makeMat('mat_barrow_soil', 'stone_mineral', {
    color: pal.soil,
    roughness: 0.91,
    metalness: 0.0
  });
  const matPumpkin = makeMat('mat_barrow_pumpkin', 'primary_surface', {
    color: pumpkinHex,
    roughness: 0.44,
    metalness: 0.03
  });
  const matLeaf = makeMat('mat_barrow_leaf', 'cloth_accent', {
    color: pal.leaf,
    roughness: 0.62,
    metalness: 0.02
  });
  const matHay = makeMat('mat_barrow_hay', 'cloth_accent', {
    color: '#DFB654',
    roughness: 0.82,
    metalness: 0.01
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2D6',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.5 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.5,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.barn_oak;
    const gHex = rHex(applied.accentColor, p.glow);
    const pHex = rHex(applied.accentColor, p.pumpkin);
    const metalTray = applied.colorway === 'galvanized_steel';
    if (matByName.mat_barrow_tray) {
      matByName.mat_barrow_tray.color.set(p.tray);
      setBasePbr(matByName.mat_barrow_tray, {
        roughness: metalTray ? 0.36 : 0.50,
        metalness: metalTray ? 0.52 : 0.06,
        hdrMetalness: metalTray ? 0.82 : 0.08
      });
    }
    if (matByName.mat_barrow_wood) matByName.mat_barrow_wood.color.set(p.wood);
    if (matByName.mat_barrow_wood_dark) matByName.mat_barrow_wood_dark.color.set(p.woodDark);
    if (matByName.mat_barrow_iron) matByName.mat_barrow_iron.color.set(p.iron);
    if (matByName.mat_barrow_brass) matByName.mat_barrow_brass.color.set(p.brass);
    if (matByName.mat_barrow_grip) matByName.mat_barrow_grip.color.set(p.grip);
    if (matByName.mat_barrow_pumpkin) matByName.mat_barrow_pumpkin.color.set(pHex);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.5);
    }
  });

  const railYAtZ = (z) => {
    const t = (z - L.zRailFront) / (L.zRailRear - L.zRailFront);
    return L.railFrontY + t * (L.railRearY - L.railFrontY);
  };
  const railXAtZ = (z) => {
    const t = (z - L.zRailFront) / (L.zRailRear - L.zRailFront);
    return L.forkHalfW + t * (L.trayBotW * 0.54 - L.forkHalfW);
  };

  // --- 1. Twin Chassis Frame Rails, Cross-Beams & Ergonomic Grips ---
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const railPts = [
      [sx * L.forkHalfW, L.railFrontY, L.zRailFront],
      [sx * railXAtZ(L.trayLen * 0.25), railYAtZ(L.trayLen * 0.25), L.trayLen * 0.25],
      [sx * railXAtZ(-L.trayLen * 0.35), railYAtZ(-L.trayLen * 0.35), -L.trayLen * 0.35],
      [sx * railXAtZ(L.zRailRear), L.railRearY, L.zRailRear]
    ];
    const railGeo = makeTaperedTube(railPts, [L.rRail * 0.92, L.rRail * 1.08, L.rRail * 1.05, L.rRail * 0.88], 14, 10, {
      profile: 'rect',
      squareness: 0.65,
      capEnds: true
    });
    const railMesh = markNamedPart(makeMesh(`chassis_rail_${tag}`, railGeo, matWood));
    animGroup.add(railMesh);
    railGeo.dispose();

    const gripStartZ = L.zRailRear + 0.16 * S;
    const gripPts = [
      [sx * railXAtZ(gripStartZ), railYAtZ(gripStartZ), gripStartZ],
      [sx * railXAtZ(L.zRailRear - 0.02 * S), railYAtZ(L.zRailRear - 0.02 * S), L.zRailRear - 0.02 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, [L.rRail * 1.18, L.rRail * 1.24], 8, 10, { profile: 'round', capEnds: true });
    const gripMesh = markNamedPart(makeMesh(`handle_grip_${tag}`, gripGeo, matGrip));
    animGroup.add(gripMesh);
    gripGeo.dispose();

    const capGeo = new THREE.SphereGeometry(L.rRail * 1.22, 10, 8);
    const capMesh = makeMesh(`handle_cap_${tag}`, capGeo, matBrass);
    capMesh.position.set(sx * railXAtZ(L.zRailRear - 0.02 * S), railYAtZ(L.zRailRear - 0.02 * S), L.zRailRear - 0.025 * S);
    animGroup.add(capMesh);
    capGeo.dispose();

    // Front wheel fork bracket connecting chassis rail to wheel axle
    makeStrutBetween(
      `front_fork_${tag}`,
      [sx * L.forkHalfW, L.railFrontY, L.zWheel],
      [sx * L.forkHalfW, L.rWheel, L.zWheel],
      [0.020 * S, 0.017 * S],
      matIron,
      { parent: animGroup, embed: 0.018 * S, radialSeg: 8 }
    );

    // Axle hub nut
    const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.8));
    const nutMesh = makeMesh(`axle_nut_${tag}`, nutGeo, matBrass);
    nutMesh.position.set(sx * (L.forkHalfW + 0.016 * S), L.rWheel, L.zWheel);
    animGroup.add(nutMesh);
    nutGeo.dispose();

    // Rear support leg + flat ground-contact iron skid shoe
    const legTopX = sx * railXAtZ(L.zLeg);
    const legTopY = railYAtZ(L.zLeg);
    const legBotX = sx * (railXAtZ(L.zLeg) + 0.045 * S);
    const legBotZ = L.zLeg - 0.05 * S;
    makeStrutBetween(
      `rear_leg_${tag}`,
      [legTopX, legTopY, L.zLeg],
      [legBotX, L.skidH * 0.65, legBotZ],
      [0.022 * S, 0.019 * S],
      matWoodDark,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );

    const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.skidH, 0.13 * S, 0.008 * S, 1, 2.6));
    const skidMesh = markNamedPart(makeMesh(`rear_skid_${tag}`, skidGeo, matIron));
    skidMesh.position.set(legBotX, L.skidH * 0.5, legBotZ);
    animGroup.add(skidMesh);
    skidGeo.dispose();

    // Diagonal brace from rear leg to rail
    makeStrutBetween(
      `rear_leg_brace_${tag}`,
      [legBotX * 0.96, legTopY * 0.48, legBotZ + 0.02 * S],
      [sx * railXAtZ(L.zLeg - 0.16 * S), railYAtZ(L.zLeg - 0.16 * S), L.zLeg - 0.16 * S],
      0.012 * S,
      matIron,
      { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
  }

  // Transverse chassis cross-beams under the tray bed + rear leg cross-bar
  for (const [ci, cz] of [[1, L.trayLen * 0.24], [2, -L.trayLen * 0.24]]) {
    const halfSpan = railXAtZ(cz) + 0.02 * S;
    const cy = railYAtZ(cz) + L.rRail * 0.2;
    const beamGeo = makeRoundedBox(halfSpan * 2, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.5);
    const beam = makeMesh(`chassis_crossbeam_${ci}`, beamGeo, matWoodDark);
    beam.position.set(0, cy, cz);
    animGroup.add(beam);
    beamGeo.dispose();
  }

  const rearBarSpan = (railXAtZ(L.zLeg) + 0.03 * S) * 2;
  const rearBarGeo = makeRoundedBox(rearBarSpan, 0.028 * S, 0.032 * S, 0.007 * S, 1, 2.5);
  const rearBar = makeMesh('rear_leg_crossbar', rearBarGeo, matIron);
  rearBar.position.set(0, railYAtZ(L.zLeg) * 0.44, L.zLeg - 0.026 * S);
  animGroup.add(rearBar);
  rearBarGeo.dispose();

  // Front axle rod + curved nose bumper guard
  makeStrutBetween(
    'front_axle_rod',
    [-L.forkHalfW - 0.015 * S, L.rWheel, L.zWheel],
    [L.forkHalfW + 0.015 * S, L.rWheel, L.zWheel],
    L.rAxle,
    matIron,
    { parent: animGroup, embed: 0.01 * S, radialSeg: 10 }
  );

  const bumperPts = [
    [-L.forkHalfW, L.railFrontY, L.zWheel + 0.01 * S],
    [-L.forkHalfW * 0.85, L.railFrontY - 0.02 * S, L.zWheel + L.rWheel + 0.045 * S],
    [0, L.railFrontY - 0.03 * S, L.zWheel + L.rWheel + 0.068 * S],
    [L.forkHalfW * 0.85, L.railFrontY - 0.02 * S, L.zWheel + L.rWheel + 0.045 * S],
    [L.forkHalfW, L.railFrontY, L.zWheel + 0.01 * S]
  ];
  const bumperGeo = makeTaperedTube(bumperPts, 0.015 * S, 14, 8, { profile: 'round', capEnds: true });
  const bumperMesh = markNamedPart(makeMesh('front_tip_bumper', bumperGeo, matIron));
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // --- 2. Articulated Front Wheel (Zeroed Rest Pose Rotary Pivot) ---
  const wheelPivot = markNamedPart(mountPivotAtLocal('wheel_front_pivot', animGroup, [0, L.rWheel, L.zWheel], {
    role: 'wheel_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] }
  }));

  const tireMajorR = L.rWheel - L.tireTube;
  const tireGeo = new THREE.TorusGeometry(tireMajorR, L.tireTube, 12, 24);
  tireGeo.rotateY(Math.PI / 2);
  const tireMesh = markNamedPart(makeMesh('front_wheel_tire', tireGeo, matTire));
  wheelPivot.add(tireMesh);
  tireGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(tireMajorR - L.tireTube * 0.58, L.tireTube * 0.42, 10, 20);
  rimGeo.rotateY(Math.PI / 2);
  const rimMesh = makeMesh('front_wheel_rim', rimGeo, matIron);
  wheelPivot.add(rimMesh);
  rimGeo.dispose();

  const hubGeo = new THREE.CylinderGeometry(L.rHub, L.rHub, 0.082 * S, 12);
  hubGeo.rotateZ(Math.PI / 2);
  const hubMesh = makeMesh('front_wheel_hub', hubGeo, matBrass);
  wheelPivot.add(hubMesh);
  hubGeo.dispose();

  const spokeCount = 6;
  const spokeOuterR = tireMajorR - L.tireTube * 0.45;
  for (let i = 0; i < spokeCount; i++) {
    const ang = (i / spokeCount) * Math.PI * 2;
    const sy = Math.cos(ang) * spokeOuterR;
    const sz = Math.sin(ang) * spokeOuterR;
    makeStrutBetween(
      `front_wheel_spoke_${i + 1}`,
      [0, 0, 0],
      [0, sy, sz],
      [0.011 * S, 0.009 * S],
      matWood,
      { parent: wheelPivot, embed: 0.01 * S, radialSeg: 8 }
    );
  }

  const treadGeo = makeRoundedBox(L.tireTube * 1.35, 0.018 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2;
    const lug = makeMesh(`wheel_tread_lug_${i + 1}`, treadGeo, matTire);
    lug.position.set(0, Math.cos(ang) * (L.rWheel - 0.006 * S), Math.sin(ang) * (L.rWheel - 0.006 * S));
    lug.rotation.x = ang;
    wheelPivot.add(lug);
  }
  treadGeo.dispose();

  // --- 3. Flared Hollow Planked Wheelbarrow Tray ---
  const trayFloorGeo = makeRoundedBox(L.trayBotW, L.wallThick * 1.15, L.trayLen * 0.86, 0.010 * S, 2, 2.4);
  const trayFloor = markNamedPart(makeMesh('tray_bottom_bed', trayFloorGeo, matTray));
  trayFloor.position.set(0, L.bedY, -0.02 * S);
  trayFloor.userData.aoOccluder = false;
  animGroup.add(trayFloor);
  trayFloorGeo.dispose();

  const sideFlareX = (L.trayTopW - L.trayBotW) * 0.5;
  const sideAngle = Math.atan2(sideFlareX, L.trayH);
  const sideSlantH = Math.hypot(sideFlareX, L.trayH) + 0.012 * S;
  const sideMidX = (L.trayBotW + L.trayTopW) * 0.25;
  const sideWallGeo = makeRoundedBox(L.wallThick, sideSlantH, L.trayLen * 0.98, 0.010 * S, 2, 2.4);
  const sideRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallThick * 1.45, 0.032 * S, L.trayLen * 1.04, 0.009 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);

  const sideWallMeshes = {};
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideWall = markNamedPart(makeMesh(`tray_side_${tag}`, sideWallGeo, matTray));
    sideWall.position.set(sx * sideMidX, L.bedY + L.trayH * 0.5, 0.02 * S);
    sideWall.rotation.z = -sx * sideAngle;
    sideWall.userData.aoOccluder = false;
    animGroup.add(sideWall);
    sideWallMeshes[tag] = sideWall;

    const sideRim = makeMesh(`tray_rim_${tag}`, sideRimGeo, matWoodDark);
    sideRim.position.set(sx * (L.trayTopW * 0.5), L.trayRimY + 0.006 * S, 0.02 * S);
    animGroup.add(sideRim);

    // Side structural iron straps & brass rivets
    for (const [si, sz] of [[1, -L.trayLen * 0.30], [2, L.trayLen * 0.28]]) {
      const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, sideSlantH * 0.94, 0.042 * S, 0.004 * S, 1, 2.6));
      const strap = makeMesh(`tray_strap_${tag}_${si}`, strapGeo, matIron);
      strap.position.set(sx * (sideMidX + L.wallThick * 0.52), L.bedY + L.trayH * 0.5, sz);
      strap.rotation.z = -sx * sideAngle;
      animGroup.add(strap);
      strapGeo.dispose();

      const riv = makeMesh(`tray_rivet_${tag}_${si}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.trayTopW * 0.5 + 0.006 * S), L.trayRimY - 0.032 * S, sz);
      animGroup.add(riv);
    }

    // Front tray-to-rail iron support strut
    makeStrutBetween(
      `tray_front_brace_${tag}`,
      [sx * (L.trayBotW * 0.44), L.bedY + L.trayH * 0.55, L.trayLen * 0.50],
      [sx * L.forkHalfW * 1.15, L.railFrontY, L.zWheel - 0.04 * S],
      0.013 * S,
      matIron,
      { parent: animGroup, embed: 0.016 * S, radialSeg: 8 }
    );
  }
  sideWallGeo.dispose();
  sideRimGeo.dispose();
  rivetGeo.dispose();

  // Sloped front nose wall & rim
  const frontTilt = 0.42;
  const frontSlantH = L.trayH / Math.cos(frontTilt) + 0.02 * S;
  const frontWallGeo = makeRoundedBox(L.trayBotW * 1.14, frontSlantH, L.wallThick, 0.010 * S, 2, 2.4, 1.16);
  const frontWall = markNamedPart(makeMesh('tray_front_nose', frontWallGeo, matTray));
  frontWall.position.set(0, L.bedY + L.trayH * 0.5, L.trayLen * 0.47);
  frontWall.rotation.x = frontTilt;
  frontWall.userData.aoOccluder = false;
  animGroup.add(frontWall);
  frontWallGeo.dispose();

  const frontRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayTopW + 0.03 * S, 0.032 * S, 0.036 * S, 0.009 * S, 2, 2.5));
  const frontRim = makeMesh('tray_rim_front', frontRimGeo, matWoodDark);
  frontRim.position.set(0, L.trayRimY + 0.006 * S, L.trayLen * 0.54);
  animGroup.add(frontRim);
  frontRimGeo.dispose();

  // Sloped rear headboard & rim
  const rearTilt = -0.24;
  const rearSlantH = L.trayH / Math.cos(rearTilt) + 0.016 * S;
  const rearWallGeo = makeRoundedBox(L.trayBotW * 1.10, rearSlantH, L.wallThick, 0.010 * S, 2, 2.4, 1.14);
  const rearWall = markNamedPart(makeMesh('tray_rear_board', rearWallGeo, matTray));
  rearWall.position.set(0, L.bedY + L.trayH * 0.5, -L.trayLen * 0.45);
  rearWall.rotation.x = rearTilt;
  rearWall.userData.aoOccluder = false;
  animGroup.add(rearWall);
  rearWallGeo.dispose();

  const rearRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayTopW + 0.02 * S, 0.032 * S, 0.036 * S, 0.009 * S, 2, 2.5));
  const rearRim = makeMesh('tray_rim_rear', rearRimGeo, matWoodDark);
  rearRim.position.set(0, L.trayRimY + 0.006 * S, -L.trayLen * 0.48);
  animGroup.add(rearRim);
  rearRimGeo.dispose();

  // Painted farm stencil badge decal on both outer tray side walls
  const matBadgeDecal = makeCanvasDecal('mat_farm_badge_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = 'rgba(255, 246, 229, 0.92)';
    ctx2d.strokeStyle = '#5A3A22';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.roundRect(14, 14, w - 28, h - 28, 22);
    ctx2d.fill();
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = '#3E2816';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HARVEST', w * 0.5, h * 0.40, w - 84);

    ctx2d.fillStyle = '#8C4A22';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('FARM NO. 04', w * 0.5, h * 0.68, w - 84);
  }, { width: 512, height: 256, roughness: 0.56, metalness: 0.04 });

  mountSurfaceDecal('tray_decal_l', sideWallMeshes.l, matBadgeDecal, [0.24 * S, 0.12 * S], {
    face: '+x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('tray_decal_r', sideWallMeshes.r, matBadgeDecal, [0.24 * S, 0.12 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- 4. Structure Knob: Cargo Load Inside Tray ---
  if (loadType !== 'empty') {
    const soilGeo = makeSmoothBlob(L.trayBotW * 0.44, {
      wSeg: 14, hSeg: 10, amp: 0.09, freq: 2.6,
      scaleX: 1.08, scaleY: 0.48, scaleZ: (L.trayLen / L.trayBotW) * 0.86,
      seed: 19
    });
    const soilMound = markNamedPart(makeMesh('cargo_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, L.bedY + L.trayH * 0.62, 0.02 * S);
    animGroup.add(soilMound);
    soilGeo.dispose();

    if (loadType === 'harvest_pumpkins') {
      const hayGeo = makeSmoothBlob(0.11 * S, {
        wSeg: 10, hSeg: 8, amp: 0.16, freq: 3.4, scaleX: 1.55, scaleY: 0.36, scaleZ: 1.25, seed: 31
      });
      const hayNest = makeMesh('cargo_hay_bed', hayGeo, matHay);
      hayNest.position.set(-0.04 * S, L.bedY + L.trayH * 0.86, -0.06 * S);
      animGroup.add(hayNest);
      hayGeo.dispose();

      const pumpkins = [
        { id: 1, pos: [0.06 * S, L.trayRimY + 0.065 * S, 0.06 * S], r: 0.135 * S, sy: 0.82, rotY: 0.3, tilt: 0.10 },
        { id: 2, pos: [-0.12 * S, L.trayRimY + 0.048 * S, -0.08 * S], r: 0.105 * S, sy: 0.86, rotY: 1.2, tilt: -0.14 },
        { id: 3, pos: [0.08 * S, L.trayRimY + 0.036 * S, -0.17 * S], r: 0.088 * S, sy: 0.90, rotY: 2.4, tilt: 0.12 }
      ];
      for (const pk of pumpkins) {
        const pGeo = makeSmoothBlob(pk.r, {
          wSeg: 14, hSeg: 10, amp: 0.07, freq: 4.0, scaleX: 1.06, scaleY: pk.sy, scaleZ: 1.04, seed: 40 + pk.id * 7
        });
        const pMesh = markNamedPart(makeMesh(`cargo_pumpkin_${pk.id}`, pGeo, matPumpkin));
        pMesh.position.set(pk.pos[0], pk.pos[1], pk.pos[2]);
        pMesh.rotation.set(pk.tilt + (rand() - 0.5) * 0.08, pk.rotY, (rand() - 0.5) * 0.10);
        animGroup.add(pMesh);
        pGeo.dispose();

        const stemPts = [
          [pk.pos[0], pk.pos[1] + pk.r * pk.sy * 0.72, pk.pos[2]],
          [pk.pos[0] + 0.015 * S, pk.pos[1] + pk.r * pk.sy + 0.032 * S, pk.pos[2] + 0.010 * S],
          [pk.pos[0] + 0.034 * S, pk.pos[1] + pk.r * pk.sy + 0.048 * S, pk.pos[2] - 0.008 * S]
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.016 * S, 0.011 * S, 0.006 * S], 8, 6, { capEnds: true });
        const stem = makeMesh(`cargo_pumpkin_stem_${pk.id}`, stemGeo, matLeaf);
        animGroup.add(stem);
        stemGeo.dispose();
      }
    } else if (loadType === 'soil_and_tools') {
      // Miniature garden shovel resting diagonally across soil & rim
      const shStart = [-0.05 * S, L.bedY + L.trayH * 0.68, 0.18 * S];
      const shEnd = [0.16 * S, L.trayRimY + 0.24 * S, -0.34 * S];
      makeStrutBetween('tool_shovel_shaft', shStart, shEnd, 0.015 * S, matWood, { parent: animGroup, embed: 0.01 * S, radialSeg: 8 });

      const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.016 * S, 0.15 * S, 0.006 * S, 1, 2.5, 0.86));
      const blade = markNamedPart(makeMesh('tool_shovel_blade', bladeGeo, matIron));
      blade.position.set(-0.07 * S, L.bedY + L.trayH * 0.64, 0.22 * S);
      blade.rotation.set(0.36, -0.38, 0.12);
      animGroup.add(blade);
      bladeGeo.dispose();

      const dGripGeo = new THREE.TorusGeometry(0.036 * S, 0.011 * S, 8, 12);
      const dGrip = makeMesh('tool_shovel_grip', dGripGeo, matGrip);
      dGrip.position.set(shEnd[0], shEnd[1], shEnd[2]);
      dGrip.rotation.set(0.45, -0.38, 0.2);
      animGroup.add(dGrip);
      dGripGeo.dispose();

      // Coiled farm rope bundle resting on the soil mound
      const coilGeo = new THREE.TorusGeometry(0.088 * S, 0.024 * S, 10, 18);
      coilGeo.rotateX(Math.PI / 2);
      const coil = markNamedPart(makeMesh('cargo_rope_coil', coilGeo, matHay));
      coil.position.set(-0.11 * S, L.trayRimY + 0.012 * S, -0.08 * S);
      coil.rotation.set(0.18, 0.4, -0.14);
      animGroup.add(coil);
      coilGeo.dispose();
    }
  }

  // --- 5. Structure Knob: Asymmetric Hero Brass Farm Lantern ---
  if (hasSideLantern) {
    const hookBaseX = -L.trayTopW * 0.5;
    const hookBaseY = L.trayRimY;
    const hookBaseZ = L.trayLen * 0.34;
    const hookTipX = hookBaseX - 0.13 * S;
    const hookTipY = hookBaseY + 0.13 * S;

    const crookPts = [
      [hookBaseX + 0.015 * S, hookBaseY - 0.03 * S, hookBaseZ],
      [hookBaseX - 0.04 * S, hookBaseY + 0.08 * S, hookBaseZ],
      [hookTipX, hookTipY + 0.02 * S, hookBaseZ],
      [hookTipX, hookTipY - 0.02 * S, hookBaseZ]
    ];
    const crookGeo = makeTaperedTube(crookPts, 0.010 * S, 12, 8, { capEnds: true });
    const crookMesh = markNamedPart(makeMesh('lantern_crook_hook', crookGeo, matIron));
    animGroup.add(crookMesh);
    crookGeo.dispose();

    const rLantern = 0.052 * S;
    const lanternH = 0.11 * S;
    const lanternCenterY = hookTipY - 0.03 * S - lanternH * 0.5;

    const lCapGeo = new THREE.ConeGeometry(rLantern * 1.24, 0.048 * S, 10);
    const lCap = markNamedPart(makeMesh('farm_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(hookTipX, lanternCenterY + lanternH * 0.5 + 0.020 * S, hookBaseZ);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = new THREE.CylinderGeometry(rLantern * 1.08, rLantern * 1.18, 0.026 * S, 10);
    const lBase = makeMesh('farm_lantern_base', lBaseGeo, matBrass);
    lBase.position.set(hookTipX, lanternCenterY - lanternH * 0.5 - 0.010 * S, hookBaseZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const lGlassGeo = new THREE.CylinderGeometry(rLantern * 0.90, rLantern * 0.82, lanternH, 10);
    const lGlass = makeMesh('farm_lantern_glass', lGlassGeo, matGlass, false);
    lGlass.position.set(hookTipX, lanternCenterY, hookBaseZ);
    animGroup.add(lGlass);
    lGlassGeo.dispose();

    const lFlameGeo = new THREE.SphereGeometry(rLantern * 0.44, 10, 8);
    const lFlame = makeMesh('farm_lantern_flame', lFlameGeo, matGlow, false);
    lFlame.position.set(hookTipX, lanternCenterY - 0.008 * S, hookBaseZ);
    animGroup.add(lFlame);
    lFlameGeo.dispose();
  }

  // --- 6. Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.bedY + L.trayH * 0.55, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.trayRimY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wheelbarrow_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_front_wheel',
    type: 'sphere',
    parentNode: wheelPivot,
    center: [0, 0, 0],
    radius: L.rWheel,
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