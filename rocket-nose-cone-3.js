// Asset: rocket_nose_cone | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Tangent-ogive fairing, Y-axis rotary telemetry scanner, quad RCS pods, dual cryogenic ports

export const meta = {
  id: 'rocket_nose_cone',
  name: 'Rocket Nose Cone',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_module', 'customizable_colorway'],
  sceneTags: ['rocket', 'nose_cone', 'fairing', 'space', 'aerospace', 'orbital', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic umbilical flange on the lower interstage skirt',
    port_b: 'Right cryogenic umbilical flange on the lower interstage skirt',
    thruster_fx_1: 'Front-left RCS vernier thruster exhaust nozzle',
    thruster_fx_2: 'Front-right RCS vernier thruster exhaust nozzle',
    thruster_fx_3: 'Rear-left RCS vernier thruster exhaust nozzle',
    thruster_fx_4: 'Rear-right RCS vernier thruster exhaust nozzle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'mars_crimson', 'stealth_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.35,
      step: 0.10
    },
    finCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasRcsPods: {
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
      label: 'Orbital Crew Fairing',
      values: { colorway: 'orbital_white', accentColor: '', coneHeight: 1.85, finCount: 4, hasRcsPods: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sounding Nose',
      values: { colorway: 'stealth_titanium', accentColor: '', coneHeight: 1.45, finCount: 3, hasRcsPods: false, nightMode: false, scale: 0.82 }
    },
    grand_max: {
      label: 'Heavy Interplanetary Fairing',
      values: { colorway: 'mars_crimson', accentColor: '', coneHeight: 2.35, finCount: 6, hasRcsPods: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Launch Telemetry',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', coneHeight: 1.95, finCount: 4, hasRcsPods: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Sleek Atmospheric Probe',
      values: { colorway: 'stealth_titanium', accentColor: '#FF9E2C', coneHeight: 2.15, finCount: 4, hasRcsPods: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_booster_stage',
    'orbital_satellite_payload',
    'launchpad_umbilical_tower',
    'cryogenic_fuel_manifold'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    makeRecessedPanel, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
    bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'mars_crimson', 'stealth_titanium'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 1.45, 2.35, 1.85);
  const finCount = clampInt(options.finCount, 3, 6, 4);
  const hasRcsPods = options.hasRcsPods !== undefined ? Boolean(options.hasRcsPods) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, coneHeight, finCount, hasRcsPods, nightMode, scale: S });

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
    orbital_white: {
      hull: '#E8EEF4',
      trim: '#D84A3A',
      heatshield: '#262B34',
      steel: '#B8C4D0',
      rotor: '#D4A24C',
      glass: '#8FD3F4',
      glow: '#00E5FF'
    },
    mars_crimson: {
      hull: '#C94038',
      trim: '#F0D8B8',
      heatshield: '#2A2528',
      steel: '#BCC4CE',
      rotor: '#E0AC48',
      glass: '#A4E2FA',
      glow: '#FF9E2C'
    },
    stealth_titanium: {
      hull: '#4B5564',
      trim: '#E89B2E',
      heatshield: '#1E232B',
      steel: '#9AA6B4',
      rotor: '#708498',
      glass: '#7CC6F0',
      glow: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const skirtH = 0.34 * S;
  const collarH = 0.08 * S;
  const ogiveH = coneHeight * 0.62 * S;
  const capH = coneHeight * 0.16 * S;
  const spireH = coneHeight * 0.14 * S;
  const rBase = 0.56 * S;
  const rSkirt = 0.52 * S;
  const rNeck = 0.24 * S;
  const rRotor = 0.32 * S;
  const ogiveBaseY = skirtH + collarH;
  const ogiveTopY = ogiveBaseY + ogiveH;
  const rotorY = ogiveBaseY + ogiveH * 0.78;
  const capTopY = ogiveTopY + capH;
  const portY = skirtH * 0.52;
  const rcsY = ogiveBaseY + ogiveH * 0.26;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, skirtH, collarH, ogiveH, capH, spireH,
    rBase, rSkirt, rNeck, rRotor,
    ogiveBaseY, ogiveTopY, rotorY, capTopY, portY, rcsY, smoothVal
  });

  const evalOgiveRadius = (u) => {
    const t = clamp(u, 0, 1, 0);
    const curve = Math.pow(1 - t, 0.72);
    return L.rNeck + (L.rSkirt - L.rNeck) * curve;
  };

  const matHull = makeMat('mat_nose_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.36, metalness: 0.14, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_nose_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.16
  });
  const matHeatshield = makeMat('mat_nose_heatshield', 'stone_mineral', {
    color: pal.heatshield, roughness: 0.88, metalness: 0.04, microKind: 'carbon_weave'
  });
  const matSteel = makeMat('mat_nose_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRotor = makeMat('mat_nose_rotor', 'metal_hardware', {
    color: pal.rotor, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_nose_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.22, transparent: true, opacity: 0.72, depthWrite: false
  });
  const matBeacon = makeMat('mat_nose_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_nose_hull) matByName.mat_nose_hull.color.set(p.hull);
    if (matByName.mat_nose_trim) matByName.mat_nose_trim.color.set(p.trim);
    if (matByName.mat_nose_heatshield) matByName.mat_nose_heatshield.color.set(p.heatshield);
    if (matByName.mat_nose_steel) matByName.mat_nose_steel.color.set(p.steel);
    if (matByName.mat_nose_rotor) matByName.mat_nose_rotor.color.set(p.rotor);
    if (matByName.mat_nose_glass) matByName.mat_nose_glass.color.set(p.glass);
    if (matByName.mat_nose_beacon) {
      matByName.mat_nose_beacon.color.set(g);
      setDayEmissive(matByName.mat_nose_beacon, g, 0.28);
      setNightEmissive(matByName.mat_nose_beacon, g, 1.50);
    }
  });

  // 1. Interstage Docking Skirt & Bolted Plinth
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, 0.06 * S],
    [L.rBase * 0.96, 0.08 * S],
    [L.rSkirt, L.skirtH - 0.02 * S],
    [L.rSkirt * 0.96, L.skirtH],
    [0, L.skirtH]
  ], 24);
  const skirtMesh = markNamedPart(makeMesh('nose_interstage_skirt', skirtGeo, matHeatshield));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, L.skirtH - 0.01 * S],
    [L.rSkirt * 1.035, L.skirtH - 0.01 * S],
    [L.rSkirt * 1.035, L.ogiveBaseY + 0.01 * S],
    [L.rSkirt * 0.99, L.ogiveBaseY + 0.02 * S],
    [0, L.ogiveBaseY + 0.02 * S]
  ], 24);
  const collarMesh = markNamedPart(makeMesh('nose_separation_collar', collarGeo, matTrim));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.075 * S, 0.085 * S, 0.012 * S, 1, L.smoothVal));
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const lug = makeMesh(`nose_skirt_bolt_${i + 1}`, lugGeo, matSteel);
    lug.position.set(Math.sin(ang) * (L.rBase - 0.02 * S), 0.055 * S, Math.cos(ang) * (L.rBase - 0.02 * S));
    lug.rotation.y = ang;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  // 2. Primary Tangent-Ogive Fairing Shell
  const ogivePts = [[0, L.ogiveBaseY]];
  const ogiveSteps = 12;
  for (let i = 0; i <= ogiveSteps; i++) {
    const u = i / ogiveSteps;
    ogivePts.push([evalOgiveRadius(u), L.ogiveBaseY + u * L.ogiveH]);
  }
  ogivePts.push([0, L.ogiveTopY]);
  const ogiveGeo = makeLatheProfile(ogivePts, 28);
  const ogiveMesh = markNamedPart(makeMesh('nose_ogive_shell', ogiveGeo, matHull));
  animGroup.add(ogiveMesh);
  ogiveGeo.dispose();

  // 3. Ablative Thermal Cap & Machined Pitot Spire
  const capGeo = makeLatheProfile([
    [0, L.ogiveTopY - 0.015 * S],
    [L.rNeck * 1.04, L.ogiveTopY - 0.015 * S],
    [L.rNeck * 1.01, L.ogiveTopY + L.capH * 0.25],
    [L.rNeck * 0.78, L.ogiveTopY + L.capH * 0.65],
    [L.rNeck * 0.36, L.ogiveTopY + L.capH * 0.92],
    [0.055 * S, L.capTopY],
    [0, L.capTopY]
  ], 22);
  const capMesh = markNamedPart(makeMesh('nose_ablative_cap', capGeo, matHeatshield));
  animGroup.add(capMesh);
  capGeo.dispose();

  const spireGeo = makeLatheProfile([
    [0, L.capTopY - 0.02 * S],
    [0.068 * S, L.capTopY - 0.02 * S],
    [0.068 * S, L.capTopY + 0.03 * S],
    [0.034 * S, L.capTopY + 0.045 * S],
    [0.026 * S, L.capTopY + L.spireH * 0.72],
    [0.014 * S, L.capTopY + L.spireH],
    [0, L.capTopY + L.spireH]
  ], 14);
  const spireMesh = markNamedPart(makeMesh('nose_pitot_spire', spireGeo, matSteel));
  animGroup.add(spireMesh);
  spireGeo.dispose();

  const tipBeacon = makeMesh('nose_apex_beacon', new THREE.SphereGeometry(0.026 * S, 10, 8), matBeacon, false);
  tipBeacon.position.set(0, L.capTopY + L.spireH + 0.012 * S, 0);
  animGroup.add(tipBeacon);

  // 4. Rotary Telemetry & Star-Tracker Collar (Zeroed Rest Pose, Continuous Y-Spin)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'telemetry_scanner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const cogPts = makeCogPoints(16, L.rRotor + 0.055 * S, L.rRotor + 0.015 * S, 0.45);
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cogPts, 0.072 * S, 0.010 * S, { axis: 'z', bevelSegments: 1 }));
  cogGeo.rotateX(Math.PI * 0.5);
  const rotorRing = markNamedPart(makeMesh('nose_rotor_ring', cogGeo, matRotor));
  rotorPivot.add(rotorRing);
  cogGeo.dispose();

  const podBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.076 * S, 0.095 * S, 0.014 * S, 1, L.smoothVal));
  const lensGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
  const ledGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (let i = 0; i < 3; i++) {
    const ang = (i / 3) * Math.PI * 2;
    const rPod = L.rRotor + 0.048 * S;
    const pod = makeMesh(`nose_scanner_pod_${i + 1}`, podBodyGeo, matRotor);
    pod.position.set(Math.sin(ang) * rPod, 0, Math.cos(ang) * rPod);
    pod.rotation.y = ang;
    rotorPivot.add(pod);

    const lens = makeMesh(`nose_scanner_lens_${i + 1}`, lensGeo, matGlass, false);
    lens.position.set(Math.sin(ang) * (rPod + 0.044 * S), 0.004 * S, Math.cos(ang) * (rPod + 0.044 * S));
    rotorPivot.add(lens);

    const led = makeMesh(`nose_scanner_led_${i + 1}`, ledGeo, matBeacon, false);
    led.position.set(Math.sin(ang) * (rPod + 0.012 * S), 0.042 * S, Math.cos(ang) * (rPod + 0.012 * S));
    rotorPivot.add(led);
  }
  podBodyGeo.dispose();
  lensGeo.dispose();
  ledGeo.dispose();

  // 5. Front Recessed Avionics Bay, Mission Crest Decal & Optical Viewport
  const bayY = L.ogiveBaseY + L.ogiveH * 0.22;
  const bayZ = evalOgiveRadius(0.22) - 0.02 * S;
  const bayGeo = makeRecessedPanel(0.30 * S, 0.24 * S, 0.085 * S, 0.032 * S, 0.026 * S, 0.012 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('nose_avionics_bay', bayGeo, matSteel));
  bayMesh.position.set(0, bayY, bayZ);
  bayMesh.rotation.x = -0.14;
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const matCrest = makeCanvasDecal('mat_nose_mission_patch', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141B26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8EEF4';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ORBIT-01', w * 0.5, h * 0.44, w * 0.62);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('FAIRING', w * 0.5, h * 0.62, w * 0.54);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.30, metalness: 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('nose_mission_patch', bayMesh, matCrest, [0.17 * S, 0.17 * S], {
    face: '+z', shape: 'circle', insideRecess: true, recessDepth: 0.022 * S, surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const viewY = L.ogiveBaseY + L.ogiveH * 0.52;
  const viewZ = evalOgiveRadius(0.52) - 0.015 * S;
  const viewBezelGeo = makeLatheProfile([
    [0.068 * S, 0],
    [0.108 * S, 0],
    [0.108 * S, 0.032 * S],
    [0.088 * S, 0.044 * S],
    [0.068 * S, 0.044 * S]
  ], 18);
  viewBezelGeo.rotateX(Math.PI * 0.5);
  const viewBezel = markNamedPart(makeMesh('nose_viewport_bezel', viewBezelGeo, matSteel));
  viewBezel.position.set(0, viewY, viewZ);
  viewBezel.rotation.x = -0.22;
  animGroup.add(viewBezel);
  viewBezelGeo.dispose();

  const viewGlass = makeMesh('nose_viewport_glass', new THREE.SphereGeometry(0.072 * S, 14, 10), matGlass, false);
  viewGlass.scale.set(1, 1, 0.52);
  viewGlass.position.set(0, viewY + 0.004 * S, viewZ + 0.022 * S);
  viewGlass.rotation.x = -0.22;
  animGroup.add(viewGlass);

  // 6. Left & Right Cryogenic Umbilical Ports
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.125 * S, 0],
    [0.125 * S, 0.032 * S],
    [0.092 * S, 0.032 * S],
    [0.092 * S, 0.135 * S],
    [0.115 * S, 0.135 * S],
    [0.115 * S, 0.165 * S],
    [0, 0.165 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const portMesh = markNamedPart(makeMesh(`nose_umbilical_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rSkirt - 0.025 * S), L.portY, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  // 7. Back-3/4 External Cryo Feedline & Thermal Radiator Louvers
  const cryoTubeGeo = makeTaperedTube([
    [0, L.skirtH * 0.35, -(L.rSkirt - 0.01 * S)],
    [0, L.ogiveBaseY + 0.05 * S, -(L.rSkirt + 0.045 * S)],
    [0, L.ogiveBaseY + L.ogiveH * 0.45, -(evalOgiveRadius(0.45) + 0.042 * S)],
    [0, L.ogiveBaseY + L.ogiveH * 0.62, -(evalOgiveRadius(0.62) - 0.02 * S)]
  ], [0.032 * S, 0.030 * S, 0.028 * S, 0.024 * S], 14, 10);
  const cryoTube = markNamedPart(makeMesh('nose_rear_cryo_pipe', cryoTubeGeo, matSteel));
  animGroup.add(cryoTube);
  cryoTubeGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.042 * S, 0.085 * S, 0.008 * S, 1, L.smoothVal));
  for (const [ci, uClamp] of [[1, 0.14], [2, 0.44]]) {
    const cMesh = makeMesh(`nose_cryo_clamp_${ci}`, clampGeo, matTrim);
    cMesh.position.set(0, L.ogiveBaseY + L.ogiveH * uClamp, -(evalOgiveRadius(uClamp) + 0.015 * S));
    animGroup.add(cMesh);
  }
  clampGeo.dispose();

  const louverGeo = makeRoundedBox(0.24 * S, 0.028 * S, 0.055 * S, 0.006 * S, 1, L.smoothVal);
  for (let i = 0; i < 3; i++) {
    const lMesh = makeMesh(`nose_rear_radiator_${i + 1}`, louverGeo, matHeatshield);
    lMesh.position.set(0, L.skirtH * 0.34 + i * 0.072 * S, -(L.rSkirt + 0.015 * S));
    animGroup.add(lMesh);
  }
  louverGeo.dispose();

  // 8. Hero Asymmetry: Starboard Flight Recorder Box & Whip Telemetry Mast (Below Rotor Sweep)
  const recAng = -Math.PI * 0.28;
  const recBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.16 * S, 0.095 * S, 0.014 * S, 1, L.smoothVal));
  const recBox = markNamedPart(makeMesh('nose_flight_recorder', recBoxGeo, matTrim));
  recBox.position.set(Math.sin(recAng) * (L.rSkirt + 0.012 * S), L.skirtH * 0.56, Math.cos(recAng) * (L.rSkirt + 0.012 * S));
  recBox.rotation.y = recAng;
  animGroup.add(recBox);
  recBoxGeo.dispose();

  const mastGeo = makeLatheProfile([
    [0, 0],
    [0.018 * S, 0],
    [0.014 * S, 0.04 * S],
    [0.008 * S, 0.34 * S],
    [0.015 * S, 0.36 * S],
    [0, 0.36 * S]
  ], 10);
  const mastMesh = makeMesh('nose_whip_mast', mastGeo, matSteel);
  mastMesh.position.set(Math.sin(recAng) * (L.rSkirt + 0.032 * S), L.skirtH * 0.72, Math.cos(recAng) * (L.rSkirt + 0.032 * S));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  // 9. Dual Navigation Strobe Beacons on Separation Collar
  const navGeo = new THREE.SphereGeometry(0.024 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const nav = makeMesh(`nose_nav_beacon_${sgn > 0 ? 'l' : 'r'}`, navGeo, matBeacon, false);
    nav.position.set(sgn * (L.rSkirt * 1.035), L.skirtH + L.collarH * 0.5, 0.14 * S);
    animGroup.add(nav);
  }
  navGeo.dispose();

  // 10. Parametric Stabilizer Strakes (finCount: 3..6)
  const finPts = [
    [-0.03 * S, 0],
    [0.16 * S, 0.04 * S],
    [0.14 * S, 0.18 * S],
    [-0.03 * S, 0.34 * S]
  ];
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.032 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
  for (let i = 0; i < finCount; i++) {
    const ang = (i / finCount) * Math.PI * 2 + Math.PI / finCount;
    const fin = makeMesh(`nose_stabilizer_strake_${i + 1}`, finGeo, matTrim);
    const rAnchor = L.rSkirt - 0.02 * S;
    fin.position.set(Math.sin(ang) * rAnchor, L.ogiveBaseY + 0.04 * S, Math.cos(ang) * rAnchor);
    fin.rotation.y = ang - Math.PI * 0.5;
    animGroup.add(fin);
  }
  finGeo.dispose();

  // 11. Optional Quad RCS Vernier Thruster Pods (hasRcsPods)
  if (hasRcsPods) {
    const rcsBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.18 * S, 0.095 * S, 0.016 * S, 1, L.smoothVal));
    const nozzleGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.016 * S, 0.022 * S],
      [0.034 * S, 0.068 * S],
      [0, 0.068 * S]
    ], 12);
    const rRcs = evalOgiveRadius(0.26) - 0.015 * S;
    const rcsAngles = [Math.PI * 0.25, -Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75];
    for (let i = 0; i < rcsAngles.length; i++) {
      const ang = rcsAngles[i];
      const sinA = Math.sin(ang);
      const cosA = Math.cos(ang);
      const pod = makeMesh(`nose_rcs_pod_${i + 1}`, rcsBodyGeo, matHeatshield);
      pod.position.set(sinA * rRcs, L.rcsY, cosA * rRcs);
      pod.rotation.y = ang;
      animGroup.add(pod);

      const nozUp = makeMesh(`nose_rcs_nozzle_up_${i + 1}`, nozzleGeo, matSteel);
      nozUp.position.set(sinA * (rRcs + 0.035 * S), L.rcsY + 0.08 * S, cosA * (rRcs + 0.035 * S));
      animGroup.add(nozUp);

      const nozDn = makeMesh(`nose_rcs_nozzle_dn_${i + 1}`, nozzleGeo, matSteel);
      nozDn.position.set(sinA * (rRcs + 0.035 * S), L.rcsY - 0.08 * S, cosA * (rRcs + 0.035 * S));
      nozDn.rotation.x = Math.PI;
      animGroup.add(nozDn);

      addSocket(`thruster_fx_${i + 1}`, animGroup, [sinA * (rRcs + 0.055 * S), L.rcsY - 0.14 * S, cosA * (rRcs + 0.055 * S)], [Math.PI, ang, 0], {
        accepts: ['vfx_thruster']
      });
    }
    rcsBodyGeo.dispose();
    nozzleGeo.dispose();
  }

  // 12. Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rSkirt + 0.14 * S), L.portY, 0], [0, -Math.PI * 0.5, 0], { accepts: ['pipe_port'] });
  addSocket('port_b', animGroup, [L.rSkirt + 0.14 * S, L.portY, 0], [0, Math.PI * 0.5, 0], { accepts: ['pipe_port'] });

  addAutoCollider([skirtMesh, collarMesh, ogiveMesh], {
    name: 'col_nose_fairing_body',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([capMesh, spireMesh], {
    name: 'col_nose_apex_spire',
    type: 'capsule',
    axis: 'y',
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