// Asset: broken_healing_drone | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Grounded crash-damaged medical drone with hollow openable med-bay hatch, sputtering core, and drooped starboard rotor boom.

export const meta = {
  id: 'broken_healing_drone',
  name: 'Broken Healing Drone',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'salvage_prop', 'customizable_colorway'],
  sceneTags: ['sci-fi', 'medical', 'drone', 'broken', 'debris', 'healing', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollowed upper med-bay for salvageable healing core or pickup',
    top_stack: 'Top center of hinged med-bay hatch for stacking tools or small props',
    slot_1: 'Snapped starboard boom joint for spark or smoke status VFX attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'field_medic',
      options: ['field_medic', 'hazard_rescue', 'cyber_clinic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hullWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.96,
      step: 0.04
    },
    hasDebrisFragments: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Field Medic Wreck',
      values: { colorway: 'field_medic', accentColor: '', hullWidth: 0.78, hasDebrisFragments: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stripped Clinic Drone',
      values: { colorway: 'cyber_clinic', accentColor: '', hullWidth: 0.62, hasDebrisFragments: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Rescue Salvage',
      values: { colorway: 'hazard_rescue', accentColor: '', hullWidth: 0.96, hasDebrisFragments: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Distress Beacon',
      values: { colorway: 'cyber_clinic', accentColor: '#00E5FF', hullWidth: 0.82, hasDebrisFragments: true, openAmount: 0.65, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Clean Chassis',
      values: { colorway: 'hazard_rescue', accentColor: '#FF9E2C', hullWidth: 0.90, hasDebrisFragments: false, openAmount: 0.50, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'portable_medkit_crate',
    'damaged_battery_cell',
    'field_repair_terminal',
    'crashed_supply_pod'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['field_medic', 'hazard_rescue', 'cyber_clinic'], 'field_medic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hullWidth = clamp(options.hullWidth, 0.62, 0.96, 0.78);
  const hasDebrisFragments = options.hasDebrisFragments !== undefined ? Boolean(options.hasDebrisFragments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, hullWidth, hasDebrisFragments, openAmount, nightMode, scale: scaleVal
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
    field_medic:   { shell: '#E9EEF2', trim: '#C93B4B', frame: '#3A414A', brass: '#D4A24C', rubber: '#2B3038', glass: '#8FD3F4', core: '#00E5FF' },
    hazard_rescue: { shell: '#E8B84B', trim: '#D14B36', frame: '#343A42', brass: '#B8C4D0', rubber: '#262A30', glass: '#7EC8E3', core: '#FF9E2C' },
    cyber_clinic:  { shell: '#D9ECEB', trim: '#2F6FD6', frame: '#323A46', brass: '#D4A24C', rubber: '#242933', glass: '#8FD3F4', core: '#3BF0A8' }
  };
  const pal = PALETTES[colorway] || PALETTES.field_medic;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const hullW = hullWidth * S;
  const hullH = 0.28 * S;
  const hullD = 0.66 * S;
  const skidH = 0.095 * S;
  const hullBaseY = skidH;
  const hullCenterY = hullBaseY + hullH * 0.5;
  const hullTopY = hullBaseY + hullH;
  const bayW = hullW * 0.76;
  const bayD = hullD * 0.62;
  const lidH = 0.056 * S;
  const lidHingeY = hullTopY - 0.004 * S;
  const lidHingeZ = -bayD * 0.5;
  const coreY = hullBaseY + hullH * 0.58;
  const armSpan = 0.28 * S;
  const rRotor = 0.145 * S;
  const rotorLX = hullW * 0.5 + armSpan;
  const rotorLY = hullCenterY + 0.065 * S;
  const rotorLZ = 0.02 * S;
  const brokenJointX = -hullW * 0.5 - 0.055 * S;
  const brokenJointY = hullCenterY + 0.035 * S;
  const brokenJointZ = 0.02 * S;
  const rCanister = 0.052 * S;
  const rLens = 0.056 * S;
  const smoothVal = Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.35));

  const L = strictLayout({
    S, hullW, hullH, hullD, skidH, hullBaseY, hullCenterY, hullTopY,
    bayW, bayD, lidH, lidHingeY, lidHingeZ, coreY, armSpan, rRotor,
    rotorLX, rotorLY, rotorLZ, brokenJointX, brokenJointY, brokenJointZ,
    rCanister, rLens, smoothVal, hasDebrisFragments
  });

  const matShell = makeMat('mat_drone_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_drone_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.08, weathering: 'subtle'
  });
  const matFrame = makeMat('mat_drone_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matBrass = makeMat('mat_drone_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_drone_rotor', 'metal_hardware', {
    color: '#464F5B', roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_drone_rubber', 'cloth_accent', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_drone_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.18,
    transparent: true, opacity: 0.56, depthWrite: false
  });
  const matCore = makeMat('mat_drone_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.12,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMedDecal = makeCanvasDecal('mat_drone_med_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.roundRect(12, 12, w - 24, h - 24, 24);
    ctx2d.fill();
    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w * 0.5 - 18, 42, 36, 108);
    ctx2d.fillRect(w * 0.5 - 54, 78, 108, 36);
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MED-04', w * 0.5, h - 34, w - 52);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.05 });

  const matHudDecal = makeCanvasDecal('mat_drone_hud_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#111922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF5252';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ERR // 404', w * 0.5, 56, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('HEAL CORE LOW', w * 0.5, 92, w - 36);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(28, 18);
    ctx2d.lineTo(118, 66);
    ctx2d.lineTo(164, 110);
    ctx2d.moveTo(118, 66);
    ctx2d.lineTo(222, 42);
    ctx2d.stroke();
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.1, transparent: false,
    dayEmissive: '#0B2D38', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00B8D4', nightEmissiveIntensity: 0.85
  });

  const matHazardDecal = makeCanvasDecal('mat_drone_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B84B';
    for (let i = -h; i < w + h; i += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 18, 0);
      ctx2d.lineTo(i - h + 18, h);
      ctx2d.lineTo(i - h, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(28, 22, w - 56, h - 44);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.62, w - 72);
  }, { width: 256, height: 96, roughness: 0.44, metalness: 0.08 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.field_medic;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_drone_shell) matByName.mat_drone_shell.color.set(p.shell);
    if (matByName.mat_drone_trim) matByName.mat_drone_trim.color.set(p.trim);
    if (matByName.mat_drone_frame) matByName.mat_drone_frame.color.set(p.frame);
    if (matByName.mat_drone_brass) matByName.mat_drone_brass.color.set(p.brass);
    if (matByName.mat_drone_rubber) matByName.mat_drone_rubber.color.set(p.rubber);
    if (matByName.mat_drone_glass) matByName.mat_drone_glass.color.set(p.glass);
    if (matByName.mat_drone_core) {
      matByName.mat_drone_core.color.set(cHex);
      setDayEmissive(matByName.mat_drone_core, cHex, 0.28);
      setNightEmissive(matByName.mat_drone_core, cHex, 1.45);
    }
    if (matByName.mat_drone_hud_decal) {
      setDayEmissive(matByName.mat_drone_hud_decal, '#0B2D38', 0.35);
      setNightEmissive(matByName.mat_drone_hud_decal, cHex, 0.85);
    }
  });

  // --- Primary Hull: Hollowed Med-Bay Chassis ---
  const hullGeo = makeRecessedPanel(L.hullW, L.hullH, L.hullD, 0.068 * S, L.hullH * 0.64, 0.022 * S, { upAxis: '+y' });
  const hullMesh = markNamedPart(makeMesh('drone_hull_body', hullGeo, matShell));
  hullMesh.position.set(0, L.hullCenterY, 0);
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const lowerBellyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.88, 0.064 * S, L.hullD * 0.88, 0.020 * S, 2, L.smoothVal, 1.08));
  const lowerBelly = markNamedPart(makeMesh('drone_lower_belly', lowerBellyGeo, matFrame));
  lowerBelly.position.set(0, L.hullBaseY + 0.022 * S, 0);
  animGroup.add(lowerBelly);
  lowerBellyGeo.dispose();

  const sideStripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.052 * S, L.hullD * 0.76, 0.008 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const stripe = makeMesh(`drone_side_stripe_${sx > 0 ? 'l' : 'r'}`, sideStripeGeo, matTrim);
    stripe.position.set(sx * (L.hullW * 0.5 + 0.006 * S), L.hullCenterY + 0.018 * S, 0);
    animGroup.add(stripe);
  }
  sideStripeGeo.dispose();

  // --- Landing Skids (Left intact, Right bent outward; both grounded at y = 0) ---
  const skidRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.032 * S, L.hullD * 0.86, 0.012 * S, 2, 2.5));
  const padGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.11 * S, 0.007 * S, 1, 2.4);

  const skidL = markNamedPart(makeMesh('drone_skid_l', skidRailGeo, matFrame));
  skidL.position.set(L.hullW * 0.36, 0.016 * S, 0);
  animGroup.add(skidL);

  const skidR = markNamedPart(makeMesh('drone_skid_r_bent', skidRailGeo, matFrame));
  skidR.position.set(-L.hullW * 0.42, 0.016 * S, 0.025 * S);
  skidR.rotation.y = 0.14;
  animGroup.add(skidR);
  skidRailGeo.dispose();

  for (const sz of [-1, 1]) {
    const padL = makeMesh(`drone_skid_pad_l_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
    padL.position.set(L.hullW * 0.36, 0.009 * S, sz * L.hullD * 0.34);
    animGroup.add(padL);

    const padR = makeMesh(`drone_skid_pad_r_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
    padR.position.set(-L.hullW * 0.42 + sz * 0.03 * S, 0.009 * S, 0.025 * S + sz * L.hullD * 0.34);
    padR.rotation.y = 0.14;
    animGroup.add(padR);

    makeStrutBetween(
      `drone_skid_strut_l_${sz > 0 ? 'f' : 'b'}`,
      [L.hullW * 0.28, L.hullBaseY + 0.03 * S, sz * L.hullD * 0.26],
      [L.hullW * 0.36, 0.022 * S, sz * L.hullD * 0.28],
      0.016 * S, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `drone_skid_strut_r_${sz > 0 ? 'f' : 'b'}`,
      [-L.hullW * 0.28, L.hullBaseY + 0.03 * S, sz * L.hullD * 0.26],
      [-L.hullW * 0.42 + sz * 0.024 * S, 0.022 * S, 0.025 * S + sz * L.hullD * 0.28],
      0.016 * S, matFrame, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
  }
  padGeo.dispose();

  // --- Front Optical Visor Bay (+Z) ---
  const visorFrameGeo = makeRecessedPanel(L.hullW * 0.62, L.hullH * 0.56, 0.075 * S, 0.024 * S, 0.045 * S, 0.010 * S, { upAxis: '+z' });
  const visorFrame = markNamedPart(makeMesh('drone_visor_frame', visorFrameGeo, matFrame));
  visorFrame.position.set(0, L.hullCenterY - 0.006 * S, L.hullD * 0.5 + 0.016 * S);
  animGroup.add(visorFrame);
  visorFrameGeo.dispose();

  mountSurfaceDecal('drone_front_hud_screen', visorFrame, matHudDecal, [L.hullW * 0.48, L.hullH * 0.36], {
    face: '+z', insideRecess: true, recessDepth: 0.036 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const visorGlassGeo = makeRoundedBox(L.hullW * 0.55, L.hullH * 0.44, 0.014 * S, 0.005 * S, 1, 2.4);
  const visorGlass = makeMesh('drone_visor_glass', visorGlassGeo, matGlass, false);
  visorGlass.position.set(0, L.hullCenterY - 0.006 * S, L.hullD * 0.5 + 0.044 * S);
  animGroup.add(visorGlass);
  visorGlassGeo.dispose();

  // Asymmetric front medical scanner lens (+X side of visor)
  const lensBezelGeo = makeLatheProfile(
    [[0, 0], [L.rLens, 0], [L.rLens * 1.06, 0.012 * S], [L.rLens * 0.88, 0.032 * S], [0, 0.032 * S]],
    14, null, 35
  );
  const lensBezel = markNamedPart(makeMesh('drone_optic_bezel', lensBezelGeo, matBrass));
  lensBezel.rotation.x = Math.PI * 0.5;
  lensBezel.position.set(L.hullW * 0.24, L.hullCenterY + 0.015 * S, L.hullD * 0.5 + 0.028 * S);
  animGroup.add(lensBezel);
  lensBezelGeo.dispose();

  const lensCoreGeo = new THREE.SphereGeometry(L.rLens * 0.62, 12, 10);
  const lensCore = makeMesh('drone_optic_glow', lensCoreGeo, matCore, false);
  lensCore.scale.set(1, 1, 0.52);
  lensCore.position.set(L.hullW * 0.24, L.hullCenterY + 0.015 * S, L.hullD * 0.5 + 0.056 * S);
  animGroup.add(lensCore);
  lensCoreGeo.dispose();

  // Front rubber bumper bar
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hullW * 0.72, 0.036 * S, 0.048 * S, 0.012 * S, 2, 2.4));
  const frontBumper = makeMesh('drone_front_bumper', bumperGeo, matRubber);
  frontBumper.position.set(0, L.hullBaseY + 0.026 * S, L.hullD * 0.5 + 0.018 * S);
  animGroup.add(frontBumper);
  bumperGeo.dispose();

  // --- Rear Coolant Canisters & Exhaust Vent (-Z for back_34 detail) ---
  const rearVentGeo = makeRecessedPanel(L.hullW * 0.54, L.hullH * 0.50, 0.056 * S, 0.022 * S, 0.032 * S, 0.008 * S, { upAxis: '-z' });
  const rearVent = markNamedPart(makeMesh('drone_rear_vent', rearVentGeo, matFrame));
  rearVent.position.set(0, L.hullCenterY, -L.hullD * 0.5 - 0.012 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  mountSurfaceDecal('drone_rear_hazard_decal', rearVent, matHazardDecal, [L.hullW * 0.42, L.hullH * 0.24], {
    face: '-z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.003 * S, parent: animGroup
  });

  const canisterGeo = makeLatheProfile(
    [
      [0, 0], [L.rCanister * 0.85, 0], [L.rCanister, 0.016 * S],
      [L.rCanister, 0.155 * S], [L.rCanister * 0.76, 0.178 * S],
      [L.rCanister * 0.42, 0.184 * S], [L.rCanister * 0.42, 0.205 * S], [0, 0.205 * S]
    ],
    14, null, 35
  );
  const canCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCanister * 2.1, 0.026 * S, L.rCanister * 1.4, 0.006 * S, 1, 2.4));
  for (const [ci, sx] of [[1, 1], [2, -1]]) {
    const can = makeMesh(`drone_rear_canister_${ci}`, canisterGeo, sx > 0 ? matShell : matTrim);
    can.position.set(sx * L.hullW * 0.34, L.hullBaseY + 0.035 * S, -L.hullD * 0.5 - L.rCanister * 0.72);
    if (sx < 0) can.rotation.z = 0.08;
    animGroup.add(can);

    const clampBand = makeMesh(`drone_canister_clamp_${ci}`, canCapGeo, matBrass);
    clampBand.position.set(sx * L.hullW * 0.34, L.hullCenterY, -L.hullD * 0.5 - L.rCanister * 0.52);
    animGroup.add(clampBand);
  }
  canisterGeo.dispose();
  canCapGeo.dispose();

  // --- Interior Hollowed Med-Bay: Sputtering Healing Core (core_pivot) ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 1.1 }
  }));

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const coreCrystal = makeMesh('drone_heal_core_crystal', coreCrystalGeo, matCore, false);
  coreCrystal.scale.set(1.0, 1.28, 1.0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreRingGeo = new THREE.TorusGeometry(0.088 * S, 0.011 * S, 8, 16);
  const coreRing = makeMesh('drone_heal_core_ring', coreRingGeo, matBrass);
  coreRing.rotation.x = Math.PI * 0.5;
  corePivot.add(coreRing);
  coreRingGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.095 * S, L.bayD * 0.72, 0.006 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const fin = makeMesh(`drone_bay_heatsink_${sx > 0 ? 'l' : 'r'}`, finGeo, matBrass);
    fin.position.set(sx * (L.bayW * 0.36), L.coreY - 0.015 * S, 0);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // --- Top Hinged Med-Bay Hatch (lid_pivot at upper-rear rim) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.05 * S, L.lidH, L.bayD + 0.05 * S, 0.018 * S, 2, L.smoothVal, 0.92));
  const lidMesh = markNamedPart(makeMesh('drone_med_hatch_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.84, 0.016 * S, 0.044 * S, 0.005 * S, 1, 2.4));
  const lidLatch = makeMesh('drone_hatch_latch', lidTrimGeo, matTrim);
  lidLatch.position.set(0, L.lidH * 0.55, L.bayD + 0.026 * S);
  lidOffset.add(lidLatch);
  lidTrimGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.052 * S, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`drone_hatch_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matBrass);
    knuckle.position.set(sx * L.bayW * 0.34, 0.004 * S, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  // Asymmetric top telemetry antenna on hatch (+X rear corner)
  const antBaseGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.018 * S, 0.026 * S], [0, 0.026 * S]], 10, null, 35);
  const antBase = makeMesh('drone_antenna_base', antBaseGeo, matFrame);
  antBase.position.set(L.bayW * 0.32, L.lidH - 0.004 * S, 0.06 * S);
  lidOffset.add(antBase);
  antBaseGeo.dispose();

  const antWhipGeo = makeTaperedTube(
    [[0, 0, 0], [0.015 * S, 0.08 * S, -0.01 * S], [0.045 * S, 0.145 * S, -0.025 * S]],
    [0.008 * S, 0.006 * S, 0.004 * S], 8, 8
  );
  const antWhip = makeMesh('drone_antenna_whip_bent', antWhipGeo, matBrass);
  antWhip.position.set(L.bayW * 0.32, L.lidH + 0.018 * S, 0.06 * S);
  lidOffset.add(antWhip);
  antWhipGeo.dispose();

  mountSurfaceDecal('drone_top_med_badge', lidMesh, matMedDecal, [0.22 * S, 0.22 * S], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  // --- Left Intact Ducted Rotor Boom (+X) ---
  makeStrutBetween(
    'drone_boom_l',
    [L.hullW * 0.44, L.hullCenterY + 0.03 * S, L.rotorLZ],
    [L.rotorLX - L.rRotor * 0.72, L.rotorLY - 0.01 * S, L.rotorLZ],
    [0.032 * S, 0.024 * S], matFrame, { embed: 0.018 * S, radialSeg: 10, parent: animGroup }
  );

  const ductPts = [];
  const ductSegs = 20;
  for (let i = 0; i <= ductSegs; i++) {
    const a = (i / ductSegs) * Math.PI * 2;
    ductPts.push([Math.cos(a) * L.rRotor, 0, Math.sin(a) * L.rRotor]);
  }
  const ductGeo = makeTaperedTube(ductPts, 0.022 * S, ductSegs, 10, { closed: true, profile: 'rect', aspect: 1.6 });
  const ductL = markNamedPart(makeMesh('drone_rotor_duct_l', ductGeo, matShell));
  ductL.position.set(L.rotorLX, L.rotorLY, L.rotorLZ);
  animGroup.add(ductL);

  const ductTrimRingGeo = new THREE.TorusGeometry(L.rRotor, 0.009 * S, 8, 20);
  const ductTrimL = makeMesh('drone_rotor_trim_l', ductTrimRingGeo, matTrim);
  ductTrimL.rotation.x = Math.PI * 0.5;
  ductTrimL.position.set(L.rotorLX, L.rotorLY + 0.028 * S, L.rotorLZ);
  animGroup.add(ductTrimL);

  const rotorLPivot = markNamedPart(mountPivotAtLocal('rotor_l_pivot', animGroup, [L.rotorLX, L.rotorLY, L.rotorLZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y' }
  }));

  const rotorHubGeo = makeLatheProfile(
    [[0, -0.025 * S], [0.034 * S, -0.025 * S], [0.038 * S, 0.018 * S], [0.022 * S, 0.034 * S], [0, 0.034 * S]],
    12, null, 35
  );
  const rotorHubL = makeMesh('drone_rotor_hub_l', rotorHubGeo, matBrass);
  rotorLPivot.add(rotorHubL);

  const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.014 * S], [L.rRotor * 0.84, -0.018 * S], [L.rRotor * 0.88, 0.006 * S], [0, 0.014 * S]],
    0.008 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  for (let bi = 0; bi < 3; bi++) {
    const blade = makeMesh(`drone_rotor_blade_l_${bi + 1}`, bladeGeo, matRotor);
    blade.rotation.y = (bi * Math.PI * 2) / 3;
    blade.rotation.x = 0.14;
    rotorLPivot.add(blade);
  }

  // --- Right Snapped & Drooping Rotor Boom (-X) ---
  const stubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.056 * S, 0.064 * S, 0.012 * S, 1, 2.5));
  const stubR = makeMesh('drone_boom_stub_r', stubGeo, matFrame);
  stubR.position.set(-L.hullW * 0.5 - 0.015 * S, L.brokenJointY, L.brokenJointZ);
  animGroup.add(stubR);
  stubGeo.dispose();

  const brokenArmPivot = markNamedPart(mountPivotAtLocal('broken_arm_pivot', animGroup, [L.brokenJointX, L.brokenJointY, L.brokenJointZ], {
    role: 'broken_boom',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 25] }
  }));
  const brokenArmOffset = makeOffsetGroup(brokenArmPivot, 'broken_arm_offset', { rot: [0.08, -0.12, -0.44] });

  makeStrutBetween(
    'drone_boom_r_snapped',
    [0.01 * S, 0, 0],
    [-L.armSpan * 0.78, -0.01 * S, 0],
    [0.028 * S, 0.022 * S], matFrame, { embed: 0.014 * S, radialSeg: 10, parent: brokenArmOffset }
  );

  // Cracked open-arc shroud on snapped right boom
  const brokenDuctPts = [];
  const brokenSegs = 15;
  for (let i = 0; i <= brokenSegs; i++) {
    const a = 0.35 + (i / brokenSegs) * Math.PI * 1.48;
    brokenDuctPts.push([-L.armSpan * 0.92 + Math.cos(a) * L.rRotor, -0.01 * S, Math.sin(a) * L.rRotor]);
  }
  const brokenDuctGeo = makeTaperedTube(brokenDuctPts, 0.021 * S, brokenSegs, 10, { closed: false, profile: 'rect', aspect: 1.55 });
  const brokenDuctR = markNamedPart(makeMesh('drone_rotor_duct_r_cracked', brokenDuctGeo, matShell));
  brokenArmOffset.add(brokenDuctR);
  brokenDuctGeo.dispose();

  const rotorHubR = makeMesh('drone_rotor_hub_r_jammed', rotorHubGeo, matBrass);
  rotorHubR.position.set(-L.armSpan * 0.92, -0.01 * S, 0);
  brokenArmOffset.add(rotorHubR);

  for (let bi = 0; bi < 2; bi++) {
    const bBlade = makeMesh(`drone_rotor_blade_r_bent_${bi + 1}`, bladeGeo, matRotor);
    bBlade.position.set(-L.armSpan * 0.92, -0.005 * S, 0);
    bBlade.rotation.y = bi * 2.25 + 0.4;
    bBlade.rotation.z = bi === 0 ? 0.28 : -0.18;
    brokenArmOffset.add(bBlade);
  }
  ductGeo.dispose();
  ductTrimRingGeo.dispose();
  rotorHubGeo.dispose();
  bladeGeo.dispose();

  // Exposed frayed copper & cyan power cables bridging snapped joint
  const wire1Geo = makeTaperedTube(
    [[0.02 * S, 0.01 * S, 0.018 * S], [-0.025 * S, -0.045 * S, 0.042 * S], [-0.075 * S, -0.025 * S, 0.015 * S]],
    0.008 * S, 10, 8
  );
  const wire1 = makeMesh('drone_exposed_wire_copper', wire1Geo, matBrass);
  wire1.position.set(L.brokenJointX, L.brokenJointY, L.brokenJointZ);
  animGroup.add(wire1);
  wire1Geo.dispose();

  const wire2Geo = makeTaperedTube(
    [[0.02 * S, -0.01 * S, -0.015 * S], [-0.03 * S, -0.058 * S, -0.032 * S], [-0.08 * S, -0.018 * S, -0.012 * S]],
    0.007 * S, 10, 8
  );
  const wire2 = makeMesh('drone_exposed_wire_core', wire2Geo, matCore, false);
  wire2.position.set(L.brokenJointX, L.brokenJointY, L.brokenJointZ);
  animGroup.add(wire2);
  wire2Geo.dispose();

  // Chunky 1.5x vinyl-style hull rivets
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const rv = makeMesh(`drone_hull_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * (L.hullW * 0.44), L.hullTopY - 0.002 * S, sz * (L.hullD * 0.43));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // --- Optional Ground Debris Fragments (Structure Knob, Grounded at y >= 0) ---
  if (L.hasDebrisFragments) {
    const shardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.08 * S, -0.045 * S], [0.09 * S, -0.032 * S], [0.065 * S, 0.052 * S], [-0.055 * S, 0.038 * S]],
      0.016 * S, 0.004 * S, { axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    const shard1 = markNamedPart(makeMesh('drone_debris_shroud_shard', shardGeo, matShell));
    shard1.position.set(-L.hullW * 0.56, 0.008 * S, L.hullD * 0.58);
    shard1.rotation.y = 0.45 + (rand() - 0.5) * 0.08;
    animGroup.add(shard1);

    const shard2 = makeMesh('drone_debris_trim_plate', shardGeo, matTrim);
    shard2.scale.set(0.75, 1, 0.72);
    shard2.position.set(L.hullW * 0.52, 0.008 * S, L.hullD * 0.54);
    shard2.rotation.y = -0.62 + (rand() - 0.5) * 0.08;
    animGroup.add(shard2);
    shardGeo.dispose();

    const looseBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.06 * S, -0.014 * S], [0.08 * S, -0.018 * S], [0.085 * S, 0.008 * S], [-0.06 * S, 0.014 * S]],
      0.009 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
    ));
    const looseBlade = makeMesh('drone_debris_loose_blade', looseBladeGeo, matRotor);
    looseBlade.position.set(-L.hullW * 0.16, 0.005 * S, L.hullD * 0.68);
    looseBlade.rotation.y = 0.28;
    animGroup.add(looseBlade);
    looseBladeGeo.dispose();

    const fallenCanGeo = makeLatheProfile(
      [[0, 0], [0.038 * S, 0], [0.042 * S, 0.014 * S], [0.042 * S, 0.125 * S], [0.032 * S, 0.140 * S], [0, 0.140 * S]],
      12, null, 35
    );
    const fallenCan = makeMesh('drone_debris_med_cell', fallenCanGeo, matCore, false);
    fallenCan.rotation.z = Math.PI * 0.5;
    fallenCan.rotation.y = 0.55;
    fallenCan.position.set(L.hullW * 0.42, 0.042 * S, -L.hullD * 0.56);
    animGroup.add(fallenCan);
    fallenCanGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', animGroup, [0, L.coreY, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', brokenArmPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider([hullMesh, lowerBelly, visorFrame, rearVent], {
    name: 'col_drone_hull',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(brokenArmOffset, {
    name: 'col_drone_broken_arm',
    type: 'box',
    parentNode: brokenArmOffset,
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