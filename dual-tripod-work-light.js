// Asset: dual_tripod_work_light | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (Sub-Archetype: 16C_precision_machinery) | RigClass: rotary_mechanism

export const meta = {
  id: 'dual_tripod_work_light',
  name: 'Dual Tripod Work Light',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.5,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lighting_source', 'customizable_colorway', 'emissive_indicator'],
  sceneTags: ['industrial', 'factory', 'light', 'machinery', 'tripod', 'prop', 'tool'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Industrial conduit pipe inlet for high-voltage tethering',
    vfx_origin: 'VFX spark/glare emission attachment node'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'industrial_grey', 'emergency_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tripodHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.45,
      min: 1.00,
      max: 1.95,
      step: 0.05
    },
    tripodSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.50,
      max: 0.90,
      step: 0.05
    },
    hasTopHandle: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Hazard Work Light',
      values: { colorway: 'hazard_yellow', accentColor: '', tripodHeight: 1.45, tripodSpread: 0.72, hasTopHandle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Low-Profile Work Light',
      values: { colorway: 'industrial_grey', accentColor: '', tripodHeight: 1.00, tripodSpread: 0.50, hasTopHandle: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand High-Stature Light Rig',
      values: { colorway: 'emergency_orange', accentColor: '', tripodHeight: 1.95, tripodSpread: 0.90, hasTopHandle: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Night-Shift Beacon',
      values: { colorway: 'hazard_yellow', accentColor: '#00E5FF', tripodHeight: 1.50, tripodSpread: 0.75, hasTopHandle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Broad High-Spread Emergency Stand',
      values: { colorway: 'emergency_orange', accentColor: '#FF9E2C', tripodHeight: 1.35, tripodSpread: 0.85, hasTopHandle: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'industrial_generator',
    'heavy_duty_cable_reel',
    'conduit_junction_box',
    'portable_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'industrial_grey', 'emergency_orange'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tripodHeight = clamp(options.tripodHeight, 1.00, 1.95, 1.45);
  const tripodSpread = clamp(options.tripodSpread, 0.50, 0.90, 0.72);
  const hasTopHandle = options.hasTopHandle !== undefined ? Boolean(options.hasTopHandle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, tripodHeight, tripodSpread, hasTopHandle, nightMode, scale: scaleVal
  });

  const PALETTES = {
    hazard_yellow:    { primary: '#E5A910', secondary: '#242528', metal: '#808992', light: '#FFFFE0', beacon: '#E53B3B' },
    industrial_grey:  { primary: '#5A626A', secondary: '#1D1E20', metal: '#9EABB5', light: '#E8F5E9', beacon: '#1098F7' },
    emergency_orange: { primary: '#FF5722', secondary: '#1A1B1D', metal: '#8E99A5', light: '#FFFDE7', beacon: '#F4D35E' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const mastH = tripodHeight * S;
  const spreadR = (tripodSpread * 0.5) * S;
  const collarY = mastH * 0.32;
  const barW = 0.56 * S;
  const barH = 0.055 * S;
  const barD = 0.055 * S;
  const lightW = 0.18 * S;
  const lightH = 0.13 * S;
  const lightD = 0.09 * S;
  const braceR = 0.016 * S;

  const L = strictLayout({ S, mastH, spreadR, collarY, barW, barH, barD, lightW, lightH, lightD, braceR });

  // PBR Materials Ladder (Ensuring robust roughness/metalness spread)
  const matPrimary = makeMat('mat_worklight_primary', 'primary_surface', { color: pal.primary, roughness: 0.42, metalness: 0.12 });
  const matSecondary = makeMat('mat_worklight_secondary', 'secondary_trim', { color: pal.secondary, roughness: 0.82, metalness: 0.04 });
  const matMetal = makeMat('mat_worklight_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
  const matBeacon = makeMat('mat_worklight_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.15, metalness: 0.2,
    emissive: beaconHex, emissiveIntensity: nightMode ? 2.5 : 0.2,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.2,
    nightEmissive: beaconHex, nightEmissiveIntensity: 2.5,
    nightUseAccent: true
  });
  const matGlow = makeMat('mat_worklight_glow', 'emissive_core', {
    color: pal.light, roughness: 0.10, metalness: 0.05,
    emissive: pal.light, emissiveIntensity: nightMode ? 4.8 : 0.4,
    dayEmissive: pal.light, dayEmissiveIntensity: 0.4,
    nightEmissive: pal.light, nightEmissiveIntensity: 4.8
  });
  const matGlass = makeMat('mat_worklight_glass', 'glass_clear', { color: '#FFFFFF', opacity: 0.4, transparent: true, roughness: 0.08, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_worklight_primary) matByName.mat_worklight_primary.color.set(p.primary);
    if (matByName.mat_worklight_secondary) matByName.mat_worklight_secondary.color.set(p.secondary);
    if (matByName.mat_worklight_metal) matByName.mat_worklight_metal.color.set(p.metal);
    if (matByName.mat_worklight_beacon) {
      matByName.mat_worklight_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_worklight_beacon, bHex, 0.2);
      setNightEmissive(matByName.mat_worklight_beacon, bHex, 2.5);
    }
    if (matByName.mat_worklight_glow) {
      matByName.mat_worklight_glow.color.set(p.light);
      setDayEmissive(matByName.mat_worklight_glow, p.light, 0.4);
      setNightEmissive(matByName.mat_worklight_glow, p.light, 4.8);
    }
  });

  // 1. Central Tripod Column Assembly
  const mainColGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.mastH, 0.042 * S, 0.008 * S, 1, 2.5));
  const mainCol = markNamedPart(makeMesh('tripod_main_column', mainColGeo, matSecondary));
  mainCol.position.set(0, L.mastH * 0.5, 0);
  animGroup.add(mainCol);
  mainColGeo.dispose();

  const legJointCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, 0.068 * S, 0.065 * S, 0.010 * S, 1, 2.5));
  const legJointCollar = makeMesh('tripod_leg_collar', legJointCollarGeo, matPrimary);
  legJointCollar.position.set(0, L.collarY, 0);
  animGroup.add(legJointCollar);
  legJointCollarGeo.dispose();

  // 2. Tripod Three-Leg Setup (120-degree radial offset spacing)
  const legH = L.collarY * 1.35;
  const legThick = 0.024 * S;
  const legWidth = 0.034 * S;
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(legWidth, legH, legThick, 0.006 * S, 1, 2.5));

  for (let i = 0; i < 3; i++) {
    const angle = (i * 2 * Math.PI) / 3;
    const legContainer = makeGroup(`tripod_leg_root_${i}`);
    legContainer.position.set(0, L.collarY, 0);
    legContainer.rotation.y = angle;

    const legPivot = makeOffsetGroup(legContainer, `tripod_leg_pivot_${i}`, { rot: [0.42, 0, 0] });
    const legMesh = makeMesh(`tripod_leg_${i}`, legGeo, matPrimary);
    legMesh.position.set(0, -legH * 0.5, 0);
    legPivot.add(legMesh);

    // Dynamic ground brace connections
    const braceGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, legH * 0.65, 0.012 * S, 0.004 * S, 1, 2.2));
    const brace = makeMesh(`tripod_brace_${i}`, braceGeo, matMetal);
    brace.position.set(0, -legH * 0.35, legThick * 1.5);
    brace.rotation.x = -0.32;
    legPivot.add(brace);
    braceGeo.dispose();

    // Rubber footpads
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.024 * S, 0.046 * S, 0.006 * S, 1, 2.2));
    const pad = makeMesh(`tripod_foot_${i}`, padGeo, matSecondary);
    pad.position.set(0, -legH, 0);
    pad.rotation.x = -0.42;
    legPivot.add(pad);
    padGeo.dispose();

    animGroup.add(legContainer);
  }
  legGeo.dispose();

  // 3. Central Adjustment Fasteners & Structural Knobs
  const knobGeo = makeLatheProfile([[0, -0.016 * S], [0.034 * S, -0.012 * S], [0.034 * S, 0.012 * S], [0, 0.016 * S]], 10);
  const colKnob_1 = makeMesh('column_adjust_knob_1', knobGeo, matMetal);
  colKnob_1.position.set(0, L.collarY + 0.08 * S, L.braceR * 1.8);
  animGroup.add(colKnob_1);

  const colKnob_2 = makeMesh('column_adjust_knob_2', knobGeo, matMetal);
  colKnob_2.position.set(0, L.mastH * 0.72, L.braceR * 1.8);
  animGroup.add(colKnob_2);
  knobGeo.dispose();

  // 4. Horizontal Lighting Support Crossbar
  const crossbarCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.075 * S, 0.055 * S, 0.008 * S, 1, 2.5));
  const crossbarCollar = makeMesh('crossbar_collar', crossbarCollarGeo, matPrimary);
  crossbarCollar.position.set(0, L.mastH - L.barH * 0.5, 0);
  animGroup.add(crossbarCollar);
  crossbarCollarGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barW, L.barH, L.barD, 0.008 * S, 1, 2.5));
  const crossbar = markNamedPart(makeMesh('crossbar_horizontal', barGeo, matPrimary));
  crossbar.position.set(0, L.mastH + L.barH * 0.5, 0);
  animGroup.add(crossbar);
  barGeo.dispose();

  // Status Beacon Light on horizontal center point
  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.024 * S, 0.036 * S], [0, 0.042 * S]], 12);
  const beaconBase = makeMesh('status_beacon_base', beaconBaseGeo, matSecondary);
  beaconBase.position.set(0, L.mastH + L.barH, 0);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.018 * S, 0.024 * S], [0.008 * S, 0.036 * S], [0, 0.042 * S]], 12);
  const beaconDome = makeMesh('status_beacon_dome', beaconDomeGeo, matBeacon);
  beaconDome.position.set(0, L.mastH + L.barH + 0.036 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  // 5. Dual Rotary Lighting Fixtures Assembly
  // Left and Right Pivot mounts on crossbar ends
  const leftX = -L.barW * 0.38;
  const rightX = L.barW * 0.38;
  const lightOffsetY = L.mastH + L.barH + L.lightH * 0.5 + 0.04 * S;

  const yokeProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.lightH * 1.1, 0.028 * S, 0.006 * S, 1, 2.2));
  const lightBodyPanelGeo = makeRecessedPanel(L.lightW, L.lightH, L.lightD, 0.018 * S, 0.024 * S, 0.006 * S, { upAxis: '+z' });
  const lightHeatSinksGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, L.lightH * 0.8, 0.014 * S, 0.002 * S, 1, 2.0));
  const lightBackHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.016 * S, 0.038 * S, 0.004 * S, 1, 2.0));

  for (const [sideTag, sideX, spinSign] of [['left', leftX, -1], ['right', rightX, 1]]) {
    // Rotating Yoke (Yaw axis rotation setup)
    const yawPivot = markNamedPart(mountPivotAtLocal(`light_yaw_${sideTag}`, animGroup, [sideX, L.mastH + L.barH, 0], {
      role: `light_yaw_${sideTag}`,
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['y'],
      limitsDeg: { y: [-135, 135] }
    }));
    
    // Static Yoke Mount Base
    const baseBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, 2.5));
    const baseBlock = makeMesh(`yoke_mount_${sideTag}`, baseBlockGeo, matMetal);
    yawPivot.add(baseBlock);
    baseBlockGeo.dispose();

    // Yaw Yoke Prongs
    const yokeProngLeft = makeMesh(`yoke_prong_l_${sideTag}`, yokeProngGeo, matPrimary);
    yokeProngLeft.position.set(-L.lightW * 0.58, L.lightH * 0.55, 0);
    yawPivot.add(yokeProngLeft);

    const yokeProngRight = makeMesh(`yoke_prong_r_${sideTag}`, yokeProngGeo, matPrimary);
    yokeProngRight.position.set(L.lightW * 0.58, L.lightH * 0.55, 0);
    yawPivot.add(yokeProngRight);

    // Rotating Fixture Housing (Pitch axis rotation setup)
    const pitchPivot = markNamedPart(mountPivotAtLocal(`light_pitch_${sideTag}`, yawPivot, [0, L.lightH * 0.72, 0], {
      role: `light_pitch_${sideTag}`,
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 90] }
    }));

    const housingOffset = makeOffsetGroup(pitchPivot, `housing_offset_${sideTag}`, { rot: [0.12 * spinSign, 0, 0] });

    const housing = markNamedPart(makeMesh(`light_housing_${sideTag}`, lightBodyPanelGeo, matPrimary));
    housingOffset.add(housing);

    // Internal Reflector & LED Panel inside recess
    const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightW * 0.88, L.lightH * 0.88, 0.016 * S, 0.004 * S, 1, 2.2));
    const reflector = makeMesh(`light_reflector_${sideTag}`, reflectorGeo, matGlow);
    reflector.position.set(0, 0, L.lightD * 0.36);
    housingOffset.add(reflector);
    reflectorGeo.dispose();

    // Protective Glass Shield Lens
    const glassLensGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lightW * 0.94, L.lightH * 0.94, 0.006 * S, 0.004 * S, 1, 2.2));
    const glassLens = makeMesh(`light_lens_${sideTag}`, glassLensGeo, matGlass);
    glassLens.position.set(0, 0, L.lightD * 0.45);
    housingOffset.add(glassLens);
    glassLensGeo.dispose();

    // Heavy Duty Extruded Heat-Sink Fins on back
    for (let f = -3; f <= 3; f++) {
      const sink = makeMesh(`heat_sink_${sideTag}_${f}`, lightHeatSinksGeo, matSecondary);
      sink.position.set(f * 0.018 * S, 0, -L.lightD * 0.55);
      housingOffset.add(sink);
    }

    // Rear adjustment bar handles
    if (hasTopHandle) {
      const backHandle = makeMesh(`light_handle_${sideTag}`, lightBackHandleGeo, matSecondary);
      backHandle.position.set(0, L.lightH * 0.42, -L.lightD * 0.55 - 0.016 * S);
      housingOffset.add(backHandle);
    }

    // Power socket decaling on rear panels
    const matSpecsDecal = makeCanvasDecal(`mat_specs_decal_${sideTag}`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1A1A1A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E5A910';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, w - 8, h - 8);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.fillText('RD-2026', 12, 28, w - 24);
      ctx2d.font = '12px sans-serif';
      ctx2d.fillText('VOLTS: 240V AC', 12, 48, w - 24);
      ctx2d.fillText('IP65 INDUSTRIAL', 12, 68, w - 24);
    }, { width: 128, height: 128, roughness: 0.44, metalness: 0.1 });

    mountSurfaceDecal(`specs_plate_${sideTag}`, housing, matSpecsDecal, [0.12 * S, 0.08 * S], {
      face: '-z',
      offsetUV: [0, -0.01 * S],
      surfaceOffset: 0.0045 * S,
      parent: housingOffset
    });
  }

  yokeProngGeo.dispose();
  lightBodyPanelGeo.dispose();
  lightHeatSinksGeo.dispose();
  lightBackHandleGeo.dispose();

  // Attach System Interface Sockets & Colliders
  addSocket('port_a', animGroup, [0, L.collarY * 0.25, -0.024 * S], [Math.PI / 2, 0, 0], {
    accepts: ['pipe_port']
  });

  addSocket('vfx_origin', animGroup, [0, L.mastH + L.barH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  // Dual Structural Colliders covering tripod legs and main lighting head
  addCollider({
    name: 'col_tripod_base',
    type: 'capsule',
    parent: animGroup,
    center: [0, L.collarY * 0.5, 0],
    radius: L.spreadR * 0.88,
    height: L.collarY,
    axis: 'y',
    layer: 'mechanism'
  });

  addCollider({
    name: 'col_tripod_head',
    type: 'box',
    parent: animGroup,
    center: [0, L.mastH + L.barH * 0.5, 0],
    halfExtents: [L.barW * 0.55, 0.16 * S, 0.12 * S],
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: '16C_precision_machinery',
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}