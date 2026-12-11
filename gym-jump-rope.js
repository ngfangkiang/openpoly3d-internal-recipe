// Asset: gym_jump_rope | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Pro coiled speed jump rope with ergonomic knurled handles, digital jump counter pod,
// ball-bearing swivels, dual-loop cable, optional weighted collars, and interlocking gym mat tile.

export const meta = {
  id: 'gym_jump_rope',
  name: 'Gym Jump Rope',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'gym_cardio_prop', 'customizable_colorway', 'night_backlit_display'],
  sceneTags: ['gym', 'fitness', 'jump_rope', 'cardio', 'training', 'sports', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Right handle ergonomic grip center for pickup or display mounting',
    top_stack: 'Center resting zone above the coiled rope for small gym props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carbon_crimson',
      options: ['carbon_crimson', 'volt_titanium', 'cobalt_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.54,
      step: 0.02
    },
    hasGymMatPad: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    isWeightedPro: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Speed Jump Rope',
      values: { colorway: 'carbon_crimson', accentColor: '', coilWidth: 0.44, hasGymMatPad: true, isWeightedPro: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Speed Rope',
      values: { colorway: 'volt_titanium', accentColor: '', coilWidth: 0.36, hasGymMatPad: false, isWeightedPro: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Weighted Trainer',
      values: { colorway: 'cobalt_brass', accentColor: '', coilWidth: 0.54, hasGymMatPad: true, isWeightedPro: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night HIIT Smart Rope',
      values: { colorway: 'carbon_crimson', accentColor: '#00E5FF', coilWidth: 0.46, hasGymMatPad: true, isWeightedPro: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Floor Studio Rope',
      values: { colorway: 'volt_titanium', accentColor: '#FF9E2C', coilWidth: 0.48, hasGymMatPad: false, isWeightedPro: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_hex_dumbbell_pair',
    'gym_kettlebell_set',
    'gym_plyo_jump_box',
    'gym_yoga_mat_rolled'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carbon_crimson', 'volt_titanium', 'cobalt_brass'], 'carbon_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilWidth = clamp(options.coilWidth, 0.36, 0.54, 0.44);
  const hasGymMatPad = options.hasGymMatPad !== undefined ? Boolean(options.hasGymMatPad) : true;
  const isWeightedPro = options.isWeightedPro !== undefined ? Boolean(options.isWeightedPro) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilWidth, hasGymMatPad, isWeightedPro, nightMode, scale: scaleVal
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
    carbon_crimson: {
      rubber: '#2B3038',
      matTile: '#232830',
      metal: '#7B8696',
      brass: '#D4A24C',
      cable: '#D63848',
      strap: '#383F4B',
      glow: '#00E5FF'
    },
    volt_titanium: {
      rubber: '#303640',
      matTile: '#262C34',
      metal: '#B8C4D0',
      brass: '#C8A858',
      cable: '#B8DC2E',
      strap: '#3A424E',
      glow: '#38F29A'
    },
    cobalt_brass: {
      rubber: '#263446',
      matTile: '#1F2B3A',
      metal: '#8A98A8',
      brass: '#DDA94A',
      cable: '#2F6FD6',
      strap: '#304056',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.carbon_crimson;
  const cableHex = resolveHex(accentColor, pal.cable);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const matH = hasGymMatPad ? 0.022 * S : 0;
  const rHandleMax = 0.0185 * S;
  const rCable = (isWeightedPro ? 0.0052 : 0.0038) * S;
  const rxCoil = coilWidth * 0.50 * S;
  const rzCoil = coilWidth * 0.31 * S;
  const coilCenterZ = -0.095 * S;
  const handleTotalLen = 0.185 * S;
  const handleOriginX = 0.064 * S;
  const handleOriginZ = 0.232 * S;
  const handleYawAbs = 0.255;
  const handleCenterY = matH + rHandleMax + (hasGymMatPad ? 0.004 * S : 0);
  const yCoilBase = matH + rCable;
  const matW = Math.max(coilWidth * S + 0.11 * S, 0.50 * S);
  const matD = 0.56 * S;
  const smoothVal = roleProfile && roleProfile.smoothness ? roleProfile.smoothness : 2.5;
  const weatherVal = roleProfile && roleProfile.weatheringPreset ? roleProfile.weatheringPreset : 'subtle';

  const L = strictLayout({
    S,
    matH,
    matW,
    matD,
    rHandleMax,
    rCable,
    rxCoil,
    rzCoil,
    coilCenterZ,
    handleTotalLen,
    handleOriginX,
    handleOriginZ,
    handleYawAbs,
    handleCenterY,
    yCoilBase,
    smoothVal
  });

  const matRubber = makeMat('mat_rope_rubber', 'primary_surface', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'knurled_grip',
    weathering: weatherVal
  });
  const matMatTile = makeMat('mat_gym_floor_tile', 'stone_mineral', {
    color: pal.matTile,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: weatherVal
  });
  const matStrap = makeMat('mat_rope_strap', 'cloth_accent', {
    color: pal.strap,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matCable = makeMat('mat_rope_cable', 'secondary_trim', {
    color: cableHex,
    roughness: 0.42,
    metalness: 0.06,
    surfaceFinish: 'satin'
  });
  const matMetal = makeMat('mat_rope_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: 'none'
  });
  const matBrass = makeMat('mat_rope_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    weathering: 'none'
  });
  const matGlass = makeMat('mat_counter_glass', 'glass_clear', {
    color: '#A8DDF5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.32,
    depthWrite: false
  });
  const matGlow = makeMat('mat_rope_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCounterDecal = makeCanvasDecal('mat_counter_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1720';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3C4C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#5CF2FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0428', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#9CE8A8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('04:15  |  54 KCAL', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 256,
    height: 128,
    roughness: 0.22,
    metalness: 0.05,
    transparent: false,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.15 : 0.20,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carbon_crimson;
    const cHex = rHex(applied.accentColor, p.cable);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rope_rubber) matByName.mat_rope_rubber.color.set(p.rubber);
    if (matByName.mat_gym_floor_tile) matByName.mat_gym_floor_tile.color.set(p.matTile);
    if (matByName.mat_rope_strap) matByName.mat_rope_strap.color.set(p.strap);
    if (matByName.mat_rope_cable) matByName.mat_rope_cable.color.set(cHex);
    if (matByName.mat_rope_metal) matByName.mat_rope_metal.color.set(p.metal);
    if (matByName.mat_rope_brass) matByName.mat_rope_brass.color.set(p.brass);
    if (matByName.mat_rope_glow) {
      matByName.mat_rope_glow.color.set(gHex);
      setDayEmissive(matByName.mat_rope_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_rope_glow, gHex, 1.45);
    }
    if (matByName.mat_counter_lcd_decal) {
      setDayEmissive(matByName.mat_counter_lcd_decal, gHex, 0.20);
      setNightEmissive(matByName.mat_counter_lcd_decal, gHex, 1.15);
    }
  });

  if (hasGymMatPad) {
    const tileGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.008 * S, 2, L.smoothVal);
    const tileMesh = markNamedPart(makeMesh('gym_mat_tile', tileGeo, matMatTile));
    tileMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(tileMesh);
    tileGeo.dispose();

    const tabPts = [
      [-0.022 * S, 0],
      [-0.018 * S, 0.012 * S],
      [-0.028 * S, 0.026 * S],
      [0.028 * S, 0.026 * S],
      [0.018 * S, 0.012 * S],
      [0.022 * S, 0]
    ];
    const tabGeo = makeBeveledExtrude(tabPts, L.matH * 0.78, 0.003 * S, {
      axis: 'y',
      cornerRadius: 0.004 * S,
      bevelSegments: 1
    });
    for (const [ti, sx, sz, ry] of [
      [1, 1, 0.14 * S, -Math.PI * 0.5],
      [2, 1, -0.14 * S, -Math.PI * 0.5],
      [3, -1, 0.14 * S, Math.PI * 0.5],
      [4, -1, -0.14 * S, Math.PI * 0.5]
    ]) {
      const tab = makeMesh(`gym_mat_tab_${ti}`, tabGeo, matMatTile);
      tab.rotation.y = ry;
      tab.position.set(sx * (L.matW * 0.5 - 0.004 * S), L.matH * 0.5, sz);
      animGroup.add(tab);
    }
    tabGeo.dispose();

    const matLogoDecal = makeCanvasDecal('mat_gym_mat_logo', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#6E7A8A';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C8D4E0';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PRO SPEED', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 80, roughness: 0.62, metalness: 0.08 });
    mountSurfaceDecal('gym_mat_logo_decal', tileMesh, matLogoDecal, [0.14 * S, 0.044 * S], {
      face: '+y',
      offsetUV: [L.matW * 0.30, -L.matD * 0.38],
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const studGeo = makeRoundedBox(0.022 * S, 0.006 * S, 0.022 * S, 0.003 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const stud = makeMesh(`gym_mat_corner_inlay_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, studGeo, matStrap);
        stud.position.set(sx * (L.matW * 0.5 - 0.036 * S), L.matH + 0.001 * S, sz * (L.matD * 0.5 - 0.036 * S));
        animGroup.add(stud);
      }
    }
    studGeo.dispose();
  }

  const barrelGeo = makeLatheProfile([
    [0, 0],
    [0.0135 * S, 0],
    [0.0158 * S, 0.014 * S],
    [0.0142 * S, 0.028 * S],
    [0.0142 * S, 0.132 * S],
    [0.0155 * S, 0.144 * S],
    [0.0115 * S, 0.150 * S],
    [0, 0.150 * S]
  ], 14);

  const gripSleeveGeo = makeLatheProfile([
    [0, 0.026 * S],
    [0.0156 * S, 0.026 * S],
    [0.0176 * S, 0.042 * S],
    [L.rHandleMax, 0.072 * S],
    [0.0178 * S, 0.106 * S],
    [0.0158 * S, 0.128 * S],
    [0, 0.128 * S]
  ], 16);

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.012 * S],
    [0.011 * S, -0.012 * S],
    [0.0155 * S, -0.005 * S],
    [0.0160 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 14));

  const bearingCupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.144 * S],
    [0.0150 * S, 0.144 * S],
    [0.0158 * S, 0.154 * S],
    [0.0124 * S, 0.166 * S],
    [0, 0.166 * S]
  ], 14));

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.164 * S],
    [0.0072 * S, 0.164 * S],
    [0.0064 * S, 0.180 * S],
    [0.0046 * S, L.handleTotalLen],
    [0, L.handleTotalLen]
  ], 12));

  const stopperGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.182 * S],
    [0.0076 * S, 0.182 * S],
    [0.0076 * S, 0.194 * S],
    [0.0056 * S, 0.198 * S],
    [0, 0.198 * S]
  ], 10));

  const weightCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.028 * S],
    [0.0125 * S, -0.028 * S],
    [0.0168 * S, -0.022 * S],
    [0.0168 * S, -0.008 * S],
    [0.0145 * S, -0.005 * S],
    [0, -0.005 * S]
  ], 14));

  const pommelRingGeo = new THREE.TorusGeometry(0.0156 * S, 0.0028 * S, 8, 18);
  const bearingRingGeo = new THREE.TorusGeometry(0.0148 * S, 0.0024 * S, 8, 18);
  const weightBandGeo = new THREE.TorusGeometry(0.0176 * S, 0.0026 * S, 8, 18);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.014 * S, 0.018 * S, 0.003 * S, 1, 2.5));
  const pinGeo = new THREE.CylinderGeometry(0.0026 * S, 0.0026 * S, 0.019 * S, 8);
  const cradleGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.092 * S, 0.005 * S, 1, 2.5);

  const swivelExits = {};
  const swivelDirs = {};
  let rightHandleGroup = null;

  for (const sgn of [1, -1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const yaw = -sgn * L.handleYawAbs;
    const hGroup = makeGroup(`handle_${tag}_assembly`);
    hGroup.position.set(sgn * L.handleOriginX, L.handleCenterY, L.handleOriginZ);
    hGroup.rotation.set(0, yaw, 0);
    animGroup.add(hGroup);
    if (tag === 'r') rightHandleGroup = hGroup;

    const dirX = -Math.sin(yaw);
    const dirZ = -Math.cos(yaw);
    swivelDirs[tag] = [dirX, 0, dirZ];
    swivelExits[tag] = [
      sgn * L.handleOriginX + dirX * (L.handleTotalLen + 0.010 * S),
      L.handleCenterY,
      L.handleOriginZ + dirZ * (L.handleTotalLen + 0.010 * S)
    ];

    const barrel = markNamedPart(makeMesh(`handle_body_${tag}`, barrelGeo, matMetal));
    barrel.rotation.x = -Math.PI * 0.5;
    hGroup.add(barrel);

    const grip = markNamedPart(makeMesh(`handle_grip_sleeve_${tag}`, gripSleeveGeo, matRubber));
    grip.rotation.x = -Math.PI * 0.5;
    hGroup.add(grip);

    const pommel = makeMesh(`handle_pommel_cap_${tag}`, pommelCapGeo, matMetal);
    pommel.rotation.x = -Math.PI * 0.5;
    hGroup.add(pommel);

    const pommelRing = makeMesh(`handle_pommel_ring_${tag}`, pommelRingGeo, matCable);
    pommelRing.position.set(0, 0, -0.020 * S);
    hGroup.add(pommelRing);

    const bearingCup = markNamedPart(makeMesh(`handle_bearing_cup_${tag}`, bearingCupGeo, matMetal));
    bearingCup.rotation.x = -Math.PI * 0.5;
    hGroup.add(bearingCup);

    const bearingRing = makeMesh(`handle_bearing_ring_${tag}`, bearingRingGeo, matGlow, false);
    bearingRing.position.set(0, 0, -0.148 * S);
    hGroup.add(bearingRing);

    const yoke = makeMesh(`handle_swivel_yoke_${tag}`, yokeGeo, matMetal);
    yoke.position.set(0, 0, -0.168 * S);
    hGroup.add(yoke);

    const pin = makeMesh(`handle_swivel_pin_${tag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(0, 0, -0.168 * S);
    hGroup.add(pin);

    const ferrule = makeMesh(`handle_cable_ferrule_${tag}`, ferruleGeo, matBrass);
    ferrule.rotation.x = -Math.PI * 0.5;
    hGroup.add(ferrule);

    const stopper = makeMesh(`handle_cable_stopper_${tag}`, stopperGeo, matMetal);
    stopper.rotation.x = -Math.PI * 0.5;
    hGroup.add(stopper);

    if (isWeightedPro) {
      const wCollar = markNamedPart(makeMesh(`weight_collar_${tag}`, weightCollarGeo, matBrass));
      wCollar.rotation.x = -Math.PI * 0.5;
      hGroup.add(wCollar);

      const wBand = makeMesh(`weight_band_${tag}`, weightBandGeo, matBrass);
      wBand.position.set(0, 0, -0.132 * S);
      hGroup.add(wBand);
    }

    if (hasGymMatPad) {
      const cradle = makeMesh(`gym_mat_cradle_${tag}`, cradleGeo, matStrap);
      cradle.position.set(0, -(L.handleCenterY - L.matH) + 0.005 * S, -0.078 * S);
      hGroup.add(cradle);
    }
  }

  barrelGeo.dispose();
  gripSleeveGeo.dispose();
  pommelCapGeo.dispose();
  bearingCupGeo.dispose();
  ferruleGeo.dispose();
  stopperGeo.dispose();
  weightCollarGeo.dispose();
  pommelRingGeo.dispose();
  bearingRingGeo.dispose();
  weightBandGeo.dispose();
  yokeGeo.dispose();
  pinGeo.dispose();
  cradleGeo.dispose();

  if (rightHandleGroup) {
    const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.015 * S, 0.056 * S, 0.004 * S, 2, 2.4));
    const podBody = markNamedPart(makeMesh('counter_pod_body', podBodyGeo, matRubber));
    podBody.position.set(0, L.rHandleMax + 0.002 * S, -0.095 * S);
    rightHandleGroup.add(podBody);
    podBodyGeo.dispose();

    const bezelGeo = makeRecessedPanel(0.022 * S, 0.005 * S, 0.036 * S, 0.003 * S, 0.0035 * S, 0.0012 * S, { upAxis: '+y' });
    const bezelMesh = makeMesh('counter_screen_frame', bezelGeo, matMetal);
    bezelMesh.position.set(0, L.rHandleMax + 0.010 * S, -0.098 * S);
    rightHandleGroup.add(bezelMesh);
    bezelGeo.dispose();

    mountSurfaceDecal('counter_screen_decal', bezelMesh, matCounterDecal, [0.016 * S, 0.030 * S], {
      face: '+y',
      surfaceOffset: 0.0022 * S,
      parent: rightHandleGroup
    });

    const glassGeo = makeRoundedBox(0.018 * S, 0.0025 * S, 0.032 * S, 0.001 * S, 1, 2.4);
    const glassMesh = makeMesh('counter_screen_glass', glassGeo, matGlass, false);
    glassMesh.position.set(0, L.rHandleMax + 0.0135 * S, -0.098 * S);
    rightHandleGroup.add(glassMesh);
    glassGeo.dispose();

    const btnGeo = makeRoundedBox(0.007 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.4);
    for (const [bi, bx] of [[1, -0.006 * S], [2, 0.006 * S]]) {
      const btn = makeMesh(bi === 1 ? 'counter_btn_mode' : 'counter_btn_reset', btnGeo, bi === 1 ? matCable : matBrass);
      btn.position.set(bx, L.rHandleMax + 0.0105 * S, -0.072 * S);
      rightHandleGroup.add(btn);
    }
    btnGeo.dispose();
  }

  const pExitL = swivelExits.l;
  const pExitR = swivelExits.r;
  const dL = swivelDirs.l;
  const dR = swivelDirs.r;

  const ropePts = [];
  ropePts.push([pExitL[0] - dL[0] * 0.018 * S, pExitL[1], pExitL[2] - dL[2] * 0.018 * S]);
  ropePts.push([pExitL[0] + dL[0] * 0.016 * S, pExitL[1] - 0.004 * S, pExitL[2] + dL[2] * 0.016 * S]);

  const thetaStart = 0.44 * Math.PI;
  const thetaEnd = 3.56 * Math.PI;
  const coilSteps = 64;
  for (let i = 0; i <= coilSteps; i++) {
    const u = i / coilSteps;
    const th = thetaStart + (thetaEnd - thetaStart) * u;
    const rScale = 1.0 - 0.14 * u;
    const x = L.rxCoil * rScale * Math.sin(th);
    const z = L.coilCenterZ + L.rzCoil * rScale * Math.cos(th);
    let y = L.yCoilBase;
    if (u < 0.08) {
      const k = 1 - u / 0.08;
      y = L.yCoilBase + (L.handleCenterY - L.yCoilBase) * k * k * 0.72;
    } else if (u > 0.92) {
      const k = (u - 0.92) / 0.08;
      y = L.yCoilBase + (L.handleCenterY - L.yCoilBase) * k * k * 0.72;
    } else {
      y = L.yCoilBase + 0.0018 * S * Math.sin(u * Math.PI);
    }
    ropePts.push([x, y, z]);
  }

  ropePts.push([pExitR[0] + dR[0] * 0.016 * S, pExitR[1] - 0.004 * S, pExitR[2] + dR[2] * 0.016 * S]);
  ropePts.push([pExitR[0] - dR[0] * 0.018 * S, pExitR[1], pExitR[2] - dR[2] * 0.018 * S]);

  const ropeGeo = makeTaperedTube(ropePts, L.rCable, 96, 10, {
    profile: 'round',
    capEnds: true
  });
  const ropeMesh = markNamedPart(makeMesh('jump_rope_cable', ropeGeo, matCable));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  const strapTh = 1.18 * Math.PI;
  const rOuterX = L.rxCoil * 0.965 * Math.sin(strapTh);
  const rOuterZ = L.coilCenterZ + L.rzCoil * 0.965 * Math.cos(strapTh);
  const rInnerX = L.rxCoil * 0.895 * Math.sin(strapTh);
  const rInnerZ = L.coilCenterZ + L.rzCoil * 0.895 * Math.cos(strapTh);
  const strapMidX = (rOuterX + rInnerX) * 0.5;
  const strapMidZ = (rOuterZ + rInnerZ) * 0.5;
  const strapRadX = Math.cos(strapTh);
  const strapRadZ = -Math.sin(strapTh);
  const strapYaw = Math.atan2(strapRadX, strapRadZ);

  const strapGroup = makeGroup('rope_keeper_assembly');
  strapGroup.position.set(strapMidX, L.yCoilBase + 0.001 * S, strapMidZ);
  strapGroup.rotation.y = strapYaw;
  animGroup.add(strapGroup);

  const strapHalfW = 0.022 * S;
  const strapHalfH = L.rCable + 0.0032 * S;
  const strapLoopPts = [
    [-strapHalfW, -strapHalfH * 0.72, 0],
    [0, -strapHalfH * 0.88, 0],
    [strapHalfW, -strapHalfH * 0.72, 0],
    [strapHalfW + 0.003 * S, 0, 0],
    [strapHalfW, strapHalfH, 0],
    [0, strapHalfH * 1.12, 0],
    [-strapHalfW, strapHalfH, 0],
    [-strapHalfW - 0.003 * S, 0, 0]
  ];
  const strapGeo = makeTaperedTube(strapLoopPts, 0.0032 * S, 24, 8, {
    closed: true,
    profile: 'strap',
    aspect: 2.2
  });
  const strapMesh = markNamedPart(makeMesh('rope_keeper_strap', strapGeo, matStrap));
  strapGroup.add(strapMesh);
  strapGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.006 * S, 0.018 * S, 0.002 * S, 1, 2.4));
  const buckleMesh = makeMesh('rope_keeper_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0, strapHalfH + 0.002 * S, 0);
  strapGroup.add(buckleMesh);
  buckleGeo.dispose();

  const tabGeo = makeRoundedBox(0.014 * S, 0.004 * S, 0.014 * S, 0.0015 * S, 1, 2.4);
  const tabMesh = makeMesh('rope_keeper_tab', tabGeo, matCable);
  tabMesh.position.set(strapHalfW * 0.65, strapHalfH + 0.0015 * S, 0);
  strapGroup.add(tabMesh);
  tabGeo.dispose();

  if (isWeightedPro) {
    const sleevePts = [];
    const sleeveSteps = 16;
    const thA = 0.88 * Math.PI;
    const thB = 1.08 * Math.PI;
    for (let i = 0; i <= sleeveSteps; i++) {
      const f = i / sleeveSteps;
      const th = thA + (thB - thA) * f;
      const uApprox = (th - thetaStart) / (thetaEnd - thetaStart);
      const rSc = 1.0 - 0.14 * uApprox;
      sleevePts.push([
        L.rxCoil * rSc * Math.sin(th),
        L.yCoilBase + 0.001 * S,
        L.coilCenterZ + L.rzCoil * rSc * Math.cos(th)
      ]);
    }
    const sleeveGeo = makeTaperedTube(sleevePts, L.rCable + 0.0034 * S, 24, 12, {
      profile: 'round',
      capEnds: true
    });
    const sleeveMesh = markNamedPart(makeMesh('rope_abrasion_sleeve', sleeveGeo, matRubber));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const sleeveCapGeo = new THREE.TorusGeometry(L.rCable + 0.0036 * S, 0.0022 * S, 8, 14);
    for (const [ci, pt, nextPt] of [
      [1, sleevePts[0], sleevePts[1]],
      [2, sleevePts[sleeveSteps], sleevePts[sleeveSteps - 1]]
    ]) {
      const cap = makeMesh(`rope_sleeve_cap_${ci}`, sleeveCapGeo, matBrass);
      cap.position.set(pt[0], pt[1], pt[2]);
      cap.lookAt(nextPt[0], nextPt[1], nextPt[2]);
      animGroup.add(cap);
    }
    sleeveCapGeo.dispose();
  }

  addSocket('grip', animGroup, [-L.handleOriginX - Math.sin(L.handleYawAbs) * 0.08 * S, L.handleCenterY, L.handleOriginZ - Math.cos(L.handleYawAbs) * 0.08 * S], [0, 0, 0], {
    provides: 'tool',
    accepts: []
  });
  addSocket('top_stack', animGroup, [0, L.yCoilBase + L.rCable * 2.2, L.coilCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_jump_rope_main',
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