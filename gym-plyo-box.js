// Asset: gym_plyo_box | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center
export const meta = {
  id: 'gym_plyo_box',
  name: 'Gym Plyo Box',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'jump_platform', 'openable_storage', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'plyo', 'box', 'training', 'crossfit', 'equipment'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    seat_point: 'Top center of anti-slip landing deck for stepping, box jumps, or seated drills',
    top_stack: 'Top center of closed landing deck for stacking kettlebells, towels, or gym props',
    interior_socket: 'Inside hollow storage bay beneath hinged deck for training gear pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'birch_pro',
      options: ['birch_pro', 'stealth_rubber', 'athletic_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.51,
      min: 0.41,
      max: 0.66,
      step: 0.05
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pro 20" Birch Plyo Box',
      values: { colorway: 'birch_pro', accentColor: '', boxHeight: 0.51, hasCornerBumpers: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 16" Timber Box',
      values: { colorway: 'birch_pro', accentColor: '', boxHeight: 0.41, hasCornerBumpers: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy 26" Stealth Box',
      values: { colorway: 'stealth_rubber', accentColor: '', boxHeight: 0.66, hasCornerBumpers: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart LED Sensor Plyo',
      values: { colorway: 'stealth_rubber', accentColor: '#00E5FF', boxHeight: 0.51, hasCornerBumpers: true, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic 24" Crimson Box',
      values: { colorway: 'athletic_crimson', accentColor: '#FF9E2C', boxHeight: 0.61, hasCornerBumpers: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gym_kettlebell_rack',
    'adjustable_weight_bench',
    'gym_medicine_ball_tree',
    'wall_mounted_pullup_rig'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['birch_pro', 'stealth_rubber', 'athletic_crimson'], 'birch_pro');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxHeight = clamp(options.boxHeight, 0.41, 0.66, 0.51);
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxHeight, hasCornerBumpers, openAmount, nightMode, scale: S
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
    birch_pro: {
      body: '#D4B082',
      rubber: '#282D35',
      steel: '#9DA8B5',
      interior: '#3E4652',
      accent: '#FF6B2C',
      glow: '#00E5FF',
      stencilInk: '#262B32'
    },
    stealth_rubber: {
      body: '#353C47',
      rubber: '#1E2228',
      steel: '#84909E',
      interior: '#262B34',
      accent: '#64D938',
      glow: '#00E5FF',
      stencilInk: '#E8EEF5'
    },
    athletic_crimson: {
      body: '#6E472B',
      rubber: '#2B2F37',
      steel: '#B4C0CC',
      interior: '#423532',
      accent: '#C93B4B',
      glow: '#FF9E2C',
      stencilInk: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.birch_pro;
  const accentHex = resolveHex(accentColor, pal.accent);
  const glowHex = resolveHex(accentColor, pal.glow);

  const boxW = 0.72 * S;
  const boxD = 0.58 * S;
  const totalH = boxHeight * S;
  const footH = 0.024 * S;
  const lidThick = 0.044 * S;
  const topPadH = 0.014 * S;
  const bodyH = Math.max(0.24 * S, totalH - footH - lidThick - topPadH);
  const hingeY = footH + bodyH;
  const hingeZ = -boxD * 0.5;
  const cavityFloorY = footH + bodyH * 0.22;
  const heightInches = Math.round(boxHeight / 0.0254);

  const L = strictLayout({
    S,
    boxW,
    boxD,
    totalH,
    footH,
    lidThick,
    topPadH,
    bodyH,
    hingeY,
    hingeZ,
    cavityFloorY,
    heightInches,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matBody = makeMat('mat_plyo_body', 'wood_natural', {
    color: pal.body,
    roughness: 0.72,
    metalness: 0.02,
    microKind: colorway === 'stealth_rubber' ? 'rubber' : 'wood'
  });
  const matRubber = makeMat('mat_plyo_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_plyo_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matInterior = makeMat('mat_plyo_interior', 'cloth_accent', {
    color: pal.interior,
    roughness: 0.84,
    metalness: 0.02,
    microKind: 'cloth_fold'
  });
  const matAccent = makeMat('mat_plyo_accent', 'primary_surface', {
    color: accentHex,
    roughness: 0.42,
    metalness: 0.08
  });
  const matLed = makeMat('mat_plyo_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.birch_pro;
    const aHex = rHex(applied.accentColor, p.accent);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_plyo_body) matByName.mat_plyo_body.color.set(p.body);
    if (matByName.mat_plyo_rubber) matByName.mat_plyo_rubber.color.set(p.rubber);
    if (matByName.mat_plyo_steel) matByName.mat_plyo_steel.color.set(p.steel);
    if (matByName.mat_plyo_interior) matByName.mat_plyo_interior.color.set(p.interior);
    if (matByName.mat_plyo_accent) matByName.mat_plyo_accent.color.set(aHex);
    if (matByName.mat_plyo_led) {
      matByName.mat_plyo_led.color.set(gHex);
      setDayEmissive(matByName.mat_plyo_led, gHex, 0.22);
      setNightEmissive(matByName.mat_plyo_led, gHex, 1.45);
    }
  });

  const bodyGeo = makeRecessedPanel(
    L.boxW, L.bodyH, L.boxD,
    0.046 * S, L.bodyH * 0.78, 0.015 * S,
    { upAxis: '+y' }
  );
  const bodyMesh = markNamedPart(makeMesh('plyo_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const floorPadGeo = makeRoundedBox(L.boxW - 0.11 * S, 0.014 * S, L.boxD - 0.11 * S, 0.005 * S, 1, 2.5);
  const floorPad = makeMesh('plyo_interior_floor', floorPadGeo, matInterior);
  floorPad.position.set(0, L.cavityFloorY + 0.007 * S, 0);
  animGroup.add(floorPad);
  floorPadGeo.dispose();

  const braceGeo = makeRoundedBox(0.024 * S, 0.048 * S, L.boxD - 0.12 * S, 0.004 * S, 1, 2.6);
  const braceMesh = makeMesh('plyo_interior_divider', braceGeo, matBody);
  braceMesh.position.set(L.boxW * 0.14, L.cavityFloorY + 0.036 * S, 0);
  animGroup.add(braceMesh);
  braceGeo.dispose();

  const rKb = 0.062 * S;
  const kbBaseY = L.cavityFloorY + 0.014 * S;
  const kbX = -L.boxW * 0.14;
  const kbZ = 0.015 * S;
  const kbBellyGeo = new THREE.SphereGeometry(rKb, 12, 10);
  kbBellyGeo.scale(1.0, 0.88, 1.0);
  const kbBelly = markNamedPart(makeMesh('plyo_kettlebell_body', kbBellyGeo, matRubber));
  kbBelly.position.set(kbX, kbBaseY + rKb * 0.78, kbZ);
  animGroup.add(kbBelly);
  kbBellyGeo.dispose();

  const kbHandleGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 14, Math.PI * 1.15);
  const kbHandle = makeMesh('plyo_kettlebell_handle', kbHandleGeo, matAccent);
  kbHandle.position.set(kbX, kbBaseY + rKb * 1.34, kbZ);
  kbHandle.rotation.set(0, 0.25, -Math.PI * 0.075);
  animGroup.add(kbHandle);
  kbHandleGeo.dispose();

  const ropeGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16);
  const ropeMesh = makeMesh('plyo_jump_rope_coil', ropeGeo, matAccent);
  ropeMesh.rotation.x = Math.PI * 0.5;
  ropeMesh.position.set(L.boxW * 0.26, kbBaseY + 0.012 * S, -0.02 * S);
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  const footGeo = makeRoundedBox(0.115 * S, L.footH + 0.008 * S, 0.115 * S, 0.008 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`plyo_foot_${tag}`, footGeo, matRubber);
      foot.position.set(
        sx * (L.boxW * 0.5 - 0.068 * S),
        (L.footH + 0.008 * S) * 0.5,
        sz * (L.boxD * 0.5 - 0.068 * S)
      );
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const handleRecessY = L.footH + L.bodyH * 0.66;
  const handleBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.145 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const faceAxis = sx > 0 ? '+x' : '-x';
    const recessGeo = makeRecessedPanel(
      0.024 * S, 0.082 * S, 0.195 * S,
      0.016 * S, 0.014 * S, 0.005 * S,
      { upAxis: faceAxis }
    );
    const recessFrame = markNamedPart(makeMesh(`plyo_handle_frame_${sideTag}`, recessGeo, matSteel));
    recessFrame.position.set(sx * (L.boxW * 0.5 + 0.005 * S), handleRecessY, 0);
    animGroup.add(recessFrame);
    recessGeo.dispose();

    const gripBar = makeMesh(`plyo_handle_grip_${sideTag}`, handleBarGeo, matRubber);
    gripBar.position.set(sx * (L.boxW * 0.5 + 0.008 * S), handleRecessY + 0.012 * S, 0);
    animGroup.add(gripBar);
  }
  handleBarGeo.dispose();

  const sensorY = L.footH + L.bodyH - 0.036 * S;
  const sensorBezelGeo = makeRecessedPanel(0.24 * S, 0.034 * S, 0.018 * S, 0.008 * S, 0.009 * S, 0.004 * S, { upAxis: '+z' });
  const sensorBezel = markNamedPart(makeMesh('plyo_sensor_bezel', sensorBezelGeo, matRubber));
  sensorBezel.position.set(0, sensorY, L.boxD * 0.5 + 0.006 * S);
  animGroup.add(sensorBezel);
  sensorBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.205 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('plyo_led_sensor_bar', ledStripGeo, matLed, false));
  ledStrip.position.set(0, sensorY, L.boxD * 0.5 + 0.012 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const rearPlateGeo = makeRecessedPanel(L.boxW * 0.56, L.bodyH * 0.44, 0.018 * S, 0.018 * S, 0.009 * S, 0.005 * S, { upAxis: '-z' });
  const rearPlate = markNamedPart(makeMesh('plyo_rear_spec_plate', rearPlateGeo, matRubber));
  rearPlate.position.set(0, L.footH + L.bodyH * 0.44, -L.boxD * 0.5 - 0.006 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  const slatGeo = makeRoundedBox(L.boxW * 0.44, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`plyo_rear_vent_${i + 1}`, slatGeo, matSteel);
    slat.position.set(0, L.footH + L.bodyH * (0.34 + i * 0.10), -L.boxD * 0.5 - 0.011 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  const rHinge = 0.012 * S;
  const hingeBarrelGeo = new THREE.CylinderGeometry(rHinge, rHinge, 0.088 * S, 10);
  hingeBarrelGeo.rotateZ(Math.PI * 0.5);
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.056 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hx = sx * L.boxW * 0.30;
    const barrel = markNamedPart(makeMesh(`plyo_hinge_barrel_${tag}`, hingeBarrelGeo, matSteel));
    barrel.position.set(hx, L.hingeY, L.hingeZ - 0.008 * S);
    const lowerLeaf = makeMesh(`plyo_hinge_leaf_low_${tag}`, hingeLeafGeo, matSteel);
    lowerLeaf.position.set(hx, L.hingeY - 0.032 * S, L.hingeZ - 0.005 * S);
    animGroup.add(barrel, lowerLeaf);
  }
  hingeBarrelGeo.dispose();
  hingeLeafGeo.dispose();

  if (hasCornerBumpers) {
    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, L.bodyH - 0.016 * S, 0.064 * S, 0.014 * S, 2, 2.4));
    const gussetPts = [
      [-0.042 * S, 0.042 * S], [0.042 * S, 0.042 * S],
      [0.042 * S, -0.012 * S], [-0.012 * S, -0.042 * S],
      [-0.042 * S, -0.042 * S]
    ];
    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.012 * S, 0.003 * S, {
      axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
    }));
    const rBolt = 0.009 * S;
    const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.012 * S, 6);
    boltGeo.rotateX(Math.PI * 0.5);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bx = sx * (L.boxW * 0.5 - 0.016 * S);
        const bz = sz * (L.boxD * 0.5 - 0.016 * S);

        const bumper = makeMesh(`plyo_corner_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(bx, L.footH + L.bodyH * 0.5, bz);
        animGroup.add(bumper);

        const gusset = makeMesh(`plyo_corner_gusset_${tag}`, gussetGeo, matSteel);
        gusset.position.set(
          sx * (L.boxW * 0.5 - 0.034 * S),
          L.footH + 0.055 * S,
          sz * (L.boxD * 0.5 + 0.014 * S)
        );
        if (sx > 0) gusset.rotation.z = Math.PI * 0.5;
        if (sz < 0) gusset.rotation.y = Math.PI;
        animGroup.add(gusset);

        const boltTop = makeMesh(`plyo_bolt_top_${tag}`, boltGeo, matSteel);
        boltTop.position.set(sx * (L.boxW * 0.5 - 0.022 * S), L.footH + L.bodyH * 0.80, sz * (L.boxD * 0.5 + 0.018 * S));
        const boltBot = makeMesh(`plyo_bolt_bot_${tag}`, boltGeo, matSteel);
        boltBot.position.set(sx * (L.boxW * 0.5 - 0.022 * S), L.footH + L.bodyH * 0.22, sz * (L.boxD * 0.5 + 0.018 * S));
        animGroup.add(boltTop, boltBot);
      }
    }
    bumperGeo.dispose();
    gussetGeo.dispose();
    boltGeo.dispose();
  }

  const matFrontStencil = makeCanvasDecal('mat_plyo_front_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.stencilInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(30, 30, w - 60, 22);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 116px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.heightInches}"`, w * 0.5, h * 0.54, w - 72);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('PLYO PRO', w * 0.5, h * 0.84, w - 72);
  }, { width: 256, height: 256, roughness: 0.58, metalness: 0.04 });

  mountSurfaceDecal('plyo_front_height_decal', bodyMesh, matFrontStencil, [0.22 * S, 0.20 * S], {
    face: '+z',
    offsetUV: [0, -0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matSideStencil = makeCanvasDecal('mat_plyo_side_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = accentHex;
    ctx2d.fillRect(16, 16, 18, h - 32);
    ctx2d.fillStyle = pal.stencilInk;
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3-IN-1', w * 0.54, h * 0.42, w - 64);
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(`${Math.round(boxHeight * 100)} CM`, w * 0.54, h * 0.74, w - 64);
  }, { width: 256, height: 128, roughness: 0.60, metalness: 0.04 });

  mountSurfaceDecal('plyo_side_stencil_l', bodyMesh, matSideStencil, [0.22 * S, 0.105 * S], {
    face: '+x',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('plyo_side_stencil_r', bodyMesh, matSideStencil, [0.22 * S, 0.105 * S], {
    face: '-x',
    offsetUV: [0, -0.08 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidDeckGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boxW + 0.012 * S, L.lidThick, L.boxD + 0.012 * S,
    0.014 * S, 2, L.smoothness
  ));
  const lidDeck = markNamedPart(makeMesh('plyo_lid_deck', lidDeckGeo, matBody));
  lidDeck.position.set(0, L.lidThick * 0.5, L.boxD * 0.5);
  lidOffset.add(lidDeck);
  lidDeckGeo.dispose();

  const topPadGeo = makeRoundedBox(
    L.boxW - 0.044 * S, L.topPadH, L.boxD - 0.044 * S,
    0.006 * S, 2, 2.6
  );
  const topPad = markNamedPart(makeMesh('plyo_top_rubber_mat', topPadGeo, matRubber));
  topPad.position.set(0, L.lidThick + L.topPadH * 0.5 - 0.002 * S, L.boxD * 0.5);
  lidOffset.add(topPad);
  topPadGeo.dispose();

  const matTopTarget = makeCanvasDecal('mat_plyo_top_target', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.strokeStyle = '#E8EEF5';
    ctx2d.lineWidth = 5;
    ctx2d.setLineDash([18, 12]);
    ctx2d.strokeRect(54, 54, w - 108, h - 108);
    ctx2d.setLineDash([]);
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 86, 0, Math.PI * 2);
    ctx2d.strokeStyle = accentHex;
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAND ZONE', w * 0.5, h * 0.5, w - 140);
  }, { width: 512, height: 512, roughness: 0.72, metalness: 0.04 });

  mountSurfaceDecal('plyo_top_target_decal', topPad, matTopTarget, [L.boxW * 0.78, L.boxD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.6));
  const latchMesh = markNamedPart(makeMesh('plyo_lid_latch', latchGeo, matSteel));
  latchMesh.position.set(0, L.lidThick * 0.5, L.boxD + 0.011 * S);
  const latchTabGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const latchTab = makeMesh('plyo_lid_pull_tab', latchTabGeo, matAccent);
  latchTab.position.set(0, L.lidThick * 0.5, L.boxD + 0.020 * S);
  lidOffset.add(latchMesh, latchTab);
  latchGeo.dispose();
  latchTabGeo.dispose();

  const upperLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.030 * S, 0.012 * S, 0.003 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const upperLeaf = makeMesh(`plyo_hinge_leaf_up_${tag}`, upperLeafGeo, matSteel);
    upperLeaf.position.set(sx * L.boxW * 0.30, L.lidThick * 0.45, -0.005 * S);
    lidOffset.add(upperLeaf);
  }
  upperLeafGeo.dispose();

  addSocket('seat_point', lidOffset, [0, L.lidThick + L.topPadH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + L.topPadH, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_plyo_box_body',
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