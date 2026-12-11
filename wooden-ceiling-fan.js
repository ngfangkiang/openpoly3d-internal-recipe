// Asset: wooden_ceiling_fan | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: rotary_mechanism | Pivot: top-center (locked)
// Cozy artisan walnut/oak/teak ceiling fan with pitched wood blades, brass hardware, and optional frosted light kit.

export const meta = {
  id: 'wooden_ceiling_fan',
  name: 'Wooden Ceiling Fan',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'top-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['mount_ceiling', 'rotary_blades', 'light_source', 'customizable_colorway'],
  sceneTags: ['ceiling_fan', 'lamp', 'wood', 'lighting', 'interior', 'rotary', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top center ceiling junction box anchor flush at y = 0',
    light_socket: 'Bottom center luminaire mount for optional pendant bulb or VFX status glow'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'walnut_brass',
      options: ['walnut_brass', 'oak_bronze', 'teak_nickel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bladeSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 1.00,
      max: 1.60,
      step: 0.06
    },
    downrodLength: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.12,
      max: 0.44,
      step: 0.04
    },
    bladeCount: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasLightKit: {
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
      label: 'Walnut & Brass Hero',
      values: {
        colorway: 'walnut_brass',
        accentColor: '',
        bladeSpan: 1.32,
        downrodLength: 0.24,
        bladeCount: 5,
        hasLightKit: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Flush 3-Blade',
      values: {
        colorway: 'teak_nickel',
        accentColor: '',
        bladeSpan: 1.00,
        downrodLength: 0.12,
        bladeCount: 3,
        hasLightKit: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand 6-Blade Chandelier Fan',
      values: {
        colorway: 'oak_bronze',
        accentColor: '',
        bladeSpan: 1.60,
        downrodLength: 0.44,
        bladeCount: 6,
        hasLightKit: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Warm Evening Glow',
      values: {
        colorway: 'walnut_brass',
        accentColor: '#FF9E2C',
        bladeSpan: 1.32,
        downrodLength: 0.28,
        bladeCount: 5,
        hasLightKit: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide 4-Blade Studio Fan',
      values: {
        colorway: 'oak_bronze',
        accentColor: '#FFE08A',
        bladeSpan: 1.48,
        downrodLength: 0.32,
        bladeCount: 4,
        hasLightKit: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'brass_pendant_lamp',
    'vintage_wall_sconce',
    'wooden_floor_lamp',
    'rattan_table_lantern'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['walnut_brass', 'oak_bronze', 'teak_nickel'], 'walnut_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bladeSpan = clamp(options.bladeSpan, 1.00, 1.60, 1.32);
  const downrodLength = clamp(options.downrodLength, 0.12, 0.44, 0.24);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 5);
  const hasLightKit = options.hasLightKit !== undefined ? Boolean(options.hasLightKit) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, bladeSpan, downrodLength, bladeCount, hasLightKit, nightMode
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
    walnut_brass: {
      wood: '#7A4B2A',
      woodTrim: '#53311A',
      metal: '#D4A24C',
      darkMetal: '#363C45',
      glass: '#FFF4E0',
      bulb: '#FFB74D'
    },
    oak_bronze: {
      wood: '#A67546',
      woodTrim: '#744D28',
      metal: '#6A4E3B',
      darkMetal: '#2E2B2A',
      glass: '#FBF0D9',
      bulb: '#FF9E2C'
    },
    teak_nickel: {
      wood: '#8F5A34',
      woodTrim: '#5E381E',
      metal: '#B8C4D0',
      darkMetal: '#3E4550',
      glass: '#F4F8FC',
      bulb: '#FFE29A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.walnut_brass;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const rSpan = bladeSpan * 0.5;
  const canopyH = 0.072;
  const rCanopyTop = 0.096;
  const rCanopyBot = 0.048;
  const rDownrod = 0.015;
  const downrodTopY = -canopyH + 0.016;
  const downrodBotY = -canopyH - downrodLength;
  const motorTopY = downrodBotY;
  const motorH = 0.128;
  const rMotor = 0.148;
  const motorCenterY = motorTopY - motorH * 0.5;
  const motorBotY = motorTopY - motorH;
  const rotorY = motorCenterY - 0.012;
  const switchH = 0.056;
  const rSwitch = 0.078;
  const switchBotY = motorBotY - switchH;
  const fitterH = 0.028;
  const globeTopY = switchBotY - fitterH;
  const globeH = 0.142;
  const rGlobe = 0.114;
  const globeBotY = globeTopY - globeH;
  const finialH = 0.032;
  const bladeRootX = rMotor + 0.028;
  const bladeTipX = rSpan;
  const bladeThick = 0.014;
  const bladePitchRad = 0.21;

  const L = strictLayout({
    rSpan,
    canopyH,
    rCanopyTop,
    rCanopyBot,
    rDownrod,
    downrodTopY,
    downrodBotY,
    motorTopY,
    motorH,
    rMotor,
    motorCenterY,
    motorBotY,
    rotorY,
    switchH,
    rSwitch,
    switchBotY,
    fitterH,
    globeTopY,
    globeH,
    rGlobe,
    globeBotY,
    finialH,
    bladeRootX,
    bladeTipX,
    bladeThick,
    bladePitchRad,
    bladeCount,
    hasLightKit: hasLightKit ? 1 : 0
  });

  const matWood = makeMat('mat_fan_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodTrim = makeMat('mat_fan_wood_trim', 'wood_natural', {
    color: pal.woodTrim,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood'
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matDarkMetal = makeMat('mat_fan_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.42,
    metalness: 0.52,
    hdrMetalness: 0.80
  });
  const matGlass = makeMat('mat_fan_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.14,
    metalness: 0.08,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    side: THREE.FrontSide,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 0.38 : 0.05,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.05,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 0.38,
    nightUseAccent: true
  });
  const matBulb = makeMat('mat_fan_bulb', 'emissive_core', {
    color: bulbHex,
    roughness: 0.12,
    metalness: 0.06,
    emissive: bulbHex,
    emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: bulbHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: bulbHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.walnut_brass;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_fan_wood) matByName.mat_fan_wood.color.set(p.wood);
    if (matByName.mat_fan_wood_trim) matByName.mat_fan_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_dark_metal) matByName.mat_fan_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_fan_glass) {
      matByName.mat_fan_glass.color.set(p.glass);
      setDayEmissive(matByName.mat_fan_glass, bHex, 0.05);
      setNightEmissive(matByName.mat_fan_glass, bHex, 0.38);
    }
    if (matByName.mat_fan_bulb) {
      matByName.mat_fan_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_fan_bulb, bHex, 0.22);
      setNightEmissive(matByName.mat_fan_bulb, bHex, 1.55);
    }
  });

  const segLathe = lodSeg(24, 16);

  // 1. Ceiling Canopy & Flush Medallion Bezel (top-center at y = 0)
  const canopyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCanopyTop + 0.010, 0],
    [L.rCanopyTop + 0.010, -0.010],
    [L.rCanopyTop, -0.014],
    [L.rCanopyTop * 0.92, -0.036],
    [L.rCanopyBot * 1.18, -L.canopyH + 0.016],
    [L.rCanopyBot, -L.canopyH],
    [0, -L.canopyH]
  ], segLathe, null, 45));
  const canopyMesh = markNamedPart(makeMesh('ceiling_canopy', canopyGeo, matMetal));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyScrewGeo = new THREE.SphereGeometry(0.008, 8, 6);
  for (const [idx, sx] of [-1, 1].entries()) {
    const screw = makeMesh(`canopy_mount_screw_${idx + 1}`, canopyScrewGeo, matDarkMetal);
    screw.position.set(sx * (L.rCanopyTop - 0.002), -0.024, 0);
    animGroup.add(screw);
  }
  canopyScrewGeo.dispose();

  // 2. Downrod & Lower Coupling Bell
  const downrodMesh = markNamedPart(makeStrutBetween(
    'fan_downrod',
    [0, L.downrodTopY, 0],
    [0, L.downrodBotY - 0.018, 0],
    L.rDownrod,
    matMetal,
    { embed: 0.012, radialSeg: lodSeg(14, 10), parent: animGroup }
  ));
  void downrodMesh;

  const couplingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.036],
    [L.rDownrod + 0.010, 0.036],
    [L.rDownrod + 0.014, 0.022],
    [0.044, -0.006],
    [0.048, -0.014],
    [0, -0.014]
  ], lodSeg(18, 12), null, 40));
  const couplingMesh = markNamedPart(makeMesh('downrod_coupling_bell', couplingGeo, matMetal));
  couplingMesh.position.set(0, L.motorTopY, 0);
  animGroup.add(couplingMesh);
  couplingGeo.dispose();

  // 3. Sculpted Motor Housing + Top-Down Cooling Vents + Equatorial Trim + Rivets
  const motorGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.motorH * 0.5],
    [L.rMotor * 0.56, L.motorH * 0.5],
    [L.rMotor * 0.84, L.motorH * 0.44],
    [L.rMotor * 0.96, L.motorH * 0.28],
    [L.rMotor, L.motorH * 0.08],
    [L.rMotor, -L.motorH * 0.14],
    [L.rMotor * 0.93, -L.motorH * 0.36],
    [L.rMotor * 0.72, -L.motorH * 0.48],
    [0, -L.motorH * 0.5]
  ], segLathe, null, 42));
  const motorMesh = markNamedPart(makeMesh('motor_housing', motorGeo, matMetal));
  motorMesh.position.set(0, L.motorCenterY, 0);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  const motorRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rMotor - 0.004, 0.013],
    [L.rMotor + 0.008, 0.011],
    [L.rMotor + 0.010, 0.0],
    [L.rMotor + 0.008, -0.011],
    [L.rMotor - 0.004, -0.013],
    [L.rMotor - 0.004, 0.013]
  ], segLathe, null, 35));
  const motorRing = markNamedPart(makeMesh('motor_equatorial_band', motorRingGeo, matWoodTrim));
  motorRing.position.set(0, L.motorCenterY + 0.018, 0);
  animGroup.add(motorRing);
  motorRingGeo.dispose();

  // 12 radial cooling vent fins on upper motor shoulder (crisp top-down & back-3/4 detail)
  const ventFinGeo = makeRoundedBox(0.014, 0.012, 0.042, 0.003, 1, 2.5);
  const ventCount = 12;
  for (let vi = 0; vi < ventCount; vi++) {
    const a = (vi / ventCount) * Math.PI * 2;
    const fin = makeMesh(`motor_vent_fin_${vi + 1}`, ventFinGeo, matDarkMetal);
    fin.position.set(
      Math.sin(a) * (L.rMotor * 0.72),
      L.motorTopY - 0.012,
      Math.cos(a) * (L.rMotor * 0.72)
    );
    fin.rotation.y = a;
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  // 6 perimeter brass rivets around equatorial trim
  const motorRivetGeo = new THREE.SphereGeometry(0.007, 8, 6);
  for (let ri = 0; ri < 6; ri++) {
    const a = (ri / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`motor_band_rivet_${ri + 1}`, motorRivetGeo, matMetal);
    rv.position.set(
      Math.sin(a) * (L.rMotor + 0.009),
      L.motorCenterY + 0.018,
      Math.cos(a) * (L.rMotor + 0.009)
    );
    animGroup.add(rv);
  }
  motorRivetGeo.dispose();

  // Heritage Maker's Plate Decal on front (+Z) motor housing skirt
  const matBadgeDecal = makeCanvasDecal('mat_fan_maker_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2219';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F3CF7A';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO WOOD', w * 0.5, h * 0.42, w - 40);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('MODEL 1924', w * 0.5, h * 0.72, w - 44);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('motor_maker_badge', motorMesh, matBadgeDecal, [0.068, 0.032], {
    face: '+z',
    offsetUV: [0, -0.022],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Rotary Blade Assembly (Zeroed Rest Pose `rotor_pivot` spinning around Y)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 48, spinAxis: 'y' }
  }));

  const flywheelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.012],
    [L.rMotor + 0.006, 0.012],
    [L.rMotor + 0.012, 0.0],
    [L.rMotor + 0.006, -0.012],
    [0, -0.012]
  ], segLathe, null, 35));
  const flywheelMesh = markNamedPart(makeMesh('rotor_flywheel_hub', flywheelGeo, matDarkMetal));
  rotorPivot.add(flywheelMesh);
  flywheelGeo.dispose();

  // Shared blade geometries (extruded along Y, extending along +X, width along Z)
  const bladeLen = L.bladeTipX - L.bladeRootX;
  const bladePts = [
    [L.bladeRootX, -0.036],
    [L.bladeRootX + bladeLen * 0.22, -0.056],
    [L.bladeRootX + bladeLen * 0.65, -0.074],
    [L.bladeTipX - 0.032, -0.078],
    [L.bladeTipX, -0.044],
    [L.bladeTipX, 0.044],
    [L.bladeTipX - 0.032, 0.078],
    [L.bladeRootX + bladeLen * 0.65, 0.074],
    [L.bladeRootX + bladeLen * 0.22, 0.056],
    [L.bladeRootX, 0.036]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, L.bladeThick, 0.0045, {
    axis: 'y',
    cornerRadius: 0.018,
    cornerSegments: 3,
    bevelSegments: 2
  }));

  // Sculpted decorative dark-wood inlay rib along blade spine (visible top & bottom)
  const ribLen = bladeLen * 0.68;
  const bladeRibGeo = makeRoundedBox(ribLen, L.bladeThick + 0.005, 0.022, 0.003, 1, 2.4);

  // Ornate brass blade iron (bracket) bridging rotor flywheel to wooden blade
  const ironStartX = L.rMotor * 0.68;
  const ironEndX = L.bladeRootX + 0.135;
  const ironPts = [
    [ironStartX, -0.022],
    [L.rMotor + 0.012, -0.026],
    [L.bladeRootX + 0.045, -0.054],
    [ironEndX, -0.038],
    [ironEndX, 0.038],
    [L.bladeRootX + 0.045, 0.054],
    [L.rMotor + 0.012, 0.026],
    [ironStartX, 0.022]
  ];
  const bladeIronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(ironPts, 0.010, 0.003, {
    axis: 'y',
    cornerRadius: 0.008,
    cornerSegments: 2,
    bevelSegments: 1
  }));
  const bladeRivetGeo = new THREE.SphereGeometry(0.008, 8, 6);

  for (let bi = 0; bi < L.bladeCount; bi++) {
    const yawAng = (bi / L.bladeCount) * Math.PI * 2;
    const armGroup = makeGroup(`blade_arm_${bi + 1}`);
    armGroup.rotation.y = yawAng;
    rotorPivot.add(armGroup);

    const pitchGroup = makeGroup(`blade_pitch_${bi + 1}`);
    pitchGroup.rotation.x = L.bladePitchRad;
    armGroup.add(pitchGroup);

    const iron = makeMesh(`blade_bracket_${bi + 1}`, bladeIronGeo, matMetal);
    iron.position.set(0, -L.bladeThick * 0.5 - 0.004, 0);
    pitchGroup.add(iron);

    const blade = makeMesh(`wooden_blade_${bi + 1}`, bladeGeo, matWood);
    pitchGroup.add(blade);

    const rib = makeMesh(`blade_inlay_rib_${bi + 1}`, bladeRibGeo, matWoodTrim);
    rib.position.set(L.bladeRootX + bladeLen * 0.52, 0, 0);
    pitchGroup.add(rib);

    for (const [ri, rx, rz] of [
      [1, L.bladeRootX + 0.055, -0.032],
      [2, L.bladeRootX + 0.055, 0.032],
      [3, L.bladeRootX + 0.112, 0]
    ]) {
      const rv = makeMesh(`blade_${bi + 1}_rivet_${ri}`, bladeRivetGeo, matMetal);
      rv.position.set(rx, L.bladeThick * 0.5 + 0.003, rz);
      pitchGroup.add(rv);
    }
  }
  bladeGeo.dispose();
  bladeRibGeo.dispose();
  bladeIronGeo.dispose();
  bladeRivetGeo.dispose();

  // 5. Lower Switch Housing (Stationary under Motor Housing)
  const switchGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.switchH * 0.5 + 0.012],
    [L.rSwitch * 1.04, L.switchH * 0.5 + 0.012],
    [L.rSwitch * 1.06, L.switchH * 0.35],
    [L.rSwitch, -L.switchH * 0.12],
    [L.rSwitch * 0.86, -L.switchH * 0.42],
    [L.rSwitch * 0.72, -L.switchH * 0.5],
    [0, -L.switchH * 0.5]
  ], segLathe, null, 40));
  const switchMesh = markNamedPart(makeMesh('switch_housing', switchGeo, matMetal));
  switchMesh.position.set(0, L.motorBotY - L.switchH * 0.5, 0);
  animGroup.add(switchMesh);
  switchGeo.dispose();

  // Speed Pull Chain (asymmetric hero detail on +X/+Z side)
  const chain1X = L.rSwitch * 0.68;
  const chain1Z = L.rSwitch * 0.56;
  const chain1TopY = L.switchBotY + 0.014;
  const chain1BotY = L.switchBotY - 0.115;
  makeStrutBetween('speed_pull_chain', [chain1X, chain1TopY, chain1Z], [chain1X, chain1BotY, chain1Z], 0.0035, matMetal, {
    embed: 0.008, radialSeg: 6, parent: animGroup
  });
  const fobWoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.018],
    [0.008, 0.014],
    [0.013, 0.0],
    [0.011, -0.016],
    [0.006, -0.024],
    [0, -0.028]
  ], 12, null, 35));
  const speedFob = markNamedPart(makeMesh('speed_chain_fob', fobWoodGeo, matWoodTrim));
  speedFob.position.set(chain1X, chain1BotY - 0.012, chain1Z);
  animGroup.add(speedFob);
  fobWoodGeo.dispose();

  // 6. Optional Frosted Opal Light Kit vs Clean Turned Brass Finial Cap
  if (hasLightKit) {
    const fitterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.fitterH + 0.008],
      [L.rSwitch * 0.66, L.fitterH + 0.008],
      [L.rSwitch * 0.74, L.fitterH * 0.35],
      [L.rSwitch * 0.78, 0],
      [0, 0]
    ], segLathe, null, 38));
    const fitterMesh = markNamedPart(makeMesh('light_fitter_collar', fitterGeo, matMetal));
    fitterMesh.position.set(0, L.globeTopY, 0);
    animGroup.add(fitterMesh);
    fitterGeo.dispose();

    const thumbGeo = new THREE.SphereGeometry(0.007, 8, 6);
    for (let ti = 0; ti < 3; ti++) {
      const ta = (ti / 3) * Math.PI * 2 + 0.4;
      const thumb = makeMesh(`light_fitter_screw_${ti + 1}`, thumbGeo, matDarkMetal);
      thumb.position.set(Math.sin(ta) * (L.rSwitch * 0.80), L.globeTopY + 0.010, Math.cos(ta) * (L.rSwitch * 0.80));
      animGroup.add(thumb);
    }
    thumbGeo.dispose();

    // Inner glowing warm bulb (opaque glossy emissive)
    const bulbGeo = makeLatheProfile([
      [0, 0.012],
      [0.018, 0.010],
      [0.022, -0.014],
      [0.044, -0.046],
      [0.048, -0.072],
      [0.036, -0.096],
      [0.016, -0.106],
      [0, -0.108]
    ], lodSeg(18, 12), null, 45);
    const bulbMesh = markNamedPart(makeMesh('light_inner_bulb', bulbGeo, matBulb, false));
    bulbMesh.position.set(0, L.globeTopY + 0.004, 0);
    animGroup.add(bulbMesh);
    bulbGeo.dispose();

    // Outer frosted schoolhouse opal glass bowl
    const globeGeo = makeLatheProfile([
      [0, 0.010],
      [L.rSwitch * 0.68, 0.008],
      [L.rGlobe * 0.88, -L.globeH * 0.18],
      [L.rGlobe, -L.globeH * 0.46],
      [L.rGlobe * 0.90, -L.globeH * 0.76],
      [L.rGlobe * 0.56, -L.globeH * 0.94],
      [0.024, -L.globeH],
      [0, -L.globeH]
    ], segLathe, null, 50);
    const globeMesh = markNamedPart(makeMesh('light_opal_globe', globeGeo, matGlass, false));
    globeMesh.position.set(0, L.globeTopY, 0);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    // Bottom brass finial
    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.010],
      [0.026, 0.008],
      [0.022, -0.006],
      [0.012, -0.018],
      [0.014, -0.026],
      [0, -L.finialH]
    ], lodSeg(16, 12), null, 38));
    const finialMesh = markNamedPart(makeMesh('light_bottom_finial', finialGeo, matMetal));
    finialMesh.position.set(0, L.globeBotY, 0);
    animGroup.add(finialMesh);
    finialGeo.dispose();

    // Second pull chain for light switch (longer, on -X/+Z side)
    const chain2X = -L.rSwitch * 0.68;
    const chain2Z = L.rSwitch * 0.56;
    const chain2TopY = L.switchBotY + 0.014;
    const chain2BotY = L.switchBotY - 0.165;
    makeStrutBetween('light_pull_chain', [chain2X, chain2TopY, chain2Z], [chain2X, chain2BotY, chain2Z], 0.0035, matMetal, {
      embed: 0.008, radialSeg: 6, parent: animGroup
    });
    const fobBrassGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.016],
      [0.010, 0.010],
      [0.014, -0.006],
      [0.010, -0.020],
      [0, -0.026]
    ], 12, null, 35));
    const lightFob = markNamedPart(makeMesh('light_chain_fob', fobBrassGeo, matMetal));
    lightFob.position.set(chain2X, chain2BotY - 0.010, chain2Z);
    animGroup.add(lightFob);
    fobBrassGeo.dispose();
  } else {
    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.008],
      [L.rSwitch * 0.72, 0.006],
      [L.rSwitch * 0.54, -0.012],
      [0.018, -0.024],
      [0, -L.finialH]
    ], segLathe, null, 38));
    const capMesh = markNamedPart(makeMesh('switch_bottom_cap', capGeo, matMetal));
    capMesh.position.set(0, L.switchBotY, 0);
    animGroup.add(capMesh);
    capGeo.dispose();
  }

  // 7. Sockets & Analytical Colliders
  addSocket('ceiling_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['pipe_port']
  });
  const bottomSocketY = hasLightKit ? (L.globeBotY - L.finialH) : (L.switchBotY - L.finialH);
  addSocket('light_socket', animGroup, [0, bottomSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([canopyMesh, motorMesh, switchMesh], {
    name: 'col_fan_column',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_fan_blades',
    type: 'box',
    parentNode: rotorPivot,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}