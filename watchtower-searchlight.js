// Asset: watchtower_searchlight | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism (2-axis yaw/pitch turret)
// Features: Toothed slew ring, U-yoke, parabolic reflector drum, detachable glare hood & wire cage, night halogen core

export const meta = {
  id: 'watchtower_searchlight',
  name: 'Watchtower Searchlight',
  pack: 'factory_pack',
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
  affordances: ['rotary_machinery', 'turret_aim', 'light_source', 'customizable_colorway'],
  sceneTags: ['watchtower', 'searchlight', 'turret', 'industrial', 'factory', 'spotlight', 'security'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    turret_muzzle: 'Front center of searchlight lens for volumetric light beam VFX',
    port_a: 'Left armored power conduit flange port on base pedestal',
    port_b: 'Right armored power conduit flange port on base pedestal'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fortress_olive',
      options: ['fortress_olive', 'hazard_steel', 'brass_sentinel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.28,
      max: 0.46,
      step: 0.02
    },
    hasProtectiveCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pitchDeg: {
      type: 'number',
      group: 'state',
      default: 12,
      min: -20,
      max: 35,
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
      min: 0.85,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Fortress Olive Turret',
      values: { colorway: 'fortress_olive', accentColor: '', drumRadius: 0.36, hasProtectiveCage: true, pitchDeg: 12, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open Spotlight',
      values: { colorway: 'hazard_steel', accentColor: '', drumRadius: 0.28, hasProtectiveCage: false, pitchDeg: 0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Brass Anti-Air Light',
      values: { colorway: 'brass_sentinel', accentColor: '', drumRadius: 0.46, hasProtectiveCage: true, pitchDeg: 25, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Perimeter Sweep',
      values: { colorway: 'fortress_olive', accentColor: '#FFF0B8', drumRadius: 0.38, hasProtectiveCage: true, pitchDeg: 18, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Xenon Deck Lamp',
      values: { colorway: 'hazard_steel', accentColor: '#00E5FF', drumRadius: 0.34, hasProtectiveCage: false, pitchDeg: -10, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'watchtower_guard_booth',
    'perimeter_chainlink_gate',
    'diesel_backup_generator',
    'industrial_siren_pole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeCogPoints, makeBeveledExtrude, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fortress_olive', 'hazard_steel', 'brass_sentinel'], 'fortress_olive');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumRadius = clamp(options.drumRadius, 0.28, 0.46, 0.36);
  const hasProtectiveCage = options.hasProtectiveCage !== undefined ? Boolean(options.hasProtectiveCage) : true;
  const pitchDeg = clamp(options.pitchDeg, -20, 35, 12);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, drumRadius, hasProtectiveCage, pitchDeg, nightMode, scale: S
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
    fortress_olive: { armor: '#4A5648', iron: '#323942', hardware: '#D4A24C', base: '#272C34', beam: '#FFF0B8', beacon: '#FF9E2C' },
    hazard_steel:   { armor: '#4E5B6B', iron: '#2C323B', hardware: '#E0AA34', base: '#21252C', beam: '#DDF6FF', beacon: '#FF3B6B' },
    brass_sentinel: { armor: '#384252', iron: '#4F3E30', hardware: '#DCAC52', base: '#24282E', beam: '#FFE6A3', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.fortress_olive;
  const beamHex = resolveHex(accentColor, pal.beam);

  const rDrum = drumRadius * S;
  const drumLen = rDrum * 1.68;
  const baseW = 1.18 * S;
  const baseH = 0.16 * S;
  const baseD = 1.18 * S;
  const pedestalW = 0.72 * S;
  const pedestalH = 0.44 * S;
  const pedestalD = 0.72 * S;
  const slewY = baseH + pedestalH;
  const rSlew = 0.34 * S;
  const turntableH = 0.10 * S;
  const yokeInnerHalfX = rDrum + 0.065 * S;
  const yokeArmW = 0.085 * S;
  const yokeSpanHalfX = yokeInnerHalfX + yokeArmW * 0.5;
  const trunnionY = turntableH + rDrum + 0.14 * S;
  const drumFrontZ = drumLen * 0.48;
  const drumBackZ = -drumLen * 0.52;
  const portX = pedestalW * 0.5 + 0.14 * S;
  const portY = baseH + pedestalH * 0.48;
  const pitchRad = (pitchDeg * Math.PI) / 180;

  const L = strictLayout({
    S, rDrum, drumLen, baseW, baseH, baseD,
    pedestalW, pedestalH, pedestalD, slewY, rSlew,
    turntableH, yokeInnerHalfX, yokeArmW, yokeSpanHalfX,
    trunnionY, drumFrontZ, drumBackZ, portX, portY, pitchRad
  });

  const matBase = makeMat('mat_sl_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_sl_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.42, metalness: 0.36, hdrMetalness: 0.68,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_sl_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matHardware = makeMat('mat_sl_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matWheelBrass = makeMat('mat_sl_wheel_brass', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_x'
  });
  const matReflector = makeMat('mat_sl_reflector', 'metal_hardware', {
    color: '#DCE4EC', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.94, aoAxis: 'radial_z'
  });
  const matLens = makeMat('mat_sl_lens', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide, renderOrder: 3
  });
  const matLampCore = makeMat('mat_sl_lamp_core', 'emissive_core', {
    color: beamHex, roughness: 0.12, metalness: 0.06,
    emissive: beamHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
    dayEmissive: beamHex, dayEmissiveIntensity: 0.35,
    nightEmissive: beamHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_sl_beacon', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.08,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.24,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fortress_olive;
    const bHex = rHex(applied.accentColor, p.beam);
    if (matByName.mat_sl_base) matByName.mat_sl_base.color.set(p.base);
    if (matByName.mat_sl_armor) matByName.mat_sl_armor.color.set(p.armor);
    if (matByName.mat_sl_iron) matByName.mat_sl_iron.color.set(p.iron);
    if (matByName.mat_sl_hardware) matByName.mat_sl_hardware.color.set(p.hardware);
    if (matByName.mat_sl_wheel_brass) matByName.mat_sl_wheel_brass.color.set(p.hardware);
    if (matByName.mat_sl_lamp_core) {
      matByName.mat_sl_lamp_core.color.set(bHex);
      setDayEmissive(matByName.mat_sl_lamp_core, bHex, 0.35);
      setNightEmissive(matByName.mat_sl_lamp_core, bHex, 1.75);
    }
    if (matByName.mat_sl_beacon) {
      matByName.mat_sl_beacon.color.set(p.beacon);
      setDayEmissive(matByName.mat_sl_beacon, p.beacon, 0.24);
      setNightEmissive(matByName.mat_sl_beacon, p.beacon, 1.45);
    }
  });

  // ---- 1. Static Plinth & Pedestal Assembly (Strictly below slewY for 360° yaw clearance) ----
  const baseGroup = makeGroup('sl_static_base_group');
  animGroup.add(baseGroup);

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.04 * S, 2, 2.5, 0.94));
  const plinthMesh = markNamedPart(makeMesh('sl_concrete_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  baseGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = makeRoundedBox(0.065 * S, 0.036 * S, 0.065 * S, 0.010 * S, 1, 2.6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`sl_plinth_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.baseW * 0.40), L.baseH + 0.014 * S, sz * (L.baseD * 0.40));
      baseGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedestalW, L.pedestalH, L.pedestalD, 0.045 * S, 2, 2.55, 0.90));
  const pedMesh = markNamedPart(makeMesh('sl_pedestal_housing', pedGeo, matArmor));
  pedMesh.position.set(0, L.baseH + L.pedestalH * 0.5 - 0.01 * S, 0);
  baseGroup.add(pedMesh);
  pedGeo.dispose();

  const accessPanelGeo = makeRecessedPanel(0.38 * S, 0.24 * S, 0.06 * S, 0.035 * S, 0.03 * S, 0.008 * S, { upAxis: '+z' });
  const accessPanel = markNamedPart(makeMesh('sl_front_access_panel', accessPanelGeo, matIron));
  accessPanel.position.set(0, L.baseH + L.pedestalH * 0.46, L.pedestalD * 0.47);
  baseGroup.add(accessPanel);
  accessPanelGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_sl_hazard_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E0AA34';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 24, h);
      ctx2d.lineTo(x + 52, h - 38);
      ctx2d.lineTo(x + 28, h - 38);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SL-04', w * 0.5, h * 0.36, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.15 });
  mountSurfaceDecal('sl_hazard_plate_decal', accessPanel, matHazardDecal, [0.28 * S, 0.14 * S], {
    face: '+z', offsetUV: [0, 0], insideRecess: true, recessDepth: 0.028 * S, surfaceOffset: 0.0045 * S, parent: baseGroup
  });

  const flangeGeo = makeLatheProfile([
    [0.055 * S, 0], [0.115 * S, 0], [0.115 * S, 0.035 * S],
    [0.085 * S, 0.035 * S], [0.085 * S, 0.16 * S], [0.055 * S, 0.16 * S], [0, 0.16 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`sl_conduit_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matIron);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.pedestalW * 0.48), L.portY, 0);
    baseGroup.add(port);
  }
  flangeGeo.dispose();

  // Asymmetric rear-left power junction box (kept strictly below slewY)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.28 * S, 0.22 * S, 0.02 * S, 2, 2.5));
  const jboxMesh = markNamedPart(makeMesh('sl_power_junction_box', jboxGeo, matIron));
  jboxMesh.position.set(-L.pedestalW * 0.34, L.baseH + 0.15 * S, -L.pedestalD * 0.44);
  baseGroup.add(jboxMesh);
  jboxGeo.dispose();

  const gaugeRimGeo = new THREE.TorusGeometry(0.068 * S, 0.011 * S, 8, 16);
  const gaugeRim = makeMesh('sl_voltage_gauge_rim', gaugeRimGeo, matHardware);
  gaugeRim.position.set(-L.pedestalW * 0.34, L.baseH + 0.18 * S, -L.pedestalD * 0.44 - 0.112 * S);
  baseGroup.add(gaugeRim);
  gaugeRimGeo.dispose();

  const matVoltDecal = makeCanvasDecal('mat_sl_volt_gauge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.75, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('kV', w * 0.5, h * 0.78, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.22,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
  });
  mountSurfaceDecal('sl_voltage_gauge_decal', jboxMesh, matVoltDecal, [0.12 * S, 0.12 * S], {
    face: '-z', shape: 'circle', offsetUV: [0, 0.03 * S], surfaceOffset: 0.005 * S, parent: baseGroup
  });

  // ---- 2. Rotary Turret Yaw Pivot & U-Shaped Yoke ----
  const turretYawPivot = markNamedPart(mountPivotAtLocal('turret_yaw_pivot', animGroup, [0, L.slewY, 0], {
    role: 'turret_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 4, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const slewGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(20, L.rSlew, L.rSlew * 0.87, 0.48),
    0.075 * S, 0.010 * S, { axis: 'y', bevelSegments: 1 }
  ));
  const slewRing = markNamedPart(makeMesh('sl_slew_gear', slewGeo, matHardware));
  slewRing.position.set(0, 0.015 * S, 0);
  turretYawPivot.add(slewRing);
  slewGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0.04 * S], [L.yokeSpanHalfX + 0.06 * S, 0.04 * S],
    [L.yokeSpanHalfX + 0.06 * S, L.turntableH + 0.01 * S],
    [L.yokeSpanHalfX + 0.02 * S, L.turntableH + 0.03 * S],
    [0, L.turntableH + 0.03 * S]
  ], 18));
  const deckMesh = markNamedPart(makeMesh('sl_turntable_deck', deckGeo, matArmor));
  turretYawPivot.add(deckMesh);
  deckGeo.dispose();

  const bustleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.42 * S, 0.16 * S, 0.24 * S, 0.025 * S, 2, 2.5));
  const bustleMesh = markNamedPart(makeMesh('sl_rear_counterweight', bustleGeo, matIron));
  bustleMesh.position.set(0, L.turntableH + 0.07 * S, -(L.rSlew * 0.82));
  turretYawPivot.add(bustleMesh);
  bustleGeo.dispose();

  // Asymmetric top-right warning beacon on rear bustle
  const beaconBaseGeo = makeLatheProfile([[0.055 * S, 0], [0.055 * S, 0.032 * S], [0.040 * S, 0.048 * S], [0, 0.048 * S]], 10);
  const beaconBase = makeMesh('sl_beacon_collar', beaconBaseGeo, matHardware);
  beaconBase.position.set(-0.15 * S, L.turntableH + 0.145 * S, -(L.rSlew * 0.82));
  turretYawPivot.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDome = markNamedPart(makeMesh('sl_warning_beacon', new THREE.SphereGeometry(0.044 * S, 10, 8), matBeacon, false));
  beaconDome.position.set(-0.15 * S, L.turntableH + 0.215 * S, -(L.rSlew * 0.82));
  turretYawPivot.add(beaconDome);

  // Twin sculpted U-yoke arms + diagonal structural gussets + trunnion bearings
  const yokeArmH = L.trunnionY - L.turntableH + 0.06 * S;
  const yokeArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.yokeArmW, yokeArmH, 0.15 * S, 0.020 * S, 2, 2.5, 0.86));
  const bearingCapGeo = makeLatheProfile([
    [0, -0.055 * S], [0.095 * S, -0.055 * S], [0.095 * S, 0.035 * S],
    [0.065 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const arm = markNamedPart(makeMesh(`sl_yoke_arm_${tag}`, yokeArmGeo, matArmor));
    arm.position.set(sgn * L.yokeSpanHalfX, L.turntableH + yokeArmH * 0.5 - 0.02 * S, 0);
    turretYawPivot.add(arm);

    makeStrutBetween(
      `sl_yoke_gusset_${tag}`,
      [sgn * (L.yokeSpanHalfX - 0.02 * S), L.turntableH + 0.04 * S, -0.16 * S],
      [sgn * (L.yokeSpanHalfX - 0.01 * S), L.trunnionY - 0.10 * S, -0.04 * S],
      [0.028 * S, 0.024 * S], matIron, { embed: 0.022 * S, parent: turretYawPivot }
    );

    const cap = makeMesh(`sl_trunnion_cap_${tag}`, bearingCapGeo, matHardware);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (L.yokeSpanHalfX + L.yokeArmW * 0.45), L.trunnionY, 0);
    turretYawPivot.add(cap);
  }
  yokeArmGeo.dispose();
  bearingCapGeo.dispose();

  // Armored flex power cable routed from rear bustle up the left yoke arm
  const cableGeo = makeTaperedTube([
    [0.14 * S, L.turntableH + 0.08 * S, -(L.rSlew * 0.72)],
    [L.yokeSpanHalfX - 0.04 * S, L.turntableH + 0.14 * S, -0.18 * S],
    [L.yokeSpanHalfX + 0.04 * S, L.trunnionY * 0.65, -0.08 * S],
    [L.yokeSpanHalfX + 0.01 * S, L.trunnionY - 0.03 * S, 0.0]
  ], 0.024 * S, 14, 8);
  turretYawPivot.add(markNamedPart(makeMesh('sl_power_cable', cableGeo, matIron)));
  cableGeo.dispose();

  // Elevation handwheel on right (-X) trunnion
  const wheelGroup = makeGroup('sl_elevation_wheel');
  wheelGroup.position.set(-(L.yokeSpanHalfX + L.yokeArmW * 0.5 + 0.095 * S), L.trunnionY, 0);
  turretYawPivot.add(wheelGroup);

  const rimGeo = new THREE.TorusGeometry(0.13 * S, 0.018 * S, 8, 16);
  rimGeo.rotateY(Math.PI * 0.5);
  wheelGroup.add(markNamedPart(makeMesh('sl_handwheel_rim', rimGeo, matWheelBrass)));
  rimGeo.dispose();

  const spokeGeo = makeRoundedBox(0.020 * S, 0.24 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  const spokeA = makeMesh('sl_handwheel_spoke_a', spokeGeo, matIron);
  const spokeB = makeMesh('sl_handwheel_spoke_b', spokeGeo, matIron);
  spokeB.rotation.x = Math.PI * 0.5;
  wheelGroup.add(spokeA, spokeB);
  spokeGeo.dispose();

  const crankHandle = makeMesh('sl_handwheel_crank', makeLatheProfile([[0, 0], [0.016 * S, 0], [0.020 * S, 0.065 * S], [0, 0.065 * S]], 8), matIron);
  crankHandle.rotation.z = Math.PI * 0.5;
  crankHandle.position.set(-0.012 * S, 0.13 * S, 0);
  wheelGroup.add(crankHandle);

  // ---- 3. Pitching Searchlight Drum Assembly ----
  const barrelPitchPivot = markNamedPart(mountPivotAtLocal('barrel_pitch_pivot', turretYawPivot, [0, L.trunnionY, 0], {
    role: 'barrel_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 25] }
  }));
  const barrelPitchOffset = makeOffsetGroup(barrelPitchPivot, 'barrel_pitch_offset', { rot: [-L.pitchRad, 0, 0] });

  // Watertight double-walled searchlight drum (local +Y mapped to +Z via rotateX(+PI/2))
  const drumGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.drumBackZ - 0.03 * S],
    [L.rDrum * 0.44, L.drumBackZ - 0.03 * S],
    [L.rDrum * 0.72, L.drumBackZ + 0.05 * S],
    [L.rDrum * 0.96, L.drumBackZ + 0.14 * S],
    [L.rDrum, L.drumFrontZ - 0.11 * S],
    [L.rDrum * 1.08, L.drumFrontZ - 0.09 * S],
    [L.rDrum * 1.08, L.drumFrontZ],
    [L.rDrum * 0.92, L.drumFrontZ],
    [L.rDrum * 0.88, L.drumFrontZ - 0.12 * S],
    [L.rDrum * 0.74, L.drumBackZ + 0.18 * S],
    [0, L.drumBackZ + 0.14 * S]
  ], 24));
  drumGeo.rotateX(Math.PI * 0.5);
  const drumMesh = markNamedPart(makeMesh('sl_lamp_drum', drumGeo, matArmor));
  barrelPitchOffset.add(drumMesh);
  drumGeo.dispose();

  // Inner parabolic mirror reflector
  const reflectorGeo = makeLatheProfile([
    [0, L.drumBackZ + 0.155 * S],
    [L.rDrum * 0.52, L.drumBackZ + 0.20 * S],
    [L.rDrum * 0.82, L.drumFrontZ - 0.14 * S],
    [L.rDrum * 0.89, L.drumFrontZ - 0.05 * S],
    [L.rDrum * 0.85, L.drumFrontZ - 0.05 * S],
    [L.rDrum * 0.76, L.drumFrontZ - 0.16 * S],
    [0, L.drumBackZ + 0.175 * S]
  ], 22);
  reflectorGeo.rotateX(Math.PI * 0.5);
  barrelPitchOffset.add(markNamedPart(makeMesh('sl_parabolic_reflector', reflectorGeo, matReflector)));
  reflectorGeo.dispose();

  // Central halogen/arc lamp core + 3 ceramic mounting struts
  const coreZ = L.drumFrontZ - 0.22 * S;
  const rCore = L.rDrum * 0.24;
  const coreGeo = new THREE.SphereGeometry(rCore, 14, 10);
  const coreMesh = markNamedPart(makeMesh('sl_arc_lamp_core', coreGeo, matLampCore, false));
  coreMesh.position.set(0, 0, coreZ);
  barrelPitchOffset.add(coreMesh);
  coreGeo.dispose();

  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
    const rx = Math.cos(ang) * (L.rDrum * 0.82);
    const ry = Math.sin(ang) * (L.rDrum * 0.82);
    makeStrutBetween(
      `sl_lamp_strut_${i + 1}`,
      [0, 0, coreZ],
      [rx, ry, L.drumFrontZ - 0.09 * S],
      [0.014 * S, 0.012 * S], matHardware, { embed: 0.02 * S, parent: barrelPitchOffset }
    );
  }

  // Convex Fresnel glass lens (FrontSide, depthWrite: false)
  const lensGeo = makeLatheProfile([
    [0, L.drumFrontZ - 0.035 * S],
    [L.rDrum * 0.89, L.drumFrontZ - 0.045 * S],
    [L.rDrum * 0.89, L.drumFrontZ - 0.022 * S],
    [L.rDrum * 0.48, L.drumFrontZ + 0.018 * S],
    [0, L.drumFrontZ + 0.030 * S]
  ], 22);
  lensGeo.rotateX(Math.PI * 0.5);
  barrelPitchOffset.add(markNamedPart(makeMesh('sl_fresnel_lens', lensGeo, matLens, false)));
  lensGeo.dispose();

  // Trunnion axle shafts bridging drum to yoke arms
  for (const sgn of [-1, 1]) {
    makeStrutBetween(
      `sl_trunnion_axle_${sgn > 0 ? 'l' : 'r'}`,
      [sgn * (L.rDrum * 0.88), 0, 0],
      [sgn * (L.yokeSpanHalfX + 0.02 * S), 0, 0],
      0.048 * S, matIron, { embed: 0.02 * S, parent: barrelPitchOffset }
    );
  }

  // Side bezel clamp latches (chunky hardware)
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.045 * S, 0.075 * S, 0.11 * S, 0.010 * S, 1, 2.6));
  for (const sgn of [-1, 1]) {
    const latch = makeMesh(`sl_bezel_latch_${sgn > 0 ? 'l' : 'r'}`, latchGeo, matHardware);
    latch.position.set(sgn * (L.rDrum * 1.03), 0.08 * S, L.drumFrontZ - 0.06 * S);
    barrelPitchOffset.add(latch);
  }
  latchGeo.dispose();

  // Rear cooling heatsink fins (rich back_34 detail)
  const finGeo = makeRoundedBox(0.024 * S, L.rDrum * 0.92, 0.12 * S, 0.006 * S, 1, 2.6);
  for (let i = 0; i < 6; i++) {
    const fin = makeMesh(`sl_rear_fin_${i + 1}`, finGeo, matIron);
    const xOff = (-2.5 + i) * (L.rDrum * 0.24);
    fin.position.set(xOff, 0, L.drumBackZ + 0.03 * S);
    barrelPitchOffset.add(fin);
  }
  finGeo.dispose();

  // Rear operator aiming grab bar
  const handleGeo = makeTaperedTube([
    [-L.rDrum * 0.42, -L.rDrum * 0.24, L.drumBackZ + 0.04 * S],
    [-L.rDrum * 0.42, -L.rDrum * 0.24, L.drumBackZ - 0.14 * S],
    [L.rDrum * 0.42, -L.rDrum * 0.24, L.drumBackZ - 0.14 * S],
    [L.rDrum * 0.42, -L.rDrum * 0.24, L.drumBackZ + 0.04 * S]
  ], 0.020 * S, 14, 8);
  barrelPitchOffset.add(markNamedPart(makeMesh('sl_operator_grab_bar', handleGeo, matHardware)));
  handleGeo.dispose();

  // Top optical sighting rail & front ring sight
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, 0.045 * S, L.drumLen * 0.62, 0.010 * S, 1, 2.5));
  const railMesh = markNamedPart(makeMesh('sl_top_sight_rail', railGeo, matIron));
  railMesh.position.set(0, L.rDrum + 0.032 * S, -0.02 * S);
  barrelPitchOffset.add(railMesh);
  railGeo.dispose();

  const sightRingGeo = new THREE.TorusGeometry(0.042 * S, 0.008 * S, 8, 14);
  const sightRing = makeMesh('sl_front_ring_sight', sightRingGeo, matHardware);
  sightRing.position.set(0, L.rDrum + 0.085 * S, L.drumFrontZ - 0.16 * S);
  barrelPitchOffset.add(sightRing);
  sightRingGeo.dispose();

  // ---- 4. Structure Toggle: Armored Glare Hood & Protective Wire Lens Cage ----
  if (hasProtectiveCage) {
    const hoodPts = [];
    const hoodSteps = 10;
    const rHoodOuter = L.rDrum * 1.11;
    const rHoodInner = L.rDrum * 1.03;
    for (let i = 0; i <= hoodSteps; i++) {
      const a = -Math.PI * 0.12 + (i / hoodSteps) * (Math.PI * 1.24);
      hoodPts.push([Math.cos(a) * rHoodOuter, Math.sin(a) * rHoodOuter]);
    }
    for (let i = hoodSteps; i >= 0; i--) {
      const a = -Math.PI * 0.12 + (i / hoodSteps) * (Math.PI * 1.24);
      hoodPts.push([Math.cos(a) * rHoodInner, Math.sin(a) * rHoodInner]);
    }
    const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(hoodPts, 0.22 * S, 0.008 * S, { axis: 'z', bevelSegments: 1 }));
    const hoodMesh = markNamedPart(makeMesh('sl_glare_hood', hoodGeo, matArmor));
    hoodMesh.position.set(0, 0, L.drumFrontZ + 0.08 * S);
    barrelPitchOffset.add(hoodMesh);
    hoodGeo.dispose();

    const cageZ = L.drumFrontZ + 0.045 * S;
    for (const [idx, radScale] of [[1, 0.45], [2, 0.82]]) {
      const ringGeo = new THREE.TorusGeometry(L.rDrum * radScale, 0.011 * S, 6, 20);
      const ring = makeMesh(`sl_cage_ring_${idx}`, ringGeo, matIron);
      ring.position.set(0, 0, cageZ);
      barrelPitchOffset.add(ring);
      ringGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 4;
      const dx = Math.cos(a) * (L.rDrum * 0.98);
      const dy = Math.sin(a) * (L.rDrum * 0.98);
      makeStrutBetween(
        `sl_cage_bar_${i + 1}`,
        [-dx, -dy, cageZ],
        [dx, dy, cageZ],
        0.010 * S, matIron, { embed: 0.015 * S, parent: barrelPitchOffset }
      );
    }
  }

  // ---- 5. Standard Sockets & Analytical Colliders ----
  addSocket('turret_muzzle', barrelPitchOffset, [0, 0, L.drumFrontZ + 0.06 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle']
  });
  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider(baseGroup, { name: 'col_searchlight_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(turretYawPivot, { name: 'col_searchlight_yoke', type: 'box', parentNode: turretYawPivot, layer: 'mechanism' });
  addAutoCollider(barrelPitchOffset, { name: 'col_searchlight_drum', type: 'capsule', axis: 'z', parentNode: barrelPitchOffset, layer: 'mechanism' });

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