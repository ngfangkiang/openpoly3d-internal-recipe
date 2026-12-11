// Asset: vacuum_cleaner_upright | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: hinge_mechanism | Direct-to-Engine

export const meta = {
  id: 'vacuum_cleaner_upright',
  name: 'Upright Vacuum Cleaner',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_appliance', 'customizable_colorway'],
  sceneTags: ['vacuum', 'appliance', 'cleaner', 'household', 'prop', 'retro_tech', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside cyclone dustbin chamber for dust bunny pickups or status VFX',
    top_stack: 'Top center of cyclone dustbin lid for small prop placement',
    slot_1: 'Left onboard tool clip for crevice wand or small accessory',
    slot_2: 'Right onboard tool clip for dusting brush or pickup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyclone_violet',
      options: ['cyclone_violet', 'retro_mint', 'titanium_orange']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    nozzleWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.28,
      max: 0.42,
      step: 0.02
    },
    hasSideAttachments: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Cyclone Violet Upright',
      values: { colorway: 'cyclone_violet', accentColor: '', nozzleWidth: 0.34, hasSideAttachments: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Studio Sweeper',
      values: { colorway: 'retro_mint', accentColor: '', nozzleWidth: 0.28, hasSideAttachments: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Duty Pro Vacuum',
      values: { colorway: 'titanium_orange', accentColor: '', nozzleWidth: 0.42, hasSideAttachments: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Headlight Inspection',
      values: { colorway: 'cyclone_violet', accentColor: '#00E5FF', nozzleWidth: 0.36, hasSideAttachments: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Retro Mint Cleaner',
      values: { colorway: 'retro_mint', accentColor: '#FF9E2C', nozzleWidth: 0.40, hasSideAttachments: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'robot_vacuum_dock',
    'retro_washing_machine',
    'rolling_mop_bucket',
    'step_pedal_trash_can'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyclone_violet', 'retro_mint', 'titanium_orange'], 'cyclone_violet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const nozzleWidth = clamp(options.nozzleWidth, 0.28, 0.42, 0.34);
  const hasSideAttachments = options.hasSideAttachments !== undefined ? Boolean(options.hasSideAttachments) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, nozzleWidth, hasSideAttachments, openAmount, nightMode, scale: scaleVal
  });

  inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    cyclone_violet:  { body: '#5E439C', trim: '#D9386A', metal: '#B8C4D0', dark: '#2A2F37', binTint: '#8FD3F4', glow: '#00E5FF' },
    retro_mint:      { body: '#48A999', trim: '#E69F3E', metal: '#C4CFD9', dark: '#2E343D', binTint: '#B2EBF2', glow: '#FF9E2C' },
    titanium_orange: { body: '#4A525D', trim: '#E85D2A', metal: '#A6B4C2', dark: '#22262C', binTint: '#9AD4F0', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.cyclone_violet;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const headW = nozzleWidth * S;
  const headH = 0.092 * S;
  const headD = 0.24 * S;
  const headZ = 0.07 * S;
  const bumperH = 0.032 * S;
  const rWheelRear = 0.068 * S;
  const wheelThick = 0.034 * S;
  const wheelRearZ = -0.055 * S;
  const wheelRearX = headW * 0.46;
  const rBrush = 0.024 * S;
  const motorPodW = headW * 0.68;
  const motorPodH = 0.11 * S;
  const motorPodD = 0.14 * S;
  const spineX = 0;
  const spineZ = -0.048 * S;
  const spineBotY = 0.08 * S;
  const spineTopY = 0.84 * S;
  const rSpine = 0.024 * S;
  const binBotY = 0.24 * S;
  const binH = 0.40 * S;
  const binTopY = binBotY + binH;
  const binZ = 0.018 * S;
  const rBin = 0.088 * S;
  const lidH = 0.048 * S;
  const lidHingeY = binTopY;
  const lidHingeZ = binZ - rBin * 0.78;
  const handleTopY = 1.08 * S;

  const L = strictLayout({
    S, headW, headH, headD, headZ, bumperH,
    rWheelRear, wheelThick, wheelRearZ, wheelRearX, rBrush,
    motorPodW, motorPodH, motorPodD,
    spineX, spineZ, spineBotY, spineTopY, rSpine,
    binBotY, binH, binTopY, binZ, rBin,
    lidH, lidHingeY, lidHingeZ, handleTopY,
    hasSideAttachments
  });

  const matBody = makeMat('mat_vac_body', 'primary_surface', {
    color: pal.body, roughness: 0.40, metalness: 0.06, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vac_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.12
  });
  const matMetal = makeMat('mat_vac_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_vac_rubber', 'secondary_trim', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matClearBin = makeMat('mat_vac_clear_bin', 'glass_clear', {
    color: pal.binTint, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_vac_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyclone_violet;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vac_body) matByName.mat_vac_body.color.set(p.body);
    if (matByName.mat_vac_trim) matByName.mat_vac_trim.color.set(p.trim);
    if (matByName.mat_vac_metal) matByName.mat_vac_metal.color.set(p.metal);
    if (matByName.mat_vac_rubber) matByName.mat_vac_rubber.color.set(p.dark);
    if (matByName.mat_vac_clear_bin) matByName.mat_vac_clear_bin.color.set(p.binTint);
    if (matByName.mat_vac_glow) {
      matByName.mat_vac_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vac_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vac_glow, gHex, 1.45);
    }
  });

  // 1. Floor Suction Head & Bumper Base
  const headGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.headW, L.headH, L.headD,
    0.022 * S, 0.024 * S, 0.012 * S,
    { upAxis: '+z' }
  ));
  const headMesh = markNamedPart(makeMesh('vac_nozzle_head', headGeo, matBody));
  headMesh.position.set(0, L.headH * 0.5 + 0.012 * S, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const solePlateGeo = makeRoundedBox(L.headW - 0.016 * S, 0.016 * S, L.headD - 0.016 * S, 0.005 * S, 1, 2.4);
  const solePlate = makeMesh('vac_sole_plate', solePlateGeo, matRubber);
  solePlate.position.set(0, 0.008 * S, L.headZ);
  animGroup.add(solePlate);
  solePlateGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.014 * S, L.bumperH, L.headD * 0.55, 0.012 * S, 2, 2.4));
  const bumperMesh = makeMesh('vac_front_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(0, L.bumperH * 0.5 + 0.008 * S, L.headZ + L.headD * 0.26);
  animGroup.add(bumperMesh);
  bumperGeo.dispose();

  // Front LED Headlight Bar inside recessed +Z nozzle window
  const ledBarGeo = makeRoundedBox(L.headW * 0.72, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('vac_headlight_bar', ledBarGeo, matGlow, false));
  ledBar.position.set(0, L.headH * 0.54 + 0.012 * S, L.headZ + L.headD * 0.5 - 0.014 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Internal Agitator Brush Roll & End Caps
  const brushGeo = makeLatheProfile([
    [0, -L.headW * 0.40],
    [L.rBrush, -L.headW * 0.40],
    [L.rBrush * 0.86, -L.headW * 0.20],
    [L.rBrush, 0],
    [L.rBrush * 0.86, L.headW * 0.20],
    [L.rBrush, L.headW * 0.40],
    [0, L.headW * 0.40]
  ], 12);
  const brushRoll = markNamedPart(makeMesh('vac_brush_roller', brushGeo, matTrim));
  brushRoll.rotation.z = -Math.PI * 0.5;
  brushRoll.position.set(0, L.rBrush + 0.006 * S, L.headZ + L.headD * 0.28);
  animGroup.add(brushRoll);
  brushGeo.dispose();

  // Rear Motor Housing Pod & Rear Wheels
  const motorPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.motorPodW, L.motorPodH, L.motorPodD, 0.024 * S, 2, 2.4));
  const motorPod = markNamedPart(makeMesh('vac_motor_pod', motorPodGeo, matBody));
  motorPod.position.set(0, L.rWheelRear + 0.018 * S, L.wheelRearZ);
  animGroup.add(motorPod);
  motorPodGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -L.wheelThick * 0.5],
    [L.rWheelRear * 0.92, -L.wheelThick * 0.5],
    [L.rWheelRear, -L.wheelThick * 0.32],
    [L.rWheelRear, L.wheelThick * 0.32],
    [L.rWheelRear * 0.92, L.wheelThick * 0.5],
    [0, L.wheelThick * 0.5]
  ], 16);
  const hubCapGeo = makeLatheProfile([
    [0, -0.008 * S],
    [L.rWheelRear * 0.52, -0.008 * S],
    [L.rWheelRear * 0.46, 0.008 * S],
    [0, 0.008 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const wx = sgn * L.wheelRearX;
    const wheel = markNamedPart(makeMesh(`vac_wheel_${sideTag}`, wheelGeo, matRubber));
    wheel.rotation.z = -Math.PI * 0.5;
    wheel.position.set(wx, L.rWheelRear, L.wheelRearZ);
    animGroup.add(wheel);

    const hub = makeMesh(`vac_wheel_hub_${sideTag}`, hubCapGeo, matTrim);
    hub.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    hub.position.set(wx + sgn * (L.wheelThick * 0.5 + 0.003 * S), L.rWheelRear, L.wheelRearZ);
    animGroup.add(hub);

    makeStrutBetween(
      `vac_axle_${sideTag}`,
      [sgn * (L.motorPodW * 0.42), L.rWheelRear, L.wheelRearZ],
      [wx, L.rWheelRear, L.wheelRearZ],
      0.014 * S,
      matMetal,
      { parent: animGroup, embed: 0.015 * S }
    );
  }
  wheelGeo.dispose();
  hubCapGeo.dispose();

  // Articulated Foot Release Pedal (`lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.motorPodW * 0.32, L.rWheelRear * 0.85, L.wheelRearZ - L.motorPodD * 0.42], {
    role: 'pedal_release',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 32] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pedal_offset', { rot: [openAmount * 0.38, 0, 0] });
  const pedalGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.022 * S, 0.068 * S, 0.006 * S, 1, 2.5));
  const pedalMesh = makeMesh('vac_foot_pedal', pedalGeo, matTrim);
  pedalMesh.position.set(0, 0, -0.026 * S);
  leverOffset.add(pedalMesh);
  pedalGeo.dispose();

  // 2. Upright Spine Column & Lower Suction Neck
  makeStrutBetween(
    'vac_suction_neck',
    [0, L.headH * 0.65, L.headZ - 0.02 * S],
    [0, L.binBotY + 0.02 * S, L.binZ],
    [0.032 * S, 0.028 * S],
    matRubber,
    { parent: animGroup, embed: 0.018 * S }
  );

  const spineBackBoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.spineTopY - L.spineBotY, 0.048 * S, 0.012 * S, 2, 2.4));
  const spineMesh = markNamedPart(makeMesh('vac_upright_spine', spineBackBoneGeo, matBody));
  spineMesh.position.set(L.spineX, (L.spineBotY + L.spineTopY) * 0.5, L.spineZ);
  animGroup.add(spineMesh);
  spineBackBoneGeo.dispose();

  // Rear Louvered HEPA Exhaust Panel on Spine (-Z face)
  const rearExhaustGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    0.048 * S, 0.18 * S, 0.022 * S,
    0.008 * S, 0.009 * S, 0.004 * S,
    { upAxis: '-z' }
  ));
  const rearExhaust = makeMesh('vac_rear_exhaust_panel', rearExhaustGeo, matRubber);
  rearExhaust.position.set(0, L.binBotY + 0.12 * S, L.spineZ - 0.022 * S);
  animGroup.add(rearExhaust);
  rearExhaustGeo.dispose();

  // Upper Aluminum Wand & Ergonomic D-Grip Handle
  makeStrutBetween(
    'vac_upper_wand_tube',
    [0, L.spineTopY - 0.03 * S, L.spineZ],
    [0, L.handleTopY - 0.06 * S, L.spineZ - 0.01 * S],
    0.018 * S,
    matMetal,
    { parent: animGroup, embed: 0.02 * S }
  );

  const handleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.048 * S, 0.064 * S, 0.012 * S, 2, 2.4));
  const handleCollar = makeMesh('vac_handle_collar', handleCollarGeo, matTrim);
  handleCollar.position.set(0, L.spineTopY, L.spineZ);
  animGroup.add(handleCollar);
  handleCollarGeo.dispose();

  const gripLoopGeo = makeTaperedTube([
    [0, L.handleTopY - 0.075 * S, L.spineZ - 0.01 * S],
    [0, L.handleTopY, L.spineZ + 0.015 * S],
    [0, L.handleTopY + 0.015 * S, L.spineZ + 0.085 * S],
    [0, L.handleTopY - 0.045 * S, L.spineZ + 0.095 * S],
    [0, L.handleTopY - 0.085 * S, L.spineZ + 0.01 * S]
  ], [0.017 * S, 0.018 * S, 0.016 * S, 0.015 * S, 0.016 * S], 18, 10, {
    profile: 'round', closed: false
  });
  const handleGrip = markNamedPart(makeMesh('vac_ergonomic_handle', gripLoopGeo, matRubber));
  animGroup.add(handleGrip);
  gripLoopGeo.dispose();

  const powerTriggerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.028 * S, 0.032 * S, 0.005 * S, 1, 2.4));
  const powerTrigger = makeMesh('vac_handle_trigger', powerTriggerGeo, matTrim);
  powerTrigger.position.set(0, L.handleTopY - 0.015 * S, L.spineZ + 0.052 * S);
  animGroup.add(powerTrigger);
  powerTriggerGeo.dispose();

  // 3. Cyclone Canister Assembly (Hollow Bottom Cup + Multi-Cone Separator + Clear Outer Sleeve + Hinged Lid)
  const binMountBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, L.binH * 0.72, 0.065 * S, 0.010 * S, 1, 2.4));
  const binMountBracket = makeMesh('vac_bin_mount_bracket', binMountBracketGeo, matBody);
  binMountBracket.position.set(0, L.binBotY + L.binH * 0.5, (L.spineZ + L.binZ) * 0.5);
  animGroup.add(binMountBracket);
  binMountBracketGeo.dispose();

  // Upward-opening hollow dustbin lower cup (`upAxis: '+y'`) so open lid reveals a true recessed cavity
  const binBaseCupH = 0.11 * S;
  const binBaseCupGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.rBin * 1.95, binBaseCupH, L.rBin * 1.95,
    0.018 * S, binBaseCupH * 0.74, 0.008 * S,
    { upAxis: '+y' }
  ));
  const binBaseCup = markNamedPart(makeMesh('vac_bin_lower_cup', binBaseCupGeo, matBody));
  binBaseCup.position.set(0, L.binBotY + binBaseCupH * 0.5, L.binZ);
  animGroup.add(binBaseCup);
  binBaseCupGeo.dispose();

  // Inner Multi-Stage Cyclone Separator Core
  const cycloneH = L.binH - 0.05 * S;
  const cycloneGeo = makeLatheProfile([
    [0, 0],
    [L.rBin * 0.36, 0],
    [L.rBin * 0.28, cycloneH * 0.32],
    [L.rBin * 0.58, cycloneH * 0.72],
    [L.rBin * 0.68, cycloneH * 0.88],
    [L.rBin * 0.52, cycloneH],
    [0, cycloneH]
  ], 16);
  const cycloneCore = markNamedPart(makeMesh('vac_cyclone_separator', cycloneGeo, matTrim));
  cycloneCore.position.set(0, L.binBotY + 0.03 * S, L.binZ);
  animGroup.add(cycloneCore);
  cycloneGeo.dispose();

  // Glowing Cyclone Status Ring
  const statusRingGeo = new THREE.TorusGeometry(L.rBin * 0.64, 0.0075 * S, 8, 18);
  const statusRing = makeMesh('vac_cyclone_glow_ring', statusRingGeo, matGlow, false);
  statusRing.rotation.x = Math.PI * 0.5;
  statusRing.position.set(0, L.binBotY + cycloneH * 0.80, L.binZ);
  animGroup.add(statusRing);
  statusRingGeo.dispose();

  // Clear Outer Polycarbonate Dustbin Sleeve (FrontSide, depthWrite: false)
  const clearSleeveH = L.binH - binBaseCupH + 0.012 * S;
  const clearSleeveGeo = makeLatheProfile([
    [L.rBin * 0.88, 0],
    [L.rBin * 0.96, 0],
    [L.rBin * 0.96, clearSleeveH],
    [L.rBin * 0.88, clearSleeveH]
  ], 18);
  const clearSleeve = markNamedPart(makeMesh('vac_clear_bin_sleeve', clearSleeveGeo, matClearBin, false));
  clearSleeve.position.set(0, L.binBotY + binBaseCupH - 0.008 * S, L.binZ);
  animGroup.add(clearSleeve);
  clearSleeveGeo.dispose();

  // Front Telemetry Badge Decal on Lower Bin Cup
  const matBadgeDecal = makeCanvasDecal('mat_vac_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CYCLONE V1', w * 0.5, h * 0.38, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(28, h * 0.64, (w - 56) * 0.78, 18);
  }, { width: 256, height: 128, transparent: false, roughness: 0.28, metalness: 0.18 });

  mountSurfaceDecal('vac_front_badge_decal', binBaseCup, matBadgeDecal, [0.095 * S, 0.048 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 4. Hinged Cyclone Filter Lid (`lid_pivot` at upper-rear rim `Z <= baseCenter.z`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-80, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const lidForwardOffsetZ = L.binZ - L.lidHingeZ;
  const lidCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBin * 0.98, 0],
    [L.rBin * 0.92, L.lidH * 0.65],
    [L.rBin * 0.54, L.lidH],
    [0, L.lidH]
  ], 18);
  const lidCapMesh = markNamedPart(makeMesh('vac_bin_lid_cap', lidCapGeo, matBody));
  lidCapMesh.position.set(0, 0, lidForwardOffsetZ);
  lidOffset.add(lidCapMesh);
  lidCapGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.4));
  const lidLatch = makeMesh('vac_bin_lid_latch', lidLatchGeo, matTrim);
  lidLatch.position.set(0, L.lidH * 0.35, lidForwardOffsetZ + L.rBin * 0.92);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  const lidCarryBailGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.022 * S, 0.048 * S, 0.007 * S, 1, 2.5));
  const lidCarryBail = makeMesh('vac_bin_filter_knob', lidCarryBailGeo, matMetal);
  lidCarryBail.position.set(0, L.lidH + 0.006 * S, lidForwardOffsetZ);
  lidOffset.add(lidCarryBail);
  lidCarryBailGeo.dispose();

  // 5. Flexible Ribbed Suction Hose (Embedded into Rear Motor Pod and Upper Spine Intake)
  const hoseGeo = makeTaperedTube([
    [L.motorPodW * 0.28, L.rWheelRear + 0.05 * S, L.wheelRearZ - 0.02 * S],
    [L.rBin * 1.18, L.binBotY + 0.06 * S, L.spineZ - 0.04 * S],
    [L.rBin * 1.24, L.binBotY + L.binH * 0.52, L.spineZ - 0.03 * S],
    [0.02 * S, L.spineTopY - 0.06 * S, L.spineZ - 0.01 * S]
  ], [0.021 * S, 0.023 * S, 0.022 * S, 0.019 * S], 20, 10, {
    profile: 'round', closed: false
  });
  const suctionHose = markNamedPart(makeMesh('vac_flex_suction_hose', hoseGeo, matRubber));
  animGroup.add(suctionHose);
  hoseGeo.dispose();

  // 6. Optional Structure Knob: Side Attachments (Crevice Wand, Dusting Brush & Rear Cord Wrap)
  if (L.hasSideAttachments) {
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
      const sideTag = sgn > 0 ? 'l' : 'r';
      const clip = makeMesh(`vac_tool_clip_${sideTag}`, clipGeo, matMetal);
      clip.position.set(sgn * (L.rBin * 0.92), L.binBotY + L.binH * 0.48, L.spineZ);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    // Left Side: Crevice Nozzle Wand
    const creviceWandGeo = makeLatheProfile([
      [0, 0],
      [0.011 * S, 0],
      [0.016 * S, 0.14 * S],
      [0.021 * S, 0.26 * S],
      [0, 0.26 * S]
    ], 10);
    const creviceWand = markNamedPart(makeMesh('vac_side_crevice_wand', creviceWandGeo, matMetal));
    creviceWand.position.set(L.rBin * 1.08, L.binBotY + 0.08 * S, L.spineZ);
    animGroup.add(creviceWand);
    creviceWandGeo.dispose();

    // Right Side: Upholstered Dusting Brush
    const brushBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.12 * S, 0.056 * S, 0.012 * S, 1, 2.4));
    const sideBrush = markNamedPart(makeMesh('vac_side_dusting_brush', brushBodyGeo, matTrim));
    sideBrush.position.set(-L.rBin * 1.08, L.binBotY + L.binH * 0.48, L.spineZ);
    animGroup.add(sideBrush);
    brushBodyGeo.dispose();

    // Rear Cord Hooks & Coiled Power Cord on -Z Spine
    const hookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.042 * S, 0.038 * S, 0.006 * S, 1, 2.4));
    for (const [hIdx, hy] of [[1, L.binBotY + 0.26 * S], [2, L.spineTopY - 0.10 * S]]) {
      const hook = makeMesh(`vac_cord_hook_${hIdx}`, hookGeo, matTrim);
      hook.position.set(-0.018 * S, hy, L.spineZ - 0.032 * S);
      animGroup.add(hook);
    }
    hookGeo.dispose();

    const cordLoopGeo = makeTaperedTube([
      [-0.018 * S, L.binBotY + 0.25 * S, L.spineZ - 0.046 * S],
      [-0.042 * S, (L.binBotY + L.spineTopY) * 0.52, L.spineZ - 0.048 * S],
      [-0.018 * S, L.spineTopY - 0.09 * S, L.spineZ - 0.046 * S],
      [0.008 * S, (L.binBotY + L.spineTopY) * 0.52, L.spineZ - 0.048 * S]
    ], 0.011 * S, 18, 8, { profile: 'round', closed: true });
    const cordCoil = makeMesh('vac_rear_cord_coil', cordLoopGeo, matRubber);
    animGroup.add(cordCoil);
    cordLoopGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.binBotY + L.binH * 0.45, L.binZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.022 * S, lidForwardOffsetZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBin * 1.08, L.binBotY + L.binH * 0.48, L.spineZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.rBin * 1.08, L.binBotY + L.binH * 0.48, L.spineZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small', 'pickup']
  });

  addAutoCollider([headMesh, bumperMesh, motorPod], {
    name: 'col_vac_base_nozzle',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([spineMesh, binBaseCup, clearSleeve, handleGrip], {
    name: 'col_vac_upright_tower',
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