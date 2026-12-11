// Asset: megaphone_bullhorn | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Sculpted hollow flared horn, recessed battery bay with hinged lid, articulated trigger, optional strap & coiled handset.

export const meta = {
  id: 'megaphone_bullhorn',
  name: 'Megaphone Bullhorn',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'megaphone', 'bullhorn', 'siren', 'emergency', 'speaker', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside top battery bay for power cell pickups or status indicators',
    top_stack: 'Top hatch center for mounting compact beacons or small props',
    muzzle_fx: 'Front acoustic bell mouth (+Z) for soundwave or siren VFX emitters',
    grip: 'Ergonomic pistol grip center for character handheld attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rescue_red',
      options: ['rescue_red', 'hazard_yellow', 'police_navy']
    },
    hornLength: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.48,
      step: 0.02
    },
    hasShoulderStrap: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDetachableMic: {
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
      max: 1.40,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Rescue Red Bullhorn',
      values: { colorway: 'rescue_red', hornLength: 0.36, hasShoulderStrap: true, hasDetachableMic: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Patrol Megaphone',
      values: { colorway: 'police_navy', hornLength: 0.26, hasShoulderStrap: false, hasDetachableMic: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Industrial Siren',
      values: { colorway: 'hazard_yellow', hornLength: 0.48, hasShoulderStrap: true, hasDetachableMic: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Emergency Beacon',
      values: { colorway: 'rescue_red', hornLength: 0.38, hasShoulderStrap: true, hasDetachableMic: false, openAmount: 0.4, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Field Marshall Handset',
      values: { colorway: 'hazard_yellow', hornLength: 0.42, hasShoulderStrap: false, hasDetachableMic: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'retro_walkie_talkie',
    'portable_cassette_boombox',
    'emergency_strobe_beacon',
    'field_battery_charger'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rescue_red', 'hazard_yellow', 'police_navy'], 'rescue_red');
  const hornLength = clamp(options.hornLength, 0.26, 0.48, 0.36);
  const hasShoulderStrap = options.hasShoulderStrap !== undefined ? Boolean(options.hasShoulderStrap) : true;
  const hasDetachableMic = options.hasDetachableMic !== undefined ? Boolean(options.hasDetachableMic) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.40, 1.0);

  setAppliedOptions({
    colorway, hornLength, hasShoulderStrap, hasDetachableMic, openAmount, nightMode, scale: scaleVal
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
    rescue_red: {
      shell: '#D93B3B',
      bell: '#F5EFE6',
      trim: '#2B313B',
      metal: '#B8C4D0',
      brass: '#D4A24C',
      strap: '#3A414A',
      emissive: '#FF9E2C'
    },
    hazard_yellow: {
      shell: '#E8A825',
      bell: '#F2E8D5',
      trim: '#262B33',
      metal: '#A6B2BF',
      brass: '#D98A2B',
      strap: '#3D3528',
      emissive: '#00E5FF'
    },
    police_navy: {
      shell: '#2B518C',
      bell: '#EBF0F7',
      trim: '#232830',
      metal: '#C2CDD9',
      brass: '#C9A24B',
      strap: '#2F3642',
      emissive: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rescue_red;

  const S = scaleVal;
  const barrelCenterY = 0.285 * S;
  const rMotor = 0.070 * S;
  const motorLen = 0.205 * S;
  const motorZRear = -0.145 * S;
  const motorZFront = motorZRear + motorLen;
  const hornLen = hornLength * S;
  const hornZStart = motorZFront - 0.014 * S;
  const hornZEnd = hornZStart + hornLen;
  const rHornThroat = 0.064 * S;
  const rHornMouth = (0.132 + (hornLength - 0.36) * 0.22) * S;
  const rPlug = 0.044 * S;
  const plugLen = hornLen * 0.50;
  const gripTopY = barrelCenterY - rMotor * 0.72;
  const gripBaseH = 0.022 * S;
  const gripCenterZ = -0.028 * S;
  const bayW = 0.092 * S;
  const bayH = 0.052 * S;
  const bayD = 0.132 * S;
  const bayCenterY = barrelCenterY + rMotor * 0.78;
  const bayCenterZ = motorZRear + motorLen * 0.48;
  const lidHingeY = bayCenterY + bayH * 0.5;
  const lidHingeZ = bayCenterZ - bayD * 0.5;
  const rBat = 0.016 * S;
  const rCap = rMotor * 0.84;

  const L = strictLayout({
    S, barrelCenterY, rMotor, motorLen, motorZRear, motorZFront,
    hornLen, hornZStart, hornZEnd, rHornThroat, rHornMouth,
    rPlug, plugLen, gripTopY, gripBaseH, gripCenterZ,
    bayW, bayH, bayD, bayCenterY, bayCenterZ, lidHingeY, lidHingeZ,
    rBat, rCap
  });

  const smooth = roleProfile.smoothness || 2.45;
  const matShell = makeMat('mat_bullhorn_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.42, metalness: 0.06, aoMode: 'warm'
  });
  const matBell = makeMat('mat_bullhorn_bell', 'primary_surface', {
    color: pal.bell, roughness: 0.38, metalness: 0.04, aoMode: 'warm'
  });
  const matRubber = makeMat('mat_bullhorn_rubber', 'secondary_trim', {
    color: pal.trim, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGrip = makeMat('mat_bullhorn_grip', 'secondary_trim', {
    color: '#343B46', roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'knurled_grip'
  });
  const matMetal = makeMat('mat_bullhorn_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_bullhorn_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matStrap = makeMat('mat_bullhorn_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.84, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matEmissive = makeMat('mat_bullhorn_led', 'emissive_core', {
    color: pal.emissive, roughness: 0.12, metalness: 0.14,
    emissive: pal.emissive, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.emissive, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.emissive, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rescue_red;
    if (matByName.mat_bullhorn_shell) matByName.mat_bullhorn_shell.color.set(p.shell);
    if (matByName.mat_bullhorn_bell) matByName.mat_bullhorn_bell.color.set(p.bell);
    if (matByName.mat_bullhorn_rubber) matByName.mat_bullhorn_rubber.color.set(p.trim);
    if (matByName.mat_bullhorn_metal) matByName.mat_bullhorn_metal.color.set(p.metal);
    if (matByName.mat_bullhorn_brass) matByName.mat_bullhorn_brass.color.set(p.brass);
    if (matByName.mat_bullhorn_strap) matByName.mat_bullhorn_strap.color.set(p.strap);
    if (matByName.mat_bullhorn_led) {
      matByName.mat_bullhorn_led.color.set(p.emissive);
      setDayEmissive(matByName.mat_bullhorn_led, p.emissive, 0.22);
      setNightEmissive(matByName.mat_bullhorn_led, p.emissive, 1.45);
    }
  });

  // 1. Primary Motor Housing Cylinder (Watertight Lathe along +Z)
  const motorPts = [
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rMotor * 0.94, 0.012 * S],
    [L.rMotor, 0.032 * S],
    [L.rMotor, L.motorLen - 0.022 * S],
    [L.rHornThroat * 1.04, L.motorLen],
    [0, L.motorLen]
  ];
  const motorGeo = makeLatheProfile(motorPts, lodSeg(24, 14), null, 38);
  const motorMesh = markNamedPart(makeMesh('megaphone_motor_housing', motorGeo, matShell));
  motorMesh.rotation.x = Math.PI * 0.5;
  motorMesh.position.set(0, L.barrelCenterY, L.motorZRear);
  animGroup.add(motorMesh);
  motorGeo.dispose();

  // Side cooling vent ribs on motor housing
  const ventGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.010 * S, 0.095 * S, 0.003 * S, 2, smooth));
  for (const sx of [-1, 1]) {
    for (const [vi, vy] of [[-1, -0.020], [0, 0.0], [1, 0.020]]) {
      const vent = makeMesh(`motor_vent_${sx > 0 ? 'l' : 'r'}_${vi + 2}`, ventGeo, matRubber);
      vent.position.set(sx * (L.rMotor - 0.002 * S), L.barrelCenterY + vy * S, L.motorZRear + L.motorLen * 0.50);
      animGroup.add(vent);
    }
  }
  ventGeo.dispose();

  // Front Clamping Collar + 6 Chunky Vinyl Rivets
  const collarPts = [
    [0, 0],
    [L.rMotor * 1.07, 0],
    [L.rMotor * 1.09, 0.008 * S],
    [L.rMotor * 1.09, 0.026 * S],
    [L.rMotor * 1.06, 0.034 * S],
    [0, 0.034 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarPts, lodSeg(24, 14), null, 36));
  const collarMesh = markNamedPart(makeMesh('horn_throat_collar', collarGeo, matMetal));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.barrelCenterY, L.motorZFront - 0.018 * S);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`collar_rivet_${i + 1}`, rivetGeo, matBrass);
    rv.position.set(
      Math.cos(ang) * (L.rMotor * 1.08),
      L.barrelCenterY + Math.sin(ang) * (L.rMotor * 1.08),
      L.motorZFront - 0.001 * S
    );
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 2. Sculpted Double-Walled Hollow Flared Acoustic Horn Bell (+Z)
  const wallT = 0.011 * S;
  const bellPts = [[0, 0], [L.rHornThroat, 0]];
  const bellSteps = 10;
  for (let i = 1; i <= bellSteps; i++) {
    const t = i / bellSteps;
    const flare = Math.pow(t, 1.55);
    const rOut = L.rHornThroat + (L.rHornMouth - L.rHornThroat) * flare;
    bellPts.push([rOut, t * L.hornLen]);
  }
  bellPts.push([L.rHornMouth - wallT * 0.45, L.hornLen + 0.004 * S]);
  bellPts.push([L.rHornMouth - wallT, L.hornLen - 0.004 * S]);
  for (let i = bellSteps - 1; i >= 1; i--) {
    const t = i / bellSteps;
    const flare = Math.pow(t, 1.55);
    const rIn = Math.max(0.018 * S, L.rHornThroat + (L.rHornMouth - L.rHornThroat) * flare - wallT);
    bellPts.push([rIn, Math.max(0.036 * S, t * L.hornLen)]);
  }
  bellPts.push([0, 0.036 * S]);

  const bellGeo = makeLatheProfile(bellPts, lodSeg(28, 16), null, 34);
  const bellMesh = markNamedPart(makeMesh('megaphone_horn_bell', bellGeo, matBell));
  bellMesh.rotation.x = Math.PI * 0.5;
  bellMesh.position.set(0, L.barrelCenterY, L.hornZStart);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  // Front Rolled Rubber Bumper Rim
  const rimR = L.rHornMouth;
  const rimPts = [
    [rimR - wallT * 1.25, -0.006 * S],
    [rimR - wallT * 0.95, 0.016 * S],
    [rimR + 0.004 * S, 0.022 * S],
    [rimR + 0.012 * S, 0.012 * S],
    [rimR + 0.011 * S, -0.014 * S],
    [rimR - wallT * 0.15, -0.016 * S],
    [rimR - wallT * 1.25, -0.006 * S]
  ];
  const rimGeo = makeLatheProfile(rimPts, lodSeg(28, 16), null, 45);
  const rimMesh = markNamedPart(makeMesh('horn_rubber_bumper', rimGeo, matRubber));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.barrelCenterY, L.hornZEnd - 0.004 * S);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Internal Compression Driver / Phase Plug + 3 Acoustic Spider Struts + Night Accent Ring
  const plugPts = [
    [0, 0],
    [L.rPlug * 0.65, 0.008 * S],
    [L.rPlug, L.plugLen * 0.42],
    [L.rPlug * 0.92, L.plugLen * 0.72],
    [L.rPlug * 0.46, L.plugLen * 0.92],
    [0, L.plugLen]
  ];
  const plugGeo = bakeConvexEdgeHighlight(makeLatheProfile(plugPts, lodSeg(20, 12), null, 40));
  const plugMesh = markNamedPart(makeMesh('horn_phase_plug', plugGeo, matShell));
  plugMesh.rotation.x = Math.PI * 0.5;
  plugMesh.position.set(0, L.barrelCenterY, L.hornZStart + 0.032 * S);
  animGroup.add(plugMesh);
  plugGeo.dispose();

  const plugCapGeo = new THREE.TorusGeometry(L.rPlug * 0.88, 0.0055 * S, 8, lodSeg(20, 12));
  const plugRing = makeMesh('horn_siren_ring', plugCapGeo, matEmissive, false);
  plugRing.position.set(0, L.barrelCenterY, L.hornZStart + 0.032 * S + L.plugLen * 0.72);
  animGroup.add(plugRing);
  plugCapGeo.dispose();

  const strutZ = L.hornZStart + L.hornLen * 0.26;
  const rInnerAtStrut = L.rHornThroat + (L.rHornMouth - L.rHornThroat) * Math.pow(0.26, 1.55) - wallT * 0.5;
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
    const pA = [Math.cos(ang) * (L.rPlug * 0.72), L.barrelCenterY + Math.sin(ang) * (L.rPlug * 0.72), strutZ];
    const pB = [Math.cos(ang) * rInnerAtStrut, L.barrelCenterY + Math.sin(ang) * rInnerAtStrut, strutZ];
    makeStrutBetween(`plug_spider_strut_${i + 1}`, pA, pB, 0.0065 * S, matMetal, { embed: 0.010 * S, parent: animGroup });
  }

  // 3. Top Recessed Battery Compartment + 2 D-Cell Batteries + Hinged Lid (lid_pivot)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.013 * S, L.bayH * 0.74, 0.006 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('battery_bay_housing', bayGeo, matRubber));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const batPts = [
    [0, 0], [L.rBat, 0], [L.rBat, 0.072 * S], [L.rBat * 0.85, 0.076 * S],
    [L.rBat * 0.42, 0.076 * S], [L.rBat * 0.42, 0.082 * S], [0, 0.082 * S]
  ];
  const batGeo = makeLatheProfile(batPts, 12, null, 35);
  for (const [bi, bx] of [[1, -0.019 * S], [2, 0.019 * S]]) {
    const bat = makeMesh(`battery_cell_${bi}`, batGeo, matBrass);
    bat.rotation.x = Math.PI * 0.5;
    bat.position.set(bx, L.bayCenterY + 0.002 * S, L.bayCenterZ - 0.040 * S);
    animGroup.add(bat);
  }
  batGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidThick = 0.018 * S;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW + 0.008 * S, lidThick, L.bayD + 0.008 * S, 0.006 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('battery_lid_cover', lidGeo, matShell));
  lidMesh.position.set(0, lidThick * 0.5, L.bayD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.012 * S, 0.018 * S, 0.003 * S, 2, smooth));
  const latchMesh = makeMesh('battery_lid_latch', latchGeo, matMetal);
  latchMesh.position.set(0, lidThick * 0.35, L.bayD + 0.006 * S);
  lidOffset.add(latchMesh);
  latchGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(L.bayW * 0.65, 0.014 * S, 0.014 * S, 0.004 * S, 2, smooth);
  const hingeKnuckle = makeMesh('battery_lid_hinge_pin', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, 0.003 * S, 0);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_bullhorn_top_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242933';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8A825';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F5EFE6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('120 dB SIREN', w * 0.5, h * 0.46, w - 28);
    ctx2d.fillStyle = '#E8A825';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DC 12V CELL BAY', w * 0.5, h * 0.78, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('battery_lid_spec_decal', lidMesh, matTopDecal, [L.bayW * 0.78, L.bayD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 4. Rear Control Panel & Mic Grille (-Z Back-3/4 Polish)
  const rearCapPts = [
    [0, 0],
    [L.rCap * 0.94, 0],
    [L.rCap * 0.98, 0.010 * S],
    [L.rCap * 0.90, 0.022 * S],
    [0, 0.022 * S]
  ];
  const rearCapGeo = bakeConvexEdgeHighlight(makeLatheProfile(rearCapPts, lodSeg(22, 12), null, 38));
  const rearCapMesh = markNamedPart(makeMesh('rear_control_endcap', rearCapGeo, matRubber));
  rearCapMesh.rotation.x = -Math.PI * 0.5;
  rearCapMesh.position.set(0, L.barrelCenterY, L.motorZRear + 0.004 * S);
  animGroup.add(rearCapMesh);
  rearCapGeo.dispose();

  const matRearDial = makeCanvasDecal('mat_bullhorn_rear_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E232B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    ctx2d.fillStyle = '#3B4452';
    for (let r = 1; r <= 3; r++) {
      const n = r * 8;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        ctx2d.beginPath();
        ctx2d.arc(cx + Math.cos(a) * r * 22, cy + Math.sin(a) * r * 22, 5.5, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TALK / SIREN', cx, h * 0.88, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.40, metalness: 0.20, clipCircle: true });
  mountSurfaceDecal('rear_mic_grille_decal', rearCapMesh, matRearDial, [L.rCap * 1.48, L.rCap * 1.48], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear Volume Knob + Power LED Jewel + Mode Switch
  const knobPts = [
    [0, 0], [0.015 * S, 0], [0.016 * S, 0.012 * S], [0.013 * S, 0.016 * S], [0, 0.016 * S]
  ];
  const knobGeo = makeLatheProfile(knobPts, 14, null, 35);
  const volKnob = markNamedPart(makeMesh('rear_volume_knob', knobGeo, matMetal));
  volKnob.rotation.x = -Math.PI * 0.5;
  volKnob.position.set(-0.026 * S, L.barrelCenterY - 0.024 * S, L.motorZRear - 0.014 * S);
  animGroup.add(volKnob);
  knobGeo.dispose();

  const ledBezelGeo = new THREE.TorusGeometry(0.009 * S, 0.0028 * S, 8, 14);
  const ledBezel = makeMesh('rear_power_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(0.026 * S, L.barrelCenterY + 0.022 * S, L.motorZRear - 0.018 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0075 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('rear_power_led', ledGeo, matEmissive, false));
  ledMesh.position.set(0.026 * S, L.barrelCenterY + 0.022 * S, L.motorZRear - 0.020 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.020 * S, 0.014 * S, 0.003 * S, 2, smooth));
  const modeSwitch = makeMesh('rear_siren_switch', switchGeo, matShell);
  modeSwitch.position.set(0.026 * S, L.barrelCenterY - 0.024 * S, L.motorZRear - 0.018 * S);
  animGroup.add(modeSwitch);
  switchGeo.dispose();

  // 5. Ergonomic Pistol Grip, Standing Footplate, Trigger Guard & Articulated Trigger (lever_pivot)
  const collarMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.036 * S, 0.088 * S, 0.008 * S, 2, smooth));
  const collarMount = makeMesh('grip_upper_saddle', collarMountGeo, matRubber);
  collarMount.position.set(0, L.gripTopY + 0.004 * S, L.gripCenterZ + 0.012 * S);
  animGroup.add(collarMount);
  collarMountGeo.dispose();

  const gripSpinePts = [
    [0, L.gripBaseH * 0.65, L.gripCenterZ - 0.026 * S],
    [0, L.gripTopY * 0.45, L.gripCenterZ - 0.012 * S],
    [0, L.gripTopY * 0.78, L.gripCenterZ + 0.002 * S],
    [0, L.gripTopY + 0.012 * S, L.gripCenterZ + 0.008 * S]
  ];
  const gripGeo = makeTaperedTube(
    gripSpinePts,
    [0.028 * S, 0.025 * S, 0.024 * S, 0.027 * S],
    10, lodSeg(16, 10),
    { profile: 'rect', aspect: 1.38, squareness: 0.45, normalHint: [0, 0, 1], capEnds: true }
  );
  const gripMesh = markNamedPart(makeMesh('megaphone_pistol_grip', gripGeo, matGrip));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  // Stable Flat-Bottomed Standing Base Footplate (y = 0)
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, L.gripBaseH, 0.118 * S, 0.007 * S, 2, smooth));
  const footMesh = markNamedPart(makeMesh('grip_standing_footplate', footGeo, matRubber));
  footMesh.position.set(0, L.gripBaseH * 0.5, L.gripCenterZ - 0.018 * S);
  animGroup.add(footMesh);
  footGeo.dispose();

  const lanyardLoop = makeMesh('grip_lanyard_ring', new THREE.TorusGeometry(0.013 * S, 0.0032 * S, 8, 14), matMetal);
  lanyardLoop.rotation.y = Math.PI * 0.5;
  lanyardLoop.position.set(0, L.gripBaseH + 0.006 * S, L.gripCenterZ - 0.072 * S);
  animGroup.add(lanyardLoop);

  // Trigger Guard Bow
  const guardPts = [
    [0, L.gripTopY - 0.004 * S, L.gripCenterZ + 0.056 * S],
    [0, L.gripTopY - 0.056 * S, L.gripCenterZ + 0.052 * S],
    [0, L.gripTopY - 0.072 * S, L.gripCenterZ + 0.024 * S],
    [0, L.gripTopY - 0.068 * S, L.gripCenterZ - 0.004 * S]
  ];
  const guardGeo = makeTaperedTube(guardPts, 0.0065 * S, 12, 10, { profile: 'strap', aspect: 1.8, normalHint: [1, 0, 0], capEnds: true });
  const guardMesh = markNamedPart(makeMesh('grip_trigger_guard', guardGeo, matRubber));
  animGroup.add(guardMesh);
  guardGeo.dispose();

  // Articulated Talk Trigger (lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.gripTopY - 0.008 * S, L.gripCenterZ + 0.028 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 26] },
    defaultOpenRatio: openAmount * 0.5
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', { rot: [openAmount * 0.34, 0, 0] });

  const trigShape = [
    [-0.006 * S, 0.004 * S],
    [0.010 * S, 0.004 * S],
    [0.014 * S, -0.024 * S],
    [0.006 * S, -0.048 * S],
    [-0.008 * S, -0.044 * S],
    [-0.004 * S, -0.020 * S]
  ];
  const trigGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(trigShape, 0.014 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const trigMesh = markNamedPart(makeMesh('grip_talk_trigger', trigGeo, matShell));
  leverOffset.add(trigMesh);
  trigGeo.dispose();

  // 6. Structure Knob 1: Asymmetric Right-Side Woven Shoulder Strap + D-Rings
  if (hasShoulderStrap) {
    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.016 * S, 0.020 * S, 0.004 * S, 2, smooth));
    const ringGeo = new THREE.TorusGeometry(0.011 * S, 0.0028 * S, 8, 14);
    const zFrontLug = L.motorZFront - 0.006 * S;
    const zRearLug = L.motorZRear + 0.032 * S;
    const xLug = -(L.rMotor + 0.004 * S);
    const yLug = L.barrelCenterY + 0.026 * S;

    for (const [li, lz] of [['front', zFrontLug], ['rear', zRearLug]]) {
      const lug = makeMesh(`strap_lug_${li}`, lugGeo, matMetal);
      lug.position.set(xLug, yLug, lz);
      animGroup.add(lug);

      const dr = makeMesh(`strap_ring_${li}`, ringGeo, matBrass);
      dr.rotation.y = Math.PI * 0.5;
      dr.position.set(xLug - 0.010 * S, yLug - 0.006 * S, lz);
      animGroup.add(dr);
    }
    lugGeo.dispose();
    ringGeo.dispose();

    const strapPts = [
      [xLug - 0.010 * S, yLug - 0.008 * S, zRearLug],
      [xLug - 0.044 * S, L.barrelCenterY - 0.055 * S, zRearLug - 0.028 * S],
      [xLug - 0.062 * S, L.gripBaseH + 0.065 * S, (zRearLug + zFrontLug) * 0.5],
      [xLug - 0.044 * S, L.barrelCenterY - 0.052 * S, zFrontLug + 0.022 * S],
      [xLug - 0.010 * S, yLug - 0.008 * S, zFrontLug]
    ];
    const strapGeo = makeTaperedTube(strapPts, 0.011 * S, 20, 8, {
      profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0], capEnds: true
    });
    const strapMesh = markNamedPart(makeMesh('megaphone_shoulder_strap', strapGeo, matStrap));
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.028 * S, 0.022 * S, 0.003 * S, 2, smooth));
    const buckle = makeMesh('strap_adjuster_buckle', buckleGeo, matMetal);
    buckle.position.set(xLug - 0.054 * S, L.barrelCenterY - 0.115 * S, zFrontLug - 0.032 * S);
    buckle.rotation.set(0.45, 0.12, 0.18);
    animGroup.add(buckle);
    buckleGeo.dispose();
  }

  // 7. Structure Knob 2: Asymmetric Left-Side Detachable Palm Handset & Coiled Cord
  if (hasDetachableMic) {
    const micX = L.rMotor + 0.026 * S;
    const micY = L.barrelCenterY - 0.004 * S;
    const micZ = L.motorZRear + L.motorLen * 0.52;

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.044 * S, 0.034 * S, 0.004 * S, 2, smooth));
    const cradle = makeMesh('mic_holster_clip', cradleGeo, matMetal);
    cradle.position.set(L.rMotor + 0.004 * S, micY, micZ);
    animGroup.add(cradle);
    cradleGeo.dispose();

    const micBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.088 * S, 0.056 * S, 0.009 * S, 2, smooth));
    const micBody = markNamedPart(makeMesh('detachable_palm_mic', micBodyGeo, matRubber));
    micBody.position.set(micX, micY, micZ);
    animGroup.add(micBody);
    micBodyGeo.dispose();

    const micGrilleGeo = makeRoundedBox(0.008 * S, 0.044 * S, 0.038 * S, 0.003 * S, 2, smooth);
    const micGrille = makeMesh('palm_mic_grille', micGrilleGeo, matMetal);
    micGrille.position.set(micX + 0.016 * S, micY + 0.012 * S, micZ);
    animGroup.add(micGrille);
    micGrilleGeo.dispose();

    const pttGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.030 * S, 0.012 * S, 0.003 * S, 2, smooth));
    const pttBtn = makeMesh('palm_mic_ptt_button', pttGeo, matShell);
    pttBtn.position.set(micX, micY - 0.006 * S, micZ + 0.028 * S);
    animGroup.add(pttBtn);
    pttGeo.dispose();

    // Helical Coiled Cord bridging rear strain-relief grommet to palm mic base
    const grommetGeo = makeRoundedBox(0.016 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, smooth);
    const grommet = makeMesh('mic_cord_grommet', grommetGeo, matMetal);
    grommet.position.set(0.028 * S, L.barrelCenterY - 0.044 * S, L.motorZRear - 0.008 * S);
    animGroup.add(grommet);
    grommetGeo.dispose();

    const coilPts = [];
    const p0 = [0.028 * S, L.barrelCenterY - 0.044 * S, L.motorZRear - 0.008 * S];
    const p1 = [micX, micY - 0.040 * S, micZ];
    const coilSegs = 28;
    const turns = 5.5;
    for (let i = 0; i <= coilSegs; i++) {
      const t = i / coilSegs;
      const env = Math.sin(t * Math.PI);
      const bx = p0[0] + (p1[0] - p0[0]) * t + 0.022 * S * env;
      const by = p0[1] + (p1[1] - p0[1]) * t - 0.068 * S * env;
      const bz = p0[2] + (p1[2] - p0[2]) * t - 0.018 * S * Math.sin(t * Math.PI * 1.5);
      const rCoil = 0.0075 * S * env;
      const a = t * turns * Math.PI * 2;
      coilPts.push([bx + Math.cos(a) * rCoil, by + Math.sin(a) * rCoil, bz + Math.cos(a + 1.2) * rCoil * 0.5]);
    }
    const cordGeo = makeTaperedTube(coilPts, 0.0042 * S, lodSeg(42, 24), 7, { profile: 'round', capEnds: true });
    const cordMesh = markNamedPart(makeMesh('mic_coiled_cord', cordGeo, matRubber));
    animGroup.add(cordMesh);
    cordGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.bayCenterY + 0.006 * S, L.bayCenterZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, lidThick, L.bayD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('muzzle_fx', animGroup, [0, L.barrelCenterY, L.hornZEnd + 0.015 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_trail']
  });
  addSocket('grip', animGroup, [0, L.gripTopY * 0.52, L.gripCenterZ - 0.008 * S], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider([motorMesh, bellMesh, rimMesh, bayMesh], {
    name: 'col_megaphone_horn',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([gripMesh, footMesh, guardMesh], {
    name: 'col_megaphone_grip',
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