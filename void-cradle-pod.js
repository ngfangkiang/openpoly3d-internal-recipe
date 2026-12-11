// Asset: void_cradle_pod | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'void_cradle_pod',
  name: 'Void Cradle Pod',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'spawn_trigger', 'customizable_colorway'],
  sceneTags: ['scifi', 'void', 'pod', 'cradle', 'stasis', 'trigger', 'futuristic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the recessed stasis cradle for a void core, relic, or pickup',
    top_stack: 'Top crown of the hinged canopy shell for status beacons or small props',
    slot_1: 'Front-right telemetry rail port for auxiliary data modules',
    slot_2: 'Rear-left power conduit port for umbilical cables'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_void',
      options: ['obsidian_void', 'aether_white', 'crimson_rift']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cradleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.28,
      max: 1.92,
      step: 0.04
    },
    hasVoidCore: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Void Cradle',
      values: { colorway: 'obsidian_void', accentColor: '', cradleWidth: 1.56, hasVoidCore: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Aether Pod',
      values: { colorway: 'aether_white', accentColor: '', cradleWidth: 1.28, hasVoidCore: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Crimson Rift Pod',
      values: { colorway: 'crimson_rift', accentColor: '', cradleWidth: 1.92, hasVoidCore: true, openAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Active Void Resonance',
      values: { colorway: 'obsidian_void', accentColor: '#00E5FF', cradleWidth: 1.64, hasVoidCore: true, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Empty Clinical Shell',
      values: { colorway: 'aether_white', accentColor: '#FF3B6B', cradleWidth: 1.76, hasVoidCore: false, openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'void_stabilizer_pylon',
    'stasis_telemetry_console',
    'quantum_power_cell',
    'dimensional_rift_gate'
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
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_void', 'aether_white', 'crimson_rift'], 'obsidian_void');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cradleWidth = clamp(options.cradleWidth, 1.28, 1.92, 1.56);
  const hasVoidCore = options.hasVoidCore !== undefined ? Boolean(options.hasVoidCore) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cradleWidth, hasVoidCore, openAmount, nightMode, scale: scaleVal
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
    obsidian_void: {
      hull: '#323846',
      plinth: '#232833',
      metal: '#8F9BA8',
      trim: '#D4A24C',
      pad: '#3F485C',
      glass: '#8FD3F4',
      core: '#B366FF'
    },
    aether_white: {
      hull: '#E4ECF4',
      plinth: '#485262',
      metal: '#B4C0CE',
      trim: '#D4A24C',
      pad: '#334054',
      glass: '#A6E3FF',
      core: '#00E5FF'
    },
    crimson_rift: {
      hull: '#4A2B36',
      plinth: '#2A2229',
      metal: '#7D8594',
      trim: '#E09F3E',
      pad: '#3B2D37',
      glass: '#FF9EB5',
      core: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_void;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const baseW = cradleWidth * S;
  const baseH = 0.44 * S;
  const baseD = 0.84 * S;
  const footH = 0.055 * S;
  const plinthH = 0.11 * S;
  const plinthTopY = footH + plinthH - 0.012 * S;
  const basinBotY = plinthTopY - 0.010 * S;
  const cavityFloorY = basinBotY + baseH * 0.28;
  const lidH = 0.16 * S;
  const archH = 0.20 * S;
  const lidHingeY = basinBotY + baseH;
  const lidHingeZ = -baseD * 0.5;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, plinthH, plinthTopY,
    basinBotY, cavityFloorY, lidH, archH, lidHingeY, lidHingeZ, smooth
  });

  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_pod_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.84, metalness: 0.04,
    microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_pod_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPad = makeMat('mat_pod_liner', 'cloth_accent', {
    color: pal.pad, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.15,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_void;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_plinth) matByName.mat_pod_plinth.color.set(p.plinth);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_liner) matByName.mat_pod_liner.color.set(p.pad);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(cHex);
      setDayEmissive(matByName.mat_pod_core, cHex, 0.35);
      setNightEmissive(matByName.mat_pod_core, cHex, 1.55);
    }
  });

  // 1. Landing Feet & Stepped Base Plinth
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.footH, 0.18 * S, 0.016 * S, 2, L.smooth));
  const cornerClampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, 0], [0.075 * S, 0], [0.055 * S, 0.14 * S], [-0.055 * S, 0.14 * S]],
    0.048 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.01 * S, bevelSegments: 2 }
  ));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`pod_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
      foot.position.set(sx * (L.baseW * 0.41), L.footH * 0.5, sz * (L.baseD * 0.39));
      animGroup.add(foot);

      const clampLug = makeMesh(`pod_plinth_lug_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerClampGeo, matMetal);
      clampLug.position.set(sx * (L.baseW * 0.46), L.footH * 0.65, sz * (L.baseD * 0.49));
      animGroup.add(clampLug);
    }
  }
  footGeo.dispose();
  cornerClampGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW * 1.04, L.plinthH, L.baseD * 1.06, 0.024 * S, 2, L.smooth, 0.94)
  );
  const plinthMesh = markNamedPart(makeMesh('pod_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.012 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 2. Hollow Cradle Basin & Interior Bolsters
  const basinGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD,
    0.095 * S, L.baseH * 0.72, 0.024 * S,
    { upAxis: '+y' }
  );
  const basinMesh = markNamedPart(makeMesh('pod_cradle_basin', basinGeo, matHull));
  basinMesh.position.set(0, L.basinBotY + L.baseH * 0.5, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  const innerW = L.baseW - 0.22 * S;
  const innerD = L.baseD - 0.22 * S;
  const linerGeo = makeRoundedBox(innerW, 0.048 * S, innerD, 0.018 * S, 2, L.smooth);
  const linerMesh = markNamedPart(makeMesh('pod_interior_liner', linerGeo, matPad));
  linerMesh.position.set(0, L.cavityFloorY + 0.018 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const bolsterGeo = makeRoundedBox(0.14 * S, 0.056 * S, innerD * 0.86, 0.020 * S, 2, 2.2);
  for (const [bIdx, bx] of [-innerW * 0.34, 0, innerW * 0.34].entries()) {
    const bolster = makeMesh(`pod_cradle_bolster_${bIdx + 1}`, bolsterGeo, matPad);
    bolster.position.set(bx, L.cavityFloorY + 0.048 * S, 0);
    animGroup.add(bolster);
  }
  bolsterGeo.dispose();

  const headRestGeo = makeRoundedBox(0.19 * S, 0.095 * S, innerD * 0.72, 0.032 * S, 2, 2.2);
  const headRest = makeMesh('pod_head_cushion', headRestGeo, matPad);
  headRest.position.set(innerW * 0.38, L.cavityFloorY + 0.082 * S, 0);
  headRest.rotation.z = 0.24;
  animGroup.add(headRest);
  headRestGeo.dispose();

  const glowRailGeo = makeRoundedBox(innerW * 0.88, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`pod_cavity_glow_${sz > 0 ? 'f' : 'b'}`, glowRailGeo, matCore, false);
    rail.position.set(0, L.cavityFloorY + 0.048 * S, sz * (innerD * 0.45));
    animGroup.add(rail);
  }
  glowRailGeo.dispose();

  // 3. Exterior Armored Cheek Guards, Power Conduits & Asymmetric Sensor Mast
  const cheekPts = [
    [-L.baseD * 0.42, 0],
    [L.baseD * 0.42, 0],
    [L.baseD * 0.36, L.baseH * 0.88],
    [-L.baseD * 0.36, L.baseH * 0.88]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.056 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.025 * S, bevelSegments: 2
  }));
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = makeMesh(`pod_side_armor_${tag}`, cheekGeo, matMetal);
    cheek.position.set(sx * (L.baseW * 0.5 + 0.014 * S), L.basinBotY + 0.02 * S, 0);
    animGroup.add(cheek);

    const conduitPts = [
      [sx * (L.baseW * 0.48), L.plinthTopY - 0.02 * S, -0.18 * S],
      [sx * (L.baseW * 0.5 + 0.085 * S), L.plinthTopY + 0.10 * S, -0.18 * S],
      [sx * (L.baseW * 0.5 + 0.085 * S), L.plinthTopY + 0.28 * S, 0.04 * S],
      [sx * (L.baseW * 0.48), L.plinthTopY + 0.30 * S, 0.14 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.024 * S, 16, 10, { profile: 'round' });
    const conduit = makeMesh(`pod_side_conduit_${tag}`, conduitGeo, matPlinth);
    animGroup.add(conduit);
    conduitGeo.dispose();

    makeStrutBetween(
      `pod_grab_handle_${tag}`,
      [sx * (L.baseW * 0.5 + 0.055 * S), L.basinBotY + L.baseH * 0.58, -0.16 * S],
      [sx * (L.baseW * 0.5 + 0.055 * S), L.basinBotY + L.baseH * 0.58, 0.16 * S],
      0.014 * S, matTrim, { parent: animGroup, embed: 0.012 * S }
    );

    for (const sz of [-1, 1]) {
      const rv = makeMesh(`pod_side_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.baseW * 0.5 + 0.042 * S), L.basinBotY + L.baseH * 0.78, sz * (L.baseD * 0.28));
      animGroup.add(rv);
    }
  }
  cheekGeo.dispose();
  rivetGeo.dispose();

  // Asymmetric Right-Side Diagnostic Sensor Mast (outside lid X-envelope)
  const mastBaseX = -L.baseW * 0.5 - 0.075 * S;
  const mastBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.068 * S, 0.085 * S, 0.010 * S, 2, L.smooth));
  const mastBracket = markNamedPart(makeMesh('pod_sensor_bracket', mastBracketGeo, matMetal));
  mastBracket.position.set(mastBaseX + 0.03 * S, L.basinBotY + L.baseH * 0.76, -0.18 * S);
  animGroup.add(mastBracket);
  mastBracketGeo.dispose();

  const mastPts = [
    [mastBaseX, L.basinBotY + L.baseH * 0.78, -0.18 * S],
    [mastBaseX - 0.025 * S, L.lidHingeY + 0.16 * S, -0.20 * S],
    [mastBaseX - 0.015 * S, L.lidHingeY + 0.34 * S, -0.16 * S]
  ];
  const mastGeo = makeTaperedTube(mastPts, [0.020 * S, 0.015 * S, 0.011 * S], 10, 8);
  const mastMesh = makeMesh('pod_sensor_mast', mastGeo, matMetal);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const mastBeacon = makeMesh(
    'pod_sensor_beacon',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
    matCore, false
  );
  mastBeacon.position.set(mastBaseX - 0.015 * S, L.lidHingeY + 0.36 * S, -0.16 * S);
  animGroup.add(mastBeacon);

  // 4. Front Telemetry Console, Clasps & Decal (+Z)
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.24 * S, 0.11 * S, 0.018 * S, 2, L.smooth, 0.92));
  const consoleMesh = markNamedPart(makeMesh('pod_front_console', consoleGeo, matMetal));
  consoleMesh.position.set(0, L.basinBotY + L.baseH * 0.46, L.baseD * 0.5 + 0.032 * S);
  consoleMesh.rotation.x = -0.14;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matTelemetryDecal = makeCanvasDecal('mat_pod_telemetry_ui', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1320';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VOID CRADLE // READY', w * 0.5, 62, w - 44);
    ctx2d.strokeStyle = '#B366FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    for (let x = 36; x <= w - 36; x += 12) {
      const y = 136 + Math.sin(x * 0.05) * 28;
      if (x === 36) ctx2d.moveTo(x, y);
      else ctx2d.lineTo(x, y);
    }
    ctx2d.stroke();
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(40, h - 54, w * 0.55, 20);
    ctx2d.fillStyle = '#E4ECF4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('98.4%', w - 36, h - 36, 130);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.22, metalness: 0.1,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.28,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95
  });

  mountSurfaceDecal('pod_console_screen', consoleMesh, matTelemetryDecal, [0.34 * S, 0.16 * S], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: consoleMesh
  });

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.13 * S, 0.044 * S, 0.010 * S, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`pod_front_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matTrim);
    clasp.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.068 * S, L.baseD * 0.5 + 0.012 * S);
    animGroup.add(clasp);
  }
  claspGeo.dispose();

  const lockGem = makeMesh(
    'pod_lock_indicator',
    bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0))),
    matCore, false
  );
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.024 * S);
  animGroup.add(lockGem);

  // 5. Rear Reactor Cooling Fins & Power Manifold (-Z, below hinge clearance)
  const rearManifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.62, L.baseH * 0.56, 0.095 * S, 0.016 * S, 2, L.smooth));
  const rearManifold = markNamedPart(makeMesh('pod_rear_manifold', rearManifoldGeo, matPlinth));
  rearManifold.position.set(0, L.basinBotY + L.baseH * 0.36, -L.baseD * 0.5 - 0.032 * S);
  animGroup.add(rearManifold);
  rearManifoldGeo.dispose();

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.baseH * 0.44, 0.065 * S, 0.006 * S, 1, 2.5));
  for (let i = -2; i <= 2; i++) {
    const fin = makeMesh(`pod_rear_fin_${i + 3}`, finGeo, matMetal);
    fin.position.set(i * 0.095 * S, L.basinBotY + L.baseH * 0.36, -L.baseD * 0.5 - 0.072 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.075 * S, 0.012 * S, 2, L.smooth));
  const rPin = 0.018 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.14 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const knuckle = makeMesh(`pod_hinge_knuckle_${tag}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(sx * (L.baseW * 0.30), L.lidHingeY - 0.012 * S, L.lidHingeZ - 0.018 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`pod_hinge_pin_${tag}`, hingePinGeo, matTrim);
    pin.position.set(sx * (L.baseW * 0.30), L.lidHingeY, L.lidHingeZ - 0.018 * S);
    animGroup.add(pin);
  }
  hingeKnuckleGeo.dispose();
  hingePinGeo.dispose();

  // 6. Optional Internal Void Core (core_pivot)
  if (hasVoidCore) {
    const emitterPedestalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.24 * S, 0.012 * S, 2, L.smooth));
    const emitterPedestal = markNamedPart(makeMesh('pod_core_emitter', emitterPedestalGeo, matMetal));
    emitterPedestal.position.set(0, L.cavityFloorY + 0.048 * S, 0);
    animGroup.add(emitterPedestal);
    emitterPedestalGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.cavityFloorY + 0.18 * S, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.7 }
    }));

    const rCore = 0.088 * S;
    const coreMesh = markNamedPart(makeMesh(
      'pod_void_crystal',
      bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 1))),
      matCore, false
    ));
    coreMesh.userData.allowFloat = true;
    corePivot.add(coreMesh);

    const rRingInner = 0.135 * S;
    const ringInner = makeMesh('pod_core_ring_inner', new THREE.TorusGeometry(rRingInner, 0.011 * S, 8, 22), matTrim, false);
    ringInner.rotation.set(0.65, 0.3, 0);
    ringInner.userData.allowFloat = true;
    corePivot.add(ringInner);

    const rRingOuter = 0.175 * S;
    const ringOuter = makeMesh('pod_core_ring_outer', new THREE.TorusGeometry(rRingOuter, 0.009 * S, 8, 24), matMetal, false);
    ringOuter.rotation.set(-0.55, 0.85, 0.35);
    ringOuter.userData.allowFloat = true;
    corePivot.add(ringOuter);
  }

  // 7. Hinged Vaulted Canopy (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  const endCapW = L.baseW * 0.24;
  const endCapGeo = makeVaultedChestBox(endCapW, endCapW * 1.02, L.lidH, L.baseD, L.baseD * 1.02, L.archH, {
    hollow: true, wallThickness: 0.036 * S
  });
  for (const sx of [-1, 1]) {
    const cap = markNamedPart(makeMesh(`pod_canopy_hood_${sx > 0 ? 'l' : 'r'}`, endCapGeo, matHull));
    cap.position.set(sx * (L.baseW * 0.5 - endCapW * 0.5), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(cap);
  }
  endCapGeo.dispose();

  const glassW = L.baseW - endCapW * 1.88;
  const glassGeo = makeVaultedChestBox(glassW, glassW * 1.01, L.lidH * 0.90, L.baseD * 0.90, L.baseD * 0.90, L.archH * 0.88, {
    hollow: true, wallThickness: 0.022 * S
  });
  const glassMesh = markNamedPart(makeMesh('pod_canopy_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidH * 0.45, L.baseD * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.068 * S, 0.072 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.028 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.028 * S }
  ));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`pod_canopy_rib_${sx > 0 ? 'l' : 'r'}`, ribGeo, matMetal);
    rib.position.set(sx * (L.baseW * 0.26), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.032 * S, 0.088 * S, 0.010 * S, 2, L.smooth));
  const spineMesh = markNamedPart(makeMesh('pod_canopy_spine', spineGeo, matTrim));
  spineMesh.position.set(0, L.lidH + L.archH + 0.004 * S, L.baseD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const frontTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.96, 0.044 * S, 0.046 * S, 0.010 * S, 2, L.smooth));
  const frontTrim = makeMesh('pod_canopy_lip', frontTrimGeo, matMetal);
  frontTrim.position.set(0, 0.022 * S, L.baseD + 0.006 * S);
  lidOffset.add(frontTrim);
  frontTrimGeo.dispose();

  const latchClawGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.034 * S, 0.008 * S, 2, L.smooth));
  const latchClaw = makeMesh('pod_canopy_latch', latchClawGeo, matTrim);
  latchClaw.position.set(0, -0.008 * S, L.baseD + 0.020 * S);
  lidOffset.add(latchClaw);
  latchClawGeo.dispose();

  // Coupled Left-Side Hydraulic Lift Actuator
  buildTelescopingPiston(
    'pod_lid_piston',
    animGroup, [L.baseW * 0.5 + 0.036 * S, L.basinBotY + L.baseH * 0.42, L.lidHingeZ + 0.24 * S],
    lidOffset, [L.baseW * 0.5 + 0.036 * S, 0.06 * S, 0.36 * S],
    [0.020 * S, 0.012 * S],
    { cylinder: matPlinth, rod: matMetal },
    { maxStrokeRatio: 2.1, embed: 0.012 * S }
  );

  // 8. Sockets & Colliders
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.022 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.32, L.basinBotY + L.baseH * 0.52, L.baseD * 0.5 + 0.03 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.26, L.basinBotY + L.baseH * 0.36, -L.baseD * 0.5 - 0.05 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(basinMesh, {
    name: 'col_pod_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_pod_canopy',
    type: 'box',
    parentNode: lidOffset,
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