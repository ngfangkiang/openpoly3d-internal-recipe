// Asset: steam_soleplate_iron | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Archetype: web3d_showcase (commercial_product) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'steam_soleplate_iron',
  name: 'Steam Soleplate Iron',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'customizable_colorway'],
  sceneTags: ['appliance', 'iron', 'steam', 'soleplate', 'product', 'ecommerce', 'household'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above handle crown for product callout tags or status badges',
    steam_fx: 'Front pointed soleplate tip for steam mist or burst VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cobalt_ceramic',
      options: ['cobalt_ceramic', 'champagne_pro', 'crimson_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    soleplateLength: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.15,
      step: 0.05
    },
    hasDockBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHandleGuards: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cobalt Ceramic Pro',
      values: { colorway: 'cobalt_ceramic', accentColor: '', soleplateLength: 0.96, hasDockBase: true, hasHandleGuards: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Travel Iron',
      values: { colorway: 'champagne_pro', accentColor: '', soleplateLength: 0.80, hasDockBase: false, hasHandleGuards: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Station',
      values: { colorway: 'crimson_retro', accentColor: '', soleplateLength: 1.15, hasDockBase: true, hasHandleGuards: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Steam Glow',
      values: { colorway: 'cobalt_ceramic', accentColor: '#00E5FF', soleplateLength: 1.00, hasDockBase: true, hasHandleGuards: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Champagne Arch',
      values: { colorway: 'champagne_pro', accentColor: '#FF9E2C', soleplateLength: 0.90, hasDockBase: false, hasHandleGuards: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'folding_ironing_board',
    'garment_steamer_stand',
    'linen_spray_bottle',
    'folded_laundry_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLoftSurface, makeTaperedTube,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cobalt_ceramic', 'champagne_pro', 'crimson_retro'], 'cobalt_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const soleplateLength = clamp(options.soleplateLength, 0.80, 1.15, 0.96);
  const hasDockBase = options.hasDockBase !== undefined ? Boolean(options.hasDockBase) : true;
  const hasHandleGuards = options.hasHandleGuards !== undefined ? Boolean(options.hasHandleGuards) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, soleplateLength, hasDockBase, hasHandleGuards, nightMode, scale: scaleVal
  });

  const PALETTES = {
    cobalt_ceramic: { body: '#2F6FD6', shroud: '#EEF4FA', soleplate: '#C4D0DC', metal: '#B8C4D0', rubber: '#2B313B', water: '#4FC3F7', glass: '#B5E6FF', glow: '#00E5FF' },
    champagne_pro:  { body: '#D9C6AE', shroud: '#F6F1E9', soleplate: '#D4B47C', metal: '#D4A24C', rubber: '#383430', water: '#80DEEA', glass: '#DCF4FA', glow: '#FF9E2C' },
    crimson_retro:  { body: '#C93B4B', shroud: '#F5EFE6', soleplate: '#B8C4D0', metal: '#D4A24C', rubber: '#2C282A', water: '#58B4E8', glass: '#CCE9FA', glow: '#FF5252' }
  };
  const pal = PALETTES[colorway] || PALETTES.cobalt_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const len = soleplateLength * S;
  const halfL = len * 0.5;
  const maxHalfW = 0.225 * S;
  const dockH = hasDockBase ? 0.088 * S : 0;
  const baseY = hasDockBase ? dockH - 0.008 * S : 0;
  const soleH = 0.044 * S;
  const skirtH = 0.042 * S;
  const tankH = 0.135 * S;
  const tankY0 = baseY + soleH + skirtH - 0.008 * S;
  const shroudY0 = tankY0 + tankH - 0.012 * S;
  const handleTopY = baseY + 0.455 * S;
  const rDial = 0.072 * S;
  const rNozzle = 0.018 * S;
  const rBoot = 0.036 * S;
  const rCord = 0.016 * S;

  const L = strictLayout({
    S, len, halfL, maxHalfW, dockH, baseY, soleH, skirtH, tankH,
    tankY0, shroudY0, handleTopY, rDial, rNozzle, rBoot, rCord
  });

  const matBody = makeMat('mat_iron_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.08, hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.18
  });
  const matShroud = makeMat('mat_iron_shroud', 'primary_surface', {
    color: pal.shroud, roughness: 0.34, metalness: 0.05, hdrClearcoat: 0.65, hdrClearcoatRoughness: 0.20
  });
  const matSoleplate = makeMat('mat_iron_soleplate', 'metal_hardware', {
    color: pal.soleplate, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, hdrClearcoat: 0.45
  });
  const matChrome = makeMat('mat_iron_chrome', 'metal_hardware', {
    color: pal.metal, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_iron_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.03, microKind: 'rubber'
  });
  const matWater = makeMat('mat_iron_water', 'primary_surface', {
    color: pal.water, roughness: 0.14, metalness: 0.06
  });
  const matTankGlass = makeMat('mat_iron_tank_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_iron_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cobalt_ceramic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_iron_body) matByName.mat_iron_body.color.set(p.body);
    if (matByName.mat_iron_shroud) matByName.mat_iron_shroud.color.set(p.shroud);
    if (matByName.mat_iron_soleplate) matByName.mat_iron_soleplate.color.set(p.soleplate);
    if (matByName.mat_iron_chrome) matByName.mat_iron_chrome.color.set(p.metal);
    if (matByName.mat_iron_rubber) matByName.mat_iron_rubber.color.set(p.rubber);
    if (matByName.mat_iron_water) matByName.mat_iron_water.color.set(p.water);
    if (matByName.mat_iron_tank_glass) matByName.mat_iron_tank_glass.color.set(p.glass);
    if (matByName.mat_iron_led) {
      matByName.mat_iron_led.color.set(g);
      setDayEmissive(matByName.mat_iron_led, g, 0.30);
      setNightEmissive(matByName.mat_iron_led, g, 1.55);
    }
  });

  // Teardrop planform half-width along u in [0 (rear heel), 1 (pointed nose tip)]
  const evalHalfW = (u) => {
    if (u <= 0.28) {
      const k = u / 0.28;
      return L.maxHalfW * (0.86 + 0.14 * Math.sin(k * Math.PI * 0.5));
    }
    const k = (u - 0.28) / 0.72;
    return Math.max(0.022 * S, L.maxHalfW * Math.pow(1 - k, 1.28));
  };

  // Shared 10-vertex rounded bar cross-section in (x, y) for +Z lofting
  const makeSection = (hw, yBot, yTop, topInset = 0.12, crownLift = 0.08) => {
    const h = Math.max(0.008 * S, yTop - yBot);
    const hwTop = Math.max(0.014 * S, hw * (1 - topInset));
    return [
      [-hw * 0.84, yBot],
      [hw * 0.84, yBot],
      [hw, yBot + h * 0.26],
      [hw * 0.96, yBot + h * 0.68],
      [hwTop, yTop - h * 0.10],
      [hwTop * 0.52, yTop + h * crownLift * 0.55],
      [0, yTop + h * crownLift],
      [-hwTop * 0.52, yTop + h * crownLift * 0.55],
      [-hwTop, yTop - h * 0.10],
      [-hw * 0.96, yBot + h * 0.68],
      [-hw, yBot + h * 0.26]
    ];
  };

  const buildTeardropLoft = (uList, yBotFn, yTopFn, widthScaleFn, topInset = 0.12, crownLift = 0.08, zPad = 0) => {
    const zMin = -L.halfL + zPad;
    const zMax = L.halfL - zPad;
    const path = uList.map((u) => [0, 0, zMin + (zMax - zMin) * u]);
    const stations = uList.map((u, idx) => {
      const hw = Math.max(0.018 * S, evalHalfW(u) * widthScaleFn(u));
      return {
        t: idx / (uList.length - 1),
        profile: makeSection(hw, yBotFn(u), yTopFn(u), topInset, crownLift)
      };
    });
    return makeLoftSurface(path, stations, {
      tubularSeg: 24,
      normalHint: [1, 0, 0],
      binormalHint: [0, 1, 0],
      smoothCapNormals: true
    });
  };

  // 1. Optional Heat-Safe Charging Dock Base
  if (hasDockBase) {
    const dockW = L.maxHalfW * 2.42;
    const dockD = L.len * 1.14;
    const dockBase = markNamedPart(makeMesh(
      'iron_dock_base',
      makeRoundedBox(dockW, L.dockH, dockD, 0.026 * S, 3, roleProfile.smoothness),
      matRubber
    ));
    dockBase.position.set(0, L.dockH * 0.5, 0);
    animGroup.add(dockBase);

    const dockDeck = makeMesh(
      'iron_dock_deck',
      makeRoundedBox(dockW * 0.92, 0.014 * S, dockD * 0.92, 0.014 * S, 2, 2.5),
      matChrome
    );
    dockDeck.position.set(0, L.dockH - 0.004 * S, 0);
    animGroup.add(dockDeck);

    const footGeo = makeRoundedBox(0.085 * S, 0.018 * S, 0.085 * S, 0.008 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`iron_dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matChrome);
        foot.position.set(sx * (dockW * 0.39), 0.009 * S, sz * (dockD * 0.40));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh(
      'iron_dock_plaque_bezel',
      makeRoundedBox(0.32 * S, 0.068 * S, 0.036 * S, 0.010 * S, 2, 2.5),
      matChrome
    ));
    mountOnBounds(plaqueBezel, dockBase, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_iron_dock_plaque', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('STEAM PRO 2400W', w * 0.5, h * 0.42, w - 64);
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(68, h * 0.72, w - 136, 12);
    }, {
      width: 512, height: 128, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.30,
      nightUseAccent: true
    });
    mountSurfaceDecal('iron_dock_plaque_face', plaqueBezel, matPlaque, [0.28 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const dockLed = makeMesh('iron_dock_led_strip', makeRoundedBox(dockW * 0.54, 0.010 * S, 0.014 * S, 0.004 * S, 1, 2.4), matLed, false);
    dockLed.position.set(0, L.dockH - 0.008 * S, dockD * 0.5 + 0.002 * S);
    animGroup.add(dockLed);
  }

  // 2. Ceramic/Steel Precision Soleplate & Thermal Insulator Skirt
  const uStations = [0.0, 0.10, 0.28, 0.50, 0.72, 0.88, 0.96, 1.0];
  const soleGeo = bakeConvexEdgeHighlight(buildTeardropLoft(
    uStations,
    () => L.baseY,
    (u) => L.baseY + L.soleH * (u > 0.88 ? 0.88 : 1.0),
    () => 1.0,
    0.06, 0.02, 0
  ));
  const soleMesh = markNamedPart(makeMesh('iron_soleplate', soleGeo, matSoleplate));
  animGroup.add(soleMesh);
  soleGeo.dispose();

  const skirtGeo = buildTeardropLoft(
    uStations,
    () => L.baseY + L.soleH - 0.006 * S,
    () => L.baseY + L.soleH + L.skirtH,
    () => 0.91,
    0.08, 0.03, 0.014 * S
  );
  const skirtMesh = markNamedPart(makeMesh('iron_thermal_skirt', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // Soleplate side steam-channel grooves & precision nose tip cap
  const channelGeo = makeRoundedBox(0.014 * S, 0.012 * S, L.len * 0.44, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ch = makeMesh(`iron_soleplate_groove_${sx > 0 ? 'l' : 'r'}`, channelGeo, matRubber);
    ch.position.set(sx * (L.maxHalfW * 0.86), L.baseY + L.soleH * 0.48, -L.halfL * 0.10);
    ch.rotation.y = sx * -0.18;
    animGroup.add(ch);
  }
  channelGeo.dispose();

  const noseTipGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0.004 * S], [0.020 * S, 0.022 * S], [0.010 * S, 0.038 * S], [0, 0.042 * S]
  ], 14);
  const noseTip = makeMesh('iron_nose_tip_cap', noseTipGeo, matChrome);
  noseTip.rotation.x = Math.PI * 0.5;
  noseTip.position.set(0, L.baseY + L.soleH * 0.46, L.halfL - 0.012 * S);
  animGroup.add(noseTip);
  noseTipGeo.dispose();

  // 3. Translucent Water Reservoir Tank & Opaque Inner Water + Boiler Core
  const tankGeo = buildTeardropLoft(
    uStations,
    () => L.tankY0,
    (u) => L.tankY0 + L.tankH * (0.96 - 0.18 * Math.pow(u, 1.5)),
    (u) => 0.95 - 0.04 * u,
    0.14, 0.08, 0.016 * S
  );
  const tankMesh = markNamedPart(makeMesh('iron_water_tank', tankGeo, matTankGlass, false));
  animGroup.add(tankMesh);
  tankGeo.dispose();

  const waterCoreGeo = buildTeardropLoft(
    [0.0, 0.20, 0.48, 0.76, 1.0],
    () => L.tankY0 + 0.012 * S,
    (u) => L.tankY0 + L.tankH * (0.72 - 0.14 * u),
    () => 0.76,
    0.16, 0.04, 0.056 * S
  );
  const waterCoreMesh = markNamedPart(makeMesh('iron_water_core', waterCoreGeo, matWater));
  animGroup.add(waterCoreMesh);
  waterCoreGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.tankY0 + L.tankH * 0.42, -0.04 * L.len], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.85 }
  }));
  const heaterCoilGeo = new THREE.TorusGeometry(0.068 * S, 0.012 * S, 8, 20);
  const heaterCoil = makeMesh('iron_boiler_heater_ring', heaterCoilGeo, matLed, false);
  heaterCoil.rotation.x = Math.PI * 0.5;
  corePivot.add(heaterCoil);
  heaterCoilGeo.dispose();

  // 4. Upper Aerodynamic Body Shroud & Front Nose Tower
  const shroudGeo = buildTeardropLoft(
    uStations,
    () => L.shroudY0,
    (u) => {
      const noseTower = Math.exp(-Math.pow((u - 0.66) / 0.19, 2)) * 0.105 * S;
      const rearSweep = (1 - u) * 0.032 * S;
      const tipDrop = u > 0.78 ? ((u - 0.78) / 0.22) * 0.055 * S : 0;
      return L.shroudY0 + 0.072 * S + noseTower + rearSweep - tipDrop;
    },
    (u) => 0.90 - 0.05 * u,
    0.22, 0.14, 0.024 * S
  );
  const shroudMesh = markNamedPart(makeMesh('iron_upper_shroud', shroudGeo, matBody));
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // Contrasting top accent fascia fairing on nose slope
  const noseFairingGeo = buildTeardropLoft(
    [0.54, 0.68, 0.82, 0.94],
    (u) => L.shroudY0 + 0.068 * S - (u > 0.78 ? (u - 0.78) * 0.22 * S : 0),
    (u) => {
      const tower = Math.exp(-Math.pow((u - 0.66) / 0.16, 2)) * 0.095 * S;
      return L.shroudY0 + 0.096 * S + tower - (u > 0.78 ? (u - 0.78) * 0.24 * S : 0);
    },
    () => 0.68,
    0.26, 0.18, 0.024 * S
  );
  const noseFairing = markNamedPart(makeMesh('iron_nose_fairing', noseFairingGeo, matShroud));
  animGroup.add(noseFairing);
  noseFairingGeo.dispose();

  // Water fill hatch & spray nozzle at front nose
  const fillHatch = markNamedPart(makeMesh(
    'iron_water_fill_hatch',
    makeRoundedBox(0.088 * S, 0.022 * S, 0.095 * S, 0.008 * S, 2, 2.5),
    matTankGlass, false
  ));
  fillHatch.position.set(0, L.shroudY0 + 0.118 * S, L.halfL * 0.64);
  fillHatch.rotation.x = 0.42;
  animGroup.add(fillHatch);

  const fillRing = makeMesh('iron_water_fill_bezel', makeRoundedBox(0.102 * S, 0.016 * S, 0.108 * S, 0.008 * S, 2, 2.5), matChrome);
  fillRing.position.set(0, L.shroudY0 + 0.110 * S, L.halfL * 0.64);
  fillRing.rotation.x = 0.42;
  animGroup.add(fillRing);

  const nozzleGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 1.25, 0.003 * S], [L.rNozzle * 1.15, 0.018 * S],
    [L.rNozzle * 0.85, 0.028 * S], [L.rNozzle * 0.45, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const sprayNozzle = markNamedPart(makeMesh('iron_spray_nozzle', nozzleGeo, matChrome));
  sprayNozzle.rotation.x = Math.PI * 0.5 + 0.18;
  sprayNozzle.position.set(0, L.shroudY0 + 0.062 * S, L.halfL * 0.86);
  animGroup.add(sprayNozzle);
  nozzleGeo.dispose();

  // 5. Swept Ergonomic Handle Arch, Soft-Touch Grip & Controls
  const handlePts = [
    [0, L.shroudY0 + 0.115 * S, L.halfL * 0.42],
    [0, L.handleTopY - 0.015 * S, L.halfL * 0.28],
    [0, L.handleTopY, L.halfL * 0.02],
    [0, L.handleTopY - 0.018 * S, -L.halfL * 0.34],
    [0, L.handleTopY - 0.058 * S, -L.halfL * 0.68],
    [0, L.shroudY0 + 0.140 * S, -L.halfL * 0.84]
  ];
  const handleRadii = [0.056 * S, 0.048 * S, 0.044 * S, 0.044 * S, 0.048 * S, 0.052 * S];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 24, 14, {
    profile: 'rect', aspect: 0.68, widthHint: [1, 0, 0], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('iron_handle_arch', handleGeo, matShroud));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  // Soft-touch rubber palm grip sleeve on top of handle
  const gripPts = [
    [0, L.handleTopY + 0.004 * S, L.halfL * 0.18],
    [0, L.handleTopY + 0.008 * S, -L.halfL * 0.08],
    [0, L.handleTopY - 0.006 * S, -L.halfL * 0.36],
    [0, L.handleTopY - 0.036 * S, -L.halfL * 0.60]
  ];
  const gripGeo = makeTaperedTube(gripPts, [0.046 * S, 0.047 * S, 0.047 * S, 0.046 * S], 16, 12, {
    profile: 'rect', aspect: 0.64, widthHint: [1, 0, 0], capEnds: true
  });
  const gripMesh = markNamedPart(makeMesh('iron_handle_grip', gripGeo, matRubber));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Steam burst & mist spray thumb triggers + slider bay on handle front crown
  const triggerGeo = makeRoundedBox(0.034 * S, 0.022 * S, 0.056 * S, 0.008 * S, 2, 2.5);
  const steamBtn = markNamedPart(makeMesh('iron_steam_burst_btn', triggerGeo, matBody));
  steamBtn.position.set(0.022 * S, L.handleTopY + 0.026 * S, L.halfL * 0.24);
  steamBtn.rotation.x = 0.22;
  const sprayBtn = markNamedPart(makeMesh('iron_spray_mist_btn', triggerGeo, matChrome));
  sprayBtn.position.set(-0.022 * S, L.handleTopY + 0.026 * S, L.halfL * 0.24);
  sprayBtn.rotation.x = 0.22;
  animGroup.add(steamBtn, sprayBtn);
  triggerGeo.dispose();

  const sliderBay = makeMesh(
    'iron_steam_slider_bay',
    makeRecessedPanel(0.072 * S, 0.024 * S, 0.088 * S, 0.012 * S, 0.010 * S, 0.004 * S, { upAxis: '+y' }),
    matRubber
  );
  sliderBay.position.set(0, L.handleTopY - 0.012 * S, L.halfL * 0.36);
  sliderBay.rotation.x = 0.56;
  animGroup.add(sliderBay);

  const sliderThumb = makeMesh('iron_steam_slider_thumb', makeRoundedBox(0.042 * S, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.4), matChrome);
  sliderThumb.position.set(0, L.handleTopY - 0.004 * S, L.halfL * 0.36);
  sliderThumb.rotation.x = 0.56;
  animGroup.add(sliderThumb);

  // Thermostat ready LED indicator on handle crown
  const ledRing = markNamedPart(makeMesh(
    'iron_thermostat_led',
    makeRoundedBox(0.056 * S, 0.012 * S, 0.022 * S, 0.005 * S, 2, 2.4),
    matLed, false
  ));
  ledRing.position.set(0, L.handleTopY + 0.024 * S, L.halfL * 0.14);
  animGroup.add(ledRing);

  // 6. Articulated Rotary Temperature Dial Under Handle Arch
  const dialY = L.shroudY0 + 0.074 * S;
  const dialZ = -L.halfL * 0.06;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, dialY, dialZ], {
    role: 'knob_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-150, 150] }
  }));

  const dialWheelGeo = makeLatheProfile([
    [0, -0.012 * S], [L.rDial * 0.92, -0.012 * S], [L.rDial * 1.04, 0.0],
    [L.rDial * 1.04, 0.028 * S], [L.rDial * 0.90, 0.040 * S], [0, 0.040 * S]
  ], 24);
  const dialWheel = markNamedPart(makeMesh('iron_temp_dial_wheel', dialWheelGeo, matRubber));
  dialPivot.add(dialWheel);
  dialWheelGeo.dispose();

  const dialCapGeo = makeLatheProfile([
    [0, 0.036 * S], [L.rDial * 0.84, 0.036 * S], [L.rDial * 0.80, 0.048 * S], [0, 0.048 * S]
  ], 24);
  const dialCap = makeMesh('iron_temp_dial_cap', dialCapGeo, matChrome);
  dialPivot.add(dialCap);
  dialCapGeo.dispose();

  const matDialFace = makeCanvasDecal('mat_iron_dial_face', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1B222C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0.3, Math.PI * 1.7);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX', cx, cy - 52, 120);
    ctx2d.fillText('STEAM', cx, cy + 54, 140);
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.14 });
  mountSurfaceDecal('iron_temp_dial_decal', dialCap, matDialFace, [L.rDial * 1.48, L.rDial * 1.48], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: dialPivot
  });

  // 7. Optional Handle Heel Bridge & Side Chrome Bumper Rails (Structure Knob)
  if (hasHandleGuards) {
    const bridgeL = makeStrutBetween(
      'iron_heel_bridge_l',
      [L.maxHalfW * 0.52, L.shroudY0 + 0.075 * S, -L.halfL * 0.78],
      [0.028 * S, L.shroudY0 + 0.155 * S, -L.halfL * 0.82],
      [0.018 * S, 0.016 * S],
      matShroud,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    const bridgeR = makeStrutBetween(
      'iron_heel_bridge_r',
      [-L.maxHalfW * 0.52, L.shroudY0 + 0.075 * S, -L.halfL * 0.78],
      [-0.028 * S, L.shroudY0 + 0.155 * S, -L.halfL * 0.82],
      [0.018 * S, 0.016 * S],
      matShroud,
      { embed: 0.016 * S, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(bridgeL);
    markNamedPart(bridgeR);

    for (const sx of [-1, 1]) {
      const railPts = [
        [sx * (L.maxHalfW * 0.84), L.shroudY0 + 0.024 * S, -L.halfL * 0.72],
        [sx * (L.maxHalfW * 0.94), L.shroudY0 + 0.028 * S, -L.halfL * 0.16],
        [sx * (L.maxHalfW * 0.62), L.shroudY0 + 0.022 * S, L.halfL * 0.42]
      ];
      const railGeo = makeTaperedTube(railPts, [0.011 * S, 0.013 * S, 0.009 * S], 16, 8, { capEnds: true });
      const rail = makeMesh(`iron_side_bumper_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
      animGroup.add(rail);
      railGeo.dispose();
    }
  }

  // 8. Rear Heel Rest, Louver Vent & Articulated 360 Swivel Cord Boot (Back-3/4 Polish)
  const heelRest = markNamedPart(makeMesh(
    'iron_rear_heel_rest',
    makeRoundedBox(L.maxHalfW * 1.48, 0.155 * S, 0.064 * S, 0.018 * S, 2, roleProfile.smoothness),
    matShroud
  ));
  heelRest.position.set(0, L.tankY0 + 0.088 * S, -L.halfL + 0.036 * S);
  animGroup.add(heelRest);

  const heelPadGeo = makeRoundedBox(0.048 * S, 0.095 * S, 0.022 * S, 0.008 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    const pad = makeMesh(`iron_heel_pad_${sx > 0 ? 'l' : 'r'}`, heelPadGeo, matRubber);
    pad.position.set(sx * (L.maxHalfW * 0.52), L.tankY0 + 0.085 * S, -L.halfL + 0.006 * S);
    animGroup.add(pad);
  }
  heelPadGeo.dispose();

  const rearVent = makeMesh(
    'iron_rear_vent_panel',
    makeRecessedPanel(L.maxHalfW * 0.62, 0.072 * S, 0.028 * S, 0.012 * S, 0.012 * S, 0.004 * S),
    matRubber
  );
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.tankY0 + 0.118 * S, -L.halfL + 0.008 * S);
  animGroup.add(rearVent);

  const cordBootPivot = markNamedPart(mountPivotAtLocal('cord_boot_pivot', animGroup, [0, L.tankY0 + 0.042 * S, -L.halfL + 0.012 * S], {
    role: 'swivel_boot',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-35, 35], y: [-45, 45] }
  }));

  const bootGeo = makeLatheProfile([
    [0, 0], [L.rBoot, 0.006 * S], [L.rBoot * 0.92, 0.024 * S],
    [L.rBoot * 0.72, 0.056 * S], [L.rBoot * 0.52, 0.086 * S], [0, 0.090 * S]
  ], 14);
  const bootMesh = markNamedPart(makeMesh('iron_cord_strain_boot', bootGeo, matRubber));
  bootMesh.rotation.x = -Math.PI * 0.5 + 0.25;
  cordBootPivot.add(bootMesh);
  bootGeo.dispose();

  const bootCollarGeo = makeLatheProfile([
    [0, 0], [L.rBoot * 1.15, 0.003 * S], [L.rBoot * 1.15, 0.016 * S], [0, 0.018 * S]
  ], 14);
  const bootCollar = makeMesh('iron_cord_boot_collar', bootCollarGeo, matChrome);
  bootCollar.rotation.x = -Math.PI * 0.5 + 0.25;
  cordBootPivot.add(bootCollar);
  bootCollarGeo.dispose();

  const cordTailPts = [
    [0, -0.018 * S, -0.072 * S],
    [0.028 * S, -0.052 * S, -0.145 * S],
    [0.095 * S, -0.072 * S, -0.178 * S],
    [0.145 * S, -0.074 * S, -0.120 * S]
  ];
  const cordGeo = makeTaperedTube(cordTailPts, [L.rCord, L.rCord * 0.95, L.rCord * 0.92, L.rCord * 0.88], 16, 10, { capEnds: true });
  const cordMesh = makeMesh('iron_braided_cord_stub', cordGeo, matRubber);
  cordBootPivot.add(cordMesh);
  cordGeo.dispose();

  // 9. Standard Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, L.handleTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('steam_fx', animGroup, [0, L.baseY + L.soleH * 0.5, L.halfL + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_iron_main',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}