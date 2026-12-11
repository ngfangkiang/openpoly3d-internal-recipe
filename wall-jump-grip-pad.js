// Asset: wall_jump_grip_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Wall-mounted spring-loaded parkour grip pad with chevron traction treads, shock dampers, & tension lever.
// Pivot: wall-back (backplate flush at z = 0, grip surface faces +Z) | Rig: hinge_mechanism

export const meta = {
  id: 'wall_jump_grip_pad',
  name: 'Wall Jump Grip Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'wall_jump_surface', 'spring_loaded_pad', 'customizable_colorway'],
  sceneTags: ['parkour', 'platformer', 'wall_jump', 'grip_pad', 'trigger', 'kinetic', 'arcade'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Back-center anchor flush at z = 0 for snapping onto vertical walls',
    impact_center: 'Front center of the sliding grip surface for wall-kick VFX or foot IK contact',
    top_stack: 'Top center of header housing for mounting warning beacons or wall-run indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'parkour_amber',
      options: ['parkour_amber', 'cyber_cyan', 'dojo_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.80,
      max: 1.40,
      step: 0.05
    },
    gripRowCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasSideBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pressAmount: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Parkour Amber Pad',
      values: { colorway: 'parkour_amber', accentColor: '', padWidth: 1.05, gripRowCount: 4, hasSideBumpers: true, pressAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Slim Dojo Wall Strip',
      values: { colorway: 'dojo_crimson', accentColor: '', padWidth: 0.80, gripRowCount: 3, hasSideBumpers: false, pressAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Cyber Launch Wall',
      values: { colorway: 'cyber_cyan', accentColor: '', padWidth: 1.40, gripRowCount: 6, hasSideBumpers: true, pressAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Night-Run Compressed Pad',
      values: { colorway: 'cyber_cyan', accentColor: '#00E5FF', padWidth: 1.10, gripRowCount: 5, hasSideBumpers: true, pressAmount: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Bumperless Kick Pad',
      values: { colorway: 'parkour_amber', accentColor: '#FF3B6B', padWidth: 1.25, gripRowCount: 4, hasSideBumpers: false, pressAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'kinetic_jump_spring_pad',
    'wall_run_chevron_panel',
    'laser_checkpoint_gate',
    'parkour_vault_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['parkour_amber', 'cyber_cyan', 'dojo_crimson'], 'parkour_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padWidth = clamp(options.padWidth, 0.80, 1.40, 1.05);
  const gripRowCount = clampInt(options.gripRowCount, 3, 6, 4);
  const hasSideBumpers = options.hasSideBumpers !== undefined ? Boolean(options.hasSideBumpers) : true;
  const pressAmount = clamp(options.pressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padWidth, gripRowCount, hasSideBumpers, pressAmount, nightMode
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
    parkour_amber: { rubber: '#2C313A', chassis: '#47505E', bumper: '#E69A28', hardware: '#B8C4D0', brass: '#D4A24C', glow: '#FF9E2C', decalBg: '#232830' },
    cyber_cyan:    { rubber: '#252B36', chassis: '#364152', bumper: '#2F6FD6', hardware: '#C4D0DC', brass: '#7E8E9F', glow: '#00E5FF', decalBg: '#1B222E' },
    dojo_crimson:  { rubber: '#32292B', chassis: '#4E3F42', bumper: '#C93B4B', hardware: '#B6BEC8', brass: '#D9A74A', glow: '#FF3B6B', decalBg: '#2B1F22' }
  };
  const pal = PALETTES[colorway] || PALETTES.parkour_amber;
  const glowHex = resolveHex(accentColor, pal.glow);

  const frameW = padWidth;
  const frameH = 1.42 + (gripRowCount - 4) * 0.10;
  const backplateD = 0.036;
  const frameD = 0.140;
  const bayRecessD = 0.095;
  const headerH = 0.19;
  const headerD = frameD + 0.026;
  const slideTravel = 0.052;
  const carrierW = frameW - 0.17;
  const carrierH = frameH - 0.17;
  const carrierD = 0.048;
  const rubberW = carrierW - 0.040;
  const rubberH = carrierH - 0.040;
  const rubberD = 0.036;
  const chevronD = 0.028;
  const frameCenterY = frameH * 0.5 + 0.06;
  const bayFrontZ = backplateD - 0.008 + frameD;
  const bayBackWallZ = bayFrontZ - bayRecessD;
  const padRestZ = bayFrontZ - 0.012;
  const padFrontLocalZ = carrierD * 0.5 + rubberD - 0.010 + chevronD - 0.008;
  const headerCenterY = frameCenterY + frameH * 0.5 + headerH * 0.5 - 0.016;
  const topStackY = headerCenterY + headerH * 0.5;
  const rBolt = 0.020;
  const rShock = 0.026;
  const rCoil = 0.038;
  const rRail = 0.016;
  const rKnob = 0.030;
  const rCore = 0.036;
  const rLens = 0.056;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    frameW, frameH, backplateD, frameD, bayRecessD, headerH, headerD,
    slideTravel, carrierW, carrierH, carrierD, rubberW, rubberH, rubberD, chevronD,
    frameCenterY, bayFrontZ, bayBackWallZ, padRestZ, padFrontLocalZ,
    headerCenterY, topStackY, rBolt, rShock, rCoil, rRail, rKnob, rCore, rLens, smooth
  });

  const matRubber = makeMat('mat_pad_rubber', 'primary_surface', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', weathering: 'subtle'
  });
  const matChassis = makeMat('mat_pad_chassis', 'secondary_trim', {
    color: pal.chassis, roughness: 0.44, metalness: 0.30, hdrMetalness: 0.62, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_pad_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.50, metalness: 0.08, microKind: 'knurled_grip'
  });
  const matHardware = makeMat('mat_pad_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_pad_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.parkour_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_bumper) matByName.mat_pad_bumper.color.set(p.bumper);
    if (matByName.mat_pad_hardware) matByName.mat_pad_hardware.color.set(p.hardware);
    if (matByName.mat_pad_brass) matByName.mat_pad_brass.color.set(p.brass);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.45);
    }
  });

  // 1. Primary Wall-Mount Backplate & Rear Mounting Ribs (z >= 0)
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW + 0.068, L.frameH + 0.068, L.backplateD, 0.018, 2, L.smooth));
  const backplateMesh = markNamedPart(makeMesh('wall_mount_backplate', backplateGeo, matChassis));
  backplateMesh.position.set(0, L.frameCenterY, L.backplateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rearRibGeo = makeRoundedBox(L.frameW * 0.68, 0.048, 0.016, 0.006, 1, 2.4);
  for (const [rIdx, ry] of [[1, L.frameCenterY - L.frameH * 0.28], [2, L.frameCenterY], [3, L.frameCenterY + L.frameH * 0.28]]) {
    const rib = makeMesh(`rear_mount_rib_${rIdx}`, rearRibGeo, matHardware);
    rib.position.set(0, ry, 0.008);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const bossGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.45, 0], [L.rBolt * 1.45, 0.022], [L.rBolt * 1.15, 0.032], [0, 0.032]
  ], 10);
  bossGeo.rotateX(Math.PI * 0.5);
  const boltGeo = makeLatheProfile([
    [0, 0], [L.rBolt, 0], [L.rBolt, 0.018], [L.rBolt * 0.72, 0.024], [0, 0.024]
  ], 6);
  boltGeo.rotateX(Math.PI * 0.5);

  let boltIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      boltIdx++;
      const bx = sx * (L.frameW * 0.5 + 0.008);
      const by = L.frameCenterY + sy * (L.frameH * 0.5 + 0.008);
      const boss = makeMesh(`wall_anchor_boss_${boltIdx}`, bossGeo, matBrass);
      boss.position.set(bx, by, L.backplateD - 0.008);
      animGroup.add(boss);

      const bolt = makeMesh(`wall_anchor_bolt_${boltIdx}`, boltGeo, matHardware);
      bolt.position.set(bx, by, L.backplateD + 0.018);
      animGroup.add(bolt);
    }
  }
  bossGeo.dispose();
  boltGeo.dispose();

  // 2. Recessed Main Chassis Housing
  const bayGeo = makeRecessedPanel(L.frameW, L.frameH, L.frameD, 0.072, L.bayRecessD, 0.018, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('chassis_recessed_bay', bayGeo, matChassis));
  bayMesh.position.set(0, L.frameCenterY, L.backplateD - 0.008 + L.frameD * 0.5);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  // 3. Four Corner Hydraulic Shock Dampers & Spring Coils inside the Bay
  const shockLen = L.bayRecessD + 0.036;
  const shockGeo = makeLatheProfile([
    [0, 0], [L.rShock * 1.25, 0], [L.rShock * 1.25, shockLen * 0.42],
    [L.rShock * 0.72, shockLen * 0.46], [L.rShock * 0.72, shockLen], [0, shockLen]
  ], 10);
  shockGeo.rotateX(Math.PI * 0.5);
  const coilGeo = new THREE.TorusGeometry(L.rCoil, 0.0085, 7, 14);

  let shockIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      shockIdx++;
      const px = sx * (L.carrierW * 0.34);
      const py = L.frameCenterY + sy * (L.carrierH * 0.34);
      const shock = makeMesh(`bay_shock_rod_${shockIdx}`, shockGeo, matHardware);
      shock.position.set(px, py, L.bayBackWallZ - 0.008);
      animGroup.add(shock);

      for (let ci = 0; ci < 3; ci++) {
        const coil = makeMesh(`bay_spring_coil_${shockIdx}_${ci + 1}`, coilGeo, matBrass);
        coil.position.set(px, py, L.bayBackWallZ + 0.016 + ci * 0.024);
        animGroup.add(coil);
      }
    }
  }
  shockGeo.dispose();
  coilGeo.dispose();

  // 4. Top Launch-Direction Header Housing, Cooling Vents & Status Beacon (core_pivot)
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.frameW - 0.036, L.headerH, L.headerD, 0.022, 2, L.smooth, 0.94));
  const headerMesh = markNamedPart(makeMesh('top_header_housing', headerGeo, matChassis));
  headerMesh.position.set(0, L.headerCenterY, L.backplateD - 0.008 + L.headerD * 0.5);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const ventGeo = makeRoundedBox(L.frameW * 0.24, 0.018, 0.056, 0.005, 1, 2.4);
  for (const [vIdx, vx] of [[1, -L.frameW * 0.28], [2, L.frameW * 0.28]]) {
    const vent = makeMesh(`top_cooling_vent_${vIdx}`, ventGeo, matHardware);
    vent.position.set(vx, L.topStackY + 0.004, L.backplateD + L.headerD * 0.45);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const bezelGeo = makeLatheProfile([
    [0, 0], [L.rLens * 1.24, 0], [L.rLens * 1.24, 0.020], [L.rLens * 1.04, 0.032], [0, 0.032]
  ], 14);
  const beaconBezel = markNamedPart(makeMesh('beacon_bezel', bezelGeo, matBrass));
  beaconBezel.position.set(0, L.topStackY - 0.008, L.backplateD + L.headerD * 0.48);
  animGroup.add(beaconBezel);
  bezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.topStackY + 0.024, L.backplateD + L.headerD * 0.48], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.0, bobHz: 0.0 }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0)));
  const coreMesh = makeMesh('beacon_core', coreGeo, matGlow, false);
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const lensGeo = new THREE.SphereGeometry(L.rLens, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const lensMesh = markNamedPart(makeMesh('beacon_lens', lensGeo, matGlass, false));
  lensMesh.position.set(0, L.topStackY + 0.012, L.backplateD + L.headerD * 0.48);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  // 512px Header Stencil Decal (unobstructed front face of top_header_housing)
  const matHeaderDecal = makeCanvasDecal('mat_pad_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.bumper;
    for (let i = 0; i < 4; i++) {
      const sx = 24 + i * 24;
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 18);
      ctx2d.lineTo(sx + 12, 18);
      ctx2d.lineTo(sx + 22, 18);
      ctx2d.lineTo(sx + 10, h - 18);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WALL KICK // GRIP', w * 0.56, h * 0.42, w * 0.66);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAG-TRACTION PAD MK-IV', w * 0.56, h * 0.74, w * 0.64);
  }, {
    width: 512, height: 128, roughness: 0.36, metalness: 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });
  mountSurfaceDecal('pad_top_signage', headerMesh, matHeaderDecal, [(L.frameW - 0.14) * 0.86, L.headerH * 0.66], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Optional Heavy Side Bumpers, Guard Rails & Asymmetric Tension Override Lever
  if (hasSideBumpers) {
    const bumperPts = [
      [-0.085, -0.025], [0.085, -0.025], [0.068, 0.048], [-0.068, 0.048]
    ];
    const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bumperPts, 0.145, 0.012, {
      axis: 'z', cornerRadius: 0.012, bevelSegments: 2
    }));
    let bIdx = 0;
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        bIdx++;
        const bmp = makeMesh(`corner_bumper_${bIdx}`, bumperGeo, matBumper);
        bmp.position.set(
          sx * (L.frameW * 0.5 - 0.012),
          L.frameCenterY + sy * (L.frameH * 0.5 - 0.045),
          L.backplateD + L.frameD * 0.52
        );
        bmp.rotation.z = sx * sy * -0.785;
        animGroup.add(bmp);
      }
    }
    bumperGeo.dispose();

    const railHalfH = L.frameH * 0.28;
    const railPts = [
      [0, -railHalfH, -0.015],
      [0.056, -railHalfH * 0.86, 0.024],
      [0.064, 0, 0.032],
      [0.056, railHalfH * 0.86, 0.024],
      [0, railHalfH, -0.015]
    ];
    const railGeoL = makeTaperedTube(railPts, L.rRail, 16, 8, { profile: 'round', capEnds: true });
    const railL = markNamedPart(makeMesh('side_guard_rail_l', railGeoL, matHardware));
    railL.position.set(L.frameW * 0.5 - 0.006, L.frameCenterY, L.backplateD + L.frameD * 0.58);
    animGroup.add(railL);
    railGeoL.dispose();

    const railPtsR = railPts.map(([x, y, z]) => [-x, y, z]);
    const railGeoR = makeTaperedTube(railPtsR, L.rRail, 16, 8, { profile: 'round', capEnds: true });
    const railR = markNamedPart(makeMesh('side_guard_rail_r', railGeoR, matHardware));
    railR.position.set(-L.frameW * 0.5 + 0.006, L.frameCenterY, L.backplateD + L.frameD * 0.58);
    animGroup.add(railR);
    railGeoR.dispose();
  }

  // Asymmetric Right-Side Tension Lever Housing & Hinged Lever (Hero Asymmetry)
  const leverBoxX = L.frameW * 0.5 + 0.028;
  const leverBoxY = L.frameCenterY - L.frameH * 0.14;
  const leverBoxZ = L.backplateD + L.frameD * 0.50;
  const leverBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.155, 0.095, 0.014, 2, L.smooth));
  const leverBox = markNamedPart(makeMesh('tension_lever_housing', leverBoxGeo, matChassis));
  leverBox.position.set(leverBoxX, leverBoxY, leverBoxZ);
  animGroup.add(leverBox);
  leverBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverBoxX + 0.028, leverBoxY, leverBoxZ], {
    role: 'tension_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: pressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [pressAmount * 0.58 - 0.18, 0, 0] });

  const leverShaftGeo = makeTaperedTube([
    [-0.016, 0, 0], [0.024, 0.018, 0.020], [0.036, 0.145, 0.055]
  ], [0.014, 0.011, 0.010], 10, 8, { profile: 'round', capEnds: true });
  const leverShaft = makeMesh('tension_lever_arm', leverShaftGeo, matHardware);
  leverOffset.add(leverShaft);
  leverShaftGeo.dispose();

  const leverKnobGeo = makeSmoothBlob(L.rKnob, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 1.15, scaleZ: 1.0, seed: 3 });
  const leverKnob = makeMesh('tension_lever_knob', leverKnobGeo, matBumper);
  leverKnob.position.set(0.036, 0.155, 0.058);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 6. Spring-Loaded Sliding Grip Pad Assembly (prismatic_slide along -Z)
  const padSlidePivot = markNamedPart(mountPivotAtLocal('pad_slide_pivot', animGroup, [0, L.frameCenterY, L.padRestZ], {
    role: 'spring_plate_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-L.slideTravel, 0] },
    defaultOpenRatio: pressAmount
  }));
  const padSlideOffset = makeOffsetGroup(padSlidePivot, 'pad_slide_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, -pressAmount * L.slideTravel]
  });

  const carrierGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.carrierW, L.carrierH, L.carrierD, 0.018, 2, L.smooth));
  const carrierMesh = markNamedPart(makeMesh('grip_carrier_plate', carrierGeo, matHardware));
  carrierMesh.position.set(0, 0, 0);
  padSlideOffset.add(carrierMesh);
  carrierGeo.dispose();

  // Rear telescoping guide collar embedded into carrier so pad stays anchored at any compression
  const guideBoxGeo = makeRoundedBox(L.carrierW - 0.12, L.carrierH - 0.12, 0.032, 0.010, 1, 2.4);
  const guideBox = makeMesh('carrier_guide_collar', guideBoxGeo, matChassis);
  guideBox.position.set(0, 0, -L.carrierD * 0.5 - 0.006);
  padSlideOffset.add(guideBox);
  guideBoxGeo.dispose();

  const rubberGeo = makeRoundedBox(L.rubberW, L.rubberH, L.rubberD, 0.016, 2, L.smooth);
  const rubberMesh = markNamedPart(makeMesh('rubber_pad_slab', rubberGeo, matRubber));
  rubberMesh.position.set(0, 0, L.carrierD * 0.5 + L.rubberD * 0.5 - 0.010);
  padSlideOffset.add(rubberMesh);
  rubberGeo.dispose();

  // Sculpted Upward Chevron Rubber Grip Treads (1..gripRowCount)
  const chevHalfW = (L.rubberW - 0.09) * 0.5;
  const chevBandH = Math.min(0.088, (L.rubberH * 0.68) / gripRowCount);
  const chevPeak = chevBandH * 1.12;
  const chevronPts = [
    [-chevHalfW, -chevPeak * 0.55],
    [0, chevPeak * 0.55],
    [chevHalfW, -chevPeak * 0.55],
    [chevHalfW, -chevPeak * 0.55 - chevBandH],
    [0, chevPeak * 0.55 - chevBandH],
    [-chevHalfW, -chevPeak * 0.55 - chevBandH]
  ];
  const chevronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chevronPts, L.chevronD, 0.008, {
    axis: 'z', cornerRadius: 0.007, bevelSegments: 2
  }));
  const pipGeo = makeRoundedBox(0.016, 0.038, 0.018, 0.004, 1, 2.4);

  const rowSpan = L.rubberH * 0.72;
  const rowStartY = -rowSpan * 0.46;
  const rowStepY = gripRowCount > 1 ? rowSpan / (gripRowCount - 1) : 0;
  const chevronZ = L.carrierD * 0.5 + L.rubberD - 0.010 + L.chevronD * 0.5 - 0.008;

  for (let i = 0; i < gripRowCount; i++) {
    const cy = rowStartY + i * rowStepY;
    const chev = makeMesh(`grip_chevron_${i + 1}`, chevronGeo, i % 2 === 0 ? matBumper : matRubber);
    chev.position.set(0, cy, chevronZ);
    padSlideOffset.add(chev);

    for (const sx of [-1, 1]) {
      const pip = makeMesh(`side_led_pip_${i + 1}_${sx > 0 ? 'l' : 'r'}`, pipGeo, matGlow, false);
      pip.position.set(sx * (L.carrierW * 0.5 - 0.012), cy, L.carrierD * 0.5 + 0.002);
      padSlideOffset.add(pip);
    }
  }
  chevronGeo.dispose();
  pipGeo.dispose();

  // Localized Emissive Edge Strips along Carrier Flanks (<= 10% accent ratio)
  const stripGeo = makeRoundedBox(0.016, L.carrierH * 0.76, 0.014, 0.004, 1, 2.4);
  for (const sx of [-1, 1]) {
    const strip = makeMesh(`pad_led_strip_${sx > 0 ? 'l' : 'r'}`, stripGeo, matGlow, false);
    strip.position.set(sx * (L.carrierW * 0.5 + 0.002), 0, L.carrierD * 0.12);
    padSlideOffset.add(strip);
  }
  stripGeo.dispose();

  // 7. Sockets & Analytical Colliders
  addSocket('wall_mount', animGroup, [0, L.frameCenterY, 0], [0, Math.PI, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('impact_center', padSlideOffset, [0, 0, L.padFrontLocalZ], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status', 'character_foot_ik']
  });
  addSocket('top_stack', animGroup, [0, L.topStackY, L.backplateD + L.headerD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bayMesh, {
    name: 'col_pad_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(padSlideOffset, {
    name: 'col_pad_plate',
    type: 'box',
    parentNode: padSlideOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}