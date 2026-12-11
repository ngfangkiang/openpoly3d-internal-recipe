// Asset: urban_traffic_light | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'urban_traffic_light',
  name: 'Urban Traffic Light',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'signal_state_switchable', 'customizable_colorway'],
  sceneTags: ['city', 'street', 'traffic_light', 'signal', 'signage', 'lamp', 'urban', 'crosswalk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Pole finial mount for cameras, sirens, or ambient status beacons',
    wall_mount: 'Mid-pole bracket mount for street signs, planters, or sensor pods',
    slot_1: 'Primary signal head crown mount for status VFX or mini-beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'city_yellow',
      options: ['city_yellow', 'metro_slate', 'heritage_green']
    },
    signalState: {
      type: 'select',
      group: 'state',
      default: 'green',
      options: ['red', 'amber', 'green']
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.6,
      max: 4.2,
      step: 0.2
    },
    hasCantileverArm: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasPedestrianBox: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'City Intersection Signal',
      values: { colorway: 'city_yellow', signalState: 'green', poleHeight: 3.4, hasCantileverArm: true, hasPedestrianBox: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Post Signal',
      values: { colorway: 'metro_slate', signalState: 'red', poleHeight: 2.6, hasCantileverArm: false, hasPedestrianBox: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Avenue Mast',
      values: { colorway: 'city_yellow', signalState: 'amber', poleHeight: 4.2, hasCantileverArm: true, hasPedestrianBox: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Red Stop Signal',
      values: { colorway: 'metro_slate', signalState: 'red', poleHeight: 3.6, hasCantileverArm: true, hasPedestrianBox: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Heritage Crosswalk Post',
      values: { colorway: 'heritage_green', signalState: 'amber', poleHeight: 3.0, hasCantileverArm: false, hasPedestrianBox: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'pedestrian_crosswalk_sign',
    'sidewalk_bollard_post',
    'city_utility_control_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['city_yellow', 'metro_slate', 'heritage_green'], 'city_yellow');
  const signalState = pick(options.signalState, ['red', 'amber', 'green'], 'green');
  const poleHeight = clamp(options.poleHeight, 2.6, 4.2, 3.4);
  const hasCantileverArm = options.hasCantileverArm !== undefined ? Boolean(options.hasCantileverArm) : true;
  const hasPedestrianBox = options.hasPedestrianBox !== undefined ? Boolean(options.hasPedestrianBox) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, signalState, poleHeight, hasCantileverArm, hasPedestrianBox, nightMode, scale: scaleVal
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
    city_yellow:    { housing: '#E5A924', pole: '#4B5563', trim: '#232830', stripe: '#F4C430', signBg: '#1F6E43' },
    metro_slate:    { housing: '#363E4A', pole: '#647080', trim: '#1E232B', stripe: '#E5A924', signBg: '#1E4E79' },
    heritage_green: { housing: '#2F5D46', pole: '#2A3F35', trim: '#1E2623', stripe: '#D4A24C', signBg: '#234B38' }
  };
  const pal = PALETTES[colorway] || PALETTES.city_yellow;

  const S = scaleVal;
  const plinthH = 0.16 * S;
  const rPlinthBot = 0.25 * S;
  const rPlinthTop = 0.21 * S;
  const flangeH = 0.055 * S;
  const rFlange = 0.165 * S;
  const poleH = poleHeight * S;
  const rPoleBot = 0.088 * S;
  const rPoleTop = 0.062 * S;
  const poleTopY = plinthH + poleH;

  const headW = 0.30 * S;
  const headH = 0.86 * S;
  const headD = 0.24 * S;
  const headCenterY = poleTopY - headH * 0.56;
  const headCenterZ = rPoleTop + headD * 0.5 + 0.085 * S;
  const rLens = 0.088 * S;
  const lensStepY = 0.255 * S;

  const armY = poleTopY - 0.16 * S;
  const armLen = 1.48 * S;
  const rArm = 0.044 * S;

  const L = strictLayout({
    S, plinthH, rPlinthBot, rPlinthTop, flangeH, rFlange,
    poleH, rPoleBot, rPoleTop, poleTopY,
    headW, headH, headD, headCenterY, headCenterZ, rLens, lensStepY,
    armY, armLen, rArm
  });

  const lensDef = {
    red:   { on: '#FF3B30', off: '#521A18' },
    amber: { on: '#FFAE19', off: '#593D14' },
    green: { on: '#1EE06E', off: '#134A2A' }
  };

  const getLensParams = (which, activeState, isNight) => {
    const isOn = activeState === which;
    const def = lensDef[which];
    return {
      color: isOn ? def.on : def.off,
      emissive: isOn ? def.on : def.off,
      emissiveIntensity: isOn ? (isNight ? 1.55 : 0.62) : (isNight ? 0.08 : 0.03),
      dayEmissive: isOn ? def.on : def.off,
      dayEmissiveIntensity: isOn ? 0.62 : 0.03,
      nightEmissive: isOn ? def.on : def.off,
      nightEmissiveIntensity: isOn ? 1.55 : 0.08
    };
  };

  const matConcrete = makeMat('mat_traffic_concrete', 'stone_mineral', {
    color: '#88909A', roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matPole = makeMat('mat_traffic_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matHousing = makeMat('mat_traffic_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.32
  });
  const matDarkTrim = makeMat('mat_traffic_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.14
  });
  const matRubber = makeMat('mat_traffic_rubber', 'secondary_trim', {
    color: '#1E2228', roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_traffic_hardware', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matReflect = makeMat('mat_traffic_reflect', 'cloth_accent', {
    color: pal.stripe, roughness: 0.32, metalness: 0.10,
    dayEmissive: pal.stripe, dayEmissiveIntensity: 0.05,
    nightEmissive: pal.stripe, nightEmissiveIntensity: 0.32
  });
  const matSensorGlass = makeMat('mat_traffic_sensor_glass', 'glass_clear', {
    color: '#9ADBF5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
  });

  const redP = getLensParams('red', signalState, nightMode);
  const ambP = getLensParams('amber', signalState, nightMode);
  const grnP = getLensParams('green', signalState, nightMode);

  const matLensRed = makeMat('mat_lens_red', 'emissive_core', { roughness: 0.14, metalness: 0.12, ...redP });
  const matLensAmber = makeMat('mat_lens_amber', 'emissive_core', { roughness: 0.14, metalness: 0.12, ...ambP });
  const matLensGreen = makeMat('mat_lens_green', 'emissive_core', { roughness: 0.14, metalness: 0.12, ...grnP });
  const matCabinetLed = makeMat('mat_cabinet_led', 'emissive_core', {
    color: '#00E5FF', roughness: 0.16, metalness: 0.10,
    emissive: '#00E5FF', emissiveIntensity: nightMode ? 1.15 : 0.22,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.city_yellow;
    const st = applied.signalState || 'green';
    const isNight = Boolean(applied.nightMode);
    if (matByName.mat_traffic_housing) matByName.mat_traffic_housing.color.set(p.housing);
    if (matByName.mat_traffic_pole) matByName.mat_traffic_pole.color.set(p.pole);
    if (matByName.mat_traffic_trim) matByName.mat_traffic_trim.color.set(p.trim);
    if (matByName.mat_traffic_reflect) {
      matByName.mat_traffic_reflect.color.set(p.stripe);
      setDayEmissive(matByName.mat_traffic_reflect, p.stripe, 0.05);
      setNightEmissive(matByName.mat_traffic_reflect, p.stripe, 0.32);
    }
    for (const [which, mName] of [['red', 'mat_lens_red'], ['amber', 'mat_lens_amber'], ['green', 'mat_lens_green']]) {
      const m = matByName[mName];
      if (!m) continue;
      const lp = getLensParams(which, st, isNight);
      m.color.set(lp.color);
      setDayEmissive(m, lp.dayEmissive, lp.dayEmissiveIntensity);
      setNightEmissive(m, lp.nightEmissive, lp.nightEmissiveIntensity);
    }
    if (matByName.mat_cabinet_led) {
      setDayEmissive(matByName.mat_cabinet_led, '#00E5FF', 0.22);
      setNightEmissive(matByName.mat_cabinet_led, '#00E5FF', 1.15);
    }
  });

  // 1. Foundation Plinth, Base Flange & Tapered Pole
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.22],
    [L.rPlinthTop, L.plinthH * 0.88],
    [L.rPlinthTop * 0.92, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('traffic_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.01 * S],
    [L.rFlange, L.plinthH - 0.01 * S],
    [L.rFlange, L.plinthH + L.flangeH * 0.72],
    [L.rPoleBot * 1.26, L.plinthH + L.flangeH],
    [L.rPoleBot * 1.18, L.plinthH + L.flangeH + 0.14 * S],
    [L.rPoleBot * 1.04, L.plinthH + L.flangeH + 0.18 * S],
    [0, L.plinthH + L.flangeH + 0.18 * S]
  ], 12));
  const flangeMesh = markNamedPart(makeMesh('traffic_base_flange', flangeGeo, matPole));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.042 * S, 6));
  const washerGeo = new THREE.CylinderGeometry(0.026 * S, 0.026 * S, 0.010 * S, 8);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rBolt = L.rFlange * 0.78;
    const bx = Math.cos(ang) * rBolt;
    const bz = Math.sin(ang) * rBolt;
    const washer = makeMesh(`base_washer_${i + 1}`, washerGeo, matDarkTrim);
    washer.position.set(bx, L.plinthH + L.flangeH * 0.74, bz);
    animGroup.add(washer);
    const bolt = makeMesh(`base_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(bx, L.plinthH + L.flangeH * 0.96, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();
  washerGeo.dispose();

  const poleGeo = makeLatheProfile([
    [0, L.plinthH + L.flangeH],
    [L.rPoleBot, L.plinthH + L.flangeH],
    [L.rPoleBot * 0.94, L.plinthH + L.poleH * 0.35],
    [L.rPoleTop * 1.08, L.plinthH + L.poleH * 0.72],
    [L.rPoleTop, L.poleTopY],
    [L.rPoleTop * 1.18, L.poleTopY + 0.022 * S],
    [L.rPoleTop * 0.85, L.poleTopY + 0.068 * S],
    [0, L.poleTopY + 0.085 * S]
  ], 12);
  const poleMesh = markNamedPart(makeMesh('traffic_pole', poleGeo, matPole));
  animGroup.add(poleMesh);
  poleGeo.dispose();

  const midCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPoleBot * 1.06, 0], [L.rPoleBot * 1.12, 0.03 * S], [L.rPoleBot * 1.06, 0.085 * S], [0, 0.085 * S]
  ], 12));
  const midCollar = makeMesh('pole_mid_collar', midCollarGeo, matDarkTrim);
  midCollar.position.set(0, L.plinthH + L.poleH * 0.44, 0);
  animGroup.add(midCollar);
  midCollarGeo.dispose();

  // Rear service hatch on lower pole (-Z face)
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.24 * S, 0.032 * S, 0.008 * S, 1, 2.4));
  const rearHatch = makeMesh('pole_service_hatch', hatchGeo, matDarkTrim);
  rearHatch.position.set(0, L.plinthH + 0.56 * S, -L.rPoleBot * 0.92);
  animGroup.add(rearHatch);
  hatchGeo.dispose();

  // Top photocell dusk-to-dawn optical sensor & telemetry antenna (asymmetric crown accent)
  const sensorBaseGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.030 * S, 0.026 * S], [0, 0.026 * S]
  ], 10);
  const sensorBase = makeMesh('photocell_base', sensorBaseGeo, matDarkTrim);
  sensorBase.position.set(0, L.poleTopY + 0.072 * S, 0);
  animGroup.add(sensorBase);
  sensorBaseGeo.dispose();

  const sensorDomeGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.024 * S], [0.018 * S, 0.044 * S], [0, 0.050 * S]
  ], 10);
  const sensorDome = markNamedPart(makeMesh('photocell_dome', sensorDomeGeo, matSensorGlass, false));
  sensorDome.position.set(0, L.poleTopY + 0.092 * S, 0);
  animGroup.add(sensorDome);
  sensorDomeGeo.dispose();

  const antennaMast = makeStrutBetween(
    'telemetry_antenna',
    [-L.rPoleTop * 0.55, L.poleTopY + 0.04 * S, -0.02 * S],
    [-L.rPoleTop * 0.85, L.poleTopY + 0.28 * S, -0.04 * S],
    [0.009 * S, 0.005 * S],
    matHardware,
    { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(antennaMast);

  // 2. Utility Electrical Relay Cabinet (mounted on -X side of lower pole)
  const cabW = 0.20 * S;
  const cabH = 0.38 * S;
  const cabD = 0.24 * S;
  const cabY = L.plinthH + 1.05 * S;
  const cabX = -(L.rPoleBot + cabW * 0.5 + 0.036 * S);

  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(cabW, cabH, cabD, 0.016 * S, 2, roleProfile.smoothness || 2.35));
  const cabMesh = markNamedPart(makeMesh('relay_cabinet', cabGeo, matPole));
  cabMesh.position.set(cabX, cabY, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const cabCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(cabW + 0.024 * S, 0.032 * S, cabD + 0.024 * S, 0.008 * S, 1, 2.4));
  const cabCap = makeMesh('relay_cabinet_cap', cabCapGeo, matDarkTrim);
  cabCap.position.set(cabX, cabY + cabH * 0.5 + 0.006 * S, 0);
  animGroup.add(cabCap);
  cabCapGeo.dispose();

  makeStrutBetween('cab_mount_top', [cabX + cabW * 0.35, cabY + cabH * 0.32, 0], [0, cabY + cabH * 0.32, 0], 0.022 * S, matDarkTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });
  makeStrutBetween('cab_mount_bot', [cabX + cabW * 0.35, cabY - cabH * 0.32, 0], [0, cabY - cabH * 0.32, 0], 0.022 * S, matDarkTrim, { embed: 0.02 * S, radialSeg: 8, parent: animGroup });

  const ledGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const cabLed = makeMesh('cabinet_status_led', ledGeo, matCabinetLed, false);
  cabLed.position.set(cabX - cabW * 0.5 - 0.004 * S, cabY + cabH * 0.28, cabD * 0.24);
  animGroup.add(cabLed);
  ledGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_cabinet_hazard', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4C430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.52, h * 0.18);
    ctx2d.lineTo(w * 0.36, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.82);
    ctx2d.lineTo(w * 0.64, h * 0.46);
    ctx2d.lineTo(w * 0.50, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 128, height: 128, roughness: 0.38, metalness: 0.06 });
  mountSurfaceDecal('cabinet_hazard_decal', cabMesh, matHazardDecal, [0.11 * S, 0.11 * S], {
    face: '-x',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Shared Visor Hood & Fresnel Lens Geometries for Signal Heads
  const rVisorIn = L.rLens * 1.06;
  const rVisorOut = L.rLens * 1.24;
  const visorPts = [];
  const visorSegs = 12;
  for (let i = 0; i <= visorSegs; i++) {
    const a = -0.18 * Math.PI + (1.36 * Math.PI * i) / visorSegs;
    visorPts.push([Math.cos(a) * rVisorOut, Math.sin(a) * rVisorOut]);
  }
  for (let i = visorSegs; i >= 0; i--) {
    const a = -0.18 * Math.PI + (1.36 * Math.PI * i) / visorSegs;
    visorPts.push([Math.cos(a) * rVisorIn, Math.sin(a) * rVisorIn]);
  }
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorPts, 0.145 * S, 0.006 * S, {
    axis: 'z', bevelSegments: 1, creaseDeg: 45
  }));

  const lensGeo = makeLatheProfile([
    [0, 0],
    [L.rLens, 0],
    [L.rLens * 0.96, 0.018 * S],
    [L.rLens * 0.68, 0.036 * S],
    [0, 0.044 * S]
  ], 16);
  const gasketGeo = new THREE.TorusGeometry(L.rLens * 1.02, 0.013 * S, 8, 16);

  const buildSignalHead = (prefix, centerPos, isHorizontal) => {
    const w = isHorizontal ? L.headH : L.headW;
    const h = isHorizontal ? L.headW : L.headH;
    const d = L.headD;

    const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(w + 0.095 * S, h + 0.095 * S, 0.026 * S, 0.014 * S, 1, 2.5));
    const backplate = makeMesh(`${prefix}_backplate`, backplateGeo, matDarkTrim);
    backplate.position.set(centerPos[0], centerPos[1], centerPos[2] - d * 0.22);
    animGroup.add(backplate);
    backplateGeo.dispose();

    const reflectGeo = makeRoundedBox(w + 0.115 * S, h + 0.115 * S, 0.012 * S, 0.012 * S, 1, 2.5);
    const reflectRim = makeMesh(`${prefix}_reflect_border`, reflectGeo, matReflect);
    reflectRim.position.set(centerPos[0], centerPos[1], centerPos[2] - d * 0.22 - 0.016 * S);
    animGroup.add(reflectRim);
    reflectGeo.dispose();

    const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(w, h, d, 0.028 * S, 2, 2.35, 0.97));
    const bodyMesh = markNamedPart(makeMesh(`${prefix}_housing`, bodyGeo, matHousing));
    bodyMesh.position.set(centerPos[0], centerPos[1], centerPos[2]);
    animGroup.add(bodyMesh);
    bodyGeo.dispose();

    const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(w * 0.78, h * 0.84, 0.036 * S, 0.012 * S, 1, 2.4));
    const rearCap = makeMesh(`${prefix}_rear_cover`, rearCapGeo, matDarkTrim);
    rearCap.position.set(centerPos[0], centerPos[1], centerPos[2] - d * 0.5 - 0.008 * S);
    animGroup.add(rearCap);
    rearCapGeo.dispose();

    const lamps = [
      ['red', matLensRed, isHorizontal ? -L.lensStepY : L.lensStepY],
      ['amber', matLensAmber, 0],
      ['green', matLensGreen, isHorizontal ? L.lensStepY : -L.lensStepY]
    ];

    for (const [lampTag, lMat, offset] of lamps) {
      const lx = centerPos[0] + (isHorizontal ? offset : 0);
      const ly = centerPos[1] + (isHorizontal ? 0 : offset);
      const lz = centerPos[2] + d * 0.5;

      const gasket = makeMesh(`${prefix}_gasket_${lampTag}`, gasketGeo, matRubber);
      gasket.position.set(lx, ly, lz + 0.004 * S);
      animGroup.add(gasket);

      const lens = makeMesh(`${prefix}_lens_${lampTag}`, lensGeo, lMat, false);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.set(lx, ly, lz - 0.004 * S);
      animGroup.add(lens);

      const visor = makeMesh(`${prefix}_visor_${lampTag}`, visorGeo, matDarkTrim);
      visor.position.set(lx, ly, lz + 0.068 * S);
      animGroup.add(visor);
    }

    return bodyMesh;
  };

  // 3. Primary Vertical 3-Lamp Signal Head + Brackets & Conduit Cable
  buildSignalHead('main_signal', [0, L.headCenterY, L.headCenterZ], false);

  makeStrutBetween(
    'main_bracket_top',
    [0, L.headCenterY + L.headH * 0.34, 0],
    [0, L.headCenterY + L.headH * 0.34, L.headCenterZ - L.headD * 0.35],
    0.026 * S, matDarkTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'main_bracket_bot',
    [0, L.headCenterY - L.headH * 0.34, 0],
    [0, L.headCenterY - L.headH * 0.34, L.headCenterZ - L.headD * 0.35],
    0.026 * S, matDarkTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
  );

  const conduitGeo = makeTaperedTube([
    [0.032 * S, L.headCenterY - L.headH * 0.22, L.rPoleTop * 0.65],
    [0.056 * S, L.headCenterY - L.headH * 0.14, L.headCenterZ - L.headD * 0.56],
    [0.025 * S, L.headCenterY - L.headH * 0.06, L.headCenterZ - L.headD * 0.44]
  ], 0.012 * S, 12, 8);
  const conduitMesh = makeMesh('signal_conduit_cable', conduitGeo, matRubber);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 4. Optional Cantilever Mast Arm + Overhead Signal Head + Street Name Sign
  if (hasCantileverArm) {
    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.24 * S, 0.18 * S, 0.018 * S, 1, 2.4));
    const gusset = markNamedPart(makeMesh('cantilever_gusset', gussetGeo, matDarkTrim));
    gusset.position.set(L.rPoleTop * 0.55, L.armY, 0);
    animGroup.add(gusset);
    gussetGeo.dispose();

    const armTubeGeo = makeTaperedTube([
      [0, L.armY, 0],
      [L.armLen * 0.35, L.armY + 0.055 * S, 0],
      [L.armLen * 0.72, L.armY + 0.08 * S, 0],
      [L.armLen, L.armY + 0.075 * S, 0]
    ], [L.rArm * 1.18, L.rArm * 1.04, L.rArm * 0.90, L.rArm * 0.78], 16, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh('cantilever_arm', armTubeGeo, matPole));
    animGroup.add(armMesh);
    armTubeGeo.dispose();

    makeStrutBetween(
      'cantilever_brace',
      [L.rPoleTop * 0.5, L.armY - 0.34 * S, 0],
      [L.armLen * 0.42, L.armY + 0.05 * S, 0],
      0.018 * S, matPole, { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );

    const endCapGeo = makeLatheProfile([[0, 0], [L.rArm * 0.92, 0], [L.rArm * 0.78, 0.032 * S], [0, 0.042 * S]], 10);
    const endCap = makeMesh('cantilever_end_cap', endCapGeo, matDarkTrim);
    endCap.rotation.z = -Math.PI * 0.5;
    endCap.position.set(L.armLen - 0.008 * S, L.armY + 0.075 * S, 0);
    animGroup.add(endCap);
    endCapGeo.dispose();

    // Overhead Horizontal Signal Head hanging from cantilever tip
    const ohX = L.armLen * 0.80;
    const ohY = L.armY - 0.24 * S;
    const ohZ = 0.02 * S;
    buildSignalHead('overhead_signal', [ohX, ohY, ohZ], true);

    makeStrutBetween('oh_hanger_l', [ohX - 0.22 * S, L.armY + 0.07 * S, 0], [ohX - 0.22 * S, ohY + L.headW * 0.44, ohZ], 0.018 * S, matDarkTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('oh_hanger_r', [ohX + 0.22 * S, L.armY + 0.07 * S, 0], [ohX + 0.22 * S, ohY + L.headW * 0.44, ohZ], 0.018 * S, matDarkTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });

    // Street Name Signboard mid-arm
    const signW = 0.58 * S;
    const signH = 0.16 * S;
    const signD = 0.028 * S;
    const signX = L.armLen * 0.34;
    const signY = L.armY + 0.20 * S;

    const signGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, signD, 0.008 * S, 1, 2.5));
    const signMesh = markNamedPart(makeMesh('street_name_sign', signGeo, matDarkTrim));
    signMesh.position.set(signX, signY, 0);
    animGroup.add(signMesh);
    signGeo.dispose();

    makeStrutBetween('sign_post_l', [signX - signW * 0.32, L.armY + 0.04 * S, 0], [signX - signW * 0.32, signY - signH * 0.40, 0], 0.013 * S, matHardware, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });
    makeStrutBetween('sign_post_r', [signX + signW * 0.32, L.armY + 0.04 * S, 0], [signX + signW * 0.32, signY - signH * 0.40, 0], 0.013 * S, matHardware, { embed: 0.018 * S, radialSeg: 8, parent: animGroup });

    const matStreetDecal = makeCanvasDecal('mat_street_name_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.signBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#EEF5FB';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 54px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MAIN AVE', w * 0.5, h * 0.52, w - 56);
    }, { width: 512, height: 128, roughness: 0.34, metalness: 0.04 });

    mountSurfaceDecal('street_sign_front', signMesh, matStreetDecal, [signW * 0.94, signH * 0.88], {
      face: '+z', surfaceOffset: 0.004 * S, parent: animGroup
    });
    mountSurfaceDecal('street_sign_back', signMesh, matStreetDecal, [signW * 0.94, signH * 0.88], {
      face: '-z', surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  visorGeo.dispose();
  lensGeo.dispose();
  gasketGeo.dispose();

  // 5. Optional Pedestrian Crosswalk Signal Box & Push-Button Unit
  if (hasPedestrianBox) {
    const pedW = 0.24 * S;
    const pedH = 0.26 * S;
    const pedD = 0.16 * S;
    const pedY = Math.min(L.headCenterY - L.headH * 0.5 - 0.26 * S, L.plinthH + 1.92 * S);
    const pedX = L.rPoleBot + pedW * 0.5 + 0.035 * S;

    const pedGeo = bakeConvexEdgeHighlight(makeRecessedPanel(pedW, pedH, pedD, 0.028 * S, 0.032 * S, 0.010 * S, { face: '+z' }));
    const pedBox = markNamedPart(makeMesh('pedestrian_signal_box', pedGeo, matDarkTrim));
    pedBox.position.set(pedX, pedY, 0.01 * S);
    animGroup.add(pedBox);
    pedGeo.dispose();

    const pedHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(pedW + 0.012 * S, 0.022 * S, 0.095 * S, 0.006 * S, 1, 2.4));
    const pedHood = makeMesh('pedestrian_signal_hood', pedHoodGeo, matHousing);
    pedHood.position.set(pedX, pedY + pedH * 0.5 - 0.006 * S, 0.01 * S + pedD * 0.5 + 0.032 * S);
    animGroup.add(pedHood);
    pedHoodGeo.dispose();

    makeStrutBetween('ped_box_mount', [0, pedY, 0], [pedX - pedW * 0.35, pedY, 0.01 * S], 0.020 * S, matDarkTrim, { embed: 0.022 * S, radialSeg: 8, parent: animGroup });

    const isWalk = signalState === 'green';
    const matPedDisplay = makeCanvasDecal('mat_ped_display', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#111418';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B323C';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      if (isWalk) {
        ctx2d.fillStyle = '#E8FFF2';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.52, h * 0.26, 20, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E8FFF2';
        ctx2d.lineWidth = 18;
        ctx2d.lineCap = 'round';
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.50, h * 0.36);
        ctx2d.lineTo(w * 0.48, h * 0.60);
        ctx2d.moveTo(w * 0.49, h * 0.42);
        ctx2d.lineTo(w * 0.34, h * 0.56);
        ctx2d.moveTo(w * 0.49, h * 0.42);
        ctx2d.lineTo(w * 0.66, h * 0.54);
        ctx2d.moveTo(w * 0.48, h * 0.60);
        ctx2d.lineTo(w * 0.36, h * 0.84);
        ctx2d.moveTo(w * 0.48, h * 0.60);
        ctx2d.lineTo(w * 0.64, h * 0.84);
        ctx2d.stroke();
      } else {
        ctx2d.fillStyle = '#FF6A2B';
        ctx2d.fillRect(w * 0.34, h * 0.44, w * 0.32, h * 0.36);
        for (const fx of [0.36, 0.44, 0.52, 0.60]) {
          ctx2d.fillRect(w * fx, h * 0.20, w * 0.06, h * 0.28);
        }
        ctx2d.fillRect(w * 0.24, h * 0.48, w * 0.12, h * 0.14);
      }
    }, {
      width: 256, height: 256, transparent: false, roughness: 0.18, metalness: 0.08,
      emissive: isWalk ? '#A8FFD0' : '#FF6A2B',
      emissiveIntensity: nightMode ? 1.15 : 0.45,
      dayEmissive: isWalk ? '#A8FFD0' : '#FF6A2B', dayEmissiveIntensity: 0.45,
      nightEmissive: isWalk ? '#A8FFD0' : '#FF6A2B', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('ped_signal_screen', pedBox, matPedDisplay, [pedW * 0.72, pedH * 0.74], {
      face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: animGroup
    });

    // Crosswalk Push-Button Unit at ergonomic height (~1.18m)
    const btnY = L.plinthH + 1.02 * S;
    const btnZ = L.rPoleBot + 0.042 * S;
    const btnBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.22 * S, 0.072 * S, 0.012 * S, 1, 2.4));
    const btnBox = markNamedPart(makeMesh('crosswalk_button_housing', btnBoxGeo, matHousing));
    btnBox.position.set(0, btnY, btnZ);
    animGroup.add(btnBox);
    btnBoxGeo.dispose();

    const btnRimGeo = new THREE.CylinderGeometry(0.026 * S, 0.030 * S, 0.018 * S, 12);
    const btnRim = makeMesh('crosswalk_button_collar', btnRimGeo, matDarkTrim);
    btnRim.rotation.x = Math.PI * 0.5;
    btnRim.position.set(0, btnY - 0.045 * S, btnZ + 0.036 * S);
    animGroup.add(btnRim);
    btnRimGeo.dispose();

    const btnCapGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.016 * S]], 12);
    const btnCap = markNamedPart(makeMesh('crosswalk_push_button', btnCapGeo, matHardware));
    btnCap.rotation.x = Math.PI * 0.5;
    btnCap.position.set(0, btnY - 0.045 * S, btnZ + 0.042 * S);
    animGroup.add(btnCap);
    btnCapGeo.dispose();

    const matBtnSign = makeCanvasDecal('mat_push_btn_sign', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5F7FA';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E232B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#1E232B';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PUSH', w * 0.5, h * 0.34, w - 36);
      ctx2d.fillText('FOR WALK', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 128, roughness: 0.38, metalness: 0.04 });
    mountSurfaceDecal('crosswalk_btn_sign', btnBox, matBtnSign, [0.092 * S, 0.068 * S], {
      face: '+z', offsetUV: [0, 0.045 * S], surfaceOffset: 0.004 * S, parent: animGroup
    });
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.poleTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.plinthH + L.poleH * 0.52, L.rPoleBot + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.headCenterY + L.headH * 0.5 + 0.02 * S, L.headCenterZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([plinthMesh, poleMesh, cabMesh], {
    name: 'col_traffic_pole',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  if (hasCantileverArm) {
    addCollider({
      name: 'col_cantilever_arm',
      type: 'box',
      parentNode: animGroup,
      center: [L.armLen * 0.52, L.armY - 0.06 * S, 0.02 * S],
      halfExtents: [L.armLen * 0.52, 0.34 * S, 0.24 * S],
      layer: 'prop'
    });
  }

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