// Asset: collapsible_green_screen | Pack: creator_studio | OpenPoly3D V1.0 Recipe
// Pneumatic pull-up chroma key studio backdrop with scissor X-frame, hinged cassette lid, and optional tally lights.
// Archetype: ergonomic_furniture (#10) | RigClass: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'collapsible_green_screen',
  name: 'Collapsible Green Screen',
  pack: 'creator_studio',
  archetype: 'ergonomic_furniture',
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
  affordances: ['placeable_floor', 'collapsible_backdrop', 'studio_equipment', 'customizable_colorway'],
  sceneTags: ['creator_studio', 'green_screen', 'chroma_key', 'streaming', 'backdrop', 'collapsible', 'studio'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top tension rail mount for studio key lights, clip-on cameras, or tally indicators',
    interior_socket: 'Base cassette upper deck for cable clips, remotes, or small studio accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'chroma_studio',
      options: ['chroma_studio', 'blue_screen_pro', 'stealth_broadcast']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.25,
      max: 1.95,
      step: 0.10
    },
    hasTallyLights: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 1.0,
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
      label: 'Chroma Studio Deployed',
      values: { colorway: 'chroma_studio', accentColor: '', screenWidth: 1.56, hasTallyLights: true, openAmount: 1.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Collapsed Travel Cassette',
      values: { colorway: 'stealth_broadcast', accentColor: '', screenWidth: 1.25, hasTallyLights: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Broadcast Backdrop',
      values: { colorway: 'chroma_studio', accentColor: '', screenWidth: 1.95, hasTallyLights: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Blue Screen',
      values: { colorway: 'blue_screen_pro', accentColor: '#00E5FF', screenWidth: 1.65, hasTallyLights: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Half-Raised Stealth Rig',
      values: { colorway: 'stealth_broadcast', accentColor: '#FF3B6B', screenWidth: 1.45, hasTallyLights: false, openAmount: 0.5, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'studio_key_light_panel',
    'boom_arm_condenser_mic',
    'dual_monitor_desk_rig',
    'acoustic_foam_wall_panel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeSubdividedSheet, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['chroma_studio', 'blue_screen_pro', 'stealth_broadcast'], 'chroma_studio');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 1.25, 1.95, 1.56);
  const hasTallyLights = options.hasTallyLights !== undefined ? Boolean(options.hasTallyLights) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 1.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasTallyLights, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'ergonomic_furniture',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    chroma_studio:     { fabric: '#1EB854', housing: '#343A44', metal: '#B8C4D0', trim: '#2F6FD6', rubber: '#252930', backing: '#2B3038', glow: '#00E5FF' },
    blue_screen_pro:   { fabric: '#1E66D8', housing: '#3C4452', metal: '#C6D2DE', trim: '#D4A24C', rubber: '#232830', backing: '#2A2F3A', glow: '#FF9E2C' },
    stealth_broadcast: { fabric: '#25B65A', housing: '#262A32', metal: '#8F9AA8', trim: '#C93B4B', rubber: '#1C1F24', backing: '#22262C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.chroma_studio;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footPadH = 0.016 * S;
  const footBarH = 0.022 * S;
  const caseBotY = 0.028 * S;
  const caseW = (screenWidth + 0.12) * S;
  const caseH = 0.135 * S;
  const caseD = 0.165 * S;
  const fabricW = screenWidth * S;
  const maxRiseH = 1.72 * S;
  const currentRiseH = maxRiseH * openAmount;
  const stowedRailY = caseBotY + caseH - 0.014 * S;
  const railY = stowedRailY + currentRiseH;
  const railH = 0.042 * S;
  const railD = 0.052 * S;
  const fabricZ = 0.018 * S;
  const backingZ = fabricZ - 0.010 * S;
  const scissorZ = backingZ - 0.032 * S;
  const scissorHalfW = fabricW * 0.42;
  const lidHingeY = caseBotY + caseH;
  const lidHingeZ = -caseD * 0.5 + 0.008 * S;
  const footSpanZ = 0.44 * S;
  const footOffsetX = caseW * 0.36;

  const L = strictLayout({
    S, footPadH, footBarH, caseBotY, caseW, caseH, caseD,
    fabricW, maxRiseH, currentRiseH, stowedRailY, railY, railH, railD,
    fabricZ, backingZ, scissorZ, scissorHalfW, lidHingeY, lidHingeZ,
    footSpanZ, footOffsetX,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matFabric = makeMat('mat_screen_fabric', 'cloth_accent', {
    color: pal.fabric, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBacking = makeMat('mat_screen_backing', 'secondary_trim', {
    color: pal.backing, roughness: 0.82, metalness: 0.02, microKind: 'cloth'
  });
  const matHousing = makeMat('mat_screen_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_screen_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTrim = makeMat('mat_screen_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_screen_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_screen_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.chroma_studio;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_screen_fabric) matByName.mat_screen_fabric.color.set(p.fabric);
    if (matByName.mat_screen_backing) matByName.mat_screen_backing.color.set(p.backing);
    if (matByName.mat_screen_housing) matByName.mat_screen_housing.color.set(p.housing);
    if (matByName.mat_screen_metal) matByName.mat_screen_metal.color.set(p.metal);
    if (matByName.mat_screen_trim) matByName.mat_screen_trim.color.set(p.trim);
    if (matByName.mat_screen_rubber) matByName.mat_screen_rubber.color.set(p.rubber);
    if (matByName.mat_screen_glow) {
      matByName.mat_screen_glow.color.set(gHex);
      setDayEmissive(matByName.mat_screen_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_screen_glow, gHex, 1.45);
    }
  });

  // ---- 1. Floor Stabilizer Feet ----
  const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.footBarH, L.footSpanZ, 0.008 * S, 2, 2.5));
  const footPadGeo = makeRoundedBox(0.068 * S, L.footPadH, 0.072 * S, 0.006 * S, 1, 2.4);
  const footCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.028 * S, 0.088 * S, 0.008 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const fx = sx * L.footOffsetX;
    const footBar = markNamedPart(makeMesh(`stabilizer_foot_${tag}`, footBarGeo, matHousing));
    footBar.position.set(fx, L.footPadH + L.footBarH * 0.5 - 0.004 * S, 0);
    animGroup.add(footBar);

    const collar = makeMesh(`stabilizer_collar_${tag}`, footCollarGeo, matMetal);
    collar.position.set(fx, L.caseBotY + 0.004 * S, 0);
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const pad = makeMesh(`stabilizer_pad_${tag}_${sz > 0 ? 'f' : 'b'}`, footPadGeo, matRubber);
      pad.position.set(fx, L.footPadH * 0.5, sz * (L.footSpanZ * 0.5 - 0.036 * S));
      animGroup.add(pad);
    }
  }
  footBarGeo.dispose(); footPadGeo.dispose(); footCollarGeo.dispose();

  // ---- 2. Aluminum Floor Cassette Base ----
  const caseGeo = makeRecessedPanel(L.caseW, L.caseH, L.caseD, 0.024 * S, L.caseH * 0.72, 0.012 * S, { upAxis: '+y' });
  const caseMesh = markNamedPart(makeMesh('cassette_body', caseGeo, matHousing));
  caseMesh.position.set(0, L.caseBotY + L.caseH * 0.5, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.caseH + 0.012 * S, L.caseD + 0.012 * S, 0.012 * S, 2, L.smoothness));
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const latchBtnGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.004 * S, 1, 2.6);
  const louverGeo = makeRoundedBox(0.18 * S, 0.046 * S, 0.014 * S, 0.005 * S, 1, 2.6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`cassette_cap_${tag}`, endCapGeo, matRubber));
    cap.position.set(sx * (L.caseW * 0.5 - 0.008 * S), L.caseBotY + L.caseH * 0.5, 0);
    animGroup.add(cap);

    const latch = makeMesh(`cassette_latch_${tag}`, latchGeo, matMetal);
    latch.position.set(sx * (L.caseW * 0.34), L.caseBotY + L.caseH * 0.66, L.caseD * 0.5 + 0.008 * S);
    animGroup.add(latch);

    const btn = makeMesh(`cassette_latch_btn_${tag}`, latchBtnGeo, matTrim);
    btn.position.set(sx * (L.caseW * 0.34), L.caseBotY + L.caseH * 0.66, L.caseD * 0.5 + 0.018 * S);
    animGroup.add(btn);

    const louver = makeMesh(`cassette_rear_louver_${tag}`, louverGeo, matRubber);
    louver.position.set(sx * (L.caseW * 0.28), L.caseBotY + L.caseH * 0.44, -L.caseD * 0.5 - 0.004 * S);
    animGroup.add(louver);
  }
  endCapGeo.dispose(); latchGeo.dispose(); latchBtnGeo.dispose(); louverGeo.dispose();

  // Front carry handle & brand bezel
  const handleGrip = markNamedPart(makeMesh('cassette_carry_handle', makeRoundedBox(0.18 * S, 0.026 * S, 0.024 * S, 0.009 * S, 2, 2.4), matRubber));
  handleGrip.position.set(0, L.caseBotY + L.caseH * 0.42, L.caseD * 0.5 + 0.036 * S);
  animGroup.add(handleGrip);
  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `cassette_handle_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * 0.075 * S, L.caseBotY + L.caseH * 0.42, L.caseD * 0.5 - 0.008 * S],
      [sx * 0.075 * S, L.caseBotY + L.caseH * 0.42, L.caseD * 0.5 + 0.036 * S],
      0.009 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
    );
  }

  const brandBezel = makeMesh('cassette_brand_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5)), matMetal);
  brandBezel.position.set(-L.caseW * 0.17, L.caseBotY + L.caseH * 0.62, L.caseD * 0.5 + 0.005 * S);
  animGroup.add(brandBezel);

  const statusLed = makeMesh('cassette_status_led', makeRoundedBox(0.024 * S, 0.010 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
  statusLed.position.set(-L.caseW * 0.17 + 0.095 * S, L.caseBotY + L.caseH * 0.62, L.caseD * 0.5 + 0.011 * S);
  animGroup.add(statusLed);

  const matBrandDecal = makeCanvasDecal('mat_brand_plate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#566273';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#25B65A';
    ctx2d.fillRect(14, 16, 10, h - 32);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHROMA PRO', 34, h * 0.44, w - 48);
    ctx2d.fillStyle = '#9BA7B8';
    ctx2d.font = '12px monospace';
    ctx2d.fillText('PNEUMATIC 16:9', 34, h * 0.76, w - 48);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.20, transparent: false });
  mountSurfaceDecal('cassette_brand_decal', brandBezel, matBrandDecal, [0.19 * S, 0.036 * S], {
    face: '+z', offsetUV: [-0.014 * S, 0], surfaceOffset: 0.004 * S, parent: animGroup
  });

  // Rear spec decal on -Z
  const rearSpecPlate = makeMesh('cassette_rear_spec_plate', makeRoundedBox(0.22 * S, 0.048 * S, 0.010 * S, 0.004 * S, 1, 2.5), matMetal);
  rearSpecPlate.position.set(0, L.caseBotY + L.caseH * 0.48, -L.caseD * 0.5 - 0.004 * S);
  animGroup.add(rearSpecPlate);

  // ---- 3. Hinged Cassette Dust Lid (Zeroed Rest Pose) ----
  const lidOpenRad = openAmount > 0.02 ? 1.68 : 0.0;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount > 0.02 ? 1.0 : 0.0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-lidOpenRad, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW - 0.04 * S, 0.022 * S, L.caseD - 0.016 * S, 0.007 * S, 2, L.smoothness));
  const lidMesh = markNamedPart(makeMesh('cassette_lid', lidGeo, matHousing));
  lidMesh.position.set(0, 0.011 * S, (L.caseD - 0.016 * S) * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLip = makeMesh('cassette_lid_lip', makeRoundedBox(0.22 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5), matTrim);
  lidLip.position.set(0, 0.008 * S, L.caseD - 0.014 * S);
  lidOffset.add(lidLip);

  const knuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.046 * S, 8);
  knuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.caseW * 0.32), 0, 0);
    lidOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  // ---- 4. Prismatic Rising Top Tension Rail & Pull Handle ----
  const screenRailPivot = markNamedPart(mountPivotAtLocal('screen_rail_pivot', animGroup, [0, L.stowedRailY, L.fabricZ], {
    role: 'screen_lift',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [0, L.maxRiseH] },
    defaultOpenRatio: openAmount
  }));
  const screenRailOffset = makeOffsetGroup(screenRailPivot, 'screen_rail_offset', { pos: [0, L.currentRiseH, 0] });

  const railBar = markNamedPart(makeMesh('top_rail_bar', bakeConvexEdgeHighlight(makeRoundedBox(L.fabricW + 0.04 * S, L.railH, L.railD, 0.010 * S, 2, L.smoothness)), matHousing));
  railBar.position.set(0, L.railH * 0.5, 0);
  screenRailOffset.add(railBar);

  const railCapGeo = makeRoundedBox(0.036 * S, L.railH + 0.008 * S, L.railD + 0.008 * S, 0.009 * S, 1, 2.4);
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.034 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const rCap = makeMesh(`top_rail_cap_${tag}`, railCapGeo, matRubber);
    rCap.position.set(sx * (L.fabricW * 0.5 + 0.018 * S), L.railH * 0.5, 0);
    screenRailOffset.add(rCap);

    const clevis = makeMesh(`top_rail_clevis_${tag}`, clevisGeo, matMetal);
    clevis.position.set(sx * L.scissorHalfW, L.railH * 0.38, L.scissorZ - L.fabricZ);
    screenRailOffset.add(clevis);
  }
  railCapGeo.dispose(); clevisGeo.dispose();

  const pullHandleGeo = makeTaperedTube(
    [[-0.085 * S, L.railH * 0.8, 0], [-0.072 * S, L.railH + 0.052 * S, 0], [0, L.railH + 0.062 * S, 0], [0.072 * S, L.railH + 0.052 * S, 0], [0.085 * S, L.railH * 0.8, 0]],
    0.011 * S, 14, 8
  );
  const pullHandle = markNamedPart(makeMesh('top_pull_handle', pullHandleGeo, matRubber));
  screenRailOffset.add(pullHandle);
  pullHandleGeo.dispose();

  // ---- 5. Optional Clip-On Studio Tally / Edge Lights (Structure Knob) ----
  if (hasTallyLights) {
    const lightPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.046 * S, 0.034 * S, 0.008 * S, 2, 2.4));
    const lightDiffGeo = makeRoundedBox(0.116 * S, 0.028 * S, 0.008 * S, 0.003 * S, 1, 2.4);
    const clampGeo = makeRoundedBox(0.034 * S, 0.052 * S, L.railD + 0.016 * S, 0.006 * S, 1, 2.5);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const lx = sx * (L.fabricW * 0.32);
      const clampMesh = makeMesh(`tally_clamp_${tag}`, clampGeo, matMetal);
      clampMesh.position.set(lx, L.railH * 0.65, 0);
      screenRailOffset.add(clampMesh);

      const pod = markNamedPart(makeMesh(`tally_light_pod_${tag}`, lightPodGeo, matHousing));
      pod.position.set(lx, L.railH + 0.036 * S, 0.014 * S);
      pod.rotation.x = 0.22;
      screenRailOffset.add(pod);

      const diff = makeMesh(`tally_light_diffuser_${tag}`, lightDiffGeo, matGlow, false);
      diff.position.set(lx, L.railH + 0.034 * S, 0.031 * S);
      diff.rotation.x = 0.22;
      screenRailOffset.add(diff);
    }
    lightPodGeo.dispose(); lightDiffGeo.dispose(); clampGeo.dispose();

    const beaconBody = makeMesh('tally_beacon_body', bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.026 * S, 0.026 * S, 0.006 * S, 1, 2.5)), matHousing);
    beaconBody.position.set(0.16 * S, L.railH + 0.016 * S, 0.004 * S);
    const beaconLed = makeMesh('tally_beacon_led', makeRoundedBox(0.048 * S, 0.012 * S, 0.008 * S, 0.003 * S, 1, 2.4), matGlow, false);
    beaconLed.position.set(0.16 * S, L.railH + 0.016 * S, 0.017 * S);
    screenRailOffset.add(beaconBody, beaconLed);
  }

  // ---- 6. Tensioned Chroma Fabric, Rear Backing & Pneumatic Scissor X-Frame ----
  if (L.currentRiseH > 0.04 * S) {
    const fabricH = L.currentRiseH + 0.03 * S;
    const fabricCenterY = L.stowedRailY + L.currentRiseH * 0.5;

    const fabricGeo = makeSubdividedSheet(L.fabricW, fabricH, 0.006 * S, {
      segX: 12, segY: 10, pleatAmp: 0.002 * S, pleatCount: 5, centered: true
    });
    const fabricMesh = markNamedPart(makeMesh('chroma_fabric_backdrop', fabricGeo, matFabric));
    fabricMesh.position.set(0, fabricCenterY, L.fabricZ);
    animGroup.add(fabricMesh);
    fabricGeo.dispose();

    const backingGeo = makeSubdividedSheet(L.fabricW - 0.012 * S, fabricH - 0.01 * S, 0.005 * S, {
      segX: 6, segY: 6, pleatAmp: 0, centered: true
    });
    const backingMesh = markNamedPart(makeMesh('chroma_light_blocker', backingGeo, matBacking));
    backingMesh.position.set(0, fabricCenterY, L.backingZ);
    animGroup.add(backingMesh);
    backingGeo.dispose();

    if (fabricH > 0.55 * S) {
      const matTrackDecal = makeCanvasDecal('mat_chroma_tracking_decal', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.42)';
        ctx2d.lineWidth = 4;
        const pts = [[0.14, 0.18], [0.86, 0.18], [0.50, 0.50], [0.14, 0.82], [0.86, 0.82]];
        for (const [ux, uy] of pts) {
          const cx = w * ux, cy = h * uy, arm = 14;
          ctx2d.beginPath();
          ctx2d.moveTo(cx - arm, cy); ctx2d.lineTo(cx + arm, cy);
          ctx2d.moveTo(cx, cy - arm); ctx2d.lineTo(cx, cy + arm);
          ctx2d.stroke();
        }
      }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, alphaTest: 0.1 });
      mountSurfaceDecal('chroma_tracking_markers', fabricMesh, matTrackDecal, [L.fabricW * 0.84, fabricH * 0.80], {
        face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
      });
    }

    // Pneumatic Scissor X-Frame Arms (staggered in Z to prevent any crossing Z-fighting)
    const zArmA = L.scissorZ;
    const zArmB = L.scissorZ - 0.018 * S;
    const yBot = L.stowedRailY - 0.016 * S;
    const yTop = L.railY + L.railH * 0.35;
    const yMid = (yBot + yTop) * 0.5;

    makeStrutBetween('scissor_arm_a', [-L.scissorHalfW, yBot, zArmA], [L.scissorHalfW, yTop, zArmA], 0.013 * S, matMetal, { parent: animGroup, embed: 0.014 * S });
    makeStrutBetween('scissor_arm_b', [L.scissorHalfW, yBot, zArmB], [-L.scissorHalfW, yTop, zArmB], 0.013 * S, matMetal, { parent: animGroup, embed: 0.014 * S });

    const hubGeo = new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.036 * S, 12);
    hubGeo.rotateX(Math.PI / 2);
    const centerHub = markNamedPart(makeMesh('scissor_center_hub', hubGeo, matHousing));
    centerHub.position.set(0, yMid, (zArmA + zArmB) * 0.5);
    animGroup.add(centerHub);
    hubGeo.dispose();

    const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.044 * S, 8);
    boltGeo.rotateX(Math.PI / 2);
    const centerBolt = makeMesh('scissor_center_bolt', boltGeo, matTrim);
    centerBolt.position.set(0, yMid, (zArmA + zArmB) * 0.5);
    animGroup.add(centerBolt);
    boltGeo.dispose();

    // Lower hinge blocks & pneumatic gas springs
    const botMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.038 * S, 0.046 * S, 0.006 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const zCur = sx > 0 ? zArmB : zArmA;
      const botMount = makeMesh(`scissor_base_mount_${tag}`, botMountGeo, matMetal);
      botMount.position.set(sx * L.scissorHalfW, yBot, zCur);
      animGroup.add(botMount);

      const pStart = [sx * (L.scissorHalfW * 0.52), yBot + 0.01 * S, zCur - 0.014 * S];
      const pMid = [sx * (L.scissorHalfW * 0.36), yBot + (yMid - yBot) * 0.52, zCur - 0.014 * S];
      const pEnd = [sx * (L.scissorHalfW * 0.24), yMid - 0.03 * S, zCur - 0.014 * S];
      makeStrutBetween(`pneumatic_cylinder_${tag}`, pStart, pMid, 0.015 * S, matHousing, { parent: animGroup, embed: 0.010 * S });
      makeStrutBetween(`pneumatic_rod_${tag}`, pMid, pEnd, 0.008 * S, matMetal, { parent: animGroup, embed: 0.012 * S });
    }
    botMountGeo.dispose();

    addCollider({
      name: 'col_screen_panel',
      type: 'box',
      parentNode: animGroup,
      center: [0, fabricCenterY, L.fabricZ - 0.015 * S],
      halfExtents: [L.fabricW * 0.52, fabricH * 0.52, 0.055 * S],
      layer: 'prop'
    });
  }

  // ---- 7. Sockets & Base Collider ----
  addSocket('top_stack', screenRailOffset, [0, L.railH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.caseBotY + L.caseH, 0.024 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(caseMesh, {
    name: 'col_cassette_base',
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