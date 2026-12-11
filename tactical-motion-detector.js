// Asset: tactical_motion_detector | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Deployable tactical motion sensor with hollow recessed LiDAR bay, hinged armored hood, and radar HUD.
// Rig: hinge_mechanism (lid_pivot, core_pivot, lever_pivot) | PBR 5-tier roughness ladder + day/night emissive.

export const meta = {
  id: 'tactical_motion_detector',
  name: 'Tactical Motion Detector',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'proximity_trigger', 'customizable_colorway'],
  sceneTags: ['tactical', 'sensor', 'motion_detector', 'gadget', 'trigger', 'military', 'radar'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top recessed sensor bay for radar pulse VFX or module swaps',
    top_stack: 'Top crown of the armored sensor hood for small tactical tags or beacons',
    slot_1: 'Side accessory rail on the -X flank for auxiliary battery or jammer pods'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_tactical',
      options: ['olive_tactical', 'urban_stealth', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.38,
      max: 0.60,
      step: 0.02
    },
    deployRig: {
      type: 'select',
      group: 'structure',
      default: 'tripod_mast',
      options: ['tripod_mast', 'tripod_only', 'flat_pad']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Deployed Olive Sensor',
      values: { colorway: 'olive_tactical', accentColor: '', unitWidth: 0.48, deployRig: 'tripod_mast', openAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Stowed Stealth Pad',
      values: { colorway: 'urban_stealth', accentColor: '', unitWidth: 0.38, deployRig: 'flat_pad', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Perimeter Beacon',
      values: { colorway: 'hazard_amber', accentColor: '', unitWidth: 0.60, deployRig: 'tripod_mast', openAmount: 1.0, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Ops Active Scan',
      values: { colorway: 'urban_stealth', accentColor: '#00E5FF', unitWidth: 0.50, deployRig: 'tripod_only', openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Compact Tripod Watch',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', unitWidth: 0.44, deployRig: 'tripod_only', openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tactical_tripwire_mine',
    'portable_signal_jammer',
    'armored_ammo_case',
    'field_comms_relay'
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
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_tactical', 'urban_stealth', 'hazard_amber'], 'olive_tactical');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.38, 0.60, 0.48);
  const deployRig = pick(options.deployRig, ['tripod_mast', 'tripod_only', 'flat_pad'], 'tripod_mast');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, deployRig, openAmount, nightMode, scale: scaleVal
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
    olive_tactical: { primary: '#4E5D46', rubber: '#282D33', metal: '#58626E', brass: '#CFA04A', core: '#00E5FF', led: '#3FB950' },
    urban_stealth:  { primary: '#3A424D', rubber: '#1F2329', metal: '#6E7A89', brass: '#9AA7B5', core: '#FF3B6B', led: '#00E5FF' },
    hazard_amber:   { primary: '#D48A28', rubber: '#262A30', metal: '#474F59', brass: '#E2B454', core: '#FF9E2C', led: '#FF5252' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_tactical;
  const coreHex = resolveHex(accentColor, pal.core);

  const S = scaleVal;
  const hasTripod = deployRig !== 'flat_pad';
  const hasMast = deployRig === 'tripod_mast';
  const bodyW = unitWidth * S;
  const bodyH = 0.25 * S;
  const bodyD = 0.38 * S;
  const plinthH = 0.052 * S;
  const footH = hasTripod ? 0.032 * S : 0.028 * S;
  const baseBottomY = hasTripod ? 0.22 * S : footH;
  const plinthCenterY = baseBottomY + plinthH * 0.5;
  const bodyCenterY = baseBottomY + plinthH + bodyH * 0.5 - 0.008 * S;
  const lidHingeY = bodyCenterY + bodyH * 0.5;
  const lidHingeZ = -bodyD * 0.5;
  const lidH = 0.082 * S;
  const archH = 0.095 * S;
  const bayDepth = bodyH * 0.58;
  const bayFloorY = lidHingeY - bayDepth;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, hasTripod, hasMast, bodyW, bodyH, bodyD, plinthH, footH,
    baseBottomY, plinthCenterY, bodyCenterY, lidHingeY, lidHingeZ,
    lidH, archH, bayDepth, bayFloorY, smoothK
  });

  const matPrimary = makeMat('mat_detector_chassis', 'primary_surface', {
    color: pal.primary, roughness: 0.56, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matRubber = makeMat('mat_detector_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_detector_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal'
  });
  const matBrass = makeMat('mat_detector_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_detector_glass', 'glass_clear', {
    color: '#A9E4FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matCore = makeMat('mat_detector_core', 'emissive_core', {
    color: coreHex, roughness: 0.14, metalness: 0.18,
    emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
    nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_detector_led', 'emissive_core', {
    color: pal.led, roughness: 0.16, metalness: 0.12,
    emissive: pal.led, emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: pal.led, dayEmissiveIntensity: 0.25,
    nightEmissive: pal.led, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_detector_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#091A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#14495E';
    ctx2d.lineWidth = 3;
    for (let i = 1; i <= 3; i++) {
      ctx2d.beginPath();
      ctx2d.arc(w * 0.34, h * 0.54, i * 32, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.34, h * 0.54);
    ctx2d.lineTo(w * 0.34 + 78, h * 0.54 - 58);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF5252';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34 + 44, h * 0.54 - 32, 9, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('SCAN: ON', w * 0.60, h * 0.34, w * 0.34);
    ctx2d.fillStyle = '#8CE8FF';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('18.4m NE', w * 0.60, h * 0.58, w * 0.34);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w * 0.60, h * 0.70, w * 0.28, 16);
    ctx2d.strokeStyle = '#1E5B70';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
  }, {
    width: 512, height: 256, roughness: 0.22, metalness: 0.08,
    transparent: false,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matStencilDecal = makeCanvasDecal('mat_detector_stencil_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5B23A';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E2329';
    for (let x = -40; x < w + 40; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 10);
      ctx2d.lineTo(x + 22, 10);
      ctx2d.lineTo(x - 10, h - 10);
      ctx2d.lineTo(x - 32, h - 10);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2329';
    ctx2d.fillRect(42, 26, w - 84, h - 52);
    ctx2d.fillStyle = '#F5C443';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SENSOR MK-IV', w * 0.5, h * 0.62, w - 104);
  }, { width: 256, height: 96, roughness: 0.45, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_tactical;
    const cHex = rHex(applied.accentColor, p.core);
    if (matByName.mat_detector_chassis) matByName.mat_detector_chassis.color.set(p.primary);
    if (matByName.mat_detector_rubber) matByName.mat_detector_rubber.color.set(p.rubber);
    if (matByName.mat_detector_metal) matByName.mat_detector_metal.color.set(p.metal);
    if (matByName.mat_detector_brass) matByName.mat_detector_brass.color.set(p.brass);
    if (matByName.mat_detector_core) {
      matByName.mat_detector_core.color.set(cHex);
      setDayEmissive(matByName.mat_detector_core, cHex, 0.32);
      setNightEmissive(matByName.mat_detector_core, cHex, 1.45);
    }
    if (matByName.mat_detector_led) {
      matByName.mat_detector_led.color.set(p.led);
      setDayEmissive(matByName.mat_detector_led, p.led, 0.25);
      setNightEmissive(matByName.mat_detector_led, p.led, 1.25);
    }
    if (matByName.mat_detector_screen_decal) {
      setDayEmissive(matByName.mat_detector_screen_decal, cHex, 0.22);
      setNightEmissive(matByName.mat_detector_screen_decal, cHex, 0.95);
    }
  });

  // --- Base Plinth & Ground Support ---
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.04, L.plinthH, L.bodyD * 1.04, 0.014 * S, 2, L.smoothK, 0.94));
  const plinthMesh = markNamedPart(makeMesh('detector_base_plinth', plinthGeo, matMetal));
  plinthMesh.position.set(0, L.plinthCenterY, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  if (L.hasTripod) {
    const hubGeo = makeLatheProfile([
      [0, -0.025 * S], [0.082 * S, -0.025 * S], [0.095 * S, -0.005 * S],
      [0.095 * S, 0.028 * S], [0.072 * S, 0.036 * S], [0, 0.036 * S]
    ], 12);
    const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matMetal));
    hubMesh.position.set(0, L.baseBottomY - 0.014 * S, 0);
    animGroup.add(hubMesh);
    hubGeo.dispose();

    const rFoot = 0.044 * S;
    const footGeo = makeLatheProfile([
      [0, 0], [rFoot, 0], [rFoot * 0.96, L.footH * 0.45],
      [rFoot * 0.68, L.footH], [0, L.footH]
    ], 12);
    const legSpread = Math.max(L.bodyW * 0.56, 0.26 * S);
    const anglesDeg = [-90, 30, 150];
    for (const [idx, deg] of anglesDeg.entries()) {
      const rad = (deg * Math.PI) / 180;
      const fx = Math.cos(rad) * legSpread;
      const fz = Math.sin(rad) * legSpread;
      const hx = Math.cos(rad) * (0.072 * S);
      const hz = Math.sin(rad) * (0.072 * S);

      const foot = makeMesh(`tripod_foot_${idx + 1}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      makeStrutBetween(
        `tripod_leg_${idx + 1}`,
        [hx, L.baseBottomY + 0.004 * S, hz],
        [fx, L.footH * 0.72, fz],
        [0.021 * S, 0.016 * S],
        matMetal,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      makeStrutBetween(
        `tripod_brace_${idx + 1}`,
        [0, L.baseBottomY - 0.020 * S, 0],
        [fx * 0.62, L.baseBottomY * 0.48, fz * 0.62],
        [0.011 * S, 0.010 * S],
        matBrass,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }
    footGeo.dispose();
  } else {
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH, 0.095 * S, 0.010 * S, 1, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const pad = makeMesh(`magnetic_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matRubber);
        pad.position.set(sx * (L.bodyW * 0.36), L.footH * 0.5, sz * (L.bodyD * 0.35));
        animGroup.add(pad);
      }
    }
    padGeo.dispose();
  }

  // --- Main Hollow Armored Sensor Chassis ---
  const chassisGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.048 * S, L.bayDepth, 0.015 * S, { upAxis: '+y' });
  const chassisMesh = markNamedPart(makeMesh('detector_chassis', chassisGeo, matPrimary));
  chassisMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.bodyH * 0.92, 0.056 * S, 0.014 * S, 2, L.smoothK));
  const boltGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`corner_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matRubber);
      bumper.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyCenterY, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`chassis_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(sx * (L.bodyW * 0.5 - 0.016 * S), L.bodyCenterY + L.bodyH * 0.28, sz * (L.bodyD * 0.5 + 0.014 * S));
      animGroup.add(bolt);
    }

    const handleGeo = makeTaperedTube([
      [0, 0.042 * S, -0.055 * S],
      [0.036 * S * sx, 0.042 * S, -0.055 * S],
      [0.036 * S * sx, 0.042 * S, 0.055 * S],
      [0, 0.042 * S, 0.055 * S]
    ], 0.011 * S, 12, 8);
    const handle = makeMesh(`side_carry_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matMetal);
    handle.position.set(sx * (L.bodyW * 0.5 - 0.008 * S), L.bodyCenterY - 0.035 * S, 0.02 * S);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  bumperGeo.dispose();
  boltGeo.dispose();

  // --- Front Diagnostic Radar HUD Display ---
  const screenW = L.bodyW * 0.56;
  const screenH = L.bodyH * 0.54;
  const bezelGeo = makeRecessedPanel(screenW + 0.038 * S, screenH + 0.036 * S, 0.026 * S, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const bezelMesh = markNamedPart(makeMesh('front_hud_bezel', bezelGeo, matRubber));
  bezelMesh.position.set(-0.02 * S, L.bodyCenterY - 0.006 * S, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('radar_screen_decal', bezelMesh, matScreenDecal, [screenW, screenH], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const glassGeo = makeRoundedBox(screenW + 0.008 * S, screenH + 0.008 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassMesh = makeMesh('front_hud_glass', glassGeo, matGlass, false);
  glassMesh.position.set(-0.02 * S, L.bodyCenterY - 0.006 * S, L.bodyD * 0.5 + 0.028 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.011 * S, 8, 8);
  for (const [li, ly] of [0.034, 0.0, -0.034].entries()) {
    const led = makeMesh(`front_status_led_${li + 1}`, ledGeo, li === 0 ? matLed : matCore, false);
    led.position.set(screenW * 0.5 + 0.028 * S, L.bodyCenterY + ly * S, L.bodyD * 0.5 + 0.012 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // --- Rear Battery Bay & Cooling Fins (back_34 detail) ---
  const rearDoorGeo = makeRecessedPanel(L.bodyW * 0.52, L.bodyH * 0.58, 0.024 * S, 0.016 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const rearDoor = markNamedPart(makeMesh('rear_battery_door', rearDoorGeo, matMetal));
  rearDoor.position.set(-L.bodyW * 0.14, L.bodyCenterY, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  mountSurfaceDecal('rear_warning_stencil', rearDoor, matStencilDecal, [L.bodyW * 0.40, L.bodyH * 0.24], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.bodyH * 0.62, 0.030 * S, 0.003 * S, 1, 2.4));
  for (let fi = 0; fi < 4; fi++) {
    const fin = makeMesh(`rear_heatsink_fin_${fi + 1}`, finGeo, matMetal);
    fin.position.set(L.bodyW * 0.18 + fi * 0.024 * S, L.bodyCenterY, -L.bodyD * 0.5 - 0.010 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // --- Side Arming Lever (lever_pivot) ---
  const leverMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.072 * S, 0.054 * S, 0.006 * S, 1, 2.4));
  const leverMount = makeMesh('arming_lever_housing', leverMountGeo, matMetal);
  leverMount.position.set(L.bodyW * 0.5 + 0.008 * S, L.bodyCenterY + 0.02 * S, 0.075 * S);
  animGroup.add(leverMount);
  leverMountGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.bodyW * 0.5 + 0.022 * S, L.bodyCenterY + 0.02 * S, 0.075 * S], {
    role: 'arming_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 45] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_state_offset', { rot: [(openAmount - 0.5) * 0.9, 0, 0] });
  const leverStemGeo = makeRoundedBox(0.014 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const leverStem = makeMesh('arming_lever_stem', leverStemGeo, matBrass);
  leverStem.position.set(0.004 * S, 0.032 * S, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.4);
  const leverKnob = makeMesh('arming_lever_grip', leverKnobGeo, matCore, false);
  leverKnob.position.set(0.006 * S, 0.064 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // --- Recessed Top Sensor Bay & Optical Emitter Core (core_pivot) ---
  const rCollar = Math.min(L.bodyW, L.bodyD) * 0.28;
  const collarGeo = makeLatheProfile([
    [0, 0], [rCollar * 1.12, 0], [rCollar * 1.12, 0.032 * S],
    [rCollar * 0.94, 0.052 * S], [rCollar * 0.88, 0.074 * S], [0, 0.074 * S]
  ], 16);
  const collarMesh = markNamedPart(makeMesh('sensor_bay_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.bayFloorY - 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.bayFloorY + 0.062 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const rCoreDome = rCollar * 0.72;
  const turretBaseGeo = makeLatheProfile([
    [0, 0], [rCoreDome * 1.06, 0], [rCoreDome * 1.06, 0.045 * S],
    [rCoreDome * 0.88, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const turretBase = makeMesh('lidar_turret_housing', turretBaseGeo, matBrass);
  corePivot.add(turretBase);
  turretBaseGeo.dispose();

  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCoreDome * 0.68, 1)));
  const coreCrystal = markNamedPart(makeMesh('lidar_emitter_core', coreCrystalGeo, matCore, false));
  coreCrystal.position.set(0, 0.095 * S, 0);
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const emitterRingGeo = new THREE.TorusGeometry(rCoreDome * 0.94, 0.010 * S, 8, 18);
  const emitterRing = makeMesh('lidar_scanner_ring', emitterRingGeo, matCore, false);
  emitterRing.rotation.x = Math.PI / 2;
  emitterRing.position.set(0, 0.074 * S, 0);
  corePivot.add(emitterRing);
  emitterRingGeo.dispose();

  const rLens = 0.018 * S;
  const lensGeo = new THREE.CylinderGeometry(rLens, rLens * 1.12, 0.022 * S, 10);
  for (let li = 0; li < 4; li++) {
    const a = (li * Math.PI) / 2;
    const lens = makeMesh(`lidar_diode_lens_${li + 1}`, lensGeo, matGlass, false);
    lens.rotation.z = Math.PI / 2;
    lens.rotation.y = a;
    lens.position.set(Math.cos(a) * (rCoreDome * 0.96), 0.032 * S, Math.sin(a) * (rCoreDome * 0.96));
    corePivot.add(lens);
  }
  lensGeo.dispose();

  // --- Hinged Hollow Armored Sensor Hood (lid_pivot) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.bodyW * 0.98, L.bodyW * 0.88, L.lidH, L.bodyD * 0.98, L.bodyD * 0.88, L.archH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('armored_sensor_hood', lidGeo, matPrimary));
  lidMesh.position.set(0, L.lidH * 0.5, L.bodyD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.052 * S, 0.056 * S, L.lidH + 0.012 * S, L.bodyD + 0.018 * S, L.bodyD * 0.90 + 0.018 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.020 * S }
  ));
  for (const [bIdx, bx] of [[-L.bodyW * 0.28], [L.bodyW * 0.28]].entries()) {
    const strap = makeMesh(`hood_armor_rib_${bIdx + 1}`, strapGeo, matMetal);
    strap.position.set(bx[0], L.lidH * 0.5, L.bodyD * 0.5);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.036 * S], [0.036 * S, 0.036 * S], [0.028 * S, -0.038 * S], [-0.028 * S, -0.038 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchMesh = makeMesh('hood_front_latch', latchGeo, matBrass);
  latchMesh.position.set(0, 0.006 * S, L.bodyD + 0.008 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  // --- Optional Asymmetric Side Signal Mast (strictly outside lid sweep arc) ---
  if (L.hasMast) {
    const mastX = L.bodyW * 0.5 + 0.044 * S;
    const mastZ = -L.bodyD * 0.24;
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.068 * S, 0.010 * S, 1, 2.4));
    const bracket = makeMesh('signal_mast_bracket', bracketGeo, matMetal);
    bracket.position.set(mastX - 0.022 * S, L.bodyCenterY + 0.02 * S, mastZ);
    animGroup.add(bracket);
    bracketGeo.dispose();

    const mastGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.022 * S, 0.045 * S],
      [0.015 * S, 0.055 * S], [0.013 * S, 0.22 * S],
      [0.008 * S, 0.23 * S], [0.006 * S, 0.42 * S], [0, 0.42 * S]
    ], 10);
    const mastMesh = markNamedPart(makeMesh('telescoping_signal_mast', mastGeo, matMetal));
    mastMesh.position.set(mastX, L.bodyCenterY + 0.045 * S, mastZ);
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const beaconGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
    const beacon = makeMesh('signal_mast_beacon', beaconGeo, matCore, false);
    beacon.position.set(mastX, L.bodyCenterY + 0.470 * S, mastZ);
    animGroup.add(beacon);
    beaconGeo.dispose();

    const coaxGeo = makeTaperedTube([
      [mastX, L.bodyCenterY - 0.008 * S, mastZ],
      [mastX + 0.012 * S, L.bodyCenterY - 0.065 * S, mastZ - 0.012 * S],
      [L.bodyW * 0.5 - 0.012 * S, L.bodyCenterY - 0.052 * S, mastZ - 0.018 * S]
    ], 0.008 * S, 10, 8);
    const coax = makeMesh('signal_coax_cable', coaxGeo, matRubber);
    animGroup.add(coax);
    coaxGeo.dispose();
  }

  // --- Standard Sockets & Analytical Collider ---
  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.bodyW * 0.5 - 0.018 * S, L.bodyCenterY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_detector_body',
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