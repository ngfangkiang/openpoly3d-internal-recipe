// Asset: orbital_heat_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Aerospace ablative TPS heat shield dish on a cantilevered rear gantry cradle with concentric Z-axis rotor_pivot.
// Kinematics: Concentric rotor_pivot (Z idle spin) + apex core_pivot + rear umbilical pipe ports (port_a, port_b).

export const meta = {
  id: 'orbital_heat_shield',
  name: 'Orbital Ablative Heat Shield',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_hardware', 'customizable_colorway'],
  sceneTags: ['space', 'heat_shield', 'aerospace', 'ablative', 'thermal', 'machinery', 'scifi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left umbilical coolant flange on the gantry plinth',
    port_b: 'Right umbilical coolant flange on the gantry plinth',
    thermal_fx: 'Apex stagnation sensor core for re-entry thermal or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pica_carbon',
      options: ['pica_carbon', 'apollo_gold', 'orbital_ceramic']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.94,
      step: 0.04
    },
    tileSegments: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasAeroFlaps: {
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'PICA-X Carbon Shield',
      values: { colorway: 'pica_carbon', accentColor: '', shieldRadius: 0.78, tileSegments: 8, hasAeroFlaps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Probe Shield',
      values: { colorway: 'orbital_ceramic', accentColor: '', shieldRadius: 0.62, tileSegments: 6, hasAeroFlaps: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Crew Aeroshell',
      values: { colorway: 'apollo_gold', accentColor: '', shieldRadius: 0.94, tileSegments: 12, hasAeroFlaps: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Re-Entry Thermal Glow',
      values: { colorway: 'pica_carbon', accentColor: '#FF9E2C', shieldRadius: 0.82, tileSegments: 10, hasAeroFlaps: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Ceramic Dish',
      values: { colorway: 'orbital_ceramic', accentColor: '#00E5FF', shieldRadius: 0.74, tileSegments: 8, hasAeroFlaps: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_docking_ring',
    'spacecraft_thruster_cluster',
    'solar_wing_array',
    'cryo_propellant_tank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pica_carbon', 'apollo_gold', 'orbital_ceramic'], 'pica_carbon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldRadius = clamp(options.shieldRadius, 0.62, 0.94, 0.78);
  const tileSegments = clampInt(options.tileSegments, 6, 12, 8);
  const hasAeroFlaps = options.hasAeroFlaps !== undefined ? Boolean(options.hasAeroFlaps) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldRadius, tileSegments, hasAeroFlaps, nightMode, scale: S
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
    pica_carbon:     { tile: '#323842', tileAlt: '#4A5260', frame: '#3A414A', titanium: '#B8C4D0', foil: '#D4A24C', base: '#252932', glow: '#FF9E2C' },
    apollo_gold:     { tile: '#5A4638', tileAlt: '#785D4A', frame: '#363C46', titanium: '#C8D0D8', foil: '#E6B84C', base: '#242830', glow: '#00E5FF' },
    orbital_ceramic: { tile: '#DCE4EC', tileAlt: '#9AA6B4', frame: '#3A414A', titanium: '#B8C4D0', foil: '#D4A24C', base: '#262B34', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pica_carbon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rShield = shieldRadius * S;
  const flapSpan = hasAeroFlaps ? 0.13 * S : 0;
  const rFlapOuter = rShield + flapSpan;
  const footH = 0.055 * S;
  const baseH = 0.17 * S;
  const baseTopY = footH + baseH;
  const baseW = Math.max(1.26 * S, rShield * 1.62);
  const baseD = 1.08 * S;
  const axleY = baseTopY + rFlapOuter + 0.13 * S;
  const apexH = rShield * 0.30;
  const dishBackD = 0.14 * S;
  const rotorZ = 0.24 * S;
  const cradleRearZ = rotorZ - dishBackD - 0.18 * S;
  const rSpindle = 0.13 * S;
  const rHub = rShield * 0.34;
  const rApex = rShield * 0.20;
  const rGauge = 0.095 * S;

  const L = strictLayout({
    S, rShield, flapSpan, rFlapOuter, footH, baseH, baseTopY, baseW, baseD,
    axleY, apexH, dishBackD, rotorZ, cradleRearZ, rSpindle, rHub, rApex, rGauge,
    tileSegments, hasAeroFlaps
  });

  const evalDomeZ = (rVal) => {
    const u = Math.min(1, Math.max(0, rVal / L.rShield));
    return L.apexH * (1 - u * u);
  };

  const matBase = makeMat('mat_shield_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matFrame = makeMat('mat_shield_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matTile = makeMat('mat_shield_tile', 'primary_surface', {
    color: pal.tile, roughness: 0.72, metalness: 0.06, aoAxis: 'radial_z', microKind: 'carbon_weave'
  });
  const matTileAlt = makeMat('mat_shield_tile_alt', 'secondary_trim', {
    color: pal.tileAlt, roughness: 0.64, metalness: 0.10, aoAxis: 'radial_z', microKind: 'panel_lines'
  });
  const matTitanium = makeMat('mat_shield_titanium', 'metal_hardware', {
    color: pal.titanium, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matTitaniumStatic = makeMat('mat_shield_titanium_static', 'metal_hardware', {
    color: pal.titanium, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoil = makeMat('mat_shield_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_z'
  });
  const matGlow = makeMat('mat_shield_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pica_carbon;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_base) matByName.mat_shield_base.color.set(p.base);
    if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
    if (matByName.mat_shield_tile) matByName.mat_shield_tile.color.set(p.tile);
    if (matByName.mat_shield_tile_alt) matByName.mat_shield_tile_alt.color.set(p.tileAlt);
    if (matByName.mat_shield_titanium) matByName.mat_shield_titanium.color.set(p.titanium);
    if (matByName.mat_shield_titanium_static) matByName.mat_shield_titanium_static.color.set(p.titanium);
    if (matByName.mat_shield_foil) matByName.mat_shield_foil.color.set(p.foil);
    if (matByName.mat_shield_glow) {
      matByName.mat_shield_glow.color.set(g);
      setDayEmissive(matByName.mat_shield_glow, g, 0.25);
      setNightEmissive(matByName.mat_shield_glow, g, 1.55);
    }
  });

  // 1. Static Aerospace Ground-Support Cradle (strictly clear of Z-axis rotor sweep)
  const cradleGroup = markNamedPart(new THREE.Group());
  cradleGroup.name = 'shield_cradle_assembly';
  animGroup.add(cradleGroup);

  const smoothVal = roleProfile.smoothness || 2.5;
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.032 * S, 2, smoothVal));
  const plinthMesh = markNamedPart(makeMesh('shield_cradle_base', plinthGeo, matBase));
  plinthMesh.position.set(0, L.footH + L.baseH * 0.5, -0.06 * S);
  cradleGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.86, 0.036 * S, L.baseD * 0.82, 0.012 * S, 1, 2.6));
  const deckTrim = makeMesh('shield_cradle_deck', deckTrimGeo, matFrame);
  deckTrim.position.set(0, L.baseTopY + 0.012 * S, -0.06 * S);
  cradleGroup.add(deckTrim);
  deckTrimGeo.dispose();

  const jackGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.022 * S],
    [0.065 * S, 0.032 * S], [0.065 * S, L.footH + 0.018 * S], [0, L.footH + 0.018 * S]
  ], 10);
  const boltGeo = makeRoundedBox(0.052 * S, 0.034 * S, 0.052 * S, 0.008 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.42);
      const fz = -0.06 * S + sz * (L.baseD * 0.39);
      const jack = makeMesh(`shield_jack_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, jackGeo, matFrame);
      jack.position.set(fx, 0, fz);
      cradleGroup.add(jack);

      const bolt = makeMesh(`shield_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matTitaniumStatic);
      bolt.position.set(fx, L.baseTopY + 0.014 * S, fz);
      cradleGroup.add(bolt);
    }
  }
  jackGeo.dispose();
  boltGeo.dispose();

  // Umbilical cooling flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.095 * S, 0.035 * S],
    [0.14 * S, 0.035 * S], [0.14 * S, 0.072 * S],
    [0.105 * S, 0.072 * S], [0.105 * S, 0.165 * S], [0.075 * S, 0.165 * S], [0, 0.155 * S]
  ], 14);
  const portY = L.footH + L.baseH * 0.52;
  const portZ = L.cradleRearZ - 0.04 * S;
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`shield_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.baseW * 0.5 - 0.025 * S), portY, portZ);
    cradleGroup.add(port);
  }
  flangeGeo.dispose();

  // Twin beveled A-frame trunnion stanchions behind the dish sweep plane
  const armSpanX = L.baseW * 0.30;
  const stanchionH = L.axleY - L.baseTopY;
  const stanchionPts = [
    [-0.14 * S, 0], [0.14 * S, 0],
    [0.09 * S, stanchionH * 0.65], [0.085 * S, stanchionH + 0.08 * S],
    [-0.085 * S, stanchionH + 0.08 * S], [-0.09 * S, stanchionH * 0.65]
  ];
  const stanchionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stanchionPts, 0.095 * S, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const arm = markNamedPart(makeMesh(`shield_trunnion_${sgn > 0 ? 'l' : 'r'}`, stanchionGeo, matFrame));
    arm.position.set(sgn * armSpanX, L.baseTopY - 0.012 * S, L.cradleRearZ);
    cradleGroup.add(arm);

    makeStrutBetween(
      `shield_brace_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (armSpanX + 0.09 * S), L.baseTopY + 0.01 * S, L.cradleRearZ - 0.24 * S],
      [sgn * (armSpanX * 0.92), L.axleY - 0.08 * S, L.cradleRearZ],
      [0.036 * S, 0.028 * S],
      matTitaniumStatic,
      { embed: 0.02 * S, radialSeg: 8, parent: cradleGroup }
    );
  }
  stanchionGeo.dispose();

  // Upper horizontal gimbal yoke beam + cantilevered spindle drive housing
  const yokeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(armSpanX * 2.28, 0.16 * S, 0.16 * S, 0.02 * S, 2, 2.5));
  const yokeBeam = markNamedPart(makeMesh('shield_gimbal_yoke', yokeBeamGeo, matFrame));
  yokeBeam.position.set(0, L.axleY, L.cradleRearZ);
  cradleGroup.add(yokeBeam);
  yokeBeamGeo.dispose();

  const spindleLen = (L.rotorZ - L.cradleRearZ) + 0.04 * S;
  const spindleGeo = makeLatheProfile([
    [0, -0.10 * S], [L.rSpindle * 1.32, -0.10 * S], [L.rSpindle * 1.32, 0.08 * S],
    [L.rSpindle * 1.05, 0.11 * S], [L.rSpindle * 1.05, spindleLen], [0, spindleLen]
  ], 16);
  spindleGeo.rotateX(Math.PI * 0.5);
  const spindleMesh = markNamedPart(makeMesh('shield_spindle_housing', spindleGeo, matTitaniumStatic));
  spindleMesh.position.set(0, L.axleY, L.cradleRearZ);
  cradleGroup.add(spindleMesh);
  spindleGeo.dispose();

  // Rear telemetry & thermal-monitoring cabinet (Back-3/4 focal detail)
  const cabW = armSpanX * 1.52;
  const cabH = Math.min(0.42 * S, stanchionH * 0.52);
  const cabD = 0.26 * S;
  const cabGeo = bakeConvexEdgeHighlight(makeRoundedBox(cabW, cabH, cabD, 0.024 * S, 2, 2.55));
  const cabMesh = markNamedPart(makeMesh('shield_telemetry_box', cabGeo, matFrame));
  cabMesh.position.set(0, L.baseTopY + cabH * 0.5 + 0.015 * S, L.cradleRearZ - 0.16 * S);
  cradleGroup.add(cabMesh);
  cabGeo.dispose();

  // Circular thermal gauge boss on rear face of telemetry cabinet
  const gaugeBossGeo = makeLatheProfile([
    [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.026 * S],
    [L.rGauge * 0.96, 0.036 * S], [0, 0.036 * S]
  ], 18);
  gaugeBossGeo.rotateX(-Math.PI * 0.5);
  const gaugeBoss = makeMesh('shield_gauge_boss', gaugeBossGeo, matTitaniumStatic);
  gaugeBoss.position.set(-cabW * 0.20, L.baseTopY + cabH * 0.54 + 0.015 * S, L.cradleRearZ - 0.16 * S - cabD * 0.5 + 0.006 * S);
  cradleGroup.add(gaugeBoss);
  gaugeBossGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_shield_thermal_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath(); ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 0.85, Math.PI * 1.92); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(w * 0.5, h * 0.5); ctx2d.lineTo(w * 0.74, h * 0.30); ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('1850K', w * 0.5, h * 0.76, w * 0.55);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25
  });
  mountSurfaceDecal('shield_thermal_gauge_face', gaugeBoss, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: cradleGroup
  });

  // Front cradle aerospace nameplate stencil
  const matStencil = makeCanvasDecal('mat_shield_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(0, 0, 26, h);
    ctx2d.fillRect(w - 26, 0, 26, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(32, 8, w - 64, h - 16);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPS-01 ABLATIVE', w * 0.5, h * 0.58, w - 84);
  }, { width: 256, height: 80, roughness: 0.42, metalness: 0.18 });
  mountSurfaceDecal('shield_front_plate', plinthMesh, matStencil, [0.46 * S, 0.11 * S], {
    face: '+z', offsetUV: [0, 0], surfaceOffset: 0.005 * S, parent: cradleGroup
  });

  // Asymmetric rear-left status beacon mast (strictly behind rotor sweep plane)
  const mastX = L.baseW * 0.36;
  const mastZ = L.cradleRearZ - 0.18 * S;
  const mastH = 0.46 * S;
  makeStrutBetween(
    'shield_beacon_mast',
    [mastX, L.baseTopY - 0.01 * S, mastZ],
    [mastX, L.baseTopY + mastH, mastZ],
    [0.026 * S, 0.018 * S],
    matTitaniumStatic,
    { embed: 0.015 * S, radialSeg: 8, parent: cradleGroup }
  );
  const beaconCollarGeo = makeLatheProfile([[0, 0], [0.052 * S, 0], [0.052 * S, 0.03 * S], [0.038 * S, 0.05 * S], [0, 0.05 * S]], 10);
  const beaconCollar = makeMesh('shield_beacon_collar', beaconCollarGeo, matFrame);
  beaconCollar.position.set(mastX, L.baseTopY + mastH - 0.01 * S, mastZ);
  cradleGroup.add(beaconCollar);
  beaconCollarGeo.dispose();

  const beaconDome = makeMesh('shield_status_beacon', new THREE.SphereGeometry(0.044 * S, 12, 8), matGlow, false);
  beaconDome.position.set(mastX, L.baseTopY + mastH + 0.055 * S, mastZ);
  cradleGroup.add(beaconDome);

  // 2. Concentric Z-Axis Rotating Heat Shield Assembly (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.axleY, L.rotorZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  // Main convex ablative dome substrate (watertight lathe revolved around +Y, rotated +90X -> +Z)
  const domePairs = [[0, -0.055 * S], [L.rShield * 0.94, -0.055 * S], [L.rShield, -0.01 * S]];
  const domeSteps = 8;
  for (let i = domeSteps; i >= 0; i--) {
    const r = (i / domeSteps) * L.rShield;
    domePairs.push([r, evalDomeZ(r)]);
  }
  const domeGeo = makeLatheProfile(domePairs, 28);
  domeGeo.rotateX(Math.PI * 0.5);
  const domeMesh = markNamedPart(makeMesh('shield_ablative_dome', domeGeo, matTile));
  rotorPivot.add(domeMesh);
  domeGeo.dispose();

  // Outer titanium thermal compression rim
  const rimGeo = makeLatheProfile([
    [L.rShield * 0.91, -0.075 * S], [L.rShield * 1.03, -0.075 * S],
    [L.rShield * 1.045, -0.02 * S], [L.rShield * 1.02, 0.032 * S],
    [L.rShield * 0.94, 0.042 * S], [L.rShield * 0.91, 0.015 * S], [L.rShield * 0.91, -0.075 * S]
  ], 28);
  rimGeo.rotateX(Math.PI * 0.5);
  const rimMesh = markNamedPart(makeMesh('shield_compression_rim', bakeConvexEdgeHighlight(rimGeo), matTitanium));
  rotorPivot.add(rimMesh);
  rimGeo.dispose();

  // Concentric sculpted ceramic TPS thermal tile segments (outer + inner rings)
  const outerR1 = L.rShield * 0.56;
  const outerR2 = L.rShield * 0.91;
  const outerRMid = (outerR1 + outerR2) * 0.5;
  const outerTileH = (outerR2 - outerR1) * 0.88;
  const outerChordBot = (2 * Math.PI * outerR1 / L.tileSegments) * 0.86;
  const outerChordTop = (2 * Math.PI * outerR2 / L.tileSegments) * 0.88;
  const outerTilePts = [
    [-outerChordBot * 0.5, -outerTileH * 0.5],
    [outerChordBot * 0.5, -outerTileH * 0.5],
    [outerChordTop * 0.5, outerTileH * 0.5],
    [-outerChordTop * 0.5, outerTileH * 0.5]
  ];
  const outerTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerTilePts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const outerPitch = Math.atan2(2 * L.apexH * outerRMid, L.rShield * L.rShield);

  const innerR1 = L.rApex * 1.08;
  const innerR2 = L.rShield * 0.53;
  const innerRMid = (innerR1 + innerR2) * 0.5;
  const innerTileH = (innerR2 - innerR1) * 0.86;
  const innerChordBot = (2 * Math.PI * innerR1 / L.tileSegments) * 0.84;
  const innerChordTop = (2 * Math.PI * innerR2 / L.tileSegments) * 0.86;
  const innerTilePts = [
    [-innerChordBot * 0.5, -innerTileH * 0.5],
    [innerChordBot * 0.5, -innerTileH * 0.5],
    [innerChordTop * 0.5, innerTileH * 0.5],
    [-innerChordTop * 0.5, innerTileH * 0.5]
  ];
  const innerTileGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(innerTilePts, 0.034 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const innerPitch = Math.atan2(2 * L.apexH * innerRMid, L.rShield * L.rShield);

  const clampLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.088 * S, 0.012 * S, 1, 2.6));
  const ribLen = L.rShield * 0.90 - L.rHub * 0.88;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, ribLen, 0.068 * S, 0.008 * S, 1, 2.6));

  for (let i = 0; i < L.tileSegments; i++) {
    const theta = (i / L.tileSegments) * Math.PI * 2;
    const cosT = Math.cos(theta);
    const sinT = Math.sin(theta);

    const outerTile = makeMesh(`shield_tps_outer_${i + 1}`, outerTileGeo, i % 2 === 0 ? matTileAlt : matTile);
    outerTile.rotation.order = 'ZYX';
    outerTile.rotation.set(-outerPitch, 0, theta - Math.PI * 0.5);
    outerTile.position.set(cosT * outerRMid, sinT * outerRMid, evalDomeZ(outerRMid) + 0.006 * S);
    rotorPivot.add(outerTile);

    const thetaInner = theta + Math.PI / L.tileSegments;
    const innerTile = makeMesh(`shield_tps_inner_${i + 1}`, innerTileGeo, i % 2 === 0 ? matTile : matTileAlt);
    innerTile.rotation.order = 'ZYX';
    innerTile.rotation.set(-innerPitch, 0, thetaInner - Math.PI * 0.5);
    innerTile.position.set(Math.cos(thetaInner) * innerRMid, Math.sin(thetaInner) * innerRMid, evalDomeZ(innerRMid) + 0.006 * S);
    rotorPivot.add(innerTile);

    // Perimeter pyrotechnic separation bolt lugs
    const lug = makeMesh(`shield_sep_lug_${i + 1}`, clampLugGeo, matFrame);
    lug.rotation.z = theta - Math.PI * 0.5;
    lug.position.set(cosT * (L.rShield * 1.015), sinT * (L.rShield * 1.015), -0.025 * S);
    rotorPivot.add(lug);

    // Rear structural isogrid ribs (Back-3/4 & Top-Down engineering detail)
    const rRibMid = (L.rHub * 0.88 + L.rShield * 0.90) * 0.5;
    const rib = makeMesh(`shield_rear_rib_${i + 1}`, ribGeo, matTitanium);
    rib.rotation.z = theta - Math.PI * 0.5;
    rib.position.set(cosT * rRibMid, sinT * rRibMid, -0.088 * S);
    rotorPivot.add(rib);
  }
  outerTileGeo.dispose();
  innerTileGeo.dispose();
  clampLugGeo.dispose();
  ribGeo.dispose();

  // Rear aerospace MLI gold foil thermal blanket ring + docking interface collar
  const foilGeo = makeLatheProfile([
    [L.rHub * 0.92, -0.072 * S], [L.rShield * 0.84, -0.072 * S],
    [L.rShield * 0.84, -0.048 * S], [L.rHub * 0.92, -0.048 * S], [L.rHub * 0.92, -0.072 * S]
  ], 24);
  foilGeo.rotateX(Math.PI * 0.5);
  const foilRing = markNamedPart(makeMesh('shield_mli_foil_ring', foilGeo, matFoil));
  rotorPivot.add(foilRing);
  foilGeo.dispose();

  const dockGeo = makeLatheProfile([
    [0, -L.dishBackD], [L.rHub, -L.dishBackD], [L.rHub, -0.105 * S],
    [L.rHub * 1.12, -0.095 * S], [L.rHub * 1.12, -0.05 * S], [0, -0.05 * S]
  ], 20);
  dockGeo.rotateX(Math.PI * 0.5);
  const dockCollar = markNamedPart(makeMesh('shield_docking_collar', bakeConvexEdgeHighlight(dockGeo), matFrame));
  rotorPivot.add(dockCollar);
  dockGeo.dispose();

  // Apex stagnation nose cap + recessed core_pivot thermal sensor
  const apexCapGeo = makeLatheProfile([
    [0, L.apexH - 0.04 * S], [L.rApex, L.apexH - 0.04 * S],
    [L.rApex * 1.04, L.apexH - 0.005 * S], [L.rApex * 0.72, L.apexH + 0.032 * S],
    [L.rApex * 0.44, L.apexH + 0.036 * S], [L.rApex * 0.40, L.apexH + 0.012 * S], [0, L.apexH + 0.012 * S]
  ], 20);
  apexCapGeo.rotateX(Math.PI * 0.5);
  const apexCap = markNamedPart(makeMesh('shield_apex_cap', bakeConvexEdgeHighlight(apexCapGeo), matTitanium));
  rotorPivot.add(apexCap);
  apexCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, 0, L.apexH + 0.022 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rApex * 0.34, 1)));
  coreGeo.scale(1, 1, 0.55);
  const coreMesh = markNamedPart(makeMesh('shield_thermal_core', coreGeo, matGlow, false));
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Optional perimeter aerodynamic trim flaps (structure knob silhouette toggle)
  if (L.hasAeroFlaps) {
    const flapCount = 6;
    const flapPts = [
      [-0.12 * S, 0], [0.12 * S, 0],
      [0.088 * S, L.flapSpan + 0.02 * S], [-0.088 * S, L.flapSpan + 0.02 * S]
    ];
    const flapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(flapPts, 0.032 * S, 0.007 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
    }));
    for (let f = 0; f < flapCount; f++) {
      const ang = (f / flapCount) * Math.PI * 2 + Math.PI / flapCount;
      const cA = Math.cos(ang);
      const sA = Math.sin(ang);
      const flap = makeMesh(`shield_aero_flap_${f + 1}`, flapGeo, matTileAlt);
      flap.rotation.order = 'ZYX';
      flap.rotation.set(-0.34, 0, ang - Math.PI * 0.5);
      flap.position.set(cA * (L.rShield * 0.99), sA * (L.rShield * 0.99), -0.022 * S);
      rotorPivot.add(flap);

      makeStrutBetween(
        `shield_flap_strut_${f + 1}`,
        [cA * (L.rShield * 0.86), sA * (L.rShield * 0.86), -0.088 * S],
        [cA * (L.rShield + L.flapSpan * 0.62), sA * (L.rShield + L.flapSpan * 0.62), -0.052 * S],
        [0.016 * S, 0.014 * S],
        matTitanium,
        { embed: 0.016 * S, radialSeg: 6, parent: rotorPivot }
      );
    }
    flapGeo.dispose();
  }

  // Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.baseW * 0.5 + 0.14 * S), portY, portZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.baseW * 0.5 + 0.14 * S, portY, portZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('thermal_fx', corePivot, [0, 0, 0.025 * S], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(cradleGroup, {
    name: 'col_shield_cradle',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(rotorPivot, {
    name: 'col_shield_dish',
    type: 'box',
    parentNode: rotorPivot,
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