// Asset: payload_fairing_clamshell | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Clamshell ogive fairing with pneumatic separation pistons & spinning MLI satellite payload.

export const meta = {
  id: 'payload_fairing_clamshell',
  name: 'Payload Fairing Clamshell',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'openable_clamshell', 'pipe_ports', 'aerospace_payload'],
  sceneTags: ['space', 'rocket', 'fairing', 'clamshell', 'payload', 'aerospace', 'satellite', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic purge and umbilical duct flange on payload adapter base',
    port_b: 'Right air-conditioning and telemetry duct flange on payload adapter base',
    payload_mount: 'Top center of spinning satellite payload adapter inside fairing bay',
    thruster_fx_l: 'Left fairing cold-gas attitude control nozzle exhaust',
    thruster_fx_r: 'Right fairing cold-gas attitude control nozzle exhaust'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'titanium_stealth', 'lunar_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    fairingHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.35,
      min: 1.90,
      max: 2.85,
      step: 0.05
    },
    hasRecoveryThrusters: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Split-Fairing',
      values: { colorway: 'orbital_white', accentColor: '', fairingHeight: 2.35, hasRecoveryThrusters: true, deployAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Stealth Fairing',
      values: { colorway: 'titanium_stealth', accentColor: '', fairingHeight: 1.90, hasRecoveryThrusters: false, deployAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Lift Full Deploy',
      values: { colorway: 'lunar_amber', accentColor: '', fairingHeight: 2.85, hasRecoveryThrusters: true, deployAmount: 0.85, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Telemetry Bay',
      values: { colorway: 'titanium_stealth', accentColor: '#00E5FF', fairingHeight: 2.40, hasRecoveryThrusters: true, deployAmount: 0.55, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Expendable Shroud',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', fairingHeight: 2.20, hasRecoveryThrusters: false, deployAmount: 0.75, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_booster_stage',
    'launch_umbilical_tower',
    'relay_comms_satellite',
    'cryogenic_fuel_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeLoftSurface, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'titanium_stealth', 'lunar_amber'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const fairingHeight = clamp(options.fairingHeight, 1.90, 2.85, 2.35);
  const hasRecoveryThrusters = options.hasRecoveryThrusters !== undefined ? Boolean(options.hasRecoveryThrusters) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, fairingHeight, hasRecoveryThrusters, deployAmount, nightMode, scale: S
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: '16C_precision_machinery',
    rigClass: 'rotary_mechanism',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    orbital_white:    { shell: '#E8EEF5', trim: '#2E3642', metal: '#B8C4D0', foil: '#E0A838', stripe: '#2F6FD6', glow: '#00E5FF' },
    titanium_stealth: { shell: '#56606E', trim: '#232832', metal: '#9AA6B5', foil: '#D49A3A', stripe: '#FF9E2C', glow: '#FF9E2C' },
    lunar_amber:      { shell: '#DDD5C7', trim: '#323842', metal: '#C4CCD4', foil: '#F2B83B', stripe: '#C93B4B', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    fairingH: fairingHeight * S,
    rBase: 0.78 * S,
    baseH: 0.24 * S,
    ringH: 0.14 * S,
    rFairing: 0.64 * S,
    tWall: 0.055 * S,
    seamGap: 0.008 * S,
    rHinge: 0.635 * S,
    hingeY: 0.38 * S,
    adapterTopY: 0.44 * S,
    rSat: 0.28 * S,
    satH: 0.62 * S,
    satTopY: 1.08 * S,
    rDish: 0.24 * S,
    deployRad: deployAmount * 0.76,
    smooth: roleProfile.smoothness || 2.45
  });

  const matShell = makeMat('mat_fairing_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.36, metalness: 0.12, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_fairing_frame', 'secondary_trim', {
    color: pal.trim, roughness: 0.42, metalness: 0.48, hdrMetalness: 0.82, microKind: 'carbon_weave'
  });
  const matMetal = makeMat('mat_fairing_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_fairing_rubber', 'stone_mineral', {
    color: '#20242B', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matAcoustic = makeMat('mat_fairing_acoustic', 'cloth_accent', {
    color: '#3A404B', roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matStripe = makeMat('mat_fairing_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.38, metalness: 0.18
  });
  const matSpinRing = makeMat('mat_payload_ring', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGoldFoil = makeMat('mat_payload_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matSolar = makeMat('mat_payload_solar', 'glass_clear', {
    color: '#1C3B6E', roughness: 0.14, metalness: 0.38, hdrMetalness: 0.72, aoAxis: 'radial_y'
  });
  const matGlow = makeMat('mat_fairing_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_fairing_shell) matByName.mat_fairing_shell.color.set(p.shell);
    if (matByName.mat_fairing_frame) matByName.mat_fairing_frame.color.set(p.trim);
    if (matByName.mat_fairing_metal) matByName.mat_fairing_metal.color.set(p.metal);
    if (matByName.mat_payload_ring) matByName.mat_payload_ring.color.set(p.metal);
    if (matByName.mat_payload_foil) matByName.mat_payload_foil.color.set(p.foil);
    if (matByName.mat_fairing_stripe) matByName.mat_fairing_stripe.color.set(p.stripe);
    if (matByName.mat_fairing_beacon) {
      matByName.mat_fairing_beacon.color.set(g);
      setDayEmissive(matByName.mat_fairing_beacon, g, 0.28);
      setNightEmissive(matByName.mat_fairing_beacon, g, 1.55);
    }
  });

  // ---- 1. Payload Adapter Base (PAF) & Launch Integration Stand ----
  const baseGeo = makeLatheProfile([
    [0, 0.03 * S],
    [L.rBase * 0.96, 0.03 * S],
    [L.rBase, 0.07 * S],
    [L.rBase, L.baseH],
    [L.rBase * 0.90, L.baseH + 0.03 * S],
    [L.rFairing * 1.03, L.baseH + L.ringH],
    [L.rFairing * 0.88, L.baseH + L.ringH],
    [L.rFairing * 0.84, L.baseH + L.ringH + 0.04 * S],
    [0, L.baseH + L.ringH + 0.04 * S]
  ], 24);
  const baseMesh = markNamedPart(makeMesh('paf_adapter_base', baseGeo, matFrame));
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rFairing * 0.98, L.baseH],
    [L.rFairing * 1.05, L.baseH],
    [L.rFairing * 1.05, L.baseH + 0.09 * S],
    [L.rFairing * 0.98, L.baseH + 0.09 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('paf_separation_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.14 * S, 0.28 * S, 0.02 * S, 2, L.smooth));
  const padGeo = makeRoundedBox(0.28 * S, 0.04 * S, 0.32 * S, 0.012 * S, 1, 2.4);
  const boltGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.035 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fx = Math.cos(ang) * (L.rBase * 0.86);
    const fz = Math.sin(ang) * (L.rBase * 0.86);
    const pad = makeMesh(`paf_rubber_pad_${i + 1}`, padGeo, matRubber);
    pad.position.set(fx, 0.02 * S, fz);
    pad.rotation.y = -ang;
    const foot = makeMesh(`paf_anchor_foot_${i + 1}`, footGeo, matFrame);
    foot.position.set(fx, 0.09 * S, fz);
    foot.rotation.y = -ang;
    const bolt = makeMesh(`paf_anchor_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(fx * 1.06, 0.165 * S, fz * 1.06);
    animGroup.add(pad, foot, bolt);
  }
  footGeo.dispose(); padGeo.dispose(); boltGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0.08 * S, 0], [0.15 * S, 0], [0.15 * S, 0.04 * S],
    [0.115 * S, 0.04 * S], [0.115 * S, 0.16 * S], [0.08 * S, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`paf_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matMetal));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rBase * 0.94), L.baseH * 0.58, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  // Front umbilical telemetry console & circular pressure gauge
  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.22 * S, 0.16 * S, 0.02 * S, 2, L.smooth));
  const consoleBox = markNamedPart(makeMesh('paf_telemetry_console', consoleGeo, matFrame));
  consoleBox.position.set(0, L.baseH * 0.62, L.rBase * 0.94);
  animGroup.add(consoleBox);
  consoleGeo.dispose();

  const dialBezelGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.072 * S, 0.024 * S], [0.062 * S, 0.030 * S], [0, 0.030 * S]
  ], 16);
  dialBezelGeo.rotateX(Math.PI * 0.5);
  const dialBezel = makeMesh('paf_pressure_dial_bezel', dialBezelGeo, matMetal);
  dialBezel.position.set(-0.07 * S, L.baseH * 0.64, L.rBase * 0.94 + 0.072 * S);
  animGroup.add(dialBezel);
  dialBezelGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_fairing_pressure_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, Math.PI * 0.85, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('paf_pressure_gauge_face', dialBezel, matGaugeDecal, [0.112 * S, 0.112 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  const beaconGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  const beaconL = makeMesh('paf_status_beacon_f', beaconGeo, matGlow, false);
  beaconL.position.set(0.08 * S, L.baseH * 0.68, L.rBase * 0.94 + 0.082 * S);
  const beaconB = makeMesh('paf_status_beacon_b', beaconGeo, matGlow, false);
  beaconB.position.set(0, L.baseH * 0.72, -(L.rBase * 0.98));
  animGroup.add(beaconL, beaconB);
  beaconGeo.dispose();

  const rearJunctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.18 * S, 0.14 * S, 0.018 * S, 2, L.smooth));
  const rearJunction = markNamedPart(makeMesh('paf_rear_junction_box', rearJunctionGeo, matFrame));
  rearJunction.position.set(0, L.baseH * 0.60, -(L.rBase * 0.92));
  animGroup.add(rearJunction);
  rearJunctionGeo.dispose();

  // ---- 2. Spinning Payload Adapter & MLI Satellite Core (rotor_pivot) ----
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.adapterTopY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const clampRingGeo = makeLatheProfile([
    [0, -0.02 * S], [L.rSat * 1.18, -0.02 * S], [L.rSat * 1.24, 0.04 * S],
    [L.rSat * 1.12, 0.10 * S], [L.rSat * 0.85, 0.14 * S], [0, 0.14 * S]
  ], 18);
  rotorPivot.add(markNamedPart(makeMesh('payload_clamp_ring', clampRingGeo, matSpinRing)));
  clampRingGeo.dispose();

  const satBusGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(L.rSat, L.rSat * 1.06, L.satH, 8)));
  const satBus = markNamedPart(makeMesh('payload_satellite_bus', satBusGeo, matGoldFoil));
  satBus.position.set(0, 0.12 * S + L.satH * 0.5, 0);
  rotorPivot.add(satBus);
  satBusGeo.dispose();

  const satCapGeo = makeLatheProfile([
    [0, 0], [L.rSat * 0.95, 0], [L.rSat * 0.92, 0.05 * S], [L.rSat * 0.62, 0.08 * S], [0, 0.08 * S]
  ], 16);
  const satCap = makeMesh('payload_top_deck', satCapGeo, matSpinRing);
  satCap.position.set(0, 0.12 * S + L.satH, 0);
  rotorPivot.add(satCap);
  satCapGeo.dispose();

  const dishGeo = makeLatheProfile([
    [0, 0], [0.04 * S, 0], [0.04 * S, 0.09 * S],
    [L.rDish, 0.22 * S], [L.rDish * 0.94, 0.24 * S],
    [0.03 * S, 0.12 * S], [0, 0.12 * S]
  ], 18);
  const satDish = markNamedPart(makeMesh('payload_comms_dish', dishGeo, matSpinRing));
  satDish.position.set(0, 0.19 * S + L.satH, 0);
  rotorPivot.add(satDish);
  dishGeo.dispose();

  const feedHornGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
  const feedHorn = makeMesh('payload_transponder_core', feedHornGeo, matGlow, false);
  feedHorn.position.set(0, 0.42 * S + L.satH, 0);
  rotorPivot.add(feedHorn);
  feedHornGeo.dispose();

  const solarWingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.satH * 0.84, 0.24 * S, 0.006 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const panel = makeMesh(`payload_stowed_solar_${sgn > 0 ? 'l' : 'r'}`, solarWingGeo, matSolar);
    panel.position.set(sgn * (L.rSat + 0.025 * S), 0.12 * S + L.satH * 0.5, 0);
    rotorPivot.add(panel);
  }
  solarWingGeo.dispose();

  // ---- 3. Dual Hollow Ogive Clamshell Halves (fairing_l_pivot / fairing_r_pivot) ----
  const buildClamshellProfile = (rOut, rIn, sgn) => {
    const pts = [];
    const steps = 8;
    const g = L.seamGap;
    if (sgn > 0) {
      for (let i = 0; i <= steps; i++) {
        const a = -Math.PI * 0.5 + (i / steps) * Math.PI;
        pts.push([Math.max(g, rOut * Math.cos(a)), rOut * Math.sin(a)]);
      }
      for (let i = steps; i >= 0; i--) {
        const a = -Math.PI * 0.5 + (i / steps) * Math.PI;
        pts.push([Math.max(g, rIn * Math.cos(a)), rIn * Math.sin(a)]);
      }
    } else {
      for (let i = 0; i <= steps; i++) {
        const a = Math.PI * 0.5 + (i / steps) * Math.PI;
        pts.push([Math.min(-g, rOut * Math.cos(a)), rOut * Math.sin(a)]);
      }
      for (let i = steps; i >= 0; i--) {
        const a = Math.PI * 0.5 + (i / steps) * Math.PI;
        pts.push([Math.min(-g, rIn * Math.cos(a)), rIn * Math.sin(a)]);
      }
    }
    return pts;
  };

  const stationDefs = [
    [0.00, 0.96, 0.87],
    [0.06, 1.00, 0.91],
    [0.48, 1.00, 0.91],
    [0.64, 0.89, 0.80],
    [0.78, 0.67, 0.58],
    [0.90, 0.39, 0.30],
    [0.97, 0.17, 0.09],
    [1.00, 0.06, 0.02]
  ];

  const matMissionDecalL = makeCanvasDecal('mat_fairing_decal_l', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.shell;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(14, 18, w - 28, 22);
    ctx2d.fillRect(14, h - 40, w - 28, 22);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PF-01', w * 0.5, h * 0.56, w - 36);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PAYLOAD BAY A', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  const matMissionDecalR = makeCanvasDecal('mat_fairing_decal_r', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.shell;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.fillRect(14, 18, w - 28, 22);
    ctx2d.fillRect(14, h - 40, w - 28, 22);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PF-02', w * 0.5, h * 0.56, w - 36);
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('PAYLOAD BAY B', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.12 });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.12 * S, 0.18 * S, 0.016 * S, 2, L.smooth));
  const pinGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.22 * S, 10);
  pinGeo.rotateX(Math.PI * 0.5);
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.08 * S, 0.065 * S, 0.008 * S, 1, 2.5));
  const thrusterPodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.26 * S, 0.18 * S, 0.022 * S, 2, L.smooth));
  const nozzleGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.042 * S, 0.08 * S], [0.034 * S, 0.08 * S], [0.018 * S, 0.01 * S], [0, 0.01 * S]], 10);

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const xCenterLocal = -sgn * L.rHinge;

    const knuckle = makeMesh(`paf_hinge_knuckle_${side}`, knuckleGeo, matMetal);
    knuckle.position.set(sgn * L.rHinge, L.hingeY - 0.03 * S, 0);
    const hingePin = makeMesh(`paf_hinge_pin_${side}`, pinGeo, matFrame);
    hingePin.position.set(sgn * L.rHinge, L.hingeY, 0);
    animGroup.add(knuckle, hingePin);

    const fairingPivot = markNamedPart(mountPivotAtLocal(`fairing_${side}_pivot`, animGroup, [sgn * L.rHinge, L.hingeY, 0], {
      role: 'clamshell_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['z'],
      limitsDeg: { z: sgn > 0 ? [-48, 0] : [0, 48] },
      defaultOpenRatio: deployAmount
    }));

    const fairingOffset = makeOffsetGroup(fairingPivot, `fairing_${side}_offset`, {
      rot: [0, 0, -sgn * L.deployRad]
    });

    const stations = stationDefs.map(([t, rOutMul, rInMul]) => ({
      t,
      profile: buildClamshellProfile(L.rFairing * rOutMul, L.rFairing * rInMul, sgn)
    }));
    const shellGeo = makeLoftSurface(
      [[xCenterLocal, 0, 0], [xCenterLocal, L.fairingH, 0]],
      stations,
      { tubularSeg: 18, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 0, 1], smoothCapNormals: false }
    );
    const shellMesh = markNamedPart(makeMesh(`fairing_shell_${side}`, shellGeo, matShell));
    fairingOffset.add(shellMesh);
    shellGeo.dispose();

    // Interior acoustic damping ribs (visible when clamshell opens)
    for (const [rIdx, yFrac] of [[1, 0.16], [2, 0.34], [3, 0.50]]) {
      const yRib = L.fairingH * yFrac;
      const rRib = L.rFairing * 0.895;
      const arcPts = [];
      for (let k = 0; k <= 8; k++) {
        const a = (sgn > 0 ? -Math.PI * 0.44 : Math.PI * 0.56) + (k / 8) * (Math.PI * 0.88);
        arcPts.push([xCenterLocal + rRib * Math.cos(a), yRib, rRib * Math.sin(a)]);
      }
      const ribGeo = makeTaperedTube(arcPts, 0.022 * S, 12, 6, { profile: 'rect', normalHint: [0, 1, 0] });
      fairingOffset.add(makeMesh(`fairing_acoustic_rib_${side}_${rIdx}`, ribGeo, matAcoustic));
      ribGeo.dispose();
    }

    // External mission stripe band around mid-cylinder
    const bandPts = [];
    for (let k = 0; k <= 10; k++) {
      const a = (sgn > 0 ? -Math.PI * 0.48 : Math.PI * 0.52) + (k / 10) * (Math.PI * 0.96);
      bandPts.push([xCenterLocal + (L.rFairing + 0.008 * S) * Math.cos(a), L.fairingH * 0.44, (L.rFairing + 0.008 * S) * Math.sin(a)]);
    }
    const bandGeo = makeTaperedTube(bandPts, 0.028 * S, 14, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 1, 0] });
    fairingOffset.add(makeMesh(`fairing_stripe_band_${side}`, bandGeo, matStripe));
    bandGeo.dispose();

    // Longitudinal separation latch rails (front +Z and rear -Z)
    for (const sz of [-1, 1]) {
      for (const [lIdx, yFrac] of [[1, 0.14], [2, 0.38]]) {
        const latch = makeMesh(`fairing_latch_${side}_${sz > 0 ? 'f' : 'b'}_${lIdx}`, latchGeo, matMetal);
        latch.position.set(xCenterLocal + sgn * 0.032 * S, L.fairingH * yFrac, sz * (L.rFairing + 0.005 * S));
        fairingOffset.add(latch);
      }
    }

    // Recessed lateral payload access door + mission insignia decal
    const doorGeo = makeRecessedPanel(0.06 * S, 0.38 * S, 0.34 * S, 0.035 * S, 0.025 * S, 0.010 * S, {
      upAxis: sgn > 0 ? '+x' : '-x'
    });
    const doorMesh = markNamedPart(makeMesh(`fairing_access_door_${side}`, doorGeo, matFrame));
    doorMesh.position.set(xCenterLocal + sgn * (L.rFairing - 0.005 * S), L.fairingH * 0.25, 0);
    fairingOffset.add(doorMesh);
    doorGeo.dispose();

    mountSurfaceDecal(
      `fairing_insignia_${side}`,
      doorMesh,
      side === 'l' ? matMissionDecalL : matMissionDecalR,
      [0.25 * S, 0.28 * S],
      { face: sgn > 0 ? '+x' : '-x', surfaceOffset: 0.0045 * S, parent: fairingOffset }
    );

    // Coupled hydraulic separation actuator bridging PAF base to fairing lower skirt
    buildTelescopingPiston(
      `fairing_actuator_${side}`,
      animGroup,
      [sgn * (L.rBase * 0.96), L.baseH * 0.78, 0.18 * S],
      fairingOffset,
      [sgn * 0.02 * S, 0.42 * S, 0.18 * S],
      [0.034 * S, 0.020 * S],
      { cylinder: matFrame, rod: matMetal },
      { embed: 0.015 * S, maxStrokeRatio: 1.85 }
    );

    // Optional Cold-Gas Recovery Thruster Pods (structure knob)
    if (hasRecoveryThrusters) {
      const podY = L.fairingH * 0.62;
      const podX = xCenterLocal + sgn * (L.rFairing * 0.89);
      const pod = markNamedPart(makeMesh(`fairing_thruster_pod_${side}`, thrusterPodGeo, matFrame));
      pod.position.set(podX, podY, 0);
      pod.rotation.z = sgn * 0.24;
      fairingOffset.add(pod);

      const noz = makeMesh(`fairing_thruster_nozzle_${side}`, nozzleGeo, matMetal);
      noz.position.set(podX + sgn * 0.04 * S, podY + 0.12 * S, 0);
      noz.rotation.z = -sgn * 0.35;
      fairingOffset.add(noz);

      const podLed = makeMesh(`fairing_thruster_led_${side}`, new THREE.SphereGeometry(0.022 * S, 8, 6), matGlow, false);
      podLed.position.set(podX + sgn * 0.068 * S, podY, 0);
      fairingOffset.add(podLed);

      addSocket(`thruster_fx_${side}`, fairingOffset, [podX + sgn * 0.07 * S, podY + 0.20 * S, 0], [0, 0, -sgn * 0.35], {
        accepts: ['vfx_thruster']
      });
    }

    addAutoCollider(fairingOffset, {
      name: `col_fairing_${side}`,
      type: 'box',
      parentNode: fairingOffset,
      layer: 'mechanism'
    });
  }

  knuckleGeo.dispose(); pinGeo.dispose(); latchGeo.dispose(); thrusterPodGeo.dispose(); nozzleGeo.dispose();

  // ---- 4. Standardized Sockets & Base Collider ----
  addSocket('port_a', animGroup, [-(L.rBase + 0.14 * S), L.baseH * 0.58, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rBase + 0.14 * S, L.baseH * 0.58, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('payload_mount', rotorPivot, [0, L.satTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_fairing_base',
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