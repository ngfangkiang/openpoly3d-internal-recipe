// Asset: vacuum_upright_cleaner | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized vinyl_chibi upright cyclonic vacuum with reclining body, spinning brushroll & hose kit

export const meta = {
  id: 'vacuum_upright_cleaner',
  name: 'Upright Vacuum Cleaner',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'reclinable_handle', 'motorized_brushroll', 'customizable_colorway'],
  sceneTags: ['vacuum', 'appliance', 'interior', 'cleaning', 'home', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    slot_1: 'Side accessory caddy clip for crevice nozzles, brushes, or small cleaning attachments',
    top_stack: 'Top crown of the cyclonic dustbin housing for status indicators or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'coral_studio',
      options: ['coral_studio', 'mint_retro', 'cobalt_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    handleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.95,
      max: 1.28,
      step: 0.05
    },
    hasHoseKit: {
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
      label: 'Coral Studio Upright',
      values: { colorway: 'coral_studio', accentColor: '', handleHeight: 1.12, hasHoseKit: true, reclineAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Cordless',
      values: { colorway: 'mint_retro', accentColor: '', handleHeight: 0.95, hasHoseKit: false, reclineAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Cobalt Pro',
      values: { colorway: 'cobalt_pro', accentColor: '', handleHeight: 1.28, hasHoseKit: true, reclineAmount: 0.4, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'LED Active Cleaning',
      values: { colorway: 'cobalt_pro', accentColor: '#00E5FF', handleHeight: 1.15, hasHoseKit: true, reclineAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Mint Upright',
      values: { colorway: 'mint_retro', accentColor: '#FF9E2C', handleHeight: 1.05, hasHoseKit: false, reclineAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'robot_vacuum_dock',
    'laundry_basket_woven',
    'utility_cleaning_caddy',
    'modern_floor_mop_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['coral_studio', 'mint_retro', 'cobalt_pro'], 'coral_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const handleHeight = clamp(options.handleHeight, 0.95, 1.28, 1.12);
  const hasHoseKit = options.hasHoseKit !== undefined ? Boolean(options.hasHoseKit) : true;
  const reclineAmount = clamp(options.reclineAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, handleHeight, hasHoseKit, reclineAmount, nightMode, scale: S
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
    coral_studio: { body: '#E05A47', trim: '#3A414A', cyclone: '#F2B83B', metal: '#B8C4D0', rubber: '#262B32', glow: '#FFF2C6' },
    mint_retro:   { body: '#4FA89B', trim: '#E8DFD1', cyclone: '#E07A5F', metal: '#C2CDD8', rubber: '#333A42', glow: '#FF9E2C' },
    cobalt_pro:   { body: '#2F6FD6', trim: '#2E343E', cyclone: '#D4A24C', metal: '#B8C4D0', rubber: '#1F242B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.coral_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const headW = 0.34 * S;
  const headH = 0.092 * S;
  const headD = 0.25 * S;
  const headBotY = 0.014 * S;
  const headCenterZ = 0.048 * S;
  const rWheel = 0.070 * S;
  const wheelW = 0.034 * S;
  const wheelX = headW * 0.5 + 0.018 * S;
  const wheelZ = headCenterZ - headD * 0.5 + 0.022 * S;
  const hingeY = rWheel + 0.014 * S;
  const hingeZ = wheelZ;
  const topLocalY = handleHeight * S - hingeY;
  const rBrush = 0.024 * S;
  const rBin = 0.084 * S;
  const binBotY = 0.235 * S;
  const binH = 0.295 * S;
  const rWand = 0.019 * S;
  const spineZ = -0.064 * S;
  const rHose = 0.021 * S;

  const L = strictLayout({
    S, headW, headH, headD, headBotY, headCenterZ,
    rWheel, wheelW, wheelX, wheelZ, hingeY, hingeZ,
    topLocalY, rBrush, rBin, binBotY, binH, rWand, spineZ, rHose,
    smoothness: roleProfile.smoothness || 2.35
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, clearcoat: 0.28, clearcoatRoughness: 0.24
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.68, metalness: 0.04
  });
  const matCyclone = makeMat('mat_vac_cyclone', 'secondary_trim', {
    color: pal.cyclone, roughness: 0.42, metalness: 0.08
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_vac_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.coral_studio;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_cyclone) matByName.mat_vac_cyclone.color.set(p.cyclone);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.rubber);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(g);
      setDayEmissive(matByName.mat_vac_glow, g, 0.22);
      setNightEmissive(matByName.mat_vac_glow, g, 1.50);
    }
  });

  // 1. Floorhead & Motorized Brushroll Base (animGroup)
  const floorheadMeshes = [];
  const headHoodGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, L.smoothness, 0.90);
  const headHood = markNamedPart(makeMesh('vac_floorhead_hood', headHoodGeo, matBody));
  headHood.position.set(0, L.headBotY + L.headH * 0.5, L.headCenterZ);
  animGroup.add(headHood);
  floorheadMeshes.push(headHood);
  headHoodGeo.dispose();

  const soleGeo = makeRoundedBox(L.headW - 0.016 * S, 0.024 * S, L.headD - 0.016 * S, 0.008 * S, 1, 2.5);
  const solePlate = makeMesh('vac_floorhead_sole', soleGeo, matTrim);
  solePlate.position.set(0, L.headBotY + 0.012 * S, L.headCenterZ);
  animGroup.add(solePlate);
  floorheadMeshes.push(solePlate);
  soleGeo.dispose();

  const bumperGeo = makeRoundedBox(L.headW + 0.014 * S, 0.026 * S, 0.036 * S, 0.010 * S, 2, 2.4);
  const frontBumper = markNamedPart(makeMesh('vac_front_bumper', bumperGeo, matRubber));
  frontBumper.position.set(0, L.headBotY + 0.024 * S, L.headCenterZ + L.headD * 0.5 - 0.004 * S);
  animGroup.add(frontBumper);
  floorheadMeshes.push(frontBumper);
  bumperGeo.dispose();

  const headlightBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 0.62, 0.024 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const headlightBezel = makeMesh('vac_headlight_bezel', headlightBezelGeo, matTrim);
  headlightBezel.position.set(0, L.headBotY + 0.058 * S, L.headCenterZ + L.headD * 0.5 - 0.006 * S);
  const headlightLensGeo = makeRoundedBox(L.headW * 0.54, 0.013 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const headlightLens = markNamedPart(makeMesh('vac_headlight_lens', headlightLensGeo, matGlow, false));
  headlightLens.position.set(0, L.headBotY + 0.058 * S, L.headCenterZ + L.headD * 0.5 + 0.002 * S);
  animGroup.add(headlightBezel, headlightLens);
  headlightBezelGeo.dispose(); headlightLensGeo.dispose();

  const brushBayGeo = makeRecessedPanel(L.headW * 0.78, 0.032 * S, 0.082 * S, 0.016 * S, 0.022 * S, 0.006 * S, { upAxis: '+y' });
  const brushBay = makeMesh('vac_brush_bay', brushBayGeo, matTrim);
  brushBay.position.set(0, L.headBotY + L.headH - 0.008 * S, L.headCenterZ + 0.056 * S);
  const brushWindowGeo = makeRoundedBox(L.headW * 0.72, 0.012 * S, 0.068 * S, 0.005 * S, 2, 2.4);
  const brushWindow = markNamedPart(makeMesh('vac_brush_window', brushWindowGeo, matGlass, false));
  brushWindow.position.set(0, L.headBotY + L.headH + 0.004 * S, L.headCenterZ + 0.056 * S);
  animGroup.add(brushBay, brushWindow);
  brushBayGeo.dispose(); brushWindowGeo.dispose();

  const brushPivot = markNamedPart(mountPivotAtLocal('brushroll_pivot', animGroup, [0, L.headBotY + L.headH - 0.010 * S, L.headCenterZ + 0.056 * S], {
    role: 'brushroll_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 180, spinAxis: 'x' }
  }));
  const brushLen = L.headW * 0.68;
  const brushCoreGeo = makeLatheProfile([[0, -brushLen * 0.5], [L.rBrush * 0.72, -brushLen * 0.5], [L.rBrush * 0.72, brushLen * 0.5], [0, brushLen * 0.5]], 10);
  const brushCore = makeMesh('vac_brushroll_core', brushCoreGeo, matMetal);
  brushCore.rotation.z = -Math.PI * 0.5;
  brushPivot.add(brushCore);
  brushCoreGeo.dispose();

  const bristleGeo = makeRoundedBox(brushLen * 0.92, 0.009 * S, 0.011 * S, 0.003 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5;
    const strip = makeMesh(`vac_brush_bristle_${i + 1}`, bristleGeo, i % 2 === 0 ? matCyclone : matRubber);
    strip.position.set(0, Math.sin(ang) * L.rBrush * 0.76, Math.cos(ang) * L.rBrush * 0.76);
    strip.rotation.x = -ang;
    brushPivot.add(strip);
  }
  bristleGeo.dispose();

  const rearYokeGeo = makeRoundedBox(L.headW * 0.78, 0.088 * S, 0.095 * S, 0.018 * S, 2, 2.4);
  const rearYoke = makeMesh('vac_rear_yoke', rearYokeGeo, matTrim);
  rearYoke.position.set(0, L.rWheel, L.wheelZ);
  animGroup.add(rearYoke);
  floorheadMeshes.push(rearYoke);
  rearYokeGeo.dispose();

  makeStrutBetween('vac_rear_axle', [-L.wheelX, L.rWheel, L.wheelZ], [L.wheelX, L.rWheel, L.wheelZ], 0.014 * S, matMetal, {
    parent: animGroup, embed: 0.012 * S
  });

  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5], [L.rWheel * 0.76, -L.wheelW * 0.5], [L.rWheel, -L.wheelW * 0.34],
    [L.rWheel, L.wheelW * 0.34], [L.rWheel * 0.76, L.wheelW * 0.5], [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.54], [L.rWheel * 0.52, -L.wheelW * 0.54], [L.rWheel * 0.56, -L.wheelW * 0.36],
    [L.rWheel * 0.56, L.wheelW * 0.36], [L.rWheel * 0.52, L.wheelW * 0.54], [0, L.wheelW * 0.54]
  ], 14);
  const capGeo = makeLatheProfile([[0, -L.wheelW * 0.58], [L.rWheel * 0.24, -L.wheelW * 0.58], [L.rWheel * 0.24, L.wheelW * 0.58], [0, L.wheelW * 0.58]], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const wPivot = markNamedPart(mountPivotAtLocal(`wheel_${tag}_pivot`, animGroup, [sgn * L.wheelX, L.rWheel, L.wheelZ], {
      role: 'wheel_roll', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-360, 360] }
    }));
    const tire = makeMesh(`vac_wheel_tire_${tag}`, tireGeo, matRubber);
    tire.rotation.z = -Math.PI * 0.5;
    const hub = makeMesh(`vac_wheel_hub_${tag}`, hubGeo, matMetal);
    hub.rotation.z = -Math.PI * 0.5;
    const cap = makeMesh(`vac_wheel_cap_${tag}`, capGeo, matBody);
    cap.rotation.z = -Math.PI * 0.5;
    wPivot.add(tire, hub, cap);
  }
  tireGeo.dispose(); hubGeo.dispose(); capGeo.dispose();

  const pedalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.032 * S, -0.022 * S], [0.032 * S, -0.022 * S], [0.026 * S, 0.032 * S], [-0.026 * S, 0.032 * S]],
    0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const releasePedal = markNamedPart(makeMesh('vac_recline_pedal', pedalGeo, matCyclone));
  releasePedal.position.set(L.headW * 0.28, L.headBotY + 0.056 * S, L.wheelZ - 0.052 * S);
  releasePedal.rotation.x = 0.24;
  animGroup.add(releasePedal);
  pedalGeo.dispose();

  // 2. Reclining Upright Body & Handle Assembly (lever_pivot -> lever_recline_offset)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'recline_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-58, 0] },
    defaultOpenRatio: reclineAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_recline_offset', { rot: [-reclineAmount * 0.92, 0, 0] });

  const knuckleGeo = makeLatheProfile([[0, -0.052 * S], [0.042 * S, -0.052 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const knuckle = makeMesh('vac_hinge_knuckle', knuckleGeo, matMetal);
  knuckle.rotation.z = -Math.PI * 0.5;
  leverOff.add(knuckle);
  knuckleGeo.dispose();

  const motorPodGeo = makeRoundedBox(0.185 * S, 0.205 * S, 0.165 * S, 0.038 * S, 2, L.smoothness, 1.06);
  const motorPod = markNamedPart(makeMesh('vac_motor_pod', motorPodGeo, matBody));
  motorPod.position.set(0, 0.135 * S, 0.008 * S);
  leverOff.add(motorPod);
  motorPodGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ventGeo = makeRecessedPanel(0.018 * S, 0.095 * S, 0.082 * S, 0.010 * S, 0.010 * S, 0.004 * S, { upAxis: sgn > 0 ? '+x' : '-x' });
    const vent = makeMesh(`vac_exhaust_vent_${tag}`, ventGeo, matTrim);
    vent.position.set(sgn * (0.092 * S), 0.135 * S, 0.008 * S);
    leverOff.add(vent);
    ventGeo.dispose();
  }

  const matBadgeDecal = makeCanvasDecal('mat_vac_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CYCLO-PRO', w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('HEPA 13 · MAX', w * 0.5, h * 0.72, w - 34);
  }, { width: 256, height: 128, roughness: 0.28, metalness: 0.22 });
  mountSurfaceDecal('vac_front_badge', motorPod, matBadgeDecal, [0.105 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: leverOff
  });

  // Cyclonic Dustbin Canister Assembly
  const binBaseGeo = makeLatheProfile([
    [0, 0], [L.rBin * 1.04, 0], [L.rBin * 1.06, 0.022 * S], [L.rBin * 0.96, 0.036 * S], [0, 0.036 * S]
  ], 18);
  const binBase = makeMesh('vac_bin_base', binBaseGeo, matTrim);
  binBase.position.set(0, L.binBotY - 0.012 * S, 0.014 * S);
  leverOff.add(binBase);
  binBaseGeo.dispose();

  const cycloneGeo = makeLatheProfile([
    [0, 0], [L.rBin * 0.24, 0], [L.rBin * 0.36, L.binH * 0.38], [L.rBin * 0.62, L.binH * 0.62],
    [L.rBin * 0.66, L.binH * 0.92], [0, L.binH * 0.92]
  ], 16);
  const cycloneCore = markNamedPart(makeMesh('vac_cyclone_core', cycloneGeo, matCyclone));
  cycloneCore.position.set(0, L.binBotY + 0.018 * S, 0.014 * S);
  leverOff.add(cycloneCore);
  cycloneGeo.dispose();

  const finGeo = makeRoundedBox(0.012 * S, L.binH * 0.36, 0.024 * S, 0.004 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const fin = makeMesh(`vac_cyclone_vane_${i + 1}`, finGeo, matMetal);
    fin.position.set(Math.cos(a) * L.rBin * 0.48, L.binBotY + L.binH * 0.72, 0.014 * S + Math.sin(a) * L.rBin * 0.48);
    fin.rotation.y = -a;
    leverOff.add(fin);
  }
  finGeo.dispose();

  const binGlassGeo = makeLatheProfile([
    [0, 0], [L.rBin, 0], [L.rBin * 1.02, L.binH * 0.5], [L.rBin, L.binH], [0, L.binH]
  ], 20);
  const binGlass = markNamedPart(makeMesh('vac_dustbin_glass', binGlassGeo, matGlass, false));
  binGlass.position.set(0, L.binBotY + 0.014 * S, 0.014 * S);
  leverOff.add(binGlass);
  binGlassGeo.dispose();

  const binCapGeo = makeLatheProfile([
    [0, 0], [L.rBin * 1.05, 0], [L.rBin * 1.05, 0.032 * S], [L.rBin * 0.86, 0.056 * S], [L.rBin * 0.45, 0.064 * S], [0, 0.064 * S]
  ], 18);
  const binCap = markNamedPart(makeMesh('vac_bin_cap', binCapGeo, matBody));
  binCap.position.set(0, L.binBotY + L.binH + 0.006 * S, 0.014 * S);
  leverOff.add(binCap);
  binCapGeo.dispose();

  const binLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const binLatch = makeMesh('vac_bin_latch', binLatchGeo, matCyclone);
  binLatch.position.set(0, L.binBotY + L.binH + 0.038 * S, 0.014 * S + L.rBin * 0.96);
  leverOff.add(binLatch);
  binLatchGeo.dispose();

  const binHandleGeo = makeTaperedTube([
    [0, L.binBotY + L.binH - 0.012 * S, 0.014 * S + L.rBin * 0.92],
    [0, L.binBotY + L.binH - 0.035 * S, 0.014 * S + L.rBin + 0.042 * S],
    [0, L.binBotY + L.binH * 0.50, 0.014 * S + L.rBin + 0.046 * S],
    [0, L.binBotY + 0.048 * S, 0.014 * S + L.rBin + 0.036 * S],
    [0, L.binBotY + 0.028 * S, 0.014 * S + L.rBin * 0.92]
  ], 0.013 * S, 14, 10, { profile: 'd_trim', normalHint: [0, 0, 1] });
  const binHandle = makeMesh('vac_bin_handle', binHandleGeo, matTrim);
  leverOff.add(binHandle);
  binHandleGeo.dispose();

  // Rear Structural Spine & Extension Wand
  const wandLen = L.topLocalY - 0.14 * S;
  const wandGeo = makeLatheProfile([[0, 0], [L.rWand, 0], [L.rWand, wandLen], [0, wandLen]], 12);
  const wandMesh = markNamedPart(makeMesh('vac_spine_wand', wandGeo, matMetal));
  wandMesh.position.set(0, 0.035 * S, L.spineZ);
  leverOff.add(wandMesh);
  wandGeo.dispose();

  const collarGeo = makeRoundedBox(0.088 * S, 0.046 * S, 0.095 * S, 0.012 * S, 1, 2.5);
  for (const [ci, cy] of [[1, 0.23 * S], [2, L.binBotY + L.binH + 0.022 * S]]) {
    const col = makeMesh(`vac_spine_collar_${ci}`, collarGeo, matTrim);
    col.position.set(0, cy, L.spineZ + 0.032 * S);
    leverOff.add(col);
  }
  collarGeo.dispose();

  // Rear Cord-Wrap Hooks & Power Cord Loop (Back-3/4 Polish)
  const hookBotY = 0.25 * S;
  const hookTopY = Math.min(L.topLocalY - 0.22 * S, 0.72 * S);
  const hookPtsTop = [[0, hookTopY, L.spineZ - 0.012 * S], [0, hookTopY, L.spineZ - 0.048 * S], [0, hookTopY + 0.034 * S, L.spineZ - 0.052 * S]];
  const hookPtsBot = [[0, hookBotY, L.spineZ - 0.012 * S], [0, hookBotY, L.spineZ - 0.048 * S], [0, hookBotY - 0.034 * S, L.spineZ - 0.052 * S]];
  const hookTopGeo = makeTaperedTube(hookPtsTop, 0.008 * S, 8, 8);
  const hookBotGeo = makeTaperedTube(hookPtsBot, 0.008 * S, 8, 8);
  const hookTop = makeMesh('vac_cord_hook_top', hookTopGeo, matTrim);
  const hookBot = makeMesh('vac_cord_hook_bot', hookBotGeo, matTrim);
  leverOff.add(hookTop, hookBot);
  hookTopGeo.dispose(); hookBotGeo.dispose();

  const cordGeo = makeTaperedTube([
    [0.016 * S, hookTopY + 0.006 * S, L.spineZ - 0.036 * S],
    [0.026 * S, (hookTopY + hookBotY) * 0.5, L.spineZ - 0.042 * S],
    [0.016 * S, hookBotY - 0.006 * S, L.spineZ - 0.036 * S],
    [-0.016 * S, hookBotY - 0.006 * S, L.spineZ - 0.036 * S],
    [-0.026 * S, (hookTopY + hookBotY) * 0.5, L.spineZ - 0.042 * S],
    [-0.016 * S, hookTopY + 0.006 * S, L.spineZ - 0.036 * S]
  ], 0.0065 * S, 20, 8, { closed: true });
  const cordLoop = makeMesh('vac_power_cord_loop', cordGeo, matRubber);
  leverOff.add(cordLoop);
  cordGeo.dispose();

  // Ergonomic Top D-Handle, Rubber Grip & Power Ring Switch
  const handleBaseY = L.topLocalY - 0.145 * S;
  const handleNeckGeo = makeRoundedBox(0.058 * S, 0.072 * S, 0.068 * S, 0.014 * S, 2, 2.4);
  const handleNeck = makeMesh('vac_handle_neck', handleNeckGeo, matBody);
  handleNeck.position.set(0, handleBaseY, L.spineZ + 0.008 * S);
  leverOff.add(handleNeck);
  handleNeckGeo.dispose();

  const handleLoopGeo = makeTaperedTube([
    [0, handleBaseY + 0.024 * S, L.spineZ + 0.010 * S],
    [0, handleBaseY + 0.095 * S, L.spineZ + 0.026 * S],
    [0, L.topLocalY, L.spineZ + 0.072 * S],
    [0, L.topLocalY - 0.012 * S, L.spineZ + 0.125 * S],
    [0, handleBaseY + 0.048 * S, L.spineZ + 0.118 * S],
    [0, handleBaseY + 0.008 * S, L.spineZ + 0.036 * S]
  ], [0.018 * S, 0.020 * S, 0.021 * S, 0.019 * S, 0.016 * S, 0.015 * S], 18, 10);
  const handleLoop = markNamedPart(makeMesh('vac_handle_loop', handleLoopGeo, matBody));
  leverOff.add(handleLoop);
  handleLoopGeo.dispose();

  const gripSleeveGeo = makeTaperedTube([
    [0, handleBaseY + 0.098 * S, L.spineZ + 0.032 * S],
    [0, L.topLocalY + 0.002 * S, L.spineZ + 0.074 * S],
    [0, L.topLocalY - 0.010 * S, L.spineZ + 0.118 * S]
  ], 0.0235 * S, 10, 10);
  const gripSleeve = makeMesh('vac_handle_grip', gripSleeveGeo, matRubber);
  leverOff.add(gripSleeve);
  gripSleeveGeo.dispose();

  const powerBtnGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.012 * S], [0, 0.012 * S]], 12);
  const powerBtn = markNamedPart(makeMesh('vac_power_button', powerBtnGeo, matGlow, false));
  powerBtn.rotation.x = Math.PI * 0.42;
  powerBtn.position.set(0, handleBaseY + 0.020 * S, L.spineZ + 0.044 * S);
  leverOff.add(powerBtn);
  powerBtnGeo.dispose();

  // Optional Structure Kit: Coiled Side Hose & Crevice Tool Caddy
  if (hasHoseKit) {
    const hosePts = [
      [0.084 * S, 0.115 * S, -0.024 * S],
      [0.128 * S, 0.165 * S, -0.046 * S],
      [0.132 * S, 0.340 * S, -0.056 * S],
      [0.118 * S, 0.515 * S, -0.052 * S],
      [0.058 * S, 0.560 * S, L.spineZ + 0.012 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, L.rHose, 20, 10);
    const flexHose = markNamedPart(makeMesh('vac_flex_hose', hoseGeo, matRubber));
    leverOff.add(flexHose);
    hoseGeo.dispose();

    const cuffGeo = makeLatheProfile([[0, -0.020 * S], [L.rHose * 1.24, -0.020 * S], [L.rHose * 1.24, 0.020 * S], [0, 0.020 * S]], 10);
    const hoseCuffBot = makeMesh('vac_hose_cuff_bot', cuffGeo, matTrim);
    hoseCuffBot.position.set(0.088 * S, 0.118 * S, -0.026 * S);
    hoseCuffBot.rotation.z = -0.75;
    const hoseCuffTop = makeMesh('vac_hose_cuff_top', cuffGeo, matTrim);
    hoseCuffTop.position.set(0.068 * S, 0.552 * S, L.spineZ + 0.004 * S);
    hoseCuffTop.rotation.z = 1.05;
    leverOff.add(hoseCuffBot, hoseCuffTop);
    cuffGeo.dispose();

    const clipGeo = makeRoundedBox(0.052 * S, 0.036 * S, 0.044 * S, 0.008 * S, 1, 2.6);
    const toolClip = makeMesh('vac_tool_clip', clipGeo, matTrim);
    toolClip.position.set(-0.072 * S, 0.39 * S, L.spineZ + 0.008 * S);
    leverOff.add(toolClip);
    clipGeo.dispose();

    const creviceGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.016 * S, 0.095 * S], [0.008 * S, 0.215 * S], [0, 0.215 * S]
    ], 10, [0.65, 1.0, 1.25]);
    const creviceTool = markNamedPart(makeMesh('vac_crevice_tool', creviceGeo, matCyclone));
    creviceTool.position.set(-0.092 * S, 0.29 * S, L.spineZ + 0.008 * S);
    leverOff.add(creviceTool);
    creviceGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('slot_1', leverOff, [-0.092 * S, 0.39 * S, L.spineZ + 0.008 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('top_stack', leverOff, [0, L.binBotY + L.binH + 0.068 * S, 0.014 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(floorheadMeshes, {
    name: 'col_vac_floorhead',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOff, {
    name: 'col_vac_body',
    type: 'box',
    parentNode: leverOff,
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