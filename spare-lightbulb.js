// Asset: spare_lightbulb | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi spare lightbulb with Edison screw base, sculpted internal filament, and optional kraft cradle.
// Rig: static_diorama (core_pivot energy core) | Align: auto-bottom | Sockets: pickup_center, top_stack.

export const meta = {
  id: 'spare_lightbulb',
  name: 'Spare Lightbulb',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'collectible_pickup', 'light_source', 'customizable_colorway'],
  sceneTags: ['lightbulb', 'bulb', 'spare', 'lamp', 'lighting', 'workshop', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass for handheld pickup or workshop shelf placement',
    top_stack: 'Crown apex of glass envelope for subtle glow or status VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_edison',
      options: ['warm_edison', 'daylight_led', 'vintage_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bulbShape: {
      type: 'select',
      group: 'structure',
      default: 'classic_a19',
      options: ['classic_a19', 'edison_teardrop', 'globe_g40']
    },
    hasProtectiveCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bulbHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.34,
      max: 0.54,
      step: 0.02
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
      label: 'Warm Edison Spare',
      values: {
        colorway: 'warm_edison',
        accentColor: '',
        bulbShape: 'classic_a19',
        hasProtectiveCradle: true,
        bulbHeight: 0.42,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Bare Compact Bulb',
      values: {
        colorway: 'daylight_led',
        accentColor: '',
        bulbShape: 'classic_a19',
        hasProtectiveCradle: false,
        bulbHeight: 0.34,
        nightMode: false,
        scale: 0.80
      }
    },
    grand_max: {
      label: 'Grand Vintage Globe',
      values: {
        colorway: 'vintage_amber',
        accentColor: '',
        bulbShape: 'globe_g40',
        hasProtectiveCradle: true,
        bulbHeight: 0.54,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Glowing Night Filament',
      values: {
        colorway: 'warm_edison',
        accentColor: '#FF9E2C',
        bulbShape: 'edison_teardrop',
        hasProtectiveCradle: true,
        bulbHeight: 0.44,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Bare Teardrop Filament',
      values: {
        colorway: 'daylight_led',
        accentColor: '#00E5FF',
        bulbShape: 'edison_teardrop',
        hasProtectiveCradle: false,
        bulbHeight: 0.46,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'workshop_desk_lamp',
    'vintage_wall_sconce',
    'portable_work_lantern',
    'electrical_fuse_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
    makeRecessedPanel, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_edison', 'daylight_led', 'vintage_amber'], 'warm_edison');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bulbShape = pick(options.bulbShape, ['classic_a19', 'edison_teardrop', 'globe_g40'], 'classic_a19');
  const hasProtectiveCradle = options.hasProtectiveCradle !== undefined ? Boolean(options.hasProtectiveCradle) : true;
  const bulbHeight = clamp(options.bulbHeight, 0.34, 0.54, 0.42);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, bulbShape, hasProtectiveCradle, bulbHeight, nightMode, scale: S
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
    warm_edison: {
      metal: '#D4A24C',
      kraft: '#C89D6C',
      glass: '#FFF6E5',
      filament: '#FF9E2C',
      stem: '#E2EBF2',
      copper: '#C97A4A',
      insulator: '#2A2F38',
      labelBg: '#F6E7CF',
      labelInk: '#3E2B14'
    },
    daylight_led: {
      metal: '#B8C4D0',
      kraft: '#A9B2BC',
      glass: '#E4F6FF',
      filament: '#00E5FF',
      stem: '#EEF5FB',
      copper: '#A6B4C2',
      insulator: '#262C36',
      labelBg: '#EDF4FA',
      labelInk: '#1F3247'
    },
    vintage_amber: {
      metal: '#B5853E',
      kraft: '#A87B4C',
      glass: '#FFE4B5',
      filament: '#FF7B29',
      stem: '#E6DCC8',
      copper: '#B86A3B',
      insulator: '#241F1C',
      labelBg: '#F0DEC0',
      labelInk: '#4A2C14'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_edison;
  const filamentHex = resolveHex(accentColor, pal.filament);

  const totalBulbH = bulbHeight * S;
  const baseH = totalBulbH * 0.28;
  const glassH = totalBulbH * 0.72;
  const rBase = 0.056 * S;
  const rNeck = 0.062 * S;
  const rBelly = bulbShape === 'globe_g40'
    ? 0.142 * S
    : (bulbShape === 'edison_teardrop' ? 0.106 * S : 0.122 * S);

  const cradleH = baseH * 1.14;
  const cradleWall = 0.018 * S;
  const cradleW = rBase * 2.55 + cradleWall * 2;
  const cradleD = cradleW;
  const cradleRecess = cradleH * 0.72;
  const cradleFloorY = cradleH - cradleRecess;
  const bulbY0 = hasProtectiveCradle ? cradleFloorY - 0.004 * S : 0;
  const neckTopY = bulbY0 + baseH;
  const glassTopY = neckTopY + glassH;
  const filamentCenterY = neckTopY + glassH * (bulbShape === 'globe_g40' ? 0.50 : 0.46);

  const L = strictLayout({
    S,
    totalBulbH,
    baseH,
    glassH,
    rBase,
    rNeck,
    rBelly,
    cradleH,
    cradleWall,
    cradleW,
    cradleD,
    cradleRecess,
    cradleFloorY,
    bulbY0,
    neckTopY,
    glassTopY,
    filamentCenterY,
    totalH: glassTopY + (bulbShape === 'edison_teardrop' ? 0.018 * S : 0.006 * S)
  });

  const matMetal = makeMat('mat_bulb_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matCopper = makeMat('mat_bulb_copper', 'metal_hardware', {
    color: pal.copper,
    roughness: 0.28,
    metalness: 0.54,
    hdrMetalness: 0.86
  });
  const matInsulator = makeMat('mat_bulb_insulator', 'secondary_trim', {
    color: pal.insulator,
    roughness: 0.44,
    metalness: 0.04
  });
  const matStem = makeMat('mat_bulb_stem', 'primary_surface', {
    color: pal.stem,
    roughness: 0.26,
    metalness: 0.06
  });
  const matKraft = makeMat('mat_cradle_kraft', 'wood_natural', {
    color: pal.kraft,
    roughness: 0.86,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: colorway === 'vintage_amber' ? 0.42 : 0.34,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matFilament = makeMat('mat_bulb_filament', 'emissive_core', {
    color: filamentHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: filamentHex,
    emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: filamentHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: filamentHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_edison;
    const fHex = rHex(applied.accentColor, p.filament);
    if (matByName.mat_bulb_metal) matByName.mat_bulb_metal.color.set(p.metal);
    if (matByName.mat_bulb_copper) matByName.mat_bulb_copper.color.set(p.copper);
    if (matByName.mat_bulb_insulator) matByName.mat_bulb_insulator.color.set(p.insulator);
    if (matByName.mat_bulb_stem) matByName.mat_bulb_stem.color.set(p.stem);
    if (matByName.mat_cradle_kraft) matByName.mat_cradle_kraft.color.set(p.kraft);
    if (matByName.mat_bulb_glass) {
      matByName.mat_bulb_glass.color.set(p.glass);
      matByName.mat_bulb_glass.opacity = applied.colorway === 'vintage_amber' ? 0.42 : 0.34;
    }
    if (matByName.mat_bulb_filament) {
      matByName.mat_bulb_filament.color.set(fHex);
      setDayEmissive(matByName.mat_bulb_filament, fHex, 0.28);
      setNightEmissive(matByName.mat_bulb_filament, fHex, 1.55);
    }
  });

  // 1. Edison Screw Base Assembly
  const solderGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.bulbY0],
    [L.rBase * 0.44, L.bulbY0],
    [L.rBase * 0.48, L.bulbY0 + 0.010 * S],
    [0, L.bulbY0 + 0.012 * S]
  ], 16));
  animGroup.add(markNamedPart(makeMesh('bulb_solder_tip', solderGeo, matMetal)));
  solderGeo.dispose();

  const insulatorGeo = makeLatheProfile([
    [0, L.bulbY0 + 0.008 * S],
    [L.rBase * 0.46, L.bulbY0 + 0.008 * S],
    [L.rBase * 0.84, L.bulbY0 + L.baseH * 0.26],
    [0, L.bulbY0 + L.baseH * 0.28]
  ], 18);
  animGroup.add(markNamedPart(makeMesh('bulb_insulator_cone', insulatorGeo, matInsulator)));
  insulatorGeo.dispose();

  const screwShellGeo = makeLatheProfile([
    [0, L.bulbY0 + L.baseH * 0.22],
    [L.rBase * 0.86, L.bulbY0 + L.baseH * 0.22],
    [L.rBase * 0.96, L.bulbY0 + L.baseH * 0.32],
    [L.rBase * 0.96, L.bulbY0 + L.baseH * 0.84],
    [L.rNeck * 0.98, L.neckTopY],
    [0, L.neckTopY]
  ], 20);
  animGroup.add(markNamedPart(makeMesh('bulb_screw_shell', screwShellGeo, matMetal)));
  screwShellGeo.dispose();

  const threadGeo = new THREE.TorusGeometry(L.rBase * 0.96, 0.0075 * S, 8, 22);
  for (let i = 0; i < 4; i++) {
    const ty = L.bulbY0 + L.baseH * (0.36 + i * 0.14);
    const thread = makeMesh(`bulb_screw_thread_${i + 1}`, threadGeo, matMetal);
    thread.rotation.set(Math.PI * 0.5 + 0.055, 0, 0);
    thread.position.set(0, ty, 0);
    animGroup.add(thread);
  }
  threadGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.neckTopY - 0.016 * S],
    [L.rNeck * 1.08, L.neckTopY - 0.016 * S],
    [L.rNeck * 1.12, L.neckTopY + 0.004 * S],
    [L.rNeck * 1.02, L.neckTopY + 0.018 * S],
    [0, L.neckTopY + 0.018 * S]
  ], 20));
  animGroup.add(markNamedPart(makeMesh('bulb_neck_collar', collarGeo, matMetal)));
  collarGeo.dispose();

  const crimpGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const crimp = makeMesh(`bulb_collar_crimp_${i + 1}`, crimpGeo, matMetal);
    crimp.position.set(Math.cos(ang) * L.rNeck * 1.09, L.neckTopY - 0.004 * S, Math.sin(ang) * L.rNeck * 1.09);
    animGroup.add(crimp);
  }
  crimpGeo.dispose();

  // 2. Internal Glass Stem, Support Wires & Glowing Filament Core
  const stemTopY = L.neckTopY + L.glassH * 0.34;
  const stemGeo = makeLatheProfile([
    [0, L.neckTopY + 0.006 * S],
    [L.rNeck * 0.56, L.neckTopY + 0.006 * S],
    [L.rNeck * 0.24, L.neckTopY + L.glassH * 0.14],
    [L.rNeck * 0.20, stemTopY - 0.014 * S],
    [L.rNeck * 0.32, stemTopY],
    [0, stemTopY + 0.004 * S]
  ], 14);
  animGroup.add(markNamedPart(makeMesh('bulb_inner_stem', stemGeo, matStem, false)));
  stemGeo.dispose();

  const exhaustGeo = makeLatheProfile([
    [0, stemTopY - 0.002 * S],
    [0.010 * S, stemTopY - 0.002 * S],
    [0.007 * S, stemTopY + 0.026 * S],
    [0, stemTopY + 0.032 * S]
  ], 10);
  animGroup.add(makeMesh('bulb_exhaust_tube', exhaustGeo, matStem, false));
  exhaustGeo.dispose();

  const wireTopY = L.neckTopY + L.glassH * (bulbShape === 'globe_g40' ? 0.56 : 0.54);
  const wireSpreadX = L.rBelly * 0.34;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const leadGeo = makeTaperedTube([
      [sx * 0.010 * S, stemTopY - 0.008 * S, 0],
      [sx * wireSpreadX * 0.65, stemTopY + (wireTopY - stemTopY) * 0.52, 0],
      [sx * wireSpreadX, wireTopY, 0]
    ], 0.0036 * S, 8, 6);
    animGroup.add(makeMesh(`bulb_lead_wire_${tag}`, leadGeo, matCopper, false));
    leadGeo.dispose();

    const supGeo = makeTaperedTube([
      [0, stemTopY + 0.018 * S, sx * 0.004 * S],
      [sx * wireSpreadX * 0.38, wireTopY + 0.022 * S, sx * 0.016 * S],
      [sx * wireSpreadX * 0.52, wireTopY + 0.042 * S, 0]
    ], 0.0026 * S, 8, 6);
    animGroup.add(makeMesh(`bulb_support_wire_${tag}`, supGeo, matMetal, false));
    supGeo.dispose();
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.filamentCenterY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const filRelBaseY = wireTopY - L.filamentCenterY;
  const filPeakY = filRelBaseY + 0.056 * S;
  const filPts = bulbShape === 'edison_teardrop'
    ? [
        [-wireSpreadX, filRelBaseY, 0],
        [-wireSpreadX * 0.72, filPeakY, 0.010 * S],
        [-wireSpreadX * 0.34, filRelBaseY - 0.022 * S, -0.008 * S],
        [0, filPeakY + 0.014 * S, 0.010 * S],
        [wireSpreadX * 0.34, filRelBaseY - 0.022 * S, -0.008 * S],
        [wireSpreadX * 0.72, filPeakY, 0.010 * S],
        [wireSpreadX, filRelBaseY, 0]
      ]
    : [
        [-wireSpreadX, filRelBaseY, 0],
        [-wireSpreadX * 0.62, filPeakY, 0],
        [-wireSpreadX * 0.25, filPeakY + 0.016 * S, 0],
        [0, filPeakY + 0.020 * S, 0],
        [wireSpreadX * 0.25, filPeakY + 0.016 * S, 0],
        [wireSpreadX * 0.62, filPeakY, 0],
        [wireSpreadX, filRelBaseY, 0]
      ];
  const filCoilGeo = makeTaperedTube(filPts, 0.0056 * S, 20, 8);
  corePivot.add(markNamedPart(makeMesh('bulb_filament_coil', filCoilGeo, matFilament, false)));
  filCoilGeo.dispose();

  const filBridgeGeo = makeTaperedTube([
    [-wireSpreadX * 0.52, filRelBaseY + 0.018 * S, -0.008 * S],
    [0, filRelBaseY + 0.030 * S, 0.010 * S],
    [wireSpreadX * 0.52, filRelBaseY + 0.018 * S, -0.008 * S]
  ], 0.0038 * S, 10, 6);
  corePivot.add(makeMesh('bulb_filament_bridge', filBridgeGeo, matFilament, false));
  filBridgeGeo.dispose();

  // 3. Outer Glass Envelope (Shape-Driven Silhouette)
  let glassPts;
  if (bulbShape === 'globe_g40') {
    glassPts = [
      [0, L.neckTopY + 0.004 * S],
      [L.rNeck * 0.96, L.neckTopY + 0.004 * S],
      [L.rNeck * 1.04, L.neckTopY + L.glassH * 0.14],
      [L.rBelly * 0.86, L.neckTopY + L.glassH * 0.32],
      [L.rBelly, L.neckTopY + L.glassH * 0.56],
      [L.rBelly * 0.88, L.neckTopY + L.glassH * 0.80],
      [L.rBelly * 0.50, L.neckTopY + L.glassH * 0.95],
      [0, L.glassTopY]
    ];
  } else if (bulbShape === 'edison_teardrop') {
    glassPts = [
      [0, L.neckTopY + 0.004 * S],
      [L.rNeck * 0.96, L.neckTopY + 0.004 * S],
      [L.rNeck * 1.12, L.neckTopY + L.glassH * 0.18],
      [L.rBelly * 0.98, L.neckTopY + L.glassH * 0.44],
      [L.rBelly, L.neckTopY + L.glassH * 0.62],
      [L.rBelly * 0.76, L.neckTopY + L.glassH * 0.84],
      [L.rBelly * 0.34, L.neckTopY + L.glassH * 0.96],
      [0, L.glassTopY]
    ];
  } else {
    glassPts = [
      [0, L.neckTopY + 0.004 * S],
      [L.rNeck * 0.96, L.neckTopY + 0.004 * S],
      [L.rNeck * 1.06, L.neckTopY + L.glassH * 0.18],
      [L.rBelly * 0.82, L.neckTopY + L.glassH * 0.38],
      [L.rBelly, L.neckTopY + L.glassH * 0.60],
      [L.rBelly * 0.84, L.neckTopY + L.glassH * 0.82],
      [L.rBelly * 0.44, L.neckTopY + L.glassH * 0.95],
      [0, L.glassTopY]
    ];
  }
  const glassGeo = makeLatheProfile(glassPts, 24);
  animGroup.add(markNamedPart(makeMesh('bulb_glass_envelope', glassGeo, matGlass, false)));
  glassGeo.dispose();

  const pipH = bulbShape === 'edison_teardrop' ? 0.020 * S : 0.008 * S;
  const pipGeo = makeLatheProfile([
    [0, L.glassTopY - 0.004 * S],
    [0.014 * S, L.glassTopY - 0.004 * S],
    [0.006 * S, L.glassTopY + pipH * 0.72],
    [0, L.glassTopY + pipH]
  ], 12);
  animGroup.add(makeMesh('bulb_top_pip', pipGeo, matGlass, false));
  pipGeo.dispose();

  // 4. Optional Protective Spare-Bulb Kraft Cradle & Spec Labels
  if (hasProtectiveCradle) {
    const cradleGeo = makeRecessedPanel(
      L.cradleW, L.cradleH, L.cradleD, L.cradleWall, L.cradleRecess, 0.010 * S,
      { upAxis: '+y' }
    );
    const cradleBox = markNamedPart(makeMesh('cradle_box_body', cradleGeo, matKraft));
    cradleBox.position.set(0, L.cradleH * 0.5, 0);
    animGroup.add(cradleBox);
    cradleGeo.dispose();

    const dieCutGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rNeck * 1.06, L.cradleH - 0.010 * S],
      [L.cradleW * 0.46, L.cradleH - 0.010 * S],
      [L.cradleW * 0.46, L.cradleH + 0.004 * S],
      [L.rNeck * 1.06, L.cradleH + 0.004 * S]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('cradle_inner_collar', dieCutGeo, matKraft)));
    dieCutGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.cradleH + 0.006 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    let bi = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`cradle_corner_rib_${bi++}`, bumperGeo, matKraft);
        bumper.position.set(sx * (L.cradleW * 0.5 - 0.008 * S), L.cradleH * 0.5, sz * (L.cradleD * 0.5 - 0.008 * S));
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();

    const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.032 * S, L.cradleD * 0.48, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const tab = makeMesh(`cradle_side_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matKraft);
      tab.position.set(sx * (L.cradleW * 0.5 + 0.004 * S), L.cradleH * 0.72, 0);
      animGroup.add(tab);
    }
    tabGeo.dispose();

    const wattText = bulbShape === 'globe_g40' ? '100W' : (bulbShape === 'edison_teardrop' ? '40W' : '60W');
    const matFrontLabel = makeCanvasDecal('mat_cradle_front_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.labelInk;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.labelInk;
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(wattText, w * 0.5, h * 0.38, w - 40);
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('SPARE BULB', w * 0.5, h * 0.74, w - 40);
    }, { width: 256, height: 160, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('cradle_front_label', cradleBox, matFrontLabel, [L.cradleW * 0.76, L.cradleH * 0.64], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matBackLabel = makeCanvasDecal('mat_cradle_back_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.labelBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.labelInk;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.labelInk;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.40, 26, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRAGILE', w * 0.5, h * 0.76, w - 36);
    }, { width: 256, height: 160, roughness: 0.78, metalness: 0.0 });
    mountSurfaceDecal('cradle_back_label', cradleBox, matBackLabel, [L.cradleW * 0.68, L.cradleH * 0.58], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('pickup_center', animGroup, [0, L.totalH * 0.5, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lightbulb_main',
    type: 'capsule',
    axis: 'y',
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