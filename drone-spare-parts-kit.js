// Asset: drone_spare_parts_kit | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Openable rugged UAV field repair hard-case with EVA foam tray, spare 3-blade carbon propellers,
// brushless outrunner motor, 6S LiPo smart battery, flight controller PCB, FPV antenna & hex driver.

export const meta = {
  id: 'drone_spare_parts_kit',
  name: 'Drone Spare Parts Kit',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_resource', 'customizable_colorway'],
  sceneTags: ['drone', 'uav', 'spare_parts', 'repair_kit', 'propeller', 'battery', 'tech', 'case'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of foam tray for swapping drone batteries, modules, or pickups',
    top_stack: 'Top center of hinged case lid for stacking field tools or spare cases',
    slot_1: 'Left foam bay sized for spare propeller sets or brushless motors',
    slot_2: 'Right foam bay sized for flight controllers, antennas, or telemetry tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tactical_orange',
      options: ['tactical_orange', 'stealth_carbon', 'rescue_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    hasSparePropellers: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.65,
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tactical Field Kit (Open)',
      values: { colorway: 'tactical_orange', accentColor: '', caseWidth: 0.94, hasSparePropellers: true, openAmount: 0.65, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Case (Closed)',
      values: { colorway: 'stealth_carbon', accentColor: '', caseWidth: 0.78, hasSparePropellers: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Expedition Rescue Kit (Wide)',
      values: { colorway: 'rescue_white', accentColor: '', caseWidth: 1.18, hasSparePropellers: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ops Telemetry Kit',
      values: { colorway: 'stealth_carbon', accentColor: '#00E5FF', caseWidth: 0.98, hasSparePropellers: true, openAmount: 0.70, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Electronics-Only Field Case',
      values: { colorway: 'rescue_white', accentColor: '#FF9E2C', caseWidth: 1.10, hasSparePropellers: false, openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'quadcopter_brushless_motor',
    'lipo_smart_battery_pack',
    'carbon_propeller_set',
    'drone_field_charger_station'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tactical_orange', 'stealth_carbon', 'rescue_white'], 'tactical_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.78, 1.18, 0.94);
  const hasSparePropellers = options.hasSparePropellers !== undefined ? Boolean(options.hasSparePropellers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.65);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasSparePropellers, openAmount, nightMode, scale: scaleVal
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
    tactical_orange: { shell: '#D96426', trim: '#2E343E', metal: '#B8C4D0', brass: '#D4A24C', foam: '#262A30', pcb: '#1F6B48', battery: '#3B424D', led: '#00E5FF', propTip: '#FF9E2C' },
    stealth_carbon:  { shell: '#353B45', trim: '#22262E', metal: '#9AA6B4', brass: '#C99642', foam: '#1E2126', pcb: '#1B5E42', battery: '#2D343E', led: '#3FB950', propTip: '#00E5FF' },
    rescue_white:    { shell: '#E6ECF2', trim: '#38414D', metal: '#C2CDD8', brass: '#D8A84E', foam: '#2B3038', pcb: '#247550', battery: '#C93B4B', led: '#FF9E2C', propTip: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.tactical_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const baseW = caseWidth * S;
  const baseH = 0.24 * S;
  const baseD = 0.62 * S;
  const footH = 0.026 * S;
  const wallThick = 0.044 * S;
  const cavityDepth = baseH * 0.74;
  const cavityFloorY = footH + baseH - cavityDepth;
  const foamH = cavityDepth * 0.56;
  const foamTopY = cavityFloorY + foamH;
  const lidH = 0.115 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const innerW = baseW - wallThick * 2 - 0.016 * S;
  const innerD = baseD - wallThick * 2 - 0.016 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallThick, cavityDepth, cavityFloorY,
    foamH, foamTopY, lidH, lidHingeY, lidHingeZ, innerW, innerD, hasSparePropellers
  });

  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);
  const matShell = makeMat('mat_kit_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.46, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_kit_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.52, metalness: 0.10,
    microTexture: true, microKind: 'carbon_weave', weathering: 'subtle'
  });
  const matFoam = makeMat('mat_kit_foam', 'cloth_accent', {
    color: pal.foam, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_kit_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_kit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPcb = makeMat('mat_kit_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.42, metalness: 0.14
  });
  const matBattery = makeMat('mat_kit_battery', 'primary_surface', {
    color: pal.battery, roughness: 0.38, metalness: 0.08,
    microTexture: true, microKind: 'carbon_weave'
  });
  const matPropTip = makeMat('mat_kit_prop_tip', 'cloth_accent', {
    color: pal.propTip, roughness: 0.44, metalness: 0.06
  });
  const matLed = makeMat('mat_kit_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tactical_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_kit_shell) matByName.mat_kit_shell.color.set(p.shell);
    if (matByName.mat_kit_trim) matByName.mat_kit_trim.color.set(p.trim);
    if (matByName.mat_kit_foam) matByName.mat_kit_foam.color.set(p.foam);
    if (matByName.mat_kit_metal) matByName.mat_kit_metal.color.set(p.metal);
    if (matByName.mat_kit_brass) matByName.mat_kit_brass.color.set(p.brass);
    if (matByName.mat_kit_pcb) matByName.mat_kit_pcb.color.set(p.pcb);
    if (matByName.mat_kit_battery) matByName.mat_kit_battery.color.set(p.battery);
    if (matByName.mat_kit_prop_tip) matByName.mat_kit_prop_tip.color.set(p.propTip);
    if (matByName.mat_kit_led) {
      matByName.mat_kit_led.color.set(lHex);
      setDayEmissive(matByName.mat_kit_led, lHex, 0.22);
      setNightEmissive(matByName.mat_kit_led, lHex, 1.45);
    }
  });

  // 1. Primary Hard-Shell Base (Hollow Cavity via +y makeRecessedPanel)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.014 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rubber feet, corner bumpers, and structural ribs
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.11 * S, 0.010 * S, 2, smoothVal));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH * 0.88, 0.058 * S, 0.012 * S, 2, smoothVal));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.baseW * 0.5 - 0.068 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.5 - 0.068 * S));
      animGroup.add(foot);

      const bumper = makeMesh(`case_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(bumper);
    }
  }
  footGeo.dispose();
  bumperGeo.dispose();

  // Front carry handle assembly (+Z)
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.044 * S, 0.008 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const hm = makeMesh(`case_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matTrim);
    hm.position.set(sx * 0.115 * S, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.014 * S);
    animGroup.add(hm);
  }
  handleMountGeo.dispose();

  const handleGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.255 * S, 0.036 * S, 0.034 * S, 0.011 * S, 2, smoothVal));
  const handleGrip = markNamedPart(makeMesh('case_carry_handle', handleGripGeo, matTrim));
  handleGrip.position.set(0, L.footH + L.baseH * 0.52, L.baseD * 0.5 + 0.044 * S);
  animGroup.add(handleGrip);
  handleGripGeo.dispose();

  // Twin front compression latches & pressure purge valve (+Z)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.105 * S, 0.028 * S, 0.008 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const latch = markNamedPart(makeMesh(`case_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matMetal));
    latch.position.set(sx * (L.baseW * 0.31), L.footH + L.baseH * 0.66, L.baseD * 0.5 + 0.010 * S);
    animGroup.add(latch);
  }
  latchGeo.dispose();

  const rValve = 0.026 * S;
  const valveGeo = makeLatheProfile([
    [0, 0], [rValve, 0], [rValve, 0.016 * S], [rValve * 0.78, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const valve = makeMesh('case_purge_valve', valveGeo, matTrim);
  valve.rotation.x = Math.PI * 0.5;
  valve.position.set(-L.baseW * 0.18, L.footH + L.baseH * 0.50, L.baseD * 0.5 - 0.002 * S);
  animGroup.add(valve);
  valveGeo.dispose();

  // Back-3/4 detail: twin heavy barrel hinges & rear stiffening ribs (-Z)
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.038 * S, 0.010 * S, 1, smoothVal));
  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.baseH * 0.78, 0.022 * S, 0.007 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const hinge = makeMesh(`case_rear_hinge_${sx > 0 ? 'l' : 'r'}`, hingeGeo, matMetal);
    hinge.position.set(sx * (L.baseW * 0.28), L.lidHingeY - 0.006 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(hinge);

    const rRib = makeMesh(`case_rear_rib_${sx > 0 ? 'l' : 'r'}`, rearRibGeo, matShell);
    rRib.position.set(sx * (L.baseW * 0.12), L.footH + L.baseH * 0.50, L.lidHingeZ - 0.006 * S);
    animGroup.add(rRib);
  }
  hingeGeo.dispose();
  rearRibGeo.dispose();

  // Front & Rear decals
  const matFrontBadge = makeCanvasDecal('mat_kit_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(22, 22, 18, h - 44);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UAV SPARES · MK4', 56, h * 0.40, w - 76);
    ctx2d.fillStyle = '#9AA6B4';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('6S LIPO / PROPS / ESC', 56, h * 0.72, w - 76);
  }, { width: 512, height: 160, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('case_front_badge', baseMesh, matFrontBadge, [0.22 * S, 0.068 * S], {
    face: '+z',
    offsetUV: [L.baseW * 0.17, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearSpec = makeCanvasDecal('mat_kit_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IP67 FIELD CASE', w * 0.5, h * 0.38, w - 32);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SN-0482-UAV', w * 0.5, h * 0.72, w - 32);
  }, { width: 256, height: 112, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('case_rear_spec_decal', baseMesh, matRearSpec, [0.16 * S, 0.070 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Interior EVA Foam Tray & Dividers
  const foamGeo = makeRoundedBox(L.innerW, L.foamH, L.innerD, 0.008 * S, 1, 2.2);
  const foamMesh = markNamedPart(makeMesh('eva_foam_tray', foamGeo, matFoam));
  foamMesh.position.set(0, L.cavityFloorY + L.foamH * 0.5, 0);
  animGroup.add(foamMesh);
  foamGeo.dispose();

  const divGeo = makeRoundedBox(0.022 * S, 0.036 * S, L.innerD - 0.024 * S, 0.005 * S, 1, 2.2);
  for (const [dIdx, dx] of [[1, -L.innerW * 0.15], [2, L.innerW * 0.21]]) {
    const div = makeMesh(`foam_divider_${dIdx}`, divGeo, matFoam);
    div.position.set(dx, L.foamTopY + 0.014 * S, 0);
    animGroup.add(div);
  }
  divGeo.dispose();

  // 3. Bay 1 (Left): Spare 3-Blade Carbon Propellers + Brushless Outrunner Motor
  const leftBayX = -L.innerW * 0.33;
  if (L.hasSparePropellers) {
    const rPropHub = 0.022 * S;
    const hubGeo = makeLatheProfile([
      [0, 0], [rPropHub, 0], [rPropHub, 0.018 * S], [rPropHub * 0.55, 0.030 * S], [0, 0.032 * S]
    ], 14);
    const bladeLen = Math.min(0.115 * S, L.innerW * 0.14);
    const bladePts = [
      [0, -0.008 * S], [bladeLen * 0.22, -0.013 * S], [bladeLen * 0.72, -0.016 * S],
      [bladeLen, -0.006 * S], [bladeLen, 0.007 * S], [bladeLen * 0.68, 0.015 * S],
      [bladeLen * 0.20, 0.011 * S], [0, 0.008 * S]
    ];
    const bladeGeo = makeBeveledExtrude(bladePts, 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const tipGeo = makeRoundedBox(0.018 * S, 0.007 * S, 0.018 * S, 0.002 * S, 1, 2.2);

    const propConfigs = [
      { id: 'cw', x: leftBayX - 0.012 * S, z: -L.innerD * 0.22, y: L.foamTopY + 0.010 * S, yaw: 0.28 },
      { id: 'ccw', x: leftBayX + 0.016 * S, z: L.innerD * 0.18, y: L.foamTopY + 0.010 * S, yaw: -0.45 }
    ];
    for (const pc of propConfigs) {
      const pHub = markNamedPart(makeMesh(`spare_prop_hub_${pc.id}`, hubGeo, matMetal));
      pHub.position.set(pc.x, pc.y - 0.004 * S, pc.z);
      animGroup.add(pHub);

      for (let bi = 0; bi < 3; bi++) {
        const ang = pc.yaw + (bi * Math.PI * 2) / 3;
        const blade = makeMesh(`spare_prop_${pc.id}_blade_${bi + 1}`, bladeGeo, matTrim);
        blade.position.set(pc.x, pc.y + 0.008 * S, pc.z);
        blade.rotation.set(0.08, ang, 0);
        animGroup.add(blade);

        const tip = makeMesh(`spare_prop_${pc.id}_tip_${bi + 1}`, tipGeo, matPropTip);
        tip.position.set(
          pc.x + Math.cos(ang) * (bladeLen - 0.012 * S),
          pc.y + 0.008 * S,
          pc.z - Math.sin(ang) * (bladeLen - 0.012 * S)
        );
        tip.rotation.y = ang;
        animGroup.add(tip);
      }
    }
    hubGeo.dispose();
    bladeGeo.dispose();
    tipGeo.dispose();

    // Spare Brushless Outrunner Motor nestled beside propellers
    const rMotor = 0.042 * S;
    const motorX = leftBayX + 0.045 * S;
    const motorZ = -0.015 * S;
    const motorBaseGeo = makeLatheProfile([
      [0, 0], [rMotor * 0.96, 0], [rMotor, 0.010 * S], [rMotor, 0.056 * S],
      [rMotor * 0.86, 0.064 * S], [rMotor * 0.34, 0.068 * S], [0, 0.068 * S]
    ], 18);
    const motorBell = markNamedPart(makeMesh('spare_brushless_motor', motorBaseGeo, matTrim));
    motorBell.position.set(motorX, L.foamTopY - 0.006 * S, motorZ);
    animGroup.add(motorBell);
    motorBaseGeo.dispose();

    const windingGeo = new THREE.TorusGeometry(rMotor * 0.90, 0.008 * S, 8, 18);
    const winding = makeMesh('motor_copper_windings', windingGeo, matBrass);
    winding.rotation.x = Math.PI * 0.5;
    winding.position.set(motorX, L.foamTopY + 0.016 * S, motorZ);
    animGroup.add(winding);
    windingGeo.dispose();

    const shaftGeo = makeLatheProfile([
      [0, 0], [0.009 * S, 0], [0.009 * S, 0.036 * S], [0.006 * S, 0.040 * S], [0, 0.040 * S]
    ], 10);
    const shaft = makeMesh('motor_prop_shaft', shaftGeo, matMetal);
    shaft.position.set(motorX, L.foamTopY + 0.058 * S, motorZ);
    animGroup.add(shaft);
    shaftGeo.dispose();
  } else {
    // Alternative foam tool tray insert when spare propellers are disabled
    const altTrayGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.innerW * 0.28, 0.046 * S, L.innerD * 0.72, 0.010 * S, 2, smoothVal));
    const altTray = markNamedPart(makeMesh('spare_fastener_box', altTrayGeo, matTrim));
    altTray.position.set(leftBayX, L.foamTopY + 0.018 * S, 0);
    animGroup.add(altTray);
    altTrayGeo.dispose();
  }

  // 4. Bay 2 (Center): 6S LiPo Smart Flight Battery Pack + XT60 Lead + LED Status Bar
  const centerBayX = L.innerW * 0.03;
  const batW = Math.min(0.21 * S, L.innerW * 0.26);
  const batH = 0.074 * S;
  const batD = L.innerD * 0.62;
  const batGeo = bakeConvexEdgeHighlight(makeRoundedBox(batW, batH, batD, 0.012 * S, 2, smoothVal));
  const batMesh = markNamedPart(makeMesh('lipo_smart_battery', batGeo, matBattery));
  batMesh.position.set(centerBayX, L.foamTopY + batH * 0.44, -0.02 * S);
  animGroup.add(batMesh);
  batGeo.dispose();

  const matBatDecal = makeCanvasDecal('mat_kit_battery_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillStyle = '#181C22';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('6S HV LIPO', w * 0.5, 18, w - 16);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.fillText('4500mAh', w * 0.5, h * 0.54, w - 24);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('22.8V · 100C', w * 0.5, h * 0.82, w - 24);
  }, { width: 256, height: 192, roughness: 0.34, metalness: 0.14 });
  mountSurfaceDecal('lipo_battery_label', batMesh, matBatDecal, [batW * 0.78, batD * 0.58], {
    face: '+y',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Battery LED charge status bar (emissive_core, localized <= 10%)
  const ledBarGeo = makeRoundedBox(batW * 0.52, 0.012 * S, 0.020 * S, 0.004 * S, 1, 2.2);
  const batLed = markNamedPart(makeMesh('lipo_charge_led', ledBarGeo, matLed, false));
  batLed.position.set(centerBayX, L.foamTopY + batH * 0.94, -0.02 * S + batD * 0.34);
  animGroup.add(batLed);
  ledBarGeo.dispose();

  // XT60 Yellow Power Connector & Braided Cable
  const cableGeo = makeTaperedTube([
    [centerBayX - 0.015 * S, L.foamTopY + 0.032 * S, -0.02 * S + batD * 0.46],
    [centerBayX - 0.010 * S, L.foamTopY + 0.034 * S, -0.02 * S + batD * 0.58],
    [centerBayX + 0.024 * S, L.foamTopY + 0.028 * S, -0.02 * S + batD * 0.66]
  ], 0.009 * S, 10, 8);
  const cableMesh = makeMesh('lipo_power_lead', cableGeo, matTrim);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const xt60Geo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.038 * S, 0.005 * S, 1, 2.4));
  const xt60 = makeMesh('lipo_xt60_plug', xt60Geo, matBrass);
  xt60.position.set(centerBayX + 0.030 * S, L.foamTopY + 0.024 * S, -0.02 * S + batD * 0.70);
  animGroup.add(xt60);
  xt60Geo.dispose();

  // 5. Bay 3 (Right): Flight Controller PCB, FPV Stubby Antenna & Hex Prop Wrench
  const rightBayX = L.innerW * 0.36;
  const pcbW = Math.min(0.145 * S, L.innerW * 0.22);
  const pcbGeo = makeRoundedBox(pcbW, 0.014 * S, pcbW, 0.004 * S, 1, 2.2);
  const pcbMesh = markNamedPart(makeMesh('flight_controller_pcb', pcbGeo, matPcb));
  pcbMesh.position.set(rightBayX, L.foamTopY + 0.014 * S, -L.innerD * 0.20);
  animGroup.add(pcbMesh);
  pcbGeo.dispose();

  const mcuGeo = makeRoundedBox(pcbW * 0.36, 0.012 * S, pcbW * 0.36, 0.003 * S, 1, 2.2);
  const mcuMesh = makeMesh('fc_processor_chip', mcuGeo, matTrim);
  mcuMesh.position.set(rightBayX, L.foamTopY + 0.024 * S, -L.innerD * 0.20);
  animGroup.add(mcuMesh);
  mcuGeo.dispose();

  const fcLedGeo = makeRoundedBox(0.018 * S, 0.008 * S, 0.012 * S, 0.002 * S, 1, 2.2);
  const fcLed = makeMesh('fc_status_led', fcLedGeo, matLed, false);
  fcLed.position.set(rightBayX + pcbW * 0.28, L.foamTopY + 0.022 * S, -L.innerD * 0.20 + pcbW * 0.26);
  animGroup.add(fcLed);
  fcLedGeo.dispose();

  // FPV Stubby Antenna
  const rAntenna = 0.026 * S;
  const antX = rightBayX - 0.032 * S;
  const antZ = L.innerD * 0.16;
  const antDomeGeo = makeLatheProfile([
    [0, 0], [0.011 * S, 0], [0.011 * S, 0.038 * S], [rAntenna, 0.056 * S],
    [rAntenna, 0.088 * S], [rAntenna * 0.65, 0.104 * S], [0, 0.108 * S]
  ], 14);
  const antDome = markNamedPart(makeMesh('fpv_stubby_antenna', antDomeGeo, matTrim));
  antDome.rotation.x = Math.PI * 0.5;
  antDome.position.set(antX, L.foamTopY + 0.022 * S, antZ - 0.052 * S);
  animGroup.add(antDome);
  antDomeGeo.dispose();

  const smaGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 10);
  const smaBase = makeMesh('fpv_antenna_sma', smaGeo, matBrass);
  smaBase.rotation.x = Math.PI * 0.5;
  smaBase.position.set(antX, L.foamTopY + 0.022 * S, antZ - 0.070 * S);
  animGroup.add(smaBase);
  smaGeo.dispose();

  // Hex Prop Wrench / Driver
  const driverX = rightBayX + 0.038 * S;
  const driverZ = L.innerD * 0.14;
  const handleGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.014 * S], [0.018 * S, 0.088 * S],
    [0.012 * S, 0.098 * S], [0, 0.098 * S]
  ], 12);
  const driverHandle = markNamedPart(makeMesh('hex_driver_handle', handleGeo, matShell));
  driverHandle.rotation.x = Math.PI * 0.5;
  driverHandle.position.set(driverX, L.foamTopY + 0.018 * S, driverZ - 0.078 * S);
  animGroup.add(driverHandle);
  handleGeo.dispose();

  const driverShaftGeo = makeLatheProfile([
    [0, 0], [0.005 * S, 0], [0.005 * S, 0.086 * S], [0, 0.086 * S]
  ], 8);
  const driverShaft = makeMesh('hex_driver_shaft', driverShaftGeo, matMetal);
  driverShaft.rotation.x = Math.PI * 0.5;
  driverShaft.position.set(driverX, L.foamTopY + 0.018 * S, driverZ + 0.016 * S);
  animGroup.add(driverShaft);
  driverShaftGeo.dispose();

  // 6. Articulated Hinged Lid (Zeroed Rest Pose: lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallThick, L.lidH * 0.65, 0.014 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Top-down exterior detail: structural ribs & stacking corner pads
  const topRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.82, 0.018 * S, 0.044 * S, 0.007 * S, 1, smoothVal));
  for (const [rIdx, rz] of [[1, 0.24], [2, 0.50], [3, 0.76]]) {
    const rib = makeMesh(`lid_top_rib_${rIdx}`, topRibGeo, matShell);
    rib.position.set(0, L.lidH + 0.005 * S, L.baseD * rz);
    lidOffset.add(rib);
  }
  topRibGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.048 * S, 0.024 * S, 0.007 * S, 1, smoothVal));
  for (const sx of [-1, 1]) {
    const clasp = makeMesh(`lid_clasp_${sx > 0 ? 'l' : 'r'}`, claspGeo, matTrim);
    clasp.position.set(sx * (L.baseW * 0.31), L.lidH * 0.36, L.baseD + 0.008 * S);
    lidOffset.add(clasp);
  }
  claspGeo.dispose();

  // Interior lid organizer foam pad + diagnostic LED work light + checklist decal
  const lidFoamGeo = makeRoundedBox(L.innerW * 0.94, 0.026 * S, L.innerD * 0.90, 0.006 * S, 1, 2.2);
  const lidFoam = makeMesh('lid_inner_foam', lidFoamGeo, matFoam);
  lidFoam.position.set(0, L.lidH * 0.52, L.baseD * 0.5);
  lidOffset.add(lidFoam);
  lidFoamGeo.dispose();

  const workLightGeo = makeRoundedBox(L.innerW * 0.34, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.2);
  const workLight = markNamedPart(makeMesh('lid_work_light', workLightGeo, matLed, false));
  workLight.position.set(0, L.lidH * 0.36, L.baseD * 0.86);
  lidOffset.add(workLight);
  workLightGeo.dispose();

  const matChecklist = makeCanvasDecal('mat_kit_checklist_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRE-FLIGHT CHECKLIST', 28, 52, w - 56);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = '24px monospace';
    ctx2d.fillText('[x] CW/CCW PROP LOCK', 28, 104, w - 56);
    ctx2d.fillText('[x] 6S LIPO 25.2V OK', 28, 146, w - 56);
    ctx2d.fillText('[x] FPV SMA TIGHT', 28, 188, w - 56);
  }, { width: 384, height: 224, roughness: 0.38, metalness: 0.12 });
  mountSurfaceDecal('lid_checklist_decal', lidFoam, matChecklist, [L.innerW * 0.44, L.innerD * 0.44], {
    face: '-y',
    offsetUV: [0, 0],
    surfaceOffset: 0.004 * S,
    parent: lidOffset
  });

  // 7. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.foamTopY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [leftBayX, L.foamTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [rightBayX, L.foamTopY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.016 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_drone_kit_body',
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