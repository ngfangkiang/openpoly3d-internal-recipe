// Asset: rolling_tool_chest | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Mechanic rolling tool chest with hinged hollow lid, sliding drawers, swivel casters & optional side tray/tools.
export const meta = {
  id: 'rolling_tool_chest',
  name: 'Rolling Tool Chest',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'sliding_drawers', 'wheeled_prop', 'customizable_colorway'],
  sceneTags: ['workshop', 'garage', 'toolbox', 'tool_chest', 'crafting', 'industrial', 'mechanic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top compartment tray inside the hinged lid for wrenches, sockets, or small pickups',
    top_stack: 'Top lid rubber work surface for stacking portable tools, oil cans, or blueprints',
    slot_1: 'Right-flank utility mounting point for magnetic tool racks or side trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mechanic_red',
      options: ['mechanic_red', 'cobalt_pro', 'industrial_yellow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    drawerCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSideTrayAndTools: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Mechanic Red 4-Drawer',
      values: {
        colorway: 'mechanic_red',
        accentColor: '',
        chestWidth: 0.88,
        drawerCount: 4,
        hasSideTrayAndTools: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact 3-Drawer Cart',
      values: {
        colorway: 'cobalt_pro',
        accentColor: '',
        chestWidth: 0.72,
        drawerCount: 3,
        hasSideTrayAndTools: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Master 5-Drawer Bay',
      values: {
        colorway: 'industrial_yellow',
        accentColor: '',
        chestWidth: 1.12,
        drawerCount: 5,
        hasSideTrayAndTools: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Shift Lit Chest',
      values: {
        colorway: 'cobalt_pro',
        accentColor: '#00E5FF',
        chestWidth: 0.92,
        drawerCount: 4,
        hasSideTrayAndTools: true,
        openAmount: 0.7,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Wide Open-Bay 3-Drawer',
      values: {
        colorway: 'mechanic_red',
        accentColor: '#FF9E2C',
        chestWidth: 1.00,
        drawerCount: 3,
        hasSideTrayAndTools: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'workshop_bench_vise',
    'cordless_impact_drill',
    'hydraulic_floor_jack',
    'pegboard_tool_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mechanic_red', 'cobalt_pro', 'industrial_yellow'], 'mechanic_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.72, 1.12, 0.88);
  const drawerCount = clampInt(options.drawerCount, 3, 5, 4);
  const hasSideTrayAndTools = options.hasSideTrayAndTools !== undefined ? Boolean(options.hasSideTrayAndTools) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, chestWidth, drawerCount, hasSideTrayAndTools, openAmount, nightMode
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
    mechanic_red:      { body: '#C63434', trim: '#2E343D', grip: '#E85D2A', led: '#00E5FF', badge: '#F2B83B' },
    cobalt_pro:        { body: '#2B5EA8', trim: '#2A3038', grip: '#FF9E2C', led: '#00E5FF', badge: '#E6EEF8' },
    industrial_yellow: { body: '#D99B26', trim: '#2A2F36', grip: '#C93B4B', led: '#FF9E2C', badge: '#22272E' }
  };
  const pal = PALETTES[colorway] || PALETTES.mechanic_red;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const rCaster = 0.048 * S;
  const casterH = 0.128 * S;
  const baseW = chestWidth * S;
  const baseD = 0.50 * S;
  const cabinetH = 0.74 * S;
  const topBayH = 0.105 * S;
  const lidH = 0.082 * S;
  const sideWallT = 0.030 * S;
  const backWallT = 0.028 * S;
  const botPlateT = 0.028 * S;
  const headerH = 0.056 * S;
  const topBayFloorY = casterH + cabinetH - topBayH;
  const lidHingeY = casterH + cabinetH;
  const lidHingeZ = -baseD * 0.5 + 0.014 * S;
  const drawerBayBotY = casterH + botPlateT + 0.008 * S;
  const drawerBayTopY = topBayFloorY - headerH - 0.010 * S;
  const drawerBayH = drawerBayTopY - drawerBayBotY;
  const innerW = baseW - sideWallT * 2;
  const innerD = baseD - backWallT;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, rCaster, casterH, baseW, baseD, cabinetH, topBayH, lidH,
    sideWallT, backWallT, botPlateT, headerH,
    topBayFloorY, lidHingeY, lidHingeZ,
    drawerBayBotY, drawerBayTopY, drawerBayH, innerW, innerD,
    drawerCount, hasSideTrayAndTools
  });

  const matBody = makeMat('mat_chest_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.36,
    metalness: 0.32,
    hdrMetalness: 0.48,
    hdrClearcoat: 0.35,
    hdrClearcoatRoughness: 0.24,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matTrim = makeMat('mat_chest_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.72,
    metalness: 0.14,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_chest_chrome', 'metal_hardware', {
    color: '#C6D0DA',
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matDarkSteel = makeMat('mat_chest_dark_steel', 'metal_hardware', {
    color: '#464E59',
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.82
  });
  const matRubber = makeMat('mat_chest_rubber', 'secondary_trim', {
    color: '#252930',
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_chest_grip', 'cloth_accent', {
    color: pal.grip,
    roughness: 0.54,
    metalness: 0.04,
    microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_chest_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mechanic_red;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_chest_body) matByName.mat_chest_body.color.set(p.body);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_grip) matByName.mat_chest_grip.color.set(p.grip);
    if (matByName.mat_chest_led) {
      matByName.mat_chest_led.color.set(gHex);
      setDayEmissive(matByName.mat_chest_led, gHex, 0.16);
      setNightEmissive(matByName.mat_chest_led, gHex, 1.45);
    }
  });

  // 1. Lower Chassis Frame & 4 Swivel Casters (y = 0 to casterH)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW - 0.012 * S, L.botPlateT, L.baseD - 0.012 * S, 0.008 * S, 2, smoothVal
  ));
  const plinthMesh = markNamedPart(makeMesh('chest_bottom_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.casterH + L.botPlateT * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const casterTireGeo = makeLatheProfile([
    [0, -0.018 * S],
    [L.rCaster * 0.62, -0.018 * S],
    [L.rCaster * 0.94, -0.015 * S],
    [L.rCaster, -0.009 * S],
    [L.rCaster, 0.009 * S],
    [L.rCaster * 0.94, 0.015 * S],
    [L.rCaster * 0.62, 0.018 * S],
    [0, 0.018 * S]
  ], 18);
  const casterHubGeo = makeLatheProfile([
    [0, -0.021 * S],
    [L.rCaster * 0.56, -0.021 * S],
    [L.rCaster * 0.58, 0.021 * S],
    [0, 0.021 * S]
  ], 14);
  const casterPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.8));
  const casterNeckGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.026 * S, 10);
  const casterForkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.028 * S], [0.022 * S, 0.028 * S], [0.016 * S, -0.036 * S], [-0.016 * S, -0.036 * S]],
    0.008 * S, 0.002 * S, { axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const brakeTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.044 * S, 0.003 * S, 1, 2.5));

  const casterX = L.baseW * 0.5 - 0.084 * S;
  const casterZ = L.baseD * 0.5 - 0.082 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * casterX;
      const cz = sz * casterZ;

      const plate = makeMesh(`caster_plate_${tag}`, casterPlateGeo, matDarkSteel);
      plate.position.set(cx, L.casterH - 0.003 * S, cz);
      animGroup.add(plate);

      const neck = makeMesh(`caster_neck_${tag}`, casterNeckGeo, matChrome);
      neck.position.set(cx, L.casterH - 0.019 * S, cz);
      animGroup.add(neck);

      for (const fx of [-1, 1]) {
        const fork = makeMesh(`caster_fork_${tag}_${fx > 0 ? 'l' : 'r'}`, casterForkGeo, matChrome);
        fork.position.set(cx + fx * 0.024 * S, L.rCaster + 0.024 * S, cz);
        animGroup.add(fork);
      }

      const tire = makeMesh(`caster_wheel_${tag}`, casterTireGeo, matRubber);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rCaster, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, casterHubGeo, matChrome);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rCaster, cz);
      animGroup.add(hub);

      if (sz > 0) {
        const brake = makeMesh(`caster_brake_${tag}`, brakeTabGeo, matGrip);
        brake.position.set(cx, L.rCaster + 0.038 * S, cz + 0.036 * S);
        brake.rotation.x = 0.28;
        animGroup.add(brake);
      }
    }
  }
  casterTireGeo.dispose(); casterHubGeo.dispose(); casterPlateGeo.dispose();
  casterNeckGeo.dispose(); casterForkGeo.dispose(); brakeTabGeo.dispose();

  // 2. Main Cabinet Carcass (Non-overlapping side/back walls + top bay floor + header rail)
  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideWallT, L.cabinetH, L.baseD, 0.008 * S, 2, smoothVal));
  const leftWall = markNamedPart(makeMesh('cabinet_wall_l', sideWallGeo, matBody));
  leftWall.position.set(L.baseW * 0.5 - L.sideWallT * 0.5, L.casterH + L.cabinetH * 0.5, 0);
  animGroup.add(leftWall);

  const rightWall = markNamedPart(makeMesh('cabinet_wall_r', sideWallGeo, matBody));
  rightWall.position.set(-(L.baseW * 0.5 - L.sideWallT * 0.5), L.casterH + L.cabinetH * 0.5, 0);
  animGroup.add(rightWall);
  sideWallGeo.dispose();

  const backWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.008 * S, L.cabinetH - 0.008 * S, L.backWallT, 0.006 * S, 2, smoothVal));
  const backWall = markNamedPart(makeMesh('cabinet_wall_back', backWallGeo, matBody));
  backWall.position.set(0, L.casterH + L.cabinetH * 0.5, -L.baseD * 0.5 + L.backWallT * 0.5 + 0.002 * S);
  animGroup.add(backWall);
  backWallGeo.dispose();

  // Top-bay divider shelf & anti-slip liner mat
  const bayFloorGeo = makeRoundedBox(L.innerW + 0.004 * S, 0.020 * S, L.innerD - 0.004 * S, 0.004 * S, 1, 2.5);
  const bayFloor = makeMesh('cabinet_top_bay_floor', bayFloorGeo, matBody);
  bayFloor.position.set(0, L.topBayFloorY - 0.010 * S, L.backWallT * 0.5);
  animGroup.add(bayFloor);
  bayFloorGeo.dispose();

  const bayLinerGeo = makeRoundedBox(L.innerW - 0.014 * S, 0.008 * S, L.innerD - 0.024 * S, 0.003 * S, 1, 2.5);
  const bayLiner = makeMesh('cabinet_top_bay_liner', bayLinerGeo, matRubber);
  bayLiner.position.set(0, L.topBayFloorY + 0.004 * S, L.backWallT * 0.5);
  animGroup.add(bayLiner);
  bayLinerGeo.dispose();

  // Front top-bay lip + lock header rail
  const topBayFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.006 * S, L.topBayH - 0.004 * S, 0.024 * S, 0.006 * S, 2, smoothVal));
  const topBayFront = makeMesh('cabinet_top_bay_front', topBayFrontGeo, matBody);
  topBayFront.position.set(0, L.topBayFloorY + (L.topBayH - 0.004 * S) * 0.5, L.baseD * 0.5 - 0.014 * S);
  animGroup.add(topBayFront);
  topBayFrontGeo.dispose();

  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW + 0.006 * S, L.headerH, 0.028 * S, 0.006 * S, 2, smoothVal));
  const headerMesh = markNamedPart(makeMesh('cabinet_front_header', headerGeo, matTrim));
  headerMesh.position.set(0, L.topBayFloorY - L.headerH * 0.5 - 0.002 * S, L.baseD * 0.5 - 0.016 * S);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  // Central tubular key lock + night status LED indicator
  const lockBezelGeo = makeLatheProfile([
    [0, 0],
    [0.020 * S, 0],
    [0.020 * S, 0.012 * S],
    [0.015 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 14);
  const lockMesh = markNamedPart(makeMesh('chest_lock_cylinder', lockBezelGeo, matChrome));
  lockMesh.rotation.x = Math.PI * 0.5;
  lockMesh.position.set(0, L.topBayFloorY - L.headerH * 0.5 - 0.002 * S, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(lockMesh);
  lockBezelGeo.dispose();

  const lockLedGeo = makeRoundedBox(0.022 * S, 0.008 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const lockLed = makeMesh('chest_lock_status_led', lockLedGeo, matLed, false);
  lockLed.position.set(0.048 * S, L.topBayFloorY - L.headerH * 0.5 - 0.002 * S, L.baseD * 0.5 - 0.001 * S);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  // 4 Vertical Corner Rubber Bumpers + 1.5x Chrome Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.cabinetH - 0.016 * S, 0.038 * S, 0.010 * S, 2, 2.5));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const bumper = makeMesh(`cabinet_bumper_${bTag}`, bumperGeo, matTrim);
      bumper.position.set(
        sx * (L.baseW * 0.5 - 0.009 * S),
        L.casterH + L.cabinetH * 0.5,
        sz * (L.baseD * 0.5 - 0.009 * S)
      );
      animGroup.add(bumper);

      for (const [ryIdx, ryFrac] of [0.16, 0.84].entries()) {
        const rivet = makeMesh(`cabinet_rivet_${bTag}_${ryIdx + 1}`, rivetGeo, matChrome);
        rivet.position.set(
          sx * (L.baseW * 0.5 + 0.009 * S),
          L.casterH + L.cabinetH * ryFrac,
          sz * (L.baseD * 0.5 - 0.009 * S)
        );
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose(); rivetGeo.dispose();

  // Back-3/4 Detail: Stamped Reinforcement Ribs, Cord-Wrap Hooks & Industrial Spec Decal
  const backRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.06 * S, 0.022 * S, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const [rIdx, frac] of [0.24, 0.50, 0.76].entries()) {
    const rib = makeMesh(`cabinet_back_rib_${rIdx + 1}`, backRibGeo, matBody);
    rib.position.set(0, L.casterH + L.cabinetH * frac, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(rib);
  }
  backRibGeo.dispose();

  const cordHookGeo = makeTaperedTube(
    [[0, 0, 0], [0, 0, -0.042 * S], [0, 0.036 * S, -0.048 * S]],
    [0.008 * S, 0.007 * S, 0.006 * S], 10, 8, { profile: 'round' }
  );
  for (const sx of [-1, 1]) {
    const hook = makeMesh(`cabinet_cord_hook_${sx > 0 ? 'l' : 'r'}`, cordHookGeo, matDarkSteel);
    hook.position.set(sx * (L.innerW * 0.28), L.casterH + L.cabinetH * 0.62, -L.baseD * 0.5 + 0.006 * S);
    animGroup.add(hook);
  }
  cordHookGeo.dispose();

  const matBackSpecDecal = makeCanvasDecal('mat_chest_back_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D99B26';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D99B26';
    ctx2d.fillRect(16, 16, w - 32, 30);
    ctx2d.fillStyle = '#14171C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MAX LOAD 450 KG', w * 0.5, 37, w - 44);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('LOCK CASTERS BEFORE OPENING', w * 0.5, 76, w - 40);
    ctx2d.fillStyle = '#8F9AA8';
    ctx2d.font = '12px monospace';
    ctx2d.fillText('SERIES PRO-700 // ISO-9001', w * 0.5, 102, w - 40);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.15 });
  mountSurfaceDecal('chest_back_spec_plate', backWall, matBackSpecDecal, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, -0.01 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Graduated Sliding Drawers (drawer_1_pivot..drawer_N_pivot, prismatic_slide)
  const drawerWeights = [];
  for (let i = 0; i < L.drawerCount; i++) {
    drawerWeights.push(i === L.drawerCount - 1 ? 1.65 : (i === L.drawerCount - 2 ? 1.15 : 0.85));
  }
  const weightSum = drawerWeights.reduce((acc, v) => acc + v, 0);
  const gapY = 0.010 * S;
  const usableDrawerH = L.drawerBayH - gapY * (L.drawerCount - 1);
  const drawerBoxW = L.innerW - 0.022 * S;
  const drawerBoxD = L.innerD - 0.026 * S;
  const drawerFrontZ = L.baseD * 0.5 - 0.008 * S;

  let cursorY = L.drawerBayTopY;
  for (let i = 0; i < L.drawerCount; i++) {
    const dIdx = i + 1;
    const dH = usableDrawerH * (drawerWeights[i] / weightSum);
    const centerY = cursorY - dH * 0.5;
    cursorY -= (dH + gapY);

    const isTopDrawer = dIdx === 1;
    const slideDist = isTopDrawer ? openAmount * 0.22 * S : 0;

    const drawerPivot = markNamedPart(mountPivotAtLocal(`drawer_${dIdx}_pivot`, animGroup, [0, centerY, drawerFrontZ], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, 0.26 * S] },
      defaultOpenRatio: isTopDrawer ? openAmount : 0
    }));
    const drawerOffset = makeOffsetGroup(drawerPivot, `drawer_${dIdx}_offset`, { pos: [0, 0, slideDist] });

    // Hollow drawer body behind the front face
    const trayGeo = makeRecessedPanel(
      drawerBoxW, dH - 0.010 * S, drawerBoxD,
      0.014 * S, (dH - 0.010 * S) * 0.72, 0.004 * S, { upAxis: '+y' }
    );
    const trayMesh = makeMesh(`drawer_${dIdx}_tray`, trayGeo, matDarkSteel);
    trayMesh.position.set(0, 0, -drawerBoxD * 0.5 - 0.006 * S);
    drawerOffset.add(trayMesh);
    trayGeo.dispose();

    // Front fascia panel
    const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.008 * S, dH, 0.022 * S, 0.006 * S, 2, smoothVal));
    const fasciaMesh = makeMesh(`drawer_${dIdx}_front`, fasciaGeo, matBody);
    fasciaMesh.position.set(0, 0, 0);
    drawerOffset.add(fasciaMesh);
    fasciaGeo.dispose();

    // Brushed aluminum/chrome full-width lip pull handle
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW - 0.044 * S, 0.020 * S, 0.020 * S, 0.005 * S, 2, 2.6));
    const pullMesh = makeMesh(`drawer_${dIdx}_pull`, pullGeo, matChrome);
    pullMesh.position.set(0, dH * 0.5 - 0.018 * S, 0.014 * S);
    drawerOffset.add(pullMesh);
    pullGeo.dispose();

    // Label card strip under pull handle
    const labelGeo = makeRoundedBox(0.11 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const labelMesh = makeMesh(`drawer_${dIdx}_label`, labelGeo, matTrim);
    labelMesh.position.set(0, dH * 0.5 - 0.036 * S, 0.011 * S);
    drawerOffset.add(labelMesh);
    labelGeo.dispose();

    // Ball-bearing side slide rails
    const railGeo = makeRoundedBox(0.008 * S, 0.018 * S, drawerBoxD - 0.02 * S, 0.002 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`drawer_${dIdx}_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matChrome);
      rail.position.set(sx * (drawerBoxW * 0.5 + 0.004 * S), 0, -drawerBoxD * 0.5 - 0.006 * S);
      drawerOffset.add(rail);
    }
    railGeo.dispose();

    // Organized sockets inside top drawer when open
    if (isTopDrawer && L.hasSideTrayAndTools) {
      const linerGeo = makeRoundedBox(drawerBoxW - 0.034 * S, 0.006 * S, drawerBoxD - 0.034 * S, 0.002 * S, 1, 2.4);
      const dLiner = makeMesh('drawer_1_liner', linerGeo, matRubber);
      dLiner.position.set(0, -(dH - 0.010 * S) * 0.24, -drawerBoxD * 0.5 - 0.006 * S);
      drawerOffset.add(dLiner);
      linerGeo.dispose();

      const sockRailGeo = makeRoundedBox(drawerBoxW * 0.58, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.4);
      const sockRail = makeMesh('drawer_1_socket_rail', sockRailGeo, matGrip);
      sockRail.position.set(0, -(dH - 0.010 * S) * 0.18, -drawerBoxD * 0.34);
      drawerOffset.add(sockRail);
      sockRailGeo.dispose();

      for (let sIdx = 0; sIdx < 6; sIdx++) {
        const rSock = (0.010 + sIdx * 0.0014) * S;
        const sockH = (0.026 + sIdx * 0.002) * S;
        const sockGeo = makeLatheProfile([
          [0, 0], [rSock, 0], [rSock, sockH * 0.88], [rSock * 0.85, sockH], [0, sockH]
        ], 10);
        const sockMesh = makeMesh(`drawer_1_socket_${sIdx + 1}`, sockGeo, matChrome);
        const sxPos = (-0.5 + sIdx / 5) * (drawerBoxW * 0.46);
        sockMesh.position.set(sxPos, -(dH - 0.010 * S) * 0.16, -drawerBoxD * 0.34);
        drawerOffset.add(sockMesh);
        sockGeo.dispose();
      }
    }
  }

  // 4. Hinged Hollow Top Lid (lid_pivot at upper-rear rim)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidW = L.baseW + 0.008 * S;
  const lidD = L.baseD + 0.008 * S;
  const lidCenterZ = L.baseD * 0.5 - 0.014 * S;
  const lidGeo = makeRecessedPanel(lidW, L.lidH, lidD, 0.032 * S, L.lidH * 0.72, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chest_top_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top rubber anti-slip work mat on lid
  const lidMatGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW - 0.068 * S, 0.010 * S, lidD - 0.068 * S, 0.004 * S, 2, 2.5));
  const lidMatMesh = markNamedPart(makeMesh('chest_lid_work_mat', lidMatGeo, matRubber));
  lidMatMesh.position.set(0, L.lidH + 0.003 * S, lidCenterZ);
  lidOffset.add(lidMatMesh);
  lidMatGeo.dispose();

  // Front chrome lid latches + front brand nameplate decal
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.038 * S, 0.016 * S, 0.005 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`chest_lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matChrome);
    latch.position.set(sx * (lidW * 0.34), L.lidH * 0.24, lidCenterZ + lidD * 0.5 + 0.006 * S);
    lidOffset.add(latch);
  }
  latchGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_chest_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2027';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E0EA';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(14, 14, 18, h - 28);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PRO-TECH 700', w * 0.54, h * 0.65, w - 64);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('chest_front_brand_badge', lidMesh, matBrandDecal, [0.24 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Under-lid LED worklight strip (visible when lid opens, glows in nightMode)
  const ledHousingGeo = makeRoundedBox(lidW * 0.56, 0.014 * S, 0.024 * S, 0.004 * S, 1, 2.4);
  const ledHousing = makeMesh('chest_lid_led_housing', ledHousingGeo, matTrim);
  ledHousing.position.set(0, L.lidH - 0.024 * S, lidCenterZ - lidD * 0.30);
  lidOffset.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(lidW * 0.50, 0.008 * S, 0.014 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('chest_lid_led_bar', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.lidH - 0.030 * S, lidCenterZ - lidD * 0.30);
  lidOffset.add(ledStrip);
  ledStripGeo.dispose();

  // Rear chrome hinge knuckles on lid seam
  const hingeGeo = makeLatheProfile([
    [0, -0.045 * S], [0.011 * S, -0.045 * S], [0.011 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`chest_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(sx * (L.baseW * 0.32), L.lidHingeY, -L.baseD * 0.5 - 0.006 * S);
    animGroup.add(knuckle);
  }
  hingeGeo.dispose();

  // 5. Left-Side Tubular Chrome Push Handle
  const handleY = L.casterH + L.cabinetH - 0.095 * S;
  const handleX = L.baseW * 0.5;
  const handleHalfSpan = L.baseD * 0.32;
  const handleGeo = makeTaperedTube([
    [handleX - 0.012 * S, handleY, -handleHalfSpan],
    [handleX + 0.068 * S, handleY, -handleHalfSpan],
    [handleX + 0.078 * S, handleY, -handleHalfSpan * 0.72],
    [handleX + 0.078 * S, handleY, handleHalfSpan * 0.72],
    [handleX + 0.068 * S, handleY, handleHalfSpan],
    [handleX - 0.012 * S, handleY, handleHalfSpan]
  ], 0.014 * S, 20, 10, { profile: 'round' });
  const pushHandle = markNamedPart(makeMesh('chest_push_handle', handleGeo, matChrome));
  animGroup.add(pushHandle);
  handleGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.046 * S, 0.046 * S, 0.005 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const flange = makeMesh(`push_handle_flange_${sz > 0 ? 'f' : 'b'}`, flangeGeo, matTrim);
    flange.position.set(handleX + 0.004 * S, handleY, sz * handleHalfSpan);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // 6. Optional Side Utility Tray, Magnetic Screwdriver Rack & Top-Bay Wrench Set
  if (L.hasSideTrayAndTools) {
    const sideX = -L.baseW * 0.5;
    const trayW = 0.14 * S;
    const trayD = L.baseD * 0.68;
    const trayH = 0.046 * S;
    const trayY = L.casterH + L.cabinetH - 0.14 * S;

    const sideTrayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.012 * S, trayH * 0.72, 0.005 * S, { upAxis: '+y' });
    const sideTray = markNamedPart(makeMesh('side_utility_tray', sideTrayGeo, matTrim));
    sideTray.position.set(sideX - trayW * 0.5 + 0.006 * S, trayY, 0);
    animGroup.add(sideTray);
    sideTrayGeo.dispose();

    const bracketGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [-trayW * 0.78, 0], [0, -0.068 * S]],
      0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
    ));
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`side_tray_bracket_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matDarkSteel);
      brk.position.set(sideX + 0.004 * S, trayY - trayH * 0.45, sz * (trayD * 0.34));
      animGroup.add(brk);
    }
    bracketGeo.dispose();

    // Oil can resting inside the side utility tray
    const oilCanGeo = makeLatheProfile([
      [0, 0],
      [0.032 * S, 0],
      [0.032 * S, 0.088 * S],
      [0.022 * S, 0.106 * S],
      [0.008 * S, 0.112 * S],
      [0.006 * S, 0.136 * S],
      [0, 0.136 * S]
    ], 14);
    const oilCan = markNamedPart(makeMesh('side_tray_oil_can', oilCanGeo, matGrip));
    oilCan.position.set(sideX - trayW * 0.48, trayY - trayH * 0.18, 0.065 * S);
    animGroup.add(oilCan);
    oilCanGeo.dispose();

    // Magnetic screwdriver bar + 3 screwdrivers on right flank
    const magBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, trayD * 0.82, 0.004 * S, 1, 2.4));
    const magBar = makeMesh('side_magnetic_bar', magBarGeo, matDarkSteel);
    magBar.position.set(sideX - 0.008 * S, trayY - 0.14 * S, 0);
    animGroup.add(magBar);
    magBarGeo.dispose();

    const sdHandleGeo = makeLatheProfile([
      [0, 0], [0.011 * S, 0], [0.015 * S, 0.022 * S], [0.013 * S, 0.068 * S], [0.015 * S, 0.092 * S], [0, 0.096 * S]
    ], 10);
    const sdShaftGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.115 * S, 8);
    for (const [sdIdx, dz] of [-0.075, 0, 0.075].entries()) {
      const handle = makeMesh(`side_screwdriver_handle_${sdIdx + 1}`, sdHandleGeo, matGrip);
      handle.position.set(sideX - 0.024 * S, trayY - 0.14 * S, dz * S);
      animGroup.add(handle);

      const shaft = makeMesh(`side_screwdriver_shaft_${sdIdx + 1}`, sdShaftGeo, matChrome);
      shaft.position.set(sideX - 0.024 * S, trayY - 0.195 * S, dz * S);
      animGroup.add(shaft);
    }
    sdHandleGeo.dispose(); sdShaftGeo.dispose();

    // Top-Bay Combination Wrenches resting on the rubber liner (strictly below lidHingeY)
    const wrenchY = L.topBayFloorY + 0.014 * S;
    for (let wIdx = 0; wIdx < 4; wIdx++) {
      const wLen = (0.18 + wIdx * 0.036) * S;
      const hw = wLen * 0.5;
      const wrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-hw, -0.014 * S], [-hw + 0.024 * S, -0.018 * S], [-hw + 0.034 * S, -0.008 * S],
        [hw - 0.034 * S, -0.008 * S], [hw - 0.022 * S, -0.017 * S], [hw, -0.012 * S],
        [hw, 0.012 * S], [hw - 0.022 * S, 0.017 * S], [hw - 0.034 * S, 0.008 * S],
        [-hw + 0.034 * S, 0.008 * S], [-hw + 0.024 * S, 0.018 * S], [-hw, 0.014 * S]
      ], 0.010 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
      const wrench = makeMesh(`top_bay_wrench_${wIdx + 1}`, wrenchGeo, matChrome);
      wrench.position.set(-L.innerW * 0.14, wrenchY, (-0.12 + wIdx * 0.068) * S);
      wrench.rotation.y = (wIdx % 2 === 0 ? 0.04 : -0.03);
      animGroup.add(wrench);
      wrenchGeo.dispose();
    }

    // Mechanic Rubber Mallet in right side of top bay
    const malletHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.052 * S, 0.095 * S, 0.010 * S, 2, 2.6));
    const malletHead = makeMesh('top_bay_mallet_head', malletHeadGeo, matRubber);
    malletHead.position.set(L.innerW * 0.24, L.topBayFloorY + 0.034 * S, -0.075 * S);
    animGroup.add(malletHead);
    malletHeadGeo.dispose();

    const malletHandleGeo = makeTaperedTube(
      [[0, 0, 0], [0, 0, 0.20 * S]], [0.011 * S, 0.014 * S], 10, 8, { profile: 'round' }
    );
    const malletHandle = makeMesh('top_bay_mallet_handle', malletHandleGeo, matGrip);
    malletHandle.position.set(L.innerW * 0.24, L.topBayFloorY + 0.034 * S, -0.055 * S);
    animGroup.add(malletHandle);
    malletHandleGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.topBayFloorY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.008 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('slot_1', animGroup, [-(L.baseW * 0.5 + 0.025 * S), L.casterH + L.cabinetH * 0.68, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_rolling_tool_chest',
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