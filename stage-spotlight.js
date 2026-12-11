// Asset: stage_spotlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Stylized Fresnel theatrical stage spotlight on a telescoping tripod stand with panning yoke,
// tilting lamp barrel, recessed Fresnel lens, rear DMX control bay, and optional 4-leaf barn doors.

export const meta = {
  id: 'stage_spotlight',
  name: 'Stage Spotlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminating_lamp', 'aimable_fixture', 'customizable_colorway'],
  sceneTags: ['stage', 'spotlight', 'theatre', 'concert', 'lamp', 'lighting', 'studio', 'fresnel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    light_beam: 'Front Fresnel lens aperture for volumetric light cones or flare VFX',
    top_stack: 'Top cowl accessory mount for clamps, cue beacons, or small status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'theatre_matte',
      options: ['theatre_matte', 'vintage_brass', 'concert_chrome']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.55,
      min: 1.05,
      max: 2.15,
      step: 0.05
    },
    hasBarnDoors: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAngle: {
      type: 'number',
      group: 'state',
      default: -12,
      min: -45,
      max: 35,
      step: 5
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
      label: 'Theatre Fresnel Spot',
      values: { colorway: 'theatre_matte', accentColor: '', standHeight: 1.55, hasBarnDoors: true, tiltAngle: -12, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Uplight',
      values: { colorway: 'concert_chrome', accentColor: '', standHeight: 1.05, hasBarnDoors: false, tiltAngle: -25, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Brass Followspot',
      values: { colorway: 'vintage_brass', accentColor: '', standHeight: 2.15, hasBarnDoors: true, tiltAngle: -15, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Concert Beam Active',
      values: { colorway: 'theatre_matte', accentColor: '#00E5FF', standHeight: 1.65, hasBarnDoors: true, tiltAngle: -10, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Studio PAR Lamp',
      values: { colorway: 'vintage_brass', accentColor: '#FF9E2C', standHeight: 1.40, hasBarnDoors: false, tiltAngle: 15, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_truss_arch',
    'studio_floor_monitor',
    'dmx_lighting_console',
    'vintage_cinema_camera'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['theatre_matte', 'vintage_brass', 'concert_chrome'], 'theatre_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.05, 2.15, 1.55);
  const hasBarnDoors = options.hasBarnDoors !== undefined ? Boolean(options.hasBarnDoors) : true;
  const tiltAngle = clamp(options.tiltAngle, -45, 35, -12);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasBarnDoors, tiltAngle, nightMode, scale: scaleVal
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
    theatre_matte:  { body: '#363C46', trim: '#252A32', hardware: '#D4A24C', rubber: '#1F2329', beam: '#FFCA64', led: '#3FB950' },
    vintage_brass:  { body: '#8C6838', trim: '#4A3824', hardware: '#E8BC5A', rubber: '#2C221A', beam: '#FF9E2C', led: '#FF5E3A' },
    concert_chrome: { body: '#A4B2C0', trim: '#3B4452', hardware: '#CFD9E4', rubber: '#232830', beam: '#00E5FF', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.theatre_matte;
  const beamHex = resolveHex(accentColor, pal.beam);
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalStandH = standHeight * S;
  const footRadius = 0.036 * S;
  const footH = 0.032 * S;
  const tripodSpreadR = 0.36 * S;
  const collarLowY = Math.min(totalStandH * 0.42, 0.62 * S);
  const spiderY = Math.min(totalStandH * 0.24, 0.32 * S);
  const clutchY = totalStandH * 0.66;
  const yokeBaseY = totalStandH;
  const yokeArmH = 0.28 * S;
  const yokeHalfW = 0.215 * S;
  const headW = 0.32 * S;
  const headH = 0.31 * S;
  const headD = 0.38 * S;
  const rLens = 0.118 * S;
  const rLowerTube = 0.028 * S;
  const rUpperTube = 0.020 * S;
  const rLegTube = 0.017 * S;
  const tiltRad = (tiltAngle * Math.PI) / 180;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    S, totalStandH, footRadius, footH, tripodSpreadR,
    collarLowY, spiderY, clutchY, yokeBaseY, yokeArmH, yokeHalfW,
    headW, headH, headD, rLens, rLowerTube, rUpperTube, rLegTube,
    tiltRad, smoothness, hasBarnDoors
  });

  const matBody = makeMat('mat_spot_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.42, hdrMetalness: 0.74,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_spot_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.36, hdrMetalness: 0.68,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_spot_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_spot_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matLensGlass = makeMat('mat_spot_lens_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false,
    side: THREE.FrontSide, renderOrder: 6
  });
  const matLampCore = makeMat('mat_spot_lamp_core', 'emissive_core', {
    color: beamHex, roughness: 0.14, metalness: 0.14,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.65 : 0.26,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.26,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matStatusLed = makeMat('mat_spot_status_led', 'emissive_core', {
    color: ledHex, roughness: 0.16, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.25 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matDmxDecal = makeCanvasDecal('mat_spot_dmx_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FRESNEL 1000W', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('DMX-512 · CH 001', w * 0.5, h * 0.74, w - 32);
  }, {
    width: 256, height: 128, roughness: 0.34, metalness: 0.18,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.42
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.theatre_matte;
    const bHex = rHex(applied.accentColor, p.beam);
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_spot_body) matByName.mat_spot_body.color.set(p.body);
    if (matByName.mat_spot_trim) matByName.mat_spot_trim.color.set(p.trim);
    if (matByName.mat_spot_hardware) matByName.mat_spot_hardware.color.set(p.hardware);
    if (matByName.mat_spot_rubber) matByName.mat_spot_rubber.color.set(p.rubber);
    if (matByName.mat_spot_lamp_core) {
      matByName.mat_spot_lamp_core.color.set(bHex);
      setDayEmissive(matByName.mat_spot_lamp_core, bHex, 0.26);
      setNightEmissive(matByName.mat_spot_lamp_core, bHex, 1.65);
    }
    if (matByName.mat_spot_status_led) {
      matByName.mat_spot_status_led.color.set(lHex);
      setDayEmissive(matByName.mat_spot_status_led, lHex, 0.22);
      setNightEmissive(matByName.mat_spot_status_led, lHex, 1.25);
    }
  });

  // ---- 1. Tripod Stand & Telescoping Mast (Primary & Secondary) ----
  const lowerMastGeo = makeLatheProfile([
    [0, L.spiderY - 0.04 * S],
    [L.rLowerTube * 1.18, L.spiderY - 0.04 * S],
    [L.rLowerTube * 1.18, L.spiderY + 0.03 * S],
    [L.rLowerTube, L.spiderY + 0.045 * S],
    [L.rLowerTube, L.clutchY],
    [0, L.clutchY]
  ], 14);
  const lowerMast = markNamedPart(makeMesh('stand_lower_mast', lowerMastGeo, matTrim));
  animGroup.add(lowerMast);
  lowerMastGeo.dispose();

  const upperMastGeo = makeLatheProfile([
    [0, L.clutchY - 0.03 * S],
    [L.rUpperTube, L.clutchY - 0.03 * S],
    [L.rUpperTube, L.yokeBaseY + 0.015 * S],
    [0, L.yokeBaseY + 0.015 * S]
  ], 14);
  const upperMast = markNamedPart(makeMesh('stand_upper_mast', upperMastGeo, matHardware));
  animGroup.add(upperMast);
  upperMastGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rLowerTube * 1.55, 0], [L.rLowerTube * 1.72, 0.014 * S],
    [L.rLowerTube * 1.72, 0.068 * S], [L.rLowerTube * 1.48, 0.084 * S], [0, 0.084 * S]
  ], 14);
  const legCollar = markNamedPart(makeMesh('stand_leg_collar', collarGeo, matBody));
  legCollar.position.set(0, L.collarLowY - 0.042 * S, 0);
  animGroup.add(legCollar);

  const clutchCollar = markNamedPart(makeMesh('stand_clutch_collar', collarGeo, matRubber));
  clutchCollar.position.set(0, L.clutchY - 0.042 * S, 0);
  animGroup.add(clutchCollar);

  const spiderHub = makeMesh('stand_spider_hub', collarGeo, matBody);
  spiderHub.scale.set(0.92, 0.78, 0.92);
  spiderHub.position.set(0, L.spiderY - 0.032 * S, 0);
  animGroup.add(spiderHub);
  collarGeo.dispose();

  const clutchKnobStem = makeStrutBetween(
    'stand_clutch_stem',
    [L.rLowerTube * 1.4, L.clutchY, 0],
    [L.rLowerTube * 1.4 + 0.046 * S, L.clutchY, 0],
    0.008 * S, matHardware, { parent: animGroup, embed: 0.010 * S }
  );
  const clutchTBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.072 * S, 0.008 * S, 2, 2.5));
  const clutchTBar = makeMesh('stand_clutch_knob', clutchTBarGeo, matHardware);
  clutchTBar.position.set(L.rLowerTube * 1.4 + 0.052 * S, L.clutchY, 0);
  animGroup.add(clutchTBar);
  clutchTBarGeo.dispose();

  const footPadGeo = makeLatheProfile([
    [0, 0], [L.footRadius, 0], [L.footRadius * 0.94, L.footH * 0.55],
    [L.footRadius * 0.62, L.footH], [0, L.footH]
  ], 12);

  for (let i = 0; i < 3; i++) {
    const ang = Math.PI + (i * Math.PI * 2) / 3;
    const fx = Math.sin(ang) * L.tripodSpreadR;
    const fz = Math.cos(ang) * L.tripodSpreadR;
    const foot = makeMesh(`stand_foot_${i + 1}`, footPadGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);

    const topX = Math.sin(ang) * (L.rLowerTube * 1.45);
    const topZ = Math.cos(ang) * (L.rLowerTube * 1.45);
    makeStrutBetween(
      `stand_leg_${i + 1}`,
      [fx, L.footH * 0.72, fz],
      [topX, L.collarLowY, topZ],
      L.rLegTube, matTrim, { parent: animGroup, embed: 0.016 * S, radialSeg: 10 }
    );

    const midX = fx * 0.56 + topX * 0.44;
    const midY = L.footH * 0.72 * 0.56 + L.collarLowY * 0.44;
    const midZ = fz * 0.56 + topZ * 0.44;
    makeStrutBetween(
      `stand_spreader_${i + 1}`,
      [Math.sin(ang) * (L.rLowerTube * 1.15), L.spiderY, Math.cos(ang) * (L.rLowerTube * 1.15)],
      [midX, midY, midZ],
      0.010 * S, matHardware, { parent: animGroup, embed: 0.014 * S, radialSeg: 8 }
    );
  }
  footPadGeo.dispose();

  // Asymmetric mast-mounted DMX power dimmer pack + coiled power cable
  const dmxPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.145 * S, 0.072 * S, 0.014 * S, 2, L.smoothness));
  const dmxPack = markNamedPart(makeMesh('stand_dmx_pack', dmxPackGeo, matBody));
  dmxPack.position.set(-L.rLowerTube - 0.048 * S, L.collarLowY + (L.clutchY - L.collarLowY) * 0.52, -0.012 * S);
  animGroup.add(dmxPack);
  dmxPackGeo.dispose();

  const dmxClampGeo = makeRoundedBox(0.072 * S, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.4);
  const dmxClamp = makeMesh('stand_dmx_clamp', dmxClampGeo, matTrim);
  dmxClamp.position.set(-L.rLowerTube * 0.6, dmxPack.position.y, -0.006 * S);
  animGroup.add(dmxClamp);
  dmxClampGeo.dispose();

  const dmxLedGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  const dmxLed = makeMesh('stand_dmx_led', dmxLedGeo, matStatusLed, false);
  dmxLed.position.set(dmxPack.position.x - 0.042 * S, dmxPack.position.y + 0.040 * S, dmxPack.position.z + 0.014 * S);
  animGroup.add(dmxLed);
  dmxLedGeo.dispose();

  const cableGeo = makeTaperedTube([
    [dmxPack.position.x, dmxPack.position.y + 0.065 * S, dmxPack.position.z],
    [-0.085 * S, L.clutchY + 0.04 * S, -0.065 * S],
    [-0.062 * S, L.clutchY + (L.yokeBaseY - L.clutchY) * 0.55, -0.078 * S],
    [-0.030 * S, L.yokeBaseY - 0.02 * S, -0.032 * S]
  ], 0.0075 * S, 18, 8);
  const powerCable = makeMesh('stand_power_cable', cableGeo, matRubber);
  animGroup.add(powerCable);
  cableGeo.dispose();

  // ---- 2. Panning Yoke Assembly (`yoke_yaw_pivot`, Zeroed Rest Pose) ----
  const yokeYawPivot = markNamedPart(mountPivotAtLocal('yoke_yaw_pivot', animGroup, [0, L.yokeBaseY, 0], {
    role: 'pan_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const yokeHubGeo = makeLatheProfile([
    [0, -0.020 * S], [0.046 * S, -0.020 * S], [0.052 * S, 0.006 * S],
    [0.042 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const yokeHub = makeMesh('yoke_swivel_hub', yokeHubGeo, matHardware);
  yokeYawPivot.add(yokeHub);
  yokeHubGeo.dispose();

  const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeHalfW * 2 + 0.042 * S, 0.036 * S, 0.058 * S, 0.010 * S, 2, L.smoothness));
  const yokeBar = markNamedPart(makeMesh('yoke_crossbar', yokeBarGeo, matTrim));
  yokeBar.position.set(0, 0.042 * S, 0);
  yokeYawPivot.add(yokeBar);
  yokeBarGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.yokeArmH + 0.032 * S, 0.058 * S, 0.010 * S, 2, L.smoothness));
  const washerGeo = makeLatheProfile([
    [0, 0], [0.030 * S, 0], [0.030 * S, 0.012 * S], [0, 0.012 * S]
  ], 12);
  const knobDialGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.038 * S, 0.014 * S], [0.038 * S, 0.034 * S],
    [0.022 * S, 0.044 * S], [0, 0.044 * S]
  ], 12);
  const knobWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.095 * S, 0.024 * S, 0.008 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const arm = makeMesh(`yoke_arm_${tag}`, yokeArmGeo, matTrim);
    arm.position.set(sx * L.yokeHalfW, 0.042 * S + L.yokeArmH * 0.5, 0);
    yokeYawPivot.add(arm);

    const washer = makeMesh(`yoke_washer_${tag}`, washerGeo, matHardware);
    washer.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    washer.position.set(sx * (L.yokeHalfW + 0.014 * S), 0.042 * S + L.yokeArmH, 0);
    yokeYawPivot.add(washer);

    const knob = makeMesh(`yoke_lock_knob_${tag}`, knobDialGeo, matRubber);
    knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    knob.position.set(sx * (L.yokeHalfW + 0.024 * S), 0.042 * S + L.yokeArmH, 0);
    yokeYawPivot.add(knob);

    const wing = makeMesh(`yoke_knob_wing_${tag}`, knobWingGeo, matHardware);
    wing.position.set(sx * (L.yokeHalfW + 0.056 * S), 0.042 * S + L.yokeArmH, 0);
    yokeYawPivot.add(wing);
  }
  yokeArmGeo.dispose();
  washerGeo.dispose();
  knobDialGeo.dispose();
  knobWingGeo.dispose();

  // ---- 3. Tilting Fresnel Lamp Head (`lamp_tilt_pivot`, Zeroed Rest Pose) ----
  const lampTiltPivot = markNamedPart(mountPivotAtLocal('lamp_tilt_pivot', yokeYawPivot, [0, 0.042 * S + L.yokeArmH, 0], {
    role: 'lamp_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 55] }
  }));
  const lampTiltOffset = makeOffsetGroup(lampTiltPivot, 'lamp_tilt_offset', { rot: [L.tiltRad, 0, 0] });

  // Trunnion axle pins bridging yoke arms solidly into lamp body
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `lamp_trunnion_pin_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.yokeHalfW + 0.006 * S), 0, 0],
      [sx * (L.headW * 0.44), 0, 0],
      0.020 * S, matHardware, { parent: lampTiltOffset, embed: 0.016 * S, radialSeg: 10 }
    );
  }

  // Main lamp housing barrel (vinyl_chibi G2 rounded silhouette)
  const barrelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.042 * S, 2, L.smoothness, 0.96));
  const barrelMesh = markNamedPart(makeMesh('lamp_housing_barrel', barrelGeo, matBody));
  lampTiltOffset.add(barrelMesh);
  barrelGeo.dispose();

  // Side cooling fins (stepped proud for zero Z-fighting)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.024 * S, L.headD * 0.68, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const [fi, fy] of [[1, -0.068 * S], [2, 0.0], [3, 0.068 * S]]) {
      const fin = makeMesh(`lamp_side_fin_${sx > 0 ? 'l' : 'r'}_${fi}`, finGeo, matTrim);
      fin.position.set(sx * (L.headW * 0.5 + 0.004 * S), fy, -0.015 * S);
      lampTiltOffset.add(fin);
    }
  }
  finGeo.dispose();

  // Top ventilation cowl & louver hood (top_down polish)
  const cowlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.66, 0.046 * S, L.headD * 0.62, 0.014 * S, 2, L.smoothness, 0.88));
  const topCowl = markNamedPart(makeMesh('lamp_top_vent_cowl', cowlGeo, matTrim));
  topCowl.position.set(0, L.headH * 0.5 + 0.014 * S, -0.018 * S);
  lampTiltOffset.add(topCowl);
  cowlGeo.dispose();

  const ventSlatGeo = makeRoundedBox(L.headW * 0.52, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const slat = makeMesh(`lamp_top_vent_slat_${vi + 1}`, ventSlatGeo, matHardware);
    slat.position.set(0, L.headH * 0.5 + 0.038 * S, -0.092 * S + vi * 0.048 * S);
    lampTiltOffset.add(slat);
  }
  ventSlatGeo.dispose();

  // Front recessed bezel + concentric Fresnel lens + emissive core_pivot
  const frontBezelGeo = makeRecessedPanel(L.headW * 0.94, L.headH * 0.94, 0.064 * S, 0.042 * S, 0.044 * S, 0.012 * S, { upAxis: '+z' });
  const frontBezel = markNamedPart(makeMesh('lamp_front_bezel', frontBezelGeo, matTrim));
  frontBezel.position.set(0, 0, L.headD * 0.5 + 0.018 * S);
  lampTiltOffset.add(frontBezel);
  frontBezelGeo.dispose();

  const reflectorRingGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.06, 0], [L.rLens * 1.06, 0.022 * S],
    [L.rLens * 0.88, 0.032 * S], [0, 0.016 * S]
  ], 18);
  const reflectorRing = makeMesh('lamp_reflector_ring', reflectorRingGeo, matHardware);
  reflectorRing.rotation.x = Math.PI * 0.5;
  reflectorRing.position.set(0, 0, L.headD * 0.5 + 0.008 * S);
  lampTiltOffset.add(reflectorRing);
  reflectorRingGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', lampTiltOffset, [0, 0, L.headD * 0.5 + 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));

  const bulbCoreGeo = makeLatheProfile([
    [0, 0], [L.rLens * 0.80, 0], [L.rLens * 0.72, 0.014 * S],
    [L.rLens * 0.36, 0.028 * S], [0, 0.034 * S]
  ], 16);
  const bulbCore = markNamedPart(makeMesh('lamp_emissive_core', bulbCoreGeo, matLampCore, false));
  bulbCore.rotation.x = Math.PI * 0.5;
  corePivot.add(bulbCore);
  bulbCoreGeo.dispose();

  const fresnelLensGeo = makeLatheProfile([
    [0, 0], [L.rLens, 0], [L.rLens * 0.96, 0.012 * S],
    [L.rLens * 0.76, 0.018 * S], [L.rLens * 0.72, 0.026 * S],
    [L.rLens * 0.46, 0.030 * S], [L.rLens * 0.42, 0.038 * S],
    [0, 0.044 * S]
  ], 20);
  const fresnelLens = markNamedPart(makeMesh('lamp_fresnel_lens', fresnelLensGeo, matLensGlass, false));
  fresnelLens.rotation.x = Math.PI * 0.5;
  fresnelLens.position.set(0, 0, L.headD * 0.5 + 0.036 * S);
  lampTiltOffset.add(fresnelLens);
  fresnelLensGeo.dispose();

  // Front gel-frame spring clips
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.026 * S, 0.005 * S, 1, 2.4));
  for (const sy of [-1, 1]) {
    const clip = makeMesh(`lamp_gel_clip_${sy > 0 ? 'top' : 'bot'}`, clipGeo, matHardware);
    clip.position.set(0, sy * (L.headH * 0.48 + 0.006 * S), L.headD * 0.5 + 0.032 * S);
    lampTiltOffset.add(clip);
  }
  clipGeo.dispose();

  // Rear DMX control cap, recessed panel, knobs, LEDs, grab handle & spec decal (back_34 polish)
  const rearCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.84, L.headH * 0.82, 0.062 * S, 0.018 * S, 2, L.smoothness));
  const rearCap = markNamedPart(makeMesh('lamp_rear_cap', rearCapGeo, matTrim));
  rearCap.position.set(0, 0, -L.headD * 0.5 - 0.016 * S);
  lampTiltOffset.add(rearCap);
  rearCapGeo.dispose();

  mountSurfaceDecal('lamp_rear_dmx_plate', rearCap, matDmxDecal, [0.165 * S, 0.078 * S], {
    face: '-z',
    offsetUV: [0, 0.042 * S],
    surfaceOffset: 0.0045 * S,
    parent: lampTiltOffset
  });

  const rearKnobGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.016 * S, 0.018 * S], [0.012 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const rearLedGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const [ki, kx] of [[1, -0.058 * S], [2, 0.058 * S]]) {
    const rKnob = makeMesh(`lamp_rear_dimmer_${ki}`, rearKnobGeo, matHardware);
    rKnob.rotation.x = -Math.PI * 0.5;
    rKnob.position.set(kx, -0.048 * S, -L.headD * 0.5 - 0.044 * S);
    lampTiltOffset.add(rKnob);
  }
  const rearLed = makeMesh('lamp_rear_status_led', rearLedGeo, matStatusLed, false);
  rearLed.position.set(0, -0.048 * S, -L.headD * 0.5 - 0.048 * S);
  lampTiltOffset.add(rearLed);
  rearKnobGeo.dispose();
  rearLedGeo.dispose();

  const rearHandleGeo = makeTaperedTube([
    [-0.088 * S, -0.095 * S, -L.headD * 0.5 - 0.030 * S],
    [-0.088 * S, -0.095 * S, -L.headD * 0.5 - 0.086 * S],
    [0.088 * S, -0.095 * S, -L.headD * 0.5 - 0.086 * S],
    [0.088 * S, -0.095 * S, -L.headD * 0.5 - 0.030 * S]
  ], 0.011 * S, 18, 8);
  const rearHandle = markNamedPart(makeMesh('lamp_rear_handle', rearHandleGeo, matRubber));
  lampTiltOffset.add(rearHandle);
  rearHandleGeo.dispose();

  // ---- 4. Optional 4-Leaf Theatrical Barn Doors (Structure Knob) ----
  if (L.hasBarnDoors) {
    const bdFrameZ = L.headD * 0.5 + 0.058 * S;
    const bdFrameGeo = makeRecessedPanel(L.headW * 0.98, L.headH * 0.98, 0.024 * S, 0.028 * S, 0.024 * S, 0.006 * S, {
      upAxis: '+z', omitBack: true
    });
    const bdFrame = markNamedPart(makeMesh('lamp_barndoor_frame', bdFrameGeo, matTrim));
    bdFrame.position.set(0, 0, bdFrameZ);
    lampTiltOffset.add(bdFrame);
    bdFrameGeo.dispose();

    const leafLen = 0.165 * S;
    const hLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-L.headW * 0.44, 0],
      [L.headW * 0.44, 0],
      [L.headW * 0.56, leafLen],
      [-L.headW * 0.56, leafLen]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

    const vLeafGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -L.headH * 0.42],
      [leafLen, -L.headH * 0.52],
      [leafLen, L.headH * 0.52],
      [0, L.headH * 0.42]
    ], 0.012 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }));

    const hingeGeo = makeRoundedBox(0.038 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const flareRad = 0.72;

    const topLeaf = markNamedPart(makeMesh('barndoor_leaf_top', hLeafGeo, matTrim));
    topLeaf.position.set(0, L.headH * 0.46, bdFrameZ + 0.010 * S);
    topLeaf.rotation.x = Math.PI * 0.5 - flareRad;
    lampTiltOffset.add(topLeaf);

    const botLeaf = markNamedPart(makeMesh('barndoor_leaf_bot', hLeafGeo, matTrim));
    botLeaf.position.set(0, -L.headH * 0.46, bdFrameZ + 0.010 * S);
    botLeaf.rotation.x = Math.PI * 0.5 + flareRad;
    botLeaf.rotation.z = Math.PI;
    lampTiltOffset.add(botLeaf);

    const leftLeaf = markNamedPart(makeMesh('barndoor_leaf_l', vLeafGeo, matTrim));
    leftLeaf.position.set(L.headW * 0.46, 0, bdFrameZ + 0.010 * S);
    leftLeaf.rotation.y = -(Math.PI * 0.5 - flareRad);
    lampTiltOffset.add(leftLeaf);

    const rightLeaf = markNamedPart(makeMesh('barndoor_leaf_r', vLeafGeo, matTrim));
    rightLeaf.position.set(-L.headW * 0.46, 0, bdFrameZ + 0.010 * S);
    rightLeaf.rotation.y = -(Math.PI * 0.5 + flareRad);
    lampTiltOffset.add(rightLeaf);

    for (const [hi, hx, hy, rotZ] of [
      [1, 0, L.headH * 0.46, 0],
      [2, 0, -L.headH * 0.46, 0],
      [3, L.headW * 0.46, 0, Math.PI * 0.5],
      [4, -L.headW * 0.46, 0, Math.PI * 0.5]
    ]) {
      const hinge = makeMesh(`barndoor_hinge_${hi}`, hingeGeo, matHardware);
      hinge.position.set(hx, hy, bdFrameZ + 0.010 * S);
      hinge.rotation.z = rotZ;
      lampTiltOffset.add(hinge);
    }

    hLeafGeo.dispose();
    vLeafGeo.dispose();
    hingeGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('light_beam', lampTiltOffset, [0, 0, L.headD * 0.5 + (L.hasBarnDoors ? 0.14 * S : 0.06 * S)], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('top_stack', lampTiltOffset, [0, L.headH * 0.5 + 0.044 * S, -0.018 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider([lowerMast, upperMast, legCollar, spiderHub, dmxPack], {
    name: 'col_spotlight_stand',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([barrelMesh, frontBezel, rearCap, topCowl], {
    name: 'col_spotlight_head',
    type: 'box',
    parentNode: lampTiltOffset,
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