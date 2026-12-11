// Asset: tactical_tripwire_mine | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized tactical directional tripwire mine with hollow top fuse bay, hinged arming cover,
// articulated side trigger lever, recessed blast stencil, core beacon, and optional tensioned tripwire stake.

export const meta = {
  id: 'tactical_tripwire_mine',
  name: 'Tactical Tripwire Mine',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'kinetic_trap_trigger', 'hinged_arming_lid', 'customizable_colorway'],
  sceneTags: ['tactical', 'tripwire', 'mine', 'trap', 'military', 'trigger', 'explosive', 'gadget'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top fuse bay for detonator charge or armed status VFX',
    top_stack: 'Top center of hinged arming cover for small tactical beacons or props',
    vfx_muzzle: 'Front directional blast face for detonation flash or shrapnel VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'arctic_recon', 'hazard_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasTripwireStake: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    armOpenAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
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
      label: 'Olive Drab Tripwire Mine',
      values: { colorway: 'olive_drab', accentColor: '', bodyWidth: 0.44, hasTripwireStake: true, armOpenAmount: 0.25, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Armed Puck',
      values: { colorway: 'hazard_obsidian', accentColor: '', bodyWidth: 0.34, hasTripwireStake: false, armOpenAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy Perimeter Claymore',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', bodyWidth: 0.56, hasTripwireStake: true, armOpenAmount: 0.6, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Night Laser Tripwire',
      values: { colorway: 'hazard_obsidian', accentColor: '#FF3B6B', bodyWidth: 0.46, hasTripwireStake: true, armOpenAmount: 0.85, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Arctic Standalone Proximity Mine',
      values: { colorway: 'arctic_recon', accentColor: '#00E5FF', bodyWidth: 0.50, hasTripwireStake: false, armOpenAmount: 0.45, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'proximity_laser_mine',
    'tactical_detonator_box',
    'spike_pressure_plate',
    'emp_jammer_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'arctic_recon', 'hazard_obsidian'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.34, 0.56, 0.44);
  const hasTripwireStake = options.hasTripwireStake !== undefined ? Boolean(options.hasTripwireStake) : true;
  const armOpenAmount = clamp(options.armOpenAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasTripwireStake, armOpenAmount, nightMode, scale: scaleVal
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
    olive_drab:      { body: '#495B42', rubber: '#2A2F34', steel: '#525964', brass: '#D4A24C', stripe: '#E8B838', led: '#FF3B6B' },
    arctic_recon:    { body: '#C6D2DC', rubber: '#37414C', steel: '#6A7785', brass: '#B8C4D0', stripe: '#2F6FD6', led: '#00E5FF' },
    hazard_obsidian: { body: '#363C45', rubber: '#22262C', steel: '#707B88', brass: '#E2A63B', stripe: '#F4B936', led: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const ledHex = resolveHex(accentColor, pal.led);
  const smoothVal = clamp(roleProfile.smoothness, 2.25, 2.6, 2.45);

  const S = scaleVal;
  const footH = 0.032 * S;
  const basePlateH = 0.034 * S;
  const bodyW = bodyWidth * S;
  const bodyH = 0.22 * S;
  const bodyD = 0.20 * S;
  const bodyBotY = footH + basePlateH - 0.008 * S;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const lidW = bodyW * 0.70;
  const lidD = bodyD * 0.78;
  const lidH = 0.036 * S;
  const lidHingeY = bodyTopY + 0.004 * S;
  const lidHingeZ = -lidD * 0.5;
  const coreY = bodyTopY - 0.036 * S;
  const leverX = -bodyW * 0.5 - 0.030 * S;
  const leverY = bodyCenterY + 0.012 * S;
  const leverZ = 0.015 * S;
  const wireSpan = 0.26 * S;
  const stakeX = bodyW * 0.5 + wireSpan;
  const stakeH = 0.24 * S;
  const stakeEyeY = bodyCenterY + 0.022 * S;
  const L = strictLayout({
    S, footH, basePlateH, bodyW, bodyH, bodyD,
    bodyBotY, bodyCenterY, bodyTopY,
    lidW, lidD, lidH, lidHingeY, lidHingeZ,
    coreY, leverX, leverY, leverZ,
    wireSpan, stakeX, stakeH, stakeEyeY
  });

  const matBody = makeMat('mat_mine_body', 'primary_surface', {
    color: pal.body, roughness: 0.70, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_mine_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_mine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_mine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_mine_glass', 'glass_clear', {
    color: '#AEE6FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matEmissive = makeMat('mat_mine_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_mine_body) matByName.mat_mine_body.color.set(p.body);
    if (matByName.mat_mine_rubber) matByName.mat_mine_rubber.color.set(p.rubber);
    if (matByName.mat_mine_steel) matByName.mat_mine_steel.color.set(p.steel);
    if (matByName.mat_mine_brass) matByName.mat_mine_brass.color.set(p.brass);
    if (matByName.mat_mine_led) {
      matByName.mat_mine_led.color.set(gHex);
      setDayEmissive(matByName.mat_mine_led, gHex, 0.24);
      setNightEmissive(matByName.mat_mine_led, gHex, 1.55);
    }
  });

  // Baseplate & 4 rubberized anchor feet seated flush on y = 0
  const basePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW + 0.044 * S, L.basePlateH, L.bodyD + 0.044 * S, 0.010 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.94 }
  ));
  const basePlateMesh = markNamedPart(makeMesh('mine_baseplate', basePlateGeo, matSteel));
  basePlateMesh.position.set(0, L.footH + L.basePlateH * 0.5, 0);
  animGroup.add(basePlateMesh);
  basePlateGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    0.072 * S, L.footH + 0.008 * S, 0.072 * S, 0.010 * S,
    { segments: 2, smoothness: 2.3, taper: 0.84 }
  ));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`mine_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.018 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Main armored chassis with hollow top fuse cavity (+y)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, 0.068 * S, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('mine_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Recessed front directional blast plate (+z) + hazard stencil decal
  const frontPanelW = L.bodyW * 0.78;
  const frontPanelH = L.bodyH * 0.72;
  const frontPanelD = 0.026 * S;
  const frontPanelGeo = makeRecessedPanel(frontPanelW, frontPanelH, frontPanelD, 0.016 * S, 0.010 * S, 0.005 * S, { upAxis: '+z' });
  const frontPanelMesh = markNamedPart(makeMesh('mine_front_blast_panel', frontPanelGeo, matBody));
  frontPanelMesh.position.set(0, L.bodyCenterY, L.bodyD * 0.5 + frontPanelD * 0.5 - 0.008 * S);
  animGroup.add(frontPanelMesh);
  frontPanelGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_mine_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B25';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    const stripeW = 24;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - 18, 20);
      ctx2d.lineTo(x - 18, 20);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F6F4EA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRONT · DANGER', w * 0.5, h * 0.54, w - 36);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('TRIPWIRE MINE M-18', w * 0.5, h * 0.80, w - 40);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.08 });
  mountSurfaceDecal('mine_front_stencil', frontPanelMesh, matFrontDecal, [frontPanelW * 0.80, frontPanelH * 0.74], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.010 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 reinforcement ribs, armored backplate & technical spec decal (-z)
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [ri, ry] of [[1, -0.055 * S], [2, 0.055 * S]]) {
    const rib = makeMesh(`mine_rear_rib_${ri}`, rearRibGeo, matSteel);
    rib.position.set(0, L.bodyCenterY + ry, -L.bodyD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_mine_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#24292F';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA7B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LOT-042 · ARMING', w * 0.5, h * 0.38, w - 34);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('PULL PIN TO SET', w * 0.5, h * 0.68, w - 34);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.16 });
  mountSurfaceDecal('mine_rear_spec_plate', bodyMesh, matRearDecal, [L.bodyW * 0.56, L.bodyH * 0.36], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rubberized side bumpers, protective top roll-bars (clear of lid sweep), and chunky brass rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, L.bodyH * 0.82, L.bodyD * 0.86, 0.009 * S, 2, 2.35));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const guardPts = [
    [0, -0.012 * S, -L.bodyD * 0.36],
    [0, 0.056 * S, -L.bodyD * 0.30],
    [0, 0.056 * S, L.bodyD * 0.30],
    [0, -0.012 * S, L.bodyD * 0.36]
  ];
  const guardBarGeo = makeTaperedTube(guardPts, 0.012 * S, 14, 8, { profile: 'round' });

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const bumper = makeMesh(`mine_side_bumper_${sideTag}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.bodyW * 0.5 + 0.006 * S), L.bodyCenterY, 0);
    animGroup.add(bumper);

    const guard = markNamedPart(makeMesh(`mine_guard_bar_${sideTag}`, guardBarGeo, matSteel));
    guard.position.set(sx * (L.bodyW * 0.5 - 0.022 * S), L.bodyTopY, 0);
    animGroup.add(guard);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`mine_bolt_${sideTag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rivet.position.set(sx * (L.bodyW * 0.5 - 0.024 * S), L.bodyBotY + L.bodyH * 0.82, sz * (L.bodyD * 0.5 + 0.005 * S));
      animGroup.add(rivet);
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();
  guardBarGeo.dispose();

  // Interior fuse bay: central energy/armed core_pivot + dual brass priming caps
  const fuseCollarGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0.042 * S, 0.028 * S], [0.032 * S, 0.028 * S], [0, 0.028 * S]
  ], 16);
  const fuseCollar = markNamedPart(makeMesh('mine_fuse_collar', fuseCollarGeo, matBrass));
  fuseCollar.position.set(0, L.coreY - 0.022 * S, 0);
  animGroup.add(fuseCollar);
  fuseCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY + 0.006 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const rCore = 0.026 * S;
  const coreLedGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 0)));
  const coreLed = markNamedPart(makeMesh('mine_core_beacon', coreLedGeo, matEmissive, false));
  coreLed.position.set(0, 0.010 * S, 0);
  corePivot.add(coreLed);
  coreLedGeo.dispose();

  const lensDomeGeo = makeLatheProfile([
    [0, 0], [0.034 * S, 0], [0.034 * S, 0.010 * S], [0.028 * S, 0.026 * S], [0.016 * S, 0.036 * S], [0, 0.040 * S]
  ], 16);
  const lensDome = makeMesh('mine_core_lens_dome', lensDomeGeo, matGlass, false);
  lensDome.position.set(0, 0.0, 0);
  corePivot.add(lensDome);
  lensDomeGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.024 * S], [0.016 * S, 0.032 * S], [0, 0.032 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`mine_detonator_cap_${sx > 0 ? 'l' : 'r'}`, capGeo, matBrass);
    cap.position.set(sx * (L.lidW * 0.28), L.coreY - 0.020 * S, 0.008 * S);
    animGroup.add(cap);
  }
  capGeo.dispose();

  // Rear hinge knuckles & zeroed lid_pivot -> lid_open_offset
  const knuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.042 * S, 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`mine_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.lidW * 0.30), L.lidHingeY, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: armOpenAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-armOpenAmount * 1.42, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.lidW, L.lidH, L.lidD, 0.009 * S,
    { segments: 2, smoothness: smoothVal, taper: 0.90 }
  ));
  const lidMesh = markNamedPart(makeMesh('mine_arming_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.028 * S, 0.006 * S, 1, 2.6));
  const lidLatch = markNamedPart(makeMesh('mine_lid_latch', lidLatchGeo, matBrass));
  lidLatch.position.set(0, L.lidH * 0.36, L.lidD + 0.006 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const sightGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0], [0.042 * S, 0], [0.030 * S, 0.022 * S], [0.010 * S, 0.022 * S], [0, 0.008 * S], [-0.010 * S, 0.022 * S], [-0.030 * S, 0.022 * S]],
    0.020 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const lidSight = makeMesh('mine_lid_peep_sight', sightGeo, matSteel);
  lidSight.position.set(0, L.lidH - 0.004 * S, L.lidD * 0.52);
  lidOffset.add(lidSight);
  sightGeo.dispose();

  // Right-flank (-X) articulated trigger lever + grenade-style safety pull-pin ring
  const trigBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.078 * S, 0.088 * S, 0.008 * S, 1, 2.5));
  const trigBox = markNamedPart(makeMesh('mine_trigger_housing', trigBoxGeo, matSteel));
  trigBox.position.set(-L.bodyW * 0.5 - 0.014 * S, L.leverY, 0);
  animGroup.add(trigBox);
  trigBoxGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.leverX, L.leverY, L.leverZ], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 25] },
    defaultOpenRatio: armOpenAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-armOpenAmount * 0.55, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.014 * S, -0.014 * S], [0.014 * S, -0.014 * S], [0.012 * S, 0.095 * S], [-0.012 * S, 0.095 * S]],
    0.018 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const leverArm = markNamedPart(makeMesh('mine_trigger_lever', leverArmGeo, matBrass));
  leverArm.position.set(-0.008 * S, 0, 0);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const rPin = 0.026 * S;
  const pinRing = makeMesh('mine_safety_pin_ring', new THREE.TorusGeometry(rPin, 0.0055 * S, 8, 16), matBrass);
  pinRing.rotation.y = Math.PI * 0.5;
  pinRing.position.set(-0.018 * S, 0.096 * S, 0.020 * S);
  leverOffset.add(pinRing);

  // Left-flank (+X) laser/tripwire emitter port
  const emitterPortGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.036 * S, 0.034 * S], [0.026 * S, 0.046 * S], [0, 0.046 * S]
  ], 14);
  const emitterPort = markNamedPart(makeMesh('mine_emitter_port', emitterPortGeo, matSteel));
  emitterPort.rotation.z = -Math.PI * 0.5;
  emitterPort.position.set(L.bodyW * 0.5 - 0.004 * S, L.stakeEyeY, 0);
  animGroup.add(emitterPort);
  emitterPortGeo.dispose();

  const emitterLed = makeMesh('mine_emitter_lens', new THREE.SphereGeometry(0.014 * S, 10, 8), matEmissive, false);
  emitterLed.position.set(L.bodyW * 0.5 + 0.038 * S, L.stakeEyeY, 0);
  animGroup.add(emitterLed);

  // Optional tensioned tripwire anchor stake + spool + laser/wire strands
  let stakeGroup = null;
  if (hasTripwireStake) {
    const spoolGeo = makeLatheProfile([
      [0, 0], [0.030 * S, 0], [0.030 * S, 0.008 * S], [0.018 * S, 0.010 * S],
      [0.018 * S, 0.034 * S], [0.030 * S, 0.036 * S], [0.030 * S, 0.044 * S], [0, 0.044 * S]
    ], 14);
    const spoolMesh = markNamedPart(makeMesh('mine_wire_spool', spoolGeo, matBrass));
    spoolMesh.rotation.z = -Math.PI * 0.5;
    spoolMesh.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY - 0.036 * S, 0.032 * S);
    animGroup.add(spoolMesh);
    spoolGeo.dispose();

    stakeGroup = makeGroup('tripwire_stake_group');
    animGroup.add(stakeGroup);

    const stakeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      0.088 * S, 0.024 * S, 0.088 * S, 0.008 * S,
      { segments: 2, smoothness: 2.35, taper: 0.82 }
    ));
    const stakeCollar = markNamedPart(makeMesh('tripwire_stake_collar', stakeCollarGeo, matRubber));
    stakeCollar.position.set(L.stakeX, 0.012 * S, 0);
    stakeGroup.add(stakeCollar);
    stakeCollarGeo.dispose();

    const stakeShaftGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0.004 * S], [0.018 * S, L.stakeH * 0.55],
      [0.024 * S, L.stakeH * 0.62], [0.016 * S, L.stakeH * 0.68],
      [0.016 * S, L.stakeH - 0.022 * S], [0.026 * S, L.stakeH - 0.016 * S],
      [0.026 * S, L.stakeH], [0, L.stakeH]
    ], 14);
    const stakeShaft = markNamedPart(makeMesh('tripwire_stake_shaft', stakeShaftGeo, matSteel));
    stakeShaft.position.set(L.stakeX, 0.006 * S, 0);
    stakeGroup.add(stakeShaft);
    stakeShaftGeo.dispose();

    const eyeletRing = makeMesh('tripwire_stake_eyelet', new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14), matBrass);
    eyeletRing.position.set(L.stakeX - 0.018 * S, L.stakeEyeY, 0);
    stakeGroup.add(eyeletRing);

    makeStrutBetween(
      'tripwire_steel_strand',
      [L.bodyW * 0.5 + 0.032 * S, L.bodyCenterY - 0.036 * S, 0.032 * S],
      [L.stakeX - 0.008 * S, L.bodyCenterY - 0.036 * S, 0],
      0.0042 * S,
      matBrass,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    makeStrutBetween(
      'tripwire_laser_beam',
      [L.bodyW * 0.5 + 0.034 * S, L.stakeEyeY, 0],
      [L.stakeX - 0.012 * S, L.stakeEyeY, 0],
      0.0048 * S,
      matEmissive,
      { embed: 0.014 * S, radialSeg: 8, shadow: false, parent: animGroup }
    );
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.coreY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_muzzle', animGroup, [0, L.bodyCenterY, L.bodyD * 0.5 + 0.026 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_impact']
  });

  addAutoCollider([basePlateMesh, bodyMesh, frontPanelMesh, trigBox, emitterPort], {
    name: 'col_mine_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (stakeGroup) {
    addAutoCollider(stakeGroup, {
      name: 'col_tripwire_stake',
      type: 'capsule',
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