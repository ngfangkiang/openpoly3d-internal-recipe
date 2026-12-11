// Asset: claymore_directional_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (kinetic_trap_trigger) | Rig: hinge_mechanism
// Curved tactical directional mine prop with scissor legs, top hinged arming guard, optional laser pod & remote clacker kit.

export const meta = {
  id: 'claymore_directional_mine',
  name: 'Claymore Directional Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'interactive_guard', 'customizable_colorway'],
  sceneTags: ['tactical', 'mine', 'trap', 'trigger', 'gameplay', 'military', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed arming switch bay under the hinged safety cover',
    top_stack: 'Top of hinged safety cover for small status markers or tags',
    vfx_muzzle: 'Front convex directional blast face (+Z) for trigger or warning VFX',
    slot_1: 'Right-side tactical rail mount for auxiliary sensor or beacon modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'desert_tan', 'tactical_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.52,
      min: 0.42,
      max: 0.66,
      step: 0.02
    },
    tacticalKit: {
      type: 'select',
      group: 'structure',
      default: 'full_kit',
      options: ['bare_mine', 'laser_pod', 'clacker_spool', 'full_kit']
    },
    openAmount: {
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
      min: 0.65,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Armed Claymore',
      values: { colorway: 'olive_drab', accentColor: '', bodyWidth: 0.52, tacticalKit: 'full_kit', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Mine',
      values: { colorway: 'olive_drab', accentColor: '', bodyWidth: 0.42, tacticalKit: 'bare_mine', openAmount: 0.0, nightMode: false, scale: 0.70 }
    },
    grand_max: {
      label: 'Heavy Wide-Arc Claymore',
      values: { colorway: 'desert_tan', accentColor: '', bodyWidth: 0.66, tacticalKit: 'full_kit', openAmount: 0.85, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Stealth Laser Tripwire',
      values: { colorway: 'tactical_stealth', accentColor: '#FF2A4B', bodyWidth: 0.54, tacticalKit: 'laser_pod', openAmount: 0.75, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Remote Clacker Setup',
      values: { colorway: 'desert_tan', accentColor: '#FF9E2C', bodyWidth: 0.58, tacticalKit: 'clacker_spool', openAmount: 0.40, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_tripwire_stake',
    'remote_detonator_clacker',
    'military_ammo_crate',
    'laser_motion_sensor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeCurvedPatch, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'desert_tan', 'tactical_stealth'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.42, 0.66, 0.52);
  const tacticalKit = pick(options.tacticalKit, ['bare_mine', 'laser_pod', 'clacker_spool', 'full_kit'], 'full_kit');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.65, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, tacticalKit, openAmount, nightMode, scale: scaleVal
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
    olive_drab: {
      body: '#4B5D3B',
      rubber: '#2B302C',
      steel: '#3E464F',
      brass: '#C99A45',
      stencil: '#E8DFB5',
      led: '#FF3B4E',
      cable: '#3A4A35'
    },
    desert_tan: {
      body: '#B59B72',
      rubber: '#4A3F32',
      steel: '#4E4B47',
      brass: '#D4A24C',
      stencil: '#2A251E',
      led: '#FF9E2C',
      cable: '#6E5A40'
    },
    tactical_stealth: {
      body: '#323842',
      rubber: '#1E2228',
      steel: '#56606E',
      brass: '#9CA8B8',
      stencil: '#D8E2EC',
      led: '#00E5FF',
      cable: '#252A32'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);

  const hasLaser = tacticalKit === 'laser_pod' || tacticalKit === 'full_kit';
  const hasClacker = tacticalKit === 'clacker_spool' || tacticalKit === 'full_kit';

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.072 * S;
  const bodyCurvX = 0.72 / S;
  const legH = 0.21 * S;
  const bodyCenterY = legH + bodyH * 0.5;
  const bodyTopY = legH + bodyH;
  const legX = bodyW * 0.34;
  const legFootOutX = legX + 0.026 * S;
  const legSpreadZ = 0.145 * S;
  const footH = 0.016 * S;
  const rWell = 0.024 * S;
  const wellOffsetX = bodyW * 0.24;
  const bayW = 0.115 * S;
  const bayH = 0.036 * S;
  const bayD = 0.064 * S;
  const lidHingeY = bodyTopY + bayH;
  const lidHingeZ = -bayD * 0.48;
  const rSpool = 0.062 * S;
  const clackerX = -(bodyW * 0.5 + rSpool + 0.095 * S);
  const clackerZ = -0.055 * S;
  const podX = bodyW * 0.5 + 0.032 * S;
  const podZ = -0.012 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, bodyCurvX, legH, bodyCenterY, bodyTopY,
    legX, legFootOutX, legSpreadZ, footH, rWell, wellOffsetX,
    bayW, bayH, bayD, lidHingeY, lidHingeZ, rSpool, clackerX, clackerZ,
    podX, podZ, hasLaser, hasClacker
  });

  const matBody = makeMat('mat_claymore_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.68,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_claymore_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_claymore_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.34,
    metalness: 0.54,
    hdrMetalness: 0.86,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_claymore_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matCable = makeMat('mat_claymore_cable', 'cloth_accent', {
    color: pal.cable,
    roughness: 0.78,
    metalness: 0.03,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_claymore_glass', 'glass_clear', {
    color: '#9EE4FF',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_claymore_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_claymore_body) matByName.mat_claymore_body.color.set(p.body);
    if (matByName.mat_claymore_rubber) matByName.mat_claymore_rubber.color.set(p.rubber);
    if (matByName.mat_claymore_steel) matByName.mat_claymore_steel.color.set(p.steel);
    if (matByName.mat_claymore_brass) matByName.mat_claymore_brass.color.set(p.brass);
    if (matByName.mat_claymore_cable) matByName.mat_claymore_cable.color.set(p.cable);
    if (matByName.mat_claymore_led) {
      matByName.mat_claymore_led.color.set(gHex);
      setDayEmissive(matByName.mat_claymore_led, gHex, 0.28);
      setNightEmissive(matByName.mat_claymore_led, gHex, 1.65);
    }
  });

  // --- Primary Hull: Curved Directional Casing (+Z Convex Front) ---
  const hullGroup = makeGroup('claymore_hull_group');
  animGroup.add(hullGroup);

  const hullGeo = makeCurvedPatch(L.bodyW, L.bodyH, L.bodyD, L.bodyCurvX, 0.08 / S, { segX: 16, segY: 8 });
  const hullMesh = markNamedPart(makeMesh('claymore_hull', hullGeo, matBody));
  hullMesh.position.set(0, L.bodyCenterY, 0);
  hullGroup.add(hullMesh);
  hullGeo.dispose();

  const rimBandGeo = bakeConvexEdgeHighlight(makeCurvedPatch(L.bodyW * 0.98, 0.022 * S, L.bodyD + 0.014 * S, L.bodyCurvX, 0, { segX: 14, segY: 3 }));
  const topRim = markNamedPart(makeMesh('claymore_top_rim', rimBandGeo, matRubber));
  topRim.position.set(0, L.bodyTopY - 0.014 * S, 0);
  hullGroup.add(topRim);

  const botRim = markNamedPart(makeMesh('claymore_bot_rim', rimBandGeo, matRubber));
  botRim.position.set(0, L.legH + 0.014 * S, 0);
  hullGroup.add(botRim);
  rimBandGeo.dispose();

  // Side corner bumpers embedded into curved edges
  const edgeCurveDropZ = 0.5 * L.bodyCurvX * Math.pow(L.bodyW * 0.48, 2);
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH + 0.010 * S, L.bodyD + 0.016 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = markNamedPart(makeMesh(`claymore_bumper_${tag}`, bumperGeo, matRubber));
    bumper.position.set(sx * (L.bodyW * 0.5 - 0.010 * S), L.bodyCenterY, -edgeCurveDropZ);
    bumper.rotation.y = sx * 0.19;
    hullGroup.add(bumper);

    for (const [ryIdx, ryOff] of [[1, L.bodyH * 0.34], [2, -L.bodyH * 0.34]]) {
      const rivet = makeMesh(`claymore_rivet_${tag}_${ryIdx}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.42), L.bodyCenterY + ryOff, L.bodyD * 0.5 - edgeCurveDropZ * 0.65 + 0.005 * S);
      hullGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // Front "+Z" Embossed Tactical Stencil Decal
  const matFrontStencil = makeCanvasDecal('mat_claymore_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    ctx2d.fillStyle = pal.stencil;
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.fillText('FRONT TOWARD', w * 0.5, h * 0.36, w - 88);
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.fillText('ENEMY', w * 0.5, h * 0.65, w - 88);

    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('M18-OP3D · DIRECTIONAL', w * 0.5, h * 0.84, w - 96);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('claymore_front_stencil', hullMesh, matFrontStencil, [L.bodyW * 0.78, L.bodyH * 0.66], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    conformSegX: 12,
    conformSegY: 4,
    parent: hullGroup
  });

  // --- Rear "-Z" Detail: Recessed Inspection Hatch, Ribs & Caution Badge ---
  const rearHatchGeo = makeRecessedPanel(L.bodyW * 0.44, L.bodyH * 0.56, 0.022 * S, 0.018 * S, 0.010 * S, 0.004 * S, { face: '-z' });
  const rearHatch = markNamedPart(makeMesh('claymore_rear_hatch', rearHatchGeo, matSteel));
  rearHatch.position.set(0, L.bodyCenterY, -L.bodyD * 0.5 - 0.004 * S);
  hullGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.bodyH * 0.72, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`claymore_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matRubber);
    rib.position.set(sx * (L.bodyW * 0.30), L.bodyCenterY, -L.bodyD * 0.5 - edgeCurveDropZ * 0.35);
    hullGroup.add(rib);
  }
  rearRibGeo.dispose();

  const matRearBadge = makeCanvasDecal('mat_claymore_rear_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B84B';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E5B84B';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('SAFE ZONE', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#DCE3EC';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('LOT 04-88A', w * 0.5, h * 0.70, w - 32);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.15 });

  mountSurfaceDecal('claymore_rear_badge', rearHatch, matRearBadge, [L.bodyW * 0.30, L.bodyH * 0.34], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.010 * S,
    parent: hullGroup
  });

  // --- Top Deck (+Y): Twin Detonator Wells, Peep Sight & Hinged Arming Guard ---
  const wellGeo = makeLatheProfile([
    [0, 0],
    [L.rWell * 1.15, 0],
    [L.rWell * 1.05, 0.020 * S],
    [L.rWell * 0.85, 0.044 * S],
    [L.rWell * 0.92, 0.054 * S],
    [0, 0.054 * S]
  ], 14);
  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rWell * 1.02, 0],
    [L.rWell * 1.02, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rWell * 0.72, 0],
    [L.rWell * 0.78, 0.012 * S],
    [L.rWell * 0.64, 0.026 * S],
    [0, 0.026 * S]
  ], 12);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const wellCurveZ = -0.5 * L.bodyCurvX * Math.pow(L.wellOffsetX, 2);
    const wellHost = makeGroup(`detonator_well_${tag}_group`);
    wellHost.position.set(sx * L.wellOffsetX, L.bodyTopY - 0.012 * S, wellCurveZ);
    wellHost.rotation.z = -sx * 0.24;
    hullGroup.add(wellHost);

    const wellMesh = markNamedPart(makeMesh(`detonator_well_${tag}`, wellGeo, matBody));
    wellHost.add(wellMesh);

    const collarMesh = makeMesh(`detonator_collar_${tag}`, collarGeo, matBrass);
    collarMesh.position.set(0, 0.040 * S, 0);
    wellHost.add(collarMesh);

    const capMesh = makeMesh(`detonator_cap_${tag}`, capGeo, matSteel);
    capMesh.position.set(0, 0.050 * S, 0);
    wellHost.add(capMesh);
  }
  wellGeo.dispose();
  collarGeo.dispose();
  capGeo.dispose();

  // Central Peep Sight Assembly (forward of arming bay)
  const sightPts = [
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.028 * S, 0.032 * S],
    [0.010 * S, 0.032 * S],
    [0.008 * S, 0.015 * S],
    [-0.008 * S, 0.015 * S],
    [-0.010 * S, 0.032 * S],
    [-0.028 * S, 0.032 * S]
  ];
  const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(sightPts, 0.020 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const sightMesh = markNamedPart(makeMesh('peep_sight_body', sightGeo, matSteel));
  sightMesh.position.set(0, L.bodyTopY - 0.006 * S, L.bodyD * 0.28);
  hullGroup.add(sightMesh);
  sightGeo.dispose();

  const sightBeadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0065 * S, 0)));
  const sightBead = makeMesh('peep_sight_bead', sightBeadGeo, matLed, false);
  sightBead.position.set(0, L.bodyTopY + 0.012 * S, L.bodyD * 0.28);
  hullGroup.add(sightBead);
  sightBeadGeo.dispose();

  // Top Recessed Arming Switch Bay + Hinged Safety Guard (lid_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.012 * S, L.bayH * 0.65, 0.004 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('arming_bay_housing', bayGeo, matSteel));
  bayMesh.position.set(0, L.bodyTopY + L.bayH * 0.5 - 0.006 * S, -0.004 * S);
  hullGroup.add(bayMesh);
  bayGeo.dispose();

  const dialGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.014 * S],
    [0.014 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  const dialMesh = markNamedPart(makeMesh('arming_switch_dial', dialGeo, matBrass));
  dialMesh.position.set(-0.022 * S, L.bodyTopY + 0.008 * S, -0.004 * S);
  hullGroup.add(dialMesh);
  dialGeo.dispose();

  // Energy Core Pivot for Armed Status LED
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', hullGroup, [0.024 * S, L.bodyTopY + 0.016 * S, -0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const statusLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  const statusLed = makeMesh('arming_status_led', statusLedGeo, matLed, false);
  corePivot.add(statusLed);
  statusLedGeo.dispose();

  // Hinged Safety Cover (lid_pivot at upper-rear rim Z <= baseCenter.z, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', hullGroup, [0, L.lidHingeY - 0.006 * S, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const guardLidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.008 * S, 0.014 * S, L.bayD + 0.006 * S, 0.004 * S, 1, 2.8));
  const guardLid = markNamedPart(makeMesh('arming_guard_lid', guardLidGeo, matRubber));
  guardLid.position.set(0, 0.007 * S, L.bayD * 0.5);
  lidOffset.add(guardLid);
  guardLidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.010 * S, 0.003 * S, 1, 2.8));
  const guardLatch = makeMesh('arming_guard_latch', latchGeo, matBrass);
  guardLatch.position.set(0, -0.002 * S, L.bayD + 0.004 * S);
  lidOffset.add(guardLatch);
  latchGeo.dispose();

  // --- Ground-Planted Folding Scissor Legs (4 Struts + Feet at y = 0) ---
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.048 * S, 0.006 * S, 1, 2.8));
  const pinGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.011 * S, -0.026 * S],
    [0.011 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.footH, 0.048 * S, 0.004 * S, 1, 2.8));

  const bracketCurveZ = -0.5 * L.bodyCurvX * Math.pow(L.legX, 2);
  const legCrossbar = makeStrutBetween(
    'leg_crossbar',
    [-L.legX, L.legH - 0.012 * S, bracketCurveZ],
    [L.legX, L.legH - 0.012 * S, bracketCurveZ],
    0.009 * S,
    matSteel,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(legCrossbar);

  for (const sx of [-1, 1]) {
    const sTag = sx > 0 ? 'l' : 'r';
    const bracket = markNamedPart(makeMesh(`leg_bracket_${sTag}`, bracketGeo, matSteel));
    bracket.position.set(sx * L.legX, L.legH + 0.004 * S, bracketCurveZ);
    animGroup.add(bracket);

    const pin = makeMesh(`leg_pin_${sTag}`, pinGeo, matBrass);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(sx * L.legX, L.legH - 0.012 * S, bracketCurveZ);
    animGroup.add(pin);

    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const pTop = [sx * L.legX, L.legH - 0.012 * S, bracketCurveZ];
      const pFoot = [sx * L.legFootOutX, L.footH * 0.5, bracketCurveZ + sz * L.legSpreadZ];

      makeStrutBetween(`leg_strut_${fTag}${sTag}`, pTop, pFoot, [0.0095 * S, 0.0075 * S], matSteel, {
        embed: 0.010 * S, radialSeg: 8, parent: animGroup
      });

      const foot = makeMesh(`leg_foot_${fTag}${sTag}`, footGeo, matRubber);
      foot.position.set(pFoot[0], L.footH * 0.5, pFoot[2]);
      animGroup.add(foot);
    }
  }
  bracketGeo.dispose();
  pinGeo.dispose();
  footGeo.dispose();

  // --- Structure Module A: Side-Mounted Laser Tripwire Sensor Pod (+X Asymmetric Focal) ---
  if (L.hasLaser) {
    const podGroup = makeGroup('laser_sensor_pod_group');
    podGroup.position.set(L.podX, L.bodyCenterY + 0.012 * S, L.podZ - edgeCurveDropZ);
    hullGroup.add(podGroup);

    const clampMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.072 * S, 0.068 * S, 0.008 * S, 1, 2.8));
    const clampMount = makeMesh('laser_pod_clamp', clampMountGeo, matSteel);
    clampMount.position.set(-0.022 * S, 0, 0);
    podGroup.add(clampMount);
    clampMountGeo.dispose();

    const podHousingGeo = makeRecessedPanel(0.062 * S, 0.095 * S, 0.088 * S, 0.010 * S, 0.014 * S, 0.006 * S, { face: '+z' });
    const podHousing = markNamedPart(makeMesh('laser_pod_housing', podHousingGeo, matRubber));
    podHousing.position.set(0.012 * S, 0, 0.006 * S);
    podGroup.add(podHousing);
    podHousingGeo.dispose();

    const emitterRingGeo = makeLatheProfile([
      [0, 0],
      [0.019 * S, 0],
      [0.019 * S, 0.018 * S],
      [0.015 * S, 0.022 * S],
      [0, 0.022 * S]
    ], 14);
    const emitterRing = makeMesh('laser_emitter_bezel', emitterRingGeo, matBrass);
    emitterRing.rotation.x = Math.PI * 0.5;
    emitterRing.position.set(0.012 * S, 0.016 * S, 0.038 * S);
    podGroup.add(emitterRing);
    emitterRingGeo.dispose();

    const lensGeo = new THREE.SphereGeometry(0.014 * S, 12, 8);
    const lensMesh = makeMesh('laser_emitter_lens', lensGeo, matGlass, false);
    lensMesh.scale.set(1, 1, 0.45);
    lensMesh.position.set(0.012 * S, 0.016 * S, 0.056 * S);
    podGroup.add(lensMesh);
    lensGeo.dispose();

    const diodeGeo = new THREE.SphereGeometry(0.008 * S, 10, 8);
    const diodeMesh = makeMesh('laser_emitter_diode', diodeGeo, matLed, false);
    diodeMesh.position.set(0.012 * S, 0.016 * S, 0.052 * S);
    podGroup.add(diodeMesh);
    diodeGeo.dispose();

    const antennaPts = [
      [0.014 * S, 0.042 * S, -0.016 * S],
      [0.020 * S, 0.115 * S, -0.022 * S],
      [0.024 * S, 0.165 * S, -0.026 * S]
    ];
    const antennaGeo = makeTaperedTube(antennaPts, [0.0055 * S, 0.004 * S, 0.0028 * S], 10, 8, { capEnds: true });
    const antennaMesh = makeMesh('laser_pod_antenna', antennaGeo, matSteel);
    podGroup.add(antennaMesh);
    antennaGeo.dispose();
  }

  // --- Structure Module B: Ground-Deployed M57 Clacker, Wire Spool & Firing Lead ---
  let clackerGroup = null;
  if (L.hasClacker) {
    clackerGroup = makeGroup('clacker_kit_group');
    animGroup.add(clackerGroup);

    // Wire Spool resting flat on y = 0 (spaced cleanly outside left scissor legs)
    const spoolH = 0.052 * S;
    const spoolGeo = makeLatheProfile([
      [0, 0],
      [L.rSpool, 0],
      [L.rSpool, 0.009 * S],
      [L.rSpool * 0.68, 0.011 * S],
      [L.rSpool * 0.68, spoolH - 0.011 * S],
      [L.rSpool, spoolH - 0.009 * S],
      [L.rSpool, spoolH],
      [0, spoolH]
    ], 16);
    const spoolMesh = markNamedPart(makeMesh('firing_wire_spool', spoolGeo, matSteel));
    spoolMesh.position.set(L.clackerX, 0, L.clackerZ);
    clackerGroup.add(spoolMesh);
    spoolGeo.dispose();

    const coilGeo = makeLatheProfile([
      [0, 0.010 * S],
      [L.rSpool * 0.90, 0.010 * S],
      [L.rSpool * 0.94, spoolH * 0.5],
      [L.rSpool * 0.90, spoolH - 0.010 * S],
      [0, spoolH - 0.010 * S]
    ], 16);
    const coilMesh = makeMesh('firing_wire_coil', coilGeo, matCable);
    coilMesh.position.set(L.clackerX, 0, L.clackerZ);
    clackerGroup.add(coilMesh);
    coilGeo.dispose();

    // M57-style Squeeze Clacker resting flat on y = 0 forward of spool
    const clackerBodyH = 0.056 * S;
    const clackerPosZ = L.clackerZ + L.rSpool + 0.085 * S;
    const clackerBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, clackerBodyH, 0.118 * S, 0.012 * S, 2, 2.4));
    const clackerBody = markNamedPart(makeMesh('remote_clacker_body', clackerBodyGeo, matRubber));
    clackerBody.position.set(L.clackerX, clackerBodyH * 0.5, clackerPosZ);
    clackerBody.rotation.y = 0.28;
    clackerGroup.add(clackerBody);
    clackerBodyGeo.dispose();

    const clackerLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.022 * S, 0.072 * S, 0.006 * S, 1, 2.8));
    const clackerLever = makeMesh('remote_clacker_lever', clackerLeverGeo, matBody);
    clackerLever.position.set(L.clackerX - 0.005 * S, clackerBodyH + 0.008 * S, clackerPosZ - 0.008 * S);
    clackerLever.rotation.set(-0.22, 0.28, 0);
    clackerGroup.add(clackerLever);
    clackerLeverGeo.dispose();

    const clackerPlugGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.012 * S, 0.024 * S],
      [0, 0.024 * S]
    ], 10);
    const clackerPlug = makeMesh('remote_clacker_plug', clackerPlugGeo, matBrass);
    clackerPlug.rotation.x = -Math.PI * 0.5;
    clackerPlug.position.set(L.clackerX - 0.012 * S, clackerBodyH * 0.5, clackerPosZ - 0.052 * S);
    clackerGroup.add(clackerPlug);
    clackerPlugGeo.dispose();

    // Draped Firing Lead Cable from Right Detonator Well (-X side) to Spool & Clacker
    const wellLeadZ = -0.5 * L.bodyCurvX * Math.pow(L.wellOffsetX, 2);
    const cablePts = [
      [-L.wellOffsetX - 0.012 * S, L.bodyTopY + 0.052 * S, wellLeadZ],
      [-L.wellOffsetX - 0.075 * S, L.bodyTopY + 0.028 * S, wellLeadZ - 0.028 * S],
      [-L.bodyW * 0.52, L.legH * 0.55, L.clackerZ - 0.012 * S],
      [L.clackerX + L.rSpool * 0.72, 0.026 * S, L.clackerZ],
      [L.clackerX - 0.012 * S, 0.022 * S, clackerPosZ - 0.052 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.0052 * S, 24, 8, { capEnds: true });
    const cableMesh = markNamedPart(makeMesh('firing_lead_cable', cableGeo, matCable));
    clackerGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // --- Standard Sockets & Analytical Colliders ---
  addSocket('interior_socket', hullGroup, [0, L.bodyTopY + 0.012 * S, -0.004 * S], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, 0.014 * S, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_muzzle', hullGroup, [0, L.bodyCenterY, L.bodyD * 0.5 + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_impact']
  });
  addSocket('slot_1', hullGroup, [L.podX, L.bodyCenterY, L.podZ - edgeCurveDropZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(hullGroup, {
    name: 'col_claymore_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (clackerGroup) {
    addAutoCollider(clackerGroup, {
      name: 'col_clacker_kit',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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