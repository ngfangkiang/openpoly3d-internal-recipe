// Asset: box_fan | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hollow beveled square shroud with circular wind tunnel, articulated spinning rotor, rotary speed dial, and dual safety grilles.

export const meta = {
  id: 'box_fan',
  name: 'Retro Box Fan',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_appliance', 'interactive_dial', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'box_fan', 'appliance', 'cooling', 'fan', 'prop', 'interior'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Flat top housing deck for resting small props or air freshener clips',
    vfx_exhaust: 'Front airflow discharge center for wind stream or cooling mist VFX',
    port_a: 'Rear lower power cord grommet for wall cable or extension plug'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_mint',
      options: ['cream_mint', 'steel_slate', 'sunset_coral']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fanSize: {
      type: 'number',
      group: 'proportion',
      default: 0.54,
      min: 0.42,
      max: 0.68,
      step: 0.02
    },
    bladeCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasStabilizerFeet: {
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
      label: 'Mint Retro Box Fan',
      values: { colorway: 'cream_mint', accentColor: '', fanSize: 0.54, bladeCount: 5, hasStabilizerFeet: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Desk Mini Fan',
      values: { colorway: 'steel_slate', accentColor: '', fanSize: 0.42, bladeCount: 3, hasStabilizerFeet: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Box Fan',
      values: { colorway: 'steel_slate', accentColor: '#FF9E2C', fanSize: 0.68, bladeCount: 6, hasStabilizerFeet: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Breeze Mode',
      values: { colorway: 'cream_mint', accentColor: '#00E5FF', fanSize: 0.54, bladeCount: 4, hasStabilizerFeet: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Low-Profile Fan',
      values: { colorway: 'sunset_coral', accentColor: '#FF3B6B', fanSize: 0.58, bladeCount: 5, hasStabilizerFeet: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_desk_lamp',
    'vintage_air_cooler',
    'power_extension_strip',
    'retro_analog_thermostat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_mint', 'steel_slate', 'sunset_coral'], 'cream_mint');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fanSize = clamp(options.fanSize, 0.42, 0.68, 0.54);
  const bladeCount = clampInt(options.bladeCount, 3, 6, 5);
  const hasStabilizerFeet = options.hasStabilizerFeet !== undefined ? Boolean(options.hasStabilizerFeet) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, fanSize, bladeCount, hasStabilizerFeet, nightMode, scale: scaleVal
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
    cream_mint: {
      body: '#EAE3D2',
      trim: '#6FA396',
      blade: '#D3E6DF',
      grille: '#3E4652',
      chrome: '#C4CFD9',
      rubber: '#2B3038',
      led: '#00E5FF'
    },
    steel_slate: {
      body: '#5A6575',
      trim: '#3B434F',
      blade: '#C8D2DC',
      grille: '#2A3038',
      chrome: '#D4A24C',
      rubber: '#23272E',
      led: '#FF9E2C'
    },
    sunset_coral: {
      body: '#E37D66',
      trim: '#F7EDE0',
      blade: '#F4CEB0',
      grille: '#463A38',
      chrome: '#D6C6B6',
      rubber: '#302826',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_mint;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = fanSize * S;
  const boxH = fanSize * S;
  const boxD = Math.max(0.145, fanSize * 0.31) * S;
  const footH = (hasStabilizerFeet ? 0.036 : 0.022) * S;
  const centerY = footH + boxH * 0.5;
  const topDeckY = footH + boxH;
  const rAperture = boxW * 0.425;
  const rHub = rAperture * 0.23;
  const rMotor = rAperture * 0.255;
  const rBadge = rAperture * 0.24;
  const rRingInner = rAperture * 0.44;
  const rRingOuter = rAperture * 0.78;
  const rDial = 0.026 * S;
  const rLed = 0.009 * S;
  const frontGrilleZ = boxD * 0.5 + 0.011 * S;
  const rearGrilleZ = -boxD * 0.5 - 0.011 * S;
  const rotorZ = 0.010 * S;
  const motorZ = -0.024 * S;

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, centerY, topDeckY,
    rAperture, rHub, rMotor, rBadge, rRingInner, rRingOuter, rDial, rLed,
    frontGrilleZ, rearGrilleZ, rotorZ, motorZ,
    bladeCount, hasStabilizerFeet
  });

  const matBody = makeMat('mat_fan_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_fan_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.48,
    metalness: 0.05
  });
  const matBlade = makeMat('mat_fan_blade', 'secondary_trim', {
    color: pal.blade,
    roughness: 0.34,
    metalness: 0.04,
    aoAxis: 'radial_z'
  });
  const matGrille = makeMat('mat_fan_grille', 'metal_hardware', {
    color: pal.grille,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.84
  });
  const matChrome = makeMat('mat_fan_chrome', 'metal_hardware', {
    color: pal.chrome,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_fan_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_fan_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_mint;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fan_body) matByName.mat_fan_body.color.set(p.body);
    if (matByName.mat_fan_trim) matByName.mat_fan_trim.color.set(p.trim);
    if (matByName.mat_fan_blade) matByName.mat_fan_blade.color.set(p.blade);
    if (matByName.mat_fan_grille) matByName.mat_fan_grille.color.set(p.grille);
    if (matByName.mat_fan_chrome) matByName.mat_fan_chrome.color.set(p.chrome);
    if (matByName.mat_fan_rubber) matByName.mat_fan_rubber.color.set(p.rubber);
    if (matByName.mat_fan_led) {
      matByName.mat_fan_led.color.set(lHex);
      setDayEmissive(matByName.mat_fan_led, lHex, 0.20);
      setNightEmissive(matByName.mat_fan_led, lHex, 1.45);
    }
  });

  const circleSegs = lodSeg(24, 16);
  const makeCirclePts = (r, segs, clockwise = false) => {
    const pts = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2 * (clockwise ? -1 : 1);
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    return pts;
  };

  const hw = L.boxW * 0.5;
  const hh = L.boxH * 0.5;
  const housingOuter = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]];
  const apertureHole = makeCirclePts(L.rAperture, circleSegs, true);

  const housingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    housingOuter,
    L.boxD,
    0.014 * S,
    { axis: 'z', cornerRadius: 0.056 * S, cornerSegments: 4, bevelSegments: 2, holes: [apertureHole] }
  ));
  const housingMesh = markNamedPart(makeMesh('fan_housing', housingGeo, matBody));
  housingMesh.position.set(0, L.centerY, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const bezelOuter = makeCirclePts(L.rAperture + 0.024 * S, circleSegs, false);
  const bezelInner = makeCirclePts(L.rAperture - 0.005 * S, circleSegs, true);
  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    bezelOuter,
    0.016 * S,
    0.004 * S,
    { axis: 'z', bevelSegments: 1, holes: [bezelInner] }
  ));
  const frontBezel = markNamedPart(makeMesh('fan_front_bezel', bezelGeo, matTrim));
  frontBezel.position.set(0, L.centerY, L.boxD * 0.5 + 0.007 * S);
  animGroup.add(frontBezel);

  const rearBezel = makeMesh('fan_rear_bezel', bezelGeo, matTrim);
  rearBezel.position.set(0, L.centerY, -L.boxD * 0.5 - 0.007 * S);
  animGroup.add(rearBezel);
  bezelGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, L.boxD + 0.012 * S, 0.012 * S, 2, 2.4));
  const screwGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`fan_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (hw - 0.022 * S), L.centerY + sy * (hh - 0.022 * S), 0);
      animGroup.add(bumper);

      const screwF = makeMesh(`fan_screw_f_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matChrome, false);
      screwF.position.set(sx * (hw - 0.036 * S), L.centerY + sy * (hh - 0.036 * S), L.boxD * 0.5 + 0.008 * S);
      animGroup.add(screwF);

      const screwB = makeMesh(`fan_screw_b_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matChrome, false);
      screwB.position.set(sx * (hw - 0.036 * S), L.centerY + sy * (hh - 0.036 * S), -L.boxD * 0.5 - 0.008 * S);
      animGroup.add(screwB);
    }
  }
  bumperGeo.dispose();
  screwGeo.dispose();

  const sideVentGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, L.boxD * 0.54, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (let vi = 0; vi < 4; vi++) {
      const vy = L.centerY + (vi - 1.5) * 0.036 * S;
      const vent = makeMesh(`fan_side_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, sideVentGeo, matGrille);
      vent.position.set(sx * (hw + 0.004 * S), vy, 0);
      animGroup.add(vent);
    }
  }
  sideVentGeo.dispose();

  if (L.hasStabilizerFeet) {
    const skiGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footH * 0.72, L.boxD * 1.56, 0.012 * S, 2, 2.5));
    const padGeo = makeRoundedBox(0.062 * S, L.footH * 0.34, L.boxD * 1.48, 0.008 * S, 1, 2.4);
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.044 * S, L.boxD + 0.022 * S, 0.010 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const footX = sx * (hw - 0.072 * S);

      const pad = makeMesh(`fan_foot_pad_${sideTag}`, padGeo, matRubber);
      pad.position.set(footX, L.footH * 0.17, 0);
      animGroup.add(pad);

      const ski = markNamedPart(makeMesh(`fan_stabilizer_foot_${sideTag}`, skiGeo, matTrim));
      ski.position.set(footX, L.footH * 0.64, 0);
      animGroup.add(ski);

      const clip = makeMesh(`fan_foot_clip_${sideTag}`, clipGeo, matTrim);
      clip.position.set(footX, L.footH + 0.014 * S, 0);
      animGroup.add(clip);
    }
    skiGeo.dispose();
    padGeo.dispose();
    clipGeo.dispose();
  } else {
    const padGeo = makeRoundedBox(0.068 * S, L.footH + 0.008 * S, 0.048 * S, 0.010 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`fan_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(sx * (hw - 0.078 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.boxD * 0.5 - 0.036 * S));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  const motorLen = 0.088 * S;
  const motorProfile = [
    [0, -motorLen * 0.5],
    [L.rMotor * 0.68, -motorLen * 0.5],
    [L.rMotor * 0.92, -motorLen * 0.36],
    [L.rMotor, -motorLen * 0.14],
    [L.rMotor, motorLen * 0.34],
    [L.rMotor * 0.84, motorLen * 0.5],
    [0, motorLen * 0.5]
  ];
  const motorGeo = makeLatheProfile(motorProfile, lodSeg(18, 12));
  const motorMesh = markNamedPart(makeMesh('fan_motor_housing', motorGeo, matGrille));
  motorMesh.rotation.x = Math.PI * 0.5;
  motorMesh.position.set(0, L.centerY, L.motorZ);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  const motorCapGeo = makeLatheProfile([
    [0, 0],
    [L.rMotor * 0.54, 0],
    [L.rMotor * 0.46, 0.012 * S],
    [0, 0.014 * S]
  ], lodSeg(14, 10));
  const motorCap = makeMesh('fan_motor_cap', motorCapGeo, matChrome);
  motorCap.rotation.x = -Math.PI * 0.5;
  motorCap.position.set(0, L.centerY, L.motorZ - motorLen * 0.5 + 0.002 * S);
  animGroup.add(motorCap);
  motorCapGeo.dispose();

  for (let si = 0; si < 4; si++) {
    const ang = (si * Math.PI * 0.5) + Math.PI * 0.25;
    const pA = [
      Math.cos(ang) * (L.rMotor * 0.82),
      L.centerY + Math.sin(ang) * (L.rMotor * 0.82),
      L.motorZ - 0.008 * S
    ];
    const pB = [
      Math.cos(ang) * (L.rAperture + 0.014 * S),
      L.centerY + Math.sin(ang) * (L.rAperture + 0.014 * S),
      L.motorZ - 0.016 * S
    ];
    makeStrutBetween(`fan_motor_strut_${si + 1}`, pA, pB, 0.009 * S, matGrille, {
      embed: 0.014 * S,
      radialSeg: 8,
      parent: animGroup
    });
  }

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.centerY, L.rotorZ], {
    role: 'fan_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'z' }
  }));

  const hubProfile = [
    [0, -0.022 * S],
    [L.rHub * 0.94, -0.022 * S],
    [L.rHub, -0.008 * S],
    [L.rHub * 0.96, 0.012 * S],
    [L.rHub * 0.68, 0.026 * S],
    [0, 0.030 * S]
  ];
  const hubGeo = makeLatheProfile(hubProfile, lodSeg(18, 12));
  const hubMesh = markNamedPart(makeMesh('fan_rotor_hub', hubGeo, matTrim));
  hubMesh.rotation.x = Math.PI * 0.5;
  rotorPivot.add(hubMesh);
  hubGeo.dispose();

  const hubNutGeo = makeLatheProfile([
    [0, 0],
    [L.rHub * 0.42, 0],
    [L.rHub * 0.34, 0.009 * S],
    [0, 0.010 * S]
  ], lodSeg(12, 8));
  const hubNut = makeMesh('fan_hub_cap', hubNutGeo, matChrome);
  hubNut.rotation.x = Math.PI * 0.5;
  hubNut.position.set(0, 0, 0.025 * S);
  rotorPivot.add(hubNut);
  hubNutGeo.dispose();

  const bladeLen = L.rAperture - L.rHub - 0.022 * S;
  const bladeRootY = L.rHub - 0.012 * S;
  const bladeTipY = bladeRootY + bladeLen;
  const bladePts = [
    [-0.018 * S, bladeRootY],
    [0.022 * S, bladeRootY],
    [0.056 * S, bladeRootY + bladeLen * 0.38],
    [0.062 * S, bladeRootY + bladeLen * 0.78],
    [0.036 * S, bladeTipY],
    [-0.034 * S, bladeTipY],
    [-0.056 * S, bladeRootY + bladeLen * 0.74],
    [-0.044 * S, bladeRootY + bladeLen * 0.34]
  ];
  const bladeGeo = makeBeveledExtrude(bladePts, 0.0085 * S, 0.0028 * S, {
    axis: 'z',
    cornerRadius: 0.018 * S,
    cornerSegments: 3,
    bevelSegments: 1
  });
  for (let bi = 0; bi < L.bladeCount; bi++) {
    const theta = (bi / L.bladeCount) * Math.PI * 2;
    const bladeHolder = new THREE.Group();
    bladeHolder.name = `fan_blade_arm_${bi + 1}`;
    bladeHolder.rotation.z = theta;
    rotorPivot.add(bladeHolder);

    const bladeMesh = makeMesh(`fan_blade_${bi + 1}`, bladeGeo, matBlade);
    bladeMesh.rotation.y = 0.44;
    bladeHolder.add(bladeMesh);
  }
  bladeGeo.dispose();

  const ringInnerGeo = new THREE.TorusGeometry(L.rRingInner, 0.0048 * S, 6, lodSeg(24, 16));
  const ringOuterGeo = new THREE.TorusGeometry(L.rRingOuter, 0.0052 * S, 6, lodSeg(28, 18));

  const frontRing1 = markNamedPart(makeMesh('fan_front_ring_inner', ringInnerGeo, matGrille));
  frontRing1.position.set(0, L.centerY, L.frontGrilleZ + 0.004 * S);
  animGroup.add(frontRing1);

  const frontRing2 = makeMesh('fan_front_ring_outer', ringOuterGeo, matGrille);
  frontRing2.position.set(0, L.centerY, L.frontGrilleZ + 0.004 * S);
  animGroup.add(frontRing2);

  const rearRing1 = makeMesh('fan_rear_ring_inner', ringInnerGeo, matGrille);
  rearRing1.position.set(0, L.centerY, L.rearGrilleZ - 0.004 * S);
  animGroup.add(rearRing1);

  const rearRing2 = makeMesh('fan_rear_ring_outer', ringOuterGeo, matGrille);
  rearRing2.position.set(0, L.centerY, L.rearGrilleZ - 0.004 * S);
  animGroup.add(rearRing2);

  ringInnerGeo.dispose();
  ringOuterGeo.dispose();

  const buildGrilleSlats = (prefix, zPos, count) => {
    for (let i = 0; i < count; i++) {
      const frac = ((i + 0.5) / count) * 2 - 1;
      const yOff = frac * (L.rAperture * 0.88);
      const chordHalf = Math.sqrt(Math.max(0.0001, L.rAperture * L.rAperture - yOff * yOff)) + 0.010 * S;
      const slatGeo = makeRoundedBox(chordHalf * 2, 0.008 * S, 0.007 * S, 0.002 * S, 1, 2.2);
      const slat = makeMesh(`${prefix}_${i + 1}`, slatGeo, matGrille);
      slat.position.set(0, L.centerY + yOff, zPos);
      animGroup.add(slat);
      slatGeo.dispose();
    }
  };
  buildGrilleSlats('fan_front_slat', L.frontGrilleZ - 0.003 * S, 7);
  buildGrilleSlats('fan_rear_slat', L.rearGrilleZ + 0.003 * S, 6);

  const badgeGeo = makeLatheProfile([
    [0, -0.006 * S],
    [L.rBadge, -0.006 * S],
    [L.rBadge * 1.04, 0.002 * S],
    [L.rBadge * 0.96, 0.010 * S],
    [0, 0.010 * S]
  ], lodSeg(20, 14));
  const badgeMesh = markNamedPart(makeMesh('fan_front_badge', badgeGeo, matChrome));
  badgeMesh.rotation.x = Math.PI * 0.5;
  badgeMesh.position.set(0, L.centerY, L.frontGrilleZ + 0.006 * S);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_fan_badge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#25313C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EAE3D2';
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 - Math.PI * 0.5;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * h * 0.14, w * 0.10, a - 0.7, a + 1.4);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AERO-20', cx, cy + h * 0.24, w * 0.64);
  }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.25 });

  mountSurfaceDecal('fan_badge_emblem', badgeMesh, matBadgeDecal, [L.rBadge * 1.72, L.rBadge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const ctrlW = L.boxW * 0.66;
  const ctrlD = L.boxD * 0.62;
  const ctrlH = 0.022 * S;
  const ctrlGeo = makeRecessedPanel(ctrlW, ctrlH, ctrlD, 0.016 * S, 0.009 * S, 0.005 * S, { upAxis: '+y' });
  const ctrlPanel = markNamedPart(makeMesh('fan_control_panel', ctrlGeo, matTrim));
  ctrlPanel.position.set(0, L.topDeckY + ctrlH * 0.5 - 0.004 * S, 0);
  animGroup.add(ctrlPanel);
  ctrlGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [ctrlW * 0.30, L.topDeckY + ctrlH - 0.006 * S, 0], {
    role: 'speed_dial',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-120, 120] }
  }));

  const dialBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial * 0.94, 0.016 * S],
    [L.rDial * 0.78, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 12));
  const dialBase = makeMesh('fan_speed_dial_base', dialBaseGeo, matGrille);
  dialPivot.add(dialBase);
  dialBaseGeo.dispose();

  const dialFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.011 * S, 0.016 * S, L.rDial * 1.75, 0.003 * S, 1, 2.4));
  const dialFin = makeMesh('fan_speed_dial_fin', dialFinGeo, matChrome);
  dialFin.position.set(0, 0.020 * S, 0);
  dialPivot.add(dialFin);
  dialFinGeo.dispose();

  const ledCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rLed * 1.55, 0],
    [L.rLed * 1.35, 0.008 * S],
    [0, 0.008 * S]
  ], lodSeg(12, 8));
  const ledCollar = makeMesh('fan_led_bezel', ledCollarGeo, matChrome);
  ledCollar.position.set(-ctrlW * 0.32, L.topDeckY + ctrlH - 0.008 * S, 0.012 * S);
  animGroup.add(ledCollar);
  ledCollarGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const ledLens = markNamedPart(makeMesh('fan_power_led', ledLensGeo, matLed, false));
  ledLens.position.set(-ctrlW * 0.32, L.topDeckY + ctrlH + 0.001 * S, 0.012 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const ledStripGeo = makeRoundedBox(ctrlW * 0.22, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const ledStrip = makeMesh('fan_mode_bar_led', ledStripGeo, matLed, false);
  ledStrip.position.set(-ctrlW * 0.32, L.topDeckY + ctrlH - 0.004 * S, -0.018 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const handleHalfW = Math.min(0.095 * S, ctrlW * 0.24);
  const handleTopY = L.topDeckY + 0.056 * S;
  const handleGeo = makeTaperedTube(
    [
      [-handleHalfW, L.topDeckY - 0.006 * S, 0],
      [-handleHalfW * 0.92, handleTopY, 0],
      [0, handleTopY + 0.006 * S, 0],
      [handleHalfW * 0.92, handleTopY, 0],
      [handleHalfW, L.topDeckY - 0.006 * S, 0]
    ],
    [0.011 * S, 0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S],
    { tubularSeg: lodSeg(18, 12), radialSeg: 10, profile: 'd_trim', aspect: 1.25 }
  );
  const handleMesh = markNamedPart(makeMesh('fan_carry_handle', handleGeo, matChrome));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const cordPortX = -hw + 0.088 * S;
  const cordPortY = L.footH + 0.082 * S;
  const cordBootGeo = makeLatheProfile([
    [0, 0],
    [0.016 * S, 0],
    [0.013 * S, 0.016 * S],
    [0.009 * S, 0.028 * S],
    [0, 0.028 * S]
  ], lodSeg(12, 8));
  const cordBoot = markNamedPart(makeMesh('fan_cord_boot', cordBootGeo, matRubber));
  cordBoot.rotation.x = -Math.PI * 0.5;
  cordBoot.position.set(cordPortX, cordPortY, -L.boxD * 0.5 + 0.004 * S);
  animGroup.add(cordBoot);
  cordBootGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.018 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  const cleatL = makeMesh('fan_cord_cleat_1', cleatGeo, matTrim);
  cleatL.position.set(hw - 0.072 * S, L.footH + 0.078 * S, -L.boxD * 0.5 - 0.010 * S);
  animGroup.add(cleatL);
  const cleatR = makeMesh('fan_cord_cleat_2', cleatGeo, matTrim);
  cleatR.position.set(hw - 0.072 * S, L.topDeckY - 0.078 * S, -L.boxD * 0.5 - 0.010 * S);
  animGroup.add(cleatR);
  cleatGeo.dispose();

  const cordLoopGeo = makeTaperedTube(
    [
      [cordPortX, cordPortY, -L.boxD * 0.5 - 0.020 * S],
      [cordPortX - 0.015 * S, cordPortY - 0.026 * S, -L.boxD * 0.5 - 0.028 * S],
      [cordPortX + 0.032 * S, cordPortY - 0.034 * S, -L.boxD * 0.5 - 0.024 * S],
      [cordPortX + 0.048 * S, cordPortY - 0.012 * S, -L.boxD * 0.5 - 0.010 * S]
    ],
    0.0055 * S,
    { tubularSeg: lodSeg(12, 8), radialSeg: 8 }
  );
  const cordLoop = makeMesh('fan_power_cord_stub', cordLoopGeo, matRubber);
  animGroup.add(cordLoop);
  cordLoopGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_fan_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DDE3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3038';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL BF-20', w * 0.5, 42, w - 28);
    ctx2d.font = '18px sans-serif';
    ctx2d.fillText('240V ~ 50Hz  55W', w * 0.5, 76, w - 28);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DO NOT INSERT FINGERS', w * 0.5, 108, w - 28);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.35 });

  mountSurfaceDecal('fan_rear_spec_plate', housingMesh, matSpecDecal, [0.115 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [0, -hh + 0.040 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  addSocket('top_stack', animGroup, [0, handleTopY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_exhaust', animGroup, [0, L.centerY, L.frontGrilleZ + 0.020 * S], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_status']
  });
  addSocket('port_a', animGroup, [cordPortX, cordPortY, -L.boxD * 0.5 - 0.026 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([housingMesh, frontBezel, rearBezel], {
    name: 'col_fan_housing',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_fan_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.footH * 0.5, 0],
    halfExtents: [L.boxW * 0.46, L.footH * 0.5, L.boxD * (L.hasStabilizerFeet ? 0.78 : 0.5)],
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