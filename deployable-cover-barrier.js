// Asset: deployable_cover_barrier | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Tactical unfolding ballistic cover barrier with hinged wings, telescoping pistons & retractable energy visor.

export const meta = {
  id: 'deployable_cover_barrier',
  name: 'Deployable Cover Barrier',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_cover', 'kinetic_mechanism', 'customizable_colorway'],
  sceneTags: ['tactical', 'barrier', 'cover', 'deployable', 'shield', 'scifi', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top armor rail for mounting beacons, sensors, or small tactical props',
    interior_socket: 'Rear tactical bay behind shield for ammo packs, medkits, or status VFX',
    slot_1: 'Left rear utility mount for compact gear or pickups',
    slot_2: 'Right rear utility mount for compact gear or pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_slate',
      options: ['tactical_slate', 'hazard_amber', 'aegis_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 1.00,
      max: 1.60,
      step: 0.05
    },
    hasEnergyShield: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 0.85,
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Slate Barrier',
      values: { colorway: 'tactical_slate', accentColor: '', barrierWidth: 1.28, hasEnergyShield: true, deployAmount: 0.85, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Compact Case',
      values: { colorway: 'tactical_slate', accentColor: '', barrierWidth: 1.00, hasEnergyShield: false, deployAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Wide Bunker Wall',
      values: { colorway: 'hazard_amber', accentColor: '', barrierWidth: 1.60, hasEnergyShield: true, deployAmount: 1.0, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Aegis Shield',
      values: { colorway: 'aegis_white', accentColor: '#00E5FF', barrierWidth: 1.35, hasEnergyShield: true, deployAmount: 0.90, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armor-Only Hazard Barricade',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', barrierWidth: 1.45, hasEnergyShield: false, deployAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_ammo_crate',
    'portable_turret_beacon',
    'field_medkit_case',
    'laser_tripwire_pylon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, buildTelescopingPiston,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_slate', 'hazard_amber', 'aegis_white'], 'tactical_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.00, 1.60, 1.28);
  const hasEnergyShield = options.hasEnergyShield !== undefined ? Boolean(options.hasEnergyShield) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.85);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, hasEnergyShield, deployAmount, nightMode, scale: scaleVal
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
    tactical_slate: {
      armor: '#525C68',
      frame: '#333A44',
      rubber: '#262A30',
      metal: '#A6B2C0',
      accent: '#E29A2B',
      core: '#00E5FF',
      glass: '#62DCFF'
    },
    hazard_amber: {
      armor: '#D6952E',
      frame: '#383C42',
      rubber: '#24272B',
      metal: '#B0BAC4',
      accent: '#2B2F36',
      core: '#FF9E2C',
      glass: '#FFB85C'
    },
    aegis_white: {
      armor: '#D9E1E8',
      frame: '#3D4856',
      rubber: '#2B313A',
      metal: '#B8C4D0',
      accent: '#2F6FD6',
      core: '#00E5FF',
      glass: '#7CE4FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_slate;
  const coreHex = resolveHex(accentColor, pal.core);
  const glassHex = resolveHex(accentColor, pal.glass);

  const S = scaleVal;
  const baseW = barrierWidth * S;
  const centerW = baseW * 0.58;
  const wingW = baseW * 0.28;
  const footH = 0.062 * S;
  const chassisH = 0.22 * S;
  const baseD = 0.44 * S;
  const wallH = 0.84 * S;
  const wallD = 0.145 * S;
  const wallZ = 0.065 * S;
  const chassisTopY = footH + chassisH;
  const wallCenterY = chassisTopY + wallH * 0.5 - 0.015 * S;
  const wallTopY = wallCenterY + wallH * 0.5;
  const wingH = 0.76 * S;
  const wingD = 0.095 * S;
  const wingCenterY = chassisTopY + wingH * 0.5 + 0.015 * S;
  const wingHingeX = centerW * 0.5 + 0.018 * S;
  const wingHingeZ = wallZ - wallD * 0.22;
  const wingFoldRad = (1.0 - deployAmount) * 1.12 + 0.22;
  const visorH = 0.27 * S;
  const visorSlideMax = 0.24 * S;
  const visorRaiseY = deployAmount * visorSlideMax;
  const leverAngle = -deployAmount * 0.62;
  const smoothness = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.7, 2.45) : 2.45;
  const rRivet = 0.011 * S;
  const rPin = 0.018 * S;
  const rPistonCyl = 0.022 * S;
  const rPistonRod = 0.013 * S;

  const L = strictLayout({
    S, baseW, centerW, wingW, footH, chassisH, baseD, wallH, wallD, wallZ,
    chassisTopY, wallCenterY, wallTopY, wingH, wingD, wingCenterY,
    wingHingeX, wingHingeZ, wingFoldRad, visorH, visorSlideMax, visorRaiseY,
    leverAngle, smoothness, rRivet, rPin, rPistonCyl, rPistonRod, hasEnergyShield
  });

  const matArmor = makeMat('mat_barrier_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.46,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_barrier_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.62,
    metalness: 0.22,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_barrier_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_barrier_chrome', 'metal_hardware', {
    color: '#D6E0EA',
    roughness: 0.16,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matAccent = makeMat('mat_barrier_accent', 'cloth_accent', {
    color: pal.accent,
    roughness: 0.42,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_barrier_energy_glass', 'glass_clear', {
    color: glassHex,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.40,
    side: THREE.FrontSide,
    depthWrite: false,
    emissive: glassHex,
    emissiveIntensity: nightMode ? 0.65 : 0.16,
    dayEmissive: glassHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: glassHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });
  const matCore = makeMat('mat_barrier_core', 'emissive_core', {
    color: coreHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: coreHex,
    emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: coreHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: coreHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_slate;
    const cHex = rHex(applied.accentColor, p.core);
    const gHex = rHex(applied.accentColor, p.glass);
    if (matByName.mat_barrier_armor) matByName.mat_barrier_armor.color.set(p.armor);
    if (matByName.mat_barrier_frame) matByName.mat_barrier_frame.color.set(p.frame);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_metal) matByName.mat_barrier_metal.color.set(p.metal);
    if (matByName.mat_barrier_accent) matByName.mat_barrier_accent.color.set(p.accent);
    if (matByName.mat_barrier_core) {
      matByName.mat_barrier_core.color.set(cHex);
      setDayEmissive(matByName.mat_barrier_core, cHex, 0.28);
      setNightEmissive(matByName.mat_barrier_core, cHex, 1.45);
    }
    if (matByName.mat_barrier_energy_glass) {
      matByName.mat_barrier_energy_glass.color.set(gHex);
      setDayEmissive(matByName.mat_barrier_energy_glass, gHex, 0.16);
      setNightEmissive(matByName.mat_barrier_energy_glass, gHex, 0.65);
    }
  });

  // 1. Primary Grounded Base Chassis & Rubber Anchor Skids
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.footH, L.baseD + 0.08 * S, 0.014 * S, 2, L.smoothness));
  const outriggerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH * 0.85, 0.16 * S, 0.012 * S, 2, L.smoothness));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const skid = markNamedPart(makeMesh(`base_skid_${tag}`, skidGeo, matRubber));
    skid.position.set(sx * (L.centerW * 0.42), L.footH * 0.5, -0.02 * S);
    animGroup.add(skid);

    const rearPad = makeMesh(`rear_outrigger_pad_${tag}`, outriggerPadGeo, matRubber);
    rearPad.position.set(sx * (L.centerW * 0.34), L.footH * 0.425, -L.baseD * 0.62);
    animGroup.add(rearPad);

    makeStrutBetween(
      `rear_outrigger_arm_${tag}`,
      [sx * (L.centerW * 0.32), L.footH + L.chassisH * 0.55, -L.baseD * 0.32],
      [sx * (L.centerW * 0.34), L.footH * 0.72, -L.baseD * 0.60],
      [0.024 * S, 0.020 * S],
      matFrame,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }
  skidGeo.dispose();
  outriggerPadGeo.dispose();

  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.96, L.chassisH, L.baseD * 0.86, 0.022 * S, 2, L.smoothness, 0.96));
  const chassisMesh = markNamedPart(makeMesh('barrier_base_chassis', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, -0.02 * S);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const frontBumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.86, L.chassisH * 0.56, 0.068 * S, 0.014 * S, 2, L.smoothness));
  const frontBumper = makeMesh('base_front_bumper', frontBumperGeo, matAccent);
  frontBumper.position.set(0, L.footH + L.chassisH * 0.44, L.baseD * 0.43 + 0.004 * S);
  animGroup.add(frontBumper);
  frontBumperGeo.dispose();

  // 2. Center Ballistic Shield Bulkhead (Front Recessed Core Bay + Rear Utility Bay)
  const centerShieldGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.centerW, L.wallH, L.wallD, 0.088 * S, 0.036 * S, 0.018 * S, { upAxis: '+z' })
  );
  const centerShield = markNamedPart(makeMesh('center_ballistic_shield', centerShieldGeo, matArmor));
  centerShield.position.set(0, L.wallCenterY, L.wallZ);
  animGroup.add(centerShield);
  centerShieldGeo.dispose();

  const glacisPts = [
    [-L.centerW * 0.42, 0],
    [L.centerW * 0.42, 0],
    [L.centerW * 0.34, 0.095 * S],
    [-L.centerW * 0.34, 0.095 * S]
  ];
  const upperGlacisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(glacisPts, L.wallD * 0.78, 0.012 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const upperGlacis = markNamedPart(makeMesh('center_upper_glacis', upperGlacisGeo, matFrame));
  upperGlacis.position.set(0, L.wallTopY - 0.012 * S, L.wallZ - 0.006 * S);
  animGroup.add(upperGlacis);
  upperGlacisGeo.dispose();

  // Front armored bumper cheeks & corner rivets
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.wallH * 0.86, L.wallD + 0.022 * S, 0.012 * S, 2, L.smoothness));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`center_side_cheek_${tag}`, cheekGeo, matFrame);
    cheek.position.set(sx * (L.centerW * 0.5 - 0.030 * S), L.wallCenterY, L.wallZ);
    animGroup.add(cheek);

    for (const ry of [-0.34, 0.0, 0.34]) {
      const rvF = makeMesh(`center_rivet_f_${tag}_${ry > 0 ? 't' : ry < 0 ? 'b' : 'm'}`, rivetGeo, matMetal);
      rvF.position.set(sx * (L.centerW * 0.5 - 0.028 * S), L.wallCenterY + ry * L.wallH, L.wallZ + L.wallD * 0.5 + 0.014 * S);
      animGroup.add(rvF);
    }
  }
  cheekGeo.dispose();

  // Front Energy Core Pivot & Protective Grille Bars
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.wallCenterY + 0.06 * S, L.wallZ + L.wallD * 0.5 - 0.018 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const coreBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.16 * S, 0.032 * S, 0.010 * S, 2, L.smoothness));
  const coreBezel = makeMesh('core_emitter_bezel', coreBezelGeo, matMetal);
  coreBezel.position.set(0, 0, -0.004 * S);
  corePivot.add(coreBezel);
  coreBezelGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('core_emitter_crystal', coreCrystalGeo, matCore, false));
  coreCrystal.scale.set(1.25, 0.92, 0.55);
  coreCrystal.position.set(0, 0, 0.016 * S);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const grilleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.8));
  for (const gy of [-0.068, 0.068]) {
    const bar = makeMesh(`core_guard_bar_${gy > 0 ? 'top' : 'bot'}`, grilleBarGeo, matMetal);
    bar.position.set(0, gy * S, 0.026 * S);
    corePivot.add(bar);
  }
  grilleBarGeo.dispose();

  // Rear Power Cell Compartment & Tactical Telemetry Display (Back-3/4 Polish)
  const rearBayGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.centerW * 0.66, L.wallH * 0.52, 0.075 * S, 0.042 * S, 0.032 * S, 0.010 * S, { upAxis: '-z' })
  );
  const rearBay = markNamedPart(makeMesh('rear_tactical_bay', rearBayGeo, matFrame));
  rearBay.position.set(0, L.wallCenterY - 0.04 * S, L.wallZ - L.wallD * 0.5 - 0.030 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const batteryCellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.17 * S, 0.048 * S, 0.010 * S, 2, L.smoothness));
  const statusLedGeo = makeRoundedBox(0.065 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cell = makeMesh(`rear_battery_cell_${tag}`, batteryCellGeo, matMetal);
    cell.position.set(sx * (L.centerW * 0.16), L.wallCenterY - 0.08 * S, L.wallZ - L.wallD * 0.5 - 0.042 * S);
    animGroup.add(cell);

    const led = makeMesh(`rear_status_led_${tag}`, statusLedGeo, matCore, false);
    led.position.set(sx * (L.centerW * 0.16), L.wallCenterY + 0.04 * S, L.wallZ - L.wallD * 0.5 - 0.066 * S);
    animGroup.add(led);
  }
  batteryCellGeo.dispose();
  statusLedGeo.dispose();

  // Rear Deploy Release Lever Pivot (Zeroed Rest Pose)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.wallCenterY + 0.24 * S, L.wallZ - L.wallD * 0.5 - 0.018 * S], {
    role: 'deploy_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: deployAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_deploy_offset', { rot: [L.leverAngle, 0, 0] });
  const leverBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.42, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const leverBar = makeMesh('rear_release_handle', leverBarGeo, matAccent);
  leverBar.position.set(0, 0, -0.068 * S);
  leverOffset.add(leverBar);
  leverBarGeo.dispose();
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `rear_release_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.centerW * 0.18), 0, 0.006 * S],
      [sx * (L.centerW * 0.18), 0, -0.068 * S],
      0.012 * S,
      matMetal,
      { embed: 0.01 * S, radialSeg: 8, parent: leverOffset }
    );
  }

  // Front Hazard Stencil & Rear Telemetry Decals (Canvas with explicit maxWidth)
  const matFrontDecal = makeCanvasDecal('mat_barrier_front_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = '#E29A2B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#E29A2B';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, h - 18);
      ctx2d.lineTo(i * 44 + 22, h - 18);
      ctx2d.lineTo(i * 44 + 44, h - 54);
      ctx2d.lineTo(i * 44 + 22, h - 54);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF4FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AEGIS-04', w * 0.5, h * 0.36, w - 56);
  }, { width: 384, height: 192, roughness: 0.38, metalness: 0.15 });

  mountSurfaceDecal('barrier_front_stencil', centerShield, matFrontDecal, [L.centerW * 0.56, 0.17 * S], {
    face: '+z',
    offsetUV: [0, -0.22 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearScreen = makeCanvasDecal('mat_barrier_rear_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SHIELD ONLINE', w * 0.5, h * 0.36, w - 44);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(34, h * 0.58, (w - 68) * 0.82, 26);
    ctx2d.strokeStyle = '#7CE4FF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(34, h * 0.58, w - 68, 26);
  }, {
    width: 256,
    height: 128,
    roughness: 0.18,
    metalness: 0.10,
    transparent: false,
    dayEmissive: '#00B8D4',
    dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF',
    nightEmissiveIntensity: 1.05
  });

  mountSurfaceDecal('rear_telemetry_screen', rearBay, matRearScreen, [L.centerW * 0.38, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Hinged Left & Right Ballistic Wings + Coupled Telescoping Hydraulic Pistons
  const wingPanelGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.wingW, L.wingH, L.wingD, 0.056 * S, 0.026 * S, 0.014 * S, { upAxis: '+z' })
  );
  const wingEdgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.wingH * 0.92, L.wingD + 0.014 * S, 0.008 * S, 2, L.smoothness));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, 0.072 * S, 10);
  const wingFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wingW * 0.55, 0.042 * S, L.wingD + 0.022 * S, 0.008 * S, 1, 2.8));

  const wingOffsets = {};
  const wingMeshes = {};
  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [sx * L.wingHingeX, L.wingCenterY, L.wingHingeZ], {
      role: 'wing_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: sx > 0 ? [0, 82] : [-82, 0] },
      defaultOpenRatio: deployAmount
    }));

    // Twin hinge knuckles spanning between center shield and wing pivot
    for (const ky of [-0.26, 0.26]) {
      const kn = makeMesh(`hinge_knuckle_${tag}_${ky > 0 ? 't' : 'b'}`, hingeKnuckleGeo, matMetal);
      kn.position.set(sx * L.wingHingeX, L.wingCenterY + ky * L.wingH, L.wingHingeZ);
      animGroup.add(kn);
    }

    const doorOffset = makeOffsetGroup(doorPivot, `door_${tag}_deploy_offset`, {
      rot: [0, sx * L.wingFoldRad, 0]
    });
    wingOffsets[tag] = doorOffset;

    const wingMesh = markNamedPart(makeMesh(`ballistic_wing_${tag}`, wingPanelGeo, matArmor));
    wingMesh.position.set(sx * (L.wingW * 0.5 + 0.014 * S), 0, L.wingD * 0.5);
    doorOffset.add(wingMesh);
    wingMeshes[tag] = wingMesh;

    const outerEdge = makeMesh(`wing_edge_guard_${tag}`, wingEdgeGeo, matFrame);
    outerEdge.position.set(sx * (L.wingW + 0.012 * S), 0, L.wingD * 0.5);
    doorOffset.add(outerEdge);

    const wingTrim = makeMesh(`wing_bottom_bumper_${tag}`, wingFootGeo, matAccent);
    wingTrim.position.set(sx * (L.wingW * 0.5 + 0.014 * S), -L.wingH * 0.5 + 0.032 * S, L.wingD * 0.5);
    doorOffset.add(wingTrim);

    for (const ry of [-0.32, 0.32]) {
      const wr = makeMesh(`wing_rivet_${tag}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matMetal);
      wr.position.set(sx * (L.wingW * 0.85 + 0.014 * S), ry * L.wingH, L.wingD + 0.008 * S);
      doorOffset.add(wr);
    }

    buildTelescopingPiston(
      `wing_piston_${tag}`,
      animGroup,
      [sx * (L.centerW * 0.30), L.chassisTopY + 0.035 * S, -L.baseD * 0.54],
      doorOffset,
      [sx * (L.wingW * 0.42), -0.14 * S, 0.004 * S],
      [L.rPistonCyl, L.rPistonRod],
      { cylinder: matMetal, rod: matChrome },
      { embed: 0.016 * S, maxStrokeRatio: 1.5 }
    );
  }
  wingPanelGeo.dispose();
  wingEdgeGeo.dispose();
  hingeKnuckleGeo.dispose();
  wingFootGeo.dispose();
  rivetGeo.dispose();

  // 4. Retractable Upper Ballistic Energy Visor (Prismatic Slide Structure Knob)
  let topStackParent = animGroup;
  let topStackPos = [0, L.wallTopY + 0.088 * S, L.wallZ];

  if (L.hasEnergyShield) {
    const visorPivot = markNamedPart(mountPivotAtLocal('visor_slide_pivot', animGroup, [0, L.wallTopY - 0.02 * S, L.wallZ], {
      role: 'visor_slide',
      kind: 'prismatic_slide',
      axes: ['y'],
      slideAxis: [0, 1, 0],
      limitsMeters: { y: [0, L.visorSlideMax] },
      defaultOpenRatio: deployAmount
    }));
    const visorOffset = makeOffsetGroup(visorPivot, 'visor_slide_offset', [0, 0, 0], [0, L.visorRaiseY, 0]);

    const emitterPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, L.visorH + 0.08 * S, 0.056 * S, 0.010 * S, 2, L.smoothness));
    const emitterTipGeo = makeRoundedBox(0.026 * S, 0.046 * S, 0.028 * S, 0.006 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const post = makeMesh(`visor_emitter_post_${tag}`, emitterPostGeo, matFrame);
      post.position.set(sx * (L.centerW * 0.43), L.visorH * 0.42, 0);
      visorOffset.add(post);

      const tip = makeMesh(`visor_emitter_tip_${tag}`, emitterTipGeo, matCore, false);
      tip.position.set(sx * (L.centerW * 0.39), L.visorH * 0.78, 0.014 * S);
      visorOffset.add(tip);
    }
    emitterPostGeo.dispose();
    emitterTipGeo.dispose();

    const visorGlassGeo = makeRoundedBox(L.centerW * 0.80, L.visorH * 0.84, 0.024 * S, 0.008 * S, 2, 2.4);
    const visorGlass = markNamedPart(makeMesh('energy_shield_pane', visorGlassGeo, matGlass, false));
    visorGlass.position.set(0, L.visorH * 0.50, 0.012 * S);
    visorOffset.add(visorGlass);
    visorGlassGeo.dispose();

    const topRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.90, 0.036 * S, 0.058 * S, 0.010 * S, 2, L.smoothness));
    const topRail = markNamedPart(makeMesh('visor_top_rail', topRailGeo, matMetal));
    topRail.position.set(0, L.visorH + 0.014 * S, 0);
    visorOffset.add(topRail);
    topRailGeo.dispose();

    const topBeaconGeo = makeRoundedBox(L.centerW * 0.28, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5);
    const topBeacon = makeMesh('visor_status_strip', topBeaconGeo, matCore, false);
    topBeacon.position.set(0, L.visorH + 0.034 * S, 0.012 * S);
    visorOffset.add(topBeacon);
    topBeaconGeo.dispose();

    topStackParent = visorOffset;
    topStackPos = [0, L.visorH + 0.042 * S, 0];
  } else {
    const capRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.centerW * 0.62, 0.034 * S, 0.068 * S, 0.010 * S, 2, L.smoothness));
    const capRail = markNamedPart(makeMesh('center_top_rail', capRailGeo, matMetal));
    capRail.position.set(0, L.wallTopY + 0.088 * S, L.wallZ);
    animGroup.add(capRail);
    capRailGeo.dispose();
    topStackPos = [0, L.wallTopY + 0.105 * S, L.wallZ];
  }

  // 5. Standard Hardware Sockets & Analytical Colliders
  addSocket('top_stack', topStackParent, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.chassisTopY + 0.01 * S, -L.baseD * 0.42], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.centerW * 0.34, L.wallCenterY + 0.14 * S, L.wallZ - L.wallD * 0.5 - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [-L.centerW * 0.34, L.wallCenterY + 0.14 * S, L.wallZ - L.wallD * 0.5 - 0.02 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([chassisMesh, centerShield], {
    name: 'col_barrier_center',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(wingMeshes.l, {
    name: 'col_wing_l',
    type: 'box',
    parentNode: wingOffsets.l,
    layer: 'prop'
  });
  addAutoCollider(wingMeshes.r, {
    name: 'col_wing_r',
    type: 'box',
    parentNode: wingOffsets.r,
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