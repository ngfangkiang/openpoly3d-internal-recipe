// Asset: rocket_heat_shield | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Stylized ablative reentry rocket heat shield on rotary inspection turntable

export const meta = {
  id: 'rocket_heat_shield',
  name: 'Rocket Heat Shield',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'aerospace_module', 'customizable_colorway'],
  sceneTags: ['space', 'rocket', 'heat_shield', 'aerospace', 'reentry', 'machinery', 'capsule'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left cryogenic coolant pipe port on turntable pedestal',
    port_b: 'Right cryogenic coolant pipe port on turntable pedestal',
    top_stack: 'Apex docking mount for telemetry payloads or reentry capsule modules'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_ceramic',
      options: ['orbital_ceramic', 'titanium_ablative', 'mars_carbon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldRadius: {
      type: 'number',
      group: 'proportion',
      default: 1.25,
      min: 0.95,
      max: 1.55,
      step: 0.05
    },
    tileRingCount: {
      type: 'number',
      group: 'structure',
      default: 12,
      min: 8,
      max: 16,
      step: 2
    },
    hasInspectionCradle: {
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
      label: 'Orbital Ceramic TPS',
      values: { colorway: 'orbital_ceramic', accentColor: '', shieldRadius: 1.25, tileRingCount: 12, hasInspectionCradle: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Titanium Dish',
      values: { colorway: 'titanium_ablative', accentColor: '', shieldRadius: 0.95, tileRingCount: 8, hasInspectionCradle: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Mars Entry Rig',
      values: { colorway: 'mars_carbon', accentColor: '', shieldRadius: 1.55, tileRingCount: 16, hasInspectionCradle: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Thermal Test Active',
      values: { colorway: 'orbital_ceramic', accentColor: '#FF9E2C', shieldRadius: 1.30, tileRingCount: 12, hasInspectionCradle: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Carbon Shield',
      values: { colorway: 'mars_carbon', accentColor: '#00E5FF', shieldRadius: 1.40, tileRingCount: 14, hasInspectionCradle: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_reentry_capsule',
    'rocket_stage_interstage',
    'cryo_fuel_umbilical_tower',
    'space_capsule_docking_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_ceramic', 'titanium_ablative', 'mars_carbon'], 'orbital_ceramic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldRadius = clamp(options.shieldRadius, 0.95, 1.55, 1.25);
  const tileRingCount = clampInt(options.tileRingCount, 8, 16, 12);
  const hasInspectionCradle = options.hasInspectionCradle !== undefined ? Boolean(options.hasInspectionCradle) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldRadius, tileRingCount, hasInspectionCradle, nightMode, scale: scaleVal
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
    orbital_ceramic:   { ablative: '#383D47', tile: '#545C6B', frame: '#2E343E', titanium: '#B8C4D0', brass: '#D4A24C', base: '#242830', glow: '#FF9E2C' },
    titanium_ablative: { ablative: '#4A4E57', tile: '#7A828E', frame: '#333A45', titanium: '#DCE4EC', brass: '#C99642', base: '#22262E', glow: '#00E5FF' },
    mars_carbon:       { ablative: '#4A3631', tile: '#6B4E44', frame: '#2F2C30', titanium: '#C2B8AC', brass: '#E2A94B', base: '#262326', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_ceramic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rShield = shieldRadius * S;
  const baseH = 0.24 * S;
  const baseW = Math.max(1.56 * S, rShield * 1.44);
  const baseD = Math.max(1.56 * S, rShield * 1.44);
  const pedestalH = 0.26 * S;
  const turntableY = baseH + pedestalH;
  const domeH = 0.44 * S + (shieldRadius - 0.95) * 0.14 * S;
  const rApexCap = rShield * 0.26;
  const rCradleClear = rShield + 0.14 * S;
  const portX = baseW * 0.5 + 0.12 * S;
  const portY = baseH + pedestalH * 0.42;
  const L = strictLayout({
    S,
    rShield,
    baseH,
    baseW,
    baseD,
    pedestalH,
    turntableY,
    domeH,
    rApexCap,
    rCradleClear,
    portX,
    portY,
    smoothness: roleProfile.smoothness || 2.45
  });

  const matBase = makeMat('mat_shield_base', 'stone_mineral', {
    color: pal.base, roughness: 0.88, metalness: 0.04
  });
  const matFrame = makeMat('mat_shield_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84, microKind: 'panel_lines'
  });
  const matAblative = makeMat('mat_shield_ablative', 'primary_surface', {
    color: pal.ablative, roughness: 0.72, metalness: 0.08, microKind: 'carbon_weave', aoAxis: 'radial_y'
  });
  const matTile = makeMat('mat_shield_tile', 'secondary_trim', {
    color: pal.tile, roughness: 0.56, metalness: 0.12, microKind: 'panel_lines', aoAxis: 'radial_y'
  });
  const matTitanium = makeMat('mat_shield_titanium', 'metal_hardware', {
    color: pal.titanium, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_shield_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matEmissive = makeMat('mat_shield_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_ceramic;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shield_base) matByName.mat_shield_base.color.set(p.base);
    if (matByName.mat_shield_frame) matByName.mat_shield_frame.color.set(p.frame);
    if (matByName.mat_shield_ablative) matByName.mat_shield_ablative.color.set(p.ablative);
    if (matByName.mat_shield_tile) matByName.mat_shield_tile.color.set(p.tile);
    if (matByName.mat_shield_titanium) matByName.mat_shield_titanium.color.set(p.titanium);
    if (matByName.mat_shield_brass) matByName.mat_shield_brass.color.set(p.brass);
    if (matByName.mat_shield_emissive) {
      matByName.mat_shield_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_shield_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_shield_emissive, gHex, 1.45);
    }
  });

  const plinthGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, L.smoothness);
  const plinthMesh = markNamedPart(makeMesh('shield_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.018 * S, 1, 2.5));
  const boltGeo = makeRoundedBox(0.055 * S, 0.036 * S, 0.055 * S, 0.010 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`shield_base_pad_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, padGeo, matFrame);
      pad.position.set(sx * (L.baseW * 0.44), 0.04 * S, sz * (L.baseD * 0.44));
      animGroup.add(pad);

      const bolt = makeMesh(`shield_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matBrass);
      bolt.position.set(sx * (L.baseW * 0.42), L.baseH + 0.014 * S, sz * (L.baseD * 0.42));
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  boltGeo.dispose();

  const rPedestal = L.rShield * 0.66;
  const pedestalGeo = makeLatheProfile([
    [0, 0],
    [rPedestal * 1.06, 0],
    [rPedestal * 1.06, 0.06 * S],
    [rPedestal * 0.94, 0.11 * S],
    [rPedestal * 0.94, L.pedestalH - 0.04 * S],
    [rPedestal * 1.02, L.pedestalH],
    [0, L.pedestalH]
  ], 24);
  const pedestalMesh = markNamedPart(makeMesh('shield_turntable_pedestal', pedestalGeo, matFrame));
  pedestalMesh.position.set(0, L.baseH - 0.015 * S, 0);
  animGroup.add(pedestalMesh);
  pedestalGeo.dispose();

  const consoleW = 0.56 * S;
  const consoleH = 0.26 * S;
  const consoleD = 0.22 * S;
  const consoleGeo = makeRecessedPanel(consoleW, consoleH, consoleD, 0.042 * S, 0.024 * S, 0.014 * S, { face: '+z' });
  const consoleMesh = markNamedPart(makeMesh('shield_telemetry_console', consoleGeo, matFrame));
  consoleMesh.position.set(0, L.baseH + consoleH * 0.44, L.baseD * 0.46);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  const matConsoleScreen = makeCanvasDecal('mat_shield_console_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A4A60';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPS-9000 READY', w * 0.5, 52, w - 36);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ABLATION: NOMINAL', w * 0.5, 92, w - 36);
    for (let i = 0; i < 6; i++) {
      ctx2d.fillStyle = i < 4 ? '#3FB950' : glowHex;
      ctx2d.fillRect(28 + i * 34, 114, 24, 18);
    }
  }, {
    width: 256, height: 156, transparent: false, roughness: 0.22, metalness: 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.05
  });
  mountSurfaceDecal('shield_console_screen', consoleMesh, matConsoleScreen, [consoleW * 0.78, consoleH * 0.62], {
    face: '+z', insideRecess: true, recessDepth: 0.024 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const portGeo = makeLatheProfile([
    [0, 0],
    [0.145 * S, 0],
    [0.145 * S, 0.04 * S],
    [0.11 * S, 0.04 * S],
    [0.11 * S, 0.22 * S],
    [0.135 * S, 0.22 * S],
    [0.135 * S, 0.26 * S],
    [0, 0.26 * S]
  ], 16);
  for (const sgn of [-1, 1]) {
    const port = markNamedPart(makeMesh(`shield_pipe_port_${sgn > 0 ? 'l' : 'r'}`, portGeo, matFrame));
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.baseW * 0.5 - 0.14 * S), L.portY, 0);
    animGroup.add(port);
  }
  portGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.08 * S, 0], [0.08 * S, 0.05 * S], [0.055 * S, 0.08 * S], [0, 0.08 * S]], 12);
  const beaconBase = makeMesh('shield_beacon_base', beaconBaseGeo, matFrame);
  beaconBase.position.set(-L.baseW * 0.40, L.baseH - 0.01 * S, L.baseD * 0.40);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconMesh = markNamedPart(makeMesh('shield_status_beacon', new THREE.SphereGeometry(0.055 * S, 12, 8), matEmissive, false));
  beaconMesh.position.set(-L.baseW * 0.40, L.baseH + 0.095 * S, L.baseD * 0.40);
  animGroup.add(beaconMesh);

  if (hasInspectionCradle) {
    const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.12 * S, 0.42 * S, 0.018 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const ang = (i + 0.5) * (Math.PI * 0.5);
      const arm = makeMesh(`shield_cradle_arm_${i + 1}`, armGeo, matFrame);
      const rArm = L.rShield * 0.72;
      arm.position.set(Math.sin(ang) * rArm, L.baseH + 0.06 * S, Math.cos(ang) * rArm);
      arm.rotation.y = ang;
      animGroup.add(arm);
    }
    armGeo.dispose();

    const mastX = L.rCradleClear * 0.78;
    const mastZ = -L.rCradleClear * 0.78;
    const mastFoot = makeMesh('shield_sensor_mast_foot', makeRoundedBox(0.24 * S, 0.10 * S, 0.24 * S, 0.018 * S, 1, 2.5), matFrame);
    mastFoot.position.set(mastX, L.baseH + 0.04 * S, mastZ);
    animGroup.add(mastFoot);

    makeStrutBetween('shield_sensor_mast_post', [mastX, L.baseH + 0.06 * S, mastZ], [mastX, L.turntableY + L.domeH * 0.85, mastZ], [0.052 * S, 0.042 * S], matFrame, { embed: 0.02 * S, parent: animGroup });
    makeStrutBetween('shield_sensor_mast_brace', [mastX * 0.74, L.baseH + 0.05 * S, mastZ * 0.74], [mastX, L.turntableY + 0.18 * S, mastZ], [0.028 * S, 0.024 * S], matBrass, { embed: 0.02 * S, parent: animGroup });

    const scannerHead = markNamedPart(makeMesh('shield_thermal_scanner', bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.14 * S, 0.26 * S, 0.022 * S, 1, 2.4)), matTitanium));
    scannerHead.position.set(mastX, L.turntableY + L.domeH * 0.88, mastZ);
    scannerHead.rotation.y = Math.atan2(-mastX, -mastZ);
    animGroup.add(scannerHead);

    const scannerLens = makeMesh('shield_scanner_lens', new THREE.SphereGeometry(0.045 * S, 10, 8), matEmissive, false);
    const dirX = -mastX / Math.hypot(mastX, mastZ);
    const dirZ = -mastZ / Math.hypot(mastX, mastZ);
    scannerLens.position.set(mastX + dirX * 0.115 * S, L.turntableY + L.domeH * 0.88, mastZ + dirZ * 0.115 * S);
    animGroup.add(scannerLens);
  }

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.turntableY, 0], {
    role: 'turntable_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const mountRingGeo = makeLatheProfile([
    [0, -0.02 * S],
    [L.rShield * 0.78, -0.02 * S],
    [L.rShield * 0.84, 0.04 * S],
    [L.rShield * 0.88, 0.12 * S],
    [L.rShield * 0.82, 0.14 * S],
    [0, 0.14 * S]
  ], 26);
  const mountRing = markNamedPart(makeMesh('shield_mounting_ring', mountRingGeo, matTitanium));
  rotorPivot.add(mountRing);
  mountRingGeo.dispose();

  const domePairs = [
    [0, 0.08 * S],
    [L.rShield * 0.96, 0.08 * S],
    [L.rShield * 1.00, 0.13 * S],
    [L.rShield * 0.99, 0.19 * S],
    [L.rShield * 0.90, 0.19 * S + L.domeH * 0.28],
    [L.rShield * 0.74, 0.19 * S + L.domeH * 0.58],
    [L.rShield * 0.52, 0.19 * S + L.domeH * 0.82],
    [L.rApexCap * 1.08, 0.19 * S + L.domeH * 0.98],
    [L.rApexCap, 0.19 * S + L.domeH],
    [0, 0.19 * S + L.domeH]
  ];
  const domeGeo = makeLatheProfile(domePairs, 28);
  const domeMesh = markNamedPart(makeMesh('shield_ablative_dome', domeGeo, matAblative));
  rotorPivot.add(domeMesh);
  domeGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rShield * 0.95, 0.10 * S],
    [L.rShield * 1.03, 0.11 * S],
    [L.rShield * 1.04, 0.17 * S],
    [L.rShield * 0.99, 0.21 * S],
    [L.rShield * 0.95, 0.19 * S]
  ], 28);
  const collarMesh = markNamedPart(makeMesh('shield_perimeter_collar', collarGeo, matTitanium));
  rotorPivot.add(collarMesh);
  collarGeo.dispose();

  const tileLen = L.rShield * 0.44;
  const tileW = (2 * Math.PI * L.rShield * 0.58) / tileRingCount * 0.72;
  const tileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, 0.048 * S, tileLen, 0.012 * S, 1, 2.4));
  const tilePitch = Math.atan2(L.domeH * 0.62, L.rShield * 0.54);
  for (let i = 0; i < tileRingCount; i++) {
    const ang = (i / tileRingCount) * Math.PI * 2;
    const rMid = L.rShield * 0.62;
    const yMid = 0.19 * S + L.domeH * 0.56;
    const tile = makeMesh(`shield_tps_tile_${i + 1}`, tileGeo, matTile);
    tile.position.set(Math.sin(ang) * rMid, yMid, Math.cos(ang) * rMid);
    tile.rotation.order = 'YXZ';
    tile.rotation.y = ang;
    tile.rotation.x = tilePitch;
    rotorPivot.add(tile);
  }
  tileGeo.dispose();

  const clampCount = Math.max(4, Math.floor(tileRingCount / 2));
  const clampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.075 * S, -0.055 * S], [0.075 * S, -0.055 * S], [0.058 * S, 0.075 * S], [-0.058 * S, 0.075 * S]],
    0.095 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (let c = 0; c < clampCount; c++) {
    const ang = (c / clampCount) * Math.PI * 2 + Math.PI / tileRingCount;
    const clampMesh = makeMesh(`shield_sep_clamp_${c + 1}`, clampGeo, matBrass);
    clampMesh.position.set(Math.sin(ang) * (L.rShield * 1.01), 0.16 * S, Math.cos(ang) * (L.rShield * 1.01));
    clampMesh.rotation.y = ang;
    rotorPivot.add(clampMesh);
  }
  clampGeo.dispose();

  const domeTopY = 0.19 * S + L.domeH;
  const apexBezelGeo = makeLatheProfile([
    [0, 0],
    [L.rApexCap * 1.02, 0],
    [L.rApexCap * 1.02, 0.055 * S],
    [L.rApexCap * 0.88, 0.075 * S],
    [0, 0.075 * S]
  ], 22);
  const apexBezel = markNamedPart(makeMesh('shield_apex_bezel', apexBezelGeo, matTitanium));
  apexBezel.position.set(0, domeTopY - 0.012 * S, 0);
  rotorPivot.add(apexBezel);
  apexBezelGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, domeTopY + 0.062 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const coreRingGeo = new THREE.TorusGeometry(L.rApexCap * 0.66, 0.022 * S, 10, 24);
  coreRingGeo.rotateX(Math.PI * 0.5);
  corePivot.add(makeMesh('shield_thermal_core_ring', coreRingGeo, matEmissive, false));
  coreRingGeo.dispose();

  const matApexDecal = makeCanvasDecal('mat_shield_apex_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252B36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.28, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TPS-01', cx, cy + 12, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.20 });
  const decalDia = L.rApexCap * 1.48;
  mountSurfaceDecal('shield_apex_stencil', apexBezel, matApexDecal, [decalDia, decalDia], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: rotorPivot
  });

  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', rotorPivot, [0, domeTopY + 0.075 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_heat_shield_main',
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