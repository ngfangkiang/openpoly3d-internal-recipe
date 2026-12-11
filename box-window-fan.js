// Asset: box_window_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stylized retro-domestic box window fan with hollow venturi shroud, spinning rotor_pivot,
// top rotary speed dial_pivot, glowing night LEDs, and extendable accordion window wings.

export const meta = {
  id: 'box_window_fan',
  name: 'Box Window Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_fan', 'window_mountable', 'customizable_colorway'],
  sceneTags: ['retro', 'appliance', 'fan', 'window', 'ventilation', 'interior', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top deck beside the carry handle for placing small props or air fresheners'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_retro',
      options: ['cream_retro', 'mint_vintage', 'charcoal_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fanWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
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
    hasWindowWings: {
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
      label: 'Classic Cream Window Fan',
      values: { colorway: 'cream_retro', accentColor: '', fanWidth: 0.56, bladeCount: 5, hasWindowWings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Blade Tabletop Box',
      values: { colorway: 'mint_vintage', accentColor: '', fanWidth: 0.44, bladeCount: 3, hasWindowWings: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide 6-Blade Industrial Fan',
      values: { colorway: 'charcoal_industrial', accentColor: '', fanWidth: 0.72, bladeCount: 6, hasWindowWings: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Breeze Mode',
      values: { colorway: 'charcoal_industrial', accentColor: '#00E5FF', fanWidth: 0.60, bladeCount: 4, hasWindowWings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mint 4-Blade Floor Box Fan',
      values: { colorway: 'mint_vintage', accentColor: '#FF9E2C', fanWidth: 0.64, bladeCount: 4, hasWindowWings: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_desk_oscillating_fan',
    'vintage_space_heater',
    'analog_wall_thermostat',
    'retro_air_purifier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeSubdividedSheet, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_retro', 'mint_vintage', 'charcoal_industrial'], 'cream_retro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fanWidth = clamp(options.fanWidth, 0.44, 0.72, 0.56);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 5);
  const hasWindowWings = options.hasWindowWings !== undefined ? Boolean(options.hasWindowWings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fanWidth, bladeCount, hasWindowWings, nightMode, scale: scaleVal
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
    cream_retro: {
      body: '#EFE6D5',
      trim: '#D8CDB8',
      blades: '#5B8EA8',
      metal: '#C9B07A',
      rubber: '#343A42',
      emissive: '#FF9E2C'
    },
    mint_vintage: {
      body: '#88C0AE',
      trim: '#EBF2EE',
      blades: '#3C7568',
      metal: '#C2CCD6',
      rubber: '#2F363C',
      emissive: '#00E5FF'
    },
    charcoal_industrial: {
      body: '#414954',
      trim: '#2D333B',
      blades: '#C94A38',
      metal: '#B8C4D0',
      rubber: '#22262C',
      emissive: '#FF6B35'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_retro;
  const ledHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const W = fanWidth * S;
  const H = W * 0.96;
  const D = 0.175 * S;
  const wallT = 0.044 * S;
  const footH = 0.028 * S;
  const centerY = footH + H * 0.5;
  const innerW = W - wallT * 2;
  const innerH = H - wallT * 2;
  const rAperture = Math.min(innerW, innerH) * 0.5;
  const rShroud = rAperture * 0.93;
  const rMotor = rShroud * 0.23;
  const rHub = rShroud * 0.21;
  const rBladeTip = rShroud * 0.90;
  const rBadge = rShroud * 0.25;
  const rDial = 0.024 * S;
  const wingW = 0.135 * S;
  const wingH = H - 0.048 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, W, H, D, wallT, footH, centerY, innerW, innerH,
    rAperture, rShroud, rMotor, rHub, rBladeTip, rBadge, rDial,
    wingW, wingH, smooth, bladeCount, hasWindowWings: hasWindowWings ? 1 : 0
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04,
    weathering: roleProfile.weatheringPreset
  });
  const matBlades = makeMat('mat_fan_blades', 'cloth_accent', {
    color: pal.blades, roughness: 0.34, metalness: 0.05
  });
  const matMetal = makeMat('mat_fan_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fan_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLed = makeMat('mat_fan_emissive', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_retro;
    const eHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_blades) matByName.mat_fan_blades.color.set(p.blades);
    if (matByName.mat_fan_metal) matByName.mat_fan_metal.color.set(p.metal);
    if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.rubber);
    if (matByName.mat_fan_emissive) {
      matByName.mat_fan_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_fan_emissive, eHex, 0.22);
      setNightEmissive(matByName.mat_fan_emissive, eHex, 1.65);
    }
  });

  // --- Primary: Hollow 4-Wall Box Housing + Corner Bumpers ---
  const horizWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.wallT, L.D, 0.012 * S, 2, L.smooth));
  const botWall = markNamedPart(makeMesh('housing_bottom_wall', horizWallGeo, matBody));
  botWall.position.set(0, L.footH + L.wallT * 0.5, 0);
  animGroup.add(botWall);

  const topWall = markNamedPart(makeMesh('housing_top_wall', horizWallGeo, matBody));
  topWall.position.set(0, L.footH + L.H - L.wallT * 0.5, 0);
  animGroup.add(topWall);
  horizWallGeo.dispose();

  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.innerH + 0.008 * S, L.D - 0.010 * S, 0.010 * S, 2, L.smooth));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const sideWall = markNamedPart(makeMesh(`housing_side_${sideTag}`, sideWallGeo, matBody));
    sideWall.position.set(sx * (L.W * 0.5 - L.wallT * 0.5), L.centerY, 0);
    animGroup.add(sideWall);
  }
  sideWallGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT + 0.016 * S, L.wallT + 0.016 * S, L.D + 0.012 * S, 0.016 * S, 2, 2.2));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(
        sx * (L.W * 0.5 - L.wallT * 0.44),
        L.centerY + sy * (L.H * 0.5 - L.wallT * 0.44),
        0
      );
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // --- Primary: Circular Venturi Shroud Inside Square Frame ---
  const shroudOuterHW = L.innerW * 0.5 + 0.006 * S;
  const shroudOuterHH = L.innerH * 0.5 + 0.006 * S;
  const shroudOuterPts = [
    [-shroudOuterHW, -shroudOuterHH],
    [shroudOuterHW, -shroudOuterHH],
    [shroudOuterHW, shroudOuterHH],
    [-shroudOuterHW, shroudOuterHH]
  ];
  const holeSegs = lodSeg(24, 16);
  const shroudHolePts = [];
  for (let i = 0; i < holeSegs; i++) {
    const a = (i / holeSegs) * Math.PI * 2;
    shroudHolePts.push([Math.cos(a) * L.rShroud, Math.sin(a) * L.rShroud]);
  }
  const shroudGeo = makeBeveledExtrude(shroudOuterPts, L.D * 0.48, 0.006 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1, holes: [shroudHolePts]
  });
  const shroudMesh = markNamedPart(makeMesh('venturi_shroud', shroudGeo, matTrim));
  shroudMesh.position.set(0, L.centerY, 0);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  // --- Secondary: Rear-Anchored Motor Pod & 4 Spider Struts ---
  const motorLen = 0.088 * S;
  const motorProfile = [
    [0, -motorLen * 0.5],
    [L.rMotor * 0.78, -motorLen * 0.5],
    [L.rMotor * 0.96, -motorLen * 0.36],
    [L.rMotor, -motorLen * 0.05],
    [L.rMotor * 0.94, motorLen * 0.36],
    [L.rMotor * 0.65, motorLen * 0.5],
    [0, motorLen * 0.5]
  ];
  const motorGeo = makeLatheProfile(motorProfile, lodSeg(18, 12));
  const motorPod = markNamedPart(makeMesh('motor_housing_pod', motorGeo, matRubber));
  motorPod.rotation.x = Math.PI * 0.5;
  motorPod.position.set(0, L.centerY, -0.022 * S);
  animGroup.add(motorPod);
  motorGeo.dispose();

  const motorCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMotor * 0.68, 0], [L.rMotor * 0.64, 0.012 * S], [L.rMotor * 0.45, 0.018 * S], [0, 0.018 * S]
  ], lodSeg(16, 10)));
  const motorCap = makeMesh('motor_rear_cap', motorCapGeo, matMetal);
  motorCap.rotation.x = -Math.PI * 0.5;
  motorCap.position.set(0, L.centerY, -0.022 * S - motorLen * 0.48);
  animGroup.add(motorCap);
  motorCapGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const pA = [
      Math.cos(ang) * L.rMotor * 0.78,
      L.centerY + Math.sin(ang) * L.rMotor * 0.78,
      -0.036 * S
    ];
    const pB = [
      Math.cos(ang) * (L.rShroud + 0.012 * S),
      L.centerY + Math.sin(ang) * (L.rShroud + 0.012 * S),
      -0.038 * S
    ];
    makeStrutBetween(`motor_spider_strut_${i + 1}`, pA, pB, [0.007 * S, 0.006 * S], matMetal, {
      embed: 0.012 * S, radialSeg: 8, parent: animGroup
    });
  }

  // --- Primary Rotary Rig: rotor_pivot + Spinner Hub + Sculpted Pitched Blades ---
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, 0.014 * S], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'z' }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rHub, -0.022 * S],
    [L.rHub, 0.004 * S],
    [L.rHub * 0.86, 0.018 * S],
    [L.rHub * 0.48, 0.026 * S],
    [0, 0.028 * S]
  ], lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('rotor_spinner_hub', hubGeo, matBlades));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = new THREE.CylinderGeometry(L.rHub * 0.48, L.rHub * 0.52, 0.008 * S, lodSeg(14, 10));
  const hubCap = makeMesh('rotor_hub_cap', hubCapGeo, matMetal);
  hubCap.rotation.x = Math.PI * 0.5;
  hubCap.position.set(0, 0, 0.026 * S);
  rotorPivot.add(hubCap);
  hubCapGeo.dispose();

  const bladeRoot = L.rHub * 0.72;
  const bladeLen = L.rBladeTip - bladeRoot;
  const bladeHalfW = Math.min(0.088 * S, (Math.PI * L.rBladeTip / L.bladeCount) * 0.62);
  const bladePts = [
    [-bladeHalfW * 0.34, bladeRoot],
    [bladeHalfW * 0.34, bladeRoot],
    [bladeHalfW * 0.96, bladeRoot + bladeLen * 0.52],
    [bladeHalfW * 0.88, bladeRoot + bladeLen * 0.92],
    [bladeHalfW * 0.28, bladeRoot + bladeLen],
    [-bladeHalfW * 0.48, bladeRoot + bladeLen * 0.95],
    [-bladeHalfW * 0.82, bladeRoot + bladeLen * 0.58]
  ];
  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.007 * S, 0.0025 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  for (let i = 0; i < L.bladeCount; i++) {
    const holder = makeGroup(`rotor_blade_holder_${i + 1}`);
    holder.rotation.z = (i / L.bladeCount) * Math.PI * 2;
    const blade = makeMesh(`rotor_blade_${i + 1}`, bladeGeo, matBlades);
    blade.rotation.y = 0.36;
    holder.add(blade);
    rotorPivot.add(holder);
  }
  bladeGeo.dispose();

  // --- Secondary: Front & Rear Safety Grilles (Bezel + Louvers + Concentric Rings) ---
  const bezelOuterW = L.W - 0.022 * S;
  const bezelOuterH = L.H - 0.022 * S;
  const bezelInnerW = L.innerW - 0.004 * S;
  const bezelInnerH = L.innerH - 0.004 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-bezelOuterW * 0.5, -bezelOuterH * 0.5],
      [bezelOuterW * 0.5, -bezelOuterH * 0.5],
      [bezelOuterW * 0.5, bezelOuterH * 0.5],
      [-bezelOuterW * 0.5, bezelOuterH * 0.5]
    ],
    0.014 * S, 0.004 * S, {
      axis: 'z',
      cornerRadius: 0.018 * S,
      bevelSegments: 1,
      holes: [[
        [-bezelInnerW * 0.5, -bezelInnerH * 0.5],
        [bezelInnerW * 0.5, -bezelInnerH * 0.5],
        [bezelInnerW * 0.5, bezelInnerH * 0.5],
        [-bezelInnerW * 0.5, bezelInnerH * 0.5]
      ]]
    }
  ));

  const louverGeo = makeRoundedBox(bezelInnerW + 0.010 * S, 0.0065 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const stayGeo = makeRoundedBox(0.007 * S, bezelInnerH + 0.010 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const ringInnerGeo = new THREE.TorusGeometry(L.rShroud * 0.44, 0.0042 * S, 6, lodSeg(24, 16));
  const ringOuterGeo = new THREE.TorusGeometry(L.rShroud * 0.80, 0.0042 * S, 6, lodSeg(28, 18));

  for (const [faceTag, sz] of [['front', 1], ['rear', -1]]) {
    const bezelZ = sz * (L.D * 0.5 + 0.003 * S);
    const bezel = markNamedPart(makeMesh(`grille_bezel_${faceTag}`, bezelGeo, matTrim));
    bezel.position.set(0, L.centerY, bezelZ);
    animGroup.add(bezel);

    const louverZ = sz * (L.D * 0.5 + 0.004 * S);
    const stayZ = sz * (L.D * 0.5 - 0.004 * S);
    for (let li = -3; li <= 3; li++) {
      const ly = L.centerY + li * (bezelInnerH * 0.128);
      const louver = makeMesh(`grille_louver_${faceTag}_${li + 4}`, louverGeo, matTrim);
      louver.position.set(0, ly, louverZ);
      animGroup.add(louver);
    }

    for (const [si, sx] of [[1, -bezelInnerW * 0.28], [2, bezelInnerW * 0.28]]) {
      const stay = makeMesh(`grille_stay_${faceTag}_${si}`, stayGeo, matTrim);
      stay.position.set(sx, L.centerY, stayZ);
      animGroup.add(stay);
    }

    const rInner = makeMesh(`grille_ring_inner_${faceTag}`, ringInnerGeo, matMetal);
    rInner.position.set(0, L.centerY, stayZ);
    animGroup.add(rInner);

    const rOuter = makeMesh(`grille_ring_outer_${faceTag}`, ringOuterGeo, matMetal);
    rOuter.position.set(0, L.centerY, stayZ);
    animGroup.add(rOuter);
  }
  bezelGeo.dispose(); louverGeo.dispose(); stayGeo.dispose(); ringInnerGeo.dispose(); ringOuterGeo.dispose();

  // --- Tertiary: Front Center Vintage Medallion + Circular Canvas Decal ---
  const badgeDiskGeo = makeLatheProfile([
    [0, 0],
    [L.rBadge, 0],
    [L.rBadge, 0.010 * S],
    [L.rBadge * 0.90, 0.014 * S],
    [0, 0.014 * S]
  ], lodSeg(20, 14));
  const badgeDisk = markNamedPart(makeMesh('front_brand_medallion', badgeDiskGeo, matMetal));
  badgeDisk.rotation.x = Math.PI * 0.5;
  badgeDisk.position.set(0, L.centerY, L.D * 0.5 + 0.003 * S);
  animGroup.add(badgeDisk);
  badgeDiskGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24323D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6C27A';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#7FB6CC';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BREEZE', w * 0.5, h * 0.42, w * 0.64);
    ctx2d.fillStyle = '#E6C27A';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('AIR-FLOW', w * 0.5, h * 0.62, w * 0.58);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.22 });

  const badgeDiam = L.rBadge * 1.78;
  mountSurfaceDecal('front_badge_decal', badgeDisk, matBadgeDecal, [badgeDiam, badgeDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Secondary & Tertiary: Top Control Console, dial_pivot, LED & Carry Handle ---
  const topY = L.footH + L.H;
  const consoleW = Math.min(0.165 * S, L.W * 0.32);
  const consoleH = 0.018 * S;
  const consoleD = L.D * 0.62;
  const consoleX = L.W * 0.5 - consoleW * 0.5 - 0.042 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.012 * S, 0.007 * S, 0.004 * S, { upAxis: '+y' });
  const controlBay = markNamedPart(makeMesh('top_control_console', consoleGeo, matTrim));
  controlBay.position.set(consoleX, topY + consoleH * 0.45, 0);
  animGroup.add(controlBay);
  consoleGeo.dispose();

  const dialBaseX = consoleX + consoleW * 0.16;
  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [dialBaseX, topY + consoleH * 0.72, 0], {
    role: 'speed_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-135, 135] }
  }));

  const dialKnobGeo = makeLatheProfile([
    [0, 0],
    [L.rDial * 1.05, 0],
    [L.rDial, 0.016 * S],
    [L.rDial * 0.88, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const dialKnob = makeMesh('speed_dial_knob', dialKnobGeo, matRubber);
  dialPivot.add(dialKnob);
  dialKnobGeo.dispose();

  const dialPtrGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.012 * S, L.rDial * 1.65, 0.0025 * S, 1, 2.4));
  const dialPtr = makeMesh('speed_dial_pointer', dialPtrGeo, matMetal);
  dialPtr.position.set(0, 0.024 * S, 0);
  dialPivot.add(dialPtr);
  dialPtrGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(L.rDial * 1.18, 0.0032 * S, 6, lodSeg(20, 14));
  const ledRing = makeMesh('dial_status_ring', ledRingGeo, matLed, false);
  ledRing.rotation.x = Math.PI * 0.5;
  ledRing.position.set(dialBaseX, topY + consoleH * 0.76, 0);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const ledX = consoleX - consoleW * 0.28;
  const ledBezelGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.008 * S, 12);
  const ledBezel = makeMesh('power_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(ledX, topY + consoleH * 0.78, -0.020 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('power_led_lens', ledLensGeo, matLed, false));
  ledLens.scale.set(1, 0.65, 1);
  ledLens.position.set(ledX, topY + consoleH * 0.94, -0.020 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const rockerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.012 * S, 0.024 * S, 0.003 * S, 1, 2.4));
  const rockerSwitch = makeMesh('mode_rocker_switch', rockerGeo, matRubber);
  rockerSwitch.rotation.x = 0.18;
  rockerSwitch.position.set(ledX, topY + consoleH * 0.82, 0.018 * S);
  animGroup.add(rockerSwitch);
  rockerGeo.dispose();

  // Top Carry Handle (slightly left of center for asymmetric balance with right control bay)
  const handleSpan = Math.min(0.16 * S, L.W * 0.30);
  const handleCenterX = -L.W * 0.14;
  const handleH = 0.042 * S;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, handleH, 0.028 * S, 0.006 * S, 1, 2.4));
  for (const [hi, sx] of [[1, -1], [2, 1]]) {
    const st = makeMesh(`carry_handle_stanchion_${hi}`, stanchionGeo, matMetal);
    st.position.set(handleCenterX + sx * (handleSpan * 0.5), topY + handleH * 0.42, 0);
    animGroup.add(st);
  }
  stanchionGeo.dispose();

  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(handleSpan + 0.028 * S, 0.018 * S, 0.026 * S, 0.007 * S, 2, 2.4));
  const handleBar = markNamedPart(makeMesh('top_carry_handle', handleBarGeo, matRubber));
  handleBar.position.set(handleCenterX, topY + handleH - 0.004 * S, 0);
  animGroup.add(handleBar);
  handleBarGeo.dispose();

  // --- Structure Branch: Extendable Accordion Window Wings OR Recessed Side Grips ---
  if (hasWindowWings) {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW + 0.020 * S, 0.020 * S, 0.036 * S, 0.005 * S, 1, 2.4));
    const jambGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.wingH + 0.026 * S, 0.040 * S, 0.006 * S, 1, 2.4));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    const pleatGeo = makeSubdividedSheet(L.wingW, L.wingH - 0.018 * S, 0.007 * S, {
      segX: 14, segY: 2, pleatAmp: 0.009 * S, pleatCount: 6, centered: true
    });

    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const wingPivot = markNamedPart(mountPivotAtLocal(`wing_${tag}_pivot`, animGroup, [sx * (L.W * 0.5), L.centerY, 0], {
        role: 'window_wing_slide',
        kind: 'prismatic_slide',
        order: 'XYZ',
        axes: ['x'],
        limitsMeters: { x: sx > 0 ? [0, 0.14 * S] : [-0.14 * S, 0] },
        defaultOpenRatio: 0
      }));

      const panel = makeMesh(`window_wing_panel_${tag}`, pleatGeo, matTrim);
      panel.position.set(sx * (L.wingW * 0.5 - 0.006 * S), 0, 0);
      wingPivot.add(panel);

      for (const [rTag, sy] of [['top', 1], ['bot', -1]]) {
        const rail = makeMesh(`window_wing_rail_${tag}_${rTag}`, railGeo, matBody);
        rail.position.set(sx * (L.wingW * 0.5 - 0.008 * S), sy * (L.wingH * 0.5), 0);
        wingPivot.add(rail);
      }

      const jamb = makeMesh(`window_wing_jamb_${tag}`, jambGeo, matRubber);
      jamb.position.set(sx * (L.wingW - 0.002 * S), 0, 0);
      wingPivot.add(jamb);

      const latch = makeMesh(`window_wing_latch_${tag}`, latchGeo, matMetal);
      latch.position.set(sx * (L.wingW * 0.36), L.wingH * 0.5 + 0.012 * S, 0);
      wingPivot.add(latch);
    }
    railGeo.dispose(); jambGeo.dispose(); latchGeo.dispose(); pleatGeo.dispose();
  } else {
    const pocketH = 0.095 * S;
    const pocketD = 0.068 * S;
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const pocketGeo = makeRecessedPanel(0.018 * S, pocketH, pocketD, 0.010 * S, 0.010 * S, 0.003 * S, {
        upAxis: sx > 0 ? '+x' : '-x'
      });
      const pocket = makeMesh(`side_grip_pocket_${tag}`, pocketGeo, matTrim);
      pocket.position.set(sx * (L.W * 0.5 + 0.002 * S), L.centerY + L.H * 0.16, 0);
      animGroup.add(pocket);
      pocketGeo.dispose();
    }
  }

  // --- Base & Back-3/4 Detail: Wide Stabilizer Feet, Power Cord Grommet & Spec Plate ---
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH + 0.006 * S, 0.056 * S, 0.010 * S, 1, 2.4));
  const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.014 * S, L.D + 0.072 * S, 0.005 * S, 1, 2.4));
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const footX = sx * (L.W * 0.5 - 0.078 * S);
    const bar = makeMesh(`stabilizer_bar_${sideTag}`, footBarGeo, matRubber);
    bar.position.set(footX, L.footH * 0.55, 0);
    animGroup.add(bar);

    for (const [zTag, sz] of [['f', 1], ['b', -1]]) {
      const foot = makeMesh(`stabilizer_foot_${sideTag}_${zTag}`, footGeo, matRubber);
      foot.position.set(footX, L.footH * 0.5, sz * (L.D * 0.5 + 0.016 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose(); footBarGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.010 * S], [0.008 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const grommet = makeMesh('rear_cord_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(-L.W * 0.28, L.footH + L.wallT * 0.5, -L.D * 0.5 + 0.004 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.4));
  for (const [hi, hx] of [[1, -L.W * 0.14], [2, L.W * 0.14]]) {
    const hook = makeMesh(`rear_cord_hook_${hi}`, hookGeo, matTrim);
    hook.position.set(hx, L.footH + L.wallT * 0.5, -L.D * 0.5 - 0.006 * S);
    animGroup.add(hook);
  }
  hookGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_fan_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8E2D6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#343A42';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#22262C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL BF-20 · 120V 60Hz', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('THERMALLY PROTECTED MOTOR', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 96, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('rear_spec_label', botWall, matSpecDecal, [0.14 * S, 0.032 * S], {
    face: '-z',
    offsetUV: [L.W * 0.18, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // --- Sockets & Analytical Colliders ---
  addSocket('top_stack', animGroup, [-L.W * 0.14, topY + handleH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_fan_housing',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}