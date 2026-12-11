// Asset: stage_fog_machine | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'stage_fog_machine',
  name: 'Stage Fog Machine',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'vfx_emitter', 'stage_lighting', 'customizable_colorway'],
  sceneTags: ['stage', 'fog_machine', 'concert', 'dj', 'lighting', 'club', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_fx: 'Front brass fog nozzle tip for smoke, haze, or steam VFX emitters',
    interior_socket: 'Rear recessed fluid reservoir bay for fog juice refills or status VFX',
    top_stack: 'Top mounting point on yoke crossbar or housing for truss clamps or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pro_touring',
      options: ['pro_touring', 'neon_club', 'retro_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.48,
      step: 0.02
    },
    hasMountingYoke: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro Touring 1500W',
      values: { colorway: 'pro_touring', accentColor: '', chassisWidth: 0.36, hasMountingYoke: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Tabletop Haze',
      values: { colorway: 'pro_touring', accentColor: '', chassisWidth: 0.28, hasMountingYoke: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Arena Dual-Tank Rig',
      values: { colorway: 'neon_club', accentColor: '', chassisWidth: 0.48, hasMountingYoke: true, openAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Club Neon Active',
      values: { colorway: 'neon_club', accentColor: '#00E5FF', chassisWidth: 0.40, hasMountingYoke: true, openAmount: 0.3, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Brass Floor Unit',
      values: { colorway: 'retro_brass', accentColor: '#FF9E2C', chassisWidth: 0.42, hasMountingYoke: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_par_can_light',
    'dmx_lighting_controller',
    'concert_truss_tower',
    'stage_floor_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pro_touring', 'neon_club', 'retro_brass'], 'pro_touring');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisWidth = clamp(options.chassisWidth, 0.28, 0.48, 0.36);
  const hasMountingYoke = options.hasMountingYoke !== undefined ? Boolean(options.hasMountingYoke) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisWidth, hasMountingYoke, openAmount, nightMode, scale: scaleVal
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
    pro_touring: { chassis: '#3A414A', trim: '#525964', hardware: '#B8C4D0', brass: '#D4A24C', rubber: '#262B31', fluid: '#38B6FF', led: '#00E5FF' },
    neon_club:   { chassis: '#2B2F3C', trim: '#463A63', hardware: '#C2CEDB', brass: '#D4A24C', rubber: '#1F222A', fluid: '#D946EF', led: '#FF3B6B' },
    retro_brass: { chassis: '#4A382B', trim: '#7A5638', hardware: '#D4A24C', brass: '#E2B45A', rubber: '#2B241E', fluid: '#38B6FF', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.pro_touring;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = chassisWidth * S;
  const bodyH = 0.22 * S;
  const frontD = 0.26 * S;
  const rearD = 0.20 * S;
  const footH = 0.026 * S;
  const bodyCenterY = footH + bodyH * 0.5;
  const bodyTopY = footH + bodyH;
  const frontZ = 0.10 * S;
  const frontEndZ = frontZ + frontD * 0.5;
  const rearW = bodyW - 0.018 * S;
  const rearH = bodyH - 0.020 * S;
  const rearZ = frontZ - frontD * 0.5 - rearD * 0.5 + 0.010 * S;
  const rearEndZ = rearZ - rearD * 0.5;
  const rearTopY = footH + rearH;
  const nozzleY = bodyCenterY + 0.008 * S;
  const nozzleLen = 0.068 * S;
  const nozzleTipZ = frontEndZ + 0.010 * S + nozzleLen;
  const lidHingeY = rearTopY;
  const lidHingeZ = rearEndZ + 0.014 * S;
  const yokeZ = frontZ + 0.015 * S;
  const yokeArmH = bodyH * 0.5 + 0.115 * S;
  const smoothness = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, bodyW, bodyH, frontD, rearD, footH, bodyCenterY, bodyTopY,
    frontZ, frontEndZ, rearW, rearH, rearZ, rearEndZ, rearTopY,
    nozzleY, nozzleLen, nozzleTipZ, lidHingeY, lidHingeZ,
    yokeZ, yokeArmH, smoothness
  });

  const matChassis = makeMat('mat_fog_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.28, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', normalScale: 0.22, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_fog_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.82
  });
  const matHardware = makeMat('mat_fog_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_fog_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_fog_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.30
  });
  const matGrip = makeMat('mat_fog_grip', 'secondary_trim', {
    color: pal.rubber, roughness: 0.78, metalness: 0.05,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.35
  });
  const matGlass = makeMat('mat_fog_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.40, depthWrite: false
  });
  const matFluid = makeMat('mat_fog_fluid', 'emissive_core', {
    color: pal.fluid, roughness: 0.14, metalness: 0.08,
    emissive: pal.fluid, emissiveIntensity: nightMode ? 0.42 : 0.06,
    dayEmissive: pal.fluid, dayEmissiveIntensity: 0.06,
    nightEmissive: pal.fluid, nightEmissiveIntensity: 0.42
  });
  const matLed = makeMat('mat_fog_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matPowerLed = makeMat('mat_fog_power_led', 'emissive_core', {
    color: '#FF3B30', roughness: 0.14, metalness: 0.10,
    emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pro_touring;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_fog_chassis) matByName.mat_fog_chassis.color.set(p.chassis);
    if (matByName.mat_fog_trim) matByName.mat_fog_trim.color.set(p.trim);
    if (matByName.mat_fog_hardware) matByName.mat_fog_hardware.color.set(p.hardware);
    if (matByName.mat_fog_brass) matByName.mat_fog_brass.color.set(p.brass);
    if (matByName.mat_fog_rubber) matByName.mat_fog_rubber.color.set(p.rubber);
    if (matByName.mat_fog_grip) matByName.mat_fog_grip.color.set(p.rubber);
    if (matByName.mat_fog_fluid) {
      matByName.mat_fog_fluid.color.set(p.fluid);
      setDayEmissive(matByName.mat_fog_fluid, p.fluid, 0.06);
      setNightEmissive(matByName.mat_fog_fluid, p.fluid, 0.42);
    }
    if (matByName.mat_fog_led) {
      matByName.mat_fog_led.color.set(lHex);
      setDayEmissive(matByName.mat_fog_led, lHex, 0.22);
      setNightEmissive(matByName.mat_fog_led, lHex, 1.45);
    }
    if (matByName.mat_fog_power_led) {
      setDayEmissive(matByName.mat_fog_power_led, '#FF3B30', 0.18);
      setNightEmissive(matByName.mat_fog_power_led, '#FF3B30', 1.25);
    }
  });

  // 1. Primary Front Heater Housing & Rear Hollow Fluid Bay
  const frontBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.frontD, 0.018 * S, 2, L.smoothness, 0.96));
  const frontBody = markNamedPart(makeMesh('fog_front_housing', frontBodyGeo, matChassis));
  frontBody.position.set(0, L.bodyCenterY, L.frontZ);
  animGroup.add(frontBody);
  frontBodyGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.rearW, L.rearH, L.rearD, 0.022 * S, L.rearH * 0.72, 0.010 * S, { upAxis: '+y' });
  const rearBay = markNamedPart(makeMesh('fog_tank_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.rearH * 0.5, L.rearZ);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  // 2. Chunky Rubber Isolation Feet & Corner Bumpers
  const rFoot = 0.026 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.04, L.footH * 0.45],
    [rFoot * 0.86, L.footH * 0.95], [rFoot * 0.82, L.footH + 0.010 * S], [0, L.footH + 0.010 * S]
  ], 14);
  const footCoords = [
    [-L.bodyW * 0.38, L.frontEndZ - 0.048 * S, 'fl'],
    [L.bodyW * 0.38, L.frontEndZ - 0.048 * S, 'fr'],
    [-L.rearW * 0.38, L.rearEndZ + 0.046 * S, 'rl'],
    [L.rearW * 0.38, L.rearEndZ + 0.046 * S, 'rr']
  ];
  for (const [fx, fz, tag] of footCoords) {
    const foot = makeMesh(`fog_foot_${tag}`, footGeo, matRubber);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bumper = makeMesh(`fog_bumper_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY + sy * (L.bodyH * 0.5 - 0.012 * S), L.frontEndZ - 0.016 * S);
      animGroup.add(bumper);
    }
  }
  bumperGeo.dispose();

  // 3. Front Recessed Nozzle Bay, Brass Emitter Nozzle & 6-LED Ring
  const nozzleBezelW = L.bodyW * 0.64;
  const nozzleBezelH = L.bodyH * 0.66;
  const nozzleBezelGeo = makeRecessedPanel(nozzleBezelW, nozzleBezelH, 0.032 * S, 0.016 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
  const nozzleBezel = markNamedPart(makeMesh('fog_nozzle_bay', nozzleBezelGeo, matTrim));
  nozzleBezel.position.set(0, L.nozzleY, L.frontEndZ + 0.008 * S);
  animGroup.add(nozzleBezel);
  nozzleBezelGeo.dispose();

  const rNozzle = 0.028 * S;
  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [rNozzle * 1.18, 0], [rNozzle * 1.18, L.nozzleLen * 0.24],
    [rNozzle * 0.96, L.nozzleLen * 0.34], [rNozzle * 0.92, L.nozzleLen * 0.72],
    [rNozzle * 1.02, L.nozzleLen * 0.80], [rNozzle * 0.74, L.nozzleLen], [0, L.nozzleLen]
  ], 18));
  const nozzleMesh = markNamedPart(makeMesh('fog_emitter_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.nozzleY, L.frontEndZ + 0.004 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const boreGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.010 * S, 12);
  const boreMesh = makeMesh('fog_nozzle_bore', boreGeo, matRubber);
  boreMesh.rotation.x = Math.PI * 0.5;
  boreMesh.position.set(0, L.nozzleY, L.nozzleTipZ - 0.002 * S);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  const rLedRing = Math.min(nozzleBezelW, nozzleBezelH) * 0.33;
  const ledGeo = new THREE.SphereGeometry(0.0095 * S, 10, 8);
  const ledCollarGeo = new THREE.TorusGeometry(0.0105 * S, 0.0028 * S, 6, 12);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const lx = Math.cos(ang) * rLedRing;
    const ly = L.nozzleY + Math.sin(ang) * rLedRing;
    const lz = L.frontEndZ + 0.012 * S;
    const led = makeMesh(`fog_front_led_${i + 1}`, ledGeo, matLed, false);
    led.position.set(lx, ly, lz);
    animGroup.add(led);

    const collar = makeMesh(`fog_led_collar_${i + 1}`, ledCollarGeo, matHardware);
    collar.position.set(lx, ly, lz - 0.002 * S);
    animGroup.add(collar);
  }
  ledGeo.dispose();
  ledCollarGeo.dispose();

  // 4. Top Cooling Vent & Side Recessed Intake Grilles
  const topVentW = L.bodyW * 0.62;
  const topVentD = L.frontD * 0.44;
  const topVentGeo = makeRecessedPanel(topVentW, 0.022 * S, topVentD, 0.014 * S, 0.011 * S, 0.004 * S, { upAxis: '+y' });
  const topVent = markNamedPart(makeMesh('fog_top_vent', topVentGeo, matTrim));
  topVent.position.set(0, L.bodyTopY + 0.003 * S, L.frontZ - 0.032 * S);
  animGroup.add(topVent);
  topVentGeo.dispose();

  const topSlatGeo = makeRoundedBox(topVentW - 0.032 * S, 0.005 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const t = (i - 1.5) / 3.0;
    const slat = makeMesh(`fog_top_louver_${i + 1}`, topSlatGeo, matHardware);
    slat.position.set(0, L.bodyTopY + 0.007 * S, L.frontZ - 0.032 * S + t * (topVentD - 0.038 * S));
    slat.rotation.x = 0.35;
    animGroup.add(slat);
  }
  topSlatGeo.dispose();

  const sideVentH = L.bodyH * 0.48;
  const sideVentD = L.frontD * 0.48;
  const sideSlatGeo = makeRoundedBox(0.006 * S, 0.008 * S, sideVentD - 0.032 * S, 0.002 * S, 1, 2.2);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const sideGeo = makeRecessedPanel(0.020 * S, sideVentH, sideVentD, 0.011 * S, 0.010 * S, 0.004 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const sideMesh = makeMesh(`fog_side_intake_${sideTag}`, sideGeo, matTrim);
    sideMesh.position.set(sx * (L.bodyW * 0.5 - 0.002 * S), L.bodyCenterY - 0.012 * S, L.frontZ - 0.015 * S);
    animGroup.add(sideMesh);
    sideGeo.dispose();

    for (let j = 0; j < 3; j++) {
      const sy = L.bodyCenterY - 0.012 * S + (j - 1) * (sideVentH * 0.24);
      const slat = makeMesh(`fog_side_louver_${sideTag}_${j + 1}`, sideSlatGeo, matHardware);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.002 * S), sy, L.frontZ - 0.015 * S);
      animGroup.add(slat);
    }
  }
  sideSlatGeo.dispose();

  // 5. Hazard & Spec Decals
  const matHazardDecal = makeCanvasDecal('mat_fog_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(14, 14, w - 28, 34);
    ctx2d.fillStyle = '#F5B82E';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION HOT', w * 0.5, 38, w - 40);
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FOG 1500W', w * 0.5, 86, w - 40);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('fog_top_hazard_plate', frontBody, matHazardDecal, [L.bodyW * 0.44, 0.056 * S], {
    face: '+y',
    offsetUV: [0, -L.frontD * 0.32],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Translucent Fluid Reservoir Bottle, Inner Liquid & Silicone Intake Tube
  const tankW = L.rearW * 0.62;
  const tankH = L.rearH * 0.64;
  const tankD = L.rearD * 0.56;
  const tankBaseY = L.footH + L.rearH * 0.28;

  const fluidGeo = makeRoundedBox(tankW - 0.014 * S, tankH * 0.72, tankD - 0.014 * S, 0.010 * S, 1, 2.2);
  const fluidMesh = markNamedPart(makeMesh('fog_fluid_liquid', fluidGeo, matFluid, false));
  fluidMesh.position.set(0, tankBaseY + tankH * 0.38, L.rearZ + 0.004 * S);
  animGroup.add(fluidMesh);
  fluidGeo.dispose();

  const bottleGeo = makeRoundedBox(tankW, tankH, tankD, 0.016 * S, 2, 2.4);
  const bottleMesh = markNamedPart(makeMesh('fog_fluid_tank', bottleGeo, matGlass, false));
  bottleMesh.position.set(0, tankBaseY + tankH * 0.5, L.rearZ + 0.004 * S);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const rCap = 0.022 * S;
  const capGeo = makeLatheProfile([
    [0, 0], [rCap, 0], [rCap, 0.020 * S], [rCap * 0.85, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const capMesh = makeMesh('fog_tank_cap', capGeo, matGrip);
  capMesh.position.set(0, tankBaseY + tankH - 0.004 * S, L.rearZ + 0.004 * S);
  animGroup.add(capMesh);
  capGeo.dispose();

  const hoseGeo = makeTaperedTube([
    [0, tankBaseY + tankH + 0.016 * S, L.rearZ + 0.004 * S],
    [0, tankBaseY + tankH + 0.030 * S, L.rearZ + 0.036 * S],
    [0, tankBaseY + tankH * 0.78, L.frontZ - L.frontD * 0.5 + 0.016 * S]
  ], 0.0065 * S, 10, 8);
  const hoseMesh = makeMesh('fog_fluid_hose', hoseGeo, matRubber);
  animGroup.add(hoseMesh);
  hoseGeo.dispose();

  // 7. Rear DMX Control Panel, LCD Readout, Power Switch & XLR Ports (Back-3/4 Polish)
  const dmxW = L.rearW * 0.76;
  const dmxH = L.rearH * 0.64;
  const dmxBezelGeo = makeRecessedPanel(dmxW, dmxH, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '-z' });
  const dmxBezel = markNamedPart(makeMesh('fog_dmx_panel', dmxBezelGeo, matChassis));
  dmxBezel.position.set(0, L.footH + L.rearH * 0.50, L.rearEndZ - 0.006 * S);
  animGroup.add(dmxBezel);
  dmxBezelGeo.dispose();

  const matLcdDecal = makeCanvasDecal('mat_fog_dmx_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1B2A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 44px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DMX 001', w * 0.5, 64, w - 36);
    ctx2d.fillStyle = '#56D364';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('READY  210C', w * 0.5, 108, w - 36);
  }, {
    width: 256, height: 128, roughness: 0.16, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('fog_dmx_lcd_screen', dmxBezel, matLcdDecal, [dmxW * 0.44, dmxH * 0.42], {
    face: '-z',
    offsetUV: [-dmxW * 0.14, dmxH * 0.08],
    insideRecess: true,
    recessDepth: 0.011 * S,
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const switchBaseGeo = makeRoundedBox(0.024 * S, 0.032 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  const switchBase = makeMesh('fog_power_switch_base', switchBaseGeo, matRubber);
  switchBase.position.set(dmxW * 0.28, L.footH + L.rearH * 0.54, L.rearEndZ - 0.008 * S);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const rockerGeo = makeRoundedBox(0.016 * S, 0.022 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  const rocker = makeMesh('fog_power_rocker', rockerGeo, matPowerLed, false);
  rocker.position.set(dmxW * 0.28, L.footH + L.rearH * 0.54, L.rearEndZ - 0.014 * S);
  rocker.rotation.x = 0.22;
  animGroup.add(rocker);
  rockerGeo.dispose();

  const rXlr = 0.011 * S;
  const xlrGeo = makeLatheProfile([
    [0, 0], [rXlr * 1.15, 0], [rXlr * 1.15, 0.008 * S], [rXlr, 0.014 * S], [0, 0.014 * S]
  ], 12);
  for (const [xi, xOff] of [[1, -dmxW * 0.24], [2, -dmxW * 0.06]]) {
    const xlr = makeMesh(`fog_dmx_xlr_${xi}`, xlrGeo, matHardware);
    xlr.rotation.x = -Math.PI * 0.5;
    xlr.position.set(xOff, L.footH + L.rearH * 0.32, L.rearEndZ - 0.006 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  // Asymmetric Side Remote Tether & Status Strip
  const remoteClipGeo = makeRoundedBox(0.022 * S, 0.044 * S, 0.028 * S, 0.005 * S, 1, 2.2);
  const remoteClip = makeMesh('fog_remote_dock', remoteClipGeo, matRubber);
  remoteClip.position.set(-(L.rearW * 0.5 + 0.006 * S), L.footH + L.rearH * 0.52, L.rearZ + 0.015 * S);
  animGroup.add(remoteClip);
  remoteClipGeo.dispose();

  const remoteCordGeo = makeTaperedTube([
    [-(L.rearW * 0.5 + 0.008 * S), L.footH + L.rearH * 0.50, L.rearZ + 0.015 * S],
    [-(L.rearW * 0.5 + 0.026 * S), L.footH + L.rearH * 0.36, L.rearZ - 0.025 * S],
    [-(L.rearW * 0.42), L.footH + L.rearH * 0.34, L.rearEndZ - 0.006 * S]
  ], 0.0045 * S, 10, 6);
  const remoteCord = makeMesh('fog_remote_cord', remoteCordGeo, matRubber);
  animGroup.add(remoteCord);
  remoteCordGeo.dispose();

  // 8. Articulated Rear Fluid-Bay Service Lid (Zeroed lid_pivot at rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidThick = 0.020 * S;
  const lidD = L.rearD - 0.016 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearW - 0.008 * S, lidThick, lidD, 0.006 * S, 1, 2.4));
  const lidMesh = markNamedPart(makeMesh('fog_tank_lid', lidGeo, matChassis));
  lidMesh.position.set(0, lidThick * 0.5, lidD * 0.5 - 0.004 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidWindowFrameGeo = makeRecessedPanel(L.rearW * 0.46, 0.012 * S, lidD * 0.46, 0.010 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' });
  const lidWindowFrame = makeMesh('fog_lid_window_frame', lidWindowFrameGeo, matHardware);
  lidWindowFrame.position.set(0, lidThick + 0.002 * S, lidD * 0.50);
  lidOffset.add(lidWindowFrame);
  lidWindowFrameGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.2));
  const lidLatch = makeMesh('fog_lid_latch', lidLatchGeo, matBrass);
  lidLatch.position.set(0, lidThick * 0.65, lidD - 0.002 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.032 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`fog_lid_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matHardware);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.rearW * 0.30), 0.003 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // 9. Structure Knob: Articulated Overhead Truss Mounting Yoke OR Tabletop Handle
  let topStackHost = animGroup;
  let topStackPos = [0, L.bodyTopY + 0.058 * S, L.frontZ + 0.02 * S];

  if (hasMountingYoke) {
    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.bodyCenterY + 0.010 * S, L.yokeZ], {
      role: 'yoke_tilt',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-55, 55] }
    }));
    const yokeOffset = makeOffsetGroup(yokePivot, 'yoke_tilt_offset', { rot: [0.10, 0, 0] });
    topStackHost = yokeOffset;
    topStackPos = [0, L.yokeArmH + 0.016 * S, 0];

    const yokeHalfW = L.bodyW * 0.5 + 0.024 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, L.yokeArmH + 0.026 * S, 0.036 * S, 0.004 * S, 1, 2.4));
    const rKnob = 0.024 * S;
    const knobGeo = makeLatheProfile([
      [0, 0], [rKnob * 0.62, 0], [rKnob * 0.62, 0.012 * S],
      [rKnob, 0.015 * S], [rKnob, 0.030 * S], [rKnob * 0.80, 0.034 * S], [0, 0.034 * S]
    ], 12);

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const arm = makeMesh(`fog_yoke_arm_${sideTag}`, armGeo, matHardware);
      arm.position.set(sx * yokeHalfW, L.yokeArmH * 0.5 - 0.005 * S, 0);
      yokeOffset.add(arm);

      const bridge = makeStrutBetween(`fog_yoke_axle_${sideTag}`, [sx * (L.bodyW * 0.5 - 0.014 * S), 0, 0], [sx * (yokeHalfW + 0.004 * S), 0, 0], 0.011 * S, matBrass, {
        embed: 0.004 * S, radialSeg: 10, parent: yokeOffset
      });
      bridge.castShadow = true;

      const knob = makeMesh(`fog_yoke_knob_${sideTag}`, knobGeo, matGrip);
      knob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sx * (yokeHalfW + 0.004 * S), 0, 0);
      yokeOffset.add(knob);
    }
    armGeo.dispose();
    knobGeo.dispose();

    const crossbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeHalfW * 2 + 0.016 * S, 0.018 * S, 0.040 * S, 0.005 * S, 1, 2.4));
    const crossbar = markNamedPart(makeMesh('fog_yoke_crossbar', crossbarGeo, matHardware));
    crossbar.position.set(0, L.yokeArmH, 0);
    yokeOffset.add(crossbar);
    crossbarGeo.dispose();

    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.2));
    const clampBase = makeMesh('fog_truss_clamp_base', clampBaseGeo, matBrass);
    clampBase.position.set(0, L.yokeArmH + 0.012 * S, 0);
    yokeOffset.add(clampBase);
    clampBaseGeo.dispose();
  } else {
    const handleSpan = L.bodyW * 0.44;
    const handleArchGeo = makeTaperedTube([
      [-handleSpan * 0.5, L.bodyTopY - 0.006 * S, L.frontZ + 0.036 * S],
      [-handleSpan * 0.44, L.bodyTopY + 0.052 * S, L.frontZ + 0.036 * S],
      [handleSpan * 0.44, L.bodyTopY + 0.052 * S, L.frontZ + 0.036 * S],
      [handleSpan * 0.5, L.bodyTopY - 0.006 * S, L.frontZ + 0.036 * S]
    ], 0.011 * S, 14, 10);
    const handleArch = markNamedPart(makeMesh('fog_carry_handle', handleArchGeo, matGrip));
    animGroup.add(handleArch);
    handleArchGeo.dispose();

    const mountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.2));
    for (const sx of [-1, 1]) {
      const hm = makeMesh(`fog_handle_mount_${sx > 0 ? 'l' : 'r'}`, mountGeo, matHardware);
      hm.position.set(sx * handleSpan * 0.5, L.bodyTopY + 0.004 * S, L.frontZ + 0.036 * S);
      animGroup.add(hm);
    }
    mountGeo.dispose();
  }

  // 10. Sockets & Analytical Physics Collider
  addSocket('nozzle_fx', animGroup, [0, L.nozzleY, L.nozzleTipZ], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_breath']
  });
  addSocket('interior_socket', animGroup, [0, L.footH + L.rearH * 0.52, L.rearZ + 0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fog_machine_body',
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