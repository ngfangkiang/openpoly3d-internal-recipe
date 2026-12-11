// Asset: rocket_strut_leg | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Deployed aerospace rocket landing strut leg with grounded thrust-ring bulkhead,
// rotary deployment drive gear, telescoping hydraulic oleo piston, A-frame yoke, and gimbaled footpad.

export const meta = {
  id: 'rocket_strut_leg',
  name: 'Rocket Landing Strut Leg',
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
  affordances: ['rotary_machinery', 'pipe_ports', 'telescoping_actuator', 'customizable_colorway'],
  sceneTags: ['rocket', 'space', 'landing_leg', 'strut', 'aerospace', 'machinery', 'hydraulic'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left hydraulic manifold pipe port on the rocket bulkhead',
    port_b: 'Right hydraulic manifold pipe port on the rocket bulkhead',
    top_stack: 'Top bulkhead mounting deck for telemetry beacons or auxiliary modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'lunar_gold', 'carbon_stealth']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    strutSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.18,
      min: 0.95,
      max: 1.45,
      step: 0.05
    },
    hasThermalShield: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Orbital White Booster Leg',
      values: { colorway: 'orbital_white', accentColor: '', strutSpan: 1.18, hasThermalShield: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Unshielded Strut',
      values: { colorway: 'carbon_stealth', accentColor: '', strutSpan: 0.95, hasThermalShield: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Lunar Gold Lander Leg',
      values: { colorway: 'lunar_gold', accentColor: '', strutSpan: 1.45, hasThermalShield: true, nightMode: false, scale: 1.18 }
    },
    night_or_state: {
      label: 'Night Landing Active Strut',
      values: { colorway: 'orbital_white', accentColor: '#00E5FF', strutSpan: 1.20, hasThermalShield: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Exposed Skeleton Strut',
      values: { colorway: 'lunar_gold', accentColor: '#FF9E2C', strutSpan: 1.30, hasThermalShield: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'orbital_rocket_thruster_nozzle',
    'space_docking_collar_ring',
    'lunar_hydraulic_cargo_crane',
    'cryogenic_propellant_tank_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeCogPoints, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, buildTelescopingPiston,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'lunar_gold', 'carbon_stealth'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const strutSpan = clamp(options.strutSpan, 0.95, 1.45, 1.18);
  const hasThermalShield = options.hasThermalShield !== undefined ? Boolean(options.hasThermalShield) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, strutSpan, hasThermalShield, nightMode, scale: S });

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
      hull: '#E4EAF0',
      frame: '#3A424E',
      carbon: '#262C36',
      chrome: '#C8D4E0',
      gear: '#D4A24C',
      foil: '#E0AE42',
      rubber: '#20242B',
      glow: '#00E5FF'
    },
    lunar_gold: {
      hull: '#D8CFC0',
      frame: '#3E4148',
      carbon: '#2D3038',
      chrome: '#CBD4DC',
      gear: '#D9A441',
      foil: '#F0BA3E',
      rubber: '#222428',
      glow: '#FF9E2C'
    },
    carbon_stealth: {
      hull: '#454E5C',
      frame: '#2B313B',
      carbon: '#1F242C',
      chrome: '#AEB9C6',
      gear: '#8E9AA8',
      foil: '#B8C2CC',
      rubber: '#191C22',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.45;
  const baseW = 0.86 * S;
  const baseH = 0.16 * S;
  const baseD = 0.68 * S;
  const bulkZ = -0.46 * S;
  const colW = 0.68 * S;
  const colH = 1.38 * S;
  const colD = 0.50 * S;
  const bulkTopY = baseH + colH - 0.02 * S;
  const portY = baseH + 0.64 * S;
  const lowerHingeY = baseH + 0.18 * S;
  const lowerHingeZ = bulkZ + colD * 0.5 + 0.06 * S;
  const upperClevisY = bulkTopY - 0.16 * S;
  const upperClevisZ = bulkZ + colD * 0.5 + 0.07 * S;
  const footZ = lowerHingeZ + strutSpan * S;
  const ankleY = 0.15 * S;
  const ankleRelY = ankleY - lowerHingeY;
  const ankleRelZ = footZ - lowerHingeZ;
  const rGear = 0.19 * S;
  const gearX = colW * 0.5 + 0.08 * S;
  const rFootPad = 0.34 * S;
  const rGaugeCap = 0.095 * S;

  const L = strictLayout({
    S, smooth, baseW, baseH, baseD, bulkZ, colW, colH, colD, bulkTopY,
    portY, lowerHingeY, lowerHingeZ, upperClevisY, upperClevisZ,
    footZ, ankleY, ankleRelY, ankleRelZ, rGear, gearX, rFootPad, rGaugeCap
  });

  const matHull = makeMat('mat_strut_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.14, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_strut_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.50, hdrMetalness: 0.82
  });
  const matCarbon = makeMat('mat_strut_carbon', 'secondary_trim', {
    color: pal.carbon, roughness: 0.36, metalness: 0.24, microKind: 'carbon_weave'
  });
  const matChrome = makeMat('mat_strut_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGear = makeMat('mat_strut_gear', 'metal_hardware', {
    color: pal.gear, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_x'
  });
  const matFoil = makeMat('mat_strut_foil', 'cloth_accent', {
    color: pal.foil, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, microKind: 'cloth_fold'
  });
  const matRubber = makeMat('mat_strut_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_strut_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_strut_hull) matByName.mat_strut_hull.color.set(p.hull);
    if (matByName.mat_strut_frame) matByName.mat_strut_frame.color.set(p.frame);
    if (matByName.mat_strut_carbon) matByName.mat_strut_carbon.color.set(p.carbon);
    if (matByName.mat_strut_chrome) matByName.mat_strut_chrome.color.set(p.chrome);
    if (matByName.mat_strut_gear) matByName.mat_strut_gear.color.set(p.gear);
    if (matByName.mat_strut_foil) matByName.mat_strut_foil.color.set(p.foil);
    if (matByName.mat_strut_rubber) matByName.mat_strut_rubber.color.set(p.rubber);
    if (matByName.mat_strut_beacon) {
      matByName.mat_strut_beacon.color.set(gHex);
      setDayEmissive(matByName.mat_strut_beacon, gHex, 0.28);
      setNightEmissive(matByName.mat_strut_beacon, gHex, 1.55);
    }
  });

  const bulkheadGroup = makeGroup('bulkhead_mount_group');
  animGroup.add(bulkheadGroup);

  const basePlinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.024 * S, 2, L.smooth));
  const basePlinth = markNamedPart(makeMesh('bulkhead_base_plinth', basePlinthGeo, matFrame));
  basePlinth.position.set(0, L.baseH * 0.5, L.bulkZ);
  bulkheadGroup.add(basePlinth);
  basePlinthGeo.dispose();

  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.colW, L.colH, L.colD, 0.036 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.92, taperAnchor: 'bottom'
  }));
  const bulkheadCol = markNamedPart(makeMesh('bulkhead_main_column', colGeo, matHull));
  bulkheadCol.position.set(0, L.baseH - 0.02 * S + L.colH * 0.5, L.bulkZ);
  bulkheadGroup.add(bulkheadCol);
  colGeo.dispose();

  const topCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.74 * S, 0.09 * S, 0.56 * S, 0.022 * S, 2, L.smooth));
  const topCap = markNamedPart(makeMesh('bulkhead_top_cap', topCapGeo, matFrame));
  topCap.position.set(0, L.bulkTopY + 0.035 * S, L.bulkZ);
  bulkheadGroup.add(topCap);
  topCapGeo.dispose();

  const bayGeo = makeRecessedPanel(0.42 * S, 0.34 * S, 0.09 * S, 0.042 * S, 0.040 * S, 0.010 * S, { upAxis: '+z' });
  const recessBay = markNamedPart(makeMesh('bulkhead_telemetry_bay', bayGeo, matFrame));
  recessBay.position.set(0, L.baseH + 0.72 * S, L.bulkZ + L.colD * 0.5 + 0.015 * S);
  bulkheadGroup.add(recessBay);
  bayGeo.dispose();

  const statusStripGeo = makeRoundedBox(0.28 * S, 0.032 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const statusStrip = makeMesh('bulkhead_status_strip', statusStripGeo, matGlow, false);
  statusStrip.position.set(0, L.baseH + 0.72 * S, L.bulkZ + L.colD * 0.5 + 0.026 * S);
  bulkheadGroup.add(statusStrip);
  statusStripGeo.dispose();

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.56 * S, 0.075 * S, 0.08 * S, 0.014 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const rib = makeMesh(`bulkhead_rear_rib_${i + 1}`, rearRibGeo, matFrame);
    rib.position.set(0, L.baseH + 0.28 * S + i * 0.38 * S, L.bulkZ - L.colD * 0.5 - 0.02 * S);
    bulkheadGroup.add(rib);
  }
  rearRibGeo.dispose();

  const boltGeo = makeRoundedBox(0.058 * S, 0.040 * S, 0.058 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bulkhead_base_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.014 * S, L.bulkZ + sz * (L.baseD * 0.39));
      bulkheadGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.08 * S, 0], [0.135 * S, 0], [0.135 * S, 0.036 * S],
    [0.095 * S, 0.036 * S], [0.095 * S, 0.16 * S], [0, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`bulkhead_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matFrame);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.colW * 0.5 - 0.02 * S), L.portY, L.bulkZ);
    bulkheadGroup.add(port);
  }
  flangeGeo.dispose();

  const gaugeHousingGeo = makeLatheProfile([
    [0, 0], [L.rGaugeCap * 1.15, 0], [L.rGaugeCap * 1.15, 0.065 * S],
    [L.rGaugeCap, 0.082 * S], [0, 0.082 * S]
  ], 16);
  const gaugeHousing = markNamedPart(makeMesh('bulkhead_gauge_housing', gaugeHousingGeo, matFrame));
  gaugeHousing.rotation.z = Math.PI * 0.5;
  gaugeHousing.position.set(-L.colW * 0.5 + 0.015 * S, L.baseH + 1.02 * S, L.bulkZ + 0.04 * S);
  bulkheadGroup.add(gaugeHousing);
  gaugeHousingGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(L.rGaugeCap * 0.98, 0.012 * S, 8, 18);
  const gaugeRim = makeMesh('bulkhead_gauge_rim', gaugeRimGeo, matChrome);
  gaugeRim.rotation.y = Math.PI * 0.5;
  gaugeRim.position.set(-L.colW * 0.5 - 0.066 * S, L.baseH + 1.02 * S, L.bulkZ + 0.04 * S);
  bulkheadGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_strut_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141A22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE6F0';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 0.75, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, Math.PI * 1.85, Math.PI * 2.25);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E4EAF0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', w * 0.5, h * 0.80, w * 0.65);
  }, {
    width: 256, height: 256, clipCircle: true,
    roughness: 0.24, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.20
  });
  mountSurfaceDecal('bulkhead_gauge_decal', gaugeHousing, matGaugeDecal, [L.rGaugeCap * 1.78, L.rGaugeCap * 1.78], {
    face: '-x', shape: 'circle', surfaceOffset: 0.005 * S, parent: bulkheadGroup
  });

  const matStencilDecal = makeCanvasDecal('mat_strut_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 18);
    ctx2d.fillRect(0, h - 18, w, 18);
    ctx2d.fillStyle = '#F4F8FC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('LEG-04', w * 0.5, h * 0.52, w - 28);
    ctx2d.fillStyle = '#A8B8C8';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('MAX 420 BAR', w * 0.5, h * 0.76, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.14 });
  mountSurfaceDecal('bulkhead_front_stencil', topCap, matStencilDecal, [0.28 * S, 0.072 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: bulkheadGroup
  });

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.068 * S, 0.036 * S], [0.048 * S, 0.056 * S], [0, 0.056 * S]], 12);
  const beaconBase = makeMesh('bulkhead_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(0.24 * S, L.bulkTopY + 0.078 * S, L.bulkZ - 0.12 * S);
  const beaconDome = makeMesh('bulkhead_beacon_dome', new THREE.SphereGeometry(0.052 * S, 12, 8), matGlow, false);
  beaconDome.position.set(0.24 * S, L.bulkTopY + 0.142 * S, L.bulkZ - 0.12 * S);
  bulkheadGroup.add(beaconBase, beaconDome);
  beaconBaseGeo.dispose();

  const clevisEarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.16 * S, 0.16 * S, 0.012 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const uEar = makeMesh(`bulkhead_upper_clevis_${sgn > 0 ? 'l' : 'r'}`, clevisEarGeo, matFrame);
    uEar.position.set(sgn * 0.095 * S, L.upperClevisY, L.upperClevisZ - 0.03 * S);
    bulkheadGroup.add(uEar);

    const lEar = makeMesh(`bulkhead_lower_trunnion_${sgn > 0 ? 'l' : 'r'}`, clevisEarGeo, matFrame);
    lEar.position.set(sgn * 0.25 * S, L.lowerHingeY, L.lowerHingeZ - 0.03 * S);
    bulkheadGroup.add(lEar);
  }
  clevisEarGeo.dispose();

  const upperPinGeo = makeLatheProfile([[0, -0.14 * S], [0.034 * S, -0.14 * S], [0.034 * S, 0.14 * S], [0, 0.14 * S]], 12);
  const upperPin = makeMesh('bulkhead_upper_pin', upperPinGeo, matChrome);
  upperPin.rotation.z = Math.PI * 0.5;
  upperPin.position.set(0, L.upperClevisY, L.upperClevisZ);
  bulkheadGroup.add(upperPin);
  upperPinGeo.dispose();

  const lowerAxleGeo = makeLatheProfile([[0, -0.34 * S], [0.044 * S, -0.34 * S], [0.044 * S, 0.44 * S], [0, 0.44 * S]], 14);
  const lowerAxle = markNamedPart(makeMesh('bulkhead_lower_axle', lowerAxleGeo, matChrome));
  lowerAxle.rotation.z = -Math.PI * 0.5;
  lowerAxle.position.set(0, L.lowerHingeY, L.lowerHingeZ);
  bulkheadGroup.add(lowerAxle);
  lowerAxleGeo.dispose();

  const gearPivot = markNamedPart(mountPivotAtLocal('gear_pivot', animGroup, [L.gearX, L.lowerHingeY, L.lowerHingeZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'x', bobAmpMeters: 0, bobHz: 0 }
  }));
  const cogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rGear, L.rGear * 0.80, 0.46),
    0.075 * S, 0.010 * S, { axis: 'x', bevelSegments: 1 }
  ));
  gearPivot.add(markNamedPart(makeMesh('leg_drive_gear', cogGeo, matGear)));
  cogGeo.dispose();

  const gearHubGeo = makeLatheProfile([[0, -0.055 * S], [0.075 * S, -0.055 * S], [0.075 * S, 0.055 * S], [0, 0.055 * S]], 12);
  gearHubGeo.rotateZ(-Math.PI * 0.5);
  gearPivot.add(makeMesh('leg_drive_gear_hub', gearHubGeo, matFrame));
  gearHubGeo.dispose();

  const legHingePivot = markNamedPart(mountPivotAtLocal('leg_hinge_pivot', animGroup, [0, L.lowerHingeY, L.lowerHingeZ], {
    role: 'landing_strut_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 8] }
  }));

  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `leg_aframe_strut_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * 0.25 * S, 0, 0],
      [sgn * 0.075 * S, L.ankleRelY + 0.02 * S, L.ankleRelZ],
      [0.042 * S, 0.032 * S],
      matCarbon,
      { embed: 0.025 * S, radialSeg: 12, parent: legHingePivot }
    );
  }

  for (const [idx, frac] of [[1, 0.34], [2, 0.68]]) {
    const braceHalfX = (0.25 - (0.25 - 0.075) * frac) * S;
    const braceY = (L.ankleRelY + 0.02 * S) * frac;
    const braceZ = L.ankleRelZ * frac;
    makeStrutBetween(
      `leg_cross_brace_${idx}`,
      [-braceHalfX, braceY, braceZ],
      [braceHalfX, braceY, braceZ],
      0.024 * S,
      matFrame,
      { embed: 0.02 * S, radialSeg: 10, parent: legHingePivot }
    );
  }

  const ankleClevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.12 * S, 0.16 * S, 0.020 * S, 2, 2.5));
  const ankleClevis = markNamedPart(makeMesh('leg_ankle_clevis', ankleClevisGeo, matFrame));
  ankleClevis.position.set(0, L.ankleRelY + 0.035 * S, L.ankleRelZ);
  legHingePivot.add(ankleClevis);
  ankleClevisGeo.dispose();

  const anklePinGeo = makeLatheProfile([[0, -0.14 * S], [0.030 * S, -0.14 * S], [0.030 * S, 0.14 * S], [0, 0.14 * S]], 12);
  const anklePin = makeMesh('leg_ankle_pin', anklePinGeo, matChrome);
  anklePin.rotation.z = Math.PI * 0.5;
  anklePin.position.set(0, L.ankleRelY + 0.035 * S, L.ankleRelZ);
  legHingePivot.add(anklePin);
  anklePinGeo.dispose();

  buildTelescopingPiston(
    'leg_oleo_piston',
    animGroup,
    [0, L.upperClevisY, L.upperClevisZ],
    legHingePivot,
    [0, L.ankleRelY + 0.065 * S, L.ankleRelZ - 0.02 * S],
    [0.068 * S, 0.042 * S],
    { cylinder: matCarbon, rod: matChrome },
    { embed: 0.028 * S, overlapRatio: 0.36, maxStrokeRatio: 0.45 }
  );

  const footpadPivot = markNamedPart(mountPivotAtLocal('footpad_pivot', legHingePivot, [0, L.ankleRelY, L.ankleRelZ], {
    role: 'footpad_gimbal',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-22, 22], z: [-18, 18] }
  }));

  const dishGeo = makeLatheProfile([
    [0, -L.ankleY],
    [L.rFootPad * 0.90, -L.ankleY],
    [L.rFootPad, -L.ankleY + 0.035 * S],
    [L.rFootPad * 0.94, -L.ankleY + 0.072 * S],
    [L.rFootPad * 0.44, -0.028 * S],
    [0, -0.028 * S]
  ], 18);
  const footpadDish = markNamedPart(makeMesh('footpad_dish', dishGeo, matHull));
  footpadPivot.add(footpadDish);
  dishGeo.dispose();

  const rubberRingGeo = makeLatheProfile([
    [L.rFootPad * 0.68, -L.ankleY],
    [L.rFootPad * 0.93, -L.ankleY],
    [L.rFootPad * 0.97, -L.ankleY + 0.024 * S],
    [L.rFootPad * 0.68, -L.ankleY + 0.024 * S]
  ], 18);
  const rubberRing = makeMesh('footpad_rubber_ring', rubberRingGeo, matRubber);
  footpadPivot.add(rubberRing);
  rubberRingGeo.dispose();

  const gimbalCupGeo = makeLatheProfile([
    [0, -0.055 * S], [0.088 * S, -0.055 * S], [0.088 * S, 0.015 * S],
    [0.062 * S, 0.045 * S], [0, 0.045 * S]
  ], 14);
  const gimbalCup = makeMesh('footpad_gimbal_cup', gimbalCupGeo, matChrome);
  footpadPivot.add(gimbalCup);
  gimbalCupGeo.dispose();

  const padRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.048 * S, L.rFootPad * 0.66, 0.008 * S, 1, 2.5));
  for (let rIdx = 0; rIdx < 4; rIdx++) {
    const ang = rIdx * Math.PI * 0.5 + Math.PI * 0.25;
    const rib = makeMesh(`footpad_radial_rib_${rIdx + 1}`, padRibGeo, matFrame);
    rib.position.set(Math.sin(ang) * L.rFootPad * 0.52, -L.ankleY + 0.076 * S, Math.cos(ang) * L.rFootPad * 0.52);
    rib.rotation.y = ang;
    footpadPivot.add(rib);
  }
  padRibGeo.dispose();

  if (hasThermalShield) {
    const mliPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.58 * S, 0.34 * S, 0.012 * S, 1, 2.4));
    for (const sgn of [-1, 1]) {
      const mli = makeMesh(`bulkhead_mli_shield_${sgn > 0 ? 'l' : 'r'}`, mliPanelGeo, matFoil);
      mli.position.set(sgn * (L.colW * 0.5 + 0.012 * S), L.baseH + 0.34 * S, L.bulkZ - 0.04 * S);
      bulkheadGroup.add(mli);
    }
    mliPanelGeo.dispose();

    const fairingLen = Math.hypot(L.ankleRelY, L.ankleRelZ) * 0.72;
    const fairingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.042 * S, fairingLen, 0.012 * S, {
      segments: 2, smoothness: 2.35, taper: 0.74, taperAnchor: 'bottom'
    }));
    const aeroFairing = markNamedPart(makeMesh('leg_aero_fairing', fairingGeo, matCarbon));
    aeroFairing.position.set(0, L.ankleRelY * 0.46 + 0.042 * S, L.ankleRelZ * 0.46);
    aeroFairing.rotation.x = -Math.atan2(L.ankleRelY, L.ankleRelZ);
    legHingePivot.add(aeroFairing);
    fairingGeo.dispose();

    const collarGeo = makeLatheProfile([
      [0, -0.05 * S], [0.092 * S, -0.05 * S], [0.108 * S, 0], [0.092 * S, 0.05 * S], [0, 0.05 * S]
    ], 14);
    const mliCollar = makeMesh('leg_upper_mli_collar', collarGeo, matFoil);
    mliCollar.position.set(0, L.upperClevisY - 0.14 * S, L.upperClevisZ + 0.13 * S);
    mliCollar.rotation.x = Math.atan2(L.footZ - L.upperClevisZ, L.upperClevisY - L.ankleY);
    bulkheadGroup.add(mliCollar);
    collarGeo.dispose();

    const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.052 * S, 0.095 * S, 0.010 * S, 1, 2.5));
    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const ang = cIdx * Math.PI * 0.5;
      const cleat = makeMesh(`footpad_grip_cleat_${cIdx + 1}`, cleatGeo, matFrame);
      cleat.position.set(Math.sin(ang) * (L.rFootPad + 0.015 * S), -L.ankleY + 0.036 * S, Math.cos(ang) * (L.rFootPad + 0.015 * S));
      cleat.rotation.y = ang;
      footpadPivot.add(cleat);
    }
    cleatGeo.dispose();
  }

  addSocket('port_a', animGroup, [-L.colW * 0.5 - 0.14 * S, L.portY, L.bulkZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.colW * 0.5 + 0.14 * S, L.portY, L.bulkZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.bulkTopY + 0.08 * S, L.bulkZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(bulkheadGroup, { name: 'col_bulkhead_mount', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(legHingePivot, { name: 'col_strut_leg', type: 'box', parentNode: legHingePivot, layer: 'mechanism' });
  addAutoCollider(footpadPivot, { name: 'col_footpad', type: 'box', parentNode: footpadPivot, layer: 'mechanism' });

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