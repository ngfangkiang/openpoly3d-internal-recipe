// Asset: upright_vacuum | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'upright_vacuum',
  name: 'Upright Vacuum',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reclinable_appliance', 'led_headlight', 'customizable_colorway'],
  sceneTags: ['vacuum', 'appliance', 'interior', 'cleaning', 'modern', 'household', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cyclonic dust canister for dust/debris VFX or collectible particles',
    top_stack: 'Upper handle accessory dock for lightweight attachments or status markers',
    slot_1: 'Rear caddy clip for on-board crevice or brush tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_cyclone',
      options: ['crimson_cyclone', 'cobalt_studio', 'sage_eco']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.10,
      min: 0.95,
      max: 1.25,
      step: 0.05
    },
    hasSideHoseAndTools: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    reclineAmount: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Cyclone Upright',
      values: { colorway: 'crimson_cyclone', accentColor: '', handleHeight: 1.10, hasSideHoseAndTools: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Vacuum',
      values: { colorway: 'cobalt_studio', accentColor: '', handleHeight: 0.95, hasSideHoseAndTools: false, reclineAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Eco Reclined',
      values: { colorway: 'sage_eco', accentColor: '', handleHeight: 1.25, hasSideHoseAndTools: true, reclineAmount: 0.5, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'LED Headlight Active',
      values: { colorway: 'crimson_cyclone', accentColor: '#00E5FF', handleHeight: 1.15, hasSideHoseAndTools: true, reclineAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Slim Upright',
      values: { colorway: 'cobalt_studio', accentColor: '#FF9E2C', handleHeight: 1.20, hasSideHoseAndTools: false, reclineAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'robot_vacuum_dock',
    'laundry_hamper_basket',
    'modern_ironing_board',
    'utility_cleaning_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_cyclone', 'cobalt_studio', 'sage_eco'], 'crimson_cyclone');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.95, 1.25, 1.10);
  const hasSideHoseAndTools = options.hasSideHoseAndTools !== undefined ? Boolean(options.hasSideHoseAndTools) : true;
  const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasSideHoseAndTools, reclineAmount, nightMode, scale: scaleVal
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
    crimson_cyclone: { body: '#C93B4B', trim: '#3A414A', rubber: '#262B33', metal: '#B8C4D0', accent: '#FF7043', glow: '#00E5FF' },
    cobalt_studio:   { body: '#2F6FD6', trim: '#E6ECF2', rubber: '#2B313A', metal: '#C4CFD9', accent: '#FFB300', glow: '#66E8FF' },
    sage_eco:        { body: '#4D8B6F', trim: '#EFE8D8', rubber: '#33383E', metal: '#D4A24C', accent: '#E07A5F', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_cyclone;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const nozW = 0.34 * S;
  const nozH = 0.082 * S;
  const nozD = 0.23 * S;
  const nozCenterZ = 0.065 * S;
  const rWheel = 0.068 * S;
  const wheelW = 0.034 * S;
  const hingeY = 0.088 * S;
  const hingeZ = -0.048 * S;
  const totalH = handleHeight * S;
  const bodySpan = totalH - hingeY;
  const podH = 0.175 * S;
  const rCanister = 0.076 * S;
  const canH = 0.31 * S;
  const rCore = 0.044 * S;
  const rBrush = 0.022 * S;
  const rHose = 0.017 * S;
  const L = strictLayout({
    S, nozW, nozH, nozD, nozCenterZ, rWheel, wheelW,
    hingeY, hingeZ, totalH, bodySpan, podH, rCanister, canH, rCore, rBrush, rHose,
    hasSideHoseAndTools: hasSideHoseAndTools ? 1 : 0
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, clearcoat: 0.35, clearcoatRoughness: 0.22
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.72, metalness: 0.04
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_vac_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.44, metalness: 0.10
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#CFEAF7', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matStatusDecal = makeCanvasDecal('mat_vac_status_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B4859';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TURBO', w * 0.5, 58, w - 36);
    for (let i = 0; i < 4; i++) {
      ctx2d.fillStyle = i < 3 ? '#3FB950' : '#2C3542';
      ctx2d.fillRect(36 + i * 48, 82, 38, 22);
    }
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 166, 26, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('CYCLONE V1', w * 0.5, 224, w - 32);
  }, {
    width: 256, height: 256, roughness: 0.20, metalness: 0.10, transparent: false,
    dayEmissive: '#0F2A38', dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.05, nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_vac_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222831';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('AERO-VAC', w * 0.5, 42, w - 24);
  }, { width: 192, height: 64, roughness: 0.28, metalness: 0.30, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_cyclone;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_accent) matByName.mat_vac_accent.color.set(p.accent);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vac_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vac_glow, gHex, 1.45);
    }
    if (matByName.mat_vac_status_decal) {
      setDayEmissive(matByName.mat_vac_status_decal, '#0F2A38', 0.20);
      setNightEmissive(matByName.mat_vac_status_decal, gHex, 1.05);
    }
  });

  // ---- 1. Motorized Floor Nozzle Base (animGroup) ----
  const nozGeo = makeRoundedBox(L.nozW, L.nozH, L.nozD, 0.022 * S, { segments: 2, smoothness: roleProfile.smoothness || 2.35, taper: 0.88 });
  const nozzleHood = markNamedPart(makeMesh('vacuum_nozzle_hood', nozGeo, matBody));
  nozzleHood.position.set(0, 0.014 * S + L.nozH * 0.5, L.nozCenterZ);
  animGroup.add(nozzleHood);
  nozGeo.dispose();

  const bumperGeo = makeRoundedBox(L.nozW + 0.016 * S, 0.026 * S, L.nozD + 0.014 * S, 0.012 * S, 2, 2.4);
  const bumper = markNamedPart(makeMesh('vacuum_front_bumper', bumperGeo, matRubber));
  bumper.position.set(0, 0.024 * S, L.nozCenterZ + 0.004 * S);
  animGroup.add(bumper);
  bumperGeo.dispose();

  const bayGeo = makeRecessedPanel(L.nozW * 0.78, 0.034 * S, 0.076 * S, 0.012 * S, 0.024 * S, 0.005 * S, { upAxis: '+y' });
  const brushBay = markNamedPart(makeMesh('vacuum_brushroll_bay', bayGeo, matTrim));
  brushBay.position.set(0, 0.014 * S + L.nozH - 0.014 * S, L.nozCenterZ + 0.042 * S);
  animGroup.add(brushBay);
  bayGeo.dispose();

  const brushGeo = makeLatheProfile([
    [0, -L.nozW * 0.35], [L.rBrush, -L.nozW * 0.35], [L.rBrush, L.nozW * 0.35], [0, L.nozW * 0.35]
  ], 12);
  const brushRoll = markNamedPart(makeMesh('vacuum_brushroll', brushGeo, matTrim));
  brushRoll.rotation.z = -Math.PI * 0.5;
  brushRoll.position.set(0, 0.014 * S + L.nozH - 0.016 * S, L.nozCenterZ + 0.042 * S);
  animGroup.add(brushRoll);
  brushGeo.dispose();

  const bristleGeo = wrapRibbonOnSurface(L.rBrush + 0.002 * S, -L.nozW * 0.32, L.nozW * 0.32, {
    turns: 3.0, samples: 40, thickness: 0.004 * S, width: 0.008 * S, profile: 'strap'
  });
  const bristleSpiral = makeMesh('vacuum_bristle_spiral', bristleGeo, matAccent);
  bristleSpiral.rotation.z = -Math.PI * 0.5;
  bristleSpiral.position.copy(brushRoll.position);
  animGroup.add(bristleSpiral);
  bristleGeo.dispose();

  const winGeo = makeRoundedBox(L.nozW * 0.74, 0.008 * S, 0.068 * S, 0.003 * S, 1, 2.4);
  const brushWin = markNamedPart(makeMesh('vacuum_brushroll_window', winGeo, matGlass, false));
  brushWin.position.set(0, 0.014 * S + L.nozH + 0.005 * S, L.nozCenterZ + 0.042 * S);
  animGroup.add(brushWin);
  winGeo.dispose();

  const lightBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.nozW * 0.56, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  const lightBezel = makeMesh('vacuum_headlight_bezel', lightBezelGeo, matMetal);
  lightBezel.position.set(0, 0.056 * S, L.nozCenterZ + L.nozD * 0.5 + 0.004 * S);
  animGroup.add(lightBezel);
  lightBezelGeo.dispose();

  const ledGeo = makeRoundedBox(L.nozW * 0.48, 0.012 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('vacuum_led_headlight', ledGeo, matGlow, false));
  ledStrip.position.set(0, 0.056 * S, L.nozCenterZ + L.nozD * 0.5 + 0.011 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.078 * S, 0.11 * S, 0.018 * S, 2, 2.3));
  const neckYoke = markNamedPart(makeMesh('vacuum_neck_yoke', yokeGeo, matTrim));
  neckYoke.position.set(0, L.hingeY - 0.022 * S, L.hingeZ + 0.012 * S);
  animGroup.add(neckYoke);
  yokeGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.86, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.86, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56], [L.rWheel * 0.48, -L.wheelW * 0.56], [L.rWheel * 0.52, L.wheelW * 0.56], [0, L.wheelW * 0.56]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wx = sgn * (L.nozW * 0.5 - 0.012 * S);
    const wheel = markNamedPart(makeMesh(`vacuum_wheel_${tag}`, wheelGeo, matRubber));
    wheel.rotation.z = -Math.PI * 0.5;
    wheel.position.set(wx, L.rWheel, L.hingeZ - 0.008 * S);
    const hub = makeMesh(`vacuum_wheel_hub_${tag}`, hubGeo, matMetal);
    hub.rotation.z = -Math.PI * 0.5;
    hub.position.copy(wheel.position);
    animGroup.add(wheel, hub);
  }
  wheelGeo.dispose();
  hubGeo.dispose();

  makeStrutBetween('vacuum_rear_axle', [-L.nozW * 0.5 + 0.012 * S, L.rWheel, L.hingeZ - 0.008 * S], [L.nozW * 0.5 - 0.012 * S, L.rWheel, L.hingeZ - 0.008 * S], 0.014 * S, matMetal, { parent: animGroup, embed: 0.012 * S });

  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.068 * S, 0.006 * S, 1, 2.6));
  const releasePedal = markNamedPart(makeMesh('vacuum_recline_pedal', pedalGeo, matAccent));
  releasePedal.position.set(0.095 * S, 0.072 * S, L.hingeZ - 0.048 * S);
  releasePedal.rotation.x = 0.24;
  animGroup.add(releasePedal);
  pedalGeo.dispose();

  // ---- 2. Reclining Upright Body Pivot (lever_pivot -> recline_offset) ----
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'body_recline_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: reclineAmount
  }));
  const reclineOffset = makeOffsetGroup(leverPivot, 'recline_offset', { rot: [-reclineAmount * 0.72, 0, 0] });

  const podY = L.podH * 0.5 + 0.012 * S;
  const podGeo = makeRoundedBox(0.195 * S, L.podH, 0.165 * S, 0.032 * S, { segments: 2, smoothness: 2.25, taper: 0.92 });
  const motorPod = markNamedPart(makeMesh('vacuum_motor_pod', podGeo, matBody));
  motorPod.position.set(0, podY, 0.012 * S);
  reclineOffset.add(motorPod);
  podGeo.dispose();

  for (const sgn of [-1, 1]) {
    const ventGeo = makeRecessedPanel(0.022 * S, 0.092 * S, 0.088 * S, 0.010 * S, 0.012 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const vent = makeMesh(`vacuum_exhaust_vent_${sgn > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
    vent.position.set(sgn * (0.098 * S), podY, 0.012 * S);
    reclineOffset.add(vent);
    ventGeo.dispose();
  }

  mountSurfaceDecal('vacuum_front_badge', motorPod, matBadgeDecal, [0.105 * S, 0.034 * S], {
    face: '+z',
    offsetUV: [0, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: reclineOffset
  });

  // Cyclonic Dust Canister & Internal Multi-Cyclone Core
  const canBotY = L.podH + 0.010 * S;
  const canBaseCapGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 1.05, 0], [L.rCanister * 1.05, 0.026 * S], [0, 0.026 * S]
  ], 18);
  const canBaseCap = makeMesh('vacuum_canister_base_cap', canBaseCapGeo, matTrim);
  canBaseCap.position.set(0, canBotY, 0.034 * S);
  reclineOffset.add(canBaseCap);
  canBaseCapGeo.dispose();

  const coreGeo = makeLatheProfile([
    [0, 0.024 * S], [L.rCore * 0.65, 0.024 * S], [L.rCore * 0.96, L.canH * 0.38],
    [L.rCore, L.canH * 0.78], [L.rCore * 1.18, L.canH * 0.94], [0, L.canH * 0.94]
  ], 16);
  const cycloneCore = markNamedPart(makeMesh('vacuum_cyclone_core', coreGeo, matMetal));
  cycloneCore.position.set(0, canBotY, 0.034 * S);
  reclineOffset.add(cycloneCore);
  coreGeo.dispose();

  const coneRingGeo = new THREE.TorusGeometry(L.rCore * 0.92, 0.008 * S, 8, 16);
  const coneRing = makeMesh('vacuum_cyclone_accent_ring', coneRingGeo, matAccent);
  coneRing.rotation.x = Math.PI * 0.5;
  coneRing.position.set(0, canBotY + L.canH * 0.74, 0.034 * S);
  reclineOffset.add(coneRing);
  coneRingGeo.dispose();

  const canGlassGeo = makeLatheProfile([
    [0, 0.024 * S], [L.rCanister, 0.024 * S], [L.rCanister, L.canH], [0, L.canH]
  ], 20);
  const dustCanister = markNamedPart(makeMesh('vacuum_dust_canister', canGlassGeo, matGlass, false));
  dustCanister.position.set(0, canBotY, 0.034 * S);
  reclineOffset.add(dustCanister);
  canGlassGeo.dispose();

  const canTopCapGeo = makeLatheProfile([
    [0, 0], [L.rCanister * 1.08, 0], [L.rCanister * 1.04, 0.044 * S], [L.rCanister * 0.78, 0.068 * S], [0, 0.068 * S]
  ], 18);
  const canTopCap = markNamedPart(makeMesh('vacuum_canister_lid', canTopCapGeo, matBody));
  canTopCap.position.set(0, canBotY + L.canH - 0.004 * S, 0.034 * S);
  reclineOffset.add(canTopCap);
  canTopCapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.6));
  const releaseLatch = makeMesh('vacuum_canister_latch', latchGeo, matAccent);
  releaseLatch.position.set(0, canBotY + L.canH + 0.018 * S, 0.034 * S + L.rCanister + 0.006 * S);
  reclineOffset.add(releaseLatch);
  latchGeo.dispose();

  const canHandleGeo = makeTaperedTube([
    [0, canBotY + L.canH * 0.80, 0.034 * S + L.rCanister - 0.008 * S],
    [0, canBotY + L.canH * 0.76, 0.034 * S + L.rCanister + 0.034 * S],
    [0, canBotY + L.canH * 0.28, 0.034 * S + L.rCanister + 0.034 * S],
    [0, canBotY + L.canH * 0.22, 0.034 * S + L.rCanister - 0.008 * S]
  ], 0.011 * S, 14, 8, { profile: 'round' });
  const canHandle = markNamedPart(makeMesh('vacuum_canister_handle', canHandleGeo, matTrim));
  reclineOffset.add(canHandle);
  canHandleGeo.dispose();

  // Rear Structural Spine Wand & Ergonomic Upper Handle
  const spineTopY = L.bodySpan - 0.165 * S;
  const spineH = spineTopY - 0.04 * S;
  const spineGeo = makeRoundedBox(0.056 * S, spineH, 0.044 * S, 0.014 * S, 2, 2.4);
  const spineWand = markNamedPart(makeMesh('vacuum_spine_wand', spineGeo, matMetal));
  spineWand.position.set(0, 0.04 * S + spineH * 0.5, -0.044 * S);
  reclineOffset.add(spineWand);
  spineGeo.dispose();

  const collarGeo = makeRoundedBox(0.088 * S, 0.058 * S, 0.105 * S, 0.014 * S, 2, 2.4);
  const upperCollar = makeMesh('vacuum_upper_collar', collarGeo, matBody);
  upperCollar.position.set(0, canBotY + L.canH + 0.042 * S, -0.008 * S);
  reclineOffset.add(upperCollar);
  collarGeo.dispose();

  const consoleGeo = makeRoundedBox(0.074 * S, 0.095 * S, 0.052 * S, 0.012 * S, 2, 2.4);
  const statusConsole = markNamedPart(makeMesh('vacuum_status_panel', consoleGeo, matTrim));
  statusConsole.position.set(0, spineTopY - 0.015 * S, -0.012 * S);
  statusConsole.rotation.x = -0.26;
  reclineOffset.add(statusConsole);
  consoleGeo.dispose();

  mountSurfaceDecal('vacuum_status_decal', statusConsole, matStatusDecal, [0.056 * S, 0.074 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: reclineOffset
  });

  const handleLoopGeo = makeTaperedTube([
    [0, spineTopY - 0.010 * S, -0.042 * S],
    [0, spineTopY + 0.075 * S, -0.064 * S],
    [0, L.bodySpan - 0.016 * S, -0.022 * S],
    [0, L.bodySpan - 0.018 * S, 0.042 * S],
    [0, spineTopY + 0.042 * S, 0.026 * S],
    [0, spineTopY - 0.010 * S, -0.018 * S]
  ], 0.016 * S, 20, 10, { profile: 'round' });
  const handleLoop = markNamedPart(makeMesh('vacuum_handle_loop', handleLoopGeo, matBody));
  reclineOffset.add(handleLoop);
  handleLoopGeo.dispose();

  const gripGeo = makeTaperedTube([
    [0, L.bodySpan - 0.016 * S, -0.024 * S],
    [0, L.bodySpan - 0.017 * S, 0.010 * S],
    [0, L.bodySpan - 0.018 * S, 0.040 * S]
  ], 0.019 * S, 10, 10, { profile: 'round' });
  const handleGrip = markNamedPart(makeMesh('vacuum_handle_grip', gripGeo, matRubber));
  reclineOffset.add(handleGrip);
  gripGeo.dispose();

  const triggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.024 * S, 0.005 * S, 1, 2.6));
  const powerTrigger = makeMesh('vacuum_power_trigger', triggerGeo, matAccent);
  powerTrigger.position.set(0, L.bodySpan - 0.048 * S, 0.022 * S);
  reclineOffset.add(powerTrigger);
  triggerGeo.dispose();

  const statusRingGeo = new THREE.TorusGeometry(0.015 * S, 0.004 * S, 8, 14);
  const statusRing = makeMesh('vacuum_power_led_ring', statusRingGeo, matGlow, false);
  statusRing.position.set(0, spineTopY + 0.048 * S, -0.048 * S);
  reclineOffset.add(statusRing);
  statusRingGeo.dispose();

  // Rear Cord-Wrap Cleats (always present for Back-3/4 detail)
  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.048 * S, 0.005 * S, 1, 2.6));
  const upperCleat = makeMesh('vacuum_cord_cleat_top', cleatGeo, matTrim);
  upperCleat.position.set(0, spineTopY - 0.08 * S, -0.080 * S);
  const lowerCleat = makeMesh('vacuum_cord_cleat_bot', cleatGeo, matTrim);
  lowerCleat.position.set(0, podY + 0.055 * S, -0.082 * S);
  reclineOffset.add(upperCleat, lowerCleat);
  cleatGeo.dispose();

  // ---- 3. Optional Side Stretch Hose, On-Board Tools & Wrapped Power Cord ----
  if (hasSideHoseAndTools) {
    const hosePts = [
      [-0.082 * S, podY - 0.015 * S, -0.025 * S],
      [-0.122 * S, podY + 0.055 * S, -0.052 * S],
      [-0.128 * S, canBotY + L.canH * 0.55, -0.055 * S],
      [-0.105 * S, canBotY + L.canH + 0.042 * S, -0.036 * S],
      [-0.036 * S, canBotY + L.canH + 0.044 * S, -0.022 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 22, 10, { profile: 'round' });
    const sideHose = markNamedPart(makeMesh('vacuum_side_hose', hoseGeo, matRubber));
    reclineOffset.add(sideHose);
    hoseGeo.dispose();

    const cuffGeo = makeLatheProfile([[0, 0], [L.rHose * 1.28, 0], [L.rHose * 1.28, 0.036 * S], [0, 0.036 * S]], 12);
    const hoseCuff = makeMesh('vacuum_hose_cuff', cuffGeo, matMetal);
    hoseCuff.position.set(-0.084 * S, podY - 0.025 * S, -0.025 * S);
    hoseCuff.rotation.z = 0.45;
    reclineOffset.add(hoseCuff);
    cuffGeo.dispose();

    const clipGeo = makeRoundedBox(0.034 * S, 0.026 * S, 0.036 * S, 0.006 * S, 1, 2.5);
    const toolClip = makeMesh('vacuum_tool_caddy_clip', clipGeo, matTrim);
    toolClip.position.set(0.052 * S, canBotY + L.canH * 0.58, -0.056 * S);
    reclineOffset.add(toolClip);
    clipGeo.dispose();

    const creviceGeo = makeRoundedBox(0.022 * S, 0.165 * S, 0.026 * S, 0.006 * S, { segments: 1, smoothness: 2.6, taper: 0.52 });
    const creviceTool = markNamedPart(makeMesh('vacuum_crevice_tool', creviceGeo, matTrim));
    creviceTool.position.set(0.068 * S, canBotY + L.canH * 0.52, -0.066 * S);
    reclineOffset.add(creviceTool);
    creviceGeo.dispose();

    const brushToolGeo = makeRoundedBox(0.064 * S, 0.032 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    const brushTool = markNamedPart(makeMesh('vacuum_upholstery_brush', brushToolGeo, matAccent));
    brushTool.position.set(0.068 * S, canBotY + L.canH * 0.24, -0.066 * S);
    reclineOffset.add(brushTool);
    brushToolGeo.dispose();

    const cordTopY = spineTopY - 0.08 * S;
    const cordBotY = podY + 0.055 * S;
    const cordGeo = makeTaperedTube([
      [-0.016 * S, cordTopY + 0.012 * S, -0.084 * S],
      [0.016 * S, cordTopY + 0.012 * S, -0.084 * S],
      [0.022 * S, (cordTopY + cordBotY) * 0.5, -0.088 * S],
      [0.016 * S, cordBotY - 0.012 * S, -0.086 * S],
      [-0.016 * S, cordBotY - 0.012 * S, -0.086 * S],
      [-0.022 * S, (cordTopY + cordBotY) * 0.5, -0.088 * S]
    ], 0.009 * S, 24, 8, { closed: true, profile: 'round' });
    const cordBundle = markNamedPart(makeMesh('vacuum_cord_bundle', cordGeo, matRubber));
    reclineOffset.add(cordBundle);
    cordGeo.dispose();
  }

  // ---- 4. Sockets & Colliders ----
  addSocket('interior_socket', reclineOffset, [0, canBotY + L.canH * 0.52, 0.034 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', reclineOffset, [0, L.bodySpan, 0.010 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', reclineOffset, [0.068 * S, canBotY + L.canH * 0.52, -0.068 * S], [0, Math.PI, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(nozzleHood, { name: 'col_vacuum_nozzle', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(reclineOffset, { name: 'col_vacuum_body', type: 'box', parentNode: reclineOffset, layer: 'prop' });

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