// Asset: elevon_control_flap | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Articulated aerospace elevon airfoil, coupled telescoping hydraulic rams, rotary servo gear & trim tab

export const meta = {
  id: 'elevon_control_flap',
  name: 'Elevon Control Flap',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'hinged_control_surface', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['elevon', 'flap', 'aerospace', 'spacecraft', 'aircraft', 'wing', 'hydraulic', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left rear hydraulic supply manifold port on wing-spar bulkhead',
    port_b: 'Right rear hydraulic return manifold port on wing-spar bulkhead'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_ceramic',
      options: ['orbital_ceramic', 'stealth_titanium', 'experimental_hazard']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    flapSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.10,
      max: 1.90,
      step: 0.05
    },
    hasTrimTab: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deflectionDeg: {
      type: 'number',
      group: 'state',
      default: 0,
      min: -30,
      max: 30,
      step: 5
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
      label: 'Orbital Ceramic Elevon',
      values: { colorway: 'orbital_ceramic', accentColor: '', flapSpan: 1.48, hasTrimTab: true, deflectionDeg: 0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Flap',
      values: { colorway: 'stealth_titanium', accentColor: '', flapSpan: 1.10, hasTrimTab: false, deflectionDeg: -15, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide-Span Test Elevon',
      values: { colorway: 'experimental_hazard', accentColor: '', flapSpan: 1.90, hasTrimTab: true, deflectionDeg: 20, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Telemetry Active',
      values: { colorway: 'stealth_titanium', accentColor: '#00E5FF', flapSpan: 1.55, hasTrimTab: true, deflectionDeg: 15, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Clean Trimless Elevon',
      values: { colorway: 'experimental_hazard', accentColor: '#FF9E2C', flapSpan: 1.65, hasTrimTab: false, deflectionDeg: -25, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'delta_wing_root_spar',
    'orbital_rcs_thruster_pod',
    'hydraulic_flap_actuator',
    'space_hangar_test_console'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_ceramic', 'stealth_titanium', 'experimental_hazard'], 'orbital_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const flapSpan = clamp(options.flapSpan, 1.10, 1.90, 1.48);
  const hasTrimTab = options.hasTrimTab !== undefined ? Boolean(options.hasTrimTab) : true;
  const deflectionDeg = clamp(options.deflectionDeg, -30, 30, 0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({ colorway, accentColor, flapSpan, hasTrimTab, deflectionDeg, nightMode, scale: S });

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
    orbital_ceramic:     { skin: '#E6ECF2', housing: '#3B4350', thermal: '#2B3038', alloy: '#D4A24C', stripe: '#E05A2B', glow: '#00E5FF' },
    stealth_titanium:    { skin: '#4D5562', housing: '#2D333D', thermal: '#1E222A', alloy: '#9AA8B8', stripe: '#38BDF8', glow: '#38BDF8' },
    experimental_hazard: { skin: '#E8A82A', housing: '#343A44', thermal: '#262B33', alloy: '#C4CDD6', stripe: '#D93829', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const span = flapSpan * S;
  const halfSpan = span * 0.5;
  const sparW = Math.min(span * 0.86, 1.48 * S);
  const sparH = 0.44 * S;
  const sparD = 0.38 * S;
  const sparZ = -0.34 * S;
  const baseW = sparW + 0.24 * S;
  const baseH = 0.14 * S;
  const baseD = 0.72 * S;
  const baseZ = -0.26 * S;
  const hingeY = baseH + 0.56 * S;
  const hingeZ = -0.02 * S;
  const flapChord = 0.72 * S;
  const trimChord = 0.16 * S;
  const pistonX = span * 0.23;
  const rGear = 0.155 * S;
  const rPin = 0.028 * S;
  const rPistonCyl = 0.032 * S;
  const rPistonRod = 0.017 * S;
  const sm = roleProfile.smoothness || 2.5;
  const bSeg = roleProfile.bevelSegments || 2;

  const L = strictLayout({
    S, span, halfSpan, sparW, sparH, sparD, sparZ,
    baseW, baseH, baseD, baseZ, hingeY, hingeZ,
    flapChord, trimChord, pistonX, rGear, rPin, rPistonCyl, rPistonRod, sm, bSeg
  });

  const matBase = makeMat('mat_elevon_base', 'stone_mineral', {
    color: '#252A32', roughness: 0.88, metalness: 0.04
  });
  const matThermal = makeMat('mat_elevon_thermal', 'secondary_trim', {
    color: pal.thermal, roughness: 0.78, metalness: 0.06, microKind: 'carbon_weave'
  });
  const matSkin = makeMat('mat_elevon_skin', 'primary_surface', {
    color: pal.skin, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines'
  });
  const matHousing = makeMat('mat_elevon_housing', 'metal_hardware', {
    color: pal.housing, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84, microKind: 'metal'
  });
  const matAlloy = makeMat('mat_elevon_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matStripe = makeMat('mat_elevon_stripe', 'cloth_accent', {
    color: pal.stripe, roughness: 0.42, metalness: 0.10
  });
  const matChrome = makeMat('mat_elevon_chrome', 'metal_hardware', {
    color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlow = makeMat('mat_elevon_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_elevon_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#3FB950';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.75);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EF4444';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYD PSI', w * 0.5, h * 0.76, w * 0.56);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20, nightUseAccent: true
  });

  const matTopStencil = makeCanvasDecal('mat_elevon_top_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = pal.stripe;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NO STEP', w * 0.5, h * 0.48, w - 64);
    ctx2d.fillStyle = pal.stripe;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ELEVON-01', w * 0.5, h * 0.78, w - 64);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.08 });

  const matRearStencil = makeCanvasDecal('mat_elevon_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F59E0B';
    for (let i = -2; i < 10; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 48, 0);
      ctx2d.lineTo(i * 48 + 24, 0);
      ctx2d.lineTo(i * 48 + 4, 34);
      ctx2d.lineTo(i * 48 - 20, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('3000 PSI SERVO', w * 0.5, h * 0.76, w - 32);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_ceramic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_elevon_skin) matByName.mat_elevon_skin.color.set(p.skin);
    if (matByName.mat_elevon_housing) matByName.mat_elevon_housing.color.set(p.housing);
    if (matByName.mat_elevon_thermal) matByName.mat_elevon_thermal.color.set(p.thermal);
    if (matByName.mat_elevon_alloy) matByName.mat_elevon_alloy.color.set(p.alloy);
    if (matByName.mat_elevon_stripe) matByName.mat_elevon_stripe.color.set(p.stripe);
    if (matByName.mat_elevon_beacon) {
      matByName.mat_elevon_beacon.color.set(g);
      setDayEmissive(matByName.mat_elevon_beacon, g, 0.25);
      setNightEmissive(matByName.mat_elevon_beacon, g, 1.50);
    }
    if (matByName.mat_elevon_gauge_decal) {
      setDayEmissive(matByName.mat_elevon_gauge_decal, g, 0.22);
      setNightEmissive(matByName.mat_elevon_gauge_decal, g, 1.20);
    }
  });

  // 1. Ground Test Plinth & Wing-Spar Bulkhead
  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, L.bSeg, L.sm);
  const plinthMesh = markNamedPart(makeMesh('elevon_test_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, L.baseZ);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.052 * S, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`elevon_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matAlloy);
      bolt.position.set(sx * (L.baseW * 0.43), L.baseH + 0.012 * S, L.baseZ + sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const stanchionH = L.hingeY - L.baseH - L.sparH * 0.35;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, stanchionH + 0.06 * S, 0.28 * S, 0.018 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const stanchion = makeMesh(`elevon_spar_stand_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matHousing);
    stanchion.position.set(sgn * (L.sparW * 0.34), L.baseH + stanchionH * 0.5, L.sparZ);
    animGroup.add(stanchion);
  }
  stanchionGeo.dispose();

  const sparGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sparW, L.sparH, L.sparD, 0.032 * S, L.bSeg, L.sm));
  const sparMesh = markNamedPart(makeMesh('elevon_spar_bulkhead', sparGeo, matHousing));
  sparMesh.position.set(0, L.hingeY + 0.06 * S, L.sparZ);
  animGroup.add(sparMesh);
  sparGeo.dispose();

  const sparFrontZ = L.sparZ + L.sparD * 0.5;
  const sparRearZ = L.sparZ - L.sparD * 0.5;
  const sparTopY = L.hingeY + 0.06 * S + L.sparH * 0.5;

  // Recessed rear inspection bay (strictly proud of rear spar face)
  const bayGeo = makeRecessedPanel(L.sparW * 0.54, L.sparH * 0.46, 0.05 * S, 0.032 * S, 0.030 * S, 0.008 * S, { upAxis: '-z' });
  const bayMesh = markNamedPart(makeMesh('elevon_spar_recess_bay', bayGeo, matThermal));
  bayMesh.position.set(0, L.hingeY + 0.02 * S, sparRearZ - 0.025 * S);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  mountSurfaceDecal('elevon_rear_stencil', sparMesh, matRearStencil, [0.34 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [0, 0.155 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top cooling fins on spar bulkhead
  const finGeo = makeRoundedBox(L.sparW * 0.42, 0.026 * S, 0.045 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < 4; i++) {
    const fin = makeMesh(`elevon_cooling_fin_${i + 1}`, finGeo, matThermal);
    fin.position.set(-0.08 * S, sparTopY + 0.010 * S, L.sparZ - 0.10 * S + i * 0.065 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Rear hydraulic manifold pipe flanges (port_a, port_b) + curved braided lines
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.030 * S], [0.064 * S, 0.030 * S],
    [0.064 * S, 0.135 * S], [0.048 * S, 0.135 * S], [0.048 * S, 0.090 * S], [0, 0.090 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const px = sgn * (L.sparW * 0.32);
    const flange = makeMesh(`elevon_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matAlloy);
    flange.rotation.x = -Math.PI * 0.5;
    flange.position.set(px, L.hingeY - 0.08 * S, sparRearZ + 0.012 * S);
    animGroup.add(flange);

    const conduitGeo = makeTaperedTube([
      [px, L.hingeY - 0.08 * S, sparRearZ - 0.04 * S],
      [px * 0.92, L.hingeY + 0.16 * S, L.sparZ - 0.04 * S],
      [sgn * L.pistonX, L.hingeY + 0.22 * S, sparFrontZ - 0.03 * S]
    ], 0.018 * S, 12, 8);
    const conduit = makeMesh(`elevon_hydraulic_conduit_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matThermal);
    animGroup.add(conduit);
    conduitGeo.dispose();
  }
  flangeGeo.dispose();

  // 2. Rotary Servo Drive Gear (+X side of spar bulkhead -> gear_pivot)
  const servoHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.26 * S, 0.24 * S, 0.022 * S, 1, 2.5));
  const servoHousing = markNamedPart(makeMesh('elevon_servo_housing', servoHousingGeo, matHousing));
  servoHousing.position.set(L.sparW * 0.5 + 0.032 * S, L.hingeY + 0.02 * S, L.sparZ);
  animGroup.add(servoHousing);
  servoHousingGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.sparW * 0.5 + 0.115 * S, L.hingeY + 0.02 * S, L.sparZ], {
    role: 'servo_drive_gear',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGear, L.rGear * 0.78, 0.45),
    0.056 * S, 0.008 * S, { axis: 'x', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('elevon_servo_gear', cogGeo, matAlloy)));
  cogGeo.dispose();

  const hubGeo = makeLatheProfile([
    [0, -0.048 * S], [0.054 * S, -0.048 * S], [0.054 * S, 0.048 * S], [0, 0.048 * S]
  ], 12);
  hubGeo.rotateZ(-Math.PI * 0.5);
  gearPivot.add(makeMesh('elevon_servo_hub', hubGeo, matHousing));
  hubGeo.dispose();

  // Circular Pressure Gauge (front-center of spar header) + Localized Status Beacon
  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [0.092 * S, 0], [0.092 * S, 0.038 * S], [0.080 * S, 0.044 * S], [0, 0.044 * S]
  ], 16);
  gaugeBezelGeo.rotateX(Math.PI * 0.5);
  const gaugeBezel = markNamedPart(makeMesh('elevon_gauge_bezel', gaugeBezelGeo, matAlloy));
  gaugeBezel.position.set(0, L.hingeY + 0.17 * S, sparFrontZ - 0.012 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('elevon_pressure_gauge', gaugeBezel, matGaugeDecal, [0.142 * S, 0.142 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.058 * S, 0.030 * S], [0.042 * S, 0.046 * S], [0, 0.046 * S]
  ], 12);
  const beaconBase = makeMesh('elevon_beacon_base', beaconBaseGeo, matHousing);
  beaconBase.position.set(L.sparW * 0.34, sparTopY - 0.006 * S, L.sparZ);
  const beaconDome = makeMesh('elevon_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 8), matGlow, false);
  beaconDome.position.set(L.sparW * 0.34, sparTopY + 0.052 * S, L.sparZ);
  animGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  // 3. Hinge Clevises & Titanium Torque Pin
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.105 * S, 0.18 * S, 0.014 * S, 1, 2.5));
  const clevisXs = [-L.sparW * 0.38, 0, L.sparW * 0.38];
  for (const [ci, cx] of clevisXs.entries()) {
    const clevis = makeMesh(`elevon_hinge_clevis_${ci + 1}`, clevisGeo, matHousing);
    clevis.position.set(cx, L.hingeY, (sparFrontZ + L.hingeZ) * 0.5 - 0.01 * S);
    animGroup.add(clevis);
  }
  clevisGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin, L.rPin, L.span * 0.96, 12);
  pinGeo.rotateZ(Math.PI * 0.5);
  const pinMesh = markNamedPart(makeMesh('elevon_hinge_pin', pinGeo, matChrome));
  pinMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(pinMesh);
  pinGeo.dispose();

  // Upper actuator anchor brackets on spar bulkhead
  const anchorBrktGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.085 * S, 0.085 * S, 0.012 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const brkt = makeMesh(`elevon_piston_anchor_${sgn > 0 ? 'l' : 'r'}`, anchorBrktGeo, matAlloy);
    brkt.position.set(sgn * L.pistonX, L.hingeY + 0.21 * S, sparFrontZ + 0.012 * S);
    animGroup.add(brkt);
  }
  anchorBrktGeo.dispose();

  // 4. Articulated Elevon Control Flap (elevon_flap_pivot + Zeroed Rest Pose Offset)
  const deflectRad = THREE.MathUtils.degToRad(deflectionDeg);
  const elevonPivot = markNamedPart(mountPivotAtLocal('elevon_flap_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'control_surface_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-35, 35] }
  }));
  const flapOffset = makeOffsetGroup(elevonPivot, 'elevon_deflect_offset', { rot: [deflectRad, 0, 0] });

  const airfoilPts = [
    [-0.070 * S,  0.036 * S],
    [-0.010 * S,  0.080 * S],
    [ 0.160 * S,  0.092 * S],
    [ 0.440 * S,  0.064 * S],
    [ L.flapChord,  0.022 * S],
    [ L.flapChord, -0.020 * S],
    [ 0.440 * S, -0.046 * S],
    [ 0.160 * S, -0.068 * S],
    [-0.010 * S, -0.064 * S],
    [-0.070 * S, -0.034 * S]
  ];
  const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    airfoilPts, L.span, 0.016 * S,
    { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: L.bSeg, smoothBevel: true }
  ));
  const flapMesh = markNamedPart(makeMesh('elevon_airfoil_body', flapGeo, matSkin));
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  // Leading-edge aerodynamic torque collar
  const collarGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, L.span * 0.94, 12);
  collarGeo.rotateZ(Math.PI * 0.5);
  const collarMesh = makeMesh('elevon_leading_collar', collarGeo, matThermal);
  collarMesh.position.set(0, 0.004 * S, -0.018 * S);
  flapOffset.add(collarMesh);
  collarGeo.dispose();

  // Top composite inspection panels + underside ceramic TPS thermal pads + wingtip LEDs
  const ribPanelGeo = makeRoundedBox(L.span * 0.24, 0.016 * S, L.flapChord * 0.42, 0.006 * S, 1, 2.5);
  const thermalPadGeo = makeRoundedBox(L.span * 0.38, 0.016 * S, L.flapChord * 0.62, 0.006 * S, 1, 2.5);
  const tipLedGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const hornGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0.04 * S, 0.02 * S], [0.16 * S, 0.165 * S], [0.25 * S, 0.160 * S], [0.32 * S, 0.02 * S]],
    0.038 * S, 0.007 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';

    const ribPanel = makeMesh(`elevon_rib_panel_${sideTag}`, ribPanelGeo, matStripe);
    ribPanel.position.set(sgn * (L.span * 0.34), 0.072 * S, L.flapChord * 0.48);
    ribPanel.rotation.x = 0.11;
    flapOffset.add(ribPanel);

    const thermalPad = makeMesh(`elevon_thermal_pad_${sideTag}`, thermalPadGeo, matThermal);
    thermalPad.position.set(sgn * (L.span * 0.23), -0.052 * S, L.flapChord * 0.46);
    thermalPad.rotation.x = -0.085;
    flapOffset.add(thermalPad);

    const horn = markNamedPart(makeMesh(`elevon_horn_${sideTag}`, hornGeo, matAlloy));
    horn.position.set(sgn * L.pistonX, 0, 0);
    flapOffset.add(horn);

    const tipLed = makeMesh(`elevon_tip_led_${sideTag}`, tipLedGeo, matGlow, false);
    tipLed.position.set(sgn * (L.halfSpan + 0.010 * S), 0.006 * S, L.flapChord * 0.72);
    flapOffset.add(tipLed);
  }
  ribPanelGeo.dispose();
  thermalPadGeo.dispose();
  tipLedGeo.dispose();
  hornGeo.dispose();

  mountSurfaceDecal('elevon_top_stencil', flapMesh, matTopStencil, [L.span * 0.28, L.flapChord * 0.30], {
    face: '+y',
    offsetUV: [0, -0.06 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: flapOffset
  });

  // 5. Coupled Telescoping Hydraulic Actuators (look_at_pair across elevon_flap_pivot)
  for (const sgn of [-1, 1]) {
    buildTelescopingPiston(
      `elevon_piston_${sgn > 0 ? 'l' : 'r'}`,
      animGroup,
      [sgn * L.pistonX, L.hingeY + 0.215 * S, sparFrontZ + 0.018 * S],
      flapOffset,
      [sgn * L.pistonX, 0.145 * S, 0.195 * S],
      [L.rPistonCyl, L.rPistonRod],
      { cylinder: matHousing, rod: matChrome },
      { embed: 0.015 * S, overlapRatio: 0.36, maxStrokeRatio: 1.85 }
    );
  }

  // 6. Optional Articulated Trailing-Edge Trim Tab & Wingtip Fences (hasTrimTab structure knob)
  if (hasTrimTab) {
    const trimSpan = L.span * 0.56;
    const trimPivot = markNamedPart(mountPivotAtLocal('trim_tab_pivot', flapOffset, [0, 0.001 * S, L.flapChord + 0.012 * S], {
      role: 'trim_tab_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-25, 25] }
    }));
    const trimOffset = makeOffsetGroup(trimPivot, 'trim_tab_offset', { rot: [-deflectRad * 0.45, 0, 0] });

    const trimPts = [
      [-0.012 * S,  0.018 * S],
      [ L.trimChord,  0.007 * S],
      [ L.trimChord, -0.007 * S],
      [-0.012 * S, -0.016 * S]
    ];
    const trimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      trimPts, trimSpan, 0.006 * S,
      { axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 1, smoothBevel: true }
    ));
    trimOffset.add(markNamedPart(makeMesh('elevon_trim_tab', trimGeo, matStripe)));
    trimGeo.dispose();

    const trimKnuckleGeo = makeRoundedBox(0.036 * S, 0.034 * S, 0.056 * S, 0.006 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const knuckle = makeMesh(`elevon_trim_hinge_${sgn > 0 ? 'l' : 'r'}`, trimKnuckleGeo, matAlloy);
      knuckle.position.set(sgn * (trimSpan * 0.36), 0.001 * S, L.flapChord + 0.002 * S);
      flapOffset.add(knuckle);
    }
    trimKnuckleGeo.dispose();

    makeStrutBetween(
      'elevon_trim_linkage',
      [0, 0.056 * S, L.flapChord - 0.14 * S],
      [0, 0.016 * S, L.flapChord + 0.065 * S],
      0.011 * S,
      matChrome,
      { embed: 0.012 * S, parent: flapOffset }
    );

    const fencePts = [
      [-0.08 * S,  0.115 * S],
      [ L.flapChord + 0.04 * S,  0.055 * S],
      [ L.flapChord + 0.04 * S, -0.048 * S],
      [-0.08 * S, -0.088 * S]
    ];
    const fenceGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      fencePts, 0.022 * S, 0.006 * S,
      { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    for (const sgn of [-1, 1]) {
      const fence = makeMesh(`elevon_tip_fence_${sgn > 0 ? 'l' : 'r'}`, fenceGeo, matHousing);
      fence.position.set(sgn * (L.halfSpan + 0.014 * S), 0, 0);
      flapOffset.add(fence);
    }
    fenceGeo.dispose();
  }

  // 7. Standard Machinery Pipe Ports & Analytical Colliders
  addSocket('port_a', animGroup, [-L.sparW * 0.32, L.hingeY - 0.08 * S, sparRearZ - 0.125 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.sparW * 0.32, L.hingeY - 0.08 * S, sparRearZ - 0.125 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([plinthMesh, sparMesh], {
    name: 'col_elevon_spar_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(flapOffset, {
    name: 'col_elevon_flap_surface',
    type: 'box',
    parentNode: flapOffset,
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