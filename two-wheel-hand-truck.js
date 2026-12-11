// Asset: two_wheel_hand_truck | Pack: factory_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'two_wheel_hand_truck',
  name: 'Two-Wheel Hand Truck',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'cargo_transport', 'customizable_colorway'],
  sceneTags: ['hand_truck', 'dolly', 'warehouse', 'factory', 'logistics', 'machinery', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cargo_slot_1: 'Top surface of the steel toe plate for mounting crates, drums, or boxed cargo',
    top_stack: 'Upper load anchor above cargo or top crossbar for stacked small parcels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_red',
      options: ['safety_red', 'hazard_yellow', 'factory_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    frameHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 1.05,
      max: 1.45,
      step: 0.05
    },
    handleStyle: {
      type: 'select',
      group: 'structure',
      default: 'dual_p_handle',
      options: ['dual_p_handle', 'continuous_loop', 'pin_handle']
    },
    hasCargoBundle: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Red Loaded Dolly',
      values: { colorway: 'safety_red', accentColor: '', frameHeight: 1.25, handleStyle: 'dual_p_handle', hasCargoBundle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pin-Handle Empty',
      values: { colorway: 'factory_blue', accentColor: '', frameHeight: 1.05, handleStyle: 'pin_handle', hasCargoBundle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Tall Loop Dolly',
      values: { colorway: 'hazard_yellow', accentColor: '', frameHeight: 1.45, handleStyle: 'continuous_loop', hasCargoBundle: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Shift Safety Dolly',
      values: { colorway: 'safety_red', accentColor: '#00E5FF', frameHeight: 1.30, handleStyle: 'dual_p_handle', hasCargoBundle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Empty Loop-Handle Truck',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', frameHeight: 1.20, handleStyle: 'continuous_loop', hasCargoBundle: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'heavy_pallet_jack',
    'industrial_shipping_crate',
    'warehouse_safety_bollard',
    'steel_cargo_drum'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_red', 'hazard_yellow', 'factory_blue'], 'safety_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const frameHeight = clamp(options.frameHeight, 1.05, 1.45, 1.25);
  const handleStyle = pick(options.handleStyle, ['dual_p_handle', 'continuous_loop', 'pin_handle'], 'dual_p_handle');
  const hasCargoBundle = options.hasCargoBundle !== undefined ? Boolean(options.hasCargoBundle) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, frameHeight, handleStyle, hasCargoBundle, nightMode, scale: S });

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
    safety_red:    { frame: '#C93B4B', steel: '#B8C4D0', accent: '#D4A24C', strap: '#E07A28', glow: '#FF9E2C' },
    hazard_yellow: { frame: '#E5A924', steel: '#AEB8C4', accent: '#3A414A', strap: '#2F6FD6', glow: '#00E5FF' },
    factory_blue:  { frame: '#2F6FD6', steel: '#C2CDD8', accent: '#E5A924', strap: '#C93B4B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rTube = 0.018 * S;
  const frameW = 0.44 * S;
  const railX = frameW * 0.5;
  const frameH = frameHeight * S;
  const frameZ = 0.02 * S;
  const toeW = 0.46 * S;
  const toeD = 0.27 * S;
  const toeThick = 0.018 * S;
  const rWheel = 0.135 * S;
  const tireW = 0.072 * S;
  const rRim = 0.078 * S;
  const rAxle = 0.016 * S;
  const axleY = rWheel;
  const axleZ = frameZ - 0.135 * S;
  const wheelX = railX + 0.088 * S;
  const crateW = 0.40 * S;
  const crateH = 0.44 * S;
  const crateD = 0.25 * S;

  const L = strictLayout({
    S, rTube, frameW, railX, frameH, frameZ,
    toeW, toeD, toeThick, rWheel, tireW, rRim, rAxle,
    axleY, axleZ, wheelX, crateW, crateH, crateD
  });

  const matFrame = makeMat('mat_truck_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.34, metalness: 0.40, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_truck_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRim = makeMat('mat_truck_rim', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_x'
  });
  const matTire = makeMat('mat_truck_tire', 'secondary_trim', {
    color: '#23272E', roughness: 0.88, metalness: 0.02,
    microKind: 'rubber', aoAxis: 'radial_x'
  });
  const matGrip = makeMat('mat_truck_grip', 'secondary_trim', {
    color: '#2C313A', roughness: 0.84, metalness: 0.03,
    microKind: 'knurled_grip'
  });
  const matAccent = makeMat('mat_truck_accent', 'metal_hardware', {
    color: pal.accent, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.86,
    aoAxis: 'radial_x'
  });
  const matCrate = makeMat('mat_truck_crate', 'wood_natural', {
    color: '#B68854', roughness: 0.76, metalness: 0.02
  });
  const matStrap = makeMat('mat_truck_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.82, metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_truck_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_truck_frame) matByName.mat_truck_frame.color.set(p.frame);
    if (matByName.mat_truck_steel) matByName.mat_truck_steel.color.set(p.steel);
    if (matByName.mat_truck_rim) matByName.mat_truck_rim.color.set(p.steel);
    if (matByName.mat_truck_accent) matByName.mat_truck_accent.color.set(p.accent);
    if (matByName.mat_truck_strap) matByName.mat_truck_strap.color.set(p.strap);
    if (matByName.mat_truck_led) {
      matByName.mat_truck_led.color.set(gHex);
      setDayEmissive(matByName.mat_truck_led, gHex, 0.22);
      setNightEmissive(matByName.mat_truck_led, gHex, 1.55);
    }
  });

  // 1. Primary Structure: Beveled Heavy-Gauge Steel Toe Plate & Tubular Upright Frame
  const toePts = [
    [-L.toeW * 0.5, -0.02 * S],
    [L.toeW * 0.5, -0.02 * S],
    [L.toeW * 0.47, L.toeD],
    [-L.toeW * 0.47, L.toeD]
  ];
  const toeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(toePts, L.toeThick, 0.005 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const toeMesh = markNamedPart(makeMesh('truck_toe_plate', toeGeo, matSteel));
  toeMesh.position.set(0, L.toeThick * 0.5, L.frameZ);
  animGroup.add(toeMesh);
  toeGeo.dispose();

  const toeLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.toeW * 0.90, L.toeThick * 0.55, 0.024 * S, 0.005 * S, 1, 2.6));
  const toeLip = makeMesh('truck_toe_bevel_lip', toeLipGeo, matSteel);
  toeLip.position.set(0, L.toeThick * 0.28, L.frameZ + L.toeD + 0.006 * S);
  animGroup.add(toeLip);
  toeLipGeo.dispose();

  const topRailY = handleStyle === 'continuous_loop' ? L.frameH - 0.14 * S : L.frameH - 0.08 * S;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const railPts = [
      [sgn * L.railX, L.toeThick * 0.65, L.frameZ + 0.032 * S],
      [sgn * L.railX, L.toeThick * 1.4, L.frameZ],
      [sgn * L.railX, L.frameH * 0.45, L.frameZ],
      [sgn * L.railX, topRailY, L.frameZ]
    ];
    const railGeo = makeTaperedTube(railPts, L.rTube, 18, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh(`truck_rail_${tag}`, railGeo, matFrame)));
    railGeo.dispose();

    const gussetPts = [
      [0, 0],
      [0.095 * S, 0],
      [0, 0.135 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.014 * S, 0.004 * S, {
      axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1
    }));
    const gusset = makeMesh(`truck_toe_gusset_${tag}`, gussetGeo, matFrame);
    gusset.position.set(sgn * (L.railX - 0.006 * S), L.toeThick * 0.85, L.frameZ + 0.008 * S);
    animGroup.add(gusset);
    gussetGeo.dispose();
  }

  // Curved Horizontal Load Crossbars + Central Spine
  const barCount = 4;
  const barBotY = 0.22 * S;
  const barTopY = topRailY - 0.06 * S;
  for (let i = 0; i < barCount; i++) {
    const t = i / (barCount - 1);
    const by = barBotY + t * (barTopY - barBotY);
    const barPts = [
      [-L.railX, by, L.frameZ],
      [-L.railX * 0.45, by, L.frameZ - 0.016 * S],
      [0, by, L.frameZ - 0.022 * S],
      [L.railX * 0.45, by, L.frameZ - 0.016 * S],
      [L.railX, by, L.frameZ]
    ];
    const barGeo = makeTaperedTube(barPts, 0.013 * S, 14, 8, { profile: 'strap', aspect: 1.5, normalHint: [0, 1, 0], capEnds: true });
    animGroup.add(makeMesh(`truck_crossbar_${i + 1}`, barGeo, matFrame));
    barGeo.dispose();
  }

  const spineH = barTopY - barBotY + 0.05 * S;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, spineH, 0.012 * S, 0.004 * S, 1, 2.6));
  const spineMesh = markNamedPart(makeMesh('truck_center_spine', spineGeo, matFrame));
  spineMesh.position.set(0, (barBotY + barTopY) * 0.5, L.frameZ - 0.022 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  // 2. Handle Assembly (Structure Knob: dual_p_handle | continuous_loop | pin_handle)
  if (handleStyle === 'dual_p_handle') {
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const pPts = [
        [sgn * L.railX, topRailY - 0.01 * S, L.frameZ],
        [sgn * L.railX, L.frameH, L.frameZ - 0.03 * S],
        [sgn * L.railX, L.frameH - 0.01 * S, L.frameZ - 0.13 * S],
        [sgn * L.railX, topRailY - 0.07 * S, L.frameZ - 0.145 * S],
        [sgn * L.railX, topRailY - 0.09 * S, L.frameZ - 0.005 * S]
      ];
      const pGeo = makeTaperedTube(pPts, L.rTube * 0.92, 18, 10, { capEnds: true });
      animGroup.add(markNamedPart(makeMesh(`truck_handle_loop_${tag}`, pGeo, matFrame)));
      pGeo.dispose();

      const gripPts = [
        [sgn * L.railX, L.frameH - 0.008 * S, L.frameZ - 0.115 * S],
        [sgn * L.railX, topRailY - 0.062 * S, L.frameZ - 0.142 * S]
      ];
      const gripGeo = makeTaperedTube(gripPts, 0.024 * S, 8, 10, { capEnds: true });
      animGroup.add(makeMesh(`truck_handle_grip_${tag}`, gripGeo, matGrip));
      gripGeo.dispose();
    }
  } else if (handleStyle === 'continuous_loop') {
    const loopPts = [
      [-L.railX, topRailY - 0.01 * S, L.frameZ],
      [-L.railX * 0.92, L.frameH - 0.02 * S, L.frameZ - 0.065 * S],
      [-L.railX * 0.42, L.frameH, L.frameZ - 0.105 * S],
      [0, L.frameH + 0.01 * S, L.frameZ - 0.112 * S],
      [L.railX * 0.42, L.frameH, L.frameZ - 0.105 * S],
      [L.railX * 0.92, L.frameH - 0.02 * S, L.frameZ - 0.065 * S],
      [L.railX, topRailY - 0.01 * S, L.frameZ]
    ];
    const loopGeo = makeTaperedTube(loopPts, L.rTube, 22, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('truck_handle_continuous', loopGeo, matFrame)));
    loopGeo.dispose();

    const gripPts = [
      [-L.railX * 0.44, L.frameH, L.frameZ - 0.105 * S],
      [0, L.frameH + 0.01 * S, L.frameZ - 0.112 * S],
      [L.railX * 0.44, L.frameH, L.frameZ - 0.105 * S]
    ];
    const gripGeo = makeTaperedTube(gripPts, 0.025 * S, 12, 10, { capEnds: true });
    animGroup.add(makeMesh('truck_handle_top_grip', gripGeo, matGrip));
    gripGeo.dispose();
  } else {
    const topCapPts = [
      [-L.railX, topRailY, L.frameZ],
      [0, topRailY, L.frameZ],
      [L.railX, topRailY, L.frameZ]
    ];
    const topCapGeo = makeTaperedTube(topCapPts, L.rTube, 10, 8, { capEnds: true });
    animGroup.add(makeMesh('truck_top_bridge', topCapGeo, matFrame));
    topCapGeo.dispose();

    const stemPts = [
      [0, topRailY - 0.01 * S, L.frameZ],
      [0, L.frameH - 0.02 * S, L.frameZ - 0.06 * S],
      [0, L.frameH, L.frameZ - 0.11 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, L.rTube * 0.96, 12, 10, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('truck_pin_stem', stemGeo, matFrame)));
    stemGeo.dispose();

    const pinGripGeo = makeTaperedTube(
      [[-0.12 * S, L.frameH, L.frameZ - 0.11 * S], [0.12 * S, L.frameH, L.frameZ - 0.11 * S]],
      0.023 * S, 8, 10, { capEnds: true }
    );
    animGroup.add(makeMesh('truck_pin_grip', pinGripGeo, matGrip));
    pinGripGeo.dispose();
  }

  // 3. Rear Axle Brackets, Protective Wheel Guards & Stair-Climber Glide Skids
  const bracketPts = [
    [-0.145 * S, 0.02 * S],
    [0.015 * S, 0.02 * S],
    [0.015 * S, 0.13 * S],
    [-0.08 * S, 0.13 * S],
    [-0.145 * S, 0.085 * S]
  ];
  const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bracketPts, 0.022 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const brk = markNamedPart(makeMesh(`truck_axle_bracket_${tag}`, bracketGeo, matSteel));
    brk.position.set(sgn * (L.railX + 0.012 * S), L.axleY - 0.055 * S, L.frameZ);
    animGroup.add(brk);

    // Curved protective fender guard arching strictly clear of tire (r = rWheel + 0.032*S)
    const fPts = [];
    const rFender = L.rWheel + 0.032 * S;
    for (let k = 0; k <= 6; k++) {
      const ang = -0.15 + (k / 6) * 1.95;
      fPts.push([
        sgn * (L.railX + 0.018 * S),
        L.axleY + Math.sin(ang) * rFender,
        L.axleZ + Math.cos(ang) * rFender
      ]);
    }
    const fenderGeo = makeTaperedTube(fPts, 0.012 * S, 14, 8, { profile: 'strap', aspect: 1.6, normalHint: [sgn, 0, 0], capEnds: true });
    animGroup.add(makeMesh(`truck_wheel_guard_${tag}`, fenderGeo, matFrame));
    fenderGeo.dispose();

    // Rear stair-climber glide skids + rubber wear pad
    const skidPts = [
      [sgn * (L.railX - 0.008 * S), L.axleY + 0.03 * S, L.axleZ + 0.01 * S],
      [sgn * (L.railX - 0.008 * S), L.axleY + 0.24 * S, L.axleZ - 0.025 * S],
      [sgn * (L.railX - 0.008 * S), L.axleY + 0.44 * S, L.frameZ - 0.008 * S]
    ];
    const skidGeo = makeTaperedTube(skidPts, 0.014 * S, 12, 8, { profile: 'strap', aspect: 1.4, normalHint: [0, 0, -1], capEnds: true });
    animGroup.add(makeMesh(`truck_stair_skid_${tag}`, skidGeo, matSteel));
    skidGeo.dispose();

    const padPts = [
      [sgn * (L.railX - 0.008 * S), L.axleY + 0.06 * S, L.axleZ - 0.005 * S],
      [sgn * (L.railX - 0.008 * S), L.axleY + 0.24 * S, L.axleZ - 0.036 * S],
      [sgn * (L.railX - 0.008 * S), L.axleY + 0.39 * S, L.frameZ - 0.025 * S]
    ];
    const padGeo = makeTaperedTube(padPts, 0.009 * S, 10, 6, { capEnds: true });
    animGroup.add(makeMesh(`truck_skid_pad_${tag}`, padGeo, matGrip));
    padGeo.dispose();
  }
  bracketGeo.dispose();

  // Rear High-Visibility Safety LED Bar & Industrial Capacity Plate
  const safetyHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW * 0.86, 0.052 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const safetyHousing = markNamedPart(makeMesh('truck_safety_bar_housing', safetyHousingGeo, matGrip));
  safetyHousing.position.set(0, barTopY, L.frameZ - 0.032 * S);
  animGroup.add(safetyHousing);
  safetyHousingGeo.dispose();

  const ledGeo = makeRoundedBox(L.frameW * 0.72, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('truck_safety_led_strip', ledGeo, matGlow, false);
  ledStrip.position.set(0, barTopY, L.frameZ - 0.048 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_truck_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MAX 300 KG', w * 0.5, h * 0.52, w - 24);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('truck_capacity_plate', safetyHousing, matSpecDecal, [L.frameW * 0.56, 0.038 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Rotary Axle & Pneumatic Two-Wheel Assembly (Zeroed Rest Pose, Radial-X AO)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.axleZ], {
    role: 'wheel_axle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));

  const axleHalfLen = L.wheelX + L.tireW * 0.5 + 0.022 * S;
  const axleGeo = makeLatheProfile([
    [0, -axleHalfLen],
    [L.rAxle, -axleHalfLen],
    [L.rAxle, axleHalfLen],
    [0, axleHalfLen]
  ], 12);
  axleGeo.rotateZ(-Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('truck_axle_shaft', axleGeo, matRim)));
  axleGeo.dispose();

  const hw = L.tireW * 0.5;
  const tireGeo = makeLatheProfile([
    [0, -hw * 0.85],
    [L.rRim * 0.96, -hw * 0.85],
    [L.rWheel * 0.92, -hw],
    [L.rWheel, -hw * 0.62],
    [L.rWheel, hw * 0.62],
    [L.rWheel * 0.92, hw],
    [L.rRim * 0.96, hw * 0.85],
    [0, hw * 0.85]
  ], 20);
  tireGeo.rotateZ(-Math.PI * 0.5);

  const rimGeo = makeLatheProfile([
    [0, -hw * 0.72],
    [L.rRim, -hw * 0.72],
    [L.rRim, -hw * 0.42],
    [L.rRim * 0.74, -hw * 0.30],
    [L.rRim * 0.74, hw * 0.30],
    [L.rRim, hw * 0.42],
    [L.rRim, hw * 0.72],
    [0, hw * 0.72]
  ], 16);
  rimGeo.rotateZ(-Math.PI * 0.5);

  const hubCapGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.032 * S, -0.018 * S],
    [0.028 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 6);
  hubCapGeo.rotateZ(-Math.PI * 0.5);

  const spokeGeo = makeRoundedBox(0.014 * S, L.rRim * 1.48, 0.018 * S, 0.004 * S, 1, 2.5);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const tire = markNamedPart(makeMesh(`truck_tire_${tag}`, tireGeo, matTire));
    tire.position.set(sgn * L.wheelX, 0, 0);
    rotorPivot.add(tire);

    const rim = makeMesh(`truck_rim_${tag}`, rimGeo, matRim);
    rim.position.set(sgn * L.wheelX, 0, 0);
    rotorPivot.add(rim);

    const hub = makeMesh(`truck_hubcap_${tag}`, hubCapGeo, matAccent);
    hub.position.set(sgn * (L.wheelX + hw * 0.68), 0, 0);
    rotorPivot.add(hub);

    for (let sp = 0; sp < 3; sp++) {
      const spoke = makeMesh(`truck_spoke_${tag}_${sp + 1}`, spokeGeo, matAccent);
      spoke.position.set(sgn * (L.wheelX + hw * 0.44), 0, 0);
      spoke.rotation.x = (sp * Math.PI) / 3;
      rotorPivot.add(spoke);
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubCapGeo.dispose();
  spokeGeo.dispose();

  // 5. Optional Strapped Industrial Cargo Crate (Structure Knob: hasCargoBundle)
  if (hasCargoBundle) {
    const crateCenterY = L.toeThick + L.crateH * 0.5;
    const crateCenterZ = L.frameZ + L.rTube + 0.010 * S + L.crateD * 0.5;
    const crateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.crateW, L.crateH, L.crateD, 0.018 * S, 2, 2.5));
    const crateMesh = markNamedPart(makeMesh('truck_cargo_crate', crateGeo, matCrate));
    crateMesh.position.set(0, crateCenterY, crateCenterZ);
    animGroup.add(crateMesh);
    crateGeo.dispose();

    const tapeGeo = makeRoundedBox(L.crateW + 0.008 * S, 0.010 * S, 0.048 * S, 0.002 * S, 1, 2.6);
    const tapeMesh = makeMesh('truck_cargo_tape', tapeGeo, matGrip);
    tapeMesh.position.set(0, L.toeThick + L.crateH + 0.002 * S, crateCenterZ);
    animGroup.add(tapeMesh);
    tapeGeo.dispose();

    const matShippingLabel = makeCanvasDecal('mat_truck_shipping_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B303A';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(16, 16, w - 32, 46);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HEAVY CARGO', w * 0.5, 39, w - 44);
      ctx2d.fillStyle = '#23272E';
      for (let b = 0; b < 14; b++) {
        const bw = (b % 3 === 0) ? 8 : 4;
        ctx2d.fillRect(28 + b * 14, 82, bw, 46);
      }
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('LOT #408-MY', w * 0.5, 148, w - 40);
    }, { width: 256, height: 172, roughness: 0.62, metalness: 0.02 });
    mountSurfaceDecal('truck_cargo_label', crateMesh, matShippingLabel, [0.20 * S, 0.135 * S], {
      face: '+z',
      offsetUV: [0, 0.08 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Perimeter Nylon Ratchet Strap wrapping crate & upright frame
    const strapY = crateCenterY - 0.04 * S;
    const strapFrontZ = crateCenterZ + L.crateD * 0.5 + 0.010 * S;
    const strapBackZ = L.frameZ - L.rTube - 0.012 * S;
    const strapHalfX = L.railX + L.rTube + 0.010 * S;
    const strapPts = [
      [-strapHalfX, strapY, strapBackZ],
      [strapHalfX, strapY, strapBackZ],
      [strapHalfX, strapY, strapFrontZ],
      [-strapHalfX, strapY, strapFrontZ]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.010 * S, 24, 6, {
      closed: true, profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('truck_cargo_strap', strapGeo, matStrap)));
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.046 * S, 0.022 * S, 0.006 * S, 1, 2.6));
    const buckle = makeMesh('truck_ratchet_buckle', buckleGeo, matAccent);
    buckle.position.set(0.06 * S, strapY, strapFrontZ + 0.008 * S);
    animGroup.add(buckle);
    buckleGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  const cargoZ = L.frameZ + L.rTube + 0.010 * S + L.crateD * 0.5;
  addSocket('cargo_slot_1', animGroup, [0, L.toeThick, cargoZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasCargoBundle ? L.toeThick + L.crateH : barTopY, hasCargoBundle ? cargoZ : L.frameZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hand_truck_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_hand_truck_axle',
    type: 'box',
    parentNode: rotorPivot,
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