// Asset: hologram_decoy_projector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Deployable sci-fi tactical hologram decoy projector with hollow recessed optical bay,
// hinged armored clamshell lid, 3-point stabilizer outriggers, spinning emitter core, and floating decoy bust.

export const meta = {
  id: 'hologram_decoy_projector',
  name: 'Hologram Decoy Projector',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_gadget', 'hologram_emitter', 'customizable_colorway'],
  sceneTags: ['scifi', 'tactical', 'hologram', 'decoy', 'projector', 'trigger', 'gadget', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of recessed optical emitter bay for energy core or status modules',
    top_stack: 'Outer top surface of armored clamshell lid for small beacons or props',
    holo_emitter_fx: 'Holographic projection origin above primary optical lens'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'cyber_white', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chassisRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasHoloDecoy: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Tactical Slate Active',
      values: { colorway: 'tactical_slate', accentColor: '', chassisRadius: 0.34, hasHoloDecoy: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stowed Pod',
      values: { colorway: 'cyber_white', accentColor: '', chassisRadius: 0.26, hasHoloDecoy: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Field Decoy',
      values: { colorway: 'hazard_amber', accentColor: '', chassisRadius: 0.44, hasHoloDecoy: true, openAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Stealth Night Decoy',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', chassisRadius: 0.36, hasHoloDecoy: true, openAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Standby Emitter Open',
      values: { colorway: 'cyber_white', accentColor: '#FF3B6B', chassisRadius: 0.40, hasHoloDecoy: false, openAmount: 0.45, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'tactical_emp_mine',
    'portable_shield_beacon',
    'recon_sensor_dart',
    'ammo_supply_pod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeVinylHead, makeFaceted, bakeConvexEdgeHighlight,
    makeErodedVortexGeo, makeShockwaveRingGeo, makeVfxAlphaGradient,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'cyber_white', 'hazard_amber'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chassisRadius = clamp(options.chassisRadius, 0.26, 0.44, 0.34);
  const hasHoloDecoy = options.hasHoloDecoy !== undefined ? Boolean(options.hasHoloDecoy) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, chassisRadius, hasHoloDecoy, openAmount, nightMode, scale: scaleVal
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
    tactical_slate: { body: '#4A5564', armor: '#2D343E', rubber: '#22262C', metal: '#B4C0CC', brass: '#D4A24C', glow: '#00E5FF' },
    cyber_white:    { body: '#E6ECF2', armor: '#3B4452', rubber: '#262B33', metal: '#C0CCD8', brass: '#E0AE52', glow: '#38BDF8' },
    hazard_amber:   { body: '#D98A2B', armor: '#343A44', rubber: '#23272D', metal: '#AEB9C4', brass: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBody = chassisRadius * S;
  const bodyW = rBody * 1.92;
  const bodyD = rBody * 1.82;
  const footH = 0.046 * S;
  const baseH = 0.175 * S;
  const deckY = footH + baseH;
  const lidH = 0.072 * S;
  const lidArchH = 0.056 * S;
  const lidHingeY = deckY;
  const lidHingeZ = -bodyD * 0.48;
  const coreBaseY = footH + baseH * 0.56;
  const outriggerReach = rBody * 1.38;
  const rPad = 0.078 * S;
  const rDish = Math.min(bodyW, bodyD) * 0.34;
  const holoBaseY = deckY + 0.05 * S;

  const L = strictLayout({
    S, rBody, bodyW, bodyD, footH, baseH, deckY,
    lidH, lidArchH, lidHingeY, lidHingeZ,
    coreBaseY, outriggerReach, rPad, rDish, holoBaseY
  });

  const matBody = makeMat('mat_proj_body', 'primary_surface', {
    color: pal.body, roughness: 0.50, metalness: 0.10, microTexture: true, microKind: 'panel_lines'
  });
  const matArmor = makeMat('mat_proj_armor', 'secondary_trim', {
    color: pal.armor, roughness: 0.44, metalness: 0.32, microTexture: true, microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_proj_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_proj_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_proj_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLens = makeMat('mat_proj_lens', 'glass_clear', {
    color: '#9BE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.46, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_proj_core', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const texHoloCone = makeVfxAlphaGradient('vertical_fade', {
    size: 128, wrap: 'clamp', colorRamp: [glowHex, glowHex, '#B8F6FF', '#FFFFFF']
  });
  const matHoloBeam = makeMat('mat_holo_beam', 'emissive_core', {
    color: glowHex, map: texHoloCone, alphaTest: 0.35,
    roughness: 0.20, metalness: 0.05, side: THREE.DoubleSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.50,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.50,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });
  registerMaterialEffect(matHoloBeam, { scrollUV: [0, 0.35], pulseHz: 1.4, pulseAmpRange: [0.82, 1.15] });

  const texHoloRing = makeVfxAlphaGradient('rune_ring', {
    size: 128, wrap: 'repeat', colorRamp: [glowHex, '#8FF0FF', '#FFFFFF', glowHex]
  });
  const matHoloRing = makeMat('mat_holo_ring', 'emissive_core', {
    color: glowHex, map: texHoloRing, alphaTest: 0.35,
    roughness: 0.18, metalness: 0.05, side: THREE.DoubleSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.10 : 0.55,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.55,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.10,
    nightUseAccent: true
  });
  registerMaterialEffect(matHoloRing, { scrollUV: [0.22, 0], pulseHz: 1.1, pulseAmpRange: [0.85, 1.18] });

  const matHoloBody = makeMat('mat_holo_body', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    transparent: true, opacity: 0.64, depthWrite: false, side: THREE.FrontSide,
    transparentLayer: 'outer',
    emissive: glowHex, emissiveIntensity: nightMode ? 0.92 : 0.48,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });
  registerMaterialEffect(matHoloBody, { pulseHz: 1.6, pulseAmpRange: [0.84, 1.12] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_proj_body) matByName.mat_proj_body.color.set(p.body);
    if (matByName.mat_proj_armor) matByName.mat_proj_armor.color.set(p.armor);
    if (matByName.mat_proj_rubber) matByName.mat_proj_rubber.color.set(p.rubber);
    if (matByName.mat_proj_metal) matByName.mat_proj_metal.color.set(p.metal);
    if (matByName.mat_proj_brass) matByName.mat_proj_brass.color.set(p.brass);
    if (matByName.mat_proj_core) {
      matByName.mat_proj_core.color.set(gHex);
      setDayEmissive(matByName.mat_proj_core, gHex, 0.45);
      setNightEmissive(matByName.mat_proj_core, gHex, 1.45);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(gHex);
      setDayEmissive(matByName.mat_holo_beam, gHex, 0.50);
      setNightEmissive(matByName.mat_holo_beam, gHex, 0.95);
    }
    if (matByName.mat_holo_ring) {
      matByName.mat_holo_ring.color.set(gHex);
      setDayEmissive(matByName.mat_holo_ring, gHex, 0.55);
      setNightEmissive(matByName.mat_holo_ring, gHex, 1.10);
    }
    if (matByName.mat_holo_body) {
      matByName.mat_holo_body.color.set(gHex);
      setDayEmissive(matByName.mat_holo_body, gHex, 0.48);
      setNightEmissive(matByName.mat_holo_body, gHex, 0.92);
    }
  });

  // 1. Primary Chassis: Hollow Upward-Opening Recessed Optical Bay + Armored Under-Skid
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.88, L.footH + 0.012 * S, L.bodyD * 0.88, 0.016 * S, {
    segments: 2, smoothness: roleProfile.smoothness, taper: 1.06
  }));
  const skidMesh = markNamedPart(makeMesh('projector_under_skid', skidGeo, matArmor));
  skidMesh.position.set(0, (L.footH + 0.012 * S) * 0.5, 0);
  animGroup.add(skidMesh);
  skidGeo.dispose();

  const baseGeo = makeRecessedPanel(L.bodyW, L.baseH, L.bodyD, 0.056 * S, L.baseH * 0.66, 0.018 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('projector_base_chassis', baseGeo, matBody));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // 4 Corner Rubberized Shock Bumpers & Rivets
  const bumperGeo = makeRoundedBox(0.088 * S, L.baseH * 0.90, 0.088 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.94 });
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.014 * S, 8);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`chassis_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.footH + L.baseH * 0.48, sz * (L.bodyD * 0.5 - 0.022 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.026 * S), L.deckY + 0.004 * S, sz * (L.bodyD * 0.5 - 0.026 * S));
      animGroup.add(bolt);
    }
  }
  bumperGeo.dispose();
  boltGeo.dispose();

  // 3-Point Splayed Tactical Stabilizer Outriggers (120 deg spacing: Front-Left, Front-Right, Rear-Center)
  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rPad, 0],
    [L.rPad * 0.94, 0.022 * S],
    [L.rPad * 0.72, 0.040 * S],
    [0, 0.040 * S]
  ], 12);
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rPad * 0.52, 0],
    [L.rPad * 0.46, 0.018 * S],
    [0, 0.018 * S]
  ], 10);

  const legAngles = [Math.PI * 0.28, -Math.PI * 0.28, Math.PI];
  for (const [idx, ang] of legAngles.entries()) {
    const px = Math.sin(ang) * L.outriggerReach;
    const pz = Math.cos(ang) * L.outriggerReach;
    const pad = markNamedPart(makeMesh(`stabilizer_pad_${idx + 1}`, padGeo, matRubber));
    pad.position.set(px, 0, pz);
    animGroup.add(pad);

    const cap = makeMesh(`stabilizer_cap_${idx + 1}`, capGeo, matMetal);
    cap.position.set(px, 0.036 * S, pz);
    animGroup.add(cap);

    const hostX = Math.sin(ang) * (L.rBody * 0.78);
    const hostZ = Math.cos(ang) * (L.rBody * 0.76);
    makeStrutBetween(
      `stabilizer_strut_upper_${idx + 1}`,
      [hostX, L.footH + L.baseH * 0.66, hostZ],
      [px, 0.036 * S, pz],
      [0.020 * S, 0.016 * S],
      matMetal,
      { embed: 0.024 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `stabilizer_strut_lower_${idx + 1}`,
      [hostX * 0.92, L.footH + 0.024 * S, hostZ * 0.92],
      [px, 0.022 * S, pz],
      [0.015 * S, 0.013 * S],
      matArmor,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  padGeo.dispose();
  capGeo.dispose();

  // 2. Secondary Detail: Front Telemetry Console, Side Louvers & Handles, Rear Battery & Conduits
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.46, L.baseH * 0.76, 0.056 * S, 0.012 * S, { segments: 2, smoothness: 2.3 }));
  const consoleMesh = markNamedPart(makeMesh('front_telemetry_console', consoleGeo, matArmor));
  consoleMesh.position.set(0, L.footH + L.baseH * 0.46, L.bodyD * 0.5 + 0.016 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const statusLedGeo = makeRoundedBox(L.bodyW * 0.28, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.2);
  const statusLed = makeMesh('front_status_led', statusLedGeo, matCore, false);
  statusLed.position.set(0, L.footH + L.baseH * 0.72, L.bodyD * 0.5 + 0.044 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const matConsoleDecal = makeCanvasDecal('mat_console_telemetry', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121A24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DECOY-MK4', w * 0.5, 44, w - 32);
    ctx2d.fillStyle = '#38BDF8';
    for (let i = 0; i < 6; i++) {
      const barH = 14 + ((i * 19) % 34);
      ctx2d.fillRect(26 + i * 34, h - 22 - barH, 22, barH);
    }
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.10, transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.72
  });
  mountSurfaceDecal('console_screen_decal', consoleMesh, matConsoleDecal, [L.bodyW * 0.34, L.baseH * 0.44], {
    face: '+z',
    offsetUV: [0, -0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side Cooling Louvers & U-Shaped Carry Handles (+/-X)
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const louverGeo = makeRecessedPanel(0.036 * S, L.baseH * 0.58, L.bodyD * 0.42, 0.014 * S, 0.018 * S, 0.006 * S, {
      upAxis: sx > 0 ? '+x' : '-x'
    });
    const louver = makeMesh(`side_louver_${sideTag}`, louverGeo, matArmor);
    louver.position.set(sx * (L.bodyW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.50, 0);
    animGroup.add(louver);
    louverGeo.dispose();

    const hx0 = sx * (L.bodyW * 0.5 - 0.012 * S);
    const hx1 = sx * (L.bodyW * 0.5 + 0.052 * S);
    const hy = L.footH + L.baseH * 0.52;
    const handleGeo = makeTaperedTube([
      [hx0, hy, -L.bodyD * 0.24],
      [hx1, hy, -L.bodyD * 0.20],
      [hx1, hy, L.bodyD * 0.20],
      [hx0, hy, L.bodyD * 0.24]
    ], 0.012 * S, 12, 8);
    const handle = makeMesh(`side_carry_handle_${sideTag}`, handleGeo, matMetal);
    animGroup.add(handle);
    handleGeo.dispose();
  }

  // Rear Battery Pack Cartridge, Twin Braided Power Conduits & Hinge Knuckle (-Z Back-3/4 Polish)
  const batteryGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.48, L.baseH * 0.72, 0.072 * S, 0.014 * S, { segments: 2, smoothness: 2.3 }));
  const batteryMesh = markNamedPart(makeMesh('rear_battery_pack', batteryGeo, matArmor));
  batteryMesh.position.set(0, L.footH + L.baseH * 0.46, -L.bodyD * 0.5 - 0.022 * S);
  animGroup.add(batteryMesh);
  batteryGeo.dispose();

  const batLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.16, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  const batLatch = makeMesh('rear_battery_latch', batLatchGeo, matBrass);
  batLatch.position.set(0, L.footH + L.baseH * 0.62, -L.bodyD * 0.5 - 0.056 * S);
  animGroup.add(batLatch);
  batLatchGeo.dispose();

  for (const sx of [-1, 1]) {
    const cableGeo = makeTaperedTube([
      [sx * L.bodyW * 0.18, L.footH + L.baseH * 0.48, -L.bodyD * 0.5 - 0.042 * S],
      [sx * L.bodyW * 0.30, L.footH + L.baseH * 0.42, -L.bodyD * 0.5 - 0.048 * S],
      [sx * L.bodyW * 0.34, L.footH + L.baseH * 0.52, -L.bodyD * 0.5 + 0.012 * S]
    ], 0.011 * S, 10, 8);
    const cable = makeMesh(`rear_power_conduit_${sx > 0 ? 'l' : 'r'}`, cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.38, 0.036 * S, 0.038 * S, 0.008 * S, 1, 2.5));
  const hingeKnuckle = makeMesh('rear_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.014 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // 3. Interior Recessed Optical Emitter Bay + Spinning Core Pivot
  const dishGeo = makeLatheProfile([
    [0, 0],
    [L.rDish * 1.12, 0],
    [L.rDish * 1.18, 0.032 * S],
    [L.rDish * 0.94, 0.044 * S],
    [L.rDish * 0.68, 0.022 * S],
    [0, 0.022 * S]
  ], 18);
  const dishMesh = markNamedPart(makeMesh('optical_collimator_dish', dishGeo, matMetal));
  dishMesh.position.set(0, L.footH + L.baseH * 0.36, 0);
  animGroup.add(dishMesh);
  dishGeo.dispose();

  const miniLensGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.020 * S, 0.042 * S],
    [0.014 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 10);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const ml = makeMesh(`aux_projector_barrel_${i + 1}`, miniLensGeo, matBrass);
    ml.position.set(Math.cos(ang) * L.rDish * 0.92, L.footH + L.baseH * 0.52, Math.sin(ang) * L.rDish * 0.92);
    ml.rotation.z = Math.cos(ang) * 0.42;
    ml.rotation.x = -Math.sin(ang) * 0.42;
    animGroup.add(ml);
  }
  miniLensGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreBaseY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.0 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.048 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('emitter_core_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.position.set(0, 0.018 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const gyroGeo = new THREE.TorusGeometry(0.072 * S, 0.009 * S, 8, 18);
  const gyroRing = makeMesh('emitter_gyro_ring', gyroGeo, matBrass);
  gyroRing.rotation.x = Math.PI * 0.5;
  gyroRing.position.set(0, 0.016 * S, 0);
  corePivot.add(gyroRing);
  gyroGeo.dispose();

  const domeGeo = new THREE.SphereGeometry(L.rDish * 0.56, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const lensDome = markNamedPart(makeMesh('optical_emitter_lens', domeGeo, matLens, false));
  lensDome.position.set(0, L.footH + L.baseH * 0.46, 0);
  animGroup.add(lensDome);
  domeGeo.dispose();

  // 4. Hinged Armored Emitter Clamshell Lid (Zeroed Rest Pose + Hollow Interior)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-112, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.78, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW * 0.96, L.bodyW * 0.86, L.lidH, L.bodyD * 0.96, L.bodyD * 0.86, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('projector_armored_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.48);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(0.056 * S, 0.052 * S, L.lidH + 0.012 * S, L.bodyD * 0.98, L.bodyD * 0.88, L.lidArchH + 0.010 * S, {
    hollow: true, wallThickness: 0.022 * S
  }));
  for (const [rIdx, rx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const rib = makeMesh(`lid_armor_rib_${rIdx}`, ribGeo, matArmor);
    rib.position.set(rx, L.lidH * 0.5, L.bodyD * 0.48);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 1, 2.8));
  const lidClasp = makeMesh('lid_front_clasp', claspGeo, matBrass);
  lidClasp.position.set(0, 0.004 * S, L.bodyD * 0.96 + 0.006 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  const reflectorGeo = new THREE.CylinderGeometry(L.rDish * 0.62, L.rDish * 0.44, 0.014 * S, 14);
  const lidReflector = makeMesh('lid_inner_reflector', reflectorGeo, matBrass);
  lidReflector.position.set(0, L.lidH + L.lidArchH * 0.42, L.bodyD * 0.48);
  lidOffset.add(lidReflector);
  reflectorGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_lid_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HOLO', w * 0.5, h * 0.46, w * 0.64);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('UNIT-07', w * 0.5, h * 0.66, w * 0.64);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.25, clipCircle: true });
  mountSurfaceDecal('lid_top_stencil', lidMesh, matLidDecal, [L.bodyW * 0.36, L.bodyW * 0.36], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Optional Structure: Projected Holographic Decoy Bust + Beam Cone + Scan Rings
  if (hasHoloDecoy) {
    const holoPivot = markNamedPart(mountPivotAtLocal('holo_pivot', animGroup, [0, L.holoBaseY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.018 * S, bobHz: 0.85 }
    }));

    const beamGeo = makeErodedVortexGeo(0.056 * S, 0.21 * S, 0.28 * S, {
      radialSeg: 18, heightSeg: 6, twistTurns: 0.35, waistPinch: 0.12
    });
    const beamMesh = markNamedPart(makeMesh('holo_projection_beam', beamGeo, matHoloBeam, false));
    beamMesh.position.set(0, 0.14 * S, 0);
    beamMesh.userData.allowFloat = true;
    holoPivot.add(beamMesh);
    beamGeo.dispose();

    const lowerRingGeo = makeShockwaveRingGeo(0.14 * S, 0.22 * S, 0.016 * S, { radialSeg: 24, ringSeg: 2, waveCount: 6, waveAmp: 0.005 * S });
    const lowerRing = makeMesh('holo_scan_ring_lower', lowerRingGeo, matHoloRing, false);
    lowerRing.position.set(0, 0.18 * S, 0);
    lowerRing.userData.allowFloat = true;
    holoPivot.add(lowerRing);
    lowerRingGeo.dispose();

    const upperRingGeo = makeShockwaveRingGeo(0.18 * S, 0.24 * S, 0.012 * S, { radialSeg: 24, ringSeg: 2, waveCount: 8, waveAmp: 0.004 * S });
    const upperRing = makeMesh('holo_scan_ring_upper', upperRingGeo, matHoloRing, false);
    upperRing.position.set(0, 0.42 * S, 0);
    upperRing.userData.allowFloat = true;
    holoPivot.add(upperRing);
    upperRingGeo.dispose();

    // Stylized Tactical Trooper Hologram Decoy Bust
    const torsoGeo = makeRoundedBox(0.22 * S, 0.24 * S, 0.14 * S, 0.036 * S, { segments: 2, smoothness: 2.35, taper: 1.20 });
    const holoTorso = markNamedPart(makeMesh('holo_decoy_torso', torsoGeo, matHoloBody, false));
    holoTorso.position.set(0, 0.36 * S, 0);
    holoTorso.userData.allowFloat = true;
    holoPivot.add(holoTorso);
    torsoGeo.dispose();

    const pauldronGeo = makeRoundedBox(0.088 * S, 0.095 * S, 0.115 * S, 0.022 * S, { segments: 2, smoothness: 2.3, taper: 0.88 });
    for (const sx of [-1, 1]) {
      const pld = makeMesh(`holo_decoy_pauldron_${sx > 0 ? 'l' : 'r'}`, pauldronGeo, matHoloBody, false);
      pld.position.set(sx * 0.148 * S, 0.43 * S, 0);
      pld.rotation.z = -sx * 0.18;
      pld.userData.allowFloat = true;
      holoPivot.add(pld);
    }
    pauldronGeo.dispose();

    const headGeo = makeVinylHead(0.17 * S, 12);
    const holoHead = markNamedPart(makeMesh('holo_decoy_head', headGeo, matHoloBody, false));
    holoHead.position.set(0, 0.58 * S, 0.005 * S);
    holoHead.userData.allowFloat = true;
    holoPivot.add(holoHead);
    headGeo.dispose();

    const visorGeo = makeRoundedBox(0.115 * S, 0.036 * S, 0.042 * S, 0.010 * S, 1, 2.2);
    const holoVisor = makeMesh('holo_decoy_visor', visorGeo, matCore, false);
    holoVisor.position.set(0, 0.585 * S, 0.072 * S);
    holoVisor.userData.allowFloat = true;
    holoPivot.add(holoVisor);
    visorGeo.dispose();
  }

  // 6. Standard Hardware Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.coreBaseY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH, L.bodyD * 0.48], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('holo_emitter_fx', corePivot, [0, 0.06 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(baseMesh, {
    name: 'col_projector_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_projector_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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