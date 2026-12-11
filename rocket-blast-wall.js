// Asset: rocket_blast_wall | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Articulated hydraulic blast deflector + telescoping rams + rear deluge cooling turbine

export const meta = {
  id: 'rocket_blast_wall',
  name: 'Rocket Launchpad Blast Wall',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.1,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'blast_deflector', 'hydraulic_articulation'],
  sceneTags: ['rocket', 'launchpad', 'blast_wall', 'deflector', 'spaceport', 'aerospace', 'industrial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left flanged water-deluge cooling intake pipe port',
    port_b: 'Right flanged water-deluge cooling outlet pipe port',
    status_beacon: 'Top of left launch warning strobe mast for alert VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'hazard_iron', 'mars_colony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wallWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    hasDelugeManifold: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    deployAmount: {
      type: 'number',
      group: 'state',
      default: 0.7,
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
      label: 'Orbital Launch Deflector',
      values: { colorway: 'orbital_white', accentColor: '', wallWidth: 3.2, hasDelugeManifold: true, deployAmount: 0.7, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Dry Blast Shield',
      values: { colorway: 'hazard_iron', accentColor: '', wallWidth: 2.6, hasDelugeManifold: false, deployAmount: 0.3, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Booster Wall',
      values: { colorway: 'mars_colony', accentColor: '', wallWidth: 4.0, hasDelugeManifold: true, deployAmount: 1.0, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Launch Standby',
      values: { colorway: 'orbital_white', accentColor: '#FF9E2C', wallWidth: 3.4, hasDelugeManifold: true, deployAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Stowed Deflector',
      values: { colorway: 'hazard_iron', accentColor: '#00E5FF', wallWidth: 3.6, hasDelugeManifold: false, deployAmount: 0.0, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'launchpad_umbilical_tower',
    'cryogenic_fuel_manifold',
    'spaceport_flame_trench_grate',
    'orbital_booster_clamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeRecessedPanel, makeLatheProfile, makeTaperedTube, makeStrutBetween,
    buildTelescopingPiston, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'hazard_iron', 'mars_colony'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wallWidth = clamp(options.wallWidth, 2.6, 4.0, 3.2);
  const hasDelugeManifold = options.hasDelugeManifold !== undefined ? Boolean(options.hasDelugeManifold) : true;
  const deployAmount = clamp(options.deployAmount, 0.0, 1.0, 0.7);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, wallWidth, hasDelugeManifold, deployAmount, nightMode, scale: S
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
    orbital_white: {
      concrete: '#6F7680',
      steel: '#3B424D',
      ceramic: '#D6DDE6',
      trim: '#E59B28',
      chrome: '#C4D0DC',
      brass: '#D4A24C',
      glow: '#FF9E2C'
    },
    hazard_iron: {
      concrete: '#565C66',
      steel: '#2E343D',
      ceramic: '#48505C',
      trim: '#E8A825',
      chrome: '#B8C4D0',
      brass: '#C9963E',
      glow: '#FF3B6B'
    },
    mars_colony: {
      concrete: '#7D685C',
      steel: '#3C3A3F',
      ceramic: '#C96E4B',
      trim: '#E6B245',
      chrome: '#C2CBD4',
      brass: '#D9A44C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    wallW: wallWidth * S,
    plinthW: (wallWidth + 0.36) * S,
    plinthH: 0.24 * S,
    plinthD: 1.78 * S,
    hingeY: 0.30 * S,
    hingeZ: 0.56 * S,
    shieldW: wallWidth * S,
    shieldH: 1.84 * S,
    shieldD: 0.14 * S,
    tiltRad: -(0.92 - deployAmount * 0.60),
    rAxle: 0.055 * S,
    rRotor: 0.22 * S,
    rBeacon: 0.068 * S,
    rGauge: 0.088 * S,
    rNozzle: 0.034 * S,
    coolW: Math.min(wallWidth * 0.44, 1.48) * S,
    coolH: 0.58 * S,
    coolD: 0.46 * S,
    coolZ: -0.60 * S,
    ramX: wallWidth * 0.33 * S,
    ramBaseY: 0.28 * S,
    ramBaseZ: -0.26 * S,
    smoothness: roleProfile.smoothness || 2.5
  });

  const matConcrete = makeMat('mat_blast_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.04, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_blast_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.85, microKind: 'panel_lines'
  });
  const matCeramic = makeMat('mat_blast_ceramic', 'primary_surface', {
    color: pal.ceramic, roughness: 0.62, metalness: 0.08, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_blast_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.24, hdrMetalness: 0.48
  });
  const matChrome = makeMat('mat_blast_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_blast_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRotor = makeMat('mat_blast_rotor', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.90, aoAxis: 'radial_z'
  });
  const matGlow = makeMat('mat_blast_beacon', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blast_concrete) matByName.mat_blast_concrete.color.set(p.concrete);
    if (matByName.mat_blast_steel) matByName.mat_blast_steel.color.set(p.steel);
    if (matByName.mat_blast_ceramic) matByName.mat_blast_ceramic.color.set(p.ceramic);
    if (matByName.mat_blast_trim) matByName.mat_blast_trim.color.set(p.trim);
    if (matByName.mat_blast_chrome) matByName.mat_blast_chrome.color.set(p.chrome);
    if (matByName.mat_blast_brass) matByName.mat_blast_brass.color.set(p.brass);
    if (matByName.mat_blast_rotor) matByName.mat_blast_rotor.color.set(p.chrome);
    if (matByName.mat_blast_beacon) {
      matByName.mat_blast_beacon.color.set(g);
      setDayEmissive(matByName.mat_blast_beacon, g, 0.28);
      setNightEmissive(matByName.mat_blast_beacon, g, 1.55);
    }
  });

  // 1. Concrete Anchor Plinth & Front Flame Apron
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 2, L.smoothness, 0.97);
  const plinthMesh = markNamedPart(makeMesh('blast_concrete_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.14 * S, -0.09 * S],
      [0.24 * S, -0.09 * S],
      [0.24 * S, -0.01 * S],
      [-0.08 * S, 0.09 * S],
      [-0.14 * S, 0.09 * S]
    ],
    L.wallW * 0.94,
    0.014 * S,
    { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const apronMesh = markNamedPart(makeMesh('blast_front_apron', apronGeo, matSteel));
  apronMesh.position.set(0, 0.095 * S, L.plinthD * 0.5 + 0.08 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.06 * S, 0.24 * S, 0.012 * S, 1, 2.6));
  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.028 * S], [0.020 * S, 0.038 * S], [0, 0.038 * S]], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cx = sx * (L.plinthW * 0.5 - 0.16 * S);
      const cz = sz * (L.plinthD * 0.5 - 0.18 * S);
      const cleat = makeMesh(`blast_cleat_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cleatGeo, matSteel);
      cleat.position.set(cx, L.plinthH + 0.02 * S, cz);
      animGroup.add(cleat);

      const bolt = makeMesh(`blast_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matChrome);
      bolt.position.set(cx, L.plinthH + 0.045 * S, cz);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  // 2. Front Hinge Trunnions & Axle
  const trunnionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.14 * S, -0.02 * S],
      [0.14 * S, -0.02 * S],
      [0.10 * S, 0.16 * S],
      [-0.10 * S, 0.16 * S]
    ],
    0.11 * S,
    0.012 * S,
    { axis: 'x', cornerRadius: 0.018 * S, bevelSegments: 1 }
  ));
  for (const [ti, tx] of [-L.shieldW * 0.36, 0, L.shieldW * 0.36].entries()) {
    const trun = makeMesh(`blast_trunnion_${ti + 1}`, trunnionGeo, matSteel);
    trun.position.set(tx, L.plinthH - 0.01 * S, L.hingeZ);
    animGroup.add(trun);
  }
  trunnionGeo.dispose();

  const axleGeo = makeLatheProfile([
    [0, -L.shieldW * 0.44],
    [L.rAxle, -L.shieldW * 0.44],
    [L.rAxle, L.shieldW * 0.44],
    [0, L.shieldW * 0.44]
  ], 12);
  axleGeo.rotateZ(-Math.PI * 0.5);
  const axleMesh = markNamedPart(makeMesh('blast_hinge_axle', axleGeo, matChrome));
  axleMesh.position.set(0, L.hingeY, L.hingeZ);
  animGroup.add(axleMesh);
  axleGeo.dispose();

  // 3. Articulated Hydraulic Blast Deflector Shield
  const deflectorPivot = markNamedPart(mountPivotAtLocal('deflector_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'blast_shield_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: deployAmount
  }));
  const deflectorOffset = makeOffsetGroup(deflectorPivot, 'deflector_deploy_offset', { rot: [L.tiltRad, 0, 0] });

  const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW, L.shieldH, L.shieldD, 0.024 * S, 2, L.smoothness));
  const frameMesh = markNamedPart(makeMesh('blast_shield_frame', frameGeo, matSteel));
  frameMesh.position.set(0, L.shieldH * 0.5, 0);
  deflectorOffset.add(frameMesh);
  frameGeo.dispose();

  // Side cheek armor plates
  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.065 * S, L.shieldH + 0.04 * S, L.shieldD + 0.09 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`blast_shield_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sx * (L.shieldW * 0.5 + 0.018 * S), L.shieldH * 0.5, 0.015 * S);
    deflectorOffset.add(cheek);
  }
  cheekGeo.dispose();

  // Curved aerodynamic top exhaust lip
  const lipGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.07 * S, -0.03 * S],
      [0.08 * S, -0.03 * S],
      [0.06 * S, 0.14 * S],
      [-0.14 * S, 0.24 * S],
      [-0.22 * S, 0.18 * S],
      [-0.09 * S, 0.08 * S]
    ],
    L.shieldW + 0.06 * S,
    0.012 * S,
    { axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const lipMesh = markNamedPart(makeMesh('blast_top_lip', lipGeo, matTrim));
  lipMesh.position.set(0, L.shieldH - 0.01 * S, 0.01 * S);
  deflectorOffset.add(lipMesh);
  lipGeo.dispose();

  // Segmented refractory ceramic blast tiles (front face +Z)
  const colCount = 4;
  const tileGap = 0.045 * S;
  const tileW = (L.shieldW - 0.18 * S - tileGap * (colCount - 1)) / colCount;
  const lowerTileH = L.shieldH * 0.56;
  const upperTileH = L.shieldH * 0.28;
  const lowerTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, lowerTileH, 0.048 * S, 0.012 * S, 1, 2.4));
  const upperTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(tileW, upperTileH, 0.042 * S, 0.010 * S, 1, 2.4));
  let centerTileMesh = null;

  for (let i = 0; i < colCount; i++) {
    const tx = -((colCount - 1) * 0.5) * (tileW + tileGap) + i * (tileW + tileGap);
    const lowTile = makeMesh(`blast_ceramic_tile_low_${i + 1}`, lowerTileGeo, matCeramic);
    lowTile.position.set(tx, 0.09 * S + lowerTileH * 0.5, L.shieldD * 0.5 + 0.018 * S);
    deflectorOffset.add(lowTile);
    if (i === 1) centerTileMesh = lowTile;

    const upTile = makeMesh(`blast_ceramic_tile_up_${i + 1}`, upperTileGeo, matCeramic);
    upTile.position.set(tx, L.shieldH - 0.08 * S - upperTileH * 0.5, L.shieldD * 0.5 + 0.014 * S);
    deflectorOffset.add(upTile);
  }
  lowerTileGeo.dispose();
  upperTileGeo.dispose();

  // Upper exhaust louver slats across mid-upper slot
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW - 0.22 * S, 0.046 * S, 0.068 * S, 0.008 * S, 1, 2.5));
  for (let lv = 0; lv < 3; lv++) {
    const louver = makeMesh(`blast_exhaust_louver_${lv + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.shieldH * (0.67 + lv * 0.075), L.shieldD * 0.5 + 0.032 * S);
    louver.rotation.x = 0.42;
    deflectorOffset.add(louver);
  }
  louverGeo.dispose();

  // Rear structural I-beam gusset ribs (back_34 detail)
  const ribGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [0.02 * S, 0],
      [-0.22 * S, 0.08 * S],
      [-0.14 * S, L.shieldH * 0.90],
      [0.02 * S, L.shieldH * 0.94]
    ],
    0.072 * S,
    0.010 * S,
    { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  for (const [ri, rx] of [-L.ramX, 0, L.ramX].entries()) {
    const rib = makeMesh(`blast_rear_rib_${ri + 1}`, ribGeo, matSteel);
    rib.position.set(rx, 0.04 * S, -L.shieldD * 0.5 + 0.01 * S);
    deflectorOffset.add(rib);
  }
  ribGeo.dispose();

  // 4. Twin Telescoping Hydraulic Rams (look_at_pair across deflector_pivot)
  const clevisGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.12 * S, 0.16 * S, 0.014 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const baseClevis = makeMesh(`blast_ram_base_${sideTag}`, clevisGeo, matTrim);
    baseClevis.position.set(sx * L.ramX, L.plinthH + 0.05 * S, L.ramBaseZ);
    animGroup.add(baseClevis);

    buildTelescopingPiston(
      `blast_hydraulic_ram_${sideTag}`,
      animGroup,
      [sx * L.ramX, L.ramBaseY, L.ramBaseZ],
      deflectorOffset,
      [sx * L.ramX, L.shieldH * 0.56, -L.shieldD * 0.5 - 0.12 * S],
      [0.064 * S, 0.038 * S],
      { cylinder: matSteel, rod: matChrome },
      { embed: 0.025 * S, maxStrokeRatio: 0.65 }
    );
  }
  clevisGeo.dispose();

  // 5. Rear Water-Deluge Cooling Manifold & Spinning Turbine (rotary_mechanism)
  const coolMesh = markNamedPart(makeMesh(
    'blast_cooling_manifold',
    bakeConvexEdgeHighlight(makeRoundedBox(L.coolW, L.coolH, L.coolD, 0.035 * S, 2, L.smoothness)),
    matSteel
  ));
  coolMesh.position.set(0, L.plinthH + L.coolH * 0.5 - 0.015 * S, L.coolZ);
  animGroup.add(coolMesh);

  const flangeGeo = makeLatheProfile([
    [0.095 * S, 0],
    [0.165 * S, 0],
    [0.165 * S, 0.038 * S],
    [0.125 * S, 0.038 * S],
    [0.125 * S, 0.19 * S],
    [0.095 * S, 0.19 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const port = makeMesh(`blast_pipe_port_${sx > 0 ? 'l' : 'r'}`, flangeGeo, matBrass);
    port.rotation.z = -sx * Math.PI * 0.5;
    port.position.set(sx * (L.coolW * 0.5 - 0.01 * S), L.plinthH + L.coolH * 0.48, L.coolZ);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const shroudGeo = new THREE.TorusGeometry(L.rRotor + 0.022 * S, 0.028 * S, 8, 20);
  const shroudMesh = makeMesh('blast_turbine_shroud', shroudGeo, matTrim);
  shroudMesh.position.set(0, L.plinthH + L.coolH * 0.52, L.coolZ - L.coolD * 0.5 - 0.022 * S);
  animGroup.add(shroudMesh);
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.plinthH + L.coolH * 0.52, L.coolZ - L.coolD * 0.5 - 0.032 * S], {
    role: 'cooling_turbine',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 28, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorHubGeo = makeLatheProfile([
    [0, -0.035 * S],
    [0.068 * S, -0.035 * S],
    [0.058 * S, 0.045 * S],
    [0, 0.045 * S]
  ], 12);
  rotorHubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('blast_rotor_hub', rotorHubGeo, matRotor)));
  rotorHubGeo.dispose();

  const bladeGeo = makeRoundedBox(0.052 * S, L.rRotor * 0.78, 0.016 * S, 0.005 * S, 1, 2.4);
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`blast_rotor_blade_${b + 1}`, bladeGeo, matRotor);
    const rMid = L.rRotor * 0.52;
    blade.position.set(Math.cos(ang) * rMid, Math.sin(ang) * rMid, 0);
    blade.rotation.z = ang - Math.PI * 0.5;
    blade.rotation.y = 0.34;
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // 6. Optional Water-Deluge Spray Header & Pressure Gauge (structure knob)
  if (hasDelugeManifold) {
    const pipeYTop = L.plinthH + L.coolH + 0.32 * S;
    for (const sx of [-1, 1]) {
      const sideX = sx * (L.coolW * 0.36);
      const pipePts = [
        [sideX, L.plinthH + L.coolH - 0.04 * S, L.coolZ],
        [sideX, pipeYTop - 0.06 * S, L.coolZ - 0.04 * S],
        [sideX * 1.15, pipeYTop, L.coolZ + 0.06 * S]
      ];
      const riserGeo = makeTaperedTube(pipePts, [0.036 * S, 0.032 * S, 0.030 * S], 12, 10);
      animGroup.add(makeMesh(`blast_deluge_riser_${sx > 0 ? 'l' : 'r'}`, riserGeo, matBrass));
      riserGeo.dispose();
    }

    const headerW = L.coolW * 0.88;
    const headerGeo = makeLatheProfile([
      [0, -headerW * 0.5],
      [0.036 * S, -headerW * 0.5],
      [0.036 * S, headerW * 0.5],
      [0, headerW * 0.5]
    ], 12);
    headerGeo.rotateZ(-Math.PI * 0.5);
    const headerMesh = markNamedPart(makeMesh('blast_deluge_header', headerGeo, matBrass));
    headerMesh.position.set(0, pipeYTop, L.coolZ + 0.06 * S);
    animGroup.add(headerMesh);
    headerGeo.dispose();

    const nozGeo = makeLatheProfile([
      [0, 0],
      [L.rNozzle * 0.65, 0],
      [L.rNozzle, 0.065 * S],
      [L.rNozzle * 0.72, 0.085 * S],
      [0, 0.085 * S]
    ], 10);
    for (let n = 0; n < 4; n++) {
      const nx = (-0.36 + n * 0.24) * headerW;
      const noz = makeMesh(`blast_deluge_nozzle_${n + 1}`, nozGeo, matChrome);
      noz.position.set(nx, pipeYTop + 0.02 * S, L.coolZ + 0.08 * S);
      noz.rotation.x = 0.58;
      animGroup.add(noz);
    }
    nozGeo.dispose();

    const gaugePodGeo = makeLatheProfile([
      [0, -0.025 * S],
      [L.rGauge, -0.025 * S],
      [L.rGauge, 0.032 * S],
      [0, 0.032 * S]
    ], 16);
    gaugePodGeo.rotateX(Math.PI * 0.5);
    const gaugePod = markNamedPart(makeMesh('blast_pressure_gauge_pod', gaugePodGeo, matSteel));
    gaugePod.position.set(-L.coolW * 0.34, L.plinthH + L.coolH * 0.72, L.coolZ - L.coolD * 0.5 - 0.015 * S);
    animGroup.add(gaugePod);
    gaugePodGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_blast_gauge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#181D24';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.32, Math.PI * 1.15, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.72, h * 0.28);
      ctx2d.stroke();
    }, {
      width: 256, height: 256, clipCircle: true,
      roughness: 0.18, metalness: 0.1,
      dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.18,
      nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.15
    });
    mountSurfaceDecal('blast_pressure_gauge_face', gaugePod, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '-z',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }

  // 7. Hero Asymmetry: Left Launch Warning Strobe Mast (+X) & Right Telemetry Cabinet (-X)
  const mastX = L.plinthW * 0.5 - 0.18 * S;
  const mastZ = -0.34 * S;
  const mastTopY = L.plinthH + 1.18 * S;
  makeStrutBetween('blast_beacon_mast', [mastX, L.plinthH - 0.02 * S, mastZ], [mastX, mastTopY, mastZ], [0.036 * S, 0.028 * S], matTrim, {
    radialSeg: 10, parent: animGroup
  });
  makeStrutBetween('blast_beacon_brace', [mastX - 0.18 * S, L.plinthH - 0.01 * S, mastZ], [mastX, L.plinthH + 0.42 * S, mastZ], 0.020 * S, matSteel, {
    radialSeg: 8, parent: animGroup
  });

  const beaconCollar = makeMesh('blast_beacon_collar', makeLatheProfile([
    [0, 0], [0.088 * S, 0], [0.088 * S, 0.045 * S], [0.068 * S, 0.065 * S], [0, 0.065 * S]
  ], 12), matSteel);
  beaconCollar.position.set(mastX, mastTopY - 0.01 * S, mastZ);
  animGroup.add(beaconCollar);

  const beaconDome = markNamedPart(makeMesh('blast_warning_beacon', new THREE.SphereGeometry(L.rBeacon, 12, 8), matGlow, false));
  beaconDome.position.set(mastX, mastTopY + 0.085 * S, mastZ);
  animGroup.add(beaconDome);

  // Right diagnostic control cabinet (-X)
  const cabX = -(L.plinthW * 0.5 - 0.24 * S);
  const cabZ = -0.34 * S;
  const cabH = 0.68 * S;
  const cabMesh = markNamedPart(makeMesh(
    'blast_control_cabinet',
    makeRecessedPanel(0.32 * S, cabH, 0.36 * S, 0.036 * S, 0.045 * S, 0.014 * S, { upAxis: '-x' }),
    matSteel
  ));
  cabMesh.position.set(cabX, L.plinthH + cabH * 0.5 - 0.015 * S, cabZ);
  animGroup.add(cabMesh);

  const matScreenDecal = makeCanvasDecal('mat_blast_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1722';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DEFLECTOR', w * 0.5, 58, w - 40);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PRESSURE OK', w * 0.5, 102, w - 40);
    for (let bar = 0; bar < 5; bar++) {
      ctx2d.fillStyle = bar < 4 ? '#3FB950' : '#FF9E2C';
      ctx2d.fillRect(36 + bar * 38, 138, 26, 78);
    }
  }, {
    width: 256, height: 256, transparent: false,
    roughness: 0.16, metalness: 0.08,
    dayEmissive: '#00E5FF', dayEmissiveIntensity: 0.35,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 1.35
  });
  mountSurfaceDecal('blast_telemetry_screen', cabMesh, matScreenDecal, [0.24 * S, 0.34 * S], {
    face: '-x',
    insideRecess: true,
    recessDepth: 0.045 * S,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 8. Front Hazard Chevron Stencil & Pad Identifier Decals
  const matHazardDecal = makeCanvasDecal('mat_blast_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E59B28';
    for (let x = -h; x < w + h; x += 56) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 28, h);
      ctx2d.lineTo(x + 28 + h * 0.65, 0);
      ctx2d.lineTo(x + h * 0.65, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.strokeStyle = '#E59B28';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.24, h * 0.18, w * 0.52, h * 0.64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BLAST ZONE', w * 0.5, h * 0.52, w * 0.46);
  }, { width: 512, height: 128, roughness: 0.68, metalness: 0.06 });
  mountSurfaceDecal('blast_hazard_stripe', plinthMesh, matHazardDecal, [L.wallW * 0.72, L.plinthH * 0.66], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (centerTileMesh) {
    const matPadDecal = makeCanvasDecal('mat_blast_pad_id', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2B313B';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#2B313B';
      ctx2d.font = 'bold 64px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PAD-04', w * 0.5, h * 0.46, w - 48);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.fillText('NO ENTRY', w * 0.5, h * 0.78, w - 48);
    }, { width: 256, height: 256, roughness: 0.56, metalness: 0.06 });
    mountSurfaceDecal('blast_pad_stencil', centerTileMesh, matPadDecal, [tileW * 0.78, tileW * 0.78], {
      face: '+z',
      offsetUV: [0, 0.08 * S],
      surfaceOffset: 0.0045 * S,
      parent: deflectorOffset
    });
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.coolW * 0.5 + 0.18 * S), L.plinthH + L.coolH * 0.48, L.coolZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.coolW * 0.5 + 0.18 * S, L.plinthH + L.coolH * 0.48, L.coolZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('status_beacon', animGroup, [mastX, mastTopY + 0.16 * S, mastZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_blast_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(frameMesh, {
    name: 'col_blast_shield',
    type: 'box',
    parentNode: deflectorOffset,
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