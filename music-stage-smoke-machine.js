// Asset: music_stage_smoke_machine | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Stylized pro-audio concert fog machine with hinged tank bay, brass nozzle, DMX panel & truss yoke.

export const meta = {
  id: 'music_stage_smoke_machine',
  name: 'Music Stage Smoke Machine',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'truss_mountable', 'fog_emitter', 'openable_container', 'customizable_colorway'],
  sceneTags: ['music_stage', 'concert', 'smoke_machine', 'fogger', 'fx_gear', 'pro_audio', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    nozzle_fx: 'Front heated fog nozzle output for smoke plumes and stage haze VFX',
    top_stack: 'Top crown / truss clamp mount for compact stage strobe or rigging point',
    interior_socket: 'Rear recessed fluid reservoir bay for fog juice bottle or cartridge',
    dmx_port: 'Rear DMX512 and IEC power bay for stage cable hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'touring_matte',
      options: ['touring_matte', 'festival_neon', 'chrome_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.70,
      step: 0.04
    },
    hasTrussYoke: {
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
      step: 0.2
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Touring Pro Fogger',
      values: { colorway: 'touring_matte', accentColor: '', bodyLength: 0.56, hasTrussYoke: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Haze Unit',
      values: { colorway: 'touring_matte', accentColor: '', bodyLength: 0.44, hasTrussYoke: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Arena Heavy Smoke Rig',
      values: { colorway: 'festival_neon', accentColor: '', bodyLength: 0.70, hasTrussYoke: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Showtime Neon Glow',
      values: { colorway: 'festival_neon', accentColor: '#00E5FF', bodyLength: 0.60, hasTrussYoke: true, openAmount: 0.2, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Chrome Studio Floor Unit',
      values: { colorway: 'chrome_retro', accentColor: '#FF9E2C', bodyLength: 0.52, hasTrussYoke: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'stage_moving_head_light',
    'stage_floor_monitor_speaker',
    'dmx_lighting_console',
    'concert_truss_tower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['touring_matte', 'festival_neon', 'chrome_retro'], 'touring_matte');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.44, 0.70, 0.56);
  const hasTrussYoke = options.hasTrussYoke !== undefined ? Boolean(options.hasTrussYoke) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasTrussYoke, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    touring_matte: { chassis: '#343A46', trim: '#525B6B', metal: '#A8B4C2', brass: '#D4A24C', rubber: '#23272F', fluid: '#33C5E8', glow: '#00E5FF', ready: '#3FB950' },
    festival_neon: { chassis: '#2D2A42', trim: '#4A426E', metal: '#B8C4D0', brass: '#E6B84C', rubber: '#1E1D28', fluid: '#FF4F8B', glow: '#FF3B6B', ready: '#00E5FF' },
    chrome_retro:  { chassis: '#8E99A8', trim: '#464E5C', metal: '#CBD4DF', brass: '#D4A24C', rubber: '#2B3038', fluid: '#FF9E2C', glow: '#FF9E2C', ready: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.touring_matte;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = 0.36 * S;
  const bodyH = 0.24 * S;
  const bodyD = bodyLength * S;
  const footH = 0.032 * S;
  const frontD = bodyD * 0.58;
  const rearD = bodyD - frontD;
  const frontCenterZ = bodyD * 0.5 - frontD * 0.5;
  const rearCenterZ = -bodyD * 0.5 + rearD * 0.5;
  const chassisCenterY = footH + bodyH * 0.5;
  const chassisTopY = footH + bodyH;
  const lidHingeY = chassisTopY - 0.008 * S;
  const lidHingeZ = -bodyD * 0.5 + 0.016 * S;
  const yokePivotY = footH + bodyH * 0.56;
  const yokePivotZ = frontCenterZ + 0.015 * S;
  const yokeArmH = bodyH * 0.92;
  const rNozzle = 0.038 * S;
  const rFoot = 0.028 * S;
  const rKnob = 0.032 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, frontD, rearD, frontCenterZ, rearCenterZ,
    chassisCenterY, chassisTopY, lidHingeY, lidHingeZ, yokePivotY, yokePivotZ,
    yokeArmH, rNozzle, rFoot, rKnob, hasTrussYoke, smoothness: roleProfile.smoothness || 2.45
  });

  const matChassis = makeMat('mat_smoke_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.46, metalness: 0.18, hdrMetalness: 0.46, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_smoke_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.12, hdrMetalness: 0.32
  });
  const matMetal = makeMat('mat_smoke_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_smoke_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_smoke_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_smoke_glass', 'glass_clear', {
    color: '#D6F0FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.34,
    side: THREE.FrontSide, depthWrite: false
  });
  const matFluid = makeMat('mat_smoke_fluid', 'emissive_core', {
    color: pal.fluid, roughness: 0.14, metalness: 0.06,
    emissive: pal.fluid, emissiveIntensity: nightMode ? 0.85 : 0.14,
    dayEmissive: pal.fluid, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.fluid, nightEmissiveIntensity: 0.85
  });
  const matGlow = makeMat('mat_smoke_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matReady = makeMat('mat_smoke_ready_led', 'emissive_core', {
    color: pal.ready, roughness: 0.14, metalness: 0.08,
    emissive: pal.ready, emissiveIntensity: nightMode ? 1.30 : 0.24,
    dayEmissive: pal.ready, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.ready, nightEmissiveIntensity: 1.30
  });
  const matPowerRed = makeMat('mat_smoke_power_red', 'emissive_core', {
    color: '#E63946', roughness: 0.20, metalness: 0.05,
    emissive: '#FF3B30', emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: '#FF3B30', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF3B30', nightEmissiveIntensity: 1.25
  });

  const matFrontBadge = makeCanvasDecal('mat_smoke_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2029';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(16, 16, 46, h - 32);
    ctx2d.fillStyle = '#181A20';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', 39, h * 0.52, 36);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('FOG-X 1500', 74, h * 0.38, w - 92);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CAUTION HOT NOZZLE', 74, h * 0.70, w - 92);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });

  const matDmxScreen = makeCanvasDecal('mat_smoke_dmx_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1622';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DMX 001', 20, h * 0.34, w - 40);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('READY  100%', 20, h * 0.72, w - 40);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.05, transparent: false,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.25,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.touring_matte;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_smoke_chassis) matByName.mat_smoke_chassis.color.set(p.chassis);
    if (matByName.mat_smoke_trim) matByName.mat_smoke_trim.color.set(p.trim);
    if (matByName.mat_smoke_metal) matByName.mat_smoke_metal.color.set(p.metal);
    if (matByName.mat_smoke_brass) matByName.mat_smoke_brass.color.set(p.brass);
    if (matByName.mat_smoke_rubber) matByName.mat_smoke_rubber.color.set(p.rubber);
    if (matByName.mat_smoke_fluid) {
      matByName.mat_smoke_fluid.color.set(p.fluid);
      setDayEmissive(matByName.mat_smoke_fluid, p.fluid, 0.14);
      setNightEmissive(matByName.mat_smoke_fluid, p.fluid, 0.85);
    }
    if (matByName.mat_smoke_glow) {
      matByName.mat_smoke_glow.color.set(gHex);
      setDayEmissive(matByName.mat_smoke_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_smoke_glow, gHex, 1.65);
    }
    if (matByName.mat_smoke_ready_led) {
      matByName.mat_smoke_ready_led.color.set(p.ready);
      setDayEmissive(matByName.mat_smoke_ready_led, p.ready, 0.24);
      setNightEmissive(matByName.mat_smoke_ready_led, p.ready, 1.30);
    }
    if (matByName.mat_smoke_power_red) {
      setDayEmissive(matByName.mat_smoke_power_red, '#FF3B30', 0.18);
      setNightEmissive(matByName.mat_smoke_power_red, '#FF3B30', 1.25);
    }
    if (matByName.mat_smoke_dmx_screen) {
      setDayEmissive(matByName.mat_smoke_dmx_screen, '#00B8D4', 0.25);
      setNightEmissive(matByName.mat_smoke_dmx_screen, '#00E5FF', 1.25);
    }
  });

  // 1. Primary Front Heating Chassis & Rear Hollow Tank Bay Cradle
  const frontChassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW, L.bodyH, L.frontD, 0.024 * S, 2, L.smoothness));
  const frontChassis = markNamedPart(makeMesh('smoke_front_chassis', frontChassisGeo, matChassis));
  frontChassis.position.set(0, L.chassisCenterY, L.frontCenterZ);
  animGroup.add(frontChassis);
  frontChassisGeo.dispose();

  const tankCradleGeo = makeRecessedPanel(L.bodyW - 0.016 * S, L.bodyH - 0.014 * S, L.rearD + 0.012 * S, 0.026 * S, L.bodyH * 0.72, 0.010 * S, { upAxis: '+y' });
  const tankCradle = markNamedPart(makeMesh('smoke_tank_cradle', tankCradleGeo, matTrim));
  tankCradle.position.set(0, L.footH + (L.bodyH - 0.014 * S) * 0.5, L.rearCenterZ + 0.006 * S);
  animGroup.add(tankCradle);
  tankCradleGeo.dispose();

  // 2. Rubber Isolation Feet + Brass Washer Rings (grounded at y = 0)
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.65], [L.rFoot * 0.80, L.footH + 0.012 * S], [0, L.footH + 0.012 * S]
  ], 12);
  const footWasherGeo = new THREE.CylinderGeometry(L.rFoot * 0.88, L.rFoot * 0.88, 0.008 * S, 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.5 - 0.056 * S);
      const fz = sz * (L.bodyD * 0.5 - 0.068 * S);
      const foot = makeMesh(`smoke_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      const washer = makeMesh(`smoke_foot_washer_${tag}`, footWasherGeo, matBrass);
      washer.position.set(fx, L.footH * 0.78, fz);
      animGroup.add(foot, washer);
    }
  }
  footGeo.dispose();
  footWasherGeo.dispose();

  // 3. Front Recessed Blast Bezel, Brass Nozzle & RGB LED Ring (+Z Hero Face)
  const frontFaceZ = L.bodyD * 0.5;
  const nozzleBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.66, L.bodyH * 0.58, 0.036 * S, 0.022 * S, 0.022 * S, 0.008 * S, { upAxis: '+z' }));
  const nozzleBezel = markNamedPart(makeMesh('smoke_nozzle_bezel', nozzleBezelGeo, matTrim));
  nozzleBezel.position.set(0, L.chassisCenterY - 0.016 * S, frontFaceZ + 0.008 * S);
  animGroup.add(nozzleBezel);
  nozzleBezelGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [L.rNozzle * 1.18, 0], [L.rNozzle * 1.12, 0.024 * S],
    [L.rNozzle * 0.86, 0.032 * S], [L.rNozzle * 0.74, 0.072 * S],
    [L.rNozzle * 0.58, 0.080 * S], [L.rNozzle * 0.42, 0.072 * S], [0, 0.058 * S]
  ], 16);
  const nozzleMesh = markNamedPart(makeMesh('smoke_brass_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = Math.PI * 0.5;
  nozzleMesh.position.set(0, L.chassisCenterY - 0.016 * S, frontFaceZ - 0.004 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const nozzleLedRing = markNamedPart(makeMesh('smoke_nozzle_led_ring', new THREE.TorusGeometry(L.rNozzle * 1.48, 0.0085 * S, 10, 22), matGlow, false));
  nozzleLedRing.position.set(0, L.chassisCenterY - 0.016 * S, frontFaceZ + 0.024 * S);
  animGroup.add(nozzleLedRing);

  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.012 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`smoke_front_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(sx * L.bodyW * 0.28, L.chassisCenterY - 0.016 * S + sy * L.bodyH * 0.23, frontFaceZ + 0.024 * S);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  mountSurfaceDecal('smoke_front_warning_badge', frontChassis, matFrontBadge, [L.bodyW * 0.54, 0.044 * S], {
    face: '+z',
    offsetUV: [0, L.bodyH * 0.34],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Side Cooling Vent Bays, Louvers & Top Heat-Sink Fins + Carry Handle
  const ventBayH = L.bodyH * 0.54;
  const ventBayD = L.frontD * 0.62;
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.014 * S, ventBayD - 0.042 * S, 0.004 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideBayGeo = makeRecessedPanel(0.026 * S, ventBayH, ventBayD, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const sideBay = markNamedPart(makeMesh(`smoke_side_vent_${tag}`, sideBayGeo, matTrim));
    sideBay.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.chassisCenterY - 0.012 * S, L.frontCenterZ);
    animGroup.add(sideBay);
    sideBayGeo.dispose();

    for (const [li, ly] of [[1, -0.028 * S], [2, 0], [3, 0.028 * S]]) {
      const louver = makeMesh(`smoke_louver_${tag}_${li}`, louverGeo, matMetal);
      louver.position.set(sgn * (L.bodyW * 0.5 + 0.008 * S), L.chassisCenterY - 0.012 * S + ly, L.frontCenterZ);
      louver.rotation.z = sgn * 0.22;
      animGroup.add(louver);
    }
  }
  louverGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.016 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  for (let fi = 0; fi < 4; fi++) {
    const fz = L.frontCenterZ - L.frontD * 0.28 + fi * (L.frontD * 0.185);
    const fin = makeMesh(`smoke_top_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(0, L.chassisTopY + 0.006 * S, fz);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const handleGripGeo = makeRoundedBox(0.11 * S, 0.024 * S, 0.024 * S, 0.009 * S, 2, 2.4);
  const handleGrip = markNamedPart(makeMesh('smoke_top_carry_grip', handleGripGeo, matRubber));
  handleGrip.position.set(0, L.chassisTopY + 0.056 * S, L.frontCenterZ + L.frontD * 0.04);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `smoke_handle_post_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.068 * S, L.chassisTopY - 0.008 * S, L.frontCenterZ + L.frontD * 0.04],
      [sgn * 0.054 * S, L.chassisTopY + 0.056 * S, L.frontCenterZ + L.frontD * 0.04],
      0.010 * S, matMetal, { parent: animGroup, embed: 0.012 * S }
    );
  }

  // 5. Rear Fluid Reservoir Bottle, Inner Liquid Core & Silicone Feed Hose
  const tankW = L.bodyW * 0.58;
  const tankH = L.bodyH * 0.62;
  const tankD = L.rearD * 0.66;
  const tankY = L.footH + 0.036 * S + tankH * 0.5;
  const tankZ = L.rearCenterZ + 0.008 * S;

  const fluidCoreGeo = makeRoundedBox(tankW * 0.84, tankH * 0.64, tankD * 0.84, 0.014 * S, 2, 2.3);
  const fluidCore = markNamedPart(makeMesh('smoke_fluid_liquid', fluidCoreGeo, matFluid, false));
  fluidCore.position.set(0, tankY - tankH * 0.12, tankZ);
  animGroup.add(fluidCore);
  fluidCoreGeo.dispose();

  const bottleGeo = makeRoundedBox(tankW, tankH, tankD, 0.018 * S, 2, 2.4);
  const bottleMesh = markNamedPart(makeMesh('smoke_fluid_bottle', bottleGeo, matGlass, false));
  bottleMesh.position.set(0, tankY, tankZ);
  animGroup.add(bottleMesh);
  bottleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.030 * S, 0.022 * S], [0.024 * S, 0.026 * S], [0, 0.026 * S]
  ], 12);
  const bottleCap = makeMesh('smoke_fluid_cap', capGeo, matBrass);
  bottleCap.position.set(0, tankY + tankH * 0.5 - 0.004 * S, tankZ);
  animGroup.add(bottleCap);
  capGeo.dispose();

  const feedHoseGeo = makeTaperedTube([
    [0, tankY + tankH * 0.5 + 0.018 * S, tankZ],
    [0.015 * S, tankY + tankH * 0.5 + 0.044 * S, tankZ + 0.035 * S],
    [0.022 * S, tankY + tankH * 0.34, L.frontCenterZ - L.frontD * 0.44]
  ], [0.008 * S, 0.0075 * S, 0.0075 * S], 12, 8);
  const feedHose = makeMesh('smoke_fluid_hose', feedHoseGeo, matRubber);
  animGroup.add(feedHose);
  feedHoseGeo.dispose();

  // 6. Hinged Rear Fluid Tank Access Lid (lid_pivot at upper-rear rim, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'tank_bay_lid',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidLen = L.rearD - 0.010 * S;
  const lidPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW - 0.024 * S, 0.022 * S, lidLen, 0.008 * S, 2, 2.5));
  const lidPanel = markNamedPart(makeMesh('smoke_tank_lid', lidPanelGeo, matChassis));
  lidPanel.position.set(0, 0.011 * S, lidLen * 0.5);
  lidOffset.add(lidPanel);
  lidPanelGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const lidLatch = makeMesh('smoke_lid_latch', lidLatchGeo, matBrass);
  lidLatch.position.set(0, 0.022 * S, lidLen - 0.018 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  // 7. Rear DMX512 & Power Control Panel (-Z Face)
  const rearFaceZ = -L.bodyD * 0.5;
  const rearPanelGeo = makeRecessedPanel(L.bodyW * 0.78, L.bodyH * 0.64, 0.028 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('smoke_rear_dmx_panel', rearPanelGeo, matRubber));
  rearPanel.position.set(0, L.chassisCenterY - 0.010 * S, rearFaceZ - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const dmxScreenFrame = makeMesh('smoke_dmx_screen_frame', makeRoundedBox(0.115 * S, 0.056 * S, 0.012 * S, 0.004 * S, 1, 2.6), matMetal);
  dmxScreenFrame.position.set(-0.048 * S, L.chassisCenterY + 0.018 * S, rearFaceZ - 0.008 * S);
  animGroup.add(dmxScreenFrame);

  mountSurfaceDecal('smoke_dmx_oled', dmxScreenFrame, matDmxScreen, [0.102 * S, 0.046 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const powerSwitch = makeMesh('smoke_power_switch', makeRoundedBox(0.032 * S, 0.044 * S, 0.018 * S, 0.005 * S, 1, 2.6), matPowerRed, false);
  powerSwitch.position.set(0.072 * S, L.chassisCenterY + 0.018 * S, rearFaceZ - 0.014 * S);
  animGroup.add(powerSwitch);

  const readyLed = makeMesh('smoke_ready_led', new THREE.SphereGeometry(0.009 * S, 10, 8), matReady, false);
  readyLed.position.set(0.030 * S, L.chassisCenterY + 0.018 * S, rearFaceZ - 0.013 * S);
  animGroup.add(readyLed);

  const xlrGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.016 * S, 12);
  for (const [xi, xx] of [[1, -0.076 * S], [2, -0.032 * S]]) {
    const xlr = makeMesh(`smoke_dmx_xlr_${xi}`, xlrGeo, matMetal);
    xlr.rotation.x = Math.PI * 0.5;
    xlr.position.set(xx, L.chassisCenterY - 0.038 * S, rearFaceZ - 0.012 * S);
    animGroup.add(xlr);
  }
  xlrGeo.dispose();

  const iecPort = makeMesh('smoke_iec_inlet', makeRoundedBox(0.048 * S, 0.034 * S, 0.014 * S, 0.004 * S, 1, 2.6), matTrim);
  iecPort.position.set(0.056 * S, L.chassisCenterY - 0.038 * S, rearFaceZ - 0.010 * S);
  animGroup.add(iecPort);

  // 8. Optional Heavy-Duty Truss Hanging Yoke & C-Clamp (Structure Knob)
  let topSocketParent = animGroup;
  let topSocketPos = [0, L.chassisTopY + 0.068 * S, L.frontCenterZ + L.frontD * 0.04];

  if (L.hasTrussYoke) {
    const yokePivot = markNamedPart(mountPivotAtLocal('yoke_pivot', animGroup, [0, L.yokePivotY, L.yokePivotZ], {
      role: 'truss_yoke_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-45, 45] },
      defaultOpenRatio: openAmount
    }));
    const yokeOffset = makeOffsetGroup(yokePivot, 'yoke_tilt_offset', { rot: [openAmount * 0.22, 0, 0] });

    const yokeHalfSpan = L.bodyW * 0.5 + 0.038 * S;
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.yokeArmH, 0.044 * S, 0.006 * S, 2, 2.5));
    const knobGeo = makeLatheProfile([
      [0, 0], [L.rKnob * 0.52, 0], [L.rKnob * 0.52, 0.026 * S],
      [L.rKnob, 0.030 * S], [L.rKnob * 0.94, 0.058 * S], [0, 0.062 * S]
    ], 14);

    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const arm = markNamedPart(makeMesh(`smoke_yoke_arm_${tag}`, armGeo, matMetal));
      arm.position.set(sgn * yokeHalfSpan, L.yokeArmH * 0.5 - 0.012 * S, 0);
      yokeOffset.add(arm);

      const knob = markNamedPart(makeMesh(`smoke_yoke_knob_${tag}`, knobGeo, matRubber));
      knob.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      knob.position.set(sgn * (L.bodyW * 0.5 - 0.012 * S), 0, 0);
      yokeOffset.add(knob);
    }
    armGeo.dispose();
    knobGeo.dispose();

    const yokeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(yokeHalfSpan * 2 + 0.024 * S, 0.026 * S, 0.048 * S, 0.007 * S, 2, 2.5));
    const yokeBar = markNamedPart(makeMesh('smoke_yoke_crossbar', yokeBarGeo, matMetal));
    yokeBar.position.set(0, L.yokeArmH - 0.010 * S, 0);
    yokeOffset.add(yokeBar);
    yokeBarGeo.dispose();

    const clampBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.042 * S, 0.046 * S, 0.008 * S, 2, 2.5));
    const clampBase = markNamedPart(makeMesh('smoke_truss_clamp', clampBaseGeo, matBrass));
    clampBase.position.set(0, L.yokeArmH + 0.022 * S, 0);
    yokeOffset.add(clampBase);
    clampBaseGeo.dispose();

    const clampHook = makeMesh('smoke_truss_hook', new THREE.TorusGeometry(0.028 * S, 0.009 * S, 8, 16, Math.PI * 1.45), matMetal);
    clampHook.rotation.set(0, Math.PI * 0.5, -Math.PI * 0.22);
    clampHook.position.set(0, L.yokeArmH + 0.062 * S, 0);
    yokeOffset.add(clampHook);

    topSocketParent = yokeOffset;
    topSocketPos = [0, L.yokeArmH + 0.090 * S, 0];

    addAutoCollider([yokeBar, clampBase], {
      name: 'col_smoke_yoke',
      type: 'box',
      parentNode: yokeOffset,
      layer: 'prop'
    });
  }

  // 9. Standard Sockets & Main Collider
  addSocket('nozzle_fx', animGroup, [0, L.chassisCenterY - 0.016 * S, frontFaceZ + 0.082 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('top_stack', topSocketParent, topSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, tankY, tankZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('dmx_port', animGroup, [0, L.chassisCenterY - 0.036 * S, rearFaceZ - 0.024 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([frontChassis, tankCradle], {
    name: 'col_smoke_machine_body',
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