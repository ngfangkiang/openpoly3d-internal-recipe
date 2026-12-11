// Asset: rolling_tool_cabinet | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Mechanic's rolling steel tool cabinet with prismatic sliding drawers, hinged top chest, and swivel casters.

export const meta = {
  id: 'rolling_tool_cabinet',
  name: 'Rolling Tool Cabinet',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'tool_storage', 'customizable_colorway'],
  sceneTags: ['workshop', 'garage', 'tool_cabinet', 'mechanic', 'crafting', 'industrial', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top workbench surface or closed top chest lid for stacking toolboxes or parts trays',
    interior_socket: 'Inside top sliding drawer cavity for tools or small mechanical pickups',
    slot_1: 'Right-side magnetic tool caddy slot for spray cans or handheld tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_shop',
      options: ['crimson_shop', 'cobalt_garage', 'obsidian_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.05
    },
    drawerCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasTopToolChest: {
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
      label: 'Crimson Pro Roll-Cab',
      values: { colorway: 'crimson_shop', accentColor: '', cabinetWidth: 0.88, drawerCount: 4, hasTopToolChest: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact 3-Drawer Cart',
      values: { colorway: 'cobalt_garage', accentColor: '', cabinetWidth: 0.72, drawerCount: 3, hasTopToolChest: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Wide Master Chest Open',
      values: { colorway: 'obsidian_pro', accentColor: '', cabinetWidth: 1.12, drawerCount: 5, hasTopToolChest: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Night Shift Garage Bay',
      values: { colorway: 'obsidian_pro', accentColor: '#00E5FF', cabinetWidth: 0.92, drawerCount: 4, hasTopToolChest: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Workbench Roll-Cab',
      values: { colorway: 'crimson_shop', accentColor: '#FF9E2C', cabinetWidth: 1.02, drawerCount: 5, hasTopToolChest: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'workshop_bench_vise',
    'mechanics_socket_wrench_set',
    'garage_pegboard_tool_rack',
    'industrial_air_compressor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_shop', 'cobalt_garage', 'obsidian_pro'], 'crimson_shop');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.72, 1.12, 0.88);
  const drawerCount = clampInt(options.drawerCount, 3, 5, 4);
  const hasTopToolChest = options.hasTopToolChest !== undefined ? Boolean(options.hasTopToolChest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, drawerCount, hasTopToolChest, openAmount, nightMode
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
    crimson_shop:  { body: '#C42E38', dark: '#2E343D', rubber: '#22262C', chrome: '#C8D2DC', grip: '#E89B2C', led: '#FFF2C6' },
    cobalt_garage: { body: '#2558B0', dark: '#2B323C', rubber: '#20242A', chrome: '#CCD6E0', grip: '#E0483E', led: '#00E5FF' },
    obsidian_pro:  { body: '#303640', dark: '#1F242B', rubber: '#181B20', chrome: '#D4A24C', grip: '#C93B4B', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_shop;
  const ledHex = resolveHex(accentColor, pal.led);

  const rWheel = 0.052;
  const wheelW = 0.036;
  const casterH = 0.135;
  const cabW = cabinetWidth;
  const cabH = 0.76;
  const cabD = 0.52;
  const frameBorder = 0.042;
  const headerH = 0.056;
  const bayW = cabW - frameBorder * 2;
  const bayBotY = casterH + frameBorder;
  const bayTopY = casterH + cabH - frameBorder - headerH;
  const bayH = bayTopY - bayBotY;
  const cabTopY = casterH + cabH;
  const topMatH = 0.016;
  const drawerStroke = 0.28;
  const topChestW = cabW * 0.90;
  const topChestD = cabD * 0.84;
  const topChestBaseH = 0.19;
  const topLidH = 0.082;
  const topChestY = cabTopY + topMatH;
  const lidHingeY = topChestY + topChestBaseH;
  const lidHingeZ = -topChestD * 0.5;

  const L = strictLayout({
    rWheel, wheelW, casterH, cabW, cabH, cabD, frameBorder, headerH,
    bayW, bayBotY, bayTopY, bayH, cabTopY, topMatH, drawerStroke,
    topChestW, topChestD, topChestBaseH, topLidH, topChestY, lidHingeY, lidHingeZ,
    drawerCount, hasTopToolChest
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.48);

  const matBody = makeMat('mat_cab_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.26, hdrMetalness: 0.45,
    clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'panel_lines'
  });
  const matDark = makeMat('mat_cab_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.65
  });
  const matRubber = makeMat('mat_cab_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matRubberFlat = makeMat('mat_cab_rubber_flat', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_cab_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGrip = makeMat('mat_cab_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.46, metalness: 0.05, microKind: 'knurled_grip'
  });
  const matLed = makeMat('mat_cab_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matBadgeDecal = makeCanvasDecal('mat_cab_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4DCE6';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E89B2C';
    ctx2d.fillRect(14, 14, 14, h - 28);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRO-TECH 5000', w * 0.54, h * 0.52, w - 52);
  }, { width: 256, height: 80, roughness: 0.30, metalness: 0.35 });

  const matSpecDecal = makeCanvasDecal('mat_cab_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#CFD7E0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B323B';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(10, 10, w - 20, 28);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY DUTY ROLL-CAB', w * 0.5, 24, w - 28);
    ctx2d.fillStyle = '#2B323B';
    ctx2d.font = 'bold 15px monospace';
    ctx2d.fillText('MAX LOAD: 450 KG', w * 0.5, 58, w - 28);
    ctx2d.fillText('SN: OP3D-RC-2026', w * 0.5, 84, w - 28);
  }, { width: 256, height: 112, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_shop;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cab_body) matByName.mat_cab_body.color.set(p.body);
    if (matByName.mat_cab_dark) matByName.mat_cab_dark.color.set(p.dark);
    if (matByName.mat_cab_rubber) matByName.mat_cab_rubber.color.set(p.rubber);
    if (matByName.mat_cab_rubber_flat) matByName.mat_cab_rubber_flat.color.set(p.rubber);
    if (matByName.mat_cab_chrome) matByName.mat_cab_chrome.color.set(p.chrome);
    if (matByName.mat_cab_grip) matByName.mat_cab_grip.color.set(p.grip);
    if (matByName.mat_cab_led) {
      matByName.mat_cab_led.color.set(lHex);
      setDayEmissive(matByName.mat_cab_led, lHex, 0.16);
      setNightEmissive(matByName.mat_cab_led, lHex, 1.45);
    }
  });

  // --- Primary Main Cabinet Chassis (Recessed Front Bay) ---
  const chassisGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.frameBorder, L.cabD * 0.82, 0.014, { upAxis: '+z' });
  const chassisMesh = markNamedPart(makeMesh('cabinet_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.casterH + L.cabH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // Front top lock header rail spanning across bay top
  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.012, L.headerH, 0.036, 0.008, 2, smooth));
  const headerBar = makeMesh('cabinet_header_rail', headerBarGeo, matBody);
  headerBar.position.set(0, L.bayTopY + L.headerH * 0.5, L.cabD * 0.5 - 0.016);
  animGroup.add(headerBar);
  headerBarGeo.dispose();

  // Chrome tubular barrel lock + subtle status LED ring
  const lockBezelGeo = makeLatheProfile([[0, 0], [0.018, 0], [0.018, 0.010], [0.014, 0.014], [0, 0.014]], 12);
  const lockBezel = markNamedPart(makeMesh('cabinet_lock_cylinder', lockBezelGeo, matChrome));
  lockBezel.rotation.x = Math.PI * 0.5;
  lockBezel.position.set(L.bayW * 0.38, L.bayTopY + L.headerH * 0.5, L.cabD * 0.5 - 0.002);
  animGroup.add(lockBezel);
  lockBezelGeo.dispose();

  const lockLedGeo = new THREE.TorusGeometry(0.015, 0.003, 6, 14);
  const lockLed = makeMesh('cabinet_lock_led', lockLedGeo, matLed, false);
  lockLed.position.set(L.bayW * 0.38, L.bayTopY + L.headerH * 0.5, L.cabD * 0.5 + 0.009);
  animGroup.add(lockLed);
  lockLedGeo.dispose();

  // Front brand nameplate decal on header rail
  mountSurfaceDecal('cabinet_front_badge', headerBar, matBadgeDecal, [0.22, 0.042], {
    face: '+z',
    offsetUV: [-0.04, 0],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Under-lip localized LED worklight strip
  const underLedGeo = makeRoundedBox(L.bayW * 0.58, 0.008, 0.010, 0.003, 1, 2.4);
  const underLed = makeMesh('cabinet_worklight_strip', underLedGeo, matLed, false);
  underLed.position.set(0, L.bayTopY + 0.002, L.cabD * 0.5 - 0.006);
  animGroup.add(underLed);
  underLedGeo.dispose();

  // Bottom reinforcement skirt rail
  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.010, 0.028, L.cabD + 0.010, 0.008, 2, smooth));
  const baseSkirt = makeMesh('cabinet_base_skirt', baseSkirtGeo, matDark);
  baseSkirt.position.set(0, L.casterH + 0.014, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  // Top rubber ribbed workbench mat with raised lip
  const topMatGeo = makeRecessedPanel(L.cabW + 0.008, L.topMatH, L.cabD + 0.008, 0.018, L.topMatH * 0.55, 0.005, { upAxis: '+y' });
  const topMatMesh = markNamedPart(makeMesh('cabinet_top_mat', topMatGeo, matRubberFlat));
  topMatMesh.position.set(0, L.cabTopY + L.topMatH * 0.5, 0);
  animGroup.add(topMatMesh);
  topMatGeo.dispose();

  // 4 Vertical Corner Rubber Bumpers (stepped proud, zero coplanar Z-fighting)
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, L.cabH - 0.024, 0.032, 0.010, 2, 2.3));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bump = makeMesh(`cabinet_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubberFlat);
      bump.position.set(sx * (L.cabW * 0.5 - 0.004), L.casterH + L.cabH * 0.5, sz * (L.cabD * 0.5 - 0.004));
      animGroup.add(bump);
    }
  }
  bumperGeo.dispose();

  // --- Rear Panel Details (Back 3/4 Polish) ---
  const rearPanelGeo = makeRecessedPanel(L.cabW - 0.10, L.cabH - 0.14, 0.024, 0.028, 0.014, 0.006, { upAxis: '-z' });
  const rearPanel = markNamedPart(makeMesh('cabinet_rear_panel', rearPanelGeo, matDark));
  rearPanel.position.set(0, L.casterH + L.cabH * 0.5, -L.cabD * 0.5 - 0.006);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.44, 0.014, 0.018, 0.004, 1, 2.4));
  for (let li = 0; li < 3; li++) {
    const louver = makeMesh(`cabinet_rear_louver_${li + 1}`, louverGeo, matBody);
    louver.position.set(-L.cabW * 0.14, L.casterH + L.cabH * 0.28 + li * 0.034, -L.cabD * 0.5 - 0.012);
    louver.rotation.x = 0.24;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // Rear cord wrap cleats & coiled cable
  const cleatGeo = makeRoundedBox(0.022, 0.068, 0.042, 0.006, 1, 2.5);
  for (const [ci, cx] of [[1, L.cabW * 0.18], [2, L.cabW * 0.34]]) {
    const cleat = makeMesh(`cabinet_cord_cleat_${ci}`, cleatGeo, matChrome);
    cleat.position.set(cx, L.casterH + L.cabH * 0.34, -L.cabD * 0.5 - 0.024);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const cordLoopGeo = new THREE.TorusGeometry(0.062, 0.009, 8, 16);
  const cordLoop = makeMesh('cabinet_rear_cord_loop', cordLoopGeo, matRubberFlat);
  cordLoop.scale.set(1.35, 0.72, 1.0);
  cordLoop.position.set(L.cabW * 0.26, L.casterH + L.cabH * 0.34, -L.cabD * 0.5 - 0.026);
  animGroup.add(cordLoop);
  cordLoopGeo.dispose();

  mountSurfaceDecal('cabinet_rear_spec_plate', rearPanel, matSpecDecal, [0.22, 0.096], {
    face: '-z',
    offsetUV: [0, 0.14],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // --- 4 Heavy-Duty Swivel Casters (Grounded at y = 0) ---
  const tireGeo = makeLatheProfile([
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.62, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.38],
    [L.rWheel, L.wheelW * 0.38],
    [L.rWheel * 0.62, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ], 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56],
    [L.rWheel * 0.48, -L.wheelW * 0.56],
    [L.rWheel * 0.48, L.wheelW * 0.56],
    [0, L.wheelW * 0.56]
  ], 12);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, 0.016, 0.095, 0.004, 1, 2.6));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044, 0.014, 0.056, 0.004, 1, 2.5));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.095);
      const cz = sz * (L.cabD * 0.5 - 0.092);
      const casterGroup = markNamedPart(makeGroup(`caster_${tag}`));
      casterGroup.position.set(cx, 0, cz);
      animGroup.add(casterGroup);

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matDark);
      plate.position.set(0, L.casterH - 0.004, 0);
      casterGroup.add(plate);

      const swivelCollar = makeMesh(`caster_collar_${tag}`, new THREE.CylinderGeometry(0.028, 0.032, 0.024, 10), matChrome);
      swivelCollar.position.set(0, L.casterH - 0.020, 0);
      casterGroup.add(swivelCollar);

      // Twin fork cheeks bridging collar down to wheel axle
      for (const fx of [-1, 1]) {
        makeStrutBetween(
          `caster_fork_${tag}_${fx > 0 ? 'l' : 'r'}`,
          [fx * (L.wheelW * 0.62), L.casterH - 0.018, 0.008],
          [fx * (L.wheelW * 0.68), L.rWheel, -0.012],
          0.009,
          matDark,
          { parent: casterGroup, embed: 0.014 }
        );
      }

      const tire = makeMesh(`caster_tire_${tag}`, tireGeo, matRubber);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(0, L.rWheel, -0.012);
      casterGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matChrome);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(0, L.rWheel, -0.012);
      casterGroup.add(hub);

      if (sz > 0) {
        const brake = makeMesh(`caster_brake_${tag}`, brakeGeo, matGrip);
        brake.position.set(0, L.rWheel + L.rWheel * 0.88, 0.032);
        brake.rotation.x = 0.25;
        casterGroup.add(brake);
      }
    }
  }
  tireGeo.dispose();
  hubGeo.dispose();
  plateGeo.dispose();
  brakeGeo.dispose();

  // --- Asymmetric Side Push Handle (+X Left Side) ---
  const handleY = L.cabTopY - 0.095;
  const handleOutX = L.cabW * 0.5 + 0.088;
  const handleSpanZ = L.cabD * 0.34;
  const handleBarGeo = makeTaperedTube([
    [L.cabW * 0.5 - 0.012, handleY, -handleSpanZ],
    [handleOutX, handleY, -handleSpanZ],
    [handleOutX, handleY, handleSpanZ],
    [L.cabW * 0.5 - 0.012, handleY, handleSpanZ]
  ], 0.014, 20, 10, { profile: 'round' });
  const pushHandle = markNamedPart(makeMesh('cabinet_push_handle', handleBarGeo, matChrome));
  animGroup.add(pushHandle);
  handleBarGeo.dispose();

  const handleGripGeo = makeLatheProfile([
    [0, -handleSpanZ * 0.68],
    [0.019, -handleSpanZ * 0.64],
    [0.019, handleSpanZ * 0.64],
    [0, handleSpanZ * 0.68]
  ], 12);
  const handleGrip = makeMesh('cabinet_handle_grip', handleGripGeo, matRubberFlat);
  handleGrip.rotation.x = Math.PI * 0.5;
  handleGrip.position.set(handleOutX, handleY, 0);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  const mountFlangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020, 0.056, 0.056, 0.005, 1, 2.6));
  for (const [fi, fz] of [[1, -handleSpanZ], [2, handleSpanZ]]) {
    const flange = makeMesh(`cabinet_handle_flange_${fi}`, mountFlangeGeo, matDark);
    flange.position.set(L.cabW * 0.5 + 0.006, handleY, fz);
    animGroup.add(flange);
  }
  mountFlangeGeo.dispose();

  // --- Asymmetric Right-Side Magnetic Spray Can Caddy (-X Right Side) ---
  const caddyW = 0.095;
  const caddyH = 0.11;
  const caddyD = 0.24;
  const caddyX = -L.cabW * 0.5 - caddyW * 0.5 + 0.006;
  const caddyY = L.cabTopY - 0.18;
  const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.012, caddyH * 0.78, 0.005, { upAxis: '+y' });
  const sideCaddy = markNamedPart(makeMesh('cabinet_side_caddy', caddyGeo, matDark));
  sideCaddy.position.set(caddyX, caddyY, 0);
  animGroup.add(sideCaddy);
  caddyGeo.dispose();

  const rCan = 0.028;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan, 0], [rCan, 0.145], [rCan * 0.72, 0.165], [rCan * 0.42, 0.165], [0, 0.165]
  ], 12);
  const canCapGeo = makeLatheProfile([
    [0, 0.162], [rCan * 0.78, 0.162], [rCan * 0.74, 0.205], [0, 0.205]
  ], 10);
  for (const [ci, cz] of [[1, -0.052], [2, 0.052]]) {
    const canBody = makeMesh(`caddy_spray_can_${ci}`, canGeo, ci === 1 ? matChrome : matBody);
    canBody.position.set(caddyX, caddyY - caddyH * 0.28, cz);
    const canCap = makeMesh(`caddy_spray_cap_${ci}`, canCapGeo, matGrip);
    canCap.position.set(caddyX, caddyY - caddyH * 0.28, cz);
    animGroup.add(canBody, canCap);
  }
  canGeo.dispose();
  canCapGeo.dispose();

  // --- Graduated Prismatic Sliding Drawers ---
  const weights = [];
  for (let i = 0; i < L.drawerCount; i++) {
    weights.push(i === L.drawerCount - 1 ? 1.65 : (i === L.drawerCount - 2 ? 1.20 : 0.90));
  }
  const weightSum = weights.reduce((a, b) => a + b, 0);
  const gapY = 0.010;
  const usableH = L.bayH - gapY * (L.drawerCount + 1);
  const dW = L.bayW - 0.016;
  const dD = L.cabD * 0.76;

  let cursorY = L.bayTopY - gapY;
  let topDrawerOffset = null;

  const wrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.088, 0.010], [-0.068, 0.016], [-0.056, 0.007], [0.056, 0.007],
    [0.068, 0.015], [0.088, 0.009], [0.088, -0.009], [0.068, -0.015],
    [0.056, -0.007], [-0.056, -0.007], [-0.068, -0.016], [-0.088, -0.010]
  ], 0.008, 0.002, { axis: 'y', cornerRadius: 0.002, bevelSegments: 1 }));

  for (let i = 0; i < L.drawerCount; i++) {
    const idx = i + 1;
    const dH = (weights[i] / weightSum) * usableH;
    const centerY = cursorY - dH * 0.5;
    cursorY -= (dH + gapY);

    const openFrac = i === 0 ? openAmount : (i === 1 ? openAmount * 0.55 : 0.0);
    const slideZ = openFrac * L.drawerStroke;

    const dPivot = markNamedPart(mountPivotAtLocal(`drawer_${idx}_pivot`, animGroup, [0, centerY, L.cabD * 0.5 - 0.016], {
      role: 'drawer_slide',
      kind: 'prismatic_slide',
      axes: ['z'],
      limitsMeters: { z: [0, L.drawerStroke] },
      defaultOpenRatio: openFrac
    }));
    const dOff = makeOffsetGroup(dPivot, `drawer_${idx}_offset`, { pos: [0, 0, slideZ] });
    if (i === 0) topDrawerOffset = dOff;

    // Hollow upward-opening steel drawer box
    const boxGeo = makeRecessedPanel(dW, dH - 0.006, dD, 0.016, (dH - 0.006) * 0.74, 0.005, { upAxis: '+y' });
    const boxMesh = makeMesh(`drawer_${idx}_box`, boxGeo, matDark);
    boxMesh.position.set(0, 0, -dD * 0.5);
    dOff.add(boxMesh);
    boxGeo.dispose();

    // Front face plate
    const frontGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW + 0.010, dH, 0.022, 0.006, 2, smooth));
    const frontMesh = makeMesh(`drawer_${idx}_front`, frontGeo, matBody);
    frontMesh.position.set(0, 0, 0.004);
    dOff.add(frontMesh);
    frontGeo.dispose();

    // Full-width brushed aluminum pull bar
    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW - 0.042, 0.020, 0.022, 0.005, 1, 2.5));
    const pullMesh = makeMesh(`drawer_${idx}_pull`, pullGeo, matChrome);
    pullMesh.position.set(0, dH * 0.24, 0.022);
    dOff.add(pullMesh);
    pullGeo.dispose();

    // Foam liner & tools inside top 2 drawers
    if (i < 2) {
      const linerGeo = makeRoundedBox(dW - 0.040, 0.010, dD - 0.040, 0.003, 1, 2.4);
      const liner = makeMesh(`drawer_${idx}_liner`, linerGeo, matRubberFlat);
      liner.position.set(0, -dH * 0.28, -dD * 0.5);
      dOff.add(liner);
      linerGeo.dispose();

      for (const [ti, tx, rotY] of [[1, -dW * 0.22, 0.08], [2, 0.04, -0.05], [3, dW * 0.24, 0.14]]) {
        const wMesh = makeMesh(`drawer_${idx}_wrench_${ti}`, wrenchGeo, matChrome);
        wMesh.position.set(tx, -dH * 0.28 + 0.010, -dD * 0.36);
        wMesh.rotation.y = rotY;
        dOff.add(wMesh);
      }
    }
  }

  // --- Optional Articulated Top Tool Chest OR Workbench Props ---
  let topStackHost = animGroup;
  let topStackPos = [0, L.cabTopY + L.topMatH, 0];

  if (L.hasTopToolChest) {
    const chestBaseGeo = makeRecessedPanel(L.topChestW, L.topChestBaseH, L.topChestD, 0.030, L.topChestBaseH * 0.72, 0.010, { upAxis: '+y' });
    const chestBase = markNamedPart(makeMesh('top_chest_base', chestBaseGeo, matBody));
    chestBase.position.set(0, L.topChestY + L.topChestBaseH * 0.5, 0);
    animGroup.add(chestBase);
    chestBaseGeo.dispose();

    // Side carrying handles on top chest
    const chestHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.024, 0.11, 0.006, 1, 2.5));
    for (const sx of [-1, 1]) {
      const ch = makeMesh(`top_chest_handle_${sx > 0 ? 'l' : 'r'}`, chestHandleGeo, matChrome);
      ch.position.set(sx * (L.topChestW * 0.5 + 0.010), L.topChestY + L.topChestBaseH * 0.55, 0);
      animGroup.add(ch);
    }
    chestHandleGeo.dispose();

    // Interior foam tray + socket rail + tools inside top chest
    const trayFoamGeo = makeRoundedBox(L.topChestW - 0.072, 0.016, L.topChestD - 0.072, 0.004, 1, 2.4);
    const trayFoam = makeMesh('top_chest_foam_tray', trayFoamGeo, matRubberFlat);
    trayFoam.position.set(0, L.topChestY + L.topChestBaseH * 0.34, 0);
    animGroup.add(trayFoam);
    trayFoamGeo.dispose();

    const sockGeo = makeLatheProfile([[0, 0], [0.014, 0], [0.014, 0.036], [0, 0.036]], 10);
    for (let si = 0; si < 5; si++) {
      const sock = makeMesh(`top_chest_socket_${si + 1}`, sockGeo, matChrome);
      sock.position.set(-L.topChestW * 0.28 + si * 0.042, L.topChestY + L.topChestBaseH * 0.34 + 0.008, -L.topChestD * 0.18);
      animGroup.add(sock);
    }
    sockGeo.dispose();

    for (const [wi, wx, wz] of [[1, L.topChestW * 0.16, -0.04], [2, L.topChestW * 0.14, 0.06]]) {
      const wr = makeMesh(`top_chest_wrench_${wi}`, wrenchGeo, matChrome);
      wr.position.set(wx, L.topChestY + L.topChestBaseH * 0.34 + 0.014, wz);
      wr.rotation.y = wi === 1 ? 0.12 : -0.06;
      animGroup.add(wr);
    }

    // Screwdriver handle + shaft inside top chest
    const sdHandleGeo = makeLatheProfile([[0, 0], [0.014, 0.006], [0.016, 0.055], [0.011, 0.088], [0, 0.092]], 10);
    const sdHandle = makeMesh('top_chest_screwdriver_grip', sdHandleGeo, matGrip);
    sdHandle.rotation.z = Math.PI * 0.5;
    sdHandle.position.set(-L.topChestW * 0.12, L.topChestY + L.topChestBaseH * 0.34 + 0.018, L.topChestD * 0.16);
    const sdShaft = makeMesh('top_chest_screwdriver_shaft', new THREE.CylinderGeometry(0.004, 0.004, 0.12, 8), matChrome);
    sdShaft.rotation.z = Math.PI * 0.5;
    sdShaft.position.set(-L.topChestW * 0.12 - 0.14, L.topChestY + L.topChestBaseH * 0.34 + 0.018, L.topChestD * 0.16);
    animGroup.add(sdHandle, sdShaft);
    sdHandleGeo.dispose();

    // Front draw latches on top chest base
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036, 0.054, 0.018, 0.005, 1, 2.6));
    for (const sx of [-1, 1]) {
      const latch = makeMesh(`top_chest_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matChrome);
      latch.position.set(sx * (L.topChestW * 0.32), L.lidHingeY - 0.012, L.topChestD * 0.5 + 0.008);
      animGroup.add(latch);
    }
    latchGeo.dispose();

    // Articulated Hinged Top Lid (Zeroed Rest Pose + makeOffsetGroup preview)
    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-95, 0] },
      defaultOpenRatio: openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

    const lidGeo = makeRecessedPanel(L.topChestW + 0.008, L.topLidH, L.topChestD + 0.008, 0.024, L.topLidH * 0.68, 0.010, { upAxis: '-y' });
    const lidMesh = markNamedPart(makeMesh('top_chest_lid', lidGeo, matBody));
    lidMesh.position.set(0, L.topLidH * 0.5, L.topChestD * 0.5);
    lidOffset.add(lidMesh);
    lidGeo.dispose();

    const lidPullGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topChestW * 0.42, 0.018, 0.020, 0.005, 1, 2.5));
    const lidPull = makeMesh('top_chest_lid_pull', lidPullGeo, matChrome);
    lidPull.position.set(0, L.topLidH * 0.42, L.topChestD + 0.012);
    lidOffset.add(lidPull);
    lidPullGeo.dispose();

    // Twin rear hinge knuckles
    const hingeGeo = new THREE.CylinderGeometry(0.010, 0.010, 0.056, 8);
    for (const sx of [-1, 1]) {
      const hinge = makeMesh(`top_chest_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
      hinge.rotation.z = Math.PI * 0.5;
      hinge.position.set(sx * (L.topChestW * 0.34), 0, -0.004);
      lidOffset.add(hinge);
    }
    hingeGeo.dispose();

    topStackHost = lidOffset;
    topStackPos = [0, L.topLidH, L.topChestD * 0.5];
  } else {
    // Workbench mode props: magnetic stainless parts dish + wrench on rubber top mat
    const dishGeo = makeLatheProfile([
      [0, 0], [0.068, 0], [0.076, 0.022], [0.068, 0.024], [0.060, 0.007], [0, 0.007]
    ], 16);
    const dish = markNamedPart(makeMesh('workbench_magnetic_dish', dishGeo, matChrome));
    dish.position.set(L.cabW * 0.24, L.cabTopY + L.topMatH * 0.55, -0.06);
    animGroup.add(dish);
    dishGeo.dispose();

    const topWrench = makeMesh('workbench_top_wrench', wrenchGeo, matChrome);
    topWrench.position.set(-L.cabW * 0.16, L.cabTopY + L.topMatH * 0.55 + 0.005, 0.06);
    topWrench.rotation.y = 0.28;
    animGroup.add(topWrench);
  }
  wrenchGeo.dispose();

  // --- Standard Hardware Sockets & Collider ---
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('interior_socket', topDrawerOffset || animGroup, [0, 0.01, -dD * 0.42], [0, 0, 0], {
    accepts: ['tool', 'pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [caddyX, caddyY + caddyH * 0.45, 0], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rolling_tool_cabinet',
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