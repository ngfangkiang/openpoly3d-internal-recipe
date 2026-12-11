// Asset: laboratory_gas_bottle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Pressurized clinical laboratory gas cylinder with articulated brass valve wheel,
// optional dual-gauge pressure regulator kit, slotted safety collar, and telemetry LED.

export const meta = {
  id: 'laboratory_gas_bottle',
  name: 'Laboratory Gas Bottle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_valve', 'pressurized_container', 'customizable_colorway'],
  sceneTags: ['laboratory', 'science', 'gas_cylinder', 'chemistry', 'clinical', 'prop', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    outlet_port: 'Gas regulator hose barb or valve outlet nozzle for flexible lab tubing',
    valve_top: 'Top center of the articulated brass valve handwheel for status indicators',
    rear_anchor: 'Rear restraint bracket D-ring for wall safety chains or manifold racks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'medical_oxygen',
      options: ['medical_oxygen', 'cryo_nitrogen', 'inert_argon', 'bio_helium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bottleHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.85,
      max: 1.65,
      step: 0.05
    },
    hasRegulatorKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCollar: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Medical Oxygen Tank',
      values: { colorway: 'medical_oxygen', accentColor: '', bottleHeight: 1.32, hasRegulatorKit: true, hasSafetyCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Benchtop Mini Canister',
      values: { colorway: 'bio_helium', accentColor: '', bottleHeight: 0.85, hasRegulatorKit: false, hasSafetyCollar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Industrial K-Tank',
      values: { colorway: 'cryo_nitrogen', accentColor: '', bottleHeight: 1.65, hasRegulatorKit: true, hasSafetyCollar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Telemetry Cylinder',
      values: { colorway: 'inert_argon', accentColor: '#00E5FF', bottleHeight: 1.36, hasRegulatorKit: true, hasSafetyCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Valve Regulator Tank',
      values: { colorway: 'cryo_nitrogen', accentColor: '#FF9E2C', bottleHeight: 1.15, hasRegulatorKit: true, hasSafetyCollar: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'laboratory_fume_hood',
    'laboratory_glassware_rack',
    'wall_gas_manifold_panel',
    'hazmat_cylinder_trolley'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['medical_oxygen', 'cryo_nitrogen', 'inert_argon', 'bio_helium'], 'medical_oxygen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bottleHeight = clamp(options.bottleHeight, 0.85, 1.65, 1.32);
  const hasRegulatorKit = options.hasRegulatorKit !== undefined ? Boolean(options.hasRegulatorKit) : true;
  const hasSafetyCollar = options.hasSafetyCollar !== undefined ? Boolean(options.hasSafetyCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bottleHeight, hasRegulatorKit, hasSafetyCollar, nightMode, scale: scaleVal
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
    medical_oxygen: { body: '#2E8B6E', shoulder: '#EEF5FB', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#2E333B', lever: '#C93B4B', led: '#00E5FF' },
    cryo_nitrogen:  { body: '#2F5D8C', shoulder: '#3A414A', brass: '#C9A255', steel: '#BCC7D4', rubber: '#262B33', lever: '#FF9E2C', led: '#38BDF8' },
    inert_argon:    { body: '#2A6F4F', shoulder: '#B8C4D0', brass: '#D4A24C', steel: '#9BA7B5', rubber: '#2E333B', lever: '#E07A2E', led: '#FF9E2C' },
    bio_helium:     { body: '#8C5230', shoulder: '#FFF6E5', brass: '#D4A24C', steel: '#B8C4D0', rubber: '#323740', lever: '#2F6FD6', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.medical_oxygen;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rTank = 0.128 * S;
  const rBoot = rTank + 0.013 * S;
  const bootH = 0.095 * S;
  const bodyTotalH = bottleHeight * S;
  const shoulderH = 0.185 * S;
  const shoulderStartY = Math.max(bootH + 0.24 * S, bodyTotalH - shoulderH);
  const neckBaseY = bodyTotalH;
  const neckH = 0.056 * S;
  const rNeck = 0.042 * S;
  const valveBaseY = neckBaseY + neckH - 0.010 * S;
  const valveH = 0.135 * S;
  const valvePortY = valveBaseY + valveH * 0.56;
  const wheelY = valveBaseY + valveH + 0.022 * S;
  const rWheel = 0.058 * S;
  const rValve = 0.024 * S;
  const regZ = rValve + 0.088 * S;
  const rReg = 0.036 * S;
  const rGauge = 0.036 * S;
  const rDial = rGauge * 0.80;
  const collarH = 0.178 * S;
  const rCollar = 0.082 * S;

  const L = strictLayout({
    S, rTank, rBoot, bootH, bodyTotalH, shoulderH, shoulderStartY,
    neckBaseY, neckH, rNeck, valveBaseY, valveH, valvePortY,
    wheelY, rWheel, rValve, regZ, rReg, rGauge, rDial, collarH, rCollar,
    hasRegulatorKit, hasSafetyCollar
  });

  const smoothVal = roleProfile ? roleProfile.smoothness : 2.35;
  const matBody = makeMat('mat_gas_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.16, hdrMetalness: 0.26, clearcoat: 0.24, clearcoatRoughness: 0.35
  });
  const matShoulder = makeMat('mat_gas_shoulder', 'secondary_trim', {
    color: pal.shoulder, roughness: 0.40, metalness: 0.14, hdrMetalness: 0.24, clearcoat: 0.22, clearcoatRoughness: 0.36
  });
  const matBrass = makeMat('mat_gas_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_gas_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_gas_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matKnurl = makeMat('mat_gas_knurl', 'metal_hardware', {
    color: '#3A414A', roughness: 0.46, metalness: 0.42, microTexture: true, microKind: 'knurled_grip'
  });
  const matLever = makeMat('mat_gas_lever', 'cloth_accent', {
    color: pal.lever, roughness: 0.34, metalness: 0.18
  });
  const matGlass = makeMat('mat_gas_glass', 'glass_clear', {
    color: '#C7ECFF', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLed = makeMat('mat_gas_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.medical_oxygen;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_gas_body) matByName.mat_gas_body.color.set(p.body);
    if (matByName.mat_gas_shoulder) matByName.mat_gas_shoulder.color.set(p.shoulder);
    if (matByName.mat_gas_brass) matByName.mat_gas_brass.color.set(p.brass);
    if (matByName.mat_gas_steel) matByName.mat_gas_steel.color.set(p.steel);
    if (matByName.mat_gas_rubber) matByName.mat_gas_rubber.color.set(p.rubber);
    if (matByName.mat_gas_lever) matByName.mat_gas_lever.color.set(p.lever);
    if (matByName.mat_gas_led) {
      matByName.mat_gas_led.color.set(lHex);
      setDayEmissive(matByName.mat_gas_led, lHex, 0.22);
      setNightEmissive(matByName.mat_gas_led, lHex, 1.45);
    }
  });

  const radialSeg = lodSeg(24, 14);

  // 1. Primary Massing: Rubber Foot Boot -> Steel Cylinder Body -> Domed Shoulder -> Threaded Neck
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rBoot * 0.92, 0],
    [L.rBoot, 0.014 * S],
    [L.rBoot, L.bootH * 0.72],
    [L.rBoot - 0.006 * S, L.bootH * 0.88],
    [L.rTank + 0.004 * S, L.bootH],
    [0, L.bootH]
  ], radialSeg);
  const bootMesh = markNamedPart(makeMesh('gas_foot_boot', bootGeo, matRubber));
  animGroup.add(bootMesh);
  bootGeo.dispose();

  const bodyStartY = L.bootH * 0.65;
  const bodyGeo = makeLatheProfile([
    [0, bodyStartY],
    [L.rTank * 0.985, bodyStartY],
    [L.rTank, bodyStartY + 0.025 * S],
    [L.rTank * 1.008, (bodyStartY + L.shoulderStartY) * 0.5],
    [L.rTank, L.shoulderStartY],
    [0, L.shoulderStartY]
  ], radialSeg);
  const bodyMesh = markNamedPart(makeMesh('gas_cylinder_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const shY0 = L.shoulderStartY - 0.008 * S;
  const shSpan = L.neckBaseY - shY0;
  const shoulderGeo = makeLatheProfile([
    [0, shY0],
    [L.rTank * 0.996, shY0],
    [L.rTank * 0.975, shY0 + shSpan * 0.22],
    [L.rTank * 0.885, shY0 + shSpan * 0.48],
    [L.rTank * 0.70, shY0 + shSpan * 0.72],
    [L.rTank * 0.46, shY0 + shSpan * 0.89],
    [L.rNeck * 1.06, L.neckBaseY],
    [0, L.neckBaseY]
  ], radialSeg);
  const shoulderMesh = markNamedPart(makeMesh('gas_cylinder_shoulder', shoulderGeo, matShoulder));
  animGroup.add(shoulderMesh);
  shoulderGeo.dispose();

  const weldRingGeo = new THREE.TorusGeometry(L.rTank + 0.004 * S, 0.007 * S, 8, radialSeg);
  const weldRing = markNamedPart(makeMesh('gas_weld_ring', weldRingGeo, matSteel));
  weldRing.rotation.x = Math.PI * 0.5;
  weldRing.position.set(0, L.shoulderStartY, 0);
  animGroup.add(weldRing);
  weldRingGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, L.neckBaseY - 0.012 * S],
    [L.rNeck * 1.18, L.neckBaseY - 0.012 * S],
    [L.rNeck * 1.18, L.neckBaseY + 0.016 * S],
    [L.rNeck, L.neckBaseY + 0.022 * S],
    [L.rNeck, L.neckBaseY + L.neckH - 0.006 * S],
    [L.rNeck * 0.86, L.neckBaseY + L.neckH],
    [0, L.neckBaseY + L.neckH]
  ], lodSeg(18, 12));
  const neckMesh = markNamedPart(makeMesh('gas_neck_ring', neckGeo, matSteel));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  // 2. Twin Rubber Bumper Rings + Rear Restraint Chain Bracket (back_34 detail)
  const bumperGeo = new THREE.TorusGeometry(L.rTank + 0.007 * S, 0.013 * S, 10, radialSeg);
  const bumperLowY = bodyStartY + (L.shoulderStartY - bodyStartY) * 0.24;
  const bumperHighY = bodyStartY + (L.shoulderStartY - bodyStartY) * 0.78;
  for (const [bName, bY] of [['gas_bumper_lower', bumperLowY], ['gas_bumper_upper', bumperHighY]]) {
    const bMesh = makeMesh(bName, bumperGeo, matRubber);
    bMesh.rotation.x = Math.PI * 0.5;
    bMesh.position.set(0, bY, 0);
    animGroup.add(bMesh);
  }
  bumperGeo.dispose();

  const rearBracketY = bodyStartY + (L.shoulderStartY - bodyStartY) * 0.52;
  const bracketBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.072 * S, 0.036 * S, 0.008 * S, 2, smoothVal));
  const rearBracket = markNamedPart(makeMesh('gas_rear_chain_bracket', bracketBaseGeo, matSteel));
  rearBracket.position.set(0, rearBracketY, -(L.rTank + 0.006 * S));
  animGroup.add(rearBracket);
  bracketBaseGeo.dispose();

  const dRingGeo = new THREE.TorusGeometry(0.024 * S, 0.006 * S, 8, 14);
  const rearDRing = makeMesh('gas_rear_dring', dRingGeo, matSteel);
  rearDRing.position.set(0, rearBracketY, -(L.rTank + 0.028 * S));
  animGroup.add(rearDRing);
  dRingGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.014 * S, 6);
  for (const sx of [-1, 1]) {
    const b = makeMesh(`gas_rear_bolt_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
    b.rotation.x = Math.PI * 0.5;
    b.position.set(sx * 0.028 * S, rearBracketY + 0.018 * S, -(L.rTank + 0.024 * S));
    animGroup.add(b);
  }
  boltGeo.dispose();

  // 3. Forged Brass Main Valve Body & Articulated Handwheel Pivot
  const valveGeo = makeLatheProfile([
    [0, L.valveBaseY],
    [L.rValve * 1.25, L.valveBaseY],
    [L.rValve * 1.25, L.valveBaseY + 0.022 * S],
    [L.rValve * 0.96, L.valveBaseY + 0.028 * S],
    [L.rValve * 1.08, L.valvePortY - 0.020 * S],
    [L.rValve * 1.08, L.valvePortY + 0.020 * S],
    [L.rValve * 0.78, L.valveBaseY + L.valveH - 0.020 * S],
    [L.rValve * 0.52, L.valveBaseY + L.valveH],
    [0, L.valveBaseY + L.valveH]
  ], lodSeg(16, 10));
  const valveBody = markNamedPart(makeMesh('gas_valve_body', valveGeo, matBrass));
  animGroup.add(valveBody);
  valveGeo.dispose();

  const portBossGeo = new THREE.CylinderGeometry(0.017 * S, 0.019 * S, 0.044 * S, 12);
  const portBoss = makeMesh('gas_valve_port_boss', portBossGeo, matBrass);
  portBoss.rotation.x = Math.PI * 0.5;
  portBoss.position.set(0, L.valvePortY, L.rValve + 0.010 * S);
  animGroup.add(portBoss);
  portBossGeo.dispose();

  const burstNutGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.024 * S, 6);
  const burstNut = makeMesh('gas_valve_burst_nut', burstNutGeo, matBrass);
  burstNut.rotation.x = Math.PI * 0.5;
  burstNut.position.set(0, L.valvePortY, -(L.rValve + 0.008 * S));
  animGroup.add(burstNut);
  burstNutGeo.dispose();

  const stemBridge = makeStrutBetween('gas_valve_stem', [0, L.valveBaseY + L.valveH - 0.012 * S, 0], [0, L.wheelY + 0.008 * S, 0], 0.011 * S, matSteel, { parent: animGroup });
  markNamedPart(stemBridge);

  const valveWheelPivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', animGroup, [0, L.wheelY, 0], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.011 * S, 10, lodSeg(20, 12));
  const wheelRim = makeMesh('gas_wheel_rim', wheelRimGeo, matLever);
  wheelRim.rotation.x = Math.PI * 0.5;
  valveWheelPivot.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.018 * S, -0.014 * S],
    [0.020 * S, 0.008 * S],
    [0.012 * S, 0.016 * S],
    [0, 0.016 * S]
  ], 12);
  const wheelHub = makeMesh('gas_wheel_hub', wheelHubGeo, matBrass);
  valveWheelPivot.add(wheelHub);
  wheelHubGeo.dispose();

  const lobeGeo = new THREE.SphereGeometry(0.0135 * S, 8, 6);
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2;
    const lx = Math.cos(ang) * (L.rWheel + 0.005 * S);
    const lz = Math.sin(ang) * (L.rWheel + 0.005 * S);
    const lobe = makeMesh(`gas_wheel_lobe_${i + 1}`, lobeGeo, matLever);
    lobe.position.set(lx, 0, lz);
    valveWheelPivot.add(lobe);
  }
  lobeGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
    makeStrutBetween(`gas_wheel_spoke_${i + 1}`, [0, 0, 0], [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel], 0.0065 * S, matSteel, {
      embed: 0.006 * S,
      parent: valveWheelPivot
    });
  }

  // Localized telemetry status pip on the valve manifold (always present for day/night state)
  const pipHousingGeo = new THREE.CylinderGeometry(0.011 * S, 0.012 * S, 0.014 * S, 10);
  const pipHousing = makeMesh('gas_status_pip_housing', pipHousingGeo, matSteel);
  pipHousing.rotation.z = Math.PI * 0.5;
  pipHousing.position.set(-(L.rValve + 0.006 * S), L.valvePortY, 0);
  animGroup.add(pipHousing);
  pipHousingGeo.dispose();

  const pipLedGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const pipLed = markNamedPart(makeMesh('gas_status_led_pip', pipLedGeo, matLed, false));
  pipLed.position.set(-(L.rValve + 0.012 * S), L.valvePortY, 0);
  animGroup.add(pipLed);
  pipLedGeo.dispose();

  // 4. Optional Slotted Steel Safety Collar (structure knob)
  if (L.hasSafetyCollar) {
    const collarBaseY = L.neckBaseY + 0.006 * S;
    const collarArcPts = [];
    const arcSteps = 12;
    const startAng = Math.PI * 0.34;
    const endAng = Math.PI * 1.66;
    for (let i = 0; i <= arcSteps; i++) {
      const a = startAng + (endAng - startAng) * (i / arcSteps);
      collarArcPts.push([Math.sin(a) * L.rCollar, Math.cos(a) * L.rCollar]);
    }
    const rCollarIn = L.rCollar - 0.014 * S;
    for (let i = arcSteps; i >= 0; i--) {
      const a = startAng + (endAng - startAng) * (i / arcSteps);
      collarArcPts.push([Math.sin(a) * rCollarIn, Math.cos(a) * rCollarIn]);
    }
    const collarWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(collarArcPts, L.collarH, 0.005 * S, {
      axis: 'y',
      bevelSegments: 2
    }));
    const collarWall = markNamedPart(makeMesh('gas_safety_collar', collarWallGeo, matSteel));
    collarWall.position.set(0, collarBaseY + L.collarH * 0.5, 0);
    animGroup.add(collarWall);
    collarWallGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `gas_collar_brace_${sx > 0 ? 'l' : 'r'}`,
        [sx * (L.rNeck * 0.92), collarBaseY + 0.012 * S, -0.012 * S],
        [sx * (L.rCollar - 0.008 * S), collarBaseY + 0.036 * S, -0.018 * S],
        0.012 * S,
        matSteel,
        { embed: 0.008 * S, parent: animGroup }
      );
    }

    const handlePts = [
      [-0.056 * S, collarBaseY + L.collarH - 0.012 * S, -(L.rCollar - 0.006 * S)],
      [-0.058 * S, collarBaseY + L.collarH + 0.034 * S, -(L.rCollar + 0.018 * S)],
      [0, collarBaseY + L.collarH + 0.044 * S, -(L.rCollar + 0.022 * S)],
      [0.058 * S, collarBaseY + L.collarH + 0.034 * S, -(L.rCollar + 0.018 * S)],
      [0.056 * S, collarBaseY + L.collarH - 0.012 * S, -(L.rCollar - 0.006 * S)]
    ];
    const carryHandleGeo = makeTaperedTube(handlePts, 0.0095 * S, 16, 8);
    const carryHandle = markNamedPart(makeMesh('gas_collar_carry_handle', carryHandleGeo, matRubber));
    animGroup.add(carryHandle);
    carryHandleGeo.dispose();
  }

  // 5. Optional Dual-Gauge Precision Pressure Regulator Kit (structure knob)
  let outletSocketPos = [0, L.valvePortY, L.rValve + 0.034 * S];
  let outletSocketRot = [0, 0, 0];

  if (L.hasRegulatorKit) {
    const unionNutGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.024 * S, 6);
    const unionNut = makeMesh('gas_reg_union_nut', unionNutGeo, matBrass);
    unionNut.rotation.x = Math.PI * 0.5;
    unionNut.position.set(0, L.valvePortY, L.rValve + 0.036 * S);
    animGroup.add(unionNut);
    unionNutGeo.dispose();

    makeStrutBetween('gas_reg_inlet_stem', [0, L.valvePortY, L.rValve + 0.018 * S], [0, L.valvePortY, L.regZ], 0.011 * S, matBrass, {
      embed: 0.008 * S,
      parent: animGroup
    });

    const regBonnetGeo = makeLatheProfile([
      [0, -0.026 * S],
      [L.rReg, -0.026 * S],
      [L.rReg, 0.016 * S],
      [L.rReg * 0.72, 0.032 * S],
      [L.rReg * 0.58, 0.044 * S],
      [0, 0.044 * S]
    ], lodSeg(18, 12));
    const regBonnet = markNamedPart(makeMesh('gas_reg_bonnet', regBonnetGeo, matBrass));
    regBonnet.rotation.x = Math.PI * 0.5;
    regBonnet.position.set(0, L.valvePortY, L.regZ);
    animGroup.add(regBonnet);
    regBonnetGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.012 * S, 0.016 * S],
      [0.024 * S, 0.020 * S],
      [0.024 * S, 0.042 * S],
      [0.018 * S, 0.046 * S],
      [0, 0.046 * S]
    ], 14);
    const regKnob = markNamedPart(makeMesh('gas_reg_adjust_knob', knobGeo, matKnurl));
    regKnob.rotation.x = Math.PI * 0.5;
    regKnob.position.set(0, L.valvePortY, L.regZ + 0.036 * S);
    animGroup.add(regKnob);
    knobGeo.dispose();

    const makeGaugeDialMat = (matName, titleText, needleRad, dangerStartRad) => makeCanvasDecal(matName, (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.46;
      ctx2d.fillStyle = '#F7FAFC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#1E293B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad - 4, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#DC2626';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, dangerStartRad, Math.PI * 0.25);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#0F172A';
      for (let t = 0; t <= 10; t++) {
        const a = Math.PI * 0.75 + (t / 10) * Math.PI * 1.5;
        const innerR = t % 2 === 0 ? rad * 0.64 : rad * 0.72;
        ctx2d.lineWidth = t % 2 === 0 ? 4 : 2;
        ctx2d.beginPath();
        ctx2d.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
        ctx2d.lineTo(cx + Math.cos(a) * (rad * 0.84), cy + Math.sin(a) * (rad * 0.84));
        ctx2d.stroke();
      }

      ctx2d.fillStyle = '#0F172A';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(titleText, cx, cy + rad * 0.46, w * 0.58);

      ctx2d.strokeStyle = '#DC2626';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - Math.cos(needleRad) * rad * 0.16, cy - Math.sin(needleRad) * rad * 0.16);
      ctx2d.lineTo(cx + Math.cos(needleRad) * rad * 0.68, cy + Math.sin(needleRad) * rad * 0.68);
      ctx2d.stroke();

      ctx2d.fillStyle = '#1E293B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 10, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08 });

    const matDialTank = makeGaugeDialMat('mat_gauge_dial_tank', 'BAR', -Math.PI * 0.28, -Math.PI * 0.18);
    const matDialFlow = makeGaugeDialMat('mat_gauge_dial_flow', 'L/MIN', -Math.PI * 0.62, -Math.PI * 0.12);

    const gaugeSpecs = [
      { tag: 'l', sx: 1, label: 'flow', dialMat: matDialFlow },
      { tag: 'r', sx: -1, label: 'tank', dialMat: matDialTank }
    ];
    const bezelGeo = makeLatheProfile([
      [0, -0.018 * S],
      [L.rGauge * 0.96, -0.018 * S],
      [L.rGauge, -0.012 * S],
      [L.rGauge, 0.014 * S],
      [L.rGauge * 0.86, 0.016 * S],
      [L.rGauge * 0.86, 0.008 * S],
      [0, 0.008 * S]
    ], lodSeg(18, 12));
    const dialBackGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, 0.004 * S, 16);
    const lensGeo = new THREE.CylinderGeometry(L.rDial * 1.02, L.rDial * 1.02, 0.004 * S, 16);

    for (const gSpec of gaugeSpecs) {
      const gx = gSpec.sx * 0.056 * S;
      const gy = L.valvePortY + 0.068 * S;
      const gz = L.regZ - 0.006 * S;

      makeStrutBetween(
        `gas_gauge_stem_${gSpec.tag}`,
        [gSpec.sx * 0.016 * S, L.valvePortY + 0.012 * S, gz],
        [gx, gy - L.rGauge * 0.72, gz],
        0.0075 * S,
        matBrass,
        { embed: 0.008 * S, parent: animGroup }
      );

      const gBezel = markNamedPart(makeMesh(`gas_gauge_bezel_${gSpec.tag}`, bezelGeo, matSteel));
      gBezel.rotation.set(Math.PI * 0.5, 0, 0);
      gBezel.position.set(gx, gy, gz);
      animGroup.add(gBezel);

      const dialBack = makeMesh(`gas_gauge_dial_back_${gSpec.tag}`, dialBackGeo, matShoulder);
      dialBack.rotation.x = Math.PI * 0.5;
      dialBack.position.set(gx, gy, gz + 0.009 * S);
      animGroup.add(dialBack);

      mountSurfaceDecal(`gas_gauge_dial_${gSpec.tag}`, dialBack, gSpec.dialMat, [L.rDial * 1.82, L.rDial * 1.82], {
        face: '+z',
        shape: 'circle',
        surfaceOffset: 0.0032 * S,
        parent: animGroup
      });

      const lens = makeMesh(`gas_gauge_lens_${gSpec.tag}`, lensGeo, matGlass, false);
      lens.rotation.x = Math.PI * 0.5;
      lens.position.set(gx, gy, gz + 0.0155 * S);
      animGroup.add(lens);
    }
    bezelGeo.dispose(); dialBackGeo.dispose(); lensGeo.dispose();

    // Side outlet hose barb + red quarter-turn shutoff lever (+X)
    const barbEnd = [0.098 * S, L.valvePortY - 0.008 * S, L.regZ - 0.004 * S];
    makeStrutBetween('gas_outlet_barb', [0.022 * S, L.valvePortY - 0.008 * S, L.regZ - 0.004 * S], barbEnd, [0.010 * S, 0.007 * S], matBrass, {
      embed: 0.008 * S,
      parent: animGroup
    });

    const shutoffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.012 * S, 0.003 * S, 1, 2.4));
    const shutoffLever = markNamedPart(makeMesh('gas_shutoff_lever', shutoffGeo, matLever));
    shutoffLever.position.set(0.056 * S, L.valvePortY + 0.014 * S, L.regZ - 0.004 * S);
    shutoffLever.rotation.z = -0.25;
    animGroup.add(shutoffLever);
    shutoffGeo.dispose();

    // Digital Telemetry Sensor Pod (-X of regulator)
    const podGeo = makeRecessedPanel(0.028 * S, 0.050 * S, 0.042 * S, 0.006 * S, 0.007 * S, 0.003 * S, { upAxis: '-x' });
    const telemetryPod = markNamedPart(makeMesh('gas_telemetry_pod', podGeo, matKnurl));
    telemetryPod.position.set(-0.052 * S, L.valvePortY - 0.010 * S, L.regZ - 0.004 * S);
    animGroup.add(telemetryPod);
    podGeo.dispose();

    const podLedGeo = makeRoundedBox(0.006 * S, 0.024 * S, 0.016 * S, 0.002 * S, 1, 2.2);
    const podLed = makeMesh('gas_telemetry_led', podLedGeo, matLed, false);
    podLed.position.set(-0.063 * S, L.valvePortY - 0.010 * S, L.regZ - 0.004 * S);
    animGroup.add(podLed);
    podLedGeo.dispose();

    outletSocketPos = [barbEnd[0] + 0.006 * S, barbEnd[1], barbEnd[2]];
    outletSocketRot = [0, Math.PI * 0.5, 0];
  }

  // 6. Front Hazard Identification Label & Rear Technical Spec Stencil (mountSurfaceDecal)
  const matFrontLabel = makeCanvasDecal('mat_gas_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(14, 14, w - 28, 86);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LAB GAS', w * 0.5, 72, w - 56);

    // GHS Compressed Gas Diamond
    const dx = w * 0.5;
    const dy = h * 0.44;
    const dr = 84;
    ctx2d.fillStyle = '#FEF08A';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - dr);
    ctx2d.lineTo(dx + dr, dy);
    ctx2d.lineTo(dx, dy + dr);
    ctx2d.lineTo(dx - dr, dy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#DC2626';
    ctx2d.lineWidth = 10;
    ctx2d.stroke();

    // Stylized horizontal cylinder icon inside diamond
    ctx2d.fillStyle = '#0F172A';
    ctx2d.fillRect(dx - 42, dy - 14, 68, 28);
    ctx2d.fillRect(dx + 26, dy - 7, 16, 14);

    ctx2d.fillStyle = '#0F172A';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('COMPRESSED 200 BAR', w * 0.5, h * 0.72, w - 48);
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillStyle = '#334155';
    ctx2d.fillText('PURITY 99.999% · UN 1956', w * 0.5, h * 0.80, w - 48);

    // Barcode strip
    ctx2d.fillStyle = '#0F172A';
    for (let i = 0; i < 28; i++) {
      const bw = (i % 3 === 0) ? 7 : 4;
      ctx2d.fillRect(72 + i * 13, h * 0.85, bw, 46);
    }
    ctx2d.strokeStyle = '#1E293B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, { width: 512, height: 512, roughness: 0.46, metalness: 0.04 });

  const bodyMidY = (bodyStartY + L.shoulderStartY) * 0.5;
  const labelH = Math.min(0.32 * S, (L.shoulderStartY - bodyStartY) * 0.42);
  const labelW = L.rTank * 1.38;
  mountSurfaceDecal('gas_front_label_decal', bodyMesh, matFrontLabel, [labelW, labelH], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackStencil = makeCanvasDecal('mat_gas_back_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E293B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ISO 9809 · 300 BAR', w * 0.5, h * 0.44, w - 32);
    ctx2d.fillStyle = '#94A3B8';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('INSPECTED LAB GRADE', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.50, metalness: 0.08 });

  mountSurfaceDecal('gas_back_spec_decal', bodyMesh, matBackStencil, [L.rTank * 1.15, 0.085 * S], {
    face: '-z',
    offsetUV: [0, (bumperHighY - bodyMidY) - 0.095 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 7. Standard Sockets & Analytical Colliders
  addSocket('outlet_port', animGroup, outletSocketPos, outletSocketRot, {
    accepts: ['pipe_port']
  });
  addSocket('valve_top', valveWheelPivot, [0, 0.018 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('rear_anchor', animGroup, [0, rearBracketY, -(L.rTank + 0.036 * S)], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([bootMesh, bodyMesh, shoulderMesh], {
    name: 'col_cylinder_body',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([valveBody, valveWheelPivot], {
    name: 'col_valve_assembly',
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