// Asset: broadcast_switcher_console | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture (workstation_pro_rig) | Rig: hinge_mechanism
// Features: Sloped switcher deck, articulated T-bar fader, sliding rack drawer, rear service bay, optional dual multiviewer bridge

export const meta = {
  id: 'broadcast_switcher_console',
  name: 'Broadcast Switcher Console',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.98,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['workstation_desk', 'interactive_console', 'openable_drawer', 'hinged_fader', 'surface_placement'],
  sceneTags: ['broadcast', 'switcher', 'console', 'studio', 'creator', 'workstation', 'video_mixer', 'control_desk'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front operator deck center for script notes, tally tablet, or intercom',
    monitor_slot: 'Top center of multiviewer bridge or rear deck for extra monitor or tally mount',
    interior_socket: 'Inside sliding under-desk rack drawer for SSD media or patch cables',
    cup_slot: 'Right-side operator deck zone for studio mug or headset stand'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'studio_obsidian',
      options: ['studio_obsidian', 'broadcast_silver', 'retro_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    consoleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.18,
      max: 1.78,
      step: 0.10
    },
    hasMultiviewBridge: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Broadcast Suite',
      values: { colorway: 'studio_obsidian', accentColor: '', consoleWidth: 1.48, hasMultiviewBridge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact OB Van Switcher',
      values: { colorway: 'broadcast_silver', accentColor: '', consoleWidth: 1.18, hasMultiviewBridge: false, openAmount: 0.0, nightMode: false, scale: 0.88 }
    },
    grand_max: {
      label: 'Grand Master Control Desk',
      values: { colorway: 'studio_obsidian', accentColor: '', consoleWidth: 1.78, hasMultiviewBridge: true, openAmount: 0.7, nightMode: false, scale: 1.12 }
    },
    night_or_state: {
      label: 'Live On-Air Night Desk',
      values: { colorway: 'retro_cobalt', accentColor: '#00E5FF', consoleWidth: 1.58, hasMultiviewBridge: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Silver Tabletop Deck',
      values: { colorway: 'broadcast_silver', accentColor: '#FF9E2C', consoleWidth: 1.38, hasMultiviewBridge: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_boom_microphone',
    'broadcast_camera_pedestal',
    'studio_rack_monitor_wall',
    'ergonomic_producer_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['studio_obsidian', 'broadcast_silver', 'retro_cobalt'], 'studio_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const consoleWidth = clamp(options.consoleWidth, 1.18, 1.78, 1.48);
  const hasMultiviewBridge = options.hasMultiviewBridge !== undefined ? Boolean(options.hasMultiviewBridge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, consoleWidth, hasMultiviewBridge, openAmount, nightMode, scale: S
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
    studio_obsidian:  { chassis: '#343A44', bolster: '#6E4726', frame: '#23272F', metal: '#B8C4D0', leather: '#2B2F36', accent: '#00E5FF' },
    broadcast_silver: { chassis: '#9AA5B4', bolster: '#3E4652', frame: '#2E343E', metal: '#D4DCE6', leather: '#383E48', accent: '#FF9E2C' },
    retro_cobalt:     { chassis: '#2F4D7A', bolster: '#8B5A32', frame: '#222834', metal: '#C6CFD9', leather: '#2A303B', accent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.studio_obsidian;
  const accentHex = resolveHex(accentColor, pal.accent);

  const deskW = consoleWidth * S;
  const deskD = 0.80 * S;
  const deskH = 0.76 * S;
  const topThick = 0.050 * S;
  const apronH = 0.145 * S;
  const legH = deskH - topThick;
  const wedgeW = deskW - 0.16 * S;
  const wedgeFrontZ = 0.20 * S;
  const wedgeRearZ = -0.32 * S;
  const wedgeFrontH = 0.046 * S;
  const wedgeRearH = 0.172 * S;
  const slopeStartZ = -0.25 * S;
  const slopeEndZ = 0.19 * S;
  const slopeDz = slopeEndZ - slopeStartZ;
  const slopeDy = wedgeRearH - wedgeFrontH;
  const slopeLen = Math.hypot(slopeDz, slopeDy);
  const slopeAngle = Math.atan2(slopeDy, slopeDz);
  const slopeCenterY = deskH + (wedgeRearH + wedgeFrontH) * 0.5;
  const slopeCenterZ = (slopeStartZ + slopeEndZ) * 0.5;
  const drawerW = Math.min(0.46 * S, deskW * 0.34);
  const drawerH = 0.115 * S;
  const drawerD = 0.48 * S;
  const drawerStroke = 0.28 * S;
  const bridgeY = deskH + wedgeRearH + 0.26 * S;
  const bridgeTopY = bridgeY + 0.18 * S;
  const sm = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, deskW, deskD, deskH, topThick, apronH, legH,
    wedgeW, wedgeFrontZ, wedgeRearZ, wedgeFrontH, wedgeRearH,
    slopeStartZ, slopeEndZ, slopeDz, slopeDy, slopeLen, slopeAngle,
    slopeCenterY, slopeCenterZ,
    drawerW, drawerH, drawerD, drawerStroke,
    bridgeY, bridgeTopY, sm, hasMultiviewBridge
  });

  const matChassis = makeMat('mat_console_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.26, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matBolster = makeMat('mat_console_bolster', 'wood_natural', {
    color: pal.bolster, roughness: 0.72, metalness: 0.03
  });
  const matFrame = makeMat('mat_console_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.50, metalness: 0.44, hdrMetalness: 0.80
  });
  const matMetal = makeMat('mat_console_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_console_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.82, metalness: 0.02, microKind: 'leather'
  });
  const matRubber = makeMat('mat_console_rubber', 'secondary_trim', {
    color: '#1E2228', roughness: 0.88, metalness: 0.02, microKind: 'knurled_grip'
  });
  const matKeyCap = makeMat('mat_console_keycap', 'secondary_trim', {
    color: '#DCE3EC', roughness: 0.36, metalness: 0.05,
    emissive: '#B8D4F0', emissiveIntensity: nightMode ? 0.42 : 0.08,
    dayEmissive: '#B8D4F0', dayEmissiveIntensity: 0.08,
    nightEmissive: '#B8D4F0', nightEmissiveIntensity: 0.42
  });
  const matTallyRed = makeMat('mat_tally_red', 'emissive_core', {
    color: '#FF3B4E', roughness: 0.14, metalness: 0.08,
    emissive: '#FF3B4E', emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: '#FF3B4E', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FF3B4E', nightEmissiveIntensity: 1.45
  });
  const matTallyGreen = makeMat('mat_tally_green', 'emissive_core', {
    color: '#2EE66B', roughness: 0.14, metalness: 0.08,
    emissive: '#2EE66B', emissiveIntensity: nightMode ? 1.30 : 0.28,
    dayEmissive: '#2EE66B', dayEmissiveIntensity: 0.28,
    nightEmissive: '#2EE66B', nightEmissiveIntensity: 1.30
  });
  const matAccent = makeMat('mat_console_accent', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.10,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.40 : 0.24,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.24,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.studio_obsidian;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_console_chassis) matByName.mat_console_chassis.color.set(p.chassis);
    if (matByName.mat_console_bolster) matByName.mat_console_bolster.color.set(p.bolster);
    if (matByName.mat_console_frame) matByName.mat_console_frame.color.set(p.frame);
    if (matByName.mat_console_metal) matByName.mat_console_metal.color.set(p.metal);
    if (matByName.mat_console_leather) matByName.mat_console_leather.color.set(p.leather);
    if (matByName.mat_console_accent) {
      matByName.mat_console_accent.color.set(aHex);
      setDayEmissive(matByName.mat_console_accent, aHex, 0.24);
      setNightEmissive(matByName.mat_console_accent, aHex, 1.40);
    }
    if (matByName.mat_tally_red) {
      setDayEmissive(matByName.mat_tally_red, '#FF3B4E', 0.35);
      setNightEmissive(matByName.mat_tally_red, '#FF3B4E', 1.45);
    }
    if (matByName.mat_tally_green) {
      setDayEmissive(matByName.mat_tally_green, '#2EE66B', 0.28);
      setNightEmissive(matByName.mat_tally_green, '#2EE66B', 1.30);
    }
    if (matByName.mat_console_keycap) {
      setDayEmissive(matByName.mat_console_keycap, '#B8D4F0', 0.08);
      setNightEmissive(matByName.mat_console_keycap, '#B8D4F0', 0.42);
    }
  });

  // 1. Primary Studio Desk Top & Structural Side Pedestals
  const topMesh = markNamedPart(makeMesh(
    'console_tabletop',
    bakeConvexEdgeHighlight(makeRoundedBox(L.deskW, L.topThick, L.deskD, 0.016 * S, 2, L.sm)),
    matFrame
  ));
  topMesh.position.set(0, L.deskH - L.topThick * 0.5, 0);
  animGroup.add(topMesh);

  const wristRest = markNamedPart(makeMesh(
    'console_wrist_rest',
    makeRoundedBox(L.wedgeW + 0.02 * S, 0.028 * S, 0.125 * S, 0.012 * S, 2, 2.2),
    matLeather
  ));
  wristRest.position.set(0, L.deskH + 0.010 * S, L.deskD * 0.5 - 0.082 * S);
  animGroup.add(wristRest);

  const apronY = L.deskH - L.topThick - L.apronH * 0.5 + 0.008 * S;
  const frontApron = makeMesh(
    'console_front_apron',
    makeRoundedBox(L.deskW - 0.14 * S, 0.048 * S, 0.045 * S, 0.008 * S, 1, L.sm),
    matFrame
  );
  frontApron.position.set(0, L.deskH - L.topThick - 0.020 * S, L.deskD * 0.5 - 0.095 * S);
  animGroup.add(frontApron);

  const rFoot = 0.030 * S;
  const footGeo = makeLatheProfile([[0, 0], [rFoot, 0], [rFoot * 0.92, 0.026 * S], [rFoot * 0.55, 0.036 * S], [0, 0.036 * S]], 10);
  const pedX = L.deskW * 0.5 - 0.095 * S;
  const legFrontZ = L.deskD * 0.5 - 0.11 * S;
  const legRearZ = -L.deskD * 0.5 + 0.11 * S;

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * pedX;
    const baseShoe = markNamedPart(makeMesh(
      `console_pedestal_shoe_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, L.deskD - 0.14 * S, 0.012 * S, 2, L.sm)),
      matFrame
    ));
    baseShoe.position.set(px, 0.048 * S, 0);
    animGroup.add(baseShoe);

    const upperBeam = makeMesh(
      `console_pedestal_top_${tag}`,
      makeRoundedBox(0.084 * S, 0.056 * S, L.deskD - 0.16 * S, 0.010 * S, 1, L.sm),
      matFrame
    );
    upperBeam.position.set(px, L.deskH - L.topThick - 0.022 * S, 0);
    animGroup.add(upperBeam);

    const colMain = markNamedPart(makeMesh(
      `console_pedestal_col_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, L.legH - 0.06 * S, 0.24 * S, 0.014 * S, 2, L.sm)),
      matChassis
    ));
    colMain.position.set(px, L.legH * 0.5, -0.04 * S);
    animGroup.add(colMain);

    const sideInlay = makeMesh(
      `console_pedestal_inlay_${tag}`,
      makeRoundedBox(0.018 * S, L.legH * 0.56, 0.14 * S, 0.005 * S, 1, L.sm),
      matMetal
    );
    sideInlay.position.set(px + sx * 0.034 * S, L.legH * 0.5, -0.04 * S);
    animGroup.add(sideInlay);

    for (const sz of [-1, 1]) {
      const fz = sz > 0 ? legFrontZ : legRearZ;
      const foot = makeMesh(`console_foot_${tag}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(px, 0, fz);
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  makeStrutBetween('console_lower_crossbar', [-pedX, 0.18 * S, -0.18 * S], [pedX, 0.18 * S, -0.18 * S], 0.022 * S, matFrame, { parent: animGroup, embed: 0.02 * S });

  // 2. Rear Modesty Cabinet, Cable Tray, I/O Patchbay & Outward-Swinging Service Door (-Z Face)
  const rearCabW = L.deskW - 0.26 * S;
  const rearCabH = 0.34 * S;
  const rearCabD = 0.12 * S;
  const rearCabY = L.deskH - L.topThick - rearCabH * 0.5 + 0.008 * S;
  const rearCabZ = -L.deskD * 0.5 + 0.13 * S;
  const rearBay = markNamedPart(makeMesh(
    'console_rear_service_bay',
    makeRecessedPanel(rearCabW, rearCabH, rearCabD, 0.028 * S, 0.085 * S, 0.008 * S, { upAxis: '+z' }),
    matFrame
  ));
  rearBay.rotation.y = Math.PI;
  rearBay.position.set(0, rearCabY, rearCabZ);
  animGroup.add(rearBay);

  const cableTray = markNamedPart(makeMesh(
    'console_rear_cable_tray',
    makeRecessedPanel(rearCabW * 0.86, 0.075 * S, 0.088 * S, 0.012 * S, 0.058 * S, 0.005 * S, { upAxis: '+y' }),
    matMetal
  ));
  cableTray.position.set(0, rearCabY - rearCabH * 0.5 - 0.032 * S, rearCabZ + 0.02 * S);
  animGroup.add(cableTray);

  const matRearIo = makeCanvasDecal('mat_rear_io_panel', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4DCE6';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('12G-SDI IN 1-8   |   PGM OUT   |   GENLOCK', 22, 36, w - 44);
    for (let i = 0; i < 8; i++) {
      const cx = 42 + i * 58;
      ctx2d.fillStyle = '#9AA5B4';
      ctx2d.beginPath();
      ctx2d.arc(cx, 78, 14, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#181B20';
      ctx2d.beginPath();
      ctx2d.arc(cx, 78, 7, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = i < 4 ? '#2EE66B' : '#FF9E2C';
      ctx2d.fillRect(cx - 8, 102, 16, 6);
    }
  }, { width: 512, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });
  mountSurfaceDecal('console_rear_io_decal', rearBay, matRearIo, [rearCabW * 0.44, rearCabH * 0.44], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.078 * S,
    offsetUV: [-rearCabW * 0.22, 0.02 * S],
    parent: animGroup
  });

  const rearDoorW = rearCabW * 0.44;
  const rearDoorH = rearCabH - 0.044 * S;
  const rearDoorPivot = markNamedPart(mountPivotAtLocal('door_service_l_pivot', animGroup, [rearCabW * 0.47, rearCabY, rearCabZ - rearCabD * 0.5 - 0.004 * S], {
    role: 'rear_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const rearDoorOff = makeOffsetGroup(rearDoorPivot, 'door_service_offset', { rot: [0, openAmount * 1.45, 0] });
  const rearDoorMesh = makeMesh(
    'console_rear_service_door',
    bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW, rearDoorH, 0.020 * S, 0.006 * S, 1, L.sm)),
    matChassis
  );
  rearDoorMesh.position.set(-rearDoorW * 0.5, 0, -0.010 * S);
  const rearDoorLatch = makeMesh(
    'console_rear_door_latch',
    makeRoundedBox(0.024 * S, 0.075 * S, 0.020 * S, 0.005 * S, 1, L.sm),
    matMetal
  );
  rearDoorLatch.position.set(-rearDoorW + 0.036 * S, 0, -0.024 * S);
  rearDoorOff.add(rearDoorMesh, rearDoorLatch);

  // 3. Sliding Under-Desk Media Rack Drawer (Prismatic Slide)
  const drawerX = -L.deskW * 0.5 + L.drawerW * 0.5 + 0.16 * S;
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_rack_pivot', animGroup, [drawerX, apronY, L.deskD * 0.5 - 0.10 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBox = markNamedPart(makeMesh(
    'console_rack_drawer_box',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.020 * S, L.drawerH * 0.78, 0.006 * S, { upAxis: '+y' }),
    matFrame
  ));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFront = makeMesh(
    'console_rack_drawer_front',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.012 * S, 0.024 * S, 0.008 * S, 2, L.sm)),
    matChassis
  );
  drawerFront.position.set(0, 0, 0.008 * S);
  const drawerPull = makeMesh(
    'console_rack_drawer_pull',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW * 0.42, 0.020 * S, 0.024 * S, 0.006 * S, 1, L.sm)),
    matMetal
  );
  drawerPull.position.set(0, 0, 0.028 * S);
  const ssd1 = makeMesh('drawer_ssd_cart_1', makeRoundedBox(0.085 * S, 0.022 * S, 0.115 * S, 0.005 * S, 1, L.sm), matMetal);
  ssd1.position.set(-0.07 * S, -0.024 * S, -L.drawerD * 0.36);
  const ssd2 = makeMesh('drawer_ssd_cart_2', makeRoundedBox(0.085 * S, 0.022 * S, 0.115 * S, 0.005 * S, 1, L.sm), matBolster);
  ssd2.position.set(0.05 * S, -0.024 * S, -L.drawerD * 0.42);
  ssd2.rotation.y = 0.08;
  drawerOff.add(drawerBox, drawerFront, drawerPull, ssd1, ssd2);

  // 4. Sculpted Sloped Broadcast Switcher Chassis & Side Cheek Bolsters
  const wedgePts = [
    [L.wedgeRearZ, 0],
    [L.wedgeFrontZ, 0],
    [L.wedgeFrontZ, L.wedgeFrontH],
    [L.slopeStartZ, L.wedgeRearH],
    [L.wedgeRearZ, L.wedgeRearH]
  ];
  const wedgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(wedgePts, L.wedgeW - 0.064 * S, 0.010 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  const wedgeMesh = markNamedPart(makeMesh('console_switcher_chassis', wedgeGeo, matChassis));
  wedgeMesh.position.set(0, L.deskH - 0.004 * S, 0);
  animGroup.add(wedgeMesh);
  wedgeGeo.dispose();

  const cheekPts = [
    [L.wedgeRearZ - 0.012 * S, 0],
    [L.wedgeFrontZ + 0.014 * S, 0],
    [L.wedgeFrontZ + 0.014 * S, L.wedgeFrontH + 0.014 * S],
    [L.slopeStartZ, L.wedgeRearH + 0.016 * S],
    [L.wedgeRearZ - 0.012 * S, L.wedgeRearH + 0.016 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.036 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = markNamedPart(makeMesh(`console_side_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matBolster));
    cheek.position.set(sx * (L.wedgeW * 0.5 - 0.016 * S), L.deskH - 0.004 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 5. Sloped Operator Control Surface (Keys, OLED Strip, Rotary Encoders, PTZ Joystick, T-Bar Fader)
  const deckGroup = makeGroup('console_control_deck');
  deckGroup.position.set(0, L.slopeCenterY + 0.004 * S, L.slopeCenterZ);
  deckGroup.rotation.x = L.slopeAngle;
  animGroup.add(deckGroup);

  const deckW = L.wedgeW - 0.11 * S;
  const deckFacePlate = makeMesh(
    'console_deck_faceplate',
    makeRoundedBox(deckW, 0.014 * S, L.slopeLen - 0.04 * S, 0.005 * S, 1, L.sm),
    matFrame
  );
  deckFacePlate.position.set(0, -0.002 * S, 0);
  deckGroup.add(deckFacePlate);

  // Illuminated Switcher Button Banks (PGM & PVW Rows)
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.018 * S, 0.030 * S, 0.005 * S, 1, 2.5));
  const bankStartX = -deckW * 0.42;
  const keyStepX = Math.min(0.056 * S, (deckW * 0.52) / 7);
  for (let i = 0; i < 7; i++) {
    const kx = bankStartX + i * keyStepX;
    const pgmMat = i === 1 ? matTallyRed : matKeyCap;
    const pvwMat = i === 3 ? matTallyGreen : matKeyCap;
    const keyPgm = makeMesh(`switcher_key_pgm_${i + 1}`, keyGeo, pgmMat, false);
    keyPgm.position.set(kx, 0.011 * S, 0.058 * S);
    const keyPvw = makeMesh(`switcher_key_pvw_${i + 1}`, keyGeo, pvwMat, false);
    keyPvw.position.set(kx, 0.011 * S, 0.118 * S);
    deckGroup.add(keyPgm, keyPvw);
  }
  keyGeo.dispose();

  // OLED Source Label Strip above button banks
  const oledStripW = keyStepX * 6.8;
  const oledHousing = makeMesh('console_oled_strip_housing', makeRoundedBox(oledStripW, 0.012 * S, 0.042 * S, 0.004 * S, 1, L.sm), matFrame);
  oledHousing.position.set(bankStartX + keyStepX * 3, 0.008 * S, -0.008 * S);
  deckGroup.add(oledHousing);

  const matOledStrip = makeCanvasDecal('mat_console_oled_strip', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);
    const labels = ['CAM 1', 'CAM 2', 'CAM 3', 'CAM 4', 'GFX 1', 'DDR 1', 'LIVE'];
    const cw = w / labels.length;
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    for (let i = 0; i < labels.length; i++) {
      const x0 = i * cw;
      ctx2d.strokeStyle = '#243448';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(x0 + 3, 4, cw - 6, h - 8);
      ctx2d.fillStyle = i === 1 ? '#FF4D5E' : (i === 3 ? '#2EE66B' : '#00E5FF');
      ctx2d.fillRect(x0 + 8, 10, cw - 16, 8);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.fillText(labels[i], x0 + cw * 0.5, h * 0.68, cw - 12);
    }
  }, {
    width: 512, height: 64, roughness: 0.14, metalness: 0.05, transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
  });
  mountSurfaceDecal('console_oled_decal', oledHousing, matOledStrip, [oledStripW * 0.94, 0.034 * S], {
    face: '+y',
    surfaceOffset: 0.003 * S,
    parent: deckGroup
  });

  // Top-Left Rotary Encoder Knobs
  const rKnob = 0.017 * S;
  const knobGeo = makeLatheProfile([[0, 0], [rKnob, 0], [rKnob, 0.022 * S], [rKnob * 0.84, 0.028 * S], [0, 0.028 * S]], 12);
  const knobCapGeo = makeLatheProfile([[0, 0.026 * S], [rKnob * 0.72, 0.026 * S], [rKnob * 0.68, 0.031 * S], [0, 0.031 * S]], 12);
  for (let k = 0; k < 4; k++) {
    const kx = bankStartX + (k * 1.45 + 0.3) * keyStepX;
    const knob = makeMesh(`console_encoder_knob_${k + 1}`, knobGeo, matRubber);
    knob.position.set(kx, 0.006 * S, -0.105 * S);
    const cap = makeMesh(`console_encoder_cap_${k + 1}`, knobCapGeo, matMetal);
    cap.position.set(kx, 0.006 * S, -0.105 * S);
    deckGroup.add(knob, cap);
  }
  knobGeo.dispose(); knobCapGeo.dispose();

  // Articulated Broadcast T-Bar Fader (Zeroed Hinge Pivot)
  const tbarX = deckW * 0.18;
  const tbarSlot = markNamedPart(makeMesh(
    'console_tbar_slot',
    makeRecessedPanel(0.088 * S, 0.024 * S, 0.185 * S, 0.018 * S, 0.018 * S, 0.005 * S, { upAxis: '+y' }),
    matFrame
  ));
  tbarSlot.position.set(tbarX, 0.006 * S, 0.02 * S);
  deckGroup.add(tbarSlot);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_tbar_pivot', deckGroup, [tbarX, 0.006 * S, 0.02 * S], {
    role: 'fader_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOff = makeOffsetGroup(leverPivot, 'lever_throw_offset', { rot: [(-0.55 + openAmount * 1.10), 0, 0] });
  makeStrutBetween('tbar_lever_shaft', [0, 0, 0], [0, 0.095 * S, 0], 0.009 * S, matMetal, { parent: leverOff, embed: 0.008 * S });
  const tbarHandle = markNamedPart(makeMesh(
    'tbar_lever_handle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.030 * S, 0.036 * S, 0.010 * S, 2, 2.3)),
    matMetal
  ));
  tbarHandle.position.set(0, 0.098 * S, 0);
  const tbarGrip = makeMesh('tbar_lever_grip', makeRoundedBox(0.072 * S, 0.033 * S, 0.039 * S, 0.008 * S, 1, 2.4), matRubber);
  tbarGrip.position.set(0, 0.098 * S, 0);
  leverOff.add(tbarHandle, tbarGrip);

  const ledBar = makeMesh('console_transition_led_bar', makeRoundedBox(0.014 * S, 0.010 * S, 0.145 * S, 0.003 * S, 1, 2.4), matAccent, false);
  ledBar.position.set(tbarX - 0.062 * S, 0.009 * S, 0.02 * S);
  deckGroup.add(ledBar);

  // PTZ Camera Joystick & CUT / AUTO Transition Buttons (Right Section)
  const joyX = deckW * 0.36;
  const rJoy = 0.034 * S;
  const joyBootGeo = makeLatheProfile([[0, 0], [rJoy, 0], [rJoy * 0.78, 0.018 * S], [rJoy * 0.45, 0.036 * S], [0, 0.036 * S]], 12);
  const joyBoot = markNamedPart(makeMesh('console_ptz_joystick_boot', joyBootGeo, matRubber));
  joyBoot.position.set(joyX, 0.006 * S, -0.055 * S);
  deckGroup.add(joyBoot);
  joyBootGeo.dispose();

  makeStrutBetween('console_ptz_joystick_shaft', [joyX, 0.020 * S, -0.055 * S], [joyX, 0.105 * S, -0.055 * S], 0.007 * S, matMetal, { parent: deckGroup, embed: 0.008 * S });
  const rJoyGrip = 0.020 * S;
  const joyGripGeo = makeLatheProfile([[0, 0], [rJoyGrip * 0.72, 0], [rJoyGrip, 0.022 * S], [rJoyGrip * 0.92, 0.048 * S], [0, 0.052 * S]], 12);
  const joyGrip = makeMesh('console_ptz_joystick_grip', joyGripGeo, matRubber);
  joyGrip.position.set(joyX, 0.088 * S, -0.055 * S);
  deckGroup.add(joyGrip);
  joyGripGeo.dispose();

  const cutBtn = makeMesh('switcher_btn_cut', makeRoundedBox(0.046 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.5), matTallyRed, false);
  cutBtn.position.set(joyX - 0.032 * S, 0.011 * S, 0.105 * S);
  const autoBtn = makeMesh('switcher_btn_auto', makeRoundedBox(0.046 * S, 0.018 * S, 0.034 * S, 0.005 * S, 1, 2.5), matAccent, false);
  autoBtn.position.set(joyX + 0.032 * S, 0.011 * S, 0.105 * S);
  deckGroup.add(cutBtn, autoBtn);

  // Asymmetric Gooseneck Talkback Mic (Left Rear Corner)
  const micBaseX = -L.wedgeW * 0.42;
  const micBaseZ = L.wedgeRearZ + 0.045 * S;
  const micBaseY = L.deskH + L.wedgeRearH;
  const micBase = makeMesh('console_talkback_mic_base', makeRoundedBox(0.052 * S, 0.022 * S, 0.052 * S, 0.008 * S, 1, L.sm), matMetal);
  micBase.position.set(micBaseX, micBaseY + 0.006 * S, micBaseZ);
  animGroup.add(micBase);

  const micNeckPts = [
    [micBaseX, micBaseY + 0.012 * S, micBaseZ],
    [micBaseX - 0.015 * S, micBaseY + 0.12 * S, micBaseZ + 0.02 * S],
    [micBaseX + 0.010 * S, micBaseY + 0.21 * S, micBaseZ + 0.09 * S],
    [micBaseX + 0.035 * S, micBaseY + 0.22 * S, micBaseZ + 0.16 * S]
  ];
  const micNeck = makeMesh('console_talkback_mic_neck', makeTaperedTube(micNeckPts, 0.007 * S, 14, 8), matRubber);
  const rMic = 0.018 * S;
  const micHeadGeo = makeLatheProfile([[0, 0], [rMic * 0.72, 0.006 * S], [rMic, 0.024 * S], [rMic * 0.85, 0.050 * S], [0, 0.056 * S]], 10);
  const micHead = makeMesh('console_talkback_mic_head', micHeadGeo, matRubber);
  micHead.position.set(micBaseX + 0.035 * S, micBaseY + 0.22 * S, micBaseZ + 0.16 * S);
  micHead.rotation.x = Math.PI * 0.42;
  animGroup.add(micNeck, micHead);
  micHeadGeo.dispose();

  // 6. Optional Dual Multiviewer Monitor Bridge + ON-AIR Tally Bar
  let bridgeGroup = null;
  if (L.hasMultiviewBridge) {
    bridgeGroup = makeGroup('console_multiview_bridge');
    animGroup.add(bridgeGroup);

    const postZ = L.wedgeRearZ + 0.03 * S;
    const postHalfX = Math.min(L.wedgeW * 0.34, 0.46 * S);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      makeStrutBetween(
        `bridge_stanchion_${tag}`,
        [sx * postHalfX, L.deskH + L.wedgeRearH - 0.02 * S, postZ],
        [sx * postHalfX, L.bridgeY, postZ - 0.02 * S],
        0.020 * S,
        matMetal,
        { parent: bridgeGroup, embed: 0.018 * S }
      );
    }
    makeStrutBetween('bridge_crossbar', [-postHalfX - 0.04 * S, L.bridgeY, postZ - 0.02 * S], [postHalfX + 0.04 * S, L.bridgeY, postZ - 0.02 * S], 0.018 * S, matFrame, { parent: bridgeGroup, embed: 0.015 * S });

    const monW = Math.min(0.56 * S, L.wedgeW * 0.44);
    const monH = 0.31 * S;
    const monD = 0.042 * S;
    const monOffsetX = monW * 0.52;

    const matScreenLeft = makeCanvasDecal('mat_multiview_screen_l', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D131D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FF3B4E';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(12, 12, w * 0.46, h * 0.46);
      ctx2d.fillStyle = '#1E2D40';
      ctx2d.fillRect(16, 16, w * 0.46 - 8, h * 0.46 - 8);
      ctx2d.fillStyle = '#FF3B4E';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.fillText('PGM LIVE', 26, 42, w * 0.40);

      ctx2d.strokeStyle = '#2EE66B';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(w * 0.51, 12, w * 0.46, h * 0.46);
      ctx2d.fillStyle = '#192938';
      ctx2d.fillRect(w * 0.51 + 4, 16, w * 0.46 - 8, h * 0.46 - 8);
      ctx2d.fillStyle = '#2EE66B';
      ctx2d.fillText('PVW CAM 4', w * 0.54, 42, w * 0.40);

      for (let i = 0; i < 4; i++) {
        const qx = 12 + i * ((w - 24) / 4);
        const qw = (w - 24) / 4 - 8;
        ctx2d.fillStyle = '#16202E';
        ctx2d.fillRect(qx, h * 0.56, qw, h * 0.38);
        ctx2d.strokeStyle = '#384B64';
        ctx2d.lineWidth = 3;
        ctx2d.strokeRect(qx, h * 0.56, qw, h * 0.38);
        ctx2d.fillStyle = '#C8D6E8';
        ctx2d.font = 'bold 16px monospace';
        ctx2d.fillText(`CAM ${i + 1}`, qx + 10, h * 0.90, qw - 16);
      }
    }, {
      width: 512, height: 256, roughness: 0.12, metalness: 0.05, transparent: false,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.35,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const matScreenRight = makeCanvasDecal('mat_multiview_screen_r', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D131D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 28px monospace';
      ctx2d.fillText('TC 01:24:18:09', 24, 46, w - 48);
      const bars = [0.72, 0.85, 0.62, 0.90, 0.54, 0.78, 0.68, 0.44, 0.82, 0.60, 0.74, 0.50];
      for (let i = 0; i < bars.length; i++) {
        const bx = 24 + i * 22;
        const bh = bars[i] * 140;
        ctx2d.fillStyle = bars[i] > 0.82 ? '#FF9E2C' : '#2EE66B';
        ctx2d.fillRect(bx, h - 24 - bh, 14, bh);
      }
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.76, h * 0.60, 62, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FF3B4E';
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText('SCOPE', w * 0.76 - 28, h * 0.62, 80);
    }, {
      width: 512, height: 256, roughness: 0.12, metalness: 0.05, transparent: false,
      emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.85 : 0.35,
      dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.35,
      nightEmissive: '#FFFFFF', nightEmissiveIntensity: 0.85
    });

    const monConfigs = [
      { tag: 'l', sx: -1, yaw: 0.14, matDecal: matScreenLeft },
      { tag: 'r', sx: 1, yaw: -0.14, matDecal: matScreenRight }
    ];
    for (const mc of monConfigs) {
      const mGroup = makeGroup(`multiview_monitor_${mc.tag}`);
      mGroup.position.set(mc.sx * monOffsetX, L.bridgeY, postZ + 0.012 * S);
      mGroup.rotation.y = mc.yaw;
      bridgeGroup.add(mGroup);

      const bezel = markNamedPart(makeMesh(
        `multiview_bezel_${mc.tag}`,
        makeRecessedPanel(monW, monH, monD, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }),
        matFrame
      ));
      mGroup.add(bezel);

      const vesaBack = makeMesh(`multiview_vesa_${mc.tag}`, makeRoundedBox(monW * 0.38, monH * 0.42, 0.022 * S, 0.006 * S, 1, L.sm), matChassis);
      vesaBack.position.set(0, 0, -monD * 0.5 - 0.008 * S);
      mGroup.add(vesaBack);

      mountSurfaceDecal(`multiview_screen_${mc.tag}`, bezel, mc.matDecal, [monW - 0.044 * S, monH - 0.044 * S], {
        face: '+z',
        insideRecess: true,
        recessDepth: 0.014 * S,
        parent: mGroup
      });
    }

    const tallyPod = markNamedPart(makeMesh(
      'bridge_onair_tally_pod',
      bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.048 * S, 0.046 * S, 0.010 * S, 2, L.sm)),
      matFrame
    ));
    tallyPod.position.set(0, L.bridgeTopY + 0.012 * S, postZ - 0.01 * S);
    const tallyLens = makeMesh('bridge_onair_tally_lens', makeRoundedBox(0.19 * S, 0.024 * S, 0.016 * S, 0.006 * S, 1, 2.3), matTallyRed, false);
    tallyLens.position.set(0, L.bridgeTopY + 0.012 * S, postZ + 0.018 * S);
    bridgeGroup.add(tallyPod, tallyLens);
    makeStrutBetween('bridge_tally_mount', [0, L.bridgeY, postZ - 0.02 * S], [0, L.bridgeTopY, postZ - 0.01 * S], 0.012 * S, matMetal, { parent: bridgeGroup, embed: 0.012 * S });
  }

  // 7. Standard Sockets & Colliders
  addSocket('tabletop_center', animGroup, [0, L.deskH, L.deskD * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('monitor_slot', animGroup, [0, L.hasMultiviewBridge ? L.bridgeTopY + 0.036 * S : L.deskH + L.wedgeRearH, L.wedgeRearZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', drawerOff, [0, -0.015 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('cup_slot', animGroup, [-L.deskW * 0.42, L.deskH, L.deskD * 0.30], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_console_desk',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (bridgeGroup) {
    addAutoCollider(bridgeGroup, {
      name: 'col_multiview_bridge',
      type: 'box',
      parentNode: bridgeGroup,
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