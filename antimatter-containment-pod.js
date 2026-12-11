// Asset: antimatter_containment_pod | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
export const meta = {
  id: 'antimatter_containment_pod',
  name: 'Antimatter Containment Pod',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'energy_core', 'customizable_colorway'],
  sceneTags: ['space', 'scifi', 'antimatter', 'containment', 'pod', 'reactor', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic coolant intake flange for pipe connections',
    port_b: 'Right cryogenic coolant exhaust flange for pipe connections',
    top_stack: 'Upper containment cap docking mount for beacons or overhead conduits'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_titanium',
      options: ['orbital_titanium', 'hazard_quarantine', 'deep_void_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.30,
      step: 0.05
    },
    stabilizerCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 3,
      max: 4,
      step: 1
    },
    hasCryoManifold: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital Titanium Pod',
      values: { colorway: 'orbital_titanium', accentColor: '', podHeight: 1.85, stabilizerCount: 3, hasCryoManifold: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Quarantine Cell',
      values: { colorway: 'hazard_quarantine', accentColor: '', podHeight: 1.45, stabilizerCount: 3, hasCryoManifold: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Deep-Void Reactor',
      values: { colorway: 'deep_void_gold', accentColor: '', podHeight: 2.30, stabilizerCount: 4, hasCryoManifold: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Critical Containment Alert',
      values: { colorway: 'orbital_titanium', accentColor: '#FF3B6B', podHeight: 1.90, stabilizerCount: 4, hasCryoManifold: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Quad-Pylon Core Vessel',
      values: { colorway: 'hazard_quarantine', accentColor: '#00E5FF', podHeight: 2.05, stabilizerCount: 4, hasCryoManifold: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cryogenic_coolant_manifold',
    'orbital_fusion_generator',
    'zero_g_cargo_canister',
    'airlock_status_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_titanium', 'hazard_quarantine', 'deep_void_gold'], 'orbital_titanium');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 1.45, 2.30, 1.85);
  const stabilizerCount = clampInt(options.stabilizerCount, 3, 4, 3);
  const hasCryoManifold = options.hasCryoManifold !== undefined ? Boolean(options.hasCryoManifold) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, stabilizerCount, hasCryoManifold, nightMode, scale: S
  });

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
    orbital_titanium: { shell: '#D6DEE8', frame: '#323945', rotor: '#B8C4D0', base: '#22262E', glass: '#8FD3F4', core: '#00E5FF', beacon: '#00E5FF' },
    hazard_quarantine: { shell: '#E2A63B', frame: '#2C313A', rotor: '#AEB9C6', base: '#1E2228', glass: '#9AD8F0', core: '#FF3B6B', beacon: '#FF9E2C' },
    deep_void_gold: { shell: '#34425A', frame: '#232833', rotor: '#D4A24C', base: '#1B1F28', glass: '#92D4F2', core: '#FF9E2C', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_titanium;
  const coreHex = resolveHex(accentColor, pal.core);
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const totalH = podHeight * S;
  const baseH = 0.28 * S;
  const capH = 0.26 * S;
  const chamberBotY = baseH + 0.08 * S;
  const chamberTopY = totalH - capH - 0.06 * S;
  const chamberH = chamberTopY - chamberBotY;
  const coreY = chamberBotY + chamberH * 0.5;
  const rBase = 0.54 * S;
  const rGlass = 0.30 * S;
  const rInnerRing = 0.21 * S;
  const rOuterRing = 0.37 * S;
  const rOuterSweep = 0.44 * S;
  const rPylon = 0.50 * S;
  const rCore = 0.115 * S;
  const portY = baseH * 0.58;
  const manifoldX = 0.62 * S;
  const manifoldZ = 0.20 * S;
  const L = strictLayout({
    S, totalH, baseH, capH, chamberBotY, chamberTopY, chamberH, coreY,
    rBase, rGlass, rInnerRing, rOuterRing, rOuterSweep, rPylon, rCore,
    portY, manifoldX, manifoldZ, stabilizerCount, hasCryoManifold
  });

  const smooth = roleProfile.smoothness || 2.5;
  const matShell = makeMat('mat_pod_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.48, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_pod_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matHardware = makeMat('mat_pod_hardware', 'metal_hardware', {
    color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBase = makeMat('mat_pod_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.30, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
  });
  const matCore = makeMat('mat_pod_core', 'emissive_core', {
    color: coreHex, roughness: 0.12, metalness: 0.10,
    emissive: coreHex, emissiveIntensity: nightMode ? 2.05 : 0.85,
    dayEmissive: coreHex, dayEmissiveIntensity: 0.85,
    nightEmissive: coreHex, nightEmissiveIntensity: 2.05,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_pod_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.28,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_titanium;
    const cHex = rHex(applied.accentColor, p.core);
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_pod_shell) matByName.mat_pod_shell.color.set(p.shell);
    if (matByName.mat_pod_frame) matByName.mat_pod_frame.color.set(p.frame);
    if (matByName.mat_pod_rotor) matByName.mat_pod_rotor.color.set(p.rotor);
    if (matByName.mat_pod_hardware) matByName.mat_pod_hardware.color.set(p.rotor);
    if (matByName.mat_pod_base) matByName.mat_pod_base.color.set(p.base);
    if (matByName.mat_pod_glass) matByName.mat_pod_glass.color.set(p.glass);
    if (matByName.mat_pod_core) {
      matByName.mat_pod_core.color.set(cHex);
      setDayEmissive(matByName.mat_pod_core, cHex, 0.85);
      setNightEmissive(matByName.mat_pod_core, cHex, 2.05);
    }
    if (matByName.mat_pod_beacon) {
      matByName.mat_pod_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_pod_beacon, bHex, 0.28);
      setNightEmissive(matByName.mat_pod_beacon, bHex, 1.45);
    }
  });

  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 1.02, 0],
    [L.rBase * 1.02, 0.06 * S],
    [L.rBase * 0.96, 0.09 * S],
    [L.rBase * 0.92, L.baseH * 0.82],
    [L.rBase * 0.82, L.baseH],
    [0, L.baseH]
  ], 24);
  const plinthMesh = markNamedPart(makeMesh('pod_base_plinth', plinthGeo, matBase));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const lowerCollarGeo = makeLatheProfile([
    [0, L.baseH - 0.02 * S],
    [L.rBase * 0.78, L.baseH - 0.02 * S],
    [L.rBase * 0.78, L.baseH + 0.04 * S],
    [L.rGlass + 0.065 * S, L.chamberBotY + 0.02 * S],
    [L.rGlass + 0.02 * S, L.chamberBotY + 0.02 * S],
    [L.rGlass - 0.02 * S, L.chamberBotY - 0.015 * S],
    [0, L.chamberBotY - 0.015 * S]
  ], 24);
  const lowerCollar = markNamedPart(makeMesh('pod_lower_collar', lowerCollarGeo, matShell));
  animGroup.add(lowerCollar);
  lowerCollarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.09 * S, 0.20 * S, 0.016 * S, 2, smooth));
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.026 * S, 0.024 * S, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const fx = Math.sin(ang) * (L.rBase * 0.94);
    const fz = Math.cos(ang) * (L.rBase * 0.94);
    const foot = makeMesh(`pod_anchor_foot_${i + 1}`, footGeo, matFrame);
    foot.position.set(fx, 0.045 * S, fz);
    foot.rotation.y = ang;
    animGroup.add(foot);

    const bolt = makeMesh(`pod_anchor_bolt_${i + 1}`, boltGeo, matHardware);
    bolt.position.set(Math.sin(ang) * (L.rBase * 1.01), 0.095 * S, Math.cos(ang) * (L.rBase * 1.01));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  const frontPlacardHost = markNamedPart(makeMesh(
    'pod_front_placard_housing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.14 * S, 0.07 * S, 0.012 * S, 2, smooth)),
    matFrame
  ));
  frontPlacardHost.position.set(0, L.baseH * 0.56, L.rBase * 0.92);
  animGroup.add(frontPlacardHost);

  const matHazardDecal = makeCanvasDecal('mat_pod_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A93B';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 2, 22);
      ctx2d.lineTo(x - 12, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A93B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 26, w - 12, h - 32);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTIMATTER IV', w * 0.5, h * 0.62, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18, transparent: false });
  mountSurfaceDecal('pod_hazard_stencil', frontPlacardHost, matHazardDecal, [0.27 * S, 0.105 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const rearRadiator = markNamedPart(makeMesh(
    'pod_rear_radiator',
    bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.22 * S, 0.09 * S, 0.014 * S, 2, smooth)),
    matFrame
  ));
  rearRadiator.position.set(0, L.baseH * 0.58, -L.rBase * 0.90);
  animGroup.add(rearRadiator);

  const ventFinGeo = makeRoundedBox(0.28 * S, 0.018 * S, 0.03 * S, 0.004 * S, 1, 2.5);
  for (let v = 0; v < 4; v++) {
    const fin = makeMesh(`pod_rear_vent_fin_${v + 1}`, ventFinGeo, matHardware);
    fin.position.set(0, L.baseH * 0.34 + v * 0.042 * S, -L.rBase * 0.96);
    animGroup.add(fin);
  }
  ventFinGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0.06 * S, 0],
    [0.125 * S, 0],
    [0.125 * S, 0.036 * S],
    [0.095 * S, 0.036 * S],
    [0.095 * S, 0.14 * S],
    [0.06 * S, 0.14 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`pod_pipe_flange_${sgn > 0 ? 'r' : 'l'}`, flangeGeo, matHardware));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rBase * 0.88), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const emitterConeGeo = makeLatheProfile([
    [0, 0],
    [0.13 * S, 0],
    [0.11 * S, 0.06 * S],
    [0.055 * S, 0.14 * S],
    [0.018 * S, 0.18 * S],
    [0, 0.18 * S]
  ], 16);
  const lowerEmitter = markNamedPart(makeMesh('pod_lower_emitter', emitterConeGeo, matHardware));
  lowerEmitter.position.set(0, L.chamberBotY - 0.02 * S, 0);
  animGroup.add(lowerEmitter);

  const upperEmitter = markNamedPart(makeMesh('pod_upper_emitter', emitterConeGeo, matHardware));
  upperEmitter.rotation.x = Math.PI;
  upperEmitter.position.set(0, L.chamberTopY + 0.02 * S, 0);
  animGroup.add(upperEmitter);
  emitterConeGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.chamberTopY - 0.02 * S],
    [L.rGlass + 0.07 * S, L.chamberTopY - 0.02 * S],
    [L.rBase * 0.80, L.chamberTopY + 0.04 * S],
    [L.rBase * 0.80, L.chamberTopY + 0.11 * S],
    [L.rBase * 0.66, L.chamberTopY + 0.18 * S],
    [L.rBase * 0.44, L.totalH - 0.03 * S],
    [L.rBase * 0.32, L.totalH],
    [0, L.totalH]
  ], 24);
  const crownCap = markNamedPart(makeMesh('pod_crown_cap', crownGeo, matShell));
  animGroup.add(crownCap);
  crownGeo.dispose();

  const dockRingGeo = new THREE.TorusGeometry(L.rBase * 0.28, 0.022 * S, 8, 20);
  dockRingGeo.rotateX(Math.PI * 0.5);
  const dockRing = markNamedPart(makeMesh('pod_top_docking_ring', dockRingGeo, matHardware));
  dockRing.position.set(0, L.totalH - 0.01 * S, 0);
  animGroup.add(dockRing);
  dockRingGeo.dispose();

  const topFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.08 * S, 0.22 * S, 0.008 * S, 1, smooth));
  for (let tf = 0; tf < 4; tf++) {
    const a = (tf / 4) * Math.PI * 2 + Math.PI * 0.25;
    const fin = makeMesh(`pod_crown_fin_${tf + 1}`, topFinGeo, matFrame);
    fin.position.set(Math.sin(a) * (L.rBase * 0.54), L.totalH - 0.09 * S, Math.cos(a) * (L.rBase * 0.54));
    fin.rotation.y = a;
    animGroup.add(fin);
  }
  topFinGeo.dispose();

  const glassGeo = makeLatheProfile([
    [L.rGlass, L.chamberBotY - 0.015 * S],
    [L.rGlass * 1.03, L.coreY],
    [L.rGlass, L.chamberTopY + 0.015 * S]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('pod_containment_glass', glassGeo, matGlass, false));
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rGlass + 0.012 * S, 0.024 * S, 8, 24);
  gasketGeo.rotateX(Math.PI * 0.5);
  const botGasket = makeMesh('pod_glass_gasket_bot', gasketGeo, matFrame);
  botGasket.position.set(0, L.chamberBotY + 0.01 * S, 0);
  const topGasket = makeMesh('pod_glass_gasket_top', gasketGeo, matFrame);
  topGasket.position.set(0, L.chamberTopY - 0.01 * S, 0);
  animGroup.add(botGasket, topGasket);
  gasketGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.14 * S, 0.11 * S, 0.014 * S, 2, smooth));
  const ledStripGeo = makeRoundedBox(0.024 * S, 0.18 * S, 0.024 * S, 0.005 * S, 1, 2.4);
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  for (let p = 0; p < L.stabilizerCount; p++) {
    const ang = (p / L.stabilizerCount) * Math.PI * 2 + Math.PI / L.stabilizerCount;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const rIn = L.rBase * 0.72;
    const rMid = L.rPylon + 0.03 * S;
    const rTop = L.rBase * 0.68;

    const spinePts = [
      [sx * rIn, L.baseH * 0.68, sz * rIn],
      [sx * (L.rPylon + 0.01 * S), L.chamberBotY + 0.06 * S, sz * (L.rPylon + 0.01 * S)],
      [sx * rMid, L.coreY, sz * rMid],
      [sx * (L.rPylon + 0.01 * S), L.chamberTopY - 0.06 * S, sz * (L.rPylon + 0.01 * S)],
      [sx * rTop, L.chamberTopY + 0.12 * S, sz * rTop]
    ];
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, [0.052 * S, 0.044 * S, 0.040 * S, 0.044 * S, 0.048 * S], 16, 8, {
      profile: 'rect', aspect: 0.78, capEnds: true
    }));
    const spine = markNamedPart(makeMesh(`pod_pylon_spine_${p + 1}`, spineGeo, matShell));
    animGroup.add(spine);
    spineGeo.dispose();

    const clamp = makeMesh(`pod_pylon_clamp_${p + 1}`, clampGeo, matFrame);
    clamp.position.set(sx * rMid, L.coreY, sz * rMid);
    clamp.rotation.y = ang;
    animGroup.add(clamp);

    const led = makeMesh(`pod_pylon_led_${p + 1}`, ledStripGeo, matBeacon, false);
    led.position.set(sx * (rMid + 0.052 * S), L.coreY, sz * (rMid + 0.052 * S));
    led.rotation.y = ang;
    animGroup.add(led);

    const rv = makeMesh(`pod_pylon_rivet_${p + 1}`, rivetGeo, matHardware);
    rv.position.set(sx * (rTop + 0.04 * S), L.chamberTopY + 0.09 * S, sz * (rTop + 0.04 * S));
    animGroup.add(rv);
  }
  clampGeo.dispose();
  ledStripGeo.dispose();
  rivetGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.coreY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const outerRingGeo = new THREE.TorusGeometry(L.rOuterRing, 0.026 * S, 10, 28);
  outerRingGeo.rotateX(Math.PI * 0.5);
  ringOuterPivot.add(markNamedPart(makeMesh('pod_outer_mag_ring', outerRingGeo, matRotor)));
  outerRingGeo.dispose();

  const inductorGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.09 * S, 0.075 * S, 0.010 * S, 1, smooth));
  for (let k = 0; k < 4; k++) {
    const a = (k / 4) * Math.PI * 2;
    const ind = makeMesh(`pod_outer_inductor_${k + 1}`, inductorGeo, matRotor);
    ind.position.set(Math.sin(a) * (L.rOuterRing + 0.028 * S), 0, Math.cos(a) * (L.rOuterRing + 0.028 * S));
    ind.rotation.y = a;
    ringOuterPivot.add(ind);
  }
  inductorGeo.dispose();

  const ringInnerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.coreY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -28, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const innerRingGeo = new THREE.TorusGeometry(L.rInnerRing, 0.018 * S, 8, 24);
  innerRingGeo.rotateX(Math.PI * 0.5);
  const innerRingMesh = markNamedPart(makeMesh('pod_inner_gimbal_ring', innerRingGeo, matRotor));
  innerRingMesh.userData.allowFloat = true;
  ringInnerPivot.add(innerRingMesh);
  innerRingGeo.dispose();

  const innerNodeGeo = new THREE.OctahedronGeometry(0.028 * S, 0);
  for (let n = 0; n < 3; n++) {
    const a = (n / 3) * Math.PI * 2;
    const node = makeMesh(`pod_inner_emitter_node_${n + 1}`, innerNodeGeo, matRotor);
    node.position.set(Math.sin(a) * L.rInnerRing, 0, Math.cos(a) * L.rInnerRing);
    node.userData.allowFloat = true;
    ringInnerPivot.add(node);
  }
  innerNodeGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.035 * S, bobHz: 0.9 }
  }));

  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore, 1)));
  const coreMesh = markNamedPart(makeMesh('pod_antimatter_core', coreGeo, matCore, false));
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  const energyHoopGeo = new THREE.TorusGeometry(L.rCore * 1.38, 0.010 * S, 8, 22);
  const hoopA = makeMesh('pod_core_hoop_a', energyHoopGeo, matCore, false);
  hoopA.rotation.set(Math.PI * 0.32, 0.3, 0);
  hoopA.userData.allowFloat = true;
  const hoopB = makeMesh('pod_core_hoop_b', energyHoopGeo, matCore, false);
  hoopB.rotation.set(-Math.PI * 0.32, -0.3, Math.PI * 0.25);
  hoopB.userData.allowFloat = true;
  corePivot.add(hoopA, hoopB);
  energyHoopGeo.dispose();

  if (L.hasCryoManifold) {
    const stanchion = markNamedPart(makeMesh(
      'pod_cryo_stanchion',
      bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.78 * S, 0.14 * S, 0.016 * S, 2, smooth)),
      matFrame
    ));
    stanchion.position.set(L.manifoldX, 0.39 * S, L.manifoldZ);
    animGroup.add(stanchion);

    const consoleBox = markNamedPart(makeMesh(
      'pod_telemetry_console',
      bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.36 * S, 0.16 * S, 0.020 * S, 2, smooth)),
      matShell
    ));
    consoleBox.position.set(L.manifoldX, 0.88 * S, L.manifoldZ);
    animGroup.add(consoleBox);

    const matScreen = makeCanvasDecal('mat_pod_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B121C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E3A52';
      ctx2d.lineWidth = 3;
      for (let gy = 32; gy < h; gy += 32) {
        ctx2d.beginPath(); ctx2d.moveTo(10, gy); ctx2d.lineTo(w - 10, gy); ctx2d.stroke();
      }
      ctx2d.strokeStyle = coreHex;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      for (let gx = 16; gx <= w - 16; gx += 8) {
        const t = (gx - 16) / (w - 32);
        const py = h * 0.44 + Math.sin(t * Math.PI * 4) * 32 * Math.sin(t * Math.PI);
        if (gx === 16) ctx2d.moveTo(gx, py);
        else ctx2d.lineTo(gx, py);
      }
      ctx2d.stroke();
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('FLUX 99.8%', w * 0.5, h * 0.82, w - 24);
    }, {
      width: 256, height: 256, roughness: 0.16, metalness: 0.10, transparent: false,
      dayEmissive: coreHex, dayEmissiveIntensity: 0.35,
      nightEmissive: coreHex, nightEmissiveIntensity: 1.25
    });
    mountSurfaceDecal('pod_telemetry_display', consoleBox, matScreen, [0.21 * S, 0.21 * S], {
      face: '+z',
      offsetUV: [0, 0.02 * S],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const gaugeDialGeo = makeLatheProfile([
      [0, 0],
      [0.068 * S, 0],
      [0.068 * S, 0.045 * S],
      [0.058 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 18);
    gaugeDialGeo.rotateX(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('pod_pressure_gauge_body', gaugeDialGeo, matHardware));
    gaugeMesh.position.set(L.manifoldX, 0.56 * S, L.manifoldZ + 0.055 * S);
    animGroup.add(gaugeMesh);
    gaugeDialGeo.dispose();

    const matGauge = makeCanvasDecal('mat_pod_pressure_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#151A22';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.5, 0.5); ctx2d.stroke();
      ctx2d.strokeStyle = beaconHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.18, metalness: 0.12 });
    mountSurfaceDecal('pod_pressure_gauge_face', gaugeMesh, matGauge, [0.102 * S, 0.102 * S], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    for (const [pIdx, yPipe, zOff] of [[1, 0.24 * S, 0.03 * S], [2, 0.36 * S, -0.03 * S]]) {
      const pipeGeo = makeTaperedTube([
        [L.manifoldX - 0.04 * S, yPipe, L.manifoldZ + zOff],
        [L.manifoldX - 0.16 * S, yPipe, L.manifoldZ * 0.55 + zOff],
        [L.rBase * 0.72, yPipe - 0.04 * S, zOff]
      ], 0.028 * S, 12, 10, { capEnds: true });
      animGroup.add(makeMesh(`pod_cryo_pipe_${pIdx}`, pipeGeo, matHardware));
      pipeGeo.dispose();
    }

    const valvePivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [L.manifoldX + 0.145 * S, 0.62 * S, L.manifoldZ], {
      role: 'valve_wheel',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));
    const vRimGeo = new THREE.TorusGeometry(0.085 * S, 0.015 * S, 8, 16);
    vRimGeo.rotateY(Math.PI * 0.5);
    valvePivot.add(makeMesh('pod_cryo_valve_rim', vRimGeo, matRotor));
    vRimGeo.dispose();
    const vSpokeGeo = makeRoundedBox(0.016 * S, 0.16 * S, 0.018 * S, 0.004 * S, 1, 2.4);
    const spA = makeMesh('pod_cryo_valve_spoke_a', vSpokeGeo, matFrame);
    const spB = makeMesh('pod_cryo_valve_spoke_b', vSpokeGeo, matFrame);
    spB.rotation.x = Math.PI * 0.5;
    valvePivot.add(spA, spB);
    vSpokeGeo.dispose();

    const beaconBase = makeMesh('pod_status_beacon_base', makeLatheProfile([[0.048 * S, 0], [0.048 * S, 0.03 * S], [0.036 * S, 0.045 * S], [0, 0.045 * S]], 10), matFrame);
    beaconBase.position.set(L.manifoldX, 1.05 * S, L.manifoldZ);
    const beaconDome = makeMesh('pod_status_beacon_dome', new THREE.SphereGeometry(0.042 * S, 10, 8), matBeacon, false);
    beaconDome.position.set(L.manifoldX, 1.105 * S, L.manifoldZ);
    animGroup.add(beaconBase, beaconDome);
  }

  addSocket('port_a', animGroup, [-L.rBase * 0.88 - 0.14 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rBase * 0.88 + 0.14 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_antimatter_pod_main',
    type: 'box',
    parentNode: animGroup,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}