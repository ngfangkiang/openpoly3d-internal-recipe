// Asset: scrap_robot_parts_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Industrial wheeled salvage bin with hollow vaulted lid, hazard stencils, and overflowing scrap robot parts.

export const meta = {
  id: 'scrap_robot_parts_bin',
  name: 'Scrap Robot Parts Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['scrap', 'robot', 'parts', 'bin', 'industrial', 'salvage', 'workshop', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow bin cavity for salvaged modules, pickups, or status VFX',
    top_stack: 'Top center of the hinged lid for stacking toolboxes or small workshop props',
    side_mount_l: 'Left side utility rail mount for hanging wrenches or diagnostic tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'workshop_teal', 'rust_salvage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.76,
      max: 1.20,
      step: 0.04
    },
    hasScrapOverflow: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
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
      label: 'Hazard Scrap Bin',
      values: { colorway: 'hazard_yellow', accentColor: '', binWidth: 0.96, hasScrapOverflow: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Crate',
      values: { colorway: 'workshop_teal', accentColor: '', binWidth: 0.76, hasScrapOverflow: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Jumbo Salvage Hopper',
      values: { colorway: 'rust_salvage', accentColor: '', binWidth: 1.20, hasScrapOverflow: true, openAmount: 0.70, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Powered Core Salvage',
      values: { colorway: 'workshop_teal', accentColor: '#00E5FF', binWidth: 1.00, hasScrapOverflow: true, openAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Workshop Bin',
      values: { colorway: 'rust_salvage', accentColor: '#FF9E2C', binWidth: 1.12, hasScrapOverflow: false, openAmount: 0.20, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'robot_diagnostic_workbench',
    'scrap_metal_compactor',
    'damaged_servo_arm_pickup',
    'industrial_tool_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeCogPoints, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'workshop_teal', 'rust_salvage'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binWidth = clamp(options.binWidth, 0.76, 1.20, 0.96);
  const hasScrapOverflow = options.hasScrapOverflow !== undefined ? Boolean(options.hasScrapOverflow) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binWidth, hasScrapOverflow, openAmount, nightMode, scale: scaleVal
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
    hazard_yellow: { body: '#D99B26', frame: '#363D47', steel: '#B4C0CC', brass: '#D49642', wire: '#C9463D', glow: '#00E5FF', botPaint: '#4C7FA8' },
    workshop_teal: { body: '#3B7A8C', frame: '#2E343E', steel: '#BCC8D4', brass: '#D8A24A', wire: '#E07A2E', glow: '#3FB950', botPaint: '#C86D44' },
    rust_salvage:  { body: '#9E5438', frame: '#3A3533', steel: '#9BA5AF', brass: '#C48B3F', wire: '#4A738C', glow: '#FF9E2C', botPaint: '#6C8460' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rWheel = 0.052 * S;
  const wheelW = 0.036 * S;
  const casterH = rWheel * 2 + 0.028 * S;
  const frameH = 0.044 * S;
  const binW = binWidth * S;
  const binH = 0.50 * S;
  const binD = 0.60 * S;
  const wallT = 0.052 * S;
  const recessD = binH * 0.78;
  const rimH = 0.034 * S;
  const lidH = 0.085 * S;
  const archH = 0.085 * S;
  const bodyBotY = casterH + frameH;
  const bodyCenterY = bodyBotY + binH * 0.5;
  const cavityFloorY = bodyBotY + binH - recessD;
  const lidHingeY = bodyBotY + binH;
  const lidHingeZ = -binD * 0.5;
  const innerW = binW - wallT * 2;
  const innerD = binD - wallT * 2;

  const L = strictLayout({
    S, rWheel, wheelW, casterH, frameH, binW, binH, binD, wallT, recessD,
    rimH, lidH, archH, bodyBotY, bodyCenterY, cavityFloorY, lidHingeY, lidHingeZ,
    innerW, innerD, smoothness: roleProfile.smoothness || 2.55
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.48, metalness: 0.22, hdrMetalness: 0.46,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_bin_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: '#262A30', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_bin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBotPaint = makeMat('mat_scrap_bot_paint', 'primary_surface', {
    color: pal.botPaint, roughness: 0.44, metalness: 0.28, hdrMetalness: 0.55,
    weathering: 'subtle'
  });
  const matWire = makeMat('mat_scrap_wire', 'cloth_accent', {
    color: pal.wire, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: '#9BE0FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_bin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.26,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_frame) matByName.mat_bin_frame.color.set(p.frame);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_brass) matByName.mat_bin_brass.color.set(p.brass);
    if (matByName.mat_scrap_bot_paint) matByName.mat_scrap_bot_paint.color.set(p.botPaint);
    if (matByName.mat_scrap_wire) matByName.mat_scrap_wire.color.set(p.wire);
    if (matByName.mat_bin_glow) {
      matByName.mat_bin_glow.color.set(gHex);
      setDayEmissive(matByName.mat_bin_glow, gHex, 0.26);
      setNightEmissive(matByName.mat_bin_glow, gHex, 1.45);
    }
  });

  // 1. Undercarriage Chassis & 4 Industrial Caster Assemblies
  const chassisGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.028 * S, L.frameH, L.binD + 0.028 * S, 0.010 * S, 2, L.smoothness));
  const chassisMesh = markNamedPart(makeMesh('bin_chassis_frame', chassisGeo, matFrame));
  chassisMesh.position.set(0, L.casterH + L.frameH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const tireProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.58, -L.wheelW * 0.5],
    [L.rWheel * 0.92, -L.wheelW * 0.44],
    [L.rWheel, -L.wheelW * 0.26],
    [L.rWheel, L.wheelW * 0.26],
    [L.rWheel * 0.92, L.wheelW * 0.44],
    [L.rWheel * 0.58, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const casterWheelGeo = makeLatheProfile(tireProfile, 16);
  const casterHubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.54],
    [L.rWheel * 0.44, -L.wheelW * 0.54],
    [L.rWheel * 0.44, L.wheelW * 0.54],
    [0, L.wheelW * 0.54]
  ], 12);
  const casterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.018 * S, 0.085 * S, 0.005 * S, 1, 2.8));
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.rWheel + 0.028 * S, 0.044 * S, 0.004 * S, 1, 2.8));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.binW * 0.5 - 0.095 * S);
      const cz = sz * (L.binD * 0.5 - 0.095 * S);

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matSteel);
      plate.position.set(cx, L.casterH - 0.006 * S, cz);
      animGroup.add(plate);

      const wheel = makeMesh(`caster_wheel_${tag}`, casterWheelGeo, matRubber);
      wheel.rotation.z = Math.PI * 0.5;
      wheel.position.set(cx, L.rWheel, cz);
      animGroup.add(wheel);

      const hub = makeMesh(`caster_hub_${tag}`, casterHubGeo, matSteel);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      for (const fx of [-1, 1]) {
        const fork = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'a' : 'b'}`, casterForkGeo, matSteel);
        fork.position.set(cx + fx * (L.wheelW * 0.5 + 0.009 * S), L.rWheel + (L.casterH - L.rWheel) * 0.48, cz);
        animGroup.add(fork);
      }

      makeStrutBetween(
        `caster_axle_${tag}`,
        [cx - (L.wheelW * 0.5 + 0.014 * S), L.rWheel, cz],
        [cx + (L.wheelW * 0.5 + 0.014 * S), L.rWheel, cz],
        0.009 * S, matFrame, { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  casterWheelGeo.dispose(); casterHubGeo.dispose(); casterPlateGeo.dispose(); casterForkGeo.dispose();

  // 2. Hollow Primary Bin Shell (Upward-Opening Cavity)
  const binGeo = makeRecessedPanel(L.binW, L.binH, L.binD, L.wallT, L.recessD, 0.014 * S, { upAxis: '+y' });
  const binMesh = markNamedPart(makeMesh('scrap_bin_body', binGeo, matBody));
  binMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(binMesh);
  binGeo.dispose();

  // Top Reinforced Rim Collar (4 non-overlapping stepped rails)
  const rimFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW + 0.036 * S, L.rimH, 0.044 * S, 0.008 * S, 1, 2.8));
  const rimLRGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.rimH, L.binD - 0.052 * S, 0.008 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sz > 0 ? 'front' : 'rear'}`, rimFBGeo, matFrame);
    rail.position.set(0, L.lidHingeY - L.rimH * 0.35, sz * (L.binD * 0.5 - 0.004 * S));
    animGroup.add(rail);
  }
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`bin_rim_${sx > 0 ? 'left' : 'right'}`, rimLRGeo, matFrame);
    rail.position.set(sx * (L.binW * 0.5 - 0.004 * S), L.lidHingeY - L.rimH * 0.35, 0);
    animGroup.add(rail);
  }
  rimFBGeo.dispose(); rimLRGeo.dispose();

  // Corner Armor Bumpers & Chunky Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, L.binH - 0.02 * S, 0.054 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`bin_corner_guard_${tag}`, bumperGeo, matFrame);
      bumper.position.set(sx * (L.binW * 0.5 - 0.012 * S), L.bodyCenterY, sz * (L.binD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      for (const [ryIdx, ryFrac] of [[1, 0.22], [2, 0.78]]) {
        const riv = makeMesh(`bin_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.binW * 0.5 + 0.012 * S), L.bodyBotY + L.binH * ryFrac, sz * (L.binD * 0.5 - 0.012 * S));
        animGroup.add(riv);
      }
    }
  }
  bumperGeo.dispose();

  // Side Corrugation Ribs & Tubular Side Grab Handles
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, L.binD - 0.14 * S, 0.005 * S, 1, 2.8));
  const handleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    for (const [rIdx, yFrac] of [[1, 0.28], [2, 0.54]]) {
      const rib = makeMesh(`bin_side_rib_${sideTag}_${rIdx}`, sideRibGeo, matFrame);
      rib.position.set(sx * (L.binW * 0.5 + 0.006 * S), L.bodyBotY + L.binH * yFrac, 0);
      animGroup.add(rib);
    }

    const hY = L.bodyBotY + L.binH * 0.72;
    const hZSpan = 0.11 * S;
    const hOut = L.binW * 0.5 + 0.056 * S;
    const handlePts = [
      [sx * (L.binW * 0.5 - 0.006 * S), hY, -hZSpan],
      [sx * hOut, hY, -hZSpan * 0.85],
      [sx * hOut, hY, hZSpan * 0.85],
      [sx * (L.binW * 0.5 - 0.006 * S), hY, hZSpan]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 14, 8);
    const handleMesh = markNamedPart(makeMesh(`bin_side_handle_${sideTag}`, handleGeo, matSteel));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    for (const sz of [-1, 1]) {
      const brk = makeMesh(`bin_handle_mount_${sideTag}_${sz > 0 ? 'f' : 'b'}`, handleBracketGeo, matFrame);
      brk.position.set(sx * (L.binW * 0.5 + 0.004 * S), hY, sz * hZSpan);
      animGroup.add(brk);
    }
  }
  sideRibGeo.dispose(); handleBracketGeo.dispose();

  // Rear Inspection Hatch, Push-Bar & Hinge Knuckles (back_34 polish)
  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.44, L.binH * 0.42, 0.022 * S, 0.006 * S, 1, 2.8));
  const rearHatch = markNamedPart(makeMesh('bin_rear_hatch', rearHatchGeo, matFrame));
  rearHatch.position.set(0, L.bodyBotY + L.binH * 0.36, -L.binD * 0.5 - 0.006 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const hr = makeMesh(`rear_hatch_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matSteel);
      hr.position.set(sx * (L.binW * 0.19), L.bodyBotY + L.binH * 0.36 + sy * (L.binH * 0.16), -L.binD * 0.5 - 0.018 * S);
      animGroup.add(hr);
    }
  }

  const knuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.022 * S, -0.042 * S], [0.022 * S, 0.042 * S], [0, 0.042 * S]
  ], 12);
  for (const [kIdx, kx] of [[1, -L.binW * 0.28], [2, L.binW * 0.28]]) {
    const knuckle = makeMesh(`bin_hinge_knuckle_${kIdx}`, knuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.012 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose(); rivetGeo.dispose();

  // Front Recessed Status Console + Latch Clasp (High-Contrast Affordance)
  const consoleW = 0.28 * S;
  const consoleH = 0.11 * S;
  const consoleD = 0.032 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('bin_status_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.bodyBotY + L.binH * 0.74, L.binD * 0.5 + consoleD * 0.5 - 0.006 * S);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const ledBar = markNamedPart(makeMesh('bin_status_led', ledGeo, matGlow, false));
  ledBar.position.set(-0.025 * S, L.bodyBotY + L.binH * 0.74, L.binD * 0.5 + 0.016 * S);
  animGroup.add(ledBar);
  ledGeo.dispose();

  const lensGeo = makeRoundedBox(0.175 * S, 0.034 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const lensMesh = makeMesh('bin_status_lens', lensGeo, matGlass, false);
  lensMesh.position.set(-0.025 * S, L.bodyBotY + L.binH * 0.74, L.binD * 0.5 + 0.023 * S);
  animGroup.add(lensMesh);
  lensGeo.dispose();

  const dialGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.016 * S, 0.016 * S], [0, 0.016 * S]], 10);
  const dialMesh = makeMesh('bin_console_dial', dialGeo, matBrass);
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(0.088 * S, L.bodyBotY + L.binH * 0.74, L.binD * 0.5 + 0.012 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const claspPts = [
    [-0.045 * S, 0.042 * S], [0.045 * S, 0.042 * S],
    [0.036 * S, -0.042 * S], [0, -0.058 * S], [-0.036 * S, -0.042 * S]
  ];
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(claspPts, 0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const claspMesh = makeMesh('bin_front_latch_plate', claspGeo, matSteel);
  claspMesh.position.set(0, L.lidHingeY - 0.032 * S, L.binD * 0.5 + 0.014 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  // Industrial Hazard Stencil Decals (Front & Rear)
  const matHazardDecal = makeCanvasDecal('mat_bin_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A923';
    for (let x = -h; x < w + h; x += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x - 10, 34);
      ctx2d.lineTo(x - 32, 34);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 34);
      ctx2d.lineTo(x + 22, h - 34);
      ctx2d.lineTo(x - 10, h);
      ctx2d.lineTo(x - 32, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A923';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 38, w - 16, h - 76);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCRAP BOT PARTS', w * 0.5, h * 0.48, w - 44);
    ctx2d.fillStyle = '#E5A923';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SALVAGE BIN // UNIT-04', w * 0.5, h * 0.72, w - 44);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.12 });

  mountSurfaceDecal('bin_front_stencil', binMesh, matHazardDecal, [Math.min(L.binW * 0.68, 0.58 * S), 0.21 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_bin_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D99B26';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D99B26';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION: SCRAP', w * 0.5, h * 0.5, w - 32);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.1 });

  mountSurfaceDecal('bin_rear_stencil', binMesh, matRearDecal, [Math.min(L.binW * 0.46, 0.36 * S), 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.125 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Overflowing Salvaged Robot Parts Pile (Structure Knob Toggle)
  if (hasScrapOverflow) {
    const scrapGroup = markNamedPart(makeOffsetGroup(animGroup, 'scrap_parts_pile', { pos: [0, L.cavityFloorY, 0] }));

    // Metallic scrap bed
    const bedGeo = makeSmoothBlob(Math.min(L.innerW, L.innerD) * 0.38, {
      wSeg: 14, hSeg: 10, amp: 0.08, freq: 3.2,
      scaleX: (L.innerW * 0.46) / (Math.min(L.innerW, L.innerD) * 0.38),
      scaleY: 0.48,
      scaleZ: (L.innerD * 0.42) / (Math.min(L.innerW, L.innerD) * 0.38),
      seed: 19
    });
    const bedMesh = makeMesh('scrap_metal_bed', bedGeo, matFrame);
    bedMesh.position.set(0, 0.11 * S, 0);
    scrapGroup.add(bedMesh);
    bedGeo.dispose();

    // Hero Focal Accent A: Severed Retro Robot Head (left-front, tilted)
    const botHeadGroup = markNamedPart(makeOffsetGroup(scrapGroup, 'scrap_robot_head', {
      pos: [-L.innerW * 0.21, 0.285 * S, 0.045 * S],
      rot: [-0.24, 0.38, 0.22]
    }));
    const headShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.16 * S, 0.17 * S, 0.026 * S, 2, 2.35));
    const headShell = makeMesh('scrap_bot_cranium', headShellGeo, matBotPaint);
    botHeadGroup.add(headShell);
    headShellGeo.dispose();

    const visorBayGeo = makeRecessedPanel(0.145 * S, 0.072 * S, 0.024 * S, 0.012 * S, 0.012 * S, 0.004 * S, { upAxis: '+z' });
    const visorBay = makeMesh('scrap_bot_visor', visorBayGeo, matFrame);
    visorBay.position.set(0, 0.012 * S, 0.082 * S);
    botHeadGroup.add(visorBay);
    visorBayGeo.dispose();

    const rOptic = 0.022 * S;
    const opticGeo = makeLatheProfile([[0, 0], [rOptic, 0], [rOptic * 0.88, 0.016 * S], [0, 0.016 * S]], 12);
    const opticL = makeMesh('scrap_bot_optic_l', opticGeo, matGlow, false);
    opticL.rotation.x = Math.PI * 0.5;
    opticL.position.set(-0.032 * S, 0.012 * S, 0.084 * S);
    botHeadGroup.add(opticL);

    const opticR = makeMesh('scrap_bot_optic_r', opticGeo, matBrass);
    opticR.rotation.x = Math.PI * 0.5;
    opticR.position.set(0.032 * S, 0.012 * S, 0.080 * S);
    botHeadGroup.add(opticR);
    opticGeo.dispose();

    const antGeo = makeTaperedTube([[0.09 * S, 0.02 * S, 0], [0.135 * S, 0.065 * S, -0.01 * S], [0.125 * S, 0.115 * S, 0.015 * S]], [0.009 * S, 0.006 * S, 0.005 * S], 10, 6);
    const antMesh = makeMesh('scrap_bot_antenna', antGeo, matSteel);
    botHeadGroup.add(antMesh);
    antGeo.dispose();

    const antTip = makeMesh('scrap_bot_antenna_tip', new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    antTip.position.set(0.125 * S, 0.118 * S, 0.015 * S);
    botHeadGroup.add(antTip);

    // Hero Focal Accent B: Salvaged Articulated Robot Claw Arm (right-rear)
    const armGroup = markNamedPart(makeOffsetGroup(scrapGroup, 'scrap_robot_arm', {
      pos: [L.innerW * 0.22, 0.20 * S, -0.04 * S],
      rot: [0.22, -0.45, -0.28]
    }));
    const armSegGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.15 * S, 0.056 * S, 0.012 * S, 1, 2.4));
    const upperArm = makeMesh('scrap_arm_upper', armSegGeo, matSteel);
    upperArm.position.set(0, 0.06 * S, 0);
    armGroup.add(upperArm);

    const elbowGeo = makeLatheProfile([[0, -0.036 * S], [0.032 * S, -0.036 * S], [0.032 * S, 0.036 * S], [0, 0.036 * S]], 12);
    const elbowMesh = makeMesh('scrap_arm_elbow', elbowGeo, matBrass);
    elbowMesh.rotation.z = Math.PI * 0.5;
    elbowMesh.position.set(0, 0.14 * S, 0);
    armGroup.add(elbowMesh);
    elbowGeo.dispose();

    const forearm = makeMesh('scrap_arm_forearm', armSegGeo, matBotPaint);
    forearm.position.set(0, 0.205 * S, 0.038 * S);
    forearm.rotation.x = 0.52;
    armGroup.add(forearm);
    armSegGeo.dispose();

    const clawPts = [
      [0, 0], [0.032 * S, 0.022 * S], [0.042 * S, 0.072 * S],
      [0.012 * S, 0.095 * S], [0.016 * S, 0.062 * S], [0.008 * S, 0.026 * S], [0, 0.016 * S]
    ];
    const clawGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(clawPts, 0.018 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const prong = makeMesh(`scrap_claw_prong_${sx > 0 ? 'l' : 'r'}`, clawGeo, matSteel);
      prong.position.set(sx * 0.012 * S, 0.265 * S, 0.072 * S);
      prong.rotation.set(0.45, sx > 0 ? 0 : Math.PI, 0);
      armGroup.add(prong);
    }
    clawGeo.dispose();

    // Precision Cog Gears (2x Beveled Extrude)
    const cogBigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, 0.082 * S, 0.058 * S, 0.45), 0.022 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const cogBig = markNamedPart(makeMesh('scrap_cog_brass', cogBigGeo, matBrass));
    cogBig.position.set(0.02 * S, 0.275 * S, -0.09 * S);
    cogBig.rotation.set(-0.35, 0.25, 0.18);
    scrapGroup.add(cogBig);
    cogBigGeo.dispose();

    const cogSmallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(8, 0.062 * S, 0.042 * S, 0.48), 0.020 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const cogSmall = makeMesh('scrap_cog_steel', cogSmallGeo, matSteel);
    cogSmall.position.set(-0.04 * S, 0.24 * S, 0.11 * S);
    cogSmall.rotation.set(0.95, 0.30, -0.40);
    scrapGroup.add(cogSmall);
    cogSmallGeo.dispose();

    // Glowing Salvaged Power Cell
    const cellGroup = makeOffsetGroup(scrapGroup, 'scrap_power_cell', {
      pos: [L.innerW * 0.16, 0.245 * S, 0.105 * S],
      rot: [0.32, 0.4, -0.58]
    });
    const cellCapGeo = makeLatheProfile([
      [0, -0.075 * S], [0.038 * S, -0.075 * S], [0.042 * S, -0.045 * S],
      [0.028 * S, -0.042 * S], [0.028 * S, 0.042 * S],
      [0.042 * S, 0.045 * S], [0.038 * S, 0.075 * S], [0, 0.075 * S]
    ], 14);
    cellGroup.add(makeMesh('scrap_cell_housing', cellCapGeo, matFrame));
    cellCapGeo.dispose();

    const cellCoreGeo = makeLatheProfile([
      [0, -0.040 * S], [0.034 * S, -0.040 * S], [0.034 * S, 0.040 * S], [0, 0.040 * S]
    ], 12);
    cellGroup.add(makeMesh('scrap_cell_core', cellCoreGeo, matGlow, false));
    cellCoreGeo.dispose();

    // Coiled Conduit Wire
    const wirePts = [
      [-L.innerW * 0.30, 0.20 * S, -0.10 * S],
      [-L.innerW * 0.18, 0.25 * S, -0.14 * S],
      [-L.innerW * 0.06, 0.26 * S, -0.02 * S],
      [L.innerW * 0.06, 0.23 * S, 0.08 * S],
      [L.innerW * 0.14, 0.19 * S, 0.02 * S]
    ];
    const wireGeo = makeTaperedTube(wirePts, 0.011 * S, 18, 8);
    scrapGroup.add(makeMesh('scrap_conduit_wire', wireGeo, matWire));
    wireGeo.dispose();
  }

  // 4. Hinged Hollow Vaulted Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.binW + 0.024 * S, L.binW + 0.012 * S, L.lidH, L.binD + 0.024 * S, L.binD + 0.012 * S, L.archH, {
    hollow: true, wallThickness: 0.034 * S
  });
  const lidMesh = markNamedPart(makeMesh('bin_hinged_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.binD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.064 * S, 0.068 * S, L.lidH + 0.014 * S, L.binD + 0.044 * S, L.binD + 0.036 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.binW * 0.28], [2, L.binW * 0.28]]) {
    const band = makeMesh(`bin_lid_rib_${bIdx}`, lidBandGeo, matFrame);
    band.position.set(bx, L.lidH * 0.5, L.binD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Lid Front Tubular Pull Handle & Latch Tongue
  const lidHandlePts = [
    [-0.12 * S, 0.045 * S, L.binD + 0.004 * S],
    [-0.10 * S, 0.045 * S, L.binD + 0.062 * S],
    [0.10 * S, 0.045 * S, L.binD + 0.062 * S],
    [0.12 * S, 0.045 * S, L.binD + 0.004 * S]
  ];
  const lidHandleGeo = makeTaperedTube(lidHandlePts, 0.012 * S, 14, 8);
  lidOffset.add(markNamedPart(makeMesh('bin_lid_handle', lidHandleGeo, matSteel)));
  lidHandleGeo.dispose();

  const lidHaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.068 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const lidHasp = makeMesh('bin_lid_hasp', lidHaspGeo, matBrass);
  lidHasp.position.set(0, -0.004 * S, L.binD + 0.022 * S);
  lidOffset.add(lidHasp);
  lidHaspGeo.dispose();

  // Top-Down Lid Emblem Decal (top_down polish)
  const matTopDecal = makeCanvasDecal('mat_bin_top_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#242930';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SCRAP', w * 0.5, h * 0.44, w * 0.62);
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('04', w * 0.5, h * 0.66, w * 0.5);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.1 });

  mountSurfaceDecal('bin_lid_top_emblem', lidMesh, matTopDecal, [0.24 * S, 0.24 * S], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    conformToSurface: 'auto',
    parent: lidOffset
  });

  // 5. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.18 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.binD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('side_mount_l', animGroup, [L.binW * 0.5 + 0.025 * S, L.bodyCenterY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_scrap_bin_body',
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