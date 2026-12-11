// Asset: cast_iron_drainpipe | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sculpted cast-iron rainwater downspout with recessed collector hopper, bell-and-spigot joints,
// standoff wall brackets, cleanout inspection sight-glass, optional diverter valve, and stone splash basin.

export const meta = {
  id: 'cast_iron_drainpipe',
  name: 'Cast Iron Drainpipe',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wall_mounted_fixture', 'architectural_prop', 'customizable_colorway'],
  sceneTags: ['drainpipe', 'cast_iron', 'pipe', 'industrial', 'victorian', 'urban', 'gutter', 'plumbing'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_inlet: 'Top hopper collector basin inlet for roof gutter connections',
    outlet_spout: 'Lower discharge shoe nozzle for water splash or steam VFX',
    wall_mount: 'Rear standoff mounting plane for exterior facade attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'foundry_black',
      options: ['foundry_black', 'verdigris_bronze', 'weathered_rust']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pipeHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.60,
      min: 1.80,
      max: 3.40,
      step: 0.20
    },
    bracketCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasDiverterSpout: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSplashBasin: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Foundry Cast Drainpipe',
      values: { colorway: 'foundry_black', accentColor: '', pipeHeight: 2.60, bracketCount: 3, hasDiverterSpout: true, hasSplashBasin: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Wall Downspout',
      values: { colorway: 'weathered_rust', accentColor: '', pipeHeight: 1.80, bracketCount: 2, hasDiverterSpout: false, hasSplashBasin: false, nightMode: false }
    },
    grand_max: {
      label: 'Tall Verdigris Column',
      values: { colorway: 'verdigris_bronze', accentColor: '', pipeHeight: 3.40, bracketCount: 4, hasDiverterSpout: true, hasSplashBasin: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Inspection Drainpipe',
      values: { colorway: 'foundry_black', accentColor: '#00E5FF', pipeHeight: 2.60, bracketCount: 3, hasDiverterSpout: false, hasSplashBasin: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Weathered Diverter Pipe',
      values: { colorway: 'weathered_rust', accentColor: '#FF9E2C', pipeHeight: 2.20, bracketCount: 2, hasDiverterSpout: true, hasSplashBasin: false, nightMode: false }
    }
  },
  relatedAssets: [
    'cast_iron_rain_barrel',
    'victorian_street_grate',
    'industrial_wall_valve',
    'weathered_brick_drain_culvert'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['foundry_black', 'verdigris_bronze', 'weathered_rust'], 'foundry_black');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pipeHeight = clamp(options.pipeHeight, 1.80, 3.40, 2.60);
  const bracketCount = clampInt(options.bracketCount, 2, 4, 3);
  const hasDiverterSpout = options.hasDiverterSpout !== undefined ? Boolean(options.hasDiverterSpout) : true;
  const hasSplashBasin = options.hasSplashBasin !== undefined ? Boolean(options.hasSplashBasin) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, pipeHeight, bracketCount, hasDiverterSpout, hasSplashBasin, nightMode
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
    foundry_black:    { iron: '#343B44', collar: '#4A5461', brass: '#D4A24C', stone: '#7C848F', sump: '#2A3038', glow: '#00E5FF', plaqueBg: '#272D35' },
    verdigris_bronze: { iron: '#435C58', collar: '#5B7A72', brass: '#C89B54', stone: '#848B8E', sump: '#2A3634', glow: '#3FB950', plaqueBg: '#2D413E' },
    weathered_rust:   { iron: '#56413A', collar: '#735344', brass: '#C98A42', stone: '#857F76', sump: '#332924', glow: '#FF9E2C', plaqueBg: '#3D2B24' }
  };
  const pal = PALETTES[colorway] || PALETTES.foundry_black;
  const glowHex = resolveHex(accentColor, pal.glow);

  const hopperW = 0.36;
  const hopperH = 0.30;
  const hopperD = 0.24;
  const hopperBotY = pipeHeight - hopperH;
  const wallZ = -0.14;
  const rPipe = 0.068;
  const rBell = 0.088;
  const rBolt = 0.013;
  const rCleanout = 0.056;
  const rSight = 0.026;
  const rDiverter = 0.042;
  const rValve = 0.072;
  const heelH = 0.13;
  const elbowStartY = 0.36;
  const nozzleY = 0.16;
  const nozzleZ = 0.24;
  const cleanoutY = 0.52;
  const diverterY = hopperBotY - 0.22;
  const bracketMinY = 0.74;
  const bracketMaxY = Math.max(bracketMinY + 0.32, hopperBotY - 0.42);
  const basinW = 0.44;
  const basinH = 0.096;
  const basinD = 0.46;
  const basinZ = 0.34;

  const L = strictLayout({
    pipeHeight, bracketCount,
    hopperW, hopperH, hopperD, hopperBotY, wallZ,
    rPipe, rBell, rBolt, rCleanout, rSight, rDiverter, rValve,
    heelH, elbowStartY, nozzleY, nozzleZ, cleanoutY, diverterY,
    bracketMinY, bracketMaxY,
    basinW, basinH, basinD, basinZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matIron = makeMat('mat_drain_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.56, metalness: 0.44, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matCollar = makeMat('mat_drain_collar', 'secondary_trim', {
    color: pal.collar, roughness: 0.42, metalness: 0.50, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drain_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matStone = makeMat('mat_drain_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSump = makeMat('mat_drain_sump', 'stone_mineral', {
    color: pal.sump, roughness: 0.78, metalness: 0.04
  });
  const matGlass = makeMat('mat_drain_glass', 'glass_clear', {
    color: '#9ADCF4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_drain_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.foundry_black;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drain_iron) matByName.mat_drain_iron.color.set(p.iron);
    if (matByName.mat_drain_collar) matByName.mat_drain_collar.color.set(p.collar);
    if (matByName.mat_drain_brass) matByName.mat_drain_brass.color.set(p.brass);
    if (matByName.mat_drain_stone) matByName.mat_drain_stone.color.set(p.stone);
    if (matByName.mat_drain_sump) matByName.mat_drain_sump.color.set(p.sump);
    if (matByName.mat_drain_glow) {
      matByName.mat_drain_glow.color.set(gHex);
      setDayEmissive(matByName.mat_drain_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_drain_glow, gHex, 1.35);
    }
  });

  const heelBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24, L.heelH * 0.42, 0.22, 0.012, 2, smoothVal));
  const heelBase = markNamedPart(makeMesh('pipe_heel_base', heelBaseGeo, matCollar));
  heelBase.position.set(0, L.heelH * 0.21, -0.02);
  animGroup.add(heelBase);
  heelBaseGeo.dispose();

  const heelPedestalGeo = makeLatheProfile([
    [0, 0], [0.095, 0], [0.095, 0.022], [0.082, 0.04],
    [L.rPipe * 1.08, L.heelH], [0, L.heelH]
  ], 18);
  const heelPedestal = makeMesh('pipe_heel_pedestal', heelPedestalGeo, matIron);
  heelPedestal.position.set(0, L.heelH * 0.32, 0);
  animGroup.add(heelPedestal);
  heelPedestalGeo.dispose();

  const pipeSpanY0 = L.elbowStartY - 0.04;
  const pipeSpanY1 = L.hopperBotY - 0.06;
  const pipeSpanH = pipeSpanY1 - pipeSpanY0;
  const jointMidY = pipeSpanY0 + pipeSpanH * 0.48;
  const pipeProfile = [
    [0, 0],
    [L.rPipe, 0],
    [L.rPipe, pipeSpanH * 0.44],
    [L.rBell * 0.96, pipeSpanH * 0.46],
    [L.rBell, pipeSpanH * 0.48],
    [L.rBell, pipeSpanH * 0.53],
    [L.rBell * 0.94, pipeSpanH * 0.545],
    [L.rPipe, pipeSpanH * 0.56],
    [L.rPipe, pipeSpanH - 0.05],
    [L.rBell * 0.96, pipeSpanH - 0.03],
    [L.rBell, pipeSpanH - 0.01],
    [L.rBell, pipeSpanH + 0.04],
    [0, pipeSpanH + 0.04]
  ];
  const mainPipeGeo = makeLatheProfile(pipeProfile, 22);
  const mainPipe = markNamedPart(makeMesh('drainpipe_column', mainPipeGeo, matIron));
  mainPipe.position.set(0, pipeSpanY0, 0);
  animGroup.add(mainPipe);
  mainPipeGeo.dispose();

  const hubBandGeo = makeLatheProfile([
    [0, -0.028], [L.rBell + 0.008, -0.028], [L.rBell + 0.012, -0.016],
    [L.rBell + 0.012, 0.016], [L.rBell + 0.008, 0.028], [0, 0.028]
  ], 20);
  const midHubRing = markNamedPart(makeMesh('pipe_joint_collar', hubBandGeo, matCollar));
  midHubRing.position.set(0, jointMidY + pipeSpanH * 0.025, 0);
  animGroup.add(midHubRing);
  hubBandGeo.dispose();

  const shoePoints = [
    [0, L.elbowStartY + 0.02, 0],
    [0, L.elbowStartY - 0.08, 0.015],
    [0, L.nozzleY + 0.07, 0.075],
    [0, L.nozzleY + 0.02, 0.16],
    [0, L.nozzleY, L.nozzleZ]
  ];
  const shoeGeo = makeTaperedTube(shoePoints, [L.rPipe, L.rPipe * 1.02, L.rPipe * 1.04, L.rPipe * 1.06, L.rPipe * 1.12], {
    tubularSeg: 18, radialSeg: 16, profile: 'round', capEnds: true
  });
  const shoeMesh = markNamedPart(makeMesh('discharge_shoe_elbow', shoeGeo, matIron));
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const nozzleRimGeo = makeLatheProfile([
    [0, -0.022], [L.rPipe * 1.24, -0.022], [L.rPipe * 1.28, 0],
    [L.rPipe * 1.22, 0.024], [L.rPipe * 0.92, 0.024], [L.rPipe * 0.88, 0.004], [0, 0.004]
  ], 18);
  const nozzleRim = markNamedPart(makeMesh('discharge_nozzle_rim', nozzleRimGeo, matCollar));
  nozzleRim.rotation.x = Math.PI * 0.45;
  nozzleRim.position.set(0, L.nozzleY - 0.004, L.nozzleZ);
  animGroup.add(nozzleRim);
  nozzleRimGeo.dispose();

  const nozzleBoreGeo = makeLatheProfile([
    [0, -0.008], [L.rPipe * 0.86, -0.008], [L.rPipe * 0.86, 0.008], [0, 0.008]
  ], 16);
  const nozzleBore = makeMesh('discharge_nozzle_bore', nozzleBoreGeo, matSump, false);
  nozzleBore.rotation.x = Math.PI * 0.45;
  nozzleBore.position.set(0, L.nozzleY - 0.003, L.nozzleZ + 0.008);
  animGroup.add(nozzleBore);
  nozzleBoreGeo.dispose();

  const funnelGeo = makeLatheProfile([
    [0, -0.05], [L.rBell * 0.96, -0.05], [L.rBell * 1.04, -0.015],
    [L.rBell * 1.38, 0.04], [0.135, 0.09], [0, 0.09]
  ], 20);
  const hopperFunnel = markNamedPart(makeMesh('hopper_neck_funnel', funnelGeo, matCollar));
  hopperFunnel.position.set(0, L.hopperBotY - 0.06, 0);
  animGroup.add(hopperFunnel);
  funnelGeo.dispose();

  const hopperGeo = makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.032, L.hopperH * 0.62, 0.016, { upAxis: '+y' });
  const hopperMesh = markNamedPart(makeMesh('hopper_collector_head', hopperGeo, matIron));
  hopperMesh.position.set(0, L.hopperBotY + L.hopperH * 0.5, 0.01);
  animGroup.add(hopperMesh);
  hopperGeo.dispose();

  const rimSideXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hopperW + 0.036, 0.036, 0.038, 0.009, 2, smoothVal));
  const rimSideZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.036, L.hopperD - 0.012, 0.009, 2, smoothVal));
  for (const [idx, rz] of [[1, 0.01 + L.hopperD * 0.5 + 0.004], [2, 0.01 - L.hopperD * 0.5 - 0.004]]) {
    const rail = makeMesh(`hopper_crown_z_${idx}`, rimSideXGeo, matCollar);
    rail.position.set(0, L.pipeHeight - 0.014, rz);
    animGroup.add(rail);
  }
  for (const [idx, rx] of [[1, -L.hopperW * 0.5 - 0.004], [2, L.hopperW * 0.5 + 0.004]]) {
    const rail = makeMesh(`hopper_crown_x_${idx}`, rimSideZGeo, matCollar);
    rail.position.set(rx, L.pipeHeight - 0.014, 0.01);
    animGroup.add(rail);
  }
  rimSideXGeo.dispose();
  rimSideZGeo.dispose();

  const strainerBarGeo = makeRoundedBox(L.hopperW - 0.072, 0.012, 0.014, 0.004, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const sz = 0.01 - 0.06 + i * 0.04;
    const bar = makeMesh(`hopper_strainer_bar_${i + 1}`, strainerBarGeo, matCollar);
    bar.position.set(0, L.pipeHeight - 0.055, sz);
    animGroup.add(bar);
  }
  strainerBarGeo.dispose();

  const earPts = [
    [-0.035, 0.065], [0.035, 0.065], [0.048, 0.0], [0.030, -0.065], [-0.035, -0.065]
  ];
  const hopperEarGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(earPts, 0.024, 0.006, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));
  const boltGeo = makeLatheProfile([
    [0, -0.012], [L.rBolt, -0.012], [L.rBolt, 0.008], [L.rBolt * 0.65, 0.015], [0, 0.015]
  ], 6);

  for (const sx of [-1, 1]) {
    const ear = makeMesh(`hopper_mount_ear_${sx > 0 ? 'l' : 'r'}`, hopperEarGeo, matCollar);
    ear.position.set(sx * (L.hopperW * 0.5 + 0.024), L.hopperBotY + L.hopperH * 0.58, L.wallZ + 0.014);
    animGroup.add(ear);

    const earBolt = makeMesh(`hopper_ear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    earBolt.rotation.x = Math.PI * 0.5;
    earBolt.position.set(sx * (L.hopperW * 0.5 + 0.032), L.hopperBotY + L.hopperH * 0.58, L.wallZ + 0.028);
    animGroup.add(earBolt);
  }
  hopperEarGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_hopper_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#6E7A89';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(20, 20, w - 40, h - 40);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IRONWORKS', w * 0.5, h * 0.38, w - 56);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#D9E2EC';
    ctx2d.fillText('NO. 42 · 1898', w * 0.5, h * 0.68, w - 56);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.32 });

  mountSurfaceDecal('hopper_foundry_plaque', hopperMesh, matPlaqueDecal, [0.24, 0.115], {
    face: '+z',
    offsetUV: [0, -0.012],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const cleanoutHubGeo = makeLatheProfile([
    [0, -0.055], [L.rBell + 0.006, -0.055], [L.rBell + 0.012, -0.035],
    [L.rBell + 0.012, 0.035], [L.rBell + 0.006, 0.055], [0, 0.055]
  ], 18);
  const cleanoutHub = markNamedPart(makeMesh('cleanout_tee_hub', cleanoutHubGeo, matCollar));
  cleanoutHub.position.set(0, L.cleanoutY, 0);
  animGroup.add(cleanoutHub);
  cleanoutHubGeo.dispose();

  const cleanoutNeckGeo = makeLatheProfile([
    [0, 0], [L.rCleanout * 0.92, 0], [L.rCleanout * 0.92, 0.072],
    [L.rCleanout * 1.24, 0.076], [L.rCleanout * 1.24, 0.098], [0, 0.098]
  ], 16);
  const cleanoutNeck = makeMesh('cleanout_branch_neck', cleanoutNeckGeo, matIron);
  cleanoutNeck.rotation.x = Math.PI * 0.42;
  cleanoutNeck.position.set(0, L.cleanoutY + 0.008, L.rPipe * 0.62);
  animGroup.add(cleanoutNeck);
  cleanoutNeckGeo.dispose();

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * (L.rCleanout * 1.18), Math.sin(a) * (L.rCleanout * 1.18)]);
  }
  const coverGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, 0.022, 0.005, { axis: 'z', cornerRadius: 0.006, bevelSegments: 2 }));
  const cleanoutCover = markNamedPart(makeMesh('cleanout_access_cover', coverGeo, matCollar));
  cleanoutCover.rotation.x = -Math.PI * 0.08;
  cleanoutCover.position.set(0, L.cleanoutY + 0.032, L.rPipe * 0.62 + 0.098);
  animGroup.add(cleanoutCover);
  coverGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, -0.008], [L.rSight + 0.011, -0.008], [L.rSight + 0.011, 0.010],
    [L.rSight + 0.004, 0.014], [L.rSight - 0.002, 0.004], [0, 0.004]
  ], 16);
  const sightBezel = makeMesh('cleanout_sight_bezel', bezelGeo, matBrass);
  sightBezel.rotation.x = Math.PI * 0.42;
  sightBezel.position.set(0, L.cleanoutY + 0.034, L.rPipe * 0.62 + 0.112);
  animGroup.add(sightBezel);
  bezelGeo.dispose();

  const sightCoreGeo = new THREE.SphereGeometry(L.rSight * 0.86, 12, 10);
  const sightCore = markNamedPart(makeMesh('cleanout_flow_indicator', sightCoreGeo, matGlow, false));
  sightCore.scale.set(1, 1, 0.45);
  sightCore.rotation.x = -Math.PI * 0.08;
  sightCore.position.set(0, L.cleanoutY + 0.034, L.rPipe * 0.62 + 0.114);
  animGroup.add(sightCore);
  sightCoreGeo.dispose();

  const sightLensGeo = new THREE.SphereGeometry(L.rSight * 1.02, 12, 10);
  const sightLens = makeMesh('cleanout_sight_glass', sightLensGeo, matGlass, false);
  sightLens.scale.set(1, 1, 0.52);
  sightLens.rotation.x = -Math.PI * 0.08;
  sightLens.position.set(0, L.cleanoutY + 0.035, L.rPipe * 0.62 + 0.119);
  animGroup.add(sightLens);
  sightLensGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const bx = Math.cos(a) * (L.rCleanout * 0.90);
    const by = Math.sin(a) * (L.rCleanout * 0.90);
    const cBolt = makeMesh(`cleanout_bolt_${i + 1}`, boltGeo, matBrass);
    cBolt.rotation.x = Math.PI * 0.42;
    cBolt.position.set(bx, L.cleanoutY + 0.032 + by * 0.96, L.rPipe * 0.62 + 0.111 - by * 0.24);
    animGroup.add(cBolt);
  }

  const clampBandGeo = makeLatheProfile([
    [0, -0.026], [L.rPipe + 0.015, -0.026], [L.rPipe + 0.019, -0.014],
    [L.rPipe + 0.019, 0.014], [L.rPipe + 0.015, 0.026], [0, 0.026]
  ], 18);
  const clampEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038, 0.044, 0.032, 0.007, 1, 2.4));
  const platePts = [
    [0, 0.072], [0.056, 0.034], [0.056, -0.034], [0, -0.072], [-0.056, -0.034], [-0.056, 0.034]
  ];
  const wallPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, 0.020, 0.005, { axis: 'z', cornerRadius: 0.010, bevelSegments: 2 }));

  for (let i = 0; i < L.bracketCount; i++) {
    const t = L.bracketCount === 1 ? 0.5 : i / (L.bracketCount - 1);
    const by = L.bracketMinY + t * (L.bracketMaxY - L.bracketMinY);

    const band = markNamedPart(makeMesh(`wall_bracket_band_${i + 1}`, clampBandGeo, matCollar));
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (const sx of [-1, 1]) {
      const ear = makeMesh(`wall_bracket_ear_${i + 1}_${sx > 0 ? 'l' : 'r'}`, clampEarGeo, matCollar);
      ear.position.set(sx * (L.rPipe + 0.024), by, 0);
      animGroup.add(ear);

      const earBolt = makeMesh(`wall_bracket_clamp_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      earBolt.rotation.x = Math.PI * 0.5;
      earBolt.position.set(sx * (L.rPipe + 0.032), by, 0.018);
      animGroup.add(earBolt);
    }

    const plate = markNamedPart(makeMesh(`wall_mount_plate_${i + 1}`, wallPlateGeo, matCollar));
    plate.position.set(0, by, L.wallZ + 0.010);
    animGroup.add(plate);

    makeStrutBetween(
      `wall_bracket_standoff_${i + 1}`,
      [0, by, -L.rPipe * 0.65],
      [0, by, L.wallZ + 0.014],
      [0.022, 0.028],
      matIron,
      { embed: 0.016, radialSeg: 10, parent: animGroup }
    );

    for (const sy of [-1, 1]) {
      const anchorBolt = makeMesh(`wall_plate_bolt_${i + 1}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      anchorBolt.rotation.x = Math.PI * 0.5;
      anchorBolt.position.set(0, by + sy * 0.044, L.wallZ + 0.022);
      animGroup.add(anchorBolt);
    }
  }
  clampBandGeo.dispose();
  clampEarGeo.dispose();
  wallPlateGeo.dispose();

  if (hasDiverterSpout) {
    const divCollarGeo = makeLatheProfile([
      [0, -0.042], [L.rBell + 0.004, -0.042], [L.rBell + 0.010, -0.024],
      [L.rBell + 0.010, 0.024], [L.rBell + 0.004, 0.042], [0, 0.042]
    ], 18);
    const divCollar = markNamedPart(makeMesh('diverter_tee_collar', divCollarGeo, matCollar));
    divCollar.position.set(0, L.diverterY, 0);
    animGroup.add(divCollar);
    divCollarGeo.dispose();

    const divPoints = [
      [L.rPipe * 0.55, L.diverterY, 0],
      [0.145, L.diverterY - 0.015, 0.01],
      [0.215, L.diverterY - 0.065, 0.035],
      [0.245, L.diverterY - 0.145, 0.055]
    ];
    const divTubeGeo = makeTaperedTube(divPoints, [L.rDiverter, L.rDiverter * 0.96, L.rDiverter * 0.94, L.rDiverter * 1.06], {
      tubularSeg: 14, radialSeg: 14, profile: 'round', capEnds: true
    });
    const divTube = markNamedPart(makeMesh('diverter_branch_spout', divTubeGeo, matIron));
    animGroup.add(divTube);
    divTubeGeo.dispose();

    const divLipGeo = makeLatheProfile([
      [0, -0.014], [L.rDiverter * 1.18, -0.014], [L.rDiverter * 1.22, 0.012],
      [L.rDiverter * 0.88, 0.012], [0, 0.004]
    ], 14);
    const divLip = makeMesh('diverter_spout_lip', divLipGeo, matCollar);
    divLip.rotation.z = -0.22;
    divLip.rotation.x = 0.14;
    divLip.position.set(0.246, L.diverterY - 0.148, 0.056);
    animGroup.add(divLip);
    divLipGeo.dispose();

    makeStrutBetween(
      'diverter_valve_stem',
      [0.14, L.diverterY - 0.01, 0.01],
      [0.14, L.diverterY + 0.088, 0.01],
      [0.014, 0.012],
      matBrass,
      { embed: 0.014, radialSeg: 10, parent: animGroup }
    );

    const valveWheelGeo = new THREE.TorusGeometry(L.rValve, 0.011, 8, 18);
    const valveWheel = markNamedPart(makeMesh('diverter_valve_wheel', valveWheelGeo, matBrass));
    valveWheel.rotation.x = Math.PI * 0.5;
    valveWheel.position.set(0.14, L.diverterY + 0.092, 0.01);
    animGroup.add(valveWheel);
    valveWheelGeo.dispose();

    for (let s = 0; s < 3; s++) {
      const ang = (s / 3) * Math.PI * 2;
      makeStrutBetween(
        `diverter_valve_spoke_${s + 1}`,
        [0.14, L.diverterY + 0.092, 0.01],
        [0.14 + Math.cos(ang) * L.rValve, L.diverterY + 0.092, 0.01 + Math.sin(ang) * L.rValve],
        [0.008, 0.008],
        matBrass,
        { embed: 0.008, radialSeg: 8, parent: animGroup }
      );
    }
  }

  if (hasSplashBasin) {
    const basinGeo = makeRecessedPanel(L.basinW, L.basinH, L.basinD, 0.044, L.basinH * 0.58, 0.012, { upAxis: '+y' });
    const basinMesh = markNamedPart(makeMesh('stone_splash_basin', basinGeo, matStone));
    basinMesh.position.set(0, L.basinH * 0.5, L.basinZ);
    animGroup.add(basinMesh);
    basinGeo.dispose();

    const sumpBedGeo = makeRoundedBox(L.basinW - 0.098, 0.014, L.basinD - 0.098, 0.004, 1, 2.2);
    const sumpBed = makeMesh('splash_basin_sump', sumpBedGeo, matSump);
    sumpBed.position.set(0, L.basinH * 0.44, L.basinZ);
    animGroup.add(sumpBed);
    sumpBedGeo.dispose();

    const grateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.basinW - 0.096, 0.014, 0.022, 0.004, 1, 2.4));
    for (let g = 0; g < 5; g++) {
      const gz = L.basinZ - 0.14 + g * 0.07;
      const bar = makeMesh(`splash_grate_bar_${g + 1}`, grateBarGeo, matCollar);
      bar.position.set(0, L.basinH - 0.014, gz);
      animGroup.add(bar);
    }
    grateBarGeo.dispose();

    const drainGlowStripGeo = makeRoundedBox(L.basinW - 0.16, 0.008, 0.018, 0.003, 1, 2.2);
    const drainGlowStrip = makeMesh('splash_basin_sensor_strip', drainGlowStripGeo, matGlow, false);
    drainGlowStrip.position.set(0, L.basinH * 0.52, L.basinZ + 0.02);
    animGroup.add(drainGlowStrip);
    drainGlowStripGeo.dispose();
  }

  boltGeo.dispose();

  addSocket('top_inlet', animGroup, [0, L.pipeHeight, 0.01], [0, 0, 0], {
    accepts: ['pipe_port', 'prop_small'],
    provides: 'pipe_port'
  });
  addSocket('outlet_spout', animGroup, [0, L.nozzleY, L.nozzleZ + 0.025], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'pipe_port']
  });
  addSocket('wall_mount', animGroup, [0, L.pipeHeight * 0.5, L.wallZ], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_drainpipe_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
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