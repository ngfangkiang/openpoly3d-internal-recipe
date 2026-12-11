// Asset: bank_vault_steel_door | Pack: modular_building_kit | OpenPoly3D V1.0 Recipe
// Archetype: modular_2m_kit (#12) | Rig: hinge_mechanism | Grid: 2.000m Locked

export const meta = {
  id: 'bank_vault_steel_door',
  name: 'Bank Vault Steel Door',
  pack: 'modular_building_kit',
  archetype: 'modular_2m_kit',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 2.0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.0,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['modular_2m_snap', 'openable_vault_door', 'rotary_wheel_lock', 'tiling_wall'],
  sceneTags: ['bank', 'vault', 'steel', 'door', 'security', 'modular', 'industrial', 'heist'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    snap_left: 'Left 2.0m modular wall snap edge',
    snap_right: 'Right 2.0m modular wall snap edge',
    interior_socket: 'Inside recessed vault vestibule for gold bullion or deposit crates',
    wall_mount: 'Upper vault lintel mount for security signage or alarm sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'reserve_brass', 'tactical_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.0,
      min: 2.6,
      max: 3.4,
      step: 0.2
    },
    hasSecurityBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wheelSpokeCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.2
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Reserve Vault',
      values: { colorway: 'brushed_steel', accentColor: '', wallHeight: 3.0, hasSecurityBeacon: true, wheelSpokeCount: 6, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Obsidian Bulkhead',
      values: { colorway: 'tactical_obsidian', accentColor: '', wallHeight: 2.6, hasSecurityBeacon: false, wheelSpokeCount: 4, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Brass Federal Vault',
      values: { colorway: 'reserve_brass', accentColor: '', wallHeight: 3.4, hasSecurityBeacon: true, wheelSpokeCount: 8, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Night Security Lockdown',
      values: { colorway: 'brushed_steel', accentColor: '#FF3B6B', wallHeight: 3.0, hasSecurityBeacon: true, wheelSpokeCount: 8, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Tall Brass Vault Open',
      values: { colorway: 'reserve_brass', accentColor: '#00E5FF', wallHeight: 3.2, hasSecurityBeacon: false, wheelSpokeCount: 6, openAmount: 0.5, nightMode: false }
    }
  },
  relatedAssets: [
    'bank_gold_bullion_pallet',
    'deposit_box_wall_unit',
    'security_laser_emitter',
    'armored_cash_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'reserve_brass', 'tactical_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallHeight = clamp(options.wallHeight, 2.6, 3.4, 3.0);
  const hasSecurityBeacon = options.hasSecurityBeacon !== undefined ? Boolean(options.hasSecurityBeacon) : true;
  const wheelSpokeCount = clampInt(options.wheelSpokeCount, 4, 8, 6);
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, wallHeight, hasSecurityBeacon, wheelSpokeCount, openAmount, nightMode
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
    brushed_steel:     { wall: '#7C8592', frame: '#3A424D', steel: '#B8C4D0', hardware: '#D8E0E8', brass: '#D4A24C', glow: '#00E5FF' },
    reserve_brass:     { wall: '#8B8376', frame: '#3D3832', steel: '#9BA6B2', hardware: '#D9A94E', brass: '#E6B84C', glow: '#FF9E2C' },
    tactical_obsidian: { wall: '#565E6A', frame: '#2B3038', steel: '#697484', hardware: '#A4B0BE', brass: '#C49342', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    wallW: 2.0,
    wallH: wallHeight,
    wallD: 0.42,
    dadoH: 0.36,
    corniceH: 0.20,
    doorOpeningW: 1.38,
    doorOpeningH: 1.98,
    doorCenterY: 1.06,
    rDoor: 0.62,
    doorThick: 0.14,
    hingeX: -0.73,
    hingeZ: 0.255,
    rWheel: 0.27,
    rDial: 0.088,
    rBolt: 0.028,
    hasSecurityBeacon,
    wheelSpokeCount
  });

  const matConcrete = makeMat('mat_vault_concrete', 'stone_mineral', {
    color: pal.wall, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone',
    weathering: roleProfile.weatheringPreset || 'subtle',
    aoYRange: [0, L.wallH]
  });
  const matFrame = makeMat('mat_vault_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.84,
    microTexture: true, microKind: 'metal',
    aoYRange: [0, L.wallH]
  });
  const matSteel = makeMat('mat_vault_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'panel_lines'
  });
  const matHardware = makeMat('mat_vault_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_vault_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_vault_glass', 'glass_clear', {
    color: '#A9E2F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_vault_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vault_concrete) matByName.mat_vault_concrete.color.set(p.wall);
    if (matByName.mat_vault_frame) matByName.mat_vault_frame.color.set(p.frame);
    if (matByName.mat_vault_steel) matByName.mat_vault_steel.color.set(p.steel);
    if (matByName.mat_vault_hardware) matByName.mat_vault_hardware.color.set(p.hardware);
    if (matByName.mat_vault_brass) matByName.mat_vault_brass.color.set(p.brass);
    if (matByName.mat_vault_emissive) {
      matByName.mat_vault_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_vault_emissive, gHex, 0.30);
      setNightEmissive(matByName.mat_vault_emissive, gHex, 1.55);
    }
  });

  const sidePierW = (L.wallW - L.doorOpeningW) * 0.5;
  const mainWallH = L.wallH - L.corniceH;
  const pierGeo = makeRoundedBox(sidePierW, mainWallH, L.wallD, 0.012, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const dadoGeo = bakeConvexEdgeHighlight(makeRoundedBox(sidePierW - 0.016, L.dadoH, L.wallD + 0.044, 0.012, 1, 2.5));
  const jamPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095, L.doorOpeningH + 0.08, L.wallD + 0.056, 0.012, 1, 2.5));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pierX = sgn * (L.wallW * 0.5 - sidePierW * 0.5);
    const pier = markNamedPart(makeMesh(`vault_wall_pier_${tag}`, pierGeo, matConcrete));
    pier.position.set(pierX, mainWallH * 0.5, 0);
    animGroup.add(pier);

    const dado = makeMesh(`vault_wall_dado_${tag}`, dadoGeo, matFrame);
    dado.position.set(pierX, L.dadoH * 0.5, 0);
    animGroup.add(dado);

    const jamb = makeMesh(`vault_frame_jamb_${tag}`, jamPostGeo, matFrame);
    jamb.position.set(sgn * (L.doorOpeningW * 0.5 + 0.048), (L.doorOpeningH + 0.08) * 0.5, 0);
    animGroup.add(jamb);
  }
  pierGeo.dispose(); dadoGeo.dispose(); jamPostGeo.dispose();

  const headerH = mainWallH - L.doorOpeningH;
  const headerGeo = makeRoundedBox(L.doorOpeningW, headerH, L.wallD, 0.010, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const headerMesh = markNamedPart(makeMesh('vault_wall_header', headerGeo, matConcrete));
  headerMesh.position.set(0, L.doorOpeningH + headerH * 0.5, 0);
  animGroup.add(headerMesh);
  headerGeo.dispose();

  const corniceGeo = makeRoundedBox(L.wallW, L.corniceH, L.wallD + 0.068, 0.014, { segments: 1, smoothness: 2.5, flatAxes: ['x'] });
  const corniceMesh = markNamedPart(makeMesh('vault_wall_cornice', corniceGeo, matFrame));
  corniceMesh.position.set(0, L.wallH - L.corniceH * 0.5, 0);
  animGroup.add(corniceMesh);
  corniceGeo.dispose();

  const lintelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorOpeningW + 0.19, 0.11, L.wallD + 0.064, 0.014, 1, 2.6));
  const lintelMesh = markNamedPart(makeMesh('vault_frame_lintel', lintelGeo, matFrame));
  lintelMesh.position.set(0, L.doorOpeningH + 0.055, 0);
  animGroup.add(lintelMesh);
  lintelGeo.dispose();

  const vestibuleGeo = makeRecessedPanel(L.doorOpeningW - 0.012, L.doorOpeningH - 0.008, L.wallD - 0.04, 0.08, 0.24, 0.012, { upAxis: '+z' });
  const vestibule = markNamedPart(makeMesh('vault_vestibule', vestibuleGeo, matFrame));
  vestibule.position.set(0, (L.doorOpeningH - 0.008) * 0.5 + 0.004, -0.02);
  vestibule.userData.aoOccluder = false;
  animGroup.add(vestibule);
  vestibuleGeo.dispose();

  const sillGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorOpeningW - 0.02, 0.052, L.wallD + 0.08, 0.010, 1, 2.5));
  const sillMesh = markNamedPart(makeMesh('vault_threshold_sill', sillGeo, matSteel));
  sillMesh.position.set(0, 0.026, 0.01);
  animGroup.add(sillMesh);
  sillGeo.dispose();

  const ringProfile = [];
  const rOuterRing = L.rDoor + 0.055;
  const rInnerRing = L.rDoor - 0.025;
  ringProfile.push([rInnerRing, -0.03], [rOuterRing, -0.03], [rOuterRing, 0.035], [rOuterRing - 0.018, 0.052], [rInnerRing + 0.012, 0.052], [rInnerRing, 0.032], [rInnerRing, -0.03]);
  const seatRingGeo = bakeConvexEdgeHighlight(makeLatheProfile(ringProfile, 28, null, 35));
  const seatRing = markNamedPart(makeMesh('vault_door_seat_ring', seatRingGeo, matSteel));
  seatRing.rotation.x = Math.PI * 0.5;
  seatRing.position.set(0, L.doorCenterY, L.wallD * 0.5 - 0.015);
  animGroup.add(seatRing);
  seatRingGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016, 8, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rx = Math.cos(ang) * (L.rDoor + 0.018);
    const ry = L.doorCenterY + Math.sin(ang) * (L.rDoor + 0.018);
    if (ry > 0.08 && ry < L.doorOpeningH - 0.04) {
      const rv = makeMesh(`vault_frame_rivet_${i + 1}`, rivetGeo, matHardware);
      rv.position.set(rx, ry, L.wallD * 0.5 + 0.036);
      animGroup.add(rv);
    }
  }

  const gussetPts = [[-0.08, -0.08], [0.08, -0.08], [0.08, 0.02], [0.02, 0.08], [-0.08, 0.08]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.032, 0.006, { axis: 'z', cornerRadius: 0.008, bevelSegments: 1 }));
  for (const [gi, gx, gy] of [[1, -0.66, 1.88], [2, 0.66, 1.88], [3, -0.66, 0.16], [4, 0.66, 0.16]]) {
    const gusset = makeMesh(`vault_corner_gusset_${gi}`, gussetGeo, matBrass);
    gusset.position.set(gx, gy, L.wallD * 0.5 + 0.022);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const hingePillarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.052, 0], [0.052, 0.05], [0.040, 0.065], [0.040, 1.48], [0.052, 1.495], [0.052, 1.54], [0, 1.54]
  ], 16, null, 35));
  const hingePillar = markNamedPart(makeMesh('vault_crane_hinge_pillar', hingePillarGeo, matFrame));
  hingePillar.position.set(L.hingeX, L.doorCenterY - 0.77, L.hingeZ);
  animGroup.add(hingePillar);
  hingePillarGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.09, 0.12, 0.012, 1, 2.5));
  for (const [bi, by] of [[1, L.doorCenterY - 0.56], [2, L.doorCenterY + 0.56]]) {
    const brk = makeMesh(`vault_hinge_mount_${bi}`, bracketGeo, matFrame);
    brk.position.set(L.hingeX, by, L.wallD * 0.5 + 0.025);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, 0, L.hingeZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOff = makeOffsetGroup(doorPivot, 'door_open_offset', { rot: [0, -openAmount * 1.48, 0] });

  const doorLocalX = -L.hingeX;
  const doorLocalZ = (L.wallD * 0.5 + 0.03) - L.hingeZ;

  const doorProfile = [
    [0, -0.075],
    [L.rDoor - 0.095, -0.075],
    [L.rDoor - 0.075, -0.050],
    [L.rDoor - 0.045, -0.050],
    [L.rDoor - 0.032, -0.015],
    [L.rDoor, -0.015],
    [L.rDoor, 0.048],
    [L.rDoor - 0.030, 0.072],
    [L.rDoor - 0.11, 0.072],
    [L.rDoor - 0.13, 0.052],
    [0.18, 0.052],
    [0.16, 0.078],
    [0, 0.078]
  ];
  const doorDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile(doorProfile, 32, null, 32));
  const doorDisc = markNamedPart(makeMesh('vault_door_disc', doorDiscGeo, matSteel));
  doorDisc.rotation.x = Math.PI * 0.5;
  doorDisc.position.set(doorLocalX, L.doorCenterY, doorLocalZ);
  doorOff.add(doorDisc);
  doorDiscGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rDoor - 0.125, 0.046],
    [L.rDoor - 0.075, 0.046],
    [L.rDoor - 0.075, 0.078],
    [L.rDoor - 0.125, 0.078],
    [L.rDoor - 0.125, 0.046]
  ], 28, null, 35));
  const doorBezel = makeMesh('vault_door_brass_bezel', bezelGeo, matBrass);
  doorBezel.rotation.x = Math.PI * 0.5;
  doorBezel.position.set(doorLocalX, L.doorCenterY, doorLocalZ);
  doorOff.add(doorBezel);
  bezelGeo.dispose();

  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorLocalX + 0.06, 0.088, 0.074, 0.014, 1, 2.5));
  const knuckleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.065], [0.056, -0.065], [0.056, 0.065], [0, 0.065]
  ], 14, null, 35));
  for (const [yi, yy] of [[1, L.doorCenterY - 0.36], [2, L.doorCenterY + 0.36]]) {
    const knuckle = makeMesh(`vault_hinge_knuckle_${yi}`, knuckleGeo, matBrass);
    knuckle.position.set(0, yy, 0);
    doorOff.add(knuckle);

    const arm = makeMesh(`vault_crane_yoke_${yi}`, yokeArmGeo, matFrame);
    arm.position.set(doorLocalX * 0.5, yy, 0.018);
    doorOff.add(arm);
  }
  yokeArmGeo.dispose(); knuckleGeo.dispose();

  const boltRetract = openAmount * 0.032;
  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.06], [L.rBolt, -0.06], [L.rBolt, 0.065], [L.rBolt * 0.72, 0.085], [0, 0.085]
  ], 12, null, 35));
  for (let i = 0; i < L.wheelSpokeCount; i++) {
    const ang = (i / L.wheelSpokeCount) * Math.PI * 2 + Math.PI / L.wheelSpokeCount;
    const radPos = L.rDoor - 0.025 - boltRetract;
    const bolt = makeMesh(`vault_locking_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(
      doorLocalX + Math.cos(ang) * radPos,
      L.doorCenterY + Math.sin(ang) * radPos,
      doorLocalZ - 0.012
    );
    bolt.rotation.z = ang - Math.PI * 0.5;
    doorOff.add(bolt);
  }
  boltGeo.dispose();

  const wheelPivot = markNamedPart(mountPivotAtLocal('vault_wheel_pivot', doorOff, [doorLocalX, L.doorCenterY, doorLocalZ + 0.105], {
    role: 'wheel_lock',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    defaultOpenRatio: openAmount
  }));
  const wheelOff = makeOffsetGroup(wheelPivot, 'vault_wheel_offset', { rot: [0, 0, openAmount * Math.PI * 1.25] });

  const hubGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045], [0.068, -0.045], [0.068, 0.035], [0.048, 0.055], [0, 0.055]
  ], 16, null, 35));
  const wheelHub = markNamedPart(makeMesh('vault_wheel_hub', hubGeo, matBrass));
  wheelHub.rotation.x = Math.PI * 0.5;
  wheelOff.add(wheelHub);
  hubGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rWheel, 0.024, 10, 24);
  const wheelRim = markNamedPart(makeMesh('vault_wheel_rim', rimGeo, matHardware));
  wheelRim.position.set(0, 0, 0.026);
  wheelOff.add(wheelRim);
  rimGeo.dispose();

  const spokeGeo = makeLatheProfile([
    [0, 0.04], [0.016, 0.04], [0.013, L.rWheel + 0.048], [0, L.rWheel + 0.048]
  ], 10, null, 35);
  const knobGeo = new THREE.SphereGeometry(0.024, 10, 8);
  for (let i = 0; i < L.wheelSpokeCount; i++) {
    const ang = (i / L.wheelSpokeCount) * Math.PI * 2;
    const spoke = makeMesh(`vault_wheel_spoke_${i + 1}`, spokeGeo, matHardware);
    spoke.rotation.z = ang - Math.PI * 0.5;
    spoke.position.set(0, 0, 0.022);
    wheelOff.add(spoke);

    const knob = makeMesh(`vault_wheel_knob_${i + 1}`, knobGeo, matBrass);
    knob.position.set(Math.cos(ang) * (L.rWheel + 0.052), Math.sin(ang) * (L.rWheel + 0.052), 0.022);
    wheelOff.add(knob);
  }
  spokeGeo.dispose(); knobGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.018], [L.rDial, -0.018], [L.rDial, 0.022], [L.rDial * 0.86, 0.032], [0, 0.032]
  ], 20, null, 35));
  const dialMesh = markNamedPart(makeMesh('vault_combo_dial', dialGeo, matFrame));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(doorLocalX + 0.34, L.doorCenterY + 0.24, doorLocalZ + 0.068);
  doorOff.add(dialMesh);
  dialGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_vault_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#1D222B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let t = 0; t < 20; t++) {
      const a = (t / 20) * Math.PI * 2 - Math.PI * 0.5;
      const inner = t % 5 === 0 ? rad * 0.70 : rad * 0.80;
      ctx2d.strokeStyle = t % 5 === 0 ? '#FFFFFF' : '#9AA4B2';
      ctx2d.lineWidth = t % 5 === 0 ? 4 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.92, cy + Math.sin(a) * rad * 0.92);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.86);
    ctx2d.lineTo(cx - 8, cy - rad * 0.62);
    ctx2d.lineTo(cx + 8, cy - rad * 0.62);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#D8E0E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.26, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.30 });
  mountSurfaceDecal('vault_combo_dial_face', dialMesh, matDialDecal, [L.rDial * 1.48, L.rDial * 1.48], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045, parent: doorOff
  });

  const matHeaderSign = makeCanvasDecal('mat_vault_header_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 48px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VAULT 01  //  RESERVE', w * 0.5, h * 0.52, w - 48);
  }, { width: 512, height: 128, roughness: 0.34, metalness: 0.35 });
  mountSurfaceDecal('vault_header_nameplate', headerMesh, matHeaderSign, [0.88, 0.20], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: animGroup
  });

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, mainWallH - 0.16, 0.065, 0.012, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const rib = makeMesh(`vault_rear_rib_${sgn > 0 ? 'l' : 'r'}`, rearRibGeo, matFrame);
    rib.position.set(sgn * 0.82, mainWallH * 0.5, -L.wallD * 0.5 - 0.025);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  const conduitGeo = makeLatheProfile([
    [0, -0.92], [0.024, -0.92], [0.024, 0.92], [0, 0.92]
  ], 10, null, 35);
  const rearConduit = makeMesh('vault_rear_conduit', conduitGeo, matSteel);
  rearConduit.rotation.z = Math.PI * 0.5;
  rearConduit.position.set(0, L.doorOpeningH + 0.18, -L.wallD * 0.5 - 0.036);
  animGroup.add(rearConduit);
  conduitGeo.dispose();

  const clampGeo = makeRoundedBox(0.042, 0.072, 0.056, 0.008, 1, 2.5);
  for (const [ci, cx] of [[1, -0.62], [2, 0.0], [3, 0.62]]) {
    const cl = makeMesh(`vault_conduit_clamp_${ci}`, clampGeo, matBrass);
    cl.position.set(cx, L.doorOpeningH + 0.18, -L.wallD * 0.5 - 0.028);
    animGroup.add(cl);
  }
  clampGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10, 0.055, 0.08, 0.010, 1, 2.5));
  for (const [li, lx] of [[1, -0.72], [2, 0.72]]) {
    const lug = makeMesh(`vault_top_lift_lug_${li}`, lugGeo, matSteel);
    lug.position.set(lx, L.wallH + 0.022, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  if (L.hasSecurityBeacon) {
    const keypadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15, 0.24, 0.068, 0.012, 1, 2.5));
    const keypad = markNamedPart(makeMesh('vault_security_keypad', keypadGeo, matFrame));
    keypad.position.set(0.84, 1.32, L.wallD * 0.5 + 0.024);
    animGroup.add(keypad);
    keypadGeo.dispose();

    const matKeypadDecal = makeCanvasDecal('mat_vault_keypad_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#0D3B4C';
      ctx2d.fillRect(14, 14, w - 28, 44);
      ctx2d.fillStyle = '#00E5FF';
      ctx2d.font = 'bold 20px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('LOCKED', w * 0.5, 36, w - 36);
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 3; c++) {
          ctx2d.fillStyle = (r === 3 && c === 2) ? '#3FB950' : '#4C566A';
          ctx2d.fillRect(16 + c * 34, 72 + r * 36, 26, 26);
        }
      }
    }, { width: 128, height: 224, roughness: 0.22, metalness: 0.15 });
    mountSurfaceDecal('vault_keypad_face', keypad, matKeypadDecal, [0.115, 0.185], {
      face: '+z', offsetUV: [0, 0], surfaceOffset: 0.0045, parent: animGroup
    });

    const kpLed = makeMesh('vault_keypad_led', new THREE.SphereGeometry(0.014, 8, 6), matEmissive, false);
    kpLed.position.set(0.84, 1.46, L.wallD * 0.5 + 0.056);
    animGroup.add(kpLed);

    const beaconBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.068, 0], [0.068, 0.032], [0.052, 0.048], [0, 0.048]
    ], 16, null, 35));
    const beaconBase = markNamedPart(makeMesh('vault_alarm_beacon_base', beaconBaseGeo, matFrame));
    beaconBase.position.set(0.74, L.doorOpeningH + 0.11, L.wallD * 0.5 + 0.045);
    beaconBase.rotation.x = Math.PI * 0.5;
    animGroup.add(beaconBase);
    beaconBaseGeo.dispose();

    const beaconCore = makeMesh('vault_alarm_beacon_core', new THREE.CylinderGeometry(0.024, 0.028, 0.065, 10), matEmissive, false);
    beaconCore.rotation.x = Math.PI * 0.5;
    beaconCore.position.set(0.74, L.doorOpeningH + 0.11, L.wallD * 0.5 + 0.095);
    animGroup.add(beaconCore);

    const beaconDomeGeo = makeLatheProfile([
      [0.046, 0], [0.046, 0.055], [0.036, 0.088], [0.018, 0.105], [0, 0.11]
    ], 14, null, 35);
    const beaconDome = makeMesh('vault_alarm_beacon_glass', beaconDomeGeo, matGlass, false);
    beaconDome.rotation.x = Math.PI * 0.5;
    beaconDome.position.set(0.74, L.doorOpeningH + 0.11, L.wallD * 0.5 + 0.082);
    animGroup.add(beaconDome);
    beaconDomeGeo.dispose();

    const statusBar = makeMesh('vault_status_strip', makeRoundedBox(0.38, 0.026, 0.024, 0.006, 1, 2.5), matEmissive, false);
    statusBar.position.set(0, L.doorOpeningH + 0.055, L.wallD * 0.5 + 0.042);
    animGroup.add(statusBar);
  }
  rivetGeo.dispose();

  addSocket('snap_left', animGroup, [-1.0, 0, 0], [0, -Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('snap_right', animGroup, [1.0, 0, 0], [0, Math.PI * 0.5, 0], { accepts: ['modular_wall'] });
  addSocket('interior_socket', animGroup, [0, 0.06, -0.06], [0, 0, 0], { accepts: ['pickup', 'prop_small', 'vfx_status'] });
  addSocket('wall_mount', animGroup, [0, L.doorOpeningH + 0.32, L.wallD * 0.5 + 0.02], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

  addAutoCollider([headerMesh, corniceMesh, vestibule], {
    name: 'col_vault_wall',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider(doorDisc, {
    name: 'col_vault_door',
    type: 'box',
    parentNode: doorOff,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'locked',
    rigMetrics: {}
  });
}