// Asset: racing_tool_chest | Pack: racing_pack | OpenPoly3D V1.0 Recipe
// Pit-lane rolling mechanic's tool chest with hollow vaulted lid, sliding top drawer, swivel casters, and telemetry LED strip.

export const meta = {
  id: 'racing_tool_chest',
  name: 'Racing Pit Tool Chest',
  pack: 'racing_pack',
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
  affordances: ['placeable_floor', 'openable_container', 'sliding_drawers', 'customizable_colorway'],
  sceneTags: ['racing', 'pit_lane', 'garage', 'tool_chest', 'mechanic', 'motorsport', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Top recessed tool tray cavity for wrenches, torque tools, or telemetry tablets',
    top_stack: 'Top center of closed chest lid for stacking helmets, oil cans, or pit boards',
    slot_1: 'Open top drawer bay for sockets, lug nuts, or small pit supplies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'scuderia_red',
      options: ['scuderia_red', 'apex_cobalt', 'carbon_pit']
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.76,
      max: 1.18,
      step: 0.04
    },
    drawerCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasSideTray: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Scuderia Red Pit Chest',
      values: { colorway: 'scuderia_red', chestWidth: 0.94, drawerCount: 4, hasSideTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Trackside Box',
      values: { colorway: 'apex_cobalt', chestWidth: 0.76, drawerCount: 3, hasSideTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Paddock Master',
      values: { colorway: 'scuderia_red', chestWidth: 1.18, drawerCount: 5, hasSideTray: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Endurance Pit',
      values: { colorway: 'carbon_pit', chestWidth: 0.98, drawerCount: 4, hasSideTray: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Touring Cabinet',
      values: { colorway: 'apex_cobalt', chestWidth: 1.10, drawerCount: 3, hasSideTray: true, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'pit_lane_tire_rack',
    'pneumatic_impact_wrench',
    'racing_fuel_rig',
    'motorsport_pit_board'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['scuderia_red', 'apex_cobalt', 'carbon_pit'], 'scuderia_red');
  const chestWidth = clamp(options.chestWidth, 0.76, 1.18, 0.94);
  const drawerCount = clampInt(options.drawerCount, 3, 5, 4);
  const hasSideTray = options.hasSideTray !== undefined ? Boolean(options.hasSideTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, chestWidth, drawerCount, hasSideTray, openAmount, nightMode, scale: scaleVal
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
    scuderia_red: { body: '#C9303E', trim: '#2E343D', rubber: '#262A30', chrome: '#C4CFD9', brass: '#D9A74A', foam: '#383D46', led: '#00E5FF', stripe: '#F4F6F9' },
    apex_cobalt:  { body: '#2864C8', trim: '#2A313C', rubber: '#24282E', chrome: '#C8D3DE', brass: '#E2B44F', foam: '#323842', led: '#FF9E2C', stripe: '#FFE066' },
    carbon_pit:   { body: '#3B424D', trim: '#22262D', rubber: '#1F2328', chrome: '#B8C4D0', brass: '#D4A24C', foam: '#2D323A', led: '#00E5FF', stripe: '#E63946' }
  };
  const pal = PALETTES[colorway] || PALETTES.scuderia_red;

  const S = scaleVal;
  const rWheel = 0.058 * S;
  const wheelW = 0.036 * S;
  const casterH = rWheel * 2 + 0.028 * S;
  const cabW = chestWidth * S;
  const cabD = 0.54 * S;
  const lowerCabH = 0.57 * S;
  const topTrayH = 0.11 * S;
  const cabH = lowerCabH + topTrayH;
  const lidH = 0.092 * S;
  const lidArchH = 0.026 * S;
  const lidHingeY = casterH + cabH;
  const lidHingeZ = -cabD * 0.5 + 0.008 * S;
  const bayMargin = 0.038 * S;
  const bayW = cabW - bayMargin * 2;
  const bayH = lowerCabH - bayMargin * 2 - 0.048 * S;
  const bayCenterY = casterH + bayMargin + bayH * 0.5;
  const drawerSlideMax = 0.26 * S;

  const L = strictLayout({
    S, rWheel, wheelW, casterH, cabW, cabD, lowerCabH, topTrayH, cabH,
    lidH, lidArchH, lidHingeY, lidHingeZ, bayMargin, bayW, bayH, bayCenterY,
    drawerSlideMax, drawerCount, hasSideTray
  });

  const smooth = roleProfile.smoothness || 2.45;

  const matBody = makeMat('mat_chest_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.30, hdrMetalness: 0.68,
    clearcoat: 0.42, clearcoatRoughness: 0.24, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_chest_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.66, metalness: 0.16, microKind: 'carbon_weave'
  });
  const matRubber = makeMat('mat_chest_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber', aoAxis: 'radial_y'
  });
  const matRubberFlat = makeMat('mat_chest_rubber_flat', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_chest_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_chest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matFoam = makeMat('mat_chest_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
  });
  const matLed = makeMat('mat_chest_led', 'emissive_core', {
    color: pal.led, roughness: 0.14, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.scuderia_red;
    if (matByName.mat_chest_body) matByName.mat_chest_body.color.set(p.body);
    if (matByName.mat_chest_trim) matByName.mat_chest_trim.color.set(p.trim);
    if (matByName.mat_chest_rubber) matByName.mat_chest_rubber.color.set(p.rubber);
    if (matByName.mat_chest_rubber_flat) matByName.mat_chest_rubber_flat.color.set(p.rubber);
    if (matByName.mat_chest_chrome) matByName.mat_chest_chrome.color.set(p.chrome);
    if (matByName.mat_chest_brass) matByName.mat_chest_brass.color.set(p.brass);
    if (matByName.mat_chest_foam) matByName.mat_chest_foam.color.set(p.foam);
    if (matByName.mat_chest_led) {
      matByName.mat_chest_led.color.set(p.led);
      setDayEmissive(matByName.mat_chest_led, p.led, 0.18);
      setNightEmissive(matByName.mat_chest_led, p.led, 1.45);
    }
  });

  // 1. Primary Lower Cabinet Housing (Recessed +Z Drawer Bay)
  const lowerCabGeo = makeRecessedPanel(L.cabW, L.lowerCabH, L.cabD, L.bayMargin, L.cabD * 0.56, 0.014 * S, { upAxis: '+z' });
  const lowerCabMesh = markNamedPart(makeMesh('chest_lower_cabinet', lowerCabGeo, matBody));
  lowerCabMesh.position.set(0, L.casterH + L.lowerCabH * 0.5, 0);
  animGroup.add(lowerCabMesh);
  lowerCabGeo.dispose();

  // 2. Top Hollow Tool Compartment (Recessed +Y Cavity, inset 8mm to prevent coplanar Z-fighting)
  const topTrayGeo = makeRecessedPanel(L.cabW - 0.016 * S, L.topTrayH, L.cabD - 0.016 * S, 0.036 * S, L.topTrayH * 0.78, 0.010 * S, { upAxis: '+y' });
  const topTrayMesh = markNamedPart(makeMesh('chest_top_tray', topTrayGeo, matBody));
  topTrayMesh.position.set(0, L.casterH + L.lowerCabH + L.topTrayH * 0.5, 0);
  animGroup.add(topTrayMesh);
  topTrayGeo.dispose();

  // Waist Bumper Collar straddling lower cabinet and top tray seam
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.016 * S, 0.024 * S, L.cabD + 0.016 * S, 0.008 * S, 2, smooth));
  const waistMesh = markNamedPart(makeMesh('chest_waist_bumper', waistGeo, matTrim));
  waistMesh.position.set(0, L.casterH + L.lowerCabH, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // Base Chassis Skid Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.012 * S, 0.026 * S, L.cabD + 0.012 * S, 0.008 * S, 2, smooth));
  const plinthMesh = markNamedPart(makeMesh('chest_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.casterH + 0.010 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 Vertical Corner Bumper Guards + Rivets
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.lowerCabH - 0.022 * S, 0.042 * S, 0.010 * S, 2, smooth));
  const rivetGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const guard = makeMesh(`chest_corner_guard_${tag}`, cornerGuardGeo, matRubberFlat);
      guard.position.set(sx * (L.cabW * 0.5 - 0.006 * S), L.casterH + L.lowerCabH * 0.5, sz * (L.cabD * 0.5 - 0.006 * S));
      animGroup.add(guard);

      const rivetTop = makeMesh(`chest_corner_rivet_${tag}`, rivetGeo, matChrome);
      rivetTop.position.set(sx * (L.cabW * 0.5 + 0.006 * S), L.casterH + L.lowerCabH - 0.042 * S, sz * (L.cabD * 0.5 + 0.010 * S));
      animGroup.add(rivetTop);
    }
  }
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Front Header Telemetry Strip & Lock Cylinder (High-Contrast Affordance)
  const headerBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - 0.08 * S, 0.044 * S, 0.020 * S, 0.006 * S, 1, smooth));
  const headerBar = markNamedPart(makeMesh('chest_header_rail', headerBarGeo, matTrim));
  headerBar.position.set(0, L.casterH + L.lowerCabH - 0.036 * S, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(headerBar);
  headerBarGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.cabW * 0.34, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('chest_telemetry_led', ledStripGeo, matLed, false));
  ledStrip.position.set(-L.cabW * 0.24, L.casterH + L.lowerCabH - 0.036 * S, L.cabD * 0.5 + 0.016 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const lockBarrelGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.016 * S], [0.013 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const lockBarrel = markNamedPart(makeMesh('chest_key_lock', lockBarrelGeo, matBrass));
  lockBarrel.rotation.x = Math.PI * 0.5;
  lockBarrel.position.set(L.cabW * 0.34, L.casterH + L.lowerCabH - 0.036 * S, L.cabD * 0.5 + 0.008 * S);
  animGroup.add(lockBarrel);
  lockBarrelGeo.dispose();

  // Front Motorsport Number Crest Decal
  const matFrontCrest = makeCanvasDecal('mat_pit_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(0, 0, w, h);
    const sq = 16;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < Math.ceil(w / sq); c++) {
        ctx2d.fillStyle = (r + c) % 2 === 0 ? '#F4F6F9' : '#1E222A';
        ctx2d.fillRect(c * sq, r * sq, sq, sq);
      }
    }
    ctx2d.fillStyle = '#E63946';
    ctx2d.fillRect(0, 34, w, 8);
    ctx2d.fillStyle = '#F4F6F9';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PIT CREW #01', w * 0.5, h * 0.68, w - 24);
    ctx2d.strokeStyle = '#D9A74A';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('chest_front_badge', topTrayMesh, matFrontCrest, [0.24 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Drawers (Top Drawer = Prismatic Slide Joint; Remaining Drawers = Stacked Beveled Fronts)
  const drawerWeights = [];
  let weightSum = 0;
  for (let i = 0; i < L.drawerCount; i++) {
    const wt = i === L.drawerCount - 1 ? 1.48 : (i === 0 ? 0.92 : 1.0);
    drawerWeights.push(wt);
    weightSum += wt;
  }
  const drawerGap = 0.009 * S;
  const usableBayH = L.bayH - drawerGap * (L.drawerCount + 1);
  let cursorY = L.casterH + L.bayMargin + L.bayH - drawerGap;

  let drawerTopOffset = null;
  let drawerTopCenterY = L.bayCenterY;

  for (let i = 0; i < L.drawerCount; i++) {
    const dH = usableBayH * (drawerWeights[i] / weightSum);
    const dCenterY = cursorY - dH * 0.5;
    cursorY -= (dH + drawerGap);
    const dW = L.bayW - 0.012 * S;
    const dFrontZ = L.cabD * 0.5 + 0.008 * S;

    if (i === 0) {
      drawerTopCenterY = dCenterY;
      const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_top_pivot', animGroup, [0, dCenterY, dFrontZ], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.drawerSlideMax] },
        defaultOpenRatio: openAmount * 0.85
      }));
      drawerTopOffset = makeOffsetGroup(drawerPivot, 'drawer_top_offset', { rot: [0, 0, 0], pos: [0, 0, openAmount * L.drawerSlideMax * 0.85] });

      const trayDepth = L.cabD * 0.50;
      const drawerBoxGeo = makeRecessedPanel(dW - 0.014 * S, dH - 0.006 * S, trayDepth, 0.014 * S, (dH - 0.006 * S) * 0.72, 0.005 * S, { upAxis: '+y' });
      const drawerBox = markNamedPart(makeMesh('drawer_top_box', drawerBoxGeo, matTrim));
      drawerBox.position.set(0, 0, -trayDepth * 0.5 - 0.004 * S);
      drawerTopOffset.add(drawerBox);
      drawerBoxGeo.dispose();

      const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW, dH, 0.022 * S, 0.006 * S, 1, smooth));
      const faceMesh = markNamedPart(makeMesh('drawer_top_face', faceGeo, matBody));
      faceMesh.position.set(0, 0, 0.002 * S);
      drawerTopOffset.add(faceMesh);
      faceGeo.dispose();

      const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW * 0.88, 0.016 * S, 0.022 * S, 0.005 * S, 1, smooth));
      const pullMesh = makeMesh('drawer_top_pull', pullGeo, matChrome);
      pullMesh.position.set(0, dH * 0.28, 0.018 * S);
      drawerTopOffset.add(pullMesh);
      pullGeo.dispose();

      // Small chrome sockets resting inside the openable top drawer
      const sockGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.014 * S, 0.032 * S], [0.011 * S, 0.034 * S], [0, 0.034 * S]], 10);
      for (let si = 0; si < 4; si++) {
        const sock = makeMesh(`drawer_top_socket_${si + 1}`, sockGeo, matChrome);
        sock.position.set((-0.12 + si * 0.055) * S, -dH * 0.24, -trayDepth * 0.34);
        drawerTopOffset.add(sock);
      }
      sockGeo.dispose();
    } else {
      const faceGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW, dH, 0.024 * S, 0.006 * S, 1, smooth));
      const faceMesh = makeMesh(`drawer_face_${i + 1}`, faceGeo, matBody);
      faceMesh.position.set(0, dCenterY, dFrontZ + 0.002 * S);
      animGroup.add(faceMesh);
      faceGeo.dispose();

      const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(dW * 0.88, 0.016 * S, 0.022 * S, 0.005 * S, 1, smooth));
      const pullMesh = makeMesh(`drawer_pull_${i + 1}`, pullGeo, matChrome);
      pullMesh.position.set(0, dCenterY + dH * 0.30, dFrontZ + 0.018 * S);
      animGroup.add(pullMesh);
      pullGeo.dispose();

      const labelGeo = makeRoundedBox(0.095 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.2);
      const labelMesh = makeMesh(`drawer_label_${i + 1}`, labelGeo, matTrim);
      labelMesh.position.set(0, dCenterY + dH * 0.30, dFrontZ + 0.028 * S);
      animGroup.add(labelMesh);
      labelGeo.dispose();
    }
  }

  // 4. Interior Top Tool Tray Foam Liner + Organized Mechanic Tools
  const trayFloorY = L.casterH + L.lowerCabH + L.topTrayH * 0.24;
  const foamGeo = makeRoundedBox(L.cabW - 0.096 * S, 0.014 * S, L.cabD - 0.096 * S, 0.004 * S, 1, 2.2);
  const foamMesh = markNamedPart(makeMesh('tray_foam_liner', foamGeo, matFoam));
  foamMesh.position.set(0, trayFloorY, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  // Chrome Torque Wrench inside top tray
  const toolY = trayFloorY + 0.018 * S;
  const wrenchShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.44, 0.016 * S, 0.022 * S, 0.006 * S, 1, smooth));
  const wrenchShaft = markNamedPart(makeMesh('tool_torque_wrench', wrenchShaftGeo, matChrome));
  wrenchShaft.position.set(-L.cabW * 0.14, toolY, 0.09 * S);
  animGroup.add(wrenchShaft);
  wrenchShaftGeo.dispose();

  const wrenchGripGeo = makeRoundedBox(0.11 * S, 0.022 * S, 0.028 * S, 0.008 * S, 1, smooth);
  const wrenchGrip = makeMesh('tool_torque_grip', wrenchGripGeo, matRubberFlat);
  wrenchGrip.position.set(-L.cabW * 0.31, toolY, 0.09 * S);
  animGroup.add(wrenchGrip);
  wrenchGripGeo.dispose();

  const ratchetHeadGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.022 * S], [0, 0.022 * S]], 12);
  const ratchetHead = makeMesh('tool_ratchet_head', ratchetHeadGeo, matBrass);
  ratchetHead.position.set(L.cabW * 0.08, toolY - 0.010 * S, 0.09 * S);
  animGroup.add(ratchetHead);
  ratchetHeadGeo.dispose();

  // Combination Wrench + Socket Rail inside top tray
  const boxWrenchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, -0.012 * S], [0.14 * S, -0.012 * S], [0.16 * S, -0.026 * S], [0.18 * S, 0], [0.16 * S, 0.026 * S], [0.14 * S, 0.012 * S], [-0.14 * S, 0.012 * S], [-0.17 * S, 0.024 * S], [-0.19 * S, 0], [-0.17 * S, -0.024 * S]],
    0.010 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const boxWrench = makeMesh('tool_combo_wrench', boxWrenchGeo, matChrome);
  boxWrench.position.set(-0.08 * S, toolY, -0.06 * S);
  animGroup.add(boxWrench);
  boxWrenchGeo.dispose();

  const railGeo = makeRoundedBox(0.24 * S, 0.010 * S, 0.024 * S, 0.003 * S, 1, 2.2);
  const socketRail = makeMesh('tool_socket_rail', railGeo, matTrim);
  socketRail.position.set(L.cabW * 0.16, toolY - 0.004 * S, -0.09 * S);
  animGroup.add(socketRail);
  railGeo.dispose();

  for (let si = 0; si < 5; si++) {
    const rSock = (0.010 + si * 0.0018) * S;
    const hSock = (0.024 + si * 0.003) * S;
    const sGeo = makeLatheProfile([[0, 0], [rSock, 0], [rSock, hSock], [rSock * 0.85, hSock + 0.002 * S], [0, hSock + 0.002 * S]], 10);
    const sMesh = makeMesh(`tray_socket_${si + 1}`, sGeo, matChrome);
    sMesh.position.set(L.cabW * 0.16 - 0.092 * S + si * 0.046 * S, toolY, -0.09 * S);
    animGroup.add(sMesh);
    sGeo.dispose();
  }

  // 5. Heavy-Duty Swivel Caster Wheels (4 Corners, Bottom Touching y = 0)
  const wheelProfile = [
    [0, -L.wheelW * 0.5],
    [L.rWheel * 0.88, -L.wheelW * 0.5],
    [L.rWheel, -L.wheelW * 0.32],
    [L.rWheel, L.wheelW * 0.32],
    [L.rWheel * 0.88, L.wheelW * 0.5],
    [0, L.wheelW * 0.5]
  ];
  const tireGeo = makeLatheProfile(wheelProfile, 16);
  const hubGeo = makeLatheProfile([
    [0, -L.wheelW * 0.56], [L.rWheel * 0.48, -L.wheelW * 0.56],
    [L.rWheel * 0.48, L.wheelW * 0.56], [0, L.wheelW * 0.56]
  ], 12);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.088 * S, 0.004 * S, 1, 2.4));
  const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wheelW + 0.024 * S, L.casterH - L.rWheel + 0.010 * S, 0.048 * S, 0.006 * S, 1, 2.4));
  const brakeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.012 * S, 0.046 * S, 0.003 * S, 1, 2.2));

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.cabW * 0.5 - 0.092 * S);
      const cz = sz * (L.cabD * 0.5 - 0.092 * S);

      const plate = makeMesh(`caster_plate_${tag}`, plateGeo, matChrome);
      plate.position.set(cx, L.casterH - 0.004 * S, cz);
      animGroup.add(plate);

      const fork = makeMesh(`caster_fork_${tag}`, forkGeo, matChrome);
      fork.position.set(cx, L.rWheel + (L.casterH - L.rWheel) * 0.5, cz);
      animGroup.add(fork);

      const tire = makeMesh(`caster_wheel_${tag}`, tireGeo, matRubber);
      tire.rotation.z = Math.PI * 0.5;
      tire.position.set(cx, L.rWheel, cz);
      animGroup.add(tire);

      const hub = makeMesh(`caster_hub_${tag}`, hubGeo, matBody);
      hub.rotation.z = Math.PI * 0.5;
      hub.position.set(cx, L.rWheel, cz);
      animGroup.add(hub);

      if (sz > 0) {
        const brake = makeMesh(`caster_brake_${tag}`, brakeGeo, matBrass);
        brake.position.set(cx, L.rWheel + 0.032 * S, cz + 0.042 * S);
        brake.rotation.x = 0.28;
        animGroup.add(brake);
      }
    }
  }
  tireGeo.dispose();
  hubGeo.dispose();
  plateGeo.dispose();
  forkGeo.dispose();
  brakeGeo.dispose();

  // 6. Back-3/4 Polish: Vertical Stiffener Ribs, Rear Louver Bay & Motorsport Spec Plaque
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.lowerCabH - 0.06 * S, 0.016 * S, 0.005 * S, 1, smooth));
  for (const [ri, rx] of [[1, -L.cabW * 0.28], [2, 0], [3, L.cabW * 0.28]]) {
    const rib = makeMesh(`chest_rear_rib_${ri}`, ribGeo, matTrim);
    rib.position.set(rx, L.casterH + L.lowerCabH * 0.5, -L.cabD * 0.5 - 0.005 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_pit_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C4CFD9';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#D9A74A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PADDOCK SPEC V10', w * 0.5, h * 0.36, w - 28);
    ctx2d.fillStyle = '#C4CFD9';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('MAX LOAD 450 KG', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.30 });
  mountSurfaceDecal('chest_rear_plaque', lowerCabMesh, matRearSpec, [0.24 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.04 * S],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // 7. Side Push Handle & Magnetic Parts Tray (Structure Knob: hasSideTray)
  if (L.hasSideTray) {
    const handleY = L.casterH + L.lowerCabH - 0.055 * S;
    const handlePts = [
      [L.cabW * 0.5 - 0.012 * S, handleY, -L.cabD * 0.34],
      [L.cabW * 0.5 + 0.072 * S, handleY + 0.018 * S, -L.cabD * 0.32],
      [L.cabW * 0.5 + 0.078 * S, handleY + 0.020 * S, 0],
      [L.cabW * 0.5 + 0.072 * S, handleY + 0.018 * S, L.cabD * 0.32],
      [L.cabW * 0.5 - 0.012 * S, handleY, L.cabD * 0.34]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.014 * S, 18, 10, { capEnds: true });
    const pushHandle = markNamedPart(makeMesh('chest_push_handle', handleGeo, matChrome));
    animGroup.add(pushHandle);
    handleGeo.dispose();

    const gripSleeveGeo = makeLatheProfile([
      [0, -L.cabD * 0.24], [0.019 * S, -L.cabD * 0.24], [0.019 * S, L.cabD * 0.24], [0, L.cabD * 0.24]
    ], 12);
    const gripSleeve = makeMesh('chest_push_grip', gripSleeveGeo, matRubberFlat);
    gripSleeve.rotation.x = Math.PI * 0.5;
    gripSleeve.position.set(L.cabW * 0.5 + 0.076 * S, handleY + 0.019 * S, 0);
    animGroup.add(gripSleeve);
    gripSleeveGeo.dispose();

    // Right-Side Magnetic Parts Tray (-X)
    const sideTrayW = 0.12 * S;
    const sideTrayH = 0.044 * S;
    const sideTrayD = L.cabD * 0.62;
    const sideTrayGeo = makeRecessedPanel(sideTrayW, sideTrayH, sideTrayD, 0.014 * S, sideTrayH * 0.70, 0.005 * S, { upAxis: '+y' });
    const sideTray = markNamedPart(makeMesh('chest_side_parts_tray', sideTrayGeo, matTrim));
    sideTray.position.set(-L.cabW * 0.5 - sideTrayW * 0.5 + 0.012 * S, handleY - 0.04 * S, 0);
    animGroup.add(sideTray);
    sideTrayGeo.dispose();

    const nutGeo = makeLatheProfile([[0, 0], [0.012 * S, 0], [0.012 * S, 0.014 * S], [0, 0.014 * S]], 6);
    for (const [ni, nz] of [[1, -0.07], [2, 0.0], [3, 0.07]]) {
      const nut = makeMesh(`side_tray_lug_nut_${ni}`, nutGeo, matBrass);
      nut.position.set(-L.cabW * 0.5 - sideTrayW * 0.45, handleY - 0.044 * S, nz * S);
      animGroup.add(nut);
    }
    nutGeo.dispose();
  }

  // 8. Hinged Hollow Vaulted Top Lid (Zeroed Rest Pose + Open Preview Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.cabW, L.cabW * 0.96, L.lidH, L.cabD, L.cabD * 0.96, L.lidArchH, {
    hollow: true, wallThickness: 0.028 * S
  });
  const lidMesh = markNamedPart(makeMesh('chest_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.cabD * 0.5 - 0.008 * S);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top Non-Slip Ribbed Work Mat on Lid
  const matPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.014 * S, L.cabD * 0.78, 0.005 * S, 1, smooth));
  const matPad = markNamedPart(makeMesh('lid_top_work_mat', matPadGeo, matRubberFlat));
  matPad.position.set(0, L.lidH + L.lidArchH + 0.003 * S, L.cabD * 0.5 - 0.008 * S);
  lidOffset.add(matPad);
  matPadGeo.dispose();

  // Front Lid Chrome Grab Handle & Twin Draw Latches
  const lidHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.42, 0.018 * S, 0.024 * S, 0.006 * S, 1, smooth));
  const lidHandle = makeMesh('lid_front_handle', lidHandleGeo, matChrome);
  lidHandle.position.set(0, L.lidH * 0.44, L.cabD + 0.004 * S);
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.056 * S, 0.020 * S, 0.006 * S, 1, smooth));
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.024 * S, 0.006 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    const latch = makeMesh(`lid_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matChrome);
    latch.position.set(sx * L.cabW * 0.34, 0.012 * S, L.cabD + 0.002 * S);
    lidOffset.add(latch);

    const rearHinge = makeMesh(`lid_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matChrome);
    rearHinge.position.set(sx * L.cabW * 0.32, 0.004 * S, -0.012 * S);
    lidOffset.add(rearHinge);
  }
  latchGeo.dispose();
  hingeGeo.dispose();

  // 9. Strongly-Bound Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, trayFloorY + 0.024 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.010 * S, L.cabD * 0.5 - 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'helmet']
  });
  addSocket('slot_1', drawerTopOffset || animGroup, [0, 0.006 * S, -L.cabD * 0.22], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_racing_tool_chest',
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