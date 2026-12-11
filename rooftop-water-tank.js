// Asset: rooftop_water_tank | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Rooftop wooden/galvanized water tower with steel trestle, whirlybird vent, valve wheel & pipe ports.

export const meta = {
  id: 'rooftop_water_tank',
  name: 'Rooftop Water Tank',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'rooftop_utility', 'customizable_colorway'],
  sceneTags: ['rooftop', 'water_tank', 'water_tower', 'factory', 'industrial', 'machinery', 'pipes'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Front bottom flanged intake riser pipe port for rooftop plumbing connections',
    port_b: 'Left side flanged drain and overflow pipe port for rooftop plumbing connections'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_cedar',
      options: ['classic_cedar', 'galvanized_industrial', 'patina_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hoopCount: {
      type: 'number',
      group: 'proportion',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasAccessLadder: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasValveWheel: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cedar Tower',
      values: { colorway: 'classic_cedar', accentColor: '', hoopCount: 5, hasAccessLadder: true, hasValveWheel: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galvanized Tank',
      values: { colorway: 'galvanized_industrial', accentColor: '', hoopCount: 3, hasAccessLadder: false, hasValveWheel: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Patina Water Tower',
      values: { colorway: 'patina_copper', accentColor: '', hoopCount: 7, hasAccessLadder: true, hasValveWheel: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Beacon Water Tower',
      values: { colorway: 'classic_cedar', accentColor: '#FF3B6B', hoopCount: 6, hasAccessLadder: true, hasValveWheel: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Service Steel Tower',
      values: { colorway: 'galvanized_industrial', accentColor: '#00E5FF', hoopCount: 4, hasAccessLadder: true, hasValveWheel: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rooftop_hvac_unit',
    'industrial_pipe_junction',
    'roof_access_hatch',
    'rooftop_exhaust_vent'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_cedar', 'galvanized_industrial', 'patina_copper'], 'classic_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hoopCount = clampInt(options.hoopCount, 3, 7, 5);
  const hasAccessLadder = options.hasAccessLadder !== undefined ? Boolean(options.hasAccessLadder) : true;
  const hasValveWheel = options.hasValveWheel !== undefined ? Boolean(options.hasValveWheel) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, hoopCount, hasAccessLadder, hasValveWheel, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_cedar: {
      barrel: '#9A6840',
      roof: '#4D5662',
      steel: '#3A424D',
      hoop: '#B4C0CC',
      brass: '#D4A24C',
      valve: '#C93B4B',
      concrete: '#7C838C',
      glow: '#FF4B4B'
    },
    galvanized_industrial: {
      barrel: '#8C9AA8',
      roof: '#3C4652',
      steel: '#2F3640',
      hoop: '#C6D1DC',
      brass: '#D9A74A',
      valve: '#E07A22',
      concrete: '#6E757E',
      glow: '#00E5FF'
    },
    patina_copper: {
      barrel: '#4B7D72',
      roof: '#3B635B',
      steel: '#353C44',
      hoop: '#C99B53',
      brass: '#E2B45A',
      valve: '#C93B4B',
      concrete: '#7A7E82',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const padH = 0.16 * S;
  const legSpanBot = 0.78 * S;
  const legSpanTop = 0.64 * S;
  const girderY = 1.46 * S;
  const girderH = 0.12 * S;
  const joistH = 0.08 * S;
  const deckY = girderY + girderH + joistH;
  const deckThick = 0.08 * S;
  const tankBotY = deckY + deckThick - 0.015 * S;
  const tankH = 1.72 * S;
  const tankTopY = tankBotY + tankH;
  const rTankBot = 0.94 * S;
  const rTankTop = 0.90 * S;
  const rRoof = 1.08 * S;
  const roofH = 0.70 * S;
  const roofApexY = tankTopY + roofH;
  const rRiser = 0.145 * S;
  const pipePortY = 0.66 * S;
  const portAZ = 0.86 * S;
  const portBX = 0.96 * S;
  const rVent = 0.17 * S;
  const rValve = 0.155 * S;
  const rGauge = 0.10 * S;

  const L = strictLayout({
    S, padH, legSpanBot, legSpanTop, girderY, girderH, joistH,
    deckY, deckThick, tankBotY, tankH, tankTopY,
    rTankBot, rTankTop, rRoof, roofH, roofApexY,
    rRiser, pipePortY, portAZ, portBX, rVent, rValve, rGauge
  });

  const matConcrete = makeMat('mat_tank_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matBarrel = makeMat('mat_tank_barrel', 'wood_natural', {
    color: pal.barrel, roughness: 0.74, metalness: 0.05, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matRoof = makeMat('mat_tank_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.56, metalness: 0.24, hdrMetalness: 0.55, microKind: 'roof_tiles'
  });
  const matSteel = makeMat('mat_tank_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matHoop = makeMat('mat_tank_hoop', 'metal_hardware', {
    color: pal.hoop, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_tank_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVentRotor = makeMat('mat_tank_vent_rotor', 'metal_hardware', {
    color: pal.hoop, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matValveWheel = makeMat('mat_tank_valve_wheel', 'primary_surface', {
    color: pal.valve, roughness: 0.34, metalness: 0.32, hdrMetalness: 0.62, aoAxis: 'radial_z'
  });
  const matBeacon = makeMat('mat_tank_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_cedar;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_concrete) matByName.mat_tank_concrete.color.set(p.concrete);
    if (matByName.mat_tank_barrel) matByName.mat_tank_barrel.color.set(p.barrel);
    if (matByName.mat_tank_roof) matByName.mat_tank_roof.color.set(p.roof);
    if (matByName.mat_tank_steel) matByName.mat_tank_steel.color.set(p.steel);
    if (matByName.mat_tank_hoop) matByName.mat_tank_hoop.color.set(p.hoop);
    if (matByName.mat_tank_vent_rotor) matByName.mat_tank_vent_rotor.color.set(p.hoop);
    if (matByName.mat_tank_brass) matByName.mat_tank_brass.color.set(p.brass);
    if (matByName.mat_tank_valve_wheel) matByName.mat_tank_valve_wheel.color.set(p.valve);
    if (matByName.mat_tank_beacon) {
      matByName.mat_tank_beacon.color.set(g);
      setDayEmissive(matByName.mat_tank_beacon, g, 0.25);
      setNightEmissive(matByName.mat_tank_beacon, g, 1.65);
    }
    if (matByName.mat_tank_gauge_decal) {
      setDayEmissive(matByName.mat_tank_gauge_decal, g, 0.15);
      setNightEmissive(matByName.mat_tank_gauge_decal, g, 0.95);
    }
  });

  // 1. Concrete Roof Pier Pads, Steel Baseplates & 4-Legged Cross-Braced Trestle Tower
  const trestleGroup = [];
  const padGeo = makeRoundedBox(0.42 * S, L.padH, 0.42 * S, 0.025 * S, 2, 2.4, 0.90);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.036 * S, 0.28 * S, 0.008 * S, 1, 2.8));
  const boltGeo = makeRoundedBox(0.032 * S, 0.026 * S, 0.032 * S, 0.006 * S, 1, 2.6);

  const legBotPts = [];
  const legTopPts = [];
  const legMidPts = [];
  const corners = [[-1, 1], [1, 1], [1, -1], [-1, -1]];

  for (let i = 0; i < corners.length; i++) {
    const [sx, sz] = corners[i];
    const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
    const pad = makeMesh(`tank_concrete_pad_${tag}`, padGeo, matConcrete);
    pad.position.set(sx * L.legSpanBot, L.padH * 0.5, sz * L.legSpanBot);
    animGroup.add(pad);
    trestleGroup.push(pad);

    const plate = makeMesh(`tank_baseplate_${tag}`, plateGeo, matSteel);
    plate.position.set(sx * L.legSpanBot, L.padH + 0.015 * S, sz * L.legSpanBot);
    animGroup.add(plate);

    for (const bx of [-0.095 * S, 0.095 * S]) {
      for (const bz of [-0.095 * S, 0.095 * S]) {
        const bolt = makeMesh(`tank_pad_bolt_${tag}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'p' : 'n'}`, boltGeo, matHoop);
        bolt.position.set(sx * L.legSpanBot + bx, L.padH + 0.040 * S, sz * L.legSpanBot + bz);
        animGroup.add(bolt);
      }
    }

    const pBot = [sx * L.legSpanBot, L.padH + 0.02 * S, sz * L.legSpanBot];
    const pTop = [sx * L.legSpanTop, L.girderY + L.girderH * 0.45, sz * L.legSpanTop];
    const pMid = [
      (pBot[0] + pTop[0]) * 0.5,
      (pBot[1] + pTop[1]) * 0.5,
      (pBot[2] + pTop[2]) * 0.5
    ];
    legBotPts.push(pBot);
    legTopPts.push(pTop);
    legMidPts.push(pMid);

    const leg = markNamedPart(makeStrutBetween(`tank_trestle_leg_${tag}`, pBot, pTop, [0.068 * S, 0.060 * S], matSteel, {
      embed: 0.03 * S, radialSeg: 8, parent: animGroup
    }));
    trestleGroup.push(leg);
  }
  padGeo.dispose();
  plateGeo.dispose();
  boltGeo.dispose();

  // Horizontal mid tie beams & offset X-bracing on all 4 trestle faces (zero coplanar crossing)
  const faceNormals = [[0, 0, 1], [1, 0, 0], [0, 0, -1], [-1, 0, 0]];
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.11 * S, 0.032 * S, 0.010 * S, 1, 2.8));
  for (let f = 0; f < 4; f++) {
    const j = (f + 1) % 4;
    const [nx, ny, nz] = faceNormals[f];
    const offA = 0.012 * S;
    const offB = -0.012 * S;

    makeStrutBetween(`tank_mid_tie_${f + 1}`, legMidPts[f], legMidPts[j], 0.034 * S, matSteel, {
      embed: 0.025 * S, radialSeg: 8, parent: animGroup
    });

    const a1 = [legBotPts[f][0] + nx * offA, legBotPts[f][1] + 0.08 * S, legBotPts[f][2] + nz * offA];
    const a2 = [legTopPts[j][0] + nx * offA, legTopPts[j][1] - 0.06 * S, legTopPts[j][2] + nz * offA];
    const b1 = [legBotPts[j][0] + nx * offB, legBotPts[j][1] + 0.08 * S, legBotPts[j][2] + nz * offB];
    const b2 = [legTopPts[f][0] + nx * offB, legTopPts[f][1] - 0.06 * S, legTopPts[f][2] + nz * offB];

    makeStrutBetween(`tank_xbrace_a_${f + 1}`, a1, a2, 0.020 * S, matHoop, {
      embed: 0.025 * S, radialSeg: 6, parent: animGroup
    });
    makeStrutBetween(`tank_xbrace_b_${f + 1}`, b1, b2, 0.020 * S, matHoop, {
      embed: 0.025 * S, radialSeg: 6, parent: animGroup
    });

    const gx = (legMidPts[f][0] + legMidPts[j][0]) * 0.5;
    const gy = (legMidPts[f][1] + legMidPts[j][1]) * 0.5;
    const gz = (legMidPts[f][2] + legMidPts[j][2]) * 0.5;
    const gusset = makeMesh(`tank_xbrace_gusset_${f + 1}`, gussetGeo, matSteel);
    gusset.position.set(gx, gy, gz);
    if (Math.abs(nx) > 0.5) gusset.rotation.y = Math.PI * 0.5;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 2. Upper Steel Girder Grillage & Circular Tank Support Deck (stepped in Y, zero Z-fighting)
  const mainGirderGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.girderH, L.legSpanTop * 2 + 0.42 * S, 0.014 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const girder = markNamedPart(makeMesh(`tank_main_girder_${sx > 0 ? 'l' : 'r'}`, mainGirderGeo, matSteel));
    girder.position.set(sx * L.legSpanTop, L.girderY + L.girderH * 0.5, 0);
    animGroup.add(girder);
  }
  mainGirderGeo.dispose();

  const joistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.legSpanTop * 2 + 0.52 * S, L.joistH, 0.08 * S, 0.010 * S, 1, 2.8));
  for (let k = 0; k < 5; k++) {
    const jz = (-0.64 + k * 0.32) * S;
    const joist = makeMesh(`tank_deck_joist_${k + 1}`, joistGeo, matSteel);
    joist.position.set(0, L.girderY + L.girderH + L.joistH * 0.5, jz);
    animGroup.add(joist);
  }
  joistGeo.dispose();

  const deckGeo = makeLatheProfile([
    [0, 0],
    [L.rTankBot + 0.11 * S, 0],
    [L.rTankBot + 0.125 * S, L.deckThick * 0.45],
    [L.rTankBot + 0.11 * S, L.deckThick],
    [0, L.deckThick]
  ], 24);
  const deckMesh = markNamedPart(makeMesh('tank_support_deck', deckGeo, matSteel));
  deckMesh.position.set(0, L.deckY, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 3. Hero Cylindrical Tank Barrel, Steel Tension Hoops & Turnbuckles
  const barrelGeo = makeLatheProfile([
    [0, 0],
    [L.rTankBot, 0],
    [L.rTankBot * 1.008, L.tankH * 0.22],
    [L.rTankTop * 1.004, L.tankH * 0.78],
    [L.rTankTop, L.tankH],
    [0, L.tankH]
  ], 24);
  const barrelMesh = markNamedPart(makeMesh('tank_main_barrel', barrelGeo, matBarrel));
  barrelMesh.position.set(0, L.tankBotY, 0);
  animGroup.add(barrelMesh);
  barrelGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.056 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  for (let h = 0; h < hoopCount; h++) {
    const u = hoopCount === 1 ? 0.5 : h / (hoopCount - 1);
    const yFrac = 0.09 + 0.80 * Math.pow(u, 1.18);
    const hoopY = L.tankBotY + L.tankH * yFrac;
    const rAtY = L.rTankBot + (L.rTankTop - L.rTankBot) * yFrac;
    const hoopGeo = new THREE.TorusGeometry(rAtY + 0.010 * S, 0.018 * S, 8, 24);
    hoopGeo.rotateX(Math.PI * 0.5);
    const hoop = makeMesh(`tank_tension_hoop_${h + 1}`, hoopGeo, matHoop);
    hoop.position.set(0, hoopY, 0);
    animGroup.add(hoop);
    hoopGeo.dispose();

    const lugAng = 0.52 + (h % 2) * 0.14;
    const lug = makeMesh(`tank_hoop_turnbuckle_${h + 1}`, lugGeo, matBrass);
    lug.position.set(Math.sin(lugAng) * (rAtY + 0.022 * S), hoopY, Math.cos(lugAng) * (rAtY + 0.022 * S));
    lug.rotation.y = lugAng;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // Front Stenciled Capacity Plaque (mounted on flat steel sign bracket with 512x256 decal)
  const plaqueY = L.tankBotY + L.tankH * 0.56;
  const plaqueZ = L.rTankBot * 0.99 + 0.028 * S;
  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.76 * S, 0.34 * S, 0.045 * S, 0.010 * S, 1, 2.8));
  const plaqueFrame = markNamedPart(makeMesh('tank_capacity_plaque', plaqueFrameGeo, matSteel));
  plaqueFrame.position.set(0, plaqueY, plaqueZ);
  animGroup.add(plaqueFrame);
  plaqueFrameGeo.dispose();

  for (const sx of [-0.30 * S, 0.30 * S]) {
    makeStrutBetween(`tank_plaque_mount_${sx > 0 ? 'l' : 'r'}`, [sx, plaqueY, L.rTankBot - 0.04 * S], [sx, plaqueY, plaqueZ], 0.018 * S, matSteel, {
      embed: 0.02 * S, radialSeg: 6, parent: animGroup
    });
  }

  const matPlaqueDecal = makeCanvasDecal('mat_tank_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WATER TANK 04', w * 0.5, h * 0.36, w - 64);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 40px sans-serif';
    ctx2d.fillText('CAP. 50,000 L', w * 0.5, h * 0.68, w - 64);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('tank_capacity_plaque_decal', plaqueFrame, matPlaqueDecal, [0.68 * S, 0.28 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Hero Asymmetric Detail: External Water-Level Float Board on -X Side
  const gaugeBoardX = -(L.rTankBot + 0.075 * S);
  const gaugeBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.tankH * 0.82, 0.16 * S, 0.008 * S, 1, 2.8));
  const gaugeBoard = markNamedPart(makeMesh('tank_level_board', gaugeBoardGeo, matHoop));
  gaugeBoard.position.set(gaugeBoardX, L.tankBotY + L.tankH * 0.50, 0.12 * S);
  animGroup.add(gaugeBoard);
  gaugeBoardGeo.dispose();

  for (const by of [L.tankBotY + L.tankH * 0.16, L.tankBotY + L.tankH * 0.84]) {
    makeStrutBetween(`tank_level_bracket_${by > L.tankBotY + L.tankH * 0.5 ? 'top' : 'bot'}`,
      [-(L.rTankBot - 0.03 * S), by, 0.12 * S], [gaugeBoardX, by, 0.12 * S], 0.016 * S, matSteel, {
        embed: 0.02 * S, radialSeg: 6, parent: animGroup
      });
  }
  const floatTargetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.095 * S, 0.19 * S, 0.008 * S, 1, 2.6));
  const floatTarget = makeMesh('tank_level_marker', floatTargetGeo, matValveWheel);
  floatTarget.position.set(gaugeBoardX - 0.012 * S, L.tankBotY + L.tankH * 0.64, 0.12 * S);
  animGroup.add(floatTarget);
  floatTargetGeo.dispose();

  // 4. Conical Pitched Roof, Standing-Seam Ribs, Rotary Whirlybird Vent & Night Beacon
  const roofGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rRoof, -0.02 * S],
    [L.rRoof, 0.045 * S],
    [L.rRoof * 0.68, L.roofH * 0.34],
    [L.rRoof * 0.34, L.roofH * 0.70],
    [0.11 * S, L.roofH],
    [0, L.roofH]
  ], 24);
  const roofMesh = markNamedPart(makeMesh('tank_conical_roof', roofGeo, matRoof));
  roofMesh.position.set(0, L.tankTopY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  for (let r = 0; r < 8; r++) {
    const ang = (r / 8) * Math.PI * 2;
    const pEave = [Math.cos(ang) * (L.rRoof - 0.02 * S), L.tankTopY + 0.04 * S, Math.sin(ang) * (L.rRoof - 0.02 * S)];
    const pCrown = [Math.cos(ang) * 0.10 * S, L.roofApexY - 0.01 * S, Math.sin(ang) * 0.10 * S];
    makeStrutBetween(`tank_roof_rib_${r + 1}`, pEave, pCrown, 0.016 * S, matSteel, {
      embed: 0.015 * S, radialSeg: 6, parent: animGroup
    });
  }

  const ventNeckGeo = makeLatheProfile([
    [0, 0], [0.13 * S, 0], [0.11 * S, 0.12 * S], [0.11 * S, 0.20 * S], [0, 0.20 * S]
  ], 14);
  const ventNeck = markNamedPart(makeMesh('tank_vent_collar', ventNeckGeo, matSteel));
  ventNeck.position.set(0, L.roofApexY - 0.03 * S, 0);
  animGroup.add(ventNeck);
  ventNeckGeo.dispose();

  // Rotary Whirlybird Turbine Vent (rotor_pivot, centered at [0,0,0], aoAxis: 'radial_y')
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.roofApexY + 0.17 * S, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorCapGeo = makeLatheProfile([
    [0, 0], [L.rVent * 0.72, 0], [L.rVent * 0.96, 0.06 * S], [L.rVent * 0.88, 0.18 * S],
    [L.rVent * 0.56, 0.25 * S], [0, 0.27 * S]
  ], 16);
  const rotorCap = markNamedPart(makeMesh('tank_vent_turbine_dome', rotorCapGeo, matVentRotor));
  rotorPivot.add(rotorCap);
  rotorCapGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.18 * S, 0.075 * S, 0.005 * S, 1, 2.6));
  for (let v = 0; v < 8; v++) {
    const a = (v / 8) * Math.PI * 2;
    const vane = makeMesh(`tank_vent_vane_${v + 1}`, vaneGeo, matVentRotor);
    vane.position.set(Math.cos(a) * L.rVent * 0.88, 0.12 * S, Math.sin(a) * L.rVent * 0.88);
    vane.rotation.set(0.18, -a + 0.42, 0.12);
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.035 * S, 0], [0.022 * S, 0.06 * S], [0.008 * S, 0.22 * S], [0, 0.24 * S]
  ], 10);
  const finial = makeMesh('tank_vent_finial', finialGeo, matBrass);
  finial.position.set(0, 0.26 * S, 0);
  rotorPivot.add(finial);
  finialGeo.dispose();

  // Aviation Obstruction Night Beacon (offset cleanly outside whirlybird sweep radius)
  const beaconX = -0.58 * S;
  const beaconZ = -0.44 * S;
  const beaconBaseY = L.tankTopY + L.roofH * 0.34;
  const beaconTopY = L.roofApexY + 0.22 * S;
  makeStrutBetween('tank_beacon_mast', [beaconX, beaconBaseY - 0.04 * S, beaconZ], [beaconX, beaconTopY, beaconZ], 0.022 * S, matSteel, {
    embed: 0.02 * S, radialSeg: 8, parent: animGroup
  });
  const beaconHousingGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.045 * S], [0.052 * S, 0.065 * S], [0, 0.065 * S]], 12);
  const beaconHousing = makeMesh('tank_beacon_housing', beaconHousingGeo, matSteel);
  beaconHousing.position.set(beaconX, beaconTopY - 0.01 * S, beaconZ);
  animGroup.add(beaconHousing);
  beaconHousingGeo.dispose();

  const beaconGlobe = markNamedPart(makeMesh('tank_aviation_beacon', new THREE.SphereGeometry(0.058 * S, 12, 10), matBeacon, false));
  beaconGlobe.position.set(beaconX, beaconTopY + 0.085 * S, beaconZ);
  animGroup.add(beaconGlobe);

  // 5. Center Frost-Box Riser Pipe, Flanged Ports (port_a, port_b), Pressure Gauge & Rotary Valve Wheel
  const sumpGeo = makeRoundedBox(0.50 * S, 0.12 * S, 0.50 * S, 0.022 * S, 2, 2.4);
  const sumpPad = makeMesh('tank_riser_sump_pad', sumpGeo, matConcrete);
  sumpPad.position.set(0, 0.06 * S, 0);
  animGroup.add(sumpPad);
  sumpGeo.dispose();

  const riserGeo = makeLatheProfile([
    [0, 0], [L.rRiser * 1.32, 0], [L.rRiser * 1.32, 0.06 * S],
    [L.rRiser, 0.06 * S], [L.rRiser, L.deckY - 0.08 * S],
    [L.rRiser * 1.28, L.deckY - 0.08 * S], [L.rRiser * 1.28, L.deckY + 0.02 * S], [0, L.deckY + 0.02 * S]
  ], 16);
  const riserPipe = markNamedPart(makeMesh('tank_center_riser_pipe', riserGeo, matSteel));
  riserPipe.position.set(0, 0.10 * S, 0);
  animGroup.add(riserPipe);
  riserGeo.dispose();

  const clampGeo = new THREE.TorusGeometry(L.rRiser + 0.014 * S, 0.018 * S, 8, 16);
  clampGeo.rotateX(Math.PI * 0.5);
  for (let c = 0; c < 3; c++) {
    const clampRing = makeMesh(`tank_riser_clamp_${c + 1}`, clampGeo, matHoop);
    clampRing.position.set(0, (0.38 + c * 0.42) * S, 0);
    animGroup.add(clampRing);
  }
  clampGeo.dispose();

  // Front Intake Branch Pipe -> port_a (+Z)
  const flangePipeGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.68 * S],
    [0.145 * S, 0.68 * S], [0.145 * S, 0.74 * S], [0.082 * S, 0.74 * S], [0, 0.74 * S]
  ], 14);
  const intakeBranch = markNamedPart(makeMesh('tank_intake_pipe_port_a', flangePipeGeo, matSteel));
  intakeBranch.rotation.x = Math.PI * 0.5;
  intakeBranch.position.set(0, L.pipePortY, 0.12 * S);
  animGroup.add(intakeBranch);

  // Left Side Overflow/Drain Pipe -> port_b (-X)
  const drainBranch = markNamedPart(makeMesh('tank_drain_pipe_port_b', flangePipeGeo, matSteel));
  drainBranch.rotation.z = Math.PI * 0.5;
  drainBranch.position.set(-0.22 * S, L.pipePortY, -0.15 * S);
  animGroup.add(drainBranch);
  flangePipeGeo.dispose();

  // Vertical overflow downspout connecting upper tank rim into side drain branch
  makeStrutBetween('tank_overflow_downspout',
    [-(L.rTankTop - 0.04 * S), L.tankTopY - 0.16 * S, -0.15 * S],
    [-(L.rTankBot + 0.02 * S), L.tankTopY - 0.16 * S, -0.15 * S],
    0.042 * S, matHoop, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
  );
  makeStrutBetween('tank_overflow_vertical',
    [-(L.rTankBot + 0.02 * S), L.tankTopY - 0.16 * S, -0.15 * S],
    [-0.62 * S, L.pipePortY, -0.15 * S],
    0.042 * S, matHoop, { embed: 0.03 * S, radialSeg: 10, parent: animGroup }
  );

  // Brass Pressure Gauge on Front Intake Pipe (clipCircle: true + shape: 'circle')
  const gaugeY = L.pipePortY + 0.25 * S;
  const gaugeZ = 0.56 * S;
  makeStrutBetween('tank_gauge_stem', [0, L.pipePortY + 0.07 * S, gaugeZ], [0, gaugeY - L.rGauge * 0.85, gaugeZ], 0.022 * S, matBrass, {
    embed: 0.02 * S, radialSeg: 8, parent: animGroup
  });

  const gaugeBodyGeo = makeLatheProfile([
    [0, -0.04 * S], [L.rGauge, -0.04 * S], [L.rGauge * 1.08, 0.01 * S],
    [L.rGauge * 1.08, 0.045 * S], [L.rGauge * 0.96, 0.045 * S], [0, 0.045 * S]
  ], 18);
  gaugeBodyGeo.rotateX(Math.PI * 0.5);
  const gaugeBody = markNamedPart(makeMesh('tank_pressure_gauge', gaugeBodyGeo, matBrass));
  gaugeBody.position.set(0, gaugeY, gaugeZ);
  animGroup.add(gaugeBody);
  gaugeBodyGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_tank_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7F3E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.35, -0.5, 0.65);
    ctx2d.stroke();
    for (let t = 0; t <= 8; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = '#2B313B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B313B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal('tank_pressure_gauge_dial', gaugeBody, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Rotary Main Shutoff Valve Wheel (gear_pivot, toggled by hasValveWheel, aoAxis: 'radial_z')
  if (hasValveWheel) {
    const valveX = 0.22 * S;
    const valveZ = 0.56 * S;
    const bonnetGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.056 * S, 0.18 * S], [0.036 * S, 0.22 * S], [0, 0.22 * S]], 12);
    bonnetGeo.rotateZ(-Math.PI * 0.5);
    const bonnet = makeMesh('tank_valve_bonnet', bonnetGeo, matBrass);
    bonnet.position.set(0.05 * S, L.pipePortY, valveZ);
    animGroup.add(bonnet);
    bonnetGeo.dispose();

    const valvePivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [valveX + 0.06 * S, L.pipePortY, valveZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const wheelRimGeo = new THREE.TorusGeometry(L.rValve, 0.022 * S, 8, 18);
    wheelRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(markNamedPart(makeMesh('tank_valve_wheel_rim', wheelRimGeo, matValveWheel)));
    wheelRimGeo.dispose();

    const spokeGeo = makeRoundedBox(0.022 * S, L.rValve * 1.92, 0.024 * S, 0.006 * S, 1, 2.6);
    const sp1 = makeMesh('tank_valve_spoke_1', spokeGeo, matValveWheel);
    const sp2 = makeMesh('tank_valve_spoke_2', spokeGeo, matValveWheel);
    sp2.rotation.x = Math.PI * 0.5;
    valvePivot.add(sp1, sp2);
    spokeGeo.dispose();

    const nutGeo = makeLatheProfile([[0, -0.025 * S], [0.038 * S, -0.025 * S], [0.038 * S, 0.032 * S], [0, 0.032 * S]], 8);
    nutGeo.rotateZ(-Math.PI * 0.5);
    valvePivot.add(makeMesh('tank_valve_hub_nut', nutGeo, matBrass));
    nutGeo.dispose();
  }

  // 6. Caged Side Access Ladder & Cantilevered Catwalk (toggled by hasAccessLadder)
  if (hasAccessLadder) {
    const ladderX = L.rTankBot + 0.24 * S;
    const railHalfZ = 0.17 * S;
    const ladderTopY = L.tankTopY + 0.16 * S;

    const stepPadGeo = makeRoundedBox(0.28 * S, 0.08 * S, 0.52 * S, 0.016 * S, 1, 2.5);
    const stepPad = makeMesh('tank_ladder_foot_pad', stepPadGeo, matConcrete);
    stepPad.position.set(ladderX, 0.04 * S, 0);
    animGroup.add(stepPad);
    stepPadGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(`tank_ladder_rail_${sz > 0 ? 'f' : 'b'}`,
        [ladderX, 0.05 * S, sz * railHalfZ],
        [ladderX, ladderTopY, sz * railHalfZ],
        0.020 * S, matSteel, { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(`tank_ladder_top_tie_${sz > 0 ? 'f' : 'b'}`,
        [ladderX, L.tankTopY - 0.10 * S, sz * railHalfZ],
        [L.rTankTop - 0.03 * S, L.tankTopY - 0.10 * S, sz * railHalfZ],
        0.018 * S, matSteel, { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const rungCount = 10;
    for (let r = 0; r < rungCount; r++) {
      const ry = (0.28 + r * ((ladderTopY - 0.42 * S) / (rungCount - 1)));
      makeStrutBetween(`tank_ladder_rung_${r + 1}`,
        [ladderX, ry, -railHalfZ], [ladderX, ry, railHalfZ],
        0.013 * S, matHoop, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Cantilevered Maintenance Catwalk Platform at Deck Level
    const catwalkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.055 * S, 0.88 * S, 0.010 * S, 1, 2.8));
    const catwalk = markNamedPart(makeMesh('tank_catwalk_platform', catwalkGeo, matSteel));
    catwalk.position.set(L.rTankBot + 0.20 * S, L.deckY + 0.02 * S, 0);
    animGroup.add(catwalk);
    catwalkGeo.dispose();

    for (const sz of [-0.34 * S, 0.34 * S]) {
      makeStrutBetween(`tank_catwalk_brace_${sz > 0 ? 'f' : 'b'}`,
        [L.legSpanTop + 0.02 * S, L.girderY - 0.24 * S, sz],
        [L.rTankBot + 0.36 * S, L.deckY + 0.01 * S, sz],
        0.022 * S, matSteel, { embed: 0.025 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Safety Cage Hoops around Upper Ladder
    const cageGeo = new THREE.TorusGeometry(0.24 * S, 0.013 * S, 6, 14, Math.PI * 1.15);
    cageGeo.rotateX(Math.PI * 0.5);
    cageGeo.rotateY(-Math.PI * 0.58);
    for (let cg = 0; cg < 3; cg++) {
      const cageY = L.deckY + (0.65 + cg * 0.55) * S;
      const cage = makeMesh(`tank_ladder_cage_hoop_${cg + 1}`, cageGeo, matHoop);
      cage.position.set(ladderX + 0.10 * S, cageY, 0);
      animGroup.add(cage);
    }
    cageGeo.dispose();

    makeStrutBetween('tank_ladder_cage_spine',
      [ladderX + 0.34 * S, L.deckY + 0.65 * S, 0],
      [ladderX + 0.34 * S, L.deckY + 1.75 * S, 0],
      0.012 * S, matHoop, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 7. Standard Pipe Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [0, L.pipePortY, L.portAZ], [0, 0, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [-L.portBX, L.pipePortY, -0.15 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(trestleGroup, {
    name: 'col_trestle_tower',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(barrelMesh, {
    name: 'col_tank_barrel',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(roofMesh, {
    name: 'col_tank_roof',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}