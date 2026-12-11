// Asset: turbo_boost_pad | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Kinetic Speed Trigger
// Articulated launch deck (lid_pivot), inductive core (core_pivot), and flareable aero-boosters

export const meta = {
  id: 'turbo_boost_pad',
  name: 'Turbo Boost Pad',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'speed_trigger', 'kinetic_launcher', 'customizable_colorway'],
  sceneTags: ['turbo', 'boost', 'pad', 'trigger', 'racing', 'arcade', 'scifi', 'speed'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed energy bay center for inductive core VFX or status pickups',
    top_stack: 'Top center of the articulated launch deck for props or pickup items',
    slot_1: 'Rear entry threshold anchor for thruster trail or speed-line VFX',
    slot_2: 'Front exit threshold anchor for launch burst or impulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arcade_cyan',
      options: ['arcade_cyan', 'nitro_amber', 'hyper_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    padLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.40,
      max: 2.40,
      step: 0.10
    },
    chevronCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSideBoosters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggered: {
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
      label: 'Arcade Cyan Boost Pad',
      values: { colorway: 'arcade_cyan', accentColor: '', padLength: 1.85, chevronCount: 3, hasSideBoosters: true, triggered: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Nitro Strip',
      values: { colorway: 'nitro_amber', accentColor: '', padLength: 1.40, chevronCount: 2, hasSideBoosters: false, triggered: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Hyper Overdrive Launcher',
      values: { colorway: 'hyper_magenta', accentColor: '', padLength: 2.40, chevronCount: 4, hasSideBoosters: true, triggered: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Circuit Overclock',
      values: { colorway: 'arcade_cyan', accentColor: '#00E5FF', padLength: 2.00, chevronCount: 3, hasSideBoosters: true, triggered: 0.8, nightMode: true }
    },
    alt_silhouette: {
      label: 'Slim Quad-Chevron Strip',
      values: { colorway: 'nitro_amber', accentColor: '#FF9E2C', padLength: 1.70, chevronCount: 4, hasSideBoosters: false, triggered: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'spring_bounce_pad',
    'checkpoint_laser_gate',
    'hazard_bumper_post',
    'speed_ring_booster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arcade_cyan', 'nitro_amber', 'hyper_magenta'], 'arcade_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const padLength = clamp(options.padLength, 1.40, 2.40, 1.85);
  const chevronCount = clampInt(options.chevronCount, 2, 4, 3);
  const hasSideBoosters = options.hasSideBoosters !== undefined ? Boolean(options.hasSideBoosters) : true;
  const triggered = clamp(options.triggered, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, padLength, chevronCount, hasSideBoosters, triggered, nightMode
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
    arcade_cyan:   { chassis: '#2D3440', trim: '#2F6FD6', rubber: '#232830', metal: '#B8C4D0', glow: '#00E5FF', stripe: '#FFD166' },
    nitro_amber:   { chassis: '#343138', trim: '#D95D2B', rubber: '#262429', metal: '#C4B8A8', glow: '#FF9E2C', stripe: '#FFF3B0' },
    hyper_magenta: { chassis: '#292638', trim: '#7A3FD6', rubber: '#1F1D29', metal: '#BCC2D6', glow: '#FF3B6B', stripe: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.arcade_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.60, 2.45);
  const padW = 1.24;
  const padL = padLength;
  const skirtH = 0.036;
  const deckH = 0.135;
  const borderW = 0.115;
  const recessD = 0.072;
  const deckBaseY = skirtH - 0.008;
  const deckTopY = deckBaseY + deckH;
  const recessFloorY = deckTopY - recessD;
  const innerW = padW - borderW * 2;
  const innerL = padL - borderW * 2;
  const rampD = 0.24;
  const rampH = deckTopY - 0.014;
  const hingeZ = -innerL * 0.5 + 0.035;
  const trayW = innerW - 0.036;
  const trayL = innerL - 0.042;
  const trayH = 0.036;
  const railW = 0.11;
  const railH = 0.072;
  const rBolt = 0.016;
  const rHinge = 0.022;
  const rNozzle = 0.056;
  const rCore = 0.125;
  const rCable = 0.016;

  const L = strictLayout({
    smoothVal, padW, padL, skirtH, deckH, borderW, recessD,
    deckBaseY, deckTopY, recessFloorY, innerW, innerL,
    rampD, rampH, hingeZ, trayW, trayL, trayH,
    railW, railH, rBolt, rHinge, rNozzle, rCore, rCable,
    chevronCount, hasSideBoosters
  });

  const matChassis = makeMat('mat_pad_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.66, metalness: 0.16,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pad_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.08,
    weathering: 'subtle'
  });
  const matRubber = makeMat('mat_pad_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pad_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_pad_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pad_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.16,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  registerMaterialEffect(matGlow, { pulseHz: 2.2, pulseAmpRange: [0.75, 1.25] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arcade_cyan;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pad_chassis) matByName.mat_pad_chassis.color.set(p.chassis);
    if (matByName.mat_pad_trim) matByName.mat_pad_trim.color.set(p.trim);
    if (matByName.mat_pad_rubber) matByName.mat_pad_rubber.color.set(p.rubber);
    if (matByName.mat_pad_metal) matByName.mat_pad_metal.color.set(p.metal);
    if (matByName.mat_pad_glow) {
      matByName.mat_pad_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pad_glow, gHex, 0.45);
      setNightEmissive(matByName.mat_pad_glow, gHex, 1.45);
    }
  });

  // 1. Primary Base Skirt & Recessed Armored Chassis
  const skirtGeo = makeRoundedBox(L.padW + 0.14, L.skirtH, L.padL + 0.10, 0.016, 2, L.smoothVal);
  const skirtMesh = markNamedPart(makeMesh('pad_floor_skirt', skirtGeo, matRubber));
  skirtMesh.position.set(0, L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const deckGeo = makeRecessedPanel(L.padW, L.deckH, L.padL, L.borderW, L.recessD, 0.018, { upAxis: '+y' });
  const deckMesh = markNamedPart(makeMesh('pad_chassis_deck', deckGeo, matChassis));
  deckMesh.position.set(0, L.deckBaseY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  // 2. Front (+Z Exit) & Rear (-Z Entry) Sculpted Approach Ramps
  const rampPts = [[0, 0], [L.rampD, 0], [L.rampD, 0.020], [0, L.rampH]];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.padW - 0.18, 0.010, {
    axis: 'x', cornerRadius: 0.008, bevelSegments: 2
  }));
  const frontRamp = markNamedPart(makeMesh('pad_ramp_front', rampGeo, matRubber));
  frontRamp.position.set(0, 0.008, L.padL * 0.5 - 0.018);
  animGroup.add(frontRamp);

  const rearRamp = markNamedPart(makeMesh('pad_ramp_rear', rampGeo, matRubber));
  rearRamp.rotation.y = Math.PI;
  rearRamp.position.set(0, 0.008, -L.padL * 0.5 + 0.018);
  animGroup.add(rearRamp);
  rampGeo.dispose();

  // 3. Side Bumper Rails, Corner Anchor Plates & Chunky Hardware Bolts
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.railH, L.padL - 0.14, 0.018, 2, L.smoothVal));
  const anchorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, L.deckH + 0.022, 0.15, 0.014, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.08, 0.022, 6);

  const railMeshes = [];
  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const rail = markNamedPart(makeMesh(`pad_rail_${tag}`, railGeo, matTrim));
    rail.position.set(sx * (L.padW * 0.5 + 0.018), L.deckTopY + L.railH * 0.28, 0);
    animGroup.add(rail);
    railMeshes.push({ mesh: rail, tag, sx, sideIdx });

    for (const sz of [-1, 1]) {
      const zTag = sz > 0 ? 'f' : 'b';
      const anchor = makeMesh(`pad_anchor_${tag}_${zTag}`, anchorGeo, matMetal);
      anchor.position.set(sx * (L.padW * 0.5 - 0.022), L.deckBaseY + L.deckH * 0.5 + 0.006, sz * (L.padL * 0.5 - 0.075));
      animGroup.add(anchor);

      const bolt = makeMesh(`pad_bolt_${tag}_${zTag}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.padW * 0.5 - 0.022), L.deckTopY + 0.024, sz * (L.padL * 0.5 - 0.075));
      animGroup.add(bolt);
    }
  }
  railGeo.dispose(); anchorGeo.dispose(); boltGeo.dispose();

  // Side Hazard Stripe Decals (+Y on Bumper Rails)
  const matHazardDecal = makeCanvasDecal('mat_pad_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 24 - h * 0.65, h);
      ctx2d.lineTo(x - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.12 });

  for (const rObj of railMeshes) {
    mountSurfaceDecal(`pad_rail_stripe_${rObj.tag}`, rObj.mesh, matHazardDecal, [L.railW * 0.66, L.padL * 0.62], {
      face: '+y',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // 4. Rear Power Junction Bulkhead, Conduits & Serial Spec Plate (Back-3/4 Polish)
  const juncW = 0.44;
  const juncH = 0.115;
  const juncD = 0.13;
  const juncGeo = bakeConvexEdgeHighlight(makeRoundedBox(juncW, juncH, juncD, 0.016, 2, L.smoothVal));
  const juncMesh = markNamedPart(makeMesh('pad_rear_junction', juncGeo, matChassis));
  juncMesh.position.set(0, L.deckBaseY + juncH * 0.5 + 0.028, -L.padL * 0.5 - 0.024);
  animGroup.add(juncMesh);
  juncGeo.dispose();

  const strobeGeo = makeRoundedBox(0.056, 0.024, 0.022, 0.006, 1, 2.2);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const strobe = makeMesh(`pad_rear_strobe_${tag}`, strobeGeo, matGlow, false);
    strobe.position.set(sx * (juncW * 0.34), L.deckBaseY + juncH + 0.022, -L.padL * 0.5 - 0.032);
    animGroup.add(strobe);

    const cableGeo = makeTaperedTube([
      [sx * (juncW * 0.44), L.deckBaseY + 0.068, -L.padL * 0.5 - 0.035],
      [sx * (juncW * 0.68), L.deckBaseY + 0.052, -L.padL * 0.5 - 0.055],
      [sx * (L.padW * 0.42), L.deckBaseY + 0.058, -L.padL * 0.5 + 0.025]
    ], L.rCable, 10, 8);
    animGroup.add(makeMesh(`pad_rear_conduit_${tag}`, cableGeo, matRubber));
    cableGeo.dispose();
  }
  strobeGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_pad_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F0F6FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TURBO-X', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('BOOST UNIT 01', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('pad_rear_spec_plate', juncMesh, matSpecDecal, [0.28, 0.072], {
    face: '-z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // 5. Standard Energy Core Node (core_pivot - prismatic_slide upward on trigger)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.recessFloorY + 0.018, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [0, 0.08] },
    defaultOpenRatio: triggered
  }));
  const coreOffset = makeOffsetGroup(corePivot, 'core_offset', { pos: [0, triggered * 0.048, 0] });

  const coreProfile = [
    [0, 0], [L.rCore * 0.92, 0], [L.rCore, 0.018], [L.rCore * 0.78, 0.036], [L.rCore * 0.45, 0.046], [0, 0.046]
  ];
  const coreGeo = bakeConvexEdgeHighlight(makeLatheProfile(coreProfile, 16));
  const coreMesh = markNamedPart(makeMesh('pad_energy_core', coreGeo, matGlow, false));
  coreOffset.add(coreMesh);
  coreGeo.dispose();

  const coilRingGeo = new THREE.TorusGeometry(L.rCore * 1.18, 0.014, 8, 18);
  for (const [ci, cz] of [-0.28, 0.28].entries()) {
    const ring = makeMesh(`pad_coil_ring_${ci + 1}`, coilRingGeo, matMetal);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, 0.014, cz);
    coreOffset.add(ring);
  }
  coilRingGeo.dispose();

  // 6. Articulated Launch Deck (lid_pivot at rear rim -> rotates -X upward on trigger)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.deckTopY - 0.012, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 0] },
    defaultOpenRatio: triggered
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-triggered * 0.36, 0, 0] });

  const trayCenterZ = L.trayL * 0.5 - 0.012;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW, L.trayH, L.trayL, 0.012, 2, L.smoothVal));
  const trayMesh = markNamedPart(makeMesh('pad_launch_tray', trayGeo, matChassis));
  trayMesh.position.set(0, -L.trayH * 0.25, trayCenterZ);
  lidOffset.add(trayMesh);
  trayGeo.dispose();

  const knuckleGeo = new THREE.CylinderGeometry(L.rHinge, L.rHinge, 0.14, 10);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`pad_hinge_knuckle_${tag}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.trayW * 0.34), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW * 0.94, 0.028, 0.068, 0.008, 1, 2.6));
  const lipMesh = makeMesh('pad_launch_lip', lipGeo, matMetal);
  lipMesh.position.set(0, 0.012, L.trayL - 0.036);
  lidOffset.add(lipMesh);
  lipGeo.dispose();

  // Sculpted Forward-Pointing (+Z) Glowing V-Chevrons
  const chevSpacing = (L.trayL - 0.26) / L.chevronCount;
  const wingLen = L.trayW * 0.43;
  const wingYaw = 0.46;
  const housingWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(wingLen, 0.022, 0.095, 0.006, 1, 2.4));
  const glowWingGeo = makeRoundedBox(wingLen * 0.92, 0.018, 0.056, 0.005, 1, 2.2);
  const apexGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038, 0)));

  for (let i = 0; i < L.chevronCount; i++) {
    const zBase = 0.18 + (i + 0.5) * chevSpacing;
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const wx = sx * (wingLen * 0.44 * Math.cos(wingYaw));
      const wz = zBase - wingLen * 0.44 * Math.sin(wingYaw);

      const hWing = makeMesh(`pad_chevron_housing_${i + 1}_${tag}`, housingWingGeo, matMetal);
      hWing.position.set(wx, 0.014, wz);
      hWing.rotation.y = sx * wingYaw;
      lidOffset.add(hWing);

      const gWing = makeMesh(`pad_chevron_glow_${i + 1}_${tag}`, glowWingGeo, matGlow, false);
      gWing.position.set(wx, 0.026, wz);
      gWing.rotation.y = sx * wingYaw;
      lidOffset.add(gWing);
    }
    const apex = makeMesh(`pad_chevron_apex_${i + 1}`, apexGeo, matGlow, false);
    apex.scale.set(1.1, 0.42, 1.35);
    apex.position.set(0, 0.026, zBase + 0.022);
    lidOffset.add(apex);
  }
  housingWingGeo.dispose(); glowWingGeo.dispose(); apexGeo.dispose();

  // Flush Polycarbonate Protective Diffuser Strips (Stepped clear above chevron housings)
  const lensGeo = makeRoundedBox(L.trayW * 0.86, 0.012, L.trayL * 0.86, 0.005, 1, 2.2);
  const lensMesh = makeMesh('pad_lens_cover', lensGeo, matGlass, false);
  lensMesh.position.set(0, 0.044, trayCenterZ);
  lidOffset.add(lensMesh);
  lensGeo.dispose();

  // 7. Optional Articulated Side Aero-Booster Rails & Rear Thruster Nozzles
  if (L.hasSideBoosters) {
    const flapLen = L.padL * 0.68;
    const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078, 0.095, flapLen, 0.014, 2, L.smoothVal));
    const capFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042, 0.068, 0.11, 0.008, 1, 2.4));
    const nozzleProfile = [
      [0, 0], [L.rNozzle * 0.72, 0], [L.rNozzle, 0.032], [L.rNozzle * 0.86, 0.135],
      [L.rNozzle * 0.62, 0.145], [0, 0.145]
    ];
    const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile(nozzleProfile, 14));
    const nozzleGlowGeo = new THREE.CylinderGeometry(L.rNozzle * 0.56, L.rNozzle * 0.56, 0.016, 12);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const flapPivot = markNamedPart(mountPivotAtLocal(`flap_${tag}_pivot`, animGroup, [
        sx * (L.padW * 0.5 + 0.068), L.deckTopY + 0.012, 0
      ], {
        role: 'aero_deflector',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['z'],
        limitsDeg: { z: sx > 0 ? [-35, 5] : [-5, 35] },
        defaultOpenRatio: triggered
      }));
      const flapOffset = makeOffsetGroup(flapPivot, `flap_${tag}_offset`, {
        rot: [0, 0, -sx * triggered * 0.42]
      });

      const flapMesh = markNamedPart(makeMesh(`pad_booster_pod_${tag}`, flapGeo, matTrim));
      flapMesh.position.set(sx * 0.036, 0.032, 0);
      flapOffset.add(flapMesh);

      for (const bz of [-flapLen * 0.34, flapLen * 0.34]) {
        const bracket = makeStrutBetween(
          `pad_booster_bracket_${tag}_${bz > 0 ? 'f' : 'b'}`,
          [-sx * 0.032, -0.018, bz],
          [sx * 0.032, 0.022, bz],
          0.018,
          matMetal,
          { embed: 0.018, parent: flapOffset }
        );
        void bracket;
      }

      const finSpan = flapLen * 0.72;
      for (let fi = 0; fi < L.chevronCount; fi++) {
        const fz = -finSpan * 0.5 + (L.chevronCount > 1 ? (fi / (L.chevronCount - 1)) * finSpan : 0);
        const fin = makeMesh(`pad_cap_fin_${tag}_${fi + 1}`, capFinGeo, matMetal);
        fin.position.set(sx * 0.072, 0.048, fz);
        flapOffset.add(fin);
      }

      const nozzle = makeMesh(`pad_nozzle_${tag}`, nozzleGeo, matMetal);
      nozzle.rotation.x = -Math.PI * 0.5;
      nozzle.position.set(sx * 0.038, 0.034, -flapLen * 0.5 + 0.025);
      flapOffset.add(nozzle);

      const nGlow = makeMesh(`pad_nozzle_glow_${tag}`, nozzleGlowGeo, matGlow, false);
      nGlow.rotation.x = Math.PI * 0.5;
      nGlow.position.set(sx * 0.038, 0.034, -flapLen * 0.5 - 0.112);
      flapOffset.add(nGlow);
    }
    flapGeo.dispose(); capFinGeo.dispose(); nozzleGeo.dispose(); nozzleGlowGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.recessFloorY + 0.035, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.056, trayCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.deckTopY + 0.025, -L.padL * 0.42], [0, 0, 0], {
    accepts: ['vfx_thruster', 'vfx_trail']
  });
  addSocket('slot_2', animGroup, [0, L.deckTopY + 0.025, L.padL * 0.42], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_trail']
  });

  addAutoCollider(animGroup, {
    name: 'col_pad_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_pad_launch_deck',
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