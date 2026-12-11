// Asset: military_fuel_drum | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized 55-gallon military steel fuel drum with swage ribs, clamp ring, pressure gauge, articulated shutoff valve, optional containment pallet & rotary transfer pump.

export const meta = {
  id: 'military_fuel_drum',
  name: 'Military Fuel Drum',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_hazard', 'interactive_valve', 'customizable_colorway'],
  sceneTags: ['military', 'fuel', 'drum', 'barrel', 'hazard', 'industrial', 'destructible', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top head center for stacking ammo cans, lanterns, or small field props',
    interior_socket: 'Main filler bung core for vapor, fire, or hazard status VFX',
    slot_1: 'Valve or pump discharge nozzle for fuel hose coupling or leak VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'olive_drab',
      options: ['olive_drab', 'hazard_red', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.90,
      min: 0.76,
      max: 1.08,
      step: 0.04
    },
    hasContainmentPallet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTransferPump: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    valveOpen: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Olive Drab Field Drum',
      values: { colorway: 'olive_drab', accentColor: '', drumHeight: 0.90, hasContainmentPallet: true, hasTransferPump: true, valveOpen: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Desert Reserve',
      values: { colorway: 'desert_tan', accentColor: '', drumHeight: 0.76, hasContainmentPallet: false, hasTransferPump: false, valveOpen: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Tall Hazard Depot Drum',
      values: { colorway: 'hazard_red', accentColor: '', drumHeight: 1.08, hasContainmentPallet: true, hasTransferPump: true, valveOpen: 0.8, nightMode: false }
    },
    night_or_state: {
      label: 'Night Watch Fuel Reserve',
      values: { colorway: 'olive_drab', accentColor: '#FF9E2C', drumHeight: 0.94, hasContainmentPallet: true, hasTransferPump: false, valveOpen: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Red Pump Drum (No Pallet)',
      values: { colorway: 'hazard_red', accentColor: '#00E5FF', drumHeight: 0.86, hasContainmentPallet: false, hasTransferPump: true, valveOpen: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'military_ammo_crate',
    'field_jerrycan_pair',
    'hazard_barricade_gate',
    'portable_field_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['olive_drab', 'hazard_red', 'desert_tan'], 'olive_drab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumHeight = clamp(options.drumHeight, 0.76, 1.08, 0.90);
  const hasContainmentPallet = options.hasContainmentPallet !== undefined ? Boolean(options.hasContainmentPallet) : true;
  const hasTransferPump = options.hasTransferPump !== undefined ? Boolean(options.hasTransferPump) : true;
  const valveOpen = clamp(options.valveOpen, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, drumHeight, hasContainmentPallet, hasTransferPump, valveOpen, nightMode
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    olive_drab: { body: '#4F5D42', band: '#E0B43A', iron: '#383E46', brass: '#D4A24C', grip: '#C93B4B', pallet: '#4A515A', beacon: '#FF9E2C', stencil: '#F3E8C8' },
    hazard_red: { body: '#B5383B', band: '#F0C040', iron: '#343A42', brass: '#D9A74A', grip: '#2E333B', pallet: '#3E454E', beacon: '#FF3B6B', stencil: '#FFF6E5' },
    desert_tan: { body: '#B59B72', band: '#C94A38', iron: '#3E3A36', brass: '#CFA049', grip: '#C93B4B', pallet: '#554E45', beacon: '#00E5FF', stencil: '#2D2A26' }
  };
  const pal = PALETTES[colorway] || PALETTES.olive_drab;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const rDrum = 0.295;
  const rRib = rDrum + 0.014;
  const rChime = rDrum + 0.011;
  const palletW = 0.78;
  const palletD = 0.78;
  const palletH = 0.115;
  const drumBaseY = hasContainmentPallet ? (palletH - 0.008) : 0.0;
  const topRimY = drumBaseY + drumHeight;
  const topDeckY = topRimY - 0.028;
  const mainBungX = -0.105;
  const mainBungZ = 0.075;
  const valveX = 0.115;
  const valveZ = 0.068;
  const valveHubY = topDeckY + 0.115;
  const rGauge = 0.044;
  const rPump = 0.066;
  const pumpY = topRimY + 0.175;
  const smooth = roleProfile.smoothness || 2.55;

  const L = strictLayout({
    drumHeight,
    hasContainmentPallet,
    hasTransferPump,
    rDrum,
    rRib,
    rChime,
    palletW,
    palletD,
    palletH,
    drumBaseY,
    topRimY,
    topDeckY,
    mainBungX,
    mainBungZ,
    valveX,
    valveZ,
    valveHubY,
    rGauge,
    rPump,
    pumpY,
    smooth
  });

  const matDrum = makeMat('mat_drum_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.54,
    metalness: 0.26,
    hdrMetalness: 0.55,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBand = makeMat('mat_drum_band', 'secondary_trim', {
    color: pal.band,
    roughness: 0.68,
    metalness: 0.06,
    weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.30,
    metalness: 0.56,
    hdrMetalness: 0.88,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_drum_rubber', 'cloth_accent', {
    color: '#2B3036',
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_drum_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.72,
    metalness: 0.04,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matPallet = makeMat('mat_drum_pallet', 'stone_mineral', {
    color: pal.pallet,
    roughness: 0.78,
    metalness: 0.14,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_gauge_glass', 'glass_clear', {
    color: '#A8DDF5',
    roughness: 0.10,
    metalness: 0.15,
    transparent: true,
    opacity: 0.34,
    depthWrite: false
  });
  const matBeacon = makeMat('mat_drum_beacon', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.olive_drab;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_drum_body) matByName.mat_drum_body.color.set(p.body);
    if (matByName.mat_drum_band) matByName.mat_drum_band.color.set(p.band);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_grip) matByName.mat_drum_grip.color.set(p.grip);
    if (matByName.mat_drum_pallet) matByName.mat_drum_pallet.color.set(p.pallet);
    if (matByName.mat_drum_beacon) {
      matByName.mat_drum_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_drum_beacon, bHex, 0.18);
      setNightEmissive(matByName.mat_drum_beacon, bHex, 1.35);
    }
  });

  // 1. Optional Spill-Containment Steel Pallet
  if (L.hasContainmentPallet) {
    const palletTrayGeo = makeRecessedPanel(L.palletW, L.palletH, L.palletD, 0.056, L.palletH * 0.56, 0.012, { upAxis: '+y' });
    const palletTray = markNamedPart(makeMesh('containment_pallet', palletTrayGeo, matPallet));
    palletTray.position.set(0, L.palletH * 0.5, 0);
    animGroup.add(palletTray);
    palletTrayGeo.dispose();

    const grateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palletW - 0.125, 0.018, 0.068, 0.004, 1, 2.8));
    for (let i = -2; i <= 2; i++) {
      const slat = makeMesh(`pallet_grate_${i + 3}`, grateGeo, matIron);
      slat.position.set(0, L.palletH - 0.016, i * 0.118);
      animGroup.add(slat);
    }
    grateGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088, L.palletH * 0.86, 0.088, 0.012, 2, L.smooth));
    const boltGeo = new THREE.CylinderGeometry(0.009, 0.009, 0.014, 6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bumper = makeMesh(`pallet_bumper_${tag}`, bumperGeo, matBand);
        bumper.position.set(sx * (L.palletW * 0.5 - 0.032), L.palletH * 0.48, sz * (L.palletD * 0.5 - 0.032));
        animGroup.add(bumper);

        const bolt = makeMesh(`pallet_bolt_${tag}`, boltGeo, matIron);
        bolt.position.set(sx * (L.palletW * 0.5 - 0.032), L.palletH * 0.93, sz * (L.palletD * 0.5 - 0.032));
        animGroup.add(bolt);
      }
    }
    bumperGeo.dispose();
    boltGeo.dispose();

    const pocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16, 0.048, L.palletD + 0.014, 0.006, 1, 3.0));
    for (const sx of [-1, 1]) {
      const pocketTrim = makeMesh(`pallet_fork_pocket_${sx > 0 ? 'l' : 'r'}`, pocketGeo, matIron);
      pocketTrim.position.set(sx * 0.19, 0.030, 0);
      animGroup.add(pocketTrim);
    }
    pocketGeo.dispose();
  }

  // 2. Primary Sculpted 55-Gallon Steel Drum Body (Watertight Lathe Profile)
  const h = L.drumHeight;
  const rD = L.rDrum;
  const rR = L.rRib;
  const rC = L.rChime;
  const drumProfile = [
    [0.0, 0.008],
    [rD * 0.86, 0.008],
    [rD * 0.94, 0.0],
    [rC, 0.0],
    [rC, 0.024],
    [rD, 0.036],
    [rD, h * 0.275],
    [rR, h * 0.295],
    [rR, h * 0.320],
    [rD, h * 0.340],
    [rD, h * 0.660],
    [rR, h * 0.680],
    [rR, h * 0.705],
    [rD, h * 0.725],
    [rD, h - 0.036],
    [rC, h - 0.024],
    [rC, h],
    [rD - 0.010, h],
    [rD - 0.016, h - 0.028],
    [0.0, h - 0.028]
  ];
  const drumGeo = makeLatheProfile(drumProfile, lodSeg(30, 18), null, 38);
  const drumMesh = markNamedPart(makeMesh('drum_body', drumGeo, matDrum));
  drumMesh.position.set(0, L.drumBaseY, 0);
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Subtle Painted Hazard Accent Bands Framing the Mid Panel
  const bandGeo = makeLatheProfile([
    [rD + 0.003, 0.0],
    [rD + 0.006, 0.003],
    [rD + 0.006, 0.026],
    [rD + 0.003, 0.029]
  ], lodSeg(28, 16), null, 35);
  const bandTop = makeMesh('drum_hazard_band_top', bandGeo, matBand);
  bandTop.position.set(0, L.drumBaseY + h * 0.620, 0);
  animGroup.add(bandTop);
  const bandBot = makeMesh('drum_hazard_band_bot', bandGeo, matBand);
  bandBot.position.set(0, L.drumBaseY + h * 0.350, 0);
  animGroup.add(bandBot);
  bandGeo.dispose();

  // Rear Welded Vertical Seam Bead (Back-3/4 Polish)
  const seamGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, h * 0.88, 0.012, 0.004, 1, 2.6));
  const weldSeam = makeMesh('drum_weld_seam', seamGeo, matIron);
  weldSeam.position.set(0, L.drumBaseY + h * 0.50, -(rD + 0.004));
  animGroup.add(weldSeam);
  seamGeo.dispose();

  // 3. Heavy Locking Clamp Ring & Asymmetric Front-Right Clasp
  const clampGeo = new THREE.TorusGeometry(rC + 0.004, 0.013, 8, lodSeg(28, 16));
  const clampRing = markNamedPart(makeMesh('drum_clamp_ring', clampGeo, matIron));
  clampRing.rotation.x = Math.PI / 2;
  clampRing.position.set(0, L.topRimY - 0.014, 0);
  animGroup.add(clampRing);
  clampGeo.dispose();

  const claspAngle = 0.62;
  const cx = Math.sin(claspAngle) * (rC + 0.020);
  const cz = Math.cos(claspAngle) * (rC + 0.020);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018, 0.036, 0.044, 0.004, 1, 2.8));
  for (const s of [-1, 1]) {
    const lug = makeMesh(`clamp_lug_${s > 0 ? 'l' : 'r'}`, lugGeo, matIron);
    lug.position.set(cx + Math.cos(claspAngle) * s * 0.016, L.topRimY - 0.015, cz - Math.sin(claspAngle) * s * 0.016);
    lug.rotation.y = claspAngle;
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const clampBoltGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.068, 8);
  const clampBolt = makeMesh('clamp_bolt', clampBoltGeo, matBrass);
  clampBolt.position.set(cx + Math.sin(claspAngle) * 0.010, L.topRimY - 0.015, cz + Math.cos(claspAngle) * 0.010);
  clampBolt.rotation.z = Math.PI / 2;
  clampBolt.rotation.y = claspAngle;
  animGroup.add(clampBolt);
  clampBoltGeo.dispose();

  // Side Lifting Ears & D-Shackles
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.028, 0.0], [0.028, 0.0], [0.022, 0.056], [-0.022, 0.056]],
    0.014, 0.003, { axis: 'z', cornerRadius: 0.005, bevelSegments: 1 }
  ));
  const shackleGeo = new THREE.TorusGeometry(0.022, 0.006, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const ear = makeMesh(`lift_lug_${tag}`, earGeo, matIron);
    ear.position.set(sx * (rD + 0.008), L.topRimY - 0.072, -0.02);
    ear.rotation.y = sx * Math.PI / 2;
    animGroup.add(ear);

    const shackle = makeMesh(`lift_shackle_${tag}`, shackleGeo, matBrass);
    shackle.position.set(sx * (rD + 0.028), L.topRimY - 0.056, -0.02);
    shackle.rotation.y = Math.PI / 2;
    animGroup.add(shackle);
  }
  earGeo.dispose();
  shackleGeo.dispose();

  // 4. Top Head Bung Plugs & Retaining Tether
  const bungMainGeo = makeLatheProfile([
    [0.0, 0.0], [0.044, 0.0], [0.044, 0.018], [0.036, 0.022], [0.036, 0.034], [0.0, 0.034]
  ], 14, null, 35);
  const bungMain = markNamedPart(makeMesh('bung_main', bungMainGeo, matBrass));
  bungMain.position.set(L.mainBungX, L.topDeckY - 0.004, L.mainBungZ);
  animGroup.add(bungMain);
  bungMainGeo.dispose();

  const bungHexGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.016, 6);
  const bungMainHex = makeMesh('bung_main_hex', bungHexGeo, matIron);
  bungMainHex.position.set(L.mainBungX, L.topDeckY + 0.034, L.mainBungZ);
  animGroup.add(bungMainHex);
  bungHexGeo.dispose();

  const bungVentGeo = makeLatheProfile([
    [0.0, 0.0], [0.028, 0.0], [0.028, 0.015], [0.022, 0.028], [0.0, 0.028]
  ], 12, null, 35);
  const bungVent = makeMesh('bung_vent', bungVentGeo, matBrass);
  bungVent.position.set(0.01, L.topDeckY - 0.004, -0.145);
  animGroup.add(bungVent);
  bungVentGeo.dispose();

  const tetherChain = makeStrutBetween(
    'bung_tether_chain',
    [0.01, L.topDeckY + 0.020, -0.145],
    [0.08, L.topDeckY + 0.012, -0.220],
    0.0045,
    matIron,
    { embed: 0.006, radialSeg: 6, parent: animGroup }
  );
  tetherChain.castShadow = false;

  // 5. Valve Manifold, Circular Pressure Gauge & Articulated Lever (hinge_mechanism)
  const riserGeo = makeLatheProfile([
    [0.0, 0.0], [0.038, 0.0], [0.038, 0.018], [0.024, 0.022],
    [0.024, 0.086], [0.034, 0.092], [0.034, 0.132], [0.0, 0.132]
  ], 14, null, 35);
  const valveManifold = markNamedPart(makeMesh('valve_manifold', riserGeo, matIron));
  valveManifold.position.set(L.valveX, L.topDeckY - 0.006, L.valveZ);
  animGroup.add(valveManifold);
  riserGeo.dispose();

  const outletGeo = makeLatheProfile([
    [0.0, 0.0], [0.020, 0.0], [0.020, 0.056], [0.024, 0.062], [0.016, 0.072], [0.0, 0.072]
  ], 12, null, 35);
  const valveOutlet = makeMesh('valve_outlet_nozzle', outletGeo, matBrass);
  valveOutlet.rotation.x = Math.PI / 2;
  valveOutlet.position.set(L.valveX, L.valveHubY - 0.014, L.valveZ + 0.020);
  animGroup.add(valveOutlet);
  outletGeo.dispose();

  // Pressure Gauge Mounted Above Manifold Rear
  const gaugeY = L.valveHubY + 0.052;
  const gaugeZ = L.valveZ - 0.008;
  const gaugeStem = makeStrutBetween(
    'pressure_gauge_stem',
    [L.valveX, L.valveHubY + 0.006, gaugeZ],
    [L.valveX, gaugeY - L.rGauge * 0.72, gaugeZ],
    0.011,
    matBrass,
    { embed: 0.008, radialSeg: 8, parent: animGroup }
  );
  gaugeStem.castShadow = true;

  const gaugeBezelGeo = makeLatheProfile([
    [0.0, -0.018], [L.rGauge, -0.018], [L.rGauge + 0.004, -0.010],
    [L.rGauge + 0.004, 0.014], [L.rGauge - 0.005, 0.016], [L.rGauge - 0.007, 0.006], [0.0, 0.006]
  ], 18, null, 35);
  const gaugeBezel = markNamedPart(makeMesh('pressure_gauge_bezel', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI / 2;
  gaugeBezel.position.set(L.valveX, gaugeY, gaugeZ);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  const gaugeFaceGeo = new THREE.CylinderGeometry(L.rGauge - 0.007, L.rGauge - 0.007, 0.006, 18);
  const gaugeFace = makeMesh('gauge_face_disc', gaugeFaceGeo, matIron, false);
  gaugeFace.rotation.x = Math.PI / 2;
  gaugeFace.position.set(L.valveX, gaugeY, gaugeZ + 0.006);
  animGroup.add(gaugeFace);
  gaugeFaceGeo.dispose();

  const matGaugeDial = makeCanvasDecal('mat_pressure_gauge_dial', (ctx2d, w, h2) => {
    const cx2 = w * 0.5;
    const cy2 = h2 * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#F7F3E6';
    ctx2d.beginPath();
    ctx2d.arc(cx2, cy2, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = '#3B8C5A';
    ctx2d.beginPath();
    ctx2d.arc(cx2, cy2, rad * 0.78, Math.PI * 0.78, Math.PI * 1.48);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D9383A';
    ctx2d.beginPath();
    ctx2d.arc(cx2, cy2, rad * 0.78, Math.PI * 1.48, Math.PI * 2.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#24292F';
    ctx2d.lineWidth = 4;
    for (let t = 0; t <= 8; t++) {
      const ang = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.beginPath();
      ctx2d.moveTo(cx2 + Math.cos(ang) * rad * 0.64, cy2 + Math.sin(ang) * rad * 0.64);
      ctx2d.lineTo(cx2 + Math.cos(ang) * rad * 0.86, cy2 + Math.sin(ang) * rad * 0.86);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#24292F';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PSI', cx2, cy2 + rad * 0.44, rad * 1.1);

    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(cx2, cy2);
    ctx2d.lineTo(cx2 + rad * 0.52, cy2 - rad * 0.36);
    ctx2d.stroke();

    ctx2d.fillStyle = '#24292F';
    ctx2d.beginPath();
    ctx2d.arc(cx2, cy2, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.05 });

  const dialDiam = (L.rGauge - 0.007) * 1.80;
  mountSurfaceDecal('gauge_dial_decal', gaugeFace, matGaugeDial, [dialDiam, dialDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0025,
    parent: animGroup
  });

  const gaugeGlassGeo = new THREE.CylinderGeometry(L.rGauge - 0.006, L.rGauge - 0.006, 0.003, 18);
  const gaugeGlass = makeMesh('gauge_glass', gaugeGlassGeo, matGlass, false);
  gaugeGlass.rotation.x = Math.PI / 2;
  gaugeGlass.position.set(L.valveX, gaugeY, gaugeZ + 0.013);
  animGroup.add(gaugeGlass);
  gaugeGlassGeo.dispose();

  // Articulated Shutoff Lever (Zeroed Rest Pose + Offset Group)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.valveX + 0.032, L.valveHubY, L.valveZ], {
    role: 'valve_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: valveOpen
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-valveOpen * 1.45, 0, 0] });

  const leverHubGeo = new THREE.CylinderGeometry(0.016, 0.016, 0.022, 10);
  const leverHub = makeMesh('valve_lever_hub', leverHubGeo, matBrass);
  leverHub.rotation.z = Math.PI / 2;
  leverHub.position.set(0.004, 0, 0);
  leverOffset.add(leverHub);
  leverHubGeo.dispose();

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.016, 0.088, 0.004, 1, 2.8));
  const leverArm = makeMesh('valve_lever_arm', leverArmGeo, matIron);
  leverArm.position.set(0.010, 0, 0.040);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverGripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.024, 0.072, 0.008, 2, L.smooth));
  const leverGrip = markNamedPart(makeMesh('valve_lever_grip', leverGripGeo, matGrip));
  leverGrip.position.set(0.010, 0, 0.105);
  leverOffset.add(leverGrip);
  leverGripGeo.dispose();

  // Ruggedized Hazmat Status Indicator Beacon (<= 10% Emissive Accent)
  const beaconBaseGeo = new THREE.CylinderGeometry(0.020, 0.024, 0.018, 12);
  const beaconBase = makeMesh('status_beacon_base', beaconBaseGeo, matIron);
  beaconBase.position.set(L.valveX + 0.052, L.topDeckY + 0.006, L.valveZ - 0.092);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = new THREE.SphereGeometry(0.017, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.65);
  const beaconLens = markNamedPart(makeMesh('status_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(L.valveX + 0.052, L.topDeckY + 0.014, L.valveZ - 0.092);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  // 6. Optional Hand-Crank Rotary Transfer Pump & Side Fuel Hose
  let nozzleTipPos = [L.valveX, L.valveHubY - 0.014, L.valveZ + 0.092];
  if (L.hasTransferPump) {
    const pumpStem = makeStrutBetween(
      'pump_standpipe',
      [L.mainBungX, L.topDeckY + 0.010, L.mainBungZ],
      [L.mainBungX, L.pumpY, L.mainBungZ],
      0.017,
      matIron,
      { embed: 0.012, radialSeg: 10, parent: animGroup }
    );
    pumpStem.castShadow = true;

    const pumpHousingGeo = makeLatheProfile([
      [0.0, -0.044], [L.rPump * 0.85, -0.044], [L.rPump, -0.032],
      [L.rPump, 0.032], [L.rPump * 0.85, 0.044], [0.0, 0.044]
    ], 18, null, 35);
    const pumpHousing = markNamedPart(makeMesh('transfer_pump_housing', pumpHousingGeo, matIron));
    pumpHousing.rotation.z = -Math.PI / 2;
    pumpHousing.position.set(L.mainBungX, L.pumpY, L.mainBungZ);
    animGroup.add(pumpHousing);
    pumpHousingGeo.dispose();

    const pumpCapGeo = new THREE.CylinderGeometry(L.rPump * 0.56, L.rPump * 0.62, 0.016, 12);
    const pumpCap = makeMesh('transfer_pump_cap', pumpCapGeo, matBrass);
    pumpCap.rotation.z = Math.PI / 2;
    pumpCap.position.set(L.mainBungX + 0.046, L.pumpY, L.mainBungZ);
    animGroup.add(pumpCap);
    pumpCapGeo.dispose();

    const crankArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014, 0.125, 0.022, 0.005, 1, 2.8));
    const crankArm = makeMesh('pump_crank_arm', crankArmGeo, matIron);
    crankArm.position.set(L.mainBungX - 0.054, L.pumpY + 0.046, L.mainBungZ);
    animGroup.add(crankArm);
    crankArmGeo.dispose();

    const crankGripGeo = new THREE.CylinderGeometry(0.013, 0.013, 0.072, 10);
    const crankGrip = makeMesh('pump_crank_grip', crankGripGeo, matGrip);
    crankGrip.rotation.z = Math.PI / 2;
    crankGrip.position.set(L.mainBungX - 0.092, L.pumpY + 0.096, L.mainBungZ);
    animGroup.add(crankGrip);
    crankGripGeo.dispose();

    const spoutPts = [
      [L.mainBungX, L.pumpY + 0.024, L.mainBungZ + 0.032],
      [L.mainBungX - 0.035, L.pumpY + 0.042, L.mainBungZ + 0.105],
      [L.mainBungX - 0.115, L.pumpY - 0.010, L.mainBungZ + 0.155],
      [L.mainBungX - 0.185, L.topRimY - 0.035, L.mainBungZ + 0.135]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.016, 0.015, 0.014, 0.013], 14, 10);
    const pumpSpout = markNamedPart(makeMesh('pump_discharge_spout', spoutGeo, matBrass));
    animGroup.add(pumpSpout);
    spoutGeo.dispose();

    const hosePts = [
      spoutPts[3],
      [-(L.rRib + 0.052), L.topRimY - 0.14, 0.115],
      [-(L.rRib + 0.058), L.drumBaseY + L.drumHeight * 0.46, 0.055],
      [-(L.rRib + 0.038), L.drumBaseY + L.drumHeight * 0.28, -0.020],
      [-(L.rRib + 0.026), L.drumBaseY + L.drumHeight * 0.56, -0.055]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.014, 22, 10);
    const fuelHose = markNamedPart(makeMesh('pump_fuel_hose', hoseGeo, matRubber));
    animGroup.add(fuelHose);
    hoseGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034, 0.042, 0.036, 0.006, 1, 2.8));
    const hoseClip = makeMesh('hose_holster_clip', clipGeo, matIron);
    hoseClip.position.set(-(L.rDrum + 0.018), L.drumBaseY + L.drumHeight * 0.56, -0.055);
    animGroup.add(hoseClip);
    clipGeo.dispose();

    const nozzleGeo = makeLatheProfile([
      [0.0, 0.0], [0.017, 0.0], [0.017, 0.025], [0.012, 0.058], [0.0, 0.058]
    ], 10, null, 35);
    const hoseNozzle = makeMesh('hose_nozzle_tip', nozzleGeo, matBrass);
    hoseNozzle.position.set(-(L.rRib + 0.026), L.drumBaseY + L.drumHeight * 0.56 + 0.012, -0.055);
    animGroup.add(hoseNozzle);
    nozzleGeo.dispose();

    nozzleTipPos = [-(L.rRib + 0.026), L.drumBaseY + L.drumHeight * 0.56 + 0.072, -0.055];
  }

  // 7. Military Stencils (Front Hazard Graphic + Rear Spec Lot Code)
  const matFrontStencil = makeCanvasDecal('mat_drum_front_stencil', (ctx2d, w, h2) => {
    ctx2d.fillStyle = pal.stencil;
    ctx2d.strokeStyle = pal.stencil;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 16, w - 36, h2 - 32);

    // Hazard Diamond
    const dx = 104;
    const dy = h2 * 0.5;
    const dr = 56;
    ctx2d.fillStyle = '#D9383A';
    ctx2d.beginPath();
    ctx2d.moveTo(dx, dy - dr);
    ctx2d.lineTo(dx + dr, dy);
    ctx2d.lineTo(dx, dy + dr);
    ctx2d.lineTo(dx - dr, dy);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('3', dx, dy + 15, dr * 1.2);

    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('JP-8 FUEL', 186, 108, w - 216);

    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('FLAMMABLE · F-34', 186, 158, w - 216);

    ctx2d.fillStyle = pal.band;
    ctx2d.fillRect(186, 178, w - 224, 22);
  }, { width: 512, height: 256, roughness: 0.62, metalness: 0.08 });

  mountSurfaceDecal('drum_front_stencil', drumMesh, matFrontStencil, [0.34, 0.17], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearStencil = makeCanvasDecal('mat_drum_rear_stencil', (ctx2d, w, h2) => {
    ctx2d.fillStyle = pal.stencil;
    ctx2d.font = 'bold 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('208L / 55 GAL', w * 0.5, 62, w - 32);
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('LOT 04-882 · UN1203', w * 0.5, 106, w - 32);
  }, { width: 384, height: 140, roughness: 0.64, metalness: 0.06 });

  mountSurfaceDecal('drum_rear_stencil', drumMesh, matRearStencil, [0.24, 0.095], {
    face: '-z',
    offsetUV: [0.06, 0.02],
    surfaceOffset: 0.0045,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topRimY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.mainBungX, L.topDeckY + 0.036, L.mainBungZ], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addSocket('slot_1', animGroup, nozzleTipPos, [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(drumMesh, {
    name: 'col_drum_cylinder',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'prop'
  });
  if (L.hasContainmentPallet) {
    addAutoCollider(animGroup, {
      name: 'col_pallet_envelope',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}