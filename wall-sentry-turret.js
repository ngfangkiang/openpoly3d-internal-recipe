// Asset: wall_sentry_turret | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: wall-back

export const meta = {
  id: 'wall_sentry_turret',
  name: 'Wall Sentry Turret',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'turret_aim', 'barrel_recoil', 'night_beacon'],
  sceneTags: ['turret', 'sentry', 'wall', 'defense', 'scifi', 'security', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Forward muzzle origin on recoiling barrel assembly for muzzle flash VFX',
    port_a: 'Side wall-mount conduit flange for armored power cable attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'tactical_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 2,
      step: 1
    },
    hasSensorPod: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    recoilPreview: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Twin Sentry',
      values: { colorway: 'orbital_white', accentColor: '', barrelCount: 2, hasSensorPod: true, recoilPreview: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Turret',
      values: { colorway: 'tactical_slate', accentColor: '', barrelCount: 1, hasSensorPod: false, recoilPreview: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Heavy Hazard Defense',
      values: { colorway: 'hazard_amber', accentColor: '', barrelCount: 2, hasSensorPod: true, recoilPreview: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Active Lockdown',
      values: { colorway: 'tactical_slate', accentColor: '#00E5FF', barrelCount: 2, hasSensorPod: true, recoilPreview: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Railgun Sniper Sentry',
      values: { colorway: 'hazard_amber', accentColor: '#FF3B6B', barrelCount: 1, hasSensorPod: true, recoilPreview: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceiling_security_camera',
    'wall_power_junction_box',
    'corridor_blast_door',
    'portable_ammo_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'tactical_slate', 'hazard_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelCount = clampInt(options.barrelCount, 1, 2, 2);
  const hasSensorPod = options.hasSensorPod !== undefined ? Boolean(options.hasSensorPod) : true;
  const recoilPreview = clamp(options.recoilPreview, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, barrelCount, hasSensorPod, recoilPreview, nightMode, scale: S });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white: { armor: '#DCE4EC', frame: '#3A414A', metal: '#B8C4D0', rubber: '#252932', lens: '#6EC8F5', glow: '#00E5FF' },
    tactical_slate: { armor: '#4B5563', frame: '#2B313A', metal: '#9AA6B5', rubber: '#1F232B', lens: '#FF6B7A', glow: '#FF3B6B' },
    hazard_amber: { armor: '#D99B26', frame: '#353B45', metal: '#BCC6D1', rubber: '#22262E', lens: '#7CD4FF', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    smoothness: roleProfile.smoothness || 2.45,
    plateW: 0.68 * S,
    plateH: 0.72 * S,
    plateD: 0.068 * S,
    gasketD: 0.022 * S,
    armY: -0.14 * S,
    turretZ: 0.56 * S,
    slewY: -0.04 * S,
    rSlew: 0.20 * S,
    trunnionH: 0.24 * S,
    cradleInnerHalfW: 0.155 * S,
    cheekThick: 0.056 * S,
    receiverW: 0.285 * S,
    receiverH: 0.22 * S,
    receiverD: 0.42 * S,
    recoilBaseZ: 0.18 * S,
    recoilStroke: 0.11 * S,
    barrelLen: barrelCount === 1 ? 0.64 * S : 0.54 * S,
    rBarrel: barrelCount === 1 ? 0.052 * S : 0.036 * S,
    barrelSepX: 0.072 * S,
    muzzleLocalZ: (barrelCount === 1 ? 0.64 * S : 0.54 * S) + 0.095 * S,
    rLens: 0.056 * S,
    rBolt: 0.024 * S
  });

  const matArmor = makeMat('mat_sentry_armor', 'primary_surface', {
    color: pal.armor,
    roughness: 0.42,
    metalness: 0.22,
    hdrMetalness: 0.48,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matFrame = makeMat('mat_sentry_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.56,
    metalness: 0.36,
    hdrMetalness: 0.64,
    microKind: 'metal',
    weathering: roleProfile.weatheringPreset
  });
  const matMetal = makeMat('mat_sentry_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.90
  });
  const matSlew = makeMat('mat_sentry_slew', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88,
    aoAxis: 'radial_y'
  });
  const matRubber = makeMat('mat_sentry_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matLens = makeMat('mat_sentry_lens', 'glass_clear', {
    color: pal.lens,
    roughness: 0.10,
    metalness: 0.22,
    transparent: true,
    opacity: 0.78,
    depthWrite: false
  });
  const matGlow = makeMat('mat_sentry_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.65 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sentry_armor) matByName.mat_sentry_armor.color.set(p.armor);
    if (matByName.mat_sentry_frame) matByName.mat_sentry_frame.color.set(p.frame);
    if (matByName.mat_sentry_metal) matByName.mat_sentry_metal.color.set(p.metal);
    if (matByName.mat_sentry_slew) matByName.mat_sentry_slew.color.set(p.metal);
    if (matByName.mat_sentry_rubber) matByName.mat_sentry_rubber.color.set(p.rubber);
    if (matByName.mat_sentry_lens) matByName.mat_sentry_lens.color.set(p.lens);
    if (matByName.mat_sentry_glow) {
      matByName.mat_sentry_glow.color.set(gHex);
      setDayEmissive(matByName.mat_sentry_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_sentry_glow, gHex, 1.65);
    }
  });

  // --- Wall Mounting Assembly (Static on animGroup, rear flush at z = 0) ---
  const wallGasketGeo = makeRoundedBox(L.plateW + 0.04 * S, L.plateH + 0.04 * S, L.gasketD, 0.012 * S, 2, L.smoothness);
  const wallGasket = markNamedPart(makeMesh('sentry_wall_gasket', wallGasketGeo, matRubber));
  wallGasket.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(wallGasket);
  wallGasketGeo.dispose();

  const hw = L.plateW * 0.5;
  const hh = L.plateH * 0.5;
  const cut = 0.11 * S;
  const platePts = [
    [-hw + cut, hh], [hw - cut, hh], [hw, hh - cut], [hw, -hh + cut],
    [hw - cut, -hh], [-hw + cut, -hh], [-hw, -hh + cut], [-hw, hh - cut]
  ];
  const plateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(platePts, L.plateD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const wallPlate = markNamedPart(makeMesh('sentry_wall_plate', plateGeo, matFrame));
  wallPlate.position.set(0, 0, L.gasketD + L.plateD * 0.5 - 0.008 * S);
  animGroup.add(wallPlate);
  plateGeo.dispose();

  const bezelGeo = makeRecessedPanel(L.plateW * 0.68, L.plateH * 0.68, 0.048 * S, 0.048 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const wallBezel = markNamedPart(makeMesh('sentry_wall_bezel', bezelGeo, matArmor));
  wallBezel.position.set(0, 0, L.gasketD + L.plateD + 0.014 * S);
  animGroup.add(wallBezel);
  bezelGeo.dispose();

  const hexBoltGeo = makeLatheProfile([
    [0, 0], [L.rBolt * 1.25, 0], [L.rBolt * 1.25, 0.016 * S],
    [L.rBolt * 0.92, 0.016 * S], [L.rBolt * 0.85, 0.036 * S], [0, 0.036 * S]
  ], 6);
  hexBoltGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bolt = makeMesh(`sentry_wall_bolt_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, hexBoltGeo, matMetal);
      bolt.position.set(sx * (hw - 0.088 * S), sy * (hh - 0.088 * S), L.gasketD + L.plateD - 0.012 * S);
      animGroup.add(bolt);
    }
  }
  hexBoltGeo.dispose();

  const junctionBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.09 * S, 0.016 * S, 2, L.smoothness));
  const junctionBox = markNamedPart(makeMesh('sentry_power_junction', junctionBoxGeo, matFrame));
  junctionBox.position.set(-hw + 0.06 * S, -0.06 * S, L.gasketD + L.plateD + 0.022 * S);
  animGroup.add(junctionBox);
  junctionBoxGeo.dispose();

  const portFlangeGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.022 * S], [0.042 * S, 0.022 * S], [0.042 * S, 0.075 * S], [0, 0.075 * S]
  ], 12);
  const portFlange = makeMesh('sentry_conduit_flange', portFlangeGeo, matMetal);
  portFlange.rotation.z = Math.PI * 0.5;
  portFlange.position.set(-hw + 0.01 * S, -0.06 * S, L.gasketD + L.plateD + 0.022 * S);
  animGroup.add(portFlange);
  portFlangeGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-hw + 0.08 * S, -0.11 * S, L.gasketD + L.plateD + 0.03 * S],
    [-0.22 * S, -0.22 * S, 0.24 * S],
    [-0.14 * S, L.armY - 0.02 * S, 0.42 * S],
    [-0.08 * S, L.armY + 0.01 * S, L.turretZ - 0.04 * S]
  ], [0.022 * S, 0.020 * S, 0.020 * S, 0.022 * S], 16, 8, { profile: 'round' });
  animGroup.add(makeMesh('sentry_power_cable', cableGeo, matRubber));
  cableGeo.dispose();

  // Cantilever Arm + Twin Structural Struts + Slew Pedestal
  const armLen = L.turretZ - 0.05 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.13 * S, armLen, 0.024 * S, 2, L.smoothness));
  const armMesh = markNamedPart(makeMesh('sentry_cantilever_arm', armGeo, matFrame));
  armMesh.position.set(0, L.armY, 0.05 * S + armLen * 0.5);
  animGroup.add(armMesh);
  armGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    makeStrutBetween(
      `sentry_upper_strut_${tag}`,
      [sx * 0.14 * S, 0.19 * S, L.gasketD + L.plateD],
      [sx * 0.105 * S, L.armY + 0.035 * S, L.turretZ - 0.14 * S],
      [0.028 * S, 0.024 * S],
      matMetal,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
    makeStrutBetween(
      `sentry_lower_strut_${tag}`,
      [sx * 0.13 * S, -0.27 * S, L.gasketD + L.plateD],
      [sx * 0.095 * S, L.armY - 0.035 * S, L.turretZ - 0.08 * S],
      [0.024 * S, 0.022 * S],
      matFrame,
      { embed: 0.022 * S, radialSeg: 10, parent: animGroup }
    );
  }

  const pedGeo = makeLatheProfile([
    [0, -0.075 * S], [L.rSlew * 0.88, -0.075 * S], [L.rSlew * 1.06, -0.055 * S],
    [L.rSlew * 1.06, -0.012 * S], [L.rSlew * 0.96, 0.008 * S], [0, 0.008 * S]
  ], 18);
  const pedestal = markNamedPart(makeMesh('sentry_slew_pedestal', pedGeo, matFrame));
  pedestal.position.set(0, L.slewY, L.turretZ);
  animGroup.add(pedestal);
  pedGeo.dispose();

  const wallStatusGeo = makeRoundedBox(0.14 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const wallStatus = makeMesh('sentry_wall_status_bar', wallStatusGeo, matGlow, false);
  wallStatus.position.set(0, 0.26 * S, L.gasketD + L.plateD + 0.036 * S);
  animGroup.add(wallStatus);
  wallStatusGeo.dispose();

  // --- Yaw Turntable Hierarchy (turret_yaw_pivot) ---
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, L.turretZ], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 85] }
  }));

  const turntableGeo = makeLatheProfile([
    [0, -0.01 * S], [L.rSlew * 0.96, -0.01 * S], [L.rSlew * 1.02, 0.012 * S],
    [L.rSlew * 1.02, 0.048 * S], [L.rSlew * 0.92, 0.068 * S], [0, 0.068 * S]
  ], 18);
  turretYawPivot.add(markNamedPart(makeMesh('sentry_turntable_ring', turntableGeo, matSlew)));
  turntableGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cradleInnerHalfW * 2 + L.cheekThick * 2, 0.058 * S, 0.34 * S, 0.016 * S, 2, L.smoothness));
  const deckMesh = makeMesh('sentry_cradle_deck', deckGeo, matArmor);
  deckMesh.position.set(0, 0.082 * S, -0.015 * S);
  turretYawPivot.add(deckMesh);
  deckGeo.dispose();

  const cheekPts = [
    [-0.14 * S, 0.05 * S], [0.13 * S, 0.05 * S], [0.095 * S, L.trunnionH + 0.055 * S],
    [-0.085 * S, L.trunnionH + 0.055 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, L.cheekThick, 0.012 * S, {
    axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 2
  }));
  const capGeo = makeLatheProfile([
    [0, -0.012 * S], [0.064 * S, -0.012 * S], [0.064 * S, 0.022 * S], [0.042 * S, 0.032 * S], [0, 0.032 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const cheek = markNamedPart(makeMesh(`sentry_trunnion_cheek_${tag}`, cheekGeo, matArmor));
    cheek.position.set(sx * (L.cradleInnerHalfW + L.cheekThick * 0.5), 0, 0);
    turretYawPivot.add(cheek);

    const cap = makeMesh(`sentry_trunnion_cap_${tag}`, capGeo, matMetal);
    cap.rotation.z = -sx * Math.PI * 0.5;
    cap.position.set(sx * (L.cradleInnerHalfW + L.cheekThick), L.trunnionH, 0);
    turretYawPivot.add(cap);
  }
  cheekGeo.dispose();
  capGeo.dispose();

  const drumGeo = makeLatheProfile([
    [0, -0.10 * S], [0.072 * S, -0.10 * S], [0.082 * S, -0.082 * S],
    [0.082 * S, 0.082 * S], [0.072 * S, 0.10 * S], [0, 0.10 * S]
  ], 14);
  drumGeo.rotateZ(Math.PI * 0.5);
  const ammoDrum = markNamedPart(makeMesh('sentry_capacitor_drum', drumGeo, matFrame));
  ammoDrum.position.set(0, 0.145 * S, -0.145 * S);
  turretYawPivot.add(ammoDrum);
  drumGeo.dispose();

  const rearCellGlow = makeMesh('sentry_capacitor_glow', makeRoundedBox(0.11 * S, 0.028 * S, 0.022 * S, 0.006 * S, 1, 2.5), matGlow, false);
  rearCellGlow.position.set(0, 0.145 * S, -0.225 * S);
  turretYawPivot.add(rearCellGlow);

  // Asymmetric Side Optical Sensor Pod (+X cheek)
  if (hasSensorPod) {
    const podX = L.cradleInnerHalfW + L.cheekThick + 0.082 * S;
    const podY = L.trunnionH + 0.025 * S;
    const podBridge = makeMesh('sentry_pod_bridge', makeRoundedBox(0.06 * S, 0.08 * S, 0.10 * S, 0.012 * S, 1, 2.5), matFrame);
    podBridge.position.set(L.cradleInnerHalfW + L.cheekThick + 0.012 * S, podY, 0.01 * S);
    turretYawPivot.add(podBridge);

    const podHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.15 * S, 0.22 * S, 0.024 * S, 2, L.smoothness));
    const podHousing = markNamedPart(makeMesh('sentry_sensor_pod', podHousingGeo, matFrame));
    podHousing.position.set(podX, podY, 0.02 * S);
    turretYawPivot.add(podHousing);
    podHousingGeo.dispose();

    const podBezelGeo = makeRecessedPanel(0.115 * S, 0.115 * S, 0.036 * S, 0.018 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
    const podBezel = makeMesh('sentry_sensor_bezel', podBezelGeo, matMetal);
    podBezel.position.set(podX, podY, 0.132 * S);
    turretYawPivot.add(podBezel);
    podBezelGeo.dispose();

    const lensCore = makeMesh('sentry_sensor_iris', new THREE.SphereGeometry(L.rLens * 0.62, 12, 10), matGlow, false);
    lensCore.position.set(podX, podY, 0.132 * S);
    turretYawPivot.add(lensCore);

    const lensDome = makeMesh('sentry_sensor_lens', new THREE.SphereGeometry(L.rLens, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), matLens, false);
    lensDome.rotation.x = Math.PI * 0.5;
    lensDome.position.set(podX, podY, 0.136 * S);
    turretYawPivot.add(lensDome);

    const antGeo = makeTaperedTube([
      [podX + 0.02 * S, podY + 0.065 * S, -0.04 * S],
      [podX + 0.028 * S, podY + 0.19 * S, -0.06 * S],
      [podX + 0.032 * S, podY + 0.30 * S, -0.075 * S]
    ], [0.012 * S, 0.008 * S, 0.004 * S], 10, 6);
    turretYawPivot.add(makeMesh('sentry_comms_antenna', antGeo, matMetal));
    antGeo.dispose();
  }

  // --- Pitch Cradle & Armored Receiver (barrel_pitch_pivot) ---
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionH, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 25] }
  }));

  const receiverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW, L.receiverH, L.receiverD, 0.028 * S, 2, L.smoothness, 0.94));
  const receiverMesh = markNamedPart(makeMesh('sentry_breech_receiver', receiverGeo, matArmor));
  receiverMesh.position.set(0, 0.012 * S, 0.01 * S);
  barrelPitchPivot.add(receiverMesh);
  receiverGeo.dispose();

  const shroudGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.82, 0.056 * S, L.receiverD * 0.78, 0.016 * S, 2, L.smoothness, 0.90));
  const topShroud = markNamedPart(makeMesh('sentry_top_shroud', shroudGeo, matFrame));
  topShroud.position.set(0, L.receiverH * 0.5 + 0.032 * S, -0.01 * S);
  barrelPitchPivot.add(topShroud);
  shroudGeo.dispose();

  const matTopDecal = makeCanvasDecal('mat_sentry_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, 0);
      ctx2d.lineTo(i * 44 + 20, 0);
      ctx2d.lineTo(i * 44 - 16, 42);
      ctx2d.lineTo(i * 44 - 36, 42);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SENTRY-04', w * 0.5, h * 0.72, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.20 });
  mountSurfaceDecal('sentry_top_stencil', topShroud, matTopDecal, [0.18 * S, 0.095 * S], {
    face: '+y', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: barrelPitchPivot
  });

  const matGaugeDecal = makeCanvasDecal('mat_sentry_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.28, Math.PI * 0.75, Math.PI * 1.85);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('OK', w * 0.5, h * 0.56, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('sentry_side_gauge', receiverMesh, matGaugeDecal, [0.11 * S, 0.11 * S], {
    face: '-x', shape: 'circle', offsetUV: [0.02 * S, 0.01 * S], surfaceOffset: 0.005 * S, parent: barrelPitchPivot
  });

  const finGeo = makeRoundedBox(L.receiverW * 0.72, 0.018 * S, 0.044 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`sentry_rear_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(0, -0.052 * S + i * 0.040 * S, -L.receiverD * 0.5 - 0.012 * S);
    barrelPitchPivot.add(fin);
  }
  finGeo.dispose();

  const noseCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.receiverW * 0.86, L.receiverH * 0.76, 0.095 * S, 0.018 * S, 2, L.smoothness));
  const noseCollar = makeMesh('sentry_barrel_collar', noseCollarGeo, matFrame);
  noseCollar.position.set(0, 0.006 * S, L.receiverD * 0.5 + 0.028 * S);
  barrelPitchPivot.add(noseCollar);
  noseCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', barrelPitchPivot, [0, L.receiverH * 0.5 + 0.062 * S, 0.08 * S], {
    role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
  }));
  const coreBase = makeMesh('sentry_core_bezel', makeLatheProfile([[0, -0.01 * S], [0.042 * S, -0.01 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]], 12), matMetal);
  const coreLens = makeMesh('sentry_status_core', new THREE.SphereGeometry(0.030 * S, 12, 8), matGlow, false);
  coreLens.position.set(0, 0.022 * S, 0);
  corePivot.add(coreBase, coreLens);

  // --- Prismatic Recoil Assembly (recoil_pivot -> recoil_offset) ---
  const recoilPivot = markNamedPart(mountPivotAtLocal('recoil_pivot', barrelPitchPivot, [0, 0.005 * S, L.recoilBaseZ], {
    role: 'barrel_recoil',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [-L.recoilStroke, 0] }
  }));
  const recoilOffset = makeOffsetGroup(recoilPivot, 'recoil_offset', {
    rot: [0, 0, 0],
    pos: [0, 0, -recoilPreview * L.recoilStroke]
  });

  const barrelLatheGeo = makeLatheProfile([
    [0, 0], [L.rBarrel * 1.25, 0], [L.rBarrel * 1.25, 0.12 * S],
    [L.rBarrel * 1.04, 0.14 * S], [L.rBarrel * 0.92, L.barrelLen],
    [L.rBarrel * 1.18, L.barrelLen + 0.012 * S], [L.rBarrel * 1.18, L.barrelLen + 0.085 * S],
    [L.rBarrel * 0.82, L.barrelLen + 0.095 * S], [0, L.barrelLen + 0.095 * S]
  ], 14);
  barrelLatheGeo.rotateX(Math.PI * 0.5);

  const jacketGeo = makeLatheProfile([
    [0, 0.13 * S], [L.rBarrel * 1.38, 0.13 * S], [L.rBarrel * 1.38, 0.34 * S], [0, 0.34 * S]
  ], 12);
  jacketGeo.rotateX(Math.PI * 0.5);

  const barrelOffsetsX = barrelCount === 2 ? [-L.barrelSepX, L.barrelSepX] : [0];
  for (const [bIdx, bx] of barrelOffsetsX.entries()) {
    const suffix = barrelCount === 2 ? (bIdx === 0 ? 'r' : 'l') : 'main';
    const bMesh = markNamedPart(makeMesh(`sentry_barrel_${suffix}`, barrelLatheGeo, matMetal));
    bMesh.position.set(bx, 0, 0);
    recoilOffset.add(bMesh);

    const jMesh = makeMesh(`sentry_cooling_jacket_${suffix}`, jacketGeo, matFrame);
    jMesh.position.set(bx, 0, 0);
    recoilOffset.add(jMesh);

    const muzzleRing = makeMesh(`sentry_muzzle_glow_${suffix}`, new THREE.TorusGeometry(L.rBarrel * 1.02, 0.008 * S, 6, 14), matGlow, false);
    muzzleRing.position.set(bx, 0, L.barrelLen + 0.048 * S);
    recoilOffset.add(muzzleRing);
  }
  barrelLatheGeo.dispose();
  jacketGeo.dispose();

  if (barrelCount === 2) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.barrelSepX * 2 + 0.095 * S, 0.068 * S, 0.055 * S, 0.012 * S, 1, 2.5));
    const barrelClamp = makeMesh('sentry_twin_barrel_clamp', clampGeo, matArmor);
    barrelClamp.position.set(0, 0, 0.36 * S);
    recoilOffset.add(barrelClamp);
    clampGeo.dispose();
  } else {
    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, L.barrelLen * 0.82, 0.006 * S, 1, 2.5));
    for (const sy of [-1, 1]) {
      const rail = makeMesh(`sentry_rail_guide_${sy > 0 ? 'top' : 'bot'}`, railGeo, matArmor);
      rail.position.set(0, sy * (L.rBarrel * 1.48), L.barrelLen * 0.52);
      recoilOffset.add(rail);
    }
    railGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  addSocket('turret_muzzle', recoilOffset, [0, 0, L.muzzleLocalZ], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('port_a', animGroup, [-hw - 0.065 * S, -0.06 * S, L.gasketD + L.plateD + 0.022 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([wallGasket, wallPlate, armMesh, pedestal], {
    name: 'col_sentry_wall_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([deckMesh, receiverMesh, topShroud], {
    name: 'col_sentry_turret_head',
    type: 'box',
    parentNode: turretYawPivot,
    layer: 'mechanism'
  });
  addAutoCollider(recoilOffset, {
    name: 'col_sentry_barrel',
    type: 'capsule',
    axis: 'z',
    parentNode: recoilOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}